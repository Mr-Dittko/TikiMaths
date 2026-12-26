/* ===== 2 · DATA JEUX « NOMBRES RELATIFS » : missions des quatre manipulations. Aucun DOM. ===== */
const RelGames = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _n(v) { return RelKit._n(v); },
  _not(make, prev) { let t; do { t = make(); } while (prev && t.text === prev.text); return t; },

  // Droite graduée de −6 à 6 : placer le point A (la réponse est son abscisse)
  axis(prev) {
    return this._not(() => {
      const kind = this._p(['opp', 'dist', 'right', 'between']), v = this._p([-5.5, -4.5, -4, -3.5, -3, -2.5, -2, -1.5, 1.5, 2.5, 3, 4, 4.5, 5]), N = x => this._n(x);
      if (kind === 'opp') return { a: -v, text: `Place A sur l’opposé de ${N(v)}.`, why: `L’opposé de ${N(v)} est ${N(-v)} : les deux sont à la même distance de 0.` };
      if (kind === 'dist') return { a: v, text: `Place A à la distance ${N(Math.abs(v))} de zéro, du côté des ${v < 0 ? 'négatifs' : 'positifs'}.`, why: `La distance à zéro de ${N(v)} est ${N(Math.abs(v))}.` };
      if (kind === 'right') { const s = this._p([1, 1.5, 2]), b = this._p([-4, -3, -2, -1, 1, 2]); return { a: b - s, text: `Place A à ${N(s)} ${s < 2 ? 'unité' : 'unités'} à gauche de ${N(b)}.`, why: `En allant vers la gauche à partir de ${N(b)}, on arrive à ${N(b - s)}.` }; }
      const n = this._p([-6, -5, -4, -3, -2, 1, 3]);
      return { a: n + 0.5, text: `Place A au milieu entre ${N(n)} et ${N(n + 1)}.`, why: `Le milieu est ${N(n + 0.5)}.` };
    }, prev);
  },

  // Repère de −5 à 5 : placer M
  plane(prev) {
    return this._not(() => {
      let x, y; do { x = this._p([-4, -3, -2, -1, 0, 1, 2, 3, 4]); y = this._p([-4, -3, -2, -1, 0, 1, 2, 3, 4]); } while (Math.abs(x) === Math.abs(y) || (x > 0 && y > 0));
      return { x, y, text: `Place M(${this._n(x)} ; ${this._n(y)}).` };
    }, prev);
  },
  planeWhy(t, x, y) {
    if (x === t.x && y === t.y) return 'L’abscisse d’abord (horizontal), puis l’ordonnée (vertical).';
    if (x === t.y && y === t.x) return 'Tu as inversé : l’abscisse se lit sur l’axe horizontal.';
    return x !== t.x && y !== t.y ? 'Vérifie les deux coordonnées.' : x !== t.x ? 'Vérifie l’abscisse (horizontal).' : 'Vérifie l’ordonnée (vertical).';
  },

  // Addition et soustraction : prévoir le point d'arrivée (de −12 à 12)
  move(prev) {
    return this._not(() => {
      const V = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6], op = this._p(['+', '−']);
      let a, b, step; do { a = this._p(V); b = this._p(V); step = op === '+' ? b : -b; } while (a + step === 0);
      const par = v => `(${v > 0 ? '+' : ''}${this._n(v)})`;
      return { a, b, op, step, r: a + step, expr: `${par(a)} ${op} ${par(b)}`, text: `Où arrive-t-on avec ${par(a)} ${op} ${par(b)} ?`,
        why: op === '+' ? `On part de ${this._n(a)}, puis on avance de ${this._n(b)}.` : `Soustraire ${par(b)}, c’est ajouter ${par(-b)}.` };
    }, prev);
  },

  // Message après une erreur : le double, ou le signe
  squareWhy(t, v) {
    if (Math.abs(v) === 2 * t.a) return `${this._n(v)} vient du double de ${t.a}. Un carré, c’est ${t.a} × ${t.a}. ${t.why}`;
    return `${t.inside ? 'Les parenthèses mettent tout le nombre au carré.' : 'Sans parenthèses, le carré ne porte pas sur le signe.'} ${t.why}`;
  },
  // Carrés : avec ou sans parenthèses
  square(prev) {
    return this._not(() => {
      const a = 3 + Math.floor(Math.random() * 7), inside = Math.random() < 0.5, value = inside ? a * a : -a * a;
      const expr = inside ? `(−${a})²` : `−${a}²`, choices = RelKit._mix([a * a, -a * a, 2 * a, -2 * a]);
      return { a, inside, value, expr, choices, text: `Que vaut ${expr} ?`,
        why: inside ? `(−${a})² = (−${a}) × (−${a}) = ${a * a}.` : `−${a}² = −(${a} × ${a}) = −${a * a}.` };
    }, prev);
  }
};
