/* ===== 2 · DATA QUESTIONS « SCRATCH ET ALGORITHMES » : les deux brevets (3e, sc25 et sc26), figures faites de carrés et de triangles, algorithme à deux chemins. Aucun DOM. Complète VarKit et AlgoKit. Notes : docs/contenu/scratch_algorithmes_lot5.md ===== */
Object.assign(VarKit, {
  // Les deux blocs du sujet : le carré tourne à gauche, le triangle équilatéral tourne à droite
  pair(c) { return [this.def('carré', c), { def: 'triangle', b: [{ r: 3, b: [{ a: c }, { d: 120 }] }] }]; },
  init(x = 0, y = 0) { return { def: 'initialisation', b: [{ go: [x, y] }, { to: 90 }, { clear: true }, { pen: 1 }] }; },
  // Deux blocs définis, côte à côte
  two(p, q, t = ['Bloc 2', 'Bloc 3']) { return `<span class="scduo"><span><strong>${t[0]}</strong>${this.code(p)}</span><span><strong>${t[1]}</strong>${this.code(q)}</span></span>`; },

  /* Schéma « oui / non » : f = { N : condition [signe, 'r', nombre], yes, no : expressions }. Le nombre choisi s'appelle N */
  nx(e) { return this.hx(e).replace(/réponse/g, 'N'); },
  flow(f) {
    const r = (x, y, w, h) => ({ c: 'scfr', d: `M${x} ${y}h${w}v${h}h${-w}z` }), t = (s, x, y, c = 'scw') => ({ c, t: s, x, y, a: 'middle' }), go = (x, y) => ({ c: 'scar', d: `M${x - 5} ${y - 8}h10L${x} ${y}z` });
    return { m: 'draw', geo: { W: 304, H: 136, els: [r(62, 1, 180, 27), t('Choisir un nombre N', 152, 20), { c: 'scax', d: 'M152 28V40M86 62H74V98M218 62H230V98' }, go(152, 42), { c: 'scfr', d: 'M152 42L218 62L152 82L86 62z' }, t(this.nx(f.c), 152, 67), t('oui', 74, 52, 'allt'), t('non', 230, 52, 'allt'), go(74, 103), go(230, 103), r(2, 103, 146, 31), t(this.nx(f.yes), 75, 124), r(156, 103, 146, 31), t(this.nx(f.no), 229, 124)],
      alt: `Schéma. Choisir un nombre N. Question : ${this.nx(f.c)} ? Si oui, calculer ${this.nx(f.yes)}. Si non, calculer ${this.nx(f.no)}.`, info: { flow: { c: this.tx(f.c), yes: this.tx(f.yes), no: this.tx(f.no) } } } };
  },
  // Le même algorithme en blocs
  fork(f) { return [{ ask: 'Un nombre ?' }, { si: f.c, b: [{ say: f.yes }], no: [{ say: f.no }] }]; }
});

