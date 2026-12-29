/* ===== 2 · DATA/GÉNÉRATEUR « TRIGONOMÉTRIE », fin (3e : co9 à co12, cosinus, sinus et tangente). Complète TrigKit (2-trig.js, 2-trig2.js). Aucun DOM. Contenu : docs/contenu/trigonometrie_lot3.md
   Longueur cherchée au numérateur du quotient : produit ; au dénominateur : quotient. Calcul en une ligne, jamais d'équation. `calc: 'sct'` = calculatrice avec sin et tan. ===== */
Object.assign(TrigKit, {
  // Quotient de chaque relation : [numérateur, dénominateur]
  REL: { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] },
  NAME: { cos: 'Le cosinus', sin: 'Le sinus', tan: 'La tangente' }, WITH: { cos: 'le cosinus', sin: 'le sinus', tan: 'la tangente' },
  SIDE: { adj: 'le côté adjacent', opp: 'le côté opposé', hyp: 'l’hypoténuse' },
  fx(f, x) { const r = x * Math.PI / 180; return f === 'cos' ? Math.cos(r) : f === 'sin' ? Math.sin(r) : Math.tan(r); },
  inv(f, v) { return (f === 'cos' ? Math.acos(v) : f === 'sin' ? Math.asin(v) : Math.atan(v)) * 180 / Math.PI; },
  _quo(T, f) { const [n, d] = this.REL[f]; return `${T[n]}/${T[d]}`; },
  _is(T, s) { return `[${T[s]}] est ${this.SIDE[s]}`; },
  _why9(T, f) { const [n, d] = this.REL[f]; return `Pour l’angle ${T.X}, ${this._is(T, n)} et ${this._is(T, d)}.`; },

  // Version courte pour les corrections : « Opposé [ST], adjacent [RS] : tangente. »
  _abr(T, f) { const N = { adj: 'adjacent', opp: 'opposé', hyp: 'hypoténuse' }, [n, d] = this.REL[f]; return `${N[n][0].toUpperCase() + N[n].slice(1)} [${T[n]}], ${N[d]} [${T[d]}] : ${this.NAME[f].split(' ')[1]}.`; },

  // ---------- co9 : côté opposé, sinus, tangente ----------
  _bad9(T, f) { const [n, d] = this.REL[f]; return [`${T[d]}/${T[n]}`, ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => this._quo(T, g))]; },
  a9() {
    const T = this._tri(), f = this._p(['sin', 'tan', 'sin', 'tan', 'cos']), ok = this._quo(T, f);
    return { ...LitKit._q(`Quel quotient est égal à ${f}(${T.X}) ?`, ok, this._bad9(T, f), `${this._why9(T, f)}<br>${f}(${T.X}) = ${ok}`), figure: this.fig(T.t) };
  },
  b9() {
    const l = this._triple(), T = this._tri(l), f = this._p(['sin', 'tan']), [n, d] = this.REL[f], cm = v => `${v}\u00a0cm`, r = `${l[n]}/${l[d]}`, all = { adj: `[${T.adj}]`, opp: `[${T.opp}]`, hyp: `[${T.hyp}]` };
    const q = LitKit._q(`${this._rect(T)} Combien vaut ${f}(${T.X}) ? Donne une fraction.`, r, [`${l[d]}/${l[n]}`, ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => `${l[this.REL[g][0]]}/${l[this.REL[g][1]]}`)], `${f}(${T.X}) = ${this._quo(T, f)}<br>${f}(${T.X}) = ${r}`);
    q.figure = this.spin({ ...T.t, len: this._len(T, cm(l.adj), cm(l.hyp), cm(l.opp)) }); q.answer = { t: 'frac', n: l[n], d: l[d] };
    q.subs = [this._step(`Quel est le côté opposé à l’angle ${T.X} ?`, all.opp, [all.adj, all.hyp], `${all.opp} est en face de l’angle ${T.X} : il ne le touche pas.`),
      this._step(`Quel quotient est égal à ${f}(${T.X}) ?`, this._quo(T, f), this._bad9(T, f), f === 'sin' ? 'On divise le côté opposé par l’hypoténuse.' : 'On divise le côté opposé par le côté adjacent.'),
      { t: 'Conclus : écris la fraction avec les longueurs.', answer: q.answer, e: `${f}(${T.X}) = ${r}` }];
    return q;
  },
  c9() {
    const T = this._tri();
    return LitKit._q(`${this._rect(T)} Quel est le côté opposé à l’angle ${T.X} ?${this.LEVEE}`, `[${T.opp}]`, [`[${T.adj}]`, `[${T.hyp}]`, `Le point ${T.R}`], `Le côté opposé à l’angle ${T.X} est en face de cet angle : [${T.opp}].`);
  },
  d9() {
    const T = this._tri(), f = this._p(['cos', 'sin', 'tan']), Y = f === 'tan' ? `cos(${T.Y})` : `tan(${T.Y})`;
    return LitKit._q(`${this._rect(T)} À quoi est égal le quotient ${this._quo(T, f)} ?${this.LEVEE}`, `${f}(${T.X})`, [...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => `${g}(${T.X})`), Y], this._why9(T, f));
  },

  // ---------- co10 : calculer une longueur ----------
  // o = { f relation, op '×' ou '÷', len longueur connue, x angle, v affichage, r arrondi au dixième, bad }
  _solve3(f, op, len, x) {
    const go = (g, o) => (o === '×' ? len * this.fx(g, x) : len / this.fx(g, x)), v = go(f, op), r = this.tenth(v), c = Math.round(this.fx(f, x) * 100) / 100;
    if (Math.abs(v * 10 - Math.floor(v * 10) - 0.5) < 0.06 || Number.isInteger(r) || this.tenth(op === '×' ? len * c : len / c) !== r) return null;
    const bad = [go(f, op === '×' ? '÷' : '×'), ...['cos', 'sin', 'tan'].filter(g => g !== f).map(g => go(g, op))].map(w => this.tenth(w));
    return [r, len, ...bad].every((w, i, l) => w < 100 && l.every((z, j) => i === j || Math.abs(w - z) > 0.05)) ? { f, op, len, x, v, r, bad } : null;
  },
  _long3(f, op) { for (;;) { const o = this._solve3(f || this._p(['sin', 'tan', 'sin', 'tan', 'cos']), op || this._p(['×', '÷']), Math.random() < 0.3 ? this._i(41, 149) / 10 : this._i(4, 20), this._i(24, 68)); if (o && ![30, 45, 60].includes(o.x)) return o; } },
  _calc3(o, op = o.op, f = o.f) { return `${this._v(o.len)} ${op} ${f}(${o.x}°)`; },
  // Triangle à l'échelle ; T.known et T.find = côté connu et côté cherché
  _t10(o) {
    const [n, d] = this.REL[o.f], known = o.op === '×' ? d : n, find = o.op === '×' ? n : d, x = o.x, u = { adj: this.fx('cos', x), opp: this.fx('sin', x), hyp: 1 }, T = this._tri({ adj: 10 * u.adj, opp: 10 * u.opp });
    return Object.assign(T, { known, find });
  },
  _fig10(o, T, unit = 'cm') { const s = { [T.known]: `${this._v(o.len)}\u00a0${unit}`, [T.find]: '?' }; return this.spin({ ...T.t, mt: `${o.x}°`, len: this._len(T, s.adj, s.hyp, s.opp) }); },
  _line10(o, T) { return `${T[T.find]} = ${T[T.known]} ${o.op} ${o.f}(${T.X})`; },
  _end10(o, T) { return `La calculatrice affiche ${this.show(o.v)}. [${T[T.find]}] mesure environ ${this._v(o.r)} cm.`; },
  _note10(o) { return `Utilise ${this.WITH[o.f]} : ${o.op === '×' ? 'multiplie' : 'divise'}.`; },
  _q10(o, T, prompt) {
    const q = this._num(prompt, this._v(o.r), o.bad.map(w => this._v(w)), `${this._abr(T, o.f)}<br>${T[T.find]} = ${this._calc3(o)}<br>${this._end10(o, T)}`, this._note10(o), 'cm');
    q.choices = q.choices.map(c => `${c}\u00a0cm`); q.write.show = `${this._v(o.r)}\u00a0cm`; q.calc = 'sct'; return q;
  },
  _ask10(T) { return `Quelle est la longueur ${T[T.find]}, arrondie au dixième ?`; },
  a10() { const o = this._long3(), T = this._t10(o); return { ...this._q10(o, T, `${this._rect(T)} ${this._ask10(T)}`), figure: this._fig10(o, T) }; },
  b10() {
    const o = this._long3(this._p(['sin', 'tan', 'cos'])), T = this._t10(o), q = this._q10(o, T, `${this._rect(T)} ${this._ask10(T)}`), other = o.op === '×' ? '÷' : '×', g = this._p(['cos', 'sin', 'tan'].filter(k => k !== o.f));
    q.figure = this._fig10(o, T);
    q.subs = [this._step('Quelle relation utilises-tu ?', this.NAME[o.f], ['cos', 'sin', 'tan'].filter(k => k !== o.f).map(k => this.NAME[k]), this._why9(T, o.f)),
      this._step(`Quel calcul donne ${T[T.find]} ?`, this._calc3(o), [this._calc3(o, other), this._calc3(o, o.op, g)], `${o.f}(${T.X}) = ${this._quo(T, o.f)}. On cherche le ${o.op === '×' ? 'numérateur : on multiplie' : 'dénominateur : on divise'}.`),
      { t: `Conclus : combien mesure [${T[T.find]}] ?`, choices: q.choices, right: q.answerIndex, e: this._end10(o, T), write: { ...q.write, note: 'Refais le calcul en mode degré, puis arrondis au dixième.' } }];
    return q;
  },
  _data10(o, T) { return `${this._rect(T)}<br>${T[T.known]} = ${this._v(o.len)} cm ; angle ${T.X} = ${o.x}°<br>`; },
  c10() { const o = this._long3(), T = this._t10(o); return this._q10(o, T, `${this._data10(o, T)}${this._ask10(T)}${this.LEVEE}`); },
  d10() {
    const o = this._long3(), T = this._t10(o), other = o.op === '×' ? '÷' : '×', g = this._p(['cos', 'sin', 'tan'].filter(k => k !== o.f));
    return LitKit._q(`${this._data10(o, T)}Quel calcul donne ${T[T.find]}, en cm ?`, this._calc3(o), [this._calc3(o, other), this._calc3(o, o.op, g), this._calc3(o, other, g)], `${this._why9(T, o.f)}<br>${o.f}(${T.X}) = ${this._quo(T, o.f)}<br>${this._line10(o, T)}`);
  },

  // ---------- co11 : calculer un angle ----------
  // o = { f, n numérateur, d dénominateur, x quotient, v affichage, r arrondi au degré, bad } ; même réponse si le quotient est arrondi au centième
  _ang3(f) {
    for (;;) {
      const g = f || this._p(['sin', 'tan', 'sin', 'tan', 'cos']), n = this._i(3, 19), d = this._i(4, 20), x = n / d; if (g === 'tan' ? x < 0.4 || x > 2.4 || n === d : x < 0.36 || x > 0.92 || x === 0.5) continue;
      const v = this.inv(g, x), r = Math.round(v); if (Math.abs(v - Math.floor(v) - 0.5) < 0.06 || r === 45 || Math.abs(100 * x - Math.floor(100 * x) - 0.5) < 1e-6 || Math.round(this.inv(g, Math.round(x * 100) / 100)) !== r) continue;
      const bad = [90 - r, Math.round(this.fx(g, x)), r + (v > r ? 1 : -1)]; if (new Set([r, ...bad]).size === 4) return { f: g, n, d, x, v, r, bad };
    }
  },
  _t11(o) { const [n, d] = this.REL[o.f], l = { [n]: o.n, [d]: o.d }; if (!l.hyp) l.hyp = Math.hypot(l.adj, l.opp); if (!l.adj) l.adj = Math.sqrt(l.hyp ** 2 - l.opp ** 2); if (!l.opp) l.opp = Math.sqrt(l.hyp ** 2 - l.adj ** 2); return Object.assign(this._tri(l), { n, d }); },
  _key11(o) { return `${o.f}⁻¹(${this._v(o.n)} ÷ ${this._v(o.d)})`; },
  _end11(o, T) { return `Je tape ${this._key11(o)}.<br>Je lis ${this.show(o.v)}.<br>L’angle ${T.X} mesure environ ${o.r}°.`; },
  _q11(o, T, prompt) { const q = this._num(prompt, o.r + '°', o.bad.map(b => b + '°'), `${this._abr(T, o.f)}<br>${o.f}(${T.X}) = ${o.n}/${o.d}<br>${this._end11(o, T)}`, `Utilise ${this.WITH[o.f]}, puis la touche ${o.f}⁻¹.`, '°'); q.calc = 'sct'; return q; },
  _fig11(o, T) { const s = { [T.n]: `${o.n}\u00a0cm`, [T.d]: `${o.d}\u00a0cm` }; return this.spin({ ...T.t, mt: '?', len: this._len(T, s.adj, s.hyp, s.opp) }); },
  _ask11(T) { return `Combien mesure l’angle ${T.X}, arrondi au degré ?`; },
  a11() { const o = this._ang3(), T = this._t11(o); return { ...this._q11(o, T, `${this._rect(T)} ${this._ask11(T)}`), figure: this._fig11(o, T) }; },
  b11() {
    const o = this._ang3(this._p(['cos', 'sin', 'tan'])), T = this._t11(o), q = this._q11(o, T, `${this._rect(T)} ${this._ask11(T)}`); q.figure = this._fig11(o, T);
    q.subs = [this._step('Quelle relation utilises-tu ?', this.NAME[o.f], ['cos', 'sin', 'tan'].filter(k => k !== o.f).map(k => this.NAME[k]), this._why9(T, o.f)),
      this._step(`Que tapes-tu pour trouver l’angle ${T.X} ?`, this._key11(o), [`${o.f}(${o.n} ÷ ${o.d})`, `${o.f}⁻¹(${o.d} ÷ ${o.n})`], `${o.f}(${T.X}) = ${this._quo(T, o.f)} = ${o.n}/${o.d}`),
      { t: `Conclus : combien mesure l’angle ${T.X} ?`, choices: q.choices, right: q.answerIndex, e: this._end11(o, T), write: { ...q.write, note: `Utilise la touche ${o.f}⁻¹, puis arrondis au degré.` } }];
    return q;
  },
  _data11(o, T) { return `${this._rect(T)}<br>${T[T.n]} = ${o.n} cm ; ${T[T.d]} = ${o.d} cm<br>`; },
  c11() { const o = this._ang3(), T = this._t11(o); return this._q11(o, T, `${this._data11(o, T)}${this._ask11(T)}${this.LEVEE}`); },
  d11() {
    let o, g; do { o = this._ang3(); g = this._p(['cos', 'sin', 'tan'].filter(k => k !== o.f)); } while (Math.abs(this.inv(g, o.x) - o.v) < 1.5);   // une autre touche ne donne jamais le même angle
    const T = this._t11(o), k = this._key11(o);
    return LitKit._q(`${this._data11(o, T)}Que faut-il taper pour trouver l’angle ${T.X} ?`, k, [k.replace('⁻¹', ''), `${o.f}⁻¹(${o.d} ÷ ${o.n})`, k.replace(o.f, g)], `${this._why9(T, o.f)}<br>On connaît le quotient et on cherche l’angle : on utilise la touche ${o.f}⁻¹.`);
  },

  // ---------- co12 : problèmes ----------
  // f relation, op ; l = [min, max, diviseur] de la longueur, a = [min, max] de l'angle ; eye : hauteur des yeux à ajouter ; ang : couples [numérateur, dénominateur] ; pyth : [côté, côté, diagonale]
  STORIES3: [
    { f: 'tan', op: '×', l: [9, 30, 1], a: [28, 58], eye: [1.5, 1.6, 1.7], t: (d, a, y) => `Léna est à ${d} m d’un arbre vertical, sur un sol horizontal. Ses yeux sont à ${y} m du sol. Elle voit le sommet en levant les yeux de ${a}° au-dessus de l’horizontale. Quelle est la hauteur de l’arbre ?`, e: 'La distance à l’arbre est le côté adjacent. Le côté opposé part de la hauteur des yeux : on ajoute cette hauteur.' },
    { f: 'sin', op: '×', l: [150, 480, 1], a: [14, 28], t: (d, a) => `Un téléski droit mesure ${d} m. Il fait un angle de ${a}° avec l’horizontale. De quelle hauteur monte-t-il ?`, e: 'Le téléski est l’hypoténuse. La hauteur est le côté opposé.' },
    { f: 'sin', op: '÷', l: [8, 24, 10], a: [16, 28], t: (d, a) => `Une rampe droite part du sol horizontal et arrive à une plateforme haute de ${d} m. Elle fait un angle de ${a}° avec le sol. Quelle est la longueur de la rampe ?`, e: 'La hauteur est le côté opposé. La rampe est l’hypoténuse.' },
    { f: 'tan', op: '÷', l: [4, 15, 1], a: [28, 62], t: (d, a) => `Un mât vertical de ${d} m est planté dans un sol horizontal. Les rayons du soleil font un angle de ${a}° avec le sol. Quelle est la longueur de l’ombre du mât ?`, e: 'Le mât est le côté opposé. L’ombre est le côté adjacent.' },
    { f: 'tan', ang: [[12, 100], [15, 100], [18, 100], [20, 100], [22, 100], [24, 100]], t: (n, d) => `Une route droite monte de ${n} m quand on avance de ${d} m à l’horizontale. Quel angle fait-elle avec l’horizontale ?`, e: 'La montée est le côté opposé. La distance horizontale est le côté adjacent.' },
    { f: 'sin', ang: [[1.2, 3], [1.5, 4], [2, 5], [1.4, 3.5], [2.2, 6], [1.8, 5]], t: (n, d) => `Un toboggan droit mesure ${d} m. Son départ est à ${n} m au-dessus du sol horizontal, et il descend jusqu’au sol. Quel angle fait-il avec le sol ?`, e: 'Le toboggan est l’hypoténuse. La hauteur est le côté opposé.' },
    { f: 'pyth', pyth: [[35, 12, 37], [40, 9, 41], [45, 28, 53], [56, 33, 65], [60, 11, 61], [63, 16, 65], [55, 48, 73]], t: (a, b) => `Un terrain rectangulaire mesure ${a} m sur ${b} m. On le traverse en ligne droite, d’un coin au coin opposé. Quelle distance parcourt-on ?`, e: 'On connaît les deux côtés de l’angle droit. La diagonale est l’hypoténuse : on additionne les carrés.' }
  ],
  // Énoncé tiré au sort : { s, f, t, op calcul, inv même calcul avec l'autre opération, alt autre relation, v, r, u, bad, fig }
  _story3() {
    const s = this._p(this.STORIES3), V = v => this._v(v), M = v => `${V(v)}\u00a0m`;
    // Figure droite : le côté adjacent est horizontal, le côté opposé vertical
    const up = (T, x) => { const left = this._p([0, 1]), t = { ...T.t, ...x, ...(T.m === 'P' ? { r: left ? 180 : 0, s: left ? 1 : -1 } : { r: 270, s: left ? -1 : 1 }) }; return this.fig(t); };
    if (s.pyth) { const [a, b, r] = this._p(s.pyth), T = this._tri({ adj: a, opp: b }), f = up(T, { len: this._len(T, M(a), '?', M(b)) }); delete f.tri.mark; return { s, f: s.f, t: s.t(a, b), op: `√(${a}² + ${b}²)`, inv: `√(${a}² − ${b}²)`, alt: `√(${a} + ${b})`, v: r, r, u: 'm', bad: [this.tenth(Math.sqrt(a * a - b * b)), a + b, r - 1], fig: f }; }
    if (s.ang) { for (;;) { const [n, d] = this._p(s.ang), v = this.inv(s.f, n / d), r = Math.round(v), T = this._tri(s.f === 'tan' ? { adj: d, opp: n } : { adj: Math.sqrt(d * d - n * n), opp: n }), k = `${s.f}⁻¹(${V(n)} ÷ ${V(d)})`; if (Math.abs(v - Math.floor(v) - 0.5) < 0.03) continue;
      return { s, f: s.f, t: s.t(V(n), V(d)), op: k, inv: k.replace('⁻¹', ''), alt: k.replace(s.f, 'cos'), v, r, u: '°', bad: [90 - r, 0, r + (v > r ? 1 : -1)], fig: up(T, { mt: '?', len: s.f === 'tan' ? this._len(T, M(d), '', M(n)) : this._len(T, '', M(d), M(n)) }) }; } }
    for (;;) {
      const o = this._solveS(s), y = s.eye ? this._p(s.eye) : 0; if (!o) continue;
      const v = o.v + y, r = this.tenth(v), plus = y ? ` + ${V(y)}` : ''; if (Math.abs(v * 10 - Math.floor(v * 10) - 0.5) < 0.05) continue;
      const g = s.f === 'sin' ? 'cos' : 'sin', go = (f, op) => (op === '×' ? o.len * this.fx(f, o.x) : o.len / this.fx(f, o.x)), bad = (y ? [o.v, go(g, '×') + y, go('tan', '÷') + y] : [go(s.f, s.op === '×' ? '÷' : '×'), go(g, s.op), go('tan', s.op) === o.v ? go('cos', s.op) : go('tan', s.op)]).map(w => this.tenth(w));
      if ([r, ...bad].some((w, i, l) => l.some((z, j) => i !== j && Math.abs(w - z) < 0.05))) continue;
      const T = this._t10(o), c = this._calc3(o), L = { [T.known]: M(o.len), ...(y ? {} : { [T.find]: '?' }) };
      return { s, f: s.f, t: s.t(V(o.len), o.x, V(y)), op: c + plus, inv: y ? c : this._calc3(o, s.op === '×' ? '÷' : '×'), alt: this._calc3(o, s.op, g) + plus, v, r, u: 'm', bad, fig: up(T, { mt: `${o.x}°`, len: this._len(T, L.adj, L.hyp, L.opp) }) };
    }
  },
  _solveS(s) { const len = this._i(s.l[0], s.l[1]) / s.l[2], x = this._i(s.a[0], s.a[1]); return [30, 45, 60].includes(x) ? null : { f: s.f, op: s.op, len, x, v: s.op === '×' ? len * this.fx(s.f, x) : len / this.fx(s.f, x) }; },
  TOOL3: { cos: 'Le cosinus', sin: 'Le sinus', tan: 'La tangente', pyth: 'Le théorème de Pythagore' },
  _q12(o) {
    const u = o.u === '°' ? '°' : '\u00a0m', R = this._v(o.r), pyth = o.f === 'pyth';
    const q = this._num(`${o.t}<br>${o.u === '°' ? 'Arrondis au degré.' : 'Arrondis au dixième si besoin.'}`, R, o.bad.map(w => this._v(w)), `${o.s.e}<br>${o.op}<br>La calculatrice affiche ${this.show(o.v)}. ${pyth ? 'La réponse est' : 'La réponse est environ'} ${R}${u}.`,
      pyth ? 'Deux longueurs sont connues : utilise Pythagore.' : o.s.eye ? 'Utilise la tangente, puis ajoute la hauteur des yeux.' : `Fais une figure, puis utilise ${this.WITH[o.f]}.`, o.u);
    q.choices = q.choices.map(c => c + u); q.write.show = R + u; q.calc = 'sct'; return q;
  },
  a12() { return this._q12(this._story3()); },
  b12() {
    const o = this._story3(), q = this._q12(o); q.figure = o.fig;
    q.subs = [this._step('Quel outil utilises-tu ?', this.TOOL3[o.f], Object.keys(this.TOOL3).filter(k => k !== o.f).map(k => this.TOOL3[k]), o.s.e),
      this._step('Quel calcul donne la réponse ?', o.op, [o.inv, o.alt], o.s.eye ? 'On calcule le côté opposé, puis on ajoute la hauteur des yeux.' : o.u === '°' ? 'On connaît le quotient et on cherche l’angle.' : o.s.e),
      { t: o.u === '°' ? 'Conclus : arrondis au degré.' : 'Conclus : arrondis au dixième si besoin.', choices: q.choices, right: q.answerIndex, e: q.explain.split('<br>').pop(), write: q.write }];
    return q;
  },
  // Comme la question 7 de la première partie du brevet 2026 : angle nommé avec trois lettres, formule à choisir
  c12() {
    const o = this._long3(this._p(['cos', 'sin']), '×'), T = this._t10({ ...o }), n = `${T.R}${T.X}${T.Y}`, g = o.f === 'cos' ? 'sin' : 'cos', f = (k, op) => `${this._v(o.len)} ${op} ${k}(${o.x}°)`;
    const q = LitKit._q(`Le triangle ${T.name} est rectangle en ${T.R}. ${T.hyp} = ${this._v(o.len)} cm et l’angle ${n} mesure ${o.x}°. Quelle formule donne la longueur ${T[T.find]}, en cm ?${this.LEVEE}`, f(o.f, '×'), [f(g, '×'), f(o.f, '÷'), f(g, '÷')], `L’angle ${n} est l’angle de sommet ${T.X}. ${this._why9(T, o.f)}<br>${this._line10(o, T)}`);
    return q;
  }
});
for (const kind of ['a9', 'b9', 'c9', 'd9', 'a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'trigonometrie', make() { return TrigKit.question(kind); } });
