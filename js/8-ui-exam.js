/* ===== 8 · UI CONTRÔLE : « J'ai un contrôle » (carte d'accueil, écran du contrôle). Règles : 5-engine-exam.js. Choix des leçons et de la date : 8-ui-homework.js ===== */
UI.examTitle = E => `Contrôle ${Homework.soon(E.due)}`;
UI.examSeen = () => { const C = Exam.count(); return `${C.n} leçon${C.n > 1 ? 's' : ''} sur ${C.total} revue${C.n > 1 ? 's' : ''}`; };

// Carte de l'accueil, à la place de « Mes 5 minutes »
UI.examCard = function (E, D) {
  const h = UI.h, go = E.left > 0, done = go && D.step === 2, name = UI.examTitle(E);
  const title = !go ? `📝 ${name}` : done ? '✅ Fait pour aujourd’hui' : `▶ ${name}`, sub = !go ? 'Relire une leçon' : done ? `${name} · ${UI.examSeen()}` : UI.examSeen();
  return h('button', { class: 'daily' + (done ? ' ok' : ''), onclick: UI.startDaily }, h('strong', { text: title }), h('small', { text: sub }), UI.weekDots());
};

// Choisir ou modifier : écrans « leçons » puis « date »
UI.examMake = function () {
  const E = Exam.cur(); UI._mk = { exam: true, g: state.settings.grade, ks: E ? [...E.ks] : [], due: E ? E.due : '', tab: {} }; UI.go('hwPick');
};

UI.screens.exam = function () {
  const h = UI.h, D = Daily.today(), E = Exam.cur(); if (!E) return UI.go('home');
  const live = E.left > 0, STATE = { new: ['⬜', 'pas encore revue'], ko: ['🔁', 'à retravailler'], ok: ['✅', 'réussie la dernière fois'] };
  const rows = E.ks.map(k => { const x = Daily.lesson(k), r = Exam.log(k), [ic, t] = STATE[!r ? 'new' : r.ok ? 'ok' : 'ko'];
    return h('button', { class: 'choice serow', 'aria-label': `${x.L.title} : ${t}. Ouvrir la leçon`, text: `${ic} ${x.L.title}`, onclick: () => { UI.lessonFrom = { key: k, back: () => UI.go('exam') }; UI.go('courseLesson', x.id, x.lid, Chapters.pos(x.id, x.lid).at); } }); });
  const start = () => { if (Daily.today().step === 2) Daily.again(); UI.startDaily(); };
  UI.show(h('div', { class: 'lp' }, UI.hwTop('Mon contrôle', () => UI.go('home')),
    h('p', { class: 'verdict', text: UI.examTitle(E) }), h('p', { text: live ? `${UI.examSeen()}. Touche une leçon pour la relire.` : 'Touche une leçon pour la relire.' }),
    h('div', { class: 'list tight' + (rows.length > 5 ? ' two' : '') }, rows),
    h('p', { class: 'muted', text: Object.values(STATE).map(s => s.join(' ')).join(' · ') }),
    live ? h('button', { class: 'btn big', text: D.step === 2 ? 'Encore une séance' : D.step === 1 ? '▶ Finir ma séance' : '▶ Commencer ma séance', onclick: start }) : null,
    h('div', { class: 'row' }, h('button', { class: 'btn alt', text: 'Modifier', onclick: UI.examMake }),
      h('button', { class: 'btn alt', text: 'Retirer', onclick: () => { if (confirm('Retirer ce contrôle ? Tes leçons terminées restent enregistrées.')) { Exam.remove(); UI.go('home'); } } }))));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};
