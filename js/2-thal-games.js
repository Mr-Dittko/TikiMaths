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

/* ===== JEU « PARALLÈLES OU PIÈGE ? » : dix cartes, deux produits en croix déjà calculés, trois réponses.
   k : P = parallèles (côtés issus du sommet commun, produits égaux), N = pas parallèles (produits différents), I = on ne peut pas conclure
   (produits égaux, mais avec la paire [AB] et [CD] : seule, elle ne prouve rien). Avec des produits DIFFÉRENTS et cette paire, on pourrait conclure : ces cartes n'existent pas. */
const ThalPar = {
  deck() {
    const pick = (l, m) => LitKit._mix(l).slice(0, m), C = ThalKit.CONF, out = [];
    pick(ThalKit.PAR, 4).forEach(t => out.push(this._card('P', t))); pick(ThalKit.NON, 3).forEach(t => out.push(this._card('N', t)));
    pick(C.filter(([p, g]) => p[0] / g[0] > 0.4), 3).forEach(([p, g]) => out.push(this._card('I', [p[0], g[0], p[2], g[2]], g)));
    return LitKit._mix(out);
  },
  _card(k, t, g) {
    const n = ThalKit._names(), N = ThalKit._N(n), [a, b, c, d] = t, v = x => `${ThalKit._v(x)}\u00a0cm`, [S, A, B, C, D] = n, w = k === 'I' ? 2 : 1, x = (p, q, s, r) => `${p} × ${q} : ${ThalKit._x(s, r)} = ${ThalKit._v(ThalKit._r1(s * r))}`.replace(/ ([×=]) /g, '\u00a0$1\u00a0');
    return { k, n, t, fig: ThalKit.turn(k === 'I' ? { n, g, k: a / b, test: true, len: { p1: v(a), g1: v(b), p3: v(c), g3: v(d) } } : ThalKit.testTri(n, t)), text: `${S}, ${A}, ${C} et ${S}, ${B}, ${D} sont alignés dans le même ordre. (${A}${B}) et (${C}${D}) sont-elles parallèles ?`,
      pre: [x(N.p[0], N.g[w], a, d), x(N.g[0], N.p[w], b, c)] };
  },
  why(c) { const [S, A, B, C, D] = c.n; return { P: 'Produits égaux, avec les côtés qui partent de ' + S + ' : c’est la réciproque du théorème de Thalès.', N: 'Les produits sont différents : les droites ne sont pas parallèles.', I: `[${A}${B}] et [${C}${D}] ne partent pas de ${S}. Il faudrait ${S}${B} et ${S}${D}.` }[c.k]; }
};
