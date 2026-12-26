/* ===== 2 · DATA/GÉNÉRATEUR « FRACTIONS » (leçons f1 à f18 et évaluation). Aucun DOM. =====
   Kinds : quotient (f1) · read, place et segment (f1b, avec un dessin `figure`) · equal et simplify (f2) · mixed (f3) · of (f4) · compare (f5) · addsub (f6) · addany (f7) · half et prop (f8) · rest et total (f9) · sign (f10) · cross (f11) · mult (f12) · inverse (f13) · div (f14) · chain (f15) · irred (f16) · brevet (f17) · land, ocean et pay (f18 ; `o.exam` = énoncé exact du sujet, sinon mêmes problèmes avec d'autres nombres) · ev1 à ev10 : les 10 modèles de l’évaluation (sans étapes).
   Chaque question a 4 choix de valeurs différentes. Si la réponse est une fraction, `answer` la décrit ({ t: 'frac', n, d, simplest } ou
   { t: 'mixed', w, n, d }) : l'élève l'écrit lui-même dans les pages « À toi » et les séries du chapitre.
   Les sous-questions (`subs`) des pages « À toi » attendent un nombre (`v`), une fraction (`answer`) ou un choix (`choices` + `right`).
   Nombres relatifs (f10 à f15) : `answer.signed` = la saisie a une touche « − » ; `answer.n` est négatif si la réponse l'est. */
