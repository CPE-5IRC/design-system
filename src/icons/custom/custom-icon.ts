/**
 * Icône maison au format Lucide : grille de 24, trait de 2, bouts et angles arrondis,
 * 1 de marge, 2 d'écart entre éléments. Voir https://lucide.dev/guide/design/icon-design-guide
 */
export interface CustomIcon {
  name: string;
  node: [tag: 'path' | 'circle' | 'rect' | 'line', attributes: Record<string, string>][];
}
