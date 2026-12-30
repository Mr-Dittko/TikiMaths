/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES » : av1 à av4 (6e : convertir des longueurs, périmètres). Aucun DOM. Notes : docs/contenu/aires_volumes_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries. Le chiffre est le numéro de la leçon.
   En 6e, π est remplacé par 3,14 ; pas de lettre inconnue, pas d'équation. */
const AireKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _mix(a) { return LitKit._mix(a); },
  _r(v) { return Math.round(v * 1e6) / 1e6; },
  _v(v) { const [i, d] = String(this._r(v)).split('.'); return i.replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') + (d ? ',' + d : ''); },   // 1 250,5
  // Trois mauvaises réponses de valeurs différentes, prises dans l'ordre ; complétées par des valeurs voisines s'il en manque
  _wrongs(v, list) { const w = []; for (const x of [...list, v * 2, v / 2, v * 1.5, v * 3].map(y => this._r(y))) if (w.length < 3 && x > 0 && ![v, ...w].some(y => Math.abs(x - y) < 1e-9)) w.push(x); return w; },
  _num(prompt, val, wrongs, explain, note, unit = '') {
    const v = this._r(val), u = x => this._v(x) + (unit ? ' ' + unit : ''), q = LitKit._q(prompt, u(v), this._wrongs(v, wrongs).map(u), explain);
    q.write = { mode: 'num', target: String(v).replace('.', ','), show: u(v), pos: true, note, ...(unit ? { unit } : {}) }; return q;
  },
  _stepNum(t, val, wrongs, e, note, unit) { const q = this._num('', val, wrongs, e, note, unit); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },

  // ---------- figures : tout est calculé ici, l'écran ne fait que tracer ----------
  // Contour parcouru dans le sens des aiguilles d'une montre (y vers le bas). segs : ['L', x, y, o] segment, ['A', x, y, o] demi-cercle bombé vers l'extérieur.
  // o.t : longueur écrite à l'extérieur, o.k : nombre de traits de codage. opt : inner [[x1, y1, x2, y2, texte]] traits intérieurs en pointillés, names lettres des sommets, sq : angles droits codés, grid : carreaux
  shape(alt, start, segs, opt = {}) {
    const bw = opt.bw || 200, bh = opt.bh || 96, P = [start, ...segs.map(s => [s[1], s[2]])], ext = [...P];
    const nrm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dy / l, -dx / l, l]; };   // normale tournée vers l'extérieur
    segs.forEach((s, i) => { if (s[0] === 'A') { const [x, y, l] = nrm(P[i], P[i + 1]); ext.push([(P[i][0] + P[i + 1][0]) / 2 + x * l / 2, (P[i][1] + P[i + 1][1]) / 2 + y * l / 2]); } });
    const xs = ext.map(p => p[0]), ys = ext.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0, k = Math.min(bw / w, bh / h), W = 300, top = opt.top || (opt.flat ? 8 : 26), low = h * k + top;
    const f = v => Math.round(v * 10) / 10, X = x => f((x - x0) * k + (W - w * k) / 2), Y = y => f((y - y0) * k + top), els = [];
    if (opt.grid) for (const [gx, gy, gw = 1] of opt.grid) els.push({ c: 'gc', d: `M${X(gx)} ${Y(gy)}H${X(gx + gw)}V${Y(gy + 1)}H${X(gx)}z` });
    els.push({ c: 'gs' + (opt.grid ? ' gn' : ''), d: `M${X(start[0])} ${Y(start[1])}` + segs.map((s, i) => (s[0] === 'A' ? `A${f(nrm(P[i], P[i + 1])[2] * k / 2)} ${f(nrm(P[i], P[i + 1])[2] * k / 2)} 0 0 1 ${X(s[1])} ${Y(s[2])}` : `L${X(s[1])} ${Y(s[2])}`)).join('') + 'z' });
    const put = (t, x, y, nx, ny) => els.push({ t, x: f(x + nx * 10), y: f(y + ny * 10 + (ny > 0.5 ? 10 : ny < -0.5 ? 0 : 5)), a: nx > 0.35 ? 'start' : nx < -0.35 ? 'end' : 'middle' });
    const ticks = (a, b, n) => { const [nx, ny] = nrm(a, b), mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 5, cx = mx - ny * d, cy = my + nx * d; els.push({ c: 'gk', d: `M${f(cx - nx * 6)} ${f(cy - ny * 6)}L${f(cx + nx * 6)} ${f(cy + ny * 6)}` }); } };
    segs.forEach((s, i) => { const o = s[3] || {}, a = P[i], b = P[i + 1], [nx, ny, l] = nrm(a, b), r = s[0] === 'A' ? l / 2 * k : 0; if (o.t) put(o.t, (X(a[0]) + X(b[0])) / 2 + nx * r, (Y(a[1]) + Y(b[1])) / 2 + ny * r, nx, ny); if (o.k) ticks(a, b, o.k); });
    for (const [x1, y1, x2, y2, t, n] of opt.inner || []) { els.push({ c: 'gd', d: `M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}` }); if (n) ticks([x1, y1], [x2, y2], n); if (t) { const flat = y1 === y2; els.push({ t, x: (X(x1) + X(x2)) / 2 + (flat ? 0 : n ? 12 : 8), y: (Y(y1) + Y(y2)) / 2 + (flat ? -7 : 5), a: flat ? 'middle' : 'start' }); } }
    if (opt.sq) for (let i = 0; i < segs.length; i++) { const p = P[i], u = [P[(i + segs.length - 1) % segs.length], P[i + 1]].map(q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l * 9, (q[1] - p[1]) / l * 9]; }), x = X(p[0]), y = Y(p[1]); els.push({ c: 'gk thin', d: `M${f(x + u[0][0])} ${f(y + u[0][1])}l${f(u[1][0])} ${f(u[1][1])}L${f(x + u[1][0])} ${f(y + u[1][1])}` }); }
    // Lettres des sommets : à l'extérieur, sauf dans un creux
    (opt.names ? [...opt.names] : []).forEach((t, i) => { const n = segs.length, a = nrm(P[(i + n - 1) % n], P[i]), b = nrm(P[i], P[i + 1]), l = Math.hypot(a[0] + b[0], a[1] + b[1]); const s = a[0] * b[1] - a[1] * b[0] < 0 ? -1 : 1, nx = s * (a[0] + b[0]) / l, ny = s * (a[1] + b[1]) / l; els.push({ t, c: 'gv', x: f(X(P[i][0]) + nx * 13), y: f(Y(P[i][1]) + ny * 13 + 5), a: 'middle' }); });
    const H = Math.round(Math.max(low + 6, ...els.filter(e => e.t).map(e => e.y + 6)));
    return { m: 'draw', geo: { W, H, els, alt } };
  },
  rect(L, l, tL, tl, o) { return this.shape(`Un rectangle. Longueur : ${tL}. Largeur : ${tl}.`, [0, 0], [['L', L, 0, { t: tL }], ['L', L, l, { t: tl }], ['L', 0, l], ['L', 0, 0]], { sq: true, ...o }); },
  // Disque de centre O : rayon ou diamètre tracé, avec sa mesure
  disc(o) {
    const W = 300, r = o.R || 52, H = 2 * r + 16, cx = W / 2, cy = r + 8, th = o.d ? 0 : -0.35, x2 = Math.round(cx + r * Math.cos(th)), y2 = Math.round(cy + r * Math.sin(th));
    const els = [{ c: 'gs', d: `M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z` }, { c: 'gk', d: `M${o.d ? cx - r : cx} ${cy}L${x2} ${y2}` }, { c: 'go', d: `M${cx - 3} ${cy}a3 3 0 1 1 6 0a3 3 0 1 1 -6 0z` }, { t: 'O', c: 'gv', x: o.d ? cx : cx - 12, y: o.d ? cy + 20 : cy + 6, a: 'middle' }];
    els.push({ t: o.d || o.r, x: o.d ? cx : cx + r + 10, y: o.d ? cy - 9 : cy - 16, a: o.d ? 'middle' : 'start' });
    return { m: 'draw', geo: { W, H, els, alt: `Un disque de centre O. ${o.d ? 'Diamètre' : 'Rayon'} : ${o.d || o.r}.` } };
  },
  // Deux lignes droites et deux demi-cercles
  track(L, D, tL, tD, o) { return this.shape(`Deux lignes droites de ${tL} et deux demi-cercles de ${tD} de diamètre.`, [0, 0], [['L', L, 0, { t: tL }], ['A', L, D], ['L', 0, D], ['A', 0, 0]], { inner: [[0, 0, 0, D, tD], [L, 0, L, D]], ...o }); },
  // Rectangle surmonté d'un demi-cercle
  arch(w, h, tw, th, o) { return this.shape(`Un rectangle de ${tw} de large et ${th} de haut, surmonté d’un demi-cercle.`, [0, 0], [['A', w, 0], ['L', w, h, { t: th }], ['L', 0, h, { t: tw }], ['L', 0, 0]], { bh: 118, top: 8, inner: [[0, 0, w, 0]], ...o }); },
  half(D, t) { return this.shape(`Un demi-disque. Diamètre : ${t}.`, [0, 0], [['A', D, 0], ['L', 0, 0, { t }]], { bw: 150, bh: 70, top: 8 }); },
  // Carré (ou rectangle posé) et triangles équilatéraux collés à ses côtés de gauche et de droite
  tri(L, c, tL, tc, two) {
    const h = c * Math.sqrt(3) / 2, segs = [['L', L, 0, { t: tL }], ['L', L + h, c / 2, { k: 1 }], ['L', L, c, { k: 1 }], ['L', 0, c], ...(two ? [['L', -h, c / 2, { k: 1 }], ['L', 0, 0, { k: 1 }]] : [['L', 0, 0, { t: tc, k: 1 }]])];
    return this.shape(`Un ${L === c ? 'carré' : 'rectangle'} et ${two ? 'deux triangles équilatéraux' : 'un triangle équilatéral'}. Le trait en pointillés est à l’intérieur.`, [0, 0], segs, { bw: 180, bh: 84, inner: [[L, 0, L, c, '', 1], ...(two ? [[0, 0, 0, c, tc, 1]] : [])] });
  },
  row(n, t, bh = 62) { return this.shape(`${n} carrés identiques côte à côte. Côté : ${t}.`, [0, 0], [['L', 1, 0, { t }], ...(n > 1 ? [['L', n, 0]] : []), ['L', n, 1], ['L', 0, 1], ['L', 0, 0]], { bh, inner: Array.from({ length: n - 1 }, (_, i) => [i + 1, 0, i + 1, 1]) }); },
  // Rectangle dont on retire un carré dans un coin ('coin'), au milieu d'un côté ('creux'), ou contre lequel on en colle un ('bosse')
  notch(kind, W, H, c, u) {
    const t = v => `${this._v(v)} ${u}`, m = (W - c) / 2, segs = kind === 'coin' ? [['L', W - c, 0], ['L', W - c, c, { t: '' }], ['L', W, c, { t: '' }], ['L', W, H], ['L', 0, H, { t: t(W) }], ['L', 0, 0, { t: t(H) }]]
      : [['L', m, 0], ['L', m, kind === 'creux' ? c : -c], ['L', m + c, kind === 'creux' ? c : -c, kind === 'creux' ? {} : { t: t(c) }], ['L', m + c, 0], ['L', W, 0], ['L', W, H], ['L', 0, H, { t: t(W) }], ['L', 0, 0, { t: t(H) }]];
    const inner = kind === 'bosse' ? [[m, 0, m + c, 0]] : kind === 'coin' ? [[W - c, 0, W, 0, t(c)], [W, 0, W, c]] : [[m, 0, m + c, 0, t(c)]];
    return this.shape(`Un rectangle de ${t(W)} sur ${t(H)}. ${kind === 'bosse' ? 'Un carré est collé contre un côté' : `Un carré est retiré ${kind === 'coin' ? 'dans un coin' : 'au milieu d’un côté'}`}. Côté du carré : ${t(c)}.`, [0, 0], segs, { inner });
  },
  // Assemblage de carreaux : cases [x, y] ; le contour est suivi côté par côté
  tiles(cells, bh = 92) {
    const S = new Set(cells.map(c => c.join())), has = (x, y) => S.has(`${x},${y}`), E = new Map();
    for (const [x, y] of cells) { if (!has(x, y - 1)) E.set(`${x},${y}`, [x + 1, y]); if (!has(x + 1, y)) E.set(`${x + 1},${y}`, [x + 1, y + 1]); if (!has(x, y + 1)) E.set(`${x + 1},${y + 1}`, [x, y + 1]); if (!has(x - 1, y)) E.set(`${x},${y + 1}`, [x, y]); }
    const start = [...E.keys()][0].split(',').map(Number), segs = []; let p = start; do { p = E.get(p.join()); segs.push(['L', p[0], p[1]]); } while (p.join() !== start.join() && segs.length < 99);
    const f = this.shape(`Figure de ${cells.length} carreaux sur un quadrillage : ${[...new Set(cells.map(c => c[1]))].sort().map(y => `${cells.filter(c => c[1] === y).length} sur la ligne ${y + 1}`).join(', ')}.`, start, segs, { grid: cells, bh, flat: true }); f.geo.n = segs.length; f.geo.cells = cells; return f;
  },
  figText(bar) { return bar.geo.alt; },

  // ---------- av1 : convertir des longueurs ----------
  U: { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 },
  UN: { km: 'kilomètres', hm: 'hectomètres', dam: 'décamètres', m: 'mètres', dm: 'décimètres', cm: 'centimètres', mm: 'millimètres' },
  _conv(v, a, b) { return this._r(v * this.U[a] / this.U[b]); },
  _rel(a, b) { return this.U[a] > this.U[b] ? `1 ${a} = ${this._v(this._conv(1, a, b))} ${b}` : `1 ${b} = ${this._v(this._conv(1, b, a))} ${a}`; },
  _why(v, a, b) { const k = this._conv(1, a, b), R = this._conv(v, a, b); return `${this._rel(a, b)}. ${k > 1 ? `L’unité est plus petite, je multiplie : ${this._v(v)} × ${this._v(k)}` : `L’unité est plus grande, je divise : ${this._v(v)} ÷ ${this._v(this._conv(1, b, a))}`} = ${this._v(R)}`; },
  THINGS: [['Une porte mesure # de haut.', 'sa hauteur', 'm', 'cm', [1.9, 2.05, 2.1, 2.15, 2.2]], ['Un crayon mesure # de long.', 'sa longueur', 'cm', 'mm', [8.5, 12.4, 13, 14.5, 17.6]], ['Une fourmi mesure # de long.', 'sa longueur', 'mm', 'cm', [3, 4, 6, 8, 9, 11]], ['Un cycliste parcourt #.', 'cette distance', 'km', 'm', [2.4, 3.75, 5.2, 12.6, 8.05]],
    ['Une nageuse parcourt #.', 'cette distance', 'm', 'km', [250, 400, 850, 1500, 1900]], ['Un lit mesure # de long.', 'sa longueur', 'cm', 'm', [190, 195, 205, 210]], ['Un bureau mesure # de large.', 'sa largeur', 'cm', 'm', [90, 110, 125, 140, 160]], ['Un livre a une épaisseur de #.', 'son épaisseur', 'mm', 'cm', [14, 18, 23, 35]],
    ['Une corde mesure # de long.', 'sa longueur', 'dam', 'm', [1.5, 2.4, 3.6]], ['Un sentier mesure # de long.', 'sa longueur', 'hm', 'm', [4.5, 7.2, 12.5]], ['Une étagère mesure # de haut.', 'sa hauteur', 'dm', 'cm', [8.5, 12.5, 15.4, 18.2]], ['Un escalier mesure # de haut.', 'sa hauteur', 'm', 'dm', [2.6, 2.8, 3.1, 3.4]]],
  _off(v, a, b) { const R = this._conv(v, a, b), k = this._conv(1, a, b); return this._mix([v / k, k > 1 ? R / 10 : R * 10, k > 1 ? R * 10 : R / 10].map(x => this._r(x)).filter(x => x >= 0.001)); },   // mauvais sens, un rang de trop, un rang en moins
  a1() {
    const [t, w, a, b, vs] = this._p(this.THINGS), v = this._p(vs);
    return this._num(`${t.replace('#', `${this._v(v)} ${a}`)} Quelle est ${w}, en ${this.UN[b]} ?`, this._conv(v, a, b), this._off(v, a, b), this._why(v, a, b), `Pense à la relation : ${this._rel(a, b)}.`, b);
  },
  b1() {
    for (;;) {
      const [o, part] = this._p([['Un ruban', 'morceaux'], ['Une planche', 'étagères'], ['Une baguette de bois', 'bâtons'], ['Une ficelle', 'bouts']]), M = this._p([1.5, 1.6, 1.8, 2.2, 2.4, 2.5, 2.7, 3.2]), n = this._int(3, 8), k = this._p([12, 15, 18, 20, 24, 25, 30, 35, 40]), T = this._r(M * 100), left = T - n * k; if (left < 8 || left > 90 || left === k) continue;
      const long = `${o} mesure ${this._v(M)} m. On y découpe ${n} ${part} de ${k} cm chacun${part === 'étagères' ? 'e' : ''}.`, last = this._num(`${long} Quelle longueur reste-t-il, en centimètres ?`, left, [T, Math.abs(this._r(M * 10) - k), T - k, n * k, left + 10], `${T} − ${n * k} = ${left}`, 'Soustrais la longueur découpée.', 'cm');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Convertis ${this._v(M)} m en centimètres.`, T, [M * 10, M * 1000, M / 100], `1 m = 100 cm. ${this._v(M)} × 100 = ${T}`, 'Dans 1 m, il y a 100 cm.', 'cm'),
        this._stepNum(`Quelle est la longueur totale des ${n} ${part}, en centimètres ?`, n * k, [n + k, k, n * k + 10], `${n} × ${k} = ${n * k}`, 'Multiplie la longueur par le nombre.', 'cm'),
        this._stepNum('Quelle longueur reste-t-il, en centimètres ?', left, [T, T - k, left + 10], last.explain, 'Soustrais la longueur découpée.', 'cm')] };
    }
  },
  c1() {
    const [a, b] = this._p([['km', 'm'], ['m', 'km'], ['m', 'cm'], ['cm', 'm'], ['m', 'mm'], ['mm', 'm'], ['cm', 'mm'], ['mm', 'cm'], ['dm', 'cm'], ['cm', 'dm'], ['hm', 'm'], ['dam', 'm'], ['m', 'dam'], ['dm', 'mm'], ['m', 'dm'], ['km', 'hm']]), k = this._conv(1, a, b), n = this._int(12, 98), v = k > 1 ? this._r(n / 10) : k < 0.005 ? n * 100 : k < 0.05 ? n * 10 : n;
    return this._num(`Écris ${this._v(v)} ${a} en ${this.UN[b]}.`, this._conv(v, a, b), this._off(v, a, b), this._why(v, a, b), `Pense à la relation : ${this._rel(a, b)}.`, b);
  },
  // Comparer des longueurs écrites dans quatre unités
  d1() {
    for (;;) {
      const big = Math.random() < 0.5, us = ['m', 'dm', 'cm', 'mm'], c = us.map(() => 10 * this._int(6, 48)), t = big ? Math.max(...c) : Math.min(...c), i = c.indexOf(t); if (new Set(c).size < 4 || (us[i] === (big ? 'mm' : 'm') && Math.random() < 0.8)) continue;   // le plus grand nombre n'est pas la plus grande longueur
      const s = us.map((u, j) => `${this._v(this._conv(c[j], 'cm', u))} ${u}`), o = this._mix([0, 1, 2, 3]);
      return LitKit._q(`Quelle est la ${big ? 'plus grande' : 'plus petite'} de ces longueurs ?`, s[i], s.filter((_, j) => j !== i), `J’écris tout en centimètres : ${o.map(j => `${s[j]}${us[j] === 'cm' ? '' : ` = ${c[j]} cm`}`).join(' ; ')}.`);
    }
  },
  SIZES: [['La hauteur d’une porte', 205, 'cm'], ['La longueur d’un stylo', 14, 'cm'], ['L’épaisseur d’une pièce de monnaie', 2, 'mm'], ['La distance de Lille à Marseille par la route', 1000, 'km'], ['La hauteur d’un immeuble de quatre étages', 14, 'm'], ['La longueur d’un bus', 12, 'm'], ['La longueur d’une fourmi', 6, 'mm'], ['La longueur d’un terrain de football', 105, 'm'], ['La largeur d’un ongle', 12, 'mm'], ['La hauteur d’une table', 74, 'cm'], ['La distance parcourue pendant un marathon', 42, 'km'], ['La taille d’un bébé à la naissance', 50, 'cm'], ['L’épaisseur d’un téléphone', 8, 'mm'], ['La hauteur de la tour Eiffel', 330, 'm'],
    ['La largeur d’une route', 7, 'm'], ['La hauteur d’une chaise', 90, 'cm'], ['La longueur d’un grain de riz', 7, 'mm'], ['La taille d’une girafe', 5, 'm'], ['La longueur de la Seine', 777, 'km'], ['La hauteur d’un verre', 12, 'cm'], ['La longueur d’une brosse à dents', 18, 'cm'], ['L’altitude du mont Blanc', 4800, 'm'], ['La largeur d’un timbre', 21, 'mm'], ['La longueur d’une baleine bleue', 28, 'm'], ['La distance entre la Terre et la Lune', 384000, 'km'], ['La longueur d’un moustique', 8, 'mm']],
  e1() {
    const [t, v, u] = this._p(this.SIZES), s = ['mm', 'cm', 'm', 'km'], [b, x] = u === 'km' ? ['m', v * 1000] : u === 'm' ? ['cm', v * 100] : u === 'mm' ? ['cm', v / 10] : v >= 100 ? ['m', v / 100] : ['mm', v * 10];
    return LitKit._q(`${t} est d’environ ${this._v(v)} … Quelle est l’unité ?`, this.UN[u], s.filter(k => k !== u).map(k => this.UN[k]), `${this._v(v)} ${u} = ${this._v(x)} ${b}. Les autres unités donnent une longueur trop grande ou trop petite.`);
  },

  // ---------- av2 : périmètre d'un carré, d'un rectangle, d'un polygone ----------
  a2() {
    if (Math.random() < 0.45) {
      const [t, u, vs] = this._p([['Une dalle carrée', 'cm', [25, 30, 35, 45, 60]], ['Un échiquier carré', 'cm', [32, 36, 41, 48]], ['Une cour carrée', 'm', [14, 18, 22, 35]], ['Une serviette carrée', 'cm', [28, 33, 38]], ['Un jardin carré', 'm', [6.5, 7.5, 8.5, 12.5]]]), c = this._p(vs);
      return this._num(`${t} a ${this._v(c)} ${u} de côté. Quel est son périmètre ?`, 4 * c, [2 * c, 3 * c, c * c], `Les quatre côtés ont la même longueur : 4 × ${this._v(c)} = ${this._v(4 * c)}.`, 'Un carré a quatre côtés de même longueur.', u);
    }
    const [t, u, A, B] = this._p([['Une cour rectangulaire', 'm', [18, 40], [8, 16]], ['Une photo rectangulaire', 'cm', [13, 20], [8, 12]], ['Un tapis rectangulaire', 'cm', [120, 240], [60, 110]], ['Un bassin rectangulaire', 'm', [12, 25], [4, 10]], ['Un timbre rectangulaire', 'mm', [32, 40], [20, 30]], ['Un champ rectangulaire', 'm', [80, 150], [35, 70]]]), L = this._int(...A), l = this._int(...B);
    return this._num(`${t} mesure ${L} ${u} de long et ${l} ${u} de large. Quel est son périmètre ?`, 2 * (L + l), [L + l, L * l, 2 * L + l], `Deux longueurs et deux largeurs : 2 × (${L} + ${l}) = ${2 * (L + l)}.`, 'Compte bien les quatre côtés.', u);
  },
  // Figure en L : deux côtés à retrouver, puis le périmètre
  b2() {
    for (;;) {
      const W = this._int(8, 16), H = this._int(6, 12), a = this._int(3, W - 3), h = this._int(2, H - 2), x = W - a, y = H - h; if (new Set([W, H, a, h, x, y]).size < 6 || Math.min(a, h, x) * Math.min(200 / W, 104 / H) < 44) continue;   // assez de place pour écrire AB et BC
      const u = this._p(['m', 'cm']), t = v => `${v} ${u}`, P = 2 * (W + H), who = this._p(u === 'm' ? ['Une terrasse', 'Un potager', 'Une salle', 'Un préau'] : ['Une pièce de puzzle', 'Une plaque de bois', 'Une étiquette', 'Un carton']), long = `${who} a six côtés et tous ses angles sont droits.`;
      const figure = this.shape(`Figure en L, nommée ABCDEF. AB = ${t(a)}, BC = ${t(h)}, EF = ${t(W)}, FA = ${t(H)}. Les longueurs CD et DE ne sont pas écrites.`, [0, 0], [['L', a, 0, { t: t(a) }], ['L', a, h, { t: t(h) }], ['L', W, h], ['L', W, H], ['L', 0, H, { t: t(W) }], ['L', 0, 0, { t: t(H) }]], { names: 'ABCDEF', bh: 104 });
      const last = this._num(`${long} AB = ${t(a)}, BC = ${t(h)}, EF = ${t(W)} et FA = ${t(H)}. Quel est son périmètre ?`, P, [W + H + a + h, W * H, W + H, P - x], `${a} + ${h} + ${x} + ${y} + ${W} + ${H} = ${P}`, 'Additionne les six côtés.', u);
      return { ...last, write: undefined, long, figure, subs: [
        this._stepNum('Quelle est la longueur CD ?', x, [a, y, W], `CD = EF − AB = ${W} − ${a} = ${x}`, 'Compare CD, AB et EF.', u),
        this._stepNum('Quelle est la longueur DE ?', y, [h, x, H], `DE = FA − BC = ${H} − ${h} = ${y}`, 'Compare DE, BC et FA.', u),
        this._stepNum('Quel est le périmètre de la figure ?', P, [W + H + a + h, P - x, P - y, W * H], last.explain, 'Additionne les six côtés.', u)] };
    }
  },
  // Figure tracée sur un quadrillage
  c2() {
    for (;;) {
      const n = this._int(4, 8), C = [[0, 0]], has = (x, y) => C.some(c => c[0] === x && c[1] === y);
      while (C.length < n) { const [x, y] = this._p(C), [a, b] = this._p([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + a, y + b)) C.push([x + a, y + b]); }
      const mx = Math.min(...C.map(c => c[0])), my = Math.min(...C.map(c => c[1])), cells = C.map(([x, y]) => [x - mx, y - my]), W = Math.max(...cells.map(c => c[0])) + 1, H = Math.max(...cells.map(c => c[1])) + 1; if (W > 6 || H > 3 || H < 2) continue;
      const P = cells.reduce((s, [x, y]) => s + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !cells.some(c => c[0] === x + a && c[1] === y + b)).length, 0), figure = this.tiles(cells); if (figure.geo.n !== P || P === n) continue;   // trou ou contour qui se touche : on recommence
      return { ...this._num('Un carreau a 1 cm de côté. Quel est le périmètre de cette figure ?', P, [n, P - 2, P + 2, 4 * n], `Je suis le contour, côté par côté : je compte ${P} côtés de carreau. (La figure contient ${n} carreaux.)`, 'Suis le contour avec ton doigt.', 'cm'), figure };
    }
  },
  // Retrouver un côté
  d2() {
    if (Math.random() < 0.4) { const c = this._p([7, 9, 11, 13, 15, 16, 18, 22, 25, 35, 4.5, 6.5, 12.5]), u = this._p(['m', 'cm']); return this._num(`Le périmètre d’un carré est ${this._v(4 * c)} ${u}. Combien mesure un côté ?`, c, [2 * c, 4 * c - 4, 16 * c], `Les quatre côtés ont la même longueur : ${this._v(4 * c)} ÷ 4 = ${this._v(c)}.`, 'Partage le périmètre en quatre.', u); }
    const L = this._int(9, 30), l = this._int(3, L - 2), u = this._p(['m', 'cm']), P = 2 * (L + l), k = Math.random() < 0.5, [g, r] = k ? [L, l] : [l, L];
    return this._num(`Un rectangle a un périmètre de ${P} ${u}. Sa ${k ? 'longueur' : 'largeur'} est ${g} ${u}. Quelle est sa ${k ? 'largeur' : 'longueur'} ?`, r, [P - g, P - 2 * g, P / 2, P / g], `Une longueur et une largeur font la moitié du périmètre : ${P} ÷ 2 = ${L + l}. Puis ${L + l} − ${g} = ${r}.`, 'Prends d’abord la moitié du périmètre.', u);
  },
  // Deux unités, ou figure codée
  e2() {
    if (Math.random() < 0.4) {
      for (;;) { const [t, A, B] = this._p([['Un tableau', [11, 18], [55, 95]], ['Une banderole', [21, 34], [40, 85]], ['Une table', [12, 24], [65, 98]]]), L = this._int(...A) / 10, l = 5 * this._int(Math.ceil(B[0] / 5), Math.floor(B[1] / 5)), c = this._r(L * 100), P = 2 * (c + l); return this._num(`${t} rectangulaire mesure ${this._v(L)} m sur ${l} cm. Quel est son périmètre, en centimètres ?`, P, [this._r(2 * (L + l)), c + l, 2 * (L * 10 + l)], `${this._v(L)} m = ${c} cm. Puis 2 × (${c} + ${l}) = ${this._v(P)}.`, 'Écris d’abord les deux longueurs dans la même unité.', 'cm'); }
    }
    const s = this._int(0, 2), u = this._p(['cm', 'm', 'mm']), t = v => `${v} ${u}`, S = 'Les côtés qui portent la même marque ont la même longueur. ';
    if (s === 0) { let a, b; do { a = this._int(5, 14); b = this._int(4, 16); } while (a === b || b > 1.7 * a || b < a / 2); const h = Math.sqrt(a * a - b * b / 4), P = 2 * a + b; return { ...this._num(`${S}Quel est le périmètre de ce triangle ?`, P, [a + b, a + 2 * b, 3 * a], `${a} + ${a} + ${b} = ${P}`, 'Cherche les côtés de même longueur.', u), figure: this.shape(`Triangle. Deux côtés codés de la même façon : l’un mesure ${t(a)}. Le troisième côté mesure ${t(b)}.`, [b / 2, 0], [['L', b, h, { t: t(a), k: 1 }], ['L', 0, h, { t: t(b) }], ['L', b / 2, 0, { k: 1 }]], { bw: 170 }) }; }
    if (s === 1) { const a = this._int(3, 9), b = a + this._int(2, 7), w = 1.3 * a, y1 = Math.sqrt(a * a - w * w / 4), y2 = Math.sqrt(b * b - w * w / 4), P = 2 * (a + b); return { ...this._num(`${S}Quel est le périmètre de ce cerf-volant ?`, P, [a + b, a * b, 2 * a + b, 2 * b + a], `2 × ${a} + 2 × ${b} = ${P}`, 'La figure a quatre côtés.', u), figure: this.shape(`Cerf-volant : quatre côtés codés deux par deux. Mesures écrites : ${t(a)} et ${t(b)}.`, [y1 + y2, w / 2], [['L', y1, w, { k: 2 }], ['L', 0, w / 2, { k: 1 }], ['L', y1, 0, { t: t(a), k: 1 }], ['L', y1 + y2, w / 2, { t: t(b), k: 2 }]]) }; }
    const n = this._p([3, 5, 6, 8]), c = this._int(4, 15), N = { 3: 'ce triangle équilatéral', 5: 'ce pentagone', 6: 'cet hexagone', 8: 'cet octogone' }[n], A = Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + 2 * Math.PI * i / n; return [Math.cos(a), Math.sin(a)]; });
    return { ...this._num(`${S}Quel est le périmètre de ${N} ?`, n * c, [c, (n - 1) * c, (n + 1) * c, c * c], `Il y a ${n} côtés de même longueur : ${n} × ${c} = ${n * c}.`, 'Compte les côtés.', u), figure: this.shape(`Polygone à ${n} côtés, tous codés de la même façon. Un côté mesure ${t(c)}.`, A[0], A.slice(1).map((p, i) => ['L', p[0], p[1], { k: 1, ...(i === (n === 3 ? 1 : 0) ? { t: t(c) } : {}) }])) };
  },

  // ---------- av3 : périmètre d'un disque ----------
  a3() {
    const [t, u, vs] = this._p([['Une pizza', 'cm', [24, 26, 28, 32, 40]], ['Une table ronde', 'cm', [90, 110, 120, 150]], ['Une piscine ronde', 'm', [3, 4, 5, 6]], ['Une horloge ronde', 'cm', [18, 25, 30, 35]], ['Un manège rond', 'm', [8, 9, 12]], ['Un bracelet rond', 'mm', [55, 60, 65]], ['Un couvercle rond', 'cm', [7, 9, 11, 13]]]), D = this._p(vs), P = this._r(3.14 * D);
    return this._num(`${t} a un diamètre de ${D} ${u}. Calcule son périmètre. Prends 3,14 pour π.`, P, [P / 2, P * 2, 3.14 * D * D / 4, D + 3.14], `Je multiplie le diamètre par π : 3,14 × ${D} = ${this._v(P)}. C’est une valeur approchée.`, 'Le diamètre est donné : multiplie-le par 3,14.', u);
  },
  b3() {
    const [t, rs] = this._p([['Une roue de vélo', [30, 32, 35]], ['Une roue de brouette', [15, 18, 20]], ['Une roue de poussette', [10, 12, 14]], ['Une roue de voiture', [28, 30, 33]], ['Une roue de trottinette', [8, 9, 10, 11]]]), R = this._p(rs), n = this._p([10, 20, 50, 100]), D = 2 * R, P = this._r(3.14 * D), T = this._r(P * n), long = `${t} a un rayon de ${R} cm. Elle fait ${n} tours. On prend 3,14 pour π.`;
    const last = this._num(`${long} Quelle distance parcourt-elle, en centimètres ?`, T, [T / 2, T * 2, P + n], `${this._v(P)} × ${n} = ${this._v(T)}`, 'Un tour, puis tous les tours.', 'cm');
    return { ...last, write: undefined, long, subs: [
      this._stepNum('Quel est le diamètre de la roue, en centimètres ?', D, [R, 4 * R, R / 2], `2 × ${R} = ${D}`, 'Le diamètre est le double du rayon.', 'cm'),
      this._stepNum(`Le diamètre est ${D} cm. Quelle distance parcourt-elle en un tour, en centimètres ?`, P, [P / 2, P * 2, D * 3], `3,14 × ${D} = ${this._v(P)}`, 'En un tour, la roue avance de la longueur de son contour.', 'cm'),
      this._stepNum(`Et en ${n} tours, en centimètres ?`, T, [T / 10, T * 10, P + n], last.explain, 'Multiplie par le nombre de tours.', 'cm')] };
  },
  // Rayon ou diamètre lu sur la figure
  c3() {
    const u = this._p(['cm', 'm', 'mm']), r = Math.random() < 0.65, v = this._int(2, 20) * (Math.random() < 0.4 ? 5 : 1), D = r ? 2 * v : v, P = this._r(3.14 * D);
    return { ...this._num('Quel est le périmètre de ce disque ? Prends 3,14 pour π.', P, r ? [P / 2, 3.14 * v * v, P * 2] : [P * 2, P / 2, 3.14 * v * v], r ? `${v} ${u} est le rayon. Le diamètre est 2 × ${v} = ${D}. Puis 3,14 × ${D} = ${this._v(P)}.` : `${v} ${u} est le diamètre : 3,14 × ${D} = ${this._v(P)}.`, 'Regarde bien : rayon ou diamètre ?', u), figure: this.disc(r ? { r: `${v} ${u}` } : { d: `${v} ${u}` }) };
  },
  d3() {
    const r = Math.random() < 0.5, v = this._int(r ? 3 : 5, 40), [w, u] = this._p([['Un disque', 'cm'], ['Un cerceau', 'cm'], ['Un miroir rond', 'cm'], ['Un jeton rond', 'mm'], ['Un bassin rond', 'm']]), c = r ? [`2 × π × ${v}`, `π × ${v}`, `π × ${v} × ${v}`, `4 × π × ${v}`] : [`π × ${v}`, `2 × π × ${v}`, `π × ${v} × ${v}`, `π × ${v} ÷ 2`];
    return LitKit._q(`${w} a un ${r ? 'rayon' : 'diamètre'} de ${v} ${u}. Quel calcul donne son périmètre, en ${{ cm: 'centimètres', m: 'mètres', mm: 'millimètres' }[u]} ?`, c[0], c.slice(1), r ? `Le diamètre est le double du rayon. Le périmètre est donc 2 × π × ${v}.` : `Le diamètre est donné. Je le multiplie par π : π × ${v}.`);
  },
  // Proportionnalité, ou retour au diamètre
  e3() {
    if (Math.random() < 0.35) { const k = this._p([2, 3, 4, 5, 10]), a = this._int(3, 30), rd = this._p(['rayon', 'diamètre']), up = Math.random() < 0.6; return LitKit._q(`Un petit disque a un ${rd} de ${a} cm, un grand disque a un ${rd} de ${a * k} cm. Le périmètre du ${up ? 'grand' : 'petit'} est égal à celui du ${up ? 'petit' : 'grand'} :`, `${up ? 'multiplié' : 'divisé'} par ${k}`, [`${up ? 'multiplié' : 'divisé'} par ${k * k}`, `${up ? 'multiplié' : 'divisé'} par ${k === 2 ? 3 : 2 * k}`, `${up ? 'augmenté' : 'diminué'} de ${a * k - a} cm`], `Le périmètre est proportionnel au diamètre : ${a * k} = ${k} × ${a}, donc le périmètre du grand disque est ${k} fois plus grand.`); }
    const [t, a, vs] = this._p([['Le tour d’un tronc d’arbre rond', 'du tronc', [20, 30, 40, 50, 60]], ['Le contour d’une assiette ronde', 'de l’assiette', [18, 20, 22, 25, 26]], ['Le contour d’un pot rond', 'du pot', [10, 15, 16, 24]], ['Le contour d’une bougie ronde', 'de la bougie', [5, 6, 7, 8]]]), D = this._p(vs), P = this._r(3.14 * D);
    return this._num(`${t} mesure ${this._v(P)} cm. Quel est le diamètre ${a} ? Prends 3,14 pour π.`, D, [D / 2, D * 2, P * 2, D + 3], `Je divise le périmètre par π : ${this._v(P)} ÷ 3,14 = ${D}.`, 'Le périmètre est le diamètre multiplié par π.', 'cm');
  },

  // ---------- av4 : périmètre d'une figure composée ----------
  a4() {
    const s = this._int(0, 3), u = this._p(['cm', 'm']), c = this._int(3, 15), t = v => `${v} ${u}`, note = 'Ne compte pas les traits en pointillés.', Q = (p, v, w, e, figure) => ({ ...this._num(`${p} Quel est le périmètre de la figure ?`, v, w, e, note, u), figure });
    if (s === 0) { const n = this._int(2, 5), k = 2 * n + 2; return Q(`${['', '', 'Deux', 'Trois', 'Quatre', 'Cinq'][n]} carrés de ${t(c)} de côté sont collés côte à côte.`, k * c, [4 * n * c, (3 * n + 1) * c, (k - 2) * c], `Le contour contient ${k} côtés de carré : ${k} × ${c} = ${k * c}.`, this.row(n, t(c))); }
    if (s === 1) return Q(`Un carré de ${t(c)} de côté et un triangle équilatéral sont collés.`, 5 * c, [7 * c, 6 * c, 4 * c], `Le contour contient 3 côtés du carré et 2 côtés du triangle : 5 × ${c} = ${5 * c}.`, this.tri(c, c, t(c), t(c)));
    const L = c + this._int(3, 12), two = s === 3, P = 2 * L + (two ? 4 : 3) * c;
    return Q(two ? `Deux triangles équilatéraux sont collés contre les largeurs d’un rectangle de ${t(L)} sur ${t(c)}.` : `Un triangle équilatéral est collé contre une largeur d’un rectangle de ${t(L)} sur ${t(c)}.`, P, [P + 2 * c, P + c, 2 * L + 2 * c, P - c], two ? `Le contour contient 2 longueurs et 4 côtés de triangle : 2 × ${L} + 4 × ${c} = ${P}.` : `Le contour contient 2 longueurs, 1 largeur et 2 côtés de triangle : 2 × ${L} + 3 × ${c} = ${P}.`, this.tri(L, c, t(L), t(c), two));
  },
  b4() {
    const track = Math.random() < 0.55, [who, u, A, B] = this._p(track ? [['Une table', 'cm', [80, 90, 110, 120], [60, 70, 80, 100]], ['Un bassin', 'm', [15, 18, 25], [6, 8, 10]], ['Une patinoire', 'm', [32, 34, 36], [20, 24, 26]], ['Un tapis', 'cm', [70, 75, 95], [50, 60, 40]]] : [['Une porte', 'cm', [90, 100, 80], [150, 170, 180]], ['Un miroir', 'cm', [30, 40, 50], [55, 60, 70]], ['Un tunnel', 'm', [6, 8, 10], [3, 4, 5]], ['Une plaque', 'cm', [20, 24, 30], [35, 42, 45]]]), a = this._p(A), b = this._p(B), D = track ? b : a, full = this._r(3.14 * D), arc = track ? full : full / 2, S = track ? 2 * a : a + 2 * b, P = this._r(S + arc), V = v => this._v(v), t = v => `${v} ${u}`;
    const long = track ? `Le bord : deux lignes droites de ${t(a)} et deux demi-cercles de ${t(D)} de diamètre. On prend 3,14 pour π.` : `Un rectangle de ${t(a)} de large et ${t(b)} de haut, surmonté d’un demi-cercle. On prend 3,14 pour π.`, name = `${who} a cette forme. `;
    const last = this._num(`${name}${long} Quel est son périmètre ?`, P, track ? [S + full / 2, S + 2 * full, P + 2 * D, S + D] : [P + a, S + full, P - a, S + a], `${S} + ${V(arc)} = ${V(P)}`, 'Additionne les morceaux du contour.', u);
    return { ...last, write: undefined, long: name + long, figure: track ? this.track(a, D, t(a), t(D)) : this.arch(a, b, t(a), t(b)), subs: [
      this._stepNum('Quelle est la longueur totale des lignes droites du contour ?', S, track ? [a, 2 * a + 2 * D, a + D] : [2 * a + 2 * b, a + b, 2 * b], track ? `2 × ${a} = ${S}` : `${a} + ${b} + ${b} = ${S}`, 'Le trait en pointillés ne compte pas.', u),
      this._stepNum(track ? 'Quelle est la longueur des deux demi-cercles ensemble ?' : 'Quelle est la longueur du demi-cercle ?', arc, track ? [full / 2, full * 2, 2 * D] : [full, full / 4, full * 2], track ? `Deux demi-cercles forment un cercle entier : 3,14 × ${D} = ${V(full)}` : `La moitié d’un cercle : 3,14 × ${D} ÷ 2 = ${V(arc)}`, track ? 'Ensemble, ils forment un cercle.' : 'C’est la moitié d’un cercle.', u),
      this._stepNum('Quel est le périmètre ?', P, track ? [S + full / 2, P + 2 * D, P + D] : [P + a, P - a, S + full], last.explain, 'Additionne les morceaux du contour.', u)] };
  },
  // Demi-disque : le diamètre fait partie du contour
  c4() {
    const [w, u, vs] = this._p([['Un éventail', 'cm', [30, 36, 40, 44]], ['Une fenêtre', 'cm', [80, 90, 110, 120]], ['Un tapis', 'cm', [60, 70, 100]], ['Un massif de fleurs', 'm', [4, 6, 8, 12]], ['Un rapporteur', 'cm', [10, 12, 14]], ['Une scène', 'm', [14, 16, 18, 20]]]), D = this._p(vs), arc = this._r(3.14 * D / 2), P = this._r(arc + D), f = this._r(3.14 * D);
    return { ...this._num(`${w} a la forme d’un demi-disque de ${D} ${u} de diamètre. Quel est son périmètre ? Prends 3,14 pour π.`, P, [arc, f, f + D], `Le demi-cercle : 3,14 × ${D} ÷ 2 = ${this._v(arc)}. J’ajoute le diamètre : ${this._v(arc)} + ${D} = ${this._v(P)}.`, 'N’oublie pas la ligne droite.', u), figure: this.half(D, `${D} ${u}`) };
  },
  d4() {
    const u = this._p(['cm', 'm']), t = v => `${v} ${u}`, track = Math.random() < 0.5, D = this._int(3, 12), L = D + this._int(2, 12);
    if (track) return { ...LitKit._q('Quel calcul donne le périmètre de cette figure ?', `2 × ${L} + π × ${D}`, [`2 × ${L} + 2 × π × ${D}`, `2 × ${L} + 2 × ${D} + π × ${D}`, `${L} + π × ${D}`], 'Le contour est formé de deux lignes droites et de deux demi-cercles, donc un cercle entier.'), figure: this.track(L, D, t(L), t(D)) };
    return { ...LitKit._q('Quel calcul donne le périmètre de cette figure ?', `${D} + 2 × ${L} + π × ${D} ÷ 2`, [`2 × ${D} + 2 × ${L} + π × ${D} ÷ 2`, `${D} + 2 × ${L} + π × ${D}`, `2 × ${L} + π × ${D} ÷ 2`], 'Le contour est formé de trois côtés du rectangle et d’un demi-cercle. Le trait en pointillés ne compte pas.'), figure: this.arch(D, L, t(D), t(L), { bh: 104 }) };
  },
  // Un carré en moins, ou en plus
  e4() {
    const kind = this._p(['coin', 'creux', 'bosse']), u = this._p(['cm', 'm']), H = this._int(6, 12), W = H + this._int(2, 9), c = this._int(2, Math.min(5, Math.floor(H / 2))), B = 2 * (W + H), P = kind === 'coin' ? B : B + 2 * c, t = v => `${v} ${u}`;
    const say = { coin: `On retire un carré de ${t(c)} de côté dans un coin.`, creux: `On retire un carré de ${t(c)} de côté au milieu d’un côté.`, bosse: `On colle un carré de ${t(c)} de côté contre un côté.` }[kind];
    return { ...this._num(`Un rectangle mesure ${t(W)} sur ${t(H)}. ${say} Quel est le périmètre de la nouvelle figure ?`, P, kind === 'coin' ? [B - 2 * c, B - 4 * c, B + 2 * c] : [B, B + 4 * c, B - 4 * c, B + c], kind === 'coin' ? `On enlève deux morceaux de ${t(c)} au contour, et on en ajoute deux de même longueur. Le périmètre ne change pas : 2 × (${W} + ${H}) = ${B}.` : `Le contour perd un morceau de ${t(c)} et en gagne trois : ${B} − ${c} + 3 × ${c} = ${P}.`, 'Suis le nouveau contour.', u), figure: this.notch(kind, W, H, c, u) };
  },

  // ---------- mise au propre ----------
  tie(s) { return StatKit.tie(s).replace(/(pour|par|appelle|rayon|largeur) (?=[πRl](?![a-zà-ÿ’]))/g, '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=(?:ha|km|hm|dam|m|dm|cm|mm|L|dL|cL|mL|carrés?|carreaux|côtés?|tours?|morceaux|longueurs?|largeurs?|triangles?|fois)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(^|[ (>])(de|sur|par|et|en|à) (?=[\dπ])/g, '$1$2\u00a0').replace(/(π|\d)[ \u00a0]×[ \u00a0](?=[\dπ])/g, '$1\u00a0×\u00a0').replace(/([=≈]) (?=[\dπ])/g, '$1\u00a0').replace(/([²³]) (?==\u00a0\d)/g, '$1\u00a0').replace(/ par (?=[cd]?m[²³])/g, ' par\u00a0').replace(/π (?=[cdm]?m[²³])/g, 'π\u00a0').replace(/(\d) (?=(?:boules|bonbons)(?![a-z]))/g, '$1\u00a0').replace(/(\d) ÷ (?=[\dπ])/g, '$1\u00a0÷\u00a0').replace(/ en (?=(?:ha|[cm]?L|(?:km|m|dm|cm|mm)[²³])(?![a-zà-ÿ]))/g, ' en\u00a0'); },
  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => FoncKit.tight(T(t)), g = q.figure && q.figure.geo;
    if (!q.write) delete q.write;
    q.key = `AV:${q.prompt}${g ? JSON.stringify([g.alt, g.cells]) : ''}${['d1', 'd3', 'd6', 'c14'].includes(kind) ? [...q.choices].sort().join('/') : ''}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const [grade, kinds] of [[1, ['a1', 'b1', 'c1', 'd1', 'e1', 'a2', 'b2', 'c2', 'd2', 'e2', 'a3', 'b3', 'c3', 'd3', 'e3', 'a4', 'b4', 'c4', 'd4', 'e4']]])
  for (const kind of kinds) ExerciseGenerators.KINDS.medium.push({ grade, cat: 'aire', make() { return AireKit.question(kind); } });
