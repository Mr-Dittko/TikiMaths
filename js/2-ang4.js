/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 5e, an16 à an20 (hauteur, médiane, médiatrice ; parallélogramme ; rectangle, losange, carré par leurs diagonales). Aucun DOM. Complète AngKit. Notes : docs/contenu/angles_triangles_quadrilateres_lot4.md ===== */
Object.assign(AngKit, {
  // ---------- figures ----------
  /* Triangle n, de sommets T (sens direct), et une droite (d) liée au sommet i et au côté opposé : 'h' hauteur, 'm' médiane, 't' médiatrice, 'b' bissectrice */
  line16(n, T, kind, i, o = {}) {
    const [a, b, c] = [T[i], T[(i + 1) % 3], T[(i + 2) % 3]], B = n[(i + 1) % 3], C = n[(i + 2) % 3], dg = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, base = dg(b, c), L = Math.hypot(c[0] - b[0], c[1] - b[1]), M = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], S = { c: 'gs gn' }, A = n[i], x = ((a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1])) / L, F = this._at(b, base, x);
    const g = dg(a, b), w = (dg(a, c) - g + 360) % 360, foot = { h: F, m: M, t: M, b: this._at(a, g + w / 2, 1) }[kind], dir = kind === 't' ? base - 90 : dg(a, foot), h = Math.abs((a[0] - b[0]) * (c[1] - b[1]) - (a[1] - b[1]) * (c[0] - b[0])) / L, P = kind === 't' ? this._at(M, dir, -h * 0.95) : this._at(a, dir, -1.4), Q = kind === 't' ? this._at(M, dir, 2.4) : this._at(a, dir, (kind === 'b' ? h : Math.hypot(foot[0] - a[0], foot[1] - a[1])) + 2.4), cut = kind === 'm' || kind === 't';
    return this.fig({ pts: { ...Object.fromEntries(n.map((k, j) => [k, T[j]])), '(d)': Q }, segs: [[A, B, S], [A, C, S], ...(cut ? [[B, M, { ...S, k: 1 }], [M, C, { ...S, k: 1 }]] : [[B, C, S]]), [P, '(d)', { c: 'gk' }]], right: kind === 'h' ? [{ v: F, from: base }] : kind === 't' ? [{ v: M, from: base }] : [], arcs: kind === 'b' ? [{ v: A, from: g, to: g + w / 2, r: 30, k: 1 }, { v: A, from: g + w / 2, to: g + w, r: 30, k: 1 }] : [], bw: 220, bh: 134, ...o, info: { kind, T, i } });
  },
  /* Quadrilatère n avec ses diagonales, coupées en O. kd = traits de codage sur [n0 O], [n1 O], [O n2], [O n3] ; td = longueurs écrites ; perp : angle droit codé en O */
  dq(n, V, o = {}) {
    const [a, b, c, d] = V, D = (c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0]), s = ((b[0] - a[0]) * (d[1] - b[1]) - (b[1] - a[1]) * (d[0] - b[0])) / D, O = [a[0] + s * (c[0] - a[0]), a[1] + s * (c[1] - a[1])], kd = o.kd || [], td = o.td || [], G = i => ({ c: 'gs gn', k: (o.ks || [])[i], t: (o.t || [])[i] });
    return this.fig({ pts: { ...Object.fromEntries(n.map((k, i) => [k, V[i]])), O }, segs: [...n.map((k, i) => [k, n[(i + 1) % 4], G(i)]), ...n.map((k, i) => [k, 'O', { c: 'gk', k: kd[i], t: td[i] }])], right: o.perp ? [{ v: 'O', from: Math.atan2(b[1] - O[1], b[0] - O[0]) * 180 / Math.PI }] : [], bw: 205, bh: 128, ...o, info: { V, kd, perp: !!o.perp, ks: o.ks || [], ...(o.info || {}) } });
  },
  _par(a = this._int(13, 18), c = this._p([-5, -4, 4, 5, 6]), h = this._int(8, 10)) { return [[0, 0], [a, 0], [a + c, h], [c, h]]; },
  _box: (w, h) => [[0, 0], [w, 0], [w, h], [0, h]],
  _los: (p, q) => [[-p, 0], [0, -q], [p, 0], [0, q]],   // losange par ses demi-diagonales
  _rot() { return { rot: this._p([0, 0, 12, -14, 90, 180]), flip: Math.random() < 0.5 }; },
  _pick(right, all, e) { return LitKit._q('', right, this._mix(all.filter(x => x !== right)).slice(0, 3), e); },
  _ask(p, right, all, e) { return { ...this._pick(right, all, e), prompt: p }; },

  // ---------- an16 : hauteur, médiane, médiatrice ----------
  LINE16: { h: 'Une hauteur', m: 'Une médiane', t: 'Une médiatrice', b: 'Une bissectrice' },
  WHY16: { h: 'Elle passe par un sommet et elle est perpendiculaire au côté opposé.', m: 'Elle passe par un sommet et par le milieu du côté opposé.', t: 'Elle est perpendiculaire à un côté et passe par son milieu.', b: 'Elle partage un angle en deux angles égaux.' },
  CODE16: { h: 'Un angle droit', m: 'Deux longueurs égales', t: 'Un angle droit et deux longueurs égales', b: 'Deux angles égaux' },
  TRI16: [[[0, 0], [10, 0], [3, 7.4]], [[0, 0], [10, 0], [7.2, 7]], [[0, 0], [11, 0], [3.4, 6.8]], [[0, 0], [10, 0], [2.6, 8.4]], [[0, 0], [10.5, 0], [7.4, 7.8]]],
  _draw16() {
    let k, n, i; const f = this._fit(() => { k = this._p(['h', 'h', 'm', 'm', 't', 't', 'b']); n = this._names(3); i = 2; const T = this._p(this.TRI16), B = n[0], C = n[1], A = n[2]; return this.line16(n, T, k, i, { ...this._rot(), alt: `Triangle ${n.join('')} et une droite (d). ${{ h: `(d) passe par ${A}. Un angle droit est codé entre (d) et le côté [${B}${C}].`, m: `(d) passe par ${A} et coupe [${B}${C}] en deux longueurs codées égales.`, t: `(d) ne passe pas par ${A}. Elle coupe [${B}${C}] en deux longueurs codées égales, avec un angle droit codé.`, b: `(d) passe par ${A} et partage l’angle en deux angles codés égaux.` }[k]}` }); });
    return { k, f, n };
  },
  a16() { const { k, f } = this._draw16(), N = Object.values(this.LINE16); return { ...this._ask('Que représente la droite (d) pour ce triangle ?', this.LINE16[k], N, this.WHY16[k]), figure: f }; },
  b16() {
    const { k, f, n } = this._draw16(), N = Object.values(this.LINE16), c = Object.values(this.CODE16), W = { t: 'Aucun' }[k] || n[2], L = `Triangle ${n.join('')} et droite (d).`, st = (t, r, all, e) => { const q = this._pick(r, all, e); return { t, choices: q.choices, right: q.answerIndex, e }; };
    const S = [st('Par quel sommet passe (d) ?', W, [...n, 'Aucun'], W === 'Aucun' ? 'Elle ne touche aucun sommet.' : `Elle passe par ${W}.`), st('Que montre le codage ?', this.CODE16[k], c, 'Les petits traits et le petit carré donnent l’information.'), st('Que représente (d) ?', this.LINE16[k], N, this.WHY16[k])];
    return { ...this._ask(`${L} Que représente (d) pour ce triangle ?`, this.LINE16[k], N, this.WHY16[k]), long: L, subs: S, figure: f };
  },
  // Triangle rectangle : le centre du cercle circonscrit est au milieu de l'hypoténuse
  c16() {
    let n; const r = this._int(3, 19), k = this._int(0, 2); const f = this._fit(() => { n = this._names(3); const a = this._p([42, 55, 64, 118, 130]); return this.circ(n, [0, 180, a], { radii: [[n[2]]], right: [{ v: n[2], from: 180 + a / 2 }], rot: this._p([0, 0, 20, -25, 180]), bh: 128, info: { a }, alt: `Triangle ${n.join('')} rectangle en ${n[2]}, et son cercle circonscrit de centre O. Le point O est sur [${n[0]}${n[1]}].` }); }), [A, B, C] = n, S = `Le triangle ${n.join('')} est rectangle en ${C}. O est le centre de son cercle circonscrit.`;
    return { ...(k === 0 ? this._cm(`${S} ${A}${B} = ${2 * r} cm. Combien mesure O${C} ?`, r, [2 * r, 4 * r, r + 2], `O est le milieu de [${A}${B}] : ${2 * r} ÷ 2 = ${r}.`, `O est le milieu de l’hypoténuse [${A}${B}].`) : k === 1 ? this._cm(`${S} O${C} = ${r} cm. Combien mesure ${A}${B} ?`, 2 * r, [r, 3 * r, r + 2], `O est le milieu de [${A}${B}] : 2 × ${r} = ${2 * r}.`, `O est le milieu de l’hypoténuse [${A}${B}].`)
      : { ...this._ask(`${S} Où est le point O ?`, `Au milieu de [${A}${B}]`, [`Au milieu de [${A}${B}]`, `Au milieu de [${A}${C}]`, `Au milieu de [${B}${C}]`, `Au point ${C}`], `C’est le milieu de l’hypoténuse, [${A}${B}].`) }), figure: k === 2 ? undefined : f };
  },
  d16() {
    const n = this._names(3), [A, B, C] = this._mix(n), k = this._p(['h', 'm', 't', 'b']), N = Object.values(this.LINE16), T = { h: [`La droite (d) passe par ${A}. Elle est perpendiculaire à (${B}${C}).`, `La droite (d) contient le sommet ${A} et coupe (${B}${C}) à angle droit.`], m: [`M est le milieu de [${B}${C}]. La droite (d) passe par ${A} et par M.`, `La droite (d) contient le sommet ${A} et coupe [${B}${C}] en son milieu.`], t: [`M est le milieu de [${B}${C}]. La droite (d) passe par M. Elle est perpendiculaire à (${B}${C}).`, `Tous les points de (d) sont à égale distance de ${B} et de ${C}.`], b: [`La droite (d) partage l’angle ${B}${A}${C} en deux angles égaux.`, `La droite (d) passe par ${A}. Elle forme le même angle avec [${A}${B}) et avec [${A}${C}).`] };
    if (n.includes('M')) return this.d16();
    return this._ask(`Les trois côtés du triangle ${n.join('')} ont des longueurs différentes. ${this._p(T[k])} Que représente (d) pour ce triangle ?`, this.LINE16[k], N, this.WHY16[k]);
  },
  TRUE16: ['Les trois hauteurs d’un triangle se coupent en un même point.', 'Les trois médianes d’un triangle se coupent en un même point.', 'Une médiane passe toujours par un sommet.', 'Une hauteur passe toujours par un sommet.', 'Une hauteur est parfois en dehors du triangle.'],
  FALSE16: ['Une médiatrice passe toujours par un sommet.', 'Une médiane est toujours perpendiculaire à un côté.', 'Une hauteur passe toujours par le milieu d’un côté.', 'Un triangle a une seule hauteur.', 'Un triangle a deux médianes.', 'Une hauteur est toujours à l’intérieur du triangle.'],
  e16() { const i = this._int(0, 4); return LitKit._q('Quelle phrase est vraie ?', this.TRUE16[i], this._mix(this.FALSE16).slice(0, 3), ['Ce point est l’orthocentre.', 'Ce point est le centre de gravité.', 'Elle relie un sommet au milieu du côté opposé.', 'Elle part d’un sommet, à angle droit avec le côté opposé.', 'C’est le cas quand le triangle a un angle obtus.'][i]); },

  // ---------- an17 : le parallélogramme et ses propriétés ----------
  a17() {
    let n, V, a, b; const f = this._fit(() => { n = this._names(4); V = this._par(); a = this._int(6, 24); b = this._int(4, 22); if (Math.abs(a - b) < 2) b = a + 3; return this.quad(n, V, [0, 0, 0, 0], [], { ...this._rot(), t: [`${a} cm`, `${b} cm`], info: { t: [a, b] }, alt: `Parallélogramme ${n.join('')}. ${n[0]}${n[1]} = ${a} centimètres et ${n[1]}${n[2]} = ${b} centimètres.` }); }), [A, B, C, D] = n, k = Math.random() < 0.5;
    return { ...this._cm(`${n.join('')} est un parallélogramme. Combien mesure ${k ? C + D : A + D} ?`, k ? a : b, [k ? b : a, a + b, 2 * (k ? a : b)], k ? `[${C}${D}] est opposé à [${A}${B}] : ils ont la même longueur.` : `[${A}${D}] est opposé à [${B}${C}] : ils ont la même longueur.`, 'Cherche le côté opposé.'), figure: f };
  },
  b17() {
    let n, V; const p = this._int(4, 15), q = this._p([p - 2, p + 2, p + 3, p + 5].filter(x => x > 2)); const f = this._fit(() => { n = this._names(4); V = this._par(); return this.dq(n, V, { ...this._rot(), bh: 116, alt: `Parallélogramme ${n.join('')}. Ses diagonales se coupent en O.` }); }), [A, B, C, D] = n, L = `${n.join('')} est un parallélogramme de centre O. ${A}${C} = ${2 * p} cm et O${B} = ${q} cm.`, M = ['Le milieu des deux diagonales', `Le milieu de [${A}${B}]`, 'Un sommet', 'Le milieu d’une seule diagonale'];
    const st = this._pick(M[0], M, 'Les diagonales d’un parallélogramme ont le même milieu.'), S = [{ t: 'Que représente le point O ?', choices: st.choices, right: st.answerIndex, e: st.explain }, this._stepCm(`Combien mesure O${A} ?`, p, [2 * p, q, 4 * p], `O est le milieu de [${A}${C}] : ${2 * p} ÷ 2 = ${p}.`, `O est le milieu de [${A}${C}].`), this._stepCm(`Combien mesure ${B}${D} ?`, 2 * q, [q, 2 * p, p + q], `O est le milieu de [${B}${D}] : 2 × ${q} = ${2 * q}.`, `O est le milieu de [${B}${D}].`)];
    return { ...this._cm(`${L} Combien mesure ${B}${D} ?`, 2 * q, [q, 2 * p, p + q], S[2].e, ''), write: undefined, long: L, subs: S, figure: f };
  },
  c17() {
    let n, m; const f = this._fit(() => { n = this._names(4); m = this._int(48, 76); if (Math.random() < 0.5) m = 180 - m; const h = 9, a = 16, x = h / Math.tan(m * Math.PI / 180); return this.quad(n, [[0, 0], [a, 0], [a + x, h], [x, h]], [0, 0, 0, 0], [], { ...this._rot(), arcs: [{ v: n[0], from: 0, to: m, t: `${m}°` }], own: true, info: { m }, alt: `Parallélogramme ${n.join('')}. L’angle de sommet ${n[0]} mesure ${m} degrés.` }); }), [A, B, C, D] = n, k = Math.random() < 0.55;
    return { ...(k ? this._deg(`${n.join('')} est un parallélogramme. Combien mesure l’angle ${B}${C}${D} ?`, m, [180 - m, 90, Math.abs(90 - m)], `Les angles de sommets ${A} et ${C} sont opposés : ils sont égaux.`, `Il est opposé à l’angle de ${m}°.`) : this._deg(`${n.join('')} est un parallélogramme. Combien mesure l’angle ${A}${B}${C} ?`, 180 - m, [m, 90, Math.abs(90 - m)], `Deux angles voisins ont pour somme 180° : 180 − ${m} = ${180 - m}.`, `Il est voisin de l’angle de ${m}°.`)), figure: f };
  },
  // Quadrillage : trois sommets et quatre points possibles pour D
  _grid(w, h) { return [...Array.from({ length: w + 1 }, (_, i) => [[i, 0], [i, h]]), ...Array.from({ length: h + 1 }, (_, i) => [[0, i], [w, i]])]; },
  d17() {
    const W = 9, H = 6; for (;;) {
      const r = () => [this._int(0, W), this._int(0, H)], [A, B, C] = [r(), r(), r()], v = (a, b, c) => [a[0] + b[0] - c[0], a[1] + b[1] - c[1]], cr = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])), D = v(A, C, B), X = [v(A, B, C), v(B, C, A)], N = [D[0] + this._p([-1, 1]), D[1] + this._p([-1, 0, 1])], all = [A, B, C, D, ...X, N];
      if (cr < 8 || all.some(([x, y]) => x < 0 || y < 0 || x > W || y > H) || all.some((p, i) => all.some((q, j) => j < i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 1))) continue;
      if (Math.min(Math.hypot(A[0] - B[0], A[1] - B[1]), Math.hypot(C[0] - B[0], C[1] - B[1])) < 2) continue;
      const L = this._mix(['R', 'S', 'T', 'U']), pts = { A, B, C, [L[0]]: D, [L[1]]: X[0], [L[2]]: X[1], [L[3]]: N }, G = { c: 'gs gn' }, f = this.fig({ pts, segs: [['A', 'B', G], ['B', 'C', G]], back: this._grid(W, H), dots: L, bw: 252, bh: 168, info: { pts, right: L[0] }, alt: `Quadrillage. Points, en colonnes puis en lignes : ${Object.keys(pts).map(k => `${k} (${pts[k].join(' ; ')})`).join(', ')}. Les segments [AB] et [BC] sont tracés.` });
      if (f.geo.tight) continue;
      return { ...LitKit._q('On veut tracer le parallélogramme ABCD. Où faut-il placer le point D ?', `En ${L[0]}`, L.slice(1).map(x => `En ${x}`), `Pour aller de B à C, puis de A à ${L[0]}, on fait le même déplacement.`), figure: f };
    }
  },
  THING17: [['Un terrain', 'm'], ['Une vitre', 'cm'], ['Un carreau', 'cm'], ['Un champ', 'm'], ['Une place', 'm'], ['Une étiquette', 'mm']],
  e17() {
    const [t, u] = this._p(this.THING17), a = this._int(12, 48), b = a - this._int(3, 9), k = Math.random() < 0.6, P = 2 * (a + b), q = k ? LitKit._q(`${t} a la forme d’un parallélogramme. Deux côtés voisins mesurent ${a} ${u} et ${b} ${u}. Quel est son périmètre ?`, `${P} ${u}`, this._cmW(P, [a + b, 2 * a + b, a * b < 999 ? a * b : a + 2 * b]).map(x => `${x} ${u}`), `Les côtés opposés sont égaux : 2 × (${a} + ${b}) = ${P}.`) : LitKit._q(`${t} a la forme d’un parallélogramme. Son périmètre est ${P} ${u}. Un côté mesure ${a} ${u}. Combien mesure un côté voisin ?`, `${b} ${u}`, this._cmW(b, [P - a, P - 2 * a, a]).map(x => `${x} ${u}`), `${P} ÷ 2 = ${a + b}, puis ${a + b} − ${a} = ${b}`), v = k ? P : b;
    q.write = { mode: 'num', target: String(v), show: `${v} ${u}`, pos: true, note: k ? 'Il y a deux paires de côtés égaux.' : 'La moitié du périmètre, c’est la somme de deux côtés voisins.', unit: u }; return q;
  },

  // ---------- an18 : prouver qu'un quadrilatère est un parallélogramme ----------
  R18: ['Oui, par ses diagonales', 'Oui, par ses côtés opposés', 'Oui, par ses angles', 'On ne peut pas l’affirmer'],
  a18() {
    let n, k; const f = this._fit(() => {
      n = this._names(4); k = this._p([0, 0, 1, 1, 3, 3]); const V = this._par(), o = { ...this._rot() }, N = n.join('');
      if (k === 0) return this.dq(n, V, { ...o, kd: [1, 2, 1, 2], alt: `Quadrilatère ${N}. Ses diagonales se coupent en O. Le codage montre que O est le milieu de chaque diagonale.` });
      if (k === 1) return this.quad(n, V, [1, 2, 1, 2], [], { ...o, info: { V, ks: [1, 2, 1, 2] }, alt: `Quadrilatère ${N}. Les côtés opposés portent la même marque.` });
      return this._p([() => this.dq(n, V, { ...o, kd: [1, 0, 1, 0], alt: `Quadrilatère ${N}. Ses diagonales se coupent en O. Le codage montre que O est le milieu de [${n[0]}${n[2]}] seulement.` }), () => this.quad(n, V, [1, 0, 1, 0], [], { ...o, info: { V, ks: [1, 0, 1, 0] }, alt: `Quadrilatère ${N}. Deux côtés opposés portent la même marque. Les deux autres ne sont pas codés.` }), () => this.quad(n, [[0, 5], [6, 0], [17, 5], [6, 10]], [1, 2, 2, 1], [], { ...o, info: { V: [[0, 5], [6, 0], [17, 5], [6, 10]], ks: [1, 2, 2, 1] }, alt: `Quadrilatère ${N}. Deux paires de côtés voisins portent la même marque.` })])();
    });
    return { ...this._ask(`D’après le codage, peut-on affirmer que ${n.join('')} est un parallélogramme ?`, this.R18[k], this.R18, ['Ses diagonales ont le même milieu.', 'Ses côtés opposés ont deux à deux la même longueur.', '', 'Le codage ne donne pas assez d’informations.'][k]), figure: f };
  },
  b18() {
    const n = this._names(4), [A, B, C, D] = n, ok = Math.random() < 0.6, p = this._int(4, 16), q = p + this._p([-2, 2, 3]), w = ok ? q : q + this._p([-1, 1]), L = `[${A}${C}] et [${B}${D}] se coupent en O. O${A} = ${p} cm, O${C} = ${p} cm, O${B} = ${q} cm et O${D} = ${w} cm.`, F = ['Elles ont le même milieu', 'Elles n’ont pas le même milieu', 'Elles ont la même longueur', 'On ne peut pas savoir'], Y = ['Vrai : diagonales de même milieu', 'Faux : milieux différents', 'Vrai : diagonales égales', 'On ne peut pas savoir'], M = [`De [${A}${C}] seulement`, 'Des deux diagonales', `De [${B}${D}] seulement`, 'D’aucune diagonale'], i = ok ? 0 : 1, mk = (t, r, all, e) => { const x = this._pick(r, all, e); return { t, choices: x.choices, right: x.answerIndex, e }; };
    const S = [mk('De quoi O est-il le milieu ?', ok ? M[1] : M[0], M, ok ? `O${A} = O${C} et O${B} = O${D}.` : `O${A} = O${C}, mais O${B} et O${D} sont différents.`), mk('Que sait-on des diagonales ?', F[i], F, ok ? 'O est le milieu de chacune.' : `O n’est pas le milieu de [${B}${D}].`), mk(`${n.join('')} est un parallélogramme. Vrai ou faux ?`, Y[i], Y, ok ? 'Si les diagonales ont le même milieu, alors c’est un parallélogramme.' : 'Les diagonales d’un parallélogramme ont le même milieu.')];
    return { ...this._ask(`${L} ${n.join('')} est un parallélogramme. Vrai ou faux ?`, Y[i], Y, S[2].e), long: L, subs: S };
  },
  c18() {
    const n = this._names(4), [A, B, C, D] = n, a = this._int(5, 20), b = a + this._int(2, 6), G = this._p([`(${A}${B}) et (${C}${D}) parallèles, (${B}${C}) et (${A}${D}) aussi`, `${A}${B} = ${C}${D} = ${a} cm et ${B}${C} = ${A}${D} = ${b} cm`, `[${A}${C}] et [${B}${D}] ont le même milieu`]), W = this._mix([`${A}${B} = ${B}${C} = ${a} cm et ${C}${D} = ${A}${D} = ${b} cm`, `${A}${C} = ${B}${D} = ${b} cm`, `(${A}${B}) et (${C}${D}) parallèles`, `${A}${B} = ${C}${D} = ${a} cm`]).slice(0, 3);
    return LitKit._q(`${n.join('')} est un quadrilatère non croisé. Quelle information prouve que c’est un parallélogramme ?`, G, W, G[0] === '(' ? 'C’est la définition : ses côtés opposés sont parallèles.' : /milieu/.test(G) ? 'Ses diagonales ont le même milieu.' : 'Ses côtés opposés ont deux à deux la même longueur.');
  },
  // Choisir la bonne propriété, dans le bon sens
  P18: { d: 'Si les diagonales ont le même milieu, alors c’est un parallélogramme.', s: 'Si les côtés opposés sont égaux deux à deux, alors c’est un parallélogramme.', D: 'Si c’est un parallélogramme, alors ses diagonales ont le même milieu.', S: 'Si c’est un parallélogramme, alors ses côtés opposés sont égaux deux à deux.' },
  d18() {
    const n = this._names(4), [A, B, C, D] = n, k = this._p(['d', 's', 'D', 'S']), N = n.join(''), P = this.P18, a = this._int(4, 19), b = a + this._int(2, 5), T = { d: `Je sais que [${A}${C}] et [${B}${D}] ont le même milieu. Je veux prouver que ${N} est un parallélogramme.`, s: `Je sais que ${A}${B} = ${C}${D} = ${a} cm et ${B}${C} = ${A}${D} = ${b} cm. Je veux prouver que ${N}, non croisé, est un parallélogramme.`, D: `Je sais que ${N} est un parallélogramme de centre O. Je veux prouver que O${A} = O${C}.`, S: `Je sais que ${N} est un parallélogramme. Je veux prouver que ${A}${B} = ${C}${D}.` };
    return LitKit._q(`${T[k]} Quelle propriété dois-je utiliser ?`, P[k], Object.keys(P).filter(x => x !== k).map(x => P[x]), k === 'd' || k === 's' ? 'Ce que je sais vient après « si », ce que je prouve après « alors ».' : 'Je sais déjà que c’est un parallélogramme : c’est écrit après « si ».');
  },
  e18() {
    const n = this._names(4), [A, B, C, D] = n, a = this._int(4, 25), b = a + this._p([-2, 2, 3, 5]), k = Math.random() < 0.5;
    return k ? this._cm(`${n.join('')} est un quadrilatère non croisé. ${A}${B} = ${a} cm, ${B}${C} = ${b} cm et ${C}${D} = ${a} cm. Quelle longueur ${A}${D} en fait un parallélogramme ?`, b, [a, a + b, 2 * b], `[${A}${D}] est opposé à [${B}${C}] : il faut ${A}${D} = ${b} cm.`, 'Les côtés opposés doivent être égaux.')
      : this._cm(`Les segments [${A}${C}] et [${B}${D}] se coupent en O. O${A} = O${C} = ${a} cm et ${B}${D} = ${2 * b} cm. Quelle longueur O${B} fait de ${n.join('')} un parallélogramme ?`, b, [2 * b, a, a + b], `O doit être le milieu de [${B}${D}] : ${2 * b} ÷ 2 = ${b}.`, `O doit être le milieu de [${B}${D}].`);
  },

  // ---------- an19 : rectangle, losange, carré, leurs diagonales ----------
  a19() {
    let n; const p = this._int(4, 24), k = this._int(0, 1); const f = this._fit(() => { n = this._names(4); return this.dq(n, this._box(this._int(14, 18), this._int(8, 10)), { ...this._rot(), info: { p }, alt: `Rectangle ${n.join('')}. Ses diagonales se coupent en O.` }); }), [A, B, C, D] = n, S = `${n.join('')} est un rectangle de centre O.`;
    return { ...(k ? this._cm(`${S} O${A} = ${p} cm. Combien mesure ${B}${D} ?`, 2 * p, [p, 4 * p, p + 2], `[${A}${C}] mesure 2 × ${p} = ${2 * p} cm. [${B}${D}] a la même longueur.`, 'Les diagonales ont la même longueur et le même milieu.') : this._cm(`${S} ${A}${C} = ${2 * p} cm. Combien mesure O${B} ?`, p, [2 * p, 4 * p, p + 2], `${B}${D} = ${A}${C} = ${2 * p} cm, puis ${2 * p} ÷ 2 = ${p}.`, 'Les diagonales ont la même longueur et le même milieu.')), figure: f };
  },
  b19() {
    let n, m; const p = this._int(4, 15); const f = this._fit(() => { n = this._names(4); m = this._int(26, 38); const w = 16; return this.dq(n, this._box(w, w * Math.tan(m * Math.PI / 180)), { ...this._rot(), arcs: [{ v: n[0], from: 0, to: m, t: `${m}°`, r: 30 }], bh: 112, info: { m }, alt: `Rectangle ${n.join('')} de centre O. L’angle O${n[0]}${n[1]} mesure ${m} degrés.` }); }), [A, B, C, D] = n, L = `${n.join('')} est un rectangle de centre O. ${A}${C} = ${2 * p} cm. L’angle O${A}${B} mesure ${m}°.`, N = ['Isocèle en O', 'Équilatéral', 'Rectangle en O', `Isocèle en ${A}`], z = this._pick(N[0], N, `Diagonales de même longueur et de même milieu : O${A} = O${B}.`), v = 180 - 2 * m;
    const S = [this._stepCm(`Combien mesure O${B} ?`, p, [2 * p, 4 * p, p + 2], `${B}${D} = ${2 * p} cm, puis ${2 * p} ÷ 2 = ${p}.`, 'Les diagonales ont la même longueur et le même milieu.'), { t: `Quelle est la nature du triangle O${A}${B} ?`, choices: z.choices, right: z.answerIndex, e: z.explain }, this._stepDeg(`Combien mesure l’angle ${A}O${B} ?`, v, [180 - m, m, 90], `180 − ${m} − ${m} = ${v}`, `L’angle O${B}${A} mesure aussi ${m}°.`)];
    return { ...this._deg(`${L} Combien mesure l’angle ${A}O${B} ?`, v, [180 - m, m, 90], S[2].e, ''), write: undefined, long: L, subs: S, figure: f };
  },
  c19() {
    let n, m; const f = this._fit(() => { n = this._names(4); m = this._int(28, 62); if (m === 45) m = 47; const p = 9 * Math.cos(m * Math.PI / 180), q = 9 * Math.sin(m * Math.PI / 180); return this.dq(n, this._los(p, q), { ...this._rot(), arcs: [{ v: n[0], from: -m, to: 0, t: `${m}°`, r: 26 }], ks: [1, 1, 1, 1], bh: 138, info: { m }, alt: `Losange ${n.join('')} de centre O. L’angle O${n[0]}${n[1]} mesure ${m} degrés.` }); }), [A, B] = n, k = Math.random() < 0.7;
    return { ...(k ? this._deg(`${n.join('')} est un losange de centre O. Combien mesure l’angle O${B}${A} ?`, 90 - m, [m, 180 - m, 90], `Les diagonales sont perpendiculaires, le triangle est rectangle en O : 180 − 90 − ${m} = ${90 - m}.`, `Le triangle O${A}${B} est rectangle en O.`) : this._deg(`${n.join('')} est un losange de centre O. Combien mesure l’angle ${A}O${B} ?`, 90, [m, 180 - m, 180 - 2 * m], 'Les diagonales d’un losange sont perpendiculaires.', 'Pense aux diagonales d’un losange.')), figure: f };
  },
  SH19: { par: 'un parallélogramme', rec: 'un rectangle', los: 'un losange', car: 'un carré' },
  // Phrases toujours vraies, ou non, pour chaque figure ; { len, perp }
  d19() {
    const n = this._names(4), [A, B, C, D] = n, k = this._p(['rec', 'rec', 'los', 'los', 'par', 'car']), N = n.join(''), len = `${A}${C} = ${B}${D}`, per = `(${A}${C}) et (${B}${D}) perpendiculaires`, mid = `[${A}${C}] et [${B}${D}] ont le même milieu`, bad = `${A}${B} = ${A}${C}`, adj = `${A}${B} = ${B}${C}`, ang = `L’angle ${A}${B}${C} est droit`;
    const [r, w, e] = { rec: [len, [per, adj, bad], 'Les diagonales d’un rectangle ont la même longueur.'], los: [per, [len, ang, bad], 'Les diagonales d’un losange sont perpendiculaires.'], par: [mid, [len, per, adj], 'Les diagonales d’un parallélogramme ont le même milieu.'], car: [this._p([len, per]), [bad, `${A}${C} = 2 × ${A}${B}`, `${A}${B} = O${A}`], 'Un carré est à la fois un rectangle et un losange.'] }[k];
    return LitKit._q(`${N} est ${this.SH19[k]} de centre O. On ne sait rien d’autre. Quelle information est sûre ?`, r, w, e);
  },
  TRUE19: ['Tous les carrés sont des losanges.', 'Tous les carrés sont des rectangles.', 'Tous les losanges sont des parallélogrammes.', 'Tous les rectangles sont des parallélogrammes.', 'Un rectangle qui a deux côtés voisins égaux est un carré.', 'Un losange qui a un angle droit est un carré.'],
  FALSE19: ['Tous les rectangles sont des carrés.', 'Tous les losanges sont des carrés.', 'Tous les parallélogrammes sont des rectangles.', 'Tous les rectangles sont des losanges.', 'Tous les parallélogrammes sont des losanges.', 'Aucun carré n’est un losange.'],
  e19() { const i = this._int(0, 5); return LitKit._q('Quelle phrase est vraie ?', this.TRUE19[i], this._mix(this.FALSE19).slice(0, 3), ['Un carré a quatre côtés de même longueur.', 'Un carré a quatre angles droits.', 'Ses côtés opposés sont parallèles.', 'Ses côtés opposés sont parallèles.', 'Il a quatre angles droits et quatre côtés égaux.', 'Il a quatre côtés égaux et quatre angles droits.'][i]); },

  // ---------- an20 : donner la nature d'un quadrilatère ----------
  N20: ['Un parallélogramme', 'Un rectangle', 'Un losange', 'Un carré'],
  WHY20: ['Ses diagonales ont le même milieu.', 'Ses diagonales ont le même milieu et la même longueur.', 'Ses diagonales ont le même milieu et sont perpendiculaires.', 'Ses diagonales ont le même milieu, la même longueur, et sont perpendiculaires.'],
  a20() {
    let n, k; const f = this._fit(() => { n = this._names(4); k = this._p([0, 1, 1, 2, 2, 3]); const V = [this._par(), this._box(this._int(14, 18), this._int(8, 10)), this._los(this._int(9, 11), this._int(5, 7)), this._los(8, 8)][k], kd = k % 2 ? [1, 1, 1, 1] : [1, 2, 1, 2]; return this.dq(n, V, { ...this._rot(), kd, perp: k > 1, bh: 134, alt: `Quadrilatère ${n.join('')}. Ses diagonales se coupent en O. ${k % 2 ? 'Les quatre demi-diagonales portent la même marque.' : 'Le codage montre que O est le milieu de chaque diagonale.'}${k > 1 ? ' Un angle droit est codé en O.' : ''}` }); });
    return { ...this._ask(`D’après le codage, quelle est la nature la plus précise de ${n.join('')} ?`, this.N20[k], this.N20, this.WHY20[k]), figure: f };
  },
  b20() {
    const n = this._names(4), [A, B, C, D] = n, k = this._int(0, 3), p = this._int(3, 15), q = k % 2 ? p : p + this._p([1, 2, 3]), per = k > 1, N = n.join(''), L = `O est le milieu de [${A}${C}] et de [${B}${D}]. ${A}${C} = ${2 * p} cm et ${B}${D} = ${2 * q} cm. ${per ? `L’angle ${A}O${B} est droit.` : `L’angle ${A}O${B} mesure ${this._p([64, 71, 76, 104, 112])}°.`}`, X = ['Rien de plus', 'La même longueur seulement', 'Un angle droit seulement', 'La même longueur et un angle droit'], mk = (t, r, all, e) => { const x = this._pick(r, all, e); return { t, choices: x.choices, right: x.answerIndex, e }; };
    const S = [mk('Les diagonales ont le même milieu. Que peut-on dire déjà ?', `${N} est un parallélogramme`, [`${N} est un parallélogramme`, `${N} est un carré`, `${N} est un losange`, 'On ne peut rien dire'], 'Même milieu : c’est un parallélogramme.'), mk('Qu’ont les diagonales en plus ?', X[k], X, `${2 * p} cm et ${2 * q} cm : ${k % 2 ? 'même longueur' : 'longueurs différentes'}. ${per ? 'Elles forment un angle droit.' : 'Elles ne forment pas un angle droit.'}`), mk(`Quelle est la nature la plus précise de ${N} ?`, this.N20[k], this.N20, this.WHY20[k])];
    return { ...this._ask(`${L} Quelle est la nature la plus précise de ${N} ?`, this.N20[k], this.N20, this.WHY20[k]), long: L, subs: S };
  },
  c20() {
    const n = this._names(4), [A, B, C, D] = n, N = n.join(''), i = this._int(0, 6), a = this._int(4, 18), T = [[`${A}${B} = ${B}${C}`, 2, 'Deux côtés voisins égaux : c’est un losange.'], [`l’angle ${A}${B}${C} est droit`, 1, 'Un angle droit : c’est un rectangle.'], [`${A}${C} = ${B}${D}`, 1, 'Ses diagonales ont la même longueur : c’est un rectangle.'], [`les droites (${A}${C}) et (${B}${D}) sont perpendiculaires`, 2, 'Ses diagonales sont perpendiculaires : c’est un losange.'], [`${A}${B} = ${B}${C} et l’angle ${A}${B}${C} est droit`, 3, 'C’est à la fois un losange et un rectangle.'], [`${A}${B} = ${C}${D}`, 0, 'C’est vrai dans tous les parallélogrammes : rien de plus.'], [`${A}${C} = ${B}${D} = ${a} cm et les droites (${A}${C}) et (${B}${D}) sont perpendiculaires`, 3, 'C’est à la fois un rectangle et un losange.']][i];
    return this._ask(`${N} est un parallélogramme. De plus, ${T[0]}. Quelle est la nature la plus précise de ${N} ?`, ['Un parallélogramme', ...this.N20.slice(1)][T[1]], this.N20, T[2]);
  },
  // Avec ou sans le même milieu
  d20() {
    const n = this._names(4), [A, B, C, D] = n, N = n.join(''), a = this._int(5, 22), same = Math.random() < 0.5, eq = Math.random() < 0.5, R = ['Un rectangle', 'Un losange', 'Un carré', 'On ne peut pas savoir'], w = eq ? `${A}${C} = ${B}${D} = ${a} cm` : `les droites (${A}${C}) et (${B}${D}) sont perpendiculaires. ${A}${C} = ${a} cm et ${B}${D} = ${a + 3} cm`;
    return this._ask(`Dans le quadrilatère ${N}, ${w}. ${same ? `[${A}${C}] et [${B}${D}] ont le même milieu.` : `On ne sait rien sur les milieux de [${A}${C}] et de [${B}${D}].`} ${same && eq ? 'Ils forment un angle de 70°.' : ''} Quelle est la nature de ${N} ?`.replace(/ +/g, ' '), !same ? R[3] : eq ? R[0] : R[1], R, !same ? 'Sans le même milieu, on ne sait pas si c’est un parallélogramme.' : eq ? this.WHY20[1] : this.WHY20[2]);
  },
  e20() {
    const n = this._names(4), [A, B, C, D] = n, N = n.join(''), k = this._int(0, 1), rec = [`${A}${C} = ${B}${D}`, `L’angle ${B}${C}${D} est droit`], los = [`(${A}${C}) et (${B}${D}) perpendiculaires`, `${A}${B} = ${B}${C}`], no = [`${A}${B} = ${C}${D}`, `(${A}${D}) et (${B}${C}) parallèles`, `[${A}${C}] et [${B}${D}] ont le même milieu`], G = k ? los : rec, W = k ? rec : los;
    return LitKit._q(`${N} est un parallélogramme. Quelle information prouve que c’est ${k ? 'un losange' : 'un rectangle'} ?`, this._p(G), [this._p(W), ...this._mix(no).slice(0, 2)], k ? 'Il faut deux côtés voisins égaux, ou des diagonales perpendiculaires.' : 'Il faut un angle droit, ou des diagonales de même longueur.');
  }
});
for (const kind of [16, 17, 18, 19, 20].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'ang', make() { return AngKit.question(kind); } });
