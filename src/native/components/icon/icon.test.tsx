import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { iconNames } from '../../../shared/icons/names.ts';
import { Icon } from './icon.tsx';

test.each(iconNames)('draws %s', (name) => {
  const { container } = render(<Icon name={name} />);
  expect(container.querySelector('svg')?.children.length).toBeGreaterThan(0);
});

test('is announced only when labelled', () => {
  const { rerender } = render(<Icon name="roadworks" />);
  expect(screen.queryByRole('img')).toBeNull();
  rerender(<Icon name="roadworks" label="Travaux" />);
  expect(screen.getByRole('img', { name: 'Travaux' })).toBeTruthy();
});
