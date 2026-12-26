/* ===== 2 · DATA JEUX « CALCUL LITTÉRAL » : missions et vérifications des trois manipulations. Aucun DOM.
   D’après les idées de Gemini ; corrections : signes × écrits pour pouvoir les toucher, signes + comme − à régler. ===== */
const LitGames = {
  _i(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  _p(a) { return ExerciseGenerators._pick(a); },
  _P(t) { return LitKit._p4(t); },
  _B(a, b) { return LitKit._bin(a, b); },

  // ---------- L’atelier des tuiles : réduire, développer, factoriser ----------
  FACTORS: [{ k: 2, p: 0 }, { k: 3, p: 0 }, { k: 5, p: 0 }, { k: 1, p: 1 }, { k: 2, p: 1 }, { k: 3, p: 1 }],
  factorName(f) { return (f.k === 1 && f.p ? '' : f.k) + (f.p ? 'x' : ''); },
  tiles(prev) {
    const round = prev ? prev.round + 1 : 0, i = (a, b) => this._i(a, b), P = t => this._P(t);
    const count = (text, groups, t, why) => ({ round, kind: 'count', text, groups, target: { x2: t[0], x: t[1], c: t[2] }, why });
    switch (round % 5) {
      case 0: { const a = i(1, 3), b = i(1, 4), c = i(1, 3), d = i(1, 3);
        return count(`Réduis avec les tuiles : ${P([[a, 1], [b, 0]])} + ${this._B(c, d)}`, [[0, a, b], [0, c, d]], [0, a + c, b + d], `On obtient ${this._B(a + c, b + d)}.`); }
      case 1: { let a, b, c, d; do { a = i(2, 4); b = i(1, 3); c = i(1, 3); d = i(1, 4); } while (a === c && b === d);
        return count(`Réduis avec les tuiles : ${this._B(a, -b)} − ${P([[c, 1]])} + ${d}`, [[0, a, -b], [0, -c, d]], [0, a - c, d - b], `Les paires opposées s’annulent : ${this._B(a - c, d - b)}.`); }
      case 2: { const k = i(2, 3), b = i(1, 3);
        return { ...count(`Développe ${k}(${this._B(1, b)}) avec les tuiles.`, [], [0, k, k * b], `Il y a ${k} rangées : ${this._B(k, k * b)}.`), sides: [String(k), this._B(1, b)] }; }
      case 3: { const a = i(1, 3), b = i(1, 3);
        return { ...count(`Développe x(${this._B(a, b)}) avec les tuiles.`, [], [a, b, 0], `L’aire vaut ${P([[a, 2], [b, 1]])}.`), sides: ['x', this._B(a, b)] }; }
      default: { const f = this._p(this.FACTORS); let m, n; do { m = i(1, 2); n = i(1, 4); } while (LitKit._gcd(m, n) !== 1);
        const t = f.p ? [f.k * m, f.k * n, 0] : [0, f.k * m, f.k * n], e = P([[t[0], 2], [t[1], 1], [t[2], 0]]);
        return { round, kind: 'factor', text: `Factorise au maximum : ${e}. Choisis les côtés du rectangle.`, groups: [t], target: { x2: t[0], x: t[1], c: t[2] }, why: `${e} = ${this.factorName(f)}(${this._B(m, n)}).` }; }
    }
  },
  tilesCheck(t, s) {
    if (t.kind === 'count') { const ok = s.x2 === t.target.x2 && s.x === t.target.x && s.c === t.target.c;
      return { ok, why: ok ? t.why : 'Pas encore : compte chaque sorte de tuiles, avec sa couleur.' }; }
    const f = this.FACTORS[s.f];
    if (!f) return { ok: false, why: 'Choisis d’abord le côté placé devant la parenthèse.' };
    const got = f.p ? [f.k * s.x, f.k * s.c, 0] : [0, f.k * s.x, f.k * s.c];
    if (got[0] !== t.target.x2 || got[1] !== t.target.x || got[2] !== t.target.c) return { ok: false, why: 'Ce rectangle n’a pas la bonne aire. Développe pour vérifier.' };
    if (LitKit._gcd(s.x, s.c) !== 1) return { ok: false, why: 'L’aire est juste, mais on peut encore factoriser.' };
    return { ok: true, why: t.why };
  },

  // ---------- Le détecteur d’opérations ----------
  // Une expression = liste de morceaux ; les opérations sont des objets { op, main }. last : le dernier calcul pour x = 3.
  _op(op, main) { return { op, main: !!main }; },
  detect(prev) {
    const round = prev ? prev.round + 1 : 0, i = (a, b) => this._i(a, b), O = (o, m) => this._op(o, m), k = i(2, 6), b = i(1, 7), c = i(1, 7);
    const last = (tokens, lastCalc, sign) => ({ round, kind: 'last', text: 'Touche l’opération que l’on effectue en dernier.', tokens, last: lastCalc, nature: { '+': 'une somme', '−': 'une différence', '×': 'un produit' }[sign] });
    if (round % 5 === 0) return this._p([
      () => last([`${k}`, O('×'), 'x', O('+', 1), `${b}`], `${3 * k} + ${b}`, '+'),
      () => last([`${k}`, O('×', 1), '(x', O('+'), `${b})`], `${k} × ${3 + b}`, '×'),
      () => last([`${k}`, O('×'), 'x', O('−', 1), `${b}`], `${3 * k} − ${b}`, '−')])();
    if (round % 5 === 1) return this._p([
      () => last([`${k}`, O('×'), '(x', O('+'), `${b})`, O('+', 1), `${c}`], `${k * (3 + b)} + ${c}`, '+'),
      () => last([`${k}`, O('×'), '(x', O('−'), '1)', O('−', 1), `${c}`], `${2 * k} − ${c}`, '−'),
      () => last(['(x', O('+'), `${b})`, O('×', 1), '(x', O('−'), '1)'], `${3 + b} × 2`, '×')])();
    // régler les signes après avoir enlevé les parenthèses
    const sq = round % 5 >= 3, plus = Math.random() < 0.3, a = i(5, 9);
    const inner = sq ? [{ t: 'x²', s: 1 }, { t: `${k}x`, s: 1 }, { t: `${b}`, s: this._p([1, -1]) }] : [{ t: `${i(2, 4)}x`, s: 1 }, { t: `${b}`, s: this._p([1, -1]) }];
    const shown = inner.map((x, n) => (x.s < 0 ? ' − ' : n ? ' + ' : '') + x.t).join('');
    return { round, kind: 'signs', text: `Enlève les parenthèses : ${a}x ${plus ? '+' : '−'} (${shown}). Règle chaque signe.`, head: `${a}x`, terms: inner.map(x => x.t), start: inner.map(x => x.s), target: inner.map(x => (plus ? x.s : -x.s)), plus };
  },
  detectPick(t, main) { return { ok: main, why: main ? `C’est la dernière opération : l’expression est ${t.nature}.` : `Pour x = 3, le dernier calcul est ${t.last} : l’expression est ${t.nature}.` }; },
  detectCheck(t, s) {
    const ok = t.target.every((v, n) => s.signs[n] === v);
    return { ok, why: ok ? (t.plus ? 'Après un signe plus, les signes sont gardés.' : 'Après un signe moins, chaque terme change de signe.') : (t.plus ? 'Un signe plus précède la parenthèse : les signes sont gardés. Regarde la correction.' : 'Un signe moins précède la parenthèse : chaque terme change de signe. Regarde la correction.') };
  },

  // ---------- La grille de double distributivité ----------
  grid(prev) {
    const round = prev ? prev.round + 1 : 0, i = (a, b) => this._i(a, b), kind = [0, 1, 2, 3, 1][round % 5];
    const T = (c, p) => this._P([[c, p]]), mix = LitKit._mix.bind(LitKit);
    let a, b, c, d;
    if (kind === 0) { a = 1; c = 1; b = i(1, 6); d = i(1, 6); }
    else if (kind === 1) { do { a = i(1, 3); c = i(1, 3); b = LitKit._nz(-5, 5); d = LitKit._nz(-5, 5); } while ((b > 0 && d > 0) || !(a * d + b * c)); }
    else { a = i(1, 4); c = a; b = i(2, 6); d = -b; }
    if (kind === 3) { do { a = i(2, 5); b = i(1, 6); } while (a === b); const F = (p, m, n) => `(${this._B(p, m)})(${this._B(p, n)})`, right = F(a, -b, b);
      return { round, kind: 'back', text: 'Quels en-têtes donnent cette grille ?', rows: ['?', '?'], cols: ['?', '?'], cells: [T(a * a, 2), '?', '?', T(-b * b, 0)],
        choices: mix([right, F(a, -b, -b), F(a * a, -b * b, b * b), F(a, b, b)]), right, why: `Ce sont les carrés de ${T(a, 1)} et ${b} : ${right}.` }; }
    const rows = [[a, 1], [b, 0]], cols = [[c, 1], [d, 0]];
    const cells = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, k]) => [rows[r][0] * cols[k][0], rows[r][1] + cols[k][1]]);
    const opts = ([v, p]) => { const right = T(v, p), o = [...new Set([right, T(-v, p), T(v, p === 2 ? 1 : p + 1), T(v + 1, p), T(v + 2, p)])].slice(0, 4); return { right, choices: mix(o) }; };
    const Q = (m, l, k) => this._P([[m, 2], [l, 1], [k, 0]]), A = a * c, B = a * d + b * c, C = b * d, right = Q(A, B, C);
    const red = [...new Set([right, Q(A, B, -C), Q(A, a * d - b * c, C), Q(A, B + 1, C), Q(A, B - 1, C)])].slice(0, 4);
    return { round, kind: 'fill', text: 'Remplis la grille, case par case.', rows: rows.map(([v, p]) => T(v, p)), cols: cols.map(([v, p]) => T(v, p)), steps: cells.map(opts), reduce: { right, choices: mix(red) }, why: `(${this._B(a, b)})(${this._B(c, d)}) = ${right}.` };
  }
};
