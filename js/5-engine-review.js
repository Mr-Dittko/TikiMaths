/* ===== 5 · ENGINE RELECTURE (enseignant) : liste de contenus à relire, avis ✅ / 🚩 + commentaire, export en lot. ZÉRO DOM ===== */
const Review = {
  plain(html) { return String(html == null ? '' : html).replace(/⟦([^|⟧]*)\|([^⟧]*)⟧/g, (_, n, d) => (/[ +−×÷]/.test(n) ? `(${n})` : n) + '/' + d).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); },
  hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); },

  // Les groupes, dans l'ordre d'affichage
  groups() {
    return [...CHAPTER_ORDER.map(id => ({ id: id === 'pct' ? 'chap' : id, title: 'Chapitre ' + SKILLS[CHAPTERS[id].skill].skill, icon: CHAPTERS[id].icon })), { id: 'meth', title: 'Fiches de méthodes', icon: '📊' },
      ...Object.keys(SKILLS).map(c => ({ id: 'q:' + c, title: 'Questions : ' + SKILLS[c].skill, icon: SKILLS[c].icon }))];
  },
  // Pages de cours d'un chapitre (l'identifiant de page vient de la leçon : il est unique d'un chapitre à l'autre)
  _course(c, group, pre, add) {
    const BL = { goal: 'Objectif', discover: 'Je découvre', proof: 'Démonstration', retain: 'À retenir', trap: 'Piège' };
    c.course.forEach((L, li) => L.pages.forEach((pg, pi) => {
      const id = `chap.cours.${L.id}.p${pi + 1}`, tt = `${pre}Leçon ${li + 1} · p.${pi + 1}`;
      if (pg.t === 'text') add(group, id, `${tt} · ${BL[pg.k]}${pg.title ? ' : ' + pg.title : ''}`, { text: pg.html });
      else if (pg.t === 'steps') add(group, id, `${tt} · Exemple : ${pg.title}`, { text: (pg.intro ? pg.intro + '<br>' : '') + pg.steps.map((x, n) => `${n + 1}. ${x}`).join('<br>') });
      else if (pg.t === 'quiz') pg.qs.forEach((q, n) => { if (q.p) add(group, `${id}.q${n + 1}`, `${tt} · ${pg.title} ${n + 1}`, { text: `${q.fig ? `[${(q.fig.thal || q.fig.ombre ? ThalKit : q.fig.graph ? FoncKit : q.fig.stbars || q.fig.pie || q.fig.hist || q.fig.boxp ? StatKit : q.fig.pscale || q.fig.bag || q.fig.wheel || q.fig.pcards || q.fig.target || q.fig.venn || q.fig.pfreq ? ProbaKit : q.fig.geo ? AireKit : PythKit).figText(q.fig)}]<br>` : ''}${q.p}<br>${q.c.map((x, m) => ([].concat(q.a).includes(m) ? '✓ ' : '• ') + x).join('<br>')}<br><em>${q.e}</em>` }); });
      else if (pg.t === 'build') add(group, id, `${tt} · ${pg.title}`, { text: pg.tasks.map(t => t.say).join('<br>') });
      else if (pg.t === 'lesson') add(group, id, `${tt} · Manipulation`, { text: pg.html });
    }));
  },

  _cache: null,
  // Tous les contenus : { id, group, title, text } (texte fixe) ou { id, group, title, q: () => question } (modèle tiré au hasard)
  items() {
    if (this._cache) return this._cache;
    const out = [], c = CHAPTERS.pct, add = (group, id, title, o) => out.push({ id, group, title, ...o });
    for (const id of CHAPTER_ORDER) this._course(CHAPTERS[id], id === 'pct' ? 'chap' : id, id === 'pct' ? '' : SKILLS[CHAPTERS[id].skill].skill + ' · ', add);
    for (const k of ['of', 'up', 'down', 'back', 'chain', 'prop', 'evolup', 'evoldown']) add('chap', `chap.coef.${k}`, `Coefficient : modèle ${k}`, { q: () => Chapters.make({ coef: k }) });
    METHODS.pct.recap.forEach((t, i) => add('meth', `meth.pct.recap.${i + 1}`, `Fiche Schémas en barres — à retenir ${i + 1}/${METHODS.pct.recap.length}`, { text: t }));
    c.manip.forEach((m, i) => add('chap', `chap.manip.${i + 1}`, `Manipulation : ${m.title}`, { text: m.text }));
    CHAPTERS.frac.manip.forEach((m, i) => add('frac', `chap.manip.frac.${i + 1}`, `Fractions · Manipulation : ${m.title}`, { text: m.text }));
    for (const id of CHAPTER_ORDER) if (CHAPTERS[id].evalByGrade) [...new Set([...Object.values(CHAPTERS[id].evalByGrade).flat(), ...CHAPTERS[id].eval].map(sp => sp.frac).filter(Boolean))].forEach(k => add(id, `chap.eval.${id}.${k}`, `${SKILLS[CHAPTERS[id].skill].skill} · Évaluation : modèle ${k}`, { q: () => Chapters.make({ frac: k }) }));
    CHAPTERS.prop.manip.forEach((m, i) => add('prop', `chap.manip.prop.${i + 1}`, `Proportionnalité · Manipulation : ${m.title}`, { text: m.text }));
    const rk = new Set();
    CHAPTERS.rel.manip.forEach((m, i) => add('rel', `chap.manip.rel.${i + 1}`, `Nombres relatifs · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.rel.eval, ...CHAPTERS.rel.evalByGrade[3], ...CHAPTERS.rel.evalByGrade[4]].forEach(sp => [].concat(sp.rel).forEach(k => { const key = k + (sp.o ? '.' + Object.entries(sp.o).join('').replace(/,/g, '') : ''); if (rk.has(key)) return; rk.add(key); add('rel', `chap.eval.rel.${key}`, `Nombres relatifs · Évaluation : modèle ${key}`, { q: () => Chapters.make({ rel: k, o: sp.o }) }); }));
    [...CHAPTERS.lit.evalByGrade[1], ...CHAPTERS.lit.eval, ...CHAPTERS.lit.evalByGrade[3], ...CHAPTERS.lit.evalByGrade[4]].forEach((sp, i) => add('lit', `chap.eval.lit.${i}`, `Calcul littéral · Évaluation : modèle E${[6, 5, 4, 3][Math.floor(i / 10)]}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.eq.manip.forEach((m, i) => add('eq', `chap.manip.eq.${i + 1}`, `Équations · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.eq.evalByGrade[1], ...CHAPTERS.eq.eval, ...CHAPTERS.eq.evalByGrade[3], ...CHAPTERS.eq.evalByGrade[4]].forEach((sp, i) => add('eq', `chap.eval.eq.${i}`, `Équations · Évaluation : modèle E${6 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.pyth.manip.forEach((m, i) => add('pyth', `chap.manip.pyth.${i + 1}`, `Pythagore · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.pyth.eval, ...CHAPTERS.pyth.evalByGrade[4]].forEach((sp, i) => add('pyth', `chap.eval.pyth.${i}`, `Pythagore · Évaluation : modèle E${4 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    Object.entries(Stories.INFO).forEach(([k, s]) => add(s.ch === 'pct' ? 'chap' : s.ch, `chap.story.${k}`, `${SKILLS[CHAPTERS[s.ch].skill].skill} · Mini-problème : ${k}`, { q: () => Chapters.make({ story: k }) }));
    [...CHAPTERS.thales.eval, ...CHAPTERS.thales.evalByGrade[4]].forEach((sp, i) => add('thales', `chap.eval.thal.${i}`, `Thalès · Évaluation : modèle E${4 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    [...CHAPTERS.puis.eval, ...CHAPTERS.puis.evalByGrade[4]].forEach((sp, i) => add('puis', `chap.eval.puis.${i}`, `Puissances · Évaluation : modèle E${4 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.puis.manip.forEach((m, i) => add('puis', `chap.manip.puis.${i + 1}`, `Puissances · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.trig.eval, ...CHAPTERS.trig.evalByGrade[4]].forEach((sp, i) => add('trig', `chap.eval.trig.${i}`, `Trigonométrie · Évaluation : modèle E${4 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.trig.manip.forEach((m, i) => add('trig', `chap.manip.trig.${i + 1}`, `Trigonométrie · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.fonc.eval, ...CHAPTERS.fonc.evalByGrade[4]].forEach((sp, i) => add('fonc', `chap.eval.fonc.${i}`, `Fonctions · Évaluation : modèle E${4 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.fonc.manip.forEach((m, i) => add('fonc', `chap.manip.fonc.${i + 1}`, `Fonctions · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.stat.eval, ...CHAPTERS.stat.evalByGrade[3], ...CHAPTERS.stat.evalByGrade[4]].forEach((sp, i) => add('stat', `chap.eval.stat.${i}`, `Statistiques · Évaluation : modèle E${5 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    [...CHAPTERS.proba.eval, ...CHAPTERS.proba.evalByGrade[3], ...CHAPTERS.proba.evalByGrade[4]].forEach((sp, i) => add('proba', `chap.eval.proba.${i}`, `Probabilités · Évaluation : modèle E${5 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.proba.manip.forEach((m, i) => add('proba', `chap.manip.proba.${i + 1}`, `Probabilités · Manipulation : ${m.title}`, { text: m.text }));
    [...CHAPTERS.div.eval, ...CHAPTERS.div.evalByGrade[2], ...CHAPTERS.div.evalByGrade[3], ...CHAPTERS.div.evalByGrade[4]].forEach((sp, i) => add('div', `chap.eval.div.${i}`, `Multiples et diviseurs · Évaluation : modèle E${6 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    [CHAPTERS.ang.eval, ...[2, 3, 4].map(g => CHAPTERS.ang.evalByGrade[g] || [])].flatMap((l, k) => l.map((sp, j) => [sp, 10 * k + j])).forEach(([sp, i]) => add('ang', `chap.eval.ang.${i}`, `Angles · Évaluation : modèle E${6 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.ang.manip.forEach((m, i) => add('ang', `chap.manip.ang.${i + 1}`, `Angles · Manipulation : ${m.title}`, { text: m.text }));
    [CHAPTERS.sym.eval, ...[2, 3, 4].map(g => CHAPTERS.sym.evalByGrade[g] || [])].flatMap((l, k) => l.map((sp, j) => [sp, 10 * k + j])).forEach(([sp, i]) => add('sym', `chap.eval.sym.${i}`, `Symétries · Évaluation : modèle E${6 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.sym.manip.forEach((m, i) => add('sym', `chap.manip.sym.${i + 1}`, `Symétries · Manipulation : ${m.title}`, { text: m.text }));
    [CHAPTERS.algo.eval, ...[2, 3, 4].map(g => CHAPTERS.algo.evalByGrade[g] || [])].flatMap((l, k) => l.map((sp, j) => [sp, 10 * k + j])).forEach(([sp, i]) => add('algo', `chap.eval.algo.${i}`, `Algorithmes · Évaluation : modèle E${6 - Math.floor(i / 10)}-${i % 10 + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.algo.manip.forEach((m, i) => add('algo', `chap.manip.algo.${i + 1}`, `Algorithmes · Manipulation : ${m.title}`, { text: m.text }));
    CHAPTERS.div.manip.forEach((m, i) => add('div', `chap.manip.div.${i + 1}`, `Multiples et diviseurs · Manipulation : ${m.title}`, { text: m.text }));
    CHAPTERS.aire.eval.forEach((sp, i) => add('aire', `chap.eval.aire.${i}`, `Aires et volumes · Évaluation : modèle E6-${i + 1}`, { q: () => Chapters.make(sp) }));
    CHAPTERS.aire.manip.forEach((m, i) => add('aire', `chap.manip.aire.${i + 1}`, `Aires et volumes · Manipulation : ${m.title}`, { text: m.text }));
    CHAPTERS.stat.manip.forEach((m, i) => add('stat', `chap.manip.stat.${i + 1}`, `Statistiques · Manipulation : ${m.title}`, { text: m.text }));
    CHAPTERS.thales.manip.forEach((m, i) => add('thales', `chap.manip.thales.${i + 1}`, `Thalès · Manipulation : ${m.title}`, { text: m.text }));
    const seen = new Set();
    c.eval.forEach(sp => { const k = sp.mk ? `mk.${sp.mk}.${sp.op || ''}` : `gen.${sp.gen}.${sp.d}`; if (seen.has(k)) return; seen.add(k); add('chap', `chap.eval.${k}`, `Évaluation : ${sp.mk ? `modèle ${sp.mk}${sp.op ? ' (' + sp.op + ')' : ''}` : `${sp.gen} ${sp.d}`}`, { q: () => Chapters.make(sp) }); });
    for (const id of Object.keys(METHODS).filter(x => x !== 'pct')) METHODS[id].recap.forEach((t, i) => add('meth', `meth.${id}.${i + 1}`, `${METHODS[id].name} — à retenir ${i + 1}/${METHODS[id].recap.length}`, { text: t }));
    for (const diff of ['easy', 'medium', 'hard']) ExerciseGenerators.KINDS[diff].forEach((k, i) => {
      const lab = { easy: 'facile', medium: 'moyen', hard: 'difficile' }[diff];
      add('q:' + k.cat, `q.${diff}.${i}`, `Modèle ${lab} n° ${i + 1} (classe ${k.grade}e)`, { q: () => ExerciseGenerators.fromModel(diff, i) });
    });
    return (this._cache = out);
  },
  inGroup(g) { return this.items().filter(it => it.group === g); },

  // Avis enregistré ; pour un texte fixe, un avis devient « à revoir » si le texte a changé depuis
  get(it) {
    const r = state.review[it.id]; if (!r) return null;
    if (it.text !== undefined && r.h && r.h !== this.hash(it.text)) return r.s === 'ok' ? null : { ...r, s: 'fix' };   // texte changé : un drapeau devient « corrigé, à re-valider »
    return r;
  },
  set(it, status, comment, snapshot) {
    state.review[it.id] = { n: String(it.title || '').slice(0, 120), s: status, c: String(comment || '').trim().slice(0, CONFIG.REVIEW_COMMENT_MAX), x: String(snapshot || '').slice(0, CONFIG.REVIEW_SNAPSHOT_MAX), t: Date.now(), h: it.text !== undefined ? this.hash(it.text) : '' };
    Storage.save();
  },
  clear(it) { delete state.review[it.id]; Storage.save(); },
  stats(g) {
    const list = g ? this.inGroup(g) : this.items(), s = { total: list.length, ok: 0, flag: 0, fix: 0, todo: 0 };
    for (const it of list) { const r = this.get(it); if (!r) s.todo++; else if (r.s === 'flag') s.flag++; else if (r.s === 'fix') s.fix++; else s.ok++; }
    return s;
  },
  // Premier contenu pas encore relu d'un groupe (à partir de `from`), sinon -1
  nextTodo(g, from = 0) { const l = this.inGroup(g); for (let k = 0; k < l.length; k++) { const j = (from + k) % l.length; { const r = this.get(l[j]); if (!r || r.s === 'fix') return j; } } return -1; },

  // Toutes les notes « à changer » (contenus fixes ou écrans quelconques), triées par identifiant
  flags() { return Object.keys(state.review).filter(k => state.review[k].s === 'flag').sort().map(k => ({ id: k, ...state.review[k] })); },
  // Texte à coller dans la conversation : un seul lot
  exportText() {
    const flags = this.flags();
    if (!flags.length) return '';
    return `RELECTURE TikiMaths — ${flags.length} à changer\n\n` + flags.map(r => `[${r.id}] ${r.n || ''}\n  contenu : ${r.x || '(non enregistré)'}\n  à changer : ${r.c || '(pas de commentaire)'}`).join('\n\n');
  },
  remove(id) { delete state.review[id]; Storage.save(); },
  // Premier groupe qui a encore du travail (à relire ou à re-valider) : { g, i } ou null
  resume() { for (const g of this.groups()) { const i = this.nextTodo(g.id); if (i >= 0) return { g: g.id, i }; } return null; },
  // Drapeaux traités : ils passent en « corrigé, à re-valider » (🔧) et ne sont plus exportés ; ✅ restent
  clearFlags() { for (const k of Object.keys(state.review)) if (state.review[k].s === 'flag') state.review[k].s = 'fix'; Storage.save(); }
};
