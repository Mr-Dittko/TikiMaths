/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES » : av21 à av25 (3e : boule, solides composés, retrouver une dimension, deux brevets). Aucun DOM. Notes : docs/contenu/aires_volumes_lot6.md ===== */
Object.assign(AireKit, {
  // ---------- figures ----------
  // Boule : o.r ou o.d (longueur écrite), o.bare
  ball(o) {
    const q = o.px || 50, cx = 144, cy = q + 8, e = q * 0.28, R = !!o.r, t = `${this._v(o.r || o.d)} ${o.u}`, els = [{ c: 'gs', d: `M${cx - q} ${cy}a${q} ${q} 0 1 1 ${2 * q} 0a${q} ${q} 0 1 1 ${-2 * q} 0z` }, { c: 'gd', d: `M${cx - q} ${cy}a${q} ${e} 0 0 1 ${2 * q} 0` }, { c: 'gl', d: `M${cx - q} ${cy}a${q} ${e} 0 0 0 ${2 * q} 0` }];
    if (!o.bare) els.push({ c: 'gk', d: `M${R ? cx : cx - q} ${cy}H${cx + q}` }, { c: 'go', d: `M${cx - 3.5} ${cy}a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0z` }, { c: 'gd', d: `M${cx + q} ${cy}h12` }, { t, x: cx + q + 16, y: cy + 5, a: 'start' });
    return { m: 'draw', geo: { W: 300, H: 2 * q + 16, els, alt: o.alt || `Boule. ${R ? 'Rayon' : 'Diamètre'} : ${t}.` } };
  },
  // Solide à base ronde fait de morceaux empilés, de bas en haut. parts : { k: 'cyl', h } | { k: 'cone', h, up } (pointe en haut si up) | { k: 'half', up } (demi-boule) | { k: 'frus', h, t } (cône coupé, rayon t × r en bas)
  // o.r : rayon ; o.cut : { k: 'cone' | 'half', h } creux dans le haut ; o.tip : hauteur de la pointe retirée en bas ; o.cotes : [[bas, haut, texte]] à gauche ; o.rad : [hauteur, texte] ; o.dia : texte du diamètre sous la base
  turned(o) {
    const f = v => Math.round(v * 10) / 10, r = o.r, H = o.parts.reduce((s, p) => s + (p.k === 'half' ? r : p.h), 0) + (o.tip || 0), s = Math.min((o.bw || 104) / (2 * r), (o.bh || 124) / H), q = r * s, e = Math.max(5, q * 0.24), cx = 150, first = o.parts[0], last = o.parts[o.parts.length - 1], flatB = first.k === 'cyl' || (first.k === 'cone' && first.up), flatT = last.k === 'cyl' || last.k === 'frus' || (last.k === 'cone' && !last.up) || (last.k === 'half' && !last.up);
    const top = (flatT ? e : 0) + 8, B = top + H * s, Y = v => f(B - v * s), els = [], oval = (y, w, z) => `M${f(cx - w)} ${y}a${f(w)} ${f(z)} 0 1 1 ${f(2 * w)} 0a${f(w)} ${f(z)} 0 1 1 ${f(-2 * w)} 0z`, back = (y, w) => ({ c: 'gd', d: `M${f(cx - w)} ${y}a${f(w)} ${f(w * e / q)} 0 0 1 ${f(2 * w)} 0` }), front = (y, w) => ({ c: 'gl', d: `M${f(cx - w)} ${y}a${f(w)} ${f(w * e / q)} 0 0 0 ${f(2 * w)} 0` });
    let y = o.tip || 0, L = '', R = '', w = q; const joints = [];   // L : côté gauche en montant ; R : côté droit en descendant
    o.parts.forEach((p, i) => {
      const y0 = y, y1 = y + (p.k === 'half' ? r : p.h); y = y1;
      if (i === 0) L = p.k === 'half' && !p.up || p.k === 'cone' && !p.up ? `M${cx} ${Y(y0)}` : `M${f(cx - (p.k === 'frus' ? q * p.t : q))} ${Y(y0)}`; else joints.push(y0);
      if (p.k === 'half') { const A = `A${f(q)} ${f(q)} 0 0 1 `; if (p.up) { L += A + `${cx} ${Y(y1)}`; R = A + `${f(cx + q)} ${Y(y0)}` + R; } else { L += A + `${f(cx - q)} ${Y(y1)}`; R = A + `${cx} ${Y(y0)}` + R; } }
      else if (p.k === 'cone' && p.up) { L += `L${cx} ${Y(y1)}`; R = `L${f(cx + q)} ${Y(y0)}` + R; }
      else { L += `L${f(cx - q)} ${Y(y1)}`; R = `L${p.k === 'cone' ? cx : f(cx + (p.k === 'frus' ? q * p.t : q))} ${Y(y0)}` + R; }
    });
    if (first.k === 'frus') w = q * first.t; const low = o.tip || 0, flat = flatB || first.k === 'frus';
    els.push({ c: 'gs', d: L + (flatT ? `L${f(cx + q)} ${Y(H)}` : '') + R + (flat ? `A${f(w)} ${f(w * e / q)} 0 0 1 ${f(cx - w)} ${Y(low)}` : '') + 'z' });
    if (flat) els.push(back(Y(low), w)); if (flatT) els.push({ c: 'gs gw', d: oval(Y(H), q, e) }); for (const j of joints) els.push(back(Y(j), q), front(Y(j), q));
    if (o.tip) els.push({ c: 'gh', d: `M${f(cx - w)} ${Y(low)}L${cx} ${Y(0)}L${f(cx + w)} ${Y(low)}` });
    if (o.cut) els.push({ c: 'gh', d: o.cut.k === 'half' ? `M${f(cx - q)} ${Y(H)}A${f(q)} ${f(q)} 0 0 0 ${f(cx + q)} ${Y(H)}` : `M${f(cx - q)} ${Y(H)}L${cx} ${Y(H - o.cut.h)}L${f(cx + q)} ${Y(H)}` });
    if (o.ball) els.push({ c: 'gl', d: `M${f(cx - q)} ${Y(r)}a${f(q)} ${f(q)} 0 1 1 ${f(2 * q)} 0a${f(q)} ${f(q)} 0 1 1 ${f(-2 * q)} 0z` });
    const bar = (x, a, b, t, side) => els.push({ c: 'gk thin', d: `M${x} ${Y(b)}V${Y(a)}M${f(x - 4)} ${Y(b)}h8M${f(x - 4)} ${Y(a)}h8` }, { t, x: f(x + side * 7), y: f((Y(a) + Y(b)) / 2 + 5), a: side < 0 ? 'end' : 'start' });
    for (const [a, b, t, side = -1] of o.cotes || []) bar(f(cx + side * (q + 14)), a, b, t, side);
    if (o.rad) els.push({ c: 'gk', d: `M${cx} ${Y(o.rad[0])}H${f(cx + q)}` }, { c: 'gd', d: `M${f(cx + q)} ${Y(o.rad[0])}h10` }, { t: o.rad[1], x: f(cx + q + 14), y: f(Y(o.rad[0]) + 5), a: 'start' });
    let h = B + (flatB ? e : 0) + 8; if (o.dia) { const z = f(h + 4); els.push({ c: 'gk thin', d: `M${f(cx - q)} ${z}H${f(cx + q)}M${f(cx - q)} ${f(z - 4)}v8M${f(cx + q)} ${f(z - 4)}v8` }, { t: o.dia, x: cx, y: f(z + 19), a: 'middle' }); h += 28; }
    return { m: 'draw', geo: { W: 300, H: Math.ceil(h), els, alt: o.alt } };
  },
  // Les solides composés du chapitre. d : { r, h: hauteur du cylindre, k: hauteur du cône } ; V : volume, divisé par π ; op : + ou − ; two : les deux volumes (divisés par π)
  SOLIDS: {
    silo: { ok: 'cylindre + demi-boule', a: 'cylindre', b: 'demi-boule', op: '+', wrong: ['cylindre + boule', 'cylindre + cône', 'cylindre − demi-boule'], alt: 'Cylindre surmonté d’une demi-boule' },
    fusee: { ok: 'cylindre + cône', a: 'cylindre', b: 'cône', op: '+', wrong: ['cylindre − cône', 'cylindre + demi-boule', 'cylindre + pyramide'], alt: 'Cylindre surmonté d’un cône' },
    glace: { ok: 'cône + demi-boule', a: 'cône', b: 'demi-boule', op: '+', wrong: ['cône + boule', 'cylindre + demi-boule', 'cône − demi-boule'], alt: 'Cône surmonté d’une demi-boule' },
    creux: { ok: 'cylindre − cône', a: 'cylindre', b: 'cône', op: '−', wrong: ['cylindre + cône', 'cylindre − demi-boule', 'cône − cylindre'], alt: 'Cylindre creusé d’un cône' },
    mortier: { ok: 'cylindre − demi-boule', a: 'cylindre', b: 'demi-boule', op: '−', wrong: ['cylindre + demi-boule', 'cylindre − boule', 'cylindre − cône'], alt: 'Cylindre creusé d’une demi-boule' },
    gelule: { ok: 'cylindre + boule', a: 'cylindre', b: 'boule', op: '+', wrong: ['cylindre + demi-boule', 'cylindre − boule', 'cylindre + cône'], alt: 'Gélule : un cylindre et deux demi-boules' },
    toupie: { ok: 'cône + cône', a: 'cône', b: 'cône', op: '+', wrong: ['cône − cône', 'cône + demi-boule', 'cylindre + cône'], alt: 'Deux cônes collés par leur base' }
  },
  _two(kind, { r, h, k, j }) { const cy = r * r * h, co = r * r * k / 3, ha = 2 * r ** 3 / 3; return { silo: [cy, ha], fusee: [cy, co], glace: [co, ha], creux: [cy, co], mortier: [cy, ha], gelule: [cy, 2 * ha], toupie: [r * r * j / 3, co] }[kind].map(x => this._r(x)); },
  solidFig(kind, d, u, o = {}) {
    const { r, h, k, j } = d, t = v => `${this._v(v)} ${u}`, S = this.SOLIDS[kind], C = { k: 'cyl', h }, up = { k: 'half', up: true }, dn = { k: 'half' }, hc = `Hauteur du cylindre : ${t(h)}.`, kc = `Hauteur du cône : ${t(k)}.`;
    const g = { silo: { parts: [C, up], cotes: [[0, h, t(h)]], rad: h, say: hc }, fusee: { parts: [C, { k: 'cone', h: k, up: true }], cotes: [[0, h, t(h)], [h, h + k, t(k)]], rad: h, say: hc + ' ' + kc }, glace: { parts: [{ k: 'cone', h: k }, up], cotes: [[0, k, t(k)]], rad: k, say: kc },
      creux: { parts: [C], cut: { k: 'cone', h: k }, cotes: [[0, h, t(h)], [h - k, h, t(k), 1]], say: hc + ' ' + kc }, mortier: { parts: [C], cut: { k: 'half' }, cotes: [[0, h, t(h)]], say: hc }, gelule: { parts: [dn, C, up], cotes: [[0, h + 2 * r, t(h + 2 * r)]], rad: r + h, say: `Longueur totale : ${t(this._r(h + 2 * r))}.` },
      toupie: { parts: [{ k: 'cone', h: j }, { k: 'cone', h: k, up: true }], cotes: [[0, j, t(j)], [j, j + k, t(k)]], rad: j, say: `Hauteur du cône du bas : ${t(j)}. Hauteur du cône du haut : ${t(k)}.` } }[kind];
    const D = g.rad === undefined || o.dia, bare = o.bare; return this.turned({ r, bw: o.bw, bh: o.bh, parts: g.parts, cut: g.cut, ...(bare ? {} : { cotes: g.cotes, ...(D ? { dia: t(2 * r) } : { rad: [g.rad, t(r)] }) }), alt: `${S.alt}.${bare ? '' : ` ${D ? `Diamètre : ${t(2 * r)}` : `Rayon : ${t(r)}`}. ${g.say}`}` });
  },
  // Dimensions tirées au hasard : volumes entiers (divisés par π), solide ni trop plat ni trop haut
  dims(kind) {
    for (;;) { const half = /silo|glace|mortier|gelule/.test(kind), r = half ? this._p([3, 3, 6, 6, 9]) : this._int(2, 9), h = this._int(3, 24), k = this._int(3, 24), j = this._int(3, 24), T = this._two(kind, { r, h, k, j }), H = { silo: h + r, fusee: h + k, glace: k + r, creux: h, mortier: h, gelule: h + 2 * r, toupie: j + k }[kind];
      if (T.some(x => x % 1) || T[0] === T[1] || H > 4.2 * r || H < 1.4 * r) continue;
      if (kind === 'fusee' && (h < 0.8 * r || k < 0.8 * r || h === k) || kind === 'glace' && k < 1.3 * r || kind === 'silo' && h < 0.8 * r || kind === 'gelule' && h < r || kind === 'creux' && (k > 0.85 * h || k < 0.5 * h || h > 3 * r) || kind === 'mortier' && (h < 1.25 * r || h > 3 * r) || kind === 'toupie' && (j < 0.7 * r || k < 0.7 * r || j === k)) continue;
      if ([h, k, j].includes(r)) continue; return { r, h, k, j }; }
  },
  _solid(list) { const kind = this._p(list), d = this.dims(kind), u = this._p(d.r > 4 ? ['cm', 'dm'] : ['cm', 'dm', 'm']), S = this.SOLIDS[kind], [A, B] = this._two(kind, d); return { kind, d, u, S, A, B, V: S.op === '+' ? A + B : A - B, figure: this.solidFig(kind, d, u) }; },
  _sayTwo(o) { const N = s => s[0].toUpperCase() + s.slice(1), a = this._v(o.A) + 'π', b = this._v(o.B) + 'π'; return o.kind === 'toupie' ? `Les deux cônes : ${a} et ${b}.` : `${N(o.S.a)} : ${a}. ${N(o.S.b)} : ${b}.`; },
  // Carré de côté c dont on coupe quatre coins (triangles rectangles isocèles de côté a). lab : 'a' ou 'ef' ; names : lettres
  octo(c, a, u, lab, names) {
    const f = v => Math.round(v * 10) / 10, Z = 112, s = Z / c, x0 = 100, y0 = 26, P = (x, y) => [f(x0 + x * s), f(y0 + y * s)], L = l => `M${l.map(p => P(...p).join(' ')).join('L')}`, t = v => `${this._v(this._r(v))} ${u}`, b = c - a, els = [{ c: 'gh', d: L([[0, 0], [c, 0], [c, c], [0, c]]) + 'z' }, { c: 'gs', d: L([[a, 0], [b, 0], [c, a], [c, b], [b, c], [a, c], [0, b], [0, a]]) + 'z' }];
    const X = x0 - 16, y1 = f(y0 + Z); els.push({ c: 'gk thin', d: `M${X} ${y0}V${y1}M${X - 4} ${y0}h8M${X - 4} ${y1}h8` }, { t: t(c), x: X - 7, y: f(y0 + Z / 2 + 5), a: 'end' });
    if (names) for (const [n, x] of [['A', 0], ['E', a], ['F', b], ['B', c]]) els.push({ t: n, x: P(x, 0)[0], y: y0 - 7, a: 'middle' });
    if (lab === 'ef') els.push({ t: t(c - 2 * a), x: x0 + Z / 2, y: names ? y0 + 20 : y0 - 8, a: 'middle' });
    if (lab === 'a') { const X2 = x0 + Z + 14, q = f(y0 + a * s); els.push({ c: 'gk thin', d: `M${X2} ${y0}V${q}M${X2 - 4} ${y0}h8M${X2 - 4} ${q}h8` }, { t: t(a), x: X2 + 8, y: f((y0 + q) / 2 + 5), a: 'start' }); }
    return { m: 'draw', geo: { W: 300, H: y1 + 10, els, alt: `Carré dont on a coupé les quatre coins. Côté du carré : ${t(c)}. ${lab === 'ef' ? `Côté de l’octogone, au milieu d’un côté du carré : ${t(c - 2 * a)}` : `Côté coupé à chaque coin : ${t(a)}`}.` } };
  },
  // Verre cylindrique avec de l'eau : diamètre écrit, hauteur d'eau marquée « ? »
  glass(d, h, lv, u) { const k = 96 / h, B = 108, w = d * k, y = Math.round(B - lv * 96), x = Math.round(150 - w / 2 - 16); return { m: 'draw', geo: { W: 300, H: 144, els: [...this.vessel('cyl', 150, B, w, 96, w, lv), { c: 'gk thin', d: `M${x} ${y}V${B}M${x - 4} ${y}h8M${x - 4} ${B}h8` }, { t: '?', x: x - 8, y: Math.round((y + B) / 2 + 5), a: 'end' }, { t: `diamètre ${this._v(d)} ${u}`, x: 150, y: 138, a: 'middle' }], alt: `Verre cylindrique avec de l’eau. Diamètre : ${this._v(d)} ${u}. Hauteur d’eau à trouver.` } }; },

  // ---------- av21 : boule ----------
  _2(x) { return this._v(Math.round(x * 100) / 100); },
  a21() {
    const r = this._p([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1.5, 2.5, 3.5, 4.5]), d = Math.random() < 0.5, u = this._p(['cm', 'dm', 'm']), c = r ** 3, V = 4 / 3 * Math.PI * c, v = x => this._v(x);
    return { ...this._num('Quel est le volume de cette boule ? Arrondis à l’unité.', Math.round(V), [this._pi(4 / 3 * r * r), this._pi(d ? 32 / 3 * c : c), this._pi(4 * c), this._pi(c)], `${d ? `Rayon : ${v(2 * r)} ÷ 2 = ${v(r)}. ` : ''}${v(r)}³ = ${v(c)}. 4/3 × π × ${v(c)} ≈ ${this._2(V)}. L’arrondi est ${v(Math.round(V))}.`, 'Calcule le cube du rayon, puis multiplie par π et par 4/3.', u + '³'), calc: true, figure: this.ball({ ...(d ? { d: 2 * r } : { r }), u }) };
  },
  b21() {
    const [who, D, u] = this._p([['Un melon', [12, 14, 16], 'cm'], ['Une boule de billard', [6], 'cm'], ['Une orange', [7, 8, 9], 'cm'], ['Un ballon de basket', [24], 'cm'], ['Un ballon de football', [22], 'cm'], ['Une boule de bowling', [21, 22], 'cm'], ['Une bille', [14, 16, 20, 25], 'mm'], ['Une pastèque', [26, 28, 30], 'cm'], ['Une perle', [8, 10, 12], 'mm']]), d = this._p(D), r = d / 2, c = this._r(r ** 3), V = 4 / 3 * Math.PI * c, W = [this._pi(4 / 3 * r * r), this._pi(32 / 3 * c), this._pi(c)], v = x => this._v(x);
    const long = `${who} a la forme d’une boule de ${v(d)} ${u} de diamètre.`, last = this._num(`${long} Quel est son volume, arrondi à l’unité ?`, Math.round(V), W, `4/3 × π × ${v(c)} ≈ ${this._2(V)}. L’arrondi est ${v(Math.round(V))}.`, 'Multiplie le cube du rayon par π et par 4/3.', u + '³');
    return { ...last, write: undefined, calc: true, long, subs: [this._stepNum('Quel est le rayon ?', r, [2 * d, d, r / 2], `${v(d)} ÷ 2 = ${v(r)}`, 'Le rayon est la moitié du diamètre.', u), this._stepNum('Combien vaut le cube du rayon ?', c, [r * r, 3 * r, d ** 3], `${v(r)}³ = ${v(r)} × ${v(r)} × ${v(r)} = ${v(c)}`, 'Multiplie trois fois le rayon par lui-même : r × r × r.'), this._stepNum('Quel est le volume, arrondi à l’unité ?', Math.round(V), W, last.explain, last.write.note, u + '³')] };
  },
  c21() {
    const r = this._p([3, 6, 9, 12, 15, 1.5, 4.5, 7.5]), d = Math.random() < 0.5, u = this._p(['cm', 'dm', 'm']), c = this._r(r ** 3), V = this._r(4 * c / 3), t = x => `${this._v(x)}π ${u}³`, w = this._wrongs(V, [4 / 3 * r * r, c, ...(d ? [8 * V] : [3 * V])]);
    return { ...LitKit._q('Quelle est la valeur exacte du volume de cette boule ?', t(V), w.map(t), `${d ? `Le rayon est la moitié du diamètre : ${this._v(r)} ${u}. ` : ''}${this._v(r)}³ = ${this._v(c)}. 4/3 × ${this._v(c)} = ${this._v(V)}, donc le volume est ${t(V)}.`), figure: this.ball({ ...(d ? { d: 2 * r } : { r }), u }) };
  },
  d21() {
    const r = this._int(2, 15), d = Math.random() < 0.6, u = this._p(['cm', 'dm', 'm']), F = (a, n) => `4/3 × π × ${a}${n}`;
    return { ...LitKit._q('Quel calcul donne le volume de cette boule ?', F(r, '³'), d ? [F(2 * r, '³'), F(r, '²'), `π × ${r}³`] : [F(r, '²'), `4 × π × ${r}³`, `π × ${r}³`], `La formule est 4/3 × π × r³. ${d ? `Le diamètre est ${2 * r} ${u}, donc le` : 'Le'} rayon est ${r} ${u}.`), figure: this.ball({ ...(d ? { d: 2 * r } : { r }), u }) };
  },
  e21() {
    const v = x => this._v(x); if (Math.random() < 0.45) { const [who, D, u] = this._p([['Un bol', [12, 13, 14, 15, 16], 'cm'], ['Un moule à gâteau', [16, 18, 20, 22], 'cm'], ['Un saladier', [20, 22, 24, 26], 'cm'], ['Une louche', [8, 9, 10], 'cm']]), d = this._p(D), r = d / 2, V = 2 / 3 * Math.PI * r ** 3;
      return { ...this._num(`${who} a la forme d’une demi-boule de ${d} ${u} de diamètre. Quel est son volume, arrondi à l’unité ?`, Math.round(V), [Math.round(2 * V), Math.round(8 * V), Math.round(V / 2)], `Rayon : ${d} ÷ 2 = ${v(r)}. La demi-boule est la moitié de la boule. 4/3 × π × ${v(this._r(r ** 3))} ÷ 2 ≈ ${this._2(V)}. L’arrondi est ${v(Math.round(V))}.`, 'Calcule le volume de la boule, puis prends la moitié.', u + '³'), calc: true }; }
    for (;;) { const [mat, ob] = this._p([['de plastique', 'boules'], ['de cire', 'bougies rondes'], ['de verre', 'billes'], ['de chocolat', 'boules'], ['de pâte à modeler', 'boules']]), r = this._p([1, 1.5, 2, 2.5, 3, 4]), M = 100 * this._int(2, 30), B = 4 / 3 * Math.PI * r ** 3, x = M / B, n = Math.floor(x); if (n < 4 || n > 90 || x - n < 0.12 || x - n > 0.88) continue;
      const w = this._wrongs(n, [n + 1, Math.floor(M / (Math.PI * 4 / 3 * r * r)), Math.floor(M / r), n * 2].filter(y => y > 0));
      return { ...this._num(`On dispose de ${v(M)} cm³ ${mat}. On fabrique des ${ob} pleines de ${v(r)} cm de rayon. Combien peut-on en fabriquer au maximum ?`, n, w, `Volume d’une boule : 4/3 × π × ${v(this._r(r ** 3))} ≈ ${this._2(B)}. On divise : ${v(M)} ÷ ${this._2(B)} ≈ ${this._2(M / (Math.round(B * 100) / 100))}. On garde le nombre entier : ${n}.`, 'Divise le volume disponible par le volume d’une boule, puis garde le nombre entier.'), calc: true }; }
  },

  // ---------- av22 : solides composés ----------
  a22() {
    const o = this._solid(['silo', 'fusee', 'glace', 'creux', 'mortier']), P = o.S.op === '+', v = x => this._v(x);
    return { ...this._num('Quel est le volume de ce solide ? Arrondis à l’unité.', this._pi(o.V), [this._pi(P ? Math.abs(o.A - o.B) : o.A + o.B), this._pi(o.A + (P ? 1 : -1) * o.B * (o.S.b === 'cône' ? 3 : 2)), this._pi(o.A)].filter(x => x > 0), `${this._sayTwo(o)} ${v(o.A)}π ${o.S.op} ${v(o.B)}π = ${v(o.V)}π, et ${v(o.V)}π ≈ ${this._2(Math.PI * o.V)}. L’arrondi est ${v(this._pi(o.V))}.`, P ? 'Calcule le volume de chaque morceau, puis ajoute.' : 'Calcule le volume du cylindre, puis retire le creux.', o.u + '³'), calc: true, figure: o.figure };
  },
  b22() {
    for (;;) { const [kind, who, u] = this._p([['silo', 'Un silo à grains', 'm'], ['silo', 'Une cuve', 'dm'], ['fusee', 'Une tour', 'm'], ['fusee', 'Un crayon géant', 'dm'], ['glace', 'Une glace', 'cm'], ['glace', 'Une montgolfière', 'm']]), { r, h, k } = this.dims(kind), [A, B] = this._two(kind, { r, h, k }), V = A + B, t = x => `${x} ${u}`, v = x => this._v(x), half = kind !== 'fusee';
      if (who === 'Une glace' && r > 3 || who === 'Un silo à grains' && (r > 6 || h > 20) || kind === 'silo' && who === 'Une cuve' && r > 9 || who === 'Une montgolfière' && r < 6 || who === 'Une tour' && r > 5 || r * 2 > 18) continue;
      const g = kind === 'glace', long = g ? `${who} est formée d’un cône de ${t(2 * r)} de diamètre et de ${t(k)} de haut, surmonté d’une demi-boule de même diamètre.` : `${who} est ${/^Une/.test(who) ? 'formée' : 'formé'} d’un cylindre de ${t(2 * r)} de diamètre et de ${t(h)} de haut, surmonté d’${half ? 'une demi-boule' : `un cône de ${t(k)} de haut`}.`;
      const pi = (q, x, w, e, n) => { const s = this._stepNum(q, x, w, e, n, `π ${u}³`); s.choices = s.choices.map(c => c.replace(' π', 'π')); return s; }, last = this._num(`${long} Quel est son volume, arrondi à l’unité ?`, this._pi(V), [this._pi(Math.abs(A - B)), this._pi(A + B * (half ? 2 : 3)), V], `${v(A)}π + ${v(B)}π = ${v(V)}π, et ${v(V)}π ≈ ${this._2(Math.PI * V)}. L’arrondi est ${v(this._pi(V))}.`, 'Ajoute les deux volumes, puis multiplie par π.', u + '³');
      return { ...last, write: undefined, calc: true, long, subs: [
        g ? pi('Quelle est la valeur exacte du volume du cône ?', A, [3 * A, 4 * A, r * k], `Rayon : ${2 * r} ÷ 2 = ${r}. π × ${r} × ${r} × ${k} ÷ 3 = ${v(A)}π`, 'Cherche le rayon. Le cône est le tiers du cylindre.') : pi('Quelle est la valeur exacte du volume du cylindre ?', A, [4 * A, A / r, A / 3], `Rayon : ${2 * r} ÷ 2 = ${r}. π × ${r} × ${r} × ${h} = ${v(A)}π`, 'Cherche le rayon, puis multiplie l’aire de la base par la hauteur.'),
        half ? pi('Quelle est la valeur exacte du volume de la demi-boule ?', B, [2 * B, 8 * B, r * r], `4/3 × π × ${r ** 3} ÷ 2 = ${v(B)}π`, 'Calcule le volume de la boule, puis prends la moitié.') : pi('Quelle est la valeur exacte du volume du cône ?', B, [3 * B, 4 * B, r * k], `π × ${r} × ${r} × ${k} ÷ 3 = ${v(B)}π`, 'Le cône est le tiers du cylindre de même hauteur.'),
        this._stepNum('Quel est le volume total, arrondi à l’unité ?', this._pi(V), [this._pi(Math.abs(A - B)), this._pi(A + B * (half ? 2 : 3)), V], last.explain, last.write.note, u + '³')] }; }
  },
  c22() {
    const kind = this._p(Object.keys(this.SOLIDS)), S = this.SOLIDS[kind], u = this._p(['cm', 'dm']), why = { silo: 'Un cylindre, plus une demi-boule posée dessus.', fusee: 'Un cylindre, plus un cône posé dessus.', glace: 'Un cône, plus une demi-boule posée dessus.', creux: 'On retire du cylindre le creux en forme de cône.', mortier: 'On retire du cylindre le creux en forme de demi-boule.', gelule: 'Les deux demi-boules forment une boule entière.', toupie: 'Le solide est fait de deux cônes de même base.' }[kind];
    return { ...LitKit._q('Comment calculer le volume de ce solide ?', S.ok, S.wrong, why), figure: this.solidFig(kind, this.dims(kind), u) };
  },
  d22() {
    const o = this._solid(['silo', 'fusee', 'glace', 'creux', 'mortier', 'toupie']), P = o.S.op === '+', t = x => `${this._v(x)}π ${o.u}³`, w = this._wrongs(o.V, [P ? Math.abs(o.A - o.B) : o.A + o.B, o.A + (P ? 1 : -1) * o.B * (o.S.b === 'cône' ? 3 : 2), o.A]);
    return { ...LitKit._q('Quelle est la valeur exacte du volume de ce solide ?', t(o.V), w.map(t), `${this._sayTwo(o)} ${this._v(o.A)}π ${o.S.op} ${this._v(o.B)}π = ${this._v(o.V)}π`), figure: o.figure };
  },
  e22() {
    for (;;) { const [who, R0, H0] = this._p([['Un gobelet', [3.5, 4, 4.5, 5], [15, 18, 20, 24, 25]], ['Un seau', [12, 14, 15, 16], [40, 45, 50, 60, 72]], ['Un pot de fleurs', [8, 10, 12], [30, 35, 36, 40, 45]]]), t = this._p([0.4, 0.5, 0.6, 2 / 3, 0.75]), R = this._p(R0), H = this._p(H0), r = this._r(R * t), h = this._r(H * t); if (r * 10 % 1 > 1e-6 || h % 1) continue;
      const G = R * R * H / 3, S = r * r * h / 3, V = G - S, v = x => this._v(x); return { ...this._num(`${who} est un grand cône dont on a retiré la pointe. Grand cône : rayon ${v(R)} cm, hauteur ${H} cm. Pointe : rayon ${v(r)} cm, hauteur ${h} cm. Quel est son volume, arrondi à l’unité ?`, this._pi(V), [this._pi(G), this._pi(G + S), this._pi(3 * V)], `Grand cône : π × ${v(R)}² × ${H} ÷ 3 ≈ ${this._2(Math.PI * G)}. Pointe : π × ${v(r)}² × ${h} ÷ 3 ≈ ${this._2(Math.PI * S)}. La différence, arrondie, est ${v(this._pi(V))}.`, 'Calcule le volume du grand cône, puis retire la pointe.', 'cm³'), calc: true, figure: this.turned({ r: R, tip: h, parts: [{ k: 'frus', h: H - h, t }], bh: 80, bw: 90, alt: 'Un cône, pointe en bas. La pointe retirée est en pointillés.' }) }; }
  },

  // ---------- av23 : retrouver une dimension ----------
  a23() {
    for (;;) { const [who, D, C, M] = this._p([['un verre', [5, 6, 7], [15, 20, 25, 30], 16], ['un vase', [8, 9, 10, 12], [50, 75, 100, 150], 25], ['une bouteille', [7, 8, 9], [50, 75, 100], 25], ['une casserole', [16, 18, 20, 22], [100, 150, 200, 250, 300], 12]]), d = this._p(D), c = this._p(C), r = d / 2, B = Math.PI * r * r, h = c * 10 / B, x = Math.round(h * 10) / 10, v = y => this._v(y); if (h > M || h < 3 || Math.abs((h * 10) % 1 - 0.5) < 0.06) continue;
      return { ...this._num(`On verse ${c} cL d’eau dans ${who} cylindrique de ${d} cm de diamètre. À quelle hauteur l’eau arrive-t-elle ? Arrondis au dixième.`, x, [Math.round(c / B * 10) / 10, Math.round(h * 10 / 4) / 10, Math.round(c * 10 / d * 10) / 10, Math.round(c * 10 / (2 * Math.PI * r) * 10) / 10], `${c} cL = ${v(c * 10)} cm³. Le rayon est ${v(r)} cm. ${v(c * 10)} ÷ (π × ${v(r)} × ${v(r)}) ≈ ${this._2(h)}. L’arrondi est ${v(x)}.`, 'Convertis le volume en cm³, puis divise par l’aire de la base.', 'cm'), calc: true }; }
  },
  b23() {
    for (;;) { const [who, X, Y, M] = this._p([['un aquarium', [40, 50, 60, 80], [20, 25, 30, 40], 45], ['un bac à fleurs', [50, 60, 80, 100], [20, 25, 30], 30], ['un évier', [40, 45, 50], [30, 36, 40], 18]]), a = this._p(X), b = this._p(Y), h = this._int(8, M), V = a * b * h / 1000; if (a <= b || V % 1) continue;
      const v = x => this._v(x), long = `On verse ${V} L d’eau dans ${who} en forme de pavé droit. Le fond mesure ${a} cm sur ${b} cm.`, last = this._num(`${long} Quelle est la hauteur d’eau ?`, h, [h * 10, V * 1000 / a, h * 2], `${v(V * 1000)} ÷ ${v(a * b)} = ${h}`, 'Divise le volume par l’aire du fond.', 'cm');
      return { ...last, write: undefined, long, subs: [this._stepNum('Quel est le volume d’eau, en cm³ ?', V * 1000, [V * 100, V * 10, V * 10000], `1 L = 1 000 cm³<br>${V} × 1 000 = ${v(V * 1000)}`.replace('<br>', '. '), '1 L = 1 000 cm³', 'cm³'), this._stepNum('Quelle est l’aire du fond ?', a * b, [2 * (a + b), a + b, a * b / 2], `${a} × ${b} = ${v(a * b)}`, 'Le fond est un rectangle.', 'cm²'), this._stepNum('Quelle est la hauteur d’eau ?', h, [h * 10, V * 1000 / a, h * 2], last.explain, last.write.note, 'cm')] }; }
  },
  c23() {
    const r = this._int(3, 9), V = 50 * this._int(4, 30), v = x => this._v(x), cone = Math.random() < 0.3; if (cone) return LitKit._q(`Un cône a un volume de ${v(V)} cm³ et un rayon de ${r} cm. Quel calcul donne sa hauteur ?`, `3 × ${v(V)} ÷ (π × ${r}²)`, [`${v(V)} ÷ (π × ${r}²)`, `${v(V)} ÷ 3 ÷ ${r}`, `3 × ${v(V)} ÷ ${r}`], 'Le cylindre de même base et de même hauteur a un volume 3 fois plus grand. Je le divise par l’aire de la base.');
    return LitKit._q(`Un cylindre a un volume de ${v(V)} cm³ et un rayon de ${r} cm. Quel calcul donne sa hauteur ?`, `${v(V)} ÷ (π × ${r}²)`, [`${v(V)} ÷ ${r}`, `${v(V)} × π × ${r}²`, `${v(V)} ÷ (2 × π × ${r})`], 'La hauteur est le volume divisé par l’aire de la base. La base est un disque.');
  },
  d23() {
    const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x), k = this._int(0, 2), r = this._int(2, 9);
    if (k === 0) { const h = this._int(3, 20); return h === r ? this.d23() : this._num(`Le volume d’un cylindre est ${v(r * r * h)}π ${u}³. Son rayon est ${r} ${u}. Quelle est sa hauteur ?`, h, [r * h, 3 * h, r * h / 2], `Aire de la base : ${r * r}π. Hauteur : ${v(r * r * h)} ÷ ${r * r} = ${h}.`, 'Divise le volume par l’aire de la base.', u); }
    if (k === 1) { const h = 3 * this._int(1, 7), V = r * r * h / 3; return h === r ? this.d23() : this._num(`Le volume d’un cône est ${v(V)}π ${u}³. Son rayon est ${r} ${u}. Quelle est sa hauteur ?`, h, [h / 3, r * h, h * 3], `Le cylindre de même base et de même hauteur a un volume de 3 × ${v(V)}π = ${v(3 * V)}π. Hauteur : ${v(3 * V)} ÷ ${r * r} = ${h}.`, 'Multiplie d’abord le volume par 3.', u); }
    const a = this._int(3, 12), b = this._int(3, 12), c = this._int(2, 12); if (new Set([a, b, c]).size < 3) return this.d23(); return this._num(`Un pavé droit a un volume de ${v(a * b * c)} ${u}³. Sa base mesure ${a} ${u} sur ${b} ${u}. Quelle est sa hauteur ?`, c, [b * c, a * c, c + a], `Aire de la base : ${a} × ${b} = ${a * b}. Hauteur : ${v(a * b * c)} ÷ ${a * b} = ${c}.`, 'Divise le volume par l’aire de la base.', u);
  },
  e23() {
    const u = this._p(['cm', 'dm', 'm']), v = x => this._v(x); if (Math.random() < 0.7) { const r = this._int(2, 12), h = this._int(2, 15); return h === r || h === r * r ? this.e23() : this._num(`Le volume d’un cylindre est ${v(r * r * h)}π ${u}³. Sa hauteur est ${h} ${u}. Quel est son rayon ?`, r, [r * r, r * r / 2, 2 * r, r + 1], `${v(r * r * h)} ÷ ${h} = ${r * r}, donc r² = ${r * r}. Et √${r * r} = ${r}.`, 'Divise par la hauteur : tu obtiens le carré du rayon.', u); }
    const a = this._int(2, 12); return this._num(`Le volume d’un cube est ${v(a ** 3)} ${u}³. Quelle est son arête ?`, a, [a % 3 ? 3 * a : a ** 3 / 3, a * a, a + 1, 2 * a], `Je cherche le nombre dont le cube est ${v(a ** 3)} : ${a} × ${a} × ${a} = ${v(a ** 3)}.`, `Cherche le nombre dont le cube est ${v(a ** 3)}.`, u);
  },

  // ---------- av24 : brevet, la piscine octogonale ----------
  _oc() { for (;;) { const c = this._int(4, 14), a = this._int(2, 8) / 2; if (a < 0.17 * c || a > 0.34 * c) continue; return { c, a }; } },
  a24() {
    const { c, a } = this._oc(), v = x => this._v(this._r(x)), T = a * a / 2, S = c * c - 4 * T, u = this._p(['m', 'dm']);
    return { ...this._num('On coupe quatre coins identiques d’un carré. Quelle est l’aire de l’octogone ?', S, [c * c - 8 * T, c * c - T, c * c], `Carré : ${c} × ${c} = ${c * c}. Un coin : ${v(a)} × ${v(a)} ÷ 2 = ${v(T)}. Octogone : ${c * c} − 4 × ${v(T)} = ${v(S)}.`, 'Retire de l’aire du carré celle des quatre triangles.', u + '²'), figure: this.octo(c, a, u, 'a') };
  },
  b24() {
    for (;;) { const S = this._int(10, 60), H = this._p([1.2, 1.4, 1.5, 1.6, 1.8, 2]), [say, k, w] = this._p([['aux trois quarts', 0.75, 0.25], ['à la moitié', 0.5, 0.25], ['aux quatre cinquièmes', 0.8, 0.2]]), D = this._p([10, 12, 15, 16, 20, 24, 25, 30, 40]), e = this._r(H * k), V = this._r(S * e), T = V * 1000 / D; if (V % 1 || T % 1 || e * 100 % 1 > 1e-6 || T > 6000 || T < 300) continue;
      const v = x => this._v(x), long = `Une piscine octogonale a un fond de ${S} m² et une hauteur de ${v(H)} m. On la remplit ${say} de sa hauteur. Le robinet débite ${D} L/min.`, last = this._num(`${long} Combien de minutes dure le remplissage ?`, T, [T / 10, T * 10, T * 2], `${V} m³ = ${v(V * 1000)} L. ${v(V * 1000)} ÷ ${D} = ${v(T)}`, 'Convertis le volume en litres, puis divise par le débit.', 'min');
      return { ...last, write: undefined, long, subs: [this._stepNum('Quelle est la hauteur d’eau ?', e, [H * w === e ? H * 0.75 : H * w, H, this._r(H - 0.1)], `${v(H)} × ${v(k)} = ${v(e)}`, `Multiplie la hauteur par ${v(k)}.`, 'm'), this._stepNum('Quel est le volume d’eau ?', V, [S * H, V * 2, this._r(S + e)], `${S} × ${v(e)} = ${v(V)}`, 'Multiplie l’aire du fond par la hauteur d’eau.', 'm³'), this._stepNum('Combien de minutes dure le remplissage ?', T, [T / 10, T * 10, T * 2], last.explain, last.write.note, 'min')] }; }
  },
  c24() {
    for (;;) { const h = this._int(2, 40), m = 5 * this._int(1, 11), n = 60 * h + m, t = (a, b) => `${a} h ${b} min`, N2 = s => { const [a, b] = s.match(/\d+/g); return 60 * a + +b; }, d = Math.round(m / 60 * 100), w = [t(h, d), t(Math.floor(n / 100), n % 100), t(h, 60 - m), t(h + 1, m)].filter((x, i, l) => l.findIndex(y => N2(y) === N2(x)) === i && N2(x) !== n && !/ 0 min/.test(x)).slice(0, 3); if (w.length < 3 || d > 95 || d === m || n < 130) continue; const v = x => this._v(x);
      return LitKit._q(`Le remplissage dure ${v(n)} min. Écris cette durée en heures et minutes.`, t(h, m), w, `${h} × 60 = ${v(60 * h)} et ${v(n)} − ${v(60 * h)} = ${m}. La durée est ${t(h, m)}.`); }
  },
  d24() {
    const v = x => this._v(x), D = this._p([8, 10, 12, 15, 20, 25, 30, 40, 50]); if (Math.random() < 0.5) for (;;) { const V = this._int(2, 48) / 2, T = V * 1000 / D; if (T % 1 || T > 3000) return this.d24(); return this._num(`Un robinet débite ${D} L/min. En combien de minutes remplit-il une cuve de ${v(V)} m³ ?`, T, [T / 10, T * 10, T / 2], `${v(V)} m³ = ${v(V * 1000)} L. ${v(V * 1000)} ÷ ${D} = ${v(T)}`, 'Convertis en litres, puis divise par le débit.', 'min'); }
    const h = this._int(2, 12), V = this._r(D * 60 * h / 1000); return this._num(`Un robinet débite ${D} L/min. Quel volume d’eau coule en ${h} h ?`, V, [V * 10, this._r(D * h / 1000), this._r(V / 10)], `${h} × 60 = ${h * 60}, donc ${h * 60} min. ${D} × ${h * 60} = ${v(V * 1000)}, donc ${v(V * 1000)} L, soit ${v(V)} m³.`, 'Convertis les heures en minutes, puis les litres en m³.', 'm³');
  },
  e24() {
    for (;;) { const c = this._int(4, 14), a = this._r(this._int(6, 45) / 10); if (a < 0.17 * c || a > 0.34 * c) continue; const v = x => this._v(this._r(x)), f = this._r(c - 2 * a), u = this._p(['m', 'dm']); return { ...this._num('On coupe quatre coins identiques d’un carré. Chaque coin est un triangle rectangle isocèle. Combien mesure un côté de son angle droit ?', a, [c - f, a / 2, (c + f) / 2], `Sur un côté du carré : ${c} − ${v(f)} = ${v(c - f)} pour deux coins. ${v(c - f)} ÷ 2 = ${v(a)}`, 'Retire le côté de l’octogone, puis partage le reste en deux.', u), figure: this.octo(c, a, u, 'ef') }; }
  },

  // ---------- av25 : brevet, les bonbons en gélule ----------
  _ge() { for (;;) { const r = this._p([2, 2.5, 3, 3.5, 4, 5, 6]), h = this._int(5, 20); if (h < 1.2 * r || h > 4 * r || h === 2 * r || h === r) continue; return { r, h, L: h + 2 * r, C: r * r * h, B: 4 / 3 * r ** 3 }; } },
  a25() {
    const { r, h, L, C, B } = this._ge(), v = x => this._v(x), V = C + B;
    return { ...this._num('Quel est le volume de cette gélule ? Arrondis à l’unité.', this._pi(V), [this._pi(r * r * L + B), this._pi(C), this._pi(C + 2 * B)], `Cylindre : ${v(L)} − 2 × ${v(r)} = ${h} de haut, donc π × ${v(r)}² × ${h} ≈ ${this._2(Math.PI * C)}. Boule : 4/3 × π × ${v(r)}³ ≈ ${this._2(Math.PI * B)}. Le total arrondi est ${v(this._pi(V))}.`, 'Retire deux rayons à la longueur, puis ajoute le cylindre et la boule.', 'mm³'), calc: true, figure: this.solidFig('gelule', { r, h }, 'mm') };
  },
  b25() {
    const { r, h, L, C, B } = this._ge(), v = x => this._v(x), V = C + B, who = this._p(['Un bonbon', 'Un médicament', 'Une perle', 'Une friandise']), long = `${who} a la forme d’une gélule : un cylindre et deux demi-boules de ${v(r)} mm de rayon. Sa longueur totale est ${v(L)} mm.`, W = [this._pi(r * r * L + B), this._pi(C), this._pi(C + 2 * B)];
    const last = this._num(`${long} Quel est son volume, arrondi à l’unité ?`, this._pi(V), W, `Cylindre : π × ${v(r)}² × ${h} ≈ ${this._2(Math.PI * C)}. J’ajoute la boule, environ ${this._2(Math.PI * B)}. Le total arrondi est ${v(this._pi(V))}.`, 'Ajoute le volume du cylindre et celui de la boule.', 'mm³');
    return { ...last, write: undefined, calc: true, long, subs: [this._stepNum('Quelle est la hauteur du cylindre ?', h, [L - r, L, h / 2], `${v(L)} − 2 × ${v(r)} = ${h}`, 'Retire un rayon à chaque bout.', 'mm'), this._stepNum('Les deux demi-boules forment une boule. Quel est son volume, arrondi à l’unité ?', this._pi(B), [this._pi(B / 2), this._pi(4 / 3 * r * r), this._pi(2 * B)], `4/3 × π × ${v(r)}³ ≈ ${this._2(Math.PI * B)}. L’arrondi est ${v(this._pi(B))}.`, 'Utilise la formule du volume d’une boule.', 'mm³'), this._stepNum('Quel est le volume total, arrondi à l’unité ?', this._pi(V), W, last.explain, last.write.note, 'mm³')] };
  },
  c25() {
    const v = x => this._v(x), [a, b, k, L] = this._p([['L', 'mm³', 1e6, [2, 3, 4, 5, 8, 12, 25, 40, 0.5, 0.2]], ['cm³', 'mm³', 1000, [2, 4, 7, 15, 30, 65, 2.5, 0.8]], ['mm³', 'cm³', 0.001, [2000, 5000, 12000, 45000, 800, 1500]], ['dm³', 'mm³', 1e6, [2, 3, 6, 9, 0.5]], ['L', 'cm³', 1000, [3, 6, 9, 24, 0.4, 1.5]]]), x = this._p(L), y = this._r(x * k);
    return this._num(`Écris ${v(x)} ${a} en ${b}.`, y, k < 1 ? [x / 10, x / 100, x * 1000] : k === 1e6 ? [x * 1000, x * 100, x * 1e4] : [x * 10, x * 100, x * 1e4], { 'Lmm³': '1 L = 1 dm³ et 1 dm³ = 1 000 000 mm³.', 'dm³mm³': '1 dm = 100 mm, et 100 × 100 × 100 = 1 000 000.', 'cm³mm³': '1 cm = 10 mm, et 10 × 10 × 10 = 1 000.', 'mm³cm³': '1 cm³ = 1 000 mm³, donc je divise par 1 000.', 'Lcm³': '1 L = 1 dm³ et 1 dm³ = 1 000 cm³.' }[a + b], a === 'mm³' ? '1 cm³ = 1 000 mm³' : b === 'cm³' || a === 'cm³' ? 'Le nombre est multiplié par 1 000.' : 'Le nombre est multiplié par 1 000 000.', b);
  },
  d25() {
    const v = x => this._v(x), V = this._int(2, 60), b = this._p([200, 250, 400, 500, 800, 1000]), who = this._p(['bonbons', 'gélules', 'perles en sucre']), n = V * 1e6 / b;
    return this._num(`Une usine utilise ${V} L de mélange. ${{ bonbons: 'Un bonbon', gélules: 'Une gélule', 'perles en sucre': 'Une perle en sucre' }[who]} a un volume de ${v(b)} mm³. Combien de ${who} peut-elle fabriquer ?`, n, [n % 1000 ? n * 100 : n / 1000, n / 10, n * 10], `1 L = 1 000 000 mm³, donc ${V} L = ${v(V * 1e6)} mm³. ${v(V * 1e6)} ÷ ${v(b)} = ${v(n)}`, 'Convertis les litres en mm³, puis divise.');
  },
  e25() {
    const { r, h, L } = this._ge(), v = x => this._v(x), u = this._p(['mm', 'cm']), dia = Math.random() < 0.5;
    return { ...this._num('Quelle est la hauteur du cylindre dans cette gélule ?', h, [L - r, L - 4 * r, L], dia ? `Les deux demi-boules prennent un diamètre en tout : ${v(L)} − ${v(2 * r)} = ${h}.` : `Chaque demi-boule prend un rayon : ${v(L)} − 2 × ${v(r)} = ${h}.`, 'Retire un rayon à chaque bout.', u), figure: this.solidFig('gelule', { r, h }, u, { dia }) };
  }
});
for (const kind of [21, 22, 23, 24, 25].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'aire', make() { return AireKit.question(kind); } });
