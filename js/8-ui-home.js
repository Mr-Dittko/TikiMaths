/* ===== 8 · UI HOME : accueil ===== */
UI.launch = function (opts) {   // lance une série puis affiche la première question
  UI.lastCats = opts && opts.cats ? opts.cats : null;
  UI.lastSerie = opts && opts.serie ? opts.serie : null;   // { id, lids } : série choisie leçon par leçon
  UI.serieBack = (opts && opts.back) || null;   // série lancée depuis une leçon : retour à cette leçon
  const s = opts && opts.errors ? Session.startErrors() : opts && opts.serie ? Session.start({ questions: Chapters.series(opts.serie.id, opts.serie.lids, CONFIG.SESSION_LENGTH, { story: true }), cats: [CHAPTERS[opts.serie.id].skill] }) : Session.start(opts || {});
  if (s) UI.go('session');
};

// Anneau de progression (pct 0-100) avec un libellé au centre
UI.ring = (pct, label) => UI.h('span', { class: 'ring', 'aria-hidden': 'true', style: { background: `conic-gradient(var(--accent) ${pct * 3.6}deg, var(--line) 0)` } }, UI.h('span', { class: 'ring-in', text: label }));

// Décor : le personnage en grand et l'ombre de sa prochaine évolution. Le fond est une image (assets/decor/, choisie en CSS selon le thème)
UI.homeScene = function () {
  const h = UI.h, id = state.hero.id, st = Hero.stage(), next = Hero.chosen() && Hero.toNext() > 0;
  const shade = next ? UI.avatar('shade', id, st + 1) : null; if (shade) shade.setAttribute('alt', '');
  return h('section', { class: 'scene' },
    h('header', { class: 'top' }, h('h1', { text: CONFIG.APP_NAME }), h('button', { class: 'icon-btn', 'aria-label': 'Réglages', onclick: () => UI.go('settings') }, UI.icon('settings'))),
    h('button', { class: 'cast' + (next ? '' : ' solo'), 'aria-label': Hero.chosen() ? 'Mon personnage : voir ou changer' : 'Choisir ton personnage', onclick: () => UI.go('hero') },
      Hero.chosen() ? UI.avatar('', id, st) : UI.tiki('happy', 'big'), next ? h('span', { class: 'shadebox' }, shade, h('span', { class: 'lock' }, UI.icon('lock'))) : null));
};
// Jauge vers la prochaine évolution : une case par chapitre à valider, une par chapitre à maîtriser
UI.homeEvo = function () {
  const h = UI.h, k = Hero.stage(), miss = Hero.missing(), left = miss.val + miss.top, goal = left ? CONFIG.HERO_AT[k] + CONFIG.HERO_TOP[k] : 1, n = goal - left, many = left > 1 ? 's' : '', up = Hero.stageName(k + 1);
  if (!Hero.chosen()) return h('button', { class: 'evo', onclick: () => UI.go('hero') }, h('span', { class: 'evo-top' }, h('strong', { text: 'Bienvenue !' }), h('small', { text: `Classe de ${UI.gradeLabel()}` })), h('small', { text: 'Choisis ton personnage ➜' }));
  return h('button', { class: 'evo', onclick: () => UI.go('heroStages', state.hero.id) }, h('span', { class: 'evo-top' }, h('strong', { text: Hero.stageName() }), h('small', { text: `Classe de ${UI.gradeLabel()}` })),
    h('span', { class: 'evo-bar', 'aria-hidden': 'true' }, Array.from({ length: goal }, (_, i) => h('span', { class: !left || i < n ? 'on' : '' }))),
    h('small', { text: miss.top ? `Pour devenir ${up} : ${Hero.need()}` : left ? `Encore ${left} chapitre${many} pour devenir ${up}` : 'Toute son évolution est débloquée 🎉' }));
};

