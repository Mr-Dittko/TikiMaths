/* ===== 1 · CONFIG : réglages et équilibrage (aucun nombre magique ailleurs) ===== */
const CONFIG = {
  BUILD: 2,                // à incrémenter avec CACHE_NAME dans sw.js
  APP_NAME: 'TikiMaths',
  SAVE_KEY: 'tikimaths_save',
  SAVE_VERSION: 1,

  // Questions : anti-répétition et répétition espacée
  RECENT_MEMORY: 12,       // jamais la même question parmi les N dernières posées (state.recentQ)
  REVIEW_GAP_SEC: 600,     // une question ratée ne revient pas avant ce délai
  FLASH_REVIEW_CHANCE: 0.5,// flash : part de questions déjà vues (répétition espacée)

  // Carnet de méthodes
  METHODS: {
    SNOOZE_AFTER_PASSES: 2,// après N refus d'affilée, on n'insiste plus pendant SNOOZE_HOURS
    SNOOZE_HOURS: 24,
    EXTRA: { proba: { key: 'exp', label: 'Expérience' } }, // 4e étoile de « probabilités » : la simulation (loi des grands nombres)
    WORKSHOP_PASS: 3,      // bonnes réponses sur 4 pour valider l'atelier (★ argent)
    GOLD_WINDOW: 8, GOLD_CORRECT: 6, // ★ or : 6 bonnes réponses sur les 8 dernières questions de la méthode
    LESSON_OK: 3, LESSON_PCT: 70,    // une leçon est maîtrisée : au moins 3 réussites et 70 %
    REVIEW_CHANCE: 0.15,   // chance d'un rappel de méthode (si la méthode n'est pas encore à l'or)
    REVIEW_GAP: 6          // au moins N questions flash entre deux rappels
  }
};
