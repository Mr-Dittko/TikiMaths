/* ===== 2 · DATA QUESTIONS « SCRATCH ET ALGORITHMES » : variables, conditions et événements. Moteur d'exécution ligne par ligne, et questions de 4e (sc12 à sc18). Aucun DOM. Complète AlgoKit. Notes : docs/contenu/scratch_algorithmes_lot3.md =====
   Programme = liste de blocs : { set: 'prix', e } mettre prix à e ; { add: 'prix', e } ajouter e à prix ; { ask: 'Âge ?' } demander ; { say: e } dire ; { dx: 10 }, { dy: 10 } ajouter 10 à x, à y ; { go: [0, 0] } aller à ;
   { r: 5, b: […] } répéter 5 fois ; { si: condition, b: […], no: […] } si … alors, sinon (sans `no` : pas de sinon).
   Expression : nombre, 'r' (le bloc « réponse »), '$prix' (la variable prix), '"Gratuit' (un texte), ['+', gauche, droite] (aussi '−' et '×'). Condition : ['<', gauche, droite] (aussi '=' et '>') ; null = place vide.
   En 3e : { until: condition, b: […] } répéter jusqu'à ce que ; { wait: 1 } attendre 1 seconde ; { a: 50 } avancer, { g: 90 } et { d: 90 } tourner ↺ et ↻, { pen: 0 } relever le stylo, { pen: 1 } stylo en position d'écriture ; { to: 90 } s'orienter à 90, { clear: true } effacer tout ; { def: 'carré', b: […] } définir, { call: 'carré' } utiliser ce bloc ;
   conditions ['et', c1, c2], ['ou', c1, c2], ['non', c], 'touche' (le lutin touche l'objet) ; calcul ['/', a, b]. Un programme qui commence par { on: … } est une liste de scripts : ils sont exécutés en même temps.
   Dans un atelier : { hole: true } est une place vide, `defs` contient des blocs déjà définis (non affichés), et `lock: true` marque un bloc que l'on ne peut pas changer.
   Script : { on: 'droite', b: […] } (voir KEY). Dans un texte HTML, « < » s'écrit &lt; : hx(e) ; dans une réponse (texte brut) : tx(e). */
