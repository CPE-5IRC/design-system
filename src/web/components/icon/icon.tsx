import type { IconName } from '../../../shared/icons/names.ts';
import { icons } from '../../icons/registry.ts';

export interface IconProps {
  name: IconName;
  /** Taille en px. Le trait reste à 2 pour garder toutes les icônes homogènes. */
  size?: number;
  /** Par défaut, la couleur du texte. */
  color?: string;
  /** Texte lu par les lecteurs d'écran. Sans lui, l'icône est décorative. */
  label?: string;
  className?: string;
}

export function Icon({ name, size = 24, color, label, className }: IconProps) {
  const Glyph = icons[name];
  return <Glyph size={size} color={color} aria-label={label} role={label ? 'img' : undefined} className={className} />;
}
