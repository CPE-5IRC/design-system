import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { brand } from '../../../shared/tokens/color.ts';
import { Mark } from './mark.tsx';

test('is labelled and keeps its proportions', () => {
  render(<Mark height={50} />);
  expect(screen.getByRole('img', { name: 'TEMPO' }).getAttribute('width')).toBe('88');
});

test('lets the dot carry the traffic state', () => {
  const { container } = render(<Mark dot={brand.amber} />);
  expect(container.querySelector('circle')?.getAttribute('fill')).toBe(brand.amber);
});
