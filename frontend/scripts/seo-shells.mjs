// Post-build step: writes sitemap.xml, robots.txt and one static HTML shell per public
// route (dist/<route>/index.html) with the right <title>, description, canonical and a
// plain-text fallback inside #root. Crawlers and link previews that do not run JavaScript
// then see real page content. The React app still takes over on load.
//
//   SITE_URL=https://rideeverest.com node scripts/seo-shells.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES } from '../src/seo/routes.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://rideeverest.com').replace(/\/$/, '');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const setTag = (html, re, replacement) => (re.test(html) ? html.replace(re, replacement) : html);

const render = (path, data) => {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(data.title)}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(data.description)}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(data.title)}" />`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(data.description)}" />`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(data.title)}" />`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(data.description)}" />`);
  const fallback = `<div id="root"><main style="max-width:48rem;margin:0 auto;padding:6rem 1.25rem;font-family:system-ui,sans-serif;color:#f7f5f0;background:#0b0b0c"><h1>${esc(data.h1)}</h1><p>${esc(data.body)}</p><p><a href="/booking" style="color:#c5a46d">Book My Ride</a> &middot; <a href="tel:+19294037867" style="color:#c5a46d">(929) 403-7867</a></p></main></div>`;
  html = html.replace('<div id="root"></div>', fallback);
  return html;
};

let count = 0;
for (const [path, data] of Object.entries(ROUTES)) {
  const out = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  if (path !== '/') mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(path, data));
  count += 1;
}

const today = new Date().toISOString().slice(0, 10);
const priority = (p) => (p === '/' ? '1.0' : ['/booking', '/quote', '/services', '/airport-transportation'].includes(p) ? '0.9' : '0.6');
const urls = Object.keys(ROUTES)
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(p)}</priority>\n  </url>`)
  .join('\n');
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /receipt/\nDisallow: /trip-complete/\nDisallow: /account\nDisallow: /pay/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);
console.log(`seo-shells: wrote ${count} route shells, sitemap.xml and robots.txt for ${SITE_URL}`);
