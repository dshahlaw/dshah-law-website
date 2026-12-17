# D Shah Law website

The website for **D Shah Law Professional Corporation**, 318B Painted Post Drive, Toronto (Scarborough).

Everything on the site lives in this repository as plain text files. When someone changes a file and
the change is approved, the site updates by itself within a few minutes. No server or database to look after.

- **Live site:** _(add once the domain is connected)_
- **Need help?** Ask Claude. Open this folder in Claude Code, or paste the prompts below into Claude.

---

## How it fits together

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

- **GitHub** keeps the files and the full history of every change. Nothing goes live without an approved pull request.
- **Netlify** turns the files into the website, hosts it, gives every pull request its own preview link, and emails contact form messages to the firm.
- **Calendly** handles consultation bookings. The "Book a free consultation" buttons link to it.
- **The domain** (registrar: _pending_) points to Netlify.

## Accounts and owners

Passwords never go in this repository. Keep them in the firm's password manager.

| Service | What it does | Account owner | Login email | 2FA codes go to |
| --- | --- | --- | --- | --- |
| GitHub organization _(name pending)_ | Stores the files, pull requests | _pending_ | _pending_ | _pending_ |
| Netlify | Builds and hosts the site, contact form | _pending_ | _pending_ | _pending_ |
| Calendly | Consultation bookings | _pending_ | _pending_ | _pending_ |
| Domain registrar _(pending)_ | The web address | _pending_ | _pending_ | _pending_ |
| Analytics _(if used)_ | Visitor counts | _pending_ | _pending_ | _pending_ |

**Approves changes:** _pending_

## Common changes

Every change follows the same path: make the edit on a new branch, open a pull request, check the
Netlify preview link, then merge. There are two ways to make the edit:

- **(a) On github.com**: open the file, click the pencil icon, edit, then click **Commit changes…**.
  Choose **Create a new branch for this commit and start a pull request**, then **Propose changes**,
  then **Create pull request**. A Netlify bot adds a comment to the pull request with a preview link within a few minutes.
- **(b) With Claude**: open this folder in Claude Code and paste the prompt. Claude makes the edit,
  then gives you the commands to check and publish it.

### Change the phone number, email, address or fax
- **(a)** Edit `src/content/site.json`. Keep the formats as they are (`647-350-1497`, `M1G 2M3`).
  The privacy policy also mentions the email and address: update `src/content/pages/privacy.md` too.
- **(b)** _"Change the firm's phone number on the website to 416-555-0123. Update it everywhere it
  appears, then open a pull request."_

### Turn on online booking (Calendly)
- **(a)** In `src/content/site.json`, replace `"calendlyUrl": null` with your link in quotes,
  for example `"calendlyUrl": "https://calendly.com/dshahlaw/free-consultation"`.
- **(b)** _"Set the Calendly booking link to https://calendly.com/… and open a pull request."_

See [docs/calendly-setup.md](docs/calendly-setup.md) for setting up Calendly itself.

### Update a lawyer's bio or add a headshot
- **(a)** Edit `src/content/lawyers/dhananjay-shah.md` or `archit-dubey.md`. The text between the
  `---` lines is the short info; the paragraphs below are the bio on the Our Lawyers page.
  For a photo: upload the image (portrait, at least 720 × 900 pixels, JPG) into
  `src/content/lawyers/` with **Add file → Upload files**, then change `# photo: ./dhananjay-shah.jpg`
  to `photo: ./dhananjay-shah.jpg` (remove the `#`).
- **(b)** _"Here is Dhananjay's headshot: [attach file]. Add it to the Our Lawyers page and open a pull request."_

### Change a practice area page
- **(a)** Edit the file in `src/content/practice-areas/`. `services` are the cards, `callout` is the
  blue box, `faqs` lists which questions appear at the bottom (by their id in `src/content/faqs.json`).
- **(b)** _"On the Real estate page, add a service card called 'Title insurance' that says: … Open a pull request."_

### Add or change a common question
- **(a)** Edit `src/content/faqs.json`. To show a question on the home page, give it a `homeOrder`
  number. To show it on a practice area page, add its `id` to that page's `faqs` list.
- **(b)** _"Add a question to the home page: 'Do you offer virtual meetings?' Answer: 'Yes, …'. Open a pull request."_

### Update the privacy policy
- **(a)** Edit `src/content/pages/privacy.md` and change the `updated:` date at the top.
- **(b)** _"Update the privacy policy to say we use Cloudflare Web Analytics instead of Google
  Analytics, update the date, and open a pull request."_

