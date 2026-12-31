/* ===== 2 · DATA JEUX DES SYMÉTRIES : « Le miroir » (6e), puis « Trouve le centre » (5e) et « Glisse le motif » (4e), plus bas. Le miroir : compléter une figure par symétrie, sommet par sommet. Aucun DOM ; réglages : CONFIG.SYM_GAMES =====
   Points du quadrillage : 0 à 6 dans les deux sens. `half` = moitié de la figure, d'un point de l'axe à l'autre ; `plus` = détails ajoutés quand la figure est finie.
   Axe vertical x = 3 (moitié à gauche), ou axe en diagonale y = x (moitié en dessous). Un tirage peut retourner le tout. */
const MirrorGames = {
  FIGS: {
    forme1: [['un trapèze', [[3, 5], [2, 5], [0, 1], [3, 1]]], ['un hexagone', [[3, 6], [0, 5], [0, 1], [3, 0]]], ['une pointe', [[3, 6], [0, 0], [3, 2]]]],
    forme2: [['une flèche', [[3, 6], [0, 3], [2, 3], [2, 0], [3, 0]]], ['un diamant', [[3, 5], [1, 5], [0, 4], [3, 0]]], ['un T', [[3, 6], [0, 6], [0, 4], [2, 4], [2, 0], [3, 0]]]],
    dessin1: [['un cœur', [[3, 5], [2, 6], [1, 6], [0, 4], [3, 0]]], ['une maison', [[3, 6], [0, 3], [1, 3], [1, 0], [3, 0]], [[[2.4, 0], [2.4, 1.4], [3, 1.4]], [[1.6, 2], [2.4, 2], [2.4, 2.8], [1.6, 2.8], [1.6, 2]]]], ['une fusée', [[3, 6], [2, 4], [2, 2], [0, 0], [2, 1], [3, 1]], [[[3, 4], [2.5, 3.5], [3, 3]], [[2.5, 1], [3, 0]]]]],
    dessin2: [['un sapin', [[3, 6], [1, 4], [2, 4], [0, 1], [2, 1], [2, 0], [3, 0]], [[[3, 5], [2.4, 4.4]], [[2.2, 2.4], [3, 2.8]]]], ['un papillon', [[3, 4], [1, 6], [0, 5], [1, 3], [0, 1], [1, 0], [3, 2]], [[[3, 4], [2.4, 5.6]], [[1, 5.2], [1.6, 4.4]], [[1, 0.8], [1.6, 1.8]]]], ['un chat', [[3, 5], [2, 5], [1, 6], [0, 3], [1, 1], [3, 0]], [[[1.4, 3.2], [1.8, 3.6], [2.2, 3.2], [1.8, 2.8], [1.4, 3.2]], [[3, 1.7], [2.7, 2.1], [3, 2.1]], [[3, 1.7], [2.5, 1.2]], [[2.3, 1.9], [1.1, 2.1]]]]],
    oblique1: [['une feuille', [[6, 6], [5, 2], [3, 1], [1, 1]], [[[1, 1], [0, 0]], [[1, 1], [4.6, 4.6]], [[2.4, 2.4], [3, 1.6]], [[3.6, 3.6], [4.5, 2.6]]]], ['un poisson', [[6, 6], [6, 4], [3, 2], [2, 0], [1, 1]], [[[5.4, 4.6], [5.1, 4.6], [5.1, 4.9], [5.4, 4.9], [5.4, 4.6]]]], ['un cœur', [[0, 0], [5, 1], [6, 3], [5, 4], [4, 4]]]],
    oblique2: [['une fusée', [[6, 6], [5, 4], [3, 2], [3, 0], [1, 0], [2, 2]], [[[4.6, 4.6], [4.5, 3.9], [3.9, 3.9]], [[1.6, 1.2], [0.4, 0.4]]]], ['un papillon', [[4, 4], [6, 3], [6, 1], [4, 2], [4, 0], [2, 0], [2, 2]], [[[4, 4], [5.2, 4.8]], [[5.4, 2.6], [4.4, 3]], [[3.2, 0.8], [2.8, 1.8]]]], ['un avion', [[6, 6], [6, 5], [4, 3], [4, 0], [3, 0], [2, 1], [1, 1]], [[[5.4, 5.4], [5.6, 4.9]], [[3.5, 1.2], [3, 2]]]]]
  },
  // Une manche par ligne de CONFIG.SYM_GAMES.ROUNDS. `todo` = sommets à placer, hors de l'axe
  rounds() {
    const used = []; return CONFIG.SYM_GAMES.ROUNDS.map(set => {
      const [name, half, plus = []] = LitKit._p(this.FIGS[set].filter(f => !used.includes(f[0]))), N = CONFIG.SYM_GAMES.SIZE - 1, obl = /^oblique/.test(set), a = obl ? { k: 'd', c: 0 } : { k: 'v', c: N / 2 }; used.push(name);
      let f = p => p, axis = a; if (Math.random() < 0.5) f = p => SymKit.flip(a, p);   // moitié donnée à gauche ou à droite, en dessous ou au-dessus
      if (obl && Math.random() < 0.5) { const g = f; f = p => { const [x, y] = g(p); return [N - x, y]; }; axis = { k: 'e', c: N }; }
      const H = half.map(f); return { set, name, axis, half: H, plus: plus.map(l => l.map(f)), todo: H.filter(p => SymKit.side(axis, p)) };
    });
  },
  spots() { const n = CONFIG.SYM_GAMES.SIZE; return Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]); },
  dist(a, p) { const q = SymKit.flip(a, p); return a.k === 'v' ? Math.abs(p[0] - a.c) : Math.abs(q[0] - p[0]); },   // carreaux jusqu'à l'axe, en suivant une ligne
  // Où la ligne du quadrillage qui part de P rencontre l'axe (axe en diagonale : on tourne là)
  turn(a, p) { const q = SymKit.flip(a, p); return a.k === 'v' ? [a.c, p[1]] : [p[0], q[1]]; },
  check(t, p, on) {
    const good = SymKit.flip(t.axis, p), n = this.dist(t.axis, p), s = n > 1 ? 's' : '', ok = good[0] === on[0] && good[1] === on[1]; if (ok) return { ok, why: '' };
    const obl = t.axis.k !== 'v', side = SymKit.side(t.axis, on);
    if (side === 0) return { ok, why: 'Ce point est sur l’axe. Traverse l’axe.' }; if (side === SymKit.side(t.axis, p)) return { ok, why: 'Ce point est du même côté de l’axe. Traverse l’axe.' };
    if (obl) return { ok, why: `Compte ${n} carreau${s ? 'x' : ''} jusqu’à l’axe, tourne à angle droit, puis compte encore ${n}.` };
    return { ok, why: on[1] !== p[1] ? 'Reste sur la même ligne que le point orange.' : `Le point orange est à ${n} carreau${s ? 'x' : ''} de l’axe. Compte autant de l’autre côté.` };
  }
};

