/* ===== 5 · ENGINE CODE DE REPRISE : code COURT à recopier à la main (ex. K7QM-4TZ9-WH2P-8XNB-4T). ZÉRO DOM =====
   Il garde l'ESSENTIEL : classe, personnage, collection, série de jours, par chapitre les leçons faites / bilans écrits / exercices / manipulations,
   jours de réussite, meilleure note d'évaluation, étoiles des méthodes. PERDU (le fichier .tikimaths garde tout) : questions à revoir, historique des séries,
   position exacte dans une leçon, détail des évaluations, pseudo-notes de relecture.
   Format (bits) : version 4 · clé de contrôle 15 · champs fixes (voir fields). Alphabet « Crockford » (sans I, L, O, U ; O→0, I/L→1 acceptés).
   ÉVOLUTION : les listes ci-dessous ne font que GROSSIR (ajouter À LA FIN, sans dépasser la largeur réservée) ; un test le vérifie. Changer un champ = nouvelle VERSION. */
const Recovery = {
  VERSION: 1,
  ALPHA: '0123456789ABCDEFGHJKMNPQRSTVWXYZ',
  PICS: ['lagon', 'tortue', 'pirogue', '', '', '', '', ''],                       // 8 cases (images de la collection)
  METHOD_IDS: ['pct', 'proba', 'propor', 'stats', 'interet'],                                          // 5 cases × 3 bits (leçon, atelier, or)
  CH: { pct: {
    course: ['l1', 'l2', 'l3', 'l9', 'l7', 'l4', 'l5', 'l10', 'l11', 'l12', 'l8', 'l6', '', '', '', ''],   // 16 cases : leçons terminées
    cahier: ['l1', 'l2', 'l3', 'l9', 'l7', 'l4', 'l5', 'l10', 'l11', 'l12', 'l8', 'l6', '', '', '', ''],   // 16 cases : bilans écrits
    lessons: ['part', 'whole', 'chain', 'rep'],                                   // 4 cases : leçons du Carnet
    manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] } },                  // 8 cases : manipulations
  // Champs fixes, dans l'ordre : [nom, nombre de bits]
  fields() {
    const f = [['grade', 2], ['asked', 1], ['hero', 3], ['heroAsked', 1], ['streak', 9], ['best', 9], ['pics', 8]];
    for (const id of Object.keys(this.CH)) f.push([id + '.course', 16], [id + '.cahier', 16], [id + '.lessons', 4], [id + '.manip', 8], [id + '.pass', 2], [id + '.eval', 7]);
    f.push(['methods', 15]);
    return f;
  },
  _flags(list, has) { return list.reduce((a, k, i) => a | (k && has(k) ? 1 << (list.length - 1 - i) : 0), 0); },
  _unflags(list, v) { const o = {}; list.forEach((k, i) => { if (k && (v >> (list.length - 1 - i)) & 1) o[k] = true; }); return o; },
  _put(bits, v, n) { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); },
  _get(bits, pos, n) { let v = 0; for (let i = 0; i < n; i++) v = (v << 1) | (bits[pos.i++] || 0); return v; },
  _cap(v, n) { return Math.max(0, Math.min((1 << n) - 1, Math.floor(Number.isFinite(v) ? v : 0))); },
  _crc(bits) { let h = 0x2A5B; for (const b of bits) { const top = (h >> 14) & 1; h = (h << 1) & 0x7FFF; if (top ^ b) h ^= 0x4599; } return h; },

  // État → valeurs des champs
  extract(st) {
    const d = { grade: (st.settings.grade || 1) - 1, asked: st.settings.asked ? 1 : 0, hero: CONFIG.HERO_IDS.indexOf(st.hero.id) + 1, heroAsked: st.hero.asked ? 1 : 0, streak: st.days.streak, best: st.days.best,
      pics: this._flags(this.PICS, k => st.collection.got[k]), methods: 0 };
    for (const [id, L] of Object.entries(this.CH)) {
      const r = st.chapters[id] || blankChapter();
      d[id + '.course'] = this._flags(L.course, k => r.course[k]); d[id + '.cahier'] = this._flags(L.cahier, k => r.cahier[k]);
      d[id + '.lessons'] = this._flags(L.lessons, k => r.lessons[k]); d[id + '.manip'] = this._flags(L.manip, k => r.manip[k]);
      d[id + '.pass'] = Math.min(3, r.passDays.length);
      d[id + '.eval'] = r.evals.reduce((m, e) => Math.max(m, Math.round(100 * e.ok / Math.max(1, e.total))), 0);
    }
    this.METHOD_IDS.forEach((m, i) => { const o = m && st.methods && st.methods[m]; d.methods |= (o ? (o.lesson ? 1 : 0) | (o.workshop ? 2 : 0) | (o.gold ? 4 : 0) : 0) << (3 * (4 - i)); });
    return d;
  },
  // Partie → code « K7QM-4TZ9-… »
  encode(st) {
    const d = this.extract(st), body = [];
    for (const [k, n] of this.fields()) this._put(body, this._cap(d[k] || 0, n), n);
    while ((4 + 15 + body.length) % 5) body.push(0);
    const bits = []; this._put(bits, this.VERSION, 4); this._put(bits, this._crc(body), 15); bits.push(...body);
    let s = '';
    for (let i = 0; i < bits.length; i += 5) s += this.ALPHA[(bits[i] << 4) | (bits[i + 1] << 3) | (bits[i + 2] << 2) | (bits[i + 3] << 1) | bits[i + 4]];
    return s.match(/.{1,4}/g).join('-');
  },
  // Saisie tolérante : majuscules, tirets et espaces ignorés, O→0, I/L→1, U→V. null si ce n'est pas un code court.
  normalize(text) {
    const t = String(text || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
    return /^[0-9A-Z]{16,40}$/.test(t) && [...t].every(c => this.ALPHA.includes(c)) ? t : null;
  },
  isShort(text) { return !/^\s*TM1\./.test(String(text || '')) && !!this.normalize(text); },
  decode(text) {
    const t = this.normalize(text);
    if (!t) return { ok: false, error: 'Ce n’est pas un code TikiMaths.' };
    const bits = []; for (const c of t) this._put(bits, this.ALPHA.indexOf(c), 5);
    const pos = { i: 0 }, ver = this._get(bits, pos, 4), crc = this._get(bits, pos, 15), body = bits.slice(19);
    if (ver < 1 || ver > this.VERSION) return { ok: false, error: 'Code créé avec une autre version : mets l’app à jour.' };
    if (crc !== this._crc(body)) return { ok: false, error: 'Code incorrect : un caractère est faux. Vérifie chaque caractère.' };
    const d = {}, p = { i: 0 };
    for (const [k, n] of this.fields()) d[k] = this._get(body, p, n);
    return { ok: true, d };
  },
  // Valeurs → état équivalent (on garde le thème et la taille du texte de ce téléphone)
  build(d, keep) {
    const s = createDefaultState(), now = Date.now();
    s.settings.grade = Math.min(CONFIG.GRADE_MAX, Math.max(CONFIG.GRADE_MIN, d.grade + 1)); s.settings.asked = !!d.asked;
    if (keep) { s.settings.theme = keep.theme; s.settings.textSize = keep.textSize; }
    s.hero.id = CONFIG.HERO_IDS[d.hero - 1] || ''; s.hero.asked = !!d.heroAsked;
    s.days = { streak: d.streak, best: Math.max(d.best, d.streak), last: d.streak ? Progress.dayKey(now) : '' };
    Object.assign(s.collection.got, Object.fromEntries(Object.keys(this._unflags(this.PICS, d.pics)).map(k => [k, now])));
    for (const [id, L] of Object.entries(this.CH)) {
      const r = s.chapters[id];
      r.course = this._unflags(L.course, d[id + '.course']); r.cahier = this._unflags(L.cahier, d[id + '.cahier']);
      r.lessons = this._unflags(L.lessons, d[id + '.lessons']); r.manip = this._unflags(L.manip, d[id + '.manip']);
      r.passDays = Array.from({ length: d[id + '.pass'] }, (_, i) => Progress.dayKey(now - (d[id + '.pass'] - 1 - i) * 86400000)); r.lastPassT = r.passDays.length ? now : 0;
      if (d[id + '.eval']) r.evals = [{ t: now, kind: 'full', ok: d[id + '.eval'], total: 100, sec: 0, passed: d[id + '.eval'] >= CONFIG.EVAL_PASS_PCT, items: [{ p: 'Note restaurée depuis ton code', g: '—', c: '—', e: '', ok: true, ref: null }] }];
    }
    this.METHOD_IDS.forEach((m, i) => { if (!m) return; const v = (d.methods >> (3 * (4 - i))) & 7; s.methods[m].lesson = !!(v & 1); s.methods[m].workshop = !!(v & 2); s.methods[m].gold = !!(v & 4); });
    return Storage.migrate(s);
  },
  // Code court → { ok, state } (n'applique rien : c'est à l'appelant de le faire)
  parse(text, keep) { const r = this.decode(text); return r.ok ? { ok: true, state: this.build(r.d, keep) } : r; }
};
