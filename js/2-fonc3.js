/* ===== 2 · DATA QUESTIONS « FONCTIONS » : 3e, fn5 à fn9 (image et antécédent : égalité, calcul, tableau, courbe, équation). Aucun DOM. Notes : docs/contenu/fonctions_lot2.md =====
   Complète FoncKit (2-fonc.js). Mêmes familles : `a…` question directe, `b…` en étapes, `c…`, `d…`, `e…` pour les séries. */
Object.assign(FoncKit, {
  _par(v) { return v < 0 ? `(${this._v(v)})` : this._v(v); },
  // Terme ajouté : « + 5 » ou « − 5 »
  _add(b) { return b < 0 ? ` − ${this._v(-b)}` : ` + ${this._v(b)}`; },
  _co(a) { return a === 1 ? '' : a === -1 ? '−' : this._v(a); },
  _name() { return this._p(['f', 'g', 'h', 'k']); },
  // Réponse à écrire, positive ou négative (le clavier propose toujours le signe −)
  _sgn(prompt, val, wrongs, explain, note) {
    const more = [-val, val + 1, val - 1, val + 2, val - 2, val + 10], bad = [...new Set([...wrongs.filter(Number.isFinite), ...more].map(w => this._v(w)))].filter(w => w !== this._v(val)).slice(0, 3), q = LitKit._q(prompt, this._v(val), bad, explain);
    q.write = { mode: 'num', target: this._v(val), show: this._v(val), int: true, note }; return q;
  },
  _stepSgn(t, val, wrongs, e, note) { const q = this._sgn('', val, wrongs, e, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },

  // ---------- fn5 : image et antécédent ----------
  _pair() { for (;;) { const a = this._int(-9, 12), b = this._int(-9, 20); if (a && b && Math.abs(a) !== Math.abs(b)) return { F: this._name(), a, b, A: this._v(a), B: this._v(b) }; } },
  _eq(F, a, b) { return `${F}(${this._v(a)}) = ${this._v(b)}`; },
  a5() {
    const { F, a, b, A, B } = this._pair(), E = this._eq(F, a, b), k = this._int(0, 2);
    if (k === 0) return LitKit._q(`Que signifie l’égalité ${E} ?`, `${B} est l’image de ${A}`, [`${A} est l’image de ${B}`, `${B} est un antécédent de ${A}`, `Le produit de ${F} par ${this._par(a)} est ${B}`], `Entre parenthèses, on lit le nombre de départ : ${A}. À droite du signe égal, on lit son image : ${B}.`);
    const say = k === 1 ? `L’image de ${A} par la fonction ${F} est ${B}.` : `${A} est un antécédent de ${B} par la fonction ${F}.`;
    return LitKit._q(`${say} Quelle égalité correspond ?`, E, [this._eq(F, b, a), `${F} × ${this._par(a)} = ${B}`, `${F} × ${this._par(b)} = ${A}`], `Le nombre de départ est ${A} : il s’écrit entre parenthèses. Son image est ${B}.`);
  },
  b5() {
    const { F, a, b, A, B } = this._pair(), im = Math.random() < 0.5, say = im ? `L’image de ${A} par la fonction ${F} est ${B}.` : `${A} est un antécédent de ${B} par la fonction ${F}.`;
    let c, d; do { c = this._int(-8, 12); d = this._int(-8, 12); } while (!c || !d || c === d || [a, b].includes(c) || [a, b].includes(d)); const E = this._eq(F, a, b);
    return { ...LitKit._q(`${say} Quelle égalité correspond ?`, E, [this._eq(F, b, a), `${F} × ${this._par(a)} = ${B}`, `${F} × ${this._par(b)} = ${A}`], `Le nombre de départ est ${A}. Son image est ${B}.`), long: say, subs: [
      this._step('Quel est le nombre de départ ?', A, [B], im ? `On cherche l’image de ${A} : on part de ${A}.` : 'Un antécédent est un nombre de départ.'),
      this._step('Quelle égalité correspond ?', E, [this._eq(F, b, a), `${F} × ${this._par(a)} = ${B}`, `${F} × ${this._par(b)} = ${A}`], 'Le nombre de départ s’écrit entre parenthèses.'),
      this._stepSgn(`On sait aussi que ${this._eq(F, c, d)}. Quel nombre est un antécédent de ${this._v(d)} ?`, c, [d], `${this._v(c)} est entre parenthèses : c’est le nombre de départ.`, 'Cherche le nombre de départ.')] };
  },
  // Des mots à l'écriture x ↦ …
  c5() {
    const F = this._name(), a = this._int(2, 9), k = this._int(0, 3); let b; do b = this._int(2, 12); while (b === a);
    const [say, ok, bad] = [
      [`multiplie ce nombre par ${a}, puis ajoute ${b}`, `${a}x + ${b}`, [`${a}(x + ${b})`, `${b}x + ${a}`, `${a + b}x`]],
      [`ajoute ${b} à ce nombre, puis multiplie le résultat par ${a}`, `${a}(x + ${b})`, [`${a}x + ${b}`, `${b}(x + ${a})`, `${a + b}x`]],
      [`calcule le carré de ce nombre, puis soustrait ${b}`, `x² − ${b}`, [`2x − ${b}`, `(x − ${b})²`, `${b} − x²`]],
      [`soustrait ${b} à ce nombre, puis calcule le carré du résultat`, `(x − ${b})²`, [`x² − ${b}`, `2(x − ${b})`, `x² − ${b}²`]]][k], pre = s => `${F} : x ↦ ${s}`;
    return LitKit._q(`On choisit un nombre. La fonction ${F} ${say}. Comment écrit-on cette fonction ?`, pre(ok), bad.map(pre), `On note x le nombre choisi et on suit l’ordre du programme : ${F}(x) = ${ok}.`);
  },
  // Que signifie l'égalité dans une situation ?
  MEAN: [
    { L: 'V', t: 'Au bout de x minutes, une baignoire contient V(x) litres d’eau.', a: [3, 12], b: [20, 90], s: (a, b) => `Il y a ${b} L au bout de ${a} min`, up: (a, b) => `On ajoute ${b} L toutes les ${a} min` },
    { L: 'H', t: 'Au bout de x semaines, un plant de tomate mesure H(x) centimètres.', a: [2, 9], b: [12, 80], s: (a, b) => `Il mesure ${b} cm au bout de ${a} semaines`, up: (a, b) => `Il grandit de ${b} cm toutes les ${a} semaines` },
    { L: 'P', t: 'Une course de x kilomètres en taxi coûte P(x) euros.', a: [4, 15], b: [16, 45], s: (a, b) => `Une course de ${a} km coûte ${b} €`, up: (a, b) => `On ajoute ${b} € tous les ${a} km` },
    { L: 'D', t: 'Au bout de x secondes, un drone est à D(x) mètres du sol.', a: [5, 20], b: [21, 60], s: (a, b) => `Il est à ${b} m du sol au bout de ${a} s`, up: (a, b) => `Il monte de ${b} m toutes les ${a} s` },
    { L: 'B', t: 'Au bout de x heures, la batterie d’une tablette est à B(x) %.', a: [2, 8], b: [15, 85], s: (a, b) => `Elle est à ${b} % au bout de ${a} h`, up: (a, b) => `Elle perd ${b} % toutes les ${a} h` }
  ],
  d5() { const M = this._p(this.MEAN), a = this._int(...M.a), b = this._int(...M.b); return LitKit._q(`${M.t} Que signifie l’égalité ${M.L}(${a}) = ${b} ?`, M.s(a, b), [M.s(b, a), M.up(a, b), M.up(b, a)], `Le nombre entre parenthèses est la valeur de x : ${a}. Le nombre ${b} est son image.`); },

  // ---------- fn6 : calculer une image ----------
  // s : formule ; f : calcul ; c : calcul écrit ; w : résultats d'erreurs habituelles ; bad : calculs faux
  EXP: {
    lin(K) { const a = K._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]), b = K._p([-12, -9, -7, -5, -4, -3, -1, 1, 2, 3, 5, 6, 8, 10]), A = K._v(a), B = K._add(b);
      return { s: `${A}x${B}`, f: x => a * x + b, c: x => `${A} × ${K._par(x)}${B}`, w: x => [-a * x + b, a * (x + b), a + x + b], bad: x => [[`${A} × ${K._par(-x)}${B}`, -a * x + b], [`${A} × (${K._v(x)}${B})`, a * (x + b)], [`${A} + ${K._par(x)}${B}`, a + x + b]], mid: x => [`${A} × ${K._par(x)}`, a * x, [-a * x, a + x]] }; },
    sq(K) { const b = K._p([-20, -10, -6, -5, -1, 2, 3, 4, 7, 12]), B = K._add(b);
      return { sq: 1, s: `x²${B}`, f: x => x * x + b, c: x => `${K._par(x)}²${B}`, w: x => [-x * x + b, 2 * x + b, (x + b) ** 2], bad: x => [[x < 0 ? `−${-x}²${B}` : `${x} × 2${B}`, x < 0 ? -x * x + b : 2 * x + b], [x < 0 ? `${K._par(x)} × 2${B}` : `${x}${B}`, x < 0 ? 2 * x + b : x + b], [`(${K._v(x)}${B})²`, (x + b) ** 2]], mid: x => [`${K._par(x)}²`, x * x, [-x * x, 2 * x]] }; },
    asq(K) { const a = K._p([2, 3, 4, 5]), b = K._p([-15, -8, -3, -1, 1, 4, 6, 10]), B = K._add(b);
      return { sq: 1, s: `${a}x²${B}`, f: x => a * x * x + b, c: x => `${a} × ${K._par(x)}²${B}`, w: x => [-a * x * x + b, (a * x) ** 2 + b, 2 * a * x + b], bad: x => [[`(${a} × ${K._par(x)})²${B}`, (a * x) ** 2 + b], [`${a} × ${K._par(x)} × 2${B}`, 2 * a * x + b], [`${a} + ${K._par(x)}²${B}`, a + x * x + b]], mid: x => [`${K._par(x)}²`, x * x, [-x * x, 2 * x]] }; },
    par(K) { const a = K._p([-4, -3, -2, 2, 3, 4, 5]), b = K._p([-9, -7, -5, -4, -2, 1, 3, 4, 6, 8]), A = K._v(a), B = K._add(b);
      return { s: `${A}(x${B})`, f: x => a * (x + b), c: x => `${A} × (${K._v(x)}${B})`, w: x => [a * x + b, a + x + b, a * (-x + b)], bad: x => [[`${A} × ${K._par(x)}${B}`, a * x + b], [`${A} + (${K._v(x)}${B})`, a + x + b], [`${A} × (${K._v(-x)}${B})`, a * (-x + b)]], mid: x => [`${K._v(x)}${B}`, x + b, [-x + b, x - b]] }; }
  },
  _exp(kinds = ['lin', 'lin', 'sq', 'asq', 'par']) {
    for (;;) {
      const o = this.EXP[this._p(kinds)](this), x = this._p([-6, -5, -4, -3, -2, -5, -4, -3, 3, 4, 5]), y = o.f(x);
      if (o.sq && Math.abs(x) > 5 || Math.abs(y) > 130 || y === x || new Set([y, ...o.bad(x).map(z => z[1])]).size < 4 || new Set([o.mid(x)[1], ...o.mid(x)[2]]).size < 3) continue;
      return { ...o, x, y, F: this._name(), X: this._v(x) };
    }
  },
  a6() {
    const o = this._exp(), { F, x, y } = o, ask = Math.random() < 0.5 ? `Quelle est l’image de ${o.X} par ${F} ?` : `Combien vaut ${F}(${o.X}) ?`;
    return this._sgn(`La fonction ${F} est définie par ${F}(x) = ${o.s}. ${ask}`, y, o.w(x), `On remplace x par ${o.X} : ${F}(${o.X}) = ${o.c(x)} = ${this._v(y)}.`, x < 0 ? 'Mets le nombre négatif entre parenthèses.' : `Remplace x par ${o.X}.`);
  },
  b6() {
    const o = this._exp(), { F, x, y, X } = o, [m, mv, mw] = o.mid(x), say = `On calcule l’image de ${X} par la fonction ${F} : ${F}(x) = ${o.s}.`;
    return { ...this._sgn(`${say} Combien vaut ${F}(${X}) ?`, y, o.w(x), `${F}(${X}) = ${o.c(x)} = ${this._v(y)}`, ''), write: undefined, long: say, subs: [
      this._step('Quel calcul fait-on ?', o.c(x), o.bad(x).map(z => z[0]), `On remplace x par ${X}${x < 0 ? ', avec des parenthèses si besoin' : ''}.`),
      this._stepSgn(`On commence par ${m}. Quel est le résultat ?`, mv, mw, `${m} = ${this._v(mv)}`, 'Attention au signe.'),
      this._stepSgn(`Combien vaut ${F}(${X}) ?`, y, o.w(x), `${F}(${X}) = ${o.c(x)} = ${this._v(y)}`, 'Termine le calcul.')] };
  },
  // Programme de calcul
  c6() {
    for (;;) {
      const F = this._name(), x = this._p([-7, -6, -5, -4, -3, -2, 2, 3, 4, 6]), a = this._p([-4, -3, -2, 2, 3, 4, 5]), b = this._int(1, 9), plus = Math.random() < 0.5, B = plus ? b : -b, first = Math.random() < 0.5, X = this._v(x);
      const add = plus ? `Ajouter ${b}` : `Soustraire ${b}`, mul = `Multiplier par ${this._v(a)}`, m = first ? x + B : a * x, y = first ? a * m : m + B, w = [first ? a * x + B : a * (x + B), first ? x + B + a : a + x + B, -y];
      if (!m || !y || y === x) continue;
      const l1 = first ? `${X}${this._add(B)} = ${this._v(m)}` : `${X} × ${this._par(a)} = ${this._v(m)}`, l2 = first ? `${this._v(m)} × ${this._par(a)} = ${this._v(y)}` : `${this._v(m)}${this._add(B)} = ${this._v(y)}`;
      return this._sgn(`La fonction ${F} associe à un nombre le résultat de ce programme.<br>• Choisir un nombre<br>• ${first ? add : mul}<br>• ${first ? mul : add}<br>Combien vaut ${F}(${X}) ?`, y, w, `On part de ${X}. Première étape : ${l1}. Deuxième étape : ${l2}.`, `Pars de ${X} et suis les étapes dans l’ordre.`);
    }
  },
  // Une seule égalité est vraie
  d6() {
    for (;;) {
      const o = this._exp(['lin', 'sq', 'par']), F = o.F, xs = LitKit._mix([-5, -4, -3, -2, 2, 3, 4, 5].filter(v => v !== o.x)).slice(0, 3), wr = xs.map(x => LitKit._mix(o.w(x)).find(v => v !== o.f(x) && Math.abs(v) < 130));
      if (wr.some(v => v === undefined)) continue;
      return LitKit._q(`La fonction ${F} est définie par ${F}(x) = ${o.s}. Quelle égalité est vraie ?`, this._eq(F, o.x, o.y), xs.map((x, i) => this._eq(F, x, wr[i])), `${F}(${o.X}) = ${o.c(o.x)} = ${this._v(o.y)}. Les trois autres égalités sont fausses : par exemple, ${F}(${this._v(xs[0])}) = ${this._v(o.f(xs[0]))}.`);
    }
  },

  // ---------- fn7 : lire un tableau de valeurs ----------
  // Cinq colonnes ; `twin` = image commune de deux nombres ; `both` = nombre présent dans les deux lignes, avec deux lectures différentes
  _tab7() {
    for (;;) {
      const xs = LitKit._mix(Array.from({ length: 16 }, (_, i) => i - 6)).slice(0, 5).sort((a, b) => a - b), i = this._int(0, 3), j = this._int(i + 1, 4), k = this._p([0, 1, 2, 3, 4].filter(n => n !== i && n !== j)), both = xs[k];
      const free = LitKit._mix(Array.from({ length: 22 }, (_, n) => n - 9).filter(v => !xs.includes(v))), ys = xs.map((_, n) => free[n]); ys[j] = ys[i];
      const m = this._p([0, 1, 2, 3, 4].filter(n => ![i, j, k].includes(n))); ys[m] = both;   // « both » : au départ en colonne k, à l'arrivée en colonne m
      if (ys[k] === xs[m]) continue;
      return { F: this._name(), xs, ys, i, j, k, m, both, twin: ys[i] };
    }
  },
  _t7(o) { return this.table('x', o.xs, `${o.F}(x)`, o.ys); },
  a7() {
    const o = this._tab7(), v = this._v(o.both), im = Math.random() < 0.6, T = `Voici un tableau de valeurs de la fonction ${o.F}.${this._t7(o)}`;
    if (im) return this._sgn(`${T}Quelle est l’image de ${v} par ${o.F} ?`, o.ys[o.k], [o.xs[o.m], ...o.ys.filter(y => y !== o.ys[o.k])], `On cherche ${v} dans la première ligne, puis on lit en dessous : ${this._eq(o.F, o.both, o.ys[o.k])}.`, 'Pour une image, pars de la première ligne.');
    return this._sgn(`${T}Quel est, dans ce tableau, l’antécédent de ${v} par ${o.F} ?`, o.xs[o.m], [o.ys[o.k], ...o.xs.filter(x => x !== o.xs[o.m])], `On cherche ${v} dans la ligne de ${o.F}(x), puis on lit au-dessus : ${this._eq(o.F, o.xs[o.m], o.both)}.`, 'Pour un antécédent, pars de la deuxième ligne.');
  },
  _and(l) { const s = [...l].sort((a, b) => a - b).map(v => this._v(v)); return s.length < 2 ? `${s[0]} seulement` : `${s.slice(0, -1).join(' ; ')} et ${s[s.length - 1]}`; },
  _two7(o) { const a = o.xs[o.i], b = o.xs[o.j], z = LitKit._mix(o.xs.filter(x => x !== a && x !== b)); return [this._and([a, b]), [this._and([a]), this._and([b]), this._and([this._p([a, b]), z[0]])]]; },
  b7() {
    const o = this._tab7(), T = `On lit ce tableau de valeurs de la fonction ${o.F}.${this._t7(o)}`, v = this._v(o.both), t = this._v(o.twin), [ok, bad] = this._two7(o);
    return { ...LitKit._q(`${T}Quels sont, dans ce tableau, les antécédents de ${t} ?`, ok, bad, `${t} apparaît deux fois dans la deuxième ligne.`), long: T, subs: [
      this._step(`Pour lire l’image de ${v}, dans quelle ligne cherches-tu ${v} ?`, 'La ligne de x', [`La ligne de ${o.F}(x)`], 'La première ligne donne les nombres de départ.'),
      this._stepSgn(`Quelle est l’image de ${v} ?`, o.ys[o.k], [o.xs[o.m], ...o.ys], this._eq(o.F, o.both, o.ys[o.k]), `Cherche ${v} dans la première ligne.`),
      this._step(`Quels sont, dans ce tableau, les antécédents de ${t} ?`, ok, bad, `${t} apparaît deux fois dans la deuxième ligne. On lit les nombres au-dessus.`)] };
  },
  c7() {
    const o = this._tab7(), t = this._v(o.twin), [ok, bad] = this._two7(o);
    return LitKit._q(`Voici un tableau de valeurs de la fonction ${o.F}.${this._t7(o)}Quels sont, dans ce tableau, les antécédents de ${t} par ${o.F} ?`, ok, bad, `${t} apparaît deux fois dans la ligne de ${o.F}(x). Au-dessus, on lit ${ok}.`);
  },
  d7() {
    const o = this._tab7(), v = this._v(o.both), x = this._v(o.xs[o.m]), y = this._v(o.ys[o.k]), im = Math.random() < 0.5, I = (a, b) => `L’image de ${a} est ${b}`, A = (a, b) => `Un antécédent de ${a} est ${b}`;
    return LitKit._q(`Voici un tableau de valeurs de la fonction ${o.F}.${this._t7(o)}Quelle phrase est vraie ?`, im ? I(v, y) : A(v, x), [I(v, x), A(v, y), im ? I(y, v) : A(x, v)], im ? `${v} est dans la première ligne. En dessous, on lit son image : ${y}.` : `${v} est dans la deuxième ligne. Au-dessus, on lit un antécédent : ${x}.`);
  },

  // ---------- fn8 : lire une courbe ----------
  // Courbe d'une fonction dans un repère complet, carreaux d'une unité
  curve3(P, o = {}) { return this.graph({ xl: 'x', yl: 'y', xs: 1, ys: 1, mx: 0, my: 0, xmin: Math.min(-1, P[0][0]) - 1, xmax: P[P.length - 1][0] + 1, ymin: Math.min(-1, ...P.map(p => p[1])) - 1, ymax: Math.max(...P.map(p => p[1])) + 1, curves: [P], ...o }); },
  // Abscisses où la courbe est à la hauteur v ; null si une lecture tombe entre deux carreaux
  _hits(P, v) { for (let i = 1; i < P.length; i++) if ((P[i - 1][1] - v) * (P[i][1] - v) < 0) return null; return P.filter(p => p[1] === v).map(p => p[0]); },
  _count(P, v) { let n = P.filter(p => p[1] === v).length; for (let i = 1; i < P.length; i++) if ((P[i - 1][1] - v) * (P[i][1] - v) < 0) n++; return n; },
  _crv(ok) {
    for (;;) {
      const xs = [this._p([-4, -3])]; while (xs[xs.length - 1] < 4) xs.push(xs[xs.length - 1] + this._p([1, 2, 2])); if (xs.length < 5) continue;
      const ys = [this._int(-3, 4)]; for (let i = 1; i < xs.length; i++) { const w = xs[i] - xs[i - 1]; let d; do d = this._int(-2 * w, 2 * w); while (!d); ys.push(ys[i - 1] + d); }
      const P = xs.map((x, i) => [x, ys[i]]), top = Math.max(...ys), low = Math.min(...ys), turns = ys.slice(1, -1).filter((y, i) => (y - ys[i]) * (ys[i + 2] - y) < 0).length;
      if (top > 5 || low < -3 || low > 0 || top - low < 4 || !turns || turns > 2 || xs.slice(2, -1).some((x, i) => x - xs[i + 1] < 2 && (ys[i + 1] - ys[i]) * (ys[i + 2] - ys[i + 1]) < 0 && (ys[i + 2] - ys[i + 1]) * (ys[i + 3] - ys[i + 2]) < 0) || ys.slice(1, -1).some((y, i) => (y - ys[i]) * (ys[i + 2] - y) < 0 && Math.abs(y - ys[i]) + Math.abs(y - ys[i + 2]) < 3)) continue;
      const lv = []; for (let v = low + 1; v < top; v++) { const h = this._hits(P, v); if (h && h.length) lv.push([v, h]); }   // hauteurs lues sans doute possible
      const o = { P, F: this._name(), lv, top, low, two: lv.filter(l => l[1].length > 1), one: lv.filter(l => l[1].length === 1) }; if (ok(o)) return o;
    }
  },
  // La courbe passe-t-elle nettement à côté du point (x ; y) ? Sinon, une réponse fausse pourrait se lire sur le dessin
  _off(P, x, y) { const l = this.smooth(P); for (let i = 1; i < l.length; i++) if (x >= l[i - 1][0] && x <= l[i][0]) return Math.abs(l[i - 1][1] + (x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]) * (l[i][1] - l[i - 1][1]) - y) > 0.5; return true; },
  // Point à lire : deux coordonnées différentes, l'autre lecture (en échangeant les axes) donne un autre nombre
  _pt(o) { return this._p(o.P.filter(p => p[0] && Math.abs(p[0]) !== Math.abs(p[1]) && this._off(o.P, p[1], p[0]))); },
  a8() {
    const o = this._crv(o => this._pt(o)), [x, y] = this._pt(o), X = this._v(x), Y = this._v(y);
    return { ...this._sgn(`Voici la courbe de la fonction ${o.F}. Quelle est l’image de ${X} par ${o.F} ?`, y, [-y, x, ...LitKit._mix(o.P.map(p => p[1]))], `On part de ${X} sur l’axe des abscisses, on rejoint la courbe, puis on lit ${Y} sur l’axe des ordonnées.`, 'Pars de l’axe des abscisses.'), figure: this.curve3(o.P) };
  },
  _ants(o, [v, h]) { const no = LitKit._mix(o.P.map(p => p[0]).filter(x => !h.includes(x))), at = o.P.find(p => p[0] === v), w = [this._and([this._p(h)])]; if (at && !h.includes(at[1])) w.push(this._and([at[1]])); w.push(this._and([h[0], no[0]]), this._and([no[0], no[1]]), this._and([no[0]])); return [this._and(h), w]; },
  b8() {
    const o = this._crv(o => this._pt(o) && o.two.length), [x, y] = this._pt(o), X = this._v(x), lv = this._p(o.two), V = this._v(lv[0]), [ok, bad] = this._ants(o, lv), say = `On lit la courbe de la fonction ${o.F}.`, e = `On part de ${V} sur l’axe des ordonnées. La ligne horizontale rencontre la courbe pour x égal à ${ok}.`;
    return { ...LitKit._q(`${say} Quels sont les antécédents de ${V} ?`, ok, bad, e), long: say, figure: this.curve3(o.P), subs: [
      this._step(`Pour lire l’image de ${X}, sur quel axe repères-tu ${X} ?`, 'Abscisses', ['Ordonnées'], 'L’axe des abscisses porte les nombres de départ.'),
      this._stepSgn(`Quelle est l’image de ${X} ?`, y, [-y, x, ...o.P.map(p => p[1])], this._eq(o.F, x, y), 'Rejoins la courbe, puis lis sur l’axe des ordonnées.'),
      this._step(`Quels sont les antécédents de ${V} ?`, ok, bad, e)] };
  },
  c8() {
    const o = this._crv(o => o.two.length), lv = this._p(o.two), V = this._v(lv[0]), [ok, bad] = this._ants(o, lv);
    return { ...LitKit._q(`Voici la courbe de la fonction ${o.F}. Quels sont les antécédents de ${V} par ${o.F} ?`, ok, bad, `On part de ${V} sur l’axe des ordonnées. La ligne horizontale rencontre la courbe pour x égal à ${ok}.`), figure: this.curve3(o.P) };
  },
  d8() {
    const want = this._int(0, 3), o = this._crv(o => { for (let v = o.low - 1; v <= o.top + 1; v++) if (this._count(o.P, v) === want && (want === 0 || !o.P.slice(1, -1).some((p, i) => p[1] === v && (p[1] - o.P[i][1]) * (o.P[i + 2][1] - p[1]) < 0)) && ![o.P[0][1], o.P[o.P.length - 1][1]].includes(v)) { o.v = v; return true; } return false; });
    const W = ['Aucun', 'Un seul', 'Deux', 'Trois'], V = this._v(o.v);
    return { ...LitKit._q(`Voici la courbe de la fonction ${o.F}. Combien d’antécédents de ${V} lit-on sur ce graphique ?`, W[want], W.filter((_, i) => i !== want), want ? `La ligne horizontale à la hauteur ${V} rencontre la courbe ${['', 'une seule fois', 'deux fois', 'trois fois'][want]}.` : `La ligne horizontale à la hauteur ${V} ne rencontre pas la courbe.`), figure: this.curve3(o.P, { ymin: Math.min(o.low, o.v, -1) - 1, ymax: Math.max(o.top, o.v) + 1 }) };
  },
  // Un point de la courbe donne une égalité
  e8() {
    const ok = (o, p) => p && p[1] && this._off(o.P, -p[0], p[1]); let p; const o = this._crv(o => ok(o, p = this._pt(o))), F = o.F, [x, y] = p, n = this._p(['A', 'B', 'M', 'K']);
    return { ...LitKit._q(`Le point ${n} est sur la courbe de la fonction ${F}. Quelle égalité lit-on ?`, this._eq(F, x, y), [this._eq(F, y, x), this._eq(F, -x, y), this._eq(F, x, -y)], `L’abscisse de ${n} est ${this._v(x)}. Son ordonnée est ${this._v(y)}, l’image de ${this._v(x)}.`), figure: this.curve3(o.P, { pts: [[x, y, n]] }) };
  },

  // ---------- fn9 : calculer un antécédent ----------
  _aff() { for (;;) { const a = this._p([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8, 9]), b = this._p([-15, -11, -8, -6, -5, -2, 1, 3, 4, 7, 9, 13]), x = this._p([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), y = a * x + b; if (Math.abs(y) < 60 && y !== x && y !== b && y) return { F: this._name(), a, b, x, y, s: `${this._v(a)}x${this._add(b)}`, Y: this._v(y), X: this._v(x) }; } },
  _wrX(o) { return [-o.x, o.a * o.y + o.b, (o.y + o.b) / o.a, o.y - o.b, o.y - o.b - o.a].filter(Number.isInteger); },
  _by(b) { return b < 0 ? `On ajoute ${-b}` : `On soustrait ${b}`; },
  a9() {
    const o = this._aff();
    return this._sgn(`La fonction ${o.F} est définie par ${o.F}(x) = ${o.s}. Quel est l’antécédent de ${o.Y} par ${o.F} ?`, o.x, this._wrX(o), `On résout ${o.s} = ${o.Y}. ${this._by(o.b)} aux deux membres : ${this._v(o.a)}x = ${this._v(o.y - o.b)}. On divise par ${this._v(o.a)} : x = ${o.X}.`, `Résous l’équation ${o.s} = ${o.Y}.`);
  },
  b9() {
    let o; do o = this._aff(); while (Math.abs(o.b) === Math.abs(o.y)); const m = o.y - o.b, A = this._v(o.a), say = `On cherche l’antécédent de ${o.Y} par la fonction ${o.F} : ${o.F}(x) = ${o.s}.`;
    return { ...this._sgn(`${say} Quel est cet antécédent ?`, o.x, this._wrX(o), `On résout ${o.s} = ${o.Y}. On trouve x = ${o.X}.`, ''), write: undefined, long: say, subs: [
      this._step('Quelle équation faut-il résoudre ?', `${o.s} = ${o.Y}`, [`${o.s} = 0`, `${A}x = ${o.Y}`, `${A}x${this._add(-o.b)} = ${o.Y}`], `On cherche x tel que ${o.F}(x) = ${o.Y}.`),
      this._stepSgn(`${this._by(o.b)} aux deux membres. On obtient ${A}x = … Quel nombre manque ?`, m, [o.y + o.b, -m], `${o.Y}${this._add(-o.b)} = ${this._v(m)}`, 'Fais la même opération des deux côtés.'),
      this._stepSgn(`Quel est l’antécédent de ${o.Y} ?`, o.x, [-o.x, m - o.a, m], `${this._v(m)} ÷ ${this._par(o.a)} = ${o.X}`, `Divise par ${A}.`)] };
  },
  // Antécédents de 0 : équation produit nul
  c9() {
    const F = this._name(), u = this._int(1, 9), v = this._p([-1, 1]) * this._int(1, 9), k = this._int(0, 2), zero = k === 0, a = zero ? 0 : this._p([-1, 1]) * u; if (a === v || a === -v) return this.c9();
    const fac = z => `(x${this._add(-z)})`, s = `${zero ? 'x' : fac(a)}${fac(v)}`;
    return LitKit._q(`La fonction ${F} est définie par ${F}(x) = ${s}. Quels sont les antécédents de 0 par ${F} ?`, this._and([a, v]), zero ? [this._and([0, -v]), this._and([v]), this._and([-v])] : [this._and([-a, -v]), this._and([-a, v]), this._and([a, -v])], `On résout ${s} = 0. Un produit est nul si l’un au moins de ses facteurs est nul : ${zero ? 'x = 0' : `x${this._add(-a)} = 0`} ou x${this._add(-v)} = 0. Les solutions sont ${this._and([a, v])}.`);
  },
  // Tester des nombres
  d9() {
    for (;;) {
      const F = this._name(), b = this._p([-5, -4, -3, -2, 2, 3, 4, 5]), c = this._p([0, 0, 1, 3, -2, -4]), f = x => x * x + b * x + c, x = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), y = f(x), s = `x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x${c ? this._add(c) : ''}`;
      const w = LitKit._mix([-x, y, x + 1, x - 1, x + 2, -x + 1]).filter((z, i, l) => f(z) !== y && z !== x && l.indexOf(z) === i).slice(0, 3); if (w.length < 3 || Math.abs(y) > 40 || !y) continue;
      return LitKit._q(`La fonction ${F} est définie par ${F}(x) = ${s}. Lequel de ces nombres est un antécédent de ${this._v(y)} ?`, this._v(x), w.map(z => this._v(z)), `On teste : ${F}(${this._v(x)}) = ${this._par(x)}² ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${this._par(x)}${c ? this._add(c) : ''} = ${this._v(y)}. Les autres nombres ont une image différente.`);
    }
  },
  // Dans une situation
  e9() {
    const o = this._sit(), { s, a, b, L } = o, n = this._p(s.n), v = o.at(n), up = s.down ? b - v : v - b;
    return this._num(`${s.t(a, b)} On note x ${s.X}, et ${L}(x) ${s.V[1]} : ${L}(x) = ${o.f}. Pour quelle valeur de x a-t-on ${L}(x) = ${v} ?`, n, [up, n + 1, n + 2, n - 1, n + 5], `On résout ${o.f} = ${v}. On soustrait ${b} aux deux membres : ${s.down ? '−' : ''}${a}x = ${s.down ? '−' : ''}${up}. On divise par ${s.down ? '−' : ''}${a} : x = ${n}.`, `Résous l’équation ${o.f} = ${v}.`);
  }
});
for (const kind of ['a5', 'b5', 'c5', 'd5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8', 'd8', 'e8', 'a9', 'b9', 'c9', 'd9', 'e9']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'fonction', make() { return FoncKit.question(kind); } });
