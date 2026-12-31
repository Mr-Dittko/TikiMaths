/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 5e (leçons p7 à p11). Aucun DOM. =====
   Kinds : coef (p7) · quotient (p8) · numscale (p9) · speed (p10) · graph (p11).
   Valeurs et corrections : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. */
Object.assign(PropKit, {
  COUPLES_COEF: [[4, 6], [4, 10], [6, 4], [6, 8], [6, 10], [8, 6], [8, 10]],
  // Graphique d'une grandeur en fonction d'une autre : lignes = tracés, pts = points marqués
  _graph(xl, yl, lines, pts, o = {}) { return { xl, yl, xmax: 5, xs: 1, ymax: 30, ys: 5, lines, pts, ...o }; },
  // Lire une valeur sur la droite : toujours à un croisement du quadrillage ; aucune coordonnée du point dans l'énoncé
  _readGraph() {
    const c = this._p([
      { xl: 'Masse (en kg)', yl: 'Prix (en €)', a: [2, 3, 4, 5], ux: 'kg', uy: '€', q: x => `combien coûtent ${x} kg`, r: y => `quelle masse obtient-on pour ${y} €` },
      { xl: 'Durée (en h)', yl: 'Distance (en km)', a: [5, 10, 15, 20], ux: 'h', uy: 'km', q: x => `quelle distance parcourt-on en ${x} h`, r: y => `combien de temps faut-il pour parcourir ${y} km` },
      { xl: 'Durée (en min)', yl: 'Eau (en L)', a: [4, 5, 6, 8, 10], ux: 'min', uy: 'L', q: x => `quel volume d’eau est versé en ${x} min`, r: y => `en combien de temps verse-t-on ${y} L` }]);
    const a = this._p(c.a), x = this._p([2, 3, 4, 5]), y = a * x, rows = this._p([5, 6, 7]), fwd = this._p([true, false]);
    return {
      prompt: `D’après le graphique, ${fwd ? c.q(x) : c.r(y)} ?`,
      figure: { m: 'draw', graph: this._graph(c.xl, c.yl, [[[0, 0], [5, 5 * a]]], [], { ymax: rows * a, ys: a }) },
      ...(fwd ? this._num(y, [a * (x + 1), a * (x - 1), x], c.uy) : this._num(x, [x + 1, x - 1, y], c.ux)),
      explain: fwd ? `On part de ${x} sur l’axe horizontal, on monte jusqu’à la droite, puis on lit ${y} sur l’axe vertical.` : `On part de ${y} sur l’axe vertical, on va jusqu’à la droite, puis on lit ${x} sur l’axe horizontal.`
    };
  }
});

