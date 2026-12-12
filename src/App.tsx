import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  PUN_PRESETS,
  THEME_OPTIONS,
  ValentineCanvas,
} from './components/ValentineCanvas';
import type {
  CardLayout,
  HostContext,
  HostTier,
  PaperSize,
  PunPresetId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  PAPER_CONFIGS,
  exportSvgStream,
  formatBytes,
  isStandaloneWindow,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'classroom-valentine-cards-generator';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const MAX_CLASSMATES = 24;
const MAX_CHILD_NAME_CHARS = 32;
const MAX_CUSTOM_PUN_CHARS = 44;
const MAX_CLASSMATE_TEXT_CHARS = 1200;

interface ValentineFormState extends Record<string, unknown> {
  childName: string;
  punPreset: PunPresetId;
  customPun: string;
  layout: CardLayout;
  classmateList: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const DEFAULT_CLASSMATE_LIST = ['Liam', 'Olivia', 'Noah', 'Ava', 'Lucas', 'Mia'].join(
  '\n'
);

const DEFAULT_FORM_STATE: ValentineFormState = {
  childName: 'Emma',
  punPreset: 'dino-mite',
  customPun: "Happy Valentine's Day!",
  layout: '6-up',
  classmateList: DEFAULT_CLASSMATE_LIST,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_PUN_IDS = new Set<PunPresetId>(PUN_PRESETS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: ValentineFormState
): ValentineFormState {
  const childName =
    typeof raw.childName === 'string'
      ? raw.childName.slice(0, MAX_CHILD_NAME_CHARS)
      : defaults.childName;
  const punPreset: PunPresetId =
    typeof raw.punPreset === 'string' && VALID_PUN_IDS.has(raw.punPreset as PunPresetId)
      ? (raw.punPreset as PunPresetId)
      : defaults.punPreset;
  const customPun =
    typeof raw.customPun === 'string'
      ? raw.customPun.slice(0, MAX_CUSTOM_PUN_CHARS)
      : defaults.customPun;
  const layout: CardLayout =
    raw.layout === '4-up' || raw.layout === '6-up' ? raw.layout : defaults.layout;
  const classmateList =
    typeof raw.classmateList === 'string'
      ? raw.classmateList.slice(0, MAX_CLASSMATE_TEXT_CHARS)
      : defaults.classmateList;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    childName,
    punPreset,
    customPun,
    layout,
    classmateList,
    paperSize,
    themeId,
  };
}

function parseClassmateNames(rawList: string): {
  names: string[];
  totalEntered: number;
  isTruncated: boolean;
} {
  const tokens = rawList
    .split(/[\r\n,]+/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);
  const capped = tokens.slice(0, MAX_CLASSMATES);
  return {
    names: capped,
    totalEntered: tokens.length,
    isTruncated: tokens.length > MAX_CLASSMATES,
  };
}

function chunkIntoSheets(names: string[], cardsPerSheet: number): (string | null)[][] {
  const sheetCount = Math.max(1, Math.ceil(names.length / cardsPerSheet));
  const sheets: (string | null)[][] = [];

  for (let sheetIndex = 0; sheetIndex < sheetCount; sheetIndex += 1) {
    const start = sheetIndex * cardsPerSheet;
    const slice: (string | null)[] = names.slice(start, start + cardsPerSheet);
    while (slice.length < cardsPerSheet) {
      slice.push(null);
    }
    sheets.push(slice);
  }

  return sheets;
}

function toSafeFilename(childName: string): string {
  const slug = childName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return slug ? `${slug}-valentine-cards.pdf` : `${TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    childName,
    punPreset,
    customPun,
    layout,
    classmateList,
    paperSize,
    themeId,
  } = formState;

  const updateFormField = useCallback(
    <K extends keyof ValentineFormState>(field: K, value: ValentineFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const cardsPerSheet = layout === '4-up' ? 4 : 6;
  const parsedRoster = useMemo(
    () => parseClassmateNames(classmateList),
    [classmateList]
  );
  const pages = useMemo(
    () => chunkIntoSheets(parsedRoster.names, cardsPerSheet),
    [parsedRoster.names, cardsPerSheet]
  );
  const pageCount = pages.length;
  const blankSlotCount = pageCount * cardsPerSheet - parsedRoster.names.length;

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Keep ref array trimmed cleanly when pageCount changes (null-filtering also guards export)
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Emma sample sheet, 6-up layout, US Letter paper, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    const activeRefs = svgRefs.current.slice(0, pageCount);
    const result = exportSvgStream(activeRefs, {
      pageSize: paper.id,
      widthPt: paper.widthPt,
      heightPt: paper.heightPt,
      filename: toSafeFilename(childName),
      isProTheme: activeTheme.isPro,
    });

    if (result.pageCount === 0) {
      showToast({
        tone: 'error',
        title: 'No printable vector sheets found',
        detail: 'Unable to serialize SVG stream from the preview stage.',
      });
      return;
    }

    const sizeLabel = formatBytes(result.totalBytes);
    const proFlag = activeTheme.isPro ? 'Pro theme' : 'Free theme';
    const sheetLabel = `${result.pageCount} ${result.pageCount === 1 ? 'sheet' : 'sheets'}`;

    if (result.mode === 'standalone') {
      showToast({
        tone: 'success',
        title: 'Vector SVG stream generated',
        detail: `${sheetLabel} (${layout}) · ${paper.shortLabel} · ${proFlag} · ${sizeLabel}`,
      });
    } else if (result.mode === 'iframe') {
      showToast({
        tone: 'info',
        title: 'Sent to PrintReady host',
        detail: `${sheetLabel} (${layout}) · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else if (result.mode === 'android') {
      showToast({
        tone: 'info',
        title: 'Sent to Android print bridge',
        detail: `${sheetLabel} (${layout}) · ${paper.shortLabel} · ${sizeLabel}`,
      });
    } else {
      showToast({
        tone: 'info',
        title: 'Sent to iOS print bridge',
        detail: `${sheetLabel} (${layout}) · ${paper.shortLabel} · ${sizeLabel}`,
      });
    }
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      className="w-full lg:w-auto min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">Download Vector PDF</span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Card Details */}
      <section aria-labelledby="section-card-details" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-card-details" className="text-xs font-semibold text-slate-900">
            1. Card Details
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Child's Name ("From") */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="child-name" className="text-xs font-medium text-slate-700">
              Child&apos;s Name (&ldquo;From&rdquo;)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {childName.length}/{MAX_CHILD_NAME_CHARS}
            </span>
          </div>
          <input
            id="child-name"
            type="text"
            value={childName}
            maxLength={MAX_CHILD_NAME_CHARS}
            onChange={(e) => updateFormField('childName', e.target.value)}
            placeholder="Emma (leave blank for write-in line)"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Fun Pun Preset */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span id="pun-preset-label" className="text-xs font-medium text-slate-700">
              Fun Pun Preset
            </span>
            <span className="text-[11px] text-slate-400">Matches card artwork</span>
          </div>
          <div
            role="radiogroup"
            aria-labelledby="pun-preset-label"
            className="grid grid-cols-1 gap-1.5"
          >
            {PUN_PRESETS.map((preset) => {
              const isSelected = punPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('punPreset', preset.id)}
                  className={`w-full min-h-[38px] px-3 py-2 rounded-xl border text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span className="truncate">{preset.label}</span>
                  {isSelected ? (
                    <span className="text-[11px] text-slate-300 shrink-0">Active</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {punPreset === 'custom' ? (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="custom-pun" className="text-xs font-medium text-slate-700">
                  Custom Message
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {customPun.length}/{MAX_CUSTOM_PUN_CHARS}
                </span>
              </div>
              <input
                id="custom-pun"
                type="text"
                value={customPun}
                maxLength={MAX_CUSTOM_PUN_CHARS}
                onChange={(e) => updateFormField('customPun', e.target.value)}
                placeholder="Happy Valentine's Day!"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>
          ) : null}
        </div>

        {/* Layout Selector (4-up vs 6-up) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span id="card-layout-label" className="text-xs font-medium text-slate-700">
              Layout Per Sheet
            </span>
            <span className="text-[11px] text-slate-400 font-tabular">
              {pageCount} {pageCount === 1 ? 'sheet' : 'sheets'} total
            </span>
          </div>
          <div
            role="group"
            aria-labelledby="card-layout-label"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: '4-up', label: '4-up (2 × 2)' },
                { id: '6-up', label: '6-up (2 × 3)' },
              ] as const
            ).map((option) => {
              const isSelected = layout === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('layout', option.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Classmate List */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="classmate-list" className="text-xs font-medium text-slate-700">
              Classmate List (&ldquo;To&rdquo;)
            </label>
            <div className="flex items-center gap-2 text-[11px] font-tabular">
              <span className="text-slate-500 font-mono">
                {parsedRoster.names.length}/{MAX_CLASSMATES}
              </span>
              {classmateList.trim().length > 0 ? (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => updateFormField('classmateList', '')}
                    className="font-medium text-slate-400 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded"
                  >
                    Clear
                  </button>
                </>
              ) : null}
            </div>
          </div>
          <textarea
            id="classmate-list"
            rows={5}
            value={classmateList}
            maxLength={MAX_CLASSMATE_TEXT_CHARS}
            onChange={(e) => updateFormField('classmateList', e.target.value)}
            placeholder={'Paste up to 24 names (one per line or comma-separated)\nLeave blank for write-in "To: ___" cards'}
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y leading-relaxed"
          />
          <p className="text-[11px] text-slate-500 leading-relaxed font-tabular">
            {parsedRoster.names.length === 0
              ? `Blank list · 1 sheet of ${cardsPerSheet} write-in "To:" cards.`
              : blankSlotCount > 0
                ? `${parsedRoster.names.length} named + ${blankSlotCount} blank "To:" ${blankSlotCount === 1 ? 'card' : 'cards'} across ${pageCount} ${pageCount === 1 ? 'sheet' : 'sheets'}.`
                : `${parsedRoster.names.length} named cards across ${pageCount} ${pageCount === 1 ? 'sheet' : 'sheets'} (auto-chunked for multi-page PDF).`}
          </p>
          {parsedRoster.isTruncated ? (
            <p className="text-[11px] font-medium text-amber-700 leading-snug font-tabular">
              Showing first {MAX_CLASSMATES} of {parsedRoster.totalEntered} pasted names ({MAX_CLASSMATES}-name limit).
            </p>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            2. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Cardstock Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) white cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so 4-up or 6-up proportions and
          36 pt safe margins stay aligned across multi-page sheets.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Cut Along Dashed Trim Lines
          </strong>
          Use a paper trimmer or sharp scissors along the single-stroke dashed grid for clean,
          even classroom Valentine cards.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Color-In Ready on Ink Saver
          </strong>
          Choose Ink Saver on matte cardstock so kids can color the vector dinosaurs, rockets, or
          race cars with crayons or colored pencils.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Classroom Valentine Cards Generator"
      toolSubtitle="Multi-up printable sheets with dashed trim lines"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <ValentineCanvas
          childName={childName}
          punPreset={punPreset}
          customPun={customPun}
          layout={layout}
          pages={pages}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
