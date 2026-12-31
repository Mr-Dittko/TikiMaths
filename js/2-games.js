/* ===== 2 · DATA JEUX : générateurs de jeux pédagogiques (coloriage magique, tableau à débloquer). Aucun DOM. ===== */
const Games = {
  // Images à collectionner (tableaux à débloquer). Remplaçables : déposer le fichier dans assets/collection/ et changer src.
  PICTURES: [
    { id: 'lagon', title: 'Le lagon au coucher du soleil', src: 'assets/collection/lagon.svg', alt: 'Un lagon turquoise au coucher du soleil, avec un cocotier et une île au loin' },
    { id: 'tortue', title: 'La tortue de mer', src: 'assets/collection/tortue.svg', alt: 'Une tortue de mer qui nage dans l’eau claire' },
    { id: 'pirogue', title: 'La pirogue à balancier', src: 'assets/collection/pirogue.svg', alt: 'Une pirogue à balancier sur l’océan, voile gonflée par le vent' }
  ],

  _pick(a, rng = Math.random) { return a[Math.floor(rng() * a.length)]; },
  _shuffle(a, rng = Math.random) { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
  _r2(x) { return Math.round(x * 100) / 100; },

  tipOf(p, n) { return CoefKit.tipOf(p, n); },   // astuce de calcul mental (définie dans 2-coef.js)

  // Tous les calculs (distincts) dont le résultat est v. tier : 0 facile, 1 moyen, 2 difficile (hausse / baisse)
  calcsFor(v) {
    const C = CONFIG.GAMES, out = [], f = CoefKit.f, EASY = [10, 20, 25, 50];
    for (const p of C.PCTS_OF) {
      const n = v * 100 / p;
      if (Number.isInteger(n) && n >= C.N_MIN && n <= C.N_MAX && n !== v) out.push({ kind: 'of', p, n, prompt: `${p} % de ${n}`, val: v, tier: EASY.includes(p) ? 0 : 1, tip: this.tipOf(p, n), explain: `${p} % de ${n} = ${p}/100 × ${n} = ${v}.` });
    }
    for (const p of C.PCTS_EVOL) {
      const nu = v / (1 + p / 100), nd = v / (1 - p / 100);
      if (Number.isInteger(nu) && nu >= C.N_MIN && nu <= C.N_MAX) out.push({ kind: 'up', p, n: nu, prompt: `${nu} augmenté de ${p} %`, val: v, tier: 2, tip: `Calcule d’abord ${p} % de ${nu} : ${nu * p / 100}. Puis ${nu} + ${nu * p / 100} = ${v}.`, explain: `Coefficient 1 + ${p}/100 = ${f(1 + p / 100)} ; ${nu} × ${f(1 + p / 100)} = ${v}.` });
      if (Number.isInteger(nd) && nd >= C.N_MIN && nd <= C.N_MAX) out.push({ kind: 'down', p, n: nd, prompt: `${nd} diminué de ${p} %`, val: v, tier: 2, tip: `Calcule d’abord ${p} % de ${nd} : ${nd * p / 100}. Puis ${nd} − ${nd * p / 100} = ${v}.`, explain: `Coefficient 1 − ${p}/100 = ${f(1 - p / 100)} ; ${nd} × ${f(1 - p / 100)} = ${v}.` });
    }
    return out;
  },

  // Faux résultats plausibles (erreurs classiques) : jamais le bon, tous positifs et distincts
  wrongsFor(c, rng = Math.random) {
    const { kind, p, n, val: v } = c, part = n * p / 100, r = x => this._r2(x);
    let typed = kind === 'of' ? [n * (100 - p) / 100, v * 10, v / 10, n / p]
      : kind === 'up' ? [n + p, part, n - part, v * 10] : [n - p, part, n + part, v / 10];
    const near = [v + 2, v - 2, v + 5, v - 5, v + 10, v - 10, v + 1, v - 1];
    const ok = x => Number.isFinite(x) && x > 0 && r(x) !== v;
    const out = []; for (const x of [...this._shuffle(typed.filter(ok), rng).slice(0, 2), ...this._shuffle(near.filter(ok), rng), ...typed.filter(ok)]) { if (ok(x) && !out.includes(r(x))) out.push(r(x)); if (out.length === 3) break; }
    return out;
  },
  choicesFor(c, rng = Math.random) {
    const f = CoefKit.f, all = this._shuffle([c.val, ...this.wrongsFor(c, rng)], rng);
    return { choices: all.map(f), answerIndex: all.indexOf(c.val) };
  },

  // --- Tableau à débloquer : image découpée en pièces de puzzle irrégulières (cellules de Voronoï) ---
  _clip(poly, a, b) {   // garde la partie du polygone plus proche de a que de b
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], side = p => (p[0] - mx) * dx + (p[1] - my) * dy;
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], sp = side(p), sq = side(q);
      if (sp <= 0) out.push(p);
      if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) { const t = sp / (sp - sq); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
    }
    return out;
  },
  puzzleShape(rng = Math.random) {
    const C = CONFIG.GAMES, seeds = [];
    for (let r = 0; r < C.PUZZLE_ROWS; r++) for (let c = 0; c < C.PUZZLE_COLS; c++)
      seeds.push([(c + 0.5 + (rng() - 0.5) * 2 * C.PUZZLE_JITTER) / C.PUZZLE_COLS, (r + 0.5 + (rng() - 0.5) * 2 * C.PUZZLE_JITTER) / C.PUZZLE_ROWS]);
    return seeds.map((s, i) => {
      let poly = [[0, 0], [1, 0], [1, 1], [0, 1]];
      seeds.forEach((o, j) => { if (j !== i && poly.length) poly = this._clip(poly, s, o); });
      return { seed: s, poly };
    });
  },
  puzzle(rng = Math.random, pictureId) {
    const C = CONFIG.GAMES, pic = this.PICTURES.find(p => p.id === pictureId) || this._pick(this.PICTURES, rng);
    const shape = this.puzzleShape(rng), n = shape.length, used = new Set(), perValue = {}, pool = this._shuffle(CONFIG.GAMES.COLOR_VALUES.flatMap(v => this.calcsFor(v)), rng);
    const pieces = shape.map((sh, i) => {
      const target = i < C.PUZZLE_TIERS[0] ? 0 : i < C.PUZZLE_TIERS[1] ? 1 : 2;
      const free = pool.filter(c => !used.has(c.prompt) && (perValue[c.val] || 0) < 2), best = Math.min(...free.map(c => Math.abs(c.tier - target)));
      const k = this._pick(free.filter(c => Math.abs(c.tier - target) === best), rng);
      used.add(k.prompt); perValue[k.val] = (perValue[k.val] || 0) + 1;
      return { ...sh, ...k, ...this.choicesFor(k, rng) };
    });
    return { picture: pic, pieces };
  },
  // --- « Le voyageur s'est trompé » : un calcul de soldes de Noël en étapes, dont une est fausse ---
  // Contextes du voyageur : une situation d'achat, un prénom, des objets, un lieu (varier les histoires)
  VOYAGEUR_CTX: [
    { ic: '🎄', who: 'Mako', intro: 'Mako fait les soldes de Noël.', shop: 'une boutique de Noël', items: ['un casque audio', 'une console portable', 'un sapin lumineux', 'une paire de baskets', 'un coffret de jeux', 'un blouson', 'une enceinte', 'un grand puzzle'] },
    { ic: '☀️', who: 'Lina', intro: 'Lina fait les soldes d’été.', shop: 'une boutique de plage', items: ['un maillot de bain', 'une planche de surf', 'des lunettes de soleil', 'un ventilateur', 'une paire de tongs', 'un parasol'] },
    { ic: '🎒', who: 'Noa', intro: 'C’est la rentrée : Noa prépare ses affaires.', shop: 'une papeterie', items: ['un cartable', 'une calculatrice', 'une trousse', 'un agenda', 'un lot de cahiers', 'une règle graduée'] },
    { ic: '⚽', who: 'Teva', intro: 'Teva équipe son club de sport.', shop: 'un magasin de sport', items: ['un ballon', 'une paire de crampons', 'un maillot', 'un sac de sport', 'une raquette'] },
    { ic: '🎂', who: 'Hina', intro: 'Hina cherche un cadeau d’anniversaire.', shop: 'un magasin de jeux', items: ['un jeu de société', 'un casque audio', 'une enceinte', 'un coffret de peinture', 'un grand puzzle'] }
  ],
  VOYAGEUR_KINDS: ['solde-plus', 'solde-signe', 'solde-remise', 'double', 'initial'],
  _eur(v) { return CoefKit.f(this._r2(v)) + ' €'; },
  // 4 propositions : la bonne + 3 fausses plausibles (toutes positives, distinctes) ; renvoie { choices, answerIndex }
  _opts(right, decoys, avoid, rng) {
    const set = [right], bad = new Set([right, ...avoid].map(x => this._r2(x)));
    const add = x => { x = this._r2(x); if (x > 0 && !bad.has(x) && set.length < 4) { set.push(x); bad.add(x); } };
    decoys.forEach(add);
    for (const k of [10, 5, 20, 2, 1, 30, 50, 100]) { add(right + k); add(right - k); if (set.length >= 4) break; }
    const all = this._shuffle(set, rng);
    return { choices: all.map(v => this._eur(v)), answerIndex: all.indexOf(right) };
  },
  // 4 propositions de correction (textes) : la bonne + 3 fausses distinctes
  _txt(right, decoys, avoid, rng) {
    const out = [right], bad = new Set([right, ...avoid]);
    for (const d of decoys) if (!bad.has(d) && out.length < 4) { out.push(d); bad.add(d); }
    const all = this._shuffle(out, rng);
    return { choices: all, answerIndex: all.indexOf(right) };
  },
  voyageur(rng = Math.random, kind) {
    const C = CONFIG.GAMES, k = kind || this._pick(this.VOYAGEUR_KINDS, rng), X = this._pick(this.VOYAGEUR_CTX, rng), item = this._pick(X.items, rng), who = X.who, E = v => this._eur(v), f = CoefKit.f;
    let b, p, r, fin, o;
    if (k.startsWith('solde')) {
      p = this._pick(k === 'solde-remise' ? C.VOYAGEUR_PCTS.filter(x => x !== 50) : C.VOYAGEUR_PCTS, rng); b = this._pick(C.VOYAGEUR_PRICES.filter(x => x !== 100), rng); r = b * p / 100; fin = b - r;   // (pas 100 € : la remise vaudrait le nombre de %, les propositions se confondraient)
      const story = `${X.ic} ${X.intro} ${item[0].toUpperCase() + item.slice(1)} coûte ${E(b)}, avec ${p} % de remise. Voici son calcul :`;
      const s1 = `Remise : ${p} % de ${b} € = ${b} × ${p}/100 = ${f(r)} €.`, tip = this.tipOf(p, b);
      const okStep2 = `Prix soldé : ${b} − ${f(r)} = ${f(fin)} €.`, fixP = 'Corrige l’étape 2 : laquelle est juste ?';
      if (k === 'solde-plus') { const w = `Prix soldé : ${b} + ${f(r)} = ${f(b + r)} €.`; return { kind: k, story, steps: [s1, w, `${who} paie ${E(b + r)}.`], wrong: 1, hint: 'Une remise fait-elle monter ou baisser le prix ? Regarde le signe.', fixPrompt: fixP, ...this._txt(okStep2, [`Prix soldé : ${b} − ${p} = ${f(b - p)} €.`, `Prix soldé : ${b} × ${f(r)} = ${f(b * r)} €.`, `Prix soldé : ${f(r)} €.`], [w], rng), why: `Une remise se soustrait : ${b} − ${f(r)} = ${f(fin)} €. ${who} doit donc payer ${E(fin)}.`, tip }; }
      if (k === 'solde-signe') { const w = `Prix soldé : ${b} − ${p} = ${f(b - p)} €.`; return { kind: k, story, steps: [s1, w, `${who} paie ${E(b - p)}.`], wrong: 1, hint: 'Regarde le nombre qu’on retire : est-ce bien la remise en euros ?', fixPrompt: fixP, ...this._txt(okStep2, [`Prix soldé : ${b} + ${f(r)} = ${f(b + r)} €.`, `Prix soldé : ${f(r)} €.`, `Prix soldé : ${b} × ${f(r)} = ${f(b * r)} €.`], [w], rng), why: `On retire la remise en euros (${f(r)} €), pas le nombre ${p} : ${b} − ${f(r)} = ${f(fin)} €. ${who} doit payer ${E(fin)}.`, tip }; }
      const w1 = `Remise : ${p} % de ${b} € = ${f(b - r)} €.`, ok1 = `Remise : ${p} % de ${b} € = ${b} × ${p}/100 = ${f(r)} €.`;
      return { kind: k, story, steps: [w1, `Prix soldé : ${b} − ${f(b - r)} = ${f(r)} €.`, `${who} paie ${E(r)}.`], wrong: 0, hint: `${p} % de ${b}, c’est ${p < 50 ? 'moins' : 'plus'} que la moitié de ${b}. Cette remise est-elle raisonnable ?`, fixPrompt: 'Corrige l’étape 1 : laquelle est juste ?', ...this._txt(ok1, [`Remise : ${p} % de ${b} € = ${p} €.`, `Remise : ${p} % de ${b} € = ${b} + ${p} = ${b + p} €.`, `Remise : ${p} % de ${b} € = ${f(r * 2)} €.`], [w1], rng), why: `${p} % de ${b} = ${f(r)} €. Le calcul de ${who} donne ${f(b - r)} €, c’est ${100 - p} % de ${b}. Le prix soldé est donc ${b} − ${f(r)} = ${f(fin)} €.`, tip };
    }
    if (k === 'double') {
      const pairs = [[20, 10], [50, 20], [10, 10], [20, 25], [50, 50], [25, 20]]; const [p1, p2] = this._pick(pairs, rng); b = this._pick([100, 200, 400], rng);
      fin = b * (100 - p1) * (100 - p2) / 10000; const sum = p1 + p2, wf = b * (100 - sum) / 100;
      if (Number.isInteger(fin) && wf !== fin) return { kind: k, story: `${X.ic} Dans ${X.shop}, ${item} à ${E(b)} subit deux remises : −${p1} %, puis −${p2} % sur le nouveau prix. Voici le calcul de ${who} :`,
        steps: [`Deux remises : ${p1} % et ${p2} %. J’additionne : ${sum} %.`, `Remise : ${sum} % de ${b} € = ${f(b * sum / 100)} €.`, `Prix final : ${b} − ${f(b * sum / 100)} = ${f(wf)} €.`], wrong: 0,
        hint: 'La 2e remise s’applique-t-elle au prix de départ, ou au prix déjà réduit ?', fixPrompt: 'Corrige l’étape 1 : laquelle est juste ?', ...this._txt(`Je les applique l’une après l’autre : × ${f((100 - p1) / 100)} puis × ${f((100 - p2) / 100)}.`, [`Je prends la plus grande : ${Math.max(p1, p2)} %.`, `Je les soustrais : ${Math.abs(p1 - p2)} %.`, `Je les multiplie : ${p1} × ${p2} = ${p1 * p2} %.`], [`Deux remises : ${p1} % et ${p2} %. J’additionne : ${sum} %.`], rng),
        why: `On applique les remises l’une après l’autre : ${b} × ${f((100 - p1) / 100)} = ${f(b * (100 - p1) / 100)}, puis on multiplie par ${f((100 - p2) / 100)} : ${f(b * (100 - p1) / 100)} × ${f((100 - p2) / 100)} = ${f(fin)} €. Deux remises ne s’additionnent pas.`, tip: `Coefficients : ${f((100 - p1) / 100)} × ${f((100 - p2) / 100)} = ${f((100 - p1) * (100 - p2) / 10000)}.` };
      return this.voyageur(rng, 'solde-plus');
    }
    for (let n = 0; n < 60; n++) {   // initial : prix soldé connu, on cherche le prix de départ
      p = this._pick([20, 25, 50], rng); const bb = this._pick([40, 60, 80, 100, 120, 160, 200], rng), s = bb * (100 - p) / 100, r2 = s * p / 100;
      if (!Number.isInteger(s) || !Number.isInteger(r2)) continue;
      return { kind: k, story: `${X.ic} ${item[0].toUpperCase() + item.slice(1)} est soldé à ${E(s)} après une remise de ${p} %. ${who} veut connaître le prix avant les soldes :`,
        steps: [`Le prix soldé est ${s} € après −${p} %.`, `Remise : ${p} % de ${s} € = ${f(r2)} €.`, `Prix de départ : ${s} + ${f(r2)} = ${f(s + r2)} €.`], wrong: 1,
        hint: `Les ${p} % de remise se calculent sur quel prix : le prix de départ ou le prix soldé ?`, fixPrompt: 'Corrige l’étape 2 : laquelle est juste ?', ...this._txt(`Le prix soldé représente ${100 - p} % du prix de départ : départ × ${f((100 - p) / 100)} = ${s} €.`, [`Le prix soldé représente ${p} % du prix de départ.`, `Le prix de départ représente ${100 - p} % du prix soldé.`, `La remise est de ${p} €, donc le départ vaut ${s} + ${p} €.`], [`Remise : ${p} % de ${s} € = ${f(r2)} €.`], rng),
        why: `La remise porte sur le prix de départ, pas sur ${s} €. Après −${p} %, on paie ${100 - p} % du prix : ${s} ÷ ${f((100 - p) / 100)} = ${bb} €.`, tip: p === 50 ? `50 % du prix = ${s} € : c’est la moitié, donc le prix de départ est le double : 2 × ${s} = ${bb}.` : p === 25 ? `75 % = 3 parts de 25 % : ${s} ÷ 3 = ${f(s / 3)} pour une part. Le tout, c’est 4 parts : 4 × ${f(s / 3)} = ${bb}.` : `80 % = 4 parts de 20 % : ${s} ÷ 4 = ${f(s / 4)} pour une part. Le tout, c’est 5 parts : 5 × ${f(s / 4)} = ${bb}.` };
    }
    return this.voyageur(rng, 'solde-plus');
  },
  voyageurSet(rng = Math.random, n = CONFIG.GAMES.VOYAGEUR_ROUNDS) {
    const kinds = this._shuffle(this.VOYAGEUR_KINDS, rng), out = [];
    for (let i = 0; i < n; i++) out.push(this.voyageur(rng, kinds[i % kinds.length]));
    return out;
  }
};
