/* ===== 8 · UI HOME : accueil ===== */
UI.launch = function (opts) {   // lance une série puis affiche la première question
  UI.lastCats = opts && opts.cats ? opts.cats : null;
  UI.lastSerie = opts && opts.serie ? opts.serie : null;   // { id, lids } : série choisie leçon par leçon
  UI.serieBack = (opts && opts.back) || null;   // série lancée depuis une leçon : retour à cette leçon
  const s = opts && opts.errors ? Session.startErrors() : opts && opts.serie ? Session.start({ questions: Chapters.series(opts.serie.id, opts.serie.lids), cats: [CHAPTERS[opts.serie.id].skill] }) : Session.start(opts || {});
  if (s) UI.go('session');
};

// Anneau de progression (pct 0-100) avec un libellé au centre
UI.ring = (pct, label) => UI.h('span', { class: 'ring', 'aria-hidden': 'true', style: { background: `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--line) 0)` } }, UI.h('span', { class: 'ring-in', text: label }));

UI.screens.home = function () {
  const h = UI.h;
  Homework.refresh();   // avant « Mes 5 minutes » : une date passée ajoute des leçons vues en classe
  const chId = state.lastChapter, ch = CHAPTERS[chId], steps = Chapters.steps(chId), done = steps.filter(s => s.done).length;
  const banner = h('section', { class: 'herobanner', 'aria-label': 'Mon personnage' },
    Hero.chosen() ? UI.avatar('', state.hero.id, Hero.stage()) : UI.tiki('happy', 'big'),
    h('div', { class: 'banner-txt' },
      h('strong', { class: 'banner-title', text: Hero.chosen() ? `${Hero.stageName()}` : 'Bienvenue !' }),
      h('span', { text: Hero.chosen() ? `${Hero.validated()} chapitre${Hero.validated() > 1 ? 's' : ''} validé${Hero.validated() > 1 ? 's' : ''}` : 'Choisis ton personnage' }),
      h('span', { text: `Niveau : ${UI.gradeLabel()}` }),
      h('button', { class: 'banner-btn', text: Hero.chosen() ? 'Changer' : 'Choisir', onclick: () => UI.go('hero') })));
  const sk = Progress.overall().filter(x => x.mastery !== null), avg = sk.length ? Math.round(sk.reduce((a, x) => a + x.mastery, 0) / sk.length) : null;
  const nCol = CONFIG.COLLECTION ? Games.PICTURES.filter(x => state.collection.got[x.id]).length : 0;
  const mini = (label, text, sub, to) => h('button', { class: 'card mini', 'aria-label': label, onclick: () => UI.go(to) }, h('strong', { text }), h('small', { text: sub }));
  UI.show(h('div', { class: 'home' },
    h('header', { class: 'top' }, h('h1', { text: CONFIG.APP_NAME }),
      h('button', { class: 'icon-btn', 'aria-label': 'Réglages', text: '⚙️', onclick: () => UI.go('settings') })),
    banner,
    UI.hwCards(),
    UI.dailyCard(),
    h('button', { class: 'card mcard', 'aria-label': `${ch.title}, ${done} étapes sur ${steps.length}`, onclick: () => UI.go('chapter', chId) },
      UI.ring(Math.round(100 * done / steps.length), `${done}/${steps.length}`),
      h('span', { class: 'mc-name' }, h('strong', { text: `Mon chapitre : ${ch.title}` }), h('small', { text: done === steps.length ? 'Toutes les étapes sont faites' : `Prochaine étape : ${(steps.find(s => !s.done) || {}).label}` }), UI.chip(chId))),
    h('div', { class: 'row homerow' }, h('button', { class: 'btn', text: '🎯 Réviser', onclick: () => UI.go('train') }), h('button', { class: 'btn alt', text: '🔎 Demande à Tiki', onclick: () => UI.go('lexique') })),
    h('div', { class: 'row minis' }, mini(`Ma progression : maîtrise ${avg === null ? 'pas encore de données' : avg + ' %'}`, '📈 Ma progression', avg === null ? 'À découvrir' : `${avg} % de réussite`, 'progress'),
      state.settings.grade >= CONFIG.BREVET.GRADE ? UI.brevetMini() : null,
      !CONFIG.COLLECTION ? null : mini(`Ma collection : ${nCol} images sur ${Games.PICTURES.length}`, '🖼️ Ma collection', `${nCol} sur ${Games.PICTURES.length} images`, 'collection'))));
  const chip = document.querySelector('#app .mcard .chip-status'), hb = document.querySelector('#app .herobanner');   // petit écran : on serre
  if (!UI.fits() && chip) chip.hidden = true;
  if (!UI.fits() && hb) hb.className += ' tight';
  const nm = document.querySelector('#app .mcard:not(.hwcard) .mc-name strong'); if (!UI.fits() && nm) nm.textContent = nm.textContent.replace(/^Mon chapitre : /, '');   // titre de chapitre long
  const root = document.getElementById('app');   // travail de la classe affiché : on serre encore, un cran à la fois
  if (state.homework.list.length) for (const c of ['hw1', 'hw2', 'hw3']) if (!UI.fits()) root.firstChild.className += ' ' + c;
};

// Réviser : série mélangée, une compétence au choix, mes erreurs, méthodes (remplace « Réviser » et « Compétences »)
UI.screens.train = function () {
  const h = UI.h, nErr = Progress.dueErrors().length;
  const cards = Progress.overall().map(sk => {
    const m = sk.mastery;
    return h('button', { class: 'card skrow', onclick: () => UI.launch({ cats: [sk.cat] }), 'aria-label': `${sk.skill} : ${m === null ? 'pas encore de données' : m + ' % de réussite'}` },
      h('span', { class: 'card-icon', 'aria-hidden': 'true', text: sk.icon }),
      h('span', { class: 'sk-mid' }, h('span', { class: 'card-name', text: sk.skill }),
        h('span', { class: 'gauge', 'aria-hidden': 'true' }, h('span', { class: 'gauge-fill', style: { width: (m || 0) + '%' } }))),
      h('span', { class: 'card-sub', text: m === null ? '—' : m + ' %' }));
  });
  const head = h('h2', { text: 'Une compétence' }), list = h('div', { class: 'list sk' }, cards);
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Réviser' }), UI.gear(), h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('div', { class: 'row trainrow' }, h('button', { class: 'btn', text: '🎲 Série mélangée', onclick: () => UI.launch({}) }), h('button', { class: 'btn alt', text: Exam.cur() ? '📝 Mon contrôle' : '📝 J’ai un contrôle', onclick: () => (Exam.cur() ? UI.go('exam') : UI.examMake()) })),
    head,
    list,
    h('div', { class: 'row' },
      h('button', { class: 'btn alt', disabled: !nErr, text: nErr ? `Mes erreurs (${nErr})` : 'Mes erreurs (aucune)', onclick: () => UI.launch({ errors: true }) }),
      h('button', { class: 'btn alt', text: `Méthodes (★ ${MethodEngine.methodTotalStars()}/${MethodEngine.methodMaxStars()})`, onclick: () => UI.go('methods') }))));
  if (!UI.fits()) head.hidden = true;   // beaucoup de compétences : le sous-titre laisse la place
  if (!UI.fits()) list.className += ' duo';   // puis deux colonnes
  if (!UI.fits()) list.className += ' serre';   // puis des lignes plus basses
  if (!UI.fits()) list.className += ' mini';   // 15 compétences : icônes plus petites
};
