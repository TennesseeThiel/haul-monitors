import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://haul-monitors.com',
  session: false,
  // Keeps addresses exactly as they were on Squarespace: /tempe, not /tempe/
  trailingSlash: 'never',
  build: { format: 'file' },
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [react(), sitemap({ filter: (page) => !/\/(crew|thanks)/.test(page) })],
  // Old Squarespace addresses, so links and Google results keep working.
  redirects: {
    '/home': '/',
    '/about': '/#about',
    '/services-1': '/#request',
    '/sitemap.xml': '/sitemap-index.xml',
    '/new-page': '/garage-attic-cleanouts',
  },
  vite: { plugins: [tailwindcss()] },
});