Object.assign(PropKit._build, {
  coef() {
    const [A, C] = this._p(this.COUPLES_COEF), k = this._p([1.5, 2.5, 3.5, 4.5]), B = k * A, R = k * C;
    const c = this._p([
      { unit: '€', prompt: `${A} kg de pommes de terre coûtent ${this._n(B)} €. Le prix est proportionnel à la masse. Combien coûtent ${C} kg ?` },
      { unit: '€', prompt: `${A} m de câble électrique coûtent ${this._n(B)} €. Le prix est proportionnel à la longueur. Combien coûtent ${C} m ?` },
      { unit: 'L', prompt: `Un tuyau à débit constant verse ${this._n(B)} L d’eau en ${A} min. Quel volume verse-t-il en ${C} min ?` }]);
    if (this._p([true, false])) {   // dans l'autre sens : on divise par le coefficient
      const d = this._p([
        { unit: 'kg', prompt: `${A} kg de pommes de terre coûtent ${this._n(B)} €. Le prix est proportionnel à la masse. Quelle masse obtient-on pour ${this._n(R)} € ?`, t: `Quelle masse correspond à ${this._n(R)} € ?` },
        { unit: 'm', prompt: `${A} m de câble électrique coûtent ${this._n(B)} €. Le prix est proportionnel à la longueur. Quelle longueur obtient-on pour ${this._n(R)} € ?`, t: `Quelle longueur correspond à ${this._n(R)} € ?` },
        { unit: 'min', prompt: `Un tuyau à débit constant verse ${this._n(B)} L d’eau en ${A} min. En combien de temps verse-t-il ${this._n(R)} L ?`, t: `Quelle durée correspond à ${this._n(R)} L ?` }]);
      return {
        prompt: d.prompt,
        ...this._num(C, [this._round(R * k), k, C + 2], d.unit),
        explain: `Le coefficient vaut ${this._n(B)} ÷ ${A} = ${this._n(k)}. Dans l’autre sens, on divise : ${this._n(R)} ÷ ${this._n(k)} = ${C}.`,
        subs: [{ t: 'Quel est le coefficient (la valeur pour 1) ?', v: k, unit: '', e: `${this._n(B)} ÷ ${A} = ${this._n(k)}.` },
          { t: d.t, v: C, e: `${this._n(R)} ÷ ${this._n(k)} = ${C}.` }]
      };
    }
    return {
      prompt: c.prompt,
      ...this._num(R, [B + (C - A), k, C + k], c.unit),
      explain: `Le coefficient vaut ${this._n(B)} ÷ ${A} = ${this._n(k)}. Puis ${C} × ${this._n(k)} = ${this._n(R)}.`,
      subs: [{ t: 'Quel est le coefficient (la valeur pour 1) ?', v: k, unit: '', e: `${this._n(B)} ÷ ${A} = ${this._n(k)}.` },
        { t: `Quelle est la valeur pour ${C} ?`, v: R, e: `${C} × ${this._n(k)} = ${this._n(R)}.` }]
    };
  },

  quotient() {
    const ctx = this._p([
      { labels: ['Nombre de carnets', 'Prix (en €)'], k: [2, 3, 4, 5], F: [2, 4, 6] },
      { labels: ['Personnes', 'Farine (en g)'], k: [40, 50, 60], F: [20, 30] },
      { labels: ['Durée (en min)', 'Eau (en L)'], k: [2, 3, 4, 5], F: [2, 4, 6] }]);
    const A = this._p([[2, 4, 6], [2, 5, 8], [3, 5, 8], [4, 6, 10]]), k = this._p(ctx.k), prop = this._p([true, false]), F = prop ? 0 : this._p(ctx.F);
    const late = !prop && this._p([true, false]);   // piège de la leçon : les deux premiers quotients sont égaux, pas le troisième
    const B = A.map((a, i) => k * a + (late && i < 2 ? 0 : F)), j = late ? 2 : 1;
    const up = 'Oui : la 2e ligne augmente toujours', first = 'Non : la 1re colonne ne commence pas par 1';
    const YES = 'Oui : tous les quotients sont égaux', NO = 'Non : les quotients ne sont pas tous égaux', [right, other] = prop ? [YES, NO] : [NO, YES];   // toujours les quatre mêmes choix
    return {
      prompt: 'La 2e ligne est-elle proportionnelle à la 1re ?',
      figure: this._table(ctx.labels, A, B),
      ...this._choices(right, [up, other, first]),
      explain: prop ? `Chaque quotient (2e ligne ÷ 1re ligne) vaut ${this._n(k)} : c’est proportionnel.`
        : `${this._n(B[0])} ÷ ${A[0]} et ${this._n(B[j])} ÷ ${A[j]} ne sont pas égaux : ce n’est pas proportionnel.`
    };
  },

  numscale() {
    const way = this._p(['real', 'plan', 'map']), L = this._p([3, 4, 5, 6, 7, 8]);
    if (way === 'map') {   // carte : réponse en kilomètres
      const E = this._p([25000, 50000]), cm = L * E, km = cm / 100000;
      return {
        prompt: `Sur une carte à l’échelle 1 : ${this._n(E)}, un trajet mesure ${L} cm. Quelle est sa longueur réelle en kilomètres ?`,
        ...this._num(km, [km * 10, km * 100, km / 10], 'km'),
        explain: `${L} × ${this._n(E)} = ${this._n(cm)} cm, soit ${this._n(km)} km (1 km = 100 000 cm).`,
        subs: [{ t: 'Quelle est la longueur réelle en cm ?', v: cm, unit: 'cm', e: `${L} × ${this._n(E)} = ${this._n(cm)}.` },
          { t: 'Convertis en kilomètres.', v: km, e: `${this._n(cm)} ÷ 100 000 = ${this._n(km)}.` }]
      };
    }
    const c = this._p([
      { E: [200, 500], of: 'd’un gymnase', what: 'un terrain' },
      { E: [1000, 2000, 5000], of: 'd’un quartier', what: 'une rue' },
      { E: [1000, 2000, 5000], of: 'd’un parc', what: 'un sentier' }]);
    const E = this._p(c.E), cm = L * E, m = cm / 100;
    if (way === 'real') return {
      prompt: `Sur le plan ${c.of} à l’échelle 1/${this._n(E)}, ${c.what} mesure ${L} cm. Quelle est sa longueur réelle en mètres ?`,
      ...this._num(m, [cm, cm / 10, cm / 1000], 'm'),
      explain: `${L} × ${this._n(E)} = ${this._n(cm)} cm, soit ${this._n(m)} m.`,
      subs: [{ t: 'Quelle est la longueur réelle en cm ?', v: cm, unit: 'cm', e: `${L} × ${this._n(E)} = ${this._n(cm)}.` },
        { t: 'Convertis en mètres.', v: m, e: `${this._n(cm)} ÷ 100 = ${this._n(m)}.` }]
    };
    return {
      prompt: `Sur le plan ${c.of} à l’échelle 1/${this._n(E)}, on dessine ${c.what} de ${this._n(m)} m. Quelle longueur, en cm, a-t-on sur le plan ?`,
      ...this._num(L, [L / 10, L * 10, L * 100], 'cm'),
      explain: `${this._n(m)} m = ${this._n(cm)} cm, puis ${this._n(cm)} ÷ ${this._n(E)} = ${L} cm.`,
      subs: [{ t: `Convertis ${this._n(m)} m en cm.`, v: cm, unit: 'cm', e: `${this._n(m)} × 100 = ${this._n(cm)}.` },
        { t: 'Quelle longueur sur le plan ?', v: L, e: `${this._n(cm)} ÷ ${this._n(E)} = ${L}.` }]
    };
  },

  speed() {
    const c = this._p([
      { who: 'Un cycliste', v: [16, 18, 20, 24] },
      { who: 'Une voiture', v: [60, 70, 80, 90] },
      { who: 'Un train', v: [120, 150, 180] }]);
    const v = this._p(c.v);
    if (this._p(['speed', 'distance']) === 'speed') {
      const t = this._p([2, 3, 4]), d = v * t;
      return {
        prompt: `${c.who} parcourt ${d} km en ${t} h. Quelle est sa vitesse moyenne ?`,
        ...this._num(v, [v + 10, 2 * v, d - t], 'km/h'),
        explain: `La vitesse moyenne est la distance parcourue en 1 h : ${d} ÷ ${t} = ${v} km/h.`
      };
    }
    const t = this._p([1.5, 2, 3, 4]), d = v * t, when = t === 1.5 ? '1 h 30 min' : `${t} h`;
    return {
      prompt: `${c.who} roule à la vitesse constante de ${v} km/h pendant ${when}. Quelle distance parcourt-on ainsi ?`,
      ...this._num(d, t === 1.5 ? [v * 13 / 10, v, v * 2] : [v + t, v * (t + 1), v * (t - 1)], 'km'),
      explain: t === 1.5 ? `1 h 30 min = 1,5 h, donc ${v} × 1,5 = ${d} km.` : `On multiplie la vitesse par la durée : ${v} × ${t} = ${d} km.`
    };
  },

  // way : 'know' (reconnaître), 'read' (lire une valeur), sinon l'un des deux
  graph(o) {
    if ((o.way || this._p(['know', 'read'])) === 'read') return this._readGraph();
    const ALIGNED = 'Oui : points alignés avec l’origine', NOT_O = 'Non : points alignés, mais pas avec l’origine',
      CURVE = 'Non : points non alignés', UP = 'Oui : les deux grandeurs augmentent';
    const kase = this._p([1, 2, 3, 4]), a = this._p([2, 3, 4]), b = this._p([2, 4, 6]);
    // le nuage de points sert aux données discrètes (cahiers) ; les tracés continus aux grandeurs continues
    const [xl, yl] = kase === 2 ? ['Nombre de cahiers', 'Prix (en €)'] : this._p([['Masse (en kg)', 'Prix (en €)'], ['Durée (en h)', 'Distance (en km)']]);
    const at = (x, y) => [x, y], X = [0, 1, 2, 3, 4, 5];
    let lines = [], pts = [], right = ALIGNED;
    if (kase === 1) lines = [[at(0, 0), at(5, 5 * a)]];
    else if (kase === 2) pts = [1, 2, 3, 4].map(x => at(x, a * x));
    else if (kase === 3) { lines = [[at(0, b), at(5, 5 * a + b)]]; right = NOT_O; }
    else {
      const broken = this._p([true, false]);
      lines = [broken ? [at(0, 0), at(2, 4 * a), at(5, 5 * a)] : X.flatMap(x => (x < 5 ? [0, 0.25, 0.5, 0.75].map(d => at(x + d, (x + d) ** 2)) : [at(5, 25)]))];
      right = CURVE;
    }
    return {
      prompt: 'Ce graphique représente-t-il une situation de proportionnalité ?',
      figure: { m: 'draw', graph: this._graph(xl, yl, lines, pts) },
      ...this._choices(right, [ALIGNED, NOT_O, CURVE, UP].filter(x => x !== right)),
      explain: right === ALIGNED ? 'Les points sont alignés avec l’origine : c’est proportionnel.'
        : right === NOT_O ? 'Les points sont alignés, mais pas avec l’origine.' : 'Les points ne sont pas alignés avec l’origine.'
    };
  }
});

for (const [diff, kind] of [['medium', 'coef'], ['medium', 'quotient'], ['medium', 'numscale'], ['medium', 'speed'], ['hard', 'graph']])
  ExerciseGenerators.KINDS[diff].push({ grade: 2, cat: 'propor', make() { return PropKit.question(kind); } });
