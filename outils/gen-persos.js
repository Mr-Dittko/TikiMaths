/* Génère les silhouettes de personnages (SVG provisoires) : 4 personnages × 4 stades d'évolution + la galerie.
   Usage : node outils/gen-persos.js   → assets/personnages/*.svg + galerie.html
   Ce sont des BROUILLONS destinés à guider l'illustration finale (autre outil / illustrateur) : formes simples, couleurs plates. */
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', 'assets', 'personnages');
fs.mkdirSync(OUT, { recursive: true });

const PERSOS = [
  { id: 'a', nom: 'Voyageuse aux cheveux longs', skin: '#c68642', hair: '#1a1a1a', style: 'long', fem: true },
  { id: 'b', nom: 'Voyageur au chignon', skin: '#a9672f', hair: '#2b1b12', style: 'bun', fem: false },
  { id: 'c', nom: 'Voyageuse aux boucles', skin: '#e0ac69', hair: '#3b2314', style: 'curly', fem: true },
  { id: 'd', nom: 'Voyageur à la barbe', skin: '#8d5524', hair: '#111111', style: 'beard', fem: false }
];
const STADES = [
  { n: 1, nom: 'Apprenti', pareo: '#14b8a6' },
  { n: 2, nom: 'Navigateur', pareo: '#f97316' },
  { n: 3, nom: 'Héros', pareo: '#b91c1c' },
  { n: 4, nom: 'Demi-dieu', pareo: '#facc15' }
];

