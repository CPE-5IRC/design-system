import type { StyleProp, ViewStyle } from 'react-native';
import { Circle, Path, Svg } from 'react-native-svg';
import type { Drawing } from '../../shared/brand/geometry.ts';
import { brand } from '../../shared/tokens/color.ts';

export interface DrawingProps {
  /** Hauteur en dp ; la largeur suit les proportions du dessin. */
  height?: number;
  /** Couleur du trait. */
  color?: string;
  /** Couleur du point. */
  dot?: string;
  /** Texte lu par VoiceOver et TalkBack. */
  label?: string;
  style?: StyleProp<ViewStyle>;
}

export function DrawingSvg({
  drawing,
  height = 24,
  color,
  dot = brand.signal,
  label,
  style,
}: DrawingProps & { drawing: Drawing }) {
  const { viewBox, width: w, height: h, strokeWidth, paths, dot: d } = drawing;
  return (
    <Svg
      viewBox={viewBox}
      height={height}
      width={(height * w) / h}
      fill="none"
      stroke={color ?? brand.bitume}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
      style={style}
    >
      {paths.map((path) => (
        <Path key={path} d={path} />
      ))}
      <Circle cx={d.cx} cy={d.cy} r={d.r} fill={dot} stroke="none" />
    </Svg>
  );
}
