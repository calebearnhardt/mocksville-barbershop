// Generates the static website into ./public from src/config.mjs + src/pages.mjs.
// No dependencies — just run:  node build.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, barbers } from './src/config.mjs';
import { home, barberPage, book, privacy, accessibility, notFound } from './src/pages.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'public');

const pages = [home(), ...barbers.map(barberPage), book(), privacy(), accessibility(), notFound()];

for (const p of pages) {
  const dest = join(OUT, p.file);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, p.html);
  console.log('  ✓', p.file);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.file !== '404.html')
  .map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
await writeFile(join(OUT, 'sitemap.xml'), sitemap);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('  ✓ sitemap.xml, robots.txt');

// ---- GitHub Pages: custom domain + no Jekyll processing ----
await writeFile(join(OUT, 'CNAME'), new URL(site.url).hostname + '\n');
await writeFile(join(OUT, '.nojekyll'), '');
console.log('  ✓ CNAME, .nojekyll');

// ---- Old WordPress URLs -> new pages (GitHub Pages has no server redirects) ----
const oldUrls = {
  toddearnhardt: '/barbers/todd-earnhardt/',
  jodyblackwelder: '/barbers/jody-blackwelder/',
  'amanda-dwiggins': '/barbers/amanda-dwiggins/',
  about: '/#about',
  barbers: '/#barbers',
  studio: '/',
  'privacy-policy': '/privacy/',
  'terms-of-use': '/privacy/',
};
for (const [from, to] of Object.entries(oldUrls)) {
  const dest = join(OUT, from, 'index.html');
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<title>Moved | ${site.name}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${site.url}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)})</script>
</head><body><p>This page has moved. <a href="${to}">Continue to ${site.name}</a>.</p></body></html>
`);
}
console.log(`  ✓ ${Object.keys(oldUrls).length} old-URL redirect pages`);
console.log(`\nBuilt ${pages.length} pages into public/`);