const VarKit = {
  KEY: { droite: ['flèche droite', '→'], gauche: ['flèche gauche', '←'], haut: ['flèche haut', '↑'], bas: ['flèche bas', '↓'], espace: ['espace', 'espace'] },
  WAY: { droite: 'vers la droite', gauche: 'vers la gauche', haut: 'vers le haut', bas: 'vers le bas' },
  n(v) { return String(v).replace('-', '−').replace('.', ','); },
  esc(s) { return String(s).replace(/</g, '&lt;').replace(/>/g, '&gt;'); },

  // ---------- Exécution ----------
  // m = { r : « réponse » (0 avant « demander »), v : { prix: 5 } }. Un texte vaut 0 dans un calcul ; une variable jamais remplie vaut 0
  val(e, m) {
    if (e === 'r') return m.r; if (!Array.isArray(e)) return typeof e !== 'string' ? e : e[0] === '$' ? (m.v[e.slice(1)] || 0) : e === 'touche' ? !!m.touch : e.slice(1); if (e[0] === 'non') return !this.val(e[1], m);
    const [a, b] = [1, 2].map(i => { const v = this.val(e[i], m); return typeof v === 'string' ? 0 : v; }), d = v => Math.round(v * 1e6) / 1e6; return { '+': () => d(a + b), '−': () => d(a - b), '×': () => d(a * b), '/': () => d(a / b), '<': () => a < b, '=': () => a === b, '>': () => a > b, et: () => a && b, ou: () => a || b }[e[0]]();
  },
  /* steps : une ligne exécutée par étape { at : chemin du bloc, c : bloc, v : variables après la ligne, r, x, y, out : ce que dit le lutin, yes : condition vraie ou non, k : tour, end : la boucle est finie }.
     Chemin : [2] = 3e bloc ; [2, 'b', 0] = premier bloc dans la boucle ou dans « alors » ; [2, 'no', 0] = premier bloc dans « sinon » */
  // Aussi : d (direction, non réduite), n (nombre de traits), T (seconde), endless (arrêté de force : une boucle ne finit pas), segs (traits), ends (fin de chaque script, en secondes)
  LIMIT: 600,
  run(prog, o = {}) {
    const K = this, m = { r: 0, v: { ...(o.v || {}) }, x: (o.at || [0, 0])[0], y: (o.at || [0, 0])[1], d: 90, pen: 1, touch: o.touch }, steps = [], said = [], segs = [], defs = Object.fromEntries([...(o.defs || []), ...prog].filter(c => c.def).map(c => [c.def, [c.b, [prog.indexOf(c), 'b']]])), full = () => steps.length >= K.LIMIT; let T = 0, endless = false;
    const log = (at, c, more) => steps.push({ at, c, v: { ...m.v }, r: m.r, x: m.x, y: m.y, d: m.d, n: segs.length, T, ...more });
    function* go(list, base) { for (let i = 0; i < list.length; i++) {
      const c = list[i], at = [...base, i]; if (full()) { endless = true; return; } if (c.def || c.hole) continue;
      if (c.r !== undefined) { for (let k = 1; k <= c.r; k++) { log(at, c, { k }); yield* go(c.b, [...at, 'b']); } log(at, c, { end: true }); }
      else if (c.until !== undefined) { for (let k = 1; ; k++) { if (full()) { endless = true; return; } if (K.val(c.until, m)) { log(at, c, { end: true, yes: true }); break; } log(at, c, { k, yes: false }); yield* go(c.b, [...at, 'b']); } }
      else if (c.si !== undefined) { const yes = K.val(c.si, m); log(at, c, { yes }); if (yes) yield* go(c.b, [...at, 'b']); else if (c.no) yield* go(c.no, [...at, 'no']); }
      else if (c.call) { log(at, c); if (defs[c.call]) yield* go(...defs[c.call]); }
      else if (c.wait) { log(at, c); yield c.wait; }
      else if (c.ask) { m.r = o.r || 0; log(at, c, { ask: true }); }
      else if (c.say !== undefined) { const out = K.val(c.say, m); said.push(out); log(at, c, { out }); }
      else { if (c.set) m.v[c.set] = K.val(c.e, m); else if (c.add) m.v[c.add] = K.val(['+', '$' + c.add, c.e], m); else if (c.go) [m.x, m.y] = c.go; else if (c.a !== undefined) { const t = m.d * Math.PI / 180, X = m.x + c.a * Math.sin(t), Y = m.y + c.a * Math.cos(t); if (m.pen && c.a) segs.push([m.x, m.y, X, Y]); m.x = X; m.y = Y; } else if (c.g !== undefined) m.d -= c.g; else if (c.d !== undefined) m.d += c.d; else if (c.pen !== undefined) m.pen = c.pen; else if (c.to !== undefined) m.d = c.to; else if (c.clear) segs.length = 0; else { m.x += c.dx || 0; m.y += c.dy || 0; } log(at, c); }
    } }
    // Plusieurs scripts : le prochain bloc exécuté est celui du script qui attend depuis le plus longtemps
    const S = prog[0] && prog[0].on ? prog.map((s, i) => ({ it: go(s.b, [i, 'b']), t: 0 })) : [{ it: go(prog, []), t: 0 }], ends = S.map(() => 0);
    for (;;) { const s = S.filter(s => !s.over).sort((a, b) => a.t - b.t)[0]; if (!s) break; T = s.t; const x = s.it.next(); if (x.done) { s.over = true; ends[S.indexOf(s)] = s.t; } else s.t = Math.round((s.t + x.value) * 100) / 100; }
    return { steps, said, v: m.v, x: m.x, y: m.y, d: m.d, segs, ends, endless };
  },
  out(prog, r) { const s = this.run(prog, { r }).said; return s[s.length - 1]; },   // dernière chose dite quand on saisit r
  size(prog) { return prog.reduce((n, c) => n + 1 + this.size(c.b || []) + this.size(c.no || []), 0); },

  // ---------- Écriture ----------
  // Sur une ligne, avec les parenthèses utiles. m : les blocs sont remplacés par leur valeur (un nombre négatif prend des parenthèses, sauf au début)
  tx(e, m, inner, first = true) {
    if (!Array.isArray(e)) { if (e === null) return '…'; if (typeof e === 'string' && e[0] === '"') return `« ${e.slice(1)} »`; if (e === 'touche') return 'touche coquillage ?'; if (typeof e === 'string' && !m) return e === 'r' ? 'réponse' : e.slice(1); const v = m ? this.val(e, m) : e; return v < 0 && !first ? `(${this.n(v)})` : this.n(v); }
    if (e[0] === 'non') return `non (${this.tx(e[1], m)})`; if (e[0] === 'et' || e[0] === 'ou') return `${this.tx(e[1], m)} ${e[0]} ${this.tx(e[2], m)}`;
    const s = `${this.tx(e[1], m, e[0], first && !(inner === '×' && e[0] !== '×') || inner === '×')} ${e[0]} ${this.tx(e[2], m, e[0] === '−' ? '×' : e[0], false)}`; return inner === '×' && e[0] !== '×' ? `(${s})` : s;
  },
  hx(e, m) { return this.esc(this.tx(e, m)); },
  // Bulles de Scratch : variable orange, réponse bleue, calcul vert, condition pointue
  ex(e) { return e === null ? '<b>…</b>' : e === 'r' ? '<em>réponse</em>' : e === 'touche' ? '<i class="hx">touche coquillage ?</i>' : Array.isArray(e) && e[0] === 'non' ? `<i class="hx">non ${this.ex(e[1])}</i>` : Array.isArray(e) ? `<i${['<', '=', '>', 'et', 'ou'].includes(e[0]) ? ' class="hx"' : ''}>${this.ex(e[1])} ${this.esc(e[0])} ${this.ex(e[2])}</i>` : typeof e === 'string' && e[0] === '$' ? `<em class="va">${e.slice(1)}</em>` : `<b>${typeof e === 'string' ? e.slice(1) : this.n(e)}</b>`; },
  // Bloc : [couleur, HTML]
  line(c) {
    const x = e => this.ex(e);
    return c.on ? ['ev', c.on === 'drapeau' ? 'quand le drapeau est cliqué' : c.on === 'lutin' ? 'quand ce lutin est cliqué' : `quand la touche <b>${this.KEY[c.on][0]}</b> est pressée`] : c.ask ? ['sen', `demander <b>${c.ask}</b> et attendre`] : c.say !== undefined ? ['loo', `dire ${x(c.say)}`] : c.set ? ['var', `mettre <b>${c.set}</b> à ${x(c.e)}`] : c.add ? ['var', `ajouter ${x(c.e)} à <b>${c.add}</b>`]
      : c.until !== undefined ? ['ctl', `répéter jusqu’à ce que ${x(c.until)}`] : c.wait ? ['ctl', `attendre ${x(c.wait)} seconde${c.wait > 1 ? 's' : ''}`] : c.a !== undefined ? ['mvt', `avancer de ${x(c.a)} pas`] : c.g !== undefined ? ['mvt', `tourner ↺ de ${x(c.g)} degrés`] : c.d !== undefined ? ['mvt', `tourner ↻ de ${x(c.d)} degrés`] : c.pen !== undefined ? ['pen', c.pen ? 'stylo en position d’écriture' : 'relever le stylo'] : c.to !== undefined ? ['mvt', `s’orienter à ${x(c.to)}`] : c.clear ? ['pen', 'effacer tout'] : c.def ? ['mine', `définir ${c.def}`] : c.call ? ['mine', c.call] : c.r !== undefined ? ['ctl', `répéter ${x(c.r)} fois`] : c.si !== undefined ? ['ctl', `si ${x(c.si)} alors`] : c.sinon ? ['ctl', 'sinon'] : c.go ? ['mvt', `aller à x : ${x(c.go[0])} y : ${x(c.go[1])}`] : ['mvt', `ajouter ${x(c.dx === undefined ? c.dy : c.dx)} à ${c.dx === undefined ? 'y' : 'x'}`];
  },
  // Le même bloc en texte brut (réponses, boutons)
  words(c) {
    const x = e => this.tx(e);
    return c.on ? (c.on === 'drapeau' ? 'quand le drapeau est cliqué' : c.on === 'lutin' ? 'quand ce lutin est cliqué' : `quand la touche ${this.KEY[c.on][0]} est pressée`) : c.ask ? `demander « ${c.ask} »` : c.say !== undefined ? `dire ${x(c.say)}` : c.set ? `mettre ${c.set} à ${x(c.e)}` : c.add ? `ajouter ${x(c.e)} à ${c.add}` : c.until !== undefined ? `répéter jusqu’à ce que ${x(c.until)}` : c.wait ? `attendre ${x(c.wait)} seconde${c.wait > 1 ? 's' : ''}` : c.a !== undefined ? `avancer de ${x(c.a)} pas` : c.g !== undefined ? `tourner ↺ de ${x(c.g)} degrés` : c.d !== undefined ? `tourner ↻ de ${x(c.d)} degrés` : c.pen !== undefined ? (c.pen ? 'stylo en position d’écriture' : 'relever le stylo') : c.to !== undefined ? `s’orienter à ${x(c.to)}` : c.clear ? 'effacer tout' : c.def ? `définir ${c.def}` : c.call ? c.call : c.r !== undefined ? `répéter ${x(c.r)} fois` : c.si !== undefined ? `si ${x(c.si)} alors` : c.go ? `aller à x : ${x(c.go[0])} y : ${x(c.go[1])}` : `ajouter ${x(c.dx === undefined ? c.dy : c.dx)} à ${c.dx === undefined ? 'y' : 'x'}`;
  },
  // Lignes affichées : { c, d : retrait, at : chemin (absent pour « sinon ») }. « sinon » n'est pas numéroté
  rows(prog, base = [], d = 0) { return prog.flatMap((c, i) => { const at = [...base, i]; return [{ c, d, at }, ...this.rows(c.b || [], [...at, 'b'], d + 1), ...(c.no ? [{ c: { sinon: true }, d }, ...this.rows(c.no, [...at, 'no'], d + 1)] : [])]; }); },
  // Numéro de ligne d'un chemin (1 = la première)
  num(prog, at) { return this.rows(prog).filter(r => r.at).findIndex(r => r.at.join() === at.join()) + 1; },
  // num : lignes numérotées ; flag : bloc du drapeau en haut ; on : chemin de la ligne en cours
  code(prog, o = {}) { let n = 0; const row = r => { const [k, t] = this.line(r.c); return `<span class="sl s${k} d${r.d}${o.on && r.at && r.at.join() === o.on.join() ? ' now' : ''}">${o.num && r.at ? `<u>${++n}</u> ` : ''}${t}</span>`; }; return `<span class="scr vk">${(o.flag ? [row({ c: { on: 'drapeau' }, d: 0 })] : []).concat(this.rows(prog).map(row)).join('')}</span>`; },
  // Plusieurs scripts, l'un sous l'autre
  scripts(list) { return list.map(s => `<span class="scr vk">${[{ c: s, d: 0 }, ...this.rows(s.b)].map(r => { const [k, t] = this.line(r.c); return `<span class="sl s${k} d${r.d}">${t}</span>`; }).join('')}</span>`).join(''); },
  // Tableau de suivi d'une variable : valeur de départ, puis après chaque tour
  track(name, vals) { const td = l => l.map(v => `<td>${typeof v === 'number' ? this.n(v) : v}</td>`).join(''); return `<table class="thtab valtab tours"><tr><th scope="row">Tour</th>${td(['départ', ...vals.slice(1).map((_, i) => i + 1)])}</tr><tr><th scope="row">${name}</th>${td(vals)}</tr></table>`; },
  // Ce que fait une étape, en une phrase (texte brut)
  note(s) {
    const c = s.c, n = v => this.n(v), old = { r: s.r, v: s.v };
    if (c.ask) return `On saisit ${n(s.r)} : « réponse » vaut ${n(s.r)}.`; if (c.say !== undefined) return `Le lutin dit ${typeof s.out === 'string' ? `« ${s.out} »` : n(s.out)}.`; if (c.set) return `${c.set} contient ${n(s.v[c.set])}.`; if (c.add) return `On ajoute ${n(this.val(c.e, old))} : ${c.add} contient ${n(s.v[c.add])}.`;
    if (c.until) return s.end ? `${this.tx(c.until, old)} est vrai : la boucle s’arrête.` : `${this.tx(c.until, old)} est faux : tour ${s.k}.`; if (c.wait) return `Il attend ${n(c.wait)} s.`; if (c.call) return `On exécute le bloc « ${c.call} ».`; if (c.pen !== undefined) return c.pen ? 'Le stylo écrit.' : 'Le stylo est levé.'; if (c.a !== undefined) return `Il avance de ${c.a} pas.`; if (c.g !== undefined || c.d !== undefined) return `Il tourne de ${c.g === undefined ? c.d : c.g}°.`;
    if (c.si) return `${this.tx(c.si, old)} est ${s.yes ? 'vrai : « alors »' : c.no ? 'faux : « sinon »' : 'faux : on saute ce bloc'}.`; if (c.r !== undefined) return s.end ? 'La boucle est finie.' : `Tour ${s.k} sur ${c.r}.`; return `Le lutin est en (${n(s.x)} ; ${n(s.y)}).`;
  },

  // ---------- Ateliers ----------
  /* Défi : { vari: true, say, cards, prog, sol, … } : on touche une place, puis le bloc à y mettre.
     Avec `tests` (nombres saisis) : le lutin doit dire la même chose que `sol` pour chaque nombre (`probe: true` : l'élève choisit lui-même les nombres à tester). Sinon : `v0` = ce que contiennent les variables avant le lancement, on compare leur contenu final et ce qui est dit (`track` : variable suivie tour par tour).
     Toute solution qui donne le bon résultat est acceptée */
  _said(l) { return l.length ? l.map(v => (typeof v === 'string' ? v : this.n(v))).join(' ; ') : '—'; },
  test(t, prog) {
    if (t.tests) { const rows = t.tests.map(r => { const R = this.run(prog, { r }), want = this._said(this.run(t.sol, { r }).said), got = this._said(R.said); return { r, want, got, ok: want === got }; }), bad = rows.find(x => !x.ok), at = bad || rows[0]; return { ok: !bad, rows, steps: this.run(prog, { r: at.r }).steps, at: at.r, msg: !bad ? 'Le programme donne toujours la bonne sortie.' : !prog.some(c => c.ask) ? 'Le programme ne demande rien : « réponse » est vide.' : `Avec ${bad.r}, il ${bad.got === '—' ? 'ne dit rien' : `dit ${bad.got}`}, pas ${bad.want}.` }; }
    const R = this.run(prog, { v: t.v0 }), g = this.run(t.sol, { v: t.v0 }), names = Object.keys(t.v0), bad = names.find(k => R.v[k] !== g.v[k]), say = this._said(R.said) !== this._said(g.said);
    return { ok: !bad && !say, rows: [], steps: R.steps, msg: bad ? `${AlgoKit._up(bad)} contient ${this.n(R.v[bad])}, pas ${this.n(g.v[bad])}.` : say ? (R.said.length ? `Le lutin dit ${this._said(R.said)}. Il faut ${this._said(g.said)}.` : 'Le lutin ne dit rien.') : `À la fin, ${names.map(k => `${k} contient ${this.n(R.v[k])}`).join(', ')}.` };
  },
  // Une carte « si » remplace seulement une condition, une carte « répéter » un nombre de tours : le contenu reste en place
  kind(c) { return c.until !== undefined ? 'until' : c.si !== undefined ? 'si' : c.r !== undefined ? 'r' : 'x'; },
  put(p, c) { return c.until !== undefined ? { ...p, until: c.until } : c.si !== undefined ? { ...p, si: c.si } : c.r !== undefined ? { ...p, r: c.r } : c; },
  copy(prog) { return prog.map(c => ({ ...c, ...(c.b ? { b: this.copy(c.b) } : {}), ...(c.no ? { no: this.copy(c.no) } : {}) })); },
  get(prog, at) { return at.reduce((x, k) => x[k], prog); },
  // Première place vide ({ hole: true }, condition ou nombre de tours manquant), ou null
  hole(prog) { const r = this.rows(prog).find(x => x.at && (x.c.hole || x.c.si === null || x.c.until === null || x.c.r === null)); return r ? r.at : null; },
  // Valeurs d'une variable au départ, puis après chaque tour déjà exécuté
  turns(steps, name) { const l = steps.filter(s => s.k || s.end).map(s => s.v[name] || 0); return l; },
  same(a, b) { return this.words(a) === this.words(b); },
  /* Défi des touches : { keys: ['droite', …], cards: [{ dx: 50 }, …], prog, sol : { droite: { dx: 50 } }, from, to }. Gagné quand le lutin est en A et que chaque touche le déplace dans le bon sens */
  press(prog, key, [x, y]) { const c = prog[key]; return c ? [Math.max(-200, Math.min(200, x + (c.dx || 0))), Math.max(-150, Math.min(150, y + (c.dy || 0)))] : [x, y]; },
  wrongKey(t, prog) { return t.keys.find(k => !prog[k] || !this.same(prog[k], t.sol[k])); }
};

