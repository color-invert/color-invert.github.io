// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://colorinvert.online',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
