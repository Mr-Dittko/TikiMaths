/* ===== 2 · DATA/GÉNÉRATEUR « PYTHAGORE » (4e : py1 à py9). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, c… et d… = questions ajoutées aux séries.
   Contenu : docs/contenu/pythagore_lot_4e.md. Outils communs : LitKit (tirages, choix), EqKit (réponse numérique, espaces insécables).
   Dessins : { m: 'draw', tri: { n: [sommet de l'angle droit, P, Q], a, b longueurs des côtés [RP] et [RQ], r rotation en degrés, s sens (1 ou −1), len: { PQ, RP, RQ } textes, code angle droit codé,
   ang angle en R s'il n'est pas droit, wall mur et sol, rect rectangle complété en pointillés, h hauteur du cadre } }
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
    const { W, PAD } = this.VIEW, H = t.h || this.VIEW.H, rad = d => d * Math.PI / 180, at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))];
    const raw = [[0, 0], at(t.a, t.r), at(t.b, t.r + (t.ang || 90) * t.s)], xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), min = l => Math.min(...l), max = l => Math.max(...l);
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

  // ---------- py7 et py8 : le triangle est-il rectangle ? ----------
  _sq(v) { return LitKit._r(v * v); },
  // Triangle dont on connaît les trois côtés [RP, RQ, PQ] ([PQ] le plus grand), dessiné à l'échelle, sans code d'angle droit
  _three(l) {
    const T = this._right(l), [a, b, c] = l, t = T.fig.tri; t.code = false;
    if (this._sq(c) !== LitKit._r(this._sq(a) + this._sq(b))) t.ang = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI;
    return { ...T, big: this._sq(c), sum: LitKit._r(this._sq(a) + this._sq(b)), calc: `${this._v(this._sq(a))} + ${this._v(this._sq(b))}` };
  },
  HALVES: [[4, 7.5, 8.5], [3.5, 12, 12.5], [2, 2.1, 2.9], [1.6, 3, 3.4]],
  _exact() { const l = this._p([0, 1, 2]) ? this._triple() : this._p(this.HALVES); return this._p([0, 1]) ? l : [l[1], l[0], l[2]]; },
  // Triangle presque rectangle : les deux résultats sont proches, mais différents
  _near() { for (;;) { const a = this._i(4, 12), b = this._i(4, 12), c = Math.round(Math.hypot(a, b)) + this._p([-1, 0, 0, 1]), gap = Math.abs(a * a + b * b - c * c); if (a !== b && gap && gap < 25 && c > Math.max(a, b)) return [a, b, c]; } },
  _isRight(T, ok) {
    const [R, P, Q] = T.n, at = x => `Rectangle en ${x}`, no = 'Pas rectangle', B = this._v(T.big), S = this._v(T.sum);
    const e = `${T.hyp}² = ${B} et ${T.l1}² + ${T.l2}² = ${T.calc} = ${S}. `;
    const q = LitKit._q(`Voici les longueurs du triangle ${T.name}. Est-il rectangle ?`, ok ? at(R) : no, ok ? [at(P), at(Q), no] : [at(R), at(P), at(Q)], e + (ok ? `C’est égal : l’angle droit est en face de [${T.hyp}].` : 'C’est différent : pas d’angle droit.'));
    return { ...q, figure: T.fig };
  },
  _test(T, ok, last) {
    const q = this._isRight(T, ok), [a, b, c] = T.l, v = x => this._v(x), one = this._num('', T.big, [LitKit._r(2 * c), T.sum + 2, LitKit._r(c + 2)], '', '', 'Multiplie la longueur par elle-même.'), two = this._num('', T.sum, [this._sq(a + b), LitKit._r(a + b), LitKit._r(2 * (a + b))], '', '', 'Calcule d’abord chaque carré, puis additionne.');
    q.subs = [this._step('Quel est le plus grand côté ?', `[${T.hyp}]`, [`[${T.l1}]`, `[${T.l2}]`], `${v(c)} cm est la plus grande longueur.`),
      { t: `Combien vaut ${T.hyp}² ?`, choices: one.choices, right: one.answerIndex, e: `${v(c)} × ${v(c)} = ${v(T.big)}.`, write: one.write },
      { t: `Combien vaut ${T.l1}² + ${T.l2}² ?`, choices: two.choices, right: two.answerIndex, e: `${T.calc} = ${v(T.sum)}.`, write: two.write }, last];
    return q;
  },
  a7() { return this._isRight(this._three(this._exact()), true); },
  b7() {
    const l = this._exact(), T = { ...this._three(l), l }, [R, P, Q] = T.n, at = x => `Rectangle en ${x}`;
    return this._test(T, true, this._step(`On compare : ${this._v(T.big)} = ${this._v(T.sum)}. Que peut-on conclure ?`, at(R), [at(P), at(Q), 'Pas rectangle'], `D’après la réciproque du théorème de Pythagore, l’angle droit est en face de [${T.hyp}], en ${R}.`));
  },
  c7() {
    const T = this._three(this._p([0, 1]) ? this._exact() : this._near());
    return { ...LitKit._q(`On veut savoir si le triangle ${T.name} est rectangle. Quel carré calcule-t-on seul ?`, `${T.hyp}²`, [`${T.l1}²`, `${T.l2}²`, `${T.l1}² + ${T.l2}²`], `Le plus grand côté est [${T.hyp}] : on calcule son carré seul.`), figure: T.fig };
  },
  a8() { const ok = this._p([0, 0, 1]) === 1; return this._isRight(this._three(ok ? this._exact() : this._near()), ok); },
  b8() {
    const l = this._near(), T = { ...this._three(l), l };
    return this._test(T, false, this._step(`On compare : ${T.big} ≠ ${T.sum}. Quelle est la bonne conclusion ?`, 'L’égalité de Pythagore n’est pas vérifiée : il n’est pas rectangle.', ['D’après la réciproque, il n’est pas rectangle.', 'Les résultats sont proches : il est rectangle.'], 'Les deux résultats sont différents. On ne cite pas la réciproque.'));
  },
  c8() {
    const { name, n, hyp, l1, l2 } = this._right(), N = this._i(30, 150), ok = this._p([0, 0, 1]) === 1, S = ok ? N : N + this._p([-6, -4, -3, -1, 1, 2, 5]), at = x => `${name} est rectangle en ${x}`, no = `${name} n’est pas rectangle`;
    return LitKit._q(`Dans le triangle ${name}, [${hyp}] est le plus grand côté. On trouve ${hyp}² = ${N} et ${l1}² + ${l2}² = ${S}. Que peut-on conclure ?`, ok ? at(n[0]) : no, [ok ? no : at(n[0]), at(n[1]), 'On ne peut pas conclure'], ok ? `Les résultats sont égaux : d’après la réciproque, l’angle droit est en ${n[0]}, en face de [${hyp}].` : `${N} ≠ ${S} : l’égalité de Pythagore n’est pas vérifiée.`);
  },

  // ---------- py9 : problèmes concrets (longueurs exactes, en mètres) ----------
  // Côtés [connu, connu, cherché] ; `hyp` = l'hypoténuse est cherchée ; sinon le premier nombre est l'hypoténuse
  STORIES: [
    { hyp: false, l: [[2.5, 0.7, 2.4], [3.7, 1.2, 3.5], [2.6, 1, 2.4], [4.1, 0.9, 4], [6.5, 1.6, 6.3]], t: (a, b) => `Une échelle de ${a} m est appuyée contre un mur vertical. Son pied est à ${b} m du mur. À quelle hauteur arrive-t-elle ?`, e: 'L’échelle est l’hypoténuse.' },
    { hyp: false, l: [[65, 33, 56], [37, 12, 35], [53, 28, 45], [61, 11, 60]], t: (a, b) => `Un cerf-volant est attaché au sol par un fil tendu de ${a} m. Il vole au-dessus d’un point situé à ${b} m de l’attache. À quelle hauteur vole-t-il ?`, e: 'Le fil est l’hypoténuse.' },
    { hyp: true, l: [[20, 21, 29], [28, 45, 53], [48, 55, 73], [33, 56, 65], [15, 8, 17]], t: (a, b) => `Une cour rectangulaire mesure ${a} m sur ${b} m. Combien mesure sa diagonale ?`, e: 'La diagonale est l’hypoténuse.' },
    { hyp: true, l: [[12, 3.5, 12.5], [24, 7, 25], [15, 8, 17], [35, 12, 37], [12, 5, 13]], t: (a, b) => `Un mât vertical mesure ${a} m. Un câble tendu va du sommet du mât au sol, à ${b} m de son pied. Combien mesure le câble ?`, e: 'Le câble est l’hypoténuse.' }
  ],
  a9() {
    const s = this._p(this.STORIES), [a, b, x] = this._p(s.l), v = z => this._v(z), S = s.hyp ? LitKit._r(a * a + b * b) : LitKit._r(a * a - b * b), other = Math.round(Math.sqrt(s.hyp ? Math.abs(a * a - b * b) : a * a + b * b) * 10) / 10;
    return this._num(s.t(v(a), v(b)), x, [other, LitKit._r(a + b), LitKit._r(Math.abs(a - b))], `${s.e} On calcule ${v(this._sq(a))} ${s.hyp ? '+' : '−'} ${v(this._sq(b))} = ${v(S)}, puis √${v(S)} = ${v(x)}.`, 'm', s.hyp ? 'Tu cherches l’hypoténuse : additionne les carrés.' : `${s.e} Soustrais les carrés.`);
  },
  b9() {
    const ok = this._p([0, 1]) === 1, l = (ok ? this._triple() : this._near()).slice().sort((x, y) => x - y), [a, b, c] = l, N = c * c, S = a * a + b * b, thing = this._p(['Une étagère triangulaire', 'Une voile triangulaire', 'Un panneau triangulaire']);
    const q = LitKit._q(`${thing} a des côtés de ${a} cm, ${b} cm et ${c} cm. L’angle entre les deux petits côtés est-il droit ?`, ok ? `Oui : ${a}² + ${b}² = ${c}²` : `Non : ${a}² + ${b}² ≠ ${c}²`, [ok ? `Non : ${a}² + ${b}² ≠ ${c}²` : `Oui : ${a}² + ${b}² = ${c}²`, `Oui : ${a} + ${b} > ${c}`, `Non : ${a} + ${b} ≠ ${c}`], `Le carré du plus grand côté vaut ${N}. La somme des deux autres carrés est ${a * a} + ${b * b} = ${S}. ${ok ? 'Les résultats sont égaux : l’angle est droit.' : 'Les résultats sont différents : l’angle n’est pas droit.'}`);
    const one = this._num('', N, [2 * c, c + 2, S + 2], '', '', 'Multiplie la longueur par elle-même.'), two = this._num('', S, [(a + b) ** 2, a + b, 2 * (a + b)], '', '', 'Calcule d’abord chaque carré, puis additionne.');
    q.subs = [this._step('Que connaît-on ?', 'Trois longueurs', ['Un angle droit', 'Trois angles'], 'On connaît les trois côtés : on teste l’égalité de Pythagore.'),
      { t: `Combien vaut ${c}² ?`, choices: one.choices, right: one.answerIndex, e: `${c} × ${c} = ${N}.`, write: one.write },
      { t: `Combien vaut ${a}² + ${b}² ?`, choices: two.choices, right: two.answerIndex, e: `${a * a} + ${b * b} = ${S}.`, write: two.write },
      this._step('L’angle est-il droit ?', ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui', 'On ne sait pas'], ok ? `${N} = ${S} : d’après la réciproque du théorème de Pythagore, l’angle est droit.` : `${N} ≠ ${S} : l’égalité de Pythagore n’est pas vérifiée, l’angle n’est pas droit.`)];
    return q;
  },
  c9() {
    const [a, b, c] = this._p(this.SCALED);
    return this._num(`Un parc rectangulaire mesure ${b} m sur ${a} m. Léa coupe par la diagonale au lieu de longer deux côtés. Combien de mètres gagne-t-elle ?`, a + b - c, [c, a + b, b - a], `La diagonale mesure √${c * c} = ${c} m. En longeant les côtés, elle fait ${a} + ${b} = ${a + b} m. Elle gagne ${a + b} − ${c} = ${a + b - c} m.`, 'm', 'Calcule la diagonale, puis compare avec la somme des deux côtés.');
  },

  // Une longueur reste sur une seule ligne : « JK = 12 cm »
  tie(s) { return EqKit.tie(s).replace(/(\b[A-Z]{2}) =/g, '$1\u00a0=').replace(/(\d) (?=(?:cm²|cm|m)(?![a-zà-ÿ]))/g, '$1\u00a0'); },
  question(kind, o) {
    const q = this[kind](o || {}), tie = s => this.tie(s), ch = t => String(t).replace(/ (?=[<≈=÷×]|et |cm|m\b)|(?<=[<≈=÷×]) |(?<=\bet) /g, '\u00a0');
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}${/\d/.test(q.prompt) || q.figure ? '' : q.choices[q.answerIndex]}`;
    if (!/\d/.test(q.prompt) && !q.figure && !q.sig) q.sig = '|' + q.choices[q.answerIndex];
    for (const k of ['prompt', 'explain']) q[k] = tie(q[k]);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'pythagore', make() { return PythKit.question(kind); } });
