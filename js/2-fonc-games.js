/* ===== 2 · DATA JEU « LA MACHINE À NOMBRES » (fonctions, 4e) : on envoie des nombres, on observe les résultats, on trouve la formule. Aucun DOM. =====
   Une mission : { round, good, list: 4 formules, inputs: nombres à envoyer }. Une formule = { s: texte, f: calcul }. */
const FoncGames = {
  lin(a, b) { return { s: (a === 1 ? 'x' : `${a}x`) + (b > 0 ? ` + ${b}` : b < 0 ? ` − ${-b}` : ''), f: x => a * x + b }; },
  sq(b) { return { s: 'x²' + (b ? ` + ${b}` : ''), f: x => x * x + b }; },
  dist(a, b) { return { s: `${a}(x + ${b})`, f: x => a * (x + b) }; },
  // Manches 1 et 2 : une opération ; ensuite deux opérations ou un carré. Les formules voisines se confondent sur un seul essai.
  mission(prev) {
    const round = prev ? prev.round + 1 : 0, i = (a, b) => LitKit._int(a, b), p = a => LitKit._p(a);
    for (;;) {
      const a = i(2, 6), b = i(1, 9), form = round < 2 ? p(['mul', 'add']) : p(['lin', 'lin', 'sq', 'dist', 'less']);
      const good = { mul: this.lin(a, 0), add: this.lin(1, b), lin: this.lin(a, b), sq: this.sq(b), dist: this.dist(a, b), less: this.lin(a, -Math.min(b, 2 * a)) }[form];
      const inputs = LitKit._mix([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort((x, y) => x - y), x0 = inputs[0], v = good.f(x0);
      const near = [this.lin(1, v - x0), ...(v % x0 ? [] : [this.lin(v / x0, 0)]), this.lin(2, v - 2 * x0), this.lin(3, v - 3 * x0), this.sq(v - x0 * x0)], far = [this.lin(a, b), this.lin(b, a), this.lin(a + 1, b), this.dist(a, b), this.sq(b), this.sq(a), this.lin(a, a * b)];
      const clean = g => !/\+ -|^0x|^1x|^1\(|x$/.test(g.s) || /^\d*x$/.test(g.s) && g.s !== 'x' && g.s !== '0x', ok = g => clean(g) && g.s !== good.s && g.s !== 'x' && g.s !== 'x²' && inputs.every(x => g.f(x) >= 0) && inputs.some(x => g.f(x) !== good.f(x));
      const uniq = l => [...new Map(l.map(g => [inputs.map(g.f).join(), g])).values()], N = uniq(LitKit._mix(near.filter(ok))).slice(0, 2), F = uniq([...N, ...LitKit._mix(far.filter(ok))]).slice(0, 3);
      if (!clean(good) || !N.length || F.length < 3 || inputs.some(x => good.f(x) < 0 || good.f(x) > 150) || (prev && prev.good.s === good.s)) continue;
      return { round, good, inputs, list: LitKit._mix([good, ...F]) };
    }
  },
  calc(g, x) { return /²/.test(g.s) ? g.s.replace('x²', `${x}²`) : g.s.replace(/(\d)x/, `$1 × ${x}`).replace(/(\d)\(x/, `$1 × (${x}`).replace(/x/, x); },
  // L'élève choisit une formule : { ok, why }
  pick(t, k, sent) {
    const g = t.list[k]; if (g.s === t.good.s) return { ok: true, why: `La formule est ${g.s}. Vérification : ${this.calc(g, t.inputs[3])} = ${g.f(t.inputs[3])}.` };
    const all = [...sent, ...t.inputs.filter(x => !sent.includes(x))], x = all.find(n => g.f(n) !== t.good.f(n));
    return { ok: false, why: `Avec ${g.s}, l’entrée ${x} donne ${this.calc(g, x)} = ${g.f(x)}. La machine donne ${t.good.f(x)}. La formule est ${t.good.s}.` };
  },
  // ---------- Image ou antécédent ? (3e) ----------
  // k = 'I' ou 'A' ; on complète « a est … b par f » ; quatre sortes de cartes
  STAGES: ['eq', 'eq', 'say', 'say', 'tab', 'tab', 'tab', 'crv', 'crv', 'crv'],
  iaCard(k, stage) {
    const K = FoncKit; let F, x, y, o = null, c = {};
    if (stage === 'tab') { do { o = K._tab7(); } while (o.xs.some((a, i) => o.xs.indexOf(o.ys[i]) >= 0 && o.ys[o.xs.indexOf(o.ys[i])] === a)); F = o.F; const i = LitKit._p([o.k, o.m]); x = o.xs[i]; y = o.ys[i]; c.tab = K._t7(o); }
    else if (stage === 'crv') { let p; o = K._crv(o => (p = K._pt(o)) && p[1]); F = o.F; [x, y] = p; c.fig = K.curve3(o.P, { pts: [[x, y]] }); }
    else { const p = K._pair(); F = p.F; x = p.a; y = p.b; c.pre = [stage === 'eq' ? K.tie(K._eq(F, x, y)) : LitKit._p([`${F} associe ${K._v(y)} à ${K._v(x)}`, `On part de ${K._v(x)}, on trouve ${K._v(y)}`])]; }
    const X = K._v(x), Y = K._v(y);
    return { k, stage, F, x, y, ...c, t: `Complète : ${k === 'I' ? `${Y} est … ${X}` : `${X} est … ${Y}`} par la fonction ${F}.` };
  },
  iaDeck() {
    let ks; do { ks = LitKit._mix([...'IIIIIAAAAA']); } while (ks.some((k, i) => i > 2 && [1, 2, 3].every(j => ks[i - j] === k)) || new Set(ks.slice(4, 7)).size < 2 || new Set(ks.slice(7)).size < 2);
    return ks.map((k, i) => this.iaCard(k, this.STAGES[i]));
  },
  iaWhy(c) { const K = FoncKit; return `${K.tie(K._eq(c.F, c.x, c.y))}. On part de ${K._v(c.x)} et on arrive à ${K._v(c.y)}.`; },
  // ---------- À chaque droite sa fonction (3e) ----------
  // Trois droites sur un dessin, deux formules demandées par dessin ; k = numéro de la droite
  lineDeck() {
    return Array.from({ length: CONFIG.FONC_GAMES.LINE_FIGS }, (_, i) => FoncKit._three(i > 1)).flatMap(o => LitKit._mix([0, 1, 2]).slice(0, 2).map(k => { const [a, b, n] = o.l[k]; return { k: String(k), a, b, n, fig: o.fig, t: FoncKit.tie(`Quelle droite représente la fonction f(x) = ${FoncKit.aff(a, b)} ?`) }; }));
  },
  lineWhy(c) { const K = FoncKit; return `C’est la droite (${c.n}). Elle coupe l’axe des ordonnées à la hauteur ${K._v(c.b)} et, ${K._go(c.a)}.`; }
};
