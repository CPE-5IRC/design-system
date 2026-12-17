import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: { name: 'web', environment: 'jsdom', include: ['src/web/**/*.test.tsx'] },
      },
      {
        resolve: {
          alias: { 'react-native-svg': fileURLToPath(new URL('test/native/react-native-svg.tsx', import.meta.url)) },
        },
        test: {
          name: 'native',
          environment: 'jsdom',
          include: ['src/native/**/*.test.tsx'],
          server: { deps: { inline: ['lucide-react-native'] } },
        },
      },
    ],
  },
});
