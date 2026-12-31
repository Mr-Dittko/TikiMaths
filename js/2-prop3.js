/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 3e (leçons p17 à p20). Aucun DOM.
   Kinds : linear (p17) · coefa (p18) · convert et trip (p19) · mix, harvest et fill (p20).
   Valeurs et corrections : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. */
Object.assign(PropKit, {
  // Droite par l'origine et le point (x ; a x) : seules les deux valeurs du point sont écrites sur les axes (à lire)
  _lineGraph(x, a) {
    const y = a * x, m = Math.abs(y) * 0.25;
    return { xl: 'x', yl: 'y', xmax: 6, xs: 1, ymin: y < 0 ? y - m : 0, ymax: y > 0 ? y + m : m, ys: Math.abs(y) / 4, lines: [[[0, 0], [x, y]]], pts: [[x, y]], guide: [x, y], marks: true };
  },
  _coefCalc() {
    const w = v => this._n(this._round(v)).replace('-', '−'), same = L => new Set(L.map(v => this._round(v))).size < L.length;
    let a, x, y;
    do { a = this._p([-5, -3, -2.5, -2, -1.5, 0.5, 1.5, 2, 2.5, 3, 4, 5]); x = this._p([2, 4, 6, 8, 10]); y = a * x; } while (same([a, x / y, y - x, y * x]) || Math.abs(y) === 1);
    return {
      prompt: `f est une fonction linéaire f(x) = ax, et f(${x}) = ${w(y)}. Que vaut a ?`,
      ...this._choices(w(a), [`${y < 0 ? '−' : ''}${x}/${this._n(Math.abs(y))}`, w(y - x), w(y * x)]),
      explain: `a = f(x) ÷ x = ${y < 0 ? `(${w(y)})` : w(y)} ÷ ${x} = ${w(a)}.`
    };
  }
});

