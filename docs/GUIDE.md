<!-- Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# The website and search guide

Everything you set on a product website, in one place: the settings file, favicons, the social banner, the announcement banner, videos, links, and the search basics that keep the page findable. Nobody can promise a ranking. What this guide gives you is a page that is correct, complete and honest, which is the part you control.

## How it works

```text
site.config.json   the settings: name, address, title, description, banner, links, videos
npm run apply      writes the settings into the page, the sitemap, robots.txt and the manifest
npm run check      fails if anything the guide asks for is missing or out of step
```

Edit `site.config.json`, run `npm run apply`, run `npm run check`. Apply is safe to repeat. The page stays plain static files, so there is still nothing to build and nothing to host but the `site/` folder.

### The settings

| Key | What it does | Notes |
|---|---|---|
| `name` | The product name in the wordmark, footer, structured data and manifest | 40 characters or fewer |
| `url` | The address of the live site, starting with `https://` | Used for the canonical link, sitemap, robots.txt and social tags |
| `language` | The page language, for example `en` | Written to `<html lang>` and the manifest |
| `title` | The page title | 10 to 70 characters; see below |
| `description` | The page description | 70 to 170 characters |
| `themeColor` | The browser bar colour in light and dark | Match your `--bg` tokens |
| `category`, `systems`, `price`, `currency` | Facts in the structured data | Only true statements |
| `social` | The social image file, its size and alt text, and an optional handle | 1200 x 630 |
| `banner` | The announcement strip at the top: `enabled`, `text`, `linkText`, `href` | Set `enabled` to `false` to hide it |
| `links` | The addresses behind every `data-link` link: `source`, `changelog`, `security`, `docs`, `community` | Full addresses |
| `videos` | One entry per video: `id`, `title`, `description`, `duration`, `isoDuration`, `uploadDate`, `poster` | See Videos |
| `lastmod` | The date written into the sitemap | Change it when the page really changes |

## Title and description

- The `<title>` is the main thing a search engine reads to name your page. It may still choose to show something else if another text describes the page better, so write a title that says what the page is.
- There is no fixed length limit. Long titles get cut off in results, so lead with what matters. The check flags a title over 70 characters.
- The description is a short summary of the page. Search engines build their snippet mostly from the page itself and use the description when it describes the page better. It is cut to fit the width of the screen, not to a fixed count, so put the useful part first. The check asks for 70 to 170 characters.
- Make them unique and specific. A list of keywords and a vague sentence are both worse than one clear claim.
- One `h1` per page, and it should agree with the title in meaning.

## Favicons

A favicon is the small mark in a browser tab, in bookmarks, and next to your name in some search results.

| File | Size | Used for |
|---|---|---|
| `favicon.svg` | any, square | Modern browsers; sharp at every size |
| `favicon.ico` | 16, 32 and 48 inside one file | The fallback every browser asks for at `/favicon.ico` |
| `favicon-16.png`, `favicon-32.png` | 16, 32 | Browser tabs |
| `favicon-48.png`, `favicon-96.png` | 48, 96 | Search results and larger tab surfaces |
| `favicon-192.png`, `favicon-512.png` | 192, 512 | Installed-app icons, named in `site.webmanifest` |
| `apple-touch-icon.png` | 180 | A phone's home screen; give it a solid background, the phone rounds the corners |

- A favicon must be square. Search engines document SVG as accepted; their guidance is a size of at least 8 x 8 and, ideally, 48 x 48 or larger, and older wording asked for a multiple of 48. This template ships a 48 and a 96 so it meets both readings. Confirm the current wording in the search engine's own documentation before you rely on a number.
- Keep the favicon address stable, and let search engines crawl it (do not block it in `robots.txt`). Changes can take a while to show in results.
- Draw your own mark. Make the SVG first, then export the PNGs from it at the sizes above, keeping the same artwork at every size. The check fails if a size is wrong or a file is missing.
- Update `themeColor` in the settings when the brand colour changes.

## The social banner

When someone shares your link, chat and social sites show a preview card built from the `og:image` and `twitter:image` tags. That image is the social banner.

