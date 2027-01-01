/* ===== 5 · ENGINE PERSONNAGE : choix et stade d'évolution (monte avec les chapitres VALIDÉS, jamais avec le temps passé). ZÉRO DOM ===== */
const Hero = {
  chosen() { return state.hero.id !== ''; },
  validated() { return CHAPTER_ORDER.filter(id => Chapters.rec(id).passDays.length >= CONFIG.EVAL_PASS_DAYS).length; },
  mastered() { return CHAPTER_ORDER.filter(id => Chapters.mastered(id)).length; },
  stage() { const n = this.validated(), m = this.mastered(); return Math.max(state.hero.floor, CONFIG.HERO_AT.filter((x, i) => n >= x && m >= CONFIG.HERO_TOP[i]).length); },      // 1..4
  // Ce qui manque pour le stade suivant : chapitres à valider, chapitres à maîtriser (0 et 0 au dernier stade)
  missing() { const k = this.stage(), up = (list, n) => (k < list.length ? Math.max(0, list[k] - n) : 0); return { val: up(CONFIG.HERO_AT, this.validated()), top: up(CONFIG.HERO_TOP, this.mastered()) }; },
  toNext() { const m = this.missing(); return m.val + m.top; },
  need() { const m = this.missing(), ch = n => `${n}\u00a0chapitre${n > 1 ? 's' : ''}`, top = `à maîtriser (${CONFIG.EVAL_TOP_PCT}\u00a0%)`; return m.val ? `${ch(m.val)} à valider${m.top ? ` et ${m.top} ${top}` : ''}` : m.top ? `${ch(m.top)} ${top}` : ''; },
  stageName(stage = this.stage(), id = state.hero.id) { return (CONFIG.HERO_STAGES[id] || CONFIG.HERO_STAGES.b)[stage - 1]; },
  name(id = state.hero.id) { return CONFIG.HERO_NAMES[id] || ''; },
  src(id = state.hero.id, stage = this.stage()) { return `${CONFIG.HERO_DIR}perso-${id}-${stage}.webp`; },
  choose(id) { if (!CONFIG.HERO_IDS.includes(id)) return false; state.hero.id = id; state.hero.asked = true; Storage.save(); return true; },
  skip() { state.hero.asked = true; Storage.save(); }
};
