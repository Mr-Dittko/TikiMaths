/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 6e (leçons p1 à p6). Aucun DOM. =====
   Kinds : identify (p1) · mult (p2) · add (p3) · unit (p4) · table (p5) · scale (p6).
   Chaque question a 4 choix différents. Un dessin `figure` ({ m: 'draw', table | scale }) fait partie de l'énoncé.
   Valeurs et corrections : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. */
const PropKit = {
  COUPLES_ADD: [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 7]],
  COUPLES_TABLE: [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 7], [5, 7]],
  COUPLES_UNIT: [[3, 5], [3, 7], [3, 8], [4, 5], [4, 7], [4, 9], [5, 7], [5, 8], [5, 9], [6, 5], [6, 7], [6, 8], [6, 9]],

  _p(a) { return ExerciseGenerators._pick(a); },
  _nf: new Intl.NumberFormat('fr-FR'),   // un seul formateur : toLocaleString en crée un à chaque appel (lent)
  _n(v) { return this._nf.format(Number(v)); },
  _mix(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); },
  // 1 bonne réponse + 3 mauvaises, mélangées
  _choices(right, wrongs) {
    const list = [right, ...wrongs].map(c => ({ c, k: Math.random() })).sort((a, b) => a.k - b.k).map(x => x.c);
    return { choices: list, answerIndex: list.indexOf(right) };
  },
  // Question à nombre : choix écrits avec leur unité
  _num(val, wrongs, unit) {
    const w = v => `${this._n(v)}${unit ? ' ' + unit : ''}`;
    return { val, unit, ...this._choices(w(val), wrongs.map(w)) };
  },
  // Tableau à deux lignes : top et bottom de même longueur
  _table(labels, top, bottom) {
    return { m: 'draw', n: top.length * 2, labels: [...top, ...bottom].map(String), lit: [], table: { labels, c: top.length, gaps: [], labw: 92 } };
  },

  _build: {
    // Quatre phrases de même forme : seuls les nombres permettent de répondre (jamais la longueur ni l'objet)
    identify() {
      const Q = this._p([2, 3, 4, 5]), [L1, L2, L3] = this._mix(['Livres', 'Jeux', 'Tickets', 'Places', 'Fromage (en kg)', 'Tissu (en m)']);
      const line = (L, p, r) => this._tie(`${L} : 1 pour ${p} €, ${Q} pour ${r} €.`);
      const u = this._p([2, 3, 4, 5]), v = this._p([4, 5, 6]), w = this._p([2, 3, 4]), F = this._p([5, 10]), [A, T, T2] = this._p([[8, 130, 175], [9, 135, 170], [10, 140, 180]]);
      const good = line(L1, u, u * Q);
      return {
        prompt: this._p(['Quel cas peut être une situation de proportionnalité ?', 'Dans quel cas les nombres sont-ils proportionnels ?', 'Un seul cas peut être une situation de proportionnalité. Lequel ?']),
        sig: `|${good}|${L2}|${v}|${F}|${A}`,
        ...this._choices(good, [line(L2, v, v * Q - (Q > 2 ? 2 : 1)), line(L3, F + w, F + w * Q), `Taille : ${A} ans pour ${T} cm, ${2 * A} ans pour ${T2} cm.`]),
        explain: `Pour ${Q} fois plus, on paie ${Q} fois plus : ${u} × ${Q} = ${u * Q}. Dans les autres cas, les deux grandeurs ne sont pas multipliées par le même nombre.`
      };
    },

    // Une fois sur deux, on divise les deux grandeurs au lieu de les multiplier
    mult(o) {
      const D = this._decor(o), boat = o.who === 'b', A = this._p(boat ? [3, 4] : [3, 4, 5, 6]), P = this._p(boat ? [11, 13, 14, 15] : [7, 8, 9, 11, 12, 14, 15]), K = this._p([2, 3, 4, 5]), up = this._p([true, false]);
      const [a, p, b, val] = up ? [A, P, K * A, P * K] : [K * A, P * K, A, P], op = up ? '×' : '÷', verb = up ? 'multiplie' : 'divise';
      const c = D ? D.mult(a, p, b) : this._p([
        { unit: '€', prompt: `${a} kg de pommes coûtent ${p} €. Combien coûtent ${b} kg de ces mêmes pommes ?` },
        { unit: 'pièces', prompt: `Une machine fabrique ${p} pièces en ${a} minutes, à rythme constant. Combien de pièces fabrique-t-elle en ${b} minutes ?` },
        { unit: 'L', prompt: `Un robinet verse ${p} L d’eau en ${a} minutes, à débit constant. Combien verse-t-il en ${b} minutes ?` }]);
      return {
        prompt: c.prompt,
        ...this._num(val, up ? [P + K, P + (K - 1) * A, P * (K + 1)] : [p - K, p - (a - b), p * K], c.unit),
        explain: `On ${verb} la quantité par ${K}, donc on ${verb} aussi la seconde grandeur par ${K} : ${p} ${op} ${K} = ${val}.`,
        subs: [{ t: `Par quel nombre ${verb}-t-on ${a} pour obtenir ${b} ?`, v: K, unit: '', e: `${a} ${op} ${K} = ${b}.` },
          { t: 'Quel est le résultat final ?', v: val, e: `${p} ${op} ${K} = ${val}.` }]
      };
    },

    // Une fois sur deux, on soustrait les deux colonnes au lieu de les additionner
    add(o) {
      const D = this._decor(o);
      const [A, B] = this._mix(this._p(this.COUPLES_ADD)), kind = this._p(['tomates', 'crepes', 'robot']), plus = this._p([true, false]);
      const u = this._p(kind === 'crepes' ? [20, 25, 30] : [2, 3, 4, 5]), S = A + B;
      const [a, b, c0] = plus ? [Math.min(A, B), Math.max(A, B), S] : [A, S, B], P1 = u * a, P2 = u * b, val = u * c0, op = plus ? '+' : '−';
      const c = D ? D.add(a, P1, b, P2, c0) : {
        tomates: { unit: '€', prompt: `Chez le primeur, ${a} kg de tomates coûtent ${P1} € et ${b} kg coûtent ${P2} €. Combien coûtent ${c0} kg de ces tomates ?` },
        crepes: { unit: 'g', prompt: `Une recette utilise ${P1} g de farine pour ${a} crêpes et ${P2} g pour ${b} crêpes. Quelle masse de farine faut-il pour ${c0} crêpes ?` },
        robot: { unit: 'pièces', prompt: `Un robot assemble ${P1} pièces en ${a} minutes et ${P2} pièces en ${b} minutes, à rythme constant. Combien de pièces assemble-t-il en ${c0} minutes ?` }
      }[kind];
      const ops = this._choices(plus ? 'Addition' : 'Soustraction', [plus ? 'Soustraction' : 'Addition', 'Multiplication', 'Division']);
      const calc = plus ? `${a} + ${b} = ${c0}` : `${b} − ${a} = ${c0}`, sum = plus ? `${P1} + ${P2} = ${val}` : `${P2} − ${P1} = ${val}`;
      return {
        prompt: c.prompt,
        ...this._num(val, plus ? [P2 - P1, P2 + a, 2 * P2] : [P1 + P2, P2 - a, P1], c.unit),
        explain: `Comme ${calc}, on ${plus ? 'additionne' : 'soustrait'} les deux valeurs correspondantes : ${sum}.`,
        subs: [{ t: `Quelle opération sur ${a} et ${b} permet d’obtenir ${c0} ?`, choices: ops.choices, right: ops.answerIndex, e: `${calc}.` },
          { t: 'Quel est le résultat final ?', v: val, e: `${sum}.` }]
      };
    },

    unit(o) {
      const D = this._decor(o);
      const [A, B] = this._p(this.COUPLES_UNIT), u = this._p([2, 3, 4, 5, 6]), P = u * A;
      const c = D ? D.unit(A, P, B) : this._p([
        { unit: '€', prompt: `${A} carnets identiques coûtent ${P} €. Combien coûtent ${B} carnets ?` },
        { unit: 'km', prompt: `Un cycliste parcourt ${P} km en ${A} tours de circuit. Quelle distance parcourt-il en ${B} tours ?` },
        { unit: 'L', prompt: `${A} bidons identiques contiennent ${P} L de jus. Quelle quantité contiennent ${B} bidons ?` }]);
      return {
        prompt: c.prompt,
        ...this._num(u * B, [u, P + (B - A), u * (B + 1)], c.unit),
        explain: `Pour 1 unité : ${P} ÷ ${A} = ${u}. Pour ${B} unités : ${B} × ${u} = ${u * B}.`,
        subs: [{ t: 'Quelle est la valeur pour 1 seule unité ?', v: u, e: `${P} ÷ ${A} = ${u}.` },
          { t: `Quelle est la valeur pour ${B} unités ?`, v: u * B, e: `${B} × ${u} = ${u * B}.` }]
      };
    },

    table(o) {
      const D = this._decor(o), ctx = D ? D.table : this._p([
        { labels: ['Cerises (en kg)', 'Prix (en €)'], unit: '€' },
        { labels: ['Durée (en min)', 'Eau versée (en L)'], unit: 'L' },
        { labels: ['Nombre de tours', 'Distance (en km)'], unit: 'km' }]);
      const way = this._p(['add', 'mult', 'unit']), u = this._p([2, 3, 4, 5]);
      let top, bottom, val, wrongs, explain;
      if (way === 'add') {
        const [A, B] = this._p(this.COUPLES_TABLE), P1 = u * A, P2 = u * B;
        top = [A, B, A + B]; bottom = [P1, P2, '?']; val = P1 + P2; wrongs = [P2 - P1, P2 + A, 2 * P2];
        explain = `Dans la première ligne : ${A} + ${B} = ${A + B}. On additionne donc les valeurs de la deuxième ligne : ${P1} + ${P2} = ${val}.`;
      } else if (way === 'mult') {
        const A = this._p([2, 3, 4, 5]), K = this._p([3, 4, 5]), P = u * A;
        top = [A, K * A]; bottom = [P, '?']; val = P * K; wrongs = [P + (K - 1) * A, P + K, P * (K + 1)];
        explain = `Dans la première ligne : ${A} × ${K} = ${K * A}. On multiplie aussi la deuxième ligne : ${P} × ${K} = ${val}.`;
      } else {
        const [A, B] = this._p(this.COUPLES_UNIT), P = u * A;
        top = [A, B]; bottom = [P, '?']; val = u * B; wrongs = [u, P + (B - A), u * (B + 1)];
        explain = `On passe par 1 unité : ${P} ÷ ${A} = ${u}. Puis on multiplie : ${B} × ${u} = ${val}.`;
      }
      return {
        prompt: ctx.prompt || 'Complète la case manquante de ce tableau de proportionnalité.',
        figure: this._table(ctx.labels, top, bottom),
        ...this._num(val, wrongs, ctx.unit), explain
      };
    },

    scale(o) {
      const D = this._decor(o), c = D ? D.scale : this._p([
        { E: [20, 25, 50], text: L => `Sur ce plan d’un collège, deux bâtiments sont distants de ${L} cm. Quelle est la distance réelle entre eux ?` },
        { E: [100, 200, 250, 500], text: L => `Sur cette carte de randonnée, un sentier mesure ${L} cm. Quelle est sa longueur réelle ?` },
        { E: [2, 5], text: L => `Sur ce plan d’un jardin, une allée mesure ${L} cm. Quelle est sa longueur réelle ?` }]);
      const E = this._p(c.E), L = this._p([3, 4, 5, 6, 7, 8]), S = this._p([1, 2]), shown = S * E, val = L * E;
      const wrongs = S === 1 ? [E, L + E, (L + 1) * E] : [L * shown, shown, (L + 1) * E];
      return {
        prompt: c.text(L),
        figure: { m: 'draw', scale: { cm: S, label: `${this._n(shown)} m`, measure: L } },
        ...this._num(val, wrongs, 'm'),
        explain: S === 1 ? `Comme 1 cm représente ${E} m : ${L} × ${E} = ${this._n(val)} m.`
          : `Le segment de l’échelle mesure 2 cm. Pour 1 cm : ${this._n(shown)} ÷ 2 = ${E} m. Puis ${L} × ${E} = ${this._n(val)} m.`
      };
    }
  },

  // Espaces insécables : un nombre n'est jamais séparé de son unité, ni un ratio ou un grand nombre coupé en fin de ligne, ni un « ? » seul sur la sienne
  _tie(s) { return s.replace(/(\d) (?=[:\d€]|(?:kg|g|km|cm|m|cL|mL|L|min|h|s)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/ : (?=\d)/g, ' :\u00a0').replace(/\u00a0: (?=\d)/g, '\u00a0:\u00a0').replace(/ \?/g, '\u00a0?'); },
  _nice(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-9; },   // au plus deux décimales

  _decor(o) { return o.who ? HeroDecor.prop[o.who] : null; },   // décor du personnage

  // o : options du modèle ({ way } : une seule des questions possibles ; { exam } : énoncé d'un sujet). On retire tant que deux choix sont identiques.
  question(kind, o) {
    let q, guard = 0;
    do q = this._build[kind].call(this, o || {}); while (new Set(q.choices).size < 4 && ++guard < 200);
    q.prompt = this._tie(q.prompt); (q.subs || []).forEach(s => { s.t = this._tie(s.t); });
    return { ref: { prop: kind }, key: `P:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`, difficulty: 'medium', cat: 'propor', isReview: false, ...q };
  }
};

// Les modèles rejoignent aussi les séries mélangées et la compétence « Proportionnalité » (ajoutés À LA FIN)
for (const [diff, kind] of [['easy', 'identify'], ['medium', 'mult'], ['medium', 'add'], ['medium', 'unit'], ['medium', 'table'], ['hard', 'scale']])
  ExerciseGenerators.KINDS[diff].push({ grade: 1, cat: 'propor', make() { return PropKit.question(kind); } });
