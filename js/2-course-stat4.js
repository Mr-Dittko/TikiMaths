/* ===== 2 · DATA COURS « STATISTIQUES », 4e : st6 à st10. Gabarit : 2-course-stat.js. Notes : docs/contenu/statistiques_lot2.md ===== */
{ const K = StatKit, G = (h, r) => K.grid(h, r), P = (parts, o) => K.pie(parts, { deg: true, show: true, ...o }), E = (xl, ymax, items, o) => K.bars({ xl, yl: 'Effectif', ys: 2, my: 1, ymax, items, ...o });
  const music = [['Basse', 150], ['Piano', 90], ['Flûte', 45], ['Chant', 75]], nests = [['2', 2], ['3', 7], ['4', 8], ['5', 3]], kids = [['0', 3], ['1', 7], ['2', 6], ['3', 3], ['4', 1]];
CHAPTERS.stat.programme = CHAPTERS.stat.programme.trim() + ' Niveau 4e : construire un diagramme circulaire, calculer une moyenne à partir d’un tableau, trouver et interpréter une médiane. Sources : attendus de fin de 4e (Éduscol, 2019) et programme de cycle 4, 2026.';
const L = [
StatLesson('st6', '4e', 'Construire un diagramme circulaire', 'des angles proportionnels', {
  aim: 'Tu sauras calculer l’angle de chaque part, puis tracer un diagramme circulaire au rapporteur.',
  recall: [['Combien de degrés mesure un tour complet ?', ['360°', '180°', '100°', '90°'], 'Un angle droit mesure 90°. Quatre angles droits font un tour : 4 × 90 = 360.'], ['4 cahiers coûtent 12 €. Combien coûtent 7 cahiers au même prix ?', ['21 €', '15 €', '28 €', '19 €'], 'Un cahier coûte 12 ÷ 4 = 3 €. Puis 7 × 3 = 21.']],
  see: [['Calculer les angles', `24 élèves suivent un cours de musique.${G(['', 'Basse', 'Piano', 'Flûte', 'Chant'], [['Effectif', 10, 6, 3, 5]])}Le disque entier mesure 360° pour 24 élèves.<br>Un élève correspond à : 360 ÷ 24 = 15, soit 15°.<br>Pour « Basse » : 10 × 15 = 150, soit 150°.<br>L’angle est <strong>proportionnel</strong> à l’effectif.`],
    ['Tracer la première part', '① Je trace un cercle au compas, puis un rayon.<br>② Je place le centre du rapporteur sur le centre du cercle.<br>③ Je trace un angle de 150° à partir de ce rayon.', P(music, { upto: 1 })],
    ['Tracer les autres parts', 'Piano : 6 × 15 = 90<br>Flûte : 3 × 15 = 45<br>Chant : 5 × 15 = 75<br>Je pars chaque fois du dernier rayon tracé.<br>J’écris le nom de chaque part.', P(music)]],
  walk: [['À partir d’un pourcentage', 'Dans un verger, 35 % des arbres sont des avocatiers. Quel angle les représente ?', ['Le disque entier, 100 %, mesure 360°.', 'Je calcule 35 % de 360 :<br>360 × 35 ÷ 100 = 126', 'Je trace un angle de 126° pour les avocatiers.']]],
  kinds: ['a6', 'b6'], more: ['c6', 'd6', 'e6'],
  proof: [['Les parts remplissent le disque', 'Reprenons les 24 élèves. On additionne les angles :<br>10 × 15 + 6 × 15 + 3 × 15 + 5 × 15<br>On met 15 en facteur :<br>(10 + 6 + 3 + 5) × 15<br>La somme des effectifs est 24 :<br>24 × 15 = 360<br>Les quatre parts font bien un tour complet.<br><em>Vérifié sur un exemple.</em>']],
  trap: [['40 % des clients d’un café choisissent un thé. Karim trace un angle de 40°.<br>C’est faux : 40 est un pourcentage, pas un angle.<br>Le disque mesure 360°, et non 100° :<br>360 × 40 ÷ 100 = 144<br>Il faut tracer un angle de 144°.', P([['Thé', 144], ['Autres', 216]])]],
  cloze: [['Dans un diagramme circulaire, chaque angle est {{a}} à l’effectif.', 'proportionnel', ['égal', 'opposé', 'perpendiculaire'], 'Ex. : si l’effectif double, l’angle double aussi.'],
    ['La somme de tous les angles est égale à {{a}}.', '360°', ['100°', '180°', '90°'], 'Ex. : 200° + 110° + 50°']],
  note: ['construire un diagramme circulaire', ['<strong>Titre :</strong> Construire un diagramme circulaire.', 'Le disque entier mesure [[360°]] pour 20 votes.', 'Pour un vote : 360 ÷ 20 = [[18]], soit 18°.', 'Oui : 11 × 18 = [[198]]', 'Non : 5 × 18 = 90', 'Blanc : 4 × 18 = 72'], P([['Oui', 198], ['Non', 90], ['Blanc', 72]])],
  check: [['Dans un orchestre de 18 musiciens, 4 jouent du violon. Quel angle les représente ?', ['80°', '4°', '72°', '40°'], '360 ÷ 18 = 20, puis 4 × 20 = 80.'],
    ['On représente 60 votes sur un disque. Quels angles sont justes ?', ['10 votes : 60°', '25 votes : 150°', '15 votes : 15°', '20 votes : 72°'], '360 ÷ 60 = 6, donc 6° par vote. 15 votes : 90°. 20 votes : 120°.', [0, 1]]]
}),
StatLesson('st7', '4e', 'Moyenne avec un tableau', 'multiplier par les effectifs', {
  aim: 'Tu sauras calculer une moyenne quand les valeurs sont rangées dans un tableau ou sur un diagramme en barres.',
  recall: [['Combien vaut 3 × 0 + 5 × 2 + 2 × 4 ?', ['18', '21', '13', '48'], '3 × 0 = 0, puis 5 × 2 = 10 et 2 × 4 = 8. En tout : 18.'], ['Six boîtes contiennent chacune 5 stylos. Combien y a-t-il de stylos ?', ['30', '11', '65', '6'], '6 × 5 = 30']],
  see: [['Ce que dit le tableau', `20 élèves ont compté les livres lus cet été.${G(['Livres', 0, 1, 2, 3, 4], [['Effectif', 4, 5, 6, 3, 2]])}6 élèves ont lu 2 livres chacun.<br>Livres lus par ces 6 élèves :<br>6 × 2 = 12<br>Je multiplie donc chaque valeur par son effectif.`],
    ['Le total, puis la moyenne', `${G(['Livres', 0, 1, 2, 3, 4], [['Effectif', 4, 5, 6, 3, 2]])}Total des livres lus :<br>4 × 0 + 5 × 1 + 6 × 2 + 3 × 3 + 2 × 4 = 34<br>Je divise par l’effectif total, 20 :<br>34 ÷ 20 = 1,7<br>Ils ont lu en moyenne 1,7 livre par élève.`]],
  walk: [['Avec un diagramme en barres', 'Combien y a-t-il d’œufs en moyenne par nid ?', ['La hauteur d’une barre est l’effectif.<br>Nids : 2 + 7 + 8 + 3 = 20', 'Œufs : 2 × 2 + 7 × 3 + 8 × 4 + 3 × 5 = 72', 'Je divise : 72 ÷ 20 = 3,6<br>Il y a en moyenne 3,6 œufs par nid.'], E('Œufs par nid', 8, nests)]],
  kinds: ['a7', 'b7'], more: ['c7', 'd7', 'e7'],
  proof: [['La même somme, écrite plus vite', 'Voici cinq notes : 5 ; 5 ; 5 ; 8 ; 8.<br>Avec la liste :<br>(5 + 5 + 5 + 8 + 8) ÷ 5 = 31 ÷ 5 = 6,2<br>Avec les effectifs 3 et 2 :<br>(3 × 5 + 2 × 8) ÷ 5 = 31 ÷ 5 = 6,2<br>Additionner trois fois 5, c’est calculer 3 × 5.<br><em>Vérifié sur un exemple.</em>']],
  trap: [[`Voici les cartons reçus par une équipe à chaque match.${G(['Cartons', 0, 1, 2, 3], [['Effectif', 2, 4, 3, 1]])}Ilan calcule :<br>(0 + 1 + 2 + 3) ÷ 4 = 1,5<br>C’est faux : il oublie les effectifs.<br>Matchs : 2 + 4 + 3 + 1 = 10<br>Cartons : 2 × 0 + 4 × 1 + 3 × 2 + 1 × 3 = 13<br>Moyenne : 13 ÷ 10 = 1,3`]],
  cloze: [['Je multiplie chaque valeur par son {{a}}.', 'effectif', ['double', 'angle', 'rang'], 'Ex. : 6 élèves ont lu 2 livres : 6 × 2 = 12.'],
    ['Je divise ensuite le total par l’effectif {{a}}.', 'total', ['moyen', 'voisin', 'central'], 'Ex. : 34 livres pour 20 élèves : 34 ÷ 20 = 1,7.']],
  note: ['moyenne avec un tableau', ['<strong>Titre :</strong> Moyenne avec un tableau d’effectifs.', G(['Note', 8, 11, 15], [['Effectif', 3, 5, 2]]), 'Effectif total : 3 + 5 + 2 = [[10]].', 'Je multiplie chaque [[valeur]] par son [[effectif]] :<br>3 × 8 + 5 × 11 + 2 × 15 = 109', 'Moyenne : 109 ÷ 10 = [[10,9]].']],
  check: [[`Un gîte note le nombre de clients par chambre.${G(['Clients', 1, 2, 3], [['Effectif', 5, 2, 3]])}Quel est le nombre moyen de clients par chambre ?`, ['1,8', '2', '6', '3,3'], '5 × 1 + 2 × 2 + 3 × 3 = 18. Il y a 10 chambres : 18 ÷ 10 = 1,8.'],
    ['Un pâtissier vend 9 tartes à 20 € et une tarte à 30 €. Quel est le prix moyen d’une tarte ?', ['21 €', '25 €', '5 €', '210 €'], '9 × 20 + 30 = 210. Puis 210 ÷ 10 = 21.']]
}),
StatLesson('st8', '4e', 'Trouver une médiane', 'ranger, puis le milieu', {
  aim: 'Tu sauras trouver la médiane d’une liste de valeurs et dire ce qu’elle signifie.',
  recall: [['On range 12 ; 5 ; 9 ; 30 ; 7 du plus petit au plus grand. Quel est le 3e nombre ?', ['9', '7', '12', '5'], 'Rangés : 5 ; 7 ; 9 ; 12 ; 30. Le 3e nombre est 9.'], ['Combien vaut (14 + 19) ÷ 2 ?', ['16,5', '33', '16', '23,5'], '14 + 19 = 33, puis 33 ÷ 2 = 16,5.']],
  see: [['La valeur du milieu', 'Sept amis notent leur temps de marche, en minutes :<br>25 ; 10 ; 40 ; 15 ; 30 ; 20 ; 55<br>Je range :<br>10 ; 15 ; 20 ; <strong>25</strong> ; 30 ; 40 ; 55<br>Trois valeurs avant 25, trois valeurs après.<br>La <strong>médiane</strong> est 25 min : elle partage la série rangée en deux groupes de même effectif.'],
    ['Un nombre pair de valeurs', 'Voici six prix rangés, en euros :<br>4 ; 7 ; <strong>9</strong> ; <strong>12</strong> ; 15 ; 21<br>Il y a trois valeurs de chaque côté, sans valeur au milieu.<br>Tout nombre entre 9 et 12 partage la série en deux.<br>On choisit en général le milieu de 9 et 12 :<br>(9 + 12) ÷ 2 = 10,5<br>La médiane est 10,5 €.']],
  walk: [['Trouver et interpréter', 'Voici les températures de neuf matins, en °C :<br>13 ; 8 ; 11 ; 17 ; 9 ; 14 ; 6 ; 10 ; 15', ['Je range les valeurs :<br>6 ; 8 ; 9 ; 10 ; 11 ; 13 ; 14 ; 15 ; 17', 'Il y a 9 valeurs :<br>9 = 4 + 1 + 4<br>La médiane est la 5e valeur : 11 °C.', 'J’interprète : au moins la moitié des matins, il a fait 11 °C ou moins.', 'De même : au moins la moitié des matins, il a fait 11 °C ou plus.']]],
  kinds: ['a8', 'b8'], more: ['c8', 'd8', 'e8'],
  trap: [['Nino cherche la médiane de cette série :<br>9 ; 2 ; 14 ; 3 ; 6<br>Il répond 14, car 14 est écrit au milieu.<br>C’est faux : il a oublié de ranger les valeurs.<br>Série rangée : 2 ; 3 ; 6 ; 9 ; 14<br>La médiane est 6.']],
  cloze: [['Avant de chercher la médiane, je {{a}} les valeurs.', 'range', ['multiplie', 'additionne', 'arrondis'], 'Ex. : 8 ; 3 ; 5 devient 3 ; 5 ; 8.'],
    ['La médiane partage la série en deux groupes de même {{a}}.', 'effectif', ['somme', 'moyenne', 'signe'], 'Ex. : dans 3 ; 4 ; 7 ; 8 ; 20, il y a deux valeurs de chaque côté de 7.']],
  note: ['la médiane', ['<strong>Titre :</strong> Trouver une médiane.', 'D’abord, je [[range]] les valeurs.', 'Effectif impair : 3 ; 5 ; [[8]] ; 12 ; 19<br>La médiane est 8.', 'Effectif pair : 3 ; 5 ; 8 ; 12<br>(5 + 8) ÷ 2 = [[6,5]]<br>La médiane est 6,5.', 'Au moins la [[moitié]] des valeurs sont inférieures ou égales à la médiane.']],
  check: [['Brevet 2026. Quelle est la médiane de cette série ?<br>8 ; 19 ; 12 ; 3 ; 12 ; 25 ; 3 ; 11 ; 1', ['11', '12', '3', '25'], 'Rangées : 1 ; 3 ; 3 ; 8 ; 11 ; 12 ; 12 ; 19 ; 25. La 5e valeur est 11.'],
    ['Quels nombres partagent la série 4 ; 6 ; 8 ; 10 ; 13 ; 17 en deux groupes de trois valeurs ?', ['9', '8,5', '7', '11'], 'Il faut un nombre entre 8 et 10. En général, on choisit 9.', [0, 1]]]
}),
StatLesson('st9', '4e', 'Médiane dans un tableau', 'compter jusqu’au milieu', {
  aim: 'Tu sauras trouver une médiane à partir d’un tableau d’effectifs ou d’un diagramme en barres.',
  recall: [['Une série rangée contient 7 valeurs. Laquelle est la médiane ?', ['La 4e', 'La 3e', 'La 7e', 'La 5e'], 'Il y a 3 valeurs avant la 4e, et 3 après.'], [`Voici des notes.${G(['Note', 6, 7, 8], [['Effectif', 2, 5, 4]])}Combien d’élèves ont eu 7 ou moins ?`, ['7', '5', '11', '2'], 'On additionne : 2 + 5 = 7.']],
  see: [['Le tableau est déjà rangé', `Voici les âges de 25 judokas.${G(['Âge', 11, 12, 13, 14, 15], [['Effectif', 4, 6, 8, 5, 2]])}Les âges sont écrits dans l’ordre : 4 fois 11, puis 6 fois 12, puis 8 fois 13…<br>25 = 12 + 1 + 12<br>La médiane est la 13e valeur.`],
    ['Compter jusqu’à la 13e valeur', `${G(['Âge', 11, 12, 13, 14, 15], [['Effectif', 4, 6, 8, 5, 2]])}J’additionne les effectifs, depuis la gauche.<br>Jusqu’à 11 ans : 4<br>Jusqu’à 12 ans : 4 + 6 = 10<br>Jusqu’à 13 ans : 10 + 8 = 18<br>La 13e valeur vient après la 10e et avant la 18e : c’est 13.<br>L’âge médian est 13 ans.`]],
  walk: [['Un effectif total pair', 'Voici le nombre d’enfants de 20 familles. Quelle est la médiane ?', ['20 = 10 + 10<br>Je cherche la 10e et la 11e valeur.', 'Jusqu’à 0 : 3 familles.<br>Jusqu’à 1 : 3 + 7 = 10 familles.', 'La 10e valeur est 1, la 11e est 2.', '(1 + 2) ÷ 2 = 1,5<br>La médiane est 1,5 enfant.'], E('Enfants', 8, kids)]],
  kinds: ['a9', 'b9'], more: ['c9', 'd9', 'e9'],
  trap: [[`Voici le nombre de vélos de 15 familles.${G(['Vélos', 0, 1, 2, 3, 4], [['Effectif', 1, 8, 3, 2, 1]])}Sarah répond 2, car 2 est au milieu du tableau.<br>C’est faux : elle oublie les effectifs.<br>15 = 7 + 1 + 7 : la médiane est la 8e valeur.<br>Jusqu’à 0 : 1<br>Jusqu’à 1 : 1 + 8 = 9<br>La 8e valeur est 1. La médiane est 1.`]],
  cloze: [['Dans un tableau d’effectifs, les valeurs sont déjà {{a}}.', 'rangées', ['additionnées', 'doublées', 'arrondies'], 'Ex. : 11 ; 12 ; 13 ; 14 ; 15'],
    ['Pour 31 valeurs, la médiane est la {{a}} valeur.', '16e', ['15e', '17e', '31e'], 'Ex. : il y a 15 valeurs avant elle et 15 valeurs après.']],
  note: ['médiane dans un tableau', ['<strong>Titre :</strong> Médiane dans un tableau.', G(['Taille', 34, 36, 38, 40], [['Effectif', 6, 4, 7, 2]]), 'Effectif total : 19 = 9 + 1 + 9.', 'La médiane est la [[10e]] valeur.', 'Jusqu’à 36, je compte 6 + 4 = [[10]] valeurs.', 'La 10e valeur est [[36]] : la médiane est 36.']],
  check: [[`Voici le nombre de colis livrés chaque jour.${G(['Colis', 5, 6, 7, 8, 9], [['Effectif', 1, 2, 3, 4, 7]])}Quelle est la médiane ?`, ['8', '7', '9', '3'], 'L’effectif total est 17 : on cherche la 9e valeur. 1 + 2 + 3 = 6, puis 6 + 4 = 10. C’est 8.'],
    ['Combien vaut la médiane des notes de ce groupe ?', ['12', '13', '14', '7'], 'L’effectif total est 13 : on cherche la 7e valeur. 2 + 6 = 8, donc c’est 12.', 0, E('Note', 6, [['10', 2], ['12', 6], ['14', 1], ['16', 1], ['18', 3]])]]
}),
StatLesson('st10', '4e', 'Moyenne ou médiane ?', 'l’effet d’une valeur très grande', {
  aim: 'Tu sauras dire ce que deviennent la moyenne et la médiane quand une valeur est très différente des autres.',
  recall: [['Quelle est la moyenne de 4 ; 6 ; 11 ?', ['7', '6', '21', '7,5'], '(4 + 6 + 11) ÷ 3 = 21 ÷ 3 = 7'], ['Quelle est la médiane de 11 ; 4 ; 6 ?', ['6', '4', '7', '11'], 'Rangées : 4 ; 6 ; 11. La valeur du milieu est 6.']],
  see: [['Deux nombres pour une série', 'Cinq amis comparent leurs économies, en euros :<br>10 ; 12 ; 13 ; 15 ; 20<br>Moyenne :<br>(10 + 12 + 13 + 15 + 20) ÷ 5 = 70 ÷ 5 = 14<br>Médiane : la 3e valeur, 13.<br>Les deux nombres sont proches.'],
    ['Une valeur très grande', 'Celui qui a 20 € reçoit 50 € de plus :<br>10 ; 12 ; 13 ; 15 ; 70<br>Nouvelle moyenne : 120 ÷ 5 = 24<br>Médiane : toujours 13.<br>Une seule valeur a fait beaucoup augmenter la moyenne. La médiane n’a pas changé.']],
  walk: [['Choisir pour décrire', 'Cinq maisons coûtent, en milliers d’euros :<br>120 ; 130 ; 150 ; 160 ; 640<br>Quel nombre décrit le mieux un prix courant ?', ['Moyenne :<br>1200 ÷ 5 = 240', 'Médiane : la 3e valeur, 150.', 'Quatre maisons sur cinq coûtent moins que la moyenne : la maison à 640 la fait monter.', 'Ici, la médiane décrit mieux un prix courant.']]],
  kinds: ['a10', 'b10'], more: ['c10', 'd10', 'e10'],
  proof: [['Pourquoi cette différence ?', 'Reprenons 10 ; 12 ; 13 ; 15 ; 20. On remplace 20 par 70.<br>La somme augmente de 50, car 70 − 20 = 50.<br>La moyenne augmente donc de 10, car 50 ÷ 5 = 10.<br>La médiane dépend du rang des valeurs. 70 reste à la 5e place : la 3e valeur est toujours 13.<br><em>Vérifié sur un exemple.</em>']],
  trap: [['La moyenne d’un groupe est 10. Jade dit : « La moitié des élèves ont plus de 10. »<br>C’est faux. Voici les notes :<br>2 ; 11 ; 12 ; 12 ; 13<br>Moyenne : 50 ÷ 5 = 10<br>Quatre élèves sur cinq ont plus de 10.<br>C’est la médiane qui partage la série rangée en deux.']],
  cloze: [['Une valeur très grande change beaucoup la {{a}}, mais très peu la {{b}}.', ['moyenne', 'médiane'], ['fréquence', 'graduation'], 'Ex. : pour 1 ; 2 ; 3 puis 1 ; 2 ; 30, on obtient 2 et 2, puis 11 et 2.'],
    ['Au moins la moitié des valeurs sont inférieures ou égales à la {{a}}.', 'médiane', ['moyenne', 'fréquence', 'différence'], 'Ex. : dans 2 ; 5 ; 6 ; 9 ; 40, trois valeurs sur cinq ne dépassent pas 6.']],
  note: ['moyenne ou médiane', ['<strong>Titre :</strong> Moyenne ou médiane ?', 'Série A : 5 ; 6 ; 8 ; 9 ; 12<br>Moyenne [[8]], médiane [[8]].', 'Série B : 5 ; 6 ; 8 ; 9 ; 62<br>Moyenne [[18]], médiane [[8]].', 'Une valeur très grande change beaucoup la [[moyenne]].', 'Elle change très peu la [[médiane]].']],
  wide: true,
  check: [['On remplace la plus grande valeur d’une série, 30, par 100. La série contient 7 valeurs. Que devient la médiane ?', ['Elle ne change pas.', 'Elle augmente de 10.', 'Elle augmente de 70.', 'Elle devient égale à 100.'], 'La plus grande valeur reste au 7e rang. La médiane est toujours la 4e valeur.'],
    ['Prix des vélos d’un magasin : médiane 300 €, moyenne 450 €. Quelles affirmations sont sûres ?', ['Au moins la moitié coûtent 300 € ou moins.', 'Un vélo au moins coûte 450 € ou plus.', 'La moitié coûtent plus de 450 €.', 'Tous coûtent au moins 300 €.'], 'La médiane partage la série rangée en deux. Si tous coûtaient moins de 450 €, la moyenne serait plus petite.', [0, 1]]]
})
];
statTidy(L);
CHAPTERS.stat.course.push(...L); }
