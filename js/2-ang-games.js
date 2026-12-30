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
