/* ===== 2 · DATA JEU « L'EXPÉDITION » (6e) et défis des ateliers du cours. Huit missions dans le lieu du personnage de l'élève : récif (Poerava), océan la nuit (Teva), jardin (Tiki, sans personnage choisi). Aucun DOM ; réglages : CONFIG.ALGO =====
   Plans : même écriture que AlgoKit.world. Les plans sont les mêmes pour tous ; seuls le décor et l'action changent (AlgoKit.LOOK). Tout chemin qui réussit est accepté. */
const QuestGames = {
  PLACE: { a: 'Le récif de Poerava', b: 'L’océan de Teva', t: 'Le jardin de Tiki' },
  // Sauf indication, cartes : avancer, gauche, droite. max : nombre de cartes ; sol : une solution (un test la joue)
  LEVELS: [
    { name: 'Le départ', map: ['......', '...G..', '......', 'S.....', '......'], d: 1, max: 12, sol: 'FFFLFF' },
    { name: 'Le détour', map: ['......', '..#.G.', '..#...', 'S.#...', '......'], d: 1, max: 16, sol: 'FRFLFFFLFFF' },
    { name: 'La première mission', map: ['......', '.#..G.', '....#.', 'S.*.#.', '......'], d: 1, act: true, max: 14, sol: 'FFALFFRFF' },
    { name: 'Deux fois', map: ['......', '.#*.G.', '..#...', '*.#...', 'S.....'], d: 0, act: true, max: 18, sol: 'FAFFFRFFRFALFF' },
    { name: 'La carte fausse', map: ['......', '.G#...', '...#..', '.#....', '...S..'], d: 0, max: 12, prog: 'FLFLFLFRF', sol: 'FLFRFLFRF' },
    { name: 'Six cartes', map: ['.###.G', '.#....', '....#.', '.#..#.', 'S.....'], d: 1, rep: true, max: 6, sol: [{ r: 5, b: ['F'] }, 'L', { r: 4, b: ['F'] }] },
    { name: 'Le grand escalier', map: ['.#..G.', '.##...', '#...#.', '#..#..', 'S.#...'], d: 1, rep: true, max: 6, sol: [{ r: 4, b: ['F', 'L', 'F', 'R'] }] },
    { name: 'Le grand tour', map: ['.#.#..', '.G*..#', '.##*..', '.S*..#'], d: 1, rep: true, act: true, max: 6, sol: [{ r: 3, b: ['F', 'A', 'F', 'L'] }] }
  ],
  _list(p) { return p === undefined ? undefined : typeof p === 'string' ? [...p] : p; },
  // Mission n (0 = la première) dans le décor `look`, parfois retournée
  level(n, look, flip = Math.random() < 0.5) {
    const l = this.LEVELS[n], L = AlgoKit.LOOK[look], t = { ...l, look, sol: this._list(l.sol), prog: this._list(l.prog), cards: ['F', 'L', 'R', ...(l.act ? ['A'] : []), ...(l.rep ? ['r'] : [])] }, k = l.map.join('').split('*').length - 1, W = L.things;
    t.say = `${l.prog ? 'Une carte est fausse : change-la. ' : ''}Va jusqu’${{ a: 'au bateau', b: 'à l’île', t: 'à la maison' }[look]}. Évite ${{ a: 'les coraux', b: 'les récifs', t: 'les rochers' }[look]}.${k ? ` Carte « ${L.act} » : ${k} ${k > 1 ? W[1] : W[0]}.` : ''}`;
    return flip ? this.flip(t) : t;
  },
  // Défi retourné : gauche ↔ droite, est ↔ ouest (les défis de nombres ne changent pas)
  flip(t) {
    if (t.blocks && !t.stage) { const P = l => l && AlgoKit._flipT(l); return { ...t, prog: P(t.prog), sol: P(t.sol), cards: P(t.cards) }; }
    if (!t.map) return t; const M = { L: 'R', R: 'L' }, c = x => (x.r ? { ...x, b: x.b.map(c) } : M[x] || (/^[EO]\d/.test(x) ? (x[0] === 'E' ? 'O' : 'E') + x.slice(1) : x)), P = l => l && l.map(c);
    return { ...t, map: t.map.map(r => [...r].reverse().join('')), d: t.d === undefined ? t.d : (4 - t.d) % 4, prog: P(t.prog), sol: P(t.sol), cards: t.map && t.cards.some(x => /^[EO]\d/.test(x)) ? P(t.cards) : t.cards };
  },
  pick(tasks) { const t = tasks[Math.floor(Math.random() * tasks.length)]; return Math.random() < 0.5 ? this.flip(t) : t; },
  world(t) { return AlgoKit.world(t.map, t.d === undefined ? 1 : t.d, t.look === 'bus' ? { auto: true } : {}); },
  // Nombre à obtenir (donné, ou le n-ième de la liste)
  goal(t) { return t.goal === undefined ? AlgoKit.last(t.num, t.sol) : t.goal; },
  // Essai d'un programme : { ok, steps, msg }. Nombres : steps = [{ at, v }]
  test(t, prog) {
    const K = AlgoKit, n = K.size(prog), cards = k => `${k} carte${k > 1 ? 's' : ''}`;
    if (!K.flat(prog).length) return { ok: false, steps: [], msg: 'Le programme est vide. Ajoute des cartes.' };
    const hollow = prog.some(c => c.r && !c.b.length) ? ' Une carte « répéter » est vide.' : '';
    if (t.num !== undefined) {
      const v = K.calc(t.num, prog), steps = K.flat(prog).map((s, i) => ({ at: s.at, v: v[i] })), r = v[v.length - 1], want = this.goal(t); if (r === want) return { ok: true, steps, msg: `On obtient bien ${r}${t.nth ? `, le ${t.nth}e nombre` : ''}.` };
      const list = [t.num, ...K.calc(t.num, [{ r: 30, b: t.sol[0].b || ['+1'] }])], k = t.nth ? list.indexOf(r) + 1 : 0; return { ok: false, steps, msg: `On obtient ${r}${k > 0 ? ` : c’est le ${k}${k === 1 ? 'er' : 'e'} nombre, pas le ${t.nth}e` : t.nth ? '. Regarde comment on passe d’un nombre au suivant' : `, pas ${want}`}.${hollow}` };
    }
    const W = this.world(t), r = K.run(W, prog), L = K.LOOK[t.look], i = r.steps.length, left = W.items.length - r.got.length, who = L.who.replace(/^Le /, 'le '); if (t.once && n < t.cards.length && r.ok) return { ok: false, steps: r.steps, msg: 'Utilise les trois cartes.' };
    const why = { edge: `Étape ${i} : ${who} sort du plan.`, rock: `Étape ${i} : ${who} rencontre ${L.block}.`, empty: `Étape ${i} : il n’y a rien à ${L.act || 'faire'} sur cette case.`, items: t.look === 'bus' ? 'Le bus n’est pas passé par l’école.' : `Il reste ${left} ${left > 1 ? L.things[1] : L.things[0]} à ${L.act}.`, goal: `${L.who} s’arrête avant ou après ${L.end}.` };
    return r.ok ? { ok: true, steps: r.steps, msg: `Programme réussi avec ${cards(n)}.` } : { ok: false, steps: r.steps, msg: why[r.why] + hollow };
  }
};

