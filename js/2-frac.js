/* ===== 2 · DATA/GÉNÉRATEUR « FRACTIONS » (leçons f1 à f9). Aucun DOM. =====
   Kinds : quotient (f1) · read, place et segment (f1b, avec un dessin `figure`) · equal et simplify (f2) · mixed (f3) · of (f4) · compare (f5) · addsub (f6) · addany (f7) · half et prop (f8) · rest et total (f9).
   Chaque question a 4 choix de valeurs différentes. Si la réponse est une fraction, `answer` la décrit ({ t: 'frac', n, d, simplest } ou
   { t: 'mixed', w, n, d }) : l'élève l'écrit lui-même dans les pages « À toi » et les séries du chapitre.
   Les sous-questions (`subs`) des pages « À toi » attendent un nombre (`v`) ou une fraction (`answer`). */
const FracKit = {
  _int(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); },
  _pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  _mix(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  _draw(make, ok) { let v = make(); for (let t = 0; t < 2000 && !ok(v); t++) v = make(); return v; },
  // Choix : { t: texte, v: valeur }. La bonne réponse, puis les pièges, puis des secours ; deux choix n'ont jamais la même valeur
  _choices(right, wrongs, fill) {
    const out = [right];
    for (const c of [...wrongs, ...fill]) if (out.length < 4 && c.v > 0 && !out.some(o => o.t === c.t || Math.abs(o.v - c.v) < 1e-9)) out.push(c);
    this._mix(out);
    return { choices: out.map(c => c.t), answerIndex: out.indexOf(right) };
  },
  _f(n, d) { return { t: `${n}/${d}`, v: n / d }; },               // fraction
  _n(x, unit) { return { t: unit ? `${x} ${unit}` : `${x}`, v: x }; },  // nombre entier
  _m(q, r, b) { return { t: `${q} + ${r}/${b}`, v: q + r / b }; },   // entier + fraction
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
        { u: 'cm', p: `Au guide-âne, on partage [AB], long de ${l} cm, en ${n} parts égales. Quelle fraction de cm indique la ${k}e graduation depuis A ?` },
        { u: 'm', p: `Une planche de ${l} m est graduée en ${n} parts égales. Quelle fraction de mètre indique la ${k}e marque depuis A ?` },
        { u: 'dm', p: `Une pâte de ${l} dm est découpée en ${n} parts égales. Quelle fraction de dm correspond à la ${k}e marque depuis A ?` }]);
      const F = this._f.bind(this), v = k * l;
      return {
        prompt: c.p,
        figure: { m: 'frac', seg: { parts: n, total: `${l} ${c.u}`, arrow: k } },
        ...this._choices(F(v, n), [F(k, n), F(l, n), F(k + l, n)], [F(v + 1, n), F(v - 1, n)]),
        explain: `Une part mesure ${l}/${n} ${c.u}, car on partage ${l} ${c.u} en ${n} parts égales. À la ${k}e graduation, on a ${k} parts : ${k} × ${l}/${n} = ${v}/${n}.`,
        answer: { t: 'frac', n: v, d: n },
        subs: [{ t: `Écris la longueur d’une part, en ${c.u}.`, answer: { t: 'frac', n: l, d: n }, e: `On partage ${l} ${c.u} en ${n} parts : une part mesure ${l}/${n} ${c.u}.` },
          { t: `Écris la longueur à la ${k}e graduation, en ${c.u}.`, answer: { t: 'frac', n: v, d: n }, e: `${k} parts : ${k} × ${l}/${n} = ${v}/${n}.` }]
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
        const d = this._pick([5, 6, 7, 8, 9, 11, 12]), [a, b] = this._draw(() => [this._int(1, 15), this._int(1, 15)], ([a, b]) => a !== b);
        x = [a, d]; y = [b, d]; why = `Même dénominateur ${d} : la plus grande fraction est celle qui a le plus grand numérateur.`;
      } else if (kind === 'num') {
        const n = this._pick([2, 3, 4, 5, 7, 8]), D = [3, 4, 5, 6, 7, 8, 9, 10, 12], [d, e] = this._draw(() => [this._pick(D), this._pick(D)], ([d, e]) => d !== e);
        x = [n, d]; y = [n, e]; why = `Même numérateur ${n} : la plus grande fraction est celle qui a le plus petit dénominateur.`;
      } else {   // l’une inférieure à 1 (avec le plus grand numérateur : piège), l’autre supérieure à 1
        const [a, b, c, d] = this._draw(() => [this._int(3, 12), this._int(3, 12), this._int(3, 12), this._int(3, 12)], ([a, b, c, d]) => a < b && c > d && a > c && b !== d);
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
        ([a, b, k, c]) => { const d = b * k, n = plus ? a * k + c : a * k - c; return d <= 30 && n > 0 && (plus || a !== c) && this._gcd(n, d) === 1; });
      const d = b * k, m = a * k, n = plus ? m + c : m - c, F = this._f.bind(this), x = plus ? a + c : Math.abs(a - c);
      const prompts = [`Calcule : ${a}/${b} ${op} ${c}/${d}.`,
        plus ? `On verse ${a}/${b} L d’eau puis ${c}/${d} L de sirop dans une carafe. Quelle fraction de litre obtient-on ?`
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
    }
  },

  question(kind) {
    const q = this._build[kind].call(this);
    return { key: `F:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`, difficulty: 'medium', cat: 'fraction', isReview: false, ...q };
  }
};

// Les modèles rejoignent aussi les séries mélangées et la compétence « Fractions » (ajoutés À LA FIN : les numéros des autres modèles ne bougent pas)
for (const [diff, kind] of [['easy', 'quotient'], ['easy', 'compare'], ['easy', 'read'], ['medium', 'place'], ['medium', 'segment'], ['medium', 'equal'], ['medium', 'simplify'], ['medium', 'mixed'], ['medium', 'of'], ['hard', 'addsub']])
  ExerciseGenerators.KINDS[diff].push({ grade: 1, cat: 'fraction', make() { return FracKit.question(kind); } });
for (const [diff, kind] of [['medium', 'half'], ['hard', 'addany'], ['hard', 'prop'], ['hard', 'rest'], ['hard', 'total']])   // 5e
  ExerciseGenerators.KINDS[diff].push({ grade: 2, cat: 'fraction', make() { return FracKit.question(kind); } });
