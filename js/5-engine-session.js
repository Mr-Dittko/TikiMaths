/* ===== 5 · ENGINE SESSION : une série de questions (tirage, correction, bilan, refaire les erreurs). ZÉRO DOM ===== */
const Session = {
  q: null,         // questions déjà posées : [{ question, chosen, ok }]
  cur: null,       // question en cours (pas encore répondue)
  total: 0, cats: null, mode: 'normal', fixed: null, t0: 0, done: false,

  // opts : { cats: ['proba'] | null, count, questions: [...] (série fixe, ex. refaire les erreurs), mode }
  start(opts = {}) {
    const G = ExerciseGenerators;
    G.grade = state.settings.grade;
    G.cats = opts.cats && opts.cats.length ? opts.cats : null;
    Object.assign(this, { q: [], cur: null, cats: G.cats, mode: opts.mode || 'normal', fixed: opts.questions ? [...opts.questions] : null, t0: Date.now(), done: false });
    this.total = this.fixed ? this.fixed.length : (opts.count || CONFIG.SESSION_LENGTH);
    if (!this.total) { this.done = true; return this; }
    this._advance();
    return this;
  },
  // « Mes erreurs » : série tirée des questions ratées à revoir ; null s'il n'y en a pas
  startErrors(cats) {
    const due = Progress.dueErrors(cats).slice(0, CONFIG.SESSION_LENGTH).map(h => ({ ...h.question, isReview: true }));
    return due.length ? this.start({ questions: due, mode: 'errors' }) : null;
  },

  _draw(i) {
    const G = ExerciseGenerators, seen = this.q.map(x => x.question.key);
    if (this.fixed) return this.fixed[i];
    if (Math.random() < CONFIG.SESSION_REVIEW_CHANCE) {   // une question ratée plus tôt revient (jamais deux fois dans la même série)
      const h = Progress.dueErrors(this.cats).find(x => !seen.includes(x.key));
      if (h) return G._remember({ ...h.question, isReview: true });
    }
    let out = null;
    for (let k = 0; k < 6; k++) {
      out = this.cats ? G.forCat(G._pick(this.cats)) : G.generate(CONFIG.SESSION_MIX[i % CONFIG.SESSION_MIX.length], state.questionHistory);
      if (!seen.includes(out.key)) break;
    }
    return out;
  },
  _advance() { this.cur = this.q.length < this.total ? this._draw(this.q.length) : null; },

  index() { return this.q.length + (this.cur ? 1 : 0); },   // numéro de la question en cours (1 à total)
  current() { return this.cur; },

  // Réponse de l'élève (index du choix) : enregistre, renvoie la correction. Une seule réponse par question.
  answer(i) { return this.cur ? this._record({ chosen: i }, i === this.cur.answerIndex) : null; },
  // Réponse écrite par l'élève (fraction) : `text` est ce qu'il a écrit, `ok` vient de Answer.frac
  answerTyped(text, ok) { return this.cur ? this._record({ chosen: -1, typed: text }, ok) : null; },
  _record(given, ok) {
    const question = this.cur;
    this.q.push({ question, ok, ...given });
    this.cur = null;
    Progress.recordQuestionResult(question, ok);
    Storage.save();
    return { ok, correctIndex: question.answerIndex, correct: question.choices[question.answerIndex], explain: question.explain, schema: question.schema, method: question.method,
      offer: ok ? null : MethodEngine.methodOffer(question), last: this.q.length >= this.total };
  },
  // Passe à la question suivante ; null = série terminée (le bilan est enregistré)
  next() {
    if (this.cur) return this.cur;
    this._advance();
    if (!this.cur) this._finish();
    return this.cur;
  },

  _finish() {
    if (this.done) return;
    this.done = true;
    const s = this.summary();
    if (!s.total) return;
    if (this.mode !== 'story') state.sessions.push({ t: Date.now(), cat: this.cats && this.cats.length === 1 ? this.cats[0] : null, grade: state.settings.grade, ok: s.ok, total: s.total, sec: s.sec });
    const limit = Date.now() - CONFIG.SESSIONS_KEEP_DAYS * 86400000;
    state.sessions = state.sessions.filter(x => x.t >= limit).slice(-CONFIG.SESSIONS_MAX);
    if (this.mode !== 'daily') Progress.touchDay();   // « Mes 5 minutes » : le jour compte à la fin de la séance
    Storage.save();
  },

  summary() {
    const ok = this.q.filter(x => x.ok).length;
    return { ok, total: this.q.length, sec: Math.round((Date.now() - this.t0) / 1000), errors: this.q.filter(x => !x.ok).map(x => ({ ...x.question, chosen: x.chosen, ...(x.typed === undefined ? {} : { typed: x.typed }) })), mode: this.mode };
  },
  // « Refaire les erreurs » de la série qui vient de finir ; null s'il n'y en a pas
  retryErrors() {
    const errs = this.summary().errors;
    return errs.length ? this.start({ questions: errs.map(e => { const { chosen, typed, ...question } = e; return { ...question, isReview: true }; }), mode: 'errors' }) : null;
  }
};
