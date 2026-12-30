/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 4e, an21 à an24 (triangles égaux, cas d'égalité, preuves, polygones avec Scratch). Aucun DOM. Complète AngKit. Notes : docs/contenu/angles_triangles_quadrilateres_lot5.md ===== */
Object.assign(AngKit, {
  // ---------- figures ----------
  _tri3(lo = 38) { const [p, q] = this._three(lo), s = d => Math.sin(d * Math.PI / 180), r = 180 - p - q, b = 10 * s(q) / s(r); return [[0, 0], [10, 0], this._at([0, 0], p, b)]; },
  _dir(p, q) { return Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; },
  // Arc de l'angle de sommet v, entre les points p et q
  _arc(v, p, q, o) { let f = this._dir(v, p), t = this._dir(v, q); if (((t - f) % 360 + 360) % 360 > 180) [f, t] = [t, f]; return { v, from: f, to: f + ((t - f) % 360 + 360) % 360, r: 20, ...o }; },
  /* Deux triangles superposables côte à côte : n1[i] correspond à n2[i]. k = codage des côtés [01, 12, 20], a = codage des angles aux sommets 0, 1, 2 */
  two(n1, n2, T, { r1 = 0, r2 = 0, flip = false, k = [], a = [], ...o }) {
    const turn = (P, r, f) => { const [x, y] = this._at([0, 0], r, 1); return P.map(([u, v]) => { const w = f ? -u : u; return [w * x - v * y, w * y + v * x]; }); }, lo = (P, i) => Math.min(...P.map(p => p[i])), hi = (P, i) => Math.max(...P.map(p => p[i])), A = turn(T, r1, false), B0 = turn(T, r2, flip), dx = hi(A, 0) - lo(B0, 0) + 5, dy = (hi(A, 1) + lo(A, 1) - hi(B0, 1) - lo(B0, 1)) / 2, B = B0.map(([x, y]) => [x + dx, y + dy]);
    const one = (n, P) => ({ s: [0, 1, 2].map(i => [n[i], n[(i + 1) % 3], { c: 'gs gn', k: k[i] }]), r: [0, 1, 2].filter(i => a[i]).map(i => this._arc(P[i], P[(i + 1) % 3], P[(i + 2) % 3], { k: a[i] })) }), X = one(n1, A), Y = one(n2, B);
    return this.fig({ pts: Object.fromEntries([...n1.map((c, i) => [c, A[i]]), ...n2.map((c, i) => [c, B[i]])]), segs: [...X.s, ...Y.s], arcs: [...X.r, ...Y.r], bw: 235, bh: 118, ...o, info: { n1, n2, k, a, A, B } });
  },
  CASE: { sss: 'Trois côtés', sas: 'Deux côtés et l’angle compris', asa: 'Un côté et ses deux angles', no: 'On ne peut pas savoir' },
  WHY: { sss: 'Les trois côtés sont égaux deux à deux.', sas: 'L’angle est formé par les deux côtés connus.', asa: 'Les deux angles sont aux extrémités du côté connu.', aaa: 'Avec trois angles, la taille peut changer.', ssa: 'L’angle n’est pas compris entre les deux côtés connus.' },
  // Codage d'un cas, à partir du sommet i
  _codes(c, i = 0) { const k = [0, 0, 0], a = [0, 0, 0], j = (i + 1) % 3, l = (i + 2) % 3; if (c === 'sss') return { k: [1, 2, 3], a }; if (c === 'aaa') return { k, a: [1, 2, 3] }; if (c === 'sas') { k[i] = 1; k[l] = 2; a[i] = 1; } if (c === 'asa') { k[i] = 1; a[i] = 1; a[j] = 2; } if (c === 'ssa') { k[i] = 1; k[j] = 2; a[i] = 1; } return { k, a }; },
  _says(n, { k, a }) { return [...[1, 2, 3].flatMap(m => k.map((x, i) => (x === m ? `[${n[i]}${n[(i + 1) % 3]}]` : '')).filter(Boolean)), ...[1, 2, 3].flatMap(m => a.map((x, i) => (x === m ? `angle de sommet ${n[i]}` : '')).filter(Boolean))].join(', '); },
  _size3(T) { const l = [0, 1, 2].map(i => Math.hypot(T[i][0] - T[(i + 1) % 3][0], T[i][1] - T[(i + 1) % 3][1])), g = [0, 1, 2].map(i => { const [a, b, c] = [l[i], l[(i + 1) % 3], l[(i + 2) % 3]]; return Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180 / Math.PI; }); return [l, g]; },
  // « Deux côtés et un angle non compris » : sommets i pour lesquels il existe vraiment deux triangles différents (le côté opposé à l'angle est le plus court des deux)
  _free(l, g) { return [0, 1, 2].filter(i => l[(i + 1) % 3] < 0.94 * l[i] && Math.abs(g[(i + 2) % 3] - 90) > 8); },
  _pick3(c) { for (;;) { const r = this._real(), F = c === 'ssa' ? this._free(r.l, r.g) : [0, 1, 2]; if (F.length) return { ...r, i: this._p(F) }; } },
  _twins(c, o = {}) {
    let n, C; const f = this._fit(() => { n = this._names(6); let T, i = this._int(0, 2); if (c === 'ssa') do { T = this._tri3(); const F = this._free(...this._size3(T)); i = F.length ? this._p(F) : -1; } while (i < 0); else T = this._tri3(); C = this._codes(c, i); const [A, B] = [n.slice(0, 3), n.slice(3)]; return this.two(A, B, T, { ...C, r1: this._p([0, 10, -12, 180, 90]), r2: this._p([35, -40, 75, 160, 200, 120]), flip: Math.random() < 0.4, ...o, alt: `Triangles ${A.join('')} et ${B.join('')}. Même codage, dans cet ordre : ${this._says(A, C)} ; ${this._says(B, C)}.` }); });
    return { f, A: n.slice(0, 3), B: n.slice(3), C };
  },
  // Mêmes angles, tailles différentes : (MN) parallèle à (BC)
  small(n = ['A', 'B', 'C', 'M', 'N'], o) { const [A, B, C, M, N] = n, P = [[3.4, 7.6], [0, 0], [11, 0]], t = 0.55, m = i => [P[0][0] + t * (P[i][0] - P[0][0]), P[0][1] + t * (P[i][1] - P[0][1])], p = { [A]: P[0], [B]: P[1], [C]: P[2], [M]: m(1), [N]: m(2) }, S = { c: 'gs gn' }; return this.fig({ pts: p, segs: [[A, M, S], [M, B, S], [B, C, S], [C, N, S], [N, A, S], [M, N, { c: 'gl' }]], arcs: [this._arc(p[A], p[B], p[C], { k: 1 }), this._arc(p[B], p[A], p[C], { k: 2 }), this._arc(p[C], p[A], p[B], { k: 3, r: 26 }), this._arc(p[M], p[A], p[N], { k: 2 }), this._arc(p[N], p[A], p[M], { k: 3, r: 26 })], bw: 220, bh: 128, alt: `Triangle ${A}${B}${C}. Un segment [${M}${N}], parallèle à [${B}${C}], forme un petit triangle ${A}${M}${N}. Les deux triangles ont les mêmes angles, mais pas la même taille.`, ...o }); },
  // Même côté [AB], même angle en A, BC = BD : deux triangles différents
  swing(n = ['A', 'B', 'C', 'D'], o) { const [A, B, C, D] = n, p = { [A]: [0, 0], [B]: [6.4, 5], [C]: [3.6, 0], [D]: [9.2, 0] }, S = { c: 'gs gn' }; return this.fig({ pts: p, segs: [[A, B, S], [A, C, S], [C, D, S], [B, C, { c: 'gl', k: 1 }], [B, D, { c: 'gl', k: 1 }]], arcs: [this._arc(p[A], p[B], p[C], { r: 28 })], bw: 215, bh: 118, alt: `Les triangles ${A}${B}${C} et ${A}${B}${D} ont le côté [${A}${B}] et l’angle de sommet ${A} en commun. ${B}${C} et ${B}${D} sont égaux. Pourtant, ${A}${B}${D} est plus grand que ${A}${B}${C}.`, ...o }); },
  _choose(t, r, all, e) { const q = this._pick(r, all, e); return { t, choices: q.choices, right: q.answerIndex, e }; },

  // ---------- an21 : reconnaître des triangles égaux ----------
  _perms: l => [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => l[i])),
  a21() {
    const { f, A, B } = this._twins('sss'), w = l => A.map((x, i) => `${x}\u00a0et\u00a0${l[i]}`).join(', '), all = this._perms(B).map(w);
    return { ...this._ask('Ces triangles sont égaux. Quels sommets se correspondent ?', w(B), all, `[${A[0]}${A[1]}] et [${B[0]}${B[1]}] portent la même marque. Je fais pareil avec les autres côtés.`), figure: f };
  },
  b21() {
    const { f, A, B } = this._twins('sss'), L = `Les triangles ${A.join('')} et ${this._mix(B).join('')} sont égaux.`, s = (l, i) => `[${l[i]}${l[(i + 1) % 3]}]`, i = this._int(0, 2), v = (i + this._int(0, 1)) % 3, all = this._perms(B).map(l => l.join('')), T = `Quel nom suit le même ordre que ${A.join('')} ?`, e3 = A.map((x, j) => `${x} avec ${B[j]}`).join(', ') + '.';
    const S = [this._choose(`Quel côté est égal à ${s(A, i)} ?`, s(B, i), [0, 1, 2].map(j => s(B, j)).concat(s(A, (i + 1) % 3)), 'Ils portent la même marque.'), this._choose(`Quel sommet correspond au sommet ${A[v]} ?`, B[v], [...B, 'Aucun'], `${B[v]} est entre les mêmes marques que ${A[v]}.`), this._choose(T, B.join(''), all, e3)];
    return { ...this._ask(`${L} ${T}`, B.join(''), all, e3), long: L, subs: S, figure: f };
  },
  _len3() { for (;;) { const l = [this._int(4, 19), this._int(4, 19), this._int(4, 19)], m = Math.max(...l); if (new Set(l).size === 3 && l[0] + l[1] + l[2] > 2 * m + 1) return l; } },
  SAME: 'Les sommets sont écrits dans le même ordre.',
  c21() {
    const n = this._names(6), A = n.slice(0, 3), B = n.slice(3), l = this._len3(), i = this._int(0, 2), nm = (t, j, r) => (r ? t[(j + 1) % 3] + t[j] : t[j] + t[(j + 1) % 3]), z = Math.random() < 0.4;
    return this._cm(`Les triangles ${A.join('')} et ${B.join('')} sont égaux. ${this.SAME} ${nm(A, 0)} = ${l[0]} cm, ${nm(A, 1)} = ${l[1]} cm et ${nm(A, 2, true)} = ${l[2]} cm. Combien mesure ${nm(B, i, z)} ?`, l[i], [l[(i + 1) % 3], l[(i + 2) % 3], l[0] + l[1] + l[2]], `[${nm(B, i, z)}] correspond à [${nm(A, i, z)}].`, 'Regarde la place des lettres dans les deux noms.');
  },
  d21() {
    const n = this._names(6), A = n.slice(0, 3), B = n.slice(3), l = this._three(), k = this._int(0, 2), ang = (t, i) => t[(i + 2) % 3] + t[i] + t[(i + 1) % 3], S = `Les triangles ${A.join('')} et ${B.join('')} sont égaux. ${this.SAME} L’angle ${ang(A, 0)} mesure ${l[0]}° et l’angle ${ang(A, 1)} mesure ${l[1]}°. Combien mesure l’angle ${ang(B, k)} ?`, r = 180 - l[0] - l[1];
    return k < 2 ? this._deg(S, l[k], [l[1 - k], r, 180 - l[k]], `Les sommets ${A[k]} et ${B[k]} se correspondent.`, 'Regarde la place des lettres dans les deux noms.') : this._deg(S, r, [l[0], l[1], l[0] + l[1]], `Il correspond à l’angle de sommet ${A[2]} : 180 − ${l[0]} − ${l[1]} = ${r}.`, `Cherche d’abord l’angle de sommet ${A[2]}.`);
  },
  e21() {
    const n = this._names(6), A = n.slice(0, 3), B = n.slice(3), s = (t, i) => t[i] + t[(i + 1) % 3], a = (t, i) => t[(i + 2) % 3] + t[i] + t[(i + 1) % 3], i = this._int(0, 2), j = (i + 1) % 3, l = (i + 2) % 3, k = Math.random() < 0.5;
    return k ? LitKit._q(`Les triangles ${A.join('')} et ${B.join('')} sont égaux. ${this.SAME} Quelle égalité est sûre ?`, `${s(A, i)} = ${s(B, i)}`, [`${s(A, i)} = ${s(B, j)}`, `${s(A, j)} = ${s(B, l)}`, `${s(A, i)} = ${s(A, l)}`], `[${s(A, i)}] et [${s(B, i)}] ont la même place dans les deux noms.`)
      : LitKit._q(`Les triangles ${A.join('')} et ${B.join('')} sont égaux. ${this.SAME} Quels angles sont égaux à coup sûr ?`, `${a(A, i)} et ${a(B, i)}`, [`${a(A, i)} et ${a(B, j)}`, `${a(A, j)} et ${a(B, l)}`, `${a(A, i)} et ${a(A, l)}`], `Les sommets ${A[i]} et ${B[i]} se correspondent.`);
  },

  // ---------- an22 : les trois cas d'égalité ----------
  _case() { return this._p(['sss', 'sas', 'sas', 'asa', 'asa', 'aaa', 'ssa', 'ssa']); },
  _good(c) { return this.CASE[c] || this.CASE.no; },
  a22() { const c = this._case(), { f } = this._twins(c); return { ...this._ask('Quel cas d’égalité prouve que ces triangles sont égaux ?', this._good(c), Object.values(this.CASE), this.WHY[c]), figure: f }; },
  // Mesures d'un cas, écrites pour un triangle
  _data(c, n, i, l, g) { const s = j => `${n[j % 3]}${n[(j + 1) % 3]} = ${l[j % 3]} cm`, a = j => `${n[(j + 2) % 3]}${n[j % 3]}${n[(j + 1) % 3]}`, A = j => `l’angle ${a(j)} mesure ${g[j % 3]}°`; return ({ sss: `${s(0)}, ${s(1)} et ${s(2)}`, sas: `${s(i + 2)}, ${s(i)} et ${A(i)}`, asa: `${s(i)}, ${A(i)} et ${A(i + 1)}`, aaa: `${A(0)}, ${A(1)} et ${A(2)}`, ssa: `${s(i)}, ${s(i + 1)} et ${A(i)}` }[c]); },
  // Longueurs et angles qui vont ensemble (angles arrondis, puis troisième angle par différence)
  _real() { for (;;) { const l = this._len3(), [c, a, b] = l, dg = x => Math.round(Math.acos(x) * 180 / Math.PI), p = dg((c * c + b * b - a * a) / (2 * b * c)), q = dg((c * c + a * a - b * b) / (2 * a * c)), g = [p, q, 180 - p - q]; if (Math.min(...g) >= 28 && Math.max(...g) <= 118 && new Set(g).size === 3 && !g.includes(90)) return { l, g }; } },
  b22() {
    const c = this._case(), n = this._names(6), A = n.slice(0, 3), B = n.slice(3), { l, g, i } = this._pick3(c), ns = { sss: 3, sas: 2, asa: 1, aaa: 0, ssa: 2 }[c], W = ['Aucun', 'Un', 'Deux', 'Trois'], L = `Triangle ${A.join('')} : ${this._data(c, A, i, l, g)}. Triangle ${B.join('')} : ${this._data(c, B, i, l, g)}.`, T = 'Quel cas d’égalité convient ?', all = Object.values(this.CASE);
    const S = [this._choose('Combien de côtés égaux sont donnés ?', W[ns], W, 'Je compte les longueurs communes aux deux triangles.'), this._choose('Combien d’angles égaux sont donnés ?', W[3 - ns], W, 'Je compte les mesures d’angles communes.'), this._choose(T, this._good(c), all, this.WHY[c])];
    return { ...this._ask(`${L} ${T}`, this._good(c), all, this.WHY[c]), long: L, subs: S };
  },
  c22() {
    const n = this._names(6), [A, B, C, D, E, F] = n, k = this._int(0, 2), a = (x, y, z, u, v, w) => `Angles ${x}${y}${z} et ${u}${v}${w} égaux`, S = `On compare les triangles ${A}${B}${C} et ${D}${E}${F}.`, T = 'Quelle information suffit pour prouver qu’ils sont égaux ?';
    if (k === 0) return LitKit._q(`${S} On sait que ${A}${B} = ${D}${E} et ${A}${C} = ${D}${F}. ${T}`, this._p([a(B, A, C, E, D, F), `${B}${C} = ${E}${F}`]), [a(A, B, C, D, E, F), a(A, C, B, D, F, E), `${A}${B} = ${A}${C}`], 'Il faut le troisième côté, ou l’angle compris entre les deux côtés connus.');
    if (k === 1) return LitKit._q(`${S} On sait que ${B}${C} = ${E}${F}. Les angles ${A}${B}${C} et ${D}${E}${F} sont égaux. ${T}`, this._p([a(A, C, B, D, F, E), `${A}${B} = ${D}${E}`]), [`${A}${C} = ${D}${F}`, `${B}${C} = ${A}${C}`, `${E}${F} = ${D}${F}`], `Il faut le deuxième angle, au bout de [${B}${C}], ou le deuxième côté de l’angle connu.`);
    return LitKit._q(`${S} Les angles ${B}${A}${C} et ${E}${D}${F} sont égaux. Les angles ${A}${B}${C} et ${D}${E}${F} aussi. ${T}`, `${A}${B} = ${D}${E}`, [a(A, C, B, D, F, E), `${A}${B} = ${D}${F}`, `${A}${B} = ${A}${C}`], `Il faut une longueur : ici, le côté entre les deux angles connus.`);
  },
  WHO22: [['Tom', 'Lina'], ['Sami', 'Jade'], ['Noé', 'Inès'], ['Ali', 'Zoé']],
  d22() {
    const c = this._case(), [x, y] = this._p(this.WHO22), n = this._names(3), { l, g, i } = this._pick3(c), R = { sss: 'Oui, avec trois côtés', sas: 'Oui, avec l’angle compris', asa: 'Oui, avec un côté et ses deux angles', no: 'Non, pas forcément' };
    return this._ask(`${x} et ${y} tracent chacun un triangle ${n.join('')} : ${this._data(c, n, i, l, g)}. Leurs triangles seront-ils égaux ?`, R[c] || R.no, Object.values(R), this.WHY[c]);
  },
  TRUE22: ['Deux triangles qui ont trois côtés égaux deux à deux sont égaux.', 'Deux triangles qui ont les mêmes angles ne sont pas toujours égaux.', 'Deux triangles égaux ont le même périmètre.', 'Deux triangles égaux ont les mêmes angles.', 'Un triangle et sa figure retournée sont égaux.'],
  FALSE22: ['Deux triangles qui ont le même périmètre sont toujours égaux.', 'Deux triangles qui ont la même aire sont toujours égaux.', 'Deux triangles qui ont les mêmes angles sont toujours égaux.', 'Deux triangles rectangles sont toujours égaux.', 'Deux triangles équilatéraux sont toujours égaux.', 'Deux triangles qui ont un côté égal sont toujours égaux.'],
  e22() { const i = this._int(0, 4); return LitKit._q('Quelle phrase est vraie ?', this.TRUE22[i], this._mix(this.FALSE22).slice(0, 3), ['C’est le premier cas d’égalité.', 'La taille peut changer.', 'Leurs côtés sont égaux deux à deux.', 'Ils sont superposables.', 'On peut les superposer après un retournement.'][i]); },

  // ---------- an23 : prouver une égalité avec deux triangles ----------
  THIRD: { cote: 'Un côté commun', angle: 'Un angle commun', opp: 'Deux angles opposés par le sommet', droit: 'Deux angles droits' },
  /* Six figures. know : ce que dit l'énoncé ; T : les deux triangles, sommets dans l'ordre ; third : la troisième information ; c : le cas ; ok : ce qu'on en déduit ; no : faux ou jamais sûr */
  conf(k, n, o = {}) {
    const [A, B, C, D, E] = n, O = 'O', S = { c: 'gs gn' }, s = (p, q, m) => [p, q, { ...S, k: m }], P = {}, put = (l, v) => l.forEach((x, i) => { P[x] = v[i]; }), arc = (x, p, q, z) => this._arc(P[x], P[p], P[q], { k: z }); let segs, arcs = [], R;
    if (k === 'kite') { put([A, B, C, D], [[0, 0], [4, 4.4], [12, 0], [4, -4.4]]); segs = [s(A, B, 1), s(A, D, 1), s(C, B, 2), s(C, D, 2), [A, C, { c: 'gk' }]]; R = { know: `${A}${B} = ${A}${D} et ${C}${B} = ${C}${D}.`, T: [A + B + C, A + D + C], third: 'cote', c: 'sss', com: `[${A}${C}]`, ok: [`${A}${B}${C}`, `${A}${D}${C}`], no: [`${A}${B} = ${C}${B}`, `${A}${C} = ${A}${B}`, `${A}${C} = ${C}${D}`] }; }
    if (k === 'bis') { put([A, B, C, D], [[0, 0], [5, 4.2], [12, 0], [5, -4.2]]); segs = [s(A, B, 1), s(A, D, 1), s(C, B), s(C, D), [A, C, { c: 'gk' }]]; arcs = [arc(A, B, C, 1), arc(A, D, C, 1)]; R = { know: `${A}${B} = ${A}${D}. Les angles ${B}${A}${C} et ${D}${A}${C} sont égaux.`, T: [A + B + C, A + D + C], third: 'cote', c: 'sas', com: `[${A}${C}]`, ok: [`${C}${B}`, `${C}${D}`], no: [`${A}${B} = ${C}${B}`, `${A}${C} = ${A}${B}`, `${A}${C} = ${C}${D}`] }; }
    if (k === 'med') { put([A, B, C, 'I'], [[5, 7.6], [0, 0], [10, 0], [5, 0]]); segs = [s(A, B, 1), s(A, C, 1), s(B, 'I', 2), s('I', C, 2), [A, 'I', { c: 'gk' }]]; R = { know: `${A}${B} = ${A}${C}. I est le milieu de [${B}${C}].`, T: [A + B + 'I', A + C + 'I'], third: 'cote', c: 'sss', com: `[${A}I]`, ok: [`${A}${B}I`, `${A}${C}I`], no: [`${A}${B} = ${B}${C}`, `${A}I = ${B}I`, `${A}I = ${A}${B}`] }; }
    if (k === 'pap') { put([A, B, C, D, O], [[-7, 2.4], [-3.4, -3.4], [7, -2.4], [3.4, 3.4], [0, 0]]); segs = [[A, O, { c: 'gk', k: 1 }], [O, C, { c: 'gk', k: 1 }], [B, O, { c: 'gk', k: 2 }], [O, D, { c: 'gk', k: 2 }], s(A, B), s(C, D)]; R = { know: `O est le milieu de [${A}${C}] et de [${B}${D}].`, T: ['O' + A + B, 'O' + C + D], third: 'opp', c: 'sas', com: `Les angles ${A}O${B} et ${C}O${D}`, ok: [A + B, C + D], no: [`O${A} = O${B}`, `${A}${C} = ${B}${D}`, `${A}${B} = O${C}`] }; }
    if (k === 'par') { put([A, B, C, D, O], [[-7, 2.4], [-3.4, -3.4], [7, -2.4], [3.4, 3.4], [0, 0]]); segs = [[A, O, { c: 'gk', k: 1 }], [O, C, { c: 'gk', k: 1 }], [B, D, { c: 'gk' }], s(A, B), s(C, D)]; arcs = [arc(A, B, O, 1), arc(C, D, O, 1)]; R = { know: `O${A} = O${C}. Les angles O${A}${B} et O${C}${D} sont égaux.`, T: ['O' + A + B, 'O' + C + D], third: 'opp', c: 'asa', com: `Les angles ${A}O${B} et ${C}O${D}`, ok: ['O' + B, 'O' + D], no: [`O${A} = O${B}`, `${A}${C} = ${B}${D}`, `${A}${B} = O${C}`] }; }
    if (k === 'com') { put([A, B, C, D, E], [[5.5, 8], [0, 0], [11, 0], [2.3, 3.345], [8.7, 3.345]]); segs = [s(A, D), s(D, B), s(A, E), s(E, C), s(B, C), [B, E, { c: 'gk' }], [C, D, { c: 'gk' }]]; R = { know: `${A}${B} = ${A}${C} et ${A}${D} = ${A}${E}.`, T: [A + B + E, A + C + D], third: 'angle', c: 'sas', com: `L’angle ${B}${A}${C}`, ok: [B + E, C + D], no: [`${A}${B} = ${B}${C}`, `${D}${B} = ${A}${D}`, `${B}${E} = ${A}${B}`] }; }
    R.sure = R.ok[0].length === 3 ? `Angles ${R.ok[0]} et ${R.ok[1]} égaux` : `${R.ok[0]} = ${R.ok[1]}`;
    const f = this.fig({ pts: P, segs, arcs, bw: 220, bh: 116, ...o, alt: `Figure avec les triangles ${R.T[0]} et ${R.T[1]}. ${R.know}`, info: { P, k, ...R } }); return { f, ...R };
  },
  CONF: ['kite', 'bis', 'med', 'pap', 'par', 'com'],
  _conf(k = this._p(this.CONF)) { let r; for (let i = 0; i < 40; i++) { r = this.conf(k, this._names(5), { rot: this._p([0, 0, 15, -15, 90, 180]), flip: Math.random() < 0.5 }); if (!r.f.geo.tight) return r; } return r; },
  _versus(r) { return `On compare les triangles ${r.T[0]} et ${r.T[1]}.`; },
  _com(r) { return `${r.com} ${{ cote: 'est un côté des deux triangles.', angle: 'est un angle des deux triangles.', opp: 'sont opposés par le sommet, donc égaux.' }[r.third]}`; },
  a23() { const r = this._conf(); return { ...this._ask(`${r.know} ${this._versus(r)} Quelle est la troisième information ?`, this.THIRD[r.third], Object.values(this.THIRD), this._com(r)), figure: r.f }; },
  CASES3: ['Trois côtés', 'Deux côtés et l’angle compris', 'Un côté et ses deux angles', 'Trois angles'],
  b23() {
    const r = this._conf(), L = `${r.know} ${this._versus(r)}`, T = 'Quelle conclusion est prouvée ?', e = 'C’est la seule égalité entre éléments qui se correspondent.', all = [r.sure, ...r.no], S = [this._choose('Quelle est la troisième information ?', this.THIRD[r.third], Object.values(this.THIRD), this._com(r)), this._choose('Quel cas d’égalité convient ?', this.CASE[r.c], this.CASES3, this.WHY[r.c]), this._choose(T, r.sure, all, e)];
    return { ...this._ask(`${L} ${T}`, r.sure, all, e), long: L, subs: S, figure: r.f };
  },
  c23() { const r = this._conf(); return { ...this._ask(`${r.know} Quel cas prouve que ${r.T[0]} et ${r.T[1]} sont égaux ?`, this.CASE[r.c], this.CASES3, `Troisième information : ${r.third === 'opp' ? 'deux angles opposés par le sommet' : r.third === 'cote' ? `le côté commun ${r.com}` : `l’angle commun ${r.com.slice(-3)}`}.`), figure: r.f }; },
  d23() {
    const r = this._conf(), [x, y] = r.ok, v = this._int(5, 24), w = this._int(98, 124);
    if (x.length === 2) return { ...this._cm(`${r.know} ${x} = ${v} cm. Combien mesure ${y} ?`, v, [2 * v, v + 3, v + 5], `${r.T[0]} et ${r.T[1]} sont égaux : ${y} = ${x}.`, `Compare les triangles ${r.T[0]} et ${r.T[1]}.`), figure: r.f };
    if (r.f.geo.info.k === 'med') return { ...this._deg(`${r.know} L’angle ${x} mesure ${w - 50}°. Combien mesure l’angle ${y} ?`, w - 50, [230 - w, 140 - w > 0 ? 140 - w : w - 40, 90], `${r.T[0]} et ${r.T[1]} sont égaux : leurs angles aussi.`, `Compare les triangles ${r.T[0]} et ${r.T[1]}.`), figure: r.f };
    return { ...this._deg(`${r.know} L’angle ${x} mesure ${w}°. Combien mesure l’angle ${y} ?`, w, [180 - w, w - 90, 90], `${r.T[0]} et ${r.T[1]} sont égaux : leurs angles aussi.`, `Compare les triangles ${r.T[0]} et ${r.T[1]}.`), figure: r.f };
  },
  P23: { sss: 'Si deux triangles ont trois côtés égaux deux à deux, alors ils sont égaux.', sas: 'Si deux triangles ont deux côtés et l’angle compris égaux, alors ils sont égaux.', asa: 'Si deux triangles ont un côté et ses deux angles égaux, alors ils sont égaux.', eq: 'Si deux triangles sont égaux, alors leurs côtés et leurs angles sont égaux deux à deux.' },
  e23() {
    const n = this._names(6), [A, B, C, D, E, F] = n, k = this._p(['sss', 'sas', 'asa', 'eq']), t = `${A}${B}${C} et ${D}${E}${F}`, S = { sss: `Je sais que ${A}${B} = ${D}${E}, ${B}${C} = ${E}${F} et ${A}${C} = ${D}${F}.`, sas: `Je sais que ${A}${B} = ${D}${E} et ${A}${C} = ${D}${F}. Les angles ${B}${A}${C} et ${E}${D}${F} sont égaux.`, asa: `${B}${C} = ${E}${F}. Les angles de sommets ${B} et ${E} sont égaux, ceux de sommets ${C} et ${F} aussi.`, eq: `Je sais que les triangles ${t} sont égaux.` }[k];
    return LitKit._q(`${S} Je veux prouver ${k === 'eq' ? `que ${A}${B} = ${D}${E}` : `que ${t} sont égaux`}. Quelle propriété utiliser ?`, this.P23[k], Object.keys(this.P23).filter(x => x !== k).map(x => this.P23[x]), k === 'eq' ? 'Je sais déjà que les triangles sont égaux : c’est écrit après « si ».' : this.WHY[k]);
  },

  // ---------- an24 : tracer un polygone avec Scratch ----------
  // Programme de tracé : n répétitions de [avancer, tourner]… ; « … » = nombre à trouver
  prog(n, moves) { return ProbaKit.scr([['ev', 'quand le drapeau est cliqué'], ['pen', 'stylo en position d’écriture'], ['ctl', `répéter ${this._slot(n)} fois`], ...moves.map(([k, v]) => ['mvt', k === 'a' ? `avancer de ${this._slot(v)} pas` : `tourner ↻ de ${this._slot(v)} degrés`, 1])]); },
  _slot: v => (v === null ? '<b>…</b>' : `(${v})`),
  SHAPE: { tri: ['Un triangle équilatéral', 'un triangle équilatéral', 3, 60], car: ['Un carré', 'un carré', 4, 90], hex: ['Un hexagone régulier', 'un hexagone régulier', 6, 120] },
  // Figures à deux côtés répétés : rectangle, losange, parallélogramme (angle au départ v)
  _prog24(k) { const a = 10 * this._int(4, 12); if (this.SHAPE[k]) { const [N, , n, v] = this.SHAPE[k]; return { N, a, n, html: this.prog(n, [['a', a], ['t', 180 - v]]), e: `${n} côtés de ${a} pas. Il tourne de ${180 - v}° : chaque angle mesure ${v}°.` }; } let b = a; while (b === a) b = 10 * this._int(3, 12); const v = k === 'rec' ? 90 : this._p([50, 60, 70, 110, 120]), c = k === 'los' ? a : b; return { N: { rec: 'Un rectangle', los: 'Un losange', par: 'Un parallélogramme' }[k], a, html: this.prog(2, [['a', a], ['t', 180 - v], ['a', c], ['t', v]]), e: k === 'rec' ? 'Deux longueurs différentes, et quatre angles droits.' : k === 'los' ? 'Quatre côtés égaux, mais pas d’angle droit.' : 'Les côtés opposés sont égaux, mais les côtés voisins sont différents.' }; },
  a24() { const k = this._p(['tri', 'tri', 'car', 'hex', 'rec', 'los', 'par']), r = this._prog24(k), all = ['Un triangle équilatéral', 'Un carré', 'Un hexagone régulier', 'Un rectangle', 'Un losange', 'Un parallélogramme'], near = { par: ['Un losange', 'Un rectangle'], los: ['Un parallélogramme', 'Un carré'], rec: ['Un parallélogramme', 'Un carré'] }[k]; return LitKit._q(`Quelle est la nature la plus précise de la figure tracée ?${r.html}`, r.N, near ? [...near, 'Un triangle équilatéral'] : this._mix(all.filter(x => x !== r.N && x !== 'Un losange')).slice(0, 3), r.e); },
  REG: { 3: 'triangle équilatéral', 4: 'carré', 5: 'pentagone régulier', 6: 'hexagone régulier', 8: 'octogone régulier', 9: 'polygone régulier à 9 côtés', 10: 'polygone régulier à 10 côtés', 12: 'polygone régulier à 12 côtés' },
  _num(prompt, val, w, e, note, unit) { const q = LitKit._q(prompt, `${val} ${unit}`, this._cmW(val, w).map(x => `${x} ${unit}`), e); q.write = { mode: 'num', target: String(val), show: `${val} ${unit}`, pos: true, note, unit }; return q; },
  b24() {
    const n = this._p([3, 4, 5, 6, 8, 9, 10, 12]), t = 360 / n, v = 180 - t, a = 10 * this._int(2, 9), L = `On trace un ${this.REG[n]}. Chaque côté mesure ${a} pas, chaque angle ${v}°.`, st = q => ({ t: q.prompt, choices: q.choices, right: q.answerIndex, e: q.explain, write: q.write });
    const S = [st(this._num('Combien de répétitions en tout ?', n, [n - 1, n + 1, 2 * n], 'Une fois par côté.', 'Compte les côtés.', 'fois')), this._stepDeg('De combien tourne le lutin à chaque sommet ?', t, [v, 180, 360 - v], `180 − ${v} = ${t}`, 'Le lutin tourne de 180° moins l’angle.'), st(this._num('Quelle est la longueur totale tracée ?', n * a, [a, (n - 1) * a, n + a], `${n} × ${a} = ${n * a}`, 'C’est le périmètre.', 'pas'))], q = this._num(`${L} Quelle est la longueur totale tracée ?`, n * a, [a, (n - 1) * a, n + a], `${n} × ${a} = ${n * a}`, '', 'pas');
    return { ...q, write: undefined, long: L, subs: S };
  },
  c24() {
    const v = this._int(32, 148); if (v === 90 || v === 60 || v === 120) return this.c24();
    return Math.random() < 0.6 ? this._deg(`Le lutin trace un côté, puis tourne, puis trace le côté suivant. L’angle de la figure doit mesurer ${v}°. De combien tourne le lutin ?`, 180 - v, [v, 360 - v, Math.abs(90 - v)], `180 − ${v} = ${180 - v}`, 'Sans tourner, il continuerait tout droit : 180°.') : this._deg(`Le lutin trace un côté, tourne de ${v}°, puis trace le côté suivant. Combien mesure l’angle de la figure à ce sommet ?`, 180 - v, [v, 360 - v, Math.abs(90 - v)], `180 − ${v} = ${180 - v}`, 'L’angle tourné et l’angle de la figure forment un angle plat.');
  },
  d24() {
    const k = this._p(['tri', 'car', 'hex', 'rec', 'par']), a = 10 * this._int(3, 12), S = this.SHAPE[k];
    if (S) { const [, N, n, v] = S, h = Math.random() < 0.3; return h ? LitKit._q(`Ce programme doit tracer ${N}. Quel nombre manque ?${this.prog(null, [['a', a], ['t', 180 - v]])}`, `${n}`, [n - 1, n + 1, n + 2].map(String), `Il faut ${n} côtés.`) : LitKit._q(`Ce programme doit tracer ${N}. Quel nombre manque ?${this.prog(n, [['a', a], ['t', null]])}`, `${180 - v}`, [...new Set([v, 360 - v, 180, 45, 30])].filter(x => x !== 180 - v).slice(0, 3).map(String), `Chaque angle mesure ${v}° : 180 − ${v} = ${180 - v}.`); }
    let b = a; while (b === a) b = 10 * this._int(3, 12); if (k === 'rec') return LitKit._q(`Ce programme doit tracer un rectangle. Quel nombre manque ?${this.prog(null, [['a', a], ['t', 90], ['a', b], ['t', 90]])}`, '2', ['1', '3', '4'], 'À chaque répétition, il trace deux côtés : une longueur et une largeur.');
    const v = this._p([40, 50, 70, 80, 100, 110, 130]); return LitKit._q(`Ce programme doit tracer un parallélogramme. Quel nombre manque ?${this.prog(2, [['a', a], ['t', 180 - v], ['a', b], ['t', null]])}`, `${v}`, [...new Set([180 - v, 90, 360 - v, 180])].slice(0, 3).map(String), `Deux angles voisins d’un parallélogramme : 180 − ${180 - v} = ${v}.`);
  },
  e24() {
    const n = this._p([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), t = 360 / n, a = 10 * this._int(2, 9);
    return Math.random() < 0.5 ? this._deg(`Le lutin trace un polygone régulier à ${n} côtés de ${a} pas. Il tourne du même angle à chaque sommet. De combien ?`, t, [180 - t, n, 180], `Il fait un tour complet en ${n} fois : 360 ÷ ${n} = ${t}.`, 'En tout, il tourne de 360°.') : this._num(`Le lutin répète : avancer de ${a} pas, tourner de ${t}°. Combien de répétitions pour fermer le polygone régulier ?`, n, [n - 1, n + 1, 2 * n], `Il fait un tour complet : 360 ÷ ${t} = ${n}.`, 'En tout, il tourne de 360°.', 'fois');
  }
});
for (const kind of [21, 22, 23, 24].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'ang', make() { return AngKit.question(kind); } });
