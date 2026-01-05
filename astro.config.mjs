// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lv-jardin.fr',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
