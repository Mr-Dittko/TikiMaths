/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES » : av17 à av20 (4e : volumes de la pyramide et du cône, effet d'un agrandissement sur les aires et les volumes). Aucun DOM. Notes : docs/contenu/aires_volumes_lot5.md ===== */
Object.assign(AireKit, {
  // ---------- figures ----------
  // Pyramide à base rectangulaire L × l, de hauteur h. o.corner : le sommet est au-dessus d'un coin (la hauteur est une arête)
  pyr(L, l, h, u, o = {}) {
    const t = v => `${this._v(v)} ${u}`, top = o.corner ? [0, h, 0] : [L / 2, h, l / 2], foot = o.corner ? [0, 0, 0] : [L / 2, 0, l / 2], sq = L === l;
    return this.poly3({ v: [[0, 0, 0], [L, 0, 0], [L, 0, l], [0, 0, l], top], f: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], lab: o.bare ? [] : [[0, 1, t(L)], [1, 2, t(l)], ...(o.corner ? [[0, 4, t(h)]] : [])], segs: o.corner || o.plain ? [] : [{ a: top, b: foot, c: 'gh', t: o.bare ? '' : t(h) }], sq: o.corner || o.plain ? [] : [[foot, [L, 0, l / 2], top]], bw: o.bw || 200, bh: o.bh || 124,
      alt: o.alt || `Pyramide à base ${sq ? 'carrée' : 'rectangulaire'}. ${sq ? `Côté de la base : ${t(L)}` : `Longueur de la base : ${t(L)}. Largeur de la base : ${t(l)}`}. Hauteur : ${t(h)}.` });
  },
  // Cône : o.r ou o.d, o.h, o.g (génératrice écrite), o.down (pointe en bas), o.level (niveau de l'eau, part de la hauteur), o.bare
  cone(o) {
    const f = v => Math.round(v * 10) / 10, t = v => `${this._v(v)} ${o.u}`, r = o.r || o.d / 2, R = !!o.r, h = o.h, k = Math.min(140 / (2 * r), (o.bh || 104) / h), q = r * k, H = h * k, e = Math.max(6, q * 0.24), s = o.down ? -1 : 1, B = o.down ? e + 8 : H + 8, A = B - s * H, cx = 156, y = e * e / H, x = q * Math.sqrt(1 - (e / H) ** 2), els = [];
    const arc = (big, dy = 0) => `A${f(q)} ${f(e)} 0 ${big} ${s > 0 ? 0 : 1} ${f(cx + x)} ${f(B - s * y)}`;
    if (o.down) els.push({ c: 'gs', d: `M${cx} ${f(A)}L${f(cx - x)} ${f(B + y)}A${f(q)} ${f(e)} 0 1 1 ${f(cx + x)} ${f(B + y)}z` }, { c: 'gs gw', d: `M${f(cx - q)} ${f(B)}a${f(q)} ${f(e)} 0 1 1 ${f(2 * q)} 0a${f(q)} ${f(e)} 0 1 1 ${f(-2 * q)} 0z` });
    else els.push({ c: 'gs', d: `M${cx} ${f(A)}L${f(cx - x)} ${f(B - y)}${arc(1)}z` }, { c: 'gd', d: `M${f(cx - x)} ${f(B - y)}A${f(q)} ${f(e)} 0 0 1 ${f(cx + x)} ${f(B - y)}` });
    if (o.level) { const m = o.level, yy = A + s * m * H, Q = q * m, E = e * m; els.push({ c: 'gx', d: `M${cx} ${f(A)}L${f(cx - Q)} ${f(yy)}A${f(Q)} ${f(E)} 0 1 1 ${f(cx + Q)} ${f(yy)}z` }, { c: 'gl', d: `M${f(cx - Q)} ${f(yy)}a${f(Q)} ${f(E)} 0 1 1 ${f(2 * Q)} 0a${f(Q)} ${f(E)} 0 1 1 ${f(-2 * Q)} 0z` }); }
    if (!o.bare) {
      const c0 = f(cx - q - 14), a = 9;   // hauteur : pointillés dans le cône, et cote à gauche
      els.push({ c: 'gh', d: `M${cx} ${f(A)}L${cx} ${f(B)}` }, { c: 'gk thin', d: `M${f(cx - a)} ${f(B)}v${-s * a}h${a}` }, { c: 'gk', d: `M${f(R ? cx : cx - q)} ${f(B)}L${f(cx + q)} ${f(B)}` }, { c: 'gk thin', d: `M${c0} ${f(A)}L${c0} ${f(B)}M${f(c0 - 4)} ${f(A)}h8M${f(c0 - 4)} ${f(B)}h8` }, { t: t(h), x: f(c0 - 7), y: f((A + B) / 2 + 5), a: 'end' }, { c: 'gd', d: `M${f(cx + q)} ${f(B)}h10` }, { t: t(R ? r : o.d), x: f(cx + q + 14), y: f(B + 5), a: 'start' });
      if (o.g) els.push({ t: t(o.g), x: f(cx + q / 2 + 12), y: f((A + B) / 2 + (o.down ? 9 : 1)), a: 'start' });
    }
    return { m: 'draw', geo: { W: 300, H: Math.ceil(Math.max(A, B + e) + 10), els, alt: o.alt || `Cône. ${R ? `Rayon : ${t(r)}` : `Diamètre : ${t(o.d)}`}. Hauteur : ${t(h)}.${o.g ? ` Génératrice : ${t(o.g)}.` : ''}` } };
  },
  // Deux figures de même forme : la petite et la grande, un côté qui se correspond écrit sur chacune. sh : forme, a et a × k : longueurs
  FLAT: { rectangle: [[0, 0], [0, 0.6], [1, 0.6], [1, 0]], triangle: [[0, 0], [0.35, 0.8], [1, 0]], parallélogramme: [[0, 0], [0.25, 0.5], [1.25, 0.5], [1, 0]] },
  RHO: { rectangle: 0.6, triangle: 0.4, parallélogramme: 0.5 },   // aire quand la base mesure 1
  same2(sh, a, k, u) {
    const P = this.FLAT[sh], W = Math.max(...P.map(p => p[0])), H = Math.max(...P.map(p => p[1])), s = Math.min(140 / W, 92 / H), m = s / k, f = v => Math.round(v * 10) / 10, B = H * s + 8, w = W * (s + m) + 44, x0 = 150 - w / 2, x1 = x0 + W * m + 44, one = (x, z) => `M${P.map(p => `${f(x + p[0] * z)} ${f(B - p[1] * z)}`).join('L')}z`, mid = (x, z) => Math.max(26, f(x + z / 2)), t = v => `${this._v(v)} ${u}`;
    return { m: 'draw', geo: { W: 300, H: Math.ceil(B + 24), els: [{ c: 'gs', d: one(x0, m) }, { c: 'gs', d: one(x1, s) }, { t: t(a), x: mid(x0, m), y: f(B + 18), a: 'middle' }, { t: t(this._r(a * k)), x: mid(x1, s), y: f(B + 18), a: 'middle' }], alt: `Deux figures de même forme (${sh}). Petite base : ${t(a)}. Grande base : ${t(this._r(a * k))}.` } };
  },
  // Un récipient ou un solide debout. kind : box, cyl, cone (pointe en bas), pyr (pointe en bas) ; w × h (px), dep : profondeur (px) ; lv : niveau de l'eau (0 à 1)
  vessel(kind, cx, base, w, h, dep = w, lv = 0) {
    const f = v => Math.round(v * 10) / 10, L = p => `M${p.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`, els = [], q = w / 2, e = Math.max(4, q * 0.26), oval = (y, r, z) => `M${f(cx - r)} ${f(y)}a${f(r)} ${f(z)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(z)} 0 1 1 ${f(-2 * r)} 0z`, top = base - h, y = base - lv * h;
    if (kind === 'cyl') { const body = Y => `M${f(cx - q)} ${f(Y)}L${f(cx - q)} ${f(base)}A${f(q)} ${f(e)} 0 0 0 ${f(cx + q)} ${f(base)}L${f(cx + q)} ${f(Y)}`; els.push({ c: 'g0', d: body(top) + 'z' }); if (lv) els.push({ c: 'gx', d: body(y) + 'z' }, { c: 'gx top', d: oval(y, q, e) }); els.push({ c: 'gl', d: body(top) }, { c: 'gl', d: oval(top, q, e) }); return els; }
    if (kind === 'cone') { els.push({ c: 'g0', d: `M${f(cx)} ${f(base)}L${f(cx - q)} ${f(top)}L${f(cx + q)} ${f(top)}z` }); if (lv) els.push({ c: 'gx', d: `M${f(cx)} ${f(base)}L${f(cx - q * lv)} ${f(y)}L${f(cx + q * lv)} ${f(y)}z` }, { c: 'gx top', d: oval(y, q * lv, e * lv) }); els.push({ c: 'gl', d: `M${f(cx - q)} ${f(top)}L${f(cx)} ${f(base)}L${f(cx + q)} ${f(top)}` }, { c: 'gl', d: oval(top, q, e) }); return els; }
    const dx = dep * this.DEPTH[0], dy = dep * this.DEPTH[1], x0 = cx - (w + dx) / 2, x1 = x0 + w, lid = Y => [[x0, Y], [x0 + dx, Y - dy], [x1 + dx, Y - dy], [x1, Y]];
    if (kind === 'pyr') { const A = [cx, base - dy / 2], T = lid(top), at = t => T.map(p => [A[0] + (p[0] - A[0]) * t, A[1] + (p[1] - A[1]) * t]); els.push({ c: 'g0', d: L([T[0], T[1], T[2], T[3]]) + 'z' }, { c: 'g0', d: L([A, T[0], T[3], T[2]]) + 'z' }); if (lv) { const z = at(lv); els.push({ c: 'gx', d: L([A, z[0], z[3], z[2]]) + 'z' }, { c: 'gx top', d: L(z) + 'z' }); } els.push({ c: 'gl', d: L(T) + 'z' }, ...[0, 2, 3].map(i => ({ c: 'gl', d: L([A, T[i]]) }))); return els; }
    const F = Y => [[x0, base], [x0, Y], [x1, Y], [x1, base]], Sd = Y => [[x1, base], [x1, Y], [x1 + dx, Y - dy], [x1 + dx, base - dy]]; els.push({ c: 'g0', d: L(F(top)) + 'z' }, { c: 'g0', d: L(Sd(top)) + 'z' }, { c: 'g0', d: L(lid(top)) + 'z' });
    if (lv) els.push({ c: 'gx', d: L(F(y)) + 'z' }, { c: 'gx', d: L(Sd(y)) + 'z' }, { c: 'gx top', d: L(lid(y)) + 'z' }); els.push({ c: 'gl', d: L(F(top)) + 'z' }, { c: 'gl', d: L(Sd(top)) + 'z' }, { c: 'gl', d: L(lid(top)) + 'z' }); return els;
  },
  // Deux solides de même forme, hauteurs a et a × k
  same3(kind, a, k, u) {
    const H = 88, r = kind === 'cyl' ? 0.62 : 0.6, w = H * r, t = v => `hauteur ${this._v(v)} ${u}`, m = v => `${this._v(v)} ${u}`, B = H + (kind === 'cyl' ? 14 : 24), name = { cyl: 'cylindre', box: 'pavé droit', cone: 'cône' }[kind];
    return { m: 'draw', geo: { W: 300, H: B + 32, els: [...this.vessel(kind, 74, B, w / k, H / k), ...this.vessel(kind, 222, B, w, H), { t: t(a), x: 74, y: B + 28, a: 'middle' }, { t: t(this._r(a * k)), x: 222, y: B + 28, a: 'middle' }], alt: `Deux solides de même forme (${name}). Petite hauteur : ${m(a)}. Grande hauteur : ${m(this._r(a * k))}.` } };
  },

  // ---------- av17 : pyramide ----------
  // c : sommet au-dessus d'un coin ; sinon base assez large et peu profonde, pour écrire la hauteur dans la pyramide
  _py(c) { for (;;) { const L = this._int(c ? 4 : 7, 12), l = c && Math.random() < 0.5 ? L : this._int(3, c ? 10 : 7), h = this._int(4, 15), V = L * l * h / 3; if (V % 1 || l > L || h < (c ? 0.75 : 0.55) * L || h > (c ? 1.6 : 0.95) * L || h === l || h === L) continue; return { L, l, h, V, B: L * l }; } },
  a17() {
    const c = Math.random() < 0.4; return this._fit(() => { const u = this._p(['cm', 'dm', 'm']), { L, l, h, V, B } = this._py(c);
      return { ...this._num(`Quel est le volume de cette pyramide à base ${L === l ? 'carrée' : 'rectangulaire'} ?`, V, [3 * V, B, 3 * V / 2], `Aire de la base : ${L} × ${l} = ${B}. Volume : ${B} × ${h} ÷ 3 = ${this._v(V)}.`, 'Multiplie l’aire de la base par la hauteur, puis divise par 3.', u + '³'), figure: this.pyr(L, l, h, u, { corner: c }) }; });
  },
  b17() {
    for (;;) { const [who, D, H, say, k, ask, un] = this._p([['Une bougie', [5, 6, 8, 9, 10], [6, 9, 10, 12, 15], 'La cire pèse 0,9 g par cm³.', 0.9, 'Combien pèse la bougie ?', 'g'], ['Un presse-papier en verre', [4, 5, 6, 8], [3, 6, 9, 12], 'Le verre pèse 2,5 g par cm³.', 2.5, 'Combien pèse le presse-papier ?', 'g'], ['Un tas de sel', [6, 8, 9, 10, 12], [3, 4, 5, 6], 'Le sel se vend 80 € le m³.', 80, 'Combien vaut ce tas ?', '€'], ['Un bloc de pierre', [2, 3, 4], [3, 4, 5, 6], 'La pierre pèse 2,4 t par m³.', 2.4, 'Combien pèse ce bloc ?', 't']]), c = this._p(D), h = this._p(H), m = un === '€' || un === 't' ? 'm' : 'cm', B = c * c, V = B * h / 3, T = this._r(V * k), v = x => this._v(x); if (V % 1 || h === c || this._r(T * 10) % 1 || V === 1) continue;
      const long = `${who} est une pyramide à base carrée de ${c} ${m} de côté et de ${h} ${m} de haut. ${say}`, last = this._num(`${long} ${ask}`, T, [3 * T, T * 10, this._r(B * k)], `${v(V)} × ${v(k)} = ${v(T)}`, 'Multiplie le volume par la valeur pour une unité de volume.', un);
      return { ...last, write: undefined, long, subs: [
        this._stepNum('Quelle est l’aire de la base ?', B, [4 * c, 2 * B, c], `${c} × ${c} = ${B}`, 'La base est un carré.', m + '²'),
        this._stepNum('Quel est le volume de la pyramide ?', V, [3 * V, 3 * V / 2, B + h], `${B} × ${h} ÷ 3 = ${v(V)}`, 'Multiplie l’aire de la base par la hauteur, puis divise par 3.', m + '³'),
        this._stepNum(`Le volume est ${v(V)} ${m}³. ${ask}`, T, [3 * T, T * 10, this._r(B * k)], last.explain, last.write.note, un)] }; }
  },
  c17() {
    const c = Math.random() < 0.4; return this._fit(() => { const u = this._p(['cm', 'm']), { L, l, h } = this._py(c);
      return { ...LitKit._q('Quel calcul donne le volume de cette pyramide ?', `${L} × ${l} × ${h} ÷ 3`, [`${L} × ${l} × ${h}`, `${L} × ${l} × ${h} ÷ 2`, `(${L} + ${l} + ${h}) ÷ 3`], `L’aire de la base est ${L} × ${l}. Je la multiplie par la hauteur, ${h} ${u}, puis je divise par 3.`), figure: this.pyr(L, l, h, u, { corner: c }) }; });
  },
  d17() {
    const u = this._p(['cm', 'dm', 'm']), n = this._p(['un triangle', 'un hexagone', 'un rectangle', 'un pentagone']), h = 3 * this._int(2, 7), B = this._int(5, 40), V = B * h / 3, v = x => this._v(x), t = `La base d’une pyramide est ${n}`, k = this._int(0, 2);
    if (B === h) return this.d17();
    if (k === 0) return this._num(`${t} d’aire ${B} ${u}². Sa hauteur est ${h} ${u}. Quel est son volume ?`, V, [3 * V, 3 * V / 2, B + h], `${B} × ${h} ÷ 3 = ${v(V)}`, 'Multiplie l’aire de la base par la hauteur, puis divise par 3.', u + '³');
    if (k === 1) return this._num(`${t} d’aire ${B} ${u}². Son volume est ${v(V)} ${u}³. Quelle est sa hauteur ?`, h, [h / 3, h * 3, h + 3], `Le prisme de même base et de même hauteur a un volume 3 fois plus grand : 3 × ${v(V)} = ${v(3 * V)}. Puis ${v(3 * V)} ÷ ${B} = ${h}.`, 'Calcule d’abord le volume du prisme de même base et de même hauteur.', u);
    return this._num(`${t}. Son volume est ${v(V)} ${u}³ et sa hauteur est ${h} ${u}. Quelle est l’aire de sa base ?`, B, [B * 3, B + h, B * 2], `Le prisme de même base et de même hauteur a un volume 3 fois plus grand : 3 × ${v(V)} = ${v(3 * V)}. Puis ${v(3 * V)} ÷ ${h} = ${B}.`, 'Calcule d’abord le volume du prisme de même base et de même hauteur.', u + '²');
  },
  e17() {
    const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x);
    if (Math.random() < 0.5) { const V = this._int(6, 60), up = Math.random() < 0.5; return up ? this._num(`Une pyramide a un volume de ${V} ${u}³. Un prisme droit a la même base et la même hauteur. Quel est son volume ?`, 3 * V, [V, 2 * V, V + 3], `Le volume du prisme est 3 fois plus grand : 3 × ${V} = ${3 * V}.`, 'Le volume de la pyramide est le tiers de celui du prisme.', u + '³') : this._num(`Un pavé droit a un volume de ${3 * V} ${u}³. Une pyramide a la même base et la même hauteur. Quel est son volume ?`, V, [3 * V, 9 * V, 3 * V / 2], `Le volume de la pyramide est le tiers de celui du pavé : ${3 * V} ÷ 3 = ${V}.`, 'Le volume de la pyramide est le tiers de celui du pavé.', u + '³'); }
    for (;;) { const a = this._int(3, 10), b = this._int(3, 10), h = this._int(4, 12), S = a * b / 2, V = S * h / 3; if (S % 1 || V % 1 || new Set([a, b, h]).size < 3) continue;
      return this._num(`La base d’une pyramide est un triangle rectangle. Les côtés de l’angle droit mesurent ${a} ${u} et ${b} ${u}. La hauteur de la pyramide est ${h} ${u}. Quel est son volume ?`, V, [2 * V, 3 * V, 6 * V], `Aire de la base : ${a} × ${b} ÷ 2 = ${S}. Volume : ${S} × ${h} ÷ 3 = ${V}.`, 'Calcule d’abord l’aire du triangle.', u + '³'); }
  },

  // ---------- av18 : cône ----------
  CONES: [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [12, 16, 20], [10, 24, 26], [4.5, 6, 7.5], [2.5, 6, 6.5]],   // rayon, hauteur, génératrice
  _co(exact) { for (;;) { const r = this._int(2, 10), h = this._int(3, 24); if (h < 0.8 * r || h > 3.5 * r || r === h || h === 2 * r || (exact && r * r * h % 3)) continue; return { r, h, d: Math.random() < 0.5 }; } },
  a18() {
    const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x), k = Math.random() < 0.4 ? this._p(this.CONES.slice(0, 8)) : 0, { r, h, d } = k ? { r: k[0], h: k[1], d: false } : this._co(), V = this._pi(r * r * h / 3);
    return { ...this._num('Quel est le volume de ce cône ? Arrondis à l’unité.', V, [this._pi(r * r * h), this._pi(k ? r * r * k[2] / 3 : 4 * r * r * h / 3), this._pi(2 * r * h / 3)], `${d ? `Rayon : ${2 * r} ÷ 2 = ${r}. ` : ''}π × ${r} × ${r} × ${h} ÷ 3 ≈ ${v(Math.round(Math.PI * r * r * h / 3 * 100) / 100)}. L’arrondi est ${v(V)}.`, 'Multiplie l’aire du disque par la hauteur, puis divise par 3.', u + '³'), calc: true, figure: this.cone({ ...(d ? { d: 2 * r } : { r }), h, u, g: k ? k[2] : 0, down: Math.random() < 0.4 }) };
  },
  b18() {
    const v = x => this._v(x), [who, D, H, u] = this._p([['Un cornet de glace', [4, 6], [10, 11, 13, 14], 'cm'], ['Un chapeau de fête', [14, 16, 18], [20, 22, 25], 'cm'], ['Un tas de gravier', [6, 8, 10], [2, 3], 'm'], ['Un entonnoir', [10, 12, 16], [9, 11, 15], 'cm'], ['Le toit d’une tour', [6, 8], [5, 7, 9], 'm']]), d = this._p(D), h = this._p(H), r = d / 2, V = this._pi(r * r * h / 3);
    const long = `${who} a la forme d’un cône de ${d} ${u} de diamètre et de ${h} ${u} de haut.`, last = this._num(`${long} Quel est son volume, arrondi à l’unité ?`, V, [this._pi(r * r * h), this._pi(d * d * h / 3), this._pi(r * r * h / 2)], `${v(r * r)}π × ${h} ÷ 3 ≈ ${v(Math.round(Math.PI * r * r * h / 3 * 100) / 100)}. L’arrondi est ${v(V)}.`, 'Multiplie l’aire de la base par la hauteur, puis divise par 3.', u + '³'), base = this._stepNum('Quelle est la valeur exacte de l’aire de la base ?', r * r, [d * d, d, r], `π × ${r} × ${r} = ${r * r}π`, 'La base est un disque.', `π ${u}²`);
    base.choices = base.choices.map(c => c.replace(' π', 'π'));
    return { ...last, write: undefined, calc: true, long, subs: [this._stepNum('Quel est le rayon de la base ?', r, [d * 2, d, r / 2], `${d} ÷ 2 = ${r}`, 'Le rayon est la moitié du diamètre.', u), base, this._stepNum('Quel est le volume, arrondi à l’unité ?', V, [this._pi(r * r * h), this._pi(d * d * h / 3), this._pi(r * r * h / 2)], last.explain, last.write.note, u + '³')] };
  },
  c18() {
    const { r, h, d } = this._co(true), u = this._p(['cm', 'dm', 'm']), V = r * r * h / 3, v = x => `${this._v(x)}π ${u}³`, w = this._wrongs(V, [3 * V, 4 * V, r * r * h / 2, 2 * V].filter(x => x % 1 === 0));
    return { ...LitKit._q('Quelle est la valeur exacte du volume de ce cône ?', v(V), w.map(v), `${d ? `Le rayon est la moitié du diamètre : ${r} ${u}. ` : ''}π × ${r} × ${r} × ${h} ÷ 3 = ${this._v(V)}π`), figure: this.cone({ ...(d ? { d: 2 * r } : { r }), h, u, down: Math.random() < 0.4 }) };
  },
  d18() {
    const [r, h, g] = this._p(this.CONES), u = this._p(['cm', 'dm', 'm']), v = x => this._v(x);
    return { ...LitKit._q('Quel calcul donne le volume de ce cône ?', `π × ${v(r)}² × ${v(h)} ÷ 3`, [`π × ${v(r)}² × ${v(g)} ÷ 3`, `π × ${v(r)}² × ${v(h)}`, `π × ${v(2 * r)}² × ${v(h)} ÷ 3`], `La hauteur part du sommet et arrive au centre du disque : ${v(h)} ${u}. La longueur ${v(g)} ${u} est la génératrice : elle ne sert pas ici.`), figure: this.cone({ r, h, g, u, down: Math.random() < 0.4 }) };
  },
  e18() {
    const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x);
    if (Math.random() < 0.5) { const [r, h, g] = this._p(this.CONES); return { ...this._num(`Un cône a un rayon de ${v(r)} ${u}. Sa génératrice mesure ${v(g)} ${u}. Quelle est sa hauteur ?`, h, [g - r, g + r, h + 1], `La hauteur, le rayon et la génératrice forment un triangle rectangle. D’après le théorème de Pythagore, le carré de la hauteur est ${v(g)}² − ${v(r)}² = ${v(h * h)}. Et √${v(h * h)} = ${v(h)}.`, 'Utilise le théorème de Pythagore : la génératrice est l’hypoténuse.', u), calc: true }; }
    const V = this._int(5, 60), pi = Math.random() < 0.5; if (Math.random() < 0.5) return this._num(`Un cylindre a une contenance de ${3 * V} cL. Un cône a la même base et la même hauteur. Quelle est sa contenance ?`, V, [3 * V, 9 * V, 3 * V / 2], `Le volume du cône est le tiers de celui du cylindre : ${3 * V} ÷ 3 = ${V}.`, 'Le volume du cône est le tiers de celui du cylindre.', 'cL');
    return this._num(`Un cône a un volume de ${V} ${u}³. Un cylindre a la même base et la même hauteur. Quel est son volume ?`, 3 * V, [V, 2 * V, V + 3], `Le volume du cylindre est 3 fois plus grand : 3 × ${V} = ${3 * V}.`, 'Le volume du cône est le tiers de celui du cylindre.', u + '³');
  },

  // ---------- av19 : agrandir, les aires ----------
  a19() {
    const sh = this._p(Object.keys(this.FLAT)), u = this._p(['cm', 'm']), a = this._p(sh === 'rectangle' ? [5, 10] : sh === 'triangle' ? [5, 10] : [4, 6, 10]), k = this._p([2, 3, 4, 1.5, 2.5, 5]), S = this._r(this.RHO[sh] * a * a), v = x => this._v(x), T = this._r(S * k * k);
    return { ...this._num(`L’aire de la petite figure est ${v(S)} ${u}². Quelle est l’aire de son agrandissement ?`, T, [S * k, 2 * S * k, S * k * k * k], `Rapport : ${v(a * k)} ÷ ${a} = ${v(k)}. L’aire est multipliée par ${v(k)}² = ${v(k * k)}. ${v(S)} × ${v(k * k)} = ${v(T)}`, 'Cherche le rapport, puis multiplie l’aire par le carré du rapport.', u + '²'), figure: this.same2(sh, a, k, u) };
  },
  b19() {
    for (;;) { const [who, one, D, u, un] = this._p([['Un logo', 'est agrandi pour une vitrine', [4, 5, 6, 8], 'cm', 'large'], ['Une carte postale', 'est agrandie pour un panneau', [14, 15, 16], 'cm', 'large'], ['Le modèle réduit d’une voile', 'sert à fabriquer la vraie voile', [2, 3], 'dm', 'haut'], ['Un autocollant', 'est agrandi pour une porte', [6, 8, 9, 10], 'cm', 'haut']]), a = this._p(D), k = this._p([3, 4, 5, 6, 8, 10, 1.5, 2.5]), S = this._int(2, Math.round(0.9 * a * a)), T = this._r(S * k * k), v = x => this._v(x); if (S < 0.35 * a * a || (a * k) % 1 || T % 1 || T > 20000) continue;
      const [x, y] = un === 'large' ? ['Sa largeur est', 'La largeur obtenue est'] : ['Sa hauteur est', 'La hauteur obtenue est'], long = `${who} ${one}. ${x} ${a} ${u}, son aire est ${S} ${u}². ${y} ${v(a * k)} ${u}.`, last = this._num(`${long} Quelle est l’aire obtenue ?`, T, [S * k, 2 * S * k, S + k * k], `${S} × ${v(k * k)} = ${v(T)}`, 'Multiplie l’aire par le carré du rapport.', u + '²');
      return { ...last, write: undefined, long, subs: [
        this._stepNum('Quel est le rapport d’agrandissement ?', k, [a * k - a, k + 1, k * 2], `${v(a * k)} ÷ ${a} = ${v(k)}`, 'Divise la grande longueur par la petite.'),
        this._stepNum('Par combien l’aire est-elle multipliée ?', k * k, [k, 2 * k, k * k * k], `${v(k)}² = ${v(k)} × ${v(k)} = ${v(k * k)}`, 'Calcule le carré du rapport.'),
        this._stepNum('Quelle est l’aire obtenue ?', T, [S * k, 2 * S * k, S + k * k], last.explain, last.write.note, u + '²')] }; }
  },
  c19() {
    const k = this._p([2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 1.5, 2.5, 0.5, 0.1, 0.2]), A = Math.random() < 0.7, v = x => this._v(x), w = this._p(['d’une figure', 'd’une affiche', 'd’un logo', 'd’un plan']);
    return A ? this._num(`Toutes les longueurs ${w} sont multipliées par ${v(k)}. Par combien son aire est-elle multipliée ?`, k * k, [k, 2 * k, k * k * k, 4 * k], `L’aire est multipliée par le carré du rapport : ${v(k)} × ${v(k)} = ${v(k * k)}.`, 'Calcule le carré du rapport.')
      : this._num(`Toutes les longueurs ${w} sont multipliées par ${v(k)}. Par combien son périmètre est-il multiplié ?`, k, [k * k, 2 * k, 4 * k], `Un périmètre est une longueur : il est multiplié par ${v(k)}, comme les autres longueurs.`, 'Un périmètre est une longueur.');
  },
  d19() {
    const v = x => this._v(x), u = this._p(['cm', 'm', 'dm']), k = this._int(2, 10);
    if (Math.random() < 0.4) { const w = this._p(['un carré', 'un triangle', 'un disque', 'une photo']); return this._num(`On agrandit ${w}. Son aire est multipliée par ${k * k}. Par combien ses longueurs sont-elles multipliées ?`, k, [k * k, 2 * k, k + 1, 3 * k], `Je cherche le nombre positif dont le carré est ${k * k} : ${k} × ${k} = ${k * k}.`, `Cherche le nombre dont le carré est ${k * k}.`); }
    const S = this._int(3, 30), T = S * k * k; return this._num(`Une figure a été agrandie. Le rapport est ${k}. Son aire est maintenant ${v(T)} ${u}². Quelle était son aire avant ?`, S, [S * k, T - k, 2 * S], `L’aire a été multipliée par ${k}² = ${k * k}. Je divise : ${v(T)} ÷ ${k * k} = ${S}.`, 'Divise l’aire par le carré du rapport.', u + '²');
  },
  e19() {
    const v = x => this._v(x), [who, R] = this._p([['une chambre', [9, 16]], ['un salon', [20, 40]], ['une salle de classe', [45, 65]], ['une cuisine', [8, 15]], ['un garage', [15, 36]], ['un jardin', [80, 300]]]), s = this._p(R[0] > 70 ? [100, 200] : [50, 100, 25]);
    for (;;) { const T = this._int(...R), A = this._r(T * 1e4 / (s * s)); if (A % 1) { if (s === 200 || s === 25 || s === 50 || s === 100) continue; }
      return this._num(`Sur un plan à l’échelle 1/${s}, ${who} a une aire de ${v(A)} cm². Quelle est son aire réelle, en m² ?`, T, [this._r(A * s / 100), T * 10, this._r(A * s / 1e4), T * 100], `Les longueurs réelles sont ${s} fois plus grandes. L’aire est multipliée par ${s}² = ${v(s * s)}. ${v(A)} × ${v(s * s)} = ${v(A * s * s)}. Et 1 m² = 10 000 cm², donc l’aire est ${T} m².`, 'Multiplie par le carré de l’échelle, puis convertis en m².', 'm²'); }
  },

  // ---------- av20 : agrandir, les volumes ----------
  a20() {
    const v = x => this._v(x);
    for (;;) { const kind = this._p(['cyl', 'box', 'cone']), u = this._p(['cm', 'dm']), a = this._int(3, 12), k = this._p([2, 3, 4, 5, 1.5, 2.5]), r = { cyl: Math.PI * 0.31 ** 2, box: 0.36, cone: Math.PI * 0.09 / 3 }[kind], S = Math.round(r * a ** 3), T = this._r(S * k ** 3); if ((a * k) % 1 || T % 1 || S < 4) continue;
      return { ...this._num(`Le volume du petit solide est ${v(S)} ${u}³. Quel est le volume de son agrandissement ?`, T, [S * k, S * k * k, 3 * S * k], `Rapport : ${v(a * k)} ÷ ${a} = ${v(k)}. Le volume est multiplié par ${v(k)}³ = ${v(k ** 3)}. ${v(S)} × ${v(k ** 3)} = ${v(T)}`, 'Cherche le rapport, puis multiplie le volume par le cube du rapport.', u + '³'), calc: true, figure: this.same3(kind, a, k, u) }; }
  },
  b20() {
    for (;;) { const [who, big, D, u] = this._p([['Une statuette', 'La grande statue', [10, 12, 15, 20], 'cm'], ['Un petit vase', 'Le grand vase', [8, 10, 12], 'cm'], ['Un petit pot de fleurs', 'Le grand pot', [8, 10, 12], 'cm'], ['Une petite bougie', 'La grande bougie', [5, 6, 8], 'cm']]), a = this._p(D), k = this._p([2, 3, 4, 5, 1.5, 2.5]), S = 5 * this._int(Math.ceil(0.02 * a ** 3), Math.floor(0.1 * a ** 3)), K3 = this._r(k ** 3), T = this._r(S * K3), v = x => this._v(x); if ((a * k) % 1 || a * k > 60 || T % 1 || S < 20) continue;
      const long = `${who} mesure ${a} ${u} de haut. Son volume est ${v(S)} ${u}³. ${big} a la même forme et mesure ${v(a * k)} ${u} de haut.`, last = this._num(`${long} Quel est son volume ?`, T, [S * k, S * k * k, 3 * S * k], `${v(S)} × ${v(K3)} = ${v(T)}`, 'Multiplie le volume par le cube du rapport.', u + '³');
      return { ...last, write: undefined, calc: true, long, subs: [
        this._stepNum('Quel est le rapport d’agrandissement ?', k, [a * k - a, k + 1, k * 2], `${v(a * k)} ÷ ${a} = ${v(k)}`, 'Divise la grande hauteur par la petite.'),
        this._stepNum('Par combien le volume est-il multiplié ?', K3, [k, k * k, 3 * k], `${v(k)}³ = ${v(k)} × ${v(k)} × ${v(k)} = ${v(K3)}`, 'Calcule le cube du rapport.'),
        this._stepNum('Quel est le volume du grand objet ?', T, [S * k, S * k * k, 3 * S * k], last.explain, last.write.note, u + '³')] }; }
  },
  c20() {
    const k = this._p([2, 3, 4, 5, 6, 10, 1.5, 0.5, 0.1, 0.2]), i = this._p([0, 0, 0, 1, 2]), v = x => this._v(x), w = this._p(['d’un solide', 'd’une boîte', 'd’une statue', 'd’une maquette']);
    const [ask, val, wr, ex, no] = [['Par combien son volume est-il multiplié ?', k ** 3, [k * k, 3 * k, k], `Le volume est multiplié par le cube du rapport : ${v(k)} × ${v(k)} × ${v(k)} = ${v(this._r(k ** 3))}.`, 'Calcule le cube du rapport.'], ['Par combien l’aire de sa surface est-elle multipliée ?', k * k, [k ** 3, 2 * k, k], `L’aire est multipliée par le carré du rapport : ${v(k)} × ${v(k)} = ${v(k * k)}.`, 'Calcule le carré du rapport.'], ['Par combien sa hauteur est-elle multipliée ?', k, [k * k, k ** 3, 3 * k], `La hauteur est une longueur : elle est multipliée par ${v(k)}.`, 'La hauteur est une longueur.']][i];
    return this._num(`Toutes les longueurs ${w} sont multipliées par ${v(k)}. ${ask}`, val, [...wr, 4 * k], ex, no);
  },
  d20() {
    const v = x => this._v(x), k = this._p([2, 3, 4, 5, 10]), c = k ** 3, w = this._p(['un cube', 'un cône', 'une boîte', 'un vase']), i = this._int(0, 2), u = this._p(['cm', 'dm', 'm']);
    if (i === 0) return this._num(`On agrandit ${w}. Son volume est multiplié par ${v(c)}. Par combien ses longueurs sont-elles multipliées ?`, k, [k * k, c / 2, 3 * k, k + 1], `Je cherche le nombre dont le cube est ${v(c)} : ${k} × ${k} × ${k} = ${v(c)}.`, `Cherche le nombre dont le cube est ${v(c)}.`);
    if (i === 1) return this._num(`On agrandit ${w}. Son volume est multiplié par ${v(c)}. Par combien l’aire de sa surface est-elle multipliée ?`, k * k, [k, c, 2 * k, 3 * k], `Le rapport est ${k}, car ${k} × ${k} × ${k} = ${v(c)}. Les aires sont multipliées par ${k} × ${k} = ${k * k}.`, 'Cherche d’abord le rapport.');
    const S = this._int(2, 25); return this._num(`Un solide a été agrandi. Le rapport est ${k}. Son volume est maintenant ${v(S * c)} ${u}³. Quel était son volume avant ?`, S, [S * k, S * k * k, 2 * S], `Le volume a été multiplié par ${k}³ = ${v(c)}. Je divise : ${v(S * c)} ÷ ${v(c)} = ${S}.`, 'Divise le volume par le cube du rapport.', u + '³');
  },
  e20() {
    const v = x => this._v(x);
    if (Math.random() < 0.5) { const [n, k, w] = this._p([[2, 0.5, 'la moitié'], [2, 0.5, 'la moitié'], [3, 0, 'un tiers'], [4, 0.25, 'un quart']]), c = n ** 3, S = c * this._int(...{ 2: [15, 50], 3: [4, 15], 4: [2, 7] }[n]), who = this._p(['Un verre', 'Une coupe à dessert', 'Un gobelet en papier']);
      return { ...this._num(`${who} en forme de cône peut contenir ${S} mL. L’eau arrive à ${w} de la hauteur. Quel est le volume d’eau ?`, S / c, [S / n, S / (n * n), 3 * S / c], `L’eau forme un cône réduit : ses longueurs sont divisées par ${n}. Le volume est divisé par ${n}³ = ${c}. ${S} ÷ ${c} = ${S / c}`, 'L’eau est une réduction du cône entier : utilise le cube du rapport.', 'mL'), figure: this.cone({ r: 4, h: 6, u: 'cm', down: true, level: 1 / n, bare: true, bh: 96, alt: `Un cône, pointe en bas. L’eau arrive à ${w} de la hauteur.` }) }; }
    for (;;) { const [who, R, E] = this._p([['une piscine', [30, 60], [20, 50]], ['une citerne', [8, 40], [10, 20]], ['un hangar', [500, 3000], [50, 100]], ['une maison', [200, 600], [50, 100]], ['un wagon', [50, 120], [50, 20]]]), s = this._p(E), T = this._int(...R), A = this._r(T * 1e6 / s ** 3); if (A % 1) continue;
      return this._num(`Sur une maquette à l’échelle 1/${s}, ${who} a un volume de ${v(A)} cm³. Quel est son volume réel, en m³ ?`, T, [this._r(A * s * s / 1e6), this._r(A * s / 1e4), T * 10, T * 100], `Les longueurs réelles sont ${s} fois plus grandes. Le volume est multiplié par ${s}³ = ${v(s ** 3)}. ${v(A)} × ${v(s ** 3)}<br>= ${v(A * s ** 3)} cm³. Et 1 m³ = 1 000 000 cm³, donc le volume est ${v(T)} m³.`, 'Multiplie par le cube de l’échelle, puis convertis en m³.', 'm³'); }
  }
});
for (const kind of [17, 18, 19, 20].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'aire', make() { return AireKit.question(kind); } });
