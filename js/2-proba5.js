/* ===== 2 · DATA QUESTIONS « PROBABILITÉS », 5e : pb4 à pb7 (issue et évènement, équiprobabilité, probabilité d'un évènement, fréquences). Suite de 2-proba.js. Aucun DOM. Notes : docs/contenu/probabilites_lot2.md =====
   Mêmes lettres que dans 2-proba.js : `a…` question directe, `b…` en étapes, `c…` à `e…` pour les séries et l'évaluation. */
Object.assign(ProbaKit, {
  // Cartes en ligne, une lettre ou un nombre par carte ; on : rangs des cartes entourées
  cards(l, on = []) { return { m: 'draw', pcards: { l: [...l].map(String), on } }; },
  // Roue à secteurs inégaux : [[lettre, part]], parts entières
  sectors(items) { return { m: 'draw', wheel: { l: items.map(x => x[0]), p: items.map(x => x[1]), win: '', key: '' } }; },
  figText5(bar) {
    if (bar.pcards) { const c = bar.pcards; return `Cartes : ${c.l.join(', ')}.${c.on.length ? ` Entourées : ${c.on.map(i => c.l[i]).join(', ')}.` : ''}`; }
    const w = bar.wheel, t = StatKit._sum(w.p); return `Roue à ${w.l.length} secteurs. ${w.l.map((x, i) => `${x} : angle de ${360 * w.p[i] / t}°`).join(', ')}.`;
  },

  // ---------- expériences dont les issues sont 1 ; 2 ; … ; n ----------
  _exp(ns) {
    const n = this._p(ns), k = this._p(n <= 12 && n % 2 === 0 ? ['d', 'r', 'c'] : ['c', 'j']);
    return { n, t: { d: this._dice(n), r: `On fait tourner une roue à ${n} secteurs égaux, numérotés de 1 à ${n}.`, c: `On tire au hasard une carte parmi ${n} cartes, numérotées de 1 à ${n}.`, j: `Un sac contient ${n} jetons, numérotés de 1 à ${n}. On en tire un au hasard.` }[k] };
  },
  // Évènements possibles : [texte, issues qui le réalisent]
  _events(n) {
    const all = Array.from({ length: n }, (_, i) => i + 1), f = (t, c) => [t, all.filter(c)], g = this._int(2, n - 1), s = this._int(2, n - 1), a = this._int(1, n - 1), b = this._int(a + 1, n);
    return [f('un nombre pair', x => x % 2 === 0), f('un nombre impair', x => x % 2 === 1), ...[3, 4, 5, 6].filter(m => m <= n).map(m => f(`un multiple de ${m}`, x => x % m === 0)), ...[6, 10, 12].filter(d => d <= n).map(d => f(`un diviseur de ${d}`, x => d % x === 0)),
      f(`un nombre plus grand que ${g}`, x => x > g), f(`un nombre plus petit que ${s}`, x => x < s), f(`${a} ou ${b}`, x => x === a || x === b)];
  },
  _event(n, ok) { return this._p(this._events(n).filter(e => ok(e[1].length, e[1]))); },
  _list(l) { return l.join(' ; '); },
  // Trois listes fausses : une issue oubliée, une en trop, une remplacée
  _badLists(ok, all) { const out = LitKit._mix(all.filter(x => !ok.includes(x))), sort = l => [...l].sort((x, y) => all.indexOf(x) - all.indexOf(y)), drop = i => ok.filter((_, k) => k !== i), i = this._int(0, ok.length - 1), j = (i + 1) % ok.length; return [sort([...drop(i), out[0]]), drop(j), sort([...ok, out[1] || out[0]]), drop(i)].map(l => this._list(l)); },

  // ---------- pb4 : expérience aléatoire, issue, évènement ----------
  WORDS: ['MATHS', 'LUNDI', 'JARDIN', 'FLEUR', 'NUAGES', 'CHEMIN', 'VOLCAN', 'TIGRE', 'POULET', 'REQUIN', 'TRIANGLE', 'DAUPHIN', 'CARTON'],
  _word() { const w = this._p(this.WORDS), l = [...w], v = Math.random() < 0.5; return { all: l, t: `On tire au hasard une lettre du mot ${w}.`, ev: v ? 'une voyelle' : 'une consonne', ok: l.filter(x => 'AEIOUY'.includes(x) === v) }; },
  _case(max) {
    for (;;) {
      if (Math.random() < 0.35) { const o = this._word(); if (o.ok.length >= 2 && o.ok.length <= max) return o; continue; }
      const E = this._exp([6, 8, 10, 12, 15]), e = this._event(E.n, k => k >= 2 && k <= max && k < E.n); if (e && !/ ou /.test(e[0])) return { all: Array.from({ length: E.n }, (_, i) => i + 1), t: E.t, ev: e[0], ok: e[1] };
    }
  },
  _howW(o) { const k = o.ok.length, n = o.all.length; return [n, n - k, k + 1, k - 1, k + 2].filter(x => x !== k); },
  a4() { const o = this._case(6), k = o.ok.length; return this._num(`${o.t} Combien d’issues réalisent l’évènement « obtenir ${o.ev} » ?`, k, this._howW(o), `Les issues ${this._list(o.ok)} réalisent cet évènement : il y en a ${k}.`, 'Écris toutes les issues, puis garde celles qui conviennent.'); },
  b4() {
    const o = this._case(5), k = o.ok.length, n = o.all.length, r = this._list(o.ok), q = `Quelles issues réalisent l’évènement « obtenir ${o.ev} » ?`, W = this._badLists(o.ok, o.all), e = `On garde seulement ${/lettre/.test(o.t) ? `les ${o.ev.slice(4)}s` : 'les nombres qui conviennent'} : ${r}.`;
    return { ...LitKit._q(`${o.t} ${q}`, r, W, e), long: o.t, subs: [
      this._stepNum('Combien d’issues cette expérience a-t-elle ?', n, [1, k, n - 1, n + 1, 2].filter(x => x !== n), /lettre/.test(o.t) ? `Le mot a ${n} lettres différentes : il y a ${n} issues.` : `On peut obtenir chaque nombre de 1 à ${n} : il y a ${n} issues.`, 'Compte tous les résultats possibles.'),
      this._stepNum(`Combien d’issues réalisent l’évènement « obtenir ${o.ev} » ?`, k, this._howW(o), `Il y en a ${k} sur ${n}.`, 'Garde seulement celles qui conviennent.'),
      this._step(q, r, W, e)] };
  },
  c4() {
    for (;;) {
      const E = this._exp([6, 8, 10, 12]), x = this._int(1, E.n), L = LitKit._mix(this._events(E.n)), yes = L.find(e => e[1].includes(x) && e[1].length > 1 && e[1].length < 8), no = L.filter(e => !e[1].includes(x)).slice(0, 3); if (!yes || no.length < 3) continue;
      return LitKit._q(`${E.t} Quel évènement est réalisé par l’issue ${x} ?`, this._S(`obtenir ${yes[0]}`), no.map(e => `Obtenir ${e[0]}`), `Les issues ${this._list(yes[1])} réalisent cet évènement : ${x} en fait partie.`);
    }
  },
  // Quelles sont les issues ? On note une couleur, une lettre, un nombre
  d4() {
    const s = this._int(0, 2), J = l => this._list(l);
    if (s === 0) { const b = this._bag([this._int(2, 9), this._int(2, 9), ...(Math.random() < 0.5 ? [this._int(2, 9)] : [])]), m = b.counts.length, c = i => b.col(i), l = b.counts.map((_, i) => c(i)); return LitKit._q(`${b.t} On note sa couleur. Quelles sont les issues ?`, J(l), LitKit._mix([J(b.counts), J([...l, c(m)]), J(l.slice(1))]), `On note la couleur : il y a ${m} couleurs possibles, donc ${m} issues.`); }
    if (s === 1) { const w = this._p(['TOMATE', 'BALLON', 'SALADE', 'TORTUE', 'GUITARE', 'CAROTTE', 'BATEAU', 'PAPIER', 'ORANGE', 'SOLEIL', 'VIOLON', 'PISCINE'].filter(x => new Set(x).size < x.length)), l = [...new Set(w)], n = l.length; return LitKit._q(`On tire au hasard une lettre du mot ${w}. On note la lettre obtenue. Quelles sont les issues ?`, J(l), [J([...w]), J(l.filter(x => 'AEIOUY'.includes(x))), J(l.filter(x => !'AEIOUY'.includes(x)))], `Une lettre écrite deux fois ne donne qu’une issue : il y a ${n} issues.`); }
    const n = this._p([4, 5, 6, 7, 8]), l = Array.from({ length: n }, (_, i) => i + 1), t = n % 2 ? `Une roue a ${n} secteurs, numérotés de 1 à ${n}. On la fait tourner.` : this._dice(n);
    return LitKit._q(`${t} On note le nombre obtenu. Quelles sont les issues ?`, J(l), LitKit._mix([J(l.slice(0, -1)), J([0, ...l]), J(l.filter(x => x % 2 === 0)), J([1, n])]), `On peut obtenir chaque nombre de 1 à ${n} : il y a ${n} issues.`);
  },
  // Évènement impossible ou certain
  e4() {
    for (;;) {
      const E = this._exp([6, 8, 10, 12]), n = E.n, no = Math.random() < 0.5, k = n + this._int(1, 4), r = no ? this._p([`un multiple de ${k}`, `un nombre plus grand que ${n}`, `le nombre ${k}`, 'le nombre 0']) : this._p([`un nombre plus petit que ${k}`, 'un nombre plus grand que 0', 'un nombre pair ou impair']);
      const W = LitKit._mix(this._events(n).filter(e => e[1].length > 0 && e[1].length < n)).slice(0, 3);
      return LitKit._q(`${E.t} Quel évènement est ${no ? 'impossible' : 'certain'} ?`, `Obtenir ${r}`, W.map(e => `Obtenir ${e[0]}`), no ? `Aucune issue ne le réalise : les nombres vont de 1 à ${n}.` : `Toutes les issues le réalisent : les nombres vont de 1 à ${n}.`);
    }
  },

  // ---------- pb5 : équiprobabilité ----------
  _same() { const k = this._int(2, 9), n = this._p([6, 8, 10, 12]), m = this._p([5, 7, 9, 11]), [a, b] = LitKit._mix(['rouges', 'bleues', 'vertes', 'noires']); return LitKit._mix([['d', `Lancer un dé équilibré à ${n} faces`], ['r', `Faire tourner une roue à ${m} secteurs égaux`], ['b', `Noter la couleur d’une bille parmi ${k} ${a} et ${k} ${b}`], ['p', 'Lancer une pièce équilibrée'], ['w', `Tirer une lettre du mot ${this._p(this.WORDS)}`]]); },
  _uneven() { let k, m; do { k = this._int(2, 9); m = this._int(2, 9); } while (k === m); const [a, b] = LitKit._mix(['rouges', 'bleues', 'vertes', 'noires']); return LitKit._mix([['b', `Noter la couleur d’une bille parmi ${k} ${a} et ${m} ${b}`], ['w', `Noter la lettre tirée dans le mot ${this._p(['BANANE', 'ANANAS', 'TOMATE', 'SALADE', 'BALLON'])}`], ['r', 'Faire tourner une roue partagée en une moitié et deux quarts'], ['d', `Lancer un dé truqué : le ${this._p([1, 6])} sort une fois sur deux`]]); },
  a5() {
    const yes = Math.random() < 0.6, [r] = yes ? this._same() : this._uneven(), W = (yes ? this._uneven() : this._same()).slice(0, 3);
    const why = yes ? { d: 'Le dé est équilibré : aucune face n’est avantagée.', r: 'Les secteurs sont égaux : aucun nombre n’est avantagé.', b: 'Il y a autant de billes de chaque couleur.', p: 'La pièce est équilibrée : aucun côté n’est avantagé.', w: 'Chaque lettre est écrite une seule fois : aucune n’est avantagée.' } : { b: 'Une couleur a plus de billes que l’autre : elle est plus probable.', w: 'Une lettre est écrite plusieurs fois : elle est plus probable.', r: 'Le secteur qui occupe la moitié de la roue est plus probable.', d: 'Le dé est truqué : une face sort plus souvent.' };
    return LitKit._q(yes ? 'Dans quelle expérience toutes les issues ont-elles la même probabilité ?' : 'Dans quelle expérience les issues n’ont-elles pas toutes la même probabilité ?', r[1], W.map(x => x[1]), why[r[0]]);
  },
  b5() {
    for (;;) {
      const c = Array.from({ length: this._p([2, 3]) }, () => this._int(1, 8)), N = StatKit._sum(c), m = c.length, k = c[0], top = Math.max(...c), eq = c.every(x => x === top); if (N < 6 || N > 16 || k * m === N && !eq || (!eq && c.filter(x => x === top).length > 1) || (eq && m === 3)) continue;
      const b = this._bag(c), C = i => this._S(b.col(i)), same = 'Elles ont la même probabilité', q = `Quelle est la probabilité d’obtenir « ${b.col(0)} » ?`, best = eq ? same : C(c.indexOf(top)), opts = [...c.map((_, i) => C(i)), same, ...(m === 2 ? ['On ne peut pas savoir'] : [])], W = eq ? [[1, N], [1, k], [k, N + k], [k + 1, N]] : [[1, m], [k, N - k], [1, N], [N - k, N], [k + 1, N]], e = `${k} ${b.B.w}${k > 1 ? 's' : ''} sur ${N} ${k > 1 ? 'sont' : 'est'} de cette couleur : ${this._fr(k, N)}.`;
      return { ...this._frac(`${b.t} On note sa couleur. ${q}`, [k, N], W, e), long: `${b.t} On note sa couleur.`, figure: b.fig(), subs: [
        this._stepNum(`Chaque ${b.B.w} a la même probabilité d’être tiré${b.B.f ? '' : 'e'}. Combien y a-t-il de ${b.W} ?`, N, [m, top, N + 1, N - 1], `${c.join(' + ')} = ${N}`, `Compte ${b.B.f ? 'tous' : 'toutes'} les ${b.W}.`),
        this._step('Quelle couleur est la plus probable ?', best, opts.filter(x => x !== best), eq ? `Il y a autant de ${b.W} de chaque couleur.` : `C’est la couleur qui a le plus de ${b.W} : ${top}.`),
        this._stepFrac(q, [k, N], W, e)] };
    }
  },
  // Roue à trois secteurs, égaux ou non
  c5() {
    const l = this._p([['A', 'B', 'C'], ['R', 'S', 'T'], ['M', 'N', 'P'], ['E', 'F', 'G']]), w = Math.random() < 0.25 ? [1, 1, 1] : LitKit._mix(this._p([[2, 1, 1], [3, 2, 1], [4, 1, 1], [5, 4, 3]])), i = w.indexOf(Math.max(...w)), eq = w[0] === w[1] && w[1] === w[2], S = x => `${x} est la plus probable`, same = 'Elles ont la même probabilité', best = eq ? same : S(l[i]);
    return { ...LitKit._q('On fait tourner la roue et on note la lettre obtenue. Que peut-on dire des trois issues ?', best, [...l.map(S), same].filter(x => x !== best), eq ? 'Les trois secteurs sont égaux : aucune lettre n’est avantagée.' : `Le secteur ${l[i]} est le plus grand : cette lettre est la plus probable.`), figure: this.sectors(l.map((x, k) => [x, w[k]])) };
  },
  // « Deux issues, donc une chance sur deux » : quand est-ce vrai ?
  d5() {
    const k = this._int(2, 9), n = this._p([6, 8, 10, 12]), m = this._p([5, 8, 10]), f = this._int(1, n), j = k + this._int(1, 5);
    const R = this._p(['Une pièce équilibrée : pile ou face', `Un dé équilibré à ${n} faces : pair ou impair`, `${k} billes rouges et ${k} bleues : rouge ou bleue`, `Une roue à ${n} secteurs égaux, dont ${n / 2} gagnants : gagné ou perdu`]), W = LitKit._mix([`Un dé équilibré à ${n} faces : ${f} ou un autre nombre`, `${j} billes vertes et ${k} noires : verte ou noire`, `Une roue à ${m} secteurs égaux, dont un gagnant : gagné ou perdu`, `Une tombola de ${10 * k} tickets, dont un gagnant : gagné ou perdu`]).slice(0, 3);
    const e = /pièce/.test(R) ? 'Les deux côtés ont la même probabilité.' : /pair/.test(R) ? `Il y a ${n / 2} nombres pairs et ${n / 2} nombres impairs.` : /billes/.test(R) ? 'Il y a autant de billes de chaque couleur.' : `La moitié des ${n} secteurs sont gagnants.`;
    return LitKit._q('Un élève dit : « Il y a deux issues, donc une chance sur deux. » Dans quel cas a-t-il raison ?', R, W, e);
  },
  // Lettres d'un mot : une lettre répétée a plus de chances
  REPEAT: ['BANANE', 'ANANAS', 'TOMATE', 'SALADE', 'BALLON', 'TORTUE', 'CAROTTE', 'ABEILLE', 'CHOCOLAT', 'ELEPHANT', 'BATEAU', 'PAPAYE', 'GUITARE', 'COCCINELLE'],
  e5() {
    for (;;) {
      const w = this._p(this.REPEAT), l = [...w], n = l.length, d = [...new Set(l)], x = this._p(d), k = l.filter(y => y === x).length, m = d.length; if ((k === 1 && Math.random() < 0.8) || k * m === n) continue;
      return { ...this._frac(`On tire au hasard une de ces cartes. Quelle est la probabilité d’obtenir la lettre ${x} ?`, [k, n], [[1, m], [k === 1 ? 2 : 1, n], [k, m], [k + 1, n], [k, n - k], [k + 2, n]], `${k === 1 ? '1 carte porte' : `${k} cartes portent`} la lettre ${x}, sur ${n} cartes : ${this._fr(k, n)}.`), figure: this.cards(w) };
    }
  },

  // ---------- pb6 : probabilité d'un évènement ----------
  _fav(ns, ok) { for (;;) { const E = this._exp(ns), e = this._event(E.n, k => k >= 2 && k <= 7 && k * 2 !== E.n && ok(k, E.n)); if (e) return { ...E, ev: e[0], ok: e[1], k: e[1].length }; } },
  a6() { const o = this._fav([6, 8, 10, 12, 15, 20], (k, n) => k < n - 1), { k, n } = o; return this._frac(`${o.t} Quelle est la probabilité d’obtenir ${o.ev} ?`, [k, n], [[k - 1, n], [k, n - k], [k + 1, n], [1, n], [1, k], [n - k, n], [k + 2, n]], `Issues favorables : ${this._list(o.ok)}. Il y en a ${k} sur ${n} : ${this._fr(k, n)}.`); },
  b6() {
    const o = this._fav([10, 20, 25], (k, n) => k < n - 1), { k, n } = o, p = 100 * k / n, W = [k, 100 - p, 100 * (k - 1) / n, 100 * (k + 1) / n, p / 10].filter(w => w !== p), q = `Quelle est la probabilité d’obtenir ${o.ev}`, last = this._num(`${o.t} ${q}, en pourcentage ?`, p, W, `${k} ÷ ${n} = ${this._v(k / n)} = ${p} %`, 'Effectue la division, puis écris le quotient en pourcentage.', '%');
    return { ...last, write: undefined, long: o.t, subs: [
      this._stepNum(`Combien d’issues sont favorables à l’évènement « obtenir ${o.ev} » ?`, k, [k - 1, k + 1, n - k, n].filter(w => w !== k), `Ce sont ${this._list(o.ok)} : il y en a ${k}.`, 'Écris-les toutes, sans en oublier.'),
      this._stepFrac(`${q} ?`, [k, n], [[k, n - k], [n - k, n], [1, k], [k, 100], [1, n]], `${k} issues favorables sur ${n} issues possibles.`),
      this._stepNum('Écris cette probabilité en pourcentage.', p, W, last.explain, 'Effectue la division, puis écris le quotient en pourcentage.', '%')] };
  },
  // Tirage au hasard dans une population
  POP: [{ t: 'Voici les sports pratiqués dans un club. Chaque membre en pratique un seul.', h: 'Sport', n: ['Judo', 'Danse', 'Boxe', 'Tennis'], a: 'On choisit un membre au hasard.' }, { t: 'Voici les livres d’une étagère.', h: 'Livre', n: ['Roman', 'BD', 'Conte', 'Poésie'], a: 'On en prend un au hasard.' }, { t: 'Voici les arbres d’un verger.', h: 'Arbre', n: ['Pommier', 'Poirier', 'Prunier'], a: 'On en choisit un au hasard.' }, { t: 'Voici les chansons d’une liste.', h: 'Style', n: ['Rock', 'Rap', 'Jazz', 'Reggae'], a: 'L’appareil en choisit une au hasard.' }],
  c6() {
    for (;;) {
      const P = this._p(this.POP), n = LitKit._mix(P.n).slice(0, 3), N = this._p([20, 25, 40, 50]), a = this._int(3, N - 8), b = this._int(3, N - 5), c = N - a - b, e = [a, b, c], i = this._int(0, 2), k = e[i], p = 100 * k / N; if (c < 3 || new Set(e).size < 3 || p === 50) continue;
      return this._num(`${P.t}${StatKit.grid([P.h, ...n], [['Effectif', ...e]])}${P.a} Quelle est la probabilité d’obtenir « ${n[i]} », en pourcentage ?`, p, [k, 100 - p, p / 10, p + 10, N - k].filter(w => w !== p), `Total : ${e.join(' + ')} = ${N}. Puis ${k} ÷ ${N} = ${this._v(k / N)} = ${this._v(p)} %.`, 'Calcule d’abord l’effectif total.', '%');
    }
  },
  // Dans l'autre sens : quel évènement a cette probabilité ?
  d6() {
    for (;;) {
      const E = this._exp([8, 10, 12, 20]), n = E.n, L = LitKit._mix(this._events(n).filter(e => e[1].length && e[1].length < n)), [r] = L, k = r[1].length, W = []; for (const e of L.slice(1)) if (e[1].length !== k && !W.some(x => x[1].length === e[1].length)) W.push(e); if (W.length < 3 || k > 8 || k * 2 === n) continue;
      const g = (a, b) => (b ? g(b, a % b) : a), d = g(k, n), p = 100 * k / n, forms = [this._fr(k / d, n / d), ...(p % 1 ? [] : [`${p} %`, this._v(k / n)])];
      return LitKit._q(`${E.t} Quel évènement a pour probabilité ${this._p(forms)} ?`, `Obtenir ${r[0]}`, W.slice(0, 3).map(e => `Obtenir ${e[0]}`), `Issues favorables : ${this._list(r[1])}. Il y en a ${k} sur ${n} : ${this._fr(k, n)}${d > 1 ? ` = ${this._fr(k / d, n / d)}` : ''}.`);
    }
  },
  // Comparer des sacs : le plus grand nombre de boules rouges ne suffit pas
  e6() {
    for (;;) {
      const N = LitKit._mix([10, 20, 25, 40, 50]).slice(0, 4), k = N.map(n => Math.round(n * this._p([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]))), f = N.map((n, i) => k[i] / n), g = f.indexOf(Math.max(...f)), m = k.indexOf(Math.max(...k)), S = ['A', 'B', 'C', 'D'], c = this._p(['rouge', 'verte', 'noire', 'bleue']);
      if (new Set(f).size < 4 || g === m || k.filter(x => x === k[m]).length > 1) continue;
      return LitKit._q(`On tire une boule au hasard dans un des sacs.${StatKit.grid(['Sac', ...S], [[`Boules ${c}s`, ...k], ['Total', ...N]])}Dans quel sac la probabilité de tirer une boule ${c} est-elle la plus grande ?`, `Sac ${S[g]}`, S.filter((_, i) => i !== g).map(x => `Sac ${x}`), `Sac ${S[g]} : ${k[g]} ÷ ${N[g]} = ${this._v(f[g])}. Sac ${S[m]} : ${k[m]} ÷ ${N[m]} = ${this._v(f[m])}, malgré ses ${k[m]} boules ${c}s.`);
    }
  },

  // ---------- pb7 : effectifs et fréquences d'une expérience répétée ----------
  a7() {
    for (;;) {
      const N = this._p([10, 20]), S = this._p([{ t: `On lance ${N} fois une pièce. P : pile. F : face.`, l: ['P', 'F'], a: { P: '« pile »', F: '« face »' } }, { t: `On tire ${N} fois un jeton, en le remettant à chaque fois. R : rouge. V : vert. J : jaune.`, l: ['R', 'V', 'J'], a: { R: '« rouge »', V: '« vert »', J: '« jaune »' } }, { t: `On fait tourner ${N} fois une roue. G : gagné. P : perdu.`, l: ['G', 'P', 'P'], a: { G: '« gagné »', P: '« perdu »' } }]);
      const r = Array.from({ length: N }, () => this._p(S.l)), x = this._p(Object.keys(S.a)), k = r.filter(y => y === x).length, f = k / N; if (k < 2 || k > N - 2 || k * 2 === N) continue;
      return this._num(`${S.t}<br>${r.join(' ; ')}<br>Quelle est la fréquence de ${S.a[x]}, en écriture décimale ?`, f, [k, 1 - f, (k + 1) / N, k / 100, (k - 1) / N].filter(w => Math.abs(w - f) > 1e-9), `L’effectif est ${k}, sur ${N} résultats : ${k} ÷ ${N} = ${this._v(f)}.`, 'Compte, puis divise par le nombre total de résultats.');
    }
  },
  // Tableau d'effectifs à compléter
  RUNS: [{ m: 4, h: 'Face', n: [1, 2, 3, 4], t: N => `On lance ${N} fois un dé à 4 faces.`, w: x => `du ${x}` }, { m: 3, h: 'Couleur', n: ['Rouge', 'Vert', 'Bleu'], t: N => `On tire ${N} fois un jeton, en le remettant à chaque fois.`, w: x => `de « ${x} »` }, { m: 3, h: 'Lot', n: ['Livre', 'Jeu', 'Perdu'], t: N => `On fait tourner ${N} fois une roue.`, w: x => `de « ${x} »` }],
  b7() {
    for (;;) {
      const R = this._p(this.RUNS), N = this._p([20, 25, 40, 50]), m = R.n.length, e = R.n.map(() => this._int(2, Math.floor(1.7 * N / m))), i = this._int(0, m - 1), k = e[i] += N - StatKit._sum(e), f = k / N, p = 100 * f, rest = e.filter((_, j) => j !== i); if (k < 2 || k > N * 0.7 || new Set(e).size < m || k * 2 === N || p % 1 || (m === 4 && e.some(x => x < 0.1 * N || x > 0.45 * N))) continue;
      const x = R.w(R.n[i]), last = this._num(`${R.t(N)}${StatKit.grid([R.h, ...R.n], [['Effectif', ...e.map((v, j) => (j === i ? '?' : v))]])}Quelle est la fréquence ${x}, en écriture décimale ?`, f, [1 - f, k / 100, k, f / 10, f + 0.1].filter(w => Math.abs(w - f) > 1e-9), `L’effectif manquant est ${N} − ${rest.join(' − ')} = ${k}. Puis ${k} ÷ ${N} = ${this._v(f)}.`, 'Divise l’effectif par le nombre total de résultats.');
      return { ...last, write: undefined, long: last.prompt.split('Quelle est la fréquence')[0], subs: [
        this._stepNum(`Quelle est la somme des ${m - 1} effectifs connus ?`, N - k, [N, k, N - k + 1, N - k - 2], `${rest.join(' + ')} = ${N - k}`, 'Additionne les nombres du tableau.'),
        this._stepNum(`L’effectif total est ${N}. Les autres effectifs ont pour somme ${N - k}. Quel est l’effectif ${x} ?`, k, [N - k, N, k + 1, k + 2, k - 1].filter(w => w !== k), `${N} − ${N - k} = ${k}`, 'Soustrais cette somme de l’effectif total.'),
        this._stepNum(`L’effectif ${x} est ${k}, sur ${N} résultats. Quelle est la fréquence, en écriture décimale ?`, f, [1 - f, k / 100, k, f / 10, f + 0.1].filter(w => Math.abs(w - f) > 1e-9), `${k} ÷ ${N} = ${this._v(f)}`, 'Divise l’effectif par le nombre total de résultats.')] };
    }
  },
  // Fréquence manquante : la somme est 1
  c7() {
    for (;;) {
      const R = this._p(this.RUNS), N = this._p([20, 50, 100]), m = R.n.length, pct = Math.random() < 0.4, u = 100 / N, a = R.n.map(() => this._int(1, Math.floor(1.6 * N / m)) * u), i = this._int(0, m - 1); a[i] = 100 - (StatKit._sum(a) - a[i]); const v = a[i]; if (v < 5 || v > 70 || new Set(a).size < m || (m === 4 && a.some(x => x < 10 || x > 45))) continue;
      const V = x => (pct ? `${x} %` : this._v(x / 100)), rest = a.filter((_, j) => j !== i), w = [100 - v, v + 10, v - 5, v + 5, 100].filter(x => x > 0 && x !== v), d = pct ? 1 : 100;
      return this._num(`${R.t(N)}${StatKit.grid([R.h, ...R.n], [['Fréquence', ...a.map((x, j) => (j === i ? '?' : V(x)))]])}Quelle fréquence remplace le point d’interrogation ?`, v / d, w.map(x => x / d), `La somme des fréquences est ${pct ? '100 %' : '1'} : ${pct ? 100 : 1} − ${rest.map(x => this._v(x / d)).join(' − ')} = ${this._v(v / d)}.`, `La somme des fréquences est égale à ${pct ? '100 %' : '1'}.`, pct ? '%' : '');
    }
  },
  // Fréquence observée ou probabilité ?
  d7() {
    for (;;) {
      const m = this._p([2, 4, 5, 10]), N = this._p([20, 25, 40, 50]), k = Math.round(N / m) + this._p([-4, -3, -2, -1, 1, 2, 3, 4]), f = k / N, p = 1 / m, pr = Math.random() < 0.5; if (k < 2 || k * 2 === N || Math.abs(f - p) < 0.015 || Math.abs(1 - f - p) < 0.015) continue;
      const S = m === 2 ? { t: `On lance ${N} fois une pièce équilibrée. On obtient ${k} fois « pile ».`, p: 'Quelle est la probabilité d’obtenir « pile » au lancer suivant', f: 'Quelle est la fréquence de « pile »' } : { t: `Une roue a ${m} secteurs égaux, dont un gagnant. En ${N} tours, elle s’arrête ${k} fois sur ce secteur.`, p: 'Quelle est la probabilité de gagner au tour suivant', f: 'Quelle est la fréquence des tours gagnés' }, v = pr ? p : f;
      return this._num(`${S.t} ${pr ? S.p : S.f}, en écriture décimale ?`, v, [pr ? f : p, 1 - f, k / 10, k / 100, f + 0.1].filter(w => Math.abs(w - v) > 1e-9), pr ? `La probabilité ne dépend pas des résultats obtenus : 1 ÷ ${m} = ${this._v(p)}.` : `La fréquence se calcule avec les résultats obtenus : ${k} ÷ ${N} = ${this._v(f)}.`, pr ? 'Compte les issues possibles, pas les résultats obtenus.' : 'Utilise les résultats obtenus.');
    }
  },
  // De la fréquence à l'effectif
  e7() {
    for (;;) {
      const N = this._p([20, 25, 40, 50, 200]), k = this._int(2, N === 200 ? 60 : N - 3), p = 100 * k / N, f = k / N; if (p % 1 || k * 2 === N) continue;
      const t = this._p([`On lance ${N} fois une pièce. La fréquence de « face » est`, `On tire ${N} fois un jeton, en le remettant à chaque fois. La fréquence de « vert » est`, `On fait tourner ${N} fois une roue. La fréquence de « gagné » est`]), w = /« (.*?) »/.exec(t)[1]; if (/pièce/.test(t) && Math.abs(f - 0.5) > (N > 25 ? 0.1 : 0.2)) continue;   // résultats vraisemblables
      return this._num(`${t} ${Math.random() < 0.5 ? this._v(f) : `${p} %`}. Combien de fois a-t-on obtenu « ${w} » ?`, k, [N - k, p, p / 10, k + 2, k + 5].filter(x => x !== k), `On multiplie le nombre total par la fréquence : ${N} × ${this._v(f)} = ${k}.`, `Calcule cette part de ${N}.`);
    }
  }
});
for (const kind of ['a', 'b', 'c', 'd', 'e'].flatMap(l => [4, 5, 6, 7].map(n => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 2, cat: 'proba', make() { return ProbaKit.question(kind); } });
