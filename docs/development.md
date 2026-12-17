# Development

Astro 7, TypeScript strict, static output (no islands, functions or SSR). Zod schemas in
`src/content.config.ts`, self-hosted Fontsource fonts, `@astrojs/sitemap`, and `robots.txt` from
`src/pages/robots.txt.ts`. Node 26 (`.nvmrc`, pinned in `netlify.toml`).

```bash
npm install \
  && npm run dev
```

```bash
npm run dry-run
```

`npm run dry-run` builds the site (running `astro check` first, so type or schema errors fail), checks that
no page has inline scripts or styles the security policy would block, then opens the built site in
your browser. Netlify runs only `npm run build`.

## Layout

```
src/
  content.config.ts      collection schemas
  content/               site.json, faqs.json, lawyers/, practice-areas/, pages/
  layouts/Base.astro     <head>: meta, canonical, Open Graph, JSON-LD, fonts
  layouts/Inner.astro    header + booking band for every page except home
  components/            Header, CtaBand
  pages/                 index, team, practice-areas/[slug], privacy, 404, robots.txt
  scripts/home.ts        home page motion, menu, panels, contact form
  styles/                home.css, inner.css (ported from the mockups)
scripts/check-dist.mjs   dry-run check for inline code
design/mockups/          approved static mockups (reference only, not built)
```

## Notes

- **Canonical URL** comes from Netlify's `URL` build variable (the primary domain), so the sitemap and
  `robots.txt` follow it. Locally it falls back to `localhost`. Redeploy after changing the primary domain.
- **Security headers** (CSP, HSTS) are in `netlify.toml`. Scripts and styles are never inlined
  (`astro.config.mjs`), so the CSP stays at `'self'`. Any third-party script or embed must be added there.
- **Contact form** posts urlencoded via `fetch` to `/` and only works on Netlify: test on a deploy
  preview. Form detection must be on in Netlify.
- **Booking:** with `calendlyUrl: null`, the home page shows a "coming soon" toast and other pages link to `/#contact`.
- **Styles** are global CSS loaded per page, kept close to the mockups for side-by-side comparison.
- **`main` is protected:** pull request, 1 approval and a passing Netlify deploy preview are required.
