# Making changes

Every change goes the same way: edit on a new branch, open a pull request, check the Netlify preview,
get it approved, merge. Group small edits into one pull request: every merge costs Netlify credits.

## Two ways to edit

- **With Claude:** open this folder in Claude Code and say what you want, for example _"Change the
  firm's phone number to 416-555-0123 everywhere and open a pull request."_ Claude knows the layout
  and the Law Society rules (see `CLAUDE.md`).
- **On github.com:** open the file, click the pencil, edit, then **Commit changes…** → **Create a new
  branch for this commit and start a pull request** → **Propose changes** → **Create pull request**.

To see a change on your computer first, run `npm run dry-run` in this folder. It checks the site and
opens it in your browser. The same checks run on every pull request; if one fails, the Netlify bot's
comment links to the log, which says what to fix.

## Where things live

| To change | Edit | Notes |
| --- | --- | --- |
| Phone, email, address, fax | `src/content/site.json` | Keep the formats (`647-350-1497`, `M1G 2M3`). Email and address also appear in `src/content/pages/privacy.md`. |
| Booking link | `src/content/site.json` | `calendlyUrl`. Set to `null` to show "coming soon" instead. See [Calendly setup](calendly-setup.md). |
| Lawyer bio | `src/content/lawyers/*.md` | Between the `---` lines is the short info; below is the bio on Our Lawyers. |
| Lawyer photo | `src/content/lawyers/` | Upload a portrait JPG, at least 720 × 900 px, then remove the `#` from `# photo: ./name.jpg`. |
| Practice area page | `src/content/practice-areas/*.md` | `services` are the cards, `callout` the blue box, `faqs` the question ids shown at the bottom. |
| Common questions | `src/content/faqs.json` | `homeOrder` puts one on the home page; add its `id` to a practice page's `faqs` to show it there. |
| Privacy policy | `src/content/pages/privacy.md` | Also change the `updated:` date. |
| Home page headlines | `src/pages/index.astro` | |

## Reviewing and publishing

1. In the pull request, open the **Deploy Preview** link from the Netlify bot's comment.
2. Check the changed page, links and wording on a phone and a computer.
3. If it looks right, the approver approves and anyone merges. If not, comment or push another edit to the same branch.

Everything published must follow the Law Society of Ontario rules: no claims that can't be backed up,
no "specialist" or "expert" unless certified, no guarantees.

## Undoing a change

1. **Right away:** in Netlify, open the last working deploy and publish it again.
2. **Properly:** on GitHub, open the pull request that caused it, click **Revert**, and merge the new pull request.
3. If Netlify paused automatic publishing after step 1, turn it back on.
