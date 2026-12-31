/* ===== 5 · ENGINE CONTRÔLE : « J'ai un contrôle ». L'élève choisit ses leçons et la date ; « Mes 5 minutes » (5-engine-daily.js) les révise jusque-là. ZÉRO DOM =====
   state.exam : null | { ks: leçons 'eq:e7', due: 'AAAA-MM-JJ', log: { leçon: { n: passages, ok: dernier résultat, d: dernier jour } } }.
   Chaque jour, le choix se refait avec ce qui reste : un jour manqué ne laisse rien à rattraper. ===== */
const Exam = {
  gap(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000); },   // jours de a à b
  // Leçon possible : elle a des exercices et n'est pas au-dessus de la classe
  can(k, g = state.settings.grade) { const [id, lid] = String(k).split(':'), c = CHAPTERS[id], L = c && c.course.find(l => l.id === lid); return !!(L && Chapters.lessonSpecs(L).length && Chapters.minGrade(L) <= g); },
  // Contrôle en cours (jour du contrôle compris) : { ks, due, left: jours restants }, ou null
  cur(now = Date.now()) {
    const E = state.exam; if (!E) return null;
    const ks = E.ks.filter(k => this.can(k)), left = this.gap(Progress.dayKey(now), E.due);
    return left >= 0 && ks.length ? { ks, due: E.due, left } : null;
  },
  // Contrôle qui prend la place de « Mes 5 minutes » : jusqu'à la veille
  live(now) { const E = this.cur(now); return E && E.left > 0 ? E : null; },
  // Date passée : les leçons du contrôle sont vues en classe, « Mes 5 minutes » redevient normale
  refresh(now = Date.now()) {
    const E = state.exam; if (!E || this.gap(Progress.dayKey(now), E.due) >= 0) return;
    state.homework.seen = [...new Set([...state.homework.seen, ...E.ks])]; state.exam = null; Storage.save();
  },
  // Nouveau contrôle, ou contrôle modifié : les leçons gardées gardent leurs résultats
  set(ks, due, now = Date.now()) {
    const list = [...new Set(ks)].filter(k => this.can(k)).slice(0, CONFIG.EXAM.LESSONS), left = this.gap(Progress.dayKey(now), due), old = state.exam ? state.exam.log : {};
    if (!list.length || !(left >= 1 && left <= CONFIG.EXAM.AHEAD)) return false;
    state.exam = { ks: list, due, log: Object.fromEntries(list.filter(k => old[k]).map(k => [k, old[k]])) };
    this._again(); Storage.save(); return true;
  },
  remove() { state.exam = null; this._again(); Storage.save(); },
  _again() { if (state.daily.step === 0) state.daily.day = ''; },   // séance pas encore commencée : elle se refait avec le nouveau choix
  log(k) { return (state.exam && state.exam.log[k]) || null; },
  // Leçons à réviser aujourd'hui : une jamais revue, une ratée… ; s'il reste peu de jours, les jamais revues d'abord ; puis les réussies les plus anciennes
  pick(n, now = Date.now(), skip = []) {
    const E = this.live(now); if (!E) return [];
    const day = Progress.dayKey(now), left = E.ks.filter(k => !skip.includes(k)), old = (a, b) => (this.log(a).d < this.log(b).d ? -1 : this.log(a).d > this.log(b).d ? 1 : 0), out = [];
    const on = f => left.filter(k => !out.includes(k) && f(this.log(k))), fresh = () => on(r => !r), ko = () => on(r => r && !r.ok && r.d !== day).sort(old), ok = () => on(r => r && r.ok && r.d !== day).sort(old), rest = () => on(r => r && r.d === day);
    const urgent = fresh().length >= (E.left - 1) * (CONFIG.EXAM.PER_DAY - 1);
    while (out.length < Math.min(n, left.length)) out.push((urgent || out.length % 2 === 0 ? [fresh, ko, ok, rest] : [ko, fresh, ok, rest]).map(f => f()[0]).find(Boolean));
    return out;
  },
  mark(k, ok, day) { const E = state.exam; if (E && E.ks.includes(k)) { const r = E.log[k]; E.log[k] = { n: (r ? r.n : 0) + 1, ok: !!ok, d: day }; } },
  // { n: leçons revues au moins une fois, total }
  count(now) { const E = this.cur(now); return E ? { n: E.ks.filter(k => this.log(k)).length, total: E.ks.length } : { n: 0, total: 0 }; }
};
