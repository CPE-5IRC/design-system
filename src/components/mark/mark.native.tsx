import { type DrawingProps, DrawingSvg } from '../../brand/drawing.native.tsx';
import { mark } from '../../brand/geometry.ts';

export type MarkProps = DrawingProps;

/** Symbole : la capsule et son point, qui peut prendre la couleur de l'état du trafic. */
export function Mark({ label = 'TEMPO', ...props }: MarkProps) {
  return <DrawingSvg drawing={mark} label={label} {...props} />;
}
