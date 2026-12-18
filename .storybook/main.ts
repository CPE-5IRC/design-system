import type { StorybookConfig } from '@storybook/react-native-web-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  framework: '@storybook/react-native-web-vite',
  stories: ['../docs/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Tableaux Markdown dans les pages de marque.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
  ],
  staticDirs: [{ from: '../assets', to: '/assets' }],
  storySorts: [
    {
      order: [
        'Marque',
        ['Introduction', 'Principes', 'Logo', 'Couleurs', 'Typographie', 'Icônes', 'Motion', 'Voix', 'Campagne'],
        'Web',
        'Natif',
      ],
    },
  ],
};

export default config;
