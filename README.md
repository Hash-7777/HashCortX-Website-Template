<!-- Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

<div align="center">

<img src="docs/assets/hero.svg" alt="HashCortX Website Template: a clean product website you can adapt in an afternoon" width="100%">

<br>

### A product website that looks designed, not generated.

Static. No build step. No packages. Under 15 KB compressed, fonts aside.<br>
Made for [HashCortX](https://hashcortx.com), open for yours.

<br>

<a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/MIT-2d333b?style=flat-square"></a>
<img alt="No build step" src="https://img.shields.io/badge/build%20step-none-2d333b?style=flat-square">
<img alt="Zero packages" src="https://img.shields.io/badge/packages-0-2d333b?style=flat-square">
<img alt="Light and dark" src="https://img.shields.io/badge/theme-light%20%2B%20dark-2d333b?style=flat-square">
<a href="https://hashcortx.com"><img alt="Made for HashCortX" src="https://img.shields.io/badge/made%20for-HashCortX-238636?style=flat-square"></a>

<a href="#see-it-built">Demo</a> &middot;
<a href="#quick-start">Quick start</a> &middot;
<a href="#what-you-get">What you get</a> &middot;
<a href="#use-it-with-a-coding-agent">Use it with a coding agent</a> &middot;
<a href="docs/GUIDE.md">Website and search guide</a> &middot;
<a href="#make-it-yours">Make it yours</a>

</div>

<br>

<img src="docs/assets/mockup-hero.png" alt="The template as a finished site on a laptop-sized screen in light and dark, and on a phone: a headline with a marker highlight, a dropdown pill, the dot background lighting up around the cursor" width="100%">

## Why this exists

[HashCortX](https://hashcortx.com) is a free, open-source desktop AI workspace that keeps your work on your own machine. Its website had to do one job well: say what the product is, prove it, and get out of the way. This is the skeleton of that kind of site, with every word of HashCortX taken out and placeholders put in.

Most landing-page templates look like landing-page templates. This one is built on restraint instead: one typeface family, hairline dividers, near-monochrome, colour only where it means something, and two buttons, one filled and one outlined. It reads as written by a person because the design stays out of the way of the words.

## What you get

<img src="docs/assets/mockup-features.png" alt="Four details of the template: dots that answer the cursor, a dropdown list, highlights and type, and a video that loads on request" width="100%">

<table>
<tr><td width="28%" valign="top"><b>One page, every section a product needs</b></td><td valign="top">Header, hero, a strip of figures, three features, a three-step walkthrough, install tabs with copy buttons, a FAQ and a closing call. Each is a plain block you can delete, reorder or repeat.</td></tr>
<tr><td width="28%" valign="top"><b>Light and dark, done properly</b></td><td valign="top">The theme is chosen before the first paint, so nothing flashes. The switch remembers the choice, and the new theme spreads in with the browser's own page transition where it exists.</td></tr>
<tr><td width="28%" valign="top"><b>A dot background that moves</b></td><td valign="top">A faint dot grid sits behind the whole page. The dots lean away from the cursor, light up and draw thin lines to it, and ripple when you click empty space. At rest the browser draws them itself, so scrolling stays smooth, and nothing is drawn when nothing moves. It is off for anyone who asks for less motion.</td></tr>
<tr><td width="28%" valign="top"><b>Highlights</b></td><td valign="top">A colour for the words that matter (<code>.hl</code>) and a marker behind a phrase (<code>.mk</code>), with a version that wipes in once for the headline (<code>.mk.wipe</code>).</td></tr>
<tr><td width="28%" valign="top"><b>Type that loads without a wait</b></td><td valign="top">Geist and Geist Mono are requested after the first paint, so the page shows at once in the system fonts and swaps when they arrive. Self-hosting them is one line in <code>boot.js</code>.</td></tr>
<tr><td width="28%" valign="top"><b>A dropdown list</b></td><td valign="top">A pill that opens a short list of links. It glides open, closes on a click elsewhere or Escape, scrolls inside itself if the list is long, and works with the keyboard.</td></tr>
<tr><td width="28%" valign="top"><b>Light on every device</b></td><td valign="top">No backdrop blur, no blend modes, one layer promoted, only cheap animations, a lower-resolution dot canvas on weak machines, content visible by default, and a safety net if the script is slow. <code>npm run check</code> fails if one of these is removed.</td></tr>
<tr><td width="28%" valign="top"><b>Quiet scroll bars</b></td><td valign="top">Slim, rounded, with no track, in a grey that follows light and dark, darker as you reach for them.</td></tr>
<tr><td width="28%" valign="top"><b>Tokens, not magic numbers</b></td><td valign="top">Colour, type, radius and width live in one block at the top of <code>site/styles.css</code>. Change that block and the whole site follows.</td></tr>
<tr><td width="28%" valign="top"><b>One settings file</b></td><td valign="top"><code>site.config.json</code> holds the name, address, title, description, banner, links and videos. <code>npm run apply</code> writes them into the page, the sitemap, <code>robots.txt</code> and the web manifest, and is safe to repeat.</td></tr>
<tr><td width="28%" valign="top"><b>Favicons, done fully</b></td><td valign="top">An SVG, an ICO and PNGs at 16, 32, 48, 96, 192 and 512, an Apple touch icon and a web manifest, all linked and checked for the right size.</td></tr>
<tr><td width="28%" valign="top"><b>Banners</b></td><td valign="top">A 1200 x 630 social banner with an editable source page, and an announcement strip you can switch on or off in the settings.</td></tr>
<tr><td width="28%" valign="top"><b>Videos that load on request</b></td><td valign="top">A poster and a play button. Nothing from the video service loads until a visitor presses play, and each video gets its own structured data.</td></tr>
<tr><td width="28%" valign="top"><b>Links, managed once</b></td><td valign="top">Source, changelog, security, docs and community addresses live in the settings and fill every matching link on the page.</td></tr>
<tr><td width="28%" valign="top"><b>A complete search guide</b></td><td valign="top"><a href="docs/GUIDE.md">docs/GUIDE.md</a> covers titles, descriptions, favicons, social images, videos, links, structured data, a launch checklist and what no template can promise. <code>npm run check</code> enforces the parts a machine can.</td></tr>
<tr><td width="28%" valign="top"><b>Accessible by default</b></td><td valign="top">A skip link, visible focus, real buttons, tabs that work with the arrow keys, native FAQ disclosure, and motion that switches off for anyone who asks for less.</td></tr>
<tr><td width="28%" valign="top"><b>Rules that check themselves</b></td><td valign="top"><code>npm run check</code> verifies the copyright line, links, assets, one <code>h1</code> per page, no emoji, and that the site does not use the name of the project this template was made for.</td></tr>
</table>

## See it built

A small demo site, made with this template and nothing else: [examples/demo](examples/demo). The product in it is a made-up notes app, named "Your Product" like the template's own placeholder. Its words, palette, favicon, social banner and video poster are its own, and its structure and code are the template's. It shows what an adapted site looks like, and it passes the same `npm run check` as the template.

<table>
<tr>
<td width="50%"><img src="docs/assets/demo-light.png" alt="The demo site in light mode: a headline with a marker highlight, a drawn app screenshot, figures and features" width="100%"></td>
<td width="50%"><img src="docs/assets/demo-dark.png" alt="The demo site in dark mode" width="100%"></td>
</tr>
</table>

```bash
npm run demo     # http://127.0.0.1:4173 serves examples/demo/site
```

## Quick start

```bash
git clone https://github.com/Hash-7777/HashCortX-Website-Template.git
cd HashCortX-Website-Template
npm run dev      # http://127.0.0.1:4173
```

Then, in this order:

1. Edit `site.config.json`: your name, address, title, description, links and videos.
2. Edit `site/index.html`: the words, the screenshot, the sections you keep.
3. Replace the favicon, the social banner and the video posters with your own. [docs/GUIDE.md](docs/GUIDE.md) says how.
4. `npm run apply` writes your settings into the page, sitemap, `robots.txt` and manifest.
5. `npm run check` must print `0 failed`.
6. Upload the contents of `site/` to any static host. There is nothing to build.

## Use it with a coding agent

The repository is arranged so that a coding agent can adapt it without guessing. [AGENTS.md](AGENTS.md) says what to replace, what to keep and what it must not do, and `npm run check` tells the agent whether it got there. There are three ways to put the template in front of your agent. Pick the one that matches how it works.

**1. Copy the template into your project, then point the agent at it.** This works with any agent that can read files.

```bash
git clone https://github.com/Hash-7777/HashCortX-Website-Template.git
cp -R HashCortX-Website-Template/site  your-project/site
cp HashCortX-Website-Template/AGENTS.md your-project/TEMPLATE-GUIDE.md
```

Then tell the agent to read `TEMPLATE-GUIDE.md` and work in `site/`.

**2. Point it at this repository.** If your agent can open web pages or clone repositories, give it the address and the job:

```text
Read https://github.com/Hash-7777/HashCortX-Website-Template, starting with AGENTS.md.
Clone it, then build my product's website from the template in site/.
```

**3. Make it a standing instruction.** If your agent reads an instruction file from the root of a project, put this in that file once, and every new session starts from the template:

```text
For any website for this project, start from the template in site/ and follow TEMPLATE-GUIDE.md.
Never use another project's name or logo. Run npm run check before you say it is done.
```

### What to give it

An agent writes a better site when it is given facts, not adjectives. Give it:

- the product's name, one sentence about what it does, and who it is for;
- the real numbers it may use, and the things it must not claim;
- the links: download, source, changelog, security;
- your own colours and typeface if you have them, or leave both to the agent;
- a screenshot, or tell it to leave the screenshot frame empty.

### The prompt

```text
Read AGENTS.md. Make a website for my product from the template in site/.
My product: <name, one sentence, who it is for, what is true about it, links>.
Choose your own palette, typefaces, headline and section order so the result is not a copy of the template.
Keep the copyright line in every file you keep. Run npm run check when you are done and report what you could not verify.
```

### How to know it worked

Run `npm run apply`, then `npm run dev` and look at the site in light and dark, at desktop and phone width. Run `npm run check`: it must print `0 failed`. The check fails if a file lost its copyright line, if the name of the project this template was made for is on the page, if an emoji slipped in, or if the page links to a file that does not exist.

## What is inside

```text
site.config.json  the settings: name, address, title, description, banner, links, videos
site/
  index.html      the page, all text in one file so crawlers read every word
  styles.css      tokens first, then base, type, buttons, sections, motion, small screens
  boot.js         picks the theme before anything is drawn
  main.js         theme switch, menu, tabs, copy buttons, reveal on scroll
  assets/         a placeholder screenshot to replace
  favicon.svg  favicon.ico  favicon-*.png  apple-touch-icon.png  site.webmanifest
  robots.txt  sitemap.xml  llms.txt  _headers
social/
  social-card-source.html   the page the 1200 x 630 social banner is made from
scripts/
  apply.mjs       writes the settings into the site
  check.mjs       the template's rules and the search basics, as code
  serve.mjs       a tiny local server, 127.0.0.1 only
examples/demo/    a finished demo site made with the template
docs/GUIDE.md     the website and search guide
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

[HashCortX](https://hashcortx.com) &middot; [Source of HashCortX](https://github.com/Hash-7777/HashCortX) &middot; [HashCortX 4.5 discussion](https://news.ycombinator.com/item?id=50536100)

</div>
