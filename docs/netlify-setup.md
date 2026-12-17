# Netlify setup

One-time setup, done by the person who owns the Netlify account. Takes about 15 minutes.

## Before you start
- The GitHub organization and the public repository exist, and `main` has the site on it.
- Sign up at netlify.com **with the firm's email**, not a personal one. Turn on two-factor
  authentication (**User settings → Security**).

## 1. Connect the repository
1. **Add new project → Import an existing project → GitHub.**
2. Authorize Netlify for the firm's GitHub organization, and give it access to this repository only.
3. Pick the repository. Netlify reads `netlify.toml`, so the build settings fill in by themselves:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: set in `netlify.toml`
4. Click **Deploy**. The first build takes a couple of minutes.

## 2. Name the site
**Project configuration → General → Change project name**, for example `dshah-law`. The temporary
address becomes `dshah-law.netlify.app` until the real domain is connected.

## 3. Deploy previews
**Project configuration → Build & deploy → Continuous deployment → Deploy Previews**:
- Deploy previews: **Any pull request against your production branch**.
- Netlify comments the preview link on each pull request. Previews don't use credits.

Deploy previews are public URLs that are hard to guess. Netlify adds a `noindex` header so search
engines skip them.

## 4. Turn on the contact form
1. **Forms → Enable form detection.**
2. Trigger a new deploy (**Deploys → Trigger deploy → Deploy project**). Detection applies from the next deploy.
3. Under **Forms** you should now see a form called `contact`.
4. Set up email notifications: see [form-notifications.md](form-notifications.md).
5. Spam filtering is on by default. The form also has a hidden honeypot field.

## 5. Protect `main` (on GitHub)
In the repository on GitHub: **Settings → Branches → Add branch ruleset** (or classic branch protection) for `main`:
- Require a pull request before merging, with 1 approval.
- Require the Netlify deploy preview check to pass.
- Block force pushes and deletion.

## 6. Domain
See [domain-dns.md](domain-dns.md).

## 7. Keep an eye on usage
The Free plan has 300 credits a month with a hard limit. Each publish to the live site costs 15 credits.
Check **Team settings → Billing → Usage** once a month.
