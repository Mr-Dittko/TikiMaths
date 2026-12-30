/* ==========================================================================
   [2. DATA - MÉTHODES : PROBABILITÉS]
   Fiche « Probabilités en schémas » + schémas (jetons, barre des cas).
   Étend MethodKit (js/2-methods.js). Schémas : frac (cas favorables ÷ possibles), compl (contraire),
   or (A ou B : on additionne), tree (deux lancers : on compte les cas). Aucun DOM.
   ========================================================================== */
METHODS.proba = {
  id: 'proba', icon: '🎲', name: 'Probabilités en schémas', tagline: 'Voir les chances avant de calculer',
  hooks: [
    'Tu veux voir les chances sur un schéma ?',
    'Je te montre comment compter les chances sur un schéma ?',
    'Une astuce pour VOIR une probabilité avant de la calculer ?'
  ],
  lessons: { conv: 'Une chance sur 5 = 20 %', frac: 'Cas favorables ÷ cas possibles', compl: 'L’événement contraire', or: '« A ou B » : on additionne', tree: 'Deux lancers : compter les cas' },
  recap: [
    'Tous les cas possibles = la <strong>barre entière</strong> = <strong>100 %</strong>.',
    'Probabilité = <strong>cas favorables ÷ cas possibles</strong>. Au tableau : cas possibles ↔ <strong>100 %</strong>, on trouve le coefficient (× 5…) et on l’applique aux cas favorables.',
    'Le <strong>contraire</strong> : 100 % − la probabilité de l’événement.',
    '<strong>A ou B</strong> (jamais en même temps) : on <strong>additionne</strong> les parts.',
    '<strong>Deux lancers</strong> d’une pièce : le deuxième lancer <strong>double</strong> le nombre de cas.'
  ]
};

