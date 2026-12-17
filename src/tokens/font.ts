export type FontRole = 'display' | 'sans' | 'mono';
export type FontWeight = 400 | 500 | 600 | 700 | 800;

/** Familles et graisses livrées dans `assets/fonts`. */
export const font = {
  display: { family: 'Gabarito', file: 'Gabarito', weights: [700, 800] },
  sans: { family: 'Figtree', file: 'Figtree', weights: [400, 500, 600, 700] },
  mono: { family: 'DM Mono', file: 'DMMono', weights: [400, 500] },
} as const satisfies Record<FontRole, { family: string; file: string; weights: readonly FontWeight[] }>;

const weightName: Record<FontWeight, string> = {
  400: 'Regular',
  500: 'Medium',
  600: 'SemiBold',
  700: 'Bold',
  800: 'ExtraBold',
};

/**
 * Nom d'une graisse, tel que chargé en natif (`fontFamily`) et nom de son fichier.
 * Ex. `fontFace('display', 800)` → `'Gabarito-ExtraBold'`.
 */
export function fontFace(role: FontRole, weight: FontWeight): string {
  return `${font[role].file}-${weightName[weight]}`;
}
