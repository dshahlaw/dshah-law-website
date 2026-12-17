# D Shah Law website

Website for **D Shah Law Professional Corporation**, 318B Painted Post Drive, Toronto (Scarborough).
The whole site is plain text files in this repo. An approved change goes live in a few minutes, with no
server or database to look after.

- **Live site:** https://dshah-law-website.netlify.app (temporary, until the domain is connected)
- **Need help?** Open this folder in Claude Code and describe the change.

## How it works

```mermaid
flowchart LR
  A[Someone edits a file<br/>on github.com or with Claude] --> B[Pull request<br/>on GitHub]
  B --> C[Netlify builds a<br/>preview link]
  C --> D{Approver checks<br/>the preview}
  D -- Looks good --> E[Merge]
  D -- Needs changes --> A
  E --> F[Live website]
  G[Domain name] --> F
  F -- Contact form --> H[Email to the firm]
  F -- Book button --> I[Calendly booking page]
```

## Accounts

Passwords go in the firm's password manager, never in this repo.

| Service | What it does | Owner | Login email | 2FA codes go to |
| --- | --- | --- | --- | --- |
| GitHub organization _(name pending)_ | Files, history, pull requests | _pending_ | _pending_ | _pending_ |
| Netlify | Builds and hosts the site, previews, contact form | _pending_ | _pending_ | _pending_ |
| Calendly | Consultation bookings | _pending_ | _pending_ | _pending_ |
| Domain registrar _(pending)_ | The web address | _pending_ | _pending_ | _pending_ |
| Analytics _(if used)_ | Visitor counts | _pending_ | _pending_ | _pending_ |

**Approves changes:** _pending_

## Making a change

Every change goes the same way: edit on a new branch, open a pull request, check the Netlify preview, merge.

- **With Claude:** open this folder in Claude Code and say what you want, for example _"Change the
  firm's phone number to 416-555-0123 everywhere and open a pull request."_ Claude knows the layout
  and the Law Society rules (see `CLAUDE.md`).
- **On github.com:** open the file, click the pencil, edit, then **Commit changes…** → **Create a new
  branch for this commit and start a pull request** → **Propose changes** → **Create pull request**.
- **To see it on your computer first:** run `npm run dry-run` in this folder. It checks the site and opens it in your browser.

| To change | Edit | Notes |
| --- | --- | --- |
| Phone, email, address, fax | `src/content/site.json` | Keep the formats (`647-350-1497`, `M1G 2M3`). Email and address also appear in `src/content/pages/privacy.md`. |
| Booking link | `src/content/site.json` | Replace `"calendlyUrl": null` with the link in quotes. See [Calendly setup](docs/calendly-setup.md). |
| Lawyer bio | `src/content/lawyers/*.md` | Between the `---` lines is the short info; below is the bio on Our Lawyers. |
| Lawyer photo | `src/content/lawyers/` | Upload a portrait JPG, at least 720 × 900 px, then remove the `#` from `# photo: ./name.jpg`. |
| Practice area page | `src/content/practice-areas/*.md` | `services` are the cards, `callout` the blue box, `faqs` the question ids shown at the bottom. |
| Common questions | `src/content/faqs.json` | `homeOrder` puts one on the home page; add its `id` to a practice page's `faqs` to show it there. |
| Privacy policy | `src/content/pages/privacy.md` | Also change the `updated:` date. |
| Home page headlines | `src/pages/index.astro` | |

## Reviewing and publishing

1. In the pull request, open the **Deploy Preview** link from the Netlify bot's comment.
2. Check the changed page, links and wording on a phone and a computer.
3. If it looks right, **Merge pull request**. If not, comment or push another edit to the same branch.

Everything published must follow the Law Society of Ontario rules: no claims that can't be backed up,
no "specialist" or "expert" unless certified, no guarantees.

## Rollback

1. **Right away:** in Netlify, go to **Deploys**, click the last working deploy, then **Publish deploy**.
2. **Properly:** on GitHub, open the pull request that caused it, click **Revert**, and merge the new pull request.
3. If Netlify paused automatic publishing after step 1, turn it back on in **Deploys**.

## Costs and limits

| Item | Cost | Know this |
| --- | --- | --- |
| Domain | Yearly fee | Renew on time, or the site and any domain email stop working. |
| Netlify Free | $0 | 300 credits a month, hard limit: 15 per merge, 20 per GB of traffic, previews free. If credits run out the site can stop until next month. Check **Team settings → Billing → Usage** monthly. |
| Netlify Forms | Included | Messages arrive by email and under **Forms** in Netlify. |
| GitHub Free | $0 | Public repo: never put passwords or private details in it. |
| Calendly Free | $0 | One event type, one calendar, no automatic reminders. |

Group small edits into one pull request: every merge costs credits.

## Setup guides

[Netlify](docs/netlify-setup.md) · [Contact form notifications](docs/form-notifications.md) ·
[Domain and DNS](docs/domain-dns.md) · [Calendly](docs/calendly-setup.md)

---

## For developers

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
design/mockups/          approved static mockups (reference only, not built)
```

- **Canonical URL** comes from Netlify's `URL` build variable (the primary domain), so the sitemap and
  `robots.txt` follow it. Locally it falls back to `localhost`.
- **Contact form** posts urlencoded via `fetch` to `/` and only works on Netlify: test on a deploy
  preview. Form detection must be enabled once (see `docs/netlify-setup.md`).
- **Booking:** with `calendlyUrl: null`, the home page shows a "coming soon" toast and other pages link to `/#contact`.
- **Styles** are global CSS loaded per page, kept close to the mockups for side-by-side comparison.
- **Deploy previews** get `X-Robots-Tag: noindex` from Netlify automatically.
