/**
 * Remplace react-native-svg dans les tests natifs : chaque élément devient son
 * équivalent SVG du DOM. On teste ce que nos composants passent à la bibliothèque,
 * pas son rendu natif.
 */
import { createElement, type ReactNode } from 'react';

const host = (tag: string) => (props: { children?: ReactNode }) => createElement(tag, props);

export const Svg = host('svg');
export const Path = host('path');
export const Circle = host('circle');
export const Rect = host('rect');
export const Line = host('line');
export default Svg;