Object.assign(AlgoKit, {
  _up(s) { return s[0].toUpperCase() + s.slice(1); },
  _vp(x, y) { return `(${VarKit.n(x)} ; ${VarKit.n(y)})`; },

  // ---------- sc12 : quand une touche est pressée ----------
  _move(k, n) { return { droite: { dx: n }, gauche: { dx: -n }, haut: { dy: n }, bas: { dy: -n } }[k]; },
  a12() {
    for (;;) {
      const n = 10 * this._int(1, 5), m = this._int(2, 5), x = 10 * this._int(-6, 6), y = 10 * this._int(-6, 6), k = this._p(['droite', 'gauche', 'haut', 'bas']), hor = k === 'droite' || k === 'gauche', s = k === 'droite' || k === 'haut' ? 1 : -1, d = s * n * m, R = this._vp(x + (hor ? d : 0), y + (hor ? 0 : d)), W = [this._vp(x + (hor ? 0 : d), y + (hor ? d : 0)), this._vp(x + (hor ? s * n : 0), y + (hor ? 0 : s * n)), this._vp(x - (hor ? d : 0), y - (hor ? 0 : d))], a = hor ? x : y, v = VarKit.n(a + d); if (new Set([R, ...W]).size < 4 || Math.abs(a + d) > (hor ? 200 : 170)) continue;
      return LitKit._q(`Le lutin est en ${this._vp(x, y)}. On appuie ${m} fois sur ${VarKit.KEY[k][0]}. Où est-il ensuite ?${VarKit.scripts([{ on: k, b: [this._move(k, n)] }])}`, R, W, `Le script est exécuté ${m} fois. Seul ${hor ? 'x' : 'y'} change : il passe de ${VarKit.n(a)} à ${v}.`);
    }
  },
  b12() {
    for (;;) {
      const n = 10 * this._int(1, 4), p = 10 * this._int(1, 4), i = this._int(2, 5), j = this._int(2, 5), x = 10 * this._int(0, 6), y = 10 * this._int(0, 6), X = x + n * i, Y = y + p * j; if (x === y || n === p || i === j || X === Y || X > 220 || Y > 170) continue;
      const R = this._vp(X, Y), W = [this._vp(x + p * j, y + n * i), this._vp(x + n, y + p), this._vp(X, y), this._vp(Y, X)], T = 'Quelles sont ses coordonnées à la fin ?', long = `Le lutin est en ${this._vp(x, y)}. On appuie ${i} fois sur flèche droite, puis ${j} fois sur flèche haut.${VarKit.scripts([{ on: 'droite', b: [{ dx: n }] }, { on: 'haut', b: [{ dy: p }] }])}`, q = LitKit._q(`${long} ${T}`, R, [...new Set(W)].filter(w => w !== R), `Flèche droite change x : ${x} + ${i} × ${n} = ${X}. Flèche haut change y : ${y} + ${j} × ${p} = ${Y}.`); if (new Set(q.choices).size < 4) continue;
      return { ...q, long, subs: [this._step('Que change la touche flèche haut ?', 'Seulement y', ['Seulement x', 'x et y', 'La direction'], `Son script contient « ajouter ${p} à y ».`), this._stepNum(`Combien vaut x après les ${i} appuis sur flèche droite ?`, X, [x + n, n * i, x + p * i], `On ajoute ${n}, ${i} fois : ${x} + ${i} × ${n} = ${X}`), this._last(T, q)] };
    }
  },
  c12() {
    const k = this._p(['droite', 'gauche', 'haut', 'bas']), n = 5 * this._int(1, 12), B = ['droite', 'gauche', 'haut', 'bas'].map(w => [w, VarKit.words(this._move(w, n))]), r = B.find(b => b[0] === k)[1], hor = k === 'droite' || k === 'gauche';
    return LitKit._q(`On veut que la touche ${VarKit.KEY[k][0]} déplace le lutin de ${n} pas ${VarKit.WAY[k]}. Quel bloc faut-il mettre dessous ?`, r, B.filter(b => b[0] !== k).map(b => b[1]), `${hor ? 'À droite ou à gauche, c’est x qui change' : 'En haut ou en bas, c’est y qui change'}. ${this._up(VarKit.WAY[k])}, il ${k === 'droite' || k === 'haut' ? 'augmente' : 'diminue'}.`);
  },
  d12() {
    const mv = 10 * this._int(1, 9), msg = this._p(['Bonjour', 'Bravo', 'Salut', 'Coucou']), B = this._mix([[{ go: [0, 0] }, 'Il va au centre'], [{ say: '"' + msg }, `Il dit « ${msg} »`], [{ dx: mv }, 'Il va à droite'], [{ dx: -mv }, 'Il va à gauche'], [{ dy: mv }, 'Il monte']]).slice(0, 3), E = ['drapeau', 'espace', 'lutin'], i = this._int(0, 2), T = ['On clique sur le drapeau', 'On appuie sur la touche espace', 'On clique sur le lutin'][i];
    return LitKit._q(`${T}. Que fait le lutin ?${VarKit.scripts(E.map((on, j) => ({ on, b: [B[j][0]] })))}`, B[i][1], [...B.filter((_, j) => j !== i).map(b => b[1]), 'Les trois actions'], 'Un événement déclenche seulement le script placé sous lui.');
  },
  e12() {
    for (;;) {
      const n = this._p([5, 10, 15, 20, 25]), m = this._int(3, 9), a = 5 * this._int(-10, 10), k = this._p(['droite', 'haut']), b = a + n * m, c = k === 'droite' ? 'x' : 'y'; if (b > (c === 'x' ? 200 : 170)) continue;
      return this._num(`Pour le lutin, ${c} vaut ${VarKit.n(a)}. Combien de fois faut-il appuyer sur ${VarKit.KEY[k][0]} pour que ${c} vaille ${VarKit.n(b)} ?${VarKit.scripts([{ on: k, b: [this._move(k, n)] }])}`, m, [n * m, m + 1, m - 1], `De ${VarKit.n(a)} à ${VarKit.n(b)}, il y a ${n * m}. Chaque appui ajoute ${n} : ${n * m} ÷ ${n} = ${m}`);
    }
  },

  // ---------- sc13 : la variable ----------
  VAR: ['score', 'vies', 'pièces', 'points', 'total'],
  a13() {
    for (;;) {
      const v = this._p(this.VAR), a = this._int(2, 15), b = this._int(2, 9), c = this._int(2, 9), late = Math.random() < 0.5, P = late ? [{ set: v, e: a }, { add: v, e: b }, { set: v, e: c }, { add: v, e: b + 1 }] : [{ set: v, e: a }, { add: v, e: b }, { add: v, e: c }], r = VarKit.run(P).v[v], W = late ? [a + b + c + b + 1, b + 1, a + b] : [c, a + c, a]; if (new Set([r, ...W]).size < 4 || (late && a === c)) continue;
      return this._num(`Que contient ${v} à la fin ?${VarKit.code(P)}`, r, W, late ? `« Mettre à ${c} » efface l’ancienne valeur. Ensuite : ${c} + ${b + 1} = ${r}` : `On met ${a}, puis on ajoute : ${a} + ${b} + ${c} = ${r}`);
    }
  },
  b13() {
    for (;;) {
      const v = this._p(this.VAR), a = this._int(5, 20), b = this._int(2, 9), c = this._int(1, 12), w = this._p([['set', 'add', 'set'], ['add', 'set', 'add'], ['add', 'add', 'set'], ['set', 'set', 'add']]), e = [b, c, this._int(2, 9)], P = [{ set: v, e: a }, ...w.map((k, i) => ({ [k]: v, e: e[i] }))], S = VarKit.run(P).steps.map(s => s.v[v]); if (new Set([...S, ...e]).size < 6) continue;
      const long = `On lance ce programme.${VarKit.code(P, { num: true })}`, why = i => (w[i - 1] === 'set' ? `« Mettre à » remplace l’ancienne valeur par ${e[i - 1]}.` : `« Ajouter » part de l’ancienne valeur : ${S[i - 1]} + ${e[i - 1]} = ${S[i]}`), bad = i => [w[i - 1] === 'set' ? S[i - 1] + e[i - 1] : e[i - 1], S[i - 1], S[i] + 1], T = `Que contient ${v} après la ligne 4 ?`, q = this._num(`${long} ${T}`, S[3], bad(3), why(3));
      return { ...q, long, subs: [this._stepNum(`Que contient ${v} après la ligne 2 ?`, S[1], bad(1), why(1)), this._stepNum(`Que contient ${v} après la ligne 3 ?`, S[2], bad(2), why(2)), this._last(T, q)] };
    }
  },
  c13() {
    for (;;) {
      const v = this._p(this.VAR), a = this._int(4, 20), b = this._int(2, 9), set = Math.random() < 0.4, W = c => VarKit.words(c); if (a === b || a + b === 2 * a) continue;
      if (set) { if (b >= a) continue; return LitKit._q(`La variable ${v} contient ${a}. On veut qu’elle contienne ${b}. Quel bloc convient ?`, W({ set: v, e: b }), [W({ add: v, e: b }), W({ set: v, e: a }), W({ add: v, e: a })], `« Mettre à ${b} » efface ${a} et le remplace par ${b}.`); }
      return LitKit._q(`La variable ${v} contient ${a}. On veut qu’elle contienne ${a + b}. Quel bloc convient ?`, W({ add: v, e: b }), [W({ set: v, e: b }), W({ add: v, e: a + b }), W({ set: v, e: a })], `Il manque ${b} : ${a} + ${b} = ${a + b}. On ajoute ${b}.`);
    }
  },
  GAIN: [['Dans un jeu, on gagne {n} points', 'score', 1], ['Le joueur perd {n} vies', 'vies', -1], ['On trouve {n} pièces d’or', 'pièces', 1], ['On dépense {n} pièces d’or', 'pièces', -1], ['Une réponse fausse enlève {n} points', 'score', -1], ['La température baisse de {n} degrés', 'température', -1], ['{n} passagers montent dans le bus', 'passagers', 1], ['{n} passagers descendent du bus', 'passagers', -1]],
  d13() {
    const [t, v, s] = this._p(this.GAIN), n = this._int(2, 9), W = (k, e) => VarKit.words({ [k]: v, e });
    return LitKit._q(`${t.replace('{n}', n)}. Quel bloc faut-il exécuter ?`, W('add', s * n), [W('set', n), W('add', -s * n), W('set', -n)], `On part de l’ancienne valeur : c’est « ajouter ». ${s > 0 ? 'Elle augmente' : 'Elle diminue'} de ${n}.`);
  },
  e13() {
    for (;;) {
      const v = this._p(this.VAR), a = this._int(2, 15), b = this._int(2, 9), c = this._int(2, 9), t = a + b + c; if (b === c || a === b || a === c) continue;
      return this._num(`À la fin, ${v} contient ${t}. Quel nombre manque ?${VarKit.code([{ set: v, e: null }, { add: v, e: b }, { add: v, e: c }])}`, a, [t, t - c, t - b], `On enlève ce qui a été ajouté : ${t} − ${b} − ${c} = ${a}`);
    }
  },

  // ---------- sc14 : une variable dans une boucle ----------
  // [variable, départ et ajout, histoire] ; d, a et n sont remplacés
  BOX: [['tirelire', 'Léa a {d} €. Elle ajoute {a} € par semaine, pendant {n} semaines.'], ['timbres', 'Sam a {d} timbres. Il en reçoit {a} par mois, pendant {n} mois.'], ['pages', 'Inès a lu {d} pages. Elle lit {a} pages par jour, pendant {n} jours.'], ['hauteur', 'Une plante mesure {d} cm. Elle grandit de {a} cm par semaine, pendant {n} semaines.'], ['points', 'Noé a {d} points. Il gagne {a} points par partie, pendant {n} parties.']],
  _story(t, d, a, n) { return t.replace('{d}', d).replace('{a}', a).replace('{n}', n); },
  _pile(v, d, a, n, out) { return [{ set: v, e: d }, { r: n, b: [{ add: v, e: a }] }, ...(out ? [{ say: '$' + v }] : [])]; },
  _dan() { for (;;) { const d = this._int(3, 30), a = this._int(2, 9), n = this._int(3, 8); if (d !== a && a !== n && d !== n && d % a && (d !== 20 || a !== 8)) return [d, a, n]; } },
  a14() {
    const [d, a, n] = this._dan(), v = this._p(this.BOX)[0], r = d + a * n;
    return this._num(`Que dit le lutin ?${VarKit.code(this._pile(v, d, a, n, true))}`, r, [a * n, r + a, d + a], `On part de ${d}. On ajoute ${a}, ${n} fois : ${d} + ${n} × ${a} = ${r}`);
  },
  b14() {
    for (;;) {
      const [d, a, n] = this._dan(), [v, t] = this._p(this.BOX), r = d + a * n, long = `${this._story(t, d, a, n)}${VarKit.code(this._pile(v, d, a, n), { num: true })}`, T = `Que contient ${v} à la fin ?`; if (new Set([d + a, d + 2 * a, r, d, a, a * n]).size < 6) continue; const q = this._num(`${long} ${T}`, r, [a * n, r + a, r - a], `${n} tours ajoutent ${n} × ${a} = ${n * a}. Avec le départ : ${d} + ${n * a} = ${r}`);
      return { ...q, long, subs: [this._stepNum(`Que contient ${v} après le 1er tour ?`, d + a, [a, d, d + 2 * a], `On part de ${d}, on ajoute ${a} : ${d} + ${a} = ${d + a}`), this._stepNum(`Et après le 2e tour ?`, d + 2 * a, [d + a, 2 * a, d + 3 * a], `On repart de ${d + a} : ${d + a} + ${a} = ${d + 2 * a}`), this._last(T, q)] };
    }
  },
  c14() {
    for (;;) {
      const d = this._int(3, 30), a = this._int(3, 9), n = 4, v = this._p(['total', 'score', 'pages']), k = this._int(2, 4), L = Array.from({ length: n + 1 }, (_, i) => d + a * i), r = L[k]; if (d === a) continue;
      return this._num(`Voici le suivi de ce programme. Quel nombre manque ?${VarKit.code(this._pile(v, d, a, n))}${VarKit.track(v, L.map((x, i) => (i === k ? '?' : x)))}`, r, [r + a, a * k, L[k - 1] + 1], `À chaque tour, on ajoute ${a} : ${L[k - 1]} + ${a} = ${r}`);
    }
  },
  d14() {
    const [d, a, n] = this._dan(), v = this._p(this.BOX)[0], r = d + a * n;
    return this._num(`Le lutin dit ${r}. Quel nombre manque ?${VarKit.code(this._pile(v, d, a, null, true))}`, n, [a * n, n + 1, n - 1], `On a ajouté ${r} − ${d} = ${a * n}. Chaque tour ajoute ${a} : ${a * n} ÷ ${a} = ${n}`);
  },
  e14() {
    const [d, a, n] = this._dan(), v = this._p(this.BOX)[0], inn = Math.random() < 0.7, r = inn ? d + a : d + a * n, P = inn ? [{ r: n, b: [{ set: v, e: d }, { add: v, e: a }] }, { say: '$' + v }] : this._pile(v, d, a, n, true);
    return this._num(`Regarde bien ce que contient la boucle. Que dit le lutin ?${VarKit.code(P)}`, r, [inn ? d + a * n : d + a, n * (d + a), a * n], inn ? `À chaque tour, ${v} revient à ${d}. Après le dernier tour : ${d} + ${a} = ${r}` : `${this._up(v)} est mis à ${d} une seule fois, avant la boucle : ${d} + ${n} × ${a} = ${r}`);
  },

  // ---------- sc15 : si … alors, sinon ----------
  // [question, seuils, deux sorties]
  GATE: [['Âge ?', [8, 16], [3, 12]], ['Taille en cm ?', [110, 150], [2, 9]], ['Nombre de billets ?', [5, 15], [4, 12]], ['Distance en km ?', [10, 40], [2, 15]]],
  _gate() { for (;;) { const [ask, [lo, hi], [a, b]] = this._p(this.GATE), N = this._int(lo, hi), s = this._p(['<', '>']), p = this._int(a, b), q = this._int(a, b); if (p === q || (ask === 'Âge ?' && N === 12)) continue; return { ask, N, s, p, q, P: [{ ask }, { si: [s, 'r', N], b: [{ say: p }], no: [{ say: q }] }] }; } },
  _near(N) { return this._p([N, N - 1, N + 1, N - this._int(2, 5), N + this._int(2, 9)]); },
  a15() {
    for (;;) {
      const { N, s, p, q, P } = this._gate(), r = this._near(N), yes = VarKit.val([s, 'r', N], { r, v: {} }), R = yes ? p : q, O = yes ? q : p; if (r === p || r === q) continue;
      return LitKit._q(`On saisit ${r}. Que dit le lutin ?${VarKit.code(P)}`, String(R), [String(O), `${p}, puis ${q}`, String(r)], `${r} ${VarKit.esc(s)} ${N} est ${yes ? 'vrai : on exécute « alors »' : 'faux : on exécute « sinon »'}.`);
    }
  },
  b15() {
    for (;;) {
      const N = this._int(5, 20), s = this._p(['<', '>']), r = this._near(N), a = this._int(2, 6), c = this._int(2, 12), A = ['×', 'r', a], B = this._p([['+', 'r', c], ['−', 'r', c]]), [X, Y] = this._mix([A, B]), yes = VarKit.val([s, 'r', N], { r, v: {} }), m = { r, v: {} }, E = yes ? X : Y, F = yes ? Y : X, v = VarKit.val(E, m), w = VarKit.val(F, m); if (r < 2 || v < 0 || w < 0 || new Set([v, w, r, N]).size < 4) continue;
      const long = `On saisit ${r}.${VarKit.code([{ ask: 'Un nombre ?' }, { si: [s, 'r', N], b: [{ say: X }], no: [{ say: Y }] }])}`, T = 'Que dit le lutin ?', q = this._num(`${long} ${T}`, v, [w, r, v + w], `Il exécute « ${yes ? 'alors' : 'sinon'} » : ${VarKit.tx(E, m)} = ${v}`);
      return { ...q, long, subs: [this._stepNum('Dans la condition, par quel nombre remplace-t-on « réponse » ?', r, [N, v, w], `« réponse » contient le nombre saisi : ${r}.`), this._step('Quelle partie est exécutée ?', yes ? 'La partie « alors »' : 'La partie « sinon »', [yes ? 'La partie « sinon »' : 'La partie « alors »', 'Les deux parties', 'Aucune des deux'], `${r} ${VarKit.esc(s)} ${N} est ${yes ? 'vrai' : 'faux'}.`), this._last(T, q)] };
    }
  },
  c15() {
    for (;;) {
      const v = this._p(['prix', 'total']), p = this._int(15, 60), N = this._int(5, 15), red = this._int(2, 9), r = this._near(N), yes = r > N, R = yes ? p - red : p; if (r < 1 || r === p || r === p - red) continue;
      return this._num(`On saisit ${r}. Que dit le lutin ?${VarKit.code([{ ask: 'Nombre de billets ?' }, { set: v, e: p }, { si: ['>', 'r', N], b: [{ add: v, e: -red }] }, { say: '$' + v }])}`, R, [yes ? p : p - red, p + red, r], yes ? `${r} &gt; ${N} est vrai : on enlève ${red}. ${p} − ${red} = ${R}` : `${r} &gt; ${N} est faux, et il n’y a pas de « sinon » : ${v} ne change pas.`);
    }
  },
  d15() {
    for (;;) {
      const { N, s, p, q, P } = this._gate(), alors = Math.random() < 0.5, ok = r => VarKit.val([s, 'r', N], { r, v: {} }) === alors, C = [...new Set([N, N - 1, N + 1, N - this._int(2, 5), N + this._int(2, 9), N + this._int(10, 14)])], G = C.filter(ok), B = this._mix(C.filter(r => !ok(r))); if (B.length < 3) continue; if (!alors && !B.slice(0, 3).includes(s === '<' ? N - 1 : N + 1)) continue;
      const r = this._p(G); return { ...this._num(`Le lutin a dit ${alors ? p : q}. Quel nombre a-t-on pu saisir ?${VarKit.code(P)}`, r, B, `Il a exécuté « ${alors ? 'alors' : 'sinon'} », donc la condition est ${alors ? 'vraie' : 'fausse'} : ${r} convient.`), write: undefined };
    }
  },
  e15() {
    for (;;) {
      const { ask, N, s, p, q } = this._gate(), r = this._near(N), yes = VarKit.val([s, 'r', N], { r, v: {} }), P = [{ ask }, { si: [s, 'r', N], b: [{ say: p }], no: [{ say: q }] }, { say: '"Merci' }]; if (r < 1) continue;
      return LitKit._q(`On saisit ${r}. Quelle ligne n’est pas exécutée ?${VarKit.code(P, { num: true })}`, `Ligne ${yes ? 4 : 3}`, [`Ligne ${yes ? 3 : 4}`, 'Ligne 2', 'Ligne 5'], `${r} ${VarKit.esc(s)} ${N} est ${yes ? 'vrai : on n’exécute pas « sinon »' : 'faux : on n’exécute pas « alors »'}. La ligne 5 est exécutée dans les deux cas.`);
    }
  },

  // ---------- sc16 : écrire la bonne condition (nombres entiers) ----------
  // [phrase, condition juste, trois fausses]
  _cond(N, k) { const c = (s, n) => [s, 'r', n]; return [[`au moins ${N}`, c('>', N - 1), [c('>', N), c('<', N), c('=', N)]], [`au plus ${N}`, c('<', N + 1), [c('<', N), c('>', N), c('=', N)]], [`plus de ${N}`, c('>', N), [c('>', N - 1), c('<', N), c('>', N + 1)]], [`moins de ${N}`, c('<', N), [c('<', N + 1), c('>', N), c('<', N - 1)]]][k]; },
  // [début de la phrase, unité]
  RULE: [['Il faut avoir', 'ans', 4, 18], ['Le groupe doit compter', 'personnes', 5, 30], ['Il faut acheter', 'places', 3, 12], ['Il faut marquer', 'points', 10, 50]],
  _rule() { const [t, u, lo, hi] = this._p(this.RULE); let N; do N = this._int(lo, hi); while (N === 12); return { t, u, N }; },
  a16() {
    const { t, u, N } = this._rule(), k = this._p([0, 0, 1, 1, 2, 3]), [w, good, bad] = this._cond(N, k);
    return LitKit._q(`${t} ${w} ${u} (nombre entier). Quelle condition convient ?`, VarKit.tx(good), bad.map(c => VarKit.tx(c)), k < 2 ? `${N} est accepté. Avec ${VarKit.esc(good[0])}, il faut écrire ${good[2]} pour garder ${N}.` : `${N} n’est pas accepté : on écrit ${VarKit.hx(good)}.`);
  },
  b16() {
    const { t, u, N } = this._rule(), k = this._int(0, 1), [w, good, bad] = this._cond(N, k), long = `${t} ${w} ${u} pour entrer. Le nombre saisi est entier.`, T = 'Quelle condition laisse entrer ?', q = LitKit._q(`${long} ${T}`, VarKit.tx(good), bad.map(c => VarKit.tx(c)), `${k ? N + 1 : N - 1} est refusé et ${N} est accepté : on écrit ${VarKit.hx(good)}.`);
    return { ...q, long, subs: [this._stepNum(k ? 'Quel est le plus grand nombre accepté ?' : 'Quel est le plus petit nombre accepté ?', N, [N - 1, N + 1, N + 2], `« ${this._up(w.replace(` ${N}`, ''))} ${N} » : ${N} est accepté.`), this._stepNum(k ? 'Quel est le plus petit nombre refusé ?' : 'Quel est le plus grand nombre refusé ?', k ? N + 1 : N - 1, [N, k ? N - 1 : N + 1, k ? N + 2 : N - 2], `C’est l’entier juste ${k ? 'après' : 'avant'} ${N}.`), this._last(T, q)] };
  },
  c16() {
    const N = this._int(6, 60), s = this._p(['<', '>', '=']), good = { '<': N - 1, '>': N + 1, '=': N }[s], bad = { '<': [N, N + 1, N + this._int(3, 9)], '>': [N, N - 1, N - this._int(3, 5)], '=': [N - 1, N + 1, 2 * N] }[s];
    return { ...this._num(`Pour quel nombre saisi cette condition est-elle vraie ?<span class="scr vk"><span class="sl sctl">si ${VarKit.ex([s, 'r', N])} alors</span></span>`, good, bad, s === '=' ? `Seul ${N} est égal à ${N}.` : `${VarKit.n(good)} ${VarKit.esc(s)} ${N} est vrai. ${N} ${VarKit.esc(s)} ${N} est faux.`), write: undefined };
  },
  d16() {
    const N = this._int(5, 40), lt = Math.random() < 0.5, c = [lt ? '<' : '>', 'r', N], R = lt ? N - 1 : N + 1, F = (n, w) => `${n} ou ${w}`, [me, no] = lt ? ['moins', 'plus'] : ['plus', 'moins'];
    return LitKit._q(`On saisit un nombre entier. La condition « ${VarKit.hx(c)} » est vraie. Que sait-on de ce nombre ?`, F(R, me), [F(N, me), F(N, no), F(R, no)], `${N} est exclu. Le premier entier qui convient est ${R}.`);
  },
  e16() {
    const { t, u, N } = this._rule(), k = this._int(0, 1), w = k ? `au plus ${N}` : `au moins ${N}`, c = (s, n) => [s, 'r', n], good = k ? c('>', N) : c('<', N), bad = k ? [c('<', N + 1), c('>', N - 1), c('>', N + 1)] : [c('>', N - 1), c('<', N + 1), c('<', N - 1)];
    return LitKit._q(`${t} ${w} ${u} (nombre entier). Quelle condition manque ?${VarKit.code([{ si: null, b: [{ say: '"Refusé' }], no: [{ say: '"Accepté' }] }])}`, VarKit.tx(good), bad.map(x => VarKit.tx(x)), `« Alors » dit « Refusé ». La condition décrit donc les nombres refusés : ${VarKit.hx(good)}.`);
  },

  // ---------- sc17 : écrire un programme ----------
  // [histoire, question posée, variable] : f fixe, p par unité
  SHOP: [['Louer un vélo coûte {f} €, puis {p} € par heure.', 'Nombre d’heures ?', 'prix', 'heures', 'Le nombre d’heures'], ['La piscine coûte {f} € d’abonnement, puis {p} € par entrée.', 'Nombre d’entrées ?', 'prix', 'entrées', 'Le nombre d’entrées'], ['Un taxi coûte {f} €, puis {p} € par kilomètre.', 'Distance ?', 'prix', 'kilomètres', 'La distance en kilomètres'], ['La livraison coûte {f} €, et chaque pizza coûte {p} €.', 'Nombre de pizzas ?', 'prix', 'pizzas', 'Le nombre de pizzas'], ['L’entrée du parc coûte {f} €, puis chaque manège coûte {p} €.', 'Nombre de manèges ?', 'prix', 'manèges', 'Le nombre de manèges']],
  _shop() { const s = this._p(this.SHOP); for (;;) { const f = this._int(2, 15), p = this._int(2, 9); if (f !== p && !(f === 5 && p === 3)) return { f, p, t: s[0].replace('{f}', f).replace('{p}', p), ask: s[1], v: s[2], u: s[3], inn: s[4] }; } },
  _rate(f, p) { return ['+', ['×', 'r', p], f]; },
  a17() {
    const { f, p, t, ask } = this._shop();
    return LitKit._q(`${t} Que met-on dans « dire » ?${VarKit.code([{ ask }, { say: null }])}`, VarKit.tx(this._rate(f, p)), [VarKit.tx(this._rate(p, f)), VarKit.tx(['×', ['+', 'r', f], p]), VarKit.tx(['+', ['+', 'r', p], f])], `On multiplie le nombre saisi par ${p}, puis on ajoute ${f} une seule fois.`);
  },
  b17() {
    for (;;) {
      const { f, p, t, u, inn } = this._shop(), h = this._int(3, 9), r = h * p + f, F = this._rate(f, p); if (new Set([h, f, p, r, h * p, h * f + p, (h + f) * p]).size < 7) continue;
      const long = `${t} Écris un programme qui donne le prix.`, T = `On teste avec ${h} ${u}. Que doit dire le lutin ?`, q = this._num(`${t} Un programme donne le prix. ${T}`, r, [h * f + p, h * p, (h + f) * p], `Calcul : ${h} × ${p} + ${f} = ${r}`);
      return { ...q, long, subs: [this._step('Que doit demander le lutin ?', inn, ['Le prix total', `Le nombre ${f}`, 'Ton prénom'], 'C’est l’entrée : ce nombre change d’un client à l’autre.'), this._step('Quelle formule donne le prix ?', VarKit.tx(F), [VarKit.tx(this._rate(p, f)), VarKit.tx(['×', ['+', 'r', f], p]), VarKit.tx(['×', 'r', p])], `On paie ${p} € par unité, et ${f} € une seule fois.`), this._last(T, q)] };
    }
  },
  c17() {
    const { f, p, t, ask, v } = this._shop(), B = [{ ask }, { set: v, e: ['×', 'r', p] }, { add: v, e: f }, { say: '$' + v }], M = this._mix([0, 1, 2, 3]), L = o => o.map(i => 'ABCD'[M.indexOf(i)]).join(' ; ');
    return LitKit._q(`${t} Dans quel ordre ranger ces blocs ?${VarKit.code(M.map(i => B[i]), { num: true }).replace(/<u>(\d)<\/u>/g, (_, k) => `<u>${'ABCD'[k - 1]}</u>`)}`, L([0, 1, 2, 3]), [L([0, 2, 1, 3]), L([1, 0, 2, 3]), L([0, 1, 3, 2])], `On demande, on met ${p} fois la réponse dans ${v}, on ajoute ${f}, puis on dit le résultat.`);
  },
  d17() {
    for (;;) {
      const a = this._int(2, 5), b = this._int(1, 9), k = this._int(2, 4), r = this._int(-5, 9), x = r * a + b, y = x * k, V = ['×', 'r', a]; if (!r || [3, 5, 2].join() === [a, b, k].join() || new Set([y, x, r * a * k + b, r * a + b * k]).size < 4) continue;
      const P = [{ ask: 'Un nombre ?' }, { set: 'résultat', e: ['+', V, b] }, { set: 'résultat', e: ['×', '$résultat', k] }, { say: '$résultat' }], m = { r, v: {} }; return LitKit._q(`On saisit ${VarKit.n(r)}. Que dit le lutin ?${VarKit.code(P)}`, VarKit.n(y), [x, r * a * k + b, r * a + b * k].map(z => VarKit.n(z)), `Ligne 2 : ${VarKit.tx(['+', V, b], m)} = ${VarKit.n(x)}. Ligne 3 : ${VarKit.n(x)} × ${k} = ${VarKit.n(y)}`);
    }
  },
  e17() {
    const { f, p, t, ask, v } = this._shop(), B = [{ ask }, { set: v, e: ['×', 'r', p] }, { add: v, e: f }, { say: '$' + v }], k = this._int(0, 3), W = B.map(c => VarKit.words(c)), pos = ['au début', 'après la ligne 1', 'après la ligne 2', 'à la fin'][k];
    return LitKit._q(`${t} Il manque un bloc, ${pos}. Lequel ?${VarKit.code(B.filter((_, i) => i !== k), { num: true })}`, W[k], W.filter((_, i) => i !== k), ['Sans « demander », « réponse » est vide.', `Il faut d’abord calculer ${p} fois la réponse.`, `Il faut aussi compter les ${f} € fixes.`, 'Sans « dire », on ne voit pas le résultat.'][k]);
  },

  // ---------- sc18 : tester et corriger ----------
  a18() {
    for (;;) {
      const a = this._int(2, 5), r0 = this._int(1, 9), b = (a - 1) * r0, N = [...new Set([0, r0 + 1, r0 + 2, r0 - 1, 10, a].filter(x => x >= 0 && x !== r0))]; if (b < 2 || (a === 2 && r0 === 2)) continue;
      return this._num(`Le lutin doit multiplier par ${a} le nombre saisi. Ce programme est faux. Avec quel nombre ne voit-on pas l’erreur ?${VarKit.code([{ ask: 'Un nombre ?' }, { say: ['+', 'r', b] }])}`, r0, this._mix(N).slice(0, 3), `${r0} × ${a} = ${r0 * a} et ${r0} + ${b} = ${r0 + b} : même résultat. Il faut tester d’autres nombres.`);
    }
  },
  b18() {
    for (;;) {
      const { f, p, t, ask, v, u } = this._shop(), h = this._int(3, 8), k = this._int(0, 1), A = k ? [{ set: v, e: ['+', 'r', p] }, { add: v, e: f }] : [{ set: v, e: ['×', 'r', p] }, { set: v, e: f }], P = [{ ask }, ...A, { say: '$' + v }], want = h * p + f, got = VarKit.out(P, h); if (new Set([want, got, h * p, h * f + p, f, p, h]).size < (k ? 7 : 6)) continue;
      const long = `${t} Ce programme est faux. On le teste avec ${h} ${u}.${VarKit.code(P, { num: true })}`, bad = k ? 2 : 3, T = 'Quelle ligne est fausse ?', q = LitKit._q(`${long} ${T}`, `Ligne ${bad}`, [1, 2, 3, 4].filter(x => x !== bad).map(x => `Ligne ${x}`), k ? `Il faut multiplier par ${p}, pas ajouter ${p}.` : `« Mettre à ${f} » efface le calcul. Il faut « ajouter ${f} ».`);
      return { ...q, long, subs: [this._stepNum('Quel prix faut-il obtenir ?', want, [h * p, h * f + p, want + p], `Calcul : ${h} × ${p} + ${f} = ${want}`), this._stepNum('Que dit ce programme ?', got, [want, h * p, got + h], k ? `Il calcule ${h} + ${p} + ${f} = ${got}` : `La ligne 3 met ${f} dans ${v} : il dit ${f}.`), this._last(T, q)] };
    }
  },
  c18() {
    const { f, p, t, ask, v } = this._shop(), k = this._int(0, 2), good = [{ set: v, e: ['×', 'r', p] }, { add: v, e: f }, { say: '$' + v }][k], bad = [{ set: v, e: ['+', 'r', p] }, { set: v, e: f }, { say: 'r' }][k], P = [{ ask }, { set: v, e: ['×', 'r', p] }, { add: v, e: f }, { say: '$' + v }]; P[k + 1] = bad;
    const W = [[{ set: v, e: ['×', 'r', f] }, { add: v, e: ['×', 'r', f] }, { set: v, e: p }], [{ add: v, e: p }, { set: v, e: p }, { add: v, e: 'r' }], [{ say: f }, { say: '"' + v }, { say: ['+', 'r', f] }]][k];
    return LitKit._q(`${t} La ligne ${k + 2} est fausse. Par quoi la remplacer ?${VarKit.code(P, { num: true })}`, VarKit.words(good), W.map(c => VarKit.words(c)), [`Chaque unité coûte ${p} € : on multiplie.`, `On garde le calcul de la ligne 2 et on ajoute ${f}.`, `Le résultat est dans ${v}, pas dans « réponse ».`][k]);
  },
  d18() {
    const { t, u, N } = this._rule(), k = this._int(0, 1), s = k ? '<' : '>', far = this._int(3, 6);
    return this._num(`${t} ${k ? 'au plus' : 'au moins'} ${N} ${u} pour entrer. Ce programme a une erreur. Avec quel nombre la voit-on ?${VarKit.code([{ ask: 'Un nombre ?' }, { si: [s, 'r', N], b: [{ say: '"Entrez' }], no: [{ say: '"Refusé' }] }])}`, N, [N - 1, N + 1, k ? N + far : Math.max(0, N - far)], `${N} est accepté, mais ${N} ${VarKit.esc(s)} ${N} est faux : le lutin dit « Refusé ». On teste toujours la limite.`);
  },
  e18() {
    for (;;) {
      const [d, a, n] = this._dan(), [v, t] = this._p(this.BOX), k = this._int(0, 2), x = [d, n, a], off = this._p([-1, 1]), y = x.map((z, i) => (i === k ? z + off : z)), P = this._pile(v, y[0], y[2], y[1], true); if (y.some(z => z < 2)) continue;
      return LitKit._q(`${this._story(t, d, a, n)} Quelle ligne est fausse ?${VarKit.code(P, { num: true })}`, `Ligne ${k + 1}`, [1, 2, 3, 4].filter(i => i !== k + 1).map(i => `Ligne ${i}`), ['Le nombre de départ', 'Le nombre de tours', 'Le nombre ajouté'][k] + ` doit être ${x[k]}, pas ${y[k]}.`);
    }
  }
});
for (const kind of [12, 13, 14, 15, 16, 17, 18].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'algo', make() { return AlgoKit.question(kind); } });

