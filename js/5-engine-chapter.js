/* ===== 5 · ENGINE CHAPITRE : étapes d'un chapitre, texte à trous, saisie tolérante. ZÉRO DOM ===== */

// Réponse saisie : accepte virgule ou point, espaces (même « 1 000 »), unité facultative (« 12 % », « 12 € »)
const Answer = {
  parse(str) {
    if (typeof str !== 'string') return null;
    const t = str.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace('−', '-');
    const m = /^([-+]?\d+(?:\.\d+)?)(%|€|[a-zA-Z°²³\/]*)$/.exec(t);
    return m ? parseFloat(m[1]) : null;
  },
  matches(str, val) { const x = this.parse(str); return x !== null && Number.isFinite(val) && Math.abs(x - val) <= 1e-6 * Math.max(1, Math.abs(val)); },
  // Fraction écrite dans des cases : values { w, n, d } (textes) ; spec { t: 'frac' | 'mixed', w, n, d, simplest }.
  // Renvoie { err } (case vide ou mal remplie) ou { ok, note }. Une fraction égale est acceptée, sauf si on demande de simplifier.
  // spec.signed : la réponse peut être négative (spec.n < 0) ; values.s vaut « − » quand la touche moins est enfoncée.
  frac(values, spec) {
    const int = v => (/^\s*\d{1,4}\s*$/.test(String(v == null ? '' : v)) ? Number(v) : null), mixed = spec.t === 'mixed';
    const w = mixed ? int(values.w) : 0, d = int(values.d), sg = spec.signed && values.s === '−' ? -1 : 1;
    let n = int(values.n);
    if (w === null || n === null || d === null) return { err: 'Écris un nombre entier dans chaque case.' };
    if (d === 0) return { err: 'Le dénominateur ne peut pas être 0.' };
    n *= sg;
    const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), same = n * spec.d === spec.n * d, simpler = n !== 0 && gcd(n, d) > 1;
    const g = gcd(spec.n, spec.d), better = `Tu peux aussi écrire ${mixed ? spec.w + ' + ' : ''}${spec.n < 0 ? '−' : ''}${Math.abs(spec.n) / g}/${spec.d / g}.`;   // forme la plus simple
    if (mixed) {
      if (w === spec.w && same) return { ok: true, note: simpler ? better : '' };
      return { ok: false, note: (w * d + n) * spec.d === (spec.w * spec.d + spec.n) * d ? 'La valeur est juste, mais la fraction doit être inférieure à 1.' : '' };
    }
    if (spec.simplest) { const ok = n === spec.n && d === spec.d; return { ok, note: !ok && same ? 'La fraction est égale, mais on peut encore la simplifier.' : '' }; }
    return { ok: same, note: same && simpler ? better : '' };
  }
};

// Texte à trous : template = paragraphes avec {{id}} ; blanks = { id: { answer } } ; distract = mots en trop
const Cloze = {
  segments(par) {
    const out = [], re = /\{\{(\w+)\}\}/g; let last = 0, m;
    while ((m = re.exec(par))) { if (m.index > last) out.push({ t: 'text', html: par.slice(last, m.index) }); out.push({ t: 'blank', id: m[1] }); last = re.lastIndex; }
    if (last < par.length) out.push({ t: 'text', html: par.slice(last) });
    return out;
  },
  // Banque de mots (une pastille par bonne réponse + les intrus), mélangée
  bank(res, rng = Math.random) {
    const words = [...Object.values(res.blanks).map(b => b.answer), ...(res.distract || [])];
    return words.map((word, id) => ({ id, word })).sort(() => rng() - 0.5);
  },
  check(res, placed) {
    const ok = {};
    for (const id of Object.keys(res.blanks)) ok[id] = !!(placed[id] && placed[id].word === res.blanks[id].answer);
    return { ok, all: Object.values(ok).every(Boolean) };
  }
};

