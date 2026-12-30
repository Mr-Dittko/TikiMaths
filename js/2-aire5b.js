/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES » : av13 à av16 (5e : volumes du pavé droit, du prisme droit, du cylindre, litres et mètres cubes). Aucun DOM. Notes : docs/contenu/aires_volumes_lot4.md =====
   Solides en perspective cavalière : la face de devant est en vraie forme, les arêtes qui s'éloignent sont raccourcies (DEPTH), les arêtes cachées sont en pointillés. */
Object.assign(AireKit, {
  DEPTH: [0.44, 0.3],   // une unité vers l'arrière = 0,44 vers la droite et 0,3 vers le haut
  // ---------- figures ----------
  // Solide convexe : o.v sommets [x, y vers le haut, z vers l'arrière], o.f faces (n° des sommets), o.lab [[sommet, sommet, texte]], o.segs traits en plus (mêmes options que `lay`, points à 3 coordonnées)
  poly3(o) {
    const [dx, dy] = this.DEPTH, V = o.v, P = ([x, y, z = 0]) => [x + z * dx, -(y + z * dy)], mid = [0, 1, 2].map(i => V.reduce((a, p) => a + p[i], 0) / V.length), sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    const nrm = f => { const [a, b, c] = f.map(i => V[i]), u = sub(b, a), w = sub(c, a), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; return dot(n, sub(a, mid)) > 0 ? n : n.map(x => -x); };
    const E = {}, cut = []; o.f.forEach(f => { const n = nrm(f), see = dot(n, [dx, dy, -1]) > 1e-9; if (see) cut.push({ c: n[2] < -1e-9 ? 'cf' : n[1] > 1e-9 ? 'ct' : 'cs', p: f.map(i => P(V[i])) }); f.forEach((a, i) => { const b = f[(i + 1) % f.length], k = [a, b].sort((x, y) => x - y).join(); E[k] = (E[k] || 0) + (see ? 1 : 0); }); });
    const edge = v => Object.keys(E).filter(k => E[k] === v).map(k => k.split(',').map(Number)), rim = edge(1), loop = [...rim[0]];   // contour : arêtes entre une face visible et une face cachée
    while (loop.length < rim.length) { const e = rim.find(e => e.includes(loop[loop.length - 1]) && !e.includes(loop[loop.length - 2])); loop.push(e[0] === loop[loop.length - 1] ? e[1] : e[0]); }
    const lab = {}, inner = []; for (const [a, b, t] of o.lab || []) { const i = loop.findIndex((p, j) => [p, loop[(j + 1) % loop.length]].sort().join() === [a, b].sort().join()); if (i >= 0) lab[i] = t; else inner.push([a, b, t]); }
    const txt = (a, b) => (inner.find(l => [l[0], l[1]].sort().join() === [a, b].sort().join()) || [])[2];
    return this.lay({ clear: true, cut, poly: loop.map(i => P(V[i])), edge: lab, segs: [...(o.open ? [] : edge(0)).map(([a, b]) => ({ a: P(V[a]), b: P(V[b]), c: 'gd' })), ...edge(2).map(([a, b]) => ({ a: P(V[a]), b: P(V[b]), c: 'gl', t: txt(a, b) })), ...(o.segs || []).map(s => ({ ...s, a: P(s.a), b: P(s.b) }))], sq: (o.sq || []).map(l => l.map(P)), bw: o.bw || 190, bh: o.bh || 104, alt: o.alt });
  },
  // Prisme couché : base (contour convexe) devant, longueur vers l'arrière
  extrude(base, len, o) { const n = base.length; return this.poly3({ ...o, v: [...base.map(p => [...p, 0]), ...base.map(p => [...p, len])], f: [base.map((_, i) => i), base.map((_, i) => n + i), ...base.map((_, i) => [i, (i + 1) % n, n + (i + 1) % n, n + i])] }); },
  box(L, l, h, u, o = {}) { const t = v => `${this._v(v)} ${u}`; return this.extrude([[0, 0], [L, 0], [L, h], [0, h]], l, { lab: o.bare ? [] : [[0, 1, t(L)], [1, 5, t(l)], [0, 3, t(h)]], segs: o.segs, bw: o.bw, bh: o.bh, alt: o.alt || (L === l && l === h ? `Cube d’arête ${t(L)}.` : `Pavé droit. Longueur : ${t(L)}. Largeur : ${t(l)}. Hauteur : ${t(h)}.`) }); },
  // Prisme à base triangulaire : b base du triangle, x pied de la hauteur, h hauteur du triangle, L longueur du prisme
  tent(b, x, h, L, u, o = {}) { const t = v => `${this._v(v)} ${u}`, right = x === 0; return this.extrude([[0, 0], [b, 0], [x, h]], L, { lab: o.bare ? [] : [[0, 1, t(b)], [1, 4, t(L)], ...(right ? [[0, 2, t(h)]] : [])], segs: right || o.bare ? [] : [{ a: [x, h], b: [x, 0], c: 'gh', t: t(h) }], sq: o.bare ? [] : [[[x, 0], [b, 0], [x, h]]], open: !right, bw: o.bw || 200, bh: o.bh || 112, alt: o.alt || `Prisme droit. Sa base est un triangle${right ? ' rectangle' : ''}. Base du triangle : ${t(b)}. Hauteur du triangle : ${t(h)}. Longueur du prisme : ${t(L)}.` }); },
  // Hangar : pavé et toit à deux pentes. W largeur, H hauteur des murs, h hauteur du toit, L longueur
  barn(W, H, h, L, u, o = {}) { const t = v => `${this._v(v)} ${u}`, m = W / 2; return this.extrude([[0, 0], [W, 0], [W, H], [m, H + h], [0, H]], L, { lab: [[0, 1, t(W)], [1, 6, t(L)], [0, 4, t(H)]], segs: [{ a: [0, H], b: [W, H], c: 'gd' }, { a: [m, H + h], b: [m, H], c: 'gh', t: t(h) }], open: true, bw: 230, bh: o.bh || 144, alt: `Hangar. Largeur : ${t(W)}. Longueur : ${t(L)}. Hauteur des murs : ${t(H)}. Hauteur du toit : ${t(h)}.` }); },
  // Marche : prisme dont la base est en forme de L. W, H grand rectangle, a largeur du haut, b hauteur du bas, L longueur
  step(W, H, a, b, L, u, o = {}) {
    const t = v => `${this._v(v)} ${u}`, d = [L * this.DEPTH[0], -L * this.DEPTH[1]], k = ([x, y]) => [x + d[0], y + d[1]], A = [0, 0], B = [0, -H], C = [a, -H], D = [a, -b], E = [W, -b], F = [W, 0], s = (p, q) => ({ a: p, b: q, c: 'gl' });
    return this.lay({ clear: true, cut: [{ c: 'cf', p: [A, B, C, D, E, F] }, { c: 'ct', p: [B, C, k(C), k(B)] }, { c: 'cs', p: [C, D, k(D), k(C)] }, { c: 'ct', p: [D, E, k(E), k(D)] }, { c: 'cs', p: [E, F, k(F), k(E)] }], poly: [A, B, k(B), k(C), k(D), k(E), k(F), F], edge: { 0: t(H), 2: t(a), 5: t(b), 6: t(L), 7: t(W) }, segs: [s(B, C), s(C, D), s(D, E), s(E, F), s(C, k(C)), s(D, k(D)), s(E, k(E))], bw: 210, bh: o.bh || 116,
      alt: `Prisme droit. Sa base est en forme de L. Grand rectangle : ${t(W)} sur ${t(H)}. Largeur du haut : ${t(a)}. Hauteur du bas : ${t(b)}. Longueur du prisme : ${t(L)}.` });
  },
  // Cylindre debout, ou couché (o.lying). Écrire le rayon (o.r) ou le diamètre (o.d)
  cyl(o) {
    const f = v => Math.round(v * 10) / 10, t = v => `${this._v(v)} ${o.u}`, r = o.r || o.d / 2, R = !!o.r, h = o.h, els = [], say = `Cylindre. ${R ? `Rayon : ${t(r)}` : `Diamètre : ${t(o.d)}`}. Hauteur : ${t(h)}.`;
    if (o.lying) {
      const k = Math.min(200 / (2 * r + h * this.DEPTH[0]), 100 / (2 * r + h * this.DEPTH[1])), q = r * k, d = [h * this.DEPTH[0] * k, h * this.DEPTH[1] * k], l = Math.hypot(...d), n = [d[1] / l * q, d[0] / l * q], w = 2 * q + d[0], cx = 150 - w / 2 + q, cy = 8 + d[1] + q;
      els.push({ c: 'gs', d: `M${f(cx - n[0])} ${f(cy - n[1])}L${f(cx - n[0] + d[0])} ${f(cy - n[1] - d[1])}A${f(q)} ${f(q)} 0 0 1 ${f(cx + n[0] + d[0])} ${f(cy + n[1] - d[1])}L${f(cx + n[0])} ${f(cy + n[1])}z` }, { c: 'gs gw', d: this._circ(f(cx), f(cy), f(q)) }, { c: 'gk', d: `M${f(cx)} ${f(cy)}L${f(R ? cx - q : cx + q)} ${f(cy)}` });
      if (!R) els.push({ c: 'gk', d: `M${f(cx)} ${f(cy)}L${f(cx - q)} ${f(cy)}` }); else els.push({ c: 'go', d: this._circ(f(cx), f(cy), 3) });
      els.push({ c: 'gd', d: `M${f(cx - q)} ${f(cy)}h-10` }, { t: t(R ? r : o.d), x: f(cx - q - 14), y: f(cy + 5), a: 'end' }, { t: t(h), x: f(cx + n[0] + d[0] / 2 + 8), y: f(cy + n[1] - d[1] / 2 + 14), a: 'start' });
      return { m: 'draw', geo: { W: 300, H: Math.ceil(cy + q + 10), els, alt: say } };
    }
    const k = Math.min(110 / (2 * r), (o.bh || 80) / h), q = r * k, e = Math.max(6, q * 0.28), T = e + 8, B = T + h * k, x0 = 150 - q, x1 = 150 + q;
    els.push({ c: 'gs', d: `M${f(x0)} ${f(T)}L${f(x0)} ${f(B)}A${f(q)} ${f(e)} 0 0 0 ${f(x1)} ${f(B)}L${f(x1)} ${f(T)}z` }, { c: 'gs gw', d: `M${f(x0)} ${f(T)}a${f(q)} ${f(e)} 0 1 1 ${f(2 * q)} 0a${f(q)} ${f(e)} 0 1 1 ${f(-2 * q)} 0z` }, ...(o.cuts ? [] : [{ c: 'gd', d: `M${f(x0)} ${f(B)}A${f(q)} ${f(e)} 0 0 1 ${f(x1)} ${f(B)}` }]), { c: 'gk', d: `M${f(R ? 150 : x0)} ${f(T)}L${f(x1)} ${f(T)}` });
    if (R) els.push({ c: 'go', d: this._circ(150, f(T), 3) });
    for (let i = 1; i < (o.cuts || 0); i++) { const y = f(T + (B - T) * i / o.cuts); els.push({ c: 'gl', d: `M${f(x0)} ${y}A${f(q)} ${f(e)} 0 0 0 ${f(x1)} ${y}` }); }   // pile de disques
    els.push({ c: 'gd', d: `M${f(x1)} ${f(T)}h10` }, { t: t(R ? r : o.d), x: f(x1 + 14), y: f(T + 5), a: 'start' }, { t: t(h), x: f(x0 - 8), y: f((T + B) / 2 + 5), a: 'end' });
    return { m: 'draw', geo: { W: 300, H: Math.ceil(B + e + 6), els, alt: say } };
  },
  // Pavé surmonté d'un demi-cylindre : D largeur, H hauteur du pavé, L longueur
  tunnel(D, H, L, u) {
    const f = v => Math.round(v * 10) / 10, t = v => `${this._v(v)} ${u}`, [dx, dy] = this.DEPTH, k = Math.min(180 / (D + L * dx), 104 / (D / 2 + H + L * dy)), q = D * k / 2, a = L * dx * k, b = L * dy * k, l = Math.hypot(a, b), n = [b / l * q, a / l * q], x0 = 150 - (2 * q + a) / 2, cx = x0 + q, x1 = x0 + 2 * q, cy = 8 + b + q, B = cy + H * k;
    return { m: 'draw', geo: { W: 300, H: Math.ceil(B + 24), els: [
      { c: 'gs', d: `M${f(cx - n[0])} ${f(cy - n[1])}L${f(cx - n[0] + a)} ${f(cy - n[1] - b)}A${f(q)} ${f(q)} 0 0 1 ${f(x1 + a)} ${f(cy - b)}L${f(x1 + a)} ${f(B - b)}L${f(x1)} ${f(B)}L${f(x1)} ${f(cy)}z` }, { c: 'gs gw', d: `M${f(x0)} ${f(B)}L${f(x0)} ${f(cy)}A${f(q)} ${f(q)} 0 0 1 ${f(x1)} ${f(cy)}L${f(x1)} ${f(B)}z` },
      { c: 'gd', d: `M${f(x0)} ${f(cy)}L${f(x1)} ${f(cy)}L${f(x1 + a)} ${f(cy - b)}` }, { t: t(D), x: f(cx), y: f(B + 18), a: 'middle' }, { t: t(H), x: f(x0 - 8), y: f((cy + B) / 2 + 5), a: 'end' }, { t: t(L), x: f(x1 + a / 2 + 8), y: f(B - b / 2 + 14), a: 'start' }], alt: `Un pavé droit surmonté d’un demi-cylindre. Largeur : ${t(D)}. Hauteur du pavé : ${t(H)}. Longueur : ${t(L)}.` } };
  },

  // ---------- av13 : pavé droit ----------
  _dims(dec) { for (;;) { const L = this._int(5, 14), l = this._int(3, 9), h = dec && Math.random() < 0.3 ? this._int(3, 8) + 0.5 : this._int(3, 11), V = L * l * h; if (l < L && h !== l && h !== L && V % 1 === 0) return { L, l, h, V }; } },
  a13() {
    return this._fit(() => { const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x), { L, l, h, V } = this._dims(true);
      return { ...this._num('Quel est le volume de ce pavé droit ?', V, [L * l, 2 * (L * l + L * h + l * h), L + l + h], `${L} × ${l} × ${v(h)} = ${v(V)}`, 'Multiplie les trois dimensions.', u + '³'), figure: this.box(L, l, h, u) }; });
  },
  b13() {
    for (;;) { const [who, pour, mat, C, P] = this._p([['Un bac à sable', 'On y met du sable', 'Le sable', [20, 30, 40], [35, 60]], ['Un potager surélevé', 'On y met de la terre', 'La terre', [30, 40, 50, 60], [30, 55]], ['Le sol d’un garage', 'On y coule du béton', 'Le béton', [10, 15, 20], [90, 130]]]), L = this._int(3, 6), l = this._p([2, 2.5, 3, 4]), c = this._p(C), e = c / 100, V = this._r(L * l * e), p = 5 * this._int(P[0] / 5, P[1] / 5), v = x => this._v(x); if (L <= l || V * p % 1 || V === 1) continue;
      const long = `${who} mesure ${L} m sur ${v(l)} m. ${pour} sur ${c} cm de haut. ${mat} coûte ${p} € par m³.`, last = this._num(`${long} Combien faut-il payer ?`, V * p, [L * l * p, V * p * 10, V + p], `${v(V)} × ${p} = ${v(V * p)}`, 'Multiplie le volume par le prix d’un mètre cube.', '€');
      return { ...last, write: undefined, long, subs: [
        this._stepNum('Quelle est la hauteur, en mètres ?', e, [c / 10, c * 100, c / 1000], `1 m = 100 cm. ${c} ÷ 100 = ${v(e)}`, 'Écris toutes les longueurs en mètres.', 'm'),
        this._stepNum('Quel est le volume, en m³ ?', V, [L * l * c, L * l, V * 10], `${L} × ${v(l)} × ${v(e)} = ${v(V)}`, 'Multiplie les trois dimensions en mètres.', 'm³'),
        this._stepNum(`Le volume est ${v(V)} m³. Combien faut-il payer, à ${p} € par m³ ?`, V * p, [V * p * 10, V * p / 2, V + p], last.explain, 'Multiplie le volume par le prix d’un mètre cube.', '€')] }; }
  },
  c13() {
    return this._fit(() => { const u = this._p(['cm', 'm']), { L, l, h, V } = this._dims(), w = [L + l + h, 2 * (L + l) * h, L * l + h]; if (new Set([V, ...w]).size < 4) return null;
      return { ...LitKit._q('Quel calcul donne le volume de ce pavé droit ?', `${L} × ${l} × ${h}`, [`${L} + ${l} + ${h}`, `2 × (${L} + ${l}) × ${h}`, `${L} × ${l} + ${h}`], `Une couche a pour volume ${L} × ${l}, et il y a ${h} couches. Je multiplie les trois dimensions.`), figure: this.box(L, l, h, u) }; });
  },
  d13() {
    const u = this._p(['cm', 'dm', 'm']), { L, l, h, V } = this._dims(), S = L * l;
    return this._num(`Un pavé droit a un volume de ${this._v(V)} ${u}³. Sa longueur est ${L} ${u} et sa largeur est ${l} ${u}. Quelle est sa hauteur ?`, h, [V - S, l * h, h + 2, h * 2], `Une couche de 1 ${u} de haut a un volume de ${S} ${u}³ : ${L} × ${l} = ${S}. Puis ${this._v(V)} ÷ ${S} = ${h}.`, 'Cherche le volume d’une couche, puis le nombre de couches.', u);
  },
  e13() {
    if (Math.random() < 0.4) return this._fit(() => { const c = this._int(3, 12), u = this._p(['cm', 'dm', 'm']); return { ...this._num('Quel est le volume de ce cube ?', c ** 3, [c * c, 3 * c, 6 * c * c], `Les trois dimensions sont égales : ${c} × ${c} × ${c} = ${this._v(c ** 3)}.`, 'Toutes les arêtes d’un cube ont la même longueur.', u + '³'), figure: this.box(c, c, c, u, { bh: 96 }) }; });
    const a = this._p([2, 3, 4, 5]), [n, m, k] = [this._int(4, 7), this._int(2, 4), this._int(2, 5)], N = n * m * k, [who, what] = this._p([['Une boîte', 'dés'], ['Un carton', 'cubes en bois'], ['Un tiroir', 'boîtes cubiques']]);
    return this._num(`${who} mesure ${n * a} cm sur ${m * a} cm sur ${k * a} cm. On y range des ${what} de ${a} cm d’arête. Combien peut-on en ranger ?`, N, [N * a, n + m + k, n * m, N * a * a], `Le long des trois côtés, on en place ${n}, ${m} et ${k} : ${n} × ${m} × ${k} = ${N}.`, 'Compte combien il y en a le long de chaque côté.');
  },

  // ---------- av14 : litres et mètres cubes ----------
  VOL: [['m³', 'L', 1000], ['m³', 'L', 1000], ['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['L', 'cm³', 1000], ['L', 'mL', 1000], ['L', 'cL', 100], ['L', 'dm³', 1], ['mL', 'cm³', 1]],
  a14() {
    const [A, B, k] = this._p(this.VOL), v = x => this._v(x), rel = `1 ${A} = ${v(k)} ${B}`;
    if (k === 1) { const x = A === 'L' ? this._p([3, 7, 12, 18, 25, 40, 65, 2.5, 4.8]) : this._p([15, 35, 60, 80, 125, 250, 330, 450]), [a, b] = this._p([[A, B], [B, A]]); return this._num(`Écris ${v(x)} ${a} en ${b}.`, x, [x * 10, x * 1000, x / 10], `1 ${a} = 1 ${b}. Le nombre ne change pas : ${v(x)}.`, `Pense à la relation : 1 ${a} = 1 ${b}.`, b); }
    const x = this._p(A === 'm³' ? [0.2, 0.5, 0.75, 1.5, 2.4, 3, 6.5, 12, 40] : [0.25, 0.4, 0.75, 1.5, 2, 3.2, 4.5, 6, 10]), y = this._r(x * k);
    return Math.random() < 0.5 ? this._num(`Écris ${v(x)} ${A} en ${B}.`, y, [y / 10, y * 10, x / k], `${rel}. L’unité est plus petite, je multiplie : ${v(x)} × ${v(k)} = ${v(y)}`, `Pense à la relation : ${rel}.`, B)
      : this._num(`Écris ${v(y)} ${B} en ${A}.`, x, [x * 10, x / 10, x * 100], `${rel}. L’unité est plus grande, je divise : ${v(y)} ÷ ${v(k)} = ${v(x)}`, `Pense à la relation : ${rel}.`, A);
  },
  b14() {
    for (;;) { const L = 10 * this._int(5, 12), l = 10 * this._int(2, 5), h = 10 * this._int(3, 6), V = L * l * h, C = V / 1000, s = this._p([4, 5, 6, 8, 10, 12]), n = C / s, v = x => this._v(x), [who, what] = this._p([['Un aquarium', 'de seaux'], ['Un bac d’eau de pluie', 'd’arrosoirs'], ['Un abreuvoir', 'de seaux']]); if (n % 1 || n < 3 || n === s) continue;
      const long = `${who} est un pavé droit de ${L} cm sur ${l} cm sur ${h} cm. On le remplit avec des ${what.replace(/^de |^d’/, '')} de ${s} L.`, last = this._num(`${long} Combien faut-il ${what} ?`, n, [n * 10, C - s, n + 2], `${v(C)} ÷ ${s} = ${v(n)}`, 'Partage la contenance.');
      return { ...last, write: undefined, long, subs: [
        this._stepNum('Quel est son volume, en cm³ ?', V, [V / 10, L * l, L + l + h], `${L} × ${l} × ${h} = ${v(V)}`, 'Multiplie les trois dimensions.', 'cm³'),
        this._stepNum('Quelle est sa contenance, en litres ?', C, [V / 100, V / 10, C / 10], `1 L = 1 000 cm³. ${v(V)} ÷ 1 000 = ${v(C)}`, 'Dans 1 L, il y a 1 000 cm³.', 'L'),
        this._stepNum(`Combien faut-il ${what} de ${s} L pour ${v(C)} L ?`, n, [n * 10, C - s, n + 2], last.explain, 'Partage la contenance.')] }; }
  },
  c14() {
    const big = Math.random() < 0.5, u = LitKit._mix([['L', 1000], ['cL', 10], ['mL', 1], ['cm³', 1], ['dm³', 1000]]).slice(0, 4), B = LitKit._mix([250, 330, 450, 500, 750, 800, 900, 1200, 1500, 2000, 2500, 3000]).slice(0, 4), t = u.map(([n, k], i) => [`${this._v(B[i] / k)} ${n}`, B[i]]).sort((a, b) => (big ? b[1] - a[1] : a[1] - b[1]));
    return LitKit._q(`Quel volume est le plus ${big ? 'grand' : 'petit'} ?`, t[0][0], t.slice(1).map(x => x[0]), `J’écris tout en mL. Dans l’ordre : ${t.map(x => `${this._v(x[1])} mL`).join(', ')}.`);
  },
  FULL: [['Une cuillère à soupe', [15], 'mL'], ['Une dose de vaccin', [0.5], 'mL'], ['Un flacon de sirop', [125, 150, 200], 'mL'], ['Un verre d’eau', [20, 25], 'cL'], ['Une canette de jus', [33], 'cL'], ['Une bouteille de limonade', [75], 'cL'], ['Un seau', [8, 10, 12], 'L'], ['Une baignoire', [150, 180, 200], 'L'], ['Le réservoir d’une voiture', [45, 50, 60], 'L'], ['Un aquarium de salon', [80, 100, 120], 'L'], ['Une piscine de jardin', [30, 40, 50], 'm³'], ['La citerne d’un camion', [25, 32], 'm³'], ['Une piscine olympique', [2500, 3000], 'm³']],
  d14() { const [w, V, u] = this._p(this.FULL), v = this._v(this._p(V)); return LitKit._q(`Choisis l’unité : ${w.charAt(0).toLowerCase() + w.slice(1)} contient environ ${v} …`, u, ['mL', 'cL', 'L', 'm³'].filter(x => x !== u), `Repères : un cube de 1 cm d’arête contient 1 mL, un carton de lait contient 1 L, un cube de 1 m d’arête contient 1 000 L. Ici : ${v} ${u}.`); },
  e14() {
    for (;;) { const [who, cap, one, C, k, u] = this._p([['une fontaine à eau de', [12, 15, 18], 'verres', [20, 25], 100, 'cL'], ['une cruche de', [1.5, 2, 3], 'verres', [15, 20, 25], 100, 'cL'], ['un bidon de savon de', [2, 3, 5], 'flacons', [125, 200, 250], 1000, 'mL'], ['un tonneau de jus de', [30, 45, 60], 'bouteilles', [50, 75], 100, 'cL']]), L = this._p(cap), c = this._p(C), T = L * k, n = T / c, v = x => this._v(x); if (n % 1 || n === c) continue;
      return this._num(`Avec ${who} ${v(L)} L, on remplit des ${one} de ${c} ${u}. Combien peut-on en remplir ?`, n, [n * 10, n * 2, n + 5], `${v(L)} L = ${v(T)} ${u}. Puis ${v(T)} ÷ ${c} = ${n}.`, 'Écris d’abord les deux contenances dans la même unité.'); }
  },

  // ---------- av15 : prisme droit ----------
  _pr(right) { for (;;) { const b = this._int(3, 10), h = this._int(2, 9), L = this._int(5, 16), S = b * h / 2, x = right ? 0 : this._p([b / 2, b / 2, Math.round(b / 3)]); if (S % 1 || new Set([b, h, L]).size < 3 || h > 1.5 * b || h < 0.5 * b || L > 3 * b) continue; return { b, h, L, S, x, V: S * L }; } },
  a15() {
    const K = Math.random() < 0.35; return this._fit(() => { const u = this._p(['cm', 'dm', 'm']), { b, h, L, S, x, V } = this._pr(K);
      return { ...this._num('Quel est le volume de ce prisme droit ?', V, [2 * V, b * L, S + L], `Aire du triangle : ${b} × ${h} ÷ 2 = ${S}. Volume : ${S} × ${L} = ${this._v(V)}.`, 'Calcule l’aire du triangle, puis multiplie par la longueur du prisme.', u + '³'), figure: this.tent(b, x, h, L, u) }; });
  },
  b15() {
    const v = x => this._v(x), ramp = Math.random() < 0.5;
    for (;;) { const b = ramp ? this._p([2, 3, 4]) : this._p([0.6, 0.8, 1, 1.2]), h = ramp ? this._p([0.4, 0.5, 0.6, 0.8]) : this._p([0.4, 0.5, 0.6]), L = ramp ? this._p([1.5, 2, 2.5, 3]) : this._p([2, 3, 4, 5]), S = this._r(b * h / 2), V = this._r(S * L), p = ramp ? 10 * this._int(9, 14) : 1000, T = this._r(V * p); if (new Set([b, h, L]).size < 3 || T % 1 || V === 1 || S === 1) continue;
      const long = ramp ? `Une rampe en béton est un prisme droit. Sa base est un triangle rectangle de ${v(b)} m sur ${v(h)} m. Sa largeur est ${v(L)} m. Le béton coûte ${p} € par m³.` : `Un abreuvoir est un prisme droit. Sa base est un triangle de base ${v(b)} m et de hauteur ${v(h)} m. Sa longueur est ${v(L)} m.`, ask = ramp ? 'Combien coûte le béton ?' : 'Quelle est sa contenance, en litres ?', un = ramp ? '€' : 'L';
      const last = this._num(`${long} ${ask}`, T, ramp ? [2 * T, T * 10, V + p] : [T / 10, T * 10, 2 * T], `${v(V)} × ${v(p)} = ${v(T)}`, ramp ? 'Multiplie le volume par le prix d’un mètre cube.' : 'Dans 1 m³, il y a 1 000 L.', un);
      return { ...last, write: undefined, long, subs: [
        this._stepNum('Quelle est l’aire du triangle ?', S, [2 * S, this._r(b + h), S * 10], `${v(b)} × ${v(h)} ÷ 2 = ${v(S)}`, 'Multiplie, puis divise par 2.', 'm²'),
        this._stepNum('Quel est le volume du prisme ?', V, [2 * V, this._r(S + L), V * 10], `${v(S)} × ${v(L)} = ${v(V)}`, `Multiplie l’aire du triangle par la ${ramp ? 'largeur de la rampe' : 'longueur'}.`, 'm³'),
        this._stepNum(ramp ? `Le volume est ${v(V)} m³. Combien coûte le béton, à ${p} € par m³ ?` : `Le volume est ${v(V)} m³. Quelle est la contenance, en litres ?`, T, ramp ? [2 * T, T * 10, V + p] : [T / 10, T * 10, 2 * T], ramp ? last.explain : `1 m³ = 1 000 L. ${last.explain}`, last.write.note, un)] }; }
  },
  c15() {
    const K = Math.random() < 0.35; return this._fit(() => { const u = this._p(['cm', 'm']), { b, h, L, x, V } = this._pr(K); if (new Set([V, 2 * V, b * L, b + h + L]).size < 4) return null;
      return { ...LitKit._q('Quel calcul donne le volume de ce prisme droit ?', `${b} × ${h} ÷ 2 × ${L}`, [`${b} × ${h} × ${L}`, `${b} × ${L}`, `${b} + ${h} + ${L}`], `La base est le triangle : son aire est ${b} × ${h} ÷ 2. Je la multiplie par la longueur du prisme, ${L} ${u}.`), figure: this.tent(b, x, h, L, u) }; });
  },
  d15() {
    for (;;) { const S = this._int(6, 45), h = this._int(4, 20), V = S * h, u = this._p(['cm', 'dm', 'm']), k = this._int(0, 2), [who] = this._p([['un triangle'], ['un hexagone'], ['un parallélogramme'], ['un pentagone']]), v = x => this._v(x), t = `La base d’un prisme droit est ${who}`; if (S === h) continue;
      if (k === 0) return this._num(`${t} d’aire ${S} ${u}². La hauteur du prisme est ${h} ${u}. Quel est son volume ?`, V, [V / 2, S + h, 2 * V], `${S} × ${h} = ${v(V)}. L’aire de la base est déjà calculée : je ne divise pas par 2.`, 'Multiplie l’aire de la base par la hauteur.', u + '³');
      if (k === 1) return this._num(`${t} d’aire ${S} ${u}². Le volume du prisme est ${v(V)} ${u}³. Quelle est sa hauteur ?`, h, [h * 2, V - S, h / 2], `L’aire de la base multipliée par la hauteur donne ${v(V)}. Je divise : ${v(V)} ÷ ${S} = ${h}.`, 'Divise le volume par l’aire de la base.', u);
      return this._num(`${t}. Le volume du prisme est ${v(V)} ${u}³ et sa hauteur est ${h} ${u}. Quelle est l’aire de sa base ?`, S, [S * 2, V - h, S / 2], `L’aire de la base multipliée par la hauteur donne ${v(V)}. Je divise : ${v(V)} ÷ ${h} = ${S}.`, 'Divise le volume par la hauteur.', u + '²'); }
  },
  e15() {
    const K = Math.random() < 0.5; return this._fit(() => { const u = this._p(['cm', 'm']), v = x => this._v(x);
      if (K) { const W = this._int(6, 12), H = this._int(5, 9), a = this._int(2, W - 3), b = this._int(2, H - 3), L = this._int(5, 14), S = a * H + (W - a) * b, V = S * L; if (new Set([W, H, a, b, L]).size < 5) return null;
        return { ...this._num('Quel est le volume de ce prisme droit ?', V, [W * H * L, (a * H + W * b) * L, S + L], `La base est en forme de L : ${a} × ${H} = ${a * H} et ${W - a} × ${b} = ${(W - a) * b}, soit ${a * H + (W - a) * b}. Volume : ${S} × ${L} = ${v(V)}.`, 'Découpe la base en deux rectangles.', u + '³'), figure: this.step(W, H, a, b, L, u) }; }
      const W = 2 * this._int(5, 8), H = this._int(3, 6), h = this._int(5, 8), L = this._int(7, 13), S = W * H + W * h / 2, V = S * L; if (new Set([W, H, h, L]).size < 4 || h < 0.4 * W) return null;
      return { ...this._num('Quel est le volume de ce hangar ?', V, [W * H * L, W * (H + h) * L, S + L], `Aire de la façade : ${W} × ${H} + ${W} × ${h} ÷ 2 = ${S}. Volume : ${S} × ${L} = ${v(V)}.`, 'La base du prisme est la façade.', 'm³'), figure: this.barn(W, H, h, L, 'm') }; });
  },

  // ---------- av16 : cylindre ----------
  _cy() { for (;;) { const r = this._int(2, 10), h = this._int(3, 24); if (r !== h && h !== 2 * r && h >= r && h <= 5 * r) return { r, h, d: Math.random() < 0.5 }; } },
  _cyFig(T, u) { return this.cyl({ ...(T.d ? { d: 2 * T.r } : { r: T.r }), h: T.h, u, lying: Math.random() < 0.35 }); },
  a16() {
    const T = this._cy(), { r, h, d } = T, u = this._p(['cm', 'dm', 'm']), V = this._pi(r * r * h), v = x => this._v(x);
    return { ...this._num('Quel est le volume de ce cylindre ? Arrondis à l’unité.', V, [this._pi(4 * r * r * h), this._pi(2 * r * h), this._pi(r * r)], `${d ? `Rayon : ${2 * r} ÷ 2 = ${r}. ` : ''}π × ${r} × ${r} × ${h} ≈ ${v(Math.round(Math.PI * r * r * h * 100) / 100)}. L’arrondi est ${v(V)}.`, 'Multiplie l’aire du disque par la hauteur.', u + '³'), calc: true, figure: this._cyFig(T, u) };
  },
  b16() {
    const v = x => this._v(x), [who, D, H, u] = this._p([['Une boîte de conserve', [8, 10, 12], [9, 11, 13, 15], 'cm'], ['Une bougie', [4, 6, 8], [7, 9, 13, 15], 'cm'], ['Une citerne', [2, 4, 6], [3, 5, 7], 'm'], ['Un seau', [20, 24, 26], [21, 25, 28], 'cm'], ['Un tambour', [30, 40], [35, 45], 'cm']]), d = this._p(D), h = this._p(H), r = d / 2, V = this._pi(r * r * h);
    const long = `${who} a la forme d’un cylindre de ${d} ${u} de diamètre et de ${h} ${u} de haut.`, last = this._num(`${long} Quel est son volume, arrondi à l’unité ?`, V, [this._pi(d * d * h), this._pi(2 * r * h), this._pi(r * r * h / 2)], `${r * r}π × ${h} = ${v(r * r * h)}π, et ${v(r * r * h)}π ≈ ${v(Math.round(Math.PI * r * r * h * 100) / 100)}`, 'Multiplie l’aire de la base par la hauteur.', u + '³'), base = this._stepNum('Quelle est la valeur exacte de l’aire de la base ?', r * r, [d * d, d, r * r * h], `π × ${r} × ${r} = ${r * r}π`, 'La base est un disque.', `π ${u}²`);
    base.choices = base.choices.map(c => c.replace(' π', 'π'));
    return { ...last, write: undefined, calc: true, long, subs: [this._stepNum('Quel est le rayon de la base ?', r, [d * 2, d, r / 2], `${d} ÷ 2 = ${r}`, 'Le rayon est la moitié du diamètre.', u), base, this._stepNum('Quel est le volume, arrondi à l’unité ?', V, [this._pi(d * d * h), this._pi(2 * r * h), this._pi(r * r * h / 2)], last.explain, last.write.note, u + '³')] };
  },
  c16() {
    const T = this._cy(), { r, h, d } = T, u = this._p(['cm', 'dm', 'm']), V = r * r * h, v = x => `${this._v(x)}π ${u}³`, w = this._wrongs(V, [4 * V, 2 * r * h, r * h, r * r]);
    return { ...LitKit._q('Quelle est la valeur exacte du volume de ce cylindre ?', v(V), w.map(v), `${d ? `Le rayon est la moitié du diamètre : ${r} ${u}. ` : ''}π × ${r} × ${r} × ${h} = ${this._v(V)}π`), figure: this._cyFig(T, u) };
  },
  d16() {
    /* jamais un rayon de 2 : 2 × π × r × h donnerait le même volume */ const [who, R, H, u] = this._p([['Un rouleau de bois', [3, 4, 5], [30, 35, 40], 'cm'], ['Une casserole', [8, 9, 11], [12, 14], 'cm'], ['Un bassin rond', [3, 4, 5], [1.2, 1.5], 'm'], ['Un verre', [3, 4], [10, 11, 13], 'cm'], ['Une pile ronde', [5, 7], [44, 50], 'mm'], ['Un silo à grains', [3, 4], [12, 15, 18], 'm']]), r = this._p(R), h = this._p(H), d = Math.random() < 0.6;
    return LitKit._q(`${who} a la forme d’un cylindre. ${d ? `Diamètre : ${2 * r}` : `Rayon : ${r}`} ${u}. Hauteur : ${this._v(h)} ${u}. Quel calcul donne son volume, en ${u}³ ?`, `π × ${r}² × ${this._v(h)}`, [`π × ${2 * r}² × ${this._v(h)}`, `2 × π × ${r} × ${this._v(h)}`, `π × ${r} × ${this._v(h)}`], `${d ? `Le rayon est ${2 * r} ÷ 2 = ${r}.` : 'Le rayon est donné.'} Aire de la base : π × ${r}². Je la multiplie par la hauteur, ${this._v(h)} ${u}.`);
  },
  e16() {
    const v = x => this._v(x);
    if (Math.random() < 0.5) for (;;) { const r = this._int(2, 6), D = 2 * r, H = this._int(3, 9), L = this._int(6, 20), S = D * H * L, d = this._pi(r * r * L / 2), V = this._pi((D * H + Math.PI * r * r / 2) * L / Math.PI), u = this._p(['cm', 'm']); if (new Set([D, H, L]).size < 3 || H > 1.5 * D || L > 4 * D || L < D || V !== S + d) continue;
      return { ...this._num('Un demi-cylindre est posé sur un pavé droit. Quel est le volume du solide ? Arrondis à l’unité.', V, [S + this._pi(r * r * L), S, S + this._pi(4 * r * r * L / 2)], `Pavé : ${D} × ${H} × ${L} = ${v(S)}. Demi-cylindre de rayon ${r} : π × ${r} × ${r} × ${L} ÷ 2 ≈ ${v(Math.round(Math.PI * r * r * L / 2 * 100) / 100)}. Total : environ ${v(V)}.`, 'Ajoute le pavé et la moitié d’un cylindre.', u + '³'), calc: true, figure: this.tunnel(D, H, L, u) }; }
    const r = this._p([0.5, 1, 1.5, 2]), h = this._p([1.2, 1.5, 2.5, 3, 0.8, 1.8]), k = this._r(r * r * h), V = this._pi(k * 1000);
    if (r === h) return this.e16();
    return { ...this._num(`${this._p(['Une citerne', 'Une cuve', 'Un réservoir'])} a la forme d’un cylindre de ${v(r)} m de rayon et de ${v(h)} m de haut. Quelle est sa contenance, arrondie au litre ?`, V, [this._pi(k * 100), this._pi(k * 4000), this._pi(k * 10000)], `Volume : π × ${v(r)} × ${v(r)} × ${v(h)} = ${v(k)}π, en m³. Et 1 m³ = 1 000 L : ${v(k)} × π × 1 000 ≈ ${v(Math.round(Math.PI * k * 1e5) / 100)}. L’arrondi est ${v(V)}.`, 'Calcule le volume en m³. Dans 1 m³, il y a 1 000 L.', 'L'), calc: true };
  }
});
for (const kind of [13, 14, 15, 16].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'aire', make() { return AireKit.question(kind); } });
