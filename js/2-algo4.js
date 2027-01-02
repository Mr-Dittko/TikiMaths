/* ===== 2 · DATA QUESTIONS « SCRATCH ET ALGORITHMES » : plusieurs variables, « jusqu'à ce que », et / ou / non, blocs personnalisés, frises et rosaces, scripts en même temps (3e, sc19 à sc24). Aucun DOM. Complète VarKit (exécution) et AlgoKit. Notes : docs/contenu/scratch_algorithmes_lot4.md ===== */
Object.assign(VarKit, {
  // ---------- Dessins ----------
  // Motifs : { définition, largeur du motif posé sur sa base }
  SHAPE: { carré: [4, 90], triangle: [3, 120], hexagone: [6, 60] },
  def(name, c) { const [n, t] = this.SHAPE[name]; return { def: name, b: [{ r: n, b: [{ a: c }, { g: t }] }] }; },
  losange(c, t = 60) { return { def: 'losange', b: [{ r: 2, b: [{ a: c }, { g: t }, { a: c }, { g: 180 - t }] }] }; },
  // Frise : n motifs, on avance de `a` (stylo levé) ; rosace : n motifs, on tourne de `t`
  frise(d, n, a) { return [d, { r: n, b: [{ call: d.def }, { pen: 0 }, { a }, { pen: 1 }] }]; },
  rosace(d, n, t) { return [d, { r: n, b: [{ call: d.def }, { g: t }] }]; },
  // Milieux de petits morceaux de 5 pas : deux figures sont les mêmes si chaque morceau de l'une est dans l'autre
  _bits(segs) { const out = []; for (const [a, b, c, d] of segs) { const n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 5)); for (let i = 0; i < n; i++) out.push([a + (c - a) * (i + 0.5) / n, b + (d - b) * (i + 0.5) / n]); } return out; },
  extra(A, B) { const b = this._bits(B); return this._bits(A).some(p => !b.some(q => Math.abs(p[0] - q[0]) < 1.5 && Math.abs(p[1] - q[1]) < 1.5)); },   // un trait de A n'est pas dans B
  sameInk(A, B) { return !this.extra(A, B) && !this.extra(B, A); },
  sameShape(A, B) { const at0 = L => { const b = ScrKit.box(L); return L.map(s => [s[0] - b[0], s[1] - b[1], s[2] - b[0], s[3] - b[1]]); }; return this.sameInk(at0(A), at0(B)); },   // même figure, sans tenir compte de sa place
  _plan(b, u, maxW, maxH, cap = 26) { const B = [b[0] - u / 2, b[1] - u / 2, b[2] + u / 2, b[3] + u / 2], s = Math.min(maxW / ((B[2] - B[0]) / u), maxH / ((B[3] - B[1]) / u), cap), r = v => ScrKit._r(v); return { B, s, X: x => r(1 + (x - B[0]) / u * s), Y: y => r(1 + (B[3] - y) / u * s) }; },
  // Figure à obtenir (gris), traits déjà faits, lutin. st : étape en cours, ou null
  board(goal, segs, st, maxW, maxH, alt) {
    const now = segs.slice(0, st ? st.n : 0), K = ScrKit, b = K.box([...goal, ...now]), { B, X, Y } = this._plan(b, 20, maxW, maxH), w = st || { x: 0, y: 0, d: 90 };
    return { W: K._r(X(B[2]) + 1), H: K._r(Y(B[1]) + 1), els: [{ c: 'albg', d: `M1 1H${X(B[2])}V${Y(B[1])}H1z` }, ...(goal.length ? [{ c: 'scgh', d: K._path(goal, X, Y) }] : []), ...(now.length ? [{ c: 'altr', d: K._path(now, X, Y) }] : []), { c: 'scdt', d: K._dot(X(0), Y(0), 4) }, K.arrow(X(w.x), Y(w.y), w.d, 9)], alt: `${alt} ${now.length ? `Le lutin a tracé ${now.length} trait${now.length > 1 ? 's' : ''}.` : 'Le lutin n’a rien tracé.'}` };
  },
  // Figure seule, pour un cours ou un énoncé
  draw(prog, o = {}) { const R = this.run(prog), K = ScrKit, { B, X, Y } = this._plan(K.box(R.segs), 20, o.w || 250, o.h || 130, o.cap || 30), pad = Math.max(0, 250 - X(B[2])) / 2, x = v => K._r(pad + X(v)); return { m: 'draw', geo: { W: K._r(X(B[2]) + 1 + 2 * pad), H: K._r(Y(B[1]) + 1), els: [{ c: 'altr', d: K._path(R.segs, x, Y) }, { c: 'scdt', d: K._dot(x(0), Y(0)) }], alt: o.alt, info: { segs: R.segs } } }; },
  // Dessins A, B, C, D à la même échelle
  minis(progs, alts, o = {}) {
    const K = ScrKit, L = progs.map(p => this.run(p).segs), bs = L.map(l => K.box(l)), N = L.length, cw = K._r(304 / N), top = o.top || 20, span = (i, j) => Math.max(...bs.map(b => b[j] - b[i])), s = Math.min((cw - 12) / span(0, 2), (o.h || 76) / span(1, 3), 0.9), H = K._r(top + span(1, 3) * s + 12), els = [];
    L.forEach((l, i) => { const b = bs[i], x0 = 2 + i * cw + (cw - (b[2] - b[0]) * s) / 2, y0 = top + (H - top - (b[3] - b[1]) * s) / 2 - 2, X = x => K._r(x0 + (x - b[0]) * s), Y = y => K._r(y0 + (b[3] - y) * s); els.push({ c: 'scfr', d: `M${3 + i * cw} 1h${K._r(cw - 2)}v${K._r(H - 2)}h${K._r(2 - cw)}z` }, { c: 'altr thin', d: K._path(l, X, Y) }, { c: 'allt', t: 'ABCD'[i], x: 13 + i * cw, y: 17, a: 'middle' }); });
    return { m: 'draw', geo: { W: N * cw + 4, H, els, alt: alts.map((a, i) => `Dessin ${'ABCD'[i]} : ${a}.`).join(' '), info: { minis: L } } };
  },

  // ---------- Tableau de suivi, ligne par ligne ----------
  // vals : { largeur: [4, 4, 4], aire: ['…', '…', 36] }
  trace(vals, head = 'Ligne') { const n = Object.values(vals)[0].length, td = l => l.map(v => `<td>${typeof v === 'number' ? this.n(v) : v}</td>`).join(''); return `<table class="thtab valtab tours"><tr><th scope="row">${head}</th>${td(Array.from({ length: n }, (_, i) => i + 1))}</tr>${Object.entries(vals).map(([k, l]) => `<tr><th scope="row">${k}</th>${td(l)}</tr>`).join('')}</table>`; },

  // ---------- Ateliers ----------
  _three: VarKit.test,
  // `names` : plusieurs nombres par essai, mis dans ces variables ; `draw` : on compare les figures
  test(t, prog) {
    const loop = R => R.endless && 'La boucle ne s’arrête jamais : on coupe le programme.';
    if (t.draw) {
      const o = { defs: t.defs }, R = this.run(prog, o), g = this.run(t.sol, o), calls = prog.some(c => JSON.stringify(c).includes('"call"')), msg = !R.segs.length ? (prog.some(c => c.def) && !calls ? 'Le bloc est défini, mais il n’est pas utilisé.' : 'Le lutin n’a rien tracé.') : this.extra(R.segs, g.segs) ? 'Le lutin trace un trait en trop.' : this.extra(g.segs, R.segs) ? 'La figure n’est pas finie.' : '';
      return { ok: !msg, rows: [], steps: R.steps, segs: R.segs, msg: msg || 'La figure est exacte.' };
    }
    if (t.names) { const at = r => ({ v: Object.fromEntries(t.names.map((k, i) => [k, r[i]])) }), rows = t.tests.map(r => { const want = this._said(this.run(t.sol, at(r)).said), got = this._said(this.run(prog, at(r)).said); return { r, want, got, ok: want === got }; }), bad = rows.find(x => !x.ok); return { ok: !bad, rows, steps: this.run(prog, at((bad || rows[0]).r)).steps, msg: bad ? `${t.names.map((k, i) => `${k} ${bad.r[i]}`).join(', ')} : il ${bad.got === '—' ? 'ne dit rien' : `dit ${bad.got}`}, pas ${bad.want}.` : 'Le programme donne toujours la bonne sortie.' }; }
    const E = loop(this.run(prog, t.tests ? { r: t.tests[0] } : { v: t.v0 })), res = this._three(t, prog); if (E) return { ...res, ok: false, msg: E };
    // Deux scripts : ils doivent aussi durer le bon temps
    if (prog[0].on && res.ok) { const a = this.run(prog, { v: t.v0 }), b = this.run(t.sol, { v: t.v0 }), i = a.ends.findIndex((x, k) => x !== b.ends[k]), d = a.x !== b.x; if (d) return { ...res, ok: false, msg: `À la fin, x vaut ${this.n(a.x)}, pas ${this.n(b.x)}.` }; if (i >= 0) return { ...res, ok: false, msg: `Le script ${i + 1} dure ${this.n(a.ends[i])} s, pas ${this.n(b.ends[i])} s.` }; }
    return res;
  },
  /* Petit jeu (sc24) : le script du compteur { set }, { until: condition, b: [{ si: 'touche', b: [...] }] }, puis la fin. hits : objets déjà touchés. Renvoie ce que contiennent les variables, et si la fin est exécutée */
  play(prog, hits) {
    const m = { r: 0, v: {}, touch: true }, said = []; let over = false; const act = c => { if (c.set) m.v[c.set] = this.val(c.e, m); else if (c.add) m.v[c.add] = this.val(['+', '$' + c.add, c.e], m); else if (c.say !== undefined) said.push(this.val(c.say, m)); };
    for (const c of prog) { if (!c.until) { act(c); continue; } for (let k = 0; !this.val(c.until, m); k++) { if (k >= hits) return { v: m.v, said, over: false }; for (const s of c.b) (s.si ? s.b : [s]).forEach(act); } over = true; }
    return { v: m.v, said, over };
  }
});

