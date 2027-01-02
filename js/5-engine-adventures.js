/* ===== 5 · ENGINE AVENTURES : mini-problèmes réussis (js/2-stories.js). Une réussite est gardée pour toujours. ZÉRO DOM ===== */
const Adventures = {
  // alone : sans coup de pouce et du premier coup (2) ; sinon 1. On garde le meilleur résultat
  win(k, alone) { if (!Stories.INFO[k]) return; state.stories[k] = Math.max(state.stories[k] || 0, alone ? 2 : 1); Storage.save(); },
  got(k) { return state.stories[k] || 0; },
  // Problèmes d'un personnage, de la 6e à la 3e
  list(who) { return Object.keys(Stories.INFO).filter(k => Stories.INFO[k].who === who).sort((a, b) => Stories.INFO[a].g - Stories.INFO[b].g); },
  count(who) { return Object.keys(Stories.INFO).filter(k => (!who || Stories.INFO[k].who === who) && this.got(k)).length; },
  start(k) { return Session.start({ questions: [Stories.question(k)], mode: 'story' }); }
};
