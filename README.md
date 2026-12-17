# D Shah Law website

Website for **D Shah Law Professional Corporation**, 318B Painted Post Drive, Toronto (Scarborough).
The whole site is plain text files in this repo. An approved change goes live in a few minutes.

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

Every change: new branch → pull request → check the preview → approve → merge. Each merge costs Netlify
credits, so group small edits. Everything published must follow the Law Society of Ontario rules.

## Docs

- [Making changes](docs/making-changes.md): how to edit, where each piece of content lives, reviewing, undoing
- [Accounts and costs](docs/accounts-and-costs.md): who owns what, limits to know
- [Development](docs/development.md): stack, commands, layout
- [To do](docs/todo.md): what's still open

Setup guides: [Netlify](docs/netlify-setup.md) · [Contact form notifications](docs/form-notifications.md) ·
[Domain and DNS](docs/domain-dns.md) · [Calendly](docs/calendly-setup.md)
