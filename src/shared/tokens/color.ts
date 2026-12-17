const light = {
  signal: '#00C48C',
  signalStrong: '#00A877',
  onSignal: '#12161A',
  signalInk: '#00704E',
  signalSoft: '#DDF6EC',
  amber: '#FFB21E',
  onAmber: '#12161A',
  amberInk: '#8A5A00',
  amberSoft: '#FFF1D6',
  red: '#F2463A',
  onRed: '#12161A',
  redInk: '#B8261B',
  redSoft: '#FDE3E0',
  surface: '#EEF1EF',
  surfaceRaised: '#FFFFFF',
  surfaceSunken: '#E3E8E5',
  surfaceInverse: '#12161A',
  ink: '#12161A',
  inkMuted: '#3B4540',
  inkSubtle: '#59655F',
  inkInverse: '#FFFFFF',
  line: '#DCE2DE',
  lineStrong: '#7F8A84',
  focus: '#00704E',
} as const;

export type ColorName = keyof typeof light;

const dark: Record<ColorName, string> = {
  signal: '#00C48C',
  signalStrong: '#19D39C',
  onSignal: '#12161A',
  signalInk: '#3DDBA6',
  signalSoft: '#0F3328',
  amber: '#FFB21E',
  onAmber: '#12161A',
  amberInk: '#FFC75A',
  amberSoft: '#3A2C0D',
  red: '#FF5A4E',
  onRed: '#12161A',
  redInk: '#FF8A80',
  redSoft: '#3D1714',
  surface: '#0B0E11',
  surfaceRaised: '#161B20',
  surfaceSunken: '#070A0C',
  surfaceInverse: '#EEF1EF',
  ink: '#EEF1EF',
  inkMuted: '#B5C0BA',
  inkSubtle: '#8A9690',
  inkInverse: '#12161A',
  line: '#2A3238',
  lineStrong: '#6B7780',
  focus: '#3DDBA6',
};

/** Jour : app usager et console de jour. Nuit : salle de supervision. */
export const color = { light, dark };

/** Couleurs de marque, identiques dans les deux thèmes. */
export const brand = {
  signal: '#00C48C',
  amber: '#FFB21E',
  red: '#F2463A',
  bitume: '#12161A',
  beton: '#EEF1EF',
} as const;