Object.assign(AlgoKit, {
  _rows(l) { return VarKit.code(l, { num: true }); },
  _dec(v) { return Math.round(v * 1e6) / 1e6; },
  // Réponse numérique qui peut être décimale
  _numd(prompt, val, wrongs, explain, u = '') { const N = v => VarKit.n(v) + (u === '°' ? '°' : u ? ' ' + u : ''), w = [...new Set([...wrongs, val + 1, val + 2, val + 3].map(v => this._dec(v)))].filter(v => v !== val && v >= 0).slice(0, 3), q = LitKit._q(prompt, N(val), w.map(N), explain); q.write = { mode: 'num', target: String(val), show: N(val), pos: true, ...(u ? { unit: u } : {}) }; return q; },

  // ---------- sc19 : plusieurs variables ----------
  TRIO: [['largeur', 'longueur', 'aire'], ['prix', 'nombre', 'total'], ['vitesse', 'durée', 'distance'], ['rangs', 'sièges', 'places'], ['boites', 'œufs', 'total']],
  a19() {
    for (;;) {
      const [A, B, C] = this._p(this.TRIO), a = this._int(3, 15), b = this._int(3, 15), k = this._p([0, 2, 4, 5, 10]), op = this._p(['+', '−']), v = a * b + (op === '+' ? k : -k), P = [{ set: A, e: a }, { set: B, e: b }, { set: C, e: ['×', '$' + A, '$' + B] }, ...(k ? [{ add: C, e: op === '+' ? k : -k }] : [])]; if (v < 1 || new Set([a, b, v, a + b, a * b, a * b + k]).size < (k ? 5 : 4)) continue;
      return this._num(`Que contient ${C} à la fin ?${this._rows(P)}`, v, k ? [a * b, a + b, Math.abs(k)] : [a + b, a, b], `Ligne 3 : ${a} × ${b} = ${a * b}.${k ? ` Ligne 4 : ${a * b} ${op} ${k} = ${v}` : ''}`);
    }
  },
  b19() {
    for (;;) {
      const [A, B] = this._mix(['a', 'b', 'c', 'n']).slice(0, 2), a = this._int(3, 20), k = this._int(2, 12), c = this._int(3, 20), P = [{ set: A, e: a }, { set: B, e: ['+', '$' + A, k] }, { set: A, e: c }, { add: B, e: '$' + A }], r = a + k + c; if (new Set([a, k, c, a + k, c + k, r, a + c, c + k + c]).size < 8) continue;
      const T = `Que contient ${B} à la fin ?`, long = this._rows(P), q = this._num(`${T}${long}`, r, [a + k + a, c + k, a + k], `Ligne 4 : ${B} contenait ${a + k}, on ajoute ${c}. Calcul : ${a + k} + ${c} = ${r}`);
      return { ...q, long, subs: [this._stepNum(`Après la ligne 2, que contient ${B} ?`, a + k, [k, a, a + k + 1], `${A} contient ${a} : ${a} + ${k} = ${a + k}`), this._stepNum(`Après la ligne 3, que contient ${B} ?`, a + k, [c + k, c, a], `La ligne 3 change ${A}. Elle ne change pas ${B}.`), this._last(T, q)] };
    }
  },
  c19() {
    for (;;) {
      const [A, B, C] = this._p(this.TRIO), a = this._int(3, 9), b = this._int(4, 12), d = this._int(3, 9), P = [{ set: A, e: a }, { set: B, e: b }, { set: C, e: ['×', '$' + A, '$' + B] }, { set: A, e: d }]; if (new Set([a, b, d, a * b, d * b, a * d]).size < 6) continue;
      return this._num(`Que contient ${C} à la fin ?${this._rows(P)}`, a * b, [d * b, a * d, d], `Ligne 3 : ${a} × ${b} = ${a * b}. La ligne 4 change ${A}, mais la ligne 3 n’est pas exécutée une deuxième fois.`);
    }
  },
  d19() {
    for (;;) {
      const p = this._int(2, 8), t = this._int(0, 20), n = this._int(3, 4), l = Array.from({ length: n }, (_, i) => p + i), v = t + l.reduce((a, b) => a + b), P = [{ set: 'k', e: p }, { set: 'total', e: t }, { r: n, b: [{ add: 'total', e: '$k' }, { add: 'k', e: 1 }] }], W = [t + n * p, v + p + n, v - t]; if (new Set([v, ...W]).size < 4) continue;
      return this._num(`Que contient total à la fin ?${this._rows(P)}`, v, W, `À chaque tour, k augmente de 1. Calcul : ${t ? t + ' + ' : ''}${l.join(' + ')} = ${v}`);
    }
  },
  e19() {
    for (;;) {
      const p = this._p([40, 50, 60, 80, 120, 150, 200, 250]), f = this._p([1.1, 1.2, 0.9, 0.8, 0.5, 1.5]), n = this._p([2, 2, 3]), L = [p]; for (let i = 0; i < n; i++) L.push(this._dec(L[i] * f)); const v = L[n], W = [L[1], this._dec(p * f * n), this._dec(v * f)].filter(x => this._dec(x * 100) === Math.round(x * 100)); if (L.some(x => Math.abs(x * 100 - Math.round(x * 100)) > 1e-6) || W.length < 3 || new Set([v, ...W]).size < 4) continue;
      return this._numd(`Que contient prix à la fin ?${this._rows([{ set: 'prix', e: p }, { r: n, b: [{ set: 'prix', e: ['×', '$prix', f] }] }])}`, v, W, `À chaque tour, on multiplie l’ancienne valeur par ${VarKit.n(f)} : ${L.map(VarKit.n).join(' ; ')}.`);
    }
  },

  // ---------- sc20 : répéter jusqu'à ce que ----------
  a20() {
    const d = this._int(4, 9), q = this._int(3, 6), r = this._int(0, d - 1), N = d * q + r, L = Array.from({ length: q + 1 }, (_, i) => N - i * d);
    return this._num(`Que dit le lutin ?${this._rows([{ set: 'reste', e: N }, { until: ['<', '$reste', d], b: [{ add: 'reste', e: -d }] }, { say: '$reste' }])}`, r, [r + d, q, d].filter(x => x !== r), `On enlève ${d} à chaque tour : ${L.join(' ; ')}. On s’arrête quand reste est plus petit que ${d}.`);
  },
  b20() {
    for (;;) {
      const s = this._int(5, 30), p = this._int(6, 15), k = this._int(3, 5), v = s + k * p, g = this._p([v - p, v - this._int(1, p - 1)]), W = [v - p, g, v + p], x = this._p(['tirelire', 'points', 'hauteur', 'pages']); if (new Set([v, ...W, k, s + p]).size < 5) continue;
      const long = this._rows([{ set: x, e: s }, { until: ['>', '$' + x, g], b: [{ add: x, e: p }] }]), T = `Que contient ${x} à la fin ?`, q = this._num(`${T}${long}`, v, W, `${v} est la première valeur plus grande que ${g}.`);
      return { ...q, long, subs: [this._stepNum('Que contient la variable après le premier tour ?', s + p, [p, s, s + 2 * p], `Calcul : ${s} + ${p} = ${s + p}`), this._stepNum('Combien de tours la boucle fait-elle ?', k, [k - 1, k + 1, k + 2], `Les valeurs : ${Array.from({ length: k + 1 }, (_, i) => s + i * p).join(' ; ')}. On s’arrête quand la valeur dépasse ${g}.`), this._last(T, q)] };
    }
  },
  c20() {
    const d = this._int(4, 9), q = this._int(3, 7), r = this._int(0, d - 1), N = d * q + r;
    return this._num(`Que contient tours à la fin ?${this._rows([{ set: 'n', e: N }, { set: 'tours', e: 0 }, { until: ['<', '$n', d], b: [{ add: 'n', e: -d }, { add: 'tours', e: 1 }] }])}`, q, [r, q + 1, q - 1, d].filter(x => x !== q), `C’est le quotient de ${N} par ${d} : ${N} = ${d} × ${q}${r ? ` + ${r}` : ''}`);
  },
  d20() {
    for (;;) {
      const up = Math.random() < 0.5, s = up ? this._int(10, 30) : this._int(60, 100), p = this._int(4, 9), g = up ? this._int(50, 90) : this._int(20, 40), [t, v] = up ? this._p([[`Zoé a ${s} €. Elle ajoute ${p} € par semaine. On s’arrête quand elle a plus de ${g} €.`, 'argent'], [`Une plante mesure ${s} cm. Elle grandit de ${p} cm par mois. On s’arrête quand elle dépasse ${g} cm.`, 'taille']]) : this._p([[`Un réservoir contient ${s} litres. Il perd ${p} litres par jour. On s’arrête quand il contient moins de ${g} litres.`, 'litres'], [`La batterie est à ${s} %. Elle perd ${p} % par heure. On s’arrête quand elle est à moins de ${g} %.`, 'batterie']]); if ((g - s) % p === 0) continue;
      const c = (o, n) => VarKit.tx([o, '$' + v, n]); return LitKit._q(`${t} Quelle condition manque ?${VarKit.code([{ set: v, e: s }, { until: null, b: [{ add: v, e: up ? p : -p }] }])}`, c(up ? '>' : '<', g), [c(up ? '<' : '>', g), c('=', g), c(up ? '>' : '<', up ? s + p : p)], `On s’arrête quand la valeur est plus ${up ? 'grande' : 'petite'} que ${g}. Cette condition est fausse au départ.`);
    }
  },
  e20() {
    for (;;) {
      const s = this._int(0, 5), p = this._int(3, 7), k = this._int(3, 6), hit = s + k * p, miss = hit + this._int(1, p - 1), a = this._int(20, 60), b = this._int(20, 60), c = (o, n) => VarKit.tx([o, '$n', n]); if (a === b) continue;
      return LitKit._q(`Avec quelle condition cette boucle ne s’arrête-t-elle jamais ?${VarKit.code([{ set: 'n', e: s }, { until: null, b: [{ add: 'n', e: p }] }])}`, c('=', miss), [c('=', hit), c('>', a), c('>', b)], `n contient ${[0, 1, 2].map(i => s + i * p).join(' ; ')}… Il passe de ${s + Math.floor((miss - s) / p) * p} à ${s + Math.ceil((miss - s) / p) * p} : il ne contient jamais ${miss}.`);
    }
  },

  // ---------- sc21 : et, ou, non (facultative : hors des séries mélangées et de l'évaluation) ----------
  a21() {
    const et = Math.random() < 0.5, A = this._int(6, 20), B = A + this._int(6, 20), c = et ? ['et', ['>', 'r', A], ['<', 'r', B]] : ['ou', ['<', 'r', A], ['>', 'r', B]], IN = A + this._int(1, B - A - 1), lo = A - this._int(1, 5), hi = B + this._int(1, 9);
    return LitKit._q(`Pour quel nombre saisi cette condition est-elle vraie ?${VarKit.code([{ si: c, b: [{ say: '"Oui' }] }])}`, String(et ? IN : this._p([lo, hi])), (et ? [lo, hi, this._p([A, B])] : [IN, A, B]).map(String), et ? `« Et » : les deux conditions sont vraies. Le nombre est entre ${A} et ${B}, sans ces deux nombres.` : `« Ou » : une seule condition vraie suffit. Le nombre est plus petit que ${A}, ou plus grand que ${B}.`);
  },
  b21() {
    for (;;) {
      const et = Math.random() < 0.5, A = this._int(7, 12), T = 10 * this._int(12, 15), a = A + this._p([-2, 0, 1, 3]), t = T + this._p([-10, -5, 0, 10]), c1 = a > A, c2 = t < T, ok = et ? c1 && c2 : c1 || c2, P = [{ si: [et ? 'et' : 'ou', ['>', '$âge', A], ['<', '$taille', T]], b: [{ say: '"Oui' }], no: [{ say: '"Non' }] }], S = [`Seulement âge > ${A}`, `Seulement taille < ${T}`, 'Les deux', 'Aucune'], s = c1 ? (c2 ? 2 : 0) : c2 ? 1 : 3; if (!c1 && !c2 && Math.random() < 0.6) continue;
      const long = `âge contient ${a} et taille contient ${t}.${VarKit.code(P)}`, Q = 'Que dit le lutin ?', q = LitKit._q(`${long} ${Q}`, ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui', 'Oui, puis Non', 'Rien'], et ? '« Et » : il faut que les deux conditions soient vraies.' : '« Ou » : il suffit qu’une condition soit vraie.');
      return { ...q, long, subs: [this._step('Quelles conditions sont vraies ?', S[s], S.filter((_, i) => i !== s), `${a} > ${A} est ${c1 ? 'vrai' : 'faux'}. ${t} < ${T} est ${c2 ? 'vrai' : 'faux'}.`.replace(/</g, '&lt;').replace(/>/g, '&gt;')), this._step('Quelle partie est exécutée ?', ok ? 'La partie « alors »' : 'La partie « sinon »', [ok ? 'La partie « sinon »' : 'La partie « alors »', 'Les deux parties', 'Aucune partie'], q.explain), this._last(Q, q)] };
    }
  },
  c21() {
    const A = this._int(5, 15), B = A + this._int(8, 50), e = (k, o, p) => VarKit.tx([k, [o, 'r', A], [p, 'r', B]]), et = Math.random() < 0.5, T = et ? this._p([`Un atelier est réservé à ceux qui ont plus de ${A} ans et moins de ${B} ans.`, `On gagne si le score est entre ${A} et ${B}, sans ces deux nombres.`]) : this._p([`L’entrée est gratuite pour les moins de ${A} ans, et aussi pour les plus de ${B} ans.`, `Une alarme sonne s’il fait moins de ${A} degrés, et aussi s’il fait plus de ${B} degrés.`]);
    return LitKit._q(`${T} Quelle condition faut-il écrire ?`, et ? e('et', '>', '<') : e('ou', '<', '>'), et ? [e('ou', '>', '<'), e('et', '<', '>'), e('ou', '<', '>')] : [e('et', '<', '>'), e('et', '>', '<'), e('ou', '>', '<')], et ? 'Les deux conditions doivent être vraies en même temps : « et ».' : 'Un nombre ne peut pas être petit et grand en même temps : une seule condition suffit, « ou ».');
  },
  d21() {
    const et = Math.random() < 0.5, A = this._int(8, 20), B = A + this._int(8, 30), v = this._p([A - 3, A, A + this._int(1, B - A - 1), B, B + 4]), ok = et ? v > A && v < B : v < A || v > B, c = et ? ['et', ['>', 'r', A], ['<', 'r', B]] : ['ou', ['<', 'r', A], ['>', 'r', B]], [x, y] = this._p([['Gagné', 'Perdu'], ['Ouvert', 'Fermé'], ['Réduit', 'Plein']]);
    return LitKit._q(`On saisit ${v}. Que dit le lutin ?${VarKit.code([{ ask: 'Un nombre ?' }, { si: c, b: [{ say: '"' + x }], no: [{ say: '"' + y }] }])}`, ok ? x : y, [ok ? y : x, `${x}, puis ${y}`, 'Rien'], `${v} ${et ? '&gt;' : '&lt;'} ${A} est ${(et ? v > A : v < A) ? 'vrai' : 'faux'}, ${v} ${et ? '&lt;' : '&gt;'} ${B} est ${(et ? v < B : v > B) ? 'vrai' : 'faux'}. Avec « ${et ? 'et' : 'ou'} », la condition est ${ok ? 'vraie' : 'fausse'}.`);
  },
  e21() {
    const N = this._int(8, 60), o = this._p(['<', '>']), c = (o, n) => VarKit.tx([o, 'r', n]), up = o === '<';
    return LitKit._q(`On saisit un nombre entier. Quelle condition veut dire la même chose ?${VarKit.code([{ si: ['non', [o, 'r', N]], b: [{ say: '"Oui' }] }])}`, up ? c('>', N - 1) : c('<', N + 1), up ? [c('>', N), c('<', N - 1), c('=', N)] : [c('<', N), c('>', N + 1), c('=', N)], `${N} convient aussi, car ${N} ${up ? '&lt;' : '&gt;'} ${N} est faux. Les nombres qui conviennent sont ${N} et les entiers plus ${up ? 'grands' : 'petits'}.`);
  },

  // ---------- sc22 : créer son propre bloc ----------
  a22() {
    for (;;) {
      const c = this._p([30, 40, 50]), name = this._p(['carré', 'triangle']), D = VarKit.def(name, c), X = { call: name }, V = this._mix([[[X, { a: c }, X], 'deux motifs côte à côte'], [[X, { g: 90 }, X], 'un motif posé sur la droite, l’autre tourné vers la gauche'], [[X, { d: 90 }, X], 'deux motifs, l’un tourné vers le bas'], [[{ r: 3, b: [X, { a: c }] }], 'trois motifs côte à côte'], [[X, { g: 180 }, X], 'deux motifs opposés par un sommet'], [[X], 'un seul motif']]), ok = V[0]; if (ok[0].length === 1 && !ok[0][0].r) continue;
      const S = [ok]; for (const v of V.slice(1)) if (S.length < 4 && !S.some(s => VarKit.sameShape(VarKit.run([D, ...s[0]]).segs, VarKit.run([D, ...v[0]]).segs))) S.push(v); if (S.length < 4) continue; const M = this._mix(S), L = s => 'Dessin ' + 'ABCD'[M.indexOf(s)];
      return { ...LitKit._q(`Le bloc ${name} trace un ${name}${name === 'triangle' ? ' équilatéral' : ''} de côté ${c} pas. Le lutin regarde vers la droite. Quel dessin obtient-on ?${VarKit.code(ok[0])}`, L(ok), S.slice(1).map(L), `Le bloc ${name} est utilisé ${ok[0][0].r || 2} fois.${ok[0].some(x => x.a || x.r) ? ' Entre deux motifs, le lutin avance.' : ' Entre les deux motifs, le lutin tourne.'}`), figure: VarKit.minis(M.map(s => [D, ...s[0]]), M.map(s => s[1])) };
    }
  },
  b22() {
    for (;;) {
      const w = 10 * this._int(3, 8), h = 10 * this._int(1, 5), k = this._int(2, 5), p = 2 * (w + h), r = k * (p + w), long = VarKit.code([{ def: 'rectangle', b: [{ r: 2, b: [{ a: w }, { g: 90 }, { a: h }, { g: 90 }] }] }, { r: k, b: [{ call: 'rectangle' }, { a: w }] }]), T = 'Combien de pas le lutin fait-il en tout ?'; if (w === h || new Set([p, w + h, w * h, 2 * w + h]).size < 4) continue;
      const q = this._num(`${T}${long}`, r, [p + w, k * p, k * (w + h)], `À chaque tour : ${p} pas, puis ${w} pas. Calcul : ${k} × ${p + w} = ${r}`); return { ...q, long, subs: [this._stepNum('Combien de pas fait-il pour tracer un seul rectangle ?', p, [w + h, w * h, 2 * w + h], `Deux fois ${w} et ${h} : 2 × ${w + h} = ${p}`), this._stepNum('Combien de fois le bloc rectangle est-il utilisé ?', k, [1, 2 * k, k + 1, k + 2], 'Il est utilisé une fois à chaque tour de la boucle.'), this._last(T, q)] };
    }
  },
  c22() {
    const name = this._p(['carré', 'triangle', 'hexagone']), c = 10 * this._int(2, 5), D = VarKit.def(name, c), s = VarKit.SHAPE[name][0], m = this._p([0, 1, 1, 2]), k = this._int(2, 5), X = { call: name }, M = m === 0 ? [this._p([{ a: c }, { g: 90 }])] : m === 1 ? [{ r: k, b: [X, { a: c }] }] : [X, { a: c }, { r: k, b: [X, { a: c }] }], v = m === 0 ? 0 : m === 1 ? k : k + 1, pl = name + 's';
    return this._num(`Combien ${name === 'hexagone' ? 'd’' : 'de '}${pl} le lutin trace-t-il ?${VarKit.code([D, ...M])}`, v, m === 0 ? [1, s, 2] : [1, s * k, m === 1 ? k + 1 : k, s].filter(x => x !== v), m === 0 ? `Le bloc ${name} est défini, mais il n’est jamais utilisé.` : m === 1 ? `Le bloc ${name} est utilisé à chaque tour : ${k} fois.` : `Une fois avant la boucle, puis ${k} fois dans la boucle : 1 + ${k} = ${v}`);
  },
  d22() {
    for (;;) {
      const w = 10 * this._int(3, 9), h = 10 * this._int(1, 5), k = this._int(0, 3), R = { r: 2, b: [{ a: w }, { g: 90 }, { a: h }, { g: 90 }] }, tri = Math.random() < 0.4; if (w === h) continue;
      if (tri) { const D = VarKit.def('triangle', w), m = k % 2, v = m ? 120 : 3; D.b[0] = m ? { r: 3, b: [{ a: w }, { g: null }] } : { ...D.b[0], r: null }; return this._num(`Ce bloc doit tracer un triangle équilatéral de côté ${w} pas${m ? '' : ', sans repasser sur un trait'}. Quel nombre manque ?${VarKit.code([D])}`, v, m ? [60, 180, 90] : [4, 2, 6], m ? 'L’angle du triangle mesure 60°. Le lutin tourne de 180 − 60 = 120 degrés.' : 'Un triangle a trois côtés : trois tours de boucle.'); }
      if (k === 0) R.r = null; else R.b[k - 1] = k === 2 ? { g: null } : { a: null }; const val = [2, w, 90, h][k];   // nombre de tours, premier côté, angle ou deuxième côté
      return this._num(`Ce bloc doit tracer un rectangle de ${w} pas sur ${h} pas${k ? '' : ', sans repasser sur un trait'}. Quel nombre manque ?${VarKit.code([{ def: 'rectangle', b: [R] }])}`, val, k === 0 ? [4, 3, 1] : k === 2 ? [180, 60, 45] : [k === 1 ? h : w, w + h, 90].filter(x => x !== val), k === 0 ? `Chaque tour trace deux côtés : ${w} et ${h}. Il faut deux tours.` : k === 2 ? 'Un rectangle a des angles droits : on tourne de 90 degrés.' : `Les deux côtés mesurent ${w} et ${h} pas : il manque ${val}.`);
    }
  },
  e22() {
    for (;;) {
      const name = this._p(['carré', 'triangle']), c = 10 * this._int(2, 8), n = c + this._p([-10, 10]), k = this._int(3, 9), P = [VarKit.def(name, c), { r: k, b: [{ call: name }, { a: c + 20 }] }];
      return LitKit._q(`On veut ${k} ${name}s de côté ${n} pas. Quelle ligne faut-il changer ?${this._rows(P)}`, 'Ligne 3', ['Ligne 2', 'Ligne 5', 'Ligne 7'], `Le côté du ${name} est dans la définition, à la ligne 3. Un seul changement suffit pour les ${k} ${name}s.`);
    }
  },

  // ---------- sc23 : frises et rosaces ----------
  a23() {
    const n = this._p([3, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 32]), t = this._dec(360 / n), m = this._p(['carré', 'triangle', 'losange', 'pétale']);
    return this._numd(`Une rosace a ${n} ${m}s, régulièrement répartis sur un tour complet. De combien de degrés le lutin tourne-t-il entre deux ${m}s ?`, t, [this._dec(180 / n), n, this._dec(180 - t), this._dec(360 - t)].filter(v => v > 0), `Un tour complet mesure 360°. Calcul : 360 ÷ ${n} = ${VarKit.n(t)}`, '°');
  },
  b23() {
    for (;;) {
      const name = this._p(['carré', 'triangle']), s = VarKit.SHAPE[name][0], c = 10 * this._int(2, 6), n = this._p([3, 4, 5, 6, 8, 9, 10, 12]), t = 360 / n, r = n * s * c, long = VarKit.code(VarKit.rosace(VarKit.def(name, c), n, t)), T = 'Quelle est la longueur totale tracée, en pas ?'; if (new Set([s * c, n * c, r, 360]).size < 4) continue;
      const q = this._num(`${T}${long}`, r, [s * c, n * c, s * c + n], `Un ${name} mesure ${s} × ${c} = ${s * c} pas. Calcul : ${n} × ${s * c} = ${r}`); return { ...q, long, subs: [this._stepNum(`Combien de ${name}s la rosace a-t-elle ?`, n, [s, n * s, n + 1], `Le bloc ${name} est utilisé ${n} fois.`), this._stepNum('De combien de degrés le lutin tourne-t-il en tout, entre les motifs ?', 360, [t, 180, n * s].filter(x => x !== 360), `Calcul : ${n} × ${t} = 360. C’est un tour complet.`), this._last(T, q)] };
    }
  },
  c23() {
    for (;;) {
      const name = this._p(['carré', 'triangle']), c = 40, D = VarKit.def(name, c), n = this._p([3, 4, 5]), m = n + this._p([1, 2]), F = (k, a) => [VarKit.frise(D, k, a), `une frise de ${k} ${name}s`], O = (k, t) => [VarKit.rosace(D, k, t), `${k} ${name}s autour d’un point, tous les ${t} degrés`], V = this._mix([F(n, 50), O(n, 360 / n), F(m, 50), O(m, m === 7 ? 45 : 360 / m), O(n, 30)]), S = [V[0]]; for (const v of V.slice(1)) if (S.length < 4 && !S.some(s => VarKit.sameShape(VarKit.run(s[0]).segs, VarKit.run(v[0]).segs))) S.push(v); if (S.length < 4) continue;
      const M = this._mix(S), L = s => 'Dessin ' + 'ABCD'[M.indexOf(s)], turn = V[0][0][1].b.some(x => x.g); return { ...LitKit._q(`Le bloc ${name} est déjà défini. Le lutin regarde vers la droite. Quel dessin obtient-on ?${VarKit.code([V[0][0][1]])}`, L(V[0]), S.slice(1).map(L), turn ? `Entre deux motifs, le lutin tourne sans avancer : les ${V[0][0][1].r} motifs partent du même point.` : `Entre deux motifs, le lutin avance, stylo levé : ${V[0][0][1].r} motifs sur une même ligne.`), figure: VarKit.minis(M.map(s => s[0]), M.map(s => s[1])) };
    }
  },
  d23() {
    const n = this._p([5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24]), t = this._dec(360 / n), m = this._p(['carré', 'losange', 'triangle']);
    return this._numd(`Combien de fois faut-il répéter, au minimum, pour faire un tour complet ?${VarKit.code([{ r: null, b: [{ call: m }, { g: t }] }])}`, n, [this._dec(180 / t), t, n + 1, n / 2], `Calcul : 360 ÷ ${VarKit.n(t)} = ${n}`);
  },
  e23() {
    for (;;) {
      const w = 10 * this._int(2, 6), e = 5 * this._int(1, 5), k = this._int(3, 7), m = this._p(['carré', 'triangle équilatéral']); if (e >= w || new Set([w + e, w, e, w - e]).size < 4) continue;
      if (Math.random() < 0.5) return this._num(`Une frise a ${k} motifs : des ${m.replace('carré', 'carrés').replace('triangle équilatéral', 'triangles équilatéraux')} de côté ${w} pas, espacés de ${e} pas. De combien de pas le lutin avance-t-il entre deux motifs ?`, w + e, [w, e, w - e], `Il passe le motif, puis l’espace. Calcul : ${w} + ${e} = ${w + e}`);
      const v = k * w + (k - 1) * e; return this._num(`Une frise a ${k} motifs de ${w} pas de large, espacés de ${e} pas. Quelle est la longueur de la frise, en pas ?`, v, [k * (w + e), k * w, v - e], `Il y a ${k} motifs et ${k - 1} espaces. Calcul : ${k} × ${w} + ${k - 1} × ${e} = ${v}`);
    }
  },

  // ---------- sc24 : plusieurs scripts ensemble ----------
  a24() {
    let E, O, n; do { E = this._p(['drapeau', 'espace', 'lutin']); O = this._p(['drapeau', 'espace', 'lutin'].filter(x => x !== E)); n = this._int(1, 3); } while ((E === 'espace' ? n : O === 'espace' ? 3 - n : 0) > 1);   // « touche espace » tient sur deux lignes : une fois au plus
    const on = this._mix([...Array(n).fill(E), ...Array(3 - n).fill(O)]), B = this._mix([{ dx: 10 * this._int(1, 9) }, { say: '"Bonjour' }, { add: 'score', e: this._int(1, 5) }, { dy: 10 * this._int(1, 9) }]), T = { drapeau: 'On clique sur le drapeau.', espace: 'On appuie sur la touche espace.', lutin: 'On clique sur le lutin.' }[E];
    return this._num(`${T} Combien de scripts sont lancés ?${VarKit.scripts(on.map((o, i) => ({ on: o, b: [B[i]] })))}`, n, [0, 1, 2, 3].filter(x => x !== n), n > 1 ? `Les ${n} sont lancés en même temps.` : 'Un seul commence par cet évènement.');
  },
  _duo() { const n = this._int(3, 8), k = this._int(2, 5), w = this._p([1, 2]), z = this._p([1, 2, 3]), p = 10 * this._int(1, 5), v = this._p(['score', 'chrono', 'points']); return { n, k, w, z, p, v, A: n * w, B: k * z, S: [{ on: 'drapeau', b: [{ r: n, b: [{ wait: w }, { dx: p }] }] }, { on: 'drapeau', b: [{ set: v, e: 0 }, { r: k, b: [{ wait: z }, { add: v, e: 1 }] }] }] }; },
  // Scripts numérotés, l'un sous l'autre
  _two(S) { return S.map((s, i) => `<strong class="scno">Script ${i + 1}</strong>${VarKit.scripts([s])}`).join(''); },
  b24() {
    for (;;) {
      const { A, B, S, n, k, w, z } = this._duo(), m = Math.max(A, B), T = 'Après combien de secondes tout est-il fini ?', long = this._two(S); if (A === B || new Set([A, B, A + B, n, k]).size < 5) continue;
      const q = this._num(`${long}${T}`, m, [A + B, Math.min(A, B), n + k], `Les deux scripts sont exécutés en même temps. Le plus long dure ${m} s.`); return { ...q, long, subs: [this._stepNum('Combien de secondes le script 1 dure-t-il ?', A, [n + w, A + w, w], `${n} tours de ${w} s : ${n} × ${w} = ${A}`), this._stepNum('Combien de secondes le script 2 dure-t-il ?', B, [k + z, B + z, z], `${k} tours de ${z} s : ${k} × ${z} = ${B}`), this._last(T, q)] };
    }
  },
  c24() {
    for (;;) {
      const { S, k, z, v, B, n } = this._duo(), t = this._int(z, B + 2), r = Math.min(k, Math.floor(t / z)); if (z === 1 && Math.random() < 0.7) continue;
      return this._num(`On clique sur le drapeau. Que contient ${v} après ${t},5 secondes ?${VarKit.scripts([S[1]])}`, r, [t, t * z, k, r + 1].filter(x => x !== r), r === k ? `Après ${B} secondes, les ${k} tours sont finis : ${v} contient ${k}.` : `On ajoute 1 toutes les ${z} secondes. En ${t},5 secondes, il y a ${r} tour${r > 1 ? 's' : ''} complet${r > 1 ? 's' : ''}.`.replace('toutes les 1 secondes', 'chaque seconde'));
    }
  },
  d24() {
    for (;;) {
      const { A, B, S, n, k, w, z } = this._duo(); if (Math.abs(A - B) > 4) continue; const R = A < B ? 'Le script 1' : A > B ? 'Le script 2' : 'Les deux en même temps';
      return LitKit._q(`On clique sur le drapeau. Quel script finit en premier ?${this._two(S)}`, R, ['Le script 1', 'Le script 2', 'Les deux en même temps', 'On ne peut pas savoir'].filter(x => x !== R), `Script 1 : ${n} × ${w} = ${A} s. Script 2 : ${k} × ${z} = ${B} s.`);
    }
  },
  e24() {
    for (;;) {
      const { A, B, S, n, k, w, z, p, v } = this._duo(), t = this._int(2, Math.min(A, B) - 1), a = Math.floor(t / w), b = Math.floor(t / z), N = (x, y) => `x vaut ${x}, ${v} vaut ${y}`, W = [[a * p, 0], [n * p, k], [b * p, a], [p * t, t], [a * p, b + 1]].map(q => N(...q)), R = N(a * p, b), U = [...new Set(W)].filter(x => x !== R).slice(0, 3); if (!b || U.length < 3) continue;
      return LitKit._q(`Au départ, x vaut 0. Quelles sont les valeurs après ${t},5 secondes ?${this._two(S)}`, R, U, `Script 1 : ${a} tour${a > 1 ? 's' : ''} complet${a > 1 ? 's' : ''}. Script 2 : ${b} tour${b > 1 ? 's' : ''} complet${b > 1 ? 's' : ''}. Aucun n’attend l’autre.`);
    }
  }
});
for (const kind of [19, 20, 22, 23, 24].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'algo', make() { return AlgoKit.question(kind); } });   // sc21 est facultative

/* ---------- Jeu « La rosace » (3e) : une figure à reproduire, trois nombres à régler (répéter, côté, tourner) ---------- */
const RoseGames = {
  ROUNDS: 6, TURN: [30, 36, 40, 45, 60, 72, 90, 120],
  prog(shape, [n, a, t], frise) { const d = shape === 'losange' ? VarKit.losange(a) : VarKit.def(shape, a); return frise ? VarKit.frise(d, n, t) : VarKit.rosace(d, n, t); },
  // Manche n : motif et nombre de motifs, du plus simple au plus serré
  level(k) {
    const K = AlgoKit, shape = [['carré'], ['triangle'], ['losange', 'triangle'], ['carré', 'triangle'], ['losange'], ['hexagone', 'carré']][k], N = [[3, 4], [4, 5, 6], [5, 6], [8, 9], [8, 10, 9], [9, 10]][k], n = K._p(N), a = 10 * K._int(k < 5 ? 3 : 2, k < 5 ? 6 : 4), goal = [n, a, 360 / n]; let start; do start = [K._int(2, 7), 10 * K._int(2, 7), K._p(this.TURN)]; while (start.some((v, i) => v === goal[i]));
    return { shape: K._p(shape), goal, start, free: [0, 1, 2] };
  }
};
