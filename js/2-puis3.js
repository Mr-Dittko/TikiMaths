/* ===== 2 · DATA/GÉNÉRATEUR « PUISSANCES », fin (3e : pu9 à pu13). Aucun DOM. Complète PuisKit (2-puis.js, 2-puis2.js).
   a9 à c9 = exposant négatif d'un nombre ; a10 à d10 = produits et quotients ; a11 à d11 = notation scientifique ; a12 à d12 = croissance ; a13 à c13 = type brevet.
   Toujours par la définition (compter les facteurs), jamais par une formule sur les exposants. Choix : docs/contenu/puissances_lot3.md */
Object.assign(PuisKit, {
  _strip(x) { const s = String(x); return [Number(s.replace(/0+$/, '')), s.length - 1]; },   // 64000 → [64, 4] : 6,4 × 10⁴
  _pw(a, n) { return a + this.sup(n); },
  _few(right, wrongs) { return [...new Set(wrongs)].filter(x => x !== right).slice(0, 3); },
  // 1/aⁿ en écriture décimale exacte (a = produit de 2 et de 5)
  _inv(a, n) { const p = a ** n; let e = 0; while (10 ** e % p) e++; return [10 ** e / p, -e]; },

  // ---------- pu9 : exposant négatif d'un nombre ----------
  INV: [[2, 4], [4, 1], [4, 2], [5, 1], [5, 2], [5, 3], [8, 1], [20, 1], [25, 1], [40, 1], [50, 1], [20, 2], [3, 0], [5, 0], [9, 0], [12, 0]],
  a9() {
    const [a, n] = this._p(this.INV), P = this._pw(a, -n), note = 'Ce n’est pas ça : reviens à la définition, avec l’inverse.';
    if (!n) return this._num(`Quelle est la valeur de ${P} ?`, '1', ['0', String(a), String(a * 10)], `C’est la convention de l’exposant zéro, pour un nombre différent de 0.<br>${P} = 1`, note);
    const [m, e] = this._inv(a, n), v = this.dec(m, e), p = a ** n;
    return this._num(`Quelle est l’écriture décimale de ${P} ?`, v, [this._neg(-a * n), this._neg(-p), this._neg(p), '−' + v, this.dec(m, e - 1)], `C’est l’inverse de ${n > 1 ? this._pw(a, n) : a}.<br>${P} = ${n > 1 ? `⟦1|${this._pw(a, n)}⟧ = ` : ''}⟦1|${p}⟧ = ${v}`, note);
  },
  b9() {
    const [a, n] = this._p([[2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [6, 3], [7, 2], [9, 2], [6, 4], [7, 4], [8, 3], [4, 4]]), long = a ** n > 700 || Math.random() < 0.5, D = long ? this._fac(a, n) : this._neg(a ** n), F = `⟦1|${D}⟧`, P = this._pw(a, n), G = `⟦1|${P}⟧`;
    const T = `On écrit cette fraction avec une puissance de ${a} :<br>${F}`, W = [n, -n - 1, 1 - n], q = this._exp(`${T}<br>Quel est l’exposant ?`, -n, W, `${long ? '' : `${D} = ${this._fac(a, n)}<br>`}${F} = ${G} = ${this._pw(a, -n)}`);
    q.long = T;
    q.subs = [this._step(`Le dénominateur est une puissance de ${a}. Quel est son exposant ?`, this._exp('', n, [n + 1, n - 1, -n], `On compte ${n} facteurs égaux à ${a} :<br>${this._fac(a, n)} = ${P}`)), this._step(`On a trouvé ${G}. Quel est l’exposant de la puissance de ${a} égale à cette fraction ?`, this._exp('', -n, W, `L’inverse de ${P} s’écrit avec l’exposant opposé.<br>${G} = ${this._pw(a, -n)}`))];
    return q;
  },
  c9() {
    const [a, n] = this._p([[3, 2], [3, 4], [4, 3], [5, 2], [5, 4], [6, 2], [6, 3], [7, 2], [7, 5], [8, 2], [9, 3], [11, 2], [12, 3]]), P = this._pw(a, n);
    return LitKit._q(`Quelle écriture est égale à ${this._pw(a, -n)} ?`, `⟦1|${P}⟧`, ['−' + P, `⟦1|${a} × ${n}⟧`, P], `Par définition, c’est l’inverse de ${P}.<br>${this._pw(a, -n)} = ⟦1|${P}⟧`);
  },

  // ---------- pu10 : produits et quotients ----------
  _par(a, n) { return n > 1 ? `(${this._fac(a, n)})` : String(a); },
  a10() {
    const a = this._p([10, 10, 2, 3, 5, 7]), T = E => `On écrit ce calcul avec une seule puissance de ${a} :<br>${E}<br>Quel est l’exposant ?`;
    if (Math.random() < 0.5) { const [m, n] = this._p([[2, 4], [4, 3], [2, 3], [4, 2], [3, 3], [5, 2], [2, 2], [3, 4]]), E = `${this._pw(a, m)} × ${this._pw(a, n)}`; return this._exp(T(E), m + n, this._few(m + n, [m * n, m - n, m + n + 1, m + n - 1, m + n + 2]), `On compte tous les facteurs : ${m}, puis ${n}, donc ${m + n}.<br>${E} = ${this._par(a, m)} × ${this._par(a, n)} = ${this._pw(a, m + n)}`); }
    const [m, n] = this._p([[5, 3], [6, 2], [7, 4], [4, 3], [6, 3], [3, 5], [2, 6], [3, 7], [2, 4]]), E = `⟦${this._pw(a, m)}|${this._pw(a, n)}⟧`, r = m - n, k = Math.min(m, n), left = Math.abs(r), one = left < 2 ? 'facteur' : 'facteurs';
    return this._exp(T(E), r, this._few(r, [-r, m + n, r > 0 ? r + 1 : r - 1, m * n]), `On simplifie par ${k} facteurs. Il reste ${left} ${one} au ${r > 0 ? 'numérateur' : 'dénominateur'}.<br>${E} = ${r > 0 ? '' : `⟦1|${this._pw(a, left)}⟧ = `}${this._pw(a, r)}`);
  },
  b10() {
    const [m, n] = this._p([[12, 7], [15, 9], [11, 4], [14, 6], [16, 13], [18, 10], [4, 9], [5, 12], [8, 14], [3, 11], [6, 13]]), a = this._p([10, 10, 10, 2, 3]), E = `⟦${this._pw(a, m)}|${this._pw(a, n)}⟧`, r = m - n, d = Math.abs(r), hi = Math.max(m, n), lo = Math.min(m, n), P = x => this._pw(a, x);
    const cut = `${P(hi)} = ${P(lo)} × ${P(d)}`, end = `On simplifie par ${P(lo)}.<br>${E} = ${r > 0 ? P(d) : `⟦1|${P(d)}⟧ = ${P(r)}`}`, W = this._few(r, [-r, m + n, r > 0 ? r + 1 : r - 1, r > 0 ? r - 1 : r + 1]), T = `On écrit ce quotient avec une seule puissance de ${a} :<br>${E}`;
    const q = this._exp(`${T}<br>Quel est l’exposant ?`, r, W, `${hi} facteurs, c’est ${lo} facteurs, puis ${d} facteurs.<br>${cut}<br>${end}`); q.long = T;
    q.subs = [this._step(`Complète cette égalité :<br>${P(hi)} = ${P(lo)} × ${a}<sup>…</sup><br>Quel est l’exposant ?`, this._exp('', d, this._few(d, [hi + lo, d + 1, d - 1, hi]), `${hi} facteurs, c’est ${lo} facteurs, puis ${d} facteurs.<br>${cut}`)), this._step('Quel est l’exposant du quotient ?', this._exp('', r, W, end))];
    return q;
  },
  c10() {
    const a = this._p([2, 3, 5, 10]), v = this._p([0, 1, 2]), P = n => this._pw(a, n);
    if (v === 0) { const [m, n] = this._p([[4, 2], [2, 3], [3, 4], [5, 3]]); return LitKit._q(`Quelle écriture est égale à ${P(m)} × ${P(n)} ?`, P(m + n), this._few(P(m + n), [P(m * n), this._pw(a * a, m + n), P(m + n + 2), P(m + n + 1)]), `On compte tous les facteurs égaux à ${a} : ${m}, puis ${n}, donc ${m + n}.<br>${P(m)} × ${P(n)} = ${P(m + n)}`); }
    if (v === 1) { const n = this._p([3, 4, 5, 6]); return LitKit._q(`Quelle écriture est égale à ${a} × ${P(n)} ?`, P(n + 1), [P(n), this._pw(a * a, n), P(n + 2)], `Le facteur ${a} seul compte pour 1. Avec les ${n} autres, il y a ${n + 1} facteurs.<br>${a} × ${P(n)} = ${P(n + 1)}`); }
    const [m, n] = this._p([[3, 2], [2, 4], [4, 3], [2, 1]].slice(0, a === 2 ? 3 : 4)), s = a ** m + a ** n, V = x => this._neg(x); return this._int4(`Quel est le résultat de ${P(m)} + ${P(n)} ?`, s, [a ** (m + n), a * m + a * n, a ** (m + n) * a], `C’est une somme : on calcule chaque puissance, puis on additionne.<br>${P(m)} + ${P(n)} = ${V(a ** m)} + ${V(a ** n)} = ${V(s)}`, 'Ce n’est pas ça : calcule chaque puissance, puis additionne.');
  },
  d10() {
    const [m, n] = this._p([[6, 2], [7, 3], [8, 5], [9, 4], [8, 2], [2, 6], [3, 7], [4, 9], [3, 5], [7, 2], [6, 5], [2, 3]]), r = m - n, E = Math.random() < 0.5 ? `${this.p10(m)} × ${this.p10(-n)}` : `${this.p10(-n)} × ${this.p10(m)}`, R = this.p10(r);
    return LitKit._q(`Quelle puissance de 10 est égale à ${E} ?`, R, this._few(R, [-r, m + n, -m * n, r + 1, r - 1].map(x => this.p10(x))), `Multiplier par ${this.p10(-n)}, c’est diviser par ${this.p10(n)}.<br>${E} = ⟦${this.p10(m)}|${this.p10(n)}⟧ = ${r > 0 ? '' : `⟦1|${this.p10(-r)}⟧ = `}${R}`);
  },

  // ---------- pu11 : calculer avec la notation scientifique ----------
  // `front` = [entier, puissance de 10] du nombre devant obtenu, x = exposant obtenu → notation scientifique [chiffres, exposant] et ligne de réajustement
  _fit([p, e], x) { const [m, k] = this._strip(p), n = k + e + x, f = this.dec(p, e); return { m, n, f, R: this.sci(m, n), raw: `${f} × ${this.p10(x)}`, ok: k + e === 0 }; },
  _sci4(prompt, z, wrongs, explain) { const n = z.n; return LitKit._q(prompt, z.R, this._few(z.R, [...wrongs, this.sci(z.m, n + 1), this.sci(z.m, n - 1), this.sci(z.m, n + 2)]), explain); },
  _why11(z) { return z.ok ? '' : `<br>${z.f} ${z.n > z.x ? 'n’est pas inférieur à 10' : 'est inférieur à 1'} : on réajuste.<br>${z.raw} = ${z.R}`; },
  _mul(a, m, b, n) { const x = m + n, z = this._fit([a * b, -this._d(a) - this._d(b)], x); z.x = x; z.E = `(${this.sci(a, m)}) × (${this.sci(b, n)})`; z.A = this._a(a); z.B = this._a(b); return z; },
  _add(a, b) { const d = Math.max(this._d(a), this._d(b)), s = a * 10 ** (d - this._d(a)) + b * 10 ** (d - this._d(b)); return [s, -d]; },
  a11() {
    const [a, b] = this._p([[2, 4], [3, 3], [2, 3], [4, 2], [15, 4], [12, 3], [25, 2], [31, 2], [15, 6]]), [m, n] = this._p([[3, 5], [4, 2], [5, 4], [6, 3], [2, 7], [3, 6], [8, 2]]), z = this._mul(a, m, b, n), s = this._fit(this._add(a, b), z.x);
    return this._sci4(`Quel est le résultat de ce produit ?<br>${z.E}`, z, [this.sci(z.m, m * n), s.R], `On regroupe les nombres devant, puis les puissances de 10 :<br>${z.A} × ${z.B} = ${z.f}<br>${this.p10(m)} × ${this.p10(n)} = ${this.p10(z.x)}<br>${z.E} = ${z.R}`);
  },
  b11() {
    const [a, b] = this._p([[6, 7], [5, 6], [8, 4], [9, 3], [7, 8], [25, 6], [4, 9], [35, 4], [8, 5]]), [m, n] = this._p([[2, 4], [3, 5], [4, 3], [5, 6], [6, 2], [7, 3]]), z = this._mul(a, m, b, n), w = `${z.A} × ${z.B} = ${z.f}`, p = `${this.p10(m)} × ${this.p10(n)} = ${this.p10(z.x)}`, fix = `${z.f} n’est pas inférieur à 10. On réajuste avec un facteur 10 de plus.<br>${z.raw} = ${z.R}`, s = this._add(a, b), T = `On calcule ce produit :<br>${z.E}`;
    const q = this._sci4(`Quelle est la notation scientifique de ce produit ?<br>${z.E}`, z, [z.raw, this.sci(z.m, z.x)], `${w}<br>${p}<br>${fix}`); q.long = T;
    q.subs = [this._step('Quel est le produit des nombres placés devant ?', this._num('', z.f, [this.dec(...s), this.dec(a * b * 10, -this._d(a) - this._d(b)), z.f + '0', this.dec(a * b + 1, -this._d(a) - this._d(b))], w, 'Ce n’est pas ça : multiplie les deux nombres placés devant.')),
      this._step(`Complète cette égalité :<br>${this.p10(m)} × ${this.p10(n)} = 10<sup>…</sup><br>Quel est l’exposant ?`, this._exp('', z.x, this._few(z.x, [m * n, m - n, z.x + 1, z.x - 1, z.x + 2]), `On compte tous les facteurs : ${m}, puis ${n}.<br>${p}`)),
      this._step(`On a trouvé ${z.raw}. Quel est l’exposant de sa notation scientifique ?`, this._exp('', z.n, [z.x, z.n + 1, z.x - 1], fix))];
    return q;
  },
  c11() {
    const [a, b] = this._p([[8, 4], [9, 3], [6, 4], [84, 4], [75, 25], [96, 3], [2, 8], [4, 5], [72, 9], [3, 6]]), [m, n] = this._p([[7, 3], [8, 2], [9, 4], [6, 5], [8, 6], [12, 7]]), E = `⟦${this.sci(a, m)}|${this.sci(b, n)}⟧`, x = m - n;
    const z = this._fit([a * 10 ** (4 + this._d(b) - this._d(a)) / b, -4], x), f = this.dec(z.m, z.n - x - this._d(z.m)); z.f = f; z.x = x; z.raw = `${f} × ${this.p10(x)}`;
    return this._sci4(`Quelle est la notation scientifique de ce quotient ?<br>${E}`, z, [this.sci(z.m, z.n + 2 * n), z.ok ? this.sci(z.m, x + 1) : this.sci(z.m, x)], `On divise les nombres devant, puis les puissances de 10 :<br>${this._a(a)} ÷ ${this._a(b)} = ${f}<br>⟦${this.p10(m)}|${this.p10(n)}⟧ = ${this.p10(x)}${this._why11(z)}`);
  },
  d11() {
    const [a, b] = this._p([[2, 3], [4, 2], [15, 4], [3, 3], [12, 5], [25, 3]]), [m, n] = this._p([[-3, 7], [-2, 6], [-4, 9], [-5, 2], [-6, 3], [-7, 4]]), z = this._mul(a, m, b, n), D = `⟦${this.p10(n)}|${this.p10(-m)}⟧`;
    return this._sci4(`Quel est le résultat de ce produit ?<br>${z.E}`, z, [this.sci(z.m, n - m), this.sci(z.m, -z.n)], `On regroupe les nombres devant, puis les puissances de 10 :<br>${z.A} × ${z.B} = ${z.f}<br>${this.p10(m)} × ${this.p10(n)} = ${D} = ${this.p10(z.x)}<br>${z.E} = ${z.R}`);
  },

  // ---------- pu12 : problèmes de croissance ----------
  // [énoncé, facteur, nombres d'étapes, question]
  GROW: [['Une bactérie se divise en 2 toutes les heures.', 2, [3, 4, 6, 7, 8], 'Combien y a-t-il de bactéries au bout de # heures ?'], ['On plie une feuille en 2, puis encore en 2, et ainsi de suite.', 2, [3, 4, 5, 6], 'Combien y a-t-il d’épaisseurs de papier après # pliages ?'], ['Une personne envoie un message à 3 amis. Chacun l’envoie à 3 nouveaux amis, et ainsi de suite.', 3, [2, 3, 5], 'Combien d’amis reçoivent le message à l’étape # ?']],
  a12() {
    const [t, f, N, ask] = this._p([0, 0, 1, 1, 2].map(i => this.GROW[i])), n = this._p(N), v = f ** n;
    return this._int4(`${t} ${ask.replace('#', n)}`, v, [f * n, f ** (n - 1), f ** (n + 1)], `On multiplie ${n} fois par ${f} :<br>${this._fac(f, n)} = ${this._pw(f, n)} = ${this._neg(v)}`, `Ce n’est pas ça : à chaque étape, on multiplie par ${f}.`);
  },
  START: [['Une culture contient # bactéries. Leur nombre double toutes les heures.', 2, [20, 30, 50, 100], [3, 4, 6], 'heures', 'Combien y a-t-il de bactéries'], ['Des algues couvrent # m² d’un lac. Chaque semaine, la surface couverte double.', 2, [3, 5, 6], [3, 4, 5], 'semaines', 'Combien de mètres carrés sont couverts'], ['Une vidéo a # vues. Chaque jour, son nombre de vues triple.', 3, [20, 50, 100], [3, 4], 'jours', 'Combien a-t-elle de vues']],
  b12() {
    const [t, f, S, N, u, ask] = this._p(this.START), s = this._p(S), n = this._p(N), p = f ** n, v = s * p, T = `${t.replace('#', s)} On s’intéresse au résultat au bout de ${n} ${u}.`, Q = `${ask} au bout de ${n} ${u} ?`, by = `On multiplie ${n} fois par ${f} :<br>${this._pw(f, n)} = ${this._fac(f, n)} = ${p}`, end = `${s} × ${this._pw(f, n)} = ${s} × ${p} = ${this._neg(v)}`;
    const q = this._int4(`${t.replace('#', s)} ${Q}`, v, [s * f * n, s * f ** (n - 1), s * f ** (n + 1), s + p], `${by}<br>${end}`, 'Ce n’est pas ça : calcule d’abord la puissance, puis multiplie par le nombre de départ.'); q.long = T;
    q.subs = [this._step('Par quel nombre le nombre de départ est-il multiplié en tout ?', this._int4('', p, [f * n, f ** (n - 1), f ** (n + 1)], by, `Ce n’est pas ça : on multiplie par ${f} à chaque étape.`)), this._step(Q, { ...q, explain: end })];
    return q;
  },
  BALL: [[160, 3, 4, 2], [64, 3, 4, 3], [200, 1, 2, 3], [125, 4, 5, 3], [100, 3, 5, 2], [81, 2, 3, 3], [270, 2, 3, 2], [256, 3, 4, 3], [150, 4, 5, 2], [180, 2, 3, 2], [240, 1, 2, 4], [200, 4, 5, 2], [250, 3, 5, 2]],
  c12() {
    const [h, a, b, n] = this._p(this.BALL), F = `⟦${a}|${b}⟧`, r = h * a ** n / b ** n, one = h * a / b, W = [one, h * a ** (n - 1) / b ** (n - 1), h - n * (h - one), one / n].filter(x => Number.isInteger(x) && x > 0);
    return this._int4(`Une balle tombe de ${h} cm. À chaque rebond, elle remonte aux ${F} de la hauteur précédente. Quelle est la hauteur du ${n}e rebond, en cm ?`.replace('aux ⟦1|2⟧', 'à ⟦1|2⟧'), r, W, `On multiplie ${n} fois par ${F} :<br>(${F})${this.sup(n)} = ⟦${a ** n}|${b ** n}⟧<br>${h} × ⟦${a ** n}|${b ** n}⟧ = ${r}`, 'Ce n’est pas ça : on multiplie par la fraction à chaque rebond.');
  },
  d12() {
    const [t, f, ask] = this._p([['Une bactérie se divise en 2 toutes les heures.', 2, 'd’heures y a-t-il # bactéries ?'], ['Une plante a 1 feuille. Son nombre de feuilles double chaque mois.', 2, 'de mois a-t-elle # feuilles ?'], ['Une rumeur est connue de 1 personne. Le nombre de personnes qui la connaissent triple chaque jour.', 3, 'de jours est-elle connue de # personnes ?']]), n = this._p(f === 2 ? [3, 4, 5, 6, 7] : [2, 3, 4, 5]), v = this._neg(f ** n);
    return this._int4(`${t} Au bout de combien ${ask.replace('#', v)}`, n, [n + 1, n - 1, ...(Number.isInteger(f ** n / f) ? [f ** (n - 1)] : [])], `On écrit ${v} avec une puissance de ${f} :<br>${v} = ${this._fac(f, n)} = ${this._pw(f, n)}`, `Ce n’est pas ça : combien de fois faut-il multiplier par ${f} ?`);
  },

  // ---------- pu13 : type brevet ----------
  // [énoncé, question, préfixes, unité, couples (total, un seul)]
  DNB: [['Un serveur peut stocker # Go. Une photo pèse % ko.', 'Combien de photos ce serveur peut-il contenir ?', 9, 3, 'o', [[64000, 400], [9000, 300], [48000, 800], [6000, 500]]], ['Un parc éolien produit # MWh en un an. Une maison consomme % kWh par an.', 'Combien de maisons ce parc peut-il alimenter pendant un an ?', 6, 3, 'Wh', [[54000, 6000], [48000, 4000], [90000, 5000], [36000, 4500], [75000, 3000]]],
    ['Un centre de données consomme # GWh en un an. Une maison consomme % kWh par an.', 'Combien de maisons consomment autant que ce centre ?', 9, 3, 'Wh', [[600, 5000], [400, 8000], [900, 6000]]], ['Un disque dur peut stocker # Go. Une chanson pèse % Mo.', 'Combien de chansons ce disque peut-il contenir ?', 9, 6, 'o', [[2000, 5], [4000, 8], [500, 4]]]],
  _conv(x, p, U) { const [m, k] = this._strip(x), s = this._pre(p)[1] + U, X = this._neg(x); return { m, k, n: k + p, L: `${X} ${s}`, R: `${this.sci(m, k + p)} ${U}`, why: `Le préfixe ${this._pre(p)[0]} correspond à ${this.p10(p)}.<br>${k ? `${X} = ${this.sci(m, k)}<br>` : ''}${X} ${s} = ${k ? this.sci(m, k) : X} × ${this.p10(p)} ${U}${k ? ` = ${this.sci(m, k + p)} ${U}` : ''}` }; },
  a13() {
    const p = this._p([3, 6, 9]), U = this._p(['o', 'Wh']), x = this._p([12, 25, 36, 48, 7, 9, 15]) * this._p([100, 1000, 10000]), c = this._conv(x, p, U), f = n => `${this.sci(c.m, n)} ${U}`;
    return LitKit._q(`On convertit ${c.L} en ${U}. Quelle est la notation scientifique du résultat ?`, c.R, this._few(c.R, [p, c.n - 1, c.k + (p === 9 ? 6 : p + 3), c.n + 1].map(f)), c.why);
  },
  b13() {
    const [t, ask, pa, pb, U, L] = this._p(this.DNB), [x, y] = this._p(L), A = this._conv(x, pa, U), B = this._conv(y, pb, U), v = x / y * 10 ** (pa - pb), r = Math.round(v), [m, k] = this._strip(r), e = A.n - B.n, f = this.dec(m, k - e - this._d(m)), T = t.replace('#', this._neg(x)).replace('%', this._neg(y)), z = n => this.dec(m, n - this._d(m));
    const end = `${this._a(A.m)} ÷ ${this._a(B.m)} = ${f}<br>⟦${this.p10(A.n)}|${this.p10(B.n)}⟧ = ${this.p10(e)}<br>${f} × ${this.p10(e)} = ${this._neg(r)}`, note = 'Ce n’est pas ça : mets les deux grandeurs dans la même unité, puis divise.';
    const q = this._num(`${T} ${ask}`, this._neg(r), [z(k + 1), z(k - 1), z(k + 3), z(k - 2)], `${A.L} = ${A.R}<br>${B.L} = ${B.R}<br>${end}`, note); q.long = T;
    const st = C => this._step(`Complète cette égalité :<br>${C.L} = ${this._a(C.m)} × 10<sup>…</sup> ${U}<br>Quel est l’exposant ?`, this._exp('', C.n, this._few(C.n, [C.n - C.k, C.n + 1, C.n - 1, C.k]), C.why));
    q.subs = [st(A), st(B), this._step(ask, { ...q, explain: end })];
    return q;
  },
  c13() {
    const light = Math.random() < 0.5, k = this._p(light ? [20, 30, 40, 200, 300, 600, 2000, 4000] : [30, 40, 60, 80, 300, 400, 600, 800]), [b, n] = this._strip(k), [a, m] = light ? [3, 8] : [5, 6], z = this._mul(a, m, b, n), u = light ? ' m' : '', K = this._neg(k);
    const q = this._sci4(light ? `La lumière parcourt environ ${this.sci(a, m)} m en une seconde. Quelle distance parcourt-elle en ${K} secondes ?` : `Dans 1 µL de sang, il y a environ ${this.sci(a, m)} globules rouges. Combien y en a-t-il dans ${K} µL ?`, z, [this.sci(z.m, m * n), this.sci(z.m, m)], `${K} = ${this.sci(b, n)}<br>${z.A} × ${z.B} = ${z.f}<br>${this.p10(m)} × ${this.p10(n)} = ${this.p10(z.x)}${this._why11(z)}`);
    q.choices = q.choices.map(c => c + u); return q;
  }
});
for (const kind of ['a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12', 'd12', 'a13', 'b13', 'c13']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'puissance', make() { return PuisKit.question(kind); } });
