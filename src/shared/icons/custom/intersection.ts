import type { CustomIcon } from './custom-icon.ts';

export const intersection: CustomIcon = {
  name: 'intersection',
  node: [
    ['path', { d: 'M9 2v4a3 3 0 0 1-3 3H2', key: 'nw' }],
    ['path', { d: 'M15 2v4a3 3 0 0 0 3 3h4', key: 'ne' }],
    ['path', { d: 'M2 15h4a3 3 0 0 1 3 3v4', key: 'sw' }],
    ['path', { d: 'M22 15h-4a3 3 0 0 0-3 3v4', key: 'se' }],
  ],
};
