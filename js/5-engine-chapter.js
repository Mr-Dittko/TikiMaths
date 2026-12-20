/* ===== 5 · ENGINE CHAPITRE : étapes d'un chapitre, texte à trous, saisie tolérante. ZÉRO DOM ===== */

// Réponse saisie : accepte virgule ou point, espaces (même « 1 000 »), unité facultative (« 12 % », « 12 € »)
const Answer = {
  parse(str) {
    if (typeof str !== 'string') return null;
    const t = str.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace('−', '-');
    const m = /^([-+]?\d+(?:\.\d+)?)(%|€|[a-zA-Z°²³\/]*)$/.exec(t);
    return m ? parseFloat(m[1]) : null;
  },
  matches(str, val) { const x = this.parse(str); return x !== null && Number.isFinite(val) && Math.abs(x - val) <= 1e-6 * Math.max(1, Math.abs(val)); }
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

  steps(id) {
    const c = CHAPTERS[id], r = this.rec(id);
    return [
      { key: 'cours', label: 'Cours', sub: `${c.course.filter(l => r.course[l.id]).length} / ${c.course.length} leçons`, done: c.course.every(l => l.optional || r.course[l.id]) },
      { key: 'manip', label: 'Manipuler', sub: `${c.manip.filter((_, i) => r.manip['m' + i]).length} / ${c.manip.length} activités`, done: c.manip.every((m, i) => m.optional || r.manip['m' + i]) },
      { key: 'resume', label: 'Résumé à compléter', sub: r.resume ? 'réussi' : 'à faire', done: r.resume },
      { key: 'guide', label: 'Exemples guidés', sub: `${c.guide.filter((_, i) => r.guide['g' + i]).length} / ${c.guide.length} réussis`, done: c.guide.every((_, i) => r.guide['g' + i]) },
      { key: 'train', label: 'S’entraîner', sub: 'séries libres', done: state.sessions.some(s => s.cat === c.skill) },
      { key: 'eval', label: 'Évaluation', sub: r.passDays.length ? `réussie ${r.passDays.length} jour${r.passDays.length > 1 ? 's' : ''} sur ${CONFIG.EVAL_PASS_DAYS}` : 'à passer', done: r.passDays.length >= CONFIG.EVAL_PASS_DAYS }
    ];
  },
  // 'new' | 'learning' | 'validated' | 'refresh'
  status(id, now = Date.now()) {
    const r = this.rec(id);
    if (r.passDays.length >= CONFIG.EVAL_PASS_DAYS) return now - r.lastPassT > CONFIG.CHAPTER_REFRESH_DAYS * 86400000 ? 'refresh' : 'validated';
    const started = r.resume || Object.values(r.course).some(Boolean) || r.evals.length || Object.values(r.lessons).some(Boolean) || Object.values(r.manip).some(Boolean) || Object.values(r.guide).some(Boolean);
    return started ? 'learning' : 'new';
  },
  STATUS_LABEL: { new: 'Nouveau', learning: 'En cours', validated: '✅ Validé', refresh: '↻ À rafraîchir' },

  markCourse(id, lid) { const r = this.rec(id), P = r.pos[lid]; r.course[lid] = true; if (P) P.at = 0; Storage.save(); },
  // Bilans à recopier au cahier : [{ lid, title, page, done }]
  cahiers(id) { const r = this.rec(id); return CHAPTERS[id].course.map((l, n) => ({ l, n, page: l.pages.findIndex(x => x.t === 'cahier') })).filter(x => x.page >= 0).map(x => ({ lid: x.l.id, num: x.n + 1, title: x.l.pages[x.page].title, page: x.page, done: !!r.cahier[x.l.id] })); },
  markCahier(id, lid) { this.rec(id).cahier[lid] = true; Storage.save(); },
  // Position dans une leçon : at = page en cours (reprise), max = page la plus avancée atteinte (les pages avant sont « passées »)
  pos(id, lid) { return this.rec(id).pos[lid] || { at: 0, max: 0 }; },
  visit(id, lid, i) { const r = this.rec(id), o = r.pos[lid] || { at: 0, max: 0 }; r.pos[lid] = { at: i, max: Math.max(o.max, i) }; Storage.save(); },
  passed(id, lid, i) { return !!this.rec(id).course[lid] || i < this.pos(id, lid).max; },
  markLesson(id, kind) { this.rec(id).lessons[kind] = true; Storage.save(); },
  markManip(id, i) { this.rec(id).manip['m' + i] = true; Storage.save(); },
  markResume(id) { this.rec(id).resume = true; Storage.save(); },
  markGuide(id, i) { this.rec(id).guide['g' + i] = true; Storage.save(); },

  // Une question à partir d'une description : { mk, op } (Carnet de méthodes), { gen, d } (modèle tiré) ou { g: [diff, index] } (modèle précis)
  // La question garde sa description (`ref`) : elle permet de la « repasser » avec d'autres nombres.
  make(spec) {
    const G = ExerciseGenerators; let q;
    if (spec.coef) { q = CoefKit.question(spec.coef); q.ref = { coef: spec.coef }; }
    else if (spec.mk) { q = MethodKit.question(spec.mk, spec.op, 'pct'); q.ref = { mk: spec.mk, op: spec.op || null }; }
    else { const m = spec.g || G.pickModel(spec.gen, spec.d); q = G.fromModel(m[0], m[1]); q.ref = { g: m }; }
    return q;
  },
  // Extrait un exemple expliqué en étapes (une phrase = une étape)
  explainSteps(text) { return String(text).split(/(?<=[.!?])\s+(?=[^\s])/).map(s => s.trim()).filter(Boolean); }
};
