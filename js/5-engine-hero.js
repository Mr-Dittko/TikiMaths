/* ===== 5 · ENGINE PERSONNAGE : choix et stade d'évolution (monte avec les chapitres VALIDÉS, jamais avec le temps passé). ZÉRO DOM ===== */
const Hero = {
  chosen() { return state.hero.id !== ''; },
  validated() { return CHAPTER_ORDER.filter(id => Chapters.rec(id).passDays.length >= CONFIG.EVAL_PASS_DAYS).length; },
  stage() { return Math.min(CONFIG.HERO_STAGES.length, 1 + this.validated()); },      // 1..4
  stageName(stage = this.stage()) { return CONFIG.HERO_STAGES[stage - 1]; },
  name(id = state.hero.id) { return CONFIG.HERO_NAMES[id] || ''; },
  src(id = state.hero.id, stage = this.stage()) { return `${CONFIG.HERO_DIR}perso-${id}-${stage}.svg`; },
  choose(id) { if (!CONFIG.HERO_IDS.includes(id)) return false; state.hero.id = id; state.hero.asked = true; Storage.save(); return true; },
  skip() { state.hero.asked = true; Storage.save(); }
};
