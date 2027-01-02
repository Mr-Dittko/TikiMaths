/* ===== 2 · DATA QUESTIONS « SCRATCH ET ALGORITHMES » : moteur d'exécution (programmes de déplacement et de calcul), dessins, et questions de 6e (sc1 à sc5). Aucun DOM. Notes : docs/contenu/scratch_algorithmes_lot1.md =====
   Programme = liste de cartes, dans l'ordre. Cartes : 'F' avancer d'une case, 'L' tourner à gauche, 'R' tourner à droite, 'A' agir ; 'E3' 3 cases vers l'est (N, E, S, O) ; '+4', '−4', '×2' pour les nombres ;
   { r: 3, b: […] } répéter 3 fois. Plateau : x vers la droite, y vers le haut, case (0 ; 0) en bas à gauche. Directions : 0 haut, 1 droite, 2 bas, 3 gauche.
   Modèles : `a…` question directe, `b…` en étapes, `c…`, `d…`, `e…` pour les séries et l'évaluation. `geo.info` garde les données du dessin pour les tests. */
const AlgoKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _mix(a) { return LitKit._mix(a); },
  _step(t, right, wrongs, e) { return AngKit._step(t, right, wrongs, e); },
  _num(...a) { return SymKit._num(...a); },
  _stepNum(...a) { return SymKit._stepNum(...a); },

  // ---------- Moteur ----------
  D: [[0, 1], [1, 0], [0, -1], [-1, 0]], WAY: ['le haut', 'la droite', 'le bas', 'la gauche'], ABS: { N: ['le nord', 0], E: ['l’est', 1], S: ['le sud', 2], O: ['l’ouest', 3] },
  // Cartes exécutées, une par une ; `at` : place de la carte dans le programme
  flat(prog) { return prog.flatMap((c, i) => (c.r ? Array.from({ length: c.r }, (_, k) => c.b.map((t, j) => ({ t, at: [i, j], k: k + 1 }))).flat() : [{ t: c, at: [i] }])); },
  size(prog) { return prog.reduce((n, c) => n + 1 + (c.r ? c.b.length : 0), 0); },   // nombre de cartes posées (« répéter » compte pour une)
  // Plan en lignes de texte, celle du haut d'abord : S départ, G arrivée, # obstacle, * objet, « . » case libre
  world(rows, d = 1, o = {}) { const h = rows.length, w = { w: rows[0].length, h, rocks: [], items: [], start: null, goal: null, d, ...o }; rows.forEach((r, i) => [...r].forEach((c, x) => { const p = [x, h - 1 - i]; if (c === '#') w.rocks.push(p); if (c === '*') w.items.push(p); if (c === 'S') w.start = p; if (c === 'G') w.goal = p; })); return w; },
  // Exécution. steps : état après chaque carte ({ t, at, x, y, d, got }) ; d n'est pas réduit (le dessin tourne dans le bon sens). why : '' ou 'edge', 'rock', 'empty' (arrêt), 'items', 'goal' (fin)
  run(W, prog) {
    let [x, y] = W.start, d = W.d; const got = new Set(), steps = [], trail = [[x, y]], at = (l, a, b) => l.findIndex(p => p[0] === a && p[1] === b), end = why => ({ steps, trail, x, y, d: ((d % 4) + 4) % 4, got: [...got], ok: !why, why });
    for (const s of this.flat(prog)) {
      let stop = ''; const A = this.ABS[s.t[0]] && s.t.length > 1 ? this.ABS[s.t[0]][1] : -1, n = A >= 0 ? +s.t.slice(1) : 1;
      if (s.t === 'L') d--; else if (s.t === 'R') d++; else if (s.t === 'A') { const i = at(W.items, x, y); if (i < 0 || got.has(i)) stop = 'empty'; else got.add(i); } else for (let k = 0; k < n && !stop; k++) {
        const v = this.D[A >= 0 ? A : ((d % 4) + 4) % 4], a = x + v[0], b = y + v[1]; if (a < 0 || b < 0 || a >= W.w || b >= W.h) stop = 'edge'; else if (at(W.rocks, a, b) >= 0) stop = 'rock'; else { x = a; y = b; trail.push([x, y]); const i = at(W.items, x, y); if (W.auto && i >= 0) got.add(i); } }
      steps.push({ t: s.t, at: s.at, k: s.k, x, y, d, got: [...got], trail: trail.length, stop }); if (stop) return end(stop);
    }
    return end(got.size < W.items.length ? 'items' : W.goal && (x !== W.goal[0] || y !== W.goal[1]) ? 'goal' : '');
  },
  op(v, t) { const n = +t.slice(1); return t[0] === '+' ? v + n : t[0] === '−' ? v - n : v * n; },
  // Nombres obtenus après chaque carte
  calc(v, prog) { return this.flat(prog).map(s => (v = this.op(v, s.t))); },
  last(v, prog) { const l = this.calc(v, prog); return l[l.length - 1]; },

  // ---------- Cartes en mots ----------
  name(t) { return { F: 'avancer', L: 'tourner à gauche', R: 'tourner à droite', A: 'agir' }[t] || (this.ABS[t[0]] ? `${t.slice(1)} case${+t.slice(1) > 1 ? 's' : ''} vers ${this.ABS[t[0]][0]}` : `${{ '+': 'ajouter', '−': 'soustraire', '×': 'multiplier par' }[t[0]]} ${t.slice(1)}`); },
  SIGN: { F: '↑', L: '↰', R: '↱' },
  label(t) { return `${this.SIGN[t] ? this.SIGN[t] + ' ' : ''}${this.name(t)}`; },
  // Une carte par instruction, numérotées ; « répéter » entoure ses cartes
  cards(prog, short) { const k = (t, n) => `<span class="alk">${n ? `<b>${n}</b> ` : ''}${short ? this.label(t).replace('tourner ', '') : this.label(t)}</span>`; return `<span class="alc">${prog.map((c, i) => (c.r ? `<span class="alr"><span class="alh">répéter ${c.r} fois</span> ${c.b.map(t => k(t)).join(' ')}</span>` : k(c, prog.length > 1 ? i + 1 : 0))).join(' ')}</span>`; },
  // En une phrase : « avancer 2 fois, tourner à gauche, avancer »
  say(prog) { const out = []; for (let i = 0; i < prog.length; i++) { let n = 1; while (prog[i] === 'F' && prog[i + n] === 'F') n++; out.push(n > 1 ? `avancer ${n} fois` : this.name(prog[i])); i += n - 1; } const s = out.join(', '); return s[0].toUpperCase() + s.slice(1); },
  then(prog) { const s = prog.map(t => this.name(t)).join(', puis '); return s[0].toUpperCase() + s.slice(1); },

  // ---------- Dessin du plateau ----------
  // Décors : fond, obstacle, objet, arrivée (emoji ou tracé), nom de l'action
  LOOK: {
    robot: { rock: 'rock', item: '⭐', goal: '🚩', act: 'ramasser', sign: '✋', things: ['étoile', 'étoiles'], block: 'un rocher', who: 'Le robot', end: 'le drapeau' },
    bus: { rock: '🚧', item: '🏫', goal: '🏟️', act: '', things: ['école', 'écoles'], block: 'des travaux', who: 'Le bus', end: 'le stade' },
    a: { rock: 'coral', item: '🥤', goal: '🚤', act: 'ramasser', sign: '✋', things: ['déchet', 'déchets'], block: 'un corail', who: 'Poerava', end: 'le bateau' },
    b: { rock: 'rock', item: '⭐', goal: '🏝️', act: 'observer', sign: '👁️', things: ['étoile', 'étoiles'], block: 'un récif', who: 'Teva', end: 'l’île' },
    t: { rock: 'rock', item: '🍌', goal: '🏠', act: 'cueillir', sign: '✋', things: ['banane', 'bananes'], block: 'un rocher', who: 'Tiki', end: 'la maison' }
  },
  _r(v) { return Math.round(v * 10) / 10; },
  // Centre d'une case
  at(W, s, m, [x, y]) { return [this._r(m + (x + 0.5) * s), this._r(m + (W.h - 0.5 - y) * s)]; },
  // Décor : { W, H, els }. look : nom du décor ; s : côté d'une case ; m : marge (points cardinaux)
  scene(W, look, s, m = 2) {
    const L = this.LOOK[look], w = W.w * s, h = W.h * s, r = v => this._r(v), c = p => this.at(W, s, m, p), els = [{ c: `albg b-${look}`, d: `M${m} ${m}h${w}v${h}h${-w}z` }, { c: 'algr', d: Array.from({ length: W.w + 1 }, (_, i) => `M${r(m + i * s)} ${m}v${h}`).join('') + Array.from({ length: W.h + 1 }, (_, i) => `M${m} ${r(m + i * s)}h${w}`).join('') }];
    const pic = (t, p, k = '') => { const [X, Y] = c(p); return { c: `alx ${s > 40 ? 'big' : ''} ${k}`, t, x: X, y: r(Y + (s > 40 ? 9 : 6)), a: 'middle' }; };
    for (const p of W.rocks) { const [X, Y] = c(p), u = s / 10; if (L.rock === 'rock') els.push({ c: 'alrk', d: `M${r(X - 3.6 * u)} ${r(Y + 2.8 * u)}l${r(0.5 * u)} ${r(-3.6 * u)}l${r(2.2 * u)} ${r(-2.2 * u)}l${r(2.6 * u)} ${r(0.6 * u)}l${r(1.9 * u)} ${r(2.6 * u)}l0 ${r(2.6 * u)}z` }); else if (L.rock === 'coral') els.push({ c: 'alco', d: `M${X} ${r(Y + 3.4 * u)}v${r(-6.6 * u)}M${X} ${r(Y + 1.4 * u)}c${r(-2.6 * u)} 0 ${r(-2.8 * u)} ${r(-1.6 * u)} ${r(-2.8 * u)} ${r(-3.6 * u)}M${X} ${r(Y + 0.4 * u)}c${r(2.6 * u)} 0 ${r(2.8 * u)} ${r(-1.4 * u)} ${r(2.8 * u)} ${r(-3.2 * u)}`, w: 1 }); else els.push(pic(L.rock, p)); }
    W.items.forEach((p, i) => els.push(pic(W.item || L.item, p, 'i' + i))); if (W.goal) els.push(pic(L.goal, W.goal));
    return { W: w + 2 * m, H: h + 2 * m, els };
  },
  // Robot vu de dessus : un disque et une flèche vers l'avant ; bus : une caisse et ses vitres
  bot(X, Y, s, d, bus) {
    const q = s * 0.36, r = v => this._r(v); if (bus) return [{ c: 'albs', d: `M${r(X - q)} ${r(Y - q * 0.65)}h${r(2 * q)}v${r(q * 1.3)}h${r(-2 * q)}z` }, { c: 'alar', d: [-0.75, -0.15, 0.45].map(k => `M${r(X + k * q)} ${r(Y - q * 0.4)}h${r(q * 0.35)}v${r(q * 0.45)}h${r(-q * 0.35)}z`).join('') }];
    const P = [[0, -0.72], [0.55, 0.1], [0.2, 0.1], [0.2, 0.62], [-0.2, 0.62], [-0.2, 0.1], [-0.55, 0.1]].map(([a, b]) => { const t = d * Math.PI / 2, C = Math.round(Math.cos(t)), S = Math.round(Math.sin(t)); return `${r(X + q * (a * C - b * S))} ${r(Y + q * (a * S + b * C))}`; });
    return [{ c: 'albt', d: `M${r(X - q)} ${Y}a${r(q)} ${r(q)} 0 1 0 ${r(2 * q)} 0a${r(q)} ${r(q)} 0 1 0 ${r(-2 * q)} 0z` }, { c: 'alar', d: `M${P.join('L')}z` }];
  },
  // Figure d'un énoncé. o : letters { A: [x, y] }, trail (cases du trajet), bus, compass, s, alt, info
  fig(W, o = {}) {
    const s = o.s || 30, m = o.compass ? 20 : 2, S = this.scene(W, o.bus ? 'bus' : 'robot', s, m), c = p => this.at(W, s, m, p), T = (t, x, y, k) => ({ c: k, t, x, y, a: 'middle' });
    if (o.trail) S.els.push({ c: 'altr', d: 'M' + o.trail.map(p => c(p).join(' ')).join('L') });
    S.els.push(...this.bot(...c(W.start), s, W.d, o.bus)); for (const [k, p] of Object.entries(o.letters || {})) S.els.push(T(k, c(p)[0], c(p)[1] + 6, 'allt'));
    if (o.compass) S.els.push(T('N', S.W / 2, 14, 'alnn'), T('S', S.W / 2, S.H - 4, 'alnn'), T('O', 9, S.H / 2 + 5, 'alnn'), T('E', S.W - 9, S.H / 2 + 5, 'alnn'));
    const pad = Math.max(0, (o.min || 250) - S.W) / 2, cell = ([x, y]) => `colonne ${x + 1}, ligne ${y + 1}`;   // dessin étroit : marges, pour ne pas grossir les cases
    if (pad) { S.W += 2 * pad; S.els = S.els.map(e => (e.d ? { ...e, d: e.d.replace(/M(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `M${this._r(+a + pad)} ${b}`).replace(/L(-?[\d.]+) /g, (_, a) => `L${this._r(+a + pad)} `) } : { ...e, x: this._r(e.x + pad) })); }
    const alt = o.alt || `Quadrillage de ${W.w} colonnes et ${W.h} lignes, comptées à partir du bas à gauche. ${o.bus ? 'Bus' : `Robot tourné vers ${this.WAY[W.d]}`} : ${cell(W.start)}.${W.goal ? ` Arrivée : ${cell(W.goal)}.` : ''}${W.rocks.length ? ` Obstacles : ${W.rocks.map(cell).join(' ; ')}.` : ''}${Object.entries(o.letters || {}).map(([k, p]) => ` Case ${k} : ${cell(p)}.`).join('')}${o.trail ? ` Trajet : ${o.trail.map(cell).join(' ; ')}.` : ''}`;
    return { m: 'draw', geo: { W: S.W, H: S.H, els: S.els, alt, info: { w: W.w, h: W.h, start: W.start, d: W.d, goal: W.goal, rocks: W.rocks, at: o.letters || {}, trail: o.trail || null } } };
  },
  _eq(p, q) { return p[0] === q[0] && p[1] === q[1]; },
  // Lettres A, B, C… placées au hasard sur des cases ; renvoie { at, of(p) }
  _letters(cells) { const at = {}, k = this._mix(cells); k.forEach((p, i) => { at['ABCDEFG'[i]] = p; }); return { at, of: p => 'ABCDEFG'[k.findIndex(q => this._eq(p, q))] }; },
  _free(w, h, start, d) { return { w, h, rocks: [], items: [], start, goal: null, d }; },
  // Place le départ pour que tous les programmes de la liste tiennent sur le plateau ; null si impossible
  _place(w, h, d, progs) { const T = progs.map(p => this.run({ w: 99, h: 99, rocks: [], items: [], start: [49, 49], d }, p).trail), all = T.flat(), lo = i => Math.min(...all.map(p => p[i])), hi = i => Math.max(...all.map(p => p[i])), W = hi(0) - lo(0) + 1, H = hi(1) - lo(1) + 1; if (W > w || H > h) return null; const o = [this._int(0, w - W) - lo(0), this._int(0, h - H) - lo(1)]; return this._free(w, h, [49 + o[0], 49 + o[1]], d); },
  // Départ et cases d'arrivée de plusieurs programmes, toutes différentes : [plateau, arrivées]
  _ends(w, h, d, progs) { const W = this._place(w, h, d, progs); if (!W) return null; const E = progs.map(p => { const r = this.run(W, p); return [r.x, r.y]; }); return E.some((p, i) => this._eq(p, W.start) || E.some((q, j) => j < i && this._eq(p, q))) ? null : [W, E]; },

  // ---------- sc1 : suivre des instructions ----------
  _bus() { const V = ['N', 'S'], H = ['E', 'O'], n = this._p([2, 3, 3]), v = Math.random() < 0.5; return Array.from({ length: n }, (_, i) => this._p((i % 2 === 0) === v ? V : H) + this._int(i ? 1 : 2, i ? 3 : 4)); },
  OPP: { N: 'S', S: 'N', E: 'O', O: 'E' },
  a1() {
    for (;;) {
      const P = this._bus(), swap = ks => P.map(c => (ks.includes(c[0]) ? this.OPP[c[0]] : c[0]) + c.slice(1)), W3 = this._mix([swap('NS'), swap('EO'), P.slice(0, -1), P.map((c, i) => (i ? c : c[0] + (+c[1] + 1)))]).slice(0, 3), R = this._ends(8, 5, 1, [P, ...W3]); if (!R) continue;
      const [W, E] = R, L = this._letters(E), r = this.run(W, P), x = L.of(E[0]);
      return { ...LitKit._q(`Le bus exécute cette séquence d’instructions. Sur quelle case arrive-t-il ?${this.cards(P)}`, x, E.slice(1).map(L.of), `On suit les instructions dans l’ordre, de la première à la dernière. Le bus arrive en ${x}.`), figure: this.fig(W, { letters: L.at, bus: true, compass: true, s: 21 }), sol: r.x };
    }
  },
  b1() {
    for (;;) {
      const P = this._bus(); if (P.length !== 3) continue; const W = this._place(8, 5, 1, [P, P.map(c => (c[0] === 'N' || c[0] === 'S' ? this.OPP[c[0]] : c[0]) + c[1]), [this.OPP[P[0][0]] + P[0][1]]]); if (!W) continue;
      const S = this.run(W, P).steps.map(s => [s.x, s.y]), f = l => { const r = this.run(W, l); return [r.x, r.y]; }, cand = [f([this.OPP[P[0][0]] + P[0][1]]), f([P[0], this.OPP[P[1][0]] + P[1][1]]), f([P[1]])], all = [...S, ...cand.filter(p => p[0] >= 0)]; const U = all.filter((p, i) => !this._eq(p, W.start) && all.findIndex(q => this._eq(p, q)) === i); if (U.length < 5 || S.some((p, i) => S.some((q, j) => j < i && this._eq(p, q)) || this._eq(p, W.start))) continue;
      const L = this._letters(U.slice(0, 6)), o = (p, first) => [...first.filter(q => !this._eq(p, q)).map(L.of), ...Object.keys(L.at)].filter((k, i, a) => k !== L.of(p) && a.indexOf(k) === i).slice(0, 3), T = 'Sur quelle case le bus arrive-t-il à la fin ?', long = `Le bus exécute cette séquence d’instructions.${this.cards(P)}`, e = `La dernière instruction est « ${this.name(P[2])} ». Le bus arrive en ${L.of(S[2])}.`, q = LitKit._q(`${long} ${T}`, L.of(S[2]), o(S[2], [S[1], S[0]]), e);
      return { ...q, long, figure: this.fig(W, { letters: L.at, bus: true, compass: true, s: 21 }), subs: [this._step('Où est le bus après l’instruction 1 ?', L.of(S[0]), o(S[0], [S[1], S[2]]), `On compte ${this.name(P[0])}, à partir du bus.`), this._step('Où est le bus après l’instruction 2 ?', L.of(S[1]), o(S[1], [S[0], S[2]]), `On repart de la case ${L.of(S[0])} : ${this.name(P[1])}.`), this._last(T, q)] };
    }
  },
  _last(t, q) { return LitKit._last(t, q); },
  c1() {
    const n = this._int(3, 6), P = []; while (P.length < n) { const c = this._p(['N', 'E', 'S', 'O']) + this._int(1, 4); if (!P.length || (P[P.length - 1][0] !== c[0] && this.OPP[P[P.length - 1][0]] !== c[0])) P.push(c); } const tot = P.reduce((s, c) => s + +c[1], 0);
    return this._num(`Voici un trajet : ${P.map(c => this.name(c)).join(', puis ')}. Combien d’instructions contient cette séquence ?`, n, [tot, n - 1, n + 1], `Chaque déplacement est une instruction : il y en a ${n}. Le nombre de cases parcourues, ${tot}, ne répond pas à la question.`);
  },
  d1() {
    for (;;) {
      const P = this._bus(); if (P.length !== 3) continue; const W = this._place(8, 5, 1, [P]); if (!W) continue; const i = this._int(0, 2), c = P[i], n = +c[1], r = this.run(W, P); if (this._eq([r.x, r.y], W.start)) continue; W.goal = [r.x, r.y];
      const T = k => (k[1] === '0' ? null : this.name(k)), up = s => s[0].toUpperCase() + s.slice(1), w = [this.OPP[c[0]] + n, c[0] + (n + 1), n > 1 ? c[0] + (n - 1) : { N: 'E', S: 'O', E: 'N', O: 'S' }[c[0]] + n].map(T);
      const show = `<span class="alc">${P.map((t, j) => `<span class="alk"><b>${j + 1}</b> ${j === i ? '?' : this.name(t)}</span>`).join(' ')}</span>`;
      return { ...LitKit._q(`Le bus va jusqu’au stade 🏟️. Quelle instruction manque ?${show}`, up(T(c)), w.map(up), `On suit les autres instructions. Il manque ${T(c)} pour arriver au stade.`), figure: this.fig(W, { bus: true, compass: true, s: 21 }) };
    }
  },
  ORDERS: ['Avance de 3 cases vers le nord.', 'Tourne à droite au feu.', 'Ajoute 5 au nombre.', 'Multiplie le résultat par 2.', 'Trace un segment de 4 cm.', 'Recule d’une case.', 'Verse 20 cL de lait.', 'Écris ton prénom.', 'Arrête-toi à la mairie.', 'Appuie sur le bouton vert.'],
  NOTORDERS: ['Le stade est au nord.', 'Le bus est en retard.', 'Où est la mairie ?', 'Le nombre 12 est pair.', 'Le robot est rouge.', 'Combien de cases reste-t-il ?', 'Ce segment mesure 4 cm.', 'Il y a deux chemins.', 'La route est longue.', 'Quel est le résultat ?', 'La recette est facile.'],
  e1() { const r = this._p(this.ORDERS); return LitKit._q('Laquelle de ces phrases est une instruction ?', r, this._mix(this.NOTORDERS).slice(0, 3), 'Une instruction dit une chose à faire. Les autres phrases décrivent ou posent une question.'); },

  // ---------- sc2 : guider un robot ----------
  _path(k) { const t = this._p(['L', 'R']), F = n => Array(n).fill('F'), a = this._int(1, 3), b = this._int(1, 3); return k === 1 ? [...F(a), t, ...F(b)] : [...F(a), t, ...F(b), this._p(['L', 'R']), ...F(this._int(1, 2))]; },
  _flip(P) { return P.map(c => (c === 'L' ? 'R' : c === 'R' ? 'L' : c)); },
  a2() {
    for (;;) {
      const P = this._path(this._p([1, 2, 2])), d = this._int(0, 3), jump = P.flatMap(c => (c === 'F' ? [c] : [c, 'F'])), W3 = this._mix([this._flip(P), jump, P.slice(0, -1), P.filter(c => c === 'F')]).slice(0, 3); if (P.length > 7) continue; const R = this._ends(8, 5, d, [P, ...W3]); if (!R) continue;
      const [W, E] = R, L = this._letters(E), x = L.of(E[0]);
      return { ...LitKit._q(`Le robot exécute ce programme. Sur quelle case s’arrête-t-il ?${this.cards(P, true)}`, x, E.slice(1).map(L.of), `« Tourner » change sa direction, sans changer de case. Il s’arrête en ${x}.`), figure: this.fig(W, { letters: L.at, s: 20 }) };
    }
  },
  b2() {
    for (;;) {
      const P = this._path(1), d = this._int(0, 3), t = P.find(c => c !== 'F'), a = P.indexOf(t), b = P.length - a - 1, R = this._ends(8, 5, d, [P, this._flip(P), Array(a).fill('F'), Array(a + b).fill('F')]); if (!R || a + b < 3) continue;
      const [W, E] = R, L = this._letters(E), d2 = (d + (t === 'R' ? 1 : 3)) % 4, V = k => 'Vers ' + this.WAY[k], T = 'Sur quelle case le robot s’arrête-t-il ?', long = `Le robot exécute ce programme.${this.cards(P, true)}`, e = `Le robot avance encore de ${b} case${b > 1 ? 's' : ''} vers ${this.WAY[d2]} : il s’arrête en ${L.of(E[0])}.`, q = LitKit._q(`${long} ${T}`, L.of(E[0]), E.slice(1).map(L.of), e);
      return { ...q, long, figure: this.fig(W, { letters: L.at, s: 20 }), subs: [
        this._step(a > 1 ? `Où est le robot après les ${a} premières cartes ?` : 'Où est le robot après la carte 1 ?', L.of(E[2]), [0, 1, 3].map(i => L.of(E[i])), `Il avance de ${a} case${a > 1 ? 's' : ''} dans la direction de sa flèche.`),
        this._step(`La carte ${a + 1} est « ${this.name(t)} ». Vers où le robot est-il tourné ensuite ?`, V(d2), [0, 1, 2, 3].filter(k => k !== d2).map(V), `Il reste sur la case ${L.of(E[2])} et il tourne. Sa flèche pointe vers ${this.WAY[d2]}.`), this._last(T, q)] };
    }
  },
  c2() {
    for (;;) {
      const P = this._path(1), d = this._int(0, 3), t = P.find(c => c !== 'F'), a = P.indexOf(t), b = P.length - a - 1, F = n => Array(n).fill('F'), W3 = [this._flip(P), a !== b ? [...F(b), t, ...F(a)] : [...F(a), t, ...F(b + 1)], [t, ...F(a), t === 'L' ? 'R' : 'L', ...F(b)]], W = this._place(8, 5, d, [P, ...W3]); if (!W) continue;
      const r = this.run(W, P), G = [r.x, r.y]; if (W3.some(p => { const z = this.run(W, p); return this._eq([z.x, z.y], G); })) continue; W.goal = G;
      return { ...LitKit._q('Quel programme amène le robot sur le drapeau ?', this.say(P), W3.map(p => this.say(p)), `Le robot est tourné vers ${this.WAY[d]}. ${this.say(P)} : il arrive sur le drapeau.`), figure: this.fig(W, { s: 24 }) };
    }
  },
  d2() {
    const d = this._int(0, 3), n = this._int(1, 3), P = Array.from({ length: n }, () => this._p(['L', 'R'])), e = P.reduce((k, t) => (k + (t === 'R' ? 1 : 3)) % 4, d), V = k => 'Vers ' + this.WAY[k]; let k = d; const way = P.map(t => this.WAY[k = (k + (t === 'R' ? 1 : 3)) % 4]);
    return LitKit._q(`Un robot est tourné vers ${this.WAY[d]} de l’écran. Il exécute :${this.cards(P)} Vers où est-il tourné à la fin ?`, V(e), [0, 1, 2, 3].filter(x => x !== e).map(V), `On imagine qu’on est à la place du robot. Il se tourne vers ${way.join(', puis vers ')}.`);
  },
  _true(T, F, e) { return LitKit._q('Quelle phrase est vraie ?', this._p(T), this._mix(F).slice(0, 3), e); },
  TRUE2: ['Après « tourner à droite », le robot est toujours sur la même case.', 'La gauche du robot dépend de la direction où il regarde.', 'Tourner 2 fois à gauche fait faire un demi-tour.', 'Tourner 4 fois à droite ramène le robot dans sa direction de départ.', 'Un robot tourné vers le bas a sa droite du côté gauche de l’écran.'],
  FALSE2: ['« Tourner à gauche » fait avancer le robot d’une case.', 'La gauche du robot est toujours la gauche de l’écran.', 'Tourner 2 fois à droite ramène le robot dans sa direction de départ.', '« Avancer » déplace toujours le robot vers le haut de l’écran.', 'Après « tourner à droite », le robot est sur la case de droite.', 'Un robot tourné vers le bas a sa droite du côté droit de l’écran.'],
  e2() { return this._true(this.TRUE2, this.FALSE2, '« Tourner » change la direction sans changer de case. La gauche et la droite sont celles du robot.'); },

  // ---------- sc3 : un programme de calcul ----------
  _ops(n) { const P = []; while (P.length < n) { const t = this._p(['+', '+', '×', '×', '−']), c = t + (t === '×' ? this._p([2, 2, 3, 4, 5, 10]) : this._int(1, 9)); if (!P.length || P[P.length - 1][0] !== c[0]) P.push(c); } return P; },
  _chain(v, P) { let x = v; return P.map(t => { const y = this.op(x, t), s = `${x} ${t[0]} ${t.slice(1)} = ${y}`; x = y; return s; }).join(' ; '); },
  a3() {
    for (;;) {
      const P = this._ops(this._p([2, 2, 3])), v = this._int(2, 9), l = this.calc(v, P), r = l[l.length - 1], sw = this.last(v, [...P].reverse()); if (l.some(x => x < 1 || x > 150) || sw === r || sw < 0) continue;
      return this._num(`On entre le nombre ${v} dans ce programme. Quel nombre obtient-on ?${this.cards(P)}`, r, [sw, l[l.length - 2], this.last(v, P.map(t => (t[0] === '×' ? '+' + t.slice(1) : t)))], `On suit les cartes dans l’ordre : ${this._chain(v, P)}.`);
    }
  },
  b3() {
    for (;;) {
      const P = this._ops(3), v = this._int(2, 9), l = this.calc(v, P); if (l.some(x => x < 1 || x > 150) || P.every(t => t[0] !== '×')) continue;
      const long = `On entre le nombre ${v} dans ce programme.${this.cards(P)}`, T = 'Quel nombre obtient-on à la fin ?', w = (x, t, y) => [t[0] === '×' ? x + +t.slice(1) : x * +t.slice(1), x, y + 1, y + 2], C = (x, t) => this._chain(x, [t]), q = this._num(`${long} ${T}`, l[2], w(l[1], P[2], l[2]), C(l[1], P[2]));
      return { ...q, write: undefined, long, subs: [this._stepNum(`Carte 1 : ${this.name(P[0])}. Quel nombre obtient-on ?`, l[0], w(v, P[0], l[0]), C(v, P[0])), this._stepNum(`Carte 2 : ${this.name(P[1])}. Quel nombre obtient-on ?`, l[1], w(l[0], P[1], l[1]), C(l[0], P[1])), this._stepNum(`Carte 3 : ${this.name(P[2])}. ${T}`, l[2], w(l[1], P[2], l[2]), C(l[1], P[2]))] };
    }
  },
  c3() {
    for (;;) {
      const P = this._ops(2), v = this._int(2, 9), [x, r] = this.calc(v, P), i = this._int(0, 1), c = P[i]; if (x < 1 || r < 1 || r > 100) continue; const val = t => this.last(v, i ? [P[0], t] : [t, P[1]]);
      const W3 = this._mix(['+', '−', '×'].flatMap(s => [2, 3, 4, 5, 6, 7, 8].map(n => s + n))).filter(t => t !== c && val(t) !== r && val(t) > 0).sort((a, b) => Math.abs(val(a) - r) - Math.abs(val(b) - r)).slice(0, 10), near = W3.filter(t => t[0] === c[0]).slice(0, 1), w = [...near, ...W3.filter(t => t[0] !== c[0]).slice(0, 2)]; if (w.length < 3) continue; const up = t => this.then([t]);
      return LitKit._q(`On entre ${v} et on obtient ${r}. Quelle est la carte cachée ?<span class="alc">${P.map((t, j) => `<span class="alk"><b>${j + 1}</b> ${j === i ? '?' : this.name(t)}</span>`).join(' ')}</span>`, up(c), w.map(up), `Avec « ${this.name(c)} », on obtient bien ${r} : ${this._chain(v, P)}.`);
    }
  },
  d3() {
    for (;;) {
      const a = this._int(1, 9), m = this._int(2, 5), v = this._int(2, 9), P = this._mix(['+' + a, '×' + m]), Q = [...P].reverse(), r = this.last(v, Q), r0 = this.last(v, P); if (r > 100) continue;
      return this._num(`On entre ${v} dans ce programme :${this.cards(P)} On échange les deux cartes. Quel nombre obtient-on alors ?`, r, [r0, this.calc(v, Q)[0], v + a + m], `Après l’échange : ${this._chain(v, Q)}. Dans l’autre ordre, on obtenait ${r0}.`);
    }
  },
  e3() {
    for (;;) {
      const P = this._ops(2), v = this._int(2, 9), l = this.calc(v, P), r = l[1]; if (l.some(x => x < 1 || x > 100)) continue; const W3 = [[...P].reverse(), ...Array.from({ length: 12 }, () => this._ops(2)).sort((a, b) => Math.abs(this.last(v, a) - r) - Math.abs(this.last(v, b) - r))].filter((Q, i, a) => this.last(v, Q) !== r && this.calc(v, Q).every(x => x >= 0) && a.findIndex(z => z.join() === Q.join()) === i).slice(0, 3); if (W3.length < 3) continue;
      return LitKit._q(`On entre ${v} et on obtient ${r}. Quel est le programme ?`, this.then(P), W3.map(Q => this.then(Q)), `${this._chain(v, P)}.`);
    }
  },

  // ---------- sc4 : répéter pour calculer ----------
  _rep() { const m = Math.random() < 0.45, t = m ? '×' + this._p([2, 2, 2, 3]) : '+' + this._int(2, 9), v = m ? this._int(1, 5) : this._int(1, 12), n = m ? this._int(3, t === '×3' ? 4 : 5) : this._int(3, 8); return { t, v, n, P: [{ r: n, b: [t] }], l: this.calc(v, [{ r: n, b: [t] }]) }; },
  _list(l) { return l.join(' ; '); },
  a4() {
    for (;;) { const { t, v, n, P, l } = this._rep(), r = l[n - 1]; if (r > 200) continue;
      return this._num(`On part de ${v}. Quel nombre obtient-on à la fin ?${this.cards(P)}`, r, [l[n - 2], this.op(r, t), this.op(v, t)], `On obtient l’un après l’autre : ${this._list(l)}. La carte est exécutée ${n} fois.`); }
  },
  b4() {
    for (;;) { const { t, v, n, P, l } = this._rep(), r = l[n - 1]; if (r > 200 || n > 5) continue; const long = `On part de ${v}.${this.cards(P)}`, T = `Quel nombre obtient-on après les ${n} répétitions ?`, e = `On obtient l’un après l’autre : ${this._list(l)}.`, q = this._num(`${long} ${T}`, r, [l[n - 2], this.op(r, t), r + 1], e);
      return { ...q, write: undefined, long, subs: [this._stepNum('Quel nombre obtient-on après la 1re répétition ?', l[0], [v, l[1], l[0] + 1], `${this._chain(v, [t])}.`), this._stepNum('Et après la 2e répétition ?', l[1], [l[0], l[2], l[1] + 1], `On repart de ${l[0]} : ${this._chain(l[0], [t])}.`), this._stepNum(T, r, [l[n - 2], this.op(r, t), r + 1], e)] }; }
  },
  c4() {
    const { t, v } = this._rep(), N = this._int(5, 20), l = [v, ...this.calc(v, [{ r: 3, b: [t] }])];
    return this._num(`Un programme affiche ${this._list(l)}… Il part de ${v} et répète la carte « ${this.name(t)} ». Combien de fois la répète-t-il pour obtenir le ${N}e nombre ?`, N - 1, [N, N + 1, N - 2], `Le 1er nombre est déjà là : il reste ${N - 1} nombres à obtenir, donc ${N - 1} répétitions.`);
  },
  d4() {
    for (;;) { const { t, v } = this._rep(), l = [v, ...this.calc(v, [{ r: 3, b: [t] }])], n = l[1] - l[0], W3 = [...new Set([t[0] === '×' ? '+' + n : (l[1] % v === 0 && l[1] / v < 11 ? '×' + l[1] / v : '+' + (n + 1)), '×' + (t === '×2' ? 3 : 2), '+' + (n + 2), '×' + (t === '×3' ? 4 : 3)])].filter(x => x !== t && x !== '+0' && this.last(v, [x, x]) !== l[2]).slice(0, 3); if (W3.length < 3) continue; const up = x => this.then([x]);
      return LitKit._q(`Un programme part de ${v}, puis il affiche : ${this._list(l.slice(1))}. Quelle carte répète-t-il ?`, up(t), W3.map(up), `On passe d’un nombre au suivant avec la même carte : ${this._chain(l[0], [t])} ; ${this._chain(l[1], [t])} ; ${this._chain(l[2], [t])}.`); }
  },
  e4() {
    for (;;) { const { t, v, n, l } = this._rep(), r = l[n - 1]; if (r > 200) continue;
      return this._num(`On part de ${v} et on répète la carte « ${this.name(t)} ». Combien de répétitions faut-il pour obtenir ${r} ?`, n, [n + 1, n - 1, n + 2], `On compte les nombres obtenus : ${this._list(l)}. Il y en a ${n}.`); }
  },

  // ---------- sc5 : programmer un chemin ----------
  MOTIFS: ['FLFR', 'FRFL', 'FFLFR', 'FFRFL', 'FLFFR', 'FRFFL', 'LFRF', 'RFLF'],
  _mot() { return [...this._p(this.MOTIFS)]; },
  a5() {
    for (;;) {
      const b = this._mot(), n = this._int(2, 4), d = this._p([0, 1, 1, 3]), R = this._ends(9, 6, d, [[{ r: n, b }], [{ r: n - 1, b }], ...this._mix([[{ r: n + 1, b }], [{ r: n, b: this._flip(b) }], [...Array(n).fill('F'), ...b.slice(1)], b]).slice(0, 2)]); if (!R) continue;
      const [W, E] = R, L = this._letters(E), x = L.of(E[0]), k = b.filter(c => c === 'F').length;
      return { ...LitKit._q(`Sur quelle case le robot s’arrête-t-il ?${this.cards([{ r: n, b }], true)}`, x, E.slice(1).map(L.of), `Le motif entier est exécuté ${n} fois. Le robot s’arrête en ${x}.`), figure: this.fig(W, { letters: L.at, s: 20 }) };
    }
  },
  b5() {
    for (;;) {
      const b = this._mot(), n = this._int(2, 4), d = this._p([0, 1, 1, 3]), R = this._ends(9, 6, d, [[{ r: n, b }], b, [{ r: n + 1, b }], this._p([[{ r: n, b: this._flip(b) }], ['F', 'F', 'F', 'F']])]); if (!R) continue;
      const [W, E] = R, L = this._letters(E), long = `Le robot exécute ce programme.${this.cards([{ r: n, b }], true)}`, T = 'Sur quelle case s’arrête-t-il à la fin ?', o = p => Object.keys(L.at).filter(k => k !== L.of(p)), q = LitKit._q(`${long} ${T}`, L.of(E[0]), o(E[0]), `On refait le même motif, ${n} fois en tout : le robot s’arrête en ${L.of(E[0])}.`);
      return { ...q, long, figure: this.fig(W, { letters: L.at, s: 20 }), subs: [this._stepNum('Combien de cartes y a-t-il dans le motif répété ?', b.length, [n, b.length + 1, n * b.length], `Le motif est dans le cadre « répéter » : ${this.say(b).toLowerCase()}.`), this._step('Où est le robot quand il a exécuté le motif une seule fois ?', L.of(E[1]), o(E[1]), `${this.say(b)} : il est en ${L.of(E[1])}.`), this._last(T, q)] };
    }
  },
  c5() {
    for (;;) {
      const b = this._mot(), n = this._int(3, 4), d = this._p([0, 1, 1, 3]), P = [{ r: n, b }], W = this._place(9, 6, d, [P]); if (!W) continue; const key = B => this.run({ ...W, w: 99, h: 99, start: [49, 49] }, [{ r: n, b: B }]).trail.join('|'), me = key(b);
      const W3 = [this._flip(b), b.filter(c => c !== 'L'), b.filter(c => c !== 'R'), ...this._mix(this.MOTIFS).map(m => [...m])].filter((B, i, a) => key(B) !== me && a.findIndex(z => z.join() === B.join()) === i), w = [W3[0], ...this._mix(W3.slice(1, 5)).slice(0, 2)], r = this.run(W, P);
      return { ...LitKit._q(`Le robot répète ${n} fois un motif et laisse cette trace. Quel est le motif ?`, this.say(b), w.map(B => this.say(B)), `On cherche le morceau qui se reproduit ${n} fois : ${this.say(b).toLowerCase()}.`), figure: this.fig(W, { trail: r.trail, s: 20 }) };
    }
  },
  d5() {
    for (;;) {
      const b = this._mot(), n = this._int(2, 5), d = this._p([0, 1, 1, 3]), W = this._place(9, 6, d, [[{ r: n, b }]]); if (!W) continue; const r = this.run(W, [{ r: n, b }]), N = r.trail.length - 1;
      return { ...this._num(`Le robot a laissé cette trace en répétant le motif : ${this.say(b).toLowerCase()}. Combien de fois l’a-t-il répété ?`, n, [n + 1, N, n - 1], `Une fois le motif, c’est ${N / n} cases. La trace en a ${N}, donc ${N} ÷ ${N / n} = ${n}.`), figure: this.fig(W, { trail: r.trail, s: 22 }) };
    }
  },
  e5() {
    for (;;) {
      const n = this._int(3, 9), a = this._int(1, 4), c = this._int(1, 4), t = this._p(['L', 'R']), b = [...Array(a).fill('F'), t, ...Array(c).fill('F')], k = a + c; if (b.length > 6) continue;
      return this._num(`Combien de fois le robot avance-t-il en tout ?${this.cards([{ r: n, b }], true)}`, n * k, [k, n * (k + 1), n * k + k], `Le motif contient ${k} cartes « avancer ». Il est répété ${n} fois : ${n} × ${k} = ${n * k}.`);
    }
  },

  tie(s) { return FoncKit.tie(SymKit.tie(s)).replace(/(case|carte|instruction) (?=(?:[A-G]|\d)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(\d+) (?=(?:fois|cases?|cartes?|répétitions?|instructions?)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/ en (?=[A-G]\b)/g, ' en\u00a0').replace(/(\d) ([+−×÷=;]) (?=\d)/g, '$1\u00a0$2\u00a0').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([?!:])/g, '\u00a0$1').replace(/ (?=\p{Extended_Pictographic})/gu, '\u00a0').replace(/il y en a (?=\d)/g, 'il y\u00a0en\u00a0a\u00a0'); },
  question(kind, o) {
    const q = { ...this[kind](o || {}) }, T = s => this.tie(s); if (!q.write) delete q.write; delete q.sol;
    q.key = `AL:${q.prompt}${q.figure ? q.figure.geo.alt : ''}${q.write || q.subs ? '' : [...q.choices].sort().join('/')}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    q.choices = q.choices.map(T); for (const s of q.subs || []) { s.choices = s.choices.map(T); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of [1, 2, 3, 4, 5].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'algo', make() { return AlgoKit.question(kind); } });
