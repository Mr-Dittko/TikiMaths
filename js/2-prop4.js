/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 4e (leçons p12 à p16). Aucun DOM.
   Kinds : cross (p12) · ratio (p13) · share (p14) · formula (p15) · enlarge (p16).
   Valeurs et corrections : docs/contenu/proportionnalite_lot3.md. */
Object.assign(PropKit, {
  RATIOS: [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]],
  CROSS: [[4, [6, 10, 14, 18], [6, 10, 14]], [6, [9, 15, 21], [4, 8, 10]], [8, [12, 20, 28], [6, 10, 14]], [5, [12, 16, 18], [4, 8]]],
  RATIOS3: [[1, 2, 3], [2, 3, 4], [2, 3, 5], [3, 4, 5], [1, 2, 5], [1, 3, 4], [5, 3, 2], [4, 2, 1]],
  OIL: [[1, 2], [1, 3], [1, 4], [2, 5]],   // vinaigre : huile
  _round(v) { return Math.round(v * 1000) / 1000; },
  // Erreur « total ÷ un seul nombre du ratio » : le premier résultat simple qui n'est pas déjà un choix
  _whole(T, parts, taken) { return parts.filter(r => r > 1).map(r => T / r).find(v => this._nice(v) && !taken.includes(v)); },
  _ratio3() {
    const r = this._p(this.RATIOS3), [i, j, k] = this._mix([0, 1, 2]), c = this._p([
      { unit: 'cL', u: [3, 4, 5, 6], n: ['l’orange', 'l’ananas', 'le citron'], of: ['de jus d’orange', 'de jus d’ananas', 'de jus de citron'], t: 'Dans un cocktail', verb: 'On verse', ask: 'Quel volume' },
      { unit: 'g', u: [20, 25, 50], n: ['la farine', 'le sucre', 'le beurre'], of: ['de farine', 'de sucre', 'de beurre'], t: 'Dans une pâte', verb: 'On utilise', ask: 'Quelle masse' },
      { unit: 'seaux', u: [2, 3, 4], n: ['le gravier', 'le sable', 'le ciment'], of: ['de gravier', 'de sable', 'de ciment'], t: 'Dans un béton', verb: 'On utilise', ask: 'Combien de seaux' }]);
    const u = this._p(c.u), Q = r[i] * u, val = r[j] * u;
    return {
      prompt: `${c.t}, ${c.n[0]}, ${c.n[1]} et ${c.n[2]} sont dans le ratio ${r.join(' : ')}. ${c.verb} ${Q} ${c.unit} ${c.of[i]}. ${c.ask} ${c.of[j]} faut-il ?`,
      ...this._num(val, [u, r[k] * u, Q + r[j] - r[i]], c.unit),
      explain: `${r[i]} part${r[i] > 1 ? 's valent' : ' vaut'} ${Q}, donc 1 part vaut ${u}. On cherche ${r[j]} part${r[j] > 1 ? 's' : ''} : ${r[j]} × ${u} = ${val}.`,
      subs: [{ t: 'Quelle est la valeur d’une part ?', v: u, e: `${Q} ÷ ${r[i]} = ${u}.` },
        { t: 'Quelle est la quantité cherchée ?', v: val, e: `${r[j]} × ${u} = ${val}.` }]
    };
  },
  _share3() {
    const r = this._p(this.RATIOS3), [j, k] = this._mix([0, 1, 2]), S = r[0] + r[1] + r[2], c = this._p([
      { unit: '€', u: [10, 15, 20, 30], t: 'On partage', what: 'entre Lina, Sam et Zoé, dans cet ordre, selon', ask: n => `Quelle somme reçoit ${['Lina', 'Sam', 'Zoé'][n]} ?` },
      { unit: 'g', u: [20, 25, 50, 100], t: 'On prépare', what: 'de granola. L’avoine, les noix et le miel sont dans', ask: n => `Quelle masse ${['d’avoine', 'de noix', 'de miel'][n]} faut-il ?` },
      { unit: 'cL', u: [5, 10, 15], t: 'On prépare', what: 'de cocktail. L’orange, l’ananas et le citron sont dans', ask: n => `Quel volume de jus ${['d’orange', 'd’ananas', 'de citron'][n]} faut-il ?` }]);
    const u = this._p(c.u), T = S * u, val = r[j] * u;
    return {
      prompt: `${c.t} ${this._n(T)} ${c.unit} ${c.what} le ratio ${r.join(' : ')}. ${c.ask(j)}`,
      ...this._num(val, [u, r[k] * u, this._whole(T, [r[j], r[k]], [val, u, r[k] * u]) || T - val], c.unit),
      explain: `${r.join(' + ')} = ${S} parts. 1 part vaut ${this._n(T)} ÷ ${S} = ${u}. On cherche ${r[j]} part${r[j] > 1 ? 's' : ''} : ${r[j]} × ${u} = ${val}.`,
      subs: [{ t: 'Combien y a-t-il de parts au total ?', v: S, unit: '', e: `${r.join(' + ')} = ${S}.` },
        { t: 'Quelle est la valeur d’une part ?', v: u, e: `${this._n(T)} ÷ ${S} = ${u}.` },
        { t: 'Quelle est la quantité cherchée ?', v: val, e: `${r[j]} × ${u} = ${val}.` }]
    };
  }
});

