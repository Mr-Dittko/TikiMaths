/* ===== 8 · UI HOME : accueil ===== */
UI.launch = function (opts) {   // lance une série puis affiche la première question
  UI.lastCats = opts && opts.cats ? opts.cats : null;
  const s = opts && opts.errors ? Session.startErrors() : Session.start(opts || {});
  if (s) UI.go('session');
};

// Anneau de progression (pct 0-100) avec un libellé au centre
UI.ring = (pct, label) => UI.h('span', { class: 'ring', 'aria-hidden': 'true', style: { background: `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--line) 0)` } }, UI.h('span', { class: 'ring-in', text: label }));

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
  const chId = CHAPTER_ORDER[0], ch = CHAPTERS[chId], steps = Chapters.steps(chId), done = steps.filter(s => s.done).length;
  const tip = CONFIG.TIKI_TIPS[Math.floor(Date.now() / 86400000) % CONFIG.TIKI_TIPS.length];
  const banner = h('section', { class: 'herobanner', 'aria-label': 'Mon personnage' },
    Hero.chosen() ? UI.avatar('', state.hero.id, Hero.stage()) : UI.tiki('happy', 'big'),
    h('div', { class: 'banner-txt' },
      h('strong', { class: 'banner-title', text: Hero.chosen() ? `${Hero.stageName()}` : 'Bienvenue !' }),
      h('span', { text: Hero.chosen() ? `${Hero.validated()} chapitre${Hero.validated() > 1 ? 's' : ''} validé${Hero.validated() > 1 ? 's' : ''}` : 'Choisis ton personnage' }),
      h('span', { text: `Niveau : ${UI.gradeLabel()}` + (streak ? ` · 🔥 ${streak} jour${streak > 1 ? 's' : ''}` : '') }),
      h('button', { class: 'banner-btn', text: Hero.chosen() ? 'Changer' : 'Choisir', onclick: () => UI.go('hero') })));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: CONFIG.APP_NAME }),
      h('button', { class: 'icon-btn', 'aria-label': 'Réglages', text: '⚙️', onclick: () => UI.go('settings') })),
    banner,
    h('div', { class: 'tiki-say' }, UI.tiki('think'), h('p', { class: 'bubble', text: tip })),
    h('button', { class: 'btn big', text: 'Réviser', onclick: () => UI.launch({}) }),
    h('button', { class: 'card mcard', 'aria-label': `${ch.title}, ${done} étapes sur ${steps.length}`, onclick: () => UI.go('chapter', chId) },
      UI.ring(Math.round(100 * done / steps.length), `${done}/${steps.length}`),
      h('span', { class: 'mc-name' }, h('strong', { text: `Mon chapitre : ${ch.title}` }), h('small', { text: done === steps.length ? 'Toutes les étapes sont faites' : `Prochaine étape : ${(steps.find(s => !s.done) || {}).label}` }), UI.chip(chId))),
    h('h2', { text: 'Choisir une compétence' }),
    h('div', { class: 'grid' }, cards),
    h('div', { class: 'row' },
      h('button', { class: 'btn alt', disabled: !nErr, text: nErr ? `Mes erreurs (${nErr})` : 'Mes erreurs (aucune)', onclick: () => UI.launch({ errors: true }) }),
      h('button', { class: 'btn alt', text: 'Ma progression', onclick: () => UI.go('progress') }),
      h('button', { class: 'btn alt', text: `Méthodes (★ ${MethodEngine.methodTotalStars()}/${MethodEngine.methodMaxStars()})`, onclick: () => UI.go('methods') })),
    h('p', { class: 'muted small', text: 'Tes données restent sur ton téléphone.' }),
    h('p', { class: 'muted small', text: `build ${CONFIG.BUILD}` }));
};
