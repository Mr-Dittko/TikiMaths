/* ===== 5 · ENGINE BREVET : sujets d'automatismes (3e). ZÉRO DOM =====
   state.brevet : { skip: ['chapitre:leçon' ou modèle] (notions « pas encore vues »), clock (chronomètre affiché), evals: [{ t, ok, total, sec, items }] }.
   Un sujet : une question par famille `always`, puis d'autres familles au hasard. Correction seulement à la fin. ===== */
const Brevet = {
  cur: null,   // { qs, i, ans, t0 } : ans[i] = { i } (choix), { text } (nombre écrit) ou { s, n, d } (fraction)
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
  // Un modèle de la famille (selon les poids), en évitant ceux de `used`, puis ceux du dernier sujet
  pick(slot, used) {
    const last = state.brevet.evals.length ? state.brevet.evals[state.brevet.evals.length - 1].items.map(x => x.k) : [], ok = slot.items.filter(it => !this.hidden(it) && !used.includes(it.k)), fresh = ok.filter(it => !last.includes(it.k)), l = (fresh.length ? fresh : ok).flatMap(it => Array(it.w || 1).fill(it));
    return l.length ? l[Math.floor(Math.random() * l.length)] : null;
  },
  start(now = Date.now()) {
    const mix = a => BrevetKit._mix(a), S = BrevetKit.SLOTS, order = [...S.filter(s => s.always), ...mix(S.filter(s => !s.always))], list = [];
    for (let round = 0; round < 6 && list.length < CONFIG.BREVET.QUESTIONS; round++) for (const s of round ? mix(S) : order) { if (list.length >= CONFIG.BREVET.QUESTIONS) break; const it = this.pick(s, list.map(x => x.k)); if (it) list.push(it); }
    this.cur = list.length ? { qs: mix(list).map(it => this.make(it)), i: 0, ans: [], t0: now } : null;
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
  answer(a) { this.cur.ans[this.cur.i] = a; },
  // Réponse vide ? mal écrite ? (message, ou chaîne vide)
  blank(q, a) { return !a || (a.i === undefined && (a.text !== undefined ? !String(a.text).trim() : !String(a.n || '').trim() && !String(a.d || '').trim())); },
  problem(q, a) { if (this.blank(q, a) || a.i !== undefined) return ''; if (a.text !== undefined) return Answer.parse(a.text) === null ? 'Écris seulement un nombre, par exemple 12,5.' : ''; return Answer.frac(a, q.answer).err || ''; },
  right(q, a) { return this.blank(q, a) ? false : a.i !== undefined ? a.i === q.answerIndex : a.text !== undefined ? Answer.matches(a.text, q.typed.v) : Answer.frac(a, q.answer).ok === true; },
  given(q, a) { return this.blank(q, a) ? 'pas de réponse' : a.i !== undefined ? q.choices[a.i] : a.text !== undefined ? String(a.text).trim() + (q.typed.unit && /\d$/.test(String(a.text).trim()) ? (q.typed.unit === '°' ? '' : ' ') + q.typed.unit : '') : `${String(a.n).trim()}/${String(a.d).trim()}`; },
  left() { return this.cur.qs.filter((q, i) => this.blank(q, this.cur.ans[i])).length; },
  // Temps restant en secondes (négatif : temps dépassé). L'élève n'est jamais arrêté.
  time(now = Date.now()) { return CONFIG.BREVET.MINUTES * 60 - Math.floor((now - this.cur.t0) / 1000); },

  finish(now = Date.now()) {
    const c = this.cur, items = c.qs.map((q, i) => { const a = c.ans[i], ok = this.right(q, a); Progress.recordQuestionResult(q, ok); return { k: q.k, les: q.les || '', p: q.prompt, g: this.given(q, a), c: q.choices[q.answerIndex], e: q.explain, ok, fig: q.figure || null }; });
    const att = { t: now, ok: items.filter(x => x.ok).length, total: items.length, sec: Math.round((now - c.t0) / 1000), items };
    state.brevet.evals = [...state.brevet.evals, att].slice(-CONFIG.BREVET.KEEP); Progress.touchDay(now); Storage.save(); this.cur = null;
    return att;
  },
  // Note sur 6, au dixième : « 4,7 »
  note(att) { return String(Math.round(CONFIG.BREVET.POINTS * 10 * att.ok / att.total) / 10).replace('.', ','); }
};
