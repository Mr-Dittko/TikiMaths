/* ===== 3 · STATE : état + sauvegarde localStorage + migrations ===== */
// Progression d'un chapitre (état vierge)
function blankChapter() { return { course: {}, lessons: {}, pos: {}, cahier: {}, manip: {}, evals: [], best: 0, passDays: [], lastPassT: 0 }; }
function createDefaultState() {
  return {
    version: CONFIG.SAVE_VERSION,
    questionHistory: [],   // [{ key, question, correctCount, wrongCount, lastSeen }] : répétition espacée
    recentQ: [],           // clés des dernières questions posées (anti-répétition)
    methods: MethodKit.blankState(),  // Carnet de méthodes : étoiles, offres, rappels
    settings: { asked: false, grade: CONFIG.GRADE_DEFAULT, theme: CONFIG.THEME_DEFAULT, textSize: CONFIG.TEXT_SIZE_DEFAULT },   // réglages de l'élève
    catStats: Object.fromEntries(Object.keys(SKILLS).map(k => [k, { ok: 0, total: 0, recent: [] }])),          // par compétence : { ok, total, recent: [0|1…] } (maîtrise = fenêtre glissante)
    sessions: [],          // séries terminées : { t, cat, grade, ok, total, sec }
    days: { streak: 0, best: 0, last: '', done: [] },      // série de jours consécutifs ; last = 'AAAA-MM-JJ' (heure locale) ; done = jours travaillés (v14)
    daily: { day: '', step: 0, ks: [], next: null, from: 0, open: '', res: {}, mode: '' },   // « Mes 5 minutes » : séance du jour (v14, voir 5-engine-daily.js)
    reviews: {},           // révision espacée : { 'chapitre:leçon': { b: palier, d: prochain jour } } (v14)
    exam: null,            // « J'ai un contrôle » : { ks, due, log } (v21, voir 5-engine-exam.js)
    homework: { list: [], seen: [] },   // « Travail de la classe » (v15, voir 5-engine-homework.js)
    brevet: { skip: [], clock: true, evals: [], cur: null, miss: {}, themes: {}, pb: {}, blanc: { cur: null, evals: [] } },   // mode Brevet (v17 à v20, voir 5-engine-brevet.js)
    chapters: Object.fromEntries(CHAPTER_ORDER.map(id => [id, blankChapter()])),   // parcours des chapitres : étapes, évaluations
    lastChapter: CHAPTER_ORDER[0],   // dernier chapitre ouvert : affiché sur l’accueil
    hero: { id: '', asked: false, floor: 0 },   // personnage choisi (id) ; asked = l'écran de choix a déjà été proposé ; floor = stade déjà acquis avec l'ancien rythme (0 : aucun)
    algo: { lv: 0 },       // jeu « L'expédition » : missions réussies à la suite (v24)
    stories: {},           // mini-problèmes réussis : { nom: 1 avec un coup de pouce | 2 sans aide } (v25)
    storyDays: {},         // ceux qui comptent pour le personnage : { nom: jour 'AAAA-MM-JJ' | '' si jour inconnu } (v26)
    collection: { got: {} },   // images à collectionner : { got: { idImage: horodatage } }
    teacher: false,        // mode enseignant ouvert sur cet appareil (v16)
    reviewOn: false,       // mode relecture enseignant actif (barre ✅ / 🔧 en bas de chaque écran)
    review: {}             // relecture enseignant : { idContenu: { s:'ok'|'flag', c:commentaire, x:contenu, t, h } }
  };
}
let state = createDefaultState();