Object.assign(AlgoKit, {
  // ---------- sc25 : des figures faites de blocs ----------
  // [motif de la boucle, nombre de motifs, figure]. Le lutin suit la figure du centre ; les motifs sont posés tout autour
  RING: [['carré', 3, 'trois carrés autour d’un triangle'], ['triangle', 4, 'quatre triangles autour d’un carré'], ['triangle', 3, 'un grand triangle partagé en quatre'], ['carré', 4, 'quatre carrés autour d’un carré'], ['triangle', 6, 'six triangles autour d’un hexagone'], ['carré', 6, 'six carrés autour d’un hexagone']],
  _spin([s, n]) { return { [s === 'carré' ? 'd' : 'g']: 360 / n }; },
  _ring(x, c) { return { r: x[1], b: [{ call: x[0] }, { a: c }, this._spin(x)] }; },
  _pair: c => `Blocs définis, de côté ${c} pas : carré (↺) et triangle équilatéral (↻). Le lutin regarde vers la droite.`,
  _center: n => ({ 3: 'triangle', 4: 'carré', 6: 'hexagone' }[n]),
  a25() {
    const c = 10 * this._int(3, 7), X = this._mix(this.RING).slice(0, 4), [ok] = X, M = this._mix(X), L = s => 'Dessin ' + 'ABCD'[M.indexOf(s)], n = ok[1], P = [this._ring(ok, c)];
    return { ...LitKit._q(`${this._pair(c)} Quel dessin obtient-on ?${VarKit.code(P)}`, L(ok), X.slice(1).map(L), `${n} tours : ${n} ${ok[0]}s. Il tourne de ${360 / n}° : il suit un ${this._center(n)}.`), figure: VarKit.minis(M.map(x => [...VarKit.pair(c), this._ring(x, c)]), M.map(x => x[2]), { h: 66 }) };
  },
  b25() {
    for (;;) {
      const [name, n] = this._p([['triangle équilatéral', 3], ['carré', 4], ['pentagone régulier', 5], ['hexagone régulier', 6], ['octogone régulier', 8]]), t = 360 / n, c = 5 * this._int(5, 16), w = this._p(['g', 'd']), F = (a, b) => `A = ${a} et B = ${b}`, W = [...new Set([F(n, 180 - t), F(t, n), F(n, 360), F(n - 1, t)])].filter(s => s !== F(n, t)).slice(0, 3); if (n === 3 && c === 60) continue;
      const long = `Ce bloc doit tracer un ${name}.${VarKit.code([{ def: 'figure', b: [{ r: '"A', b: [{ a: c }, { [w]: '"B' }] }] }])}`, T = 'Que valent A et B ?', q = LitKit._q(`${long} ${T}`, F(n, t), W, `${n} côtés : A = ${n}. Le lutin fait un tour complet : 360 ÷ ${n} = ${t}`);
      return { ...q, long, subs: [this._stepNum(`Combien de côtés a un ${name} ?`, n, [n + 1, n - 1, 2 * n], `Un ${name} a ${n} côtés. La boucle trace un côté à chaque tour.`), this._stepNum('De combien de degrés le lutin tourne-t-il à chaque sommet ?', t, [180 - t, 360, 2 * t], `Il fait un tour complet en ${n} fois : 360 ÷ ${n} = ${t}`, '°'), this._last(T, q)] };
    }
  },
  c25() {
    for (;;) {
      const x = 10 * this._int(-9, 9), y = 10 * this._int(-9, 9), c = 10 * this._int(3, 8), m = this._p(['carré', 'triangle']), k = this._int(0, 2), P = [{ call: 'initialisation' }, ...(k ? [{ call: m }] : []), ...(k === 2 ? [{ a: c }] : [])], V = (a, b) => this._vp(a, b), R = k === 2 ? V(x + c, y) : V(x, y), W = [...new Set(k ? [V(x + c, y), V(x, y), V(x + c, y + c), V(0, 0), V(x, y + c)] : [V(y, x), V(-x, -y), V(0, 0), V(90, 0)])].filter(s => s !== R).slice(0, 3); if (!x || !y || x === y || W.length < 3) continue;
      return LitKit._q(`${k ? `Le bloc ${m} trace un ${m}${m === 'carré' ? '' : ' équilatéral'} de côté ${c} pas. ` : ''}Où est le lutin à la fin ?${VarKit.code([VarKit.init(x, y), ...P])}`, R, W, `Il part de ${V(x, y)}.${k ? ` Après le ${m}, il est revenu à ce point.` : ' « S’orienter » ne le déplace pas.'}${k === 2 ? ` Puis il avance de ${c} pas vers la droite : x augmente de ${c}.` : ''}`);
    }
  },
  d25() {
    const c = 10 * this._int(3, 8), x = this._p(this.RING), k = this._int(0, 2), n = x[1], t = 360 / n, P = this._ring(x, c), d = Object.keys(P.b[2])[0]; if (k === 0) P.r = null; else if (k === 1) P.b[1] = { a: null }; else P.b[2] = { [d]: null };
    return { ...this._num(`${this._pair(c)} On veut tracer cette figure${k ? '' : ', sans repasser sur un trait'}. Quel nombre manque ?${VarKit.code([P])}`, [n, c, t][k], [[n + 1, 2 * n, n - 1], [2 * c, c / 2, c + 10, c - 10], [180 - t, 180, n]][k].filter((v, i, l) => v !== [n, c, t][k] && l.indexOf(v) === i), k === 0 ? `Il y a ${n} ${x[0]}s autour : un à chaque tour de boucle.` : k === 1 ? `Le lutin avance d’un côté de la figure du centre : ${c} pas.` : `Le lutin fait un tour complet en ${n} fois : 360 ÷ ${n} = ${t}`), figure: VarKit.draw([...VarKit.pair(c), this._ring(x, c)], { h: 92, alt: `Figure à obtenir : ${x[2]}.` }) };
  },
  e25() {
    const c = 10 * this._int(3, 8), x = this._p(this.RING), o = this._p(this.RING.filter(r => r[0] !== x[0] && r[1] === x[1])), W = [o, ...this.RING.filter(r => r[0] === x[0] && r[1] !== x[1])], T = r => { const w = this._spin(r); return `Répéter ${r[1]} fois : ${r[0]}, avancer, tourner ${w.g ? '↺' : '↻'} de ${360 / r[1]}°`; };
    return { ...LitKit._q(`${this._pair(c)} « Avancer » : de ${c} pas. Quelle boucle trace cette figure ?`, T(x), W.map(T), `Je compte ${x[1]} ${x[0]}s autour : la boucle fait ${x[1]} tours. L’angle : 360 ÷ ${x[1]} = ${360 / x[1]}`), figure: VarKit.draw([...VarKit.pair(c), this._ring(x, c)], { h: 110, alt: `Figure à obtenir : ${x[2]}.` }) };
  },

  // ---------- sc26 : l'algorithme à deux chemins ----------
  // { c : condition, S : seuil, yes, no }. v(f, n) : résultat ; les deux chemins donnent des nombres entiers
  _fork() {
    const S = this._int(8, 20), b = this._int(2, 5), a = this._int(2, S), k = this._int(2, 5), d = this._int(2, 12);
    return { S, c: ['>', 'r', S], yes: this._p([() => ['−', 10 * Math.ceil((b * (S + 9)) / 10) + 10 * this._int(0, 2), ['×', 'r', b]], () => ['×', b, ['−', 'r', a]], () => ['−', ['×', 'r', b], a]])(), no: this._p([() => ['×', k, ['+', 'r', d]], () => ['+', ['×', 'r', k], d]])() };
  },
  _fv(e, n) { return VarKit.val(e, { r: n, v: {} }); },
  _fx(e, n) { return VarKit.tx(e).replace('réponse', VarKit.n(n)); },
  // Le calcul sans respecter les priorités : une erreur courante
  _slip(e, n) { const [o, a, b] = e, f = { '+': (x, y) => x + y, '−': (x, y) => x - y, '×': (x, y) => x * y }, x = a === 'r' ? n : a, y = b === 'r' ? n : b; if (Array.isArray(y)) { const p = y[1] === 'r' ? n : y[1], q = y[2] === 'r' ? n : y[2]; return o === '×' ? f[y[0]](x * p, q) : f[y[0]](f[o](x, p), q); } return x[2] === undefined ? 0 : n * f[o](x[2], y); },
  a26() {
    for (;;) {
      const f = this._fork(), up = Math.random() < 0.5, n = up ? f.S + this._int(1, 8) : this._p([f.S, this._int(1, f.S)]), e = up ? f.yes : f.no, v = this._fv(e, n), o = this._fv(up ? f.no : f.yes, n), W = [o, this._slip(e, n), v + 10].filter(x => x >= 0); if (v < 1 || v === o || new Set([v, ...W]).size < W.length + 1) continue;
      return { ...this._num(`On choisit le nombre ${n}. Quel résultat obtient-on ?`, v, W, `${n} &gt; ${f.S} est ${up ? 'vrai' : 'faux'} : on suit le chemin « ${up ? 'oui' : 'non'} ». Calcul : ${this._fx(e, n)} = ${v}`), figure: VarKit.flow(f) };
    }
  },
  b26() {
    for (;;) {
      const f = this._fork(), want = this._p(['two', 'two', 'yes', 'no']), y = this._int(Math.max(2, f.S - 6), f.S + 9), R = this._fv(f.yes, y), A = Array.from({ length: 60 }, (_, i) => i + 1), m = A.find(n => this._fv(f.no, n) === R), Y = y > f.S, N = m !== undefined && m <= f.S; if (R < 1 || m === undefined || m === y || (want === 'two' ? !(Y && N) : want === 'yes' ? !(Y && !N) : !(N && !Y))) continue;
      const two = `${Math.min(m, y)} et ${Math.max(m, y)}`, C = [two, `${y} seulement`, `${m} seulement`, 'Aucun nombre'], i = Y && N ? 0 : Y ? 1 : 2, T = `Quels nombres donnent ${R} ?`, e = `${y} ${y > f.S ? '>' : y === f.S ? '=' : '<'} ${f.S} : ${Y ? `${y} prend bien le chemin « oui »` : `${y} ne prend pas le chemin « oui »`}. ${m} ${m > f.S ? '>' : m === f.S ? '=' : '<'} ${f.S} : ${N ? `${m} prend bien le chemin « non »` : `${m} ne prend pas le chemin « non »`}.`.replace(/</g, '&lt;').replace(/>/g, '&gt;'), q = LitKit._q(T, C[i], C.filter((_, j) => j !== i), e), near = v => [v + 1, v - 1, v + 2, v + 3].filter(x => x > 0);
      return { ...q, long: '', figure: VarKit.flow(f), subs: [this._stepNum(`Chemin « oui » : pour quel nombre N le calcul donne-t-il ${R} ?`, y, near(y), `Vérification : ${this._fx(f.yes, y)} = ${R}`), this._stepNum(`Chemin « non » : pour quel nombre N le calcul donne-t-il ${R} ?`, m, near(m), `Vérification : ${this._fx(f.no, m)} = ${R}`), this._last(`${T} Je vérifie la condition.`, q)] };
    }
  },
  c26() {
    for (;;) {
      const f = this._fork(), k = this._int(0, 2), P = VarKit.fork(f), X = s => VarKit.tx(s), flat = e => { const [o, a, b] = e; return o === '×' ? [b[0], ['×', a, 'r'], b[2]] : Array.isArray(a) ? ['×', ['+', 'r', b], a[2]] : ['×', ['−', a, 'r'], b[2]]; }; let ok, W, V = null;
      if (k === 0) { P[1].si = null; ok = X(f.c); W = [X(['<', 'r', f.S]), X(['=', 'r', f.S]), X(['>', 'r', f.S + 1])]; }
      else { const e = k === 1 ? f.yes : f.no, o = k === 1 ? f.no : f.yes, bad = e[0] === '−' && Array.isArray(e[1]) ? ['×', ['−', 'r', e[2]], e[1][2]] : flat(e); P[1][k === 1 ? 'b' : 'no'] = [{ say: null }]; ok = X(e); V = [e, o, bad, flat(o)]; W = V.slice(1).map(X); }
      // une mauvaise réponse doit vraiment changer le programme pour un des nombres 1 à 40
      const E = k === 0 ? [['<', 'r', f.S], ['=', 'r', f.S], ['>', 'r', f.S + 1]] : null, N = Array.from({ length: 40 }, (_, i) => i + 1), want = n => this._fv(n > f.S ? f.yes : f.no, n);
      if (new Set([ok, ...W]).size < 4 || (V && new Set(V.map(w => N.map(n => this._fv(w, n)).join())).size < 4) || (E && E.some(c => N.every(n => this._fv(this._fv(c, n) ? f.yes : f.no, n) === want(n))))) continue;
      return { ...LitKit._q(`Le programme doit suivre ce schéma. Que faut-il écrire à la place des points ?${VarKit.code(P)}`, ok, W, k === 0 ? `La question du schéma est « N &gt; ${f.S} ? ». Dans le programme, N est le bloc « réponse ».` : `${k === 1 ? 'La condition est vraie : c’est le chemin « oui »' : '« Sinon » : c’est le chemin « non »'}. Dans le programme, N est le bloc « réponse ».`), figure: VarKit.flow(f) };
    }
  },
  // Nombres parmi lesquels on choisit au hasard
  POOL: [['un nombre premier entre 10 et 25', [11, 13, 17, 19, 23]], ['un nombre premier entre 4 et 20', [5, 7, 11, 13, 17, 19]], ['un multiple de 3 entre 5 et 23', [6, 9, 12, 15, 18, 21]], ['un multiple de 5 entre 1 et 29', [5, 10, 15, 20, 25]], ['un diviseur de 18', [1, 2, 3, 6, 9, 18]], ['un nombre entier de 11 à 15', [11, 12, 13, 14, 15]], ['un nombre pair entre 9 et 19', [10, 12, 14, 16, 18]]],
  d26() {
    for (;;) {
      const f = this._fork(), [t, l] = this._p(this.POOL), m = this._p([3, 4, 5, 10]), R = l.map(n => this._fv(n > f.S ? f.yes : f.no, n)), n = l.length, k = R.filter(v => v % m === 0).length, up = l.filter(x => x > f.S).length; if (Math.min(...R) < 1 || !up || up === n || k < 1 || k === n) continue;
      const F = v => `${v}/${n}`, W = [...new Set([n - k, up, k + 1, k - 1, k + 2])].filter(v => v !== k && v > 0 && v < n).slice(0, 3); if (W.length < 3) continue;
      return { ...LitKit._q(`On choisit au hasard ${t}. Quelle est la probabilité d’obtenir un multiple de ${m} ?`, F(k), W.map(F), `${n} nombres possibles : ${l.join(' ; ')}. Résultats : ${R.join(' ; ')}. ${k > 1 ? `${k} sont des multiples` : 'Un seul est un multiple'} de ${m}.`), figure: VarKit.flow(f) };
    }
  },
  e26() {
    for (;;) {
      const f = this._fork(), [A, B] = this._mix(['Léa', 'Tom', 'Inès', 'Noé', 'Zoé', 'Sami']), a = this._int(1, f.S), b = f.S + this._int(1, 8), va = this._fv(f.no, a), vb = this._fv(f.yes, b), same = Math.random() < 0.35; if (va < 1 || vb < 1 || (va === vb) !== same || Math.abs(va - vb) > 25) continue;
      const sw = Math.random() < 0.5, S = 'Les deux obtiennent le même résultat', ok = same ? S : va > vb ? A : B; return { ...LitKit._q(`${sw ? `${B} choisit ${b} et ${A} choisit ${a}` : `${A} choisit ${a} et ${B} choisit ${b}`}. Qui obtient le plus grand résultat ?`, ok, [A, B, S, 'On ne peut pas savoir'].filter(x => x !== ok), `${A}, chemin « non » : ${this._fx(f.no, a)} = ${va}. ${B}, chemin « oui » : ${this._fx(f.yes, b)} = ${vb}`), figure: VarKit.flow(f) };
    }
  }
});
for (const kind of [25, 26].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'algo', make() { return AlgoKit.question(kind); } });
