// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress addresses are redirected by public/_redirects (301s on Cloudflare).
const NOINDEX = ['/thank-you/', '/404'];

export default defineConfig({
  site: 'https://melindaputman.music',
  // 'ignore' so `astro dev` serves /songs as well as /songs/ (Cloudflare redirects to the slash URL in production).
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
  integrations: [sitemap({ filter: (page) => !NOINDEX.some((p) => page.includes(p)) })],
});
