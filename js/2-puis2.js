/* ===== 2 · DATA/GÉNÉRATEUR « PUISSANCES », suite (4e : pu5 à pu8). Aucun DOM. Complète PuisKit (2-puis.js).
   a5, b5, c5, d5 = comparer, ordre de grandeur ; a6 à c6 = préfixes ; a7 à d7 = puissance d'un nombre ; a8 à c8 = priorités et signes.
   Ordre de grandeur (règle du 29/12/2026) : nombre devant inférieur à 5 → même exposant, sinon exposant suivant. Aucun tirage entre 5 et 5,5 :
   5,2 × 10⁴ est plus près de 10⁴ que de 10⁵, la phrase « puissance de 10 la plus proche » y serait fausse. */
Object.assign(PuisKit, {
  _oom(m, n) { return Number(String(Math.abs(m))[0]) < 5 ? n : n + 1; },
  _a(m) { return this.dec(m, -this._d(m)); },                     // nombre placé devant : 87 → 8,7
  // Échelle : lignes [colonne 1, colonne 2…], titres en tête
  rows(head, list, hit = -1) { return `<table class="thtab suite"><tr>${head.map(t => `<th scope="col">${t}</th>`).join(' ')}</tr>${list.map((r, i) => `<tr>${r.map(c => `<td${i === hit ? ' class="hit"' : ''}>${c}</td>`).join(' ')}</tr>`).join('')}</table>`; },
  // nombre complété si des mauvaises réponses coïncident : toujours 3 mauvaises réponses différentes
  _int4(prompt, right, wrongs, e, note) { const n = v => this._neg(v), w = [...new Set([...wrongs, right + 1, right - 1, right + 10, right + 2])].filter(x => x !== right).slice(0, 3); return this._num(prompt, n(right), w.map(n), e, note); },
  _neg(v) { return (v < 0 ? '−' : '') + this.group(String(Math.abs(v))); },

  // ---------- pu5 : comparer, ordre de grandeur ----------
  _four(n) {   // du plus grand au plus petit : l'exposant décide ; à exposant égal, le nombre devant
    const a = this._p([24, 27, 31, 36]), b = this._p([12, 14, 17, 19]), c = this._p([89, 92, 94, 97]), d = this._p([63, 68, 72, 78]);
    return [[a, n + 1], [b, n + 1], [c, n], [d, n]];
  },
  a5() {
    const n = this._p([-7, -6, -5, -4, 3, 4, 5, 6, 7]), L = this._four(n), big = Math.random() < 0.6, s = x => this.sci(x[0], x[1]), r = big ? L[0] : L[3], o = big ? L[1] : L[2];
    return LitKit._q(`Quel est le plus ${big ? 'grand' : 'petit'} de ces quatre nombres ?`, s(r), L.filter(x => x !== r).map(s), `On compare d’abord les exposants : le plus ${big ? 'grand' : 'petit'} est ${this._n(r[1])}.<br>À exposants égaux, on compare les nombres devant :<br>${this._a(r[0])} ${big ? '>' : '<'} ${this._a(o[0])}`);
  },
  // Grandeurs réelles arrondies (sources : docs/contenu/puissances_lot2.md)
  REAL: [['La distance entre la Terre et le Soleil est d’environ # km.', 15, 8], ['La lumière parcourt environ # m en une seconde.', 3, 8], ['La distance entre la Terre et la Lune est d’environ # km.', 384, 5], ['Le diamètre du Soleil est d’environ # km.', 139, 6], ['Il y a environ # êtres humains sur la Terre.', 82, 9], ['L’Everest a une altitude d’environ # m.', 88, 3],
    ['Une cellule de la peau mesure environ # m.', 3, -5], ['Un globule rouge mesure environ # m.', 7, -6], ['Une bactérie mesure environ # m.', 2, -6], ['Un grain de pollen mesure environ # m.', 25, -6], ['Un grain de sable mesure environ # m.', 3, -4], ['Une feuille de papier a une épaisseur d’environ # m.', 1, -4]],
  _whyO(m, n) { const a = this._a(m), k = this._oom(m, n); return k === n ? `Le nombre devant est ${a}. Il est inférieur à 5 : on garde l’exposant ${this._n(n)}.` : `Le nombre devant est ${a}. Il n’est pas inférieur à 5 : on prend l’exposant suivant, ${this._n(k)}.`; },
  b5() {
    const [t, m, n] = this._p(this.REAL), V = this.val(m, n), k = this._oom(m, n), T = t.replace('#', V);
    const q = this._exp(`${T} Son ordre de grandeur est une puissance de 10. Quel est son exposant ?`, k, [k === n ? n + 1 : n, k + (k === n ? -1 : 1), -k], `${V} = ${this.sci(m, n)}<br>${this._whyO(m, n)}`); q.long = T;
    q.subs = [this._step('Quel est l’exposant de sa notation scientifique ?', this._exp('', n, [-n, n + 1, n - 1], `${V} = ${this.sci(m, n)}`)), this._step(`On a trouvé ${this.sci(m, n)}. Quel est l’exposant de son ordre de grandeur ?`, this._exp('', k, [k === n ? n + 1 : n, k + (k === n ? -1 : 1), -k], this._whyO(m, n)))];
    return q;
  },
  c5() {
    const m = this._p([21, 28, 34, 43, 48, 61, 66, 73, 79, 85, 92]), n = this._p([-8, -7, -6, -4, -3, 3, 4, 5, 6, 8]), k = this._oom(m, n), near = `${Math.round(m / 10)} × ${this.p10(n)}`;
    return LitKit._q(`Quel est l’ordre de grandeur de ${this.sci(m, n)} ?`, this.p10(k), [this.p10(k === n ? n + 1 : n), near, this.p10(-k)], `${this._whyO(m, n)}<br>${near} est une valeur approchée, pas une puissance de 10.`);
  },
  d5() {
    const n = this._p([-6, -5, -4, 3, 4, 5, 6]), L = this._four(n), X = LitKit._mix([L[0], L[1], L[2]]), N = ['A', 'B', 'C'], up = [L[2], L[1], L[0]].map(x => N[X.indexOf(x)]), [p, q, r] = up, j = (...l) => l.join(' < ');
    return LitKit._q(`${X.map((x, i) => `${N[i]} = ${this.sci(x[0], x[1])}`).join('<br>')}<br>Range ces nombres dans l’ordre croissant.`, j(p, q, r), [j(q, r, p), j(r, q, p), j(p, r, q)], `Le plus petit est ${p} : il a le plus petit exposant.<br>${q} et ${r} ont le même exposant. On compare les nombres devant :<br>${this._a(L[1][0])} < ${this._a(L[0][0])}`);
  },

  // ---------- pu6 : préfixes ----------
  PRE: [['giga', 'G', 9], ['méga', 'M', 6], ['kilo', 'k', 3], ['milli', 'm', -3], ['micro', 'µ', -6], ['nano', 'n', -9]],
  UNIT: [['mètre', 'm'], ['litre', 'L'], ['gramme', 'g'], ['watt', 'W'], ['octet', 'o']],
  _pre(n) { return this.PRE.find(p => p[2] === n); },
  NOTE6: 'Ce n’est pas ça : pour une petite mesure, l’exposant est négatif. Cherche la puissance de 10 du préfixe.',
  a6() {
    const [name, s, n] = this._p(this.PRE), [u, U] = this._p(n > 0 ? [this.UNIT[0], this.UNIT[3], this.UNIT[4]] : this.UNIT.slice(0, 3)), k = this._p([2, 5, 6, 8, 9]), full = Math.random() < 0.5, left = full ? `${k} ${name}${u}s` : `${k} ${s}${U}`;
    const q = this._exp(`Complète cette égalité :<br>${left} = ${k} × 10<sup>…</sup> ${full ? u + 's' : U}<br>Quel est l’exposant ?`, n, [-n, n > 0 ? (n === 9 ? 6 : n + 3) : (n === -9 ? -6 : n - 3), n === 3 || n === -3 ? n * 3 : Math.sign(n) * 3], `Le préfixe ${name} correspond à ${this.p10(n)}.<br>${left} = ${k} × ${this.p10(n)} ${full ? u + 's' : U}`);
    q.write.note = this.NOTE6; return q;
  },
  // [phrase, chiffres, chiffres après la virgule, exposant du préfixe, unité, nom de l'unité au pluriel]
  MEAS: [['Une course à pied fait # km.', 42, 1, 3, 'm', 'mètres'], ['Une photo pèse # Mo.', 35, 1, 6, 'o', 'octets'], ['Une chanson pèse # Mo.', 8, 0, 6, 'o', 'octets'], ['Un film pèse # Go.', 24, 1, 9, 'o', 'octets'], ['Une clé USB peut contenir # Go.', 64, 0, 9, 'o', 'octets'], ['Une éolienne a une puissance de # MW.', 3, 0, 6, 'W', 'watts'], ['Un four a une puissance de # kW.', 25, 1, 3, 'W', 'watts'],
    ['Une pièce a une épaisseur de # mm.', 22, 1, -3, 'm', 'mètres'], ['Un globule rouge mesure # µm.', 7, 0, -6, 'm', 'mètres'], ['Un cheveu a une épaisseur de # µm.', 65, 0, -6, 'm', 'mètres'], ['Un virus mesure # nm.', 120, 0, -9, 'm', 'mètres'], ['Une goutte d’eau a un volume de # µL.', 50, 0, -6, 'L', 'litres'], ['Un comprimé contient # mg de vitamine C.', 500, 0, -3, 'g', 'grammes']],
  b6() {
    const [t, m, d, n, U, u] = this._p(this.MEAS), [name, s] = this._pre(n), a = this.dec(m, -d), V = this.dec(m, n - d), T = t.replace('#', a), J = `${a} ${s}${U} = ${a} × ${this.p10(n)} ${U}`, up = n > 0 ? [n === 9 ? 6 : n + 3, n === 3 ? 9 : 3] : [n === -9 ? -6 : n - 3, n === -3 ? -9 : -3], W = [...up, -n].map(x => this.dec(m, x - d)), e = `${J}<br>${a} ${s}${U} = ${V} ${U}`;
    const ask = `Convertis cette mesure en ${u}. Quel nombre trouves-tu ?`, q = this._num(`${T} ${ask}`, V, W, e, 'Ce n’est pas ça : remplace le préfixe par sa puissance de 10, puis calcule.'); q.long = T; q.write.unit = U;
    const s1 = this._step(`Le préfixe est « ${name} ». Quel est l’exposant de sa puissance de 10 ?`, this._exp('', n, [-n, ...up], `Le préfixe ${name} correspond à ${this.p10(n)}.<br>${J}`)); s1.write.note = this.NOTE6; q.subs = [s1, this._step(ask, q)];
    return q;
  },
  c6() {
    const [name, s, n] = this._p(this.PRE);
    if (Math.random() < 0.4) return LitKit._q(`Quel préfixe correspond à ${this.p10(n)} ?`, name, LitKit._mix(this.PRE.filter(p => p[2] !== n && p[2] !== -n).map(p => p[0])).slice(0, 2).concat(this._pre(-n)[0]), `Le préfixe ${name} (symbole ${s}) correspond à ${this.p10(n)}.`);
    const [, U] = this._p(n > 0 ? [this.UNIT[0], this.UNIT[3], this.UNIT[4]] : this.UNIT.slice(0, 3)), k = this._p([3, 4, 6, 7, 12, 15]), f = x => `${k} × ${this.p10(x)} ${U}`, near = n === 9 ? 6 : n === -9 ? -6 : n > 0 ? n + 3 : n - 3;
    return LitKit._q(`Quelle écriture est égale à ${k} ${s}${U} ?`, f(n), [f(-n), f(near), f(Math.abs(n) === 3 ? 3 * n : Math.sign(n) * 3)], `Le symbole ${s} est celui du préfixe ${name}, qui correspond à ${this.p10(n)}.`);
  },

  // ---------- pu7 : puissance d'un nombre ----------
  _fac(a, n) { return Array(n).fill(a).join(' × '); },
  POW: [[2, 3], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [5, 4], [6, 3], [10, 5]],
  DECP: [[2, 3], [5, 2], [4, 2], [1, 3], [1, 4], [3, 2], [2, 4]],   // 0,2³…
  a7() {
    if (Math.random() < 0.6) {
      const [a, n] = this._p(this.POW), v = a ** n;
      return this._int4(`Calcule ${a}${this.sup(n)}.`, v, [a * n, a ** (n - 1), a ** (n + 1), a + n], `On multiplie ${n} facteurs égaux à ${a}.<br>${a}${this.sup(n)} = ${this._fac(a, n)} = ${this._neg(v)}`, 'Ce n’est pas ça : écris le produit en entier, puis calcule.');
    }
    const [a, n] = this._p(this.DECP), A = `0,${a}`, v = this.dec(a ** n, -n);
    return this._num(`Calcule ${A}${this.sup(n)}.`, v, [this.dec(a * n, -1), this.dec(a ** n, -1), this.dec(a ** n, -n - 1), this.dec(a ** n, 1 - n)], `On multiplie ${n} facteurs égaux à ${A}.<br>${A}${this.sup(n)} = ${this._fac(A, n)} = ${v}`, 'Ce n’est pas ça : écris le produit en entier, puis compte les chiffres après la virgule.');
  },
  NEST: [['Un entrepôt a # allées. Chaque allée a # étagères. Chaque étagère porte # cartons.', 'cartons', ' Chaque carton contient # boîtes.', 'boîtes'], ['Une armoire a # étagères. Chaque étagère porte # classeurs. Chaque classeur contient # pochettes.', 'pochettes', ' Chaque pochette contient # photos.', 'photos'], ['Un collège a # bâtiments. Chaque bâtiment a # étages. Chaque étage a # salles.', 'salles', ' Chaque salle a # fenêtres.', 'fenêtres']],
  b7() {
    const four = Math.random() < 0.5, n = four ? 4 : 3, a = this._p(four ? [3, 5] : [4, 5, 6]), N = this._p(this.NEST), T = (N[0] + (four ? N[2] : '')).replace(/#/g, a), what = N[four ? 3 : 1], v = a ** n, P = `${a}${this.sup(n)}`;
    const q = this._int4(`${T} Combien y a-t-il de ${what} en tout ?`, v, [a * n, a ** (n - 1), a ** (n + 1)], `C’est un produit de ${n} facteurs égaux à ${a}.<br>${this._fac(a, n)} = ${P} = ${this._neg(v)}`, 'Ce n’est pas ça : on multiplie à chaque niveau, on n’additionne pas.'); q.long = T;
    q.subs = [this._step(`Le nombre de ${what} est une puissance de ${a}. Quel est l’exposant ?`, this._int4('', n, [a, a * n, n - 1, n + 1], `On multiplie ${n} facteurs égaux à ${a} :<br>${this._fac(a, n)} = ${P}`, 'Compte les facteurs du produit.')), this._step(`Combien y a-t-il de ${what} en tout ?`, q)];
    return q;
  },
  c7() {
    const [a, b] = this._p([[2, 3], [2, 5], [3, 5], [4, 5], [3, 7], [5, 6]]), n = this._p([2, 3]), f = (x, y) => `⟦${x}|${y}⟧`, P = `(${f(a, b)})${this.sup(n)}`;
    return LitKit._q(`Quel nombre est égal à ${P} ?`, f(a ** n, b ** n), [f(a ** n, b), f(a, b ** n), f(a * n, b * n)], `On multiplie ${n} fractions égales à ${f(a, b)} : les numérateurs entre eux, les dénominateurs entre eux.<br>${P} = ${Array(n).fill(f(a, b)).join(' × ')} = ${f(a ** n, b ** n)}`);
  },
  d7() {
    const [a, n] = this._p([[2, 3], [2, 5], [3, 4], [4, 3], [5, 3], [6, 4], [7, 3], [8, 3], [9, 4], [11, 3]]);
    return LitKit._q(`Quelle écriture est égale à ce produit ?<br>${this._fac(a, n)}`, `${a}${this.sup(n)}`, [`${n}${this.sup(a)}`, `${a} × ${n}`, `${a}${this.sup(n + 1)}`], `On compte ${n} facteurs égaux à ${a} : l’exposant est ${n}.<br>${this._fac(a, n)} = ${a}${this.sup(n)}`);
  },

  // ---------- pu8 : priorités et signes ----------
  a8() {
    const v = this._p([0, 1, 2, 3]), S = x => this.sup(x), note = 'Ce n’est pas ça : calcule d’abord la puissance.';
    if (v === 0) { const [k, b, n] = this._p([[5, 2, 3], [3, 4, 2], [4, 5, 2], [2, 5, 2], [10, 3, 2], [3, 2, 4], [2, 3, 3], [6, 10, 2]]), p = b ** n; return this._int4(`Calcule ${k} × ${b}${S(n)}.`, k * p, [(k * b) ** n, k * b * n, k + p], `On calcule d’abord la puissance :<br>${b}${S(n)} = ${p}<br>${k} × ${p} = ${this._neg(k * p)}`, note); }
    if (v === 1) { const [s, b, n] = this._p([[20, 3, 2], [30, 5, 2], [12, 2, 3], [40, 3, 3], [25, 4, 2], [100, 6, 2]]), p = b ** n; return this._int4(`Calcule ${s} − ${b}${S(n)}.`, s - p, [(s - b) ** n, s - b * n, s + p], `On calcule d’abord la puissance :<br>${b}${S(n)} = ${p}<br>${s} − ${p} = ${s - p}`, note); }
    if (v === 2) { const [s, b, n] = this._p([[1, 3, 2], [3, 4, 2], [5, 2, 3], [4, 5, 2], [6, 2, 4], [7, 10, 2]]), p = b ** n; return this._int4(`Calcule ${s} + ${b}${S(n)}.`, s + p, [(s + b) ** n, s + b * n, (s + b) * n], `On calcule d’abord la puissance :<br>${b}${S(n)} = ${p}<br>${s} + ${p} = ${s + p}`, note); }
    const [x, y] = this._p([[1, 3], [2, 3], [2, 5], [4, 6], [3, 5], [1, 4]]), s = x + y; return this._int4(`Calcule (${x} + ${y})².`, s * s, [x * x + y * y, x + y * y, 2 * s], `On calcule d’abord dans les parenthèses :<br>${x} + ${y} = ${s}<br>${s}² = ${s} × ${s} = ${s * s}`, 'Ce n’est pas ça : calcule d’abord dans les parenthèses.');
  },
  SIGN: [[3, 2], [4, 2], [5, 2], [6, 2], [2, 3], [3, 3], [5, 3], [10, 3], [3, 4], [10, 4]],
  _signed(a, n, par) {   // (−a)ⁿ ou −aⁿ : [écriture, produit, valeur, mauvais produits]
    const p = a ** n, neg = k => Array(k).fill(`(−${a})`).join(' × '), out = k => `−(${this._fac(a, k)})`;
    if (par) return [`(−${a})${this.sup(n)}`, neg(n), n % 2 ? -p : p, [n % 2 ? this._fac(a, n) : out(n), `(−${a}) × ${n}`, neg(n + 1)]];
    return [`−${a}${this.sup(n)}`, out(n), -p, [n % 2 ? this._fac(a, n) : neg(n), `(−${a}) × ${n}`, out(n + 1)]];
  },
  b8() {
    const [a, n] = this._p(this.SIGN), par = Math.random() < 0.6, [E, P, v, W] = this._signed(a, n, par), p = a ** n;
    const why = par ? `Les parenthèses contiennent le signe moins : on multiplie ${n} facteurs égaux à −${a}.` : `Sans parenthèses, l’exposant porte seulement sur ${a}. On calcule la puissance, puis on prend l’opposé.`;
    const sg = par ? `Il y a ${n} facteurs négatifs, un nombre ${n % 2 ? 'impair : le produit est négatif' : 'pair : le produit est positif'}.<br>` : '', pr = LitKit._choices(P, W), q = this._int4(`Calcule ${E}.`, v, [-v, -a * n, a * n, v * a], `${why}<br>${sg}${E} = ${P} = ${this._neg(v)}`, 'Ce n’est pas ça : regarde les parenthèses, puis compte les facteurs.');
    q.long = `On calcule ${E}.`; q.subs = [{ t: 'Quel produit faut-il calculer ?', choices: pr.choices, right: pr.answerIndex, e: `${why}<br>${E} = ${P}` }, this._step(`Quel est le résultat de ${E} ?`, { ...q, explain: `${sg}${E} = ${P} = ${this._neg(v)}` })];
    return q;
  },
  c8() {
    const [a, n] = this._p([[3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [3, 4], [10, 2], [10, 4]]), neg = Math.random() < 0.5, p = a ** n, sn = this.sup(n), o = a === 3 ? 5 : 3;
    // un seul nombre négatif : −aⁿ
    if (neg) return LitKit._q('Lequel de ces nombres est négatif ?', `−${a}${sn}`, [`(−${a})${sn}`, `(−${o})²`, `(−${a + 1}) × (−${o})`], `Sans parenthèses, on calcule la puissance, puis on prend l’opposé :<br>−${a}${sn} = −(${this._fac(a, n)}) = ${this._neg(-p)}`);
    return LitKit._q(`Quel calcul a pour résultat ${this._neg(p)} ?`, `(−${a})${sn}`, [`−${a}${sn}`, `(−${a}) × ${n}`, `(−${a})${this.sup(n + 1)}`], `On multiplie ${n} facteurs négatifs, un nombre pair : le produit est positif.<br>(−${a})${sn} = ${this._neg(p)}`);
  }
});
for (const kind of ['a5', 'b5', 'c5', 'd5', 'a6', 'b6', 'c6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'puissance', make() { return PuisKit.question(kind); } });
