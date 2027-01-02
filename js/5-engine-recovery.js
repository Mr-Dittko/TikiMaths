/* ===== 5 · ENGINE CODE DE REPRISE : code COURT à recopier à la main (ex. K7QM-4TZ9-WH2P-8XNB-4T). ZÉRO DOM =====
   Il garde l'ESSENTIEL : classe, personnage, collection, série de jours, par chapitre les leçons faites / bilans écrits / exercices / manipulations,
   jours de réussite, meilleure note d'évaluation, étoiles des méthodes. PERDU (le fichier .tikimaths garde tout) : questions à revoir, dates de révision des leçons, historique des séries,
   position exacte dans une leçon, détail des évaluations, pseudo-notes de relecture.
   Alphabet « Crockford » (sans I, L, O, U ; O→0, I/L→1 acceptés).
   FORMAT ACTUEL (build 166), en bits : 4 zéros · clé de contrôle 15 · format 4 · réglages et jours · images · méthodes · quels chapitres sont commencés · puis ces chapitres SEULEMENT.
   Chaque liste écrit d'abord sa longueur utile (6 bits), puis un bit « tout est fait », sinon une case par leçon. Un nouveau chapitre ou une leçon de plus ne change donc PAS le format.
   ANCIENS CODES (versions 1 à 15, builds 63 à 165) : toujours lus, jamais écrits (voir `fields` et `since`).
   ÉVOLUTION : les listes et l'ordre des chapitres ne font que GROSSIR, À LA FIN (63 leçons et 63 chapitres au plus) ; un test le vérifie. Un nouveau chapitre porte `since: 16`. */
