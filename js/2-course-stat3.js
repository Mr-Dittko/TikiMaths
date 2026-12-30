/* ===== 2 · DATA COURS « STATISTIQUES », 3e : st11 à st15 (st15 facultative). Gabarit : 2-course-stat.js. Notes : docs/contenu/statistiques_lot3.md ===== */
{ const K = StatKit, G = (h, r) => K.grid(h, r), I = (a, b) => K.cl(a, b), S = (rows, hit) => FoncKit.sheet(rows, hit), H = (xl, from, w, vals, ymax, o) => K.hist({ xl, from, w, vals, ymax, ...o }), X = (q, to, o) => K.boxes({ from: 0, to, my: to / 20, ls: to / 4, items: [['', q]], ...o });
  const call = [4, 7, 5, 3, 1], rain = [['Jour', 'lun.', 'mar.', 'mer.', 'jeu.'], ['Pains', 42, 35, 51, 48]], swim = [28, 30, 31, 33, 34, 36, 37, 40, 41, 43, 46, 52], sw = [28, 31, 36.5, 41, 52];
CHAPTERS.stat.programme = CHAPTERS.stat.programme.trim() + ' Niveau 3e : étendue, comparaison de séries, histogramme, tableur. Sources : programme de cycle 4, 2020, et attendus de fin de 3e (Éduscol, 2019). Les quartiles, du programme de 2026, sont facultatifs.';
const L = [
StatLesson('st11', '3e', 'Calculer une étendue', 'l’écart entre les extrêmes', {
  aim: 'Tu sauras calculer l’étendue d’une série et dire ce qu’elle signifie.',
  recall: [['Quelle est la plus petite de ces températures : −3 °C ; 2 °C ; −7 °C ; 5 °C ?', ['−7 °C', '−3 °C', '2 °C', '5 °C'], '−7 est le plus à gauche sur une droite graduée.'], ['Combien vaut 6 − (−4) ?', ['10', '2', '−10', '−2'], 'Soustraire −4, c’est ajouter 4 : 6 + 4 = 10.']],
  see: [['Mesurer un écart', 'Une guide note la durée de six randonnées, en minutes :<br>95 ; 140 ; 80 ; 210 ; 120 ; 155<br>La plus longue dure 210 min, la plus courte 80 min.<br>210 − 80 = 130<br>L’<strong>étendue</strong> est 130 min : c’est la plus grande valeur moins la plus petite.'],
    ['Ce qu’elle signifie', 'Entre la plus courte et la plus longue randonnée, il y a 130 min d’écart.<br>Si l’étendue est petite, toutes les valeurs sont proches les unes des autres.<br>Si elle est grande, au moins deux valeurs sont très éloignées.']],
  walk: [['Avec un tableau', `Une ludothèque note l’âge de ses visiteurs. Quelle est l’étendue ?${G(['Âge', 6, 7, 9, 12, 15], [['Effectif', 8, 12, 4, 3, 1]])}`, ['Les valeurs sont les âges, sur la première ligne.', 'Le plus grand âge est 15 ans. Le plus petit est 6 ans.', 'Je soustrais :<br>15 − 6 = 9<br>L’étendue est 9 ans.', 'Les effectifs ne servent pas pour l’étendue.']]],
  kinds: ['a11', 'b11'], more: ['c11', 'd11', 'e11'],
  proof: [['Toutes les valeurs augmentent', 'On note M la plus grande valeur et m la plus petite.<br>L’étendue est M − m.<br>On ajoute 5 à chaque valeur. Nouvelle étendue :<br>(M + 5) − (m + 5)<br>= M + 5 − m − 5<br>= M − m<br>L’étendue ne change pas.<br><em>Démontré avec le calcul littéral.</em>']],
  trap: [['Voici les prix de cinq lampes, en euros :<br>12 ; 25 ; 18 ; 9 ; 15<br>Yanis soustrait le premier et le dernier nombre : 15 − 12 = 3<br>C’est faux : il faut chercher la plus grande et la plus petite valeur.<br>25 − 9 = 16<br>L’étendue est 16 €.']],
  cloze: [['L’étendue est la {{a}} entre la plus grande et la plus petite valeur.', 'différence', ['somme', 'moyenne', 'médiane'], 'Ex. : pour 4 ; 9 ; 20, l’étendue est 16.'],
    ['Pour l’étendue d’un tableau, je lis les valeurs, pas les {{a}}.', 'effectifs', ['colonnes', 'nombres', 'unités'], 'Ex. : âges de 6 à 15 ans, donc 15 − 6 = 9.']],
  note: ['l’étendue', ['<strong>Titre :</strong> Calculer une étendue.', 'Étendue : plus [[grande]] valeur moins plus [[petite]] valeur.', 'Masses, en kg : 14 ; 9 ; 22 ; 17<br>22 − 9 = [[13]]', 'L’étendue est 13 kg : c’est l’[[écart]] entre le plus lourd et le plus léger.']],
  check: [['Températures d’une nuit, en °C : 3 ; −2 ; 0 ; −6 ; 1. Quelle est l’étendue ?', ['9 °C', '3 °C', '2 °C', '−9 °C'], '3 − (−6) = 3 + 6 = 9'],
    [`Voici la durée des appels reçus.${G(['Minutes', 2, 5, 8, 11], [['Effectif', 14, 6, 9, 1]])}Quelle est l’étendue ?`, ['9 min', '13 min', '11 min', '4 min'], 'Les durées vont de 2 à 11 min : 11 − 2 = 9.']]
}),
StatLesson('st12', '3e', 'Comparer deux séries', 'moyenne et étendue', {
  aim: 'Tu sauras comparer deux séries avec leur moyenne et leur étendue, puis conclure par une phrase.',
  recall: [['Quelle est la moyenne de 11 ; 13 ; 18 ?', ['14', '13', '42', '7'], '(11 + 13 + 18) ÷ 3 = 42 ÷ 3 = 14'], ['Quelle est l’étendue de 11 ; 13 ; 18 ?', ['7', '14', '5', '18'], '18 − 11 = 7']],
  see: [['Même moyenne', 'Deux tireuses à l’arc comparent leurs cinq scores.<br>Lou : 12 ; 14 ; 13 ; 15 ; 11<br>Maé : 5 ; 20 ; 13 ; 9 ; 18<br>Lou : 65 ÷ 5 = 13<br>Maé : 65 ÷ 5 = 13<br>La moyenne ne permet pas de les départager.'],
    ['Étendues différentes', 'Lou : 15 − 11 = 4<br>Maé : 20 − 5 = 15<br>L’étendue de Lou est plus petite : ses scores sont plus proches les uns des autres.<br>On dit que Lou est plus <strong>régulière</strong>.']],
  walk: [['Conclure par des phrases', `Deux serres font pousser des tomates. Voici les masses récoltées par plant, en kg.${G(['', 'Moyenne', 'Étendue'], [['Serre A', 4.2, 1.5], ['Serre B', 3.6, 3.8]])}`, ['Je compare les moyennes :<br>4,2 > 3,6', 'En moyenne, un plant de la serre A donne plus de tomates.', 'Je compare les étendues :<br>1,5 < 3,8', 'Les récoltes sont plus régulières dans la serre A.']]],
  kinds: ['a12', 'b12'], more: ['c12', 'd12', 'e12'],
  trap: [['Deux bus ont chacun un retard moyen de 6 min. Tom dit : « C’est pareil. »<br>Bus 1 : 5 ; 6 ; 7 ; 6 ; 6<br>Bus 2 : 0 ; 0 ; 1 ; 14 ; 15<br>C’est faux : les moyennes sont égales, mais pas les étendues.<br>Bus 1 : 7 − 5 = 2<br>Bus 2 : 15 − 0 = 15<br>Le retard du bus 2 est bien plus irrégulier.']],
  cloze: [['À moyennes égales, la série la plus régulière a la plus petite {{a}}.', 'étendue', ['médiane', 'valeur', 'somme'], 'Ex. : 9 ; 10 ; 11 est plus régulière que 2 ; 10 ; 18.'],
    ['Deux séries de même moyenne peuvent être très {{a}}.', 'différentes', ['égales', 'multiples', 'entières'], 'Ex. : 10 ; 10 ; 10 et 0 ; 10 ; 20']],
  note: ['comparer deux séries', ['<strong>Titre :</strong> Comparer deux séries.', 'Ana : 8 ; 9 ; 10. Moyenne [[9]], étendue [[2]].', 'Noé : 3 ; 9 ; 15. Moyenne [[9]], étendue [[12]].', 'Les moyennes sont égales.', 'Ana a la plus petite étendue : elle est la plus [[régulière]].']],
  wide: true,
  check: [['Sam et Zoé ont la même moyenne. L’étendue des notes de Sam est 3, celle de Zoé est 11. Qui a les notes les plus régulières ?', ['Sam', 'Zoé', 'Aucun des deux', 'On ne peut pas savoir'], 'La plus petite étendue est celle de Sam : ses notes sont proches les unes des autres.'],
    ['Équipe A : moyenne 52 points, étendue 30. Équipe B : moyenne 47 points, étendue 8. Quelles affirmations sont justes ?', ['En moyenne, A marque plus de points.', 'L’équipe B est plus régulière.', 'A marque toujours plus que B.', 'B a marqué 47 points à chaque match.'], '52 > 47 pour les moyennes. 8 < 30 pour les étendues.', [0, 1]]]
}),
StatLesson('st13', '3e', 'Lire et tracer un histogramme', 'des classes, des rectangles collés', {
  aim: 'Tu sauras ranger des données dans des classes, puis lire et tracer un histogramme.',
  recall: [['Quel nombre x vérifie à la fois x ≥ 20 et x < 30 ?', ['20', '30', '19', '35'], '20 ≥ 20 est vrai, mais 30 < 30 est faux.'], ['18 élèves sur 25 : quel pourcentage est-ce ?', ['72 %', '18 %', '7 %', '43 %'], '18 ÷ 25 = 0,72 = 72 %']],
  see: [['Des classes', `20 appels ont été chronométrés, en minutes. On les regroupe par <strong>classes</strong>.${G(['Durée', 'Effectif'], call.slice(0, 5).map((e, i) => [I(5 * i, 5 * i + 5), e]))}La classe ${I(5, 10)} contient les durées à partir de 5 et plus petites que 10.<br>5 est compris, 10 ne l’est pas.`],
    ['L’histogramme', 'Chaque classe devient un rectangle.<br>Ici, toutes les classes ont la même largeur : la hauteur est l’effectif.<br>Les rectangles se touchent, car les durées se suivent sur l’axe.', H('Durée (min)', 0, 5, call, 8)]],
  walk: [['Tracer un histogramme', `Voici les tailles de 10 plants, en cm :<br>12 ; 20 ; 27 ; 31 ; 24 ; 38 ; 20 ; 15 ; 30 ; 26`, [`Je choisis des classes de même largeur : ${I(10, 20)}, ${I(20, 30)} et ${I(30, 40)}.`, 'Je compte. 20 va dans la 2e classe, 30 va dans la 3e.<br>Effectifs : 2 ; 5 ; 3', 'Je contrôle : 2 + 5 + 3 = 10.', 'Je gradue l’axe, puis je trace des rectangles collés de hauteurs 2, 5 et 3.']],
    ['Lire un histogramme', 'Quel pourcentage des plants mesure moins de 30 cm ?', ['Je garde les rectangles situés avant 30 :<br>2 + 5 = 7 plants', 'L’effectif total est 10 :<br>7 ÷ 10 = 0,7 = 70 %'], H('Taille (cm)', 10, 10, [2, 5, 3], 6)]],
  kinds: ['a13', 'b13'], more: ['c13', 'd13', 'e13'],
  trap: [[`On range des âges dans les classes ${I(18, 22)} et ${I(22, 26)}. Inès a 22 ans.<br>Malik la compte dans ${I(18, 22)}.<br>C’est faux : le crochet tourné vers l’extérieur exclut 22.<br>On la compte dans ${I(22, 26)}.<br>Ainsi, chaque personne est comptée une seule fois.`]],
  cloze: [['Sur un histogramme, les rectangles sont {{a}}.', 'collés', ['inclinés', 'séparés', 'égaux'], 'Ex. : la classe de 5 à 10 touche celle de 10 à 15.'],
    [`Dans la classe ${I(40, 50)}, le nombre {{a}} n’est pas compris.`, '50', ['40', '45', '49'], 'Ex. : on le compte dans la classe suivante.']],
  note: ['l’histogramme', ['<strong>Titre :</strong> Lire et tracer un histogramme.', `Classe ${I(20, 40)} : [[20]] est compris, [[40]] n’est pas compris.`, 'Classes de même largeur : la hauteur est l’[[effectif]].', 'Les rectangles sont [[collés]].', 'Avant 40 : 3 + 6 = 9'], H('Âge (ans)', 0, 20, [3, 6, 4], 6)],
  check: [['Combien de colis pèsent 4 kg ou plus ?', ['7', '5', '12', '9'], 'On garde les deux derniers rectangles : 5 + 2 = 7.', 0, H('Masse (kg)', 0, 2, [3, 9, 5, 2], 10)],
    ['On utilise des classes de largeur 10. Quelles durées, en min, sont dans la classe de 30 à 40 ?', ['30', '39', '40', '29'], `La classe ${I(30, 40)} contient 30, mais pas 40.`, [0, 1]]]
}),
StatLesson('st14', '3e', 'Statistiques au tableur', 'SOMME, MOYENNE, MAX et MIN', {
  aim: 'Tu sauras choisir la formule qui calcule un total, une moyenne ou une étendue dans un tableur.',
  recall: [['Dans un tableur, quelle est l’adresse de la cellule située colonne D, ligne 2 ?', ['D2', '2D', 'B4', 'D'], 'On écrit la lettre de la colonne, puis le numéro de la ligne.'], ['Par quel signe commence une formule de tableur ?', ['=', '+', '*', ':'], 'Sans le signe =, le tableur affiche le texte saisi.']],
  see: [['Une plage de cellules', `Un boulanger note ses ventes.${S(rain)}Les quatre nombres vont de B2 à E2.<br>On écrit cette <strong>plage</strong> : B2:E2<br>Les deux points veulent dire « jusqu’à ».`],
    ['Total et moyenne', `${S(rain)}Pour le total, je saisis :<br><strong>=SOMME(B2:E2)</strong><br>Le tableur affiche 176.<br>Pour la moyenne, je saisis :<br><strong>=MOYENNE(B2:E2)</strong><br>Le tableur affiche 44, car 176 ÷ 4 = 44.`],
    ['Médiane et étendue', `${S(rain)}<strong>=MEDIANE(B2:E2)</strong> affiche 45.<br>MAX donne la plus grande valeur, MIN la plus petite.<br>Pour l’étendue, je saisis :<br><strong>=MAX(B2:E2)-MIN(B2:E2)</strong><br>Le tableur affiche 16, car 51 − 35 = 16.`]],
  walk: [['Étirer une formule', `Une course compte deux étapes. On veut le total de chaque équipe.${S([['', 'Ét. 1', 'Ét. 2', 'Total'], ['Bleus', 34, 29, ''], ['Verts', 31, 38, ''], ['Roses', 27, 33, '']], 'D2')}`, ['Dans D2, je saisis =SOMME(B2:C2).<br>Le tableur affiche 63.', 'J’étire la formule vers le bas. Le numéro de la ligne change.', 'D3 contient =SOMME(B3:C3) et affiche 69.', 'D4 contient =SOMME(B4:C4) et affiche 60.']]],
  col: true, kinds: ['a14', 'b14'], more: ['c14', 'd14', 'e14'],
  trap: [[`Lina veut la moyenne des trois nombres. Elle saisit =MOYENNE(B2:E2).${S([['', 'J1', 'J2', 'J3', 'Total'], ['Km', 12, 18, 15, 45]], 'E2')}C’est faux : E2 contient le total. Le tableur affiche 22,5.<br>Il faut s’arrêter à D2 :<br>=MOYENNE(B2:D2)<br>Le tableur affiche 15.`]],
  cloze: [['La plage B2:F2 contient {{a}} cellules.', '5', ['2', '4', '6'], 'Ex. : la plage B2:D2 contient B2, C2 et D2.'],
    ['Pour calculer un total, j’utilise la fonction {{a}}.', 'SOMME', ['MOYENNE', 'MAX', 'MIN'], 'Ex. : pour 7, 8 et 9, elle affiche 24.']],
  note: ['statistiques au tableur', ['<strong>Titre :</strong> Statistiques au tableur.', 'Les nombres vont de B2 à F2.', 'Total : [[=SOMME(B2:F2)]]', 'Moyenne : [[=MOYENNE(B2:F2)]]', 'Étendue :<br>[[=MAX(B2:F2)-MIN(B2:F2)]]', 'Une formule commence par le signe [[=]].']],
  wide: true,
  check: [[`Quelle formule donne la masse moyenne ?${S([['', 'Colis 1', 'Colis 2', 'Colis 3'], ['kg', 8, 5, 11]])}`, ['=MOYENNE(B2:D2)', 'MOYENNE(B2:D2)', '=MOYENNE(B1:D1)', '=SOMME(B2:D2)'], 'La formule commence par =. Les masses sont dans la ligne 2.'],
    ['Les nombres sont en B2, C2, D2 et E2. Quelles formules calculent leur moyenne ?', ['=MOYENNE(B2:E2)', '=SOMME(B2:E2)/4', '=SOMME(B2:E2)', '=MOYENNE(B2;E2)'], 'Le signe / veut dire « divisé par ». Avec un point-virgule, le tableur n’utilise que B2 et E2.', [0, 1]]]
}),
StatLesson('st15', '3e', 'Quartiles, boîte à moustaches (facultatif)', 'partager une série en quatre', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2028.<br>Tu sauras trouver les quartiles d’une série et lire une boîte à moustaches.',
  recall: [['Combien vaut un quart de 12 ?', ['3', '4', '6', '8'], '12 ÷ 4 = 3'], ['Quelle est la médiane de 3 ; 5 ; 9 ; 10 ; 16 ?', ['9', '13', '8,6', '5'], 'Il y a deux valeurs avant 9 et deux valeurs après.']],
  see: [['Les quartiles', `Voici 12 temps de natation rangés, en secondes :<br>${swim.map((v, i) => (i === 2 || i === 8 ? `<strong>${v}</strong>` : v)).join(' ; ')}<br>Le <strong>premier quartile</strong> Q1 est la plus petite valeur telle qu’au moins un quart des valeurs soient inférieures ou égales à elle.<br>12 ÷ 4 = 3 : c’est la 3e valeur, 31.<br>Pour le <strong>troisième quartile</strong> Q3, on prend trois quarts :<br>3 × 3 = 9 : c’est la 9e valeur, 41.`],
    ['La boîte à moustaches', 'Elle montre cinq nombres :<br>① la plus petite valeur, 28 ;<br>② Q1, 31 : bord gauche de la boîte ;<br>③ la médiane, 36,5 : trait dans la boîte ;<br>④ Q3, 41 : bord droit ;<br>⑤ la plus grande valeur, 52.', K.boxes({ from: 20, to: 60, my: 1, ls: 10, items: [['', sw]] })]],
  walk: [['Un effectif non multiple de 4', 'Voici 10 notes rangées :<br>6 ; 7 ; 9 ; 10 ; 11 ; 12 ; 14 ; 15 ; 17 ; 19', ['Pour Q1 :<br>10 ÷ 4 = 2,5<br>Deux valeurs ne suffisent pas. Je prends la 3e.<br>Q1 vaut 9.', 'Pour Q3 :<br>3 × 10 ÷ 4 = 7,5<br>Je prends la 8e.<br>Q3 vaut 15.', 'Médiane :<br>(11 + 12) ÷ 2 = 11,5', 'Entre 9 et 15, on trouve au moins la moitié des notes.']]],
  kinds: ['a15', 'b15'], more: ['c15', 'd15', 'e15'],
  trap: [['Voici les âges de 40 membres d’un club. Éva dit : « La partie de droite est la plus longue, elle contient plus de personnes. »<br>C’est faux : chaque partie contient environ un quart des membres.<br>Une partie longue veut dire que les âges y sont plus dispersés.', X([10, 16, 20, 26, 58], 60, { my: 2, ls: 10 })]],
  cloze: [['Au moins {{a}} des valeurs sont inférieures ou égales au premier quartile.', 'un quart', ['la moitié', 'trois quarts', 'les deux tiers'], 'Ex. : pour 12 valeurs, c’est la 3e valeur de la série rangée.'],
    ['Le trait tracé dans la boîte indique la {{a}}.', 'médiane', ['moyenne', 'somme', 'fréquence'], 'Ex. : autant de valeurs avant qu’après.']],
  note: ['quartiles et boîte', ['<strong>Titre :</strong> Quartiles et boîte à moustaches.', '8 valeurs rangées :<br>5 ; 8 ; 10 ; 12 ; 14 ; 15 ; 18 ; 20', '8 ÷ 4 = 2, donc Q1 est la 2e valeur : [[8]].', '3 × 2 = 6, donc Q3 est la 6e valeur : [[15]].', 'La médiane est [[13]].'], X([5, 8, 13, 15, 20], 20, {})],
  check: [['Une série rangée contient 20 valeurs. Laquelle est le premier quartile ?', ['La 5e', 'La 4e', 'La 15e', 'La 10e'], '20 ÷ 4 = 5'],
    ['Que vaut le troisième quartile ?', ['14', '6', '10', '18'], 'Q3 est le bord droit de la boîte.', 0, X([2, 6, 10, 14, 18], 20, {})]]
})
];
statTidy(L);
CHAPTERS.stat.course.push(...L); }