const FracKit = {
  _int(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); },
  _pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  _mix(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  _draw(make, ok) { let v = make(); for (let t = 0; t < 2000 && !ok(v); t++) v = make(); return v; },
  // Choix : { t: texte, v: valeur }. La bonne réponse, puis les pièges, puis des secours ; deux choix n'ont jamais la même valeur
  _choices(right, wrongs, fill, relative) {
    const out = [right];
    for (const c of [...wrongs, ...fill]) if (out.length < 4 && (relative || c.v > 0) && !out.some(o => o.t === c.t || Math.abs(o.v - c.v) < 1e-9)) out.push(c);
    this._mix(out);
    return { choices: out.map(c => c.t), answerIndex: out.indexOf(right) };
  },
  _f(n, d) { return { t: `${n}/${d}`, v: n / d }; },               // fraction
  _n(x, unit) { return { t: unit ? `${x} ${unit}` : `${x}`, v: x }; },  // nombre entier
  _m(q, r, b) { return { t: `${q} + ${r}/${b}`, v: q + r / b }; },   // entier + fraction
  // Nombre relatif réduit, écrit comme au cahier (« −3/4 », « 2 », « 0 ») : { t, v, n, d }, n négatif si le nombre l'est
  _r(num, den) {
    const g = this._gcd(Math.abs(num), Math.abs(den)) || 1, neg = num * den < 0, n = Math.abs(num) / g, d = Math.abs(den) / g;
    return { t: (neg ? '−' : '') + (d === 1 || !n ? `${n}` : `${n}/${d}`), v: (neg ? -n : n) / d, n: neg ? -n : n, d };
  },
  _sg(n, neg) { return neg ? `(−${n})` : `${n}`; },   // facteur d'un calcul : « (−3) » ou « 3 »
  _signStep(neg, what) { return { t: `${what} est-il positif ou négatif ?`, choices: ['Positif', 'Négatif'], right: neg ? 1 : 0 }; },

  // Fraction irréductible non entière placée entre 0 et 2 sur une demi-droite : [numérateur, dénominateur]
  _onLine() { return this._draw(() => { const b = this._pick([3, 4, 5, 6, 8]); return [this._int(2, 2 * b - 1), b]; }, ([a, b]) => this._gcd(a, b) === 1); },

  _lcm(a, b) { return a / this._gcd(a, b) * b; },
  _s(n, word) { return `${n} ${word}${n > 1 ? 's' : ''}`; },   // « 1 but », « 5 buts »

  // Deux parts prises dans un même tout [A, B, C, D] (f9) : liste vérifiée, le reste est irréductible et différent de la part prise
  _PARTS: [[1, 6, 5, 8], [1, 4, 2, 5], [1, 3, 1, 4], [1, 3, 2, 5], [1, 4, 1, 6], [1, 3, 1, 5], [1, 4, 3, 10], [2, 9, 1, 6], [1, 6, 3, 8], [2, 5, 1, 6], [1, 4, 1, 5], [2, 7, 1, 3]],
  _parts() {
    const [a, b, c, d] = this._pick(this._PARTS), m = this._lcm(b, d), x = a * m / b, y = c * m / d;
    return { a, b, c, d, m, x, y, s: x + y, r: m - x - y };
  },

  // Décomposition en facteurs premiers écrite « 2 × 3 × 7 »
  _primes(n) { const out = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out.join(' × '); },

  // Fraction du reste [A, B, C, D, totaux possibles = R/M × K] : quantités toujours entières à chaque étape
  _REST: [[3, 4, 2, 5], [2, 3, 3, 5], [2, 5, 1, 2], [1, 4, 2, 5], [3, 5, 1, 4], [1, 3, 2, 5, [9, 12, 15, 18]]],
  _restDraw(list, ks, max) {
    return this._draw(() => {
      const [a, b, c, d, own] = this._pick(list), k = this._pick(own || ks), R0 = (b - a) * (d - c), M0 = b * d, g = this._gcd(R0, M0), R = R0 / g, M = M0 / g;
      return { a, b, c, d, R, M, K: k, V: R * k, T: M * k };
    }, q => q.T >= 40 && q.T <= max);
  },
  // Choix entiers d’un problème de reste : total, quantité utilisée, une seule part, total + reste
  _restChoices(q, unit) {
    const N = x => this._n(x, unit);
    return this._choices(N(q.T), [N((q.M - q.R) * q.K), N(q.K), N((q.M + q.R) * q.K)], [N(q.T + q.V), N(q.T - q.K), N(q.T + q.K)]);
  },

  _build: {
    quotient() {
      const [a, b] = this._draw(() => [this._pick([2, 3, 4, 5, 7, 8, 11]), this._pick([3, 6, 7, 9, 11])], ([a, b]) => a !== b && this._gcd(a, b) === 1);
      const F = this._f.bind(this);
      return {
        prompt: this._pick([`Complète par la fraction exacte : ${b} × … = ${a}.`,
          `On verse ${a} L de jus de fruit de façon égale dans ${b} carafes. Quelle fraction de litre contient chaque carafe ?`,
          `Une course de ${a} km est partagée en ${b} relais égaux. Quelle fraction de kilomètre court chaque élève ?`]),
        ...this._choices(F(a, b), [F(b, a), F(a, a + b), this._n(Math.abs(b - a))], [F(a + 1, b), F(a, b + 1), F(a + b, b)]),
        explain: `Le quotient exact de ${a} par ${b} est la fraction ${a}/${b}, car ${b} × ${a}/${b} = ${a}.`,
        answer: { t: 'frac', n: a, d: b },
        subs: [{ t: 'Écris la fraction exacte.', answer: { t: 'frac', n: a, d: b }, e: `La fraction exacte est ${a}/${b}, car ${b} × ${a}/${b} = ${a}.` }]
      };
    },
    read() {
      const [a, b] = this._onLine(), F = this._f.bind(this);
      return {
        prompt: this._pick(['Sur cette demi-droite graduée, quelle est l’abscisse du point M ?',
          'Sur cette piste graduée en km, une coureuse est au point M. Quelle fraction de kilomètre a-t-elle parcourue ?',
          'Sur cette règle graduée en m, une plante atteint le point M. Quelle fraction de mètre mesure-t-elle ?']),
        figure: { m: 'frac', line: { den: b, max: 2, points: [{ i: a, l: 'M' }] } },
        ...this._choices(F(a, b), [F(a, b + 1), F(a + 1, b), F(b, a)], [F(a - 1, b), F(a, b - 1)]),
        answer: { t: 'frac', n: a, d: b },
        explain: `L’unité est partagée en ${b} intervalles égaux : le dénominateur est ${b}. On avance de ${a} intervalles depuis 0 : l’abscisse est ${a}/${b}.`,
        subs: [{ t: 'Dénominateur : combien d’intervalles égaux de 0 à 1 ?', v: b, e: `L’unité est partagée en ${b} intervalles égaux.` },
          { t: 'Écris l’abscisse du point M.', answer: { t: 'frac', n: a, d: b }, e: `On avance de ${a} intervalles depuis 0 : l’abscisse de M est ${a}/${b}.` }]
      };
    },
    place() {
      const [a, b] = this._onLine();
      // Les 3 autres points reprennent des erreurs de comptage (trait 0 compté, un intervalle de trop, départ à 1)
      const at = [a];
      for (const i of [a - 1, a + 1, a > b ? a - b : a + b, ...this._mix(Array.from({ length: 2 * b - 1 }, (_, k) => k + 1))]) if (at.length < 4 && i > 0 && i < 2 * b && !at.includes(i)) at.push(i);
      at.sort((x, y) => x - y);
      const L = ['E', 'F', 'G', 'H'], right = L[at.indexOf(a)];
      return {
        prompt: this._pick([`Quel point de cette demi-droite graduée a pour abscisse ${a}/${b} ?`,
          `Un coureur a parcouru ${a}/${b} km. Quel point montre où il est ?`,
          `Une plante mesure ${a}/${b} m. Quel point de la règle montre sa hauteur ?`]),
        figure: { m: 'frac', line: { den: b, max: 2, points: at.map((i, k) => ({ i, l: L[k] })) } },
        choices: L.map(l => 'Point ' + l), answerIndex: at.indexOf(a),
        explain: `Chaque unité est partagée en ${b} intervalles égaux. On part de 0 et on avance de ${a} intervalles : on arrive au point ${right}.`
      };
    },
    segment() {
      const [n, l, k] = this._draw(() => [this._pick([5, 7, 11]), this._int(2, 5), this._int(2, 4)], ([n, l, k]) => l < n && k < n && k !== l && k + l !== n);
      const c = this._pick([
        { u: 'cm', p: `Au guide-âne, on partage [AB], long de ${l} cm, en ${n} parts égales. Quelle fraction de cm indique la ${k}e graduation après A ?` },
        { u: 'm', p: `Une planche de ${l} m est graduée en ${n} parts égales. Quelle fraction de mètre indique la ${k}e marque après A ?` },
        { u: 'dm', p: `Une pâte de ${l} dm est découpée en ${n} parts égales. Quelle fraction de dm correspond à la ${k}e marque après A ?` }]);
      const F = this._f.bind(this), v = k * l;
      return {
        prompt: c.p,
        figure: { m: 'frac', seg: { parts: n, total: `${l} ${c.u}`, arrow: k } },
        ...this._choices(F(v, n), [F(k, n), F(l, n), F(k + l, n)], [F(v + 1, n), F(v - 1, n)]),
        explain: `Une part mesure ${l}/${n} ${c.u}, car on partage ${l} ${c.u} en ${n} parts égales. À la ${k}e graduation après A, on a ${k} parts : ${k} × ${l}/${n} = ${v}/${n}.`,
        answer: { t: 'frac', n: v, d: n },
        subs: [{ t: `Écris la longueur d’une part, en ${c.u}.`, answer: { t: 'frac', n: l, d: n }, e: `On partage ${l} ${c.u} en ${n} parts : une part mesure ${l}/${n} ${c.u}.` },
          { t: `Écris la longueur de A à la ${k}e graduation après A, en ${c.u}.`, answer: { t: 'frac', n: v, d: n }, e: `${k} parts : ${k} × ${l}/${n} = ${v}/${n}.` }]
      };
    },
    equal() {
      const [a, b, k] = this._draw(() => [this._pick([1, 2, 3, 4, 5, 7]), this._int(2, 8), this._int(2, 7)], ([a, b, k]) => a < b && this._gcd(a, b) === 1 && b * k <= 60);
      const n = a * k, d = b * k, N = x => this._n(x);
      return {
        val: n,
        prompt: this._pick([`Complète l’égalité : ${a}/${b} = ⟦?|${d}⟧.`,
          `Une recette demande ${a}/${b} d’une plaquette de beurre. La plaquette est marquée en ${d} parts égales. Combien de parts faut-il ?`,
          `Dans un jeu, tu as réussi ${a}/${b} des défis d’un monde. Le monde suivant a ${d} défis. Combien dois-tu en réussir pour garder la même proportion ?`]),
        ...this._choices(N(n), [N(a + d - b), N(k), N(a * b)], [N(n + 1), N(n - 1), N(n + a), N(n + 2)]),
        explain: `${b} × ${k} = ${d} : on multiplie donc aussi le numérateur par ${k}. ${a} × ${k} = ${n}, d’où ${a}/${b} = ${n}/${d}.`,
        subs: [{ t: `Étape 1 : par quel nombre multiplie-t-on ${b} pour obtenir ${d} ?`, v: k, e: `${b} × ${k} = ${d}.` },
          { t: `Étape 2 : quel est le nouveau numérateur ? (${a} × ${k})`, v: n, e: `${a} × ${k} = ${n}, donc ${a}/${b} = ${n}/${d}.` }]
      };
    },
    simplify() {
      const [a, b, k] = this._draw(() => [this._pick([1, 2, 3, 4, 5, 7]), this._int(2, 9), this._pick([2, 3, 4, 5, 6, 7, 10])], ([a, b, k]) => a < b && this._gcd(a, b) === 1 && b * k <= 90);
      const n = a * k, d = b * k, F = this._f.bind(this);
      return {
        prompt: this._pick([`Simplifie au maximum la fraction ${n}/${d}.`,
          `Au basket, Noa réussit ${n} paniers sur ${d} tirs. Écris la fraction ${n}/${d} sous sa forme la plus simple.`,
          `Dans un verger, ${n} arbres sur ${d} sont des pommiers. Écris la fraction ${n}/${d} sous sa forme la plus simple.`]),
        ...this._choices(F(a, b), [F(a, d), F(n, b), F(n - k, d - k)], [F(a + 1, b), F(a, b + 1), F(b, a)]),
        explain: `On divise le numérateur et le dénominateur par ${k} : ${n} ÷ ${k} = ${a} et ${d} ÷ ${k} = ${b}. Donc ${n}/${d} = ${a}/${b}.`,
        answer: { t: 'frac', n: a, d: b, simplest: true },
        subs: [{ t: `Étape 1 : quel est le plus grand nombre qui divise à la fois ${n} et ${d} ?`, v: k, e: `Le plus grand diviseur commun est ${k}.` },
          { t: 'Étape 2 : écris la fraction simplifiée.', answer: { t: 'frac', n: a, d: b, simplest: true }, e: `${n} ÷ ${k} = ${a} et ${d} ÷ ${k} = ${b}, donc ${n}/${d} = ${a}/${b}.` }]
      };
    },
    mixed() {
      const [b, q, r] = this._draw(() => { const b = this._int(3, 8); return [b, this._int(1, 6), this._int(1, b - 1)]; }, ([b, q, r]) => b * q + r <= 50);
      const a = b * q + r, M = this._m.bind(this);
      const swap = r === q ? M(q + 1, r, b) : M(r, q, b);                          // quotient et reste échangés
      const den = q === b || q === 1 ? M(q, r, b + 1) : M(q, r, q);                // dénominateur remplacé
      return {
        prompt: this._pick([`Écris ${a}/${b} sous la forme : entier + fraction inférieure à 1.`,
          `Un boulanger coupe des pizzas en ${b} parts égales et vend ${a} parts. Cela fait ${a}/${b} de pizza. Combien de pizzas entières et quelle fraction de pizza ?`,
          `Une nageuse effectue ${a}/${b} d’une longueur de bassin, parcourus en plusieurs fois. Écris cette distance en longueurs entières plus une fraction de longueur.`]),
        ...this._choices(M(q, r, b), [swap, den, M(q, a, b)], [M(q + 1, r, b), M(q, r + 1, b), M(q + 2, r, b)]),
        explain: `${a} = ${b} × ${q} + ${r}. Donc ${a}/${b} = ${q} + ${r}/${b}, compris entre ${q} et ${q + 1}.`,
        subs: [{ t: `Étape 1 : combien de fois ${b} rentre-t-il dans ${a} ?`, v: q, e: `${b} × ${q} = ${b * q}, et ${b} × ${q + 1} dépasse ${a}.` },
          { t: 'Étape 2 : quel est le reste ?', v: r, e: `${a} − ${b * q} = ${r}.` },
          { t: 'Étape 3 : écris le résultat, entier + fraction.', answer: { t: 'mixed', w: q, n: r, d: b }, e: `${a}/${b} = ${q} + ${r}/${b}, compris entre ${q} et ${q + 1}.` }],
        answer: { t: 'mixed', w: q, n: r, d: b }
      };
    },
    of() {
      // Contextes avec des grandeurs vraisemblables (effectif d’une classe, masse d’un sac, durée d’un match)
      const ctx = this._pick([
        { min: 12, max: 35, unit: 'élèves', p: (a, b, n) => `Dans une classe de ${n} élèves, ${a}/${b} viennent à pied. Combien d’élèves viennent à pied ?` },
        { min: 6, max: 25, unit: 'kg', p: (a, b, n) => `Un sac de riz pèse ${n} kg. On utilise ${a}/${b} du sac. Quelle masse de riz utilise-t-on ?` },
        { min: 30, max: 90, unit: 'min', p: (a, b, n) => `Un match dure ${n} minutes. Léo a joué ${a}/${b} du match. Combien de minutes a-t-il jouées ?` }]);
      const [a, b, k] = this._draw(() => [this._pick([2, 3, 4, 5, 7]), this._int(3, 9), this._pick([3, 4, 5, 6, 7, 8, 9, 10, 12])], ([a, b, k]) => a < b && this._gcd(a, b) === 1 && b * k >= ctx.min && b * k <= ctx.max);
      const n = b * k, v = a * k, N = x => this._n(x, ctx.unit);
      return {
        val: v, unit: ctx.unit,
        prompt: ctx.p(a, b, n),
        ...this._choices(N(v), [N(k), N((b - a) * k), N(k + a)], [N(v + k), N(v + a), N(v - 1), N(v + 1)]),
        explain: `On partage ${n} en ${b} parts égales : ${n} ÷ ${b} = ${k}. On prend ensuite ${a} parts : ${a} × ${k} = ${v}.`,
        subs: [{ t: `Étape 1 : combien vaut 1/${b} de ${n} ? (${n} ÷ ${b})`, v: k, e: `${n} ÷ ${b} = ${k}.` },
          { t: `Étape 2 : combien valent ${a}/${b} de ${n} ? (${a} × ${k})`, v, e: `${a} × ${k} = ${v}.` }]
      };
    },
    compare() {
      const kind = this._pick(['den', 'num', 'one']); let x, y, why;   // x, y : [numérateur, dénominateur]
      if (kind === 'den') {
        const d = this._pick([5, 6, 7, 8, 9, 11, 12]), [a, b] = this._draw(() => [this._int(1, 15), this._int(1, 15)], ([a, b]) => a !== b && a % d && b % d && a < 2 * d && b < 2 * d);
        x = [a, d]; y = [b, d]; why = `Même dénominateur ${d} : la plus grande fraction est celle qui a le plus grand numérateur.`;
      } else if (kind === 'num') {
        const n = this._pick([2, 3, 4, 5, 7, 8]), D = [3, 4, 5, 6, 7, 8, 9, 10, 12], [d, e] = this._draw(() => [this._pick(D), this._pick(D)], ([d, e]) => d !== e && n % d && n % e);
        x = [n, d]; y = [n, e]; why = `Même numérateur ${n} : la plus grande fraction est celle qui a le plus petit dénominateur.`;
      } else {   // l’une inférieure à 1 (avec le plus grand numérateur : piège), l’autre supérieure à 1
        const [a, b, c, d] = this._draw(() => [this._int(3, 12), this._int(3, 12), this._int(3, 12), this._int(3, 12)], ([a, b, c, d]) => a < b && c > d && c % d && a > c && b !== d);
        x = [a, b]; y = [c, d]; if (Math.random() < 0.5) [x, y] = [y, x];
        why = `${a}/${b} est inférieure à 1 et ${c}/${d} est supérieure à 1.`;
      }
      const s = p => `${p[0]}/${p[1]}`, F = s(x), G = s(y), bigger = x[0] / x[1] > y[0] / y[1];
      const right = `${F} ${bigger ? '>' : '<'} ${G}`;
      const prompts = [`Compare ${F} et ${G}. Quelle écriture est juste ?`,
        `Pour une pâte à crêpes, Sam verse ${F} L de lait et Inès verse ${G} L. Quelle comparaison est vraie ?`];
      if (x[0] < x[1] && y[0] < y[1]) prompts.push(`Maël a parcouru ${F} du circuit et Zoé en a parcouru ${G}. Quelle comparaison est vraie ?`);
      const choices = this._mix([right, `${F} ${bigger ? '<' : '>'} ${G}`, `${F} = ${G}`, 'On ne peut pas comparer sans calculatrice']);
      return { prompt: this._pick(prompts), choices, answerIndex: choices.indexOf(right), explain: `${why} Donc ${right}.` };
    },
    addsub() {
      const plus = Math.random() < 0.5, op = plus ? '+' : '−';
      const [a, b, k, c] = this._draw(() => { const b = this._int(2, 7), k = this._int(2, 5); return [this._int(1, 2 * b), b, k, this._int(1, b * k - 1)]; },
        ([a, b, k, c]) => { const d = b * k, n = plus ? a * k + c : a * k - c; return this._gcd(a, b) === 1 && this._gcd(c, d) === 1 && d <= 30 && n > 0 && (plus || a !== c) && this._gcd(n, d) === 1; });
      const d = b * k, m = a * k, n = plus ? m + c : m - c, F = this._f.bind(this), x = plus ? a + c : Math.abs(a - c);
      const prompts = [`Calcule : ${a}/${b} ${op} ${c}/${d}.`,
        plus ? `On verse ${a}/${b} L de jus d’orange puis ${c}/${d} L de jus d’ananas dans un saladier. Quelle fraction de litre obtient-on ?`
          : `Un sentier mesure ${a}/${b} km. Après avoir marché ${c}/${d} km, quelle fraction de kilomètre reste-t-il ?`];
      return {
        prompt: this._pick(prompts),
        ...this._choices(F(n, d), [F(x, plus ? b + d : d - b), F(x, d), F(x, b)], [F(n + 1, d), F(n - 1, d), F(n, d + b), F(n + 2, d)]),
        explain: `${d} = ${b} × ${k}, donc ${a}/${b} = ${m}/${d}. On calcule avec les numérateurs : ${m}/${d} ${op} ${c}/${d} = ${n}/${d}.`,
        subs: [{ t: `Étape 1 : par quel nombre multiplie-t-on ${b} pour obtenir ${d} ?`, v: k, e: `${b} × ${k} = ${d}.` },
          { t: `Étape 2 : ${a}/${b} = ⟦?|${d}⟧. Quel est le numérateur ?`, v: m, e: `${a} × ${k} = ${m}, donc ${a}/${b} = ${m}/${d}.` },
          { t: `Étape 3 : écris le résultat de ${m}/${d} ${op} ${c}/${d}.`, answer: { t: 'frac', n, d }, e: `${m} ${op} ${c} = ${n}. Le résultat est ${n}/${d}.` }],
        answer: { t: 'frac', n, d }
      };
    },
    // Dénominateurs quelconques (f7). Pas de couple (6, 10) : le résultat se simplifierait toujours.
    addany() {
      const plus = Math.random() < 0.5, op = plus ? '+' : '−';
      let [b, d] = this._pick([[3, 4], [3, 5], [4, 5], [3, 7], [4, 7], [5, 6], [4, 6], [6, 8], [6, 9], [8, 12], [9, 12]]);
      if (Math.random() < 0.5) [b, d] = [d, b];
      const m = this._lcm(b, d), kb = m / b, kd = m / d;
      const [a, c] = this._draw(() => [this._int(1, b - 1), this._int(1, d - 1)], ([a, c]) => {
        const n = plus ? a * kb + c * kd : a * kb - c * kd;
        return this._gcd(a, b) === 1 && this._gcd(c, d) === 1 && n > 0 && this._gcd(n, m) === 1 && (!plus || (a + c) * m !== (a * kb + c) * (b + d));
      });
      const x = a * kb, y = c * kd, n = plus ? x + y : x - y, F = this._f.bind(this);
      const story = plus ? `Pour préparer un jus de fruits, on mélange ${a}/${b} L de jus d’orange et ${c}/${d} L de jus d’ananas. Quelle fraction de litre obtient-on ?`
        : `Sur une piste d’échauffement, Maya a couru ${a}/${b} km et Léo a couru ${c}/${d} km. Quelle est la différence entre leurs deux distances, en km ?`;
      const wrongs = plus ? [F(a + c, b + d), F(a + c, m), F(x + c, m)] : [F(x + y, m), F(x - c, m), F(n, 2 * m)];
      return {
        prompt: this._pick([`Calcule : ${a}/${b} ${op} ${c}/${d}.`, story]),
        ...this._choices(F(n, m), wrongs, [F(n + 1, m), F(n + 2, m), F(n, m + b), F(n + 3, m)]),
        explain: `Le plus petit multiple commun à ${b} et ${d} est ${m}. On remplace ${a}/${b} par ${x}/${m} et ${c}/${d} par ${y}/${m}, puis on calcule avec les numérateurs : ${x}/${m} ${op} ${y}/${m} = ${n}/${m}.`,
        answer: { t: 'frac', n, d: m },
        subs: [{ t: `Étape 1 : quel est le plus petit dénominateur commun à ${b} et ${d} ?`, v: m, e: `${m} est le plus petit multiple commun à ${b} et ${d}.` },
          { t: `Étape 2 : ${a}/${b} = ⟦?|${m}⟧. Quel est le numérateur ?`, v: x, e: `${a} × ${kb} = ${x}, donc ${a}/${b} = ${x}/${m}.` },
          { t: `Étape 3 : ${c}/${d} = ⟦?|${m}⟧. Quel est le numérateur ?`, v: y, e: `${c} × ${kd} = ${y}, donc ${c}/${d} = ${y}/${m}.` },
          { t: `Étape 4 : écris le résultat de ${x}/${m} ${op} ${y}/${m}.`, answer: { t: 'frac', n, d: m }, e: `${x} ${op} ${y} = ${n}. Le résultat est ${n}/${m}.` }]
      };
    },
    // Repère 0,5 (f8) : une seule fraction dépasse la moitié. `sig` distingue deux tirages au même énoncé.
    half() {
      const over = [[3, 5], [4, 7], [5, 9], [6, 11], [7, 13], [5, 8], [7, 12]], under = [[2, 5], [3, 7], [4, 9], [5, 11], [6, 13], [3, 8], [5, 12]];
      const ok = this._pick(over), all = this._mix([ok, ...this._mix([...under]).slice(0, 3)]), t = p => `${p[0]}/${p[1]}`;
      const c = this._pick([
        { p: 'Parmi ces quatre fractions, laquelle est supérieure à 0,5 ?' },
        { p: 'Quatre joueuses ont chacune une proportion de matchs gagnés. Laquelle a gagné plus de la moitié de ses matchs ?', who: ['Lina', 'Inès', 'Jade', 'Zoé'] },
        { p: 'Quatre classes ont voté pour une sortie. Dans laquelle plus de la moitié des élèves ont-ils voté oui ?', who: ['5e A', '5e B', '5e C', '5e D'] }]);
      const choices = all.map((p, i) => (c.who ? `${c.who[i]} : ${t(p)}` : t(p)));
      return {
        prompt: c.p, choices, answerIndex: all.indexOf(ok), sig: choices.join(' ; '),
        explain: `On compare le double du numérateur au dénominateur : 2 × ${ok[0]} = ${2 * ok[0]} et ${2 * ok[0]} > ${ok[1]}, donc ${t(ok)} > 0,5. Les trois autres sont sous la moitié.`
      };
    },
    // Deux proportions du même côté de 0,5 (f8) : au moins une fois sur deux, comparer les seuls numérateurs ne suffit pas
    prop() {
      const trap = Math.random() < 0.5;
      const [b, d, a, c] = this._draw(() => { const [b, d] = this._pick([[3, 4], [3, 5], [4, 5], [4, 6], [5, 6], [6, 8], [6, 9], [8, 12], [9, 12]]); return [b, d, this._int(1, b - 1), this._int(1, d - 1)]; },
        ([b, d, a, c]) => { const m = this._lcm(b, d), x = a * m / b, y = c * m / d; return this._gcd(a, b) === 1 && this._gcd(c, d) === 1 && x !== y && (2 * a - b) * (2 * c - d) > 0 && (!trap || a === c || (a > c) !== (x > y)); });
      const m = this._lcm(b, d), x = a * m / b, y = c * m / d, first = x > y, big = Math.max(x, y);
      const [p, q] = this._mix(['Lina', 'Tom', 'Inès', 'Noah', 'Jade', 'Léo']), A = `${a}/${b}`, C = `${c}/${d}`, who = first ? p : q;
      const right = `${who} réussit mieux : ${A} ${first ? '>' : '<'} ${C}`;
      const choices = this._mix([right, `${first ? q : p} réussit mieux : ${A} ${first ? '<' : '>'} ${C}`, `Même proportion : ${A} = ${C}`, 'Les deux fractions dépassent 1']);
      return {
        prompt: this._pick([`Au handball, ${p} a marqué ${this._s(a, 'but')} sur ${b} tirs et ${q} a marqué ${this._s(c, 'but')} sur ${d} tirs. Quelle comparaison est vraie ?`,
          `Dans un tournoi, ${p} a gagné ${this._s(a, 'partie')} sur ${b} et ${q} en a gagné ${c} sur ${d}. Quelle comparaison est vraie ?`,
          `À deux quiz différents, ${p} a réussi ${this._s(a, 'question')} sur ${b} et ${q} en a réussi ${c} sur ${d}. Quelle comparaison est vraie ?`]),
        choices, answerIndex: choices.indexOf(right),
        explain: `On met sur ${m} : ${A} = ${x}/${m} et ${C} = ${y}/${m}. On compare les numérateurs ${x} et ${y} : ${A} ${first ? '>' : '<'} ${C}, donc ${who} réussit mieux.`,
        subs: [{ t: `Étape 1 : quel est le plus petit dénominateur commun à ${b} et ${d} ?`, v: m, e: `${m} est le plus petit multiple commun à ${b} et ${d}.` },
          { t: `Étape 2 : ${A} = ⟦?|${m}⟧. Quel est le numérateur ?`, v: x, e: `${a} × ${m / b} = ${x}, donc ${A} = ${x}/${m}.` },
          { t: `Étape 3 : ${C} = ⟦?|${m}⟧. Quel est le numérateur ?`, v: y, e: `${c} × ${m / d} = ${y}, donc ${C} = ${y}/${m}.` },
          { t: 'Étape 4 : écris la plus grande des deux fractions.', answer: { t: 'frac', n: big, d: m }, e: `${big} est le plus grand numérateur : ${who} réussit mieux.` }]
      };
    },
    // Fraction qui reste après deux parts (f9)
    rest() {
      const { a, b, c, d, m, x, y, s, r } = this._parts(), F = this._f.bind(this), A = `${a}/${b}`, C = `${c}/${d}`;
      return {
        prompt: this._pick([`Un élève lit ${A} d’un roman samedi, puis ${C} du roman dimanche. Quelle fraction du roman lui reste-t-il à lire ?`,
          `Dans un jardin, ${A} de la surface sert au potager et ${C} aux fleurs. Quelle fraction du jardin reste-t-il pour la pelouse ?`,
          `On utilise ${A} d’un bidon de lait pour des crêpes, puis ${C} du bidon pour un gâteau. Quelle fraction du bidon reste-t-il ?`]),
        ...this._choices(F(r, m), [F(s, m), F(b + d - a - c, b + d), F(Math.abs(x - y), m)], [F(r + 1, m), F(r + 2, m), F(r, m + b), F(r + 3, m)]),
        explain: `Sur le dénominateur ${m}, la part prise vaut ${x}/${m} + ${y}/${m} = ${s}/${m}. Il reste donc ${m}/${m} − ${s}/${m} = ${r}/${m}.`,
        answer: { t: 'frac', n: r, d: m },
        subs: [{ t: `Étape 1 : quel est le plus petit dénominateur commun à ${b} et ${d} ?`, v: m, e: `${m} est le plus petit multiple commun à ${b} et ${d}.` },
          { t: `Étape 2 : quelle fraction a déjà été prise (${A} + ${C}) ?`, answer: { t: 'frac', n: s, d: m }, e: `${x}/${m} + ${y}/${m} = ${s}/${m}.` },
          { t: 'Étape 3 : quelle fraction reste-t-il ?', answer: { t: 'frac', n: r, d: m }, e: `${m}/${m} − ${s}/${m} = ${r}/${m}.` }]
      };
    },
    // Retrouver le total à partir de la quantité qui reste (f9)
    total() {
      const { a, b, c, d, m, s, r } = this._parts(), k = this._pick([3, 4, 5, 6, 8, 10].filter(k => m * k >= 60 && m * k <= 300));
      const v = r * k, t = m * k, A = `${a}/${b}`, C = `${c}/${d}`;
      const ctx = this._pick([
        { unit: 'pages', p: `Après avoir lu ${A} puis ${C} de son livre, il reste ${v} pages à lire à Sam. Combien de pages compte le livre ?` },
        { unit: '€', p: `Pour acheter un casque audio, on paie ${A} du prix en janvier, puis ${C} du prix en février. Il reste ${v} € à payer. Quel est le prix total ?` },
        { unit: 'L', p: `On utilise ${A} d’un récupérateur d’eau pour le potager, puis ${C} du récupérateur pour les fleurs. Il reste ${v} L d’eau. Quelle était la contenance totale ?` }]);
      const N = n => this._n(n, ctx.unit);
      return {
        val: t, unit: ctx.unit,
        prompt: ctx.p,
        ...this._choices(N(t), [N(s * k), N(k), N((m + r) * k)], [N(t + k), N(t - k), N(t + v)]),
        explain: `${A} + ${C} = ${s}/${m} : il reste donc ${r}/${m}, soit ${v} ${ctx.unit}. Une part vaut ${v} ÷ ${r} = ${k}, donc le total (${m} parts) vaut ${m} × ${k} = ${t} ${ctx.unit}.`,
        subs: [{ t: `Étape 1 : quelle fraction du total reste-t-il (sur ${m}) ?`, answer: { t: 'frac', n: r, d: m }, e: `${A} + ${C} = ${s}/${m}, il reste donc ${r}/${m}.` },
          { t: `Étape 2 : quelle est la valeur d’une part ? (${v} ÷ ${r})`, v: k, e: `${v} ÷ ${r} = ${k}.` },
          { t: `Étape 3 : quel est le total (${m} parts) ?`, v: t, e: `${m} × ${k} = ${t} ${ctx.unit}.` }]
      };
    },
    // Signe d'une fraction (f10) : « −A/B » ou « A/B » écrit avec un, deux ou trois signes moins
    sign() {
      const [a, b] = this._draw(() => [this._pick([2, 3, 4, 5, 7]), this._pick([3, 4, 5, 7, 8, 9])], ([a, b]) => a !== b && this._gcd(a, b) === 1);
      const neg = Math.random() < 0.5, forms = neg ? [[`${a}/(−${b})`, 1], [`−((−${a})/(−${b}))`, 3]] : [[`(−${a})/(−${b})`, 2], [`−((−${a})/${b})`, 2], [`−(${a}/(−${b}))`, 2]];
      const [expr, k] = this._pick(forms), s = neg ? -1 : 1, right = this._r(s * a, b), why = `Il y a ${this._s(k, 'signe')} moins (nombre ${k % 2 ? 'impair' : 'pair'}) : le quotient est ${neg ? 'négatif' : 'positif'}`;
      return {
        prompt: this._pick([`Quelle écriture simplifiée est égale à ${expr} ?`,
          `Dans un calcul de variation de température (en °C par heure), on obtient le quotient ${expr}. Quelle écriture simplifiée lui est égale ?`,
          `Pour calculer un ratio de score, un programme obtient ${expr}. Quelle écriture simplifiée lui est égale ?`]),
        ...this._choices(right, [this._r(-s * a, b), this._r(s * b, a), this._r(-s * b, a)], [], true),
        explain: `${why}, sans inverser la fraction. On obtient ${right.t}.`,
        answer: { t: 'frac', n: right.n, d: right.d, signed: true, simplest: true },
        subs: [{ t: `Étape 1 : combien y a-t-il de signes moins au total dans ${expr} ?`, v: k, e: `On regarde devant la fraction, au numérateur et au dénominateur : il y en a ${k}.` },
          { ...this._signStep(neg, 'Étape 2 : le résultat'), e: `${why}.` },
          { t: 'Étape 3 : écris la fraction simplifiée.', answer: { t: 'frac', n: right.n, d: right.d, signed: true, simplest: true }, e: `Le résultat est ${right.t}.` }]
      };
    },
    // Égalité de deux fractions par les produits en croix (f11)
    cross() {
      const equal = Math.random() < 0.5; let A, B, C, D, k = 0;
      if (equal) {
        const [p, q, m, n] = this._draw(() => [this._pick([2, 3, 4, 5]), this._pick([3, 5, 7]), this._int(2, 5), this._int(2, 5)], ([p, q, m, n]) => p < q && this._gcd(p, q) === 1 && m !== n);
        [A, B, C, D] = [p * m, q * m, p * n, q * n];
      } else {
        const [a, b] = this._draw(() => [this._pick([2, 3, 4, 5, 7]), this._pick([3, 4, 5, 7, 8, 9])], ([a, b]) => a < b && this._gcd(a, b) === 1);
        k = this._int(2, 5); [A, B, C, D] = [a, b, a + k, b + k];
      }
      const x = A * D, y = B * C, F1 = `${A}/${B}`, F2 = `${C}/${D}`;
      const line = `Non, car ${A} × ${C} = ${A * C} et ${B} × ${D} = ${B * D}`;
      const right = equal ? `Oui, car ${A} × ${D} = ${x} et ${B} × ${C} = ${y}` : `Non, car ${A} × ${D} = ${x} et ${B} × ${C} = ${y}`;
      const wrongs = equal ? [`Oui, car ${A} × ${B} = ${A * B} et ${C} × ${D} = ${C * D}`, line, 'Non, car les deux fractions n’ont pas le même dénominateur']
        : [`Oui, car on a ajouté ${k} au numérateur et au dénominateur`, `Oui, car l’écart est le même : ${B} − ${A} = ${B - A} et ${D} − ${C} = ${D - C}`, line];
      const choices = this._mix([right, ...wrongs]);
      return {
        prompt: this._pick([`Les fractions ${F1} et ${F2} sont-elles égales ?`,
          `Une recette utilise ${A} verres de sucre pour ${B} verres de farine, et une autre ${C} verres de sucre pour ${D} verres de farine. Les proportions ${F1} et ${F2} sont-elles égales ?`,
          `Lors de deux matchs, Lina réussit ${A} tirs sur ${B} et Tom réussit ${C} tirs sur ${D}. Leurs proportions de réussite ${F1} et ${F2} sont-elles égales ?`]),
        choices, answerIndex: choices.indexOf(right),
        explain: `On compare les produits en croix : ${A} × ${D} = ${x} et ${B} × ${C} = ${y}. ${equal ? 'Ils sont égaux, donc les fractions sont égales.' : 'Ils sont différents, donc les fractions ne sont pas égales.'}`,
        subs: [{ t: `Étape 1 : combien vaut le premier produit en croix, ${A} × ${D} ?`, v: x, e: `${A} × ${D} = ${x}.` },
          { t: `Étape 2 : combien vaut le second produit en croix, ${B} × ${C} ?`, v: y, e: `${B} × ${C} = ${y}.` },
          { t: 'Étape 3 : les deux fractions sont-elles égales ?', choices: ['Oui', 'Non'], right: equal ? 0 : 1, e: equal ? `${x} = ${y} : elles sont égales.` : `${x} ≠ ${y} : elles ne sont pas égales.` }]
      };
    },
    // Produit de deux fractions, avec une simplification en diagonale par k (f12)
    mult() {
      const kind = this._pick(['calc', 'choco', 'forest']), plain = kind !== 'calc';
      const make = () => {
        const u = this._pick([1, 2, 3, 5, 7]), v = this._pick([1, 2, 3, 5, 7]), x = this._pick([2, 3, 5, 7]), y = this._pick([2, 3, 5, 7]), k = this._pick([2, 3, 4, 5, 7]), one = Math.random() < 0.5;
        const [n1, d1, n2, d2] = one ? [u * k, x, v, y * k] : [u, x * k, v * k, y];
        const s1 = !plain && Math.random() < 0.5, s2 = !plain && Math.random() < 0.5, s = s1 !== s2 ? -1 : 1;
        const right = this._r(s * u * v, x * y), wrongs = [this._r(s * u * v * k, x * y), this._r(s * u * v, x * y * k), s1 || s2 ? this._r(-s * u * v, x * y) : this._r(n1 * d2, d1 * n2)];
        return { u, v, x, y, k, n1, d1, n2, d2, s1, s2, s, right, wrongs };
      };
      const q = this._draw(make, q => this._gcd(q.u * q.v, q.x * q.y) === 1 && this._gcd(q.n1, q.d1) === 1 && this._gcd(q.n2, q.d2) === 1 && (!plain || (q.n1 < q.d1 && q.n2 < q.d2))
        && new Set([q.right, ...q.wrongs].map(c => c.v)).size === 4);
      const { k, n1, d1, n2, d2, s1, s2, s, right, wrongs } = q, A = `${n1}/${d1}`, B = `${n2}/${d2}`;
      const calc = `${s1 ? `(−${n1})` : n1}/${d1} × ${s2 ? `(−${n2})` : n2}/${d2}`;
      const answer = { t: 'frac', n: right.n, d: right.d, signed: true, simplest: !plain };
      return {
        prompt: kind === 'calc' ? `Calcule et simplifie : ${calc}.`
          : kind === 'choco' ? `Il reste ${B} d’une tablette de chocolat. Léa mange ${A} de ce reste. Quelle fraction de la tablette entière a-t-elle mangée ?`
            : `Dans un parc, la forêt couvre ${B} du terrain, et ${A} de cette forêt est composée de chênes. Quelle fraction du parc représentent les chênes ?`,
        ...this._choices(right, wrongs, [this._r(right.n + 1, right.d), this._r(right.n + 2, right.d)], true),
        explain: `Le produit est ${s < 0 ? 'négatif' : 'positif'}. On simplifie par ${k} au numérateur et au dénominateur avant de multiplier, puis on multiplie les numérateurs entre eux et les dénominateurs entre eux : on obtient ${right.t}.`,
        answer,
        subs: [{ ...this._signStep(s < 0, 'Étape 1 : le produit'), e: s < 0 ? 'Un seul facteur est négatif : le produit est négatif.' : s1 ? 'Deux facteurs négatifs : le produit est positif.' : 'Les deux facteurs sont positifs.' },
          { t: 'Étape 2 : avant de multiplier, quel est le plus grand nombre par lequel on peut simplifier en diagonale ?', v: k, e: `Le plus grand facteur commun en diagonale est ${k}.` },
          { t: 'Étape 3 : écris le produit simplifié.', answer: { ...answer, simplest: true }, e: `Le résultat est ${right.t}.` }]
      };
    },
    // Inverse d'une fraction ou d'un entier (f13)
    inverse() {
      const frac = Math.random() < 0.5, neg = Math.random() < 0.5, s = neg ? -1 : 1, m = neg ? '−' : '';
      let x, right, wrongs, prompt;
      if (frac) {
        const [a, b] = this._draw(() => [this._pick([2, 3, 4, 5, 7, 8, 9]), this._pick([2, 3, 4, 5, 7, 8, 9])], ([a, b]) => a !== b && this._gcd(a, b) === 1);
        x = `${m}${a}/${b}`; right = this._r(s * b, a); wrongs = [this._r(-s * a, b), this._r(-s * b, a), this._r(s, b)];
        prompt = `Quel est l’inverse de la fraction ${x} ?`;
      } else {
        const n = this._int(2, 9);
        x = `${m}${n}`; right = this._r(s, n); wrongs = [this._r(-s * n, 1), this._r(-s, n), { t: `${m}0,${n}`, v: s * n / 10 }];
        prompt = `Quel est l’inverse du nombre ${x} ?`;
      }
      if (Math.random() < 0.35) prompt = `Par quel nombre faut-il multiplier ${x} pour obtenir 1 ?`;
      const answer = { t: 'frac', n: right.n, d: right.d, signed: true };
      return {
        prompt, ...this._choices(right, wrongs, [], true),
        explain: `Deux nombres inverses ont le même signe et leur produit vaut 1. L’inverse de ${x} est donc ${right.t}.`,
        answer,
        subs: [{ ...this._signStep(neg, `Étape 1 : l’inverse de ${x}`), e: 'Un nombre et son inverse ont toujours le même signe.' },
          { t: `Étape 2 : quelle fraction multipliée par ${x} donne 1 ?`, answer, e: `L’inverse de ${x} est ${right.t}.` }]
      };
    },
    // Quotient de deux fractions (f14) : jamais de résultat entier
    div() {
      const kind = this._pick(['calc', 'rect', 'tap']), plain = kind !== 'calc';
      const [a, b, c, d] = this._draw(() => [this._int(2, 10), this._int(2, 10), this._int(2, 10), this._int(2, 10)],
        ([a, b, c, d]) => this._gcd(a, b) === 1 && this._gcd(c, d) === 1 && a !== b && c !== d && a * d !== b * c && a * c !== b * d && (a * d) % (b * c) !== 0
          && (kind !== 'tap' || (a < b && c < d && a * d < b * c)));   // robinet : jamais plus d’une cuve
      const s1 = !plain && Math.random() < 0.5, s2 = !plain && Math.random() < 0.5, s = s1 !== s2 ? -1 : 1;
      const right = this._r(s * a * d, b * c), A = `${a}/${b}`, C = `${c}/${d}`;
      const x = `${s1 ? `(−${a})` : a}/${b}`, y = `${s2 ? `(−${c})` : c}/${d}`, inv = this._r(s2 ? -d : d, c), y1 = `${s2 ? `(−${d})` : d}/${c}`;
      const answer = { t: 'frac', n: right.n, d: right.d, signed: true, simplest: !plain };
      return {
        prompt: kind === 'calc' ? `Calcule et simplifie : ${x} ÷ ${y}.`
          : kind === 'rect' ? `Un rectangle a une aire de ${A} m². Un de ses côtés mesure ${C} m. Combien mesure l’autre côté, en mètres ?`
            : `Un robinet remplit ${A} d’une cuve en ${C} d’heure. Quelle fraction de la cuve remplit-il en 1 heure ?`,
        ...this._choices(right, [this._r(s * a * c, b * d), this._r(s * b * c, a * d), s1 || s2 ? this._r(-s * a * d, b * c) : this._r(b * d, a * c)], [this._r(right.n + 1, right.d), this._r(right.n + 2, right.d)], true),
        explain: `Diviser par ${y} revient à multiplier par son inverse ${y1}. On calcule ensuite ${x} × ${y1} en simplifiant si possible : on obtient ${right.t}.`,
        answer,
        subs: [{ t: `Étape 1 : écris l’inverse de ${y}.`, answer: { t: 'frac', n: inv.n, d: inv.d, signed: true }, e: `L’inverse de ${y} est ${y1}.` },
          { t: `Étape 2 : calcule et simplifie ${x} × ${y1}.`, answer: { ...answer, simplest: true }, e: `Le résultat est ${right.t}.` }]
      };
    },
    // Enchaînement : a/b ± c/b × d/e (f15), la multiplication d'abord ; jamais de résultat entier
    chain() {
      const plus = Math.random() < 0.5, op = plus ? '+' : '−', o = plus ? 1 : -1;
      const [b, e, d, a, c] = this._draw(() => [this._pick([3, 4, 5, 6]), this._pick([2, 3, 4, 5]), this._pick([2, 3, 4, 5]), this._pick([2, 3, 5, 7]), this._pick([1, 2, 3, 5])],
        ([b, e, d, a, c]) => d !== e && this._gcd(a, b) === 1 && this._gcd(c, b) === 1 && this._gcd(d, e) === 1 && a * Math.abs(e - d) !== 2 * c * d && a * (e - 1) !== 2 * c * d
          && (plus || (a > c && a * e > c * d)) && (a * e + o * c * d) % (b * e) !== 0);
      const den = b * e, x = a * e, y = c * d, right = this._r(x + o * y, den);
      const A = `${a}/${b}`, C = `${c}/${b}`, D = `${d}/${e}`, answer = { t: 'frac', n: right.n, d: right.d, signed: true, simplest: true };
      return {
        prompt: this._pick([`Calcule et simplifie : ${A} ${op} ${C} × ${D}.`,
          plus ? `On ajoute ${A} au produit de ${C} par ${D}. Quel résultat simplifié obtient-on ?` : `De ${A}, on soustrait le produit de ${C} par ${D}. Quel résultat simplifié obtient-on ?`]),
        ...this._choices(right, [this._r((a + o * c) * d, den), this._r(x - o * y, den), this._r(a + o * y, den)], [this._r(right.n + 1, right.d), this._r(right.n + 2, right.d)], true),
        explain: `La multiplication est prioritaire : ${C} × ${D} = ${y}/${den}. On met ensuite ${A} sur ${den} : ${x}/${den} ${op} ${y}/${den}, soit ${right.t}.`,
        answer,
        subs: [{ t: `Étape 1 : la multiplication d’abord. Écris ${C} × ${D}.`, answer: { t: 'frac', n: y, d: den, signed: true }, e: `${C} × ${D} = ${y}/${den}.` },
          { t: `Étape 2 : ${A} = ⟦?|${den}⟧. Quel est le numérateur ?`, v: x, e: `${a} × ${e} = ${x}, donc ${A} = ${x}/${den}.` },
          { t: `Étape 3 : calcule et simplifie ${x}/${den} ${op} ${y}/${den}.`, answer, e: `Le résultat est ${right.t}.` }]
      };
    },
    // Rendre irréductible (f16) : les autres choix sont égaux à la fraction mais encore simplifiables (ou elle est inversée)
    irred() {
      const [u, v] = this._pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [5, 8], [7, 9]]), [p1, p2] = this._pick([[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7]]);
      const k = p1 * p2, N = u * k, D = v * k, right = `${u}/${v}`, choices = this._mix([right, `${u * p2}/${v * p2}`, `${u * p1}/${v * p1}`, `${v}/${u}`]);
      // une étape par nombre (numérateur puis dénominateur) ; pièges : facteur non premier, facteur oublié, décomposition de l’autre nombre
      const fact = (x, w, other, what) => { const good = this._primes(x), c = this._mix([good, `${k} × ${w}`, this._primes(x / p2), this._primes(other)]);
        return { t: `Étape ${what} : quelle est la décomposition de ${x} en facteurs premiers ?`, as: 'primes', choices: c, right: c.indexOf(good), e: `${x} = ${good}.` }; };
      const answer = { t: 'frac', n: u, d: v, simplest: true };
      return {
        prompt: this._pick([`Rends irréductible la fraction ${N}/${D}.`,
          `Un écran a une hauteur de ${N} cm et une largeur de ${D} cm. Écris le rapport ${N}/${D} sous forme de fraction irréductible.`,
          `Dans un collège, ${N} élèves sur ${D} pratiquent un sport en club. Écris la fraction ${N}/${D} sous forme irréductible.`]),
        choices, answerIndex: choices.indexOf(right), answer,
        explain: `${N} et ${D} sont tous les deux divisibles par ${p1} et par ${p2}, donc par ${k}. En divisant le numérateur et le dénominateur par ${k}, on obtient ${right}, qui est irréductible.`,
        subs: [fact(N, u, D, 1), fact(D, v, N, 2),
          { t: 'Étape 3 : quel est le produit des facteurs premiers communs ?', v: k, e: `Les facteurs communs donnent ${p1} × ${p2} = ${k}.` },
          { t: 'Étape 4 : écris la fraction irréductible.', answer, e: `${N}/${D} = ${right}.` }]
      };
    },
    // Problème de Brevet (f17) : une fraction, puis une fraction du reste ; on retrouve le total
    brevet() {
      const q = this._restDraw(this._REST, [4, 5, 6, 8, 10, 12], 300), { a, b, c, d, R, M, K, V, T } = q;
      const ctx = this._pick([
        { unit: 'bouquets', p: `Un fleuriste vend ${a}/${b} de ses bouquets le matin, puis ${c}/${d} du reste l’après-midi. Le soir, il lui reste ${V} bouquets. Combien de bouquets avait-il au début de la vente ?` },
        { unit: 'livres', p: `Une bibliothécaire reçoit des livres. Elle en range ${a}/${b} le lundi, puis ${c}/${d} du reste le mardi. Il lui reste ${V} livres à ranger. Combien de livres a-t-elle reçus ?` },
        { unit: '€', p: `Pour un voyage scolaire, ${a}/${b} du prix est financé par la mairie, puis ${c}/${d} du reste par une vente de gâteaux. Il reste ${V} € à la charge des familles. Quel est le coût total ?` }]);
      return {
        val: T, unit: ctx.unit, prompt: ctx.p, ...this._restChoices(q, ctx.unit),
        explain: `Après la 1re étape, il reste ${b - a}/${b}. À la fin, il reste ${d - c}/${d} de ce reste, soit ${R}/${M} du total, qui valent ${V}. Une part vaut ${V} ÷ ${R} = ${K}, donc le total vaut ${M} × ${K} = ${T}.`,
        subs: [{ t: 'Étape 1 : quelle fraction du total reste-t-il après la première étape ?', answer: { t: 'frac', n: b - a, d: b }, e: `1 − ${a}/${b} = ${b - a}/${b}.` },
          { t: 'Étape 2 : quelle fraction du total reste-t-il à la fin ?', answer: { t: 'frac', n: R, d: M }, e: `${d - c}/${d} × ${b - a}/${b} = ${R}/${M}.` },
          { t: 'Étape 3 : quelle était la quantité totale de départ ?', v: T, e: `${V} ÷ ${R} = ${K}, puis ${M} × ${K} = ${T}.` }]
      };
    },

    // Vendre une part, puis une fraction du reste : fraction et superficie restantes (f18)
    land(o) {
      const [a, b, c, d, k] = o.exam ? [1, 4, 1, 3, 10] : this._draw(() => { const [a, b, c, d] = this._pick([[1, 4, 2, 3], [1, 3, 1, 4], [2, 5, 1, 3], [1, 5, 3, 4], [1, 3, 2, 5], [1, 4, 2, 5], [3, 5, 1, 4], [2, 7, 2, 5]]); return [a, b, c, d, this._int(1, 12) * d]; }, ([, b, , , k]) => b * k >= 30 && b * k <= 240);
      const T = b * k, r1 = (b - a) * k, V = r1 * (d - c) / d, left = this._r((b - a) * (d - c), b * d), u = o.exam ? 'ha' : 'm²', N = x => this._n(x, u);
      return {
        val: V, unit: u,
        prompt: o.exam ? 'Un propriétaire terrien a vendu le quart de sa propriété en 2006, puis le tiers du reste en 2007. Elle était au départ de 40 hectares.<br><em>(Brevet, Nouvelle-Calédonie, déc. 2008)</em>'
          : this._pick([`Type brevet. Une commune possède un terrain de ${T} m². Elle en vend ${a}/${b}, puis ${c}/${d} du reste. Quelle est la superficie restante ?`,
            `Type brevet. Dans un jardin de ${T} m², on plante des fleurs sur ${a}/${b} de la surface, puis des légumes sur ${c}/${d} du reste. Quelle superficie est encore libre ?`]),
        ...this._choices(N(V), [N(r1 * c / d), N(r1), N(T - r1)], [N(V + k), N(T - V), N(V + b), N(V + 1), N(V + 2)]),
        explain: `Après la 1re étape, il reste ${b - a}/${b}. Il reste ensuite ${d - c}/${d} de ce reste : ${d - c}/${d} × ${b - a}/${b} = ${left.t} du total. On calcule ${left.t} de ${T}, soit ${V} ${u}.`,
        subs: [{ t: 'Étape 1 : quelle fraction de la propriété reste-t-il après 2006 ?', answer: { t: 'frac', n: b - a, d: b }, e: `1 − ${a}/${b} = ${b - a}/${b}.` },
          { t: 'Étape 2 : quelle fraction de sa propriété lui reste-t-il à la fin ?', answer: { t: 'frac', n: left.n, d: left.d }, e: `${d - c}/${d} × ${b - a}/${b} = ${left.t}.` },
          { t: 'Étape 3 : quelle est la superficie actuelle, en hectares ?', v: V, e: `On calcule ${left.t} de ${T} : ${V} ha.` }]
      };
    },
    // Une moitié (ou un tiers) de la superficie restante, dont on connaît l'aire : retrouver le tout (f18). Sujet : en millions de km²
    ocean(o) {
      const [a, b, d, K] = o.exam ? [5, 17, 2, 30] : this._draw(() => [this._int(1, 7), this._pick([5, 7, 8, 9, 10, 11]), this._pick([2, 3]), this._pick([2, 3, 4, 5, 6, 10])], ([a, b, d]) => this._gcd(a, b) === 1 && (b - a) % d === 0 && (b - a) / d > 1);
      const R = (b - a) / d, V = R * K, T = b * K, part = d === 2 ? 'la moitié' : 'le tiers', u = o.exam ? 'millions de km²' : 'km²', N = x => this._n(x, u);
      return {
        val: T, unit: u,
        prompt: o.exam ? 'Les continents occupent 5/17 de la superficie totale de la Terre. L’océan Pacifique recouvre la moitié de la superficie restante. Sa superficie est de 180 000 000 km².<br><em>(Brevet, Polynésie, juin 2016)</em>'
          : this._pick([`Type brevet. Sur une île, la forêt occupe ${a}/${b} de la superficie totale. Les cultures occupent ${part} de la superficie restante, soit ${V} km². Quelle est la superficie de l’île ?`,
            `Type brevet. Dans un parc naturel, les prairies occupent ${a}/${b} de la superficie totale. Un lac recouvre ${part} de la superficie restante, soit ${V} km². Quelle est la superficie du parc ?`]),
        ...this._choices(N(T), [N(V * d), N(K), N(T - V)], [N(T + K), N(T + V), N(T - K), N(T + 1)]),
        explain: `Il reste ${b - a}/${b}. On en prend ${part} : 1/${d} × ${b - a}/${b} = ${R}/${b}. ${R} parts valent ${V}, donc 1 part vaut ${V} ÷ ${R} = ${K}, et le tout vaut ${b} × ${K} = ${T} ${u}.`,
        subs: [{ t: 'Étape 1 : quelle fraction de la Terre n’est pas occupée par les continents ?', answer: { t: 'frac', n: b - a, d: b }, e: `1 − ${a}/${b} = ${b - a}/${b}.` },
          { t: 'Étape 2 : quelle fraction de la Terre l’océan Pacifique occupe-t-il ?', answer: { t: 'frac', n: R, d: b }, e: `1/${d} × ${b - a}/${b} = ${R}/${b}.` },
          { t: 'Étape 3 : quelle est la superficie de la Terre, en millions de km² ?', v: T, e: `${R} parts valent ${V} millions de km² : ${V} ÷ ${R} = ${K}, puis ${b} × ${K} = ${T}.` }]
      };
    },
    // Une part payée, puis n paiements égaux (f18)
    pay(o) {
      const [a, b, n] = o.exam ? [1, 5, 3] : this._draw(() => [this._int(1, 4), this._pick([3, 4, 5, 6, 7, 8]), this._int(2, 5)], ([a, b, n]) => a < b && this._gcd(a, b) === 1 && b - a !== 1 && b - a !== n && b - a !== a * n);
      const right = this._r(b - a, b * n), F = this._f.bind(this), answer = { t: 'frac', n: right.n, d: right.d }, what = ['', '', 'deux', 'trois', 'quatre', 'cinq'][n];
      const wrongs = o.exam ? [F(12, 5), F(1, 15), F(3, 5)] : [this._r(a, b * n), this._r(b - a, b), this._r((b - a) * n, b)];
      return {
        prompt: o.exam ? 'Léa achète un vélo électrique. Pour le réserver, elle paye 1/5 du prix au magasin. Le magasin lui propose de payer le reste en trois paiements d’un même montant. Quelle fraction du prix du vélo représente l’un de ces trois paiements ?<br><em>(Brevet, Centres étrangers, juin 2024)</em>'
          : this._pick([`Type brevet. Pour acheter un canapé, on paye ${a}/${b} du prix à la commande, puis le reste en ${what} paiements égaux. Quelle fraction du prix représente un de ces paiements ?`,
            `Type brevet. Une classe règle ${a}/${b} du prix d’un voyage à la réservation, puis le reste en ${what} versements égaux. Quelle fraction du prix représente un de ces versements ?`]),
        ...this._choices(right, wrongs, [this._r(right.n + 1, right.d), this._r(right.n + 2, right.d)]),
        explain: `Il reste à payer 1 − ${a}/${b} = ${b - a}/${b} du prix. On partage ce reste en ${n} parts égales, donc un paiement vaut ${b - a}/${b} × 1/${n} = ${right.t}.`,
        ...(o.exam ? {} : { answer }),
        subs: [{ t: 'Étape 1 : quelle fraction du prix reste-t-il à payer ?', answer: { t: 'frac', n: b - a, d: b }, e: `1 − ${a}/${b} = ${b - a}/${b}.` },
          { t: 'Étape 2 : quelle fraction du prix représente un paiement ?', answer, e: `${b - a}/${b} × 1/${n} = ${right.t}.` }]
      };
    },

    // ---- Évaluation : 10 modèles (4 choix, sans étapes) ----
    ev1() {   // quotient
      const [a, b] = this._draw(() => [this._pick([2, 3, 4, 5, 7, 8]), this._pick([3, 6, 7, 9, 11])], ([a, b]) => a !== b && this._gcd(a, b) === 1), F = this._f.bind(this);
      return { prompt: `Complète l’égalité par la fraction exacte : ${b} × … = ${a}.`, ...this._choices(F(a, b), [F(b, a), F(a, a + b), this._n(Math.abs(b - a))], [F(a + 1, b), F(a, b + 1)]),
        explain: `Le quotient exact de ${a} par ${b} est ${a}/${b}, car ${b} × ${a}/${b} = ${a}.` };
    },
    ev2() {   // entier + fraction
      const [b, q, r] = this._draw(() => { const b = this._int(3, 7); return [b, this._int(2, 5), this._int(1, b - 1)]; }, ([b, q, r]) => r !== q), a = b * q + r, M = this._m.bind(this);
      return { prompt: `Écris ${a}/${b} sous forme d’un entier plus une fraction inférieure à 1.`, ...this._choices(M(q, r, b), [M(r, q, b), M(q, a, b), M(q + 1, r, b)], [M(q + 2, r, b), M(q, r, b + 1)]),
        explain: `Comme ${a} = ${b} × ${q} + ${r}, on a ${a}/${b} = ${q} + ${r}/${b}.` };
    },
    ev3() {   // fraction d’un nombre
      const [a, b, k] = this._draw(() => [this._int(2, 5), this._int(4, 8), this._pick([4, 5, 6, 8, 9, 10])], ([a, b]) => a < b && this._gcd(a, b) === 1), n = b * k, N = x => this._n(x, '€');
      return { prompt: `Calcule ${a}/${b} de ${n} €.`, ...this._choices(N(a * k), [N(k), N((a + 1) * k), N(k + a)], [N(a * k + 1), N(a * k + a)]),
        explain: `On calcule ${n} ÷ ${b} = ${k}, puis ${a} × ${k} = ${a * k} €.` };
    },
    ev4() {   // addition, dénominateurs quelconques
      const make = () => { const [b, d] = this._pick([[3, 4], [3, 5], [4, 5], [5, 6], [4, 6], [6, 8], [8, 12]]), M = this._lcm(b, d); return { a: this._int(1, b - 1), b, c: this._int(1, d - 1), d, M, x: M / b, y: M / d }; };
      const { a, b, c, d, M, x, y } = this._draw(make, q => { const n = q.a * q.x + q.c * q.y; return this._gcd(q.a, q.b) === 1 && this._gcd(q.c, q.d) === 1 && this._gcd(n, q.M) === 1 && (q.a + q.c) * q.M !== (q.a * q.x + q.c) * (q.b + q.d); });
      const F = this._f.bind(this), s = a * x + c * y;
      return { prompt: `Calcule : ${a}/${b} + ${c}/${d}.`, ...this._choices(F(s, M), [F(a + c, b + d), F(a + c, M), F(a * x + c, M)], [F(s + 1, M), F(s - 1, M)]),
        explain: `Sur le dénominateur commun ${M}, on obtient ${a * x}/${M} + ${c * y}/${M} = ${s}/${M}.` };
    },
    ev5() {   // comparer
      const make = () => { const [b, d] = this._pick([[4, 6], [5, 6], [6, 8], [8, 12], [9, 12]]), M = this._lcm(b, d); return { a: this._int(1, b - 1), b, c: this._int(1, d - 1), d, M, x: M / b, y: M / d }; };
      const { a, b, c, d, M, x, y } = this._draw(make, q => this._gcd(q.a, q.b) === 1 && this._gcd(q.c, q.d) === 1 && q.a * q.x !== q.c * q.y);
      const A = `${a}/${b}`, C = `${c}/${d}`, more = a * x > c * y, right = `${A} ${more ? '>' : '<'} ${C}`;
      const choices = this._mix([right, `${A} ${more ? '<' : '>'} ${C}`, `${A} = ${C}`, 'Les deux fractions dépassent 1']);
      return { prompt: `Quelle comparaison est vraie entre ${A} et ${C} ?`, choices, answerIndex: choices.indexOf(right),
        explain: `Sur ${M}, on a ${A} = ${a * x}/${M} et ${C} = ${c * y}/${M}, ce qui permet de comparer les numérateurs.` };
    },
    ev6() {   // signe
      const [a, b] = this._draw(() => [this._pick([2, 3, 5, 7]), this._pick([3, 4, 5, 7, 8])], ([a, b]) => a !== b && this._gcd(a, b) === 1);
      const [expr, s, k] = this._pick([[`(−${a})/(−${b})`, 1, 2], [`${a}/(−${b})`, -1, 1], [`−((−${a})/(−${b}))`, -1, 3], [`−(${a}/(−${b}))`, 1, 2]]), right = this._r(s * a, b);
      return { prompt: `Quelle écriture simplifiée est égale à ${expr} ?`, ...this._choices(right, [this._r(-s * a, b), this._r(b, a), this._r(-b, a)], [], true),
        explain: `Il y a ${this._s(k, 'signe')} moins (nombre ${k % 2 ? 'impair' : 'pair'}) : le quotient est ${s < 0 ? 'négatif' : 'positif'}. On obtient ${right.t}.` };
    },
    ev7() {   // multiplier en simplifiant
      const make = () => { const u = this._pick([1, 2, 3, 5]), v = this._pick([1, 2, 3, 5]), x = this._pick([2, 3, 5, 7]), y = this._pick([2, 3, 5, 7]), k = this._pick([2, 3, 5, 7]), s1 = Math.random() < 0.5, s2 = Math.random() < 0.5; return { u, v, x, y, k, s1, s2 }; };
      const { u, v, x, y, k, s1, s2 } = this._draw(make, q => this._gcd(q.u * q.v, q.x * q.y) === 1 && this._gcd(q.u * q.k, q.x) === 1 && this._gcd(q.v, q.y * q.k) === 1 && (q.s1 || q.s2));
      const s = s1 !== s2 ? -1 : 1, right = this._r(s * u * v, x * y);
      return { prompt: `Calcule et simplifie : ${s1 ? `(−${u * k})` : u * k}/${x} × ${s2 ? `(−${v})` : v}/${y * k}.`,
        ...this._choices(right, [this._r(-s * u * v, x * y), this._r(s * u * v * k, x * y), this._r(s * u * v, x * y * k)], [], true),
        explain: `On règle le signe, on simplifie par ${k} avant de calculer, puis on multiplie numérateurs entre eux et dénominateurs entre eux : ${right.t}.` };
    },
    ev8() {   // diviser par un nombre négatif
      const [a, b, c, d] = this._draw(() => [this._int(2, 9), this._int(2, 9), this._int(2, 9), this._int(2, 9)], ([a, b, c, d]) => this._gcd(a, b) === 1 && this._gcd(c, d) === 1 && a !== b && c !== d && a * d !== b * c && a * c !== b * d);
      const right = this._r(-a * d, b * c);
      return { prompt: `Calcule et simplifie : ${a}/${b} ÷ (−${c}/${d}).`, ...this._choices(right, [this._r(a * d, b * c), this._r(-a * c, b * d), this._r(-b * c, a * d)], [], true),
        explain: `Diviser par −${c}/${d} revient à multiplier par son inverse −${d}/${c} : on obtient ${right.t}.` };
    },
    ev9() {   // enchaînement, résultat irréductible
      const [b, e, d, a, c] = this._draw(() => [this._pick([3, 4, 5]), this._pick([2, 3, 5]), this._pick([2, 3, 4]), this._pick([3, 5, 7]), this._pick([1, 2, 3])],
        ([b, e, d, a, c]) => d !== e && this._gcd(a, b) === 1 && this._gcd(c, b) === 1 && this._gcd(d, e) === 1 && a > c && a * e > c * d && a * Math.abs(e - d) !== 2 * c * d && a * (e - 1) !== 2 * c * d);
      const den = b * e, right = this._r(a * e - c * d, den);
      return { prompt: `Calcule et écris sous forme irréductible : ${a}/${b} − ${c}/${b} × ${d}/${e}.`, ...this._choices(right, [this._r((a - c) * d, den), this._r(a * e + c * d, den), this._r(a - c * d, den)], [], true),
        explain: `La multiplication est prioritaire : on calcule d’abord ${c}/${b} × ${d}/${e} = ${c * d}/${den}, puis on met au même dénominateur et on simplifie : ${right.t}.` };
    },
    ev10() {   // fraction du reste
      const q = this._restDraw(this._REST.slice(0, 5), [4, 5, 6, 8, 10], 240), { a, b, c, d, R, M, K, V, T } = q;
      return { prompt: `Un commerçant vend ${a}/${b} de son stock le matin, puis ${c}/${d} du reste l’après-midi. Il lui reste ${V} articles le soir. Combien d’articles avait-il au départ ?`,
        ...this._restChoices(q, 'articles'),
        explain: `Il reste ${R}/${M} du stock, soit ${V} articles. Une part vaut ${V} ÷ ${R} = ${K}, donc le stock initial vaut ${M} × ${K} = ${T} articles.` };
    }
  },

  question(kind, o) {   // o : options du modèle (f18)
    const q = this._build[kind].call(this, o || {});
    return { ref: { frac: kind }, key: `F:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`, difficulty: 'medium', cat: 'fraction', isReview: false, ...q };
  }
};

