/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 3e (leçons p17 à p19). Aucun DOM.
   Kinds : linear (p17) · coefa (p18) · convert (p19).
   Valeurs et corrections : docs/contenu/proportionnalite_lot4.md. */
Object.assign(PropKit, {
  // Droite par l'origine et le point (x ; a x) : seules les deux valeurs du point sont écrites sur les axes (à lire)
  _lineGraph(x, a) {
    const y = a * x, m = Math.abs(y) * 0.25;
    return { xl: 'x', yl: 'y', xmax: 6, xs: 1, ymin: y < 0 ? y - m : 0, ymax: y > 0 ? y + m : m, ys: Math.abs(y) / 4, lines: [[[0, 0], [x, y]]], pts: [[x, y]], guide: [x, y], marks: true };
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
  coefa() {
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
      const v = this._p([5, 10, 15, 20, 25, 30, 35]), k = this._round(v * 3.6);
      return way === 'ms' ? {
        prompt: `Un véhicule roule à la vitesse constante de ${n(k)} km/h. Quelle est sa vitesse en m/s ?`,
        ...this._num(v, [this._round(k * 10), this._round(k / 60), v * 10], 'm/s'),
        explain: `On divise par 3,6 : ${n(k)} ÷ 3,6 = ${v} m/s.`
      } : {
        prompt: `Un vent souffle à la vitesse constante de ${v} m/s. Quelle est sa vitesse en km/h ?`,
        ...this._num(k, [v * 60, v * 36, v + 36], 'km/h'),
        explain: `On multiplie par 3,6 : ${v} × 3,6 = ${n(k)} km/h.`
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
  }
});

for (const [diff, kind] of [['medium', 'linear'], ['hard', 'coefa'], ['hard', 'convert']])
  ExerciseGenerators.KINDS[diff].push({ grade: 4, cat: 'propor', make() { return PropKit.question(kind); } });
