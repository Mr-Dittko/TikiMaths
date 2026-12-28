/* ===== 2 · DATA JEU « TOUCHE L’HYPOTÉNUSE » (Pythagore) : un triangle rectangle tourné, on touche le côté en face de l'angle droit. Aucun DOM. ===== */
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
  why(t, i) { const R = t.n[0], hyp = this.name(t, 0); return i === 0 ? `${hyp} est en face de l’angle droit ${R}.` : `${this.name(t, i)} touche l’angle droit ${R}. L’hypoténuse est en face : c’est ${hyp}.`; }
};
