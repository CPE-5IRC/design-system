import type { FontRole, FontWeight } from './font.ts';

export interface TextStyle {
  role: FontRole;
  weight: FontWeight;
  size: number;
  lineHeight: number;
  /** En em : multiplier par `size` pour obtenir des px en natif. */
  letterSpacing: number;
}

export const text = {
  displayXl: { role: 'display', weight: 800, size: 64, lineHeight: 64, letterSpacing: -0.03 },
  displayL: { role: 'display', weight: 700, size: 48, lineHeight: 50, letterSpacing: -0.02 },
  title: { role: 'display', weight: 700, size: 32, lineHeight: 36, letterSpacing: -0.02 },
  heading: { role: 'display', weight: 700, size: 22, lineHeight: 28, letterSpacing: -0.01 },
  bodyL: { role: 'sans', weight: 400, size: 18, lineHeight: 28, letterSpacing: 0 },
  body: { role: 'sans', weight: 400, size: 16, lineHeight: 24, letterSpacing: 0 },
  bodyS: { role: 'sans', weight: 400, size: 14, lineHeight: 20, letterSpacing: 0 },
  label: { role: 'sans', weight: 600, size: 14, lineHeight: 20, letterSpacing: 0 },
  data: { role: 'mono', weight: 500, size: 14, lineHeight: 20, letterSpacing: 0 },
  eyebrow: { role: 'mono', weight: 400, size: 12, lineHeight: 16, letterSpacing: 0.02 },
} as const satisfies Record<string, TextStyle>;
