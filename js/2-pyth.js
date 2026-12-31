/* ===== 2 · DATA/GÉNÉRATEUR « PYTHAGORE » (4e : py1 à py9 ; 3e : py10 et py11). Aucun DOM.
   Modèles : a… = exercice direct, b… = exercice en étapes, c… et d… = questions ajoutées aux séries.
   Contenu : docs/contenu/pythagore_lot_4e.md et pythagore_lot2_3e.md.
   Méthode du propriétaire (28/12/2026) : hypoténuse = addition ; côté de l'angle droit = soustraction écrite directement (RS² = ST² − RT²), jamais d'équation à résoudre. Outils communs : LitKit (tirages, choix), EqKit (réponse numérique, espaces insécables).
   Dessins : { m: 'draw', tri: { n: [sommet de l'angle droit, P, Q], a, b longueurs des côtés [RP] et [RQ], r rotation en degrés, s sens (1 ou −1), len: { PQ, RP, RQ } textes, code angle droit codé,
   ang angle en R s'il n'est pas droit, wall mur et sol, rect rectangle complété en pointillés (texte : nom du 4e sommet), h hauteur du cadre,
   am: { R, P, Q } autres angles marqués, avec le texte de leur mesure ('' = arc seul),
   arrow: true = flèche de l'angle droit vers l'hypoténuse, arrow: 2 = flèche animée qui part à la 2e étape du pas à pas,
   duo: { n: D, d, qd, pd } = second triangle [PQD] rectangle en Q sur le côté [PQ], ext: { n: B, d, rb, pb } = B aligné avec Q et R, triangle [RPB] (qd, pd, rb, pb : textes des longueurs) } }
   { m: 'draw', sq: [{ k côté, a texte de l'aire, s texte du côté, n noms des sommets }] },
   { m: 'draw', sides: { n, a, b, r, s } } = triangle rectangle et les trois carrés construits sur ses côtés (quadrillés),
   { m: 'draw', puz: 'corners' | 'angles' | 'move' | 'end' } = démonstration par les aires (quatre triangles dans un grand carré ; 'move' est animé). */
