/* ===== 2 · DATA CHAPITRES : un chapitre = cours, manipulation, résumé à trous, exemples guidés, évaluation. Aucune logique, aucun DOM. =====
   Contenu rédigé en brouillon : à relire et corriger par l'enseignant. */
const CHAPTERS = {
  pct: {
    id: 'pct', icon: '％', title: 'Les pourcentages', tagline: 'Trouver une part, retrouver le tout, enchaîner', grade: 1, skill: 'pourcentage', method: 'pct',
    lessons: ['part', 'whole', 'chain', 'rep'],   // leçons du Carnet de méthodes (METHODS.pct)

    // Manipulations : « slider » = règle la barre pour atteindre une valeur ; « match » = associer pourcentage et fraction
    manip: [
      { type: 'slider', title: 'La barre magique', text: 'Calcule la valeur d’une case, colorie, puis trouve le résultat.', missions: 3, bases: [40, 60, 80, 120, 200], steps: [25, 20, 10] },
      { type: 'match', title: 'Associer', text: 'Relie chaque pourcentage à sa fraction.', pairs: [['50 %', '1/2'], ['25 %', '1/4'], ['75 %', '3/4'], ['10 %', '1/10'], ['20 %', '1/5'], ['5 %', '1/20']], count: 4 },
      { type: 'color', title: 'Coloriage magique', text: 'Calcule chaque case, choisis la couleur : un dessin polynésien apparaît.' },
      { type: 'voyageur', optional: true, title: 'Le voyageur s’est trompé', text: 'Soldes, rentrée, sport : trouve l’étape fausse dans le calcul.' }
    ],

    // Évaluation : chaque élève n'a que des questions de sa classe et des classes inférieures (mk = modèle du Carnet de méthodes, coef = CoefKit)
    evalByGrade: {
      1: [{ coef: 'cent' }, { mk: 'rep' }, { mk: 'rep' }, { mk: 'part', op: 'of' }, { mk: 'part', op: 'of' }, { coef: 'one' }, { coef: 'one' }, { mk: 'whole' }, { coef: 'prop' }, { coef: 'prop' }],
      2: [{ coef: 'cent' }, { mk: 'rep' }, { mk: 'part', op: 'of' }, { coef: 'one' }, { mk: 'whole' }, { coef: 'prop' }, { mk: 'part', op: 'plus' }, { mk: 'part', op: 'minus' }, { mk: 'part', op: 'minus' }, { mk: 'chain' }],
      3: [{ mk: 'part', op: 'of' }, { mk: 'whole' }, { coef: 'prop' }, { mk: 'part', op: 'plus' }, { coef: 'of' }, { coef: 'of' }, { coef: 'up' }, { coef: 'up' }, { coef: 'down' }, { coef: 'down' }]
    },
    // 3e
    eval: [{ coef: 'prop' }, { coef: 'of' }, { coef: 'up' }, { coef: 'down' }, { coef: 'back' }, { coef: 'backdown' }, { coef: 'chain' }, { coef: 'chaintaux' }, { coef: 'evolup' }, { coef: 'evoldown' }]
  },

  // Fractions : 6e à 3e
  frac: {
    id: 'frac', icon: '½', title: 'Les fractions', tagline: 'Quotient, fractions égales, comparer, calculer', grade: 1, skill: 'fraction',
    lessons: [],
    manip: [
      { type: 'sight', title: 'Le viseur gradué', text: '6e · Place Tiki sur la demi-droite, à la bonne fraction.' },
      { type: 'cutter', title: 'Le découpeur de barres', text: '6e-5e · Découpe deux barres pour les additionner.' },
      { type: 'blade', title: 'Le sabre à facteurs', text: '4e-3e · Élimine les facteurs communs.' },
      { type: 'mirror', title: 'Le miroir signe et inverse', text: '4e · Opposé, inverse ou les deux ?' }
    ],
    // Évaluation : chaque élève n'a que des questions de sa classe et des classes inférieures (1 = 6e … 4 = 3e)
    evalByGrade: {
      1: ['ev1', 'ev2', 'read', 'place', 'equal', 'simplify', 'ev3', 'compare', 'addsub', 'addsub'].map(frac => ({ frac })),
      2: ['ev1', 'ev2', 'ev3', 'ev4', 'ev4', 'ev5', 'ev5', 'half', 'rest', 'total'].map(frac => ({ frac })),
      3: ['ev1', 'ev2', 'ev3', 'ev4', 'ev5', 'ev6', 'ev7', 'ev8', 'ev9', 'total'].map(frac => ({ frac }))
    },
    eval: ['irred', 'ev2', 'ev3', 'ev4', 'ev5', 'ev6', 'ev7', 'ev8', 'ev9', 'ev10'].map(frac => ({ frac }))   // 3e
  },

  // Proportionnalité : 6e (5e à 3e à venir) ; leçons, jeux et évaluation
  prop: {
    id: 'prop', icon: '⚖️', title: 'La proportionnalité', tagline: 'Reconnaître, résoudre, tableaux et échelles', grade: 1, skill: 'propor',
    lessons: [],
    manip: [
      { type: 'detector', title: 'Le détecteur', text: '6e-5e · Proportionnel ou pas ?' },
      { type: 'recipe', title: 'La recette au ratio', text: '4e · Dose le sirop et l’eau.' },
      { type: 'aim', title: 'Aligne la droite', text: '5e-3e · Trouve le bon coefficient.' }
    ],
    eval: [],
    // Évaluation : 10 questions ; une liste = un des modèles tiré au hasard. Jamais au-dessus de la classe de l'élève.
    evalByGrade: {}
  },

  // Nombres relatifs : 5e, 4e et 3e. Évaluation de la classe (la 6e passe celle de 5e).
  rel: {
    id: 'rel', icon: '±', title: 'Les nombres relatifs', tagline: 'Repérer, comparer, calculer', grade: 2, skill: 'relatif',
    lessons: [],
    manip: [
      { type: 'relAxis', title: 'Opposés sur la droite', text: 'Place le point : opposé, distance à zéro, milieu.' },
      { type: 'relPlane', title: 'Place le point', text: 'Dans un repère : d’abord l’abscisse, puis l’ordonnée.' },
      { type: 'relMove', title: 'Les déplacements', text: 'Devine où mène une addition ou une soustraction.' },
      { type: 'relSquare', title: 'Carré et parenthèses', text: '(−3)² ou −3² : ne te fais pas piéger.' }
    ],
    // Évaluation : 10 modèles (E5-1 à E5-10) ; une liste = un des modèles tiré au hasard
    eval: [{ rel: ['translate', 'sign'] }, { rel: ['read', 'place'], o: { fine: true } }, { rel: 'opposite', o: { noDouble: true } }, { rel: 'extreme' }, { rel: ['coords', 'point'] },
      { rel: 'add' }, { rel: 'sub' }, { rel: ['paren', 'simplify'] }, { rel: 'chain' }, { rel: 'problem' }],
    evalByGrade: {}
  },

  // Calcul littéral : de la 6e à la 3e ; l’évaluation suit la classe. Évaluation de 5e ; la 6e a la sienne.
  lit: { id: 'lit', icon: '𝑥', title: 'Le calcul littéral', tagline: 'Motifs, formules, développer, factoriser', grade: 1, skill: 'litteral', lessons: [],
    manip: [
      { type: 'litTiles', title: 'L’atelier des tuiles', text: '5e, 4e : réduire, développer, factoriser.' },
      { type: 'litDetect', title: 'Le détecteur d’opérations', text: '5e, 4e : dernière opération et signes.' },
      { type: 'litGrid', title: 'La grille des produits', text: '3e : double distributivité, a² − b².' }
    ],
    eval: [{ lit: 'p2b', o: { v: 1 } }, { lit: 's3a', o: { e: true } }, { lit: 'v4b' }, { lit: 't5a' }, { lit: 'nature' }, { lit: 'r7b' }, { lit: 'd8b', o: { v: 2 } }, { lit: 'f9a' }, { lit: 'k10a', o: { v: 1 } }, { lit: 'g11b' }],
    evalByGrade: {} },

  // Équations : 6e à 3e. `eval` : celle de 5e ; les autres classes ont la leur.
  eq: { id: 'eq', icon: '🟰', title: 'Les équations', tagline: 'Balance, nombre secret, problèmes', grade: 1, skill: 'equation', lessons: [],
    manip: [
      { type: 'eqSecret', title: 'Le nombre secret de Tiki', text: '6e, 5e : remonte l’énigme avec les opérations inverses.' },
      { type: 'eqBalance', title: 'La balance de Tiki', text: '4e : isole x en gardant l’équilibre.' }
    ],
    eval: [{ eq: ['a2', 'b2'] }, { eq: 'a3', o: { plus: true } }, { eq: 'a3', o: { plus: false } }, { eq: 'b3' }, { eq: ['w3', 'w4', 'q3'] }, { eq: 'a4', o: { dec: true } }, { eq: 'b4' }, { eq: 'a5', o: { k: ['+', '−'] } }, { eq: 'a5', o: { k: ['×'] } }, { eq: 'b5' }],
    evalByGrade: { 1: [{ eq: 'w1' }, { eq: 'd1' }, { eq: 'a1', o: { dec: false } }, { eq: 'a1', o: { dec: true } }, { eq: 'b1' }, { eq: 'f2' }, { eq: 'w2' }, { eq: 'a2' }, { eq: 'b2', o: { big: false } }, { eq: 'b2', o: { big: true } }],
      3: [{ eq: 'b6' }, { eq: 'a7' }, { eq: 'a8' }, { eq: 'b8' }, { eq: 'a9' }, { eq: ['w10', 'q10'] }, { eq: 'a10' }, { eq: 'a11' }, { eq: 'b11' }, { eq: 'b12' }] } },

  // Pythagore : 4e (py1 à py9) et 3e (py10, py11). `eval` = évaluation de 4e, aussi pour les classes plus jeunes (`evalGrade`)
  pyth: { id: 'pyth', icon: '📐', title: 'Pythagore', tagline: 'Triangle rectangle et racine carrée', grade: 3, skill: 'pythagore', lessons: [],
    manip: [{ type: 'pythHyp', title: 'Touche l’hypoténuse !', text: '4e : repère-la dans toutes les positions.' }, { type: 'pythSort', title: 'Théorème ou Réciproque\u00a0?', text: '4e : choisis le bon outil pour chaque énoncé.' },
      { type: 'pythOps', title: 'Addition ou soustraction\u00a0?', text: '4e : choisis l’opération pour trouver une longueur.', after: 0 }],   // `after` = place dans le menu ; toujours ajouter un jeu à la fin (réussites enregistrées par numéro)
    evalGrade: 3,
    eval: ['a1', ['a2', 'b2'], ['a3', 'd3'], 'a4', 'a5', 'a6', 'c5', ['a7', 'b8'], 'c8', ['a9', 'b9', 'c9']].map(k => ({ pyth: k })),
    // 3e : trois rappels de 4e (additionner, soustraire, tester un angle droit), puis py10 et py11
    evalByGrade: { 4: [{ pyth: ['a5', 'c5'] }, { pyth: ['a6', 'c6'] }, { pyth: ['a7', 'b8'] }, { pyth: 'c10' }, { pyth: 'a10' }, { pyth: 'b10' }, { pyth: 'd10' }, { pyth: 'a11' }, { pyth: 'b11', o: { v: 1 } }, { pyth: 'c11' }] } },

  // Thalès : 4e (th1 à th8) et 3e (th9 à th12). `eval` = évaluation de 4e, aussi pour les classes plus jeunes (`evalGrade`)
  thales: { id: 'thales', icon: '🔺', title: 'Thalès', tagline: 'Triangles emboîtés et proportionnalité', grade: 3, skill: 'thales', lessons: [],
    manip: [{ type: 'thalTrio', title: 'Trio Thalès', text: '4e : relie la figure, le tableau et les fractions.' }, { type: 'thalPar', title: 'Parallèles ou piège\u00a0?', text: '4e : compare les produits en croix, puis conclus.' }],
    evalGrade: 3,
    eval: ['a1', 'a2', ['a3', 'b3'], 'a4', 'a5', 'b5', 'b6', 'c7', 'c6', 'b8'].map(k => ({ thal: k })),
    // 3e : cinq rappels de 4e, puis th9 à th12
    evalByGrade: { 4: ['a5', 'b5', 'b6', 'c7', 'b8', 'b9', 'a10', 'a11', 'a12', 'b12'].map(k => ({ thal: k })) } },

  // Puissances : 4e (pu1 à pu8) et 3e (pu9 à pu13)
  puis: { id: 'puis', icon: '🚀', title: 'Puissances', tagline: 'Très grands et très petits nombres', grade: 3, skill: 'puissance', lessons: [],
    manip: [{ type: 'puisExp', title: 'Le bon exposant', text: '4e : trouve l’exposant de la notation scientifique.' },
      { type: 'puisTrue', title: 'Vrai ou Piège ?', text: '4e et 3e : repère les affirmations fausses.' }],
    evalGrade: 3,
    eval: ['a1', 'c2', 'a3', 'b4', 'a5', 'b5', 'b6', 'a7', 'a8', 'b8'].map(k => ({ puis: k })),
    // 3e : cinq rappels de 4e, puis pu9 à pu13
    evalByGrade: { 4: ['a3', 'b4', 'b5', 'b6', 'b8', ['a9', 'b9'], 'a10', ['b11', 'c11'], 'b12', 'b13'].map(k => ({ puis: k })) } },

  // Trigonométrie : 4e (co1 à co8, et co13 placée après co4) et 3e (co9 à co12)
  trig: { id: 'trig', icon: '📏', title: 'Trigonométrie', tagline: 'Cosinus, sinus, tangente', grade: 3, skill: 'trigonometrie', lessons: [],
    manip: [{ type: 'trigAdj', title: 'Touche le côté adjacent !', text: '4e : repère-le dans toutes les positions.' },
      { type: 'trigOp', title: 'Multiplier ou diviser ?', text: '4e : 10 cartes, 9 réussites pour gagner.' },
      { type: 'trigSct', title: 'Cosinus, sinus ou tangente ?', text: '3e : choisis la bonne relation, 10 cartes.' }],
    evalGrade: 3,
    eval: ['a1', ['a2', 'b2'], 'a3', 'a4', 'a13', ['a5', 'b5'], 'a6', 'a7', 'a8', 'c8'].map(k => ({ trig: k })),
    // 3e : quatre rappels de 4e, puis co9 à co12
    evalByGrade: { 4: ['a4', 'a5', ['a6', 'a7'], 'a8', 'a9', 'a10', 'd10', 'a11', 'a12', 'c12'].map(k => ({ trig: k })) } },
  fonc: { id: 'fonc', icon: '📈', title: 'Fonctions', tagline: 'Graphique, image, fonction affine, brevet', grade: 3, skill: 'fonction', lessons: [],
    manip: [{ type: 'foncMachine', title: 'La machine à nombres', text: '4e : envoie des nombres, trouve la formule.' }, { type: 'foncIa', title: 'Image ou antécédent ?', text: '3e : égalité, tableau, courbe. Choisis le bon mot.' }, { type: 'foncLine', title: 'À chaque droite sa fonction', text: '3e : trois droites, une formule. Choisis la bonne droite.' }],
    evalGrade: 3,
    eval: ['a1', 'c1', ['d1', 'e1'], 'a2', 'c2', 'd2', 'a3', ['c3', 'd3'], ['a4', 'c4'], 'd4'].map(k => ({ fonc: k })),
    // 3e : fn5 à fn15, et le brevet (fn16, facultative, n'y est pas)
    evalByGrade: { 4: [['a5', 'c5'], ['a6', 'c6'], ['a7', 'c7'], ['a8', 'c8'], ['a9', 'e9'], ['a10', 'a11'], 'd12', ['a13', 'a18'], ['a14', 'd14', 'a17'], 'a15'].map(k => ({ fonc: k })) } },

  // Statistiques : 6e (st1, st2), 5e (st3 à st5), 4e (st6 à st10), 3e (st11 à st17 ; st15, facultative, n'est pas évaluée). `eval` = évaluation de 5e ; la 6e n'a pas la sienne (deux leçons seulement).
  stat: { id: 'stat', icon: '📊', title: 'Statistiques', tagline: 'Diagrammes, moyenne, médiane, étendue', grade: 1, skill: 'stats', lessons: [],
    manip: [{ type: 'statLevel', title: 'Égalise les barres', text: '5e : déplace des cubes pour trouver la moyenne.' }, { type: 'statMid', title: 'Trouve le milieu', text: '4e : range des cartes, puis touche la médiane.' }, { type: 'statWhich', title: 'Quelle série ?', text: '3e : retrouve la série avec sa moyenne et son étendue.' }],
    evalGrade: 2,
    eval: [['a1', 'c1'], 'b1', ['a2', 'd2'], ['c2', 'e2'], ['a3', 'e3'], ['c3', 'd3'], ['a4', 'e4'], ['c4', 'd4'], ['a5', 'c5'], ['d5', 'e5']].map(k => ({ stat: k })),
    evalByGrade: {} },

  // Probabilités : 6e (pb1 à pb3), 5e (pb4 à pb7), 4e (pb8 à pb11), 3e (pb12 à pb19). Évaluations de 5e (elle porte aussi sur pb1 à pb3), de 4e et de 3e ; pb11 et pb17, facultatives, n'y sont pas ; pas d'évaluation propre à la 6e
  proba: { id: 'proba', icon: '🎲', title: 'Probabilités', tagline: 'Mesurer les chances, de 0 à 1', grade: 1, skill: 'proba', lessons: [],
    manip: [{ type: 'probaPlace', title: 'Place l’évènement', text: '6e : place chaque évènement sur un segment gradué de 0 à 1.' }, { type: 'probaBag', title: 'Compose le sac', text: '5e : colorie les boules pour obtenir la probabilité demandée.' }, { type: 'probaRace', title: 'La course des sommes', text: '3e : choisis une somme de deux dés, puis lance la course.' }],
    evalGrade: 2,
    eval: [['c1', 'd1'], ['a2', 'c2'], ['a3', 'e3'], ['a4', 'c4'], ['d4', 'e4'], ['a5', 'd5'], ['c5', 'e5'], ['a6', 'd6'], ['c6', 'e6'], ['a7', 'c7', 'd7', 'e7']].map(k => ({ proba: k })),
    evalByGrade: {} },

  // Longueurs, aires et volumes : 6e (av1 à av7), 5e (av8 à av16) , 4e (av17 à av20), 3e (av21 à av25, dont deux brevets), fiche mémo. Une évaluation par classe
  aire: { id: 'aire', icon: '📦', title: 'Longueurs, aires et volumes', tagline: 'Mesurer un contour, une surface, un solide', grade: 1, skill: 'aire', lessons: [],
    manip: [{ type: 'aireGarden', title: 'Le jardin de Tiki', text: '6e : dessine un jardin d’aire et de périmètre donnés.' }, { type: 'aireHeight', title: 'Touche la hauteur', text: '5e : trouve la hauteur, puis le calcul de l’aire.' }, { type: 'aireFill', title: 'Combien de fois ?', text: '4e : prévois combien de petits récipients remplissent le grand.' }, { type: 'aireBuild', title: 'Assemble le solide', text: '3e : ajoute ou retire des morceaux pour calculer un volume.' }],
    eval: [['a21', 'c21'], ['d21', 'e21'], ['a22', 'd22'], ['c22', 'e22'], ['a23', 'd23'], ['c23', 'e23'], ['a24', 'e24'], ['c24', 'd24'], ['a25', 'e25'], ['c25', 'd25']].map(k => ({ aire: k })),   // 3e
    evalByGrade: { 3: [['a17', 'c17'], ['d17', 'e17'], ['a18', 'c18'], 'd18', 'e18', ['a19', 'c19'], ['d19', 'e19'], ['a20', 'c20'], 'd20', 'e20'].map(k => ({ aire: k })), 2: [['a8', 'c8'], ['e8', 'd8'], ['a9', 'd9'], ['a10', 'c10'], ['a11', 'c11'], ['a12', 'c12'], ['a13', 'd13'], ['a14', 'c14'], ['a15', 'd15'], ['a16', 'd16']].map(k => ({ aire: k })), 1: [['a1', 'c1'], ['a2', 'd2'], ['a3', 'c3'], ['d3', 'e3'], ['a4', 'c4'], ['a5', 'd5'], ['c5', 'e5'], ['a6', 'c6'], ['d6', 'e6'], ['a7', 'c7', 'e7']].map(k => ({ aire: k })) } },

  // Multiples, diviseurs et nombres premiers : 6e (dv1 à dv7), 5e (dv8 à dv12), 4e (dv13 à dv17), 3e (dv18 à dv22, dont deux brevets), fiche mémo. Une évaluation par classe
  div: { id: 'div', icon: '🧩', title: 'Multiples, diviseurs et nombres premiers', tagline: 'Partager, ranger, décomposer un nombre', grade: 1, skill: 'div', lessons: [],
    manip: [{ type: 'divChain', title: 'La chaîne des nombres', text: '6e : passe d’un nombre à un multiple ou à un diviseur.' }, { type: 'divHidden', title: 'Le chiffre caché', text: '5e : trouve tous les chiffres qui conviennent.' }, { type: 'divTree', title: 'L’arbre à facteurs', text: '4e : casse un nombre jusqu’aux nombres premiers.' }, { type: 'divBeacon', title: 'Les deux phares', text: '3e : prévois le prochain éclair commun.' }], evalGrade: 1,
    eval: [['a1', 'd1'], ['c1', 'e1'], ['a2', 'e2'], ['c2', 'd2'], ['a3', 'e3'], ['c3', 'd3'], ['a4', 'c4'], ['a5', 'c5'], ['c6', 'd6'], ['a7', 'c7']].map(k => ({ div: k })),
    evalByGrade: { 2: [['c2', 'e2'], ['a5', 'c5'], ['a8', 'c8'], ['d8', 'e8'], ['a9', 'c9'], ['b9', 'e9'], ['a10', 'e10'], ['c10', 'd10'], ['a11', 'c11', 'd11'], ['a12', 'd12']].map(k => ({ div: k })),
      3: [['a7', 'c7'], ['c8', 'e8'], ['a13', 'c13'], ['d13', 'e13'], ['a14', 'd14'], ['a15', 'c15'], ['d15', 'e15'], ['a16', 'e16'], ['c16', 'd16'], ['a17', 'c17', 'e17']].map(k => ({ div: k })),
      4: [['a14', 'd14'], ['a16', 'd16'], ['a17', 'c17'], ['a18', 'c18'], ['d18', 'e18'], ['a19', 'c19'], ['d19', 'e19'], ['a20', 'c20'], ['d20', 'e20'], ['a21', 'c21', 'a22', 'd22']].map(k => ({ div: k })) } },

  // Angles, triangles et quadrilatères : 6e (an1 à an10), 5e (an11 à an20), 4e (an21 à an24), 3e (an25 à an29, dont deux brevets), fiche mémo. Une évaluation par classe
  ang: { id: 'ang', icon: '🔷', title: 'Angles, triangles et quadrilatères', tagline: 'Mesurer, construire, démontrer', grade: 1, skill: 'ang', lessons: [],
    manip: [{ type: 'angOpen', title: 'Ouvre l’angle', text: '6e : ouvre un angle à l’œil, puis vérifie avec le rapporteur.' }, { type: 'angSticks', title: 'Trois baguettes', text: '5e : choisis trois baguettes qui forment un triangle, ou non.' }, { type: 'angCorner', title: 'Le quatrième sommet', text: '5e : termine un parallélogramme, un rectangle, un losange, un carré.' }, { type: 'angTwins', title: 'Égaux ou pas ?', text: '4e : lis le codage et choisis le cas d’égalité, ou « on ne peut pas savoir ».' }, { type: 'angAlike', title: 'Trouve le semblable', text: '3e : parmi cinq triangles, touche les deux qui sont semblables.' }], evalGrade: 1,
    eval: [['a1', 'd1'], ['a2', 'c2'], ['a3', 'e3'], ['a4', 'd4'], ['a5', 'c5'], ['a6', 'd6'], ['a7', 'c7'], ['a8', 'c8'], ['c9', 'd9'], ['a10', 'c10']].map(k => ({ ang: k })),
    evalByGrade: { 2: [['a11', 'c11'], ['a12', 'd12'], ['a13', 'e13'], ['a14', 'c14', 'e14'], ['a15', 'd15'], ['a16', 'c16'], ['a17', 'c17', 'd17'], ['a18', 'd18'], ['a19', 'c19'], ['a20', 'c20']].map(k => ({ ang: k })),
      3: [['a21', 'e21'], ['c21', 'd21'], ['a22'], ['c22', 'd22'], ['e22', 'd22'], ['a23', 'c23'], ['d23'], ['e23'], ['a24', 'd24'], ['c24', 'e24']].map(k => ({ ang: k })),
      4: [['a25', 'd25'], ['c25'], ['b25', 'e25'], ['a26', 'c26'], ['d26', 'e26'], ['a27', 'e27'], ['c27', 'd27'], ['a28', 'e28'], ['c28', 'd28'], ['a29', 'c29', 'e29']].map(k => ({ ang: k })) } },

  // Symétries et transformations : 6e (sy1 à sy5), 5e (sy6 à sy10), 4e (sy11 à sy14), 3e (sy15 à sy22, dont deux brevets), une évaluation par classe
  sym: { id: 'sym', icon: '🦋', title: 'Symétries et transformations', tagline: 'Plier, tourner, glisser, agrandir', grade: 1, skill: 'sym', lessons: [],
    manip: [{ type: 'symMirror', title: 'Le miroir', text: '6e : complète une figure par symétrie, sommet par sommet.' }, { type: 'symCenter', title: 'Trouve le centre', text: '5e : trouve le point autour duquel la figure a fait un demi-tour.' }, { type: 'symSlide', title: 'Glisse le motif', text: '4e : déplace le motif en suivant une translation.' }, { type: 'symPlace', title: 'Place l’image', text: '3e : place l’image d’une figure par une rotation ou une homothétie.' }], evalGrade: 1,
    eval: [['a1', 'c1'], ['d1', 'e1'], ['a2'], ['c2', 'd2'], ['a3'], ['c3', 'e3'], ['d3'], ['a4', 'c4'], ['d4', 'e4'], ['a5', 'c5', 'd5']].map(k => ({ sym: k })),
    evalByGrade: { 2: [['a6', 'c6'], ['d6', 'e6'], ['a7'], ['c7', 'd7', 'e7'], ['a8', 'c8'], ['d8', 'e8'], ['a9', 'd9'], ['c9', 'e9'], ['a10', 'd10'], ['c10', 'e10']].map(k => ({ sym: k })),
      3: [['a11', 'c11'], ['d11', 'e11'], ['a12'], ['c12'], ['d12', 'e12'], ['a13'], ['c13', 'e13'], ['d13'], ['a14', 'e14'], ['c14', 'd14']].map(k => ({ sym: k })),
      4: [['a15', 'c15'], ['a16'], ['c16', 'd16'], ['a17', 'c17'], ['a18', 'c18'], ['d18'], ['a19', 'c19'], ['a20', 'd20'], ['a21', 'e21'], ['a22', 'c22']].map(k => ({ sym: k })) } },

  // Scratch et algorithmes : 6e (sc1 à sc5), 5e (sc6 à sc11), 4e (sc12 à sc18), 3e (sc19 à sc26, dont sc21 facultative et deux brevets), une évaluation par classe
  algo: { id: 'algo', icon: '🤖', title: 'Scratch et algorithmes', tagline: 'Construire, lancer, corriger un programme', grade: 1, skill: 'algo', lessons: [],
    manip: [{ type: 'algoQuest', title: 'L’expédition', text: '6e : programme ton personnage pour traverser huit missions.' }, { type: 'algoMix', title: 'Les blocs mélangés', text: '5e : remets les blocs dans l’ordre pour tracer la figure.' }, { type: 'algoControl', title: 'Le contrôleur', text: '4e : suis un programme ligne par ligne, et dis ce que contient la variable.' }, { type: 'algoRose', title: 'La rosace', text: '3e : règle trois nombres pour reproduire une rosace.' }], evalGrade: 1,
    eval: [['a1', 'd1'], ['c1', 'e1'], ['a2', 'c2'], ['d2', 'e2'], ['a3', 'd3'], ['c3', 'e3'], ['a4', 'd4'], ['c4', 'e4'], ['a5', 'c5'], ['d5', 'e5']].map(k => ({ algo: k })),
    evalByGrade: { 2: [['a6', 'c6'], ['d6', 'e6'], ['a7', 'e7'], ['c7', 'd7'], ['a8', 'd8'], ['c8', 'e8'], ['a9', 'e9'], ['c9', 'd9'], ['a10', 'c10', 'd10', 'e10'], ['a11', 'c11', 'd11', 'e11']].map(k => ({ algo: k })),
      3: [['a12', 'e12'], ['c12', 'd12'], ['a13', 'e13'], ['c13', 'd13', 'c14'], ['a14', 'd14', 'e14'], ['a15', 'd15', 'c15', 'e15'], ['a16', 'c16'], ['d16', 'e16'], ['a17', 'c17', 'd17', 'e17'], ['a18', 'c18', 'd18', 'e18']].map(k => ({ algo: k })),
      4: [['a19', 'c19'], ['d19', 'e19'], ['a20', 'c20'], ['d20', 'e20'], ['a22', 'c22'], ['d22', 'e22'], ['a23', 'c23', 'd23', 'e23'], ['a24', 'c24', 'd24', 'e24'], ['a25', 'c25', 'd25', 'e25'], ['a26', 'c26', 'd26', 'e26']].map(k => ({ algo: k })) } }
};
CHAPTERS.stat.evalByGrade[3] = [['a4', 'b4'], ['a5', 'c5'], ['a6', 'c6'], ['d6', 'e6'], ['a7', 'e7'], 'd7', ['a8', 'c8'], ['d8', 'e8'], ['a9', 'd9'], ['a10', 'd10']].map(k => ({ stat: k }));
CHAPTERS.stat.evalByGrade[4] = [['a11', 'c11'], ['d11', 'e11'], ['a12', 'c12'], ['d12', 'e12'], ['a13', 'c13'], ['d13', 'e13'], ['a14', 'd14', 'e17'], ['c14', 'e14', 'c16'], ['a16', 'e16'], ['c17', 'd17', 'a17']].map(k => ({ stat: k }));
CHAPTERS.proba.evalByGrade[3] = [['a8', 'e8'], 'c8', 'd8', 'a9', ['c9', 'e9'], 'd9', ['a10', 'e10'], 'c10', 'd10', ['a6', 'c6', 'd6']].map(k => ({ proba: k }));
CHAPTERS.proba.evalByGrade[4] = [['a12', 'd12', 'e12'], ['a13', 'd13'], ['c13', 'e13'], ['a14', 'c14'], ['d14', 'e14'], ['a15', 'd15'], ['c15', 'e15'], ['a16', 'c16', 'd16', 'e16'], ['a18', 'd18', 'e18'], ['a19', 'c19', 'd19']].map(k => ({ proba: k }));
CHAPTERS.eq.evalByGrade[4] = ['a13', 'b13', 'a14', 'b14', 'a15', 'b15', 'a16', 'b16', 'a18', 'b18'].map(k => ({ eq: k }));   // 3e (e17, facultative, n'y est pas)
{ const P = list => list.map(k => ({ prop: k.includes(' ') ? k.split(' ') : k }));
  const E = CHAPTERS.prop.evalByGrade;
  E[1] = P(['identify', 'mult', 'add', 'unit', 'table', 'scale', 'mult unit', 'add table', 'identify scale', 'table mult']);
  E[2] = P(['coef', 'quotient', 'numscale', 'speed', 'graph', 'identify mult', 'add unit', 'table scale', 'coef numscale', 'speed quotient']);
  E[3] = P(['cross', 'ratio', 'share', 'formula', 'enlarge', 'convert trip', 'coef quotient numscale', 'speed graph', 'identify mult add', 'unit table scale']);
  CHAPTERS.prop.eval = P(['linear', 'coefa', 'convert trip fill', 'cross ratio mix', 'share formula harvest', 'enlarge', 'coef quotient numscale', 'speed graph', 'identify mult add', 'unit table scale']);   // 3e
}
CHAPTERS.lit.evalByGrade[1] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => ({ lit: 'e6', o: { k } }));
CHAPTERS.lit.evalByGrade[3] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => ({ lit: 'e4', o: { k } }));
CHAPTERS.lit.evalByGrade[4] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => ({ lit: 'e3', o: { k } }));
// Évaluation de 4e (E4-1 à E4-10)
CHAPTERS.rel.evalByGrade[3] = [{ rel: 'sub', o: { e4: true } }, { rel: 'chain' }, { rel: 'mult', o: { int: true } }, { rel: 'mult', o: { dec: true } }, { rel: 'product' },
  { rel: 'quotient', o: { int: true } }, { rel: 'quotient', o: { frac: true } }, { rel: 'priority', o: { s: [1, 2] } }, { rel: 'priority', o: { s: [3, 4] } }, { rel: ['program', 'translate4', 'nature'] }];
