/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
// `npm run check`: the rules of this template, as code. It checks the repository and every project in it
// (the root project, and each folder under examples/ that holds a site.config.json).
//   1. Every site file carries the copyright line, as the MIT licence requires.
//   2. A site never uses the name of the project the template was made for (a link back to this template's own repository is allowed).
//   3. No emoji anywhere. Marks are drawn, or said in words.
//   4. Settings are valid, and the site matches them (if not: run npm run apply).
//   5. Search basics: title, description, canonical, one h1, language, viewport, structured data that parses.
//   6. Icons exist at the right sizes, the manifest is valid, the social image is 1200 x 630.
//   7. Low-power rules: no backdrop blur, one will-change, only cheap animations, weak-machine and reduced-motion handling kept.
//   8. Every local link and asset exists, images have alt and size, external new-tab links carry rel="noopener".
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { configProblems, loadProject, render } from './lib.mjs';

const repo = resolve(fileURLToPath(new URL('..', import.meta.url)));
const TEXT = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml', '.md', '.json', '.mjs', '.webmanifest', '']);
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
const exists = async (p) => { try { await stat(p); return true; } catch { return false; } };

let passed = 0, failed = 0;
const ok = () => { passed++; };
const bad = (m) => { failed++; console.log('  FAIL  ' + m); };
const test = (cond, msg) => (cond ? ok() : bad(msg));

