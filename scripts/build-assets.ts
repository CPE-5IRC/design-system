/**
 * Génère assets/logos (SVG) et assets/app (icônes et écran de lancement) à partir
 * de la géométrie du logo. À relancer quand le dessin ou les couleurs de marque changent.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import { type Drawing, logo, mark } from '../src/shared/brand/geometry.ts';
import { brand } from '../src/shared/tokens/color.ts';

interface Draw {
  drawing: Drawing;
  ink: string;
  dot: string;
}

const shapes = ({ drawing: d, ink, dot }: Draw) =>
  `<g fill="none" stroke="${ink}" stroke-width="${d.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${d.paths
    .map((p) => `<path d="${p}"/>`)
    .join('')}</g><circle cx="${d.dot.cx}" cy="${d.dot.cy}" r="${d.dot.r}" fill="${dot}"/>`;

const svg = (draw: Draw) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${draw.drawing.viewBox}" width="${draw.drawing.width}" height="${draw.drawing.height}">${shapes(draw)}</svg>\n`;

/** Carré de `size` px, avec le dessin centré sur `scale` de la largeur. */
const square = (draw: Draw, size: number, scale: number, background?: string, radius = 0) => {
  const [x, y, w, h] = draw.drawing.viewBox.split(' ').map(Number) as [number, number, number, number];
  const k = (size * scale) / w;
  const tx = (size - w * k) / 2 - x * k;
  const ty = (size - h * k) / 2 - y * k;
  const bg = background ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${bg}<g transform="translate(${tx} ${ty}) scale(${k})">${shapes(draw)}</g></svg>\n`;
};

const png = (source: string) => new Resvg(source).render().asPng();

const onGreen: Draw = { drawing: mark, ink: brand.bitume, dot: '#FFFFFF' };

const logos: Record<string, Draw> = {
  logo: { drawing: logo, ink: brand.bitume, dot: brand.signal },
  'logo-inverse': { drawing: logo, ink: '#FFFFFF', dot: brand.signal },
  mark: { drawing: mark, ink: brand.bitume, dot: brand.signal },
  'mark-inverse': { drawing: mark, ink: '#FFFFFF', dot: brand.signal },
};

mkdirSync('assets/logos', { recursive: true });
for (const [name, draw] of Object.entries(logos)) writeFileSync(`assets/logos/${name}.svg`, svg(draw));

mkdirSync('assets/app', { recursive: true });
const app: Record<string, Buffer | string> = {
  // iOS : carré plein, le système arrondit les coins.
  'icon.png': png(square(onGreen, 1024, 0.62, brand.signal)),
  // Android : premier plan dans la zone sûre (66 % du centre), fond = brand.signal.
  'adaptive-icon.png': png(square(onGreen, 1024, 0.44)),
  'monochrome-icon.png': png(square({ ...onGreen, ink: '#FFFFFF' }, 1024, 0.44)),
  // Écran de lancement : centré sur un fond brand.signal.
  'splash-icon.png': png(square(onGreen, 1024, 0.5)),
  'favicon.svg': square(onGreen, 64, 0.7, brand.signal, 14),
  'favicon.png': png(square(onGreen, 48, 0.7, brand.signal, 10)),
};
for (const [name, data] of Object.entries(app)) writeFileSync(`assets/app/${name}`, data);
