<!-- Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

<div align="center">

<img src="docs/assets/hero.svg" alt="HashCortX Website Template: a clean product website you can adapt in an afternoon" width="100%">

<br>

### A product website that looks designed, not generated.

Static. No build step. No dependencies. Under 10 KB compressed.<br>
Made for [HashCortX](https://hashcortx.com), open for yours.

<br>

<a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/MIT-2d333b?style=flat-square"></a>
<img alt="No build step" src="https://img.shields.io/badge/build%20step-none-2d333b?style=flat-square">
<img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-2d333b?style=flat-square">
<img alt="Light and dark" src="https://img.shields.io/badge/theme-light%20%2B%20dark-2d333b?style=flat-square">
<a href="https://hashcortx.com"><img alt="Made for HashCortX" src="https://img.shields.io/badge/made%20for-HashCortX-238636?style=flat-square"></a>

<a href="#quick-start">Quick start</a> &middot;
<a href="#what-you-get">What you get</a> &middot;
<a href="#use-it-with-a-coding-agent">Use it with a coding agent</a> &middot;
<a href="#make-it-yours">Make it yours</a>

</div>

<br>

<table>
<tr>
<td width="50%"><img src="docs/assets/preview-light.png" alt="The template in light mode: a serif headline, two buttons and a screenshot frame" width="100%"></td>
<td width="50%"><img src="docs/assets/preview-dark.png" alt="The template in dark mode" width="100%"></td>
</tr>
</table>

## Why this exists

[HashCortX](https://hashcortx.com) is a free, open-source desktop AI workspace that keeps your work on your own machine. Its website had to do one job well: say what the product is, prove it, and get out of the way. This is the skeleton of that kind of site, with every word of HashCortX taken out and placeholders put in.

Most landing-page templates look like landing-page templates. This one is built on restraint instead: one serif for headlines, one sans for text, hairline dividers, near-monochrome, colour only on links, and two buttons, one filled and one outlined. It reads as written by a person because the design stays out of the way of the words.

## What you get

<table>
<tr><td width="28%" valign="top"><b>One page, every section a product needs</b></td><td valign="top">Header, hero, a strip of figures, three features, a three-step walkthrough, install tabs with copy buttons, a FAQ and a closing call. Each is a plain block you can delete, reorder or repeat.</td></tr>
<tr><td width="28%" valign="top"><b>Light and dark, done properly</b></td><td valign="top">The theme is chosen before the first paint, so nothing flashes. The switch remembers the choice, and the new theme spreads in with the browser's own page transition where it exists.</td></tr>
<tr><td width="28%" valign="top"><b>Tokens, not magic numbers</b></td><td valign="top">Colour, type, radius and width live in one block at the top of <code>site/styles.css</code>. Change that block and the whole site follows.</td></tr>
<tr><td width="28%" valign="top"><b>Found by search and by assistants</b></td><td valign="top">Title, description, canonical link, social card tags, structured data, a sitemap, <code>robots.txt</code> and an <code>llms.txt</code> written for AI assistants.</td></tr>
<tr><td width="28%" valign="top"><b>Accessible by default</b></td><td valign="top">A skip link, visible focus, real buttons, tabs that work with the arrow keys, native FAQ disclosure, and motion that switches off for anyone who asks for less.</td></tr>
<tr><td width="28%" valign="top"><b>Rules that check themselves</b></td><td valign="top"><code>npm run check</code> verifies the copyright line, links, assets, one <code>h1</code> per page, no emoji, and that the site does not use the name of the project this template was made for.</td></tr>
</table>

## Quick start

```bash
git clone https://github.com/Hash-7777/HashCortX-Website-Template.git
cd HashCortX-Website-Template
npm run dev      # http://127.0.0.1:4173
npm run check    # the template's own rules
```

Edit `site/index.html`, then upload the contents of `site/` to any static host. There is nothing to build.

## Use it with a coding agent

The repository is arranged so that a coding agent can adapt it without guessing. [AGENTS.md](AGENTS.md) says what to replace, what to keep and what it must not do. Give your agent the product's facts and this:

```text
Read AGENTS.md in this repository. Make a website for my product from the template in site/.
My product: <name, one sentence, who it is for, what is true about it, links>.
Choose your own palette, typefaces, headline and section order so the result is not a copy of the template.
Run npm run check when you are done.
```

## What is inside

```text
site/
  index.html      the page, all text in one file so crawlers read every word
  styles.css      tokens first, then base, type, buttons, sections, motion, small screens
  boot.js         picks the theme before anything is drawn
  main.js         theme switch, menu, tabs, copy buttons, reveal on scroll
  assets/         a placeholder screenshot to replace
  favicon.svg  robots.txt  sitemap.xml  llms.txt  _headers
scripts/
  serve.mjs       a tiny local server, 127.0.0.1 only
  check.mjs       the template's rules, as code
AGENTS.md         instructions for the agent adapting it
TRADEMARKS.md     what the licence does not cover
```

## Make it yours

The code is MIT: use it, change it, sell what you make with it. Two things are asked, and both are about honesty.

- **Keep the copyright line** in the files you keep. It is what the MIT licence requires, and `npm run check` looks for it.
- **Do not present your site as HashCortX.** The name, logo and wording of HashCortX are not part of the licence, and nothing in this template is a copy of its site. Build your own identity on top of the structure. [TRADEMARKS.md](TRADEMARKS.md) says exactly what that means.

## See it in use

The structure and rules here come from the site of [HashCortX](https://hashcortx.com), a private desktop AI workspace: chat, a coding agent, agent teams, a 3D forge and an ERP builder, on your own keys and your own machine, with no backend, no telemetry and no account. It is free and open source: [github.com/Hash-7777/HashCortX](https://github.com/Hash-7777/HashCortX).

If this saves you an afternoon, a star on either repository is the best thanks.

<br>

<div align="center">

**HashCortX Website Template** &middot; by [Seif Hashish](https://github.com/Hash-7777) &middot; [MIT](LICENSE)

[HashCortX](https://hashcortx.com) &middot; [Source of HashCortX](https://github.com/Hash-7777/HashCortX) &middot; [Hacker News](https://news.ycombinator.com/item?id=50536100)

</div>
