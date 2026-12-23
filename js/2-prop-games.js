/* ===== 2 · DATA JEUX « PROPORTIONNALITÉ » : détecteur, recette au ratio, aligne la droite.
   Tirages et règles seulement : aucun DOM (testable sous Node). Réglages dans 1-config.js (PROP_GAMES). ===== */
const PropGames = {
  // ---- Détecteur : une carte, et UNE SEULE raison de non-proportionnalité ----
  // 'fixed' : variation régulière, mais 0 ne correspond pas à 0. 'irregular' : variation irrégulière (0 correspond à 0).
  KINDS: [['prop', 'Proportionnel'], ['fixed', 'Non : variation régulière, mais 0 ne donne pas 0'], ['irregular', 'Non : variation irrégulière']],
  TEXTS: {
    prop: [['Des pommes à 3 € le kilo, sans autre frais : masse et prix.', 'Le prix est toujours égal à 3 × la masse.'],
      ['Une voiture roule toujours à 80 km/h : durée et distance.', 'La distance (en km) est toujours égale à 80 × la durée (en h).'],
      ['Une recette : 2 œufs par personne.', 'Le nombre d’œufs est toujours égal à 2 × le nombre de personnes.']],
    fixed: [['Un taxi : 5 € au départ, puis 2 € par kilomètre.', 'Pour 0 km, le prix est de 5 €, et non de 0 €.'],
      ['Une salle de sport : 20 € d’inscription, puis 15 € par mois.', 'Pour 0 mois, le prix est de 20 €, et non de 0 €.'],
      ['Une bougie de 12 cm raccourcit de 2 cm par heure : durée et hauteur.', 'À 0 h, la hauteur est de 12 cm, et non de 0 cm.']],
    irregular: [['Un ticket coûte 2 €, mais le carnet de 10 tickets coûte 15 €.', '10 tickets à l’unité coûteraient 20 € : il n’y a pas de coefficient de proportionnalité.'],
      ['La longueur du côté d’un carré et son aire.', 'Côté 2, aire 4 : 4 ÷ 2 = 2. Côté 4, aire 16 : 16 ÷ 4 = 4. Les quotients sont différents.'],
      ['Un article coûte 4 €, et le 3e est offert : nombre d’articles et prix.', '1 article : 4 €. 3 articles : 8 €, et non 3 × 4 = 12 €.']]
  },
  // y pour x = 1, 2, 3 (tableau) : jamais ambigu
  _values(kind) {
    const P = PropKit;
    if (kind === 'prop') { const k = P._p([2, 3, 4, 5, 6]); return [k, 2 * k, 3 * k]; }
    if (kind === 'fixed') { const k = P._p([2, 3, 4, 5]), b = P._p([4, 5, 6, 8, 10]); return [b + k, b + 2 * k, b + 3 * k]; }
    return P._p([[5, 9, 12], [6, 11, 15], [4, 10, 18], [3, 8, 15], [8, 14, 18], [2, 6, 12]]);
  },
  card(kind, format, used = []) {
    const P = PropKit, n = v => P._n(v);
    if (format === 'text') {
      const left = this.TEXTS[kind].filter(t => !used.includes(t[0])), [text, why] = P._p(left.length ? left : this.TEXTS[kind]);
      return { kind, format, key: text, text, why };
    }
    const y = this._values(kind);
    if (format === 'table') {
      // « irrégulier » : les écarts changent (et 0 donne 0) ; « montant de départ » : écarts égaux, mais 0 ne donne pas 0
      const d = y[1] - y[0], why = kind === 'prop' ? `Tous les quotients y ÷ x sont égaux à ${y[0]} : c’est une situation de proportionnalité.`
        : kind === 'fixed' ? `Quand x augmente de 1, y augmente toujours de ${d} : pour x = 0, on aurait y = ${y[0] - d}, et non 0.`
          : `y augmente de ${d}, puis de ${y[2] - y[1]} : la variation est irrégulière.`;
      return { kind, format, y, key: 't' + y.join(), figure: P._table(['x', 'y'], [1, 2, 3], y.map(n)), why };
    }
    let pts, why;
    if (kind === 'prop') { const k = P._p([1, 2, 3, 4]); pts = [[0, 0], [4, 4 * k]]; why = 'Les points sont alignés avec l’origine : c’est une situation de proportionnalité.'; }
    else if (kind === 'fixed') { const k = P._p([1, 2, 3]), b = P._p([4, 6, 8]); pts = [[0, b], [4, b + 4 * k]]; why = `Les points sont alignés, mais pas avec l’origine : pour x = 0, y vaut ${b}.`; }
    else { const v = P._p([[0, 6, 10, 12, 13], [0, 1, 4, 9, 16], [0, 8, 12, 14, 15], [0, 2, 4, 10, 16]]); pts = v.map((val, i) => [i, val]); why = 'Les points ne sont pas alignés avec l’origine : ce n’est pas une situation de proportionnalité.'; }
    const ymax = Math.ceil(Math.max(...pts.map(p => p[1])) / 4) * 4;
    return { kind, format, pts, key: 'g' + pts.join(), figure: { m: 'draw', graph: { xl: 'x', yl: 'y', xmax: 4, xs: 1, ymax, ys: ymax / 4, lines: [pts], pts: [] } }, why };
  },
  // Une série : les 3 réponses et les 3 formats reviennent au moins 2 fois
  deck() {
    const P = PropKit, N = CONFIG.PROP_GAMES.CARDS, mix = list => { const out = Array.from({ length: N }, (_, i) => list[i % list.length]); return P._mix(out); };
    const kinds = mix(['prop', 'fixed', 'irregular']), formats = mix(['table', 'graph', 'text']), used = [], keys = new Set();
    return kinds.map((k, i) => {
      let c = this.card(k, formats[i], used);
      for (let t = 0; t < 30 && keys.has(c.key); t++) c = this.card(k, formats[i], used);
      keys.add(c.key); used.push(c.key); return c;
    });
  },

  // ---- Recette au ratio : [sirop, eau, volume total en mL] ----
  RECIPES: [[2, 5, 350], [1, 4, 250], [3, 2, 500], [1, 3, 600], [2, 3, 500], [1, 5, 300], [3, 5, 400], [1, 2, 450]],
  recipe(prev) { const P = PropKit; let r; do r = P._p(this.RECIPES); while (prev && r.join() === prev.join()); return r; },
  // why : 'empty' · 'ratio' · 'total' · null (juste)
  recipeCheck([a, b, total], s, w, ml) {
    if (!s || !w) return { ok: false, why: 'empty' };
    if (s * b !== w * a) return { ok: false, why: 'ratio' };
    return (s + w) * ml === total ? { ok: true, why: null } : { ok: false, why: 'total' };
  },

  // ---- Aligne la droite : trouver a tel que la droite y = ax passe par A ----
  target(negative, prev) {
    const P = PropKit, list = [0.5, 1, 1.5, 2, 2.5, 3, 4];
    let a, x;
    do {
      a = P._p(list) * (negative && Math.random() < 0.5 ? -1 : 1); x = P._p([2, 3, 4, 5]);
    } while (!Number.isInteger(a * x) || Math.abs(a * x) > 20 || (prev && prev.a === a));
    return { a, x, y: a * x };
  },
  // La droite y = ax, coupée au bord du repère (x de 0 à 5, y jusqu'à ±20)
  end(a) { const x = Math.min(5, a ? 20 / Math.abs(a) : 5); return [x, a * x]; }
};
