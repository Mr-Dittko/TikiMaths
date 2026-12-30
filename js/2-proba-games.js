/* ===== 2 · DATA JEU « PLACE L'ÉVÈNEMENT » (probabilités, 6e) : une situation, trois évènements à placer l'un après l'autre sur un segment gradué de 0 à 1. Aucun DOM. =====
   Une situation : { t: énoncé, n: nombre de cas, div: intervalles du segment, one / many / none: ce que l'on compte, ev: [{ t: évènement, k: cas favorables, at: graduation }] }. */
const ProbaGames = {
  // Niveaux : d'abord un intervalle par cas ; ensuite moins d'intervalles que de cas (il faut simplifier)
  LEVELS: [[['dice', 6, 6]], [['wheel', 8, 8], ['bag', 10, 10]], [['dice', 12, 6], ['bag', 10, 5], ['wheel', 8, 4]], [['bag', 20, 10], ['wheel', 12, 6], ['bag', 12, 4]]],
  _dice(n) {
    const up = LitKit._int(1, n - 1), lo = LitKit._int(2, n), E = [[`Obtenir ${LitKit._int(1, n)}`, 1], ['Obtenir un nombre pair', n / 2], [`Obtenir un nombre plus grand que ${up}`, n - up], [`Obtenir un nombre plus petit que ${lo}`, lo - 1], [`Obtenir ${n + LitKit._int(1, 4)}`, 0], [`Obtenir un nombre plus petit que ${n + LitKit._int(1, 4)}`, n]];
    return { t: `On lance un dé équilibré à ${n} faces, numérotées de 1 à ${n}.`, E, w: ['face', 1] };
  },
  _wheel(n) {
    const [A, B, C] = LitKit._mix(['un livre', 'un ballon', 'un jeu', 'une affiche', 'une gourde']), D = LitKit._mix(['un vélo', 'un voyage'])[0], a = LitKit._int(1, n - 2), b = LitKit._int(1, n - a - 1), c = n - a - b, s = (k, x) => `${k} secteur${k > 1 ? 's' : ''} « ${x} »`;
    return { t: `Une roue a ${n} secteurs égaux : ${s(a, A)}, ${s(b, B)} et ${s(c, C)}.`, E: [[`Gagner ${A}`, a], [`Gagner ${B}`, b], [`Gagner ${A} ou ${B}`, a + b], [`Gagner ${B} ou ${C}`, b + c], [`Gagner ${D}`, 0], ['Gagner un des trois lots', n]], w: ['secteur', 0] };
  },
  _bag(n) {
    const [X, Y, Z, O] = LitKit._mix(['rouge', 'verte', 'jaune', 'bleue', 'noire']), a = LitKit._int(1, n - 2), b = LitKit._int(1, n - a - 1), c = n - a - b, s = (k, x) => `${k} bille${k > 1 ? 's' : ''} ${x}${k > 1 ? 's' : ''}`;
    return { t: `Un sac contient ${s(a, X)}, ${s(b, Y)} et ${s(c, Z)}. On en tire une au hasard.`, E: [[`Tirer une bille ${X}`, a], [`Tirer une bille ${Y}`, b], [`Tirer une bille ${X} ou ${Z}`, a + c], [`Tirer une bille qui n’est pas ${X}`, n - a], [`Tirer une bille ${O}`, 0], ['Tirer une bille', n]], w: ['bille', 1] };
  },
  // Trois évènements à des endroits différents, dont un seul impossible ou certain (au moins un au premier niveau)
  situation(level, prev) {
    const L = this.LEVELS[Math.min(level, this.LEVELS.length - 1)], [kind, n, div] = LitKit._p(L);
    for (;;) {
      const S = this['_' + kind](n), ok = S.E.filter(([, k]) => Number.isInteger(k * div / n)), ends = ok.filter(([, k]) => k === 0 || k === n), mid = LitKit._mix(ok.filter(([, k]) => k > 0 && k < n)), e = level === 0 || Math.random() < 0.4 ? [LitKit._p(ends)] : [], ev = LitKit._mix([...e, ...mid.slice(0, CONFIG.PROBA_GAMES.EVENTS - e.length)]);
      if (ev.length < CONFIG.PROBA_GAMES.EVENTS || new Set(ev.map(x => x[1])).size < ev.length || (prev && prev.t === S.t)) continue;
      return { t: S.t, n, div, w: S.w, ev: ev.map(([t, k]) => ({ t, k, at: k * div / n })) };
    }
  },
  // Pourquoi cet endroit
  why(s, e) {
    const [w, f] = s.w, no = f ? 'Aucune' : 'Aucun', all = f ? 'Toutes les' : 'Tous les', fr = (a, b) => `⟦${a}|${b}⟧`;
    if (e.k === 0) return `${no} ${w} ne convient : c’est impossible, la probabilité est 0.`;
    if (e.k === s.n) return `${all} ${w}s conviennent : c’est certain, la probabilité est 1.`;
    const nb = e.k === 1 ? `Un${f ? 'e' : ''} ${w} sur ${s.n} convient` : `${e.k} ${w}s sur ${s.n} conviennent`;
    return `${nb} : ${fr(e.k, s.n)}${s.div === s.n ? '' : ` = ${fr(e.at, s.div)}`}. Depuis 0, on avance de ${e.at} intervalle${e.at > 1 ? 's' : ''} sur ${s.div}.`;
  },
  // « Compose le sac » (5e) : n boules bleues à colorier ; want : [{ c: couleur, k: nombre de boules, d: probabilité écrite, n: numérateur et dénominateur }]
  FORMS: [[1, 8], [3, 8], [5, 8], [1, 4], [3, 4], [1, 3], [2, 3], [1, 6], [5, 6], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [3, 20], [7, 20], [9, 20], [11, 20]],
  bagRound(i, prev) {
    const C = CONFIG.PROBA_GAMES, two = i >= C.ONE;
    for (;;) {
      const n = LitKit._p(C.BAGS[i] || C.BAGS[C.BAGS.length - 1]), L = LitKit._mix(this.FORMS.filter(([a, b]) => n % b === 0 && a * n / b < n && (i === 0 || b !== n))), W = ['chance', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six'];
      const say = ([a, b]) => { const p = 100 * a / b, f = [`⟦${a}|${b}⟧`]; if (p % 1 === 0) f.push(`${p} %`, StatKit._v(a / b)); if (a === 1 && b < 7) f.push(`une chance sur ${W[b]}`); return LitKit._p(i === 0 ? f.slice(0, 1) : i === 1 || i === 2 ? f.slice(1).length ? f.slice(1) : f : f); };
      const want = (two ? [['rouge', L[0]], ['jaune', L[1]]] : [['rouge', L[0]]]).map(([c, x]) => ({ c, k: x[0] * n / x[1], d: say(x), n: x })), s = want.reduce((a, x) => a + x.k, 0);
      if (s >= n || (two && want[0].k === want[1].k) || (prev && prev.n === n && prev.want[0].k === want[0].k)) continue;
      return { n, want };
    }
  },
  // ---------- « La course des sommes » (3e) : la somme de deux dés avance d'une case à chaque lancer ----------
  raceRound(i) { const [m, n] = CONFIG.PROBA_GAMES.RACE[i % CONFIG.PROBA_GAMES.RACE.length], sums = Array.from({ length: m + n - 1 }, (_, k) => k + 2); return { m, n, sums, pos: Object.fromEntries(sums.map(s => [s, 0])), throws: 0, last: null, win: null }; },
  // Un lancer : la somme obtenue avance ; la première au bout de la piste gagne
  raceThrow(t, rnd = Math.random) {
    if (t.win !== null) return t; const a = 1 + Math.floor(rnd() * t.m), b = 1 + Math.floor(rnd() * t.n), s = a + b, pos = { ...t.pos, [s]: t.pos[s] + 1 };
    return { ...t, pos, throws: t.throws + 1, last: [a, b], win: pos[s] >= CONFIG.PROBA_GAMES.FINISH ? s : null };
  },
  // Nombre de cases du tableau qui donnent la somme s
  raceCells(t, s) { let k = 0; for (let a = 1; a <= t.m; a++) for (let b = 1; b <= t.n; b++) if (a + b === s) k++; return k; },
  raceOpts(t, s) { const k = this.raceCells(t, s), W = LitKit._mix([k - 2, k - 1, k + 1, k + 2, k + 3, s].filter(x => x > 0 && x !== k)); return [k, ...new Set(W)].slice(0, 4).sort((a, b) => a - b); },
  raceBest(t) { const f = t.sums.map(s => this.raceCells(t, s)), m = Math.max(...f); return t.sums.filter((_, i) => f[i] === m); },
  raceWhy(t, s) { const k = this.raceCells(t, s), B = this.raceBest(t), many = B.length > 1, c = `${k} case${k > 1 ? 's' : ''} sur ${t.m * t.n}`; return `La somme ${s} est dans ${c}. ${B.includes(s) ? `C’est le plus grand nombre de cases.` : `${many ? `Les sommes ${B.slice(0, -1).join(', ')} et ${B[B.length - 1]} sont` : `La somme ${B[0]} est`} dans ${this.raceCells(t, B[0])} cases : ${many ? 'elles ont' : 'elle a'} plus de chances.`}`; },
  bagOk(t, b) { return t.want.every(w => b.filter(c => c === w.c[0]).length === w.k); },
  // Combien de boules de chaque couleur, et pourquoi
  bagWhy(t) { return t.want.map(w => `${w.c.charAt(0).toUpperCase() + w.c.slice(1)} : ⟦${w.n[0]}|${w.n[1]}⟧${w.n[1] === t.n ? '' : ` = ⟦${w.k}|${t.n}⟧`}, donc ${w.k} boule${w.k > 1 ? 's' : ''}.`); }
};
