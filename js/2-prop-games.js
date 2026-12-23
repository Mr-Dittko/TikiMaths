/* ===== 2 · DATA JEUX « PROPORTIONNALITÉ » : détecteur, recette au ratio, aligne la droite.
   Tirages et règles seulement : aucun DOM (testable sous Node). Réglages dans 1-config.js (PROP_GAMES). ===== */
const PropGames = {
  // ---- Détecteur : une carte, et UNE SEULE raison de non-proportionnalité ----
  // 'fixed' : on part d'un montant non nul puis on avance régulièrement. 'irregular' : on part de 0 mais le rythme change.
  KINDS: [['prop', 'Proportionnel'], ['fixed', 'Non : un montant de départ'], ['irregular', 'Non : le rythme change']],
  TEXTS: {
    prop: [['Des pommes à 3 € le kilo, sans autre frais : masse et prix.', '0 kg coûte 0 €, et chaque kilo ajoute toujours 3 €.'],
      ['Une voiture roule toujours à 80 km/h : durée et distance.', 'En 0 h, 0 km ; chaque heure ajoute toujours 80 km.'],
      ['Une recette : 2 œufs par personne.', '0 personne, 0 œuf ; chaque personne ajoute toujours 2 œufs.']],
    fixed: [['Un taxi : 5 € au départ, puis 2 € par kilomètre.', 'Pour 0 km, on paie déjà 5 €.'],
      ['Une salle de sport : 20 € d’inscription, puis 15 € par mois.', 'Pour 0 mois, on paie déjà 20 €.'],
      ['Une bougie mesure 12 cm au départ, puis perd 2 cm par heure : durée et hauteur.', 'À 0 h, la hauteur est de 12 cm, pas 0.']],
    irregular: [['Un ticket coûte 2 €, mais le carnet de 10 tickets coûte 15 €.', '1 ticket : 2 € ; 10 tickets devraient coûter 20 €, pas 15 €.'],
      ['La longueur du côté d’un carré et son aire.', 'Côté 2 : aire 4. Côté 4 : aire 16, pas 8.'],
      ['Un magasin offre le 3e article quand on en achète 2 : nombre d’articles et prix.', '3 articles coûtent le même prix que 2.']]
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
      const d = y[1] - y[0], why = kind === 'prop' ? `Chaque fois, y ÷ x = ${y[0]} : ${y[0]} × 1 = ${y[0]}, ${y[0]} × 2 = ${y[1]}, ${y[0]} × 3 = ${y[2]}.`
        : kind === 'fixed' ? `On ajoute toujours ${d} : pour x = 0, y vaut ${y[0] - d}, et non 0.`
          : `De 1 à 2, on ajoute ${d} ; de 2 à 3, on ajoute ${y[2] - y[1]} : le rythme change.`;
      return { kind, format, y, key: 't' + y.join(), figure: P._table(['x', 'y'], [1, 2, 3], y.map(n)), why };
    }
    let pts, why;
    if (kind === 'prop') { const k = P._p([1, 2, 3, 4]); pts = [[0, 0], [4, 4 * k]]; why = 'C’est une droite qui passe par l’origine.'; }
    else if (kind === 'fixed') { const k = P._p([1, 2, 3]), b = P._p([4, 6, 8]); pts = [[0, b], [4, b + 4 * k]]; why = `La droite ne passe pas par l’origine : pour x = 0, y vaut ${b}.`; }
    else { const v = P._p([[0, 6, 10, 12, 13], [0, 1, 4, 9, 16], [0, 8, 12, 14, 15], [0, 2, 4, 10, 16]]); pts = v.map((val, i) => [i, val]); why = 'La ligne passe par l’origine, mais elle n’est pas droite : le rythme change.'; }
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
