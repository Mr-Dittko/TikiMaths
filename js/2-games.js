/* ===== 2 · DATA JEUX : générateurs de jeux pédagogiques (coloriage magique 5 × 5, tableau à débloquer). Aucun DOM. ===== */
const Games = {
  // Dessins 5 × 5 en 3 couleurs (version facile du coloriage magique). Chiffre = indice de couleur.
  DRAWINGS: [
    { id: 'tortue', name: 'La tortue de mer', icon: '🐢', grid: ['00200', '21112', '01110', '21112', '00200'],
      colors: [{ name: 'turquoise', bg: '#2bb3c0', fg: '#052e33', sym: '●' }, { name: 'vert', bg: '#5fb760', fg: '#0a2a0c', sym: '■' }, { name: 'jaune', bg: '#f6c744', fg: '#3b2b00', sym: '▲' }] },
    { id: 'pirogue', name: 'La pirogue', icon: '⛵', grid: ['00200', '02220', '22222', '11111', '01110'],
      colors: [{ name: 'turquoise', bg: '#2bb3c0', fg: '#052e33', sym: '●' }, { name: 'brun', bg: '#8b5a2b', fg: '#ffffff', sym: '■' }, { name: 'crème', bg: '#fff1cf', fg: '#4a3700', sym: '▲' }] },
    { id: 'tiare', name: 'La fleur de tiaré', icon: '🌸', grid: ['00100', '01210', '12221', '01210', '00100'],
      colors: [{ name: 'vert', bg: '#5fb760', fg: '#0a2a0c', sym: '●' }, { name: 'crème', bg: '#fff1cf', fg: '#4a3700', sym: '■' }, { name: 'jaune', bg: '#f6c744', fg: '#3b2b00', sym: '▲' }] }
  ],

  // Images à collectionner (tableaux à débloquer). Remplaçables : déposer le fichier dans assets/collection/ et changer src.
  PICTURES: [
    { id: 'lagon', title: 'Le lagon au coucher du soleil', src: 'assets/collection/lagon.svg', alt: 'Un lagon turquoise au coucher du soleil, avec un cocotier et une île au loin' },
    { id: 'tortue', title: 'La tortue de mer', src: 'assets/collection/tortue.svg', alt: 'Une tortue de mer qui nage dans l’eau claire' },
    { id: 'pirogue', title: 'La pirogue à balancier', src: 'assets/collection/pirogue.svg', alt: 'Une pirogue à balancier sur l’océan, voile gonflée par le vent' }
  ],

  _pick(a, rng = Math.random) { return a[Math.floor(rng() * a.length)]; },
  _shuffle(a, rng = Math.random) { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
  _r2(x) { return Math.round(x * 100) / 100; },

  // Astuce de calcul mental pour « p % de n » (n et le résultat sont entiers)
  tipOf(p, n) {
    const v = n * p / 100, d = k => n / k;
    switch (p) {
      case 50: return `50 % = la moitié : ${n} ÷ 2 = ${v}.`;
      case 25: return `25 % = un quart : ${n} ÷ 4 = ${v} (deux fois ÷ 2).`;
      case 75: return `75 % = 3 quarts : ${n} ÷ 4 = ${d(4)}, puis × 3 = ${v}.`;
      case 10: return `10 % : on divise par 10. ${n} ÷ 10 = ${v}.`;
      case 20: return `20 % = un cinquième : ${n} ÷ 5 = ${v}.`;
      case 30: return `30 % = 3 × 10 % : ${n} ÷ 10 = ${d(10)}, puis × 3 = ${v}.`;
      case 40: return `40 % = 2 × 20 % : ${n} ÷ 5 = ${d(5)}, puis × 2 = ${v}.`;
      case 60: return `60 % = 3 × 20 % : ${n} ÷ 5 = ${d(5)}, puis × 3 = ${v}.`;
      case 80: return `80 % = 4 × 20 % : ${n} ÷ 5 = ${d(5)}, puis × 4 = ${v}.`;
      case 5: return `5 % = la moitié de 10 % : ${n} ÷ 10 = ${d(10)}, puis ÷ 2 = ${v}.`;
      default: return `${p} % de ${n} = ${p}/100 × ${n} = ${v}.`;
    }
  },

  // Tous les calculs (distincts) dont le résultat est v. tier : 0 facile, 1 moyen, 2 difficile (hausse / baisse)
  calcsFor(v) {
    const C = CONFIG.GAMES, out = [], f = CoefKit.f, EASY = [10, 20, 25, 50];
    for (const p of C.PCTS_OF) {
      const n = v * 100 / p;
      if (Number.isInteger(n) && n >= C.N_MIN && n <= C.N_MAX && n !== v) out.push({ kind: 'of', p, n, prompt: `${p} % de ${n}`, val: v, tier: EASY.includes(p) ? 0 : 1, tip: this.tipOf(p, n), explain: `${p} % de ${n} = ${p}/100 × ${n} = ${v}.` });
    }
    for (const p of C.PCTS_EVOL) {
      const nu = v / (1 + p / 100), nd = v / (1 - p / 100);
      if (Number.isInteger(nu) && nu >= C.N_MIN && nu <= C.N_MAX) out.push({ kind: 'up', p, n: nu, prompt: `${nu} augmenté de ${p} %`, val: v, tier: 2, tip: `Calcule d’abord ${p} % de ${nu} : ${nu * p / 100}. Puis ${nu} + ${nu * p / 100} = ${v}.`, explain: `Coefficient 1 + ${p}/100 = ${f(1 + p / 100)} ; ${nu} × ${f(1 + p / 100)} = ${v}.` });
      if (Number.isInteger(nd) && nd >= C.N_MIN && nd <= C.N_MAX) out.push({ kind: 'down', p, n: nd, prompt: `${nd} diminué de ${p} %`, val: v, tier: 2, tip: `Calcule d’abord ${p} % de ${nd} : ${nd * p / 100}. Puis ${nd} − ${nd * p / 100} = ${v}.`, explain: `Coefficient 1 − ${p}/100 = ${f(1 - p / 100)} ; ${nd} × ${f(1 - p / 100)} = ${v}.` });
    }
    return out;
  },

  // Faux résultats plausibles (erreurs classiques) : jamais le bon, tous positifs et distincts
  wrongsFor(c, rng = Math.random) {
    const { kind, p, n, val: v } = c, part = n * p / 100, r = x => this._r2(x);
    let typed = kind === 'of' ? [n * (100 - p) / 100, v * 10, v / 10, n / p]
      : kind === 'up' ? [n + p, part, n - part, v * 10] : [n - p, part, n + part, v / 10];
    const near = [v + 2, v - 2, v + 5, v - 5, v + 10, v - 10, v + 1, v - 1];
    const ok = x => Number.isFinite(x) && x > 0 && r(x) !== v;
    const out = []; for (const x of [...this._shuffle(typed.filter(ok), rng).slice(0, 2), ...this._shuffle(near.filter(ok), rng), ...typed.filter(ok)]) { if (ok(x) && !out.includes(r(x))) out.push(r(x)); if (out.length === 3) break; }
    return out;
  },
  choicesFor(c, rng = Math.random) {
    const f = CoefKit.f, all = this._shuffle([c.val, ...this.wrongsFor(c, rng)], rng);
    return { choices: all.map(f), answerIndex: all.indexOf(c.val) };
  },

  // --- Coloriage magique 5 × 5 (version facile) : 25 calculs, 3 résultats voisins (un par couleur) ---
  _triples() {
    const V = [...CONFIG.GAMES.COLOR_VALUES].sort((a, b) => a - b), C = CONFIG.GAMES, out = [];
    for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) for (let k = j + 1; k < V.length; k++)
      if (V[j] - V[i] >= C.NEAR_GAP && V[k] - V[j] >= C.NEAR_GAP && V[k] / V[i] <= C.NEAR_RATIO) out.push([V[i], V[j], V[k]]);
    return out;
  },
  // Choisit, case après case (ordre de lecture), un calcul de la difficulté voulue parmi ceux de la couleur
  _assign(cells, calcs, rng) {
    const n = cells.length, used = new Set();
    return cells.map((cell, i) => {
      const target = i < n * 0.36 ? 0 : i < n * 0.72 ? 1 : 2, left = calcs[cell.color].filter(c => !used.has(c.prompt));
      const best = Math.min(...left.map(c => Math.abs(c.tier - target))), pool = left.filter(c => Math.abs(c.tier - target) === best), k = this._pick(pool, rng);
      used.add(k.prompt); return { ...cell, ...k };
    });
  },
  colorGrid(rng = Math.random, drawingId) {
    const d = drawingId ? this.DRAWINGS.find(x => x.id === drawingId) : this._pick(this.DRAWINGS, rng);
    const flat = d.grid.join('').split('').map(Number), need = [0, 1, 2].map(ci => flat.filter(x => x === ci).length), max = Math.max(...need);
    const triples = this._shuffle(this._triples(), rng).filter(t => t.every(v => this.calcsFor(v).length >= max + 1));
    const values = this._shuffle(triples[0] || [12, 15, 18], rng);
    const calcs = values.map(v => this.calcsFor(v));
    const cells = this._assign(d.grid.flatMap((row, r) => row.split('').map((ch, c) => ({ r, c, color: Number(ch) }))), calcs, rng);
    return { id: d.id, name: d.name, icon: d.icon, n: d.grid.length, colors: d.colors, values, cells };
  },

  // --- Tableau à débloquer : image découpée en pièces de puzzle irrégulières (cellules de Voronoï) ---
  _clip(poly, a, b) {   // garde la partie du polygone plus proche de a que de b
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], side = p => (p[0] - mx) * dx + (p[1] - my) * dy;
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
      if (sp <= 0) out.push(p);
      if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { const t = sp / (sp - sq); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
    }
    return out;
  },
  puzzleShape(rng = Math.random) {
    const C = CONFIG.GAMES, seeds = [];
    for (let r = 0; r < C.PUZZLE_ROWS; r++) for (let c = 0; c < C.PUZZLE_COLS; c++)
      seeds.push([(c + 0.5 + (rng() - 0.5) * 2 * C.PUZZLE_JITTER) / C.PUZZLE_COLS, (r + 0.5 + (rng() - 0.5) * 2 * C.PUZZLE_JITTER) / C.PUZZLE_ROWS]);
    return seeds.map((s, i) => {
      let poly = [[0, 0], [1, 0], [1, 1], [0, 1]];
      seeds.forEach((o, j) => { if (j !== i && poly.length) poly = this._clip(poly, s, o); });
      return { seed: s, poly };
    });
  },
  puzzle(rng = Math.random, pictureId) {
    const C = CONFIG.GAMES, pic = this.PICTURES.find(p => p.id === pictureId) || this._pick(this.PICTURES, rng);
    const shape = this.puzzleShape(rng), n = shape.length, used = new Set(), perValue = {}, pool = this._shuffle(CONFIG.GAMES.COLOR_VALUES.flatMap(v => this.calcsFor(v)), rng);
    const pieces = shape.map((sh, i) => {
      const target = i < C.PUZZLE_TIERS[0] ? 0 : i < C.PUZZLE_TIERS[1] ? 1 : 2;
      const free = pool.filter(c => !used.has(c.prompt) && (perValue[c.val] || 0) < 2), best = Math.min(...free.map(c => Math.abs(c.tier - target)));
      const k = this._pick(free.filter(c => Math.abs(c.tier - target) === best), rng);
      used.add(k.prompt); perValue[k.val] = (perValue[k.val] || 0) + 1;
      return { ...sh, ...k, ...this.choicesFor(k, rng) };
    });
    return { picture: pic, pieces };
  }
};