function perso(p, st) {
  const s = st.n, o = [];
  const defs = `<defs>
    <radialGradient id="aura" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fde68a" stop-opacity=".95"/><stop offset=".6" stop-color="#facc15" stop-opacity=".35"/><stop offset="1" stop-color="#facc15" stop-opacity="0"/></radialGradient>
    <linearGradient id="cape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s === 4 ? '#0ea5e9' : '#7f1d1d'}"/><stop offset="1" stop-color="${s === 4 ? '#6d28d9' : '#450a0a'}"/></linearGradient>
  </defs>`;
  if (s === 4) o.push('<circle cx="100" cy="150" r="125" fill="url(#aura)"/>');
  // cape (derrière le corps)
  if (s >= 3) o.push(`<path d="M72 112 C40 170 ${s === 4 ? 30 : 55} 250 ${s === 4 ? 40 : 66} 262 L134 262 C${s === 4 ? 170 : 145} 250 160 170 128 112 Z" fill="url(#cape)"/>`);
  // cheveux longs (derrière)
  if (p.style === 'long') o.push(`<path d="M72 60 C58 100 62 140 70 160 L130 160 C138 140 142 100 128 60 Z" fill="${p.hair}"/>`);
  // jambes + pieds
  o.push(`<rect x="82" y="215" width="14" height="60" rx="7" fill="${p.skin}"/><rect x="104" y="215" width="14" height="60" rx="7" fill="${p.skin}"/>`,
    `<ellipse cx="86" cy="280" rx="12" ry="6" fill="${p.skin}"/><ellipse cx="114" cy="280" rx="12" ry="6" fill="${p.skin}"/>`);
  // bras (derrière le pareo)
  o.push(`<rect x="60" y="112" width="13" height="62" rx="6.5" fill="${p.skin}"/><rect x="127" y="112" width="13" height="62" rx="6.5" fill="${p.skin}"/>`,
    `<circle cx="66" cy="178" r="7.5" fill="${p.skin}"/><circle cx="134" cy="178" r="7.5" fill="${p.skin}"/>`);
  // torse
  o.push(`<path d="M72 108 Q100 100 128 108 L124 172 L76 172 Z" fill="${p.skin}"/>`);
  if (p.fem) o.push(`<path d="M74 118 Q100 112 126 118 L124 140 Q100 146 76 140 Z" fill="${st.pareo}"/>`);
  // pareo (jupe), motif à partir du stade 2
  o.push(`<path d="M74 166 L126 166 L134 232 Q100 244 66 232 Z" fill="${st.pareo}"/>`);
  if (s >= 2) o.push(`<path d="M72 190 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linejoin="round"/>`);
  o.push(`<rect x="74" y="162" width="52" height="8" rx="4" fill="${s === 4 ? '#fff' : '#78350f'}"/>`);
  // tatouages géométriques (stade 3+) : bandes et triangles sur les bras et la poitrine
  if (s >= 3) {
    const tat = '#1c1917';
    o.push(`<g fill="none" stroke="${tat}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity=".85">
      <path d="M60 126 l6.5 8 l6.5 -8 M60 142 l6.5 8 l6.5 -8 M60 158 l6.5 8 l6.5 -8"/>
      <path d="M127 126 l6.5 8 l6.5 -8 M127 142 l6.5 8 l6.5 -8 M127 158 l6.5 8 l6.5 -8"/>
      ${p.fem ? '' : '<path d="M80 124 l10 12 l10 -12 l10 12 l10 -12 M82 142 l9 10 l9 -10 l9 10 l9 -10"/>'}</g>`);
  }
  // collier de coquillages (stade 2+)
  if (s >= 2) { let c = ''; for (let i = 0; i < 7; i++) { const x = 82 + i * 6, y = 104 + Math.round(8 * Math.sin((i / 6) * Math.PI)); c += `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="4.2" fill="#fff7ed" stroke="#d6bfa0" stroke-width="1"/>`; } o.push(c); }
  // cou + tête
  o.push(`<rect x="91" y="86" width="18" height="24" rx="8" fill="${p.skin}"/>`, `<circle cx="100" cy="68" r="27" fill="${p.skin}"/>`, `<circle cx="73" cy="70" r="5" fill="${p.skin}"/><circle cx="127" cy="70" r="5" fill="${p.skin}"/>`);
  // cheveux (devant)
  if (p.style === 'long') o.push(`<path d="M73 70 C70 36 130 36 127 70 C118 56 108 48 100 48 C92 48 82 56 73 70 Z" fill="${p.hair}"/>`);
  if (p.style === 'bun') o.push(`<circle cx="100" cy="30" r="12" fill="${p.hair}"/><path d="M73 66 C70 38 130 38 127 66 C118 54 108 50 100 50 C92 50 82 54 73 66 Z" fill="${p.hair}"/>`);
  if (p.style === 'curly') o.push([[78, 50], [90, 42], [104, 41], [117, 47], [124, 58], [74, 62], [127, 68], [72, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${p.hair}"/>`).join(''));
  if (p.style === 'beard') o.push(`<path d="M73 64 C72 40 128 40 127 64 C118 54 108 52 100 52 C92 52 82 54 73 64 Z" fill="${p.hair}"/><path d="M76 76 C80 104 120 104 124 76 C116 88 84 88 76 76 Z" fill="${p.hair}"/>`);
  // visage
  const eye = s === 4 ? '#38bdf8' : '#1c1917';
  o.push(`<circle cx="90" cy="68" r="3.2" fill="${eye}"/><circle cx="110" cy="68" r="3.2" fill="${eye}"/>`, `<path d="M85 60 q5 -3 10 0 M105 60 q5 -3 10 0" stroke="${p.hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`, `<path d="M92 80 q8 6 16 0" stroke="#7c2d12" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  if (s === 4) o.push('<circle cx="90" cy="68" r="6" fill="#38bdf8" opacity=".25"/><circle cx="110" cy="68" r="6" fill="#38bdf8" opacity=".25"/>');
  // fleur de tiaré (stade 2+, personnages féminins) ou bandeau (masculins)
  if (s >= 2) {
    if (p.fem) o.push(`<g transform="translate(78 52)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6" rx="3.6" ry="6.5" transform="rotate(${a})" fill="#fff"/>`).join('')}<circle r="2.6" fill="#facc15"/></g>`);
    else o.push(`<path d="M74 54 Q100 44 126 54" stroke="#f97316" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  }
  // plumes : petite couronne (stade 3), grande couronne (stade 4)
  if (s >= 3) {
    const n = s === 3 ? 5 : 9, L = s === 3 ? 22 : 38, cols = ['#dc2626', '#facc15', '#06b6d4'];
    let f = '';
    for (let i = 0; i < n; i++) { const a = -70 + (140 / (n - 1)) * i, c = cols[i % 3]; f += `<ellipse cx="100" cy="${52 - L / 2}" rx="${s === 3 ? 4.5 : 5.5}" ry="${L / 2}" transform="rotate(${a} 100 52)" fill="${c}" stroke="#7c2d12" stroke-width=".8"/>`; }
    o.push(f, '<path d="M78 56 Q100 46 122 56 L122 62 Q100 52 78 62 Z" fill="#92400e"/>');
  }
  // accessoire : pagaie (stade 2), bâton (stades 3-4) dans la main droite
  if (s === 2) o.push(`<rect x="138" y="96" width="5" height="96" rx="2.5" fill="#92400e"/><path d="M130 76 Q140 60 150 76 L146 100 L134 100 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>`);
  if (s >= 3) o.push(`<rect x="137" y="${s === 4 ? 66 : 90}" width="5" height="${s === 4 ? 128 : 104}" rx="2.5" fill="#78350f"/>`, s === 4 ? `<circle cx="139.5" cy="60" r="9" fill="#38bdf8" stroke="#fff" stroke-width="2"/><path d="M139.5 48 l1.8 5.5 l5.7 0 l-4.6 3.4 l1.8 5.4 l-4.7 -3.4 l-4.7 3.4 l1.8 -5.4 l-4.6 -3.4 l5.7 0 Z" fill="#fff" opacity=".9" transform="translate(0 4) scale(.6) translate(93 28)"/>` : `<path d="M139.5 76 l-8 18 l16 0 Z" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>`);
  // étoiles (stade 4)
  if (s === 4) o.push([[28, 40, 6], [172, 52, 5], [20, 140, 4], [180, 150, 6], [36, 220, 4], [168, 230, 5]].map(([x, y, r]) => `<path d="M${x} ${y - r} l${r * .3} ${r * .7} l${r * .7} ${r * .3} l-${r * .7} ${r * .3} l-${r * .3} ${r * .7} l-${r * .3} -${r * .7} l-${r * .7} -${r * .3} l${r * .7} -${r * .3} Z" fill="#fff" opacity=".9"/>`).join(''));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" role="img" aria-labelledby="t">
  <title id="t">${p.nom} — stade ${s} : ${st.nom}</title>
  <!-- BROUILLON : à remplacer par l'illustration finale -->
  ${defs}
  ${o.join('\n  ')}
</svg>`;
}

const cards = [];
for (const p of PERSOS) for (const st of STADES) {
  const file = `perso-${p.id}-${st.n}.svg`;
  fs.writeFileSync(path.join(OUT, file), perso(p, st));
}
const rows = PERSOS.map(p => `<h2>${p.nom} <small>(perso-${p.id})</small></h2><div class="row">${STADES.map(st => `<figure><img src="perso-${p.id}-${st.n}.svg" alt="${p.nom}, stade ${st.n} : ${st.nom}"><figcaption>${st.n}. ${st.nom}</figcaption></figure>`).join('')}</div>`).join('\n');
const tiki = ['happy', 'think', 'point', 'celebrate', 'sad'].map(m => `<figure><img src="../../img/tiki/tiki_${m}.webp" alt="Tiki, humeur ${m}"><figcaption>${m}</figcaption></figure>`).join('');
fs.writeFileSync(path.join(OUT, 'galerie.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Galerie des personnages (brouillons)</title>
<style>body{font:16px/1.4 system-ui,sans-serif;margin:0;padding:12px;background:#0f172a;color:#f1f5f9}h1{font-size:22px}h2{font-size:18px;margin:20px 0 6px}small{color:#94a3b8;font-weight:400}.row{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}@media(min-width:700px){.row{grid-template-columns:repeat(4,1fr)}}figure{margin:0;background:#1e293b;border-radius:12px;padding:8px;text-align:center}img{width:100%;height:auto;display:block}figcaption{margin-top:4px;color:#cbd5e1}</style></head>
<body><h1>Personnages : brouillons SVG</h1><p>4 personnages × 4 stades d'évolution (formes simples, à remplacer par les illustrations finales). Page de travail, hors de l'application.</p>
${rows}
<h2>Tiki, le guide <small>(images reprises de ManaLab)</small></h2><div class="row">${tiki}</div></body></html>
`);
console.log('OK :', PERSOS.length * STADES.length, 'SVG + galerie.html');
