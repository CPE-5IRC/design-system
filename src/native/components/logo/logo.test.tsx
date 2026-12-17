import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { brand } from '../../../shared/tokens/color.ts';
import { Logo } from './logo.tsx';

test('is labelled and keeps its proportions', () => {
  render(<Logo height={50} />);
  const svg = screen.getByRole('img', { name: 'TEMPO' });
  expect(svg.getAttribute('width')).toBe('155.5');
});

test('draws in bitume with a signal dot by default', () => {
  const { container } = render(<Logo />);
  expect(container.querySelector('svg')?.getAttribute('stroke')).toBe(brand.bitume);
  expect(container.querySelector('circle')?.getAttribute('fill')).toBe(brand.signal);
});