async function pngSize(p) {
  const b = await readFile(p);
  if (b.length < 24 || b.toString('ascii', 1, 4) !== 'PNG') return null;
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

const projects = [repo];
if (await exists(join(repo, 'examples'))) {
  for (const e of await readdir(join(repo, 'examples'), { withFileTypes: true })) {
    if (e.isDirectory() && await exists(join(repo, 'examples', e.name, 'site.config.json'))) projects.push(join(repo, 'examples', e.name));
  }
}

// ---- repository-wide rules ----
for (const f of (await walk(repo)).filter((f) => TEXT.has(extname(f)) && !f.includes('.local.'))) {
  const text = (await readFile(f, 'utf8')).replace(ALLOWED_MARKS, '');
  test(!PICTURE.test(text), `${relative(repo, f)} has an emoji`);
}

// ---- per project ----
for (const dir of projects) {
  const label = relative(repo, dir) || '.';
  const site = join(dir, 'site');
  const at = (m) => `[${label}] ${m}`;

  for (const f of (await walk(site)).filter((f) => TEXT.has(extname(f)))) {
    const text = await readFile(f, 'utf8');
    if (extname(f) !== '.webmanifest' && extname(f) !== '.json') test(NOTICE.test(text), at(`${relative(dir, f)} lacks the copyright line`));
    test(!BRAND.test(text.replace(/github\.com\/Hash-7777\/HashCortX-Website-Template/g, '')), at(`${relative(dir, f)} uses the name of the project the template was made for`));
  }

  const project = await loadProject(dir);
  const { config: c, html } = project;
  const problems = configProblems(c);
  problems.forEach((p) => bad(at('site.config.json: ' + p)));
  if (problems.length) continue;
  ok();

  // the site matches the settings
  const want = render(project);
  for (const [name, text] of Object.entries(want)) {
    const have = await readFile(join(site, name), 'utf8').catch(() => null);
    test(have === text, at(`${name} is out of step with site.config.json. Run: npm run apply`));
  }

  // search basics
  const url = c.url.replace(/\/+$/, '') + '/';
  test(/<html lang="[a-z-]+"/.test(html), at('html has a lang attribute'));
  test(/<meta name="viewport" content="[^"]*width=device-width/.test(html), at('page has a viewport meta'));
  test(/<title>[^<]{10,}<\/title>/.test(html), at('page has a title'));
  test(c.title.length <= 70, at('title is longer than 70 characters and may be cut in results'));
  test(/<meta name="description" content="[^"]{70,}"/.test(html), at('page has a description of 70 characters or more'));
  test((html.match(/<link rel="canonical"/g) || []).length === 1 && html.includes(`<link rel="canonical" href="${url}"`), at('page has exactly one canonical link, and it matches the url setting'));
  test((html.match(/<h1[\s>]/g) || []).length === 1, at('page has exactly one h1'));
  test(/<meta name="robots" content="[^"]*index/.test(html), at('page allows indexing'));
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let graph = null;
  try { graph = JSON.parse(ld[1])['@graph']; ok(); } catch { bad(at('structured data does not parse as JSON')); }
  if (graph) {
    for (const v of c.videos) {
      const node = graph.find((n) => n['@type'] === 'VideoObject' && n.name === v.title);
      test(node && node.thumbnailUrl && node.uploadDate && node.description, at(`structured data for the video "${v.title}" needs name, description, thumbnailUrl and uploadDate`));
    }
  }
  test((await readFile(join(site, 'robots.txt'), 'utf8')).includes(`Sitemap: ${url}sitemap.xml`), at('robots.txt names the sitemap'));

  // icons
  const sizes = { 'favicon-16.png': 16, 'favicon-32.png': 32, 'favicon-48.png': 48, 'favicon-96.png': 96, 'favicon-192.png': 192, 'favicon-512.png': 512, 'apple-touch-icon.png': 180 };
  for (const [file, px] of Object.entries(sizes)) {
    const s = await pngSize(join(site, file)).catch(() => null);
    test(s && s[0] === px && s[1] === px, at(`${file} must exist and be ${px} x ${px}`));
  }
  test(await exists(join(site, 'favicon.svg')) && await exists(join(site, 'favicon.ico')), at('favicon.svg and favicon.ico must exist'));
  for (const rel of ['icon', 'apple-touch-icon', 'manifest']) test(new RegExp(`<link rel="${rel}"`).test(html), at(`head links a ${rel}`));
  try {
    const mf = JSON.parse(await readFile(join(site, 'site.webmanifest'), 'utf8'));
    test(mf.name && mf.icons && mf.icons.length >= 2, at('site.webmanifest has a name and icons'));
    for (const i of mf.icons || []) test(await exists(join(site, i.src)), at(`manifest icon ${i.src} exists`));
  } catch { bad(at('site.webmanifest is not valid JSON')); }

  // social image
  const social = await pngSize(join(site, c.social.image)).catch(() => null);
  test(social && social[0] === c.social.width && social[1] === c.social.height, at(`${c.social.image} must exist and match social.width and social.height`));
  test(c.social.width === 1200 && c.social.height === 630, at('the social image should be 1200 x 630'));

  // low-power rules: the tricks that keep the page light on any device
  const css = await readFile(join(site, 'styles.css'), 'utf8');
  const js = await readFile(join(site, 'main.js'), 'utf8');
  const boot = await readFile(join(site, 'boot.js'), 'utf8');
  test(!/backdrop-filter/.test(css), at('styles.css uses backdrop-filter, which is costly on weak graphics chips'));
  test(!/mix-blend-mode/.test(css.replace(/[^\n]*view-transition[^\n]*/g, '')), at('styles.css uses mix-blend-mode outside the theme transition'));
  test((css.match(/will-change/g) || []).length <= 1, at('will-change is used on more than the one dot canvas; each use keeps a layer in memory'));
  for (const k of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\}/g)) {
    const props = [...k[2].matchAll(/([a-z-]+)\s*:/g)].map((p) => p[1]);
    test(props.every((p) => ['transform', 'opacity', 'background-size'].includes(p)), at(`@keyframes ${k[1]} animates ${props.join(', ')}; animate only transform and opacity (background-size is allowed for the headline marker)`));
  }
  test(/deviceMemory/.test(js) && /hardwareConcurrency/.test(js), at('main.js must keep the weak-machine check that lowers the dot canvas resolution'));
  test(/prefers-reduced-motion/.test(js) && /prefers-reduced-motion/.test(css), at('reduced motion must be honoured in both main.js and styles.css'));
  test(/Math\.abs\(window\.innerWidth - W\)/.test(js), at('main.js must keep the guard that ignores address-bar resizes'));
  test(/@media \(max-width: 600px\)[^}]*\.dd-menu \{[^}]*position: fixed/.test(css), at('styles.css must keep the small-screen rule that keeps the dropdown on screen'));
  test(/passive: true/.test(js), at('scroll and pointer listeners must be passive'));
  test(/__siteReady/.test(js) && /__siteReady/.test(boot), at('boot.js safety net and main.js ready flag must both be kept'));
  test(/\.reveal\.pending/.test(css), at('reveal blocks must be visible by default and hidden only once marked pending'));

  // links and images
  for (const m of html.matchAll(/(?:href|src)="([^"#:]+?)"/g)) {
    const target = m[1];
    if (target.startsWith('//')) continue;
    test(await exists(join(site, target)), at(`index.html refers to ${target}, which does not exist`));
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    test(/\balt="/.test(m[0]) && /\bwidth="/.test(m[0]) && /\bheight="/.test(m[0]), at(`an image needs alt, width and height: ${m[0].slice(0, 70)}`));
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    test(/rel="[^"]*noopener/.test(m[0]), at(`a new-tab link needs rel="noopener": ${m[0].slice(0, 70)}`));
  }
  for (const [k, v] of Object.entries(c.links)) test(/^https?:\/\//.test(v), at(`links.${k} must be a full address`));
}

console.log(`\n${passed} passed, ${failed} failed  (template rules)`);
process.exit(failed ? 1 : 0);
