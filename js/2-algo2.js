/* ===== 2 · DATA QUESTIONS « SCRATCH ET ALGORITHMES » : blocs Scratch, moteur de tracé, et questions de 5e (sc6 à sc11). Aucun DOM. Complète AlgoKit. Notes : docs/contenu/scratch_algorithmes_lot2.md =====
   Programme = liste de blocs. 'a50' avancer de 50 pas ; 'g90' tourner ↺ de 90 degrés ; 'd90' tourner ↻ ; 'x-100,50' aller à x : −100 y : 50 ; 'o90' s'orienter à 90 ; 'a?' nombre à trouver ;
   { r: 3, b: […] } répéter 3 fois (r: null = nombre à trouver) ; { ask: '…' } demander ; { say: expression } dire. Expression : nombre, 'r' (le bloc « réponse »), ['+', gauche, droite] (aussi '−' et '×'), null = place vide.
   Directions de Scratch : 0 haut, 90 droite, 180 bas, −90 gauche ; « tourner ↻ » ajoute. */
const ScrKit = {
  WAY: { 0: 'le haut', 90: 'la droite', 180: 'le bas', '-90': 'la gauche' }, START: { x: 0, y: 0, d: 90 },
  _r(v) { return Math.round(v * 100) / 100; },
  n(v) { return String(v).replace('-', '−'); },
  norm(d) { const v = ((d % 360) + 360) % 360; return v > 180 ? v - 360 : v; },
  way(d) { return this.WAY[this.norm(d)]; },
  pt(x, y) { return `(${this.n(x)} ; ${this.n(y)})`; },
  args(t) { return t.slice(1).split(',').map(v => (v === '?' ? null : +v)); },

  // ---------- Moteur de tracé ----------
  flat(prog) { return prog.flatMap((c, i) => (c.r ? Array.from({ length: c.r }, (_, k) => c.b.map((t, j) => ({ t, at: [i, j], k: k + 1 }))).flat() : [{ t: c, at: [i] }])); },
  size(prog) { return prog.reduce((n, c) => n + 1 + (c.r ? c.b.length : 0), 0); },
  // steps : état après chaque bloc ({ t, at, k, x, y, d, n : nombre de traits }) ; d n'est pas réduit (le dessin tourne dans le bon sens). « Aller à » place le lutin sans tracer
  run(prog, s = this.START) {
    let { x, y, d } = s; const steps = [], segs = [];
    for (const c of this.flat(prog)) {
      const k = c.t[0], v = this.args(c.t);
      if (k === 'a') { const a = d * Math.PI / 180, X = this._r(x + v[0] * Math.sin(a)), Y = this._r(y + v[0] * Math.cos(a)); segs.push([x, y, X, Y]); x = X; y = Y; } else if (k === 'g') d -= v[0]; else if (k === 'd') d += v[0]; else if (k === 'o') { let e = v[0] - d; e = ((e % 360) + 540) % 360 - 180; d += e; } else if (k === 'x') { x = v[0]; y = v[1]; }
      steps.push({ ...c, x, y, d, n: segs.length });
    }
    return { steps, segs, x, y, d: this.norm(d) };
  },
  total(prog) { return this.flat(prog).reduce((s, c) => s + (c.t[0] === 'a' ? this.args(c.t)[0] : 0), 0); },
  // Traits découpés en petits morceaux de 10 pas, sans ordre ni sens : deux programmes donnent la même figure si les morceaux sont les mêmes
  ink(segs) { const S = new Set(); for (const [a, b, c, d] of segs) { const n = Math.round(Math.hypot(c - a, d - b) / 10), p = i => `${Math.round(a + (c - a) * i / n)},${Math.round(b + (d - b) * i / n)}`; for (let i = 0; i < n; i++) S.add([p(i), p(i + 1)].sort().join('_')); } return S; },
  key(prog, s) { return [...this.ink(this.run(prog, s).segs)].sort().join(' '); },

  // ---------- Expressions ----------
  // Un texte écrit dans une bulle blanche commence par « " » : '"réponse'. Dans un calcul, Scratch le compte pour 0
  val(e, r) { if (e === 'r') return r; if (!Array.isArray(e)) return typeof e === 'string' ? e.slice(1) : e; const [a, b] = [1, 2].map(i => { const v = this.val(e[i], r); return typeof v === 'string' ? 0 : v; }); return a === null || b === null ? null : e[0] === '+' ? a + b : e[0] === '−' ? a - b : a * b; },
  full(e) { return Array.isArray(e) ? this.full(e[1]) && this.full(e[2]) : e !== null; },
  ex(e) { return e === null ? '<b>…</b>' : e === 'r' ? '<em>réponse</em>' : Array.isArray(e) ? `<i>${this.ex(e[1])} ${e[0]} ${this.ex(e[2])}</i>` : `<b>${typeof e === 'string' ? e.slice(1) : this.n(e)}</b>`; },
  // Calcul écrit sur une ligne ; r : ce qui remplace « réponse »
  text(e, r = 'réponse', inner) { if (e === 'r') return String(r); if (!Array.isArray(e)) return String(e); const s = `${this.text(e[1], r, e[0])} ${e[0]} ${this.text(e[2], r, e[0])}`; return inner === '×' && e[0] !== '×' ? `(${s})` : s; },

  // ---------- Blocs ----------
  words(t) { const v = t[0] === 's' ? [] : this.args(t).map(x => (x === null ? '…' : this.n(x))); return { a: `avancer de ${v[0]} pas`, g: `tourner ↺ de ${v[0]} degrés`, d: `tourner ↻ de ${v[0]} degrés`, o: `s’orienter à ${v[0]}`, x: `aller à x : ${v[0]} y : ${v[1]}` }[t[0]]; },
  line(c) { const v = c.say === undefined && !c.ask && !c.flag && c.r === undefined ? this.args(c).map(x => `<b>${x === null ? '…' : this.n(x)}</b>`) : []; if (c.flag) return ['ev', 'quand le drapeau est cliqué']; if (c.ask) return ['sen', `demander <b>${c.ask}</b> et attendre`]; if (c.say !== undefined) return ['loo', `dire ${this.ex(c.say)}`]; if (c.r !== undefined) return ['ctl', `répéter <b>${c.r === null ? '…' : c.r}</b> fois`]; return ['mvt', { a: `avancer de ${v[0]} pas`, g: `tourner ↺ de ${v[0]} degrés`, d: `tourner ↻ de ${v[0]} degrés`, o: `s’orienter à ${v[0]}`, x: `aller à x : ${v[0]} y : ${v[1]}` }[c[0]]]; },
  // num : les blocs sont numérotés ; flag: false = sans le bloc du drapeau
  code(prog, o = {}) { let n = 0; const row = (c, d) => { const [k, t] = this.line(c); return `<span class="sl s${k} d${d}">${o.num && !c.flag ? `<u>${++n}</u> ` : ''}${t}</span>`; }; return `<span class="scr">${[...(o.flag === false ? [] : [row({ flag: 1 }, 0)]), ...prog.flatMap(c => [row(c, 0), ...(c.b || []).map(t => row(t, 1))])].join('')}</span>`; },
  // Écriture courte : « avancer de 50 », « tourner ↺ 90° »
  short(t) { return t.replace(/<\/b> degrés/g, '°</b>').replace(/<\/b> pas/g, '</b>').replace(/(↺|↻) de /g, '$1 '); },
  // Deux programmes côte à côte
  duo(p, q) { const C = l => this.short(this.code(l, { flag: false })); return `<span class="scduo"><span><strong>Programme 1</strong>${C(p)}</span><span><strong>Programme 2</strong>${C(q)}</span></span>`; },
  ASK: { ask: 'Choisis un nombre' },
  talk(...says) { return [this.ASK, ...says.map(say => ({ say }))]; },
  // Trajet en mots : « vers la droite (60 pas), puis vers le haut (40 pas) »
  path(prog, s) { let d = (s || this.START).d; const out = []; for (const st of this.run(prog, s).steps) { if (st.t[0] === 'a') out.push(`vers ${this.way(d)} (${this.args(st.t)[0]} pas)`); d = st.d; } return out.join(', puis '); },

  // ---------- Dessins ----------
  box(segs, s = this.START) { const X = [s.x, ...segs.flatMap(l => [l[0], l[2]])], Y = [s.y, ...segs.flatMap(l => [l[1], l[3]])]; return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; },
  // Flèche du lutin, pointée dans la direction d ; k : taille
  arrow(X, Y, d, k = 9) { const a = d * Math.PI / 180, r = v => this._r(v), p = (u, v) => `${r(X + k * (u * Math.cos(a) - v * Math.sin(a)))} ${r(Y + k * (u * Math.sin(a) + v * Math.cos(a)))}`; return { c: 'sclu', d: `M${p(0, -1)}L${p(0.75, 0.8)}L${p(0, 0.4)}L${p(-0.75, 0.8)}z` }; },
  _path(segs, X, Y) { return segs.map(([a, b, c, d]) => `M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}`).join(''); },
  _grid(b, u, X, Y) { const [x0, y0, x1, y1] = b; let d = ''; for (let x = x0; x <= x1; x += u) d += `M${X(x)} ${Y(y0)}V${Y(y1)}`; for (let y = y0; y <= y1; y += u) d += `M${X(x0)} ${Y(y)}H${X(x1)}`; return { c: 'algr', d }; },
  // Tracé d'un programme sur quadrillage. o : u (pas par carreau), s (côté d'un carreau), start, turtle ('start', 'end' ou rien), min (largeur)
  fig(prog, o = {}) {
    const st = o.start || this.START, R = this.run(prog, st), u = o.u || 20, s = o.s || 18, b = this.box(R.segs, st), B = [b[0] - u, b[1] - u, b[2] + u, b[3] + u], w = (B[2] - B[0]) / u * s, H = (B[3] - B[1]) / u * s + 2, W = Math.max(o.min || 250, w + 2), m = (W - w) / 2, X = x => this._r(m + (x - B[0]) / u * s), Y = y => this._r(1 + (B[3] - y) / u * s);
    const els = [{ c: 'albg', d: `M${X(B[0])} 1H${X(B[2])}V${Y(B[1])}H${X(B[0])}z` }, this._grid(B, u, X, Y), { c: 'altr', d: this._path(R.segs, X, Y) }, { c: 'scdt', d: this._dot(X(st.x), Y(st.y)) }];
    if (o.turtle) els.push(o.turtle === 'end' ? this.arrow(X(R.x), Y(R.y), R.d) : this.arrow(X(st.x), Y(st.y), st.d));
    return { m: 'draw', geo: { W, H, els, alt: o.alt || `Tracé du lutin sur un quadrillage : ${this.path(prog, st)}. Un carreau mesure ${u} pas.`, info: { segs: R.segs, u } } };
  },
  _dot(X, Y, r = 4.5) { return `M${this._r(X - r)} ${Y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`; },
  // Quatre petits tracés A, B, C, D à la même échelle ; le point marque le départ
  minis(progs, o = {}) {
    const u = o.u || 20, L = progs.map(p => this.run(p).segs), bs = L.map(l => this.box(l)), span = (i, j) => Math.max(...bs.map(b => b[j] - b[i])) / u, N = progs.length, cw = this._r(304 / N), names = o.names || 'ABCD', top = 20, s = Math.min(N < 4 ? 17 : 13, (cw - 14) / Math.max(1, span(0, 2)), (o.h || 84) / Math.max(1, span(1, 3))), H = this._r(top + span(1, 3) * s + 14), els = [];
    L.forEach((l, i) => { const b = bs[i], w = (b[2] - b[0]) / u * s, h = (b[3] - b[1]) / u * s, x0 = 2 + i * cw + (cw - w) / 2, y0 = top + (H - top - h) / 2, X = x => this._r(x0 + (x - b[0]) / u * s), Y = y => this._r(y0 + (b[3] - y) / u * s), F = [b[0], b[1], b[2], b[3]];
      els.push({ c: 'scfr', d: `M${3 + i * cw} 1h${this._r(cw - 2)}v${this._r(H - 2)}h${this._r(2 - cw)}z` }, this._grid(F, u, X, Y), { c: 'altr', d: this._path(l, X, Y) }, { c: 'scdt', d: this._dot(X(0), Y(0), 4) }, { c: 'allt', t: names[i], x: 14 + i * cw, y: 17, a: 'middle' }); });
    return { m: 'draw', geo: { W: N * cw + 4, H, els, alt: `${N === 4 ? 'Quatre' : 'Deux'} tracés, à partir du point de départ. ${progs.map((p, i) => `Tracé ${names[i]} : ${this.path(p)}.`).join(' ')}`, info: { minis: L } } };
  },
  // Rose des directions ; on : direction mise en évidence
  rose(on) { const els = [], P = [[0, 0, -46, '0 : vers le haut'], [90, 50, 0, '90 : vers la droite'], [180, 0, 46, '180 : vers le bas'], [-90, -50, 0, '−90 : vers la gauche']]; for (const [d, x, y, t] of P) { if (on !== undefined && on !== d && d) continue; els.push({ c: 'scro', d: `M150 72L${150 + x * 0.6} ${72 + y * 0.6}` }, this.arrow(150 + x * 0.75, 72 + y * 0.75, d, 11)); const [n, w] = t.split(' : '); if (x) els.push({ c: 'allt', t: n, x: 150 + x * 1.5, y: 64, a: 'middle' }, { c: 'scw', t: w, x: 150 + x * 1.9, y: 86, a: 'middle' }); else els.push({ c: 'allt', t: `${n} : ${w}`, x: 150, y: y < 0 ? 17 : 139, a: 'middle' }); } els.push({ c: 'scdt', d: this._dot(150, 72, 6) }); return { m: 'draw', geo: { W: 300, H: 146, els, alt: `Directions de Scratch. ${P.filter(p => on === undefined || on === p[0] || !p[0]).map(p => p[3]).join(' ; ')}.`, info: {} } }; },
  // ---------- Ateliers ----------
  /* Défi de tracé : { blocks: true, say, cards, max, prog, sol, once, edit, stage, u }. once : chaque bloc sert une fois, nombres fixes ; edit : on change seulement les nombres ; stage : scène repérée, on compare aussi la place et la direction du lutin.
     Défi de calcul : { expr: true, say, pieces, prog, sol, tests }. Toute solution qui donne le bon résultat est acceptée. */
  test(t, prog) {
    const r = this.run(prog), g = this.run(t.sol), steps = r.steps; if (!steps.length) return { ok: false, steps, msg: prog.length ? 'La boucle est vide. Ajoute des blocs dedans.' : 'Le programme est vide. Ajoute des blocs.' };
    const a = this.ink(r.segs), b = this.ink(g.segs), more = [...a].some(k => !b.has(k)), less = [...b].some(k => !a.has(k)), no = msg => ({ ok: false, steps, msg });
    if (t.stage) { if (r.x !== g.x || r.y !== g.y) return no(`Il est en ${this.pt(r.x, r.y)}, pas en A.`); if (r.d !== g.d) return no(`Il est en A, mais tourné vers ${this.way(r.d)}.`); if (more || less) return no('Il n’a pas suivi le trait gris.'); return { ok: true, steps, msg: `Le lutin est bien en ${this.pt(r.x, r.y)}.` }; }
    if (more) return no('Le lutin trace un trait en trop.'); if (less) return no('La figure n’est pas finie.');
    return { ok: true, steps, msg: 'La figure est exacte.' };
  },
  tryOut(t, e) { const rows = t.tests.map(n => { const want = this.val(t.sol, n), got = this.val(e, n); return { n, want, got, ok: got === want }; }), bad = rows.find(x => !x.ok); return { ok: !bad, rows, msg: bad ? `Avec ${bad.n}, il dit ${this.n(bad.got)} au lieu de ${this.n(bad.want)}.` : 'Le lutin dit toujours le bon nombre.' }; },
  // Dessin de l'atelier : figure à obtenir (gris), trace des `i` premiers blocs, lutin. Le cadre suit la trace si elle sort de la figure
  lab(t, prog, i, maxW, maxH) {
    const R = this.run(prog), g = this.run(t.sol), st = i ? R.steps[i - 1] : { ...this.START, n: 0 }, segs = R.segs.slice(0, st.n);
    if (t.stage) { const f = this.stage({ s: maxW, min: 0, who: st, pts: { A: [g.x, g.y] }, segs: segs.length ? segs : null }); if (g.segs.length) f.geo.els.splice(3, 0, this.stageGhost(g.segs, maxW)); return f.geo; }
    const u = t.u || 20, b = this.box([...g.segs, ...segs]), B = [b[0] - u, b[1] - u, b[2] + u, b[3] + u], s = Math.min(maxW / ((B[2] - B[0]) / u), maxH / ((B[3] - B[1]) / u), 26), X = x => this._r(1 + (x - B[0]) / u * s), Y = y => this._r(1 + (B[3] - y) / u * s);
    return { W: this._r(X(B[2]) + 1), H: this._r(Y(B[1]) + 1), els: [{ c: 'albg', d: `M1 1H${X(B[2])}V${Y(B[1])}H1z` }, this._grid(B, u, X, Y), { c: 'scgh', d: this._path(g.segs, X, Y) }, ...(segs.length ? [{ c: 'altr', d: this._path(segs, X, Y) }] : []), { c: 'scdt', d: this._dot(X(0), Y(0), 4) }, this.arrow(X(st.x), Y(st.y), st.d, 10)], alt: `Figure à obtenir : ${this.path(t.sol)}. Un carreau mesure ${u} pas. ${i ? `Trait du lutin : ${segs.length ? segs.length + (segs.length > 1 ? ' traits' : ' trait') : 'aucun'}.` : 'Le lutin est au départ.'} Il regarde vers ${this.way(st.d)}.` };
  },
  stageGhost(segs, s) { const k = s / 50; return { c: 'scgh', d: this._path(segs, x => this._r(20 + (x + 200) * k), y => this._r(12 + (150 - y) * k)) }; },
  // Scène de Scratch repérée. o : pts { A: [x, y] }, who (lutin : { x, y, d }), segs (traits), s (côté de 50 pas)
  stage(o = {}) {
    const s = o.s || 31, k = s / 50, m = o.min === 0 ? 20 : Math.max(20, 125 - 4 * s), W = 8 * s + 2 * m, H = 6 * s + 24, X = x => this._r(m + (x + 200) * k), Y = y => this._r(12 + (150 - y) * k), T = (t, x, y, a = 'middle') => ({ c: 'alnn', t, x, y, a }), els = [{ c: 'albg', d: `M${X(-200)} ${Y(150)}H${X(200)}V${Y(-150)}H${X(-200)}z` }, this._grid([-200, -150, 200, 150], 50, X, Y), { c: 'scax', d: `M${X(-200)} ${Y(0)}H${X(200)}M${X(0)} ${Y(-150)}V${Y(150)}` }];
    for (const v of [-100, 100]) els.push({ c: 'scax', d: `M${X(v)} ${Y(0) - 4}v8M${X(0) - 4} ${Y(v)}h8` }, T(this.n(v), X(v) - (v < 0 ? 4 : 0), Y(0) + 17), T(this.n(v), X(0) - 7, Y(v) + 5, 'end')); if (s >= 23) els.push(T('0', X(0) - 8, Y(0) + 16));
    if (o.segs) els.push({ c: 'altr', d: this._path(o.segs, X, Y) }, { c: 'scdt', d: this._dot(X(o.segs[0][0]), Y(o.segs[0][1])) });
    for (const [l, [x, y]] of Object.entries(o.pts || {})) els.push({ c: 'scdt', d: this._dot(X(x), Y(y), 4) }, { c: 'allt', t: l, x: X(x) + (x < 0 ? -15 : 12), y: Y(y) + ((y < 0 && y > -150) || y > 100 ? 17 : -5), a: 'middle' });
    if (o.who) els.push(this.arrow(X(o.who.x), Y(o.who.y), o.who.d, 11));
    const at = p => `abscisse ${this.n(p[0])}, ordonnée ${this.n(p[1])}`; return { m: 'draw', geo: { W, H, els, alt: `Scène repérée, l’origine est au centre. Un carreau mesure 50 pas.${Object.entries(o.pts || {}).map(([l, p]) => ` Point ${l} : ${at(p)}.`).join('')}${o.segs ? ` Trait : ${o.segs.map(l => `de (${at(l)}) à (${at(l.slice(2))})`).join(' ; ')}.` : ''}${o.who ? ` Lutin : ${at([o.who.x, o.who.y])}, tourné vers ${this.way(o.who.d)}.` : ''}`, info: { pts: o.pts || {}, who: o.who || null, segs: o.segs || null } } };
  }
};

