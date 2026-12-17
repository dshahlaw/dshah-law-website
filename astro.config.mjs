// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify sets URL to the primary domain at build time, so canonical links follow the domain settings there.
const site = process.env.URL ?? 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
