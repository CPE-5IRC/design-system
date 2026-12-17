declare const require: (path: string) => number;

/**
 * Fichiers de police pour `useFonts` (expo-font). La clé est le `fontFamily`
 * à utiliser en natif, donnée par `fontFace(role, weight)`.
 */
export const fonts = {
  'Gabarito-Bold': require('../../assets/fonts/Gabarito/Gabarito-Bold.ttf'),
  'Gabarito-ExtraBold': require('../../assets/fonts/Gabarito/Gabarito-ExtraBold.ttf'),
  'Figtree-Regular': require('../../assets/fonts/Figtree/Figtree-Regular.ttf'),
  'Figtree-Medium': require('../../assets/fonts/Figtree/Figtree-Medium.ttf'),
  'Figtree-SemiBold': require('../../assets/fonts/Figtree/Figtree-SemiBold.ttf'),
  'Figtree-Bold': require('../../assets/fonts/Figtree/Figtree-Bold.ttf'),
  'DMMono-Regular': require('../../assets/fonts/DMMono/DMMono-Regular.ttf'),
  'DMMono-Medium': require('../../assets/fonts/DMMono/DMMono-Medium.ttf'),
};
