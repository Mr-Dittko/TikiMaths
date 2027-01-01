/* ===== 5 · ENGINE ÉVALUATION : 10 questions sans correction immédiate, historique, « repasser ». ZÉRO DOM ===== */
const Evaluation = {
  cur: null,

  // refs : liste de descriptions (`ref` d'une ancienne évaluation) → mêmes modèles, nouveaux nombres
  start(chId, refs, kind = 'full') {
    const specs = refs && refs.length ? refs : Chapters.evalSpecs(chId), seen = new Set();
    // un même modèle peut revenir : on retire jusqu’à ce que l’énoncé soit nouveau
    const qs = specs.map(sp => { let q = Chapters.make(sp); for (let t = 0; t < 20 && seen.has(ExerciseGenerators._sig(q)); t++) q = Chapters.make(sp); seen.add(ExerciseGenerators._sig(q)); return q; });
    this.cur = { ch: chId, kind, qs, i: 0, picks: [], t0: Date.now() };
    return this.cur;
  },
  question() { return this.cur.qs[this.cur.i]; },
  pick(idx) { this.cur.picks[this.cur.i] = idx; },
  hasNext() { return this.cur.i + 1 < this.cur.qs.length; },
  next() { if (this.hasNext()) this.cur.i++; },

  // Termine : note, enregistre dans l'historique et dans la progression, met à jour la validation du chapitre
  finish(now = Date.now()) {
    const e = this.cur, r = Chapters.rec(e.ch);
    const items = e.qs.map((q, k) => {
      const p = e.picks[k], ok = p === q.answerIndex;
      Progress.recordQuestionResult(q, ok);
      return { p: q.prompt, g: p === undefined ? '—' : q.choices[p], c: q.choices[q.answerIndex], e: q.explain, ok, ref: q.ref || null, fig: q.figure || null };
    });
    const ok = items.filter(x => x.ok).length, total = items.length;
    const att = { t: now, kind: e.kind, ok, total, sec: Math.round((now - e.t0) / 1000), items };
    r.evals.push(att); while (r.evals.length > CONFIG.EVAL_KEEP) r.evals.shift();
    const full = total >= CHAPTERS[e.ch].eval.length && e.mode !== 'errors';
    if (full) r.best = Math.max(r.best || 0, Math.floor(100 * ok / total));   // meilleure note à une évaluation complète (v23)
    att.passed = full && ok * 100 >= CONFIG.EVAL_PASS_PCT * total;
    if (att.passed) { const d = Progress.dayKey(now); if (!r.passDays.includes(d)) r.passDays.push(d); r.passDays = r.passDays.slice(-10); r.lastPassT = now; }
    Progress.touchDay(now); Storage.save();
    this.cur = null;
    return att;
  },
  // Repasser : mode 'all' (tout le chapitre, mêmes modèles) ou 'errors' (seulement les erreurs). Nouveaux nombres.
  redo(chId, att, mode) {
    const refs = att.items.filter(it => it.ref && (mode === 'all' || !it.ok)).map(it => it.ref);
    if (!refs.length) return null;
    const e = this.start(chId, refs, 'redo'); e.mode = mode; return e;
  },
  // Historique de tous les chapitres, du plus récent au plus ancien
  history() {
    const out = [];
    for (const id of CHAPTER_ORDER) Chapters.rec(id).evals.forEach((a, i) => out.push({ ch: id, i, att: a }));
    return out.sort((x, y) => y.att.t - x.att.t);
  }
};
