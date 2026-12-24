/* ===== 2 · DATA/GÉNÉRATEUR « CALCUL LITTÉRAL » (leçon c6 en deux versions à comparer). Aucun DOM.
   claude : c6 · gemini : c6g, générateur codé tel que livré (sans correction). */
const LitKit = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _n(v) { return String(v).replace('.', ','); },
  _mix(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); },
  _choices(right, wrongs) { const choices = this._mix([right, ...wrongs]); return { choices, answerIndex: choices.indexOf(right) }; },

  claude() {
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

  gemini() {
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
      D2: [`${a}(x + ${b}) − ${c}`, dif(`${a}(x + ${b})`, c), [pro(a, `x + ${b} − ${c}`), sum(`${a}(x + ${b})`, c), pro(`${a}(x + ${b})`, c)]],
      P1: [`${a}(x + ${b})`, pro(a, `x + ${b}`), [sum(`${a}x`, b), sum(a, `x + ${b}`), pro(`${a}x`, b)]],
      P2: [`${a}(x − ${b})`, pro(a, `x − ${b}`), [dif(`${a}x`, b), dif(a, `x − ${b}`), pro(`${a}x`, b)]]
    }[fam];
    const prompt = this._p([
      `Quelle est la nature de l’expression littérale ${expr} ?`,
      `Un programme de calcul aboutit à l’expression ${expr}, où x est un nombre positif supérieur à ${b}. Quelle est la nature de cette expression ?`,
      `Dans un jeu vidéo, un score est modélisé par la formule ${expr} pour un nombre positif x supérieur à ${b}. Quelle est la nature de cette expression ?`]);
    const explain = 'En respectant les priorités opératoires et les multiplications cachées, on regarde la dernière opération effectuée. Elle donne directement la nature de l’expression et ses termes ou facteurs.';
    const q = { prompt, ...this._choices(right, wrongs), explain };
    const op = { S: 'Une addition', D: 'Une soustraction', P: 'Une multiplication' }, ops = Object.values(op);
    q.subs = [
      { t: 'Si l’on remplace x par un nombre, quelle opération effectue-t-on en dernier (addition, soustraction ou multiplication) ?', choices: ops, right: ops.indexOf(op[fam[0]]), e: explain },
      { t: 'Déduis-en la nature de l’expression et ses termes ou facteurs.', choices: q.choices, right: q.answerIndex, e: explain }];
    return q;
  },

  question(kind) { return this[kind](); }
};

for (const kind of ['claude', 'gemini'])
  ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'litteral', make() { return LitKit.question(kind); } });
