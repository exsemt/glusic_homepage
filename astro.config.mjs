import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.glusic.de',
  output: 'static',
  outDir: './dist',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
