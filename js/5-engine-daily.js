/* ===== 5 · ENGINE DAILY : « Mes 5 minutes » et révision espacée leçon par leçon. ZÉRO DOM =====
   Une séance = quelques questions sur d'anciennes leçons, puis un morceau de leçon ou une courte série.
   Matière : les leçons déjà vues en classe (CONFIG.DAILY.SEEN) et celles terminées dans l'app. Jamais une leçon nouvelle pour la classe.
   state.reviews : { 'eq:e7': { b: palier, d: 'AAAA-MM-JJ' } } (d = prochain jour de révision).
   state.daily : { day, step (0 = réviser, 1 = 2e partie, 2 = fini), ks, next, from, open, res, mode ('' = ordinaire, 'exam' = contrôle à préparer, 'eve' = veille du contrôle : 5-engine-exam.js) }. ===== */
const Daily = {
  addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return Progress.dayKey(new Date(y, m - 1, d + n, 12).getTime()); },
  lesson(k) { const [id, lid] = String(k).split(':'), c = CHAPTERS[id], L = c && c.course.find(l => l.id === lid); return L ? { k, id, lid, L } : null; },
  done(k) { const x = this.lesson(k); return !!(x && Chapters.rec(x.id).course[x.lid]); },
  // Leçons déjà vues en classe : travaux de la classe dont la date est passée, puis programme du niveau de l'élève, dans l'ordre de priorité
  plan(g = state.settings.grade) { return Object.entries(CONFIG.DAILY.SEEN[g] || {}).flatMap(([id, ls]) => ls.map(l => `${id}:${l}`)).filter(k => this.lesson(k)); },
  seen(g) { return [...new Set([...state.homework.seen.filter(k => this.lesson(k)), ...this.plan(g)])]; },
  // Toutes les leçons à entretenir : vues en classe, puis terminées dans l'app (avec des exercices, pas au-dessus de la classe)
  pool() {
    const own = CHAPTER_ORDER.flatMap(id => CHAPTERS[id].course.filter(L => Chapters.rec(id).course[L.id] && Chapters.lessonSpecs(L).length && Chapters.minGrade(L) <= state.settings.grade).map(L => `${id}:${L.id}`));
    return [...new Set([...this.seen(), ...own])];
  },

  // Choisit n leçons : une à revoir et une jamais testée si possible, de chapitres différents ; `ahead` = compléter avec les prochaines prévues
  pick(n, today, skip = [], ahead = false) {
    const pool = this.pool().filter(k => !skip.includes(k)), R = state.reviews, byDate = (a, b) => (R[a].d < R[b].d ? -1 : R[a].d > R[b].d ? 1 : 0);
    const due = pool.filter(k => R[k] && R[k].d <= today).sort(byDate), fresh = pool.filter(k => !R[k]), late = due.length > CONFIG.DAILY.DUE_MANY, out = [];
    const take = list => { const used = out.map(k => k.split(':')[0]), k = list.find(x => !out.includes(x) && !used.includes(x.split(':')[0])) || list.find(x => !out.includes(x)); if (k) out.push(k); return !!k; };
    while (out.length < n) {
      const first = late || out.length % 2 === 0 ? [due, fresh] : [fresh, due];
      if (!take(first[0]) && !take(first[1]) && !(ahead && take(pool.filter(k => R[k] && R[k].d > today).sort(byDate)))) break;
    }
    return out;
  },
  // Un mini-problème au plus dans la séance : il demande plus de temps
  questions(ks, n = CONFIG.DAILY.PER_LESSON) { let story = true; return ks.flatMap(k => { const x = this.lesson(k), l = x ? Chapters.series(x.id, [x.lid], n, { story }) : []; if (l.some(q => q.story)) story = false; return l.map(q => ({ ...q, les: k })); }); },

  // Séance du jour (créée au premier appel de la journée) ; une leçon commencée la veille est gardée
  today(now = Date.now()) {
    Exam.refresh(now);
    const day = Progress.dayKey(now), D = state.daily;
    if (D.day === day) return D;
    const open = D.open && this.lesson(D.open) && !this.done(D.open) ? D.open : '';
    return this._new(day, open, now);
  },
  // Séance neuve : leçons du contrôle s'il y en a un (la veille : toutes), complétées s'il a très peu de leçons
  _new(day, open, now) {
    const E = Exam.live(now), eve = !!E && E.left === 1, ks = !E ? [] : eve ? [...E.ks] : Exam.pick(CONFIG.EXAM.PER_DAY, now), n = CONFIG.DAILY.LESSONS - ks.length;
    if (!eve && n > 0) ks.push(...this.pick(n, day, E ? E.ks : [], true));
    return (state.daily = { day, step: 0, ks, next: null, from: 0, open, res: {}, mode: eve ? 'eve' : E ? 'exam' : '' });
  },
  // « Encore une séance » : seulement pour préparer un contrôle
  again(now = Date.now()) { if (!Exam.live(now)) return false; this._new(Progress.dayKey(now), this.today(now).open, now); Storage.save(); return true; },
  // Lance les questions de l'étape en cours ; false = pas de questions (rien à réviser)
  start(now) {
    const D = this.today(now), ks = D.step === 0 ? D.ks : D.next && D.next.t === 'serie' ? D.next.ks : [], eve = D.step === 0 && D.mode === 'eve', qs = this.questions(ks, eve ? Math.ceil(CONFIG.EXAM.EVE_MIN / ks.length) : undefined);
    if (!qs.length) return false;
    if (eve) for (let i = qs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [qs[i], qs[j]] = [qs[j], qs[i]]; }   // série mélangée
    Session.start({ questions: qs, mode: 'daily' }); Session.counted = false;
    return true;
  },
  // Résultat d'une leçon : ratée = revue demain ; réussie le jour prévu = palier suivant
  grade(k, ok, today) {
    const S = CONFIG.DAILY.STEPS, r = state.reviews[k], b = !ok ? 0 : !r ? CONFIG.DAILY.KNOWN : r.d <= today ? Math.min(S.length - 1, r.b + 1) : null;
    if (b !== null) state.reviews[k] = { b, d: this.addDays(today, S[b]) };
  },
  // Leçon terminée dans l'app : première révision dans 2 jours
  learned(id, lid, now = Date.now()) {
    const k = `${id}:${lid}`, r = state.reviews[k], x = this.lesson(k), S = CONFIG.DAILY.STEPS, b = CONFIG.DAILY.LEARNED;
    if (x && Chapters.lessonSpecs(x.L).length && (!r || r.b < b)) { state.reviews[k] = { b, d: this.addDays(Progress.dayKey(now), S[b]) }; Storage.save(); }
  },
  // Fin d'une série de questions de la séance (compte une seule fois) : note chaque leçon, puis prépare la suite
  record(now = Date.now()) {
    if (Session.mode !== 'daily' || !Session.done || Session.counted) return;
    Session.counted = true;
    const D = this.today(now), res = {};
    for (const x of Session.q) res[x.question.les] = res[x.question.les] !== false && x.ok;
    for (const [k, ok] of Object.entries(res)) { if (!(k in D.res)) { this.grade(k, ok, D.day); Exam.mark(k, ok, D.day); D.res[k] = ok; } }   // un second passage le même jour est un entraînement
    if (D.step === 0) this.advance(now); else this.finish(now);
    Storage.save();
  },
  // 2e partie : leçon déjà commencée, sinon leçon ratée à relire (ou à refaire si elle est déjà faite), sinon deux autres leçons
  advance(now = Date.now()) {
    const D = this.today(now), E = D.mode ? Exam.live(now) : null, ko = Object.keys(D.res).filter(k => !D.res[k]).slice(0, E ? CONFIG.EXAM.PER_DAY : undefined), todo = (D.open && !this.done(D.open) && (!E || E.ks.includes(D.open)) ? D.open : '') || ko.find(k => !this.done(k)) || '';
    const did = Object.keys(D.res), others = E ? (D.mode === 'eve' ? [] : Exam.pick(CONFIG.DAILY.LESSONS, now, did)) : this.pick(CONFIG.DAILY.LESSONS, D.day, did);
    if (E && D.mode !== 'eve' && others.length < CONFIG.DAILY.LESSONS) others.push(...this.pick(CONFIG.DAILY.LESSONS - others.length, D.day, [...did, ...E.ks]));
    D.step = 1;
    D.next = todo ? { t: 'lesson', k: todo } : ko.length ? { t: 'serie', ks: ko } : others.length ? { t: 'serie', ks: others } : E ? null : this._own();
    if (D.next && D.next.t === 'lesson') { const x = this.lesson(D.next.k); D.open = D.next.k; D.from = Chapters.pos(x.id, x.lid).at; }
    if (!D.next) this.finish(now);
    Storage.save();
    return D;
  },
  // Classe sans programme défini : la prochaine leçon du chapitre ouvert par l'élève
  _own() {
    if (this.plan().length) return null;
    const id = state.lastChapter, L = CHAPTERS[id].course.find(l => l.level && !l.optional && !Chapters.rec(id).course[l.id] && Chapters.minGrade(l) <= state.settings.grade);
    return L ? { t: 'lesson', k: `${id}:${L.id}` } : null;
  },
  // Leçon de la séance : appelée quand l'élève quitte la page i ; true = la séance du jour est finie
  page(id, lid, i, now = Date.now()) {
    const D = state.daily, n = CONFIG.DAILY;
    if (D.day !== Progress.dayKey(now) || D.step !== 1 || !D.next || D.next.t !== 'lesson' || D.next.k !== `${id}:${lid}`) return false;
    const left = this.lesson(D.next.k).L.pages.length - 1 - i;
    if (left > 0 && (i + 1 - D.from < n.PAGES || left <= n.TAIL)) return false;   // presque au bout : on finit la leçon
    if (left <= 0) D.open = '';
    this.finish(now);
    return true;
  },
  finish(now = Date.now()) { const D = this.today(now); D.step = 2; Progress.touchDay(now); Storage.save(); return D; },
  // Semaine en cours (lundi à dimanche) : { days: [7 × { on, today }], n, goal }
  week(now = Date.now()) {
    const today = Progress.dayKey(now), wd = (new Date(now).getDay() + 6) % 7, done = state.days.done || [];
    const days = Array.from({ length: 7 }, (_, i) => { const k = this.addDays(today, i - wd); return { on: done.includes(k), today: k === today }; });
    return { days, n: days.filter(d => d.on).length, goal: CONFIG.DAILY.GOAL };
  },
  // « demain », « dans 7 jours » : prochaine révision d'une leçon
  when(k, now = Date.now()) {
    const r = state.reviews[k]; if (!r) return '';
    const t = Progress.dayKey(now), n = Math.round((new Date(r.d + 'T12:00') - new Date(t + 'T12:00')) / 86400000);
    return n <= 1 ? 'demain' : `dans ${n} jours`;
  }
};
