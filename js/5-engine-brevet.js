/* ===== 5 · ENGINE BREVET : sujets d'automatismes (3e). ZÉRO DOM =====
   state.brevet.cur : sujet en cours { qs, i, ans, ms (temps passé), last (dernier battement) }, enregistré : l'élève le retrouve même si l'app a été fermée ; ans[i] = { i } (choix), { text } (nombre écrit) ou { n, d } (fraction).
   state.brevet.miss : { modèle: 1 à 4 } = type raté, tiré plus souvent ; il baisse à chaque réussite. themes : { thème: [justes, total] } = dernier entraînement.
   state.brevet : { skip: ['chapitre:leçon' ou modèle] (notions « pas encore vues »), clock (chronomètre affiché), evals: [{ t, ok, total, sec, items }] }.
   Un sujet : une question par famille `always`, puis d'autres familles au hasard. Correction seulement à la fin. ===== */
const Brevet = {
  exam: false,   // vrai pendant la partie 1 d'un brevet blanc : cur désigne alors le sujet de l'épreuve (5-engine-brevet-blanc.js)
  get cur() { const b = state.brevet.blanc.cur; return this.exam ? b && b.auto : state.brevet.cur; },
  set cur(c) { if (this.exam) state.brevet.blanc.cur.auto = c; else state.brevet.cur = c; },
  items() { return BrevetKit.SLOTS.flatMap(s => s.items); },
  lesson(les) { const [id, lid] = String(les || '').split(':'), L = CHAPTERS[id] && CHAPTERS[id].course.find(l => l.id === lid); return L ? { id, L } : null; },
  keyOf: it => it.les || it.k,
  title(key) { const x = this.lesson(key); return x ? x.L.title : BrevetKit.NAMES[key] || key; },
  // Notion écartée par l'élève, tant qu'il n'a pas terminé la leçon dans l'app
  hidden(it) { const x = this.lesson(it.les); return state.brevet.skip.includes(this.keyOf(it)) && !(x && Chapters.rec(x.id).course[x.L.id]); },
  skipped() { return state.brevet.skip.filter(k => this.items().some(it => this.keyOf(it) === k && this.hidden(it))); },
  unskip(key) { state.brevet.skip = state.brevet.skip.filter(k => k !== key); Storage.save(); },

  make(it) {
    const q = it.spec ? Chapters.make(it.spec) : { ...BrevetKit[it.fn || it.k](it.arg), difficulty: 'medium', isReview: false }, w = q.write;
    q.k = it.k; q.les = it.les; if (!q.cat) q.cat = CHAPTERS[it.les.split(':')[0]].skill; if (!q.key) q.key = `B:${it.k}:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.typed || q.answer ? '' : [...q.choices].sort().join()}`;
    if (it.spec && w && w.mode === 'num' && !/^[−-]/.test(w.target)) q.typed = { v: parseFloat(w.target.replace(',', '.')), unit: w.unit || '' };
    delete q.calc; q.prompt = BrevetKit.tidy(q.prompt, true); q.explain = BrevetKit.tidy(q.explain); return q;
  },
  // Un modèle de la famille (selon les poids ; un type raté pèse plus), en évitant ceux de `used`, puis ceux du dernier sujet (sauf les ratés)
  pick(slot, used) {
    const last = state.brevet.evals.length ? state.brevet.evals[state.brevet.evals.length - 1].items.map(x => x.k) : [], ok = slot.items.filter(it => !this.hidden(it) && !used.includes(it.k)), miss = it => state.brevet.miss[it.k] || 0, fresh = ok.filter(it => !last.includes(it.k) || miss(it)), l = (fresh.length ? fresh : ok).flatMap(it => Array((it.w || 1) * (1 + CONFIG.BREVET.MISS_WEIGHT * miss(it))).fill(it));
    return l.length ? l[Math.floor(Math.random() * l.length)] : null;
  },
  start(now = Date.now()) {
    const mix = a => BrevetKit._mix(a), S = BrevetKit.SLOTS, order = [...S.filter(s => s.always), ...mix(S.filter(s => !s.always))], list = [];
    for (let round = 0; round < 6 && list.length < CONFIG.BREVET.QUESTIONS; round++) for (const s of round ? mix(S) : order) { if (list.length >= CONFIG.BREVET.QUESTIONS) break; const it = this.pick(s, list.map(x => x.k)); if (it) list.push(it); }
    this.cur = list.length ? { qs: mix(list).map(it => this.make(it)), i: 0, ans: [], ms: 0, last: now } : null; Storage.save();
    return this.cur;
  },
  question() { return this.cur.qs[this.cur.i]; },
  // « Pas encore vu » : la notion est écartée, la question est remplacée (même famille si possible). Renvoie faux s'il ne reste rien d'autre.
  other() { const c = this.cur, q = this.question(), S = BrevetKit.SLOTS, me = S.findIndex(s => s.items.some(it => it.k === q.k)), key = q.les || q.k, used = c.qs.map(x => x.k);
    for (const s of [S[me], ...BrevetKit._mix(S.filter((_, i) => i !== me))]) { const it = this.pick({ items: s.items.filter(x => this.keyOf(x) !== key) }, used); if (it) return it; } return null; },
  notSeen() {
    const c = this.cur, q = this.question(), it = this.other(); if (!it) return false;
    const key = q.les || q.k; if (!state.brevet.skip.includes(key)) state.brevet.skip.push(key);
    c.qs[c.i] = this.make(it); c.ans[c.i] = undefined; Storage.save(); return true;
  },
  answer(a) { this.cur.ans[this.cur.i] = a; Storage.save(); },
  move(d) { const c = this.cur; c.i = Math.max(0, Math.min(c.qs.length - 1, c.i + d)); Storage.save(); },
  // Réponse vide ? mal écrite ? (message, ou chaîne vide)
  blank(q, a) { return !a || (a.i === undefined && (a.text !== undefined ? !String(a.text).trim() : !String(a.n || '').trim() && !String(a.d || '').trim())); },
  problem(q, a) { if (this.blank(q, a) || a.i !== undefined) return ''; if (a.text !== undefined) return Answer.parse(a.text) === null ? 'Écris seulement un nombre, par exemple 12,5.' : ''; return Answer.frac(a, q.answer).err || ''; },
  right(q, a) { return this.blank(q, a) ? false : a.i !== undefined ? a.i === q.answerIndex : a.text !== undefined ? Answer.matches(a.text, q.typed.v) : Answer.frac(a, q.answer).ok === true; },
  given(q, a) { return this.blank(q, a) ? 'pas de réponse' : a.i !== undefined ? q.choices[a.i] : a.text !== undefined ? String(a.text).trim() + (q.typed.unit && /\d$/.test(String(a.text).trim()) ? (q.typed.unit === '°' ? '' : ' ') + q.typed.unit : '') : `${String(a.n).trim()}/${String(a.d).trim()}`; },
  left() { return this.cur.qs.filter((q, i) => this.blank(q, this.cur.ans[i])).length; },
  // Battement du chronomètre, question affichée : une absence (app fermée, sujet en pause, écran éteint) ne compte pas
  tick(now = Date.now()) { this.beat(this.cur, now); },
  beat(c, now) {
    const B = CONFIG.BREVET, d = now - c.last, was = c.ms; c.last = now; if (d > 0) c.ms += Math.min(d, B.TICK_MAX * 1000);
    if (Math.floor(was / 1000 / B.SAVE_EVERY) !== Math.floor(c.ms / 1000 / B.SAVE_EVERY)) Storage.save();
  },
  // Temps restant en secondes (négatif : temps dépassé). L'élève n'est jamais arrêté.
  time() { return CONFIG.BREVET.MINUTES * 60 - Math.floor(this.cur.ms / 1000); },
  // Réponse comptée : progression, et type raté à revoir plus souvent
  count(q, ok) { const M = state.brevet.miss, B = CONFIG.BREVET, v = Math.max(0, Math.min(B.MISS_MAX, (M[q.k] || 0) + (ok ? -1 : B.MISS_UP))); if (v) M[q.k] = v; else delete M[q.k]; Progress.recordQuestionResult(q, ok); },
  itemOf(q, a) { return { k: q.k, les: q.les || '', p: q.prompt, g: this.given(q, a), c: q.choices[q.answerIndex], e: q.explain, ok: this.right(q, a), fig: q.figure || null }; },

  finish(now = Date.now()) {
    this.tick(now); const c = this.cur, items = c.qs.map((q, i) => { const it = this.itemOf(q, c.ans[i]); this.count(q, it.ok); return it; });
    const att = { t: now, ok: items.filter(x => x.ok).length, total: items.length, sec: Math.round(c.ms / 1000), items };
    state.brevet.evals = [...state.brevet.evals, att].slice(-CONFIG.BREVET.KEEP); Progress.touchDay(now); this.cur = null; Storage.save();
    return att;
  },
  // ---------- S'entraîner par thème : 5 questions, corrigées une par une ----------
  tr: null,   // { th, qs, i, res: [corrections], a: réponse en cours }
  themeItems(id) { return BrevetKit.SLOTS.flatMap(s => s.items.filter(it => (it.th || s.id) === id)); },
  themes() { return BrevetKit.SLOTS.map(s => { const l = this.themeItems(s.id).filter(it => !this.hidden(it)); return { id: s.id, name: s.name, open: l.length > 0, again: l.some(it => state.brevet.miss[it.k]), last: state.brevet.themes[s.id] || null }; }); },
  themeName(id) { return BrevetKit.SLOTS.find(s => s.id === id).name; },
  // Question suivante du thème : un type pas encore posé, sinon n'importe lequel mais pas deux fois de suite
  _next(avoid) {
    const t = this.tr, slot = { items: this.themeItems(t.th).filter(it => !avoid || this.keyOf(it) !== avoid) }, prev = t.qs.length ? t.qs[t.qs.length - 1].k : '', it = this.pick(slot, t.qs.map(q => q.k)) || this.pick(slot, [prev]) || this.pick(slot, []);
    if (!it) return null; let q; for (let i = 0; i < 9; i++) { q = this.make(it); if (!t.qs.some(x => x.prompt === q.prompt && JSON.stringify(x.figure) === JSON.stringify(q.figure))) break; } return q;
  },
  train(th) { this.tr = { th, qs: [], i: 0, res: [], a: null }; const q = this._next(); if (!q) return (this.tr = null); this.tr.qs.push(q); return this.tr; },
  trainSwap() {   // « Pas encore vu » : autre question du même thème
    const t = this.tr, old = t.qs.pop(), key = old.les || old.k, q = this._next(key); if (!q) { t.qs.push(old); return false; }
    if (!state.brevet.skip.includes(key)) state.brevet.skip.push(key); t.qs.push(q); t.a = null; Storage.save(); return true;
  },
  trainCanSwap() { const t = this.tr, q = t.qs[t.i], key = q.les || q.k; return this.themeItems(t.th).some(it => this.keyOf(it) !== key && !this.hidden(it)); },
  trainCheck(now = Date.now()) {   // valide la réponse ; renvoie la correction
    const t = this.tr, q = t.qs[t.i], it = this.itemOf(q, t.a); this.count(q, it.ok); t.res.push(it);
    if (t.res.length === CONFIG.BREVET.TRAIN) { state.brevet.themes[t.th] = [t.res.filter(x => x.ok).length, t.res.length]; Progress.touchDay(now); }
    Storage.save(); return it;
  },
  trainNext() { const t = this.tr; if (t.res.length >= CONFIG.BREVET.TRAIN) return false; t.qs.push(this._next()); t.i++; t.a = null; return true; },

  // Note sur 6, au dixième : « 4,7 »
  note(att) { return String(Math.round(CONFIG.BREVET.POINTS * 10 * att.ok / att.total) / 10).replace('.', ','); }
};