const Recovery = {
  VERSION: 15,      // dernière version de l'ancien format, figée
  FORMAT: 1,        // format actuel : à augmenter seulement si l'ordre ou la taille des champs change
  KEY: 0x1555,      // distingue la clé de contrôle de celle des anciens codes
  MIN_CHARS: 16,    // un code de reprise est toujours plus long qu'un code de la classe (12)
  ALPHA: '0123456789ABCDEFGHJKMNPQRSTVWXYZ',
  PICS: ['lagon', 'tortue', 'pirogue', '', '', '', '', ''],                       // 8 cases (images de la collection)
  // Mini-problèmes réussis (build 208), écrits tout à la fin du code ; absents des codes plus anciens. Liste qui ne fait que grossir, à la fin
  STORIES: ['raccourci', 'sauvetage', 'balise', 'nuit', 'mouillage', 'abri', 'enclos', 'plages', 'seau', 'traversees', 'eau', 'passe', 'compter', 'bassin', 'recepteurs', 'courant', 'mat', 'rocher', 'lampes', 'sable', 'forces', 'phare', 'routes', 'voiles'],
  METHOD_IDS: ['pct', 'proba', 'propor', 'stats', 'interet'],                                          // 5 cases × 3 bits (leçon, atelier, or)
  CH: { pct: {
    course: ['l1', 'l2', 'l3', 'l9', 'l7', 'l4', 'l5', 'l10', 'l11', 'l12', 'l8', 'l6', 'l13', '', '', ''],   // 16 cases : leçons terminées
    cahier: ['l1', 'l2', 'l3', 'l9', 'l7', 'l4', 'l5', 'l10', 'l11', 'l12', 'l8', 'l6', 'l13', '', '', ''],   // 16 cases : bilans écrits
    lessons: ['part', 'whole', 'chain', 'rep'],                                   // 4 cases : leçons du Carnet
    manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },                  // 8 cases : manipulations
    frac: { since: 2,   // bloc ajouté par la version 2 (20 cases, toutes prises : une leçon de plus demanderait un nouveau bloc)
      course: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10', 'f11', 'f12', 'f13', 'f14', 'f15', 'f16', 'f17', 'f1b', 'fm', 'f18'],
      cahier: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10', 'f11', 'f12', 'f13', 'f14', 'f15', 'f16', 'f17', 'f1b', 'fm', 'f18'],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    prop: { since: 3,   // bloc ajouté par la version 3 (24 cases : 20 leçons, la fiche mémo et un peu de marge)
      course: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18', 'p19', 'pm', 'p20', '', '', ''],
      cahier: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18', 'p19', 'pm', 'p20', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    rel: { since: 4,   // bloc ajouté par la version 4 (20 cases : 17 leçons prévues, la fiche mémo et un peu de marge)
      course: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'r15', 'r16', 'r17', 'rm', 'r18', ''],
      cahier: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'r15', 'r16', 'r17', 'rm', 'r18', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    lit: { since: 5,   // bloc ajouté par la version 5 (24 cases : 22 leçons prévues, la fiche mémo et un peu de marge)
      course: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'cm', 'c23'],
      cahier: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'cm', 'c23'],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    eq: { since: 6,   // bloc ajouté par la version 6 (24 cases : 18 leçons prévues, la fiche mémo et un peu de marge)
      course: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12', 'e13', 'e14', 'e15', 'e16', 'e17', 'e18', 'em', '', '', '', '', ''],
      cahier: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12', 'e13', 'e14', 'e15', 'e16', 'e17', 'e18', 'em', '', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    pyth: { since: 7,   // bloc ajouté par la version 7 (16 cases : 11 leçons prévues, la fiche mémo et un peu de marge)
      course: ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11', 'pym', '', '', '', ''],
      cahier: ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11', 'pym', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    thales: { since: 8,   // bloc ajouté par la version 8 (16 cases : 12 leçons prévues, la fiche mémo et un peu de marge)
      course: ['th1', 'th2', 'th3', 'th4', 'th5', 'th6', 'th7', 'th8', 'th9', 'th10', 'th11', 'th12', 'thm', '', '', ''],
      cahier: ['th1', 'th2', 'th3', 'th4', 'th5', 'th6', 'th7', 'th8', 'th9', 'th10', 'th11', 'th12', 'thm', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    puis: { since: 9,   // bloc ajouté par la version 9 (16 cases : 13 leçons prévues, la fiche mémo et un peu de marge)
      course: ['pu1', 'pu2', 'pu3', 'pu4', 'pu5', 'pu6', 'pu7', 'pu8', 'pu9', 'pu10', 'pu11', 'pu12', 'pu13', 'pum', '', ''],
      cahier: ['pu1', 'pu2', 'pu3', 'pu4', 'pu5', 'pu6', 'pu7', 'pu8', 'pu9', 'pu10', 'pu11', 'pu12', 'pu13', 'pum', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    trig: { since: 10,   // bloc ajouté par la version 10 (16 cases : 12 leçons prévues, la fiche mémo et un peu de marge)
      course: ['co1', 'co2', 'co3', 'co4', 'co5', 'co6', 'co7', 'co8', 'co9', 'co10', 'co11', 'co12', 'com', 'co13', '', ''],
      cahier: ['co1', 'co2', 'co3', 'co4', 'co5', 'co6', 'co7', 'co8', 'co9', 'co10', 'co11', 'co12', 'com', 'co13', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] } ,
    fonc: { since: 11,   // bloc ajouté par la version 11 (24 cases : 18 leçons prévues, la fiche mémo et un peu de marge)
      course: ['fn1', 'fn2', 'fn3', 'fn4', 'fn5', 'fn6', 'fn7', 'fn8', 'fn9', 'fn10', 'fn11', 'fn12', 'fn13', 'fn14', 'fn15', 'fn16', 'fn17', 'fn18', 'fnm', '', '', '', '', ''],
      cahier: ['fn1', 'fn2', 'fn3', 'fn4', 'fn5', 'fn6', 'fn7', 'fn8', 'fn9', 'fn10', 'fn11', 'fn12', 'fn13', 'fn14', 'fn15', 'fn16', 'fn17', 'fn18', 'fnm', '', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    stat: { since: 12,   // bloc ajouté par la version 12 (24 cases : 17 leçons prévues, la fiche mémo et un peu de marge)
      course: ['st1', 'st2', 'st3', 'st4', 'st5', 'st6', 'st7', 'st8', 'st9', 'st10', 'st11', 'st12', 'st13', 'st14', 'st15', 'st16', 'st17', 'stm', '', '', '', '', '', ''],
      cahier: ['st1', 'st2', 'st3', 'st4', 'st5', 'st6', 'st7', 'st8', 'st9', 'st10', 'st11', 'st12', 'st13', 'st14', 'st15', 'st16', 'st17', 'stm', '', '', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    proba: { since: 13,   // bloc ajouté par la version 13 (24 cases : 19 leçons prévues, la fiche mémo et un peu de marge)
      course: ['pb1', 'pb2', 'pb3', 'pb4', 'pb5', 'pb6', 'pb7', 'pb8', 'pb9', 'pb10', 'pb11', 'pb12', 'pb13', 'pb14', 'pb15', 'pb16', 'pb17', 'pb18', 'pb19', 'pbm', '', '', '', ''],
      cahier: ['pb1', 'pb2', 'pb3', 'pb4', 'pb5', 'pb6', 'pb7', 'pb8', 'pb9', 'pb10', 'pb11', 'pb12', 'pb13', 'pb14', 'pb15', 'pb16', 'pb17', 'pb18', 'pb19', 'pbm', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    aire: { since: 14,   // bloc ajouté par la version 14 (32 cases : 25 leçons prévues, la fiche mémo et un peu de marge)
      course: ['av1', 'av2', 'av3', 'av4', 'av5', 'av6', 'av7', 'av8', 'av9', 'av10', 'av11', 'av12', 'av13', 'av14', 'av15', 'av16', 'av17', 'av18', 'av19', 'av20', 'av21', 'av22', 'av23', 'av24', 'av25', 'avm', '', '', '', '', '', ''],
      cahier: ['av1', 'av2', 'av3', 'av4', 'av5', 'av6', 'av7', 'av8', 'av9', 'av10', 'av11', 'av12', 'av13', 'av14', 'av15', 'av16', 'av17', 'av18', 'av19', 'av20', 'av21', 'av22', 'av23', 'av24', 'av25', 'avm', '', '', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    div: { since: 15,   // bloc ajouté par la version 15 (32 cases : 22 leçons prévues, la fiche mémo et de la marge)
      course: ['dv1', 'dv2', 'dv3', 'dv4', 'dv5', 'dv6', 'dv7', 'dv8', 'dv9', 'dv10', 'dv11', 'dv12', 'dv13', 'dv14', 'dv15', 'dv16', 'dv17', 'dv18', 'dv19', 'dv20', 'dv21', 'dv22', 'dvm', '', '', '', '', '', '', '', '', ''],
      cahier: ['dv1', 'dv2', 'dv3', 'dv4', 'dv5', 'dv6', 'dv7', 'dv8', 'dv9', 'dv10', 'dv11', 'dv12', 'dv13', 'dv14', 'dv15', 'dv16', 'dv17', 'dv18', 'dv19', 'dv20', 'dv21', 'dv22', 'dvm', '', '', '', '', '', '', '', '', ''],
      lessons: [],
      manip: ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'] },
    ang: { since: 16,   // une leçon ou un jeu de plus s'ajoute à la fin de sa liste
      course: ['an1', 'an2', 'an3', 'an4', 'an5', 'an6', 'an7', 'an8', 'an9', 'an10', 'an11', 'an12', 'an13', 'an14', 'an15', 'an16', 'an17', 'an18', 'an19', 'an20', 'an21', 'an22', 'an23', 'an24', 'an25', 'an26', 'an27', 'an28', 'an29', 'anm'], cahier: ['an1', 'an2', 'an3', 'an4', 'an5', 'an6', 'an7', 'an8', 'an9', 'an10', 'an11', 'an12', 'an13', 'an14', 'an15', 'an16', 'an17', 'an18', 'an19', 'an20', 'an21', 'an22', 'an23', 'an24', 'an25', 'an26', 'an27', 'an28', 'an29'], lessons: [], manip: ['m0', 'm1', 'm2', 'm3', 'm4'] },
    sym: { since: 16, course: ['sy1', 'sy2', 'sy3', 'sy4', 'sy5', 'sy6', 'sy7', 'sy8', 'sy9', 'sy10', 'sy11', 'sy12', 'sy13', 'sy14', 'sy15', 'sy16', 'sy17', 'sy18', 'sy19', 'sy20', 'sy21', 'sy22', 'sym0'], cahier: ['sy1', 'sy2', 'sy3', 'sy4', 'sy5', 'sy6', 'sy7', 'sy8', 'sy9', 'sy10', 'sy11', 'sy12', 'sy13', 'sy14', 'sy15', 'sy16', 'sy17', 'sy18', 'sy19', 'sy20', 'sy21', 'sy22'], lessons: [], manip: ['m0', 'm1', 'm2', 'm3'] },
    algo: { since: 16, course: ['sc1', 'sc2', 'sc3', 'sc4', 'sc5', 'sc0', 'sc6', 'sc7', 'sc8', 'sc9', 'sc10', 'sc11', 'sc12', 'sc13', 'sc14', 'sc15', 'sc16', 'sc17', 'sc18', 'sc19', 'sc20', 'sc21', 'sc22', 'sc23', 'sc24', 'sc25', 'sc26'], cahier: ['sc1', 'sc2', 'sc3', 'sc4', 'sc5', 'sc6', 'sc7', 'sc8', 'sc9', 'sc10', 'sc11', 'sc12', 'sc13', 'sc14', 'sc15', 'sc16', 'sc17', 'sc18', 'sc19', 'sc20', 'sc21', 'sc22', 'sc23', 'sc24', 'sc25', 'sc26'], lessons: [], manip: ['m0', 'm1', 'm2', 'm3'] } },
  // Anciens codes : champs fixes, dans l'ordre : [nom, nombre de bits]. Les blocs ajoutés après la version 1 viennent à la fin.
  fields(ver = this.VERSION) {
    const f = [['grade', 2], ['asked', 1], ['hero', 3], ['heroAsked', 1], ['streak', 9], ['best', 9], ['pics', 8]];
    const block = id => { const L = this.CH[id]; f.push([id + '.course', L.course.length], [id + '.cahier', L.cahier.length], [id + '.lessons', L.lessons.length], [id + '.manip', L.manip.length], [id + '.pass', 2], [id + '.eval', 7]); };
    const ids = Object.keys(this.CH);
    ids.filter(id => !this.CH[id].since).forEach(block);
    f.push(['methods', 15]);
    ids.filter(id => this.CH[id].since && this.CH[id].since <= ver).forEach(block);
    return f;
  },
  // Liste de cases (0 ou 1, la première en tête)
  _flags(list, has) { return list.map(k => (k && has(k) ? 1 : 0)); },
  // Cases → leçons faites. Ancien format : un entier ; format actuel : une liste
  _unflags(list, v) { const o = {}; list.forEach((k, i) => { if (k && (Array.isArray(v) ? v[i] : (v >> (list.length - 1 - i)) & 1)) o[k] = true; }); return o; },
  _putList(bits, l) { const n = l.lastIndexOf(1) + 1, u = l.slice(0, n), all = u.every(Boolean); this._put(bits, n, 6); if (n) { bits.push(all ? 1 : 0); if (!all) bits.push(...u); } },
  // null : la liste contient une case que cette app ne connaît pas encore
  _getList(bits, pos, list) { const n = this._get(bits, pos, 6); if (!n) return []; if (!list[n - 1]) return null; const all = this._get(bits, pos, 1); return Array.from({ length: n }, () => all || this._get(bits, pos, 1)); },
  _put(bits, v, n) { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); },
  _get(bits, pos, n) { let v = 0; for (let i = 0; i < n; i++) v = ((v << 1) | (bits[pos.i++] || 0)) >>> 0; return v; },
  _cap(v, n) { return Math.max(0, Math.min(2 ** n - 1, Math.floor(Number.isFinite(v) ? v : 0))); },
  _crc(bits) { let h = 0x2A5B; for (const b of bits) { const top = (h >> 14) & 1; h = (h << 1) & 0x7FFF; if (top ^ b) h ^= 0x4599; } return h; },

  // État → valeurs des champs
  extract(st) {
    const d = { grade: (st.settings.grade || 1) - 1, asked: st.settings.asked ? 1 : 0, hero: CONFIG.HERO_IDS.indexOf(st.hero.id) + 1, heroAsked: st.hero.asked ? 1 : 0, floor: st.hero.floor > 2 ? st.hero.floor + 3 : 5, streak: st.days.streak, best: st.days.best,
      pics: this._flags(this.PICS, k => st.collection.got[k]), methods: 0, stories: this._flags(this.STORIES, k => (st.stories || {})[k]), stars: this._flags(this.STORIES, k => st.stories[k] === 2), counted: this._flags(this.STORIES, k => st.storyDays[k] !== undefined), rule: 0 };
    for (const [id, L] of Object.entries(this.CH)) {
      const r = st.chapters[id] || blankChapter();
      d[id + '.course'] = this._flags(L.course, k => r.course[k]); d[id + '.cahier'] = this._flags(L.cahier, k => r.cahier[k]);
      d[id + '.lessons'] = this._flags(L.lessons, k => r.lessons[k]); d[id + '.manip'] = this._flags(L.manip, k => r.manip[k]);
      d[id + '.pass'] = Math.min(3, r.passDays.length);
      d[id + '.eval'] = r.best || r.evals.filter(e => e.total >= CHAPTERS[id].eval.length).reduce((m, e) => Math.max(m, Math.floor(100 * e.ok / Math.max(1, e.total))), 0);
    }
    this.METHOD_IDS.forEach((m, i) => { const o = m && st.methods && st.methods[m]; d.methods |= (o ? (o.lesson ? 1 : 0) | (o.workshop ? 2 : 0) | (o.gold ? 4 : 0) : 0) << (3 * (4 - i)); });
    if (st.hero.floor > 1 || d.stories.includes(1) || Object.keys(this.CH).some(id => d[id + '.pass'] >= CONFIG.EVAL_PASS_DAYS)) d.rule = Math.max(1, st.hero.floor);
    return d;
  },
  // Partie → code « K7QM-4TZ9-… »
  HEAD: [['grade', 2], ['asked', 1], ['hero', 3], ['heroAsked', 1], ['streak', 9], ['best', 9]],
  LISTS: ['course', 'cahier', 'lessons', 'manip'],
  encode(st) {
    const d = this.extract(st), body = [], ids = Object.keys(this.CH), put = (v, n) => this._put(body, this._cap(v || 0, n), n);
    put(this.FORMAT, 4); for (const [k, n] of this.HEAD) put(d[k], n);
    this._putList(body, d.pics); put(d.methods, 15);
    const on = ids.map(id => (this.LISTS.some(k => d[id + '.' + k].includes(1)) || d[id + '.pass'] || d[id + '.eval'] ? 1 : 0)); this._putList(body, on);
    ids.forEach((id, i) => { if (!on[i]) return; for (const k of this.LISTS) this._putList(body, d[id + '.' + k]); put(d[id + '.pass'], 2); put(d[id + '.eval'] ? 1 : 0, 1); if (d[id + '.eval']) put(d[id + '.eval'], 7); });
    put(d.floor || 5, 3);   // stade déjà acquis : 5 aucun, 6 le 3e, 7 le 4e. Avant le build 200 : 1 à 4. Avant le build 193 : 0
    // Depuis le build 209 : problèmes réussis, stade acquis (1 : aucun ; 0 veut dire « code plus ancien »), réussis sans aide, comptés pour le personnage. Rien de tout ça au début (pas de chapitre validé ni de problème) : code plus court
    if (d.rule) { this._putList(body, d.stories); put(d.rule, 3); if (d.stories.includes(1)) { this._putList(body, d.stars); this._putList(body, d.counted); } }
    while ((19 + body.length) % 5 || 19 + body.length < 5 * this.MIN_CHARS) body.push(0);
    const bits = []; this._put(bits, 0, 4); this._put(bits, this._crc(body) ^ this.KEY, 15); bits.push(...body);
    let s = '';
    for (let i = 0; i < bits.length; i += 5) s += this.ALPHA[this._get(bits, { i }, 5)];
    return s.match(/.{1,4}/g).join('-');
  },
  // Format actuel → mêmes valeurs qu'`extract` ; null si le code vient d'une app plus récente
  _read(body) {
    const p = { i: 0 }, get = n => this._get(body, p, n), d = {}, ids = Object.keys(this.CH);
    if (get(4) !== this.FORMAT) return null;
    for (const [k, n] of this.HEAD) d[k] = get(n);
    if (!(d.pics = this._getList(body, p, this.PICS))) return null;
    d.methods = get(15);
    const on = this._getList(body, p, ids); if (!on) return null;
    for (const [i, id] of ids.entries()) { if (!on[i]) continue;
      for (const k of this.LISTS) if (!(d[id + '.' + k] = this._getList(body, p, this.CH[id][k]))) return null;
      d[id + '.pass'] = get(2); d[id + '.eval'] = get(1) ? get(7) : 0; }
    if (p.i > body.length) return null;
    d.floor = get(3); if (!(d.stories = this._getList(body, p, this.STORIES))) return null;
    d.rule = get(3); if (d.rule && d.stories.length && !((d.stars = this._getList(body, p, this.STORIES)) && (d.counted = this._getList(body, p, this.STORIES)))) return null;
    return d;
  },
  // Saisie tolérante : majuscules, tirets et espaces ignorés, O→0, I/L→1, U→V. null si ce n'est pas un code court.
  normalize(text) {
    const t = String(text || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
    return /^[0-9A-Z]{16,900}$/.test(t) && [...t].every(c => this.ALPHA.includes(c)) ? t : null;
  },
  isShort(text) { return !/^\s*TM1\./.test(String(text || '')) && !!this.normalize(text); },
  decode(text) {
    const t = this.normalize(text);
    if (!t) return { ok: false, error: 'Ce n’est pas un code TikiMaths.' };
    const bits = []; for (const c of t) this._put(bits, this.ALPHA.indexOf(c), 5);
    const pos = { i: 0 }, ver = this._get(bits, pos, 4), crc = this._get(bits, pos, 15), body = bits.slice(19);
    const size = this.fields(ver).reduce((a, [, n]) => a + n, 19);
    if (crc !== (this._crc(body) ^ (ver ? 0 : this.KEY)) || (ver && t.length !== Math.ceil(size / 5))) return { ok: false, error: 'Code incorrect : un caractère est faux. Vérifie chaque caractère.' };
    if (!ver) { const d = this._read(body); return d ? { ok: true, d } : { ok: false, error: 'Code créé avec une app plus récente : Réglages, puis « Forcer la mise à jour ».' }; }
    const d = {}, p = { i: 0 };
    for (const [k, n] of this.fields(ver)) d[k] = this._get(body, p, n);
    return { ok: true, d };
  },
  // Valeurs → état équivalent (on garde le thème et la taille du texte de ce téléphone)
  build(d, keep) {
    const s = createDefaultState(), now = Date.now();
    s.settings.grade = Math.min(CONFIG.GRADE_MAX, Math.max(CONFIG.GRADE_MIN, d.grade + 1)); s.settings.asked = !!d.asked;
    if (keep) { s.settings.theme = keep.theme; s.settings.textSize = keep.textSize; }
    s.hero.id = [...CONFIG.HERO_IDS, ...Object.keys(CONFIG.HERO_OLD)][d.hero - 1] || ''; s.hero.id = CONFIG.HERO_OLD[s.hero.id] || s.hero.id; s.hero.asked = !!d.heroAsked;
    if (d.rule) s.hero.floor = d.rule > 1 ? d.rule : 0; else if (d.floor > 4) { s.version = 25; s.hero.floor = d.floor > 5 ? d.floor - 3 : 0; } else { s.version = d.floor ? 22 : 21; s.hero.floor = d.floor > 1 ? d.floor : 0; }   // ancien code : la migration calcule le stade à garder
    s.days = { streak: d.streak, best: Math.max(d.best, d.streak), last: d.streak ? Progress.dayKey(now) : '' };
    Object.assign(s.collection.got, Object.fromEntries(Object.keys(this._unflags(this.PICS, d.pics)).map(k => [k, now])));
    for (const [id, L] of Object.entries(this.CH)) {
      const r = s.chapters[id];
      r.course = this._unflags(L.course, d[id + '.course']); r.cahier = this._unflags(L.cahier, d[id + '.cahier']);
      r.lessons = this._unflags(L.lessons, d[id + '.lessons']); r.manip = this._unflags(L.manip, d[id + '.manip']);
      r.passDays = Array.from({ length: d[id + '.pass'] || 0 }, (_, i) => Progress.dayKey(now - (d[id + '.pass'] - 1 - i) * 86400000)); r.lastPassT = r.passDays.length ? now : 0;
      r.best = d[id + '.eval'] || 0;
      if (d[id + '.eval']) r.evals = [{ t: now, kind: 'full', ok: d[id + '.eval'], total: 100, sec: 0, passed: d[id + '.eval'] >= CONFIG.EVAL_PASS_PCT, items: [{ p: 'Note restaurée depuis ton code', g: '—', c: '—', e: '', ok: true, ref: null }] }];
    }
    this.METHOD_IDS.forEach((m, i) => { if (!m) return; const v = (d.methods >> (3 * (4 - i))) & 7; s.methods[m].lesson = !!(v & 1); s.methods[m].workshop = !!(v & 2); s.methods[m].gold = !!(v & 4); });
    s.stories = Object.fromEntries(Object.keys(this._unflags(this.STORIES, d.stories || [])).map(k => [k, 1]));
    if (d.rule && d.stars) { for (const k of Object.keys(this._unflags(this.STORIES, d.stars))) s.stories[k] = 2; s.storyDays = Object.fromEntries(Object.keys(this._unflags(this.STORIES, d.counted)).map(k => [k, ''])); }
    for (const [m, x] of Object.entries(CONFIG.METHODS.EXTRA)) if (s.chapters[m] && s.chapters[m].course[x.lid]) s.methods[m].exp = true;   // 4e étoile : retrouvée d'après la leçon terminée
    return Storage.migrate(s);
  },
  // Code court → { ok, state } (n'applique rien : c'est à l'appelant de le faire)
  parse(text, keep) { const r = this.decode(text); return r.ok ? { ok: true, state: this.build(r.d, keep) } : r; }
};
