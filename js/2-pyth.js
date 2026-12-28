/* ===== 2 · DATA/GÉNÉRATEUR « PYTHAGORE » (4e : py1 à py3). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, c… et d… = questions ajoutées aux séries.
   Contenu : docs/contenu/pythagore_lot_4e.md. Outils communs : LitKit (tirages, choix), EqKit (réponse numérique, espaces insécables).
   Dessins : { m: 'draw', tri: { n: [sommet de l'angle droit, P, Q], a, b longueurs des côtés [RP] et [RQ], r rotation en degrés, s sens (1 ou −1), len: { PQ, RP, RQ } textes, code angle droit codé } }
   et { m: 'draw', sq: [{ k côté, a texte de l'aire, s texte du côté, n noms des sommets }] }. */
const PythKit = {
  _p(a) { return LitKit._p(a); }, _i(a, b) { return LitKit._int(a, b); }, _v(v) { return LitKit._v(v); },
  NAMES: ['ABC', 'DEF', 'EFG', 'GHI', 'IJK', 'KLM', 'MNP', 'PQR', 'RST', 'UVW'],
  // Longueurs entières de triangles rectangles (l'hypoténuse en dernier), familles variées
  TRIPLES: [[5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [11, 60, 61], [28, 45, 53], [33, 56, 65], [16, 63, 65], [6, 8, 10], [10, 24, 26]],

  // ---------- dessins ----------
  triFig(o) { return { m: 'draw', tri: { r: 0, s: 1, code: true, ...o } }; },
  sqFig(list) { return { m: 'draw', sq: list }; },
  VIEW: { W: 300, H: 170, PAD: 24 },
  // Points du dessin dans le cadre W × H : { p: [R, P, Q], g: centre }
  layout(t) {
    const { W, H, PAD } = this.VIEW, rad = d => d * Math.PI / 180, at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))];
    const raw = [[0, 0], at(t.a, t.r), at(t.b, t.r + 90 * t.s)], xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), min = l => Math.min(...l), max = l => Math.max(...l);
    const pad = t.len ? PAD + 12 : PAD, k = Math.min((W - 2 * pad - (t.len ? 30 : 0)) / (max(xs) - min(xs)), (H - 2 * pad) / (max(ys) - min(ys)));
    const p = raw.map(([x, y]) => [W / 2 + k * (x - (max(xs) + min(xs)) / 2), H / 2 + k * (y - (max(ys) + min(ys)) / 2)]);
    return { p, g: [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3] };
  },
  // Description du dessin (lecteur d'écran et mode relecture) ; les dessins des équations sont décrits par EqKit
  figText(f) {
    if (f.sq) return f.sq.map(c => `Carré${c.n ? ' ' + c.n : ''} d’aire ${c.a}${c.s === '?' ? ', côté à trouver' : `, côté ${c.s}`}.`).join(' ');
    if (f.tri) { const t = f.tri, l = t.len || {}, [R, P, Q] = t.n, S = { RP: R + P, RQ: R + Q, PQ: P + Q };
      return `Triangle ${[...t.n].sort().join('')}.${t.code ? ` Le petit carré de l’angle droit est au sommet ${R}.` : ''}${Object.keys(S).filter(k => l[k]).map(k => ` ${S[k]} : ${l[k]}.`).join('')}`; }
    return EqKit.figText(f);
  },
  // Triangle au hasard, tourné : [R, P, Q] tirés d'un nom, proportions ni plates ni trop fines
  _tri() {
    const name = this._p(this.NAMES), n = LitKit._mix([...name]); let a, b; do { a = this._i(30, 60); b = this._i(30, 60); } while (Math.abs(a - b) < 5 || a / b > 1.7 || b / a > 1.7);
    return { name, n, t: { n, a, b, r: 15 * this._i(0, 23), s: this._p([1, -1]) } };
  },
  _seg(a, b) { return `[${[a, b].sort().join('')}]`; },
  _sides([R, P, Q]) { return { hyp: this._seg(P, Q), legs: [this._seg(R, P), this._seg(R, Q)] }; },
  _step(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },
  _num(prompt, val, wrongs, explain, unit, note) { const q = EqKit._num(prompt, val, wrongs, explain, unit); q.write.note = note || 'Multiplie ta réponse par elle-même pour vérifier.'; return q; },

  // ---------- py1 : hypoténuse et côtés de l'angle droit ----------
  a1() {
    const { n, t } = this._tri(), { hyp, legs } = this._sides(n);
    return { ...LitKit._q('Quelle est l’hypoténuse de ce triangle rectangle ?', hyp, [...legs, `Le point ${n[0]}`], `L’angle droit est en ${n[0]}. Le côté en face de ${n[0]} est ${hyp}.`), figure: this.triFig(t) };
  },
  b1() {
    const { n, t } = this._tri(), { hyp, legs } = this._sides(n), pair = (x, y) => [x, y].sort().join(' et '), right = pair(...legs), bad = legs.map(l => pair(l, hyp));
    const q = LitKit._q('Quels sont les côtés de l’angle droit de ce triangle rectangle ?', right, [...bad, 'Les trois côtés'], `L’angle droit est en ${n[0]}. Les côtés ${right} se touchent en ${n[0]}.`);
    q.figure = this.triFig(t);
    q.subs = [this._step('Quel est le sommet de l’angle droit ?', n[0], [n[1], n[2]], `Le petit carré est placé en ${n[0]}.`),
      this._step('Quelle est l’hypoténuse ?', hyp, legs, `C’est le côté en face de ${n[0]}.`),
      this._step(`Quels sont les deux côtés qui se touchent en ${n[0]} ?`, right, bad, `Ces deux côtés touchent l’angle droit ${n[0]}.`)];
    return q;
  },
  c1() {
    const { name, n } = this._tri(), { hyp, legs } = this._sides(n);
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}. Quelle est l’hypoténuse ?`, hyp, [...legs, `Le point ${n[0]}`], `L’hypoténuse est le côté en face de ${n[0]} : son nom ne contient pas la lettre ${n[0]}.`);
  },
  d1() {
    const [a, b, c] = this._p(this.TRIPLES), l = LitKit._mix([a, b, c]);
    return LitKit._q(`Un triangle rectangle a des côtés de ${l[0]} cm, ${l[1]} cm et ${l[2]} cm. Quelle est la longueur de l’hypoténuse ?`, `${c} cm`, [`${a} cm`, `${b} cm`, `${a + b} cm`], `L’hypoténuse est le côté le plus long : ${c} cm.`);
  },

  // ---------- py2 : carrés parfaits et racine carrée ----------
  a2() {
    const n = this._i(1, 12), N = n * n, v = this._i(0, 2);
    if (v === 2) return this._num(`Combien vaut ${n}² ?`, N, [2 * n, n + 2, N + n], `Le carré de ${n} est le produit de ${n} par ${n} : ${n} × ${n} = ${N}.`, '', 'Le carré d’un nombre est le produit de ce nombre par lui-même.');
    return this._num(v ? `Quel nombre positif a pour carré ${N} ?` : `Combien vaut √${N} ?`, n, [N / 2, 2 * n, n + 1], `On cherche le nombre positif dont le carré est ${N} : ${n} × ${n} = ${N}.`);
  },
  b2() {
    const n = this._p([3, 5, 6, 7, 8, 9, 10, 11, 12]), N = n * n;   // ni 2 ni 4 : une mauvaise méthode donnerait la bonne réponse
    const [text, unit] = this._p([[`Un carré a une aire de ${N} cm².`, 'cm'], [`Un jardin carré a une aire de ${N} m².`, 'm'], [`Une terrasse carrée a une aire de ${N} m².`, 'm'], [`Un carreau carré a une aire de ${N} cm².`, 'cm']]);
    const q = this._num(`${text} Combien mesure son côté ?`, n, [N / 2, N / 4, 2 * n], `On cherche le nombre positif dont le carré est ${N} : √${N} = ${n}.`, unit);
    q.figure = this.sqFig([{ k: 1, a: `${N} ${unit}²`, s: '?' }]);
    q.subs = [this._step('On note c la longueur du côté. Quelle égalité ?', `c² = ${N}`, [`2 × c = ${N}`, `4 × c = ${N}`, `c = ${N}`], 'L’aire d’un carré est le carré de la longueur de son côté.'),
      this._step('Quel calcul donne c ?', `√${N}`, [`${N} ÷ 2`, `${N} ÷ 4`, `${N}²`], `c est le nombre positif dont le carré est ${N}.`),
      { t: 'Combien mesure le côté ?', choices: q.choices, right: q.answerIndex, e: `${n} × ${n} = ${N}, donc le côté mesure ${n} ${unit}.`, write: q.write }];
    return q;
  },
  c2() {
    const n = this._i(3, 12), N = n * n, set = new Set(); let guard = 0;
    while (set.size < 3 && guard++ < 200) { const w = this._p([N - 1, N + 1, N + n, N - n, 2 * N, 10 * n]); if (w > 2 && !Number.isInteger(Math.sqrt(w)) && w <= 144) set.add(w); }
    for (let w = N + 2; set.size < 3; w++) if (!Number.isInteger(Math.sqrt(w))) set.add(w);
    return { ...LitKit._q('Lequel de ces nombres est un carré parfait ?', N, [...set], `${N} est le carré d’un nombre entier : ${n} × ${n} = ${N}.`), sig: '|' + N };
  },

  // ---------- py3 : encadrer et approcher ----------
  LT(...l) { return l.join('\u00a0&lt;\u00a0'); },   // dans un texte HTML
  _lt(...l) { return l.join(' < '); },               // dans une réponse (texte brut)
  _root(min = 5) { let n; do { n = this._i(min, 143); } while (Number.isInteger(Math.sqrt(n))); return [n, Math.floor(Math.sqrt(n))]; },
  _why(n, k) { return `On encadre ${n} entre deux carrés parfaits qui se suivent : ${this.LT(k * k, n, (k + 1) * (k + 1))}.`; },
  a3() {
    const [n, k] = this._root(), et = (a, b) => `${a} et ${b}`;
    return LitKit._q(`Entre quels entiers consécutifs se trouve √${n} ?`, et(k, k + 1), [et(k - 1, k), et(k + 1, k + 2), et(n - 1, n + 1)], `${this._why(n, k)} Donc ${this.LT(k, '√' + n, k + 1)}.`);
  },
  d3() {
    const [n, k] = this._root(), r = '√' + n;
    return LitKit._q(`Quel est le bon encadrement de √${n} ?`, this._lt(k, r, k + 1), [this._lt(k * k, r, (k + 1) * (k + 1)), this._lt(k - 1, r, k), this._lt(n - 1, r, n + 1)], `${this._why(n, k)} On prend les racines carrées : ${this.LT(k, r, k + 1)}.`);
  },
  // Racine dont l'arrondi au dixième n'est ni un entier ni égal à l'arrondi au centième : [n, k, affichage, dixième arrondi, tronqué, centième]
  _approx() {
    for (;;) { const [n, k] = this._root(), x = Math.sqrt(n), r = Math.round(x * 10) / 10, c = Math.round(x * 100) / 100, cut = Math.floor(x * 10) / 10; if (Number.isInteger(r) || r === c) continue; return { n, k, r, c, cut, show: (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', ',') + '…', hund: Math.floor(x * 100) % 10 }; }
  },
  b3() {
    const { n, k, r, c, cut, show, hund } = this._approx(), other = r === cut ? LitKit._r(r + 0.1) : cut, up = hund >= 5;
    const why = `Le chiffre des centièmes est ${hund} : on arrondit au dixième ${up ? 'supérieur' : 'inférieur'}.`;
    const q = this._num(`La calculatrice affiche ${show} pour √${n}. Quelle est la valeur approchée de √${n}, arrondie au dixième ?`, r, [other, c, k + (r > k + 0.5 ? 1 : 0)], `${why} √${n} ≈ ${this._v(r)}.`, '', 'Regarde le chiffre des centièmes, puis garde un seul chiffre après la virgule.');
    q.subs = [this._step(`Quels carrés parfaits qui se suivent encadrent ${n} ?`, `${k * k} et ${(k + 1) * (k + 1)}`, [`${(k - 1) * (k - 1)} et ${k * k}`, `${(k + 1) * (k + 1)} et ${(k + 2) * (k + 2)}`, `${n - 1} et ${n + 1}`], `${this.LT(k * k, n, (k + 1) * (k + 1))}.`),
      this._step(`Entre quels entiers se trouve √${n} ?`, `${k} et ${k + 1}`, [`${k - 1} et ${k}`, `${k + 1} et ${k + 2}`, `${k * k} et ${(k + 1) * (k + 1)}`], `On prend les racines carrées : ${this.LT(k, '√' + n, k + 1)}.`),
      { t: `Arrondis √${n} au dixième.`, choices: q.choices, right: q.answerIndex, e: `${why} √${n} ≈ ${this._v(r)}.`, write: q.write }];
    return q;
  },
  c3() {
    const { n, r } = this._approx(), R = '√' + n, h = this._v(n / 2);
    return LitKit._q('Quelle écriture est correcte ?', `${R} ≈ ${this._v(r)}`, [`${R} = ${this._v(r)}`, `${R} = ${h}`, `${R} ≈ ${h}`], `${this._v(r)} est une valeur approchée de ${R} : on écrit le signe ≈.`);
  },

  question(kind, o) {
    const q = this[kind](o || {}), tie = s => EqKit.tie(s), ch = t => String(t).replace(/ (?=[<≈=÷×]|et |cm|m\b)|(?<=[<≈=÷×]) |(?<=\bet) /g, '\u00a0');
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}${/\d/.test(q.prompt) || q.figure ? '' : q.choices[q.answerIndex]}`;
    if (!/\d/.test(q.prompt) && !q.figure && !q.sig) q.sig = '|' + q.choices[q.answerIndex];
    for (const k of ['prompt', 'explain']) q[k] = tie(q[k]);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'd3']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'pythagore', make() { return PythKit.question(kind); } });
