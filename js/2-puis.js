/* ===== 2 · DATA/GÉNÉRATEUR « PUISSANCES » (4e : pu1 à pu4, puissances de 10). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, c… = choix (séries). Contenu et corrections : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md.
   Un nombre décimal est gardé en ENTIERS [m, e] = m × 10^e : jamais d'erreur d'arrondi (0,000 1 = [1, −4]).
   Les 4 choix sont différents en VALEUR, sauf en pu4 : 48 × 10⁴ est égal à 480 000 sans être une notation scientifique (accord du propriétaire, 29/12/2026 ; comme f16). */
const PuisKit = {
  _p(a) { return LitKit._p(a); },
  sup(n) { return String(n).replace(/./g, c => (c === '-' || c === '−' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])); },
  p10(n) { return '10' + this.sup(n); },
  _n(n) { return String(n).replace('-', '−'); },
  // Chiffres groupés par trois, espaces insécables : « 1234567,00012 » → « 1 234 567,000 12 »
  group(s) { const [i, d] = String(s).split(','); return i.replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') + (d === undefined ? '' : ',' + d.replace(/(\d{3})(?=\d)/g, '$1\u00a0')); },
  // m × 10^e en écriture décimale (m entier, signe compris)
  raw(m, e) {
    const s = String(Math.abs(m)); if (e >= 0) return (m < 0 ? '−' : '') + s + (m ? '0'.repeat(e) : '');
    const t = s.padStart(1 - e, '0'), i = t.slice(0, e), d = t.slice(e).replace(/0+$/, ''); return (m < 0 ? '−' : '') + i + (d ? ',' + d : '');
  },
  dec(m, e = 0) { return this.group(this.raw(m, e)); },
  _d(m) { return String(Math.abs(m)).length - 1; },                              // 48 → 1 chiffre après la virgule dans 4,8
  sci(m, n, shift = 0) { return `${this.dec(m, shift - this._d(m))} × ${this.p10(n - shift)}`; },   // nombre de chiffres m, exposant n ; shift = 1 : 48 × 10⁴ au lieu de 4,8 × 10⁵
  val(m, n) { return this.dec(m, n - this._d(m)); },                            // écriture décimale de sci(m, n)

  // Tableau de numération : une ligne par nombre, colonnes 10^hi … 10^lo ; le trait épais suit la colonne des unités. `hit` = colonne mise en valeur (exposant)
  table(rows, hit) {
    const P = rows.map(r => { const [i, d = ''] = r.replace(/[\s−]/g, '').split(','); return { i, d }; }), hi = Math.max(...P.map(p => p.i.length - 1)), lo = -Math.max(...P.map(p => p.d.length)), cols = [];
    for (let k = hi; k >= lo; k--) cols.push(k);
    const at = (p, k) => (k >= 0 ? p.i[p.i.length - 1 - k] : p.d[-k - 1]) || '', cls = k => { const c = [k === 0 && lo < 0 ? 'unit' : '', k === hit ? 'hit' : ''].filter(Boolean).join(' '); return c ? ` class="${c}"` : ''; };
    return `<table class="thtab numtab"><tr>${cols.map(k => `<th scope="col"${cls(k)}>${k ? this.p10(k) : '1'}</th>`).join(' ')}</tr>${P.map(p => `<tr>${cols.map(k => `<td${cls(k)}>${at(p, k)}</td>`).join(' ')}</tr>`).join('')}</table>`;
  },
  // Suite des divisions par 10, de 1 000 jusqu'à 10^lo ; les `fresh` dernières lignes sont mises en valeur
  suite(lo, fresh = 1, powers = true) {
    const L = []; for (let k = 3; k >= lo; k--) L.push(k);
    return `<table class="thtab suite"><tr><th scope="col">÷ 10 par ligne ⬇</th>${powers ? ' <th scope="col">Puissance</th>' : ''}</tr>${L.map((k, i) => { const c = i >= L.length - fresh ? ' class="hit"' : ''; return `<tr><td${c}>${this.dec(1, k)}</td>${powers ? ` <td${c}>${this.p10(k)}</td>` : ''}</tr>`; }).join('')}</table>`;
  },

  // Espaces insécables : nombres groupés, puis × et ÷ ; une ligne ne se coupe qu'après « = »
  tie(s) {
    return String(s).split(/(<[^>]*>)/).map((t, i) => (i % 2 ? t : t.replace(/(?<=\d) (?=\d{3}(?!\d))/g, '\u00a0').replace(/(?<=,\d{3}(?:[\u00a0 ]\d{3})*) (?=\d{1,3}(?!\d))/g, '\u00a0')
      .replace(/(?<=[\d…⁰¹²³⁴⁵⁶⁷⁸⁹ⁿa⟧)]) ([×÷]) (?=[\d…⟦(−])/g, '\u00a0$1\u00a0').replace(/(?<=[\d⁰¹²³⁴⁵⁶⁷⁸⁹]) (?=(?:[GMk]?Wh|cm)(?![a-zé]))/g, '\u00a0').replace(/ =/g, '\u00a0=').replace(/ (?=[:?!»;])/g, '\u00a0').replace(/« /g, '«\u00a0')
      .replace(/\(⟦([^⟧]*)⟧\)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, '<span class="bigp">(</span>⟦$1⟧<span class="bigp">)</span><span class="bigs">$2</span>'))).join('');
  },

  // Question dont la réponse est un nombre : 4 nombres différents, réponse écrite au clavier. Nombres = textes déjà composés
  _num(prompt, right, wrongs, explain, note) {
    const w = [...new Set(wrongs)].filter(x => x !== right).slice(0, 3);
    return { prompt, ...LitKit._choices(right, w), explain, write: { mode: 'num', exact: true, target: right.replace(/\s/g, ''), show: right, note: note || 'Ce n’est pas le bon nombre : compte de nouveau.' } };
  },
  _exp(prompt, n, wrongs, explain) { return this._num(prompt, this._n(n), wrongs.map(x => this._n(x)), explain, 'Ce n’est pas le bon exposant : vérifie son signe et compte de nouveau.'); },
  _step(t, q) { return { t, choices: q.choices, right: q.answerIndex, e: q.explain, write: q.write }; },
  _prod(n) { return Array(n).fill('10').join(' × '); },
  _one(e) { return this.dec(1, e); },
  // « 2 unités deviennent 2 centaines »
  RANK: { 2: 'centaine', 3: 'millier', 4: 'dizaine de mille', 5: 'centaine de mille', '-2': 'centième', '-3': 'millième', '-4': 'dix-millième' },
  _move(m, n) { const a = Number(String(m)[0]), pl = (w, k) => (k < 2 ? w : w.replace(/^\S+?(?= |$)/, x => x + 's')); return `${a} ${pl('unité', a)} ${a > 1 ? 'deviennent' : 'devient'} ${a} ${pl(this.RANK[n], a)}`; },

  // ---------- pu1 : exposant positif ----------
  a1() {
    const n = this._p([2, 3, 5, 6, 7]), v = this._p([0, 1, 2]), V = this._one(n), P = `${this._prod(n)}`;
    if (v === 0) return this._exp(`On écrit ce produit avec une puissance de 10 :<br>${P}<br>Quel est l’exposant ?`, n, [n + 1, n - 1, 10 * n], `On compte les facteurs égaux à 10 : il y en a ${n}.<br>${n > 6 ? 'Ce produit est égal à' : `${P} =`} ${this.p10(n)}`);
    if (v === 1) return this._num(`Quelle est l’écriture décimale de ${this.p10(n)} ?`, V, [this.dec(10 * n), this._one(n - 1), this._one(n + 1)], `C’est le produit de ${n} facteurs égaux à 10. On écrit ${n} zéros après le chiffre 1.<br>${this.p10(n)} = ${V}`, 'Ce n’est pas ça : écris le produit en entier, puis compte les zéros.');
    return this._num(`Le nombre ${V} est un produit de facteurs tous égaux à 10. Combien y a-t-il de facteurs ?`, String(n), [n + 1, n - 1, 10 * n].map(String), `Il y a ${n} zéros après le chiffre 1, donc ${n} facteurs égaux à 10.<br>${V} = ${this.p10(n)}`);
  },
  POS: [['Une salle de cinéma compte # places.', 2], ['Un paquet contient # feuilles.', 2], ['Un village compte # habitants.', 3], ['Une salle de concert compte # places.', 3], ['Un stade accueille # spectateurs.', 4], ['Un collège a imprimé # feuilles.', 4], ['Un stade accueille # spectateurs.', 5], ['Une bibliothèque possède # livres.', 4], ['Une bibliothèque possède # livres.', 5], ['Une ville compte # habitants.', 5], ['Une ville compte # habitants.', 6], ['Une forêt compte # arbres.', 5], ['Une forêt compte # arbres.', 6], ['Un jeu vidéo a enregistré # parties.', 6], ['Un jeu vidéo a enregistré # parties.', 7], ['Une vidéo a été vue # fois.', 5], ['Une vidéo a été vue # fois.', 6], ['Une vidéo a été vue # fois.', 7]],
  b1() {
    const [t, n] = this._p(this.POS), V = this._one(n), e = `Il y a un chiffre 1, puis ${n} zéros : l’exposant est ${n}.<br>${V} = ${this.p10(n)}`, W = [n + 1, n - 1, 10 * n];
    const q = this._exp(`${t.replace('#', V)} On écrit ce nombre avec une puissance de 10. Quel est l’exposant ?`, n, W, e);
    q.long = `${t.replace('#', V)} On écrit ce nombre avec une puissance de 10.`;
    q.subs = [this._step(`Combien de chiffres faut-il pour écrire ${V} ?`, this._num('', String(n + 1), [n, n + 2, 10 * n].map(String), `Un chiffre 1 et ${n} zéros, donc ${n + 1} chiffres.`, 'Compte tous les chiffres, le 1 compris.')), this._step('Quel est l’exposant de la puissance de 10 ?', q)];
    return q;
  },
  c1() {
    const n = this._p([2, 3, 4, 5, 6, 7]), V = this._one(n), rev = Math.random() < 0.5;
    return rev ? LitKit._q(`Quelle puissance de 10 est égale à ${V} ?`, this.p10(n), [n + 1, n - 1, n + 2].map(k => this.p10(k)), `Il y a ${n} zéros après le chiffre 1.<br>${V} = ${this.p10(n)}`)
      : LitKit._q(`Quel produit est égal à ${this.p10(n)} ?`, this._prod(n), [`10 × ${n}`, this._prod(n + 1), n > 2 ? this._prod(n - 1) : this._prod(n + 2)], `L’exposant est ${n} : on écrit ${n} facteurs égaux à 10.`);
  },

  // ---------- pu2 : exposant négatif ----------
  a2() {
    const n = this._p([1, 2, 4, 5, 6]), v = this._p([0, 1, 2]), D = this._one(-n), P = this.p10(-n), F = `⟦1|${this.p10(n)}⟧`, rk = n === 1 ? '1er' : n + 'e';
    if (v === 2) return this._exp(`Quel est l’exposant de la puissance de 10 égale à ${D} ?`, -n, [n, -n - 1, 1 - n], `Le chiffre 1 est au ${rk} rang après la virgule.<br>${D} = ${P}`);
    return this._num(`${v ? '' : `${P} = ${F}<br>`}Quelle est l’écriture décimale de ${P} ?`, D, ['−' + this._one(n), this._one(-n - 1), '−' + D], `C’est un nombre positif, et le chiffre 1 est au ${rk} rang après la virgule.<br>${P} = ${F} = ${D}`, 'Ce n’est pas ça : le nombre est positif, et l’exposant donne le rang du chiffre 1.');
  },
  NEG: [['Une souris mesure environ # m.', 1], ['Une fourmi mesure environ # m.', 2], ['Une abeille mesure environ # m.', 2], ['Une graine de tournesol mesure environ # m.', 2], ['Une carte bancaire a une épaisseur d’environ # m.', 3], ['Un gros grain de sable mesure environ # m.', 3], ['L’éclair d’un appareil photo dure environ # s.', 3], ['Une feuille de papier a une épaisseur d’environ # m.', 4], ['Un cheveu a une épaisseur d’environ # m.', 4], ['Un globule rouge mesure environ # m.', 5], ['Un petit grain de pollen mesure environ # m.', 5], ['Une gouttelette de brouillard mesure environ # m.', 5], ['Une bactérie mesure environ # m.', 6], ['Une particule de fumée mesure environ # m.', 6]],
  b2() {
    const [t, n] = this._p(this.NEG), V = this._one(n), F = `⟦1|${V}⟧`, G = `⟦1|${this.p10(n)}⟧`, T = `${t.replace('#', F)} On écrit ${F} avec une puissance de 10.`;
    const q = this._exp(`${T} Quel est l’exposant ?`, -n, [n, -n - 1, 1 - n], `On écrit le dénominateur avec une puissance de 10, puis on utilise la définition.<br>${F} = ${G} = ${this.p10(-n)}`);
    q.long = T;
    q.subs = [this._step(`Le dénominateur est ${V}. Quel est l’exposant de la puissance de 10 égale à ${V} ?`, this._exp('', n, [n + 1, n - 1 || 10, -n], `${V} = ${this.p10(n)}`)), this._step(`Quel est donc l’exposant de la puissance de 10 égale à ${F} ?`, this._exp('', -n, [n, -n - 1, 1 - n], `L’inverse de ${this.p10(n)} s’écrit avec l’exposant opposé.<br>${G} = ${this.p10(-n)}`))];
    return q;
  },
  c2() {
    const n = this._p([2, 3, 4, 5, 6]), P = this.p10(-n), v = this._p([0, 1]), f = k => (v ? `⟦1|${this._one(k)}⟧` : `⟦1|${this.p10(k)}⟧`);
    return LitKit._q(`Quelle écriture est égale à ${P} ?`, f(n), ['−' + this.p10(n), this.p10(n), f(n + 1)], `Par définition, c’est l’inverse de ${this.p10(n)} : un nombre positif, plus petit que 1.<br>${P} = ${f(n)}`);
  },

  // ---------- pu3 : multiplier par une puissance de 10 ----------
  _why3(m, n) { const k = Math.abs(n), V = this._one(k); return `${n > 0 ? `Chaque chiffre prend une valeur ${V} fois plus grande` : `On divise par ${V} : chaque chiffre prend une valeur ${V} fois plus petite`}. ${this._move(m, n)}.<br>${this.sci(m, n)} = ${this.val(m, n)}`; },
  a3() {
    const m = this._p([14, 23, 36, 46, 53, 61, 81]), n = this._p([-4, -3, -2, 2, 3, 4, 5]), aid = Math.random() < 0.4, k = Math.abs(n), trap = this.group(this.raw(m, -1) + '0'.repeat(k)), near = this._p([1, -1]);
    return this._num(`${aid ? `${this.p10(n)} = ${n > 0 ? this._one(n) : `⟦1|${this._one(k)}⟧`}<br>` : ''}Quelle est l’écriture décimale de ${this.sci(m, n)} ?`, this.val(m, n), n > 0 ? [trap, this.val(m, -n), this.val(m, n + near)] : [this.val(m, -n), this.val(m, n - 1), this.val(m, n + 1)],
      this._why3(m, n) + (n > 0 ? `<br>Écrire ${trap} ne change pas la valeur de ${this.dec(m, -1)}.` : ''), 'Ce n’est pas ça : aide-toi d’un tableau de numération, chaque chiffre change de rang.');
  },
  SMALL: [['Un morceau de fil mesure # m.', 2], ['Un flacon contient # L.', 2], ['Un insecte mesure # m.', 3], ['Une cuillère contient # L.', 3], ['Un grain de sable mesure # m.', 4]],
  b3() {
    const m = this._p([13, 27, 49, 56, 82]), [t, n] = this._p(this.SMALL), S = this.sci(m, -n), D = this.val(m, -n), V = this._one(n), W = [this.val(m, n), this.val(m, -n - 1), this.val(m, 1 - n)];
    const f = this._frac3(m, n), T = t.replace('#', S), q = this._num(`${T} Quelle est l’écriture décimale de ce nombre ?`, D, W, this._why3(m, -n), 'Ce n’est pas ça : chaque chiffre prend une valeur plus petite.');
    q.long = T;
    q.subs = [this._step(`Multiplier par ${this.p10(-n)}, c’est diviser par quel nombre ?`, this._num('', V, [this._one(n - 1), this._one(n + 1), String(10 * n)], `${this.p10(-n)} = ⟦1|${V}⟧`, 'Écris 10 avec l’exposant positif, puis calcule.')), this._step(`Quelle est l’écriture décimale de ${S} ?`, q),
      { t: `Quelle fraction est égale à ${D} ?`, choices: f.choices, right: f.answerIndex, e: f.explain }];
    return q;
  },
  _frac3(m, n) { const F = k => `⟦${m}|${this._one(k)}⟧`, D = this.val(m, -n); return { ...LitKit._choices(F(n + 1), [F(n), F(n - 1), F(n + 2)]), explain: `Il y a ${n + 1} chiffres après la virgule.<br>${D} = ${F(n + 1)}` }; },
  c3() { const m = this._p([13, 27, 49, 56, 82]), n = this._p([2, 3, 4]), f = this._frac3(m, n), S = this.sci(m, -n); return { prompt: `Quelle fraction est égale à ${S} ?`, choices: f.choices, answerIndex: f.answerIndex, explain: `On passe par l’écriture décimale.<br>${S} = ${this.val(m, -n)}<br>${f.explain}` }; },

  // ---------- pu4 : notation scientifique ----------
  F1: [[65, 3], [48, 5], [912, 6], [73, 7], [105, 5], [-24, 4], [4, -2], [72, -3], [51, -4], [86, -6], [304, -5], [-95, -3]],   // les 12 nombres du découpage
  _why4(m, n) { const k = Math.abs(n), V = this._one(k), a = this.dec(m, -this._d(m)); return `Le nombre devant est ${a}. De ${a} à ${this.val(m, n)}, on ${n > 0 ? 'multiplie' : 'divise'} par ${V}.<br>${this.val(m, n)} = ${this.sci(m, n)}`; },
  _sciQ(prompt, m, n) {
    const x = this.dec(Math.abs(m), 1 - this._d(m));
    return LitKit._q(prompt, this.sci(m, n), [this.sci(m, n, 1), this.sci(m, -n), this.sci(m, n + this._p([1, -1]) * (Math.abs(n) > 1 ? 1 : Math.sign(n)))], `${this._why4(m, n)}<br>${this.sci(m, n, 1)} a la même valeur, mais ${m < 0 ? `sans le signe moins, ${x}` : x} n’est pas inférieur à 10.`);
  },
  a4() { const [m, n] = this._p(this.F1); return this._sciQ(`Quelle est la notation scientifique de ${this.val(m, n)} ?`, m, n); },
  _draw4() { let m, n; do { m = this._p([16, 28, 33, 47, 59, 74, 207, 815, 3]); n = this._p([-5, -4, -3, -2, 3, 4, 5, 6, 7]); } while (n < -4 && m > 99); return [Math.random() < 0.2 ? -m : m, n]; },
  b4() {
    const [m, n] = this._draw4(), V = this.val(m, n), d = this._d(m), a = this.dec(m, -d), T = `On écrit ${V} en notation scientifique.`;
    const q = this._sciQ(`Quelle est la notation scientifique de ${V} ?`, m, n); q.long = T;
    q.subs = [this._step('Quel est le nombre placé devant la puissance de 10 ?', this._num('', a, [this.dec(m, 1 - d), this.dec(m, -1 - d), this.dec(-m, -d)], `${m < 0 ? 'On garde le signe moins. Sans lui, le nombre' : 'Il'} est supérieur ou égal à 1 et strictement inférieur à 10.`, m < 0 ? 'Un seul chiffre, différent de 0, avant la virgule. N’oublie pas le signe moins.' : 'Un seul chiffre, différent de 0, avant la virgule.')),
      this._step('Quel est l’exposant de la puissance de 10 ?', this._exp('', n, [-n, n + 1, n - 1], this._why4(m, n)))];
    return q;
  },
  c4() {
    const [m, n] = this._draw4(), M = Math.abs(m), [a, b, c] = LitKit._mix([12, 25, 38, 62, 71]), e = () => this._p([-5, -4, -3, 3, 4, 5]), bad = [`${a} × ${this.p10(e())}`, `${this.dec(b, -2)} × ${this.p10(e())}`, `${this.dec(c * 10 + 5, -1)} × ${this.p10(e())}`];
    return LitKit._q('Laquelle de ces écritures est une notation scientifique ?', this.sci(M, n), bad, `Le nombre devant doit être supérieur ou égal à 1 et strictement inférieur à 10 : c’est le cas de ${this.dec(M, -this._d(M))} seulement.`);
  },

  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => T(t).replace(/ /g, '\u00a0');
    q.key = `Q:${q.prompt}${/\d/.test(q.prompt.replace(/de 10/g, '')) ? '' : q.choices[q.answerIndex]}`; if (!/\d/.test(q.prompt)) q.sig = '|' + q.choices[q.answerIndex];
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'puissance', make() { return PuisKit.question(kind); } });
