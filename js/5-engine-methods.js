/* ==========================================================================
   [5. ENGINE - MÉTHODES]
   Carnet de méthodes : étoiles (★ leçon, ★ atelier, ★ maîtrise), offres dosées après une erreur,
   rappels espacés. Aucune récompense : on renvoie des faits, l'écran félicite. ZÉRO DOM.
   ========================================================================== */
const MethodEngine = {
  _methodSeen: {},   // méthodes déjà proposées pendant cette session (une offre par méthode et par session)
  _mm(id) { return state.methods && state.methods[id]; },

  methodStars(id) { const m = this._mm(id); return m ? (m.lesson ? 1 : 0) + (m.workshop ? 1 : 0) + (m.gold ? 1 : 0) + (CONFIG.METHODS.EXTRA[id] && m.exp ? 1 : 0) : 0; },
  methodTotalStars() { return Object.keys(METHODS).reduce((n, id) => n + this.methodStars(id), 0); },
  methodMaxStars() { return Object.keys(METHODS).length * 3 + Object.keys(CONFIG.METHODS.EXTRA).length; },

  // Bilan par type de leçon (schéma) : sert au bilan enseignant et à la maîtrise des leçons 
  _countKind(m, question, ok) {
    const kd = question.schema && question.schema.k, c = kd ? (m.kinds[kd] || (m.kinds[kd] = { ok: 0, total: 0 })) : null;
    if (c) { c.total++; if (ok) c.ok++; }
  },

  // Une question de l'atelier compte pour la maîtrise de sa leçon (mais pas pour la fenêtre de l'étoile d'or)
  recordLessonResult(question, ok) {
    const m = this._mm(question.method);
    if (m) this._countKind(m, question, ok);
  },

  // Une leçon est maîtrisée avec assez de bonnes réponses ET un taux de réussite suffisant
  lessonMastered(id, k) {
    const E = CONFIG.METHODS, c = (this._mm(id) && this._mm(id).kinds[k]) || { ok: 0, total: 0 };
    return c.ok >= E.LESSON_OK && c.ok * 100 >= c.total * E.LESSON_PCT;
  },

  // Résultat d'une question liée à une méthode (appelé par recordQuestionResult) : fenêtre glissante pour l'étoile d'or
  recordMethodResult(question, ok) {
    const m = this._mm(question.method);
    if (!m) return;
    const W = CONFIG.METHODS.GOLD_WINDOW;
    m.recent.push(ok ? 1 : 0);
    while (m.recent.length > W) m.recent.shift();
    if (!ok) m.wrong++;
    this._countKind(m, question, ok);
    if (!m.gold && m.recent.length >= W && m.recent.reduce((a, b) => a + b, 0) >= CONFIG.METHODS.GOLD_CORRECT) {
      m.gold = true;   // ★ or gagnée
    }
  },

  // Propose-t-on la méthode après cette erreur ? 'full' (1re fois : plein écran) | 'bubble' (ensuite, une fois par session) | null
  methodOffer(question) {
    const m = question && question.schema ? this._mm(question.method) : null;
    if (!m || m.lesson || Date.now() < m.snooze || this._methodSeen[question.method]) return null;
    this._methodSeen[question.method] = true;
    return m.offers === 0 ? 'full' : 'bubble';
  },

  // Réponse à l'offre : « Passer » deux fois de suite = on se tait 24 h
  methodOfferAnswer(id, accepted) {
    const m = this._mm(id);
    if (!m) return;
    m.offers++;
    if (accepted) m.accepted++; else m.declined++;
    m.passes = accepted ? 0 : m.passes + 1;
    if (m.passes >= CONFIG.METHODS.SNOOZE_AFTER_PASSES) { m.snooze = Date.now() + CONFIG.METHODS.SNOOZE_HOURS * 3600000; m.passes = 0; }
  },

  // Leçon terminée (offre ou Carnet) : ★ bronze la première fois
  completeMethodLesson(id) {
    const m = this._mm(id);
    if (!m) return false;
    const fresh = !m.lesson;
    m.lesson = true;
    m.lessons++;
    m.passes = 0;
        return fresh;
  },

  // --- Erreurs commises en plein combat : on attend la fin de la série ---
  _methodDeferred: [],
  methodDefer(q) {
    if (!q || !q.schema || this._methodDeferred.some(d => d.key === q.key) || this._methodDeferred.length >= 3) return;
    this._methodDeferred.push({ key: q.key, method: q.method, schema: q.schema, prompt: q.prompt });
  },
  methodDeferred() { return this._methodDeferred; },
  methodDeferTake(i) { return this._methodDeferred.splice(i, 1)[0] || null; },
  methodDeferClear() { this._methodDeferred = []; },

  // --- Bilan enseignant des méthodes : données pures ---
  getMethodsReport() {
    return Object.keys(METHODS).map(id => {
      const me = METHODS[id], m = state.methods[id];
      const kinds = Object.keys(m.kinds).map(k => ({ k, label: me.lessons[k] || k, ok: m.kinds[k].ok, total: m.kinds[k].total, pct: m.kinds[k].total ? Math.round(m.kinds[k].ok / m.kinds[k].total * 100) : null }));
      const worst = kinds.filter(x => x.total >= 3 && x.pct < 70).sort((a, b) => a.pct - b.pct)[0] || null;   // « point faible » = au moins 3 essais et moins de 70 %
      return { id, name: me.name, icon: me.icon, stars: this.methodStars(id), lesson: m.lesson, workshop: m.workshop, gold: m.gold, best: m.best, lessons: m.lessons,
        accepted: m.accepted, declined: m.declined, recent: m.recent.reduce((a, b) => a + b, 0), window: m.recent.length, kinds, worst };
    });
  },

  methodWorkshop(id, focus) { ExerciseGenerators.grade = state.settings.grade; return MethodKit.workshop(id, focus); },

  // Fin de l'atelier : 3 bonnes réponses sur 4 = ★ argent
  finishMethodWorkshop(id, correct) {
    const m = this._mm(id);
    if (!m) return { passed: false, fresh: false, best: 0 };
    m.best = Math.max(m.best, correct);
    const passed = correct >= CONFIG.METHODS.WORKSHOP_PASS;
    const fresh = passed && !m.workshop;
    if (passed) m.workshop = true;
    return { passed, fresh, best: m.best };
  },

  // --- Rappel espacé dans le flash-quiz : dosé (jamais deux de suite, au plus 1 flash sur ~6) ---
  methodReviewQuestion() {   // branché sur ExerciseGenerators.methodReview
    const M = CONFIG.METHODS, ms = state.methods;
    ms.gap++;
    if (ms.gap < M.REVIEW_GAP || Math.random() >= M.REVIEW_CHANCE) return null;
    // méthodes encore à travailler : leçon vue (ou erreurs commises) et pas encore à l'or
    const due = Object.keys(METHODS).filter(id => ms[id] && !ms[id].gold && (ms[id].lesson || ms[id].wrong > 0));
    if (!due.length) return null;
    due.sort((a, b) => ms[b].wrong - ms[a].wrong);
    ms.gap = 0;
    return MethodKit.review(due[0]);
  }
};
ExerciseGenerators.methodReview = () => MethodEngine.methodReviewQuestion();
