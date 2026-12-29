/* ===== 2 · DATA JEU « LE BON EXPOSANT » : vingt cartes [chiffres, exposant, trois autres exposants]. Écriture décimale affichée, une seule réponse. Aucun DOM ===== */
const PuisGames = {
  CARDS: [[52, 2, 3, -2, 1], [84, 3, 4, 2, -3], [19, 4, 3, 5, -4], [37, 5, 4, 6, -5], [625, 6, 5, 7, -6], [41, 7, 6, 8, -7], [95, 1, 2, 0, -1], [204, 5, 3, 4, 6], [-76, 4, -4, 3, 5], [8, 6, 7, 5, -6],
    [63, -1, 1, -2, 0], [85, -2, -3, 2, -1], [29, -3, -2, -4, 3], [17, -4, -3, -5, 4], [94, -5, -4, -6, 5], [31, -6, -5, -7, 6], [502, -2, -3, -4, 2], [-68, -3, 3, -2, -4], [8, -4, -3, -5, 4], [405, -5, -6, -4, 5]],
  deck() { return LitKit._mix(this.CARDS).map(([m, n, ...w]) => ({ m, n, v: PuisKit.val(m, n), opts: [n, ...w].sort((a, b) => a - b) })); },
  why(c) { const K = PuisKit, V = K.dec(1, c.n); return K.tie(`${c.v} = ${K.dec(c.m, -K._d(c.m))} × ${V}<br>${c.v} = ${K.sci(c.m, c.n)}`); },
  table(c) { return PuisKit.table([c.v], c.n); }
};
