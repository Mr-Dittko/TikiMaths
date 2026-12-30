/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 3e, an25 à an29 (triangles semblables, calculer une longueur, deux brevets). Aucun DOM. Complète AngKit. Notes : docs/contenu/angles_triangles_quadrilateres_lot6.md ===== */
Object.assign(AngKit, {
  _dv(v) { return AireKit._v(v); },
  _dec(p, v, w, e, note, unit) { return AireKit._num(p, v, w, e, note, unit); },
  _decStep(t, v, w, e, note, unit) { return AireKit._stepNum(t, v, w, e, note, unit); },
  // ---------- figures ----------
  // Triangle de côtés [01, 12, 20]
  _byLen([c, a, b]) { const x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; },
  /* Deux triangles semblables côte à côte, au vrai rapport z : n1[i] correspond à n2[i]. a = codage des angles ; s1, s2 = longueurs écrites sur les côtés 01, 12, 20 */
  sims(n1, n2, T, { z = 1.5, r1 = 0, r2 = 0, flip = false, a = [], s1 = [], s2 = [], ...o }) {
    const turn = (P, r, f, k) => P.map(([u, v]) => { const [x, y] = this._at([0, 0], r, k), w = f ? -u : u; return [w * x - v * y, w * y + v * x]; }), lo = (P, i) => Math.min(...P.map(p => p[i])), hi = (P, i) => Math.max(...P.map(p => p[i])), m = Math.max(...T.flat().map(Math.abs)), A = turn(T, r1, false, 10 / m), B0 = turn(T, r2, flip, 10 * z / m), dx = hi(A, 0) - lo(B0, 0) + 4 + 3 * z, dy = (hi(A, 1) + lo(A, 1) - hi(B0, 1) - lo(B0, 1)) / 2, B = B0.map(([x, y]) => [x + dx, y + dy]);
    const one = (n, P, s) => ({ s: [0, 1, 2].map(i => [n[i], n[(i + 1) % 3], { c: 'gs gn', t: s[i] }]), r: [0, 1, 2].filter(i => a[i]).map(i => this._arc(P[i], P[(i + 1) % 3], P[(i + 2) % 3], { k: a[i], r: 17 })) }), X = one(n1, A, s1), Y = one(n2, B, s2);
    const f = this.fig({ pts: Object.fromEntries([...n1.map((c, i) => [c, A[i]]), ...n2.map((c, i) => [c, B[i]])]), segs: [...X.s, ...Y.s], arcs: [...X.r, ...Y.r], bw: 225, bh: 120, ...o, info: { n1, n2, a, A, B, z } });
    // Une longueur reste hors des deux triangles, loin de celles de l'autre : sinon on tire une autre figure
    const V = f.geo.els.filter(e => e.c === 'gs gn').map(e => e.d.match(/-?[\d.]+/g).map(Number)), W = f.geo.els.filter(e => e.t && !e.c), inn = (e, t) => { const s = t.map(([x, y, u, v]) => Math.sign((u - x) * (e.y - 5.5 - y) - (v - y) * (e.x - x))); return s.every(x => x === s[0]); };
    if (W.some(e => inn(e, V.slice(0, 3)) || inn(e, V.slice(3))) || W.some((e, i) => W.some((g, j) => j > i && Math.abs(e.y - g.y) < 24 && Math.abs(e.x - g.x) < 62))) f.geo.tight = true;
    return f;
  },
  /* Trois angles autour de B, à partir de [BA) : g = [ABC, CBF, FBG] ; len = [BA, BC, BF, BG] ; more = segments en plus ; t = mesures écrites */
  fan(n, g, len, { more = [], t = [], r = 24, ...o } = {}) {
    const [A, B, C, F, G] = n, d = [180, 180 - g[0], 180 - g[0] - g[1], 180 - g[0] - g[1] - g[2]], P = { [B]: [0, 0], [A]: this._at([0, 0], d[0], len[0]), [C]: this._at([0, 0], d[1], len[1]), [F]: this._at([0, 0], d[2], len[2]), [G]: this._at([0, 0], d[3], len[3]) }, S = { c: 'gs gn' };
    return this.fig({ pts: P, segs: [[B, A, S], [B, C, S], [B, F, S], [B, G, S], ...more.map(([p, q, s]) => [p, q, { ...S, ...s }])], arcs: [0, 1, 2].filter(i => t[i]).map(i => ({ v: B, from: d[i + 1], to: d[i], t: t[i], r, c: i === 1 ? 'gab' : 'gaa' })), own: true, bw: 215, bh: 118, ...o, info: { n, g } });
  },
  /* Papillon à angle droit : (BD) et (CE) perpendiculaires en A, (BC) // (DE). l = [AB, AC, AD, AE] ; t = longueurs écrites { AB: '8 cm' } */
  cross9(n, [b, c, d, e], { t = {}, sq = false, side = false, ...o } = {}) {
    const [A, B, C, D, E] = n, P = { [A]: [0, 0], [B]: [-b, 0], [C]: [0, -c], [D]: [d, 0], [E]: [0, e] }, S = { c: 'gs gn' }, w = (p, q) => t[p + q] || t[q + p];
    return this.fig({ pts: P, segs: [[A, B, { c: 'gk', t: w(A, B) }], [A, D, { c: 'gk', t: w(A, D) }], [A, C, { c: 'gk', t: w(A, C) }], [A, E, { c: 'gk', t: w(A, E) }], [B, C, { ...S, t: w(B, C) }], [D, E, { ...S, t: w(D, E) }], ...(side ? [[C, D, S], [E, B, S]] : [])], right: sq ? [{ v: A, from: 90 }] : [], bw: 205, bh: 128, ...o, info: { n, l: [b, c, d, e] } });
  },

  // ---------- an25 : semblables, avec les angles ----------
  _tri25: l => [...l].sort((x, y) => x - y).join(),
  _two25(l) { return `${l[0]}° et ${l[1]}°`; },
  // Mêmes angles que l ? (le troisième se calcule)
  _same25(l, p, q) { return this._tri25(l) === this._tri25([p, q, 180 - p - q]); },
  _bad25(l) { for (;;) { const i = this._int(0, 2), k = this._p([5, 10, 15, -5, -10, -15]), p = l[i], q = l[(i + 1) % 3] + k; if (q >= 20 && 180 - p - q >= 20 && !this._same25(l, p, q) && p !== q) return this._mix([p, q]); } },
  a25() {
    const n = this._names(12), N = i => n.slice(3 * i, 3 * i + 3).join(''), l = this._mix(this._three()), [p, q, r] = l, g = this._mix([r, this._p([p, q])]), W = []; while (W.length < 3) { const b = this._bad25(l), s = this._two25(b); if (!W.includes(s) && !W.includes(this._two25([b[1], b[0]]))) W.push(s); }
    return LitKit._q(`Le triangle ${N(0)} a un angle de ${p}° et un angle de ${q}°. Quels angles donnent un triangle semblable à ${N(0)} ?`, this._two25(g), W, `Troisième angle de ${N(0)} : 180 − ${p} − ${q} = ${r}.`);
  },
  YES25: 'Oui, leurs angles sont égaux deux à deux',
  b25() {
    const n = this._names(6), [A, B, C, D, E, F] = n, l = this._mix(this._three()), ok = Math.random() < 0.5, m = ok ? [l[1], l[2]] : this._bad25(l), r = 180 - m[0] - m[1], L = `Dans ${A}${B}${C}, deux angles mesurent ${l[0]}° et ${l[1]}°. Dans ${D}${E}${F}, deux angles mesurent ${m[0]}° et ${m[1]}°.`, T = 'Ces triangles sont-ils semblables ?', all = [this.YES25, 'Non, un angle au moins est différent', 'Non, ils n’ont pas la même taille', 'On ne peut pas savoir'], right = all[ok ? 0 : 1], e = ok ? `Les angles sont ${this._list(l)} dans les deux triangles.` : `Les angles sont ${this._list(l)}, puis ${this._list([...m, r])}.`;
    const st = (t, x, y, z) => this._stepDeg(`Combien mesure le troisième angle de ${t} ?`, z, [x + y, 180 - x, Math.abs(x - y)], `180 − ${x} − ${y} = ${z}`, 'La somme des trois angles est 180°.');
    return { ...this._ask(`${L} ${T}`, right, all, e), long: L, subs: [st(A + B + C, l[0], l[1], l[2]), st(D + E + F, m[0], m[1], r), this._choose(T, right, all, e)] };
  },
  _list(l) { const [a, b, c] = [...l].sort((x, y) => x - y); return `${a}°, ${b}° et ${c}°`; },
  c25() {
    let n1, n2; const f = this._fit(() => { const n = this._names(6); n1 = n.slice(0, 3); n2 = n.slice(3); return this.sims(n1, n2, this._tri3(), { z: this._p([0.62, 0.7, 1.45, 1.6]), a: [1, 2, 3], r1: this._p([0, 10, -12, 180]), r2: this._p([35, -40, 75, 160, 200, 120]), flip: Math.random() < 0.4, alt: `Triangles ${n1.join('')} et ${n2.join('')}, de tailles différentes. Mêmes angles deux à deux : sommets ${n1.map((x, i) => `${x} et ${n2[i]}`).join(', ')}.` }); });
    const s = (l, i) => `[${l[i]}${l[(i + 1) % 3]}]`, i = this._int(0, 2), j = (i + 1) % 3;
    return { ...LitKit._q(`Ces triangles sont semblables. Quel côté correspond à ${s(n1, i)} ?`, s(n2, i), [s(n2, j), s(n2, (i + 2) % 3), 'Aucun'], `Les sommets ${n1[i]} et ${n2[i]} ont le même angle. ${n1[j]} et ${n2[j]} aussi.`), figure: f };
  },
  // Triangles particuliers : une seule mesure suffit
  d25() {
    const n = this._names(3).join('');
    if (Math.random() < 0.5) { const a = this._p([18, 22, 25, 28, 31, 34, 36, 37, 38, 41]), b = 90 - a, w = (x, k) => `Un triangle ${k} avec un angle de ${x}°`; return LitKit._q(`${n} est un triangle rectangle. Un de ses angles mesure ${a}°. Quel triangle est semblable à ${n} ?`, w(b, 'rectangle'), [w(b + 5, 'rectangle'), w(a + 7, 'rectangle'), w(180 - 2 * a, 'isocèle')], `90 − ${a} = ${b}. Les angles sont ${a}°, ${b}° et 90°.`); }
    const h = this._p([25, 35, 40, 50, 55, 65, 70, 75]), s = 180 - 2 * h, w = (x, y) => `Un triangle avec des angles de ${x}° et ${y}°`; return LitKit._q(`${n} est isocèle. Son angle au sommet principal mesure ${s}°. Quel triangle est semblable à ${n} ?`, w(h, h), [w(s, h - 10), w(h, h + 5), w(h - 5, h - 5)], `180 − ${s} = ${2 * h} et ${2 * h} ÷ 2 = ${h}. Les deux angles à la base mesurent ${h}°.`);
  },
  TRUE25: [['Deux triangles équilatéraux sont toujours semblables.', 'Tous leurs angles mesurent 60°.'], ['Deux triangles égaux sont toujours semblables.', 'Leurs angles sont égaux deux à deux.'], ['Deux triangles semblables ont les mêmes angles.', 'Seule la taille peut changer.'], ['Deux triangles qui ont deux angles égaux deux à deux sont semblables.', 'Le troisième angle est alors le même.'], ['Deux triangles rectangles isocèles sont toujours semblables.', 'Leurs angles mesurent 90°, 45° et 45°.']],
  FALSE25: ['Deux triangles semblables sont toujours égaux.', 'Deux triangles semblables ont le même périmètre.', 'Deux triangles semblables ont la même aire.', 'Deux triangles rectangles sont toujours semblables.', 'Deux triangles isocèles sont toujours semblables.', 'Deux triangles qui ont un angle égal sont toujours semblables.'],
  e25() { const [t, e] = this._p(this.TRUE25); return LitKit._q('Quelle phrase est vraie ?', t, this._mix(this.FALSE25).slice(0, 3), e); },

  // ---------- an26 : semblables, avec les longueurs ----------
  _ok1: v => Math.abs(v * 10 - Math.round(v * 10)) < 1e-9,
  // Trois longueurs croissantes et un rapport k ; produits avec une décimale au plus
  _sims3(K = [1.5, 2.5, 1.2, 1.4, 2, 3, 0.5]) { for (;;) { const l = [this._int(3, 15), this._int(3, 16), this._int(4, 20)].sort((a, b) => a - b), k = this._p(K), m = l.map(x => AireKit._r(x * k)); if (l[0] < l[1] && l[1] < l[2] && l[0] + l[1] > l[2] + 0.9 && m.every(this._ok1)) return { l, k, m }; } },
  _cms(l) { return `${l.map(x => this._dv(x)).join(' cm ; ')} cm`; },
  _real3: l => l[0] > 0 && l[0] + l[1] > l[2],
  _q3(l, m) { return l.map((x, i) => `${this._dv(m[i])} ÷ ${x} = ${this._dv(m[i] / x)}`); },
  a26() {
    for (;;) {
      const { l, k, m } = this._sims3(), d = m[0] - l[0], up = l.map(x => x + d), w = [up, [m[0], m[1], m[2] + 1], [m[0], m[1] + 1, m[2]], [m[0] + 1, m[1], m[2]]].map(t => t.map(x => AireKit._r(x))).filter(t => t[0] < t[1] && t[1] < t[2] && this._real3(t)), S = w.map(t => this._cms(t)), prop = t => Math.abs(t[0] / l[0] - t[1] / l[1]) < 1e-6 && Math.abs(t[1] / l[1] - t[2] / l[2]) < 1e-6; if (new Set([this._cms(m), ...S]).size < 4 || w.some(prop) || S.length < 3) continue;
      return LitKit._q(`Un triangle a pour côtés ${this._cms(l)}. Quel triangle lui est semblable ?`, this._cms(m), S.slice(0, 3), `Chaque longueur est multipliée par ${this._dv(k)}.`);
    }
  },
  b26() {
    for (;;) {
      const { l, k, m: M } = this._sims3([1.5, 2.5, 1.2, 2, 3, 0.5]), ok = Math.random() < 0.5, i = this._int(0, 2), m = ok ? M : M.map((x, j) => (j === i ? AireKit._r(l[j] * (k + this._p([0.5, -0.5, 0.2, 0.3]))) : x)); if (m.some(x => x <= 0 || !this._ok1(x)) || !(m[0] < m[1] && m[1] < m[2]) || !this._real3(m)) continue;
      const n = this._names(6), A = n.slice(0, 3).join(''), B = n.slice(3).join(''), sh = this._mix([0, 1, 2]), s2 = this._mix([0, 1, 2]), L = `${A} a pour côtés ${this._cms(sh.map(j => l[j]))}. ${B} a pour côtés ${this._cms(s2.map(j => m[j]))}.`, T = 'Ces triangles sont-ils semblables ?', q = m.map((x, j) => AireKit._r(x / l[j])), all = ['Oui, les trois quotients sont égaux', 'Non, les quotients ne sont pas tous égaux', 'Non, ils n’ont pas la même taille', 'On ne peut pas savoir'], right = all[ok ? 0 : 1], e = `Quotients : ${q.map(x => this._dv(x)).join(' ; ')}.`, W = ['plus petits', 'côtés moyens', 'plus grands'];
      const S = [0, 2, 1].map(j => this._decStep(`Je range les longueurs. Combien vaut ${this._dv(m[j])} ÷ ${l[j]} ?`, q[j], [l[j] / m[j], Math.abs(m[j] - l[j]), q[j] + 1].map(x => Math.round(x * 100) / 100), `${this._dv(m[j])} ÷ ${l[j]} = ${this._dv(q[j])} : ce sont les ${j === 1 ? '' : 'deux '}${W[j]}${j === 1 ? '' : ' côtés'}.`, 'Divise la longueur du second triangle par celle du premier.', ''));
      return { ...this._ask(`${L} ${T}`, right, all, e), long: L, subs: [...S, this._choose(T, right, all, e)] };
    }
  },
  c26() {
    const { l, m } = this._sims3(), a = this._mix([0, 1, 2]), b = this._mix([0, 1, 2]), i = this._int(0, 2), u = x => `${this._dv(x)} cm`;
    return LitKit._q(`Deux triangles sont semblables. Côtés du premier : ${this._cms(a.map(j => l[j]))}. Côtés du second : ${this._cms(b.map(j => m[j]))}. Quel côté du second correspond au côté de ${u(l[i])} ?`, u(m[i]), [...m.filter((_, j) => j !== i).map(u), 'Aucun'], ['Ce sont les deux plus petits côtés.', 'Je range les longueurs : ce sont les deux côtés du milieu.', 'Ce sont les deux plus grands côtés.'][i]);
  },
  d26() {
    const { l, k, m } = this._sims3([1.5, 2.5, 1.2, 1.4, 2, 3, 4, 0.5, 1.8, 2.2]), i = this._int(0, 2), n = this._names(6), A = n.slice(0, 3), B = n.slice(3), s = t => t[i] + t[(i + 1) % 3];
    return this._dec(`Les triangles ${A.join('')} et ${B.join('')} sont semblables. ${this.SAME} ${s(A)} = ${l[i]} cm et ${s(B)} = ${this._dv(m[i])} cm. Quel est le rapport, de ${A.join('')} vers ${B.join('')} ?`, k, [Math.round(l[i] / m[i] * 100) / 100, Math.abs(m[i] - l[i]), l[i] + m[i]], `${this._dv(m[i])} ÷ ${l[i]} = ${this._dv(k)}`, `Divise la longueur de ${B.join('')} par celle de ${A.join('')}.`, '');
  },
  e26() {
    for (;;) {
      const { l, g } = this._real(), k = this._p([1.5, 2, 2.5, 3, 0.5]), m = l.map(x => x * k); if (!m.every(this._ok1)) continue; const n = this._names(6), A = n.slice(0, 3), B = n.slice(3), s = (t, i) => t[i] + t[(i + 1) % 3], a = (t, i) => t[(i + 2) % 3] + t[i] + t[(i + 1) % 3], i = this._int(0, 2), D = (t, v) => `${s(t, 0)} = ${this._dv(v[0])} cm, ${s(t, 1)} = ${this._dv(v[1])} cm et ${s(t, 2)} = ${this._dv(v[2])} cm`;
      return this._deg(`${D(A, l)}. ${D(B, m)}. L’angle ${a(A, i)} mesure ${g[i]}°. Combien mesure l’angle ${a(B, i)} ?`, g[i], [Math.round(g[i] * k), 180 - g[i], 90], 'Les côtés sont proportionnels : les triangles sont semblables, leurs angles sont égaux.', 'Compare d’abord les longueurs.');
    }
  },

  // ---------- an27 : calculer une longueur ----------
  // l = côtés 01, 12, 20 de ABC ; m = ceux de DEF, au rapport k
  _pair27(K = [1.5, 1.2, 1.6, 1.4, 0.6, 0.8, 0.7]) { for (;;) { const l = this._len3(), k = this._p(K), m = l.map(x => AireKit._r(x * k)), [c, a, b] = l, big = Math.max(a, b, c); if (big > 17 || !m.every(this._ok1) || a + b + c < 2.3 * big) continue; return { l, k, m }; } },
  _fig27(n1, n2, { l, m, k }, s1, s2, a) { return this.sims(n1, n2, this._byLen(l), { z: k, s1, s2, a, r1: this._p([0, 0, 12, -10]), r2: this._p([0, 180, 20, -25, 150]), flip: Math.random() < 0.5, alt: `Triangles ${n1.join('')} et ${n2.join('')}, de tailles différentes. Les angles de sommets ${n1[0]} et ${n2[0]} sont égaux, ceux de sommets ${n1[1]} et ${n2[1]} aussi.` }); },
  // Tirage commun : i = côté connu dans les deux triangles, j = côté cherché dans le second
  _draw27(K) { let r; const make = () => { const n = this._names(6), A = n.slice(0, 3), B = n.slice(3), o = this._pair27(K), i = this._int(0, 2), j = (i + this._int(1, 2)) % 3, s = (t, x) => t[x] + t[(x + 1) % 3], u = v => `${this._dv(v)} cm`, s1 = [0, 1, 2].map(x => (x === i || x === j ? u(o.l[x]) : undefined)), s2 = [0, 1, 2].map(x => (x === i ? u(o.m[x]) : x === j ? '?' : undefined)); r = { A, B, i, j, s, ...o, say: `${s(A, i)} = ${u(o.l[i])}, ${s(A, j)} = ${u(o.l[j])} et ${s(B, i)} = ${u(o.m[i])}` }; return this._fig27(A, B, o, s1, s2, [1, 2, 0]); }; const f = this._fit(make); return { ...r, f }; },
  _calc27(r) { const { l, m, i, j } = r; return `${l[j]} × ${this._dv(m[i])} ÷ ${l[i]} = ${this._dv(m[j])}`; },
  _w27({ l, m, i, j }) { return [Math.round(l[j] * l[i] / m[i] * 10) / 10, l[j] + m[i] - l[i], l[j] + m[i]]; },
  a27() { const r = this._draw27(); return { ...this._dec(`${r.A.join('')} et ${r.B.join('')} sont semblables, dans cet ordre. ${r.say}. Combien mesure ${r.s(r.B, r.j)} ?`, r.m[r.j], this._w27(r), this._calc27(r), `[${r.s(r.A, r.j)}] correspond à [${r.s(r.B, r.j)}].`, 'cm'), figure: r.f }; },
  b27() {
    const r = this._draw27(), { A, B, i, j, l, m, s } = r, L = `Les angles de sommets ${A[0]} et ${B[0]} sont égaux, ceux de sommets ${A[1]} et ${B[1]} aussi. ${r.say}.`, T = `Combien mesure ${s(B, j)} ?`, br = (t, x) => `[${s(t, x)}]`;
    const q = this._dec(`${L} ${T}`, m[j], this._w27(r), this._calc27(r), 'Écris les longueurs qui se correspondent dans un tableau.', 'cm');
    const S = [this._choose(`Pourquoi ${A.join('')} et ${B.join('')} sont semblables ?`, 'Deux angles sont égaux deux à deux', ['Deux angles sont égaux deux à deux', 'Deux côtés sont égaux', 'Ils sont rectangles', 'Ils ont la même aire'], 'Le troisième angle est alors le même aussi.'), this._choose(`Quel côté correspond à ${br(A, j)} ?`, br(B, j), [0, 1, 2].map(x => br(B, x)).concat(br(A, i)), `${A[j]} va avec ${B[j]}, et ${A[(j + 1) % 3]} va avec ${B[(j + 1) % 3]}.`), { t: T, choices: q.choices, right: q.answerIndex, e: q.explain, write: q.write }];
    return { ...q, long: L, subs: S, figure: r.f };
  },
  // Périmètre du second triangle
  c27() { const { l, k, m } = this._sims3([1.5, 2.5, 1.2, 2, 3, 0.5]), n = this._names(6), A = n.slice(0, 3).join(''), B = n.slice(3).join(''), p = l[0] + l[1] + l[2], i = this._p([0, 2]); return this._dec(`Un triangle ${A} a pour côtés ${this._cms(l)}. Un triangle ${B} lui est semblable. Son ${i ? 'plus grand côté' : 'plus petit côté'} mesure ${this._dv(m[i])} cm. Quel est le périmètre de ${B} ?`, p * k, [p, p + m[i] - l[i], m[i] * 3], `Rapport : ${this._dv(m[i])} ÷ ${l[i]} = ${this._dv(k)}. Périmètre : ${p} × ${this._dv(k)} = ${this._dv(p * k)}.`, 'Le périmètre est multiplié par le même rapport.', 'cm'); },
  // Situations réelles : a correspond à b (unités u), c correspond à la réponse (unité v)
  REAL27: [
    { t: (a, b, c) => `Je pose un miroir au sol. Dedans, je vois le haut d’un mur. Mes yeux sont à ${b} m du sol. Je suis à ${a} m du miroir. Le mur est à ${c} m du miroir. Les deux triangles sont semblables. Quelle est la hauteur du mur ?`, a: [2, 1.2, 2.5], b: [1.5, 1.6, 1.4], c: [4, 5, 6, 8, 9, 10], u: 'm' },
    { t: (a, b, c) => `Le plan d’un jardin triangulaire est semblable au jardin réel. Un côté de ${a} cm sur le plan mesure ${b} m en réalité. Un autre côté mesure ${c} cm sur le plan. Combien mesure ce côté en réalité ?`, a: [4, 5, 8], b: [6, 10, 12, 18], c: [3, 6, 7, 9, 11], u: 'm' },
    { t: (a, b, c) => `Une voile et sa maquette sont deux triangles semblables. Le bas de la maquette mesure ${a} cm, celui de la voile ${b} m. La maquette a une hauteur de ${c} cm. Quelle est la hauteur de la voile ?`, a: [5, 8, 10], b: [2, 3, 4, 2.5], c: [12, 14, 16, 18, 20], u: 'm' },
    { t: (a, b, c) => `Une photo montre un toit triangulaire. Il est semblable au toit réel. Sa base mesure ${a} cm sur la photo et ${b} m en réalité. Son côté penché mesure ${c} cm sur la photo. Combien mesure ce côté en réalité ?`, a: [6, 8, 12], b: [9, 7.2, 6, 10.8], c: [5, 7, 9, 10], u: 'm' }],
  d27() { for (;;) { const S = this._p(this.REAL27), a = this._p(S.a), b = this._p(S.b), c = this._p(S.c), v = AireKit._r(c * b / a), d = x => this._dv(x); if (!this._ok1(v) || c === a || v === c || (S.c[0] === 5 && 2 * c <= a)) continue; return this._dec(S.t(d(a), d(b), d(c)), v, [Math.round(c * a / b * 10) / 10, Math.abs(c + b - a), c * b], `${d(c)} × ${d(b)} ÷ ${d(a)} = ${d(v)}`, 'Écris les longueurs qui se correspondent dans un tableau.', S.u); } },
  e27() {
    const r = this._draw27(), { A, B, i, j, l, m, s } = r, d = x => this._dv(x), [p, q, z] = [l[j], m[i], l[i]].map(d);
    return { ...LitKit._q(`Les triangles ${A.join('')} et ${B.join('')} sont semblables. ${this.SAME} ${r.say}. Quel calcul donne ${s(B, j)} ?`, `${p} × ${q} ÷ ${z}`, [`${p} × ${z} ÷ ${q}`, `${z} × ${q} ÷ ${p}`, `${p} + ${q} − ${z}`], `${s(A, i)} correspond à ${s(B, i)}. Le rapport est ${q} ÷ ${z}.`), figure: r.f };
  },

  // ---------- an28 : brevet, alignés ou non ? ----------
  _line28(ok = Math.random() < 0.45) { const s = ok ? 180 : 180 + this._p([-4, -3, -2, 2, 3, 4]); for (;;) { const g0 = this._p([90, 90, this._int(50, 100)]), g1 = this._int(26, 64), g2 = s - g0 - g1; if (g2 >= 32 && g2 <= 85 && g1 !== g2) return { g: [g0, g1, g2], s }; } },
  _alt28(n) { const [A, B, C, F, G] = n; return `Du point ${B} partent quatre segments, vers ${A}, ${C}, ${F} et ${G}, dans cet ordre.`; },
  a28() {
    let n, r; const f = this._fit(() => { n = this._names(5); r = this._line28(); const [A, B, C, F, G] = n, g = r.g; return this.fan(n, g, [9, 8, 8, 9], { t: g.map(x => `${x}°`), flip: Math.random() < 0.5, alt: `${this._alt28(n)} Angle ${A}${B}${C} : ${g[0]} degrés. Angle ${C}${B}${F} : ${g[1]} degrés. Angle ${F}${B}${G} : ${g[2]} degrés.` }); }), [A, B, , , G] = n, { g, s } = r, o = s === 180 ? this._p([178, 182]) : 360 - s;
    return { ...this._ask(`Les points ${A}, ${B} et ${G} sont-ils alignés ?`, s === 180 ? 'Oui : la somme est 180°' : `Non : la somme est ${s}°`, s === 180 ? ['Oui : la somme est 180°', `Non : la somme est ${o}°`, `Oui : la somme est ${o}°`, 'On ne peut pas savoir'] : [`Non : la somme est ${s}°`, 'Oui : la somme est 180°', `Oui : ${s}°, c’est presque 180°`, 'On ne peut pas savoir'], `${g.join(' + ')} = ${s}`), figure: f };
  },
  b28() {
    let n, r; const f = this._fit(() => { do r = this._line28(); while (r.g[0] !== 90 || r.g[1] % 2); n = this._names(5); const [A, B, C, F, G] = n, g = r.g; return this.fan(n, g, [6, 8, 8, 8], { more: [[A, C], [C, F]], t: [null, null, `${g[2]}°`], flip: Math.random() < 0.5, alt: `${this._alt28(n)} On a aussi tracé [${A}${C}] et [${C}${F}]. Angle ${F}${B}${G} : ${g[2]} degrés.` }); }), [A, B, C, F, G] = n, { g, s } = r, h = (180 - g[1]) / 2;
    const L = `${A}${B}${C} est rectangle en ${B}. ${C}${B}${F} est isocèle en ${B}, et l’angle ${B}${C}${F} mesure ${h}°. L’angle ${F}${B}${G} mesure ${g[2]}°.`, T = `Les points ${A}, ${B} et ${G} sont-ils alignés ?`, all = ['Oui, la somme est 180°', 'Non, la somme n’est pas 180°', 'Oui, cela se voit sur la figure', 'On ne peut pas savoir'], right = all[s === 180 ? 0 : 1], e = `90 + ${g[1]} + ${g[2]} = ${s}`;
    return { ...this._ask(`${L} ${T}`, right, all, e), long: L, figure: f, subs: [this._stepDeg(`Combien mesure l’angle ${C}${B}${F} ?`, g[1], [h, 180 - h, 90 - h], `180 − 2 × ${h} = ${g[1]}`, 'Les deux angles à la base sont égaux.'), this._stepDeg(`Quelle est la somme des trois angles de sommet ${B} ?`, s, [180 - (s - 180) || 180, g[1] + g[2], s + 10], e, `L’angle ${A}${B}${C} mesure 90°.`), this._choose(T, right, all, 'Les points sont alignés seulement si la somme est exactement 180°.')] };
  },
  c28() {
    const [A, B, C] = this._names(3), v = this._int(3, 12);
    if (Math.random() < 0.6) { const h = this._int(48, 82), s = 180 - 2 * h; return this._deg(`${B}${A} = ${B}${C} = ${v} cm. L’angle ${B}${A}${C} mesure ${h}°. Combien mesure l’angle ${A}${B}${C} ?`, s, [h, 180 - h, 90 - h > 0 ? 90 - h : h - 20], `Le triangle est isocèle en ${B} : 180 − 2 × ${h} = ${s}.`, `Le triangle est isocèle en ${B}.`); }
    const near = Math.random() < 0.5, c = near ? 60 : 30; return this._deg(`${A}${B}${C} est rectangle en ${A}. ${near ? `${A}${B}` : `${A}${C}`} = ${v} cm et ${B}${C} = ${2 * v} cm. On donne cos(60°) = 0,5. Combien mesure l’angle ${A}${B}${C} ?`, c, [90 - c, 45, 50], near ? `${v} ÷ ${2 * v} = 0,5 : l’angle mesure 60°.` : `Le cosinus de l’angle ${A}${C}${B} est 0,5 : il mesure 60°. Puis 90 − 60 = 30.`, near ? 'Cosinus : côté adjacent ÷ hypoténuse.' : `Cherche d’abord l’angle ${A}${C}${B}.`);
  },
  TRIO: [[3, 4, 5], [5, 12, 13], [6, 8, 10], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]],
  d28() {
    const n = this._names(3), [a, b, c] = this._p(this.TRIO), ok = Math.random() < 0.65, z = ok ? c : c + this._p([1, -1]), i = this._int(0, 2), R = n[i], [S, T] = this._mix(n.filter(x => x !== R)), L = this._mix([`${R}${S} = ${a} cm`, `${R}${T} = ${b} cm`, `${S}${T} = ${z} cm`]), all = [...n.map(x => `En ${x}`), 'Il n’a pas d’angle droit'], v = a * a + b * b;
    return LitKit._q(`${L[0]}, ${L[1]} et ${L[2]}. Où se trouve l’angle droit du triangle ${n.join('')} ?`, ok ? `En ${R}` : all[3], all.filter(x => x !== (ok ? `En ${R}` : all[3])), ok ? `${a}² + ${b}² = ${v} et ${c}² = ${v} : l’angle droit est en face de [${S}${T}].` : `${a}² + ${b}² = ${v}, mais ${z}² = ${z * z}.`);
  },
  e28() {
    let n, g; const f = this._fit(() => { g = this._line28(true).g; n = this._names(5); return this.fan(n, g, [9, 8, 8, 9], { t: [`${g[0]}°`, `${g[1]}°`, '?'], flip: Math.random() < 0.5, alt: `${this._alt28(n)} Deux angles mesurent ${g[0]} et ${g[1]} degrés. Le troisième est à trouver.` }); }), [A, B, , F, G] = n;
    return { ...this._deg(`Les points ${A}, ${B} et ${G} sont alignés. Combien mesure l’angle ${F}${B}${G} ?`, g[2], [g[0] + g[1], 180 - g[0], 180 - g[1], 90 - g[1]], `180 − ${g[0]} − ${g[1]} = ${g[2]}`, 'Les trois angles forment un angle plat.'), figure: f };
  },

  // ---------- an29 : brevet, deux triangles semblables ----------
  LEGS: [[8, 6, 10], [6, 8, 10], [12, 9, 15], [9, 12, 15], [12, 5, 13], [16, 12, 20], [4.8, 3.6, 6], [3.2, 2.4, 4]],
  _sq29(K = [0.5, 0.75, 1.5, 0.8, 1.2, 0.6]) { for (;;) { const [b, c, h] = this._p(this.LEGS), k = this._p(K), [d, e, q] = [b, c, h].map(x => AireKit._r(x * k)); if ([d, e, q].every(this._ok1)) return { b, c, h, d, e, q, k }; } },
  _draw29(show, o = {}) { let r; const f = this._fit(() => { const n = this._names(5), v = this._sq29(), [A, B, C, D, E] = n, len = { [A + B]: v.b, [A + C]: v.c, [B + C]: v.h, [A + D]: v.d, [A + E]: v.e, [D + E]: v.q }, key = { AB: A + B, AC: A + C, BC: B + C, AD: A + D, AE: A + E, DE: D + E }; r = { n, v, key }; return this.cross9(n, [v.b, v.c, v.d, v.e], { rot: this._p([0, 20, -20, 35]), flip: Math.random() < 0.5, ...o, t: Object.fromEntries(show.map(k => [key[k], `${this._dv(len[key[k]])} cm`])), alt: `Les segments [${B}${D}] et [${C}${E}] se coupent en ${A}. Ils forment deux triangles ${A}${B}${C} et ${A}${D}${E}.${show.map(k => ` ${key[k]} = ${this._dv(len[key[k]])} centimètres.`).join('')}` }); }); return { ...r, f }; },
  a29() { const { n: [A, B, C, D, E], v, f } = this._draw29(['AB', 'AD', 'BC']), d = x => this._dv(x); return { ...this._dec(`[${B}${D}] et [${C}${E}] se coupent en ${A}. Les droites (${B}${C}) et (${D}${E}) sont parallèles. Combien mesure ${D}${E} ?`, v.q, [Math.round(v.h * v.b / v.d * 10) / 10, v.h + v.d - v.b, v.d + v.h], `Théorème de Thalès : ${d(v.h)} × ${d(v.d)} ÷ ${d(v.b)} = ${d(v.q)}.`, `[${A}${D}] correspond à [${A}${B}].`, 'cm'), figure: f }; },
  b29() {
    const { n: [A, B, C, D, E], v, f } = this._draw29(['AB', 'AC', 'BC', 'AD']), d = x => this._dv(x), sq = x => d(x * x), S = AireKit._r(v.d * v.e / 2), L = `Les droites (${B}${C}) et (${D}${E}) sont parallèles. ${B}, ${A}, ${D} sont alignés, ${C}, ${A}, ${E} aussi.`, T = `Quelle est l’aire du triangle ${A}${D}${E} ?`, q = this._dec(`${L} ${T}`, S, [v.d * v.e, v.d + v.e, v.b * v.c / 2], `${d(v.d)} × ${d(v.e)} ÷ 2 = ${d(S)}`, `Le triangle ${A}${D}${E} est rectangle en ${A}.`, 'cm²');
    return { ...q, long: L, figure: f, subs: [this._choose(`Quelle est la nature du triangle ${A}${B}${C} ?`, `Rectangle en ${A}`, [`Rectangle en ${A}`, `Rectangle en ${B}`, `Isocèle en ${A}`, 'Équilatéral'], `${d(v.b)}² + ${d(v.c)}² = ${sq(v.h)} et ${d(v.h)}² = ${sq(v.h)}.`), this._decStep(`Combien mesure ${A}${E} ?`, v.e, [Math.round(v.c * v.b / v.d * 10) / 10, v.c + v.d - v.b, v.d], `${d(v.c)} × ${d(v.d)} ÷ ${d(v.b)} = ${d(v.e)}`, `[${A}${E}] correspond à [${A}${C}].`, 'cm'), { t: T, choices: q.choices, right: q.answerIndex, e: `L’angle ${D}${A}${E} est droit aussi : ${q.explain}`, write: q.write }] };
  },
  WHY29: { alt: 'Alternes-internes, droites parallèles', opp: 'Opposés par le sommet', cor: 'Correspondants, droites parallèles', iso: 'Angles à la base d’un triangle isocèle' },
  c29() { const { n: [A, B, C, D, E], f } = this._draw29([]), k = this._p(['alt', 'alt', 'opp']), [x, y] = k === 'opp' ? [B + A + C, D + A + E] : this._p([[A + B + C, A + D + E], [A + C + B, A + E + D]]); return { ...this._ask(`Les droites (${B}${C}) et (${D}${E}) sont parallèles. Pourquoi les angles ${x} et ${y} sont égaux ?`, this.WHY29[k], Object.values(this.WHY29), k === 'opp' ? `Ils ont le même sommet ${A}, et leurs côtés se prolongent.` : `Ils sont entre les parallèles, de part et d’autre de la droite (${x[1] === B ? B + D : C + E}).`), figure: f }; },
  // Aire du quadrilatère : quatre triangles rectangles de même sommet
  d29() {
    let v, n; const f = this._fit(() => { for (;;) { v = this._sq29([0.5, 0.75, 1.5, 0.8, 0.6]); if (this._ok1((v.b + v.d) * (v.c + v.e) / 2)) break; } n = this._names(5); const [A, B, C, D, E] = n, u = x => `${this._dv(x)} cm`; return this.cross9(n, [v.b, v.c, v.d, v.e], { side: true, sq: true, t: { [A + B]: u(v.b), [A + C]: u(v.c), [A + D]: u(v.d), [A + E]: u(v.e) }, bw: 235, bh: 150, alt: `Quadrilatère ${B}${C}${D}${E}. Ses diagonales sont perpendiculaires en ${A}. ${A}${B} = ${u(v.b)}, ${A}${C} = ${u(v.c)}, ${A}${D} = ${u(v.d)}, ${A}${E} = ${u(v.e)}.` }); }), [A, B, C, D, E] = n, d = x => this._dv(x), P = [[v.b, v.c], [v.c, v.d], [v.d, v.e], [v.e, v.b]].map(([x, y]) => AireKit._r(x * y / 2)), S = AireKit._r(P.reduce((x, y) => x + y, 0));
    return { ...this._dec(`Les diagonales de ${B}${C}${D}${E} sont perpendiculaires. Quelle est l’aire de ${B}${C}${D}${E} ?`, S, [2 * S, v.b + v.c + v.d + v.e, P[0]], `J’ajoute les aires des quatre triangles rectangles : ${P.map(d).join(' + ')} = ${d(S)}.`, `Partage la figure en quatre triangles rectangles de sommet ${A}.`, 'cm²'), figure: f };
  },
  e29() { const { n: [A, B, C, D, E], f } = this._draw29([]), S = [[A + D, A + B], [A + E, A + C], [D + E, B + C]], i = this._int(0, 2), j = (i + this._int(1, 2)) % 3, l = 3 - i - j, w = ([x, y]) => `${x} ÷ ${y}`; return { ...LitKit._q(`Les triangles ${A}${B}${C} et ${A}${D}${E} sont semblables. ${this.SAME} Quel quotient est égal à ${w(S[i])} ?`, w(S[j]), [w([S[j][1], S[j][0]]), w([S[j][0], S[l][1]]), w([S[l][1], S[l][0]])], `[${S[j][0]}] correspond à [${S[j][1]}].`), figure: f }; }
});
for (const kind of [25, 26, 27, 28, 29].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'ang', make() { return AngKit.question(kind); } });
