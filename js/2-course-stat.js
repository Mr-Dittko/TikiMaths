/* ===== 2 · DATA COURS « STATISTIQUES » : 6e (st1, st2) et 5e (st3 à st5). Notes : docs/contenu/statistiques_lot1.md ===== */
// Même gabarit que les autres chapitres (voir 2-course-fonc.js) : `see`, `walk`, `proof`, `trap` = listes d'écrans ; `more` : modèles ajoutés à la série ; `write` : réponse à écrire ; `wide` : choix longs, une colonne ; `col` : une colonne dans « À toi » (formules)
const StatLesson = (id, level, title, goal, d) => { const L = FoncLesson(id, level, title, goal, d); for (const p of L.pages) if (p.t === 'try') for (const k of ['spec', 'serie']) if (p[k]) p[k] = { stat: p[k].fonc }; if (d.col) L.pages.forEach(p => { if (p.t === 'try') p.grid = false; }); return L; };
const statTidy = list => Later.tidy(list, statRaw); const statRaw = list => { foncTidy(list); const T = s => StatKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => { on(q, ['p', 'e']); q.c = q.c.map(t => FoncKit.tight(T(t))); }); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
{ const K = StatKit, G = (h, r) => K.grid(h, r), B = (xl, yl, ys, my, ymax, items, o) => K.bars({ xl, yl, ys, my, ymax, items, ...o });
  const DAYS = ['lun.', 'mar.', 'jeu.', 'ven.', 'sam.'], books = o => B('Jour', 'Livres empruntés', 20, 5, 80, DAYS.map((d, i) => [d, [35, 20, 55, 40, 70][i]]), o);
  const shoes = [37, 38, 36, 38, 39, 38, 37, 40, 38, 36, 39, 38], mc = l => B('Boîte', 'Billes', 2, 1, 8, l.map((v, i) => ['ABCD'[i], v]));
CHAPTERS.stat.programme = 'Niveau 6e : lire un tableau, un diagramme en barres, un diagramme circulaire. Source : programme de cycle 3, 2025. Niveau 5e : effectif, fréquence, moyenne. Source : programme de cycle 4, 2026.';
CHAPTERS.stat.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un exemple, puis à toi.';
CHAPTERS.stat.course = [
StatLesson('st1', '6e', 'Lire un tableau, un diagramme en barres', 'trouver une valeur', {
  aim: 'Tu sauras lire un nombre dans un tableau et sur un diagramme en barres, puis comparer deux barres.',
  recall: [['Un axe est gradué ainsi : 0 ; 10 ; 20 ; 30. Quel nombre se lit au milieu, entre 20 et 30 ?', ['25', '21', '15', '50'], 'Le milieu de 20 et 30 est 25.'], ['On partage 20 en 4 parts égales. Combien vaut une part ?', ['5', '4', '16', '10'], '20 ÷ 4 = 5']],
  see: [['Lire un tableau', `Une bibliothèque compte ses prêts.${G(['', 'BD', 'Roman', 'Album'], [['Samedi', 24, 15, 31], ['Dimanche', 18, 27, 9]])}Combien de romans ont été prêtés le dimanche ?<br>① Je suis la ligne « Dimanche ».<br>② Je m’arrête dans la colonne « Roman ».<br>③ Je lis : 27.`],
    ['Lire l’axe gradué', 'Ce diagramme donne les livres empruntés chaque jour.<br>De 0 à 20, il y a 4 intervalles égaux :<br>20 ÷ 4 = 5<br>Un intervalle vaut donc 5 livres.', books()],
    ['Lire une barre', 'Combien de livres ont été empruntés le jeudi ?<br>Je pars du sommet de la barre et je rejoins l’axe.<br>Je lis 40, puis 3 intervalles de plus :<br>40 + 3 × 5 = 55', books({ guide: 2 })]],
  walk: [['Comparer deux barres', 'Combien de pains de plus a-t-on vendus le samedi que le mardi ?', ['De 0 à 40, il y a 2 intervalles. Un intervalle vaut 40 ÷ 2 = 20 pains.', 'Je lis la barre du samedi : 180 pains.', 'Je lis la barre du mardi : 100 pains.', 'Je soustrais :<br>180 − 100 = 80<br>On a vendu 80 pains de plus.'], B('Jour', 'Pains vendus', 40, 20, 200, [['mar.', 100], ['mer.', 120], ['ven.', 140], ['sam.', 180]])]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1', 'e1'],
  trap: [['Combien de billets a-t-on vendus en mars ? Lou voit la barre dépasser 50 d’un intervalle. Elle répond 51.<br>C’est faux : un intervalle ne vaut pas toujours 1.<br>Ici, il vaut 50 ÷ 2 = 25.<br>On a vendu 75 billets.', B('Mois', 'Billets vendus', 50, 25, 150, [['janv.', 100], ['févr.', 125], ['mars', 75], ['avril', 50]], { guide: 2 })]],
  cloze: [['Avant de lire une barre, je cherche combien vaut un {{a}} de l’axe.', 'intervalle', ['objet', 'angle', 'élève'], 'Ex. : 4 parts égales de 0 à 40, donc 10 chacune.'],
    ['Dans un tableau, je lis le nombre au croisement d’une {{a}} et d’une {{b}}.', ['ligne', 'colonne'], ['barre', 'page'], 'Ex. : samedi et BD donnent 24.']],
  note: ['lire un tableau, un diagramme', ['<strong>Titre :</strong> Lire un tableau, un diagramme en barres.', 'Dans un tableau, je croise une [[ligne]] et une [[colonne]].', 'Sur ce diagramme, un intervalle vaut 20 ÷ 4 = [[5]] livres.', 'Le jeudi, la barre s’arrête à 55 : on a emprunté 55 livres.'], books({ guide: 2 })],
  check: [['Combien de kilos de tomates a-t-on récoltés en août ?', ['350', '301', '400', '300'], 'Un intervalle vaut 100 ÷ 2 = 50. La barre s’arrête à 350.', 0, B('Mois', 'Tomates (kg)', 100, 50, 500, [['juin', 150], ['juil.', 400], ['août', 350], ['sept.', 200]])],
    ['Quels jours y a-t-il eu plus de 12 appels ?', ['Lundi', 'Jeudi', 'Mardi', 'Mercredi'], 'Un intervalle vaut 8 ÷ 4 = 2. Lundi : 14 appels. Mardi : 10. Mercredi : 12. Jeudi : 18.', [0, 1], B('Jour', 'Appels', 8, 2, 24, [['lundi', 14], ['mardi', 10], ['merc.', 12], ['jeudi', 18]])]]
}),
StatLesson('st2', '6e', 'Lire un diagramme circulaire', 'la moitié, un quart', {
  aim: 'Tu sauras lire la part de chaque réponse sur un disque, puis trouver le pourcentage ou le nombre de personnes.',
  recall: [['Quel pourcentage représente la moitié ?', ['50 %', '2 %', '25 %', '20 %'], 'Le tout est 100 %. La moitié de 100 est 50.'], ['Combien vaut un quart de 36 ?', ['9', '12', '18', '4'], '36 ÷ 4 = 9']],
  see: [['Le disque entier', 'On a interrogé 20 élèves sur leur sport préféré.<br>Le disque représente toutes les réponses, soit 100 %.<br>Plus la part est grande, plus la réponse a été choisie.', K.pie([['Foot', 50], ['Danse', 25], ['Judo', 15], ['Natation', 10]])],
    ['Deux parts à reconnaître', '« Foot » occupe un <strong>demi-disque</strong> : c’est la moitié des réponses, soit 50 %.<br>« Danse » occupe un <strong>quart de disque</strong> : 100 ÷ 4 = 25, soit 25 %.', K.pie([['Foot', 50], ['Danse', 25], ['Judo', 15], ['Natation', 10]])]],
  walk: [['Du disque au nombre de personnes', '60 visiteurs ont choisi une glace. Combien ont pris « Vanille » ?', ['« Vanille » occupe un quart du disque.', 'Je calcule un quart de 60 :<br>60 ÷ 4 = 15', '15 visiteurs ont pris « Vanille ».'], K.pie([['Vanille', 25], ['Coco', 40], ['Fraise', 35]], { start: 1 })],
    ['Trouver une part qui manque', 'Dans un verger, quel est le pourcentage de manguiers ?', ['Le disque entier représente 100 %.', 'J’additionne les autres parts :<br>45 + 32 = 77', 'Je soustrais :<br>100 − 77 = 23<br>Il y a 23 % de manguiers.'], K.pie([['Cocotiers', 45], ['Manguiers', 23], ['Citronniers', 32]], { show: true, hide: 1 })]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2', 'e2'],
  trap: [['« Train » occupe un quart du disque. Yanis dit : « 25 voyageurs ont pris le train. »<br>C’est faux : 25 % est une part, pas un nombre de personnes.<br>Ici, on a interrogé 300 voyageurs :<br>300 ÷ 4 = 75<br>75 voyageurs ont pris le train.', K.pie([['Train', 25], ['Avion', 45], ['Bateau', 30]], { start: 2 })]],
  cloze: [['Un quart de disque représente {{a}} des réponses.', '25 %', ['4 %', '40 %', '75 %'], 'Ex. : 100 ÷ 4'],
    ['Pour trouver un nombre de personnes, il faut connaître l’effectif {{a}}.', 'total', ['moyen', 'carré', 'double'], 'Ex. : un quart de 48 personnes, c’est 48 ÷ 4 = 12.']],
  note: ['lire un diagramme circulaire', ['<strong>Titre :</strong> Lire un diagramme circulaire.', 'Le disque entier représente [[100 %]].', '« Marche » occupe un demi-disque : [[50 %]] des réponses.', '« Vélo » occupe un quart de disque : [[25 %]] des réponses.', 'Pour 80 personnes, un quart correspond à 80 ÷ 4 = 20 personnes.'], K.pie([['Marche', 50], ['Vélo', 25], ['Course', 25]])],
  check: [['On a interrogé 40 lecteurs. Combien ont répondu « Policier » ?', ['20', '50', '10', '40'], '« Policier » occupe un demi-disque : 40 ÷ 2 = 20.', 0, K.pie([['Policier', 50], ['Humour', 20], ['Histoire', 30]], { start: 3 })],
    ['Quel pourcentage des déchets est du verre ?', ['17 %', '83 %', '27 %', '33 %'], '100 − 40 − 25 − 18 = 17', 0, K.pie([['Papier', 40], ['Plastique', 25], ['Verre', 17], ['Métal', 18]], { show: true, hide: 2 })]]
}),
StatLesson('st3', '5e', 'Compter les effectifs', 'de la liste au tableau', {
  aim: 'Tu sauras ranger une liste de données dans un tableau d’effectifs.',
  recall: [['Combien vaut 6 + 9 + 4 + 11 ?', ['30', '29', '20', '31'], '6 + 4 = 10, puis 9 + 11 = 20. En tout : 30.'], ['Dans la liste 5 ; 7 ; 5 ; 2 ; 5, combien de fois lit-on le nombre 5 ?', ['3', '5', '2', '15'], 'Le nombre 5 est écrit trois fois.']],
  see: [['Une liste de données', `On a demandé leur pointure à 12 élèves :<br>${shoes.join(' ; ')}<br>Chaque pointure est une <strong>valeur</strong>.<br>L’<strong>effectif</strong> d’une valeur est le nombre de fois où elle apparaît.<br>La pointure 36 apparaît 2 fois : son effectif est 2.`],
    ['Le tableau d’effectifs', `Je range les valeurs dans l’ordre, puis je compte chacune.${G(['Pointure', 36, 37, 38, 39, 40], [['Effectif', 2, 2, 5, 2, 1]])}L’<strong>effectif total</strong> est le nombre d’élèves interrogés :<br>2 + 2 + 5 + 2 + 1 = 12`]],
  walk: [['Remplir le tableau', 'Des familles donnent leur nombre d’animaux :<br>1 ; 0 ; 2 ; 1 ; 3 ; 0 ; 1 ; 2 ; 1 ; 0', ['J’écris chaque valeur une seule fois : 0 ; 1 ; 2 ; 3.', 'Je compte en barrant les nombres dans la liste. 0 apparaît 3 fois, 1 apparaît 4 fois.', `Je complète :${G(['Animaux', 0, 1, 2, 3], [['Effectif', 3, 4, 2, 1]])}`, 'Je contrôle : 3 + 4 + 2 + 1 = 10. La liste contient bien 10 nombres.']]],
  kinds: ['a3', 'b3'], more: ['c3', 'd3', 'e3'],
  trap: [[`Voici les notes d’un petit groupe.${G(['Note', 8, 12, 15], [['Effectif', 3, 6, 4]])}Combien d’élèves ont eu 12 ? Tom répond 12.<br>C’est faux : 12 est la valeur, ici la note. L’effectif se lit dessous.<br>6 élèves ont eu 12.`]],
  cloze: [['Le nombre de fois où une valeur apparaît est son {{a}}.', 'effectif', ['axe', 'ordre', 'angle'], 'Ex. : dans 4 ; 9 ; 4 ; 4, la valeur 4 apparaît 3 fois.'],
    ['Pour obtenir l’effectif total, j’{{a}} tous les effectifs.', 'additionne', ['ordonne', 'arrondis', 'oublie'], 'Ex. : 3 + 5 + 2 = 10']],
  note: ['les effectifs', ['<strong>Titre :</strong> Compter les effectifs.', 'Âges de huit jeunes : 13 ; 12 ; 13 ; 14 ; 13 ; 12 ; 14 ; 13.', 'L’[[effectif]] de 13 est 4, car 13 apparaît 4 fois.', G(['Âge', 12, 13, 14], [['Effectif', 2, 4, 2]]), 'Effectif [[total]] : 2 + 4 + 2 = 8.']],
  check: [[`Un hôtel note le nombre de lits par chambre.${G(['Lits', 1, 2, 3, 4], [['Effectif', 7, 15, 9, 2]])}Combien de chambres ont 3 lits ?`, ['9', '3', '27', '33'], 'On lit l’effectif sous la valeur 3 : 9 chambres.'],
    ['Dans la liste 6 ; 4 ; 6 ; 9 ; 4 ; 6 ; 4, quelles valeurs ont pour effectif 3 ?', ['4', '6', '9', '3'], '4 apparaît 3 fois et 6 apparaît 3 fois. 9 apparaît une fois.', [0, 1]]]
}),
StatLesson('st4', '5e', 'Calculer une fréquence', 'comparer à l’effectif total', {
  aim: 'Tu sauras calculer une fréquence et l’écrire de trois façons : fraction, écriture décimale, pourcentage.',
  recall: [['Combien vaut 9 ÷ 20 ?', ['0,45', '4,5', '0,9', '2,2'], '9 ÷ 20 = 45 ÷ 100 = 0,45'], ['Quel nombre est égal à 60 % ?', ['0,6', '6', '0,06', '60'], '60 % = ⟦60|100⟧ = 0,6']],
  see: [['Une part du total', 'Dans une classe de 30 élèves, 12 viennent à vélo.<br>La <strong>fréquence</strong> des élèves à vélo compare 12 au total, 30 :<br>⟦effectif|effectif total⟧ = ⟦12|30⟧<br>12 est l’effectif. ⟦12|30⟧ est la fréquence.'],
    ['Trois écritures', 'Fraction : ⟦12|30⟧<br>Écriture décimale : 12 ÷ 30 = 0,4<br>Pourcentage : 0,4 = ⟦40|100⟧ = 40 %<br>Ces trois écritures donnent la même fréquence.']],
  walk: [['À partir d’un tableau', `Quelle est la fréquence de « Dauphin » ?${G(['Animal', 'Dauphin', 'Raie', 'Tortue'], [['Effectif', 14, 5, 21]])}`, ['Je calcule l’effectif total :<br>14 + 5 + 21 = 40', 'Je divise l’effectif de « Dauphin » par l’effectif total :<br>14 ÷ 40 = 0,35', 'J’écris le pourcentage :<br>0,35 = ⟦35|100⟧ = 35 %']]],
  kinds: ['a4', 'b4'], more: ['c4', 'd4', 'e4'],
  proof: [['La somme des fréquences', 'Reprenons les 40 animaux : 14 dauphins, 5 raies, 21 tortues.<br>⟦14|40⟧ + ⟦5|40⟧ + ⟦21|40⟧ = ⟦40|40⟧ = 1<br>Les effectifs ont pour somme l’effectif total. La somme des fréquences est donc toujours égale à 1, soit 100 %.<br><em>Démontré avec l’addition des fractions.</em>']],
  trap: [['Dans un club, 8 filles sur 50 et 6 garçons sur 20 font de la compétition.<br>Éva dit : « La fréquence est plus grande chez les filles, car 8 est plus grand que 6. »<br>C’est faux : il faut comparer à chaque total.<br>Filles : 8 ÷ 50 = 0,16<br>Garçons : 6 ÷ 20 = 0,3']],
  cloze: [['Pour calculer une fréquence, je divise l’effectif par l’effectif {{a}}.', 'total', ['voisin', 'suivant', 'double'], 'Ex. : 6 filles sur 24 élèves, donc 6 ÷ 24 = 0,25.'],
    ['La somme de toutes les fréquences d’une série est égale à {{a}}.', '1', ['0', '10', '50'], 'Ex. : 0,5 + 0,3 + 0,2']],
  note: ['la fréquence', ['<strong>Titre :</strong> Calculer une fréquence.', 'fréquence = ⟦effectif|effectif total⟧', '18 oiseaux sur 50 sont des merles.', 'La fréquence des merles est [[⟦18|50⟧]].', '18 ÷ 50 = [[0,36]]', '0,36 = [[36 %]]']],
  check: [['Sur 25 œufs, 3 sont cassés. Quelle est la fréquence des œufs cassés ?', ['0,12', '3', '0,3', '8,3'], '3 ÷ 25 = 12 ÷ 100 = 0,12'],
    ['Sur 80 vis, 20 sont trop courtes. Quelles écritures donnent la fréquence des vis trop courtes ?', ['⟦20|80⟧', '25 %', '20 %', '0,2'], '20 ÷ 80 = 0,25 = 25 %. Le nombre 20 est l’effectif, pas le pourcentage.', [0, 1]]]
}),
StatLesson('st5', '5e', 'Calculer une moyenne', 'additionner, puis partager', {
  aim: 'Tu sauras calculer une moyenne et dire ce qu’elle signifie.',
  recall: [['Combien vaut 8 + 0 + 5 + 7 ?', ['20', '21', '13', '0'], 'Ajouter 0 ne change pas la somme.'], ['Combien vaut 54 ÷ 4 ?', ['13,5', '13', '14', '12,5'], '4 × 13 = 52. Il reste 2, et 2 ÷ 4 = 0,5.']],
  see: [['Partager également', 'Quatre boîtes contiennent 7, 2, 4 et 3 billes.<br>On déplace des billes pour avoir le même nombre partout.<br>Quel nombre obtient-on ?', mc([7, 2, 4, 3])],
    ['La moyenne', 'Au total, il y a :<br>7 + 2 + 4 + 3 = 16 billes<br>On les partage en 4 boîtes :<br>16 ÷ 4 = 4<br>La <strong>moyenne</strong> est de 4 billes par boîte.', mc([4, 4, 4, 4])]],
  walk: [['Une moyenne non entière', 'Léa note ses trajets en bus, en minutes :<br>18 ; 25 ; 16 ; 23. Quelle est la durée moyenne ?', ['J’additionne les durées :<br>18 + 25 + 16 + 23 = 82', 'Il y a 4 durées. Je divise par 4 :<br>82 ÷ 4 = 20,5', 'La durée moyenne est de 20,5 min.', 'Avec quatre trajets de 20,5 min, Léa passerait autant de temps dans le bus.']]],
  kinds: ['a5', 'b5'], more: ['c5', 'd5', 'e5'],
  proof: [['Toutes les valeurs augmentent', 'La moyenne de 10, 13 et 16 est :<br>(10 + 13 + 16) ÷ 3 = 39 ÷ 3 = 13<br>On ajoute 2 à chaque nombre. La somme augmente de 3 × 2 = 6 :<br>(39 + 6) ÷ 3 = 45 ÷ 3 = 15<br>La moyenne augmente aussi de 2.<br><em>Vérifié sur un exemple.</em>']],
  trap: [[`Voici les buts d’une équipe.${G(['Match', 1, 2, 3, 4, 5], [['Buts', 3, 0, 4, 1, 2]])}Enzo oublie le match sans but :<br>(3 + 4 + 1 + 2) ÷ 4 = 2,5<br>C’est faux : il y a eu 5 matchs, et le 0 compte.<br>(3 + 0 + 4 + 1 + 2) ÷ 5 = 2<br>La moyenne est de 2 buts par match.`]],
  cloze: [['Pour calculer une moyenne, je divise la {{a}} des valeurs par leur nombre.', 'somme', ['moitié', 'différence', 'liste'], 'Ex. : (6 + 9 + 12) ÷ 3 = 27 ÷ 3 = 9'],
    ['Une valeur égale à zéro {{a}} dans le nombre de valeurs.', 'compte', ['disparaît', 'double', 'augmente'], 'Ex. : (5 + 0 + 7) ÷ 3 = 4']],
  note: ['la moyenne', ['<strong>Titre :</strong> Calculer une moyenne.', 'Notes : 9 ; 14 ; 12 ; 17.', 'Somme des valeurs :<br>9 + 14 + 12 + 17 = [[52]]', 'Il y a [[4]] valeurs :<br>52 ÷ 4 = [[13]]', 'La moyenne est 13 : quatre notes de 13 donnent la même somme.']],
  wide: true,
  check: [['Un jardinier relève la pluie de quatre jours : 0 mm, 12 mm, 9 mm et 7 mm. Quelle est la moyenne ?', ['7 mm', '28 mm', '8 mm', '9,3 mm'], '(0 + 12 + 9 + 7) ÷ 4 = 28 ÷ 4 = 7'],
    ['Un livreur roule en moyenne 80 km par jour pendant 5 jours. Que peut-on affirmer ?', ['Il a roulé 400 km en tout.', 'Il a roulé 80 km chaque jour.', 'Il a roulé 16 km par jour.', 'Il a roulé 85 km en tout.'], 'Le total est 5 × 80 = 400 km. Certains jours, il a pu rouler plus ou moins de 80 km.']]
})
];
}
statTidy(CHAPTERS.stat.course);
