/* ===== 2 · DATA QUESTIONS « ANGLES, TRIANGLES ET QUADRILATÈRES » : 5e, an11 à an15 (alternes-internes et correspondants, calculer, prouver un parallélisme, somme des angles et enchaînements, triangle constructible). Aucun DOM. Complète AngKit. Notes : docs/contenu/angles_triangles_quadrilateres_lot3.md ===== */
Object.assign(AngKit, {
  /* Droites (d) en bas et (e) en haut, coupées par la sécante (f). s = angle de (f) avec (d) ; tilt = de combien (e) penche par rapport à (d) (0 : parallèles).
     Angles : [croisement, secteur] ; croisement 0 = en bas, 1 = en haut ; secteurs 0 à 3 en tournant depuis la droite (0 et 1 au-dessus, 2 et 3 en dessous).
     marks = [{ a: [croisement, secteur], t, k, r }] ; num = huit angles numérotés */
  para(o) {
    const { s, tilt = 0 } = o, L = o.L || 92, H = o.half || 88, B = this._at([0, 0], s, L), z = d => (d ? tilt : 0), sec = ([c, k]) => { const b = c ? tilt : 0, D = [b, s, 180 + b, 180 + s, 360 + b]; return [D[k], D[k + 1]]; }, size = a => { const [x, y] = sec(a); return y - x; };
    const pts = { '1': [0, 0], '2': B, '(d)': [H, 0], '(e)': this._at(B, z(1), H), '(f)': this._at(B, s, 56), ...(o.extra || {}) }, marks = o.num ? [0, 1].flatMap(c => [0, 1, 2, 3].map(k => ({ a: [c, k], t: String(4 * c + k + 1), r: 15 }))) : o.marks || [];
    return this.fig({ pts, segs: [[[-H, 0], '(d)'], [this._at(B, 180 + z(1), H), '(e)'], [this._at([0, 0], s + 180, 56), '(f)', { c: 'gl' }], ...(o.segs || [])], names: ['(d)', '(e)', '(f)', ...Object.keys(o.extra || {})], dots: o.extra ? ['O'] : [], arcs: marks.map((m, i) => { const [from, to] = sec(m.a); return { v: m.a[0] ? '2' : '1', from, to, t: m.t, k: m.k, r: m.r || 22, c: m.c || (i % 2 && !o.num ? 'gab' : 'gaa') }; }), right: o.right, own: !o.num, bw: o.bw || 220, bh: o.bh || 134, rot: o.rot, flip: o.flip, alt: o.alt && `${o.alt} ${tilt && !o.mute ? 'Les droites (d) et (e) ne sont pas parallèles.' : ''}`.trim(), info: { s, tilt, marks: marks.map(m => ({ a: m.a, t: m.t, r: m.r || 22, v: size(m.a) })) } });
  },
  _sec() { const s = this._int(42, 76); return Math.random() < 0.5 ? s : 180 - s; },
  _pose() { return { rot: this._p([0, 0, 0, 90, 15, -20, 160]), flip: Math.random() < 0.5 }; },
  // Une paire d'angles d'un genre donné : alt, cor, opp, adj, int (entre les droites, du même côté), ext (de part et d'autre, dehors)
  _pair(g) { const k = this._int(0, 3), c = this._int(0, 1), l = { alt: this._p([[[0, 0], [1, 2]], [[0, 1], [1, 3]]]), cor: [[0, k], [1, k]], opp: [[c, k % 2], [c, k % 2 + 2]], adj: [[c, k], [c, (k + 1) % 4]], int: this._p([[[0, 0], [1, 3]], [[0, 1], [1, 2]]]), ext: this._p([[[0, 2], [1, 0]], [[0, 3], [1, 1]]]) }[g]; return this._mix(l); },
  PAIR: { alt: 'Alternes-internes', cor: 'Correspondants', opp: 'Opposés par le sommet', adj: 'Adjacents' },
  _where: ([c, k]) => `${c ? 'au croisement avec (e)' : 'au croisement avec (d)'}, ${(c ? k > 1 : k < 2) ? 'entre les deux droites' : 'en dehors des deux droites'}, ${k === 0 || k === 3 ? 'd’un côté' : 'de l’autre côté'} de (f)`,
  _altP(p, t = []) { return `Les droites (d) et (e) sont coupées par la droite (f). ${p.map((a, i) => `${i ? 'Second' : 'Premier'} angle${t[i] ? ` (${t[i]})` : ''} : ${this._where(a)}`).join('. ')}.`; },

  // ---------- an11 : alternes-internes, correspondants ----------
  WHY11: { alt: 'Ils sont entre les deux droites, de part et d’autre de la sécante.', cor: 'Ils sont du même côté de la sécante, un seul est entre les deux droites.', opp: 'Ils ont le même sommet et sont face à face.', adj: 'Ils ont le même sommet et un côté commun.' },
  a11() {
    const g = this._p(['alt', 'alt', 'cor', 'cor', 'opp', 'adj']), p = this._pair(g), T = this.PAIR;
    return { ...LitKit._q('Quel est le nom de cette paire d’angles ?', T[g], Object.keys(T).filter(x => x !== g).map(x => T[x]), this.WHY11[g]), figure: this._fit(() => this.para({ s: this._sec(), tilt: this._p([0, 0, 8, -7, 12]), ...this._pose(), marks: p.map(a => ({ a })), alt: this._altP(p) })) };
  },
  b11() {
    const g = this._p(['alt', 'alt', 'cor', 'cor', 'int', 'ext']), p = this._pair(g), nb = { alt: 'Les deux', cor: 'Un seul', int: 'Les deux', ext: 'Aucun' }[g], sd = g === 'cor' || g === 'int' ? 'Même côté' : 'De part et d’autre', nm = g === 'alt' ? 'Alternes-internes' : g === 'cor' ? 'Correspondants' : 'Aucun des trois', L = 'La sécante (f) coupe (d) et (e). Deux angles sont marqués.';
    const N = ['Alternes-internes', 'Correspondants', 'Opposés par le sommet', 'Aucun des trois'], e = g === 'alt' || g === 'cor' ? this.WHY11[g] : g === 'int' ? 'Entre les deux droites, mais du même côté de la sécante.' : 'De part et d’autre de la sécante, mais aucun n’est entre les deux droites.';
    const S = [this._step('Combien d’angles marqués sont entre (d) et (e) ?', nb, ['Les deux', 'Un seul', 'Aucun', 'On ne peut pas savoir'].filter(x => x !== nb), 'Regarde la zone entre les deux droites.'),
      this._step('Où sont ces angles par rapport à (f) ?', sd, ['Même côté', 'De part et d’autre', 'Sur la droite (f)', 'On ne peut pas savoir'].filter(x => x !== sd), 'La sécante (f) sépare la figure en deux.'), this._step('Quel est le nom de cette paire ?', nm, N.filter(x => x !== nm), e)];
    return { ...LitKit._q(`${L} Quel est le nom de cette paire ?`, nm, N.filter(x => x !== nm), e), long: L, subs: S, figure: this._fit(() => this.para({ s: this._sec(), tilt: this._p([0, 9, -8]), ...this._pose(), bh: 126, marks: p.map(a => ({ a })), alt: this._altP(p) })) };
  },
  // Huit angles numérotés
  c11() {
    const g = this._p(['alt', 'cor', 'cor']), [x, y] = this._pair(g), n = ([c, k]) => 4 * c + k + 1, W = [0, 1, 2, 3].map(k => n([y[0], k])).filter(v => v !== n(y));
    return { ...LitKit._q(`Quel angle forme avec l’angle ${n(x)} une paire d’angles ${this.PAIR[g].toLowerCase()} ?`, `L’angle ${n(y)}`, W.map(v => `L’angle ${v}`), this.WHY11[g]), figure: this._fit(() => this.para({ s: this._sec(), tilt: this._p([0, 0, 7, -7]), ...this._pose(), num: true, alt: `Les droites (d) et (e) sont coupées par (f). Huit angles numérotés. ${[0, 1].map(c => `Au croisement avec ${c ? '(e)' : '(d)'} : ${[0, 1, 2, 3].map(k => `angle ${n([c, k])}, ${this._where([c, k]).split(', ').slice(1).join(', ')}`).join(' ; ')}`).join('. ')}.` })) };
  },
  // Une description, sans figure
  SAY11: { alt: ['Ils sont entre les deux droites, de part et d’autre de la sécante.', 'Ils n’ont pas le même sommet. Tous les deux sont entre les droites, un de chaque côté de la sécante.', 'L’un est entre les droites, à gauche de la sécante. L’autre est entre les droites, à droite, à l’autre croisement.'],
    cor: ['Ils ont la même place, chacun à son croisement.', 'Ils sont du même côté de la sécante, à deux croisements différents. Un seul est entre les droites.', 'L’un est en haut à droite au premier croisement. L’autre est en haut à droite au second.'],
    opp: ['Ils sont au même croisement, face à face.', 'Ils ont le même sommet, et les côtés de l’un prolongent les côtés de l’autre.'], adj: ['Ils sont au même croisement, avec un côté commun.', 'Ils ont le même sommet et sont côte à côte.'] },
  d11() { const T = this.PAIR, g = this._p(['alt', 'alt', 'cor', 'cor', 'opp', 'adj']); return LitKit._q(`${this._p(['Une sécante coupe deux droites. Elle forme des angles.', 'Une route droite coupe deux rues. Elle forme des angles.', 'Une barre coupe deux tiges. Elle forme des angles.'])} On en choisit deux. ${this._p(this.SAY11[g])} Quel est leur nom ?`, T[g], Object.keys(T).filter(x => x !== g).map(x => T[x]), { alt: 'Entre les droites : internes. De part et d’autre : alternes.', cor: 'La même place à chaque croisement : ils sont correspondants.', opp: this.WHY11.opp, adj: this.WHY11.adj }[g]); },
  TRUE11: ['Deux angles alternes-internes n’ont pas le même sommet.', 'Deux angles correspondants sont du même côté de la sécante.', 'Deux angles alternes-internes sont entre les deux droites.', 'Une sécante coupe les deux autres droites.'],
  FALSE11: ['Deux angles alternes-internes sont toujours égaux.', 'Deux angles correspondants sont toujours égaux.', 'Deux angles correspondants ont le même sommet.', 'Deux angles alternes-internes sont du même côté de la sécante.', 'Deux angles correspondants sont tous les deux entre les droites.', 'Une sécante est toujours perpendiculaire aux deux droites.'],
  e11() { const i = this._int(0, 3); return LitKit._q('Quelle phrase est vraie ?', this.TRUE11[i], this._mix(this.FALSE11).slice(0, 3), ['Il y a un angle à chaque croisement.', 'C’est dans leur définition.', 'C’est pour cela qu’on dit « internes ».', 'C’est la définition d’une sécante.'][i]); },

  // ---------- an12 : calculer avec des parallèles ----------
  a12() {
    const g = this._p(['alt', 'alt', 'cor', 'cor', 'int']), p = this._pair(g); let v = 0, s = 0;
    const f = this._fit(() => { s = this._sec(); v = p[0][1] % 2 ? 180 - s : s; return this.para({ s, ...this._pose(), marks: [{ a: p[0], t: `${v}°` }, { a: p[1], t: '?' }], alt: `${this._altP(p, [`${v} degrés`, 'à trouver'])} Les droites (d) et (e) sont parallèles.` }); }), w = 180 - v, P = 'Les droites (d) et (e) sont parallèles. Combien mesure l’angle « ? » ?';
    return { ...(g === 'int' ? this._deg(P, w, [v, 90, Math.abs(90 - v)], `L’alterne-interne de l’angle connu mesure ${v}° : 180 − ${v} = ${w}.`, 'Cherche l’alterne-interne de l’angle connu, puis l’angle à côté.') : this._deg(P, v, [w, Math.abs(90 - v), 90], g === 'alt' ? 'Angles alternes-internes et droites parallèles : ils sont égaux.' : 'Angles correspondants et droites parallèles : ils sont égaux.', g === 'alt' ? 'Ces deux angles sont alternes-internes.' : 'Ces deux angles sont correspondants.')), figure: f };
  },
  b12() {
    const g = this._p(['alt', 'cor']), [x, y] = this._pair(g), z = [y[0], (y[1] + this._p([1, 3])) % 4]; let s, v;
    const f = this._fit(() => { s = this._sec(); v = x[1] % 2 ? 180 - s : s; return this.para({ s, ...this._pose(), bh: 122, marks: [{ a: x, t: `${v}°` }, { a: y, t: '1' }, { a: z, t: '2', r: 26, c: 'gaa' }], alt: `${this._altP([x, y], [`${v} degrés`, 'angle 1'])} L’angle 2 est adjacent à l’angle 1. Les droites (d) et (e) sont parallèles.` }); }), w = 180 - v, L = 'Les droites (d) et (e) sont parallèles.', T = this.PAIR;
    const S = [this._step(`Comment sont l’angle de ${v}° et l’angle 1 ?`, T[g], Object.keys(T).filter(k => k !== g).map(k => T[k]), this.WHY11[g]), this._stepDeg('Combien mesure l’angle 1 ?', v, [w, 90, Math.abs(90 - v)], 'Les droites sont parallèles : ces deux angles sont égaux.', 'Les droites sont parallèles.'), this._stepDeg('Combien mesure l’angle 2 ?', w, [v, 90, Math.abs(90 - v)], `180 − ${v} = ${w}`, 'Les angles 1 et 2 forment un angle plat.')];
    return { ...this._deg(`${L} Un angle mesure ${v}°. Combien mesure l’angle 2 ?`, w, [v, 90, Math.abs(90 - v)], `L’angle 1 mesure ${v}° : 180 − ${v} = ${w}.`, ''), write: undefined, long: L, subs: S, figure: f };
  },
  c12() {
    let v = this._int(24, 156); if (v === 90 || v === 45 || v === 135) v = 58; const w = 180 - v, c = Math.abs(90 - v), k = Math.random() < 0.5, S = 'Deux droites parallèles sont coupées par une sécante. Elles forment huit angles.';
    return k ? LitKit._q(`${S} L’un d’eux mesure ${v}°. Quelles sont toutes les mesures ?`, `${v}° et ${w}°`, [`${v}° seulement`, `${v}° et ${c}°`, `${v}°, ${w}° et 90°`], `Chaque angle mesure ${v}°, ou bien 180 − ${v} = ${w} degrés.`)
      : LitKit._q(`${S} L’un d’eux mesure ${v}°. Combien d’angles mesurent ${v}° en tout ?`, 'Quatre', ['Deux', 'Un', 'Huit'], 'Il y en a deux à chaque croisement.');
  },
  ROAD12: [['Deux rails parallèles sont coupés par une route droite.', 'les deux rails'], ['Une échelle droite est posée contre deux étagères parallèles.', 'les deux étagères'], ['Une rue droite traverse deux avenues parallèles.', 'les deux avenues'], ['Une planche droite est clouée sur deux barreaux parallèles.', 'les deux barreaux'], ['Un câble droit croise deux poteaux parallèles.', 'les deux poteaux'], ['Une allée droite traverse deux haies parallèles.', 'les deux haies']],
  d12() {
    const [t, z] = this._p(this.ROAD12), g = this._int(0, 2); let v = this._int(33, 147); if (v === 90) v = 87; const w = 180 - v, N = [Math.abs(90 - v), 90];
    if (g === 2) return this._deg(`${t} À un croisement, un angle mesure ${v}°. Combien mesure un angle voisin, au même croisement ?`, w, [v, ...N], `Ils forment un angle plat : 180 − ${v} = ${w}.`, 'Ces deux angles forment un angle plat.');
    return this._deg(`${t} ${g ? `Entre ${z}, un angle mesure ${v}°. Combien mesure son alterne-interne ?` : `Un angle mesure ${v}°. Combien mesure son correspondant, à l’autre croisement ?`}`, v, [w, ...N], 'Les droites sont parallèles : ces deux angles sont égaux.', 'Les droites sont parallèles.');
  },
  e12() {
    const g = this._p(['alt', 'cor', 'opp', 'adj']), p = this._pair(g), R = { alt: 'Alternes-internes, droites parallèles', cor: 'Correspondants, droites parallèles', opp: 'Opposés par le sommet', adj: 'Ils forment un angle plat' }; let s, v;
    const f = this._fit(() => { s = this._sec(); v = p[0][1] % 2 ? 180 - s : s; return this.para({ s, ...this._pose(), marks: [{ a: p[0], t: `${v}°` }, { a: p[1], t: '?' }], alt: `${this._altP(p, [`${v} degrés`, 'à trouver'])} Les droites (d) et (e) sont parallèles.` }); });
    return { ...LitKit._q(`(d) et (e) sont parallèles. L’angle « ? » mesure ${g === 'adj' ? 180 - v : v}°. Pourquoi ?`, R[g], Object.keys(R).filter(k => k !== g).map(k => R[k]), g === 'adj' ? `180 − ${v} = ${180 - v}` : this.WHY11[g]), figure: f };
  },

  // ---------- an13 : prouver que deux droites sont parallèles ----------
  PAR13: ['Vrai : alternes-internes égaux', 'Vrai : correspondants égaux', 'Faux : angles différents', 'On ne peut pas savoir'],
  a13() {
    const g = this._p(['alt', 'cor', 'alt', 'cor', 'opp']), eq = g === 'opp' || Math.random() < 0.5, p = this._pair(g), k = g === 'opp' ? 3 : !eq ? 2 : g === 'alt' ? 0 : 1; let v;
    const f = this._fit(() => { const s = this._sec(), tilt = eq ? 0 : this._p([1, 2, 3, 4, -1, -2, -3, -4]), m = ([c, x]) => { const y = s - (c ? tilt : 0); return x % 2 ? 180 - y : y; }; v = p.map(m); return this.para({ s, tilt, mute: true, ...this._pose(), marks: p.map((a, i) => ({ a, t: `${v[i]}°` })), alt: this._altP(p, v.map(x => `${x} degrés`)) }); });
    return { ...LitKit._q('Les droites (d) et (e) sont parallèles. Vrai ou faux ?', this.PAR13[k], this.PAR13.filter((_, i) => i !== k), ['Deux angles alternes-internes égaux : les droites sont parallèles.', 'Deux angles correspondants égaux : les droites sont parallèles.', `${v[0]}° et ${v[1]}° : ces angles sont différents, donc les droites ne sont pas parallèles.`, 'Ces angles sont opposés par le sommet : ils sont toujours égaux.'][k]), figure: f };
  },
  b13() {
    const eq = Math.random() < 0.5, [x, y] = this._pair('int'), one = [y[0], y[1] === 0 || y[1] === 3 ? (y[0] ? 2 : 1) : (y[0] ? 3 : 0)]; let v, u;   // `one` : voisin de y, alterne-interne avec x
    const f = this._fit(() => { const s = this._sec(), tilt = eq ? 0 : this._p([2, 3, 4, 5, -2, -3, -4, -5]), m = ([c, k]) => { const z = s - (c ? tilt : 0); return k % 2 ? 180 - z : z; }; v = m(x); u = m(y); return this.para({ s, tilt, mute: true, ...this._pose(), bh: 122, marks: [{ a: x, t: `${v}°` }, { a: y, t: `${u}°` }, { a: one, t: '1', r: 26, c: 'gaa' }], alt: `${this._altP([x, y], [`${v} degrés`, `${u} degrés`])} L’angle 1 est adjacent au second angle, entre les deux droites.` }); });
    const w = 180 - u, L = `Un angle mesure ${v}°, un autre ${u}°.`, end = eq ? 'Oui' : 'Non', S = [this._stepDeg('Combien mesure l’angle 1 ?', w, [u, v === w ? 90 : v, Math.abs(90 - u)], `180 − ${u} = ${w}`, `L’angle 1 et l’angle de ${u}° forment un angle plat.`),
      this._step(`Comment sont l’angle 1 et l’angle de ${v}° ?`, 'Alternes-internes', ['Correspondants', 'Adjacents', 'Opposés par le sommet'], this.WHY11.alt),
      this._step('Les droites (d) et (e) sont parallèles. Vrai ou faux ?', eq ? 'Vrai : angles égaux' : 'Faux : angles différents', [eq ? 'Faux : angles différents' : 'Vrai : angles égaux', 'Vrai : ça se voit', 'On ne peut pas savoir'], eq ? `${v}° et ${w}° : ces alternes-internes sont égaux.` : `${v}° et ${w}° : ces alternes-internes sont différents.`)];
    return { ...LitKit._q(`${L} Les droites (d) et (e) sont parallèles. Vrai ou faux ?`, eq ? 'Vrai : angles égaux' : 'Faux : angles différents', [eq ? 'Faux : angles différents' : 'Vrai : angles égaux', 'Vrai : ça se voit', 'On ne peut pas savoir'], S[2].e), long: L, subs: S, figure: f };
  },
  c13() {
    const [a, b, c] = this._mix(['d', 'e', 'f', 'g', 'h', 'k']).slice(0, 3).map(x => `(${x})`), k = this._int(0, 3), P = 'Parallèles', R = 'Perpendiculaires', U = 'Ni l’un ni l’autre', X = 'On ne peut pas savoir', r = k === 1 ? R : P;
    const T = [`Les droites ${a} et ${b} sont perpendiculaires à la droite ${c}. Comment sont ${a} et ${b} ?`, `Les droites ${a} et ${b} sont parallèles. La droite ${c} est perpendiculaire à ${a}. Comment sont ${b} et ${c} ?`, `La droite ${a} est parallèle à ${c}. La droite ${b} est parallèle à ${c}. Comment sont ${a} et ${b} ?`, `Une droite ${c} coupe ${a} et ${b}. Elle forme deux angles correspondants de ${this._int(35, 145)}°. Comment sont ${a} et ${b} ?`];
    return LitKit._q(T[k], r, [P, R, U, X].filter(x => x !== r), ['Deux angles correspondants droits sont égaux : les droites sont parallèles.', 'Un angle droit a pour correspondant un angle droit.', 'Deux droites parallèles à une même droite sont parallèles.', 'Deux angles correspondants égaux : les droites sont parallèles.'][k]);
  },
  d13() {
    const g = this._p(['alt', 'cor', 'int', 'int']), p = this._pair(g); let s, v;
    const f = this._fit(() => { s = this._sec(); v = p[0][1] % 2 ? 180 - s : s; return this.para({ s, ...this._pose(), marks: [{ a: p[0], t: `${v}°` }, { a: p[1], t: '?' }], alt: this._altP(p, [`${v} degrés`, 'à trouver']) }); }), w = 180 - v, P = 'On veut que (d) et (e) soient parallèles. Combien doit mesurer l’angle « ? » ?';
    return { ...(g === 'int' ? this._deg(P, w, [v, 90, Math.abs(90 - v)], `Son voisin entre les droites doit mesurer ${v}° : 180 − ${v} = ${w}.`, 'Cherche d’abord l’alterne-interne de l’angle connu.') : this._deg(P, v, [w, 90, Math.abs(90 - v)], `Deux angles ${this.PAIR[g].toLowerCase()} doivent être égaux.`, `Ces deux angles sont ${this.PAIR[g].toLowerCase()}.`)), figure: f };
  },
  e13() {
    let v = this._int(31, 149); if (v === 90) v = 88; const d = this._p([1, 2, -1]), g = this._mix(['alternes-internes', 'correspondants']);
    return LitKit._q('Une sécante coupe (d) et (e). Quelle information prouve que (d) et (e) sont parallèles ?', `Deux angles ${g[0]} de ${v}°`, [`Deux angles ${g[1]} de ${v}° et ${v + d}°`, `Deux angles opposés par le sommet de ${v}°`, `Deux angles adjacents de ${v}° et ${180 - v}°`], `Deux angles ${g[0]} égaux prouvent que les droites sont parallèles.`);
  },

  // ---------- an14 : somme des angles, points alignés ----------
  // Triangle [n0 n1 n2] (angles p en n0 et r en n2) et point n3 sur la droite (n0 n1), après n1 ; len = distance de n1 à n3
  _ext(n, p, r, o) { const q = 180 - p - r, s = d => Math.sin(d * Math.PI / 180), b = 10, c = b * s(r) / s(q), a = b * s(p) / s(q), P = { [n[0]]: [0, 0], [n[1]]: [c, 0], [n[2]]: this._at([0, 0], p, b), [n[3]]: [c + (o.iso ? a : 5), 0] }, G = { c: 'gs gn' };
    return this.fig({ pts: P, segs: [[n[0], n[1], G], [n[0], n[2], G], [n[1], n[2], { ...G, k: o.iso ? 1 : 0 }], [n[1], n[3], o.iso ? { ...G, k: 1 } : {}], ...(o.iso ? [[n[2], n[3], G]] : [])], arcs: [{ v: n[0], from: 0, to: p, t: `${p}°` }, { v: n[2], from: 180 + p, to: 180 + p + r, t: `${r}°` }, ...(o.iso ? [{ v: n[3], from: 180 - (180 - (180 - q)) / 2, to: 180, t: '?', c: 'gab' }] : [{ v: n[1], from: 0, to: 180 - q, t: '?', c: 'gab' }])], bw: 240, bh: 120, own: true, ...o, info: { p, r } }); },
  a14() {
    let n, p, r; const f = this._fit(() => { n = this._names(4); p = this._int(30, 80); r = this._int(30, 85); if (p === r) r += 3; if (p + r === 90) r += 4; return this._ext(n, p, r, { flip: Math.random() < 0.5, rot: this._p([0, 0, 180, 12, -12]), alt: `Triangle ${n[0]}${n[1]}${n[2]}. Le point ${n[3]} est sur la droite (${n[0]}${n[1]}), après ${n[1]}. L’angle de sommet ${n[0]} mesure ${p} degrés, celui de sommet ${n[2]} mesure ${r} degrés. On cherche l’angle ${n[2]}${n[1]}${n[3]}.` }); }), [A, B, C, D] = n, q = 180 - p - r;
    return { ...this._deg(`Les points ${A}, ${B} et ${D} sont alignés. Combien mesure l’angle ${C}${B}${D} ?`, 180 - q, [q, 180 - p, 180 - r], `L’angle ${A}${B}${C} : 180 − ${p} − ${r} = ${q}. L’angle ${C}${B}${D} : 180 − ${q} = ${180 - q}.`, `Calcule d’abord l’angle ${A}${B}${C}.`), figure: f };
  },
  b14() {
    let n, p, r; const f = this._fit(() => { n = this._names(4); for (;;) { p = this._int(34, 80); r = this._int(30, 80); const q = 180 - p - r; if (q % 2 === 0 && q >= 50 && q <= 112 && q !== 90 && p !== r) break; } return this._ext(n, p, r, { iso: true, flip: Math.random() < 0.5, bh: 104, alt: `Triangle ${n[0]}${n[1]}${n[2]} et triangle ${n[1]}${n[2]}${n[3]}, isocèle en ${n[1]}. Les points ${n[0]}, ${n[1]} et ${n[3]} sont alignés. L’angle de sommet ${n[0]} mesure ${p} degrés, l’angle ${n[0]}${n[2]}${n[1]} mesure ${r} degrés.` }); }), [A, B, C, D] = n, q = 180 - p - r, e = 180 - q, b = q / 2;
    const L = `Les points ${A}, ${B} et ${D} sont alignés. Le triangle ${B}${C}${D} est isocèle en ${B}.`, S = [this._stepDeg(`Combien mesure l’angle ${A}${B}${C} ?`, q, [180 - p, 180 - r, p + r], `180 − ${p} − ${r} = ${q}`, `Utilise la somme des angles du triangle ${A}${B}${C}.`), this._stepDeg(`Combien mesure l’angle ${C}${B}${D} ?`, e, [q, 90, e / 2], `180 − ${q} = ${e}`, `Les points ${A}, ${B} et ${D} sont alignés.`), this._stepDeg(`Combien mesure l’angle ${B}${D}${C} ?`, b, [e, q, e / 2], `180 − ${e} = ${q}, puis ${q} ÷ 2 = ${b}`, `Les angles à la base [${C}${D}] sont égaux.`)];
    return { ...this._deg(`${L} Combien mesure l’angle ${B}${D}${C} ?`, b, [e, q, e / 2], S[2].e, ''), write: undefined, long: L, subs: S, figure: f };
  },
  // Trois angles côte à côte : alignés ou non ?
  c14() {
    let n, l, T; const f = this._fit(() => { n = this._names(5); const ok = Math.random() < 0.45; T = ok ? 180 : 180 + this._p([-4, -3, -2, -1, 1, 2, 3, 4]); do { l = [this._int(36, 85), this._int(36, 85)]; l.push(T - l[0] - l[1]); } while (l[2] < 36 || l[2] > 95 || new Set(l).size < 3); const [A, V, C, D, E] = n; return this.rays(V, [[A, 0, 100], [D, l[0], 90], [E, l[0] + l[1], 90], [C, T, 100]], { bw: 230, bh: 118, rot: this._p([0, 0, 10, -10, 180]), arcs: [{ from: 0, to: l[0], t: `${l[0]}°` }, { from: l[0], to: l[0] + l[1], t: `${l[1]}°`, c: 'gab' }, { from: l[0] + l[1], to: T, t: `${l[2]}°` }], info: { l }, alt: `Quatre demi-droites d’origine ${V}, passant par ${A}, ${D}, ${E} et ${C}. Trois angles côte à côte : ${l.join(', ')} degrés.` }); }), o = T === 180 ? this._mix([178, 179, 181, 182]).slice(0, 2) : [T, T > 180 ? T - 2 * (T - 180) : T + 2 * (180 - T)];
    const N = x => `Faux : la somme est ${x}°`, Y = 'Vrai : la somme est 180°', X = 'On ne peut pas savoir', [A, V, C] = n;
    return { ...LitKit._q(`Les points ${A}, ${V} et ${C} sont alignés. Vrai ou faux ?`, T === 180 ? Y : N(T), T === 180 ? [N(o[0]), N(o[1]), X] : [Y, N(o[1]), X], `${l.join(' + ')} = ${T}`), figure: f };
  },
  // Un triangle et un carré (ou deux triangles) posés sur une droite
  d14() {
    let n, L, R, v; const f = this._fit(() => { n = this._names(6); v = this._int(34, 72); if (v === 60) v = 58; L = Math.random() < 0.5; R = Math.random() < 0.6; if (!R) L = false; const a = L ? 60 : v, b = R ? 90 : 60, [A, B, C, D, E, F] = n, G = { c: 'gs gn' }, dl = 5 / Math.cos(a * Math.PI / 180), P = { [A]: [-10, 0], [B]: [0, 0], [C]: [10, 0], [D]: this._at([0, 0], 180 - a, dl), [F]: this._at([0, 0], b, 10) }; if (R) P[E] = [10, 10];
      return this.fig({ pts: P, segs: [[A, B, G], [B, C, G], [A, D, G], [D, B, G], [B, F, G], ...(R ? [[F, E, G], [E, C, G]] : [[F, C, G]])], arcs: [{ v: B, from: b, to: 180 - a, t: '?', c: 'gab', r: 26 }, ...(L ? [] : [{ v: A, from: 0, to: a, t: `${v}°` }])], right: R ? [{ v: B, from: 0 }] : [], flip: Math.random() < 0.5, bw: 220, bh: 124, info: { L, R, v }, alt: `Les points ${A}, ${B} et ${C} sont alignés. Triangle ${A}${B}${D} d’un côté, ${R ? `carré ${B}${C}${E}${F}` : `triangle équilatéral ${B}${C}${F}`} de l’autre. On cherche l’angle ${D}${B}${F}.` }); }), [A, B, C, D, E, F] = n, a = L ? 60 : v, b = R ? 90 : 60, x = 180 - a - b;
    return { ...this._deg(`Les points ${A}, ${B} et ${C} sont alignés. ${L ? `Le triangle ${A}${B}${D} est équilatéral` : `Le triangle ${A}${B}${D} est isocèle en ${D}`} et ${R ? `${B}${C}${E}${F} est un carré` : `le triangle ${B}${C}${F} est équilatéral`}. Combien mesure l’angle ${D}${B}${F} ?`, x, [180 - a, 180 - b, a + b], `L’angle ${A}${B}${D} mesure ${a}°, l’angle ${C}${B}${F} mesure ${b}° : 180 − ${a} − ${b} = ${x}.`, 'Les trois angles de sommet ' + B + ' forment un angle plat.'), figure: f };
  },
  // Triangle coupé par une parallèle à un côté
  e14() {
    let n, p, q; const f = this._fit(() => { n = this._names(5); p = this._int(38, 78); q = this._int(36, 78); if (p === q || p + q < 85) q = p > 60 ? 45 : 70; const [A, B, C, M, N] = n, s = d => Math.sin(d * Math.PI / 180), ab = 10 * s(q) / s(180 - p - q), T = [ab * Math.cos(p * Math.PI / 180), ab * s(p)], z = 0.52, on = X => [T[0] + z * (X[0] - T[0]), T[1] + z * (X[1] - T[1])], P = { [B]: [0, 0], [C]: [10, 0], [A]: T, [M]: on([0, 0]), [N]: on([10, 0]) }, G = { c: 'gs gn' }; return this.fig({ pts: P, segs: [[A, B, G], [B, C, G], [C, A, G], [M, N, G]], arcs: [{ v: M, from: 0, to: p, t: `${p}°` }, { v: A, from: 180 + p, to: 360 - q, t: `${180 - p - q}°` }, { v: C, from: 180 - q, to: 180, t: '?', c: 'gab' }], own: true, bw: 230, bh: 150, flip: Math.random() < 0.5, rot: this._p([0, 0, 180]), info: { p, top: 180 - p - q }, alt: `Triangle ${A}${B}${C}. ${M} est sur [${A}${B}], ${N} est sur [${A}${C}]. L’angle ${A}${M}${N} mesure ${p} degrés, l’angle ${M}${A}${N} mesure ${180 - p - q} degrés.` }); }), [A, B, C, M, N] = n, t = 180 - p - q;
    return { ...this._deg(`Les droites (${M}${N}) et (${B}${C}) sont parallèles. Combien mesure l’angle ${A}${C}${B} ?`, q, [p, 180 - p, 180 - t], `L’angle ${A}${B}${C} mesure ${p}° (angles correspondants) : 180 − ${p} − ${t} = ${q}.`, `L’angle ${A}${B}${C} mesure aussi ${p}°.`), figure: f };
  },

  // ---------- an15 : le triangle est-il constructible ? ----------
  /* Trois baguettes : la plus longue c posée, a et b à chaque bout. Les arcs se croisent, se touchent sur la base, ou non. */
  sticks(a, b, c, o = {}) {
    const n = o.n || ['A', 'B', 'C'], ok = a + b > c, d = v => v * 180 / Math.PI, x = (a * a + c * c - b * b) / (2 * c), y = ok ? Math.sqrt(a * a - x * x) : 0, U = v => (o.plain ? undefined : `${v} cm`), g = ok ? d(Math.atan2(y, x)) : 0, h = ok ? d(Math.atan2(y, c - x)) : 0;
    const pts = { [n[0]]: [0, 0], [n[1]]: [c, 0], ...(ok ? { [n[2]]: [x, y] } : {}) }, near = a + b === c, up = 32, P = this._at([0, 0], up, a), Q = this._at([c, 0], 180 - up, b);
    return this.fig({ pts, segs: [[n[0], n[1], { c: 'gs gn', t: U(c) }], ...(ok ? [[n[0], n[2], { c: 'gh', t: U(a) }], [n[2], n[1], { c: 'gh', t: U(b) }]] : [[n[0], P, { c: 'gh', t: U(a) }], [n[1], Q, { c: 'gh', t: U(b) }]])], curves: ok ? [{ v: n[0], from: Math.max(-10, g - 16), to: g + 16, len: a }, { v: n[1], from: 180 - h - 16, to: Math.min(190, 180 - h + 16), len: b }] : [{ v: n[0], from: -14, to: 60, len: a }, { v: n[1], from: 120, to: 194, len: b }], dots: ok ? [] : [n[0], n[1]], bw: 225, bh: 112, ...o, info: { a, b, c }, alt: o.alt || `Côté le plus long : ${c} centimètres. Un arc de rayon ${a} centimètres à un bout, un arc de rayon ${b} centimètres à l’autre bout. ${ok ? 'Les deux arcs se coupent.' : near ? 'Les deux arcs se touchent sur le côté.' : 'Les deux arcs ne se coupent pas.'}` });
  },
  // Trois longueurs : k = 0 triangle, 1 trop court, 2 alignés
  _three15(k) { for (;;) { const a = this._int(2, 12), b = this._int(2, 12), c = k === 0 ? a + b - this._int(1, 4) : k === 1 ? a + b + this._int(1, 4) : a + b; if (a !== b && c > Math.max(a, b)) return [a, b, c]; } },
  RES15: ['Un triangle', 'Deux morceaux trop courts', 'Trois points alignés', 'On ne peut pas savoir'],
  THING15: ['trois baguettes', 'trois pailles', 'trois morceaux de bois', 'trois bandes de carton', 'trois tiges'],
  a15() {
    const k = this._p([0, 0, 0, 1, 1, 2]), l = this._three15(k), [x, y, z] = this._mix(l), [a, b, c] = l;
    return LitKit._q(`On veut former un triangle avec ${this._p(this.THING15)} de ${x} cm, ${y} cm et ${z} cm. Quel est le résultat ?`, this.RES15[k], this.RES15.filter((_, i) => i !== k), `${a} + ${b} = ${a + b}, ${k === 0 ? 'c’est plus que' : k === 1 ? 'c’est moins que' : 'c’est égal à'} ${c}.`);
  },
  b15() {
    const k = this._p([0, 0, 1, 1, 2]), l = this._three15(k), [x, y, z] = this._mix(l), [a, b, c] = l, L = `Trois longueurs : ${x} cm, ${y} cm et ${z} cm.`, s = a + b, R = ['Oui', 'Non, c’est trop court', 'Non, les points sont alignés', 'On ne peut pas savoir'];
    const S = [this._stepCm('Quelle est la plus grande longueur ?', c, [a, b, s], `${c} est le plus grand des trois nombres.`, 'Compare les trois nombres.'), this._stepCm('Quelle est la somme des deux autres ?', s, [a + c, b + c, s + 1], `${a} + ${b} = ${s}`, 'Ajoute les deux plus petites.'), this._step('Peut-on construire ce triangle ?', R[k], R.filter((_, i) => i !== k), `${s} est ${['plus grand que', 'plus petit que', 'égal à'][k]} ${c}.`)];
    return { ...LitKit._q(`${L} Peut-on construire ce triangle ?`, R[k], R.filter((_, i) => i !== k), `${a} + ${b} = ${s} : c’est ${['plus grand que', 'plus petit que', 'égal à'][k]} ${c}.`), long: L, subs: S };
  },
  c15() {
    const yes = Math.random() < 0.55, t = k => this._three15(k), s = l => `${this._mix(l).join(' ; ')}`, r = t(yes ? 0 : 1), W = yes ? [t(1), t(2), t(1)] : [t(0), t(0), t(0)], key = l => [...l].sort((a, b) => a - b).join(); if (new Set([r, ...W].map(key)).size < 4) return this.c15();
    return LitKit._q(yes ? 'Avec quelles longueurs, en centimètres, peut-on construire un triangle ?' : 'Avec quelles longueurs, en centimètres, est-il impossible de construire un triangle ?', s(r), W.map(s), `${r[0]} + ${r[1]} = ${r[0] + r[1]}, c’est ${yes ? 'plus' : 'moins'} que ${r[2]}.`);
  },
  d15() {
    const [A, B, C] = this._names(3), a = this._int(4, 9), b = a + this._int(2, 5), v = this._p([b - a + 1, b, a + b - 1, a + b - 2].filter(x => x > b - a && x < a + b)), W = this._mix([a + b, a + b + 2, b - a, a + b + 5, Math.max(1, b - a - 1)]); const w = [...new Set(W)].filter(x => x !== v).slice(0, 3);
    const big = Math.max(v, b), rest = big === v ? [a, b] : [a, v];
    return LitKit._q(`Dans un triangle ${A}${B}${C}, ${A}${B} = ${a} cm et ${A}${C} = ${b} cm. Quelle longueur est possible pour [${B}${C}] ?`, `${v} cm`, w.map(x => `${x} cm`), `Le plus grand côté mesure ${big} cm, et ${rest[0]} + ${rest[1]} = ${rest[0] + rest[1]}, c’est plus que ${big}.`);
  },
  e15() {
    const a = this._int(3, 9), b = a + this._int(1, 6), up = Math.random() < 0.6, v = up ? a + b - 1 : b - a + 1, T = this._p(['baguettes', 'pailles', 'tiges']);
    return this._cm(`Deux ${T} mesurent ${a} cm et ${b} cm. La troisième mesure un nombre entier de centimètres. Quelle est la ${up ? 'plus grande' : 'plus petite'} longueur possible pour former un triangle ?`, v, up ? [a + b, a + b + 1, b] : [b - a, 1, a], up ? `${a} + ${b} = ${a + b} : la troisième doit mesurer moins de ${a + b} cm.` : `${a} + ${v - 1} = ${b} : les points seraient alignés. Il faut un centimètre de plus.`, up ? 'Le grand côté doit être plus petit que la somme des deux autres.' : `Le grand côté mesure ${b} cm.`);
  }
});
for (const kind of [11, 12, 13, 14, 15].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'ang', make() { return AngKit.question(kind); } });
