/* ===== 2 · DATA JEUX « LE JARDIN DE TIKI » (6e), « TOUCHE LA HAUTEUR » (5e), « COMBIEN DE FOIS ? » (4e) et « ASSEMBLE LE SOLIDE » (3e) =====
   « Le jardin de Tiki » : toucher des carreaux de 1 m de côté pour obtenir une aire et un périmètre donnés. Aucun DOM.
   Un jardin = liste de carreaux [x, y]. Une manche : { a: aire en m², p: périmètre en m, why: ce que la manche fait remarquer }. */
const AireGames = {
  NEXT: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  _set(C) { return new Set(C.map(c => c.join())); },
  perim(C) { const S = this._set(C); return C.reduce((s, [x, y]) => s + this.NEXT.filter(([a, b]) => !S.has(`${x + a},${y + b}`)).length, 0); },
  // Carreaux de S atteints depuis un carreau, côté contre côté
  _reach(S, from, ok) { const seen = new Set([from]), todo = [from]; while (todo.length) { const [x, y] = todo.pop().split(',').map(Number); for (const [a, b] of this.NEXT) { const k = `${x + a},${y + b}`; if (!seen.has(k) && ok(k)) { seen.add(k); todo.push(k); } } } return seen.size; },
  joined(C) { const S = this._set(C); return C.length > 0 && this._reach(S, C[0].join(), k => S.has(k)) === C.length; },
  // Trou : une case vide que l'extérieur n'atteint pas (cases du plateau et tour du plateau)
  hole(C) { const { COLS: w, ROWS: h } = CONFIG.AIRE_GAMES, S = this._set(C); return this._reach(S, '-1,-1', k => { const [x, y] = k.split(',').map(Number); return x >= -1 && y >= -1 && x <= w && y <= h && !S.has(k); }) !== (w + 2) * (h + 2) - C.length; },
  check(t, C) {
    const a = C.length, p = this.perim(C); if (!this.joined(C)) return { ok: false, why: 'Ton jardin est en plusieurs morceaux. Les carreaux doivent se toucher par un côté.' };
    if (this.hole(C)) return { ok: false, why: 'Ton jardin a un trou. Remplis-le, ou change de forme.' };
    const okA = a === t.a, okP = p === t.p; if (okA && okP) return { ok: true, why: t.why };
    return { ok: false, why: `Ton jardin : aire ${a} m², périmètre ${p} m. ${okA ? `L’aire est juste. Change la forme pour ${p > t.p ? 'raccourcir' : 'allonger'} le contour.` : okP ? 'Le périmètre est juste, pas l’aire.' : 'L’aire et le périmètre sont à changer.'}` };
  },
  // Un jardin au hasard qui convient (compact pour un petit périmètre, étalé pour un grand)
  solve(t) {
    const { COLS: w, ROWS: h } = CONFIG.AIRE_GAMES, low = 2 * Math.ceil(2 * Math.sqrt(t.a)), tight = t.p - low < (2 * t.a + 2 - low) / 2;
    for (let i = 0; i < 6000; i++) {
      const C = [[LitKit._int(0, w - 1), LitKit._int(0, h - 1)]], S = this._set(C);
      while (C.length < t.a) { const E = []; for (const [x, y] of C) for (const [a, b] of this.NEXT) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < w && Y < h && !S.has(`${X},${Y}`)) E.push([X, Y, this.NEXT.filter(([c, d]) => S.has(`${X + c},${Y + d}`)).length]); }
        const best = (tight ? Math.max : Math.min)(...E.map(e => e[2])), L = Math.random() < 0.8 ? E.filter(e => e[2] === best) : E, [X, Y] = LitKit._p(L); C.push([X, Y]); S.add(`${X},${Y}`); }
      if (this.perim(C) === t.p && !this.hole(C)) return C;
    }
    return null;
  },
  low(a) { return 2 * Math.ceil(2 * Math.sqrt(a)); },   // plus petit périmètre possible avec a carreaux
  // Cinq manches : un rectangle ; la même aire, contour plus long ; le même périmètre, aire plus grande ; puis deux jardins au choix
  rounds() {
    const a = LitKit._p([4, 6]), p = this.low(a), p2 = p + 2 * LitKit._int(1, a === 4 ? 1 : 2), more = []; let b = a + 1; while (this.low(b + 1) <= p2 && b < 9 && Math.random() < 0.7) b++;
    while (more.length < 2) { const x = LitKit._int(7, 10), y = this.low(x) + 2 * LitKit._int(more.length ? 0 : 1, 3); if (y <= 2 * x && ![...more.map(m => m.a), b].includes(x)) more.push({ a: x, p: y, why: 'L’aire compte les carreaux, le périmètre mesure le contour.' }); }
    return [{ a, p, why: 'Des carreaux bien serrés donnent un contour court.' }, { a, p: p2, why: `Même aire qu’avant, mais un périmètre plus grand : ${p2} m au lieu de ${p} m.` }, { a: b, p: p2, why: `Même périmètre qu’avant, mais une aire plus grande : ${b} m² au lieu de ${a} m².` }, ...more];
  }
};
// « Touche la hauteur » : un triangle ou un parallélogramme, une base en couleur, trois segments numérotés qui partent du sommet opposé
// Manche : { kind: 'in' | 'right' | 'out' (triangles) | 'par', b, h, c, x, rot, flip, top: sommet, cands: [{ to: abscisse sur la base, k: 'h' hauteur | 's' côté | 'x' autre }] mélangés }
const HeightGames = {
  KINDS: ['in', 'par', 'right', 'out', 'par', 'in'], ROT: [0, 90, 180, -90, 25, -30, 155, -120],
  make(kind, first) {
    const A = AireKit, C = CONFIG.AIRE_GAMES;
    for (let i = 0; i < 400; i++) {
      const T = kind === 'par' ? A._par() : A._tri(kind);
      const { b, h, x } = T, far = Math.max(b, x, b + (kind === 'par' ? x : 0)) - Math.min(0, x), feet = kind === 'in' ? [[x, 'h'], [0, 's'], b - x > 1.1 * h ? [x + (b - x) / 2, 'x'] : [b, 's']] : kind === 'par' ? [[x, 'h'], [0, 's'], [b, 'x']] : kind === 'right' ? [[0, 'h'], [b / 2, 'x'], [b, 's']] : [[x, 'h'], [0, 's'], [b, 's']];
      if (far > 2.4 * h || far < 0.7 * h || feet.slice(1).some(f => Math.abs(f[0] - feet[0][0]) < C.LEAN * h)) continue;
      const g = { kind, b, h, c: T.c, x, u: A._p(['cm', 'm']), rot: first ? 0 : A._p(this.ROT), flip: Math.random() < 0.5, cands: A._mix(feet).map(([to, k]) => ({ to, k })) }, tag = this.tags(this.figure(g)); if (this.measured(g).geo.tight) continue;   // place pour écrire les mesures
      if (tag.every((p, m) => tag.every((q, n) => n <= m || Math.hypot(p[0] - q[0], p[1] - q[1]) >= C.GAP))) return g;
    }
    return this.make(kind === 'par' ? 'par' : 'in', first);
  },
  rounds() { return this.KINDS.map((k, i) => this.make(k, i === 0)); },
  _size: { bw: 220, bh: 160 },
  tags(fig) { return fig.geo.px.lines.slice(-3).map(([a, b]) => [a[0] + (b[0] - a[0]) * 0.72, a[1] + (b[1] - a[1]) * 0.72]); },
  // Avant la réponse : base en couleur et trois segments ; `pick` : segment touché
  figure(g, pick = -1) {
    const top = [g.x, -g.h], poly = g.kind === 'par' ? [[0, 0], top, [g.b + g.x, -g.h], [g.b, 0]] : [[0, 0], top, [g.b, 0]], good = g.cands.findIndex(c => c.k === 'h'), over = pick >= 0;
    const f = AireKit.lay({ poly, air: 11, rot: g.rot, flip: g.flip, ...this._size, segs: [...(g.kind === 'out' ? [{ a: [0, 0], b: [g.x, 0], c: 'gd' }] : []), { a: [0, 0], b: [g.b, 0], c: 'gb' }, ...g.cands.map((c, i) => ({ a: top, b: [c.to, 0], c: 'gq' + (over && i === good ? ' ok' : over && i === pick ? ' ko' : '') }))], sq: over ? [[[g.x, 0], [g.x > 0 && g.kind !== 'right' ? 0 : g.b, 0], top]] : [], alt: `${g.kind === 'par' ? 'Parallélogramme' : 'Triangle'}, base en orange, trois segments numérotés.` });
    this.tags(f).forEach(([x, y], i) => { const r = v => Math.round(v * 10) / 10; f.geo.els.push({ c: 'gn2', d: `M${r(x - 12)} ${r(y)}a12 12 0 1 1 24 0a12 12 0 1 1 -24 0z` }, { t: String(i + 1), x: r(x), y: r(y + 6), a: 'middle' }); }); return f;
  },
  // Avec les mesures, pour choisir le calcul
  measured(g) { const o = { ...g, side: true, ...this._size }; return g.kind === 'par' ? AireKit.parFig(o) : AireKit.triFig(o); },
  // Segment le plus proche du doigt (coordonnées du dessin)
  touch(g, x, y) {
    const d = this.figure(g).geo.px.lines.slice(-3).map(([a, b]) => { const u = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((x - a[0]) * u[0] + (y - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2))); return Math.hypot(x - a[0] - t * u[0], y - a[1] - t * u[1]); }), i = d.indexOf(Math.min(...d));
    return d[i] <= CONFIG.AIRE_GAMES.NEAR ? i : -1;
  },
  why(g, i) {
    const k = g.cands[i].k; if (k === 'h') return g.kind === 'right' ? 'Il est perpendiculaire à la base. Ici, la hauteur est un côté du triangle.' : g.kind === 'out' ? 'Il est perpendiculaire à la base prolongée. La hauteur est en dehors du triangle.' : 'Il est perpendiculaire à la base.';
    return k === 's' ? 'Ce segment est un côté : il n’est pas perpendiculaire à la base.' : 'Ce segment part du bon sommet, mais il n’est pas perpendiculaire à la base.';
  },
  calcs(g) { const v = x => AireKit._v(x), b = v(g.b), h = v(g.h), c = v(g.c), P = g.kind === 'par', l = P ? [`${b} × ${h}`, `${b} × ${h} ÷ 2`, `${b} × ${c}`, `2 × (${b} + ${c})`] : [`${b} × ${h} ÷ 2`, `${b} × ${h}`, `${b} × ${c} ÷ 2`, `${c} × ${h} ÷ 2`], good = l[0], S = AireKit._r(g.b * g.h / (P ? 1 : 2)); return { list: AireKit._mix(l), good, why: `Aire : ${good} = ${v(S)}, en ${g.u}².` }; }
};
// « Combien de fois ? » (4e) : prévoir combien de petits récipients pleins remplissent le grand.
// Manche : { kind, n: nombre de fois, small et big: { k: dessin de AireKit.vessel, w, h, d: dimensions, name, txt: [lignes] }, ask, why, list: 4 choix }
const FillGames = {
  KINDS: ['coneCyl', 'cube', 'cylR', 'pyrBox', 'coneTall', 'coneBig'],
  make(kind) {
    const A = AireKit, r = A._int(2, 5), h = A._int(r + 3, 3 * r + 2), c = A._int(2, 6), u = 'cm', cy = (r, h) => ({ k: 'cyl', w: 2 * r, h, d: 2 * r, v: 3 * r * r * h, name: 'cylindre', txt: [`rayon ${r} ${u}`, `hauteur ${h} ${u}`] }), co = (r, h) => ({ ...cy(r, h), k: 'cone', v: r * r * h, name: 'cône' }), cu = c => ({ k: 'box', w: c, h: c, d: c, v: c ** 3, name: 'cube', txt: [`arête ${c} ${u}`] });
    const L = A._int(4, 8), l = A._int(3, L), H = A._int(4, 10), px = (k, name, m) => ({ k, w: L, h: H, d: l, v: L * l * H * m, name, txt: [`base ${L} × ${l} ${u}`, `hauteur ${H} ${u}`] }), t = A._p([2, 3]);
    const g = { coneCyl: () => [co(r, h), cy(r, h), [2, 4, 6], 'Même base et même hauteur : le volume du cône est le tiers de celui du cylindre.'],
      pyrBox: () => [px('pyr', 'pyramide', 1), px('box', 'pavé droit', 3), [2, 4, 6], 'Même base et même hauteur : le volume de la pyramide est le tiers de celui du pavé.'],
      cube: () => [cu(c), cu(t * c), t === 2 ? [2, 4, 16] : [3, 9, 81], `L’arête est multipliée par ${t}, donc le volume est multiplié par ${t}³ = ${t ** 3}.`],
      cylR: () => [cy(r, h), cy(t * r, h), t === 2 ? [2, 3, 8] : [3, 6, 27], `Le rayon est multiplié par ${t}, donc l’aire de la base est multipliée par ${t}² = ${t * t}. La hauteur ne change pas.`],
      coneTall: () => [co(r, h), cy(r, t * h), t === 2 ? [2, 3, 5] : [3, 6, 27], `Trois cônes remplissent un cylindre de ${h} ${u} de haut. Ici, la hauteur est multipliée par ${t} : 3 × ${t} = ${3 * t}.`],
      coneBig: () => [cy(r, h), cy(2 * r, 2 * h), [2, 4, 16], 'Toutes les longueurs sont multipliées par 2, donc le volume est multiplié par 2³ = 8.'] }[kind](), [small, big, wrong, why] = g, n = big.v / small.v;
    return { kind, n, small, big, why, ask: `Combien de fois faut-il verser le petit ${small.name === 'pyramide' ? 'récipient (une pyramide)' : `récipient (un ${small.name})`} pour remplir le grand (un ${big.name}) ?`, list: [n, ...wrong].sort((a, b) => a - b) };
  },
  rounds() { return this.KINDS.map(k => this.make(k)); },
  // done : nombre de petits récipients déjà versés
  figure(g, done = 0) {
    const A = AireKit, wide = o => o.w + (o.k === 'box' || o.k === 'pyr' ? o.d * A.DEPTH[0] : 0), tall = o => o.h + (o.k === 'box' || o.k === 'pyr' ? o.d * A.DEPTH[1] : o.w * 0.13), low = g.big.k === 'cyl' ? g.big.w * 0.13 : 0, s = Math.min(130 / wide(g.big), 124 / tall(g.big)), B = Math.round(tall(g.big) * s) + 8, D = B + Math.round(low * s) + 20, one = (o, x, lv) => [...A.vessel(o.k, x, B, o.w * s, o.h * s, o.d * s, lv), ...o.txt.map((t, i) => ({ t, x, y: D + 18 * i, a: 'middle' }))];
    return { m: 'draw', geo: { W: 300, H: D + 6 + 18 * (g.big.txt.length - 1), els: [...one(g.small, 74, 1), ...one(g.big, 222, done / g.n)], alt: `Petit récipient, plein : ${g.small.name}, ${g.small.txt.join(', ')}. Grand récipient : ${g.big.name}, ${g.big.txt.join(', ')}.` } };
  }
};
// « Assemble le solide » (3e) : choisir deux morceaux, et dire s'il faut ajouter ou retirer
// Manche : { kind: clé de AireKit.SOLIDS, d: dimensions, u, a, b: les deux morceaux, op: '+' | '−', A, B, V: volumes divisés par π }
const BuildGames = {
  PIECES: ['cylindre', 'cône', 'demi-boule', 'boule'],
  rounds() { return ['silo', ...LitKit._mix(['creux', 'gelule', 'mortier', 'glace', LitKit._p(['toupie', 'fusee'])])]; },
  make(kind) { const S = AireKit.SOLIDS[kind], d = AireKit.dims(kind), [A, B] = AireKit._two(kind, d); return { kind, d, u: AireKit._p(['cm', 'dm', 'm']), a: S.a, b: S.b, op: S.op, A, B, V: S.op === '+' ? A + B : A - B }; },
  figure(g) { return AireKit.solidFig(g.kind, g.d, g.u, { bh: 118 }); },
  // L'ordre ne compte pas pour une somme
  right(g, a, op, b) { return op === g.op && (a === g.a && b === g.b || op === '+' && a === g.b && b === g.a); },
  // Erreur nommée quand elle est reconnue ; sinon la description du solide
  tip(g, a, op, b) {
    const P = [a, b]; if (g.kind === 'gelule' && P.includes('demi-boule')) return 'Il y a deux demi-boules : ensemble, elles forment une boule.';
    if (/silo|glace|mortier/.test(g.kind) && P.includes('boule')) return 'Il n’y a que la moitié d’une boule.';
    if (op !== g.op && P.includes(g.a) && P.includes(g.b)) return g.op === '−' ? 'Le solide est creusé : il faut retirer.' : 'Les morceaux sont collés : il faut ajouter.';
    if (op === '−' && a === g.b && b === g.a) return 'On retire le creux du cylindre, pas l’inverse.';
    return 'Regarde chaque partie : quelle est sa forme ?';
  },
  sum(g) { const v = x => AireKit._v(x) + 'π', N = s => s[0].toUpperCase() + s.slice(1), S = [`${g.kind === 'toupie' ? 'Premier cône' : N(g.a)} : ${v(g.A)}`, `${g.kind === 'toupie' ? 'Deuxième cône' : N(g.b)} : ${v(g.B)}`]; return `${S.join('. ')}. ${v(g.A)} ${g.op} ${v(g.B)} = ${v(g.V)}. Le volume est ${v(g.V)} ${g.u}³.`; }
};
