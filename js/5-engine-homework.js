/* ===== 5 · ENGINE HOMEWORK : « Travail de la classe ». Le professeur choisit 1 à 3 leçons et une date, l'app en fait un code court (K7QM-4TZ9-WH2P). ZÉRO DOM =====
   Rien n'est envoyé : tout le travail est dans le code, et l'élève seul voit ce qu'il a fait.
   Code (60 bits, 12 caractères, alphabet de Recovery) : version 3 · classe 2 · date 12 (jours depuis CONFIG.HOMEWORK.START) · 3 × [chapitre 5, leçon 5] · contrôle 13.
   Chapitre 0 = case vide. Numéros de leçon = place dans Recovery.CH (listes figées). CHAPS : ne jamais réordonner, seulement ajouter à la fin (un test le vérifie).
   state.homework : { list: [{ c: code, g: classe, ks: leçons, due: 'AAAA-MM-JJ', res: { leçon: { ok, n } } }], seen: leçons dont la date est passée (vues en classe) }. ===== */
const Homework = {
  VERSION: 1, SIZE: 12,
  CHAPS: ['pct', 'frac', 'prop', 'rel', 'lit', 'eq', 'pyth', 'thales', 'puis', 'trig', 'fonc', 'stat', 'proba', 'aire', 'div', 'ang', 'sym', 'algo'],
  DAYS: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  MONTHS: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],

  // ---------- Dates ----------
  gap(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 86400000); },   // jours de a à b
  _day(key) { return new Date(key + 'T12:00'); },
  date(key) { const d = this._day(key), n = d.getDate(); return `${this.DAYS[d.getDay()]} ${n === 1 ? '1er' : n} ${this.MONTHS[d.getMonth()]}`; },
  // « aujourd'hui », « demain », « vendredi », puis « vendredi 15 janvier »
  soon(key, now = Date.now()) { const n = this.gap(Progress.dayKey(now), key); return n === 0 ? 'aujourd’hui' : n === 1 ? 'demain' : n > 1 && n < 7 ? this.DAYS[this._day(key).getDay()] : this.date(key); },

  // ---------- Code ----------
  _crc(bits) { let r = 0; for (const b of [...bits, ...Array(13).fill(0)]) { const top = (r >> 12) & 1; r = ((r << 1) | b) & 0x1FFF; if (top) r ^= 0x1CF5; } return r; },
  _num(k) { const [id, lid] = k.split(':'), c = this.CHAPS.indexOf(id), i = c < 0 ? -1 : Recovery.CH[id].course.indexOf(lid); return i < 0 ? null : [c + 1, i]; },
  // Leçon qu'on peut donner : elle existe et elle a des exercices
  can(k) { const x = Daily.lesson(k); return !!(x && this._num(k) && Chapters.lessonSpecs(x.L).length); },
  encode(w) {
    const bits = [], put = (v, n) => Recovery._put(bits, v, n);
    put(this.VERSION, 3); put(w.g - 1, 2); put(this.gap(CONFIG.HOMEWORK.START, w.due), 12);
    for (let i = 0; i < CONFIG.HOMEWORK.LESSONS; i++) { const [c, l] = w.ks[i] ? this._num(w.ks[i]) : [0, 0]; put(c, 5); put(l, 5); }
    put(this._crc(bits), 13);
    let s = ''; for (let i = 0; i < bits.length; i += 5) s += Recovery.ALPHA[parseInt(bits.slice(i, i + 5).join(''), 2)];
    return s.match(/.{4}/g).join('-');
  },
  // Code, ou message entier qui le contient → { ok, w } ou { ok: false, error }
  parse(text) {
    const raw = String(text || '').toUpperCase(), tidy = s => s.replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
    const swap = { ok: false, error: 'C’est un code de reprise : va dans Réglages, puis Sauvegarde.' }, all = [raw, ...(raw.match(/\b[0-9A-Z]{4}[-–—][0-9A-Z]{4}[-–—][0-9A-Z]{4}\b(?![-–—])/g) || [])].map(tidy).filter(s => s.length === this.SIZE);
    if (!all.length) return { ok: false, error: Recovery.isShort(raw) ? swap.error : 'Le code de la classe a 12 caractères, comme K7QM-4TZ9-WH2P.' };
    let r = null; for (const s of all) { r = this._decode(s); if (r.ok) break; }
    return !r.ok && Recovery.decode(raw).ok ? swap : r;   // la fin d'un code de reprise peut ressembler à un code de la classe
  },
  // Lien qui ouvre l'app avec le travail : le code est après « # », cette partie n'est jamais envoyée au serveur
  link(w) { return `${CONFIG.HOMEWORK.SITE}#t=${this.encode(w)}`; },
  fromHash(hash) { const m = /^#t=([^&]*)/.exec(String(hash || '')); return m ? m[1] : null; },
  _decode(s) {
    const bits = []; for (const c of s) Recovery._put(bits, Recovery.ALPHA.indexOf(c), 5);
    if (this._crc(bits.slice(0, 47)) !== parseInt(bits.slice(47).join(''), 2)) return { ok: false, error: 'Un caractère est faux. Vérifie le code, puis recommence.' };
    const p = { i: 0 }, get = n => Recovery._get(bits, p, n), old = { ok: false, error: 'Ce travail demande une app plus récente : Réglages, puis « Forcer la mise à jour ».' };
    if (get(3) !== this.VERSION) return old;
    const g = get(2) + 1, due = Daily.addDays(CONFIG.HOMEWORK.START, get(12)), ks = [];
    for (let i = 0; i < CONFIG.HOMEWORK.LESSONS; i++) { const c = get(5), l = get(5); if (!c) continue; const id = this.CHAPS[c - 1], k = id && `${id}:${Recovery.CH[id].course[l]}`; if (!k || !this.can(k)) return old; ks.push(k); }
    return ks.length ? { ok: true, w: { c: s.match(/.{4}/g).join('-'), g, ks, due, res: {} } } : old;
  },

  // ---------- Travaux de l'élève ----------
  isDone(w) { return w.ks.every(k => w.res[k]); },
  count(w) { return w.ks.filter(k => w.res[k]).length; },
  late(w, now = Date.now()) { return w.due < Progress.dayKey(now); },
  last(w) { return Daily.addDays(w.due, CONFIG.HOMEWORK.LATE_DAYS); },   // dernier jour où le travail reste affiché
  get(c) { return state.homework.list.find(w => w.c === c) || null; },
  // Date passée : les leçons sont vues en classe. Un travail fini disparaît alors, un travail non fini reste encore LATE_DAYS jours
  refresh(now = Date.now()) {
    const H = state.homework, today = Progress.dayKey(now), past = H.list.filter(w => w.due < today);
    if (!past.length) return;
    const seen = [...new Set([...H.seen, ...past.flatMap(w => w.ks)])], list = H.list.filter(w => w.due >= today || (!this.isDone(w) && this.last(w) >= today));
    if (seen.length === H.seen.length && list.length === H.list.length) return;
    H.seen = seen; H.list = list; Storage.save();
  },
  // Travaux affichés sur l'accueil : à faire (le plus urgent d'abord), puis finis
  active(now) {
    this.refresh(now); const by = (a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0), L = state.homework.list;
    return [...L.filter(w => !this.isDone(w)).sort(by), ...L.filter(w => this.isDone(w)).sort(by)].slice(0, CONFIG.HOMEWORK.MAX);
  },
  // Pourquoi ce travail ne peut pas être ajouté ('' = possible)
  refuse(w, now = Date.now()) {
    this.refresh(now); const H = state.homework;
    return this.get(w.c) ? 'Tu as déjà ce travail.' : this.last(w) < Progress.dayKey(now) ? `Ce travail était pour le ${this.date(w.due)}. Il est trop tard pour l’ajouter.`
      : H.list.filter(x => !this.isDone(x)).length >= CONFIG.HOMEWORK.MAX ? `Tu as déjà ${CONFIG.HOMEWORK.MAX} travaux à faire. Termines-en un d’abord.` : '';
  },
  add(w, now = Date.now()) {
    if (this.refuse(w, now)) return false;
    const L = state.homework.list; L.push({ c: w.c, g: w.g, ks: [...w.ks], due: w.due, res: {} });
    while (L.length > CONFIG.HOMEWORK.KEEP) L.splice(L.findIndex(x => this.isDone(x)), 1);
    Storage.save(); return true;
  },
  remove(c) { state.homework.list = state.homework.list.filter(w => w.c !== c); Storage.save(); },
  // Prochaine chose à faire : lire la leçon, ou répondre aux questions si elle est déjà terminée
  next(w) { const k = w.ks.find(x => !w.res[x]); return k ? { k, t: Daily.done(k) ? 'serie' : 'lesson' } : null; },
  // Travail en cours qui attend les questions de cette leçon
  waiting(k, now) { return this.active(now).find(w => w.ks.includes(k) && !w.res[k]) || null; },
  start(k) {
    const x = Daily.lesson(k), qs = x ? Chapters.series(x.id, [x.lid], CONFIG.HOMEWORK.QUESTIONS).map(q => ({ ...q, les: k })) : [];
    if (!qs.length) return false;
    Session.start({ questions: qs, mode: 'homework' }); Session.counted = false; return true;
  },
  // Fin des questions (compte une seule fois) : la leçon est faite, quel que soit le score
  record(now = Date.now()) {
    if (Session.mode !== 'homework' || !Session.done || Session.counted || !Session.q.length) return;
    Session.counted = true;
    const k = Session.q[0].question.les, ok = Session.q.filter(x => x.ok).length, [id, lid] = k.split(':');
    for (const w of state.homework.list) if (w.ks.includes(k) && !w.res[k]) w.res[k] = { ok, n: Session.q.length };
    Daily.learned(id, lid, now); Storage.save();
  }
};
