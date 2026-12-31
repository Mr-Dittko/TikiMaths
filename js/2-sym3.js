/* ===== 2 · DATA QUESTIONS « SYMÉTRIES ET TRANSFORMATIONS » : 4e, sy11 à sy14 (translation : reconnaître, construire, propriétés, frises et pavages). Aucun DOM. Notes : docs/contenu/symetries_transformations_lot3.md =====
   Même principe que 2-sym.js : `geo.info` garde les données de la figure pour les tests. */
Object.assign(SymKit, {
  _mid(l) { const b = this.box(l); return (b[0] + b[2]) / 2; },
  // Noms des sommets écrits à l'extérieur de la figure
  _outer(l) { const c = [0, 1].map(i => l.reduce((t, p) => t + p[i], 0) / l.length); return l.map(p => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); return [(p[0] - c[0]) / d * 13, (c[1] - p[1]) / d * 12 + 5]; }); },

  // ---------- sy11 : reconnaître une translation ----------
  a11() {
    const m = this._motif(), T = { gliss: l => l, pli: l => l.map(([x, y]) => [-x, y]), demi: l => l.map(([x, y]) => [-x, -y]), quart: this._p([l => l.map(p => this.quart(p)), l => l.map(([x, y]) => [y, -x])]) }, K = this._mix(Object.keys(T)), i = K.indexOf('gliss'), base = l => { const b = this.box(l); return this.move(l, (4 - b[2] - b[0]) / 2, -b[1]); }, L = K.map(k => base(T[k](m))), M = base(m);
    return { ...LitKit._q('Quelle figure est l’image de la figure de départ par une translation ?', `La figure ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `La figure ${j + 1}`), `La figure ${i + 1} a glissé : elle n’a pas tourné et elle n’est pas retournée.`),
      figure: this.sheet({ s: 11, gap: 17, panels: [{ w: 4, h: 4, polys: [[M, 'gs']], under: 'départ' }, ...L.map((l, j) => ({ w: 4, h: 4, polys: [[l, 'gsi']], under: String(j + 1) }))], alt: `Figure de départ sur les points ${this.list(M)}. ${L.map((l, j) => `Figure ${j + 1} sur les points ${this.list(l)}.`).join(' ')}`, info: { M, L } }) };
  },
  // Figure à quatre sommets nommés et son image par une translation : figure 1, figure 2
  _twinsT() {
    const w = 12, h = 5, n = this._names(8), R = this._mix([0, 1, 2, 3]); let P, S;
    do { const Q = this._p(this.QUADS), z = this._p([1, -1]), v = [z * this._int(5, 8), this._int(-1, 1)]; P = this.move(Q, z > 0 ? this._int(0, 2) : w - 3 - this._int(0, 2), this._int(0, 1)); S = this.move(P, ...v); } while (!this.inside(P, w, h) || !this.inside(S, w, h));
    const N1 = n.slice(0, 4), N2 = [0, 1, 2, 3].map(i => n[4 + R[i]]), o = [this._outer(P), this._outer(S)];
    return { N1, N2, fig: this.sheet({ s: 19, panels: [{ w, h, grid: true, polys: [[P, 'gs'], [S, 'gsi']], dots: [...P.map((p, i) => [p, N1[i], o[0][i]]), ...S.map((p, i) => [p, N2[i], o[1][i]])], texts: [[[this._mid(P), -1.4], '1'], [[this._mid(S), -1.4], '2']] }], alt: `Quadrillage. Figure 1 : ${N1.map((x, i) => `${x} (${P[i].join(' ; ')})`).join(', ')}. Figure 2 : ${N2.map((x, i) => `${x} (${S[i].join(' ; ')})`).join(', ')}.`, info: { at: Object.fromEntries([...N1.map((x, i) => [x, P[i]]), ...N2.map((x, i) => [x, S[i]])]), one: N1.join('') } }) };
  },
  b11() {
    const { N1, N2, fig } = this._twinsT(), [i, j, k] = this._mix([0, 1, 2, 3]), y = (k + 1) % 4, L = 'Une translation transforme la figure 1 en la figure 2.', sd = (n, x) => `[${n[x]}${n[(x + 1) % 4]}]`, T = 'Quelle est cette translation ?', C = (a, b) => `Celle qui transforme ${a} en ${b}`, r = C(N1[k], N2[k]), w = [C(N2[k], N1[k]), C(N1[k], N2[y]), C(N1[k], N1[y])], e = `${N1[k]} est un sommet de la figure 1, et ${N2[k]} est le même sommet sur la figure 2.`;
    return { ...LitKit._q(`${L} ${T}`, r, w, e), long: L, figure: fig, subs: [
      this._step(`Quelle est l’image du point ${N1[i]} ?`, N2[i], N2.filter((_, x) => x !== i), `La figure 1 glisse sans tourner : ${N1[i]} arrive en ${N2[i]}.`),
      this._step(`Quelle est l’image du segment ${sd(N1, j)} ?`, sd(N2, j), [1, 2, 3].map(z => sd(N2, (j + z) % 4)), `${N1[j]} arrive en ${N2[j]} et ${N1[(j + 1) % 4]} arrive en ${N2[(j + 1) % 4]}.`),
      this._step(T, r, w, e)] };
  },
  // Quatre dessins : la flèche va de A à B ; image juste, glissée à l'envers, mauvaise hauteur, demi-tour
  c11() {
    const m = this._motif(this.MOTIFS.slice(0, 5)), mh = this.box(m)[3], z = this._p([1, -1]), dy = this._p(mh === 3 ? [1, -1, 2, -2] : [1, -1]), v = [4 * z, dy], y0 = Math.abs(dy), M = this.move(m, 4, y0), S = this.move(M, ...v), b = this.box(S), t = M.map(([x, y]) => [-x, -y]), c = this.box(t);
    const V = { yes: S, back: this.move(M, -v[0], -v[1]), other: this.move(M, v[0], -v[1]), turn: this.move(t, b[0] - c[0], b[1] - c[1]) }, K = this._mix(Object.keys(V)), i = K.indexOf('yes'), top = mh + 2 * y0 + 2.4, A = [5 - 2 * z, dy > 0 ? top : top - dy], B = [A[0] + v[0], A[1] + v[1]], h = Math.max(A[1], B[1]) + 0.4;
    return { ...LitKit._q('Une translation transforme A en B. Sur quel dessin l’image de la figure coloriée est-elle bien placée ?', `Dessin ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `Dessin ${j + 1}`), `Sur le dessin ${i + 1}, la figure coloriée fait le même trajet que de A à B, sans tourner.`),
      figure: this.sheet({ s: 6, gap: 17, panels: K.map((k, j) => ({ w: 10, h, polys: [[M, 'gs'], [V[k], 'gsn']], arrows: [[A, B]], texts: [[[A[0] - 1.7 * z, A[1]], 'A'], [[B[0] + 1.7 * z, B[1]], 'B']], under: String(j + 1) })), alt: `Quatre dessins. Sur chacun, une flèche de A (${A.map(this._fr).join(' ; ')}) à B (${B.map(this._fr).join(' ; ')}) et une figure coloriée sur ${this.list(M)}. ${K.map((k, j) => `Dessin ${j + 1} : image sur ${this.list(V[k])}.`).join(' ')}`, info: { M, L: K.map(k => V[k]), A, B } }) };
  },
  _fr(v) { return String(Math.round(v * 10) / 10).replace('.', ','); },
  SEEN11: ['Un ascenseur qui monte', 'Un tiroir que l’on ouvre', 'Une valise sur un tapis roulant', 'Un train sur une voie toute droite', 'Une porte coulissante que l’on pousse', 'Un palet qui glisse tout droit sur la glace, sans tourner'],
  NOT11: ['Une hélice d’avion qui tourne', 'L’aiguille d’une montre qui avance', 'Ton image dans un miroir', 'Une photo que l’on agrandit', 'Une page de livre que l’on tourne', 'Un ballon que l’on gonfle', 'Une toupie qui tourne sur elle-même', 'Le reflet d’un arbre dans l’eau', 'Un sablier que l’on renverse'],
  d11() { return LitKit._q('Quelle situation fait penser à une translation ?', this._p(this.SEEN11), this._mix(this.NOT11).slice(0, 3), 'Dans une translation, tout glisse en ligne droite, sans tourner et sans changer de taille.'); },
  TRUE11: ['Une translation fait glisser une figure sans la tourner.', 'Dans une translation, tous les points font le même trajet.', 'Une figure et son image par une translation sont superposables.', 'Si une translation transforme A en B, alors B est l’image de A.', 'La translation qui transforme B en A défait celle qui transforme A en B.'],
  FALSE11: ['Une translation retourne la figure, comme un miroir.', 'Une translation fait tourner la figure autour d’un point.', 'Une translation agrandit la figure.', 'Dans une translation, un seul point se déplace.', 'Si une translation transforme A en B, alors A est l’image de B.', 'Une translation se fait toujours à l’horizontale.', 'Dans une translation, le haut de la figure va plus loin que le bas.'],
  e11() { const q = this._true(this.TRUE11, this.FALSE11); q.explain = 'Imagine un tiroir qui glisse : tout avance ensemble, sans tourner.'; return q; },

  // ---------- sy12 : construire l'image par une translation ----------
  a12() {
    const w = 11, h = 6, far = (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) > 1, off = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]) > 1.1; };
    for (;;) {
      const rnd = () => [this._int(0, w), this._int(0, h)], v = [this._int(-4, 4), this._int(-3, 3)], A = rnd(), M = rnd(), add = (p, d) => [p[0] + d[0], p[1] + d[1]], B = add(A, v), ok = add(M, v), fit = p => this.inside([p], w, h); if (Math.abs(v[0]) + Math.abs(v[1]) < 3 || !fit(B) || !fit(ok)) continue;
      const base = [A, B, M, ok]; if (base.some((p, i) => base.some((q, j) => i < j && !far(p, q))) || !off(M, A, B) || !off(ok, A, B)) continue;
      const l = []; for (const p of this._mix([add(M, [-v[0], -v[1]]), add(B, v), add(M, [v[0], -v[1]]), add(M, [-v[0], v[1]]), add(M, [v[1], v[0]]), add(ok, [2, 0]), add(ok, [-2, 0]), add(ok, [0, 2])])) if (l.length < 3 && fit(p) && [...base, ...l].every(q => far(p, q)) && off(p, A, B)) l.push(p); if (l.length < 3) continue;
      const [a, b, m, ...n] = this._names(7), P = this._mix([ok, ...l]), i = P.indexOf(ok), z = Math.hypot(...v), e = [v[0] / z, v[1] / z], D = [[A, a, [-14 * e[0], 13 * e[1] + 5]], [B, b, [14 * e[0], 5 - 13 * e[1]]], [M, m], ...P.map((p, j) => [p, n[j]])];
      return { ...LitKit._q(`Quelle est l’image de ${m} par la translation qui transforme ${a} en ${b} ?`, n[i], n.filter((_, j) => j !== i), `De ${a} à ${b} : ${this._way(v)}. On fait le même trajet à partir de ${m}.`), figure: this.sheet({ s: 20, panels: [{ w, h, grid: true, halo: true, arrows: [[A, B]], dots: D }], alt: `Quadrillage, avec une flèche de ${a} à ${b}. Points : ${D.map(([p, x]) => `${x} (${p.join(' ; ')})`).join(', ')}.`, info: { A, B, M, at: Object.fromEntries(P.map((p, j) => [n[j], p])) } }) };
    }
  },
  // Parallélogramme a b d c : côtés [ab] de longueur n et [ac] de longueur m
  paraT([a, b, c, d], n, m, o = {}) {
    const u = [n, 0], v = AngKit._at([0, 0], o.ang || 65, m), s = o.dash ? 'gh' : 'gk';
    return AngKit.fig({ pts: { [a]: [0, 0], [b]: u, [c]: v, [d]: [u[0] + v[0], v[1]] }, dots: [a, b, c, d], segs: [[a, b, { c: 'gk', k: o.k ? 1 : 0, ...(o.w ? { t: o.w[0] } : {}) }], [a, c, { c: 'gk', k: o.k ? 2 : 0, ...(o.w ? { t: o.w[1] } : {}) }], [c, d, { c: s, k: o.k ? 1 : 0 }], [b, d, { c: s, k: o.k ? 2 : 0 }]], rot: o.rot || 0, bw: o.bw || 180, bh: o.bh || 88, alt: o.alt || `Parallélogramme ${a}${b}${d}${c}.`, info: { at: { [a]: [0, 0], [b]: u, [c]: v, [d]: [u[0] + v[0], v[1]] } } });
  },
  b12() {
    const [a, b, c, d] = this._names(4), n = this._int(6, 12), m = this._int(3, n - 2), L = `La translation qui transforme ${a} en ${b} transforme ${c} en ${d}. ${a}${b} = ${n} cm et ${a}${c} = ${m} cm.`, T = 'Combien mesure le périmètre du parallélogramme ?', e = `Il a deux côtés de ${n} cm et deux côtés de ${m} cm : 2 × (${n} + ${m}) = ${2 * (n + m)}.`, w = [n + m, 2 * n + m, n * m];
    return { ...this._num(`${L} Ces quatre points sont les sommets d’un parallélogramme. ${T}`, 2 * (n + m), w, e, 'cm'), write: undefined, long: L, subs: [
      this._step('Quel quadrilatère est un parallélogramme ?', a + b + d + c, [a + b + c + d, a + c + b + d, a + d + b + c], `On part de ${a}, puis ${b}. On passe à son voisin ${d}, puis on revient par ${c}.`),
      this._stepNum(`Combien mesure le segment [${c}${d}] ?`, n, [m, n + m, 2 * n], `[${a}${b}] et [${c}${d}] sont deux côtés opposés du parallélogramme.`, 'cm'),
      this._stepNum(`Combien mesure le segment [${b}${d}] ?`, m, [n, n + m, 2 * m], `[${a}${c}] et [${b}${d}] sont deux côtés opposés du parallélogramme.`, 'cm'),
      this._stepNum(T, 2 * (n + m), w, e, 'cm')], figure: AngKit._fit(() => this.paraT([a, b, c, d], n, m, { dash: true, ang: this._p([60, 70, 110, 120]), rot: this._p([0, 0, 15, -15, 180, 90]), w: [`${n} cm`, `${m} cm`], bh: 82, alt: `Points ${a}, ${b}, ${c} et ${d}. Le segment [${a}${b}] mesure ${n} centimètres et [${a}${c}] mesure ${m} centimètres. [${c}${d}] et [${b}${d}] sont en pointillé.` })) };
  },
  c12() {
    const [a, b, m, p] = this._names(4), x = this._int(2, 9), y = this._p([2, 3, 4, 5, 6, 7, 8, 9].filter(k => k !== x)), X = this._p([['droite', 'gauche'], ['gauche', 'droite']]), Y = this._p([['haut', 'bas'], ['bas', 'haut']]), back = Math.random() < 0.5, W = (i, j, k, l) => `${i} vers la ${j}, ${k} vers le ${l}`, S = `Sur un quadrillage, de ${a} à ${b}, on compte ${x} carreaux vers la ${X[0]}, puis ${y} vers le ${Y[0]}. La translation qui transforme ${a} en ${b} transforme ${m} en ${p}.`, same = W(x, X[0], y, Y[0]), inv = W(x, X[1], y, Y[1]);
    return LitKit._q(`${S} Comment va-t-on de ${back ? p : m} à ${back ? m : p} ?`, back ? inv : same, [back ? same : inv, W(x, X[0], y, Y[1]), W(y, X[back ? 1 : 0], x, Y[back ? 1 : 0])], back ? `${p} est l’image de ${m}. Pour revenir à ${m}, on fait le trajet dans l’autre sens.` : `De ${m} à son image ${p}, on fait le même trajet que de ${a} à ${b}.`);
  },
  d12() {
    const [a, b, c, d] = this._names(4);
    return LitKit._q(`La translation qui transforme ${a} en ${b} transforme ${c} en ${d}. Les points ${a}, ${b} et ${c} ne sont pas alignés. Quel quadrilatère est un parallélogramme ?`, a + b + d + c, [a + b + c + d, a + c + b + d, a + d + b + c], `Les côtés [${a}${b}] et [${c}${d}] sont opposés. Après ${b}, on passe donc à ${d}, puis à ${c}.`);
  },
  PARA: [['parallélogramme', 7, 4, 62], ['parallélogramme', 6, 5, 115], ['rectangle', 7, 4, 90], ['losange', 5, 5, 65], ['carré', 5, 5, 90]],
  e12() {
    const [nm, n, m, ang] = this._p(this.PARA), N = this._names(4), [p, q, r, s] = N, i = this._int(0, 3), z = this._p([1, 3]), W = k => N[k % 4], from = W(i), to = W(i + z), ask = W(i + 4 - z), res = W(i + 2);   // p q r s dans l'ordre : paraT attend a, b, c = dernier sommet, d = opposé
    return { ...LitKit._q(`${N.join('')} est un ${nm}. Quelle est l’image de ${ask} par la translation qui transforme ${from} en ${to} ?`, res, N.filter(x => x !== res), `[${from}${to}] et [${ask}${res}] sont deux côtés opposés : ils sont parallèles et de même longueur.`), figure: AngKit._fit(() => this.paraT([p, q, s, r], n, m, { ang, rot: this._int(0, 11) * 30, bw: 150, bh: 100, alt: `${N.join('')} est un ${nm}.` })) };
  },

  // ---------- sy13 : ce que la translation conserve ----------
  // Deux triangles, le second est l'image du premier par une translation. t = [AB, BC, AC] ; droit = angle droit au premier sommet
  twinT(n, m, o = {}) {
    const [a, b, c] = o.t || [6, 5, 7], x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(c * c - x * x), P = this.turn([[0, 0], [a, 0], [x, y]], o.tilt || 0), B = this.box(P), v = [B[2] - B[0] + (o.gap || 2), o.up === undefined ? 1.5 : o.up], Q = P.map(p => [p[0] + v[0], p[1] + v[1]]);
    const seg = (N, cl, w) => [[0, 1, 0], [1, 2, 1], [0, 2, 2]].map(([i, j, k]) => [N[i], N[j], { c: cl, ...(w && w[k] ? { t: w[k] } : {}) }]);
    return AngKit.fig({ pts: { ...Object.fromEntries(P.map((p, i) => [n[i], p])), ...Object.fromEntries(Q.map((p, i) => [m[i], p])) }, segs: [...seg(n, 'gs gn', o.w), ...seg(m, 'gsi gn', o.w2), ...(o.link || []).map(i => [n[i], m[i], { c: 'gh' }])], ...(o.droit ? { right: [n[0], m[0]].map(k => ({ v: k, from: o.tilt || 0 })) } : {}), bw: o.bw || 250, bh: o.bh || 108, alt: o.alt, info: { P: Object.fromEntries([...P.map((p, i) => [n[i], p]), ...Q.map((p, i) => [m[i], p])]), v } });
  },
  _duoT() { const n = this._names(6), N = n.slice(0, 3), m = n.slice(3), t = this._mix(this._p(this.TRI)), S = `Par une translation, les images de ${N[0]}, ${N[1]} et ${N[2]} sont ${m[0]}, ${m[1]} et ${m[2]}.`, L = [[0, 1], [1, 2], [0, 2]], sg = (l, k) => l[L[k][0]] + l[L[k][1]]; return { N, m, t, S, sg, f: o => AngKit._fit(() => this.twinT(N, m, { t, tilt: this._int(0, 11) * 30, gap: 3.2, up: this._p([-2, -1, 1, 2]), alt: `Triangle ${N.join('')} et son image ${m.join('')} par une translation.`, ...(o || {}) })) }; },
  a13() {
    const { N, m, t, S, sg, f } = this._duoT(), k = this._int(0, 2);
    return { ...this._num(`${S} ${sg(N, 0)} = ${t[0]} cm, ${sg(N, 1)} = ${t[1]} cm et ${sg(N, 2)} = ${t[2]} cm. Combien mesure le segment [${sg(m, k)}] ?`, t[k], [2 * t[k], ...t.filter((_, i) => i !== k)], `[${sg(m, k)}] est l’image de [${sg(N, k)}] : il a la même longueur.`, 'cm'), figure: f() };
  },
  b13() {
    const { N, m, S } = this._duoT(), [p, q] = this._p([[6, 4], [8, 5], [10, 6], [6, 5], [8, 7], [9, 4], [12, 5], [10, 7], [7, 4], [8, 3], [12, 7], [9, 6]]), L = `${N.join('')} est un triangle rectangle en ${N[0]}. ${N[0]}${N[1]} = ${p} cm et ${N[0]}${N[2]} = ${q} cm. ${S}`, T = `Quelle est l’aire du triangle ${m.join('')} ?`, A = p * q / 2, e = `La translation conserve les aires : ${p} × ${q} ÷ 2 = ${A}.`, w = [p * q, p + q, 2 * (p + q)];
    return { ...this._num(`${L} ${T}`, A, w, e, 'cm²'), write: undefined, long: L, subs: [
      this._stepNum(`Combien mesure l’angle ${m[1]}${m[0]}${m[2]} ?`, 90, [45, 180, 60], `C’est l’image de l’angle droit ${N[1]}${N[0]}${N[2]} : il a la même mesure.`, '°'),
      this._stepNum(`Combien mesure le segment [${m[0]}${m[1]}] ?`, p, [q, 2 * p, p + q], `[${m[0]}${m[1]}] est l’image de [${N[0]}${N[1]}] : il a la même longueur.`, 'cm'),
      this._stepNum(T, A, w, e, 'cm²')], figure: AngKit._fit(() => this.twinT(N, m, { t: [p, Math.hypot(p, q), q], droit: true, tilt: this._p([0, 20, -20, 90, 160, 200]), w: [`${p} cm`, 0, `${q} cm`], gap: 4.5, up: this._p([-1.5, 1.5]), bh: 86, alt: `Triangle ${N.join('')}, rectangle en ${N[0]}, et son image ${m.join('')} par une translation.` })) };
  },
  c13() {
    const { N, m, S, sg, f } = this._duoT(), k = this._int(0, 2), o = [0, 1, 2].filter(i => i !== k), D = s => `(${s})`, [X, Y] = Math.random() < 0.5 ? [N, m] : [m, N];
    return { ...LitKit._q(`${S} Quelle droite est parallèle à ${D(sg(X, k))} ?`, D(sg(Y, k)), [...o.map(i => D(sg(Y, i))), D(sg(X, o[0]))], `(${sg(m, k)}) est l’image de (${sg(N, k)}) par la translation : elles sont parallèles.`), figure: f() };
  },
  d13() {
    const { N, m, S } = this._duoT(), p = this._int(31, 74), q = this._p([32, 38, 41, 47, 53, 59, 66, 71].filter(x => Math.abs(x - p) > 4 && Math.abs(180 - x - 2 * p) > 2 && Math.abs(180 - p - 2 * x) > 2)), [i, j, k] = this._mix([0, 1, 2]), A = (l, z) => l[(z + 1) % 3] + l[z] + l[(z + 2) % 3], r = 180 - p - q, third = Math.random() < 0.6, [w, val, o] = third ? [k, r, [p + q, p, q]] : [i, p, [q, r, 180 - p]];
    return this._num(`${S} L’angle ${A(N, i)} mesure ${p}° et l’angle ${A(N, j)} mesure ${q}°. Combien mesure l’angle ${A(m, w)} ?`, val, o, third ? `Il mesure autant que l’angle ${A(N, w)} : 180 − ${p} − ${q} = ${r}.` : `L’angle ${A(m, w)} est l’image de l’angle ${A(N, w)} : il a la même mesure.`, '°');
  },
  TRUE13: ['L’image d’un segment est un segment de même longueur.', 'Une figure et son image ont la même aire.', 'Une droite et son image sont parallèles.', 'L’image d’un angle droit est un angle droit.', 'Trois points alignés ont des images alignées.', 'L’image d’un cercle est un cercle de même rayon.'],
  FALSE13: ['Plus l’image est loin, plus elle est grande.', 'Une droite et son image sont toujours perpendiculaires.', 'L’image d’un segment est deux fois plus longue.', 'L’image d’un triangle rectangle n’est pas rectangle.', 'Une translation change les angles d’une figure.', 'Deux droites parallèles ont des images qui se coupent.', 'Une translation conserve les longueurs, mais elle change les aires.'],
  e13() { const q = this._true(this.TRUE13, this.FALSE13); q.prompt = 'On utilise une translation. Quelle phrase est vraie ?'; q.explain = 'La translation conserve les longueurs, les angles, les aires et le parallélisme.'; return q; },

  // ---------- sy14 : translations dans les frises et les pavages ----------
  _go(n) { return `${n > 0 ? 'avance' : 'recule'} de ${Math.abs(n)} motif${Math.abs(n) > 1 ? 's' : ''}`; },
  a14() {
    const n = 8; let a, b, c, r; do { a = this._int(1, n); b = this._int(1, n); c = this._int(1, n); r = c + b - a; } while (Math.abs(b - a) < 2 || c === a || r < 1 || r > n);
    const w = []; for (const x of [c - (b - a), b + 1, r + 1, r - 1, b, r + 2, r - 2, r - 3, r + 3]) if (w.length < 3 && x >= 1 && x <= n && x !== r && x !== c && !w.includes(x)) w.push(x);
    return { ...LitKit._q(`Une translation transforme le motif ${a} en le motif ${b}. Quelle est l’image du motif ${c} ?`, `Le motif ${r}`, w.map(x => `Le motif ${x}`), `Du motif ${a} au motif ${b}, on ${this._go(b - a)}. On fait pareil à partir du motif ${c}.`), figure: this.frieze({ kind: 'g', n, s: 8.8, hi: { [a]: 'gs', [b]: 'gsi' } }) };
  },
  // Pavage de 18 hexagones, trois rangées de six ; la deuxième est décalée d'un demi-hexagone. hi = { numéro: classe }
  _HX(k) { const i = k - 1, r = Math.floor(i / 6); return [i % 6 + (r === 1 ? 0.5 : 0), -r * Math.sqrt(3) / 2]; },
  _slide(a, b, c) { const [A, B, C] = [a, b, c].map(k => this._HX(k)), t = [C[0] + B[0] - A[0], C[1] + B[1] - A[1]]; for (let k = 1; k <= 18; k++) { const p = this._HX(k); if (Math.hypot(p[0] - t[0], p[1] - t[1]) < 1e-6) return k; } return 0; },
  hexTile(o = {}) {
    const R = 1 / Math.sqrt(3), cell = k => { const [x, y] = this._HX(k); return Array.from({ length: 6 }, (_, i) => AngKit._at([x + 0.5, y + 2 * Math.sqrt(3) / 2 + R], 30 + 60 * i, R)); }, C = k => { const [x, y] = this._HX(k); return [x + 0.5, y + Math.sqrt(3) + R]; }, all = Array.from({ length: 18 }, (_, i) => i + 1);
    return this.sheet({ s: o.s || 41, panels: [{ w: 6.5, h: Math.sqrt(3) + 2 * R, polys: [...all.filter(k => !(o.hi || {})[k]), ...all.filter(k => (o.hi || {})[k])].map(k => [cell(k), (o.hi || {})[k] || 'gsn']), texts: all.map(k => [C(k), String(k)]), arrows: (o.arrows || []).map(([a, b]) => { const A = C(a), B = C(b), L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]; return [[A[0] + 0.25 * u[0], A[1] + 0.25 * u[1]], [B[0] - 0.25 * u[0], B[1] - 0.25 * u[1]]]; }) }], alt: `Pavage de 18 hexagones réguliers sur trois rangées : 1 à 6, 7 à 12, 13 à 18. La deuxième rangée est décalée d’un demi-hexagone vers la droite.${o.alt ? ' ' + o.alt : ''}`, info: { hex: Object.fromEntries(all.map(k => [k, C(k)])) } });
  },
  _askH(a, b, used = []) {   // un hexagone et son image par la translation a → b, avec trois mauvais choix proches
    const L = this._mix(Array.from({ length: 18 }, (_, i) => i + 1).filter(c => c !== a && !used.includes(c) && this._slide(a, b, c))); if (!L.length) return null; const c = L[0], r = this._slide(a, b, c), near = Array.from({ length: 18 }, (_, i) => i + 1).filter(k => k !== r && k !== c).sort((x, y) => { const d = k => Math.hypot(this._HX(k)[0] - this._HX(r)[0], this._HX(k)[1] - this._HX(r)[1]); return d(x) - d(y); });
    const w = l => { const o = []; for (const x of l) if (o.length < 3 && x >= 1 && x <= 18 && x !== r && x !== c && !o.includes(x)) o.push(x); return o; }; return { c, r, w: w([c + b - a, this._slide(b, a, c), ...near]), w0: w([this._slide(b, a, c), ...near]) };
  },
  _pairH() { let a, b; do { a = this._int(1, 18); b = this._int(1, 18); } while (a === b || Math.abs(this._HX(a)[0] - this._HX(b)[0]) > 2.6 || Array.from({ length: 18 }, (_, i) => i + 1).filter(c => this._slide(a, b, c)).length < 5); return [a, b]; },
  c14() {
    const [a, b] = this._pairH(), z = this._askH(a, b), X = k => `L’hexagone ${k}`;
    return { ...LitKit._q(`Une translation transforme l’hexagone ${a} en l’hexagone ${b}. Quelle est l’image de l’hexagone ${z.c} ?`, X(z.r), z.w.map(X), `On fait, à partir de l’hexagone ${z.c}, le même trajet que de ${a} à ${b}.`), figure: this.hexTile({ hi: { [a]: 'gs', [b]: 'gsi' }, alt: `Les hexagones ${a} et ${b} sont coloriés.` }) };
  },
  b14() {
    const [a, b] = this._pairH(), z = this._askH(a, b), y = this._askH(a, b, [z.c]), g = this._askH(b, a, [b, z.r, y.r]), L = `Une translation transforme l’hexagone ${a} en l’hexagone ${b}.`, X = k => String(k), T = `Quel hexagone a pour image l’hexagone ${g.c} ?`, e = `On fait le trajet dans l’autre sens : de ${g.r}, on arrive en ${g.c}.`;
    return { ...LitKit._q(`${L} ${T}`, X(g.r), g.w.map(X), e), long: L, subs: [
      this._step(`Quelle est l’image de l’hexagone ${z.c} ?`, X(z.r), z.w.map(X), `De ${z.c} à ${z.r}, on fait le même trajet que de ${a} à ${b}.`),
      this._step(`Quelle est l’image de l’hexagone ${y.c} ?`, X(y.r), y.w.map(X), `De ${y.c} à ${y.r}, on fait le même trajet que de ${a} à ${b}.`),
      this._step(T, X(g.r), g.w.map(X), e)], figure: this.hexTile({ s: 38, hi: { [a]: 'gs', [b]: 'gsi' }, alt: `Les hexagones ${a} et ${b} sont coloriés.` }) };
  },
  // Pavage de 12 triangles : impairs pointe en haut, pairs la tête en bas ; q = décalage du sommet
  triTile(q = 1.5, hi = {}) {
    const u = 4.4, v = [q, 3], P = (i, j) => [i * u + j * v[0] + (q < 0 ? -2 * q : 0), j * v[1]], T = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) T.push([P(i, j), P(i + 1, j), P(i, j + 1)], [P(i + 1, j + 1), P(i, j + 1), P(i + 1, j)]);
    return this.sheet({ s: 17, panels: [{ w: 13.2 + 2 * Math.abs(q), h: 6, polys: [...T.map((t, i) => [t, hi[i + 1] || 'gsn'])], texts: T.map((t, i) => [[(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3], String(i + 1)]) }], alt: 'Pavage de douze triangles superposables, numérotés de 1 à 12. Les triangles impairs ont un côté horizontal en bas, les triangles pairs ont un côté horizontal en haut.', info: { T } });
  },
  d14() {
    const k = this._int(1, 12), all = this._mix(Array.from({ length: 12 }, (_, i) => i + 1).filter(x => x !== k)), same = all.filter(x => (x - k) % 2 === 0), opp = all.filter(x => (x - k) % 2), no = Math.random() < 0.4, r = no ? opp[0] : same[0], w = (no ? same : opp).slice(0, 3), X = x => `Le triangle ${x}`;
    return { ...LitKit._q(no ? `Quel triangle n’est pas l’image du triangle ${k} par une translation ?` : `Quel triangle est l’image du triangle ${k} par une translation ?`, X(r), w.map(X), no ? `Le triangle ${r} a la tête en bas par rapport au triangle ${k} : il n’a pas seulement glissé.` : `Le triangle ${k} glisse jusqu’au triangle ${r} sans tourner. Les autres ont la tête en bas par rapport à lui.`), figure: this.triTile(this._p([1.5, 0.8, -1, 1.8]), { [k]: 'gs' }) };
  },
  e14() {
    const kind = this._p(['O', 'd']), j = this._int(1, 6), all = this._mix([1, 2, 3, 4, 5, 6].filter(x => x !== j)), r = all.find(x => (x - j) % 2 === 0), X = x => `Le motif ${x}`;
    return { ...LitKit._q(`Quel motif est l’image du motif ${j} par une translation ?`, X(r), all.filter(x => (x - j) % 2).map(X), `Le motif ${j} glisse jusqu’au motif ${r}. ${kind === 'O' ? 'Les autres ont la tête en bas par rapport à lui.' : 'Les autres sont retournés par rapport à lui.'}`), figure: this.frieze({ kind, hi: { [j]: 'gs' } }) };
  }
});
for (const kind of [11, 12, 13, 14].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'sym', make() { return SymKit.question(kind); } });
