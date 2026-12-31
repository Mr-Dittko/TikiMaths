/* ===== 5 · ENGINE PROGRESS : historique des questions, maîtrise par compétence, séries de jours. ZÉRO DOM ===== */
const Progress = {
  // Enregistre le résultat d'une question : répétition espacée, bilan par compétence, Carnet de méthodes
  // Compte une réponse dans la compétence, sans l'ajouter à « Mes erreurs »
  recordAnswer(cat, isCorrect) {
    const c = state.catStats[cat]; if (!c) return;
    c.total++; if (isCorrect) c.ok++;
    c.recent.push(isCorrect ? 1 : 0);
    while (c.recent.length > CONFIG.MASTERY_WINDOW) c.recent.shift();
  },
  recordQuestionResult(question, isCorrect) {
    let h = state.questionHistory.find(x => x.key === question.key);
    if (!h) { h = { key: question.key, question, correctCount: 0, wrongCount: 0, lastSeen: 0 }; state.questionHistory.push(h); }
    if (isCorrect) h.correctCount++; else h.wrongCount++;
    h.lastSeen = Date.now();
    while (state.questionHistory.length > CONFIG.HISTORY_MAX) state.questionHistory.shift();
    this.recordAnswer(question.cat, isCorrect);
    if (question.method) MethodEngine.recordMethodResult(question, isCorrect);
  },

  // Maîtrise d'une compétence en % (fenêtre glissante) ; null tant qu'il y a trop peu de réponses
  mastery(cat) {
    const c = state.catStats[cat];
    if (!c || c.recent.length < CONFIG.MASTERY_MIN_ANSWERS) return null;
    return Math.round(c.recent.reduce((a, b) => a + b, 0) * 100 / c.recent.length);
  },
  overall() {
    return Object.keys(SKILLS).map(cat => ({ cat, ...SKILLS[cat], mastery: this.mastery(cat), ok: state.catStats[cat].ok, total: state.catStats[cat].total }));
  },

  // « Mes erreurs » : questions plus souvent ratées que réussies, pas revues depuis assez longtemps, pas parmi les dernières posées
  dueErrors(cats) {
    const G = ExerciseGenerators;
    return state.questionHistory
      .filter(h => h.question && h.wrongCount > h.correctCount && (!cats || !cats.length || cats.includes(h.question.cat)) && !G._isRecent(h.key) && G._cooled(h))
      .sort((a, b) => ((b.wrongCount - b.correctCount) - (a.wrongCount - a.correctCount)) || (a.lastSeen - b.lastSeen));
  },

  // Série de jours : appelée à la fin d'une série. Jours en heure locale.
  dayKey(ms) { const d = new Date(ms), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; },
  touchDay(now = Date.now()) {
    const D = state.days, today = this.dayKey(now), y = new Date(now); y.setDate(y.getDate() - 1);
    if (!D.done) D.done = [];
    if (!D.done.includes(today)) D.done = [...D.done, today].slice(-CONFIG.DAILY.KEEP_DAYS);
    if (D.last === today) return D;
    D.streak = D.last === this.dayKey(y.getTime()) ? D.streak + 1 : 1;
    D.best = Math.max(D.best, D.streak);
    D.last = today;
    return D;
  },
  // Série affichée : tombe à 0 si le dernier jour travaillé n'est ni aujourd'hui ni hier
  currentStreak(now = Date.now()) {
    const D = state.days, y = new Date(now); y.setDate(y.getDate() - 1);
    return D.last === this.dayKey(now) || D.last === this.dayKey(y.getTime()) ? D.streak : 0;
  }
};
