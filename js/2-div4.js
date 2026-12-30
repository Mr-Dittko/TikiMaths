/* ===== 2 · DATA QUESTIONS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 4e, dv13 à dv17 (nombres premiers, crible, décomposition, lire les diviseurs, plus grand nombre de lots). Aucun DOM. Complète DivKit. Notes : docs/contenu/multiples_diviseurs_lot4.md ===== */
Object.assign(DivKit, {
  _prime(n) { return LitWrite._prime(n); },
  _primes(a, b) { const l = []; for (let n = a; n <= b; n++) if (this._prime(n)) l.push(n); return l; },
  _fac(n) { const l = []; for (let p = 2; n > 1; p++) while (n % p === 0) { l.push(p); n /= p; } return l; },   // facteurs premiers, dans l'ordre
  _times(l) { return l.join(' × '); },
  _dec(n) { return this._times(this._fac(n)); },
  _low(n) { return this._fac(n)[0]; },   // plus petit diviseur autre que 1
  // « 51 = 3 × 17 » pour un nombre qui n'est pas premier
  _split(n) { return `${n} = ${this._low(n)} × ${n / this._low(n)}`; },
  _uniq(l) { return [...new Set(l)].sort((a, b) => a - b); },
  _times2(l, p) { return l.filter(x => x === p).length; },
  _subset(l) { return l.filter(() => Math.random() < 0.5); },

  // ---------- figures ----------
  // Crible de 1 à 100 : `by` = nombres premiers dont on a barré les multiples ; `end` = les nombres restants sont encadrés
  sieve(by, end) {
    const s = 28, r = 25, els = [], out = n => n === 1 || by.some(p => n > p && n % p === 0), left = [];
    for (let n = 1; n <= 100; n++) {
      const x = ((n - 1) % 10) * s, y = Math.floor((n - 1) / 10) * r, X = x + s / 2, no = out(n); if (!no) left.push(n);
      if (!no && end) els.push({ c: 'cu cf', d: `M${x + 1} ${y + 1}L${x + s - 1} ${y + 1}L${x + s - 1} ${y + r - 1}L${x + 1} ${y + r - 1}z` });
      els.push({ t: String(n), x: X, y: y + 18, a: 'middle', c: no ? 'gx' : end || by.includes(n) ? 'gv' : '' });
      if (no) els.push({ c: 'gb1', d: `M${x + 6} ${y + r - 5}L${x + s - 6} ${y + 5}` });
    }
    return { m: 'draw', geo: { W: 10 * s, H: 10 * r + 2, els, sieve: left, alt: `Nombres de 1 à 100. Sont barrés : 1 et les multiples de ${by.join(', ')}, sauf ${by.join(', ')} eux-mêmes.${end ? ` Il reste ${left.length} nombres : ${left.join(', ')}.` : ''}` } };
  },
  // Arbre de facteurs : [84, [2], [42, [6, [2], [3]], [7]]] ; les nombres premiers sont en couleur ; hide = nombre caché (chemin, ex. '10')
  tree(root, hide) {
    const els = [], leaves = [], row = 40; let n = 0, deep = 0;
    const count = t => (t.length > 1 ? t.slice(1).reduce((s, k) => s + count(k), 0) : 1), total = count(root), W = 290, step = Math.min(64, (W - 30) / total), x0 = W / 2 - step * (total - 1) / 2;
    const f = v => Math.round(v * 10) / 10, go = (t, d, path) => {
      deep = Math.max(deep, d); const kids = t.slice(1).map((k, i) => go(k, d + 1, path + i)), x = kids.length ? (kids[0] + kids[kids.length - 1]) / 2 : x0 + step * n++, y = 17 + d * row;
      kids.forEach(k => els.push({ c: 'gk', d: `M${f(x)} ${y + 5}L${f(k)} ${y + row - 16}` })); if (!kids.length) leaves.push(t[0]);
      els.push({ t: hide !== undefined && hide === path ? '?' : String(t[0]), x: f(x), y, a: 'middle', ...(!kids.length && this._prime(t[0]) ? { c: 'gv' } : {}) }); return x;
    };
    go(root, 0, '');
    return { m: 'draw', geo: { W, H: 26 + deep * row, els, tree: root, leaves, alt: `Arbre de facteurs. ${this._told(root, hide, '').join('. ')}.` } };
  },
  _told(t, hide, path) { const v = (k, p) => (p === hide ? 'un nombre caché' : k[0]); return t.length > 1 ? [`${v(t, path)} se casse en ${t.slice(1).map((k, i) => v(k, path + i)).join(' et ')}`, ...t.slice(1).flatMap((k, i) => this._told(k, hide, path + i))] : []; },
  // Arbre au hasard pour n
  _grow(n) { const F = this._mix(this._fac(n)); if (F.length < 2) return [n]; const k = F.length > 3 && Math.random() < 0.5 ? 2 : 1, a = F.slice(0, k).reduce((x, y) => x * y, 1); return [n, this._grow(a), this._grow(n / a)]; },

  // ---------- dv13 : les nombres premiers ----------
  a13() {
    const p = this._p(this._primes(2, 30)), W = this._mix([1, 9, 15, 21, 25, 27, 4, 6, 14, 22].filter(x => x > 1 || Math.random() < 0.6)).slice(0, 3), one = W.includes(1), c = W.find(x => x > 1);
    return LitKit._q('Quel nombre est premier ?', String(p), W.map(String), `${p} a exactement deux diviseurs : 1 et ${p}. ${one ? 'Le nombre 1 n’a qu’un seul diviseur.' : `Et ${this._split(c)}, donc ${c} n’est pas premier.`}`);
  },
  b13() {
    const yes = Math.random() < 0.5, n = this._p(yes ? this._primes(7, 30) : [9, 15, 21, 25, 27, 14, 22, 26, 28]), D = this._divs(n), c = D.length, odd = n % 2, A = ['Oui : il a exactement deux diviseurs', 'Non : il a plus de deux diviseurs', `Oui : il est ${odd ? 'impair' : 'pair'} et cela suffit`, 'Non : il a un seul diviseur'], W = `Le nombre ${n} est-il premier ?`, k = yes ? 0 : 1, e = yes ? `Ses deux diviseurs sont 1 et ${n}.` : `${this._split(n)} : il a d’autres diviseurs que 1 et ${n}.`, x = this._p([3, 5, 7].filter(v => n % v));
    const last = LitKit._q(W, A[k], A.filter((_, i) => i !== k), e), wr = [String(n), this._list(D.slice(1)), this._list(this._uniq([...D, x])), this._list([1, n]), this._list([1, 2, n])].filter((s, i, l) => s !== this._list(D) && l.indexOf(s) === i);
    return { ...last, long: 'Un nombre premier a exactement deux diviseurs.', subs: [
      this._step(`Quels sont tous les diviseurs de ${n} ?`, this._list(D), wr, yes ? `Aucun nombre entre 1 et ${n} ne divise ${n}.` : `Les produits sont ${this._pairs(n).join(', ')}.`),
      this._stepNum(`Combien ${n} a-t-il de diviseurs ?`, c, [c + 1, c - 1, c + 2, 1], `Ce sont ${this._list(D)}.`, 'Compte aussi 1 et le nombre lui-même.'),
      this._step(W, A[k], A.filter((_, i) => i !== k), e)] };
  },
  c13() {
    for (;;) {
      const a = this._int(1, 20), b = this._int(a + 5, 30), l = this._primes(a, b), v = l.length; if (v < 2 || v > 8) continue;
      return this._num(`Combien y a-t-il de nombres premiers de ${a} à ${b} ?`, v, [v + 1, v - 1, v + 2], `Ce sont ${this._list(l)}.`, a === 1 ? 'Attention : 1 n’est pas premier.' : 'Cherche les nombres qui ont exactement deux diviseurs.');
    }
  },
  CLAIMS: [
    { t: 'Tout nombre impair plus grand que 1 est premier.', y: [9, 15, 21, 25, 27], n: [[3, 5, 7, 11, 13, 17, 19, 23, 29], [4, 8, 10, 14, 16]], e: v => `est impair, mais ${DivKit._split(v)}` },
    { t: 'Tout nombre premier est impair.', y: [2], n: [[3, 5, 7, 11, 13, 17, 19, 23, 29], [4, 6, 8, 9, 15, 21]], e: () => 'est premier et pair' },
    { t: 'Tout nombre plus grand que 1 qui se termine par 1 est premier.', y: [21, 51, 81], n: [[11, 31, 41, 61, 71], [9, 15, 27, 33]], e: v => `se termine par 1, mais ${DivKit._split(v)}` },
    { t: 'Tout nombre qui se termine par 7 est premier.', y: [27, 57, 77, 87], n: [[7, 17, 37, 47, 67, 97], [9, 21, 33, 39]], e: v => `se termine par 7, mais ${DivKit._split(v)}` }
  ],
  d13() {
    const C = this._p([0, 0, 1, 2, 3, 3].map(i => this.CLAIMS[i])), v = this._p(C.y), [n1, n2] = C.n.map(l => this._mix(l));
    return LitKit._q(`« ${C.t} » C’est faux. Quel nombre le prouve ?`, String(v), [n1[0], n1[1], n2[0]].map(String), `${v} ${C.e(v)}.`);
  },
  e13() {
    const P = this._primes(2, 30), take = () => this._mix(P).slice(0, 3), bad = this._mix([1, 9, 15, 21, 25, 27]).slice(0, 3), S = l => this._list([...l].sort((a, b) => a - b)), right = S(this._mix(P).slice(0, 4));
    return LitKit._q('Quelle liste contient seulement des nombres premiers ?', right, bad.map(x => S([...take(), x])), bad.includes(1) ? `Dans les autres listes, 1 n’a qu’un diviseur, ${bad.filter(x => x > 1).map(x => this._split(x)).join(' et ')}.` : `Dans les autres listes, ${bad.map(x => this._split(x)).join(', ')}.`);
  },

  // ---------- dv14 : le crible, jusqu'à 100 ----------
  a14() {
    const p = this._p(this._primes(31, 99)), W = this._mix([39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
    return LitKit._q('Quel nombre est premier ?', String(p), W.map(String), `${p} n’est divisible ni par 2, ni par 3, ni par 5, ni par 7. Les autres : ${W.map(x => this._split(x)).join(', ')}.`);
  },
  b14() {
    const k = this._int(0, 2), n = this._p(k === 0 ? this._primes(31, 99) : k === 1 ? [39, 51, 57, 69, 81, 87, 93] : [49, 77, 91]), W = `Le nombre ${n} est-il premier ?`, A = ['Oui, il est premier', 'Non, il est divisible par 3', 'Non, il est divisible par 7', 'Non, il est divisible par 5'], B = ['Par aucun des trois', 'Par 3 seulement', 'Par 5 seulement', 'Par 2 seulement'], b = k === 1 ? 1 : 0, r = n % 7, e = k ? this._split(n) : `${n} n’est divisible ni par 2, ni par 3, ni par 5, ni par 7.`;
    const last = LitKit._q(W, A[k], A.filter((_, i) => i !== k), e);
    return { ...last, long: `On cherche si ${n} est premier.`, subs: [
      this._step(`Parmi 2, 3 et 5, par lesquels ${n} est-il divisible ?`, B[b], B.filter((_, i) => i !== b), `Chiffre des unités : ${n % 10}. Somme des chiffres : ${this._sum(n)}.`),
      this._stepNum(`Quel est le reste de la division euclidienne de ${n} par 7 ?`, r, r ? [r + 1, 7 - r, 0].filter(x => x < 7) : [1, 7, 2], `${n} = 7 × ${Math.floor(n / 7)} + ${r}`, 'Cherche le plus grand multiple de 7 qui ne dépasse pas ce nombre.'),
      this._step(W, A[k], A.filter((_, i) => i !== k), e)] };
  },
  c14() {
    const p = this._p([3, 3, 5, 7]), B = [2, 3, 5, 7].filter(x => x < p), fresh = n => n % p === 0 && n > p && !B.some(b => n % b === 0), all = Array.from({ length: 97 }, (_, i) => i + 4), v = this._p(all.filter(fresh)), old = this._mix(all.filter(n => n % p === 0 && B.some(b => n % b === 0))), P = this._mix(this._primes(11, 99)), oth = this._mix(all.filter(n => n % p && B.some(b => n % b === 0)));
    return LitKit._q(`Dans le crible, on a déjà barré les multiples de ${B.length > 1 ? `${B.slice(0, -1).join(', ')} et ${B[B.length - 1]}` : B[0]}. Quel nouveau nombre barre-t-on avec ${p} ?`, String(v), [old[0], P[0], oth[0]].map(String), `${v} = ${p} × ${v / p}. Il n’était pas encore barré. Le nombre ${old[0]} l’était déjà : c’est un multiple de ${B.find(b => old[0] % b === 0)}.`);
  },
  d14() {
    const n = this._int(30, 88); let v = n + 1; while (!this._prime(v)) v++; let w = v + 1; while (!this._prime(w)) w++;
    const mid = Array.from({ length: v - n - 1 }, (_, i) => n + 1 + i).filter(x => x % 2 && x % 5);
    return this._num(`Quel est le plus petit nombre premier plus grand que ${n} ?`, v, [...mid, w, n % 2 ? n + 2 : n + 1, v + 2], mid.length ? `${mid.map(x => this._split(x)).join(', ')}. Ensuite, ${v} est premier.` : `${v} n’est divisible ni par 2, ni par 3, ni par 5, ni par 7.`, 'Teste les nombres suivants, l’un après l’autre.');
  },
  e14() {
    const pr = Math.random() < 0.3, n = pr ? this._p(this._primes(31, 99)) : this._p([39, 49, 51, 55, 57, 63, 65, 69, 77, 81, 85, 87, 91, 93, 95]), v = this._low(n);
    return this._num(`Quel est le plus petit diviseur de ${n}, autre que 1 ?`, v, [3, 7, n, 5, 2, 9].filter(x => x !== v), pr ? `${n} est premier : ses seuls diviseurs sont 1 et ${n}.` : this._split(n), 'Teste 2, puis 3, puis 5, puis 7.');
  },

  // ---------- dv15 : décomposer en facteurs premiers ----------
  COMP: [12, 18, 20, 28, 30, 36, 40, 42, 44, 45, 48, 50, 52, 54, 60, 63, 66, 68, 70, 72, 75, 76, 78, 80, 84, 88, 90, 92, 98, 99, 100, 102, 104, 105, 108, 110, 112, 114, 116, 120, 126, 130, 132, 135, 136, 140, 150, 156, 165, 168, 180],
  _dstep(t, n, e) { const s = this._step(t, this._dec(n), this._undec(n), e); s.write = { mode: 'primes', target: this._dec(n) }; return s; },
  // Écritures fausses : facteurs regroupés (non premiers), facteur oublié, en trop, ou 1 ajouté
  _undec(n) {
    const F = this._fac(n), S = l => this._times([...l].sort((a, b) => a - b)), out = [];
    out.push(S([F[0] * F[1], ...F.slice(2)])); if (F.length > 2) out.push(S([F[0], ...F.slice(1, -2), F[F.length - 2] * F[F.length - 1]])); out.push(S([F[0], ...F])); if (F.length > 2) out.push(S(F.slice(1))); out.push(S([1, ...F]), S([...F.slice(0, -1), F[F.length - 1] + 2]));
    return this._mix([...new Set(out)].filter(s => s !== this._dec(n) && s.includes('×')).slice(0, 4)).slice(0, 3);
  },
  _ladder(n) { let m = n; const l = []; for (const p of this._fac(n).slice(0, -1)) { l.push(`${m} = ${p} × ${m / p}`); m /= p; } return l.join(', '); },
  a15() {
    const n = this._p(this.COMP), q = LitKit._q(`Décompose ${n} en produit de facteurs premiers.`, this._dec(n), this._undec(n), `${this._ladder(n)}. Donc ${n} = ${this._dec(n)}.`);
    q.write = { mode: 'primes', target: this._dec(n) }; return q;
  },
  b15() {
    const n = this._p(this.COMP.filter(x => this._fac(x).length >= 4)), p = this._low(n), m = n / p, last = LitKit._q(`Décompose ${n} en produit de facteurs premiers.`, this._dec(n), this._undec(n), `${n} = ${p} × ${m}, et ${m} = ${this._dec(m)}.`);
    return { ...last, long: `On décompose ${n} par divisions successives.`, subs: [
      this._stepNum(`Quel est le plus petit nombre premier qui divise ${n} ?`, p, [1, n % 3 ? 3 : 5, 4, 7].filter(x => x !== p), `${n} = ${p} × ${m}`, 'Teste 2, puis 3, puis 5…'),
      this._dstep(`${n} = ${p} × ${m}. Décompose ${m} en facteurs premiers.`, m, `${this._ladder(m)}. Donc ${m} = ${this._dec(m)}.`),
      this._dstep(`Décompose maintenant ${n}.`, n, `${n} = ${p} × ${m}, et ${m} = ${this._dec(m)}.`)] };
  },
  c15() {
    const n = this._p(this.COMP.filter(x => this._fac(x).length >= 3)), t = this._grow(n), spots = [], walk = (k, path, up, sib) => { if (up) spots.push([path, k[0], up, sib]); if (k.length > 1) { walk(k[1], path + 0, k[0], k[2][0]); walk(k[2], path + 1, k[0], k[1][0]); } }; walk(t, '', 0, 0);
    const [path, v, up, sib] = this._p(spots.filter(s => s[1] !== s[3]));
    return { ...this._num('Dans cet arbre, chaque nombre est égal au produit des deux nombres du dessous. Quel nombre est caché ?', v, [up - sib, sib, v + 1, v + 2, 2 * v], `${up} = ${sib} × ${v}`, 'Regarde le nombre au-dessus et son autre branche.'), figure: this.tree(t, path) };
  },
  // Des produits de nombres différents : un seul n'a que des facteurs premiers
  d15() {
    const P = [2, 2, 3, 3, 5, 7, 11, 13], some = k => this._mix(P).slice(0, k), S = l => this._times([...l].sort((a, b) => a - b)), bad = this._mix([1, 4, 6, 9, 10, 15, 21]).slice(0, 3);
    return LitKit._q('Quel produit contient seulement des facteurs premiers ?', S(some(4)), bad.map(x => S([...some(3), x])), `Dans les autres produits, ${[...bad].sort((a, b) => a - b).join(', ').replace(/, (\d+)$/, ' et $1')} ne sont pas premiers.`);
  },
  e15() {
    const n = this._p(this.COMP), F = this._fac(n);
    return this._num(`Quel nombre a pour décomposition ${this._dec(n)} ?`, n, [F.reduce((a, b) => a + b, 0), n / F[0], n * F[0]], F.length > 2 ? `${F[0]} × ${F[1]} = ${F[0] * F[1]}, puis ${F[0] * F[1]} × ${this._times(F.slice(2))} = ${n}.` : `${this._dec(n)} = ${n}`, 'Multiplie tous les facteurs.');
  },

  // ---------- dv16 : lire les diviseurs dans la décomposition ----------
  // n : 4 ou 5 facteurs premiers, au moins deux différents ; in : diviseurs avec 2 facteurs ou plus ; out : mêmes facteurs premiers, mais un de trop
  _rich() {
    if (!this._R) this._R = Array.from({ length: 600 }, (_, i) => i + 60).filter(n => { const F = this._fac(n); return F.length >= 4 && F.length <= 5 && F[F.length - 1] <= 13 && new Set(F).size > 1; }).map(n => {
      const F = this._fac(n), U = this._uniq(F), D = this._divs(n).filter(d => d < n && this._fac(d).length > 1), out = [];
      for (let k = 4; k < n && k <= 150; k++) if (n % k) { const G = this._fac(k); if (G.length <= 4 && G.every(p => U.includes(p)) && U.reduce((s, p) => s + Math.max(0, this._times2(G, p) - this._times2(F, p)), 0) === 1) out.push(k); }
      return { n, F, U, in: D.filter(d => d <= 150), out };
    }).filter(r => r.in.length >= 3 && r.out.length >= 3);
    return this._p(this._R);
  },
  _miss(r, k) { return r.U.find(p => this._times2(this._fac(k), p) > this._times2(r.F, p)); },
  a16() {
    const r = this._rich(), k = this._p(r.in), W = this._mix(r.out).slice(0, 3);
    return LitKit._q(`${r.n} = ${this._times(r.F)}. Quel nombre est un diviseur de ${r.n} ?`, String(k), W.map(String), `${k} = ${this._dec(k)} : tous ses facteurs sont dans la décomposition. Mais ${W[0]} = ${this._dec(W[0])} : il manque un facteur ${this._miss(r, W[0])}.`);
  },
  b16() {
    const r = this._rich(), yes = Math.random() < 0.5, k = this._p(yes ? r.in : r.out), m = r.n / k, p = yes ? this._p(this._uniq(this._fac(k))) : this._miss(r, k), W = `${k} est-il un diviseur de ${r.n} ?`, L = `${r.n} = ${this._times(r.F)}`, no = x => `Non, il manque un facteur ${x}`, oui = x => `Oui, ${r.n} = ${k} × ${x}`, f = this._times2(r.F, p), others = [...r.U, 17, 19].filter(x => x !== p), near = Math.max(2, Math.round(m)), e = yes ? `Les facteurs de ${k} sont tous là : ${r.n} = ${k} × ${m}` : `${k} = ${this._dec(k)}. Il faut ${this._times2(this._fac(k), p)} facteurs ${p}, il y en a ${f}.`;
    const right = yes ? oui(m) : no(p), wr = yes ? [no(p), oui(m + 1), no(others[0])] : [no(others[0]), oui(near), oui(near + 1)], last = LitKit._q(`${L}. ${W}`, right, wr, e);
    return { ...last, long: `${L}.`, subs: [
      this._dstep(`Décompose ${k} en facteurs premiers.`, k, `${k} = ${this._dec(k)}`),
      this._stepNum(`Combien de fois le facteur ${p} apparait-il dans la décomposition de ${r.n} ?`, f, [f + 1, f - 1, f + 2, p].filter(x => x >= 0), `${L}`, `Compte les ${p} dans le produit.`),
      this._step(W, right, wr, e)] };
  },
  c16() {
    const r = this._rich(), k = this._p(r.in), m = r.n / k, rest = this._fac(m), G = this._fac(k);
    return this._num(`${r.n} = ${this._times(r.F)}. Combien vaut ${r.n} ÷ ${k} ?`, m, [k, rest.reduce((a, b) => a + b, 0), m * r.F[0], m + 1, m + 2], `J’enlève ${this._times(G)} = ${k}. Il reste ${rest.length > 1 ? `${this._times(rest)} = ${m}` : m}.`, `Décompose ${k}, puis enlève ses facteurs.`);
  },
  d16() {
    const r = this._rich(), v = this._p(r.out), W = this._mix(r.in).slice(0, 3);
    return LitKit._q(`${r.n} = ${this._times(r.F)}. Quel nombre n’est pas un diviseur de ${r.n} ?`, String(v), W.map(String), `${v} = ${this._dec(v)} : il manque un facteur ${this._miss(r, v)}.`);
  },
  e16() {
    const [p, q] = this._p([[3, 7], [2, 7], [3, 5], [2, 11], [3, 11], [5, 7], [2, 13]]), d = p * q, X = this._mix([2, 3, 5, 7, 11, 13].filter(x => x !== p && x !== q)), S = l => this._times([...l].sort((a, b) => a - b));
    return LitKit._q(`Sans calculer, quel produit est un multiple de ${d} ?`, S([p, q, X[0], X[1]]), [S([p, p, X[0], X[1]]), S([q, X[0], X[1], X[2]]), S([p, X[1], X[1], X[2]])], `${d} = ${p} × ${q} : il faut un facteur ${p} et un facteur ${q}.`);
  },

  // ---------- dv17 : le plus grand nombre de lots ----------
  LOTS17: [['Un fleuriste a', 'roses', 'tulipes', 'bouquets', 'bouquet'], ['Une usine a', 'vis', 'écrous', 'sachets', 'sachet'], ['Un collège a', 'filles', 'garçons', 'équipes', 'équipe'], ['Une cantine a', 'pommes', 'yaourts', 'paniers', 'panier'], ['Un magasin a', 'crayons', 'carnets', 'coffrets', 'coffret']],
  _big() {
    const g = this._p([14, 15, 21, 22, 26, 28, 30, 33, 34, 35, 38, 39, 42, 44, 45, 46, 52, 55, 57, 62]), l = []; for (let x = 2; x <= 14; x++) for (let y = 2; y <= 14; y++) if (x !== y && this._gcd(x, y) === 1 && Math.min(x, y) * g >= 60 && Math.max(x, y) * g <= 640 && this._fac(x * g).length <= 6 && this._fac(y * g).length <= 6) l.push([x, y]);
    const [x, y] = this._p(l); return { g, x, y, a: g * x, b: g * y, G: this._fac(g) };
  },
  _story(S, L) { return `${L[0]} ${S.a} ${L[1]} et ${S.b} ${L[2]}. On veut des ${L[3]} identiques, sans reste.`; },
  _pair4(S, et = ' et ') { return `${S.a} = ${this._dec(S.a)}${et}${S.b} = ${this._dec(S.b)}`; },
  a17() {
    const S = this._big(), p = S.G[0];
    return this._num(`${this._pair4(S, ' et<br>')}.<br>Quel est le plus grand diviseur commun à ${S.a} et ${S.b} ?`, S.g, [S.g / p, S.G[S.G.length - 1], S.g * 2, S.g * p, Math.min(S.a, S.b)], `Facteurs communs : ${this._times(S.G)} = ${S.g}`, 'Multiplie tous les facteurs communs, avec leurs répétitions.');
  },
  b17() {
    const S = this._big(), L = this._p(this.LOTS17), T = `${this._story(S, L)} On sait que ${S.b} = ${this._dec(S.b)}.`, W = `Combien ${StatKit._de(L[1])} y a-t-il alors dans chaque ${L[4]} ?`, wr = [S.y, S.x + 1, S.x - 1, S.x + 2], last = this._num(`On prépare ${S.g} ${L[3]}. Combien ${StatKit._de(L[1])} par ${L[4]} ?`, S.x, wr, `${S.a} = ${S.g} × ${S.x}`, `Partage ${S.a} en ${S.g}.`);
    return { ...last, prompt: `${this._story(S, L)} ${last.prompt}`, write: undefined, long: T, subs: [
      this._dstep(`Décompose ${S.a} en facteurs premiers.`, S.a, `${this._ladder(S.a)}. Donc ${S.a} = ${this._dec(S.a)}.`),
      this._stepNum(`${S.a} = ${this._dec(S.a)}. Combien ${StatKit._de(L[3])} au maximum ?`, S.g, [S.g / S.G[0], S.G[S.G.length - 1], S.g * 2, S.g + 1], `Facteurs communs : ${this._times(S.G)} = ${S.g}`, 'Multiplie tous les facteurs communs.'),
      this._stepNum(`On prépare ${S.g} ${L[3]}. Combien ${StatKit._de(L[1])} par ${L[4]} ?`, S.x, wr, `${S.a} = ${S.g} × ${S.x}`, `Partage ${S.a} en ${S.g}.`)] };
  },
  c17() {
    const S = this._big(), L = this._p(this.LOTS17);
    return this._num(`${this._story(S, L)} Combien de ${L[3]} peut-on faire, au maximum ?`.replace(/de é/, 'd’é'), S.g, [S.g / S.G[0], S.G[S.G.length - 1], S.g * 2, S.g + 1], `${this._pair4(S)}. Facteurs communs : ${this._times(S.G)} = ${S.g}`, 'Décompose les deux nombres, puis cherche leurs facteurs communs.');
  },
  d17() {
    const S = this._big(), O = l => this._times([...l].sort((a, b) => a - b)), X = this._fac(S.x), Y = this._fac(S.y), R = O(S.G), W = this._mix([...new Set([O([...S.G, X[0]]), O([...S.G, Y[0]]), S.G.length > 2 ? O(S.G.slice(1)) : String(S.G[1]), O([...S.G, ...X])])].filter(s => s !== R)).slice(0, 3);
    return LitKit._q(`${this._pair4(S, ' et<br>')}.<br>Quel calcul donne le plus grand diviseur commun ?`, R, W, `${R} est dans les deux décompositions. On ne peut rien ajouter.`);
  },
  e17() {
    const S = this._big(), L = this._p(this.LOTS17), C = (u, v) => `${u} ${L[1]} et ${v} ${L[2]}`;
    return LitKit._q(`${this._story(S, L)} On prépare le plus grand nombre possible ${StatKit._de(L[3])}. Que contient chaque ${L[4]} ?`, C(S.x, S.y), [C(S.y, S.x), C(S.G[0] * S.x, S.G[0] * S.y), C(S.x + 1, S.y), C(S.x, S.y + 1)], `Au maximum : ${S.g} ${L[3]}. ${S.a} = ${S.g} × ${S.x} et ${S.b} = ${S.g} × ${S.y}`);
  }
});
for (const kind of [13, 14, 15, 16, 17].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n))) ExerciseGenerators.KINDS.hard.push({ grade: 3, cat: 'div', make() { return DivKit.question(kind); } });
