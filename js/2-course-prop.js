/* ===== 2 · DATA COURS « La proportionnalité » : 6e (p1 à p6). Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/proportionnalite_lot1.md), corrigé à l'intégration ; à relire avec Réglages > Relecture.
   Dessins (`bar`) : { m: 'draw', arrows: [[gauche, droite], '× 3', …] } · { m: 'draw', table } · { m: 'draw', scale: { cm, label, measure } }. ===== */
CHAPTERS.prop.programme = 'Niveau 6e : définition de la proportionnalité, reconnaître une situation, linéarité multiplicative et additive, retour à l’unité, tableau et flèches, échelles graphiques. Source : BO cycle 3 (2025), « La proportionnalité » ; voir docs/references.';
CHAPTERS.prop.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre. Les leçons sont rangées selon ta classe. Tu connais déjà un sujet ? Touche « Je connais déjà » dans la leçon. La suite du chapitre arrive bientôt.';
CHAPTERS.prop.course = [
  { id: 'p1', level: '6e', title: 'Reconnaître la proportionnalité', goal: '1 kg → 3 €, 5 kg → 15 €', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>reconnaître</strong> quand deux grandeurs sont proportionnelles et repérer les situations qui ne le sont pas.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Un cahier coûte 3 €. Si j’achète 4 fois plus de cahiers au même prix à l’unité, je paie :', c: ['4 fois plus cher (12 €)', '4 € de plus (7 €)', '3 fois plus cher (9 €)', 'Le même prix (3 €)'], a: 0, e: 'Quand on achète 4 fois plus de cahiers au même prix unitaire, on paie 4 fois plus : 3 × 4 = 12 €.' },
      { p: 'Quelle expression signifie qu’une grandeur est 2 fois plus grande qu’une autre ?', c: ['Le double', 'La moitié', 'Le triple', 'Le quart'], a: 0, e: 'Le double correspond à une multiplication par 2.' }] },
    { t: 'text', k: 'discover', title: 'Des pommes à 3 € le kg', html: 'Deux grandeurs sont <strong>proportionnelles</strong> si, en multipliant les mesures de l’une par un même nombre non nul, on obtient les mesures de l’autre.<br>① Pour 1 kg, on paie 1 × 3 = 3 €.<br>② Pour 2 kg, on paie 2 × 3 = 6 €.<br>③ Pour 5 kg, on paie 5 × 3 = 15 €.<br>Le prix et la masse sont proportionnels.', bar: { m: 'draw', arrows: [['1 kg', '3 €'], '× 5', ['5 kg', '15 €']] } },
    { t: 'steps', title: 'L’âge et la taille', intro: 'L’âge d’une personne et sa taille sont-ils proportionnels ?', steps: [
      'On teste avec un exemple réaliste : à 10 ans, Léo mesure 1,40 m.',
      'Si les deux grandeurs étaient proportionnelles, à 20 ans (2 fois plus âgé), Léo mesurerait 2 fois plus : 2 × 1,40 = 2,80 m.',
      'C’est impossible ! L’âge et la taille ne sont donc <strong>pas proportionnels</strong>.'] },
    { t: 'try', spec: { prop: 'identify' }, label: 'À toi : trouve la situation' },
    { t: 'text', k: 'proof', title: 'Le contre-exemple', html: '<em>Pour prouver qu’une situation n’est PAS proportionnelle, un seul contre-exemple suffit.</em><br>Un club demande 10 € d’inscription plus 5 € par séance.<br>Pour 1 séance : 10 + 5 = 15 €.<br>Pour 2 séances : 10 + 10 = 20 €.<br>Deux fois plus de séances donnerait 2 × 15 = 30 €, et non 20 €. Ce n’est pas proportionnel.' },
    { t: 'text', k: 'trap', html: '« Plus une grandeur augmente, plus l’autre augmente » ne suffit <strong>PAS</strong> !<br>Contre-exemple : plus un enfant grandit, plus sa pointure augmente. Pourtant, à 10 ans il chausse du 36, et à 20 ans il ne chausse pas du 72 !<br>Il faut pouvoir multiplier par le même nombre.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Deux grandeurs sont proportionnelles si, en {{a}} les mesures de l’une par un {{b}} nombre non nul, on obtient les mesures de l’autre.', blanks: { a: 'multipliant', b: 'même' }, distract: ['ajoutant', 'autre', 'comparant'], ex: 'Ex. : 4 kg coûtent 4 × 3 = 12 €.' },
      { text: 'Pour prouver qu’une situation n’est pas proportionnelle, un seul {{a}} suffit.', blanks: { a: 'contre-exemple' }, distract: ['dessin', 'ordre', 'arrondi'], ex: 'Ex. : 1 séance coûte 15 €, 2 séances coûtent 20 € et non 30 €.' }] },
    { t: 'cahier', title: 'Bilan : reconnaître la proportionnalité', lines: [
      '<strong>Titre :</strong> Reconnaître la proportionnalité.',
      'Deux grandeurs sont [[proportionnelles]] si, en multipliant les mesures de l’une par un [[même nombre]] non nul, on obtient les mesures de l’autre.',
      'Expressions repères : prix au kilo, pages par minute, distance à vitesse constante.',
      'Ex. : 1 kg coûte 3 €, donc 4 kg coûtent 4 × 3 = [[12]] €.',
      'Piège : un [[contre-exemple]] suffit pour montrer qu’une situation n’est pas proportionnelle.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelles situations sont proportionnelles ?', c: ['Prix de tomates à 4 € le kg, selon la masse', 'Eau versée à débit constant, selon la durée', 'Prix d’une commande avec 6 € de livraison', 'Hauteur d’un arbre, selon son âge'], a: [0, 1], e: 'Les frais de livraison et la croissance d’un arbre empêchent la proportionnalité.' },
      { p: '1 baguette coûte 1,20 € et 3 baguettes coûtent 3 €. Le prix est-il proportionnel au nombre de baguettes ?', c: ['Non, car 3 × 1,20 = 3,60 € et non 3 €', 'Oui, car le prix augmente avec le nombre', 'Oui, car 3 est un multiple de 1', 'Non, car 1,20 est un nombre décimal'], a: 0, e: 'Pour 3 fois plus de baguettes, il faudrait payer 3,60 € et non 3 €.' },
      { p: 'Un robinet remplit un seau à débit constant : 6 L en 2 minutes. En 4 minutes, il verse :', c: ['12 L', '8 L', '10 L', '24 L'], a: 0, e: 'En 2 fois plus de temps, il verse 2 fois plus d’eau : 2 × 6 = 12 L.' }] }
  ] },

  { id: 'p2', level: '6e', title: 'La linéarité multiplicative', goal: '4 kg → 9 €, 12 kg → 27 €', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras résoudre un problème de proportionnalité en <strong>multipliant</strong> ou en <strong>divisant</strong> les deux grandeurs par un même nombre.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Par quel nombre faut-il multiplier 4 pour obtenir 12 ?', c: ['3', '8', '4', '16'], a: 0, e: 'On a 4 × 3 = 12.' },
      { p: 'Pour passer de 15 à 5, on divise par :', c: ['3', '10', '5', '2'], a: 0, e: 'On a 15 ÷ 3 = 5.' }] },
    { t: 'text', k: 'discover', title: 'Des oranges', html: '4 kg d’oranges coûtent 9 €. Combien coûtent 12 kg ?<br>① Je compare les masses : 12 kg, c’est 3 fois 4 kg (4 × 3 = 12).<br>② Les grandeurs sont proportionnelles : je multiplie aussi le prix par 3.<br>③ Je calcule : 9 × 3 = 27. Les 12 kg coûtent 27 €.', bar: { m: 'draw', arrows: [['4 kg', '9 €'], '× 3', ['12 kg', '27 €']] } },
    { t: 'steps', title: 'Une imprimante', intro: 'Une imprimante imprime 90 pages en 6 minutes à rythme constant. Combien de pages imprime-t-elle en 2 minutes ?', steps: [
      'Je compare les durées : pour passer de 6 min à 2 min, on divise par 3 (6 ÷ 3 = 2).',
      'Je divise aussi le nombre de pages par 3.',
      'Je calcule : 90 ÷ 3 = 30. Elle imprime <strong>30 pages</strong> en 2 minutes.'] },
    { t: 'try', spec: { prop: 'mult' }, stepQ: true, label: 'À toi : multiplie les deux' },
    { t: 'text', k: 'proof', title: 'La propriété', html: '<em>Propriété admise (linéarité multiplicative), vérifiée sur un exemple.</em><br>Dans une situation de proportionnalité, si on multiplie (ou divise) une grandeur par un nombre non nul, l’autre est multipliée (ou divisée) par ce même nombre.<br>Ex. : 3 cahiers coûtent 7 €. Alors 6 cahiers coûtent 2 × 7 = 14 €.' },
    { t: 'text', k: 'trap', html: 'N’ajoute pas la différence entre les quantités !<br>3 kg de poires coûtent 7 €. Pour 6 kg, on a 3 kg de plus.<br>Répondre 7 + 3 = 10 € est FAUX : 6 kg, c’est 2 fois 3 kg, donc on paie 2 × 7 = 14 €.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Si une grandeur devient 3 fois plus grande, l’autre est {{a}} par {{b}}.', blanks: { a: 'multipliée', b: '3' }, distract: ['divisée', '9', '1'], ex: 'Ex. : 4 kg coûtent 9 €, donc 12 kg coûtent 9 × 3 = 27 €.' },
      { text: 'Si une grandeur devient 3 fois plus petite, l’autre est {{a}} par 3.', blanks: { a: 'divisée' }, distract: ['multipliée', 'augmentée', 'soustraite'], ex: 'Ex. : 6 min donnent 90 pages, donc 2 min donnent 90 ÷ 3 = 30 pages.' }] },
    { t: 'cahier', title: 'Bilan : linéarité multiplicative', lines: [
      '<strong>Titre :</strong> Linéarité multiplicative.',
      'Si on [[multiplie]] une grandeur par un nombre non nul, on [[multiplie]] l’autre par le même nombre.',
      'Si on [[divise]] une grandeur par un nombre non nul, on [[divise]] l’autre par le même nombre.',
      'Ex. : 4 kg coûtent 9 €, donc 12 kg (3 fois plus) coûtent 9 × 3 = [[27]] €.',
      'Piège : on ne rajoute pas la différence entre les quantités.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '5 cahiers coûtent 12 €. Combien coûtent 15 cahiers identiques ?', c: ['36 €', '22 €', '15 €', '48 €'], a: 0, e: '15 cahiers, c’est 3 fois 5 cahiers, donc on calcule 12 × 3 = 36 €.' },
      { p: 'Une voiture consomme 24 L de carburant pour 400 km. Combien consomme-t-elle pour 100 km ?', c: ['6 L', '12 L', '20 L', '96 L'], a: 0, e: '100 km, c’est 4 fois moins que 400 km, donc on calcule 24 ÷ 4 = 6 L.' },
      { p: '3 kg coûtent 8 €, et le prix est proportionnel à la masse. Qu’est-ce qui est juste ?', c: ['6 kg coûtent 16 €', '12 kg coûtent 32 €', '4 kg coûtent 9 €', '9 kg coûtent 14 €'], a: [0, 1], e: '6 kg, c’est 2 fois plus : 16 €. 12 kg, c’est 4 fois plus : 32 €. Ajouter 1 ou 6 ne convient pas.' }] }
  ] },

  { id: 'p3', level: '6e', title: 'La linéarité additive', goal: '2 kg + 3 kg = 5 kg', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras résoudre un problème de proportionnalité en <strong>additionnant</strong> ou en <strong>soustrayant</strong> les valeurs de deux situations connues.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'J’achète un lot de 2 kg et un lot de 5 kg de pommes. Quelle masse totale ai-je achetée ?', c: ['7 kg', '10 kg', '3 kg', '25 kg'], a: 0, e: 'On additionne les deux masses : 2 + 5 = 7 kg.' },
      { p: '3 stylos coûtent 6 € et 4 stylos coûtent 8 €. Si j’achète les deux lots ensemble, je paie :', c: ['14 €', '48 €', '2 €', '10 €'], a: 0, e: 'On additionne les deux prix : 6 + 8 = 14 €.' }] },
    { t: 'text', k: 'discover', title: 'Des carottes', html: '2 kg de carottes coûtent 5 € et 3 kg coûtent 7,50 €. Combien coûtent 5 kg ?<br>① Je repère le lien entre les masses : 2 + 3 = 5.<br>② Les grandeurs sont proportionnelles : j’additionne les prix correspondants.<br>③ Je calcule : 5 + 7,50 = 12,50. Les 5 kg coûtent 12,50 €.', bar: { m: 'draw', arrows: [['2 kg', '5 €'], '+', ['3 kg', '7,50 €'], '=', ['5 kg', '12,50 €']] } },
    { t: 'steps', title: 'Un cycliste', intro: 'À vitesse constante, un cycliste parcourt 15 km en 30 min et 10 km en 20 min. Quelle distance parcourt-il en 10 min ?', steps: [
      'Je repère le lien entre les durées : 30 min − 20 min = 10 min.',
      'Je soustrais les distances correspondantes.',
      'Je calcule : 15 − 10 = 5. Il parcourt <strong>5 km</strong> en 10 min.'] },
    { t: 'try', spec: { prop: 'add' }, stepQ: true, label: 'À toi : additionne' },
    { t: 'text', k: 'proof', title: 'La propriété', html: '<em>Propriété admise (linéarité additive), vérifiée sur un exemple.</em><br>Dans une situation de proportionnalité, si on additionne (ou soustrait) deux valeurs d’une grandeur, on fait de même avec les deux valeurs correspondantes de l’autre.<br>Ex. : acheter 2 kg puis 3 kg revient à acheter 5 kg, et on paie la somme des deux prix.' },
    { t: 'text', k: 'trap', html: 'Additionner deux couples connus est juste ; ajouter un même nombre aux deux grandeurs est faux !<br>Si 2 kg coûtent 6 €, ajouter 3 aux deux donnerait 5 kg pour 9 €.<br>C’est FAUX : 3 kg coûtent 9 €, donc 5 kg coûtent 6 + 9 = 15 €.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour réunir deux quantités connues, on {{a}} les deux valeurs {{b}}.', blanks: { a: 'additionne', b: 'correspondantes' }, distract: ['multiplie', 'identiques', 'inverses'], ex: 'Ex. : pour 2 kg + 3 kg, on paie 5 + 7,50 = 12,50 €.' },
      { text: 'Pour la différence de deux quantités connues, on {{a}} les valeurs correspondantes.', blanks: { a: 'soustrait' }, distract: ['divise', 'additionne', 'multiplie'], ex: 'Ex. : en 30 min − 20 min, on parcourt 15 − 10 = 5 km.' }] },
    { t: 'cahier', title: 'Bilan : linéarité additive', lines: [
      '<strong>Titre :</strong> Linéarité additive.',
      'Si on [[additionne]] deux valeurs d’une grandeur, on [[additionne]] les deux valeurs correspondantes.',
      'Si on [[soustrait]] deux valeurs d’une grandeur, on [[soustrait]] les deux valeurs correspondantes.',
      'Ex. : 2 kg coûtent 5 € et 3 kg coûtent 7,50 €, donc 5 kg coûtent 5 + 7,50 = [[12,50]] €.',
      'Piège : on n’ajoute jamais un même nombre aux deux grandeurs.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '3 cahiers coûtent 7,50 € et 4 cahiers coûtent 10 €. Pour 7 cahiers, quelle opération faut-il faire ?', c: ['7,50 + 10', '7,50 × 10', '10 − 7,50', '3 + 4'], a: 0, e: 'Comme 3 + 4 = 7 cahiers, on additionne les deux prix correspondants.' },
      { p: 'Une pompe verse 18 L en 3 min et 30 L en 5 min. Quels calculs donnent le volume versé en 8 min ?', c: ['18 + 30', '8 × 6', '30 + 3', '30 − 18'], a: [0, 1], e: 'On additionne les volumes de 3 min et 5 min, ou on passe par 1 min : 6 L.' },
      { p: 'La même pompe verse 18 L en 3 min et 30 L en 5 min. Combien verse-t-elle en 2 min ?', c: ['12 L', '48 L', '15 L', '6 L'], a: 0, e: 'Comme 5 − 3 = 2 min, on soustrait : 30 − 18 = 12 L.' }] }
  ] },

  { id: 'p4', level: '6e', title: 'Le retour à l’unité', goal: '4 kg → 14 €, 1 kg → 3,50 €', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras résoudre un problème de proportionnalité en passant d’abord par la <strong>valeur pour 1 unité</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '4 stylos identiques coûtent 12 €. Quel est le prix d’1 stylo ?', c: ['3 €', '8 €', '48 €', '16 €'], a: 0, e: 'On partage le prix en 4 parts égales : 12 ÷ 4 = 3 €.' },
      { p: '1 cahier coûte 2,50 €. Quel est le prix de 6 cahiers ?', c: ['15 €', '8,50 €', '12,50 €', '14 €'], a: 0, e: 'On multiplie le prix d’un cahier par 6 : 6 × 2,50 = 15 €.' }] },
    { t: 'text', k: 'discover', title: 'Des fraises', html: '4 kg de fraises coûtent 14 €. Combien coûtent 7 kg ?<br>① Je cherche le prix pour 1 kg : 14 ÷ 4 = 3,50 €.<br>② Je multiplie par 7 : 7 × 3,50 = 24,50 €.<br>③ Les 7 kg de fraises coûtent 24,50 €.', bar: { m: 'draw', arrows: [['4 kg', '14 €'], '÷ 4', ['1 kg', '3,50 €'], '× 7', ['7 kg', '24,50 €']] } },
    { t: 'steps', title: 'Au cinéma', intro: '5 billets de cinéma coûtent 35 €. Combien coûtent 8 billets ?', steps: [
      'Je calcule le prix d’1 billet : 35 ÷ 5 = 7 €.',
      'Je multiplie le prix d’1 billet par 8 : 8 × 7 = 56 €.',
      'Les 8 billets coûtent <strong>56 €</strong>.'] },
    { t: 'try', spec: { prop: 'unit' }, stepQ: true, label: 'À toi : passe par 1' },
    { t: 'text', k: 'proof', title: 'La méthode', html: '<em>Méthode démontrée à partir de la linéarité multiplicative.</em><br>Passer par 1 unité, c’est l’appliquer deux fois :<br>① on divise les deux grandeurs par le nombre de départ (non nul) ;<br>② on multiplie les deux grandeurs par le nombre cherché.<br>Ex. : 4 kg coûtent 14 €, 1 kg coûte 3,50 €, 7 kg coûtent 24,50 €.' },
    { t: 'text', k: 'trap', html: 'Ne t’arrête pas à la première étape !<br>5 places coûtent 35 €, on cherche le prix de 8 places.<br>35 ÷ 5 = 7 € est le prix d’1 seule place, pas la réponse. Il faut ensuite multiplier : 8 × 7 = 56 €.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Étape 1 : pour passer à {{a}} unité, on {{b}} par la quantité connue.', blanks: { a: '1', b: 'divise' }, distract: ['10', 'multiplie', 'ajoute'], ex: 'Ex. : 5 billets coûtent 35 €, donc 1 billet coûte 35 ÷ 5 = 7 €.' },
      { text: 'Étape 2 : on {{a}} ensuite la valeur d’une unité par la quantité {{b}}.', blanks: { a: 'multiplie', b: 'cherchée' }, distract: ['divise', 'connue', 'ajoutée'], ex: 'Ex. : pour 8 billets : 8 × 7 = 56 €.' }] },
    { t: 'cahier', title: 'Bilan : le retour à l’unité', lines: [
      '<strong>Titre :</strong> Le retour à l’unité.',
      '① On calcule la valeur pour [[1 unité]] en divisant.',
      '② On [[multiplie]] cette valeur par la quantité cherchée.',
      'Ex. : 5 billets coûtent 35 €, 1 billet coûte 35 ÷ 5 = [[7]] €, 8 billets coûtent 8 × 7 = [[56]] €.',
      'Piège : ne pas s’arrêter à la valeur pour 1 unité.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '3 kg de pêches coûtent 12 €. Combien coûtent 5 kg de pêches ?', c: ['20 €', '4 €', '14 €', '24 €'], a: 0, e: '1 kg coûte 12 ÷ 3 = 4 €, donc 5 kg coûtent 5 × 4 = 20 €.' },
      { p: '5 places coûtent 35 €. Quels calculs donnent le prix de 10 places ?', c: ['35 × 2', '35 ÷ 5 × 10', '35 + 5', '35 ÷ 10 × 5'], a: [0, 1], e: '10 places, c’est 2 fois 5 places. On peut aussi passer par 1 place : 7 €.' },
      { p: 'Une machine remplit 28 bouteilles en 4 minutes. Combien en remplit-elle en 7 minutes ?', c: ['49 bouteilles', '7 bouteilles', '31 bouteilles', '56 bouteilles'], a: 0, e: 'En 1 min : 28 ÷ 4 = 7 bouteilles. En 7 min : 7 × 7 = 49 bouteilles.' }] }
  ] },

  { id: 'p5', level: '6e', title: 'Le tableau de proportionnalité', goal: 'Compléter un tableau', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras organiser les données d’un problème dans un <strong>tableau de proportionnalité</strong> et choisir la méthode la plus rapide pour le compléter.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Dans un tableau de proportionnalité, que doit-on écrire au début de chaque ligne ?', c: ['La grandeur et son unité', 'Seulement le premier nombre', 'Le mot « total »', 'Rien du tout'], a: 0, e: 'On indique toujours la grandeur et son unité (ex. Masse en kg, Prix en €).' },
      { p: 'Dans un tableau, 3 kg coûtent 9 € et 5 kg coûtent 15 €. Quelle méthode donne le plus vite le prix de 8 kg ?', c: ['Additionner les deux colonnes', 'Multiplier par 8', 'Diviser par 3', 'Soustraire les deux colonnes'], a: 0, e: 'Comme 3 + 5 = 8, additionner les deux colonnes donne directement 9 + 15 = 24 €.' }] },
    { t: 'text', k: 'discover', title: 'Ranger les données', html: 'Un cycliste parcourt 6 km en 20 min et 9 km en 30 min à vitesse constante.<br>① Pour 50 min : 20 + 30 = 50, donc 6 + 9 = 15 km.<br>② Pour 60 min : 30 × 2 = 60, donc 9 × 2 = 18 km.', bar: { m: 'draw', n: 8, labels: ['20', '30', '50', '60', '6', '9', '15', '18'], lit: [6, 7], table: { labels: ['Durée (en min)', 'Distance (en km)'], c: 4, gaps: [], labw: 92 } } },
    { t: 'steps', title: 'Des croissants', intro: 'Complète le tableau : 4 croissants coûtent 6 €. Combien coûtent 12 croissants, puis 5 croissants ?', bar: { m: 'draw', n: 6, labels: ['4', '12', '5', '6', '?', '?'], lit: [], table: { labels: ['Nombre de croissants', 'Prix (en €)'], c: 3, gaps: [], labw: 92 } }, steps: [
      'Pour 12 croissants : 4 × 3 = 12, donc 6 × 3 = <strong>18 €</strong>.',
      '5 n’est pas un multiple de 4 : je passe par 1 croissant, 6 ÷ 4 = 1,50 €.',
      'Je multiplie par 5 : 5 × 1,50 = <strong>7,50 €</strong>.'] },
    { t: 'try', spec: { prop: 'table' }, label: 'À toi : complète le tableau' },
    { t: 'text', k: 'proof', title: 'Plusieurs chemins', html: '<em>Règle de méthode, vérifiée sur un exemple.</em><br>Toutes les méthodes donnent le même résultat. Si 2 kg coûtent 8 € et 4 kg coûtent 16 €, pour 6 kg :<br>par addition : 8 + 16 = 24 € ;<br>par multiplication : 3 × 8 = 24 € ;<br>par 1 kg : 8 ÷ 2 = 4, puis 6 × 4 = 24 €.' },
    { t: 'text', k: 'trap', html: 'Lis bien les unités et n’inverse pas les deux lignes !<br>Si la ligne 1 indique la durée (en min) et la ligne 2 la distance (en km), placer 10 km dans la ligne des minutes fausse tous les calculs.<br>Vérifie l’en-tête de chaque ligne avant de calculer.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un tableau de proportionnalité, chaque ligne indique le nom d’une {{a}} et son {{b}}.', blanks: { a: 'grandeur', b: 'unité' }, distract: ['opération', 'flèche', 'réponse'], ex: 'Ex. : Ligne 1 : Masse (en kg). Ligne 2 : Prix (en €).' },
      { text: 'Pour compléter une colonne, on choisit la méthode la plus {{a}} : multiplication, addition ou retour à l’{{b}}.', blanks: { a: 'simple', b: 'unité' }, distract: ['longue', 'dizaine', 'soustraction'], ex: 'Ex. : 20 min pour 6 km et 30 min pour 9 km, donc 50 min pour 6 + 9 = 15 km.' }] },
    { t: 'cahier', title: 'Bilan : tableau de proportionnalité', lines: [
      '<strong>Titre :</strong> Tableau de proportionnalité.',
      'Chaque ligne précise la [[grandeur]] et son [[unité]].',
      'On choisit la méthode la plus [[simple]] : multiplication ou division, addition ou soustraction, [[retour à l’unité]].',
      'Ex. : 20 min pour 6 km et 30 min pour 9 km.',
      'Donc 50 min pour [[15]] km et 60 min pour [[18]] km.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un cycliste parcourt 6 km en 20 min, à vitesse constante. Quels calculs donnent la distance en 60 min ?', c: ['6 × 3', '6 + 6 + 6', '6 + 40', '6 × 60'], a: [0, 1], e: '60 min, c’est 3 fois 20 min : la distance est 3 fois plus grande.' },
      { p: '4 L coûtent 12 € et 5 L coûtent 15 €. Combien coûtent 9 L ?', c: ['27 €', '3 €', '19 €', '30 €'], a: 0, e: 'Comme 4 + 5 = 9, on additionne les deux colonnes : 12 + 15 = 27 €.' },
      { p: '4 objets coûtent 10 €. Combien coûtent 7 objets ?', c: ['17,50 €', '13 €', '14 €', '20 €'], a: 0, e: 'Pour 1 objet : 10 ÷ 4 = 2,50 €. Pour 7 objets : 7 × 2,50 = 17,50 €.' }] }
  ] },

  { id: 'p6', level: '6e', title: 'L’échelle graphique', goal: '1 cm → 50 m', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras lire une <strong>échelle graphique</strong> sur un plan ou une carte et calculer la distance réelle.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien de mètres y a-t-il dans 1 kilomètre ?', c: ['1 000 m', '100 m', '10 m', '10 000 m'], a: 0, e: 'Le préfixe kilo signifie mille : 1 km = 1 000 m.' },
      { p: 'Si 1 cm sur un dessin représente 50 m en réalité, combien représentent 4 cm ?', c: ['200 m', '54 m', '150 m', '250 m'], a: 0, e: 'On multiplie par 4 : 4 × 50 = 200 m.' }] },
    { t: 'text', k: 'discover', title: 'Le plan du parc', html: 'On mesure 6 cm entre l’entrée et le lac.<br>① Je lis l’échelle : 1 cm sur le plan représente 50 m.<br>② Les longueurs sur le plan et en réalité sont proportionnelles.<br>③ Je multiplie par 6 : 6 × 50 = 300 m.', bar: { m: 'draw', scale: { cm: 1, label: '50 m', measure: 6 } } },
    { t: 'steps', title: 'Deux villages', intro: 'Sur une carte, un segment de 2 cm représente 10 km. Deux villages sont à 7 cm sur la carte. Quelle est la distance réelle ?', bar: { m: 'draw', scale: { cm: 2, label: '10 km', measure: 7 } }, steps: [
      'Je reviens à 1 cm : 10 ÷ 2 = 5 km.',
      'Je multiplie par la longueur mesurée : 7 × 5 = 35 km.',
      'Les deux villages sont distants de <strong>35 km</strong> en réalité.'] },
    { t: 'try', spec: { prop: 'scale' }, label: 'À toi : lis l’échelle' },
    { t: 'text', k: 'proof', title: 'La propriété', html: '<em>Propriété admise (modèle de la proportionnalité), vérifiée sur un exemple.</em><br>Sur un plan ou une carte à l’échelle, les longueurs sur le dessin sont proportionnelles aux longueurs réelles.<br>Ex. : si 1 cm représente 50 m, un segment 3 fois plus long (3 cm) représente 3 × 50 = 150 m.' },
    { t: 'text', k: 'trap', html: 'Vérifie toujours la longueur du segment de l’échelle !<br>S’il mesure 2 cm et indique 100 m, alors 1 cm représente 50 m, et NON 100 m.<br>Pour 6 cm sur le plan : 6 × 50 = 300 m (et non 600 m).', bar: { m: 'draw', scale: { cm: 2, label: '100 m', measure: 6 } } },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Sur un plan, les longueurs sur le dessin sont {{a}} aux longueurs {{b}}.', blanks: { a: 'proportionnelles', b: 'réelles' }, distract: ['égales', 'supérieures', 'additionnées'], ex: 'Ex. : si 1 cm représente 50 m, alors 6 cm représentent 6 × 50 = 300 m.' },
      { text: 'L’échelle {{a}} indique quelle distance réelle correspond à la longueur du {{b}} dessiné.', blanks: { a: 'graphique', b: 'segment' }, distract: ['décimale', 'tableau', 'cercle'], ex: 'Ex. : si un segment de 2 cm indique 10 km, alors 1 cm représente 5 km.' }] },
    { t: 'cahier', title: 'Bilan : échelle graphique', lines: [
      '<strong>Titre :</strong> Échelle graphique.',
      'Sur un plan ou une carte, les longueurs dessinées sont [[proportionnelles]] aux longueurs [[réelles]].',
      'On lit la distance réelle indiquée sur le [[segment]] de l’échelle graphique.',
      'Ex. : 1 cm représente 50 m, donc 6 cm représentent 6 × 50 = [[300]] m.',
      'Piège : vérifier si le segment de l’échelle mesure 1 cm ou [[2 cm]] (ou plus).'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Sur un plan, 2 cm représentent 100 m. Quelles échelles disent la même chose ?', c: ['1 cm représente 50 m', '4 cm représentent 200 m', '1 cm représente 100 m', '4 cm représentent 102 m'], a: [0, 1], e: 'On divise ou on multiplie les deux longueurs par 2.' },
      { p: 'Sur une carte, un segment d’échelle de 2 cm indique 20 km. Quelle distance réelle représentent 5 cm ?', c: ['50 km', '100 km', '25 km', '10 km'], a: 0, e: '2 cm représentent 20 km, donc 1 cm représente 10 km, et 5 cm représentent 5 × 10 = 50 km.' },
      { p: 'Sur une photo agrandie, 1 cm représente 2 mm en réalité. Un insecte mesure 6 cm sur la photo. Quelle est sa taille réelle ?', c: ['12 mm', '3 mm', '8 mm', '14 mm'], a: 0, e: 'On calcule 6 × 2 = 12 mm.' }] }
  ] }
];
