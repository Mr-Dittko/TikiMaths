/* ===== 2 · DATA JEUX : générateurs de jeux pédagogiques (coloriage magique…). Aucun DOM. ===== */
const Games = {
  // Dessins 5 × 5 en 3 couleurs (univers polynésien : mer, carapace, pirogue, fleur de tiaré). Chiffre = indice de couleur.
  DRAWINGS: [
    { id: 'tortue', name: 'La tortue de mer', icon: '🐢', grid: ['00200', '21112', '01110', '21112', '00200'],
      colors: [{ name: 'turquoise', bg: '#2bb3c0', fg: '#052e33', sym: '●' }, { name: 'vert', bg: '#5fb760', fg: '#0a2a0c', sym: '■' }, { name: 'jaune', bg: '#f6c744', fg: '#3b2b00', sym: '▲' }] },
    { id: 'pirogue', name: 'La pirogue', icon: '⛵', grid: ['00200', '02220', '22222', '11111', '01110'],
      colors: [{ name: 'turquoise', bg: '#2bb3c0', fg: '#052e33', sym: '●' }, { name: 'brun', bg: '#8b5a2b', fg: '#ffffff', sym: '■' }, { name: 'crème', bg: '#fff1cf', fg: '#4a3700', sym: '▲' }] },
    { id: 'tiare', name: 'La fleur de tiaré', icon: '🌸', grid: ['00100', '01210', '12221', '01210', '00100'],
      colors: [{ name: 'vert', bg: '#5fb760', fg: '#0a2a0c', sym: '●' }, { name: 'crème', bg: '#fff1cf', fg: '#4a3700', sym: '■' }, { name: 'jaune', bg: '#f6c744', fg: '#3b2b00', sym: '▲' }] }
  ],

  _pick(a, rng = Math.random) { return a[Math.floor(rng() * a.length)]; },
  _shuffle(a, rng = Math.random) { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },

  // Tous les calculs (distincts) dont le résultat est v : p % de N, N augmenté de p %, N diminué de p %
  calcsFor(v) {
    const C = CONFIG.GAMES, out = [], f = CoefKit.f;
    for (const p of C.PCTS_OF) { const n = v * 100 / p; if (Number.isInteger(n) && n >= C.N_MIN && n <= C.N_MAX && n !== v) out.push({ prompt: `${p} % de ${n}`, val: v, explain: `${p} % de ${n} = ${p}/100 × ${n} = ${v}.` }); }
    for (const p of C.PCTS_EVOL) {
      const nu = v / (1 + p / 100), nd = v / (1 - p / 100);
      if (Number.isInteger(nu) && nu >= C.N_MIN && nu <= C.N_MAX) out.push({ prompt: `${nu} augmenté de ${p} %`, val: v, explain: `Coefficient 1 + ${p}/100 = ${f(1 + p / 100)} ; ${nu} × ${f(1 + p / 100)} = ${v}.` });
      if (Number.isInteger(nd) && nd >= C.N_MIN && nd <= C.N_MAX) out.push({ prompt: `${nd} diminué de ${p} %`, val: v, explain: `Coefficient 1 − ${p}/100 = ${f(1 - p / 100)} ; ${nd} × ${f(1 - p / 100)} = ${v}.` });
    }
    return out;
  },

  // Coloriage magique : 25 calculs, 3 résultats possibles (un par couleur). rng injectable pour les tests.
  colorGrid(rng = Math.random, drawingId) {
    const C = CONFIG.GAMES, d = drawingId ? this.DRAWINGS.find(x => x.id === drawingId) : this._pick(this.DRAWINGS, rng);
    const need = [0, 1, 2].map(ci => d.grid.join('').split('').filter(x => Number(x) === ci).length), max = Math.max(...need);
    const pool = C.COLOR_VALUES.filter(v => this.calcsFor(v).length >= max + 2);
    const values = this._shuffle(pool, rng).slice(0, 3);
    const calcs = values.map(v => this._shuffle(this.calcsFor(v), rng));
    const used = [0, 0, 0], cells = [];
    d.grid.forEach((row, r) => row.split('').forEach((ch, c) => { const ci = Number(ch), k = calcs[ci][used[ci]++]; cells.push({ r, c, color: ci, ...k }); }));
    return { id: d.id, name: d.name, icon: d.icon, n: d.grid.length, colors: d.colors, values, cells };
  }
};
