/* ===== 8 · UI PERSONNAGE : choix du personnage (1er lancement ou Réglages) ===== */
UI.avatar = (size, id = state.hero.id, stage = Hero.stage()) => UI.h('img', { class: 'avatar ' + (size || '') + (stage === 4 && CONFIG.HERO_WEBP.includes(id) ? ' aura' : ''), src: Hero.src(id, stage), alt: `${Hero.name(id)}, stade ${stage} : ${Hero.stageName(stage)}`, width: '120', height: '180' });

UI.screens.hero = function (sel) {
  const h = UI.h, first = !Hero.chosen();
  sel = sel || state.hero.id || CONFIG.HERO_IDS[0];
  const cards = CONFIG.HERO_IDS.map(id => h('button', { class: 'hero-card' + (id === sel ? ' selected' : ''), 'aria-pressed': String(id === sel), 'aria-label': Hero.name(id), onclick: () => UI.screens.hero(id) },
    UI.avatar('', id, 1), h('small', { text: Hero.name(id) })));
  const choose = () => { Hero.choose(sel); UI.toast('Ton personnage est prêt ! ✨'); UI.go(first ? 'home' : 'settings'); };
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: first ? 'Choisis ton personnage' : 'Mon personnage' }),
      h('button', { class: 'icon-btn', 'aria-label': 'Fermer', text: '✕', onclick: () => { if (first) Hero.skip(); UI.go(first ? 'home' : 'settings'); } })),
    h('p', { class: 'muted', text: 'Il évolue quand tu valides des chapitres.' }),
    h('div', { class: 'hero-grid' }, cards),
    h('button', { class: 'btn big', text: 'Choisir ce personnage', onclick: choose }),
    h('button', { class: 'btn alt', text: 'Voir son évolution ➜', onclick: () => UI.go('heroStages', sel) }),
    first ? h('button', { class: 'link', text: 'Plus tard', onclick: () => { Hero.skip(); UI.go('home'); } }) : null);
};

// Deuxième écran : les quatre stades d'évolution. Un stade pas encore atteint reste une ombre (surprise à débloquer)
UI.screens.heroStages = function (sel) {
  const h = UI.h, first = !Hero.chosen();
  const now = Hero.stage(), stages = CONFIG.HERO_STAGES.map((n, i) => {
    const locked = i + 1 > now, img = UI.avatar('small', sel, i + 1);
    if (locked) img.setAttribute('alt', `Stade ${i + 1}, ${n} : à débloquer`);
    return h('figure', { class: 'hero-stage' + (locked ? ' locked' : '') + (i + 1 === now && sel === state.hero.id ? ' now' : '') }, img, h('figcaption', { text: n }));
  });
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: Hero.name(sel) }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au choix', text: '✕', onclick: () => UI.go('hero', sel) })),
    h('p', { class: 'muted', text: Hero.toNext() ? `Valide encore ${Hero.toNext()} chapitre${Hero.toNext() > 1 ? 's' : ''} pour découvrir la prochaine ombre.` : 'Tu as débloqué toute son évolution !' }),
    h('div', { class: 'hero-stages' }, stages),
    h('button', { class: 'btn big', text: 'Choisir ce personnage', onclick: () => { Hero.choose(sel); UI.toast('Ton personnage est prêt ! ✨'); UI.go(first ? 'home' : 'settings'); } }),
    h('button', { class: 'btn alt', text: '← Changer de personnage', onclick: () => UI.go('hero', sel) }));
};
