// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://edwardsierra.dev',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
