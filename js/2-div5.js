/* ===== 2 · DATA QUESTIONS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 3e, dv18 à dv22 (grands nombres et puissances, retrouvailles, engrenages, deux brevets). Aucun DOM. Complète DivKit. Notes : docs/contenu/multiples_diviseurs_lot5.md ===== */
Object.assign(DivKit, {
  // Facteurs premiers et exposants : 2 220 → [[2, 2], [3, 1], [5, 1], [37, 1]]
  _map(n) { const F = this._fac(n); return this._uniq(F).map(p => [p, this._times2(F, p)]); },
  _pow(l) { return l.filter(([, e]) => e).map(([p, e]) => p + (e > 1 ? [...String(e)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') : '')).join(' × '); },
  _exp(n) { return this._pow(this._map(n)); },
  // Écritures fausses : exposant trop grand ou trop petit, facteur qui n'est pas premier, facteur oublié
  _unexp(n) {
    const M = this._map(n), alt = (i, d) => this._pow(M.map(([p, e], j) => [p, e + (i === j ? d : 0)])), out = [], big = M.findIndex(m => m[1] > 1), last = M.length - 1;
    if (big >= 0) { out.push(alt(big, -1)); const [p, e] = M[big]; out.push(this._pow([...M.filter((_, j) => j !== big), ...(e > 2 ? [[p, e - 2]] : []), [p * p, 1]].sort((a, b) => a[0] - b[0]))); }
    out.push(alt(0, 1), alt(last, 1)); if (last) out.push(alt(last, -M[last][1]));
    return this._mix([...new Set(out)].filter(s => s && s !== this._exp(n)).slice(0, 4)).slice(0, 3);
  },
  _estep(t, n, e) { return this._step(t, this._exp(n), this._unexp(n), e); },
  _low2(a, b) { const m = this._lcm(a, b); return `${this._v(m)} = ${a} × ${m / a} et ${this._v(m)} = ${b} × ${m / b}`; },
  _ms(t) { const m = Math.floor(t / 60), s = t % 60; return `${m} min${s ? ` ${s} s` : ''}`; },
  _unms(t) { const s = t % 60, f = Math.round(s / 60 * 100); return [...new Set([f < 60 && f !== s ? t - s + f : 0, t + 60, t - 60, s >= 10 ? t - 10 : t + 10, t + 20].filter(x => x > 59 && x !== t))].slice(0, 3).map(x => this._ms(x)); },
  _msWhy(t) { return `${this._v(t)} = 60 × ${Math.floor(t / 60)}${t % 60 ? ` + ${t % 60}` : ''}`; },

  // ---------- figure : deux roues dentées qui s'engrènent ----------
  gears(a, b) {
    const W = 290, m = Math.min(126 / Math.max(a, b), 262 / (a + b)), ra = m * a / 2, rb = m * b / 2, top = Math.max(ra, rb) + m, y = top + 4, xa = W / 2 - rb, xb = xa + ra + rb, H = Math.round(2 * top + 32), f = v => Math.round(v * 10) / 10;
    const wheel = (x, r, t, turn) => { let d = ''; for (let i = 0; i < t; i++) for (const [k, h] of [[-0.29, -0.85], [-0.15, 0.75], [0.15, 0.75], [0.29, -0.85]]) { const g = turn + (i + k) * 2 * Math.PI / t, R = r + h * m; d += `${d ? 'L' : 'M'}${f(x + R * Math.cos(g))} ${f(y + R * Math.sin(g))}`; } return { c: 'cu cf', d: d + 'z' }; };
    const at = (x, r, s) => ({ c: 'go', d: this._disc(f(x + s * (r - m * 0.85 - 7)), f(y), 4) });
    return { m: 'draw', geo: { W, H, gears: [a, b], els: [wheel(xa, ra, a, 0), wheel(xb, rb, b, Math.PI + Math.PI / b), at(xa, ra, 1), at(xb, rb, -1), { t: 'A', x: f(xa), y: f(y + 5), a: 'middle', c: 'gv' }, { t: 'B', x: f(xb), y: f(y + 5), a: 'middle', c: 'gv' }, { t: `${a} dents`, x: f(xa), y: H - 6, a: 'middle' }, { t: `${b} dents`, x: f(xb), y: H - 6, a: 'middle' }], alt: `Deux roues dentées en contact. La roue A a ${a} dents. La roue B a ${b} dents. Un point repère leur position de départ.` } };
  },

  // ---------- dv18 : décomposer un grand nombre ----------
  _huge() { if (!this._H) this._H = Array.from({ length: 2700 }, (_, i) => i + 300).filter(n => { const M = this._map(n); return M.length >= 2 && M.length <= 4 && M[M.length - 1][0] <= 41 && M.some(x => x[1] > 1) && M.every(x => x[1] <= 5) && this._fac(n).length >= 4; }); return this._p(this._H); },
  _rungs(n) { let m = n; const l = []; for (const p of this._fac(n).slice(0, -1)) { l.push(`${this._v(m)} = ${p} × ${this._v(m / p)}`); m /= p; } return l.join(', '); },
  a18() { const n = this._huge(); return LitKit._q(`Quelle est la décomposition de ${this._v(n)} en facteurs premiers ?`, this._exp(n), this._unexp(n), `${this._rungs(n)}. Donc ${this._v(n)} = ${this._exp(n)}.`); },
  b18() {
    let n, p, k, m; do { n = this._huge(); [[p, k]] = this._map(n); m = n / p ** k; } while (k < 2 || this._fac(m).length < 2);
    const N = this._v(n), last = LitKit._q(`Décompose ${N} en facteurs premiers.`, this._exp(n), this._unexp(n), `${N} = ${this._pow([[p, k]])} × ${m} et ${m} = ${this._exp(m)}`);
    return { ...last, long: `On décompose ${N} en facteurs premiers.`, subs: [
      this._stepNum(`Combien de fois de suite peut-on diviser ${N} par ${p}, avec un quotient entier ?`, k, [k + 1, k - 1, k + 2], `${this._rungs(n).split(', ').slice(0, k).join(', ')}. ${this._v(m)} n’est pas divisible par ${p}.`, `Divise par ${p}, puis recommence avec le quotient.`),
      this._estep(`${N} = ${this._pow([[p, k]])} × ${m}. Décompose ${m}.`, m, `${this._rungs(m)}. Donc ${m} = ${this._exp(m)}.`),
      this._estep(`Décompose maintenant ${N}.`, n, last.explain)] };
  },
  c18() {
    const n = this._huge(), M = this._map(n), v = l => l.reduce((a, b) => a * b, 1);
    return this._num(`Quel nombre a pour décomposition ${this._exp(n)} ?`, n, [v(M.map(([p, e]) => p * e)), v(M.map(x => x[0])), n * M[0][0], n / M[0][0]], `${M.filter(x => x[1] > 1).map(([p, e]) => `${this._pow([[p, e]])} = ${this._v(p ** e)}`).join(', ')}. Donc ${M.map(([p, e]) => this._v(p ** e)).join(' × ')} = ${this._v(n)}.`, 'Calcule d’abord les puissances, puis multiplie.');
  },
  d18() {
    const n = this._huge(), [p, e] = this._p(this._map(n).filter(x => x[1] > 1)), F = this._fac(n);
    return this._num(`On décompose ${this._v(n)} en facteurs premiers, avec des puissances. Quel est l’exposant de ${p} ?`, e, [e + 1, e - 1, F.length, e + 2], `${this._v(n)} = ${this._exp(n)} : le facteur ${p} est présent ${e} fois.`, `Divise par ${p} tant que le quotient est entier.`);
  },
  e18() {
    const P = this._primes(7, 43), i = this._int(0, 5), p = P[i], q = this._p(P.slice(i + 1)), n = p * q;
    return this._num(`Quel est le plus petit nombre premier qui divise ${this._v(n)} ?`, p, this._mix([q, ...[3, 7, 11, 13, 17].filter(x => x !== p)]), `${this._v(n)} = ${p} × ${q}. Aucun nombre premier plus petit que ${p} ne divise ${this._v(n)}.`, 'Teste les nombres premiers, dans l’ordre.');
  },

  // ---------- dv19 : se retrouver, avec de grands nombres ----------
  _far() { if (!this._F) { this._F = []; const ok = Array.from({ length: 180 }, (_, i) => i + 40).filter(n => { const M = this._map(n); return M.length > 1 && M[M.length - 1][0] <= 23 && this._fac(n).length <= 5; }); for (const a of ok) for (const b of ok) { const m = this._lcm(a, b), g = this._gcd(a, b); if (a < b && b % a && g > 3 && b < 2 * a && m >= 240 && m <= 3000 && m / a <= 15) this._F.push([a, b, m]); } } return this._p(this._F); },
  AGAIN: [
    [(a, b) => `Une ampoule s’allume toutes les ${a} secondes, une autre toutes les ${b} secondes. Elles viennent de s’allumer ensemble.`, 'Au bout de combien de secondes s’allumeront-elles de nouveau ensemble ?'],
    [(a, b) => `Un drone fait un tour en ${a} secondes, un autre en ${b} secondes. Ils partent ensemble.`, 'Au bout de combien de secondes seront-ils de nouveau ensemble au départ ?'],
    [(a, b) => `Un signal sonne toutes les ${a} secondes, un autre toutes les ${b} secondes. Ils viennent de sonner ensemble.`, 'Au bout de combien de secondes sonneront-ils de nouveau ensemble ?'],
    [(a, b) => `Un manège fait un tour en ${a} secondes, un autre en ${b} secondes. Ils démarrent ensemble.`, 'Au bout de combien de secondes seront-ils de nouveau ensemble au point de départ ?']
  ],
  _both5(a, b) { return `${a} = ${this._exp(a)} et ${b} = ${this._exp(b)}`; },
  a19() {
    const [a, b, m] = this._far();
    return this._num(`${this._both5(a, b)}. Quel est le plus petit multiple commun à ${a} et ${b}, autre que 0 ?`, m, [a * b, this._gcd(a, b), 2 * m, a + b], `${this._exp(m)} = ${this._v(m)}`, 'Prends chaque facteur premier, avec son plus grand exposant.');
  },
  b19() {
    const [a, b, m] = this._far(), [t, ask] = this._p(this.AGAIN), T = `${t(a, b)} On sait que ${b} = ${this._exp(b)}.`, last = this._num(ask, m, [a * b, 2 * m, a + b], `${this._exp(m)} = ${this._v(m)}`, 'Prends chaque facteur premier, avec son plus grand exposant.');
    const end = LitKit._q('', this._ms(m), this._unms(m), this._msWhy(m)), W = 'Quelle est cette durée, en minutes et secondes ?';
    return { ...end, prompt: `${t(a, b)} Dans combien de temps cela arrivera-t-il de nouveau ?`, long: T, subs: [
      this._estep(`Décompose ${a} en facteurs premiers.`, a, `${this._ladder(a)}. Donc ${a} = ${this._exp(a)}.`),
      this._stepNum(`${a} = ${this._exp(a)}. ${ask}`, m, [a * b, 2 * m, a + b], last.explain, last.write.note),
      this._step(`Écris ${this._v(m)} secondes en minutes et secondes.`, this._ms(m), this._unms(m), this._msWhy(m))] };
  },
  c19() {
    const [a, b, m] = this._far(), g = this._gcd(a, b), U = this._uniq(this._fac(m)), mn = this._pow(U.map(p => [p, Math.max(1, Math.min(this._times2(this._fac(a), p), this._times2(this._fac(b), p)))]));
    return LitKit._q(`${this._both5(a, b)}. Quel calcul donne le plus petit multiple commun, autre que 0 ?`, this._exp(m), [...new Set([this._exp(g), this._exp(a * b), mn, this._exp(2 * m), this._exp(m / U[U.length - 1])])].filter(s => s !== this._exp(m)), `Je prends chaque facteur premier avec son plus grand exposant : ${this._exp(m)} = ${this._v(m)}.`);
  },
  d19() {
    const [a, b, m] = this._far(), one = Math.random() < 0.5, d = one ? a : b, [x, y] = this._p([['Un drone', 'drone'], ['Un robot', 'robot'], ['Un manège', 'manège']]);
    return this._num(`${x} fait un tour en ${a} secondes, un autre en ${b} secondes. Partis ensemble, ils se retrouvent au départ ${this._v(m)} secondes plus tard. Combien de tours le ${one ? 'premier' : 'second'} ${y} a-t-il faits ?`, m / d, [m / (one ? b : a), m / d + 1, m / d - 1], `${this._v(m)} ÷ ${d} = ${m / d}`, `Combien de fois ${d} dans ${this._v(m)} ?`);
  },
  e19() {
    const [a, b, m] = this._far(), [t, ask] = this._p(this.AGAIN);
    return this._num(`${t(a, b)} ${ask}`, m, [a * b, 2 * m, a + b], `${this._both5(a, b)}. Le plus petit multiple commun, autre que 0, est ${this._exp(m)} = ${this._v(m)}.`, 'Décompose les deux nombres, puis cherche le plus petit multiple commun.');
  },

  // ---------- dv20 : les engrenages ----------
  // Dents de A et de B, dents passées au premier retour, tours de A, tours de B
  _cogs() { if (!this._G) { this._G = []; for (let a = 12; a <= 60; a++) for (let b = 12; b <= 60; b++) { const m = this._lcm(a, b), g = this._gcd(a, b); if (a !== b && a % b && b % a && g > 2 && m / a <= 12 && m / b <= 12 && m <= 360 && Math.max(a, b) <= 2.6 * Math.min(a, b)) this._G.push({ a, b, m, x: m / a, y: m / b }); } } return this._p(this._G); },
  _wheels(c) { return `La roue A a ${c.a} dents, la roue B a ${c.b} dents. Elles s’engrènent.`; },
  _turns(n) { return `${n} tour${n > 1 ? 's' : ''}`; },
  a20() {
    const c = this._cogs();
    return { ...this._num('Combien de tours la roue A fait-elle avant le premier retour des deux roues à leur position de départ ?', c.x, [c.y, c.x + 1, c.x - 1, c.m], `Le plus petit multiple commun à ${c.a} et ${c.b}, autre que 0, est ${c.m}. Et ${c.m} = ${c.a} × ${c.x}.`, 'Cherche combien de dents sont passées, puis divise.'), figure: this.gears(c.a, c.b) };
  },
  b20() {
    const c = this._cogs(), L = this._wheels(c), W = 'Combien de tours la roue B a-t-elle faits ?', last = this._num('Au premier retour à la position de départ, combien de tours la roue B a-t-elle faits ?', c.y, [c.x, c.y + 1, c.y - 1], `${c.m} ÷ ${c.b} = ${c.y}`, `Combien de fois ${c.b} dans ${c.m} ?`);
    return { ...last, prompt: `${L} ${last.prompt}`, write: undefined, long: L, subs: [
      this._stepNum('Au premier retour à la position de départ, combien de dents sont passées ?', c.m, [c.a * c.b, c.a + c.b, 2 * c.m], `Le plus petit multiple commun, autre que 0, est ${c.m} : ${this._low2(c.a, c.b)}.`, `Cherche le plus petit multiple commun à ${c.a} et ${c.b}, autre que 0.`),
      this._stepNum(`${c.m} dents sont passées. Combien de tours la roue A a-t-elle faits ?`, c.x, [c.y, c.x + 1, c.x - 1], `${c.m} ÷ ${c.a} = ${c.x}`, `Combien de fois ${c.a} dans ${c.m} ?`),
      this._stepNum(`${c.m} dents sont passées. ${W}`, c.y, [c.x, c.y + 1, c.y - 1], last.explain, last.write.note)] };
  },
  c20() {
    const c = this._cogs(), T = (x, y) => `A : ${this._turns(x)} ; B : ${this._turns(y)}`;
    return { ...LitKit._q('Combien de tours chaque roue fait-elle avant le premier retour à la position de départ ?', T(c.x, c.y), [T(c.y, c.x), T(2 * c.x, 2 * c.y), T(c.x, c.x), T(c.y, c.y)], `${this._low2(c.a, c.b)}. La plus petite roue fait le plus de tours.`), figure: this.gears(c.a, c.b) };
  },
  d20() {
    const c = this._cogs(), j = this._int(1, 4), k = j * c.x, t = j * c.y;
    return { ...this._num(`La roue A fait ${this._turns(k)}. Combien de tours la roue B fait-elle ?`, t, [k, k * c.x === t * c.y ? k + 1 : Math.round(k * c.b / c.a), t + 1, t - 1], `${k} × ${c.a} = ${this._v(k * c.a)} dents passent. ${this._v(k * c.a)} ÷ ${c.b} = ${t}`, 'Calcule d’abord le nombre de dents qui passent.'), figure: this.gears(c.a, c.b) };
  },
  e20() {
    const c = this._cogs();
    return this._num(`La roue A a ${c.a} dents. Quand elle fait ${this._turns(c.x)}, la roue B en fait ${c.y}. Combien de dents la roue B a-t-elle ?`, c.b, [c.m, c.b + 1, c.b - 1, c.b + c.y], `${c.x} × ${c.a} = ${c.m} dents passent. ${c.m} ÷ ${c.y} = ${c.b}`, 'Le nombre de dents qui passent est le même pour les deux roues.');
  },

  // ---------- dv21 : brevet, les paniers de légumes ----------
  VEG: [['Une ferme a', 'poireaux', 'navets', 'radis', 'paniers', 'panier'], ['Une école a', 'stylos', 'gommes', 'crayons', 'trousses', 'trousse'], ['Un club a', 'balles', 'plots', 'cerceaux', 'sacs', 'sac'], ['Un traiteur a', 'quiches', 'tartes', 'salades', 'plateaux', 'plateau']],
  // Trois quantités : le plus grand diviseur commun aux trois est g ; deux d'entre elles peuvent avoir un diviseur commun plus grand
  _veg3() { for (;;) { const g = this._p([6, 7, 9, 10, 11, 12, 13, 14, 15, 17, 18, 21]), [x, y, z] = this._mix([2, 3, 4, 5, 6, 7, 8, 9]), N = [x, y, z].map(k => k * g); if (this._gcd(this._gcd(x, y), z) > 1 || Math.max(...N) > 150 || N.some(n => this._fac(n).length > 5)) continue; return { g, x: [x, y, z], N }; } },
  _veg(S, L) { return `${L[0]} ${S.N[0]} ${L[1]}, ${S.N[1]} ${L[2]} et ${S.N[2]} ${L[3]}. On prépare des ${L[4]} identiques, sans reste.`; },
  a21() {
    const S = this._veg3(), G = this._gcd(S.N[0], S.N[1]);
    return this._num(`${S.N.map(n => `${n} = ${this._dec(n)}`).join(' ; ')}. Quel est le plus grand diviseur commun à ces trois nombres ?`, S.g, [G, this._gcd(S.N[1], S.N[2]), this._low(S.g), 2 * S.g, Math.min(...S.N)], this._prime(S.g) ? `Le seul facteur commun aux trois nombres est ${S.g}.` : `Facteurs communs aux trois : ${this._dec(S.g)} = ${S.g}`, 'Garde seulement les facteurs présents dans les trois décompositions.');
  },
  b21() {
    const S = this._veg3(), L = this._p(this.VEG), [a, b, c] = S.N, W = `On prépare ${S.g} ${L[4]}. Combien ${StatKit._de(L[1])} par ${L[5]} ?`, last = this._num(W, S.x[0], [S.x[1], S.x[2], S.x[0] + 1, S.x[0] - 1], `${a} ÷ ${S.g} = ${S.x[0]}`, `Partage ${a} en ${S.g}.`);
    return { ...last, prompt: `${this._veg(S, L)} ${W}`, write: undefined, long: `${this._veg(S, L)} On sait que ${b} = ${this._dec(b)} et ${c} = ${this._dec(c)}.`, subs: [
      this._step(`Décompose ${a} en facteurs premiers.`, this._dec(a), this._undec(a), `${this._ladder(a)}. Donc ${a} = ${this._dec(a)}.`),
      this._stepNum(`${a} = ${this._dec(a)}. Combien ${StatKit._de(L[4])} au maximum ?`, S.g, [this._gcd(a, b), this._low(S.g), 2 * S.g], this._prime(S.g) ? `Le seul facteur commun aux trois nombres est ${S.g}.` : `Facteurs communs aux trois : ${this._dec(S.g)} = ${S.g}`, 'Garde les facteurs présents dans les trois décompositions.'),
      this._stepNum(W, S.x[0], [S.x[1], S.x[2], S.x[0] + 1, S.x[0] - 1], last.explain, last.write.note)] };
  },
  c21() {
    const L = this._p(this.VEG), k = this._int(11, 19), q = this._int(3, 8); let r; do r = this._int(1, k - 1); while (2 * r === k); const n = k * q + r, more = Math.random() < 0.5, o = L[1];
    return this._num(`On répartit ${n} ${o} dans ${k} ${L[4]}, autant dans chaque ${L[5]}, le plus possible. ${more ? `Combien ${StatKit._de(o)} faudrait-il ajouter pour en mettre un${/balles|quiches/.test(o) ? 'e' : ''} de plus par ${L[5]} ?` : `Combien ${StatKit._de(o)} reste-t-il ?`}`, more ? k - r : r, [more ? r : k - r, q, r + 1], more ? `${n} = ${k} × ${q} + ${r} et ${k} × ${q + 1} = ${k * (q + 1)}. Il manque ${k * (q + 1)} − ${n} = ${k - r}.` : `${n} = ${k} × ${q} + ${r}`, more ? `Cherche le multiple de ${k} qui suit ${n}.` : `Fais la division euclidienne de ${n} par ${k}.`);
  },
  d21() {
    const k = this._int(11, 23), v = k * this._int(5, 12), lo = v - this._int(3, k - 2), hi = v + this._int(2, k - 2), L = this._p(this.VEG);
    return this._num(`On a entre ${lo} et ${hi} ${L[3]}. On peut les répartir dans ${k} ${L[4]} identiques, sans reste. Combien ${StatKit._de(L[3])} a-t-on ?`, v, [hi, lo, v + k, v - k], `${v} = ${k} × ${v / k}. Le multiple précédent est ${v - k}, le suivant est ${v + k}.`, `Cherche un multiple de ${k}.`);
  },
  e21() {
    const S = this._veg3(), L = this._p(this.VEG), C = l => `${l[0]} ${L[1]}, ${l[1]} ${L[2]}, ${l[2]} ${L[3]}`, [x, y, z] = S.x;
    return LitKit._q(`${this._veg(S, L)} On fait ${S.g} ${L[4]}. Que contient chaque ${L[5]} ?`, C([x, y, z]), [C([z, x, y]), C([x + 1, y, z]), C([x, y, z + 1])], `${S.N.map((n, i) => `${n} ÷ ${S.g} = ${S.x[i]}`).join(', ')}`);
  },

  // ---------- dv22 : brevet, les deux circuits ----------
  _lap() { return { n: this._int(3, 10), w: 5 * this._int(4, 10), r: this._p([5, 6, 8, 10, 12, 15, 16, 20]) }; },
  _time(c) { return c.n * (c.w + c.r); },
  // Deux circuits dont les tours se retrouvent en moins d'une heure
  _laps() { for (;;) { const p = this._lap(), q = this._lap(), a = this._time(p), b = this._time(q), m = this._lcm(a, b); if (a === b || a % b === 0 || b % a === 0 || a < 120 || b < 120 || a > 500 || b > 500 || m >= 3600 || m / a > 12 || m / b > 12 || [a, b].some(n => this._fac(n).some(x => x > 13))) continue; return { p, q, a, b, m }; } },
  _tell(c) { return `${c.n} exercices de ${c.w} secondes, chacun suivi de ${c.r} secondes de repos`; },
  a22() {
    const c = this._lap(), v = this._time(c);
    return this._num(`Un circuit comporte ${this._tell(c)}. Combien de secondes dure un tour ?`, v, [c.n * c.w, c.n * c.w + c.r, v - c.r, v + c.r], `${c.w} + ${c.r} = ${c.w + c.r}, puis ${c.n} × ${c.w + c.r} = ${v}.`, 'Chaque exercice compte avec son repos.');
  },
  b22() {
    const S = this._laps(), L = `Un tour du circuit 1 dure ${S.a} s. Le circuit 2 comporte ${this._tell(S.q)}. Camille fait le 1, Dominique le 2, départ commun.`, why = `${this._both5(S.a, S.b)}. Le plus petit multiple commun, autre que 0, est ${this._v(S.m)}.`;
    return { ...LitKit._q('', this._ms(S.m), this._unms(S.m), this._msWhy(S.m)), prompt: `${L} Au bout de combien de temps finissent-ils un tour en même temps ?`, long: L, subs: [
      this._stepNum('Combien de secondes dure un tour du circuit 2 ?', S.b, [S.q.n * S.q.w, S.q.n * S.q.w + S.q.r, S.b - S.q.r], `${S.q.n} × ${S.q.w + S.q.r} = ${S.b}`, 'Chaque exercice compte avec son repos.'),
      this._stepNum(`Les tours durent ${S.a} s et ${S.b} s. Au bout de combien de secondes finissent-ils un tour ensemble ?`, S.m, [S.a * S.b, S.a + S.b, 2 * S.m], why, 'Cherche le plus petit multiple commun, autre que 0.'),
      this._step(`Écris ${this._v(S.m)} secondes en minutes et secondes.`, this._ms(S.m), this._unms(S.m), this._msWhy(S.m))] };
  },
  c22() {
    const S = this._laps(), T = S.m * (S.m <= 1800 ? this._int(1, 2) : 1), one = Math.random() < 0.5, d = one ? S.a : S.b;
    return this._num(`Un tour dure ${S.a} secondes pour Camille et ${S.b} secondes pour Dominique. Au bout de ${this._v(T)} secondes, combien de tours a terminés ${one ? 'Camille' : 'Dominique'} ?`, T / d, [T / (one ? S.b : S.a), T / d + 1, T / d - 1], `${this._v(T)} ÷ ${d} = ${T / d}`, `Combien de fois ${d} dans ${this._v(T)} ?`);
  },
  d22() { let t; do t = this._int(400, 3500); while (t % 10 || t % 60 === 0); return LitKit._q(`Un entrainement dure ${this._v(t)} secondes. Quelle est cette durée, en minutes et secondes ?`, this._ms(t), this._unms(t), this._msWhy(t)); },
  e22() {
    let S, T; const k = this._int(0, 3), A = ['Les deux', 'Camille seulement', 'Dominique seulement', 'Aucun des deux'];
    do { S = this._laps(); T = k === 0 ? S.m : k === 1 ? S.a * this._int(2, S.m / S.a - 1) : k === 2 ? S.b * this._int(2, S.m / S.b - 1) : 10 * this._int(30, 200); } while (T % 1 || T >= 3600 || [T % S.a === 0, T % S.b === 0].join() !== [k < 2, k === 0 || k === 2].join());
    const say = (d) => (T % d ? `${this._v(T)} = ${d} × ${Math.floor(T / d)} + ${T % d}` : `${this._v(T)} = ${d} × ${T / d}`);
    return LitKit._q(`Un tour dure ${S.a} secondes pour Camille et ${S.b} secondes pour Dominique. Le départ est commun. Au bout de ${this._v(T)} secondes, qui finit un tour ?`, A[k], A.filter((_, i) => i !== k), `${say(S.a)} et ${say(S.b)}`);
  }
});
for (const kind of [18, 19, 20, 21, 22].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.hard.push({ grade: 4, cat: 'div', make() { return DivKit.question(kind); } });
