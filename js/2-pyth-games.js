/* ===== 2 · DATA JEU « TOUCHE L’HYPOTÉNUSE » (Pythagore) : un triangle rectangle tourné, on touche le côté en face de l'angle droit. Aucun DOM. ===== */
/* Et JEU « THÉORÈME OU RÉCIPROQUE ? » : on trie des énoncés ; k = 'T' (angle droit et deux longueurs) ou 'R' (trois longueurs). */
/* Et JEU « ADDITION OU SOUSTRACTION ? » : k = 'A' (on cherche l'hypoténuse) ou 'S' (un côté de l'angle droit) ; les trois carrés, puis le triangle, puis une phrase. */
const PythGames = {
  SIDES: [[1, 2], [0, 1], [0, 2]],   // côtés, par numéros de points (0 = sommet de l'angle droit) ; le premier est l'hypoténuse
  // Trois longueurs d'un triangle pas trop fin : sinon les étiquettes de la figure se touchent
  _wide(make) { let l; do { l = make(); } while (Math.min(...l) < 0.35 * Math.max(...l)); return l; },
  // Nouveau triangle, orienté autrement que le précédent
  tri(prev) { let t; do { t = PythKit._tri().t; } while (prev && (t.r === prev.r || t.n.join() === prev.n.join())); return { ...t, code: true }; },
  name(t, i) { const [a, b] = this.SIDES[i]; return PythKit._seg(t.n[a], t.n[b]); },
  _far([x, y], [ax, ay], [bx, by]) { const dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - k * dx, y - ay - k * dy); },
  // Côté touché (0, 1 ou 2), ou −1 : trop loin de tout côté, ou près d'un sommet (deux côtés aussi proches)
  touch(t, x, y) {
    const { p } = PythKit.layout(t), d = this.SIDES.map(([a, b], i) => [this._far([x, y], p[a], p[b]), i]).sort((a, b) => a[0] - b[0]);
    return d[0][0] > CONFIG.PYTH_GAMES.REACH || d[1][0] - d[0][0] < CONFIG.PYTH_GAMES.GAP ? -1 : d[0][1];
  },
  why(t, i) { const R = t.n[0], hyp = this.name(t, 0); return i === 0 ? `${hyp} est en face de l’angle droit ${R}.` : `${this.name(t, i)} touche l’angle droit ${R}. L’hypoténuse est en face : c’est ${hyp}.`; },

  // ---------- Théorème ou Réciproque ? ----------
  CARDS: {
    T: [
      K => { const T = K._right(K._triple(), 'PQ'); return { t: `On cherche ${T.hyp}.`, fig: T.fig }; },
      K => { const T = K._right(K._triple(), 'RQ'); return { t: `On cherche ${T.l2}.`, fig: T.fig }; },
      K => { const T = K._right(), [a, b] = K._triple(); return { t: `Le triangle ${T.name} est rectangle en ${T.n[0]}, avec ${T.l1} = ${a} cm et ${T.l2} = ${b} cm. Combien mesure ${T.hyp} ?` }; },
      K => { const [a, b] = K._triple(); return { t: `Un champ rectangulaire mesure ${a} m sur ${b} m. Combien mesure sa diagonale ?` }; },
      K => { const [a, b] = K._p(K.STORIES[0].l); return { t: `Une échelle de ${K._v(a)} m est appuyée contre un mur vertical, à ${K._v(b)} m du pied du mur. À quelle hauteur arrive-t-elle ?` }; }
    ],
    R: [
      K => ({ t: 'Ce triangle est-il rectangle ?', fig: K._three(PythGames._wide(() => K._exact())).fig }),
      K => ({ t: 'Y a-t-il un angle droit dans ce triangle ?', fig: K._three(PythGames._wide(() => K._near())).fig }),
      K => { const T = K._right(), [a, b, c] = K._triple(); return { t: `Dans le triangle ${T.name}, on a ${T.l1} = ${a} cm, ${T.l2} = ${b} cm et ${T.hyp} = ${c} cm. Est-il rectangle ?` }; },
      K => { const [a, b, c] = K._near(); return { t: `Une étagère triangulaire a des côtés de ${a} cm, ${b} cm et ${c} cm. A-t-elle un angle droit ?` }; },
      K => { const [a, b, c] = K._p(K.HALVES); return { t: `Un maçon mesure les trois côtés d’un triangle : ${K._v(a)} m, ${K._v(b)} m et ${K._v(c)} m. Le mur est-il perpendiculaire au sol ?` }; }
    ]
  },
  // Paquet mélangé : autant de cartes de chaque sorte, jamais plus de trois de suite
  deck() {
    const all = ['T', 'R'].flatMap(k => this.CARDS[k].map(make => { const c = make(PythKit); return { ...c, t: PythKit.tie(c.t), k }; })); let d;
    do { d = LitKit._mix(all); } while (d.some((c, i) => i > 2 && [1, 2, 3].every(j => d[i - j].k === c.k)));
    return d;
  },
  sortWhy(c) { return c.k === 'T' ? 'On connaît un angle droit et deux longueurs : le théorème donne la troisième.' : 'On connaît les trois longueurs : on teste l’angle droit avec la réciproque.'; },

  // ---------- Addition ou soustraction ? ----------
  AREAS: [[13, 20], [15, 22], [18, 30], [24, 40], [26, 45], [34, 50], [17, 28], [21, 39]],   // aires des deux petits carrés
  LEGS: [[7, 9], [6, 7], [5, 7], [8, 11], [9, 10], [10, 13]],                                // deux côtés de l'angle droit (addition)
  HYPS: [[10, 7], [9, 6], [12, 9], [11, 7], [13, 8], [14, 9]],                               // hypoténuse, puis un côté (soustraction)
  STAGES: ['sq', 'sq', 'sq', 'tri', 'tri', 'tri', 'tri', 'text', 'text', 'text'],
  // Une carte : { k, stage, t énoncé, fig, back figure montrée après une erreur, lines calculs }
  opCard(k, stage) {
    const K = PythKit, add = k === 'A', side = add ? 'PQ' : K._p(['RP', 'RQ']); let l;   // l = [RP, RQ, PQ]
    if (stage === 'sq') { const [a, b] = LitKit._mix(K._p(this.AREAS)); l = [a, b, a + b].map(Math.sqrt); }
    else if (add) { const [a, b] = LitKit._mix(K._p(this.LEGS)); l = [a, b, Math.hypot(a, b)]; }
    else { const [c, a] = K._p(this.HYPS), b = Math.sqrt(c * c - a * a); l = side === 'RQ' ? [a, b, c] : [b, a, c]; }
    const T = K._right(l, side), sq = { RP: l[0], RQ: l[1], PQ: l[2] }, name = { RP: T.l1, RQ: T.l2, PQ: T.hyp }, A = x => Math.round(sq[x] ** 2);
    const [x, y] = add ? ['RP', 'RQ'] : ['PQ', side === 'RP' ? 'RQ' : 'RP'], op = add ? '+' : '−', { n, a, b, r, s } = T.fig.tri, area = ['PQ', 'RP', 'RQ'].map(z => (z === side ? '?' : A(z)));
    const squares = K.sidesFig({ n, a, b, r, s, area }), sum = add ? A(x) + A(y) : A(x) - A(y), find = name[side], lines = [`${find}² = ${name[x]}² ${op} ${name[y]}²`];
    if (stage !== 'text') lines.push(`${find}² = ${A(x)} ${op} ${A(y)} = ${sum}`);
    return { k, stage, lines, fig: stage === 'sq' ? squares : stage === 'tri' ? T.fig : null, back: stage === 'tri' ? squares : null,
      t: K.tie(stage === 'sq' ? 'On cherche l’aire du carré marqué « ? ».' : stage === 'tri' ? `On cherche ${find}.` : `Le triangle ${T.name} est rectangle en ${n[0]}. On connaît ${[name[x], name[y]].sort().join(' et ')}. On cherche ${find}.`) };
  },
  // Dix cartes : cinq de chaque sorte, les deux sortes à chaque étape, jamais plus de trois de suite
  opDeck() {
    let ks; do { ks = LitKit._mix([...'AAAAASSSSS']); } while (ks.some((k, i) => i > 2 && [1, 2, 3].every(j => ks[i - j] === k)) || ['sq', 'tri', 'text'].some(s => new Set(ks.filter((_, i) => this.STAGES[i] === s)).size < 2));
    const out = []; ks.forEach((k, i) => { let c; do { c = this.opCard(k, this.STAGES[i]); } while (out.some(o => o.stage === c.stage && o.lines.join() === c.lines.join())); out.push(c); });
    return out;
  },
  opWhy(c) { return c.k === 'A' ? 'On cherche l’hypoténuse : on additionne.' : 'On cherche un côté de l’angle droit : on soustrait.'; }
};
