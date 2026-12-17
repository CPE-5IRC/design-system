import type { Theme } from './theme.ts';

/** Syntaxe `box-shadow`, comprise par le web et par React Native (nouvelle architecture). */
export const shadow = {
  card: {
    light: '0 8px 24px rgba(18, 22, 26, 0.08)',
    dark: '0 8px 24px rgba(0, 0, 0, 0.45)',
  },
  sheet: {
    light: '0 -8px 32px rgba(18, 22, 26, 0.12)',
    dark: '0 -8px 32px rgba(0, 0, 0, 0.5)',
  },
} as const satisfies Record<string, Record<Theme, string>>;
