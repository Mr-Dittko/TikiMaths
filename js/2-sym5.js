/* ===== 2 · DATA QUESTIONS « SYMÉTRIES ET TRANSFORMATIONS » : 3e, sy20 à sy22 (choisir la transformation, brevets des losanges et des pentagones). Aucun DOM. Notes : docs/contenu/symetries_transformations_lot5.md =====
   Même principe que 2-sym.js : `geo.info` garde les données de la figure pour les tests. */
Object.assign(SymKit, {
  // Une transformation = { k, n (nom complet), f (point → image) }
  tAxe(P, Q, n) { const t = Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 2, c = Math.cos(t), s = Math.sin(t); return { k: 'ax', n: `La symétrie d’axe ${n}`, f: ([x, y]) => { const u = x - P[0], v = y - P[1]; return [P[0] + c * u + s * v, P[1] + s * u - c * v]; } }; },
  tCentre(O, n) { return { k: 'ce', n: `La symétrie de centre ${n}`, f: p => this.half(O, p) }; },
  tTrans(P, Q, a, b) { return { k: 'tr', n: `La translation qui transforme ${a} en ${b}`, f: ([x, y]) => [x + Q[0] - P[0], y + Q[1] - P[1]] }; },
  tRot(O, t, s, n) { return { k: 'ro', n: `La rotation de centre ${n} et d’angle ${t}° ${this.SENS[s]}`, f: p => this.spin(O, -s * t, p) }; },
  tHomo(O, k, n) { return { k: 'ho', n: `L’homothétie de centre ${n} et de rapport ${this._v(k)}`, f: p => this.homo(O, k, p) }; },
  near(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6; },
  sameSet(A, B) { return A.length === B.length && A.every(p => B.some(q => this.near(p, q))); },
  _low(t) { return t[0].toLowerCase() + t.slice(1); },

  // ---------- sy20 : quelle transformation ? ----------
  // Figure 1, figure 2, axe (d) et centre O sur (d) ; A est un sommet de la figure 1, B son image
  _pose20(k) {
    const w = 12, h = 6;
    for (;;) {
      const O = [6, this._int(2, 4)], q = k === 'ho' ? this._p([2, 2, -2, 0.5, -0.5]) : 0, m = this._motif(k === 'ho' ? this.SMALL : this.MOTIFS).map(p => (q && Math.abs(q) < 1 ? [2 * p[0], 2 * p[1]] : p)), b = this.box(m), M = this.move(m, this._int(0, w - b[2]), this._int(0, h - b[3])), s = this._p([1, -1]), v = [this._int(-9, 9), this._int(-3, 3)], i = this._int(0, m.length - 1);
      const T = { ax: () => ({ ...this.tAxe([6, 0], [6, 1], '(d)'), f: ([x, y]) => [12 - x, y] }), ce: () => this.tCentre(O, 'O'), tr: () => ({ k: 'tr', f: ([x, y]) => [x + v[0], y + v[1]] }), ro: () => ({ ...this.tRot(O, 90, s, 'O'), f: p => this.quarter(O, s, p) }), ho: () => this.tHomo(O, q, 'O') }[k](), N = M.map(p => this._r2(T.f(p)));
      if (!this.inside(N, w, h) || !N.every(p => p.every(Number.isInteger)) || !this.apart(M, N) || (k === 'tr' && (Math.abs(v[0]) < 4 || !v[1]))) continue;
      if ([M, N].some(l => { const c = this.box(l); return (c[0] < 7 && c[2] > 5) || l.some(p => Math.hypot(p[0] - O[0], p[1] - O[1]) < 1.5); })) continue;
      const A = M[i], B = N[i], oa = this._outer(M)[i], ob = this._outer(N)[i], t1 = this._tag(M, N, O, w, h), t2 = this._tag(N, M, O, w, h); if (!t1 || !t2 || !this._clear([[A, oa], [B, ob], [t1, [0, 5]], [t2, [0, 5]], [O, [-10, 5]], [[6, h + 0.5], [0, 0]]], 17)) continue;
      return { w, h, k, q, s, O, M, N, A, B, oa, ob, t1, t2, n: k === 'tr' ? 'La translation qui transforme A en B' : T.n };
    }
  },
  _r2(p) { return p.map(v => this._r(v)); },
  fig20(z, o = {}) {
    return this.sheet({ s: o.s || 16, panels: [{ w: z.w, h: z.h, grid: true, halo: true, ...(o.bare ? {} : { axis: { k: 'v', c: 6 }, name: '(d)', centers: [[z.O, 'O', [-10, 5]]], dots: [[z.A, 'A', z.oa], [z.B, 'B', z.ob]] }), polys: [[z.M, 'gs'], [z.N, 'gsi']], texts: [[z.t1, '1', 'gv ghl'], [z.t2, '2', 'gv ghl']] }], alt: `Quadrillage. Figure 1 sur les points ${this.list(z.M)}. Figure 2 sur les points ${this.list(z.N)}.${o.bare ? '' : ` L’axe (d) est vertical et passe par O (${z.O.join(' ; ')}). A (${z.A.join(' ; ')}) est un sommet de la figure 1. Son image B (${z.B.join(' ; ')}) est un sommet de la figure 2.`}`, info: { O: z.O, M: z.M, N: z.N, A: z.A, B: z.B } });
  },
  NAME20: { ax: 'Une symétrie axiale', ce: 'Une symétrie centrale', tr: 'Une translation', ro: 'Une rotation d’angle 90°', ho: 'Une homothétie' },
  WHY20: { ax: 'Même taille, mais la figure est retournée, comme dans un miroir.', ce: 'Même taille, et la figure a fait un demi-tour.', tr: 'Même taille, et la figure n’a ni tourné, ni été retournée.', ro: 'Même taille, et la figure a fait un quart de tour.', ho: 'La taille a changé, mais pas la forme.' },
  a20() { const k = this._p(Object.keys(this.NAME20)), z = this._pose20(k); return { ...LitKit._q('Quelle transformation transforme la figure 1 en la figure 2 ?', this.NAME20[k], this._mix(Object.keys(this.NAME20).filter(x => x !== k)).slice(0, 3).map(x => this.NAME20[x]), this.WHY20[k]), figure: this.fig20(z, { bare: true, s: 18 }) }; },
  b20() {
    const k = this._p(['ax', 'ce', 'tr', 'ro', 'ho']), z = this._pose20(k), S = ['Non', 'Oui, elle est 2 fois plus grande', 'Oui, elle est 2 fois plus petite', 'Oui, elle est 3 fois plus grande'], g = Math.abs(z.q), one = z.q ? S[g === 2 ? 1 : 2] : S[0], G = ['Retournée, comme dans un miroir', 'Tournée d’un demi-tour', 'Tournée d’un quart de tour', 'Ni tournée, ni retournée'], two = G[{ ax: 0, ce: 1, ro: 2, tr: 3, ho: z.q < 0 ? 1 : 3 }[k]];
    const all = { ax: 'La symétrie d’axe (d)', ce: 'La symétrie de centre O', tr: 'La translation qui transforme A en B' }, R = s => this.tRot([0, 0], 90, s, 'O').n, H = q => this.tHomo([0, 0], q, 'O').n, w = k === 'ro' ? [R(-z.s), all.ce, all.ax] : k === 'ho' ? [H(-z.q), H(1 / z.q), z.q < 0 ? all.ce : all.tr] : [...Object.keys(all).filter(x => x !== k).map(x => all[x]), k === 'tr' ? H(2) : R(this._p([1, -1]))];
    const L = 'La figure 2 est l’image de la figure 1, et B est l’image de A.', T = 'Quelle transformation ?', e = this.WHY20[k];
    return { ...LitKit._q(`${L} ${T}`, z.n, w, e), long: L, figure: this.fig20(z), subs: [
      this._step('La taille a-t-elle changé ?', one, S.filter(x => x !== one), z.q ? 'Je compare un côté et son image, en comptant les carreaux.' : 'Un côté et son image ont la même longueur.'),
      this._step('Comment est la figure 2, par rapport à la figure 1 ?', two, G.filter(x => x !== two), 'J’imagine la figure 1 sur un calque : je le glisse, je le tourne ou je le retourne.'),
      this._step(T, z.n, w, e)] };
  },
  c20() {
    const k = this._p(['ax', 'ce', 'tr', 'ro', 'ho', 'ho']), m = this._p(['M', 'A', 'B', 'E', 'K', 'P']), c = this._p(['O', 'C', 'I'].filter(x => x !== m)), t = this._p([20, 35, 40, 50, 70, 80, 100, 110, 130]), q = this._p([2, 3, 4, 5]), M = `${m}′`, S = `Un point quelconque ${m} a pour image ${M}.`;
    const Z = { ax: [`La droite (d) est toujours la médiatrice de [${m}${M}].`, 'Une symétrie axiale', 'L’axe est la médiatrice du segment entre un point et son image.'], ce: [`Le point ${c} est toujours le milieu de [${m}${M}].`, 'Une symétrie centrale', 'Le centre est le milieu du segment entre un point et son image.'], tr: [this._p([`De ${m} à ${M}, le trajet est toujours : ${this._way([this._p([-5, -4, -3, -2, 2, 3, 4, 5]), this._p([-4, -3, -2, 2, 3, 4])])}.`, `Le segment [${m}${M}] a toujours la même direction, le même sens et la même longueur : ${this._int(2, 9)} cm.`]), 'Une translation', 'Tous les points font le même trajet.'],
      ro: [`On a toujours ${c}${M} = ${c}${m}. L’angle ${m}${c}${M} mesure toujours ${t}°, dans le même sens.`, 'Une rotation', 'Chaque point tourne du même angle, dans le même sens, autour du centre.'], ho: [`Le point ${M} est toujours sur la demi-droite [${c}${m}), et ${c}${M} = ${q} × ${c}${m}.`, 'Une homothétie', 'Toutes les distances au centre sont multipliées par le même nombre.'] }, r = Z[k];
    return LitKit._q(`${S} ${r[0]} Quelle est cette transformation ?`, r[1], this._mix(Object.keys(Z).filter(x => x !== k)).slice(0, 3).map(x => Z[x][1]), r[2]);
  },
  // Hexagone régulier de centre O ; six sommets nommés dans l'ordre
  hexO(n, hi = {}, o = {}) {
    const c = [2, 1.9], P = n.map((_, i) => AngKit._at(c, 60 * i + (o.t || 0), 1.7)), at = { O: c, ...Object.fromEntries(n.map((x, i) => [x, P[i]])) };
    return this.sheet({ s: o.s || 34, panels: [{ w: 4, h: 3.8, halo: true, polys: [[P, 'gsn'], ...Object.entries(hi).map(([t, cl]) => [[...t].map(x => at[x]), cl])], segs: P.map(p => [c, p, 'gk thin']), centers: [[c, 'O', o.oat || [0, 16]]], texts: n.map((x, i) => [AngKit._at(c, 60 * i + (o.t || 0), 2.02), x]) }], alt: `Hexagone régulier ${n.join('')} de centre O. Il est partagé en six triangles équilatéraux.${o.alt ? ' ' + o.alt : ''}`, info: { at } });
  },
  _all20(n, at) { const O = at.O, L = [this.tCentre(O, 'O')]; for (const s of [1, -1]) for (const t of [60, 120]) L.push(this.tRot(O, t, s, 'O')); for (const i of [0, 1, 2]) L.push(this.tAxe(at[n[i]], at[n[i + 3]], `(${n[i]}${n[i + 3]})`)); for (let i = 0; i < 6; i++) L.push(this.tTrans(at[n[i]], at[n[(i + 1) % 6]], n[i], n[(i + 1) % 6])); return L; },
  WHYT: { ax: 'La figure est retournée de l’autre côté de l’axe.', ce: 'La figure fait un demi-tour.', ro: 'La figure tourne autour du centre.', tr: 'La figure glisse sans tourner.' },
  d20() {
    const n = this._names(6), t = this._p([0, 30]), Z = this.hexO(n, {}, { t }).geo.info.at;
    for (;;) {
      const i = this._int(0, 5), src = ['O', n[i], n[(i + 1) % 6]], P = src.map(x => Z[x]), T = this._p(this._all20(n, Z)), to = P.map(p => Object.keys(Z).find(x => this.near(Z[x], T.f(p)))); if (to.some(x => !x) || to.join() === src.join()) continue;
      const img = to.map(x => Z[x]), ok = X => P.every((p, j) => this.near(X.f(p), img[j])), all = this._all20(n, Z); if (all.filter(ok).length > 1 && T.k !== 'tr') continue;
      const bad = all.filter(X => !ok(X)), shape = this._mix(bad.filter(X => this.sameSet(P.map(X.f), img))), rest = this._mix(bad.filter(X => !shape.includes(X))), w = []; for (const X of [...shape, ...rest]) if (w.length < 3 && !(X.k === 'tr' && w.some(y => y.k === 'tr')) && !(X.k === 'ro' && [T, ...w].filter(y => y.k === 'ro').length > 1) && !(/ro|tr/.test(X.k) && [T, ...w].filter(y => /ro|tr/.test(y.k)).length > 2)) w.push(X);
      return { ...LitKit._q(`${n.join('')} est un hexagone régulier de centre O. Quelle transformation transforme ${src.join(', ').replace(/, (?=[^,]*$)/, ' et ')} en ${to.join(', ').replace(/, (?=[^,]*$)/, ' et ')}, dans cet ordre ?`, T.n, w.map(X => X.n), `${this.WHYT[T.k]} ${src[1]} arrive en ${to[1]}, et ${src[2]} en ${to[2]}.`), figure: this.hexO(n, { [src.join('')]: 'gs', [to.join('')]: 'gsi' }, { t, s: 25, alt: `Triangles ${src.join('')} et ${to.join('')} coloriés.` }) };
    }
  },
  TRUE20: ['Parmi les cinq transformations, seule l’homothétie peut changer la taille.', 'Une symétrie axiale retourne la figure, comme un miroir.', 'Une symétrie centrale est une rotation de 180°.', 'Une translation ne fait pas tourner la figure.', 'Une translation et une homothétie donnent des droites parallèles aux droites de départ.', 'Pour décrire une homothétie, je donne son centre et son rapport.', 'Une symétrie, une translation et une rotation conservent les longueurs.'],
  FALSE20: ['Pour décrire une symétrie axiale, je donne son centre.', 'Pour décrire une rotation, son centre suffit.', 'Une translation peut changer la taille de la figure.', 'Une symétrie centrale retourne la figure, comme un miroir.', 'Une rotation change les angles de la figure.', 'Une homothétie de rapport 2 conserve les longueurs.', 'Pour décrire une translation, je donne un angle.'],
  e20() { return this._pickQ(this.TRUE20, this.FALSE20, 'La taille, le retournement, puis l’angle : ces trois questions permettent de choisir.'); },

  // ---------- sy21 : brevet, le motif en douze losanges ----------
  // Losange k : centré dans la direction 30 × k degrés ; les impairs touchent A. Points B à F comme dans le sujet.
  motif12(o = {}) {
    const c = [2.15, 1.95], u = (t, r) => AngKit._at(c, t, r), R3 = Math.sqrt(3), L = Array.from({ length: 12 }, (_, i) => { const k = i + 1, t = 30 * k; return k % 2 ? [c, u(t - 30, 1), u(t, R3), u(t + 30, 1)] : [u(t, 1), u(t - 30, R3), u(t, 2), u(t + 30, R3)]; }), at = { A: c, B: u(0, 1), C: u(30, R3), D: u(60, 2), E: u(90, R3), F: u(120, 1) }, h = o.hi || {}, off = { C: [12, -3], D: [8, -7], E: [0, -9], B: [9, 0], F: [-5, -9] }, s = o.s || 38, pts = o.pts === undefined ? 'BCDEF' : o.pts || '', far = k => (k % 2 ? 1.04 : k === 4 && pts.includes('F') ? 1.76 : k === 12 && pts.includes('B') ? 1.68 : 1.5);
    const names = Object.entries(off).filter(z => pts.includes(z[0])).map(([n, [dx, dy]]) => [[at[n][0] + dx / s, at[n][1] - dy / s], n]);
    return this.sheet({ s, panels: [{ w: 4.3, h: 3.9, halo: true, polys: [...L.map((l, i) => [l, h[i + 1] ? '' : 'gsn']).filter(z => z[1]), ...Object.entries(h).map(([k, cl]) => [L[k - 1], cl])], segs: o.axe ? [[c, u(o.axe, 1), 'gax']] : [], centers: [[c, 'A', [0, 16]]], texts: [...L.map((_, i) => [u(30 * (i + 1), far(i + 1)), String(i + 1), 'gn12 ghl']), ...names] }], alt: `Un hexagone partagé en douze losanges superposables, numérotés de 1 à 12 en tournant autour du centre A dans le sens inverse des aiguilles d’une montre. Les losanges impairs touchent A.${o.alt ? ' ' + o.alt : ''}`, info: { L, at } });
  },
  _T12(at) { const A = at.A, P = 'BCDEF', L = [this.tCentre(A, 'A')]; for (const x of P) L.push(this.tAxe(A, at[x], `(A${x})`), this.tTrans(A, at[x], 'A', x)); for (const s of [1, -1]) for (const t of [60, 120]) L.push(this.tRot(A, t, s, 'A')); return L; },
  _img12(L, T, k) { const Q = L[k - 1].map(T.f), i = L.findIndex(l => this.sameSet(l, Q)); return i + 1; },
  _by12(L, T) { return Array.from({ length: 12 }, (_, i) => [i + 1, this._img12(L, T, i + 1)]).filter(([a, b]) => b && a !== b); },
  a21() {
    const { L, at } = this.motif12().geo.info, k = this._p(['ce', 'ax', 'ax', 'ro', 'ro', 'tr', 'tr']), T = this._p(this._T12(at).filter(X => X.k === k && this._by12(L, X).length)), pairs = this._mix(this._by12(L, T)), [x, y] = pairs[0]; let n = this._low(T.n);
    if (k === 'ro' && Math.random() < 0.6 && pairs[1]) n = `la rotation de centre A qui transforme le losange ${pairs[1][0]} en le losange ${pairs[1][1]}`;
    const w = []; for (const X of [...this._mix(this._T12(at)).filter(X => X.k === k), ...this._mix(this._T12(at))]) { const v = this._img12(L, X, x); if (w.length < 3 && v && v !== x && v !== y && !w.includes(v)) w.push(v); }
    return { ...LitKit._q(`Quelle est l’image du losange ${x} par ${n} ?`, `Le losange ${y}`, w.map(v => `Le losange ${v}`), { ce: 'On fait un demi-tour autour de A.', ax: `On plie le long de l’axe : les deux losanges se superposent.`, ro: 'Chaque losange tourne du même angle autour de A.', tr: `Tout le motif glisse, comme de A à ${T.n.slice(-1)}.` }[k]), figure: this.motif12({ hi: { [x]: 'gs' }, alt: `Losange ${x} colorié.` }) };
  },
  b21() {
    const { L, at } = this.motif12().geo.info, s = this._p([1, -1]), m = this._int(1, 5), t = 60 * m, T = this.tRot(at.A, t, s, 'A'), od = this._mix([1, 3, 5, 7, 9, 11]), a = od[0], b = this._img12(L, T, a), x = this._p(od.slice(1).filter(v => v !== b)), y = this._img12(L, T, x), wr = [];
    for (const X of [this.tRot(at.A, t, -s, 'A'), this.tRot(at.A, 60 * (m % 5 + 1), s, 'A'), ...this._mix(this._T12(at).filter(z => z.k === 'ro' || z.k === 'ce'))]) { const v = this._img12(L, X, x); if (wr.length < 3 && v !== x && v !== y && !wr.includes(v)) wr.push(v); }
    const S = `Une rotation de centre A, ${this.SENS[s]}, transforme le losange ${a} en le losange ${b}.`, Q = `Quelle est l’image du losange ${x} par cette rotation ?`, e = `On tourne encore de ${t}°, à partir du losange ${x}.`, o = `Le losange ${y}`, W = wr.map(v => `Le losange ${v}`);
    return { ...LitKit._q(`${S} ${Q}`, o, W, e), long: S, figure: this.motif12({ pts: '', s: 34, hi: { [a]: 'gs', [b]: 'gsi' }, alt: `Losanges ${a} et ${b} coloriés.` }), subs: [
      this._stepNum('Six losanges identiques touchent A. Combien mesure l’angle de sommet A dans chacun ?', 60, [30, 120, 90], '360 ÷ 6 = 60', '°'),
      this._stepNum('Quel est l’angle de cette rotation, entre 0° et 360° ?', t, [360 - t, t + 60, t - 60, 90].filter(v => v > 0 && v < 360), `On avance de ${m} losange${m > 1 ? 's' : ''} autour de A : ${m} × 60 = ${t}`, '°'),
      this._step(Q, o, W, e)] };
  },
  // Bloc Scratch : « définir … », ou programme avec le drapeau. moves = [[a, pas] ou [t, angle] ou [b, nom d'un bloc]] ; null = nombre caché
  bloc(name, n, moves) { return ProbaKit.scr([name ? ['def', `définir ${name}`] : ['ev', 'quand le drapeau est cliqué'], ...(name ? [['pen', 'stylo en position d’écriture']] : []), ['ctl', `répéter ${AngKit._slot(n)} fois`], ...moves.map(([k, v]) => (k === 'b' ? ['def', v, 1] : ['mvt', k === 'a' ? `avancer de ${AngKit._slot(v)} pas` : `tourner ↺ de ${AngKit._slot(v)} degrés`, 1]))]); },
  POLY: { 3: ['triangle équilatéral', 60], 4: ['carré', 90], 5: ['pentagone régulier', 108], 6: ['hexagone régulier', 120], 8: ['octogone régulier', 135] },
  _uniq(v, l) { return [...new Set(l)].filter(x => x !== v && x > 0).slice(0, 3); },
  c21() {
    const n = +this._p(Object.keys(this.POLY)), [N, v] = this.POLY[n], c = this._int(2, 9), t = 180 - v, h = this._p(['n', 'a', 't']), val = { n, a: 10 * c, t }[h], w = { n: [n + 1, n - 1, 2 * n, n + 2], a: [c, 100 * c, 10 * c + 10, 10 * n], t: [v, 360 - v, 180, 45, 30] }[h];
    return LitKit._q(`On trace un ${N} de côté ${c} cm, avec 10 pas pour 1 cm. Quel nombre manque ?${this.bloc(n === 4 ? 'carré' : n === 3 ? 'triangle' : N.split(' ')[0], h === 'n' ? null : n, [['a', h === 'a' ? null : 10 * c], ['t', h === 't' ? null : t]])}`, String(val), this._uniq(val, w).map(String), { n: `Il y a ${n} côtés : on répète ${n} fois.`, a: `1 cm correspond à 10 pas : ${c} × 10 = ${10 * c}`, t: `Un tour complet, partagé en ${n} : 360 ÷ ${n} = ${t}` }[h]);
  },
  d21() {
    const n = this._p([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), t = 360 / n, b = this._p(['losange', 'pétale', 'carré', 'hexagone', 'flèche', 'triangle']), h = this._p(['n', 't']), val = h === 'n' ? n : t;
    return LitKit._q(`Le bloc « ${b} » trace un motif, puis le lutin revient à son point de départ, comme au début. ${h === 'n' ? 'On veut des motifs régulièrement placés, sur un tour complet.' : `On veut ${n} motifs, régulièrement placés autour de ce point.`} Quel nombre manque ?${this.bloc('', h === 'n' ? null : n, [['b', b], ['t', h === 't' ? null : t]])}`, String(val), this._uniq(val, h === 'n' ? [t, n + 1, n - 1, 2 * n] : [n, 180 - t, 2 * t, t / 2, t + 10].filter(Number.isInteger)).map(String), h === 'n' ? `Un tour complet mesure 360° : 360 ÷ ${t} = ${n}` : `Les ${n} motifs se partagent un tour complet : 360 ÷ ${n} = ${t}`);
  },
  e21() {
    const { L, at } = this.motif12().geo.info, A = this._T12(at);
    for (;;) {
      const T = this._p(A), P = this._by12(L, T); if (!P.length) continue; const [x, y] = this._p(P), bad = this._mix(A.filter(X => this._img12(L, X, x) !== y)), w = []; for (const X of bad) if (w.length < 3 && [T, ...w].filter(z => z.k === X.k).length < 2 + (X.k !== 'ro' && T.k === X.k)) w.push(X);
      return { ...LitKit._q(`Quelle transformation transforme le losange ${x} en le losange ${y} ?`, T.n, w.map(X => X.n), { ce: 'Les deux losanges sont opposés par rapport à A : c’est un demi-tour.', ax: 'En pliant le long de l’axe, les deux losanges se superposent.', ro: 'Le losange tourne autour de A.', tr: `Le losange glisse, comme de A à ${T.n.slice(-1)}.` }[T.k]), figure: this.motif12({ s: 34, hi: { [x]: 'gs', [y]: 'gsi' }, alt: `Losanges ${x} et ${y} coloriés.` }) };
    }
  },

  // ---------- sy22 : brevet, les pentagones emboîtés ----------
  KF: [['3/4', 0.75, [8, 12, 16, 20, 24]], ['1/2', 0.5, [10, 14, 18, 26]], ['1/4', 0.25, [12, 20, 28]], ['2/5', 0.4, [10, 15, 25]], ['3/5', 0.6, [15, 20, 25]], ['4/5', 0.8, [10, 15, 20]], ['3/2', 1.5, [6, 10, 12]]],
  // Polygone régulier ABCD… de côté 1 posé sur [AB], et son image par l'homothétie de centre A, de rapport k. o.m = point M sur le prolongement de [AB]
  nest(n, k, N1, N2, o = {}) {
    const P = [[0, 0], [1, 0]]; for (let i = 2, t = 0; i < n; i++) { t += 360 / n; const [x, y] = P[i - 1]; P.push([x + Math.cos(t * Math.PI / 180), y + Math.sin(t * Math.PI / 180)]); } const Q = P.map(p => [p[0] * k, p[1] * k]), side = (l, c) => l.map((p, i) => [p, l[(i + 1) % n], { c }]);
    return this._red2(AngKit.fig({ pts: { ...Object.fromEntries(P.map((p, i) => [N1[i], p])), ...Object.fromEntries(Q.slice(1).map((p, i) => [N2[i], p])), ...(o.m ? { M: [1.55, 0] } : {}) }, dots: o.m ? ['M'] : [], segs: [...side(P, 'gs gn'), ...side(Q, 'gsi gn'), ...(o.m ? [[[1, 0], [1.7, 0], { c: 'gh' }]] : [])], arcs: o.arcs || [], bw: o.bw || 200, bh: o.bh || 128, alt: o.alt || `Polygone régulier ${N1.join('')} et son image ${N1[0]}${N2.join('')} par une homothétie de centre ${N1[0]}. ${N1[0]}, ${N2[0]} et ${N1[1]} sont alignés.`, info: { k, P, Q } }));
  },
  _cm2(v) { return Math.round(v * 100 + 1e-7) / 100; },
  a22() {
    const [F, k, l] = this._p(this.KF), c = this._p(l), n = this._p([4, 5, 6]), N = this.POLY[n][0], r = this._r(k * c), per = Math.random() < 0.35, v = per ? this._r(n * r) : r;
    return this._dec(`Un ${N} a des côtés de ${c} cm. On lui applique une homothétie de rapport ${F}. Combien mesure ${per ? 'le périmètre' : 'chaque côté'} de son image ?`, v, per ? [n * c, r, n * k * k * c, n * c + k] : [c / k, k * k * c, c - k, c + k].map(x => this._r(x)).filter(x => this._r(x * 10) % 1 === 0), per ? `Chaque côté : ${this._v(k)} × ${c} = ${this._v(r)}. Périmètre : ${n} × ${this._v(r)} = ${this._v(v)}` : `${this._v(k)} × ${c} = ${this._v(r)}`, 'cm');
  },
  b22() {
    const n = this._p([5, 6]), [F, k, l] = this._p(this.KF.filter(z => z[1] < 1 && z[1] >= 0.4)), c = this._p(l), N = this.POLY[n][0], S = this._cm2(n * c * c / (4 * Math.tan(Math.PI / n))), r = this._r(k * c), R = this._cm2(S * k * k), K = this._v(k), names = [...'ABCDEF'].slice(0, n), two = [...'HIJKL'].slice(0, n - 1), t = 180 - this.POLY[n][1];
    const L = `Un ${N} de côté ${c} cm a une aire d’environ ${this._v(S)} cm². On lui applique l’homothétie de centre A et de rapport ${F}.`, Q = 'Quelle est l’aire de l’image, arrondie au centième ?', e = `Aire : on multiplie par le carré du rapport. ${this._v(S)} × ${K}² ≈ ${this._v(R)}`, w = [this._cm2(S * k), this._cm2(S * 2 * k), this._cm2(S - k)];
    return { ...this._dec(`${L} ${Q}`, R, w, e, 'cm²'), write: undefined, calc: true, long: L, figure: AngKit._fit(() => this.nest(n, k, names, two, { bh: 104 })), subs: [
      this._stepDec('Combien mesure un côté de l’image ?', r, [c / k, c - k, k * k * c], `${K} × ${c} = ${this._v(r)}`, 'cm', 'Les longueurs sont multipliées par le rapport.'),
      this._stepNum(`Combien mesure chaque angle de l’image ?`, 180 - t, [t, this._r(k * (180 - t)), 90].filter(Number.isInteger), `Un ${N} a des angles de ${180 - t}°. L’homothétie ne change pas les angles.`, '°', `Dans un ${N} : 180 − 360 ÷ ${n}`),
      this._stepDec(Q, R, w, e, 'cm²', 'Aire : carré du rapport.')] };
  },
  c22() {
    const [F, k, l] = this._p(this.KF.filter(z => z[1] < 1)), c = this._p(l), r = this._r(k * c), [a, b, h] = this._names(3), v = this._p(['hb', 'ah', 'back']);
    if (v === 'back') return this._dec(`Une homothétie de centre ${a} et de rapport ${F} transforme ${b} en ${h}. ${a}${h} = ${this._v(r)} cm. Combien mesure ${a}${b} ?`, c, [r * k, r + k, r - k, 2 * r].map(x => this._r(x)).filter(x => this._r(x * 10) % 1 === 0), `${this._v(k)} × ${a}${b} = ${this._v(r)}, donc on divise : ${this._v(r)} ÷ ${this._v(k)} = ${c}`, 'cm');
    const x = this._r(c - r); return this._dec(`Une homothétie de centre ${a} transforme ${b} en ${h}. ${a}${b} = ${c} cm et ${v === 'hb' ? `${h}${b} = ${this._v(x)}` : `${a}${h} = ${this._v(r)}`} cm. ${h} est sur [${a}${b}]. Quel est le rapport ?`, k, v === 'hb' ? [this._r(1 - k), c / r, x] : [c / r, this._r(1 - k), x].map(z => this._r(z)).filter(z => this._r(z * 100) % 1 === 0), v === 'hb' ? `${a}${h} = ${c} − ${this._v(x)} = ${this._v(r)}, puis ${this._v(r)} ÷ ${c} = ${this._v(k)}` : `${this._v(r)} ÷ ${c} = ${this._v(k)}`);
  },
  // Figures emboîtées : à chaque répétition, le côté est multiplié par F
  loops(name, side, n, F) { return ProbaKit.scr([['ev', 'quand le drapeau est cliqué'], ['var', `mettre côté à ${AngKit._slot(side)}`], ['ctl', `répéter ${AngKit._slot(n)} fois`], ['def', name, 1], ['var', `mettre côté à côté × ${F}`, 1]]); },
  d22() {
    const [F, k, L] = this._p([['3 / 4', 0.75, [160, 320, 480]], ['1 / 2', 0.5, [80, 160, 240]], ['4 / 5', 0.8, [50, 100, 150, 200]], ['3 / 5', 0.6, [50, 100, 200]], ['9 / 10', 0.9, [100, 200]]]), c = this._p(L), n = this._int(4, 12), b = this._p(['carré', 'pentagone', 'triangle', 'hexagone']), i = this._p([2, 3]), r = this._r(c * k ** (i - 1)), P = `Le bloc « ${b} » trace un ${b === 'triangle' ? 'triangle équilatéral' : b === 'carré' ? 'carré' : b + ' régulier'}. La variable « côté » donne la longueur de ses côtés, en pas.${this.loops(b, c, n, F)}`;
    if (Math.random() < 0.25) return this._num(`${P}Combien de figures ce programme trace-t-il ?`, n, [n + 1, n - 1, 2 * n], `Une figure par répétition : ${n} figures.`);
    return this._dec(`${P}Combien mesure un côté de la ${i}e figure ?`, r, [this._r(c * k ** (i === 2 ? 2 : 1)), c, this._r(c * k ** i), c * (1 - k)].filter(x => this._r(x * 10) % 1 === 0), i === 2 ? `La 1re mesure ${c} pas. ${c} × ${this._v(k)} = ${this._v(r)}` : `${c} × ${this._v(k)} = ${this._v(c * k)}, puis ${this._v(c * k)} × ${this._v(k)} = ${this._v(r)}`, 'pas');
  },
  e22() {
    const n = this._p([3, 4, 5, 6, 8, 10]), v = 180 - 360 / n, N = { ...this.POLY, 10: ['polygone régulier à 10 côtés', 144] }[n][0], [a, b, c, m] = this._names(4), F = this._p(this.KF)[0], z = this._p(['ext', 'ext', 'img', 'tour']);
    if (z === 'ext') return this._num(`[${a}${b}] et [${b}${c}] sont deux côtés d’un ${N}. ${a}, ${b} et ${m} sont alignés dans cet ordre. L’angle ${a}${b}${c} mesure ${v}°. Combien mesure l’angle ${m}${b}${c} ?`, 180 - v, [v, 360 - v, Math.abs(90 - v), v + 10].filter(x => x), `L’angle ${a}${b}${m} est plat : 180 − ${v} = ${180 - v}`, '°');
    if (z === 'img') return this._num(`Chaque angle d’un ${N} mesure ${v}°. On lui applique une homothétie de rapport ${F}. Combien mesure chaque angle de son image ?`, v, [180 - v, 360 - v, v / 2, v + 20].filter(Number.isInteger), 'Une homothétie ne change pas les angles.', '°');
    return this._num(`Pour tracer un ${N}, le lutin tourne du même angle à chaque sommet. De combien ?`, 360 / n, [v, n, 180, 360 / n + 10], `Un tour complet, partagé en ${n} : 360 ÷ ${n} = ${360 / n}`, '°');
  }
});
for (const kind of [20, 21, 22].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'sym', make() { return SymKit.question(kind); } });
