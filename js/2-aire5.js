/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES » : av8 à av12 (5e : aires du triangle, du parallélogramme, du disque, d'une figure composée, problèmes d'unités). Aucun DOM. Notes : docs/contenu/aires_volumes_lot3.md =====
   En 5e, π se tape à la calculatrice (touche π) : valeur exacte avec π, puis valeur arrondie. */
Object.assign(AireKit, {
  // ---------- figures ----------
  // Figure libre, tournée au besoin : l'écran place lui-même chaque texte là où il ne touche aucun trait.
  // o.poly : sommets du contour ; o.edge : { n° de côté : texte } ; o.segs : [{ a, b, c: classe, t: texte, n: traits de codage }] ; o.sq : angles droits [[sommet, vers, vers]] ; o.pts : [[lettre, point]] ; o.cut : [{ c, p }] morceaux tracés avant ; rot en degrés
  lay(o) {
    const W = 300, bw = o.bw || 200, bh = o.bh || 100, th = (o.rot || 0) * Math.PI / 180, R = ([x, y]) => [(o.flip ? -x : x) * Math.cos(th) - y * Math.sin(th), (o.flip ? -x : x) * Math.sin(th) + y * Math.cos(th)];
    const S = o.segs || [], all = [...o.poly, ...S.flatMap(s => [s.a, s.b]), ...(o.cut || []).flatMap(c => c.p)].map(R), xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, hh = Math.max(...ys) - y0, k = Math.min(bw / w, bh / hh);
    const M = p => { const q = R(p); return [(q[0] - x0) * k + (W - w * k) / 2, (q[1] - y0) * k]; }, f = v => Math.round(v * 10) / 10, path = l => 'M' + l.map(p => `${f(p[0])} ${f(p[1])}`).join('L'), P = o.poly.map(M), els = [];
    for (const c of o.cut || []) els.push({ c: c.c, d: path(c.p.map(M)) + 'z' });
    els.push({ c: 'gs' + (o.clear ? ' gn' : ''), d: path(P) + 'z' });
    const lines = P.map((p, i) => [p, P[(i + 1) % P.length]]), mid = [P.reduce((a, p) => a + p[0], 0) / P.length, P.reduce((a, p) => a + p[1], 0) / P.length];
    const area = P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0), out = area > 0 ? 1 : -1;   // sens du contour, pour trouver l'extérieur
    for (const s of S) { const a = M(s.a), b = M(s.b); lines.push([a, b]); els.push({ c: s.c || 'gd', d: path([a, b]) }); }
    const ticks = ([a, b], n) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 5, cx = (a[0] + b[0]) / 2 + ux * d, cy = (a[1] + b[1]) / 2 + uy * d; els.push({ c: 'gk', d: path([[cx + uy * 6, cy - ux * 6], [cx - uy * 6, cy + ux * 6]]) }); } };
    S.forEach((s, i) => { if (s.n) ticks(lines[P.length + i], s.n); });
    for (const [p, a, b] of o.sq || []) { const q = M(p), u = [a, b].map(z => { const m = M(z), l = Math.hypot(m[0] - q[0], m[1] - q[1]); return [(m[0] - q[0]) / l * 9, (m[1] - q[1]) / l * 9]; }); els.push({ c: 'gk thin', d: path([[q[0] + u[0][0], q[1] + u[0][1]], [q[0] + u[0][0] + u[1][0], q[1] + u[0][1] + u[1][1]], [q[0] + u[1][0], q[1] + u[1][1]]]) }); }
    // Textes : première place libre, le long du trait, sans toucher un codage ni se rapprocher d'un autre trait
    const marks = els.filter(e => /^gk/.test(e.c)).flatMap(e => { const p = [...e.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]); return p.slice(1).map((q, i) => [p[i], q]); });
    const gap = (b, [p, q]) => { let m = 1e9; for (let i = 0; i <= 24; i++) { const x = p[0] + (q[0] - p[0]) * i / 24, y = p[1] + (q[1] - p[1]) * i / 24; m = Math.min(m, Math.hypot(Math.max(b[0] - x, 0, x - b[0] - b[2]), Math.max(b[1] - y, 0, y - b[1] - b[3]))); } return m; };
    const boxes = [], pad = 1.5, cross = (b, [p, q]) => { let t0 = 0, t1 = 1; const d = [q[0] - p[0], q[1] - p[1]]; for (const [e, r] of [[-d[0], p[0] - b[0] + pad], [d[0], b[0] + b[2] + pad - p[0]], [-d[1], p[1] - b[1] + pad], [d[1], b[1] + b[3] + pad - p[1]]]) { if (Math.abs(e) < 1e-9) { if (r < 0) return false; } else { const t = r / e; if (e < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); } } return t0 < t1; };
    const free = b => b[0] >= 2 && b[0] + b[2] <= W - 2 && ![...lines, ...marks].some(l => cross(b, l)) && !boxes.some(c => b[0] < c[0] + c[2] + 2 && c[0] < b[0] + b[2] + 2 && b[1] < c[1] + c[3] + 1 && c[1] < b[1] + b[3] + 1); let tight = false;
    const drop = (t, cls, spots, w, own) => { const B = spots.map(([x, y]) => [x - w / 2, y - 7.5, w, 15]), i = B.findIndex(b => free(b) && (!own || !lines.some(l => l !== own && gap(b, l) < gap(b, own)))), b = B[Math.max(i, 0)]; if (i < 0) tight = true; boxes.push(b); els.push({ t, ...(cls ? { c: cls } : {}), x: f(b[0] + w / 2), y: f(b[1] + 12.5), a: 'middle' }); };
    const along = ([a, b], t, sides) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], w = String(t).length * 9, r = []; for (const g of [5, 9, 14]) for (const s of sides) for (const z of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) { const d = s * (g + Math.abs(n[0]) * w / 2 + Math.abs(n[1]) * 7.5); r.push([a[0] + (b[0] - a[0]) * z + n[0] * d, a[1] + (b[1] - a[1]) * z + n[1] * d]); } return [r, w]; };
    for (const [n, p] of o.pts || []) { const q = M(p), a0 = Math.atan2(q[1] - mid[1], q[0] - mid[0]), r = []; for (const g of [12, 15, 19]) for (const d of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.7, -1.7, 2.3, -2.3, 3.1]) r.push([q[0] + g * Math.cos(a0 + d), q[1] + g * Math.sin(a0 + d)]); drop(n, 'gv', r, 11); }
    S.forEach((s, i) => { if (s.t) { const [r, w] = along(lines[P.length + i], s.t, s.side ? [s.side] : [1, -1]); drop(s.t, '', r, w, lines[P.length + i]); } });
    for (const [i, t] of Object.entries(o.edge || {})) { const [r, w] = along(lines[i], t, o.both ? [out, -out] : [out]); drop(t, '', r, w, lines[i]); }
    // Cadre : tout le dessin descend pour que rien ne dépasse en haut
    const top = Math.min(0, ...boxes.map(b => b[1])) - 4 - (o.air || 0), low = Math.max(hh * k, ...boxes.map(b => b[1] + b[3])) + 4 + (o.air || 0), dn = f(-top), move = d => d.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, c, x, y) => `${c}${x} ${f(+y + dn)}`);
    return { m: 'draw', geo: { W, H: Math.ceil(low - top), els: els.map(e => (e.d ? { ...e, d: move(e.d) } : { ...e, y: f(e.y + dn) })), alt: o.alt, ...(tight ? { tight } : {}), px: { k, dn, lines: S.map((_, i) => lines[P.length + i].map(p => [p[0], p[1] + dn])) } } };
  },
  // Triangles rectangles à côtés connus : pied de la hauteur, hauteur, côté penché
  TRIP: [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [1.5, 2, 2.5], [2, 1.5, 2.5], [3, 4, 5], [4.5, 6, 7.5], [2.5, 6, 6.5]],
  // Triangle ABC de base [BC] : o = { b base, x pied de la hauteur depuis B (négatif : hors du triangle), h hauteur, c côté [AB], u unité, names, side: côté écrit }
  triFig(o) {
    const { b, x, h, c } = o, t = v => `${this._v(v)} ${o.u}`, A = [x, -h], H = [x, 0], right = x === 0, far = x < 0 ? [0, 0] : x > b ? [b, 0] : null, segs = [];
    if (far) segs.push({ a: far, b: H, c: 'gd' }); if (!right) segs.push({ a: A, b: H, c: 'gh', t: o.bare ? '' : t(h) });
    return this.lay({ poly: [[0, 0], A, [b, 0]], edge: o.bare ? {} : { 2: t(b), ...(right ? { 0: t(h), ...(o.side ? { 1: t(c) } : {}) } : o.side ? { 0: t(c) } : {}) }, segs, sq: [[H, right || x > 0 ? [b, 0] : [0, 0], A]], pts: o.names ? [['B', [0, 0]], ['A', A], ['C', [b, 0]], ...(right ? [] : [['H', H]])] : [], rot: o.rot, flip: o.flip, both: !!far, bw: o.bw || 190, bh: o.bh || (far ? 108 : 96),
      alt: o.alt || `Triangle${right ? ' rectangle' : ''}. Base : ${t(b)}. Hauteur : ${t(h)}${far ? ', en dehors du triangle' : ''}.${o.side ? ` Autre côté : ${t(c)}.` : ''}` });
  },
  // Parallélogramme ABCD : o = { b base, h hauteur, x décalage du haut, c côté penché, u, side }
  parFig(o) {
    const { b, h, x, c } = o, t = v => `${this._v(v)} ${o.u}`, p = o.at === undefined ? x : o.at;
    return this.lay({ poly: [[0, 0], [x, -h], [b + x, -h], [b, 0]], edge: { 3: t(b), ...(o.side ? { 0: t(c) } : {}) }, segs: [...(p > b ? [{ a: [b, 0], b: [p, 0], c: 'gd' }] : []), { a: [p, -h], b: [p, 0], c: 'gh', t: t(h) }], sq: [[[p, 0], p < b ? [b, 0] : [0, 0], [p, -h]]], rot: o.rot, flip: o.flip, bw: o.bw || 200, bh: o.bh || 88, pts: o.names ? [['A', [0, 0]], ['D', [x, -h]], ['C', [b + x, -h]], ['B', [b, 0]]] : [],
      alt: `Parallélogramme. Base : ${t(b)}. Hauteur : ${t(h)}.${o.side ? ` Autre côté : ${t(c)}.` : ''}` });
  },
  // Relance un tirage tant qu'un texte manque de place
  _fit(make) { for (let i = 0; i < 400; i++) { const q = make(); if (q && !(q.figure && q.figure.geo.tight)) return q; } return make(); },
  _rot() { return this._p([0, 0, 0, 180, 90, -90, 20, -25, 155]); },
  _kind() { return this._p(['in', 'in', 'in', 'in', 'in', 'out', 'out', 'out', 'right', 'right']); },
  _tri(k = this._kind()) { for (;;) { const [x0, h, c] = this._p(this.TRIP), b = k === 'right' ? x0 : k === 'in' ? this._int(Math.ceil(x0 + h / 3), Math.ceil(x0 + 1.4 * h)) : this._int(Math.ceil(h / 2), Math.ceil(1.6 * h)), x = k === 'right' ? 0 : k === 'in' ? x0 : -x0; if (new Set([b, h, c]).size < 3 || b < 2 || b > 26 || (k === 'out' && x0 > 1.2 * b)) continue; return { b, h, c, x, k }; } },
  _par() { for (;;) { const [x, h, c] = this._p(this.TRIP), b = this._int(Math.ceil(Math.max(x + 1, 0.8 * h)), Math.ceil(x + 2 * h)); if (new Set([b, h, c]).size < 3 || b > 26 || b + x > 3.6 * h) continue; return { b, h, c, x }; } },
  // Demi-disque ou disque dans un carré, couronne, cadre
  _circ(cx, cy, r) { return `M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`; },
  hole(t, s = 92) { const x = 150 - s / 2; return { m: 'draw', geo: { W: 300, H: s + 34, els: [{ c: 'gs', d: `M${x} 6h${s}v${s}h${-s}z` }, { c: 'gs gw', d: this._circ(150, 6 + s / 2, s / 2) }, { t, x: 150, y: s + 26, a: 'middle' }], alt: `Un carré de ${t} de côté. On a retiré le disque qui touche les quatre côtés.` } }; },
  ring(R, r, u) { const K = 48, q = Math.round(K * r / R), t = v => `${v} ${u}`, cy = 56; return { m: 'draw', geo: { W: 300, H: 112, els: [{ c: 'gs', d: this._circ(150, cy, K) }, { c: 'gs gw', d: this._circ(150, cy, q) }, { c: 'gk', d: `M150 ${cy}L${150 + q} ${cy}` }, { c: 'gk', d: `M150 ${cy}L${f1(150 - K * 0.8)} ${f1(cy - K * 0.6)}` }, { c: 'gd', d: `M${150 + q} ${cy}L206 ${cy}` }, { t: t(r), x: 210, y: cy + 5, a: 'start' }, { t: t(R), x: 102, y: cy - 34, a: 'end' }], alt: `Un grand disque de ${t(R)} de rayon. On a retiré un petit disque de même centre, de ${t(r)} de rayon.` } }; function f1(v) { return Math.round(v * 10) / 10; } },
  frame(L, l, e, u) { const t = v => `${this._v(v)} ${u}`, s = Math.min(150 / L, 74 / l), g = 15, w = Math.round(L * s), h = Math.round(l * s), x = 150 - w / 2; return { m: 'draw', geo: { W: 300, H: h + 2 * g + 12, els: [{ c: 'gs', d: `M${x - g} 6h${w + 2 * g}v${h + 2 * g}h${-w - 2 * g}z` }, { c: 'gs gw', d: `M${x} ${6 + g}h${w}v${h}h${-w}z` }, { t: t(L), x: 150, y: 6 + g + 18, a: 'middle' }, { t: t(l), x: x + 6, y: 6 + g + h / 2 + 12, a: 'start' }, { c: 'gk', d: `M${x + w} ${6 + g + h / 2}h${g}` }, { t: t(e), x: x + w + g + 6, y: 6 + g + h / 2 + 5, a: 'start' }], alt: `Un rectangle de ${t(L)} sur ${t(l)}, entouré d’une bande de ${t(e)} de large.` } }; },
  // Disque découpé en parts égales, puis parts rangées tête-bêche
  slices(n = 12) {
    const f = v => Math.round(v * 10) / 10, r = 42, a = 2 * Math.PI / n, els = [], cx = 52, cy = 54, sec = (x, y, th, on) => els.push({ c: 'gp' + (on ? ' on' : ''), d: `M${f(x)} ${f(y)}L${f(x + r * Math.cos(th - a / 2))} ${f(y + r * Math.sin(th - a / 2))}A${r} ${r} 0 0 1 ${f(x + r * Math.cos(th + a / 2))} ${f(y + r * Math.sin(th + a / 2))}z` });
    for (let i = 0; i < n; i++) sec(cx, cy, i * a + a / 2, i >= n / 2);
    const s = r * Math.sin(a / 2), x0 = 144; for (let i = 0; i < n; i++) sec(x0 + s * (i + 1), i % 2 ? cy + r / 2 : cy - r / 2, i % 2 ? -Math.PI / 2 : Math.PI / 2, i % 2);
    els.push({ t: 'π × r', x: f(x0 + s * (n / 2 + 0.5)), y: 96, a: 'middle' }, { t: 'r', x: 134, y: cy + 5, a: 'middle' }); return { m: 'draw', geo: { W: 300, H: 104, els, alt: `Un disque découpé en ${n} parts égales. Les parts sont rangées tête-bêche : elles forment presque un parallélogramme.` } };
  },

  // ---------- av8 : aire d'un triangle ----------
  a8() {
    const K = this._kind(); return this._fit(() => { const u = this._p(['cm', 'm', 'mm']), T = this._tri(K), { b, h, c, k } = T, S = b * h / 2, side = k !== 'right' || Math.random() < 0.6;
      return { ...this._num('Quelle est l’aire de ce triangle ?', S, [b * h, b * c / 2, k === 'right' ? c * h / 2 : b + h], `${k === 'right' ? 'Les deux côtés de l’angle droit sont une base et la hauteur' : `La base mesure ${this._v(b)} ${u} et la hauteur ${this._v(h)} ${u}`} : ${this._v(b)} × ${this._v(h)} ÷ 2 = ${this._v(S)}.`, 'Multiplie la base par la hauteur, puis divise par 2.', u + '²'), figure: this.triFig({ ...T, u, side, rot: this._rot(), flip: Math.random() < 0.5 }) }; });
  },
  b8() {
    for (;;) { const [who, A, B, mat, P] = this._p([['Une voile triangulaire', [3, 8], [5, 11], 'Le tissu', [14, 38]], ['Un massif de fleurs triangulaire', [4, 9], [3, 8], 'La terre', [6, 18]], ['Le haut d’un mur est un triangle : il', [6, 12], [2, 5], 'La peinture', [4, 9]], ['Un toit de cabane triangulaire', [3, 6], [2, 5], 'Le bois', [21, 45]]]), b = this._int(...A), h = this._int(...B), R = b * h, S = R / 2, p = this._int(...P); if (S % 1 || b === h || S === p) continue;
      const long = `${who} a une base de ${b} m et une hauteur de ${h} m. ${mat} coûte ${p} € par m².`, last = this._num(`${long} Combien faut-il payer ?`, S * p, [R * p, S + p, (S + 1) * p], `${S} × ${p} = ${this._v(S * p)}`, 'Multiplie l’aire par le prix d’un mètre carré.', '€');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Quelle est l’aire d’un rectangle de ${b} m sur ${h} m ?`, R, [2 * (b + h), b + h, R * 2], `${b} × ${h} = ${R}`, 'Multiplie la longueur par la largeur.', 'm²'),
        this._stepNum('Quelle est l’aire du triangle ?', S, [R, 2 * R, S + 2], `La moitié du rectangle : ${R} ÷ 2 = ${S}`, 'Compare le triangle au rectangle de même base et de même hauteur.', 'm²'),
        this._stepNum(`L’aire est ${S} m². Combien faut-il payer, à ${p} € par m² ?`, S * p, [R * p, S + p, (S + 1) * p], last.explain, 'Multiplie l’aire par le prix d’un mètre carré.', '€')] }; }
  },
  c8() {
    const K = this._p(['in', 'in', 'out']); return this._fit(() => { const T = this._tri(K), { b, h, c } = T, u = this._p(['cm', 'm']), v = x => this._v(x);
      return { ...LitKit._q('Quel calcul donne l’aire de ce triangle ?', `${v(b)} × ${v(h)} ÷ 2`, [`${v(b)} × ${v(h)}`, `${v(b)} × ${v(c)} ÷ 2`, `${v(c)} × ${v(h)} ÷ 2`], `La hauteur est perpendiculaire à la base : elle mesure ${v(h)} ${u}. La mesure ${v(c)} ${u} est celle d’un côté : elle ne sert pas.`), figure: this.triFig({ ...T, u, side: true, rot: this._rot(), flip: Math.random() < 0.5 }) }; });
  },
  d8() {
    for (;;) { const b = this._int(4, 24), h = this._int(3, 20), S = b * h / 2, u = this._p(['cm', 'm']), k = Math.random() < 0.5, [g, r] = k ? [b, h] : [h, b]; if (b === h || S % 1 || S / g === r) continue;
      return this._num(`Un triangle a une aire de ${S} ${u}². Sa ${k ? 'base' : 'hauteur'} mesure ${g} ${u}. Combien mesure sa ${k ? 'hauteur' : 'base'} ?`, r, [S / g, S - g, 2 * S - g], `Le rectangle de même base et de même hauteur a une aire double : 2 × ${S} = ${2 * S}. Puis ${2 * S} ÷ ${g} = ${r}.`, 'Pense d’abord au rectangle, deux fois plus grand.', u); }
  },
  // Médiane
  e8() {
    const u = this._p(['cm', 'm']), m = this._int(0, 2);
    if (m < 2) { const s = this._int(7, 45), S = 2 * s, v = m ? s : S; return this._fit(() => { const b = 10, x = this._p([2, 3, 7, 8]), h = this._p([5, 6, 7]);
      return { ...this._num(`M est le milieu de [BC]. L’aire du triangle ${m ? 'ABM' : 'ABC'} est ${v} ${u}². Quelle est l’aire du triangle ${m ? 'ABC' : 'ABM'} ?`, m ? S : s, m ? [s, 3 * s, 4 * s] : [S, S / 4, 2 * S], m ? `[AM] est une médiane : les triangles ABM et ACM ont la même aire. 2 × ${s} = ${S}` : `[AM] est une médiane : elle partage ABC en deux triangles de même aire. ${S} ÷ 2 = ${s}`, 'La médiane partage le triangle en deux aires égales.', u + '²'),
        figure: this.lay({ poly: [[0, 0], [x, -h], [b, 0]], segs: [{ a: [x, -h], b: [5, 0], c: 'gh' }, { a: [0, 0], b: [5, 0], c: 'gz', n: 2 }, { a: [5, 0], b: [b, 0], c: 'gz', n: 2 }], pts: [['B', [0, 0]], ['A', [x, -h]], ['C', [b, 0]], ['M', [5, 0]]], bw: 190, bh: 84, rot: this._p([0, 0, 180, 15, -20]), alt: 'Triangle ABC. M est le milieu de [BC]. Le segment [AM] est tracé.' }) }; }); }
    const b = 2 * this._int(2, 10), h = 2 * this._int(2, 9), S = b * h / 4; if (b === h) return this.e8();
    return this._num(`Dans le triangle ABC, le côté [BC] mesure ${b} ${u} et la hauteur [AH] mesure ${h} ${u}. M est le milieu de [BC]. Quelle est l’aire du triangle ABM ?`, S, [2 * S, 4 * S, S / 2], `Aire de ABC : ${b} × ${h} ÷ 2 = ${2 * S}. La médiane [AM] la partage en deux : ${2 * S} ÷ 2 = ${this._v(S)}.`, 'Calcule l’aire de ABC, puis pense à la médiane.', u + '²');
  },

  // ---------- av9 : aire d'un parallélogramme ----------
  a9() {
    return this._fit(() => { const u = this._p(['cm', 'm', 'mm']), T = this._par(), { b, h, c } = T, S = b * h;
      return { ...this._num('Quelle est l’aire de ce parallélogramme ?', S, [b * c, S / 2, 2 * (b + c)], `Je multiplie la base par la hauteur : ${this._v(b)} × ${this._v(h)} = ${this._v(S)}.`, 'Multiplie la base par la hauteur.', u + '²'), figure: this.parFig({ ...T, u, side: Math.random() < 0.8, rot: this._rot(), flip: Math.random() < 0.5 }) }; });
  },
  b9() {
    for (;;) { const [one, many, mat, B, H, P] = this._p([['Une place de parking', 'places', 'Le goudron', [5], [2.2, 2.4, 2.5, 2.6], [12, 30]], ['Une dalle de terrasse', 'dalles', 'La pierre', [0.5, 0.8], [0.4, 0.5, 0.6], [35, 60]], ['Un panneau de façade', 'panneaux', 'Le bois', [2, 2.5, 3], [0.6, 0.8, 1.2], [20, 48]], ['Une voile d’ombrage', 'voiles', 'La toile', [3, 4, 5], [2, 2.5, 3.5], [15, 40]]]), b = this._p(B), h = this._p(H), n = 5 * this._int(2, 10), p = this._int(...P), S = this._r(b * h), T = this._r(S * n), v = x => this._v(x); if (b === h || T % 1 || T === n) continue;
      const long = `${one} est un parallélogramme de base ${v(b)} m et de hauteur ${v(h)} m. Il en faut ${n}. ${mat} coûte ${p} € par m².`, last = this._num(`${long} Quel est le prix total ?`, T * p, [S * p, n * p, T * p / 2], `${v(T)} × ${p} = ${v(T * p)}`, 'Multiplie l’aire totale par le prix d’un mètre carré.', '€');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Quelle est l’aire d’un${many === 'panneaux' ? '' : 'e'} seul${many === 'panneaux' ? '' : 'e'} de ces ${many} ?`, S, [S / 2, b + h, 2 * (b + h)], `${v(b)} × ${v(h)} = ${v(S)}`, 'Multiplie la base par la hauteur.', 'm²'),
        this._stepNum(`Quelle est l’aire des ${n} ${many} ?`, T, [S + n, T / 2, T * 10], `${n} × ${v(S)} = ${v(T)}`, 'Multiplie par le nombre de morceaux.', 'm²'),
        this._stepNum(`L’aire totale est ${v(T)} m². Quel est le prix, à ${p} € par m² ?`, T * p, [T + p, T * p / 2, (T + 1) * p], last.explain, 'Multiplie l’aire totale par le prix d’un mètre carré.', '€')] }; }
  },
  c9() {
    return this._fit(() => { const T = this._par(), { b, h, c } = T, u = this._p(['cm', 'm']), v = x => this._v(x); if (this._r(b * h / 2) === this._r(b * c)) return this.c9();
      return { ...LitKit._q('Quel calcul donne l’aire de ce parallélogramme ?', `${v(b)} × ${v(h)}`, [`${v(b)} × ${v(c)}`, `${v(b)} × ${v(h)} ÷ 2`, `2 × (${v(b)} + ${v(c)})`], `La hauteur est perpendiculaire à la base : elle mesure ${v(h)} ${u}. Je multiplie la base par la hauteur.`), figure: this.parFig({ ...T, u, side: true, rot: this._rot(), flip: Math.random() < 0.5 }) }; });
  },
  // Retrouver une mesure : une division, ou deux bases du même parallélogramme
  d9() {
    const u = this._p(['cm', 'm']);
    if (Math.random() < 0.55) for (;;) { const b = this._int(4, 25), h = this._int(3, 18), S = b * h, k = Math.random() < 0.5, [g, r] = k ? [b, h] : [h, b]; if (b === h) continue; return this._num(`Un parallélogramme a une aire de ${S} ${u}². Sa ${k ? 'base' : 'hauteur'} mesure ${g} ${u}. Combien mesure sa ${k ? 'hauteur' : 'base'} ?`, r, [2 * S / g, S - g, S / 2 / g], `La base multipliée par la hauteur donne ${S}. Je divise : ${S} ÷ ${g} = ${r}.`, `Cherche le nombre qui, multiplié par ${g}, donne ${S}.`, u); }
    for (;;) { const a = this._int(6, 20), h = this._int(3, 14), c = this._int(4, 18), k = a * h / c; if (k % 1 || k > a || h > c || a === c || k === h) continue;   // une hauteur ne dépasse jamais l'autre côté
      return this._num(`ABCD est un parallélogramme. AB = ${a} ${u} et la hauteur liée à [AB] mesure ${h} ${u}. BC = ${c} ${u}. Combien mesure la hauteur liée à [BC] ?`, k, [h, a * h / 2 / c, a - c > 0 ? a - c : c - a], `L’aire est ${a} × ${h} = ${a * h}. Avec la base [BC] : ${a * h} ÷ ${c} = ${k}.`, 'Calcule l’aire, puis change de base.', u); }
  },
  // Rectangle, parallélogramme et triangle de même base et de même hauteur
  e9() {
    const u = this._p(['cm', 'm']), S = 2 * this._int(5, 40), m = this._int(0, 3), H = 'ont la même base et la même hauteur.', q = (p, v, w, e) => this._num(p, v, w, e, 'Le triangle est la moitié du parallélogramme.', u + '²');
    if (m === 0) return q(`Un triangle et un parallélogramme ${H} L’aire du triangle est ${S} ${u}². Quelle est l’aire du parallélogramme ?`, 2 * S, [S, S / 2, 4 * S], `L’aire du parallélogramme est le double de celle du triangle : 2 × ${S} = ${2 * S}.`);
    if (m === 1) return q(`Un triangle et un parallélogramme ${H} L’aire du parallélogramme est ${S} ${u}². Quelle est l’aire du triangle ?`, S / 2, [S, 2 * S, S / 4], `L’aire du triangle est la moitié de celle du parallélogramme : ${S} ÷ 2 = ${S / 2}.`);
    if (m === 2) return q(`ABCD est un parallélogramme. L’aire du triangle ABC est ${S} ${u}². Quelle est l’aire de ABCD ?`, 2 * S, [S, 3 * S, 4 * S], `La diagonale [AC] partage ABCD en deux triangles de même base et de même hauteur : 2 × ${S} = ${2 * S}.`);
    const b = this._int(4, 14), h = this._int(3, 12), c = h + this._int(1, 5); if (b === h) return this.e9();
    const o = [`Rectangle : ${b} ${u} sur ${h} ${u}`, `Rectangle : ${b} ${u} sur ${c} ${u}`, `Carré : ${b} ${u}`, `Rectangle : ${b * 2} ${u} sur ${h} ${u}`]; if (b === c) return this.e9();
    return LitKit._q(`Un parallélogramme a une base de ${b} ${u} et une hauteur de ${h} ${u}. Ses autres côtés mesurent ${c} ${u}. Quelle figure a la même aire ?`, o[0], o.slice(1), `L’aire du parallélogramme est ${b} × ${h} = ${b * h}. C’est l’aire du rectangle de même base et de même hauteur.`);
  },

  // ---------- av10 : aire d'un disque ----------
  _pi(v) { return Math.round(Math.PI * v); },
  a10() {
    const [t, u, vs, rd] = this._p([['Une pizza', 'cm', [12, 13, 14, 16, 17], 1], ['Une table ronde', 'cm', [90, 100, 110, 130], 0], ['Un bassin rond', 'm', [3, 4, 5, 6], 1], ['Une piste de cirque', 'm', [12, 13, 14], 0], ['Un tapis rond', 'cm', [60, 70, 75, 80], 1], ['Une pièce de monnaie', 'mm', [18, 20, 22, 24, 26], 0], ['Un jeton rond', 'mm', [11, 15, 19], 1], ['Un cadran d’horloge', 'cm', [22, 28, 32, 36], 0], ['Une assiette', 'cm', [19, 21, 25, 27], 0], ['Une clairière ronde', 'm', [35, 40, 45], 1]]), x = this._p(vs), r = rd ? x : x / 2, R = this._pi(r * r), v = y => this._v(y);
    return { ...this._num(`${t} a un ${rd ? 'rayon' : 'diamètre'} de ${x} ${u}. Quelle est son aire ? Arrondis à l’unité.`, R, rd ? [this._pi(2 * r), this._pi(4 * r * r), this._pi(r)] : [this._pi(4 * r * r), this._pi(2 * r), this._pi(r)], `${rd ? '' : `Rayon : ${x} ÷ 2 = ${v(r)}. `}π × ${v(r)} × ${v(r)} ≈ ${v(Math.round(Math.PI * r * r * 100) / 100)}. L’arrondi est ${v(R)}.`, rd ? 'Multiplie π par le rayon, deux fois.' : 'Commence par le rayon : la moitié du diamètre.', u + '²'), calc: true };
  },
  b10() {
    const [who, mat, ds, P] = this._p([['Un bassin rond', 'La bâche', [5, 6, 7, 8, 9], [6, 14]], ['Une scène ronde', 'Le parquet', [6, 8, 10, 12], [22, 40]], ['Une pelouse ronde', 'Le gazon', [14, 16, 18, 20], [3, 9]], ['Une terrasse ronde', 'Le carrelage', [4, 5, 7], [25, 45]]]), D = this._p(ds), r = D / 2, S = this._pi(r * r), p = this._int(...P), v = x => this._v(x), long = `${who} a un diamètre de ${D} m. ${mat} coûte ${p} € par m². On arrondit l’aire à l’unité.`;
    const last = this._num(`${long} Quel est le prix ?`, S * p, [this._pi(D) * p, this._pi(D * D) * p, S + p], `${S} × ${p} = ${v(S * p)}`, 'Multiplie l’aire arrondie par le prix d’un mètre carré.', '€');
    return { ...last, write: undefined, long, calc: true, subs: [
      this._stepNum('Quel est le rayon ?', r, [D, 2 * D, r / 2], `${D} ÷ 2 = ${v(r)}`, 'Le rayon est la moitié du diamètre.', 'm'),
      this._stepNum(`Le rayon est ${v(r)} m. Quelle est l’aire, arrondie à l’unité ?`, S, [this._pi(D), this._pi(D * D), this._pi(r)], `π × ${v(r)} × ${v(r)} ≈ ${v(Math.round(Math.PI * r * r * 100) / 100)}, soit environ ${S}`, 'Multiplie π par le rayon, deux fois.', 'm²'),
      this._stepNum(`On prend ${S} m². Quel est le prix, à ${p} € par m² ?`, S * p, [S + p, (S + 1) * p, S * p / 2], last.explain, 'Multiplie l’aire par le prix d’un mètre carré.', '€')] };
  },
  c10() {
    const u = this._p(['cm', 'm', 'mm']), rd = Math.random() < 0.6, r = this._int(3, 12), x = rd ? r : 2 * r;
    return { ...LitKit._q('Quelle est la valeur exacte de l’aire de ce disque ?', `${r * r}π ${u}²`, [`${2 * r}π ${u}²`, `${4 * r * r}π ${u}²`, `${r}π ${u}²`], `${rd ? '' : `Le rayon est la moitié du diamètre : ${r} ${u}. `}π × ${r} × ${r} = ${r * r}π`), figure: this.disc(rd ? { r: `${x} ${u}`, R: 46 } : { d: `${x} ${u}`, R: 46 }) };
  },
  d10() {
    const rd = Math.random() < 0.5, r = this._int(3, 20), x = rd ? r : 2 * r, [w, u] = this._p([['Un disque', 'cm'], ['Un miroir rond', 'cm'], ['Une cible ronde', 'cm'], ['Un étang rond', 'm'], ['Un bouton rond', 'mm']]);
    return LitKit._q(`${w} a un ${rd ? 'rayon' : 'diamètre'} de ${x} ${u}. Quel calcul donne son aire ?`, `π × ${r}²`, [`π × ${2 * r}²`, `2 × π × ${r}`, `π × ${r}`], `${rd ? 'Le rayon est donné' : `Le rayon est ${x} ÷ 2 = ${r}`}. Je multiplie π par le carré du rayon. Le calcul 2 × π × ${r} donne le périmètre.`);
  },
  // Demi-disque, quart de disque, retour au rayon
  e10() {
    const m = this._int(0, 2), v = y => this._v(y); if (m === 0) { const r = this._int(3, 12), u = this._p(['cm', 'm']); return this._num(`L’aire d’un disque est ${r * r}π ${u}². Quel est son rayon ?`, r, [r * r / 2, 2 * r, r * r], `L’aire est π × r × r. Or ${r} × ${r} = ${r * r}, donc le rayon est ${r} ${u}.`, 'Cherche un nombre multiplié par lui-même.', u); }
    const half = m === 1, [t, u, vs] = this._p(half ? [['Un tapis', 'cm', [40, 50, 60]], ['Une scène', 'm', [5, 7, 9]], ['Un éventail', 'cm', [17, 19, 21, 23]], ['Une fenêtre', 'cm', [45, 55, 65]]] : [['Un massif de fleurs', 'm', [3, 4, 6]], ['Une étagère d’angle', 'cm', [25, 30, 35]], ['Une part de tarte', 'cm', [12, 13, 15]], ['Un arrosage d’angle', 'm', [8, 9, 10, 11]]]), r = this._p(vs), k = half ? 2 : 4, S = this._pi(r * r / k);
    return { ...this._num(`${t} a la forme d’un ${half ? 'demi-disque' : 'quart de disque'} de ${r} ${u} de rayon. Quelle est son aire ? Arrondis à l’unité.`, S, [this._pi(r * r), this._pi(half ? r : r * r / 2), this._pi(half ? r * r / 4 : 2 * r)], `Je divise l’aire du disque par ${k} : π × ${r} × ${r} ÷ ${k} ≈ ${v(Math.round(Math.PI * r * r / k * 100) / 100)}. L’arrondi est ${v(S)}.`, `Calcule l’aire du disque entier, puis divise par ${k}.`, u + '²'), calc: true };
  },

  // ---------- av11 : aire d'une figure composée ----------
  house(W, H, h, u, o = {}) { const t = v => `${this._v(v)} ${u}`, m = o.m === undefined ? W / 2 : o.m; return this.lay({ poly: [[0, 0], [0, -H], [m, -H - h], [W, -H], [W, 0]], edge: { 4: t(W), 0: t(H) }, segs: [{ a: [0, -H], b: [W, -H], c: 'gd' }, { a: [m, -H - h], b: [m, -H], c: 'gh', t: t(h) }], sq: [[[0, 0], [0, -H], [W, 0]], [[m, -H], [W, -H], [m, -H - h]]], bw: 180, bh: o.bh || 104, alt: `Un rectangle de ${t(W)} sur ${t(H)}, surmonté d’un triangle de même base. Hauteur du triangle : ${t(h)}.` }); },
  clip(W, H, p, q, u, bh) { const t = v => `${this._v(v)} ${u}`; return this.lay({ poly: [[0, 0], [0, -H], [W - p, -H], [W, q - H], [W, 0]], edge: { 4: t(W), 0: t(H) }, segs: [{ a: [W - p, -H], b: [W, -H], c: 'gd', t: t(p), side: 1 }, { a: [W, -H], b: [W, q - H], c: 'gd', t: t(q), side: 1 }], sq: [[[0, 0], [0, -H], [W, 0]], [[W, -H], [W - p, -H], [W, q - H]]], bw: 180, bh: bh || 92, alt: `Un rectangle de ${t(W)} sur ${t(H)}. On a retiré dans un coin un triangle rectangle. Côtés de son angle droit : ${t(p)} et ${t(q)}.` }); },
  ell(W, H, a, b, u, bh) { const t = v => `${this._v(v)} ${u}`; return this.lay({ poly: [[0, 0], [0, -H], [a, -H], [a, -b], [W, -b], [W, 0]], edge: { 5: t(W), 0: t(H), 1: t(a), 4: t(b) }, sq: [[[0, 0], [0, -H], [W, 0]], [[0, -H], [0, 0], [a, -H]], [[W, 0], [0, 0], [W, -b]], [[W, -b], [W, 0], [a, -b]]], bw: 180, bh: bh || 92, alt: `Figure en L, angles droits. En bas : ${t(W)}. À gauche : ${t(H)}. En haut : ${t(a)}. À droite : ${t(b)}.` }); },
  trap(B, b, h, u) { const t = v => `${this._v(v)} ${u}`; return this.lay({ poly: [[0, 0], [0, -h], [b, -h], [B, 0]], edge: { 3: t(B), 1: t(b), 0: t(h) }, segs: [{ a: [b, -h], b: [b, 0], c: 'gd' }], sq: [[[0, 0], [0, -h], [B, 0]], [[0, -h], [0, 0], [b, -h]]], bw: 180, bh: 88, alt: `Figure formée d’un rectangle et d’un triangle rectangle. En bas : ${t(B)}. En haut : ${t(b)}. Hauteur : ${t(h)}.` }); },
  a11() {
    return this._fit(() => { const s = this._int(0, 2), u = this._p(['m', 'cm']), v = x => this._v(x), Q = (S, w, e, n, figure) => ({ ...this._num('Quelle est l’aire de cette figure ?', S, w, e, n, u + '²'), figure });
      if (s === 0) { const W = 2 * this._int(4, 7), H = this._int(3, 6), h = this._int(4, 7); if (h === H || W === H || W === h) return null; const S = W * H + W * h / 2; return Q(S, [W * H + W * h, W * H, W * (H + h) / 2], `Rectangle : ${W} × ${H} = ${W * H}. Triangle : ${W} × ${h} ÷ 2 = ${W * h / 2}. Total : ${W * H} + ${W * h / 2} = ${S}.`, 'Ajoute l’aire du rectangle et celle du triangle.', this.house(W, H, h, u, { bh: 116, m: this._p([W / 2, W / 2, 2, W - 2]) })); }
      if (s === 1) { const W = this._int(8, 15), H = this._int(6, 10), p = this._int(3, 6), q = this._int(3, 5), R = W * H, t = p * q / 2, S = R - t; if (W <= H || p === q || p > W - 3 || q > H - 2) return null; return Q(S, [R - 2 * t, R, R + t], `Rectangle entier : ${W} × ${H} = ${R}. Triangle retiré : ${p} × ${q} ÷ 2 = ${v(t)}. Reste : ${R} − ${v(t)} = ${v(S)}.`, 'Complète le rectangle, puis retire le triangle.', this.clip(W, H, p, q, u)); }
      const W = this._int(8, 14), H = this._int(6, 11), a = this._int(3, W - 4), b = this._int(2, H - 3), S = a * H + (W - a) * b; if (new Set([W, H, a, b]).size < 4) return null;
      return Q(S, [a * H + W * b, W * H, W * b + a * (H - b) + a], `Je découpe en deux rectangles : ${a} × ${H} = ${a * H} et ${W - a} × ${b} = ${(W - a) * b}. Total : ${a * H} + ${(W - a) * b} = ${S}.`, 'Découpe en deux rectangles, sans rien compter deux fois.', this.ell(W, H, a, b, u)); });
  },
  // Avec un disque ou un demi-disque
  b11() {
    const v = x => this._v(x), t = x => `${v(x)} ${u}`; let u;
    if (Math.random() < 0.5) { const [who, w, A, B] = this._p([['Une fenêtre', 'dm', [6, 8, 10], [9, 11, 12, 14]], ['Une porte', 'dm', [8, 10], [15, 17, 18]], ['Une enseigne', 'cm', [40, 60], [50, 65, 70]], ['Un tapis', 'dm', [12, 14], [15, 16, 18]]]); u = w; const D = this._p(A), H = this._p(B), r = D / 2, S = D * H, d = this._pi(r * r / 2), T = S + d, long = `${who} est formée d’un rectangle de ${t(D)} sur ${t(H)} et d’un demi-disque.`.replace(/(Un tapis) est formée/, '$1 est formé'), last = this._num(`${long} Quelle est son aire, arrondie à l’unité ?`, T, [S + this._pi(r * r), S, S + this._pi(r)], `${v(S)} + ${v(d)} = ${v(T)}`, 'Ajoute les deux aires.', u + '²');
      return { ...last, write: undefined, calc: true, long, figure: this.arch(D, H, t(D), t(H), { bh: 92 }), subs: [
        this._stepNum('Quelle est l’aire du rectangle ?', S, [2 * (D + H), D + H, S / 2], `${D} × ${H} = ${v(S)}`, 'Multiplie la longueur par la largeur.', u + '²'),
        this._stepNum('Quelle est l’aire du demi-disque, arrondie à l’unité ?', d, [this._pi(r * r), this._pi(D * D / 2), this._pi(r)], `Rayon ${r} : π × ${r} × ${r} ÷ 2 ≈ ${v(Math.round(Math.PI * r * r / 2 * 100) / 100)}`, 'Cherche le rayon, puis prends la moitié du disque.', u + '²'),
        this._stepNum('Quelle est l’aire totale, environ ?', T, [S - d, T + d, S], last.explain, 'Ajoute les deux aires.', u + '²')] }; }
    u = 'cm'; const c = 2 * this._int(4, 15), r = c / 2, S = c * c, d = this._pi(r * r), T = S - d, [w, one] = this._p([['une plaque carrée', 'plaque'], ['une planche carrée', 'planche'], ['un tissu carré', 'tissu'], ['un carton carré', 'carton']]), long = `Dans ${w} de ${c} cm de côté, on découpe le plus grand disque possible.`, last = this._num(`${long} Quelle aire reste-t-il, arrondie à l’unité ?`, T, [d, S - this._pi(c), T / 2], `${v(S)} − ${v(d)} = ${v(T)}`, 'Retire le disque du carré.', 'cm²');
    return { ...last, write: undefined, calc: true, long, figure: this.hole(`${c} cm`, 84), subs: [
      this._stepNum(`Quelle est l’aire ${one === 'plaque' || one === 'planche' ? 'de la' : 'du'} ${one} ?`, S, [4 * c, 2 * c, S / 2], `${c} × ${c} = ${v(S)}`, 'Multiplie le côté par lui-même.', 'cm²'),
      this._stepNum('Quelle est l’aire du disque, arrondie à l’unité ?', d, [this._pi(S), this._pi(c), this._pi(r)], `Rayon ${r} : π × ${r} × ${r} ≈ ${v(Math.round(Math.PI * r * r * 100) / 100)}`, 'Le diamètre du disque est le côté du carré.', 'cm²'),
      this._stepNum('Quelle aire reste-t-il, environ ?', T, [S + d, d, T / 2], last.explain, 'Retire le disque du carré.', 'cm²')] };
  },
  c11() {
    return this._fit(() => { const s = this._int(0, 2), u = this._p(['cm', 'm']), t = x => `${x} ${u}`, Q = (g, w, e, figure) => ({ ...LitKit._q('Quel calcul donne l’aire de cette figure ?', g, w, e), figure });
      if (s === 0) { const D = 2 * this._int(2, 6), r = D / 2, H = D + this._int(1, 7); return Q(`${D} × ${H} + π × ${r}² ÷ 2`, [`${D} × ${H} + π × ${r}²`, `${D} × ${H} + π × ${D}² ÷ 2`, `${D} + 2 × ${H} + π × ${r}`], `J’ajoute le rectangle et la moitié d’un disque de rayon ${r}.`, this.arch(D, H, t(D), t(H), { bh: 100 })); }
      if (s === 1) { const c = 2 * this._int(3, 10), r = c / 2; return Q(`${c}² − π × ${r}²`, [`${c}² − π × ${c}²`, `${c}² + π × ${r}²`, `4 × ${c} − 2 × π × ${r}`], `Je retire du carré un disque de rayon ${r}.`, this.hole(t(c), 84)); }
      const W = 2 * this._int(4, 7), H = this._int(3, 6), h = this._int(4, 7); if (h === H || W === H || W === h) return null; return Q(`${W} × ${H} + ${W} × ${h} ÷ 2`, [`${W} × ${H} + ${W} × ${h}`, `${W} × ${H} × ${h} ÷ 2`, `${W} + ${H} + ${h}`], 'J’ajoute le rectangle et le triangle posé dessus.', this.house(W, H, h, u, { bh: 116, m: this._p([W / 2, 2, W - 2]) })); });
  },
  // Bande autour d'un rectangle
  d11() {
    for (;;) { const [who, sur, u, A, B, E] = this._p([['Une piscine', 'une plage de carrelage', 'm', [8, 15], [4, 7], [1, 2, 3]], ['Un jardin', 'une allée', 'm', [9, 20], [5, 8], [1, 2]], ['Une photo', 'un cadre', 'cm', [15, 24], [10, 14], [2, 3, 4]], ['Un tableau', 'une bordure', 'cm', [40, 70], [25, 38], [3, 4, 5]]]), L = this._int(...A), l = this._int(...B), e = this._p(E), G = (L + 2 * e) * (l + 2 * e), P = L * l, S = G - P; if (new Set([L, l, e]).size < 3) continue;
      return { ...this._num(`${who} mesure ${L} ${u} sur ${l} ${u}. Tout autour, il y a ${sur} de ${e} ${u} de large. Quelle est l’aire de cette bande ?`, S, [(L + e) * (l + e) - P, 2 * (L + l) * e, G], `Grand rectangle : ${L + 2 * e} × ${l + 2 * e} = ${this._v(G)}. Petit rectangle : ${L} × ${l} = ${this._v(P)}. Bande : ${this._v(G)} − ${this._v(P)} = ${this._v(S)}.`, 'Calcule le grand rectangle, puis retire le petit.', u + '²'), figure: this.frame(L, l, e, u) }; }
  },
  // Couronne, ou figure à découper en rectangle et triangle
  e11() {
    const u = this._p(['cm', 'm']), v = x => this._v(x);
    if (Math.random() < 0.5) { const R = this._int(5, 14), r = this._int(2, R - 2), k = R * R - r * r, S = this._pi(k); return { ...this._num('On a retiré un petit disque dans un grand disque. Quelle est l’aire qui reste ? Arrondis à l’unité.', S, [this._pi((R - r) ** 2), this._pi(R * R), this._pi(R * R + r * r), this._pi(2 * (R - r))], `π × ${R} × ${R} − π × ${r} × ${r} = ${R * R}π − ${r * r}π = ${k}π. Une valeur approchée est ${v(S)}.`, 'Calcule l’aire du grand disque, puis retire le petit.', u + '²'), calc: true, figure: this.ring(R, r, u) }; }
    return this._fit(() => { const b = this._int(4, 10), d = this._int(3, 8), B = b + d, h = this._int(4, 9), S = b * h + d * h / 2; if (new Set([b, B, h, d]).size < 4) return null; return { ...this._num('Quelle est l’aire de cette figure ?', S, [B * h, b * h, b * h + d * h, b * h + B * h / 2], `Rectangle : ${b} × ${h} = ${b * h}. Base du triangle : ${B} − ${b} = ${d}. Triangle : ${d} × ${h} ÷ 2 = ${v(d * h / 2)}. Total : ${v(S)}.`, 'Découpe en un rectangle et un triangle.', u + '²'), figure: this.trap(B, b, h, u) }; });
  },

  // ---------- av12 : problèmes d'aires et d'unités ----------
  a12() {
    for (;;) { const [t, A, B] = this._p([['Une étagère', [8, 24], [20, 45]], ['Une banderole', [15, 48], [40, 90]], ['Une planche', [12, 30], [15, 35]], ['Un miroir', [11, 19], [45, 80]], ['Un couloir de jeu', [25, 60], [50, 95]]]), L = this._int(...A) / 10, l = 5 * this._int(Math.ceil(B[0] / 5), Math.floor(B[1] / 5)), c = this._r(L * 100), m2 = Math.random() < 0.5, S = this._r(m2 ? L * l / 100 : c * l), v = x => this._v(x); if (L % 1 === 0) continue;
      return this._num(`${t} rectangulaire mesure ${v(L)} m sur ${l} cm. Quelle est son aire, en ${m2 ? 'm²' : 'cm²'} ?`, S, m2 ? [L * l, S * 10, S / 10] : [L * l, L * l * 10, 2 * (c + l)], m2 ? `J’écris tout en mètres : ${l} cm = ${v(l / 100)} m. Puis ${v(L)} × ${v(l / 100)} = ${v(S)}.` : `J’écris tout en centimètres : ${v(L)} m = ${c} cm. Puis ${c} × ${l} = ${v(S)}.`, `Écris d’abord les deux longueurs en ${m2 ? 'mètres' : 'centimètres'}.`, m2 ? 'm²' : 'cm²'); }
  },
  // Carreler une pièce, ou peindre un mur percé d'une fenêtre
  b12() {
    const v = x => this._v(x);
    if (Math.random() < 0.5) for (;;) { const c = this._p([20, 25, 40, 50]), m = c / 100, L = this._int(4, 12) / 2, l = this._int(3, 8) / 2, S = this._r(L * l), k = this._r(m * m), n = this._r(S / k); if (L <= l || (L / m) % 1 || (l / m) % 1) continue;
      const [who, sol] = this._p([['Une cuisine', 'la cuisine'], ['Une salle de bains', 'la salle de bains'], ['Une entrée', 'l’entrée'], ['Une terrasse', 'la terrasse']]), long = `${who} rectangulaire mesure ${v(L)} m sur ${v(l)} m. On la recouvre de carreaux carrés de ${c} cm de côté.`, last = this._num(`${long} Combien faut-il de carreaux ?`, n, [n / 2, n * 10, n / 10], `${v(S)} ÷ ${v(k)} = ${v(n)}`, 'Divise l’aire de la pièce par celle d’un carreau.');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Quelle est l’aire de ${sol}, en m² ?`, S, [L + l, 2 * (L + l), S / 2], `${v(L)} × ${v(l)} = ${v(S)}`, 'Multiplie la longueur par la largeur.', 'm²'),
        this._stepNum('Quelle est l’aire d’un carreau, en m² ?', k, [k * 10, 4 * m, c * c], `${c} cm = ${v(m)} m, puis ${v(m)} × ${v(m)} = ${v(k)}`, 'Écris d’abord le côté en mètres.', 'm²'),
        this._stepNum(`Combien faut-il de carreaux de ${v(k)} m² pour ${v(S)} m² ?`, n, [n / 10, n * 10, n / 2], last.explain, 'Divise l’aire de la pièce par celle d’un carreau.')] }; }
    for (;;) { const L = this._int(4, 9), h = this._p([2.5, 3]), a = 10 * this._int(8, 15), b = this._p([1, 2]), S = L * h, w = this._r(a / 100 * b), R = this._r(S - w), [who, f] = this._p([['Un mur', 'une fenêtre'], ['Une façade', 'une porte'], ['Un mur de garage', 'une porte'], ['Une cloison', 'une ouverture']]); if (a === 100 || f === 'une porte' && b === 1) continue;
      const long = `${who} mesure ${L} m sur ${v(h)} m. Il y a ${f} de ${b} m sur ${a} cm.`, last = this._num(`${long} Quelle aire faut-il peindre ?`, R, [S + w, S, S - w * 10], `${v(S)} − ${v(w)} = ${v(R)}`, 'Retire l’aire qui n’est pas peinte.', 'm²');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Quelle est l’aire du rectangle entier, ${f.replace('une ', '')} comprise ?`, S, [L + h, 2 * (L + h), S * 2], `${L} × ${v(h)} = ${v(S)}`, 'Multiplie la longueur par la largeur.', 'm²'),
        this._stepNum(`Quelle est l’aire de ${f.replace('une ', 'la ').replace('la ouverture', 'l’ouverture')}, en m² ?`, w, [w * 10, w * 100, b + a / 100], `${a} cm = ${v(a / 100)} m, puis ${b} × ${v(a / 100)} = ${v(w)}`, 'Écris les deux longueurs en mètres.', 'm²'),
        this._stepNum('Quelle aire faut-il peindre ?', R, [S + w, S, R + 1], last.explain, 'Retire l’aire qui n’est pas peinte.', 'm²')] }; }
  },
  UB: { 'mm²': 1e-6, 'cm²': 1e-4, 'm²': 1, ha: 1e4, 'km²': 1e6 },
  c12() {
    const [a, b, vs] = this._p([['m²', 'cm²', [1.5, 2.4, 0.6, 3, 0.8, 1.2]], ['cm²', 'm²', [5000, 12000, 25000, 8000, 60000]], ['cm²', 'mm²', [4, 7.5, 12, 0.9, 3.2]], ['mm²', 'cm²', [350, 640, 1200, 85]], ['ha', 'm²', [2, 3.5, 0.7, 12, 1.4]], ['m²', 'ha', [45000, 8000, 60000, 125000]], ['km²', 'ha', [3, 1.8, 0.5, 14]], ['ha', 'km²', [250, 70, 900, 1200]], ['km²', 'm²', [2, 0.4, 1.5]]]), x = this._p(vs), f = this.UB[a] / this.UB[b], big = f > 1, k = Math.round(big ? f : 1 / f), R = this._r(big ? x * k : x / k), v = y => this._v(y);
    return this._num(`Écris ${v(x)} ${a} en ${b}.`, R, big ? [R / 10, R / 100, R * 10] : [R * 10, R * 100, R / 10], `1 ${big ? a : b} = ${v(k)} ${big ? b : a}. ${big ? 'L’unité est plus petite, je multiplie' : 'L’unité est plus grande, je divise'} : ${v(x)} ${big ? '×' : '÷'} ${v(k)} = ${v(R)}`, `Pense à la relation : 1 ${big ? a : b} = ${v(k)} ${big ? b : a}.`, b);
  },
  // Choisir le calcul écrit dans la bonne unité
  d12() {
    const [t, a, b] = this._p([['Un ruban', [2, 9], [3, 8]], ['Un tapis de couloir', [3, 9], [60, 95]], ['Une planche', [2, 5], [12, 38]], ['Une nappe', [2, 4], [110, 160]], ['Une bande de papier', [2, 6], [11, 45]], ['Un banc', [2, 4], [25, 45]]]), L = this._int(...a), l = this._int(...b), m = Math.random() < 0.5, v = x => this._v(x), w = m ? 'm²' : 'cm²';
    return LitKit._q(`${t} rectangulaire mesure ${L} m sur ${l} cm. Quel calcul donne son aire en ${w} ?`, m ? `${L} × ${v(l / 100)}` : `${L * 100} × ${l}`, m ? [`${L} × ${l}`, `${L * 100} × ${l}`, `${L} × ${v(l / 10)}`] : [`${L} × ${l}`, `${L * 10} × ${l}`, `${L} × ${v(l / 100)}`], m ? `Pour une aire en m², les deux longueurs sont en mètres : ${l} cm = ${v(l / 100)} m.` : `Pour une aire en cm², les deux longueurs sont en centimètres : ${L} m = ${L * 100} cm.`);
  },
  // Nombre de pots, de sacs : arrondir au-dessus
  e12() {
    for (;;) { const [w, sur, A, B, one, many, C] = this._p([['Un mur', 'peindre', [4, 9], [2.5, 3], 'Un pot', 'pots', [6, 8, 10, 12]], ['Un parquet', 'vernir', [5, 9], [3, 4, 4.5], 'Un bidon', 'bidons', [8, 10, 14]], ['Un terrain', 'semer', [12, 30], [8, 9, 11], 'Un sac de graines', 'sacs', [25, 40, 50]], ['Un plafond', 'peindre', [4, 8], [3, 3.5, 4], 'Un pot', 'pots', [6, 9, 10]]]), L = this._int(...A), l = this._p(B), c = this._p(C), S = this._r(L * l), n = Math.ceil(S / c - 1e-9), v = x => this._v(x); if (S % c === 0 || n < 2) continue;
      return this._num(`${w} de ${L} m sur ${v(l)} m est à ${sur}. ${one} suffit pour ${c} m². Combien faut-il acheter de ${many} ?`, n, [n - 1, n + 1, Math.round(S)], `Aire : ${L} × ${v(l)} = ${v(S)}. Avec ${n - 1} ${n === 2 ? many.slice(0, -1) : many}, on couvre ${(n - 1) * c} m² : ce n’est pas assez. Avec ${n} ${many}, on couvre ${n * c} m².`, 'Il doit y en avoir assez pour tout couvrir.'); }
  }
});
for (const kind of [8, 9, 10, 11, 12].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'aire', make() { return AireKit.question(kind); } });
