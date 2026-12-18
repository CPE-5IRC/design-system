import { type ColorName, color } from '../../src/shared/tokens/index.ts';

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export interface BrandColor {
  name: string;
  hex: string;
  use: string;
}

/** Les couleurs de marque, en grands aplats. */
export function BrandColors({ colors }: { colors: BrandColor[] }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 16 }}>
      {colors.map((c) => (
        <figure key={c.name} style={{ margin: 0 }}>
          <div style={{ height: 120, borderRadius: 14, background: c.hex, border: '1px solid var(--color-line)' }} />
          <figcaption style={{ marginTop: 8 }}>
            <strong>{c.name}</strong> <code>{c.hex}</code>
            <div style={{ color: 'var(--color-ink-subtle)', fontSize: 14 }}>{c.use}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Chaque token de couleur, en Jour et en Nuit, avec sa variable CSS. */
export function ColorTokens() {
  return (
    <table>
      <thead>
        <tr>
          <th>Token</th>
          <th>Jour</th>
          <th>Nuit</th>
        </tr>
      </thead>
      <tbody>
        {(Object.keys(color.light) as ColorName[]).map((name) => (
          <tr key={name}>
            <td>
              <code>--color-{kebab(name)}</code>
            </td>
            {(['light', 'dark'] as const).map((theme) => (
              <td key={theme}>
                <span
                  style={{
                    display: 'inline-block',
                    width: 16,
                    height: 16,
                    borderRadius: 4,
                    background: color[theme][name],
                    border: '1px solid var(--color-line)',
                    verticalAlign: 'middle',
                    marginRight: 8,
                  }}
                />
                <code>{color[theme][name]}</code>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
