/* ===== 2 · DATA/GÉNÉRATEUR « CALCUL LITTÉRAL » (6e : c1 · 5e : c2 à c11). Aucun DOM.
   Modèles : deux par leçon (m1a/m1b = c1, p2 = c2, s3 = c3, v4 = c4, t5 = c5, nature/steps = c6, r7 = c7, d8 = c8, f9 = c9, k10 = c10, g11 = c11, w12 à w16 = c12 à c16 en 4e), y17 à y22 = c17 à c22 et z23 = c23 en 3e), e6, e4 et e3 = évaluations 6e, 4e et 3e.
   Les 4 choix sont différents en VALEUR. Corrections apportées au texte de Gemini : docs/contenu/calcul_litteral_lot1_corrections.md. */
const LitKit = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _n(v) { return String(v).replace('.', ','); },
  _mix(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); },
  _choices(right, wrongs) { const choices = this._mix([right, ...wrongs]); return { choices, answerIndex: choices.indexOf(right) }; },

  nature() {
    const V = [2, 3, 4, 5, 6, 7, 8, 9], a = this._p(V), b = this._p(V.filter(v => v !== a)), c = this._p(V);
    const F = [
      [`${a}x + ${b}`, `x² + ${a}`, `${a}(x + ${b}) + ${c}`],
      [`${a}x − ${b}`, `x² − ${a}`, `${a}(x + ${b}) − ${c}`],
      [`${a}(x + ${b})`, `(x + ${a})(x − ${b})`, `x(x + ${a})`, `${a}x`]
    ];
    const names = ['Une somme', 'Une différence', 'Un produit'], last = ['une addition', 'une soustraction', 'une multiplication'], k = this._p([0, 1, 2]);
    if (Math.random() < 0.5) {
      const expr = this._p(F[k]);
      return { prompt: `Quelle est la nature de l’expression ${expr} ?`, choices: [...names, 'Un quotient'], answerIndex: k, explain: `La dernière opération est ${last[k]}.` };
    }
    const right = this._p(F[k]), wrongs = this._mix(F.filter((_, i) => i !== k).flat()).slice(0, 3);
    return { prompt: `Laquelle de ces expressions est ${names[k].toLowerCase()} ?`, ...this._choices(right, wrongs), explain: `La dernière opération de ${right} est ${last[k]}.` };
  },

  // Nombres positifs ; au moins deux choix de la bonne nature (la réponse ne se devine pas)
  steps() {
    const fam = this._p(['S1', 'S2', 'D1', 'D2', 'P1', 'P2']);
    let A, B, C;
    do { A = this._p([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9]); B = this._p([2, 3, 4, 5, 6, 7, 8]); C = this._p([1, 2, 3, 4, 5, 6]); }
    while (A === B || A === C || B === C || (fam === 'D2' && B <= C));
    const a = this._n(A), b = B, c = C;
    const sum = (x, y) => `Une somme de termes ${x} et ${y}`, dif = (x, y) => `Une différence de termes ${x} et ${y}`, pro = (x, y) => `Un produit de facteurs ${x} et ${y}`;
    const [expr, right, wrongs] = {
      S1: [`${a}x + ${b}`, sum(`${a}x`, b), [pro(a, `x + ${b}`), pro(`${a}x`, b), sum(a, `x + ${b}`)]],
      S2: [`${a}(x + ${b}) + ${c}`, sum(`${a}(x + ${b})`, c), [pro(a, `x + ${b} + ${c}`), pro(`${a}(x + ${b})`, c), sum(a, `(x + ${b}) + ${c}`)]],
      D1: [`${a}x − ${b}`, dif(`${a}x`, b), [pro(a, `x − ${b}`), pro(`${a}x`, b), dif(a, `x − ${b}`)]],
      D2: [`${a}(x + ${b}) − ${c}`, dif(`${a}(x + ${b})`, c), [pro(a, `x + ${b} − ${c}`), sum(`${a}(x + ${b})`, c), dif(a, `(x + ${b}) − ${c}`)]],
      P1: [`${a}(x + ${b})`, pro(a, `x + ${b}`), [sum(`${a}x`, b), sum(a, `x + ${b}`), pro(`${a}x`, b)]],
      P2: [`${a}(x − ${b})`, pro(a, `x − ${b}`), [dif(`${a}x`, b), dif(a, `x − ${b}`), pro(`${a}x`, b)]]
    }[fam];
    const cond = fam === 'D1' || fam === 'P2' ? ` (x est un nombre plus grand que ${b})` : '';
    const last = { S: 'une addition', D: 'une soustraction', P: 'une multiplication' }[fam[0]];
    const explain = `La dernière opération est ${last} : c’est ${right.charAt(0).toLowerCase() + right.slice(1)}.`;
    const q = { prompt: `Quelle est la nature de l’expression ${expr} ?${cond}`, ...this._choices(right, wrongs), explain };
    const ops = ['Une addition', 'Une soustraction', 'Une multiplication'];
    q.subs = [
      { t: 'Quelle opération fait-on en dernier ?', choices: ops, right: 'SDP'.indexOf(fam[0]), e: `On termine par ${last}.` },
      { t: 'Déduis-en sa nature, avec ses termes ou facteurs.', choices: q.choices, right: q.answerIndex, e: explain }];
    return q;
  },

  // ---------- outils ----------
  _int(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  _r(v) { return Math.round(v * 100) / 100; },
  _v(v) { return this._n(this._r(v)); },
  _t(a, v = 'x') { return this._r(a) === 1 ? v : this._v(a) + v; },     // 1x s'écrit x
  // bonne réponse + les 3 premières mauvaises différentes
  _q(prompt, right, wrongs, explain) {
    const w = [...new Set(wrongs.map(String))].filter(x => x !== String(right)).slice(0, 3);
    return { prompt, ...this._choices(String(right), w), explain };
  },
  // si des mauvaises réponses coïncident, on complète : nombre voisin, ou expression décalée
  _sub(t, right, wrongs, e) {
    const r = String(right), n = Number(r.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
    const pads = Number.isFinite(n) ? [1, 2, 3, 4, 5].map(d => this._v(n + d).replace('-', '−')) : [`${r} + 10`, `${r} − 10`, `${r} + 20`];
    const q = this._q('', right, [...wrongs, ...pads], ''); return { t, choices: q.choices, right: q.answerIndex, e };
  },
  _last(t, q) { return { t, choices: q.choices, right: q.answerIndex, e: q.explain }; },
  _nums(v) { return [v + 1, v - 1, v + 2, v + 10, v - 2].filter(x => x > 0).map(x => this._v(x)); },
  _ab(as, bs) { let a, b; do { a = this._p(as); b = this._p(bs); } while (a === b); return [a, b]; },

  // ---------- c1 : suites de motifs (6e) ----------
  _motif(a, b) { return [a + b, 2 * a + b, 3 * a + b]; },
  _motifFig(a, b, obj) { return { m: 'draw', motif: { a, b, square: obj === 'carreaux', obj } }; },
  m1a() {
    const [a, b] = this._ab([2, 3, 4, 5, 6], [1, 2, 3, 4]), U = this._motif(a, b), R = 4 * a + b, obj = this._p(['carreaux', 'jetons', 'points']);
    const q = this._q(`Un motif compte ${U[0]}, puis ${U[1]}, puis ${U[2]} ${obj} aux étapes 1, 2 et 3. Combien à l’étape 4 ?`, R, [4 * (a + b), R - 1, R + 1], `On ajoute ${a} à chaque étape : ${U[2]} + ${a} = ${R}.`);
    q.figure = this._motifFig(a, b, obj);
    return q;
  },
  m1b() {
    const [a, b] = this._ab([2, 3, 4, 5], [1, 2, 3]), U = this._motif(a, b), n = this._p([10, 12, 15, 20, 25]), R = a * n + b;
    const obj = this._p(['carreaux', 'jetons', 'points']);
    const q = this._q(`Un motif compte ${U[0]}, puis ${U[1]}, puis ${U[2]} ${obj} aux étapes 1, 2 et 3. Combien à l’étape ${n} ?`, R, [(a + b) * n, a * n, a * (n - 1) + b, R + 1], `On a ${n} fois ${a}, plus la part fixe ${b} : ${a} × ${n} + ${b} = ${R}.`);
    q.subs = [this._sub('Combien ajoute-t-on à chaque étape ?', a, [b, a + b, U[0] + 1, a + 1], `${U[1]} − ${U[0]} = ${a}.`),
      this._sub('Quelle est la part fixe ?', b, [a, a + b, 0, b + 1], `${U[0]} − ${a} = ${b}.`), this._last(`Combien à l’étape ${n} ?`, q)];
    q.figure = this._motifFig(a, b, obj);
    return q;
  },
  e6(o) {
    const k = o.k;
    if (k === 1) return this.m1a();
    if (k === 2) { const a = this._int(3, 8), n = this._p([4, 5, 6]), R = a * n;
      return this._q(`Une suite compte ${a}, puis ${2 * a}, puis ${3 * a} bâtonnets aux étapes 1, 2 et 3. Combien à l’étape ${n} ?`, R, [R - a + 1, R + a, R - 1], `On calcule ${n} × ${a} = ${R}.`); }
    const [a, b] = this._ab([2, 3, 4, 5, 6], [1, 2, 3, 4]), U = this._motif(a, b), T = `${U[0]}, puis ${U[1]}, puis ${U[2]}`;
    if (k === 3) { const n = this._p([8, 10]), R = a * n + b;
      return this._q(`Des tables collées offrent ${T} places pour 1, 2 et 3 tables. Combien de places avec ${n} tables ?`, R, [(a + b) * n, a * n, a * (n - 1) + b, R + 1], `On calcule ${a} × ${n} + ${b} = ${R}.`); }
    if (k === 4) { const n = this._p([20, 30, 50]), R = a * n + b;
      return this._q(`Règle : on multiplie l’étape par ${a}, puis on ajoute ${b}. Combien à l’étape ${n} ?`, R, [(a + b) * n, a * n, a * n - b], `On calcule ${a} × ${n} + ${b} = ${R}.`); }
    if (k === 5) return this._q(`Une suite compte ${T} points. Quelle règle convient ?`, `Étape × ${a} + ${b}`, [`Étape × ${b} + ${a}`, `Étape × ${U[0]}`, `Étape + ${a}`], `On vérifie à l’étape 2 : 2 × ${a} + ${b} = ${U[1]}.`);
    if (k === 6) { const s = this._p([2, 3, 4, 5, 7]), d = this._int(3, 7), R = s + 4 * d;
      return this._q(`Quel nombre suit ? ${s} ; ${s + d} ; ${s + 2 * d} ; ${s + 3 * d}`, R, [R - 1, R + 1, s + 3 * d + s, R + d], `On ajoute ${d} à chaque fois : ${s + 3 * d} + ${d} = ${R}.`); }
    if (k === 7) { const n = this._int(5, 10), t = a * n + b;
      return this._q(`Règle : étape × ${a} + ${b}. À quelle étape obtient-on ${t} carreaux ?`, n, [n - 1, n + 1, n + 2], `On vérifie : ${a} × ${n} + ${b} = ${t}.`); }
    if (k === 8) return this._q(`Une suite compte ${T} segments. Chaque étape en ajoute ${a}. Quelle est la part fixe ?`, b, [a, U[0], 0, b + 1], `À l’étape 1 : ${U[0]} − ${a} = ${b}.`);
    if (k === 9 && Math.random() < 0.5) { const m = this._int(3, 9);   // une fois sur deux, la règle convient
      return this._q(`Une suite compte ${m}, puis ${2 * m}, puis ${3 * m} jetons. La règle « étape × ${m} » convient-elle ?`, 'Oui : elle convient aux étapes 1, 2 et 3',
        [`Non : à l’étape 2, elle donne ${m + 2}`, `Non : à l’étape 3, elle donne ${m + 3}`, `Non : il faut ajouter une part fixe de ${m}`], `On vérifie : 2 × ${m} = ${2 * m} et 3 × ${m} = ${3 * m}.`); }
    if (k === 9) return this._q(`Une suite compte ${T} jetons. La règle « étape × ${U[0]} » convient-elle ?`, `Non : à l’étape 2, elle donne ${2 * U[0]}`,
      [`Non : à l’étape 1, elle donne ${a}`, `Oui : à l’étape 1, elle donne ${U[0]}`, 'Oui : elle convient aux étapes 1, 2 et 3'], `À l’étape 2 : 2 × ${U[0]} = ${2 * U[0]}, mais il y a ${U[1]} jetons.`);
    const x = this._p([4, 6]), n = this._int(6, 15), V = this._motif(x, 2), R = x * n + 2;
    return this._q(`Tables collées : ${V[0]} places avec 1 table, ${V[1]} avec 2, ${V[2]} avec 3. Combien avec ${n} tables ?`, R, [(x + 2) * n, x * n, x * n + 4], `On calcule ${x} × ${n} + 2 = ${R}.`);
  },

  // ---------- c2 : produire une expression ----------
  p2a() {
    const [a, b] = this._ab([2, 3, 4, 5, 6], [2, 3, 4, 5, 7, 8]);
    const prompt = this._p([`Quelle expression désigne le produit de x par ${a}, augmenté de ${b} ?`,
      `Un cahier coûte ${a} € et une trousse ${b} €. Quel est le prix, en euros, de x cahiers et une trousse ?`,
      `On choisit x, on le multiplie par ${a}, puis on ajoute ${b}. Quelle expression obtient-on ?`]);
    return this._q(prompt, `${a} × x + ${b}`, [`${b} × x + ${a}`, `${a} × (x + ${b})`, `${a + b} × x`], `On multiplie x par ${a}, puis on ajoute ${b}.`);
  },
  p2b(o = {}) {
    const [a, b] = this._ab([2, 3, 4, 5, 6], [2, 3, 4, 5, 7]), v = o.v || this._p([1, 2, 3]);
    const prompt = v === 1 ? `On choisit x, on ajoute ${b}, puis on multiplie par ${a}. Quelle expression obtient-on ?`
      : v === 2 ? `Un rectangle a pour côtés ${a} et x + ${b}. Quelle expression donne son aire ?`
      : `On achète ${a} carnets. Chacun contient x tickets adultes et ${b} tickets enfants. Combien de tickets ?`;
    const q = this._q(prompt, `${a} × (x + ${b})`, [`${b} × (x + ${a})`, `${a} × x + ${b}`, `x + ${a} + ${b}`], `On écrit la somme x + ${b} entre parenthèses, puis on la multiplie par ${a}.`);
    q.subs = [this._sub(v === 1 ? `Qu’obtient-on après avoir ajouté ${b} ?` : 'Quelle somme doit-on d’abord écrire ?', `x + ${b}`, [`x + ${a}`, `${b} × x`, `x − ${b}`], `On ajoute ${b} à x.`),
      this._last(`On multiplie toute cette somme par ${a} : qu’écrit-on ?`, q)];
    return q;
  },

  // ---------- c3 : écriture simplifiée ----------
  s3a(o = {}) {
    const a = this._int(2, 9);
    if (o.e) { const [u, w] = this._p([['x', 'y'], ['a', 'b'], ['n', 'm']]); return this._q(`Écris plus simplement : ${a} × ${u} × ${u} + 1 × ${w}.`, `${a}${u}² + ${w}`, [`${2 * a}${u} + ${w}`, `${a}${u}²${w}`, `${a}${u}³ + ${w}`], `${u} × ${u} s’écrit ${u}², et 1 × ${w} s’écrit ${w}.`); }
    const [u, w] = this._p([['x', 'y'], ['a', 'b'], ['n', 'm']]);
    return this._q(`Écris plus simplement : ${u} × ${a} + 1 × ${w}.`, `${a}${u} + ${w}`, [`${u} + ${a}${w}`, `${a}${u}${w}`, `${a}${u} + ${a}${w}`], `On place ${a} devant ${u}, et 1 × ${w} s’écrit ${w}.`);
  },
  s3b() {
    const [a, b] = this._ab([2, 3, 4, 5, 6], [2, 3, 4, 5, 7]), v = this._p([1, 2, 3]), p = v === 2 ? '³' : '²', op = v === 2 ? '²' : '³';
    const long = `${a} × x × x${v === 2 ? ' × x' : ''}`, tail = v === 3 ? `${b}x` : `${b}(x + 1)`, first = `${a}x${p}`;
    const wrongs = [`${(v === 2 ? 3 : 2) * a}x + ${tail}`, `${a}x${op} + ${tail}`, v === 3 ? `${first} + x + ${b}` : `${first} + ${b}x + 1`];
    const q = this._q(`Écris plus simplement : ${long} + ${v === 3 ? `x × ${b}` : `${b} × (x + 1)`}.`, `${first} + ${tail}`, wrongs, `x${p} remplace les x multipliés entre eux, et on supprime les autres signes de multiplication.`);
    q.subs = [this._sub(`Comment s’écrit ${long} ?`, first, [`${(v === 2 ? 3 : 2) * a}x`, `${a}x${op}`, `${a} + x${p}`], `On écrit ${first}.`), this._last('Quelle est l’écriture complète ?', q)];
    return q;
  },

  // ---------- c4 : substitution ----------
  v4a() {
    const v = this._p([1, 2, 3]);
    const a = this._p(v === 2 ? [2, 4, 6] : [2, 3, 4, 5, 6]), b = this._p(v === 2 ? [1, 3, 5] : [3, 4, 5, 7, 8]), x = this._p(v === 2 ? [0.5, 1.5, 2.5, 3.5] : [2, 3, 4, 5, 6]), R = this._r(a * x + b), X = this._v(x);
    const prompt = v === 3 ? `Un abonnement coûte ${a}x + ${b} euros pour x mois. Quel est le coût pour x = ${X} ?` : `Calcule la valeur de ${a}x + ${b} pour x = ${X}.`;
    const w = [a + x + b, (a + b) * x, a * x, Number.isInteger(x) ? a * 10 + x + b : R + 2, R + 1].map(n => this._v(n));
    return this._q(prompt, this._v(R), w, `On calcule ${a} × ${X} + ${b} = ${this._v(R)}.`);
  },
  v4b() {
    const a = this._p([2, 3, 4]), b = this._p([1, 3, 5, 7]), x = this._int(2, 5), R = a * x * x + b;
    const prompt = this._p([`Calcule la valeur de ${a}x² + ${b} pour x = ${x}.`, `L’aire d’une figure vaut ${a}x² + ${b}, en cm². Calcule-la pour x = ${x}.`, `Un score vaut ${a}x² + ${b} points au niveau x. Calcule-le pour x = ${x}.`]);
    const q = this._q(prompt, R, [2 * a * x + b, (a * x) ** 2 + b, a + x * x + b, a * x * x, a * x + b, R + 1], `x² = ${x * x}, puis ${a} × ${x * x} + ${b} = ${R}.`);
    q.subs = [this._sub(`Combien vaut x² pour x = ${x} ?`, x * x, [2 * x, x + 2, x * x + 1, 10 * x + 2], `${x} × ${x} = ${x * x}.`), this._last(`Combien vaut ${a}x² + ${b} ?`, q)];
    return q;
  },

  // ---------- c5 : tester une égalité ----------
  _val(g, d) { return `${g} à gauche, ${d} à droite`; },
  _test(prompt, G, D) {
    const ok = G === D, v = (x, y) => (x === y ? 'Vraie : ' : 'Fausse : ') + this._val(x, y);
    const wrongs = ok ? [v(G + 2, G + 2), v(G, G + 2), v(G - 2, G)] : [v(G, G), v(D, D), v(G + 2, D), v(D + 2, D + 2), v(G, D + 1)];
    return this._q(prompt, v(G, D), wrongs, `À gauche on trouve ${G}, à droite ${D} : l’égalité est ${ok ? 'vraie' : 'fausse'}.`);
  },
  t5a() {
    const sq = Math.random() < 1 / 3, ok = Math.random() < 0.5, C = this._p([2, 3]);
    for (;;) {
      const A = this._int(4, 6), x = this._int(2, 5), b = this._int(1, 4), G = sq ? x * x + b : A * x + b, d = G - C * x + (ok ? 0 : this._int(2, 4));
      if (d > 0) return this._test(`L’égalité ${sq ? 'x²' : `${A}x`} + ${b} = ${C}x + ${d} est-elle vraie pour x = ${x} ?`, G, C * x + d);
    }
  },
  t5b() {
    const ok = Math.random() < 0.5;
    for (;;) {
      const A = this._p([2, 3, 4]), b = this._p([2, 3, 4]), C = this._p([2, 3]), x = this._int(2, 5), G = A * (x + b), d = G - C * x + (ok ? 0 : this._p([2, 3])), M = C * x + d;
      if (d <= 0) continue;
      const q = this._test(this._p([`L’égalité ${A}(x + ${b}) = ${C}x + ${d} est-elle vraie pour x = ${x} ?`,
        `Deux programmes donnent ${A}(x + ${b}) et ${C}x + ${d}. L’égalité est-elle vraie pour x = ${x} ?`]), G, M);
      q.subs = [this._sub(`Que vaut ${A}(x + ${b}) ?`, G, [A * x + b, A + x + b, G + 1, G + 2], `${A} × (${x} + ${b}) = ${G}.`),
        this._sub(`Que vaut ${C}x + ${d} ?`, M, [C + x + d, (C + d) * x, M + 1, M + 2], `${C} × ${x} + ${d} = ${M}.`), this._last('L’égalité est-elle vraie ?', q)];
      return q;
    }
  },

  // ---------- c7 : réduire ----------
  r7a() {
    const v = this._p([1, 2, 3]), t = (k, p = '') => this._t(k) + p;
    let a, b;
    if (v === 1) [a, b] = [this._int(2, 7), this._int(1, 5)];
    else if (v === 2) [a, b] = this._ab([1.2, 2.4, 3.5, 5.2], [1.3, 2.1, 3.4, 4.5]);
    else [a, b] = [this._int(6, 9), this._int(1, 4)];
    const R = this._r(v === 3 ? a - b : a + b), op = v === 3 ? '−' : '+';
    const wrongs = v === 3 ? [t(a + b), this._v(R), t(R, '²'), t(R + 1)] : [t(a * b), t(Math.abs(a - b)), t(R, '²'), t(R + 1), t(R - 1)];
    const q = this._q(`Réduis : ${t(a)} ${op} ${t(b)}.`, t(R), wrongs, `On calcule avec les nombres devant x : ${this._v(a)} ${op} ${this._v(b)} = ${this._v(R)}.`);
    q.hint = { a, b, op };   // indices de la réponse écrite
    return q;
  },
  r7b() {
    let a, b, c, d;
    do { a = this._int(2, 5); b = this._int(1, 4); c = this._int(2, 5); d = this._int(1, 4); } while (b === c);
    const e = `${a}x + ${c} + ${this._t(b)} + ${d}`, R = `${a + b}x + ${c + d}`;
    const prompt = this._p([`Réduis : ${e}.`, `Un quadrilatère a pour côtés ${a}x, ${c}, ${this._t(b)} et ${d}. Écris son périmètre, puis réduis l’expression.`, `On paie ${a}x + ${c} euros le matin et ${this._t(b)} + ${d} euros le soir. Écris la dépense totale, puis réduis l’expression.`]);
    const q = this._q(prompt, R, [`${a + c}x + ${b + d}`, `${a + b + c + d}x`, `${a + b}x² + ${c + d}`], `${a}x + ${this._t(b)} = ${a + b}x et ${c} + ${d} = ${c + d}.`);
    q.subs = [this._sub(`Que vaut ${a}x + ${this._t(b)} ?`, `${a + b}x`, [`${a * b + 1}x`, `${a + b}x²`, `${a + b + 1}x`], `${a} + ${b} = ${a + b}.`), this._last('Quelle est l’expression réduite ?', q)];
    return q;
  },

  // ---------- c8 : développer ----------
  d8a() {
    const v = this._p([1, 2, 3]);
    let k, b;
    do { k = this._int(2, 7); b = this._p([2, 3, 4, 5, 8]); } while (k === 2 && b === 2);
    const e = v === 3 ? `(x + ${b}) × ${k}` : `${k}(x ${v === 2 ? '−' : '+'} ${b})`, s = v === 2 ? '−' : '+';
    const wrongs = v === 2 ? [`${k}x − ${b}`, `${k}x + ${k * b}`, `x − ${k * b}`] : [`${k}x + ${b}`, `${k}x + ${k + b}`, `${k + k * b}x`];
    return this._q(`Développe : ${e}.`, `${k}x ${s} ${k * b}`, wrongs, `${k} × x = ${k}x et ${k} × ${b} = ${k * b}, donc on obtient ${k}x ${s} ${k * b}.`);
  },
  d8b(o = {}) {
    let k, a, b;
    do { k = this._int(2, 6); a = this._int(2, 4); b = this._int(2, 5); } while (k === 2 && b === 2);
    const v = o.v || this._p([1, 2, 3]), s = v === 2 ? '−' : '+', K = k * a, kb = k * b;
    const prompt = v === 3 ? `Un rectangle a pour côtés ${k} et ${a}x + ${b}. Écris son aire, puis développe l’expression.` : `Développe : ${k}(${a}x ${s} ${b}).`;
    const wrongs = v === 2 ? [`${K}x − ${b}`, `${K}x + ${kb}`, `${a}x − ${kb}`] : [`${K}x + ${b}`, `${a}x + ${kb}`, `${K + kb}x`];
    const q = this._q(prompt, `${K}x ${s} ${kb}`, wrongs, `${k} × ${a}x = ${K}x et ${k} × ${b} = ${kb}.`);
    q.subs = [this._sub(`Que vaut ${k} × ${a}x ?`, `${K}x`, [`${k + a}x`, `${a}x`, `${K}x²`], `${k} × ${a} = ${K}.`), this._last('Quelle est l’expression développée ?', q)];
    return q;
  },

  // ---------- c9 : factoriser ----------
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  f9a() {
    const v = this._p([1, 2, 3]);
    if (v === 3) { const k = this._int(2, 9); return this._q(`Factorise : ${k}x + ${k}.`, `${k}(x + 1)`, [`${k}(x + ${k})`, `${k}(x − 1)`, `${k}x`], `${k}x + ${k} = ${k} × x + ${k} × 1.`); }
    let a, b;
    do { a = this._p([1, 2, 3]); b = this._p([2, 3, 5]); } while (this._gcd(a, b) !== 1);
    const k = this._int(2, 6), s = v === 2 ? '−' : '+', o = v === 2 ? '+' : '−', ax = this._t(a), K = this._t(k * a);
    const wrongs = v === 2 ? [`${k}(${ax} − ${k * b})`, `${k}(${ax} ${o} ${b})`, `${k}(${K} − ${b})`] : [`${k}(${ax} + ${k * b})`, `${k}(${K} + ${b})`, `${k * a + k * b}x`];
    return this._q(`Factorise ${K} ${s} ${k * b} par ${k}.`, `${k}(${ax} ${s} ${b})`, wrongs, `On écrit ${k} × ${ax} ${s} ${k} × ${b}.`);
  },
  f9b() {
    const [a, b] = this._p([[2, 3], [2, 5], [3, 5]]), k = this._int(3, 7), v = this._p([1, 2, 3]), s = v === 2 ? '−' : '+', o = v === 2 ? '+' : '−', K = `${k * a}x`;
    const prompt = v === 3 ? `Un périmètre vaut ${K} + ${k * b}. Factorise cette expression au maximum.` : `Factorise au maximum : ${K} ${s} ${k * b}.`;
    const q = this._q(prompt, `${k}(${a}x ${s} ${b})`, [`${k}(${a}x ${s} ${k * b})`, `${k}(${K} ${s} ${b})`, `${k}(${a}x ${o} ${b})`], `Le plus grand facteur commun est ${k} : ${k} × ${a}x ${s} ${k} × ${b}.`);
    q.subs = [this._sub(`Quel est le plus grand facteur commun à ${k * a} et ${k * b} ?`, k, [1, k * a, k * b], `${k * a} = ${k} × ${a} et ${k * b} = ${k} × ${b}.`), this._last(`Comment factorise-t-on par ${k} ?`, q)];
    return q;
  },

  // ---------- c10 : contre-exemple ----------
  k10a(o = {}) {
    const v = o.v || this._p([1, 2, 3]);
    if (v === 3) {
      const r = this._p([1, 3, 5, 7]), w = this._mix([0, 2, 4, 6, 8]).slice(0, 3);
      return this._q('« Pour tout entier n, n² + 1 est impair. » Quelle valeur est un contre-exemple ?', `n = ${r}`, w.map(x => `n = ${x}`), `${r}² + 1 = ${r * r + 1} : ce nombre est pair.`);
    }
    const k = this._int(v === 1 ? 2 : 3, 9), x = k + 1;
    if (v === 1) return this._q(`« Pour tout x, x² = ${k}x. » Quelle valeur est un contre-exemple ?`, `x = ${x}`, ['x = 0', `x = ${k}`, 'Aucune'], `${x}² = ${x * x}, mais ${k} × ${x} = ${k * x}.`);
    return this._q(`« Pour tout x, x² + ${k} = ${k + 1}x. » Quelle valeur est un contre-exemple ?`, `x = ${x}`, ['x = 1', `x = ${k}`, 'Aucune'], `On trouve ${x * x + k} à gauche et ${(k + 1) * x} à droite.`);
  },
  k10b() {
    const k = this._int(2, 5), b = this._int(2, 4), x = this._int(2, 4), v = this._p(['dist', 'square', 'sum', 'trueDist', 'trueSum']);
    const [L, R, G, D] = {
      dist: [`${k}(x + ${b})`, `${k}x + ${b}`, k * (x + b), k * x + b], trueDist: [`${k}(x + ${b})`, `${k}x + ${k * b}`, k * (x + b), k * x + k * b],
      square: [`(x + ${b})²`, `x² + ${b * b}`, (x + b) ** 2, x * x + b * b], sum: [`${k} + ${b}x`, `${k + b}x`, k + b * x, (k + b) * x], trueSum: [`${k}x + ${b}x`, `${k + b}x`, (k + b) * x, (k + b) * x]
    }[v];
    const same = G === D, A = ['C’est un contre-exemple : l’affirmation est fausse', 'Pas un contre-exemple : on ne peut pas conclure', 'Cet essai prouve qu’elle est vraie', 'Les membres diffèrent, mais elle reste vraie'];
    const right = A[same ? 1 : 0];
    const q = this._q(`On affirme : « Pour tout x, ${L} = ${R}. » Teste avec x = ${x}.`, right, A.filter(t => t !== right), same ? `Les deux membres valent ${G}. Un essai ne prouve rien.` : `On trouve ${G} et ${D} : x = ${x} réfute l’affirmation.`);
    q.subs = [this._sub(`Que vaut ${L} pour x = ${x} ?`, G, this._nums(G), `On trouve ${G}.`), this._sub(`Que vaut ${R} pour x = ${x} ?`, D, this._nums(D), `On trouve ${D}.`), this._last('Que peux-tu conclure ?', q)];
    return q;
  },

  // ---------- c11 : démontrer ----------
  g11a() {
    const k = this._int(2, 7), b = this._int(1, 4), e = `${k}n + ${k * b}`;
    const prompt = this._p([`Un calcul donne ${e}, avec n entier. Quelle écriture prouve que c’est un multiple de ${k} ?`,
      `Un périmètre vaut ${e}, avec n entier. Quelle écriture montre que c’est un multiple de ${k} ?`, `Un programme donne ${e}, avec n entier. Quelle écriture prouve qu’il est divisible par ${k} ?`]);
    return this._q(prompt, `${k}(n + ${b})`, [`${k}(n + ${k * b})`, `${k}(n − ${b})`, `${k + k * b}n`], `${e} = ${k}(n + ${b}) : c’est un multiple de ${k}.`);
  },
  g11b() {
    const k = this._int(2, 6), b = this._int(2, 5), kb = k * b, e = `${k}(x + ${b}) − ${kb}`;
    const prompt = this._p([`On ajoute ${b} à x, on multiplie par ${k}, puis on soustrait ${kb}. Qu’obtient-on toujours ?`, `Que vaut toujours ${e} ?`, `Un jeu donne ${e} points pour une mise x. Combien obtient-on toujours ?`]);
    const q = this._q(prompt, `${k}x`, [`${k}x + ${b}`, `${k}x + ${2 * kb}`, `${kb}`], `${e} = ${k}x + ${kb} − ${kb} = ${k}x.`);
    q.subs = [this._sub(`Développe ${k}(x + ${b}).`, `${k}x + ${kb}`, [`${k}x + ${b}`, `x + ${kb}`, `${k}x + ${k + b}`], `${k} × x + ${k} × ${b}.`), this._last(`On soustrait ${kb} : que reste-t-il ?`, q)];
    return q;
  },

  // ---------- 4e : relatifs et x² ----------
  // liste de [coefficient, puissance] → « −2x² + 3x − 5 » (les coefficients nuls disparaissent)
  _p4(terms) {
    const out = terms.filter(t => t[0]).map(([c, p], i) => {
      const a = Math.abs(c), body = (p && a === 1 ? '' : a) + (p === 2 ? 'x²' : p === 1 ? 'x' : '');
      return (c < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : '')) + body;
    });
    return out.join('') || '0';
  },
  _neg() { return -this._int(2, 6); },
  // c12 : produit de deux termes en x
  w12a() {
    const a = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5]), b = a > 0 ? this._neg() : this._p([-5, -4, -3, -2, 2, 3, 4, 5, 6]), k = a * b, P = c => (c < 0 ? `(${this._p4([[c, 1]])})` : this._p4([[c, 1]]));
    return this._q(`Calcule : ${this._p4([[a, 1]])} × ${P(b)}.`, this._p4([[k, 2]]), [this._p4([[k, 1]]), this._p4([[a + b, 2]]), this._p4([[-k, 2]]), this._p4([[a + b, 1]])],
      `On multiplie les nombres : ${this._p4([[a, 0]])} × ${b < 0 ? `(${this._p4([[b, 0]])})` : b} = ${this._p4([[k, 0]])}. Puis les lettres : x × x = x². On obtient ${this._p4([[k, 2]])}.`);
  },
  // c12 : réduire par familles
  w12b() {
    let a, b, c, d, e;
    do { a = this._int(2, 6); c = this._p([-4, -3, -2, -1, 2, 3]); b = this._neg(); d = this._int(2, 7); e = this._p([-7, -5, -3, 4, 6]); } while (!(a + c) || !(b + d) || a + c === b + d);
    const s = a + c, t = b + d, P = l => this._p4(l), R = P([[s, 2], [t, 1], [e, 0]]);
    const q = this._q(`Réduis : ${P([[a, 2], [b, 1], [c, 2], [d, 1], [e, 0]])}.`, R, [P([[a - c, 2], [t, 1], [e, 0]]), P([[s, 2], [b - d, 1], [e, 0]]), P([[s + t, 2], [e, 0]]), P([[s, 2], [t, 1], [-e, 0]])], `Termes en x² : ${P([[a, 2], [c, 2]])} = ${P([[s, 2]])}. Termes en x : ${P([[b, 1], [d, 1]])} = ${P([[t, 1]])}. On obtient ${R}.`);
    q.subs = [this._sub(`Que donnent les termes en x² ?`, P([[s, 2]]), [P([[a - c, 2]]), P([[s + 1, 2]]), P([[s, 1]]), P([[-s, 2]])], `${P([[a, 2], [c, 2]])} = ${P([[s, 2]])}.`),
      this._sub(`Que donnent les termes en x ?`, P([[t, 1]]), [P([[b - d, 1]]), P([[-t, 1]]), P([[t, 2]]), P([[t + 1, 1]])], `${P([[b, 1], [d, 1]])} = ${P([[t, 1]])}.`),
      this._last('Quelle est l’expression réduite ?', q)];
    return q;
  },
  // c13 : supprimer des parenthèses
  w13a() {
    const a = this._int(2, 9), b = this._int(2, 9), [s, t] = this._p([[1, -1], [-1, 1], [1, 1]]), P = (x, y) => this._p4([[x, 1], [y, 0]]);
    return this._q(`Supprime les parenthèses : −(${P(s * a, t * b)}).`, P(-s * a, -t * b), [P(-s * a, t * b), P(s * a, t * b), P(s * a, -t * b)], 'Après le signe moins, on prend l’opposé de chaque terme.');
  },
  w13b() {
    const a = this._int(7, 12), b = this._int(2, 5), c = this._int(2, 9), [m, t] = this._p([[-1, 1], [-1, -1], [1, -1]]), P = (x, y) => this._p4([[x, 1], [y, 0]]);
    const inner = P(b, t * c), e = `${a}x ${m < 0 ? '−' : '+'} (${inner})`, k = a + m * b, n = m * t * c, open = this._p4([[a, 1], [m * b, 1], [n, 0]]);
    const q = this._q(`Réduis : ${e}.`, P(k, n), [P(k, -n), P(a - m * b, n), P(a - m * b, -n)], `On écrit ${open}, puis on réduit : ${P(k, n)}.`);
    q.subs = [this._sub('Quelle écriture obtient-on sans parenthèses ?', open, [this._p4([[a, 1], [m * b, 1], [-n, 0]]), this._p4([[a, 1], [-m * b, 1], [n, 0]]), this._p4([[a, 1], [-m * b, 1], [-n, 0]])], m < 0 ? 'Après le signe moins, chaque terme change de signe.' : 'Après le signe plus, les signes sont gardés.'),
      this._last('Quelle est l’expression réduite ?', q)];
    return q;
  },
  // c14 : développer avec un facteur négatif ou littéral
  w14a() {
    const k = this._neg(), a = this._int(2, 5), b = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), P = (x, y) => this._p4([[x, 1], [y, 0]]);
    return this._q(`Développe : ${this._v(k).replace('-', '−')}(${P(a, b)}).`, P(k * a, k * b), [P(k * a, -k * b), P(k * a, b), P(k * a + k * b, 0), P(-k * a, k * b)],
      `${this._p4([[k, 0]])} × ${P(a, 0)} = ${P(k * a, 0)} et ${this._p4([[k, 0]])} × ${b < 0 ? `(${this._p4([[b, 0]])})` : b} = ${this._p4([[k * b, 0]])}. On obtient ${P(k * a, k * b)}.`);
  },
  w14b() {
    const k = this._p([-4, -3, -2, 2, 3, 4]), a = this._int(2, 5), b = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), P = l => this._p4(l), R = P([[k * a, 2], [k * b, 1]]), K = P([[k, 1]]);
    const q = this._q(`Développe : ${K}(${P([[a, 1], [b, 0]])}).`, R, [P([[k * a, 2], [-k * b, 1]]), P([[k * a, 1], [k * b, 1]]), P([[k * a, 2], [k * b, 0]]), P([[-k * a, 2], [k * b, 1]])], `${K} × ${P([[a, 1]])} = ${P([[k * a, 2]])} et ${K} × ${b < 0 ? `(${P([[b, 0]])})` : b} = ${P([[k * b, 1]])}. On obtient ${R}.`);
    q.subs = [this._sub(`Premier produit : ${K} par ${P([[a, 1]])} ?`, P([[k * a, 2]]), [P([[k * a, 1]]), P([[k + a, 2]]), P([[-k * a, 2]])], 'On multiplie les nombres, puis les lettres.'),
      this._sub(`Second produit : ${K} par ${b < 0 ? `(${P([[b, 0]])})` : b} ?`, P([[k * b, 1]]), [P([[-k * b, 1]]), P([[k * b, 0]]), P([[k + b, 1]]), P([[k * b, 2]])], 'On garde la lettre x et on applique la règle des signes.'),
      this._last('Quelle est l’expression développée ?', q)];
    return q;
  },

  // ---------- 4e : factoriser (facteur en x, facteur négatif) ----------
  _bin(a, b, v = 'x') { return this._p4([[a, 1], [b, 0]]).replace(/x/g, v); },
  _coprime(as, bs) { let a, b; do { a = this._p(as); b = this._p(bs); } while (this._gcd(a, b) !== 1); return [a, b]; },
  w15a() {
    const v = this._p([1, 2, 3, 4]), s = this._p([1, -1]), F = (k, inner) => `${k}(${inner})`, B = (a, b) => this._bin(a, b);
    if (v === 3) { const e = this._p4([[1, 2], [s, 1]]);
      return this._q(`Factorise ${e}.`, F('x', B(1, s)), [F('x', s < 0 ? 'x − x' : 'x + x'), F('x', B(1, -s)), F('x', B(-1, s)), F('2x', B(1, s))], `${e} = x × x ${s < 0 ? '−' : '+'} x × 1.`); }
    const [a, b] = v === 2 ? [1, this._int(2, 9)] : this._coprime([2, 3, 4, 5, 7], [2, 3, 5, 7, 9]), k = v === 4 ? this._p([2, 3, 5]) : 1, K = k === 1 ? 'x' : `${k}x`;
    const e = this._p4([[k * a, 2], [s * k * b, 1]]), R = F(K, B(a, s * b));
    const wrongs = v === 4 ? [F(K, B(a, s * k * b)), F(K, `${this._p4([[a, 1]])} ${s < 0 ? '−' : '+'} ${b}x`), F(K, B(a, -s * b)), F(`${k}x²`, B(a, s * b))]
      : [F('x', `${this._p4([[a, 1]])} ${s < 0 ? '−' : '+'} ${b}x`), a === 1 ? F('x', B(a, -s * b)) : F(`${a}x`, B(1, s * b)), F('x', this._v(a) + (s < 0 ? ' − ' : ' + ') + b), F('x²', B(a, s * b))];
    return this._q(v === 4 ? `Factorise au maximum : ${e}.` : `Factorise ${e}.`, R, wrongs, `Le facteur commun est ${K} : on vérifie en développant ${R}.`);
  },
  w15b() {
    const [a, b] = this._coprime([2, 3, 4, 5], [1, 2, 3, 5, 7]), k = this._int(2, 6), s = this._p([1, -1]), F = (x, y) => `−${k}(${this._bin(x, y)})`;
    const e = this._bin(-k * a, s * k * b), R = F(a, -s * b);
    const q = this._q(`Factorise ${e} par −${k}.`, R, [F(a, s * b), F(-a, -s * b), F(a, -s * k * b), F(k * a, -s * b)], `On vérifie : ${R} = ${e}.`);
    const P = (c, p) => this._p4([[c, p]]);
    q.subs = [this._sub(`−${k} fois quoi donne ${P(-k * a, 1)} ?`, P(a, 1), [P(-a, 1), P(k * a, 1), P(a + 1, 1)], `−${k} × ${P(a, 1)} = ${P(-k * a, 1)}.`),
      this._sub(`−${k} fois quoi donne ${P(s * k * b, 0)} ?`, P(-s * b, 0), [P(s * b, 0), P(-s * k * b, 0), P(-s * (b + 1), 0)], `−${k} × ${-s * b < 0 ? `(${P(-s * b, 0)})` : P(-s * b, 0)} = ${P(s * k * b, 0)}.`),
      this._last('Quelle est l’expression factorisée ?', q)];
    return q;
  },

  // ---------- 4e : démontrer ----------
  w16a(o = {}) {
    let k, m, a, b;
    do { k = this._int(3, 7); m = this._int(2, 5); a = this._int(2, 6); b = this._int(2, 6); } while (k <= m || k * a === m * b);
    const e = `${k}(x − ${a}) − ${m}(x − ${b})`, c = k - m, d = m * b - k * a, P = (x, y) => this._bin(x, y);
    return this._q(o.prog ? `Programme A : ${e}. Quel programme donne toujours le même résultat ?` : `Développe et réduis pour prouver : ${e} est toujours égal à…`,
      P(c, d), [P(c, -m * b - k * a), P(k + m, -k * a - m * b), P(c, -d), P(c, b - a)], `On obtient ${P(k, -k * a)} puis ${P(-m, m * b)} : au total ${P(c, d)}.`);
  },
  w16b() {
    let p, q, a, b, g;
    do { p = this._int(1, 4); q = this._int(1, 4); a = this._int(0, 7); b = this._int(1, 9); g = this._gcd(p + q, a + b); } while (g < 2);
    const N = (x, y) => this._bin(x, y, 'n'), e = `${a ? `(${N(p, a)})` : N(p, 0)} + (${N(q, b)})`, s = p + q, t = a + b, m = s / g, r = t / g;
    const R = `${g}(${N(m, r)}) : multiple de ${g}`;
    const Q = this._q(`n est un nombre entier. Que prouve ${e} ?`, R, [`${g}(${N(m, t)}) : multiple de ${g}`, `${g}(${N(m, r + 1)}) : multiple de ${g}`, `${s + t}n : multiple de ${s + t}`, `${g}(${N(m, -r)}) : multiple de ${g}`], `${e} = ${N(s, t)} = ${g}(${N(m, r)}).`);
    Q.subs = [this._sub(`Réduis ${e}.`, N(s, t), [N(s + t, 0), N(s, a * b + 1), N(p * q + 1, t), N(s, t + 1)], `On réduit : ${N(s, t)}.`),
      this._sub(`Factorise ${N(s, t)} par ${g}.`, `${g}(${N(m, r)})`, [`${g}(${N(m, t)})`, `${g}(${N(s, r)})`, `${g}(${N(m, r + 1)})`], `${g} × ${N(m, 0)} = ${N(s, 0)} et ${g} × ${r} = ${t}.`),
      this._last('Que peut-on conclure ?', Q)];
    return Q;
  },
  // Évaluation de 4e : modèles E4-1 à E4-10
  e4(o) {
    const k = o.k, P = l => this._p4(l);
    if (k === 2) { const q = this.v4b(); delete q.subs; return q; }    // 5e : substitution
    if (k === 4) { const q = this.steps(); delete q.subs; return q; }  // 5e : somme, différence ou produit
    if (k === 1) { const v = this._p([1, 2, 3, 4]); if (v > 2) { const q = this.w12b(); delete q.subs; return q; } if (v === 1) return this.w12a(); const a = this._neg(), b = this._p([-6, -5, -4, -3, 3, 4, 5, 6]), r = a * b;
      return this._q(`Calcule : ${P([[a, 1]])} × ${b < 0 ? `(${P([[b, 0]])})` : b}.`, P([[r, 1]]), [P([[-r, 1]]), P([[r, 2]]), P([[a + b, 1]]), P([[r, 0]])], `On multiplie les nombres et on garde x : ${P([[r, 1]])}.`); }
    if (k === 3 && Math.random() < 0.5) { let q; do { q = this.w13b(); } while (!q.prompt.includes('− (')); delete q.subs; return q; }
    if (k === 3) { const a = this._int(6, 11), b = this._int(2, 9), c = this._int(2, 5), d = this._int(2, 9), s = this._p([1, -1]), e = `(${P([[a, 1], [b, 0]])}) ${s < 0 ? '−' : '+'} (${P([[c, 1], [-d, 0]])})`;
      const X = a + s * c, Y = b - s * d, R = this._bin(X, Y);
      return this._q(`Réduis : ${e}.`, R, [this._bin(X, b + s * d), this._bin(a - s * c, Y), this._bin(X, -Y), this._bin(X, Y + 1)], `On écrit ${this._p4([[a, 1], [b, 0], [s * c, 1], [-s * d, 0]])}, puis on réduit : ${R}.`); }
    if (k === 5) return this.w14a();
    if (k === 6) { const a = this._int(2, 4), b = this._int(2, 4), c = this._int(2, 6), d = this._int(2, 9), X = a * b, Y = a * c - d;
      if (!Y) return this.e4(o);
      return this._q(`Développe puis réduis : ${a}x(${b}x + ${c}) − ${d}x.`, P([[X, 2], [Y, 1]]), [P([[X, 2], [a * c + d, 1]]), P([[X, 2], [c - d, 1]]), P([[X + Y, 1]]), P([[X, 2], [-Y, 1]])], `${a}x(${b}x + ${c}) = ${P([[X, 2], [a * c, 1]])}, puis on retire ${d}x.`); }
    if (k === 7) { const q = this.w15b(); delete q.subs; return q; }
    if (k === 8) return this.w15a();
    if (k === 9) return this.w16a({ prog: true });
    const q = this.w16b(); delete q.subs; return q;
  },

  // ---------- 3e : double distributivité, identités, choix de la forme ----------
  _q3(a, b, c, v = 'x') { return this._p4([[a, 2], [b, 1], [c, 0]]).replace(/x/g, v); },   // ax² + bx + c
  _four(a, b, c, d) { return this._p4([[a * c, 2], [a * d, 1], [b * c, 1], [b * d, 0]]); },   // (ax + b)(cx + d) : les quatre produits, avant de réduire
  _nz(a, b) { let v; do { v = this._int(a, b); } while (!v); return v; },
  _f(a, b, v) { return `(${this._bin(a, b, v)})`; },
  y17a() {
    let a, b; do { a = this._int(1, 9); b = this._int(1, 9); } while (a === 2 && b === 2);
    const Q = (m, n) => this._q3(1, m, n), R = Q(a + b, a * b);
    return this._q(`Développe et réduis : ${this._f(1, a)}${this._f(1, b)}.`, R, [Q(0, a * b), Q(a + b, a + b), Q(a * b, a + b), this._bin(2, a + b), Q(a + b + 1, a * b)], `Les quatre produits : ${this._four(1, a, 1, b)}. On réduit : ${R}.`);
  },
  y17b() {
    let a, b, c, d; do { a = this._int(1, 3); c = this._int(1, 3); b = this._nz(-6, 6); d = this._nz(-6, 6); } while ((b > 0 && d > 0) || !(a * d + b * c) || b * c === a * d);
    const Q = this._q3.bind(this), R = Q(a * c, a * d + b * c, b * d), e = `${this._f(a, b)}${this._f(c, d)}`;
    const q = this._q(`Développe et réduis : ${e}.`, R, [Q(a * c, a * d + b * c, -b * d), Q(a * c, a * d - b * c, b * d), Q(a * c, 0, b * d), Q(0, a * c + a * d + b * c, b * d)], `Les quatre produits : ${this._four(a, b, c, d)}. On réduit : ${R}.`);
    const A = this._bin(a, 0), B = b < 0 ? `(${this._bin(0, b)})` : this._bin(0, b);
    q.subs = [this._sub(`Que donne ${A} × ${this._f(c, d)} ?`, Q(a * c, a * d, 0), [Q(a * c, -a * d, 0), Q(a * c, d, 0), Q(0, a * c + a * d, 0)], 'On distribue le premier terme.'),
      this._sub(`Que donne ${B} × ${this._f(c, d)} ?`, Q(0, b * c, b * d), [Q(0, b * c, -b * d), Q(0, -b * c, b * d), Q(0, b * c, d), Q(0, b * c + 1, b * d), Q(0, b * c, b * d + 1)], 'On distribue le second terme, avec son signe.'),
      this._last('Quelle est l’expression réduite ?', q)];
    return q;
  },
  _carre(a, b) { return `${this._f(a, b)}²`; },
  y18a() {
    const a = this._int(1, 5), b = this._int(1, 9), Q = this._q3.bind(this), R = Q(a * a, 2 * a * b, b * b);
    return this._q(`Développe : ${this._carre(a, b)}.`, R, [Q(a * a, 0, b * b), Q(a * a, a * b, b * b), Q(a, 2 * a * b, b * b), Q(a * a, 2 * a * b, 2 * b), Q(a * a, 2 * a * b + 1, b * b)], `Double produit : 2 × ${this._bin(a, 0)} × ${b} = ${this._bin(2 * a * b, 0)}. On obtient ${R}.`);
  },
  y18b() {
    const a = this._int(1, 5), b = this._int(2, 9), Q = this._q3.bind(this), R = Q(a * a, -2 * a * b, b * b);
    const q = this._q(`Développe : ${this._carre(a, -b)}.`, R, [Q(a * a, 0, -b * b), Q(a * a, -2 * a * b, -b * b), Q(a, -2 * a * b, b * b), Q(a * a, -a * b, b * b), Q(a * a, 2 * a * b, b * b)], `Double produit : 2 × ${this._bin(a, 0)} × ${b} = ${this._bin(2 * a * b, 0)}, avec un signe moins. Le dernier carré est positif : ${R}.`);
    q.subs = [this._sub(`Quel est le carré de ${this._bin(a, 0)} ?`, Q(a * a, 0, 0), [Q(a, 0, 0), Q(2 * a, 0, 0), Q(0, a * a, 0)], 'On élève le nombre et la lettre au carré.'),
      this._sub('Quel est le double produit, avec son signe ?', Q(0, -2 * a * b, 0), [Q(0, 2 * a * b, 0), Q(0, -a * b, 0), Q(0, -2 * a * b - 2, 0)], `Deux fois le produit de ${this._bin(a, 0)} et ${b}, précédé du signe moins.`),
      this._last('Quel est le développement complet ?', q)];
    return q;
  },
  y19a() {
    const a = this._int(1, 6), b = this._int(2, 9), Q = this._q3.bind(this), R = Q(a * a, 0, -b * b), e = Math.random() < 0.5 ? `${this._f(a, b)}${this._f(a, -b)}` : `${this._f(a, -b)}${this._f(a, b)}`;
    return this._q(`Développe : ${e}.`, R, [Q(a, 0, -b * b), Q(a * a, 0, b * b), Q(a * a, 0, -2 * b), Q(a * a, -2 * a * b, b * b), Q(a * a, -2 * a * b, -b * b)], `Le carré de ${this._bin(a, 0)} est ${Q(a * a, 0, 0)}, le carré de ${b} est ${b * b}. Leur différence : ${R}.`);
  },
  y19b() {
    const T = this._p([20, 30, 40, 50, 60, 100, 200]), d = this._int(1, 5), R = T * T - d * d, V = v => this._v(v);
    const q = this._q(`Calcule astucieusement : ${T + d} × ${T - d}.`, V(R), [V(T * T + d * d), V(T * T - d), V(T * T - 2 * d), V(T * T), V(R - 10)], `(${T} + ${d})(${T} − ${d}) = ${V(T * T)} − ${d * d} = ${V(R)}.`);
    q.subs = [this._sub(`Combien vaut ${T}² ?`, V(T * T), [V(2 * T), V(10 * T), V(T * T * 10)], `${T} × ${T} = ${V(T * T)}.`), this._sub(`Combien vaut ${d}² ?`, d * d, [2 * d, d * d + 1, d * d + 10, d + 10], `${d} × ${d} = ${d * d}.`), this._last(`Combien vaut ${T + d} × ${T - d} ?`, q)];
    return q;
  },
  y20a() {
    const a = this._int(1, 6), b = this._int(1, 6), k = this._int(2, 5), c = this._nz(-5, 5), Q = this._q3.bind(this), R = Q(1, a + b + k, a * b + k * c);
    return this._q(`Développe et réduis : ${this._f(1, a)}${this._f(1, b)} + ${k}${this._f(1, c)}.`, R, [Q(1, a + b + k, a * b + c), Q(1, a + b + k, a * b - k * c), Q(1, a + b, a * b + k * c), Q(1, a + b + k, k * c), Q(1, a + b + k + 1, a * b + k * c)], `On développe : ${Q(1, a + b, a * b)} ${this._p4([[1, 2], [k, 1], [k * c, 0]]).slice(3)}. On réduit : ${R}.`);
  },
  y20b() {
    let p, a, b, c, d; do { p = this._int(2, 3); a = this._int(1, 5); b = this._int(1, 5); c = this._int(2, 5); d = this._int(1, 4); } while (c === d);
    const Q = this._q3.bind(this), F = [p, a + p * b, a * b], S = [1, c - d, -c * d], R = Q(F[0] - 1, F[1] - S[1], F[2] - S[2]);
    const e = `${this._f(p, a)}${this._f(1, b)} − ${this._f(1, c)}${this._f(1, -d)}`;
    const q = this._q(`Développe et réduis : ${e}.`, R, [Q(p - 1, F[1] + S[1], F[2] + S[2]), Q(p - 1, F[1] - S[1], F[2] + S[2]), Q(p + 1, F[1] + S[1], F[2] + S[2]), Q(p - 1, F[1] + S[1], F[2] - S[2])], `On écrit ${Q(...F)} − (${Q(...S)}), puis ${this._p4([[F[0], 2], [F[1], 1], [F[2], 0], [-1, 2], [-S[1], 1], [-S[2], 0]])}. On réduit : ${R}.`);
    q.subs = [this._sub(`Développe ${this._f(p, a)}${this._f(1, b)}.`, Q(...F), [Q(p, a + b, a * b), Q(p, 0, a * b), Q(p, F[1], a + b)], 'Quatre produits, puis on réduit.'),
      this._sub(`Développe ${this._f(1, c)}${this._f(1, -d)}.`, Q(...S), [Q(1, c - d, c * d), Q(1, c + d, -c * d), Q(1, 0, -c * d)], 'On applique la règle des signes.'),
      this._last('Que vaut la différence des deux développements ?', q)];
    return q;
  },
  y21a() {
    const c = this._int(2, 12), v = this._p(['x', 'a', 'y']), F = (m, n) => this._f(1, m, v) + this._f(1, n, v), h = c * c;
    const R = F(-c, c);
    return this._q(`Factorise ${this._q3(1, 0, -h, v)}.`, R, [`${this._f(1, -c, v)}²`, F(-h, h), `${this._f(1, c, v)}²`, c % 2 === 0 ? F(-h / 2, h / 2) : F(-c, -c)], `${h} est le carré de ${c} : ${R}.`);
  },
  y21b() {
    let k, c; do { k = this._int(2, 6); c = this._int(1, 9); } while (k === c);
    const F = (p, m, n) => this._f(p, m) + this._f(p, n), R = F(k, -c, c), e = this._q3(k * k, 0, -c * c);
    const q = this._q(`Factorise ${e}.`, R, [F(k * k, -c, c), `${this._f(k, -c)}²`, F(k, -c * c, c * c), F(1, -c, c), `${this._f(k, c)}²`], `${e} est la différence des carrés de ${this._bin(k, 0)} et ${c}.`);
    q.subs = [this._sub(`${this._q3(k * k, 0, 0)} est le carré de… ?`, this._bin(k, 0), [this._bin(k * k, 0), this._q3(k, 0, 0), this._bin(2 * k, 0)], `Le carré de ${this._bin(k, 0)} est ${this._q3(k * k, 0, 0)}.`),
      this._sub(`${c * c} est le carré de… ?`, c, [c * c, c + 1, 2 * c + 1], `${c} × ${c} = ${c * c}.`), this._last('Quelle est la forme factorisée ?', q)];
    return q;
  },
  y22a() {
    let r, s; do { r = this._int(2, 7); s = this._int(1, 6); } while (r === s);
    const x = this._p([0, 0, r, -s]), val = t => (t - r) * (t + s), N = v => this._p4([[v, 0]]), R = val(x), e = `${this._f(1, -r)}${this._f(1, s)} = ${this._q3(1, s - r, -r * s)}`;
    const q = this._q(`A = ${e}. Que vaut A pour x = ${N(x)} ?`, N(R), [N(-r * s), N(0), N(r * s), N(s - r), N(r), N(R + 1)], x === 0 ? `Avec la forme développée, les termes en x valent 0 : il reste ${N(R)}.` : `Avec la forme factorisée, le facteur ${this._bin(1, x === r ? -r : s)} vaut 0 : le produit vaut 0.`);
    const forms = ['La forme développée', 'La forme factorisée'];
    q.subs = [{ t: `Quelle forme est la plus utile pour x = ${N(x)} ?`, choices: forms, right: x === 0 ? 0 : 1, e: x === 0 ? 'Les termes en x valent 0 : on lit le résultat sur la forme développée.' : `Pour x = ${N(x)}, un facteur vaut 0 : on le voit sur la forme factorisée.` },
      this._last(`Que vaut A pour x = ${N(x)} ?`, q)];
    return q;
  },
  y22b() {
    const v = this._p([1, 2, 3, 4]), a = this._int(2, 9), b = this._int(1, 6), Q = this._q3.bind(this), F = (m) => `x${this._f(1, m)}`;
    const [e, dev, R, wrongs] = v === 1 ? [`${this._f(1, a)}${this._f(1, -a)} + ${a * a}`, Q(1, 0, -a * a) + ` + ${a * a}`, 'x²', [Q(1, 0, a * a), Q(1, 0, -a * a), Q(1, 0, 2 * a * a), this._bin(2, 0)]]
      : v === 2 ? [`${this._f(1, a)}${this._f(1, a)} − ${a * a}`, `${Q(1, 2 * a, a * a)} − ${a * a}`, F(2 * a), [F(a), 'x²', F(-2 * a), Q(1, 0, -a * a)]]
      : v === 3 ? [`${this._f(1, a)}${this._f(1, b)} − ${a * b}`, `${Q(1, a + b, a * b)} − ${a * b}`, F(a + b), [F(a * b), F(a + b + 1), 'x²', Q(1, a + b, 2 * a * b)]]
      : [`${this._f(1, a)}${this._f(1, a)} − x²`, `${Q(1, 2 * a, a * a)} − x²`, this._bin(2 * a, a * a), [this._bin(a, a * a), this._bin(0, a * a), this._bin(2 * a, -a * a), Q(2, 2 * a, a * a)]];
    const q = this._q(`Un programme donne ${e}. Qu’obtient-on pour tout nombre x ?`, R, wrongs, `On développe : ${dev}. On obtient ${R}.`);
    q.subs = [this._sub('Quelle écriture obtient-on en développant ?', dev, v === 1 ? [`${Q(1, 0, a * a)} + ${a * a}`, `${Q(1, -2 * a, a * a)} + ${a * a}`, `${Q(1, 2 * a, -a * a)} + ${a * a}`] : v === 4 ? [`${Q(1, 0, a * a)} − x²`, `${Q(1, a, a * a)} − x²`, `${Q(1, 2 * a, 2 * a)} − x²`] : [`${Q(1, 0, a * b)} − ${v === 2 ? a * a : a * b}`, `${Q(1, v === 2 ? a : a * b, v === 2 ? a * a : a + b)} − ${v === 2 ? a * a : a * b}`, `${Q(1, v === 2 ? 2 * a : a + b, v === 2 ? -a * a : -a * b)} − ${v === 2 ? a * a : a * b}`, `${Q(1, v === 2 ? 2 * a + 1 : a + b + 1, v === 2 ? a * a : a * b)} − ${v === 2 ? a * a : a * b}`], 'On développe avec soin.'),
      this._last('Quelle est la forme la plus simple ?', q)];
    return q;
  },
  // Évaluation de 3e : modèles E3-1 à E3-10 (la leçon facultative c18 n'y est pas)
  e3(o) {
    const k = o.k, Q = this._q3.bind(this), plain = q => { delete q.subs; return q; };
    if (k === 1) { let a, b; do { a = this._nz(-7, 7); b = this._nz(-7, 7); } while ((a > 0 && b > 0) || !(a + b) || a + b === a * b);
      return this._q(`Développe et réduis : ${this._f(1, a)}${this._f(1, b)}.`, Q(1, a + b, a * b), [Q(1, 0, a * b), Q(1, a + b, -a * b), Q(1, a * b, a + b), Q(1, -a - b, a * b), Q(1, a + b, a + b)], `Les quatre produits : ${this._four(1, a, 1, b)}. On réduit : ${Q(1, a + b, a * b)}.`); }
    if (k === 2) return plain(this.y17b());
    if (k === 3) return this.y19a();
    if (k === 4) return plain(this.z23a({ expr: true }));   // programme de calcul à traduire
    if (k === 5) return plain(this.y20b());
    if (k === 6) return plain(this.z23c());                 // prouver que deux programmes sont égaux, ou non
    if (k === 7) return this.w15a();                        // facteur commun
    if (k === 8) return plain(this.y21b());
    if (k === 9) return plain(this.y22a());
    return plain(this.y22b());
  },

  // ---------- c23 : problèmes de brevet ---------- o.exam = l'énoncé du sujet, sinon « Type brevet ». Sources : docs/contenu/calcul_litteral_brevet.md
  _src(o, text, src) { return o.exam ? `${text}<br><em>(${src})</em>` : `Type brevet. ${text}`; },
  z23a(o = {}) {   // multiplier par a, ajouter b, multiplier par c ; o.expr : on demande seulement l'expression
    let a, b, c; do { [a, b, c] = o.exam ? [3, 5, 2] : [this._int(2, 5), this._int(1, 9), this._int(2, 6)]; } while (a === c || b === c);
    const B = (m, n) => this._bin(m, n), e = `${c}(${B(a, b)})`, R = B(a * c, b * c), prog = `On choisit un nombre x, on le multiplie par ${a}, on ajoute ${b}, puis on multiplie le tout par ${c}.`;
    const wrongs = [B(a, b * c), `${a}(${B(c, b)})`, B(a * c, b)], why = `On obtient ${B(a, b)}, puis on multiplie toute cette somme par ${c} : ${e}.`;
    if (o.expr) return this._q(`${prog} Quelle expression obtient-on ?`, e, wrongs, why);
    const q = this._q(this._src(o, `${prog} Écris le résultat sous forme développée et réduite.`, 'D’après Brevet, Nouvelle-Calédonie, déc. 2026'), R, [B(a * c, b), B(a, b * c), B(a + c, b * c), B(a * c, b + c)], `${e} : ${c} × ${B(a, 0)} = ${B(a * c, 0)} et ${c} × ${b} = ${b * c}. On obtient ${R}.`);
    q.subs = [{ ...this._sub('Quelle expression traduit ce programme ?', e, wrongs, why), as: 'equal' }, this._last(`Développe ${e}.`, q)];
    return q;
  },
  z23b(o = {}) {   // (x + a)(x − b) − x²
    let a, b; do { [a, b] = o.exam ? [4, 2] : [this._int(2, 7), this._int(1, 6)]; } while (a === b);
    const F = this._f(1, a) + this._f(1, -b), dev = this._q3(1, a - b, -a * b), R = this._bin(a - b, -a * b), e = `${F} − x²`;
    const q = this._q(this._src(o, `D’un côté, on ajoute ${a} à x. De l’autre, on soustrait ${b} à x. On multiplie les deux résultats, puis on soustrait le carré de x. Quel est le résultat réduit ?`, 'D’après Brevet, Polynésie, juin 2025'), R,
      [this._bin(a - b, a * b), this._bin(0, -a * b), this._bin(a + b, -a * b), this._bin(b - a, -a * b)], `${F} = ${dev}. On soustrait x² : il reste ${R}.`);
    q.subs = [{ ...this._sub('Quelle expression traduit ce programme ?', e, [`x + ${a} × x − ${b} − x²`, `${F} − 2x`, `${this._f(1, a)} + ${this._f(1, -b)} − x²`], `On multiplie les deux parenthèses, puis on soustrait x² : ${e}.`), as: 'equal' },
      this._sub(`Développe et réduis ${F}.`, dev, [this._q3(1, a - b, a * b), this._q3(1, 0, -a * b), this._q3(1, a + b, -a * b)], `Les quatre produits : ${this._four(1, a, 1, -b)}. On réduit : ${dev}.`),
      this._last('On soustrait x² : que reste-t-il ?', q)];
    return q;
  },
  z23c(o = {}) {   // A : (x + a)² − a² ; B : x(x + c). Égaux si c = 2a (toujours le cas dans l'énoncé du sujet)
    const a = o.exam ? 3 : this._int(2, 9), same = !!o.exam || Math.random() < 0.5, c = same ? 2 * a : a, X = m => this._q3(1, m, 0), F = this._f(1, a) + this._f(1, a), h = a * a;
    const eq = m => `Égaux : ${X(m)} pour les deux`, dif = (m, n) => `Différents : ${X(m)} et ${X(n)}`, right = same ? eq(2 * a) : dif(2 * a, a);
    const q = this._q(this._src(o, `A : ajouter ${a} à x, calculer le carré, soustraire ${h}.<br>B : ajouter ${c} à x, multiplier par x.<br>Compare A et B.`, 'D’après Brevet, Métropole, sept. 2026'), right,
      same ? [`Égaux : ${this._q3(1, 0, h)} pour les deux`, dif(0, 2 * a), dif(a, 2 * a)] : [eq(2 * a), eq(a), dif(0, a)], `A : ${F} − ${h} = ${X(2 * a)}. B : x${this._f(1, c)} = ${X(c)}.`);
    q.subs = [this._sub(`Programme A : développe ${F}.`, this._q3(1, 2 * a, h), [this._q3(1, 0, h), this._q3(1, a, h), this._q3(1, 2 * a, 2 * a), this._q3(1, 2 * a, h + 1)], `Les quatre produits : ${this._four(1, a, 1, a)}. On réduit : ${this._q3(1, 2 * a, h)}.`),
      this._sub(`Programme A : on soustrait ${h}. Que reste-t-il ?`, X(2 * a), [X(0), X(a), X(-2 * a)], `${this._q3(1, 2 * a, h)} − ${h} = ${X(2 * a)}.`),
      this._sub(`Programme B : développe x${this._f(1, c)}.`, X(c), [this._q3(1, 0, c), this._bin(2, c), X(c + 1)], `x × x = x² et x × ${c} = ${c}x.`), this._last('Pour tout nombre x, que peut-on conclure ?', q)];
    return q;
  },

  // Une expression ne se coupe pas en fin de ligne ; si elle est longue, elle se coupe seulement avant un signe
  tie(s) {
    const atom = '−?[(\\dA-Za-z²³),…]+', run = new RegExp(`${atom}(?:[ \u00a0][+−×][ \u00a0]${atom})+`, 'g');
    return RelKit.tie(s).replace(run, m => (m.length <= 20 ? m.replace(/ /g, '\u00a0') : m.replace(/[ \u00a0]([+−×])[ \u00a0]/g, ' $1\u00a0'))).replace(/ = (?=\S)/g, ' =\u00a0');
  },
  question(kind, o) {
    const q = LitWrite.prepare(kind, this[kind](o || {}));
    if (q.hint && q.write) q.write = { ...q.write, ...q.hint };
    q.ref = { lit: kind };
    q.key = `L:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}`;   // sans clé, la série plantait et les erreurs se confondaient
    for (const k of ['prompt', 'explain']) q[k] = this.tie(q[k]);
    for (const s of q.subs || []) { s.t = this.tie(s.t); s.e = this.tie(s.e); }
    return q;
  }
};

for (const [grade, kinds] of [[1, ['m1a', 'm1b']], [2, ['p2a', 'p2b', 's3a', 's3b', 'v4a', 'v4b', 't5a', 't5b', 'nature', 'steps', 'r7a', 'r7b', 'd8a', 'd8b', 'f9a', 'f9b', 'k10a', 'k10b', 'g11a', 'g11b']], [3, ['w12a', 'w12b', 'w13a', 'w13b', 'w14a', 'w14b', 'w15a', 'w15b', 'w16a', 'w16b']], [4, ['y17a', 'y17b', 'y18a', 'y18b', 'y19a', 'y19b', 'y20a', 'y20b', 'y21a', 'y21b', 'y22a', 'y22b', 'z23a', 'z23b', 'z23c']]])
  for (const kind of kinds) ExerciseGenerators.KINDS.medium.push({ grade, cat: 'litteral', make() { return LitKit.question(kind); } });
