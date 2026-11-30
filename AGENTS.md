<!-- Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Instructions for an agent adapting this template

You are making a product website from the structure in `site/`. Read this whole file first. It is short.

## The job

Produce a site for the person's own product that is **recognisably built on this structure and plainly not a copy of it**. Nobody should be able to mistake the result for the template's demo, or for the project the template was made for.

## How the settings work

The settings are in `site.config.json`. Change them there, never by hand in the generated places, then run `npm run apply`: it writes the title, description, canonical link, social tags, structured data, banner, names, links and video tiles into `site/index.html`, and rewrites `sitemap.xml`, `robots.txt` and `site.webmanifest`. `npm run check` fails if the site is out of step with the settings. The full guide to favicons, the social banner, videos, links and search is in `docs/GUIDE.md`; read it before you finish.

## What to replace

Everything a visitor can read or see. Every word in `site/index.html` is a placeholder.

| Where | What to do |
|---|---|
| `<title>`, `description`, the social preview tags (`og:` and `twitter:`) | Write them for the product. Description: 120 to 155 characters, one claim. |
| `application/ld+json` block | Fill it with true facts only: name, category, systems, price, url. |
| Hero `h1`, `.lede`, buttons, `.meta` | The product's one thing, in plain words. |
| `.figures` | Real numbers the person can stand behind. Delete the strip if there are none. |
| Features, steps, install tabs, FAQ | The person's real content. Add, remove or reorder blocks. |
| `site/assets/screenshot-placeholder.svg` | A real screenshot, or remove the block. Keep `width` and `height` on the image. |
| Dot background (`--field-ink`, `--field-hot`, `--field-a` in `styles.css`) | Match the new palette: the dots take their colour from these tokens. Keep the effect subtle, or delete the `<canvas class="field">` element and the background block in `main.js` if the product does not want it. |
| Highlights (`.hl`, `.mk`, `.mk.wipe`) | Use them on the words that matter, at most one or two per section. Change `--hl` and `--mark` to suit the palette. |
| Fonts (`boot.js`, `--sans` and `--mono`) | Keep the pairing or choose your own. To keep visitors off a font service, self-host the font files and point `boot.js` at them. |
| Dropdown (`.dd` in the header) | Fill it with real links, or delete it. |
| `favicon.svg`, every `favicon-*.png`, `favicon.ico`, `apple-touch-icon.png` | The product's own mark, drawn for it, exported at every size listed in `docs/GUIDE.md`. Never reuse a mark you did not draw. |
| `site/assets/social-card.png` | Render `social/social-card-source.html` at 1200 x 630 with the product's words and colours. |
| Video posters and ids | A real 1280 x 720 poster per video, and the real video id, in `site.config.json`. Remove the section if there is no video. |
| `robots.txt`, `sitemap.xml`, `llms.txt`, canonical link | The real domain. |

## What to change so it is not the template

Make real choices of your own in each of these, not small tweaks:

1. **Palette.** Replace every colour token in `:root` and in the dark block at the top of `site/styles.css`.
2. **Type.** Choose different typefaces for headlines and text, or a different pairing.
3. **Headline and copy.** Write them fresh, in the product's own voice.
4. **Section order and count.** Keep what the product needs. A site with five sections in a new order is better than seven in this order.
5. **Wordmark and mark.**

## What to keep

- The **copyright line** at the top of every file you keep: `Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.` It is a licence requirement, and `npm run check` fails without it. Keep `LICENSE` in the repository.
- Do not claim the template's author made, endorsed or maintains the new site.
- The structure that makes it work: tokens first in the stylesheet, `boot.js` before the stylesheet, one `h1`, semantic landmarks, the skip link, visible focus, and the reduced-motion rule.

## What not to do

- Do not use the name **HashCortX**, its logo or its wording anywhere in `site/`. `npm run check` fails if the name appears.
- Do not copy another site's text, images, marks or layout. Write and draw your own.
- Do not add emoji. Draw a mark as inline SVG on `currentColor`, or use the word.
- Do not add a framework, a build step or a dependency. The page is static on purpose.
- Do not add gradients on buttons, glows, shine sweeps, coloured side borders or a different decorative icon on every card. The design is restrained, and so should the result be.
- Do not state anything the product does not do. A claim is a promise: if it is planned and not shipped, say planned. Measure a number before you write it.
- Do not add anything heavy. Animate `transform` and `opacity` only. No backdrop blur, no blend modes, no animated shadows or filters, at most one `will-change` (the dot canvas), and keep the weak-machine check, the passive listeners, the reduced-motion handling and the `boot.js` safety net. `npm run check` enforces these; see "Speed on every device" in `docs/GUIDE.md`.
- Do not add trackers, analytics or third-party scripts unless the person asks, and then say so on the page.

## When you are done

```bash
npm run dev      # look at it in a browser, at phone width and desktop width, light and dark
npm run check    # must print 0 failed
```

Report what you replaced, what you chose for palette and type, and anything you could not verify, such as a screenshot you did not look at.
