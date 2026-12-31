/* ===== 2 · DATA/GÉNÉRATEUR « ÉQUATIONS » (6e : e1, e2 · 5e : e3 à e5). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, w… = balance (w1 à w4), d1 et q3 = traduire la balance, f2 = première étape sur la balance.
   Contenu : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. Outils communs (tirages, choix, espaces insécables) : LitKit.
   Dessins : { m: 'draw', scale1: { n boîtes, name: '?' ou 'x', w poids ou 0, total } } et { m: 'draw', strips: { rows: [{ n: nom, c: [[texte, largeur, connu]] }], total } }. */
const EqKit = {
  _p(a) { return LitKit._p(a); }, _i(a, b) { return LitKit._int(a, b); }, _v(v) { return LitKit._v(v); },
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  // Un calcul court ne se coupe pas en fin de ligne (×, ÷, =, et « x … » compris)
  tie(s) { return LitKit.tie(s).replace(/(?<=[\dx…])[ \u00a0]([÷×=])[ \u00a0](?=[\dx…])/g, '\u00a0$1\u00a0'); },
  // Une équation proposée au choix ne se coupe qu'après le signe égal
  tieEq(s) { s = s.replace(/\u00a0/g, ' '); if (/ = .* ou /.test(s)) return s.replace(/ /g, '\u00a0').replace('\u00a0ou', ' ou'); return / = /.test(s) && !/[<«]/.test(s) ? s.replace(/ /g, '\u00a0').replace('\u00a0=\u00a0', '\u00a0= ') : s; },
  _S(s) { return s.charAt(0).toUpperCase() + s.slice(1); },

  // ---------- dessins ----------
  scaleFig(n, w, total, name = '?') { return { m: 'draw', scale1: { n, name, w, total: this._v(total) } }; },
  stripFig(rows, total) { return { m: 'draw', strips: { rows, total: String(total) } }; },
  // Description du dessin (lecteur d'écran et mode relecture)
  figText(f) {
    if (f.ray) return `Droite graduée. Les solutions sont ${this._v(f.ray.v).replace('-', '−')} et tous les nombres à ${f.ray.right ? 'droite' : 'gauche'}. Le crochet est tourné vers la ${f.ray.right ? 'droite' : 'gauche'}.`;
    if (f.scale2) { const side = s => [s.n ? `${s.n} boîte${s.n > 1 ? 's' : ''} marquée${s.n > 1 ? 's' : ''} x` : '', s.w ? `un poids de ${this._v(s.w)}` : ''].filter(Boolean).join(' et '); return `Balance en équilibre. À gauche : ${side(f.scale2.l)}. À droite : ${side(f.scale2.r)}.`; }
    if (f.scale1) { const s = f.scale1; return `Balance : ${s.n} boîte${s.n > 1 ? 's' : ''}${s.name === '?' ? '' : ` marquée${s.n > 1 ? 's' : ''} ${s.name}`}${s.w ? ` et un poids de ${this._v(s.w)} kg` : ''}. L’écran affiche ${s.total} kg.`; }
    const s = f.strips; return `Schéma en barres. ${s.rows.map(r => `${r.n ? r.n + ' : ' : ''}${r.c.map(c => (c[0] === '?' ? 'une part inconnue' : c[0])).join(', ')}`).join('. ')}. Total : ${s.total}.`;
  },

  // Question dont la réponse est un nombre : 4 nombres différents, réponse écrite possible (unité à côté de la case)
  _num(prompt, val, wrongs, explain, unit = '') {
    const u = unit ? ' ' + unit : '', r = this._v(val), pads = [val + 1, val + 2, val + 10, val + 3];
    const w = [...new Set([...wrongs, ...pads].filter(x => x >= 0).map(x => this._v(x)))].filter(x => x !== r).slice(0, 3);
    return { prompt, ...LitKit._choices(r + u, w.map(x => x + u)), explain, write: { mode: 'num', target: r, show: r + u, unit, note: 'Ce n’est pas le bon nombre : remplace pour vérifier.' } };
  },
  _step(t, q) { return { t, choices: q.choices, right: q.answerIndex, e: q.explain, write: q.write }; },
  _numStep(t, val, wrongs, e, unit) { return this._step(t, this._num('', val, wrongs, e, unit)); },
  _pick4(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },

  // Produit a × r = c avec un quotient entier (dec = false) ou décimal simple (dec = true)
  _prod(dec) {
    if (!dec) { let a, r; do { a = this._i(3, 9); r = this._i(3, 12); } while (a === r); return [a, r, a * r]; }
    let a, c; do { a = this._p([2, 4, 5, 8]); c = this._i(a + 1, a === 8 ? 44 : 38); } while (c % a === 0 || (a === 8 && c % 4) || (a === 4 && c % 2)); return [a, c / a, c];
  },
  // Quotient qui ne se termine pas : dénominateur 3, 6, 7 ou 9, fraction déjà irréductible
  _fr() { let a, c; do { a = this._p([3, 6, 7, 9]); c = this._i(4, 25); } while (c === a || this._gcd(a, c) > 1); return [a, c]; },
  _cut(c, a) { return this._v(Math.floor(100 * c / a) / 100); },   // valeur tronquée : l'erreur « j'arrondis »
  _fracQ(prompt, a, c, first) {
    const right = `${c}/${a}`, q = LitKit._q(prompt, right, [`${a}/${c}`, this._cut(c, a), this._v(Math.abs(c - a))], `${first} On garde la fraction, car la division ne se termine pas.`);
    q.answer = { t: 'frac', n: c, d: a };
    q.subs = [this._pick4('Quel calcul donne le nombre cherché ?', `${c} ÷ ${a}`, [`${a} ÷ ${c}`, `${c} − ${a}`, `${c} × ${a}`], first),
      { t: 'La division ne se termine pas. Écris le résultat en fraction.', answer: q.answer, e: `Le nombre cherché est ${right}.` }];
    return q;
  },

  // ---------- e1 : égalités à trous multiplicatives (6e) ----------
  a1(o = {}) {
    const dec = o.dec !== undefined ? o.dec : Math.random() < 0.5, [a, r, c] = this._prod(dec);
    return this._num(`Trouve le nombre manquant :<br>${this._p([`${a} × … = ${c}`, `… × ${a} = ${c}`])}`, r, [c - a, a * c, c + a], `On divise le produit par le facteur connu : ${c} ÷ ${a} = ${this._v(r)}.`);
  },
  b1() { const [a, c] = this._fr(); return this._fracQ(`Trouve la valeur exacte du nombre manquant :<br>${this._p([`${a} × … = ${c}`, `… × ${a} = ${c}`])}`, a, c, `On divise ${c} par ${a}.`); },
  w1(o = {}) {
    let n, r, c; do { [n, r, c] = this._prod(o.dec !== undefined ? o.dec : Math.random() < 0.3); } while (n > 6);
    const q = this._num('Les boîtes ont toutes la même masse. Combien pèse une boîte ?', r, [c - n, c + n, n * c], `On partage ${c} kg en ${n} parts égales : ${c} ÷ ${n} = ${this._v(r)}.`, 'kg');
    q.figure = this.scaleFig(n, 0, c); return q;
  },
  d1() {
    const n = this._i(3, 6), c = n * this._i(3, 12);
    const q = LitKit._q('Quelle égalité à trous traduit ce dessin ?', `${n} × … = ${c}`, [`${n} + … = ${c}`, `${c} × … = ${n}`, `… − ${n} = ${c}`], `${n} boîtes de même masse pèsent ${c} kg : on multiplie la masse d’une boîte par ${n}.`);
    q.figure = this.scaleFig(n, 0, c); return q;
  },

  // ---------- e2 : schéma en barres (6e) ----------
  _parts() { let n, r, x; do { n = this._i(2, 5); r = this._i(3, 9); x = this._i(3, 12); } while (r === x || r === n); return [n, r, x, n * x + r]; },
  a2() {
    const [n, r, x, T] = this._parts(), N = { 2: 'Deux', 3: 'Trois', 4: 'Quatre', 5: 'Cinq' }[n];
    const [text, unit] = this._p([
      [`${N} sachets identiques et une boîte de ${r} gâteaux contiennent ${T} gâteaux en tout. Combien de gâteaux dans un sachet ?`, ''],
      [`${N} stylos identiques et un carnet à ${r} € coûtent ${T} € en tout. Quel est le prix d’un stylo ?`, '€'],
      [`${N} tours de piste identiques et une ligne droite de ${r} km font ${T} km en tout. Quelle est la longueur d’un tour ?`, 'km']]);
    const q = this._num(text, x, [T - r, (T + r) % n ? x + 1 : (T + r) / n, T % n ? x + 2 : T / n], `On retire la partie connue : ${T} − ${r} = ${T - r}. On partage : ${T - r} ÷ ${n} = ${x}.`, unit);
    q.figure = this.stripFig([{ n: '', c: [...Array(n).fill(['?', 2]), [String(r), 2, 1]] }], T); return q;
  },
  b2(o = {}) {
    let s, d; do { s = this._i(6, 25); d = this._i(3, 12); } while (s === d);
    const T = 2 * s + d, big = o.big !== undefined ? o.big : Math.random() < 0.5, val = big ? s + d : s;
    const [A, B] = this._p([['Ali', 'Samia'], ['Hugo', 'Inès'], ['Tom', 'Léa'], ['Noé', 'Maya']]);
    const [text, unit, ask] = this._p([
      [`${A} et ${B} ont ${T} € ensemble. ${B} a ${d} € de plus qu’${A}.`, '€', w => `Combien ${w} a-t-${/Inès|Samia|Léa|Maya/.test(w) ? 'elle' : 'il'} ?`],
      [`${A} et ${B} ont marqué ${T} points ensemble. ${B} en a marqué ${d} de plus qu’${A}.`, 'points', w => `Combien de points ${w} a-t-${/Inès|Samia|Léa|Maya/.test(w) ? 'elle' : 'il'} marqués ?`]]);
    const who = big ? B : A, fix = t => t.replace(/qu’(?=[HTN])/g, 'que ');   // « que Hugo », « qu’Ali »
    const why = `On retire l’écart : ${T} − ${d} = ${T - d}. On partage en deux : ${T - d} ÷ 2 = ${s}.${big ? ` On ajoute l’écart : ${s} + ${d} = ${s + d}.` : ''}`;
    const q = this._num(`${fix(text)} ${ask(who)}`, val, [T / 2 + (big ? d : -d), big ? s : s + d, T - d], why, unit);
    q.subs = [this._numStep('On retire d’abord l’écart du total. Combien reste-t-il ?', T - d, [T + d, T, d], `${T} − ${d} = ${T - d}.`, unit),
      this._numStep(`On partage en deux. Combien pour ${A} ?`, s, [T - d, s + d, s + 1], `${T - d} ÷ 2 = ${s}.`, unit),
      ...(big ? [this._numStep(`On ajoute l’écart. Combien pour ${B} ?`, s + d, [s, s + 2 * d, T], `${s} + ${d} = ${s + d}.`, unit)] : [])];
    q.figure = this.stripFig([{ n: A, c: [['?', 3]] }, { n: B, c: [['?', 3], [String(d), 2, 1]] }], T); return q;
  },
  w2() {
    const [n, r, x, T] = this._parts();
    const q = this._num('Les boîtes ont toutes la même masse. Combien pèse une boîte ?', x, [T - r, (T + r) % n ? x + 1 : (T + r) / n, T % n ? x + 2 : T / n], `On retire le poids : ${T} − ${r} = ${T - r}. On partage : ${T - r} ÷ ${n} = ${x}.`, 'kg');
    q.figure = this.scaleFig(n, r, T); return q;
  },
  f2() {
    const [n, r, , T] = this._parts();
    const q = LitKit._q('Tu cherches la masse d’une boîte. Que fais-tu d’abord ?', `Retirer le poids de ${r} kg`, [`Partager ${T} kg en ${n}`, `Ajouter ${r} kg`, 'Retirer une boîte'], 'Sans le poids, il ne reste que des boîtes identiques : on peut alors partager.');
    q.figure = this.scaleFig(n, r, T); return q;
  },

  // ---------- e3 : x + b = c ou x − b = c (5e) ----------
  _sum(dec) {   // [x, b] différents, décimaux à un chiffre si dec
    let x, b; do { x = dec ? this._i(21, 180) / 10 : this._i(5, 40); b = dec ? this._i(11, 95) / 10 : this._i(4, 25); } while (x === b || (dec && (Number.isInteger(x) || Number.isInteger(b)))); return [x, b];
  },
  _undo(plus, b) { return plus ? `soustraire ${this._v(b)}` : `ajouter ${this._v(b)}`; },
  a3(o = {}) {
    const plus = o.plus !== undefined ? o.plus : Math.random() < 0.5, [x, b] = this._sum(Math.random() < 0.3), c = plus ? x + b : LitKit._r(x + b) - b;
    const C = plus ? LitKit._r(x + b) : LitKit._r(c), X = plus ? x : LitKit._r(C + b);
    return this._num(`Quelle est la solution de cette équation ?<br>x ${plus ? '+' : '−'} ${this._v(b)} = ${this._v(C)}`, X, [plus ? C + b : C - b, C, X + 1], `L’opération inverse est de ${this._undo(plus, b)} : ${this._v(C)} ${plus ? '−' : '+'} ${this._v(b)} = ${this._v(X)}.`);
  },
  b3() {
    const plus = Math.random() < 0.5, [m, b] = this._sum(Math.random() < 0.35), x = plus ? m : LitKit._r(m + b), c = plus ? LitKit._r(m + b) : m, B = this._v(b), C = this._v(c);
    const why = `L’opération inverse est de ${this._undo(plus, b)} : ${C} ${plus ? '−' : '+'} ${B} = ${this._v(x)}.`;
    const q = this._num(`« Je pense à un nombre. ${plus ? 'J’ajoute' : 'Je soustrais'} ${B}. Je trouve ${C}. » Quel est ce nombre ?`, x, [plus ? c + b : c - b, c, b], why);
    q.subs = [this._pick4('On l’appelle x. Quelle équation traduit cette énigme ?', `x ${plus ? '+' : '−'} ${B} = ${C}`, [`x ${plus ? '−' : '+'} ${B} = ${C}`, `${B}x = ${C}`, `x + ${C} = ${B}`], `On ${plus ? 'ajoute' : 'soustrait'} ${B} au nombre cherché.`),
      this._pick4('Quelle opération permet de retrouver x ?', this._S(this._undo(plus, b)), [this._S(this._undo(!plus, b)), `Diviser par ${B}`, `Multiplier par ${B}`], `C’est l’opération inverse.`),
      this._step('Combien vaut x ?', q)];
    return q;
  },
  w3() {
    const [x, b] = this._sum(false), c = x + b, q = this._num('On appelle x la masse de la boîte, en kg. Combien vaut x ?', x, [c + b, c, b], `On retire le poids : ${c} − ${b} = ${x}.`);
    q.figure = this.scaleFig(1, b, c, 'x'); return q;
  },
  q3() {
    const [x, b] = this._sum(false), c = x + b, q = LitKit._q('Quelle équation traduit ce dessin ?', `x + ${b} = ${c}`, [`${b}x = ${c}`, `x − ${b} = ${c}`, `x + ${c} = ${b}`], `La boîte et le poids pèsent ${c} kg ensemble.`);
    q.figure = this.scaleFig(1, b, c, 'x'); return q;
  },

  // ---------- e4 : ax = c (5e) ----------
  a4(o = {}) {
    if (o.dec === undefined && Math.random() < 0.1) { const a = this._i(2, 9);
      return { ...LitKit._q(`Quelle est la solution de cette équation ?<br>${a}x = 0`, '0', [String(a), `1/${a}`, 'Aucune solution'], `On divise par ${a} : 0 ÷ ${a} = 0. La solution est zéro.`), write: { mode: 'num', target: '0' } }; }
    const [a, r, c] = this._prod(o.dec !== undefined ? o.dec : Math.random() < 0.5);
    return this._num(`Quelle est la solution de cette équation ?<br>${a}x = ${c}`, r, [c - a, a * c, c + a], `L’opération inverse est de diviser par ${a} : ${c} ÷ ${a} = ${this._v(r)}.`);
  },
  b4() { const [a, c] = this._fr(); return this._fracQ(`Quelle est la solution exacte de cette équation ?<br>${a}x = ${c}`, a, c, `L’opération inverse est de diviser par ${a}.`); },
  w4() {
    let n, r, c; do { [n, r, c] = this._prod(Math.random() < 0.3); } while (n > 6);
    const ask = Math.random() < 0.5;
    const q = ask ? this._num('On appelle x la masse d’une boîte, en kg. Combien vaut x ?', r, [c - n, c + n, n * c], `On partage : ${c} ÷ ${n} = ${this._v(r)}.`)
      : LitKit._q('Quelle équation traduit ce dessin ?', `${n}x = ${c}`, [`x + ${n} = ${c}`, `${c}x = ${n}`, `x − ${n} = ${c}`], `${n} boîtes de masse x pèsent ${c} kg.`);
    q.figure = this.scaleFig(n, 0, c, 'x'); return q;
  },

  // ---------- e5 : traduire un problème (5e) ----------
  // k : '+', '−' ou '×' ; { text, let: ce que désigne x, ask, unit, x, b, c }
  _story(k) {
    if (k === '×') {
      const V = this._p(['price', 'rect', 'laps']), dec = V !== 'laps' && Math.random() < 0.5, [a, x, c] = this._prod(dec);
      return { k, b: a, c, x, ...(V === 'price' ? { text: `${a} places de cinéma identiques coûtent ${c} €.`, let: 'le prix d’une place, en euros', ask: 'Quel est le prix d’une place ?', unit: '€', why: `On multiplie le prix d’une place par ${a}.` }
        : V === 'rect' ? { text: `Un rectangle a un côté de ${a} cm et une aire de ${c} cm².`, let: 'la mesure de l’autre côté, en cm', ask: 'Combien mesure l’autre côté ?', unit: 'cm', why: 'L’aire est le produit des deux côtés.' }
        : { text: `Lina fait ${a} fois le même parcours. Elle court ${c} km en tout.`, let: 'la longueur du parcours, en km', ask: 'Quelle est la longueur du parcours ?', unit: 'km', why: `On multiplie la longueur du parcours par ${a}.` }) };
    }
    let x, b; do { x = this._i(12, 60); b = this._i(5, 28); } while (x === b || (k === '−' && x - b < 3));
    const c = k === '+' ? x + b : x - b;
    return { k, b, c, x, ...(k === '+' ? this._p([
      { text: `Un jeu coûte ${b} € de plus qu’un livre. Le jeu coûte ${c} €.`, let: 'le prix du livre, en euros', ask: 'Quel est le prix du livre ?', unit: '€', why: `Le prix du jeu est celui du livre, plus ${b} €.` },
      { text: `Léo gagne ${b} points. Il a maintenant ${c} points.`, let: 'le nombre de points au départ', ask: 'Combien de points avait-il au départ ?', unit: 'points', why: `On ajoute ${b} points au nombre de départ.` },
      { text: `Une plante a grandi de ${b} cm. Elle mesure maintenant ${c} cm.`, let: 'sa taille au départ, en cm', ask: 'Combien mesurait-elle au départ ?', unit: 'cm', why: `On ajoute ${b} cm à la taille de départ.` }])
      : this._p([
      { text: `Après avoir dépensé ${b} €, Maya a encore ${c} €.`, let: 'la somme de départ, en euros', ask: 'Combien avait-elle au départ ?', unit: '€', why: `On retire ${b} € à la somme de départ.` },
      { text: `Après une réduction de ${b} €, un pull coûte ${c} €.`, let: 'le prix avant la réduction, en euros', ask: 'Quel était le prix avant la réduction ?', unit: '€', why: `On retire ${b} € au prix de départ.` },
      { text: `Tom donne ${b} cartes. Il lui en reste ${c}.`, let: 'le nombre de cartes au départ', ask: 'Combien de cartes avait-il au départ ?', unit: 'cartes', why: `On retire ${b} cartes au nombre de départ.` }])) };
  },
  _eqs(s) {   // équation juste, puis trois fausses (solutions toutes différentes)
    const { k, b, c } = s;
    return k === '×' ? [`${b}x = ${c}`, [`x + ${b} = ${c}`, `x − ${b} = ${c}`, `${c}x = ${b}`]] : k === '+' ? [`x + ${b} = ${c}`, [`x − ${b} = ${c}`, `${b}x = ${c}`, `x + ${c} = ${b}`]] : [`x − ${b} = ${c}`, [`x + ${b} = ${c}`, `${b}x = ${c}`, `x ÷ ${b} = ${c}`]];
  },
  a5(o = {}) {
    const s = this._story(this._p(o.k || ['+', '−', '×'])), [right, wrongs] = this._eqs(s);
    return LitKit._q(`${s.text} Soit x ${s.let}. Quelle équation traduit ce problème ?`, right, wrongs, `${s.why} L’équation est ${right}.`);
  },
  b5(o = {}) {
    const s = this._story(this._p(o.k || ['+', '−', '×'])), { k, b, c, x } = s, [right, wrongs] = this._eqs(s), inv = { '+': '−', '−': '+', '×': '÷' }[k];
    const q = this._num(`${s.text} ${s.ask}`, x, k === '×' ? [c - b, b * c, c + b] : [k === '+' ? c + b : Math.abs(c - b), c, b], `Avec l’équation ${right}, on calcule ${c} ${inv} ${b} = ${this._v(x)}.`, s.unit);
    q.subs = [this._pick4(`Soit x ${s.let}. Quelle équation ?`, right, wrongs, s.why),
      this._pick4('Quel calcul donne x ?', `${c} ${inv} ${b}`, k === '×' ? [`${c} − ${b}`, `${c} × ${b}`, `${b} ÷ ${c}`] : [`${c} ${k} ${b}`, `${c} ÷ ${b}`, `${c} × ${b}`], 'On utilise l’opération inverse.'),
      this._step(s.ask, { ...q, explain: `${c} ${inv} ${b} = ${this._v(x)}. On vérifie : ${this._v(k === '×' ? b : x)} ${k} ${this._v(k === '×' ? x : b)} = ${c}.` })];
    return q;
  },

  question(kind, o) {
    const q = this[kind](o || {}), tie = s => this.tie(s);
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${/<br>|\d/.test(q.prompt) || q.figure ? '' : q.choices[q.answerIndex]}`;   // énoncé fixe : la bonne réponse distingue les questions
    for (const k of q.tied ? ['explain'] : ['prompt', 'explain']) q[k] = tie(q[k]);
    q.choices = q.choices.map(t => this.tieEq(t));
    for (const s of q.subs || []) { if (s.choices) s.choices = s.choices.map(t => this.tieEq(t)); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const [grade, kinds] of [[1, ['a1', 'b1', 'w1', 'd1', 'a2', 'b2', 'w2', 'f2']], [2, ['a3', 'b3', 'w3', 'q3', 'a4', 'b4', 'w4', 'a5', 'b5']]])
  for (const kind of kinds) ExerciseGenerators.KINDS.medium.push({ grade, cat: 'equation', make() { return EqKit.question(kind); } });
