/* ===== 5 · ENGINE BREVET BLANC : l'épreuve complète, sur 20. ZÉRO DOM =====
   state.brevet.blanc.cur : { id, step: 1 (automatismes) | 2 (exercices), auto (sujet au format de Brevet.cur), ans: [[réponse]] par exercice, ord: [[ordre des choix]], ms, last }.
   state.brevet.blanc.evals : [{ t, id, sec: [partie 1, partie 2], auto: { ok, total, items }, ex: [[{ g (réponse donnée), ok }]], self: null (copie pas encore relue) | [4 booléens] }].
   Partie 1 : Brevet, avec Brevet.exam = true (cur désigne alors le sujet de l'épreuve). Aucune correction avant la fin. ===== */
const BrevetBlanc = {
  get cur() { return state.brevet.blanc.cur; },
  B(id) { return BREVET_BLANC.find(b => b.id === id); },
  exos() { return this.B(this.cur.id).exos; },
  num(id) { return BREVET_BLANC.findIndex(b => b.id === id) + 1; },
  // Sujet proposé : le premier jamais fait, sinon celui fait il y a le plus longtemps
  next() { const last = b => state.brevet.blanc.evals.map(e => e.id).lastIndexOf(b.id); return BREVET_BLANC.reduce((m, b) => (last(b) < last(m) ? b : m)); },
  start(now = Date.now(), id = this.next().id) {
    const b = this.B(id); state.brevet.blanc.cur = { id: b.id, step: 1, auto: null, ans: b.exos.map(e => e.qs.map(() => null)), ord: b.exos.map(e => e.qs.map(() => BrevetKit._mix([0, 1, 2, 3]))), ms: 0, last: now };
    Brevet.exam = true; if (!Brevet.start(now)) { state.brevet.blanc.cur = null; Brevet.exam = false; Storage.save(); return null; } return this.cur;
  },
  endAuto(now = Date.now()) { Brevet.tick(now); this.cur.step = 2; this.cur.last = now; Storage.save(); },
  q(e, i) { return BrevetPb.view(this.exos()[e].qs[i], this.cur.ord[e][i]); },
  ans(e, i) { return this.cur.ans[e][i]; },
  set(e, i, a) { this.cur.ans[e][i] = a; Storage.save(); },
  done(e) { return this.cur.ans[e].filter((a, i) => !Brevet.blank(this.q(e, i), a)).length; },
  left() { return this.exos().reduce((s, x, e) => s + x.qs.length - this.done(e), 0); },
  tick(now = Date.now()) { Brevet.beat(this.cur, now); },
  time() { return CONFIG.BREVET.BLANC_MINUTES * 60 - Math.floor(this.cur.ms / 1000); },
  // Rend la copie : tout est corrigé, la progression est comptée ; il reste à relire sa rédaction
  finish(now = Date.now()) {
    const c = this.cur, items = c.auto.qs.map((q, i) => { const it = Brevet.itemOf(q, c.auto.ans[i]); Brevet.count(q, it.ok); return it; });
    this.tick(now); const ex = this.exos().map((x, e) => x.qs.map((d, i) => { const q = this.q(e, i), a = c.ans[e][i], ok = Brevet.right(q, a); Progress.recordAnswer(CHAPTERS[d.les.split(':')[0]].skill, ok); return { g: Brevet.given(q, a), ok }; }));
    state.brevet.blanc.evals = [...state.brevet.blanc.evals, { t: now, id: c.id, sec: [c.auto.ms, c.ms].map(m => Math.round(m / 1000)), auto: { ok: items.filter(x => x.ok).length, total: items.length, items }, ex, self: null }].slice(-CONFIG.BREVET.BLANC_KEEP);
    state.brevet.blanc.cur = null; Brevet.exam = false; Progress.touchDay(now); Storage.save(); return state.brevet.blanc.evals.length - 1;
  },
  selfEval(i, l) { state.brevet.blanc.evals[i].self = l.map(Boolean); Storage.save(); },
  // Points : partie 1 au dixième, comme le sujet seul ; exercices et rédaction par demi-points
  exMax(att, e) { return this.B(att.id).exos[e].qs.reduce((s, q) => s + q.pts, 0); },
  exPts(att, e) { return this.B(att.id).exos[e].qs.reduce((s, q, i) => s + (att.ex[e][i].ok ? q.pts : 0), 0); },
  pts(att) {
    const auto = Math.round(CONFIG.BREVET.POINTS * 10 * att.auto.ok / att.auto.total) / 10, ex = att.ex.reduce((s, _, e) => s + this.exPts(att, e), 0), self = att.self ? att.self.filter(Boolean).length * CONFIG.BREVET.BLANC_PT : 0;
    return { auto, ex, self, total: Math.round((auto + ex + self) * 10) / 10 };
  },
  max(att) { return CONFIG.BREVET.BLANC_ON - (att.self ? 0 : CONFIG.BREVET.BLANC_SELF.length * CONFIG.BREVET.BLANC_PT); },
  n(v) { return String(v).replace('.', ','); },
  // Correction d'une question de la partie 2, au format de Brevet.itemOf
  item(att, e, i) { const x = this.B(att.id).exos[e], d = x.qs[i], r = att.ex[e][i]; return { les: d.les, p: d.q, x: (d.extra || '') + (d.show === 'tab' ? x.tab : ''), g: r.g, c: BrevetPb.goodOf(d), e: d.sol, ok: r.ok, fig: d.show === 'fig' ? x.fig : null }; },
  // Leçons des questions ratées, sans répétition
  todo(att) { const l = [...att.auto.items.filter(x => !x.ok).map(x => x.les), ...att.ex.flatMap((r, e) => r.map((x, i) => (x.ok ? '' : this.B(att.id).exos[e].qs[i].les)))]; return [...new Set(l)].filter(k => Brevet.lesson(k)); }
};
