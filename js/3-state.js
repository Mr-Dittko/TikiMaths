/* ===== 3 · STATE : état + sauvegarde localStorage + migrations ===== */
function createDefaultState() {
  return {
    version: CONFIG.SAVE_VERSION,
    questionHistory: [],   // [{ key, question, correctCount, wrongCount, lastSeen }] : répétition espacée
    recentQ: [],           // clés des dernières questions posées (anti-répétition)
    methods: MethodKit.blankState(),  // Carnet de méthodes : étoiles, offres, rappels
    settings: { grade: CONFIG.GRADE_DEFAULT, theme: CONFIG.THEME_DEFAULT, textSize: CONFIG.TEXT_SIZE_DEFAULT },   // réglages de l'élève
    catStats: Object.fromEntries(Object.keys(SKILLS).map(k => [k, { ok: 0, total: 0, recent: [] }])),          // par compétence : { ok, total, recent: [0|1…] } (maîtrise = fenêtre glissante)
    sessions: [],          // séries terminées : { t, cat, grade, ok, total, sec }
    days: { streak: 0, best: 0, last: '' }       // série de jours consécutifs ; last = 'AAAA-MM-JJ' (heure locale)
  };
}
let state = createDefaultState();

const Storage = {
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
    merged.days = { streak: num(d.streak), best: Math.max(num(d.best), num(d.streak)), last: /^\d{4}-\d{2}-\d{2}$/.test(d.last) ? d.last : '' };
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