/* « Trouve le centre » (5e) : un demi-tour amène une figure sur l'autre ; toucher le point autour duquel elle a tourné. Réglages : CONFIG.SYM_CENTER.
   Le centre est toujours un point du quadrillage. `touche` : le centre est un sommet commun ; `seule` : une seule figure, on cherche son centre de symétrie. */
const CenterGames = {
  FIGS: {
    tri: [[[0, 0], [2, 0], [0, 1]], [[0, 0], [1, 2], [2, 0]], [[0, 0], [0, 2], [1, 2]], [[0, 0], [2, 1], [1, 2]]],
    quad: [[[0, 0], [2, 0], [2, 1], [1, 2]], [[0, 0], [0, 2], [1, 3], [2, 0]], [[0, 1], [1, 3], [2, 1], [1, 0]], [[0, 0], [0, 2], [2, 2], [1, 0]]],
    dessin: [[[0, 0], [0, 3], [2, 3], [2, 2], [1, 2], [1, 0]], [[0, 0], [0, 2], [1, 3], [2, 2], [2, 0]], [[0, 0], [1, 1], [0, 2], [0, 3], [2, 3], [2, 0]], [[1, 0], [1, 1], [0, 1], [1, 3], [2, 1], [2, 0]], [[0, 0], [0, 2], [1, 1], [2, 2], [2, 0]]],
    touche: [[[0, 0], [2, 1], [1, 2]], [[0, 0], [0, 3], [2, 2]], [[0, 0], [2, 0], [2, 1], [1, 2]], [[0, 0], [0, 2], [2, 2], [1, 0]], [[0, 0], [0, 3], [2, 3], [2, 2], [1, 2], [1, 0]]]
  },
  // Toutes les places possibles d'une figure et de son centre, puis un tirage : il y en a toujours une
  _place(set, F) {
    const K = SymKit, N = CONFIG.SYM_CENTER.SIZE - 1, b = K.box(F), L = [], ok = l => l.every(p => p.every(v => v >= 0 && v <= N));
    for (let x = 0; x <= N - b[2]; x++) for (let y = 0; y <= N - b[3]; y++) for (const O of (set === 'touche' ? F.filter(p => (p[0] === b[0] || p[0] === b[2]) && (p[1] === b[1] || p[1] === b[3])).map(p => [p[0] + x, p[1] + y]) : this.spots())) {
      const A = K.move(F, x, y), B = A.map(p => K.half(O, p)); if (ok(B) && (set === 'touche' || K.apart(A, B))) L.push({ A, B, O });
    }
    return LitKit._p(L);
  },
  rounds() {
    const used = []; return CONFIG.SYM_CENTER.ROUNDS.map(set => {
      if (set === 'seule') { let A = LitKit._p(SymKit.GRIDC); if (Math.random() < 0.5) A = A.map(([x, y]) => [6 - x, y]); const up = LitKit._int(0, 2); A = SymKit.move(A, 0, up); let O = [3, 2 + up]; if (Math.random() < 0.5) { A = A.map(([x, y]) => [y, x]); O = [O[1], O[0]]; } return { set, A, B: null, O }; }
      const i = LitKit._p(this.FIGS[set].map((_, i) => i).filter(i => !used.includes(set + i))); used.push(set + i); let F = this.FIGS[set][i]; if (Math.random() < 0.5) F = F.map(([x, y]) => [-x, y]); if (Math.random() < 0.5) F = F.map(([x, y]) => [x, -y]); if (Math.random() < 0.5) F = F.map(([x, y]) => [y, x]); const b = SymKit.box(F);
      return { set, ...this._place(set, SymKit.move(F, -b[0], -b[1])) };
    });
  },
  spots() { const n = CONFIG.SYM_CENTER.SIZE; return Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]); },
  // Deux sommets qui s'échangent, le plus loin possible du centre
  link(t) { const d = p => Math.hypot(p[0] - t.O[0], p[1] - t.O[1]), p = t.A.reduce((a, b) => (d(b) > d(a) ? b : a)); return [p, SymKit.half(t.O, p)]; },
  check(t, p) {
    const ok = p[0] === t.O[0] && p[1] === t.O[1], out = t.A.some(q => SymKit.half(p, q).some(v => v < 0 || v >= CONFIG.SYM_CENTER.SIZE));
    return { ok, why: ok ? '' : out ? 'Autour de ce point, le demi-tour fait sortir la figure du quadrillage.' : `Autour de ce point, le demi-tour donne la figure en pointillé. ${t.B ? 'Elle devrait être sur l’autre figure.' : 'Elle devrait être sur la figure de départ.'}` };
  }
};

