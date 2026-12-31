/* ===== 2 · DATA PLUS TARD : la mise en forme d'une page de cours attend sa première lecture (démarrage rapide). Aucun DOM. ===== */
const Later = { KEYS: ['html', 'intro', 'steps', 'lines', 'qs', 'parts', 'fig'], _q: new WeakMap(), _raw: new WeakMap(),
  // Les mises en forme d'une page attendent sa première lecture, puis se font dans l'ordre demandé
  page(p, fn) {
    const q = this._q; if (q.has(p)) { const l = q.get(p); return l ? l.push(fn) : fn(); }
    const v = {}, ks = this.KEYS.filter(k => k in p), open = () => { const l = q.get(p); if (!l) return; q.set(p, null); this._raw.delete(p); for (const k of ks) Object.defineProperty(p, k, { value: v[k], writable: true, enumerable: true, configurable: true }); l.forEach(f => f()); };
    q.set(p, [fn]); this._raw.set(p, v);
    for (const k of ks) { v[k] = p[k]; Object.defineProperty(p, k, { enumerable: true, configurable: true, get() { open(); return p[k]; }, set(x) { open(); p[k] = x; } }); }
  },
  // La page telle qu'écrite si elle n'est pas encore préparée (la recherche la lit sans la préparer)
  peek(p) { const v = this._raw.get(p); if (!v) return p; const o = {}; for (const k of Object.keys(p)) o[k] = k in v ? v[k] : p[k]; return o; },
  // Titre et objectif de la leçon : tout de suite. Pages : plus tard
  tidy(list, raw) { for (const l of list) { const t = { ...l, pages: [] }, P = l.pages; raw([t]); Object.assign(l, t, { pages: P }); for (const p of P) this.page(p, () => raw([{ title: '', pages: [p] }])); } }
};