const Chapters = {
  rec(id) { return state.chapters[id]; },

  open(id) { if (state.lastChapter !== id) { state.lastChapter = id; Storage.save(); } },

  steps(id) {
    const c = CHAPTERS[id], r = this.rec(id);
    return [
      { key: 'cours', label: 'Cours', sub: `${c.course.filter(l => r.course[l.id]).length} / ${c.course.length} leçons`, done: c.course.every(l => l.optional || r.course[l.id]) },
      { key: 'train', label: 'S’entraîner', sub: c.manip.length ? 'séries et jeux' : 'séries d’exercices', done: state.sessions.some(s => s.cat === c.skill) },
      { key: 'eval', label: 'Évaluation', sub: r.passDays.length ? `réussie ${r.passDays.length} jour${r.passDays.length > 1 ? 's' : ''} sur ${CONFIG.EVAL_PASS_DAYS}` : 'à passer', done: r.passDays.length >= CONFIG.EVAL_PASS_DAYS }
    ].filter(s => s.key !== 'eval' || c.eval.length);   // chapitre en cours d’écriture : pas encore d’évaluation
  },
  mastered(id) { const r = this.rec(id); return r.passDays.length >= CONFIG.EVAL_PASS_DAYS && r.best >= CONFIG.EVAL_TOP_PCT; },
  // 'new' | 'learning' | 'validated' | 'refresh'
  status(id, now = Date.now()) {
    const r = this.rec(id);
    if (r.passDays.length >= CONFIG.EVAL_PASS_DAYS) return now - r.lastPassT > CONFIG.CHAPTER_REFRESH_DAYS * 86400000 ? 'refresh' : 'validated';
    const started = Object.values(r.course).some(Boolean) || r.evals.length || Object.values(r.lessons).some(Boolean) || Object.values(r.manip).some(Boolean);
    return started ? 'learning' : 'new';
  },
  STATUS_LABEL: { new: 'Nouveau', learning: 'En cours', validated: '✅ Validé', refresh: '↻ À rafraîchir' },

  markCourse(id, lid) { const r = this.rec(id), P = r.pos[lid]; r.course[lid] = true; if (P) P.at = 0; const x = CONFIG.METHODS.EXTRA[id], star = !!(x && x.lid === lid && state.methods[id] && !state.methods[id].exp); if (star) state.methods[id].exp = true; Storage.save(); return star; },   // vrai si une étoile de méthode vient d'être gagnée
  // Bilans à recopier au cahier : [{ lid, level, num, title, page, done }]
  cahiers(id) { const r = this.rec(id); return CHAPTERS[id].course.map((l, n) => ({ l, n, page: l.pages.findIndex(x => x.t === 'cahier') })).filter(x => x.page >= 0).map(x => ({ lid: x.l.id, level: x.l.level, num: x.n + 1, title: x.l.pages[x.page].title, page: x.page, done: !!r.cahier[x.l.id] })); },
  // Fiche mémo d'un chapitre, réduite aux leçons terminées : { done, total, pages: [{ title, html }] } (une page par partie non vide)
  memo(id) {
    const r = this.rec(id).course, P = CHAPTERS[id].course.filter(L => !L.level).flatMap(L => L.pages).filter(p => p.parts && /^Fiche mémo/.test(p.title));
    const pages = P.map(p => ({ title: p.title.replace(/^Fiche mémo — /, ''), html: p.parts.filter(x => r[x.lid]).map(x => x.html).join('<br>') })).filter(p => p.html), lids = [...new Set(P.flatMap(p => p.parts.map(x => x.lid)))];
    return { done: lids.filter(l => r[l]).length, total: lids.length, pages };
  },
  markCahier(id, lid) { this.rec(id).cahier[lid] = true; Storage.save(); },
  // Position dans une leçon : at = page en cours (reprise), max = page la plus avancée atteinte (les pages avant sont « passées »)
  pos(id, lid) { return this.rec(id).pos[lid] || { at: 0, max: 0 }; },
  visit(id, lid, i) { const r = this.rec(id), o = r.pos[lid] || { at: 0, max: 0 }; r.pos[lid] = { at: i, max: Math.max(o.max, i) }; Storage.save(); },
  passed(id, lid, i) { return !!this.rec(id).course[lid] || i < this.pos(id, lid).max; },
  markLesson(id, kind) { this.rec(id).lessons[kind] = true; Storage.save(); },
  markManip(id, i) { this.rec(id).manip['m' + i] = true; Storage.save(); },

  // Une question à partir d'une description : { mk, op } (Carnet de méthodes), { gen, d } (modèle tiré) ou { g: [diff, index] } (modèle précis)
  // La question garde sa description (`ref`) : elle permet de la « repasser » avec d'autres nombres.
  // who : personnage dont l'énoncé prend le décor (jamais gardé dans `ref`)
  make(spec, who) {
    const G = ExerciseGenerators; let q;
    if (spec.story) q = Stories.question(spec.story);
    else if (spec.rel) { const k = Array.isArray(spec.rel) ? G._pick(spec.rel) : spec.rel; q = RelKit.tied(k, spec.o); q.ref = { rel: k, o: spec.o }; }
    else if (spec.prop) { const k = Array.isArray(spec.prop) ? G._pick(spec.prop) : spec.prop; q = PropKit.question(k, HeroDecor.dress('prop', k, spec.o, who)); q.ref = spec.o ? { prop: k, o: spec.o } : { prop: k }; }   // une liste : un modèle au hasard
    else if (spec.lit) { q = LitKit.question(spec.lit, spec.o); q.ref = { lit: spec.lit, o: spec.o }; }
    else if (spec.eq) { const k = Array.isArray(spec.eq) ? G._pick(spec.eq) : spec.eq; q = EqKit.question(k, spec.o); q.ref = spec.o ? { eq: k, o: spec.o } : { eq: k }; }
    else if (spec.pyth) { const k = Array.isArray(spec.pyth) ? G._pick(spec.pyth) : spec.pyth; q = PythKit.question(k, spec.o); q.ref = spec.o ? { pyth: k, o: spec.o } : { pyth: k }; }
    else if (spec.thal) { const k = Array.isArray(spec.thal) ? G._pick(spec.thal) : spec.thal; q = ThalKit.question(k); q.ref = { thal: k }; }
    else if (spec.puis) { const k = Array.isArray(spec.puis) ? G._pick(spec.puis) : spec.puis; q = PuisKit.question(k); q.ref = { puis: k }; }
    else if (spec.trig) { const k = Array.isArray(spec.trig) ? G._pick(spec.trig) : spec.trig; q = TrigKit.question(k, spec.o); q.ref = { trig: k }; }
    else if (spec.stat) { const k = Array.isArray(spec.stat) ? G._pick(spec.stat) : spec.stat; q = StatKit.question(k, spec.o); q.ref = { stat: k }; }
    else if (spec.proba) { const k = Array.isArray(spec.proba) ? G._pick(spec.proba) : spec.proba; q = ProbaKit.question(k, spec.o); q.ref = { proba: k }; }
    else if (spec.fonc) { const k = Array.isArray(spec.fonc) ? G._pick(spec.fonc) : spec.fonc; q = FoncKit.question(k, spec.o); q.ref = { fonc: k }; }
    else if (spec.aire) { const k = Array.isArray(spec.aire) ? G._pick(spec.aire) : spec.aire; q = AireKit.question(k, spec.o); q.ref = { aire: k }; }
    else if (spec.ang) { const k = Array.isArray(spec.ang) ? G._pick(spec.ang) : spec.ang; q = AngKit.question(k, spec.o); q.ref = { ang: k }; }
    else if (spec.sym) { const k = Array.isArray(spec.sym) ? G._pick(spec.sym) : spec.sym; q = SymKit.question(k, spec.o); q.ref = { sym: k }; }
    else if (spec.algo) { const k = Array.isArray(spec.algo) ? G._pick(spec.algo) : spec.algo; q = AlgoKit.question(k, spec.o); q.ref = { algo: k }; }
    else if (spec.div) { const k = Array.isArray(spec.div) ? G._pick(spec.div) : spec.div; q = DivKit.question(k, spec.o); q.ref = { div: k }; }
    else if (spec.frac) { q = FracKit.question(spec.frac, spec.o); q.ref = spec.o ? { frac: spec.frac, o: spec.o } : { frac: spec.frac }; }
    else if (spec.coef) { const k = Array.isArray(spec.coef) ? G._pick(spec.coef) : spec.coef; q = CoefKit.question(k, HeroDecor.dress('coef', k, spec.o, who)); q.ref = spec.o ? { coef: k, o: spec.o } : { coef: k }; }
    else if (spec.mk) { q = MethodKit.question(spec.mk, spec.op, 'pct'); q.ref = { mk: spec.mk, op: spec.op || null }; }
    else { const m = spec.g || G.pickModel(spec.gen, spec.d); q = G.fromModel(m[0], m[1]); q.ref = { g: m }; }
    return q;
  },
  // Modèles de l’évaluation pour la classe de l’élève (un chapitre sans `evalByGrade` a la même pour tous)
  evalSpecs(id, grade = state.settings.grade) { const c = CHAPTERS[id]; return (c.evalByGrade && c.evalByGrade[Math.min(grade, c.evalTop || 4)]) || c.eval; },
  // Niveau minimal d'une leçon (1 = 6e … 4 = 3e) d'après son étiquette « 4e-3e » ; sans étiquette : 6e
  minGrade(L) { const i = CONFIG.GRADE_LABELS.indexOf(L.level); return i < 0 ? 1 : i + 1; },
  // Place d'une leçon pour un élève de classe g : -1 rappel (niveau inférieur), 0 son niveau (ou bilan sans niveau), 1 à venir
  relOf(L, g) { if (!L.level) return 0; const m = this.minGrade(L); return m < g ? -1 : m === g ? 0 : 1; },
  // Onglets du cours selon la classe : Rappels (niveau inférieur), Mon niveau (fiche mémo comprise), À venir (niveau supérieur).
  // { label, rel, list: leçons ordinaires, steps: étapes ou null (peu de leçons = liste), brevet: étape ou null, memo: leçons sans classe }
  courseTabs(id, g) {
    const all = CHAPTERS[id].course, B = BREVET[id] || [], defs = COURSE_STEPS[id] || {};
    return [['Rappels', -1], ['Mon niveau', 0], ['À venir', 1]].map(([label, rel]) => {
      const mine = all.filter(L => this.relOf(L, g) === rel), dated = mine.filter(L => L.level), list = dated.filter(L => !B.includes(L.id)), exam = dated.filter(L => B.includes(L.id)), levels = [...new Set(list.map(L => L.level))];
      const one = lv => { const ls = list.filter(L => L.level === lv); return [{ key: lv, name: ls.length === 1 ? ls[0].title : `Leçons de ${lv}`, level: lv, ls }]; };
      const steps = dated.length < CONFIG.COURSE_STEPS_FROM ? null : levels.flatMap(lv => (defs[lv] ? defs[lv].map(([name, ids], i) => ({ key: `${lv}-${i + 1}`, name, level: lv, ls: ids.map(x => all.find(L => L.id === x)) })) : one(lv)));
      return { label, rel, list, steps, brevet: exam.length ? { key: 'brevet', name: 'Brevet', level: exam[0].level, ls: exam } : null, memo: mine.filter(L => !L.level) };
    }).filter(t => t.list.length || t.brevet || t.memo.length);
  },
  // Étapes que l'élève peut ouvrir, et celle d'une leçon (null : leçon affichée directement dans la liste ou seule dans son étape)
  courseSteps(id, g) { return this.courseTabs(id, g).flatMap(t => [...(t.steps || []), ...(t.brevet ? [t.brevet] : [])]); },
  stepOf(id, lid, g) { return this.courseSteps(id, g).find(s => s.ls.length > 1 && s.ls.some(L => L.id === lid)) || null; },
  // Descriptions de questions d'une leçon (celles de ses pages « À toi », ou `serie` si la page a un énoncé fixe), sans doublon
  lessonSpecs(L) { const seen = new Set(), out = []; for (const p of L.pages) if (p.t === 'try' && p.spec) { const s = p.serie || p.spec, k = JSON.stringify(s); if (!seen.has(k)) { seen.add(k); out.push(s); } } return out; },
  // Leçon à revoir pour une question (d'après sa description `ref`) : { id: chapitre, L: leçon } ou null
  lessonOf(ref) {
    const KIT = { frac: 'frac', prop: 'prop', rel: 'rel', lit: 'lit', eq: 'eq', pyth: 'pyth', thal: 'thales', puis: 'puis', trig: 'trig', fonc: 'fonc', stat: 'stat', proba: 'proba', aire: 'aire', div: 'div', ang: 'ang', sym: 'sym', algo: 'algo', coef: 'pct', mk: 'pct' }, keys = s => Object.keys(KIT).filter(k => s && s[k]).flatMap(k => [].concat(s[k]).map(v => `${k}:${v}${s.op ? ':' + s.op : ''}`));
    if (ref && ref.story) { const s = Stories.INFO[ref.story]; return s ? { id: s.ch, L: CHAPTERS[s.ch].course.find(x => x.id === s.les[0]) } : null; }
    const key = keys(ref)[0];
    if (!key) return null;
    const id = KIT[key.split(':')[0]], c = CHAPTERS[id], fixed = c.revise && c.revise[key];
    const lid = Array.isArray(fixed) ? fixed[((ref.o && ref.o.k) || 1) - 1] : fixed;
    const L = lid ? c.course.find(x => x.id === lid) : c.course.find(x => this.lessonSpecs(x).some(s => keys(s).includes(key)));
    return L ? { id, L } : null;
  },
  // Questions du test « Je connais déjà » : celles des exercices de la leçon, sinon celles de son quiz (à une seule réponse). [] = pas de quoi tester
  placement(id, lid, n = CONFIG.PLACEMENT_QUESTIONS) {
    const L = CHAPTERS[id].course.find(l => l.id === lid);
    let qs = this.series(id, [lid], n);
    qs.forEach(q => { delete q.input; });   // test rapide : 4 choix
    if (qs.length < n) {
      const all = L.pages.filter(p => p.t === 'quiz' && p.title !== 'Rappel').flatMap(p => p.qs).filter(q => q.p && !Array.isArray(q.a));
      qs = all.sort(() => Math.random() - 0.5).slice(0, n).map(it => { const order = it.c.map((_, i) => i).sort(() => Math.random() - 0.5); return { prompt: it.p, choices: order.map(i => it.c[i]), answerIndex: order.indexOf(it.a), explain: it.e, figure: it.fig || null, calc: it.calc ?? (Calc.long(it.e) ? 'std' : false) }; });
    }
    return qs.length < n ? [] : qs;
  },
  // Leçons proposées dans le menu des séries (celles qui ont des exercices)
  seriesLessons(id) { return CHAPTERS[id].course.filter(L => this.lessonSpecs(L).length); },
  // Série de n questions tirées des leçons choisies (tour à tour, sans doublon d'énoncé)
  // story : un mini-problème de ces leçons peut remplacer une question (un au plus par série, js/2-stories.js)
  series(id, lids, n = CONFIG.SESSION_LENGTH, { story = false } = {}) {
    const specs = CHAPTERS[id].course.filter(L => lids.includes(L.id)).flatMap(L => this.lessonSpecs(L));
    if (!specs.length) return [];
    const out = [], seen = new Set(); let tales = story ? Stories.of(id, lids) : [];
    for (let k = 0, guard = 0; out.length < n && guard < n * 12; k++, guard++) {
      const tale = tales.length && Math.random() < CONFIG.HERO_SHARE; if (tale) { out.push(this.make({ story: ExerciseGenerators._pick(tales) })); tales = []; continue; }
      const q = this.make(specs[k % specs.length], Math.random() < CONFIG.HERO_SHARE ? state.hero.id : '');
      const sig = ExerciseGenerators._sig(q); if (!seen.has(sig)) { seen.add(sig); if (q.answer) q.input = true; out.push(q); }   // série du chapitre : la fraction s’écrit
    }
    return out;
  },
  // Extrait un exemple expliqué en étapes (une phrase = une étape)
  explainSteps(text) { return String(text).split(/(?<=[.!?])\s+(?=[^\s])/).map(s => s.trim()).filter(Boolean); }
};
