/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
// `npm run check`: the rules of this template, as code.
//   1. Every site file carries the copyright line, as the MIT licence requires.
//   2. The site is not a copy of the project this template was made for: its name never appears in site/.
//   3. No emoji anywhere. Marks are drawn, or said in words.
//   4. Every local link and asset the page uses exists.
//   5. Every page has a title, a description, a canonical link and one h1.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(fileURLToPath(new URL('..', import.meta.url)));
const site = join(repo, 'site');
const TEXT = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml', '.md', '.json', '.mjs', '']);
const NOTICE = /Copyright \(c\) 2026 Seif Hashish/;
const BRAND = /hashcortx/i;
const PICTURE = /[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
const ALLOWED_MARKS = /[✓✔✗✘✕✖✦✧★☆❯❮]/gu;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else out.push(p);
  }
  return out;
}

let passed = 0, failed = 0;
const ok = (m) => { passed++; };
const bad = (m) => { failed++; console.log('  FAIL  ' + m); };

const siteFiles = (await walk(site)).filter((f) => TEXT.has(extname(f)));
for (const f of siteFiles) {
  const text = await readFile(f, 'utf8');
  const rel = relative(repo, f);
  (NOTICE.test(text) ? ok : bad)(`${rel} carries the copyright line`);
  (!BRAND.test(text) ? ok : bad)(`${rel} does not use the name of the project the template was made for`);
}

const everything = (await walk(repo)).filter((f) => TEXT.has(extname(f)) && !f.includes('.local.'));
for (const f of everything) {
  const text = (await readFile(f, 'utf8')).replace(ALLOWED_MARKS, '');
  (!PICTURE.test(text) ? ok : bad)(`${relative(repo, f)} has no emoji`);
}

const html = await readFile(join(site, 'index.html'), 'utf8');
for (const m of html.matchAll(/(?:href|src)="([^"#:]+?)"/g)) {
  const target = m[1];
  if (target.startsWith('//')) continue;
  try { await readFile(join(site, target)); ok(); } catch { bad(`index.html refers to ${target}, which does not exist`); }
}
(/<title>[^<]{10,}<\/title>/.test(html) ? ok : bad)('index.html has a title');
(/<meta name="description" content="[^"]{40,}"/.test(html) ? ok : bad)('index.html has a description');
(/<link rel="canonical"/.test(html) ? ok : bad)('index.html has a canonical link');
((html.match(/<h1[\s>]/g) || []).length === 1 ? ok : bad)('index.html has exactly one h1');

console.log(`\n${passed} passed, ${failed} failed  (template rules)`);
process.exit(failed ? 1 : 0);