Object.assign(PropKit._build, {
  linear() {
    const way = this._p(['image', 'ante', 'sale']), n = v => this._n(this._round(v));
    if (way === 'sale') {
      const x = this._p([20, 25, 30, 35, 40, 45, 50, 60, 75, 80]), y = this._round(x * 0.8);
      return {
        prompt: `Après une baisse de 20 %, le prix est p(x) = 0,8x. Un article est vendu ${n(y)} €. Quel était son prix initial ?`,
        ...this._num(x, [this._round(x * 0.64), this._round(y + 20), this._round(x * 0.96)], '€'),
        explain: `On résout 0,8x = ${n(y)} : x = ${n(y)} ÷ 0,8 = ${x} €.`
      };
    }
    let a, x;
    do { a = this._p([3, 4, 5, 6, 8]); x = this._p([4, 5, 6, 7, 9, 11]); } while (a === x);
    const y = a * x;
    if (way === 'image') return {
      prompt: `La fonction linéaire f est définie par f(x) = ${a}x. Quelle est l’image de ${x} par f ?`,
      ...this._num(y, [a + x, a * (x + 1), a * (x - 1)], ''),
      explain: `L’image se calcule en multipliant : f(${x}) = ${a} × ${x} = ${y}.`
    };
    return {
      prompt: `Un robinet verse ${a} L par minute : V(x) = ${a}x. Quel est l’antécédent de ${y} par V (en minutes) ?`,
      ...this._num(x, [y * a, y - a, y + a], 'min'),
      explain: `On résout ${a}x = ${y} : x = ${y} ÷ ${a} = ${x} min.`
    };
  },
  // way : 'read' (sur la droite), 'calc' (à partir d'une image), sinon l'un des deux
  coefa(o) {
    if ((o.way || this._p(['read', 'calc'])) === 'calc') return this._coefCalc();
    const x = this._p([2, 3, 4, 5]), a = this._p([-4, -3, -2, 2, 3, 4]), y = a * x, w = v => (v < 0 ? `−${Math.abs(v)}` : String(v));
    return {   // pas de `val` : quatre choix (le signe et les fractions se tapent mal sur téléphone)
      prompt: 'La droite représente une fonction linéaire f(x) = ax. Lis le point marqué. Que vaut a ?',
      figure: { m: 'draw', graph: this._lineGraph(x, a) },
      ...this._choices(w(a), [w(-a), w(y), a < 0 ? `−1/${-a}` : `1/${a}`]),
      explain: `a = ordonnée ÷ abscisse = ${w(y)} ÷ ${x} = ${w(a)}.`
    };
  },

  convert() {
    const way = this._p(['ms', 'kmh', 'flow', 'river']), n = v => this._n(this._round(v));
    if (way === 'ms' || way === 'kmh') {
      // m/s → km/h : des vitesses qui se divisent bien par 3,6, pour proposer aussi l'erreur de sens
      const v = this._p(way === 'ms' ? [5, 10, 15, 20, 25, 30, 35] : [4.5, 9, 13.5, 18, 22.5, 27, 36]), k = this._round(v * 3.6);
      return way === 'ms' ? {
        prompt: `${this._p(['Un train roule', 'Une voiture roule', 'Une moto roule'])} à la vitesse constante de ${n(k)} km/h. Quelle est sa vitesse en m/s ?`,
        ...this._num(v, [this._round(k * 3.6), this._round(k / 60), v * 10], 'm/s'),   // k × 3,6 : l'erreur de sens
        explain: `On divise par 3,6 : ${n(k)} ÷ 3,6 = ${v} m/s.`
      } : {
        prompt: `${this._p(['Un vent souffle', 'Un oiseau vole', 'Un train roule'])} à la vitesse constante de ${n(v)} m/s. Quelle est sa vitesse en km/h ?`,
        ...this._num(k, [this._round(v / 3.6), v * 60, v * 36], 'km/h'),
        explain: `On multiplie par 3,6 : ${n(v)} × 3,6 = ${n(k)} km/h.`
      };
    }
    if (way === 'river') {
      const q = this._p([0.002, 0.005, 0.01, 0.02]), v = this._round(q * 60000);
      return {
        prompt: `Une pompe a un débit de ${n(q)} m³/s. Quel est son débit en L/min ?`,
        ...this._num(v, [this._round(q * 1000), this._round(q * 60), this._round(q * 6000)], 'L/min'),
        explain: `${n(q)} m³/s = ${n(q * 1000)} L/s, puis × 60 : ${n(v)} L/min.`
      };
    }
    const [D, t] = this._p([[20, 50], [20, 100], [20, 200], [25, 120], [25, 200], [40, 50], [40, 100], [40, 200], [50, 100], [50, 120], [50, 200]]), R = D * t / 1000;
    return {
      prompt: `Une pompe a un débit de ${D} L/min. Quel volume, en m³, verse-t-elle en ${t} min ?`,
      ...this._num(R, [D * t, D * t / 100, D * t / 10], 'm³'),
      explain: `${D} × ${t} = ${n(D * t)} L, soit ${n(R)} m³.`
    };
  },

  // Problème à étapes : une distance en km, une vitesse en m/s, une durée en min (p19)
  trip() {
    const [who, vs] = this._p([['Un cycliste roule', [5, 8, 10]], ['Une coureuse avance', [3, 4, 5]], ['Un bateau avance', [4, 5, 8, 10]]]), v = this._p(vs), t = this._p([10, 15, 20, 25, 30, 40]), m = v * t * 60, km = m / 1000, n = x => this._n(this._round(x));
    return {
      prompt: `${who} à la vitesse constante de ${v} m/s. En combien de minutes parcourt-${who.startsWith('Une') ? 'elle' : 'il'} ${n(km)} km ?`,
      ...this._num(t, [t * 60, this._round(km / v), this._round(km * v)], 'min'),
      explain: `${n(km)} km = ${n(m)} m. Durée : ${n(m)} ÷ ${v} = ${n(t * 60)} s, puis ${n(t * 60)} ÷ 60 = ${t} min.`,
      subs: [{ t: 'Convertis la distance en mètres.', v: m, unit: 'm', e: `${n(km)} × 1 000 = ${n(m)}.` },
        { t: 'Quelle est la durée en secondes ?', v: t * 60, unit: 's', e: `${n(m)} ÷ ${v} = ${n(t * 60)}.` },
        { t: 'Quelle est la durée en minutes ?', v: t, e: `${n(t * 60)} ÷ 60 = ${t}.` }]
    };
  },

  // Problèmes de brevet (p20) : o.exam = l'énoncé du sujet, sinon le même modèle avec d'autres nombres. Sources : docs/contenu/proportionnalite_brevet.md
  mix(o) {
    const c = o.exam ? { n: ['ananas', 'passion', 'citron'] } : this._p([
      { unit: 'cL', u: [5, 10, 15, 20], t: 'Un cocktail contient du jus d’ananas, d’orange et de citron', a: ['de jus d’ananas', 'de jus d’orange', 'de jus de citron'], q: 'Quel volume' },
      { unit: 'g', u: [20, 25, 50], t: 'Un mélange contient des noix, des amandes et des raisins', a: ['de noix', 'd’amandes', 'de raisins'], q: 'Quelle masse' }]);
    const r = o.exam ? [10, 6, 2] : this._p([[5, 3, 2], [4, 3, 1], [6, 3, 1], [5, 4, 1], [3, 2, 1], [5, 2, 1]]), u = o.exam ? 5 : this._p(c.u), S = r[0] + r[1] + r[2], T = S * u, [j, k] = o.exam ? [1, 0] : this._mix([0, 1, 2]), val = r[j] * u, unit = o.exam ? 'cL' : c.unit;
    return {
      prompt: o.exam ? 'Le cocktail Bora-Bora est composé de jus d’ananas, de jus de fruit de la passion et de jus de citron dans le ratio 10 : 6 : 2. Quel volume de jus de fruit de la passion faut-il pour 90 cL de cocktail ?<br><em>(Brevet, Polynésie, juin 2024)</em>'
        : `Type brevet. ${c.t}, dans le ratio ${r.join(' : ')}. On en prépare ${T} ${unit}. ${c.q} ${c.a[j]} faut-il ?`,
      ...this._num(val, o.exam ? [6, 54, 45] : [u, r[k] * u, this._whole(T, [r[j], r[k]], [val, u, r[k] * u]) || T - val], unit),
      explain: `${r.join(' + ')} = ${S} parts. 1 part vaut ${T} ÷ ${S} = ${u} ${unit}, donc ${r[j]} part${r[j] > 1 ? 's valent' : ' vaut'} ${r[j]} × ${u} = ${val} ${unit}.`,
      subs: [{ t: 'Étape 1 : combien y a-t-il de parts au total ?', v: S, unit: '', e: `${r.join(' + ')} = ${S}.` },
        { t: 'Étape 2 : quelle est la valeur d’une part ?', v: u, e: `${T} ÷ ${S} = ${u}.` },
        { t: 'Étape 3 : quelle est la quantité cherchée ?', v: val, e: `${r[j]} × ${u} = ${val}.` }]
    };
  },
  harvest(o) {
    const c = o.exam ? { r: [120] } : this._p([
      { r: [20, 25, 30, 40], t: (A, t) => `Un jardinier tond ${A} m² de pelouse en ${t} min. Le temps est proportionnel à la surface. Combien de temps faut-il` },
      { r: [50, 60, 80, 100], t: (A, t) => `Un robot nettoie ${A} m² de sol en ${t} min. Le temps est proportionnel à la surface. Combien de temps faut-il` }]);
    const r = this._p(c.r), t2 = o.exam ? 45 : this._p([15, 20, 25, 30, 35, 45]), t1 = o.exam ? 80 : t2 + this._p([15, 20, 30, 35]), A = r * t1, B = r * t2, n = v => this._n(v);
    return {
      prompt: o.exam ? 'Une moissonneuse batteuse moissonne 9 600 m² en 80 minutes. Son temps de travail est proportionnel à la surface moissonnée. Combien de temps faut-il pour moissonner les 5 400 m² restants ?<br><em>(Brevet, Métropole et Antilles, sept. 2024)</em>'
        : `Type brevet. ${c.t(n(A), t1)} pour ${n(B)} m² ?`,
      ...this._num(t2, [r, t1 - t2, this._nice(B / t1) ? B / t1 : t2 + 10], 'min'),
      explain: `En 1 min : ${n(A)} ÷ ${t1} = ${r} m². Il faut donc ${n(B)} ÷ ${r} = ${t2} min.`,
      subs: [{ t: 'Étape 1 : quelle surface est traitée en 1 min ?', v: r, unit: 'm²', e: `${n(A)} ÷ ${t1} = ${r}.` },
        { t: 'Étape 2 : combien de temps faut-il ?', v: t2, e: `${n(B)} ÷ ${r} = ${t2}.` }]
    };
  },
  fill(o) {
    const n = v => this._n(v), hm = (h, m) => (m ? `${h} h ${m} min` : `${h} h`);
    let D = 12, V = 24, M = 2000;
    if (!o.exam) do { D = this._p([8, 10, 12, 15, 16, 20, 25, 30, 40]); V = this._p([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]); M = V * 1000 / D; } while (!Number.isInteger(M) || ![10, 15, 20, 30].includes(M % 60) || M < 60 || M % 100 > 59);
    const h = Math.floor(M / 60), m = M % 60, right = hm(h, m), last = this._choices(right, [hm(h, Math.round(m / 0.6)), hm(Math.floor(M / 100), M % 100), o.exam ? '2 h' : hm(h + 1, m)]);
    return {   // pièges : 33,33 h lu « 33 h 33 min » ; 100 min au lieu de 60 min dans une heure ; m³ non convertis
      prompt: o.exam ? 'Le débit du robinet utilisé pour remplir une piscine est de 12 L/min. Quelle est la durée de remplissage de 24 m³ d’eau, en heures et minutes ?<br><em>(Brevet, Martinique, juillet 2024)</em>'
        : `Type brevet. ${this._p(['Une pompe remplit une citerne', 'Un robinet remplit un bassin', 'Un tuyau remplit une piscine'])} avec un débit de ${D} L/min. Quelle est la durée de remplissage de ${V} m³ d’eau ?`,
      ...last,
      explain: `${V} m³ = ${n(V * 1000)} L. Durée : ${n(V * 1000)} ÷ ${D} = ${n(M)} min. Comme ${n(M)} = ${h} × 60 + ${m}, il faut ${right}.`,
      subs: [{ t: 'Étape 1 : convertis le volume en litres.', v: V * 1000, unit: 'L', e: `${V} × 1 000 = ${n(V * 1000)}.` },
        { t: 'Étape 2 : quelle est la durée en minutes ?', v: M, unit: 'min', e: `${n(V * 1000)} ÷ ${D} = ${n(M)}.` },
        { t: 'Étape 3 : quelle est la durée en heures et minutes ?', choices: last.choices, right: last.answerIndex, e: `${n(M)} = ${h} × 60 + ${m}, donc ${right}.` }]
    };
  }
});

for (const [diff, kind, grade] of [['medium', 'linear', 4], ['hard', 'coefa', 4], ['hard', 'convert', 3]])   // p19 est une leçon de 4e
  ExerciseGenerators.KINDS[diff].push({ grade, cat: 'propor', make() { return PropKit.question(kind); } });
