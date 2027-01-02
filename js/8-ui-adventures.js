/* ===== 8 · UI AVENTURES : tous les mini-problèmes, par personnage. Le chapitre n'est pas dit : trouver l'outil fait partie du problème ===== */
UI.playStory = function (k) { Adventures.start(k); UI.lastCats = null; UI.lastSerie = null; UI.serieBack = () => UI.go('adventures'); UI.go('session'); };
// UI.advBack : où mène ✕ (réglé par l'écran qui ouvre les aventures ; sinon « Réviser »)
// UI.advG : classe affichée (0 : celle de l'élève, ou la plus proche qui a des problèmes)
UI.screens.adventures = function (who) {
  const h = UI.h; who = who || UI.advWho || state.hero.id || CONFIG.HERO_IDS[0]; UI.advWho = who;
  const all = Adventures.list(who), G = [...new Set(all.map(k => Stories.INFO[k].g))], g0 = UI.advG = G.includes(UI.advG) ? UI.advG : Math.min(Math.max(...G), state.settings.grade), ks = all.filter(k => Stories.INFO[k].g === g0), left = Adventures.left(), again = Object.keys(state.stories).some(k => !Adventures.counts(k)), close = UI.advBack || (() => UI.go('train'));
  UI.show(h('div', { class: 'lp advs' },
    h('header', { class: 'top' }, h('h1', { text: 'Les aventures' }), h('button', { class: 'icon-btn', 'aria-label': 'Fermer', text: '✕', onclick: close })),
    h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Personnage' }, CONFIG.HERO_IDS.map(id => h('button', { class: 'choice' + (id === who ? ' selected' : ''), 'aria-pressed': String(id === who), text: `${Hero.name(id).split(',')[0]} · ${Adventures.count(id)} / ${Adventures.list(id).length}`, onclick: () => UI.screens.adventures(id) }))),
    h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Classe' }, G.map(g => h('button', { class: 'choice' + (g === g0 ? ' selected' : ''), 'aria-pressed': String(g === g0), text: CONFIG.GRADE_LABELS[g - 1], onclick: () => { UI.advG = g; UI.screens.adventures(who); } }))),
    h('p', { class: 'muted', text: !Hero.toNext() ? 'À toi de trouver quel outil utiliser. Les nombres changent à chaque essai.' : `Comptés cette semaine : ${CONFIG.STORY.WEEK - left}\u00a0/\u00a0${CONFIG.STORY.WEEK}` }),
    h('div', { class: 'list' }, ks.map(k => { const g = Adventures.got(k); return h('button', { class: 'advrow', 'aria-label': `${Stories.INFO[k].t}, ${CONFIG.GRADE_LABELS[Stories.INFO[k].g - 1]}, ${g === 2 ? 'réussi sans aide' : g ? 'réussi' : 'à faire'}${g && !Adventures.counts(k) ? ', à refaire une autre semaine pour qu’il compte' : ''}`, onclick: () => UI.playStory(k) },
      h('strong', { text: Stories.INFO[k].t }), h('span', { text: g ? (Adventures.counts(k) ? '✅' : '🔁') + (g === 2 ? '⭐' : '') : '▶' })); })),
    h('p', { class: 'muted', text: '⭐ : sans aide, du premier coup' }), again ? h('p', { class: 'muted', text: '🔁 : à refaire une autre semaine' }) : null));
};
