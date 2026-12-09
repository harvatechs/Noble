import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://harvatechs.github.io',
  base: '/Noble',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