- **Size.** 1200 x 630 pixels (about 1.91 to 1) is the common default. The Open Graph standard does not mandate it, and a few sites ask for slightly different shapes, so keep the important words well inside the middle of the image. The check requires 1200 x 630.
- **Format.** PNG or JPEG, an absolute address, and a modest file size. The template ships a PNG of about 28 KB.
- **Text.** Large and short: the name, the one line, the address. It is read at thumbnail size.
- **Alt text.** `social.alt` is written to `og:image:alt` and `twitter:image:alt`. Describe what the image says.
- **Width and height tags.** Written for you from `social.width` and `social.height`, and they must match the file.
- **Making it.** Edit `social/social-card-source.html`, then render that page at exactly 1200 x 630 with any browser's headless screenshot mode or a screenshot tool set to that window size, and save the result as `site/assets/social-card.png`. Check the file really is 1200 x 630; `npm run check` does.
- **Caches.** Sites that show previews keep them. When you change the image, give the file a new name (for example `social-card-2.png`), update `social.image`, and run `npm run apply`, so they fetch the new one.

## The announcement banner

A one-line strip above the header for a release or a notice. Set `banner.text`, `banner.linkText` and `banner.href`, or set `banner.enabled` to `false`. Use it for something that is true this month, and remove it when it stops being true.

## Videos

The video section shows a poster image with a play button. Nothing from a video service loads until someone presses play, so the page stays fast and a visitor's request reaches the video service only if they choose to watch.

For each video in `videos`:

- `id` is the video's address id on the video service. While it is `YOUR_VIDEO_ID` the tile shows a reminder instead of playing.
- `poster` is a 1280 x 720 image of your own. Make it from a frame of the film, with the title in large type.
- `duration` is what the viewer sees (`3:50`); `isoDuration` is the same length for machines (`PT3M50S`).
- `uploadDate` is the date it was published, as `2026-01-31`.

`npm run apply` writes a `VideoObject` for each video into the page's structured data with its name, description, thumbnail, upload date, duration and embed address. Include at least the name, description, thumbnail and upload date, and check the search engine's current video documentation for the full list of required and recommended properties. The check fails if one of those four is missing.

Keep these true:

- **One thumbnail per video, everywhere.** The poster on the page, the thumbnail in the structured data and the thumbnail on the video service should be the same picture. Search engines recommend using the same thumbnail address across all of them.
- **Keep posters current.** A result can keep showing an old video thumbnail until the page is crawled again. If you replace a poster, update the page, the structured data and the sitemap date together, and remove the old file.
- **Put the video on the page that is about it.** A video that is only a link away is not a video on the page.
- **Poster or card in search results.** Search engines may use any indexable image on the page as the page's preview, including a video poster, even when a social card is declared. They document the page's declared image and the main-image markup as hints, not orders. If you want the card to be the preview, show posters as CSS background images (search engines do not index CSS images) and keep the card in `og:image` and in the structured data.
- **Self-hosting.** To host the file yourself, replace the tile with a `<video controls preload="none" poster="...">` element, keep the structured data, and give `contentUrl` the file's address.

## Links

- **Say where it goes.** Link text such as "Read the changelog" works for people and for search engines; "click here" and "more" do not.
- **Keep them in the settings.** Links marked `data-link="source"` (and `changelog`, `security`, `docs`, `community`) take their address from `links`, so a change is made once.
- **External links that open a new tab** carry `rel="noopener"`. The check requires it. Add `rel="nofollow"` to a link you do not vouch for, `rel="sponsored"` to a paid link and `rel="ugc"` to a link a visitor wrote.
- **Internal links** use short paths and anchors (`#install`). Every anchor the menu points to must exist; the check looks for missing files, and you should click each anchor once.
- **Fix broken links** as you find them, and redirect any address you retire to its replacement.
- **The canonical link** tells search engines which address is the real one. It is written from `url`, and the page must have exactly one.

## Search basics, one by one

| What | Where it comes from | Why |
|---|---|---|
| A clear title and description | `title`, `description` | They name and summarise the page in results |
| One `h1`, a sensible heading order | the page | Tells readers and crawlers what the page is about |
| `<html lang>` | `language` | Language and accessibility tools |
| Canonical link | `url` | One address for one page |
| `robots` meta that allows indexing | the page | Pages are indexed unless told not to be |
| `robots.txt` with a `Sitemap:` line | written by apply | Points crawlers at the sitemap. It asks crawlers to stay out of places; it does not hide anything, so never rely on it for privacy |
| `sitemap.xml` | written by apply | Lists the addresses to crawl; set `lastmod` only when the page really changed |
| Structured data | written by apply | Describes the product and each video in a form machines read |
| Social tags | written by apply | The preview card when the link is shared |
| Image `alt`, `width` and `height` | the page | Accessibility, and no layout jump while images load |
| A viewport tag and a layout that works at phone width | the page | Most visits are on phones |
| Fonts that do not block the first paint | `boot.js` | The page shows at once in the system font and swaps |
| A light page on weak devices | see Speed on every device | Speed is part of how a page is judged and how it feels |
| HTTPS and one preferred host name | your host | Redirect `http` to `https`, and the host you do not use to the one you do |
| A real `404` page | your host | A missing address should say so |

