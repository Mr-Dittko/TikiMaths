/* ===== 2 · DATA JEUX « FRACTIONS » : viseur gradué, découpeur de barres, sabre à facteurs, miroir signe et inverse.
   Tirages et règles seulement : aucun DOM (testable sous Node). Réglages dans 1-config.js (FRAC_GAMES). ===== */
const FracGames = {
  // ---- Viseur gradué : placer a/b sur une demi-droite de 0 à `SIGHT_MAX`, après avoir choisi en combien couper l'unité ----
  CUTS: [2, 3, 4, 5, 6, 8],
  sight(prev) {
    const K = FracKit, max = CONFIG.FRAC_GAMES.SIGHT_MAX;
    return K._draw(() => { const d = K._pick(this.CUTS); return { n: K._int(1, max * d - 1), d }; }, t => K._gcd(t.n, t.d) === 1 && !(prev && prev.n === t.n && prev.d === t.d));
  },
  // Toute graduation qui permet de tomber pile est acceptée (7/4 en huitièmes aussi). `why` : 'cut' (impossible) ou 'place' (mauvais trait)
  sightCheck(t, cut, pos) {
    if (cut % t.d) return { ok: false, why: 'cut' };
    return pos * t.d === t.n * cut ? { ok: true } : { ok: false, why: 'place' };
  },

  // ---- Découpeur de barres : a/b ± c/d, recouper chaque barre jusqu'au plus petit dénominateur commun ----
  MULTIPLE: [[2, 4], [3, 6], [4, 8], [2, 6]],                    // un dénominateur multiple de l'autre (6e)
  ANY: [[2, 3], [3, 4], [4, 6], [6, 8], [2, 5], [4, 5], [8, 12]],   // quelconques (5e) ; chaque barre se recoupe au plus en 6
  cutter(round = 0, prev) {
    const K = FracKit;
    return K._draw(() => {
      const [b, d] = K._pick(round < 2 ? this.MULTIPLE : this.ANY), a = K._int(1, b - 1), c = K._int(1, d - 1), op = Math.random() < 0.5 ? '+' : '−', M = K._lcm(b, d), x = a * M / b, y = c * M / d;
      return { a, b, c, d, op, M, x, y, n: op === '+' ? x + y : x - y };
    }, t => K._gcd(t.a, t.b) === 1 && K._gcd(t.c, t.d) === 1 && t.n > 0 && t.n <= t.M && !(prev && prev.a === t.a && prev.b === t.b && prev.c === t.c && prev.d === t.d));
  },
  // k1, k2 : par combien on recoupe chaque part
  cutState(t, k1, k2) {
    const cells1 = t.b * k1, cells2 = t.d * k2, same = cells1 === cells2;
    return { cells1, cells2, same, least: same && cells1 === t.M };
  },

  // ---- Sabre à facteurs : éliminer deux à deux les facteurs premiers communs ----
  FRACS: [[84, 126], [66, 30], [60, 105], [42, 70], [45, 60], [72, 108], [18, 24], [140, 350], [36, 90], [75, 100]],
  PRODUCTS: [[8, 9, 3, 4], [14, 15, 5, 7], [9, 10, 5, 6], [4, 15, 5, 8], [6, 35, 7, 9], [10, 21, 7, 15], [12, 25, 5, 18]],
  primes(n) { const out = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; },
  // round pair : une fraction ; impair : un produit de deux fractions. `top` et `bottom` = les nombres de chaque étage
  blade(round = 0, prev) {
    const K = FracKit, list = round % 2 ? this.PRODUCTS : this.FRACS;
    return K._draw(() => { const x = K._pick(list); return x.length === 2 ? { kind: 'frac', top: [x[0]], bottom: [x[1]] } : { kind: 'product', top: [x[0], x[2]], bottom: [x[1], x[3]] }; },
      t => !prev || prev.top.join() + prev.bottom.join() !== t.top.join() + t.bottom.join());
  },
  _prod(a) { return a.reduce((p, x) => p * x, 1); },
  // Reste-t-il un facteur commun entre le haut et le bas ?
  common(top, bottom) { return FracKit._gcd(this._prod(top), this._prod(bottom)) > 1; },

  // ---- Miroir signe et inverse : quelle transformation mène de la carte de départ à la carte à obtenir ? ----
  MOVES: [['opp', 'Opposé (±)'], ['inv', 'Inverse (↕)'], ['both', 'Les deux']],
  write(n, d) { const s = n < 0 ? '−' : ''; return d === 1 ? `${s}${Math.abs(n)}` : `${s}${Math.abs(n)}/${d}`; },
  apply(move, n, d) {   // [numérateur signé, dénominateur positif]
    if (move === 'opp') return [-n, d];
    const inv = [Math.sign(n) * d, Math.abs(n)];
    return move === 'inv' ? inv : [-inv[0], inv[1]];
  },
  mirror(prev) {
    const K = FracKit;
    return K._draw(() => {
      const div = Math.random() < 0.2, sign = Math.random() < 0.5 ? -1 : 1;
      const [a, b] = Math.random() < 0.25 && !div ? [K._int(2, 9), 1] : K._draw(() => [K._int(2, 9), K._int(2, 9)], ([a, b]) => a !== b && K._gcd(a, b) === 1);
      const answer = div ? 'inv' : K._pick(this.MOVES)[0], n = sign * a, [tn, td] = this.apply(answer, n, b), w = (x, y) => (x < 0 ? `(${this.write(x, y)})` : this.write(x, y));
      // ÷ par une fraction = × par son inverse : la carte à obtenir garde le signe
      return { n, d: b, answer, from: div ? `÷ ${w(n, b)}` : this.write(n, b), to: div ? `× ${w(tn, td)}` : this.write(tn, td) };
    }, t => !prev || prev.from !== t.from);
  }
};
