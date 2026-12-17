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

`npm run build` is what Netlify runs: `astro check` (type and schema errors), the Astro build, then
`scripts/check-dist.mjs`. `npm run dry-run` does the same, then opens the built site in your browser.

The site check fails the build, and so blocks the PR, on:
- inline scripts or styles (the CSP would block them)
- Law Society red-flag words such as "specialist", "expert" or "guarantee"
- a page without the "General information only, not legal advice." disclaimer
- images without alt text
- internal links to pages or files that don't exist
- a contact form missing its Netlify attribute, honeypot or "does not make me a client" checkbox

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
scripts/check-dist.mjs   site checks run after every build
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
