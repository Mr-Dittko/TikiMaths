/* ===== 1 · CONFIG : réglages et équilibrage (aucun nombre magique ailleurs) ===== */
const CONFIG = {
  BUILD: 209,
  LONG_CODE: 60,   // code de reprise plus long que cela (tirets compris) : affichage serré
  PLACEMENT_QUESTIONS: 3,                     // « Je connais déjà » : questions toutes à réussir pour valider la leçon                // à incrémenter avec CACHE_NAME dans sw.js
  APP_NAME: 'TikiMaths',
  SAVE_KEY: 'tikimaths_save',
  SAVE_VERSION: 26,

  // Questions : anti-répétition et répétition espacée
  RECENT_MEMORY: 12,       // jamais la même question parmi les N dernières posées (state.recentQ)
  REVIEW_GAP_SEC: 600,     // une question ratée ne revient pas avant ce délai
  FLASH_REVIEW_CHANCE: 0.5,// flash : part de questions déjà vues (répétition espacée)

  // Réglages de l'élève
  GRADE_DEFAULT: 4,        // niveau de classe par défaut : 1 = 6e, 2 = 5e, 3 = 4e, 4 = 3e (tous les modèles)
  GRADE_MIN: 1, GRADE_MAX: 4,
  GRADE_LABELS: ['6e', '5e', '4e', '3e'],       // libellé de chaque niveau (index = niveau − 1)

  THEMES: [{ id: 'auto', label: 'Auto' }, { id: 'light', label: 'Clair' }, { id: 'dark', label: 'Sombre' }],
  THEME_DEFAULT: 'auto',
  TEXT_SIZES: [{ id: 'normal', label: 'Normal', scale: 1 }, { id: 'large', label: 'Grand', scale: 1.2 }, { id: 'xlarge', label: 'Très grand', scale: 1.4 }],
  TEXT_SIZE_DEFAULT: 'normal',
  THEME_COLORS: { light: '#2563eb', dark: '#0f172a' },   // couleur de la barre du navigateur

  // Sauvegarde sans compte : « code de sauvegarde »
  BACKUP_PREFIX: 'TM1',
  BACKUP_HISTORY_KEEP: 30,                     // questions ratées emportées dans le code (le reste est recalculé)
  TOAST_MS: 3500,
  RECENT_SESSIONS_SHOWN: 8,                    // séries listées dans l'écran Progression

  // Séances et progression
  SESSION_LENGTH: 10,                          // questions par série
  // Jeux des fractions : manches à réussir, essais, limites
  PROP_GAMES: { CARDS: 8, PASS: 7, RECIPE_ROUNDS: 4, STEP_ML: 25, MAX_ML: 200, MAX_PARTS: 16, AIM_ROUNDS: 6, A_MAX: 5 },
  WRITE_TRIES: 2,                              // réponses fausses avant d'afficher la correction (réponse écrite)
  REL_GAMES: { ROUNDS: 5 },                    // missions à réussir par manipulation (nombres relatifs)
  EQ_GAMES: { ROUNDS: 5 },                     // énigmes à réussir (équations)
  PROBA_GAMES: { GOAL: 9, EVENTS: 3, BAGS: [[8], [12], [20], [8, 12], [12, 20]], ONE: 3, RACE: [[6, 6], [4, 4], [4, 6]], FINISH: 12 },   // « Place l'évènement » (probabilités) : évènements à bien placer pour gagner, évènements par situation ; « Compose le sac » : tailles de sac possibles à chaque manche, premières manches avec une seule couleur demandée ; « La course des sommes » : faces des deux dés à chaque manche, longueur de la piste
  // « Ouvre l'angle » : mesures demandées à chaque manche, départs, ouverture en degrés (petit et grand pas), bornes, écart accepté, essais avant l'aide
  ANG_GAMES: { OPEN: [[40, 50, 60], [110, 120, 130], [20, 30, 70], [140, 150, 160]], FROM: [15, 85, 95, 172], SMALL: 3, BIG: 14, MIN: 5, MAX: 178, NEAR: 10, TRIES: 2,
    STICKS: ['yes', 'no', 'yes', 'no'], STICK_MIN: 3, STICK_MAX: 15, STICK_OK: 3, CORNERS: ['par', 'rec', 'los', 'car'], GRID_W: 7, GRID_H: 6, TWINS: ['sss', 'sas', 'asa', 'aaa', 'ssa'], ALIKE: 4 },   // « Trois baguettes » : but de chaque manche, longueurs, nombre minimal de bons et de mauvais choix (sur 10) ; « Le quatrième sommet » : but de chaque manche, points du quadrillage ; « Égaux ou pas ? » : un codage par manche ; « Trouve le semblable » : nombre de manches
  // Ateliers de programmation et jeu « L'expédition » : durée d'une carte (ms : la plus longue, la plus courte, et durée totale visée), hauteur minimale du plateau (px), essais avant « Voir une solution », nombre de répétitions (min, max, au départ), visage dans l'image du personnage (cadre, cercle)
  ALGO: { STEP_MS: 450, STEP_MIN: 160, RUN_MS: 6000, BOARD_MIN: 80, TRIES: 3, REPEAT: [2, 12, 2], LAB_W: 142, LAB_H: 210, STAGE_MIN: 165, VAR_MS: 900, KEY_S: 19, DRAW_W: 120, DRAW_H: 190, FRAMES: 36, PLAY_S: 44, ROSE: { N: [1, 24], SIDE: [10, 100], W: 120, H: 190, WIDE: 286, LOW: 110 }, NUM: { STEP: 10, MOVE: [10, 200], X: [-200, 200], Y: [-150, 150] }, FACE: { box: '175 45 190 190', c: [270, 140, 95] } },
  // « Le miroir » : points par côté du quadrillage, genre de figure à chaque manche (formes simples, puis dessins ; axe vertical, puis en diagonale), erreurs avant l'aide
  SYM_GAMES: { SIZE: 7, ROUNDS: ['forme1', 'forme2', 'dessin1', 'dessin2', 'oblique1', 'oblique2'], TRIES: 2 },
  // « Trouve le centre » : points par côté, genre de figure à chaque manche (de deux triangles à une figure seule), erreurs avant l'aide
  // « Glisse le motif » : points par côté, largeur du quadrillage ; à chaque manche, genre de figure et de trajet (droit, oblique, ou de B vers A) ; erreurs avant l'aide
  SYM_SLIDE: { SIZE: 9, WIDTH: 288, ROUNDS: [['tri', 'droit'], ['quad', 'oblique'], ['dessin', 'oblique'], ['dessin', 'oblique'], ['dessin', 'envers'], ['dessin', 'envers']], TRIES: 2 },
  // « Place l'image » : points par côté ; à chaque manche, transformation (1 = quart de tour comme une montre, -1 = sens inverse) ou rapport d'homothétie ; erreurs avant l'aide
  SYM_PLACE: { SIZE: 7, ROUNDS: [{ turn: 1 }, { turn: -1 }, { k: 2 }, { k: 0.5 }, { k: -1 }, { k: -2 }], TRIES: 2 },
  SYM_CENTER: { SIZE: 7, ROUNDS: ['tri', 'quad', 'dessin', 'dessin', 'touche', 'seule'], TRIES: 2 },
  DIV_GAMES: { MAX: 30, GOALS: [5, 8, 11], STARTS: [6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 28, 30], TRIES: 3, TRAIL: 6,
    HIDDEN: [{ by: [3], size: 3 }, { by: [9], size: 3 }, { by: [2, 3], size: 3 }, { by: [9], size: 4 }], HIDDEN_TRIES: 2,
    TREE: [{ size: 3, max: 80 }, { size: 4, max: 150 }, { size: 5, max: 200 }], TREE_PRIME: 13, TREE_TRIES: 2,
    BEACONS: [[18, 40], [60, 120], [150, 400]], FLASHES: 14, FLASH_MS: 700, BEACON_TRIES: 2 },   // « La chaîne des nombres » : plus grand nombre, longueur à atteindre par manche, nombres de départ, erreurs avant l'aide, derniers nombres affichés ; « Le chiffre caché » : diviseurs et nombre de chiffres de chaque manche, erreurs avant l'aide ; « L'arbre à facteurs » : nombre de facteurs premiers et plus grand nombre de chaque manche, plus grand facteur (aussi pour les phares), erreurs avant l'aide ; « Les deux phares » : éclair commun le plus petit et le plus grand de chaque manche, éclairs au plus, durée d'un éclair, erreurs avant l'aide
  AIRE_GAMES: { COLS: 6, ROWS: 5, TRIES: 3, LEAN: 0.35, GAP: 30, NEAR: 32, FILL_MS: 2600 },   // « Le jardin de Tiki » : carreaux par rangée, rangées, erreurs avant de proposer une solution ; « Touche la hauteur » : écart minimal entre les pieds (part de la hauteur), entre deux numéros, distance du doigt (unités du dessin) ; « Combien de fois ? » : durée du remplissage
  STAT_GAMES: { ROUNDS: 5, MOVE: 3, MOVES: 7, HIGH: 7, HIGH_GUESS: 11, BOX: 210, CUBE: 24, MID: [5, 5, 7, 4, 6], MID_HIGH: 60, WHICH: [4, 4, 4, 5, 5] },   // « Égalise les barres » (statistiques) : manches, manches jouées en déplaçant, déplacements au plus, hauteurs maximales, hauteur du dessin et d'un cube (px). « Trouve le milieu » : nombre de cartes par manche, plus grand nombre. « Quelle série ? » : nombre de valeurs par manche
  FONC_GAMES: { ROUNDS: 5, TRIES: 3, IA_MIN: 9, LINE_FIGS: 5, LINE_MIN: 9 },   // machine à nombres (fonctions) : formules à trouver, nombres à envoyer par machine ; « Image ou antécédent ? » : cartes justes sur 10 pour gagner ; « À chaque droite sa fonction » : dessins (deux cartes chacun), cartes justes pour gagner
  EQ_BALANCE: { ROUNDS: 4, TRIES: 3, LINES: 3, MAX: 90, BOXES: 6 },   // balance de Tiki : missions par niveau, erreurs avant la solution, lignes affichées, plus grand nombre, boîtes
  PUIS_GAMES: { STREAK: 5, TRUE_CARDS: 10, TRUE_MIN: 9 },   // « Le bon exposant » : réussites de suite ; « Vrai ou Piège ? » : cartes, réussites pour gagner
  TRIG_GAMES: { STREAK: 10 },   // « Touche le côté adjacent ! » : réussites de suite pour gagner
  CALC: { DIGITS: 10, MAX: 40, BIG: 1e10, SMALL: 1e-6,
    // Modèles de questions avec un calcul long : la calculatrice y est proposée (2-calc-models.js). Trigonométrie : dans ses modèles
    MODELS: {
      div: 'a5 b5 a9 b9 c9 e9 a17 b17 c17 e17 a18 b18 c18 d18 e18 a19 b19 c19 d19 e19 a20 b20 c20 d20 e20 a21 b21 c21 d21 e21 a22 b22 c22 d22 e22',   // dv5 : on travaille le sens du quotient et du reste ; dv9 : tester un diviseur ; dv17 à dv22 : grands nombres
      aire: 'a3 b3 c3 e3 b4 c4 a5 b5 d5 b6 a8 b8 d8 e8 a9 b9 d9 d11 a12 b12 e12 a13 b13 d13 e13 b14 e14 a15 b15 d15 e15 c16 a17 b17 d17 e17 c18 a19 b19 c19 d19 e19 c20 d20 e20 c21 d22 b23 d23 e23 a24 b24 c24 d24 d25',
      pyth: 'b4 a5 b5 a6 b6 b7 b8 a9 b9 c9 b11', thal: 'a3 b3 b4 a5 b5 b6 a7 a8 b8 a10 b10 a11 b11 b12',
      stat: 'a4 b4 c4 e4 a6 b6 c6 d6 a7 b7 d7 e7 d13 e16 a17', proba: 'b2 c2 c6 e6 b7 d7 e7 c10 e10 b18 d19', fonc: 'c13 b14 e14 a18', ang: 'e24 b26 d26 a27 b27 c27 d27 d28 a29 b29 d29',
      algo: 'a19 b19 c19 d19 e19 a23 d23',   // sc19 ; sc23 : angles décimaux
      prop: 'coef speed cross enlarge convert harvest fill', frac: 'cross', coef: 'of up down back backdown chain chaintaux evolup evoldown'
    } },   // calculatrice : chiffres affichés, longueur d'un calcul, bornes de l'écriture avec une puissance de 10
  THAL_GAMES: { STREAK: 5, PAR_MIN: 8 },   // « Trio Thalès » : figures réussies de suite pour gagner ; « Parallèles ou piège ? » : cartes justes sur 10
  PYTH_GAMES: { STREAK: 10, REACH: 40, GAP: 6, SORT_MIN: 9 },   // SORT_MIN = cartes justes sur 10 pour gagner « Théorème ou Réciproque ? » et « Addition ou soustraction ? » ; touche l'hypoténuse : réussites de suite, distance maximale au côté et écart entre deux côtés (unités du dessin)
  // Lexique « Demande à Tiki » : mots proposés, mots d'une même question, lettres minimum, longueur maximum, fautes tolérées [longueur du mot, fautes]
  // Chercher une leçon : note d'un mot selon l'endroit où il est trouvé (petit = affiché d'abord), résultats montrés, champs lus par l'élève dans les pages
  FINDER: { MAX: 6, WEIGHT: { title: 1, word: 2, goal: 3, chapter: 4 }, PREFIX: 0.5, RANK: 0.05, TEXT_KEYS: ['html', 'title', 'intro', 'text', 'p', 'e', 'ex'] },
  LEXICON: { NEAR: 3, MANY: 4, MIN_CHARS: 3, MAX_CHARS: 60, TYPOS: [[10, 3], [7, 2], [4, 1]] },
  FRAC_GAMES: { SIGHT_MAX: 3, SIGHT_ROUNDS: 5, SIGHT_TRIES: 2, CUT_ROUNDS: 4, CUT_BONUS_TAPS: 3, BLADE_STREAK: 5, MIRROR_STREAK: 10, MIRROR_SECONDS: 45 },
  SESSION_MIX: ['easy', 'easy', 'easy', 'medium', 'medium', 'medium', 'medium', 'hard', 'hard', 'medium'], // difficulté par position (série mélangée)
  SESSION_REVIEW_CHANCE: 0.25,                 // chance qu'une question ratée plus tôt revienne dans une série
  MASTERY_WINDOW: 20,                          // la maîtrise d'une compétence = réussite sur les N dernières réponses
  MASTERY_MIN_ANSWERS: 5,                      // en dessous, pas de pourcentage affiché
  HISTORY_MAX: 200,                            // questions mémorisées pour la répétition espacée
  SESSIONS_KEEP_DAYS: 30,                      // historique des séries conservé
  SESSIONS_MAX: 300,

  // Bilan : message selon la part de bonnes réponses (du plus haut seuil au plus bas)
  SUMMARY_TIERS: [
    { min: 0.9, text: 'Excellent ! 🎉' },
    { min: 0.7, text: 'Très bien, continue comme ça !' },
    { min: 0.5, text: 'Bien joué, tu progresses.' },
    { min: 0, text: 'Courage ! Relis les corrections, la prochaine série ira mieux.' }
  ],

  // « Mes 5 minutes » : leçons révisées et questions par leçon, pages de cours par jour (TAIL : s'il en reste si peu, on finit la leçon), objectif de jours par semaine
  DAILY: { LESSONS: 2, PER_LESSON: 2, PAGES: 4, TAIL: 2, GOAL: 5, KEEP_DAYS: 70,
    STEPS: [1, 2, 7, 21, 60],                  // révision espacée : jours avant la prochaine révision, par palier (0 = ratée)
    LEARNED: 1, KNOWN: 2,                      // palier d'une leçon terminée dans l'app, d'une leçon vue en classe et réussie du premier coup
    DUE_MANY: 4,                               // au-delà, le retard passe avant les leçons jamais testées
    // Leçons déjà vues en classe (au 29/12/2026), par classe (3 = 4e, 4 = 3e) ; premiers chapitres = prioritaires. À compléter au fil de l'année.
    SEEN: {
      3: { eq: ['e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12'], pyth: ['py1', 'py2', 'py3', 'py4', 'py5', 'py6'], lit: ['c12', 'c13', 'c14', 'c15', 'c16'], rel: ['r11', 'r12', 'r13', 'r14', 'r15'], prop: ['p12', 'p13', 'p14', 'p15', 'p16'], trig: ['co1', 'co2', 'co3'] },
      4: { eq: ['e9', 'e10', 'e11', 'e12'], pyth: ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10', 'py11'], thales: ['th1', 'th2', 'th3', 'th4', 'th5', 'th6', 'th7', 'th8', 'th9', 'th10', 'th11', 'th12'], puis: ['pu1', 'pu2', 'pu3', 'pu4'], lit: ['c17', 'c19', 'c20', 'c21', 'c22', 'c23'], prop: ['p17', 'p18', 'p19', 'p20'], pct: ['l3', 'l4', 'l7', 'l10', 'l8'] }
    } },

  // « J'ai un contrôle » : leçons au maximum, date la plus lointaine (jours), leçons par séance, questions de la veille (au moins ce nombre, et au moins une par leçon)
  EXAM: { LESSONS: 10, AHEAD: 30, PER_DAY: 3, EVE_MIN: 6 },

  // « Travail de la classe » : leçons par travail, travaux à faire en même temps, travaux gardés, questions par leçon, jours de retard acceptés, date la plus lointaine (jours), jour 0 des codes (ne jamais changer), adresse de l'app dans les liens, marge du QR code (en carrés), taille d'un carré dans l'image envoyée
  HOMEWORK: { LESSONS: 3, MAX: 2, KEEP: 6, QUESTIONS: 5, LATE_DAYS: 7, AHEAD: 60, START: '2026-09-01',
    SITE: 'https://mr-dittko.github.io/TikiMaths/', QR_MARGIN: 4, QR_PIXELS: 24 },

  // Brevet, partie 1 (automatismes) : questions, points et durée de l'épreuve ; sujets gardés, affichés, emportés dans le code de sauvegarde
  BREVET: { QUESTIONS: 9, POINTS: 6, MINUTES: 20, GRADE: 4, KEEP: 10, SHOWN: 3, BACKUP_KEEP: 3,
    TICK_MAX: 5, SAVE_EVERY: 10,   // chronomètre : une absence de plus de 5 s ne compte pas ; temps enregistré toutes les 10 s
    TRAIN: 5, MISS_UP: 2, MISS_MAX: 4, MISS_WEIGHT: 2,
    BLANC_ON: 20, BLANC_MINUTES: 100, BLANC_PT: 0.5, BLANC_KEEP: 3, BLANC_BACKUP: 1,   // brevet blanc : note, durée de la partie 2, points d'une question, résultats gardés
    BLANC_SELF: ['J’ai écrit les étapes de mes calculs.', 'J’ai cité les propriétés utilisées.', 'J’ai mis les unités.', 'J’ai conclu par une phrase.'] },

  // Chapitres, évaluations, manipulations
  CAHIER_COLORS: ['#9d174d', '#1d4ed8', '#0f766e', '#7c2d12', '#6d28d9', '#a16207', '#be123c', '#15803d', '#9d174d', '#1d4ed8', '#0f766e', '#7c2d12', '#6d28d9', '#a16207', '#be123c', '#334155'],   // couvertures des cahiers, dans l'ordre des chapitres, toutes différentes dans un thème (texte blanc : garder des couleurs foncées)
  COLLECTION: false,   // « Ma collection » mise de côté le 29/12/2026 (true pour la remettre ; les images gagnées restent dans la sauvegarde)
  TEACHER_CODE: 'secret',   // mot de passe du mode enseignant : écarte les curieux, ne protège rien de confidentiel (il est lisible dans le code)
  COLLECTION_PAGE: 4,   // images par page dans « Ma collection »
  GAMES: { PCTS_OF: [10, 20, 25, 30, 40, 50, 60, 75, 80, 5], PCTS_EVOL: [10, 20, 25, 50], N_MIN: 4, N_MAX: 400, NEAR_RATIO: 1.7, NEAR_GAP: 2,
    COLOR_VALUES: [12, 15, 16, 18, 20, 24, 25, 30, 32, 36, 40, 45, 48, 50, 60, 64, 72, 75, 80, 90, 100, 120],
    VOYAGEUR_ROUNDS: 5, VOYAGEUR_PRICES: [40, 60, 80, 100, 120, 160, 200], VOYAGEUR_PCTS: [10, 20, 25, 30, 40, 50],
    PUZZLE_COLS: 4, PUZZLE_ROWS: 4, PUZZLE_JITTER: 0.3, PUZZLE_TIERS: [5, 11] },   // jeux : coloriage magique, tableau à débloquer (pièces de puzzle)
  WHOLE_PCTS: [30, 40, 60, 75],   // « retrouver le tout » : pas de 20, 25, 50 % (une seule part connue : la méthode ne sert à rien)
  COURSE_STEPS_FROM: 6,   // cours : à partir de 6 leçons dans un onglet (fiche mémo non comptée), des étapes remplacent la liste
  COURSE_PAGE_SIZE: 4,   // leçons par écran dans la liste du cours
  REVIEW_TAGS: ['Énoncé flou', 'Explication trop longue', 'Mélange langage / symboles', 'Trop difficile', 'Trop facile', 'Faute / typo'],
  REVIEW_COMMENT_MAX: 400, REVIEW_SNAPSHOT_MAX: 500, REVIEW_KEEP: 600,   // relecture enseignant
  // Personnage de l'élève : 4 personnages × 4 stades (brouillons SVG). Le stade monte avec les chapitres validés.
  HOME_SCENE: [160, 400, 290],   // accueil : hauteur du décor (px), la plus petite, la plus grande, et en dessous de laquelle le personnage remonte à côté du titre ; il prend la place libre
  // Stades, rythme de fin janvier à juillet 2027 (choix du propriétaire, 02/01/2027). Changer ces nombres : augmenter SAVE_VERSION et garder le stade atteint dans Storage._heroFloor
  HERO_AT: [0, 2, 5, 9],   // chapitres validés pour atteindre chaque stade
  HERO_TOP: [0, 0, 1, 4],   // dont chapitres maîtrisés (EVAL_TOP_PCT)
  HERO_PB: [0, 2, 5, 10],   // et problèmes des « Aventures » qui comptent (STORY.WEEK au plus par semaine)
  HERO_STAR: [0, 0, 0, 4],   // dont réussis sans aide, du premier coup (⭐)
  HERO_BAR: 10,   // accueil : cases de la jauge, au plus
  HERO_DIR: 'assets/personnages/',
  HERO_IDS: ['a', 'b'],
  HERO_PICS: [80, 230],   // choix et évolution : hauteur des images (px), la plus petite et la plus grande ; elles prennent la place libre
  HERO_OLD: { c: 'a', d: 'b' },   // anciens personnages retirés → celui qui les remplace. Codes de reprise : a, b, c, d = 1 à 4 ; un nouveau personnage s'ajoute APRÈS d
  HERO_NAMES: { a: 'Poerava, la gardienne du lagon', b: 'Teva, le navigateur aux étoiles' },
  HERO_SHARE: 1 / 3,   // part des questions d'une série au décor du personnage (js/2-hero-decor.js)
  STORY: { TRIES: 2, DIGITS: 8, WEEK: 2 },   // mini-problèmes (js/2-stories.js) : essais avant la correction, longueur d'une réponse, nouveaux problèmes qui comptent par semaine pour le personnage
  HERO_JOBS: { a: 'Biologiste marine. Elle étudie la vie du lagon pour mieux la protéger.', b: 'Il lit les étoiles, le vent et la houle pour tracer sa route.' },
  HERO_STAGES: { a: ['Apprentie', 'Chercheuse', 'Gardienne', 'Légende du lagon'], b: ['Apprenti', 'Navigateur', 'Maître des vents', 'Légende des étoiles'] },
  // Mots de Tiki sur l'accueil (un par jour, en tournant)
  EVAL_PASS_PCT: 80,                           // seuil de réussite d'une évaluation (en %)
  EVAL_TOP_PCT: 90,                            // chapitre « maîtrisé » : validé, avec au moins cette note à une évaluation complète
  EVAL_PASS_DAYS: 2,                           // jours DIFFÉRENTS de réussite pour valider un chapitre
  CHAPTER_REFRESH_DAYS: 28,                    // un chapitre validé passe « à rafraîchir » après ce délai
  EVAL_KEEP: 20,                               // évaluations conservées par chapitre
  BACKUP_EVALS_KEEP: 5,                        // évaluations emportées dans le code de sauvegarde
  CLOZE_REVEAL_AFTER: 2,                       // résumé à trous : « voir la correction » après N vérifications ratées
  SLIDER_MISSIONS: 3,                          // barre magique : missions à réussir

  // Carnet de méthodes
  METHODS: {
    SNOOZE_AFTER_PASSES: 2,// après N refus d'affilée, on n'insiste plus pendant SNOOZE_HOURS
    SNOOZE_HOURS: 24,
    EXTRA: { proba: { key: 'exp', label: 'Expérience', lid: 'pb15', title: 'Fréquence et probabilité' } }, // 4e étoile de « probabilités » : gagnée en terminant cette leçon (même identifiant de chapitre)
    WORKSHOP_PASS: 3,      // bonnes réponses sur 4 pour valider l'atelier (★ argent)
    GOLD_WINDOW: 8, GOLD_CORRECT: 6, // ★ or : 6 bonnes réponses sur les 8 dernières questions de la méthode
    LESSON_OK: 3, LESSON_PCT: 70,    // une leçon est maîtrisée : au moins 3 réussites et 70 %
    REVIEW_CHANCE: 0.15,   // chance d'un rappel de méthode (si la méthode n'est pas encore à l'or)
    REVIEW_GAP: 6          // au moins N questions flash entre deux rappels
  }
};
