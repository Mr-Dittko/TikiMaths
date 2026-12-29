/* ===== 8 · UI JEU « TOUCHE LE CÔTÉ ADJACENT » (trigonométrie). Écran commun : UI.touchSide (8-ui-pyth-games.js) ; données : 2-trig-games.js ===== */
UI.screens.manipTrigAdj = function (id, idx) {
  const G = TrigGames;
  UI.touchSide(id, idx, { N: CONFIG.TRIG_GAMES.STREAK, make: t => G.tri(t), good: t => G.good(t), ask: t => G.ask(t), why: (t, i) => G.why(t, i), win: 'Tu repères le côté adjacent dans toutes les positions !' });
};
