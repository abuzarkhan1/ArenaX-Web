// After `vite build`: write one HTML file per route with that page's own <head>.
//
// The site is a single-page app, so without this every URL serves the home page's title and
// description until JavaScript runs. Search engines that do not run JavaScript, and link previews on
// WhatsApp, Facebook and X, would see the home page for every link. This copies dist/index.html to
// dist/<route>.html and swaps in the page's title, description, canonical URL, social tags and a
// breadcrumb. The text comes from src/data/seo-pages.json, the same file the app uses at runtime.
//
// Hosting: vercel.json has "cleanUrls": true, so /about serves about.html. Netlify does the same by default.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://getarenax.com';
const pages = JSON.parse(readFileSync(join(root, 'src/data/seo-pages.json'), 'utf8'));
const base = readFileSync(join(root, 'dist/index.html'), 'utf8');

const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setAttr = (html, pattern, value) => {
  const next = html.replace(pattern, (_, start, end) => `${start}${esc(value)}${end}`);
  if (next === html) throw new Error(`prerender-meta: tag not found for ${pattern}`);
  return next;
};

let written = 0;
for (const [path, page] of Object.entries(pages)) {
  if (path === '/') continue; // index.html already carries the home page head
  const url = `${SITE}${path}`;
  let html = base;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setAttr(html, /(<meta name="title" content=")[^"]*(")/, page.title);
  html = setAttr(html, /(<meta name="description"\s+content=")[^"]*(")/, page.description);
  html = setAttr(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = setAttr(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = setAttr(html, /(<meta property="og:title" content=")[^"]*(")/, page.title);
  html = setAttr(html, /(<meta property="og:description"\s+content=")[^"]*(")/, page.description);
  html = setAttr(html, /(<meta name="twitter:url" content=")[^"]*(")/, url);
  html = setAttr(html, /(<meta name="twitter:title" content=")[^"]*(")/, page.title);
  html = setAttr(html, /(<meta name="twitter:description"\s+content=")[^"]*(")/, page.description);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ArenaX', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
    ],
  };
  html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>\n</head>`);

  writeFileSync(join(root, 'dist', `${path.slice(1)}.html`), html);
  written += 1;
}
console.log(`prerender-meta: wrote ${written} route pages`);
