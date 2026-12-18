import type { ReactNode } from 'react';
import { Logo } from '../../src/web/index.ts';

export interface PosterProps {
  /** Format, affiché sous l'affiche. */
  format: string;
  tone?: 'signal' | 'bitume';
  children: ReactNode;
  footnote?: string;
}

/** Une affiche de campagne : une phrase, un aplat, le logo. */
export function Poster({ format, tone = 'signal', children, footnote }: PosterProps) {
  const ink = tone === 'signal' ? 'var(--color-on-signal)' : '#fff';
  return (
    <figure style={{ margin: 0 }}>
      <div
        style={{
          aspectRatio: '120 / 176',
          borderRadius: 14,
          padding: 28,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: tone === 'signal' ? 'var(--color-signal)' : 'var(--color-surface-inverse)',
          color: ink,
        }}
      >
        <p style={{ margin: 0, font: '800 34px/36px var(--font-display)', letterSpacing: '-0.03em' }}>{children}</p>
        <div>
          {footnote ? <p style={{ margin: '0 0 16px', font: '500 15px/20px var(--font-sans)' }}>{footnote}</p> : null}
          <Logo height={28} color={ink} dot={tone === 'signal' ? '#fff' : undefined} />
        </div>
      </div>
      <figcaption style={{ marginTop: 8, font: '400 12px/16px var(--font-mono)', color: 'var(--color-ink-subtle)' }}>
        {format}
      </figcaption>
    </figure>
  );
}

/** Plusieurs affiches côte à côte. */
export function Posters({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
      {children}
    </div>
  );
}
