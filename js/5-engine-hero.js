/* ===== 5 · ENGINE PERSONNAGE : choix et stade d'évolution (monte avec les chapitres VALIDÉS, jamais avec le temps passé). ZÉRO DOM ===== */
const Hero = {
  chosen() { return state.hero.id !== ''; },
  validated() { return CHAPTER_ORDER.filter(id => Chapters.rec(id).passDays.length >= CONFIG.EVAL_PASS_DAYS).length; },
  stage() { const n = this.validated(); return Math.max(state.hero.floor, CONFIG.HERO_AT.filter(x => n >= x).length); },      // 1..4
  toNext() { const at = CONFIG.HERO_AT[this.stage()]; return at === undefined ? 0 : at - this.validated(); },   // chapitres à valider avant le stade suivant (0 : dernier stade)
  stageName(stage = this.stage(), id = state.hero.id) { return (CONFIG.HERO_STAGES[id] || CONFIG.HERO_STAGES.b)[stage - 1]; },
  name(id = state.hero.id) { return CONFIG.HERO_NAMES[id] || ''; },
  src(id = state.hero.id, stage = this.stage()) { return `${CONFIG.HERO_DIR}perso-${id}-${stage}.webp`; },
  choose(id) { if (!CONFIG.HERO_IDS.includes(id)) return false; state.hero.id = id; state.hero.asked = true; Storage.save(); return true; },
  skip() { state.hero.asked = true; Storage.save(); }
};
