import type { StyleProp, ViewStyle } from 'react-native';
import type { IconName } from '../../../shared/icons/names.ts';
import { brand } from '../../../shared/tokens/color.ts';
import { icons } from '../../icons/registry.ts';

export interface IconProps {
  name: IconName;
  /** Taille en dp. Le trait reste à 2 pour garder toutes les icônes homogènes. */
  size?: number;
  color?: string;
  /** Texte lu par VoiceOver et TalkBack. Sans lui, l'icône est décorative. */
  label?: string;
  style?: StyleProp<ViewStyle>;
}

export function Icon({ name, size = 24, color = brand.bitume, label, style }: IconProps) {
  const Glyph = icons[name];
  return <Glyph size={size} color={color} role={label ? 'img' : undefined} aria-label={label} style={style} />;
}
