/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 6e, an1 à an5 (nommer un angle, rapporteur, deux droites qui se coupent, bissectrice, construire un triangle). Aucun DOM. Notes : docs/contenu/angles_triangles_quadrilateres_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries et l'évaluation. Le chiffre est le numéro de la leçon.
   On écrit « l'angle ABC » dans l'app ; le chapeau (classe `hat`) est montré en an1 et dans son bilan, pour le cahier.
   `geo.info` garde les données de la figure : les tests recalculent la réponse à partir d'elle et de l'énoncé. */
const AngKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _mix(a) { return LitKit._mix(a); },
  // Lettres différentes, sans I, O ni Q (confondues avec 1 et 0) ; O est réservé au point où deux droites se coupent
  _names(n) { return this._mix([...'ABCDEFGHKLMNPRST']).slice(0, n); },
  // Trois mauvaises mesures différentes, prises dans l'ordre, puis complétées
  _wrongs(v, list, max = 360) { const w = []; for (const x of [...list, v + 10, v - 10, v + 20, v - 20, v + 5]) if (w.length < 3 && x > 0 && x <= max && x !== v && !w.includes(x)) w.push(x); return w; },
  _deg(prompt, val, wrongs, explain, note) { const q = LitKit._q(prompt, `${val}°`, this._wrongs(val, wrongs).map(x => `${x}°`), explain); q.write = { mode: 'num', target: String(val), show: `${val}°`, pos: true, note, unit: '°' }; return q; },
  _step(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },
  _stepDeg(t, val, wrongs, e, note) { const q = this._deg('', val, wrongs, e, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },
  _kind(v) { return v < 90 ? 'aigu' : v === 90 ? 'droit' : v < 180 ? 'obtus' : 'plat'; },

  // ---------- figures (format `geo` d'AireKit : l'écran ne fait que tracer) ----------
  _at([x, y], deg, len) { const r = deg * Math.PI / 180; return [x + len * Math.cos(r), y + len * Math.sin(r)]; },
  _path(l, close) { return 'M' + l.map(p => p.map(v => Math.round(v * 10) / 10).join(' ')).join('L') + (close ? 'z' : ''); },
  /* Figure libre, repère mathématique (y vers le haut). Les textes sont placés tout seuls, là où il y a de la place.
     o = { pts: { A: [x, y] }, segs: [[P, Q, { c, k, t }]] (nom ou coordonnées ; k = nombre de traits de codage, t = longueur écrite),
           arcs: [{ v, from, to, r, t, c, n }] (degrés ; t = mesure écrite, k = 1 ou 2 : marque d'égalité), back: [[P, Q]] (quadrillage, sans effet sur les textes), right: [{ v, from }],
           curves: [{ v, from, to, len, c }] (arc de compas, rayon dans l'unité de la figure), names, dots, bw, bh, rot, flip, alt } */
  // Le dessin (placement des textes) attend sa première lecture : démarrage rapide
  fig(o) { let g; const make = () => g || (g = this._fig(o).geo); return { m: 'draw', get geo() { return make(); }, set geo(x) { g = x; } }; },
  _fig(o) {
    const rot = o.rot || 0, f = o.flip ? -1 : 1, turn = p => { const [x, y] = this._at([0, 0], rot, 1); return [f * (p[0] * x - p[1] * y), p[0] * y + p[1] * x]; }, ang = a => (o.flip ? 180 - a - rot : a + rot);
    const P = {}; for (const k in o.pts) P[k] = turn(o.pts[k]); const at = p => (typeof p === 'string' ? P[p] : turn(p));
    const segs = o.segs.map(([a, b, s]) => ({ a: at(a), b: at(b), s: s || {} })), sweep = (v, from, to, len, n = 5) => { const c = Math.max(2, Math.ceil(Math.abs(to - from) / n)); return Array.from({ length: c + 1 }, (_, i) => this._at(v, ang(from + (to - from) * i / c), len)); };
    const curves = (o.curves || []).map(c => ({ c: c.c || 'gk thin', l: sweep(at(c.v), c.from, c.to, c.len, 3) }));
    const ends = [...segs.flatMap(s => [s.a, s.b]), ...(o.back || []).flatMap(([a, b]) => [at(a), at(b)]), ...Object.values(P), ...curves.flatMap(c => c.l)], lo = i => Math.min(...ends.map(p => p[i])), hi = i => Math.max(...ends.map(p => p[i]));
    const s = Math.min((o.bw || 210) / Math.max(1e-6, hi(0) - lo(0)), (o.bh || 120) / Math.max(1e-6, hi(1) - lo(1))), x0 = lo(0), y1 = hi(1), X = p => [(p[0] - x0) * s, (y1 - p[1]) * s];
    const shapes = [], hard = [], texts = []; let tight = false;
    const add = (c, l, close, keep = true) => { shapes.push({ c, l, close }); if (keep) for (let i = 1; i < l.length; i++) { const [p, q] = [l[i - 1], l[i]], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 4)); for (let k = 0; k <= n; k++) hard.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); } };
    (o.back || []).forEach(([a, b]) => add('gpt', [X(at(a)), X(at(b))], false, false));
    segs.forEach(({ a, b, s: q }) => {
      const p = X(a), r = X(b); add(q.c || 'gk', [p, r]); const L = Math.hypot(r[0] - p[0], r[1] - p[1]), u = [(r[0] - p[0]) / L, (r[1] - p[1]) / L], m = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2];
      for (let i = 0; i < (q.k || 0); i++) { const d = (i - (q.k - 1) / 2) * 5, c = [m[0] + u[0] * d, m[1] + u[1] * d]; add('gk', [[c[0] - 6 * u[1] - 2 * u[0], c[1] + 6 * u[0] - 2 * u[1]], [c[0] + 6 * u[1] + 2 * u[0], c[1] - 6 * u[0] + 2 * u[1]]]); }
    });
    curves.forEach(c => add(c.c, c.l.map(X)));
    (o.arcs || []).forEach(a => { const v = X(at(a.v)), g = r => sweep([0, 0], a.from, a.to, r).map(p => [v[0] + p[0], v[1] - p[1]]); add(a.c || 'gaa', g(a.r || 24)); if (a.arrow) { const r = a.r || 24, z = 11 / r * 180 / Math.PI * Math.sign(a.to - a.from), q = (t, d) => { const p = this._at([0, 0], ang(t), r + d); return [v[0] + p[0], v[1] - p[1]]; }; add('garh', [q(a.to + z * 0.3, 0), q(a.to - z * 0.7, 5), q(a.to - z * 0.7, -5)], true); }   // flèche : sens de `from` vers `to`
      for (let i = 0; i < (a.k || 0); i++) { const m = ang((a.from + a.to) / 2) + (i - (a.k - 1) / 2) * 220 / (a.r || 24), z = d => { const p = this._at([0, 0], m, (a.r || 24) + d); return [v[0] + p[0], v[1] - p[1]]; }; add('gk', [z(-6), z(6)]); } });
    (o.right || []).forEach(a => { const v = X(at(a.v)), g = (d, r) => { const p = this._at([0, 0], ang(d), r); return [v[0] + p[0], v[1] - p[1]]; }; add('gq', [g(a.from, 13), g(a.from + 45, 13 * Math.SQRT2), g(a.from + 90, 13)]); });
    (o.dots || []).forEach(k => { const [x, y] = X(P[k]); add('gk', [[x - 4, y - 4], [x + 4, y + 4]]); add('gk', [[x - 4, y + 4], [x + 4, y - 4]]); });
    // Place libre autour d'un texte centré en (x, y) : distance au trait ou au texte le plus proche
    const wide = t => [...t].reduce((w, ch) => w + (/[A-Z]/.test(ch) ? 11.5 : /[ ,°.]/.test(ch) ? 5.5 : 9.2), 0), room = (x, y, w) => {
      let d = 99; const h = 6; for (const [a, b] of hard) { const e = Math.max(Math.abs(a - x) - w / 2, Math.abs(b - y) - h); if (e < d) d = Math.min(d, Math.hypot(Math.max(0, Math.abs(a - x) - w / 2), Math.max(0, Math.abs(b - y) - h))); if (!d) return 0; }
      for (const t of texts) { const dx = Math.abs(t.x - x) - (t.w + w) / 2, dy = Math.abs(t.y - y) - 2 * h; d = Math.min(d, Math.hypot(Math.max(0, dx), Math.max(0, dy))); } return d; };
    const put = (t, spots, c) => { const w = wide(t); let best = null; for (const [x, y] of spots) { const d = Math.min(5, room(x, y, w)); if (!best || d > best.d + 0.3) best = { t, x, y, w, c, d }; if (d >= 5) break; } if (best.d < 2) tight = true; texts.push(best); };
    // `inside` = [trois sommets] : une mesure reste dans le triangle, plus près de son sommet que des deux autres
    const T3 = (o.inside || []).map(k => X(P[k])), own = (s, k) => { const c = T3.map((p, i) => { const q = T3[(i + 1) % 3]; return (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0]) > 0; }), d = T3.map(p => Math.hypot(p[0] - s[0], p[1] - s[1])); return c[0] === c[1] && c[1] === c[2] && d.every((x, i) => o.inside[i] === k || x > d[o.inside.indexOf(k)] * 1.25); };
    // `own` : une mesure reste dans son angle, nettement plus près de son arc que des autres
    const tips = (o.arcs || []).map(a => { const v = X(at(a.v)), p = this._at([0, 0], ang((a.from + a.to) / 2), a.r || 24); return { a, x: v[0] + p[0], y: v[1] - p[1] }; }), mine = (s, a) => { const d = t => Math.hypot(t.x - s[0], t.y - s[1]), me = d(tips.find(t => t.a === a)); return tips.every(t => t.a === a || d(t) > 1.5 * me); };
    if (o.own) (o.arcs || []).filter(a => a.t).forEach(a => { const v = X(at(a.v)), w = wide(a.t) / 2, half = (a.to - a.from) / 2, all = [9, 12, 15, 18, 22, 26, 30].flatMap(k => [0, 0.3, -0.3, 0.55, -0.55].map(g => { const m = ang((a.from + a.to) / 2) + g * half, p = this._at([0, 0], m, (a.r || 24) + k + Math.abs(Math.cos(m * Math.PI / 180)) * (w - 5)); return [v[0] + p[0], v[1] - p[1]]; })), ok = all.filter(s => mine(s, a)); if (!ok.length) tight = true; put(a.t, ok.length ? ok : all, a.tc); });
    else (o.arcs || []).filter(a => a.t).forEach(a => { const v = X(at(a.v)), m = ang((a.from + a.to) / 2), r = (a.r || 24) + (a.k ? 5 : 0), w = wide(a.t) / 2; const all = [12, 16, 20, 25, 30, 36, 42, 50, 58].flatMap(k => [0, 7, -7].map(g => { const p = this._at([0, 0], m + g, r + k + w / 4); return [v[0] + p[0], v[1] - p[1]]; })), ok = o.inside ? all.filter(s => own(s, a.v)) : all; if (!ok.length) tight = true; put(a.t, ok.length ? ok : all, a.tc); });
    const mid = [0, 1].map(i => Object.values(P).reduce((t, q) => t + X(q)[i], 0) / Math.max(1, Object.keys(P).length));
    segs.filter(q => q.s.t).forEach(({ a, b, s: q }) => { const p = X(a), r = X(b), L = Math.hypot(r[0] - p[0], r[1] - p[1]), n0 = [(r[1] - p[1]) / L, (p[0] - r[0]) / L], out = ((p[0] + r[0]) / 2 - mid[0]) * n0[0] + ((p[1] + r[1]) / 2 - mid[1]) * n0[1] < -0.01 ? -1 : 1, n = n0.map(x => x * out), w = wide(q.t) / 2; put(q.t, [0, 0.1, -0.1, 0.2, -0.2].flatMap(e => [1, -1].flatMap(z => [0, 5].map(k => { const d = z * (Math.abs(n[0]) * w + Math.abs(n[1]) * 7 + 7 + k); return [p[0] + (r[0] - p[0]) * (0.5 + e) + n[0] * d, p[1] + (r[1] - p[1]) * (0.5 + e) + n[1] * d]; })))); });
    (o.names || Object.keys(P)).forEach(k => { const [x, y] = X(P[k]); put(k, [14, 18, 22].flatMap(r => Array.from({ length: 16 }, (_, i) => [x + r * Math.cos(i * Math.PI / 8 + 0.4), y - r * Math.sin(i * Math.PI / 8 + 0.4)])), 'gv'); });
    // Cadre : tout rentre dans 300 de large, avec une marge
    const xs = [...shapes.flatMap(q => q.l.map(p => p[0])), ...texts.flatMap(t => [t.x - t.w / 2, t.x + t.w / 2])], ys = [...shapes.flatMap(q => q.l.map(p => p[1])), ...texts.flatMap(t => [t.y - 9, t.y + 9])], w = Math.max(...xs) - Math.min(...xs), top = Math.min(...ys), W = 300; if (w > W - 4) tight = true;
    const dx = (W - w) / 2 - Math.min(...xs), dy = 4 - top, rd = v => Math.round(v * 10) / 10;
    const els = [...shapes.map(q => ({ c: q.c, d: this._path(q.l.map(p => [p[0] + dx, p[1] + dy]), q.close) })), ...texts.map(t => ({ t: t.t, x: rd(t.x + dx), y: rd(t.y + dy + 5.5), a: 'middle', ...(t.c ? { c: t.c } : {}) }))];
    return { m: 'draw', geo: { W, H: Math.ceil(Math.max(...ys) - top + 8), els, alt: o.alt, tight, ...(o.info ? { info: o.info } : {}) } };
  },
  // Figure tirée au hasard : on recommence tant que deux textes se touchent
  _fit(make) { let f; for (let i = 0; i < 30; i++) { f = make(); if (!f.geo.tight) return f; } return f; },
  // Demi-droites de même origine : list = [[lettre, direction, longueur]] ; marks = arcs
  rays(v, list, o) {
    const pts = { [v]: [0, 0] }, segs = []; for (const [n, d, len = 100] of list) { segs.push([v, this._at([0, 0], d, len), {}]); if (n) pts[n] = this._at([0, 0], d, len * 0.78); }
    return this.fig({ pts, segs, dots: list.map(l => l[0]).filter(Boolean), ...o, arcs: (o.arcs || []).map(a => ({ v, ...a })), right: (o.right || []).map(a => ({ v, ...a })) });
  },
  // Deux droites (AB) et (CD) qui se coupent en O : `m` = mesure de l'angle AOC, `rot` = direction de [OA)
  cross(m, rot, o, n = ['A', 'B', 'C', 'D']) { const V = 'O', p = (d, l) => this._at([0, 0], d, l), pts = { [V]: [0, 0], [n[0]]: p(rot, 82), [n[1]]: p(rot + 180, 82), [n[2]]: p(rot + m, 82), [n[3]]: p(rot + m + 180, 82) }; return this.fig({ pts, segs: [[p(rot, 105), p(rot + 180, 105)], [p(rot + m, 105), p(rot + m + 180, 105)]], dots: n, bw: 220, bh: 132, ...o, arcs: (o.arcs || []).map(a => ({ v: V, ...a, from: rot + a.from, to: rot + a.to })) }); },
  // Triangle : côtés c = AB, b = AC, a = BC (longueurs) ; t = { AB: '6 cm' } ; k = { AB: 1 } (traits de codage) ; arcs = { A: texte ou { t, k, c } } ; `n` = lettres
  tri(n, [a, b, c], o = {}) {
    const x = (b * b + c * c - a * a) / (2 * c), P = { [n[0]]: [0, 0], [n[1]]: [c, 0], [n[2]]: [x, Math.sqrt(b * b - x * x)] }, dg = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, t = o.t || {}, tick = o.k || {}, seg = (i, j) => [n[i], n[j], { c: 'gs gn', t: t[n[i] + n[j]] || t[n[j] + n[i]], k: tick[n[i] + n[j]] || tick[n[j] + n[i]] }];
    const all = { 0: [0, dg(P[n[0]], P[n[2]])], 1: [dg(P[n[1]], P[n[2]]), 180], 2: [dg(P[n[2]], P[n[0]]) + 360, dg(P[n[2]], P[n[1]]) + 360] }, arcs = [0, 1, 2].filter(i => o.arcs && o.arcs[n[i]] !== undefined).map(i => ({ v: n[i], from: Math.min(...all[i]), to: Math.max(...all[i]), ...(typeof o.arcs[n[i]] === 'object' ? o.arcs[n[i]] : { t: o.arcs[n[i]] || undefined }) }));
    return this.fig({ pts: P, segs: [seg(1, 0), seg(0, 2), seg(2, 1)], bw: 190, bh: 110, ...o, arcs });
  },
  /* Rapporteur posé sur un angle. side 'R' : le côté de départ va vers la droite, 'L' : vers la gauche. v = mesure de l'angle.
     n = [point du côté de départ, sommet, point de l'autre côté] ; marks = { lettre: mesure } : points au bord, sans demi-droite ; plain : sans rapporteur */
  prot(v, side, n, o = {}) {
    const cx = 150, R = 100, cy = R + (o.marks ? 34 : 30), dir = d => (side === 'R' ? d : 180 - d), at = (d, r) => { const p = this._at([0, 0], d, r); return [cx + p[0], cy - p[1]]; }, els = [], line = (c, l, z) => els.push({ c, d: this._path(l, z) }), rd = x => Math.round(x * 10) / 10;
    const text = (t, [x, y], c) => els.push({ t: String(t), x: rd(x), y: rd(y + (c === 'gps' ? 4 : 5.5)), a: 'middle', ...(c ? { c } : {}) });
    if (!o.plain) {
      line('gpb', [...Array.from({ length: 61 }, (_, i) => at(i * 3, R)), [cx - R, cy + 10], [cx + R, cy + 10]], true);
      for (let d = 0; d <= 180; d += 5) line('gpt', [at(d, R), at(d, R - (d % 10 ? 5 : 9))]);
      for (let d = 0; d <= 180; d += 20) { const up = d === 0 || d === 180 ? [0, -7] : [0, 0], s = ([x, y]) => [x + up[0], y + up[1]]; text(180 - d, s(at(d, R - 19)), 'gps'); text(d, s(at(d, R - 40)), 'gps'); }
    }
    const base = dir(0), end = at(base, R + 40); line('gk', [[cx, cy], end]); if (v !== null) line('gk', [[cx, cy], at(dir(v), o.plain ? R : R + 28)]);
    if (o.ghost !== undefined) line('gh', [[cx, cy], at(dir(o.ghost), R + 24)]);
    if (v !== null && !o.noarc) line('gaa', Array.from({ length: 25 }, (_, i) => at(dir(v * i / 24), 26)));
    const tick = p => { line('gk', [[p[0] - 4, p[1] - 4], [p[0] + 4, p[1] + 4]]); line('gk', [[p[0] - 4, p[1] + 4], [p[0] + 4, p[1] - 4]]); };
    if (n) { const p = at(base, R + 26); tick(p); text(n[0], [p[0], p[1] + 17], 'gv'); text(n[1], [cx, cy + 22], 'gv'); if (v !== null && n[2]) { const q = at(dir(v), R + 16), z = this._at([0, 0], dir(v) + (dir(v) > 90 ? 90 : -90), 14); tick(q); text(n[2], [q[0] + z[0], q[1] - z[1]], 'gv'); } }
    for (const k in o.marks || {}) { const p = at(dir(o.marks[k]), R + 5); tick(p); text(k, at(dir(o.marks[k]), R + 21), 'gv'); }
    return { m: 'draw', geo: { W: 300, H: cy + 32, els, alt: o.alt, info: { v, side, marks: o.marks } } };
  },
  // Quatre angles numérotés : list = [[mesure, longueur des côtés, direction]]
  four(list) {
    const els = [], C = [[80, 48], [225, 48], [80, 146], [225, 146]];
    list.forEach(([m, len, rot], i) => {
      const raw = [[0, 0], this._at([0, 0], rot, len), this._at([0, 0], rot + m, len)], hi = k => Math.max(...raw.map(p => p[k])), lo = k => Math.min(...raw.map(p => p[k])), z = Math.min(1, 58 / (hi(1) - lo(1))), [cx, cy] = C[i];
      const v = [cx - z * (hi(0) + lo(0)) / 2, cy - 14 + z * (hi(1) + lo(1)) / 2], at = (d, q) => { const p = this._at([0, 0], d, q === len ? z * len : q); return [v[0] + p[0], v[1] - p[1]]; };
      els.push({ c: 'gk', d: this._path([at(rot, len), v, at(rot + m, len)]) }, { c: 'gaa', d: this._path(Array.from({ length: 13 }, (_, k) => at(rot + m * k / 12, 15))) }, { t: `Angle ${i + 1}`, x: cx, y: cy + 30, a: 'middle', c: 'gv' });
    });
    return { m: 'draw', geo: { W: 300, H: 184, els, alt: `Quatre angles. ${list.map(([m, len], i) => `Angle ${i + 1} : ${this._kind(m)}, côtés ${len > 40 ? 'longs' : 'courts'}`).join('. ')}.`, info: { four: list } } };
  },

  // ---------- an1 : nommer et reconnaître un angle ----------
  // Trois demi-droites de même origine : lequel est marqué ?
  a1() {
    const [v, a, b, c] = this._names(4), D = [0, this._int(35, 60)]; D.push(D[1] + this._int(35, 65)); const rot = this._int(0, 11) * 30, L = [a, b, c], [i, j] = this._p([[0, 1], [1, 2], [0, 2]]), N = (x, y) => (Math.random() < 0.5 ? x + v + y : y + v + x), right = N(L[i], L[j]);
    const W = [[0, 1], [1, 2], [0, 2]].filter(([x, y]) => x !== i || y !== j).map(([x, y]) => N(L[x], L[y])), fig = this._fit(() => this.rays(v, L.map((n, k) => [n, rot + D[k], 100]), { bw: 170, bh: 120, arcs: [{ from: rot + D[i], to: rot + D[j], r: 30 }], alt: `Trois demi-droites d’origine ${v}. Elles passent par ${a}, ${b} et ${c}, dans cet ordre. L’angle marqué est entre [${v}${L[i]}) et [${v}${L[j]}).`, info: { v, on: [L[i], L[j]] } }));
    return { ...LitKit._q('Quel est l’angle marqué ?', right, [...W, v + L[i] + L[j]], `Le sommet est ${v}. Les côtés passent par ${L[i]} et ${L[j]}.`), figure: fig };
  },
  // Triangle avec un point sur un côté : sommet, côtés, puis nom
  b1() {
    const n = this._names(4), [a, b, c, d] = n, left = Math.random() < 0.5, h = this._int(65, 85), pd = this._int(38, 62), P = { [a]: [0, 0], [b]: [100, 0], [c]: [left ? pd - 22 : pd + 22, h], [d]: [pd, 0] }, dg = (p, q) => (Math.atan2(P[q][1] - P[p][1], P[q][0] - P[p][0]) * 180 / Math.PI + 360) % 360;
    const [v, s, t] = this._p([[d, a, c], [d, b, c], [a, d, c], [b, d, c]]), x = dg(v, s), y = dg(v, t), from = Math.abs(x - y) > 180 ? Math.max(x, y) - 360 : Math.min(x, y), to = Math.abs(x - y) > 180 ? Math.min(x, y) : Math.max(x, y);
    const f = this._fit(() => this.fig({ pts: P, segs: [[a, b], [b, c], [c, a], [c, d]], arcs: [{ v, from, to }], rot: this._p([0, 0, 180, 20, -20, 90]), bw: 170, bh: 112, info: { v, on: [s, t], line: [a, d, b] }, alt: `Triangle ${a}${b}${c}. Le point ${d} est sur le côté [${a}${b}]. On a tracé [${c}${d}]. L’angle marqué a pour sommet ${v}, entre [${v}${s}] et [${v}${t}].` }));
    const L = `Le point ${d} est sur le côté [${a}${b}].`, side = p => `[${p[0]}${p[1]}) et [${p[0]}${p[2]})`, oth = n.filter(z => z !== v);
    const S = [this._step('Quel est le sommet de l’angle marqué ?', v, oth, `L’arc est tracé autour du point ${v}.`),
      this._step('Quels sont ses côtés ?', side([v, s, t]), [side([s, v, t]), side([t, v, s]), side([c, a, b])], `Les deux côtés partent de ${v}. Ils passent par ${s} et par ${t}.`),
      this._step('Comment se nomme cet angle ?', s + v + t, [v + s + t, s + t + v, a + c + b], `La lettre du sommet, ${v}, s’écrit au milieu.`)];
    const last = S[2]; return { prompt: `${L} Comment se nomme l’angle marqué ?`, choices: last.choices, answerIndex: last.right, explain: last.e, long: L, subs: S, figure: f };
  },
  c1() {
    const [a, v, b] = this._names(3);
    if (Math.random() < 0.5) return LitKit._q(`Quel est un autre nom de l’angle ${a}${v}${b} ?`, b + v + a, [v + a + b, a + b + v, 'Aucun'], `Le sommet ${v} reste au milieu.`);
    return LitKit._q(`Un angle a pour côtés [${v}${a}) et [${v}${b}). Quel est son nom ?`, a + v + b, [v + a + b, a + b + v, `[${a}${b}]`], `Les deux côtés partent de ${v} : c’est le sommet.`);
  },
  // Quatre angles : le plus grand a des côtés courts
  d1() {
    const big = Math.random() < 0.5, M = big ? this._mix([25, 45, 70, 100, 130].filter(x => x !== 70 || Math.random() < 0.5)).slice(0, 4) : [this._int(10, 15) * 10, ...this._mix([20, 35, 50, 65]).slice(0, 3)], top = Math.max(...M), l = this._mix(M.map(m => [m, m === top ? this._int(26, 32) : this._int(40, 56), this._p([0, 15, 160, 20])])), i = l.findIndex(x => x[0] === top), nm = k => `Angle ${k + 1}`;
    return { ...LitKit._q(big ? 'Quel est le plus grand angle ?' : 'Quel angle est obtus ?', nm(i), [0, 1, 2, 3].filter(k => k !== i).map(nm), big ? 'C’est le plus ouvert. La longueur des côtés ne compte pas.' : 'Un angle obtus est plus ouvert qu’un angle droit.'), figure: this.four(l) };
  },
  TURNS: ['La grande aiguille d’une horloge', 'Une danseuse', 'Une patineuse', 'Un robot', 'Un manège', 'La poignée d’un robinet'],
  e1() {
    if (Math.random() < 0.55) { const v = this._p([90, 180, ...[this._int(2, 17), this._int(2, 17), this._int(19, 35), this._int(19, 35)].map(x => 5 * x)]), K = ['Aigu', 'Droit', 'Obtus', 'Plat'], r = this._kind(v), R = r[0].toUpperCase() + r.slice(1); return LitKit._q(`Un angle mesure ${v}°. Comment est-il ?`, R, K.filter(k => k !== R), { aigu: `${v} est plus petit que 90.`, droit: 'Un angle droit mesure 90°.', obtus: `${v} est compris entre 90 et 180.`, plat: 'Un angle plat mesure 180°.' }[r]); }
    const [t, v, e] = this._p([['un quart de tour', 90, '360 ÷ 4 = 90'], ['un demi-tour', 180, '360 ÷ 2 = 180'], ['un tour complet', 360, 'Un tour complet mesure 360°.'], ['trois quarts de tour', 270, '3 × 90 = 270']]);
    return LitKit._q(`${this._p(this.TURNS)} fait ${t}. De combien de degrés ?`, `${v}°`, this._mix([90, 180, 270, 360, 45].filter(x => x !== v)).slice(0, 3).map(x => `${x}°`), e);
  },

  // ---------- an2 : mesurer et tracer un angle ----------
  READ: [30, 50, 70, 110, 130, 150],   // jamais sur un nombre écrit : l'élève lit entre deux
  _read() { const [a, b, c] = this._names(3), v = this._p(this.READ), side = this._p(['R', 'L']); return { a, b, c, v, side, name: a + b + c, fig: this.prot(v, side, [a, b, c], { alt: `Rapporteur centré en ${b}. Le côté [${b}${a}) passe par zéro. Le côté [${b}${c}) passe devant deux graduations : ${v < 90 ? v : 180 - v} et ${v < 90 ? 180 - v : v}. L’angle est ${this._kind(v)}.` }) }; },
  a2() { const x = this._read(), w = 180 - x.v; return { ...this._deg(`Combien mesure l’angle ${x.name} ?`, x.v, [w, x.v + 10, w - 10, x.v - 10], `L’angle est ${this._kind(x.v)}. On lit ${x.v}, pas ${w}.`, `L’angle est ${this._kind(x.v)} : choisis la bonne graduation.`), figure: x.fig }; },
  b2() {
    const x = this._read(), w = 180 - x.v, k = this._kind(x.v), lo = Math.min(x.v, w), hi = Math.max(x.v, w), K = k[0].toUpperCase() + k.slice(1), two = (p, q) => `${p} et ${q}`;
    const last = this._stepDeg(`Combien mesure l’angle ${x.name} ?`, x.v, [w, x.v + 10, 90], `L’angle est ${k} : on choisit ${x.v}.`, `L’angle est ${k}.`);
    return { ...this._deg(`Combien mesure l’angle ${x.name} ?`, x.v, [w, x.v + 10, 90], last.e, ''), write: undefined, figure: x.fig, subs: [
      this._step(`Comment est l’angle ${x.name} ?`, K, ['Aigu', 'Droit', 'Obtus', 'Plat'].filter(z => z !== K), k === 'aigu' ? 'Il est moins ouvert qu’un angle droit.' : 'Il est plus ouvert qu’un angle droit, mais pas plat.'),
      this._step(`Devant quelles graduations passe [${x.b}${x.c}) ?`, two(lo, hi), [two(lo + 10, hi - 10 === lo + 10 ? hi : hi - 10), two(lo - 10, hi + 10), two(lo, 90)], `${lo} + ${hi} = 180. Les deux graduations sont en sens contraire.`), last] };
  },
  // Estimer sans rapporteur
  c2() {
    const v = this._p([20, 25, 45, 60, 90, 120, 135, 150, 160]), [a, b, c] = this._names(3), rot = this._int(0, 11) * 30, pool = [20, 60, 100, 150].filter(x => Math.abs(x - v) >= 35), W = this._mix([...pool, ...[45, 90, 130, 175].filter(x => Math.abs(x - v) >= 35 && pool.every(y => Math.abs(x - y) >= 25))]).slice(0, 3);
    const more = [10, 30, 75, 110, 140, 170].filter(x => Math.abs(x - v) >= 30 && !W.includes(x)), wr = [...W, ...more].slice(0, 3);
    return { ...LitKit._q(`Sans rapporteur : quelle est la mesure de l’angle ${a}${b}${c} ?`, `${v}°`, wr.map(x => `${x}°`), v === 90 ? 'Les côtés sont perpendiculaires : l’angle est droit.' : v < 90 ? `L’angle est aigu${v < 40 ? ' et très fermé' : ''}.` : `L’angle est obtus${v > 140 ? ' et presque plat' : ''}.`),
      figure: this._fit(() => this.rays(b, [[a, rot, 100], [c, rot + v, 100]], { bw: 170, bh: 112, arcs: [{ from: rot, to: rot + v }], info: { est: v }, alt: `Angle ${a}${b}${c}, ${this._kind(v)}.` })) };
  },
  WHO: ['Léo', 'Inès', 'Malo', 'Awa', 'Nina', 'Tom', 'Lina', 'Sami'],
  d2() {
    const v = 5 * this._p([this._int(3, 16), this._int(20, 33)]), k = this._kind(v), w = 180 - v, who = this._p(this.WHO);
    return this._deg(`${who} mesure un angle ${k} et lit ${w}°. C’est la mauvaise graduation. Quelle est la bonne mesure ?`, v, [Math.abs(w - 90), 360 - w, v + 10], `180 − ${w} = ${v}`, `L’angle est ${k}.`);
  },
  // Tracer : par quel point marqué faut-il passer ?
  e2() {
    const side = this._p(['R', 'L']), v = this._p([20, 30, 40, 50, 60, 70, 110, 120, 130, 140, 150, 160]), N = this._names(6), far = l => l.every((x, i) => l.every((y, j) => i === j || Math.abs(x - y) >= 20)), M = [v, 180 - v]; if (Math.abs(2 * v - 180) < 20) M.pop();
    for (const x of this._mix([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160])) if (M.length < 4 && far([...M, x])) M.push(x);
    const [b, c] = N, L = N.slice(2), order = this._mix(M), marks = Object.fromEntries(order.map((m, i) => [L[i], m])), r = L[order.indexOf(v)];
    return { ...LitKit._q(`Je trace un angle de ${v}° de sommet ${b}. Un côté est [${b}${c}). Par quel point passe l’autre côté ?`, r, L.filter(x => x !== r), `Le zéro est sur [${b}${c}) : je pars de ce zéro et j’avance jusqu’à ${v}.`),
      figure: this.prot(null, side, [c, b], { marks, alt: `Rapporteur centré en ${b}, zéro sur [${b}${c}). Quatre points au bord, mesurés depuis [${b}${c}) : ${order.map((m, i) => `${L[i]} à ${m} degrés`).join(', ')}.` }) };
  },

  // ---------- an3 : deux droites, quatre angles ----------
  _cross() { const m = this._p([...Array.from({ length: 11 }, (_, i) => 35 + 4 * i), ...Array.from({ length: 11 }, (_, i) => 104 + 4 * i)]); return { m, rot: this._p([0, 10, -15, 25, -30, 170, 60]) }; },
  a3() {
    const { m, rot } = this._cross(), k = this._int(1, 3), opp = k === 2, F = [[0, m], [m, 180], [180, 180 + m], [180 + m, 360]], v = opp ? m : 180 - m, n = this._names(4);
    const fig = this._fit(() => this.cross(m, rot + this._p([0, 5, -5, 10]), { arcs: [{ from: 0, to: m, t: `${m}°` }, { from: F[k][0], to: F[k][1], t: '?', c: 'gab', r: 18 }], alt: `Deux droites se coupent. Un angle mesure ${m} degrés. L’angle cherché est ${opp ? 'en face, opposé par le sommet' : 'juste à côté'}.`, info: { m, k } }, n));
    return { ...this._deg('Deux droites se coupent en O. Combien mesure l’angle « ? » ?', v, [180 - v, v > 90 ? v - 90 : 90 - v, 360 - v > 180 ? v + 10 : 360 - v], opp ? 'Les deux angles sont opposés par le sommet : ils sont égaux.' : `Les deux angles forment un angle plat : 180 − ${m} = ${v}.`, opp ? 'Les deux angles sont face à face.' : 'Les deux angles forment un angle plat.'), figure: fig };
  },
  b3() {
    const { m, rot } = this._cross(), n = this._names(4), [a, b, c, d] = n, L = `Les droites (${a}${b}) et (${c}${d}) se coupent en O. L’angle ${a}O${c} mesure ${m}°.`, w = 180 - m, big = m > 90;
    const last = this._stepDeg(`Combien mesure l’angle ${b}O${c} ?`, w, [m, big ? m - 90 : 90 - m, 360 - m], `180 − ${m} = ${w}`, `Avec l’angle ${a}O${c}, il forme un angle plat.`), q = this._deg(`${L} Combien mesure l’angle ${b}O${c} ?`, w, [m, big ? m - 90 : 90 - m], last.e, '');
    return { ...q, write: undefined, long: L, figure: this._fit(() => this.cross(m, rot + this._p([0, 5, -5, 10]), { arcs: [{ from: 0, to: m, t: `${m}°` }], alt: `${L}`, info: { m } }, n)), subs: [
      this._step(`Quel angle est opposé par le sommet à l’angle ${a}O${c} ?`, `${b}O${d}`, [`${a}O${d}`, `${b}O${c}`, `${a}O${b}`], `Ses côtés prolongent ceux de l’angle ${a}O${c}.`),
      this._stepDeg(`Combien mesure l’angle ${b}O${d} ?`, m, [w, 360 - m, 90], 'Deux angles opposés par le sommet sont égaux.', 'Il est en face de l’angle connu.'), last] };
  },
  PAIRS: ['Opposés par le sommet', 'Adjacents et supplémentaires', 'Adjacents seulement', 'Supplémentaires seulement'],
  c3() {
    const k = this._int(0, 3), A = this.PAIRS, { m, rot } = this._cross(), n = this._names(4), W = 'Comment sont les deux angles marqués ?'; let f, e;
    if (k < 2) { f = this._fit(() => this.cross(m, rot + this._p([0, 5, -5, 10]), { arcs: [{ from: 0, to: m }, k ? { from: m, to: 180, c: 'gab', r: 18 } : { from: 180, to: 180 + m, c: 'gab' }], alt: `Deux droites se coupent. ${k ? 'Deux angles côte à côte sont marqués.' : 'Deux angles face à face sont marqués.'}`, info: { pair: k ? 'side' : 'opp' } }, n)); e = k ? 'Ils ont un côté commun et forment un angle plat.' : 'Leurs côtés sont dans le prolongement l’un de l’autre.'; }
    else if (k === 2) { const x = this._int(30, 65), y = this._int(30, 65), r = this._int(0, 11) * 30; f = this._fit(() => this.rays(n[0], [[n[1], r], [n[2], r + x], [n[3], r + x + y]], { bw: 160, bh: 112, arcs: [{ from: r, to: r + x, t: `${x}°` }, { from: r + x, to: r + x + y, t: `${y}°`, c: 'gab', r: 30 }], alt: `Deux angles côte à côte, de ${x} et ${y} degrés.`, info: { pair: 'side', two: [x, y] } })); e = `Ils ont un côté commun, mais ${x} + ${y} = ${x + y} et non 180.`; }
    else { const x = 5 * this._int(8, 15), y = 180 - x; f = this._fit(() => { const r = this._int(0, 40), a = p => this._at([0, 0], p, 60), z = p => { const q = this._at([0, 0], p, 60); return [q[0] + 125, q[1]]; }; return this.fig({ pts: {}, segs: [[[0, 0], a(r)], [[0, 0], a(r + x)], [[125, 0], z(0)], [[125, 0], z(y)]], arcs: [{ v: [0, 0], from: r, to: r + x, t: `${x}°`, r: 20 }, { v: [125, 0], from: 0, to: y, t: `${y}°`, c: 'gab', r: 20 }], bw: 230, bh: 100, alt: `Deux angles séparés, de ${x} et ${y} degrés.`, info: { pair: 'far', two: [x, y] } }); }); e = `${x} + ${y} = 180, mais ils n’ont ni sommet commun, ni côté commun.`; }
    return { ...LitKit._q(W, A[k], A.filter((_, i) => i !== k), e), figure: f };
  },
  SUPP: [m => `Un bâton planté dans le sable penche. D’un côté, il forme un angle de ${m}° avec le sol. Et de l’autre côté ?`, m => `Deux angles sont supplémentaires. L’un mesure ${m}°. Combien mesure l’autre ?`, m => `Un angle de ${m}° et un autre angle forment un angle plat. Combien mesure l’autre ?`, m => `Une branche part du tronc droit d’un arbre. Elle forme un angle de ${m}° avec le haut du tronc. Combien mesure l’angle avec le bas ?`],
  d3() { const m = this._p([this._int(21, 79), this._int(21, 79), this._int(101, 159)]), v = 180 - m; return this._deg(this._p(this.SUPP)(m), v, [v + 10, Math.abs(90 - m), m, 360 - m], `180 − ${m} = ${v}`, 'La somme des deux angles est 180°.'); },
  CROSS: ['Deux rues droites se coupent', 'Deux droites se coupent', 'Deux rails droits se croisent', 'Les deux bâtons d’un X se croisent'],
  e3() { const m = this._p([this._int(21, 44), this._int(46, 79), this._int(101, 134), this._int(136, 159)]), w = 180 - m, z = m > 90 ? m - 90 : 90 - m, s = (...l) => l.map(x => `${x}°`).join(' ; '); return LitKit._q(`${this._p(this.CROSS)}. L’un des quatre angles mesure ${m}°. Combien mesurent les trois autres ?`, s(m, w, w), [s(m, m, m), s(w, w, w), s(m, z, z)], `L’angle opposé par le sommet mesure ${m}°. Les deux autres : 180 − ${m} = ${w}.`); },

  // ---------- an4 : la bissectrice ----------
  a4() {
    const h = this._int(13, 78), m = 2 * h, back = Math.random() < 0.4, [a, b, c, d] = this._names(4), rot = this._int(0, 11) * 30, S = `La droite (${b}${d}) est la bissectrice de l’angle ${a}${b}${c}.`;
    const f = this._fit(() => { const r = rot + this._int(-10, 10); return this.rays(b, [[a, r], [d, r + h], [c, r + m]], { bw: 170, bh: 118, arcs: back ? [{ from: r, to: r + h, t: h >= 20 ? `${h}°` : undefined, r: h < 30 ? 40 : 28 }] : [], info: { h, back }, alt: `Angle ${a}${b}${c} et sa bissectrice (${b}${d}).` }); });
    return back ? { ...this._deg(`${S} L’angle ${a}${b}${d} mesure ${h}°. Combien mesure l’angle ${a}${b}${c} ?`, m, [h, h + 10, 180 - h, 180 - m], `2 × ${h} = ${m}`, 'Cherche l’angle entier.'), figure: f }
      : { ...this._deg(`${S} L’angle ${a}${b}${c} mesure ${m}°. Combien mesure l’angle ${a}${b}${d} ?`, h, [m, 180 - m, h + 10, h - 5], `${m} ÷ 2 = ${h}`, 'La bissectrice partage l’angle en deux angles égaux.'), figure: f };
  },
  // Angle plat, puis bissectrice, puis deux angles à ajouter
  b4() {
    const [a, b, c, d] = this._names(4), h = this._int(26, 74), w = 2 * h, m = 180 - w, L = `Le point O est sur la droite (${a}${b}). L’angle ${a}O${c} mesure ${m}°. La droite (O${d}) est la bissectrice de l’angle ${c}O${b}.`, v = m + h, flat = this._p([0, 180]);
    const last = this._stepDeg(`Combien mesure l’angle ${a}O${d} ?`, v, [w, m, 180 - v, v + 10], `${m} + ${h} = ${v}`, `Ajoute les angles ${a}O${c} et ${c}O${d}.`), f = this._fit(() => this.fig({ pts: { O: [0, 0], [a]: this._at([0, 0], 180, 82), [b]: this._at([0, 0], 0, 82), [c]: this._at([0, 0], w, 76), [d]: this._at([0, 0], h, 76) }, segs: [[[-105, 0], [105, 0]], ['O', this._at([0, 0], w, 98)], ['O', this._at([0, 0], h, 98), { c: 'gh' }]], dots: [a, b, c, d], arcs: [{ v: 'O', from: w, to: 180, t: `${m}°`, r: 22 }], rot: flat, flip: Math.random() < 0.5, bw: 210, bh: 105, alt: L, info: { m } }));
    const q = this._deg(`${L} Combien mesure l’angle ${a}O${d} ?`, v, [w, m, 180 - v, v + 10], last.e, '');
    return { ...q, write: undefined, long: L, figure: f, subs: [this._stepDeg(`Combien mesure l’angle ${c}O${b} ?`, w, [m, 90, w + 10], `180 − ${m} = ${w}`, `L’angle ${a}O${b} est plat.`), this._stepDeg(`Combien mesure l’angle ${c}O${d} ?`, h, [w, m, h + 10], `${w} ÷ 2 = ${h}`, 'La bissectrice partage en deux angles égaux.'), last] };
  },
  // Quatre petits angles mesurés : quelle demi-droite partage l'angle en deux moitiés ?
  c4() {
    const N = this._names(6), [v, a, b] = N, R = N.slice(3), k = this._int(0, 3), five = (a, b) => 5 * this._int(a, b);
    // Trois petits angles de somme H, ou deux et deux : le tirage aboutit toujours
    const cut3 = H => { const x = 25, y = five(5, H / 5 - 10); return this._mix([x, y, H - x - y]); }, cut2 = H => { const x = five(5, H / 5 - 5); return [x, H - x]; };
    const H = k % 2 ? five(12, 16) : five(15, 17), P = k === 0 ? [H, ...cut3(H)] : k === 2 ? [...cut3(H), H] : [...cut2(H), ...cut2(k === 1 ? H : H - 10)]; 
    P.s = [P[0], P[0] + P[1], P[0] + P[1] + P[2]]; P.tot = P.s[2] + P[3];
    const r0 = Math.round((180 - P.tot) / 2), D = [0, ...P.s, P.tot], f = this._fit(() => { const r = r0 + this._int(-6, 6); return this.rays(v, [a, ...R, b].map((n, i) => [n, r + D[i], 118]), { bw: 250, bh: 118, arcs: P.map((p, i) => ({ from: r + D[i], to: r + D[i + 1], t: `${p}°`, r: i % 2 ? 40 : 34, c: i % 2 ? 'gab' : 'gaa' })), info: { parts: [...P], R }, alt: `Cinq demi-droites d’origine ${v}, dans l’ordre ${[a, ...R, b].join(', ')}. Angles entre deux voisines : ${P.join(', ')} degrés.` }); });
    const y = k === 3 ? null : P.s[k], sum = l => (l.length > 1 ? `${l.join(' + ')} = ${l.reduce((p, q) => p + q, 0)}` : `${l[0]}`);
    return { ...LitKit._q(`Quelle droite est la bissectrice de l’angle ${a}${v}${b} ?`, k === 3 ? 'Aucune' : `(${v}${R[k]})`, [...R.map(n => `(${v}${n})`), 'Aucune'].filter((_, i) => i !== k), k === 3 ? `L’angle mesure ${P.tot}°. Aucune droite ne le partage en deux angles égaux.` : `Des deux côtés, l’angle mesure ${y}°.<br>${[P.slice(0, k + 1), P.slice(k + 1)].filter(l => l.length > 1).map(sum).join('<br>')}`), figure: f };
  },
  FOLD: ['On plie une feuille en suivant la bissectrice d’un angle de', 'On coupe une part de tarte en deux parts égales. Son angle est de', 'On referme à moitié un éventail ouvert à', 'Un rayon de lumière suit la bissectrice d’un angle de'],
  d4() { const i = this._int(0, 3), h = this._int(12, i === 1 ? 45 : 84), m = 2 * h, ask = ['Combien mesure chaque moitié ?', 'Quel est l’angle d’une part ?', 'Combien mesure alors son angle ?', 'Quel angle forme-t-il avec chaque côté ?'][i]; return this._deg(`${this.FOLD[i]} ${m}°. ${ask}`, h, [m, m > 90 ? m - 90 : 90 - m, 180 - m, h + 10], `${m} ÷ 2 = ${h}`, 'Partage en deux angles égaux.'); },
  e4() {
    if (Math.random() < 0.5) { const q = this._int(11, 42), m = 4 * q; return this._deg(`On partage un angle de ${m}° par sa bissectrice. Puis on partage une moitié par sa bissectrice. Quelle est la plus petite mesure obtenue ?`, q, [2 * q, m, m - 2 * q - 10, q + 10], `${m} ÷ 2 = ${2 * q}, puis ${2 * q} ÷ 2 = ${q}`, 'Partage deux fois en deux.'); }
    const m = this._int(6, 88) * 2, h = m / 2, A = ['Aigus', 'Droits', 'Obtus', 'Plats']; return LitKit._q(`La bissectrice partage un angle de ${m}° en deux angles. Comment sont ces deux angles ?`, 'Aigus', A.slice(1), `${m} ÷ 2 = ${h}, et ${h} est plus petit que 90.`);
  },

  // ---------- an5 : construire un triangle ----------
  _sides() { for (;;) { const c = this._int(5, 10), b = this._int(3, 9), a = this._int(3, 9); if (new Set([a, b, c]).size === 3 && a + b >= c + 2 && Math.abs(a - b) <= c - 2) return [a, b, c]; } },
  a5() {
    const [A, B, C] = this._names(3), [a, b, c] = this._sides(), at = (x, y) => `À ${x} cm de ${A} et à ${y} cm de ${B}`;
    return { ...LitKit._q(`Je construis le triangle ${A}${B}${C} : ${A}${B} = ${c} cm, ${A}${C} = ${b} cm et ${B}${C} = ${a} cm. [${A}${B}] est tracé. Où est le point ${C} ?`, at(b, a), [at(a, b), at(b, c), at(c, a)], `${A}${C} = ${b} cm : le point ${C} est à ${b} cm de ${A}. ${B}${C} = ${a} cm : il est à ${a} cm de ${B}.`),
      figure: this.fig({ pts: { [A]: [0, 0], [B]: [c, 0] }, segs: [[B, A, { t: `${c} cm` }]], dots: [A, B], bw: 40 + 14 * c, bh: 10, alt: `Segment [${A}${B}] de ${c} centimètres.`, info: { sides: { [A + B]: c, [A + C]: b, [B + C]: a } } }) };
  },
  b5() {
    const [A, B, C] = this._names(3), c = this._int(5, 9), b = this._p([3, 4, 5, 6, 7, 8].filter(x => x !== c)), v = 5 * this._p([6, 7, 8, 9, 10, 11, 13, 14, 20, 22, 24]), nm = this._p([B + A + C, C + A + B]), L = `Je construis le triangle ${A}${B}${C} : ${A}${B} = ${c} cm, ${A}${C} = ${b} cm et l’angle ${nm} mesure ${v}°. Le côté [${A}${B}] est tracé.`;
    const S = [this._step('Où place-t-on le centre du rapporteur ?', `Sur ${A}`, [`Sur ${B}`, `Sur ${C}`, `Au milieu de [${A}${B}]`], `La lettre du milieu est ${A} : c’est le sommet de l’angle ${nm}.`),
      this._step(`On trace la demi-droite qui forme ${v}° avec [${A}${B}). Où est ${C} sur cette demi-droite ?`, `À ${b} cm de ${A}`, [`À ${c} cm de ${A}`, `À ${b} cm de ${B}`, 'N’importe où'], `${A}${C} = ${b} cm`),
      this._step(`Le point ${C} est placé. Quel côté faut-il encore tracer ?`, `[${B}${C}]`, [`[${A}${B}]`, `[${A}${C}]`, 'Aucun'], `Les côtés [${A}${B}] et [${A}${C}] sont déjà tracés.`)];
    return { ...LitKit._q(`${L} Où est le point ${C} ?`, `À ${b} cm de ${A}, sur l’autre côté de l’angle`, [`À ${c} cm de ${A}, sur l’autre côté de l’angle`, `À ${b} cm de ${B}, sur l’autre côté de l’angle`, `À ${b} cm de ${A}, sur [${A}${B}]`], `Le sommet de l’angle ${nm} est ${A}, et ${A}${C} = ${b} cm.`), long: L, subs: S };
  },
  // Figure à main levée avec deux angles : quelle donnée est écrite ?
  c5() {
    const [A, B, C] = this._names(3), p = 5 * this._int(6, 12), q = 5 * this._p([5, 6, 7, 8, 9, 10, 11, 12, 13].filter(x => 5 * x !== p)), c = this._int(4, 9), sn = d => Math.sin(d * Math.PI / 180), r = 180 - p - q, n = (x, v) => { const o = [A, B, C].filter(z => z !== x); return `Angle ${o[0]}${x}${o[1]} : ${v}°`; };
    return { ...LitKit._q('Quelle donnée est écrite sur cette figure à main levée ?', n(A, p), [n(A, q), n(C, p), n(B, p)], `L’angle de ${p}° a pour sommet ${A}.`), figure: this._fit(() => this.tri([A, B, C], [sn(p) * c / sn(r), sn(q) * c / sn(r), c], { t: { [A + B]: `${c} cm` }, arcs: { [A]: `${p}°`, [B]: `${q}°` }, rot: this._p([0, 0, 15, -20, 180]), flip: Math.random() < 0.5, bh: 112, alt: `Triangle ${A}${B}${C} à main levée. ${A}${B} = ${c} centimètres. Angle de sommet ${A} : ${p} degrés. Angle de sommet ${B} : ${q} degrés.`, info: { at: { [A]: p, [B]: q } } })) };
  },
  d5() {
    const [A, B, C] = this._names(3), c = this._int(5, 9), p = 5 * this._int(5, 14), q = 5 * this._p([5, 6, 7, 8, 9, 10, 11, 12, 13].filter(x => 5 * x !== p && 5 * x !== 180 - 2 * p)), r = 180 - p - q, two = Math.random() < 0.5, ang = [[C + A + B, B + A + C][+two], p], an2 = [[A + B + C, C + B + A][+two], q], at = Math.random() < 0.5 ? A : B, v = at === A ? p : q, o = at === A ? q : p;
    return this._deg(`Je construis le triangle ${A}${B}${C} : ${A}${B} = ${c} cm, l’angle ${ang[0]} mesure ${ang[1]}° et l’angle ${an2[0]} mesure ${an2[1]}°. [${A}${B}] est tracé. Quel angle est-ce que je trace au point ${at} ?`, v, [o, r, 90, 180 - v], `L’angle ${at === A ? ang[0] : an2[0]} a pour sommet ${at}.`, `Cherche l’angle qui a ${at} au milieu de son nom.`);
  },
  TOOLS: ['Le compas', 'Le rapporteur', 'L’équerre', 'La calculatrice'],
  e5() {
    const [A, B, C] = this._names(3), k = this._int(0, 2), [a, b, c] = this._sides(), v = 5 * this._p([5, 6, 7, 8, 9, 10, 11, 13, 14]), w = 5 * this._p([5, 6, 7, 8, 9].filter(x => 5 * x !== v)), D = [`${A}${B} = ${c} cm, ${A}${C} = ${b} cm et ${B}${C} = ${a} cm`, `${A}${B} = ${c} cm, l’angle ${B}${A}${C} mesure ${v}° et l’angle ${A}${B}${C} mesure ${w}°`, `${A}${B} = ${c} cm, ${A}${C} = ${b} cm et l’angle ${B}${A}${C} est droit`][k];
    return LitKit._q(`Triangle ${A}${B}${C} : ${D}. Avec la règle graduée, quel instrument choisir ?`, this.TOOLS[k], this.TOOLS.filter((_, i) => i !== k), ['On connaît trois longueurs : le compas reporte les deux dernières.', 'On connaît deux angles en degrés : le rapporteur sert à les tracer.', 'Pour tracer un angle droit, l’équerre suffit.'][k]);
  },

  // ---------- mise au propre ----------
  // « l'angle ABC », « [AB) et », « mesure 65° » restent ensemble
  tie(s) { return AireKit.tie(s).replace(/([Aa]ngles?) (?=(?:[A-Z]{3}|\d+)(?![A-Za-zà-ÿ]))/g, '$1\u00a0').replace(/(^|[ (>])(point|sommet|centre|triangle|en|sur|de|et|à|mesure|côté|par) (?=[A-Z[(](?:[A-Z\])]|[ .,;:?<]|$))/g, '$1$2\u00a0').replace(/(mesure|de|à|et|lit) (?=\d+\u00a0?(?:°|cm))/g, '$1\u00a0').replace(/(\d) ([−+÷]) (?=\d)/g, '$1\u00a0$2\u00a0').replace(/([A-Z]{2})[ \u00a0]=[ \u00a0](?=\d)/g, '$1\u00a0=\u00a0').replace(/(\d°) ;/g, '$1\u00a0;').replace(/([A-Z]{2})[ \u00a0]=[ \u00a0](?=[A-Z]{2}(?![A-Z]))/g, '$1\u00a0=\u00a0'); },
  question(kind, o) {
    const q = { ...this[kind](o || {}) }, T = s => this.tie(s), ch = t => FoncKit.tight(T(t));
    if (!q.write) delete q.write;
    q.key = `AN:${q.prompt}${q.figure ? q.figure.geo.alt : ''}${q.write || q.subs ? '' : [...q.choices].sort().join('/')}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of [1, 2, 3, 4, 5].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'ang', make() { return AngKit.question(kind); } });
