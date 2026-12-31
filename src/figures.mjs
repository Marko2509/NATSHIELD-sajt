// Šematske ilustracije. Boje prate bojenje po Gramu: safranin = Gram-negativne bakterije, kristal-violet = probiotici.
const r1 = (n) => Math.round(n * 10) / 10;
const rng = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* Početna: polje ćelija. Probiotici čine luk između teksta i patogena. */
export function cellField() {
  const R = rng(41);
  const W = 1000, H = 1000, cx = 1010, cy = 300;
  const taken = [];
  const free = (pts, r) => pts.every(([x, y]) => taken.every(([a, b, q]) => Math.hypot(x - a, y - b) > r + q));
  const take = (pts, r) => pts.forEach(([x, y]) => taken.push([x, y, r]));
  const rod = (x, y, a, len) => {
    const dx = (Math.cos(a) * len) / 2, dy = (Math.sin(a) * len) / 2;
    return { d: `M${r1(x - dx)} ${r1(y - dy)}L${r1(x + dx)} ${r1(y + dy)}`, pts: [-1, -0.5, 0, 0.5, 1].map((k) => [x + dx * k, y + dy * k]) };
  };
  const inside = (x, y, m) => x > -m && x < W + m && y > -m && y < H + m;

  let yeast = '';
  for (let i = 0; i < 900; i++) {
    const a = Math.PI * (0.42 + R() * 0.82), rad = 520 + R() * 165;
    const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
    const rx = 40 + R() * 9, ry = rx * (0.8 + R() * 0.08), rot = R() * 180;
    if (!inside(x, y, 20) || !free([[x, y]], rx + 24)) continue;
    take([[x, y]], rx);
    const bud = R() < 0.45;
    yeast += `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)})">` +
      (bud ? `<ellipse cx="${r1(rx + 11)}" rx="16" ry="14" class="y"/>` : '') +
      `<ellipse rx="${r1(rx)}" ry="${r1(ry)}" class="y"/><ellipse cx="${r1(-rx * 0.2)}" cy="${r1(ry * 0.1)}" rx="${r1(rx * 0.42)}" ry="${r1(ry * 0.4)}" class="v"/></g>`;
    if (bud) { const q = (rot * Math.PI) / 180; take([[x + Math.cos(q) * (rx + 11), y + Math.sin(q) * (rx + 11)]], 16); }
  }

  let lacto = '';
  for (let i = 0; i < 5000; i++) {
    const a = Math.PI * (0.4 + R() * 0.86), rad = 470 + R() * 270;
    let x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad, dir = a + Math.PI / 2 + (R() - 0.5) * 0.7;
    const n = 1 + Math.floor(R() * 3.4), chain = [];
    for (let k = 0; k < n; k++) {
      const len = 34 + R() * 14, c = rod(x, y, dir, len);
      chain.push(c);
      const turn = (R() - 0.5) * 0.35, step = len / 2 + 34;
      x += Math.cos(dir) * step; y += Math.sin(dir) * step; dir += turn;
    }
    const pts = chain.flatMap((c) => c.pts);
    if (!inside(...chain[0].pts[2], 20) || !free(pts, 12)) continue;
    take(pts, 8);
    lacto += chain.map((c) => c.d).join('');
  }

  const pink = ['', '', ''];
  for (let i = 0; i < 9000; i++) {
    const a = Math.PI * (0.3 + R() * 1.2), rad = Math.sqrt(R()) * 520;
    if (rad > 300 && R() < (rad - 300) / 235) continue;
    const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
    const c = rod(x, y, R() * Math.PI, 14 + R() * 16);
    if (!inside(x, y, 16) || !free(c.pts, 12.5)) continue;
    take(c.pts, 9);
    pink[Math.floor(R() * 3)] += c.d;
  }
  const tones = [['#b3214b', '#d2527a'], ['#c43560', '#e07b9a'], ['#a81c45', '#c63f69']];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><style>path{fill:none;stroke-linecap:round}.y{fill:#4a2b86;stroke:#2f1a57;stroke-width:3}.v{fill:#7a5cb3}</style>` +
    pink.map((d, i) => `<path d="${d}" stroke="${tones[i][0]}" stroke-width="17"/><path d="${d}" stroke="${tones[i][1]}" stroke-width="10"/>`).join('') +
    `<path d="${lacto}" stroke="#2f1a57" stroke-width="15"/><path d="${lacto}" stroke="#5a3a9a" stroke-width="8.5"/>${yeast}</svg>\n`;
}

/* O projektu: poređenje konvencionalnog i antivirulentnog pristupa. */
export function approachFigure(l) {
  const cells = [[52, 58, -18], [150, 44, 24], [246, 66, -36], [78, 142, 30], [176, 134, -12], [262, 156, 16]];
  const cell = ([x, y, a], kind) => {
    const hairs = [-14, -5, 4, 13].map((k) => `M${k} -10v-9M${k} 10v9`).join('');
    return `<g transform="translate(${x} ${y}) rotate(${a})">` +
      (kind === 'dead' ? '' : `<path class="${kind === 'bare' ? 'lost' : 'part'}" d="${hairs}M-23 0q-7 -9 -13 0t-13 0"/>`) +
      `<rect class="${kind === 'dead' ? 'ghost' : 'body'}" x="-23" y="-10" width="46" height="20" rx="10"/></g>`;
  };
  const panel = (kind) => `<svg viewBox="0 0 310 200" aria-hidden="true" focusable="false">${cells.map((c, i) => cell(c, kind === 'dead' && i === 4 ? 'live' : kind)).join('')}</svg>`;
  const T = l === 'sr' ? {
    cap: '<strong>Slika 1.</strong> Pojednostavljeni prikaz razlike između dva pristupa. Prikazan je princip, a ne rezultat projekta.',
    items: [
      ['Bez intervencije', 'Bakterije imaju faktore virulencije: flagele, pile, sekrecione sisteme.'],
      ['Konvencionalni antibiotik', 'Deluje na rast ili preživljavanje. Rezistentna ćelija opstaje.'],
      ['Antivirulentni pristup', 'Ćelije opstaju, a cilj je da se umanji njihova sposobnost da izazovu infekciju.']] } : {
    cap: '<strong>Figure 1.</strong> Simplified comparison of the two approaches. It illustrates the principle, not a project result.',
    items: [
      ['No intervention', 'Bacteria carry virulence factors: flagella, pili, secretion systems.'],
      ['Conventional antibiotic', 'Acts on growth or survival. A resistant cell persists.'],
      ['Anti-virulence approach', 'Cells persist; the aim is to reduce their ability to cause infection.']] };
  return `<figure class="approach">
  <ul>
${['live', 'dead', 'bare'].map((k, i) => `    <li>${panel(k)}<h3>${T.items[i][0]}</h3><p>${T.items[i][1]}</p></li>`).join('\n')}
  </ul>
  <figcaption>${T.cap}</figcaption>
</figure>`;
}

/* Istraživanje: presek omotača Gram-negativne bakterije. */
export function envelopeFigure(l) {
  const sr = l === 'sr';
  const F = sr ? [
    ['Biofilm', 'Zajednica bakterija u vanćelijskom matriksu, pričvršćena za površinu.'],
    ['Pokretljivost', 'Flagelum, usidren u omotaču ćelije, pokreće bakteriju kroz tečnu sredinu.'],
    ['Pili i adhezija', 'Proteinski filamenti na površini ćelije koji učestvuju u vezivanju za podlogu i ćelije domaćina.'],
    ['Piocijanin', 'Plavo-zeleni, redoks-aktivni pigment bakterije <i lang="la">Pseudomonas aeruginosa</i>.'],
    ['Bakterijska komunikacija', 'Signalni molekuli kojima bakterije usklađuju ponašanje sa gustinom populacije (<i lang="en">quorum sensing</i>).'],
    ['Sekrecioni sistem tipa I', 'Prenosi proteine iz citoplazme u spoljašnju sredinu u jednom koraku.'],
    ['Sekrecioni sistem tipa II', 'Prenosi savijene proteine iz periplazme kroz spoljašnju membranu.'],
    ['Sekrecioni sistem tipa VI', 'Kontraktilni aparat koji efektorske proteine ubacuje u susedne ćelije.'],
  ] : [
    ['Biofilm', 'A surface-attached bacterial community embedded in an extracellular matrix.'],
    ['Motility', 'The flagellum, anchored in the cell envelope, propels the bacterium through liquid.'],
    ['Pili and adhesion', 'Protein filaments on the cell surface that take part in attachment to surfaces and host cells.'],
    ['Pyocyanin', 'A blue-green, redox-active pigment of <i lang="la">Pseudomonas aeruginosa</i>.'],
    ['Bacterial communication', 'Signalling molecules that let bacteria coordinate behaviour with population density (quorum sensing).'],
    ['Type I secretion system', 'Exports proteins from the cytoplasm to the exterior in a single step.'],
    ['Type II secretion system', 'Transports folded proteins from the periplasm across the outer membrane.'],
    ['Type VI secretion system', 'A contractile apparatus that delivers effector proteins into neighbouring cells.'],
  ];
  const L = sr
    ? ['Vanćelijska sredina', 'Spoljašnja membrana', 'Periplazma', 'Unutrašnja membrana', 'Citoplazma']
    : ['Extracellular space', 'Outer membrane', 'Periplasm', 'Inner membrane', 'Cytoplasm'];
  const title = sr ? 'Presek omotača Gram-negativne bakterije sa faktorima virulencije' : 'Cross-section of a Gram-negative cell envelope with virulence factors';
  const desc = sr
    ? 'Od vrha ka dnu: vanćelijska sredina, spoljašnja membrana, periplazma, unutrašnja membrana i citoplazma. Slova od A do H označavaju faktore opisane u listi uz sliku.'
    : 'From top to bottom: extracellular space, outer membrane, periplasm, inner membrane and cytoplasm. Letters A to H mark the factors described in the accompanying list.';
  const caption = sr
    ? '<strong>Slika 1.</strong> Šematski presek omotača Gram-negativne bakterije sa faktorima virulencije koji su predmet istraživanja. Nije u razmeri. Pojedinačna vrsta ne mora imati sve prikazane strukture.'
    : '<strong>Figure 1.</strong> Schematic cross-section of a Gram-negative cell envelope showing the virulence factors under study. Not to scale. A single species need not carry every structure shown.';
  const biofilm = [[58, 92, 15], [112, 78, -20], [160, 104, 35], [72, 142, -30], [126, 138, 10], [60, 190, 20], [116, 192, -14], [168, 164, -40]]
    .map(([x, y, a]) => `<rect class="m" x="-21" y="-9" width="42" height="18" rx="9" transform="translate(${x} ${y}) rotate(${a})"/>`).join('');
  const dots = [[222, 74], [236, 112], [250, 88], [262, 132], [274, 104], [246, 152], [228, 176], [270, 168]]
    .map(([x, y]) => `<circle class="m" cx="${x}" cy="${y}" r="5"/>`).join('');
  const sheath = Array.from({ length: 9 }, (_, i) => `M555 ${498 + i * 12}h30`).join('');
  const keyed = [[36, 64], [686, 60], [540, 62], [434, 66], [252, 48], [326, 256], [428, 244], [618, 560]];
  const letter = (i) => 'ABCDEFGH'[i];
  const key = (i) => `<circle class="kc" cx="${keyed[i][0]}" cy="${keyed[i][1]}" r="15"/><text class="kt" x="${keyed[i][0]}" y="${keyed[i][1]}" dy=".36em">${letter(i)}</text>`;
  const parts = [
    `<path class="matrix" d="M26 118C22 72 76 46 122 50s88 20 84 72 4 92-34 98-122 8-140-24-6-52-6-78z"/>${biofilm}`,
    `<path class="fo" d="M660 300V262C660 236 688 236 684 206S636 176 642 142 694 116 688 78"/><path class="fi" d="M660 300V262C660 236 688 236 684 206S636 176 642 142 694 116 688 78"/><rect class="m" x="655" y="300" width="10" height="150"/><rect class="m" x="640" y="305" width="40" height="12" rx="4"/><rect class="m" x="643" y="348" width="34" height="12" rx="4"/><rect class="m" x="638" y="444" width="44" height="16" rx="5"/><rect class="m" x="630" y="476" width="60" height="18" rx="6"/>`,
    `<path class="m" d="M462 290h36v66q0 22-10 26h-16q-10-4-10-26z"/><path class="po" d="M480 452V270C480 190 498 130 508 62"/><path class="pi" d="M480 452V270C480 190 498 130 508 62"/><path class="seg" d="M480 452V270C480 190 498 130 508 62"/><ellipse class="m" cx="480" cy="458" rx="25" ry="17"/><ellipse class="m" cx="480" cy="490" rx="28" ry="11"/>`,
    `<path class="chem" d="M325 104l19 11v22l-19 11-19-11v-22zM344 115l19-11 19 11v22l-19 11-19-11M382 115l19-11 19 11v22l-19 11-19-11M401 104V82M363 148v20M340 117.500v17M325 143.500l-15-8.700M310 117.200l15-8.700M364.500 108.500l14 8M416 117.500v17M400.500 143.500l-14-8M397 103V83"/><circle class="gap" cx="363" cy="104" r="9"/><circle class="gap" cx="363" cy="148" r="9"/><circle class="gap" cx="401" cy="78" r="9"/><text class="ct" x="363" y="109">N</text><text class="ct" x="363" y="153">N</text><text class="ct" x="399" y="82">O</text><text class="ct" x="363" y="183">CH₃</text>`,
    dots,
    `<ellipse class="m" cx="272" cy="408" rx="10" ry="27"/><ellipse class="m" cx="308" cy="408" rx="10" ry="27"/><rect class="m" x="274" y="290" width="32" height="104" rx="9"/><rect class="lumen" x="284" y="288" width="12" height="104"/><ellipse class="m" cx="277" cy="456" rx="13" ry="23"/><ellipse class="m" cx="303" cy="456" rx="13" ry="23"/><circle class="m" cx="276" cy="488" r="12"/><circle class="m" cx="304" cy="488" r="12"/><path class="chain" d="M290 372V276q0-14 10-18t2-15-12-14 6-16"/>`,
    `<path class="m" d="M356 290h58v70q0 24-14 28h-30q-14-4-14-28z"/><rect class="lumen" x="374" y="288" width="22" height="88"/><rect class="m" x="352" y="434" width="66" height="38" rx="12"/><circle class="m" cx="385" cy="430" r="8.500"/><circle class="m" cx="385" cy="416" r="8.500"/><circle class="m" cx="385" cy="402" r="8.500"/><ellipse class="m" cx="385" cy="490" rx="31" ry="12"/><path class="prot" d="M378 250c8-9 22-4 21 6s6 14-3 20-24 4-24-6 0-13 6-20zM430 392c8-9 22-4 21 6s6 14-3 20-24 4-24-6 0-13 6-20z"/>`,
    `<path class="m" d="M561 296h18l13 170h-44z"/><path class="m" d="M570 428l11 46h-22z"/><rect class="m" x="540" y="472" width="60" height="16" rx="5"/><rect class="m" x="554" y="488" width="32" height="118"/><path class="stripe" d="${sheath}"/><rect class="lumen" x="565" y="488" width="10" height="118"/>`,
  ];
  return `<figure class="envelope" data-envelope>
  <svg viewBox="0 0 720 620" role="img" aria-labelledby="env-t env-d">
    <title id="env-t">${title}</title>
    <desc id="env-d">${desc}</desc>
    <defs>
      <pattern id="im" width="11" height="30" y="440" patternUnits="userSpaceOnUse"><path class="tail" d="M4 8v7M7 8v7M4 22v-7M7 22v-7"/><circle class="head" cx="5.500" cy="4.800" r="4.300"/><circle class="head" cx="5.500" cy="25.200" r="4.300"/></pattern>
      <pattern id="om" width="11" height="30" y="300" patternUnits="userSpaceOnUse"><path class="tail" d="M4 8v7M7 8v7M4 22v-7M7 22v-7"/><circle class="head" cx="5.500" cy="4.800" r="4.300"/><circle class="head" cx="5.500" cy="25.200" r="4.300"/></pattern>
      <pattern id="lps" width="22" height="20" y="280" patternUnits="userSpaceOnUse"><path class="sugar" d="M5.500 20v-15M16.500 20v-9"/></pattern>
    </defs>
    <rect class="peri" y="315" width="720" height="140"/><rect class="cyto" y="455" width="720" height="165"/>
    <rect fill="url(#lps)" y="280" width="720" height="20"/><rect fill="url(#om)" y="300" width="720" height="30"/>
    <path class="pg" d="M0 351h720M0 359h720"/><rect fill="url(#im)" y="440" width="720" height="30"/>
    <g class="layers"><text x="14" y="28">${L[0]}</text><text x="14" y="272">${L[1]}</text><text x="14" y="408">${L[2]}</text><text x="14" y="500">${L[3]}</text><text x="14" y="598">${L[4]}</text></g>
${parts.map((p, i) => `    <g class="f" data-f="${letter(i)}">${p}${key(i)}</g>`).join('\n')}
  </svg>
  <ol class="factors">
${F.map(([n, d], i) => `    <li data-f="${letter(i)}"><span class="key" aria-hidden="true">${letter(i)}</span><h3>${n}</h3><p>${d}</p></li>`).join('\n')}
  </ol>
  <figcaption>${caption}</figcaption>
</figure>`.replace(/(\d\.\d*?)0+(?=[^\d.])/g, (m, a) => a.replace(/\.$/, ''));
}
