/* ===== 2 · DATA QUESTIONS « SYMÉTRIES ET TRANSFORMATIONS » : 5e, sy6 à sy10 (demi-tour, symétrique par rapport à un point, propriétés, centre de symétrie, frises et pavages). Aucun DOM. Notes : docs/contenu/symetries_transformations_lot2.md =====
   Même principe que 2-sym.js : `geo.info` garde les données de la figure pour les tests. */
Object.assign(SymKit, {
  half([a, b], [x, y]) { return [2 * a - x, 2 * b - y]; },   // symétrique par rapport à un point
  quart([x, y]) { return [-y, x]; },
  apart(A, B, d = 1) { const a = this.box(A), b = this.box(B); return b[0] - a[2] >= d || a[0] - b[2] >= d || b[1] - a[3] >= d || a[1] - b[3] >= d; },
  inside(l, w, h) { return l.every(([x, y]) => x >= 0 && y >= 0 && x <= w && y <= h); },
  _motif(L = this.MOTIFS) { let M = this._p(L); if (Math.random() < 0.5) M = M.map(([x, y]) => [-x, y]); if (Math.random() < 0.5) M = M.map(([x, y]) => [x, -y]); const b = this.box(M); return this.move(M, -b[0], -b[1]); },
  // Quatre figures 2 possibles : demi-tour autour de O, pliée, glissée (à la place de l'image), demi-tour mais O n'est plus au milieu
  variantsO(M, O, far) {
    const S = M.map(p => this.half(O, p)), b = this.box(S), at = l => { const c = this.box(l); return this.move(l, b[0] - c[0], b[1] - c[1]); };
    return { yes: S, fold: at(M.map(([x, y]) => [-x, y])), slide: at(M), far: this.move(S, ...far) };
  },
  _poseO(w, h) {
    for (let i = 0; i < 4000; i++) {
      const m = this._motif(), b = this.box(m), M = this.move(m, this._int(0, w - b[2]), this._int(0, h - b[3])), O = [this._int(2, w - 2), this._int(1, h - 1)], z = Math.sign(O[0] - (this.box(M)[0] + this.box(M)[2]) / 2), V = this.variantsO(M, O, this._p([[3 * z, 0], [2 * z, 2], [2 * z, -2], [-2 * z, 2], [-2 * z, -2]])), K = Object.values(V);
      if (!z || !K.every(l => this.inside(l, w, h) && this.apart(M, l))) continue; if ([M, ...K].some(l => !this.apart(l, [O], 1))) continue; if (this.box(V.yes)[0] - this.box(M)[2] > 5 || this.box(M)[0] - this.box(V.yes)[2] > 5) continue;
      return { M, O, V };
    }
    throw new Error('motif impossible à placer');
  },

  // ---------- sy6 : reconnaître un demi-tour ----------
  GEST: { demi: 'Un demi-tour', quart: 'Un quart de tour', pli: 'Un pli', gliss: 'Un glissement' },
  WHYG: { demi: 'La figure 1, mise la tête en bas, donne la figure 2.', quart: 'La figure 1 est couchée sur le côté : elle a tourné d’un quart de tour.', pli: 'La figure 2 est retournée, comme dans un miroir.', gliss: 'La figure 1 s’est déplacée sans tourner et sans se retourner.' },
  a6() {
    const w = 12, h = 5, k = this._p(['demi', 'demi', 'quart', 'pli', 'gliss']); let M, N;
    do { const m = this._motif(), b = this.box(m); M = this.move(m, this._int(0, 2), this._int(0, h - b[3])); let n = { demi: l => l.map(([x, y]) => [-x, -y]), quart: this._p([l => l.map(p => this.quart(p)), l => l.map(([x, y]) => [y, -x])]), pli: l => l.map(([x, y]) => [-x, y]), gliss: l => l }[k](m); const c = this.box(n), y0 = this.box(M)[1]; N = this.move(n, this._int(7, 9) - c[0], (k === 'pli' ? y0 : this._int(0, h - c[3] + c[1])) - c[1]); } while (!this.inside(M, w, h) || !this.inside(N, w, h) || !this.apart(M, N, 2));
    const mid = l => { const b = this.box(l); return (b[0] + b[2]) / 2; };
    return { ...LitKit._q('Par quel geste passe-t-on de la figure 1 à la figure 2 ?', this.GEST[k], Object.keys(this.GEST).filter(x => x !== k).map(x => this.GEST[x]), this.WHYG[k]), figure: this.sheet({ s: 18, panels: [{ w, h, grid: true, polys: [[M, 'gs'], [N, 'gsi']], texts: [[[mid(M), -1], '1'], [[mid(N), -1], '2']] }], alt: `Quadrillage. Figure 1 sur les points ${this.list(M)}. Figure 2 sur les points ${this.list(N)}.`, info: { M, N } }) };
  },
  // Figure à quatre sommets nommés et son image par un demi-tour autour de O
  _twinsO(w, h, s) {
    const n = this._names(8), O = [w / 2, h / 2]; let P; do { const Q = this._p(this.QUADS), b = this.box(Q); P = this.move(Q, O[0] - this._int(1, 2) - b[2], this._int(0, h - b[3])); } while (P.some(p => p[0] < 0 || Math.hypot(p[0] - O[0], p[1] - O[1]) < 1.9)); const S = P.map(p => this.half(O, p));
    const out = l => { const c = [0, 1].map(i => l.reduce((t, p) => t + p[i], 0) / 4); return l.map(p => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); return [(p[0] - c[0]) / d * 13, (c[1] - p[1]) / d * 12 + 5]; }); };
    const R = this._mix([0, 1, 2, 3]), N1 = n.slice(0, 4), N2 = [0, 1, 2, 3].map(i => n[4 + R[i]]);
    return { N1, N2, fig: this.sheet({ s, panels: [{ w, h, grid: true, polys: [[P, 'gs'], [S, 'gsi']], centers: [[O, 'O']], dots: [...P.map((p, i) => [p, N1[i], out(P)[i]]), ...S.map((p, i) => [p, N2[i], out(S)[i]])] }], alt: `Deux figures symétriques par rapport au point O (${O.join(' ; ')}). Première figure : ${N1.map((x, i) => `${x} (${P[i].join(' ; ')})`).join(', ')}. Seconde figure : ${N2.map((x, i) => `${x} (${S[i].join(' ; ')})`).join(', ')}.`, info: { O, at: Object.fromEntries([...N1.map((x, i) => [x, P[i]]), ...N2.map((x, i) => [x, S[i]])]) } }) };
  },
  b6() {
    const { N1, N2, fig } = this._twinsO(10, 4, 22), [i, j, k] = this._mix([0, 1, 2, 3]), L = 'Les deux figures sont symétriques par rapport à O.', sd = (n, x) => `[${n[x]}${n[(x + 1) % 4]}]`, T = `On refait un demi-tour autour de O. Sur quel point arrive ${N2[k]} ?`, e = `Un deuxième demi-tour ramène ${N2[k]} sur ${N1[k]}.`;
    return { ...LitKit._q(`${L} ${T}`, N1[k], N1.filter((_, x) => x !== k), e), long: L, figure: fig, subs: [
      this._step(`On fait un demi-tour autour de O. Sur quel point arrive ${N1[i]} ?`, N2[i], N2.filter((_, x) => x !== i), `O est le milieu du segment [${N1[i]}${N2[i]}].`),
      this._step(`Quel segment est le symétrique de ${sd(N1, j)} ?`, sd(N2, j), [1, 2, 3].map(z => sd(N2, (j + z) % 4)), `${N1[j]} arrive sur ${N2[j]} et ${N1[(j + 1) % 4]} arrive sur ${N2[(j + 1) % 4]}.`),
      this._step(T, N1[k], N1.filter((_, x) => x !== k), e)] };
  },
  c6() {
    const { M, O, V } = this._poseO(10, 7), K = this._mix(['yes', 'fold', 'slide', 'far']), i = K.indexOf('yes');
    return { ...LitKit._q('Sur quel dessin les deux figures sont-elles symétriques par rapport au point rouge ?', `Dessin ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `Dessin ${j + 1}`), `Sur le dessin ${i + 1}, un demi-tour autour du point rouge superpose les deux figures.`),
      figure: this.sheet({ s: 6.2, gap: 14, panels: K.map((k, j) => ({ w: 10, h: 7, polys: [[M, 'gs'], [V[k], 'gsi']], centers: [[O]], under: String(j + 1) })), alt: `Quatre dessins. Sur chacun, un point rouge (${O.join(' ; ')}) et deux figures. ${K.map((k, j) => `Dessin ${j + 1} : figure sur ${this.list(V[k])}.`).join(' ')} L’autre figure est toujours sur ${this.list(M)}.`, info: { M, L: K.map(k => V[k]), O } }) };
  },
  SEEN6: ['Un sablier que l’on renverse', 'La grande aiguille d’une montre, en 30 minutes', 'Un livre tourné vers la personne assise en face', 'Une carte à jouer que l’on met la tête en bas', 'La petite aiguille d’une horloge, en 6 heures', 'Un plan de la ville que l’on tient à l’envers'],
  NOT6: ['La grande aiguille d’une montre, en 15 minutes', 'Le reflet d’un arbre dans l’eau', 'Un tiroir que l’on ouvre', 'Une feuille que l’on plie en deux', 'Un ascenseur qui monte', 'Une photo que l’on agrandit', 'La grande aiguille d’une montre, en une heure', 'Ton image dans un miroir', 'Une valise sur un tapis roulant'],
  d6() { return LitKit._q('Quelle situation fait penser à un demi-tour ?', this._p(this.SEEN6), this._mix(this.NOT6).slice(0, 3), 'Un demi-tour correspond à un angle de 180°.'); },
  TRUE6: ['Une symétrie centrale est un demi-tour autour d’un point.', 'Deux figures symétriques par rapport à un point ont la même taille.', 'Un demi-tour correspond à un angle de 180°.', 'Après deux demi-tours autour de O, une figure revient à sa place.', 'Un demi-tour autour de O laisse le point O à sa place.'],
  FALSE6: ['Une symétrie centrale est un pli le long d’une droite.', 'Un demi-tour correspond à un angle de 90°.', 'Un demi-tour agrandit les figures.', 'Une figure qui glisse sans tourner a fait un demi-tour.', 'Symétrie centrale et symétrie axiale désignent le même geste.', 'Un demi-tour se fait autour d’une droite.', 'Il faut quatre demi-tours pour faire un tour complet.'],
  e6() { const q = this._true(this.TRUE6, this.FALSE6); q.explain = 'Imagine la figure qui tourne la tête en bas, autour d’un point.'; return q; },

  // ---------- sy7 : le symétrique d'un point par rapport à un point ----------
  _way([x, y]) { const n = v => `${Math.abs(v)} carreau${Math.abs(v) > 1 ? 'x' : ''}`, a = x ? `${n(x)} vers la ${x > 0 ? 'droite' : 'gauche'}` : '', b = y ? `${n(y)} vers le ${y > 0 ? 'haut' : 'bas'}` : ''; return [a, b].filter(Boolean).join(' et '); },
  a7() {
    const w = 10, h = 6;
    for (;;) {
      const O = [this._int(3, 7), this._int(2, 4)], d = [this._int(-4, 4), this._int(-3, 3)], M = [O[0] - d[0], O[1] - d[1]], ok = [O[0] + d[0], O[1] + d[1]], free = p => this.inside([p], w, h); if (!free(M) || !free(ok) || Math.hypot(...d) < 1.9) continue;
      const bad = this._mix([[ok[0], M[1]], [M[0], ok[1]], [O[0] - d[1], O[1] + d[0]], [O[0] + d[1], O[1] - d[0]], [ok[0] + 2, ok[1]], [ok[0] - 2, ok[1]], [ok[0], ok[1] + 2], [ok[0], ok[1] - 2]]), l = []; for (const p of bad) if (l.length < 3 && free(p) && [ok, M, O, ...l].every(q => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) > 1)) l.push(p); if (l.length < 3) continue;
      const [m, ...n] = this._names(5), P = this._mix([ok, ...l]), i = P.indexOf(ok);
      return { ...LitKit._q(`Quel point est le symétrique de ${m} par rapport à O ?`, n[i], n.filter((_, j) => j !== i), `De ${m} à O : ${this._way(d)}. On refait le même trajet à partir de O.`), figure: this.sheet({ s: 20, panels: [{ w, h, grid: true, centers: [[O, 'O']], dots: [[M, m], ...P.map((p, j) => [p, n[j]])] }], alt: `Quadrillage. Points : O (${O.join(' ; ')}), ${[[M, m], ...P.map((p, j) => [p, n[j]])].map(([p, x]) => `${x} (${p.join(' ; ')})`).join(', ')}.`, info: { O, M, at: Object.fromEntries(P.map((p, j) => [n[j], p])) } }) };
    }
  },
  _red2(f) { f.geo.els.forEach(e => { if (e.t === 'O') e.c = 'gcn'; }); return f; },
  b7() {
    const [m] = this._names(1), n = this._int(2, 12), L = `Le segment [${m}O] mesure ${n} cm. On construit ${m}′, le symétrique de ${m} par rapport à O.`, T = `Combien mesure le segment [${m}${m}′] ?`, e = `O est le milieu de [${m}${m}′] : ${n} + ${n} = ${2 * n}.`;
    return { ...this._num(`${L} ${T}`, 2 * n, [n, n + 2, 4 * n], e, 'cm'), write: undefined, long: L, subs: [
      this._step('Que trace-t-on d’abord ?', `La demi-droite [${m}O)`, [`La demi-droite [O${m})`, `La perpendiculaire à (${m}O) en O`, `Une parallèle à (${m}O)`], `On part de ${m}, on passe par O et on continue tout droit.`),
      this._stepNum(`À quelle distance de O place-t-on ${m}′ ?`, n, [2 * n, n + 1, n + 2], `O est le milieu de [${m}${m}′] : O${m}′\u00a0=\u00a0O${m}.`, 'cm'),
      this._stepNum(T, 2 * n, [n, n + 2, 4 * n], e, 'cm')], figure: this._red2(AngKit._fit(() => AngKit.fig({ pts: { [m]: [0, 0], O: [5, 0] }, segs: [[m, 'O', { c: 'gk', t: `${n} cm` }]], dots: [m, 'O'], rot: this._p([0, 25, -25, 60, 150, 180, 210]), bw: 120, bh: 62, alt: `Un segment d’extrémités ${m} et O. Il mesure ${n} centimètres.` }))) };
  },
  c7() {
    const [a, b] = this._names(2), n = this._int(3, 18), S = `${b} est le symétrique de ${a} par rapport à O.`, k = this._int(0, 2);
    if (k === 0) return this._num(`${S} O${a} = ${n} cm. Combien mesure le segment [${a}${b}] ?`, 2 * n, [n, n + 2, 4 * n], `O est le milieu de [${a}${b}] : ${n} × 2 = ${2 * n}.`, 'cm');
    if (k === 1) return this._num(`${S} ${a}${b} = ${2 * n} cm. Combien mesure le segment [O${b}] ?`, n, [2 * n, 4 * n, n + 1], `O est le milieu de [${a}${b}] : ${2 * n} ÷ 2 = ${n}.`, 'cm');
    return this._num(`${S} O${a} = ${n} cm. Combien mesure le segment [O${b}] ?`, n, [2 * n, n + 2, n + 1], `O est le milieu de [${a}${b}], donc les deux longueurs sont égales.`, 'cm');
  },
  d7() {
    const [a, b, c] = this._names(3), mid = (x, y, z) => `${x} est le milieu de [${y}${z}]`, sy = (x, y, z) => `${x} est le symétrique de ${y} par rapport à ${z}`;
    return Math.random() < 0.5 ? LitKit._q(`${sy(a, b, c)}. Quelle phrase est vraie ?`, mid(c, a, b), [mid(a, b, c), mid(b, a, c), `(${a}${c}) et (${b}${c}) sont perpendiculaires`], `Un demi-tour autour de ${c} échange ${a} et ${b}.`)
      : LitKit._q(`${mid(c, a, b)}. Quelle phrase est vraie ?`, sy(a, b, c), [sy(c, a, b), sy(b, c, a), sy(a, c, b)], `Un demi-tour autour de ${c} échange ${a} et ${b}.`);
  },
  e7() {
    const [m] = this._names(1), a = this._int(2, 9), b = this._p([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a)), X = this._p([['droite', 'gauche'], ['gauche', 'droite']]), Y = this._p([['haut', 'au-dessus', 'en dessous'], ['bas', 'en dessous', 'au-dessus']]), at = (p, x, q, y) => `${p} à ${x} et ${q} ${y}`;
    return LitKit._q(`De ${m} à O, on compte ${a} carreaux vers la ${X[0]}, puis ${b} vers le ${Y[0]}. À combien de carreaux de O est ${m}′, le symétrique de ${m} par rapport à O ?`, at(a, X[0], b, Y[1]), [at(a, X[1], b, Y[2]), at(2 * a, X[0], 2 * b, Y[1]), at(b, X[0], a, Y[1])], `On refait le même trajet à partir de O : ${a} vers la ${X[0]}, puis ${b} vers le ${Y[0]}.`);
  },

  // ---------- sy8 : ce que le demi-tour conserve ----------
  // Deux triangles symétriques par rapport à O, sans quadrillage. t = [AB, BC, AC]
  twinO(n, m, o = {}) {
    const [a, b, c] = o.t || [6, 5, 7], x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(c * c - x * x), T = this.turn([[0, 0], [a, 0], [x, y]], o.tilt || 0), hi = Math.max(...T.map(p => p[0])), ys = T.map(p => p[1]), md = (Math.min(...ys) + Math.max(...ys)) / 2, P = T.map(([u, v]) => [u - hi - (o.gap || 1.5), v - md + (o.up === undefined ? 1.5 : o.up)]), Q = P.map(p => this.half([0, 0], p));
    const seg = (N, cl, w) => [[0, 1, 0], [1, 2, 1], [0, 2, 2]].map(([i, j, k]) => [N[i], N[j], { c: cl, ...(w && w[k] ? { t: w[k] } : {}) }]);
    return this._red2(AngKit.fig({ pts: { ...Object.fromEntries(P.map((p, i) => [n[i], p])), ...Object.fromEntries(Q.map((p, i) => [m[i], p])), O: [0, 0] }, dots: ['O'], segs: [...seg(n, 'gs gn', o.w), ...seg(m, 'gsi gn', o.w2), ...(o.link || []).map(([p, q]) => [p, q, { c: 'gh' }])], arcs: o.arcs, bw: o.bw || 262, bh: o.bh || 112, alt: o.alt, info: { O: [0, 0], P: Object.fromEntries([...P.map((p, i) => [n[i], p]), ...Q.map((p, i) => [m[i], p])]) } }));
  },
  _duoO() { const n = this._names(6), N = n.slice(0, 3), m = n.slice(3), t = this._mix(this._p(this.TRI)), S = `Par rapport à O, les symétriques de ${N[0]}, ${N[1]} et ${N[2]} sont ${m[0]}, ${m[1]} et ${m[2]}.`, L = [[0, 1], [1, 2], [0, 2]], sg = (l, k) => l[L[k][0]] + l[L[k][1]]; return { N, m, t, S, sg, f: o => AngKit._fit(() => this.twinO(N, m, { t, tilt: this._int(0, 11) * 30, gap: 2.4, up: this._p([-2, -1, 1, 2]), alt: `Triangles ${N.join('')} et ${m.join('')}, symétriques par rapport au point O.`, ...(o || {}) })) }; },
  a8() {
    const { N, m, t, S, sg, f } = this._duoO(), k = this._int(0, 2);
    return { ...this._num(`${S} ${sg(N, 0)} = ${t[0]} cm, ${sg(N, 1)} = ${t[1]} cm et ${sg(N, 2)} = ${t[2]} cm. Combien mesure le segment [${sg(m, k)}] ?`, t[k], [2 * t[k], ...t.filter((_, i) => i !== k)], `[${sg(m, k)}] est le symétrique de [${sg(N, k)}] : il a la même longueur.`, 'cm'), figure: f() };
  },
  b8() {
    const [a, b, c, d] = this._names(4), n = this._int(3, 15), L = `Par rapport à O, ${c} est le symétrique de ${a}, et ${d} est le symétrique de ${b}. ${a}${b} = ${n} cm.`, T = `Quelle est la nature du quadrilatère ${a}${b}${c}${d} ?`, r = 'Un parallélogramme', w = ['Un cerf-volant quelconque', 'Un triangle', 'On ne peut pas savoir'], e = `Les diagonales [${a}${c}] et [${b}${d}] ont le même milieu O.`, A = [-this._int(5, 7), this._int(1, 3)], B = [-this._int(1, 2), this._p([-4, 4.5])];
    return { ...LitKit._q(`${L} ${T}`, r, w, e), long: L, subs: [
      this._step(`Quelle droite est la symétrique de (${a}${b}) par rapport à O ?`, `(${c}${d})`, [`(${a}${d})`, `(${b}${c})`, `(${a}${c})`], `${a} donne ${c} et ${b} donne ${d}.`),
      this._step(`Comment sont les droites (${a}${b}) et (${c}${d}) ?`, 'Parallèles', ['Perpendiculaires', 'Sécantes', 'Confondues'], 'Le symétrique d’une droite par rapport à un point est une droite parallèle.'),
      this._stepNum(`Combien mesure le segment [${c}${d}] ?`, n, [2 * n, n + 2, n + 1], `[${c}${d}] est le symétrique de [${a}${b}] : il a la même longueur.`, 'cm'),
      this._step(T, r, w, e)], figure: this._red2(AngKit._fit(() => AngKit.fig({ pts: { [a]: A, [b]: B, [c]: this.half([0, 0], A), [d]: this.half([0, 0], B), O: [0, 0] }, dots: ['O'], segs: [[a, b, { c: 'gs gn' }], [c, d, { c: 'gsi gn' }], [a, c, { c: 'gh' }], [b, d, { c: 'gh' }]], bw: 190, bh: 88, alt: `Segment [${a}${b}] et son symétrique [${c}${d}] par rapport à O.`, info: { at: { [a]: A, [b]: B } } }))) };
  },
  c8() {
    const { N, m, S, sg, f } = this._duoO(), k = this._int(0, 2), o = [0, 1, 2].filter(i => i !== k), D = s => `(${s})`, z = Math.random() < 0.5, [X, Y] = z ? [N, m] : [m, N];
    return { ...LitKit._q(`${S} Quelle droite est parallèle à ${D(sg(X, k))} ?`, D(sg(Y, k)), [...o.map(i => D(sg(Y, i))), D(sg(X, o[0]))], `(${sg(Y, k)}) est la symétrique de (${sg(X, k)}) par rapport à O : elles sont parallèles.`), figure: f() };
  },
  d8() {
    const { N, m, S } = this._duoO(), p = this._int(31, 74), q = this._p([32, 38, 41, 47, 53, 59, 66, 71, 77].filter(x => Math.abs(x - p) > 4)), [i, j] = this._mix([0, 1, 2]), A = (l, k) => l[(k + 1) % 3] + l[k] + l[(k + 2) % 3], w = Math.random() < 0.5 ? [i, p] : [j, q], r = [w[1] === p ? q : p, 180 - p - q, 180 - w[1]];
    return this._num(`${S} L’angle ${A(N, i)} mesure ${p}° et l’angle ${A(N, j)} mesure ${q}°. Combien mesure l’angle ${A(m, w[0])} ?`, w[1], r, `L’angle ${A(m, w[0])} est le symétrique de l’angle ${A(N, w[0])} : il a la même mesure.`, '°');
  },
  TRUE8: ['Le symétrique d’un segment est un segment de même longueur.', 'Trois points alignés ont des symétriques alignés.', 'Une figure et sa symétrique ont la même aire.', 'Le symétrique d’un cercle est un cercle de même rayon.', 'Une droite qui ne passe pas par O a pour symétrique une droite parallèle.', 'Un angle et son symétrique ont la même mesure.'],
  FALSE8: ['Une droite et sa symétrique sont toujours perpendiculaires.', 'Le symétrique d’un segment est deux fois plus long.', 'Un angle aigu a pour symétrique un angle obtus.', 'Trois points alignés ont pour symétriques les sommets d’un triangle.', 'Plus une figure est loin de O, plus sa symétrique est grande.', 'Deux droites parallèles ont des symétriques qui se coupent.', 'Le symétrique d’un cercle a un diamètre deux fois plus petit.'],
  e8() { const q = this._true(this.TRUE8, this.FALSE8); q.prompt = 'On fait un demi-tour autour de O. Quelle phrase est vraie ?'; q.explain = 'Le demi-tour conserve les longueurs, les angles, l’alignement et le parallélisme.'; return q; },

  // ---------- sy9 : le centre de symétrie d'une figure ----------
  CENT: { yes: ['rect', 'carre', 'los', 'para', 'hexa', 'star4', 'plus', 'ess', 'haa'], no: ['cerf', 'iso', 'equi', 'tri', 'trap', 'star', 'arrow', 'ell', 'tee', 'penta'] },
  a9() {
    const y = Math.random() < 0.6, C = this.CENT, k = this._p(y ? C.yes : C.no), K = this._mix([k, ...this._mix(y ? C.no : C.yes).slice(0, 3)]), i = K.indexOf(k), nm = this.SHAPES[k].name, R = K.map(() => this._p([0, 0, 15, -20, 30]));
    return { ...LitKit._q(y ? 'Quelle figure a un centre de symétrie ?' : 'Quelle figure n’a pas de centre de symétrie ?', `Figure ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `Figure ${j + 1}`), y ? `La figure ${i + 1}, mise la tête en bas, est la même.` : `La figure ${i + 1}, mise la tête en bas, n’est plus la même.`), figure: this.shapes(K.map((x, j) => [x, [], String(j + 1), R[j]]), { s: 6, w: 11.4, h: 11.4, gap: 6, alt: `Quatre figures. ${K.map((x, j) => `Figure ${j + 1} : ${this.SHAPES[x].name}.`).join(' ')}`, info: { L: K.map(x => this.SHAPES[x].pts), nm } }) };
  },
  b9() {
    const T0 = { rectangle: ['un rectangle', this.FOLDPTS.rectangle], losange: ['un losange', this.FOLDPTS.losange], 'carré': ['un carré', this.FOLDPTS['carré']], par: ['un parallélogramme', this.FOLDPTS.par], hexagone: ['un hexagone régulier', this._ring(6, 5, 60)] }, k = this._p(Object.keys(T0)), [nm, pts] = T0[k], z = pts.length, half = z / 2, n = this._names(z), s = this._int(0, z - 1), j = this._int(0, z - 1), a = this._int(0, z - 1), W = i => n[((i % z) + z) % z], sg = (x, y) => `[${W(x)}${W(y)}]`;
    const L = `${n.join('')} est ${nm}. ${z === 4 ? `Ses diagonales ${sg(0, 2)} et ${sg(1, 3)}` : `Ses diagonales ${sg(0, 3)}, ${sg(1, 4)} et ${sg(2, 5)}`} se coupent en O.`, T = 'O est le centre de symétrie. De quel segment est-il le milieu ?', e = `Un demi-tour autour de O échange ${W(a)} et ${W(a + half)}.`, w = z === 4 ? [sg(a, a + 1), sg(a + 1, a + 2), sg(a + 2, a + 3)] : [sg(a, a + 1), sg(a, a + 2), sg(a + 1, a + 2)];
    return { ...LitKit._q(`${L} ${T}`, sg(a, a + half), w, e), long: L, subs: [
      this._step(`On fait un demi-tour autour de O. Sur quel sommet arrive ${W(s)} ?`, W(s + half), [1, 2, 3, 4, 5].filter(x => x < z && x !== half).slice(0, 2).map(x => W(s + x)).concat(`Il reste en ${W(s)}`), `O est le milieu de ${sg(s, s + half)}.`),
      this._step(`Quel côté est le symétrique de ${sg(j, j + 1)} par rapport à O ?`, sg(j + half, j + half + 1), [sg(j + 1, j + 2), sg(j - 1, j), z === 4 ? `Il n’y en a pas` : sg(j + 2, j + 3)], `${W(j)} arrive sur ${W(j + half)} et ${W(j + 1)} arrive sur ${W(j + half + 1)}.`),
      this._step(T, sg(a, a + half), w, e)], figure: this._red2(AngKit._fit(() => { const c = [0, 1].map(i => pts.reduce((t, p) => t + p[i], 0) / z); return AngKit.fig({ pts: { ...Object.fromEntries(n.map((x, i) => [x, pts[i]])), O: c }, segs: [...n.map((x, i) => [x, W(i + 1), { c: 'gs' }]), ...Array.from({ length: half }, (_, i) => [n[i], n[i + half], { c: 'gh' }])], rot: this._p([0, 0, 12, -12]), bw: 150, bh: 92, alt: L, info: { n: n.join(''), pts, O: c } }); })) };
  },
  // Lettres d'imprimerie bien dessinées : avec un centre, sans centre
  c9() {
    const k = this._int(0, 2), both = [...'HIX'], cen = [...'NSZ'], ax = [...'ABCDEMTUVWY'], none = [...'FLPR'], [t, ok, bad, e] = [
      ['a un centre de symétrie', [...both, ...cen], [...ax, ...none], r => `Mets la lettre ${r} la tête en bas : c’est la même lettre.`],
      ['a un centre de symétrie, mais aucun axe de symétrie', cen, [...both, ...ax, ...none], r => `La lettre ${r} ne se plie pas en deux moitiés superposables, mais elle est la même la tête en bas.`],
      ['a un axe de symétrie, mais aucun centre de symétrie', ax, [...both, ...cen, ...none], r => `La lettre ${r} se plie en deux moitiés superposables, mais elle change la tête en bas.`]][k], r = this._p(ok);
    return LitKit._q(`Quelle lettre ${t} ?`, r, this._mix(bad).slice(0, 3), e(r));
  },
  GRIDC: [[[0, 0], [4, 0], [6, 4], [2, 4]], [[0, 0], [4, 0], [4, 2], [6, 2], [6, 4], [2, 4], [2, 2], [0, 2]], [[0, 0], [3, 0], [6, 3], [6, 4], [3, 4], [0, 1]], [[0, 2], [3, 0], [6, 2], [3, 4]], [[0, 0], [6, 0], [6, 4], [0, 4]], [[0, 0], [2, 1], [6, 0], [6, 4], [4, 3], [0, 4]], [[0, 0], [2, 0], [6, 4], [4, 4]]],
  d9() {
    const w = 10, h = 5; let P = this._p(this.GRIDC), l; if (Math.random() < 0.5) P = P.map(([x, y]) => [6 - x, y]); const d = [this._int(0, 4), this._int(0, 1)]; P = this.move(P, ...d); const O = [3 + d[0], 2 + d[1]];
    do { l = []; for (const p of this._mix([[2, 0], [-2, 0], [0, 2], [0, -2], [1, 2], [-1, -2], [-3, 0], [3, 0], [2, -1], [-2, 1], [-1, 2], [1, -2]])) { const q = [O[0] + p[0], O[1] + p[1]]; if (l.length < 3 && this.inside([q], w, h) && l.every(r => Math.max(Math.abs(q[0] - r[0]), Math.abs(q[1] - r[1])) > 1)) l.push(q); } } while (l.length < 3);
    const n = this._names(4), K = this._mix([O, ...l]), i = K.indexOf(O);
    return { ...LitKit._q('Quel point est le centre de symétrie de la figure ?', n[i], n.filter((_, j) => j !== i), `Un demi-tour autour de ${n[i]} superpose la figure à elle-même.`), figure: this.sheet({ s: 21, panels: [{ w, h, grid: true, halo: true, polys: [[P, 'gs']], dots: K.map((p, j) => [p, n[j]]) }], alt: `Quadrillage. Figure sur les points ${this.list(P)}. Points : ${K.map((p, j) => `${n[j]} (${p.join(' ; ')})`).join(', ')}.`, info: { pts: P, at: Object.fromEntries(K.map((p, j) => [n[j], p])) } }) };
  },
  KINDC: { cent: ['Un parallélogramme quelconque', 'Une lettre S', 'Une lettre Z', 'Une lettre N'], both: ['Un rectangle', 'Un losange', 'Un carré', 'Un hexagone régulier', 'Un cercle', 'Une lettre H'], axis: ['Un triangle équilatéral', 'Un triangle isocèle', 'Un cerf-volant quelconque', 'Un demi-cercle', 'Un pentagone régulier', 'Une lettre T'], none: ['Un triangle à côtés tous différents', 'Une lettre F', 'Une lettre L', 'Une lettre R'] },
  e9() {
    const k = this._p(['cent', 'both', 'axis', 'none']), T = { cent: ['un centre de symétrie, mais aucun axe', 'Elle est la même la tête en bas, mais aucun pli ne superpose ses deux moitiés.'], both: ['un centre et au moins un axe de symétrie', 'Elle est la même la tête en bas, et elle se plie en deux moitiés superposables.'], axis: ['au moins un axe, mais aucun centre de symétrie', 'Elle se plie en deux moitiés superposables, mais elle change la tête en bas.'], none: ['ni axe, ni centre de symétrie', 'Aucun pli et aucun demi-tour ne la superposent à elle-même.'] }[k];
    return LitKit._q(`Quelle figure a ${T[0]} ?`, this._p(this.KINDC[k]), Object.keys(this.KINDC).filter(x => x !== k).map(x => this._p(this.KINDC[x])), T[1]);
  },

  // ---------- sy10 : frises et pavages ----------
  /* Frise de `n` motifs, chacun dans une case de 4 carreaux. kind : 'O' (demi-tours), 'd' (plis), 'g' (glissements) ; k = le repère (O ou axe) est entre les motifs k et k + 1 */
  frieze(o) {
    const n = o.n || 6, M = o.M || this._motif(this.MOTIFS.slice(1, 5)), b = this.box(M), L = [this.move(M, (4 - b[2]) / 2, 0)]; for (let j = 1; j < n; j++) L.push(L[j - 1].map(([x, y]) => (o.kind === 'O' ? [8 * j - x, 4 - y] : o.kind === 'd' ? [8 * j - x, y] : [x + 4, y])));
    return this.sheet({ s: o.s || 12, panels: [{ w: 4 * n, h: 4, polys: L.map((l, j) => [l, (o.hi || []).includes(j + 1) ? 'gsi' : 'gs']), texts: L.map((_, j) => [[4 * j + 2, -1.3], String(j + 1)]), ...(o.k && o.kind === 'O' ? { centers: [[[4 * o.k, 2], 'O']] } : o.k ? { axis: { k: 'v', c: 4 * o.k }, name: '(d)' } : {}) }], alt: `Frise de ${n} motifs. Motif 1 sur les points ${this.list(L[0])}. Motif 2 sur les points ${this.list(L[1])}. ${o.k ? `${o.kind === 'O' ? 'Le point O' : 'La droite (d)'} est entre les motifs ${o.k} et ${o.k + 1}.` : ''}`, info: { L, k: o.k, kind: o.kind } });
  },
  _askF(n = 6) { const k = this._int(2, 4), kind = this._p(['O', 'd']), J = [1, 2, 3, 4, 5, 6].filter(j => 2 * k + 1 - j >= 1 && 2 * k + 1 - j <= n), j = this._p(J), r = 2 * k + 1 - j, W = kind === 'O' ? 'O' : '(d)'; return { k, kind, j, r, W, T: `Quel motif est le symétrique du motif ${j} par rapport à ${W} ?`, wr: this._mix([1, 2, 3, 4, 5, 6].filter(x => x !== j && x !== r)).slice(0, 3), e: `Les motifs ${j} et ${r} sont à la même distance de ${W}, un de chaque côté.` }; },
  a10() { const z = this._askF(); return { ...LitKit._q(z.T, `Le motif ${z.r}`, z.wr.map(x => `Le motif ${x}`), z.e), figure: this.frieze({ kind: z.kind, k: z.k }) }; },
  b10() {
    const z = this._askF(), a = this._p([3, 4, 5, 6, 7, 8, 9, 11, 12]), L = `Les 6 motifs de cette frise sont superposables. Chaque motif a une aire de ${a} cm².`, T = 'Quelle est l’aire totale des 6 motifs ?', e = `Des figures superposables ont la même aire : 6 × ${a} = ${6 * a}.`, r = z.kind === 'O' ? 'demi' : 'pli', w = [a, 6 + a, 5 * a];
    return { ...this._num(`${L} ${T}`, 6 * a, w, e, 'cm²'), write: undefined, long: L, figure: this.frieze({ kind: z.kind, k: z.k }), subs: [
      this._step('Par quel geste passe-t-on du motif 1 au motif 2 ?', this.GEST[r], Object.keys(this.GEST).filter(x => x !== r).map(x => this.GEST[x]), r === 'demi' ? 'Le motif 1, mis la tête en bas, donne le motif 2.' : 'Le motif 2 est retourné, comme dans un miroir.'),
      this._step(z.T, `Le motif ${z.r}`, z.wr.map(x => `Le motif ${x}`), z.e),
      this._stepNum(T, 6 * a, w, e, 'cm²')] };
  },
  // Hexagone régulier partagé en six triangles
  hexa(n, o = {}) {
    const V = this._ring(6, 4, 120).map(([x, y]) => [x + 5, y + 3.7]), c = [5, 3.7], put = (p, d) => { const r = Math.hypot(p[0] - 5, p[1] - 3.7); return [5 + (p[0] - 5) * (1 + d / r), 3.7 + (p[1] - 3.7) * (1 + d / r)]; };
    const ax = o.axis === undefined ? [] : [[put(V[o.axis], 1.3), put(V[(o.axis + 3) % 6], 1.3), 'gax']];
    return this.sheet({ s: o.s || 17, panels: [{ w: 10, h: 7.4, polys: [[V, 'gs'], ...(o.tri || []).map(([t, cl]) => [t.map(i => (i < 0 ? c : V[i])), cl])], segs: [...[0, 1, 2].map(i => [V[i], V[i + 3], 'gk']), ...ax], centers: [[c]], texts: [...V.map((p, i) => [put(p, o.axis !== undefined && i % 3 === o.axis % 3 ? 1.9 : 0.75), n[i]]), [[5, 4.75], 'O', 'gcn']] }], alt: o.alt || `Hexagone régulier ${n.join('')} de centre O, partagé en six triangles.`, info: { at: Object.fromEntries([...V.map((p, i) => [n[i], p]), ['O', c]]) } });
  },
  c10() {
    const n = this._names(6), cen = Math.random() < 0.5, a = this._int(0, 2), im = i => (cen ? (i + 3) % 6 : ((2 * a - i) % 6 + 6) % 6), W = cen ? 'O' : `(${n[a]}${n[a + 3]})`, tri = Math.random() < 0.6, i = this._int(0, 5), e = cen ? 'Un demi-tour autour de O échange deux sommets opposés.' : `On plie le long de ${W} : les points ${n[a]}, O et ${n[a + 3]} ne bougent pas.`, k0 = x => [...x].sort().join('');
    if (tri) { const nm = j => `${n[j]}${n[(j + 1) % 6]}O`, r = `${n[im(i)]}${n[im((i + 1) % 6)]}O`; return { ...LitKit._q(`Quel triangle est le symétrique de ${nm(i)} par rapport à ${W} ?`, r, this._mix([0, 1, 2, 3, 4, 5].filter(j => k0(nm(j)) !== k0(r) && j !== i)).slice(0, 3).map(nm), e), figure: this.hexa(n, cen ? {} : { axis: a }) }; }
    const j = cen ? i : this._p([0, 1, 2, 3, 4, 5].filter(x => x % 3 !== a)), s = x => `[${n[x]}O]`; return { ...LitKit._q(`Quel segment est le symétrique de ${s(j)} par rapport à ${W} ?`, s(im(j)), this._mix([0, 1, 2, 3, 4, 5].filter(x => x !== j && x !== im(j))).slice(0, 3).map(s), e), figure: this.hexa(n, cen ? {} : { axis: a }) };
  },
  WALL: [['Une frise en papier peint', 'motifs'], ['Un carrelage', 'carreaux'], ['Une rosace', 'pétales'], ['Un pavage', 'losanges'], ['Une mosaïque', 'triangles']],
  d10() {
    const [w, m] = this._p(this.WALL), one = m.slice(0, -1).replace(/au?x?$/, x => (m === 'carreaux' ? 'au' : x)), n = this._int(4, 12), a = this._p([3, 4, 5, 6, 7, 8, 9, 12].filter(x => x !== n)), S = `${w} est ${/^Une/.test(w) ? 'faite' : 'fait'} de ${n} ${m} superposables.`;
    return Math.random() < 0.5 ? this._num(`${S} Un ${one} a une aire de ${a} cm². Quelle est l’aire totale ?`, n * a, [n + a, n * a + a, a], `Les ${m} superposables ont la même aire : ${n} × ${a} = ${n * a}.`, 'cm²') : this._num(`${S} L’aire totale est ${n * a} cm². Quelle est l’aire d’un ${one} ?`, a, [n * a - n, n, a + 1], `Les ${m} superposables ont la même aire : ${n * a} ÷ ${n} = ${a}.`, 'cm²');
  },
  // Deux motifs d'un pavage, une droite (d) et trois points : quelle symétrie ?
  e10() {
    const w = 12, h = 6, C = [[6, 1.5], [6, 3], [6, 4.5]];
    for (;;) {
      const m = this._motif(), b = this.box(m), M = this.move(m, this._int(1, 5 - b[2]), this._int(0, h - b[3])), k = this._int(0, 3), N = k === 3 ? M.map(p => this.flip({ k: 'v', c: 6 }, p)) : M.map(p => this.half(C[k], p)); if (!this.inside(N, w, h)) continue;
      const n = this._names(3), T = [...n.map(x => `Par rapport à ${x}`), 'Par rapport à (d)'], mid = l => (this.box(l)[0] + this.box(l)[2]) / 2;
      return { ...LitKit._q('Une symétrie transforme la figure 1 en la figure 2. Laquelle ?', T[k], T.filter((_, i) => i !== k), k === 3 ? 'La figure 2 est retournée, comme dans un miroir : on a plié le long de (d).' : `La figure 1 a fait un demi-tour, et ${n[k]} est au milieu des deux figures.`), figure: this.sheet({ s: 18, panels: [{ w, h, grid: true, axis: { k: 'v', c: 6 }, name: '(d)', polys: [[M, 'gs'], [N, 'gsi']], texts: [[[mid(M), -1], '1'], [[mid(N), -1], '2']], dots: C.map((p, i) => [p, n[i], [14, 5]]) }], alt: `Quadrillage. La droite (d) est verticale, au milieu. Points ${n.map((x, i) => `${x} (${C[i].map(v => String(v).replace('.', ',')).join(' ; ')})`).join(', ')}. Figure 1 sur les points ${this.list(M)}. Figure 2 sur les points ${this.list(N)}.`, info: { M, N, at: Object.fromEntries(n.map((x, i) => [x, C[i]])) } }) };
    }
  }
});
for (const kind of [6, 7, 8, 9, 10].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'sym', make() { return SymKit.question(kind); } });