/* « Glisse le motif » (4e) : déplacer un motif avec quatre flèches, en suivant la translation qui transforme A en B (ou B en A). Réglages : CONFIG.SYM_SLIDE */
const SlideGames = {
  FIGS: {
    tri: [['un triangle', [[0, 0], [2, 0], [0, 1]]], ['un triangle', [[0, 0], [1, 2], [2, 0]]], ['un triangle', [[0, 0], [0, 2], [1, 2]]]],
    quad: [['un quadrilatère', [[0, 0], [2, 0], [2, 1], [1, 2]]], ['un quadrilatère', [[0, 1], [1, 2], [2, 1], [1, 0]]], ['un quadrilatère', [[0, 0], [0, 2], [2, 2], [1, 0]]]],
    dessin: [['un bateau', [[0, 1], [1, 0], [2, 0], [3, 1], [2, 1], [2, 3], [1, 1]]], ['un poisson', [[0, 0], [0, 2], [1, 1], [2, 2], [3, 1], [2, 0], [1, 1]]], ['une maison', [[0, 0], [0, 2], [1, 3], [2, 2], [2, 0]]], ['une voiture', [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 1], [3, 0]]], ['une flèche', [[0, 1], [0, 2], [1, 2], [1, 3], [3, 1.5], [1, 0], [1, 1]]], ['une couronne', [[0, 0], [0, 2], [1, 1], [1.5, 2], [2, 1], [3, 2], [3, 0]]]]
  },
  WAYS: { droit: [[3, 0], [-3, 0], [0, 3], [0, -3], [4, 0], [-4, 0], [0, 4], [0, -4]], oblique: [1, 2, 3, 4].flatMap(x => [1, 2, 3].filter(y => y !== x).flatMap(y => [[x, y], [-x, y], [x, -y], [-x, -y]])) },
  // Toutes les places possibles du motif et des points A et B : ni sous le motif, ni sous son image
  _places(F, v, back) {
    const K = SymKit, N = CONFIG.SYM_SLIDE.SIZE - 1, b = K.box(F), L = [], ab = back ? [-v[0], -v[1]] : v;
    for (let x = 0; x <= N - b[2]; x++) for (let y = 0; y <= N - b[3]; y++) { const S = K.move(F, x, y), E = K.move(S, ...v); if (!K.inside(E, N, N)) continue;
      for (let i = 1; i < N; i++) for (let j = 0; j < N; j++) { const A = [i, j], B = [i + ab[0], j + ab[1]]; if (B[0] < 1 || B[0] >= N || B[1] < 0 || B[1] >= N) continue; if ([A, B].every(p => K.apart(S, [p]) && K.apart(E, [p]))) L.push({ S, A, B }); } }
    return L;
  },
  rounds() {
    const used = []; return CONFIG.SYM_SLIDE.ROUNDS.map(([set, way]) => {
      const i = LitKit._p(this.FIGS[set].map((_, i) => i).filter(i => !used.includes(set + i))), [name, F] = this.FIGS[set][i], back = way === 'envers'; used.push(set + i);
      for (;;) { const v = LitKit._p(this.WAYS[back ? 'oblique' : way]), L = this._places(F, v, back); if (L.length) return { set, name, v, back, ...LitKit._p(L) }; }
    });
  },
  // d = déplacement choisi par l'élève
  check(t, d) {
    const [P, Q] = t.back ? ['B', 'A'] : ['A', 'B'], ok = d[0] === t.v[0] && d[1] === t.v[1]; if (ok) return { ok, why: '' };
    if (d[0] === -t.v[0] && d[1] === -t.v[1]) return { ok, why: `C’est le trajet dans l’autre sens. Ici, on part de ${P} et on arrive en ${Q}.` };
    return { ok, why: d[0] !== t.v[0] ? `De ${P} à ${Q}, compte d’abord les carreaux vers la droite ou vers la gauche.` : `De ${P} à ${Q}, compte les carreaux vers le haut ou vers le bas.` };
  }
};

