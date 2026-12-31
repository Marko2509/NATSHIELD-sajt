// Sastavlja statički sajt iz src/ u dist/. Bez zavisnosti: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site, pages, ui } from './src/site.mjs';
import { cellField, approachFigure, envelopeFigure } from './src/figures.mjs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const out = (p, s) => writeFileSync(new URL(`dist/${p}`, import.meta.url), s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

for (const d of ['dist/en', 'dist/assets/fonts']) mkdirSync(new URL(d, import.meta.url), { recursive: true });

const css = read('src/assets/site.css');
const js = read('src/assets/site.js');
const field = cellField();
const minCss = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/;}/g, '}').trim();
out('assets/site.css', minCss);
out('assets/site.js', js);
out('assets/cells.svg', field);
copyFileSync(new URL('src/assets/favicon.svg', import.meta.url), new URL('dist/assets/favicon.svg', import.meta.url));
copyFileSync(new URL('src/.htaccess', import.meta.url), new URL('dist/.htaccess', import.meta.url));
for (const f of readdirSync(new URL('src/assets/fonts', import.meta.url)))
  copyFileSync(new URL(`src/assets/fonts/${f}`, import.meta.url), new URL(`dist/assets/fonts/${f}`, import.meta.url));

const path = (page, l) => (l === 'en' ? 'en/' : '') + page[l].file + '.html';
const absolute = (page, l) => `${site.url}/${path(page, l)}`.replace(/index\.html$/, '');

for (const l of ['sr', 'en']) {
  const t = ui[l];
  const o = l === 'sr' ? 'en' : 'sr';
  const root = l === 'en' ? '../' : '';
  pages.forEach((p, i) => {
    const m = p[l];
    const home = p.id === 'home';
    const next = pages[i + 1];
    const title = m.title ?? `${m.nav} | NATSHIELD`;
    const body = read(`src/${l}/${m.file}.html`)
      .replace(/\{\{href:(\w+)\}\}/g, (_, id) => `${pages.find((x) => x.id === id)[l].file}.html`)
      .replace('{{cells}}', `${root}assets/cells.svg?v=${hash(field)}`)
      .replace('{{approach}}', () => approachFigure(l))
      .replace('{{envelope}}', () => envelopeFigure(l))
      .replace('{{email}}', site.email ? `<div><dt>${t.email}</dt><dd><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></dd></div>` : '')
      .trim();
    if (body.includes('{{')) throw new Error(`Nepoznata oznaka u src/${l}/${m.file}.html`);
    const nav = pages.map((x) =>
      `        <li><a href="${x[l].file}.html"${x === p ? ' aria-current="page"' : ''}>${esc(x[l].nav)}</a></li>`).join('\n');
    const alternates = site.url ? `
  <link rel="canonical" href="${absolute(p, l)}">
  <link rel="alternate" hreflang="sr-Latn" href="${absolute(p, 'sr')}">
  <link rel="alternate" hreflang="en" href="${absolute(p, 'en')}">` : '';

    out(path(p, l), `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(m.desc)}">
  <meta name="theme-color" content="#2f1a57">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="NATSHIELD">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(m.desc)}">${alternates}
  <link rel="preload" href="${root}assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${root}assets/fonts/stix-two-text.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}assets/site.css?v=${hash(minCss)}">
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <script src="${root}assets/site.js?v=${hash(js)}" defer></script>
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="side">
    <div class="rail">
    <a class="wordmark" href="index.html" aria-label="${t.homeLabel}">NATSHIELD</a>
    <a class="language" href="${l === 'sr' ? 'en/' : '../'}${p[o].file}.html" lang="${t.otherLang}" hreflang="${t.otherLang}">${t.other}</a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav">${t.menu}</button>
    <nav id="nav" aria-label="${t.nav}">
      <ul>
${nav}
      </ul>
    </nav>
    </div>
  </header>
  <main id="main" tabindex="-1"${home ? ' class="home"' : ''}>
${body}
${next && !home ? `<p class="next"><a href="${next[l].file}.html"><span>${t.next}</span> <b>${esc(next[l].nav)}</b></a></p>` : ''}
  </main>
  <footer>
    <p>${t.fund}</p>
    <p><a href="https://www.pharmacy.bg.ac.rs">${t.faculty}</a></p>
  </footer>
</body>
</html>
`);
  });
}

if (site.url) out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.flatMap((p) => ['sr', 'en'].map((l) => `  <url><loc>${absolute(p, l)}</loc></url>`)).join('\n')}
</urlset>
`);
console.log(`Gotovo: ${pages.length * 2} stranica u dist/`);
