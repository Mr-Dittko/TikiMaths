/* ===== 5 · ENGINE BREVET, PARTIE 2 : exercices guidés (BREVET_PB). ZÉRO DOM =====
   state.brevet.pb : { id: { res: [2 seul | 1 avec aide | 0 raté], shown (la correction de la dernière question est affichée), ord (ordre des choix), a (réponse en cours), try (essais ratés), hint (indice vu), best: [réussies, total] } }.
   Deux essais par question : après une première erreur, l'indice s'affiche. Enregistré à chaque geste. ===== */
const BrevetPb = {
  P(id) { return BREVET_PB.find(p => p.id === id); },
  rec(id) { return state.brevet.pb[id] || null; },
  _fresh(best) { return { res: [], shown: false, ord: BrevetKit._mix([0, 1, 2, 3]), a: null, try: 0, hint: false, best: best || null }; },
  // Ouvre l'exercice (reprend là où l'élève s'est arrêté)
  open(id) { if (!this.rec(id)) state.brevet.pb[id] = this._fresh(); Storage.save(); return this.rec(id); },
  restart(id) { const r = this.rec(id); state.brevet.pb[id] = this._fresh(r && r.best); Storage.save(); },
  at(id) { const r = this.rec(id); return r ? r.res.length - (r.shown ? 1 : 0) : 0; },
  over(id) { const r = this.rec(id); return !!r && !r.shown && r.res.length === this.P(id).qs.length; },
  started(id) { const r = this.rec(id); return !!r && r.res.length > 0 && !this.over(id); },
  // Question affichée, au format de Brevet : choices mélangés, ou typed
  q(id) { const p = this.P(id), r = this.rec(id), q = p.qs[this.at(id)]; return this.view(q, r.ord); },
  view(q, ord) { return q.c ? { choices: ord.map(i => q.c[i]), answerIndex: ord.indexOf(0) } : { typed: { v: q.v, unit: q.unit }, choices: [], answerIndex: -1 }; },
  set(id, a) { this.rec(id).a = a; Storage.save(); },
  hint(id) { this.rec(id).hint = true; Storage.save(); },
  // Valide : 'again' (deuxième essai, avec l'indice), 'ok' ou 'ko' (correction)
  check(id, now = Date.now()) {
    const r = this.rec(id), q = this.q(id), ok = Brevet.right(q, r.a), p = this.P(id), first = !r.try && !r.hint;
    if (!ok && !r.try) { r.try = 1; r.hint = true; Storage.save(); return 'again'; }
    r.res.push(ok ? (first ? 2 : 1) : 0); r.shown = true; Progress.recordAnswer(CHAPTERS[p.qs[r.res.length - 1].les.split(':')[0]].skill, ok && first);
    if (r.res.length === p.qs.length) { const n = r.res.filter(x => x).length; if (!r.best || n > r.best[0]) r.best = [n, p.qs.length]; Progress.touchDay(now); }
    Storage.save(); return ok ? 'ok' : 'ko';
  },
  next(id) { const r = this.rec(id); Object.assign(r, this._fresh(r.best), { res: r.res }); Storage.save(); return !this.over(id); },
  given(id) { return Brevet.given(this.q(id), this.rec(id).a); },
  good(id) { return this.goodOf(this.P(id).qs[this.at(id)]); },
  goodOf(q) { return q.c ? q.c[0] : BrevetKit.v(q.v) + (q.unit ? (q.unit === '°' ? '' : ' ') + q.unit : ''); }
};
