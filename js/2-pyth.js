/* ===== 2 · DATA/GÉNÉRATEUR « PYTHAGORE » (4e : py1 à py6). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, c… et d… = questions ajoutées aux séries.
   Contenu : docs/contenu/pythagore_lot_4e.md. Outils communs : LitKit (tirages, choix), EqKit (réponse numérique, espaces insécables).
   Dessins : { m: 'draw', tri: { n: [sommet de l'angle droit, P, Q], a, b longueurs des côtés [RP] et [RQ], r rotation en degrés, s sens (1 ou −1), len: { PQ, RP, RQ } textes, code angle droit codé } }
   { m: 'draw', sq: [{ k côté, a texte de l'aire, s texte du côté, n noms des sommets }] },
   { m: 'draw', sides: { n, a, b, r, s } } = triangle rectangle et les trois carrés construits sur ses côtés (quadrillés),
   { m: 'draw', puz: 'corners' | 'angles' | 'move' | 'end' } = démonstration par les aires (quatre triangles dans un grand carré ; 'move' est animé). */
const PythKit = {
  _p(a) { return LitKit._p(a); }, _i(a, b) { return LitKit._int(a, b); }, _v(v) { return LitKit._v(v); },
  NAMES: ['ABC', 'DEF', 'EFG', 'GHI', 'IJK', 'KLM', 'MNP', 'PQR', 'RST', 'UVW'],
  // Longueurs entières de triangles rectangles (l'hypoténuse en dernier), familles variées
  TRIPLES: [[5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [11, 60, 61], [28, 45, 53], [33, 56, 65], [16, 63, 65], [6, 8, 10], [10, 24, 26]],

  // ---------- dessins ----------
  triFig(o) { return { m: 'draw', tri: { r: 0, s: 1, code: true, ...o } }; },
  sqFig(list) { return { m: 'draw', sq: list }; },
  sidesFig(o) { return { m: 'draw', sides: { r: 0, s: 1, ...o } }; },
  puzFig(step) { return { m: 'draw', puz: step }; },
  VIEW: { W: 300, H: 170, PAD: 24 },
  // Triangle [R, P, Q] et ses trois carrés extérieurs : { p, sq: [[4 points] sur [PQ], [RP], [RQ]] }, dans un cadre W × H
  squares({ a, b, r, s }, W = 300, H = 210, PAD = 6) {
    const rad = d => d * Math.PI / 180, at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))], p = [[0, 0], at(a, r), at(b, r + 90 * s)], g = [0, 1].map(i => (p[0][i] + p[1][i] + p[2][i]) / 3);
    const out = (A, B) => { let n = [B[1] - A[1], A[0] - B[0]]; if (n[0] * (g[0] - A[0]) + n[1] * (g[1] - A[1]) > 0) n = n.map(v => -v); return [A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]]; };
    const sq = [out(p[1], p[2]), out(p[0], p[1]), out(p[0], p[2])], all = sq.flat(), lo = [0, 1].map(i => Math.min(...all.map(q => q[i]))), hi = [0, 1].map(i => Math.max(...all.map(q => q[i])));
    const k = Math.min((W - 2 * PAD) / (hi[0] - lo[0]), (H - 2 * PAD) / (hi[1] - lo[1])), f = q => [W / 2 + k * (q[0] - (hi[0] + lo[0]) / 2), H / 2 + k * (q[1] - (hi[1] + lo[1]) / 2)];
    return { p: p.map(f), sq: sq.map(l => l.map(f)) };
  },
  // Démonstration : grand carré de côté a + b ; trois triangles glissent (`move`) et laissent deux carrés d'aires a² et b²
  PUZ: { a: 60, b: 100 },
  puzzle() {
    const { a, b } = this.PUZ, S = a + b;
    return { S, tris: [[[0, 0], [a, 0], [0, b]], [[S, S], [S, a], [b, S]], [[S, 0], [a, 0], [S, a]], [[0, S], [b, S], [0, b]]], move: [[0, 0], [-b, -a], [0, b], [a, 0]] };
  },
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
    if (f.sides) { const { n: [R, P, Q], a, b } = f.sides, A = (x, y, v) => `Le carré construit sur ${this._seg(x, y)} a une aire de ${v} cm².`; return `Triangle ${[R, P, Q].sort().join('')} rectangle en ${R}. ${A(R, P, a * a)} ${A(R, Q, b * b)} ${A(P, Q, a * a + b * b)}`; }
    if (f.puz) return { corners: 'Grand carré de côté a plus b. Un triangle rectangle identique dans chaque coin, et au centre un quadrilatère de côté c.', angles: 'Même grand carré. Sur le bord du haut, trois angles se suivent : un angle aigu, l’angle du quadrilatère, puis l’autre angle aigu.',
      move: 'Trois triangles glissent dans le grand carré. L’espace libre devient deux carrés d’aires a² et b².', end: 'Grand carré avec les quatre triangles rangés en deux rectangles. L’espace libre forme deux carrés d’aires a² et b².' }[f.puz];
    if (f.tri) { const t = f.tri, l = t.len || {}, [R, P, Q] = t.n, S = { RP: R + P, RQ: R + Q, PQ: P + Q };
      return `Triangle ${[...t.n].sort().join('')}.${t.code ? ` Le petit carré de l’angle droit est au sommet ${R}.` : ''}${Object.keys(S).filter(k => l[k]).map(k => ` ${S[k]} : ${l[k] === '?' ? 'longueur à trouver' : l[k]}.`).join('')}`; }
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

  // ---------- py4 : égalité de Pythagore ----------
  // Triangle rectangle à l'échelle, tourné. Longueurs l = [RP, RQ, PQ] ; `hide` = longueur à trouver
  _right(l, hide) {
    const { name, n, t } = this._tri(), [R, P, Q] = n, side = (x, y) => [x, y].sort().join(''), T = { ...t, a: l ? l[0] : t.a, b: l ? l[1] : t.b };
    if (l) T.len = { RP: l[0], RQ: l[1], PQ: l[2] };
    if (l) for (const k of Object.keys(T.len)) T.len[k] = k === hide ? '?' : `${this._v(T.len[k])} cm`;
    return { name, n, hyp: side(P, Q), l1: side(R, P), l2: side(R, Q), fig: this.triFig(T) };
  },
  // Côtés entiers, proportions lisibles sur le dessin, ordre des deux côtés tiré au hasard
  SCALED: [[5, 12, 13], [8, 15, 17], [20, 21, 29], [12, 35, 37], [28, 45, 53], [33, 56, 65], [48, 55, 73], [6, 8, 10], [10, 24, 26], [16, 30, 34]],
  _triple() { const [a, b, c] = this._p(this.SCALED); return this._p([0, 1]) ? [a, b, c] : [b, a, c]; },
  _eq(x, y, z) { return `${x}² = ${y}² + ${z}²`; },
  _eqs({ hyp, l1, l2 }) { return { right: this._eq(hyp, l1, l2), bad: [this._eq(l1, hyp, l2), this._eq(l2, hyp, l1)] }; },
  a4() {
    const T = this._right(), e = this._eqs(T);
    return { ...LitKit._q(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Quelle est l’égalité de Pythagore ?`, e.right, [...e.bad, `${T.hyp} = ${T.l1} + ${T.l2}`], `L’hypoténuse est [${T.hyp}] : son carré est seul d’un côté du signe égal.`), figure: T.fig };
  },
  b4() {
    const l = this._triple(), T = this._right(l), e = this._eqs(T), [a, b, c] = l, N = c * c;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien vaut ${T.l1}² + ${T.l2}² ?`, N, [(a + b) ** 2, a + b, 2 * (a + b)], `On calcule les carrés, puis leur somme : ${a * a} + ${b * b} = ${N}. C’est aussi le carré de ${c}.`, '', 'Calcule d’abord chaque carré, puis additionne.');
    q.figure = T.fig;
    q.subs = [this._step('Quelle est l’hypoténuse ?', `[${T.hyp}]`, [`[${T.l1}]`, `[${T.l2}]`], `C’est le côté en face de ${T.n[0]}.`),
      this._step('Quelle est l’égalité de Pythagore ?', e.right, e.bad, `Le carré de l’hypoténuse [${T.hyp}] est seul.`),
      { t: `On vérifie. Combien vaut ${T.l1}² + ${T.l2}² ?`, choices: q.choices, right: q.answerIndex, e: `${a * a} + ${b * b} = ${N} et ${T.hyp}² = ${c}² = ${N}.`, write: q.write }];
    return q;
  },
  c4() {
    const a = this._i(12, 40), b = a + this._i(5, 40);
    return this._num(`Sur les côtés de l’angle droit d’un triangle rectangle, on construit deux carrés d’aires ${a} cm² et ${b} cm². Quelle est l’aire du carré construit sur l’hypoténuse ?`, a + b, [b - a, 2 * (a + b), 2 * b], `L’aire du grand carré est la somme des deux autres : ${a} + ${b} = ${a + b}.`, 'cm²', 'Relis l’égalité de Pythagore : elle parle des aires des trois carrés.');
  },

  // ---------- py5 : calculer l'hypoténuse ----------
  a5() {
    const l = this._triple(), [a, b, c] = l, T = this._right(l, 'PQ');
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien mesure ${T.hyp} ?`, c, [a + b, c * c, c + 2], `${T.hyp}² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Donc ${T.hyp} = √${c * c} = ${c}.`, 'cm', 'Additionne les carrés, puis prends la racine carrée.');
    q.figure = T.fig; return q;
  },
  // Deux longueurs entières ; le troisième côté a pour carré n, avec un arrondi au dixième qui n'est pas exact
  _round(make) { for (;;) { const o = make(), x = Math.sqrt(o.n), r = Math.round(x * 10) / 10, c = Math.round(x * 100) / 100, cut = Math.floor(x * 10) / 10; if (o.n > 1 && !Number.isInteger(r) && r !== c) return { ...o, r, c, other: r === cut ? LitKit._r(r + 0.1) : cut, show: (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', ',') + '…' }; } },
  // Exercice en étapes commun à py5 et py6 : égalité, carré cherché, valeur exacte, valeur approchée
  _long(T, o, find, line, wrongN, note) {
    const e = this._eqs(T), end = `La calculatrice affiche ${o.show} pour √${o.n}. Donc ${find} ≈ ${this._v(o.r)}.`;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Quelle est la longueur ${find}, arrondie au dixième ?`, o.r, [o.other, o.n, o.bad], `${line} ${end}`, 'cm', note), sq = this._num('', o.n, wrongN, '', '', note);
    q.figure = T.fig;
    q.subs = [this._step('Quelle est l’égalité de Pythagore ?', e.right, e.bad, `L’hypoténuse est [${T.hyp}].`),
      { t: `Combien vaut ${find}² ?`, choices: sq.choices, right: sq.answerIndex, e: line, write: sq.write },
      this._step(`Quelle est la valeur exacte de ${find}, en cm ?`, `√${o.n}`, [`${o.n}`, this._v(o.r)], `On prend la racine carrée de ${o.n}.`),
      { t: `La calculatrice affiche ${o.show} Arrondis ${find} au dixième.`, choices: q.choices, right: q.answerIndex, e: `${find} ≈ ${this._v(o.r)}. On écrit le signe ≈.`, write: { ...q.write, note: 'Regarde le chiffre des centièmes, puis garde un seul chiffre après la virgule.' } }];
    return q;
  },
  b5() {
    const o = this._round(() => { const a = this._i(3, 9), b = this._i(3, 9); return { a, b, n: a * a + b * b, bad: a + b }; }), { a, b, n } = o, T = this._right([a, b, 0], 'PQ');
    return this._long(T, o, T.hyp, `${T.hyp}² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${n}.`, [(a + b) ** 2, a + b, 2 * (a + b)], 'Additionne les carrés, puis prends la racine carrée.');
  },
  c5() {
    let a, b; do { a = this._i(2, 9); b = this._i(2, 9); } while (a === b || Number.isInteger(Math.sqrt(a * a + b * b)) || Number.isInteger(Math.sqrt(a + b)));
    const { name, n, hyp, l1, l2 } = this._right(), N = a * a + b * b;
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}, avec ${l1} = ${a} cm et ${l2} = ${b} cm. Quelle est la valeur exacte de ${hyp} ?`, `√${N} cm`, [`${a + b} cm`, `√${a + b} cm`, `${N} cm`], `${hyp}² = ${a * a} + ${b * b} = ${N}. Donc ${hyp} = √${N}.`);
  },

  // ---------- py6 : calculer un côté de l'angle droit ----------
  a6() {
    const l = this._triple(), [a, b, c] = l, T = this._right(l, 'RQ');
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien mesure ${T.l2} ?`, b, [c - a, b * b, c + a], `${T.l2}² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}. Donc ${T.l2} = √${b * b} = ${b}.`, 'cm', 'L’hypoténuse est connue : soustrais les carrés, puis prends la racine carrée.');
    q.figure = T.fig; return q;
  },
  b6() {
    const o = this._round(() => { const c = this._i(7, 14), a = this._i(3, c - 2); return { a, c0: c, n: c * c - a * a, bad: c - a }; }), { a, c0: c, n } = o, T = this._right([a, Math.sqrt(n), c], 'RQ');
    return this._long(T, o, T.l2, `${T.l2}² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${n}.`, [c * c + a * a, c - a, (c - a) ** 2], 'L’hypoténuse est connue : soustrais les carrés, puis prends la racine carrée.');
  },
  c6() {
    const c = this._i(9, 30), a = this._i(3, c - 2), { name, n, hyp, l1, l2 } = this._right();
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}, avec ${hyp} = ${c} cm et ${l1} = ${a} cm. Quel calcul donne ${l2}² ?`, `${c}² − ${a}²`, [`${c}² + ${a}²`, `${a}² − ${c}²`, `${c} − ${a}`], `[${l2}] est un côté de l’angle droit : on enlève le carré de ${a} au carré de l’hypoténuse.`);
  },
  d6() {
    const c = this._i(12, 40), low = LitKit._mix([c - 1, Math.round(c * 0.75), Math.round(c * 0.5), Math.round(c * 0.25)]).slice(0, 3), up = c + this._i(1, 3) + this._p([0, 0.5]);
    return LitKit._q(`L’hypoténuse d’un triangle rectangle mesure ${c} cm. Quelle longueur est impossible pour un côté de l’angle droit ?`, `${this._v(up)} cm`, low.map(v => `${v} cm`), `L’hypoténuse est le côté le plus long : un autre côté mesure moins de ${c} cm.`);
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
for (const kind of ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'pythagore', make() { return PythKit.question(kind); } });
