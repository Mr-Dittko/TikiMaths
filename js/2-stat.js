/* ===== 2 · DATA QUESTIONS « STATISTIQUES » : st1 à st5 (lire un tableau ou un diagramme, effectif, fréquence, moyenne). Aucun DOM. Notes : docs/contenu/statistiques_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries et l'évaluation. Le chiffre est le numéro de la leçon.
   Avant la 4e, on ne parle ni de médiane ni d'étendue. */
const StatKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _v(v) { return FoncKit._v(v); },
  _S(s) { return FoncKit._S(s); },
  _sum(l) { return l.reduce((a, b) => a + b, 0); },
  _num(...a) { return FoncKit._num(...a); },
  _step(...a) { return FoncKit._step(...a); },
  _stepNum(...a) { return FoncKit._stepNum(...a); },
  _others(v, l) { return LitKit._mix([...new Set(l)].filter(x => x !== v)); },
  _de(w) { return /^[aeéhiouyœ]/i.test(w) ? 'd’' + w : 'de ' + w; },
  _que(w) { return /^[aeéhiouy]/i.test(w) ? 'qu’' + w : 'que ' + w; },

  // ---------- dessins ----------
  // Diagramme en barres : items [[nom, valeur]] ; ys : nombres écrits sur l'axe ; my : écart entre deux graduations ; guide : barre reliée à l'axe
  bars(o) { return { m: 'draw', stbars: { my: o.ys / 2, ...o } }; },
  // Diagramme circulaire : parts [[nom, pourcentage]] (total 100) ; start : nombre de quarts de tour avant la première part ; show : pourcentages écrits ; hide : part à trouver ; deg : les parts sont données en degrés (total 360) ; upto : nombre de parts déjà tracées
  pie(parts, o) { return { m: 'draw', pie: { parts, start: 0, show: false, ...o } }; },
  // Tableau : première ligne d'en-têtes, puis une ligne par série
  grid(head, rows) { const c = v => (typeof v === 'number' ? this._v(v) : v); return `<table class="thtab valtab"><tr><th scope="col">${head[0]}</th>${head.slice(1).map(x => `<th scope="col">${c(x)}</th>`).join('')}</tr>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(x => `<td>${c(x)}</td>`).join('')}</tr>`).join('')}</table>`; },
  // Description d'un dessin (lecteur d'écran, mode relecture)
  figText(bar) {
    if (bar.hist || bar.boxp) return this.figText2(bar);
    if (bar.stbars) { const b = bar.stbars; return `Diagramme en barres. Axe horizontal : ${b.xl}. Axe vertical : ${b.yl}. ${b.items.map(([n, v]) => `${n} : ${this._v(v)}`).join(', ')}.`; }
    const p = bar.pie, part = (v, i) => (p.upto !== undefined && i >= p.upto ? 'pas encore tracé' : p.deg ? (p.hide === i ? 'angle à trouver' : `${this._v(v)}°`) : p.hide === i ? 'pourcentage à trouver' : p.show ? `${this._v(v)} %` : v === 50 ? 'la moitié du disque' : v === 25 ? 'un quart du disque' : v > 25 ? 'plus d’un quart du disque' : 'moins d’un quart du disque');
    return `Diagramme circulaire. ${p.parts.map(([n, v], i) => `${n} : ${part(v, i)}`).join(', ')}.`;
  },

  // ---------- st1 : lire un tableau, un diagramme en barres ----------
  // items : [nom court, « à quel endroit »] ; N : ce qu'on compte ; V : verbe
  BARS: [
    { t: 'Une piscine compte ses nageurs.', xl: 'Jour', yl: 'Nageurs', N: 'nageurs', V: 'y a-t-il eu', ys: [20, 40], items: [['lun.', 'le lundi'], ['mar.', 'le mardi'], ['mer.', 'le mercredi'], ['jeu.', 'le jeudi'], ['ven.', 'le vendredi']] },
    { t: 'Une commune plante des arbres chaque année.', xl: 'Année', yl: 'Arbres plantés', N: 'arbres', V: 'a-t-on plantés', ys: [10, 20], items: [2021, 2022, 2023, 2024, 2025].map(y => [String(y), `en ${y}`]) },
    { t: 'Un club compte ses inscrits par sport.', xl: 'Sport', yl: 'Inscrits', N: 'inscrits', V: 'y a-t-il', ys: [10, 20], items: [['judo', 'au judo'], ['danse', 'à la danse'], ['tennis', 'au tennis'], ['basket', 'au basket'], ['voile', 'à la voile']] },
    { t: 'Une ligne de bus compte ses passagers à chaque départ.', xl: 'Heure', yl: 'Passagers', N: 'passagers', V: 'y a-t-il eu', ys: [4, 8], items: [7, 8, 12, 16, 17].map(h => [`${h} h`, `à ${h} h`]) },
    { t: 'Un parc compte ses visiteurs chaque mois.', xl: 'Mois', yl: 'Visiteurs', N: 'visiteurs', V: 'y a-t-il eu', ys: [100, 200], items: [['avril', 'en avril'], ['mai', 'en mai'], ['juin', 'en juin'], ['juil.', 'en juillet'], ['août', 'en août']] }
  ],
  // div : nombre d'intervalles entre deux nombres écrits (2, 4 ou 5) ; hauteurs toutes différentes
  _bars() {
    const S = this._p(this.BARS), ys = this._p(S.ys), div = ys % 4 ? 2 : this._p([2, 4]), my = ys / div, top = div === 4 ? 4 : 6;
    for (;;) {
      const lv = LitKit._mix(Array.from({ length: top * div - 1 }, (_, i) => i + 1)).slice(0, 5); if (lv.filter(n => n % div).length < 2 || Math.max(...lv) < (top - 1) * div) continue;
      const v = lv.map(n => n * my), items = S.items.map((x, i) => [x[0], v[i]]), at = S.items.map(x => x[1]);
      return { S, ys, div, my, v, at, ymax: top * ys, fig: o => this.bars({ xl: S.xl, yl: S.yl, ys, my, ymax: top * ys, items, ...o }), ask: i => `Combien ${this._de(S.N)} ${S.V} ${at[i]} ?` };
    }
  },
  // Erreurs : compter 1 par intervalle, se tromper d'une graduation, lire une autre barre
  _barW(o, i) { const v = o.v[i], low = Math.floor(v / o.ys) * o.ys, k = (v - low) / o.my; return [...(k && o.my > 1 ? [low + k] : []), v + o.my, v - o.my, v + o.ys, ...this._others(v, o.v)].filter(w => w > 0 && w !== v); },
  _barE(o, i) { const v = o.v[i]; return `Un intervalle vaut ${o.my}. La barre s’arrête à ${v}.`; },
  a1() { const o = this._bars(), i = this._p([0, 1, 2, 3, 4].filter(k => o.v[k] % o.ys)); return { ...this._num(`${o.S.t} ${o.ask(i)}`, o.v[i], this._barW(o, i), this._barE(o, i), 'Cherche d’abord combien vaut un intervalle.'), figure: o.fig() }; },
  b1() {
    const o = this._bars(), [i, j] = LitKit._mix([0, 1, 2, 3, 4]).sort((a, b) => (o.v[b] % o.ys ? 1 : 0) - (o.v[a] % o.ys ? 1 : 0)), S = o.S, hi = o.v[i] > o.v[j] ? i : j, lo = hi === i ? j : i, d = o.v[hi] - o.v[lo], from = o.ys, to = 2 * o.ys;
    const last = this._num(`Combien ${this._de(S.N)} de plus ${S.V} ${o.at[hi]} ${this._que(o.at[lo])} ?`, d, [o.v[hi] + o.v[lo], o.v[hi], d + o.my, d + o.ys, Math.max(o.my, d - o.my), d + 2 * o.ys], `${o.v[hi]} − ${o.v[lo]} = ${d}`, 'Lis les deux barres, puis soustrais.');
    return { ...last, prompt: `${S.t} ${last.prompt}`, write: undefined, long: S.t, figure: o.fig(), subs: [
      this._stepNum(`Entre ${from} et ${to}, on compte ${o.div} intervalles égaux. Combien vaut un intervalle ?`, o.my, [o.ys, 1, o.div, 2 * o.my + 1, 10 * o.my, o.my + 3], `On avance de ${o.ys} en ${o.div} intervalles : ${o.ys} ÷ ${o.div} = ${o.my}.`, `Partage ${o.ys} en ${o.div}.`),
      this._stepNum(o.ask(i), o.v[i], this._barW(o, i), `La barre s’arrête à ${o.v[i]}.`, 'Suis la ligne horizontale jusqu’à l’axe.'),
      this._stepNum(last.prompt, d, [o.v[hi] + o.v[lo], o.v[hi], d + o.my, d + o.ys, d + 2 * o.ys], last.explain, 'Lis les deux barres, puis soustrais.')] };
  },
  // Dans l'autre sens : quelle barre a cette hauteur ?
  c1() { const o = this._bars(), i = this._int(0, 4), up = this._S; return { ...LitKit._q(`${o.S.t} Où lit-on ${o.v[i]} ${o.S.N} ?`, up(o.at[i]), this._others(o.v[i], o.v).map(v => up(o.at[o.v.indexOf(v)])), `La ligne horizontale à la hauteur ${o.v[i]} touche le sommet de cette barre.`), figure: o.fig() }; },
  // Tableau à double entrée
  DOUBLE: [
    { t: 'Voici les repas servis à la cantine.', c: '', cols: ['lundi', 'mardi', 'jeudi'], rows: ['6e', '5e', '4e'], ask: (r, c) => `Combien de repas a-t-on servis aux élèves de ${r} le ${c} ?`, lo: 41, hi: 98 },
    { t: 'Voici les billets vendus par un cinéma.', c: '', cols: ['14 h', '17 h', '20 h'], rows: ['Enfant', 'Adulte', 'Groupe'], ask: (r, c) => `Combien de billets « ${r} » a-t-on vendus à ${c} ?`, lo: 15, hi: 90 },
    { t: 'Voici les médailles de trois équipes.', c: '', cols: ['Or', 'Argent', 'Bronze'], rows: ['Dauphins', 'Requins', 'Tortues'], ask: (r, c) => `Combien de médailles ${{ Or: 'd’or', Argent: 'd’argent', Bronze: 'de bronze' }[c]} l’équipe des ${r} a-t-elle gagnées ?`, lo: 3, hi: 19 }
  ],
  d1() {
    const D = this._p(this.DOUBLE), M = LitKit._mix(Array.from({ length: D.hi - D.lo + 1 }, (_, i) => i + D.lo)).slice(0, 9), r = this._int(0, 2), c = this._int(0, 2), at = (a, b) => M[3 * a + b], v = at(r, c);
    return this._num(`${D.t}${this.grid([D.c, ...D.cols], D.rows.map((n, i) => [n, at(i, 0), at(i, 1), at(i, 2)]))}${D.ask(D.rows[r], D.cols[c])}`, v, LitKit._mix([at((r + 1) % 3, c), at((r + 2) % 3, c), at(r, (c + 1) % 3), at(r, (c + 2) % 3)]), `On suit la ligne « ${D.rows[r]} » et la colonne « ${D.cols[c]} » : on lit ${v}.`, 'Croise la bonne ligne et la bonne colonne.');
  },
  // Total de deux barres
  e1() {
    const o = this._bars(), [i, j] = LitKit._mix([0, 1, 2, 3, 4]).slice(0, 2).sort((a, b) => a - b), S = o.S, s = o.v[i] + o.v[j];
    return { ...this._num(`${S.t} Combien ${this._de(S.N)} ${S.V} en tout ${o.at[i]} et ${o.at[j]} ?`, s, [Math.abs(o.v[i] - o.v[j]), s + o.my, s - o.my, s + o.ys], `${o.v[i]} + ${o.v[j]} = ${s}`, 'Lis les deux barres, puis additionne.'), figure: o.fig() };
  },

  // ---------- st2 : lire un diagramme circulaire ----------
  PIES: [
    { t: 'On a demandé à des élèves comment ils viennent au collège.', who: 'élèves', n: ['À pied', 'Bus', 'Vélo', 'Voiture'] },
    { t: 'On a demandé à des élèves quelle langue ils apprennent.', who: 'élèves', n: ['Anglais', 'Espagnol', 'Allemand', 'Italien'] },
    { t: 'On a demandé à des clients leur boisson préférée.', who: 'clients', n: ['Eau', 'Jus', 'Thé', 'Café'] },
    { t: 'On a demandé à des vacanciers leur activité préférée.', who: 'vacanciers', n: ['Plage', 'Marche', 'Visites', 'Lecture'] },
    { t: 'On a demandé à des joueurs leur type de jeu préféré.', who: 'joueurs', n: ['Cartes', 'Vidéo', 'Plateau', 'Dés'] }
  ],
  // La part demandée vient en premier : elle commence toujours en haut, à droite, en bas ou à gauche du disque
  _pie() {
    const P = this._p(this.PIES), big = this._p([50, 25]), s = big === 50 ? this._p([[20, 30], [35, 15], [10, 25, 15], [30, 15, 5], [20, 20, 10]]) : this._p([[40, 35], [45, 30], [40, 20, 15], [35, 30, 10], [15, 40, 20]]);
    const n = LitKit._mix(P.n), pct = [big, ...LitKit._mix(s)], parts = pct.map((v, i) => [n[i], v]);
    return { P, big, parts, name: big === 50 ? 'la moitié' : 'un quart' };
  },
  _said(P, n) { return `Quel pourcentage des ${P.who} a répondu « ${n} » ?`; },
  a2() {
    const o = this._pie(), start = this._int(0, 3), v = o.big;
    return { ...this._num(`${o.P.t} ${this._said(o.P, o.parts[0][0])}`, v, LitKit._mix(v === 50 ? [25, 75, 40, 20] : [50, 4, 40, 15]), v === 50 ? 'La part est un demi-disque : la moitié, donc 50 %.' : 'La part est un quart de disque : 100 ÷ 4 = 25, donc 25 %.', 'Le disque entier représente 100 %.', '%'), figure: this.pie(o.parts, { start }) };
  },
  b2() {
    const o = this._pie(), start = this._int(0, 3), v = o.big, n = o.parts[0][0], N = this._p([40, 60, 80, 120, 200, 240]), k = v * N / 100, W = `Combien ${this._de(o.P.who)} ont répondu « ${n} » ?`, d = v === 50 ? 2 : 4;
    const last = this._num(W, k, [N / (v === 50 ? 4 : 2), v, N - k, k + 5, N], `${v === 50 ? 'La moitié' : 'Un quart'} de ${N} : ${N} ÷ ${d} = ${k}.`, `Partage ${N} en ${d}.`);
    return { ...last, prompt: `${o.P.t.replace(' des ', ` ${N} `)} ${W}`, write: undefined, long: o.P.t.replace(' des ', ` ${N} `), figure: this.pie(o.parts, { start }), subs: [
      this._step(`Quelle part du disque représente la réponse « ${n} » ?`, this._S(o.name), [v === 50 ? 'Un quart' : 'La moitié', 'Un tiers', 'Trois quarts'], v === 50 ? 'Cette part est un demi-disque.' : 'Cette part est un quart de disque.'),
      this._stepNum('Quel pourcentage est-ce ?', v, v === 50 ? [25, 75, 20] : [50, 4, 75], v === 50 ? '100 ÷ 2 = 50, donc 50 %.' : '100 ÷ 4 = 25, donc 25 %.', 'Le disque entier représente 100 %.', '%'),
      this._stepNum(W, k, [N / (v === 50 ? 4 : 2), v, N - k, k + 5, N], last.explain, `Partage ${N} en ${d}.`)] };
  },
  // Pourcentage manquant : le total est 100 %
  c2() {
    const P = this._p(this.PIES), s = LitKit._mix(this._p([[40, 35, 25], [45, 30, 25], [55, 30, 15], [60, 28, 12], [38, 32, 30], [40, 30, 18, 12], [35, 30, 20, 15], [42, 24, 20, 14], [36, 26, 22, 16]])), n = LitKit._mix(P.n), h = this._int(0, s.length - 1), v = s[h], rest = s.filter((_, i) => i !== h), t = 100 - v;
    return { ...this._num(`${P.t} ${this._said(P, n[h])}`, v, [t, v + 10, v - 10, v + 5, 360 - t], `Le disque entier représente 100 %. On calcule 100 − ${rest.join(' − ')} = ${v}.`, 'La somme des pourcentages est égale à 100.', '%'), figure: this.pie(s.map((x, i) => [n[i], x]), { show: true, hide: h }) };
  },
  // Quelle réponse correspond à la moitié, à un quart ?
  d2() {
    let o; do o = this._pie(); while (o.parts.length < 4); const start = this._int(0, 3);
    return { ...LitKit._q(`${o.P.t} Quelle réponse a été donnée par ${o.name} des ${o.P.who} ?`, o.parts[0][0], o.parts.slice(1).map(p => p[0]), o.big === 50 ? 'La moitié correspond à un demi-disque.' : 'Un quart correspond à un angle droit au centre du disque.'), figure: this.pie(o.parts, { start }) };
  },
  // Pourcentage écrit → nombre de personnes
  e2() {
    const P = this._p(this.PIES), s = this._p([[50, 30, 20], [50, 40, 10], [25, 45, 30], [25, 40, 20, 15], [10, 55, 35], [10, 40, 30, 20]]), n = LitKit._mix(P.n), v = s[0], N = this._p(v === 25 ? [40, 80, 120, 200, 400] : [60, 80, 120, 200, 300]), k = v * N / 100, d = 100 / v;
    return { ...this._num(`${P.t.replace(' des ', ` ${N} `)} Combien ${this._de(P.who)} ont répondu « ${n[0]} » ?`, k, [v, N - k, N - v, k + 10, 2 * k], `${v} % de ${N}, c’est ${N} ÷ ${d} = ${k}.`, `${v} % : on partage en ${d}.`), figure: this.pie(s.map((x, i) => [n[i], x]), { show: true }) };
  },

  // ---------- st3 : effectifs ----------
  // L : ce que la liste donne ; v : valeurs possibles ; who : les individus ; one : une valeur en mots
  LISTS: [
    { t: 'Voici les âges, en années, des jeunes d’un club.', head: 'Âge', v: [11, 12, 13, 14, 15], who: 'jeunes', one: v => `ont ${v} ans` },
    { t: 'Une équipe note ses buts à chaque match.', head: 'Buts', v: [0, 1, 2, 3, 4], who: 'matchs', one: v => `ont ${v} but${v > 1 ? 's' : ''}` },
    { t: 'Des élèves donnent leur nombre de frères et sœurs.', head: 'Nombre', v: [0, 1, 2, 3, 4], who: 'élèves', one: v => `en ont ${v}` },
    { t: 'On lance plusieurs fois un dé. Voici les résultats.', head: 'Résultat', v: [1, 2, 3, 4, 5, 6], who: 'lancers', one: v => `ont donné ${v}` },
    { t: 'Un magasin note les tailles des tee-shirts vendus.', head: 'Taille', v: [34, 36, 38, 40, 42], who: 'tee-shirts', one: v => `sont en taille ${v}` }
  ],
  // Effectifs de 1 à 6 ; un seul plus grand effectif ; jamais un effectif égal à sa valeur
  _ser(lo = 1, hi = 6, max = 16) {
    for (;;) {
      const S = this._p(this.LISTS), e = S.v.map(() => this._int(lo, hi)), N = this._sum(e), top = Math.max(...e); if (e.filter(x => x === top).length > 1 || e.some((x, i) => x === S.v[i]) || N > max || N < 10 || N === S.v.length) continue;
      const list = LitKit._mix(S.v.flatMap((v, i) => Array(e[i]).fill(v)));
      return { S, e, N, list, top: e.indexOf(top), txt: `${S.t}<br>${list.join(' ; ')}`, tab: x => this.grid([S.head, ...S.v], [['Effectif', ...(x || e)]]) };
    }
  },
  _eff(o, i) { const v = o.S.v[i], e = o.e[i]; return [v, e + 1, e - 1, o.N, e + 2].filter(x => x > 0 && x !== e); },
  a3() {
    const o = this._ser(2, 5), i = this._int(0, o.S.v.length - 1), v = o.S.v[i], e = o.e[i];
    return this._num(`${o.txt}<br>Quel est l’effectif de la valeur ${v} ?`, e, this._eff(o, i), `Le nombre ${v} apparaît ${e} fois dans la liste : son effectif est ${e}.`, `Compte combien de fois ${v} apparaît.`);
  },
  b3() {
    const o = this._ser(1, 5, 14), i = this._p([0, 1, 2, 3].filter(k => k !== o.top)), v = o.S.v[i], e = o.e[i], q = 'Quelle valeur a le plus grand effectif ?', T = o.S.v[o.top], ov = this._others(T, o.S.v);
    const last = this._num(`${o.txt}<br>${q}`, T, [o.e[o.top], ...ov], `La valeur ${T} apparaît ${o.e[o.top]} fois : c’est le plus grand effectif.`, 'Donne la valeur, pas son effectif.');
    return { ...last, write: undefined, long: o.txt, subs: [
      this._stepNum(`Quel est l’effectif de la valeur ${v} ?`, e, this._eff(o, i), `${v} apparaît ${e} fois.`, `Compte combien de fois ${v} apparaît.`),
      this._stepNum('Quel est l’effectif total ?', o.N, [o.S.v.length, o.N + 1, o.N - 1, o.N + 2], `La liste contient ${o.N} valeurs.`, 'Compte toutes les valeurs de la liste.'),
      this._stepNum(q, T, [o.e[o.top], ...ov], last.explain, 'Donne la valeur, pas son effectif.')] };
  },
  c3() {
    const o = this._ser(2, 9, 30);
    return this._num(`${o.S.t}${o.tab()}Quel est l’effectif total ?`, o.N, [o.S.v.length, this._sum(o.S.v), o.N - o.e[0], o.N + 2, Math.max(...o.e)], `On additionne les effectifs : ${o.e.join(' + ')} = ${o.N}.`, 'Additionne la ligne des effectifs.');
  },
  // Effectif manquant
  d3() {
    const o = this._ser(2, 9, 30), i = this._int(1, o.S.v.length - 1), k = o.N - o.e[i], e = o.e[i];
    return this._num(`${o.S.t} L’effectif total est ${o.N}.${o.tab(o.e.map((x, j) => (j === i ? '?' : x)))}Quel effectif manque ?`, e, [k, o.N, e + 1, e + 2, e - 1].filter(x => x !== e), `Les autres effectifs font ${o.e.filter((_, j) => j !== i).join(' + ')} = ${k}. Puis ${o.N} − ${k} = ${e}.`, 'Additionne les effectifs connus, puis soustrais.');
  },
  // Effectif total lu sur un diagramme en barres
  e3() {
    const o = this._ser(1, 8, 26), S = o.S;
    return { ...this._num(`${S.t} Quel est l’effectif total ?`, o.N, [S.v.length, this._sum(S.v), Math.max(...o.e), o.N + 1, o.N - 2], `On additionne les hauteurs des barres : ${o.e.join(' + ')} = ${o.N}.`, 'Additionne les hauteurs de toutes les barres.'), figure: this.bars({ xl: S.head, yl: 'Effectif', ys: 2, my: 1, ymax: 8, items: S.v.map((v, i) => [String(v), o.e[i]]) }) };
  },

  // ---------- st4 : fréquence ----------
  // k sur N ; la fréquence a au plus deux décimales
  FREQ: [
    { t: (k, N) => `Dans une classe de ${N} élèves, ${k} élèves portent des lunettes.`, w: 'des élèves qui portent des lunettes', N: [20, 25, 30] },
    { t: (k, N) => `Une joueuse tente ${N} tirs et en réussit ${k}.`, w: 'des tirs réussis', N: [20, 25, 40, 50] },
    { t: (k, N) => `Sur un parking de ${N} voitures, ${k} sont électriques.`, w: 'des voitures électriques', N: [40, 50, 60, 80] },
    { t: (k, N) => `Un sachet contient ${N} bonbons, dont ${k} à la fraise.`, w: 'des bonbons à la fraise', N: [20, 25, 30, 40] },
    { t: (k, N) => `Sur ${N} jours, il a plu ${k} jours.`, w: 'des jours de pluie', N: [20, 25, 30, 50] }
  ],
  _fr() { for (;;) { const F = this._p(this.FREQ), N = this._p(F.N), k = this._int(3, Math.floor(N * 0.8)); if (k * 100 % N || k * 2 === N) continue; return { F, N, k, f: k / N, p: k * 100 / N, t: F.t(k, N) }; } },
  a4() { const o = this._fr(), f = o.f; return this._num(`${o.t} Quelle est la fréquence ${o.F.w}, en écriture décimale ?`, f, [o.k / 100, f / 10, 1 - f, o.k, f + 0.1].filter(w => Math.abs(w - f) > 1e-9), `Fréquence = effectif ÷ effectif total = ${o.k} ÷ ${o.N} = ${this._v(f)}.`, 'Divise l’effectif par l’effectif total.'); },
  // Tableau de quatre catégories
  CATS: [
    { t: 'Voici les desserts choisis à la cantine.', head: 'Dessert', n: ['Fruit', 'Yaourt', 'Tarte', 'Glace'] }, { t: 'Voici les livres empruntés un samedi.', head: 'Livre', n: ['Roman', 'BD', 'Conte', 'Manga'] },
    { t: 'Voici les oiseaux vus dans un jardin.', head: 'Oiseau', n: ['Merle', 'Pie', 'Geai', 'Pigeon'] }, { t: 'Voici les couleurs des vélos d’un garage.', head: 'Vélo', n: ['Rouge', 'Bleu', 'Noir', 'Vert'] }
  ],
  _cat() {
    for (;;) {
      const C = this._p(this.CATS), N = this._p([20, 25, 40, 50]), a = [this._int(2, N / 2), this._int(2, N / 2), this._int(2, N / 2)], e = [...a, N - this._sum(a)], i = this._int(0, 3), k = e[i]; if (e[3] < 2 || new Set(e).size < 4 || k * 2 === N || k < 3) continue;
      return { C, N, e, i, k, f: k / N, p: 100 * k / N, n: C.n[i], tab: this.grid([C.head, ...C.n], [['Effectif', ...e]]) };
    }
  },
  b4() {
    const o = this._cat(), { k, N, p, n } = o, q = `Quelle est la fréquence de « ${n} », en pourcentage ?`, W = [k, 100 - p, N - k, p + 10, p / 10].filter(w => w !== p && w > 0);
    const last = this._num(`${o.C.t}${o.tab}${q}`, p, W, `${k} ÷ ${N} = ${this._v(o.f)} = ${this._v(p)} %`, 'Écris d’abord la fréquence en écriture décimale.', '%');
    return { ...last, write: undefined, long: `${o.C.t}${o.tab}`, subs: [
      this._stepNum('Quel est l’effectif total ?', N, [4, N - k, N + 5, Math.max(...o.e)], `${o.e.join(' + ')} = ${N}`, 'Additionne tous les effectifs.'),
      this._step(`Quelle fraction donne la fréquence de « ${n} » ?`, `${k}/${N}`, [`${N}/${k}`, `${k}/100`, `${k}/${N - k}`], `On divise l’effectif, ${k}, par l’effectif total, ${N}.`),
      this._stepNum(q, p, W, last.explain, 'Écris d’abord la fréquence en écriture décimale.', '%')] };
  },
  c4() { const o = this._fr(), p = o.p; return this._num(`${o.t} Quelle est la fréquence ${o.F.w}, en pourcentage ?`, p, [o.k, 100 - p, p / 10, o.N - o.k, p + 10].filter(w => w !== p), `${o.k} ÷ ${o.N} = ${this._v(o.f)} = ${this._v(p)} %`, 'Calcule le quotient, puis écris-le en pourcentage.', '%'); },
  // Les trois écritures d'une fréquence
  d4() {
    const s = this._int(0, 2), p = this._p([4, 6, 8, 12, 15, 24, 35, 36, 45, 55, 64, 65, 72, 85]), f = p / 100;
    if (s === 0) return this._num(`Une fréquence est égale à ${this._v(f)}. Écris-la en pourcentage.`, p, [p / 10, p * 10, f, 100 - p], `${this._v(f)} = ⟦${p}|100⟧ = ${p} %`, 'Écris ce nombre avec des centièmes.', '%');
    if (s === 1) return this._num(`Une fréquence est égale à ${p} %. Écris-la en écriture décimale.`, f, [p / 10, p, p / 1000, 1 - f], `${p} % = ⟦${p}|100⟧ = ${this._v(f)}`, 'Le symbole % veut dire « sur 100 ».');
    const [k, N] = this._p([[3, 4], [1, 4], [2, 5], [3, 5], [4, 5], [7, 10], [9, 20], [7, 20], [11, 20], [6, 25], [13, 50]]), v = 100 * k / N;
    return this._num(`Une fréquence est égale à ⟦${k}|${N}⟧. Écris-la en pourcentage.`, v, [k * 10, N, 100 - v, k * N, v / 10].filter(w => w !== v), `${k} ÷ ${N} = ${this._v(v / 100)} = ${this._v(v)} %`, 'Effectue la division, puis écris le quotient en pourcentage.', '%');
  },
  // Comparer des groupes de tailles différentes : l'effectif seul ne suffit pas
  e4() {
    for (;;) {
      const N = LitKit._mix([10, 20, 25, 40, 50]).slice(0, 4), k = N.map(n => Math.round(n * this._p([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]))), f = N.map((n, i) => k[i] / n), g = f.indexOf(Math.max(...f)), n = LitKit._mix(['Nina', 'Tom', 'Léa', 'Hugo', 'Zoé', 'Sam']).slice(0, 4);
      if (new Set(f).size < 4 || f.some(x => Math.round(x * 100) !== x * 100) || k[g] === Math.max(...k)) continue;
      const m = k.indexOf(Math.max(...k)), P = i => `${n[i]} : ${k[i]} ÷ ${N[i]} = ${this._v(f[i])}`;
      return LitKit._q(`Quatre amis tirent au panier.${this.grid(['', ...n], [['Réussis', ...k], ['Tentés', ...N]])}Qui a la plus grande fréquence de tirs réussis ?`, n[g], n.filter((_, i) => i !== g), `${P(g)}. ${P(m)}. ${n[m]} réussit plus de tirs, mais en tente aussi davantage.`);
    }
  },

  // ---------- st5 : moyenne ----------
  MEANS: [
    { t: n => `Voici les points marqués par Nina en ${n} matchs.`, u: 'points', lo: 6, hi: 24 }, { t: n => `Voici les durées de ${n} trajets, en minutes.`, u: 'min', lo: 10, hi: 35 }, { t: n => `Voici les tailles de ${n} plants, en centimètres.`, u: 'cm', lo: 12, hi: 40 },
    { t: n => `Voici ${n} notes sur 20.`, u: '', lo: 7, hi: 18 }, { t: n => `Voici les distances courues par Malo en ${n} jours, en kilomètres.`, u: 'km', lo: 2, hi: 12 }
  ],
  // Série de n nombres, moyenne à une décimale au plus ; la moyenne n'est pas toujours dans la liste
  _mean(ns = [4, 5]) {
    for (;;) {
      const M = this._p(this.MEANS), n = this._p(ns), l = Array.from({ length: n }, () => this._int(M.lo, M.hi)), s = this._sum(l), m = s / n;
      if (m * 10 % 1 || (m % 1 && Math.random() < 0.6) || new Set(l).size < n - 1 || Math.max(...l) - Math.min(...l) < 3) continue;
      return { M, n, l, s, m, u: M.u, txt: `${M.t(n)}<br>${l.join(' ; ')}` };
    }
  },
  _mW(o) { const mid = (Math.max(...o.l) + Math.min(...o.l)) / 2; return [o.s, ...(mid % 0.5 ? [] : [mid]), o.m + 1, o.m - 1, o.m + 2, Math.max(...o.l)].filter(w => Math.abs(w - o.m) > 1e-9); },
  _mE(o) { return `Somme : ${o.l.join(' + ')} = ${o.s}. Il y a ${o.n} valeurs : ${o.s} ÷ ${o.n} = ${this._v(o.m)}.`; },
  a5() { const o = this._mean(); return this._num(`${o.txt}<br>Quelle est la moyenne ?`, o.m, this._mW(o), this._mE(o), 'Additionne les valeurs, puis divise par leur nombre.', o.u); },
  b5() {
    const o = this._mean([4, 5, 6]), q = `${o.txt}<br>Quelle est la moyenne ?`, last = this._num(q, o.m, this._mW(o), this._mE(o), '', o.u);
    return { ...last, write: undefined, long: o.txt, subs: [
      this._stepNum('Quelle est la somme des valeurs ?', o.s, [o.s + 10, o.s - 1, o.s - o.l[0], o.s + 2], `${o.l.join(' + ')} = ${o.s}`, 'Additionne toutes les valeurs.', o.u),
      this._stepNum('Par quel nombre divises-tu cette somme ?', o.n, [2, o.n + 1, o.n - 1, o.l[0], 10], `La liste contient ${o.n} valeurs.`, 'Compte les valeurs de la liste.'),
      this._stepNum('Quelle est la moyenne ?', o.m, this._mW(o), `${o.s} ÷ ${o.n} = ${this._v(o.m)}`, 'Divise la somme par le nombre de valeurs.', o.u)] };
  },
  // Une valeur nulle compte aussi
  ZERO: [
    { t: 'Moana note ses poissons pêchés chaque jour.', u: 'poissons' }, { t: 'Une boulangerie note les gâteaux commandés chaque jour.', u: 'gâteaux' }, { t: 'Inès note les pages qu’elle lit chaque jour.', u: 'pages' }
  ],
  c5() {
    for (;;) {
      const Z = this._p(this.ZERO), m = this._p([4, 8, 12]), l = LitKit._mix([0, ...Array.from({ length: 4 }, () => this._int(2, 2 * m + 2))]); if (this._sum(l) !== 5 * m || new Set(l).size < 5) continue;
      return this._num(`${Z.t}${this.grid(['Jour', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], [['Nombre', ...l]])}Quelle est la moyenne par jour ?`, m, [5 * m / 4, 5 * m, m + 2, m - 1, m + 3], `Somme : ${l.join(' + ')} = ${5 * m}. Le jour à 0 compte aussi : ${5 * m} ÷ 5 = ${m}.`, 'Compte tous les jours, même celui à 0.', Z.u);
    }
  },
  // De la moyenne au total
  TOTAL: [
    { t: (n, m) => `En ${n} jours, Lina a couru en moyenne ${m} km par jour. Quelle distance a-t-elle parcourue en tout ?`, u: 'km' }, { t: (n, m) => `Un facteur livre en moyenne ${m} colis par jour. Combien de colis livre-t-il en ${n} jours ?`, u: 'colis' },
    { t: (n, m) => `Pendant ${n} semaines, Théo a économisé en moyenne ${m} € par semaine. Combien a-t-il économisé en tout ?`, u: '€' }, { t: (n, m) => `Une équipe marque en moyenne ${m} points par match. Combien de points marque-t-elle en ${n} matchs ?`, u: 'points' }
  ],
  d5() { const T = this._p(this.TOTAL), n = this._int(4, 9); let m; do m = this._int(6, 15); while (m === n); const v = n * m; return this._num(T.t(n, m), v, [m, n + m, v + m, v - m, v + 10], `Avec le même nombre à chaque fois, le total est ${n} × ${m} = ${v}.`, `Imagine ${m} à chaque fois.`, T.u); },
  // Toutes les valeurs augmentent du même nombre
  e5() {
    const n = this._int(4, 8), m = this._int(9, 15), k = this._int(2, 4), S = this._p([{ t: `La moyenne de ${n} notes est ${m}. On ajoute ${k} points à chaque note.`, u: '' }, { t: `La longueur moyenne des lancers de ${n} athlètes est ${m + 30} m. Chacun lance ensuite ${k} m plus loin.`, u: 'm', a: 30 }, { t: `L’âge moyen de ${n} cousins est de ${m} ans. On attend ${k} ans.`, u: 'ans' }]), M = m + (S.a || 0), v = M + k;
    return this._num(`${S.t} Quelle est la nouvelle moyenne ?`, v, [M, M + n * k, M * k, v + 1, M - k], `La somme augmente de ${n} × ${k} = ${n * k}. On la partage en ${n} : la moyenne augmente de ${k}. Nouvelle moyenne : ${v}.`, 'De combien la somme augmente-t-elle ?', S.u);
  },

  // ---------- mise au propre ----------
  tie(s) { return FoncKit.tie(s).replace(/(\d) (?=(?:points|ans|matchs|colis|élèves|notes|valeurs|fois|intervalles|poissons|gâteaux|nageurs|arbres|inscrits|verres|visiteurs|passagers|livres|œufs|fleurs|places|enfants|votes|nuits|ventes|appels|plants|mm|cm|kg|g|s)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(\d)[ \u00a0]h (?=\d)/g, '$1\u00a0h\u00a0').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/(\d) ([;+−]) (?=\d)/g, '$1\u00a0$2 '); },
  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => FoncKit.tight(T(t));
    if (!q.write) delete q.write;
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const [grade, kinds] of [[1, ['a1', 'b1', 'c1', 'd1', 'e1', 'a2', 'b2', 'c2', 'd2', 'e2']], [2, ['a3', 'b3', 'c3', 'd3', 'e3', 'a4', 'b4', 'c4', 'd4', 'e4', 'a5', 'b5', 'c5', 'd5', 'e5']]])
  for (const kind of kinds) ExerciseGenerators.KINDS.medium.push({ grade, cat: 'stats', make() { return StatKit.question(kind); } });
