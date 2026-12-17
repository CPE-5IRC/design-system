import { logo } from '../../../shared/brand/geometry.ts';
import { type DrawingProps, DrawingSvg } from '../../brand/drawing.tsx';

export type LogoProps = DrawingProps;

/** Logotype « tempo ». */
export function Logo({ height = 32, label = 'TEMPO', ...props }: LogoProps) {
  return <DrawingSvg drawing={logo} height={height} label={label} {...props} />;
}
