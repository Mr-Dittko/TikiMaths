/* ===== 2 · DATA QUESTIONS « PROBABILITÉS », 4e : pb8 à pb11 (évènement contraire, issues de probabilités différentes, aires, réunion et intersection). Suite de 2-proba5.js. Aucun DOM. Notes : docs/contenu/probabilites_lot3.md =====
   Mêmes lettres que dans 2-proba.js : `a…` question directe, `b…` en étapes, `c…` à `e…` pour les séries et l'évaluation. */
Object.assign(ProbaKit, {
  // ---------- dessins ----------
  // Cible quadrillée : c colonnes, r lignes ; on : rangs des carreaux colorés
  target(c, r, on) { return { m: 'draw', target: { c, r, on } }; },
  // Cible rectangulaire W × H, zone colorée w × h (cm)
  zone(W, H, w, h) { return { m: 'draw', target: { W, H, w, h } }; },
  // Cible ronde : rayon R, disque coloré de rayon r (cm)
  discs(R, r) { return { m: 'draw', target: { R, r } }; },
  // Deux évènements : a = issues de A, b = issues de B, all = toutes les issues
  venn(all, a, b) { return { m: 'draw', venn: { a: a.filter(x => !b.includes(x)), ab: a.filter(x => b.includes(x)), b: b.filter(x => !a.includes(x)), o: all.filter(x => !a.includes(x) && !b.includes(x)) } }; },
  figText4(bar) {
    if (bar.venn) { const v = bar.venn, L = l => (l.length ? l.join(', ') : 'aucune issue'); return `Deux disques A et B qui se coupent. Dans A seulement : ${L(v.a)}. Dans les deux : ${L(v.ab)}. Dans B seulement : ${L(v.b)}. À l’extérieur : ${L(v.o)}.`; }
    const t = bar.target; return t.on ? `Cible de ${t.r} lignes et ${t.c} colonnes de carreaux. ${t.on.length} carreaux sont colorés.` : t.R ? `Cible ronde de rayon ${t.R} cm. Au centre, un disque coloré de rayon ${t.r} cm.` : `Cible de ${t.W} cm sur ${t.H} cm. Zone colorée de ${t.w} cm sur ${t.h} cm.`;
  },
  _r(v) { return Math.round(v * 1e6) / 1e6; },
  _not(v, l) { return l.map(x => this._r(x)).filter(x => x > 0 && Math.abs(x - v) > 1e-9); },

  // ---------- pb8 : évènement contraire ----------
  _forms(p) { return Math.random() < 0.5 ? { t: this._v(p / 100), d: 100, u: '', all: '1' } : { t: `${p} %`, d: 1, u: '%', all: '100' }; },
  a8() {
    const S = this._p([{ t: 'La probabilité de gagner à un jeu est', q: 'de ne pas gagner', r: [4, 45] }, { t: 'La probabilité qu’une graine germe est', q: 'qu’elle ne germe pas', r: [62, 96] }, { t: 'La probabilité qu’il neige demain est', q: 'qu’il ne neige pas demain', r: [3, 70] }, { t: 'La probabilité qu’un bus soit à l’heure est', q: 'qu’il ne soit pas à l’heure', r: [60, 97] }, { t: 'La probabilité qu’une joueuse réussisse son tir est', q: 'qu’elle ne le réussisse pas', r: [22, 88] }]);
    let p; do p = this._int(...S.r); while (p === 50); const v = 100 - p, F = this._forms(p), V = x => this._v(x / F.d);
    return this._num(`${S.t} ${F.t}. Quelle est la probabilité ${S.q} ?`, v / F.d, this._not(v, [p, v < 90 ? v + 10 : v - 10, v + 1, v - 1]).map(x => x / F.d), `Les deux évènements sont contraires : ${F.all} − ${V(p)} = ${V(v)}${F.u ? '. La probabilité est ' + v + ' %' : ''}.`, 'Quelle est la somme des deux probabilités ?', F.u);
  },
  b8() {
    for (;;) {
      const o = this._fav([10, 12, 15, 20, 25], (k, n) => k < n - 2), { k, n } = o, m = n - k; if (/ ou /.test(o.ev)) continue;
      const q = `Quelle est la probabilité de ne pas obtenir ${o.ev} ?`, W = [[k, n], [m, k], [m - 1, n], [m + 1, n], [1, m]].filter(([a, b]) => a <= b), e = `1 − ${this._fr(k, n)} = ${this._fr(m, n)}`;
      return { ...this._frac(`${o.t} ${q}`, [m, n], W, e), long: o.t, subs: [
        this._stepNum(`Combien d’issues réalisent l’évènement « obtenir ${o.ev} » ?`, k, [k - 1, k + 1, m, n].filter(w => w !== k), `Ce sont ${this._list(o.ok)} : il y en a ${k}.`, 'Écris-les toutes, sans en oublier.'),
        this._stepFrac(`Quelle est la probabilité d’obtenir ${o.ev} ?`, [k, n], [[k, m], [m, n], [1, k], [k + 1, n], [k - 1, n], [k + 2, n]], `${k} issues favorables sur ${n} issues possibles.`),
        this._stepFrac(q, [m, n], W, e)] };
    }
  },
  // Quel est l'évènement contraire ? Le piège : oublier le nombre limite
  c8() {
    const goal = Math.random() < 0.5, n = this._p([6, 8, 10, 12]), g = goal ? this._int(2, 6) : this._int(3, n - 2), k = this._int(0, 3);
    const N = goal ? [`plus de ${g} buts`, `moins de ${g} buts`, `${g} buts ou plus`, `${g} buts ou moins`, `exactement ${g} buts`] : [`un nombre plus grand que ${g}`, `un nombre plus petit que ${g}`, `${g} ou plus`, `${g} ou moins`, `le nombre ${g}`], r = [3, 2, 1, 0][k], v = goal ? 'marquer' : 'obtenir', S = x => this._S(`${v} ${x}`);
    return LitKit._q(`${goal ? 'On compte les buts d’une équipe pendant un match.' : this._dice(n)} Quel est l’évènement contraire de « ${v} ${N[k]} » ?`, S(N[r]), N.filter((_, i) => i !== k && i !== r).map(S), k < 2 ? `Le nombre ${g} ne réalise pas le premier évènement : il réalise donc son contraire.` : `Le nombre ${g} réalise le premier évènement : il ne réalise donc pas son contraire.`);
  },
  // De la probabilité au nombre d'objets qui ne conviennent pas
  d8() {
    for (;;) {
      const N = this._p([20, 25, 40, 50, 60, 80]), p = this._p([5, 10, 15, 20, 24, 30, 35, 36, 40, 45, 55, 60, 65, 70, 80, 85]), k = N * p / 100, v = N - k; if (k % 1 || k < 2 || v < 2) continue;
      const B = this._p(this.BAGS), c = this._p(this.COLORS)[B.f], un = B.f ? 'un' : 'une', F = Math.random() < 0.5 ? this._v(p / 100) : `${p} %`;
      return this._num(`${B.in} ${N} ${B.w}s. On en tire ${un} au hasard. La probabilité de tirer ${un} ${B.w} ${c} est ${F}. Combien de ${B.w}s ne sont pas ${c}s ?`, v, this._not(v, [k, 100 - p, p, v + 2, v + 5]), `1 − ${this._v(p / 100)} = ${this._v(1 - p / 100)}. Puis ${this._v(1 - p / 100)} × ${N} = ${v}.`, 'Calcule d’abord la probabilité de l’évènement contraire.');
    }
  },
  e8() {
    const d = this._p([5, 7, 8, 9, 10, 11, 12, 15, 20]); let k; do k = this._int(1, d - 1); while (k * 2 === d);
    const m = d - k, S = this._p([['La probabilité de tirer une bille verte est', 'de tirer une bille qui n’est pas verte'], ['À un jeu, la probabilité de gagner est', 'de perdre'], ['On choisit un livre au hasard. La probabilité de choisir une BD est', 'de choisir un livre qui n’est pas une BD'], ['On tire une carte au hasard. La probabilité d’obtenir une figure est', 'de ne pas obtenir de figure']]);
    return this._frac(`${S[0]} ${this._fr(k, d)}. Quelle est la probabilité ${S[1]} ?`, [m, d], [[k, d], [1, m], [Math.min(k, m), Math.max(k, m)], [m + 1, d], [m - 1, d], [1, d], [1, d + 1], [1, k + 1]].filter(([a, b]) => a < b), `Les deux évènements sont contraires : 1 − ${this._fr(k, d)} = ${this._fr(m, d)}.`);
  },

  // ---------- pb9 : issues de probabilités différentes ----------
  LAWS: [{ h: 'Face', n: [1, 2, 3, 4], t: 'Un dé truqué a 4 faces, numérotées de 1 à 4.', o: ['obtenir ', x => String(x)] }, { h: 'Secteur', n: ['A', 'B', 'C', 'D'], t: 'Une roue a quatre secteurs : A, B, C et D. Ils n’ont pas tous la même taille.', o: ['obtenir ', x => x] }, { h: 'Couleur', n: ['Rouge', 'Vert', 'Bleu'], t: 'On tire une bille au hasard dans un sac. Il y a trois couleurs.', o: ['obtenir ', x => 'une bille ' + { Rouge: 'rouge', Vert: 'verte', Bleu: 'bleue' }[x]] }, { h: 'Lot', n: ['Livre', 'Jeu', 'Stylo'], t: 'À une tombola, chaque billet donne un livre, un jeu ou un stylo.', o: ['obtenir ', x => ({ Livre: 'un livre', Jeu: 'un jeu', Stylo: 'un stylo' }[x])] }],
  // Probabilités en centièmes, multiples de 5, de somme 100, pas toutes égales
  _law() {
    const R = this._p(this.LAWS), m = R.n.length;
    for (;;) { const a = R.n.map(() => 5 * this._int(1, 12)); a[m - 1] = 100 - StatKit._sum(a.slice(0, -1)); if (a[m - 1] >= 5 && a[m - 1] <= 65 && new Set(a).size > 2) return { R, m, a, D: x => this._v(x / 100), tab: hide => StatKit.grid([R.h, ...R.n], [['Probabilité', ...a.map((x, i) => (i === hide ? '?' : this._v(x / 100)))]]) }; }
  },
  a9() {
    const { R, m, a, D, tab } = this._law(), i = this._int(0, m - 1), v = a[i], rest = a.filter((_, j) => j !== i);
    return this._num(`${R.t}${tab(i)}Quelle probabilité remplace le point d’interrogation ?`, v / 100, this._not(v, [100 - v, v + 10, v + 5, v - 5]).map(x => x / 100), `La somme des probabilités est 1 : 1 − ${rest.map(D).join(' − ')} = ${D(v)}.`, 'La somme des probabilités de toutes les issues est égale à 1.');
  },
  // Deux ou trois issues qui réalisent l'évènement ; jamais la réponse du calcul « comme un dé équilibré »
  _some(L) {
    const { R, m, a } = L, die = R.n[0] === 1, sets = die ? [[[0, 2], 'un nombre impair'], [[1, 3], 'un nombre pair'], [[1, 2, 3], 'un nombre plus grand que 1'], [[0, 1, 2], 'un nombre plus petit que 4'], [[2, 3], 'un nombre plus grand que 2']] : [[0, 1], [0, 2], [1, 2], ...(m === 4 ? [[0, 3], [1, 3], [2, 3]] : [])].map(s => [s, s.map(i => R.o[1](R.n[i])).join(' ou ')]);
    const [on, t] = this._p(sets), v = StatKit._sum(on.map(i => a[i])); return { on, t: R.o[0] + t, v, naive: m === 4 ? 25 * on.length : 0 };
  },
  b9() {
    for (;;) {
      const L = this._law(), { R, m, a, D, tab } = L, E = this._some(L), i = E.on[this._int(0, E.on.length - 1)], v = a[i], s = 100 - v, rest = a.filter((_, j) => j !== i); if (E.v === E.naive || E.v > 95) continue;
      const on = E.on.map(j => a[j]), sum = `${on.map(D).join(' + ')} = ${D(E.v)}`, q = `Quelle est la probabilité de l’évènement « ${E.t} » ?`, W = this._not(E.v, [E.naive, 100 - E.v, E.v - v, E.v + 10, E.v - 5, E.v + 5, E.v - 10]).filter(x => x < 100).map(x => x / 100), x = R.o[0] + R.o[1](R.n[i]), long = `${R.t}${tab(i)}`;
      return { ...this._num(`${long}${q}`, E.v / 100, W, `Probabilité manquante : 1 − ${rest.map(D).join(' − ')} = ${D(v)}. Puis ${sum}.`, ''), write: undefined, long, subs: [
        this._stepNum(`Quelle est la somme des ${m - 1} probabilités connues ?`, s / 100, this._not(s, [100, v, s + 10, s - 10, s - 5]).map(x => x / 100), `${rest.map(D).join(' + ')} = ${D(s)}`, 'Additionne les nombres du tableau.'),
        this._stepNum(`Quelle est la probabilité d’${x} ?`, v / 100, this._not(v, [s, v + 10, v + 5, v - 5]).map(x => x / 100), `La somme des probabilités est 1 : 1 − ${D(s)} = ${D(v)}`, 'La somme de toutes les probabilités est égale à 1.'),
        this._stepNum(`La probabilité d’${x} est ${D(v)}. ${q}`, E.v / 100, W, sum, 'Additionne les probabilités des issues qui conviennent.')] };
    }
  },
  c9() {
    for (;;) {
      const L = this._law(), { R, a, D, tab } = L, E = this._some(L); if (E.v === E.naive || E.v > 95) continue; const on = E.on.map(i => a[i]);
      return this._num(`${R.t}${tab()}Quelle est la probabilité de l’évènement « ${E.t} » ?`, E.v / 100, this._not(E.v, [E.naive, 100 - E.v, Math.max(...on), E.v + 10, E.v - 5, E.v + 5, E.v - 10]).filter(x => x < 100).map(x => x / 100), `On additionne les probabilités des issues qui conviennent : ${on.map(D).join(' + ')} = ${D(E.v)}.`, 'Additionne les probabilités des issues qui conviennent.');
    }
  },
  // Quelle liste a pour somme 1 ?
  d9() {
    const m = this._p([3, 4]), one = s => { for (;;) { const a = Array.from({ length: m - 1 }, () => 5 * this._int(1, 11)), z = s - StatKit._sum(a); if (z >= 5 && z <= 60 && new Set([...a, z]).size > 1) return [...a, z]; } }, V = l => l.map(x => this._v(x / 100)).join(' ; '), W = LitKit._mix([75, 80, 90, 95, 105, 110, 120, 125]).slice(0, 3), r = one(100);
    return LitKit._q(`Une roue a ${m} secteurs : ${['A', 'B', 'C', 'D'].slice(0, m - 1).join(', ')} et ${['A', 'B', 'C', 'D'][m - 1]}. Ils n’ont pas tous la même taille. Quelle liste peut donner leurs probabilités ?`, V(r), W.map(s => V(one(s))), `La somme doit être égale à 1 : ${r.map(x => this._v(x / 100)).join(' + ')} = 1.`);
  },
  // Dé à 6 faces truqué : une face a la probabilité p, les cinq autres q
  e9() {
    for (;;) {
      const [p, q] = this._p([[50, 10], [25, 15], [40, 12], [30, 14], [35, 13], [60, 8], [75, 5], [45, 11], [10, 18], [5, 19]]), f = this._int(1, 6), e = this._event(6, k => k >= 2 && k <= 4), k = e[1].length, inn = e[1].includes(f), v = inn ? p + (k - 1) * q : k * q, nv = this._r(100 * k / 6); if (/ ou /.test(e[0]) || v === nv || (!inn && Math.random() < 0.6)) continue;
      return this._num(`Un dé à 6 faces est truqué. La probabilité d’obtenir ${f} est ${this._v(p / 100)}. Chacune des autres faces a pour probabilité ${this._v(q / 100)}. Quelle est la probabilité d’obtenir ${e[0]} ?`, v / 100, this._not(v, [...(k === 3 ? [50] : []), k * q, inn ? p : p + (k - 1) * q, 100 - v, v + q, v - q]).filter(x => x < 100).map(x => x / 100), `Issues favorables : ${this._list(e[1])}. On additionne : ${e[1].map(x => this._v((x === f ? p : q) / 100)).join(' + ')} = ${this._v(v / 100)}.`, 'Additionne les probabilités des issues favorables.');
    }
  },

  // ---------- pb10 : probabilité et aires ----------
  a10() {
    const [c, r] = this._p([[5, 4], [5, 2], [4, 3], [6, 3], [4, 4], [5, 3], [5, 5], [6, 4]]), N = c * r; let k; do k = this._int(3, Math.floor(N * 0.65)); while (k * 2 === N);
    // zone d'un seul tenant : on ajoute à chaque fois un carreau voisin
    const on = [this._int(0, N - 1)]; while (on.length < k) { const x = this._p(on), n = [x % c ? x - 1 : -1, x % c < c - 1 ? x + 1 : -1, x - c, x + c].filter(y => y >= 0 && y < N && !on.includes(y)); if (n.length) on.push(this._p(n)); }
    return { ...this._frac('Une fléchette arrive au hasard sur cette cible. Quelle est la probabilité qu’elle touche la zone colorée ?', [k, N], [[k, N - k], [N - k, N], [1, k], [k + 1, N], [k - 1, N], [1, N]].filter(([a, b]) => a <= b), `Les carreaux ont la même aire : ${k} sont colorés, sur ${N}. La probabilité est ${this._fr(k, N)}.`), figure: this.target(c, r, on.sort((x, y) => x - y)) };
  },
  b10() {
    for (;;) {
      const [W, H] = this._p([[50, 40], [40, 25], [60, 50], [80, 50], [100, 50], [50, 20], [100, 60], [80, 25]]), w = 5 * this._int(2, W / 5 - 1), h = 5 * this._int(1, H / 5 - 1), A = W * H, a = w * h, f = 100 * a / A; if (f % 1 || f < 3 || f > 60 || f === 50 || w * 10 < W * 2 || h * 10 < H * 2) continue;
      const long = `Une fléchette arrive au hasard sur une cible rectangulaire de ${W} cm sur ${H} cm. La zone gagnante est un rectangle de ${w} cm sur ${h} cm.`, q = 'Quelle est la probabilité de gagner, en écriture décimale ?', e = `${a} ÷ ${A} = ${this._v(f / 100)}`, X = this._not(f, [100 - f, this._r(100 * w / W), f / 10, f + 10, f + 5]).filter(x => x < 100).map(x => x / 100);
      return { ...this._num(`${long} ${q}`, f / 100, X, `Aires : ${W} × ${H} = ${A} et ${w} × ${h} = ${a}. Puis ${e}.`, ''), write: undefined, long, figure: this.zone(W, H, w, h), subs: [
        this._stepNum('Quelle est l’aire de la cible, en cm² ?', A, [2 * (W + H), W + H, A - a, A / 10], `${W} × ${H} = ${A}`, 'Multiplie la longueur par la largeur.', 'cm²'),
        this._stepNum('Quelle est l’aire de la zone gagnante, en cm² ?', a, this._not(a, [2 * (w + h), w + h, A - a, a / 10, a + 10]), `${w} × ${h} = ${a}`, 'Multiplie les deux dimensions de la zone.', 'cm²'),
        this._stepNum(`L’aire de la zone est ${a} cm², celle de la cible est ${A} cm². ${q}`, f / 100, X, e, 'Divise l’aire de la zone par l’aire totale.')] };
    }
  },
  _ratio() { const [a, b] = this._p([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5]]), m = this._p(b < 4 ? [5, 10, 15, 20] : [5, 10, 20]); return { a, b, l: a * m, L: b * m, W: [[a, b], [a * a, b * b - a * a], [b * b - a * a, b * b], [a, 2 * b], [1, b * b + 1]].filter(([x, y]) => x <= y) }; },
  c10() {
    const { a, b, l, L, W } = this._ratio();
    return { ...this._frac(`Une cible est un carré de ${L} cm de côté. La zone gagnante est un carré de ${l} cm de côté. Une fléchette arrive au hasard sur la cible. Quelle est la probabilité de gagner ?`, [a * a, b * b], W, `Aires : ${l} × ${l} = ${l * l} et ${L} × ${L} = ${L * L}. La probabilité est ${this._fr(l * l, L * L)} = ${this._fr(a * a, b * b)}.`), figure: this.zone(L, L, l, l) };
  },
  d10() {
    const { a, b, l, L, W } = this._ratio();
    return { ...this._frac(`Une cible ronde a un rayon de ${L} cm. La zone gagnante est un disque de ${l} cm de rayon. Une fléchette arrive au hasard sur la cible. Quelle est la probabilité de gagner ?`, [a * a, b * b], W, `Les aires sont ${l * l}π et ${L * L}π, en cm². On simplifie par π : ${this._fr(l * l, L * L)} = ${this._fr(a * a, b * b)}.`), figure: this.discs(L, l) };
  },
  // Des aires données : calculer la probabilité, ou retrouver l'aire
  e10() {
    for (;;) {
      const p = this._p([4, 5, 12, 15, 20, 24, 25, 30, 35, 40, 45, 60]), S = this._p([{ t: 'Une goutte de pluie tombe au hasard sur une terrasse de', q: 'sur le tapis', o: 'Un tapis', w: 'du tapis', A: [20, 40, 50, 60], u: 'm²' }, { t: 'Une fléchette arrive au hasard sur une cible de', q: 'dans la zone rouge', o: 'Une zone rouge', w: 'de la zone rouge', A: [400, 500, 800, 900], u: 'cm²' }, { t: 'Une graine tombe au hasard dans un jardin de', q: 'dans le potager', o: 'Un potager', w: 'du potager', A: [80, 120, 200, 300], u: 'm²' }]), A = this._p(S.A), a = A * p / 100; if (a % 1 || a < 2) continue;
      if (Math.random() < 0.5) return this._num(`${S.t} ${A} ${S.u}. ${S.o} y occupe ${a} ${S.u}. Quelle est la probabilité qu’elle arrive ${S.q}, en écriture décimale ?`, p / 100, this._not(p, [100 - p, a / 10 < 100 && a / 10 !== p ? a / 10 : p + 3, p / 10, p + 10]).map(x => x / 100), `On divise les aires : ${a} ÷ ${A} = ${this._v(p / 100)}.`, 'Divise l’aire de la zone par l’aire totale.');
      return this._num(`${S.t} ${A} ${S.u}. La probabilité qu’elle arrive ${S.q} est ${this._v(p / 100)}. Quelle est l’aire ${S.w} ?`, a, this._not(a, [A - a, A - p, p, a + 10, a / 10]), `On cherche une part de l’aire totale : ${this._v(p / 100)} × ${A} = ${a}.`, `Calcule cette part de ${A}.`, S.u);
    }
  },

  // ---------- pb11 (facultative) : intersection et réunion ----------
  _set(l) { return `{${l.join(' ; ')}}`; },
  _two(ns) {
    for (;;) {
      const E = this._exp(ns), n = E.n, all = Array.from({ length: n }, (_, i) => i + 1), [x, y] = LitKit._mix(this._events(n).filter(e => !/ ou /.test(e[0]) && e[1].length > 1 && e[1].length < 6)); if (!y) continue;
      const a = x[1], b = y[1], i = a.filter(v => b.includes(v)), u = all.filter(v => a.includes(v) || b.includes(v)), s = u.filter(v => !i.includes(v)); if (!i.length || i.length === a.length || i.length === b.length || u.length === n) continue;
      return { n, all, a, b, i, u, s, t: `${E.t}<br>A : « obtenir ${x[0]} ».<br>B : « obtenir ${y[0]} ».` };
    }
  },
  a11() {
    const o = this._two([6, 8, 10, 12]), cup = Math.random() < 0.5, r = cup ? o.u : o.i, w = cup ? [o.i, o.a, o.b] : [o.u, o.a, o.b];
    return LitKit._q(`${o.t}<br>Quel est l’ensemble A ${cup ? '∪' : '∩'} B ?`, this._set(r), w.map(x => this._set(x)), cup ? `On réunit les issues de A et celles de B. A = ${this._set(o.a)} et B = ${this._set(o.b)}.` : `On garde les issues communes. A = ${this._set(o.a)} et B = ${this._set(o.b)}.`);
  },
  b11() {
    const o = this._two([8, 10, 12]), u = o.u.length, S = x => this._set(x), q = 'Quelle est la probabilité de l’évènement A ∪ B ?', W = [[o.i.length, o.n], [o.a.length + o.b.length, o.n], [o.s.length, o.n], [1, u], [u - 1, o.n]].filter(([x, y]) => x < y), e = `A ∪ B contient ${u} issues sur ${o.n}.`;
    return { ...this._frac(`${o.t}<br>${q}`, [u, o.n], W, e), long: o.t, subs: [
      this._step('Quel est l’ensemble A ∩ B ?', S(o.i), [o.u, o.a, o.b].map(S), 'On garde les issues qui réalisent A et B.'),
      this._step('Quel est l’ensemble A ∪ B ?', S(o.u), [o.i, o.a, o.b].map(S), 'On réunit les issues de A et celles de B, sans répétition.'),
      this._stepFrac(q, [u, o.n], W, e)] };
  },
  c11() {
    const o = this._two([10, 12, 15]), cup = Math.random() < 0.7, v = cup ? o.u.length : o.i.length;
    return this._num(`Voici deux évènements :<br>A = ${this._set(o.a)}<br>B = ${this._set(o.b)}<br>Combien d’issues contient A ${cup ? '∪' : '∩'} B ?`, v, this._not(v, [o.a.length + o.b.length, cup ? o.i.length : o.u.length, o.s.length, v + 1, v + 2, v + 3]), cup ? `A ∪ B = ${this._set(o.u)} : une issue commune se compte une seule fois.` : `A ∩ B = ${this._set(o.i)} : ce sont les issues communes.`, 'Écris l’ensemble, puis compte ses issues.');
  },
  d11() {
    const o = this._two([8, 10, 12]), cup = Math.random() < 0.6, k = cup ? o.u.length : o.i.length, n = o.n;
    return { ...this._frac(`On tire au hasard un jeton numéroté de 1 à ${n}. Quelle est la probabilité de l’évènement A ${cup ? '∪' : '∩'} B ?`, [k, n], [[cup ? o.i.length : o.u.length, n], [o.a.length + o.b.length, n], [o.a.length, n], [o.s.length, n], [k + 1, n], [1, n], [k + 2, n]].filter(([x, y]) => x < y), `A ${cup ? '∪' : '∩'} B contient ${k} issue${k > 1 ? 's' : ''} sur ${n}.`), figure: this.venn(o.all, o.a, o.b) };
  },
  e11() {
    const o = this._two([8, 10, 12, 15]), x = this._p(this._p([o.i, o.a.filter(v => !o.i.includes(v)), o.b.filter(v => !o.i.includes(v)), o.all.filter(v => !o.u.includes(v))])), A = o.a.includes(x), B = o.b.includes(x), C = ['A et B', 'A, mais pas B', 'B, mais pas A', 'Ni A, ni B'], r = C[A ? (B ? 0 : 1) : B ? 2 : 3];
    return LitKit._q(`${o.t}<br>Quels évènements l’issue ${x} réalise-t-elle ?`, r, C.filter(c => c !== r), A && B ? `${x} réalise les deux : cette issue est dans A ∩ B.` : A || B ? `${x} en réalise un seul : cette issue est dans A ∪ B, mais pas dans A ∩ B.` : `${x} n’en réalise aucun : cette issue n’est pas dans A ∪ B.`);
  }
});
// pb11, facultative : ses questions restent dans sa leçon
for (const kind of [8, 9, 10].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'proba', make() { return ProbaKit.question(kind); } });
