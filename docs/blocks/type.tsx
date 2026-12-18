import { font, text } from '../../src/shared/tokens/index.ts';

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Chaque style de texte, rendu avec sa classe CSS. */
export function TypeScale({ sample = 'Ton trajet de 8 h est fluide.' }: { sample?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {Object.entries(text).map(([name, t]) => (
        <div key={name} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 16, alignItems: 'baseline' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-ink-subtle)' }}>
            .text-{kebab(name)}
            <br />
            {font[t.role].family} {t.weight} · {t.size}/{t.lineHeight}
          </div>
          {/* En ligne : les styles des pages Storybook passeraient devant la classe. */}
          <div
            style={{
              font: `${t.weight} ${t.size}px/${t.lineHeight}px var(--font-${t.role})`,
              letterSpacing: `${t.letterSpacing}em`,
            }}
          >
            {sample}
          </div>
        </div>
      ))}
    </div>
  );
}
