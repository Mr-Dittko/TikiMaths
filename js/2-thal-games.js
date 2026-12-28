/* ===== 2 · DATA JEU « TRIO THALÈS » : une figure → le tableau → l'égalité de fractions. Triangles emboîtés seulement. Aucun DOM. ===== */
const ThalGames = {
  // Figure avec quatre longueurs ; tiles = étiquettes mélangées { v valeur, t texte, c colonne, r ligne (0 = petit triangle) }
  round(prev) {
    for (;;) {
      const n = ThalKit._names(), o = ThalKit._pair(), { p, g, i, j, k } = o; if (prev && prev.n.join() === n.join()) continue;
      const tiles = LitKit._mix([[p[i], i, 0], [g[i], i, 1], [p[j], j, 0], [g[j], j, 1]]).map(([v, c, r]) => ({ v, t: `${ThalKit._v(v)}\u00a0cm`, c, r }));
      return { n, i, j, tiles, fig: ThalKit.turn({ n, g, k, len: ThalKit._len({ ...o, c: -1 }) }), ...this._eqs(n, i, j) };
    }
  },
  // Trois égalités : la bonne, une fraction inversée, un morceau de côté à la place du grand côté
  _eqs(n, i, j) {
    const N = ThalKit._N(n), P = c => [N.p[c], N.g[c]], cut = i < 2 ? i : j, bad = c => (c === cut ? [N.p[c], N.rest[c]] : P(c)), E = ThalKit._eq;
    const opts = LitKit._mix([{ t: E([P(i), P(j)]), k: 'ok' }, { t: E([P(i), [N.g[j], N.p[j]]]), k: 'inv' }, { t: E([bad(i), bad(j)]), k: 'cut' }]);
    return { opts, cut: [N.rest[cut], N.g[cut]] };
  },
  // Cases du tableau : [ligne 1 col 1, ligne 1 col 2, ligne 2 col 1, ligne 2 col 2] = numéros d'étiquettes. '' = juste, sinon l'erreur ; l'ordre des colonnes est libre
  check(t, cells) {
    const T = cells.map(i => t.tiles[i]);
    if (T.some((x, k) => x.r !== (k < 2 ? 0 : 1))) return 'Ligne 1 : le petit triangle. Ligne 2 : le grand triangle.';
    return T[0].c === T[2].c ? '' : 'Dans une colonne, on place deux côtés correspondants.';
  },
  why(t, k) { return { ok: 'Petit triangle au numérateur, grand triangle au dénominateur.', inv: 'Une fraction est inversée : le petit triangle reste au numérateur.', cut: `[${t.cut[0]}] n’est pas un côté du grand triangle : il faut [${t.cut[1]}].` }[k]; }
};
