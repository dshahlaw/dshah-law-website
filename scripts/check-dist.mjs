// Fails if a built page has inline scripts or styles, which the CSP in netlify.toml blocks on Netlify.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const inline = /<style|\sstyle="|<script(?![^>]*\ssrc=)(?![^>]*type="application\/ld\+json")[^>]*>/;
const bad = readdirSync('dist', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.html') && inline.test(readFileSync(join('dist', f), 'utf8')));

if (bad.length) {
  console.error(`\nThese pages have inline code that the security policy in netlify.toml would block:\n  ${bad.join('\n  ')}\n`);
  process.exit(1);
}
console.log('\nSecurity check passed. Opening the site in your browser (press Ctrl-C to stop)...\n');
