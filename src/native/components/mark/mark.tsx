import { mark } from '../../../shared/brand/geometry.ts';
import { type DrawingProps, DrawingSvg } from '../../brand/drawing.tsx';

export type MarkProps = DrawingProps;

/** Symbole : la capsule et son point, qui peut prendre la couleur de l'état du trafic. */
export function Mark({ label = 'TEMPO', ...props }: MarkProps) {
  return <DrawingSvg drawing={mark} label={label} {...props} />;
}
