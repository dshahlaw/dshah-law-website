# Domain and DNS

Connecting the firm's domain to the Netlify site.

## What we need first (pending from the firm)
- The exact domain name and the registrar (where it was bought), with a login.
- Whether there is **email on the domain** (for example `info@thedomain.ca`). If so, its MX and related
  records must stay exactly as they are, or email stops working.
- Whether anything is on the domain now (an old site, a parking page).
- Which address should be the main one: `www.thedomain.ca` or `thedomain.ca`. The other one redirects to it.

## Recommended: keep DNS at the registrar
This leaves email records untouched. You only add two records.

1. In Netlify: **Domain management → Add a domain**, enter the domain, and confirm.
2. Set the main address. Netlify recommends `www` as primary when DNS stays at the registrar; the
   bare domain then redirects to `www`.
3. At the registrar's DNS settings, add the records **Netlify shows you** on the domain management
   page. They will look like this (copy the exact values from Netlify):

   | Type | Name | Value |
   | --- | --- | --- |
   | `CNAME` | `www` | `<your-site>.netlify.app` |
   | `A` | `@` (bare domain) | Netlify's load balancer IP, shown in Netlify |

4. Remove any old `A` or `CNAME` records for `@` and `www` that point elsewhere. **Do not touch `MX`, `TXT`
   (SPF, DKIM, DMARC) or other email records.**
5. Wait. DNS changes can take from minutes to a day.
6. In Netlify, **Domain management → HTTPS**: once DNS is verified, Netlify issues a free certificate.
   Make sure **Force HTTPS** is on.

## Alternative: Netlify DNS
Netlify can manage all DNS records if you change the domain's nameservers to Netlify's. Only do this
after copying every existing record (especially email) into Netlify first.

## After it's live
- The site's canonical address, sitemap and `robots.txt` follow the primary domain in Netlify automatically.
  Trigger a new deploy after changing the primary domain.
- Check that both `www` and the bare domain open the site over `https://`.
- Add the live address to the README and to the GitHub repository's **About** box.
- Optional: add the site to Google Search Console and submit `https://<domain>/sitemap-index.xml`.
- Put the domain renewal date in the firm's calendar and turn on auto-renew.
