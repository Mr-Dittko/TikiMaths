/* ===== 2 · DATA QUESTIONS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 5e, dv8 à dv12 (critères de 3 et de 9, tester un diviseur, algorithme des diviseurs, lots identiques, durées communes). Aucun DOM. Complète DivKit. Notes : docs/contenu/multiples_diviseurs_lot3.md ===== */
Object.assign(DivKit, {
  _sum(n) { return [...String(n)].reduce((t, c) => t + +c, 0); },
  _add(n) { return `${[...String(n)].join(' + ')} = ${this._sum(n)}`; },
  // Nombre tiré entre lo et hi qui vérifie f (tirage au hasard, puis parcours : il y en a toujours un)
  _find(lo, hi, f) { for (let i = 0; i < 400; i++) { const n = this._int(lo, hi); if (f(n)) return n; } for (let n = lo; n <= hi; n++) if (f(n)) return n; return lo; },
  _digits() { return this._p([[120, 989], [1012, 9899], [1012, 9899]]); },   // trois ou quatre chiffres

  // ---------- figures ----------
  // Arcs qui relient les diviseurs deux par deux (60 : 1 et 60, 2 et 30…)
  arcs(n) {
    const D = this._divs(n), W = 300, st = (W - 24) / (D.length - 1), X = i => Math.round((12 + i * st) * 10) / 10, k = Math.floor(D.length / 2), top = 104, els = [];
    for (let i = 0; i < k; i++) { const a = X(i), b = X(D.length - 1 - i), h = Math.round(14 + 72 * (k - i) / k); els.push({ c: 'gl', d: `M${a} ${top}C${a} ${top - h * 1.3} ${b} ${top - h * 1.3} ${b} ${top}` }); }
    D.forEach((d, i) => els.push({ t: String(d), x: X(i), y: top + 18, a: 'middle', ...(D.length % 2 && i === k ? { c: 'gv' } : {}) }));
    return { m: 'draw', geo: { W, H: top + 26, els, arcs: D, alt: `Diviseurs de ${n} reliés deux par deux : ${this._pairs(n).join(', ')}.` } };
  },
  // Programme qui cherche les diviseurs de n
  code(n) { return ProbaKit.scr([['ev', 'quand le drapeau est cliqué'], ['var', 'mettre d à (1)'], ['ctl', `répéter (${n}) fois`], ['ctl', `si [${n} modulo d = 0] alors`, 1], ['var', 'ajouter d à la liste', 2], ['var', 'ajouter (1) à d', 1]]); },

  // ---------- dv8 : divisible par 3, par 9 ----------
  a8() {
    const d = this._p([3, 9]), [lo, hi] = this._digits(), n = this._find(lo, hi, x => x % d === 0 && ![3, 6, 9].includes(x % 10)), W = [];
    // Pièges : un nombre qui se termine par 3, 6 ou 9 ; pour 9, un multiple de 3 seulement
    W.push(this._find(lo, hi, x => x % 3 && x % 10 === 9)); W.push(this._find(lo, hi, x => (d === 9 ? x % 3 === 0 && x % 9 : x % 3 && x % 10 === 3))); W.push(this._find(lo, hi, x => x % 3 && x % 10 === 6));
    return LitKit._q(`Quel nombre est divisible par ${d} ?`, this._v(n), W.map(x => this._v(x)), `${this._add(n)}, et ${this._sum(n)} est un multiple de ${d}.`);
  },
  PILES: [['Une médiathèque a', 'livres', 'piles'], ['Une imprimerie a', 'affiches', 'paquets'], ['Un entrepôt a', 'cartons', 'rangées'], ['Une carrière a', 'pavés', 'tas']],
  _three() { const k = this._int(0, 2), [lo, hi] = this._digits(); return { k, n: this._find(lo, hi, x => (k === 0 ? x % 9 === 0 : k === 1 ? x % 3 === 0 && x % 9 : x % 3)) }; },
  b8() {
    const { k, n } = this._three(), s = this._sum(n), [w, o, p] = this._p(this.PILES), L = `${w} ${this._v(n)} ${o}. On veut faire 3 ou 9 ${p} de même taille, sans reste.`, A = [`En 3 ou en 9 ${p}`, `En 3 ${p} seulement`, `Ni en 3, ni en 9 ${p}`, `En 9 ${p} seulement`], B = ['De 3 et de 9', 'De 3 seulement', 'Ni de 3, ni de 9', 'De 9 seulement'], W = 'Quel partage est possible ?';
    const e = [`${this._v(n)} est divisible par 9, donc aussi par 3.`, `${this._v(n)} est divisible par 3, mais pas par 9.`, `${this._v(n)} n’est divisible ni par 3, ni par 9.`][k], last = LitKit._q('', A[k], A.filter((_, i) => i !== k), e);
    return { ...last, prompt: `${L} ${W}`, long: L, subs: [
      this._stepNum(`Quelle est la somme des chiffres de ${this._v(n)} ?`, s, [s + 1, s - 1, n % 10, s + 2], this._add(n), 'Additionne tous les chiffres.'),
      this._step('De quels nombres cette somme est-elle un multiple ?', B[k], B.filter((_, i) => i !== k), k === 0 ? `${s} = 9 × ${s / 9}` : k === 1 ? `${s} = 3 × ${s / 3}, mais ${s} n’est pas dans la table de 9.` : `${s} n’est pas dans la table de 3.`),
      this._step(W, A[k], A.filter((_, i) => i !== k), e)] };
  },
  c8() {
    const { k, n } = this._three(), A = ['Par 3 et par 9', 'Par 3 seulement', 'Par aucun des deux', 'Par 9 seulement'];
    return LitKit._q(`Parmi 3 et 9, par quels nombres ${this._v(n)} est-il divisible ?`, A[k], A.filter((_, i) => i !== k), `${this._add(n)}. ${[`${this._sum(n)} est un multiple de 9`, `${this._sum(n)} est un multiple de 3, pas de 9`, `${this._sum(n)} n’est pas un multiple de 3`][k]}.`);
  },
  d8() {
    const d = this._p([3, 9, 9]), [lo, hi] = this._digits(), n = this._find(lo, hi, x => x % d !== 0), v = d - n % d;
    return this._num(`Quel nombre faut-il ajouter à ${this._v(n)}, au minimum, pour obtenir un multiple de ${d} ?`, v, [n % d, 10 - n % 10, d], `${this._add(n)}. Le multiple de ${d} suivant est ${this._sum(n) + v}. Et ${this._v(n)} + ${v} = ${this._v(n + v)} est bien un multiple de ${d}.`, 'Calcule d’abord la somme des chiffres.');
  },
  e8() {
    const [a, b] = this._p([[2, 3], [3, 5], [5, 9], [2, 9], [3, 10]]), [lo, hi] = this._digits(), f = (x, d) => x % d === 0, n = this._find(lo, hi, x => f(x, a) && f(x, b)), W = [x => f(x, a) && !f(x, b), x => f(x, b) && !f(x, a), x => !f(x, a) && !f(x, b)].map(g => this._v(this._find(lo, hi, g))), T = b === 5 || b === 10 ? [b, a] : [a, b];
    return LitKit._q(`Quel nombre est divisible à la fois par ${a} et par ${b} ?`, this._v(n), W, `Le chiffre des unités est ${n % 10} : il est divisible par ${T[0]}. ${this._add(n)} : il est divisible par ${T[1]}.`);
  },

  // ---------- dv9 : tester n'importe quel diviseur ----------
  _cut4(x) { return Number.isInteger(x) ? this._v(x) : Number.isInteger(Math.round(x * 1e4 * 1e6) / 1e6) ? this._v(Math.round(x * 1e4) / 1e4) : `${this._v(Math.floor(x * 1e4) / 1e4)}…`; },   // affichage de la calculatrice
  _div2() { const d = this._p([12, 13, 14, 16, 17, 18, 19, 21, 23, 24, 26, 27, 28, 29, 31, 32, 34, 37]), q = this._int(11, 29); return { d, q, n: d * q }; },
  a9() {
    const { d, q, n } = this._div2(), W = this._mix([12, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34, 37].filter(x => n % x)).slice(0, 3);
    return LitKit._q(`Quel nombre est un diviseur de ${this._v(n)} ?`, String(d), W.map(String), `${this._v(n)} ÷ ${d} = ${q}, un nombre entier.`);
  },
  SAME: [['Un théâtre place', 'spectateurs', 'rangées', 'rangée'], ['Une librairie range', 'livres', 'étagères', 'étagère'], ['Un producteur répartit', 'kiwis', 'cagettes', 'cagette'], ['Un festival répartit', 'bénévoles', 'équipes', 'équipe']],
  b9() {
    const { d, q } = this._div2(), r = this._p([0, this._int(1, d - 1), this._int(1, d - 1)]), n = d * q + r, N = this._v(n), [w, o, p, p1] = this._p(this.SAME), L = `${w} ${N} ${o} dans ${d} ${p}, avec le même nombre ${StatKit._de(o)} par ${p1}.`, W = 'Est-ce possible, sans reste ?', yes = `Oui, ${q} par ${p1}`, rest = x => `Non, il reste ${x}`, x = r || this._int(1, d - 1);
    const right = r ? rest(r) : yes, wr = r ? [yes, rest(d - r === r ? r + 1 : d - r), `Oui, ${q + 1} par ${p1}`] : [rest(x), rest(d), `Oui, ${q + 1} par ${p1}`], e = r ? `${N} = ${d} × ${q} + ${r} : ${d} n’est pas un diviseur de ${N}.` : `${N} = ${d} × ${q} : ${d} est un diviseur de ${N}.`, last = LitKit._q('', right, wr, e);
    return { ...last, prompt: `${L} ${W}`, long: L, subs: [
      this._stepNum(`Quel est le quotient de la division euclidienne de ${N} par ${d} ?`, q, [q + 1, q - 1, q + 2], r ? `${N} ÷ ${d} ≈ ${this._v(Math.round(n / d * 100) / 100)}. Je garde la partie entière : ${q}.` : `${N} ÷ ${d} = ${q}`, 'Garde la partie entière du résultat.'),
      this._stepNum('Quel est le reste ?', r, r ? [d - r, r + 1, q] : [1, d, q], `${d} × ${q} = ${this._v(d * q)} et ${N} − ${this._v(d * q)} = ${r}`, `Multiplie ${d} par ${q}, puis soustrais.`),
      this._step(W, right, wr, e)] };
  },
  c9() {
    const { d, q, n } = this._div2(), W = [n + this._int(1, d - 1), n - this._int(1, d - 1), n + d + this._int(1, d - 1)];
    return LitKit._q(`Quel nombre est un multiple de ${d} ?`, this._v(n), W.map(x => this._v(x)), `${this._v(n)} ÷ ${d} = ${q}, un nombre entier.`);
  },
  // Couper un nombre en deux multiples, de tête
  d9() {
    const d = this._int(6, 9), k = this._p([20, 30, 40, 50, 60]), m = this._int(2, 9), n = d * (k + m), S = x => `${this._v(x)} + ${this._v(n - x)}`, A = d * k, W = [Math.floor(n / 100) * 100, Math.floor(n / 10) * 10, A - 10, A + 10, A + 20, A - 20, A + 30].filter(x => x > 0 && x < n && x % d);
    return LitKit._q(`Quelle somme montre, de tête, que ${n} est un multiple de ${d} ?`, S(A), [...new Set(W)].map(S), `${A} = ${d} × ${k} et ${d * m} = ${d} × ${m}. Les deux morceaux sont des multiples de ${d}.`);
  },
  e9() {
    const { d, q } = this._div2(), exact = Math.random() < 0.4, n = exact ? d * q : d * q + this._int(1, d - 1), N = this._v(n), no = `${d} n’est pas un diviseur de ${N}`, yes = [`${d} est un diviseur de ${N}`, `${N} est un multiple de ${d}`, `${N} est divisible par ${d}`];
    const right = exact ? this._p(yes) : no, W = exact ? [no, `${d} est un multiple de ${N}`, `${N} est un diviseur de ${d}`] : yes;
    return LitKit._q(`Pour ${N} ÷ ${d}, la calculatrice affiche ${this._cut4(n / d)} : quelle phrase est vraie ?`, right, W, exact ? `Le quotient est un nombre entier : ${N} = ${d} × ${q}` : `Le quotient n’est pas un nombre entier : la division a un reste, ${n % d}.`);
  },

  // ---------- dv10 : un algorithme pour les diviseurs ----------
  BIG: [32, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 64, 66, 68, 70, 72, 75, 76, 78, 80, 81, 84, 88, 90, 92, 96, 98, 99, 100],
  _square(n) { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; },
  a10() {
    const n = this._p(this.BIG), c = this._divs(n).length, P = this._pairs(n), s = this._square(n);
    return this._num(`Combien ${n} a-t-il de diviseurs ?`, c, s ? [c + 1, c - 1, c - 2] : [c - 2, c - 1, P.length, c + 2], `Les produits sont ${P.join(', ')}.${s ? ` Le nombre ${s} compte une seule fois.` : ''} Cela fait ${c} diviseurs.`, 'Teste 1, 2, 3… et range les diviseurs par deux.');
  },
  b10() {
    const n = this._p(this.BIG.filter(x => this._divs(x).length >= 6 && !this._square(x))), D = this._divs(n), c = D.length, k = c / 2, a = D[k - 1], b = D[k], P = this._pairs(n), L = `On cherche tous les diviseurs de ${n}. On teste 1, puis 2, puis 3, et ainsi de suite.`, W = `Combien ${n} a-t-il de diviseurs ?`, m = D[k - 2];
    const last = this._num(W, c, [c - 2, k, c + 2, c - 1], `Les produits sont ${P.join(', ')}. Chacun donne deux diviseurs.`, 'Chaque produit donne deux diviseurs.');
    return { ...last, prompt: `${L} ${W}`, write: undefined, long: L, subs: [
      this._stepNum(`Complète : ${m} × ■ = ${n}.`, n / m, [n / m + 1, n / m - 1, n - m], `${m} × ${n / m} = ${n}`, `Calcule ${n} ÷ ${m}.`),
      this._stepNum(`On trouve ${a} × ${b} = ${n}. Quel est le diviseur de ${n} qui suit ${a} ?`, b, [b + 1, a + 1, n].filter(x => x !== b && n % x || x === n), `Entre ${a} et ${b}, il n’y a pas d’autre diviseur. ${b} est déjà trouvé : on s’arrête.`, `Regarde le produit ${a} × ${b}.`),
      this._stepNum(W, c, [c - 2, k, c + 2, c - 1], last.explain, last.write.note)] };
  },
  c10() {
    const n = this._p(this.BIG.filter(x => this._divs(x).length >= 6 && this._divs(x)[3] < 12)), D = this._divs(n), v = D[this._p([3, 3, 2])], right = D.filter(d => d <= v), all = Array.from({ length: v }, (_, i) => i + 1), non = all.filter(x => n % x), extra = l => [...l].sort((x, y) => x - y);
    const W = [this._list(right.slice(0, -1)), this._list(right.slice(1)), non.length ? this._list(extra([...right, this._p(non)])) : this._list(all.concat(v + 1)), this._list(all), this._list(D.slice(-right.length))].filter((x, i, l) => x !== this._list(right) && l.indexOf(x) === i);
    return LitKit._q(`Ce programme teste les nombres un par un.${this.code(n)}On vient de tester d = ${v}. Que contient la liste ?`, this._list(right), W, `La liste contient les diviseurs de ${n}, de 1 à ${v}.`);
  },
  d10() {
    const s = this._int(4, 12), n = s * s, near = this._mix([n - 1, n + 1, n - 2, n + 2, n - 4, n + 4, 2 * n, n + s, n - s].filter(x => x > 5 && !this._square(x)));
    return LitKit._q('Quel nombre a un nombre impair de diviseurs ?', String(n), [...new Set(near)].slice(0, 3).map(String), `${n} = ${s} × ${s}. Les diviseurs vont par deux, sauf ${s}, qui compte une seule fois.`);
  },
  TILES: [['carreaux de carrelage', 'Tous les carreaux servent.'], ['dalles carrées', 'Toutes les dalles servent.'], ['timbres carrés', 'Tous les timbres servent.']],
  e10() {
    const n = this._p(this.BIG), P = this._pairs(n), [o, all] = this._p(this.TILES);
    return this._num(`On forme un rectangle plein avec ${n} ${o}. ${all} Combien de rectangles de dimensions différentes peut-on former ?`, P.length, [this._divs(n).length, P.length - 1, P.length + 1, P.length + 2], `Les dimensions possibles sont ${P.join(', ')}.${this._square(n) ? ' Le carré est aussi un rectangle.' : ''}`, 'Cherche les produits égaux au nombre donné. Un rectangle tourné ne compte pas deux fois.');
  },

  // ---------- dv11 : partager en lots identiques ----------
  LOTS11: [['Une papeterie a', 'stylos', 'gommes', 'trousses', 'trousse'], ['Un chocolatier a', 'truffes', 'nougats', 'coffrets', 'coffret'], ['Une association a', 'jus', 'gâteaux', 'gouters', 'gouter'], ['Une jardinerie a', 'bulbes', 'rosiers', 'massifs', 'massif'], ['Un musée a', 'badges', 'affiches', 'pochettes', 'pochette']],
  // Deux nombres de 24 à 100, avec un plus grand diviseur commun g de 6 à 20
  _shared(gs) { const g = this._p(gs || [6, 8, 9, 10, 12, 14, 15, 16, 18, 20]), l = []; for (let x = 2; x <= 9; x++) for (let y = 2; y <= 9; y++) if (x !== y && this._gcd(x, y) === 1 && g * x >= 24 && g * y >= 24 && g * x <= 100 && g * y <= 100) l.push([x, y]); const [x, y] = this._p(l); return { g, x, y, a: g * x, b: g * y, c: this._divs(g) }; },
  _say(S, L) { return `${L[0]} ${S.a} ${L[1]} et ${S.b} ${L[2]}. On prépare des ${L[3]} identiques, sans reste.`; },
  a11() {
    const S = this._shared(), L = this._p(this.LOTS11);
    return this._num(`${this._say(S, L)} Combien ${StatKit._de(L[3])} peut-on préparer, au maximum ?`, S.g, [S.c[S.c.length - 2], Math.min(S.a, S.b), 2 * S.g, S.c.length], `${S.a} = ${S.g} × ${S.x} et ${S.b} = ${S.g} × ${S.y}. Aucun nombre plus grand que ${S.g} ne divise à la fois ${S.a} et ${S.b}.`, 'Cherche le plus grand diviseur commun.');
  },
  b11() {
    const S = this._shared([6, 8, 9, 10, 14, 15]), L = this._p(this.LOTS11), T = this._say(S, L), W = `On prépare ${S.g} ${L[3]}. Combien ${StatKit._de(L[1])} met-on dans chaque ${L[4]} ?`, D = this._list(S.c), wr = this._sets(S.a, S.b).filter(s => s.split(';').length <= 6), extra = [this._list([...S.c, 2 * S.g]), this._list(S.c.slice(0, -1))].filter(s => !wr.includes(s)), last = this._num(W, S.x, [S.y, S.a - S.g, S.x + 1, S.x - 1], `${S.a} = ${S.g} × ${S.x}`, `Partage ${S.a} en ${S.g}.`);
    return { ...last, prompt: `${T} ${W}`, write: undefined, long: T, subs: [
      this._step(`Quels sont tous les diviseurs communs à ${S.a} et ${S.b} ?`, D, [...wr, ...extra], `${S.c.join(', ').replace(/, (\d+)$/, ' et $1')} divisent ${S.a} et ${S.b}. Aucun autre nombre ne convient.`),
      this._stepNum(`Combien ${StatKit._de(L[3])} peut-on préparer, au maximum ?`, S.g, [S.c[S.c.length - 2], S.c.length, 2 * S.g], `Le plus grand diviseur commun est ${S.g}.`, 'Prends le plus grand diviseur commun.'),
      this._stepNum(W, S.x, [S.y, S.a - S.g, S.x + 1, S.x - 1], last.explain, last.write.note)] };
  },
  c11() {
    const S = this._shared(), L = this._p(this.LOTS11), k = this._p(S.c.filter(d => d > 2)), p = S.a / k, q = S.b / k, C = (u, v) => `${u} ${L[1]} et ${v} ${L[2]}`;
    return LitKit._q(`${this._say(S, L)} On prépare ${k} ${L[3]}. Que contient chaque ${L[4]} ?`, C(p, q), [C(q, p), C(p, S.b), C(p + 1, q), C(p, q + 1), C(p + 1, q + 1)], `${S.a} = ${k} × ${p} et ${S.b} = ${k} × ${q}`);
  },
  d11() {
    const S = this._shared(), L = this._p(this.LOTS11), one = [...this._divs(S.a), ...this._divs(S.b)].filter(d => !S.c.includes(d) && d < 40), v = this._p(one), [n, o] = S.a % v ? [S.a, L[1]] : [S.b, L[2]];
    return LitKit._q(`${this._say(S, L)} Quel nombre ${StatKit._de(L[3])} est impossible ?`, String(v), this._mix(S.c.slice(1)).slice(0, 3).concat(1).slice(0, 3).map(String), `${n} = ${v} × ${Math.floor(n / v)} + ${n % v} : il resterait des ${o}.`);
  },
  e11() {
    const S = this._shared([12, 15, 16, 18, 20]), L = this._p(this.LOTS11), i = this._p(S.c.map((_, j) => j).filter(j => j > 1 && j < S.c.length - 1 && S.c[j + 1] - S.c[j - 1] > 3)), v = S.c[i], lo = S.c[i - 1], hi = S.c[i + 1];
    return this._num(`${this._say(S, L)} On veut plus de ${lo} ${L[3]} et moins de ${hi}. Combien en prépare-t-on ?`, v, [S.g, S.c[i - 1], v + 1, v - 1].filter(x => !S.c.includes(x) || x === S.g || x === S.c[i - 1]), `Les diviseurs communs sont ${this._list(S.c)}. Seul ${v} convient.`, 'Cherche les diviseurs communs, puis choisis.');
  },

  // ---------- dv12 : quand se retrouvent-ils ? ----------
  // Deux durées a < b, retrouvailles au bout de m
  _meet(lo, hi) { if (!this._M) { this._M = []; for (let a = 6; a <= 45; a++) for (let b = a + 1; b <= 45; b++) { const m = this._lcm(a, b), g = this._gcd(a, b); if (b % a && g > 1 && m <= 180 && [a, b].every(x => x <= 12 || x % 5 === 0 || x % 6 === 0 || x % 4 === 0)) this._M.push([a, b, m]); } } return this._p(this._M.filter(x => x[2] >= lo && x[2] <= hi)); },
  WAIT: [
    { t: (a, b) => `Lina va à la piscine tous les ${a} jours, Noam tous les ${b} jours. Ils y sont ensemble aujourd’hui.`, u: 'jours', max: 15, q: 'Dans combien de jours s’y retrouveront-ils ?', again: 'Au bout de laquelle de ces durées s’y retrouveront-ils ?', cnt: (m, one) => `Ils s’y retrouvent ${m} jours plus tard. Combien de fois ${one ? 'Lina y est-elle retournée' : 'Noam y est-il retourné'}, ce jour-là compris ?` },
    { t: (a, b) => `Une guirlande rouge clignote toutes les ${a} secondes, une verte toutes les ${b} secondes. Elles clignotent ensemble.`, u: 'secondes', max: 45, q: 'Dans combien de secondes clignoteront-elles de nouveau ensemble ?', again: 'Au bout de laquelle de ces durées clignoteront-elles ensemble ?', cnt: (m, one) => `Elles clignotent de nouveau ensemble ${m} secondes plus tard. Combien de fois la guirlande ${one ? 'rouge' : 'verte'} a-t-elle clignoté depuis, cette fois comprise ?` },
    { t: (a, b) => `Un bus passe toutes les ${a} minutes, un tram toutes les ${b} minutes. Ils viennent de passer ensemble.`, u: 'minutes', max: 45, q: 'Dans combien de minutes passeront-ils de nouveau ensemble ?', again: 'Au bout de laquelle de ces durées passeront-ils ensemble ?', cnt: (m, one) => `Ils passent de nouveau ensemble ${m} minutes plus tard. Combien de fois le ${one ? 'bus' : 'tram'} est-il repassé, ce passage compris ?` },
    { t: (a, b) => `Un robot fait un tour en ${a} secondes, un autre en ${b} secondes. Ils partent ensemble du même point.`, u: 'secondes', max: 45, q: 'Au bout de combien de secondes seront-ils de nouveau ensemble au départ ?', again: 'Au bout de laquelle de ces durées seront-ils ensemble au départ ?', cnt: (m, one) => `Ils se retrouvent au départ ${m} secondes plus tard. Combien de tours le ${one ? 'premier' : 'second'} robot a-t-il faits ?` }
  ],
  _wait() { const S = this._p(this.WAIT); let x = this._meet(18, 180); for (let i = 0; i < 100 && x[1] > S.max; i++) x = this._meet(18, 180); return [S, ...x]; },
  _isBoth(a, b, m) { return `${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}`; },
  a12() {
    const [S, a, b, m] = this._wait();
    return this._num(`${S.t(a, b)} ${S.q}`, m, [a + b, a * b, 2 * m], `${m} est le plus petit multiple commun à ${a} et ${b}, autre que 0 : ${this._isBoth(a, b, m)}.`, `Teste les multiples de ${b}, dans l’ordre.`);
  },
  b12() {
    const [a, b, m] = this._meet(65, 180), H = this._int(8, 16), ask = 'À quelle heure partent-ils de nouveau ensemble ?', L = `Un car part toutes les ${a} minutes et un train toutes les ${b} minutes. Ils partent ensemble à ${H} h.`, dur = t => `${Math.floor(t / 60)} h${t % 60 ? ' ' + String(t % 60).padStart(2, '0') + ' min' : ''}`, hour = t => `${H + Math.floor(t / 60)} h${t % 60 ? ' ' + String(t % 60).padStart(2, '0') : ''}`, e = `${H} h + ${dur(m)} = ${hour(m)}`, few = (t, l) => [...new Set(l.filter(x => x !== t && x > 0))], wr = few(m, [a + b, m + 60, m - 60, m + 10, m + 20]).map(hour), last = LitKit._q('', hour(m), wr, e);
    return { ...last, prompt: `${L} ${ask}`, write: undefined, long: L, subs: [
      this._stepNum(`Quel est le plus petit multiple commun à ${a} et ${b}, autre que 0 ?`, m, [a * b, a + b, 2 * m], this._isBoth(a, b, m), `Teste les multiples de ${b}, dans l’ordre.`),
      this._step(`Convertis ${m} minutes.`, dur(m), few(m, [m >= 100 && m % 100 < 60 ? Math.floor(m / 100) * 60 + m % 100 : 0, m + 10, m + 60, m - 10 >= 60 ? m - 10 : 0, m + 20]).map(dur), m % 60 ? `${m} = 60 × ${Math.floor(m / 60)} + ${m % 60}` : `${m} = 60 × ${m / 60}`),
      this._step(ask, hour(m), wr, e)] };
  },
  c12() {
    const [S, a, b, m] = this._wait(), one = Math.random() < 0.5, d = one ? a : b;
    return this._num(`${S.t(a, b)} ${S.cnt(m, one)}`, m / d, [m / (one ? b : a), m / d + 1, m / d - 1], `${m} = ${d} × ${m / d}`, `Combien de fois ${d} dans ${m} ?`);
  },
  d12() {
    const [S, a, b, m] = this._wait(), v = this._int(1, 2) * m, one = (x, y) => this._p([1, 2, 3, 4, 5, 6, 7, 8].map(i => i * x).filter(t => t % y && t < v + 3 * x)), W = [one(a, b), one(b, a), a + b, v + 2, v + 1].filter(t => t % a || t % b);
    return LitKit._q(`${S.t(a, b)} ${S.again}`, `${v} ${S.u}`, W.map(x => `${x} ${S.u}`), this._isBoth(a, b, v));
  },
  e12() {
    const [a, b, m] = this._meet(18, 60), k = this._int(2, 5), T = k * m + this._int(1, m - 1), [t, u, ask] = this._p([[`Un phoque plonge toutes les ${a} minutes, un autre toutes les ${b} minutes. Ils plongent ensemble.`, 'minutes', 'plongeront-ils ensemble'], [`Une fontaine jaillit toutes les ${a} minutes, une autre toutes les ${b} minutes. Elles jaillissent ensemble.`, 'minutes', 'jailliront-elles ensemble']]);
    return this._num(`${t} Dans les ${T} ${u} suivantes, combien de fois ${ask} ?`, k, [k + 1, Math.floor(T / b), Math.floor(T / a), k - 1], `C’est toutes les ${m} ${u}, le plus petit multiple commun autre que 0. Et ${T} = ${m} × ${k} + ${T % m}.`, 'Cherche d’abord tous les combien cela arrive.');
  }
});
for (const kind of [8, 9, 10, 11, 12].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'div', make() { return DivKit.question(kind); } });
