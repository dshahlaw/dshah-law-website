// Checks the built site in dist/; runs at the end of every build, locally and on Netlify.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DISCLAIMER = 'General information only, not legal advice.';
// Law Society of Ontario rule 4.2: words that need certification or verification. Edit if that changes.
const RISKY = /\b(specialists?|speciali[sz](e|es|ed|ing|ation)|experts?|expertise|guarantee[sd]?|award[- ]winning|no\. ?1|number one|(best|top|leading)\s+(law|lawyers?|firm|legal))\b/gi;
const INLINE = /<style|\sstyle="|<script(?![^>]*\ssrc=)(?![^>]*type="application\/ld\+json")[^>]*>/;

const pages = readdirSync('dist', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.html'));
const problems = [];

for (const page of pages) {
  const html = readFileSync(join('dist', page), 'utf8');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '');
  const fail = (msg) => problems.push(`${page}: ${msg}`);

  if (INLINE.test(html)) fail('inline script or style, which the security policy in netlify.toml blocks');
  for (const [word] of text.matchAll(RISKY)) fail(`"${word}" may break Law Society advertising rules (see CLAUDE.md)`);
  if (!html.includes(DISCLAIMER)) fail(`missing the disclaimer "${DISCLAIMER}"`);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]+"/.test(img)) fail('image without alt text');
  for (const [, url] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
    const file = url.endsWith('/') ? `${url}index.html` : url;
    if (!existsSync(join('dist', file))) fail(`broken link ${url}`);
  }
}

const home = readFileSync('dist/index.html', 'utf8');
for (const [needle, what] of [
  ['name="contact"', 'name'],
  ['data-netlify="true"', 'Netlify form attribute'],
  ['name="company"', 'honeypot field'],
  ['name="understood"', '"does not make me a client" checkbox'],
]) {
  if (!home.includes(needle)) problems.push(`index.html: contact form is missing its ${what}`);
}

if (problems.length) {
  console.error(`\nSite check failed:\n  ${problems.join('\n  ')}\n`);
  process.exit(1);
}
console.log(`\nSite check passed (${pages.length} pages).\n`);
