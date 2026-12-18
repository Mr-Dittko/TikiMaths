/* ===== 5 · ENGINE PROGRESS : historique des questions (répétition espacée). ZÉRO DOM ===== */
const Progress = {
  HISTORY_MAX: 200,
  // Enregistre le résultat d'une question : alimente la répétition espacée et le Carnet de méthodes
  recordQuestionResult(question, isCorrect) {
    let h = state.questionHistory.find(x => x.key === question.key);
    if (!h) { h = { key: question.key, question, correctCount: 0, wrongCount: 0, lastSeen: 0 }; state.questionHistory.push(h); }
    if (isCorrect) h.correctCount++; else h.wrongCount++;
    h.lastSeen = Date.now();
    while (state.questionHistory.length > this.HISTORY_MAX) state.questionHistory.shift();
    if (question.method) MethodEngine.recordMethodResult(question, isCorrect);
  }
};
