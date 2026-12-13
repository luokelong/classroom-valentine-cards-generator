import React from 'react';
import type {
  CardLayout,
  HostTier,
  PaperConfig,
  PunPresetId,
  ThemeId,
  ThemeOption,
} from '../types/print';

export interface PunPresetOption {
  id: PunPresetId;
  label: string;
  headline: string;
}

export const PUN_PRESETS: PunPresetOption[] = [
  {
    id: 'dino-mite',
    label: "You're Dino-Mite!",
    headline: "You're Dino-Mite!",
  },
  {
    id: 'out-of-this-world',
    label: "You're Out of This World!",
    headline: "You're Out of This World!",
  },
  {
    id: 'wheelie-friends',
    label: "Wheelie Glad We're Friends!",
    headline: "Wheelie Glad We're Friends!",
  },
  {
    id: 'custom',
    label: 'Custom Message',
    headline: "Happy Valentine's Day!",
  },
];

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp B&W coloring-in cards for crayons & markers',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#94A3B8]'],
  },
  {
    id: 'sweet-hearts',
    name: 'Sweet Hearts',
    description: 'Soft blush pink & berry red flat vector hearts',
    isPro: true,
    swatchClasses: ['bg-[#FFF5F7]', 'bg-[#E11D48]', 'bg-[#FB7185]'],
  },
  {
    id: 'dino-valentine',
    name: 'Dino Valentine',
    description: 'Kid-friendly sage, coral & sunny star flat vectors',
    isPro: true,
    swatchClasses: ['bg-[#F0FDF4]', 'bg-[#10B981]', 'bg-[#F59E0B]'],
  },
  {
    id: 'starry-galaxy',
    name: 'Starry Galaxy',
    description: 'Soft sky-indigo card with gold stars & coral hearts',
    isPro: true,
    swatchClasses: ['bg-[#EEF2FF]', 'bg-[#312E81]', 'bg-[#F59E0B]'],
  },
];

