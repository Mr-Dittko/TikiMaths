/* ===== 2 · DATA COURS « STATISTIQUES », fin : brevet de 3e (st16, st17) et fiche mémo. Données des sujets : docs/contenu/statistiques_decoupage.md. Notes : statistiques_lot4.md ===== */
{ const K = StatKit, S = (rows, hit) => FoncKit.sheet(rows, hit), HD = K._head;
const L = [
StatLesson('st16', '3e', 'Brevet : temps sur les réseaux', 'moyenne, étendue, tableur', {
  aim: 'Tu sauras résoudre un exercice de brevet : résumer une série, utiliser un tableur et justifier avec un pourcentage.',
  recall: [['Combien de minutes y a-t-il dans 2 h 15 min ?', ['135', '215', '150', '120'], '2 × 60 + 15 = 135'], ['Quelle est la moyenne de 30 ; 50 ; 100 ?', ['60', '50', '180', '70'], '30 + 50 + 100 = 180, puis 180 ÷ 3 = 60.']],
  see: [['Partie 1 : résumer', '<em>D’après le brevet 2025, Amérique du Sud, exercice 2.</em><br>Des élèves notent leur temps par jour sur les réseaux sociaux, en minutes :<br>135 ; 82 ; 104 ; 200 ; 102 ; 17 ; 143 ; 118 ; 62<br>① Je compte les valeurs : il y a 9 élèves.<br>② Leur somme est 963. Temps moyen :<br>963 ÷ 9 = 107<br>③ Étendue :<br>200 − 17 = 183<br>Le temps moyen est 107 min et l’étendue 183 min.'],
    ['Partie 2 : le tableur', `400 élèves répondent à un sondage.${S([HD, ['6e', 30, 18, 29, 13, ''], ['5e', 12, 21, 52, 35, ''], ['4e', 1, 23, 19, 37, ''], ['3e', 7, 39, 18, 46, ''], ['Total', '', 101, 118, 131, 400]], 'F2')}${K._colC}<br>① Formule en F2, à étirer :<br>=SOMME(B2:E2)<br>② Nombre manquant en B6 :<br>30 + 12 + 1 + 7 = 50`]],
  walk: [['Vrai ou faux ?', 'On revient aux 9 élèves de la partie 1.<br>« Plus de 50 % des élèves de ce groupe passent au moins 1 h 30 min par jour sur les réseaux sociaux. »', ['Je convertis :<br>1 h 30 min = 90 min', 'Je compte les durées de 90 min ou plus :<br>135 ; 104 ; 200 ; 102 ; 143 ; 118<br>Il y en a 6.', 'Je calcule la part des élèves :<br>6 ÷ 9 ≈ 0,67', 'C’est environ 67 %, donc plus de 50 %. L’affirmation est vraie.']],
    ['Un pourcentage', `Quel pourcentage des 400 élèves passe moins de 1 h 30 min par jour ?${S([HD, ['Total', 50, 101, 118, 131, 400]])}`, ['Je garde les colonnes B et C :<br>50 + 101 = 151', 'Je divise par l’effectif total :<br>151 ÷ 400 = 0,3775', 'Je conclus : 37,75 % des élèves y passent moins de 1 h 30 min.']]],
  col: true, wide: true, kinds: ['a16', 'b16'], more: ['c16', 'd16', 'e16'],
  trap: [['Cinq temps, en minutes :<br>75 ; 90 ; 110 ; 135 ; 140<br>Combien durent au moins 1 h 30 min ?<br>Tom convertit 1 h 30 min en 130 min. Il en compte 2.<br>C’est faux : une heure compte 60 minutes.<br>60 + 30 = 90<br>Au moins 90 min : 90 ; 110 ; 135 ; 140. Il y en a 4.']],
  cloze: [['« Au moins 90 min » veut dire : 90 min ou {{a}}.', 'plus', ['moins', 'presque', 'rien'], 'Ex. : 90 ; 104 et 143 conviennent, pas 82.'],
    ['Pour calculer un pourcentage, je divise par l’effectif {{a}}.', 'total', ['moyen', 'médian', 'voisin'], 'Ex. : 18 élèves sur 40, donc 18 ÷ 40 = 0,45 = 45 %.']],
  note: ['brevet, une série et un tableur', ['<strong>Titre :</strong> Brevet : une enquête.', 'Je convertis : 1 h 30 min = [[90]] min.', '« Au moins 90 » : 90 est [[compté]].', 'Part : 6 ÷ 9 ≈ 0,67, soit environ [[67 %]].', 'Total au tableur : [[=SOMME(B2:E2)]]', 'Je conclus par une [[phrase]].']],
  check: [['8 élèves sur 25 lisent au moins 1 h par jour. Quel pourcentage est-ce ?', ['32 %', '8 %', '68 %', '25 %'], '8 ÷ 25 = 0,32 = 32 %'],
    ['Quelles durées sont d’au moins 1 h 45 min ?', ['105 min', '120 min', '100 min', '1 h 30 min'], '1 h 45 min = 60 + 45 = 105 min. La durée 105 min compte aussi.', [0, 1]]]
}),
StatLesson('st17', '3e', 'Brevet : températures', 'moyenne, médiane, étendue', {
  aim: 'Tu sauras calculer et interpréter la moyenne, la médiane et l’étendue dans un exercice de brevet.',
  recall: [['Quelle est la médiane de 14 ; 9 ; 21 ; 17 ; 11 ?', ['14', '21', '14,4', '12'], 'On range : 9 ; 11 ; 14 ; 17 ; 21. Il y a deux valeurs avant 14 et deux après.'], ['Quel est l’arrondi de 18,62 à l’unité ?', ['19', '18', '18,6', '20'], 'Le chiffre des dixièmes est 6 : on arrondit à 19.']],
  see: [['Questions 1 et 2 : la moyenne', '<em>D’après le brevet 2024, Polynésie, exercice 2.</em><br>Températures maximales à Strasbourg le 25 juin, de 2010 à 2018, en °C :<br>29 ; 23,1 ; 22,6 ; 17,4 ; 23,4 ; 25,7 ; 25,2 ; 26 ; 24<br>Dans un tableur, elles vont de B2 à J2.<br>① Formule de la moyenne :<br>=MOYENNE(B2:J2)<br>② La somme est 216,4 :<br>216,4 ÷ 9 ≈ 24,04<br>Au degré près, la moyenne est 24 °C.'],
    ['Question 3 : la médiane', 'Je range les températures :<br>17,4 ; 22,6 ; 23,1 ; 23,4 ; <strong>24</strong> ; 25,2 ; 25,7 ; 26 ; 29<br>Il y a 9 valeurs : la médiane est la 5e, 24 °C.<br>J’interprète par une phrase :<br>au moins la moitié des années, la température maximale du 25 juin était de 24 °C ou moins.']],
  walk: [['Question 4 : une année de plus', 'On ajoute la température de 2019. L’étendue devient 18,5 °C. Quelle est cette température ?', ['Étendue de 2010 à 2018 :<br>29 − 17,4 = 11,6<br>Elle augmente : la température de 2019 est donc la plus haute ou la plus basse.', 'Si c’est la plus haute :<br>17,4 + 18,5 = 35,9', 'Si c’est la plus basse :<br>29 − 18,5 = 10,5<br>C’est trop froid pour la température maximale d’un jour de juin.', 'Je conclus : en 2019, il a fait 35,9 °C.']]],
  col: true, wide: true, kinds: ['a17', 'b17'], more: ['c17', 'd17', 'e17'],
  trap: [['À Strasbourg, la médiane est 24 °C. Noé conclut : « Il a fait 24 °C presque chaque année. »<br>C’est faux : 24 n’apparaît qu’une fois dans la série.<br>La médiane partage la série rangée en deux : autant de valeurs avant qu’après.<br>Elle ne dit pas quelle valeur revient le plus souvent.']],
  cloze: [['Arrondir « au degré près », c’est arrondir à l’{{a}}.', 'unité', ['étendue', 'effectif', 'extrême'], 'Ex. : 21,7 °C donne 22 °C.'],
    ['J’ai deux réponses possibles : je garde celle qui est {{a}}.', 'réaliste', ['négative', 'décimale', 'pratique'], 'Ex. : 10,5 °C au plus chaud d’un jour de juin, c’est trop froid.']],
  note: ['brevet, une série de températures', ['<strong>Titre :</strong> Brevet : des températures.', '19,4 ; 21 ; 22,8 ; 26 ; 30,3 (en °C)', 'Moyenne : 119,5 ÷ 5 = 23,9, soit [[24]] °C au degré près.', 'Médiane : [[22,8]] °C. Au moins la moitié des valeurs sont de 22,8 °C ou [[moins]].', 'Étendue : 30,3 − 19,4 = [[10,9]]']],
  check: [['La plus petite valeur d’une série est 12,5. L’étendue est 25. Quelle est la plus grande valeur ?', ['37,5', '12,5', '25', '50'], '12,5 + 25 = 37,5'],
    ['Les nombres 8 ; 3 ; 12 ; 5 ; 9 vont de B2 à F2. Qu’affiche =MEDIANE(B2:F2) ?', ['8', '12', '7,4', '9'], 'Le tableur range : 3 ; 5 ; 8 ; 9 ; 12. La valeur du milieu est 8.']]
}),
{ id: 'stm', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e et 5e', parts: [
    { lid: 'st1', html: '• Barres : je cherche combien vaut un intervalle, puis je lis la hauteur.' },
    { lid: 'st2', html: '• Diagramme circulaire : un demi-disque représente 50 %, un quart de disque 25 %.' },
    { lid: 'st3', html: '• Effectif d’une valeur : le nombre de fois où elle apparaît.' },
    { lid: 'st4', html: '• Fréquence : je divise l’effectif de la valeur par l’effectif total.' },
    { lid: 'st5', html: '• Moyenne : je divise la somme des valeurs par leur nombre.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'st6', html: '• Diagramme circulaire : 100 % correspond à 360°, donc 10 % à 36°.' },
    { lid: 'st7', html: '• Moyenne d’un tableau : je multiplie chaque valeur par son effectif, j’additionne, je divise par l’effectif total.' },
    { lid: 'st8', html: '• Médiane : je range, puis je prends la valeur du milieu. Effectif pair : le milieu des deux valeurs centrales.' },
    { lid: 'st9', html: '• Médiane d’un tableau : je compte les effectifs jusqu’au milieu.' },
    { lid: 'st10', html: '• Une valeur très grande change la moyenne, presque pas la médiane.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
    { lid: 'st11', html: '• Étendue : plus grande valeur moins plus petite valeur.' },
    { lid: 'st12', html: '• À moyennes égales, la plus petite étendue donne la série la plus régulière.' },
    { lid: 'st13', html: `• Classe ${K.cl(20, 30)} : 20 est compris, 30 ne l’est pas.` },
    { lid: 'st14', html: '• Tableur : =SOMME(B2:F2), =MOYENNE(B2:F2), =MEDIANE(B2:F2).' },
    { lid: 'st15', html: '• 12 valeurs rangées : Q1 est la 3e, Q3 est la 9e.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — brevet', parts: [
    { lid: 'st16', html: '• « Au moins 1 h 30 » : 90 min ou plus. Pour un pourcentage, je divise par l’effectif total.' },
    { lid: 'st17', html: '• J’interprète par une phrase, et je garde une réponse réaliste.' }] }
] }
];
statTidy(L);
CHAPTERS.stat.course.push(...L); }
