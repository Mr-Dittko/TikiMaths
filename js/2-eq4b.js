/* ===== 2 · DATA/GÉNÉRATEUR « ÉQUATIONS » (4e : e10 à e12). Suite de EqKit (2-eq.js, 2-eq4.js) : x dans les deux membres, parenthèses, problèmes. Aucun DOM. =====
   Contenu : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. */
Object.assign(EqKit, {
  // ---------- outils communs : ax + b = cx + d ----------
  // On retire le plus petit terme en x : il reste kx + s = t, avec k > 0 (écrit à l'envers si x est à droite)
  _two(a, b, c, d) {
    const flip = a < c, small = Math.min(a, c), big = Math.max(a, c), k = big - small, s = flip ? d : b, t = flip ? b : d, n = t - s;
    const line = (A, S) => (flip ? `${this._R(t)} = ${this._side(A, S)}` : `${this._side(A, S)} = ${this._R(t)}`);
    return { small, big, k, s, t, n, line, plus: small < 0, term: this._A(Math.abs(small)) };
  },
  _do2(e, inf) { return (e.plus ? 'ajoute' : 'soustrait').replace(/(ajoute|soustrait)/, v => (inf ? { ajoute: 'Ajouter', soustrait: 'Soustraire' }[v] : v)) + ' ' + e.term; },
  _why2(e, end) { return `On ${this._do2(e)} aux deux membres : ${e.line(e.k, e.s)}. On ${e.s > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(e.s)} : ${e.k}x = ${this._R(e.n)}. On divise par ${e.k}${end}`; },
  // Dernières étapes : la ligne sans x dans l'un des membres, la valeur de kx, puis x
  _end2(e, q, x) {
    const p = this._pick4(`On ${this._do2(e)} aux deux membres. Quelle ligne obtiens-tu ?`, e.line(e.k, e.s), [e.line(e.big + e.small, e.s), e.line(e.big, e.s), e.line(e.k, -e.s)], `${this._A(e.big)} ${e.plus ? '+' : '−'} ${e.term} = ${e.k}x. Dans l’autre membre, les termes en x s’annulent.`);
    return [p, this._relStep(`Combien vaut alors ${e.k}x ?`, e.n, [e.t + e.s, -e.n, e.t], `${this._R(e.t)} ${e.s > 0 ? '−' : '+'} ${Math.abs(e.s)} = ${this._R(e.n)}.`),
      q.answer ? { t: 'La division ne se termine pas. Écris x en fraction, avec son signe si besoin.', answer: q.answer, e: `On divise les deux membres par ${e.k}. x = ${q.choices[q.answerIndex]}` } : this._step('Combien vaut x ?', { ...q, explain: `On divise les deux membres par ${e.k} : x = ${this._R(x)}.` })];
  },

  // ---------- e10 : ax + b = cx + d ----------
  _eq10(frac) {
    for (;;) {
      const a = this._nz(-6, 9), c = this._nz(-6, 9), b = this._nz(-15, 15), K = Math.abs(a - c); let x, d;
      if (K < 2 || a === -c || Math.abs(b) < 2) continue;
      if (frac) { const n = this._nz(-14, 14); if (![3, 6, 7, 9].includes(K) || Math.abs(n) < 2 || this._gcd(Math.abs(n), K) > 1) continue; x = n / K; d = b + (a > c ? n : -n); }
      else { x = this._nz(-9, 9); d = (a - c) * x + b; }
      if (d && Math.abs(d) <= 40 && Math.abs(d) > 1) return { a, b, c, d, x };
    }
  },
  _sol2(head, e, x) {
    if (!Number.isInteger(x)) return this._relFrac(head, e.n, e.k, this._why2(e, '.'));
    return this._rel(head, x, [e.n / (e.big + e.small), (e.t + e.s) / e.k, -x, e.n], this._why2(e, ` : x = ${this._R(x)}.`));   // x ajoutés, nombre du mauvais sens, signe perdu, division oubliée
  },
  a10() { const { a, b, c, d, x } = this._eq10(); return this._sol2(`Quelle est la solution de cette équation ?<br>${this._side(a, b)} = ${this._side(c, d)}`, this._two(a, b, c, d), x); },
  b10() {
    const { a, b, c, d, x } = this._eq10(Math.random() < 0.3), e = this._two(a, b, c, d), q = this._sol2(`Résous cette équation :<br>${this._side(a, b)} = ${this._side(c, d)}`, e, x), B = Math.abs(e.s);
    q.subs = [this._pick4('Tu veux que x reste dans un seul membre. Que fais-tu sur les deux membres ?', this._do2(e, true), [this._do2({ ...e, plus: !e.plus }, true), `${e.s > 0 ? 'Soustraire' : 'Ajouter'} ${B}`, `Diviser par ${this._R(Math.abs(e.big) > 1 ? e.big : e.k)}`], `Dans un membre, ${this._A(e.small)} ${e.plus ? '+' : '−'} ${e.term} = 0 : il n’y a plus de x.`), ...this._end2(e, q, x)];
    return q;
  },
  _pan10() { for (;;) { const n = this._i(2, 5), m = this._i(1, n - 1), x = this._i(2, 12), w = this._i(2, 12), W = w + (n - m) * x; if (w !== x && W <= 40 && W !== w * 2) return { n, m, x, w, W, swap: Math.random() < 0.5 }; } },
  _fig10(p) { const s = [{ n: p.n, w: p.w }, { n: p.m, w: p.W }]; return this.pans(...(p.swap ? s.reverse() : s)); },
  w10() {
    const p = this._pan10(), { n, m, x, w, W } = p, k = n - m, B = v => (v === 1 ? 'une boîte' : `${v} boîtes`), int = v => Number.isInteger(v);
    const q = this._num('La balance est en équilibre. Combien vaut x ?', x, [...(k > 1 ? [W - w] : []), (W + w) / k, (W - w) / (n + m), W].filter(int), `On retire ${B(m)} et le poids ${w} sur chaque plateau : ${k === 1 ? 'x' : k + 'x'} = ${W - w}.${k > 1 ? ` Puis ${W - w} ÷ ${k} = ${x}.` : ''}`); q.figure = this._fig10(p); return q;
  },
  q10() {
    const p = this._pan10(), { n, m, w, W } = p, l = [this._side(n, w), this._side(m, W)], eq = (u, v) => (p.swap ? `${v} = ${u}` : `${u} = ${v}`);
    const q = LitKit._q('La balance est en équilibre. Quelle équation traduit ce dessin ?', eq(...l), [eq(this._side(n, W), this._side(m, w)), eq(this._side(n, -w), l[1]), `${this._A(n + m)} = ${w + W}`], `On écrit chaque plateau : ${p.swap ? l[1] : l[0]} à gauche, ${p.swap ? l[0] : l[1]} à droite.`); q.figure = this._fig10(p); return q;
  },

  // ---------- e11 : parenthèses ----------
  _par(k, p) { return `${this._R(k)}(x${this._pm(p)})`; },
  _eq11(pos) { for (;;) { const k = pos ? this._i(2, 9) : this._nz(-9, 9), p = pos ? this._i(2, 9) : this._nz(-9, 9), x = pos ? this._i(2, 12) : this._nz(-9, 9), c = k * (x + p); if (Math.abs(k) > 1 && Math.abs(p) > 1 && c && Math.abs(k) !== Math.abs(p) && x !== p && Math.abs(c) <= 100) return { k, p, x, c }; } },
  _bad11({ k, p, c }) { return [(c - p) / k, c / k + p, c / k, -(c / k - p)]; },   // facteur appliqué à x seul, nombre du mauvais sens, dernière étape oubliée, signe
  _why11({ k, p, x, c }) { return `On divise les deux membres par ${this._R(k)} : x${this._pm(p)} = ${this._R(c / k)}. On ${p > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(p)} : x = ${this._R(x)}.`; },
  _dev(k, p) { return [this._side(k, k * p), [...new Set([this._side(k, p), this._side(k, -k * p), this._side(k, k + p), this._side(-k, k * p), this._side(k, -p)].filter(t => t !== this._side(k, k * p)))].slice(0, 3)]; },
  a11() { const e = this._eq11(); return this._rel(`Quelle est la solution de cette équation ?<br>${this._par(e.k, e.p)} = ${this._R(e.c)}`, e.x, this._bad11(e), this._why11(e)); },
  b11() {
    for (;;) {
      const frac = Math.random() < 0.3, k = this._nz(-6, 6), p = this._nz(-7, 7), m = this._nz(-6, 9), K = Math.abs(k - m), n = this._nz(-14, 14), x = frac ? n / K : this._nz(-8, 8);
      if (Math.abs(k) < 2 || Math.abs(p) < 2 || K < 2 || k === -m || (frac && (![3, 6, 7, 9].includes(K) || Math.abs(n) < 2 || this._gcd(Math.abs(n), K) > 1))) continue;
      const d = Math.round((k - m) * x + k * p); if (Math.abs(d) < 2 || Math.abs(d) > 40) continue;
      const e = this._two(k, k * p, m, d), [right, wrongs] = this._dev(k, p), q = this._sol2(`Résous cette équation :<br>${this._par(k, p)} = ${this._side(m, d)}`, e, x);
      q.explain = `On développe : ${right} = ${this._side(m, d)}. ${q.explain}`;
      q.subs = [this._pick4('Développe le membre de gauche.', right, wrongs, `${this._R(k)} × x = ${this._A(k)} et ${this._R(k)} × ${this._P(p)} = ${this._R(k * p)}.`), ...this._end2(e, q, x)];
      return q;
    }
  },
  o11() { const { k, p, c } = this._eq11(), [right, wrongs] = this._dev(k, p), C = ` = ${this._R(c)}`; return LitKit._q(`Quelle équation obtient-on en développant celle-ci ?<br>${this._par(k, p)}${C}`, right + C, wrongs.map(t => t + C), `On multiplie chaque terme de la parenthèse par ${this._R(k)} : ${this._R(k)} × ${this._P(p)} = ${this._R(k * p)}.`); },
  _riddle11({ k, p, c }) { return `« Je pense à un nombre. J’ajoute ${p}. Je multiplie le résultat par ${k}. Je trouve ${c}. »`; },
  r11() { const e = this._eq11(true); return this._rel(`${this._riddle11(e)} Quel est ce nombre ?`, e.x, this._bad11(e).filter(v => v > 0), `Avec l’équation ${this._par(e.k, e.p)} = ${e.c} : ${e.c} ÷ ${e.k} = ${e.c / e.k}, puis ${e.c / e.k} − ${e.p} = ${e.x}.`); },
  q11() { const e = this._eq11(true), { k, p, c } = e; return LitKit._q(`${this._riddle11(e)} Quelle équation traduit cette énigme ?`, `${k}(x + ${p}) = ${c}`, [`${k}x + ${p} = ${c}`, `${p}(x + ${k}) = ${c}`, `x + ${k * p} = ${c}`], `On ajoute d’abord ${p} à x, puis on multiplie toute la somme par ${k}.`); },

  // ---------- e12 : problèmes ----------
  // Chaque problème : { text, ask, unit, x, val (réponse), eq, bad (3 équations fausses), other: étape « autre grandeur », let, why, wrongs, last }
  _tarif() {
    let k, q, x; do { k = this._i(2, 5); q = this._i(3, 9); x = this._i(3, 12); } while (x === k || x === q || x === k + q || k * x === q || k * x === k + q);
    const p = q + k, f = k * x, C = this._p([['Une piscine propose deux tarifs', 'l’entrée', 'd’abonnement', 'entrées'], ['Un club propose deux tarifs', 'la séance', 'd’inscription', 'séances'], ['Un loueur de vélos propose deux tarifs', 'l’heure', 'de forfait', 'heures']]);
    return { x, val: x, unit: C[3], text: `${C[0]}. A : ${p} € ${C[1]}. B : ${f} € ${C[2]}, puis ${q} € ${C[1]}.`, ask: `Pour combien ${/^[eh]/.test(C[3]) ? 'd’' : 'de '}${C[3]} paie-t-on le même prix ?`, let: `le nombre ${/^[eh]/.test(C[3]) ? 'd’' : 'de '}${C[3]}`,
      eq: `${p}x = ${q}x + ${f}`, bad: [`${p}x = ${f}x + ${q}`, `${p}x + ${f} = ${q}x`, `${p} + x = ${q}x + ${f}`], other: ['Quel est alors le prix au tarif B, en euros ?', `${q}x + ${f}`, [`${f}x + ${q}`, `${q + f}x`, `${q}x`], `${f} € une seule fois, et ${q} € multipliés par x.`],
      why: `Tarif A : ${p}x. Tarif B : ${q}x + ${f}.`, solve: `${k}x = ${f}, donc x = ${x}.`, check: `les deux tarifs valent ${p * x} €.`, wrongs: [f / (p + q), k, f / p, f / q] };
  },
  _shape(o = {}) {
    const rect = o.rect !== undefined ? o.rect : Math.random() < 0.6; let x, d; do { x = this._i(4, 14); d = this._i(2, 9); } while (x === d);
    const n = rect ? 4 : 3, P = n * x + 2 * d, big = o.big !== undefined ? o.big : Math.random() < 0.6, N = rect ? ['largeur', 'longueur'] : ['base', 'un côté égal'];
    return { x, val: big ? x + d : x, unit: 'cm', big, d, text: rect ? `Un rectangle a un périmètre de ${P} cm. Sa longueur mesure ${d} cm de plus que sa largeur.` : `Un triangle isocèle a un périmètre de ${P} cm. Chacun des deux côtés égaux mesure ${d} cm de plus que la base.`,
      ask: rect ? `Quelle est sa ${big ? N[1] : N[0]} ?` : big ? 'Combien mesure un des deux côtés égaux ?' : 'Combien mesure la base ?', let: rect ? 'la largeur, en cm' : 'la longueur de la base, en cm',
      eq: `${n}x + ${2 * d} = ${P}`, bad: [`${n}x + ${d} = ${P}`, `2x + ${d} = ${P}`, `${n}x − ${2 * d} = ${P}`], other: [rect ? 'Comment s’écrit la longueur ?' : 'Comment s’écrit un des côtés égaux ?', `x + ${d}`, [`${d}x`, `x − ${d}`, `${d} − x`], `« ${d} cm de plus » se traduit par « + ${d} ».`],
      why: rect ? `On additionne les 4 côtés : x + (x + ${d}) + x + (x + ${d}).` : `On additionne les 3 côtés : x + (x + ${d}) + (x + ${d}).`, solve: `${n}x = ${n * x}, donc x = ${x}.`, last: big ? `On cherche ${rect ? 'la longueur' : 'un côté égal'} : ${x} + ${d} = ${x + d}.` : '',
      check: `${rect ? `2 × (${x} + ${x + d})` : `${x} + ${x + d} + ${x + d}`} = ${P}.`, wrongs: [big ? x : x + d, n * x, (P - d) / n] };
  },
  _prog() {
    if (Math.random() < 0.5) { const e = this._eq11(true), { k, p, c, x } = e; return { x, val: x, unit: '', text: `Je choisis un nombre. Je lui ajoute ${p}, puis je multiplie le résultat par ${k}. Je trouve ${c}.`, ask: 'Quel est ce nombre ?', eq: `${k}(x + ${p}) = ${c}`, bad: [`${k}x + ${p} = ${c}`, `${p}(x + ${k}) = ${c}`, `x + ${k * p} = ${c}`], why: `On ajoute ${p} à x, puis on multiplie toute la somme par ${k}.`, solve: `x + ${p} = ${c / k}, donc x = ${x}.`, wrongs: [(c - p) / k, c / k + p, c / k] }; }
    let k, m, x, b; do { k = this._i(2, 5); m = this._i(2, 5); x = this._i(2, 12); b = this._i(2, 12); } while (x === b || (m + k) * (x + b) === m * (x + b + k * x) || (2 * m + k) * x === 2 * b + k * x); const a = m + k, d = b + k * x, [A, B] = this._p([['Léa', 'Tom'], ['Inès', 'Hugo'], ['Maya', 'Noé']]);
    return { x, val: x, unit: '', text: `${A} et ${B} choisissent le même nombre. ${A} le multiplie par ${a}, puis ajoute ${b}. ${B} le multiplie par ${m}, puis ajoute ${d}. Leurs résultats sont égaux.`, ask: 'Quel est ce nombre ?', eq: `${a}x + ${b} = ${m}x + ${d}`, bad: [`${a}(x + ${b}) = ${m}(x + ${d})`, `${a}x + ${d} = ${m}x + ${b}`, `${a + m}x = ${b + d}`], why: `${A} obtient ${a}x + ${b}. ${B} obtient ${m}x + ${d}.`, solve: `${k}x = ${k * x}, donc x = ${x}.`, wrongs: [k * x, (d + b) / k, (d - b) / (a + m)] };
  },
  _ans12(s) { return this._num(`${s.text} ${s.ask}`, s.val, s.wrongs.filter(v => Number.isInteger(v) && v > 1), `${s.why} Équation : ${s.eq}. On résout : ${s.solve}${s.last ? ' ' + s.last : ''}`, s.unit); },
  a12() { return this._ans12(Math.random() < 0.65 ? this._prog() : this._tarif()); },
  b12(o) {
    const s = Math.random() < 0.65 || o.rect !== undefined ? this._shape(o) : this._tarif(), q = this._ans12(s), e = this._pick4('Quelle équation traduit le problème ?', s.eq, s.bad, s.why);
    const end = this._step(s.ask, { ...q, explain: `${s.last || s.solve} On vérifie : ${s.check}` });
    q.subs = [this._pick4(`On appelle x ${s.let}. ${s.other[0]}`, s.other[1], s.other[2], s.other[3]), e, ...(s.big ? [this._numStep('Résous l’équation. Combien vaut x ?', s.x, [s.x + s.d, s.x + 2 * s.d, s.x * 2], s.solve)] : []), end];
    return q;
  },
  q12() { const s = this._p([() => this._tarif(), () => this._shape(), () => this._prog()])(); return LitKit._q(`${s.text} ${s.let ? `On appelle x ${s.let}.` : 'On appelle x ce nombre.'} Quelle équation traduit ce problème ?`, s.eq, s.bad, s.why); }
});
for (const kind of ['a10', 'b10', 'w10', 'q10', 'a11', 'b11', 'o11', 'r11', 'q11', 'a12', 'b12', 'q12'])
  ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'equation', make() { return EqKit.question(kind); } });
