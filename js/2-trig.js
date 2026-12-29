/* ===== 2 · DATA/GÉNÉRATEUR « TRIGONOMÉTRIE » (4e : co1 à co4 et co13, le cosinus). Aucun DOM. Contenu : docs/contenu/trigonometrie_decoupage.md et trigonometrie_lot1.md
   Modèles : a… = exercice direct, b… = exercice en étapes, c… et d… = questions ajoutées aux séries. `q.calc` = la calculatrice de l'app est proposée.
   Rédaction : « je sais que, j'utilise, je conclus » ; le calcul s'écrit en une ligne, jamais d'équation. On écrit « l'angle B » et cos(B).
   Dessins (ceux de Pythagore, clé `tri`, voir 2-pyth.js), avec en plus : mark: 'P' ou 'Q' = angle aigu marqué, mt = texte de sa mesure ('35°' ou '?'),
   col: true = côté adjacent en bleu (trait plein) et hypoténuse en vert (tirets), good = côté juste dans le jeu. */
const TrigKit = {
  _p(a) { return LitKit._p(a); }, _i(a, b) { return LitKit._int(a, b); },
  // Nombre à la française, avec d décimales au plus (LitKit._v s'arrête à deux)
  _v(v, d = 2) { return String(Math.round(v * 10 ** d) / 10 ** d).replace('.', ',').replace('-', '−'); },
  cosd(x) { return Math.cos(x * Math.PI / 180); },
  acosd(x) { return Math.acos(x) * 180 / Math.PI; },
  _side(x, y) { return [x, y].sort().join(''); },
  fig(o) { return PythKit.triFig(o); },
  // Figure d'un exercice : le triangle est tourné tant que deux textes se touchent
  // De préférence, la mesure de l'angle est écrite dans le triangle (`out` = dehors)
  spin(o) {
    const f = this.fig(o); let ok = null;
    for (let i = 0; i < 90; i++) { const l = PythKit.labels(f.tri); if (!l.clash) { if (!l.out) return f; ok = ok || { ...f.tri }; } if (i > 45 && ok) break; f.tri.r = 15 * this._i(0, 23); f.tri.s = this._p([1, -1]); }
    if (ok) f.tri = ok; return f;
  },

  // Triangle rectangle au hasard, avec un angle aigu étudié. l = { adj, opp } pour un dessin à l'échelle.
  // → { name, R, X angle étudié, Y autre angle aigu, adj, opp, hyp (noms des côtés), t = dessin }
  _tri(l) {
    const { name, n, t } = PythKit._tri(), [R, P, Q] = n, m = this._p(['P', 'Q']), [X, Y] = m === 'P' ? [P, Q] : [Q, P];
    const s = l ? (m === 'P' ? { a: l.adj, b: l.opp } : { a: l.opp, b: l.adj }) : {};
    return { name, R, X, Y, m, adj: this._side(R, X), opp: this._side(R, Y), hyp: this._side(X, Y), t: { ...t, ...s, mark: m } };
  },
  _len(T, adj, hyp, opp) { const L = { PQ: hyp, [T.m === 'P' ? 'RP' : 'RQ']: adj, [T.m === 'P' ? 'RQ' : 'RP']: opp }; for (const k of Object.keys(L)) if (!L[k]) delete L[k]; return L; },
  _step(t, right, wrongs, e) { return PythKit._step(t, right, wrongs, e); },
  _rect(T) { return `Le triangle ${T.name} est rectangle en ${T.R}.`; },

  // ---------- co1 : le côté adjacent ----------
  _why1(T) { return `L’angle ${T.X} est formé par [${T.adj}] et [${T.hyp}]. L’hypoténuse est [${T.hyp}], donc le côté adjacent est [${T.adj}].`; },
  a1() {
    const T = this._tri();
    return { ...LitKit._q(`Quel est le côté adjacent à l’angle ${T.X} ?`, `[${T.adj}]`, [`[${T.hyp}]`, `[${T.opp}]`, `Le point ${T.R}`], this._why1(T)), figure: this.fig(T.t) };
  },
  b1() {
    const T = this._tri(), two = (x, y) => `[${x}] et [${y}]`;
    const q = LitKit._q(`Quel est le côté adjacent à l’angle ${T.X} ?`, `[${T.adj}]`, [`[${T.hyp}]`, `[${T.opp}]`, `Le point ${T.R}`], this._why1(T));
    q.figure = this.fig(T.t);
    q.subs = [this._step('Quelle est l’hypoténuse ?', `[${T.hyp}]`, [`[${T.adj}]`, `[${T.opp}]`], `L’angle droit est en ${T.R}. L’hypoténuse est le côté en face : [${T.hyp}].`),
      this._step(`Quels sont les deux côtés de l’angle ${T.X} ?`, two(T.adj, T.hyp), [two(T.opp, T.hyp), two(T.adj, T.opp)], `Ces deux côtés se touchent en ${T.X}.`),
      this._step('Conclus : lequel est le côté adjacent ?', `[${T.adj}]`, [`[${T.hyp}]`, `[${T.opp}]`], `C’est le côté de l’angle ${T.X} qui n’est pas l’hypoténuse.`)];
    return q;
  },
  c1() {
    const T = this._tri();
    return LitKit._q(`${this._rect(T)} Quel est le côté adjacent à l’angle ${T.X} ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, `[${T.adj}]`, [`[${T.hyp}]`, `[${T.opp}]`, `Le point ${T.R}`], this._why1(T));
  },
  d1() {
    const T = this._tri();
    return LitKit._q(`${this._rect(T)} De quel angle aigu [${T.adj}] est-il le côté adjacent ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, `L’angle ${T.X}`, [`L’angle ${T.Y}`, `L’angle ${T.R}`, `Les angles ${[T.X, T.Y].sort().join(' et ')}`],
      `[${T.adj}] touche l’angle ${T.X} et ce n’est pas l’hypoténuse. L’angle ${T.R} est droit : ce n’est pas un angle aigu.`);
  },

  // ---------- co2 : le cosinus, quotient de deux longueurs ----------
  _q2(T) { return { ok: `${T.adj}/${T.hyp}`, bad: [`${T.hyp}/${T.adj}`, `${T.opp}/${T.hyp}`, `${T.opp}/${T.adj}`] }; },
  a2() {
    const T = this._tri(), c = this._q2(T);
    return { ...LitKit._q(`Quel quotient est égal à cos(${T.X}) ?`, c.ok, c.bad, `Le côté adjacent à l’angle ${T.X} est [${T.adj}]. L’hypoténuse est [${T.hyp}].<br>cos(${T.X}) = ${c.ok}`), figure: this.fig(T.t) };
  },
  // Trois longueurs entières ; ni trop plat, ni toujours le même triangle
  _triple() { const [a, b, c] = PythKit._triple(); return { adj: a, opp: b, hyp: c }; },
  b2() {
    const l = this._triple(), T = this._tri(l), c = this._q2(T), n = v => `${v}\u00a0cm`, r = `${l.adj}/${l.hyp}`;
    const q = LitKit._q(`Le triangle ${T.name} est rectangle en ${T.R}. Combien vaut cos(${T.X}) ? Donne une fraction.`, r, [`${l.hyp}/${l.adj}`, `${l.opp}/${l.hyp}`, `${l.opp}/${l.adj}`], `cos(${T.X}) = ${c.ok}<br>cos(${T.X}) = ${r}`);
    q.figure = this.spin({ ...T.t, len: this._len(T, n(l.adj), n(l.hyp), n(l.opp)) }); q.answer = { t: 'frac', n: l.adj, d: l.hyp };
    q.subs = [this._step(`Quel est le côté adjacent à l’angle ${T.X} ?`, `[${T.adj}]`, [`[${T.hyp}]`, `[${T.opp}]`], `[${T.adj}] touche l’angle ${T.X} et ce n’est pas l’hypoténuse.`),
      this._step(`Quel quotient est égal à cos(${T.X}) ?`, c.ok, c.bad, 'On divise la longueur du côté adjacent par celle de l’hypoténuse.'),
      { t: 'Conclus : écris la fraction avec les longueurs.', answer: q.answer, e: `cos(${T.X}) = ${r}` }];
    return q;
  },
  c2() {
    const big = this._p([1.02, 1.08, 1.15, 1.2, 1.25, 1.4, 1.5, 1.6, 2, 2.5]), ok = LitKit._mix([0.05, 0.08, 0.12, 0.25, 0.3, 0.42, 0.5, 0.64, 0.75, 0.8, 0.91, 0.96, 0.99]).slice(0, 3);
    return { ...LitKit._q('Lequel de ces nombres ne peut pas être le cosinus d’un angle aigu ?', this._v(big), ok.map(v => this._v(v)), `Le cosinus d’un angle aigu est inférieur à 1, car l’hypoténuse est le côté le plus long. Ici, ${this._v(big)} est supérieur à 1.`), sig: `|${big}` };
  },
  d2() {
    const l = this._triple(), T = this._tri(l);
    return LitKit._q(`${this._rect(T)}<br>${T.adj} = ${l.adj} cm ; ${T.opp} = ${l.opp} cm ; ${T.hyp} = ${l.hyp} cm<br>Combien vaut cos(${T.X}) ?`, `${l.adj}/${l.hyp}`, [`${l.hyp}/${l.adj}`, `${l.opp}/${l.hyp}`, `${l.opp}/${l.adj}`],
      `Le côté adjacent à l’angle ${T.X} est [${T.adj}]. L’hypoténuse est [${T.hyp}].<br>cos(${T.X}) = ${T.adj}/${T.hyp} = ${l.adj}/${l.hyp}`);
  },

  // ---------- co3 : la touche cos, en mode degré ----------
  // Ce que montre la calculatrice : 10 chiffres significatifs (comme 5-engine-calc.js)
  show(v) { return String(Number(v.toPrecision(10))).replace('.', ',').replace('-', '−'); },
  // Un angle entier : { x, v cosinus, r arrondi au centième, near autre centième, k chiffre des millièmes, rad valeur lue en radians }. L'arrondi au centième ne se termine pas par 0.
  _cos() {
    for (;;) { const x = this._i(12, 84), v = this.cosd(x), r = Math.round(v * 100) / 100, cut = Math.floor(v * 100) / 100, k = Math.floor(v * 1000) % 10, rad = Math.round(Math.cos(x) * 100) / 100;
      if (x === 60 || Math.round(v * 100) % 10 === 0 || Math.abs(rad) === r || rad === 0) continue;
      const near = Math.round(100 * (r === cut ? cut + 0.01 : cut)) / 100, dix = Math.round(v * 10) / 10; if (near === dix || near === rad || rad === dix || near === 1) continue;   // quatre choix différents
      return { x, v, r, near, k, rad, dix }; }
  },
  _why3(o) { return `La calculatrice affiche ${this.show(o.v)}. Le chiffre des millièmes est ${o.k} : on arrondit au centième ${o.k > 4 ? 'supérieur' : 'inférieur'}.<br>cos(${o.x}°) ≈ ${this._v(o.r)}`; },
  // Nombre écrit au clavier ; les quatre choix sont gardés pour les séries
  _num(prompt, right, wrongs, explain, note, unit = '') { const q = LitKit._q(prompt, right, wrongs, explain); q.write = { mode: 'num', pos: true, target: right.replace('°', ''), show: right, unit, note }; return q; },
  a3() {
    const o = this._cos();
    return { ...this._num(`Combien vaut cos(${o.x}°), arrondi au centième ?`, this._v(o.r), [this._v(o.near), this._v(o.rad), this._v(o.dix)], this._why3(o), 'Vérifie la valeur de l’angle, puis garde deux chiffres après la virgule.'), calc: true };
  },
  b3() {
    const o = this._cos(), q = this._num(`Quel est l’arrondi au centième de cos(${o.x}°) ?`, this._v(o.r), [this._v(o.near), this._v(o.rad), this._v(o.dix)], this._why3(o), 'Regarde le chiffre des millièmes, puis garde deux chiffres après la virgule.');
    const d = String(o.k), ds = LitKit._mix([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== o.k)).slice(0, 3).map(String), m = this._num('', d, ds, '', 'Le chiffre des millièmes est le troisième après la virgule.');
    q.subs = [this._step('Quel mode faut-il choisir sur la calculatrice ?', 'Degré', ['Radian', 'Grade'], `L’angle mesure ${o.x} degrés. Pour tester : cos(60) doit afficher 0,5.`),
      { t: `Tape cos(${o.x}). Quel est le chiffre des millièmes ?`, choices: m.choices, right: m.answerIndex, e: `On lit ${this.show(o.v)} : le chiffre des millièmes est ${o.k}.`, write: m.write },
      { t: 'Conclus : arrondis au centième.', choices: q.choices, right: q.answerIndex, e: `Le chiffre des millièmes est ${o.k}.<br>cos(${o.x}°) ≈ ${this._v(o.r)}`, write: q.write }];
    q.calc = true; return q;
  },
  c3() {
    const o = this._cos(), c = `cos(${o.x}°)`;
    return LitKit._q(`La calculatrice affiche ${this.show(o.v)} pour ${c}. Quelle écriture est correcte ?`, `${c} ≈ ${this._v(o.r)}`, [`${c} = ${this._v(o.r)}`, `${c} ≈ ${this._v(o.near)}`, `${c} = ${this._v(o.near)}`], `Le chiffre des millièmes est ${o.k}, donc l’arrondi au centième est ${this._v(o.r)}. C’est une valeur approchée : on écrit le signe ≈.`);
  },

  // ---------- co4 : calculer un angle ----------
  // Côté adjacent et hypoténuse, au dixième si `dec` ; la réponse au degré ne change pas si l'élève arrondit d'abord le quotient au centième
  _angle(dec) {
    for (;;) { const k = dec ? 10 : 1, adj = this._i(3 * k, 15 * k) / k, hyp = this._i(5 * k, 20 * k) / k, x = adj / hyp;
      if (dec && Number.isInteger(adj) && Number.isInteger(hyp)) continue;
      if (x < 0.4 || x > 0.91 || x === 0.5) continue;
      const v = this.acosd(x), r = Math.round(v), f = Math.abs(v - Math.floor(v) - 0.5);
      if (Math.abs(100 * x - Math.floor(100 * x) - 0.5) < 1e-6) continue;   // quotient juste au milieu de deux centièmes
      if (f < 0.06 || r === 45 || Math.round(this.acosd(Math.round(x * 100) / 100)) !== r) continue;
      return { adj, hyp, opp: Math.sqrt(hyp * hyp - adj * adj), x, v, r }; }
  },
  _bad4(o) { return [90 - o.r, Math.round(100 * o.x), 1, o.r + (o.v > o.r ? 1 : -1)].map(v => v + '°'); },
  _end4(o, X) { return `La calculatrice affiche ${this.show(o.v)} pour cos⁻¹(${this._v(o.adj)} ÷ ${this._v(o.hyp)}). L’angle ${X} mesure environ ${o.r}°.`; },
  NOTE4: 'Divise par l’hypoténuse, puis utilise la touche cos⁻¹.',
  a4() {
    const o = this._angle(Math.random() < 0.3), T = this._tri(o), n = v => `${this._v(v)}\u00a0cm`;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.R}. Combien mesure l’angle ${T.X}, arrondi au degré ?`, o.r + '°', this._bad4(o), `cos(${T.X}) = ${T.adj}/${T.hyp} = ${this._v(o.adj)}/${this._v(o.hyp)}<br>${this._end4(o, T.X)}`, this.NOTE4, '°');
    q.figure = this.spin({ ...T.t, mt: '?', len: this._len(T, n(o.adj), n(o.hyp)) }); q.calc = true; return q;
  },
  b4() {
    const o = this._angle(false), T = this._tri(o), c = this._q2(T), n = v => `${this._v(v)}\u00a0cm`, r = `${o.adj}/${o.hyp}`;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.R}. Combien mesure l’angle ${T.X}, arrondi au degré ?`, o.r + '°', this._bad4(o), `cos(${T.X}) = ${r}<br>${this._end4(o, T.X)}`, this.NOTE4, '°');
    q.figure = this.spin({ ...T.t, mt: '?', len: this._len(T, n(o.adj), n(o.hyp)) });
    q.subs = [this._step(`Quel quotient est égal à cos(${T.X}) ?`, c.ok, c.bad, `Le côté adjacent est [${T.adj}], l’hypoténuse est [${T.hyp}].`),
      this._step(`Combien vaut cos(${T.X}) ?`, r, [`${o.hyp}/${o.adj}`, `${o.adj}/${o.adj + o.hyp}`], `On remplace par les longueurs : ${T.adj} = ${o.adj} cm et ${T.hyp} = ${o.hyp} cm.`),
      { t: `Conclus : combien mesure l’angle ${T.X} ?`, choices: q.choices, right: q.answerIndex, e: this._end4(o, T.X), write: { ...q.write, note: 'Utilise la touche cos⁻¹, puis arrondis au degré.' } }];
    q.calc = true; return q;
  },
  c4() {
    const o = this._angle(false), T = this._tri(o);
    const q = this._num(`${this._rect(T)}<br>${T.adj} = ${o.adj} cm ; ${T.hyp} = ${o.hyp} cm<br>Combien mesure l’angle ${T.X}, arrondi au degré ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, o.r + '°', this._bad4(o), `cos(${T.X}) = ${T.adj}/${T.hyp} = ${o.adj}/${o.hyp}<br>${this._end4(o, T.X)}`, this.NOTE4, '°');
    q.calc = true; return q;
  },
  d4() {
    const o = this._angle(false), T = this._tri(o), k = `cos⁻¹(${o.adj} ÷ ${o.hyp})`;
    return LitKit._q(`${this._rect(T)}<br>${T.adj} = ${o.adj} cm ; ${T.hyp} = ${o.hyp} cm<br>Que faut-il taper pour trouver l’angle ${T.X} ?`, k, [`cos(${o.adj} ÷ ${o.hyp})`, `cos⁻¹(${o.hyp} ÷ ${o.adj})`, `cos(${o.hyp} ÷ ${o.adj})`], `cos(${T.X}) = ${T.adj}/${T.hyp} = ${o.adj}/${o.hyp}<br>On connaît le cosinus et on cherche l’angle : on utilise la touche cos⁻¹.`);
  },

  // ---------- co13 : l'autre angle aigu (somme des angles) ----------
  NOTE13: 'Dans un triangle rectangle, la somme des deux angles aigus est égale à 90°.',
  _why13(T, x) { return `Le triangle est rectangle en ${T.R} : la somme des angles ${[T.X, T.Y].sort().join(' et ')} est égale à 90°.<br>90 − ${x} = ${90 - x}<br>L’angle ${T.Y} mesure ${90 - x}°.`; },
  // Un angle aigu entier : quatre choix différents, triangle ni trop plat ni trop fin
  _acute() { let x; do x = this._i(25, 65); while (x === 45 || x === 50); return x; },
  a13() {
    const x = this._acute(), T = this._tri({ adj: 10 * this.cosd(x), opp: 10 * this.cosd(90 - x) });
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.R}. Combien mesure l’angle ${T.Y} ?`, `${90 - x}°`, [180 - x, x, 100 - x].map(v => v + '°'), this._why13(T, x), this.NOTE13, '°');
    let n = 0; do q.figure = this.spin({ ...T.t, mt: `${x}°`, am: { [T.m === 'P' ? 'Q' : 'P']: '?' } }); while (PythKit.labels(q.figure.tri).out && ++n < 40); return q;   // mesures dans le triangle
  },
  b13() {
    let o; do o = this._angle(false); while (o.r === 50); const T = this._tri(o), n = v => `${this._v(v)}\u00a0cm`, y = 90 - o.r, k = `cos⁻¹(${o.adj} ÷ ${o.hyp})`;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.R}. Combien mesure l’angle ${T.Y}, arrondi au degré ?`, y + '°', [180 - o.r, o.r, 100 - o.r].map(v => v + '°'), `Je commence par l’angle ${T.X} :<br>${this._end4(o, T.X)}<br>90 − ${o.r} = ${y}<br>L’angle ${T.Y} mesure environ ${y}°.`, `Calcule d’abord l’angle ${T.X} avec cos⁻¹, puis soustrais-le de 90.`, '°');
    q.figure = this.spin({ ...T.t, len: this._len(T, n(o.adj), n(o.hyp)), am: { [T.m === 'P' ? 'Q' : 'P']: '?' } });
    const m = this._num('', o.r + '°', this._bad4(o), '', 'Utilise la touche cos⁻¹, puis arrondis au degré.', '°');
    q.subs = [this._step(`Que tapes-tu pour trouver l’angle ${T.X} ?`, k, [`cos(${o.adj} ÷ ${o.hyp})`, `cos⁻¹(${o.hyp} ÷ ${o.adj})`], `[${T.adj}] est le côté adjacent, [${T.hyp}] est l’hypoténuse : cos(${T.X}) = ${o.adj}/${o.hyp}`),
      { t: `Combien mesure l’angle ${T.X}, arrondi au degré ?`, choices: m.choices, right: m.answerIndex, e: this._end4(o, T.X), write: m.write },
      { t: `L’angle ${T.X} mesure environ ${o.r}°. Et l’angle ${T.Y} ?`, choices: q.choices, right: q.answerIndex, e: `90 − ${o.r} = ${y}<br>L’angle ${T.Y} mesure environ ${y}°.`, write: { ...q.write, note: this.NOTE13 } }];
    q.calc = true; return q;
  },
  // Triangle quelconque : deux angles connus
  _two() { for (;;) { const a = this._i(25, 100), b = this._i(25, 100), c = 180 - a - b; if (c < 25 || c > 105 || [a, b, c].includes(90) || a === b) continue; if (new Set([c, a + b, 180 - a, c + 10]).size === 4) return { a, b, c, n: [...this._p(PythKit.NAMES)] }; } },
  c13() {
    const { a, b, c, n: [A, B, C] } = this._two();
    return this._num(`Dans le triangle ${A + B + C}, l’angle ${A} mesure ${a}° et l’angle ${B} mesure ${b}°. Combien mesure l’angle ${C} ?`, c + '°', [a + b, 180 - a, c + 10].map(v => v + '°'), `La somme des angles d’un triangle est égale à 180°.<br>${a} + ${b} = ${a + b}<br>180 − ${a + b} = ${c}<br>L’angle ${C} mesure ${c}°.`, 'Additionne les deux angles connus, puis soustrais le résultat de 180.', '°');
  },
  d13() {
    if (Math.random() < 0.5) { const x = this._acute(), T = this._tri(); return LitKit._q(`${this._rect(T)} L’angle ${T.X} mesure ${x}°. Quel calcul donne la mesure de l’angle ${T.Y} ?`, `90 − ${x}`, [`180 − ${x}`, `90 + ${x}`, `100 − ${x}`], this._why13(T, x)); }
    const { a, b, n: [A, B, C] } = this._two();
    return LitKit._q(`Le triangle ${A + B + C} n’est pas rectangle. L’angle ${A} mesure ${a}° et l’angle ${B} mesure ${b}°. Quel calcul donne la mesure de l’angle ${C} ?`, `180 − (${a} + ${b})`, [`180 − ${a} + ${b}`, `${a < 90 ? 90 : 180} − ${a}`, `${a} + ${b}`], 'Il n’y a pas d’angle droit : on utilise les trois angles. Leur somme est égale à 180°.');
  },

  // Espaces insécables : « l'angle B », « cos(B) = », et les règles de Pythagore
  tie(s) { return PythKit.tie(String(s)).replace(/\b(angles?) (?=[A-Z](?![a-zà-ÿ]))/g, '$1\u00a0').replace(/\ben (?=[A-Z]\b)/g, 'en\u00a0').replace(/\) ([=≈]) /g, ')\u00a0$1\u00a0'); },
  question(kind, o) {
    const q = this[kind](o || {}), tie = s => this.tie(s), ch = t => String(t).replace(/ (?=[≈=÷]|et )|(?<=[≈=÷]) /g, '\u00a0');
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`;
    if (q.figure) q.sig = '|' + q.figure.tri.n.join('') + q.figure.tri.mark;
    for (const k of ['prompt', 'explain']) q[k] = tie(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = tie(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { if (s.choices) s.choices = s.choices.map(ch); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'd2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4', 'd4', 'a13', 'b13', 'c13', 'd13']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'trigonometrie', make() { return TrigKit.question(kind); } });
