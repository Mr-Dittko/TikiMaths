/* ===== 8 · UI JEU « LE BON EXPOSANT » : on touche l'exposant de la notation scientifique. Données : 2-puis-games.js ===== */
UI.screens.manipPuisExp = function (id, idx) {
  const h = UI.h, G = PuisGames, game = UI.fracGame(id, idx), N = CONFIG.PUIS_GAMES.STREAK;
  let deck = G.deck(), i = 0, streak = 0, pick = null;
  const next = () => { if (streak >= N) return game.win('Tu sais trouver le bon exposant !'); i++; if (i >= deck.length) { deck = G.deck(); i = 0; } pick = null; draw(); };
  const draw = () => {
    const c = deck[i], ok = pick === c.n;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Réussites de suite : ${streak} / ${N}` }),
      h('p', { class: 'prompt', text: 'Touche l’exposant de sa notation scientifique.' }), h('p', { class: 'bignum', text: c.v }),
      h('div', { class: 'thtiles', role: 'group', 'aria-label': 'Exposants' }, c.opts.map(n => h('button', { class: 'choice' + (pick === null ? '' : n === c.n ? ' correct' : n === pick ? ' wrong' : ''), disabled: pick !== null, text: PuisKit._n(n), onclick: () => { pick = n; streak = n === c.n ? streak + 1 : 0; draw(); } }))),
      pick === null ? null : h('div', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status' }, h('div', { text: ok ? '✅ Bravo !' : '❌ Pas tout à fait.' }), h('div', { html: G.why(c) })),
      pick === null || ok ? null : h('div', { html: G.table(c) + '<p>Le premier chiffre différent de 0 donne l’exposant : lis le haut de sa colonne.</p>' }),
      pick === null ? null : h('button', { class: 'btn big', text: streak >= N ? 'Terminer' : 'Nombre suivant', onclick: next })));
  };
  draw();
};
// « Vrai ou Piège ? » : mêmes cartes à deux boutons que Pythagore (UI.pythCards)
UI.screens.manipPuisTrue = function (id, idx) {
  UI.pythCards(id, idx, { make: () => PuisTrue.deck(state.settings.grade), why: c => PuisTrue.why(c), label: 'Vrai ou piège', count: 'Réussites', min: CONFIG.PUIS_GAMES.TRUE_MIN,
    K: [['V', '✅ Vrai'], ['P', '⚠️ Piège']], win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Écris le produit en entier, puis calcule : tu verras le piège.' });
};
