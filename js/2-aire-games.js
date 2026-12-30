/* ===== 2 · DATA JEU « LE JARDIN DE TIKI » (aires, 6e) : toucher des carreaux de 1 m de côté pour obtenir une aire et un périmètre donnés. Aucun DOM. =====
   Un jardin = liste de carreaux [x, y]. Une manche : { a: aire en m², p: périmètre en m, why: ce que la manche fait remarquer }. */
const AireGames = {
  NEXT: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  _set(C) { return new Set(C.map(c => c.join())); },
  perim(C) { const S = this._set(C); return C.reduce((s, [x, y]) => s + this.NEXT.filter(([a, b]) => !S.has(`${x + a},${y + b}`)).length, 0); },
  // Carreaux de S atteints depuis un carreau, côté contre côté
  _reach(S, from, ok) { const seen = new Set([from]), todo = [from]; while (todo.length) { const [x, y] = todo.pop().split(',').map(Number); for (const [a, b] of this.NEXT) { const k = `${x + a},${y + b}`; if (!seen.has(k) && ok(k)) { seen.add(k); todo.push(k); } } } return seen.size; },
  joined(C) { const S = this._set(C); return C.length > 0 && this._reach(S, C[0].join(), k => S.has(k)) === C.length; },
  // Trou : une case vide que l'extérieur n'atteint pas (cases du plateau et tour du plateau)
  hole(C) { const { COLS: w, ROWS: h } = CONFIG.AIRE_GAMES, S = this._set(C); return this._reach(S, '-1,-1', k => { const [x, y] = k.split(',').map(Number); return x >= -1 && y >= -1 && x <= w && y <= h && !S.has(k); }) !== (w + 2) * (h + 2) - C.length; },
  check(t, C) {
    const a = C.length, p = this.perim(C); if (!this.joined(C)) return { ok: false, why: 'Ton jardin est en plusieurs morceaux. Les carreaux doivent se toucher par un côté.' };
    if (this.hole(C)) return { ok: false, why: 'Ton jardin a un trou. Remplis-le, ou change de forme.' };
    const okA = a === t.a, okP = p === t.p; if (okA && okP) return { ok: true, why: t.why };
    return { ok: false, why: `Ton jardin : aire ${a} m², périmètre ${p} m. ${okA ? `L’aire est juste. Change la forme pour ${p > t.p ? 'raccourcir' : 'allonger'} le contour.` : okP ? 'Le périmètre est juste, pas l’aire.' : 'L’aire et le périmètre sont à changer.'}` };
  },
  // Un jardin au hasard qui convient (compact pour un petit périmètre, étalé pour un grand)
  solve(t) {
    const { COLS: w, ROWS: h } = CONFIG.AIRE_GAMES, low = 2 * Math.ceil(2 * Math.sqrt(t.a)), tight = t.p - low < (2 * t.a + 2 - low) / 2;
    for (let i = 0; i < 6000; i++) {
      const C = [[LitKit._int(0, w - 1), LitKit._int(0, h - 1)]], S = this._set(C);
      while (C.length < t.a) { const E = []; for (const [x, y] of C) for (const [a, b] of this.NEXT) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < w && Y < h && !S.has(`${X},${Y}`)) E.push([X, Y, this.NEXT.filter(([c, d]) => S.has(`${X + c},${Y + d}`)).length]); }
        const best = (tight ? Math.max : Math.min)(...E.map(e => e[2])), L = Math.random() < 0.8 ? E.filter(e => e[2] === best) : E, [X, Y] = LitKit._p(L); C.push([X, Y]); S.add(`${X},${Y}`); }
      if (this.perim(C) === t.p && !this.hole(C)) return C;
    }
    return null;
  },
  low(a) { return 2 * Math.ceil(2 * Math.sqrt(a)); },   // plus petit périmètre possible avec a carreaux
  // Cinq manches : un rectangle ; la même aire, contour plus long ; le même périmètre, aire plus grande ; puis deux jardins au choix
  rounds() {
    const a = LitKit._p([4, 6]), p = this.low(a), p2 = p + 2 * LitKit._int(1, a === 4 ? 1 : 2), more = []; let b = a + 1; while (this.low(b + 1) <= p2 && b < 9 && Math.random() < 0.7) b++;
    while (more.length < 2) { const x = LitKit._int(7, 10), y = this.low(x) + 2 * LitKit._int(more.length ? 0 : 1, 3); if (y <= 2 * x && ![...more.map(m => m.a), b].includes(x)) more.push({ a: x, p: y, why: 'L’aire compte les carreaux, le périmètre mesure le contour.' }); }
    return [{ a, p, why: 'Des carreaux bien serrés donnent un contour court.' }, { a, p: p2, why: `Même aire qu’avant, mais un périmètre plus grand : ${p2} m au lieu de ${p} m.` }, { a: b, p: p2, why: `Même périmètre qu’avant, mais une aire plus grande : ${b} m² au lieu de ${a} m².` }, ...more];
  }
};
