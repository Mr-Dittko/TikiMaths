/* ===== 5 · ENGINE LEXIQUE « Demande à Tiki » : cherche une fiche écrite d'avance. Ni internet, ni intelligence artificielle, rien n'est enregistré. Aucun DOM. ===== */
const Lexicon = {
  STOP: new Set('c est ce que qu quoi qui quel quelle un une le la les l de du des d en a au aux et ou par sur dans avec pour entre on se s je tu il elle j m me moi mon ma mes son sa ses cest ca comment pourquoi appelle appele appeler dit dire definition definir veut signifie sens explique expliquer moi donne donner mot svp stp tiki calcule calculer trouver trouve faire fait'.split(' ')),
  // « L'Abscisses ? » → « abscisse » : sans accents, majuscules, ponctuation, petits mots ni pluriel
  // « en fonction de » reste un seul mot : sinon il se confondrait avec « fonction »
  norm(text) {
    const t = String(text || '').toLowerCase().replace(/œ/g, 'oe').replace(/π/g, ' pi ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([%√])/g, ' $1 ').replace(/[^a-z0-9%√²]+/g, ' ').replace(/\ben ([a-z]{6,9}) d[eu]?\b/g, (m, w) => (this.dist(w.replace(/s$/, ''), 'fonction') < 2 ? 'enfonction' : m)).trim().split(' ').filter(Boolean);
    const k = t.filter(w => !this.STOP.has(w)); return (k.length ? k : t).map(w => (w.length > 3 ? w.replace(/[sx]$/, '') : w));
  },
  _index() {
    if (this._keys) return this._keys;
    const ks = []; LEXICON.forEach((c, id) => [c.w, ...c.al, ...c.er].forEach((t, i) => ks.push({ k: this.norm(t), id, name: !i, bad: i > c.al.length })));
    LEXICON_SOON.forEach(t => ks.push({ k: this.norm(t), id: -1, w: t })); return (this._keys = ks.sort((a, b) => b.k.length - a.k.length));
  },
  card(w) { return LEXICON.find(c => c.w === w) || null; },
  lesson(c) { for (const id of CHAPTER_ORDER) { const L = CHAPTERS[id].course.find(l => l.id === c.l); if (L) return { id, L }; } return null; },
  see(c) { return c.see.filter(w => this.card(w)); },   // un mot voisin sans fiche n'est pas proposé
  // Nombre de lettres à changer, ajouter, enlever ou échanger
  dist(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
    return d[a.length][b.length];
  },
  _max(n) { return (CONFIG.LEXICON.TYPOS.find(([len]) => n >= len) || [0, 0])[1]; },
  // Mots les plus proches (fautes de frappe, début de mot)
  near(text, max = CONFIG.LEXICON.NEAR) {
    const q = this.norm(text), s = q.join(' '), best = {}; if (s.length < CONFIG.LEXICON.MIN_CHARS) return [];
    const put = (id, v) => { if (id >= 0 && (best[id] === undefined || v < best[id])) best[id] = v; };
    for (const { k, id, name, bad } of this._index()) {
      const t = k.join(' '); if (name && t.startsWith(s)) put(id, 0); else if (t.startsWith(s) || (name && k.some(w => w.startsWith(s)))) put(id, 0.5);
      const d = this.dist(s, t); if (d <= (bad ? 1 : this._max(s.length))) put(id, name && k.length > 1 ? d / 2 : d);   // toute l'expression, à une lettre près, passe avant un seul mot commun (« droit »)
      const same = name ? k.filter(x => q.includes(x)).length : 0;   // deux mots communs (« angle droit ») passent avant un seul (« droit »)
      for (const w of q) for (const x of name ? k : k.length === 1 ? k : []) if (w.length > 3 && x !== 'nombre' && x !== 'calcul') { const e = this.dist(w, x); if (e <= this._max(w.length)) put(id, e + (same > 1 ? 0.4 : 0.6)); }
    }
    return Object.keys(best).sort((a, b) => best[a] - best[b] || LEXICON[a].w.length - LEXICON[b].w.length).slice(0, max).map(i => LEXICON[i]);
  },
  // { kind: 'card', card } | { kind: 'many', cards } (plusieurs mots connus) | { kind: 'soon', word } | { kind: 'none', cards: les plus proches } | { kind: 'empty' }
  find(text) {
    const q = this.norm(text); if (!q.length) return { kind: 'empty' };
    const used = q.map(() => false), ids = []; let soon = null;
    for (const { k, id, w } of this._index()) for (let i = 0; i + k.length <= q.length; i++) if (k.every((x, j) => x === q[i + j] && !used[i + j])) { k.forEach((_, j) => { used[i + j] = true; }); if (id >= 0) { if (!ids.includes(id)) ids.push(id); } else soon = soon || w; }
    // « qutrième proportionnelle » : une seule partie est reconnue, mais un mot connu ressemble à toute la question
    if (ids.length === 1 && used.includes(false)) { const s = q.join(' '), [, c] = LEXICON.map((x, i) => [i !== ids[0] && this.norm(x.w).length > 1 ? this.dist(s, this.norm(x.w).join(' ')) : 99, x]).filter(([d]) => d <= this._max(s.length)).sort((a, b) => a[0] - b[0])[0] || []; if (c) return { kind: 'none', cards: [c, LEXICON[ids[0]]] }; }
    if (ids.length === 1) return { kind: 'card', card: LEXICON[ids[0]] };
    if (ids.length) return { kind: 'many', cards: ids.slice(0, CONFIG.LEXICON.MANY).map(i => LEXICON[i]) };
    const cards = soon ? [] : this.near(text), s = q.join(' ');
    if (!soon && !cards.length) soon = LEXICON_SOON.find(t => this.dist(s, this.norm(t).join(' ')) <= this._max(s.length)) || null;   // « équasion »
    return soon ? { kind: 'soon', word: soon } : { kind: 'none', cards };
  }
};
