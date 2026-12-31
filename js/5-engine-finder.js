/* ===== 5 · ENGINE CHERCHER UNE LEÇON : trouve les leçons à partir de quelques mots. Ni internet, ni intelligence artificielle, rien n'est enregistré. Aucun DOM. =====
   Ordre : titre, puis lexique et mots d'élève, puis objectif, puis nom du chapitre ; à égalité, la classe de l'élève d'abord. Réglages : CONFIG.FINDER. */
const LessonFinder = {
  _uniq: a => a.filter((x, i) => a.indexOf(x) === i),
  // Une fiche de recherche par leçon : [{ id, L, title, goal, chap, phrases: [{ k, name, rank }] }]
  _index() {
    if (this._ls) return this._ls;
    const N = t => Lexicon.norm(t), by = {}; this._show = {};
    this._ls = CHAPTER_ORDER.flatMap(id => CHAPTERS[id].course.map(L => (by[L.id] = { id, L, title: N(L.title), goal: N(L.goal || ''), chap: N(CHAPTERS[id].title), phrases: [] })));
    const add = (lid, t, name, rank = 0, typo = false) => by[lid] && by[lid].phrases.push({ k: N(t), name, rank, typo });
    LEXICON.forEach(c => { [c.w, ...c.al].forEach((t, i) => add(c.l, t, !i)); c.er.forEach(t => add(c.l, t, false, 0, true)); });
    Object.entries(LESSON_WORDS).forEach(([ws, ls]) => ws.split(', ').forEach(t => ls.split(' ').forEach((lid, i) => add(lid, t, false, i))));
    // Mots que l'on peut proposer en cas de faute, avec leurs accents
    [...this._ls.flatMap(x => [x.L.title, CHAPTERS[x.id].title]), ...LEXICON.map(c => c.w), ...LEXICON.flatMap(c => c.al), ...Object.keys(LESSON_WORDS)].join(' ').toLowerCase().split(/[^a-zà-öø-ÿœ]+/).forEach(w => {
      const k = N(w)[0]; if (k && k.length >= CONFIG.LEXICON.MIN_CHARS && !Lexicon.STOP.has(k) && (!this._show[k] || w.length < this._show[k].length)) this._show[k] = w; });
    // Fautes fréquentes du lexique (« équasion ») : lues comme le vrai mot
    this._typo = {}; LEXICON.forEach(c => { const k = N(c.w); if (k.length === 1) c.er.map(N).forEach(e => { if (e.length === 1 && !this._show[e[0]]) this._typo[e[0]] = k[0]; }); });
    return this._ls;
  },
  // Mots lus par l'élève dans les pages d'une leçon (cherchés seulement si le reste n'a rien donné)
  _text(x) {
    if (x.text) return x.text;
    const out = [], see = v => { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach(see); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, y]) => { if (typeof y === 'object' || CONFIG.FINDER.TEXT_KEYS.includes(k)) see(y); }); };
    x.L.pages.forEach(p => see(Later.peek(p))); x.text = {};
    Lexicon.norm(out.join(' ').replace(/<[^>]+>/g, ' ')).forEach(w => { x.text[w] = (x.text[w] || 0) + 1; }); return x.text;
  },
  // 0 = le mot entier, un peu plus = début de mot, null = rien
  _hit(w, list) { return list.includes(w) ? 0 : w.length >= CONFIG.LEXICON.MIN_CHARS && list.some(x => x.startsWith(w)) ? CONFIG.FINDER.PREFIX : null; },
  // Note de chaque mot cherché dans une leçon (null = absent)
  _marks(x, q) {
    const W = CONFIG.FINDER.WEIGHT, best = q.map(() => null), put = (i, v) => { if (best[i] === null || v < best[i]) best[i] = v; };
    q.forEach((w, i) => [['title', W.title], ['goal', W.goal], ['chap', W.chapter]].forEach(([f, v]) => { const m = this._hit(w, x[f]); if (m !== null) put(i, v + m); }));
    x.phrases.forEach(({ k, name, rank, typo }) => {
      const v = W.word + rank * CONFIG.FINDER.RANK;
      if (k.length > 1 && k.every(w => q.includes(w))) return k.forEach(w => put(q.indexOf(w), v));   // toute l'expression est dans la question
      if (k.length > 1 && !name) return;   // « chiffre du bas » ne répond pas à « chiffre » seul
      q.forEach((w, i) => { const m = typo ? (k.includes(w) ? 0 : null) : this._hit(w, k); if (m !== null) put(i, v + m); });
    });
    return best;
  },
  // Classe de l'élève, puis classes d'avant (la plus proche d'abord), puis classes d'après
  _far(L, grade) { const g = CONFIG.GRADE_LABELS.indexOf(L.level) + 1; return !g ? 9 : g <= grade ? grade - g : 3 + g - grade; },
  // Question corrigée, quand un mot inconnu ressemble à un mot connu : « hipoténuse » → « hypoténuse »
  _suggest(q, known) {
    const bad = q.findIndex((w, i) => !known[i]); if (bad < 0) return [];
    const w = q[bad], max = Lexicon._max(w.length); if (!max) return [];
    return Object.keys(this._show).map(k => [Lexicon.dist(w, k) + (k[0] === w[0] ? 0 : 0.5), k]).filter(([d]) => d < max + 1).sort((a, b) => a[0] - b[0] || a[1].length - b[1].length)
      .slice(0, CONFIG.LEXICON.NEAR).map(([, k]) => q.map((x, i) => (i === bad ? this._show[k] : this._show[x] || x)).join(' '));
  },
  // { by: 'empty' | 'all' (tous les mots) | 'part' (une partie des mots) | 'text' (seulement dans les pages) | 'none', hits: [{ id, L }], words: [questions proposées] }
  find(text, grade = 1) {
    this._index(); const q = this._uniq(Lexicon.norm(text).map(w => this._typo[w] || w)), empty = { by: 'empty', hits: [], words: [] }; if (!q.length) return empty;
    const F = CONFIG.FINDER, rows = this._index().map((x, n) => ({ x, n, m: this._marks(x, q) })), known = q.map((_, i) => rows.some(r => r.m[i] !== null));
    const sum = r => r.m.reduce((s, v) => s + (v || 0), 0), full = r => r.m.filter(v => v !== null).length;
    const sort = l => l.sort((a, b) => full(b) - full(a) || sum(a) - sum(b) || this._far(a.x.L, grade) - this._far(b.x.L, grade) || a.n - b.n), out = l => l.map(({ x }) => ({ id: x.id, L: x.L }));
    const all = sort(rows.filter(r => full(r) === q.length)), good = all.filter(r => r.m.some(v => v < F.WEIGHT.chapter));   // le nom du chapitre seul ne sert que s'il y a peu de résultats
    if (all.length) return { by: 'all', hits: out(good.length >= F.MAX ? good : all), words: [] };
    if (q.join('').length < CONFIG.LEXICON.MIN_CHARS) return empty;   // une ou deux lettres : l'élève est encore en train d'écrire
    {
      const T = this._index().map((x, n) => ({ x, n, t: this._text(x) })).filter(({ x, t }) => x.L.level && q.every(w => t[w])), count = r => q.reduce((s, w) => s + r.t[w], 0);
      if (T.length) return { by: 'text', hits: out(T.sort((a, b) => count(b) - count(a) || this._far(a.x.L, grade) - this._far(b.x.L, grade) || a.n - b.n).slice(0, F.MAX)), words: [] };
    }
    const top = Math.max(...rows.map(full)), hits = top ? out(sort(rows.filter(r => full(r) === top))).slice(0, F.MAX) : [], words = this._suggest(q, known);
    return { by: hits.length ? 'part' : 'none', hits, words };
  }
};