/* « Place l'image » (3e) : placer l'image de chaque sommet par un quart de tour, puis par une homothétie. Réglages : CONFIG.SYM_PLACE.
   Une manche = { turn } (1 = sens des aiguilles d'une montre, -1 = sens inverse) ou { k } (rapport). */
const PlaceGames = {
  FIGS: [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [0, 2]], [[0, 0], [1, 0], [1, 2]], [[0, 0], [1, 2], [2, 1]], [[0, 0], [2, 0], [1, 1]], [[0, 0], [2, 1], [0, 1]], [[0, 0], [1, 0], [1, 1], [0, 2]], [[0, 0], [2, 0], [1, 1], [0, 1]], [[0, 0], [1, 1], [2, 0], [1, 2]]],
  image(t, p) { return t.turn ? SymKit.quarter(t.O, t.turn, p) : SymKit.homo(t.O, t.k, p); },
  // Toutes les places possibles d'une figure et du centre ; pour une réduction, la figure de départ est deux fois plus grande
  _places(F, r) {
    const K = SymKit, N = CONFIG.SYM_PLACE.SIZE - 1, G = r.k === 0.5 ? F.map(p => [2 * p[0], 2 * p[1]]) : F, b = K.box(G), L = [];
    for (let x = 0; x <= N - b[2]; x++) for (let y = 0; y <= N - b[3]; y++) for (const O of this.spots()) {
      const A = K.move(G, x, y), t = { ...r, O }, B = A.map(p => this.image(t, p)); if (B.every(p => p.every(v => Number.isInteger(v) && v >= 0 && v <= N)) && K.apart(A, B) && [...A, ...B].every(p => p[0] !== O[0] || p[1] !== O[1])) L.push({ ...t, A, B });
    }
    return L;
  },
  rounds() {
    const used = []; return CONFIG.SYM_PLACE.ROUNDS.map(r => {
      for (;;) { const i = LitKit._int(0, this.FIGS.length - 1); if (used.includes(i)) continue; let F = this.FIGS[i]; if (Math.random() < 0.5) F = F.map(([x, y]) => [-x, y]); if (Math.random() < 0.5) F = F.map(([x, y]) => [x, -y]); if (Math.random() < 0.5) F = F.map(([x, y]) => [y, x]); const b = SymKit.box(F), L = this._places(SymKit.move(F, -b[0], -b[1]), r); if (L.length) { used.push(i); return LitKit._p(L); } }
    });
  },
  spots() { const n = CONFIG.SYM_PLACE.SIZE; return Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]); },
  name(t) { return t.turn ? `la rotation de centre O et d’angle 90° ${SymKit.SENS[t.turn]}` : `l’homothétie de centre O et de rapport ${SymKit._v(t.k)}`; },
  way(t, p) { return SymKit._way([p[0] - t.O[0], p[1] - t.O[1]]); },
  // p = sommet de départ, on = point touché
  check(t, p, on) {
    const good = this.image(t, p), same = (a, b) => a[0] === b[0] && a[1] === b[1]; if (same(good, on)) return { ok: true, why: '' };
    const O = t.O, u = [p[0] - O[0], p[1] - O[1]], v = [on[0] - O[0], on[1] - O[1]], no = why => ({ ok: false, why }); if (same(on, O)) return no('Ce point est le centre O.');
    if (t.turn) return same(on, SymKit.quarter(O, -t.turn, p)) ? no('Tu as tourné dans l’autre sens.') : u[0] ** 2 + u[1] ** 2 !== v[0] ** 2 + v[1] ** 2 ? no('L’image doit être à la même distance de O que le point orange.') : no('L’angle n’est pas de 90°.');
    if (u[0] * v[1] !== u[1] * v[0]) return no('Le point orange, O et l’image doivent être alignés.');
    const side = u[0] * v[0] + u[1] * v[1] > 0; if (side !== t.k > 0) return no(t.k > 0 ? 'Le rapport est positif : reste du même côté de O.' : 'Le rapport est négatif : passe de l’autre côté de O.');
    return no('La distance à O n’est pas la bonne. Compte à partir de O.');
  },
  help(t, p) { return `De O au point orange : ${this.way(t, p)}. De O à l’image : ${this.way(t, this.image(t, p))}.`; }
};
