/* ===== 2 · DATA/GÉNÉRATEUR « ÉQUATIONS » (3e : e13 à e18). Suite de EqKit (2-eq.js, 2-eq4.js) : produit nul, factorisation, x² = a, inéquations, problèmes. Aucun DOM. =====
   Contenu : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. Réponses « 3 et −2 » : quatre ensembles de solutions différents, au choix.
   Dessin : { m: 'draw', ray: { v: borne, right: solutions à droite } } (solutions d'une inéquation sur une droite graduée). */
Object.assign(EqKit, {
  // ---------- outils communs ----------
  // n/d en écriture exacte : entier, décimal si la division se termine, sinon fraction irréductible
  _rt(n, d) { if (!n) return '0'; const g = this._gcd(Math.abs(n), Math.abs(d)) * Math.sign(d), N = n / g, D = d / g; let r = D; for (const p of [2, 5]) while (r % p === 0) r /= p; return r === 1 ? this._R(N / D) : `${N < 0 ? '−' : ''}${Math.abs(N)}/${D}`; },
  _root(a, b) { return this._rt(-b, a); },                              // solution de ax + b = 0
  _fac(a, b) { return b ? `(${this._side(a, b)})` : this._A(a); },      // facteur : (2x − 9) ou x
  _nb(t) { return t.replace(/ /g, '\u00a0'); },
  _set(r, s) { return `${r} et ${s}`; },
  _neg(r) { return r === '0' ? r : r[0] === '−' ? r.slice(1) : '−' + r; },
  // Résoudre ax + b = 0 : réponse écrite, nombre ou fraction
  _lin(a, b) {
    const r = this._root(a, b), t = `Résous : ${this._side(a, b)} = 0. Combien vaut x ?`, e = a === 1 ? `x = ${r}` : `${this._A(a)} = ${this._R(-b)}, donc x = ${r}.`;
    if (!r.includes('/')) return this._relStep(t, +(-b / a).toFixed(4), [b / a, -b, -a / b], e);
    const [n, d] = r.replace('−', '-').split('/').map(Number); return { t, answer: { t: 'frac', n, d, signed: true }, e };
  },
  _fin(q) { return { ...this._step('Quelles sont les solutions de l’équation ?', q), write: undefined }; },
  _4(right, wrongs) { const w = [...new Set(wrongs)].filter(t => t !== right); return w.length >= 3 ? w.slice(0, 3) : null; },
  _ou(a, b, c, d) { return `${this._side(a, b)} = 0 ou ${this._side(c, d)} = 0`; },

  // ---------- e13 : produit nul ----------
  _eq13(hard) {   // [a, b, c, d] : (ax + b)(cx + d) = 0, solutions différentes, même au signe près
    for (;;) { const zero = Math.random() < 0.25, a = zero || !hard ? 1 : this._i(1, 4), b = zero ? 0 : this._nz(-9, 9), c = hard ? this._i(2, 7) : this._p([1, 1, 2, 3, 4, 5]), d = this._nz(-15, 15);
      if (Math.abs(b * c) === Math.abs(d * a) || this._gcd(a, Math.abs(b) || 1) > 1 || (!hard && d % c) || (hard && (d % c === 0 || Math.abs(d) < 2))) continue; return [a, b, c, d]; }
  },
  _sol13(e, head, why) {
    const [a, b, c, d] = e, r = this._root(a, b), s = this._root(c, d), n = x => this._neg(x), right = this._set(r, s);
    return LitKit._q(head, right, r === '0' ? [this._set('0', n(s)), `${s} seulement`, this._set(s === '1' ? '−1' : '1', s)] : [this._set(n(r), n(s)), this._p([this._set(r, n(s)), this._set(n(r), s)]), `${s} seulement`], why || `Un des facteurs est nul : ${this._ou(a, b, c, d)}. Les solutions sont ${right}.`);
  },
  a13() { const e = this._eq13(), [a, b, c, d] = e; return this._sol13(e, `Quelles sont les solutions de cette équation ?<br>${this._fac(a, b)}(${this._side(c, d)}) = 0`); },
  b13() {
    const e = this._eq13(true), [a, b, c, d] = e, q = this._sol13(e, `Résous cette équation :<br>${this._fac(a, b)}(${this._side(c, d)}) = 0`);
    q.subs = [this._pick4('Quelles équations écris-tu ?', this._ou(a, b, c, d), [`${this._side(a, b)} = ${this._side(c, d)}`, this._ou(a, -b, c, -d), `${this._side(a, b)} = 1 ou ${this._side(c, d)} = 1`], 'Un produit est nul si l’un au moins de ses facteurs est nul.'), ...(b ? [this._lin(a, b)] : []), this._lin(c, d), this._fin(q)];
    return q;
  },
  o13() { const [, b, c, d] = this._eq13(true), B = b || 4, k = this._i(1, 9), u = this._side(1, B), v = this._side(c, d); return LitKit._q('Pour quelle équation peux-tu utiliser directement la règle du produit nul ?', `(${u})(${v}) = 0`, [`(${u}) + (${v}) = 0`, `(${u})(${v}) = ${k}`, `${v} = ${u}`], 'Il faut un produit, et un second membre égal à 0.'); },

  // ---------- e14 : facteur commun ----------
  _eq14() { const k = this._p([1, 1, 2, 3, 4, 5]); let p; do { p = this._nz(-9, 9); } while (Math.abs(p) < 2); return [k, p]; },
  a14() {
    const [k, p] = this._eq14(), K = k === 1 ? '' : k, m = k * p, s = this._R(-p), two = Math.random() < 0.3, f = `${K}x(x${this._pm(p)})`;
    return LitKit._q(`Quelles sont les solutions de cette équation ?<br>${K}x²${two ? ` = ${this._A(-m)}` : ` ${this._pm(m).trim()}x = 0`}`, `0 et ${s}`, this._p([[`0 et ${this._R(p)}`, `${s} seulement`, k > 1 ? `0 et ${this._R(-m)}` : `1 et ${s}`]]), `${two ? `On ${m > 0 ? 'ajoute' : 'soustrait'} ${Math.abs(m)}x aux deux membres. ` : ''}On factorise : ${f} = 0. Donc x = 0 ou x${this._pm(p)} = 0.`);
  },
  b14() {
    for (;;) {
      const g = this._p([1, 1, 2]), p = this._nz(-7, 7), a = this._i(1, 5), b = this._nz(-8, 8), c = this._i(1, 5), d = this._nz(-8, 8), plus = Math.random() < 0.5, s = plus ? 1 : -1, A = a + s * c, B = b + s * d;
      if (!A || !B || B % A || this._gcd(g, Math.abs(p)) > 1 || Math.abs(B * g) === Math.abs(p * A) || (a === g && Math.abs(b) === Math.abs(p)) || (c === g && Math.abs(d) === Math.abs(p)) || (a === c && b === d) || b === s * d) continue;
      const F = this._fac(g, p), P = this._fac(A, B), w = this._4(`${F}${P} = 0`, [`${F}${this._fac(A, b - s * d)} = 0`, `${F}${this._fac(a - s * c || a, b - s * d)} = 0`, `${F}²${P} = 0`, `${F}${this._fac(A, -B)} = 0`]); if (!w) continue;
      const q = this._sol13([g, p, A, B], `Résous cette équation :<br>${this._nb(`${F}(${this._side(a, b)})`)} ${this._nb(`${plus ? '+' : '−'} ${F}(${this._side(c, d)}) = 0`)}`, `On factorise par ${F} : ${F}${P} = 0. Les solutions sont ${this._set(this._root(g, p), this._root(A, B))}.`);
      q.subs = [this._pick4('Quel est le facteur commun ?', this._side(g, p), [this._side(a, b), this._side(c, d), this._side(A, B)], 'C’est le facteur présent dans les deux produits.'),
        this._pick4('Factorise, puis réduis. Quelle équation obtiens-tu ?', `${F}${P} = 0`, w, `(${this._side(a, b)}) ${plus ? '+' : '−'} (${this._side(c, d)}) = ${this._side(A, B)}`), this._lin(g, p), this._lin(A, B), this._fin(q)];
      if (new Set(q.subs[0].choices).size < 4) continue; q.tied = true; return q;   // coupure entre les deux produits seulement
    }
  },
  o14() { const p = this._i(2, 12), k = this._p(['', '', 2, 3]), m = (k || 1) * p; return LitKit._q(`Tu veux résoudre cette équation :<br>${k}x² = ${m}x<br>Que fais-tu d’abord sur les deux membres ?`, `Soustraire ${m}x`, [`Ajouter ${m}x`, 'Diviser par x', `Soustraire ${m}`], `On obtient ${k}x² − ${m}x = 0, puis on factorise. Diviser par x ferait perdre la solution 0.`); },

  // ---------- e15 : a² − b² ----------
  a15() {
    for (;;) {
      const a = this._p([1, 1, 2, 3, 4, 5]), c = this._i(2, 10); if (this._gcd(a, c) > 1) continue;
      const r = this._rt(c, a), pair = t => `${t} et ${this._neg(t)}`, w = this._4(pair(r), [`${r} seulement`, a > 1 ? pair(this._rt(c, a * a)) : pair(this._rt(c * c, 2)), pair(this._rt(c * c, a))]); if (!w) continue;
      return LitKit._q(`Quelles sont les solutions de cette équation ?<br>${a > 1 ? a * a : ''}x² − ${c * c} = 0`, pair(r), w, `On factorise : (${this._A(a)} − ${c})(${this._A(a)} + ${c}) = 0. Les solutions sont ${pair(r)}.`);
    }
  },
  b15() {
    for (;;) {
      const a = this._p([1, 1, 2, 3]), p = this._nz(-8, 8), c = this._i(2, 9), u = p - c, v = p + c; if (!u || !v || c * c === Math.abs(p) || this._gcd(a, Math.abs(p)) > 1) continue;
      const S = this._side(a, p), right = `${this._fac(a, u)}${this._fac(a, v)} = 0`, w = this._4(right, [`${this._fac(a, p - c * c)}${this._fac(a, p + c * c)} = 0`, `${this._fac(a, u)}² = 0`, `${this._fac(a, u)}${this._fac(a, -u)} = 0`]); if (!w) continue;
      const q = this._sol13([a, u, a, v], `Résous cette équation :<br>(${S})² − ${c * c} = 0`, `On factorise : ${right}. Les solutions sont ${this._set(this._root(a, u), this._root(a, v))}.`); if (new Set(q.choices).size < 4) continue;
      q.subs = [this._pick4('Factorise avec a² − b², puis réduis chaque facteur.', right, w, `${c * c} = ${c}² : on écrit (${S} − ${c})(${S} + ${c}), puis on réduit.`), this._lin(a, u), this._lin(a, v), this._fin(q)];
      return q;
    }
  },
  o15() { const n = this._i(2, 20), N = n * n; return LitKit._q('Quelle équation n’a aucune solution ?', `x² + ${N} = 0`, [`x² − ${N} = 0`, `x² + ${N}x = 0`, `(x + ${n})² = 0`], `Un carré est toujours positif ou nul : x² + ${N} est au moins égal à ${N}.`); },

  // ---------- e16 : x² = a ----------
  _sq(n) { return Math.sqrt(n) % 1 === 0; },
  _any(lo, hi) { let n; do { n = this._i(lo, hi); } while (this._sq(n)); return n; },
  // a positif : carré parfait ou non ; a négatif. { right, wrongs, why }
  _sol16(A) {
    const m = Math.abs(A), r = this._sq(m) ? String(Math.sqrt(m)) : `√${m}`, h = this._R(m / 2), none = 'Aucune solution', pair = `${r} et −${r}`;
    if (!A) return { right: '0 seulement', wrongs: [none, '1 et −1', '2 et −2'], why: 'Le seul nombre dont le carré est 0 est 0.' };
    return A > 0 ? { right: pair, wrongs: [`${r} seulement`, `${h} et −${h}`, none], why: `${m} est positif : il y a deux solutions opposées, ${pair}.` } : { right: none, wrongs: [pair, `−${r} seulement`, `−${h} et ${h}`], why: `${this._R(A)} est négatif, et un carré n’est jamais négatif : il n’y a aucune solution.` };
  },
  _a16() { const u = Math.random(); return u < 0.06 ? 0 : u < 0.35 ? this._i(3, 12) ** 2 : u < 0.72 ? this._any(5, 60) : -(Math.random() < 0.5 ? this._i(3, 10) ** 2 : this._any(5, 40)); },
  a16() { const A = this._a16(), s = this._sol16(A); return LitKit._q(`Quelles sont les solutions de cette équation ?<br>x² = ${this._R(A)}`, s.right, s.wrongs, s.why); },
  b16() {
    let A; do { A = this._a16(); } while (!A || Math.abs(A) > 50); const k = this._i(2, 5), m = this._nz(-15, 15), n = k * A + m, s = this._sol16(A), g = `${k}x²`, N = this._R(n);
    const q = LitKit._q(`Résous cette équation :<br>${g}${this._pm(m)} = ${N}`, s.right, s.wrongs, `${g} = ${this._R(k * A)}, puis x² = ${this._R(A)}. ${s.why}`);
    q.subs = [this._relStep(`Isole le terme en x². Combien vaut ${g} ?`, k * A, [n + m, -k * A, n], `On ${m > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(m)} aux deux membres : ${N} ${m > 0 ? '−' : '+'} ${Math.abs(m)} = ${this._R(k * A)}.`), this._relStep('Combien vaut x² ?', A, [k * A - k, -A, k * A], `On divise les deux membres par ${k} : ${this._R(k * A)} ÷ ${k} = ${this._R(A)}.`),
      this._pick4(`x² = ${this._R(A)}. Combien l’équation a-t-elle de solutions ?`, A > 0 ? 'Deux' : 'Aucune', A > 0 ? ['Aucune', 'Une seule', 'Une infinité'] : ['Une seule', 'Deux', 'Une infinité'], A > 0 ? `${this._R(A)} est strictement positif.` : 'Un carré n’est jamais négatif.'), ...(A > 0 ? [this._fin(q)] : [])];
    return q;
  },
  o16() { const p = this._any(5, 60), s = this._i(2, 9) ** 2, t = this._i(2, 9) ** 2; return this._p([() => LitKit._q('Quelle équation a deux solutions ?', `x² = ${p}`, [`x² = −${s}`, 'x² = 0', `x² + ${t} = 0`], `${p} est strictement positif : les solutions sont √${p} et −√${p}.`), () => LitKit._q('Quelle équation a une seule solution ?', `${this._p(['', 2, 3, 5])}x² = 0`, [`x² = ${p}`, `x² = −${s}`, `x² = ${t}`], 'Seul 0 a pour carré 0.')])(); },

  // ---------- e17 : inéquations ax ≥ b (facultative) ----------
  rayFig(v, right) { return { m: 'draw', ray: { v, right } }; },
  _ineq(v) { const r = this._R(v), n = this._R(-v); return right => [`x ${right ? '≥' : '≤'} ${r}`, [`x ${right ? '≤' : '≥'} ${r}`, `x ${right ? '≥' : '≤'} ${n}`, `x ${right ? '≤' : '≥'} ${n}`]]; },
  _eq17() { let a, r; do { a = (Math.random() < 0.6 ? -1 : 1) * this._i(2, 9); r = this._nz(-10, 10); } while (Math.abs(a) === Math.abs(r)); return { a, r, b: a * r, up: a > 0 }; },
  _why17({ a, r, up }) { return `On divise par ${this._R(a)}, qui est ${up ? 'positif : le sens ne change pas' : 'négatif : le sens change'}. On obtient x ${up ? '≥' : '≤'} ${this._R(r)}.`; },
  a17() { const e = this._eq17(), [right, w] = this._ineq(e.r)(e.up); return LitKit._q(`Quelles sont les solutions de cette inéquation ?<br>${this._A(e.a)} ≥ ${this._R(e.b)}`, right, w, this._why17(e)); },
  b17() {
    const e = this._eq17(), { a, r, b, up } = e, [right, w] = this._ineq(r)(up), yn = ['Oui', 'Non'], q = LitKit._q(`Résous cette inéquation :<br>${this._A(a)} ≥ ${this._R(b)}`, right, w, this._why17(e));
    q.subs = [{ t: `On divise les deux membres par ${this._R(a)}. Le sens de l’inégalité change-t-il ?`, choices: yn, right: up ? 1 : 0, e: `${this._R(a)} est ${up ? 'positif : le sens reste le même' : 'négatif : le sens change'}.` }, this._relStep(`Combien vaut ${this._R(b)} ÷ ${this._P(a)} ?`, r, [-r, b - a, b + a], `${this._R(a)} × ${this._P(r)} = ${this._R(b)}.`), { ...this._step('Quelles sont les solutions ?', q) }];
    return q;
  },
  d17() { const v = this._nz(-9, 9), up = Math.random() < 0.5, [right, w] = this._ineq(v)(up), q = LitKit._q('Les solutions sont en couleur. Quelle inégalité traduit ce dessin ?', right, w, `Les solutions sont à ${up ? 'droite' : 'gauche'} de ${this._R(v)}, et le crochet est tourné vers elles : ${this._R(v)} est une solution.`); q.figure = this.rayFig(v, up); return q; },
  o17() {
    for (;;) { const e = this._eq17(), { a, r, b, up } = e, d = up ? 1 : -1, ok = r + d * this._i(1, 3), w = [...new Set([r - d, r - 2 * d, -ok, r - 4 * d])].filter(x => a * x < b).slice(0, 3); if (w.length < 3) continue;
      return LitKit._q(`Quel nombre est une solution de cette inéquation ?<br>${this._A(a)} ≥ ${this._R(b)}`, this._R(ok), w.map(x => this._R(x)), `${this._R(a)} × ${this._P(ok)} = ${this._R(a * ok)}, et ${this._R(a * ok)} ≥ ${this._R(b)}.`); }
  },

  // ---------- e18 : problèmes de brevet ----------
  _grow() { let p, c; do { p = this._i(2, 7); c = this._i(5, 15); } while (c - p < 2 || c === 2 * p); return { p, c, x: c - p, y: -c - p, C: c * c }; },
  _same() { let a, b; do { a = this._i(2, 12); b = this._i(1, 8); } while (a <= b || (a * b) % (a - b)); return { a, b, x: a * b / (a - b), k: a - b }; },
  a18(o = {}) {
    return this._p(o.k ? [['prog', 'area', 'five'][o.k - 1]] : ['prog', 'prog', 'area', 'five']) === 'prog' ? this._prog18() : this._geo18(o);
  },
  _prog18() {
    for (;;) { const p = this._nz(-9, 9), c = this._i(2, 9), u = p - c, v = p + c; if (!u || !v || Math.abs(p) < 2) continue;
      const q = this._sol13([1, u, 1, v], `Programme : choisir un nombre, ${p > 0 ? 'ajouter' : 'soustraire'} ${Math.abs(p)}, élever au carré, puis soustraire ${c * c}. Pour quels nombres de départ obtient-on 0 ?`, `On résout (x${this._pm(p)})² − ${c * c} = 0. On factorise : ${this._fac(1, u)}${this._fac(1, v)} = 0. Les deux solutions conviennent.`); return q; }
  },
  _geo18(o) {
    if (o.k === 3 || (!o.k && Math.random() < 0.5)) { const n = this._i(3, 15); return this._num(`Un carré a un côté de x cm. Son aire, en cm², est égale à ${n} fois x. Combien mesure son côté ?`, n, [n * n, 4 * n, 2 * n], `x² = ${n}x, donc x(x − ${n}) = 0. Les solutions sont 0 et ${n}, mais un côté ne mesure pas 0 cm.`, 'cm'); }
    const A = this._any(5, 90); return LitKit._q(`L’aire d’un carré de côté x cm est égale à ${A} cm². Quelle est la longueur exacte de son côté ?`, `√${A} cm`, [`${this._R(A / 4)} cm`, `${this._R(A / 2)} cm`, `√${A} cm ou −√${A} cm`], `x² = ${A} donne √${A} et −√${A}. Une longueur est positive : on garde √${A}.`);
  },
  b18(o = {}) {
    if (o.k === 1 || (!o.k && Math.random() < 0.5)) {
      const { p, c, x, y, C } = this._grow(), Y = this._R(y), q = this._num(`On ajoute ${p} cm au côté d’un carré. L’aire du nouveau carré est ${C} cm². Combien mesurait le côté du premier carré ?`, x, [c, c + p, C - p], `(x + ${p})² = ${C} donne x = ${x} ou x = ${Y}. Une longueur est positive : le côté mesurait ${x} cm.`, 'cm');
      q.subs = [this._pick4('On appelle x le côté du premier carré, en cm. Quelle équation traduit le problème ?', `(x + ${p})² = ${C}`, [`x² + ${p} = ${C}`, `x² + ${p * p} = ${C}`, `4(x + ${p}) = ${C}`], `Le nouveau côté est x + ${p}. L’aire d’un carré est côté × côté.`),
        this._pick4('Factorise avec a² − b², puis réduis. Quelle équation obtiens-tu ?', `(x − ${x})(x + ${-y}) = 0`, [`(x + ${x})(x − ${-y}) = 0`, `(x − ${x})(x + ${x}) = 0`, `(x − ${-y})(x + ${-y}) = 0`], `(x + ${p})² − ${c}² = (x + ${p} − ${c})(x + ${p} + ${c})`),
        this._pick4('Quelles sont les solutions de cette équation ?', `${x} et ${Y}`, [`−${x} et ${-y}`, `${x} et −${x}`, `${x} seulement`], `x − ${x} = 0 ou x + ${-y} = 0.`), this._step('Combien mesurait le côté du premier carré ?', { ...q, explain: `Une longueur est positive : on écarte ${Y}. On vérifie : (${x} + ${p})² = ${C}.` })];
      return q;
    }
    const { a, b, x, k } = this._same(), kx = k === 1 ? 'x' : k + 'x', q = this._num(`Un carré de côté x cm a la même aire qu’un rectangle. Ce rectangle mesure x + ${a} cm sur x − ${b} cm. Combien vaut x ?`, x, [a * b, a + b, a - b], `x² = (x + ${a})(x − ${b}). On développe : x² = x² + ${kx} − ${a * b}. Donc ${k === 1 ? '' : `${kx} = ${a * b} et `}x = ${x}.`);
    q.subs = [this._pick4('Quelle équation traduit le problème ?', `x² = (x + ${a})(x − ${b})`, [`4x = (x + ${a})(x − ${b})`, `x² = (x + ${a}) + (x − ${b})`, `2x = (x + ${a})(x − ${b})`], 'On écrit que les deux aires sont égales.'),
      this._pick4('Développe et réduis le membre de droite.', `x² + ${kx} − ${a * b}`, [`x² − ${kx} − ${a * b}`, `x² + ${kx} + ${a * b}`, `x² − ${a * b}`], `x × x − ${b}x + ${a}x − ${a} × ${b}`),
      this._step(`Les x² s’annulent : 0 = ${kx} − ${a * b}. Combien vaut x ?`, { ...q, explain: `${k === 1 ? '' : `${kx} = ${a * b}, donc `}x = ${x}. On vérifie : ${x}² = ${x * x} et ${x + a} × ${x - b} = ${x * x}.` })];
    return q;
  },
  o18() { const { p, C } = this._grow(); return LitKit._q(`On ajoute ${p} cm au côté d’un carré de côté x cm. L’aire du nouveau carré est ${C} cm². Quelle équation traduit ce problème ?`, `(x + ${p})² = ${C}`, [`x² + ${p} = ${C}`, `x² + ${p * p} = ${C}`, `4(x + ${p}) = ${C}`], `Le nouveau côté est x + ${p}. L’aire d’un carré est côté × côté.`); }
});
// e17 est facultative : ses questions restent dans sa leçon et sa série
for (const kind of ['a13', 'b13', 'o13', 'a14', 'b14', 'o14', 'a15', 'b15', 'o15', 'a16', 'b16', 'o16', 'a18', 'b18', 'o18'])
  ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'equation', make() { return EqKit.question(kind); } });
