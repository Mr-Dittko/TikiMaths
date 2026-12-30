/* ===== 2 · DATA QUESTIONS « FONCTIONS » : 3e, fn13 à fn18 (modéliser, comparer deux fonctions, tableur, fonction carré facultative, brevet). Aucun DOM. Notes : docs/contenu/fonctions_lot4.md =====
   Complète FoncKit (2-fonc.js, 2-fonc3.js, 2-fonc3b.js). Mêmes familles : `a…` question directe, `b…` en étapes, `c…`, `d…`, `e…` pour les séries. */
Object.assign(FoncKit, {
  // ---------- dessins ----------
  // Rectangle avec une cote par côté : lab = [dessous, à gauche], txt = description
  rect(lab, txt, w = 11, h = 5) { return { m: 'draw', cut: { w, h, n: 0, lab, txt } }; },
  // Noms des lignes brisées, écrits à côté du tracé, loin des autres tracés et des axes ; ux, uy = pixels par unité
  _names(polys, names, w, ux, uy, more = []) {
    const out = [], far = (X, Y, l) => { let m = 1e9; for (let i = 1; i < l.length; i++) { const [ax, ay, bx, by] = [l[i - 1][0] * ux, l[i - 1][1] * uy, l[i][0] * ux, l[i][1] * uy], L2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1, t = Math.max(0, Math.min(1, ((X * ux - ax) * (bx - ax) + (Y * uy - ay) * (by - ay)) / L2)); m = Math.min(m, Math.hypot(X * ux - ax - t * (bx - ax), Y * uy - ay - t * (by - ay))); } return m; };
    polys.forEach((l, i) => {
      let best = null;
      for (let k = 0; k <= 40; k++) for (const s of [-1, 1]) {
        const z = k / 40 * (l.length - 1), j = Math.min(l.length - 2, Math.floor(z)), p = l[j], q = l[j + 1], t = z - j, dx = (q[0] - p[0]) * ux, dy = (q[1] - p[1]) * uy, N = Math.hypot(dx, dy) || 1;
        const X = p[0] + t * (q[0] - p[0]) - s * 14 * dy / N / ux, Y = p[1] + t * (q[1] - p[1]) + s * 14 * dx / N / uy;
        if ((X - w.xmin) * ux < 14 || (w.xmax - X) * ux < 14 || (Y - w.ymin) * uy < 10 || (w.ymax - Y) * uy < 10) continue;
        const d = Math.min(...more.map(o => far(X, Y, o) + 4), ...polys.map((o, n) => (n === i ? far(X, Y, o) + 6 : far(X, Y, o))), Math.abs(X) * ux - (X < 0 ? 14 : 0), Y > 0 ? Y * uy : -Y * uy - 12, ...out.map(o => Math.hypot((o[0] - X) * ux, (o[1] - Y) * uy) - 8), 30);
        if (!best || d > best[3]) best = [X, Y, names[i], d];
      }
      if (best) out.push(best);
    });
    return out;
  },
  // Droites ax + b dans un graphique qui part de 0 : l = [[a, b, nom]]
  duo(l, o) {
    const w = { xmin: 0, ymin: 0, ...o }, lines = l.map(([a, b]) => { const e = a ? Math.min(w.xmax, (w.ymax - b) / a) : w.xmax; return [[0, b], [e, a * e + b]]; }), P = p => `(${this._v(p[0])} ; ${this._v(p[1])})`;
    const g = this.graph({ my: o.ys / 2, mx: o.xs / 2, lines, ln: this._names(lines, l.map(z => z[2]), w, 256 / w.xmax, 128 / w.ymax, o.guide ? [[[0, o.guide[1]], o.guide], [o.guide, [o.guide[0], 0]]] : []), ...o });
    g.graph.txt = l.map((z, i) => ` La droite ${z[2]} part de ${P(lines[i][0])}, et passe par ${P([o.at || o.xs, z[0] * (o.at || o.xs) + z[1]])}.`).join(''); return g;
  },
  // Courbe d'une fonction du second degré et, si besoin, une droite, dans un repère complet
  quad(f, line, o = {}) {
    const w = { xmin: -5, xmax: 5, ymin: -5, ymax: 6, ...o }, P = []; for (let x = w.xmin; x <= w.xmax + 1e-9; x += 0.05) { const X = Math.round(x * 100) / 100, y = f(X); if (y <= w.ymax && y >= w.ymin) P.push([X, Math.round(y * 1e4) / 1e4]); }
    const lines = [P]; if (line) { const [a, b] = line, xs = [(w.ymin - b) / a, (w.ymax - b) / a].sort((p, q) => p - q), s = Math.max(w.xmin, xs[0]), e = Math.min(w.xmax, xs[1]); lines.push([[s, a * s + b], [e, a * e + b]]); }
    const n = o.names4 || ['', ''], ux = 284 / (w.xmax - w.xmin), uy = Math.min(22, 194 / (w.ymax - w.ymin)), at = P.filter(p => Number.isInteger(p[0]) && Number.isInteger(p[1])).map(p => `(${this._v(p[0])} ; ${this._v(p[1])})`);
    const g = this.graph({ xl: 'x', yl: 'y', xs: 1, ys: 1, mx: 0, my: 0, lines, ...(line ? { ln: this._names(lines, n, w, ux, uy) } : {}), ...w });
    g.graph.txt = ` La courbe ${n[0]} passe par ${at.join(', ')}.${line ? ` La droite ${n[1]} passe par (0 ; ${this._v(line[1])}) et (1 ; ${this._v(line[0] + line[1])}).` : ''}`; return g;
  },
  sq(o) { return this.quad(x => x * x, null, { xmin: -4, xmax: 4, ymin: -1, ymax: 10, ...o }); },
  // Tableau de valeurs de deux fonctions
  table3(xs, rows) { const row = (n, l) => `<tr><th scope="row">${n}</th>${l.map(v => `<td>${typeof v === 'number' ? this._v(v) : v}</td>`).join('')}</tr>`; return `<table class="thtab valtab">${row('x', xs)}${rows.map(r => row(...r)).join('')}</table>`; },
  // Feuille de tableur : lignes de cellules ; hit = cellule encadrée
  sheet(rows, hit) { return `<table class="thtab valtab sheet"><tr><th></th>${rows[0].map((_, i) => `<th scope="col">${'ABCDEFG'[i]}</th>`).join('')}</tr>${rows.map((r, j) => `<tr><th scope="row">${j + 1}</th>${r.map((v, i) => `<td${'ABCDEFG'[i] + (j + 1) === hit ? ' class="hit"' : ''}>${typeof v === 'number' ? this._v(v) : v}</td>`).join('')}</tr>`).join('')}</table>`; },

  // ---------- fn13 : trouver la fonction d'une situation ----------
  _rect() { return this._p([7, 8, 9, 11, 13, 14, 16, 17, 18, 19, 21, 23]); },   // demi-périmètre (12, 15, 20 et 25 : exemples du cours)
  a13() {
    const k = this._int(0, 3), pre = (L, s) => `${L}(x) = ${s}`; let t, L = 'A', f, bad, e;
    if (k === 0) { const s = this._rect(); t = `Un rectangle a un périmètre de ${2 * s} cm. Un de ses côtés mesure x cm. On note A(x) son aire, en centimètres carrés.`; f = `x(${s} − x)`; bad = [`x(${2 * s} − x)`, `x(${s} + x)`, `2(${s} − x)`]; e = `La longueur et la largeur ajoutées donnent ${2 * s} ÷ 2 = ${s}. L’autre côté mesure donc ${s} − x.`; }
    else if (k === 1) { const l = 2 * this._int(7, 24); t = `Un potager rectangulaire est posé contre un mur. On utilise ${l} m de grillage pour les trois autres côtés. Les deux côtés perpendiculaires au mur mesurent x m chacun. On note A(x) l’aire du potager, en mètres carrés.`; f = `x(${l} − 2x)`; bad = [`x(${l} − x)`, `x(${l / 2} − x)`, `2x(${l} − x)`]; e = `On utilise 2x mètres pour les deux côtés de longueur x. Le côté parallèle au mur mesure ${l} − 2x.`; }
    else if (k === 2) { const v = this._p([40, 50, 60, 70, 80, 90]), d = v * this._int(3, 6); L = 'D'; t = `Une ville est à ${d} km. On roule vers elle à ${v} km/h. On note D(x) la distance qui reste à parcourir au bout de x heures, en kilomètres.`; f = `${d} − ${v}x`; bad = [`${v}x − ${d}`, `${d} + ${v}x`, `${d - v}x`]; e = `En x heures, on parcourt ${v}x kilomètres. On les retire de ${d}.`; }
    else { const a = this._int(2, 6), b = a + this._int(1, 5); t = `On part d’un carré de côté x cm. On ajoute ${a} cm à un côté et ${b} cm à l’autre pour obtenir un rectangle. On note A(x) l’aire du rectangle, en centimètres carrés.`; f = `(x + ${a})(x + ${b})`; bad = [`x² + ${a * b}`, `2x + ${a + b}`, `x² + ${a + b}`]; e = `Les côtés du rectangle mesurent x + ${a} et x + ${b}. On multiplie ces deux longueurs.`; }
    return LitKit._q(`${t} Quelle expression donne ${L}(x) ?`, f, bad, `${e} ${pre(L, f)}.`);
  },
  b13() {
    const s = this._rect(), P = 2 * s, say = `Un rectangle a un périmètre de ${P} cm. Un de ses côtés mesure x cm.`, ok = `x(${s} − x)`, e = `On multiplie les deux côtés : x et ${s} − x.`, bad = [`x(${P} − x)`, `x + ${s} − x`, `2(${s} − x)`];
    return { ...LitKit._q(`${say} Quelle expression donne son aire A(x) ?`, ok, bad, e), long: say, figure: this.rect(['?', 'x'], `Rectangle : un côté mesure x, l’autre est inconnu.`), subs: [
      this._stepNum('On ajoute la longueur et la largeur. Combien trouve-t-on ?', s, [P, 2 * P, s * 2 + 2, s + 1], `C’est la moitié du périmètre : ${P} ÷ 2 = ${s}.`, 'Le périmètre compte deux longueurs et deux largeurs.', 'cm'),
      this._step('Quelle est la longueur de l’autre côté, en cm ?', `${s} − x`, [`${P} − x`, `x − ${s}`, `${s} + x`], `Les deux côtés ajoutés donnent ${s}.`),
      this._step('Quelle est l’aire A(x), en cm² ?', ok, bad, e)] };
  },
  c13() {
    const to = n => `De 0 à ${n}`;
    if (Math.random() < 0.5) { const s = this._rect(); return LitKit._q(`Un rectangle a un périmètre de ${2 * s} cm. Un de ses côtés mesure x cm et l’autre ${s} − x cm. Quelles valeurs x peut-il prendre ?`, to(s), [to(2 * s), `De ${s} à ${2 * s}`, 'Tous les nombres'], `Les deux longueurs sont positives : x ne peut pas dépasser ${s}, sinon ${s} − x serait négatif.`); }
    const [w, v, L, u] = this._p([['Une cuve contient', 'On retire', 'V', 'L'], ['Un réservoir contient', 'Une pompe enlève', 'V', 'L']]), a = this._p([5, 8, 12, 15, 20, 30]), n = this._int(6, 18), b = a * n; if (n === a) return this.c13();
    return LitKit._q(`${w} ${b} ${u} d’eau. ${v} ${a} ${u} par minute. Au bout de x minutes, il reste ${L}(x) = ${b} − ${a}x litres. Quelles valeurs x peut-il prendre ?`, to(n), [to(b), to(a), 'Tous les nombres'], `Il n’y a plus d’eau quand ${b} − ${a}x = 0, donc pour x = ${b} ÷ ${a} = ${n}.`);
  },
  d13() {
    for (;;) {
      const s = this._rect(), x = this._int(2, s - 2), y = x * (s - x); if (y === x || y === 2 * s || 2 * x === s) continue;
      return LitKit._q(`Un rectangle a un périmètre de ${2 * s} cm. Un de ses côtés mesure x cm. Son aire est A(x) = x(${s} − x), en centimètres carrés. Que signifie l’égalité A(${x}) = ${y} ?`, `Pour un côté de ${x} cm, l’aire est ${y} cm²`, [`Pour un côté de ${y} cm, l’aire est ${x} cm²`, `Pour un côté de ${x} cm, le périmètre est ${y} cm`, `Les côtés mesurent ${x} cm et ${y} cm`], `Le nombre entre parenthèses est la longueur du côté : ${x} cm. Son image est l’aire : ${y} cm².`);
    }
  },

  // ---------- fn14 : comparer deux fonctions ----------
  // Tarif A : a € par unité ; tarif B : c € au départ, puis d € par unité ; prix égaux pour x = n
  TAR: [
    { t: (a, c, d) => `Un parc propose deux tarifs.<br>Tarif A : ${a} € par entrée.<br>Tarif B : une carte à ${c} €, puis ${d} € par entrée.`, X: 'le nombre d’entrées', u: 'entrées' },
    { t: (a, c, d) => `Un magasin loue des vélos.<br>Tarif A : ${a} € par heure.<br>Tarif B : ${c} € au départ, puis ${d} € par heure.`, X: 'le nombre d’heures', u: 'heures' },
    { t: (a, c, d) => `Un imprimeur propose deux tarifs.<br>Tarif A : ${a} € par affiche.<br>Tarif B : ${c} € de frais, puis ${d} € par affiche.`, X: 'le nombre d’affiches', u: 'affiches' },
    { t: (a, c, d) => `Une école de musique propose deux tarifs.<br>Tarif A : ${a} € par cours.<br>Tarif B : ${c} € d’inscription, puis ${d} € par cours.`, X: 'le nombre de cours', u: 'cours' }
  ],
  _tar(ok) { for (;;) { const T = this._p(this.TAR), a = this._int(5, 14), d = this._int(2, a - 2), n = this._int(4, 12), c = (a - d) * n; if (c === a || c === d || d === a - d || c > 60 || (ok && !ok(a, c, d, n))) continue; return { T, a, c, d, n, y: a * n, f: `${a}x`, g: `${d}x + ${c}`, say: T.t(a, c, d) }; } },
  _cross() { for (;;) { const a = this._p([-3, -2, -1, 1, 2, 3]), c = this._p([-3, -2, -1, 1, 2, 3]), b = this._int(-4, 4), x = this._p([-3, -2, -1, 1, 2, 3]), y = a * x + b, d = y - c * x; if (a === c || !b || !d || Math.abs(d) > 4 || Math.abs(y) > 4 || y === x) continue; const l = [[a, b, 'f'], [c, d, 'g']]; const fig = this.plane(l); if (fig.graph.ln.length < 2 || fig.graph.ln.some(z => z[3] < 13)) continue; return { a, b, c, d, x, y, fig }; } },
  a14() {
    if (Math.random() < 0.5) { const o = this._cross(); return { ...this._sgn('Voici les droites des fonctions f et g. Quelle est la solution de l’équation f(x) = g(x) ?', o.x, [o.y, -o.x, o.b, o.d], `Les droites se coupent au point ${this._xy(o.x, o.y)}. La solution est l’abscisse : ${this._v(o.x)}.`, 'Lis l’abscisse du point commun.'), figure: o.fig }; }
    const o = this._tar((a, c, d, n) => n % 2 === 0 && n >= 4 && d <= 0.6 * a), ys = [10, 20, 25, 30, 40].find(v => v * 5 >= o.y * 1.2) || 50, fig = this.duo([[o.a, 0, 'A'], [o.d, o.c, 'B']], { xl: this._S(o.T.u), yl: 'Prix (€)', xs: 2, mx: 1, ys, xmax: o.n > 8 ? 14 : 10, ymax: ys * 5, at: o.n });
    return { ...this._num(`Le graphique montre deux tarifs, A et B. Pour quel nombre ${/^[aeh]/.test(o.T.u) ? 'd’' : 'de '}${o.T.u} les deux prix sont-ils égaux ?`, o.n, [o.y, o.c, o.n + 2, o.n - 2], `Les deux droites se coupent en un point. Son abscisse est ${o.n}.`, 'Lis l’abscisse du point commun.'), figure: fig };
  },
  b14() {
    const o = this._tar(), { a, c, d, n } = o, m = this._p([n - 2, n - 1, n + 2, n + 3]), A = a * m, B = d * m + c, say = o.say;
    return { ...this._num(`${say}<br>On note x ${o.T.X}. Pour quelle valeur de x les deux prix sont-ils égaux ?`, n, [c, n + 1, n + 2, n - 1], `On résout ${o.f} = ${o.g}. On trouve x = ${n}.`, ''), write: undefined, long: `${say}<br>On note x ${o.T.X}.`, subs: [
      this._step('Quelle équation traduit « les deux prix sont égaux » ?', `${o.f} = ${o.g}`, [`${a}x + ${c} = ${d}x`, `${o.f} = ${c}x + ${d}`, `${a}x + ${d}x = ${c}`], `Tarif A : ${o.f}.<br>Tarif B : ${o.g}.`),
      this._stepNum(`On soustrait ${d}x aux deux membres : ${a - d === 1 ? '' : a - d}x = ${c}. Combien vaut x ?`, n, [c - a + d, c, n + 1, n + 2], a - d === 1 ? `x = ${n}` : `${c} ÷ ${a - d} = ${n}`, a - d === 1 ? 'Lis l’équation.' : `Divise par ${a - d}.`),
      this._step(`Quel tarif est le moins cher pour ${m} ${o.T.u} ?`, A < B ? 'Le tarif A' : 'Le tarif B', [A < B ? 'Le tarif B' : 'Le tarif A'], `Tarif A : ${a} × ${m} = ${A} €.<br>Tarif B : ${d} × ${m} + ${c} = ${B} €.`)] };
  },
  c14() {
    for (;;) {
      const s = this._int(-4, 1), xs = [0, 1, 2, 3, 4].map(i => s + i), i = this._int(1, 4), x = xs[i], m = this._int(-3, 4), n = this._int(-6, 9), k = this._p([-3, -2, 2, 3, 4]), q = Math.random() < 0.5, z = this._p([-7, -6, 6, 7, 8]), F = xs.map(t => m * t + n), G = F.map((v, j) => v - k * (xs[j] - x) * (q ? xs[j] - z : 1)); if (Math.max(...[...F, ...G].map(Math.abs)) > 99 || new Set(F).size < 4 || xs.includes(F[i])) continue;
      return this._sgn(`Voici un tableau de valeurs des fonctions f et g.${this.table3(xs, [['f(x)', F], ['g(x)', G]])}Quelle solution de l’équation f(x) = g(x) lit-on dans ce tableau ?`, x, [F[i], ...LitKit._mix(xs.filter(t => t !== x))], `Pour x = ${this._v(x)}, les deux images sont égales : f(${this._v(x)}) = g(${this._v(x)}) = ${this._v(F[i])}.`, 'Cherche une colonne où les deux images sont égales.');
    }
  },
  d14() {
    for (;;) {
      const a = this._p([-5, -4, -3, 3, 4, 5, 6, 7, 8]), c = this._p([-4, -3, -2, 2, 3, 4, 5]), b = this._int(-12, 12), x = this._p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), d = (a - c) * x + b, k = a - c; if (Math.abs(k) < 2 || !b || !d || Math.abs(d) > 30 || b === d) continue;
      return this._sgn(`On donne f(x) = ${this.aff(a, b)} et g(x) = ${this.aff(c, d)}. Quelle est la solution de l’équation f(x) = g(x) ?`, x, [-x, ...[(d + b) / k, (d - b) / (a + c)].filter(Number.isInteger)], `On résout ${this.aff(a, b)} = ${this.aff(c, d)}. On obtient ${this._v(k)}x = ${this._v(d - b)}, donc x = ${this._v(x)}.`, 'Regroupe les termes en x dans un seul membre.');
    }
  },
  e14() {
    const o = this._tar(), m = this._p([o.n - 2, o.n - 1, o.n + 1, o.n + 2, o.n + 4]), A = o.a * m, B = o.d * m + o.c, S = (t, p) => `Le tarif ${t}, à ${p} €`, no = o.d * m, w = A < B ? [S('B', B), S('B', no === A ? no + 1 : no), S('A', A + o.c)] : [S('A', A), S('B', no), S('A', A - o.c > 0 && A - o.c !== A ? A - o.c : A + o.c)];
    return LitKit._q(`${o.say}<br>Quel tarif est le moins cher pour ${m} ${o.T.u} ?`, A < B ? S('A', A) : S('B', B), w, `Tarif A : ${o.a} × ${m} = ${A} €.<br>Tarif B : ${o.d} × ${m} + ${o.c} = ${B} €.`);
  },

  // ---------- fn15 : tableur ----------
  // s : formule de la fonction ; F : formule du tableur (c = adresse) ; f : calcul ; x : formule avec x, refusée par un tableur
  CELL: [
    K => { const a = K._int(2, 9), b = K._p([-9, -7, -5, -4, -2, 1, 3, 4, 6, 8]); return { s: K.aff(a, b), F: c => `=${a}*${c}${b < 0 ? '' : '+'}${b}`, f: x => a * x + b }; },
    K => { const a = K._int(2, 9), b = K._int(10, 40); return { s: `${b} − ${a}x`, F: c => `=${b}-${a}*${c}`, f: x => b - a * x }; },
    K => { const b = K._p([-10, -6, -3, -1, 2, 5, 7]); return { s: `x²${K._add(b)}`, F: c => `=${c}*${c}${b < 0 ? '' : '+'}${b}`, f: x => x * x + b }; },
    K => { const a = K._int(2, 6), b = K._p([-8, -5, -3, 2, 4, 7]); return { s: `${a}(x${K._add(b)})`, F: c => `=${a}*(${c}${b < 0 ? '' : '+'}${b})`, f: x => a * (x + b) }; }
  ],
  // Feuille : x en ligne 1 (on étire vers la droite) ou en colonne A (on étire vers le bas)
  _cells(way) {
    const o = this._p(this.CELL)(this), right = way ? way === 'h' : Math.random() < 0.6, N = this._name(), s = this._p([0, 1, 2, 3, 5, 10]), xs = Array.from({ length: right ? 5 : 3 }, (_, i) => s + i), col = i => 'BCDEF'[i];
    const X = i => (right ? `${col(i)}1` : `A${i + 2}`), Y = i => (right ? `${col(i)}2` : `B${i + 2}`), T = (show = -1) => this.sheet(right ? [['x', ...xs], [`${N}(x)`, ...xs.map((x, i) => (i <= show ? o.f(x) : ''))]] : [['x', `${N}(x)`], ...xs.map((x, i) => [x, i <= show ? o.f(x) : ''])], Y(0));
    return { ...o, right, N, xs, X, Y, T, last: xs.length - 1, dir: right ? 'vers la droite' : 'vers le bas' };
  },
  _badCell(o) { return LitKit._mix([o.F(o.X(0)).slice(1), o.F(this._v(o.xs[0])), o.F(o.Y(0)), o.F(o.right ? 'A1' : 'A1')]).slice(0, 3); },
  a15() {
    const o = this._cells(); return LitKit._q(`On calcule des images avec un tableur : ${o.N}(x) = ${o.s}.${o.T()}Quelle formule saisir en ${o.Y(0)}, avant de l’étirer ${o.dir} ?`, o.F(o.X(0)), this._badCell(o), `La formule commence par le signe égal. Le nombre x est dans la cellule ${o.X(0)} : ${o.F(o.X(0))}.`);
  },
  b15() {
    const o = this._cells('h'), i = this._int(2, 4), j = this._int(1, 3), x = o.xs[i], say = `On utilise un tableur. La ligne 2 donne les images par la fonction ${o.N} : ${o.N}(x) = ${o.s}.${o.T()}`;
    return { ...LitKit._q(`${say}Quelle formule saisir en B2 ?`, o.F('B1'), this._badCell(o), `Le nombre x est dans la cellule B1 : ${o.F('B1')}.`), long: say, subs: [
      this._step(`Dans quelle cellule est écrit le nombre ${x} ?`, o.X(i), [o.Y(i), `A${i + 1}`, `${'BCDEF'[i - 1]}1`], `Colonne ${'BCDEF'[i]}, ligne 1 : c’est la cellule ${o.X(i)}.`),
      this._step('Quelle formule saisir en B2 ?', o.F('B1'), this._badCell(o), `Elle commence par le signe égal et utilise l’adresse B1.`),
      this._step(`On étire la formule vers la droite. Que contient ${o.Y(j)} ?`, o.F(o.X(j)), [o.F('B1'), o.F(`B${j + 1}`), o.F(o.Y(j))], `La lettre de la colonne change : B1 devient ${o.X(j)}.`)] };
  },
  c15() {
    const o = this._cells(), i = this._int(1, o.last), w = o.right ? [o.F(o.X(0)), o.F(`B${i + 1}`), o.F(o.Y(i))] : [o.F(o.X(0)), o.F(`${'ABCDE'[i]}2`), o.F(o.Y(i))];
    return LitKit._q(`On a saisi ${o.F(o.X(0))} dans la cellule ${o.Y(0)} de ce tableur, puis on a étiré la formule ${o.dir}.${o.T(0)}Quelle formule contient la cellule ${o.Y(i)} ?`, o.F(o.X(i)), w, `Quand on étire ${o.dir}, ${o.right ? 'la lettre de la colonne' : 'le numéro de la ligne'} change : ${o.X(0)} devient ${o.X(i)}.`);
  },
  d15() {
    for (;;) {
      const o = this._cells(), i = this._int(1, o.last), v = o.f(o.xs[i]); if (v === o.xs[i]) continue;
      return this._sgn(`On a saisi ${o.F(o.X(0))} dans la cellule ${o.Y(0)} de ce tableur, puis on a étiré la formule ${o.dir}.${o.T(0)}Quel nombre s’affiche en ${o.Y(i)} ?`, v, [o.f(o.xs[0]), o.f(o.xs[i - 1]), o.f(o.xs[i] + 1)], `La cellule ${o.Y(i)} contient ${o.F(o.X(i))}, et ${o.X(i)} contient ${o.xs[i]}. On trouve ${this._v(v)}.`, `Utilise le nombre écrit en ${o.X(i)}.`);
    }
  },

  // ---------- fn16 (facultative) : fonction carré ----------
  _sqs(a) { const r = Math.sqrt(a); return a < 0 ? 'Aucune' : a ? this._and([-r, r]) : '0 seulement'; },
  a16() {
    const a = this._p([1, 4, 9, 1, 4, 9, 0, -1, -2, -3, -4]), r = Math.sqrt(Math.abs(a)), V = this._v(a), w = a > 0 ? [`${r} seulement`, a === 4 ? '2 et 4' : a === 1 ? '0 et 1' : '−9 et 9', 'Aucune'] : a ? [this._and([a, -a]), `${V} seulement`, '0 seulement'] : ['Aucune', '−1 et 1', '0 et 1'];
    return { ...LitKit._q(`Voici la courbe de la fonction carré. Quelles sont les solutions de l’équation x² = ${V} ?`, this._sqs(a), w, a > 0 ? `À la hauteur ${a}, on rencontre la courbe deux fois : pour x = −${r} et pour x = ${r}.` : a ? `La courbe ne descend jamais sous l’axe des abscisses. À la hauteur ${V}, on ne la rencontre pas.` : 'À la hauteur 0, on rencontre la courbe une seule fois, à l’origine.'), figure: this.sq() };
  },
  b16() {
    const a = this._p([1, 4, 9]), r = Math.sqrt(a), say = `On résout x² = ${a} avec la courbe de la fonction carré.`, w = [`${r} seulement`, a === 4 ? '2 et 4' : a === 1 ? '0 et 1' : '−9 et 9', `0 et ${r === 1 ? 2 : r}`], e = `On lit les abscisses des deux points : −${r} et ${r}.`;
    return { ...LitKit._q(`${say} Quelles sont les solutions ?`, this._sqs(a), w, e), long: say, figure: this.sq(), subs: [
      this._step(`Sur quel axe repères-tu ${a} ?`, 'Ordonnées', ['Abscisses'], `x² est l’image de x : on cherche ${a} parmi les images.`),
      this._step(`Combien de points de la courbe sont à la hauteur ${a} ?`, 'Deux', ['Un seul', 'Trois', 'Aucun'], `La ligne horizontale à la hauteur ${a} rencontre la courbe deux fois.`),
      this._step('Quelles sont les solutions ?', this._sqs(a), w, e)] };
  },
  c16() { const a = this._p([2, 3, 5, 6, 7, 8]), n = Math.floor(Math.sqrt(a)), S = k => `Entre ${k} et ${k + 1}`; return { ...LitKit._q(`Voici la courbe de la fonction carré. Où est la solution positive de l’équation x² = ${a} ?`, S(n), [S(0), S(1), S(2), S(3), S(4)].filter(t => t !== S(n)).slice(0, 3), `${n}² = ${n * n} et ${n + 1}² = ${(n + 1) ** 2}. Le nombre ${a} est entre ${n * n} et ${(n + 1) ** 2}.`), figure: this.sq() }; },
  d16() { const x = this._p([-12, -11, -10, -9, -8, -7, -6, -5, 5, 6, 7, 8, 9, 11, 12]); return this._sgn(`On note f la fonction carré : f(x) = x². Combien vaut f(${this._v(x)}) ?`, x * x, [-x * x, 2 * x, -2 * x], `f(${this._v(x)}) = ${this._par(x)}² = ${this._par(x)} × ${this._par(x)} = ${x * x}`, 'Multiplie le nombre par lui-même.'); },
  e16() { const x = this._p([-9, -8, -7, -6, -5, -4, 4, 5, 6, 7, 8, 9]), y = x * x; return LitKit._q(`Le point ${this._xy(x, y)} est sur la courbe de la fonction carré. Quel autre point est aussi sur cette courbe ?`, this._xy(-x, y), [this._xy(x, -y), this._xy(y, x), this._xy(-x, -y)], `Deux nombres opposés ont le même carré : ${this._par(-x)}² = ${y}.`); },

  // ---------- fn17 : brevet, deux fonctions ----------
  _tri(b, c) { return `x²${b ? ` ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x` : ''}${c ? this._add(c) : ''}`; },
  // Une courbe C₁ et une droite C₂ qui se coupent pour x = r et x = s
  _cut2() {
    for (;;) {
      const r = this._int(-4, 2), s = this._int(r + 2, 4), m = this._p([-2, -1, 1, 2]), n = this._int(-3, 4), b = m - r - s, c = n + r * s, f = x => x * x + b * x + c, g = x => m * x + n, yr = g(r), ys = g(s), low = f(-b / 2);
      if (!n || !b || !c || low < -4.5 || [yr, ys].some(y => y > 5 || y < -4) || r === -s && Math.abs(yr) === Math.abs(r) || (yr === r && ys === s) || (yr === s && ys === r)) continue;
      const fig = this.quad(f, [m, n], { names4: ['C₁', 'C₂'] }); if (fig.graph.ln.length < 2 || fig.graph.ln.some(z => z[3] < 14)) continue;
      return { r, s, m, n, b, c, yr, ys, fig };
    }
  },
  a17() {
    const o = this._cut2(), ok = this._and([o.r, o.s]), w = [...new Set([o.yr !== o.ys ? this._and([o.yr, o.ys]) : '', this._and([-o.r, -o.s]), this._and([this._p([o.r, o.s])]), this._and([o.r, o.s + 1]), this._and([o.r - 1, o.s])])].filter(t => t && t !== ok).slice(0, 3);
    return { ...LitKit._q('C₁ est la courbe de la fonction f. C₂ est la droite de la fonction g. Quelles sont les solutions de l’équation f(x) = g(x) ?', ok, w, `C₁ et C₂ se coupent en deux points : ${this._xy(o.r, o.yr)} et ${this._xy(o.s, o.ys)}. On lit leurs abscisses.`), figure: o.fig };
  },
  c17() { const o = this._cut2(), ok = `g(x) = ${this.aff(o.m, o.n)}`; return { ...LitKit._q('C₁ est la courbe d’une fonction f. C₂ est la droite d’une fonction affine g. Quelle est la formule de g ?', ok, [[-o.m, o.n], [o.m, -o.n], [-o.m, -o.n]].map(z => `g(x) = ${this.aff(...z)}`), `La droite C₂ coupe l’axe des ordonnées à la hauteur ${this._v(o.n)}. De plus, ${this._go(o.m)}.`), figure: o.fig }; },
  // f(x) = (x − p)(x + q) et g(x) = (q − p)x + c : f(x) = g(x) revient à x² = k²
  _lola(max = 9) { for (;;) { const p = this._int(1, 6), q = this._int(p + 1, 9), k = this._int(2, max), m = q - p, c = k * k - p * q; if (!c || p === k || c === m || p === 1 && q === 3 || p === 1 && q === 5 || p === 2 && q === 5) continue; return { p, q, k, m, c, f: `(x − ${p})(x + ${q})`, F: x => (x - p) * (x + q), g: this.aff(m, c), G: x => m * x + c }; } },   // (1 ; 3) : brevet et cours ; (1 ; 5), (2 ; 5) : pages du cours
  d17() {
    const o = this._lola(), E = (a, b) => `${this._tri(a, b)} = 0`, w = [E(0, o.k * o.k), E(2 * o.m, -o.p * o.q + o.c || 1), E(0, -2 * o.k * o.k)];
    return LitKit._q(`f(x) = ${o.f}<br>g(x) = ${o.g}<br>Quelle équation a les mêmes solutions que f(x) = g(x) ?`, E(0, -o.k * o.k), w, `On développe : f(x) = ${this._tri(o.m, -o.p * o.q)}. On soustrait ${this.aff(o.m, o.c)} aux deux membres : ${E(0, -o.k * o.k)}.`);
  },
  b17() {
    let o, a, x; do { o = this._lola(4); a = this._int(-7, -2); x = this._p([-4, -3, -2, 5, 6, 7]); } while (!o.F(a) || !o.G(x) || o.G(x) === x || Math.abs(o.F(a)) > 60); const y = o.G(x), xs = [0, 1, 2, 3, 4], say = `f(x) = ${o.f}<br>g(x) = ${o.g}`, A = this._v(a), fa = `(${A} − ${o.p}) × (${A} + ${o.q})`;
    return { ...this._sgn(`${say}<br>Combien vaut f(${A}) ?`, o.F(a), [-o.F(a), a * a - o.p * o.q, o.F(-a)], `f(${A}) = ${fa} = ${this._v(o.F(a))}`, ''), write: undefined, long: say, subs: [
      this._stepSgn(`Combien vaut f(${A}) ?`, o.F(a), [-o.F(a), a * a - o.p * o.q, o.F(-a)], `f(${A}) = ${fa} = ${this._v(a - o.p)} × ${this._par(a + o.q)} = ${this._v(o.F(a))}`, 'Remplace chaque x, puis calcule les parenthèses.'),
      this._stepSgn(`Quel est l’antécédent de ${this._v(y)} par la fonction g ?`, x, [-x, o.G(y), y], `On résout ${o.g} = ${this._v(y)}. On trouve x = ${this._v(x)}.`, `Résous ${o.g} = ${this._v(y)}.`),
      this._stepSgn(`Le tableau vient d’un tableur.${this.table3(xs, [['f(x)', xs.map(o.F)], ['g(x)', xs.map(o.G)]])}Quelle solution de f(x) = g(x) lit-on ?`, o.k, [o.F(o.k), 0, 1, 2, 3, 4], `Pour x = ${o.k}, les deux images sont égales à ${this._v(o.F(o.k))}.`, 'Cherche une colonne où les deux images sont égales.')] };
  },

  // ---------- fn18 : brevet, trois tarifs ----------
  // Classique : a € l'entrée ; Essentiel : c € puis d € l'entrée ; Liberté : L € l'année ; Essentiel = Liberté pour n entrées
  PLACE: ['Une piscine', 'Un musée', 'Une patinoire', 'Un zoo', 'Un théâtre'],
  _three18(ok) { for (;;) { const a = this._int(8, 16), d = this._int(3, 8), c = 5 * this._int(4, 14), n = this._int(15, 35), L = c + d * n; if (a - d < 3 || c / (a - d) > n - 6 || L % 10 || L > 300 || (a === 11 && d === 5) || (ok && !ok(a, c, d, n, L))) continue; return { a, c, d, n, L, say: `${this._p(this.PLACE)} propose trois tarifs.<br>Classique : ${a} € par entrée.<br>Essentiel : ${c} € par an, puis ${d} € par entrée.<br>Liberté : ${L} € par an, entrées illimitées.` }; } },
  a18() {
    for (;;) {
      const o = this._three18(), x = this._int(3, o.n + 10), P = [o.a * x, o.c + o.d * x, o.L], N = ['Classique', 'Essentiel', 'Liberté'], S = (i, p) => `${N[i]} : ${p} €`, best = P.indexOf(Math.min(...P)); if (new Set(P).size < 3 || o.d * x === P[1]) continue;
      return LitKit._q(`${o.say}<br>Quel tarif est le moins cher pour ${x} entrées ?`, S(best, P[best]), [...[0, 1, 2].filter(i => i !== best).map(i => S(i, P[i])), S(1, o.d * x)], `Classique : ${o.a} × ${x} = ${P[0]} €.<br>Essentiel : ${o.c} + ${o.d} × ${x} = ${P[1]} €.<br>Liberté : ${o.L} €.`);
    }
  },
  b18() {
    const o = this._three18(), x = this._int(5, 12), v = o.c + o.d * x, eq = `${o.c} + ${o.d}x = ${o.L}`;
    return { ...this._num(`${o.say}<br>À partir de combien d’entrées le tarif Liberté est-il moins cher que le tarif Essentiel ?`, o.n + 1, [o.n, o.n - 1, o.n + 2, Math.ceil(o.L / o.a)], `On résout ${eq}. On trouve x = ${o.n}.`, ''), write: undefined, long: o.say, subs: [
      this._stepNum(`Combien coûtent ${x} entrées au tarif Essentiel ?`, v, [(o.c + o.d) * x, o.d * x, o.a * x, v + o.d], `${o.c} + ${o.d} × ${x} = ${v}`, 'Calcule d’abord le produit.', '€'),
      this._step('Pour x entrées, quelle équation traduit « les tarifs Essentiel et Liberté sont égaux » ?', eq, [`${o.c}x + ${o.d} = ${o.L}`, `${o.a}x = ${o.L}`, `${o.d}x = ${o.L}`], `Essentiel : ${o.c} + ${o.d}x.<br>Liberté : ${o.L}.`),
      this._stepNum(`La solution est ${o.n}. À partir de combien d’entrées Liberté est-il le moins cher des deux ?`, o.n + 1, [o.n, o.n - 1, o.n + 2, o.n + 10], `Pour ${o.n} entrées, les prix sont égaux. Il faut une entrée de plus : ${o.n + 1}.`, `Pour ${o.n} entrées, les prix sont égaux.`)] };
  },
  c18() {
    for (;;) {
      const o = this._three18(), M = 10 * this._int(8, 20), n = Math.floor((M - o.c) / o.d); if (n < 5 || M >= o.L || new Set([n, n + 1, Math.floor(M / o.d), Math.floor(M / o.a)]).size < 4) continue;
      return this._num(`${o.say}<br>Avec ${M} €, combien d’entrées au maximum peut-on avoir au tarif Essentiel ?`, n, [n + 1, Math.floor(M / o.d), Math.floor(M / o.a)], `Il reste ${M} − ${o.c} = ${M - o.c} € pour les entrées. ${o.d} × ${n} = ${o.d * n}${o.d * n === M - o.c ? '' : `, mais ${o.d} × ${n + 1} = ${o.d * (n + 1)} dépasse ${M - o.c}`}.`, 'Retire d’abord le prix payé pour l’année.');
    }
  },
  d18() {
    const o = this._three18((a, c, d, n, L) => n % 5 === 0 && L % 50 === 0 && c % 10 === 0);
    return { ...this._num(`${this._p(this.PLACE)} propose trois tarifs : Classique (d₁), Essentiel (d₂) et Liberté (d₃). Pour combien d’entrées les tarifs Essentiel et Liberté sont-ils égaux ?`, o.n, [o.L, o.n + 5, o.n - 5, o.n + 10], `Les droites d₂ et d₃ se coupent en un point. Son abscisse est ${o.n}.`, 'Lis l’abscisse du point commun.'), figure: this.duo([[o.a, 0, 'd₁'], [o.d, o.c, 'd₂'], [0, o.L, 'd₃']], { xl: 'Entrées', yl: 'Prix (€)', xs: 10, mx: 5, ys: 100, my: 50, xmax: 45, ymax: 350, at: o.n }) };
  }
});
// fn16 est facultative : ses questions restent dans sa leçon et sa série
for (const kind of ['a13', 'b13', 'c13', 'd13', 'a14', 'b14', 'c14', 'd14', 'e14', 'a15', 'b15', 'c15', 'd15', 'a17', 'b17', 'c17', 'd17', 'a18', 'b18', 'c18', 'd18']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'fonction', make() { return FoncKit.question(kind); } });
