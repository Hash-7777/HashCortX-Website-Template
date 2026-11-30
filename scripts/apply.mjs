/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
// `npm run apply` writes the settings in site.config.json into the site:
// title, description, canonical link, social tags, structured data, banner, names, links, video tiles,
// sitemap.xml, robots.txt and site.webmanifest. Run it again after any change to the settings; it is safe to repeat.
// `node scripts/apply.mjs <folder>` works on another project folder (one holding site.config.json and site/).
import { writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { configProblems, loadProject, render } from './lib.mjs';

const dir = resolve(process.argv[2] || '.');
const project = await loadProject(dir);
const problems = configProblems(project.config);
if (problems.length) {
  console.log('site.config.json has problems:');
  problems.forEach((p) => console.log('  - ' + p));
  process.exit(1);
}
const files = render(project);
for (const [name, text] of Object.entries(files)) await writeFile(join(dir, 'site', name), text);
console.log(`Applied site.config.json to ${join(dir, 'site')}: ${Object.keys(files).join(', ')}`);