/* ---------- Jeu « Les blocs mélangés » (5e) : des blocs en désordre, une figure à obtenir. Tout ordre qui donne la figure est accepté ---------- */
const MixGames = {
  ROUNDS: 6,
  // Programme à retrouver pour la figure n (0 = la première)
  program(n) {
    const K = AlgoKit, t = K._turn(), v = t === 'g90' ? 'd90' : 'g90', [A, B] = K._dims(20, 1, 4), C = K._len(1, 4);
    return [() => [`a${A}`, t, `a${B}`], () => [`a${A}`, t, `a${B}`, t, `a${C === A ? 100 : C}`], () => [`a${A}`, t, `a${B}`, v, `a${C === A ? 100 : C}`], () => K.rect(A, B, t), () => [{ r: 4, b: [`a${A + 20}`, t] }], () => [{ r: 3, b: [`a${Math.min(A, 60)}`, t, `a${Math.min(B, 60)}`, v] }]][n]();
  },
  level(n) {
    for (;;) {
      const sol = this.program(n), list = sol.flatMap(c => (c.r ? ['r' + c.r, ...c.b] : [c])), cards = AlgoKit._mix(list); if (cards.join() === list.join()) continue;
      return { blocks: true, once: true, say: 'Range les blocs pour obtenir la figure grise.', cards, max: list.length, sol };
    }
  }
};
