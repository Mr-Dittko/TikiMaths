/* ===== 2 · DATA QUESTIONS « SYMÉTRIES ET TRANSFORMATIONS » : 6e, sy1 à sy5 (reconnaître, axes d'une figure, quadrillage, papier blanc, ce qui est conservé). Aucun DOM. Notes : docs/contenu/symetries_transformations_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries et l'évaluation. Le chiffre est le numéro de la leçon.
   `geo.info` garde les données de la figure : les tests recalculent la réponse à partir d'elle et de l'énoncé. */
const SymKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _mix(a) { return LitKit._mix(a); },
  _names(n) { return AngKit._names(n); },
  _step(t, right, wrongs, e) { return AngKit._step(t, right, wrongs, e); },
  // Réponse entière, à écrire ; `u` = unité ('cm', '°', ' ' pour aucune)
  _num(prompt, val, wrongs, explain, u = '', note) {
    const w = []; for (const x of [...wrongs, val + 1, val + 2, val + 3, val - 1]) if (w.length < 3 && x >= 0 && x !== val && !w.includes(x)) w.push(x);
    const s = x => x + (u === '°' ? '°' : u ? ' ' + u : ''), q = LitKit._q(prompt, s(val), w.map(s), explain); q.write = { mode: 'num', target: String(val), show: s(val), pos: true, note, ...(u ? { unit: u } : {}) }; return q;
  },
  _stepNum(t, val, wrongs, e, u, note) { const q = this._num('', val, wrongs, e, u, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },

  // ---------- symétrie axiale ----------
  // Axe d'un quadrillage : { k: 'v', c } droite verticale x = c ; 'h' : y = c ; 'd' : y = x + c (monte vers la droite) ; 'e' : y = c − x (descend vers la droite)
  flip(a, [x, y]) { return a.k === 'v' ? [2 * a.c - x, y] : a.k === 'h' ? [x, 2 * a.c - y] : a.k === 'd' ? [y - a.c, x + a.c] : [a.c - y, a.c - x]; },
  // Symétrique par rapport à la droite qui passe par P, d'angle t (en degrés)
  over([px, py], t, [x, y]) { const r = 2 * t * Math.PI / 180, u = x - px, v = y - py; return [px + u * Math.cos(r) + v * Math.sin(r), py + u * Math.sin(r) - v * Math.cos(r)]; },
  AXE: { v: 'verticale', h: 'horizontale', d: 'en diagonale', e: 'en diagonale' },

  // ---------- figures (format `geo` d'AireKit) ----------
  /* Un ou plusieurs dessins côte à côte sur quadrillage. o = { panels, s (côté d'un carreau), gap, alt, info }
     dessin = { w, h, grid, axis, name (nom de l'axe), polys: [[points, classe]], segs: [[P, Q, classe]], dots: [[P, nom, [dx, dy]]], centers: [[P, nom, [dx, dy]]], texts: [[P, texte, classe]], line: [P, angle, longueur], under, arrows: [[P, Q]] (flèche de P à Q), turns: [[centre, rayon, angle de départ, angle d'arrivée]] (flèche tournante) } */
  sheet(o) {   // si un nom dépasse en haut, on descend tout ; en bas, on agrandit le cadre
    const wide = e => 5 * String(e.t).length + 1, raise = g => { const T = g.geo.els.filter(e => e.t), n = T.find(e => e.c === 'gaxn'); if (n && T.some(e => e !== n && Math.abs(e.x - n.x) < wide(e) + wide(n) && Math.abs(e.y - n.y) < 13)) n.y -= 14; return g; };   // nom de l'axe trop près d'un point : plus haut
    const f = raise(this._sheet(o, 0)), up = Math.ceil(Math.max(0, ...f.geo.els.filter(e => e.t).map(e => 14 - e.y))), g = up ? raise(this._sheet(o, up)) : f; g.geo.H = Math.ceil(Math.max(g.geo.H, ...g.geo.els.filter(e => e.t).map(e => e.y + 6))); return g;
  },
  _sheet(o, up) {
    const s = o.s || 20, gap = o.gap || 14, els = [], L = o.panels, rd = v => Math.round(v * 10) / 10, path = (l, z) => 'M' + l.map(p => p.map(rd).join(' ')).join('L') + (z ? 'z' : ''), total = L.reduce((t, p) => t + p.w * s, 0) + gap * (L.length - 1);
    const head = up + (L.some(p => p.axis && p.axis.k !== 'h' && p.name) ? 22 : L.some(p => p.axis) ? 6 : 4); let x0 = (300 - total) / 2, bottom = 0;
    for (const p of L) {
      const X = ([x, y]) => [x0 + x * s, head + (p.h - y) * s], line = (c, a, b) => els.push({ c, d: path([X(a), X(b)]) }), txt = (c, [x, y], t) => els.push({ t, x: rd(x), y: rd(y), a: 'middle', c });
      if (p.grid) { els.push({ c: 'gpg', d: [...Array.from({ length: p.w + 1 }, (_, i) => path([X([i, 0]), X([i, p.h])])), ...Array.from({ length: p.h + 1 }, (_, i) => path([X([0, i]), X([p.w, i])]))].join('') }); }
      (p.polys || []).forEach(([l, c]) => els.push({ c: c || 'gs', d: path(l.map(X), true) }));
      (p.segs || []).forEach(([a, b, c]) => line(c || 'gk', a, b));
      if (p.line) { const [P, t, len] = p.line, q = z => AngKit._at(P, t, z * len / 2); line('gax', q(-1), q(1)); }
      if (p.axis) { const { k, c } = p.axis, e = p.grid ? 0.25 : 0; let a, b;
        if (k === 'v') { a = [c, -e]; b = [c, p.h + e]; } else if (k === 'h') { a = [-e, c]; b = [p.w + e, c]; }
        else if (k === 'd') { const lo = Math.max(0, -c), hi = Math.min(p.w, p.h - c); a = [lo - e, lo - e + c]; b = [hi + e, hi + e + c]; } else { const lo = Math.max(0, c - p.h), hi = Math.min(p.w, c); a = [hi + e, c - hi - e]; b = [lo - e, c - lo + e]; }
        line('gax', a, b); if (p.name) { const [x, y] = X(b); txt('gaxn', k === 'h' ? [x + 17, y + 5.5] : k === 'v' ? [x, y - 5] : [x + (k === 'd' ? 13 : -13), y - 2], p.name); } }
      (p.arrows || []).forEach(([a, b]) => { const u = X(a), v = X(b), l = Math.hypot(v[0] - u[0], v[1] - u[1]), d = [(v[0] - u[0]) / l, (v[1] - u[1]) / l], z = Math.min(9, l / 3), e = [v[0] - d[0] * z, v[1] - d[1] * z]; els.push({ c: 'gar', d: path([u, e]) }, { c: 'garh', d: path([v, [e[0] - d[1] * z / 2, e[1] + d[0] * z / 2], [e[0] + d[1] * z / 2, e[1] - d[0] * z / 2]], true) }); });
      (p.turns || []).forEach(([C, r, from, to]) => { const n = Math.ceil(Math.abs(to - from) / 6), at = t => X(AngKit._at(C, t, r)), z = 10 / (r * s) * 180 / Math.PI * Math.sign(to - from), q = (t, d) => X(AngKit._at(C, t, r + d / s)); els.push({ c: 'gar', d: path(Array.from({ length: n + 1 }, (_, i) => at(from + (to - z / 2 - from) * i / n))) }, { c: 'garh', d: path([q(to, 0), q(to - z, 4.5), q(to - z, -4.5)], true) }); });
      (p.dots || []).forEach(([P, n, off]) => { const [x, y] = X(P), z = 4.5; els.push({ c: 'gk', d: path([[x - z, y - z], [x + z, y + z]]) + path([[x - z, y + z], [x + z, y - z]]) }); if (n) { const [dx, dy] = off || [-10, -6]; txt(p.halo ? 'gv ghl' : 'gv', [x + dx, y + dy + 1], n); } });
      (p.centers || []).forEach(([P, n, off]) => { const [x, y] = X(P).map(rd), [dx, dy] = off || [0, -9]; els.push({ c: 'gct', d: `M${rd(x - 3.6)} ${y}a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0z` }); if (n) txt('gcn', [x + dx, y + dy], n); });   // centre d'un demi-tour
      (p.texts || []).forEach(([P, t, c]) => { const [x, y] = X(P); txt(c || 'gv', [x, y + 5.5], t); });
      if (p.under) txt('gv', [x0 + p.w * s / 2, head + p.h * s + 20], p.under);
      bottom = Math.max(bottom, head + p.h * s + (p.under ? 26 : p.grid ? 0.25 * s + 4 : 4)); x0 += p.w * s + gap;
    }
    return { m: 'draw', geo: { W: 300, H: Math.ceil(bottom), els, alt: o.alt, ...(o.info ? { info: o.info } : {}) } };
  },
  // Motifs sans aucune symétrie (points du quadrillage, coin en bas à gauche en 0 ; 0)
  MOTIFS: [
    [[0, 0], [0, 3], [1, 3], [1, 1], [2, 1], [2, 0]], [[0, 0], [0, 4], [2, 4], [2, 3], [1, 3], [1, 0]], [[0, 0], [0, 4], [2, 4], [2, 2], [1, 2], [1, 0]], [[0, 0], [0, 4], [2, 0]],
    [[0, 0], [0, 3], [2, 4], [2, 0]], [[0, 0], [1, 4], [3, 1]], [[0, 1], [2, 1], [2, 4], [3, 1], [2, 0], [1, 0]], [[0, 0], [0, 2], [1, 2], [1, 3], [3, 3], [3, 2], [2, 2], [2, 0]], [[0, 0], [0, 3], [3, 4], [2, 0]], [[0, 0], [0, 4], [1, 3], [1, 2], [3, 2], [3, 0]]
  ],
  same(P, Q) { const k = l => l.map(p => p.join()).sort().join(' '); return k(P) === k(Q); },
  box(l) { const x = l.map(p => p[0]), y = l.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; },
  move(l, dx, dy) { return l.map(([x, y]) => [x + dx, y + dy]); },
  // Quatre figures 2 possibles : symétrique, glissée, tournée d'un demi-tour (à la place du symétrique), symétrique mais plus loin de l'axe
  variants(M, a, far = 1) {
    const S = M.map(p => this.flip(a, p)), b = this.box(S), at = l => { const c = this.box(l); return this.move(l, Math.round((b[0] + b[2] - c[0] - c[2]) / 2), Math.round((b[1] + b[3] - c[1] - c[3]) / 2)); };
    const out = { v: [1, 0], h: [0, 1], d: [-1, 1], e: [1, 1] }[a.k], c = this.box(M), z = Math.sign((b[0] + b[2] - c[0] - c[2]) * out[0] + (b[1] + b[3] - c[1] - c[3]) * out[1]);
    // glissée ou tournée : à la place du symétrique, écartée de l'axe si elle le touche
    const clear = l => { for (let i = 0; i < 4 && l.some(p => this.side(a, p) !== this.side(a, S[0])); i++) l = this.move(l, z * out[0], z * out[1]); return l; };
    return { yes: S, slide: clear(at(M)), turn: clear(at(M.map(([x, y]) => [-x, -y]))), far: this.move(S, z * out[0] * far, z * out[1] * far) };
  },
  // Dessin d'une paire : figure 1 (bleue), axe, figure 2 (orange)
  pair(M, N, a, w, h, o) { return { w, h, axis: a, name: '(d)', polys: [[M, 'gs'], [N, 'gsi']], ...o }; },
  _pose(a, w, h, far = 1) {   // un motif placé d'un côté de l'axe, avec toutes ses variantes dans le quadrillage
    for (let i = 0; i < 1500; i++) {
      let M = this._p(this.MOTIFS); if (Math.random() < 0.5) M = M.map(([x, y]) => [-x, y]); if (Math.random() < 0.5) M = M.map(([x, y]) => [x, -y]); const b = this.box(M); M = this.move(M, this._int(0, w) - b[0], this._int(0, h) - b[1]);
      const V = this.variants(M, a, far), near = Math.min(...M.map(p => { const q = this.flip(a, p); return Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); })), side = new Set(M.map(p => this.side(a, p)));
      if (side.size > 1 || side.has(0) || near > 5) continue; if ([M, ...Object.values(V)].some(l => l.some(([x, y]) => x < 0 || y < 0 || x > w || y > h))) continue;
      const one = [...M.map(p => this.side(a, p))][0]; if (Object.values(V).some(l => l.some(p => this.side(a, p) !== -one))) continue;
      const K = Object.values(V); if (K.some((x, j) => K.some((y, k) => j < k && this.same(x, y)))) continue;
      return { M, V };
    }
    throw new Error('motif impossible à placer');
  },
  side(a, [x, y]) { return Math.sign(a.k === 'v' ? x - a.c : a.k === 'h' ? y - a.c : a.k === 'd' ? y - x - a.c : x + y - a.c); },

  // ---------- sy1 : reconnaître une symétrie axiale ----------
  WHY: { yes: 'En pliant le long de (d), les deux figures se superposent.', slide: 'La figure 1 a glissé : elle n’est pas retournée.', turn: 'La figure 1 a fait un demi-tour : en pliant, les deux figures ne se superposent pas.', far: 'La figure 2 est plus loin de (d) que la figure 1.' },
  a1() {
    const a = { k: 'v', c: this._int(5, 7) }, { M, V } = this._pose(a, 12, 5), k = this._p(['yes', 'yes', 'slide', 'turn', 'far']), C = { yes: 'Oui', slide: 'Non, elle a glissé', turn: 'Non, elle a fait un demi-tour', far: 'Non, elle est trop loin de (d)' }, mid = l => { const b = this.box(l); return (b[0] + b[2]) / 2; };
    const f = this.sheet({ s: 18, panels: [this.pair(M, V[k], a, 12, 5, { grid: true, texts: [[[mid(M), -1], '1'], [[mid(V[k]), -1], '2']] })], alt: `Figure 1 sur les points ${this.list(M)}. Figure 2 sur les points ${this.list(V[k])}. L’axe (d) est la droite verticale ${a.c}.`, info: { M, N: V[k], a } });
    return { ...LitKit._q('La figure 2 est-elle la symétrique de la figure 1 par rapport à (d) ?', C[k], Object.keys(C).filter(x => x !== k).map(x => C[x]), this.WHY[k]), figure: f };
  },
  list(l) { return l.map(p => `(${p.join(' ; ')})`).join(', '); },
  QUADS: [[[1, 0], [0, 2], [2, 4], [3, 1]], [[0, 1], [1, 4], [3, 3], [2, 0]], [[0, 0], [1, 3], [3, 4], [3, 1]], [[0, 2], [2, 4], [3, 2], [1, 0]]],
  // Figure à quatre sommets nommés et sa symétrique, noms écrits à l'extérieur
  _twins(a, w, h, s) {
    const n = this._names(8); let P; do { const Q = this._p(this.QUADS), b = this.box(Q); P = this.move(Q, a.c - this._int(1, 2) - b[2], this._int(0, h - b[3])); } while (P.some(p => p[0] < 0 || (p[1] === h && a.c - p[0] < 2))); const S = P.map(p => this.flip(a, p));
    const out = l => { const c = [0, 1].map(i => l.reduce((t, p) => t + p[i], 0) / 4); return l.map(p => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); return [(p[0] - c[0]) / d * 13, (c[1] - p[1]) / d * 12 + 5]; }); };
    const R = this._mix([0, 1, 2, 3]), N1 = n.slice(0, 4), N2 = [0, 1, 2, 3].map(i => n[4 + R[i]]);
    return { P, S, N1, N2, fig: this.sheet({ s, panels: [{ w, h, axis: a, name: '(d)', grid: true, polys: [[P, 'gs'], [S, 'gsi']], dots: [...P.map((p, i) => [p, N1[i], out(P)[i]]), ...S.map((p, i) => [p, N2[i], out(S)[i]])] }], alt: `Deux figures symétriques par rapport à la droite verticale (d). Première figure : ${N1.map((x, i) => `${x} (${P[i].join(' ; ')})`).join(', ')}. Seconde figure : ${N2.map((x, i) => `${x} (${S[i].join(' ; ')})`).join(', ')}.`, info: { at: Object.fromEntries([...N1.map((x, i) => [x, P[i]]), ...N2.map((x, i) => [x, S[i]])]), a } }) };
  },
  b1() {
    const { N1, N2, fig } = this._twins({ k: 'v', c: 5 }, 10, 4, 22), [i, j, k] = this._mix([0, 1, 2, 3]), L = 'Les deux figures sont symétriques par rapport à (d).', sd = (n, x) => `[${n[x]}${n[(x + 1) % 4]}]`, o = N2.filter((_, x) => x !== i), T = `On déplie. Quel point est le symétrique de ${N2[k]} ?`;
    return { ...LitKit._q(`${L} ${T}`, N1[k], N1.filter((_, x) => x !== k), `En pliant, ${N2[k]} arrive sur ${N1[k]}.`), long: L, figure: fig, subs: [
      this._step(`On plie le long de (d). Sur quel point arrive ${N1[i]} ?`, N2[i], o, `${N1[i]} et ${N2[i]} sont à la même distance de (d), sur la même ligne.`),
      this._step(`Quel segment est le symétrique de ${sd(N1, j)} ?`, sd(N2, j), [1, 2, 3].map(z => sd(N2, (j + z) % 4)), `${N1[j]} arrive sur ${N2[j]} et ${N1[(j + 1) % 4]} arrive sur ${N2[(j + 1) % 4]}.`),
      this._step(T, N1[k], N1.filter((_, x) => x !== k), `En pliant, ${N2[k]} arrive aussi sur ${N1[k]}.`)] };
  },
  // Quatre petits dessins numérotés, un seul est juste
  _four(a, w, h, s) {
    const { M, V } = this._pose(a, w, h, a.k === 'v' ? 2 : 1), K = this._mix(['yes', 'slide', 'turn', 'far']), i = K.indexOf('yes');
    const f = this.sheet({ s, gap: 14, panels: K.map((k, j) => ({ ...this.pair(M, V[k], a, w, h), name: '', under: String(j + 1) })), alt: `Quatre dessins. Sur chacun, une droite ${this.AXE[a.k]} et deux figures. ${K.map((k, j) => `Dessin ${j + 1} : figure sur ${this.list(V[k])}.`).join(' ')} L’autre figure est toujours sur ${this.list(M)}.`, info: { M, L: K.map(k => V[k]), a } });
    return { ...LitKit._q('Sur quel dessin les deux figures sont-elles symétriques par rapport à la droite ?', `Dessin ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `Dessin ${j + 1}`), `Sur le dessin ${i + 1}, les deux figures se superposent en pliant le long de la droite.`), figure: f };
  },
  c1() { return this._four({ k: 'v', c: 5 }, 10, 5, 6.2); },
  SEEN1: ['Une montagne et son reflet dans un lac', 'Les deux ailes d’un papillon', 'Une tache d’encre sur une feuille pliée', 'Ton visage et son image dans un miroir', 'Une paire de lunettes : les deux verres', 'Tes deux mains posées paume contre paume', 'Les deux moitiés d’un cœur découpé dans du papier plié'],
  NOT1: ['Un ascenseur qui monte', 'Une roue de vélo qui tourne', 'Un tiroir que l’on ouvre', 'Une photo que l’on agrandit', 'L’aiguille d’une montre qui avance', 'Une valise sur un tapis roulant', 'Un ballon que l’on gonfle', 'Une vis que l’on tourne'],
  d1() { return LitKit._q('Quelle situation fait penser à une symétrie axiale ?', this._p(this.SEEN1), this._mix(this.NOT1).slice(0, 3), 'On imagine un pli : une moitié vient se superposer à l’autre.'); },
  TRUE1: ['Deux figures symétriques se superposent en pliant le long de l’axe.', 'Deux figures symétriques ont la même taille.', 'L’axe d’une symétrie axiale est une droite.', 'Deux figures symétriques sont à la même distance de l’axe.', 'Le symétrique d’une figure est une figure retournée.'],
  FALSE1: ['Deux figures de même forme sont toujours symétriques.', 'Une figure qui glisse donne une figure symétrique.', 'Le symétrique d’une figure est plus petit qu’elle.', 'L’axe d’une symétrie axiale est toujours vertical.', 'L’axe d’une symétrie axiale est un point.', 'Un demi-tour donne toujours la même figure qu’un pli.'],
  _true(T, F) { const r = this._p(T); return LitKit._q('Quelle phrase est vraie ?', r, this._mix(F).slice(0, 3), 'Imagine le pli le long de l’axe pour contrôler chaque phrase.'); },
  e1() { return this._true(this.TRUE1, this.FALSE1); },

  // ---------- sy2 : les axes de symétrie d'une figure ----------
  _ring(n, r, t0 = 90, r2) { const m = r2 ? 2 * n : n; return Array.from({ length: m }, (_, i) => AngKit._at([0, 0], t0 + i * 360 / m, r2 && i % 2 ? r2 : r)); },
  // Figures : sommets (centrées à peu près) et angles des axes. Les axes passent par `o`
  get SHAPES() {
    if (this._shapes) return this._shapes; const r = this._ring.bind(this), every = n => Array.from({ length: n }, (_, i) => (90 + i * 180 / n) % 180);
    const L = { cerf: ['un cerf-volant', [[0, 5], [3, 1.5], [0, -5], [-3, 1.5]], [90]], rect: ['un rectangle', [[-5, -3], [5, -3], [5, 3], [-5, 3]], [0, 90]], carre: ['un carré', [[-4, -4], [4, -4], [4, 4], [-4, 4]], [0, 45, 90, 135]], los: ['un losange', [[0, 5], [3, 0], [0, -5], [-3, 0]], [0, 90]],
      iso: ['un triangle isocèle', [[0, 5], [3, -4], [-3, -4]], [90]], equi: ['un triangle équilatéral', r(3, 5), every(3)], para: ['un parallélogramme', [[-5.5, -3], [2.5, -3], [5.5, 3], [-2.5, 3]], []], tri: ['un triangle quelconque', [[-4.5, -3], [4.5, -3], [2.5, 4]], []],
      trap: ['un trapèze', [[-5, -3], [5, -3], [2.5, 3], [-2.5, 3]], [90]], hexa: ['un hexagone régulier', r(6, 4.8), every(6)], star: ['une étoile à cinq branches', r(5, 5, 90, 2.1), every(5)], star4: ['une étoile à quatre branches', r(4, 5, 90, 1.9), every(4)], plus: ['une croix', [[-1.5, -5], [1.5, -5], [1.5, -1.5], [5, -1.5], [5, 1.5], [1.5, 1.5], [1.5, 5], [-1.5, 5], [-1.5, 1.5], [-5, 1.5], [-5, -1.5], [-1.5, -1.5]], [0, 45, 90, 135]],
      arrow: ['une flèche', [[-1.3, -5], [1.3, -5], [1.3, 1], [3.6, 1], [0, 5], [-3.6, 1], [-1.3, 1]], [90]], ell: ['un L', [[-2.5, -5], [3, -5], [3, -2.5], [0, -2.5], [0, 5], [-2.5, 5]], []], ess: ['un éclair', [[-5, -2.5], [1.5, -2.5], [1.5, 0], [5, 0], [5, 2.5], [-1.5, 2.5], [-1.5, 0], [-5, 0]], []], haa: ['un H', [[-4, -5], [-1.6, -5], [-1.6, -1.2], [1.6, -1.2], [1.6, -5], [4, -5], [4, 5], [1.6, 5], [1.6, 1.2], [-1.6, 1.2], [-1.6, 5], [-4, 5]], [0, 90]], tee: ['un T', [[-1.3, -5], [1.3, -5], [1.3, 2.4], [4.5, 2.4], [4.5, 5], [-4.5, 5], [-4.5, 2.4], [-1.3, 2.4]], [90]], penta: ['un pentagone régulier', r(5, 4.8), every(5)] };
    return (this._shapes = Object.fromEntries(Object.entries(L).map(([k, [name, pts, axes]]) => [k, { name, pts, axes }])));
  },
  turn(l, t) { const r = t * Math.PI / 180; return l.map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]); },
  // Dessins de figures avec, ou non, des droites. list = [[clé, [[angle, décalage]…], numéro ou légende]]
  shapes(list, o = {}) {
    const s = o.s || 9, w = o.w || 12, h = o.h || 11, c = [w / 2, h / 2], cut = o.len || 5.8;
    return this.sheet({ s, gap: o.gap === undefined ? 10 : o.gap, alt: o.alt, info: o.info, panels: list.map(([k, L, under, rot = 0]) => ({ w, h, under, polys: [[this.move(this.turn(this.SHAPES[k].pts, rot), ...c), 'gs']], segs: L.map(([t, d = 0]) => { const m = AngKit._at(c, t + rot + 90, d); return [AngKit._at(m, t + rot, -cut), AngKit._at(m, t + rot, cut), 'gax']; }) })) });
  },
  a2() {
    const k = this._p(Object.keys(this.SHAPES).filter(x => !['star4', 'penta'].includes(x) || Math.random() < 0.6)), S = this.SHAPES[k], n = S.axes.length, rot = this._p([0, 0, 20, 35, 60, 90, -25, 160]);
    const e = n ? (n === 1 ? 'Une seule droite partage la figure en deux moitiés qui se superposent en pliant.' : `On peut plier la figure de ${n} façons : chaque pli donne deux moitiés qui se superposent.`) : 'Aucun pli ne donne deux moitiés qui se superposent.';
    return { ...this._num('Combien d’axes de symétrie a cette figure ?', n, k === 'rect' || k === 'los' ? [4, 1, 0] : k === 'para' ? [2, 1, 4] : k === 'carre' ? [2, 1, 8] : k === 'equi' ? [1, 6, 2] : [n + 1, 2 * n, 1, 0, 2], e, '', 'Écris 0 si la figure n’a pas d’axe.'), figure: this.shapes([[k, [], '', rot]], { s: 11, alt: `Figure : ${S.name}.`, info: { pts: S.pts } }) };
  },
  // Quadrilatère A B C D : plis à essayer. [texte du pli, sommet choisi, sommet d'arrivée (null = aucun)]
  FOLD: {
    rectangle: { t: n => `${n} est un rectangle qui n’est pas un carré.`, n: 2, e: 'Les deux droites qui passent par les milieux des côtés opposés sont ses axes. Pas les diagonales.', f: [['M01', 0, 1], ['M12', 0, 3], ['D02', 1, null], ['D13', 0, null]] },
    losange: { t: n => `${n} est un losange qui n’est pas un carré.`, n: 2, e: 'Les deux droites qui portent les diagonales sont ses axes.', f: [['D02', 1, 3], ['D13', 0, 2], ['M01', 2, null]] },
    carré: { t: n => `${n} est un carré.`, n: 4, e: 'Les deux diagonales donnent deux axes. Les milieux des côtés opposés donnent les deux autres.', f: [['D02', 1, 3], ['M01', 0, 1], ['D13', 2, 0], ['M12', 1, 2]] },
    cerf: { t: n => `${n} est un cerf-volant, avec ${n[0]}${n[1]} = ${n[0]}${n[3]} et ${n[2]}${n[1]} = ${n[2]}${n[3]}. Ce n’est pas un losange.`, n: 1, e: 'Seule la droite qui relie les deux sommets entre les côtés égaux est un axe.', f: [['D02', 1, 3], ['D13', 0, null], ['D02', 3, 1]] },
    par: { t: n => `${n} est un parallélogramme qui n’est ni un rectangle, ni un losange.`, n: 0, e: 'Aucun pli ne superpose les deux moitiés.', f: [['D02', 1, null], ['D13', 0, null], ['M01', 2, null]] }
  },
  FOLDPTS: { rectangle: [[0, 0], [9, 0], [9, 5], [0, 5]], losange: [[0, 0], [4.5, -3], [9, 0], [4.5, 3]], carré: [[0, 0], [5.5, 0], [5.5, 5.5], [0, 5.5]], cerf: [[0, 0], [3, -3], [9, 0], [3, 3]], par: [[0, 0], [7, 0], [9.5, 4.5], [2.5, 4.5]] },
  b2() {
    const k = this._p(Object.keys(this.FOLD)), F = this.FOLD[k], n = this._names(4), nm = n.join(''), L = F.t(nm), i1 = this._int(0, F.f.length - 1), i2 = this._p(F.f.map((_, i) => i).filter(i => F.f[i][0] !== F.f[i1][0])), D = c => (c[0] === 'D' ? `la droite (${n[c[1]]}${n[c[2]]})` : `la droite qui passe par les milieux de [${n[c[1]]}${n[c[2]]}] et de [${n[(+c[1] + 2) % 4]}${n[(+c[2] + 2) % 4]}]`), no = 'Aucun sommet';
    const step = i => { const [c, P, b] = F.f[i], bad = b === null; return this._step(`On plie le long de ${D(c)}. Sur quel sommet arrive ${n[P]} ?`, bad ? no : n[b], [0, 1, 2, 3].filter(x => x !== P && x !== b).map(x => n[x]).concat(bad ? [] : [no]), bad ? 'Les deux moitiés ne se superposent pas : cette droite n’est pas un axe.' : `${n[P]} et ${n[b]} se superposent : cette droite est un axe de symétrie.`); };
    const T = 'Combien d’axes de symétrie a cette figure ?', W = { 0: [2, 1, 4], 1: [2, 0, 4], 2: [4, 1, 0], 4: [2, 1, 0] }[F.n], q = this._num(`${L} ${T}`, F.n, W, F.e);
    return { ...q, write: undefined, long: L, figure: AngKit._fit(() => AngKit.fig({ pts: Object.fromEntries(n.map((x, i) => [x, this.FOLDPTS[k][i]])), segs: [0, 1, 2, 3].map(i => [n[i], n[(i + 1) % 4]]), rot: this._p([0, 0, 15, -15, 180]), bw: 160, bh: 95, alt: L, info: { k, n: nm } })), subs: [step(i1), step(i2), this._stepNum(T, F.n, W, F.e)] };
  },
  c2() {
    const k = this._p(['cerf', 'rect', 'los', 'iso', 'trap', 'arrow', 'tee', 'haa', 'rect', 'carre', 'equi']), S = this.SHAPES[k], rot = this._p([0, 0, 20, -20, 90]), ok = [this._p(S.axes), 0], gapA = t => Math.min(...S.axes.map(a => { const d = Math.abs(a - t) % 180; return Math.min(d, 180 - d); }));
    const diag = k === 'rect' ? [[31, 0], [149, 0]] : [], tilt = [0, 25, 40, 65, 90, 115, 140, 155].filter(t => gapA(t) >= 20).map(t => [t, 0]), side = [[ok[0], 1.5], [ok[0], -1.5]], bad = [...(diag.length ? [this._p(diag)] : []), this._p(side), ...this._mix(tilt)], far = []; for (const b of bad) if (far.length < 3 && far.every(x => x[1] !== b[1] || Math.min(Math.abs(x[0] - b[0]), 180 - Math.abs(x[0] - b[0])) >= 20)) far.push(b);
    const all = this._mix([ok, ...far]), i = all.indexOf(ok);
    return { ...LitKit._q('Sur quel dessin la droite est-elle un axe de symétrie de la figure ?', `Dessin ${i + 1}`, [0, 1, 2, 3].filter(j => j !== i).map(j => `Dessin ${j + 1}`), `En pliant le long de la droite du dessin ${i + 1}, les deux moitiés se superposent.`), figure: this.shapes(all.map((l, j) => [k, [l], String(j + 1), rot]), { s: 6, w: 11.4, h: 11.4, gap: 6, len: 5.7, alt: `Quatre fois ${S.name}, avec une droite. ${all.map((l, j) => `Dessin ${j + 1} : ${l === ok ? 'la droite partage la figure en deux moitiés superposables' : l[1] ? 'la droite est décalée' : 'la droite est penchée'}.`).join(' ')}`, info: { pts: S.pts, L: all } }) };
  },
  COUNT: { 0: ['Parallélogramme quelconque', 'Triangle à côtés tous différents', 'Lettre F', 'Lettre Z'], 1: ['Triangle isocèle non équilatéral', 'Cerf-volant non losange', 'Demi-cercle', 'Lettre T'], 2: ['Rectangle non carré', 'Losange non carré', 'Lettre H'], 3: ['Triangle équilatéral'], 4: ['Carré'], 6: ['Hexagone régulier'] },
  d2() {
    const n = this._p([0, 0, 1, 1, 1, 2, 2, 2, 3, 4]), W = this._mix(Object.keys(this.COUNT).filter(k => +k !== n)).map(k => this._p(this.COUNT[k])).slice(0, 3);
    return LitKit._q(n ? `Quelle figure a exactement ${n} axe${n > 1 ? 's' : ''} de symétrie ?` : 'Quelle figure n’a aucun axe de symétrie ?', this._p(this.COUNT[n]), W, { 0: 'Aucun pli ne superpose les deux moitiés.', 1: 'Un seul pli superpose les deux moitiés.', 2: 'Deux plis superposent les moitiés, ni plus, ni moins.', 3: 'Chaque axe passe par un sommet et par le milieu du côté opposé.', 4: 'Ses axes sont ses deux diagonales et les deux droites des milieux des côtés opposés.' }[n]);
  },
  // Lettres d'imprimerie : axe vertical, axe horizontal, ou ni l'un ni l'autre (lettres dont la forme varie laissées de côté)
  LET: { v: [...'AMTUVWY'], h: [...'BCDE'], both: [...'HIX'], none: [...'FLNPRSZ'] },
  e2() {
    const v = Math.random() < 0.5, L = this.LET, r = this._p([...(v ? L.v : L.h), ...L.both]);
    return LitKit._q(`Quelle lettre a un axe de symétrie ${v ? 'vertical' : 'horizontal'} ?`, r, this._mix([...(v ? L.h : L.v), ...L.none]).slice(0, 3), v ? `La moitié gauche de la lettre ${r} se superpose à sa moitié droite.` : `La moitié haute de la lettre ${r} se superpose à sa moitié basse.`);
  },

  // ---------- sy3 : le symétrique sur un quadrillage ----------
  // Point M, quatre points proposés
  _pick4(a, M, ok, bad, w, h, s) {
    const free = p => p[0] >= 0 && p[1] >= 0 && p[0] <= w && p[1] <= h, l = []; for (const p of bad) if (l.length < 3 && free(p) && this.side(a, p) && [ok, M, ...l].every(q => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) > 1)) l.push(p); if (l.length < 3 || !free(ok)) return null;
    const [m, ...n] = this._names(5), P = this._mix([ok, ...l]), i = P.indexOf(ok); return { m, n, P, i, figure: this.sheet({ s, panels: [{ w, h, axis: a, name: '(d)', grid: true, dots: [[M, m], ...P.map((p, j) => [p, n[j]])] }], alt: `Quadrillage. L’axe (d) est une droite ${this.AXE[a.k]}. Points : ${[[M, m], ...P.map((p, j) => [p, n[j]])].map(([p, x]) => `${x} (${p.join(' ; ')})`).join(', ')}.`, info: { a, M, m, at: Object.fromEntries(P.map((p, j) => [n[j], p])) } }) };
  },
  _ask4(z, e) { return { ...LitKit._q(`Quel point est le symétrique de ${z.m} par rapport à (d) ?`, z.n[z.i], z.n.filter((_, j) => j !== z.i), e(z.m, z.n[z.i])), figure: z.figure }; },
  a3() {
    for (;;) {
      const v = Math.random() < 0.6, [w, h] = v ? [10, 5] : [9, 7], s = v ? 22 : 18, a = { k: v ? 'v' : 'h', c: v ? this._int(4, 6) : this._int(3, 4) }, d = this._int(2, v ? 4 : 3) * this._p([1, -1]), y = this._int(1, (v ? h : w) - 1), M = v ? [a.c + d, y] : [y, a.c + d], ok = this.flip(a, M), z = Math.sign(d), at = (x, t) => (v ? [a.c - x * z, y + t] : [y + t, a.c - x * z]), D = Math.abs(d), up = this._p([1, -1]);
      const q = this._pick4(a, M, ok, this._mix([at(D - 2, 0), at(D + 2, 0), at(D, 2 * up), at(D, -2 * up), at(D - 1, -2 * up)]), w, h, s); if (!q) continue;
      return this._ask4(q, (m, r) => `${m} est à ${D} carreaux de (d). ${r} est à ${D} carreaux de l’autre côté, sur la même ${v ? 'ligne' : 'colonne'}.`);
    }
  },
  b3() {
    const v = Math.random() < 0.6, [w, h] = v ? [12, 5] : [10, 8], s = v ? 19 : 15, a = { k: v ? 'v' : 'h', c: v ? 6 : 4 }, z = this._p([1, -1]), D = v ? this._int(2, 5) : this._int(2, 3), n = this._names(3), side = d => (v ? [a.c + z * d, 0] : [0, a.c + z * d]);
    let P; do { P = [D, this._int(1, v ? 5 : 3), this._int(1, v ? 5 : 3)].map(d => { const p = side(d); p[v ? 1 : 0] = this._int(0, v ? h : w); return p; }); } while (Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])) < 5 || P.some((p, i) => P.some((q, j) => i < j && Math.hypot(p[0] - q[0], p[1] - q[1]) < 2)) || P.some(p => (v ? p[1] === h && Math.abs(p[0] - a.c) < 2 : p[0] >= w - 1 && Math.abs(p[1] - a.c) < 2)));
    const m = n[0], dir = v ? (z > 0 ? 'Vers la gauche' : 'Vers la droite') : z > 0 ? 'Vers le bas' : 'Vers le haut', L = `On construit le symétrique du triangle ${n.join('')} par rapport à (d). On commence par ${m}′, le symétrique de ${m}.`, T = `Combien de carreaux séparent ${m} et ${m}′ ?`, e = `${D} carreaux jusqu’à (d), puis encore ${D} : ${2 * D} en tout.`;
    const c = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3), off = P.map(p => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1; return [(p[0] - c[0]) / d * 13, (c[1] - p[1]) / d * 12 + 5]; });
    return { ...this._num(`${L} ${T}`, 2 * D, [D, 2 * D + 1, D + 2], e), write: undefined, long: L, figure: this.sheet({ s, panels: [{ w, h, axis: a, name: '(d)', grid: true, polys: [[P, 'gs']], dots: P.map((p, i) => [p, n[i], off[i]]) }], alt: `Quadrillage. L’axe (d) est une droite ${this.AXE[a.k]}. Triangle : ${P.map((p, i) => `${n[i]} (${p.join(' ; ')})`).join(', ')}.`, info: { a, at: Object.fromEntries(P.map((p, i) => [n[i], p])) } }), subs: [
      this._stepNum(`À combien de carreaux de (d) est le point ${m} ?`, D, [D + 1, D - 1, 2 * D], `On compte les carreaux de ${m} jusqu’à (d), en restant sur la même ${v ? 'ligne' : 'colonne'}.`),
      this._step(`On part de ${m} et on traverse (d) à angle droit. Dans quelle direction va-t-on ?`, dir, ['Vers la gauche', 'Vers la droite', 'Vers le haut', 'Vers le bas'].filter(x => x !== dir), `(d) est ${v ? 'verticale' : 'horizontale'}. La perpendiculaire est ${v ? 'horizontale' : 'verticale'}.`),
      this._stepNum(T, 2 * D, [D, 2 * D + 1, D + 2], e)] };
  },
  c3() {
    for (;;) {
      const w = 8, k = this._p(['d', 'e']), a = { k, c: k === 'd' ? 0 : w }, M = [this._int(0, w), this._int(0, w)], ok = this.flip(a, M), D = Math.abs(ok[0] - M[0]); if (D < 2 || D > 5) continue;
      const q = this._pick4(a, M, ok, [this._p([[2 * ok[0] - M[0], M[1]], [M[0], 2 * ok[1] - M[1]]]), ...this._mix([[ok[0] - 2, ok[1]], [ok[0] + 2, ok[1]], [ok[0], ok[1] - 2], [ok[0], ok[1] + 2], [w - ok[0], w - ok[1]]])], w, w, 16.5); if (!q) continue;
      return this._ask4(q, (m, r) => `De ${m}, on avance de ${D} carreaux jusqu’à (d). On tourne à angle droit, puis encore ${D} carreaux : on arrive en ${r}.`);
    }
  },
  d3() {
    const n = this._int(3, 14), m = this._p(['M', 'R', 'K', 'E', 'S', 'P']), A = this._p([['verticale', 'à gauche', 'à droite'], ['verticale', 'à droite', 'à gauche'], ['horizontale', 'au-dessus', 'en dessous'], ['horizontale', 'en dessous', 'au-dessus']]), S = `La droite (d) est ${A[0]}. ${m}′ est le symétrique de ${m} par rapport à (d).`;
    return Math.random() < 0.5 ? this._num(`${S} ${m} est à ${n} carreaux ${A[1]} de (d). Combien de carreaux séparent ${m} et ${m}′ ?`, 2 * n, [n, 2 * n + 1, n + 2], `${m}′ est à ${n} carreaux ${A[2]} de (d) : cela fait ${2 * n} carreaux en tout.`)
      : this._num(`${S} Il y a ${2 * n} carreaux entre ${m} et ${m}′. À combien de carreaux de (d) est ${m} ?`, n, [2 * n, 4 * n, n + 1], `(d) est au milieu : la moitié de ${2 * n} est ${n}.`);
  },
  e3() { return this._four(this._p([{ k: 'h', c: 5 }, { k: 'd', c: 0 }, { k: 'e', c: 10 }, { k: 'd', c: 0 }, { k: 'e', c: 10 }]), 10, 10, 6.2); },

  // ---------- sy4 : le symétrique d'un point sur papier blanc ----------
  // Axe (d) d'angle quelconque (repère de l'axe : x le long de (d), y = distance)
  blank(pts, o = {}) { const e = o.end || 62; return this._red(AngKit.fig({ bw: 220, bh: 118, ...o, pts: { ...pts, '(d)': [e, 0] }, segs: [[[-e, 0], [e, 0], { c: 'gax' }], ...(o.segs || [])] })); },
  _red(f) { f.geo.els.forEach(e => { if (e.t === '(d)') e.c = 'gaxn'; }); return f; },
  a4() {
    const n = this._names(5), m = n[0], h = this._int(22, 32), x = this._int(-12, 12), z = this._p([1, -1]), ok = [x, -h * z], bad = this._mix([[x + 26, -h * z], [x - 26, -h * z], [x, -h * z * 0.45], [x, -h * z * 1.75]]).slice(0, 3), P = this._mix([ok, ...bad]), i = P.indexOf(ok), L = n.slice(1);
    const f = AngKit._fit(() => this.blank({ [m]: [x, h * z], ...Object.fromEntries(P.map((p, j) => [L[j], p])) }, { dots: n, rot: this._p([0, 20, -20, 35, 90, 70, -40]) + this._int(-5, 5), bw: 200, bh: 150, alt: `Une droite (d), le point ${m} d’un côté et quatre points ${L.join(', ')} de l’autre côté.`, info: { m, M: [x, h * z], at: Object.fromEntries(P.map((p, j) => [L[j], p])) } }));
    return { ...LitKit._q(`Quel point est le symétrique de ${m} par rapport à (d) ?`, L[i], L.filter((_, j) => j !== i), `(d) coupe [${m}${L[i]}] à angle droit, en son milieu.`), figure: f };
  },
  b4() {
    const [m, h] = this._names(2), n = this._int(2, 9), L = `Le point ${m} est à ${n} cm de la droite (d). On construit ${m}′, le symétrique de ${m} par rapport à (d), avec l’équerre et la règle.`, T = `Combien mesure le segment [${m}${m}′] ?`, e = `(d) passe par le milieu de [${m}${m}′] : ${n} + ${n} = ${2 * n}.`;
    return { ...this._num(`${L} ${T}`, 2 * n, [n, n + 2, 4 * n], e, 'cm'), write: undefined, long: L, subs: [
      this._step('Quelle droite trace-t-on d’abord ?', `La perpendiculaire à (d) passant par ${m}`, [`La parallèle à (d) passant par ${m}`, `N’importe quelle droite passant par ${m}`, `Une perpendiculaire à (d) qui évite ${m}`], `Le segment [${m}${m}′] est perpendiculaire à (d).`),
      this._stepNum(`Cette droite coupe (d) en ${h}. À quelle distance de ${h} place-t-on ${m}′ ?`, n, [2 * n, n + 1, n + 2], `${h} est le milieu de [${m}${m}′] : ${h}${m}′ = ${h}${m}.`, 'cm'),
      this._stepNum(T, 2 * n, [n, n + 2, 4 * n], e, 'cm')], figure: AngKit._fit(() => this.blank({ [m]: [0, 24 * this._p([1, -1])] }, { dots: [m], end: 50, rot: this._p([0, 25, -25, 90, 60, -50]), bw: 170, bh: 88, alt: `Une droite (d) et un point ${m} en dehors de cette droite.` })) };
  },
  c4() {
    const [m, a, b] = this._names(3), x = this._int(3, 8), y = this._p([3, 4, 5, 6, 7, 8, 9].filter(v => v !== x)), at = (u, v) => `À ${u} cm de ${a} et à ${v} cm de ${b}`, k = this._p([1, -1]), X = Math.max(-0.75, Math.min(0.75, (x * x - y * y) / 90)) * 25;
    return { ...LitKit._q(`${a} et ${b} sont sur (d). ${a}${m} = ${x} cm et ${b}${m} = ${y} cm. On cherche ${m}′, le symétrique de ${m}, avec le compas. Où est ${m}′, de l’autre côté de (d) ?`, at(x, y), [at(y, x), at(x, x), at(2 * x, 2 * y)], `${a} et ${b} sont sur l’axe : ${a}${m}′ = ${a}${m} et ${b}${m}′ = ${b}${m}.`),
      figure: AngKit._fit(() => this.blank({ [m]: [X, 26 * k], [a]: [-30, 0], [b]: [30, 0] }, { dots: [m, a, b], segs: [[a, m, { c: 'gh' }], [b, m, { c: 'gh' }]], rot: this._p([0, 20, -20, 160]), end: 60, bw: 190, bh: 80, alt: `Droite (d) avec les points ${a} et ${b}. Le point ${m} est en dehors de (d).` })) };
  },
  d4() {
    const k = this._int(0, 3), [m, a] = this._names(2), n = this._int(3, 15), S = `${m}′ est le symétrique de ${m} par rapport à (d).`;
    if (k === 0) return this._num(`${S} ${m} est à ${n} cm de (d). Combien mesure le segment [${m}${m}′] ?`, 2 * n, [n, n + 2, 4 * n], `(d) passe par le milieu de [${m}${m}′] : ${n} × 2 = ${2 * n}.`, 'cm');
    if (k === 1) return this._num(`${S} Le segment [${m}${m}′] mesure ${2 * n} cm. À quelle distance de (d) est ${m} ?`, n, [2 * n, 4 * n, n + 1], `(d) passe par le milieu de [${m}${m}′] : ${2 * n} ÷ 2 = ${n}.`, 'cm');
    if (k === 2) return this._num(`${S} ${a} est un point de (d) et ${a}${m} = ${n} cm. Combien mesure le segment [${a}${m}′] ?`, n, [2 * n, n + 2, n + 1], `(d) est la médiatrice de [${m}${m}′] : ${a} est à égale distance de ${m} et de ${m}′.`, 'cm');
    const p = this._p([5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== n)); return this._num(`${S} ${a} est un point de (d). ${m} est à ${Math.min(n, p)} cm de (d) et ${a}${m} = ${Math.max(n, p)} cm. Combien mesure le segment [${m}${m}′] ?`, 2 * Math.min(n, p), [2 * Math.max(n, p), Math.max(n, p), Math.min(n, p)], `On double la distance de ${m} à (d) : ${Math.min(n, p)} × 2 = ${2 * Math.min(n, p)}.`, 'cm');
  },
  TRUE4: ['L’axe est la médiatrice du segment [MM′].', 'Un point de l’axe est son propre symétrique.', 'Si M′ est le symétrique de M, alors M est le symétrique de M′.', 'La droite (MM′) est perpendiculaire à l’axe.', 'M et M′ sont à la même distance de l’axe.'],
  FALSE4: ['L’axe est parallèle à la droite (MM′).', 'Un point de l’axe n’a pas de symétrique.', 'M′ est toujours plus loin de l’axe que M.', 'L’axe passe toujours par M.', 'M et M′ sont du même côté de l’axe.', 'La distance MM′ est égale à la distance de M à l’axe.'],
  e4() { const q = this._true(this.TRUE4, this.FALSE4); q.prompt = 'M n’est pas sur l’axe et M′ est son symétrique. Quelle phrase est vraie ?'; q.explain = 'L’axe coupe [MM′] à angle droit, en son milieu.'; return q; },

  // ---------- sy5 : ce que la symétrie axiale conserve ----------
  TRI: [[3, 5, 6], [4, 6, 7], [5, 6, 8], [4, 5, 7], [5, 7, 9], [6, 7, 11], [4, 7, 8], [6, 8, 9], [5, 8, 10], [7, 8, 12], [6, 9, 10], [3, 6, 7]],
  // Deux triangles symétriques, sans quadrillage. t = [AB, BC, AC] ; codes : marques à écrire
  twin(n, m, o = {}) {
    const [a, b, c] = o.t || [6, 5, 7], x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(c * c - x * x), r = (o.tilt || 0) * Math.PI / 180, T = [[0, 0], [a, 0], [x, y]].map(([u, v]) => [u * Math.cos(r) - v * Math.sin(r), u * Math.sin(r) + v * Math.cos(r)]), hi = Math.max(...T.map(p => p[0])), P = T.map(([u, v]) => [u - hi - 1.6, v]), Q = P.map(([u, v]) => [-u, v]), ys = P.map(p => p[1]), lo = Math.min(...ys) - 1, up = Math.max(...ys) + 1;
    const seg = (N, L, cl, w) => [[0, 1, 0], [1, 2, 1], [0, 2, 2]].map(([i, j, k]) => [N[i], N[j], { c: cl, ...(w && w[k] ? { t: w[k] } : {}) }]);
    return this._red(AngKit.fig({ pts: { ...Object.fromEntries(P.map((p, i) => [n[i], p])), ...Object.fromEntries(Q.map((p, i) => [m[i], p])), '(d)': [0, up] }, segs: [[[0, lo], [0, up], { c: 'gax' }], ...seg(n, P, 'gs gn', o.w), ...seg(m, Q, 'gsi gn', o.w2)], arcs: o.arcs, bw: o.bw || 270, bh: 105, alt: o.alt, info: { P: Object.fromEntries([...P.map((p, i) => [n[i], p]), ...Q.map((p, i) => [m[i], p])]) }, rot: o.rot || 0 }));
  },
  _duo() { const n = this._names(6), N = n.slice(0, 3), m = n.slice(3), t = this._mix(this._p(this.TRI)), S = `Par rapport à (d), les symétriques de ${N[0]}, ${N[1]} et ${N[2]} sont ${m[0]}, ${m[1]} et ${m[2]}.`, L = [[0, 1], [1, 2], [0, 2]], sg = (l, k) => l[L[k][0]] + l[L[k][1]]; return { N, m, t, S, sg, f: o => AngKit._fit(() => this.twin(N, m, { t, tilt: this._int(0, 11) * 30, alt: `Triangles ${N.join('')} et ${m.join('')}, symétriques par rapport à la droite (d).`, ...(o || {}) })) }; },
  a5() {
    const { N, m, t, S, sg, f } = this._duo(), k = this._int(0, 2), G = [0, 1, 2].map(i => `${sg(N, i)} = ${t[i]} cm`);
    return { ...this._num(`${S} ${G[0]}, ${G[1]} et ${G[2]}. Combien mesure le segment [${sg(m, k)}] ?`, t[k], [2 * t[k], ...t.filter((_, i) => i !== k)], `[${sg(m, k)}] est le symétrique de [${sg(N, k)}] : il a la même longueur.`, 'cm'), figure: f() };
  },
  b5() {
    const { N, m, t, S, sg, f } = this._duo(), k = this._int(0, 2), sum = t[0] + t[1] + t[2], L = `${S} ${[0, 1, 2].map(i => `${sg(N, i)} = ${t[i]} cm`).join(', ').replace(/, (?=[^,]*$)/, ' et ')}.`, T = `Quel est le périmètre du triangle ${m.join('')} ?`, e = `${t[0]} + ${t[1]} + ${t[2]} = ${sum}. Les deux triangles ont le même périmètre.`, o = [0, 1, 2].filter(i => i !== k);
    return { ...this._num(`${L} ${T}`, sum, [2 * sum, sum - t[0], sum + 3], e, 'cm'), write: undefined, long: L, figure: f(), subs: [
      this._step(`Quel segment est le symétrique de [${sg(N, k)}] ?`, `[${sg(m, k)}]`, [...o.map(i => `[${sg(m, i)}]`), `[${sg(N, o[0])}]`], `On prend les symétriques des extrémités de [${sg(N, k)}].`),
      this._stepNum(`Combien mesure le segment [${sg(m, k)}] ?`, t[k], [2 * t[k], ...o.map(i => t[i])], 'Un segment et son symétrique ont la même longueur.', 'cm'),
      this._stepNum(T, sum, [2 * sum, sum - t[0], sum + 3], e, 'cm')] };
  },
  c5() {
    const r = this._int(3, 15), d = Math.random() < 0.5, c = this._p(['O', 'K', 'E', 'S']), C = v => `Un cercle de rayon ${v} cm`;
    return LitKit._q(`On trace le symétrique d’un cercle de centre ${c} et de ${d ? `diamètre ${2 * r}` : `rayon ${r}`} cm par rapport à une droite. Qu’obtient-on ?`, C(r), [C(2 * r), d ? C(4 * r) : C(r + 2), 'Un ovale'], d ? `Le rayon est la moitié du diamètre : ${2 * r} ÷ 2 = ${r}. La symétrie ne change pas le rayon.` : 'La symétrie axiale conserve les longueurs : le rayon ne change pas.');
  },
  d5() {
    const { N, m, S, f } = this._duo(), p = this._int(31, 74), q = this._p([32, 38, 41, 47, 53, 59, 66, 71, 77].filter(x => Math.abs(x - p) > 4)), [i, j] = this._mix([0, 1, 2]), A = (l, k) => l[(k + 1) % 3] + l[k] + l[(k + 2) % 3], w = Math.random() < 0.5 ? [i, p] : [j, q];
    return { ...this._num(`${S} L’angle ${A(N, i)} mesure ${p}° et l’angle ${A(N, j)} mesure ${q}°. Combien mesure l’angle ${A(m, w[0])} ?`, w[1], [w[1] === p ? q : p, 180 - p - q, 180 - w[1]], `L’angle ${A(m, w[0])} est le symétrique de l’angle ${A(N, w[0])} : il a la même mesure.`, '°') };
  },
  TRUE5: ['Le symétrique d’une droite est une droite.', 'Un angle et son symétrique ont la même mesure.', 'Le symétrique d’un cercle a le même rayon.', 'Un triangle et son symétrique ont le même périmètre.', 'Le symétrique d’un carré est un carré de même côté.', 'Un segment et son symétrique ont la même longueur.'],
  FALSE5: ['Le symétrique d’un cercle a un rayon deux fois plus grand.', 'Le symétrique d’une droite est un segment.', 'Un angle aigu a pour symétrique un angle obtus.', 'Le symétrique d’un segment est plus court que lui.', 'Plus une figure est loin de l’axe, plus son symétrique est grand.', 'Le symétrique d’un carré est un losange sans angle droit.', 'Un rectangle et son symétrique n’ont pas la même aire.'],
  e5() { const q = this._true(this.TRUE5, this.FALSE5); q.explain = 'La symétrie axiale conserve les longueurs et les angles.'; return q; },

  tie(s) { return AngKit.tie(s).replace(/(symétrique|rapport|distance|triangle|point|segment|sommet|dessin|figure|l’angle|droite|centre|milieu|motif|motifs|hexagone|hexagones|image de) (?=(?:de |à )?[([]?[A-Z(\d])/g, '$1\u00a0').replace(/([A-Z]′)[ \u00a0]=[ \u00a0](?=\d)/g, '$1\u00a0=\u00a0').replace(/(rapport) (?=−?\d)/g, '$1\u00a0').replace(/(transforme|ramène) ([A-Z]′?) en (?=[A-Z])/g, '$1 $2\u00a0en\u00a0').replace(/ de (?=[A-Z]′? à [A-Z]\b)/g, ' de\u00a0').replace(/ ([A-Z]) à (?=[A-Z]\b)/g, ' $1\u00a0à\u00a0').replace(/ à (?=\(d\))/g, ' à\u00a0').replace(/ (de|à) (?=\(d\)|O\b)/g, ' $1\u00a0'); },
  // Point d'entrée : espaces insécables et clé (deux questions de même clé ne se suivent pas)
  question(kind, o) {
    const q = { ...this[kind](o || {}) }, T = s => this.tie(s), ch = t => FoncKit.tight(T(t));
    if (!q.write) delete q.write;
    q.key = `SY:${q.prompt}${q.figure ? q.figure.geo.alt : ''}${q.write || q.subs ? '' : [...q.choices].sort().join('/')}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of [1, 2, 3, 4, 5].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'sym', make() { return SymKit.question(kind); } });
