/* ===== 2 · DATA QUESTIONS « PROBABILITÉS » : pb1 à pb3 (échelle de 0 à 1, calcul simple, expérience répétée). Aucun DOM. Notes : docs/contenu/probabilites_lot1.md =====
   Modèles : `a…` question directe, `b…` en étapes (`subs`), `c…`, `d…`, `e…` pour les séries. Le chiffre est le numéro de la leçon.
   En 6e, l'élève n'a pas à employer « issue » ni « univers » ; on dit « proportion » (le mot « fréquence » arrive en 5e). */
const ProbaKit = {
  _p(a) { return LitKit._p(a); },
  _int(a, b) { return LitKit._int(a, b); },
  _v(v) { return FoncKit._v(v); },
  _S(s) { return FoncKit._S(s); },
  _num(...a) { return FoncKit._num(...a); },
  _step(...a) { return FoncKit._step(...a); },
  _stepNum(...a) { return FoncKit._stepNum(...a); },
  _fr(a, b) { return `⟦${a}|${b}⟧`; },
  // Question dont les réponses sont des fractions [num, den] : quatre valeurs différentes
  _frac(prompt, right, wrongs, explain) {
    const seen = [right[0] / right[1]], w = [];
    for (const [a, b] of wrongs) { const v = a / b; if (a > 0 && b > 0 && w.length < 3 && !seen.some(x => Math.abs(x - v) < 1e-9)) { seen.push(v); w.push([a, b]); } }
    const t = ([a, b]) => (b === 1 ? String(a) : this._fr(a, b)); return LitKit._q(prompt, t(right), w.map(t), explain);
  },
  _stepFrac(t, right, wrongs, e) { const q = this._frac('', right, wrongs, e); return { t, choices: q.choices, right: q.answerIndex, e }; },

  // ---------- dessins ----------
  // Échelle de 0 à 1 : div intervalles égaux ; pts [[valeur, lettre]] ; words : « impossible » et « certain » écrits sous 0 et 1
  scale(o) { return { m: 'draw', pscale: { div: 10, pts: [], ...o } }; },
  // Sac : items [[couleur au pluriel, nombre, lettre, classe]] ; les boules sont mélangées dans un ordre fixe, une lettre rappelle la couleur
  bag(items, w = 'boules') {
    const l = items.flatMap(([, n, a, c]) => Array(n).fill([a, c])), n = l.length, g = (a, b) => (b ? g(b, a % b) : a), s = [7, 5, 3, 1].find(x => g(x, n) === 1);
    return { m: 'draw', bag: { w, items: items.map(x => [x[0], x[1]]), balls: l.map((_, i) => l[i * s % n]) } };
  },
  // Roue : une lettre par secteur ; win : lettre des secteurs colorés
  wheel(letters, win, key) { return { m: 'draw', wheel: { l: [...letters], win, key } }; },
  figText(bar) {
    if (bar.pfreq) return this.figText3(bar);
    if (bar.target || bar.venn) return this.figText4(bar);
    if (bar.pcards || (bar.wheel && bar.wheel.p)) return this.figText5(bar);
    if (bar.pscale) { const s = bar.pscale; return `Segment gradué de 0 à 1, partagé en ${s.div} intervalles égaux.${s.pts.map(([v, l]) => ` Point ${l} : ${v === 0 ? 'sur 0' : v === 1 ? 'sur 1' : v === 0.5 ? 'au milieu' : `à ${Math.round(v * 100) / 100}`.replace('.', ',')}.`).join('')}`; }
    if (bar.bag) return `Dessin du contenu : ${bar.bag.items.map(([c, n]) => `${n} ${bar.bag.w} ${c}`).join(', ')}.`;
    const w = bar.wheel; return `Roue partagée en ${w.l.length} secteurs égaux. Lettres : ${w.l.join(', ')}. ${w.key || ''}`;
  },

  // ---------- situations communes ----------
  // Couleurs : [féminin, masculin, lettre, classe]
  COLORS: [['rouge', 'rouge', 'R', 'r'], ['bleue', 'bleu', 'B', 'b'], ['verte', 'vert', 'V', 'v'], ['jaune', 'jaune', 'J', 'j'], ['noire', 'noir', 'N', 'n']],
  BAGS: [{ in: 'Un sac contient', w: 'boule', f: 0 }, { in: 'Une boîte contient', w: 'jeton', f: 1 }, { in: 'Un bocal contient', w: 'bille', f: 0 }, { in: 'Un panier contient', w: 'cube', f: 1 }, { in: 'Une trousse contient', w: 'gomme', f: 0 }, { in: 'Un tiroir contient', w: 'stylo', f: 1 }],
  // counts : nombre d'objets de chaque couleur ; la première couleur est celle que l'on cherche
  _bag(counts) {
    const B = this._p(this.BAGS), C = LitKit._mix(this.COLORS), un = B.f ? 'un' : 'une', N = counts.reduce((a, b) => a + b, 0), order = LitKit._mix(counts.map((_, i) => i));
    const nb = i => `${counts[i]} ${B.w}${counts[i] > 1 ? 's' : ''} ${C[i][B.f]}${counts[i] > 1 ? 's' : ''}`, l = order.map(nb), t = `${B.in} ${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}.`;
    return { B, C, un, N, counts, W: B.w + 's', col: i => C[i][B.f], t: `${t} On en tire ${un} au hasard.`, one: i => `${un} ${B.w} ${C[i][B.f]}`, ask: `Quelle est la probabilité de tirer ${un} ${B.w} ${C[0][B.f]} ?`, fig: () => this.bag(order.map(i => [C[i][B.f] + 's', counts[i], C[i][2], C[i][3]]), B.w + 's') };
  },
  _dice(n) { return `On lance un dé équilibré à ${n} faces, numérotées de 1 à ${n}.`; },

  // ---------- pb1 : placer une probabilité entre 0 et 1 ----------
  a1() {
    const s = this._int(0, 3), Q = (t, v, e) => this._num(`${t} Quelle est la probabilité de cet évènement ?`, v, [0, 1, 0.5, 10, 2].filter(x => x !== v), e, 'Est-ce impossible ? certain ? une chance sur deux ?');
    if (s === 0) {
      const n = this._p([6, 8, 10, 12, 20]), k = this._int(1, 5), [ev, v, e] = this._p([[`le nombre ${n + k}`, 0, `Le plus grand nombre est ${n} : c’est impossible, la probabilité est 0.`], [`un nombre plus petit que ${n + k}`, 1, `Les ${n} nombres conviennent tous : c’est certain, la probabilité est 1.`], ['un nombre pair', 0.5, `${n / 2} nombres sur ${n} sont pairs : c’est la moitié, la probabilité est 0,5.`]]);
      return Q(`${this._dice(n)} On obtient ${ev}.`, v, e);
    }
    if (s === 1) { const n = this._int(4, 15), b = this._bag([n, n]), k = this._int(0, 2); if (k === 0) return Q(`${b.t} On obtient ${b.one(2)}.`, 0, `Il n’y en a pas : c’est impossible, la probabilité est 0.`); return Q(`${b.t} On obtient ${b.one(0)}.`, 0.5, `Il y a autant de chaque couleur : c’est une chance sur deux, la probabilité est 0,5.`); }
    if (s === 2) {
      const n = this._int(5, 30), [w, a, b] = this._p([['tickets', 'gagnants', 'perdant'], ['tickets', 'perdants', 'gagnant'], ['billets', 'gagnants', 'perdant'], ['billets', 'perdants', 'gagnant']]), no = this._int(0, 1);
      return Q(`Dans une boîte, il y a ${n} ${w}, tous ${a}. On en tire un au hasard. On obtient un ${w.slice(0, -1)} ${no ? b : a.slice(0, -1)}.`, no ? 0 : 1, no ? 'Il n’y en a pas : c’est impossible, la probabilité est 0.' : 'Ils le sont tous : c’est certain, la probabilité est 1.');
    }
    const [t, v, e] = this._p([['On lance une pièce équilibrée. On obtient « face ».', 0.5, 'Les deux côtés ont autant de chances : la probabilité est 0,5.'], ['On choisit au hasard un jour de la semaine. Son nom contient la lettre I.', 1, 'Les sept noms contiennent la lettre I : c’est certain, la probabilité est 1.'], ['On choisit au hasard un mois de l’année. Ce mois a 32 jours.', 0, 'Un mois a 31 jours au plus : c’est impossible, la probabilité est 0.'], ['On choisit au hasard un mois de l’année. Ce mois a plus de 27 jours.', 1, 'Tous les mois ont au moins 28 jours : c’est certain, la probabilité est 1.']]);
    return Q(t, v, e);
  },
  b1() {
    let r, v; do { r = this._int(1, 9); v = this._int(1, 9); } while (r + v < 6 || r + v > 14);
    const b = this._bag([r, v]), P = ['Égale à 0', 'Entre 0 et 0,5', 'Égale à 0,5', 'Entre 0,5 et 1'], at = r === v ? 2 : r < v ? 1 : 3, last = `Où se place la probabilité de tirer ${b.one(0)} ?`;
    const e = r === v ? 'Il y a autant de chaque couleur : la probabilité est au milieu.' : r < v ? `Moins de la moitié des ${b.W} conviennent, mais ce n’est pas impossible.` : `Plus de la moitié des ${b.W} conviennent, mais ce n’est pas certain.`, q = LitKit._q(`${b.t} ${last}`, P[at], P.filter((_, i) => i !== at), e);
    return { ...q, long: b.t, figure: b.fig(), subs: [
      this._stepNum(`Quelle est la probabilité de tirer ${b.one(2)} ?`, 0, [1, 0.5, 10], 'Il n’y en a pas : c’est impossible.', 'Y en a-t-il ?'),
      this._stepNum(`Quelle est la probabilité de tirer ${b.un} ${b.B.w} ${b.col(0)} ou ${b.col(1)} ?`, 1, [0, 0.5, 2], 'Il n’y a que ces deux couleurs : c’est certain.', 'Regarde toutes les couleurs présentes.'),
      { t: last, choices: q.choices, right: q.answerIndex, e }] };
  },
  // Quel point du segment convient ? Le symétrique de la bonne réponse est toujours proposé
  c1() {
    const N = this._p([10, 20]), k = this._p([1, 2, 3]) * N / 10, big = Math.random() < 0.5, half = Math.random() < 0.25, r = half ? N / 2 : big ? N - k : k, b = this._bag([r, N - r]), lo = k / N, v = r / N;
    const l = LitKit._mix(['A', 'B', 'C', 'D']), pos = half ? [0.5, lo, 1 - lo, this._p([0, 1])] : [v, 1 - v, 0.5, this._p([0, 1])], pts = pos.map((p, i) => [p, l[i]]).sort((x, y) => x[0] - y[0]);
    const e = half ? `La moitié des ${b.W} conviennent : le point ${l[0]} est au milieu.` : `${r} ${b.W} sur ${N} conviennent : ${big ? 'c’est très probable, sans être certain' : 'c’est peu probable, sans être impossible'}.`;
    return { ...LitKit._q(`${b.t} Quel point représente la probabilité de tirer ${b.one(0)} ?`, `Point ${l[0]}`, l.slice(1).map(x => `Point ${x}`), e), figure: this.scale({ pts }) };
  },
  d1() {
    const inn = () => this._p([['0,07', 0.07], ['0,35', 0.35], ['0,8', 0.8], ['0,99', 0.99], ['0,125', 0.125], [this._fr(3, 8), 3 / 8], [this._fr(2, 3), 2 / 3], [this._fr(5, 6), 5 / 6], [this._fr(1, 20), 0.05], [this._fr(4, 9), 4 / 9], ['0', 0], ['1', 1]]);
    const out = () => this._p([['1,2', 1.2], ['1,05', 1.05], ['2', 2], ['3,5', 3.5], ['10', 10], [this._fr(5, 4), 5 / 4], [this._fr(7, 3), 7 / 3], [this._fr(9, 8), 9 / 8], [this._fr(11, 10), 1.1]]);
    const many = (f, n) => { const r = []; while (r.length < n) { const x = f(); if (!r.some(y => y[1] === x[1])) r.push(x); } return r; }, no = Math.random() < 0.5, [R] = many(no ? out : inn, 1), W = many(no ? inn : out, 3);
    return LitKit._q(no ? 'Lequel de ces nombres ne peut pas être une probabilité ?' : 'Lequel de ces nombres peut être une probabilité ?', R[0], W.map(x => x[0]), no ? `${R[0]} est plus grand que 1 : ce n’est pas une probabilité.` : `Une probabilité est comprise entre 0 et 1. Les trois autres nombres sont plus grands que 1.`);
  },
  // Comparer des évènements : lequel a le plus, ou le moins, de chances ?
  e1() {
    for (;;) {
      const n = this._p([6, 8, 10, 12]), g = this._int(2, n - 1), s = this._int(3, n), most = Math.random() < 0.5;
      const E = [[`Le nombre ${this._int(1, n)}`, 1], ['Un nombre pair', n / 2], [`Un nombre plus grand que ${g}`, n - g], [`Un nombre plus petit que ${s}`, s - 1], [`Le nombre ${n + this._int(1, 4)}`, 0], [`Un nombre plus petit que ${n + 1}`, n]], L = LitKit._mix(E).slice(0, 4), f = L.map(x => x[1]), t = most ? Math.max(...f) : Math.min(...f);
      if (new Set(f).size < 4 || (t % n === 0 && Math.random() < 0.8)) continue;   // réponse certaine ou impossible : rarement, sinon elle se devine
      const i = f.indexOf(t), e = t === 0 ? 'Aucune face ne convient : c’est impossible.' : t === n ? 'Toutes les faces conviennent : c’est certain.' : `${t} face${t > 1 ? 's' : ''} sur ${n} convien${t > 1 ? 'nent' : 't'}. C’est le ${most ? 'plus grand' : 'plus petit'} nombre de faces.`;
      return LitKit._q(`${this._dice(n)} Quel résultat a le ${most ? 'plus' : 'moins'} de chances d’arriver ?`, L[i][0], L.filter((_, j) => j !== i).map(x => x[0]), e);
    }
  },

  // ---------- pb2 : calculer une probabilité simple ----------
  a2() {
    for (;;) {
      const c = Array.from({ length: this._p([2, 2, 3]) }, () => this._int(1, 9)), b = this._bag(c), k = c[0], N = b.N; if (N < 7 || N > 18 || k * 2 === N) continue;
      return { ...this._frac(`${b.t} ${b.ask}`, [k, N], [[k, N - k], [N - k, N], [1, k], [k + 1, N], [1, N]], `Il y a ${c.join(' + ')} = ${N} ${b.W}, dont ${k} ${b.col(0)}${k > 1 ? 's' : ''} : la probabilité est ${this._fr(k, N)}.`), figure: b.fig() };
    }
  },
  b2() {
    for (;;) {
      const N = this._p([20, 25, 40, 50]), k = this._int(3, N - 4), p = 100 * k / N; if (p % 1 || k * 2 === N) continue;
      const b = this._bag([k, N - k]), W = [k, 100 - p, N - k, p + 10, p / 10].filter(w => w !== p && w <= 100), q = 'Écris cette probabilité en pourcentage.', last = this._num(`${b.t} ${b.ask.replace(' ?', ', en pourcentage ?')}`, p, W, `${k} ÷ ${N} = ${this._v(k / N)} = ${p} %`, 'Écris d’abord la probabilité en écriture décimale.', '%');
      return { ...last, write: undefined, long: b.t, subs: [
        this._stepNum(`Combien y a-t-il de ${b.W} en tout ?`, N, [Math.max(k, N - k), 2, N + 5, N - 3], `${k} + ${N - k} = ${N}`, 'Additionne les deux couleurs.'),
        this._stepFrac(b.ask, [k, N], [[k, N - k], [N - k, N], [1, k], [k, 100]], `${k} ${b.W} sur ${N} conviennent.`),
        this._stepNum(q, p, W, last.explain, 'Effectue la division, puis écris le quotient en pourcentage.', '%')] };
    }
  },
  // Roue, tombola : réponse en pourcentage
  c2() {
    for (;;) {
      const N = this._p([5, 8, 10, 20, 25, 50]), k = this._int(1, Math.min(N - 2, 18)), p = 100 * k / N; if (p % 1 || p === 50) continue;
      const s = k > 1 ? 's' : '', S = this._p([{ t: `Une roue a ${N} secteurs égaux, dont ${k} gagnant${s}. On la fait tourner.`, a: 'de gagner' }, { t: `Une boîte contient ${N} tickets, dont ${k} gagnant${s}. On tire un ticket au hasard.`, a: 'de gagner' }, { t: `${N} photos sont mélangées, dont ${k} de vacances. On en choisit une au hasard.`, a: 'de choisir une photo de vacances' }, { t: `Une liste contient ${N} chansons, dont ${k} en anglais. L’appareil en choisit une au hasard.`, a: 'd’entendre une chanson en anglais' }]);
      return this._num(`${S.t} Quelle est la probabilité ${S.a}, en pourcentage ?`, p, [k, 100 - p, N - k, p + 5, p / 10].filter(w => w !== p), `${k} ÷ ${N} = ${this._v(k / N)} = ${p} %`, 'Écris la fraction, puis divise.', '%');
    }
  },
  d2() {
    for (;;) {
      const n = this._p([6, 8, 10, 12]), g = this._int(2, n - 2), up = Math.random() < 0.5, ok = Array.from({ length: n }, (_, i) => i + 1).filter(x => (up ? x > g : x < g)), k = ok.length; if (k * 2 === n || k < 2) continue;
      return this._frac(`${this._dice(n)} Quelle est la probabilité d’obtenir un nombre plus ${up ? 'grand' : 'petit'} que ${g} ?`, [k, n], [[k + 1, n], [g, n], [n - k, n], [1, n], [k - 1, n]], `${ok.slice(0, -1).join(', ')} et ${ok[k - 1]} conviennent : ${k} faces sur ${n}. Le nombre ${g} ne convient pas.`);
    }
  },
  // Dans l'autre sens : de la probabilité au nombre d'objets
  e2() {
    for (;;) {
      const N = this._p([20, 30, 40, 50, 60]), [pt, p] = this._p([['0,1', 0.1], ['0,2', 0.2], ['0,3', 0.3], ['0,4', 0.4], ['0,7', 0.7], ['0,8', 0.8], ['25 %', 0.25], ['30 %', 0.3], ['60 %', 0.6], ['70 %', 0.7], [this._fr(1, 4), 0.25], [this._fr(3, 4), 0.75], [this._fr(1, 5), 0.2], [this._fr(3, 5), 0.6]]), k = Math.round(N * p * 100) / 100; if (k % 1) continue;
      const B = this._p(this.BAGS), c = this._p(this.COLORS)[B.f], un = B.f ? 'un' : 'une', pc = Math.round(p * 100);
      return this._num(`${B.in} ${N} ${B.w}s. On en tire ${un} au hasard. La probabilité de tirer ${un} ${B.w} ${c} est ${pt}. Combien y a-t-il de ${B.w}s ${c}s ?`, k, [N - k, pc, pc / 10, k + 5, k + 2].filter(w => w !== k), `On cherche une part de ${N} : ${this._v(p)} × ${N} = ${k}.`, `Calcule cette part de ${N}.`);
    }
  },

  // ---------- pb3 : répéter une expérience ----------
  // m : une chance sur m
  a3() {
    const k = this._int(0, 2), m = k === 0 ? this._p([6, 6, 8, 10]) : k === 1 ? 2 : this._p([4, 5, 8, 10]), n = m * this._p([10, 15, 20, 25, 30, 50]), f = this._int(1, k === 0 ? m : 9), v = n / m;
    const t = k === 0 ? `On lance ${n} fois un dé équilibré à ${m} faces, numérotées de 1 à ${m}. Environ combien de fois peut-on s’attendre à obtenir ${f} ?` : k === 1 ? `On lance ${n} fois une pièce équilibrée. Environ combien de fois peut-on s’attendre à obtenir « ${this._p(['pile', 'face'])} » ?` : `Une roue a ${m} secteurs égaux, dont un gagnant. On la fait tourner ${n} fois. Environ combien de fois peut-on s’attendre à gagner ?`;
    return this._num(t, v, [n - v, m, n, v + 10, v + 5].filter(w => w !== v), `La probabilité est ${this._fr(1, m)}. On calcule ${n} ÷ ${m} = ${v}.`, 'Prends la part du nombre total d’essais.');
  },
  // Proportion observée, puis écart avec la probabilité
  b3() {
    for (;;) {
      const [m, S] = this._p([[2, { t: 'On lance plusieurs fois une pièce équilibrée.', a: 'Pile', b: 'Face', w: 'lancers' }], [4, { t: 'On fait tourner une roue à 4 secteurs égaux, dont un gagnant.', a: 'Gagné', b: 'Perdu', w: 'tours' }], [5, { t: 'On fait tourner une roue à 5 secteurs égaux, dont un gagnant.', a: 'Gagné', b: 'Perdu', w: 'tours' }]]);
      const N = this._p([20, 25, 40, 50, 100]), k = Math.round(N / m) + this._p([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), f = k / N, p = 1 / m, d = Math.round(Math.abs(f - p) * 1e4) / 1e4; if (N % m || k < 2 || d > 0.16 || Math.round(f * 100) !== Math.round(f * 1e4) / 100) continue;
      const tab = StatKit.grid(['Résultat', S.a, S.b], [['Nombre', k, N - k]]), t0 = S.t, W = [f, p, Math.round((f + p) * 1e4) / 1e4, d + 0.1, d / 10].filter(w => Math.abs(w - d) > 1e-9), q3 = `La probabilité est ${this._v(p)}. La proportion est ${this._v(f)}. Quel est l’écart entre les deux ?`;
      const last = this._num(`${t0}${tab}La probabilité d’obtenir « ${S.a.toLowerCase()} » est ${this._v(p)}. Quel est l’écart entre la proportion obtenue et cette probabilité ?`, d, W, `${this._v(Math.max(f, p))} − ${this._v(Math.min(f, p))} = ${this._v(d)}. C’est normal : le hasard donne rarement la valeur exacte.`, 'Soustrais le plus petit du plus grand.');
      return { ...last, write: undefined, long: `${t0}${tab}`, subs: [
        this._stepNum(`Combien y a-t-il eu de ${S.w} en tout ?`, N, [k, N - k, N + 10, 2], `${k} + ${N - k} = ${N}`, 'Additionne les deux nombres.'),
        this._stepNum(`On a obtenu « ${S.a.toLowerCase()} » ${k} fois sur ${N}. Quelle est la proportion, en écriture décimale ?`, f, [1 - f, k, k / 10, k / 1000, p].filter(w => Math.abs(w - f) > 1e-9), `${k} ÷ ${N} = ${this._v(f)}`, 'Divise par le nombre total.'),
        this._stepNum(q3, d, W, last.explain, 'Soustrais le plus petit du plus grand.')] };
    }
  },
  c3() {
    const N = this._p([20, 25, 40, 50, 200]), k = this._int(2, 9) * (N === 200 ? 4 : N === 40 ? 2 : 1), S = this._p([{ t: `On tire ${N} fois une bille dans un sac, en la remettant à chaque fois. On obtient ${k} fois une bille verte.`, a: 'de billes vertes' }, { t: `On fait tourner une roue ${N} fois. Elle s’arrête ${k} fois sur le secteur bleu.`, a: 'd’arrêts sur le bleu' }, { t: `On lance ${N} fois un dé. On obtient ${k} fois le nombre 4.`, a: 'de 4' }]), f = k / N;
    return this._num(`${S.t} Quelle est la proportion ${S.a}, en écriture décimale ?`, f, [k / 10, k / 1000, 1 - f, k / 100, f + 0.1].filter(w => Math.abs(w - f) > 1e-9), `${k} ÷ ${N} = ${this._v(f)}`, 'Divise par le nombre total d’essais.');
  },
  // Le hasard n'a pas de mémoire
  d3() {
    const s = this._int(3, 9), k = this._int(0, 2), m = k === 0 ? 2 : k === 1 ? this._p([6, 8, 10]) : this._p([4, 5, 8]), c = this._p(['pile', 'face']), f = this._int(1, m), T = ['', '', '', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'][s];
    const t = k === 0 ? `Une pièce équilibrée est tombée ${T} fois de suite sur « ${c} ». On la relance. Quelle est la probabilité d’obtenir encore « ${c} » ?` : k === 1 ? `On a lancé ${T} fois un dé équilibré à ${m} faces, numérotées de 1 à ${m}, sans obtenir ${f}. On le relance. Quelle est la probabilité d’obtenir ${f} ?` : `Une roue a ${m} secteurs égaux, dont un gagnant. On a perdu ${T} fois de suite. On la refait tourner. Quelle est la probabilité de gagner ?`;
    const q = this._frac(t, [1, m], [...(k === 0 ? [] : [[1, 1]]), [1, s + 1], [1, k === 0 ? 2 * s : 2], [m - 1, m], [s, s + 1], [1, m + 1]], `Les essais précédents ne changent rien : la probabilité reste ${this._fr(1, m)}.`);
    return q;
  },
  // Qui obtient la proportion la plus proche de la probabilité ?
  e3() {
    if (Math.random() < 0.25) { const [t, p] = this._p([['On lance une pièce équilibrée.', [1, 2]], ['On lance un dé équilibré à 6 faces et on regarde si 6 sort.', [1, 6]], ['On fait tourner une roue à 4 secteurs égaux, dont un gagnant.', [1, 4]]]), z = this._p([1, 2, 3, 5]), w = /roue/.test(t) ? 'tours' : 'lancers', l = [10, 100, 1000, 10000].map(x => `${String(x * z).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0')} ${w}`); return LitKit._q(`${t} Avec combien de ${w} a-t-on le plus de chances d’obtenir une proportion proche de ${this._fr(...p)} ?`, l[3], l.slice(0, 3), 'Plus on répète l’expérience, plus la proportion a de chances d’être proche de la probabilité.'); }
    for (;;) {
      const m = this._p([2, 4, 5, 10]), N = this._p([20, 40, 60, 80, 100, 200]), x = N / m, n = LitKit._mix(['Nina', 'Tom', 'Léa', 'Hugo', 'Zoé', 'Sam', 'Aya', 'Noé']).slice(0, 4), k = n.map(() => x + this._int(-9, 9)), d = k.map(v => Math.abs(v - x)), g = d.indexOf(Math.min(...d));
      if (x % 1 || x < 10 || new Set(k).size < 4 || d.filter(v => v === d[g]).length > 1 || d[g] === 0 || k[g] === Math.max(...k)) continue;
      const S = m === 2 ? [`Quatre amis lancent chacun ${N} fois une pièce équilibrée et comptent les « pile ».`, 'Pile'] : [`Une roue a ${m} secteurs égaux, dont un gagnant. Quatre amis la font tourner ${N} fois chacun.`, 'Gagné'];
      return LitKit._q(`${S[0]}${StatKit.grid(['', ...n], [[S[1], ...k]])}Qui a obtenu la proportion la plus proche de la probabilité ?`, n[g], n.filter((_, i) => i !== g), `La probabilité est ${this._fr(1, m)}. On s’attend à environ ${N} ÷ ${m} = ${x}. Le nombre le plus proche est ${k[g]}.`);
    }
  },

  // ---------- mise au propre ----------
  tie(s) { return StatKit.tie(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=(?:issues?|cartes?|lettres|effectifs|résultats|boules?|billes?|jetons?|cubes?|gommes?|stylos?|secteurs?|faces?|lancers|tours|tickets|billets|chansons|photos)(?![a-zà-ÿ]))/g, '$1\u00a0').replace(/(^|[ (>])(de|du|sur|parmi|et|à) (?=\d)/g, '$1$2\u00a0').replace(/(de\u00a0\d+) (?=à\u00a0\d)/g, '$1\u00a0').replace(/([AB]) ([∩∪]) (?=B)/g, '$1\u00a0$2\u00a0'); },
  question(kind, o) {
    const q = this[kind](o || {}), T = s => this.tie(s), ch = t => FoncKit.tight(T(t));
    if (!q.write) delete q.write;
    q.key = `PB:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${['d1', 'e1', 'a5', 'd5', 'd9', 'd12', 'd13', 'd16'].includes(kind) ? [...q.choices].sort().join('/') : ''}`;   // même énoncé, ce sont les choix qui changent
    for (const k of ['prompt', 'explain', 'long']) if (q[k]) q[k] = T(q[k]);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.note) w.note = T(w.note);
    q.choices = q.choices.map(ch);
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = T(s.t); s.e = T(s.e); }
    if (/^[bcd]10$/.test(kind)) {   // aires : 5 000 s'écrit avec une espace
      const M = s => s.replace(/\d{4,}/g, x => x.replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0'));
      for (const x of [q, ...(q.subs || [])]) { for (const k of ['prompt', 'explain', 'long', 't', 'e']) if (x[k]) x[k] = M(x[k]); x.choices = x.choices.map(M); if (x.write) x.write.show = M(x.write.show); }
    }
    return q;
  }
};
for (const [grade, kinds] of [[1, ['a1', 'b1', 'c1', 'd1', 'e1', 'a2', 'b2', 'c2', 'd2', 'e2', 'a3', 'b3', 'c3', 'd3', 'e3']]])
  for (const kind of kinds) ExerciseGenerators.KINDS.medium.push({ grade, cat: 'proba', make() { return ProbaKit.question(kind); } });
