import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkGlossaryLinks from './src/plugins/remark-glossary-links.mjs';

export default defineConfig({
  site: 'https://kaiqueramos.github.io',
  base: '/studylog',
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkGlossaryLinks, { base: '/studylog' }]],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
