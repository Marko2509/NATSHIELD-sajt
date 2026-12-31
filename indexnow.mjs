// Javlja pretraživačima (Bing i drugi) koje su se stranice promenile. Pokreće ga GitHub Actions:
//   node indexnow.mjs uporedi   pre objave: poredi dist/ sa sajtom i pamti izmenjene adrese
//   node indexnow.mjs posalji   posle objave: šalje te adrese
import { readFileSync, writeFileSync } from 'node:fs';
import { site } from './src/site.mjs';

const LIST = 'indexnow-adrese.json';
const fresh = (url) => fetch(`${url}?t=${Date.now()}`, { signal: AbortSignal.timeout(10000) });
// Oznake verzija CSS-a i slika menjaju se na svim stranicama, pa se ne računaju kao izmena sadržaja.
const content = (html) => html.replace(/\?v=[0-9a-f]+/g, '').replace(/\r\n/g, '\n').trim();
const keyUrl = `${site.url}/${site.indexNowKey}.txt`;

if (process.argv[2] === 'uporedi') {
  const urls = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const first = !(await fresh(keyUrl)).ok;
  const changed = await Promise.all(urls.map(async (url) => {
    if (first) return true;
    const file = url.slice(site.url.length + 1).replace(/(^|\/)$/, '$1index.html');
    const live = await fresh(url);
    return !live.ok || content(await live.text()) !== content(readFileSync(`dist/${file}`, 'utf8'));
  }));
  const list = urls.filter((_, i) => changed[i]);
  writeFileSync(LIST, JSON.stringify(list));
  console.log(`Izmenjeno stranica: ${list.length}`, list);
} else {
  const urlList = JSON.parse(readFileSync(LIST, 'utf8'));
  if (urlList.length) {
    for (let i = 0; i < 12 && !(await fresh(keyUrl)).ok; i++) await new Promise((r) => setTimeout(r, 5000));
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(site.url).host, key: site.indexNowKey, keyLocation: keyUrl, urlList }),
      signal: AbortSignal.timeout(20000),
    });
    console.log(`IndexNow: ${res.status} za ${urlList.length} stranica`, await res.text());
    if (!res.ok) process.exit(1);
  }
}
