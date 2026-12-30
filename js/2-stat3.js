/* ===== 2 · DATA QUESTIONS « STATISTIQUES », 3e : st11 à st15 (étendue, comparer deux séries, histogramme, tableur, quartiles). Complète StatKit (2-stat.js, 2-stat4.js). Aucun DOM. Notes : docs/contenu/statistiques_lot3.md =====
   Quartiles : Q1 = plus petite valeur telle qu'au moins un quart des valeurs lui soient inférieures ou égales ; Q3 : au moins trois quarts. */
Object.assign(StatKit, {
  _rg(l) { return Math.max(...l) - Math.min(...l); },
  _nb: '\u00a0',
  cl(a, b) { return `[${this._v(a)}${this._nb};${this._nb}${this._v(b)}[`; },
  // Histogramme : from = début de la première classe, w = amplitude, vals = effectifs. Boîtes à moustaches : items [[nom, [min, Q1, médiane, Q3, max]]], ls = nombres écrits, my = une graduation
  hist(o) { return { m: 'draw', hist: { ys: 2, my: 1, ...o } }; },
  boxes(o) { return { m: 'draw', boxp: o }; },
  figText2(bar) {
    if (bar.hist) { const h = bar.hist; return `Histogramme. Axe horizontal : ${h.xl}. Axe vertical : effectif. ${h.vals.map((v, i) => `${this.cl(h.from + i * h.w, h.from + (i + 1) * h.w)} : ${v}`).join(', ')}.`; }
    const b = bar.boxp; return `Boîte à moustaches, axe gradué de ${b.from} à ${b.to}. ${b.items.map(([n, q]) => `${n ? n + ' : ' : ''}${q.map((v, i) => `${['plus petite valeur', 'premier quartile', 'médiane', 'troisième quartile', 'plus grande valeur'][i]} ${v}`).join(', ')}`).join('. ')}.`;
  },
  // Série de n entiers positifs, de moyenne m et d'étendue e, en désordre
  _serie(n, m, e, lo = 0) {
    for (;;) { const a = this._int(Math.max(lo, m - e), m), l = [a, a + e, ...Array.from({ length: n - 2 }, () => this._int(a, a + e))]; if (this._sum(l) === n * m && new Set(l).size > 2) return LitKit._mix(l); }
  },

  // ---------- st11 : étendue ----------
  a11() {
    let o; do o = this._raw([6, 7, 8]); while (Math.abs(o.l[0] - o.l[o.n - 1]) === this._rg(o.l) || o.R.u === '°C'); const { l, a, n } = o, M = a[n - 1], m = a[0];
    return this._num(`${o.txt}<br>Quelle est l’étendue ?`, M - m, [Math.abs(l[0] - l[n - 1]), M, M + m, a[n - 2] - m, M - a[1]].filter(w => w && w !== M - m), `Plus grande valeur : ${M}. Plus petite valeur : ${m}. On calcule ${M} − ${m} = ${M - m}.`, 'Cherche la plus grande et la plus petite valeur, puis soustrais.', o.u);
  },
  SPAN: [
    { t: 'Un hôtel a noté la durée des séjours, en nuits.', head: 'Nuits', u: 'nuits', lo: 1, hi: 14 }, { t: 'Voici les points marqués par un joueur à chaque match.', head: 'Points', u: 'points', lo: 4, hi: 29 }, { t: 'Voici les âges des membres d’une chorale.', head: 'Âge', u: 'ans', lo: 18, hi: 70 }
  ],
  // Tableau : cinq valeurs qui ne se suivent pas toutes, et leurs effectifs
  _sp(hi = 9) {
    for (;;) {
      const S = this._p(this.SPAN), v = this._sort(LitKit._mix(Array.from({ length: S.hi - S.lo + 1 }, (_, i) => i + S.lo)).slice(0, 5)), e = v.map(() => this._int(1, hi)), r = v[4] - v[0]; if (r < 7 || new Set(e).size < 4 || this._rg(e) === r) continue;
      return { S, v, e, r, tab: this.grid([S.head, ...v], [['Effectif', ...e]]), W: [this._rg(e), v[4], v[3] - v[0], v[4] - v[1], v[4] + v[0]].filter(w => w && w !== r), E: `Les valeurs vont de ${v[0]} à ${v[4]} : ${v[4]} − ${v[0]} = ${r}. Les effectifs ne servent pas ici.` };
    }
  },
  b11() {
    const o = this._sp(), { S, v } = o, last = this._num(`${S.t}${o.tab}Quelle est l’étendue ?`, o.r, o.W, o.E, '', S.u);
    return { ...last, write: undefined, long: `${S.t}${o.tab}`, subs: [
      this._stepNum('Quelle est la plus grande valeur ?', v[4], [Math.max(...o.e), v[3], v[0], v[2]], `On lit la ligne « ${S.head} » : ${v[4]}.`, 'Lis la ligne des valeurs, pas celle des effectifs.', S.u),
      this._stepNum('Quelle est la plus petite valeur ?', v[0], [Math.min(...o.e), v[1], v[4], v[2]], `On lit la ligne « ${S.head} » : ${v[0]}.`, 'Lis la ligne des valeurs, pas celle des effectifs.', S.u),
      this._stepNum('Quelle est l’étendue ?', o.r, o.W, `${v[4]} − ${v[0]} = ${o.r}`, 'Soustrais la plus petite valeur de la plus grande.', S.u)] };
  },
  // Températures négatives : soustraire un nombre négatif
  c11() {
    const T = this._p(['Voici les températures relevées dans un village de montagne, en °C.', 'Voici les températures d’une semaine à Saint-Pierre-et-Miquelon, en °C.', 'Voici les températures relevées dans un congélateur en panne, en °C.']);
    for (;;) {
      const l = LitKit._mix(Array.from({ length: 21 }, (_, i) => i - 9)).slice(0, 6), M = Math.max(...l), m = Math.min(...l), r = M - m; if (m > -2 || M < 3 || M === -m || l[0] - l[5] === r || l[5] - l[0] === r) continue;
      return this._num(`${T}<br>${l.map(x => this._v(x)).join(' ; ')}<br>Quelle est l’étendue ?`, r, [Math.abs(M + m), M, r + 1, r - 1, r + 2].filter(w => w !== r), `Plus grande valeur : ${M}. Plus petite valeur : ${this._v(m)}. On calcule ${M} − (${this._v(m)}) = ${M} + ${-m} = ${r}.`, 'Soustraire un nombre, c’est ajouter son opposé.', '°C');
    }
  },
  d11() {
    const e = this._int(8, 30), a = this._int(5, 40), b = a + e, up = this._p([true, false]), S = this._p([['temps', 'min'], ['prix', '€'], ['longueurs', 'cm'], ['masses', 'kg']]);
    return up ? this._num(`Des ${S[0]} ont une étendue de ${e} ${S[1]}. La plus petite valeur est ${a} ${S[1]}. Quelle est la plus grande ?`, b, [Math.abs(a - e), e, b + 10, b - 5, b + 1].filter(w => w && w !== b), `La plus grande valeur dépasse la plus petite de ${e} : ${a} + ${e} = ${b}.`, 'L’étendue est l’écart entre les deux valeurs extrêmes.', S[1])
      : this._num(`Des ${S[0]} ont une étendue de ${e} ${S[1]}. La plus grande valeur est ${b} ${S[1]}. Quelle est la plus petite ?`, a, [b + e, e, a + 10, a + 5, a + 1].filter(w => w !== a), `La plus petite valeur est ${e} de moins que la plus grande : ${b} − ${e} = ${a}.`, 'L’étendue est l’écart entre les deux valeurs extrêmes.', S[1]);
  },
  e11() { const o = this._sp(8), S = o.S; return { ...this._num(`${S.t} Quelle est l’étendue ?`, o.r, o.W, o.E, 'Lis les valeurs sur l’axe horizontal.', S.u), figure: this.bars({ xl: S.head, yl: 'Effectif', ys: 2, my: 1, ymax: 8, items: o.v.map((v, i) => [String(v), o.e[i]]) }) }; },

  // ---------- st12 : comparer deux séries ----------
  DUO: [
    { t: 'Voici les points de deux joueurs en cinq matchs.', w: 'Quel joueur est le plus régulier ?', u: 'points' }, { t: 'Voici les temps de deux nageurs en cinq courses, en secondes.', w: 'Quel nageur est le plus régulier ?', u: 's', up: 25 }, { t: 'Voici les ventes de deux stands pendant cinq jours.', w: 'Quel stand est le plus régulier ?', u: 'ventes', up: 10, stand: true }
  ],
  _duo() {
    for (;;) {
      const D = this._p(this.DUO), m = this._int(9, 16) + (D.up || 0), e = this._int(2, 5), f = e + this._int(5, 9), n = D.stand ? ['Stand A', 'Stand B'] : LitKit._mix(['Nina', 'Tom', 'Léa', 'Hugo', 'Sam', 'Zoé']).slice(0, 2), A = this._serie(5, m, e, 1), B = this._serie(5, m, f, 1), k = this._int(0, 1), l = k ? [B, A] : [A, B];
      if (l.some(x => Math.abs(x[0] - x[4]) === this._rg(x))) continue; const r = l.map(x => this._rg(x)); return { D, m, n, nm: n.map(x => x.replace(/^S(?=tand)/, 'le s')), l, r, k, txt: `${D.t}<br>${n[0]} : ${l[0].join(' ; ')}<br>${n[1]} : ${l[1].join(' ; ')}` };
    }
  },
  _same: 'Aucun des deux',
  a12() { const o = this._duo(), { n, r, k, m } = o; return LitKit._q(`${o.txt}<br>La moyenne est ${m} dans les deux cas. ${o.D.w}`, n[k], [n[1 - k], this._same, 'On ne peut pas savoir'], `Étendue pour ${o.nm[0]} : ${r[0]}. Étendue pour ${o.nm[1]} : ${r[1]}. La plus petite étendue est ${r[k]}.`); },
  b12() {
    const o = this._duo(), { n, r, k, l, D } = o, W = i => [r[1 - i], Math.max(...l[i]), Math.abs(l[i][0] - l[i][4]), r[i] + 1, r[i] + 2].filter(w => w && w !== r[i]), S = i => this._stepNum(`Quelle est l’étendue pour ${o.nm[i]} ?`, r[i], W(i), `${Math.max(...l[i])} − ${Math.min(...l[i])} = ${r[i]}`, 'Soustrais la plus petite valeur de la plus grande.'), q = `La moyenne est ${o.m} dans les deux cas. ${D.w}`, end = this._step(q, n[k], [n[1 - k], this._same, 'On ne peut pas savoir'], `La plus petite étendue est ${r[k]} : les valeurs sont les plus proches les unes des autres.`);
    return { prompt: `${o.txt}<br>${q}`, choices: end.choices, answerIndex: end.right, explain: end.e, long: o.txt, subs: [S(0), S(1), end] };
  },
  // Quatre personnes : la plus petite étendue, et non la meilleure moyenne
  c12() {
    const S = this._p(['Quatre archers comparent leurs scores.', 'Quatre élèves comparent leurs notes.', 'Quatre joueuses comparent leurs points par match.']), n = LitKit._mix(['Nina', 'Tom', 'Léa', 'Hugo', 'Zoé', 'Sam', 'Inès']).slice(0, 4), e = LitKit._mix([3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 4), k = e.indexOf(Math.min(...e)); let m; do m = LitKit._mix([9, 10, 11, 12, 13, 14, 15]).slice(0, 4); while (m[k] === Math.max(...m));
    return LitKit._q(`${S}${this.grid(['', 'Moyenne', 'Étendue'], n.map((x, i) => [x, m[i], e[i]]))}Qui a les résultats les plus réguliers ?`, n[k], [n[m.indexOf(Math.max(...m))], ...LitKit._mix(n)].filter(x => x !== n[k]), `La régularité se lit avec l’étendue. La plus petite est ${e[k]}, pour ${n[k]}.`);
  },
  // Deux groupes : une phrase juste sur la moyenne, ou sur l'étendue
  PAIR: [
    { t: 'Deux classes ont fait le même contrôle.', n: ['3e A', '3e B'], hi: n => `En moyenne, la ${n} a mieux réussi.`, sm: n => `Les notes sont plus régulières en ${n}.`, all: (a, b) => `Chaque élève de ${a} a une meilleure note que chaque élève de ${b}.`, lo: 9, up: 14, e: [6, 16] },
    { t: 'Un agriculteur compare les masses des ananas de deux champs, en grammes.', n: ['Champ A', 'Champ B'], hi: n => `En moyenne, les ananas du ${n.replace('C', 'c')} sont plus lourds.`, sm: n => `Les masses sont plus régulières dans le ${n.replace('C', 'c')}.`, all: (a, b) => `Chaque ananas du ${a.replace('C', 'c')} est plus lourd que chaque ananas du ${b.replace('C', 'c')}.`, lo: 11, up: 16, e: [2, 9], k: 100 },
    { t: 'On compare les durées des trajets de deux bus, en minutes.', n: ['Ligne 1', 'Ligne 2'], hi: n => `En moyenne, les trajets de la ${n.replace('L', 'l')} sont plus longs.`, sm: n => `Les durées sont plus régulières sur la ${n.replace('L', 'l')}.`, all: (a, b) => `Chaque trajet de la ${a.replace('L', 'l')} est plus long que chaque trajet de la ${b.replace('L', 'l')}.`, lo: 21, up: 34, e: [8, 19] }
  ],
  d12() {
    const P = this._p(this.PAIR), k = P.k || 1, d = this._int(1, 3); let m = [this._int(P.lo, P.up - d)], e; m.push(m[0] + d); do e = [this._int(...P.e), this._int(...P.e)]; while (Math.abs(e[0] - e[1]) < 2); if (Math.random() < 0.5) m.reverse();
    const H = m[0] > m[1] ? 0 : 1, L = e[0] < e[1] ? 0 : 1, mean = this._p([true, false]), n = P.n;
    return LitKit._q(`${P.t}${this.grid(['', 'Moyenne', 'Étendue'], n.map((x, i) => [x, m[i] * k, e[i] * k]))}Que peut-on affirmer ?`, mean ? P.hi(n[H]) : P.sm(n[L]), [mean ? P.sm(n[1 - L]) : P.hi(n[1 - H]), P.all(n[H], n[1 - H]), mean ? P.hi(n[1 - H]) : P.sm(n[1 - L])], `Moyennes : ${m[0] * k} et ${m[1] * k}. Étendues : ${e[0] * k} et ${e[1] * k}. La moyenne ne dit rien sur chaque valeur.`);
  },
  // Quelle série a cette moyenne et cette étendue ?
  _which(n, hi = 5) {
    const m = this._int(8, 14), e = this._int(3, 3 + hi), e2 = e + this._p([2, 3, 4]), m2 = m + this._p([-2, -1, 1, 2]), L = [[m, e], [m, e2], [m2, e], [m2, e2]].map(([a, b]) => this._serie(n, a, b, 1)); return { m, e, L, right: L[0] };
  },
  e12() { const o = this._which(4), s = l => l.join(' ; '); return LitKit._q(`Une série a pour moyenne ${o.m} et pour étendue ${o.e}. Laquelle est-ce ?`, s(o.right), o.L.slice(1).map(s), `Somme : ${this._sum(o.right)}, et ${this._sum(o.right)} ÷ 4 = ${o.m}. Étendue : ${Math.max(...o.right)} − ${Math.min(...o.right)} = ${o.e}.`); },

  // ---------- st13 : histogramme ----------
  HISTS: [
    { t: 'Voici les durées de trajet des élèves d’une classe, en minutes.', xl: 'Durée (min)', who: 'élèves', from: 0, w: 10, lt: v => `mettent moins de ${v} min`, ge: v => `mettent ${v} min ou plus`, one: v => `Un trajet dure ${v} min.` },
    { t: 'Voici les âges des adhérents d’un club de voile.', xl: 'Âge (ans)', who: 'adhérents', from: 10, w: 10, lt: v => `ont moins de ${v} ans`, ge: v => `ont ${v} ans ou plus`, one: v => `Un adhérent a ${v} ans.` },
    { t: 'Voici les masses des melons d’un étal, en grammes.', xl: 'Masse (g)', who: 'melons', from: 500, w: 100, lt: v => `pèsent moins de ${v} g`, ge: v => `pèsent ${v} g ou plus`, one: v => `Un melon pèse ${v} g.` },
    { t: 'Voici les tailles de jeunes arbres, en centimètres.', xl: 'Taille (cm)', who: 'arbres', from: 80, w: 20, lt: v => `mesurent moins de ${v} cm`, ge: v => `mesurent ${v} cm ou plus`, one: v => `Un arbre mesure ${v} cm.` }
  ],
  _hs(Ns) {
    for (;;) { const S = this._p(this.HISTS), v = Array.from({ length: 5 }, () => this._int(1, 9)), N = this._sum(v); if (new Set(v).size < 4 || (Ns ? !Ns.includes(N) : N > 30)) continue; const at = i => S.from + i * S.w; return { S, v, N, at, c: i => this.cl(at(i), at(i + 1)), fig: this.hist({ xl: S.xl, from: S.from, w: S.w, vals: v, ymax: 10 }), de: this._de(S.who) }; }
  },
  a13() {
    const S = this._p(this.HISTS), i = this._int(1, 3), at = j => S.from + j * S.w, edge = Math.random() < 0.7, x = at(i) + (edge ? 0 : this._int(1, S.w - 1)), c = j => this.cl(at(j), at(j + 1)), o = [i - 1, i + 1, i + 2 > 4 ? 0 : i + 2];
    return LitKit._q(`${S.t} ${S.one(x)} Quelle classe contient cette valeur ?`, c(i), o.map(c), edge ? `La classe ${c(i)} contient ${at(i)}, mais pas ${at(i + 1)}. La classe ${c(i - 1)} s’arrête juste avant ${at(i)}.` : `${x} est compris entre ${at(i)} et ${at(i + 1)}.`);
  },
  b13() {
    const o = this._hs(), { S, v, N } = o, i = this._int(0, 4), k = this._int(1, 4), up = this._sum(v.slice(k)), q = `Combien ${o.de} ${S.ge(o.at(k))} ?`, W = [N - up, v[k], up + v[k - 1], up - v[k], up + 1, up + 2, up + 3].filter(w => w > 0 && w !== up), last = this._num(`${S.t} ${q}`, up, W, `On additionne les effectifs à partir de ${o.at(k)} : ${v.slice(k).join(' + ')}${k < 4 ? ` = ${up}` : ''}.`, '');
    return { ...last, write: undefined, long: S.t, figure: o.fig, subs: [
      this._stepNum(`Quel est l’effectif de la classe ${o.c(i)} ?`, v[i], [...this._others(v[i], v), v[i] + 1, v[i] + 2], `Le rectangle posé sur ${o.c(i)} s’arrête à ${v[i]}.`, 'Lis la hauteur du rectangle.'),
      this._stepNum('Quel est l’effectif total ?', N, [5, Math.max(...v), N + 1, N - 2, N + 3].filter(w => w !== N), `${v.join(' + ')} = ${N}`, 'Additionne les hauteurs des rectangles.'),
      this._stepNum(q, up, W, last.explain, `Garde les rectangles situés à droite de ${o.at(k)}.`)] };
  },
  // Compter dans une liste : la borne de droite est exclue
  c13() {
    for (;;) {
      const S = this._p(this.HISTS), at = j => S.from + j * S.w, st = S.w === 100 ? 10 : 1, i = this._int(1, 3), a = at(i), b = at(i + 1), rnd = (x, y) => x + st * this._int(0, (y - x) / st - 1), l = LitKit._mix([a, b, ...(Math.random() < 0.5 ? [b] : []), ...Array.from({ length: 3 }, () => rnd(a, b)), ...Array.from({ length: 3 }, () => rnd(at(0), a)), rnd(b, at(5))]), n = l.filter(x => x >= a && x < b).length, inc = l.filter(x => x >= a && x <= b).length, exc = l.filter(x => x > a && x < b).length;
      if (new Set([n, inc, exc]).size < 3) continue; return this._num(`${S.t}<br>${l.join(' ; ')}<br>Quel est l’effectif de la classe ${this.cl(a, b)} ?`, n, [inc, exc, n + 2, n + 3, l.length].filter(w => w !== n), `On compte ${a}, mais pas ${b} : ${this._sort(l.filter(x => x >= a && x < b)).join(' ; ')}. L’effectif est ${n}.`, 'La borne de gauche est comprise, celle de droite ne l’est pas.');
    }
  },
  d13() {
    for (;;) { const o = this._hs([20, 25]), { S, v, N } = o, k = this._int(1, 4), n = this._sum(v.slice(0, k)), p = 100 * n / N; if (n < 2 || p === 50) continue;
      return { ...this._num(`${S.t} Quel pourcentage ${this._de(S.who).replace('de ', 'des ').replace('d’', 'des ')} ${S.lt(o.at(k))} ?`, p, [n, 100 - p, Math.round(100 * v[k - 1] / N), p + 10, p + 5].filter(w => w !== p), `${k > 1 ? `${v.slice(0, k).join(' + ')} = ${n}. ` : `Effectif : ${n}. `}Effectif total : ${N}. ${n} ÷ ${N} = ${this._v(n / N)} = ${this._v(p)} %`, 'Divise par l’effectif total.', '%'), figure: o.fig }; }
  },
  e13() {
    const o = this._hs(), { S, v } = o, k = this._int(2, 4), n = this._sum(v.slice(0, k)), q = `${S.t} Combien ${o.de} ${S.lt(o.at(k))} ?`;
    return { ...this._num(q, n, [v[k - 1], n + v[k], o.N - n, n + 1, n + 2].filter(w => w !== n), `On additionne les rectangles situés avant ${o.at(k)} : ${v.slice(0, k).join(' + ')} = ${n}.`, `Garde les rectangles situés à gauche de ${o.at(k)}.`), figure: o.fig };
  },

  // ---------- st14 : tableur ----------
  SHEETS: [
    { t: 'Un cycliste note ses distances, en kilomètres.', h: 'Km', u: 'km', lo: 11, hi: 48, w: ['la distance totale', 'la distance moyenne', 'l’étendue des distances'] }, { t: 'Une boutique note ses ventes.', h: 'Ventes', u: '', lo: 12, hi: 60, w: ['le total des ventes', 'le nombre moyen de ventes', 'l’étendue des ventes'] },
    { t: 'Une station relève la pluie, en mm.', h: 'Pluie', u: 'mm', lo: 10, hi: 45, w: ['le total de pluie', 'la pluie moyenne par jour', 'l’étendue des hauteurs'] }
  ],
  _sh() {
    for (;;) { const S = this._p(this.SHEETS), n = this._p([4, 5]), v = LitKit._mix(Array.from({ length: S.hi - S.lo + 1 }, (_, i) => i + S.lo)).slice(0, n), s = this._sum(v), m = s / n, end = 'BCDEF'[n - 1]; if (m * 2 % 1 || v[n - 1] - v[0] === this._rg(v) || Math.abs(m - (s - v[n - 1]) / (n - 1)) < 0.1) continue;
      return { S, n, v, s, m, end, R: `B2:${end}2`, short: `B2:${'BCDEF'[n - 2]}2`, tab: FoncKit.sheet([['Jour', ...['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'].slice(0, n)], [S.h, ...v]]) }; }
  },
  a14() {
    const o = this._sh(), i = this._int(0, 1), F = ['SOMME', 'MOYENNE'][i], G = ['MOYENNE', 'SOMME'][i];
    return LitKit._q(`${o.S.t}${o.tab}Quelle formule calcule ${o.S.w[i]} ?`, `=${F}(${o.R})`, [`${F}(${o.R})`, `=${F}(${o.short})`, `=${G}(${o.R})`], `La formule commence par le signe égal. Les nombres vont de B2 à ${o.end}2 : =${F}(${o.R}).`);
  },
  b14() {
    const o = this._sh(), { S, R, end } = o, say = `${S.t}${o.tab}`, W = [`MOYENNE(${R})`, `=MOYENNE(${o.short})`, `=SOMME(${R})`], q = `Quelle formule calcule ${S.w[1]} ?`, c = this._int(1, o.n - 1), C = 'BCDEF'[c];
    return { ...LitKit._q(`${say}${q}`, `=MOYENNE(${R})`, W, `=MOYENNE(${R})`), explain: `La formule commence par le signe égal et contient la plage ${R}.`, long: say, subs: [
      this._step(`Dans quelle cellule est écrit le nombre ${o.v[c]} ?`, `${C}2`, [`${C}1`, `2${C}`, `${'ABCDEF'[c]}2`], `Colonne ${C}, ligne 2 : c’est la cellule ${C}2.`),
      this._step(q, `=MOYENNE(${R})`, W, `Les nombres vont de B2 à ${end}2.`),
      this._stepNum('Quel nombre cette formule affiche-t-elle ?', o.m, [o.s, this._med(o.v), o.m + 1, o.m - 1, o.m + 2].filter(w => Math.abs(w - o.m) > 1e-9), `${o.v.join(' + ')} = ${o.s}. Puis ${o.s} ÷ ${o.n} = ${this._v(o.m)}.`, 'Calcule la moyenne des nombres de la ligne 2.')] };
  },
  c14() {
    const o = this._sh(), k = this._int(0, 2), r = this._rg(o.v), F = [`=SOMME(${o.R})`, `=MOYENNE(${o.R})`, `=MAX(${o.R})-MIN(${o.R})`][k], v = [o.s, o.m, r][k], M = Math.max(...o.v), m = Math.min(...o.v);
    return this._num(`${o.S.t}${o.tab}On saisit ${F} dans une cellule vide. Quel nombre s’affiche ?`, v, [o.s, o.m, r, M, v + 1, v + 2].filter(w => Math.abs(w - v) > 1e-9), [`SOMME additionne : ${o.v.join(' + ')} = ${o.s}.`, `MOYENNE calcule la moyenne : ${o.s} ÷ ${o.n} = ${this._v(o.m)}.`, `MAX donne la plus grande valeur, MIN la plus petite : ${M} − ${m} = ${r}.`][k], 'Lis le nom de la fonction : elle dit ce qui est calculé.');
  },
  d14() { const o = this._sh(), R = o.R; return LitKit._q(`${o.S.t}${o.tab}Quelle formule calcule ${o.S.w[2]} ?`, `=MAX(${R})-MIN(${R})`, [`=MIN(${R})-MAX(${R})`, `=MAX(${R})`, `=${o.end}2-B2`], 'L’étendue est la plus grande valeur moins la plus petite. MAX et MIN les trouvent dans la plage.'); },
  // Étirer vers le bas : le numéro de la ligne change
  e14() {
    const S = this._p([{ t: 'Trois équipes notent leurs points.', r: ['Rouge', 'Bleu', 'Vert'], c: ['M1', 'M2', 'M3'] }, { t: 'Trois élèves notent leurs résultats.', r: ['Ana', 'Noé', 'Eva'], c: ['T1', 'T2', 'T3'] }]), F = this._p(['SOMME', 'MOYENNE']), H = F === 'SOMME' ? 'Total' : 'Moy.', V = S.r.map(() => [0, 1, 2].map(() => this._int(8, 19))), g = this._int(3, 4);
    return LitKit._q(`${S.t}${FoncKit.sheet([['', ...S.c, H], ...S.r.map((n, i) => [n, ...V[i], ''])], 'E2')}On saisit =${F}(B2:D2) dans E2, puis on étire vers le bas. Que contient E${g} ?`, `=${F}(B${g}:D${g})`, [`=${F}(B2:D2)`, `=${F}(B2:D${g})`, `=${F}(E${g}:G${g})`], `Quand on étire vers le bas, le numéro de la ligne change : 2 devient ${g}.`);
  },

  // ---------- st15 (facultative) : quartiles ----------
  _q1(a) { return a[Math.ceil(a.length / 4) - 1]; },
  _q3(a) { return a[Math.ceil(3 * a.length / 4) - 1]; },
  _ord(ns) { const R = this._p(this.RAW.filter(r => r.u !== '°C')), n = this._p(ns), a = this._sort(LitKit._mix(Array.from({ length: R.hi - R.lo + 1 }, (_, i) => i + R.lo)).slice(0, n)); return { u: R.u, n, a, txt: `${R.t(n)} La série est rangée.<br>${a.join(' ; ')}` }; },
  _rank(n, k) { const x = k * n / 4, r = Math.ceil(x); return `${k === 1 ? 'Un quart' : 'Trois quarts'} de ${n} : ${k === 1 ? `${n} ÷ 4` : `3 × ${n} ÷ 4`} = ${this._v(x)}. ${x % 1 ? `On prend la ${r}e valeur` : `C’est la ${r}e valeur`}`; },
  a15() {
    const o = this._ord([8, 10, 11, 12]), k = this._p([1, 3]), { a, n } = o, v = k === 1 ? this._q1(a) : this._q3(a), i = a.indexOf(v);
    return this._num(`${o.txt}<br>Quel est le ${k === 1 ? 'premier' : 'troisième'} quartile ?`, v, [a[i - 1], a[i + 1], k === 1 ? this._q3(a) : this._q1(a), a[Math.floor(n / 2)], a[0]].filter(w => w !== undefined && w !== v), `${this._rank(n, k)} : ${v}.`, `Cherche le rang : ${k === 1 ? `${n} ÷ 4` : `3 × ${n} ÷ 4`}.`, o.u);
  },
  b15() {
    const o = this._ord([9, 10, 11, 12]), { a, n } = o, r = Math.ceil(n / 4), q1 = this._q1(a), q3 = this._q3(a), i = a.indexOf(q3), W3 = [a[i - 1], a[i + 1], q1, a[Math.floor(n / 2)]].filter(w => w !== undefined && w !== q3), last = this._num(`${o.txt}<br>Quel est le troisième quartile ?`, q3, W3, `${this._rank(n, 3)} : ${q3}.`, '', o.u);
    return { ...last, write: undefined, long: o.txt, subs: [
      this._step('Quelle valeur de la série est le premier quartile ?', `La ${r}e`, [`La ${r - 1 < 2 ? r + 2 : r - 1}e`, `La ${r + 1}e`, `La ${n}e`], `${this._rank(n, 1)}.`),
      this._stepNum('Quel est le premier quartile ?', q1, [a[r], a[r - 2], q3, r].filter(w => w !== q1), `La ${r}e valeur est ${q1}.`, 'Compte les valeurs depuis la plus petite.', o.u),
      this._stepNum('Quel est le troisième quartile ?', q3, W3, last.explain, `Cherche le rang : 3 × ${n} ÷ 4.`, o.u)] };
  },
  // Boîte : valeurs sur les graduations, toutes différentes
  _five5(my, top) { for (;;) { const l = this._sort(LitKit._mix(Array.from({ length: top - 1 }, (_, i) => i + 1)).slice(0, 5)); if (l.every((x, i) => !i || x - l[i - 1] >= 2) && l[4] - l[0] >= top * 0.6) return l.map(x => x * my); } },
  BOXES: [{ t: 'Cette boîte à moustaches résume des temps de trajet, en minutes.', u: 'min' }, { t: 'Cette boîte à moustaches résume les âges des membres d’un club.', u: 'ans' }, { t: 'Cette boîte à moustaches résume les prix de jeux d’occasion, en euros.', u: '€' }],
  c15() {
    const B = this._p(this.BOXES), my = this._p([1, 2, 5]), q = this._five5(my, 15), k = this._int(0, 3), r = q[4] - q[0], v = k === 3 ? r : q[k + 1], N = ['Quel est le premier quartile ?', 'Quelle est la médiane ?', 'Quel est le troisième quartile ?', 'Quelle est l’étendue ?'][k];
    return { ...this._num(`${B.t} ${N}`, v, (k === 3 ? [q[3] - q[1], q[4], q[2], q[3], v + my] : LitKit._mix(q)).filter(w => w !== v), ['Le premier quartile est le bord gauche de la boîte', 'La médiane est le trait tracé dans la boîte', 'Le troisième quartile est le bord droit de la boîte', `L’étendue va d’un bout à l’autre : ${q[4]} − ${q[0]}`][k] + `${k === 3 ? ' = ' : ' : '}${v}.`, 'Suis le trait jusqu’à l’axe gradué.', B.u), figure: this.boxes({ from: 0, to: 15 * my, my, ls: 5 * my, items: [['', q]] }) };
  },
  d15() {
    let a, b; do { a = this._five5(1, 20); b = this._five5(1, 20); } while (a[2] - b[2] < 2 || (b[4] - b[0]) - (a[4] - a[0]) < 2); const f = Math.random() < 0.5, S = f ? [a, b] : [b, a], A = f ? 'A' : 'B', Z = f ? 'B' : 'A', med = n => `La médiane de la série ${n} est la plus grande.`, ra = n => `L’étendue de la série ${n} est la plus grande.`, k = this._p([0, 1]);
    return { ...LitKit._q('Voici les boîtes à moustaches de deux séries. Que peut-on affirmer ?', k ? med(A) : ra(Z), [med(Z), ra(A), `La série ${this._p(['A', 'B'])} contient plus de valeurs.`], `Médianes : ${S[0][2]} pour A et ${S[1][2]} pour B. Étendues : ${S[0][4] - S[0][0]} pour A et ${S[1][4] - S[1][0]} pour B. Le nombre de valeurs ne se lit pas.`), figure: this.boxes({ from: 0, to: 20, my: 1, ls: 5, items: [['A', S[0]], ['B', S[1]]] }) };
  },
  e15() {
    const S = this._p([{ n: 'des âges d’un club', w: 'des membres ont', u: 'ans', r: [18, 40] }, { n: 'des prix d’un magasin', w: 'des articles coûtent', u: '€', r: [10, 60] }, { n: 'des durées d’un trajet', w: 'des trajets durent', u: 'min', r: [12, 45] }]), k = this._int(0, 3), a = this._int(...S.r), b = a + this._int(6, 15), P = ['Environ un quart', 'Environ la moitié', 'Environ trois quarts', 'Toutes les valeurs'], i = [0, 2, 1, 0][k], u = S.u;
    const T = [`Le premier quartile ${S.n} est ${a} ${u}. Quelle part ${S.w} ${a} ${u} ou moins ?`, `Le troisième quartile ${S.n} est ${b} ${u}. Quelle part ${S.w} ${b} ${u} ou moins ?`, `Les quartiles ${S.n} sont ${a} ${u} et ${b} ${u}. Quelle part ${S.w} entre ${a} et ${b} ${u} ?`, `Le troisième quartile ${S.n} est ${b} ${u}. Quelle part ${S.w} ${b} ${u} ou plus ?`][k];
    return LitKit._q(T, P[i], P.filter((_, j) => j !== i), ['Un quart des valeurs environ se trouve avant le premier quartile.', 'Trois quarts des valeurs environ se trouvent avant le troisième quartile.', 'La boîte, du premier au troisième quartile, contient environ la moitié des valeurs.', 'Après le troisième quartile, il reste environ un quart des valeurs.'][k]);
  }
});
// st15, facultative : ses questions restent dans sa leçon
for (const kind of [11, 12, 13, 14].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'stats', make() { return StatKit.question(kind); } });
