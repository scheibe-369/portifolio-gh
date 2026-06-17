// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://portifolio.methodgrowthhub.com.br',
  output: 'static',
  integrations: [icon(), react(), sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
