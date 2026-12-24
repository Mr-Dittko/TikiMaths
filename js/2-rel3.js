/* ===== 2 · DATA/GÉNÉRATEUR « NOMBRES RELATIFS » 3e (leçons r16 et r17). Aucun DOM. Complète RelKit (2-rel.js, 2-rel2.js).
   Kinds : subst (r16 : carrés et substitution) · combo (r17 : calculs combinés).
   Les 4 choix ne forment jamais deux paires opposées. Corrections : docs/contenu/relatifs_lot3_corrections.md. */
Object.assign(RelKit, {
  // 4 valeurs différentes, avec au moins 3 distances à zéro différentes (pas deux paires ±)
  _fair(vals) { return new Set(vals).size === 4 && new Set(vals.map(Math.abs)).size >= 3; },
  _ex(expr) { return `⟦${expr[0]}|${expr[1]}⟧`; }
});

Object.assign(RelKit._build, {
  // o.s : structures. 1 : x² + b · 2 : −x² + b · 3 : a x + b · 4 : a (x + b)
  subst(o = {}) {
    const s = this._p(o.s || [1, 2, 3, 4]), want = this._p([-1, 1]), N = v => this._n(v), tail = b => `${b < 0 ? '−' : '+'} ${N(Math.abs(b))}`, coef = a => N(a);
    for (;;) {
      let x, a, b, R, D2, D3, expr, right, wrongs;
      if (s === 1 || s === 2) {
        x = -this._int(2, 6); b = this._p(s === 1 ? [-20, -15, -12, -8, -5, 4, 7, 10] : [-6, -4, 5, 10, 15, 20, 30]);
        const sq = s === 1 ? x * x : -x * x;
        R = sq + b; D2 = -sq + b; D3 = (s === 1 ? 2 : -2) * x + b;
        const m = s === 1 ? '' : '−';
        expr = `${m}x² ${tail(b)}`; right = `${m}(${N(x)})² ${tail(b)}`;
        wrongs = [`${s === 1 ? '−' : ''}(${N(x)})² ${tail(b)}`, `${m}2 × (${N(x)}) ${tail(b)}`];
      } else if (s === 3) {
        a = this._p([-5, -4, -3, 2, 3, 4, 5]); x = -this._int(2, 6); b = this._p([-9, -6, -4, 3, 5, 8, 12]);
        R = a * x + b; D2 = -a * x + b; D3 = a + x + b;
        expr = `${coef(a)}x ${tail(b)}`; right = `${N(a)} × (${N(x)}) ${tail(b)}`;
        wrongs = [`${N(a)} + (${N(x)}) ${tail(b)}`, `${N(a)} × ${N(Math.abs(x))} ${tail(b)}`];
      } else {
        a = this._p([-4, -3, -2, 2, 3, 4]); x = -this._int(3, 7); b = this._p([-3, -2, 2, 3, 5, 8, 9]);
        if (Math.abs(x + b) < 2) continue;
        R = a * (x + b); D2 = a * x + b; D3 = a * (x - b);
        expr = `${coef(a)}(x ${tail(b)})`; right = `${N(a)} × (${N(x)} ${tail(b)})`;
        wrongs = [`${N(a)} × (${N(x)}) ${tail(b)}`, `${N(a)} + (${N(x)} ${tail(b)})`];
      }
      if (!R || this._sg(R) !== want || !this._fair([R, -R, D2, D3])) continue;
      const q = { prompt: this._p([`Calcule la valeur de ${expr} pour x = ${N(x)}.`, `On remplace x par ${N(x)} dans ${expr}. Quelle valeur obtient-on ?`]), ...this._num(R, [-R, D2, D3]),
        explain: `On écrit ${right} : les parenthèses gardent le signe. On obtient ${N(R)}.` };
      q.subs = [this._sub(`Comment écrit-on le calcul quand x = ${N(x)} ?`, right, wrongs, `On place ${N(x)} entre parenthèses : ${right}.`), this._last('Quel est le résultat ?', q)];
      return q;
    }
  },

  // o.v : 1 = barre de fraction · 2 = enchaînement de trois opérations
  combo(o = {}) {
    const way = o.v || this._p([1, 2]), want = this._p([-1, 1]), N = v => this._n(v), p = v => this._neg(v), V = [-6, -5, -4, -3, -2, 2, 3, 4, 5];
    for (;;) {
      if (way === 1) {
        const Q = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), den = this._p([-5, -4, -3, -2, 2, 3, 4, 5]), D = this._int(2, 8), C = den + D, U = Q * den, A = this._int(-18, 12), B = U - A;
        if (this._sg(Q) !== want || (Q > 0 && den > 0) || C < -6 || C > 6 || !A || !B || Math.abs(B) > 20 || (A > 0 && B > 0)) continue;
        const half = (A - B) / den, D2 = half !== 0 && Number.isInteger(half * 2) ? half : Q + this._p([-2, -1, 1, 2]), D3 = Q + this._p([-3, -2, 2, 3]);
        if (!D2 || !D3 || !this._fair([Q, -Q, D2, D3])) continue;
        const num = `${N(A)} + ${p(B)}`, dn = `${N(C)} − ${D}`;
        const q = { prompt: `Calcule sans calculatrice : ${this._ex([num, dn])}.`, ...this._num(Q, [-Q, D2, D3]),
          explain: `Numérateur : ${N(U)}. Dénominateur : ${N(den)}. Quotient : ${this._par(U)} ÷ ${this._par(den)} = ${N(Q)}.` };
        q.subs = [this._sub('Combien vaut le numérateur ?', N(U), [N(-U), N(A - B), N(U + 2), N(U - 2)], `${num} = ${N(U)}.`),
          this._sub('Combien vaut le dénominateur ?', N(den), [N(-den), N(C + D), N(den + 1), N(den - 1)], `${dn} = ${N(den)}.`), this._last('Quel est le quotient ?', q)];
        return q;
      }
      const a = this._p(V), b = this._p(V), c = this._p(V), d = this._p(V);
      if ([a, b, c, d].filter(v => v < 0).length < 2) continue;
      const par = Math.random() < 0.5;
      let R, D2, D3, expr, first, value;
      if (par) {
        value = a + b; if (Math.abs(value) < 2) continue;
        R = value * c + d; D2 = value * c - d; D3 = a + b * c + d; first = `${N(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}`; expr = `(${first}) × ${p(c)} + ${p(d)}`;
      } else {
        value = a * b; R = value - c * d; D2 = value + c * d; D3 = (value - c) * d; first = `${N(a)} × ${p(b)}`; expr = `${first} − ${p(c)} × ${p(d)}`;
      }
      if (!R || this._sg(R) !== want || !this._fair([R, -R, D2, D3])) continue;
      const q = { prompt: `Calcule sans calculatrice : ${expr}.`, ...this._num(R, [-R, D2, D3]),
        explain: `On calcule d’abord ${par ? 'les parenthèses' : 'les produits'}, puis on termine : ${N(R)}.` };
      q.subs = [this._sub(`Que vaut ${first} ?`, N(value), [N(-value), N(value + 1), N(value - 1), N(value + 2)], `${first} = ${N(value)}.`), this._last('Quel est le résultat final ?', q)];
      return q;
    }
  }
});

for (const [diff, kind] of [['medium', 'subst'], ['hard', 'combo']])
  ExerciseGenerators.KINDS[diff].push({ grade: 4, cat: 'relatif', make() { return RelKit.question(kind); } });
