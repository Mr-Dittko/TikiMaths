/* ===== 8 · UI HOME : accueil ===== */
UI.launch = function (opts) {   // lance une série puis affiche la première question
  UI.lastCats = opts && opts.cats ? opts.cats : null;
  const s = opts && opts.errors ? Session.startErrors() : Session.start(opts || {});
  if (s) UI.go('session');
};

UI.screens.home = function () {
  const h = UI.h, streak = Progress.currentStreak(), nErr = Progress.dueErrors().length;
  const cards = Progress.overall().map(sk => {
    const m = sk.mastery;
    return h('button', { class: 'card', onclick: () => UI.launch({ cats: [sk.cat] }), 'aria-label': `${sk.skill} : ${m === null ? 'pas encore de données' : m + ' % de réussite'}` },
      h('span', { class: 'card-icon', 'aria-hidden': 'true', text: sk.icon }),
      h('span', { class: 'card-name', text: sk.skill }),
      h('span', { class: 'gauge', 'aria-hidden': 'true' }, h('span', { class: 'gauge-fill', style: { width: (m || 0) + '%' } })),
      h('span', { class: 'card-sub', text: m === null ? 'Pas encore de données' : m + ' % de réussite' }));
  });
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: CONFIG.APP_NAME }),
      h('button', { class: 'icon-btn', 'aria-label': 'Réglages', text: '⚙️', onclick: () => UI.go('settings') })),
    h('p', { class: 'muted', text: `Niveau : ${UI.gradeLabel()}` + (streak ? ` · 🔥 ${streak} jour${streak > 1 ? 's' : ''} de suite` : '') }),
    h('button', { class: 'btn big', text: 'Réviser', onclick: () => UI.launch({}) }),
    h('button', { class: 'btn alt', text: '📚 Chapitres', onclick: () => UI.go('chapters') }),
    h('h2', { text: 'Choisir une compétence' }),
    h('div', { class: 'grid' }, cards),
    h('div', { class: 'row' },
      h('button', { class: 'btn alt', disabled: !nErr, text: nErr ? `Mes erreurs (${nErr})` : 'Mes erreurs (aucune)', onclick: () => UI.launch({ errors: true }) }),
      h('button', { class: 'btn alt', text: 'Ma progression', onclick: () => UI.go('progress') }),
      h('button', { class: 'btn alt', text: `Méthodes (★ ${MethodEngine.methodTotalStars()}/${MethodEngine.methodMaxStars()})`, onclick: () => UI.go('methods') })),
    h('p', { class: 'muted small', text: 'Tes données restent sur ton téléphone.' }),
    h('p', { class: 'muted small', text: `build ${CONFIG.BUILD}` }));
};
