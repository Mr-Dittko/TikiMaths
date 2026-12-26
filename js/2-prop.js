/* ===== 2 · DATA/GÉNÉRATEUR « PROPORTIONNALITÉ » 6e (leçons p1 à p6). Aucun DOM. =====
   Kinds : identify (p1) · mult (p2) · add (p3) · unit (p4) · table (p5) · scale (p6).
   Chaque question a 4 choix différents. Un dessin `figure` ({ m: 'draw', table | scale }) fait partie de l'énoncé.
   Valeurs et corrections : docs/contenu/proportionnalite_lot1.md. */
const PropKit = {
  COUPLES_ADD: [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 7]],
  COUPLES_TABLE: [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 7], [5, 7]],
  COUPLES_UNIT: [[3, 5], [3, 7], [3, 8], [4, 5], [4, 7], [4, 9], [5, 7], [5, 8], [5, 9], [6, 5], [6, 7], [6, 8], [6, 9]],

  _p(a) { return ExerciseGenerators._pick(a); },
  _n(v) { return Number(v).toLocaleString('fr-FR'); },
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
    identify() {
      const U = this._p([2, 3, 4, 5]), Q = this._p([2, 3, 4, 5, 6]), F = this._p([5, 10, 15]), [A, T] = this._p([[8, 130], [10, 140], [12, 150]]);
      const good = this._p([
        `Croissants à ${U} € pièce : 1 pour ${U} €, ${Q} pour ${U * Q} €.`,
        `Fruits à ${U} € le kg : 1 kg pour ${U} €, ${Q} kg pour ${U * Q} €.`,
        `Tissu à ${U} € le mètre : 1 m pour ${U} €, ${Q} m pour ${U * Q} €.`]);
      return {
        prompt: this._p(['Quelle situation relève de la proportionnalité ?', 'Dans quel cas les deux grandeurs sont-elles proportionnelles ?', 'Choisis la seule situation de proportionnalité.']),
        sig: `|${good}|${F}|${A}`,
        ...this._choices(good, [
          `Club : ${F} € d’inscription, puis ${U} € la séance.`,
          `${T} cm à ${A} ans : la taille à ${2 * A} ans.`,
          `1 stylo à ${U} €, le lot de 3 à ${3 * U - 1} €.`]),
        explain: 'Dans une situation de proportionnalité, il n’y a ni frais fixes ni remise : quand la quantité est multipliée par un nombre, le prix est multiplié par le même nombre.'
      };
    },

    mult() {
      const A = this._p([3, 4, 5, 6]), P = this._p([7, 8, 9, 11, 12, 14, 15]), K = this._p([2, 3, 4, 5]);
      const c = this._p([
        { unit: '€', prompt: `${A} kg de pommes coûtent ${P} €. Combien coûtent ${K * A} kg de ces mêmes pommes ?` },
        { unit: 'pièces', prompt: `Une machine fabrique ${P} pièces en ${A} minutes. Combien de pièces fabrique-t-elle en ${K * A} minutes ?` },
        { unit: 'L', prompt: `Un robinet verse ${P} L d’eau en ${A} minutes, à débit constant. Combien verse-t-il en ${K * A} minutes ?` }]);
      return {
        prompt: c.prompt,
        ...this._num(P * K, [P + K, P + (K - 1) * A, P * (K + 1)], c.unit),
        explain: `On multiplie la quantité par ${K}, donc on multiplie aussi la seconde grandeur par ${K} : ${P} × ${K} = ${P * K}.`,
        subs: [{ t: `Par quel nombre multiplie-t-on ${A} pour obtenir ${K * A} ?`, v: K, unit: '', e: `${A} × ${K} = ${K * A}.` },
          { t: 'Quel est le résultat final ?', v: P * K, e: `${P} × ${K} = ${P * K}.` }]
      };
    },

    add() {
      const [A, B] = this._p(this.COUPLES_ADD), kind = this._p(['tomates', 'crepes', 'robot']);
      const u = this._p(kind === 'crepes' ? [20, 25, 30] : [2, 3, 4, 5]), P1 = u * A, P2 = u * B, S = A + B;
      const c = {
        tomates: { unit: '€', prompt: `Chez le primeur, ${A} kg de tomates coûtent ${P1} € et ${B} kg coûtent ${P2} €. Combien coûtent ${S} kg de ces tomates ?` },
        crepes: { unit: 'g', prompt: `Une recette utilise ${P1} g de farine pour ${A} crêpes et ${P2} g pour ${B} crêpes. Quelle masse de farine faut-il pour ${S} crêpes ?` },
        robot: { unit: 'pièces', prompt: `Un robot assemble ${P1} pièces en ${A} minutes et ${P2} pièces en ${B} minutes. Combien de pièces assemble-t-il en ${S} minutes ?` }
      }[kind];
      const ops = this._choices('Addition', ['Soustraction', 'Multiplication', 'Division']);
      return {
        prompt: c.prompt,
        ...this._num(P1 + P2, [P2 - P1, P2 + A, 2 * P2], c.unit),
        explain: `Comme ${A} + ${B} = ${S}, on additionne les deux valeurs correspondantes : ${P1} + ${P2} = ${P1 + P2}.`,
        subs: [{ t: `Quelle opération sur ${A} et ${B} permet d’obtenir ${S} ?`, choices: ops.choices, right: ops.answerIndex, e: `${A} + ${B} = ${S}.` },
          { t: 'Quel est le résultat final ?', v: P1 + P2, e: `${P1} + ${P2} = ${P1 + P2}.` }]
      };
    },

    unit() {
      const [A, B] = this._p(this.COUPLES_UNIT), u = this._p([2, 3, 4, 5, 6]), P = u * A;
      const c = this._p([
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

    table() {
      const ctx = this._p([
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
        prompt: 'Complète la case manquante de ce tableau de proportionnalité.',
        figure: this._table(ctx.labels, top, bottom),
        ...this._num(val, wrongs, ctx.unit), explain
      };
    },

    scale() {
      const c = this._p([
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

  question(kind) {
    const q = this._build[kind].call(this);
    return { ref: { prop: kind }, key: `P:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`, difficulty: 'medium', cat: 'propor', isReview: false, ...q };
  }
};

// Les modèles rejoignent aussi les séries mélangées et la compétence « Proportionnalité » (ajoutés À LA FIN)
for (const [diff, kind] of [['easy', 'identify'], ['medium', 'mult'], ['medium', 'add'], ['medium', 'unit'], ['medium', 'table'], ['hard', 'scale']])
  ExerciseGenerators.KINDS[diff].push({ grade: 1, cat: 'propor', make() { return PropKit.question(kind); } });
