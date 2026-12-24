/* ===== 2 · DATA/GÉNÉRATEUR « CALCUL LITTÉRAL » (leçon c6). Aucun DOM.
   nature : quelle nature, ou quelle expression · steps : dernière opération, puis nature avec termes ou facteurs. */
const LitKit = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _n(v) { return String(v).replace('.', ','); },
  _mix(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); },
  _choices(right, wrongs) { const choices = this._mix([right, ...wrongs]); return { choices, answerIndex: choices.indexOf(right) }; },

  nature() {
    const V = [2, 3, 4, 5, 6, 7, 8, 9], a = this._p(V), b = this._p(V.filter(v => v !== a)), c = this._p(V);
    const F = [
      [`${a}x + ${b}`, `x² + ${a}`, `${a}(x + ${b}) + ${c}`],
      [`${a}x − ${b}`, `x² − ${a}`, `${a}(x + ${b}) − ${c}`],
      [`${a}(x + ${b})`, `(x + ${a})(x − ${b})`, `x(x + ${a})`, `${a}x`]
    ];
    const names = ['Une somme', 'Une différence', 'Un produit'], last = ['une addition', 'une soustraction', 'une multiplication'], k = this._p([0, 1, 2]);
    if (Math.random() < 0.5) {
      const expr = this._p(F[k]);
      return { prompt: `Quelle est la nature de l’expression ${expr} ?`, choices: [...names, 'Un quotient'], answerIndex: k, explain: `La dernière opération est ${last[k]}.` };
    }
    const right = this._p(F[k]), wrongs = this._mix(F.filter((_, i) => i !== k).flat()).slice(0, 3);
    return { prompt: `Laquelle de ces expressions est ${names[k].toLowerCase()} ?`, ...this._choices(right, wrongs), explain: `La dernière opération de ${right} est ${last[k]}.` };
  },

  // Nombres positifs ; au moins deux choix de la bonne nature (la réponse ne se devine pas)
  steps() {
    const fam = this._p(['S1', 'S2', 'D1', 'D2', 'P1', 'P2']);
    let A, B, C;
    do { A = this._p([1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9]); B = this._p([2, 3, 4, 5, 6, 7, 8]); C = this._p([1, 2, 3, 4, 5, 6]); }
    while (A === B || A === C || B === C || (fam === 'D2' && B <= C));
    const a = this._n(A), b = B, c = C;
    const sum = (x, y) => `Une somme de termes ${x} et ${y}`, dif = (x, y) => `Une différence de termes ${x} et ${y}`, pro = (x, y) => `Un produit de facteurs ${x} et ${y}`;
    const [expr, right, wrongs] = {
      S1: [`${a}x + ${b}`, sum(`${a}x`, b), [pro(a, `x + ${b}`), pro(`${a}x`, b), sum(a, `x + ${b}`)]],
      S2: [`${a}(x + ${b}) + ${c}`, sum(`${a}(x + ${b})`, c), [pro(a, `x + ${b} + ${c}`), pro(`${a}(x + ${b})`, c), sum(a, `(x + ${b}) + ${c}`)]],
      D1: [`${a}x − ${b}`, dif(`${a}x`, b), [pro(a, `x − ${b}`), pro(`${a}x`, b), dif(a, `x − ${b}`)]],
      D2: [`${a}(x + ${b}) − ${c}`, dif(`${a}(x + ${b})`, c), [pro(a, `x + ${b} − ${c}`), sum(`${a}(x + ${b})`, c), dif(a, `(x + ${b}) − ${c}`)]],
      P1: [`${a}(x + ${b})`, pro(a, `x + ${b}`), [sum(`${a}x`, b), sum(a, `x + ${b}`), pro(`${a}x`, b)]],
      P2: [`${a}(x − ${b})`, pro(a, `x − ${b}`), [dif(`${a}x`, b), dif(a, `x − ${b}`), pro(`${a}x`, b)]]
    }[fam];
    const cond = fam === 'D1' || fam === 'P2' ? ` (x est un nombre plus grand que ${b})` : '';
    const last = { S: 'une addition', D: 'une soustraction', P: 'une multiplication' }[fam[0]];
    const explain = `La dernière opération est ${last} : c’est ${right.charAt(0).toLowerCase() + right.slice(1)}.`;
    const q = { prompt: `Quelle est la nature de l’expression ${expr} ?${cond}`, ...this._choices(right, wrongs), explain };
    const ops = ['Une addition', 'Une soustraction', 'Une multiplication'];
    q.subs = [
      { t: 'Quelle opération fait-on en dernier ?', choices: ops, right: 'SDP'.indexOf(fam[0]), e: `On termine par ${last}.` },
      { t: 'Déduis-en sa nature, avec ses termes ou facteurs.', choices: q.choices, right: q.answerIndex, e: explain }];
    return q;
  },

  question(kind) { return this[kind](); }
};

for (const kind of ['nature', 'steps'])
  ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'litteral', make() { return LitKit.question(kind); } });
