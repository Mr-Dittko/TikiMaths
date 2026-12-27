/* ===== 2 · DATA JEU « LE NOMBRE SECRET » (équations) : remonter une énigme avec les opérations inverses. Aucun DOM. =====
   Une mission : { x, ops: [{ s: '+', n: 3 }, …], values: [x, …, résultat] }. On défait toujours la dernière opération restante. */
const EqGames = {
  INV: { '+': '−', '−': '+', '×': '÷', '÷': '×' },
  SAY: { '+': n => `j’ajoute ${n}`, '−': n => `je soustrais ${n}`, '×': n => `je multiplie par ${n}`, '÷': n => `je divise par ${n}` },
  _run(v, o) { return { '+': v + o.n, '−': v - o.n, '×': v * o.n, '÷': v / o.n }[o.s]; },
  // Missions 1 et 2 : une étape ; ensuite deux étapes, dans un ordre qui change
  secret(prev) {
    const round = prev ? prev.round + 1 : 0, i = (a, b) => LitKit._int(a, b), p = a => LitKit._p(a);
    for (;;) {
      const x = i(3, 14), add = { s: p(['+', '−']), n: i(2, 9) }, mul = { s: '×', n: i(2, 9) };
      const ops = round < 2 ? [round ? mul : add] : round % 2 ? [mul, add] : [add, mul];
      const values = ops.reduce((v, o) => [...v, this._run(v[v.length - 1], o)], [x]);
      if (values.some(v => v < 2) || (ops.length > 1 && add.n === mul.n)) continue;
      const end = values[values.length - 1], text = `Je pense à un nombre : ${ops.map(o => this.SAY[o.s](o.n)).join(', puis ')}. Je trouve ${end}.`;
      return { round, x, ops, values, end, text };
    }
  },
  // Boutons proposés quand il reste `left` opérations à défaire : opérations du départ et leurs inverses
  buttons(t) {
    const all = t.ops.flatMap(o => [{ s: this.INV[o.s], n: o.n }, { s: o.s, n: o.n }]);
    if (t.ops.length === 1) { const o = t.ops[0]; all.push(...(o.s === '×' ? [{ s: '−', n: o.n }, { s: '+', n: o.n }] : [{ s: '÷', n: o.n }, { s: '×', n: o.n }])); }
    return all.sort((a, b) => a.n - b.n || '+−×÷'.indexOf(a.s) - '+−×÷'.indexOf(b.s));   // ordre fixe : il ne trahit pas la réponse
  },
  // L'élève choisit une opération : { ok, why }
  pick(t, left, b) {
    const o = t.ops[left - 1], now = t.values[left], ok = b.s === this.INV[o.s] && b.n === o.n, act = this.SAY[o.s](o.n).replace(/^j[e’] ?/, '').replace('ajoute', 'ajouter').replace('soustrais', 'soustraire').replace('multiplie', 'multiplier').replace('divise', 'diviser');
    if (ok) return { ok, why: `${now} ${b.s} ${b.n} = ${t.values[left - 1]}` };
    const early = t.ops.slice(0, left - 1).some(k => b.s === this.INV[k.s] && b.n === k.n);
    return { ok, why: early ? `Trop tôt : la dernière opération est ${act}. On la défait en premier.` : `La dernière opération est ${act}. Cherche son opération inverse.` };
  },
  verify(t) { return t.ops.map((o, k) => `${t.values[k]} ${o.s} ${o.n} = ${t.values[k + 1]}`); }
};
