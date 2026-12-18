export interface Example {
  /** La situation, en quelques mots. */
  when?: string;
  say: string;
  avoid: string;
}

/** Une phrase dans la marque, et sa version à éviter. */
export function DoDont({ examples }: { examples: Example[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {examples.map((e) => (
        <div key={e.say}>
          {e.when ? (
            <div style={{ font: '400 12px/16px var(--font-mono)', color: 'var(--color-ink-subtle)', marginBottom: 6 }}>
              {e.when}
            </div>
          ) : null}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <p style={{ margin: 0, padding: 16, borderRadius: 14, background: 'var(--color-signal-soft)' }}>
              <strong style={{ color: 'var(--color-signal-ink)' }}>On dit</strong>
              <br />
              {e.say}
            </p>
            <p style={{ margin: 0, padding: 16, borderRadius: 14, background: 'var(--color-red-soft)' }}>
              <strong style={{ color: 'var(--color-red-ink)' }}>On évite</strong>
              <br />
              <s>{e.avoid}</s>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
