import { create } from 'storybook/theming';
import { brand, color } from '../src/shared/tokens/index.ts';

export const theme = create({
  base: 'light',
  brandTitle: 'TEMPO · design system',
  brandImage: './assets/logos/logo.svg',
  brandTarget: '_self',
  colorPrimary: brand.signal,
  colorSecondary: color.light.signalInk,
  appBg: color.light.surface,
  appContentBg: color.light.surfaceRaised,
  appBorderColor: color.light.line,
  appBorderRadius: 14,
  textColor: color.light.ink,
  textMutedColor: color.light.inkSubtle,
  barSelectedColor: color.light.signalInk,
  fontBase: "'Figtree', system-ui, sans-serif",
  fontCode: "'DM Mono', ui-monospace, monospace",
});
