import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hirthbrian.com',
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 can only be loaded with @import.
          quietDeps: true,
          silenceDeprecations: ['import'],
        },
      },
    },
  },
});
