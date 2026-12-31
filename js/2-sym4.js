/* ===== 2 · DATA QUESTIONS « SYMÉTRIES ET TRANSFORMATIONS » : 3e, sy15 à sy19 (rotation, puis homothétie). Aucun DOM. Notes : docs/contenu/symetries_transformations_lot4.md =====
   Même principe que 2-sym.js : `geo.info` garde les données de la figure pour les tests. Sens d'une rotation : 1 = aiguilles d'une montre, −1 = sens inverse. */
Object.assign(SymKit, {
  SENS: { 1: 'dans le sens des aiguilles d’une montre', '-1': 'dans le sens inverse des aiguilles d’une montre' },
  _r(v) { return Math.round(v * 1e4) / 1e4; },
  _v(v) { return String(this._r(v)).replace('.', ',').replace('-', '−').replace(/^(\d{1,3})(\d{3})$/, '$1\u00a0$2'); },
  // Réponse entière ou décimale, à écrire
  _dec(prompt, val, wrongs, explain, u = '', note) {
    const w = [], v = this._r(val); for (const x of [...wrongs.map(x => this._r(x)), v + 1, v + 2, v + 3, 2 * v]) if (w.length < 3 && x > 0 && x !== v && !w.includes(x)) w.push(x);
    const s = x => this._v(x) + (u === '°' ? '°' : u ? ' ' + u : ''), q = LitKit._q(prompt, s(v), w.map(s), explain); q.write = { mode: 'num', target: String(v).replace('.', ','), show: s(v), pos: true, note, ...(u ? { unit: u } : {}) }; return q;
  },
  _stepDec(t, val, wrongs, e, u, note) { const q = this._dec('', val, wrongs, e, u, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },
  _pickQ(T, F, e) { const q = this._true(T, F); q.explain = e; return q; },
  quarter([a, b], s, [x, y]) { const u = x - a, v = y - b; return s > 0 ? [a + v, b - u] : [a - v, b + u]; },
  spin(O, t, [x, y]) { const r = t * Math.PI / 180, u = x - O[0], v = y - O[1]; return [O[0] + u * Math.cos(r) - v * Math.sin(r), O[1] + u * Math.sin(r) + v * Math.cos(r)]; },
  homo(O, k, [x, y]) { return [this._r(O[0] + k * (x - O[0])), this._r(O[1] + k * (y - O[1]))]; },
  // Numéro d'une figure : à côté d'elle, loin de l'autre figure et du centre
  _tag(l, other, O, w, h) {
    const b = this.box(l), c = this.box(other), m = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], free = ([x, y]) => x >= 0.3 && x <= w - 0.3 && y >= -0.9 && y <= h + 0.3 && Math.hypot(x - O[0], y - O[1]) > 1.6 && (x < c[0] - 0.6 || x > c[2] + 0.6 || y < c[1] - 0.7 || y > c[3] + 0.7);
    return [[m[0], b[1] - 0.8], [m[0], b[3] + 0.8], [b[0] - 0.8, m[1]], [b[2] + 0.8, m[1]]].find(free);
  },

  // Noms de points assez loin les uns des autres : L = [[point, [dx, dy]]], s = côté d'un carreau
  _clear(L, s) { const T = L.map(([p, d]) => [p[0] * s + d[0], -p[1] * s + d[1]]); return T.every((a, i) => T.every((b, j) => j <= i || Math.abs(a[0] - b[0]) > 14 || Math.abs(a[1] - b[1]) > 14)); },

  // ---------- sy15 : reconnaître une rotation ----------
  ROT4() { return { h: `90° ${this.SENS[1]}`, i: `90° ${this.SENS[-1]}`, d: '180°, dans un sens ou dans l’autre', q: `45° ${this.SENS[this._p([1, -1])]}` }; },
  _why(k) { return k === 'd' ? 'La figure a fait un demi-tour autour de O : 180°.' : `La figure a fait un quart de tour autour de O, ${this.SENS[k === 'h' ? 1 : -1]}.`; },
  _spun(k, O, p) { return k === 'd' ? this.half(O, p) : this.quarter(O, k === 'h' ? 1 : -1, p); },
  a15() {
    const w = 13, h = 8, k = this._p(['h', 'h', 'i', 'i', 'd']), C = this.ROT4();
    for (;;) {
      const m = this._motif(), b = this.box(m), M = this.move(m, this._int(0, w - b[2]), this._int(0, h - b[3])), O = [this._int(4, 9), this._int(2, 6)], N = M.map(p => this._spun(k, O, p)); if (!this.inside(N, w, h) || !this.apart(M, N) || [M, N].some(l => !this.apart(l, [O], 1))) continue;
      const t = [this._tag(M, N, O, w, h), this._tag(N, M, O, w, h)]; if (!t[0] || !t[1] || Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) < 1.5) continue;
      return { ...LitKit._q('Une rotation de centre O transforme la figure 1 en la figure 2. Quels sont son angle et son sens ?', C[k], ['h', 'i', 'd', 'q'].filter(x => x !== k).map(x => C[x]), this._why(k)), figure: this.sheet({ s: 16, panels: [{ w, h, grid: true, halo: true, polys: [[M, 'gs'], [N, 'gsi']], centers: [[O, 'O']], texts: [[t[0], '1', 'gv ghl'], [t[1], '2', 'gv ghl']] }], alt: `Quadrillage. Centre O (${O.join(' ; ')}). Figure 1 sur les points ${this.list(M)}. Figure 2 sur les points ${this.list(N)}.`, info: { M, N, O } }) };
    }
  },
  b15() {
    const w = 12, h = 7, k = this._p(['h', 'i']), n = this._names(8), R = this._mix([0, 1, 2, 3]), C = this.ROT4(); let P, S, O;
    do { const Q = this._p(this.QUADS), b = this.box(Q); P = this.move(Q, this._int(0, w - b[2]), this._int(0, h - b[3])); O = [this._int(4, 8), this._int(1, 6)]; S = P.map(p => this._spun(k, O, p)); } while (!this.inside(S, w, h) || !this.apart(P, S, 2) || [P, S].some(l => !this.apart(l, [O], 1) || l.some(p => Math.hypot(p[0] - O[0], p[1] - O[1]) < 1.5)) || !this._clear([[O, [0, -9]], ...[P, S].flatMap(l => { const o = this._outer(l); return l.map((p, i) => [p, o[i]]); })], 16));
    const N1 = n.slice(0, 4), N2 = [0, 1, 2, 3].map(i => n[4 + R[i]]), o = [this._outer(P), this._outer(S)], [i, j] = this._mix([0, 1, 2, 3]), sd = (l, x) => `[${l[x]}${l[(x + 1) % 4]}]`, L = `Une rotation de centre O transforme la figure ${N1.join('')} en l’autre figure.`, T = 'Quels sont son angle et son sens ?', r = C[k], wr = ['h', 'i', 'd', 'q'].filter(x => x !== k).map(x => C[x]);
    return { ...LitKit._q(`${L} ${T}`, r, wr, this._why(k)), long: L, subs: [
      this._step(`Quelle est l’image du point ${N1[i]} ?`, N2[i], N2.filter((_, x) => x !== i), `La figure tourne autour de O sans se déformer : ${N1[i]} arrive en ${N2[i]}.`),
      this._step(`Quelle est l’image du segment ${sd(N1, j)} ?`, sd(N2, j), [1, 2, 3].map(z => sd(N2, (j + z) % 4)), `${N1[j]} arrive en ${N2[j]} et ${N1[(j + 1) % 4]} arrive en ${N2[(j + 1) % 4]}.`),
      this._step(T, r, wr, this._why(k))], figure: this.sheet({ s: 16, panels: [{ w, h, grid: true, halo: true, polys: [[P, 'gs'], [S, 'gsi']], centers: [[O, 'O']], dots: [...P.map((p, i) => [p, N1[i], o[0][i]]), ...S.map((p, i) => [p, N2[i], o[1][i]])] }], alt: `Quadrillage. Centre O (${O.join(' ; ')}). Figure de départ : ${N1.map((x, i) => `${x} (${P[i].join(' ; ')})`).join(', ')}. Image : ${N2.map((x, i) => `${x} (${S[i].join(' ; ')})`).join(', ')}.`, info: { O, one: N1.join(''), at: Object.fromEntries([...N1.map((x, i) => [x, P[i]]), ...N2.map((x, i) => [x, S[i]])]) } }) };
  },
  c15() {
    const v = this._p(['other', 'clock', 'back']), [a, b] = this._names(2), t = this._p([40, 50, 65, 70, 80, 100, 110, 115, 130, 140, 150, 160]), s = this._p([1, -1]), S = `La rotation de centre O et d’angle ${t}° ${this.SENS[s]} transforme ${a} en ${b}.`;
    if (v === 'clock') { const m = this._p([5, 10, 20, 25, 35, 40, 50, 55]), z = this._p(['La grande aiguille d’une montre', 'La grande aiguille d’une horloge', 'L’aiguille des minutes d’un réveil']); return this._num(`${z} avance pendant ${m} minutes. De quel angle a-t-elle tourné ?`, 6 * m, [m, 360 - 6 * m, 6 * m - 30, 6 * m + 30].filter(x => x > 0), `En 60 minutes, elle fait un tour de 360°, donc 6° par minute : ${m} × 6 = ${6 * m}.`, '°'); }
    if (v === 'other') return this._num(`${S} On veut aller de ${a} à ${b} en tournant dans l’autre sens. De quel angle faut-il tourner ?`, 360 - t, [t, 180 - t, 180 + t], `On fait le reste du tour : 360 − ${t} = ${360 - t}.`, '°');
    const X = (g, d) => `${g}° ${this.SENS[d]}`; return LitKit._q(`${S} Quelle rotation de centre O ramène ${b} en ${a} ?`, X(t, -s), [X(t, s), X(360 - t, -s), X(180 - t, s)], 'Pour revenir, on tourne du même angle dans l’autre sens.');
  },
  SEEN15: ['Une porte que l’on ouvre sur ses gonds', 'L’aiguille d’une montre qui avance', 'Une hélice d’avion', 'Un volant que l’on tourne', 'Un manège qui tourne', 'Une clé que l’on tourne dans une serrure', 'Un disque sur une platine'],
  NOT15: ['Un tiroir que l’on ouvre', 'Un ascenseur qui monte', 'Ton image dans un miroir', 'Une photo que l’on agrandit', 'Un train sur une voie toute droite', 'Un ballon que l’on gonfle', 'Le reflet d’un arbre dans l’eau', 'Une valise sur un tapis roulant tout droit'],
  d15() { return LitKit._q('Quelle situation fait penser à une rotation ?', this._p(this.SEEN15), this._mix(this.NOT15).slice(0, 3), 'Dans une rotation, tout tourne autour d’un point fixe, ou d’un axe fixe pour un objet.'); },
  TRUE15: ['Le centre d’une rotation ne bouge pas.', 'Une rotation d’angle 180° est un demi-tour.', 'Pour décrire une rotation, on donne le centre, l’angle et le sens.', 'Un point et son image par une rotation sont à la même distance du centre.', 'Tourner de 90° dans un sens ou de 270° dans l’autre donne la même image.'],
  FALSE15: ['Une rotation retourne la figure, comme un miroir.', 'Pour décrire une rotation, l’angle suffit.', 'Une rotation d’angle 90° donne la même image dans les deux sens.', 'Une rotation agrandit la figure.', 'Le centre d’une rotation est toujours un point de la figure.', 'Tourner de 90° dans un sens ou dans l’autre donne la même image.', 'Une rotation éloigne les points du centre.'],
  e15() { return this._pickQ(this.TRUE15, this.FALSE15, 'Imagine une roue : le centre est fixe et chaque point reste à la même distance de lui.'); },

  // ---------- sy16 : l'image par une rotation ----------
  /* Rosace : n motifs numérotés dans le sens des aiguilles d'une montre, le 1 en haut. o = { kind, hi: { numéro: classe }, s, alt } */
  PETALS: { petale: [[0, 1.7], [0.75, 2.9], [0, 4.1], [-0.75, 2.9]], pale: [[0, 1.7], [0.9, 2.8], [0.9, 3.9], [0, 4.1]], fleche: [[-0.35, 1.7], [0.35, 1.7], [0.35, 3], [0.9, 3], [0, 4.1], [-0.9, 3], [-0.35, 3]], aile: [[-0.2, 1.7], [0.2, 1.7], [1.05, 3.6], [-0.2, 4.1]] },
  rosette(n, o = {}) {
    const f = n > 10 ? 0.62 : n > 8 ? 0.8 : 1, m = this.PETALS[o.kind || 'petale'].map(([x, y]) => [x * f, y]), c = [5.4, 5.4], L = Array.from({ length: n }, (_, i) => m.map(p => { const q = this.spin([0, 0], -360 * i / n, p); return [q[0] + c[0], q[1] + c[1]]; })), num = Array.from({ length: n }, (_, i) => AngKit._at(c, 90 - 360 * i / n, i > 8 ? 5.05 : 4.9)), h = o.hi || {};
    return this.sheet({ s: o.s || 13.5, panels: [{ w: 10.8, h: 10.8, polys: L.map((l, i) => [l, h[i + 1] || 'gsn']), centers: [[c, 'O', [0, 13]]], texts: num.map((p, i) => [p, String(i + 1)]) }], alt: o.alt || `Rosace de centre O : ${n} motifs identiques, régulièrement placés, numérotés de 1 à ${n} dans le sens des aiguilles d’une montre.`, info: { n, L, O: c } });
  },
  RN: [5, 6, 8, 9, 10, 12],
  _turnN(n, i, k) { return ((i - 1 + k) % n + n) % n + 1; },
  _rose() { const n = this._p(this.RN); return { n, a: 360 / n, kind: this._p(Object.keys(this.PETALS)) }; },
  a16() {
    const { n, a, kind } = this._rose(), k = this._int(n > 5 ? 2 : 1, Math.floor((n - 1) / 2)), s = this._p([1, -1]), i = this._int(1, n), r = this._turnN(n, i, s * k), w = []; for (const d of [-s * k, s * (k + 1), s * (k - 1), -s * (k + 1), s * (k + 2)]) { const x = this._turnN(n, i, d); if (w.length < 3 && x !== r && x !== i && !w.includes(x)) w.push(x); }
    for (let x = 1; w.length < 3; x++) if (x !== r && x !== i && !w.includes(x)) w.push(x);
    return { ...LitKit._q(`Les ${n} motifs sont régulièrement placés autour de O. Quelle est l’image du motif ${i} par la rotation de centre O et d’angle ${k * a}° ${this.SENS[s]} ?`, `Le motif ${r}`, w.map(x => `Le motif ${x}`), `Angle entre deux motifs voisins : 360 ÷ ${n} = ${a}. Nombre d’écarts : ${k * a} ÷ ${a} = ${k}`), figure: this.rosette(n, { kind, s: 11.5, hi: { [i]: 'gs' } }) };
  },
  b16() {
    const { n, a, kind } = this._rose(), k = this._int(2, n > 5 ? n - 3 : 3), i = this._int(1, n), j = this._turnN(n, i, k), L = `Cette rosace a ${n} motifs, régulièrement placés autour de O. Une rotation de centre O, ${this.SENS[1]}, transforme le motif ${i} en le motif ${j}.`, T = 'Quel est l’angle de cette rotation, entre 0° et 360° ?', e = `Il y a ${k} écarts : ${k} × ${a} = ${k * a}.`, w = [(k + 1) * a, 360 - k * a, (k - 1) * a, (k + 2) * a].filter(x => x < 360);
    return { ...this._num(`${L} ${T}`, k * a, w, e, '°'), write: undefined, long: L, subs: [
      this._stepNum('Quel angle y a-t-il entre deux motifs voisins ?', a, [n, 2 * a, a + 10], `Un tour complet est partagé en ${n} : 360 ÷ ${n} = ${a}.`, '°'),
      this._stepNum(`Combien d’écarts y a-t-il du motif ${i} au motif ${j}, ${this.SENS[1]} ?`, k, [k + 1, k - 1, n - k], `On compte les écarts entre les motifs, pas les motifs : ${k}.`),
      this._stepNum(T, k * a, w, e, '°')], figure: this.rosette(n, { kind, s: 10.5, hi: { [i]: 'gs', [j]: 'gsi' } }) };
  },
  // Quadrillage : O, M, la bonne image et trois autres points. `bad` = erreurs d'élève, par ordre d'intérêt
  _gridQ(make) {
    const w = 12, h = 7, far = (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) > 1, fit = p => this.inside([p], w, h) && p.every(Number.isInteger);
    for (;;) {
      const O = [this._int(1, w - 1), this._int(1, h - 1)], z = make(O); if (!z || !fit(z.M) || !fit(z.ok)) continue; const base = [O, z.M, z.ok]; if (base.some((p, i) => base.some((q, j) => i < j && !far(p, q)))) continue;
      const l = [], rnd = Array.from({ length: 12 }, () => [this._int(0, w), this._int(0, h)]); let real = 0; for (const p of [...z.bad, ...rnd]) if (l.length < 3 && fit(p) && [...base, ...l].every(q => far(p, q))) { l.push(p); if (z.bad.includes(p)) real++; } if (l.length < 3 || real < 2) continue;
      const [m, ...n] = this._names(5), P = this._mix([z.ok, ...l]), i = P.indexOf(z.ok), D = [[z.M, m], ...P.map((p, j) => [p, n[j]])];
      return { ...LitKit._q(z.q(m), n[i], n.filter((_, j) => j !== i), z.e(m)), figure: this.sheet({ s: 18, panels: [{ w, h, grid: true, halo: true, centers: [[O, 'O', [-9, -7]]], dots: D }], alt: `Quadrillage. O (${O.join(' ; ')}). Points : ${D.map(([p, x]) => `${x} (${p.join(' ; ')})`).join(', ')}.`, info: { O, M: z.M, at: Object.fromEntries(P.map((p, j) => [n[j], p])) } }) };
    }
  },
  c16() {
    const s = this._p([1, -1]);
    return this._gridQ(O => { const d = [this._int(-4, 4), this._int(-4, 4)]; if (!d[0] || !d[1] || Math.abs(d[0]) === Math.abs(d[1])) return null; const M = [O[0] + d[0], O[1] + d[1]], ok = this.quarter(O, s, M), v = [ok[0] - O[0], ok[1] - O[1]];
      return { M, ok, bad: [this.quarter(O, -s, M), this.half(O, M), [O[0] - v[1], O[1] + v[0]], [O[0] + d[0], O[1] - d[1]], [O[0] - d[0], O[1] + d[1]], [O[0] + d[1], O[1] + d[0]]], q: m => `Quelle est l’image de ${m} par la rotation de centre O et d’angle 90° ${this.SENS[s]} ?`, e: m => `De O à ${m} : ${this._way(d)}. Après le quart de tour, à partir de O : ${this._way(v)}.` }; });
  },
  // Triangle et son image par la rotation de centre O, d'angle t (positif : sens inverse des aiguilles)
  rotT(n, m, o = {}) {
    const [a, b, c] = o.t || [6, 5, 7], x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(c * c - x * x), T = this.turn([[0, 0], [a, 0], [x, y]], o.tilt || 0), B = this.box(T), g = [(B[0] + B[2]) / 2, (B[1] + B[3]) / 2], R = Math.max(B[2] - B[0], B[3] - B[1]) * (o.far || 1), at = AngKit._at([0, 0], o.dir || 0, R), P = T.map(p => [p[0] - g[0] + at[0], p[1] - g[1] + at[1]]), Q = P.map(p => this.spin([0, 0], o.ang, p)), sg = (N, cl) => [[0, 1], [1, 2], [0, 2]].map(([i, j]) => [N[i], N[j], { c: cl }]);
    return AngKit.fig({ pts: { O: [0, 0], ...Object.fromEntries(P.map((p, i) => [n[i], p])), ...Object.fromEntries(Q.map((p, i) => [m[i], p])) }, dots: ['O'], segs: [...sg(n, 'gs gn'), ...sg(m, 'gsi gn')], bw: o.bw || 220, bh: o.bh || 108, alt: o.alt, info: { P: Object.fromEntries([...P.map((p, i) => [n[i], p]), ...Q.map((p, i) => [m[i], p])]) } });
  },
  d16() {
    const v = this._p(['len', 'len', 'ang', 'iso', 'equi']), n = this._names(6), N = n.slice(0, 3), m = n.slice(3), [a, b] = n;
    if (v === 'iso') { const t = this._p([40, 50, 70, 80, 100, 110, 120, 130, 140]); return this._num(`La rotation de centre O et d’angle ${t}° ${this.SENS[this._p([1, -1])]} transforme ${a} en ${b}. Combien mesure l’angle O${a}${b} ?`, (180 - t) / 2, [t, 180 - t, t / 2], `O${a} = O${b}, donc le triangle O${a}${b} est isocèle en O : (180 − ${t}) ÷ 2 = ${(180 - t) / 2}.`, '°'); }
    if (v === 'equi') { const r = this._int(3, 14); return this._num(`La rotation de centre O et d’angle 60° ${this.SENS[this._p([1, -1])]} transforme ${a} en ${b}. O${a} = ${r} cm. Combien mesure le segment [${a}${b}] ?`, r, [60, 2 * r, r + 6], `O${a} = O${b} et l’angle ${a}O${b} mesure 60° : le triangle O${a}${b} est équilatéral.`, 'cm'); }
    const S = `Par une rotation de centre O, les images de ${N[0]}, ${N[1]} et ${N[2]} sont ${m[0]}, ${m[1]} et ${m[2]}.`, L = [[0, 1], [1, 2], [0, 2]], sg = (l, k) => l[L[k][0]] + l[L[k][1]], t = this._mix(this._p(this.TRI)), k = this._int(0, 2);
    if (v === 'len') return { ...this._num(`${S} ${sg(N, 0)} = ${t[0]} cm, ${sg(N, 1)} = ${t[1]} cm et ${sg(N, 2)} = ${t[2]} cm. Combien mesure le segment [${sg(m, k)}] ?`, t[k], [2 * t[k], ...t.filter((_, i) => i !== k)], `[${sg(m, k)}] est l’image de [${sg(N, k)}] : il a la même longueur.`, 'cm'), figure: this._red2(AngKit._fit(() => this.rotT(N, m, { t, tilt: this._int(0, 11) * 30, dir: this._int(0, 11) * 30, far: 1.15, ang: this._p([1, -1]) * this._p([100, 120, 140, 160]), alt: `Triangle ${N.join('')}, centre O, et triangle ${m.join('')}, image de ${N.join('')} par une rotation de centre O.` }))) };
    const p = this._int(31, 74), q = this._p([32, 38, 41, 47, 53, 59, 66, 71].filter(x => Math.abs(x - p) > 4)), [i, j] = this._mix([0, 1, 2]), A = (l, z) => l[(z + 1) % 3] + l[z] + l[(z + 2) % 3];
    return this._num(`${S} L’angle ${A(N, i)} mesure ${p}° et l’angle ${A(N, j)} mesure ${q}°. Combien mesure l’angle ${A(m, i)} ?`, p, [q, 180 - p, 180 - p - q], `L’angle ${A(m, i)} est l’image de l’angle ${A(N, i)} : il a la même mesure.`, '°');
  },
  TRUE16: ['Une figure et son image par une rotation sont superposables.', 'Une rotation conserve les angles.', 'Une rotation conserve les aires.', 'L’image d’un cercle par une rotation est un cercle de même rayon.', 'Une rotation de 60° répétée 6 fois fait un tour complet.', 'Pour aller du motif 1 au 2, au 3, puis au 4, il y a 3 écarts.'],
  FALSE16: ['Une droite et son image par une rotation sont toujours parallèles.', 'Plus l’angle de la rotation est grand, plus l’image est grande.', 'Une rosace régulière de 6 motifs a 6° entre deux motifs voisins.', 'Pour aller du motif 1 au 2, au 3, puis au 4, il y a 4 écarts.', 'Une rotation de 60° répétée 4 fois fait un tour complet.', 'L’image d’un angle droit par une rotation de 60° mesure 60°.', 'Une rotation double les longueurs.'],
  e16() { return this._pickQ(this.TRUE16, this.FALSE16, 'Une rotation conserve les longueurs, les angles et les aires ; un tour complet fait 360°.'); },

  // ---------- sy17 : l'homothétie de rapport positif ----------
  // Points alignés avec O : list = [[nom, abscisse]] ; o.w = { nom: longueur écrite entre O et ce point }
  lineO(list, o = {}) { const X = Object.fromEntries(list), l = Object.values(X), d = o.rot || 0; return this._red2(AngKit.fig({ pts: { O: [0, 0], ...Object.fromEntries(list.map(([n, x]) => [n, [x, 0]])) }, dots: ['O', ...list.map(z => z[0])], segs: [[[Math.min(0, ...l) - 0.6, 0], [Math.max(0, ...l) + 0.6, 0], { c: 'gk' }]], rot: d, bw: o.bw || 230, bh: o.bh || 60, alt: o.alt, info: { X } })); },
  // Une figure et son image par l'homothétie de centre O : P = points (O en 0 ; 0), rayons en pointillé
  homT(n, m, P, k, o = {}) {
    const Q = P.map(p => [p[0] * k, p[1] * k]), z = P.length, sd = Array.from({ length: z === 2 ? 1 : z }, (_, i) => [i, (i + 1) % z]), sg = (N, c, w) => sd.map(([i, j], x) => [N[i], N[j], { c, ...(w && w[x] ? { t: w[x] } : {}) }]);
    return this._red2(AngKit.fig({ pts: { O: [0, 0], ...Object.fromEntries(P.map((p, i) => [n[i], p])), ...Object.fromEntries(Q.map((p, i) => [m[i], p])) }, dots: ['O'], segs: [...P.map((p, i) => (k > 0 ? [[0, 0], k > 1 ? Q[i] : p, { c: 'gh' }] : [p, Q[i], { c: 'gh' }])), ...sg(n, 'gs gn', o.w), ...sg(m, 'gsi gn', o.w2)], rot: o.rot || 0, bw: o.bw || 230, bh: o.bh || 104, alt: o.alt, info: { k, P: Object.fromEntries([...P.map((p, i) => [n[i], p]), ...Q.map((p, i) => [m[i], p])]) } }));
  },
  _ratio(neg) { const [k, L] = this._p([[2, [3, 4, 5, 6, 7, 8]], [3, [2, 3, 4, 5, 6]], [4, [2, 3, 5]], [1.5, [4, 6, 8, 10]], [2.5, [2, 4, 6, 8]], [0.5, [6, 8, 10, 14, 16]], [0.25, [8, 12, 20]], [1.2, [5, 10, 15]], [0.8, [5, 10, 15]]]); return { k: neg ? -k : k, x: this._p(L) }; },
  a17() {
    const { k, x } = this._ratio(), [a, b] = this._mix(['M', 'A', 'B', 'E', 'K', 'P']).slice(0, 1).flatMap(z => [z, z + '′']), r = this._r(k * x), K = this._v(k);
    return { ...this._dec(`Une homothétie de centre O et de rapport ${K} transforme ${a} en ${b}. O${a} = ${x} cm. Combien mesure O${b} ?`, r, [x + r, x + k, Math.abs(r - x), x / k].filter(v => this._r(v * 10) % 1 === 0), `O${b} = ${K} × O${a} : ${K} × ${x} = ${this._v(r)}`, 'cm'), figure: AngKit._fit(() => this.lineO([[a, x], [b, r]], { rot: this._p([0, 12, -12, 20, 180, 160]), alt: `Les points O, ${a} et ${b} sont alignés, avec ${a} et ${b} du même côté de O.` })) };
  },
  b17() {
    const [k, xs] = this._p([[2, [3, 4, 5, 6, 7]], [3, [2, 3, 4, 5]], [1.5, [4, 6, 8, 10]], [2.5, [4, 6, 8]], [0.5, [6, 8, 10, 12]]]), [x, y] = this._mix(xs), [a, b] = this._names(2), K = this._v(k), X = this._r(k * x), Y = this._r(k * y), L = `Une homothétie de centre O transforme ${a} en ${a}′ et ${b} en ${b}′. ${a}′ est sur la demi-droite [O${a}). O${a} = ${x} cm, O${a}′ = ${X} cm et O${b} = ${y} cm.`, d = Math.abs(Y - y), T = `Combien mesure le segment [${b}${b}′] ?`, w = [Y, Y + y, Math.abs(X - x)], e = k > 1 ? `${b} est entre O et ${b}′ : ${Y} − ${y} = ${d}` : `${b}′ est entre O et ${b} : ${y} − ${Y} = ${d}`;
    return { ...this._dec(`${L} ${T}`, d, w, e, 'cm'), write: undefined, long: L, subs: [
      this._stepDec('Quel est le rapport de cette homothétie ?', k, [1 / k, Math.abs(X - x), k + 1].filter(v => this._r(v * 100) % 1 === 0), `On divise la longueur d’arrivée par la longueur de départ : ${X} ÷ ${x} = ${K}`),
      this._stepDec(`Combien mesure O${b}′ ?`, Y, [y + Math.abs(X - x), Y + y, y + k], `Le rapport est le même pour tous les points : ${K} × ${y} = ${Y}`, 'cm'),
      this._stepDec(T, d, w, e, 'cm')], figure: AngKit._fit(() => this.homT([a, b], [a + '′', b + '′'], [[x, 0], AngKit._at([0, 0], this._p([35, 45, 55]), y)], k, { rot: this._p([0, -20, 180, 150]), bh: 90, bw: 200, alt: `Homothétie de centre O : ${a}′ est sur la demi-droite [O${a}) et ${b}′ est sur la demi-droite [O${b}).` })) };
  },
  c17() {
    const n = this._names(6), X = this._mix([[1, 2, 2], [1, 3, 3], [2, 4, 2], [2, 6, 3], [3, 6, 2], [2, 3, 1.5], [4, 6, 1.5], [2, 5, 2.5], [1, 4, 4], [1, 5, 5], [2, 1, 0.5], [4, 2, 0.5], [6, 3, 0.5], [5, 6, 1.2], [4, 3, 0.75], [5, 4, 0.8]])[0], [i, j, k] = X, N = z => n[z - 1], K = this._v(k), S = `O et les points ${n.slice(0, 5).join(', ')} et ${n[5]} sont alignés et régulièrement espacés.`, f = AngKit._fit(() => this.lineO(n.map((x, z) => [x, z + 1]), { rot: this._p([0, 0, 180, 10, -10]), bw: 250, alt: `Une droite. À partir de O, dans l’ordre : ${n.join(', ')}. L’espace entre deux points voisins est toujours le même.` }));
    f.geo.info = { n };
    if (Math.random() < 0.5) { const w = []; for (const z of [i + k, i + j, 6 - j, j - 1, j + 1, i - 1, 1, 2, 3, 4, 5, 6]) if (w.length < 3 && Number.isInteger(z) && z >= 1 && z <= 6 && z !== i && z !== j && !w.includes(z)) w.push(z); return { ...LitKit._q(`${S} Quelle est l’image de ${N(i)} par l’homothétie de centre O et de rapport ${K} ?`, N(j), w.map(N), `De O à ${N(i)}, il y a ${i} intervalle${i > 1 ? 's' : ''} : ${K} × ${i} = ${j}. On compte ${j} intervalle${j > 1 ? 's' : ''} à partir de O.`), figure: f }; }
    const w = []; for (const z of [this._r(i / j), Math.abs(j - i), j, i, k + 1, k + 0.5]) if (w.length < 3 && this._r(z * 100) % 1 === 0 && z !== k && !w.includes(z)) w.push(z);
    return { ...LitKit._q(`${S} Quel est le rapport de l’homothétie de centre O qui transforme ${N(i)} en ${N(j)} ?`, K, w.map(z => this._v(z)), `On compte les intervalles à partir de O : ${j} ÷ ${i} = ${K}`), figure: f };
  },
  // Trajet de O à un point, multiplié : même modèle pour les rapports positifs et négatifs
  _homG(L) {
    const k = this._p(L), a = Math.abs(k), K = this._v(k), R = a < 1 ? 6 : a > 2 ? 2 : 4;
    return this._gridQ(O => { const d = [this._int(-R, R), this._int(-R, R)]; if (Math.max(...d.map(Math.abs)) < 2 && a < 3) return null; const at = z => [O[0] + z * d[0], O[1] + z * d[1]], M = at(1), ok = at(k), v = [ok[0] - O[0], ok[1] - O[1]];
      return { M, ok, bad: [at(-k), at(k + 1), at(k > 0 ? k - 1 : 1 + a), at(k < 0 ? -1 : 1 / k), [ok[0], M[1]], [M[0], ok[1]], at(a > 1 ? 0.5 : 2), at(-1)].filter(p => !(p[0] === ok[0] && p[1] === ok[1])), q: m => `Quelle est l’image de ${m} par l’homothétie de centre O et de rapport ${K} ?`, e: m => (k > 0 ? `De O à ${m} : ${this._way(d)}. On multiplie par ${K}, à partir de O : ${this._way(v)}.` : `De O à ${m} : ${this._way(d)}. On ${a === 1 ? 'garde les mêmes longueurs' : `multiplie par ${this._v(a)}`}, de l’autre côté de O : ${this._way(v)}.`) }; });
  },
  d17() { return this._homG([2, 2, 3, 0.5, 0.5]); },
  TRUE17: ['Le centre, un point et son image sont alignés.', 'Avec un rapport de 3, l’image est 3 fois plus loin du centre.', 'Avec un rapport de 0,5, la figure est réduite.', 'Une droite et son image par une homothétie sont parallèles.', 'Une homothétie conserve les angles.', 'Avec un rapport de 2,5, la figure est agrandie.'],
  FALSE17: ['Une homothétie conserve toujours les longueurs.', 'Avec un rapport de 0,5, la figure est agrandie.', 'Une homothétie fait tourner la figure autour du centre.', 'Avec un rapport de 2, les angles sont multipliés par 2.', 'Une droite et son image par une homothétie sont perpendiculaires.', 'L’image d’un triangle rectangle n’est pas rectangle.', 'Avec un rapport de 3, on ajoute 3 cm à chaque côté.'],
  e17() { return this._pickQ(this.TRUE17, this.FALSE17, 'L’homothétie agrandit ou réduit à partir du centre, sans déformer.'); },

  // ---------- sy18 : l'homothétie de rapport négatif ----------
  a18() {
    const { k, x } = this._ratio(true), z = this._p(['M', 'A', 'B', 'E', 'K', 'P']), a = -k, r = this._r(a * x), K = this._v(k), A = this._v(a), far = Math.random() < 0.4, S = `Une homothétie de centre O et de rapport ${K} transforme ${z} en ${z}′. O${z} = ${x} cm.`, f = AngKit._fit(() => this.lineO([[z, x], [z + '′', -r]], { rot: this._p([0, 12, -12, 20, 180, 160]), alt: `Les points ${z}, O et ${z}′ sont alignés, dans cet ordre.` })), ok = l => l.filter(v => this._r(v * 10) % 1 === 0);
    return far ? { ...this._dec(`${S} Combien mesure ${z}${z}′ ?`, x + r, ok([r, Math.abs(r - x), 2 * r]), `O${z}′ = ${A} × ${x} = ${this._v(r)}. O est entre ${z} et ${z}′ : ${x} + ${this._v(r)} = ${this._v(x + r)}`, 'cm'), figure: f }
      : { ...this._dec(`${S} Combien mesure O${z}′ ?`, r, ok([x + r, Math.abs(r - x), x + a, x / a]), `Une longueur est positive : ${A} × ${x} = ${this._v(r)}. Le signe moins dit seulement que l’on change de côté.`, 'cm'), figure: f };
  },
  b18() {
    const [k, xs, bad] = this._p([[2, [3, 4, 5, 6, 7], -0.5], [2.5, [4, 6, 8], -0.4], [1.5, [4, 6, 8, 10], -0.5], [0.5, [6, 8, 10, 12], -2], [3, [2, 3, 4, 5], -2]]), [x, y] = this._mix(xs), [a, b] = this._names(2), K = this._v(k), X = this._r(k * x), Y = this._r(k * y), big = k > 1 ? 'plus grand' : 'plus petit', L = `Une homothétie de centre O transforme ${a} en ${a}′ et ${b} en ${b}′. O est entre ${a} et ${a}′. O${a} = ${x} cm, O${a}′ = ${X} cm et O${b} = ${y} cm.`, T = `Combien mesure O${b}′ ?`, w = [y + Math.abs(X - x), Y + y, y + k], e = `On multiplie la longueur par ${K} : ${K} × ${y} = ${Y}`;
    return { ...this._dec(`${L} ${T}`, Y, w, e, 'cm'), write: undefined, long: L, subs: [
      this._step('Quel est le signe du rapport ?', `Négatif, car O est entre ${a} et ${a}′`, [`Positif, car O est entre ${a} et ${a}′`, `Positif, car O${a}′ est ${big} que O${a}`, `Négatif, car O${a}′ est ${big} que O${a}`], `${a} et son image ${a}′ sont de chaque côté du centre O : le rapport est négatif.`),
      this._step('Quel est le rapport ?', this._v(-k), [K, this._v(bad), this._v(-(k + 1))], `${X} ÷ ${x} = ${K} et le rapport est négatif : c’est ${this._v(-k)}.`),
      this._stepDec(T, Y, w, e, 'cm')], figure: AngKit._fit(() => this.homT([a, b], [a + '′', b + '′'], [[x, 0], AngKit._at([0, 0], this._p([40, 50, 60]), y)], -k, { rot: this._p([0, -20, 180, 160]), bh: 92, bw: 210, alt: `Homothétie de centre O : O est entre ${a} et ${a}′, et entre ${b} et ${b}′.` })) };
  },
  c18() { return this._homG([-2, -2, -0.5, -0.5, -1, -3]); },
  SMALL: [[[0, 0], [2, 0], [0, 1]], [[0, 0], [1, 2], [2, 1]], [[0, 0], [0, 2], [1, 2]], [[0, 0], [0, 2], [1, 2], [1, 1]], [[0, 0], [1, 0], [2, 2]], [[0, 0], [0, 1], [2, 2], [2, 0]]],
  _duoH(k, w, h) {   // petite figure et grande figure sur quadrillage ; |k| < 1 : la grande est la figure 1
    const inv = Math.abs(k) < 1, K = inv ? 1 / k : k; for (;;) { const m = this._motif(this.SMALL), b = this.box(m), O = [this._int(1, w - 1), this._int(1, h - 1)], S = this.move(m, this._int(0, w - b[2]), this._int(0, h - b[3])), B = S.map(p => this.homo(O, K, p)); if (!this.inside(B, w, h) || !this.apart(S, B) || [S, B].some(l => !this.apart(l, [O], 1))) continue; const [M, N] = inv ? [B, S] : [S, B], t = [this._tag(M, N, O, w, h), this._tag(N, M, O, w, h)]; if (t[0] && t[1] && Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) > 1.5) return { M, N, O, t }; }
  },
  homG(z, w, h, o = {}) { const { M, N, O, t } = z; return this.sheet({ s: o.s || 17, panels: [{ w, h, grid: true, halo: true, polys: [[M, 'gs'], [N, 'gsi']], segs: (o.link || []).map(i => [O, Math.hypot(M[i][0] - O[0], M[i][1] - O[1]) > Math.hypot(N[i][0] - O[0], N[i][1] - O[1]) ? M[i] : N[i], 'gh']).concat((o.cross || []).map(i => [M[i], N[i], 'gh'])), centers: [[O, 'O', o.at]], texts: t ? [[t[0], '1', 'gv ghl'], [t[1], '2', 'gv ghl']] : [] }], alt: o.alt || `Quadrillage. O (${O.join(' ; ')}). Figure 1 sur les points ${this.list(M)}. Figure 2 sur les points ${this.list(N)}.`, info: { M, N, O } }); },
  d18() {
    const k = this._p([2, -2, -2, 0.5, -0.5, -0.5, -3, -1]), W = { 2: [-2, 0.5, -0.5], '-2': [2, 0.5, -0.5], 0.5: [-0.5, 2, -2], '-0.5': [0.5, 2, -2], '-3': [3, 2, -2], '-1': [1, -2, 2] }[k], a = Math.abs(k), size = a === 1 ? 'Les deux figures ont la même taille' : a > 1 ? `Les longueurs sont multipliées par ${a}` : 'Les longueurs sont divisées par 2';
    return { ...LitKit._q('Une homothétie de centre O transforme la figure 1 en la figure 2. Quel est son rapport ?', this._v(k), W.map(x => this._v(x)), `${size} et O ${k > 0 ? 'n’est pas' : 'est'} entre les deux figures.`), figure: this.homG(this._duoH(k, 13, 8), 13, 8, { s: 15.5 }) };
  },
  TRUE18: ['Avec un rapport négatif, le centre est entre un point et son image.', 'L’homothétie de centre O et de rapport −1 est la symétrie de centre O.', 'Avec un rapport de −3, les longueurs sont multipliées par 3.', 'Avec un rapport de −0,5, la figure est réduite.', 'Avec un rapport de −2, une droite et son image sont parallèles.'],
  FALSE18: ['Avec un rapport négatif, les longueurs sont négatives.', 'Avec un rapport de −2, la figure est réduite.', 'Avec un rapport de −2, un point et son image sont du même côté du centre.', 'Avec un rapport de −1, la figure ne bouge pas.', 'Avec un rapport de −2, les angles changent de mesure.', 'Les rapports 2 et −2 donnent la même image.', 'Avec un rapport de −0,5, la figure est agrandie.'],
  e18() { return this._pickQ(this.TRUE18, this.FALSE18, 'Le signe moins change de côté ; le nombre sans son signe multiplie les longueurs.'); },

  // ---------- sy19 : longueurs et aires ----------
  a19() {
    const [k, L] = this._p([[2, [7, 9, 11, 15]], [3, [5, 7, 8, 12]], [4, [3, 5, 6]], [5, [3, 4, 6]], [0.5, [12, 20, 28, 36]], [1.5, [8, 12, 20]], [2.5, [4, 8, 12]], [-2, [6, 8, 13]], [-3, [4, 6, 11]], [-0.5, [16, 24, 40]], [-1.5, [4, 16, 24]]]), S = this._p(L), a = Math.abs(k), f = this._p(['Un triangle', 'Un trapèze', 'Un parallélogramme', 'Un disque', 'Un hexagone', 'Un logo']), A = this._v(a), R = this._r(S * a * a);
    return { ...this._dec(`${f} a une aire de ${S} cm². Quelle est l’aire de son image par une homothétie de rapport ${this._v(k)} ?`, R, [S * a, S * a * 2, S + a * a, S * a * a * a].filter(v => this._r(v * 100) % 1 === 0), `${k < 0 ? `On calcule avec ${A}, sans le signe : ` : ''}${A} × ${A} = ${this._v(a * a)}, puis ${S} × ${this._v(a * a)} = ${this._v(R)}`, 'cm²'), calc: true };
  },
  b19() {
    const [k, xs, Ss] = this._p([[2, [3, 5, 6, 7], [10, 12, 15]], [3, [3, 4, 5], [6, 8, 11]], [1.5, [4, 6, 8], [12, 20]], [2.5, [4, 6, 8], [8, 12, 20]], [0.5, [6, 8, 10], [20, 28, 36]]]), x = this._p(xs), S = this._p(Ss), n = this._names(6), N = n.slice(0, 3), m = n.slice(3), y = this._r(k * x), K = this._v(k), K2 = this._v(k * k), R = this._r(S * k * k), L = `Une homothétie transforme ${N[0]}, ${N[1]} et ${N[2]} en ${m[0]}, ${m[1]} et ${m[2]}. ${N[0]}${N[1]} = ${x} cm et ${m[0]}${m[1]} = ${y} cm. L’aire du triangle ${N.join('')} est ${S} cm².`, T = `Quelle est l’aire du triangle ${m.join('')} ?`, w = [S * k, S + y, S * k * 2], e = `${S} × ${K2} = ${this._v(R)}`;
    return { ...this._dec(`${L} ${T}`, R, w, e, 'cm²'), write: undefined, calc: true, long: L, subs: [
      this._stepDec('Par combien les longueurs sont-elles multipliées ?', k, [Math.abs(y - x), k * k, 1 / k].filter(v => this._r(v * 100) % 1 === 0), `On compare un côté et son image : ${y} ÷ ${x} = ${K}`),
      this._stepDec('Par combien l’aire est-elle multipliée ?', k * k, [k, 2 * k, k * k * k], `On multiplie deux fois par ${K} : ${K} × ${K} = ${K2}`),
      this._stepDec(T, R, w, e, 'cm²')] };
  },
  c19() {
    const k = this._int(2, 8), S = this._p([2, 3, 4, 5, 6, 7, 8, 11, 12]), up = Math.random() < 0.5, B = S * k * k, z = this._p(['un motif', 'un logo', 'une étoile', 'un triangle']);
    if (up) return { ...this._num(`Une homothétie de rapport positif transforme ${z} d’aire ${S} cm² en une figure d’aire ${B} cm². Quel est son rapport ?`, k, [k * k, 2 * k, B - S], `${B} ÷ ${S} = ${k * k} et ${k} × ${k} = ${k * k}`), calc: true };
    return { ...this._num(`Par une homothétie, ${z} et son image ont des aires de ${S} cm² et ${B} cm². Un côté de la figure de départ mesure 3 cm. Combien mesure son image ?`, 3 * k, [3 * k * k, 3 + k, 6 * k], `L’aire est multipliée par ${k * k}, donc les longueurs sont multipliées par ${k} : 3 × ${k} = ${3 * k}`, 'cm'), calc: true };
  },
  d19() {
    const v = this._p(['per', 'ang', 'vol', 'per']);
    if (v === 'per') { const [k, L] = this._p([[2, [13, 17, 24]], [3, [12, 15, 21]], [-3, [11, 14, 16]], [-2, [15, 19, 23]], [0.5, [18, 26, 34]], [1.5, [12, 18, 22]], [-0.5, [22, 30, 38]]]), P = this._p(L), a = Math.abs(k); return { ...this._dec(`Un triangle a un périmètre de ${P} cm. Quel est le périmètre de son image par une homothétie de rapport ${this._v(k)} ?`, P * a, [P * a * a, P + a, P, P * a * 3], `Un périmètre est une longueur : ${P} × ${this._v(a)} = ${this._v(P * a)}`, 'cm'), calc: true }; }
    if (v === 'ang') { const t = this._p([25, 34, 40, 48, 55, 62, 70, 85]), k = this._p([2, 3, -2, 0.5, -3]), a = Math.abs(k); return this._num(`Un angle mesure ${t}°. Combien mesure son image par une homothétie de rapport ${this._v(k)} ?`, t, [t * 2, 180 - t, t * a * a, t + 10].filter(Number.isInteger), 'Une homothétie change les longueurs, mais elle conserve les angles.', '°'); }
    const [k, L] = this._p([[2, [5, 6, 7, 9]], [3, [2, 3, 4]], [0.5, [16, 24, 40]], [10, [2, 3, 7]]]), V = this._p(L), K = this._v(k), k3 = this._r(k ** 3); return { ...this._dec(`Un solide a un volume de ${V} cm³. On l’${k > 1 ? 'agrandit' : 'réduit'} : toutes les longueurs sont multipliées par ${K}. Quel est le volume obtenu ?`, V * k3, [V * k, V * k * k, V * k * 3], `${K} × ${K} × ${K} = ${this._v(k3)}, puis ${V} × ${this._v(k3)} = ${this._v(V * k3)}`, 'cm³'), calc: true };
  },
  TRUE19: ['Avec un rapport de 3, les aires sont multipliées par 9.', 'Avec un rapport de −2, les aires sont multipliées par 4.', 'Avec un rapport de 0,5, l’aire est divisée par 4.', 'Avec un rapport de 4, le périmètre est multiplié par 4.', 'Avec un rapport de 3, les angles ne changent pas.', 'Avec un rapport de −3, les longueurs sont multipliées par 3.'],
  FALSE19: ['Avec un rapport de 3, les aires sont multipliées par 3.', 'Avec un rapport de −2, l’aire devient négative.', 'Avec un rapport de 0,5, l’aire est divisée par 2.', 'Avec un rapport de 4, le périmètre est multiplié par 16.', 'Avec un rapport de 3, les angles sont multipliés par 3.', 'Avec un rapport de 5, les aires sont multipliées par 10.', 'Si l’aire est multipliée par 16, les longueurs sont multipliées par 8.'],
  e19() { return this._pickQ(this.TRUE19, this.FALSE19, 'On multiplie les longueurs par le rapport sans son signe, et les aires par son carré.'); }
});
for (const kind of [15, 16, 17, 18, 19].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'sym', make() { return SymKit.question(kind); } });
