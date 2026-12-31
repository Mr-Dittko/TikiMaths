/* ==========================================================================
   [2. DATA - EXERCICES]
   Générateurs procéduraux (calcul, pourcentages, probabilités).
   Chaque modèle de question a un niveau de classe minimum (1=6e … 4=3e) et une
   catégorie (calcul | pourcentage | proba | stats | propor) utilisée par le bilan enseignant.
   Résultats toujours entiers, 4 choix distincts, explication en français.
   ========================================================================== */
const ExerciseGenerators = {
  cats: null,   // compétences autorisées (tableau de clés de SKILLS) ou null = toutes ; choisies par l'élève
  methodReview: null,   // crochet : fonction renvoyant un rappel de méthode ou null (posée par 5-engine-methods.js)
  grade: 4, // 4 = tous les modèles (valeur par défaut) ; réglable par l'enseignant
  REVIEW_CHANCE: 0.25, // part de questions déjà ratées qui reviennent (répétition espacée)

  // --- Anti-répétition commune à TOUTES les questions du jeu ---
  // Mémoire des dernières questions posées : sauvegardée dans state.recentQ (CONFIG.RECENT_MEMORY), donc valable après rechargement.
  _mem: [],
  _recentList() { return (typeof state !== 'undefined' && state && Array.isArray(state.recentQ)) ? state.recentQ : this._mem; },
  _remember(q) { const r = this._recentList(); r.push(q.key); while (r.length > CONFIG.RECENT_MEMORY) r.shift(); return q; },
  _isRecent(key) { return this._recentList().includes(key); },
  _cooled(h) { return !h.lastSeen || Date.now() - h.lastSeen > CONFIG.REVIEW_GAP_SEC * 1000; },   // pas revue depuis assez longtemps
  // « Sac » de variantes : toutes les variantes d'une question passent avant qu'une revienne, jamais la même deux fois de suite
  _bags: {}, _lastKind: {},
  nextVariant(scope, kinds) {
    let bag = (this._bags[scope] || []).filter(k => kinds.includes(k));
    if (!bag.length) {
      bag = [...kinds].sort(() => Math.random() - 0.5);
      if (bag.length > 1 && bag[bag.length - 1] === this._lastKind[scope]) bag.unshift(bag.pop());
    }
    const k = bag.pop();
    this._bags[scope] = bag; this._lastKind[scope] = k;
    return k;
  },
  // 3 mauvaises réponses « de même forme » que la bonne : si la bonne a une virgule, au moins 2 pièges en ont aussi (sinon la seule valeur
  // décimale se devine sans calculer) ; si la bonne est entière, aucun piège décimal. Complète avec right ± pas.
  _balancedWrongs(right, wrongs, step = 10, max = Infinity) {
    const r1 = x => Math.round(x * 10) / 10, isInt = x => Number.isInteger(x), ok = v => Number.isFinite(v) && v >= 0 && v <= max && v !== right;
    const cand = [...new Set(wrongs.map(r1))].filter(ok), w = [];
    const add = v => { v = r1(v); if (ok(v) && !w.includes(v) && w.length < 3) w.push(v); };
    if (isInt(right)) {
      cand.filter(isInt).forEach(add);
      const st = Math.max(1, Math.round(step));
      for (let k = 1; w.length < 3 && k < 50; k++) { add(right + st * k); add(right - st * k); }
    } else {
      const dec = cand.filter(v => !isInt(v)), ints = cand.filter(isInt);
      dec.slice(0, 2).forEach(add);
      for (let k = 1; w.length < 2 && k < 50; k++) { add(right + 0.1 * k); add(right - 0.1 * k); }
      ints.slice(0, 1).forEach(add);
      dec.slice(2).forEach(add);
      for (let k = 1; w.length < 3 && k < 50; k++) { add(right + 0.1 * k); add(right - 0.1 * k); }
    }
    return w;
  },
  // 3 mauvaises réponses dont le rang varie : la bonne réponse n'est pas toujours la 2e plus grande. errs = vraies erreurs (prioritaires), fill = valeurs voisines
  _spread(right, errs, fill = [], max = Infinity) {
    const r = x => Math.round(x * 1000) / 1000, ok = v => Number.isFinite(v) && v > 0 && v <= max && Math.abs(v - right) > 1e-9, mix = a => a.sort(() => Math.random() - 0.5);
    const E = mix([...new Set(errs.map(r))].filter(ok)), F = [...new Set(fill.map(r))].filter(v => ok(v) && !E.includes(v)), side = f => [...E.filter(f), ...F.filter(f)], lo = side(v => v < right), hi = side(v => v > right), n = f => E.filter(f).length, eLo = n(v => v < right), eHi = n(v => v > right);
    const can = [0, 1, 2, 3].filter(k => k <= lo.length && 3 - k <= hi.length), good = can.filter(k => Math.min(k, eLo) + Math.min(3 - k, eHi) >= Math.min(2, E.length)), some = can.filter(k => Math.min(k, eLo) + Math.min(3 - k, eHi) >= Math.min(1, E.length)), k = this._pick(good.length && Math.random() < 0.6 ? good : some.length ? some : can);
    return [...lo.slice(0, k), ...hi.slice(0, 3 - k)];
  },
  // 4 choix numériques distincts (bonne réponse + 3 pièges de même forme, voir _balancedWrongs), mélangés
  _numChoices(right, wrongs, fmt = v => String(v), step = 10, max = Infinity) {
    const w = this._balancedWrongs(right, wrongs, step, max);
    const all = [right, ...w];
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    return { choices: all.map(fmt), answerIndex: all.indexOf(right) };
  },

  // Méthode du Carnet liée à une question (si elle a un schéma) : { method, schema }
  _method(raw) { return raw.schema ? { method: raw.schema.m || 'pct', schema: raw.schema } : {}; },
  // Dessin qui fait partie de l'énoncé (demi-droite, segment) : gardé avec la question, et dans sa clé (l'énoncé seul ne la distingue pas)
  _figure(raw) { return raw.figure ? { figure: raw.figure } : {}; },
  _sig(raw) { return raw.figure ? raw.prompt + JSON.stringify(raw.figure) : raw.prompt + (raw.sig || ''); },

  _randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  _pick(arr) {
    return arr[this._randInt(0, arr.length - 1)];
  },

  _buildChoices(correctVal, unit, deltas) {
    const set = new Set([correctVal]);
    const pool = [...deltas].sort(() => Math.random() - 0.5);
    for (const d of pool) {
      const candidate = correctVal + d;
      if (candidate > 0 && !set.has(candidate)) set.add(candidate);
      if (set.size === 4) break;
    }
    let guard = 1;
    while (set.size < 4) {
      const fallback = correctVal + guard * 5;
      if (!set.has(fallback)) set.add(fallback);
      guard++;
    }
    const arr = Array.from(set).sort(() => Math.random() - 0.5);
    const suffix = unit === '%' ? ' %' : unit || '';
    return {
      choices: arr.map(v => `${v}${suffix}`),
      answerIndex: arr.indexOf(correctVal)
    };
  },

  // --- Modèles de questions : { grade, cat, make() -> {prompt, val, unit?, explain, deltas} } ---
  KINDS: {
    easy: [
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(14, 58), b = g._randInt(12, 39);
        return { prompt: `Calcul rapide : ${a} + ${b} = ?`, val: a + b, explain: `${a} + ${b} = ${a + b}.${Utils.mentalAdd(a, b)}`, deltas: [-10, -2, -1, 1, 2, 10] };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(45, 95), b = g._randInt(12, 38);
        return { prompt: `Calcul rapide : ${a} − ${b} = ?`, val: a - b, explain: `${a} − ${b} = ${a - b}.${Utils.mentalSub(a, b)}`, deltas: [-10, -3, -1, 1, 3, 10] };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(4, 9), b = g._randInt(4, 9);
        return { prompt: `Table de multiplication : ${a} × ${b} = ?`, val: a * b, explain: `${a} × ${b} = ${a * b}.`, deltas: [-a, -2, 2, a, -b, b] };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const half = g._randInt(14, 48);
        return { prompt: `Quelle est la moitié de ${half * 2} ?`, val: half, explain: `La moitié de ${half * 2} est ${half * 2} ÷ 2 = ${half}.`, deltas: [-4, -2, -1, 1, 2, 4] };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(12, 79);
        return { prompt: `Calcule ${a} × 10 :`, val: a * 10, explain: `Multiplier par 10 décale d'un rang : ${a} × 10 = ${a * 10}.`, deltas: [-100, -10, 10, 100, -a, a] };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(11, 89);
        return { prompt: `Combien manque-t-il à ${a} pour arriver à 100 ?`, val: 100 - a, explain: `100 − ${a} = ${100 - a}.${Utils.mentalComp(a)}`, deltas: [-10, -5, -1, 1, 5, 10] };
      } }
    ],
    medium: [
      { grade: 2, cat: 'pourcentage', make(g) {
        const pct = g._pick([10, 20, 25, 50, 75]), base = g._pick([40, 60, 80, 120, 160, 200, 240]);
        const val = (pct * base) / 100;
        return { prompt: `Calcule ${pct} % de ${base} € :`, val, explain: `${pct} % de ${base} = (${pct} × ${base}) ÷ 100 = ${val}.${Utils.mentalPct(pct, base)}`, deltas: [-15, -10, -5, 5, 10, 20], schema: MethodKit.part(pct, base, 'of') };
      } },
      { grade: 1, cat: 'calcul', make(g) {
        const a = g._randInt(11, 19), b = g._randInt(4, 8);
        return { prompt: `Une machine produit ${a} pièces par seconde pendant ${b} s. Total ?`, val: a * b, explain: `${a} × ${b} = ${a * b} pièces.`, deltas: [-a, -4, 4, a, -10, 10] };
      } },
      { grade: 1, cat: 'proba', make(g) {
        const total = g._pick([10, 20, 25]), fav = g._randInt(2, total - 3);
        const val = Math.round((fav / total) * 100);
        return { prompt: `Un sac contient ${fav} billes rouges sur ${total} au total. Probabilité de tirer une bille rouge ?`, val, unit: '%', explain: `${fav} ÷ ${total} = ${val}%.${Utils.mentalToPct(fav, total)}`, deltas: [-15, -10, -5, 5, 10, 15], schema: MethodKit.frac(fav, total) };
      } },
      { grade: 3, cat: 'pourcentage', make(g) {
        const base = g._pick([50, 80, 100, 120, 200]), pct = g._pick([10, 25, 50]);
        const add = (base * pct) / 100;
        return { prompt: `Une bonne récolte ajoute +${pct} % à une production de ${base} kg. Nouvelle production ?`, val: base + add, explain: `${pct} % de ${base} = ${add}, donc ${base} + ${add} = ${base + add}.`, deltas: [-20, -10, -5, 5, 10, 20], schema: MethodKit.part(pct, base, 'plus') };
      } },
      { grade: 2, cat: 'pourcentage', make(g) {
        const [num, den, val] = g._pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [1, 10, 10], [3, 10, 30], [4, 5, 80]]);
        return { prompt: `Écris la fraction ${num}/${den} en pourcentage :`, val, unit: '%', explain: (num > 1 ? `1/${den} = ${100 / den}/100, donc ` : '') + `${num}/${den} = ${val}/100, soit ${val} %.`, deltas: [-15, -10, -5, 5, 10, 15] };
      } },
      { grade: 3, cat: 'pourcentage', make(g) {
        const price = g._pick([40, 50, 80, 100, 200]), pct = g._pick([10, 20, 25, 50]);
        const val = price - (price * pct) / 100;
        return { prompt: `Un jeu coûte ${price} €, mais il est en promotion à −${pct} %. Nouveau prix ?`, val, explain: `${pct} % de ${price} = ${(price * pct) / 100}, donc ${price} − ${(price * pct) / 100} = ${val}.`, deltas: [-20, -10, -5, 5, 10, 20], schema: MethodKit.part(pct, price, 'minus') };
      } },
      { grade: 4, cat: 'pourcentage', make(g) {
        const pct = g._pick([20, 25, 40, 50]), total = g._pick([60, 80, 100, 120, 150, 200]);
        const part = (pct * total) / 100;
        return { prompt: `${pct} % d'une somme d'argent vaut ${part} €. Combien vaut la somme entière (100 %) ?`, val: total, explain: `${pct} % valent ${part} €, donc 1 % vaut ${String(part / pct).replace('.', ',')} € et 100 % valent ${total} €.${Utils.mentalWhole(pct, part)}`, deltas: [-40, -20, -10, 10, 20, 40], schema: MethodKit.whole(pct, part) };
      } },
      { grade: 3, cat: 'proba', make(g) {
        const epic = g._randInt(8, 24), leg = g._randInt(3, 14);
        return { prompt: `Une carte a ${epic}% de chances d'être rare et ${leg}% de chances d'être très rare. Probabilité d'avoir une carte rare OU très rare ?`, val: epic + leg, unit: '%', explain: `Événements incompatibles : ${epic}% + ${leg}% = ${epic + leg}%.`, deltas: [-8, -4, -2, 2, 4, 8], schema: MethodKit.or(epic, leg) };
      } },
      { grade: 4, cat: 'proba', make(g) {   // pièce puis roue : on compte les résultats possibles
        const n = g._pick([3, 4, 5, 6, 8, 9, 10, 12]);
        return { prompt: `On lance une pièce, puis on fait tourner une roue à ${n} secteurs numérotés de 1 à ${n}. Combien de résultats différents peut-on obtenir ?`, val: 2 * n, explain: `Avec « pile », il y a ${n} résultats. Avec « face », il y en a encore ${n} : 2 × ${n} = ${2 * n}.`, deltas: [2, -2, 1, 4, 6] };
      } },
      { grade: 3, cat: 'pourcentage', make(g) {
        const [pct, base, val] = g._pick([[15, 200, 30], [35, 120, 42], [12, 250, 30], [30, 140, 42], [45, 80, 36], [15, 160, 24]]);
        return { prompt: `Combien font ${pct} % de ${base} ?`, val, explain: `${pct} % de ${base} = (${pct} × ${base}) ÷ 100 = ${val}.${Utils.mentalPct(pct, base)}`, deltas: [-12, -6, -3, 3, 6, 12] };
      } },
      { grade: 2, cat: 'proba', make(g) {
        const [r, b, v] = g._pick([[3, 5, 2], [2, 6, 2], [4, 4, 2], [1, 7, 2], [5, 3, 2]]);
        const total = r + b + v, val = Math.round(((total - r) / total) * 100);
        return { prompt: `Un sac contient ${r} billes rouges, ${b} bleues et ${v} vertes. Probabilité de NE PAS tirer une rouge ?`, val, unit: '%', explain: `Billes non rouges : ${b} + ${v} = ${b + v} sur ${total}. ${b + v} ÷ ${total} = ${val}%.`, deltas: [-20, -10, -5, 5, 10, 15], schema: MethodKit.frac(total - r, total) };
      } }
    ],
    hard: [   // raisonnement en plusieurs étapes (les modèles à un seul pas sont en Moyen) ; d'autres dans 2-exercises-plus.js et 2-exercises-hard.js
      { grade: 4, cat: 'pourcentage', make(g) {
        const base = g._pick([100, 200, 300, 400]), pct = g._pick([10, 20, 50]);
        const up = base + (base * pct) / 100, val = up - (up * pct) / 100;
        return { prompt: `Une production de ${base} augmente de ${pct} %, puis diminue de ${pct} %. Quelle est la production finale ?`, val, explain: `Après la hausse : ${base} + ${up - base} = ${up}. Après la baisse : ${up} − ${up - val} = ${val}. On n'est pas revenu à ${base} : les ${pct} % ne portent pas sur le même nombre !`, deltas: [-10, -5, 5, 10, 20, 30], schema: MethodKit.chain(base, pct) };
      } },
    ]
  },

  _byGrade(diff) {
    const list = this.KINDS[diff].filter(k => k.grade <= this.grade);
    // Compétences choisies par l'élève (this.cats) : si définies, on ne tire que dans celles-ci
    if (this.cats && this.cats.length) {
      const centered = list.filter(k => this.cats.includes(k.cat));
      if (centered.length > 0) return centered;
    }
    return list.length > 0 ? list : this.KINDS[diff];
  },

  // Génère une question ; peut rejouer une question déjà ratée du même niveau (répétition espacée)
  generate(diff, history) {
    if (history && Math.random() < this.REVIEW_CHANCE) {
      const missed = history.filter(h => h.wrongCount > 0 && h.question && h.question.difficulty === diff && !this._isRecent(h.key) && this._cooled(h));
      if (missed.length > 0) {
        return this._remember({ ...this._pick(missed).question, isReview: true });
      }
    }
    const letter = { easy: 'E', medium: 'M', hard: 'H' }[diff];
    let out = null;
    for (let i = 0; i < 6; i++) {   // quelques essais pour ne pas retomber sur une question récente
      const kind = this._pick(this._byGrade(diff));
      const q = kind.make(this);
      const { choices, answerIndex } = (q.choices ? q : this._buildChoices(q.val, q.unit, q.deltas));
      out = { key: `${letter}:${this._sig(q)}`, difficulty: diff, cat: kind.cat, prompt: q.prompt, choices, answerIndex, explain: q.explain, isReview: false, val: q.val, unit: q.unit, model: [diff, this.KINDS[diff].indexOf(kind)], ...this._method(q), ...this._figure(q) };
      if (!this._isRecent(out.key)) break;
    }
    return this._remember(out);
  },

  // Nouvelle question à partir d'un modèle précis (autres nombres) : sert à « repasser » une évaluation
  fromModel(diff, i) {
    const kind = this.KINDS[diff] && this.KINDS[diff][i];
    if (!kind) return this.generate(diff);
    const letter = { easy: 'E', medium: 'M', hard: 'H' }[diff];
    let out = null;
    for (let t = 0; t < 6; t++) {
      const q = kind.make(this), { choices, answerIndex } = (q.choices ? q : this._buildChoices(q.val, q.unit, q.deltas));
      out = { key: `${letter}:${this._sig(q)}`, difficulty: diff, cat: kind.cat, prompt: q.prompt, choices, answerIndex, explain: q.explain, isReview: false, val: q.val, unit: q.unit, model: [diff, i], ...this._method(q), ...this._figure(q) };
      if (!this._isRecent(out.key)) break;
    }
    return this._remember(out);
  },
  // Choisit un modèle d'une compétence et d'un niveau de difficulté (en respectant la classe si possible) : [diff, index] ou null
  pickModel(cat, diff) {
    const all = this.KINDS[diff].map((k, i) => ({ k, i })).filter(x => x.k.cat === cat);
    const ok = all.filter(x => x.k.grade <= this.grade);
    const list = ok.length ? ok : all;
    return list.length ? [diff, this._pick(list).i] : null;
  },

  // Question d'une catégorie précise 
  forCat(cat, avoid) {
    const pool = [];
    for (const diff of ['easy', 'medium', 'hard']) {
      for (const k of this.KINDS[diff]) if (k.cat === cat && k.grade <= this.grade) pool.push({ k, diff });
    }
    if (pool.length === 0) { // aucune question à ce niveau : on ignore le palier plutôt que de changer de compétence
      for (const diff of ['easy', 'medium', 'hard']) for (const k of this.KINDS[diff]) if (k.cat === cat) pool.push({ k, diff });
    }
    if (pool.length === 0) return this.generate('medium');
    let q = null;
    for (let i = 0; i < 6; i++) {
      const { k, diff } = this._pick(pool);
      const raw = k.make(this);
      const { choices, answerIndex } = (raw.choices ? raw : this._buildChoices(raw.val, raw.unit, raw.deltas));
      q = { key: `${{ easy: 'E', medium: 'M', hard: 'H' }[diff]}:${this._sig(raw)}`, difficulty: diff, cat, prompt: raw.prompt, choices, answerIndex, explain: raw.explain, isReview: false, val: raw.val, unit: raw.unit, model: [diff, this.KINDS[diff].indexOf(k)], ...this._method(raw), ...this._figure(raw) };
      if ((!avoid || !avoid.includes(q.prompt)) && !this._isRecent(q.key)) break;
    }
    return this._remember(q);
  },

  easy(history) { return this.generate('easy', history); },
  medium(history) { return this.generate('medium', history); },
  hard(history) { return this.generate('hard', history); },

  // FLASH-QUIZ (répétition espacée) : une fois sur deux environ, une question déjà vue et ratée (les plus ratées, puis les plus anciennes) ;
  // sinon une question neuve. Jamais une des dernières questions posées, pour ne pas tourner en boucle sur la même.
  flashcard(history) {
    const mr = this.methodReview ? this.methodReview() : null;   // rappel espacé d'une méthode du Carnet (dosé)
    if (mr) return mr;
    if (history && history.length > 0 && Math.random() < CONFIG.FLASH_REVIEW_CHANCE) {
      const due = history.filter(h => h.question && h.question.auto && !this._isRecent(h.key) && this._cooled(h))   // seulement des automatismes : jamais une question de réflexion sous chrono
        .sort((a, b) => ((b.wrongCount - b.correctCount) - (a.wrongCount - a.correctCount)) || (a.lastSeen - b.lastSeen));
      if (due.length > 0) return this._remember({ ...this._pick(due.slice(0, 4)).question, isReview: true });
    }
    return this.auto();
  }
};
