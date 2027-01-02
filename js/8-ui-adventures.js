/* ===== 8 · UI AVENTURES : tous les mini-problèmes, par personnage. Le chapitre n'est pas dit : trouver l'outil fait partie du problème ===== */
UI.playStory = function (k) { Adventures.start(k); UI.lastCats = null; UI.lastSerie = null; UI.serieBack = () => UI.go('adventures'); UI.go('session'); };
// UI.advBack : où mène ✕ (réglé par l'écran qui ouvre les aventures ; sinon « Réviser »)
UI.screens.adventures = function (who) {
  const h = UI.h; who = who || UI.advWho || state.hero.id || CONFIG.HERO_IDS[0]; UI.advWho = who;
  const ks = Adventures.list(who), close = UI.advBack || (() => UI.go('train'));
  UI.show(h('div', { class: 'lp advs' },
    h('header', { class: 'top' }, h('h1', { text: 'Les aventures' }), h('button', { class: 'icon-btn', 'aria-label': 'Fermer', text: '✕', onclick: close })),
    h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Personnage' }, CONFIG.HERO_IDS.map(id => h('button', { class: 'choice' + (id === who ? ' selected' : ''), 'aria-pressed': String(id === who), text: `${Hero.name(id).split(',')[0]} · ${Adventures.count(id)} / ${Adventures.list(id).length}`, onclick: () => UI.screens.adventures(id) }))),
    h('p', { class: 'muted', text: 'À toi de trouver quel outil utiliser. Les nombres changent à chaque essai.' }),
    h('div', { class: 'list' }, ks.map(k => { const g = Adventures.got(k); return h('button', { class: 'advrow', 'aria-label': `${Stories.INFO[k].t}, ${CONFIG.GRADE_LABELS[Stories.INFO[k].g - 1]}, ${g === 2 ? 'réussi sans aide' : g ? 'réussi' : 'à faire'}`, onclick: () => UI.playStory(k) },
      h('b', { class: 'advg', text: CONFIG.GRADE_LABELS[Stories.INFO[k].g - 1] }), h('strong', { text: Stories.INFO[k].t }), h('span', { text: g === 2 ? '✅⭐' : g ? '✅' : '▶' })); })),
    h('p', { class: 'muted', text: '⭐ : réussi sans coup de pouce, du premier coup.' })));
};
