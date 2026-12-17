/** Génère dist/css/tokens.css et dist/css/fonts.css à partir des tokens. */
import { mkdirSync, writeFileSync } from 'node:fs';
import {
  type ColorName,
  color,
  duration,
  easing,
  type FontRole,
  font,
  fontFace,
  radius,
  shadow,
  space,
  text,
} from '../src/shared/tokens/index.ts';

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const block = (selector: string, vars: [string, string | number][]) =>
  `${selector} {\n${vars.map(([k, v]) => `  --${k}: ${v};`).join('\n')}\n}\n`;
const themed = (theme: 'light' | 'dark'): [string, string][] => [
  ...Object.entries(color[theme]).map(([k, v]): [string, string] => [`color-${kebab(k as ColorName)}`, v]),
  ...Object.entries(shadow).map(([k, v]): [string, string] => [`shadow-${k}`, v[theme]]),
];
const stack: Record<FontRole, string> = {
  display: `'${font.display.family}', '${font.sans.family}', system-ui, sans-serif`,
  sans: `'${font.sans.family}', system-ui, sans-serif`,
  mono: `'${font.mono.family}', ui-monospace, monospace`,
};

const tokens = [
  block(':root', [
    ...themed('light'),
    ...Object.entries(space).map(([k, v]): [string, string] => [`space-${k}`, `${v}px`]),
    ...Object.entries(radius).map(([k, v]): [string, string] => [`radius-${k}`, `${v}px`]),
    ...Object.entries(duration).map(([k, v]): [string, string] => [`duration-${k}`, `${v}ms`]),
    ...Object.entries(easing).map(([k, v]): [string, string] => [`ease-${k}`, `cubic-bezier(${v.join(', ')})`]),
    ...Object.entries(stack).map(([k, v]): [string, string] => [`font-${k}`, v]),
  ]),
  block("[data-theme='dark']", themed('dark')),
  ...Object.entries(text).map(
    ([k, t]) =>
      `.text-${kebab(k)} {\n  font: ${t.weight} ${t.size}px/${t.lineHeight}px var(--font-${t.role});\n  letter-spacing: ${t.letterSpacing}em;\n}\n`,
  ),
].join('\n');

const fonts = Object.entries(font)
  .flatMap(([role, f]) =>
    f.weights.map((weight) => {
      const file = `../../assets/fonts/${f.file}/${fontFace(role as FontRole, weight)}.woff2`;
      return `@font-face {\n  font-family: '${f.family}';\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('${file}') format('woff2');\n}\n`;
    }),
  )
  .join('\n');

mkdirSync('dist/css', { recursive: true });
writeFileSync('dist/css/tokens.css', tokens);
writeFileSync('dist/css/fonts.css', fonts);
