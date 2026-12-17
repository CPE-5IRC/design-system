import type { Drawing } from '../../shared/brand/geometry.ts';
import { brand } from '../../shared/tokens/color.ts';

export interface DrawingProps {
  /** Hauteur en px ; la largeur suit les proportions du dessin. */
  height?: number;
  /** Couleur du trait. Par défaut, la couleur du texte. */
  color?: string;
  /** Couleur du point. */
  dot?: string;
  /** Texte lu par les lecteurs d'écran. */
  label?: string;
  className?: string;
}

export function DrawingSvg({
  drawing,
  height = 24,
  color,
  dot = brand.signal,
  label,
  className,
}: DrawingProps & { drawing: Drawing }) {
  const { viewBox, width: w, height: h, strokeWidth, paths, dot: d } = drawing;
  return (
    <svg
      viewBox={viewBox}
      height={height}
      width={(height * w) / h}
      fill="none"
      stroke={color ?? 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
      className={className}
    >
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
      <circle cx={d.cx} cy={d.cy} r={d.r} fill={dot} stroke="none" />
    </svg>
  );
}
