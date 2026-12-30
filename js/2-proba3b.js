/* ===== 2 · DATA QUESTIONS « PROBABILITÉS », fin de la 3e : pb17 (facultative), pb18 et pb19 (brevet). Suite de 2-proba3.js. Aucun DOM. Notes : docs/contenu/probabilites_lot5.md =====
   Mêmes lettres que dans 2-proba.js : `a…` question directe, `b…` en étapes, `c…` à `e…` pour les séries et l'évaluation. */
Object.assign(ProbaKit, {
  // ---------- pb17 (facultative) : P(A ∪ B) + P(A ∩ B) = P(A) + P(B) ----------
  // Probabilités en centièmes, multiples de 5
  _four() { for (;;) { const a = 5 * this._int(4, 14), b = 5 * this._int(4, 14), i = 5 * this._int(1, 7), u = a + b - i; if (a !== b && i < Math.min(a, b) - 5 && u < 100 && u !== 2 * i) return { a, b, i, u }; } },
  a17() {
    const o = this._four(), F = this._forms(o.a), V = x => `${this._v(x / F.d)}${F.u ? ' %' : ''}`, s = o.a + o.b;
    return this._num(`P(A) = ${V(o.a)}<br>P(B) = ${V(o.b)}<br>P(A ∩ B) = ${V(o.i)}<br>Combien vaut P(A ∪ B) ?`, o.u / F.d, this._not(o.u, [s, o.u - o.i, s + o.i, Math.abs(o.a - o.b), o.u + 5, o.u - 10, o.u - 5]).filter(x => x < 100).map(x => x / F.d), `${this._v(o.a / F.d)} + ${this._v(o.b / F.d)} − ${this._v(o.i / F.d)} = ${this._v(o.u / F.d)}`, 'Additionne P(A) et P(B), puis retire la partie commune.', F.u);
  },
  b17() {
    for (;;) {
      const o = this._two([8, 10, 12, 15]), a = o.a.length, b = o.b.length, i = o.i.length, u = o.u.length, n = o.n; if (a + b >= n || a === b) continue;
      const q = 'Combien vaut P(A ∪ B) ?', W = [[a + b, n], [i, n], [u - i, n], [u - 1, n], [u + 1, n]], e = `${this._fr(a + b, n)} − ${this._fr(i, n)} = ${this._fr(u, n)}`;
      return { ...this._frac(`${o.t}<br>${q}`, [u, n], W, e), long: o.t, subs: [
        this._stepFrac('Combien vaut P(A ∩ B) ?', [i, n], [[u, n], [a, n], [b, n], [i + 1, n], [a + b, n]], `A ∩ B = ${this._set(o.i)}`),
        this._stepFrac('Combien vaut P(A) + P(B) ?', [a + b, n], [[u, n], [a + b, 2 * n], [i, n], [a + b + 1, n]], `${this._fr(a, n)} + ${this._fr(b, n)} = ${this._fr(a + b, n)}`),
        this._stepFrac(q, [u, n], W, e)] };
    }
  },
  c17() {
    const o = this._four(), F = this._forms(o.a), V = x => `${this._v(x / F.d)}${F.u ? ' %' : ''}`, s = o.a + o.b;
    return this._num(`P(A) = ${V(o.a)}<br>P(B) = ${V(o.b)}<br>P(A ∪ B) = ${V(o.u)}<br>Combien vaut P(A ∩ B) ?`, o.i / F.d, this._not(o.i, [Math.abs(o.a - o.b), o.u - o.a, o.u - o.b, 100 - o.u, o.i + 5, o.i + 10]).map(x => x / F.d), `${this._v(o.a / F.d)} + ${this._v(o.b / F.d)} − ${this._v(o.u / F.d)} = ${this._v((s - o.u) / F.d)}`, 'P(A) + P(B) dépasse P(A ∪ B) : de combien ?', F.u);
  },
  d17() {
    const o = this._four(), V = x => this._v(x / 100), S = this._p([['On choisit un élève au hasard.', 'qu’il fasse du sport', 'qu’il fasse de la musique', 'qu’il fasse du sport ou de la musique'], ['On choisit un client au hasard.', 'qu’il prenne une entrée', 'qu’il prenne un dessert', 'qu’il prenne une entrée ou un dessert'], ['On choisit une touriste au hasard.', 'qu’elle visite le musée', 'qu’elle visite le château', 'qu’elle visite le musée ou le château'], ['On choisit une lectrice au hasard.', 'qu’elle aime les BD', 'qu’elle aime les romans', 'qu’elle aime les BD ou les romans']]), f = /elle/.test(S[1]), v = S[1].split(' ')[1];
    return this._num(`${S[0]} La probabilité ${S[1]} est ${V(o.a)}. La probabilité ${S[2]} est ${V(o.b)}. La probabilité ${f ? 'qu’elle' : 'qu’il'} ${v} les deux est ${V(o.i)}. Quelle est la probabilité ${S[3]} ?`, o.u / 100, this._not(o.u, [o.a + o.b, o.u - o.i, o.a + o.b + o.i, o.u + 5, o.u - 10, o.u - 5, o.a, o.b]).filter(x => x < 100).map(x => x / 100), `On retire la partie comptée deux fois : ${V(o.a)} + ${V(o.b)} − ${V(o.i)} = ${V(o.u)}.`, '« Ou » veut dire : l’un, l’autre, ou les deux.');
  },
  e17() {
    for (;;) {
      const o = this._two([8, 10, 12, 15]), n = o.n, a = o.a.length, b = o.b.length, i = o.i.length, F = x => this._fr(x, n); if (a === b || a * b === n * o.u.length) continue;
      return LitKit._q(`${o.t}<br>Quel calcul donne P(A ∪ B) ?`, `${F(a)} + ${F(b)} − ${F(i)}`, [`${F(a)} + ${F(b)}`, `${F(a)} + ${F(b)} + ${F(i)}`, `${F(a)} × ${F(b)}`], `A ∩ B = ${this._set(o.i)} : ${i > 1 ? 'ces issues sont comptées' : 'cette issue est comptée'} deux fois dans P(A) + P(B).`);
    }
  },

  // ---------- pb18 : deux urnes ----------
  _prime(x) { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; },
  _balls(n, top = 40) { return LitKit._mix(this._nums(top)).slice(0, n).sort((a, b) => a - b); },
  a18() {
    for (;;) {
      const n = this._int(6, 10), l = this._balls(n), m = this._p([3, 4, 5, 6]), x = this._p([10, 15, 20, 25, 30]), [w, ok] = this._p([['un nombre pair', v => v % 2 === 0], ['un nombre premier', v => this._prime(v)], ['un nombre premier', v => this._prime(v)], [`un multiple de ${m}`, v => v % m === 0], [`un nombre supérieur ou égal à ${x}`, v => v >= x]]), g = l.filter(ok), k = g.length; if (k < 2 || k > n - 2 || 2 * k === n || (/sup/.test(w) && !l.includes(x))) continue;
      return this._frac(`Une urne contient ${n} boules numérotées : ${l.join(' ; ')}. On en tire une au hasard. Quelle est la probabilité d’obtenir ${w} ?`, [k, n], [[k - 1, n], [k + 1, n], [n - k, n], [1, k], [1, n]], `${k} boules conviennent : ${this._list(g)}.`);
    }
  },
  b18() {
    for (;;) {
      const want = this._int(0, 2), x = this._p([10, 15, 20, 25]), A = this._balls(this._p([4, 5, 6]), 36), B = this._balls(this._p([8, 9, 10]), 36), k = l => l.filter(v => v >= x), a = k(A), b = k(B), p = a.length / A.length, r = b.length / B.length, d = p - r;
      if ([a, b].some(l => l.length < 2) || a.length > A.length - 2 || b.length > B.length - 2 || (want === 2 ? Math.abs(d) > 1e-9 : (want ? -d : d) < 0.05) || !(A.includes(x) || B.includes(x))) continue;
      const long = `Urne A : ${A.join(' ; ')}<br>Urne B : ${B.join(' ; ')}<br>On tire une boule au hasard dans l’une des urnes.`, R = ['L’urne A', 'L’urne B', 'Les deux urnes se valent', 'On ne peut pas savoir'], D = (l, L) => { const y = l.length / L.length; return `${l.length} ÷ ${L.length} ${1000 * y % 10 ? '≈' : '='} ${this._v(Math.round(100 * y) / 100)}`; }, q = `On gagne avec un nombre supérieur ou égal à ${x}. Quelle urne faut-il choisir ?`, e = `Urne A : ${D(a, A)}. Urne B : ${D(b, B)}.`, W = (l, L) => [[l.length - 1, L.length], [l.length + 1, L.length], [L.length - l.length, L.length], [1, L.length], [l.length, L.length + l.length], [l.length + 2, L.length]].filter(([y, z]) => y < z);
      return { ...LitKit._q(`${long}<br>${q}`, R[want], R.filter((_, i) => i !== want), e), long, subs: [
        this._stepFrac(`Dans l’urne A, quelle est la probabilité d’obtenir un nombre supérieur ou égal à ${x} ?`, [a.length, A.length], W(a, A), `${a.length} boules conviennent : ${this._list(a)}.`),
        this._stepFrac('Quelle est cette probabilité dans l’urne B ?', [b.length, B.length], W(b, B), `${b.length} boules conviennent : ${this._list(b)}.`),
        this._step('On gagne avec ces nombres. Quelle urne faut-il choisir ?', R[want], R.filter((_, i) => i !== want), e)] };
    }
  },
  c18() {
    for (;;) {
      const n = this._int(7, 9), l = this._balls(n, 50), g = l.filter(v => this._prime(v)), k = g.length, odd = l.filter(v => v % 2).length, bad = l.find(v => [1, 9, 15, 21, 27, 33, 39, 49].includes(v)); if (k < 2 || k > n - 2 || odd === k || !bad) continue;
      return this._num(`Voici les numéros des boules d’une urne : ${l.join(' ; ')}. Combien de ces nombres sont premiers ?`, k, this._not(k, [odd, n - k, k + 1, k - 1, k + 2]), `Ce sont ${this._list(g)}. ${bad === 1 ? 'Le nombre 1 n’a qu’un diviseur.' : `${bad} n’est pas premier : ${bad} = ${bad % 3 ? 7 : 3} × ${bad / (bad % 3 ? 7 : 3)}.`}`, 'Un nombre premier a exactement deux diviseurs : 1 et lui-même.');
    }
  },
  d18() {
    for (;;) {
      const n = this._int(5, 16), k = this._int(2, n - 2), m = this._int(1, 4), win = Math.random() < 0.65, a = win ? k + m : k, N = n + m; if (2 * a === N || 2 * k === n) continue; const s = m > 1 ? 's' : '';
      return this._frac(`Une urne contient ${n} boules, dont ${k} gagnantes. On ajoute ${m} boule${s} ${win ? 'gagnante' : 'perdante'}${s}, puis on tire une boule au hasard. Quelle est la probabilité de gagner ?`, [a, N], [[k + m, n], [win ? k : k + m, N], [k, n], [N - a, N], [a + 1, N], [a - 1, N]].filter(([x, y]) => x < y), `Il y a ${win ? `${k} + ${m} = ${a}` : k} boules gagnantes et ${n} + ${m} = ${N} boules en tout.`);
    }
  },
  e18() {
    for (;;) {
      const n = this._p([4, 5, 6, 8, 10, 12]), k = this._int(2, n - 1), N = this._p([10, 12, 15, 16, 20, 24, 25, 30, 40]), v = N * k / n; if (N <= n || v % 1 || 2 * k === n) continue;
      return this._num(`Une urne A contient ${n} boules, dont ${k} gagnantes. Une urne B contient ${N} boules. Combien de boules gagnantes faut-il dans l’urne B pour avoir la même probabilité de gagner dans les deux urnes ?`, v, this._not(v, [k, k + N - n, N - v, v + 1, v - 1, v + 2]), `${this._fr(k, n)} = ${this._fr(v, N)}`, 'Écris deux fractions égales.');
    }
  },

  // ---------- pb19 : deux boîtes, un produit ----------
  // A et B : numéros des deux boîtes ; P : tous les produits
  _boxes(sa, sb, top = 9) { const A = LitKit._mix(this._nums(top).slice(1)).slice(0, sa).sort((a, b) => a - b), B = LitKit._mix(this._nums(7).slice(1)).slice(0, sb).sort((a, b) => a - b); return { A, B, P: A.flatMap(a => B.map(b => a * b)), N: sa * sb, t: `Une première boîte contient des boules numérotées ${this._et(A)}. Une seconde contient des boules numérotées ${this._et(B)}. On tire une boule dans chaque boîte et on multiplie les numéros.` }; },
  _ptab(o) { return this.dbl(o.B, o.A, (b, a) => a * b, null, '×'); },
  _short: 'On tire une boule dans chaque boîte et on multiplie. Voici les produits.',
  a19() {
    for (;;) {
      const o = this._boxes(this._p([3, 4]), this._p([2, 3])), x = this._p(o.P), k = o.P.filter(v => v === x).length, N = o.N; if (k < 2 && Math.random() < 0.75) continue;
      return this._frac(`${this._short}${this._ptab(o)}Quelle est la probabilité d’obtenir ${x} ?`, [k, N], [[1, new Set(o.P).size], [k + 1, N], [k - 1, N], [k, N - 1], [k + 2, N]].filter(([a, b]) => a < b), `Le produit ${x} est écrit dans ${k} case${k > 1 ? 's' : ''} sur ${N}.`);
    }
  },
  b19() {
    for (;;) {
      const o = this._boxes(3, this._p([2, 3])), m = this._p([3, 4, 5, 6]), k = o.P.filter(v => v % m === 0).length, N = o.N; if (k < 2 || k > N - 1 || 2 * k === N) continue;
      const q = `Quelle est la probabilité d’obtenir un multiple de ${m} ?`, W = [[N - k, N], [k - 1, N], [k + 1, N], [1, N], [1, k]].filter(([a, b]) => a < b), g = o.P.filter(v => v % m === 0).sort((a, b) => a - b), e = `${k} cases sur ${N} conviennent.`;
      return { ...this._frac(`${o.t} ${q}`, [k, N], W, e), long: o.t, subs: [
        this._stepNum('Combien de cases y a-t-il dans le tableau des produits ?', N, this._not(N, [3 + o.B.length, 2 * N, N + 1, N - 1]), `3 × ${o.B.length} = ${N}`, 'Compte les lignes et les colonnes.'),
        this._stepNum(`Combien de cases contiennent un multiple de ${m} ?`, k, this._not(k, [k - 1, k + 1, N - k, k + 2]), `Les produits qui conviennent : ${this._list(g)}.`, 'Écris tous les produits, puis compte.'),
        this._stepFrac(q, [k, N], W, e)] };
    }
  },
  // Vrai ou faux ? Le verdict et sa justification
  c19() {
    for (;;) {
      const o = this._boxes(3, this._p([2, 3, 4])), N = o.N, m = this._p([2, 3, 4, 5]), [w, ok] = this._p([[m === 2 ? 'un nombre pair' : `un multiple de ${m}`, v => v % m === 0], ['un nombre impair', v => v % 2 === 1], ['un nombre plus grand que 20', v => v > 20]]), k = o.P.filter(ok).length, yes = Math.random() < 0.5, d = this._p([2, 3, 4, 6]), c = this._int(1, d - 1), g = (a, b) => (b ? g(b, a % b) : a); if (k < 2 || k > N - 2 || g(c, d) > 1 || (Math.abs(c / d - k / N) < 1e-9) !== yes || Math.abs(c / d - k / N) > 0.3 || k < 3) continue;
      const T = x => `Vraie : ${x} cases sur ${N}`, F = x => `Fausse : ${x} cases sur ${N}`, z = k + (Math.random() < 0.5 ? 1 : -1) || k + 1;   // deux réponses dans chaque camp
      return LitKit._q(`${this._short}${this._ptab(o)}Affirmation : « Il y a ${c} chance${c > 1 ? 's' : ''} sur ${d} d’obtenir ${w}. » Est-elle vraie ?`, yes ? T(k) : F(k), yes ? [T(z), F(k), F(z)] : [F(z), T(k), T(z)], `${k} cases sur ${N} conviennent, et ${this._fr(k, N)} ${yes ? 'est égal' : 'n’est pas égal'} à ${this._fr(c, d)}.`);
    }
  },
  d19() {
    for (;;) {
      const o = this._boxes(3, 2, 7), P = [...new Set(o.P)].sort((a, b) => a - b), p = this._p(P), t = this._p([4, 7, 8, 9, 11, 12, 13, 17, 19]), R = p * t, ok = P.filter(v => R % v === 0); if (ok.length !== 1 || p < 6 || p > 30) continue;
      return this._num(`On tire une boule dans chacune des deux boîtes. Le produit des deux numéros est l’un de ces nombres : ${P.join(' ; ')}. On le multiplie par un nombre entier et on obtient ${R}. Quel est ce nombre entier ?`, t, this._not(t, [p, t + 1, t + 2, t - 1, t - 2]), `${R} est divisible par ${p}, mais pas par les autres produits. ${R} ÷ ${p} = ${t}`, `Cherche le produit qui divise ${R}.`);
    }
  },
  e19() {
    for (;;) {
      const o = this._boxes(3, this._p([2, 3])), j = this._int(0, 2), v = o.A[j], A = o.A.map((x, i) => (i === j ? '?' : x));
      return this._num(`${this._short}${this.dbl(o.B, A, (b, a) => b * (a === '?' ? v : a), null, '×')}Quel numéro le point d’interrogation cache-t-il ?`, v, this._not(v, [o.B[0] * v, v + 1, v - 1, v + 2]), `Sur la première ligne : ${o.B[0]} × ${v} = ${o.B[0] * v}.`, 'Divise un produit de cette colonne par le numéro de sa ligne.');
    }
  }
});
// pb17, facultative : ses questions restent dans sa leçon
for (const kind of [18, 19].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'proba', make() { return ProbaKit.question(kind); } });
