/* ===== 2 · DATA JEU « TOUCHE L’HYPOTÉNUSE » (Pythagore) : un triangle rectangle tourné, on touche le côté en face de l'angle droit. Aucun DOM. ===== */
/* Et JEU « THÉORÈME OU RÉCIPROQUE ? » : on trie des énoncés ; k = 'T' (angle droit et deux longueurs) ou 'R' (trois longueurs). */
const PythGames = {
  SIDES: [[1, 2], [0, 1], [0, 2]],   // côtés, par numéros de points (0 = sommet de l'angle droit) ; le premier est l'hypoténuse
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
      K => ({ t: 'Ce triangle est-il rectangle ?', fig: K._three(K._exact()).fig }),
      K => ({ t: 'Y a-t-il un angle droit dans ce triangle ?', fig: K._three(K._near()).fig }),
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
  sortWhy(c) { return c.k === 'T' ? 'On connaît un angle droit et deux longueurs : le théorème donne la troisième.' : 'On connaît les trois longueurs : on teste l’angle droit avec la réciproque.'; }
};