/* ---------- Jeu « Le contrôleur » (4e) : le programme avance ligne par ligne ; on dit ce que contient la variable, ou quelle ligne est exécutée ensuite ---------- */
const ControlGames = {
  ROUNDS: 5,
  // Programme de la manche n (0 = la première) : { prog, r (nombre saisi), v (variable) }
  program(n) {
    const K = AlgoKit, I = (a, b) => K._int(a, b), v = K._p(K.VAR), N = I(8, 15), r = K._near(N), s = K._p(['<', '>']), a = I(5, 20), b = I(2, 9), c = I(2, 9);
    return [
      () => ({ v, prog: [{ set: v, e: a }, { add: v, e: b }, { set: v, e: c }, { add: v, e: I(2, 9) }] }),
      () => ({ v, r, prog: [{ ask: 'Âge ?' }, { set: v, e: a }, { si: [s, 'r', N], b: [{ add: v, e: b }], no: [{ add: v, e: -I(1, 4) }] }, { say: '$' + v }] }),
      () => ({ v, prog: [{ set: v, e: a }, { r: 3, b: [{ add: v, e: b }] }, { say: '$' + v }] }),
      () => ({ v, r, prog: [{ ask: 'Un nombre ?' }, { set: v, e: ['×', 'r', I(2, 5)] }, { si: [K._p(['<', '>']), '$' + v, I(20, 50)], b: [{ set: v, e: c }] }, { add: v, e: b }] }),
      () => ({ v, prog: [{ set: v, e: a }, { r: 2, b: [{ add: v, e: b }] }, { si: ['>', '$' + v, a + I(3, 18)], b: [{ set: v, e: 0 }], no: [{ add: v, e: 10 }] }] })][n]();
  },
  // Questions d'une manche, dans l'ordre : { i : étape, t, choices, right, why }. Ligne en cours : steps[i].at
  level(n) {
    for (;;) {
      const g = this.program(n), R = VarKit.run(g.prog, { r: g.r }), S = R.steps, L = VarKit.rows(g.prog).filter(x => x.at), num = i => (i < S.length ? VarKit.num(g.prog, S[i].at) : 0), name = k => (k ? `Ligne ${k}` : 'Aucune : c’est la fin'), qs = []; let first = true;
      S.forEach((s, i) => {
        const c = s.c, me = num(i), before = i ? S[i - 1].v[g.v] : undefined;
        if (c.set || c.add) { const now = s.v[g.v], e = VarKit.val(c.e, { r: s.r, v: i ? S[i - 1].v : {} }); if (first) { first = false; return; } const w = [c.set ? before + e : e, before, now + 1, now + 2, now - 1].filter(x => x !== now), q = LitKit._q('', VarKit.n(now), [...new Set(w)].map(x => VarKit.n(x)), ''); qs.push({ i, t: `La ligne ${me} est exécutée. Que contient ${g.v} ?`, choices: q.choices, right: q.answerIndex, why: c.set ? `« Mettre à » remplace l’ancienne valeur : ${g.v} contient ${VarKit.n(now)}.` : `${VarKit.n(before)} ${e < 0 ? '−' : '+'} ${Math.abs(e)} = ${VarKit.n(now)}` }); }
        else if (c.si || s.end) { const to = num(i + 1), all = [...L.map((_, k) => k + 1), 0].filter(k => k !== to), near = c.si ? [me + 1, me + 2, me + 3 > L.length ? 0 : me + 3, me, me - 1] : [me + 1, me, 1, 0, 2], w = [...near.filter(k => all.includes(k)), ...all], q = LitKit._q('', name(to), [...new Set(w)].map(name), ''); qs.push({ i, t: s.end ? `Les ${c.r} tours sont finis. Quelle ligne est exécutée ensuite ?` : `Le lutin lit la ligne ${me}. Quelle ligne est exécutée ensuite ?`, choices: q.choices, right: q.answerIndex, why: `${VarKit.note(s)} ${to ? name(to) + '.' : 'C’est la fin du programme.'}` }); }
      });
      if (qs.every(q => new Set(q.choices).size === 4) && S.every(s => s.v[g.v] === undefined || s.v[g.v] >= 0)) return { ...g, steps: S, qs };
    }
  }
};
