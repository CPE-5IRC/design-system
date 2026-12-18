import { Icon, iconNames } from '../../src/web/index.ts';

/** Toutes les icônes, sous le nom qu'on passe au composant. */
export function IconGrid({ size = 28 }: { size?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))', gap: 8 }}>
      {iconNames.map((name) => (
        <div
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            padding: '16px 4px',
            borderRadius: 14,
            background: 'var(--color-surface)',
          }}
        >
          <Icon name={name} size={size} color="var(--color-ink)" />
          <code style={{ fontSize: 12 }}>{name}</code>
        </div>
      ))}
    </div>
  );
}