### Content

- Say the one thing the product does in the first screen, in words a stranger would use.
- Every claim must be true and checkable. If it is planned, say planned. Measure a number before you print it.
- Write for the question people ask before they find you: what is it, who is it for, is it free, where does my data go. The FAQ is the place.
- A page earns links by being the clearest answer to something. This template cannot do that part for you.

### `llms.txt`

`site/llms.txt` is a plain-text summary of the site written for AI assistants. It is a convention, not a standard, and nothing guarantees that any particular assistant reads it. It costs nothing to keep accurate, and it is a good place to state the facts you want repeated.

## Speed on every device

The page is built to stay light on a weak phone, an old laptop and a machine with a slow graphics chip. These choices are deliberate, and `npm run check` fails if one is removed.

- **The resting dots are a picture.** The browser draws the dot grid as a tiled background that scrolls with the page, so scrolling costs nothing extra. The canvas paints only what moves: the opening wave, the dots around the cursor and click ripples.
- **Nothing draws when nothing moves.** The canvas loop stops as soon as everything is at rest, and cursor effects pause while the page scrolls and return a moment after.
- **Weak machines draw less.** With little memory or few processor cores the canvas is drawn at normal resolution, a quarter of the pixels of a high-density screen. Everywhere the density is capped at 2.
- **Only cheap animations.** Animations change `transform` and `opacity`, which a graphics chip can do without redrawing. The one exception is the headline marker (`background-size`), which runs once over a small area. No animated blur, shadow or size.
- **No backdrop blur, no blend modes, one `will-change`.** These are the effects that freeze older graphics chips, so the header is a plain solid colour and only the dot canvas is promoted to its own layer.
- **Content is visible by default.** Blocks that rise in as you scroll are hidden only after the first real scroll, only if they are still below the screen, and are released once shown. A slow script, no script or a printed page never leaves text invisible. If `main.js` has not run after four seconds, `boot.js` drops the scripted state so everything shows.
- **Reduced motion is honoured.** Visitors who ask for less motion get no opening wave, no ripples, no rising blocks and no marker wipe, and the dots stay as a still picture.
- **Fonts and videos wait.** Fonts load after the first paint with system fonts as the fallback, and a video loads nothing until it is played.
- **Listeners are passive.** Scroll, pointer and touch listeners never block scrolling.
- **Touch screens.** A finger that moves more than a few pixels is a scroll, not a cursor, so the dot effects switch off for that touch. The dot canvas is removed from the page whenever nothing is drawn on it, so scrolling moves only the page's own picture of dots. A mobile browser's address bar hiding and showing resizes the page by a few dozen pixels; the canvas ignores height-only changes like that and rebuilds only when the width changes or the screen really resizes.
- **Phones.** The header fits at 320 pixels wide, the dropdown list becomes as wide as the screen so it cannot open off the edge, and nothing makes the page scroll sideways. Test these three at 320, 360 and 390 pixels before you ship.

When you add something new, keep to the same rules: animate `transform` and `opacity` only, avoid blur and blend modes, and test on the slowest device you have.

## Launch checklist

1. `npm run apply` then `npm run check`: 0 failed.
2. Open the site on a phone and a laptop, in light and dark. Click every link and anchor.
3. Replace every placeholder: the words, the screenshot, the favicon, the social image, the video ids and posters, the example addresses.
4. Upload `site/` to a host that serves it over HTTPS, and confirm `/robots.txt`, `/sitemap.xml`, `/favicon.ico` and the social image load from the live address.
5. Share the address in a chat to see the preview card. If it is wrong, fix it and give the image a new file name.
6. Register the site in each search engine's webmaster tools, verify that you own it, and submit `sitemap.xml`.
7. Check that the title, description and favicon you meant are what the engine shows. Allow days to weeks for changes to appear.
8. After each release: update `banner`, `lastmod`, the figures and the version, run `npm run apply`, and upload again.

## What this does not do

It does not rank a page. It removes the mistakes that keep a good page from being understood: a missing description, a stale thumbnail, a wrong canonical, a broken link, an image without a size. Rankings come from a page that answers something better than the others, and from other sites that choose to link to it.