UI.screens.home = function () {
  const h = UI.h; UI.tint(null);
  Homework.refresh();   // avant « Mes 5 minutes » : une date passée ajoute des leçons vues en classe
  const chId = state.lastChapter, ch = CHAPTERS[chId], steps = Chapters.steps(chId), done = steps.filter(s => s.done).length, next = steps.find(s => !s.done);
  const tile = (icon, text, label, to) => h('button', { class: 'htile ht-' + icon, 'aria-label': label, onclick: () => UI.go(to) }, UI.icon(icon), h('span', { text }));
  const nCol = CONFIG.COLLECTION ? Games.PICTURES.filter(x => state.collection.got[x.id]).length : 0, scene = UI.homeScene();
  UI.show(h('div', { class: 'home' }, scene, UI.homeEvo(), UI.hwCards(), UI.dailyCard(),
    h('button', { class: 'hchap th-' + UI.themeOf(chId), 'aria-label': `Mon chapitre : ${ch.title}, ${done} étapes sur ${steps.length}`, onclick: () => UI.go('chapter', chId) }, UI.icon(chId),
      h('span', { class: 'mc-name' }, h('strong', { text: ch.title }), h('small', { text: next ? `Ensuite : ${next.label}` : 'Toutes les étapes sont faites' })), h('b', { text: `${done} sur ${steps.length}` })),
    h('div', { class: 'htiles' }, tile('train', 'Réviser', 'Réviser', 'train'), tile('lexique', 'Tiki', 'Demande à Tiki', 'lexique'), tile('progress', 'Progrès', 'Ma progression', 'progress'),
      state.settings.grade >= CONFIG.BREVET.GRADE ? UI.brevetTile(tile) : null),
    !CONFIG.COLLECTION ? null : h('button', { class: 'btn alt', text: `🖼️ Ma collection : ${nCol} sur ${Games.PICTURES.length}`, onclick: () => UI.go('collection') })));
  UI.fitHome(scene);
};
// Le décor prend la place libre : on part de sa plus grande hauteur, on retire ce qui dépasse. S'il ne reste pas assez, on allège les cartes, un cran à la fois
UI.fitHome = function (scene) {
  const [min, max, low] = CONFIG.HOME_SCENE, root = scene.parentNode; if (!root) return;
  const set = () => { scene.style.height = max + 'px'; const e = document.documentElement, over = Math.max(0, (e.scrollHeight || 0) - window.innerHeight) || 0; const H = Math.max(/slim3/.test(root.className) ? 100 : min, max - over); scene.style.height = H + 'px'; scene.className = 'scene' + (H < low ? ' low' : ''); };
  set(); for (const c of ['slim1', 'slim2', 'slim3']) { if (UI.fits()) return; root.className += ' ' + c; set(); }
};

// Réviser : série mélangée, une compétence au choix, mes erreurs, fiches mémo (remplace « Réviser » et « Compétences »)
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
  cards.push(h('button', { class: 'card skrow advcard', onclick: () => { UI.advBack = null; UI.go('adventures'); } }, h('span', { class: 'card-icon', 'aria-hidden': 'true', text: '🧭' }), h('span', { class: 'sk-mid' }, h('span', { class: 'card-name', text: 'Les aventures' }))));
  const head = h('h2', { text: 'Une compétence' }), list = h('div', { class: 'list sk' }, cards);
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Réviser' }), UI.gear(), h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('div', { class: 'row trainrow' }, h('button', { class: 'btn', text: '🎲 Série mélangée', onclick: () => UI.launch({}) }), h('button', { class: 'btn alt', text: Exam.cur() ? '📝 Mon contrôle' : '📝 J’ai un contrôle', onclick: () => (Exam.cur() ? UI.go('exam') : UI.examMake()) })),
    head,
    list,
    h('div', { class: 'row' },
      h('button', { class: 'btn alt', disabled: !nErr, text: nErr ? `Mes erreurs (${nErr})` : 'Mes erreurs (0)', onclick: () => UI.launch({ errors: true }) }),
      h('button', { class: 'btn alt', text: '📋 Fiches mémo', onclick: () => UI.go('memos') }))));
  if (!UI.fits()) head.hidden = true;   // beaucoup de compétences : le sous-titre laisse la place
  if (!UI.fits()) list.className += ' duo';   // puis deux colonnes
  if (!UI.fits()) list.className += ' serre';   // puis des lignes plus basses
  if (!UI.fits()) list.className += ' mini';   // 15 compétences : icônes plus petites
  if (!UI.fits()) list.className += ' bas';   // 19 compétences : lignes de 44 px
};
