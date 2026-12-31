/* ===== 2 · DATA QUESTIONS « FONCTIONS » : 4e, fn1 à fn4 (lire un graphique, formule, tableau de valeurs, tracer). Aucun DOM. Notes : docs/contenu/fonctions_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries et l'évaluation.
   En 4e, on dit « valeur » : jamais « image », « antécédent » ni f(x). */
const FoncKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _v(v) { return String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−'); },
  _S(s) { return s.charAt(0).toUpperCase() + s.slice(1); },
  // Question à 4 choix, avec réponse à écrire (`write`) dans les pages « À toi »
  _num(prompt, val, wrongs, explain, note, unit = '') {
    const u = v => this._v(v) + (unit ? ' ' + unit : ''), q = LitKit._q(prompt, u(val), wrongs.filter(w => w >= 0).map(u), explain);
    q.write = { mode: 'num', target: this._v(val), show: u(val), pos: true, note, ...(unit ? { unit } : {}) }; return q;
  },
  _step(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },
  _stepNum(t, val, wrongs, e, note, unit) { const q = this._num('', val, wrongs, e, note, unit); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },
  _far(v, list) { return LitKit._mix([...new Set(list)].filter(x => x !== v)); },

  // ---------- courbe lisse passant par des points donnés : elle monte ou descend entre deux points voisins, sans jamais les dépasser ----------
  smooth(P, n = 8) {
    if (P.length < 3) return P;
    const h = [], d = [], m = [];
    for (let i = 0; i < P.length - 1; i++) { h.push(P[i + 1][0] - P[i][0]); d.push((P[i + 1][1] - P[i][1]) / h[i]); }
    const last = d.length, end = (h0, h1, d0, d1) => { let s = ((2 * h0 + h1) * d0 - h0 * d1) / (h0 + h1); if (s * d0 <= 0) s = 0; else if (d0 * d1 <= 0 && Math.abs(s) > 3 * Math.abs(d0)) s = 3 * d0; return s; };
    m[0] = end(h[0], h[1], d[0], d[1]); m[last] = end(h[last - 1], h[last - 2], d[last - 1], d[last - 2]);
    for (let i = 1; i < last; i++) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = d[i - 1] * d[i] <= 0 ? 0 : (a + b) / (a / d[i - 1] + b / d[i]); }
    const out = [P[0]];
    for (let i = 0; i < last; i++) for (let k = 1; k <= n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([P[i][0] + t * h[i], (2 * t3 - 3 * t2 + 1) * P[i][1] + (t3 - 2 * t2 + t) * h[i] * m[i] + (3 * t2 - 2 * t3) * P[i + 1][1] + (t3 - t2) * h[i] * m[i + 1]]); }
    return out;
  },
  // Graphique : `curve` = points par lesquels passe la courbe ; xs, ys = nombres écrits sur les axes ; mx, my = petit quadrillage
  graph(o) { return { m: 'draw', graph: { lines: [], pts: [], names: true, mx: o.xs / 2, my: o.ys / 2, ...o } }; },
  // Tableau de valeurs (HTML) : première ligne la lettre de départ, deuxième ligne la grandeur calculée
  table(a, xs, b, ys) { const row = (n, l) => `<tr><th scope="row">${n}</th>${l.map(v => `<td>${typeof v === 'number' ? this._v(v) : v}</td>`).join('')}</tr>`; return `<table class="thtab valtab">${row(a, xs)}${row(b, ys)}</table>`; },
  // Rectangle auquel on retire n petits carrés dans les coins
  cut(w, h, n, mark = 'x') { return { m: 'draw', cut: { w, h, n, mark } }; },

  // Description d'un dessin (lecteur d'écran, mode relecture)
  figText(bar) {
    if (bar.cut) { const c = bar.cut; return c.txt || `Rectangle de ${c.w} cm sur ${c.h} cm, avec ${c.n} carrés de côté ${c.mark} retirés dans les coins.`; }
    const g = bar.graph, P = p => `(${this._v(p[0])} ; ${this._v(p[1])})`, named = g.pts.some(p => p[2]); if (g.txt) return `Graphique. Axe horizontal : ${g.xl}. Axe vertical : ${g.yl}.${g.txt}${g.pts.length ? ` Points : ${g.pts.map(P).join(', ')}.` : ''}`;
    return `Graphique. Axe horizontal : ${g.xl}. Axe vertical : ${g.yl}.${(g.ab || []).map(([a, b, n]) => ` La droite${n ? ` (${n})` : ''} passe par ${P([0, b])} et par ${P([2, 2 * a + b])}.`).join('')}${(g.curves || []).map(c => ` La courbe passe par ${c.map(P).join(', ')}.`).join('')}${g.pts.length ? ` Points : ${g.pts.map(p => (named ? p[2] + ' ' : '') + P(p)).join(', ')}.` : ''}`;
  },

  // ---------- fn1 : lire un graphique ----------
  // xs, ys : graduations écrites (petit quadrillage au milieu) ; h = nombre de demi-graduations en hauteur ; kind : hill (monte puis descend), up, down
  READ: {
    air: { kind: 'hill', xl: 'Heure (h)', yl: 'Température (°C)', xs: 4, ys: 4, h: 12, xu: 'h', yu: '°C', y0: 1, ask: x => `Quelle est la température à ${x} ?`, say: (x, y) => `${y} à ${x}`, back: y => `Quand la température est-elle de ${y} ?`, top: 'Quelle est la température la plus élevée ?', when: 'Quand la température est-elle la plus élevée ?' },
    hike: { kind: 'hill', xl: 'Distance parcourue (km)', yl: 'Altitude (m)', xs: 2, ys: 200, h: 12, xu: 'km', yu: 'm', y0: 1, ask: x => `Quelle est l’altitude de la randonneuse après ${x} de marche ?`, say: (x, y) => `${y} après ${x} de marche`, back: y => `Après quelle distance l’altitude est-elle de ${y} ?`, top: 'Quelle est l’altitude la plus élevée ?', when: 'Après quelle distance l’altitude est-elle la plus élevée ?' },
    bike: { kind: 'hill', xl: 'Temps (min)', yl: 'Vitesse (km/h)', xs: 10, ys: 10, h: 10, xu: 'min', yu: 'km/h', y0: 1, ask: x => `Quelle est la vitesse du cycliste au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de temps la vitesse est-elle de ${y} ?`, top: 'Quelle est la vitesse la plus élevée ?', when: 'Au bout de combien de temps la vitesse est-elle la plus élevée ?' },
    tide: { kind: 'hill', xl: 'Heure (h)', yl: 'Hauteur d’eau (m)', xs: 2, ys: 2, h: 12, xu: 'h', yu: 'm', y0: 2, ask: x => `Quelle est la hauteur d’eau dans le port à ${x} ?`, say: (x, y) => `${y} à ${x}`, back: y => `Quand la hauteur d’eau est-elle de ${y} ?`, top: 'Quelle est la hauteur d’eau la plus grande ?', when: 'Quand la hauteur d’eau est-elle la plus grande ?' },
    oven: { kind: 'up', curved: true, xl: 'Temps (min)', yl: 'Température (°C)', xs: 2, ys: 40, h: 12, xu: 'min', yu: '°C', y0: 1, ask: x => `Quelle est la température du four au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de temps la température du four est-elle de ${y} ?` },
    plant: { kind: 'up', xl: 'Temps (jours)', yl: 'Taille (cm)', xs: 10, ys: 20, h: 12, xu: 'jours', yu: 'cm', y0: 0, ask: x => `Quelle est la taille du tournesol au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de jours la taille du tournesol est-elle de ${y} ?` },
    tank: { kind: 'up', xl: 'Temps (min)', yl: 'Volume (L)', xs: 10, ys: 100, h: 12, xu: 'min', yu: 'L', y0: 0, ask: x => `Quel est le volume d’eau dans la cuve au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de temps le volume d’eau est-il de ${y} ?` },
    soup: { kind: 'down', curved: true, xl: 'Temps (min)', yl: 'Température (°C)', xs: 10, ys: 20, h: 10, xu: 'min', yu: '°C', y0: 9, ask: x => `Quelle est la température de la soupe au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de temps la température de la soupe est-elle de ${y} ?` },
    phone: { kind: 'down', xl: 'Temps (h)', yl: 'Batterie (%)', xs: 2, ys: 20, h: 10, xu: 'h', yu: '%', y0: 10, ask: x => `Quel est le niveau de la batterie au bout de ${x} ?`, say: (x, y) => `${y} au bout de ${x}`, back: y => `Au bout de combien de temps le niveau de la batterie est-il de ${y} ?` }
  },
  // Points de la courbe, en demi-graduations. hill : une seule hauteur se lit deux fois (`twin`)
  _hill(R) {
    for (;;) {
      const top = this._int(5, 7), lv = LitKit._mix(Array.from({ length: R.h - 1 - R.y0 }, (_, i) => i + R.y0)), peak = this._int(R.h - 3, R.h - 1), low = lv.filter(v => v < peak);
      const twin = low[0], L = [twin, low[1], low[2]].sort((a, b) => a - b), Rr = [twin, low[3], low[4]].sort((a, b) => b - a);
      if (low.length < 5) continue;
      const lx = [0, ...LitKit._mix(Array.from({ length: top - 1 }, (_, i) => i + 1)).slice(0, 2).sort((a, b) => a - b)], rx = [...LitKit._mix(Array.from({ length: 11 - top }, (_, i) => i + top + 1)).slice(0, 2).sort((a, b) => a - b), 12];
      const pts = [...L.map((y, i) => [lx[i], y]), [top, peak], ...Rr.map((y, i) => [rx[i], y])], tw = pts.filter(p => p[1] === twin).map(p => p[0]);
      // pentes modérées, hauteur commune lue ailleurs qu'au départ
      if (tw[0] === 0 || pts.slice(1).some((p, i) => Math.abs(p[1] - pts[i][1]) > 4 * (p[0] - pts[i][0])) || pts.filter(p => p[0] % 2).length > 3) continue;
      return { pts, top: [top, peak], twin, tw };
    }
  },
  _mono(R) {
    for (;;) {
      const xs = [0, 2, 4, 6, 8, 10, 12], down = R.kind === 'down', room = down ? R.y0 - 1 : R.h - R.y0;
      let inc = xs.slice(1).map(() => this._p([1, 1, 1, 2, 2, 3])); const sum = inc.reduce((a, b) => a + b, 0);
      if (sum > room || sum < Math.min(room - 2, 9)) continue;
      if (R.curved) inc.sort((a, b) => b - a);
      let y = R.y0; return { pts: [[0, y], ...inc.map((k, i) => [xs[i + 1], (y += down ? -k : k)])] };
    }
  },
  _read(kinds) {
    const key = this._p(Object.keys(this.READ).filter(k => kinds.includes(this.READ[k].kind))), R = this.READ[key], g = R.kind === 'hill' ? this._hill(R) : this._mono(R);
    const X = i => i * R.xs / 2, Y = i => i * R.ys / 2, ux = v => `${this._v(v)} ${R.xu}`, uy = v => `${this._v(v)} ${R.yu}`;
    const pts = g.pts.map(([a, b]) => [X(a), Y(b)]), fig = o => this.graph({ xl: R.xl, yl: R.yl, xs: R.xs, ys: R.ys, xmax: 6 * R.xs, ymax: Y(R.h), curves: [pts], ...o });
    return { key, R, pts, fig, ux, uy, twin: g.twin && Y(g.twin), tw: g.tw && g.tw.map(X), top: g.top && [X(g.top[0]), Y(g.top[1])], ymax: Y(R.h) };
  },
  // Abscisse connue → on lit l'ordonnée
  a1() {
    const o = this._read(['hill', 'up', 'down']), [x, y] = this._p(o.pts.slice(1)), near = [y + o.R.ys / 2, y - o.R.ys / 2].filter(v => v > 0 && v <= o.ymax), others = this._far(y, o.pts.map(p => p[1])).filter(v => !near.includes(v));
    return { ...this._num(o.R.ask(o.ux(x)), y, [near[0], ...others, ...near], `On part de ${o.ux(x)} sur l’axe des abscisses, on rejoint la courbe, puis on lit sur l’axe des ordonnées : ${o.uy(y)}.`, 'Pars de l’axe horizontal, rejoins la courbe, puis lis sur l’axe vertical.', o.R.yu), figure: o.fig(), rd: { x, y } };
  },
  b1() {
    const o = this._read(['up', 'down']), [i, j] = LitKit._mix([1, 2, 3, 4, 5, 6]), [x, y] = o.pts[i], [x2, y2] = o.pts[j], R = o.R, ask = R.ask(o.ux(x)), oy = this._far(y, o.pts.map(p => p[1])), ox = this._far(x2, o.pts.map(p => p[0]));
    const q = { ...LitKit._q(ask, o.uy(y), oy.map(o.uy), `On part de ${o.ux(x)} sur l’axe des abscisses et on lit ${o.uy(y)} sur l’axe des ordonnées.`), long: 'On lit ce graphique dans les deux sens.', figure: o.fig() };
    q.subs = [
      { ...this._step(`${ask} Sur quel axe repères-tu ${o.ux(x)} ?`, 'Les abscisses', ['Les ordonnées'], `L’axe horizontal porte : ${R.xl}.`) },
      this._stepNum(ask, y, oy, `À partir de ${o.ux(x)}, on rejoint la courbe, puis l’axe vertical : ${o.uy(y)}.`, 'Rejoins la courbe, puis lis sur l’axe vertical.', R.yu),
      this._stepNum(R.back(o.uy(y2)), x2, ox, `Cette fois, on part de ${o.uy(y2)} sur l’axe vertical, on rejoint la courbe, puis on lit ${o.ux(x2)} sur l’axe horizontal.`, 'Cette fois, pars de l’axe vertical.', R.xu)];
    q.rd = { x, y, x2, y2 }; return q;
  },
  // Ordonnée connue, lue deux fois
  c1() {
    const o = this._read(['hill']), [a, b] = o.tw, ot = this._far(a, o.pts.map(p => p[0])).filter(x => x !== b && x !== 0), and = (u, v) => `${this._v(Math.min(u, v))} et ${o.ux(Math.max(u, v))}`;
    return { ...LitKit._q(o.R.back(o.uy(o.twin)), and(a, b), [`${o.ux(this._p([a, b]))} seulement`, and(this._p([a, b]), ot[0]), and(ot[0], ot[1])], `À la hauteur ${o.uy(o.twin)}, on rencontre la courbe deux fois : pour ${o.ux(a)} et pour ${o.ux(b)}.`), figure: o.fig(), rd: { v: o.twin, tw: [a, b] } };
  },
  // Point le plus haut : quelle valeur, ou à quel moment
  d1() {
    const o = this._read(['hill']), [x, y] = o.top, R = o.R, first = Math.random() < 0.5, ys = this._far(y, o.pts.map(p => p[1])), xs = this._far(x, o.pts.map(p => p[0]));
    const q = first ? LitKit._q(R.top, o.uy(y), [o.uy(o.ymax), ...ys.map(o.uy)], `Le point le plus haut de la courbe se lit ${o.uy(y)} sur l’axe des ordonnées.`) : LitKit._q(R.when, o.ux(x), xs.map(o.ux), `Sous le point le plus haut de la courbe, on lit ${o.ux(x)} sur l’axe des abscisses.`);
    return { ...q, figure: o.fig(), rd: { x, y } };
  },
  // Que signifie un point ?
  e1() {
    for (;;) {
      const o = this._read(['hill', 'up', 'down']), [x, y] = this._p(o.pts.slice(1, -1)), n = this._p(['A', 'B', 'M', 'K']), S = (a, b) => o.R.say(o.ux(a), o.uy(b)), [x2, y2] = this._p(o.pts.slice(1).filter(p => p[0] !== x && p[1] !== y));
      if (x === y) continue;
      const q = LitKit._q(`Que signifie le point ${n} de ce graphique ?`, S(x, y), [S(y, x), S(x, y2), S(x2, y)], `L’abscisse de ${n} se lit sur l’axe horizontal : ${o.ux(x)}. Son ordonnée se lit sur l’axe vertical : ${o.uy(y)}.`);
      if (new Set(q.choices).size < 4) continue;
      return { ...q, figure: o.fig({ pts: [[x, y, n]] }), rd: { x, y } };
    }
  },

  // ---------- fn2 : écrire une formule ----------
  // t : énoncé ; X : ce que compte x ; V : [lettre, grandeur] ; a, b : valeurs possibles ; down : b − ax ; n : valeurs pour l'essai ; one : « Pour 4 … » ; what : sens de a, de b
  SIT: [
    { t: (a, b) => `Une course en taxi coûte ${b} € au départ, puis ${a} € par kilomètre.`, X: 'la distance, en kilomètres', V: ['P', 'le prix de la course, en euros'], a: [2, 3], b: [4, 5, 6, 7, 8], n: [6, 8, 10, 12], u: '€', one: n => `Pour ${n} kilomètres`, what: ['Le prix d’un kilomètre', 'Le prix au départ', 'Le nombre de kilomètres'] },
    { t: (a, b) => `Dans une salle d’escalade, on paie une carte à ${b} €, puis ${a} € par séance.`, X: 'le nombre de séances', V: ['P', 'le prix total, en euros'], a: [5, 6, 7, 8], b: [15, 20, 25, 30], n: [4, 6, 10, 12], u: '€', one: n => `Pour ${n} séances`, what: ['Le prix d’une séance', 'Le prix de la carte', 'Le nombre de séances'] },
    { t: (a, b) => `Un aquarium contient ${b} L d’eau. On ajoute ${a} L par minute.`, X: 'la durée, en minutes', V: ['V', 'le volume d’eau, en litres'], a: [4, 5, 6, 8], b: [10, 12, 15, 20], n: [3, 5, 7, 10], u: 'L', one: n => `Au bout de ${n} minutes`, what: ['Le volume ajouté en une minute', 'Le volume au départ', 'La durée'] },
    { t: (a, b) => `Un bambou mesure ${b} cm. Il grandit de ${a} cm par jour.`, X: 'le nombre de jours', V: ['H', 'la hauteur du bambou, en centimètres'], a: [6, 8, 9, 12], b: [30, 40, 50, 70], n: [3, 5, 7, 10], u: 'cm', one: n => `Au bout de ${n} jours`, what: ['La croissance en un jour', 'La hauteur au départ', 'Le nombre de jours'] },
    { down: true, t: (a, b) => `Une bougie mesure ${b} cm. Elle diminue de ${a} cm par heure.`, X: 'la durée, en heures', V: ['H', 'la hauteur de la bougie, en centimètres'], a: [2, 3], b: [18, 20, 22, 24], n: [3, 4, 5], u: 'cm', one: n => `Au bout de ${n} heures`, what: ['La diminution en une heure', 'La hauteur au départ', 'La durée'] },
    { down: true, t: (a, b) => `Il y a ${b} € sur une carte de cantine. Chaque repas coûte ${a} €.`, X: 'le nombre de repas', V: ['R', 'la somme restante, en euros'], a: [3, 4, 5], b: [45, 50, 60, 70], n: [6, 7, 8, 9], u: '€', one: n => `Après ${n} repas`, what: ['Le prix d’un repas', 'La somme au départ', 'Le nombre de repas'] },
    { down: true, t: (a, b) => `Léa lit un livre de ${b} pages. Elle lit ${a} pages par jour.`, X: 'le nombre de jours', V: ['R', 'le nombre de pages restantes'], a: [12, 15, 20, 25], b: [180, 240, 300], n: [3, 4, 6], u: 'pages', one: n => `Au bout de ${n} jours`, what: ['Le nombre de pages lues par jour', 'Le nombre de pages du livre', 'Le nombre de jours'] },
    { down: true, t: (a, b) => `Une piscine contient ${b} m³ d’eau. On la vide de ${a} m³ par heure.`, X: 'la durée, en heures', V: ['V', 'le volume restant, en mètres cubes'], a: [4, 6, 8], b: [50, 60, 80], n: [3, 5, 6], u: 'm³', one: n => `Au bout de ${n} heures`, what: ['Le volume vidé en une heure', 'Le volume au départ', 'La durée'] }
  ],
  _sit() { const s = this._p(this.SIT), a = this._p(s.a), b = this._p(s.b); return { s, a, b, L: s.V[0], f: s.down ? `${b} − ${a}x` : `${a}x + ${b}`, at: n => (s.down ? b - a * n : a * n + b), let: `On note x ${s.X}, et ${s.V[0]} ${s.V[1]}.`, bad: s.down ? [`${a}x − ${b}`, `${b - a}x`, `${b} + ${a}x`, `${b}x − ${a}`] : [`${b}x + ${a}`, `${a + b}x`, `${a}x − ${b}`] }; },
  _write(q, L, f) { q.write = { mode: 'short', target: f.replace(/ /g, ''), show: `${L} = ${f}`, note: '' }; return q; },
  _why2(o) { const { s, a, b, f, L } = o; return `On part de ${b}, puis on ${s.down ? 'retire' : 'ajoute'} x fois ${a} : ${L} = ${f}.`; },
  a2() {
    const o = this._sit(), pre = e => `${o.L} = ${e}`;
    return this._write(LitKit._q(`${o.s.t(o.a, o.b)} ${o.let} Exprime ${o.L} en fonction de x.`, pre(o.f), LitKit._mix(o.bad.slice(0, 3)).map(pre), this._why2(o)), o.L, o.f);
  },
  b2() {
    const o = this._sit(), { s, a, b, L } = o, n = this._p(s.n), op = s.down ? '−' : '+', pre = e => `${L} = ${e}`, v = o.at(n), who = s.one(n);
    const q = { ...LitKit._q(`${s.t(a, b)} ${o.let} Exprime ${L} en fonction de x.`, pre(o.f), LitKit._mix(o.bad.slice(0, 3)).map(pre), this._why2(o)), long: s.t(a, b) };
    q.subs = [
      this._step(`${who}, quel calcul fait-on ?`, `${b} ${op} ${a} × ${n}`, [`(${b} ${op} ${a}) × ${n}`, `${b} × ${n} ${op} ${a}`, `${b} ${op} ${a} ${op} ${n}`], `${this._S(s.what[1].toLowerCase())} : ${b}. Puis ${n} fois ${a}.`),
      this._stepNum(`${who}, combien vaut ${L} ?`, v, [(b + (s.down ? -a : a)) * n, b * n + a, v + a, v + 10, v + 1], `D’abord le produit : ${a} × ${n} = ${a * n}. Puis ${b} ${op} ${a * n} = ${v}.`, 'Calcule d’abord le produit.', s.u),
      (() => { const c = this._step(`${o.let} Exprime ${L} en fonction de x.`, pre(o.f), o.bad.slice(0, 3).map(pre), `On remplace ${n} par x dans le calcul : ${L} = ${o.f}.`); return { ...c, write: { mode: 'short', target: o.f.replace(/ /g, ''), show: pre(o.f), note: '' } }; })()];
    return q;
  },
  // Longueurs, périmètres et aires
  c2() {
    const k = this._int(0, 4); let t, L, f, bad, e, fig;
    if (k === 0) { const l = this._int(4, 15); L = 'P'; t = `Un rectangle a une longueur de ${l} cm et une largeur de x cm. On note P son périmètre, en centimètres.`; f = `2x + ${2 * l}`; bad = [`${l}x`, `x + ${l}`, `2x + ${l}`]; e = `Il y a deux largeurs x et deux longueurs ${l} : P = 2 × x + 2 × ${l}.`; }
    else if (k === 1) { const b = this._int(3, 14); L = 'P'; t = `Un triangle isocèle a une base de ${b} cm et deux côtés de x cm. On note P son périmètre, en centimètres.`; f = `2x + ${b}`; bad = [`x + ${b}`, `${2 * b}x`, `x² + ${b}`]; e = `On ajoute les trois côtés : x + x + ${b}.`; }
    else if (k === 2) { const c = this._int(2, 12); L = 'A'; t = `On colle un carré de côté x cm contre un rectangle de x cm sur ${c} cm. On note A l’aire totale, en centimètres carrés.`; f = `x² + ${c}x`; bad = [`2x + ${c}`, `x² + ${c}`, `4x + ${c}`]; e = `Aire du carré : x². Aire du rectangle : ${c}x. On ajoute les deux aires.`; }
    else { const [w, h] = this._p([[12, 9], [15, 10], [18, 11], [24, 16], [14, 10], [25, 12], [30, 20], [16, 9]]), n = this._int(2, 4); L = 'A'; t = `Dans une plaque rectangulaire de ${w} cm sur ${h} cm, on retire ${['', '', 'deux', 'trois', 'quatre'][n]} carrés de côté x cm. On note A l’aire restante, en centimètres carrés.`; f = `${w * h} − ${n}x²`; bad = [`${w * h} − ${n}x`, `${w * h} − x²`, `${w * h} + ${n}x²`]; e = `Aire de la plaque : ${w} × ${h} = ${w * h}. Aire d’un carré : x². On retire ${n} carrés.`; fig = this.cut(w, h, n); }
    const pre = x => `${L} = ${x}`; return { ...this._write(LitKit._q(`${t} Exprime ${L} en fonction de x.`, pre(f), bad.map(pre), e), L, f), ...(fig ? { figure: fig } : {}) };
  },
  // Sens d'un nombre de la formule
  d2() {
    const o = this._sit(), i = this._int(0, 1), s = o.s;
    return LitKit._q(`On utilise la formule ${o.L} = ${o.f}. La lettre x désigne ${s.X}. La lettre ${o.L} désigne ${s.V[1]}. Que représente le nombre ${i ? o.b : o.a} ?`, s.what[i], [s.what[1 - i], s.what[2], `La valeur de ${o.L}`], i ? `Quand x est égal à 0, le produit ${o.a}x est nul : il reste ${o.b}.` : `Le nombre ${o.a} est multiplié par x : il compte ${s.down ? 'ce qu’on retire' : 'ce qu’on ajoute'} à chaque fois.`);
  },

  // ---------- fn3 : tableau de valeurs ----------
  // s : formule ; f : calcul ; c : calcul écrit avec un nombre ; w : erreurs habituelles
  FORM: [
    () => { const a = LitKit._int(2, 9), b = LitKit._int(1, 12); return { k: 'up', s: `${a}x + ${b}`, f: x => a * x + b, c: x => `${a} × ${x} + ${b}`, w: x => [a * (x + b), a + x + b, a * x, Number(`${a}${x}`) + b] }; },
    () => { const a = LitKit._int(2, 6), b = LitKit._p([50, 60, 70, 80, 100]); return { k: 'down', s: `${b} − ${a}x`, f: x => b - a * x, c: x => `${b} − ${a} × ${x}`, w: x => [(b - a) * x, b - a - x, b + a * x, a * x] }; },
    () => { const b = LitKit._int(1, 15); return { k: 'sq', s: `x² + ${b}`, f: x => x * x + b, c: x => `${x}² + ${b}`, w: x => [2 * x + b, (x + b) * (x + b), x * x, x + b] }; },
    () => { const b = LitKit._p([80, 90, 100, 120, 150]); return { k: 'sqd', s: `${b} − x²`, f: x => b - x * x, c: x => `${b} − ${x}²`, w: x => [b - 2 * x, b - x, b + x * x, x * x] }; },
    () => { const a = LitKit._int(2, 5); return { k: 'asq', s: `${a}x²`, f: x => a * x * x, c: x => `${a} × ${x}²`, w: x => [a * a * x * x, 2 * a * x, a * x, a + x * x] }; },
    () => { const n = LitKit._int(11, 20); return { k: 'prod', s: `x(${n} − x)`, f: x => x * (n - x), c: x => `${x} × (${n} − ${x})`, w: x => [x * n - x, n - x, x * n, x + n - x] }; }
  ],
  _tab(k) {
    let o, xs;
    do { o = this._p(this.FORM)(); xs = this._p([[1, 2, 3, 5, 8], [0, 2, 3, 4, 6], [1, 3, 4, 6, 7], [2, 3, 5, 6, 9], [0, 1, 4, 5, 8], [1, 2, 4, 6, 8]]); } while ((k && !k.includes(o.k)) || xs.some(x => o.f(x) < 0));
    return { ...o, L: this._p(['A', 'P', 'V', 'D', 'H']), xs, ys: xs.map(o.f) };
  },
  _wr(o, x) { const v = o.f(x); return [...o.w(x), v + 1, v + 2, v + 10].filter(w => w >= 0 && w !== v); },
  a3() {
    const o = this._tab(), i = this._int(2, 4), x = o.xs[i], v = o.ys[i];
    return this._num(`Voici un tableau de valeurs de la formule ${o.L} = ${o.s}.${this.table('x', o.xs, o.L, o.ys.map((y, j) => (j === i ? '?' : y)))}Quel nombre remplace le point d’interrogation ?`, v, this._wr(o, x), `Pour x = ${x}, on calcule ${o.L} = ${o.c(x)} = ${v}.`, `Remplace x par ${x} dans la formule.`);
  },
  b3() {
    let o; const i = this._int(2, 3), j = i === 3 ? 4 : this._int(3, 4);   // x vaut au moins 3 : le double et le carré ne se confondent pas
    do o = this._tab(); while (o.k === 'prod' && o.xs[i] * 2 === Number(o.s.match(/\d+/)[0]));
    const x = o.xs[i], z = o.xs[j], T = this.table('x', o.xs, o.L, o.ys.map((y, k) => (k === i || k === j ? '…' : y)));
    const { a, bad } = this._calc(o, x), last = this._num(`On complète le tableau de valeurs de la formule ${o.L} = ${o.s}.${T}Combien vaut ${o.L} pour x = ${z} ?`, o.ys[j], this._wr(o, z), `On calcule ${o.L} = ${o.c(z)} = ${o.ys[j]}.`, `Remplace x par ${z}.`);
    return { ...last, write: undefined, long: `On complète le tableau de valeurs de la formule ${o.L} = ${o.s}.${T}`, subs: [
      this._step(`Pour x = ${x}, quel calcul fait-on ?`, a, bad, `On remplace la lettre x par ${x}.`),
      this._stepNum(`Combien vaut ${o.L} pour x = ${x} ?`, o.ys[i], this._wr(o, x), `${o.L} = ${o.c(x)} = ${o.ys[i]}`, 'Respecte les priorités de calcul.'),
      this._stepNum(`Combien vaut ${o.L} pour x = ${z} ?`, o.ys[j], this._wr(o, z), `${o.L} = ${o.c(z)} = ${o.ys[j]}`, `Remplace x par ${z}.`)] };
  },
  // Le bon calcul et trois calculs faux (de valeurs différentes)
  _calc(o, x) {
    const n = o.s.match(/\d+/g).map(Number), A = n[0], B = n[1], a = o.c(x), bad = { up: [`${A} + ${x} + ${B}`, `${A} × (${x} + ${B})`, `${A}${x} + ${B}`], down: [`(${A} − ${B}) × ${x}`, `${A} − ${B} − ${x}`, `${A} − ${B}${x}`], sq: [`${x} × 2 + ${A}`, `(${x} + ${A})²`, `${x} + ${A}`], sqd: [`${A} − ${x} × 2`, `(${A} − ${x})²`, `${A} − ${x}`], asq: [`(${A} × ${x})²`, `${A} × ${x} × 2`, `${A}${x}²`], prod: [`${x} × ${A} − ${x}`, `${x} + (${A} − ${x})`, `(${A} − ${x})²`] }[o.k];
    return { a, bad };
  },
  // Quelle formule donne ce tableau ? Une formule fausse convient pour une colonne : il faut tester les autres
  c3() {
    for (;;) {
      const a = this._int(2, 6), b = this._int(1, 9), xs = this._p([[1, 2, 3, 4], [1, 2, 4, 5], [2, 3, 4, 6], [1, 3, 4, 7]]), x0 = xs[0], F = this._p([0, 1, 2]);
      const lin = (p, q) => ({ s: q < 0 ? `${p}x − ${-q}` : q ? `${p === 1 ? '' : p}x + ${q}` : `${p === 1 ? '' : p}x`, f: x => p * x + q }), sq = q => ({ s: q ? `x² + ${q}` : 'x²', f: x => x * x + q });
      const good = [lin(a, b), sq(b), lin(1, a + b)][F], v = good.f(x0), L = this._p(['A', 'P', 'V', 'D']);
      const all = [lin(a, b), sq(b), lin(1, v - x0), ...(v % x0 ? [] : [lin(v / x0, 0)]), lin(a + 1, b), lin(b, a), sq(a)].filter(g => g.s !== good.s && !/^1x|\+ 0$/.test(g.s) && g.f(x0) >= 0 && xs.some(x => g.f(x) !== good.f(x)));
      const trap = all.filter(g => g.f(x0) === v), rest = all.filter(g => g.f(x0) !== v), pick = [...new Map([...LitKit._mix(trap).slice(0, 2), ...LitKit._mix(rest)].map(g => [g.s, g])).values()].slice(0, 3);
      if (!trap.length || pick.length < 3 || good.s === 'x') continue;
      const bad = trap[0], z = xs.find(x => bad.f(x) !== good.f(x)), pre = g => `${L} = ${g.s}`;
      return LitKit._q(`Quelle formule donne ce tableau de valeurs ?${this.table('x', xs, L, xs.map(good.f))}`, pre(good), pick.map(pre), `${pre(good)} convient pour chaque colonne. Une seule colonne ne suffit pas : ${pre(bad)} convient pour x = ${x0}, mais donne ${bad.f(z)} pour x = ${z}.`);
    }
  },
  // Lire le tableau dans l'autre sens
  d3() {
    for (;;) {
      const o = this._tab(['up', 'down', 'sq', 'sqd']), i = this._int(1, 4), v = o.ys[i]; if (new Set(o.ys).size < 5) continue;
      return LitKit._q(`Voici un tableau de valeurs de la formule ${o.L} = ${o.s}.${this.table('x', o.xs, o.L, o.ys)}Pour quelle valeur de x a-t-on ${o.L} = ${v} ?`, `x = ${o.xs[i]}`, LitKit._mix(o.xs.filter(x => x !== o.xs[i])).map(x => `x = ${x}`), `On cherche ${v} dans la ligne de ${o.L}, puis on lit la valeur de x dans la même colonne : ${o.xs[i]}.`);
    }
  },

  // ---------- fn4 : tracer un graphique ----------
  // Formules dont les points tombent sur le quadrillage : s, f, x possibles, axes
  PLOT: [
    { s: '2x + 2', f: x => 2 * x + 2, xs: 1, xm: 6, ys: 2, ym: 14 }, { s: '3x + 1', f: x => 3 * x + 1, xs: 1, xm: 4, ys: 2, ym: 14 }, { s: '14 − 2x', f: x => 14 - 2 * x, xs: 1, xm: 6, ys: 2, ym: 14 },
    { s: '5x + 10', f: x => 5 * x + 10, xs: 1, xm: 6, ys: 10, ym: 50 }, { s: '60 − 10x', f: x => 60 - 10 * x, xs: 1, xm: 5, ys: 10, ym: 60 }, { s: 'x² + 1', f: x => x * x + 1, xs: 1, xm: 3, ys: 2, ym: 12 },
    { s: '5x²', f: x => 5 * x * x, xs: 1, xm: 4, ys: 20, ym: 100 }, { s: 'x(8 − x)', f: x => x * (8 - x), xs: 1, xm: 8, ys: 4, ym: 20 }, { s: 'x(7 − x)', f: x => x * (7 - x), xs: 1, xm: 7, ys: 2, ym: 14 }, { s: '16 − x²', f: x => 16 - x * x, xs: 1, xm: 4, ys: 4, ym: 20 }, { s: '4x + 4', f: x => 4 * x + 4, xs: 1, xm: 5, ys: 4, ym: 28 }, { s: '20 − 4x', f: x => 20 - 4 * x, xs: 1, xm: 5, ys: 4, ym: 24 }
  ],
  _plot() {
    for (;;) {
      const P = this._p(this.PLOT), L = this._p(['A', 'P', 'V', 'D']), x = this._int(1, P.xm), y = P.f(x), N = this._p(['EFGH', 'KLMN', 'RSTU', 'BCDE']), half = P.ys / 2;
      if (y < half || (y % P.ys && y % half)) continue;
      const free = []; for (let a = 1; a <= P.xm + 1; a++) for (let b = half; b < P.ym; b += half) if (P.f(a) !== b) free.push([a, b]);
      const same = LitKit._mix(free.filter(p => p[0] === x && Math.abs(p[1] - y) >= P.ys)), side = LitKit._mix(free.filter(p => p[0] !== x && p[1] === y)), swap = free.filter(p => p[0] === y && p[1] === x);
      const w = [...swap, same[0], side[0], ...LitKit._mix(free.filter(p => p[0] !== x && p[1] !== y))].filter(Boolean).slice(0, 3), pts = LitKit._mix([[x, y], ...w]);
      if (pts.some((p, i) => pts.some((q, j) => j > i && Math.abs(p[0] - q[0]) < 1.5 && Math.abs(p[1] - q[1]) < 1.5 * P.ys && p[0] !== q[0]))) continue;   // noms lisibles
      return { P, L, x, y, names: N, k: pts.findIndex(p => p[0] === x && p[1] === y), figure: this.graph({ xl: 'x', yl: L, xs: P.xs, mx: 0, ys: P.ys, xmax: P.xm + 2, ymax: P.ym, pts: pts.map((p, i) => [...p, N[i]]) }) };
    }
  },
  a4() {
    const o = this._plot(), all = [...o.names].map(n => `Le point ${n}`), g = all[o.k];
    return { prompt: `Un seul de ces points est sur la représentation graphique de ${o.L} = ${o.P.s}. Lequel ?`, choices: all, answerIndex: o.k, explain: `Pour x = ${o.x}, on calcule ${o.L} = ${this._sub(o.P.s, o.x)} = ${o.y}. ${g} a pour coordonnées (${o.x} ; ${o.y}).`, figure: o.figure };
  },
  _sub(s, x) { return s.replace(/(\d)x/g, `$1 × ${x}`).replace(/x\(/, `${x} × (`).replace(/x/g, x); },
  b4() {
    const o = this._plot(), { x, y, L } = o, c = (a, b) => `(${a} ; ${b})`, all = [...o.names].map(n => `Le point ${n}`), wr = [y + o.P.ys, y - o.P.ys / 2, y + 1, y + 2, y + 3].filter(v => v >= 0);
    const q = { ...this.a4.call({ ...this, _plot: () => o }), long: `On trace la représentation graphique de ${L} = ${o.P.s}.` };
    q.subs = [
      this._stepNum(`Combien vaut ${L} pour x = ${x} ?`, y, wr, `${L} = ${this._sub(o.P.s, x)} = ${y}`, `Remplace x par ${x}.`),
      this._step('Quelles sont les coordonnées du point à placer ?', c(x, y), [...(x === y ? [c(x, y + 1)] : [c(y, x)]), c(x, y + 2), c(x + 1, y), c(0, y)], `L’abscisse est la valeur de x : ${x}. L’ordonnée est la valeur de ${L} : ${y}.`),
      { t: 'Quel est ce point sur le graphique ?', choices: all, right: o.k, e: `On avance jusqu’à ${x} sur l’axe des abscisses, puis on monte jusqu’à ${y}.` }];
    return q;
  },
  // Un point du tableau est mal placé
  c4() {
    for (;;) {
      const P = this._p(this.PLOT.filter(p => p.xm >= 4)), L = this._p(['A', 'P', 'V', 'D']), from = P.xm > 5 ? this._int(1, 2) : P.xm === 5 ? 1 : 0, xs = [0, 1, 2, 3, 4].map(i => i + from).filter(x => x <= P.xm).slice(0, 5), ys = xs.map(P.f), i = this._int(0, xs.length - 1), d = this._p([-2, 2, 3, -3]) * P.ys / 2, bad = ys[i] + d;
      if (xs.length < 4 || bad <= 0 || bad >= P.ym || ys.some(y => y % (P.ys / 2)) || ys.includes(bad)) continue;
      return { ...LitKit._q(`On a placé les points de ce tableau, mais un point est faux.${this.table('x', xs, L, ys)}Pour quelle valeur de x ?`, `x = ${xs[i]}`, LitKit._mix(xs.filter(x => x !== xs[i])).map(x => `x = ${x}`), `Pour x = ${xs[i]}, le tableau donne ${L} = ${ys[i]}, mais le point a pour ordonnée ${bad}.`), figure: this.graph({ xl: 'x', yl: L, xs: P.xs, mx: 0, ys: P.ys, xmax: P.xm + 2, ymax: P.ym, pts: xs.map((x, j) => [x, j === i ? bad : ys[j]]) }) };
    }
  },
  // Choisir les graduations d'un axe
  d4() {
    const G = [1, 2, 5, 10, 20, 50, 100], k = this._int(1, 5), n = this._p([8, 10, 12]), g = G[k], lo = Math.max(G[k - 1] * n, g * (n - 3)), max = g * this._int(Math.floor(lo / g) + 1, n), L = this._p(['A', 'P', 'V', 'D']), low = max - g * this._int(3, 5), ys = [g, low - g > g ? low - g : g * 2, low, max].map(v => this._v(v)).join(' ; ');
    return LitKit._q(`On place les valeurs de ${L} sur un axe vertical de ${n} carreaux, gradué à partir de 0. Valeurs de ${L} : ${ys}. Quelle est la plus petite graduation qui convient ?`, `1 carreau pour ${g}`, [G[k - 1], G[k + 1], ...(k > 1 ? [G[k - 2]] : []), G[k + 2] || 3 * g].map(v => `1 carreau pour ${v}`), `Avec 1 carreau pour ${g}, l’axe va jusqu’à ${n} × ${g} = ${n * g}. Avec 1 carreau pour ${G[k - 1]}, il s’arrête à ${n * G[k - 1]} : la valeur ${max} ne tient pas.`);
  },

  // ---------- mise au propre ----------
  tie(s) { return EqKit.tie(String(s)).replace(/(\d) (?=(?:°C|km\/h|km|min|cm²|cm|m³|mL|m|h|L|jours|séances|pages|repas|heures|minutes|kilomètres|carreaux|€|%)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/\b([Pp]oint|valeur de|fonction de|lettre) (?=[A-Zx](?![a-zà-ÿ]))/g, '$1\u00a0').replace(/\b([A-Zx])[ \u00a0]=[ \u00a0]/g, '$1\u00a0=\u00a0').replace(/\((−?\d+(?:,\d+)?)[ \u00a0];[ \u00a0](−?\d+(?:,\d+)?)\)/g, '($1\u00a0;\u00a0$2)').replace(/\b([A-Zf-k]\([^()<]{1,4}\))[ \u00a0]=[ \u00a0]/g, '$1\u00a0=\u00a0').replace(/(^|[ \u00a0>(])([ab])[ \u00a0]=[ \u00a0]/g, '$1$2\u00a0=\u00a0').replace(/\b(fonction|[Pp]ar) (?=[f-kp](?![a-zà-ÿ’]))/g, '$1\u00a0').replace(/([f-k]) de (?=[x\d−])/g, '$1\u00a0de\u00a0').replace(/([f-k])[ \u00a0]:[ \u00a0]x[ \u00a0]↦[ \u00a0]/g, '$1\u00a0:\u00a0x\u00a0↦\u00a0').replace(/(^|[ >])x (?=(?:cm|m)(?![a-zà-ÿ]))/g, '$1x\u00a0').replace(/x² = /g, 'x²\u00a0=\u00a0').replace(/hauteur (?=[\d−])/g, 'hauteur\u00a0').replace(/(−\d+) et (?=−?\d)/g, '$1\u00a0et\u00a0'); },
  // Réponse courte : jamais coupée ; un calcul long se coupe avant le dernier ×
  // Équation un peu longue : coupure après le signe égal ; mots : coupure entre deux mots
  tight(t) { return t.length > 11 && /[a-z]/.test(t) && /[ \u00a0]=[ \u00a0]/.test(t) && !/[a-zà-ÿ]{2}/i.test(t) ? EqKit.tieEq(t) : /^−/.test(t) && t.length > 13 && !/[a-zà-ÿ=]/i.test(t) ? t.replace(/[ \u00a0]([+−])[ \u00a0](?=[^+−]*$)/, ' $1\u00a0') : t.length <= 13 && !/[a-zà-ÿ]{4}/i.test(t) ? t.replace(/ /g, '\u00a0') : /^[\d(]/.test(t) && !/[a-zà-ÿ]/i.test(t) ? t.replace(/ /g, '\u00a0').replace(/\u00a0×(?=[^×]*$)/, ' ×') : t; },
  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => this.tight(T(t));
    delete q.rd; if (!q.write) delete q.write;
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'd1', 'e1', 'a2', 'b2', 'c2', 'd2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'd4']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'fonction', make() { return FoncKit.question(kind); } });
