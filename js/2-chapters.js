/* ===== 2 · DATA CHAPITRES : un chapitre = cours, manipulation, résumé à trous, exemples guidés, évaluation. Aucune logique, aucun DOM. =====
   Contenu rédigé en brouillon : à relire et corriger par l'enseignant. */
const CHAPTERS = {
  pct: {
    id: 'pct', icon: '％', title: 'Les pourcentages', tagline: 'Trouver une part, retrouver le tout, enchaîner', grade: 1, skill: 'pourcentage', method: 'pct',
    intro: [
      'Un <strong>pourcentage</strong> indique une quantité <strong>par rapport à 100</strong> : 25 % veut dire « 25 pour 100 », c’est la fraction <strong>25/100 = 1/4</strong>.',
      'Pour calculer le pourcentage d’une quantité (par exemple 25 % de 80 €), on dessine une <strong>barre</strong> qui représente la quantité de départ (le tout, qui vaut 100 %) et on la coupe en <strong>parts égales</strong>. Fais les 4 leçons dans l’ordre.'
    ],
    lessons: ['part', 'whole', 'chain', 'rep'],   // leçons du Carnet de méthodes (METHODS.pct)

    // Manipulations : « slider » = règle la barre pour atteindre une valeur ; « match » = associer pourcentage et fraction
    manip: [
      { type: 'slider', title: 'La barre magique', text: 'Calcule la valeur d’une case, colorie, puis trouve le résultat.', missions: 3, bases: [40, 60, 80, 120, 200], step: 5 },
      { type: 'match', title: 'Associer', text: 'Relie chaque pourcentage à sa fraction.', pairs: [['50 %', '1/2'], ['25 %', '1/4'], ['75 %', '3/4'], ['10 %', '1/10'], ['20 %', '1/5'], ['5 %', '1/20']], count: 4 }
    ],

    // Résumé à compléter : {{id}} = trou ; la banque contient les bonnes réponses et quelques intrus
    resume: {
      template: [
        'Un pourcentage exprime une part de {{a1}}. Par exemple, 25 % veut dire 25 pour {{a2}}, c’est-à-dire la fraction {{b}}.',
        'Pour calculer 75 % de 80 : je coupe la barre en {{c}} parts égales (des parts de 25 %), la valeur d’UNE part est 80 ÷ {{c2}} = 20. Puis je multiplie par le nombre de parts : {{d}} × 20 = 60.',
        'Pour retrouver le tout : 25 % veut dire que l’on partage le tout en <strong>4 parts égales</strong> (des quarts). Si 25 % (1 part) valent 30 €, alors 1 part vaut {{f}} € et le tout (4 parts, soit 100 %) vaut {{g}} €.',
        'Après une hausse puis une baisse du même pourcentage, on ne retrouve pas le prix de départ : la baisse se calcule sur la {{e}} base.'
      ],
      blanks: { a1: { answer: '100' }, a2: { answer: '100' }, b: { answer: '1/4' }, c: { answer: '4' }, c2: { answer: '4' }, d: { answer: '3' }, f: { answer: '30' }, g: { answer: '120' }, e: { answer: 'nouvelle' } },
      bars: { 2: { k: 'whole', p: 25, part: 30 } },   // schéma affiché sous le paragraphe n° (aide visuelle, sans donner la réponse)
      distract: ['10', '1/2', 'même', '75']
    },

    // Exemples guidés : exemple expliqué pas à pas, puis exercice jumeau à compléter (l'aide s'efface : half → none)
    guide: [
      { mk: 'part', op: 'of', label: 'Trouver une part', scaffold: 'half' },
      { mk: 'whole', label: 'Retrouver le tout', scaffold: 'none' },
      { mk: 'chain', label: 'Augmenter puis diminuer', scaffold: 'none' }
    ],

    // Évaluation : 10 questions mélangées (mk = modèle du Carnet de méthodes, gen = modèle de ExerciseGenerators)
    eval: [
      { mk: 'part', op: 'of' }, { mk: 'part', op: 'of' }, { mk: 'part', op: 'plus' }, { mk: 'part', op: 'minus' },
      { mk: 'whole' }, { mk: 'whole' }, { mk: 'chain' }, { mk: 'rep' },
      { gen: 'pourcentage', d: 'medium' }, { gen: 'pourcentage', d: 'hard' }
    ]
  }
};
const CHAPTER_ORDER = ['pct'];
const CHAPTERS_SOON = ['Fractions', 'Nombres relatifs', 'Calcul littéral', 'Équations', 'Géométrie'];