const Storage = {
  // Stade déjà acquis avec la règle de la version qui a fait la sauvegarde (0 : aucun). Les anciennes règles sont écrites ici, pas dans CONFIG
  _heroFloor(v, floor, chapters) {
    const won = Object.values(chapters).filter(c => c.passDays.length >= CONFIG.EVAL_PASS_DAYS), had = won.length, best = won.filter(c => c.best >= CONFIG.EVAL_TOP_PCT).length;
    if (v >= 26) return floor;
    const AT = [0, 1, 4, 9], TOP = v >= 23 ? [0, 0, 1, 4] : [0, 0, 0, 0], now = AT.filter((x, i) => had >= x && best >= TOP[i]).length;   // v22 à v25
    return v >= 22 ? Math.max(floor, now > 1 ? now : 0) : had ? 1 + had : 0;   // avant la v22 : un stade par chapitre validé
  },
  _migrateMethods(raw) {
    const m = raw && typeof raw === 'object' ? raw : {};
    const out = MethodKit.blankState(), num = v => (Number.isFinite(v) && v > 0 ? v : 0);
    out.gap = num(m.gap);
    for (const id of Object.keys(METHODS)) {
      const o = m[id] && typeof m[id] === 'object' ? m[id] : {};
      out[id] = { lesson: !!o.lesson, workshop: !!o.workshop, gold: !!o.gold, recent: (Array.isArray(o.recent) ? o.recent : []).filter(v => v === 0 || v === 1).slice(-CONFIG.METHODS.GOLD_WINDOW),
        wrong: num(o.wrong), offers: num(o.offers), passes: num(o.passes), snooze: num(o.snooze), best: num(o.best),
        accepted: num(o.accepted), declined: num(o.declined), lessons: num(o.lessons), exp: !!o.exp, kinds: {} };
      const ks = o.kinds && typeof o.kinds === 'object' ? o.kinds : {};
      for (const k of Object.keys(ks).slice(0, 20)) if (ks[k] && typeof ks[k] === 'object') out[id].kinds[k] = { ok: num(ks[k].ok), total: Math.max(num(ks[k].total), num(ks[k].ok)) };
    }
    return out;
  },

  // v4 : parcours des chapitres (étapes cochées, évaluations, jours de réussite)
  _migrateChapters(raw) {
    const out = {}, src = raw && typeof raw === 'object' ? raw : {}, num = v => (Number.isFinite(v) && v > 0 ? v : 0), str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    for (const id of CHAPTER_ORDER) {
      const o = src[id] && typeof src[id] === 'object' ? src[id] : {}, ch = CHAPTERS[id], c = blankChapter();
      const flags = (obj, keys) => Object.fromEntries(keys.map(k => [k, !!(obj && obj[k])]));
      c.course = flags(o.course, (ch.course || []).map(l => l.id));   // v7 : leçons du cours terminées
      c.lessons = flags(o.lessons, ch.lessons);
      c.cahier = flags(o.cahier, (ch.course || []).filter(l => l.pages.some(x => x.t === 'cahier')).map(l => l.id));   // v11 : bilans recopiés au cahier
      for (const l of ch.course || []) {   // v10 : position dans chaque leçon du cours (page en cours, page la plus avancée)
        const p = o.pos && o.pos[l.id], top = l.pages.length - 1, cl = v => Math.min(top, Math.max(0, Number.isInteger(v) ? v : 0));
        if (p && typeof p === 'object') { const max = cl(p.max); c.pos[l.id] = { at: Math.min(cl(p.at), max), max }; }
      }
      c.manip = flags(o.manip, ch.manip.map((_, i) => 'm' + i));
      c.passDays = (Array.isArray(o.passDays) ? o.passDays : []).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-10);
      c.lastPassT = num(o.lastPassT);
      c.evals = (Array.isArray(o.evals) ? o.evals : []).filter(e => e && Number.isFinite(e.t) && Array.isArray(e.items) && e.items.length).slice(-CONFIG.EVAL_KEEP).map(e => ({
        t: e.t, kind: e.kind === 'redo' ? 'redo' : 'full', ok: num(e.ok), total: Math.max(num(e.total), 1), sec: num(e.sec),
        items: e.items.slice(0, 30).filter(it => it && typeof it === 'object').map(it => ({ p: str(it.p, 600), g: str(it.g, 120), c: str(it.c, 120), e: str(it.e, 600), ok: !!it.ok, ref: it.ref && typeof it.ref === 'object' ? it.ref : null, fig: it.fig && typeof it.fig === 'object' ? it.fig : null })) }));
      const whole = c.evals.filter(e => ch.eval.length && e.total >= ch.eval.length).map(e => Math.floor(100 * e.ok / e.total));
      c.best = Math.min(100, Math.max(num(o.best), ...(o.best === undefined ? whole : [])));   // v23 : meilleure note ; avant, retrouvée dans l'historique
      out[id] = c;
    }
    return out;
  },

  _migrateReview(raw) {
    const out = {}, src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}, str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    for (const k of Object.keys(src).slice(0, CONFIG.REVIEW_KEEP)) {
      const r = src[k]; if (!r || typeof r !== 'object' || (r.s !== 'ok' && r.s !== 'flag' && r.s !== 'fix')) continue;
      out[str(k, 60)] = { n: str(r.n, 120), s: r.s, c: str(r.c, CONFIG.REVIEW_COMMENT_MAX), x: str(r.x, CONFIG.REVIEW_SNAPSHOT_MAX), t: Number.isFinite(r.t) ? r.t : 0, h: str(r.h, 12) };
    }
    return out;
  },

  _migrateCollection(raw) {
    const got = raw && raw.got && typeof raw.got === 'object' && !Array.isArray(raw.got) ? raw.got : {}, out = {};
    for (const p of Games.PICTURES) if (Number.isFinite(got[p.id])) out[p.id] = got[p.id];
    return { got: out };
  },

  // v14 : révision espacée et séance du jour
  _migrateReviews(raw) {
    const out = {}, src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    for (const k of Object.keys(src)) { const [id, lid] = k.split(':'), r = src[k]; if (CHAPTERS[id] && CHAPTERS[id].course.some(l => l.id === lid) && r && Number.isInteger(r.b) && /^\d{4}-\d{2}-\d{2}$/.test(r.d)) out[k] = { b: Math.max(0, Math.min(CONFIG.DAILY.STEPS.length - 1, r.b)), d: r.d }; }
    return out;
  },
  _migrateDaily(raw) {
    const blank = createDefaultState().daily, o = raw && typeof raw === 'object' ? raw : {}, known = k => { const [id, lid] = String(k).split(':'); return !!(CHAPTERS[id] && CHAPTERS[id].course.some(l => l.id === lid)); };
    const keys = v => (Array.isArray(v) ? v : []).filter(known), open = known(o.open) ? o.open : '', N = o.next && typeof o.next === 'object' ? o.next : null;
    const next = !N ? null : N.t === 'lesson' && known(N.k) ? { t: 'lesson', k: N.k } : N.t === 'serie' && keys(N.ks).length ? { t: 'serie', ks: keys(N.ks) } : null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.day) || ![0, 1, 2].includes(o.step) || (o.step === 1 && !next)) return { ...blank, open };
    return { day: o.day, step: o.step, ks: keys(o.ks), next, from: Number.isInteger(o.from) && o.from > 0 ? o.from : 0, open, res: Object.fromEntries(Object.entries(o.res && typeof o.res === 'object' ? o.res : {}).filter(([k]) => known(k)).map(([k, v]) => [k, !!v])), mode: ['exam', 'eve'].includes(o.mode) ? o.mode : '' };
  },
  // v21 : contrôle préparé par l'élève
  _migrateExam(raw) {
    const o = raw && typeof raw === 'object' ? raw : {}, known = k => { const [id, lid] = String(k).split(':'); return !!(CHAPTERS[id] && CHAPTERS[id].course.some(l => l.id === lid)); }, day = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(new Date(d + 'T12:00').getTime());
    const ks = [...new Set((Array.isArray(o.ks) ? o.ks : []).filter(known))].slice(0, CONFIG.EXAM.LESSONS), log = o.log && typeof o.log === 'object' ? o.log : {};
    return !ks.length || !day(o.due) ? null : { ks, due: o.due, log: Object.fromEntries(ks.filter(k => log[k] && Number.isInteger(log[k].n) && log[k].n > 0 && day(log[k].d)).map(k => [k, { n: log[k].n, ok: !!log[k].ok, d: log[k].d }])) };
  },

  // v15 : travaux de la classe
  _migrateHomework(raw) {
    const o = raw && typeof raw === 'object' ? raw : {}, known = k => { const [id, lid] = String(k).split(':'); return !!(CHAPTERS[id] && CHAPTERS[id].course.some(l => l.id === lid)); }, keys = v => [...new Set((Array.isArray(v) ? v : []).filter(known))], int = v => (Number.isInteger(v) && v >= 0 ? v : 0), codes = new Set();
    const list = (Array.isArray(o.list) ? o.list : []).filter(w => w && typeof w.c === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(w.due) && keys(w.ks).length && !codes.has(w.c) && codes.add(w.c)).slice(0, CONFIG.HOMEWORK.KEEP).map(w => {
      const ks = keys(w.ks).slice(0, CONFIG.HOMEWORK.LESSONS), r = w.res && typeof w.res === 'object' ? w.res : {};
      return { c: w.c.slice(0, 20), g: Math.min(CONFIG.GRADE_MAX, Math.max(CONFIG.GRADE_MIN, int(w.g))), ks, due: w.due, res: Object.fromEntries(ks.filter(k => r[k] && typeof r[k] === 'object').map(k => [k, { ok: int(r[k].ok), n: Math.max(int(r[k].n), int(r[k].ok)) }])) }; });
    return { list, seen: keys(o.seen) };
  },

  // Sujet en cours : repris seulement s'il est complet et lisible
  _migrateBrevetCur(c, keys) {
    const txt = v => typeof v === 'string', num = v => Number.isFinite(v), okQ = q => q && typeof q === 'object' && keys.includes(q.k) && [q.prompt, q.explain, q.key].every(txt) && SKILLS[q.cat] && Array.isArray(q.choices) && q.choices.length === 4 && q.choices.every(txt) && Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4
      && (!q.typed || num(q.typed.v)) && (!q.answer || (q.answer.t === 'frac' && num(q.answer.n) && num(q.answer.d) && q.answer.d !== 0)) && (!q.figure || typeof q.figure === 'object');
    if (!c || typeof c !== 'object' || !Array.isArray(c.qs) || !c.qs.length || c.qs.length > 20 || !c.qs.every(okQ)) return null;
    const A = Array.isArray(c.ans) ? c.ans : [], n = c.qs.length;
    const ans = c.qs.map((q, i) => { const a = A[i]; if (!a || typeof a !== 'object') return null; if (q.answer) return txt(a.n) && txt(a.d) ? { n: a.n, d: a.d } : null; if (q.typed) return txt(a.text) ? { text: a.text } : null; return Number.isInteger(a.i) && a.i >= 0 && a.i < 4 ? { i: a.i } : null; });
    return { qs: c.qs, ans, i: Number.isInteger(c.i) ? Math.max(0, Math.min(n - 1, c.i)) : 0, ms: num(c.ms) && c.ms > 0 ? c.ms : 0, last: num(c.last) ? c.last : 0 };
  },
  // Exercices de la partie 2 (v19) : progression de chacun
  _migrateBrevetPb(o) {
    const out = {}, int = (v, m) => Number.isInteger(v) && v >= 0 && v <= m;
    for (const p of BREVET_PB) {
      const r = o && typeof o === 'object' ? o[p.id] : null, n = p.qs.length; if (!r || typeof r !== 'object' || !Array.isArray(r.res)) continue;
      const res = r.res.slice(0, n); if (!res.every(v => int(v, 2))) continue;
      const shown = r.shown === true && res.length > 0, q = p.qs[Math.min(n - 1, res.length - (shown ? 1 : 0))], ordOk = Array.isArray(r.ord) && [...r.ord].sort().join() === '0,1,2,3', a = r.a && typeof r.a === 'object' ? r.a : {};
      const best = Array.isArray(r.best) && r.best[1] === n && int(r.best[0], n) ? [r.best[0], n] : null;
      out[p.id] = { res, shown, ord: ordOk ? r.ord : [0, 1, 2, 3], a: q.c ? (ordOk && int(a.i, 3) ? { i: a.i } : null) : typeof a.text === 'string' ? { text: a.text } : null, try: r.try === 1 ? 1 : 0, hint: r.hint === true, best };
    }
    return out;
  },
  _brevetItems(l) { const str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : ''); return l.slice(0, 20).filter(it => it && typeof it === 'object').map(it => ({ k: str(it.k, 20), les: str(it.les, 20), p: str(it.p, 700), g: str(it.g, 120), c: str(it.c, 120), e: str(it.e, 600), ok: !!it.ok, fig: it.fig && typeof it.fig === 'object' ? it.fig : null })); },
  // Brevet blanc (v20) : épreuve en cours et derniers résultats
  _migrateBrevetBlanc(o, keys) {
    const b = o && typeof o === 'object' ? o : {}, num = v => (Number.isFinite(v) && v > 0 ? v : 0), c = b.cur, S = c && BREVET_BLANC.find(x => x.id === c.id), auto = S ? Storage._migrateBrevetCur(c.auto, keys) : null, at = (l, e, i) => (Array.isArray(l) && Array.isArray(l[e]) ? l[e][i] : null), ordOk = r => Array.isArray(r) && [...r].sort().join() === '0,1,2,3';
    const cur = auto ? { id: S.id, step: c.step === 2 ? 2 : 1, auto, ans: S.exos.map((x, e) => x.qs.map((q, i) => { const a = at(c.ans, e, i); if (!a || typeof a !== 'object') return null; if (!q.c) return typeof a.text === 'string' ? { text: a.text } : null; return ordOk(at(c.ord, e, i)) && Number.isInteger(a.i) && a.i >= 0 && a.i < 4 ? { i: a.i } : null; })), ord: S.exos.map((x, e) => x.qs.map((q, i) => { const r = at(c.ord, e, i); return ordOk(r) ? r : [0, 1, 2, 3]; })), ms: num(c.ms), last: num(c.last) } : null;
    const okEv = v => { const s = v && BREVET_BLANC.find(x => x.id === v.id); return !!s && Number.isFinite(v.t) && v.auto && Array.isArray(v.auto.items) && v.auto.items.some(x => x && typeof x === 'object') && Array.isArray(v.ex) && v.ex.length === s.exos.length && s.exos.every((x, e) => Array.isArray(v.ex[e]) && v.ex[e].length === x.qs.length && v.ex[e].every(r => r && typeof r === 'object')); };
    return { cur, evals: (Array.isArray(b.evals) ? b.evals : []).filter(okEv).slice(-CONFIG.BREVET.BLANC_KEEP).map(v => { const items = Storage._brevetItems(v.auto.items); return { t: v.t, id: v.id, sec: [0, 1].map(k => num(Array.isArray(v.sec) ? v.sec[k] : 0)), auto: { ok: items.filter(x => x.ok).length, total: items.length, items }, ex: v.ex.map(l => l.map(r => ({ g: typeof r.g === 'string' ? r.g.slice(0, 120) : '', ok: !!r.ok }))), self: Array.isArray(v.self) && v.self.length === CONFIG.BREVET.BLANC_SELF.length ? v.self.map(Boolean) : null }; }) };
  },
  // v17 : mode Brevet ; v18 : sujet en cours, types ratés (miss), dernier résultat par thème (themes)
  _migrateBrevet(raw) {
    const o = raw && typeof raw === 'object' ? raw : {}, num = v => (Number.isFinite(v) && v > 0 ? v : 0), str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : ''), items = BrevetKit.SLOTS.flatMap(s => s.items), keys = items.map(it => it.les || it.k), obj = v => (v && typeof v === 'object' ? v : {}), int = v => Number.isInteger(v) && v >= 0;
    return { skip: [...new Set((Array.isArray(o.skip) ? o.skip : []).filter(k => keys.includes(k)))], clock: o.clock !== false, cur: Storage._migrateBrevetCur(o.cur, items.map(it => it.k)),
      miss: Object.fromEntries(Object.entries(obj(o.miss)).filter(([k, v]) => items.some(it => it.k === k) && int(v) && v > 0).map(([k, v]) => [k, Math.min(v, CONFIG.BREVET.MISS_MAX)])),
      themes: Object.fromEntries(Object.entries(obj(o.themes)).filter(([k, v]) => BrevetKit.SLOTS.some(s => s.id === k) && Array.isArray(v) && int(v[0]) && int(v[1]) && v[1] > 0 && v[0] <= v[1]).map(([k, v]) => [k, [v[0], v[1]]])), pb: Storage._migrateBrevetPb(o.pb), blanc: Storage._migrateBrevetBlanc(o.blanc, items.map(it => it.k)),
      evals: (Array.isArray(o.evals) ? o.evals : []).filter(e => e && Number.isFinite(e.t) && Array.isArray(e.items) && e.items.length).slice(-CONFIG.BREVET.KEEP).map(e => { const items = Storage._brevetItems(e.items); return { t: e.t, ok: items.filter(x => x.ok).length, total: Math.max(items.length, 1), sec: num(e.sec), items }; }) };
  },

  // Fusionne une sauvegarde (éventuellement ancienne ou abîmée) avec l'état par défaut : ne casse jamais
  migrate(saved) {
    const def = createDefaultState();
    if (!saved || typeof saved !== 'object') return def;
    const merged = { ...def, ...saved, version: CONFIG.SAVE_VERSION };
    merged.questionHistory = (Array.isArray(merged.questionHistory) ? merged.questionHistory : []).filter(h => h && typeof h.key === 'string');
    merged.recentQ = (Array.isArray(merged.recentQ) ? merged.recentQ : []).filter(k => typeof k === 'string').slice(-CONFIG.RECENT_MEMORY);
    merged.methods = Storage._migrateMethods(merged.methods);
    // v2 : réglages, bilan par compétence, historique des séries, série de jours
    const num = v => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
    const st = merged.settings && typeof merged.settings === 'object' ? merged.settings : {};
    merged.settings = {
      asked: st.asked === true,   // v12 : la classe a été choisie (écran du 1er lancement)
      grade: Number.isInteger(st.grade) && st.grade >= CONFIG.GRADE_MIN && st.grade <= CONFIG.GRADE_MAX ? st.grade : CONFIG.GRADE_DEFAULT,
      theme: CONFIG.THEMES.some(t => t.id === st.theme) ? st.theme : CONFIG.THEME_DEFAULT,           // v3 : thème
      textSize: CONFIG.TEXT_SIZES.some(t => t.id === st.textSize) ? st.textSize : CONFIG.TEXT_SIZE_DEFAULT   // v3 : taille du texte
    };
    const cs = merged.catStats && typeof merged.catStats === 'object' ? merged.catStats : {};
    merged.catStats = {};
    for (const k of Object.keys(SKILLS)) {
      const o = cs[k] && typeof cs[k] === 'object' ? cs[k] : {};
      const recent = (Array.isArray(o.recent) ? o.recent : []).filter(v => v === 0 || v === 1).slice(-CONFIG.MASTERY_WINDOW);
      merged.catStats[k] = { ok: num(o.ok), total: Math.max(num(o.total), num(o.ok)), recent };
    }
    merged.sessions = (Array.isArray(merged.sessions) ? merged.sessions : [])
      .filter(x => x && Number.isFinite(x.t) && Number.isFinite(x.ok) && Number.isFinite(x.total) && x.total > 0)
      .map(x => ({ t: x.t, cat: typeof x.cat === 'string' ? x.cat : null, grade: num(x.grade) || CONFIG.GRADE_DEFAULT, ok: Math.min(num(x.ok), num(x.total)), total: num(x.total), sec: num(x.sec) }))
      .slice(-CONFIG.SESSIONS_MAX);
    const d = merged.days && typeof merged.days === 'object' ? merged.days : {};
    merged.chapters = Storage._migrateChapters(merged.chapters);
    merged.lastChapter = CHAPTER_ORDER.includes(merged.lastChapter) ? merged.lastChapter : CHAPTER_ORDER[0];   // v13
    merged.review = Storage._migrateReview(merged.review);   // v5
    merged.reviewOn = merged.reviewOn === true;   // v9
    merged.teacher = merged.teacher === true;   // v16
    merged.collection = Storage._migrateCollection(merged.collection);   // v8
    const hr = merged.hero && typeof merged.hero === 'object' ? merged.hero : {};   // v6 : personnage
    // v22 : nouveau rythme d'évolution. Avant, un stade par chapitre validé : l'élève garde le stade qu'il avait
    // v23 : il faut aussi des chapitres maîtrisés ; v26 : et des problèmes réussis. Un stade déjà atteint avec une ancienne règle est gardé
    const top = CONFIG.HERO_AT.length, floor = Storage._heroFloor(saved.version, num(hr.floor), merged.chapters);
    merged.hero = { id: CONFIG.HERO_IDS.includes(CONFIG.HERO_OLD[hr.id] || hr.id) ? CONFIG.HERO_OLD[hr.id] || hr.id : '', asked: !!hr.asked, floor: Math.min(top, floor) };
    merged.days = { streak: num(d.streak), best: Math.max(num(d.best), num(d.streak)), last: /^\d{4}-\d{2}-\d{2}$/.test(d.last) ? d.last : '' };
    const dayOf = t => { const x = new Date(t), p = n => String(n).padStart(2, '0'); return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`; };   // v14 : jours travaillés (anciennes sauvegardes : retrouvés dans les séries)
    merged.days.done = [...new Set((Array.isArray(d.done) ? d.done : [...merged.sessions.map(x => dayOf(x.t)), merged.days.last]).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)))].sort().slice(-CONFIG.DAILY.KEEP_DAYS);
    merged.reviews = Storage._migrateReviews(merged.reviews); merged.daily = Storage._migrateDaily(merged.daily); merged.homework = Storage._migrateHomework(merged.homework); merged.exam = Storage._migrateExam(merged.exam); merged.brevet = Storage._migrateBrevet(merged.brevet);
    { const n = merged.algo && typeof merged.algo === 'object' ? merged.algo.lv : 0; merged.algo = { lv: Number.isInteger(n) ? Math.max(0, Math.min(QuestGames.LEVELS.length, n)) : 0 }; }   // v24
    { const o = merged.stories && typeof merged.stories === 'object' ? merged.stories : {}; merged.stories = Object.fromEntries(Object.keys(Stories.INFO).filter(k => o[k] === 1 || o[k] === 2).map(k => [k, o[k]])); }   // v25
    { const o = merged.storyDays && typeof merged.storyDays === 'object' ? merged.storyDays : {}, old = !(saved.version >= 26);   // v26 : les problèmes réussis avant la règle comptent tous
      merged.storyDays = Object.fromEntries(Object.keys(merged.stories).filter(k => old || typeof o[k] === 'string').map(k => [k, !old && /^\d{4}-\d{2}-\d{2}$/.test(o[k]) ? o[k] : ''])); }
    return merged;
  },

  load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(CONFIG.SAVE_KEY)); } catch (e) { raw = null; }
    state = Storage.migrate(raw);
    return state;
  },
  reset() { state = createDefaultState(); Storage.save(); return state; },
  save() { try { localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify(state)); } catch (e) {} }
};
