/* ===== 2 · DATA/GÉNÉRATEUR « THALÈS », suite (4e : th5 à th8). Aucun DOM. Complète ThalKit (2-thal.js).
   Contenu : docs/contenu/thales_lot2.md. Pour CHERCHER si deux droites sont parallèles, on n'écrit jamais d'égalité avant de l'avoir vérifiée : on calcule séparément les deux produits en croix.
   Dessin en plus : { m: 'draw', ombre: { a, m, c, b, who, h } } = bâton [MN] et objet [BC] verticaux, ombres terminées en A (textes des longueurs ; `r` = AM ÷ AB). */
Object.assign(ThalKit, {
  // [a, b, c, d] = [SA, SC, SB, SD]. PAR : droites parallèles (a × d = b × c) ; NON : pas parallèles ; NEAR : pas parallèles, mais quotients égaux au centième
  PAR: [[2.8, 4.2, 5, 7.5], [3.6, 9, 4.4, 11], [3.5, 5, 4.9, 7], [2.4, 4, 3.6, 6], [6, 8, 7.5, 10], [3.2, 4, 5.6, 7]],
  NON: [[4.2, 6, 5.5, 8], [3.5, 6, 5.2, 9], [3, 4, 5, 7], [2.5, 4, 3.8, 6], [5, 8, 7, 11], [6, 8, 7, 9.5]],
  NEAR: [[3.5, 6, 5.2, 9], [7, 11, 9, 14], [5, 9, 9, 16], [3, 8, 8, 21], [8, 13, 13, 21]],
  // Bâton et objet vertical : [AM, AB, MN], en mètres (bâton de 1,2 à 1,9 m)
  SHADOW: [[2, 8, 1.5], [2.5, 10, 1.8], [1.5, 6, 1.6], [2, 9, 1.2], [3, 12, 1.9], [2.4, 9.6, 1.5], [2.5, 8, 1.5], [1.6, 8, 1.2]],
  THINGS: ['un arbre', 'un lampadaire', 'un mât', 'un poteau'],

  // Figure d'un test : les quatre longueurs, sans dire si les droites sont parallèles
  testTri(n, [a, b, c, d], o = {}) { const v = x => `${this._v(x)}\u00a0cm`; return { n, g: [b, d, Math.sqrt(b * b + d * d - 2 * b * d * 0.6)], k: a / b, k2: c / d, test: true, len: { p1: v(a), g1: v(b), p2: v(c), g2: v(d) }, ...o }; },
  order([S, A, B, C, D]) { return `Les points ${S}, ${A}, ${C} et ${S}, ${B}, ${D} sont alignés dans le même ordre.`; },
  _x(a, b) { return `${this._v(a)} × ${this._v(b)}`; }, _r1(v) { return Math.round(v * 100 + 1e-7) / 100; },

  // ---------- th5 : calculer avec les fractions ----------
  a5() { let q; do q = this._a5(); while (this.layout(q.figure.thal).clash); q.write.note = 'Produit en croix à refaire.'; return q; },
  _a5() {
    const n = this._names(), o = this._find(), { X, nums } = this._two(n, o), q = this._num(`${this.given(n)} Combien mesure ${X} ?`, o, `D’après le théorème de Thalès : ${nums}<br>${X} = ${this._calc(o)} = ${this._v(o.r)}`);
    q.figure = this.turn({ n, g: o.g, k: o.k, h: 130, len: this._len(o) }); return q;
  },
  // L'énoncé donne deux morceaux : u = côté coupé (0 ou 1), w = l'autre colonne ; jamais deux morceaux égaux
  _cut() { for (;;) { const o = this._pair(), [u, w] = o.i === 0 && o.j === 1 ? this._p([[0, 1], [1, 0]]) : [o.i, o.j], a = o.p[u], b = o.g[u], m = LitKit._r(b - a), c = o.p[w], d = o.g[w]; if (m !== a && m >= 1.5 && m !== c) return { ...o, u, w, a, b, m, c, d }; } },
  b5() { let q; do q = this._b5(); while (this.layout(q.figure.thal).clash); return q; },   // figure toujours lisible
  _b5() {
    const n = this._names(), o = this._cut(), N = this._N(n), { u, w, a, b, m, c, d } = o, v = x => this._v(x), E = EqKit, S = N.g[u], X = N.g[w], line = `${X} = ${this._x(b, c)} ÷ ${v(a)} = ${v(d)}`, r = x => Math.round(x * 10 + 1e-9) / 10;
    const s1 = E._num('', b, [m, Math.abs(LitKit._r(m - a)), LitKit._r(b + a)], '', 'cm'), q = E._num(`${this.given(n)} Combien mesure ${X} ?`, d, [r(m * c / a), LitKit._r(c + m), r(a * c / b)], `${S} = ${v(a)} + ${v(m)} = ${v(b)}<br>${line}`, 'cm');
    s1.write.note = 'Additionne les deux morceaux du grand côté.'; q.write.note = `Le grand côté est ${S}, pas ${N.rest[u]}.`;
    q.figure = this.turn({ n, g: o.g, k: o.k, len: { ['p' + (u + 1)]: `${v(a)} cm`, ['r' + (u + 1)]: `${v(m)} cm`, ['p' + (w + 1)]: `${v(c)} cm`, ['g' + (w + 1)]: '?' } });
    q.subs = [{ t: `D’abord, combien mesure ${S} ?`, choices: s1.choices, right: s1.answerIndex, e: `${S} = ${v(a)} + ${v(m)} = ${v(b)}`, write: s1.write }, { t: `Combien mesure ${X} ?`, choices: q.choices, right: q.answerIndex, e: `D’après le théorème de Thalès : ${this._eq([[v(a), v(b)], [v(c), X]])}<br>${line}`, write: q.write }];
    return q;
  },
  c5() {
    const n = this._names(), { u, w, a, b, m, c } = this._cut(), N = this._N(n), v = x => this._v(x), X = N.g[w], E = (x, y) => this._eq([[v(x), v(y)], [v(c), X]]);
    return LitKit._q(`${this.given(n)} On donne ${N.p[u]} = ${v(a)} cm, ${N.rest[u]} = ${v(m)} cm et ${N.p[w]} = ${v(c)} cm. Quelle égalité permet de calculer ${X} ?`, E(a, b), [E(a, m), E(m, b), E(b, a)], `Le grand côté est ${N.g[u]} : ${v(a)} + ${v(m)} = ${v(b)}`);
  },

  // ---------- th6 : montrer que deux droites sont parallèles ----------
  a6() {
    const n = this._names(), t = this._p([...this.PAR, ...this.NON]), [a, b, c, d] = t, v = x => this._v(x), [, A, B, C, D] = n;
    return { ...LitKit._q(`${this.order(n)} Quels calculs compare-t-on pour savoir si (${A}${B}) et (${C}${D}) sont parallèles ?`, `${this._x(a, d)} et ${this._x(b, c)}`, [`${this._x(a, c)} et ${this._x(b, d)}`, `${this._x(a, b)} et ${this._x(c, d)}`, `${v(a)} + ${v(d)} et ${v(b)} + ${v(c)}`], `On teste les fractions ⟦${v(a)}|${v(b)}⟧ et ⟦${v(c)}|${v(d)}⟧ : on compare leurs produits en croix.`), figure: this.turn(this.testTri(n, t)) };
  },
  // Deux étapes : un produit en croix, puis la conclusion
  _steps(n, t, choices, why) {
    const [a, b, c, d] = t, v = x => this._v(x), [, A, B, C, D] = n, P = this._r1(a * d), Q = this._r1(b * c), L = `(${A}${B}) et (${C}${D})`, s = LitKit._q('', ...choices, ''), q = EqKit._num('', P, [this._r1(a * c), this._r1(a * b), LitKit._r(a + d)], '');
    q.write.note = 'Refais la multiplication.';
    return { ...s, prompt: `${this.order(n)} Les droites ${L} sont-elles parallèles ? On calcule ${this._x(a, d)}, puis ${this._x(b, c)} = ${v(Q)}. Que peut-on conclure ?`, explain: why, figure: this.turn(this.testTri(n, t)),
      subs: [{ t: `Premier produit en croix : combien vaut ${this._x(a, d)} ?`, choices: q.choices, right: q.answerIndex, e: `${this._x(a, d)} = ${v(P)}`, write: q.write }, { t: `L’autre produit : ${this._x(b, c)} = ${v(Q)}. Que peut-on conclure ?`, choices: s.choices, right: s.answerIndex, e: why }], story: `${this.order(n)} Les droites ${L} sont-elles parallèles ?` };
  },
  b6() {
    return this._steps(this._names(), this._p(this.PAR), ['Parallèles, d’après la réciproque du théorème de Thalès', ['Parallèles, d’après le théorème de Thalès', 'Pas parallèles', 'On ne peut pas conclure']], 'Les points sont alignés dans le même ordre et les produits en croix sont égaux : d’après la réciproque du théorème de Thalès, les droites sont parallèles.');
  },
  c6() {
    const n = this._names(), N = this._N(n), u = this._p([0, 1]), w = 1 - u, ok = this._p([true, false]), [, A, B, C, D] = n, { p, g } = N, L = `(${A}${B}) et (${C}${D})`, two = `${p[u]}, ${g[u]}, ${p[w]} et ${g[w]}`, three = `${p[u]}, ${g[u]}, ${p[2]} et ${g[2]}`;
    const R = `Oui, avec ${p[u]} × ${g[w]} et ${g[u]} × ${p[w]}`, X = `Oui, avec ${p[u]} × ${g[2]} et ${g[u]} × ${p[2]}`, M = `Non, il faut aussi ${p[w]} et ${g[w]}`;
    return LitKit._q(`${this.order(n)} On connaît ${ok ? two : three}. Ces longueurs suffisent-elles pour prouver que ${L} sont parallèles ?`, ok ? R : M, ok ? [`Non, il faut aussi ${p[2]} et ${g[2]}`, `Oui, avec ${p[u]} × ${p[w]} et ${g[u]} × ${g[w]}`, 'Non, il faut un angle droit'] : [X, 'Oui, d’après la figure', 'Non, il faut un angle droit'],
      `On utilise les deux paires de côtés qui partent de ${n[0]} : ${p[0]} et ${g[0]}, puis ${p[1]} et ${g[1]}.`);
  },

  // ---------- th7 : montrer que deux droites ne sont pas parallèles ----------
  a7() {
    const n = this._names(), par = this._p([true, false, false]), t = this._p(par ? this.PAR : this.NON), [a, b, c, d] = t, v = x => this._v(x), P = v(this._r1(a * d)), Q = v(this._r1(b * c)), [, A, B, C, D] = n;
    const q = par ? LitKit._q('', `Oui : ${P} = ${Q}`, [`Non : ${v(this._r1(a * c))} ≠ ${v(this._r1(b * d))}`, `Non : ${v(a)} ≠ ${v(c)}`, 'On ne peut pas savoir'], '') : LitKit._q('', `Non : ${P} ≠ ${Q}`, [`Oui : ${P} est proche de ${Q}`, 'Oui : les points sont alignés', 'On ne peut pas savoir'], '');
    return { ...q, prompt: `${this.order(n)} Les droites (${A}${B}) et (${C}${D}) sont-elles parallèles ?`, explain: `On compare les produits en croix exacts :<br>${this._x(a, d)} = ${P}<br>${this._x(b, c)} = ${Q}`, figure: this.turn(this.testTri(n, t)) };
  },
  b7() {
    return this._steps(this._names(), this._p(this.NON), ['Pas parallèles, car les produits sont différents', ['Parallèles, car les produits sont proches', 'Parallèles, d’après la figure', 'Il manque une longueur']], 'Si les droites étaient parallèles, les produits en croix seraient égaux, d’après le théorème de Thalès. Ils sont différents : les droites ne sont pas parallèles.');
  },
  c7() {
    const t = this._p(this.NEAR), [a, b, c, d] = t, v = x => this._v(x), n = this._names(), [, A, B, C, D] = n, P = v(this._r1(a * d)), Q = v(this._r1(b * c)), z = v(Math.round(a / b * 100) / 100), who = this._p(['Nina', 'Tom', 'Lina', 'Sam']);
    return LitKit._q(`${this.order(n)} ${who} trouve à la calculatrice :<br>${v(a)} ÷ ${v(b)} ≈ ${z}<br>${v(c)} ÷ ${v(d)} ≈ ${z}<br>${who} conclut que (${A}${B}) et (${C}${D}) sont parallèles. Est-ce juste ?`, `Non, car ${P} ≠ ${Q}`, [`Oui, car ${z} = ${z}`, `Oui, car ${P} est proche de ${Q}`, 'Non, il faut un angle droit'], `Les quotients sont arrondis. Les produits en croix exacts sont différents : ${this._x(a, d)} = ${P} et ${this._x(b, c)} = ${Q}`);
  },

  // ---------- th8 : problèmes ----------
  ombre(o) { return { m: 'draw', ombre: o }; },
  _shadow() { const [a, b, c] = this._p(this.SHADOW), un = this._p(this.THINGS); return { a, b, c, m: LitKit._r(b - a), d: this._r1(b * c / a), un }; },
  _story(o) { return `Un bâton [MN] et ${o.un} [BC] sont perpendiculaires au sol. Les deux ombres s’arrêtent en A.`; },
  a8() {
    const o = this._shadow(), { a, b, c, m, d } = o, v = x => this._v(x), r = x => Math.round(x * 10 + 1e-9) / 10;
    const q = EqKit._num(`${this._story(o)} Quelle est la hauteur BC ?`, d, [LitKit._r(c + m), r(a * c / b), r(a * b / c)], `Les droites (MN) et (BC) sont parallèles, car elles sont perpendiculaires au sol.<br>BC = ${this._x(b, c)} ÷ ${v(a)} = ${v(d)}`, 'm');
    q.write.note = 'Produit en croix à refaire.'; q.figure = this.ombre({ h: 100, r: a / b, a: `${v(a)} m`, b: `${v(b)} m`, c: `${v(c)} m`, d: '?' }); return q;
  },
  b8() {
    const o = this._shadow(), { a, b, c, m, d } = o, v = x => this._v(x), r = x => Math.round(x * 10 + 1e-9) / 10, line = `BC = ${this._x(b, c)} ÷ ${v(a)} = ${v(d)}`;
    const s1 = EqKit._num('', b, [m, Math.abs(LitKit._r(m - a)), LitKit._r(b + a)], '', 'm'), q = EqKit._num(`${this._story(o)} Quelle est la hauteur BC ?`, d, [r(m * c / a), LitKit._r(c + m), r(a * c / b)], `AB = ${v(a)} + ${v(m)} = ${v(b)}<br>${line}`, 'm');
    s1.write.note = 'Additionne AM et MB.'; q.write.note = 'Le grand côté est AB, pas MB.';
    q.figure = this.ombre({ r: a / b, a: `${v(a)} m`, m: `${v(m)} m`, c: `${v(c)} m`, d: '?' });
    q.subs = [{ t: 'D’abord, combien mesure AB ?', choices: s1.choices, right: s1.answerIndex, e: `AB = ${v(a)} + ${v(m)} = ${v(b)}`, write: s1.write }, { t: 'Quelle est la hauteur BC ?', choices: q.choices, right: q.answerIndex, e: `(MN) et (BC) sont perpendiculaires au sol, donc parallèles. D’après le théorème de Thalès : ${this._eq([[v(a), v(b)], [v(c), 'BC']])}<br>${line}`, write: q.write }];
    return q;
  },
  c8() {
    const o = this._shadow(), { a, b, c } = o, v = x => this._v(x), cc = String(Math.round(c * 100));
    return LitKit._q(`${this._story(o)} On donne AM = ${v(a)} m, AB = ${v(b)} m et MN = ${cc} cm. Quel calcul donne la hauteur BC, en m ?`, `${this._x(b, c)} ÷ ${v(a)}`, [`${v(b)} × ${cc} ÷ ${v(a)}`, `${this._x(a, c)} ÷ ${v(b)}`, `${v(b)} + ${v(c)} − ${v(a)}`], `On met tout en mètres : ${cc} cm = ${v(c)} m. Puis on multiplie en diagonale et on divise par ${v(a)}.`);
  }
});
for (const kind of ['a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'thales', make() { return ThalKit.question(kind); } });
