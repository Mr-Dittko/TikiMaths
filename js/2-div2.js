/* ===== 2 · DATA QUESTIONS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 6e, dv5 à dv7 (quotient ou quotient + 1, diviseurs communs, multiples communs). Aucun DOM. Complète DivKit (2-div.js). Notes : docs/contenu/multiples_diviseurs_lot2.md ===== */
Object.assign(DivKit, {
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  _lcm(a, b) { return a * b / this._gcd(a, b); },
  _common(a, b) { return this._divs(this._gcd(a, b)); },

  // ---------- figures ----------
  // n jetons rangés par lignes de d : la dernière ligne montre ses places vides
  fill(n, d, s = 22) {
    const rows = Math.ceil(n / d), W = Math.max(280, d * s + 12), x0 = (W - d * s) / 2, els = [];
    for (let i = 0; i < rows * d; i++) els.push({ c: i < n ? 'cu cs' : 'gp on', d: this._disc(x0 + (i % d + 0.5) * s, 3 + (Math.floor(i / d) + 0.5) * s, s * 0.36) });
    return { m: 'draw', geo: { W, H: rows * s + 6, els, fill: [n, d], alt: `${n} jetons par lignes de ${d}. ${Math.floor(n / d)} lignes sont pleines, la dernière compte ${n % d} jetons.` } };
  },
  // Deux bulles qui se croisent : les diviseurs communs sont au milieu
  bubbles(a, b) {
    const c = this._common(a, b), A = this._divs(a).filter(d => !c.includes(d)), B = this._divs(b).filter(d => !c.includes(d)), H = 128, oval = (x, r) => `M${x - r} 76a${r} 48 0 1 0 ${2 * r} 0a${r} 48 0 1 0 ${-2 * r} 0z`, els = [{ c: 'gk', d: oval(103, 89) }, { c: 'gk', d: oval(187, 89) }];
    const put = (l, x, cl) => l.forEach((v, i) => els.push({ t: String(v), x: x + (l.length > 2 ? (i % 2 ? 15 : -15) : 0), y: 82 + (l.length > 2 ? (Math.floor(i / 2) - (Math.ceil(l.length / 2) - 1) / 2) * 24 : (i - (l.length - 1) / 2) * 24), a: 'middle', ...(cl ? { c: cl } : {}) }));
    put(A, 56); put(c, 145, 'gv'); put(B, 234);
    els.push({ t: `Diviseurs de\u00a0${a}`, x: 4, y: 16, a: 'start' }, { t: `Diviseurs de\u00a0${b}`, x: 286, y: 16, a: 'end' });
    return { m: 'draw', geo: { W: 290, H, els, sets: [A, c, B], alt: `Deux bulles qui se croisent. À gauche, diviseurs de ${a} seulement : ${A.join(', ')}. Au milieu, diviseurs communs : ${c.join(', ')}. À droite, diviseurs de ${b} seulement : ${B.join(', ')}.` } };
  },
  // Deux lignes de temps : multiples de a en haut, multiples de b en bas, rencontres reliées
  beats(a, b, end) {
    const W = 290, X = v => Math.round((18 + v / end * (W - 40)) * 10) / 10, els = [], both = [];
    for (const [k, y, ty] of [[a, 34, 20], [b, 74, 100]]) { els.push({ c: 'gk', d: `M${X(0)} ${y}L${X(end)} ${y}` }); for (let v = 0; v <= end; v += k) { const m = v % a === 0 && v % b === 0; els.push({ c: 'go', d: this._disc(X(v), y, m ? 5.5 : 3.5) }, { t: String(v), x: X(v), y: ty, a: 'middle', ...(m ? { c: 'gv' } : {}) }); if (m && k === a) both.push(v); } }
    both.forEach(v => els.push({ c: 'gl', d: `M${X(v)} 34L${X(v)} 74` }));
    return { m: 'draw', geo: { W, H: 106, els, both, alt: `Deux lignes graduées. En haut, les multiples de ${a}. En bas, les multiples de ${b}. Nombres communs jusqu’à ${end} : ${both.join(', ')}.` } };
  },

  // ---------- dv5 : quotient ou quotient + 1 ? ----------
  // Tout doit entrer : un contenant de plus pour le reste
  UP: [
    { t: (n, d) => `${n} passagers montent dans des bus de ${d} places.`, o: 'passagers', one: 'un bus', all: 'Combien de bus faut-il ?', full: 'Combien de bus sont pleins ?', last: 'Combien de passagers y a-t-il dans le dernier bus ?', cap: 'Combien de places y a-t-il dans un bus ?', free: 'Combien de places sont libres dans le dernier bus ?', ds: [38, 42, 45, 52], q: [4, 12] },
    { t: (n, d) => `Une ferme range ${n} œufs dans des boîtes de ${d}.`, o: 'œufs', one: 'une boîte', all: 'Combien de boîtes faut-il ?', full: 'Combien de boîtes sont pleines ?', last: 'Combien d’œufs y a-t-il dans la dernière boîte ?', cap: 'Combien d’œufs y a-t-il dans une boîte pleine ?', free: 'Combien de places sont libres dans la dernière boîte ?', ds: [6, 10, 12], q: [11, 25] },
    { t: (n, d) => `${n} invités s’installent à des tables de ${d} places.`, o: 'invités', one: 'une table', all: 'Combien de tables faut-il ?', full: 'Combien de tables sont pleines ?', last: 'Combien d’invités y a-t-il à la dernière table ?', cap: 'Combien de places y a-t-il à une table ?', free: 'Combien de places sont libres à la dernière table ?', ds: [8, 10, 12], q: [9, 22] },
    { t: (n, d) => `On range ${n} livres sur des étagères de ${d} livres.`, o: 'livres', one: 'une étagère', all: 'Combien d’étagères faut-il ?', full: 'Combien d’étagères sont pleines ?', last: 'Combien de livres y a-t-il sur la dernière étagère ?', cap: 'Combien de livres y a-t-il sur une étagère pleine ?', free: 'Combien de places sont libres sur la dernière étagère ?', ds: [16, 18, 22, 24], q: [5, 14] },
    { t: (n, d) => `${n} touristes traversent un lac dans des barques de ${d} places.`, o: 'touristes', one: 'une barque', all: 'Combien de barques faut-il ?', full: 'Combien de barques sont pleines ?', last: 'Combien de touristes y a-t-il dans la dernière barque ?', cap: 'Combien de places y a-t-il dans une barque ?', free: 'Combien de places sont libres dans la dernière barque ?', ds: [8, 9, 15], q: [7, 16] }
  ],
  // Seuls les lots complets comptent
  DOWN: [
    { t: (n, d) => `Nina a ${n} €. Un billet de manège coûte ${d} €.`, ask: 'Combien de billets peut-elle acheter ?', o: '€', left: r => `Il reste ${r} €`, one: 'un billet', ds: [4, 6, 7], q: [6, 14] },
    { t: (n, d) => `Un menuisier a une baguette de ${n} cm. Il coupe des morceaux de ${d} cm.`, ask: 'Combien de morceaux entiers obtient-il ?', o: 'centimètres', left: r => `Il reste ${r} cm`, one: 'un morceau', ds: [15, 18, 24, 35], q: [4, 12] },
    { t: (n, d) => `Un confiseur a ${n} caramels. Un sachet plein contient ${d} caramels.`, ask: 'Combien de sachets pleins obtient-il ?', o: 'caramels', left: r => `Il reste ${r} caramel${r > 1 ? 's' : ''}`, one: 'un sachet', ds: [12, 15, 25], q: [7, 16] },
    { t: (n, d) => `Un club a ${n} joueurs. Une équipe compte ${d} joueurs.`, ask: 'Combien d’équipes complètes peut-il former ?', o: 'joueurs', left: r => `Il reste ${r} joueur${r > 1 ? 's' : ''}`, one: 'une équipe', ds: [5, 7, 11, 15], q: [6, 13] }
  ],
  // Division du problème : toutes les valeurs utiles sont différentes
  _case(S) { const d = this._p(S.ds); for (let i = 0; i < 200; i++) { const q = this._int(...S.q), r = this._int(1, d - 1); if (new Set([q, q + 1, r, d]).size === 4 && r !== d - r) return { d, q, r, n: d * q + r }; } return { d, q: S.q[0] + d, r: 1, n: d * (S.q[0] + d) + 1 }; },
  _prob() {
    const up = Math.random() < 0.5, S = this._p(up ? this.UP : this.DOWN), x = this._case(S), { d, q, r } = x, left = up ? `Il reste ${r} ${S.o.replace(/s$/, r > 1 ? 's' : '')}` : S.left(r);
    return { S, x, up, text: S.t(this._v(x.n), d), ask: up ? S.all : S.ask, v: up ? q + 1 : q, w: up ? q : q + 1, why: up ? `${left} : il faut ${S.one} de plus.` : `${left} : ce n’est pas assez pour ${S.one} de plus.` };
  },
  a5() { const { x, text, ask, v, w, why } = this._prob(); return this._num(`${text} ${ask}`, v, [w, x.r, v + 2], `${this._eg(x)}. ${why}`, 'Relis la question : que devient le reste ?'); },
  b5() {
    const { S, x, text, ask, v, w, why } = this._prob(), { d, q, r, n } = x, last = this._num(ask, v, [w, r, v + 2], why, 'Que devient le reste ?'), N = this._v(n);
    return { ...last, prompt: `${text} ${ask}`, write: undefined, long: text, subs: [
      this._stepNum(`Quel est le quotient de la division euclidienne de ${N} par ${d} ?`, q, [q + 1, r, q - 1], `${d} × ${q} = ${this._v(d * q)}, et ${d} × ${q + 1} = ${this._v(d * (q + 1))} dépasse ${N}.`, `Combien de fois ${d} dans ${N} ?`),
      this._stepNum('Quel est le reste ?', r, [d - r, r + 1, q], `${N} − ${this._v(d * q)} = ${r}`, `Soustrais ${this._v(d * q)} de ${N}.`),
      this._stepNum(ask, v, [w, r, v + 2], why, 'Que devient le reste ?')] };
  },
  c5() { const { x, text, ask, v, w, why } = this._prob(); return this._num(`${text} On a calculé : ${this._eg(x)}. ${ask}`, v, [w, x.r, x.d], why, 'Que devient le reste ?'); },
  d5() {
    const S = this._p(this.UP), x = this._case(S), { d, r } = x;
    return this._num(`${S.t(this._v(x.n), d)} On a calculé : ${this._eg(x)}. ${S.free}`, d - r, [r, d, x.q], `${S.last.includes('dernière') ? 'La dernière' : 'Le dernier'} contient ${r} ${S.o.replace(/s$/, r > 1 ? 's' : '')} : ${d} − ${r} = ${d - r}.`, `Combien manque-t-il pour aller jusqu’à ${d} ?`);
  },
  e5() {
    const S = this._p(this.UP), x = this._case(S), A = [[S.all, x.q + 1, 'C’est le quotient, plus 1.'], [S.full, x.q, 'C’est le quotient.'], [S.last, x.r, 'C’est le reste.']], g = this._p([A[0], A[0], A[1], A[2]]), all = [...A, [S.cap, x.d]];
    return LitKit._q(`${S.t(this._v(x.n), x.d)} On a calculé : ${this._eg(x)}. À quelle question la réponse est-elle ${g[1]} ?`, g[0], all.filter(a => a !== g).map(a => a[0]), g[2]);
  },

  // ---------- dv6 : les diviseurs communs ----------
  _pairs6() { if (!this._P6) { this._P6 = []; for (let a = 6; a <= 30; a++) for (let b = a + 1; b <= 30; b++) if (b % a && this._divs(a).length > 2 && this._common(a, b).length > 1) this._P6.push([a, b]); } return this._P6; },
  _two(min = 2, few = false) {
    const P = this._pairs6().filter(p => this._common(...p).length >= min && (!few || Math.max(...p.map(n => this._divs(n).length)) <= 6)), g = this._p([...new Set(P.map(p => this._gcd(...p)))]), [a, b] = this._p(P.filter(p => this._gcd(...p) === g));   // le plus grand diviseur commun varie
    return Math.random() < 0.5 ? [a, b] : [b, a];
  },
  a6() {
    const [a, b] = this._two(), c = this._common(a, b);
    return this._num(`Diviseurs de ${a} : ${this._list(this._divs(a))}.<br>Diviseurs de ${b} : ${this._list(this._divs(b))}.<br>Combien ${a} et ${b} ont-ils de diviseurs communs ?`, c.length, [c.length - 1, c.length + 1, this._divs(a).length, 1].filter(x => x > 0), `Les diviseurs communs sont ${this._list(c)}.`, 'N’oublie pas 1.');
  },
  // Listes fausses : sans le 1, le plus grand seulement, un nombre en trop
  _sets(a, b) {
    const c = this._common(a, b), A = this._divs(a).filter(d => !c.includes(d)), B = this._divs(b).filter(d => !c.includes(d)), put = l => this._list([...c, l].sort((x, y) => x - y)), out = [];
    for (const s of [this._list(c.slice(1)), String(c[c.length - 1]), put(this._p(A)), put(this._p(B)), this._list(this._divs(a)), this._list(this._divs(b))]) if (s !== this._list(c) && !out.includes(s)) out.push(s);
    return out.slice(0, 3);
  },
  LOTS6: [['Une animatrice a', 'pommes', 'biscuits', 'Elle prépare des sachets identiques', 'sachets'], ['Un fleuriste a', 'roses', 'tulipes', 'Il prépare des bouquets identiques', 'bouquets'], ['Une école a', 'feutres', 'gommes', 'On prépare des trousses identiques', 'trousses'], ['Un entraineur a', 'balles', 'cerceaux', 'Il forme des lots identiques', 'lots'], ['Une classe a', 'photos', 'dessins', 'Elle compose des panneaux identiques', 'panneaux']],
  _lot(a, b) { const [w, x, y, z, k] = this._p(this.LOTS6); return { t: `${w} ${a} ${x} et ${b} ${y}. ${z}, sans reste.`, k, x, y }; },
  b6() {
    const [a, b] = this._two(2, true), c = this._common(a, b), g = c[c.length - 1], L = this._lot(a, b), D = this._divs(a), W = `Combien ${StatKit._de(L.k)} peut-on faire, au maximum ?`, e = `Le plus grand diviseur commun est ${g}.`, wr = [a, c[c.length - 2] > 1 ? c[c.length - 2] : 2 * g, c.length, 1], last = this._num(W, g, wr, e, 'Prends le plus grand diviseur commun.');
    const cut = D.filter(d => d !== 1), miss = D.filter(d => d !== D[1]), mid = D.filter(d => d > 1 && d < a);
    return { ...last, prompt: `${L.t} ${W}`, write: undefined, long: L.t, subs: [
      this._step(`Quels sont tous les diviseurs de ${a} ?`, this._list(D), [this._list(mid), this._list(miss), this._list(cut)], `Les produits égaux à ${a} sont ${this._pairs(a).join(', ')}.`),
      this._step(`Lesquels sont aussi des diviseurs de ${b} ?`, this._list(c), this._sets(a, b), `Les diviseurs de ${b} sont ${this._list(this._divs(b))}.`),
      this._stepNum(W, g, wr, e, 'Prends le plus grand diviseur commun.')] };
  },
  c6() {
    const [a, b] = this._two(), c = this._common(a, b), v = this._p(c.slice(1)), A = this._mix(this._divs(a).filter(d => !c.includes(d))), B = this._mix(this._divs(b).filter(d => !c.includes(d))), none = this._mix([4, 5, 7, 8, 9, 11, 12, 13].filter(d => a % d && b % d));
    return LitKit._q(`Quel nombre est un diviseur commun à ${a} et ${b} ?`, String(v), [A[0], B[0], none[0], none[1], none[2]].filter(x => x !== undefined).map(String), `${a} = ${v} × ${a / v} et ${b} = ${v} × ${b / v}`);
  },
  d6() { const [a, b] = this._two(); return LitKit._q(`Quels sont tous les diviseurs communs à ${a} et ${b} ?`, this._list(this._common(a, b)), this._sets(a, b), `Diviseurs de ${a} : ${this._list(this._divs(a))}. Diviseurs de ${b} : ${this._list(this._divs(b))}.`); },
  e6() {
    const [a, b] = this._two(3), c = this._common(a, b), L = this._lot(a, b), half = [...this._divs(a), ...this._divs(b)].filter(d => !c.includes(d)), v = this._p(half), o = a % v ? [a, L.x] : [b, L.y];
    return LitKit._q(`${L.t} Quel nombre ${StatKit._de(L.k)} est impossible ?`, String(v), this._mix(c).slice(0, 3).map(String), `${v} n’est pas un diviseur de ${o[0]} : il resterait ${StatKit._de(o[1]).replace(/^de /, 'des ').replace(/^d’/, 'des ')}.`);
  },

  // ---------- dv7 : les multiples communs ----------
  _pairs7() { if (!this._P7) { this._P7 = []; for (let a = 3; a <= 20; a++) for (let b = a + 1; b <= 20; b++) if (b % a && this._lcm(a, b) < 60 && (a <= 10 || a % 5 === 0 || b === 18)) this._P7.push([a, b]); } return this._P7; },
  // Une fois sur trois au plus, le produit est le plus petit multiple commun
  _duo() { const l = this._pairs7(), prod = Math.random() < 0.33, [a, b] = this._p(l.filter(([x, y]) => (this._lcm(x, y) === x * y) === prod)); return [a, b, this._lcm(a, b)]; },
  _both(a, b, m) { return `${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}`; },
  a7() {
    const [a, b, m] = this._duo();
    return this._num(`Quel est le plus petit multiple commun à ${a} et ${b}, autre que 0 ?`, m, [a * b, 2 * m, a + b, this._gcd(a, b)], `${this._both(a, b, m)}.${m / b > 4 ? '' : m / b === 2 ? ` Le nombre ${b} n’est pas un multiple de ${a}.` : ` Les nombres ${b}${m / b === 4 ? `, ${2 * b} et ${3 * b}` : ` et ${2 * b}`} ne sont pas des multiples de ${a}.`}`, `Essaie les multiples de ${b}, dans l’ordre.`);
  },
  TIMES: [
    ['À la gare, un bus part', 'un tramway part', 'Les deux partent ensemble', 'À quelle heure partent-ils de nouveau ensemble ?'],
    ['Au port, la navette rouge part', 'la navette bleue part', 'Les deux partent ensemble', 'À quelle heure partent-elles de nouveau ensemble ?'],
    ['Dans une serre, un arroseur se déclenche', 'un ventilateur se déclenche', 'Les deux se déclenchent ensemble', 'À quelle heure se déclenchent-ils de nouveau ensemble ?'],
    ['Sur une vieille horloge, un coq chante', 'une cloche sonne', 'Le coq et la cloche se déclenchent ensemble', 'À quelle heure se déclenchent-ils de nouveau ensemble ?']
  ],
  _h(H, m) { return `${H + Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`; },
  b7() {
    const [a, b, m] = this._duo(), [x, y, z, ask] = this._p(this.TIMES), H = this._int(8, 17), L = `${x} toutes les ${a} minutes et ${y} toutes les ${b} minutes. ${z} à ${H} h.`, e = `${m} minutes après ${H} h, il est ${this._h(H, m)}.`, wr = [a + b, a * b, b, a].filter(t => t !== m).map(t => this._h(H, t)), last = LitKit._q('', this._h(H, m), [...new Set(wr)], e), row = (s, k) => [1, 2, 3].map(i => s + (i - 1) * k);
    return { ...last, prompt: `${L} ${ask}`, write: undefined, long: L, subs: [
      this._step(`Quelle liste donne les premiers multiples de ${b}, sans 0 ?`, this._list(row(b, b)), [this._list(row(b, b > 8 && b < 12 ? 5 : 10)), this._list(row(b, b + 1)), this._list(row(b, b - 1))], `Je multiplie ${b} par 1, par 2, par 3.`),
      this._stepNum(`Quel est le plus petit multiple commun à ${a} et ${b}, autre que 0 ?`, m, [a * b, 2 * m, a + b], this._both(a, b, m), `Essaie les multiples de ${b}, dans l’ordre.`),
      { ...this._step(ask, this._h(H, m), [...new Set(wr)], e) }] };
  },
  c7() {
    const [a, b, m] = this._duo(), v = m * this._p(m < 25 ? [1, 2, 3] : [1, 2]), near = (k, o) => this._p([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => i * k).filter(x => x % o && Math.abs(x - v) < 40 && x > b)), W = [near(a, b), near(b, a), v + 1, v - 1, v + 2].filter(x => x && (x % a || x % b));
    return LitKit._q(`Quel nombre est un multiple commun à ${a} et ${b} ?`, String(v), [...new Set(W)].map(String), this._both(a, b, v));
  },
  d7() {
    const [a, b, m] = this._duo(), L = k => this._list([k, 2 * k, 3 * k]);
    return LitKit._q(`Quelle liste donne trois multiples communs à ${a} et ${b} ?`, L(m), [...new Set([L(b), L(a), L(a + b), this._list([m, m + a, m + b])])], this._both(a, b, m) + '.');
  },
  PACKS7: [['saucisses', 'pains'], ['assiettes', 'gobelets'], ['cartes', 'enveloppes'], ['vis', 'écrous'], ['cahiers', 'crayons']],
  e7() {
    const [a, b, m] = this._duo(), [x, y] = this._p(this.PACKS7);
    return this._num(`Un paquet contient ${a} ${x}. Un autre paquet contient ${b} ${y}. On veut autant ${StatKit._de(x)} que ${StatKit._de(y)}. Combien ${StatKit._de(x)} faut-il acheter, au minimum ?`, m, [a * b, 2 * m, a + b], `Le nombre cherché est un multiple de ${a} et de ${b} : ${this._both(a, b, m)}.`, `Cherche un multiple commun à ${a} et ${b}.`);
  }
});
for (const kind of [5, 6, 7].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'div', make() { return DivKit.question(kind); } });
