/* ===== 2 · DATA QUESTIONS « STATISTIQUES », 4e : st6 à st10 (angles d'un diagramme circulaire, moyenne avec un tableau, médiane, moyenne ou médiane). Complète StatKit (2-stat.js). Aucun DOM. Notes : docs/contenu/statistiques_lot2.md =====
   On ne parle pas encore d'étendue (3e). Effectif total pair : on prend le milieu des deux valeurs centrales. */
Object.assign(StatKit, {
  _med(s) { const n = s.length, a = [...s].sort((x, y) => x - y); return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; },
  _sort(l) { return [...l].sort((a, b) => a - b); },
  // Bonnes réponses en degrés : le symbole ° est collé au nombre
  _deg(prompt, v, wrongs, e, note) { const q = this._num(prompt, v, wrongs, e, note, '°'); q.choices = q.choices.map(c => c.replace(' °', '°')); q.write.show = q.write.show.replace(' °', '°'); return q; },
  _stepDeg(t, v, wrongs, e, note) { const q = this._deg('', v, wrongs, e, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },
  // Mauvaises valeurs gardées : positives, au dixième (ou au demi), différentes de la bonne
  _keep(v, l) { return l.filter(w => w > 0 && Math.abs(w - v) > 1e-9 && Math.abs(w * 10 - Math.round(w * 10)) < 1e-9); },

  // ---------- st6 : construire un diagramme circulaire ----------
  DISKS: [
    { at: 'Dans une médiathèque', who: 'documents', of: 'les documents d’une médiathèque', n: ['Romans', 'BD', 'Films', 'Jeux'] }, { at: 'Dans un refuge', who: 'animaux', of: 'les animaux d’un refuge', n: ['Chats', 'Chiens', 'Lapins', 'Poules'] },
    { at: 'Chez un fleuriste', who: 'fleurs', of: 'les fleurs d’un bouquet', n: ['Roses', 'Tulipes', 'Iris', 'Lys'] }, { at: 'Dans un port', who: 'bateaux', of: 'les bateaux d’un port', n: ['Yachts', 'Barques', 'Kayaks', 'Canots'] },
    { at: 'Dans un club', who: 'sportifs', of: 'les sportifs d’un club', n: ['Boxeurs', 'Judokas', 'Nageurs', 'Coureurs'] }
  ],
  _low(n) { return n === 'BD' ? n : n.toLowerCase(); },
  // N personnes ou objets, k dans la part ; un élément vaut un nombre entier de degrés
  _ang() { for (;;) { const D = this._p(this.DISKS), N = this._p([18, 20, 24, 30, 36, 40, 45, 60, 72]), u = 360 / N, k = this._int(3, Math.floor(N * 0.65)), a = k * u; if (4 * k === N || 2 * k === N) continue; return { D, N, u, k, a, n: this._low(this._p(D.n)) }; } },
  _angW(o) { return [...(100 * o.k % o.N ? [] : [100 * o.k / o.N]), o.k, 360 - o.a, o.a + o.u, o.a / 2].filter(w => w !== o.a && w % 1 === 0); },
  _angE(o) { return `${o.N} ${o.D.who} correspondent à 360°. Pour un seul : 360 ÷ ${o.N} = ${o.u}, soit ${o.u}°. Puis ${o.k} × ${o.u} = ${o.a}.`; },
  a6() { const o = this._ang(); return this._deg(`${o.D.at}, on compte ${o.N} ${o.D.who}, dont ${o.k} ${o.n}. Dans un diagramme circulaire, quel angle représente les ${o.n} ?`, o.a, this._angW(o), this._angE(o), `Le disque entier mesure 360° pour ${o.N} ${o.D.who}.`); },
  b6() {
    for (;;) {
      const D = this._p(this.DISKS.slice(0, 4)), N = this._p([18, 20, 24, 30, 36, 40]), u = 360 / N, e = [this._int(3, N - 6), this._int(3, N - 6)]; e.push(N - e[0] - e[1]); if (e[2] < 3 || new Set(e).size < 3) continue;
      const i = this._p([0, 1, 2].filter(j => e[j] * 4 !== N && e[j] * 2 !== N)); if (i === undefined) continue;
      const k = e[i], n = LitKit._mix(D.n).slice(0, 3), o = { D, N, u, k, a: k * u }, T = `${D.at}, on a compté les ${D.who}.${this.grid(['', ...n], [['Effectif', ...e]])}`, q = `Quel angle représente « ${n[i]} » ?`, last = this._deg(`${T}${q}`, o.a, this._angW(o), this._angE(o), '');
      return { ...last, write: undefined, long: T, subs: [
        this._stepNum('Quel est l’effectif total ?', N, [3, N - e[0], N + 2, Math.max(...e), 360], `${e.join(' + ')} = ${N}`, 'Additionne les trois effectifs.'),
        this._stepDeg(`Le disque entier mesure 360° pour un effectif de ${N}. Quel angle correspond à un effectif de 1 ?`, u, [N, u + 1, u + 2, 100, 2 * u], `360 ÷ ${N} = ${u}`, `Partage 360 en ${N}.`),
        this._stepDeg(q, o.a, this._angW(o), `L’effectif est ${k} : ${k} × ${u} = ${o.a}.`, `Multiplie l’effectif par ${u}.`)] };
    }
  },
  c6() { const D = this._p(this.DISKS), n = this._low(this._p(D.n)), p = this._p([10, 15, 20, 30, 35, 40, 45, 55, 60, 65, 70]), a = p * 3.6, A = Math.round(a); return this._deg(`${D.at}, ${p} % des ${D.who} sont des ${n}. Dans un diagramme circulaire, quel angle représente les ${n} ?`, A, [p, 360 - A, A / 2, A + 18], `On calcule ${p} % de 360 : 360 × ${p} ÷ 100 = ${A}.`, 'Le disque entier, 100 %, mesure 360°.'); },
  // De l'angle à l'effectif
  d6() { const o = this._ang(); return this._num(`${o.D.at}, on compte ${o.N} ${o.D.who}. Dans le diagramme circulaire, les ${o.n} sont représentés par un angle de ${o.a}°. Combien y a-t-il de ${o.n} ?`.replace(/les (roses|tulipes|barques|poules|BD) sont représentés/, 'les $1 sont représentées'), o.k, [o.N - o.k, o.u, o.k + 2, o.a, o.k + 1].filter(w => w !== o.k), `Pour un seul : 360 ÷ ${o.N} = ${o.u}, soit ${o.u}°. Puis ${o.a} ÷ ${o.u} = ${o.k}.`, 'Cherche d’abord l’angle qui correspond à un effectif de 1.'); },
  // Angle manquant : le tour complet mesure 360°
  e6() {
    const D = this._p(this.DISKS), s = LitKit._mix(this._p([[140, 120, 100], [150, 130, 80], [165, 105, 90], [110, 135, 115], [120, 100, 80, 60], [130, 95, 75, 60], [145, 85, 70, 60], [90, 125, 80, 65]])), n = LitKit._mix(D.n), h = this._int(0, s.length - 1), v = s[h], rest = s.filter((_, i) => i !== h), t = 360 - v;
    return { ...this._deg(`Ce diagramme circulaire représente ${D.of}. Quel est l’angle de la part « ${n[h]} » ?`, v, [t, v + 10, v - 10, v + 20], `Un tour complet mesure 360°. On calcule 360 − ${rest.join(' − ')} = ${v}.`, 'La somme des angles est égale à 360°.'), figure: this.pie(s.map((x, i) => [n[i], x]), { deg: true, show: true, hide: h, start: this._int(0, 3) }) };
  },

  // ---------- st7 : moyenne avec un tableau d'effectifs ----------
  // tot : le total en question ; q : la moyenne en question ; obj : ce que l'on additionne ; who : les individus
  TABS: [
    { t: 'On a demandé à des élèves combien de livres ils ont lus cet été.', head: 'Livres', who: 'élèves', obj: 'livres', v: [0, 1, 2, 3, 4], q: 'Quel est le nombre moyen de livres par élève ?', tot: 'Combien de livres ont-ils lus en tout ?' },
    { t: 'Une guide a compté les œufs dans des nids.', head: 'Œufs', who: 'nids', obj: 'œufs', v: [1, 2, 3, 4, 5], q: 'Quel est le nombre moyen d’œufs par nid ?', tot: 'Combien d’œufs a-t-elle comptés en tout ?' },
    { t: 'Un jardinier a compté les fleurs de ses orchidées.', head: 'Fleurs', who: 'orchidées', obj: 'fleurs', v: [3, 4, 5, 6, 7], q: 'Quel est le nombre moyen de fleurs par orchidée ?', tot: 'Combien de fleurs a-t-il comptées en tout ?' },
    { t: 'Un port loue des bateaux. Voici leur nombre de places.', head: 'Places', who: 'bateaux', obj: 'places', v: [2, 4, 5, 6, 8], q: 'Quel est le nombre moyen de places par bateau ?', tot: 'Combien de places y a-t-il en tout ?' }
  ],
  _tm(lo = 1, hi = 8) {
    for (;;) {
      const S = this._p(this.TABS), e = S.v.map(() => this._int(lo, hi)), N = this._sum(e), s = this._sum(e.map((x, i) => x * S.v[i])), m = s / N; if (N < 10 || N > 30 || Math.abs(m * 10 - Math.round(m * 10)) > 1e-9 || e.some((x, i) => x === S.v[i]) || Math.abs(m - this._sum(S.v) / 5) < 0.15 || new Set(e).size < 3) continue;
      return { S, e, N, s, m: Math.round(m * 10) / 10, tab: this.grid([S.head, ...S.v], [['Effectif', ...e]]), prod: e.map((x, i) => `${x} × ${S.v[i]}`).join(' + ') };
    }
  },
  _tW(o) { return this._keep(o.m, [this._sum(o.S.v) / 5, o.s / 5, o.m + 1, o.m + 0.5, o.N / 5, o.m + 2]); },
  _tE(o) { return `Total : ${o.prod} = ${o.s}. Effectif total : ${o.N}. Moyenne : ${o.s} ÷ ${o.N} = ${this._v(o.m)}.`; },
  a7() { const o = this._tm(1, 6); return this._num(`${o.S.t}${o.tab}${o.S.q}`, o.m, this._tW(o), this._tE(o), 'Multiplie chaque valeur par son effectif, additionne, puis divise par l’effectif total.'); },
  b7() {
    const o = this._tm(), S = o.S, last = this._num(`${S.t}${o.tab}${S.q}`, o.m, this._tW(o), this._tE(o), '');
    return { ...last, write: undefined, long: `${S.t}${o.tab}`, subs: [
      this._stepNum('Quel est l’effectif total ?', o.N, [5, this._sum(S.v), o.N + 1, o.N - 2, o.s].filter(w => w !== o.N), `${o.e.join(' + ')} = ${o.N}`, 'Additionne la ligne des effectifs.'),
      this._stepNum(S.tot, o.s, [o.N, this._sum(S.v), o.s + 2, o.s - 3, o.N + this._sum(S.v)].filter(w => w !== o.s), `${o.prod} = ${o.s}`, 'Multiplie chaque valeur par son effectif, puis additionne.'),
      this._stepNum(S.q, o.m, this._tW(o), `${o.s} ÷ ${o.N} = ${this._v(o.m)}`, 'Divise le total par l’effectif total.')] };
  },
  c7() { const o = this._tm(), S = o.S; return this._num(`${S.t}${o.tab}${S.tot}`, o.s, [this._sum(S.v), o.N, o.N + this._sum(S.v), o.s + 4, o.s - 3].filter(w => w !== o.s), `On multiplie chaque valeur par son effectif : ${o.prod} = ${o.s}.`, 'Multiplie chaque valeur par son effectif, puis additionne.'); },
  // Lire les effectifs sur un diagramme en barres
  d7() { const o = this._tm(1, 6), S = o.S; return { ...this._num(`${S.t} ${S.q}`, o.m, this._tW(o), this._tE(o), 'La hauteur d’une barre est l’effectif.'), figure: this.bars({ xl: S.head, yl: 'Effectif', ys: 2, my: 1, ymax: 6, items: S.v.map((v, i) => [String(v), o.e[i]]) }) }; },
  // Deux valeurs répétées, sans tableau
  TWO: [
    { t: (p, a, q, b) => `Nora a obtenu ${p} fois la note ${a} et ${q} fois la note ${b}. Quelle est sa moyenne ?`, u: '', lo: 8, hi: 19, k: 1 },
    { t: (p, a, q, b) => `Un cageot contient ${p} melons de ${a} g et ${q} melons de ${b} g. Quelle est la masse moyenne d’un melon ?`, u: 'g', lo: 5, hi: 12, k: 100 },
    { t: (p, a, q, b) => `Un club achète ${p} ballons à ${a} € et ${q} ballons à ${b} €. Quel est le prix moyen d’un ballon ?`, u: '€', lo: 6, hi: 25, k: 1 }
  ],
  e7() {
    for (;;) {
      const T = this._p(this.TWO), p = this._int(2, 8), q = this._int(2, 8), a = this._int(T.lo, T.hi) * T.k, b = this._int(T.lo, T.hi) * T.k, n = p + q, s = p * a + q * b, m = s / n; if (p === q || Math.abs(a - b) < 3 * T.k || Math.abs(m * 2 / T.k - Math.round(m * 2 / T.k)) > 1e-9) continue;
      return this._num(T.t(p, a, q, b), m, this._keep(m, [(a + b) / 2, s, (a + b) / n, m + T.k, m - T.k]), `Total : ${p} × ${a} + ${q} × ${b} = ${s}. On divise par ${p} + ${q} = ${n} : ${s} ÷ ${n} = ${this._v(m)}.`, 'Compte chaque valeur autant de fois qu’elle apparaît.', T.u);
    }
  },

  // ---------- st8 : médiane d'une liste ----------
  RAW: [
    { t: n => `Voici les temps de ${n} nageurs, en secondes.`, u: 's', lo: 31, hi: 58 }, { t: n => `Voici les masses de ${n} chiens, en kilogrammes.`, u: 'kg', lo: 4, hi: 38 }, { t: n => `Voici les prix de ${n} sacs, en euros.`, u: '€', lo: 15, hi: 70 },
    { t: n => `Voici les températures relevées pendant ${n} jours, en degrés Celsius.`, u: '°C', lo: 11, hi: 32 }, { t: n => `Voici les âges de ${n} membres d’une famille.`, u: 'ans', lo: 3, hi: 78 }
  ],
  // Liste en désordre, valeurs différentes ; lire le milieu sans ranger donne un résultat faux
  _raw(ns) {
    for (;;) {
      const R = this._p(this.RAW), n = this._p(ns), l = LitKit._mix(Array.from({ length: R.hi - R.lo + 1 }, (_, i) => i + R.lo)).slice(0, n), a = this._sort(l), h = n / 2, m = this._med(l), bad = n % 2 ? l[(n - 1) / 2] : (l[h - 1] + l[h]) / 2;
      if (bad === m || (n % 2 === 0 && a[h] - a[h - 1] < 2)) continue; return { R, n, l, a, m, bad, u: R.u, txt: `${R.t(n)}<br>${l.join(' ; ')}` };
    }
  },
  _rW(o) { const { a, n, m } = o, h = Math.floor(n / 2), near = n % 2 ? [a[h - 1], a[h + 1]] : [a[h - 1], a[h]]; return this._keep(m, [o.bad, ...LitKit._mix(near), this._sum(a) / n, m + 1, m + 2]); },
  _rE(o) { const { a, n, m } = o, h = Math.floor(n / 2); return `On range : ${a.join(' ; ')}. ${n % 2 ? `La ${h + 1}e valeur a ${h} valeurs avant elle et ${h} après : la médiane est ${m}.` : `Les deux valeurs du milieu sont ${a[h - 1]} et ${a[h]} : (${a[h - 1]} + ${a[h]}) ÷ 2 = ${this._v(m)}.`}`; },
  a8() { const o = this._raw([5, 7, 9]); return this._num(`${o.txt}<br>Quelle est la médiane ?`, o.m, this._rW(o), this._rE(o), 'Range d’abord les valeurs, de la plus petite à la plus grande.', o.u); },
  b8() {
    const o = this._raw([6, 8]), { a, n, l } = o, h = n / 2, W = (i, j) => `${a[i]} et ${a[j]}`, last = this._num(`${o.txt}<br>Quelle est la médiane ?`, o.m, this._rW(o), this._rE(o), '', o.u), un = [l[h - 1], l[h]].sort((x, y) => x - y).join(' et ');
    return { ...last, write: undefined, long: o.txt, subs: [
      this._stepNum('On range la série, puis on la coupe en deux groupes de même effectif. Combien de valeurs contient chaque groupe ?', h, [n, 2, h + 1, h - 1, h + 2].filter(w => w !== h), `Il y a ${n} valeurs : ${n} ÷ 2 = ${h}.`, 'Compte les valeurs de la liste.'),
      this._step('Quelles sont les deux valeurs du milieu, une fois la série rangée ?', W(h - 1, h), [un, W(h - 2, h - 1), W(h, h + 1), W(0, n - 1)], `Série rangée : ${a.join(' ; ')}.`),
      this._stepNum('Quelle est la médiane ?', o.m, this._rW(o), `(${a[h - 1]} + ${a[h]}) ÷ 2 = ${this._v(o.m)}`, 'Calcule le milieu des deux valeurs centrales.', o.u)] };
  },
  c8() { const o = this._raw([4, 6, 8]); return this._num(`${o.txt}<br>Quelle est la médiane ?`, o.m, this._rW(o), this._rE(o), 'Range les valeurs, puis cherche le milieu des deux valeurs centrales.', o.u); },
  // Interpréter une médiane : lo / hi = la phrase sûre, dans un sens ou dans l'autre
  SAY: [
    { t: m => `L’âge médian des coureurs d’un club est ${m} ans.`, r: [24, 38], lo: m => `Au moins la moitié des coureurs ont ${m} ans ou moins.`, hi: m => `Au moins la moitié des coureurs ont ${m} ans ou plus.`, w: m => [`La moitié des coureurs ont exactement ${m} ans.`, `Le coureur le plus âgé a ${2 * m} ans.`, `Tous les coureurs ont au moins ${m} ans.`] },
    { t: m => `Le prix médian des livres d’une librairie est ${m} €.`, r: [8, 19], lo: m => `Au moins la moitié des livres coûtent ${m} € ou moins.`, hi: m => `Au moins la moitié des livres coûtent ${m} € ou plus.`, w: m => [`La moitié des livres coûtent exactement ${m} €.`, `Aucun livre ne coûte moins de ${m} €.`, `Le livre le plus cher coûte ${2 * m} €.`] },
    { t: m => `La durée médiane des trajets d’un bus est ${m} min.`, r: [14, 35], lo: m => `Au moins la moitié des trajets durent ${m} min ou moins.`, hi: m => `Au moins la moitié des trajets durent ${m} min ou plus.`, w: m => [`Tous les trajets durent ${m} min.`, `La moitié des trajets durent exactement ${m} min.`, `Le trajet le plus long dure ${2 * m} min.`] }
  ],
  d8() { const S = this._p(this.SAY), m = this._int(...S.r), side = this._p(['lo', 'hi']); return LitKit._q(`${S.t(m)} Que peut-on affirmer ?`, S[side](m), S.w(m), 'La médiane partage la série rangée en deux groupes de même effectif. Elle ne donne ni la plus grande valeur, ni la plus petite.'); },
  // Quel rang a la médiane ? (effectif impair)
  e8() { const h = this._int(5, 24), n = 2 * h + 1; return LitKit._q(`Une série rangée contient ${n} valeurs. Laquelle est la médiane ?`, `La ${h + 1}e`, [`La ${h}e`, `La ${h + 2}e`, `La ${n}e`], `Autour de la ${h + 1}e valeur, il y a ${h} valeurs avant et ${h} après : ${h} + 1 + ${h} = ${n}.`); },

  // ---------- st9 : médiane dans un tableau ----------
  RANKS: [
    { t: 'Voici les âges des joueurs d’un club d’échecs.', head: 'Âge', u: 'ans', v: [11, 12, 13, 14, 15], up: v => `Combien de joueurs ont ${v} ans ou moins ?` },
    { t: 'Voici les notes d’une classe à une dictée sur 10.', head: 'Note', u: '', v: [5, 6, 7, 8, 9], up: v => `Combien d’élèves ont eu ${v} ou moins ?` },
    { t: 'Un bowling a noté les pointures des chaussures louées.', head: 'Pointure', u: '', v: [37, 38, 39, 40, 41], up: v => `Combien de clients ont loué du ${v} ou moins ?` },
    { t: 'Voici les durées de plusieurs trajets, en minutes.', head: 'Durée', u: 'min', v: [10, 15, 20, 25, 30], up: v => `Combien de trajets durent ${v} min ou moins ?` }
  ],
  // odd : effectif total impair. La médiane n'est presque jamais la valeur au milieu du tableau
  _rk(odd) {
    for (;;) {
      const S = this._p(this.RANKS), e = S.v.map(() => this._int(1, 9)), N = this._sum(e); if (N % 2 !== (odd ? 1 : 0) || N < 11 || N > 30 || new Set(e).size < 3 || e.some((x, i) => x === S.v[i])) continue;
      const all = S.v.flatMap((v, i) => Array(e[i]).fill(v)), h = Math.floor(N / 2), m = this._med(all); if (m === S.v[2] && Math.random() < 0.85) continue; if (!odd && all[h - 1] === all[h] && Math.random() < 0.6) continue;
      const cum = e.map((_, i) => this._sum(e.slice(0, i + 1))), j = cum.findIndex(c => c >= (odd ? h + 1 : h)); return { S, e, N, h, m, all, cum, j, u: S.u, tab: this.grid([S.head, ...S.v], [['Effectif', ...e]]) };
    }
  },
  _kW(o) { const { S, m } = o, mean = this._sum(o.all) / o.N; return this._keep(m, [S.v[2], S.v[o.e.indexOf(Math.max(...o.e))], ...LitKit._mix(S.v), mean]); },
  // Phrase : jusqu'à quelle valeur compter ?
  _kE(o) {
    const { S, h, N, cum, j, all } = o, add = i => `${o.e.slice(0, i + 1).join(' + ')} = ${cum[i]}`, bef = j ? `Jusqu’à ${S.v[j - 1]}, on compte ${j > 1 ? add(j - 1) : cum[0]} valeur${cum[j - 1] > 1 ? 's' : ''}. ` : '', to = j ? `Jusqu’à ${S.v[j]}, on en compte ${add(j)}. ` : `Jusqu’à ${S.v[0]}, on compte déjà ${cum[0]} valeurs. `;
    return N % 2 ? `L’effectif total est ${N} : la médiane est la ${h + 1}e valeur. ${bef}${to}La médiane est ${o.m}.` : `L’effectif total est ${N} : on cherche les ${h}e et ${h + 1}e valeurs. ${bef}${to}${all[h - 1] === all[h] ? `Ces deux valeurs sont égales à ${o.m} : c’est la médiane.` : `La ${h}e valeur est ${all[h - 1]}, la ${h + 1}e est ${all[h]}. La médiane est (${all[h - 1]} + ${all[h]}) ÷ 2 = ${this._v(o.m)}.`}`;
  },
  a9() { const o = this._rk(true); return this._num(`${o.S.t}${o.tab}Quelle est la médiane ?`, o.m, this._kW(o), this._kE(o), 'Additionne les effectifs, depuis la gauche, jusqu’à dépasser la moitié.', o.u); },
  b9() {
    const o = this._rk(true), { S, N, h } = o, last = this._num(`${S.t}${o.tab}Quelle est la médiane ?`, o.m, this._kW(o), this._kE(o), '', o.u);
    return { ...last, write: undefined, long: `${S.t}${o.tab}`, subs: [
      this._stepNum('Quel est l’effectif total ?', N, [5, N + 1, N - 1, N + 2, Math.max(...o.e)], `${o.e.join(' + ')} = ${N}`, 'Additionne tous les effectifs.'),
      this._step('Quelle valeur de la série rangée est la médiane ?', `La ${h + 1}e`, [`La ${h}e`, `La ${N}e`, `La ${h + 2}e`], `${N} = ${h} + 1 + ${h}. Il y a ${h} valeurs avant la ${h + 1}e, et ${h} après.`),
      this._stepNum('Quelle est la médiane ?', o.m, this._kW(o), this._kE(o).split('valeur. ').slice(1).join('valeur. '), `Compte les effectifs jusqu’à la ${h + 1}e valeur.`, o.u)] };
  },
  c9() { const o = this._rk(true), S = o.S; return { ...this._num(`${S.t} Quelle est la médiane ?`, o.m, this._kW(o), this._kE(o), 'La hauteur d’une barre est l’effectif.', o.u), figure: this.bars({ xl: S.head, yl: 'Effectif', ys: 2, my: 1, ymax: 10, items: S.v.map((v, i) => [String(v), o.e[i]]) }) }; },
  d9() { const o = this._rk(false); return this._num(`${o.S.t}${o.tab}Quelle est la médiane ?`, o.m, this._kW(o), this._kE(o), 'L’effectif total est pair : cherche les deux valeurs du milieu.', o.u); },
  // Compter jusqu'à une valeur
  e9() { const o = this._rk(this._p([true, false])), i = this._int(1, 3), c = o.cum[i]; return this._num(`${o.S.t}${o.tab}${o.S.up(o.S.v[i])}`, c, [o.e[i], c - o.e[i], o.N - c, c + 1, c + 2].filter(w => w !== c), `On additionne les effectifs jusqu’à ${o.S.v[i]} : ${o.e.slice(0, i + 1).join(' + ')} = ${c}.`, 'Additionne les effectifs depuis la gauche.'); },

  // ---------- st10 : moyenne ou médiane ? ----------
  FIVE: [
    { t: 'Voici les prix de cinq jeux, en euros.', u: '€', lo: 8, hi: 40 }, { t: 'Voici les points marqués par cinq joueurs.', u: 'points', lo: 5, hi: 30 }, { t: 'Voici les hauteurs de cinq arbustes, en centimètres.', u: 'cm', lo: 20, hi: 60 }, { t: 'Voici les distances parcourues par cinq cyclistes, en kilomètres.', u: 'km', lo: 12, hi: 45 }
  ],
  // Cinq valeurs rangées, moyenne entière, différente de la médiane ; `big` remplace la plus grande : la moyenne reste entière
  _five() {
    for (;;) {
      const F = this._p(this.FIVE), a = this._sort(LitKit._mix(Array.from({ length: F.hi - F.lo + 1 }, (_, i) => i + F.lo)).slice(0, 5)), s = this._sum(a), m = s / 5; if (s % 5 || m === a[2]) continue;
      const D = 5 * this._int(6, 12), big = a[4] + D; return { F, a, s, m, med: a[2], D, big, M: m + D / 5, txt: `${F.t}<br>${a.join(' ; ')}`, S: `On remplace ${a[4]} par ${big}.` };
    }
  },
  a10() {
    const o = this._five(), { a } = o, k = this._int(0, 2), Q = 'Que deviennent la moyenne et la médiane ?', C = w => ({ x: `La moyenne ${w}, la médiane ne change pas.`, y: `La moyenne et la médiane ${w === 'augmente' ? 'augmentent' : 'diminuent'}.`, z: `La médiane ${w}, la moyenne ne change pas.` }), none = 'Aucune des deux ne change.';
    if (k === 0) { const c = C('augmente'); return LitKit._q(`${o.txt}<br>${o.S} ${Q}`, c.x, [c.y, c.z, none], `La somme augmente, donc la moyenne aussi. La valeur du milieu est toujours ${o.med}.`); }
    if (k === 1) { const c = C('diminue'), z = Math.max(0, a[0] - this._int(3, 8)); return LitKit._q(`${o.txt}<br>On remplace ${a[0]} par ${z}. ${Q}`, c.x, [c.y, c.z, none], `La somme diminue, donc la moyenne aussi. La valeur du milieu est toujours ${o.med}.`); }
    const c = C('augmente'), p = this._int(2, 6); return LitKit._q(`${o.txt}<br>On ajoute ${p} à chaque valeur. ${Q}`, c.y, [c.x, c.z, none], `Toutes les valeurs augmentent de ${p} : la moyenne et la valeur du milieu augmentent de ${p}.`);
  },
  b10() {
    const o = this._five(), u = o.F.u, T = o.txt, near = v => [v + 1, v - 1, v + 2, v + 3], last = this._num(`${T}<br>${o.S} Quelle est la nouvelle moyenne ?`, o.M, [o.m, o.med, o.m + o.D, ...near(o.M)].filter(w => w !== o.M), `${o.a.slice(0, 4).join(' + ')} + ${o.big} = ${o.s + o.D}. Puis ${o.s + o.D} ÷ 5 = ${o.M}.`, '', u);
    return { ...last, write: undefined, long: T, subs: [
      this._stepNum('Quelle est la moyenne ?', o.m, [o.med, o.s, ...near(o.m)].filter(w => w !== o.m), `${o.a.join(' + ')} = ${o.s}. Puis ${o.s} ÷ 5 = ${o.m}.`, 'Additionne, puis divise par le nombre de valeurs.', u),
      this._stepNum(`${o.S} Quelle est la nouvelle médiane ?`, o.med, [o.a[3], o.a[1], o.m, o.big].filter(w => w !== o.med), `Rangées : ${o.a.slice(0, 4).join(' ; ')} ; ${o.big}. La valeur du milieu est toujours ${o.med}.`, 'Cherche la valeur du milieu.', u),
      this._stepNum(`On a remplacé ${o.a[4]} par ${o.big}. Quelle est la nouvelle moyenne ?`, o.M, [o.m, o.med, o.m + o.D, ...near(o.M)].filter(w => w !== o.M), last.explain, 'Recalcule la somme avec la nouvelle valeur.', u)] };
  },
  // On ajoute une sixième valeur, très grande
  c10() { const o = this._five(), { a } = o, m = (a[2] + a[3]) / 2; return this._num(`${o.txt}<br>On ajoute une sixième valeur : ${o.big}. Quelle est la nouvelle médiane ?`, m, this._keep(m, [a[2], a[3], (o.s + o.big) / 6, m + 1, m + 2, m + 3]), `Il y a maintenant 6 valeurs. Celles du milieu sont ${a[2]} et ${a[3]} : (${a[2]} + ${a[3]}) ÷ 2 = ${this._v(m)}.`, 'Avec six valeurs, cherche les deux valeurs du milieu.', o.F.u); },
  BOTH: [
    { t: (a, b) => `Dans une entreprise, le salaire médian est ${a} € et le salaire moyen est ${b} €.`, md: ['1 500', '1 600', '1 700', '1 800'], mn: ['2 200', '2 400', '2 600'], r: a => `Au moins la moitié des salariés gagnent ${a} € ou moins.`, w: (a, b) => [`Tous les salariés gagnent au moins ${a} €.`, `La moitié des salariés gagnent exactement ${b} €.`, `Aucun salarié ne gagne plus de ${b} €.`] },
    { t: (a, b) => `Dans un club, la distance médiane courue en une semaine est ${a} km. La distance moyenne est ${b} km.`, md: ['9', '11', '12', '14'], mn: ['17', '19', '21'], r: a => `Au moins la moitié des coureurs ont fait ${a} km ou moins.`, w: (a, b) => [`Tous les coureurs ont fait au moins ${a} km.`, `La moitié des coureurs ont fait exactement ${b} km.`, `Aucun coureur n’a fait plus de ${b} km.`] },
    { t: (a, b) => `Dans un collège, le temps de lecture médian est ${a} min par jour. Le temps moyen est ${b} min.`, md: ['8', '10', '12'], mn: ['18', '20', '25'], r: a => `Au moins la moitié des élèves lisent ${a} min ou moins.`, w: (a, b) => [`Tous les élèves lisent au moins ${a} min.`, `La moitié des élèves lisent exactement ${b} min.`, `Aucun élève ne lit plus de ${b} min.`] }
  ],
  d10() { const B = this._p(this.BOTH), a = this._p(B.md), b = this._p(B.mn); return LitKit._q(`${B.t(a, b)} Que peut-on affirmer ?`, B.r(a), B.w(a, b), 'C’est la médiane qui partage la série rangée en deux groupes de même effectif. La moyenne ne dit pas combien de valeurs sont plus petites ou plus grandes.'); },
  // De combien la moyenne change
  e10() { const n = this._p([4, 5, 8, 10]), k = this._int(2, 7), D = n * k, m = this._int(9, 16), x = m + this._int(4, m), v = m + k; return this._num(`La moyenne de ${n} valeurs est ${m}. La plus grande est ${x}. On la remplace par ${x + D}. Quelle est la nouvelle moyenne ?`, v, [m, m + D, v + 1, v - 1, v + 2], `La somme augmente de ${x + D} − ${x} = ${D}. On partage : ${D} ÷ ${n} = ${k}. La moyenne augmente de ${k} : elle vaut ${v}.`, 'De combien la somme augmente-t-elle ?'); }
});
for (const kind of [6, 7, 8, 9, 10].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'stats', make() { return StatKit.question(kind); } });
