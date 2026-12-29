/* ===== 8 · UI JEU « TOUCHE LE CÔTÉ ADJACENT » (trigonométrie). Écran commun : UI.touchSide (8-ui-pyth-games.js) ; données : 2-trig-games.js ===== */
UI.screens.manipTrigAdj = function (id, idx) {
  const G = TrigGames;
  UI.touchSide(id, idx, { N: CONFIG.TRIG_GAMES.STREAK, make: t => G.tri(t), good: t => G.good(t), ask: t => G.ask(t), why: (t, i) => G.why(t, i), win: 'Tu repères le côté adjacent dans toutes les positions !' });
};
// « Multiplier ou diviser ? » : dix cartes, comme les jeux de tri de Pythagore
UI.screens.manipTrigOp = function (id, idx) {
  UI.pythCards(id, idx, { make: () => TrigGames.opDeck(), why: c => TrigGames.opWhy(c), label: 'Multiplier ou diviser', count: 'Réussites',
    K: [['M', '✖️\nJe multiplie'], ['D', '➗\nJe divise']],
    win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Repère d’abord l’hypoténuse. Cherches-tu l’hypoténuse ou le côté adjacent ?' });
};
// « Cosinus, sinus ou tangente ? » (3e)
UI.screens.manipTrigSct = function (id, idx) {
  UI.pythCards(id, idx, { make: () => TrigGames.sctDeck(), why: c => TrigGames.sctWhy(c), label: 'Cosinus, sinus ou tangente', count: 'Réussites',
    K: [['cos', 'Cosinus'], ['sin', 'Sinus'], ['tan', 'Tangente']],
    win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Repère les deux côtés utiles : adjacent, opposé ou hypoténuse ? Pense à CAH, SOH, TOA.' });
};
