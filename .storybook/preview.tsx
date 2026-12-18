import '../dist/css/fonts.css';
import '../dist/css/tokens.css';
import './docs.css';
import type { Preview } from '@storybook/react-native-web-vite';
import { theme } from './theme.ts';

export default {
  parameters: {
    docs: { theme },
    layout: 'centered',
  },
} satisfies Preview;
