import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hirthbrian.com',
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 still uses @import and old color functions.
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
        },
      },
    },
  },
});
