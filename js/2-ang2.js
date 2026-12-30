/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 6e, an6 à an10 (somme des angles, triangles isocèle et équilatéral, médiatrice, cercle circonscrit, rectangle-losange-carré). Aucun DOM. Complète AngKit (2-ang.js). Notes : docs/contenu/angles_triangles_quadrilateres_lot2.md ===== */
Object.assign(AngKit, {
  // Réponse en centimètres : trois mauvaises longueurs différentes, prises dans l'ordre, puis complétées
  _cmW(v, list) { const w = []; for (const x of [...list, v + 1, v + 2, v - 1, v + 3, v + 4]) if (w.length < 3 && Number.isInteger(x) && x > 0 && x !== v && !w.includes(x)) w.push(x); return w; },
  _cm(prompt, val, wrongs, explain, note) { const q = LitKit._q(prompt, `${val} cm`, this._cmW(val, wrongs).map(x => `${x} cm`), explain); q.write = { mode: 'num', target: String(val), show: `${val} cm`, pos: true, note, unit: 'cm' }; return q; },
  _stepCm(t, val, wrongs, e, note) { const q = this._cm('', val, wrongs, e, note); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },
  // Triangle défini par ses angles p (sommet n[0]) et q (sommet n[1])
  angTri(n, p, q, o) { const s = d => Math.sin(d * Math.PI / 180), r = 180 - p - q; return this.tri(n, [s(p) / s(r), s(q) / s(r), 1], { bw: 205, bh: 128, inside: n, ...o }); },
  _turn() { return { rot: this._p([0, 0, 12, -15, 180, 90]), flip: Math.random() < 0.5 }; },

  // ---------- an6 : la somme des angles ----------
  _three(lo = 28) { for (;;) { const p = this._int(lo, 105), q = this._int(lo, 105), r = 180 - p - q; if (r >= lo && p !== q && r !== p && r !== q && p !== 90 && q !== 90 && r !== 90) return [p, q, r]; } },
  a6() {
    let n, p, q, r; const f = this._fit(() => { n = this._names(3); [p, q, r] = this._three(); return this.angTri(n, p, q, { ...this._turn(), arcs: { [n[0]]: `${p}°`, [n[1]]: `${q}°`, [n[2]]: { t: '?', c: 'gab' } }, info: { two: [p, q] }, alt: `Triangle ${n.join('')}. L’angle de sommet ${n[0]} mesure ${p} degrés, l’angle de sommet ${n[1]} mesure ${q} degrés. On cherche l’angle de sommet ${n[2]}.` }); });
    return { ...this._deg('Combien mesure l’angle « ? » ?', r, [180 - p, 180 - q, p + q], `180 − ${p} − ${q} = ${r}`, 'La somme des trois angles est 180°.'),
      figure: f };
  },
  b6() {
    const [A, B, C] = this._names(3), right = Math.random() < 0.25; let [p, q, r] = this._three(22); if (right) { p = this._int(22, 68); if (p === 45) p = 41; q = 90 - p; r = 90; }
    const L = `Dans le triangle ${A}${B}${C}, l’angle ${B}${A}${C} mesure ${p}° et l’angle ${A}${B}${C} mesure ${q}°.`, K = ['Aigu', 'Droit', 'Obtus', 'Plat'], k = this._kind(r), R = k[0].toUpperCase() + k.slice(1), s = p + q;
    const S = [this._stepDeg('Combien mesurent ces deux angles ensemble ?', s, [Math.abs(p - q), 180 - p, s + 10], `${p} + ${q} = ${s}`, 'Ajoute les deux mesures.'),
      this._stepDeg(`Combien mesure l’angle ${A}${C}${B} ?`, r, [180 - p, 180 - q, 360 - s], `180 − ${s} = ${r}`, 'La somme des trois angles est 180°.'),
      this._step(`Comment est l’angle ${A}${C}${B} ?`, R, K.filter(x => x !== R), { aigu: `${r} est plus petit que 90.`, droit: 'Il mesure 90° : le triangle est rectangle.', obtus: `${r} est compris entre 90 et 180.` }[k])];
    return { ...this._deg(`${L} Combien mesure l’angle ${A}${C}${B} ?`, r, [180 - p, 180 - q, s], `180 − ${p} − ${q} = ${r}`, ''), write: undefined, long: L, subs: S };
  },
  c6() {
    const T = sum => { for (;;) { const p = 5 * this._int(5, 20), q = 5 * this._int(5, 20), r = sum - p - q; if (r >= 25 && r <= 125 && r !== q && p !== q) return this._mix([p, q, r]); } }, s = l => l.map(x => `${x}°`).join(' ; '), ok = T(180);
    return LitKit._q('Quelles mesures peuvent être celles des trois angles d’un triangle ?', s(ok), [170, 190, this._p([200, 160, 270])].map(x => s(T(x))), `${ok.join(' + ')} = 180`);
  },
  // Deux droites perpendiculaires et une troisième : triangle rectangle
  RIGHT: [[v => `Un triangle rectangle a un angle de ${v}°. Combien mesure le troisième angle ?`, 20, 70], [v => `Une échelle est posée contre un mur vertical. Elle forme un angle de ${v}° avec le sol horizontal. Combien mesure son angle avec le mur ?`, 62, 78], [v => `Un câble est tendu du haut d’un poteau vertical jusqu’au sol horizontal. Il forme un angle de ${v}° avec le poteau. Combien mesure son angle avec le sol ?`, 25, 60], [v => `Une équerre a un angle droit et un angle de ${v}°. Combien mesure son troisième angle ?`, 28, 62]],
  d6() { const [f, a, b] = this._p(this.RIGHT); let v = this._int(a, b); if (v === 45) v = 46; const w = 90 - v; return this._deg(f(v), w, [180 - v, v, w + 10], `Le triangle a un angle droit : 180 − 90 − ${v} = ${w}.`, 'Le triangle a un angle de 90°.'); },
  SHAPE6: ['Il a un angle droit', 'Il a un angle obtus', 'Ses trois angles sont aigus', 'On ne peut pas savoir'],
  e6() {
    const k = this._int(0, 2), r = k === 0 ? 90 : k === 1 ? this._int(95, 130) : this._int(42, 85), s = 180 - r, lo = Math.max(18, s - 86), p = this._int(lo, Math.min(86, s - 18)), q = s - p;
    return LitKit._q(`Un triangle a un angle de ${p}° et un angle de ${q}°. Quelle phrase est vraie ?`, this.SHAPE6[k], this.SHAPE6.filter((_, i) => i !== k), `Le troisième angle : 180 − ${p} − ${q} = ${r}.`);
  },

  // ---------- an7 : triangle isocèle, triangle équilatéral ----------
  _iso() { let b = this._int(27, 78); if (b === 60) b = 62; return [b, 180 - 2 * b]; },
  a7() {
    for (let tour = 0; ; tour++) { const [A, B, C] = this._names(3), [b, m] = this._iso(), top = Math.random() < 0.55, S = `Le triangle ${A}${B}${C} est isocèle en ${A}.`, T = B + A + C, D = A + B + C;
    const f = this._fit(() => this.angTri([B, C, A], b, b, { ...this._turn(), k: { [A + B]: 1, [A + C]: 1 }, arcs: top ? { [A]: `${m}°`, [B]: { t: '?', c: 'gab' } } : { [B]: `${b}°`, [A]: { t: '?', c: 'gab' } }, info: { apex: A }, alt: `Triangle ${A}${B}${C}. Les côtés [${A}${B}] et [${A}${C}] portent la même marque. ${top ? `L’angle ${T} mesure ${m} degrés. On cherche l’angle ${D}.` : `L’angle ${D} mesure ${b} degrés. On cherche l’angle ${T}.`}` }));
    if (f.geo.tight && tour < 40) continue;   // triangle trop fin : autres mesures
    return top ? { ...this._deg(`${S} L’angle ${T} mesure ${m}°. Combien mesure l’angle ${D} ?`, b, [m, 180 - m, m / 2, 180 - 2 * m], `180 − ${m} = ${180 - m}, puis ${180 - m} ÷ 2 = ${b}`, `Les deux angles à la base [${B}${C}] sont égaux.`), figure: f }
      : { ...this._deg(`${S} L’angle ${D} mesure ${b}°. Combien mesure l’angle ${T} ?`, m, [b, 180 - b, 2 * b], `L’angle ${A}${C}${B} mesure aussi ${b}° : 180 − ${b} − ${b} = ${m}.`, `L’angle ${A}${C}${B} mesure aussi ${b}°.`), figure: f }; }
  },
  b7() {
    const [A, B, C] = this._names(3), [b, m] = this._iso(), T = B + A + C, D = A + B + C, E = A + C + B, L = `Le triangle ${A}${B}${C} est isocèle en ${A}. L’angle ${T} mesure ${m}°.`, two = 180 - m;
    const S = [this._step('Quels angles sont égaux ?', `${D} et ${E}`, [`${T} et ${D}`, `${T} et ${E}`, 'Aucun'], `Ce sont les angles à la base [${B}${C}].`),
      this._stepDeg('Combien mesurent ces deux angles ensemble ?', two, [m, 180, two / 2, 360 - m], `180 − ${m} = ${two}`, `Enlève l’angle ${T} à 180.`),
      this._stepDeg(`Combien mesure l’angle ${D} ?`, b, [two, m, b + 10], `${two} ÷ 2 = ${b}`, 'Partage en deux angles égaux.')];
    return { ...this._deg(`${L} Combien mesure l’angle ${D} ?`, b, [m, two, m / 2], `180 − ${m} = ${two}, puis ${two} ÷ 2 = ${b}`, ''), write: undefined, long: L, subs: S };
  },
  SORT7: ['Isocèle, pas équilatéral', 'Équilatéral', 'Rectangle, pas isocèle', 'Ni isocèle, ni rectangle'],
  c7() {
    const k = this._p([0, 0, 0, 1, 2, 2, 3, 3]), A = this.SORT7; let p, q;
    if (k === 0) { const [b, m] = this._iso(), z = b === 45 ? [50, 80] : [b, m]; [p, q] = Math.random() < 0.7 ? this._mix(z) : [z[0], z[0]]; } else if (k === 1) p = q = 60; else if (k === 2) { p = this._int(20, 70); if (p === 45) p = 40; q = Math.random() < 0.6 ? 90 - p : 90; } else [p, q] = this._three(20);
    const r = 180 - p - q, e = `Le troisième angle : 180 − ${p} − ${q} = ${r}. `;
    return LitKit._q(p === q ? `Un triangle a deux angles de ${p}°. Quelle est sa nature ?` : `Un triangle a un angle de ${p}° et un angle de ${q}°. Quelle est sa nature ?`, A[k], A.filter((_, i) => i !== k), e + ['Deux angles seulement sont égaux.', 'Les trois angles sont égaux.', 'Il y a un angle droit, et trois mesures différentes.', 'Trois mesures différentes, et aucun angle droit.'][k]);
  },
  // [énoncé, plus petite et plus grande mesure écrite, donnée : angle en haut (1) ou angle à la base (0)]
  ISO7: [[v => `Un escabeau ouvert forme un triangle isocèle avec le sol. L’angle en haut mesure ${v}°. Combien mesure chaque angle avec le sol ?`, 24, 56, 1], [v => `La façade d’un chalet est un triangle isocèle. L’angle en haut mesure ${v}°. Combien mesure chaque angle du bas ?`, 64, 110, 1], [v => `Un fanion est un triangle isocèle. Ses deux angles égaux mesurent ${v}°. Combien mesure l’angle de la pointe ?`, 66, 80, 0], [v => `Un cintre forme un triangle isocèle. Ses deux angles égaux mesurent ${v}°. Combien mesure l’angle en haut ?`, 22, 38, 0]],
  d7() {
    if (Math.random() < 0.3) { const [A, B, C, D] = this._names(4); let x = this._int(12, 48); if (x === 30) x = 25; return this._deg(`Le triangle ${A}${B}${C} est équilatéral. Le point ${D} est sur le côté [${B}${C}]. L’angle ${B}${A}${D} mesure ${x}°. Combien mesure l’angle ${D}${A}${C} ?`, 60 - x, [x, 90 - x, 180 - x], `L’angle ${B}${A}${C} mesure 60° : 60 − ${x} = ${60 - x}.`, 'Chaque angle d’un triangle équilatéral mesure 60°.'); }
    const [f, lo, hi, top] = this._p(this.ISO7); let v = this._int(lo, hi); if (top) v = 2 * Math.round(v / 2); const b = (180 - v) / 2, m = 180 - 2 * v;
    return top ? this._deg(f(v), b, [180 - v, v, v / 2, b + 10], `180 − ${v} = ${180 - v}, puis ${180 - v} ÷ 2 = ${b}`, 'Les deux autres angles sont égaux.') : this._deg(f(v), m, [180 - v, v, m + 10], `180 − ${v} − ${v} = ${m}`, 'Enlève les deux angles égaux à 180.');
  },
  e7() {
    const [A, B, C] = this._names(3), k = this._int(0, 2), X = [A, B, C][k], [Y, Z] = [A, B, C].filter(x => x !== X), t = A + B + C, sd = (x, y) => `[${x}${y}]`, no = 'On ne peut pas savoir', sg = (x, y) => [x, y].sort((u, v) => t.indexOf(u) - t.indexOf(v)).join('');
    if (Math.random() < 0.5) return LitKit._q(`Dans le triangle ${t}, ${sg(X, Y)} = ${sg(X, Z)}. Quels angles sont égaux ?`, `${X}${Y}${Z} et ${X}${Z}${Y}`, [`${Y}${X}${Z} et ${X}${Y}${Z}`, `${Y}${X}${Z} et ${X}${Z}${Y}`, no], `Le triangle est isocèle en ${X} : les angles à la base [${sg(Y, Z)}] sont égaux.`);
    const v = this._int(31, 77); return LitKit._q(`Dans le triangle ${t}, les angles ${X}${Y}${Z} et ${X}${Z}${Y} mesurent ${v === 60 ? 61 : v}°. Quels côtés ont la même longueur ?`, `${sd(X, Y)} et ${sd(X, Z)}`, [`${sd(X, Y)} et ${sd(Y, Z)}`, `${sd(X, Z)} et ${sd(Y, Z)}`, no], `Deux angles sont égaux : le triangle est isocèle en ${X}.`);
  },

  // ---------- an8 : la médiatrice d'un segment ----------
  /* Segment [AB] horizontal et droite (d). x = abscisse du point de rencontre (0 : le milieu), deg = angle avec [AB], ends = longueur de (d) vers le haut et vers le bas (AB mesure 2),
     mid / sq = codage du milieu et de l'angle droit, t = [longueurs écrites], m = { nom, y } : point de (d) joint à A et à B, I = nom du point de rencontre */
  med(A, B, o) {
    const x = o.x || 0, d = o.deg || 90, [up, dn] = o.ends || [1.1, 0.45], F = [x, 0], I = o.I || '*', P = { [A]: [-1, 0], [B]: [1, 0], [I]: F, '(d)': this._at(F, d, up) }, hk = o.mid ? 2 : 0, t = o.t || [], segs = [[I, A, { t: t[0], k: hk }], [I, B, { t: t[1], k: hk }], [this._at(F, d + 180, dn), '(d)', { c: 'gl' }]];
    if (o.m) { P[o.m.n] = this._at(F, d, o.m.y); segs.push([o.m.n, A, { c: 'gh', t: o.m.t && o.m.t[0], k: o.m.k }], [o.m.n, B, { c: 'gh', t: o.m.t && o.m.t[1], k: o.m.k }]); }
    return this.fig({ pts: P, segs, names: [A, B, '(d)', ...(o.I ? [I] : []), ...(o.m ? [o.m.n] : [])], dots: [A, B, ...(o.m ? [o.m.n] : [])], right: o.sq ? [{ v: I, from: 0 }] : [], arcs: o.arc ? [{ v: I, from: 0, to: d, t: `${d}°`, r: 20 }] : [], bw: 210, bh: 128, rot: o.rot, flip: o.flip, alt: o.alt, info: o.info });
  },
  // AB = 2h, MA = m : M sur la médiatrice, à l'échelle
  _med() { for (;;) { const h = this._int(2, 7), m = this._int(h + 1, h + 6); if (m !== 2 * h && m * m - h * h <= 6 * h * h && m * m - h * h >= 0.5 * h * h) return { h, m }; } },
  _onMed(A, B, M, h, m, extra) { return this._fit(() => this.med(A, B, { I: 'I', mid: true, sq: true, ends: [Math.sqrt(m * m - h * h) / h + 0.35, 0.4], m: { n: M, y: Math.sqrt(m * m - h * h) / h, t: [`${m} cm`] }, rot: this._p([0, 0, 90, -20, 25]), alt: `Segment [${A}${B}] et sa médiatrice (d), qui le coupe en I. Le point ${M} est sur (d). ${M}${A} = ${m} centimètres.`, ...extra })); },
  a8() {
    const [A, B, M] = this._names(3), { h, m } = this._med(), mid = Math.random() < 0.4, S = `La droite (d) est la médiatrice de [${A}${B}]${mid ? ` et le coupe en I` : ''}. ${A}${B} = ${2 * h} cm et ${M}${A} = ${m} cm.`, f = this._onMed(A, B, M, h, m);
    return mid ? { ...this._cm(`${S} Combien mesure I${B} ?`, h, [2 * h, m, m - h], `I est le milieu de [${A}${B}] : ${2 * h} ÷ 2 = ${h}.`, 'La médiatrice passe par le milieu.'), figure: f }
      : { ...this._cm(`${S} Combien mesure ${M}${B} ?`, m, [2 * h, h, 2 * m], `${M} est sur la médiatrice : il est à égale distance de ${A} et de ${B}.`, `${M} est à égale distance de ${A} et de ${B}.`), figure: f };
  },
  b8() {
    const [A, B, M] = this._names(3), { h, m } = this._med(), L = `La droite (d) est la médiatrice de [${A}${B}] et le coupe en I. ${A}${B} = ${2 * h} cm et ${M}${A} = ${m} cm.`, p = 2 * h + 2 * m;
    const S = [this._stepCm(`Combien mesure I${A} ?`, h, [2 * h, m, 4 * h], `I est le milieu de [${A}${B}] : ${2 * h} ÷ 2 = ${h}.`, 'La médiatrice passe par le milieu.'),
      this._stepCm(`Combien mesure ${M}${B} ?`, m, [2 * h, h, 2 * m], `${M} est sur la médiatrice : il est à égale distance de ${A} et de ${B}.`, `${M} est à égale distance de ${A} et de ${B}.`),
      this._stepCm(`Quel est le périmètre du triangle ${M}${A}${B} ?`, p, [2 * h + m, h + m, h + 2 * m], `${2 * h} + ${m} + ${m} = ${p}`, 'Ajoute les trois côtés.')];
    return { ...this._cm(`${L} Quel est le périmètre du triangle ${M}${A}${B} ?`, p, [2 * h + m, h + m, h + 2 * m], S[2].e, ''), write: undefined, long: L, subs: S, figure: this._onMed(A, B, M, h, m) };
  },
  ISMED: ['Oui', 'Non, pas au milieu', 'Non, pas d’angle droit', 'On ne peut pas savoir'],
  c8() {
    const [A, B] = this._names(2), k = this._p([0, 0, 1, 1, 2, 2, 3, 3]), base = { rot: this._p([0, 0, 90, -20, 25, 160]), flip: Math.random() < 0.5 }; let o, e, a;
    if (k === 0) { o = { mid: true, sq: true }; e = 'Elle est perpendiculaire au segment et passe par son milieu.'; a = 'Les deux moitiés du segment portent la même marque. L’angle droit est codé.'; }
    else if (k === 1) { const x = this._int(3, 7), y = x + this._p([1, 2, 3]), c = (y - x) / (x + y); o = { x: -c, sq: true, t: [`${x} cm`, `${y} cm`] }; e = `${x} cm et ${y} cm : elle ne coupe pas le segment en son milieu.`; a = `L’angle droit est codé. La droite coupe le segment à ${x} centimètres de ${A} et à ${y} centimètres de ${B}.`; }
    else if (k === 2) { const d = this._p([64, 68, 72, 75, 105, 110, 115]); o = { mid: true, deg: d, arc: true }; e = `L’angle mesure ${d}°, et non 90°.`; a = `Les deux moitiés du segment portent la même marque. L’angle avec le segment mesure ${d} degrés.`; }
    else { const mid = Math.random() < 0.5; o = { mid, sq: !mid }; e = mid ? 'Rien n’indique que l’angle est droit.' : 'Rien n’indique que les deux morceaux ont la même longueur.'; a = mid ? 'Les deux moitiés du segment portent la même marque. Aucun angle n’est codé.' : 'L’angle droit est codé. Aucune longueur n’est codée.'; }
    return { ...LitKit._q(`La droite (d) est-elle la médiatrice de [${A}${B}] ?`, this.ISMED[k], this.ISMED.filter((_, i) => i !== k), e), figure: this._fit(() => this.med(A, B, { ...base, rot: base.rot + this._p([0, 5, -5, 9]), ...o, info: { mid: !!o.mid, sq: !!o.sq, t: o.t, deg: o.deg }, alt: `Segment [${A}${B}] et droite (d). ${a}` })) };
  },
  d8() {
    const [A, B, P] = this._names(3), x = this._int(3, 12), eq = Math.random() < 0.5, y = eq ? x : x + this._p([-1, 1, 2]), on = `Sur la médiatrice de [${A}${B}]`, off = `Pas sur la médiatrice de [${A}${B}]`, mid = `Au milieu de [${A}${B}]`, near = z => `Plus près de ${z} que de ${z === A ? B : A}`;
    return eq ? LitKit._q(`${P}${A} = ${x} cm, ${P}${B} = ${x} cm et ${A}${B} = ${this._int(2, 2 * x - 1)} cm. Où est le point ${P} ?`, on, [off, mid, near(this._p([A, B]))], `${P} est à égale distance de ${A} et de ${B}.`)
      : LitKit._q(`${P}${A} = ${x} cm et ${P}${B} = ${y} cm. Où est le point ${P} ?`, off, [on, mid, near(x < y ? B : A)], `${P} n’est pas à égale distance de ${A} et de ${B}.`);
  },
  // Quadrillage : quel point est sur la médiatrice ?
  e8() {
    const [A, B, ...N] = this._names(6), L = N.slice(0, 4), h = this._p([2, 3]), c = 4, y0 = this._p([0, 1, 2, 4, 5]), free = [0, 1, 2, 3, 4, 5].filter(y => y !== y0), ys = this._mix(free).slice(0, 4), side = this._p([1, -1]), xs = [c, c + side, c - side * h, c + side * this._p([2, 3])];
    const pts = this._mix([0, 1, 2, 3]).map((i, j) => [L[j], [xs[i], ys[i]], i === 0]), r = pts.find(q => q[2])[0], P = { [A]: [c - h, y0], [B]: [c + h, y0], ...Object.fromEntries(pts.map(q => [q[0], q[1]])) }, back = [...Array.from({ length: 9 }, (_, i) => [[i, 0], [i, 5]]), ...Array.from({ length: 6 }, (_, i) => [[0, i], [8, i]])];
    return { ...LitKit._q(`Quel point est sur la médiatrice de [${A}${B}] ?`, r, L.filter(x => x !== r), `Elle coupe [${A}${B}] en son milieu, à angle droit : elle passe par ${r}.`),
      figure: this._fit(() => this.fig({ pts: P, segs: [[A, B]], dots: Object.keys(P), back, bw: 250, bh: 156, rot: 0, info: { P: Object.fromEntries(Object.entries(P)), seg: [A, B] }, alt: `Quadrillage. Segment horizontal [${A}${B}], long de ${2 * h} carreaux. ${pts.map(([k, [x, y]]) => `${k} : ${x === c ? 'sur la ligne verticale du milieu' : `${Math.abs(x - c)} carreau${Math.abs(x - c) > 1 ? 'x' : ''} à ${x > c ? 'droite' : 'gauche'} du milieu`}`).join('. ')}.` })) };
  },

  // ---------- an9 : le cercle circonscrit ----------
  // Cercle de centre O et de rayon 1, sommets aux directions données (en degrés)
  circ(n, dirs, o = {}) { const P = { O: [0, 0], ...Object.fromEntries(n.map((k, i) => [k, this._at([0, 0], dirs[i], 1)])) }; return this.fig({ pts: P, segs: [[n[0], n[1], { c: 'gs gn' }], [n[1], n[2], { c: 'gs gn' }], [n[2], n[0], { c: 'gs gn' }], ...(o.radii || []).map(([k, t]) => ['O', k, { c: 'gh', t }])], curves: o.noCircle ? [] : [{ v: 'O', from: 0, to: 360, len: 1, c: 'gk' }], dots: ['O'], bw: 150, bh: 140, ...o }); },
  // Aucun rayon ne se confond avec un côté
  _tri9(half) { const a = this._int(0, 11) * 30, b = 2 * half, ok = Array.from({ length: 32 }, (_, i) => 50 + 5 * i).filter(c => b + c <= 310 && Math.abs(c - 180) > 24 && Math.abs(b + c - 180) > 24); return [a, a + b, a + b + this._p(ok)]; },
  a9() {
    const n = this._names(3), [A, B, C] = n, r = this._int(3, 12), s = this._int(r + 1, Math.floor(1.9 * r)), dia = Math.random() < 0.3, S = `O est le centre du cercle circonscrit au triangle ${n.join('')}. O${A} = ${r} cm et ${A}${B} = ${s} cm.`, half = Math.asin(s / 2 / r) * 180 / Math.PI;
    const f = this._fit(() => this.circ(n, this._tri9(half), { radii: [[A, `${r} cm`]], info: { r }, alt: `Triangle ${n.join('')} et son cercle circonscrit, de centre O. O${A} = ${r} centimètres.` }));
    return dia ? { ...this._cm(`${S} Quel est le diamètre de ce cercle ?`, 2 * r, [r, s, r + s], `O${A} est un rayon : 2 × ${r} = ${2 * r}.`, 'O est le centre, et le cercle passe par les trois sommets.'), figure: f }
      : { ...this._cm(`${S} Combien mesure O${C} ?`, r, [s, 2 * r, s - r], `O est à égale distance des trois sommets : O${C} = O${A}.`, 'Le cercle passe par les trois sommets.'), figure: f };
  },
  SPOT9: [['Une commune veut installer une antenne', 'villages', 'km'], ['On veut creuser un puits', 'maisons', 'm'], ['On veut placer un lampadaire', 'bancs', 'm'], ['Un jardinier veut poser un arroseur', 'arbres', 'm'], ['On veut bâtir un refuge', 'sommets de montagne', 'km'], ['Des amis veulent planter une tente', 'plages', 'km']],
  b9() {
    const [A, B, C] = this._names(6).filter(x => x !== 'K').slice(0, 3), [who, what, u] = this._p(this.SPOT9), r = this._int(2, 9) * (u === 'm' ? 5 : 2), L = `${who} à la même distance de trois ${what} : ${A}, ${B} et ${C}. Ces trois points ne sont pas alignés.`;
    const S = [this._step(`Quels points sont à égale distance de ${A} et de ${B} ?`, `La médiatrice de [${A}${B}]`, [`Le milieu de [${A}${B}] seulement`, `La droite (${A}${B})`, `La bissectrice de l’angle ${A}${B}${C}`], `Tous les points de la médiatrice de [${A}${B}] conviennent.`),
      this._step(`Les médiatrices de [${A}${B}] et de [${B}${C}] se coupent en O. O${A} = ${r} ${u}. Combien mesure O${C} ?`, `${r} ${u}`, [`${2 * r} ${u}`, `${r / 2} ${u}`.replace('.', ','), 'On ne peut pas savoir'], `O${A} = O${B} et O${B} = O${C}.`),
      this._step(`Quel cercle passe par ${A}, ${B} et ${C} ?`, `Centre O, rayon ${r} ${u}`, [`Centre O, rayon ${2 * r} ${u}`, `Centre ${B}, rayon ${r} ${u}`, `Centre ${A}, rayon ${2 * r} ${u}`], `O est à ${r} ${u} des trois points.`)];
    return { ...LitKit._q(`${L} Où est la bonne place ?`, 'Où deux médiatrices se coupent', ['Où deux bissectrices se coupent', `Au milieu de [${A}${B}]`, `Sur le côté [${B}${C}]`], 'C’est le centre du cercle qui passe par les trois points.'), long: L, subs: S };
  },
  // Deux droites codées dans un triangle : m = médiatrice d'un côté, b = bissectrice d'un angle
  LINES9: ['Oui, deux médiatrices', 'Non, deux bissectrices', 'Oui, deux bissectrices', 'Non, une seule médiatrice'],
  two9(n, T, L, o = {}) {
    const V = T, P = Object.fromEntries(n.map((k, i) => [k, V[i]])), cut = [], right = [], arcs = [], lines = L.map(([t, i], j) => { const a = V[i], b = V[(i + 1) % 3], c = V[(i + 2) % 3]; if (t === 'm') { const M = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; cut[i] = [M, j + 1]; right.push({ v: M, from: d }); return [M, d + 90]; }
      const g = p => Math.atan2(p[1] - a[1], p[0] - a[0]) * 180 / Math.PI, x = g(b); let w = (g(c) - x + 360) % 360; arcs.push({ v: a, from: x, to: x + w / 2, r: j ? 40 : 27, k: j + 1, c: j ? 'gab' : 'gaa' }, { v: a, from: x + w / 2, to: x + w, r: j ? 40 : 27, k: j + 1, c: j ? 'gab' : 'gaa' }); return [a, x + w / 2]; });
    const u = lines.map(l => this._at([0, 0], l[1], 1)), [p, q] = lines.map(l => l[0]), D = u[0][0] * u[1][1] - u[0][1] * u[1][0], s = ((q[0] - p[0]) * u[1][1] - (q[1] - p[1]) * u[1][0]) / D, O = [p[0] + s * u[0][0], p[1] + s * u[0][1]]; P.O = O;
    const segs = [0, 1, 2].flatMap(i => { const a = n[i], b = n[(i + 1) % 3]; return cut[i] ? [[a, cut[i][0], { c: 'gs gn', k: cut[i][1] }], [cut[i][0], b, { c: 'gs gn', k: cut[i][1] }]] : [[a, b, { c: 'gs gn' }]]; });
    lines.forEach(([a, d], j) => { const len = Math.hypot(O[0] - a[0], O[1] - a[1]); segs.push([L[j][0] === 'm' ? this._at(a, d, -0.9) : a, this._at(a, d, len + 1.6), { c: 'gh' }]); });
    return this.fig({ pts: P, segs, right, arcs, bw: 230, bh: 160, ...o, at: { O } });
  },
  TRI9: [[[0, 0], [10, 0], [3.2, 7.6]], [[0, 0], [10, 0], [3.8, 8.4]], [[0, 0], [9, 0], [5.6, 7.4]]],
  c9() {
    const n = this._names(3), k = this._p([0, 0, 1, 1, 3]), i = this._int(0, 2), j = (i + this._int(1, 2)) % 3, L = k === 0 ? [['m', i], ['m', j]] : k === 1 ? [['b', i], ['b', j]] : [['m', i], ['b', i]], side = x => `[${n[x]}${n[(x + 1) % 3]}]`;
    return { ...LitKit._q(`O est-il le centre du cercle circonscrit au triangle ${n.join('')} ?`, this.LINES9[k], this.LINES9.filter((_, z) => z !== k), ['Les deux droites passent par le milieu d’un côté, à angle droit.', 'Chaque droite partage un angle en deux angles égaux.', '', 'Une droite est une médiatrice, l’autre est une bissectrice.'][k]),
      figure: this._fit(() => this.two9(n, this._p(this.TRI9), L, { rot: this._p([0, 0, 180, 10, -12]), flip: Math.random() < 0.5, info: { L }, alt: `Triangle ${n.join('')}. Deux droites se coupent en O. ${L.map(([t, x]) => (t === 'm' ? `Une droite coupe ${side(x)} en deux moitiés égales, à angle droit` : `Une droite passe par ${n[x]} et partage l’angle en deux angles égaux`)).join('. ')}.` })) };
  },
  d9() {
    const [A, B, C] = this._names(6).filter(x => x !== 'K'), r = this._int(3, 12), all = Math.random() < 0.45, t = `${A}${B}${C}`, md = (x, y) => `Sur la médiatrice de [${x}${y}] seulement`, ctr = 'Au centre du cercle circonscrit', E = [[A, B, C], [B, C, A], [A, C, B]];
    if (all) return LitKit._q(`Triangle ${t} : O${A} = ${r} cm, O${B} = ${r} cm et O${C} = ${r} cm. Où est le point O ?`, ctr, E.map(([x, y]) => md(x, y)), 'O est à égale distance des trois sommets.');
    const i = this._int(0, 2), [x, y, z] = E[i], s = r + this._p([-1, 1, 2]), v = { [x]: r, [y]: r, [z]: s };
    return LitKit._q(`Triangle ${t} : O${A} = ${v[A]} cm, O${B} = ${v[B]} cm et O${C} = ${v[C]} cm. Où est le point O ?`, md(x, y), [ctr, ...E.filter((_, j) => j !== i).map(([p, q]) => md(p, q))], `O${x} = O${y}, mais O${z} est différent.`);
  },
  TRUE9: ['Deux médiatrices suffisent pour trouver le centre.', 'Le centre est à égale distance des trois sommets.', 'Les trois médiatrices se coupent en un même point.', 'Ce cercle passe par les trois sommets.'],
  FALSE9: ['Une seule médiatrice suffit pour trouver le centre.', 'Ce cercle passe par le milieu des trois côtés.', 'Le centre est toujours le milieu d’un côté.', 'Chaque triangle a trois cercles circonscrits.', 'Il faut toujours tracer les trois médiatrices.', 'Le centre est toujours sur les trois bissectrices.'],
  e9() { const i = this._int(0, 3), t = this._names(3).join(''); return LitKit._q(`On parle du cercle circonscrit au triangle ${t}. Quelle phrase est vraie ?`, this.TRUE9[i], this._mix(this.FALSE9).slice(0, 3), ['Le centre est leur point de rencontre.', 'Les trois distances sont des rayons.', 'Ce point est le centre du cercle circonscrit.', 'C’est sa définition.'][i]); },

  // ---------- an10 : rectangle, losange, carré ----------
  // Quadrilatère codé : ks = traits de codage des quatre côtés (0 : rien), sq = sommets où l'angle droit est codé
  quad(n, V, ks, sq, o = {}) { const g = i => { const a = V[i], b = V[(i + 1) % 4]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }; return this.fig({ pts: Object.fromEntries(n.map((k, i) => [k, V[i]])), segs: n.map((k, i) => [k, n[(i + 1) % 4], { c: 'gs gn', k: ks[i], t: (o.t || [])[i] }]), right: sq.map(i => ({ v: n[i], from: g(i) })), bw: 190, bh: 112, info: { ks, sq }, ...o }); },
  _rhomb(a, c = 10) { const p = this._at([0, 0], a, c); return [[0, 0], [c, 0], [c + p[0], p[1]], p]; },
  NAME10: ['Rectangle', 'Losange', 'Carré', 'Aucun des trois'],
  // k = 0 rectangle, 1 losange, 2 carré, 3 codage insuffisant ; la figure ressemble parfois à autre chose
  _quad(k) {
    const n = this._names(4), sqr = this._rhomb(90), box = w => [[0, 0], [w, 0], [w, 10], [0, 10]], ALL = [0, 1, 2, 3]; let V, ks = [0, 0, 0, 0], sq = [];
    if (k === 0) { V = box(this._p([10, 14, 17, 20])); sq = ALL; if (V[1][0] > 10 && Math.random() < 0.4) ks = [1, 2, 1, 2]; } else if (k === 1) { V = this._rhomb(this._p([90, 60, 70, 115, 125])); ks = [1, 1, 1, 1]; } else if (k === 2) { V = sqr; ks = [1, 1, 1, 1]; sq = ALL; }
    else [V, ks, sq] = this._p([[box(16), [1, 2, 1, 2], []], [[[0, 0], [16, 0], [20, 9], [4, 9]], [1, 2, 1, 2], []], [[[0, 0], [16, 0], [16, 9.2], [0, 8]], ks, [0, 1]], [[[0, 5], [6, 0], [17, 5], [6, 10]], [1, 2, 2, 1], []], [[[0, 0], [15, 0], [15, 9], [0, 9]], [0, 0, 0, 0], [0, 2]]]);
    const S = { '1111': 'Les quatre côtés portent la même marque.', '1212': 'Les côtés opposés portent la même marque.', '1221': 'Deux paires de côtés voisins portent la même marque.', '0000': 'Aucun côté n’est codé.' }[ks.join('')], A = sq.length ? `${sq.length === 4 ? 'Quatre' : 'Deux'} angles droits sont codés.` : 'Aucun angle droit n’est codé.';
    return { n, ks, sq, S, A, f: this._fit(() => this.quad(n, V, ks, sq, { rot: this._p(V === sqr ? [0, 45, 20] : [0, 0, 90, 20, -15, 45]), alt: `Quadrilatère ${n.join('')}. ${S} ${A}` })) };
  },
  WHY10: ['Quatre angles droits : c’est un rectangle.', 'Quatre côtés égaux : c’est un losange. Aucun angle droit n’est codé.', 'Quatre angles droits et quatre côtés égaux : c’est un carré.', 'Il faudrait quatre angles droits codés, ou quatre côtés codés égaux.'],
  a10() { const k = this._p([0, 0, 1, 1, 2, 3, 3]), x = this._quad(k); return { ...LitKit._q('D’après le codage, quel est le nom le plus précis de cette figure ?', this.NAME10[k], this.NAME10.filter((_, i) => i !== k), this.WHY10[k]), figure: x.f }; },
  SIDES10: ['Les quatre', 'Les côtés opposés seulement', 'Des côtés voisins seulement', 'Aucun'],
  b10() {
    const k = this._p([0, 0, 1, 1, 2, 3, 3]), x = this._quad(k), i = { '1111': 0, '1212': 1, '1221': 2, '0000': 3 }[x.ks.join('')], C = ['Aucun', 'Un', 'Deux', 'Quatre'], c = { 0: 0, 2: 2, 4: 3 }[x.sq.length], L = `On étudie le quadrilatère ${x.n.join('')}.`;
    const last = this._step('Quel est son nom le plus précis ?', this.NAME10[k], this.NAME10.filter((_, z) => z !== k), this.WHY10[k]);
    return { prompt: `${L} D’après le codage, quel est son nom le plus précis ?`, choices: last.choices, answerIndex: last.right, explain: last.e, long: L, figure: x.f, subs: [
      this._step('Quels côtés sont codés égaux ?', this.SIDES10[i], this.SIDES10.filter((_, z) => z !== i), x.S), this._step('Combien d’angles droits sont codés ?', C[c], C.filter((_, z) => z !== c), x.A), last] };
  },
  THING10: ['Un carreau', 'Une vitre', 'Un miroir', 'Un panneau', 'Un cadre', 'Une affiche', 'Un coussin'],
  c10() {
    const k = this._int(0, 3), a = this._int(12, 45), b = a + this._int(3, 20), W = `${this._p(this.THING10)} à quatre côtés a `, T = [`quatre angles droits. Deux de ses côtés mesurent ${a} cm et ${b} cm.`, `quatre côtés de ${a} cm. On ne connaît pas ses angles.`, `quatre angles droits et quatre côtés de ${a} cm.`, `deux côtés de ${a} cm et deux côtés de ${b} cm. On ne connaît pas ses angles.`][k];
    return LitKit._q(`${W}${T} Quel est son nom le plus précis ?`, this.NAME10[k], this.NAME10.filter((_, i) => i !== k), ['Quatre angles droits, mais des côtés différents.', 'Quatre côtés égaux. Rien ne dit que ses angles sont droits.', 'Quatre angles droits et quatre côtés égaux.', 'Rien ne dit que ses angles sont droits, et ses côtés ne sont pas tous égaux.'][k]);
  },
  d10() {
    const n = this._names(4), [A, B, C, D] = n, N = n.join(''), k = this._int(0, 2), a = this._int(4, 15); let b = this._int(3, 13); if (b === a) b++;
    if (k === 0) { const z = Math.random() < 0.5, v = z ? a : b; return this._cm(`${N} est un rectangle. ${A}${B} = ${a} cm et ${B}${C} = ${b} cm. Combien mesure ${z ? C + D : A + D} ?`, v, [z ? b : a, a + b, 2 * v], `Les côtés [${z ? C + D : A + D}] et [${z ? A + B : B + C}] sont opposés : ils ont la même longueur.`, 'Dans un rectangle, les côtés opposés ont la même longueur.'); }
    const nm = this._p(['losange', 'carré']); if (k === 1) return this._cm(`${N} est un ${nm}. ${A}${B} = ${a} cm. Combien mesure ${this._p([B + C, C + D, A + D])} ?`, a, [2 * a, 4 * a, a + 2], `Les quatre côtés d’un ${nm} ont la même longueur.`, 'Les quatre côtés ont la même longueur.');
    return this._cm(`Le périmètre d’un ${nm} est ${4 * a} cm. Combien mesure un côté ?`, a, [2 * a, 4 * a, a + 4], `Ses quatre côtés ont la même longueur : ${4 * a} ÷ 4 = ${a}.`, 'Les quatre côtés ont la même longueur.');
  },
  TRUE10: ['Tous les carrés sont des losanges.', 'Tous les carrés sont des rectangles.', 'Un losange a quatre côtés de même longueur.', 'Un rectangle a quatre angles droits.', 'Les côtés opposés d’un rectangle sont parallèles.'],
  FALSE10: ['Tous les losanges sont des carrés.', 'Tous les rectangles sont des carrés.', 'Un losange a toujours quatre angles droits.', 'Un rectangle a toujours quatre côtés égaux.', 'Tous les rectangles sont des losanges.', 'Un losange a seulement deux côtés égaux.', 'Un carré n’est pas un rectangle.'],
  e10() { const i = this._int(0, 4); return LitKit._q('Quelle phrase est vraie ?', this.TRUE10[i], this._mix(this.FALSE10).slice(0, 3), ['Un carré a quatre côtés égaux.', 'Un carré a quatre angles droits.', 'C’est la définition du losange.', 'C’est la définition du rectangle.', 'Ils ont aussi la même longueur.'][i]); }
});
for (const kind of [6, 7, 8, 9, 10].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'ang', make() { return AngKit.question(kind); } });
