/* ===== 5 · ENGINE BACKUP : code de sauvegarde (export / import sans compte). ZÉRO DOM =====
   Format : « TM1.<somme>.<données> » ; données = JSON compressé (deflate) en base64url, ou JSON brut si la compression n'existe pas (préfixe « r »). */
const Backup = {
  _b64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  _unb64(str) { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); const out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out; },
  _sum(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); },
  async _pipe(bytes, stream) { const w = stream.writable.getWriter(); w.write(bytes); w.close(); return new Uint8Array(await new Response(stream.readable).arrayBuffer()); },
  canCompress() { return typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined' && typeof Response !== 'undefined'; },

  // Ce qu'on emporte : tout sauf la mémoire courte ; seules les questions ratées gardent leur texte
  snapshot() {
    const s = JSON.parse(JSON.stringify(state));
    s.recentQ = [];
    s.questionHistory = s.questionHistory.filter(h => h.wrongCount > h.correctCount).slice(-CONFIG.BACKUP_HISTORY_KEEP);
    for (const id of Object.keys(s.chapters || {})) s.chapters[id].evals = s.chapters[id].evals.slice(-CONFIG.BACKUP_EVALS_KEEP);   // les anciennes évaluations restent sur le téléphone d'origine
    s.brevet.cur = null; s.brevet.blanc.cur = null; s.brevet.blanc.evals = s.brevet.blanc.evals.slice(-CONFIG.BREVET.BLANC_BACKUP); s.brevet.evals = s.brevet.evals.slice(-CONFIG.BREVET.BACKUP_KEEP);
    return s;
  },
  async export() {
    const json = JSON.stringify(this.snapshot()), raw = new TextEncoder().encode(json);
    const data = this.canCompress() ? 'z' + this._b64(await this._pipe(raw, new CompressionStream('deflate-raw'))) : 'r' + this._b64(raw);
    return `${CONFIG.BACKUP_PREFIX}.${this._sum(data)}.${data}`;
  },
  // Renvoie { ok: true, state } ou { ok: false, error } ; ne touche jamais à l'état courant (c'est à l'appelant d'appliquer)
  async parse(code) {
    try {
      const parts = String(code || '').trim().replace(/\s+/g, '').split('.');
      if (parts.length !== 3 || parts[0] !== CONFIG.BACKUP_PREFIX) return { ok: false, error: 'Ce n’est pas un code TikiMaths.' };
      if (this._sum(parts[2]) !== parts[1]) return { ok: false, error: 'Code abîmé : il manque peut-être un morceau. Recopie-le en entier.' };
      const bytes = this._unb64(parts[2].slice(1));
      let json;
      if (parts[2][0] === 'z') { if (!this.canCompress()) return { ok: false, error: 'Ce téléphone ne sait pas lire ce code.' }; json = new TextDecoder().decode(await this._pipe(bytes, new DecompressionStream('deflate-raw'))); }
      else if (parts[2][0] === 'r') json = new TextDecoder().decode(bytes);
      else return { ok: false, error: 'Code inconnu.' };
      const obj = JSON.parse(json);
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ok: false, error: 'Code vide.' };
      return { ok: true, state: Storage.migrate(obj) };
    } catch (e) { return { ok: false, error: 'Code illisible.' }; }
  },
  async import(code) {
    const r = await this.parse(code);
    if (r.ok) { state = r.state; Storage.save(); }
    return r;
  }
};
