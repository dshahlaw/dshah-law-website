// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify sets URL to the primary domain at build time, so canonical links follow the domain settings there.
const site = process.env.URL ?? 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'always',
  compressHTML: true,
  // Never inline scripts or styles, so the CSP in netlify.toml can stay at 'self'.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
