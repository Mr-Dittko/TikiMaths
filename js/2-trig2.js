/* ===== 2 · DATA/GÉNÉRATEUR « TRIGONOMÉTRIE », suite (4e : co5 à co8, longueurs et problèmes). Complète TrigKit (2-trig.js). Aucun DOM. Contenu : docs/contenu/trigonometrie_lot2.md
   Côté adjacent = produit de l'hypoténuse par le cosinus ; hypoténuse = quotient du côté adjacent par le cosinus. Calcul en une ligne, jamais d'équation. ===== */
Object.assign(TrigKit, {
  TOOLS: ['Le théorème de Pythagore', 'Le cosinus', 'Le théorème de Thalès', 'L’aire du triangle'],
  LEVEE: '<br><small>✏️ Fais une figure à main levée pour t’aider.</small>',

  // ---------- co5 : Pythagore ou cosinus ? ----------
  // Une situation : k = 'hyp' ou 'leg' (deux longueurs connues : Pythagore), 'adj', 'hypc' ou 'ang' (cosinus)
  _case(k) {
    let adj, opp, hyp; const x = this._i(28, 64);
    if (k === 'hyp') { do { adj = this._i(4, 12); opp = this._i(4, 12); } while (adj === opp || adj / opp > 2 || opp / adj > 2); hyp = Math.hypot(adj, opp); }
    else if (k === 'leg' || k === 'ang') { do { hyp = this._i(6, 18); adj = this._i(4, 15); } while (adj / hyp < 0.45 || adj / hyp > 0.88); opp = Math.sqrt(hyp * hyp - adj * adj); }
    else if (k === 'adj') { hyp = this._i(5, 18); adj = hyp * this.cosd(x); opp = Math.sqrt(hyp * hyp - adj * adj); }
    else { adj = this._i(4, 14); hyp = adj / this.cosd(x); opp = Math.sqrt(hyp * hyp - adj * adj); }
    const T = this._tri({ adj, opp }), cm = v => `${this._v(v)}\u00a0cm`, S = { adj: T.adj, opp: T.opp, hyp: T.hyp }, pyth = k === 'hyp' || k === 'leg', other = this._p(['adj', 'opp']);
    // `leg` : l'autre longueur connue est le côté adjacent ; on cherche alors le côté restant
    const known = { hyp: ['adj', 'opp'], leg: ['adj', 'hyp'], adj: ['hyp'], hypc: ['adj'], ang: ['adj', 'hyp'] }[k], find = { hyp: 'hyp', leg: 'opp', adj: 'adj', hypc: 'hyp', ang: '' }[k], val = { adj, opp, hyp };
    const len = this._len(T, ...['adj', 'hyp', 'opp'].map(s => (known.includes(s) ? cm(val[s]) : s === find ? '?' : undefined))), t = { ...T.t, len }; if (pyth) delete t.mark; else t.mt = k === 'ang' ? '?' : `${x}°`;
    const data = [...known.map(s => `${S[s]} = ${val[s]} cm`), ...(k === 'adj' || k === 'hypc' ? [`angle ${T.X} = ${x}°`] : [])].join(' ; ');
    return { T, S, k, x, pyth, find: k === 'ang' ? `la mesure de l’angle ${T.X}` : S[find], fs: find, fig: this.spin(t), data, other };
  },
  _any5() { return this._case(this._p(['hyp', 'leg', 'hyp', 'leg', 'adj', 'hypc', 'ang'])); },
  _why5(c) {
    return c.pyth ? 'On connaît deux longueurs et on cherche la troisième : le théorème de Pythagore convient.'
      : c.k === 'ang' ? `On cherche un angle. On connaît son côté adjacent [${c.S.adj}] et l’hypoténuse [${c.S.hyp}] : le cosinus convient.`
        : `On connaît une seule longueur et l’angle ${c.T.X}. Le cosinus relie cet angle, [${c.S.adj}] et l’hypoténuse [${c.S.hyp}].`;
  },
  _tool(c, prompt) { const [P, C, ...rest] = this.TOOLS; return LitKit._q(prompt, c.pyth ? P : C, [c.pyth ? C : P, ...rest], this._why5(c)); },
  a5() { const c = this._any5(); return { ...this._tool(c, `On cherche ${c.find}. Quel outil utilises-tu ?`), figure: c.fig }; },
  c5() { const c = this._any5(); return this._tool(c, `${this._rect(c.T)}<br>${c.data}<br>On cherche ${c.find}. Quel outil utilises-tu ?${this.LEVEE}`); },
  // Égalité utile : les autres choix sont fausses, ou vraies mais avec deux inconnues
  b5() {
    const c = this._case(this._p(['hyp', 'leg', 'adj', 'hypc'])), { adj, opp, hyp } = c.S, X = c.T.X, F = c.S[c.fs], cos = `cos(${X}) = ${adj}/${hyp}`;
    const right = c.k === 'hyp' ? `${hyp}² = ${adj}² + ${opp}²` : c.k === 'leg' ? `${opp}² = ${hyp}² − ${adj}²` : cos;
    const bad = c.k === 'hyp' ? [`${hyp}² = ${adj}² − ${opp}²`, `${adj}² = ${hyp}² + ${opp}²`, cos] : c.k === 'leg' ? [`${opp}² = ${hyp}² + ${adj}²`, `${hyp}² = ${opp}² − ${adj}²`, cos]
      : [`cos(${X}) = ${hyp}/${adj}`, `cos(${X}) = ${opp}/${hyp}`, c.k === 'adj' ? `${adj}² = ${hyp}² − ${opp}²` : `${hyp}² = ${adj}² + ${opp}²`];
    const e = c.pyth ? `On connaît deux longueurs. On utilise le théorème de Pythagore pour calculer ${F}.` : `On connaît une seule longueur : avec Pythagore, il manque ${opp}. Le cosinus relie l’angle ${X}, ${adj} et ${hyp}.`;
    const q = LitKit._q(`Quelle égalité permet de calculer ${F} ?`, right, bad, e); q.figure = c.fig;
    q.subs = [this._step('Combien de longueurs connais-tu ?', c.pyth ? 'Deux' : 'Une seule', [c.pyth ? 'Une seule' : 'Deux', 'Trois'], c.pyth ? 'Il manque seulement la troisième longueur.' : `Tu connais aussi la mesure de l’angle ${X}.`),
      this._step('Quel outil utilises-tu ?', this.TOOLS[c.pyth ? 0 : 1], [this.TOOLS[c.pyth ? 1 : 0]], c.pyth ? 'Deux longueurs connues : c’est le théorème de Pythagore.' : 'Une longueur et un angle connus : c’est le cosinus.'),
      { ...this._step('', right, bad, e), t: `Conclus : quelle égalité permet de calculer ${F} ?` }];
    return q;
  },

  // ---------- co6 et co7 : calculer le côté adjacent, calculer l'hypoténuse ----------
  tenth(v) { return Math.round(v * 10) / 10; },
  // Longueur connue `len`, angle x : bon résultat r et trois erreurs. null si l'arrondi est ambigu, ou s'il change avec un cosinus arrondi au centième
  _solve(k, len, x) {
    const c = this.cosd(x), s = Math.sqrt(1 - c * c), op = d => (k === 'adj' ? len * d : len / d), v = op(c), r = this.tenth(v);
    if (Math.abs(v * 10 - Math.floor(v * 10) - 0.5) < 0.06 || Number.isInteger(r) || this.tenth(op(Math.round(c * 100) / 100)) !== r) return null;
    const bad = [k === 'adj' ? len / c : len * c, op(s), op(Math.round(c * 10) / 10)].map(w => this.tenth(w)); if (bad[2] === r) bad[2] = this.tenth(r + (r > v ? -0.1 : 0.1));
    return [r, len, ...bad].every((w, i, l) => l.every((z, j) => i === j || Math.abs(w - z) > 0.05)) ? { k, len, x, v, r, bad } : null;
  },
  _long(k, dec = Math.random() < 0.3) { for (;;) { const o = this._solve(k, dec ? this._i(41, 149) / 10 : this._i(5, 20), this._i(26, 68)); if (o && ![45, 60].includes(o.x) && o.r < 40 && !(dec && Number.isInteger(o.len))) return o; } },
  _calc(o, x = '°') { return `${this._v(o.len)} ${o.k === 'adj' ? '×' : '÷'} cos(${o.x}${x})`; },
  NOTE6: 'Côté adjacent cherché : multiplie par le cosinus.', NOTE7: 'Hypoténuse cherchée : divise par le cosinus.',
  _t67(o) { const c = this.cosd(o.x), hyp = o.k === 'adj' ? o.len : o.v, adj = o.k === 'adj' ? o.v : o.len; return this._tri({ adj, opp: hyp * Math.sqrt(1 - c * c) }); },
  _line(o, T) { return o.k === 'adj' ? `${T.adj} = ${T.hyp} × cos(${T.X})` : `${T.hyp} = ${T.adj} ÷ cos(${T.X})`; },
  _end67(o, F) { return `La calculatrice affiche ${this.show(o.v)}. ${F} mesure environ ${this._v(o.r)} cm.`; },
  _q67(o, T, prompt) {
    const F = o.k === 'adj' ? T.adj : T.hyp, q = this._num(prompt(F), this._v(o.r), o.bad.map(w => this._v(w)), `${this._line(o, T)}<br>${F} = ${this._calc(o)}<br>${this._end67(o, `[${F}]`)}`, o.k === 'adj' ? this.NOTE6 : this.NOTE7, 'cm');
    q.choices = q.choices.map(c => `${c}\u00a0cm`); q.write.show = `${this._v(o.r)}\u00a0cm`; q.calc = true; return q;
  },
  _fig67(o, T) { const L = `${this._v(o.len)}\u00a0cm`; return this.spin({ ...T.t, mt: `${o.x}°`, len: o.k === 'adj' ? this._len(T, '?', L) : this._len(T, L, '?') }); },
  _a67(k) { const o = this._long(k), T = this._t67(o); return { ...this._q67(o, T, F => `${this._rect(T)} Quelle est la longueur ${F}, arrondie au dixième ?`), figure: this._fig67(o, T) }; },
  _b67(k) {
    const o = this._long(k, false), T = this._t67(o), c = this._q2(T), q = this._q67(o, T, F => `${this._rect(T)} Quelle est la longueur ${F}, arrondie au dixième ?`), F = k === 'adj' ? T.adj : T.hyp, inv = { ...o, k: k === 'adj' ? 'hypc' : 'adj' };
    q.figure = this._fig67(o, T);
    q.subs = [this._step(`Quel quotient est égal à cos(${T.X}) ?`, c.ok, c.bad, `Le côté adjacent est [${T.adj}], l’hypoténuse est [${T.hyp}].`),
      this._step(`Quel calcul donne ${F} ?`, this._calc(o), [this._calc(inv), `cos(${o.x}°) ÷ ${o.len}`], k === 'adj' ? 'On cherche le côté adjacent : on multiplie l’hypoténuse par le cosinus.' : 'On cherche l’hypoténuse : on divise le côté adjacent par le cosinus.'),
      { t: `Conclus : combien mesure [${F}] ?`, choices: q.choices, right: q.answerIndex, e: this._end67(o, `[${F}]`), write: { ...q.write, note: 'Refais le calcul en mode degré, puis arrondis au dixième.' } }];
    return q;
  },
  _c67(k) { const o = this._long(k), T = this._t67(o), known = k === 'adj' ? T.hyp : T.adj; return this._q67(o, T, F => `${this._rect(T)}<br>${known} = ${this._v(o.len)} cm ; angle ${T.X} = ${o.x}°<br>Quelle est la longueur ${F}, arrondie au dixième ?${this.LEVEE}`); },
  _d67(k) {
    const o = this._long(k, false), T = this._t67(o), known = k === 'adj' ? T.hyp : T.adj, F = k === 'adj' ? T.adj : T.hyp, inv = { ...o, k: k === 'adj' ? 'hypc' : 'adj' };
    return LitKit._q(`${this._rect(T)}<br>${known} = ${o.len} cm ; angle ${T.X} = ${o.x}°<br>Quel calcul donne ${F}, en cm ?`, this._calc(o), [this._calc(inv), `cos(${o.x}°) ÷ ${o.len}`, `${o.len} − cos(${o.x}°)`], `cos(${T.X}) = ${T.adj}/${T.hyp}<br>On cherche ${k === 'adj' ? 'le côté adjacent : on multiplie' : 'l’hypoténuse : on divise'}.<br>${this._line(o, T)}`);
  },
  a6() { return this._a67('adj'); }, b6() { return this._b67('adj'); }, c6() { return this._c67('adj'); }, d6() { return this._d67('adj'); },
  a7() { return this._a67('hypc'); }, b7() { return this._b67('hypc'); }, c7() { return this._c67('hypc'); }, d7() { return this._d67('hypc'); },

  // ---------- co8 : problèmes ----------
  // adj : [longueurs, angles] de l'hypoténuse ; hypc : du côté adjacent ; ang : [hypoténuse, côté adjacent] ; pyth : [longueur 1, longueur 2, réponse exacte]
  STORIES: [
    { k: 'adj', l: [25, 60, 1], a: [40, 65], t: (h, a) => `Un cerf-volant est attaché au sol par un fil tendu de ${h} m. Le fil fait un angle de ${a}° avec le sol horizontal. Un point du sol est juste sous le cerf-volant. À quelle distance de l’attache est-il ?`, e: 'Le fil est l’hypoténuse. La distance au sol est le côté adjacent.' },
    { k: 'adj', l: [8, 20, 1], a: [50, 68], t: (h, a) => `Un câble tendu de ${h} m relie le sommet d’un mât vertical au sol horizontal. Il fait un angle de ${a}° avec le sol. À quelle distance du pied du mât est-il attaché ?`, e: 'Le câble est l’hypoténuse. La distance au sol est le côté adjacent.' },
    { k: 'adj', up: true, wall: true, l: [30, 75, 10], a: [15, 25], t: (h, a) => `Une échelle de ${h} m est appuyée contre un mur vertical. Elle fait un angle de ${a}° avec le mur. À quelle hauteur arrive-t-elle, si le sol est horizontal ?`, e: 'L’échelle est l’hypoténuse. L’angle est contre le mur : la hauteur est le côté adjacent.' },
    { k: 'hypc', l: [20, 45, 10], a: [30, 42], t: (d, a) => `La glissière droite d’un toboggan fait un angle de ${a}° avec le sol horizontal. Entre ses deux bouts, on avance de ${d} m à l’horizontale. Quelle est la longueur de la glissière ?`, e: 'La glissière est l’hypoténuse. La distance horizontale est le côté adjacent.' },
    { k: 'hypc', l: [35, 65, 10], a: [28, 44], t: (d, a) => `La pente droite d’un toit fait un angle de ${a}° avec l’horizontale. Entre le bas et le haut de la pente, on avance de ${d} m à l’horizontale. Quelle est la longueur de la pente ?`, e: 'La pente est l’hypoténuse. La distance horizontale est le côté adjacent.' },
    { k: 'hypc', up: true, l: [4, 12, 1], a: [25, 44], t: (d, a) => `Un poteau vertical de ${d} m est tenu par un câble tendu, qui va de son sommet au sol horizontal. Le câble fait un angle de ${a}° avec le poteau. Quelle est la longueur du câble ?`, e: 'Le câble est l’hypoténuse. L’angle est contre le poteau : le poteau est le côté adjacent.' },
    { k: 'ang', wall: true, l: [[3, 1.1], [4, 1.5], [4.5, 1.7], [5, 1.8], [6, 1.9], [7, 2.2], [3.5, 1.3]], t: (h, d) => `Une échelle de ${h} m est appuyée contre un mur vertical. Son pied est à ${d} m du mur, sur un sol horizontal. Quel angle fait-elle avec le sol ?`, e: 'L’échelle est l’hypoténuse. La distance au mur est le côté adjacent.' },
    { k: 'ang', l: [[12, 10.4], [14, 12], [15, 13.1], [18, 15.4], [20, 17.1], [16, 14]], t: (h, d) => `Un escalier mécanique en ligne droite mesure ${h} m. Entre ses deux bouts, on avance de ${d} m à l’horizontale. Quel angle fait-il avec l’horizontale ?`, e: 'L’escalier est l’hypoténuse. La distance horizontale est le côté adjacent.' },
    { k: 'pyth', up: true, wall: true, l: [[3.7, 1.2, 3.5], [6.5, 2.5, 6], [2.6, 1, 2.4]], t: (h, d) => `Une échelle de ${h} m est appuyée contre un mur vertical. Son pied est à ${d} m du mur, sur un sol horizontal. À quelle hauteur arrive-t-elle ?`, e: 'On connaît deux longueurs. L’échelle est l’hypoténuse, donc on soustrait les carrés.' },
    { k: 'pythc', up: true, l: [[6, 2.5, 6.5], [7.5, 4, 8.5], [4.8, 2, 5.2], [3.5, 1.2, 3.7]], t: (h, d) => `Un câble tendu relie le sommet d’un mât vertical de ${h} m au sol horizontal, à ${d} m du pied du mât. Quelle est la longueur du câble ?`, e: 'On connaît deux longueurs. Le câble est l’hypoténuse, donc on additionne les carrés.' }
  ],
  // Un problème tiré au sort : { s, k, t énoncé, op calcul, v affichage, r réponse, u unité, bad, tri dessin }
  _story(ks) {
    const s = this._p(this.STORIES.filter(x => ks.includes(x.k))), V = v => this._v(v), M = v => `${V(v)}\u00a0m`;
    // Figure droite, comme la scène : le côté adjacent est vertical (s.up) ou horizontal ; mur et sol épais pour une échelle
    const up = t => { const vert = (T0.m === 'P') === !!s.up, left = this._p([0, 1]); return this.fig({ ...t, ...(vert ? { r: 270, s: left ? -1 : 1 } : { r: left ? 180 : 0, s: left ? 1 : -1 }), ...(s.wall ? { wall: true } : {}) }); }; let T0;
    if (s.k === 'adj' || s.k === 'hypc') { let o; do o = this._solve(s.k, this._i(s.l[0], s.l[1]) / s.l[2], this._i(s.a[0], s.a[1])); while (!o || o.x === 45 || o.x === 60);
      const T = T0 = this._t67(o); return { s, k: s.k, x: o.x, len: o.len, t: s.t(V(o.len), o.x), op: this._calc(o), inv: this._calc({ ...o, k: s.k === 'adj' ? 'hypc' : 'adj' }), v: o.v, r: o.r, u: 'm', bad: o.bad, fig: up({ ...T.t, mt: `${o.x}°`, len: s.k === 'adj' ? this._len(T, '?', M(o.len)) : this._len(T, M(o.len), '?') }) }; }
    const l = this._p(s.l), [a, b] = l, sq = v => `${V(v)}²`;
    if (s.k === 'ang') { const v = this.acosd(b / a), r = Math.round(v), T = T0 = this._tri({ adj: b, opp: Math.sqrt(a * a - b * b) }); return { s, k: 'ang', t: s.t(V(a), V(b)), op: `cos⁻¹(${V(b)} ÷ ${V(a)})`, inv: `cos(${V(b)} ÷ ${V(a)})`, v, r, u: '°', bad: [90 - r, 1, r + (r > v ? -1 : 1)], fig: up({ ...T.t, mt: '?', len: this._len(T, M(b), M(a)) }) }; }
    const add = s.k === 'pythc', r = l[2], legs = add ? [a, b] : [r, b], T = T0 = this._tri({ adj: legs[0], opp: legs[1] }), t = { ...T.t, len: this._len(T, add ? M(a) : '?', add ? '?' : M(a), M(b)) }; delete t.mark;
    return { s, k: s.k, t: s.t(V(a), V(b)), op: `√(${sq(a)} ${add ? '+' : '−'} ${sq(b)})`, inv: `√(${sq(a)} ${add ? '−' : '+'} ${sq(b)})`, v: r, r, u: 'm', bad: [Math.sqrt(add ? a * a - b * b : a * a + b * b), add ? a + b : a - b, add ? r + 0.3 : r - 0.3].map(w => this.tenth(w)), fig: up(t) };
  },
  ALL8: ['adj', 'hypc', 'ang', 'pyth', 'pythc'],
  _p8(o) {
    const u = o.u === '°' ? '°' : '\u00a0m', pyth = /pyth/.test(o.k), R = this._v(o.r), first = o.k === 'ang' ? 'cos⁻¹' : 'cos';
    const q = this._num(`${o.t}<br>${o.u === '°' ? 'Arrondis au degré.' : 'Arrondis au dixième si besoin.'}`, R, o.bad.map(w => this._v(w)), `${o.s.e}<br>${o.op}<br>La calculatrice affiche ${this.show(o.v)}. ${pyth ? 'La réponse est' : 'La réponse est environ'} ${R}${u}.`,
      { adj: 'Repère l’hypoténuse et le côté adjacent à l’angle : ici, on multiplie.', hypc: 'Repère l’hypoténuse et le côté adjacent à l’angle : ici, on divise.', ang: 'Divise le côté adjacent par l’hypoténuse, puis utilise la touche cos⁻¹.', pyth: 'Deux longueurs sont connues : utilise le théorème de Pythagore.', pythc: 'Deux longueurs sont connues : utilise le théorème de Pythagore.' }[o.k], o.u);
    q.choices = q.choices.map(c => c + u); q.write.show = R + u; q.calc = true; return q;
  },
  a8() { return this._p8(this._story(this.ALL8)); },
  b8() {
    const o = this._story(this.ALL8), q = this._p8(o), pyth = /pyth/.test(o.k); q.figure = o.fig;
    q.subs = [this._step('Quel outil utilises-tu ?', this.TOOLS[pyth ? 0 : 1], [this.TOOLS[pyth ? 1 : 0], this.TOOLS[2]], pyth ? 'On connaît deux longueurs et on cherche la troisième.' : o.k === 'ang' ? 'On cherche un angle, avec le côté adjacent et l’hypoténuse.' : 'On connaît une longueur et un angle.'),
      this._step('Quel calcul donne la réponse ?', o.op, [o.inv, o.k === 'ang' ? o.op.replace(/\((.*) ÷ (.*)\)/, '($2 ÷ $1)') : pyth ? o.op.replace(/²/g, '') : `cos(${o.x}°) ÷ ${this._v(o.len)}`], o.s.e),
      { t: o.u === '°' ? 'Conclus : arrondis au degré.' : 'Conclus : arrondis au dixième si besoin.', choices: q.choices, right: q.answerIndex, e: q.explain.split('<br>').pop(), write: q.write }];
    return q;
  },
  // Attendu de 4e : un angle entre 65° et 75° entre l'échelle et le sol
  SAFE: [[3, 1.1], [4, 1.4], [5, 1.7], [6, 2.1], [7, 2.2], [4, 2.2], [5, 2.6], [6, 3.4], [3, 1.5], [6, 0.8], [5, 0.6], [4, 0.5]],
  c8() {
    const [h, d] = this._p(this.SAFE), r = Math.round(this.acosd(d / h)), ok = r >= 65 && r <= 75, V = v => this._v(v);
    const q = LitKit._q(`Pour la sécurité, une échelle doit faire avec le sol un angle compris entre 65° et 75°. Sur un sol horizontal, une échelle de ${V(h)} m a son pied à ${V(d)} m d’un mur vertical. Est-elle bien placée ?`, `${ok ? 'Oui' : 'Non'}, environ ${r}°`,
      [ok ? `Non, environ ${90 - r}°` : `Oui, environ ${r < 65 ? r + 8 : r - 8}°`, ok ? `Oui, environ ${r > 70 ? r - 3 : r + 3}°` : `Non, environ ${90 - r}°`, 'Non, environ 1°'], `L’échelle est l’hypoténuse. La distance au mur est le côté adjacent.<br>La calculatrice affiche ${this.show(this.acosd(d / h))} pour cos⁻¹(${V(d)} ÷ ${V(h)}). L’angle mesure environ ${r}°.`);
    q.calc = true; return q;
  }
});
for (const kind of ['a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'trigonometrie', make() { return TrigKit.question(kind); } });
