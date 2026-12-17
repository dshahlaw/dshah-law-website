# D Shah Law website

Static Astro + TypeScript (strict) site for D Shah Law Professional Corporation, hosted on Netlify
from a public GitHub repo. Non-engineers edit it with Claude, so keep changes small and explain them
in plain language.

## Where content lives
- `src/content/site.json`: firm name, legal name, address, phone, fax, email, Calendly link, disclaimer.
- `src/content/lawyers/*.md`: one file per lawyer. Frontmatter holds name, initials, role, order,
  summary (home page), outside (closing line), optional photo. The body is the bio on `/team/`.
  Photos go next to the file and are referenced as `photo: ./name.jpg`.
- `src/content/practice-areas/*.md`: one file per practice page at `/practice-areas/<file-name>/`.
  Frontmatter only: title, order, summary (home panel), description (search engines), lead,
  services, optional callout, optional steps, faqs (ids from `faqs.json`).
- `src/content/faqs.json`: every question. `homeOrder` puts it on the home page, in that order.
- `src/content/pages/privacy.md`: privacy policy. Update `updated:` whenever it changes.
- Page copy that isn't repeated (home headlines, team intro) is in `src/pages/*.astro`.
- Schemas for all of the above are in `src/content.config.ts`. Change the schema if you add a field.

## Rules
- **Keep the design.** The approved mockups are in `design/mockups/`. Match them; don't restyle,
  add sections or change colours, fonts or spacing unless asked.
- **Always work on a branch and open a PR.** `main` is protected: it needs a PR, 1 approval and a
  passing Netlify deploy preview, and PRs are squash-merged. Each merge uses Netlify credits, so group
  related changes into one PR.
- **Keep docs up to date.** If a change affects how something works, who owns what or where content
  lives, update `README.md`, `docs/` and this file in the same PR.
- **Running to-do list**: `docs/todo.md`. Add open items as they come up and tick them off in the PR
  that finishes them. It is public: no private details, just what's left to do.
- **Check before opening a PR**: ask the person to run `npm run dry-run` (builds with all site
  checks, then opens the site), and to look at the deploy preview. Do not run build, dev or preview commands yourself unless told to.
- **Site checks** (`scripts/check-dist.mjs`) run at the end of every build, including Netlify's, so a
  failing check blocks the PR. They catch inline code, Law Society red-flag words, a missing disclaimer,
  images without alt text, broken internal links and a broken contact form. Fix the content; don't
  loosen a check unless the firm confirms (for example, a Law Society certified specialist).
- **Security headers**: the Content-Security-Policy in `netlify.toml` only allows the site's own files.
  Adding analytics, an embed (Calendly widget, map) or an outside font means adding its domain there.
- **Never commit secrets.** The repo is public. No passwords, API keys, tokens or `.env` files.
- **Contact form**: the `<form name="contact" data-netlify="true">` must stay in the built HTML of
  the home page for Netlify to detect it. Keep the honeypot (`company`) and the required checkbox.
  It only works on Netlify (deploy previews included), not on `npm run dev`.
- **Law Society of Ontario marketing rules** (Rules of Professional Conduct, rule 4.2):
  - No claims that can't be verified (numbers of clients, years, results). Ask the firm to confirm.
  - Don't call a lawyer a "specialist" or "expert" unless the Law Society certified them.
  - No guarantees or predictions of outcomes, and no comparisons with other firms.
  - Keep "General information only, not legal advice." and the "does not make me a client" checkbox.
- **Accessibility**: keep alt text, labels, focus styles and the reduced-motion handling.
- Comments: one short line, only for the non-obvious.
