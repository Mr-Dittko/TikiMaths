/* ===== 2 · DATA QUESTIONS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 6e, dv1 à dv4 (multiple ou diviseur, critères 2, 5 et 10, tous les diviseurs, division euclidienne). Aucun DOM. Notes : docs/contenu/multiples_diviseurs_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries et l'évaluation. Le chiffre est le numéro de la leçon.
   Avant la 4e, on ne parle pas de nombre premier. Critères de 2, 5 et 10 seulement en 6e : dans les tables, on cherche un produit. */
const DivKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _mix(a) { return LitKit._mix(a); },
  _v(v) { return AireKit._v(v); },   // 1 340
  _divs(n) { const l = []; for (let d = 1; d <= n; d++) if (n % d === 0) l.push(d); return l; },
  _list(l) { return l.map(v => this._v(v)).join(' ; '); },
  // Trois mauvaises réponses entières et différentes, prises dans l'ordre ; complétées par des nombres voisins
  _wrongs(v, list, min = 0) { const w = []; for (const x of [...list, v + 1, v - 1, v + 2, v - 2, v + 3, v + 4]) if (w.length < 3 && Number.isInteger(x) && x >= min && x !== v && !w.includes(x)) w.push(x); return w; },
  _num(prompt, val, wrongs, explain, note, unit = '') {
    const u = x => this._v(x) + (unit ? ' ' + unit : ''), q = LitKit._q(prompt, u(val), this._wrongs(val, wrongs).map(u), explain);
    q.write = { mode: 'num', target: String(val), show: u(val), pos: true, note, ...(unit ? { unit } : {}) }; return q;
  },
  _step(t, right, wrongs, e) { const q = LitKit._q('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },
  _stepNum(t, val, wrongs, e, note, unit) { const q = this._num('', val, wrongs, e, note, unit); return { t, choices: q.choices, right: q.answerIndex, e, write: q.write }; },

  // ---------- figures (format `geo` d'AireKit : l'écran ne fait que tracer) ----------
  _disc(x, y, r) { return `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`; },
  // Jetons en rangées égales : blocs [[rangées, jetons par rangée]] côte à côte ; `names` : texte sous chaque bloc
  dots(blocks, names = [], s = 20) {
    const els = [], gap = 34, rows = Math.max(...blocks.map(b => b[0])), H = rows * s + (names.length ? 26 : 6), full = blocks.reduce((t, b) => t + b[1] * s, 0) + gap * (blocks.length - 1), W = Math.max(280, full + 12); let x = (W - full) / 2;
    blocks.forEach(([r, c], i) => {
      for (let j = 0; j < r; j++) for (let k = 0; k < c; k++) els.push({ c: 'gp', d: this._disc(x + (k + 0.5) * s, 3 + (j + 0.5) * s, s * 0.36) });
      if (names[i]) els.push({ t: names[i].replace(/ /g, '\u00a0'), x: x + c * s / 2, y: 3 + r * s + 17, a: 'middle' });
      x += c * s + gap;
    });
    return { m: 'draw', geo: { W, H, els, dots: blocks, alt: `Jetons rangés. ${blocks.map(([r, c]) => `${r} rangée${r > 1 ? 's' : ''} de ${c}`).join(' ; ')}.` } };
  },
  // Multiples de `a` sur une ligne, de k0 × a à k1 × a ; `n` : nombre à situer
  band(a, k0, k1, n) {
    const W = 290, x0 = 26, x1 = W - 26, X = v => Math.round((x0 + (v - a * k0) / (a * (k1 - k0)) * (x1 - x0)) * 10) / 10, y = 44, els = [{ c: 'gk', d: `M8 ${y}L${W - 8} ${y}` }];
    for (let k = k0; k <= k1; k++) els.push({ c: 'gk', d: `M${X(a * k)} ${y - 7}L${X(a * k)} ${y + 7}` }, { t: String(a * k), x: X(a * k), y: y + 26, a: 'middle' });
    els.push({ c: 'go', d: this._disc(X(n), y, 5) }, { t: String(n), x: X(n), y: y - 14, a: 'middle', c: 'gv' });
    return { m: 'draw', geo: { W, H: 76, els, alt: `Ligne graduée avec les multiples de ${a}, de ${a * k0} à ${a * k1}. Le nombre ${n} y est placé.` } };
  },
  // Division posée : dividende à gauche, diviseur et quotient à droite, restes successifs
  long(N, d) {
    const S = String(N), cw = 15, x0 = 78, right = x0 + S.length * cw, bar = right + 14, els = [], put = (s, end, y, c) => [...String(s)].forEach((ch, i, l) => els.push({ t: ch, x: x0 + (end - l.length + i + 0.5) * cw, y, a: 'middle', ...(c ? { c } : {}) }));
    let i = 1, cur = +S.slice(0, 1); while (cur < d && i < S.length) cur = +S.slice(0, ++i);
    put(S, S.length, 22); let y = 22; const parts = [];
    for (;;) { const q = Math.floor(cur / d), r = cur - q * d; parts.push([cur, q, r]); y += 22; if (i >= S.length) { put(r, i, y, 'gv'); break; } cur = r * 10 + +S[i]; i++; put(cur, i, y); }
    els.push({ c: 'gk', d: `M${bar} 6L${bar} ${y + 4}` }, { c: 'gk', d: `M${bar} 30L${bar + 62} 30` }, { t: String(d), x: bar + 12, y: 22, a: 'start' }, { t: String(Math.floor(N / d)), x: bar + 12, y: 49, a: 'start', c: 'gv' });
    return { m: 'draw', geo: { W: 250, H: y + 8, els, parts, alt: `Division posée de ${N} par ${d}. Quotient : ${Math.floor(N / d)}. Reste : ${N % d}.` } };
  },

  // ---------- dv1 : multiple ou diviseur ? ----------
  // Un nombre qui n'est pas dans la table de a, avec ce qui l'entoure
  _between(a, k0, k1) { const k = this._int(k0, k1), r = this._int(1, a - 1); return { k, r, lo: a * k, hi: a * (k + 1), n: a * k + r }; },
  a1() {
    const a = this._int(4, 9), up = Math.random() < 0.5, { k, r, lo, hi, n } = this._between(a, 3, 8), v = up ? hi : lo, w = up ? lo : hi;
    return this._num(up ? `Quel est le plus petit multiple de ${a} plus grand que ${n} ?` : `Quel est le plus grand multiple de ${a} plus petit que ${n} ?`, v, [w, up ? n + a : n - a, up ? n + 1 : n - 1, up ? hi + a : lo - a],
      `Dans la table de ${a}, on lit ${a} × ${k} = ${lo}, puis ${a} × ${k + 1} = ${hi}. Le nombre ${n} est entre les deux.`, `Récite la table de ${a}.`);
  },
  // Objets rangés par paquets : [début, objet, un paquet, « de plus »]
  PACKS: [
    { t: (n, a) => `Lou a ${n} images. Elle les colle par pages de ${a}.`, o: 'images', p: 'une page de plus', as: [6, 8, 9] },
    { t: (n, a) => `Un éleveur a ${n} œufs. Il les range par boîtes de ${a}.`, o: 'œufs', p: 'une boîte de plus', as: [6] },
    { t: (n, a) => `Un club a ${n} joueurs. Il forme des équipes de ${a}.`, o: 'joueurs', p: 'une équipe de plus', as: [5, 6, 7, 9] },
    { t: (n, a) => `Sam a ${n} perles. Il faut ${a} perles pour un bracelet.`, o: 'perles', p: 'un bracelet de plus', as: [7, 8, 9] },
    { t: (n, a) => `Un pépiniériste a ${n} salades. Il les plante par rangs de ${a}.`, o: 'salades', p: 'un rang de plus', as: [6, 7, 8] }
  ],
  b1() {
    const P = this._p(this.PACKS), a = this._p(P.as); let x; do x = this._between(a, 3, 9); while (x.r === a / 2);
    const { k, r, lo, hi, n } = x, W = `Combien ${StatKit._de(P.o)} manque-t-il pour faire ${P.p} ?`, last = this._num(W, a - r, [r, a, a + r], `${hi} − ${n} = ${a - r}`, `Le multiple suivant est ${hi}.`);
    return { ...last, prompt: `${P.t(n, a)} ${W}`, write: undefined, long: P.t(n, a), subs: [
      this._stepNum(`Quel est le plus grand multiple de ${a} qui ne dépasse pas ${n} ?`, lo, [hi, n - a, n - 1], `${a} × ${k} = ${lo}, et ${a} × ${k + 1} = ${hi} dépasse ${n}.`, `Récite la table de ${a}.`),
      this._stepNum(`Combien ${StatKit._de(P.o)} reste-t-il alors ?`, r, [a - r, a, k], `${n} − ${lo} = ${r}`, `Soustrais ${lo} de ${n}.`),
      this._stepNum(W, a - r, [r, a, a + r], last.explain, last.write.note)] };
  },
  // Quelle phrase est vraie ? Une seule relation est dite dans le bon sens
  c1() {
    const a = this._int(3, 9), k = this._p([4, 6, 7, 8, 9, 11, 12].filter(x => x !== a)), n = a * k, z = this._p([4, 5, 6, 7, 8, 9].filter(x => n % x)), R = this._p([0, 1, 2]);
    const yes = [`${n} est un multiple de ${a}`, `${a} est un diviseur de ${n}`, `${n} est divisible par ${a}`][R], no = [`${a} est un multiple de ${n}`, `${n} est un diviseur de ${a}`, R === 1 ? `${z} est un diviseur de ${n}` : `${n} est un multiple de ${z}`];
    return LitKit._q(`On sait que ${n} = ${a} × ${k}. Quelle phrase est vraie ?`, yes, no, `${a} × ${k} = ${n} : ${n} est dans la table de ${a}.`);
  },
  d1() {
    const a = this._int(3, 9), k = this._int(4, 12), n = a * k, W = this._mix([n - 1, n + 1, n + 2, n - 2, 10 * this._int(2, 8) + a, n + 10]).filter(x => x > 0 && x % a);
    return LitKit._q(`Quel nombre est un multiple de ${a} ?`, String(n), [...new Set(W)], `${n} = ${a} × ${k}`);
  },
  e1() {
    const n = this._p([24, 27, 28, 32, 35, 36, 40, 42, 45, 48, 49, 54, 56, 63, 64, 72, 81]), D = [2, 3, 4, 5, 6, 7, 8, 9], a = this._p(D.filter(d => n % d === 0 && d > 2)), W = this._mix(D.filter(d => n % d)), big = 2 * n;
    return LitKit._q(`Quel nombre est un diviseur de ${n} ?`, String(a), [String(big), ...W], `${n} = ${a} × ${n / a}`);
  },

  // ---------- dv2 : divisible par 2, par 5, par 10 ----------
  // Nombre de trois ou quatre chiffres, avec un chiffre des unités imposé ; les autres chiffres sont des pièges (0, 2 ou 5)
  _with(u) { const h = Math.random() < 0.5 ? this._int(1, 9) : 10 * this._int(1, 6) + this._int(0, 9); return 100 * h + 10 * this._p([0, 2, 5, 5, 3, 7, 8]) + u; },
  a2() {
    const d = this._p([2, 5, 10]), ok = { 2: [0, 2, 4, 6, 8], 5: [0, 5], 10: [0] }[d], no = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !ok.includes(x)), u = this._p(ok), n = this._with(u);
    const w = d === 10 ? [5, 2, 1] : d === 5 ? [2, 1, 8] : this._mix(no).slice(0, 3), W = w.map(x => { let y; do y = this._with(x); while (y === n); return this._v(y); });
    return LitKit._q(`Quel nombre est divisible par ${d} ?`, this._v(n), W, `Le chiffre des unités de ${this._v(n)} est ${u}.`);
  },
  // Chiffre des unités effacé : deux indices
  CLUES: [
    { s: 'divisible par 5 et impair', one: 'par 5', set: '0 ou 5', bad: ['5 seulement', '0 seulement', '0, 2, 4, 6 ou 8'], t: 'Il est aussi impair.', u: 5, e: '0 est un chiffre pair, 5 est un chiffre impair.' },
    { s: 'divisible par 5 et pair', one: 'par 5', set: '0 ou 5', bad: ['5 seulement', '0 seulement', '0, 2, 4, 6 ou 8'], t: 'Il est aussi pair.', u: 0, e: '0 est un chiffre pair, 5 est un chiffre impair.' },
    { s: 'divisible par 5, mais pas par 10', one: 'par 5', set: '0 ou 5', bad: ['5 seulement', '0 seulement', '0, 2, 4, 6 ou 8'], t: 'Il n’est pas divisible par 10.', u: 5, e: 'Avec le chiffre 0, il serait divisible par 10.' },
    { s: 'divisible par 2 et par 5', one: 'par 2', set: '0, 2, 4, 6 ou 8', bad: ['2 seulement', '0 ou 5', '1, 3, 5, 7 ou 9'], t: 'Il est aussi divisible par 5.', u: 0, e: 'Pour 5, le chiffre des unités est 0 ou 5. Le seul chiffre commun est 0.' }
  ],
  HIDE: ['Un stade compte ■ places.', 'Une usine a fabriqué ■ vélos.', 'Une île compte ■ habitants.', 'Un livre rare coûte ■ euros.', 'Une forêt compte ■ pins.'],
  b2() {
    const C = this._p(this.CLUES), h = this._int(11, 98) * 10 + this._int(1, 9), v = this._v(h * 10 + C.u), say = this._p(this.HIDE).replace('■', `${this._v(h * 10).slice(0, -1)}■`), L = `${say} Le chiffre des unités est effacé. Ce nombre est ${C.s}.`;
    const last = this._num('Quel est ce nombre ?', h * 10 + C.u, [h * 10 + 5 - C.u, h * 10 + 2, h, h * 10 + 8], `Le chiffre des unités est ${C.u} : le nombre est ${v}.`, 'Remets le chiffre trouvé à sa place.');
    return { ...last, prompt: `${L} Quel est ce nombre ?`, write: undefined, long: L, subs: [
      this._step(`Le nombre est divisible ${C.one}. Quels sont les chiffres possibles ?`, C.set, C.bad, C.one === 'par 5' ? 'Un nombre divisible par 5 se termine par 0 ou par 5.' : 'Un nombre divisible par 2 se termine par 0, 2, 4, 6 ou 8.'),
      this._stepNum(`${C.t} Quel est le chiffre effacé ?`, C.u, [5 - C.u, 2, 8], C.e, 'Utilise les deux indices.'),
      this._stepNum('Quel est ce nombre ?', h * 10 + C.u, [h * 10 + 5 - C.u, h * 10 + 2, h, h * 10 + 8], last.explain, 'Remets le chiffre trouvé à sa place.')] };
  },
  c2() {
    const A = ['Par 2 seulement', 'Par 5 seulement', 'Par 2, par 5 et par 10', 'Par aucun des trois'], k = this._int(0, 3), u = this._p([[2, 4, 6, 8], [5], [0], [1, 3, 7, 9]][k]), n = this._v(this._with(u));
    return LitKit._q(`Parmi 2, 5 et 10, par quels nombres ${n} est-il divisible ?`, A[k], A.filter((_, i) => i !== k), `Le chiffre des unités est ${u}${[' : seul le critère de 2 est vérifié', ' : seul le critère de 5 est vérifié', ' : les trois critères sont vérifiés', ' : aucun critère n’est vérifié'][k]}.`);
  },
  // Compléter jusqu'au multiple de 5 ou de 10 suivant
  LOTS: [['Un libraire a', 'cahiers', 'Il veut faire des lots de'], ['Une cantine a', 'compotes', 'Elle veut faire des plateaux de'], ['Un maçon a', 'briques', 'Il veut faire des piles de'], ['Un club a', 'balles', 'Il veut remplir des tubes de'], ['Une fermière a', 'melons', 'Elle veut remplir des caisses de']],
  d2() {
    const d = this._p([5, 10]), [a, o, b] = this._p(this.LOTS), u = this._p([1, 2, 3, 4, 6, 7, 8, 9]), n = this._with(u), v = d - u % d;
    return this._num(`${a} ${this._v(n)} ${o}. ${b} ${d}, sans reste. Combien ${StatKit._de(o)} doit-on ajouter, au minimum ?`, v, [u % d, d === 5 ? 10 - u : v + 5, d], `Après ${this._v(n)}, le premier nombre qui se termine par ${d === 5 ? '0 ou 5' : '0'} est ${this._v(n + v)}.`, 'Regarde le chiffre des unités.');
  },
  e2() {
    const u = this._p([2, 4, 6, 8, 5, 5, 0, 0]), n = this._v(this._with(u)), two = u % 2 === 0, five = u % 5 === 0, S = [['Il est divisible par 2, mais pas par 5', two && !five], ['Il est divisible par 5, mais pas par 2', five && !two], ['Il est divisible par 10', two && five], ['Il n’est divisible ni par 2, ni par 5', !two && !five]];
    return LitKit._q(`Quelle phrase est vraie pour le nombre ${n} ?`, S.find(s => s[1])[0], S.filter(s => !s[1]).map(s => s[0]), `Le chiffre des unités est ${u}.`);
  },

  // ---------- dv3 : trouver tous les diviseurs (nombres jusqu'à 30) ----------
  FULL: [12, 16, 18, 20, 24, 28, 30],
  _pairs(n) { return this._divs(n).filter(d => d * d <= n).map(d => `${d} × ${n / d}`); },
  a3() {
    const n = this._p([...this.FULL, ...this.FULL, 8, 10, 14, 15, 21, 22, 26, 27]), D = this._divs(n), i = this._int(D.length > 4 ? 2 : 1, D.length - 2), v = D[i], near = Array.from({ length: n - 2 }, (_, j) => j + 2).filter(x => n % x).sort((a, b) => Math.abs(a - v) - Math.abs(b - v));
    return this._num(`Voici tous les diviseurs de ${n}, sauf un : ${D.map((d, j) => (j === i ? '■' : d)).join(' ; ')}. Quel nombre manque ?`, v, near, v * v === n ? `${v} × ${v} = ${n}` : `${n / v} × ${v} = ${n} : les diviseurs vont par deux.`, `Cherche un produit égal à ${n}.`);
  },
  ROWS: [['Un jardinier plante', 'tulipes', 'en rangs égaux'], ['Une pâtissière pose', 'choux', 'en rangées égales'], ['Un régisseur installe', 'chaises', 'en rangées égales'], ['Lila colle', 'gommettes', 'en lignes égales'], ['Un joueur aligne', 'cartes', 'en lignes égales']],
  b3() {
    const n = this._p([12, 18, 20, 28, 30, 24]), [a, o, r] = this._p(this.ROWS), D = this._divs(n), P = D.filter(d => d > 1 && d * d < n), x = P[0], y = P[P.length - 1], L = `${a} ${n} ${o} ${r}. On cherche tous les diviseurs de ${n}.`;
    const last = this._num(`Combien de diviseurs ${n} a-t-il ?`, D.length, [D.length - 2, D.length / 2, D.length - 1, D.length + 2], `Les produits sont ${this._pairs(n).join(', ')}. Les diviseurs sont ${this._list(D)}.`, 'Compte aussi 1 et le nombre lui-même.');
    return { ...last, prompt: `${L} Combien ${n} a-t-il de diviseurs ?`, write: undefined, long: L, subs: [
      this._stepNum(`Complète : ${x} × ■ = ${n}.`, n / x, [n - x, n / x + 2, n / x - 1], `${x} × ${n / x} = ${n}`, `Combien de fois ${x} dans ${n} ?`),
      this._stepNum(`Complète : ${y} × ■ = ${n}.`, n / y, [n - y, n / y + 1, n / y - 1], `${y} × ${n / y} = ${n}`, `Combien de fois ${y} dans ${n} ?`),
      this._stepNum(`Combien ${n} a-t-il de diviseurs ?`, D.length, [D.length - 2, D.length / 2, D.length - 1, D.length + 2], last.explain, 'Compte aussi 1 et le nombre lui-même.')] };
  },
  c3() {
    const n = this._p([10, 12, 14, 15, 16, 18, 20, 21, 22, 27, 28]), D = this._divs(n), z = this._p([3, 4, 5, 6, 7, 8, 9].filter(x => x < n && n % x)), more = [...D, z].sort((a, b) => a - b), cut = D.filter(d => d > 1 && d < n), j = this._int(0, cut.length - 1);
    return LitKit._q(`Quelle liste donne tous les diviseurs de ${n} ?`, this._list(D), [this._list(cut), this._list(D.filter(d => d !== cut[j])), this._list(more)], `Les produits égaux à ${n} sont ${this._pairs(n).join(', ')}.`);
  },
  d3() {
    const n = this._p(this.FULL), [a, o, r] = this._p(this.ROWS), D = this._divs(n).filter(d => d > 1 && d < n), z = this._p([3, 4, 5, 6, 7, 8, 9, 10].filter(x => n % x)), ok = this._mix(D).slice(0, 3), word = r.includes('rangs') ? 'rangs' : r.includes('lignes') ? 'lignes' : 'rangées';
    return LitKit._q(`${a} ${n} ${o} ${r}. Quel nombre de ${word} est impossible ?`, String(z), ok.map(String), `${n} n’est pas un multiple de ${z}.`);
  },
  e3() {
    const n = this._p([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 13, 17, 19, 23]), D = this._divs(n), c = D.length;
    return this._num(`Combien ${n} a-t-il de diviseurs ?`, c, [c - 2, c - 1, c + 1, c + 2].filter(x => x > 0), `Les diviseurs de ${n} sont ${this._list(D)}.`, 'Compte aussi 1 et le nombre lui-même.');
  },

  // ---------- dv4 : la division euclidienne ----------
  _eu(d0, d1, q0, q1) { const d = this._int(d0, d1), q = this._int(q0, q1), r = this._int(1, d - 1); return { d, q, r, n: d * q + r }; },
  _eg(x) { return `${this._v(x.n)} = ${x.d} × ${x.q} + ${x.r}`; },
  a4() {
    let x; do x = Math.random() < 0.5 ? this._eu(6, 9, 12, 60) : this._eu(11, 25, 6, 19); while (x.q === x.r || x.q === x.d || x.r === x.d - x.r);
    const rest = Math.random() < 0.5, { d, q, r, n } = x;
    return this._num(`Quel est le ${rest ? 'reste' : 'quotient'} de la division euclidienne de ${this._v(n)} par ${d} ?`, rest ? r : q, rest ? [r + d, d - r, q] : [r, q + 1, q - 1], `${this._eg(x)}, et ${r} < ${d}.`, 'Pose la division sur une feuille.');
  },
  SHARE: [
    { t: (n, d) => `Un fleuriste a ${n} roses. Il fait des bouquets de ${d}.`, o: 'roses', p: 'bouquets complets', d: [12, 20] },
    { t: (n, d) => `Une usine a ${n} savons. Elle les met par cartons de ${d}.`, o: 'savons', p: 'cartons pleins', d: [14, 25] },
    { t: (n, d) => `Un photographe a ${n} photos. Il les range par pochettes de ${d}.`, o: 'photos', p: 'pochettes pleines', d: [15, 24] },
    { t: (n, d) => `Un artisan a ${n} cm de ruban. Il coupe des morceaux de ${d} cm.`, o: 'cm', p: 'morceaux entiers', d: [13, 25] },
    { t: (n, d) => `Une bibliothèque reçoit ${n} livres. On les range par étagères de ${d}.`, o: 'livres', p: 'étagères pleines', d: [16, 24] }
  ],
  b4() {
    const S = this._p(this.SHARE); let x; do x = this._eu(S.d[0], S.d[1], 7, 19); while (x.r === x.d - x.r || x.r === x.q || x.d === x.q);
    const { d, q, r, n } = x, cm = S.o === 'cm', o = cm ? 'centimètres' : S.o, W = `Combien ${StatKit._de(o)} reste-t-il à la fin ?`, last = this._num(W, r, [r + d, d - r, q], `${this._v(n)} − ${this._v(d * q)} = ${r}, donc ${this._eg(x)}.`, 'Le reste est plus petit que le diviseur.');
    return { ...last, prompt: `${S.t(this._v(n), d)} ${W}`, write: undefined, long: S.t(this._v(n), d), subs: [
      this._stepNum(`Combien ${StatKit._de(S.p)} obtient-on ?`, q, [q + 1, q - 1, r], `${d} × ${q} = ${this._v(d * q)}, et ${d} × ${q + 1} = ${this._v(d * (q + 1))} dépasse ${this._v(n)}.`, 'Pose la division sur une feuille.'),
      this._stepNum(`Combien ${StatKit._de(o)} a-t-on utilisé${cm ? 's' : /roses|photos/.test(o) ? 'es' : 's'} ?`, d * q, [d * (q + 1), d * q - 10, d * q + 10, n], `${d} × ${q} = ${this._v(d * q)}`, `Multiplie ${d} par ${q}.`),
      this._stepNum(W, r, [r + d, d - r, q], last.explain, last.write.note)] };
  },
  // Une égalité vraie dont le reste est trop grand n'est pas la division euclidienne
  c4() {
    const x = Math.random() < 0.5 ? this._eu(6, 9, 11, 16) : this._eu(11, 25, 4, 9), { d, q, r, n } = x, E = (a, b) => `${n} = ${d} × ${a} + ${b}`;
    return LitKit._q(`Quelle égalité correspond à la division euclidienne de ${n} par ${d} ?`, E(q, r), [E(q - 1, r + d), E(q + 1, r), E(q, r < d - 1 ? r + 1 : r - 1)], `${d} × ${q} + ${r} = ${n}, et le reste est plus petit que le diviseur : ${r} < ${d}.`);
  },
  d4() {
    let x; do x = this._eu(11, 25, 3, 9); while (x.r < 2 || x.q === x.d); const { d, q, r, n } = x;
    return this._num(`Dans une division euclidienne, le diviseur est ${d}, le quotient est ${q} et le reste est ${r}. Quel est le dividende ?`, n, [d * q, d * q - r, d + q + r, q * r + d], `${d} × ${q} + ${r} = ${n}`, 'Multiplie, puis ajoute le reste.');
  },
  e4() {
    const d = this._int(5, 30), v = this._p([d, d, d + 1, d + 2, d + 5]), W = this._mix([d - 1, 0, 1, Math.floor(d / 2), d - 2].filter((x, i, l) => x < d && l.indexOf(x) === i)).slice(0, 2);
    return LitKit._q(`Quel nombre ne peut pas être le reste d’une division euclidienne par ${d} ?`, String(v), [...new Set([...(W.includes(d - 1) ? [] : [d - 1]), ...W, 2, 3])].filter(x => x < d).map(String), `Le reste est toujours plus petit que ${d}.`);
  },

  // ---------- mise au propre ----------
  tie(s) { return AireKit.tie(s).replace(/(\d) (?=(?:roses|savons|photos|images|œufs|joueurs|perles|salades|cahiers|compotes|briques|balles|melons|biscuits|coquillages|chaises|tulipes|choux|gommettes|cartes|bouquets|jours|secondes|affiches|cartons|pavés|spectateurs|yaourts|poireaux|navets|radis|cahiers|plots|quiches|tartes|plateaux|sacs|dents|tours|exercices|tour|carnets|équipes|paniers|filles|garçons|tulipes|chaises|colis|jeux|kiwis|bénévoles|stylos|truffes|nougats|jus|gâteaux|bulbes|rosiers|badges|trousses|coffrets|gouters|massifs|pochettes|BD|romans|macarons|éclairs|adultes|enfants|places|feuilles|diviseurs|roses|lys|groupes|lots|bonbons|minutes|min|billes|dattes|euros|habitants|places|vélos|pins|centimètres|dizaines|unités|rangées|rangs|lignes|passagers|invités|livres|touristes|caramels|élèves|personnes|pommes|feutres|gommes|cerceaux|dessins|saucisses|pains|assiettes|gobelets|enveloppes|vis|écrous|crayons|€|bus|boîtes|tables|étagères|barques|billets|morceaux|sachets)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(\d) ([÷<>]) (?=\d)/g, '$1\u00a0$2\u00a0').replace(/(×\u00a0[\d■]+) ([+]) (?=\d)/g, '$1\u00a0$2\u00a0').replace(/([²³⁴-⁹]) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/([\d■]) ;/g, '$1\u00a0;').replace(/ ■/g, '\u00a0■').replace(/(^|[ (>])(est|dans|table de|divisible par|multiple de|diviseur de) (?=\d)/g, '$1$2\u00a0'); },
  // Une longue liste passe à la ligne entre deux nombres, jamais au milieu d'un nombre
  list(t) { return FoncKit.tight(t).replace(/;\u00a0/g, '; '); },
  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => this.list(T(t));
    if (!q.write) delete q.write;
    q.key = `DV:${q.prompt}${q.figure && (q.figure.geo.tree || q.figure.geo.gears) ? q.figure.geo.alt : ''}${q.write || q.subs ? '' : [...q.choices].sort().join('/')}`;
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    return q;
  }
};
for (const kind of [1, 2, 3, 4].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'div', make() { return DivKit.question(kind); } });
