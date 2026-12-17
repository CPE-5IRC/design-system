import type { CustomIcon } from './custom-icon.ts';

export const trafficLight: CustomIcon = {
  name: 'traffic-light',
  node: [
    ['rect', { x: '7', y: '2', width: '10', height: '20', rx: '5', key: 'body' }],
    ['circle', { cx: '12', cy: '7', r: '1', key: 'red' }],
    ['circle', { cx: '12', cy: '12', r: '1', key: 'amber' }],
    ['circle', { cx: '12', cy: '17', r: '1', key: 'green' }],
  ],
};
