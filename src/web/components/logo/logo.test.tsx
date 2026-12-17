import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { brand } from '../../../shared/tokens/color.ts';
import { Logo } from './logo.tsx';

test('is labelled and keeps its proportions', () => {
  render(<Logo height={50} />);
  const svg = screen.getByRole('img', { name: 'TEMPO' });
  expect(svg.getAttribute('height')).toBe('50');
  expect(svg.getAttribute('width')).toBe('155.5');
});

test('rests the dot on the right, in signal green by default', () => {
  const { container } = render(<Logo />);
  const dot = container.querySelector('circle');
  expect(dot?.getAttribute('cx')).toBe('549');
  expect(dot?.getAttribute('fill')).toBe(brand.signal);
});

test('takes its stroke from the text colour unless told otherwise', () => {
  const { container, rerender } = render(<Logo />);
  expect(container.querySelector('svg')?.getAttribute('stroke')).toBe('currentColor');
  rerender(<Logo color="#FFFFFF" />);
  expect(container.querySelector('svg')?.getAttribute('stroke')).toBe('#FFFFFF');
});
