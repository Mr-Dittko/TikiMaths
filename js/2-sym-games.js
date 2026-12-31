/* ===== 2 · DATA JEU « LE MIROIR » (6e) : compléter une figure par symétrie, sommet par sommet. Aucun DOM ; réglages : CONFIG.SYM_GAMES =====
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