Object.assign(AlgoKit, {
  LOOKS: 'Au départ, le lutin regarde vers la droite.',
  _turn() { return this._p(['g90', 'd90']); },
  _flipT(p) { return p.map(c => (c.r !== undefined ? { ...c, b: this._flipT(c.b) } : c === 'g90' ? 'd90' : c === 'd90' ? 'g90' : c)); },
  _len(a = 1, b = 4, u = 20) { return u * this._int(a, b); },
  // Quatre tracés différents, mélangés ; le premier de la liste est le bon. null si deux tracés se confondent
  _minis(list, o) { const seen = new Set(), L = list.filter(p => { const k = ScrKit.key(p); return k && !seen.has(k) && seen.add(k); }).slice(0, 4); if (L.length < 4 || L[0] !== list[0]) return null; const M = this._mix(L); return { fig: ScrKit.minis(M, o), right: 'Tracé ' + 'ABCD'[M.indexOf(L[0])], wrongs: L.slice(1).map(p => 'Tracé ' + 'ABCD'[M.indexOf(p)]) }; },
  _ways(d) { return Object.values(ScrKit.WAY).filter(w => w !== ScrKit.way(d)).map(w => `Vers ${w}`); },

  // ---------- sc6 : lire un programme ----------
  a6() {
    for (;;) {
      const [x, y, z] = [this._len(), this._len(), this._len(1, 3)], t = this._turn(), P = [`a${x}`, t, `a${y}`, ...(Math.random() < 0.6 ? [this._turn(), `a${z}`] : [])], M = this._minis([P, this._flipT(P), [t, `a${x}`, ...P.slice(2)], [`a${y}`, t, `a${x}`, ...P.slice(3)], [`a${x}`, `a${y}`, ...P.slice(3)]]); if (!M || x === y) continue;
      return { ...LitKit._q(`${this.LOOKS} Quel tracé obtient-on ?${ScrKit.code(P, { flag: P.length < 5 })}`, M.right, M.wrongs, `Il va ${ScrKit.path(P)}.`), figure: M.fig };
    }
  },
  b6() {
    for (;;) {
      const [x, y, z] = [1, 2, 3].map(() => 10 * this._int(2, 9)), t = this._turn(), v = this._turn(), P = [`a${x}`, t, `a${y}`, v, `a${z}`], d1 = ScrKit.run(P.slice(0, 2)).d, d2 = ScrKit.run(P.slice(0, 4)).d, tot = x + y + z; if (new Set([x, y, z]).size < 3) continue;
      const long = `${this.LOOKS}${ScrKit.code(P, { num: true })}`, T = 'Combien de pas le lutin fait-il en tout ?', e = `On ajoute les pas : ${x} + ${y} + ${z} = ${tot}. « Tourner » ne fait pas avancer.`, q = this._num(`${long} ${T}`, tot, [tot + 180, x + y, 3 * x], e), dir = k => (k === 'd90' ? '↻ : il tourne comme les aiguilles d’une montre.' : '↺ : il tourne dans le sens contraire des aiguilles d’une montre.');
      return { ...q, long, subs: [this._step('Après le bloc 2, vers où regarde le lutin ?', `Vers ${ScrKit.way(d1)}`, this._ways(d1), `Il regardait vers la droite. ${dir(t)}`), this._step('Après le bloc 4, vers où regarde-t-il ?', `Vers ${ScrKit.way(d2)}`, this._ways(d2), `Il regardait vers ${ScrKit.way(d1)}. ${dir(v)}`), this._last(T, q)] };
    }
  },
  c6() {
    for (;;) {
      const L = [this._len(1, 6), this._len(1, 4), this._len(1, 4)], P = [`a${L[0]}`, this._turn(), `a${L[1]}`, this._turn(), `a${L[2]}`], k = this._int(0, 2), v = L[k], n = v / 20; if (new Set(L).size < 3) continue;
      return { ...this._num(`Un carreau mesure 20 pas. Quel nombre manque ?${ScrKit.code(P.map((c, i) => (i === 2 * k ? 'a?' : c)))}`, v, [n, 10 * n, v + 20], `Ce trait mesure ${n} carreau${n > 1 ? 'x' : ''} : ${n} × 20 = ${v}.`), figure: ScrKit.fig(P, { s: 15 }) };
    }
  },
  d6() {
    const P = [], n = this._int(2, 3); for (let i = 0; i < n; i++) P.push(this._turn(), ...(i < n - 1 ? [`a${10 * this._int(2, 9)}`] : [])); const S = ScrKit.run(P).steps.filter(s => s.t[0] !== 'a'), r = ScrKit.way(S[n - 1].d);
    return LitKit._q(`${this.LOOKS} Vers où regarde-t-il à la fin ?${ScrKit.code(P)}`, `Vers ${r}`, this._ways(S[n - 1].d), `Après chaque bloc « tourner », il regarde vers ${S.map(s => ScrKit.way(s.d)).join(', puis vers ')}.`);
  },
  e6() {
    for (;;) {
      const x = this._len(2, 4), y = this._len(1, 4), t = this._turn(), half = this._p([20, 40]), good = [`a${x}`, t, `a${y}`], same = x - half > 0 ? [`a${half}`, `a${x - half}`, t, `a${y}`] : null, bad = this._p([[t, `a${x}`, `a${y}`], [`a${y}`, t, `a${x}`], [t, `a${x}`, t, `a${y}`]]), k = this._int(0, 3); if (x === y || !same) continue;
      const other = this._flipT(good), [p, q] = k === 0 ? [good, bad] : k === 1 ? [bad, good] : k === 2 ? this._mix([good, same]) : this._mix([bad, other]), C = ['Le programme 1', 'Le programme 2', 'Les deux', 'Aucun des deux'];
      return { ...LitKit._q(`${this.LOOKS} Quel programme donne ce tracé ? Un carreau mesure 20 pas.${ScrKit.duo(p, q)}`, C[k], C.filter((_, i) => i !== k), `Le lutin doit aller ${ScrKit.path(good)}.`), figure: ScrKit.fig(good, { s: 11, turtle: 'start' }) };
    }
  },

  // ---------- sc7 : où est le lutin ? ----------
  // Coordonnées différentes, jamais posées sur un nombre de l'axe vertical (±50 ; ±100)
  _xy(max = 3) { for (;;) { const x = 50 * this._int(1, 3) * this._p([1, -1]), y = 50 * this._int(1, max) * this._p([1, -1]); if (Math.abs(x) !== Math.abs(y) && (max === 3 ? Math.abs(x) + Math.abs(y) !== 150 : Math.abs(x) !== 50)) return [x, y]; } },
  a7() {
    const [x, y] = this._xy(), L = this._letters([[x, y], [y, x], [-x, y], [x, -y]]), r = L.of([x, y]);
    return { ...LitKit._q(`Le lutin exécute ce bloc. Sur quel point est-il ?${ScrKit.code([`x${x},${y}`], { flag: false })}`, `Le point ${r}`, 'ABCD'.split('').filter(k => k !== r).map(k => `Le point ${k}`), `x est l’abscisse : ${ScrKit.n(x)}, ${x < 0 ? 'à gauche' : 'à droite'}. y est l’ordonnée : ${ScrKit.n(y)}, ${y < 0 ? 'en bas' : 'en haut'}.`), figure: ScrKit.stage({ pts: L.at }) };
  },
  b7() {
    for (;;) {
      const [x, y] = this._xy(2), d = this._p([0, 90, 180, -90]), n = 50 * this._int(1, 4), P = [`x${x},${y}`, `o${d}`, `a${n}`], r = ScrKit.run(P), at = ScrKit.pt(r.x, r.y); if (Math.abs(r.x) > 200 || Math.abs(r.y) > 150) continue;
      const hor = d === 90 || d === -90, w = [ScrKit.pt(2 * x - r.x, 2 * y - r.y), hor ? ScrKit.pt(x, y + r.x - x) : ScrKit.pt(x + r.y - y, y), ScrKit.pt(r.y, r.x), ScrKit.pt(x, y)], T = 'Quelles sont ses coordonnées à la fin ?', long = `Un lutin exécute ce programme.${ScrKit.code(P)}`, e = hor ? `Il va vers ${ScrKit.way(d)} : seule l’abscisse change. ${ScrKit.n(x)} ${d === 90 ? '+' : '−'} ${n} = ${ScrKit.n(r.x)}` : `Il va vers ${ScrKit.way(d)} : seule l’ordonnée change. ${ScrKit.n(y)} ${d === 0 ? '+' : '−'} ${n} = ${ScrKit.n(r.y)}`, q = LitKit._q(`${long} ${T}`, at, [...new Set(w)].filter(k => k !== at), e); if (new Set(q.choices).size < 4) continue;
      return { ...q, long, subs: [this._step('Quelle est son abscisse au départ ?', ScrKit.n(x), [y, -x, -y].map(ScrKit.n), 'L’abscisse est le nombre placé après x.'), this._step(`Vers où regarde-t-il après « s’orienter à ${ScrKit.n(d)} » ?`, `Vers ${ScrKit.way(d)}`, this._ways(d), `${ScrKit.n(d)} veut dire : vers ${ScrKit.way(d)}.`), this._last(T, q)] };
    }
  },
  c7() {
    const d = this._p([0, 90, 180, -90]), n = ScrKit.n; if (Math.random() < 0.3) return LitKit._q(`On veut que le lutin regarde vers ${ScrKit.way(d)}. Quel bloc faut-il ?`, `s’orienter à ${n(d)}`, [0, 90, 180, -90].filter(v => v !== d).map(v => `s’orienter à ${n(v)}`), `Dans Scratch, ${n(d)} veut dire : vers ${ScrKit.way(d)}.`);
    const [x, y] = this._xy(), t = Math.random() < 0.5 ? this._turn() : null, P = [`x${x},${y}`, `o${d}`, ...(t ? [t] : [])], r = ScrKit.run(P).d; return LitKit._q(`Vers où regarde le lutin à la fin ?${ScrKit.code(P)}`, `Vers ${ScrKit.way(r)}`, this._ways(r), `« S’orienter à ${n(d)} » : il regarde vers ${ScrKit.way(d)}.${t ? ` Puis il fait un quart de tour : vers ${ScrKit.way(r)}.` : ' Ses coordonnées ne changent rien.'}`);
  },
  d7() {
    for (;;) {
      const [x, y] = this._xy(2), d = this._p([0, 90, 180, -90]), n = 50 * this._int(2, 4), P = [`x${x},${y}`, `o${d}`, `a${n}`], r = ScrKit.run(P); if (Math.abs(r.x) > 200 || Math.abs(r.y) > 150) continue;
      return { ...LitKit._q(`Le lutin part du point et trace ce trait. Quel nombre manque ?${ScrKit.code([P[0], 'o?', P[2]], { flag: false })}`, ScrKit.n(d), [0, 90, 180, -90].filter(v => v !== d).map(ScrKit.n), `Le trait va vers ${ScrKit.way(d)} : c’est ${ScrKit.n(d)}.`), figure: ScrKit.stage({ segs: r.segs, s: 27 }) };
    }
  },
  e7() {
    const [x, y] = this._xy(), d = this._p([0, 90, 180, -90]), T = (a, b) => `aller à x : ${ScrKit.n(a)} y : ${ScrKit.n(b)}`;
    return { ...LitKit._q('La flèche montre le lutin. Un carreau mesure 50 pas. Quel bloc l’a placé là ?', T(x, y), [T(y, x), T(-x, y), T(x, -y)], `Son abscisse est ${ScrKit.n(x)}. Son ordonnée est ${ScrKit.n(y)}.`), figure: ScrKit.stage({ who: { x, y, d } }) };
  },

  // ---------- sc8 : demander et dire ----------
  // Opération simple sur « réponse » : résultat positif
  _simple(n) { const o = this._p(['+', '−', '×']), a = o === '×' ? this._int(2, 9) : o === '−' ? this._int(1, n - 1) : this._int(2, 20); return [o, 'r', a]; },
  a8() {
    for (;;) { const n = this._int(4, 15), e = this._simple(n), v = ScrKit.val(e, n); if (new Set([v, n, e[2]]).size < 3) continue;
      return LitKit._q(`On saisit ${n}. Que dit le lutin ?${ScrKit.code(ScrKit.talk(e))}`, v, [n, ScrKit.text(e), e[2]], `« réponse » est remplacé par ${n}. Calcul : ${ScrKit.text(e, n)} = ${v}`); }
  },
  b8() {
    for (;;) {
      const n = this._int(4, 12), e = this._simple(n), f = this._simple(n), v = ScrKit.val(e, n), w = ScrKit.val(f, n), chain = ScrKit.val(f, v); if (e[0] === f[0] || new Set([n, v, w, e[2], f[2], chain]).size < 6 || chain < 0) continue;
      const long = `On saisit ${n}.${ScrKit.code(ScrKit.talk(e, f))}`, T = 'Que dit-il ensuite ?', x = `« réponse » vaut toujours ${n}. Calcul : ${ScrKit.text(f, n)} = ${w}`, q = this._num(`${long} Que dit le lutin en dernier ?`, w, [chain, v, f[2]], x);
      return { ...q, long, subs: [this._stepNum('Quel nombre est l’entrée du programme ?', n, [e[2], v, f[2]], 'L’entrée est le nombre saisi.'), this._stepNum('Que dit le lutin en premier ?', v, [n, e[2], w], `Calcul : ${ScrKit.text(e, n)} = ${v}`), this._last(T, q)] };
    }
  },
  // [ce que le programme demande, ce qu'il dit, deux autres éléments de l'histoire]
  INOUT: [['le prix d’un stylo', 'le prix de 4 stylos', 'le nombre 4', 'la couleur du stylo'], ['ton âge', 'ton âge dans 5 ans', 'le nombre 5', 'ta date de naissance'], ['le côté d’un carré', 'le périmètre du carré', 'le nombre de côtés', 'la couleur du carré'], ['un nombre', 'le double de ce nombre', 'le nombre 2', 'le nom du lutin'], ['une durée en heures', 'la durée en minutes', 'le nombre 60', 'l’heure qu’il est'], ['le nombre de buts marqués', 'le nombre de points', 'le nom de l’équipe', 'le numéro du joueur'], ['ton prénom', 'un message avec ton prénom', 'le nom du lutin', 'ton âge'], ['le nombre de personnes', 'la quantité de farine', 'le nom du gâteau', 'la taille du four'], ['une longueur en mètres', 'la longueur en centimètres', 'le nombre 100', 'le nom de l’objet'], ['la température du matin', 'un conseil pour s’habiller', 'le nom du jour', 'la couleur du manteau']],
  c8() {
    const s = this._p(this.INOUT), inn = Math.random() < 0.5, up = t => t[0].toUpperCase() + t.slice(1);
    return LitKit._q(`Un programme demande ${s[0]}. Ensuite, il dit ${s[1]}. Quelle est ${inn ? 'l’entrée' : 'la sortie'} de ce programme ?`, up(s[inn ? 0 : 1]), [s[inn ? 1 : 0], s[2], s[3]].map(up), inn ? 'L’entrée est ce que l’on donne au programme.' : 'La sortie est ce que le programme donne à la fin.');
  },
  d8() {
    for (;;) { const n = this._int(3, 15), e = this._simple(n), v = ScrKit.val(e, n), a = e[2]; if (new Set([n, v, a]).size < 3) continue; const back = { '+': '−', '−': '+', '×': '÷' }[e[0]];
      return this._num(`Le lutin a dit ${v}. Quel nombre a-t-on saisi ?${ScrKit.code(ScrKit.talk(e))}`, n, [v, ScrKit.val(e, v), a], `On remonte le calcul : ${v} ${back} ${a} = ${n}`); }
  },
  e8() {
    const a = this._int(2, 9), k = this._int(0, 3), R = [[`le nombre saisi, augmenté de ${a}`, ['+', 'r', a]], [`le nombre saisi, diminué de ${a}`, ['−', 'r', a]], [`le nombre saisi, multiplié par ${a}`, ['×', 'r', a]], ['le nombre saisi, sans le changer', 'r']], [t, e] = R[k], all = R.map(x => x[1]), T = x => `dire ${ScrKit.text(x)}`;
    return LitKit._q(`On saisit un nombre. Le lutin doit dire ${t}. Quel bloc faut-il placer après « demander » ?`, T(e), all.filter(x => x !== e).map(T), k === 3 ? 'Le bloc « réponse » contient le nombre saisi.' : `« réponse » contient le nombre saisi. On ${['ajoute', 'soustrait', 'multiplie par'][k]} ${a}.`);
  },

  // ---------- sc9 : une formule en blocs ----------
  // Parenthèses nécessaires : (réponse + a) × b
  _par(n) { const o = this._p(['+', '−']), a = o === '+' ? this._int(2, 12) : this._int(1, n - 1), b = this._int(2, 6); return a === b ? this._par(n) : ['×', [o, 'r', a], b]; },
  // Multiplication d'abord : réponse × b + a, réponse × b − a, a + réponse × b
  _mul(n) { const b = this._int(2, 6), k = this._int(0, 2), a = k === 1 ? this._int(1, n * b - 1) : this._int(2, 12); return a === b || a > 20 ? this._mul(n) : k === 2 ? ['+', a, ['×', 'r', b]] : [k ? '−' : '+', ['×', 'r', b], a]; },
  a9() {
    for (;;) { const n = this._int(3, 9), e = this._par(n), [, [o, , a], b] = e, m = ScrKit.val(e[1], n), v = m * b, w = [o === '+' ? n + a * b : n - a * b, m, n * b + a, v + b].filter(x => x > 0 && x !== v); if (new Set(w).size < 3) continue;
      return this._num(`On saisit ${n}. Que dit le lutin ?${ScrKit.code(ScrKit.talk(e))}`, v, w, `On commence par la bulle du dedans : ${ScrKit.text(e[1], n)} = ${m}. Puis ${m} × ${b} = ${v}.`); }
  },
  b9() {
    for (;;) {
      const n = this._int(3, 9), par = Math.random() < 0.5, e = par ? this._par(n) : this._mul(n), i = Array.isArray(e[1]) ? 1 : 2, m = ScrKit.val(e[i], n), v = ScrKit.val(e, n), c = e[3 - i], a = e[i][2], op = (s, x) => ({ '+': `ajouter ${x}`, '−': `soustraire ${x}`, '×': `multiplier par ${x}` }[s]), other = e[0] === '×' ? [e[i][0], n, [e[0], a, c]] : ['×', n, ['+', a, c]], up = s => s[0].toUpperCase() + s.slice(1), wv = ScrKit.val(other, n); if (new Set([n, m, v, wv, a, c]).size < 6 || wv < 0) continue;
      const long = `On saisit ${n}.${ScrKit.code(ScrKit.talk(e))}`, T = 'Que dit le lutin ?', q = this._num(`${long} ${T}`, v, [wv, m, n], `Calcul : ${i === 1 ? `${m} ${e[0]} ${c}` : `${c} ${e[0]} ${m}`} = ${v}`);
      return { ...q, long, subs: [this._step('Que fait-il en premier avec le nombre saisi ?', up(op(e[i][0], a)), [op(e[0], c), op(e[0], a), op(e[i][0], c)].map(up), 'La bulle du dedans se calcule en premier.'), this._stepNum('Quel nombre obtient-il alors ?', m, [n, a, n + c], `Calcul : ${ScrKit.text(e[i], n)} = ${m}`), this._last(T, q)] };
    }
  },
  c9() {
    for (;;) {
      const n = this._int(3, 9), par = Math.random() < 0.6, e = par ? this._par(n) : this._mul(n); let w; if (ScrKit.text(e).includes(` ${n}`)) continue;
      if (par) { const [, [o, , a], b] = e; w = [[o, n, ['×', a, b]], ['×', [o, n, b], a], [o, ['×', n, a], b]]; } else { const i = Array.isArray(e[1]) ? 1 : 2, b = e[i][2], a = e[3 - i], o = e[0]; w = i === 1 ? [['×', n, [o, b, a]], ['×', [o, n, a], b], [o, ['×', n, a], b]] : [['×', ['+', a, n], b], ['+', ['×', a, n], b], ['×', a, ['+', n, b]]]; }
      const v = ScrKit.val(e, n), R = ScrKit.text(e, n), W = w.map(x => ScrKit.text(x, n)); if (w.some(x => { const y = ScrKit.val(x, n); return y === v || y < 0; }) || new Set([R, ...W]).size < 4) continue;
      return LitKit._q(`On saisit ${n}. Quel calcul fait le lutin ?${ScrKit.code(ScrKit.talk(e))}`, R, W, par ? 'La bulle du dedans joue le rôle des parenthèses : on la calcule en premier.' : 'La multiplication est dans la bulle du dedans : on la calcule en premier.');
    }
  },
  // Quatre formules en blocs, A à D
  d9() {
    for (;;) {
      const a = this._int(2, 12), b = this._int(2, 9), o = this._p(['+', '−']), first = Math.random() < 0.5; if (a === b) continue; const E = [['×', [o, 'r', a], b], [o, ['×', 'r', b], a], ['×', [o, 'r', b], a], [o, ['×', 'r', a], b]], r = first ? 0 : 1, M = this._mix([0, 1, 2, 3]), word = o === '+' ? 'ajouter' : 'soustraire', t = first ? `${word} ${a}, puis multiplier par ${b}` : `multiplier par ${b}, puis ${word} ${a}`;
      return LitKit._q(`On veut ${t}. Quelle formule convient ?<span class="scr abcd">${M.map((k, i) => `<span class="sl"><u>${'ABCD'[i]}</u> ${ScrKit.ex(E[k])}</span>`).join('')}</span>`, `Formule ${'ABCD'[M.indexOf(r)]}`, M.map((k, i) => (k === r ? '' : `Formule ${'ABCD'[i]}`)).filter(Boolean), `La première opération, « ${first ? word + ' ' + a : 'multiplier par ' + b} », va dans la bulle du dedans.`);
    }
  },
  e9() {
    for (;;) { const n = this._int(3, 9), e = this._mul(n), i = Array.isArray(e[1]) ? 1 : 2, b = e[i][2], a = e[3 - i], m = n * b, v = ScrKit.val(e, n), w = [e[0] === '+' ? n * (b + a) : n * (b - a), e[0] === '+' ? (n + a) * b : (n - a) * b, m, n + a + b].filter(x => x > 0 && x !== v); if (new Set(w).size < 3) continue;
      return this._num(`On saisit ${n}. Que dit le lutin ?${ScrKit.code(ScrKit.talk(e))}`, v, w, `On commence par la bulle du dedans : ${n} × ${b} = ${m}. Puis ${i === 1 ? `${m} ${e[0]} ${a}` : `${a} ${e[0]} ${m}`} = ${v}.`); }
  },

  // ---------- sc10 : modifier un programme ----------
  rect(L, l, t, last) { return [`a${L}`, t, `a${l}`, t, `a${L}`, t, `a${l}`, ...(last ? [t] : [])]; },
  _dims(u = 10, a = 2, b = 9) { for (;;) { const L = u * this._int(a, b), l = u * this._int(a, b); if (L !== l && L * l !== 1000) return [L, l]; } },   // jamais 50 sur 20, l'exemple du cours
  a10() {
    const [L, l] = this._dims(), t = this._turn(), keep = Math.random() < 0.5, c = keep ? L : l, B = keep ? [3, 7] : [1, 5], O = keep ? [1, 5] : [3, 7];
    return LitKit._q(`Ce programme trace un rectangle. On veut un carré de côté ${c} pas. Quels blocs faut-il changer ?${ScrKit.code(this.rect(L, l, t), { num: true, flag: false })}`, `${B[0]} et ${B[1]}`, [`${B[0]} seulement`, `${O[0]} et ${O[1]}`, '2, 4 et 6'], `Deux blocs avancent de ${c === L ? l : L} pas : on change les deux.`);
  },
  b10() {
    const [L, l] = this._dims(), t = this._turn(), keep = Math.random() < 0.5, c = keep ? L : l, d = keep ? l : L, p = 2 * (L + l), long = `Ce programme trace un rectangle.${ScrKit.code(this.rect(L, l, t))}`, T = `On veut un carré, sans changer les côtés de ${c} pas. Par quel nombre remplacer les deux ${d} ?`, q = this._num(`${long} ${T}`, c, [d, L + l, 2 * c, 4 * c], `Les quatre côtés doivent mesurer ${c} pas.`);
    return { ...q, long, subs: [this._stepNum('Quelle longueur a le deuxième côté tracé, en pas ?', l, [L, 90, L + l], `Après le premier « tourner », le lutin avance de ${l} pas.`), this._stepNum('Combien de pas fait-il en tout ?', p, [L + l, p + 270, 4 * L], `Calcul : ${L} + ${l} + ${L} + ${l} = ${p}`), this._last(T, q)] };
  },
  c10() {
    for (;;) { const [L, l] = this._dims(), t = this._turn(), k = this._p([L, l]), o = k === L ? l : L, n = 10 * this._int(2, 12), v = 2 * (n + o); if ([L, l].includes(n)) continue;
      return this._num(`Ce programme trace un rectangle. On remplace les deux ${k} par ${n}. Combien de pas le lutin fait-il en tout ?${ScrKit.code(this.rect(L, l, t), { flag: false })}`, v, [n + L + l + o, 2 * (L + l), n + o], `Les côtés mesurent maintenant ${n} et ${o} pas : ${n} + ${o} + ${n} + ${o} = ${v}`); }
  },
  d10() {
    for (;;) {
      const [L, l] = this._dims(20, 1, 4), t = this._turn(), n = this._len(1, 4), i = this._p([4, 6]), old = i === 4 ? L : l; if (n === old) continue; const P = this.rect(L, l, t), one = P.map((c, k) => (k === i ? `a${n}` : c)), both = P.map(c => (c === `a${old}` ? `a${n}` : c)), M = this._minis([one, both, P, this._flipT(one), P.map((c, k) => (k === (i === 4 ? 0 : 2) ? `a${n}` : c))], { h: 54 }); if (!M) continue;
      return { ...LitKit._q(`On écrit ${n} dans le bloc ${i + 1} seulement. Quel tracé obtient-on ?${ScrKit.code(P, { num: true, flag: false })}`, M.right, M.wrongs, `Seul le ${i === 4 ? 'troisième' : 'dernier'} trait change : il mesure ${n} pas.`), figure: M.fig };
    }
  },
  e10() {
    for (;;) { const [L, l] = this._dims(), t = this._turn(), k = this._p([L, l]), o = k === L ? l : L, m = this._int(0, 3), p = 10 * this._int(1, 5), v = [2 * k, 3 * k, k / 2, k + p][m]; if (!Number.isInteger(v) || v === o) continue;
      return this._num(`On change seulement les côtés de ${k} pas : on veut qu’ils soient ${['deux fois plus longs', 'trois fois plus longs', 'deux fois plus courts', `plus longs de ${p} pas`][m]}. Par quel nombre remplacer les deux ${k} ?${ScrKit.code(this.rect(L, l, t), { flag: false })}`, v, [[k + 2, k + 3, k - 2, p][m], o, 2 * v], `Calcul : ${k} ${['× 2', '× 3', '÷ 2', `+ ${p}`][m]} = ${v}. On écrit ce nombre deux fois.`); }
  },

  // ---------- sc11 : répéter … fois ----------
  // Motif répété : carré (4 fois), rectangle (2 fois) ou escalier (3 à 6 marches)
  _loop(u = 10, max = 9) { const t = this._turn(), k = this._int(0, 2), [A, B] = this._dims(u, 1, max); return k === 0 ? { kind: 'carré', n: 4, b: [`a${A}`, t] } : k === 1 ? { kind: 'rectangle', n: 2, b: [`a${A}`, t, `a${B}`, t] } : { kind: 'escalier', n: this._int(3, 6), b: [`a${A}`, t, `a${B}`, t === 'g90' ? 'd90' : 'g90'] }; },
  a11() {
    for (;;) { const { n, b } = this._loop(), m = ScrKit.total(b), v = n * m, s = ScrKit.args(b[0])[0]; if (new Set([v, m, n * s, n * (m + 90)]).size < 3) continue;
      return this._num(`Combien de pas le lutin fait-il en tout ?${ScrKit.code([{ r: n, b }])}`, v, [m, n * (m + 90), m === s ? v + s : n * s], `À chaque tour de boucle, il fait ${m} pas. Il y a ${n} tours : ${n} × ${m} = ${v}`); }
  },
  b11() {
    for (;;) {
      const { n, b } = this._loop(); if (b.length < 4) continue; const m = ScrKit.total(b), v = n * m, long = `Un lutin exécute ce programme.${ScrKit.code([{ r: n, b }])}`, T = 'Combien de pas fait-il en tout ?', q = this._num(`${long} ${T}`, v, [m, ScrKit.args(b[0])[0] * n, v + m], `Il fait ${n} fois ${m} pas : ${n} × ${m} = ${v}`);
      return { ...q, long, subs: [this._stepNum('Combien de blocs sont dans la boucle ?', 4, [5, 2, n], 'Ce sont les blocs entourés par « répéter ».'), this._stepNum('Combien de pas fait-il à chaque tour de boucle ?', m, [ScrKit.args(b[0])[0], m + 180, v], `On ajoute les pas des deux blocs « avancer » : ${b.filter(c => c[0] === 'a').map(c => c.slice(1)).join(' + ')} = ${m}`), this._last(T, q)] };
    }
  },
  c11() {
    for (;;) { const { n, b, kind } = this._loop(20, 4), P = [{ r: n, b }], f = ScrKit.box(ScrKit.run(P).segs), w = (f[2] - f[0]) / 20, h = (f[3] - f[1]) / 20; if (w > 15 || h > 9) continue;
      return { ...this._num(`Le lutin part du point et trace tout. Combien de fois faut-il répéter, au minimum ?${ScrKit.code([{ r: null, b }], { flag: false })}`, n, [b.length, n + 1, n - 1, 2 * n], { carré: 'À chaque tour, le lutin trace un côté. Le carré a 4 côtés.', rectangle: 'À chaque tour, le lutin trace deux côtés. Il faut 2 tours pour les 4 côtés.', escalier: `À chaque tour, le lutin trace une marche. Il y a ${n} marches.` }[kind]), figure: ScrKit.fig(P, { s: Math.min(13, 105 / (h + 2)) }) }; }
  },
  d11() {
    for (;;) {
      const t = this._turn(), sq = Math.random() < 0.25, [A, B] = this._dims(20, 1, 3), n = sq ? 2 : 3, o = t === 'g90' ? 'd90' : 'g90', b = [`a${A}`, t, `a${B}`, sq ? t : o], P = [{ r: n, b }], M = this._minis([P, [{ r: n, b: [b[0]] }, ...b.slice(1)], sq ? [{ r: 1, b }] : [{ r: 2, b }], this._flipT(P), [{ r: n, b: [`a${B}`, t, `a${A}`, b[3]] }]], { h: 90 }); if (!M) continue;
      return { ...LitKit._q(`${this.LOOKS} Quel tracé obtient-on ?${ScrKit.code(P)}`, M.right, M.wrongs, `Le lutin refait ${n} fois les 4 blocs de la boucle : il va ${ScrKit.path(b)}, puis il recommence.`), figure: M.fig };
    }
  },
  e11() {
    const { n: N, b, kind } = this._loop(), n = kind === 'escalier' ? 2 : N, P = Array.from({ length: n }, () => b).flat(), k = b.length, T = (x, y) => `${x} blocs, répétés ${y} fois`;
    return LitKit._q(`On raccourcit ce programme avec une boucle. Que met-on dedans ?${ScrKit.code(P, { flag: false })}`, T(k, n), k === 4 ? [T(2, 4), T(4, 3), T(3, 2)] : [T(4, 4), T(2, 2), T(8, 2)], `Les ${k} premiers blocs se reproduisent : on les voit ${n} fois.`);
  }
});
for (const kind of [6, 7, 8, 9, 10, 11].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'algo', make() { return AlgoKit.question(kind); } });
