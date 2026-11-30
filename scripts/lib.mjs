/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
// Shared by `npm run apply` and `npm run check`.
// A "project" is a folder holding site.config.json and a site/ folder.
// render() works out what every settings-driven file should contain; apply writes it, check compares it.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const NOTICE = '<!-- Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const trimSlash = (u) => u.replace(/\/+$/, '');
const abs = (url, path) => (/^https?:\/\//.test(path) ? path : `${trimSlash(url)}/${path.replace(/^\/+/, '')}`);

export async function loadProject(dir) {
  const config = JSON.parse(await readFile(join(dir, 'site.config.json'), 'utf8'));
  const html = await readFile(join(dir, 'site', 'index.html'), 'utf8');
  return { dir, config, html };
}

export function configProblems(c) {
  const bad = [];
  const need = (ok, msg) => { if (!ok) bad.push(msg); };
  need(c.name && c.name.length <= 40, 'name is required and should be 40 characters or fewer');
  need(/^https:\/\/[^/\s]+(\/.*)?$/.test(c.url || ''), 'url must start with https://');
  need(c.title && c.title.length >= 10 && c.title.length <= 70, 'title should be 10 to 70 characters');
  need(c.description && c.description.length >= 70 && c.description.length <= 170, 'description should be 70 to 170 characters');
  need(c.social && c.social.image && c.social.alt, 'social.image and social.alt are required');
  need(Array.isArray(c.videos), 'videos must be a list (it may be empty)');
  for (const [i, v] of (c.videos || []).entries()) {
    for (const k of ['id', 'title', 'description', 'duration', 'isoDuration', 'uploadDate', 'poster']) need(v[k], `videos[${i}].${k} is required`);
    need(/^\d{4}-\d{2}-\d{2}$/.test(v.uploadDate || ''), `videos[${i}].uploadDate must look like 2026-01-31`);
  }
  return bad;
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${esc(value)}$2`) : html;
}

function videoTiles(c) {
  return c.videos.map((v) => `      <div class="film-item">
        <a class="film" href="https://www.youtube.com/watch?v=${esc(v.id)}" data-yt="${esc(v.id)}" data-title="${esc(v.title)}" target="_blank" rel="noopener" aria-label="Play the video: ${esc(v.title)}, ${esc(v.duration)}">
          <img class="film-poster" src="${esc(v.poster)}" width="1280" height="720" alt="" loading="lazy" decoding="async">
          <span class="film-play" aria-hidden="true"></span>
          <span class="film-len">${esc(v.duration)}</span>
        </a>
        <h3>${esc(v.title)}</h3>
        <p>${esc(v.description)}</p>
      </div>`).join('\n');
}

function jsonLd(c) {
  const url = trimSlash(c.url) + '/';
  const graph = [
    { '@type': 'WebSite', '@id': url + '#website', name: c.name, url },
    {
      '@type': 'SoftwareApplication', '@id': url + '#app', name: c.name, description: c.description, url,
      applicationCategory: c.category, operatingSystem: c.systems, image: abs(c.url, c.social.image),
      offers: { '@type': 'Offer', price: c.price, priceCurrency: c.currency },
    },
  ];
  for (const v of c.videos) {
    graph.push({
      '@type': 'VideoObject', name: v.title, description: v.description,
      thumbnailUrl: abs(c.url, v.poster), uploadDate: v.uploadDate, duration: v.isoDuration,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/^/gm, '  ');
}

export function render({ config: c, html }) {
  const url = trimSlash(c.url) + '/';
  const image = abs(c.url, c.social.image);
  let h = html;

  h = h.replace(/(<html lang=")[^"]*(")/, `$1${esc(c.language)}$2`);
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(c.title)}</title>`);
  h = setMeta(h, 'name', 'description', c.description);
  h = h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`);
  h = setMeta(h, 'name', 'theme-color', c.themeColor.light);
  h = setMeta(h, 'property', 'og:site_name', c.name);
  h = setMeta(h, 'property', 'og:title', c.title);
  h = setMeta(h, 'property', 'og:description', c.description);
  h = setMeta(h, 'property', 'og:url', url);
  h = setMeta(h, 'property', 'og:image', image);
  h = setMeta(h, 'property', 'og:image:width', String(c.social.width));
  h = setMeta(h, 'property', 'og:image:height', String(c.social.height));
  h = setMeta(h, 'property', 'og:image:alt', c.social.alt);
  h = setMeta(h, 'name', 'twitter:title', c.title);
  h = setMeta(h, 'name', 'twitter:description', c.description);
  h = setMeta(h, 'name', 'twitter:image', image);
  h = setMeta(h, 'name', 'twitter:image:alt', c.social.alt);
  h = h.replace(/(<meta name="twitter:site" content=")[^"]*(" \/>)/, `$1${esc(c.social.twitterHandle || '')}$2`);

  h = h.replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, `$1\n${jsonLd(c)}\n  $2`);

  // names and links
  h = h.replace(/(<[^>]*\bdata-site-name\b[^>]*>)[^<]*(<)/g, (_, open, close) => `${open}${esc(c.name)}${close}`);
  h = h.replace(/(<a\b[^>]*\bdata-link="([a-z]+)"[^>]*\bhref=")[^"]*(")/g, (m, a, key, b) => (c.links[key] ? `${a}${esc(c.links[key])}${b}` : m));
  h = h.replace(/(<a\b[^>]*\bhref=")[^"]*("[^>]*\bdata-link="([a-z]+)")/g, (m, a, b, key) => (c.links[key] ? `${a}${esc(c.links[key])}${b}` : m));

  // announcement banner
  h = h.replace(/(<!-- banner:start -->)[\s\S]*?(<!-- banner:end -->)/, `$1\n<div class="banner"${c.banner.enabled ? '' : ' hidden'}><div class="wrap banner-in"><span>${esc(c.banner.text)}</span> <a href="${esc(c.banner.href)}">${esc(c.banner.linkText)}</a></div></div>\n$2`);

  // videos
  h = h.replace(/(<!-- videos:start -->)[\s\S]*?(<!-- videos:end -->)/, `$1\n${videoTiles(c)}\n      $2`);

  const manifest = JSON.stringify({
    name: c.name, short_name: c.name.slice(0, 12), start_url: '/', display: 'standalone',
    background_color: c.themeColor.light, theme_color: c.themeColor.light, lang: c.language,
    icons: [
      { src: 'favicon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }, null, 2) + '\n';

  return {
    'index.html': h,
    'site.webmanifest': manifest,
    'robots.txt': `# Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.\nUser-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n${NOTICE}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${esc(url)}</loc>\n    ${c.lastmod ? `<lastmod>${c.lastmod}</lastmod>\n` : ''}  </url>\n</urlset>\n`,
  };
}
