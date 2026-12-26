/* ===== 2 · DATA/GÉNÉRATEUR « NOMBRES RELATIFS » 4e (leçons r11 à r15). Aucun DOM. Complète RelKit (2-rel.js).
   Kinds : mult (r11) · product (r12) · quotient (r13) · priority (r14) · program, translate, nature (r15).
   Règles : 4 choix différents ; la bonne réponse n'est pas devinable (les erreurs sont tantôt au-dessus, tantôt en dessous) ;
   un nombre négatif placé après un signe est toujours entre parenthèses. Corrections : docs/contenu/relatifs_lot2_corrections.md. */
Object.assign(RelKit, {
  _sg(v) { return v < 0 ? -1 : 1; },
  _word(v) { return v < 0 ? 'Négatif (−)' : 'Positif (+)'; },
  _signSub(v, what, why) { return this._sub(`Quel est le signe ${what} ?`, this._word(v), [this._word(-v)], `${why} : le signe ${what} est ${v < 0 ? '« − »' : '« + »'}.`); },
  _same(a, b) { return a * b > 0 ? 'Même signe' : 'Signes contraires'; },
  _int(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
  _DEC: [[0.5, 6], [0.5, 8], [0.5, 12], [1.5, 4], [1.5, 6], [2.5, 4], [2.5, 6], [2.5, 8], [0.2, 15], [0.4, 5], [3.5, 4], [4.5, 2]],
  _QDEC: [[6, 4], [7, 2], [9, 2], [10, 4], [15, 2], [18, 4], [4.5, 3], [7.5, 3], [8.4, 4], [6.5, 5], [3.6, 2], [9.6, 4]]
});

Object.assign(RelKit._build, {
  // o.int : entiers (E4-3) ; o.dec : décimaux et produit par −1 (E4-4) ; sinon les trois
  mult(o = {}) {
    const way = o.e3 ? this._p(['int', 'int', 'dec', 'dec', 'one']) : o.int ? 'int' : o.dec ? this._p(['dec', 'dec', 'dec', 'one']) : this._p(['int', 'int', 'dec', 'dec', 'one']);
    let a, b;
    if (way === 'one') [a, b] = this._mix([-1, this._p([-12, -9, -7, -4.5, -3.2, 4.5, 6, 7, 8.5, 11])]);
    else if (way === 'dec') {
      const [x, y] = this._p(this._DEC), s = this._p([[-1, -1], [-1, 1], [1, -1]]);
      [a, b] = this._mix([x * s[0], y * s[1]]);
    } else if (Math.random() < 0.5) { a = -this._int(3, 9); b = -this._int(3, 9); }
    else { do { a = -this._int(3, 9); b = this._int(3, 8); } while (a === -b); [a, b] = this._mix([a, b]); }
    const P = this._r(a * b), S = this._r(a + b);
    const temp = way === 'int' && a > 0 && b < 0 && !o.int && Math.random() < 0.5;
    const prompt = temp ? `Pendant ${a} heures, la température varie de ${this._n(b)} °C chaque heure. Quelle est la variation totale ?` : `Calcule le produit : ${this._par(a)} × ${this._par(b)}.`;
    const d = this._p([-2, 2]), wrongs = o.e3 && way === 'one' && Math.abs(P + d) !== Math.abs(P) ? [-P, P + d, -(P + d)] : way === 'int' ? [-P, this._sg(P) * (Math.abs(P) + this._p([-1, 1]) * Math.abs(this._p([a, b]))), S, -S] : [-P, S, -S];   // entiers : une erreur de table
    const q = { prompt, ...this._num(P, wrongs, temp ? '°C' : ''),
      explain: `Les deux facteurs sont ${a * b > 0 ? 'de même signe, donc le produit est positif' : 'de signes contraires, donc le produit est négatif'} : ${this._par(a)} × ${this._par(b)} = ${this._n(P)}.` };
    q.subs = [this._signSub(P, 'du produit', this._same(a, b)), this._last('Quel est le produit ?', q)];
    return q;
  },

  // 3 à 5 facteurs ; de 1 à tous négatifs ; parfois un facteur 0
  product() {
    const A = () => this._p([3, 4, 6, 7, 8, 9]);
    const base = this._p([() => [2, 5, A()], () => [0.5, 4, this._p([3, 5, 6, 7, 9])], () => [2, 5, 0.5, this._p([4, 6, 8, 12])],
      () => [2.5, 4, 2, this._p([3, 4, 6, 7])], () => [2, 5, 0.5, 4, this._p([3, 7, 9])]])();
    const n = base.length, k = this._int(1, Math.min(n, 4)), neg = this._mix(base.map((_, i) => i < k));
    let f = this._mix(base).map((v, i) => (neg[i] ? -v : v));
    const zero = Math.random() < 0.1, P = this._r(f.reduce((x, v) => x * v, 1));
    if (zero) f = this._mix([...f.slice(0, n - 1), 0]);
    const expr = f.map(v => (v === 0 ? '0' : this._par(v))).join(' × ');
    const prompt = `${this._p(['Calcule le produit', 'Détermine le signe puis calcule'])} : ${expr}.`;
    if (zero) {
      const rest = Math.abs(this._r(f.filter(v => v).reduce((x, v) => x * v, 1)));
      const q = { prompt, ...this._num(0, [rest, -rest, rest + 10]), explain: 'Un des facteurs vaut 0 : le produit vaut 0.' };
      q.subs = [this._sub('Un des facteurs est-il égal à 0 ?', 'Oui', ['Non'], 'Il y a un facteur égal à 0.'), this._last('Quel est le produit ?', q)];
      return q;
    }
    const m = Math.abs(P), M = Math.random() < 0.5 ? m + 10 : m > 12 ? m - 10 : m / 2, s = this._sg(P), K = f.filter(v => v < 0).length;
    const q = { prompt, ...this._num(P, [-P, s * M, -s * M]),
      explain: `Il y a ${K} facteur${K > 1 ? 's' : ''} strictement négatif${K > 1 ? 's' : ''} (nombre ${K % 2 ? 'impair' : 'pair'}), donc le produit est ${P < 0 ? 'négatif' : 'positif'} : ${this._n(P)}.` };
    q.subs = [this._sub('Combien y a-t-il de facteurs strictement négatifs ?', String(K), [0, 1, 2, 3, 4, 5].filter(v => v !== K && Math.abs(v - K) <= 2).map(String), `Il y en a ${K}.`),
      this._signSub(P, 'du produit', `Le nombre de facteurs strictement négatifs est ${K % 2 ? 'impair' : 'pair'}`), this._last('Quel est le produit ?', q)];
    return q;
  },

  // o.int : quotients entiers écrits avec « ÷ » (E4-6) ; o.frac : décimaux en écriture fractionnaire (E4-7)
  quotient(o = {}) {
    const way = o.int ? 'int' : o.frac ? 'dec' : this._p(['int', 'int', 'dec']);
    let a, b;
    if (way === 'dec') {
      const [x, y] = this._p(this._QDEC), s = this._p([[-1, -1], [-1, 1], [1, -1]]);
      a = x * s[0]; b = y * s[1];
    } else {
      let q;
      if (Math.random() < 0.5) { q = this._int(3, 9); b = -this._int(3, 8); }
      else { q = -this._int(3, 9); do { b = this._p([-1, 1]) * this._int(3, 8); } while (Math.abs(b) === -q); }
      a = q * b;
    }
    const Q = this._r(a / b), m = Math.abs(Q), M = this._r(Math.random() < 0.5 ? m + 1 : m - 1), s = this._sg(Q);
    const temp = !o.int && !o.frac && a < 0 && b > 0 && Number.isInteger(b) && Math.random() < 0.5;
    const frac = !temp && (o.frac || (!o.int && Math.random() < 0.4));
    const prompt = temp ? `En ${b} heures, la température a varié de ${this._n(a)} °C. Quelle est la variation moyenne par heure ?`
      : `Calcule le quotient : ${frac ? `⟦${this._n(a)}|${this._n(b)}⟧` : `${this._par(a)} ÷ ${this._par(b)}`}.`;
    const q = { prompt, ...this._num(Q, [-Q, s * M, -s * M], temp ? '°C' : ''),
      explain: `Les deux nombres sont ${Q > 0 ? 'de même signe, donc le quotient est positif' : 'de signes contraires, donc le quotient est négatif'} : on obtient ${this._n(Q)}.` };
    q.subs = [this._signSub(Q, 'du quotient', this._same(a, b)), this._last('Quel est le quotient ?', q)];
    return q;
  },

  // o.s : structures possibles. 1 : a + b × c · 2 : a − b × c · 3 : (a + b) × c · 4 : a + b ÷ c
  priority(o = {}) {
    const s = this._p(o.s || [1, 2, 3, 4]), want = this._p([-1, 1]), p = v => this._neg(v), N = v => this._n(v);
    for (;;) {
      let a, b, c, R, D2, D3, expr, first, value;
      if (s === 1) {
        a = this._p([-8, -5, -3, 4, 6, 9]); b = this._p([-5, -4, -3, 3, 4]); c = this._p([-5, -4, -3, -2, 3, 4]); if (b > 0 && c > 0) continue;
        value = b * c; R = a + value; D2 = a - value; D3 = (a + b) * c; first = `${N(b)} × ${p(c)}`; expr = `${N(a)} + ${p(b)} × ${p(c)}`;
      } else if (s === 2) {
        a = this._p([-20, -15, -9, -6, -4, 5, 7, 10]); b = this._p([-5, -4, -3, -2, 2, 3, 4, 5]); c = this._p([-5, -4, -3, -2, 3, 4]); if (b > 0 && c > 0) continue;
        value = b * c; R = a - value; D2 = a + value; D3 = (a - b) * c; first = `${N(b)} × ${p(c)}`; expr = `${N(a)} − ${p(b)} × ${p(c)}`;
      } else if (s === 3) {
        a = this._p([-9, -7, -5, -3, 4, 6]); b = this._p([-4, -3, 2, 3, 5]); c = this._p([-4, -3, -2, -1.5, 2.5, 3]);
        value = a + b; if (Math.abs(value) < 2) continue;
        R = this._r(value * c); D2 = this._r((a - b) * c); D3 = this._r(a + b * c); first = `${N(a)} ${b < 0 ? '−' : '+'} ${N(Math.abs(b))}`; expr = `(${first}) × ${p(c)}`;
      } else {
        c = this._p([-4, -3, -2, 2, 3, 4]); const k = this._p([-6, -5, -4, -3, 3, 4, 5]); a = this._p([-8, -5, -2, 3, 6, 9]); if (c > 0 && k > 0) continue;
        b = k * c; value = k; R = a + k; D2 = a - k; D3 = (a + b) % c === 0 ? (a + b) / c : R + this._p([-2, 2]); first = `${N(b)} ÷ ${p(c)}`; expr = `${N(a)} + ${p(b)} ÷ ${p(c)}`;
      }
      if (!R || this._sg(R) !== want || new Set([R, -R, D2, D3]).size !== 4) continue;
      const what = s === 3 ? 'les parenthèses' : s === 4 ? 'la division' : 'la multiplication';
      const q = { prompt: `${this._p(['Calcule', 'Calcule en respectant les priorités'])} : ${expr}.`, ...this._num(R, [-R, D2, D3]),
        explain: `On calcule d’abord ${what} : ${first} = ${N(value)}. On termine le calcul : ${N(R)}.` };
      q.subs = [this._sub('Que calcule-t-on en premier ?', what[0].toUpperCase() + what.slice(1), ['L’addition ou la soustraction', 'Ce qui est le plus à gauche', s === 3 ? 'La multiplication' : 'Les parenthèses'], `On commence par ${what}.`),
        this._sub(`Que vaut ${first} ?`, N(value), [N(-value), N(value + 1), N(value - 1), N(value + 2)], `${first} = ${N(value)}.`), this._last('Quel est le résultat final ?', q)];
      return q;
    }
  },

  // Exécuter un programme de calcul : (x + a) × b, ou x × b − a
  program() {
    const way = this._p([1, 2]), want = this._p([-1, 1]), N = v => this._n(v), p = v => this._neg(v);
    for (;;) {
      const x = this._p(way === 1 ? [-8, -7, -6, -5, -4, -3, 2, 3] : [-6, -5, -4, -3, -2, 3, 4]), a = this._p([-7, -5, -3, 4, 5, 6, 7]), b = this._p([-4, -3, -2, 2, 3]);
      if (way === 1 && x > 0 && a > 0 && b > 0) continue;
      if (way === 2 && x > 0 && b > 0) continue;
      const v = way === 1 ? x + a : x * b, R = way === 1 ? v * b : v - a;
      const D = [-R, way === 1 ? x + a * b : x * b + a, (x - a) * b];
      if (!R || Math.abs(v) < 2 || this._sg(R) !== want || new Set([R, ...D]).size !== 4) continue;
      const e1 = way === 1 ? `${N(x)} + ${p(a)}` : `${N(x)} × ${p(b)}`, e2 = way === 1 ? `${N(v)} × ${p(b)}` : `${N(v)} − ${p(a)}`;
      const steps = way === 1 ? `ajouter ${N(a)}, puis multiplier le résultat par ${N(b)}` : `multiplier par ${N(b)}, puis soustraire ${N(a)}`;
      const q = { prompt: `On choisit le nombre ${N(x)}. Programme : ${steps}. Quel résultat obtient-on ?`, ...this._num(R, D),
        explain: `Étape 1 : ${e1} = ${N(v)}. Étape 2 : ${e2} = ${N(R)}.` };
      q.subs = [this._sub('Quel résultat obtient-on après la première étape ?', N(v), [N(-v), N(v + 1), N(v - 1), N(v + 2)], `${e1} = ${N(v)}.`), this._last('Quel est le résultat final ?', q)];
      return q;
    }
  },

  // Traduire un programme de calcul par une seule expression
  translate4() {
    const way = this._p([1, 2]), N = v => this._n(v), p = v => this._neg(v);
    let x, a, b;
    do { x = this._p([-8, -6, -5, -3, 4, 7]); a = this._p([-9, -4, 2, 5, 9]); b = this._p([-7, -2, 3, 6]); } while (new Set([x, a, b].map(Math.abs)).size < 3);
    const right = way === 1 ? `(${N(x)} + ${p(a)}) × ${p(b)}` : `${N(x)} × ${p(b)} − ${p(a)}`;
    const wrongs = way === 1 ? [`${N(x)} + ${p(a)} × ${p(b)}`, `${N(x)} × ${p(b)} + ${p(a)}`, `(${N(x)} + ${p(b)}) × ${p(a)}`]
      : [`(${N(x)} − ${p(a)}) × ${p(b)}`, `${N(x)} × (${N(b)} − ${p(a)})`, `${N(x)} − ${p(a)} × ${p(b)}`];
    const steps = way === 1 ? `ajouter ${N(a)}, puis multiplier le résultat par ${N(b)}` : `multiplier par ${N(b)}, puis soustraire ${N(a)}`;
    return { prompt: `On choisit le nombre ${N(x)}. Programme : ${steps}. Quelle expression traduit ce programme ?`, ...this._choices(right, wrongs), as: 'calc',
      explain: way === 1 ? `L’addition se fait avant la multiplication : les parenthèses sont indispensables, ${right}.` : `La multiplication est prioritaire : aucune parenthèse autour d’elle, ${right}.` };
  },

  // Nature d'une expression : la dernière opération effectuée
  nature() {
    const k = this._int(0, 3), p = v => this._neg(v), N = v => this._n(v), op = (o, v) => `${o} ${p(v)}`;
    let a, b, c;
    do { a = this._p([-7, -5, -3, 4, 6]); b = this._p([-6, -4, -2, 3, 5]); c = this._p([-5, -3, -2, 2, 4]); }
    while ((a > 0 && b > 0 && c > 0) || b === c || a + b === 0);
    let expr;
    if (k === 0) expr = this._p([`${N(a)} + ${p(b)} × ${p(c)}`, `${N(a)} × ${p(b)} ${op('+', c)}`]);
    else if (k === 1) {
      const d = this._p([2, 3, 4, 5]), m = d * this._p([-4, -3, -2, 2, 3]);
      expr = this._p([`${N(a)} − ${p(b)} × ${p(c)}`, `${N(m)} ÷ ${p(this._p([-d, d]))} ${op('−', c)}`]);
    } else if (k === 2) expr = this._p([`(${N(a)} ${op('+', b)}) × ${p(c)}`, `(${N(a)} ${op('−', b)}) × ${p(c)}`]);
    else expr = this._p([`(${N(a)} ${op('+', b)}) ÷ ${p(c)}`, `${N(a)} ÷ (${N(b)} ${op('−', c)})`]);
    const names = ['Une somme', 'Une différence', 'Un produit', 'Un quotient'], last = ['une addition', 'une soustraction', 'une multiplication', 'une division'][k];
    return { prompt: `Quelle est la nature de l’expression ${expr} ?`, choices: names.slice(), answerIndex: k,
      explain: `La dernière opération effectuée est ${last} : c’est ${names[k].toLowerCase()}.` };
  }
});

for (const [diff, kind] of [['medium', 'mult'], ['medium', 'product'], ['medium', 'quotient'], ['hard', 'priority'], ['hard', 'program'], ['medium', 'translate4'], ['medium', 'nature']])
  ExerciseGenerators.KINDS[diff].push({ grade: 3, cat: 'relatif', make() { return RelKit.tied(kind); } });