interface ThemeVectorPalette {
  pageFill: string;
  cardFill: string;
  cardBorder: string;
  cardBorderWidth: number;
  trimStroke: string;
  kickerFill: string;
  headlineFill: string;
  labelFill: string;
  nameFill: string;
  ruleStroke: string;
  footerMutedFill: string;
  footerStrongFill: string;
  // Illustration palette tokens
  isColoringLineArt: boolean;
  artStroke: string;
  artPrimaryFill: string;
  artSecondaryFill: string;
  artAccentFill: string;
  artHeartFill: string;
  artStarFill: string;
  artDetailFill: string;
  // Fonts (strictly PDF-safe standard families)
  headlineFont: string;
  bodyFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardBorder: '#1E293B',
    cardBorderWidth: 1.1,
    trimStroke: '#94A3B8',
    kickerFill: '#475569',
    headlineFill: '#111111',
    labelFill: '#334155',
    nameFill: '#111111',
    ruleStroke: '#64748B',
    footerMutedFill: '#64748B',
    footerStrongFill: '#1E293B',
    isColoringLineArt: true,
    artStroke: '#111111',
    artPrimaryFill: '#FFFFFF',
    artSecondaryFill: '#FFFFFF',
    artAccentFill: '#FFFFFF',
    artHeartFill: '#FFFFFF',
    artStarFill: '#FFFFFF',
    artDetailFill: '#FFFFFF',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'sweet-hearts': {
    pageFill: '#FFFFFF',
    cardFill: '#FFF5F7',
    cardBorder: '#FDA4AF',
    cardBorderWidth: 1.25,
    trimStroke: '#F4A2B2',
    kickerFill: '#BE123C',
    headlineFill: '#881337',
    labelFill: '#9F1239',
    nameFill: '#4C0519',
    ruleStroke: '#F9A8D4',
    footerMutedFill: '#9F1239',
    footerStrongFill: '#881337',
    isColoringLineArt: false,
    artStroke: '#881337',
    artPrimaryFill: '#FB7185',
    artSecondaryFill: '#FFE4E6',
    artAccentFill: '#F43F5E',
    artHeartFill: '#E11D48',
    artStarFill: '#FDA4AF',
    artDetailFill: '#FFF1F2',
    headlineFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'dino-valentine': {
    pageFill: '#FFFFFF',
    cardFill: '#F0FDF4',
    cardBorder: '#6EE7B7',
    cardBorderWidth: 1.25,
    trimStroke: '#86C9B0',
    kickerFill: '#0F766E',
    headlineFill: '#115E59',
    labelFill: '#0F766E',
    nameFill: '#134E4A',
    ruleStroke: '#6EE7B7',
    footerMutedFill: '#0F766E',
    footerStrongFill: '#134E4A',
    isColoringLineArt: false,
    artStroke: '#115E59',
    artPrimaryFill: '#34D399',
    artSecondaryFill: '#D1FAE5',
    artAccentFill: '#F59E0B',
    artHeartFill: '#F43F5E',
    artStarFill: '#FBBF24',
    artDetailFill: '#ECFDF5',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'starry-galaxy': {
    pageFill: '#FFFFFF',
    cardFill: '#EEF2FF',
    cardBorder: '#A5B4FC',
    cardBorderWidth: 1.25,
    trimStroke: '#94A3B8',
    kickerFill: '#4338CA',
    headlineFill: '#1E1B4B',
    labelFill: '#3730A3',
    nameFill: '#1E1B4B',
    ruleStroke: '#A5B4FC',
    footerMutedFill: '#4338CA',
    footerStrongFill: '#1E1B4B',
    isColoringLineArt: false,
    artStroke: '#1E1B4B',
    artPrimaryFill: '#60A5FA',
    artSecondaryFill: '#E0E7FF',
    artAccentFill: '#F59E0B',
    artHeartFill: '#F43F5E',
    artStarFill: '#FBBF24',
    artDetailFill: '#F8FAFC',
    headlineFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
};

function clampName(raw: string, maxChars: number): string {
  const cleaned = raw.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

/**
 * Splits a Valentine pun into 1 or 2 balanced lines so it stays well inside card width.
 */
function wrapPunLines(text: string, maxCharsPerLine: number): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return ["Happy Valentine's Day!"];
  }
  if (cleaned.length <= maxCharsPerLine) {
    return [cleaned];
  }

  const words = cleaned.split(' ');
  if (words.length === 1) {
    return [cleaned.slice(0, maxCharsPerLine + 4)];
  }

  let bestSplit = 1;
  let bestScore = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i += 1) {
    const left = words.slice(0, i).join(' ');
    const right = words.slice(i).join(' ');
    const overflow =
      Math.max(0, left.length - maxCharsPerLine) * 3 +
      Math.max(0, right.length - maxCharsPerLine) * 3;
    const balance = Math.abs(left.length - right.length);
    const score = overflow + balance;
    if (score < bestScore) {
      bestScore = score;
      bestSplit = i;
    }
  }

  const line1 = words.slice(0, bestSplit).join(' ');
  const line2 = words.slice(bestSplit).join(' ');
  return [line1, clampName(line2, maxCharsPerLine + 5)];
}

/**
 * Pure vector heart centered around (cx, cy) with overall width ~2*size.
 */
function heartPath(cx: number, cy: number, size: number): string {
  const s = size;
  const topY = cy - s * 0.28;
  const bottomY = cy + s * 0.88;
  return [
    `M ${cx} ${bottomY}`,
    `C ${cx - s * 1.15} ${cy + s * 0.22} ${cx - s * 1.18} ${cy - s * 0.68} ${cx - s * 0.52} ${cy - s * 0.78}`,
    `C ${cx - s * 0.16} ${cy - s * 0.84} ${cx} ${topY - s * 0.12} ${cx} ${topY}`,
    `C ${cx} ${topY - s * 0.12} ${cx + s * 0.16} ${cy - s * 0.84} ${cx + s * 0.52} ${cy - s * 0.78}`,
    `C ${cx + s * 1.18} ${cy - s * 0.68} ${cx + s * 1.15} ${cy + s * 0.22} ${cx} ${bottomY}`,
    'Z',
  ].join(' ');
}

/**
 * Pure vector 5-point star centered at (cx, cy).
 */
function starPoints(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

interface CardIllustrationProps {
  punPreset: PunPresetId;
  themeId: ThemeId;
  palette: ThemeVectorPalette;
  cx: number;
  cy: number;
  scale: number;
}

/**
 * Renders a pure-vector Valentine illustration matched to the chosen pun and styled by the active theme.
 * All artwork is defined in a normalized 100 x 80 local space centered at (0, 0).
 */
function CardIllustration({
  punPreset,
  themeId,
  palette,
  cx,
  cy,
  scale,
}: CardIllustrationProps) {
  const sw = palette.isColoringLineArt ? 1.85 : 1.5;
  const thinSw = palette.isColoringLineArt ? 1.3 : 1.15;

  return (
    <g transform={`translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${scale.toFixed(3)})`}>
      {punPreset === 'dino-mite' ? (
        <g>
          {/* Cute back spikes along tail/back/neck */}
          <path
            d="M -28 8 L -32 0 L -22 3 Z"
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d="M -18 -2 L -20 -11 L -10 -6 Z"
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d="M -6 -9 L -7 -19 L 2 -12 Z"
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d="M 5 -18 L 6 -27 L 13 -20 Z"
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />

          {/* Friendly chubby dinosaur body, tail, neck, and round head */}
          <path
            d="M -41 20
               C -36 10 -26 4 -15 0
               C -6 -3 1 -10 4 -19
               C 7 -27 14 -32 23 -31
               C 32 -30 37 -23 36 -16
               C 35 -10 29 -7 23 -8
               C 19 -8 17 -4 17 2
               C 17 12 15 21 12 27
               L 12 34
               C 12 36 10 37 7 37
               L 4 37
               C 1 37 0 35 0 33
               L 0 28
               L -11 28
               L -11 34
               C -11 36 -13 37 -16 37
               L -19 37
               C -22 37 -23 35 -23 33
               L -23 26
               C -31 26 -37 24 -41 20 Z"
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Rounded belly patch */}
          <path
            d="M 8 4 C 13 6 15 16 10 24 C 4 25 -2 24 -6 22 C -1 16 2 8 8 4 Z"
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />

          {/* Playful spots on back */}
          <circle
            cx={-11}
            cy={11}
            r={3.2}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
          />
          <circle
            cx={-21}
            cy={15}
            r={2.2}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
          />

          {/* Smiling dino face */}
          <circle cx={23} cy={-22} r={2.2} fill={palette.artStroke} />
          <circle
            cx={28}
            cy={-16.5}
            r={2.6}
            fill={palette.isColoringLineArt ? '#FFFFFF' : palette.artHeartFill}
            stroke={palette.isColoringLineArt ? palette.artStroke : 'none'}
            strokeWidth={0.9}
          />
          <path
            d="M 22 -14 C 25 -11.5 29 -12 31.5 -14"
            fill="none"
            stroke={palette.artStroke}
            strokeWidth={1.35}
            strokeLinecap="round"
          />

          {/* Floating Valentine heart near snout */}
          <path
            d={heartPath(39, -31, 8.5)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />

          {/* Small twinkling star */}
          <polygon
            points={starPoints(-32, -20, 6.2, 2.7)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />
        </g>
      ) : punPreset === 'out-of-this-world' ? (
        <g>
          {/* Left miniature ringed planet */}
          <circle
            cx={-34}
            cy={-10}
            r={8.5}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />
          <ellipse
            cx={-34}
            cy={-10}
            rx={14.5}
            ry={3.8}
            transform="rotate(-20 -34 -10)"
            fill="none"
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />

          {/* Right star & floating heart */}
          <polygon
            points={starPoints(33, -18, 7.2, 3.1)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(35, 10, 7.2)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <circle
            cx={-28}
            cy={18}
            r={2.5}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
          />

          {/* Rocket exhaust flame */}
          <path
            d="M -6 21 C -8 29 -3 35 0 39 C 3 35 8 29 6 21 Z"
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />

          {/* Rocket side fins */}
          <path
            d="M -13 6 C -22 10 -24 19 -22 25 L -11 19 Z"
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d="M 13 6 C 22 10 24 19 22 25 L 11 19 Z"
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Rocket main fuselage */}
          <path
            d="M 0 -36 C 12 -24 15 -8 13 17 L -13 17 C -15 -8 -12 -24 0 -36 Z"
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Nose cone band */}
          <path
            d="M -8.8 -20 C -3 -17.5 3 -17.5 8.8 -20"
            fill="none"
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinecap="round"
          />

          {/* Bottom thruster bar */}
          <rect
            x={-9}
            y={17}
            width={18}
            height={4.5}
            rx={1.5}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />

          {/* Circular porthole window with mini heart */}
          <circle
            cx={0}
            cy={-4}
            r={7.8}
            fill={palette.artDetailFill}
            stroke={palette.artStroke}
            strokeWidth={sw * 0.9}
          />
          <path
            d={heartPath(0, -3.5, 4.1)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />
        </g>
      ) : punPreset === 'wheelie-friends' ? (
        <g>
          {/* Floating trail hearts behind the car */}
          <path
            d={heartPath(-41, -4, 6.2)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(-31, -18, 4.6)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />
          <polygon
            points={starPoints(36, -22, 6.2, 2.7)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />

          {/* Subtle road track line */}
          <line
            x1={-40}
            y1={28}
            x2={42}
            y2={28}
            stroke={palette.artStroke}
            strokeWidth={1.1}
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Car body silhouette */}
          <path
            d="M -31 19
               L -31 6
               C -31 0 -26 -3 -19 -3
               L -14 -16
               C -11 -22 -4 -25 5 -25
               C 14 -25 20 -20 23 -11
               L 26 -3
               L 34 -1
               C 39 0 41 4 41 10
               L 41 19
               C 41 21 39 22 37 22
               L -27 22
               C -30 22 -31 21 -31 19 Z"
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />

          {/* Twin rounded cabin windows */}
          <path
            d="M -11 -4 L -8 -14 C -6 -18 -2 -19 2 -19 L 2 -4 Z"
            fill={palette.artDetailFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d="M 6 -19 C 12 -19 16 -16 18 -10 L 20 -4 L 6 -4 Z"
            fill={palette.artDetailFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />

          {/* Cute door heart emblem */}
          <path
            d={heartPath(4, 8, 6.2)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />

          {/* Headlight */}
          <rect
            x={35}
            y={5}
            width={5.5}
            height={5}
            rx={2}
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
          />

          {/* Rear & Front Wheels */}
          <circle
            cx={-15}
            cy={22}
            r={9.2}
            fill={palette.isColoringLineArt ? '#FFFFFF' : palette.artStroke}
            stroke={palette.artStroke}
            strokeWidth={sw}
          />
          <circle
            cx={-15}
            cy={22}
            r={4.2}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />
          <circle
            cx={24}
            cy={22}
            r={9.2}
            fill={palette.isColoringLineArt ? '#FFFFFF' : palette.artStroke}
            stroke={palette.artStroke}
            strokeWidth={sw}
          />
          <circle
            cx={24}
            cy={22}
            r={4.2}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />
        </g>
      ) : themeId === 'dino-valentine' ? (
        /* Custom message + Dino Valentine theme: friendly mini dino peeking above a heart */
        <g>
          <polygon
            points={starPoints(-32, -16, 6.8, 3)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <polygon
            points={starPoints(33, -14, 5.8, 2.5)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <circle
            cx={-26}
            cy={14}
            r={3}
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
          />
          <circle
            cx={29}
            cy={16}
            r={2.8}
            fill={palette.artAccentFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
          />
          {/* Big central Valentine heart with nested accent */}
          <path
            d={heartPath(0, 2, 26)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(0, 3, 14)}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          {/* Tiny center star */}
          <polygon
            points={starPoints(0, 2, 6.5, 2.8)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />
        </g>
      ) : themeId === 'starry-galaxy' ? (
        /* Custom message + Starry Galaxy theme: ringed planet with heart & golden stars */
        <g>
          <polygon
            points={starPoints(-34, -18, 6.5, 2.8)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />
          <polygon
            points={starPoints(34, -14, 5.8, 2.5)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />
          <circle
            cx={-27}
            cy={18}
            r={2.8}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.8}
          />
          <path
            d={heartPath(31, 16, 6.2)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.9}
            strokeLinejoin="round"
          />
          {/* Main ringed space planet */}
          <circle
            cx={0}
            cy={2}
            r={20}
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
          />
          <ellipse
            cx={0}
            cy={2}
            rx={33}
            ry={8.2}
            transform="rotate(-18 0 2)"
            fill="none"
            stroke={palette.artStarFill}
            strokeWidth={3.2}
          />
          <ellipse
            cx={0}
            cy={2}
            rx={33}
            ry={8.2}
            transform="rotate(-18 0 2)"
            fill="none"
            stroke={palette.artStroke}
            strokeWidth={thinSw}
          />
          {/* Heart badge on planet */}
          <path
            d={heartPath(0, 2, 9.2)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
        </g>
      ) : (
        /* Custom message + Ink Saver / Sweet Hearts: festive layered Valentine hearts */
        <g>
          <path
            d={heartPath(-27, -11, 9.2)}
            fill={palette.artSecondaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(29, -8, 8.2)}
            fill={palette.artPrimaryFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
          <polygon
            points={starPoints(27, 16, 5.5, 2.4)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />
          <polygon
            points={starPoints(-28, 15, 5, 2.2)}
            fill={palette.artStarFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw * 0.85}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(0, 2, 26)}
            fill={palette.artHeartFill}
            stroke={palette.artStroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          <path
            d={heartPath(0, 3, 14)}
            fill={palette.artDetailFill}
            stroke={palette.artStroke}
            strokeWidth={thinSw}
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
}

export interface ValentineCanvasProps {
  childName: string;
  punPreset: PunPresetId;
  customPun: string;
  layout: CardLayout;
  pages: (string | null)[][];
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ValentineCanvas({
  childName,
  punPreset,
  customPun,
  layout,
  pages,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ValentineCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const footerReserve = 22;
  const gridH = innerH - footerReserve;
  const footerY = innerY + innerH - 5;
  const centerX = widthPt / 2;

  const isFourUp = layout === '4-up';
  const cols = 2;
  const rows = isFourUp ? 2 : 3;
  const cardW = innerW / cols;
  const cardH = gridH / rows;

  const presetOption =
    PUN_PRESETS.find((option) => option.id === punPreset) ?? PUN_PRESETS[0];
  const rawHeadline =
    punPreset === 'custom'
      ? customPun.trim() || "Happy Valentine's Day!"
      : presetOption.headline;
  const punLines = wrapPunLines(rawHeadline, isFourUp ? 22 : 20);
  const longestPunLine = Math.max(...punLines.map((line) => line.length));

  const trimmedFrom = clampName(childName, 26);
  const totalPages = pages.length;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Responsive card proportions cleanly scaled to Letter or A4 cell dimensions
  const frameInset = isFourUp ? 9 : 7;
  const frameW = cardW - frameInset * 2;
  const frameH = cardH - frameInset * 2;
  const cardPadX = isFourUp ? 20 : 16;

  const baseHeadlineFontSize = isFourUp
    ? punLines.length === 1
      ? longestPunLine > 18
        ? 16
        : 17.5
      : longestPunLine > 18
        ? 14.5
        : 16
    : punLines.length === 1
      ? longestPunLine > 18
        ? 13
        : 14.5
      : longestPunLine > 18
        ? 12
        : 13.2;

  const illustrationScale = isFourUp
    ? Math.min(1.22, (frameH * 0.31) / 80)
    : Math.min(0.88, (frameH * 0.31) / 80);

  return (
    <>
      {pages.map((slots, pageIndex) => {
        const pageNumber = pageIndex + 1;

        return (
          <div
            key={`${paper.id}-${layout}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`Classroom Valentine Cards - Sheet ${pageNumber} of ${totalPages}`}
            >
              {/* Full-bleed flat sheet background */}
              <rect
                x={0}
                y={0}
                width={widthPt}
                height={heightPt}
                fill={palette.pageFill}
              />

              {/* Multi-Up Valentine Cards */}
              {slots.map((recipient, slotIndex) => {
                const col = slotIndex % cols;
                const row = Math.floor(slotIndex / cols);
                const cellX = innerX + col * cardW;
                const cellY = innerY + row * cardH;
                const frameX = cellX + frameInset;
                const frameY = cellY + frameInset;
                const cardCenterX = frameX + frameW / 2;

                const kickerY = frameY + (isFourUp ? 25 : 17);
                const artCenterY = frameY + frameH * (isFourUp ? 0.36 : 0.34);
                const punBaseY = frameY + frameH * (isFourUp ? 0.62 : 0.61);
                const punLineStep = isFourUp ? 20 : 16;

                const toY = frameY + frameH - (isFourUp ? 54 : 38);
                const fromY = frameY + frameH - (isFourUp ? 24 : 16);
                const textLeft = frameX + cardPadX;
                const textRight = frameX + frameW - cardPadX;
                const labelFontSize = isFourUp ? 11 : 9.5;
                const nameLineStartX = textLeft + (isFourUp ? 38 : 32);
                const nameLineCenterX = (nameLineStartX + textRight) / 2;

                const displayTo = recipient ? clampName(recipient, 26) : '';
                const toNameFontSize =
                  displayTo.length > 18
                    ? isFourUp
                      ? 11
                      : 9.5
                    : isFourUp
                      ? 13
                      : 11;
                const fromNameFontSize =
                  trimmedFrom.length > 18
                    ? isFourUp
                      ? 10.5
                      : 9.2
                    : isFourUp
                      ? 12.5
                      : 10.5;

                const cornerOffsetX = frameW / 2 - (isFourUp ? 19 : 15);
                const cornerAccentY = kickerY - 2.5;

                return (
                  <g key={`card-${pageNumber}-${slotIndex}`}>
                    {/* Card inner rounded frame */}
                    <rect
                      x={frameX}
                      y={frameY}
                      width={frameW}
                      height={frameH}
                      rx={isFourUp ? 12 : 9}
                      fill={palette.cardFill}
                      stroke={palette.cardBorder}
                      strokeWidth={palette.cardBorderWidth}
                    />

                    {/* Minimalist corner motif accents */}
                    {themeId === 'dino-valentine' || themeId === 'starry-galaxy' ? (
                      <g>
                        <polygon
                          points={starPoints(
                            cardCenterX - cornerOffsetX,
                            cornerAccentY,
                            isFourUp ? 5.2 : 4.2,
                            isFourUp ? 2.3 : 1.9
                          )}
                          fill={palette.artStarFill}
                          stroke={palette.artStroke}
                          strokeWidth={0.75}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points={starPoints(
                            cardCenterX + cornerOffsetX,
                            cornerAccentY,
                            isFourUp ? 5.2 : 4.2,
                            isFourUp ? 2.3 : 1.9
                          )}
                          fill={palette.artStarFill}
                          stroke={palette.artStroke}
                          strokeWidth={0.75}
                          strokeLinejoin="round"
                        />
                      </g>
                    ) : (
                      <g>
                        <path
                          d={heartPath(
                            cardCenterX - cornerOffsetX,
                            cornerAccentY,
                            isFourUp ? 4.8 : 3.9
                          )}
                          fill={palette.artHeartFill}
                          stroke={
                            palette.isColoringLineArt ? palette.artStroke : 'none'
                          }
                          strokeWidth={0.85}
                        />
                        <path
                          d={heartPath(
                            cardCenterX + cornerOffsetX,
                            cornerAccentY,
                            isFourUp ? 4.8 : 3.9
                          )}
                          fill={palette.artHeartFill}
                          stroke={
                            palette.isColoringLineArt ? palette.artStroke : 'none'
                          }
                          strokeWidth={0.85}
                        />
                      </g>
                    )}

                    {/* Top Kicker */}
                    <text
                      x={cardCenterX}
                      y={kickerY}
                      fill={palette.kickerFill}
                      fontFamily={palette.bodyFont}
                      fontSize={isFourUp ? 8.5 : 7.2}
                      fontWeight={700}
                      letterSpacing={1.3}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      HAPPY VALENTINE&apos;S DAY
                    </text>

                    {/* Pun-Matched Central Vector Illustration */}
                    <CardIllustration
                      punPreset={punPreset}
                      themeId={themeId}
                      palette={palette}
                      cx={cardCenterX}
                      cy={artCenterY}
                      scale={illustrationScale}
                    />

                    {/* Fun Pun Headline (1 or 2 clean lines) */}
                    {punLines.length === 1 ? (
                      <text
                        x={cardCenterX}
                        y={punBaseY + 3}
                        fill={palette.headlineFill}
                        fontFamily={palette.headlineFont}
                        fontSize={baseHeadlineFontSize}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {punLines[0]}
                      </text>
                    ) : (
                      <g>
                        <text
                          x={cardCenterX}
                          y={punBaseY - punLineStep * 0.32}
                          fill={palette.headlineFill}
                          fontFamily={palette.headlineFont}
                          fontSize={baseHeadlineFontSize}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {punLines[0]}
                        </text>
                        <text
                          x={cardCenterX}
                          y={punBaseY + punLineStep * 0.68}
                          fill={palette.headlineFill}
                          fontFamily={palette.headlineFont}
                          fontSize={baseHeadlineFontSize}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          {punLines[1]}
                        </text>
                      </g>
                    )}

                    {/* Recipient Line ("To:") */}
                    <text
                      x={textLeft}
                      y={toY}
                      fill={palette.labelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={labelFontSize}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      To:
                    </text>
                    {displayTo ? (
                      <text
                        x={nameLineCenterX}
                        y={toY}
                        fill={palette.nameFill}
                        fontFamily={palette.bodyFont}
                        fontSize={toNameFontSize}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {displayTo}
                      </text>
                    ) : null}
                    <line
                      x1={nameLineStartX}
                      y1={toY + 4}
                      x2={textRight}
                      y2={toY + 4}
                      stroke={palette.ruleStroke}
                      strokeWidth={0.75}
                      strokeDasharray={displayTo ? undefined : '2 2.5'}
                    />

                    {/* Sender Line ("From:") */}
                    <text
                      x={textLeft}
                      y={fromY}
                      fill={palette.labelFill}
                      fontFamily={palette.bodyFont}
                      fontSize={labelFontSize}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      From:
                    </text>
                    {trimmedFrom ? (
                      <text
                        x={nameLineCenterX}
                        y={fromY}
                        fill={palette.nameFill}
                        fontFamily={palette.bodyFont}
                        fontSize={fromNameFontSize}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {trimmedFrom}
                      </text>
                    ) : null}
                    <line
                      x1={nameLineStartX}
                      y1={fromY + 4}
                      x2={textRight}
                      y2={fromY + 4}
                      stroke={palette.ruleStroke}
                      strokeWidth={0.75}
                      strokeDasharray={trimmedFrom ? undefined : '2 2.5'}
                    />
                  </g>
                );
              })}

              {/* Single-Stroke Shared Dashed Trim Lines (Outer + Internal Cut Guides) */}
              <g>
                <rect
                  x={innerX}
                  y={innerY}
                  width={innerW}
                  height={gridH}
                  fill="none"
                  stroke={palette.trimStroke}
                  strokeWidth={0.85}
                  strokeDasharray="4 4"
                />
                <line
                  x1={innerX + cardW}
                  y1={innerY}
                  x2={innerX + cardW}
                  y2={innerY + gridH}
                  stroke={palette.trimStroke}
                  strokeWidth={0.85}
                  strokeDasharray="4 4"
                />
                {Array.from({ length: rows - 1 }, (_, idx) => {
                  const cutY = innerY + (idx + 1) * cardH;
                  return (
                    <line
                      key={`hcut-${idx}`}
                      x1={innerX}
                      y1={cutY}
                      x2={innerX + innerW}
                      y2={cutY}
                      stroke={palette.trimStroke}
                      strokeWidth={0.85}
                      strokeDasharray="4 4"
                    />
                  );
                })}
              </g>

              {/* Sheet Footer Metadata & Conditional Free-Tier Centered Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill={palette.footerMutedFill}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                dominantBaseline="alphabetic"
              >
                {`${paper.shortLabel} · ${isFourUp ? '4-Up (2×2)' : '6-Up (2×3)'} · Dashed Trim Lines`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={palette.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill={palette.footerStrongFill}
                fontFamily={palette.metaFont}
                fontSize={7.8}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Sheet ${pageNumber} of ${totalPages}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
