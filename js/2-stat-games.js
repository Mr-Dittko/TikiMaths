/* ===== 2 · DATA JEU « ÉGALISE LES BARRES » (statistiques, 5e) : on déplace des cubes d'une barre à l'autre jusqu'à la même hauteur, c'est la moyenne. Aucun DOM. =====
   Une manche : { bars: hauteurs, m: moyenne, guess: l'élève prévoit la hauteur sans déplacer, opts: 4 choix }. */
const StatGames = {
  // Les manches `C.MOVE` premières se jouent en déplaçant ; ensuite il faut calculer. Le nombre de barres augmente ; une barre vide apparaît une fois.
  round(i, prev) {
    const C = CONFIG.STAT_GAMES, guess = i >= C.MOVE, n = [3, 4, 4, 4, 5][i] || 5, zero = i === 2 || i === 4, max = guess ? C.HIGH_GUESS : C.HIGH;
    for (;;) {
      const b = Array.from({ length: n }, () => LitKit._int(1, max)); if (zero) b[LitKit._int(0, n - 1)] = 0;
      const s = b.reduce((x, y) => x + y, 0), m = s / n, moves = b.reduce((x, y) => x + Math.max(0, y - m), 0);
      if (m % 1 || m < 2 || new Set(b).size < 3 || (!guess && (moves < 2 + i || moves > C.MOVES)) || (guess && b.includes(m)) || (zero && s % (n - 1) && guess) || (prev && prev.bars.join() === b.join())) continue;
      if (!guess) return { bars: b, m, guess };
      const w = [...(zero ? [s / (n - 1)] : []), m + 1, m - 1, m + 2, Math.max(...b)].filter(x => x !== m);
      return { bars: b, m, guess, opts: LitKit._mix([m, ...[...new Set(w)].slice(0, 3)]) };
    }
  },
  move(b, from, to) { if (from === to || !b[from]) return b; return b.map((v, i) => (i === from ? v - 1 : i === to ? v + 1 : v)); },
  level(b) { return b.every(v => v === b[0]); },
  why(t) { const s = t.bars.reduce((x, y) => x + y, 0), n = t.bars.length; return `Somme : ${t.bars.join(' + ')} = ${s}. On partage en ${n} barres : ${s} ÷ ${n} = ${t.m}. La moyenne est ${t.m}.`; },
  // « Trouve le milieu » (4e) : cards = cartes en désordre, a = rangées, m = médiane ; effectif pair : opts = 4 choix. Une manche contient deux cartes égales.
  mid(i, prev) {
    const C = CONFIG.STAT_GAMES, n = C.MID[i] || 6, h = n / 2;
    for (;;) {
      const l = LitKit._mix(Array.from({ length: C.MID_HIGH - 1 }, (_, k) => k + 2)).slice(0, n); if (i === 2) l[0] = l[1];
      const cards = LitKit._mix(l), a = [...l].sort((x, y) => x - y), m = StatKit._med(l), odd = n % 2 === 1;
      if ((odd ? cards[(n - 1) / 2] === m : a[h] - a[h - 1] < 3) || cards.join() === a.join() || (prev && prev.cards.join() === cards.join())) continue;
      return { cards, a, n, m, odd, opts: odd ? null : LitKit._mix([m, a[h - 1], a[h], a[h] - a[h - 1]].filter((x, k, t) => t.indexOf(x) === k).concat([m + 1, m + 2]).slice(0, 4)) };
    }
  },
  // Rangs (à partir de 0) des cartes du milieu
  center(t) { return t.odd ? [(t.n - 1) / 2] : [t.n / 2 - 1, t.n / 2]; },
  whyMid(t) { const h = Math.floor(t.n / 2), v = StatKit._v(t.m); return t.odd ? `${t.n} cartes : ${h} avant, ${h} après. La médiane est ${v}.` : `Les deux cartes du milieu sont ${t.a[h - 1]} et ${t.a[h]} : (${t.a[h - 1]} + ${t.a[h]}) ÷ 2 = ${v}. La médiane est ${v}.`; },
  // « Quelle série ? » (3e) : une seule des 4 séries a la moyenne et l'étendue annoncées ; les autres n'ont que la bonne moyenne, que la bonne étendue, ou aucune des deux
  which(i) { const n = CONFIG.STAT_GAMES.WHICH[i] || 5, o = StatKit._which(n), L = LitKit._mix([0, 1, 2, 3]); return { n, m: o.m, e: o.e, L: L.map(k => o.L[k]), right: L.indexOf(0) }; },
  // Moyenne et étendue d'une série, calculs écrits
  about(l) { const s = StatKit._sum(l), M = Math.max(...l), m = Math.min(...l); return { m: s / l.length, e: M - m, t: [`Moyenne : ${s} ÷ ${l.length} = ${StatKit._v(s / l.length)}`, `Étendue : ${M} − ${m} = ${M - m}`] }; }
};