// Évaluation de 3e (E3-1 à E3-10)
CHAPTERS.rel.evalByGrade[4] = [{ rel: ['coords', 'point'] }, { rel: 'chain' }, { rel: ['mult', 'product'], o: { e3: true } }, { rel: 'quotient' }, { rel: 'priority' },
  { rel: ['program', 'translate4'] }, { rel: 'subst', o: { s: [1, 2] } }, { rel: 'subst', o: { s: [3, 4] } }, { rel: 'combo', o: { v: 1 } }, { rel: 'combo', o: { v: 2 } }];

const CHAPTER_ORDER = ['pct', 'frac', 'prop', 'rel', 'lit', 'eq', 'pyth', 'thales', 'puis', 'trig', 'fonc', 'stat', 'proba', 'aire', 'div', 'ang', 'sym', 'algo'];
// Onglets de la liste des chapitres (validés le 29/12/2026) : chaque chapitre est dans un seul thème
const CHAPTER_THEMES = [
  { id: 'nombres', label: 'Nombres', ids: ['frac', 'rel', 'puis', 'div'] },
  { id: 'algebre', label: 'Algèbre', ids: ['lit', 'eq', 'fonc'] },
  { id: 'proportions', label: 'Proportions', ids: ['pct', 'prop'] },
  { id: 'geometrie', label: 'Géométrie', ids: ['ang', 'sym', 'pyth', 'thales', 'trig', 'aire'] },
  { id: 'donnees', label: 'Données', ids: ['stat', 'proba', 'algo'] }
];
// Étapes du cours (validées le 29/12/2026) : { chapitre: { classe: [[nom, leçons]] } }, leçons dans l'ordre du cours.
// Obligatoires dès CONFIG.COURSE_STEPS_FROM leçons dans une classe ; sinon la classe forme une seule étape. Un test le vérifie.
const COURSE_STEPS = {
  algo: { '5e': [['Lire un programme', ['sc6', 'sc7']], ['Entrée, calcul, sortie', ['sc8', 'sc9']], ['Modifier et répéter', ['sc10', 'sc11']]], '4e': [['Évènements et variables', ['sc12', 'sc13', 'sc14']], ['Les conditions', ['sc15', 'sc16']], ['Écrire et corriger', ['sc17', 'sc18']]], '3e': [['Variables et boucles', ['sc19', 'sc20']], ['Et, ou, non (facultatif)', ['sc21']], ['Construire avec des blocs', ['sc22', 'sc23', 'sc24']]] },
  sym: { '3e': [['La rotation', ['sy15', 'sy16']], ['L’homothétie', ['sy17', 'sy18', 'sy19']], ['Toutes les transformations', ['sy20']]] },
  ang: { '6e': [['Les angles', ['an1', 'an2', 'an3', 'an4']], ['Les triangles', ['an5', 'an6', 'an7']], ['Médiatrice et quadrilatères', ['an8', 'an9', 'an10']]], '5e': [['Angles et parallèles', ['an11', 'an12', 'an13']], ['Dans un triangle', ['an14', 'an15', 'an16']], ['Quadrilatères', ['an17', 'an18', 'an19', 'an20']]] },
  div: { '6e': [['Multiples et diviseurs', ['dv1', 'dv2', 'dv3']], ['La division euclidienne', ['dv4', 'dv5']], ['Diviseurs et multiples communs', ['dv6', 'dv7']]] },
  aire: { '6e': [['Mesurer un contour', ['av1', 'av2', 'av3', 'av4']], ['Mesurer une surface, un solide', ['av5', 'av6', 'av7']]], '5e': [['Calculer une aire', ['av8', 'av9', 'av10']], ['Aires composées et problèmes', ['av11', 'av12']], ['Calculer un volume', ['av13', 'av14', 'av15', 'av16']]] },
  frac: {
    '6e': [['Découvrir les fractions', ['f1', 'f1b']], ['Fractions égales et encadrement', ['f2', 'f3']], ['Calculer et comparer', ['f4', 'f5', 'f6']]],
    '4e': [['Reconnaître des fractions égales', ['f10', 'f11']], ['Multiplier et diviser', ['f12', 'f13', 'f14', 'f15']]]
  },
  prop: { '6e': [['Reconnaître et calculer', ['p1', 'p2', 'p3']], ['Unité, tableau, échelle', ['p4', 'p5', 'p6']]], '4e': [['Produit en croix et ratios', ['p12', 'p13', 'p14']], ['Formules et conversions', ['p15', 'p16', 'p19']]] },
  rel: { '5e': [['Découvrir et repérer', ['r1', 'r2', 'r3']], ['Comparer et se repérer', ['r4', 'r5']], ['Additionner et soustraire', ['r6', 'r7']], ['Enchaîner les calculs', ['r8', 'r9', 'r10']]] },
  lit: {
    '5e': [['Écrire une expression', ['c2', 'c3', 'c4']], ['Comprendre une expression', ['c5', 'c6']], ['Transformer une expression', ['c7', 'c8', 'c9']], ['Justifier', ['c10', 'c11']]],
    '3e': [['Développer', ['c17', 'c18', 'c19', 'c20']], ['Factoriser', ['c21', 'c22']]]
  },
  eq: {
    '4e': [['Équations simples', ['e6', 'e7', 'e8']], ['Équations en plusieurs étapes', ['e9', 'e10', 'e11', 'e12']]],
    '3e': [['Équations produit', ['e13', 'e14', 'e15']], ['Équations x² = a et inéquations', ['e16', 'e17']]]
  },
  pyth: { '4e': [['Les outils', ['py1', 'py2', 'py3']], ['Théorème : calculer une longueur', ['py4', 'py5', 'py6']], ['Réciproque : triangle rectangle ou non ?', ['py7', 'py8']], ['Problème concret', ['py9']]] },
  thales: { '4e': [['Théorème : calculer une longueur', ['th1', 'th2', 'th3']], ['Théorème : rédiger avec les fractions', ['th4', 'th5']], ['Réciproque : droites parallèles ou non ?', ['th6', 'th7']], ['Problèmes', ['th8']]] },
  puis: { '4e': [['Puissances de 10', ['pu1', 'pu2', 'pu3']], ['Notation scientifique', ['pu4', 'pu5', 'pu6']], ['Opérations sur les puissances', ['pu7', 'pu8']]] },
  trig: { '4e': [['Découvrir le cosinus', ['co1', 'co2', 'co3']], ['Calculer un angle', ['co4', 'co13']], ['Calculer une longueur', ['co5', 'co6', 'co7']], ['Problème', ['co8']]] },
  fonc: { '3e': [['Comprendre et calculer une image', ['fn5', 'fn6']], ['Lire et calculer un antécédent', ['fn7', 'fn8', 'fn9']], ['Fonctions affines : tracer et lire la droite', ['fn10', 'fn11', 'fn12']], ['Résoudre un problème', ['fn13', 'fn14', 'fn15']], ['La fonction carré (facultatif)', ['fn16']]] },
  proba: { '3e': [['Expériences à deux épreuves', ['pb12', 'pb13', 'pb14']], ['Fréquences et simulation', ['pb15', 'pb16']], ['Calculer avec « ou » (facultatif)', ['pb17']]] },
  stat: { '3e': [['Étendue et comparaison', ['st11', 'st12']], ['Histogramme et tableur', ['st13', 'st14']], ['Les quartiles (facultatif)', ['st15']]] }
};
// Titre court en haut des pages d'une leçon, quand le titre complet passerait sur deux lignes
const SHORT_TITLES = { algo: { sc1: 'Des instructions', sc2: 'Guider un robot', sc3: 'Programme de calcul', sc4: 'Répéter un calcul', sc5: 'Un chemin', sc6: 'Lire un programme', sc7: 'Où est le lutin ?', sc8: 'Demander et dire', sc9: 'Formule en blocs', sc10: 'Changer les nombres', sc11: 'Répéter … fois', sc12: 'Avec les touches', sc13: 'La variable', sc14: 'Variable et boucle', sc15: 'Si … alors, sinon', sc16: 'La bonne condition', sc17: 'Écrire un programme', sc18: 'Tester, corriger', sc19: 'Plusieurs variables', sc20: 'Jusqu’à ce que', sc21: 'Et, ou, non', sc22: 'Son propre bloc', sc23: 'Frises et rosaces', sc24: 'Scripts ensemble', sc25: 'Brevet : trois figures', sc26: 'Brevet : deux chemins' }, sym: { sy1: 'La symétrie axiale', sy2: 'Les axes de symétrie', sy3: 'Sur un quadrillage', sy4: 'Sur papier blanc', sy5: 'Ce qui est conservé', sy6: 'Le demi-tour', sy7: 'Symétrique et milieu', sy8: 'Longueurs, parallèles', sy9: 'Centre de symétrie', sy10: 'Frises et pavages', sy11: 'La translation', sy12: 'Image et trajet', sy13: 'Taille et parallèles', sy14: 'Glisser un motif', sy15: 'La rotation', sy16: 'Tourner une figure', sy17: 'L’homothétie', sy18: 'Rapport négatif', sy19: 'Longueurs et aires', sy20: 'Bien choisir', sy21: 'Brevet : losanges', sy22: 'Brevet : pentagones' }, ang: { an1: 'Nommer un angle', an2: 'Mesurer un angle', an3: 'Deux droites', an7: 'Isocèle, équilatéral', an8: 'La médiatrice', an10: 'Lire le codage', an11: 'Angles et sécante', an12: 'Angles et parallèles', an13: 'Prouver : parallèles', an14: 'Enchaîner des angles', an15: 'Constructible ou non ?', an16: 'Hauteur, médiane…', an17: 'Le parallélogramme', an18: 'Trois preuves', an19: 'Leurs diagonales', an20: 'Quel quadrilatère ?', an21: 'Triangles égaux', an22: 'Les cas d’égalité', an23: 'Avec deux triangles', an24: 'Polygones et Scratch', an25: 'Semblables : les angles', an26: 'Semblables : longueurs', an27: 'Calculer une longueur', an28: 'Brevet : alignés ?', an29: 'Brevet : semblables' }, div: { dv1: 'Multiple, diviseur', dv2: 'Critères 2, 5 et 10', dv3: 'Tous les diviseurs', dv5: 'Quotient et problèmes', dv9: 'Tester un diviseur', dv10: 'Avec un algorithme', dv11: 'Lots identiques', dv12: 'Les retrouvailles', dv14: 'Le crible', dv15: 'Facteurs premiers', dv16: 'Lire les diviseurs', dv17: 'Le plus de lots', dv18: 'Grands nombres', dv19: 'Se retrouver', dv21: 'Brevet : les paniers', dv22: 'Brevet : 2 circuits' }, aire: { av1: 'Les longueurs', av3: 'Périmètre d’un disque', av4: 'Figure composée', av5: 'Aire du rectangle', av7: 'Volume en cubes', av8: 'Aire d’un triangle', av9: 'Le parallélogramme', av10: 'Aire d’un disque', av11: 'Aire composée', av12: 'Problèmes d’aires', av13: 'Volume du pavé droit', av14: 'Litres et m³', av15: 'Volume d’un prisme', av16: 'Volume d’un cylindre', av17: 'Volume d’une pyramide', av18: 'Volume d’un cône', av19: 'Agrandir : les aires', av20: 'Agrandir : les volumes', av21: 'Volume d’une boule', av22: 'Solide composé', av23: 'Dimension manquante', av24: 'Brevet : la piscine', av25: 'Brevet : les bonbons' }, proba: { pb1: 'De 0 à 1', pb2: 'Calculer', pb3: 'Répéter', pb4: 'Issue, évènement', pb5: 'Équiprobabilité', pb6: 'Un évènement', pb7: 'Les fréquences', pb8: 'Le contraire', pb9: 'Issues inégales', pb10: 'Avec des aires', pb11: 'Et, ou', pb12: 'Lister les issues', pb13: 'Deux épreuves', pb14: 'Au moins un', pb15: 'Stabilisation', pb16: 'Simuler', pb17: 'Calculer avec « ou »', pb19: 'Brevet : deux boîtes' }, pyth: { py2: 'Carrés et racine carrée', py4: 'Théorème de Pythagore', py5: 'Calculer l’hypoténuse', py6: 'Un côté de l’angle droit', py7: 'La réciproque' }, thales: { th3: 'Calculer une longueur', th5: 'Avec les fractions', th6: 'Réciproque de Thalès', th8: 'Problèmes avec Thalès', th10: 'Calculs en papillon', th11: 'Parallèles ou non ?' }, lit: { c6: 'Somme ou produit ?' }, frac: { f12: 'Produit de fractions' }, fonc: { fn3: 'Tableau de valeurs', fn7: 'Lire un tableau', fn9: 'Calcul d’antécédent', fn10: 'Fonction affine', fn12: 'Lire a et b', fn13: 'Trouver la fonction', fn14: 'Comparer', fn16: 'La fonction carré', fn17: 'Brevet : 2 fonctions', fn18: 'Brevet : trois tarifs' }, stat: { st1: 'Tableau et barres', st2: 'Diagramme circulaire', st3: 'Les effectifs', st4: 'La fréquence', st5: 'La moyenne', st6: 'Construire un disque', st7: 'Moyenne et tableau', st8: 'La médiane', st9: 'Médiane et tableau', st10: 'Moyenne ou médiane', st11: 'L’étendue', st12: 'Comparer', st13: 'L’histogramme', st14: 'Au tableur', st15: 'Les quartiles', st16: 'Brevet : les réseaux', st17: 'Brevet : météo' } };
// Leçons de brevet : toujours à part, en évidence
const BREVET = { pct: ['l13'], frac: ['f17', 'f18'], prop: ['p20'], rel: ['r18'], lit: ['c23'], eq: ['e18'], pyth: ['py11'], thales: ['th12'], puis: ['pu13'], trig: ['co12'], fonc: ['fn17', 'fn18'], stat: ['st16', 'st17'], proba: ['pb18', 'pb19'], aire: ['av24', 'av25'], div: ['dv21', 'dv22'], ang: ['an28', 'an29'], sym: ['sy21', 'sy22'], algo: ['sc25', 'sc26'] };
// « Voir aussi » : une leçon d'un autre chapitre, utile avant celle-ci (jamais d'une classe plus haute)
const SEE_ALSO = { an24: 'sc11', dv10: 'sc11', pb16: 'sc14', sy21: 'sc22', sy22: 'sc22' };
const CHAPTERS_SOON = [];

// Leçon à revoir après une erreur, pour les modèles qui ne sont pas ceux d'une page « À toi » (évaluations). Clé : « famille:modèle » ; liste = un identifiant par `o.k`
CHAPTERS.pct.revise = { 'mk:chain': 'l4', 'mk:rep': 'l2' };
CHAPTERS.frac.revise = { 'frac:ev1': 'f1', 'frac:ev2': 'f3', 'frac:ev3': 'f4', 'frac:ev4': 'f7', 'frac:ev5': 'f5', 'frac:ev6': 'f10', 'frac:ev7': 'f12', 'frac:ev8': 'f14', 'frac:ev9': 'f15', 'frac:ev10': 'f17' };
CHAPTERS.rel.revise = { 'rel:extreme': 'r4' };
CHAPTERS.lit.revise = { 'lit:e6': Array(10).fill('c1'),
  'lit:e4': ['c12', 'c4', 'c13', 'c6', 'c14', 'c14', 'c15', 'c15', 'c16', 'c16'],
  'lit:e3': ['c17', 'c17', 'c19', 'c23', 'c20', 'c23', 'c15', 'c21', 'c22', 'c22'] };
