/**
 * Dessin du logotype et du symbole, partagé par les composants web, natifs
 * et par le script qui génère les SVG et les icônes d'app.
 * Le point se pose toujours à droite.
 */
export interface Drawing {
  viewBox: string;
  width: number;
  height: number;
  strokeWidth: number;
  /** Tracés en trait, sans remplissage. */
  paths: readonly string[];
  dot: { cx: number; cy: number; r: number };
}

export const logo: Drawing = {
  viewBox: '-14 -48 622 200',
  width: 622,
  height: 200,
  strokeWidth: 20,
  paths: [
    'M18 -35V66a34 34 0 0 0 34 34M0 13h46',
    'M80 50h74a37 37 0 1 0-15.8 30.3',
    'M190 100V13m0 27a27 27 0 0 1 54 0v60m0-60a27 27 0 0 1 54 0v60',
    'M340 13v127',
    'M340 50a37 37 0 1 0 74 0a37 37 0 1 0-74 0',
    'M483 13h66a37 37 0 0 1 0 74h-66a37 37 0 0 1 0-74z',
  ],
  dot: { cx: 549, cy: 50, r: 11 },
};

export const mark: Drawing = {
  viewBox: '0 0 176 100',
  width: 176,
  height: 100,
  strokeWidth: 20,
  paths: ['M50 13h76a37 37 0 0 1 0 74h-76a37 37 0 0 1 0-74z'],
  dot: { cx: 126, cy: 50, r: 11 },
};
