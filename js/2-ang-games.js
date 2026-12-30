/* ===== 2 · DATA JEU « OUVRE L'ANGLE » (6e) : ouvrir un angle à l'œil, puis comparer avec le rapporteur. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const OpenGames = {
  // Une manche par ligne de CONFIG.ANG_GAMES.OPEN : [mesures possibles] ; le côté fixe va à droite ou à gauche ; départ loin de la cible
  rounds() { const C = CONFIG.ANG_GAMES; let last = 0; return C.OPEN.map(l => { const goal = LitKit._p(l.filter(v => v !== last)), from = LitKit._p(C.FROM.filter(v => Math.abs(v - goal) >= 40)); last = goal; return { goal, from, side: LitKit._p(['R', 'L']) }; }); },
  move(v, d) { const C = CONFIG.ANG_GAMES; return Math.max(C.MIN, Math.min(C.MAX, v + d)); },
  check(t, v) {
    const gap = Math.abs(v - t.goal), ok = gap <= CONFIG.ANG_GAMES.NEAR, K = x => AngKit._kind(x), big = `Ton angle mesure ${v}°.`;
    if (ok) return { ok, gap, why: gap ? `${big} Écart : ${gap}°.` : `${big} C’est exactement la mesure demandée !` };
    if (K(v) !== K(t.goal)) return { ok, gap, why: `${big} Un angle de ${t.goal}° est ${K(t.goal)}, le tien est ${K(v)}.` };
    return { ok, gap, why: `${big} Il est ${v > t.goal ? 'trop ouvert' : 'trop fermé'} de ${gap}°.` };
  },
  help(t) { const g = t.goal, [n, r] = [[45, 'la moitié d’un angle droit, 45°'], [90, 'un angle droit, 90°'], [180, 'un angle plat, 180°']].sort((a, b) => Math.abs(a[0] - g) - Math.abs(b[0] - g))[0]; return `Imagine ${r}. L’angle demandé est ${g > n ? 'plus ouvert' : 'plus fermé'}.`; }
};

/* ===== 2 · DATA JEU « TROIS BAGUETTES » (5e) : choisir trois baguettes parmi cinq, qui forment un triangle ou non. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const StickGames = {
  sort: l => [...l].sort((a, b) => a - b),
  // 'yes' : un triangle ; 'short' : trop court ; 'flat' : points alignés
  kind(l) { const [a, b, c] = this.sort(l); return a + b > c ? 'yes' : a + b < c ? 'short' : 'flat'; },
  trios: l => l.flatMap((a, i) => l.slice(i + 1).flatMap((b, j) => l.slice(i + j + 2).map(c => [a, b, c]))),
  // Une manche par but de CONFIG.ANG_GAMES.STICKS ; cinq longueurs différentes, avec au moins MIN_OK bonnes réponses et autant de mauvaises
  rounds() { const C = CONFIG.ANG_GAMES; return C.STICKS.map(goal => { for (;;) { const l = LitKit._mix(Array.from({ length: C.STICK_MAX - C.STICK_MIN + 1 }, (_, i) => C.STICK_MIN + i)).slice(0, 5), ok = this.trios(l).filter(t => this.good(goal, t)).length; if (ok >= C.STICK_OK && 10 - ok >= C.STICK_OK) return { goal, list: this.sort(l) }; } }); },
  good(goal, l) { return (this.kind(l) === 'yes') === (goal === 'yes'); },
  check(t, l) { const [a, b, c] = this.sort(l), k = this.kind(l), s = `${a} + ${b} = ${a + b}`; return { ok: this.good(t.goal, l), k, why: { yes: `${s}, c’est plus que ${c}. Les arcs se coupent : c’est un triangle.`, short: `${s}, c’est moins que ${c}. C’est trop court : pas de triangle.`, flat: `${s}, c’est égal à ${c}. Les points sont alignés : pas de triangle.` }[k] }; },
  help: t => (t.goal === 'yes' ? 'Ajoute les deux plus petites longueurs. Leur somme doit dépasser la plus grande.' : 'Prends une grande baguette et deux petites. Ajoute les deux petites, puis compare.')
};
