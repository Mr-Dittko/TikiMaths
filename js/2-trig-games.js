/* ===== 2 · DATA JEU « TOUCHE LE CÔTÉ ADJACENT » (trigonométrie) : un triangle rectangle tourné, un angle aigu marqué. Aucun DOM. Côtés et doigt : PythGames. ===== */
const TrigGames = {
  // Nouveau triangle, orienté autrement que le précédent, avec un angle marqué
  tri(prev) { return { ...PythGames.tri(prev), mark: LitKit._p(['P', 'Q']) }; },
  good(t) { return t.mark === 'P' ? 1 : 2; },   // numéro du côté adjacent dans PythGames.SIDES
  angle(t) { return t.n[this.good(t)]; },
  ask(t) { return `Touche le côté adjacent à l’angle\u00a0${this.angle(t)}.`; },
  why(t, i) {
    const X = this.angle(t), good = this.good(t), s = PythGames.name(t, i), right = PythGames.name(t, good);
    if (i === good) return `${s} touche l’angle\u00a0${X} et ce n’est pas l’hypoténuse.`;
    return i === 0 ? `${s} est l’hypoténuse. Le côté adjacent à l’angle\u00a0${X} est ${right}.` : `${s} ne touche pas l’angle\u00a0${X}. Le côté adjacent est ${right}.`;
  }
};
