import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kaiqueramos.github.io',
  base: '/studylog',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