const PythKit = {
  _p(a) { return LitKit._p(a); }, _i(a, b) { return LitKit._int(a, b); }, _v(v) { return LitKit._v(v); },
  NAMES: ['ABC', 'DEF', 'EFG', 'GHI', 'IJK', 'KLM', 'MNP', 'PQR', 'RST', 'UVW'],
  // Longueurs entières de triangles rectangles (l'hypoténuse en dernier), familles variées
  TRIPLES: [[5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [11, 60, 61], [28, 45, 53], [33, 56, 65], [16, 63, 65], [6, 8, 10], [10, 24, 26]],

  // ---------- dessins ----------
  triFig(o) { return { m: 'draw', tri: { r: 0, s: 1, code: true, ...o } }; },
  sqFig(list) { return { m: 'draw', sq: list }; },
  sidesFig(o) { return { m: 'draw', sides: { r: 0, s: 1, ...o } }; },
  puzFig(step) { return { m: 'draw', puz: step }; },
  VIEW: { W: 300, H: 170, PAD: 24 },
  // Triangle [R, P, Q] et ses trois carrés extérieurs : { p, sq: [[4 points] sur [PQ], [RP], [RQ]] }, dans un cadre W × H
  squares({ a, b, r, s }, W = 300, H = 210, PAD = 6) {
    const rad = d => d * Math.PI / 180, at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))], p = [[0, 0], at(a, r), at(b, r + 90 * s)], g = [0, 1].map(i => (p[0][i] + p[1][i] + p[2][i]) / 3);
    const out = (A, B) => { let n = [B[1] - A[1], A[0] - B[0]]; if (n[0] * (g[0] - A[0]) + n[1] * (g[1] - A[1]) > 0) n = n.map(v => -v); return [A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]]; };
    const sq = [out(p[1], p[2]), out(p[0], p[1]), out(p[0], p[2])], all = sq.flat(), lo = [0, 1].map(i => Math.min(...all.map(q => q[i]))), hi = [0, 1].map(i => Math.max(...all.map(q => q[i])));
    const k = Math.min((W - 2 * PAD) / (hi[0] - lo[0]), (H - 2 * PAD) / (hi[1] - lo[1])), f = q => [W / 2 + k * (q[0] - (hi[0] + lo[0]) / 2), H / 2 + k * (q[1] - (hi[1] + lo[1]) / 2)];
    return { p: p.map(f), sq: sq.map(l => l.map(f)) };
  },
  // Démonstration : grand carré de côté a + b ; trois triangles glissent (`move`) et laissent deux carrés d'aires a² et b²
  PUZ: { a: 60, b: 100 },
  puzzle() {
    const { a, b } = this.PUZ, S = a + b;
    return { S, tris: [[[0, 0], [a, 0], [0, b]], [[S, S], [S, a], [b, S]], [[S, 0], [a, 0], [S, a]], [[0, S], [b, S], [0, b]]], move: [[0, 0], [-b, -a], [0, b], [a, 0]] };
  },
  // Points du dessin dans le cadre W × H : { p: [R, P, Q], g: centre }
  layout(t) {
    const { W, PAD } = this.VIEW, H = t.h || this.VIEW.H, rad = d => d * Math.PI / 180, at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))];
    const raw = [[0, 0], at(t.a, t.r), at(t.b, t.r + (t.ang || 90) * t.s)];
    if (t.duo) { const [, P, Q] = raw, l = Math.hypot(P[0] - Q[0], P[1] - Q[1]); let u = [(P[1] - Q[1]) / l, (Q[0] - P[0]) / l]; if (u[0] * Q[0] + u[1] * Q[1] < 0) u = u.map(v => -v); raw.push([Q[0] + t.duo.d * u[0], Q[1] + t.duo.d * u[1]]); }
    if (t.ext) raw.push(raw[2].map(v => -v * t.ext.d / t.b));
    const xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), min = l => Math.min(...l), max = l => Math.max(...l);
    const pad = t.len ? PAD + 12 : PAD, k = Math.min((W - 2 * pad - (t.len ? 30 : 0)) / (max(xs) - min(xs)), (H - 2 * pad) / (max(ys) - min(ys)));
    const p = raw.map(([x, y]) => [W / 2 + k * (x - (max(xs) + min(xs)) / 2), H / 2 + k * (y - (max(ys) + min(ys)) / 2)]);
    return { p, g: [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3] };
  },
  // Place des textes d'un triangle seul : noms, longueurs, mesure de l'angle marqué, rayon de l'arc et taille du carré de l'angle droit.
  // Plusieurs places sont essayées ; `clash` = il reste un chevauchement (les générateurs tournent alors le triangle, un test l'interdit).
  labels(t) {
    const { W } = this.VIEW, H = t.h || this.VIEW.H, { p, g } = this.layout(t), [R, P, Q] = p, U = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; }, D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const box = (s, x, y, big) => { const w = big ? 12 : [...s].reduce((n, c) => n + (/[\s\u00a0,°]/.test(c) ? 4.5 : c === 'm' ? 12 : 8.3), 0); return { s, x, y, w: w / 2, h: big ? 7 : 6 }; }, hit = (a, b) => Math.abs(a.x - b.x) < a.w + b.w + 1 && Math.abs(a.y - b.y) < a.h + b.h;
    const inside = (x, y, m = 0) => [[R, P, Q], [P, Q, R], [Q, R, P]].every(([a, b, c]) => { const n = U(b[1] - a[1], a[0] - b[0]), s = Math.sign(n[0] * (c[0] - a[0]) + n[1] * (c[1] - a[1])); return s * (n[0] * (x - a[0]) + n[1] * (y - a[1])) > m; });
    const pts = b => [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].map(([i, j]) => [b.x + i * b.w, b.y + j * b.h]), view = b => b.x - b.w >= 0 && b.x + b.w <= W && b.y - b.h >= 0 && b.y + b.h <= H;
    const small = Math.min(D(R, P), D(R, Q)), c = Math.min(13, 0.3 * small), u = U(P[0] - R[0], P[1] - R[1]), v = U(Q[0] - R[0], Q[1] - R[1]), corner = { x: R[0] + c * (u[0] + v[0]) / 2, y: R[1] + c * (u[1] + v[1]) / 2, w: c * (Math.abs(u[0]) + Math.abs(v[0])) / 2, h: c * (Math.abs(u[1]) + Math.abs(v[1])) / 2 };
    const tag = (a, b, s, at, more) => { const m = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at]; let [x, y] = U(b[1] - a[1], a[0] - b[0]); if (x * (g[0] - m[0]) + y * (g[1] - m[1]) > 0) { x = -x; y = -y; } const d = 11 + more + (s === '?' ? 2 : t.mark ? Math.max(14, 3 * s.length) : 14) * Math.abs(x); return box(s, m[0] + d * x, m[1] + d * y); };
    let best;
    for (const mode of [0, 1]) {
      const names = p.slice(0, 3).map((q, i) => { let [x, y] = U(q[0] - g[0], q[1] - g[1]); if (mode && Math.abs(x) > 0.3) { x = Math.sign(x); y = 0; } return box(t.n[i], q[0] + 13 * x, q[1] + 13 * y, true); }), put = [...names]; let bad = 0;
      const tags = [[P, Q, 'PQ'], [R, P, 'RP'], [R, Q, 'RQ']].filter(([, , k]) => t.len && t.len[k]).map(([a, b, k]) => { let r; for (const more of [0, 6, 12]) for (const at of [0.5, 0.42, 0.58, 0.35, 0.65]) { const z = tag(a, b, t.len[k], at, more); if (!r) r = z; if (view(z) && !put.some(o => hit(o, z)) && !pts(z).some(q => inside(...q))) { put.push(z); return z; } } bad++; put.push(r); return r; });
      // Mesure s de l'angle de sommet A, entre [AR] et [AB] : sur la bissectrice, dans le triangle ; sinon dehors, tout près de l'arc
      const measure = (A, R, B, s) => {
        const a = U(R[0] - A[0], R[1] - A[1]), b = U(B[0] - A[0], B[1] - A[1]), w = U(a[0] + b[0], a[1] + b[1]), tan = Math.tan(Math.acos(Math.min(1, a[0] * w[0] + a[1] * w[1]))), arc = Math.min(26, 0.45 * D(R, A)); let ang = null, out = false;
        if (s) { const z = box(s, 0, 0), need = arc + 4 + z.w * Math.abs(w[0]) + z.h * Math.abs(w[1]), old = Math.max(arc + 14, (s === '?' ? 11 : 18) / tan);
          const fit = l => { const o = { ...z, x: A[0] + l * w[0], y: A[1] + l * w[1] }; return (t.code === false || !hit(o, corner)) && pts(o).every(q => inside(...q, t.am ? 3 : 1)) && l < Math.min(D([o.x, o.y], R), D([o.x, o.y], B)) ? o : null; };   // plus près de son sommet que des autres
          ang = old < 64 ? fit(old) : null; for (let l = need; !ang && l < 64; l += 2) ang = fit(l);
          for (const S of [R, B]) for (const more of [0, 6, 12]) for (const l of [16, 22, 28]) if (!ang) { const o = tag(A, S, s, l / D(A, S), more); if (view(o) && !put.some(q => hit(q, { ...o, w: o.w + 8, h: o.h + 5 })) && !pts(o).some(q => inside(...q))) { ang = o; out = true; } }
          if (!ang) { ang = { ...z, x: A[0] + old * w[0], y: A[1] + old * w[1] }; bad++; } }
        return { ang, arc, out };
      };
      const V = { R: [R, P, Q], P: [P, R, Q], Q: [Q, R, P] }, main = t.mark ? measure(...V[t.mark === 'Q' ? 'Q' : 'P'], t.mt) : { ang: null, arc: 26, out: false }, { ang, arc } = main;
      const extra = Object.entries(t.am || {}).map(([k, s]) => { if (ang) put.push(ang); const m = measure(...V[k], s); if (m.ang) put.push(m.ang); return { k, ...m }; }), out = main.out || extra.some(m => m.out);
      if (extra.some((m, i) => m.ang && [ang, ...extra.slice(0, i).map(e => e.ang)].some(z => z && hit(z, m.ang)))) bad++;
      if (names.some((a, i) => !view(a) || names.some((b, j) => i < j && hit(a, b)))) bad++;
      const o = { names, tags, ang, arc, extra, corner: c, out, clash: bad > 0 }; if (!best || (best.clash && !o.clash)) best = o; if (!best.clash) break;
    }
    return best;
  },
  // Description du dessin (lecteur d'écran et mode relecture) ; les dessins des équations sont décrits par EqKit
  figText(f) {
    if (f.sq) return f.sq.map(c => `Carré${c.n ? ' ' + c.n : ''} d’aire ${c.a}${c.s === '?' ? ', côté à trouver' : `, côté ${c.s}`}.`).join(' ');
    if (f.sides && f.sides.area) { const { n: [R, P, Q], area } = f.sides; return `Triangle ${[R, P, Q].sort().join('')} rectangle en ${R}.${[[P, Q], [R, P], [R, Q]].map(([x, y], i) => ` Carré construit sur ${this._seg(x, y)} : ${area[i] === '?' ? 'aire à trouver' : `aire de ${area[i]} cm²`}.`).join('')}`; }
    if (f.sides) { const { n: [R, P, Q], a, b } = f.sides, A = (x, y, v) => `Le carré construit sur ${this._seg(x, y)} a une aire de ${v} cm².`; return `Triangle ${[R, P, Q].sort().join('')} rectangle en ${R}. ${A(R, P, a * a)} ${A(R, Q, b * b)} ${A(P, Q, a * a + b * b)}`; }
    if (f.puz) return { corners: 'Grand carré de côté a plus b. Un triangle rectangle identique dans chaque coin, et au centre un quadrilatère de côté c.', angles: 'Même grand carré. Sur le bord du haut, trois angles se suivent : un angle aigu, l’angle du quadrilatère, puis l’autre angle aigu.',
      move: 'Trois triangles glissent dans le grand carré. L’espace libre devient deux carrés d’aires a² et b².', end: 'Grand carré avec les quatre triangles rangés en deux rectangles. L’espace libre forme deux carrés d’aires a² et b².' }[f.puz];
    if (f.tri) { const t = f.tri, l = t.len || {}, [R, P, Q] = t.n, S = { RP: R + P, RQ: R + Q, PQ: P + Q };
      return `Triangle ${[...t.n].sort().join('')}.${t.code ? ` Le petit carré de l’angle droit est au sommet ${R}.` : ''}${Object.keys(S).filter(k => l[k]).map(k => ` ${S[k]} : ${l[k] === '?' ? 'longueur à trouver' : l[k]}.`).join('')}${t.mark ? ` L’angle ${t.n[t.mark === 'P' ? 1 : 2]} est marqué${t.mt ? (t.mt === '?' ? ' : mesure à trouver' : ` : ${t.mt}`) : ''}.` : ''}${Object.entries(t.am || {}).map(([k, s]) => ` L’angle ${t.n['RPQ'.indexOf(k)]} est marqué${s ? (s === '?' ? ' : mesure à trouver' : ` : ${s}`) : ''}.`).join('')}${t.col ? ` En bleu, trait plein : ${S[t.mark === 'P' ? 'RP' : 'RQ']}. En vert, tirets : ${S.PQ}.${t.col === 'opp' ? ` En points : ${S[t.mark === 'P' ? 'RQ' : 'RP']}.` : ''}` : ''}${t.duo ? this._more(`Triangle ${P}${Q}${t.duo.n}, rectangle en ${Q}, construit sur ${this._seg(P, Q)}.`, [[Q + t.duo.n, t.duo.qd], [P + t.duo.n, t.duo.pd]]) : ''}${t.ext ? this._more(`${Q}, ${R} et ${t.ext.n} sont alignés. Triangle ${t.ext.n}${R}${P}.`, [[R + t.ext.n, t.ext.rb], [P + t.ext.n, t.ext.pb]]) : ''}`; }
    return EqKit.figText(f);
  },
  _more(t, l) { return ` ${t}${l.filter(x => x[1]).map(([k, v]) => ` ${k} : ${v === '?' ? 'longueur à trouver' : v}.`).join('')}`; },
  // Triangle au hasard, tourné : [R, P, Q] tirés d'un nom, proportions ni plates ni trop fines
  _tri() {
    const name = this._p(this.NAMES), n = LitKit._mix([...name]); let a, b; do { a = this._i(30, 60); b = this._i(30, 60); } while (Math.abs(a - b) < 5 || a / b > 1.7 || b / a > 1.7);
    return { name, n, t: { n, a, b, r: 15 * this._i(0, 23), s: this._p([1, -1]) } };
  },
  _seg(a, b) { return `[${[a, b].sort().join('')}]`; },
  _sides([R, P, Q]) { return { hyp: this._seg(P, Q), legs: [this._seg(R, P), this._seg(R, Q)] }; },
  _step(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },
  _num(prompt, val, wrongs, explain, unit, note) { const q = EqKit._num(prompt, val, wrongs, explain, unit); q.write.note = note || 'Multiplie ta réponse par elle-même pour vérifier.'; return q; },

  // ---------- py1 : hypoténuse et côtés de l'angle droit ----------
  a1() {
    const { n, t } = this._tri(), { hyp, legs } = this._sides(n);
    return { ...LitKit._q('Quelle est l’hypoténuse de ce triangle rectangle ?', hyp, [...legs, `Le point ${n[0]}`], `L’angle droit est en ${n[0]}. Le côté en face de ${n[0]} est ${hyp}.`), figure: this.triFig(t) };
  },
  b1() {
    const { n, t } = this._tri(), { hyp, legs } = this._sides(n), pair = (x, y) => [x, y].sort().join(' et '), right = pair(...legs), bad = legs.map(l => pair(l, hyp));
    const q = LitKit._q('Quels sont les côtés de l’angle droit de ce triangle rectangle ?', right, [...bad, 'Les trois côtés'], `L’angle droit est en ${n[0]}. Les côtés ${right} se touchent en ${n[0]}.`);
    q.figure = this.triFig(t);
    q.subs = [this._step('Quel est le sommet de l’angle droit ?', n[0], [n[1], n[2]], `Le petit carré est placé en ${n[0]}.`),
      this._step('Quelle est l’hypoténuse ?', hyp, legs, `C’est le côté en face de ${n[0]}.`),
      this._step(`Quels sont les deux côtés qui se touchent en ${n[0]} ?`, right, bad, `Ces deux côtés touchent l’angle droit ${n[0]}.`)];
    return q;
  },
  c1() {
    const { name, n } = this._tri(), { hyp, legs } = this._sides(n);
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}. Quelle est l’hypoténuse ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, hyp, [...legs, `Le point ${n[0]}`], `L’hypoténuse est le côté en face de ${n[0]} : son nom ne contient pas la lettre ${n[0]}.`);
  },
  d1() {
    const [a, b, c] = this._p(this.TRIPLES), l = LitKit._mix([a, b, c]);
    return LitKit._q(`Un triangle rectangle a des côtés de ${l[0]} cm, ${l[1]} cm et ${l[2]} cm. Quelle est la longueur de l’hypoténuse ?`, `${c} cm`, [`${a} cm`, `${b} cm`, `${a + b} cm`], `L’hypoténuse est le côté le plus long : ${c} cm.`);
  },

  // ---------- py2 : carrés parfaits et racine carrée ----------
  a2() {
    const n = this._i(1, 12), N = n * n, v = this._i(0, 2);
    if (v === 2) return this._num(`Combien vaut ${n}² ?`, N, [2 * n, n + 2, N + n], `Le carré de ${n} est le produit de ${n} par ${n} : ${n} × ${n} = ${N}.`, '', 'Le carré d’un nombre est le produit de ce nombre par lui-même.');
    return this._num(v ? `Quel nombre positif a pour carré ${N} ?` : `Combien vaut √${N} ?`, n, [N / 2, 2 * n, n + 1], `On cherche le nombre positif dont le carré est ${N} : ${n} × ${n} = ${N}.`);
  },
  b2() {
    const n = this._p([3, 5, 6, 7, 8, 9, 10, 11, 12]), N = n * n;   // ni 2 ni 4 : une mauvaise méthode donnerait la bonne réponse
    const [text, unit] = this._p([[`Un carré a une aire de ${N} cm².`, 'cm'], [`Un jardin carré a une aire de ${N} m².`, 'm'], [`Une terrasse carrée a une aire de ${N} m².`, 'm']]);
    const q = this._num(`${text} Combien mesure son côté ?`, n, [N / 2, N / 4, 2 * n], `On cherche le nombre positif dont le carré est ${N} : √${N} = ${n}.`, unit);
    q.figure = this.sqFig([{ k: 1, a: `${N} ${unit}²`, s: '?' }]);
    q.subs = [this._step('On note c la longueur du côté. Quelle égalité ?', `c² = ${N}`, [`2 × c = ${N}`, `4 × c = ${N}`, `c = ${N}`], 'L’aire d’un carré est le carré de la longueur de son côté.'),
      this._step('Quel calcul donne c ?', `√${N}`, [`${N} ÷ 2`, `${N} ÷ 4`, `${N}²`], `c est le nombre positif dont le carré est ${N}.`),
      { t: 'Combien mesure le côté ?', choices: q.choices, right: q.answerIndex, e: `${n} × ${n} = ${N}, donc le côté mesure ${n} ${unit}.`, write: q.write }];
    return q;
  },
  c2() {
    const n = this._i(3, 12), N = n * n, set = new Set(); let guard = 0;
    while (set.size < 3 && guard++ < 200) { const w = this._p([N - 1, N + 1, N + n, N - n, 2 * N, 10 * n]); if (w > 2 && !Number.isInteger(Math.sqrt(w)) && w <= 144) set.add(w); }
    for (let w = N + 2; set.size < 3; w++) if (!Number.isInteger(Math.sqrt(w))) set.add(w);
    return { ...LitKit._q('Lequel de ces nombres est un carré parfait ?', N, [...set], `${N} est le carré d’un nombre entier : ${n} × ${n} = ${N}.`), sig: '|' + N };
  },

  // ---------- py3 : encadrer et approcher ----------
  LT(...l) { return l.join('\u00a0&lt;\u00a0'); },   // dans un texte HTML
  _lt(...l) { return l.join(' < '); },               // dans une réponse (texte brut)
  _root(min = 5) { let n; do { n = this._i(min, 143); } while (Number.isInteger(Math.sqrt(n))); return [n, Math.floor(Math.sqrt(n))]; },
  _why(n, k) { return `On encadre ${n} entre deux carrés parfaits qui se suivent : ${this.LT(k * k, n, (k + 1) * (k + 1))}.`; },
  a3() {
    const [n, k] = this._root(), et = (a, b) => `${a} et ${b}`;
    return LitKit._q(`Entre quels entiers consécutifs se trouve √${n} ?`, et(k, k + 1), [et(k - 1, k), et(k + 1, k + 2), et(n - 1, n + 1)], `${this._why(n, k)} Donc ${this.LT(k, '√' + n, k + 1)}.`);
  },
  d3() {
    const [n, k] = this._root(), r = '√' + n;
    return LitKit._q(`Quel est le bon encadrement de √${n} ?`, this._lt(k, r, k + 1), [this._lt(k * k, r, (k + 1) * (k + 1)), this._lt(k - 1, r, k), this._lt(n - 1, r, n + 1)], `${this._why(n, k)} On prend les racines carrées : ${this.LT(k, r, k + 1)}.`);
  },
  // Racine dont l'arrondi au dixième n'est ni un entier ni égal à l'arrondi au centième : [n, k, affichage, dixième arrondi, tronqué, centième]
  _approx() {
    for (;;) { const [n, k] = this._root(), x = Math.sqrt(n), r = Math.round(x * 10) / 10, c = Math.round(x * 100) / 100, cut = Math.floor(x * 10) / 10; if (Number.isInteger(r) || r === c) continue; return { n, k, r, c, cut, show: (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', ',') + '…', hund: Math.floor(x * 100) % 10 }; }
  },
  b3() {
    const { n, k, r, c, cut, show, hund } = this._approx(), other = r === cut ? LitKit._r(r + 0.1) : cut, up = hund >= 5;
    const why = `Le chiffre des centièmes est ${hund} : on arrondit au dixième ${up ? 'supérieur' : 'inférieur'}.`;
    const q = this._num(`La calculatrice affiche ${show} pour √${n}. Quelle est la valeur approchée de √${n}, arrondie au dixième ?`, r, [other, c, k + (r > k + 0.5 ? 1 : 0)], `${why} √${n} ≈ ${this._v(r)}.`, '', 'Regarde le chiffre des centièmes, puis garde un seul chiffre après la virgule.');
    q.subs = [this._step(`Quels carrés parfaits qui se suivent encadrent ${n} ?`, `${k * k} et ${(k + 1) * (k + 1)}`, [`${(k - 1) * (k - 1)} et ${k * k}`, `${(k + 1) * (k + 1)} et ${(k + 2) * (k + 2)}`, `${n - 1} et ${n + 1}`], `${this.LT(k * k, n, (k + 1) * (k + 1))}.`),
      this._step(`Entre quels entiers se trouve √${n} ?`, `${k} et ${k + 1}`, [`${k - 1} et ${k}`, `${k + 1} et ${k + 2}`, `${k * k} et ${(k + 1) * (k + 1)}`], `On prend les racines carrées : ${this.LT(k, '√' + n, k + 1)}.`),
      { t: `Arrondis √${n} au dixième.`, choices: q.choices, right: q.answerIndex, e: `${why} √${n} ≈ ${this._v(r)}.`, write: q.write }];
    return q;
  },
  c3() {
    const { n, r } = this._approx(), R = '√' + n, h = this._v(n / 2);
    return LitKit._q('Quelle écriture est correcte ?', `${R} ≈ ${this._v(r)}`, [`${R} = ${this._v(r)}`, `${R} = ${h}`, `${R} ≈ ${h}`], `${this._v(r)} est une valeur approchée de ${R} : on écrit le signe ≈.`);
  },

  // ---------- py4 : égalité de Pythagore ----------
  // Triangle rectangle à l'échelle, tourné. Longueurs l = [RP, RQ, PQ] ; `hide` = longueur à trouver
  _right(l, hide) {
    const { name, n, t } = this._tri(), [R, P, Q] = n, side = (x, y) => [x, y].sort().join(''), T = { ...t, a: l ? l[0] : t.a, b: l ? l[1] : t.b };
    if (l) T.len = { RP: l[0], RQ: l[1], PQ: l[2] };
    if (l) for (const k of Object.keys(T.len)) T.len[k] = k === hide ? '?' : `${this._v(T.len[k])} cm`;
    return { name, n, hyp: side(P, Q), l1: side(R, P), l2: side(R, Q), fig: this.triFig(T) };
  },
  // Côtés entiers, proportions lisibles sur le dessin, ordre des deux côtés tiré au hasard
  SCALED: [[5, 12, 13], [8, 15, 17], [20, 21, 29], [12, 35, 37], [28, 45, 53], [33, 56, 65], [48, 55, 73], [6, 8, 10], [10, 24, 26], [16, 30, 34]],
  _triple() { const [a, b, c] = this._p(this.SCALED); return this._p([0, 1]) ? [a, b, c] : [b, a, c]; },
  _eq(x, y, z) { return `${x}² = ${y}² + ${z}²`; },
  _eqs({ hyp, l1, l2 }) { return { right: this._eq(hyp, l1, l2), bad: [this._eq(l1, hyp, l2), this._eq(l2, hyp, l1)] }; },
  a4() {
    const T = this._right(), e = this._eqs(T);
    return { ...LitKit._q(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Quelle est l’égalité de Pythagore ?`, e.right, [...e.bad, `${T.hyp} = ${T.l1} + ${T.l2}`], `L’hypoténuse est [${T.hyp}] : son carré est seul d’un côté du signe égal.`), figure: T.fig };
  },
  b4() {
    const l = this._triple(), T = this._right(l), e = this._eqs(T), [a, b, c] = l, N = c * c;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien vaut ${T.l1}² + ${T.l2}² ?`, N, [(a + b) ** 2, a + b, 2 * (a + b)], `On calcule les carrés, puis leur somme : ${a * a} + ${b * b} = ${N}. C’est aussi le carré de ${c}.`, '', 'Calcule d’abord chaque carré, puis additionne.');
    q.figure = T.fig;
    q.subs = [this._step('Quelle est l’hypoténuse ?', `[${T.hyp}]`, [`[${T.l1}]`, `[${T.l2}]`], `C’est le côté en face de ${T.n[0]}.`),
      this._step('Quelle est l’égalité de Pythagore ?', e.right, e.bad, `Le carré de l’hypoténuse [${T.hyp}] est seul.`),
      { t: `On vérifie. Combien vaut ${T.l1}² + ${T.l2}² ?`, choices: q.choices, right: q.answerIndex, e: `${a * a} + ${b * b} = ${N} et ${T.hyp}² = ${c}² = ${N}.`, write: q.write }];
    return q;
  },
  c4() {
    const a = this._i(12, 40), b = a + this._i(5, 40);
    return this._num(`Sur les côtés de l’angle droit d’un triangle rectangle, on construit deux carrés d’aires ${a} cm² et ${b} cm². Quelle est l’aire du carré construit sur l’hypoténuse ?`, a + b, [b - a, 2 * (a + b), 2 * b], `L’aire du grand carré est la somme des deux autres : ${a} + ${b} = ${a + b}.`, 'cm²', 'Relis l’égalité de Pythagore : elle parle des aires des trois carrés.');
  },

  // ---------- py5 : calculer l'hypoténuse ----------
  a5() {
    const l = this._triple(), [a, b, c] = l, T = this._right(l, 'PQ');
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien mesure ${T.hyp} ?`, c, [a + b, c * c, c + 2], `${T.hyp}² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Donc ${T.hyp} = √${c * c} = ${c}.`, 'cm', 'Additionne les carrés, puis prends la racine carrée.');
    q.figure = T.fig; return q;
  },
  // Deux longueurs entières ; le troisième côté a pour carré n, avec un arrondi au dixième qui n'est pas exact
  _round(make) { for (;;) { const o = make(), x = Math.sqrt(o.n), r = Math.round(x * 10) / 10, c = Math.round(x * 100) / 100, cut = Math.floor(x * 10) / 10; if (o.n > 1 && !Number.isInteger(r) && r !== c) return { ...o, r, c, other: r === cut ? LitKit._r(r + 0.1) : cut, show: (Math.floor(x * 1000) / 1000).toFixed(3).replace('.', ',') + '…' }; } },
  // Exercice en étapes commun à py5 et py6 : égalité, carré cherché, valeur exacte, valeur approchée
  _long(T, o, find, line, wrongN, note, first) {
    const e = this._eqs(T), end = `La calculatrice affiche ${o.show} pour √${o.n}. Donc ${find} ≈ ${this._v(o.r)}.`;
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Quelle est la longueur ${find}, arrondie au dixième ?`, o.r, [o.other, o.n, o.bad], `${line} ${end}`, 'cm', note), sq = this._num('', o.n, wrongN, '', '', note);
    q.figure = T.fig;
    q.subs = [first || this._step('Quelle est l’égalité de Pythagore ?', e.right, e.bad, `L’hypoténuse est [${T.hyp}].`),
      { t: `Combien vaut ${find}² ?`, choices: sq.choices, right: sq.answerIndex, e: line, write: sq.write },
      this._step(`Quelle est la valeur exacte de ${find}, en cm ?`, `√${o.n}`, [`${o.n}`, this._v(o.r)], `On prend la racine carrée de ${o.n}.`),
      { t: `La calculatrice affiche ${o.show} Arrondis ${find} au dixième.`, choices: q.choices, right: q.answerIndex, e: `${find} ≈ ${this._v(o.r)}. On écrit le signe ≈.`, write: { ...q.write, note: 'Regarde le chiffre des centièmes, puis garde un seul chiffre après la virgule.' } }];
    return q;
  },
  b5() {
    const o = this._round(() => { const a = this._i(3, 9), b = this._i(3, 9); return { a, b, n: a * a + b * b, bad: a + b }; }), { a, b, n } = o, T = this._right([a, b, 0], 'PQ');
    return this._long(T, o, T.hyp, `${T.hyp}² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${n}.`, [(a + b) ** 2, a + b, 2 * (a + b)], 'Additionne les carrés, puis prends la racine carrée.');
  },
  c5() {
    let a, b; do { a = this._i(2, 9); b = this._i(2, 9); } while (a === b || Number.isInteger(Math.sqrt(a * a + b * b)) || Number.isInteger(Math.sqrt(a + b)));
    const { name, n, hyp, l1, l2 } = this._right(), N = a * a + b * b;
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}, avec ${l1} = ${a} cm et ${l2} = ${b} cm. Quelle est la valeur exacte de ${hyp} ?`, `√${N} cm`, [`${a + b} cm`, `√${a + b} cm`, `${N} cm`], `${hyp}² = ${a * a} + ${b * b} = ${N}. Donc ${hyp} = √${N}.`);
  },

  // ---------- py6 : calculer un côté de l'angle droit ----------
  a6() {
    const l = this._triple(), [a, b, c] = l, T = this._right(l, 'RQ');
    const q = this._num(`Le triangle ${T.name} est rectangle en ${T.n[0]}. Combien mesure ${T.l2} ?`, b, [c - a, b * b, c + a], `${T.l2}² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}. Donc ${T.l2} = √${b * b} = ${b}.`, 'cm', 'L’hypoténuse est connue : soustrais les carrés, puis prends la racine carrée.');
    q.figure = T.fig; return q;
  },
  b6() {
    const o = this._round(() => { const c = this._i(7, 14), a = this._i(3, c - 2); return { a, c0: c, n: c * c - a * a, bad: c - a }; }), { a, c0: c, n } = o, T = this._right([a, Math.sqrt(n), c], 'RQ');   // on écrit tout de suite la soustraction
    return this._long(T, o, T.l2, `${T.l2}² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${n}.`, [c * c + a * a, c - a, (c - a) ** 2], 'L’hypoténuse est connue : soustrais les carrés, puis prends la racine carrée.', this._minus(T.l2, T.hyp, T.l1));
  },
  // Côté cherché x, hypoténuse h, autre côté y
  _minus(x, h, y) { return this._step(`On cherche ${x}, un côté de l’angle droit. Quel calcul donne ${x}² ?`, `${h}² − ${y}²`, [`${h}² + ${y}²`, `${y}² − ${h}²`], `L’hypoténuse est [${h}] : on soustrait à son carré le carré de l’autre côté.`); },
  c6() {
    const c = this._i(9, 30), a = this._i(3, c - 2), { name, n, hyp, l1, l2 } = this._right();
    return LitKit._q(`Le triangle ${name} est rectangle en ${n[0]}, avec ${hyp} = ${c} cm et ${l1} = ${a} cm. Quel calcul donne ${l2}² ?`, `${c}² − ${a}²`, [`${c}² + ${a}²`, `${a}² − ${c}²`, `${c} − ${a}`], `[${l2}] est un côté de l’angle droit : on enlève le carré de ${a} au carré de l’hypoténuse.`);
  },
  d6() {
    const c = this._i(12, 40), low = LitKit._mix([c - 1, Math.round(c * 0.75), Math.round(c * 0.5), Math.round(c * 0.25)]).slice(0, 3), up = c + this._i(1, 3) + this._p([0, 0.5]);
    return LitKit._q(`L’hypoténuse d’un triangle rectangle mesure ${c} cm. Quelle longueur est impossible pour un côté de l’angle droit ?`, `${this._v(up)} cm`, low.map(v => `${v} cm`), `L’hypoténuse est le côté le plus long : un autre côté mesure moins de ${c} cm.`);
  },

  // ---------- py7 et py8 : le triangle est-il rectangle ? ----------
  _sq(v) { return LitKit._r(v * v); },
  // Triangle dont on connaît les trois côtés [RP, RQ, PQ] ([PQ] le plus grand), dessiné à l'échelle, sans code d'angle droit
  _three(l) {
    const T = this._right(l), [a, b, c] = l, t = T.fig.tri; t.code = false;
    if (this._sq(c) !== LitKit._r(this._sq(a) + this._sq(b))) t.ang = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI;
    return { ...T, big: this._sq(c), sum: LitKit._r(this._sq(a) + this._sq(b)), calc: `${this._v(this._sq(a))} + ${this._v(this._sq(b))}` };
  },
  HALVES: [[4, 7.5, 8.5], [3.5, 12, 12.5], [2, 2.1, 2.9], [1.6, 3, 3.4]],
  _exact() { const l = this._p([0, 1, 2]) ? this._triple() : this._p(this.HALVES); return this._p([0, 1]) ? l : [l[1], l[0], l[2]]; },
  // Triangle presque rectangle : les deux résultats sont proches, mais différents
  _near() { for (;;) { const a = this._i(4, 12), b = this._i(4, 12), c = Math.round(Math.hypot(a, b)) + this._p([-1, 0, 0, 1]), gap = Math.abs(a * a + b * b - c * c); if (a !== b && gap && gap < 25 && c > Math.max(a, b)) return [a, b, c]; } },
  _isRight(T, ok) {
    const [R, P, Q] = T.n, at = x => `Rectangle en ${x}`, no = 'Pas rectangle', B = this._v(T.big), S = this._v(T.sum);
    const e = `${T.hyp}² = ${B} et ${T.l1}² + ${T.l2}² = ${T.calc} = ${S}. `;
    const q = LitKit._q(`Voici les longueurs du triangle ${T.name}. Est-il rectangle ?`, ok ? at(R) : no, ok ? [at(P), at(Q), no] : [at(R), at(P), at(Q)], e + (ok ? `C’est égal : l’angle droit est en face de [${T.hyp}].` : 'C’est différent : pas d’angle droit.'));
    return { ...q, figure: T.fig };
  },
  _test(T, ok, last) {
    const q = this._isRight(T, ok), [a, b, c] = T.l, v = x => this._v(x), one = this._num('', T.big, [LitKit._r(2 * c), T.sum + 2, LitKit._r(c + 2)], '', '', 'Multiplie la longueur par elle-même.'), two = this._num('', T.sum, [this._sq(a + b), LitKit._r(a + b), LitKit._r(2 * (a + b))], '', '', 'Calcule d’abord chaque carré, puis additionne.');
    q.subs = [this._step('Quel est le plus grand côté ?', `[${T.hyp}]`, [`[${T.l1}]`, `[${T.l2}]`], `${v(c)} cm est la plus grande longueur.`),
      { t: `Combien vaut ${T.hyp}² ?`, choices: one.choices, right: one.answerIndex, e: `${v(c)} × ${v(c)} = ${v(T.big)}.`, write: one.write },
      { t: `Combien vaut ${T.l1}² + ${T.l2}² ?`, choices: two.choices, right: two.answerIndex, e: `${T.calc} = ${v(T.sum)}.`, write: two.write }, last];
    return q;
  },
  a7() { return this._isRight(this._three(this._exact()), true); },
  b7() {
    const l = this._exact(), T = { ...this._three(l), l }, [R, P, Q] = T.n, at = x => `Rectangle en ${x}`;
    return this._test(T, true, this._step(`On compare : ${this._v(T.big)} = ${this._v(T.sum)}. Que peut-on conclure ?`, at(R), [at(P), at(Q), 'Pas rectangle'], `D’après la réciproque du théorème de Pythagore, l’angle droit est en face de [${T.hyp}], en ${R}.`));
  },
  c7() {
    const T = this._three(this._p([0, 1]) ? this._exact() : this._near());
    return { ...LitKit._q(`On veut savoir si le triangle ${T.name} est rectangle. Quel carré calcule-t-on seul ?`, `${T.hyp}²`, [`${T.l1}²`, `${T.l2}²`, `${T.l1}² + ${T.l2}²`], `Le plus grand côté est [${T.hyp}] : on calcule son carré seul.`), figure: T.fig };
  },
  a8() { const ok = this._p([0, 0, 1]) === 1; return this._isRight(this._three(ok ? this._exact() : this._near()), ok); },
  b8() {
    const l = this._near(), T = { ...this._three(l), l };
    return this._test(T, false, this._step(`On compare : ${T.big} ≠ ${T.sum}. Quelle est la bonne conclusion ?`, 'L’égalité de Pythagore n’est pas vérifiée : il n’est pas rectangle.', ['D’après la réciproque, il n’est pas rectangle.', 'Les résultats sont proches : il est rectangle.'], 'Les deux résultats sont différents. On ne cite pas la réciproque.'));
  },
  c8() {
    const { name, n, hyp, l1, l2 } = this._right(), N = this._i(30, 150), ok = this._p([0, 0, 1]) === 1, S = ok ? N : N + this._p([-6, -4, -3, -1, 1, 2, 5]), at = x => `${name} est rectangle en ${x}`, no = `${name} n’est pas rectangle`;
    return LitKit._q(`Dans le triangle ${name}, [${hyp}] est le plus grand côté. On trouve ${hyp}² = ${N} et ${l1}² + ${l2}² = ${S}. Que peut-on conclure ?`, ok ? at(n[0]) : no, [ok ? no : at(n[0]), at(n[1]), 'On ne peut pas conclure'], ok ? `Les résultats sont égaux : d’après la réciproque, l’angle droit est en ${n[0]}, en face de [${hyp}].` : `${N} ≠ ${S} : l’égalité de Pythagore n’est pas vérifiée.`);
  },

  // ---------- py9 : problèmes concrets (longueurs exactes, en mètres) ----------
  // Côtés [connu, connu, cherché] ; `hyp` = l'hypoténuse est cherchée ; sinon le premier nombre est l'hypoténuse
  STORIES: [
    { hyp: false, l: [[2.5, 0.7, 2.4], [3.7, 1.2, 3.5], [2.6, 1, 2.4], [4.1, 0.9, 4], [6.5, 1.6, 6.3]], t: (a, b) => `Une échelle de ${a} m est appuyée contre un mur vertical. Son pied est à ${b} m du mur. À quelle hauteur arrive-t-elle ?`, e: 'L’échelle est l’hypoténuse.' },
    { hyp: false, l: [[65, 33, 56], [37, 12, 35], [53, 28, 45], [61, 11, 60]], t: (a, b) => `Un cerf-volant est attaché au sol par un fil tendu de ${a} m. Il vole au-dessus d’un point situé à ${b} m de l’attache. À quelle hauteur vole-t-il ?`, e: 'Le fil est l’hypoténuse.' },
    { hyp: true, l: [[20, 21, 29], [28, 45, 53], [48, 55, 73], [33, 56, 65], [15, 8, 17]], t: (a, b) => `Une cour rectangulaire mesure ${a} m sur ${b} m. Combien mesure sa diagonale ?`, e: 'La diagonale est l’hypoténuse.' },
    { hyp: true, l: [[12, 3.5, 12.5], [24, 7, 25], [15, 8, 17], [35, 12, 37], [12, 5, 13]], t: (a, b) => `Un mât vertical mesure ${a} m. Un câble tendu va du sommet du mât au sol, à ${b} m de son pied. Combien mesure le câble ?`, e: 'Le câble est l’hypoténuse.' }
  ],
  a9() {
    const s = this._p(this.STORIES), [a, b, x] = this._p(s.l), v = z => this._v(z), S = s.hyp ? LitKit._r(a * a + b * b) : LitKit._r(a * a - b * b), other = Math.round(Math.sqrt(s.hyp ? Math.abs(a * a - b * b) : a * a + b * b) * 10) / 10;
    return this._num(s.t(v(a), v(b)), x, [other, LitKit._r(a + b), LitKit._r(Math.abs(a - b))], `${s.e} On calcule ${v(this._sq(a))} ${s.hyp ? '+' : '−'} ${v(this._sq(b))} = ${v(S)}, puis √${v(S)} = ${v(x)}.`, 'm', s.hyp ? 'Tu cherches l’hypoténuse : additionne les carrés.' : `${s.e} Soustrais les carrés.`);
  },
  b9() {
    const ok = this._p([0, 1]) === 1, l = (ok ? this._triple() : this._near()).slice().sort((x, y) => x - y), [a, b, c] = l, N = c * c, S = a * a + b * b, thing = this._p(['Une étagère triangulaire', 'Une voile triangulaire', 'Un panneau triangulaire']);
    const q = LitKit._q(`${thing} a des côtés de ${a} cm, ${b} cm et ${c} cm. L’angle entre les deux petits côtés est-il droit ?`, ok ? `Oui : ${a}² + ${b}² = ${c}²` : `Non : ${a}² + ${b}² ≠ ${c}²`, [ok ? `Non : ${a}² + ${b}² ≠ ${c}²` : `Oui : ${a}² + ${b}² = ${c}²`, `Oui : ${a} + ${b} > ${c}`, `Non : ${a} + ${b} ≠ ${c}`], `Le carré du plus grand côté vaut ${N}. La somme des deux autres carrés est ${a * a} + ${b * b} = ${S}. ${ok ? 'Les résultats sont égaux : l’angle est droit.' : 'Les résultats sont différents : l’angle n’est pas droit.'}`);
    const one = this._num('', N, [2 * c, c + 2, S + 2], '', '', 'Multiplie la longueur par elle-même.'), two = this._num('', S, [(a + b) ** 2, a + b, 2 * (a + b)], '', '', 'Calcule d’abord chaque carré, puis additionne.');
    q.subs = [this._step('Que connaît-on ?', 'Trois longueurs', ['Un angle droit', 'Trois angles'], 'On connaît les trois côtés : on teste l’égalité de Pythagore.'),
      { t: `Combien vaut ${c}² ?`, choices: one.choices, right: one.answerIndex, e: `${c} × ${c} = ${N}.`, write: one.write },
      { t: `Combien vaut ${a}² + ${b}² ?`, choices: two.choices, right: two.answerIndex, e: `${a * a} + ${b * b} = ${S}.`, write: two.write },
      this._step('L’angle est-il droit ?', ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui', 'On ne sait pas'], ok ? `${N} = ${S} : d’après la réciproque du théorème de Pythagore, l’angle est droit.` : `${N} ≠ ${S} : l’égalité de Pythagore n’est pas vérifiée, l’angle n’est pas droit.`)];
    return q;
  },
  c9() {
    const [a, b, c] = this._p(this.SCALED);
    return this._num(`Un parc rectangulaire mesure ${b} m sur ${a} m. Léa coupe par la diagonale au lieu de longer deux côtés. Combien de mètres gagne-t-elle ?`, a + b - c, [c, a + b, b - a], `La diagonale mesure √${c * c} = ${c} m. En longeant les côtés, elle fait ${a} + ${b} = ${a + b} m. Elle gagne ${a + b} − ${c} = ${a + b - c} m.`, 'm', 'Calcule la diagonale, puis compare avec la somme des deux côtés.');
  },

  // ---------- py10 : deux triangles rectangles qui ont un côté commun ----------
  QUADS: ['ABCD', 'EFGH', 'IJKL', 'MNPQ', 'RSTU'],
  // [AB, BC, CD, AD] : ABC rectangle en B, ACD rectangle en C ; AC n'est pas un nombre entier
  DUOS: [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [2, 6, 3, 7], [2, 6, 9, 11], [3, 6, 6, 9], [4, 4, 7, 9], [4, 6, 12, 14], [4, 7, 4, 9], [4, 8, 8, 12], [4, 12, 6, 14], [5, 10, 10, 15], [6, 6, 7, 11], [6, 7, 6, 11], [6, 10, 15, 19], [6, 12, 12, 18], [8, 9, 12, 17], [8, 12, 9, 17], [2, 5, 14, 15], [2, 10, 11, 15]],
  // Tirage refait tant qu'un côté est trop court sur le dessin (étiquettes illisibles)
  _duo(hide) { for (;;) { const T = this._duo1(hide), [R, P, Q] = this.layout(T.fig.tri).p; if (Math.min(Math.hypot(P[0] - R[0], P[1] - R[1]), Math.hypot(Q[0] - R[0], Q[1] - R[1])) >= 40) return T; } },
  _duo1(hide) {
    let [a, b, c, d] = this._p(this.DUOS); if (this._p([0, 1])) [a, b] = [b, a];
    const [A, B, C, D] = this._p(this.QUADS), n = a * a + b * b, u = v => `${v} cm`;
    return { A, B, C, D, a, b, c, d, n, AB: A + B, BC: B + C, AC: A + C, CD: C + D, AD: A + D, fig: this.triFig({ n: [B, A, C], a, b, r: 90 * this._i(0, 3), s: this._p([1, -1]), len: { RP: u(a), RQ: u(b) }, duo: { n: D, d: c, qd: hide === 'CD' ? '?' : u(c), pd: hide === 'AD' ? '?' : u(d) } }) };
  },
  _two(T) { return `Le triangle ${T.A}${T.B}${T.C} est rectangle en ${T.B}. Le triangle ${T.A}${T.C}${T.D} est rectangle en ${T.C}.`; },
  a10() {
    const T = this._duo('AD'), { a, b, c, d, n } = T, early = Math.round(Math.sqrt(Math.round(Math.sqrt(n)) ** 2 + c * c) * 10) / 10;
    const q = this._num(`${this._two(T)} Combien mesure ${T.AD} ?`, d, [early, d * d, a + b + c], `${T.AC}² = ${a * a} + ${b * b} = ${n}. Puis ${T.AD}² = ${n} + ${c * c} = ${d * d}. Donc ${T.AD} = ${d}.`, 'cm', `Garde ${T.AC}² sans arrondir, puis calcule ${T.AD}².`);
    q.figure = T.fig; return q;
  },
  b10() {
    const T = this._duo('CD'), { a, b, c, d, n } = T, N = (v, w, note) => { const q = this._num('', v, w, '', '', note); return { choices: q.choices, right: q.answerIndex, write: q.write }; };
    const q = this._num(`${this._two(T)} Combien mesure ${T.CD} ?`, c, [Math.round(Math.sqrt(d * d + n) * 10) / 10, c * c, d - a], `${T.AC}² = ${a * a} + ${b * b} = ${n}. Puis ${T.CD}² = ${d * d} − ${n} = ${c * c}. Donc ${T.CD} = ${c}.`, 'cm', 'Prends la racine carrée du nombre trouvé.');
    q.figure = T.fig;
    q.subs = [{ t: `[${T.AC}] est l’hypoténuse de ${T.A}${T.B}${T.C}. Combien vaut ${T.AC}² ?`, e: `${a * a} + ${b * b} = ${n}. On garde ce nombre, sans arrondir.`, ...N(n, [(a + b) ** 2, a + b, 2 * (a + b)], 'Tu cherches l’hypoténuse : additionne les carrés.') },
      this._minus(T.CD, T.AD, T.AC),
      { t: `Combien vaut ${T.CD}² ?`, e: `${d * d} − ${n} = ${c * c}.`, ...N(c * c, [d * d + n, Math.abs(d * d - n * n), Math.abs(d - n)], `Soustrais ${n} au carré de ${d}.`) },
      { t: `Combien mesure ${T.CD} ?`, choices: q.choices, right: q.answerIndex, e: `√${c * c} = ${c}.`, write: q.write }];
    return q;
  },
  c10() {
    const [A, B, C, D] = this._p(this.QUADS), [n] = this._root(11), c = this._i(3, 12);
    return this._num(`Le triangle ${A}${C}${D} est rectangle en ${C}. On sait que ${A}${C}² = ${n} et que ${C}${D} = ${c} cm. Combien vaut ${A}${D}² ?`, n + c * c, [n + c, n * n + c * c, n + 2 * c], `${A}${C}² vaut déjà ${n}. On ajoute le carré de ${c} : ${n} + ${c * c} = ${n + c * c}.`, '', `Le carré de ${A}${C} est déjà connu.`);
  },
  d10() {
    const o = this._round(() => { const [m] = this._root(11), c = this._i(3, 9); return { m, c0: c, n: m + c * c }; }), early = Math.round(Math.sqrt(Math.round(Math.sqrt(o.m)) ** 2 + o.c0 ** 2) * 10) / 10, [A, , , D] = this._p(this.QUADS), f = A + D;
    return this._num(`On trouve ${f}² = ${o.m} + ${o.c0 ** 2} = ${o.n}. La calculatrice affiche ${o.show} pour √${o.n}. Quelle est la longueur ${f}, arrondie au dixième ?`, o.r, [o.other, early, o.c], `On arrondit seulement à la fin : ${f} ≈ ${this._v(o.r)}.`, 'cm', 'Regarde le chiffre des centièmes.');
  },

  // ---------- py11 : problèmes de brevet, choisir le bon calcul ----------
  // Rectangles [longueur, largeur, diagonale] en mètres
  RECTS: [[7.7, 3.6, 8.5], [8, 3.9, 8.9], [7.2, 6.5, 9.7], [9.1, 6, 10.9], [5.6, 3.3, 6.5], [4.5, 2.8, 5.3], [5.5, 4.8, 7.3], [6, 1.1, 6.1]],
  a11() {
    const [a, b, c] = this._p(this.RECTS), v = x => this._v(x), side = this._p([0, 1]), S = x => this._sq(x);
    const t = this._p(side ? [`Une pelouse rectangulaire a une longueur de ${v(a)} m. Sa diagonale mesure ${v(c)} m. Combien mesure sa largeur ?`, `Un terrain rectangulaire a une largeur de ${v(b)} m. Sa diagonale mesure ${v(c)} m. Combien mesure sa longueur ?`]
      : [`Un mur de hangar rectangulaire mesure ${v(a)} m sur ${v(b)} m. Une barre le renforce en diagonale. Combien mesure cette barre ?`, `Une scène rectangulaire mesure ${v(a)} m sur ${v(b)} m. On tend une guirlande en diagonale. Combien mesure cette guirlande ?`]);
    const [x, y, z] = side ? (/largeur de/.test(t) ? [c, b, a] : [c, a, b]) : [a, b, c], sg = side ? '−' : '+', other = Math.round(Math.sqrt(side ? S(x) + S(y) : Math.abs(S(x) - S(y))) * 10) / 10;
    return this._num(t, z, [other, LitKit._r(side ? x - y : x + y), S(z)], `Un rectangle a des angles droits, et la diagonale est l’hypoténuse. ${v(S(x))} ${sg} ${v(S(y))} = ${v(S(z))} et √${v(S(z))} = ${v(z)}.`, 'm', side ? 'La diagonale est l’hypoténuse : soustrais les carrés.' : 'La diagonale est l’hypoténuse : additionne les carrés.');
  },
  // [ED, AE, AD, EB, BD] : A, E, B alignés, [ED] commun aux deux triangles rectangles en E
  LINES: [[20, 21, 29, 48, 52], [60, 32, 68, 63, 87], [60, 32, 68, 91, 109], [60, 63, 87, 91, 109], [56, 33, 65, 90, 106], [40, 42, 58, 75, 85], [48, 55, 73, 90, 102]],   // ni trop fins ni trop plats : les longueurs restent lisibles
  _line() {
    let [h, x, c1, y, c2] = this._p(this.LINES); if (this._p([0, 1])) [x, c1, y, c2] = [y, c2, x, c1];
    const [A, E, B, D] = this._p(this.QUADS), sd = (p, q) => [p, q].sort().join(''), u = v => `${v} cm`, AE = sd(A, E), ED = sd(E, D), AD = sd(A, D), EB = sd(E, B), BD = sd(B, D), N = c1 * c1;
    const q = this._num(`Les points ${A}, ${E} et ${B} sont alignés. Aucun angle droit n’est donné. Combien mesure ${BD} ?`, c2, [h + y, c2 * c2, c1], `${AD}² = ${AE}² + ${ED}² = ${N} : ${AED(A, E, D)} est rectangle en ${E}, donc ${AED(B, E, D)} aussi. ${BD}² = ${y * y} + ${h * h} = ${c2 * c2} et ${BD} = ${c2}.`, 'cm', 'Prends la racine carrée du nombre trouvé.');
    function AED(p, r, s) { return [p, r, s].sort().join(''); }
    q.figure = this.triFig({ n: [E, D, A], a: h, b: x, r: 270, s: -1, code: false, len: { RP: u(h), RQ: u(x), PQ: u(c1) }, ext: { n: B, d: y, rb: u(y), pb: '?' } });
    const two = this._num('', c2 * c2, [(h + y) ** 2, h + y, 2 * (h + y)], '', '', 'Tu cherches l’hypoténuse : additionne les carrés.');
    q.subs = [this._step(`${AD}² = ${N} et ${AE}² + ${ED}² = ${x * x} + ${h * h} = ${N}. Que peut-on conclure ?`, `${AED(A, E, D)} est rectangle en ${E}`, [`${AED(A, E, D)} est rectangle en ${D}`, `${AED(A, E, D)} n’est pas rectangle`], `C’est égal : d’après la réciproque du théorème de Pythagore, l’angle droit est en face de [${AD}].`),
      this._step(`Pourquoi ${AED(B, E, D)} est-il rectangle en ${E} ?`, `${A}, ${E} et ${B} sont alignés`, ['Cela se voit sur le dessin', `[${ED}] est le plus grand côté`], 'Un angle plat mesure 180° : 180° − 90° = 90°.'),
      { t: `Combien vaut ${BD}² ?`, choices: two.choices, right: two.answerIndex, e: `[${BD}] est l’hypoténuse : ${y * y} + ${h * h} = ${c2 * c2}.`, write: two.write },
      { t: `Combien mesure ${BD} ?`, choices: q.choices, right: q.answerIndex, e: `√${c2 * c2} = ${c2}.`, write: q.write }];
    return q;
  },
  // Un coin à contrôler : le plus souvent, il n'est pas droit
  _corner() {
    const ok = this._p([0, 0, 1]) === 1, l = ok ? this._p([[6, 8, 10], [5, 12, 13], [8, 15, 17]]) : this._p([[4, 7, 8], [5, 8, 9], [6, 7, 9], [7, 9, 11], [4, 8, 9], [5, 9, 10], [6, 9, 11], [7, 11, 13]]), [a, b, c] = this._p([0, 1]) ? l : [l[1], l[0], l[2]], S = a * a + b * b, N = c * c, [A, B, C, D] = this._p(this.QUADS), thing = this._p(['Une terrasse', 'Une dalle', 'Un potager', 'Une cour']);
    const q = LitKit._q(`${thing} a quatre coins : ${A}, ${B}, ${C} et ${D}. On mesure ${A}${B} = ${a} m, ${B}${C} = ${b} m et ${A}${C} = ${c} m. Le coin ${B} est-il un angle droit ?`, ok ? `Oui : ${N} = ${S}` : `Non : ${N} ≠ ${S}`, [ok ? `Non : ${N} ≠ ${S}` : `Oui : ${N} et ${S} sont proches`, `Oui : ${a} + ${b} > ${c}`, `Non : ${a} + ${b} ≠ ${c}`], `${A}${C}² = ${N} et ${A}${B}² + ${B}${C}² = ${a * a} + ${b * b} = ${S}. ${ok ? 'C’est égal : le coin est droit.' : 'C’est différent : le coin n’est pas droit.'}`);
    const one = this._num('', N, [2 * c, c + 2, S + 2], '', '', 'Multiplie la longueur par elle-même.'), two = this._num('', S, [(a + b) ** 2, a + b, 2 * (a + b)], '', '', 'Calcule d’abord chaque carré, puis additionne.');
    q.subs = [this._step('Que doit-on faire ?', 'Comparer deux calculs séparés', ['Additionner pour trouver l’hypoténuse', 'Soustraire pour trouver un côté'], 'On connaît trois longueurs et aucun angle droit n’est donné : on teste l’égalité de Pythagore.'),
      { t: `Combien vaut ${A}${C}² ?`, choices: one.choices, right: one.answerIndex, e: `${c} × ${c} = ${N}.`, write: one.write },
      { t: `Combien vaut ${A}${B}² + ${B}${C}² ?`, choices: two.choices, right: two.answerIndex, e: `${a * a} + ${b * b} = ${S}.`, write: two.write },
      this._step(`Le coin ${B} est-il droit ?`, ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui', 'On ne sait pas'], ok ? `${N} = ${S} : d’après la réciproque du théorème de Pythagore, le coin est droit.` : `${N} ≠ ${S} : l’égalité de Pythagore n’est pas vérifiée, le coin n’est pas droit.`)];
    return q;
  },
  // v : 1 = deux triangles et points alignés, 2 = coin à contrôler, sinon au hasard
  b11({ v } = {}) { return (v || this._p([1, 2])) === 1 ? this._line() : this._corner(); },
  TOOLS: ['Additionner les carrés', 'Soustraire les carrés', 'Comparer deux calculs séparés', 'Rien : il manque une information'],
  c11() {
    const { name, n, hyp, l1, l2 } = this._right(), [a, b, c] = this._triple(), k = this._i(0, 3), rt = `Le triangle ${name} est rectangle en ${n[0]}`;
    const t = [`${rt}, avec ${l1} = ${a} cm et ${l2} = ${b} cm. On cherche ${hyp}.`, `${rt}, avec ${hyp} = ${c} cm et ${l1} = ${a} cm. On cherche ${l2}.`, `Dans le triangle ${name}, on a ${l1} = ${a} cm, ${l2} = ${b} cm et ${hyp} = ${c} cm. Est-il rectangle ?`, `Dans le triangle ${name}, on a ${l1} = ${a} cm et ${l2} = ${b} cm. On cherche ${hyp}.`][k];
    const e = [`[${hyp}] est l’hypoténuse : on additionne les carrés.`, `[${l2}] est un côté de l’angle droit : on soustrait les carrés.`, 'On connaît trois longueurs : on compare le carré du plus grand côté et la somme des deux autres carrés.', 'Aucun angle droit n’est donné ni prouvé : on ne peut pas utiliser le théorème de Pythagore.'][k];
    return LitKit._q(`${t} Que fait-on ?`, this.TOOLS[k], this.TOOLS.filter((_, i) => i !== k), e);
  },

  // Une longueur reste sur une seule ligne : « JK = 12 cm »
  tie(s) { return EqKit.tie(s).replace(/(\b[A-Z]{2}) =/g, '$1\u00a0=').replace(/(\d) (?=(?:cm²|cm|m)(?![a-zà-ÿ]))/g, '$1\u00a0'); },
  question(kind, o) {
    const q = this[kind](o || {}), tie = s => this.tie(s), F = q.figure && q.figure.tri, ch = t => String(t).replace(/ (?=[<≈=÷×]|et |cm|m\b)|(?<=[<≈=÷×]) |(?<=\bet) /g, '\u00a0');
    if (F && !F.wall && !F.rect && !F.duo && !F.ext) for (let i = 0; i < 90 && this.labels(F).clash; i++) F.r = 15 * this._i(0, 23);   // longueurs et lettres se touchent : on tourne le triangle
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}${/\d/.test(q.prompt) || q.figure ? '' : q.choices[q.answerIndex]}`;
    if (!/\d/.test(q.prompt) && !q.figure && !q.sig) q.sig = '|' + q.choices[q.answerIndex];
    for (const k of ['prompt', 'explain']) q[k] = tie(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w) { if (w.note) w.note = tie(w.note); if (w.mode === 'num') w.pos = true; }   // une longueur : pas de touche « − »
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'pythagore', make() { return PythKit.question(kind); } });
for (const kind of ['a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'pythagore', make() { return PythKit.question(kind); } });
