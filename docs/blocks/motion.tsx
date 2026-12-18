import './motion.css';
import { mark } from '../../src/shared/brand/geometry.ts';
import { brand } from '../../src/shared/tokens/index.ts';

type Kind = 'beat' | 'loader' | 'state' | 'draw';

/** Le symbole animé : le point bat, charge, change d'état, ou le trait se dessine. */
export function MarkMotion({ kind }: { kind: Kind }) {
  const { viewBox, strokeWidth, paths, dot } = mark;
  return (
    <div className="tp-demo">
      <svg
        aria-hidden="true"
        viewBox={viewBox}
        width={176}
        height={100}
        className={kind === 'draw' ? 'tp-draw' : undefined}
      >
        {paths.map((d) => (
          <path key={d} d={d} fill="none" stroke="#fff" strokeWidth={strokeWidth} strokeLinecap="round" />
        ))}
        <circle
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={brand.signal}
          className={kind === 'draw' ? undefined : `tp-${kind}`}
        />
      </svg>
    </div>
  );
}

const lanes = [
  [80, 40, 120, 30, 60, 90],
  [50, 110, 40, 70, 30, 100],
  [120, 60, 30, 80, 50, 40],
];
const tint = [
  'var(--color-signal)',
  'var(--color-signal)',
  'var(--color-amber)',
  'var(--color-signal)',
  'var(--color-red)',
];
// Quatre copies de chaque file pour qu'elle boucle sans couture.
const flux = lanes.map((lane, row) => ({
  id: `lane-${row}`,
  caps: [...lane, ...lane, ...lane, ...lane].map((width, i) => ({
    id: `${row}-${i}`,
    width,
    background: tint[(i + row) % tint.length],
  })),
}));
const segments = [
  { id: 'a', flex: 5, background: 'var(--color-signal)' },
  { id: 'b', flex: 2, background: 'var(--color-amber)' },
  { id: 'c', flex: 4, background: 'var(--color-signal)' },
  { id: 'd', flex: 1, background: 'var(--color-red)' },
  { id: 'e', flex: 3, background: 'var(--color-signal)' },
];

/** Le flux : des files de capsules qui avancent vers la droite, chacune à sa vitesse. */
export function Flux() {
  return (
    <div className="tp-demo">
      <div className="tp-flux">
        {flux.map((lane) => (
          <div key={lane.id} className="tp-flux-row">
            {lane.caps.map((cap) => (
              <span key={cap.id} style={{ width: cap.width, background: cap.background }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** La jauge de trajet : un tronçon par état, et le point qui se pose à l'arrivée. */
export function Gauge() {
  return (
    <div className="tp-demo">
      <div className="tp-gauge">
        {segments.map((s) => (
          <span key={s.id} style={{ flex: s.flex, background: s.background }} />
        ))}
        <i />
      </div>
    </div>
  );
}
