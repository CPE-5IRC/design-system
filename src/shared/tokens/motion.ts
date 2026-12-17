/** Tout bouge à 100 bpm : un battement de 600 ms et ses fractions. */
export const duration = {
  quarter: 150,
  half: 300,
  beat: 600,
  double: 1200,
} as const;

/** Courbes de Bézier cubiques, utilisables telles quelles avec `Easing.bezier`. */
export const easing = {
  /** Aller-retour du point, boucles. */
  beat: [0.45, 0, 0.55, 1],
  /** Entrées et remplissages : arrive vite, se pose en douceur. */
  arrive: [0.3, 0, 0.2, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;
