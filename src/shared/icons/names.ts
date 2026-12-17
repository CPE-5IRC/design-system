/**
 * Noms des icônes TEMPO, partagés par le web et le natif.
 * Ajouter une icône : un nom ici, puis la même entrée dans `registry.web.ts` et `registry.native.ts`.
 */
export const iconNames = [
  'alert',
  'arrow-right',
  'calendar',
  'car',
  'chart',
  'check',
  'chevron-right',
  'close',
  'filter',
  'info',
  'intersection',
  'map',
  'notification',
  'plus',
  'position',
  'roadworks',
  'route',
  'schedule',
  'search',
  'sensor',
  'settings',
  'traffic-light',
  'user',
] as const;

export type IconName = (typeof iconNames)[number];
