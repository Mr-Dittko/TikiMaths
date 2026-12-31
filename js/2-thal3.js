/* ===== 2 · DATA/GÉNÉRATEUR « THALÈS », fin (3e : th9 à th12, papillon et brevet). Aucun DOM. Complète ThalKit (2-thal.js, 2-thal2.js).
   Contenu : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. Papillon : { thal: { fly: true, … } }, noms [S, P1, P2, G1, G2] avec P1, S, G1 alignés et P2, S, G2 alignés. `code: true` = angles droits en P1 et G1. */
Object.assign(ThalKit, {
  alignF([S, A, B, C, D]) { return `Les points ${A}, ${S}, ${C} et ${B}, ${S}, ${D} sont alignés.`; },
  givenF(n) { return `${this.alignF(n)} ${this.para(n)}`; },
  orderF([S, A, B, C, D]) { return `Les points ${A}, ${S}, ${C} et ${B}, ${S}, ${D} sont alignés dans le même ordre.`; },
  _plainF(n) { return this.turn({ n, g: this._p([[9, 10, 8], [10, 9, 11], [9, 9, 12]]), k: this._p([0.6, 0.7]), fly: true }); },
  // Tests des exercices : sans les nombres des exemples et du quiz de th11
  _parF() { return this.PAR.filter(t => t[0] !== 3.6); }, _nonF() { return this.NON.filter(t => t[0] !== 3.5); },

  // ---------- th9 : reconnaître le papillon ----------
  a9() {
    const n = this._names(), { p, g } = this._N(n), j = this._p([0, 1, 2]), b = x => `[${x}]`, up = this._p([true, false]), [from, to] = up ? [p, g] : [g, p], S = n[0];
    return { ...LitKit._q(`${this.givenF(n)} Quel côté correspond au côté ${b(from[j])} ?`, b(to[j]), (j === 2 ? [to[0], to[1], from[0]] : [to[1 - j], to[2], from[1 - j]]).map(b), j === 2 ? `Les deux côtés parallèles se correspondent : ${b(from[2])} et ${b(to[2])}.` : `On suit la droite qui passe par ${S} : ${b(from[j])} et ${b(to[j])} sont sur la même droite.`), figure: this._plainF(n) };
  },
  _eqs(n) {
    const { p, g } = this._N(n), [S, A, B, C, D] = n, o = this._p([[0, 1, 2], [1, 0, 2], [2, 0, 1], [0, 2, 1]]), flip = o[1], cols = p.map((x, i) => [x, g[i]]), E = l => this._eq(o.map(i => l[i]));
    return [E(cols), [E([[p[0], g[1]], [p[1], g[0]], cols[2]]), E(cols.map((c, i) => (i === flip ? [c[1], c[0]] : c))), E([[p[0], A + C], [p[1], B + D], cols[2]])]];
  },
  b9() {
    const n = this._names(), [ok, no] = this._eqs(n);
    return { ...LitKit._q(`${this.givenF(n)} D’après le théorème de Thalès, quelle égalité est juste ?`, ok, no, `On suit chaque droite qui passe par ${n[0]}. Le même triangle reste au numérateur dans les trois fractions.`), figure: this._plainF(n) };
  },
  c9() {
    const n = this._names(), [ok, no] = this._eqs(n);
    return LitKit._q(`${this.givenF(n)} D’après le théorème de Thalès, quelle égalité est juste ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, ok, no, `On suit chaque droite qui passe par ${n[0]}. Le même triangle reste au numérateur dans les trois fractions.`);
  },

  // ---------- th10 : calculer dans un papillon ----------
  _clear(k) { let q; do q = this[k](); while (this.layout(q.figure.thal).clash); return q; },   // figure toujours lisible
  a10() { return this._clear('_a10'); }, b10() { return this._clear('_b10'); },
  _a10() {
    const n = this._names(), o = this._find(), { X, nums } = this._two(n, o), q = this._num(`${this.givenF(n)} Combien mesure ${X} ?`, o, `D’après le théorème de Thalès : ${nums}<br>${X} = ${this._calc(o)} = ${this._v(o.r)}`);
    q.write.note = 'Produit en croix à refaire.'; q.figure = this.turn({ n, g: o.g, k: o.k, fly: true, h: 150, len: this._len(o) }); return q;
  },
  _b10() {
    const n = this._names(), o = this._find(), { X, nums } = this._two(n, o), v = x => this._v(x), a = v(o.p[o.e]), b = v(o.g[o.e]), x = o.big ? v(o.p[o.c]) : X, y = o.big ? X : v(o.g[o.c]), line = `${X} = ${this._calc(o)} = ${v(o.r)}`;
    const s = LitKit._q('', this._eq([[a, b], [x, y]]), [this._eq([[a, b], [y, x]]), this._eq([[b, a], [x, y]]), this._eq([[a, x], [y, b]])], ''), q = this._num(`${this.givenF(n)} Combien mesure ${X} ?`, o, `D’après le théorème de Thalès : ${nums}<br>${line}`);
    q.write.note = 'Produit en croix à refaire.'; q.figure = this.turn({ n, g: o.g, k: o.k, fly: true, h: 150, len: this._len(o) });
    q.subs = [{ t: `Quelle égalité permet de calculer ${X} ?`, choices: s.choices, right: s.answerIndex, e: `Le triangle ${n[0]}${n[1]}${n[2]} est au numérateur dans les deux fractions : ${nums}` }, { t: `Combien mesure ${X} ?`, choices: q.choices, right: q.answerIndex, e: line, write: q.write }];
    return q;
  },
  c10() {
    const n = this._names(), o = this._find(), N = this._N(n), X = (o.big ? N.g : N.p)[o.c], v = x => this._v(x), { m, q, d } = o, L = this._len(o), said = Object.keys(L).filter(k => L[k] !== '?').map(k => `${N[k[0]][k[1] - 1]} = ${L[k]}`);
    return LitKit._q(`${this.givenF(n)} On donne ${said[0]}, ${said[1]} et ${said[2]}. Quel calcul donne ${X} ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, this._calc(o), [`${v(q)} × ${v(d)} ÷ ${v(m)}`, `${v(m)} × ${v(d)} ÷ ${v(q)}`, `${v(m)} + ${v(q)} − ${v(d)}`], `D’après le théorème de Thalès : ${this._two(n, o).nums}`);
  },

  // ---------- th11 : parallèles ou non, dans un papillon ----------
  a11() {
    const n = this._names(), par = this._p([true, false]), t = this._p(par ? this._parF() : this._nonF()), [a, b, c, d] = t, v = x => this._v(x), P = v(this._r1(a * d)), Q = v(this._r1(b * c)), [, A, B, C, D] = n;
    const q = par ? LitKit._q('', `Oui : ${P} = ${Q}`, [`Non : ${v(this._r1(a * c))} ≠ ${v(this._r1(b * d))}`, `Non : ${n[0]} est entre ${A} et ${C}`, 'On ne peut pas savoir'], '') : LitKit._q('', `Non : ${P} ≠ ${Q}`, [`Oui : ${P} est proche de ${Q}`, 'Oui : les points sont alignés', 'On ne peut pas savoir'], '');
    return { ...q, prompt: `${this.orderF(n)} Les droites (${A}${B}) et (${C}${D}) sont-elles parallèles ?`, explain: `On compare les produits en croix exacts :<br>${this._x(a, d)} = ${P}<br>${this._x(b, c)} = ${Q}`, figure: this.turn(this.testTri(n, t, { fly: true })) };
  },
  b11() {
    const n = this._names(), par = this._p([true, false]), t = this._p(par ? this._parF() : this._nonF()), [a, b, c, d] = t, v = x => this._v(x), [, A, B, C, D] = n, P = this._r1(a * d), Q = this._r1(b * c), L = `(${A}${B}) et (${C}${D})`;
    const l = ['Parallèles, d’après la réciproque du théorème de Thalès', 'Pas parallèles, d’après le théorème de Thalès'], s = LitKit._q('', l[par ? 0 : 1], [l[par ? 1 : 0], 'Perpendiculaires', 'Il manque une longueur'], ''), q = EqKit._num('', P, [this._r1(a * c), this._r1(a * b), LitKit._r(a + d)], '');
    const why = par ? 'Les produits en croix sont égaux et les points sont alignés dans le même ordre : d’après la réciproque du théorème de Thalès, les droites sont parallèles.' : `Les produits en croix sont différents : ${v(P)} ≠ ${v(Q)}. D’après le théorème de Thalès, les droites ne sont pas parallèles.`;
    q.write.note = 'Refais la multiplication.';
    return { ...s, prompt: `${this.orderF(n)} On calcule ${this._x(a, d)}, puis ${this._x(b, c)} = ${v(Q)}. Que peut-on dire des droites ${L} ?`, explain: why, figure: this.turn(this.testTri(n, t, { fly: true })),
      subs: [{ t: `Premier produit en croix : combien vaut ${this._x(a, d)} ?`, choices: q.choices, right: q.answerIndex, e: `${this._x(a, d)} = ${v(P)}`, write: q.write }, { t: `L’autre produit : ${this._x(b, c)} = ${v(Q)}. Que peut-on dire des droites ${L} ?`, choices: s.choices, right: s.answerIndex, e: why }] };
  },
  // L'ordre des points compte : S entre P1 et G1, mais P2 et G2 parfois du même côté de S
  c11() {
    const n = this._names(), ok = this._p([true, false]), [S, A, B, C, D] = n, [a, b, c, d] = this._p(this.PAR), z = this._v(this._r1(a * d));
    return LitKit._q(`${S} est entre ${A} et ${C}. ${ok ? `${S} est entre ${B} et ${D}` : `${B} est entre ${S} et ${D}`}. Les produits en croix de ⟦${S}${A}|${S}${C}⟧ et ⟦${S}${B}|${S}${D}⟧ sont égaux à ${z}. Les droites (${A}${B}) et (${C}${D}) sont-elles parallèles ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, ok ? 'Oui, d’après la réciproque du théorème de Thalès' : 'Non, les points ne sont pas alignés dans le même ordre',
      ok ? [`Non, car ${S} est entre ${A} et ${C}`, 'Non, il faudrait un angle droit', 'On ne peut pas savoir'] : ['Oui, d’après la réciproque du théorème de Thalès', 'Oui, car les produits sont égaux', 'On ne peut pas savoir'], ok ? `Les points ${A}, ${S}, ${C} et ${B}, ${S}, ${D} sont alignés dans le même ordre et les produits en croix sont égaux.` : `Sur une droite, ${S} est entre les deux autres points. Sur l’autre droite, il ne l’est pas : la réciproque ne s’applique pas.`);
  },

  // ---------- th12 : problèmes de brevet ----------
  TOOLS: ['Le théorème de Thalès', 'La réciproque du théorème de Thalès', 'Le théorème de Pythagore', 'La réciproque du théorème de Pythagore', 'Deux angles droits sur la même droite'],
  a12() {
    const n = this._names(), fly = this._p([true, false]), k = this._p([0, 1, 2, 3, 4]), [S, A, B, C, D] = n, al = fly ? this.alignF(n) : this.align(n), T = S + C + D;
    const [say, why] = [[`${al} ${this.para(n)} On connaît ${S}${A}, ${S}${C} et ${A}${B}. On veut calculer ${C}${D}.`, 'Points alignés, droites parallèles, une longueur à calculer : c’est le théorème de Thalès.'],
      [`${al.replace('alignés.', 'alignés dans le même ordre.')} On connaît ${S}${A}, ${S}${C}, ${S}${B} et ${S}${D}. On veut prouver que (${A}${B}) et (${C}${D}) sont parallèles.`, 'On connaît quatre longueurs : on compare les produits en croix, puis on utilise la réciproque du théorème de Thalès.'],
      [`Le triangle ${T} est rectangle en ${C}. On connaît ${S}${C} et ${C}${D}. On veut calculer ${S}${D}.`, 'Triangle rectangle, une longueur à calculer : c’est le théorème de Pythagore.'],
      [`On connaît les trois côtés du triangle ${T}. On veut prouver qu’il est rectangle en ${C}.`, 'Trois côtés connus, un angle droit à prouver : c’est la réciproque du théorème de Pythagore.'],
      [`Les droites (${A}${B}) et (${C}${D}) sont perpendiculaires à la droite (${A}${C}). On veut prouver qu’elles sont parallèles.`, 'Deux droites perpendiculaires à une même droite sont parallèles.']][k];
    return LitKit._q(`${say} Que faut-il utiliser ?`, this.TOOLS[k], LitKit._mix(this.TOOLS.filter((_, i) => i !== k)).slice(0, 3), why);
  },
  // Triangles rectangles à trois côtés simples : [côté sur la droite, autre côté de l'angle droit, hypoténuse], petit puis grand
  RIGHT: [[3, 4, 5, [1, 1.5, 2, 2.5, 3]], [5, 12, 13, [0.5, 1]], [8, 15, 17, [0.5, 1]]],
  _right() {
    for (;;) { const [x, y, z, ks] = this._p(this.RIGHT), i = EqKit._i(0, ks.length - 2), j = EqKit._i(i + 1, ks.length - 1), sw = this._p([true, false]), [u, w] = sw ? [x, y] : [y, x], a = u * ks[i], b = u * ks[j], c = w * ks[i], d = w * ks[j];
      if (new Set([a, b, c, d]).size === 4) return { a, b, c, d, z: z * ks[j], k: ks[i] / ks[j] }; }
  },
  b12() { return this._clear('_b12'); },
  _b12() {
    const n = this._names(), o = this._right(), { a, b, c, d, z } = o, v = x => this._v(x), fly = this._p([true, false]), [S, A, B, C, D] = n, X = C + D, Y = S + D, al = fly ? this.alignF(n) : this.align(n), r = x => Math.round(x * 10 + 1e-9) / 10, sq = this._r1(b * b + d * d);
    const perp = `Les droites (${A}${B}) et (${C}${D}) sont perpendiculaires à (${S}${C}).`, s = LitKit._q('', 'Elles sont perpendiculaires à la même droite', ['La figure le montre', 'Les points sont alignés', 'Elles ont la même longueur'], '');
    const t = EqKit._num('', d, [r(a * c / b), LitKit._r(c + b - a), r(a * b / c)], '', 'cm'), line = `${X} = ${this._x(b, c)} ÷ ${v(a)} = ${v(d)}`, py = `${Y}² = ${v(b)}² + ${v(d)}² = ${v(sq)}<br>${Y} = ${v(z)}`;
    const q = EqKit._num(`${al} ${perp} Combien mesure ${Y} ?`, z, [LitKit._r(b + d), sq, r(Math.sqrt(Math.abs(b * b - d * d)))], `Thalès : ${line}<br>Pythagore : ${py}`, 'cm');
    t.write.note = 'Produit en croix à refaire.'; q.write.note = 'Additionne les carrés, puis prends la racine carrée.';
    q.figure = this.turn({ n, g: [b, z, d], k: o.k, fly, code: true, h: 150, len: { p1: `${v(a)} cm`, g1: `${v(b)} cm`, p3: `${v(c)} cm` } });
    q.subs = [{ t: `Pourquoi (${A}${B}) et (${C}${D}) sont-elles parallèles ?`, choices: s.choices, right: s.answerIndex, e: 'Deux droites perpendiculaires à une même droite sont parallèles.' }, { t: `Thalès : combien mesure ${X} ?`, choices: t.choices, right: t.answerIndex, e: `D’après le théorème de Thalès : ${this._eq([[v(a), v(b)], [v(c), X]])}<br>${line}`, write: t.write },
      { t: `${X} = ${v(d)} cm. Pythagore : combien mesure ${Y} ?`, choices: q.choices, right: q.answerIndex, e: `Le triangle ${S}${C}${D} est rectangle en ${C}.<br>${py}`, write: q.write }];
    return q;
  },
  c12() {
    const n = this._names(), { b, d, z } = this._right(), v = x => this._v(x), [S, , , C, D] = n, sq = this._r1(b * b + d * d), q = EqKit._num(`Le triangle ${S}${C}${D} est rectangle en ${C}. L’énoncé donne ${S}${C} = ${v(b)} cm. Avec le théorème de Thalès, on a trouvé ${C}${D} = ${v(d)} cm. Combien mesure ${S}${D} ?`, z, [LitKit._r(b + d), sq, Math.round(Math.sqrt(Math.abs(b * b - d * d)) * 10) / 10], `Théorème de Pythagore :<br>${S}${D}² = ${v(b)}² + ${v(d)}² = ${v(sq)}<br>${S}${D} = ${v(z)}`, 'cm');
    return q;
  }
});
for (const kind of ['a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'a11', 'b11', 'c11', 'a12', 'b12', 'c12']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'thales', make() { return ThalKit.question(kind); } });