Object.assign(MethodKit, {
  PROBA_KINDS: ['frac', 'compl', 'or', 'tree', 'conv'],

  // --- Schémas (undefined si les nombres ne s'y prêtent pas) ---
  conv(fav, tot) { const f = this.frac(fav, tot); return f ? { ...f, k: 'conv' } : undefined; },
  frac(fav, tot) { return (tot >= 2 && ((tot <= 25 && 100 % tot === 0) || tot === 40 || tot === 50) && fav >= 1 && fav < tot) ? { m: 'proba', k: 'frac', fav, tot } : undefined; },
  compl(p) { return (Number.isInteger(p) && p >= 1 && p <= 99) ? { m: 'proba', k: 'compl', p } : undefined; },
  or(a, b) { return (a >= 1 && b >= 1 && a + b < 100) ? { m: 'proba', k: 'or', a, b } : undefined; },
  tree(n) { return (Number.isInteger(n) && n === 2) ? { m: 'proba', k: 'tree', n } : undefined; },

  probaAnswer(s) { return (s.k === 'frac' || s.k === 'conv') ? (s.fav * 100) / s.tot : s.k === 'compl' ? 100 - s.p : s.k === 'or' ? s.a + s.b : 2 ** s.n; },

  // Barres : grille de jetons (cols) ou segments proportionnels (segs)
  _grid(tot, label, lit, top) {
    const cols = tot <= 5 ? tot : tot <= 10 ? 5 : (tot === 20 || tot >= 40) ? 10 : 5;
    return { ...this._bar(tot, label, lit, top), cols };
  },
  _segs(list, lit, top) { return { segs: list, n: list.length, labels: list.map(x => x.label), lit, top }; },

  probaSteps(s) {
    const S = this._s.bind(this);
    if (s.k === 'frac') {
      const u = 100 / s.tot, val = s.fav * u, fr = x => String(x).replace('.', ',');
      const T = (bottomR, ops, lit) => ({ n: 4, labels: [`${s.tot}`, `${s.fav}`, '100 %', bottomR], lit, top: '', table: { labels: ['cas', 'chances'], c: 2, vertical: true, vops: ops } });
      return [
        { say: `Les <strong>${s.tot} cas possibles</strong> sont tous égaux : ensemble, ils font <strong>100 %</strong>. Pour passer de la ligne « cas » à la ligne « chances » (${s.tot} → 100), par combien multiplier ? 100 ÷ ${s.tot} = <strong>${fr(u)}</strong>.`, bars: [T('?', [`× ?`, ''], [])], act: { type: 'btn', label: '🧮 Trouver le coefficient', calc: { static: `${s.tot} × ${fr(u)} = 100` } } },
        { say: `Dans la colonne de droite, on fait <strong>la même opération</strong> pour passer de la ligne « cas » à la ligne « chances » : ${s.fav} × ${fr(u)}. Touche la case à remplir.`, bars: [T('?', [`× ${fr(u)}`, `× ${fr(u)}`], [])], act: { type: 'tap', need: 1, ok: [3], unit: 'case', calc: { pre: `${s.fav} `, term: `× ${fr(u)}`, done: ` = ${fr(val)}` } } },
        { say: `${s.fav} × ${fr(u)} = <strong>${fr(val)} %</strong>. ${s.fav} cas favorable${S(s.fav)} sur ${s.tot} possibles : c’est un tableau de proportionnalité, comme pour les vitesses.`, bars: [T(`${fr(val)} %`, [`× ${fr(u)}`, `× ${fr(u)}`], [3])], act: { type: 'end' } }
      ];
    }
    if (s.k === 'conv') {
      const u = 100 / s.tot, val = s.fav * u, many = s.fav > 6, fr = x => String(x).replace('.', ','), conv = s.k === 'conv';
      const cut = { say: conv
          ? `« ${s.fav} chance${S(s.fav)} sur ${s.tot} » veut dire : ${s.tot} cas possibles, tous égaux. La barre entière (<strong>100 %</strong>) représente tous les cas : on la coupe en <strong>${s.tot} parts égales</strong>, une par cas. Coupe-la !`
          : `Il y a <strong>${s.tot} cas possibles</strong>, tous aussi probables. La barre entière (<strong>100 %</strong>) les représente tous : on la coupe en <strong>${s.tot} parts égales</strong>, une par cas. Coupe-la !`,
        bars: [this._bar(1, '', 0, '100 %')],
        act: { type: 'cut', ok: s.tot, u, choices: this.cutChoices(s.tot), hint: `Il y a ${s.tot} cas possibles : il faut ${s.tot} parts égales, une par cas`, why: `${s.tot} cas = ${s.tot} parts. Chaque part vaut 100 ÷ ${s.tot} = ${fr(u)} %.` } };
      return [
        cut,
        { say: `Chaque part vaut <strong>${fr(u)} %</strong> (100 ÷ ${s.tot}). Contrôle : ${s.tot} × ${fr(u)} = 100. ${many ? 'Colorie' : 'Touche'} ${this._the(s.fav)} ${conv ? 'qui représente' + (s.fav > 1 ? 'nt' : '') : 'correspondant aux cas favorables'}.`, bars: [this._grid(s.tot, `${fr(u)}`, 0, `1 jeton = ${fr(u)} %`)], act: many ? { type: 'btn', label: `🎯 Colorier les ${s.fav} cas favorables`, calc: { static: `${s.fav} cas favorables sur ${s.tot}` } } : { type: 'tap', need: s.fav, unit: 'jeton', calc: { term: `${fr(u)} %`, done: ` = ${fr(val)} %` } } },
        { say: `${s.fav} × ${fr(u)} % = <strong>${fr(val)} %</strong>. ${conv ? `${s.fav} chance${S(s.fav)} sur ${s.tot} = ${s.fav}/${s.tot} = ${fr(val)} %.` : `C’est ${s.fav} cas favorable${S(s.fav)} sur ${s.tot} possibles.`}`, bars: [this._grid(s.tot, `${fr(u)}`, s.fav, `${fr(val)} %`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'compl') {
      const q = 100 - s.p, seg = (l2, lit, top) => this._segs([{ w: s.p, label: `${s.p} %` }, { w: q, label: l2 }], lit, top);
      return [
        { say: `Toute la barre = <strong>100 %</strong> des cas possibles. L’événement de départ en prend <strong>${s.p} %</strong> : touche-le.`, bars: [seg('?', [], '100 % des cas')], act: { type: 'tap', need: 1, ok: [0], calc: { pre: '100 % − ', term: `${s.p} %`, done: ` = ${100 - s.p} %` } } },
        { say: `Le <strong>contraire</strong>, c’est tout le reste de la barre. Les deux parties font ensemble 100 %, donc il reste 100 − ${s.p}.`, bars: [seg('?', [0], '100 % des cas')], act: { type: 'btn', label: '🧮 Calculer le reste', calc: { static: `100 − ${s.p} = ?` } } },
        { say: `100 − ${s.p} = <strong>${q} %</strong>. Probabilité du contraire = 100 % − probabilité de l’événement.`, bars: [seg(`${q} %`, [1], `contraire : ${q} %`)], act: { type: 'end' } }
      ];
    }
    if (s.k === 'or') {
      const rest = 100 - s.a - s.b, sum = s.a + s.b, seg = (lit, top) => this._segs([{ w: s.a, label: `${s.a} %` }, { w: s.b, label: `${s.b} %` }, { w: rest, label: 'autres' }], lit, top);
      return [
        { say: `Voici la barre des cas (100 %) : une partie pour chaque événement, <strong>sans chevauchement</strong> (ils n’arrivent jamais en même temps). Touche les <strong>2 parties</strong> qui nous intéressent.`, bars: [seg([], '100 % des cas')], act: { type: 'tap', need: 2, ok: [0, 1], calc: { terms: [`${s.a} %`, `${s.b} %`], done: ` = ${sum} %` } } },
        { say: `« A <strong>ou</strong> B » : on colle les deux parties, donc on <strong>additionne</strong> ${s.a} + ${s.b}.`, bars: [seg([0, 1], 'A ou B')], act: { type: 'btn', label: '➕ Additionner', calc: { static: `${s.a} % + ${s.b} % = ?` } } },
        { say: `${s.a} % + ${s.b} % = <strong>${sum} %</strong>.`, bars: [seg([0, 1], `A ou B : ${sum} %`)], act: { type: 'end' } }
      ];
    }
    const grid = (labels, lit, top) => ({ n: labels.length, labels, lit, top, cols: labels.length }), four = ['PP', 'PF', 'FP', 'FF'];
    return [
      { say: `Un lancer : 2 cas (<strong>P</strong>ile, <strong>F</strong>ace). Avec un 2e lancer, <strong>chaque cas se dédouble</strong> : touche les 2 cas.`, bars: [grid(['P', 'F'], [], '1 lancer')], act: { type: 'tap', need: 2, unit: 'cas', calc: { term: '2', done: ' = 4 cas' } } },
      { say: '2 × 2 = <strong>4 cas</strong> : PP, PF, FP, FF. PF et FP sont deux cas différents.', bars: [grid(four, [], '2 lancers')], act: { type: 'btn', label: '✅ Voir le résultat', calc: { static: '2 × 2 = 4 cas' } } },
      { say: 'Il y a <strong>4</strong> cas différents.', bars: [grid(four, [0, 1, 2, 3], '4 cas')], act: { type: 'end' } }
    ];
  },

  // Aide de l'atelier : 'full' = schéma terminé ; 'half' = schéma de départ
  // (jamais le résultat affiché : la légende vient de l'étape 2)
  probaScaffold(s, level) {
    const st = this.probaSteps(s);
    if (s.k === 'frac') return level === 'full' ? st[1].bars[0] : st[0].bars[0];
    if (level !== 'full') return s.k === 'conv' ? st[1].bars[0] : st[0].bars[0];
    return s.k === 'compl' || s.k === 'or' || s.k === 'tree' ? st[1].bars[0] : { ...st[2].bars[0], top: st[1].bars[0].top };
  },

  // --- Questions ---
  probaBuild(kind) {
    const E = ExerciseGenerators, pick = a => E._pick(a);
    if (kind === 'frac') {
      const tot = pick([10, 20, 25]), fav = E._randInt(2, tot - 3), u = 100 / tot, val = fav * u;
      const prompt = pick([`Un sac contient ${fav} billes rouges sur ${tot}. Probabilité d’en tirer une rouge ?`, `Sur ${tot} cartes, ${fav} sont brillantes. Probabilité d’en tirer une brillante ?`, `Un sac contient ${tot} jetons dont ${fav} dorés. Probabilité de tirer un jeton doré ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `${tot} cas possibles = 100 %, donc 1 cas = ${u} %. ${fav} cas favorables : ${fav} × ${u} = ${val} %.`, schema: { m: 'proba', k: 'frac', fav, tot }, wrongs: [val + 10, val - 10, val + 5, fav, 100 - val], diff: 'medium' };
    }
    if (kind === 'conv') {
      const tot = pick([2, 4, 5, 10, 20, 25]), fav = E._randInt(1, Math.min(tot - 1, 4)), u = 100 / tot, val = fav * u;
      const prompt = pick([`Une carte a ${fav} chance${fav > 1 ? 's' : ''} sur ${tot} d’être brillante. Quel pourcentage de chances cela fait-il ?`, `Dans un sac, ${fav} chance${fav > 1 ? 's' : ''} sur ${tot} de tirer une bille bleue. Cela fait quel pourcentage ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `${tot} cas possibles = 100 %, donc 1 cas = 100 ÷ ${tot} = ${u} %. ${fav} cas : ${fav} × ${u} = ${val} %. Donc ${fav}/${tot} = ${val} %.`, schema: { m: 'proba', k: 'conv', fav, tot }, wrongs: [val + 10, val - 10, tot, fav * tot, val + 5, val * 2].filter(x => x > 0 && x !== val), diff: 'easy' };
    }
    if (kind === 'compl') {
      const p = pick([15, 20, 25, 30, 35, 40, 60, 65, 70, 75, 80]), val = 100 - p;
      const prompt = pick([`Une mutation a ${p} % de risque d’échouer. Probabilité de réussir ?`, `À la campagne, il pleut avec ${p} % de chances. Probabilité qu’il ne pleuve pas ?`]);
      return { prompt, val, unit: '%', cat: 'proba', explain: `La barre fait 100 % : le contraire de ${p} %, c’est 100 − ${p} = ${val} %.`, schema: { m: 'proba', k: 'compl', p }, wrongs: [p, val + 10, val - 10, val + 5], diff: 'medium' };
    }
    if (kind === 'or') {
      const a = E._randInt(8, 24), b = E._randInt(3, 14), val = a + b;
      return { prompt: `Une carte a ${a} % de chances d’être rare et ${b} % de chances d’être très rare. Probabilité d’avoir une carte rare OU très rare ?`, val, unit: '%', cat: 'proba', explain: `Ils ne peuvent pas arriver ensemble : on colle les deux parts, ${a} + ${b} = ${val} %.`, schema: { m: 'proba', k: 'or', a, b }, wrongs: [Math.abs(a - b), val + 5, val - 5, 100 - val], diff: 'hard' };
    }
    if (kind === 'tree') {
      const n = 2, val = 4, prompt = pick(['On lance une pièce 2 fois de suite. Combien de résultats différents existe-t-il, en tenant compte de l’ordre ?', 'On lance une pièce de 1 €, puis une pièce de 2 €. Combien de résultats différents peut-on obtenir ?', 'Une salle a deux lampes. Chacune est allumée ou éteinte. Combien de cas différents y a-t-il ?']);
      return { prompt, val, cat: 'proba', explain: 'À chaque fois, il y a 2 possibilités : 2 × 2 = 4 cas.', schema: { m: 'proba', k: 'tree', n }, wrongs: [2, 3, 6, 8], diff: 'hard' };
    }
  }
});
