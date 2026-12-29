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
  }
};
