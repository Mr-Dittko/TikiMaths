/* ===== 2 · DATA JEU « TOUCHE LE CÔTÉ ADJACENT » (trigonométrie) : un triangle rectangle tourné, un angle aigu marqué. Aucun DOM. Côtés et doigt : PythGames. ===== */
/* Et JEU « MULTIPLIER OU DIVISER ? » : k = 'M' (on cherche le côté adjacent) ou 'D' (on cherche l'hypoténuse) ; sept cartes avec une figure, puis trois sans figure.
   Et JEU « COSINUS, SINUS OU TANGENTE ? » (3e) : même déroulement, trois réponses. */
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
  },

  // ---------- Multiplier ou diviser ? ----------
  STAGES: ['tri', 'tri', 'tri', 'tri', 'tri', 'tri', 'tri', 'text', 'text', 'text'],
  opCard(k, stage) {
    const K = TrigKit, o = K._long(k === 'M' ? 'adj' : 'hypc', false), T = K._t67(o), F = k === 'M' ? T.adj : T.hyp, known = k === 'M' ? T.hyp : T.adj, fig = K._fig67(o, T), text = stage === 'text';
    return { k, stage, F, lines: [K._line(o, T), `${F} = ${K._calc(o)}`], fig: text ? null : fig, back: K.fig({ ...fig.tri, col: true }),
      t: K.tie(text ? `Le triangle ${T.name} est rectangle en ${T.R}. On connaît ${known} et l’angle ${T.X}. On cherche ${F}.` : `On cherche ${F}.`) };
  },
  // Dix cartes : cinq de chaque sorte, les deux sortes à chaque étape, jamais plus de trois de suite
  opDeck() {
    let ks; do { ks = LitKit._mix([...'MMMMMDDDDD']); } while (ks.some((k, i) => i > 2 && [1, 2, 3].every(j => ks[i - j] === k)) || new Set(ks.slice(7)).size < 2);
    return ks.map((k, i) => this.opCard(k, this.STAGES[i]));
  },
  // ---------- Cosinus, sinus ou tangente ? ----------
  // k = 'cos', 'sin' ou 'tan' ; on cherche une longueur ou (ang) un angle
  sctCard(k, stage, ang) {
    const K = TrigKit, text = stage === 'text', o = ang ? K._ang3(k) : K._long3(k), T = ang ? K._t11(o) : K._t10(o), fig = ang ? K._fig11(o, T) : K._fig10(o, T), S = ang ? [T.n, T.d] : [T.known, T.find];
    return { k, stage, ang, T, S, lines: [ang ? `${k}(${T.X}) = ${T[T.n]} ÷ ${T[T.d]}` : K._line10(o, T)], fig: text ? null : fig, back: K.fig({ ...fig.tri, col: 'opp' }),
      t: K.tie(`${text ? `Le triangle ${T.name} est rectangle en ${T.R}. On connaît ${ang ? `${T[S[0]]} et ${T[S[1]]}` : `${T[S[0]]} et l’angle ${T.X}`}. ` : ''}On cherche ${ang ? `l’angle ${T.X}` : T[S[1]]}.`) };
  },
  // Dix cartes : trois ou quatre de chaque sorte, les trois sortes parmi les cartes sans figure, jamais plus de deux de suite, trois angles
  sctDeck() {
    let ks; do { ks = LitKit._mix(['cos', 'cos', 'cos', 'sin', 'sin', 'sin', 'tan', 'tan', 'tan', LitKit._p(['cos', 'sin', 'tan'])]); } while (ks.some((k, i) => i > 1 && ks[i - 1] === k && ks[i - 2] === k) || new Set(ks.slice(7)).size < 3);
    const ang = new Set([...LitKit._mix([0, 1, 2, 3, 4, 5, 6]).slice(0, 2), LitKit._p([7, 8, 9])]);
    return ks.map((k, i) => this.sctCard(k, this.STAGES[i], ang.has(i)));
  },
  sctWhy(c) { return TrigKit._why9(c.T, c.k); },
  opWhy(c) { return c.k === 'M' ? `[${c.F}] est le côté adjacent : on multiplie par le cosinus.` : `[${c.F}] est l’hypoténuse : on divise par le cosinus.`; }
};
