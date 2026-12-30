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
  why(t) { const s = t.bars.reduce((x, y) => x + y, 0), n = t.bars.length; return `Somme : ${t.bars.join(' + ')} = ${s}. On partage en ${n} barres : ${s} ÷ ${n} = ${t.m}. La moyenne est ${t.m}.`; }
};