// Les modèles rejoignent aussi les séries mélangées et la compétence « Fractions » (ajoutés À LA FIN : les numéros des autres modèles ne bougent pas)
for (const [diff, kind] of [['easy', 'quotient'], ['easy', 'compare'], ['easy', 'read'], ['medium', 'place'], ['medium', 'segment'], ['medium', 'equal'], ['medium', 'simplify'], ['medium', 'mixed'], ['medium', 'of'], ['hard', 'addsub']])
  ExerciseGenerators.KINDS[diff].push({ grade: 1, cat: 'fraction', make() { return FracKit.question(kind); } });
for (const [diff, kind] of [['medium', 'half'], ['hard', 'addany'], ['hard', 'prop'], ['hard', 'rest'], ['hard', 'total']])   // 5e
  ExerciseGenerators.KINDS[diff].push({ grade: 2, cat: 'fraction', make() { return FracKit.question(kind); } });
for (const [diff, kind] of [['medium', 'sign'], ['medium', 'cross'], ['medium', 'inverse'], ['hard', 'mult'], ['hard', 'div'], ['hard', 'chain']])   // 4e
  ExerciseGenerators.KINDS[diff].push({ grade: 3, cat: 'fraction', make() { return FracKit.question(kind); } });
for (const [diff, kind] of [['medium', 'irred'], ['hard', 'brevet']])   // 3e
  ExerciseGenerators.KINDS[diff].push({ grade: 4, cat: 'fraction', make() { return FracKit.question(kind); } });