### Anything else
- **(b)** Describe what you want in plain words, for example _"Make the home page headline say
  '…' instead"_. Claude knows the layout and the Law Society advertising rules (see `CLAUDE.md`).

## Reviewing and publishing

1. Open the pull request on GitHub. The Netlify bot comment has a **Deploy Preview** link.
2. Check the preview on a phone and a computer: the changed page, the links, and the wording.
3. If it looks right, click **Merge pull request**. The live site updates in a few minutes.
4. If something needs changing, leave a comment or push another edit to the same branch. The preview updates.

**Before publishing anything about the firm**, check the Law Society of Ontario rules:
no claims that can't be backed up, no "specialist" or "expert" unless certified, no guarantees.

## Undoing a change (rollback)

If something broke on the live site:

1. **Fix it now:** in Netlify, open the site, go to **Deploys**, click the last deploy that was
   working, and click **Publish deploy**. The site goes back to that version right away.
2. **Fix it properly:** on GitHub, open the pull request that caused the problem and click **Revert**.
   This opens a new pull request that undoes it. Merge it.
3. Netlify may pause automatic publishing after step 1 (it shows a banner). Turn it back on in
   **Deploys** once the revert is merged.

## Costs and limits

| Item | Cost | Limits to know |
| --- | --- | --- |
| Domain | Yearly fee at the registrar | Renew on time, or the site and any email on the domain stop working |
| Netlify Free | $0 | 300 credits a month, hard limit. Each publish to the live site costs 15 credits. Deploy previews are free. Traffic costs 20 credits per GB. If credits run out, the site can stop until next month. |
| Netlify Forms | Included | Messages arrive by email; you can also see them in Netlify under **Forms** |
| GitHub Free | $0 | Public repository: anyone can see the code (never put passwords or private details in it) |
| Calendly Free | $0 | One event type, one connected calendar, no automatic reminders |

Tip: group several small edits into one pull request. Previews are free, but every merge costs credits.

Check the Netlify usage page once a month: **Team settings → Billing → Usage**.

## Where things live

| What | Where |
| --- | --- |
| Firm details (phone, email, address, Calendly link) | `src/content/site.json` |
| Lawyer bios and photos | `src/content/lawyers/` |
| Practice area pages | `src/content/practice-areas/` |
| Common questions | `src/content/faqs.json` |
| Privacy policy | `src/content/pages/privacy.md` |
| Home page headlines and layout | `src/pages/index.astro` |
| Approved design mockups | `design/mockups/` |
| Setup guides | `docs/` |

## Setup guides
- [Netlify setup](docs/netlify-setup.md)
- [Contact form notifications](docs/form-notifications.md)
- [Domain and DNS](docs/domain-dns.md)
- [Calendly setup](docs/calendly-setup.md)

---

## For developers

**Stack:** Astro 7, TypeScript strict, static output. No framework islands, no functions, no SSR.
Content collections with Zod schemas in `src/content.config.ts`. Fonts self-hosted via Fontsource.
`@astrojs/sitemap` for the sitemap; `robots.txt` is generated by `src/pages/robots.txt.ts`.

**Requirements:** Node 26 (see `.nvmrc`; Netlify pins the same via `netlify.toml`).

```bash
npm install
npm run dev
```

```bash
npm run build \
  && npm run preview
```

`npm run build` runs `astro check` first, so type or schema errors fail the build (locally and on Netlify).

**Layout**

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

**Notes**
- **Canonical URL:** `astro.config.mjs` uses Netlify's `URL` build variable (the primary domain), so
  canonical links, the sitemap and `robots.txt` follow whatever is set as primary in Netlify. Locally it falls back to `localhost`.
- **Contact form:** posted with `fetch` as `application/x-www-form-urlencoded` to `/`. It only
  succeeds on Netlify; locally the form shows its error message. Test on a deploy preview.
  Form detection must be enabled once in Netlify (see `docs/netlify-setup.md`).
- **Booking:** `calendlyUrl: null` in `site.json` shows a "coming soon" toast on the home page and
  links to `/#contact` elsewhere.
- **Styles** are global and page-scoped by import (each page only loads its own CSS), kept close
  to the mockups so the two can be compared side by side.
- **Deploy previews** get `X-Robots-Tag: noindex` from Netlify automatically.
