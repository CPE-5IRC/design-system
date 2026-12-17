import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { iconNames } from '../../../shared/icons/names.ts';
import { Icon } from './icon.tsx';

test.each(iconNames)('draws %s on the 24 grid with a 2 stroke', (name) => {
  const { container } = render(<Icon name={name} size={32} />);
  const svg = container.querySelector('svg');
  expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
  expect(svg?.getAttribute('width')).toBe('32');
  expect(svg?.getAttribute('stroke-width')).toBe('2');
  expect(svg?.children.length).toBeGreaterThan(0);
});

test('is hidden from screen readers unless labelled', () => {
  const { container, rerender } = render(<Icon name="alert" />);
  expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  rerender(<Icon name="alert" label="Alerte" />);
  expect(screen.getByRole('img', { name: 'Alerte' })).toBeTruthy();
});
