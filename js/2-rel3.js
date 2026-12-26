/* ===== 2 · DATA/GÉNÉRATEUR « NOMBRES RELATIFS » 3e (leçons r16 à r18). Aucun DOM. Complète RelKit (2-rel.js, 2-rel2.js).
   Kinds : subst (r16 : carrés et substitution) · combo (r17 : calculs combinés) · progLin, progSq, progSelf (r18 : programmes de calcul du brevet).
   Les 4 choix ne forment jamais deux paires opposées. Corrections : docs/contenu/relatifs_lot3_corrections.md. */
Object.assign(RelKit, {
  // 4 valeurs différentes, avec au moins 3 distances à zéro différentes (pas deux paires ±)
  _fair(vals) { return new Set(vals).size === 4 && new Set(vals.map(Math.abs)).size >= 3; },
  // Programme de calcul du brevet. steps : [consigne, calcul écrit, valeur, erreur de l'étape] ; src : source du sujet, sinon « Type brevet »
  _program(x, steps, wrongs, src) {
    const R = steps[steps.length - 1][2], list = steps.map(s => s[0]);
    const q = { prompt: `${src ? '' : 'Type brevet. '}On choisit le nombre ${this._n(x)}. Programme : ${list.slice(0, -1).join(', ')}, puis ${list[list.length - 1]}. Quel résultat obtient-on ?${src ? `<br><em>(Brevet, ${src})</em>` : ''}`,
      ...this._num(R, [...wrongs, R + 2, R - 2]), explain: `${steps.map(s => `${s[1]} = ${this._n(s[2])}`).join(' ; ')}.` };
    // chaque étape rappelle le résultat précédent (et le nombre de départ) : l'énoncé peut être replié faute de place
    const say = i => `Étape ${i + 1} : ${i ? `on a ${this._n(steps[i - 1][2])}, ` : `on part de ${this._n(x)}, `}${steps[i][0].replace('départ', `départ (${this._n(x)})`)}.`;
    q.subs = steps.map(([, c, v, bad], i) => (i === steps.length - 1 ? this._last(`${say(i)} Quel est le résultat final ?`, q) : this._sub(`${say(i)} Quel résultat obtient-on ?`, this._n(v), [bad, -v, v + 1, v - 1, v + 2].map(w => this._n(w)), `${c} = ${this._n(v)}.`)));
    q.subs[q.subs.length - 1].e = `${steps[steps.length - 1][1]} = ${this._n(R)}.`;
    return q;
  },
  _ex(expr) { return `⟦${expr[0]}|${expr[1]}⟧`; }
});

Object.assign(RelKit._build, {
  // r18 : o.exam = l'énoncé du sujet, sinon le même modèle avec d'autres nombres. Sources : docs/contenu/relatifs_brevet.md
  progLin(o = {}) {   // multiplier par a, ajouter b, multiplier par c
    const N = v => this._n(v), p = v => this._neg(v), E = o.exam;
    let x, a, b, c, u, R;
    do { [x, a, b, c] = E ? [-2, -2, 4, 4] : [this._p([-5, -4, -3, -2, 3]), this._p([-4, -3, -2, 2]), this._p([-7, -5, 1, 4, 6, 9]), this._p([-3, -2, 2, 3, 5])]; u = x * a; R = (u + b) * c; } while (!R || (x > 0 && a > 0) || Math.abs(R) < 2);
    return this._program(x, [[`multiplier par ${N(a)}`, `${N(x)} × ${p(a)}`, u, x + a], [`ajouter ${N(b)}`, `${N(u)} + ${p(b)}`, u + b, u - b], [`multiplier par ${N(c)}`, `${N(u + b)} × ${p(c)}`, R, u + b + c]],
      [(-u + b) * c, u + b * c, -R], E && 'Centres étrangers, juin 2025');
  },
  progSq(o = {}) {   // carré, multiplier par a, ajouter b, multiplier par c, soustraire d
    const N = v => this._n(v), E = o.exam;
    const [x, a, b, c, d] = E ? [-2, 5, 4, 2, 8] : [-this._int(2, 5), this._p([2, 3, 4]), this._int(1, 6), 2, this._p([3, 5, 7, 10])], s = x * x, u = s * a, v = u + b, w = v * c, R = w - d;
    return this._program(x, [['calculer son carré', `(${N(x)})²`, s, 2 * x], [`multiplier par ${a}`, `${s} × ${a}`, u, s + a], [`ajouter ${b}`, `${u} + ${b}`, v, u - b], [`multiplier par ${c}`, `${v} × ${c}`, w, v + c], [`${E ? 'enlever' : 'soustraire'} ${d}`, `${w} − ${d}`, R, w + d]],
      [(-u + b) * c - d, u * c + b - d, (2 * x * a + b) * c - d], E && 'Asie, juin 2023');
  },
  progSelf(o = {}) {   // multiplier par a, ajouter b, diviser par a, soustraire le nombre de départ : toujours b ÷ a
    const N = v => this._n(v), E = o.exam;
    const a = E ? 3 : this._p([2, 3, 4, 5]), k = E ? 5 : this._p([-3, -2, 2, 3, 4, 6]), x = E ? -2 : -this._int(2, 6), b = a * k, u = x * a, v = u + b, w = x + k;
    return this._program(x, [[`multiplier par ${a}`, `${N(x)} × ${a}`, u, x + a], [`ajouter ${N(b)}`, `${N(u)} + ${this._neg(b)}`, v, u - b], [`diviser par ${a}`, `${N(v)} ÷ ${a}`, w, v - a], ['soustraire le nombre de départ', `${N(w)} − (${N(x)})`, k, w + x]],
      [w + x, -k, w], E && 'Amérique du Nord, juin 2025');
  },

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
  ExerciseGenerators.KINDS[diff].push({ grade: 4, cat: 'relatif', make() { return RelKit.tied(kind); } });
