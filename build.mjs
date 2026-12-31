// Sastavlja statički sajt iz src/ u dist/. Bez zavisnosti: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site, pages, ui } from './src/site.mjs';
import { cellField, approachFigure, envelopeFigure } from './src/figures.mjs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const out = (p, s) => writeFileSync(new URL(`dist/${p}`, import.meta.url), s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

for (const d of ['dist/en', 'dist/assets/fonts', 'dist/assets/logos', 'dist/assets/flags']) mkdirSync(new URL(d, import.meta.url), { recursive: true });

const css = read('src/assets/site.css');
const js = read('src/assets/site.js');
const field = cellField();
const minCss = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/;}/g, '}').trim();
out('assets/site.css', minCss);
out('assets/site.js', js);
out('assets/cells.svg', field);
copyFileSync(new URL('src/assets/favicon.svg', import.meta.url), new URL('dist/assets/favicon.svg', import.meta.url));
copyFileSync(new URL('src/.htaccess', import.meta.url), new URL('dist/.htaccess', import.meta.url));
for (const dir of ['fonts', 'logos', 'flags'])
  for (const f of readdirSync(new URL(`src/assets/${dir}`, import.meta.url)))
    copyFileSync(new URL(`src/assets/${dir}/${f}`, import.meta.url), new URL(`dist/assets/${dir}/${f}`, import.meta.url));

// Zastavice za promenu jezika na manjim ekranima; naziv jezika ostaje u tekstu veze.
const flags = {
  sr: (root) => `<img src="${root}assets/flags/rs.webp" width="144" height="96" alt="" loading="lazy">`,
  en: () => '<svg viewBox="7.5 0 45 30" aria-hidden="true" focusable="false"><clipPath id="uk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30m0-30L0 30"/><path stroke="#c8102e" stroke-width="4" clip-path="url(#uk)" d="m0 0 60 30m0-30L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/></svg>',
};

// Logotipi: širina i visina su stvarne dimenzije fajla, prikazana veličina je u site.css.
const logos = {
  fund: { url: 'https://fondzanauku.gov.rs/', alt: { sr: 'Fond za nauku Republike Srbije', en: 'Science Fund of the Republic of Serbia' },
          sr: ['fond-za-nauku-sr.webp', 714, 176], en: ['fond-za-nauku-en.webp', 750, 176] },
  faculty: { url: 'https://www.pharmacy.bg.ac.rs', alt: { sr: 'Farmaceutski fakultet Univerziteta u Beogradu', en: 'Faculty of Pharmacy, University of Belgrade' },
             sr: ['farmaceutski-fakultet.webp', 296, 66], en: ['farmaceutski-fakultet.webp', 296, 66] },
  pasteur: { url: 'https://www.pasteur.fr', alt: { sr: 'Institut Pasteur', en: 'Institut Pasteur' },
             sr: ['institut-pasteur.svg', 261, 103], en: ['institut-pasteur.svg', 261, 103] },
};
const logo = (id, l, root) => {
  const { url, alt, [l]: [file, w, h] } = logos[id];
  return `<a class="logo logo-${id}" href="${url}"><img src="${root}assets/logos/${file}" width="${w}" height="${h}" alt="${alt[l]}" loading="lazy"></a>`;
};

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
      .replace(/\{\{logo:(\w+)\}\}/g, (_, id) => logo(id, l, root))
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
    <a class="language" href="${l === 'sr' ? 'en/' : '../'}${p[o].file}.html" lang="${t.otherLang}" hreflang="${t.otherLang}">${flags[o](root)}<span>${t.other}</span></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}"><svg viewBox="0 0 24 18" aria-hidden="true" focusable="false"><path d="M1 2h22M1 9h22M1 16h22"/></svg></button>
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
${p.id === 'partners' ? '' : `    <ul class="logos">
${Object.keys(logos).map((id) => `      <li>${logo(id, l, root)}</li>`).join('\n')}
    </ul>
`}  </footer>
</body>
</html>
`);
  });
}

if (site.indexNowKey) out(`${site.indexNowKey}.txt`, site.indexNowKey);
if (site.url) out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
if (site.url) out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.flatMap((p) => ['sr', 'en'].map((l) => `  <url><loc>${absolute(p, l)}</loc></url>`)).join('\n')}
</urlset>
`);
console.log(`Gotovo: ${pages.length * 2} stranica u dist/`);
