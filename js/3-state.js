/* ===== 3 · STATE : état + sauvegarde localStorage + migrations ===== */
function createDefaultState() {
  return {
    version: CONFIG.SAVE_VERSION,
    questionHistory: [],   // [{ key, question, correctCount, wrongCount, lastSeen }] : répétition espacée
    recentQ: [],           // clés des dernières questions posées (anti-répétition)
    methods: MethodKit.blankState()   // Carnet de méthodes : étoiles, offres, rappels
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
    return merged;
  },

  load() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(CONFIG.SAVE_KEY)); } catch (e) { raw = null; }
    state = Storage.migrate(raw);
    return state;
  },
  save() { try { localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify(state)); } catch (e) {} }
};