Object.assign(PropKit._build, {
  cross() {
    const [A, Bs, Cs] = this._p(this.CROSS), B = this._p(Bs), C = this._p(Cs.filter(c => c !== B)), R = B * C / A;
    const c = this._p([
      { unit: '€', labels: ['Longueur (en m)', 'Prix (en €)'], prompt: `${A} m de câble électrique coûtent ${B} €. Le prix est proportionnel à la longueur. Combien coûtent ${C} m ?` },
      { unit: '€', labels: ['Masse (en kg)', 'Prix (en €)'], prompt: `${A} kg de poires coûtent ${B} €. Le prix est proportionnel à la masse. Combien coûtent ${C} kg ?` },
      { unit: 'L', labels: ['Durée (en min)', 'Eau (en L)'], prompt: `Une pompe à débit constant verse ${B} L d’eau en ${A} min. Quel volume verse-t-elle en ${C} min ?` }]);
    const first = this._choices(`${B} × ${C}`, [`${A} × ${B}`, `${A} × ${C}`, `${B} + ${C}`]);
    return {
      prompt: c.prompt,
      figure: this._table(c.labels, [A, C], [B, '?']),
      ...this._num(R, [B + C - A, B * C, this._nice(A * B / C) ? A * B / C : A * C / B > 1 && this._nice(A * C / B) ? A * C / B : B * C / 2], c.unit),
      explain: `Produits en croix : ${A} × x = ${B} × ${C}, donc x = ${B * C} ÷ ${A} = ${this._n(R)}.`,
      subs: [{ t: 'Quel calcul fais-tu d’abord ?', choices: first.choices, right: first.answerIndex, e: `${B} et ${C} sont sur la même diagonale : ${B} × ${C} = ${B * C}.` },
        { t: 'Quelle est la valeur cherchée ?', v: R, e: `On divise par ${A} : ${B * C} ÷ ${A} = ${this._n(R)}.` }]
    };
  },

  ratio() {
    if (this._p([true, false])) return this._ratio3();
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
    if (this._p([true, false])) return this._share3();
    const oil = this._p([true, false, false]), [a, b] = this._p(oil ? this.OIL : this.RATIOS), u = this._p([10, 15, 20, 25, 30]), S = a + b, T = S * u;
    const c = oil ? { unit: 'mL', prompt: `On prépare ${T} mL de vinaigrette. Le vinaigre et l’huile sont dans le ratio ${a} : ${b}. Quel volume d’huile utilise-t-on ?` } : this._p([
      { unit: '€', prompt: `On partage ${T} € entre Lina et Sam, dans cet ordre, selon le ratio ${a} : ${b}. Quelle somme reçoit Sam ?` },
      { unit: '€', prompt: `On partage ${T} € entre les clubs dessin et musique, dans cet ordre, selon le ratio ${a} : ${b}. Quelle somme reçoit le club musique ?` }]);
    return {
      prompt: c.prompt,
      ...this._num(b * u, [a * u, u, this._whole(T, [b, a], [b * u, a * u, u]) || T - u], c.unit),   // piège : le total divisé par un seul nombre du ratio
      explain: `${a} + ${b} = ${S} parts. 1 part vaut ${T} ÷ ${S} = ${u}, donc ${b} parts valent ${b * u}.`,
      subs: [{ t: 'Combien y a-t-il de parts au total ?', v: S, unit: '', e: `${a} + ${b} = ${S}.` },
        { t: 'Quelle est la valeur d’une part ?', v: u, e: `${T} ÷ ${S} = ${u}.` },
        { t: `Que valent les ${b} parts demandées ?`, v: b * u, e: `${b} × ${u} = ${b * u}.` }]
    };
  },

  formula() {
    const kind = this._p(['ohm', 'dist', 'flow', 'circle', 'ohmI', 'time', 'density', 'density']), n = v => this._n(this._round(v));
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
    if (kind === 'density') {
      const [name, d, Vs] = this._p([['en aluminium', 2.7, [10, 20, 50, 100, 200]], ['en verre', 2.5, [20, 40, 80, 100, 200]], ['en fer', 7.9, [10, 20, 50, 100, 200]], ['en bois', 0.8, [50, 100, 200, 500]], ['en glace', 0.9, [50, 100, 200, 500]]]), V = this._p(Vs), m = this._round(d * V);
      return this._p([true, false]) ? {
        prompt: `Un objet ${name} a une masse de ${m} g et un volume de ${V} cm³. Quelle est sa masse volumique ?`,
        ...this._num(d, [this._nice(1 / d) ? 1 / d : this._round(d / 10), this._round(d * 10), Math.abs(m - V)], 'g/cm³'),
        explain: `Masse volumique = masse ÷ volume : ${m} ÷ ${V} = ${n(d)} g/cm³.`
      } : {
        prompt: `Un objet ${name} a un volume de ${V} cm³. Sa masse volumique est ${n(d)} g/cm³. Quelle est sa masse ?`,
        ...this._num(m, [this._round(V + d), m * 10, this._nice(V / d) ? V / d : this._round(m / 10)], 'g'),
        explain: `Masse = masse volumique × volume : ${n(d)} × ${V} = ${n(m)} g.`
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

  // way : 'length' (calculer une longueur), 'k' (retrouver le rapport), sinon l'un des deux
  enlarge(o) {
    const L = this._p([8, 12, 16, 20]), k = this._p([0.25, 0.5, 2, 2.5, 4]), v = L * k, n = x => this._n(x);
    if ((o.way || this._p(['length', 'k'])) === 'k') {
      const c = this._p([{ shape: 'tri', a: 'Un triangle' }, { shape: 'rect', a: 'Un rectangle' }]);
      return {
        prompt: `${c.a} est ${k > 1 ? 'agrandi' : 'réduit'}. Un côté de ${L} cm devient un côté de ${n(v)} cm. Quel est le rapport k ?`,
        figure: { m: 'draw', sim: { shape: c.shape, from: [`${L} cm`], to: [`${n(v)} cm`], op: '× ?', up: k > 1 } },
        ...this._num(k, [1 / k, Math.abs(v - L), v], ''),
        explain: `k = longueur d’arrivée ÷ longueur de départ : ${n(v)} ÷ ${L} = ${n(k)}.`
      };
    }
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
