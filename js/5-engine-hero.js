/* ===== 5 · ENGINE PERSONNAGE : choix et stade d'évolution (monte avec les chapitres VALIDÉS et les problèmes réussis, jamais avec le temps passé). ZÉRO DOM ===== */
const Hero = {
  chosen() { return state.hero.id !== ''; },
  validated() { return CHAPTER_ORDER.filter(id => Chapters.rec(id).passDays.length >= CONFIG.EVAL_PASS_DAYS).length; },
  mastered() { return CHAPTER_ORDER.filter(id => Chapters.mastered(id)).length; },
  // Les quatre conditions : [clé, nombre à atteindre pour chaque stade, où en est l'élève]
  _rules() { return [['val', CONFIG.HERO_AT, this.validated()], ['top', CONFIG.HERO_TOP, this.mastered()], ['pb', CONFIG.HERO_PB, Adventures.counted()], ['star', CONFIG.HERO_STAR, Adventures.stars()]]; },
  stage() { const R = this._rules(); return Math.max(state.hero.floor, CONFIG.HERO_AT.filter((_, i) => R.every(([, list, n]) => n >= list[i])).length); },      // 1..4
  // Conditions du stade suivant : [{ k, n: déjà fait, of: à atteindre }] ; vide au dernier stade
  goals() { const s = this.stage(); return s >= CONFIG.HERO_AT.length ? [] : this._rules().filter(([, list]) => list[s]).map(([k, list, n]) => ({ k, n: Math.min(n, list[s]), of: list[s] })); },
  missing() { const o = { val: 0, top: 0, pb: 0, star: 0 }; for (const g of this.goals()) o[g.k] = g.of - g.n; return o; },
  toNext() { return Object.values(this.missing()).reduce((a, b) => a + b, 0); },
  // En une phrase courte : « 2 chapitres à valider et 1 problème à réussir »
  need() {
    const m = this.missing(), s = (n, w) => `${n}\u00a0${w}${n > 1 ? 's' : ''}`;
    return [m.val ? `${s(m.val, 'chapitre')} à valider` : m.top ? `${s(m.top, 'chapitre')} à maîtriser` : '', m.pb ? `${s(m.pb, 'problème')} à réussir` : m.star ? `${s(m.star, 'problème')} à réussir sans aide` : ''].filter(Boolean).join(' et ');
  },
  stageName(stage = this.stage(), id = state.hero.id) { return (CONFIG.HERO_STAGES[id] || CONFIG.HERO_STAGES.b)[stage - 1]; },
  name(id = state.hero.id) { return CONFIG.HERO_NAMES[id] || ''; },
  src(id = state.hero.id, stage = this.stage()) { return `${CONFIG.HERO_DIR}perso-${id}-${stage}.webp`; },
  choose(id) { if (!CONFIG.HERO_IDS.includes(id)) return false; state.hero.id = id; state.hero.asked = true; Storage.save(); return true; },
  skip() { state.hero.asked = true; Storage.save(); }
};
