import { type DrawingProps, DrawingSvg } from '../../brand/drawing.native.tsx';
import { logo } from '../../brand/geometry.ts';

export type LogoProps = DrawingProps;

/** Logotype « tempo ». */
export function Logo({ height = 32, label = 'TEMPO', ...props }: LogoProps) {
  return <DrawingSvg drawing={logo} height={height} label={label} {...props} />;
}
