/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 4e (leçons p12 à p16). Aucun DOM.
   Kinds : cross (p12) · ratio (p13) · share (p14) · formula (p15) · enlarge (p16).
   Valeurs et corrections : docs/contenu/proportionnalite_lot3.md. */
Object.assign(PropKit, {
  RATIOS: [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]],
  CROSS: [[4, [6, 10, 14, 18], [6, 10, 14]], [6, [9, 15, 21], [4, 8, 10]], [8, [12, 20, 28], [6, 10, 14]]],
  _round(v) { return Math.round(v * 1000) / 1000; }
});

Object.assign(PropKit._build, {
  cross() {
    const [A, Bs, Cs] = this._p(this.CROSS), B = this._p(Bs), C = this._p(Cs.filter(c => c !== B)), R = B * C / A;
    const c = this._p([
      { unit: '€', labels: ['Longueur (en m)', 'Prix (en €)'], prompt: `${A} m de câble électrique coûtent ${B} €. Le prix est proportionnel à la longueur. Combien coûtent ${C} m ?` },
      { unit: '€', labels: ['Masse (en kg)', 'Prix (en €)'], prompt: `${A} kg de poires coûtent ${B} €. Le prix est proportionnel à la masse. Combien coûtent ${C} kg ?` },
      { unit: 'L', labels: ['Durée (en min)', 'Eau (en L)'], prompt: `Une pompe à débit constant verse ${B} L d’eau en ${A} min. Quel volume verse-t-elle en ${C} min ?` }]);
    return {
      prompt: c.prompt,
      figure: this._table(c.labels, [A, C], [B, '?']),
      ...this._num(R, [B + C - A, B * C, B * C / 2], c.unit),
      explain: `Produits en croix : ${A} × x = ${B} × ${C}, donc x = ${B * C} ÷ ${A} = ${this._n(R)}.`,
      subs: [{ t: `Calcule le produit en diagonale : ${B} × ${C}.`, v: B * C, unit: '', e: `${B} × ${C} = ${B * C}.` },
        { t: `Divise ce produit par ${A}.`, v: R, e: `${B * C} ÷ ${A} = ${this._n(R)}.` }]
    };
  },

  ratio() {
    const [a, b] = this._p(this.RATIOS), u = this._p([3, 4, 5, 6]), Q = a * u;
    const c = this._p([
      { unit: 'cL', prompt: `Dans une boisson, le sirop et l’eau sont dans le ratio ${a} : ${b}. On verse ${Q} cL de sirop. Quel volume d’eau faut-il ?` },
      { unit: 'mL', prompt: `Pour un vert, on mélange du bleu et du jaune dans le ratio ${a} : ${b}. On utilise ${Q} mL de bleu. Quel volume de jaune faut-il ?` },
      { unit: 'garçons', prompt: `Dans un club, les filles et les garçons sont dans le ratio ${a} : ${b}. Il y a ${Q} filles. Combien y a-t-il de garçons ?` }]);
    return {
      prompt: c.prompt,
      ...this._num(b * u, [u, Q + b - a, (a + b) * u], c.unit),
      explain: `${a} parts valent ${Q}, donc 1 part vaut ${u}. Les ${b} parts valent ${b} × ${u} = ${b * u}.`,
      subs: [{ t: 'Quelle est la valeur d’une part ?', v: u, e: `${Q} ÷ ${a} = ${u}.` },
        { t: `Que valent les ${b} parts cherchées ?`, v: b * u, e: `${b} × ${u} = ${b * u}.` }]
    };
  },

  share() {
    const [a, b] = this._p(this.RATIOS), u = this._p([10, 15, 20, 25, 30]), S = a + b, T = S * u;
    const c = this._p([
      { unit: '€', prompt: `On partage ${T} € entre Lina et Sam selon le ratio ${a} : ${b}. Quelle somme reçoit Sam ?` },
      { unit: 'mL', prompt: `On prépare ${T} mL de vinaigrette (vinaigre : huile) selon le ratio ${a} : ${b}. Quel volume d’huile utilise-t-on ?` },
      { unit: '€', prompt: `On partage ${T} € entre les clubs dessin et musique selon le ratio ${a} : ${b}. Quelle somme reçoit le club musique ?` }]);
    return {
      prompt: c.prompt,
      ...this._num(b * u, [a * u, u, T - u], c.unit),
      explain: `${a} + ${b} = ${S} parts. 1 part vaut ${T} ÷ ${S} = ${u}, donc ${b} parts valent ${b * u}.`,
      subs: [{ t: 'Combien y a-t-il de parts au total ?', v: S, unit: '', e: `${a} + ${b} = ${S}.` },
        { t: 'Quelle est la valeur d’une part ?', v: u, e: `${T} ÷ ${S} = ${u}.` },
        { t: `Que valent les ${b} parts demandées ?`, v: b * u, e: `${b} × ${u} = ${b * u}.` }]
    };
  },

  formula() {
    const kind = this._p(['ohm', 'dist', 'flow', 'circle', 'ohmI', 'time']), n = v => this._n(this._round(v));
    const R = this._p([20, 40, 60, 80, 100]), I = this._p([0.2, 0.4, 0.5, 0.8]), U = this._round(R * I);
    if (kind === 'ohm') return {
      prompt: `Loi d’Ohm : U = R × I. Avec R = ${R} Ω et I = ${n(I)} A, quelle est la tension U ?`,
      ...this._num(U, [this._round(U * 10), this._round(U / 10), this._round(R / I)], 'V'),
      explain: `U = ${R} × ${n(I)} = ${n(U)} V.`
    };
    if (kind === 'ohmI') return {
      prompt: `Loi d’Ohm : U = R × I. Avec U = ${n(U)} V et R = ${R} Ω, quelle est l’intensité I ?`,
      ...this._num(I, [this._round(I * 10), this._round(R / U), this._round(U * R)], 'A'),
      explain: `I = U ÷ R = ${n(U)} ÷ ${R} = ${n(I)} A.`
    };
    if (kind === 'dist') {
      const v = this._p([60, 80, 90, 120]), t = this._p([0.5, 1.5, 2, 3]), d = v * t;
      return {
        prompt: `À vitesse constante, d = v × t. Avec v = ${v} km/h et t = ${n(t)} h, quelle distance d parcourt-on ?`,
        ...this._num(d, [this._round(d * 10), this._round(d / 10), v + t], 'km'),
        explain: `d = ${v} × ${n(t)} = ${n(d)} km.`
      };
    }
    if (kind === 'flow' || kind === 'time') {
      const D = this._p([8, 12, 15]), t = this._p([3, 4, 5, 6]), V = D * t;
      return kind === 'flow' ? {
        prompt: `Un robinet a un débit D = ${D} L/min. Avec V = D × t, quel volume V verse-t-il en ${t} min ?`,
        ...this._num(V, [D + t, D * (t + 1), D * (t - 1)], 'L'),
        explain: `V = ${D} × ${t} = ${V} L.`
      } : {
        prompt: `Un robinet a un débit D = ${D} L/min. Avec V = D × t, en combien de temps verse-t-il ${V} L ?`,
        ...this._num(t, [V - D, V * D, t + 1], 'min'),
        explain: `t = V ÷ D = ${V} ÷ ${D} = ${t} min.`
      };
    }
    const r = this._p([3, 4, 5, 6, 7, 8, 9]);
    return {
      prompt: `La longueur d’un cercle est L = 2 × π × r. Quelle est la longueur exacte d’un cercle de rayon ${r} cm ?`,
      val: 2 * r, unit: 'π cm',
      ...this._choices(`${2 * r}π cm`, [`${r}π cm`, `${r * r}π cm`, `${r + 2}π cm`]),
      explain: `L = 2 × π × ${r} = ${2 * r}π cm.`
    };
  },

  enlarge() {
    const L = this._p([8, 12, 16, 20]), k = this._p([0.25, 0.5, 2, 2.5, 4]), v = L * k, n = x => this._n(x);
    const c = this._p([
      { shape: 'tri', prompt: `Un triangle a un côté de ${L} cm. On l’agrandit ou le réduit dans le rapport k = ${n(k)}. Que mesure ce côté ?` },
      { shape: 'rect', prompt: `Un rectangle a un côté de ${L} cm. On l’agrandit ou le réduit dans le rapport k = ${n(k)}. Que mesure ce côté ?` },
      { shape: 'rect', prompt: `Pour une maquette, on utilise le rapport k = ${n(k)}. Un mur mesure ${L} cm sur le dessin. Que mesure-t-il sur la maquette ?` }]);
    return {
      prompt: c.prompt,
      figure: { m: 'draw', sim: { shape: c.shape, from: [`${L} cm`], to: ['?'], op: `× ${n(k)}`, up: k > 1 } },
      ...this._num(v, [L + k, L / k, L - k], 'cm'),
      explain: `On multiplie chaque longueur par k : ${L} × ${n(k)} = ${n(v)} cm.`
    };
  }
});

for (const [diff, kind] of [['medium', 'cross'], ['medium', 'ratio'], ['medium', 'share'], ['hard', 'formula'], ['hard', 'enlarge']])
  ExerciseGenerators.KINDS[diff].push({ grade: 3, cat: 'propor', make() { return PropKit.question(kind); } });
