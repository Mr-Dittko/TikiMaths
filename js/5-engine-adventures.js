/* ===== 5 · ENGINE AVENTURES : mini-problèmes réussis (js/2-stories.js). Une réussite est gardée pour toujours. ZÉRO DOM ===== */
const Adventures = {
  // alone : sans coup de pouce et du premier coup (2) ; sinon 1. On garde le meilleur résultat
  // Rend 'new' : il compte pour le personnage ; 'later' : déjà assez cette semaine, à refaire une autre semaine pour qu'il compte ; '' : il comptait déjà
  win(k, alone, now = Date.now()) {
    if (!Stories.INFO[k]) return '';
    state.stories[k] = Math.max(this.got(k), alone ? 2 : 1); let r = '';
    if (!this.counts(k)) { r = this.left(now) ? 'new' : 'later'; if (r === 'new') state.storyDays[k] = Progress.dayKey(now); }
    Storage.save(); return r;
  },
  counts(k) { return state.storyDays[k] !== undefined; },
  _monday(now) { const d = new Date(now); return Progress.dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7, 12).getTime()); },
  // Combien de nouveaux problèmes peuvent encore compter cette semaine (du lundi au dimanche)
  left(now = Date.now()) { const m = this._monday(now); return Math.max(0, CONFIG.STORY.WEEK - Object.values(state.storyDays).filter(d => d >= m).length); },
  // Problèmes qui comptent, et parmi eux ceux réussis sans aide
  counted() { return Object.keys(state.storyDays).length; },
  stars() { return Object.keys(state.storyDays).filter(k => this.got(k) === 2).length; },
  got(k) { return state.stories[k] || 0; },
  // Problèmes d'un personnage, de la 6e à la 3e
  list(who) { return Object.keys(Stories.INFO).filter(k => Stories.INFO[k].who === who).sort((a, b) => Stories.INFO[a].g - Stories.INFO[b].g); },
  count(who) { return Object.keys(Stories.INFO).filter(k => (!who || Stories.INFO[k].who === who) && this.got(k)).length; },
  start(k) { return Session.start({ questions: [Stories.question(k)], mode: 'story' }); }
};
