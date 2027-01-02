# Chapitre Scratch et algorithmes : découpage (6e à 3e)

> **Statut** : **validé le 02/01/2027, aucune leçon vue en classe. Lot 1 (sc1 à sc5) en ligne, build 202. Lot 2 (sc6 à sc11) en ligne, build 203. Lot 3 (sc12 à sc18) en ligne, build 204. Lot 4 (sc19 à sc24) en ligne, build 205. Lot 5 (sc25, sc26) en ligne, build 206 : chapitre complet.** Écrit par Claude, sans Gemini. Point de départ : build 201 (le message de départ disait 160).
> **Fil conducteur** : un programme fait exactement ce qui est écrit, dans l'ordre. Pour chaque leçon : je lis, je prévois, puis je modifie ou j'écris.
> **Prérequis** : priorités opératoires ; repérage dans le plan (r5, 5e). En 3e : tourner de 180° moins l'angle (an24, 4e).

> **Présentation (demande du propriétaire, 02/01/2027)** : beaucoup plus de manipulation **dans** les leçons. Chaque leçon a des **ateliers** (pages `build`) : construire un programme avec des cartes ou des blocs, le lancer, le corriger. À garder dans tous les lots.

## Leçons
| Leçon | Classe | Titre | Une idée (exemple principal) | Erreur fréquente | Source |
|---|---|---|---|---|---|
| sc1 | 6e | Suivre des instructions | Un bus va de la mairie au stade : 3 cases vers l'est, 2 vers le nord. Une instruction, une séquence | Lire les instructions dans le désordre | ① |
| sc2 | 6e | Guider un robot | Avancer, tourner à gauche, tourner à droite : c'est le robot qui tourne | Confondre la gauche du robot et la gauche de l'écran ; croire que « tourner » fait avancer | ② |
| sc3 | 6e | Un programme de calcul | Cartes « ajouter 1 », « multiplier par 2 », « multiplier par 3 » : un nombre entre, un nombre sort | Changer l'ordre des cartes : le résultat change | ② |
| sc4 | 6e | Répéter pour calculer | 1 ; 2 ; 4 ; 8… On répète « multiplier par 2 » | Pour le 11e nombre, répéter 11 fois au lieu de 10 | ③ |
| sc5 | 6e | Programmer un chemin | Un escalier : je repère le motif, puis je le répète | Répéter une seule instruction au lieu du motif entier | ④ |
| sc6 | 5e | Lire un programme Scratch | Drapeau vert, avancer, tourner. « Tourner puis avancer » ou « avancer puis tourner » : deux tracés différents | Croire que l'ordre des blocs ne compte pas | ⑤ |
| sc7 | 5e | Où est le lutin ? | « aller à x : −100 y : 50 », puis « s'orienter à 90 » : il regarde vers la droite | Échanger x et y ; croire que 90 veut dire « vers le haut » | ⑤ |
| sc8 | 5e | Demander et dire | « demander », « réponse », « dire » : l'entrée et la sortie | Dire le mot « réponse » au lieu du nombre saisi | ⑥ |
| sc9 | 5e | Une formule en blocs | (réponse + 10) × 2 : un bloc dans l'autre remplace les parenthèses. Avec 4, on obtient 28 | Mal emboîter : réponse + (10 × 2) | ⑦ |
| sc10 | 5e | Modifier un programme | Un rectangle de 50 sur 20 devient un carré | Changer une longueur sur deux | ⑧ |
| sc11 | 5e | Répéter … fois | Huit blocs deviennent une boucle de quatre blocs répétée 2 fois | Laisser un bloc hors de la boucle | ⑨ |
| sc12 | 4e | Quand une touche est pressée | « Quand la flèche droite est pressée, ajouter 10 à x » : un événement déclenche un script | Modifier y pour aller à droite | ⑩ |
| sc13 | 4e | La variable | Une boîte avec un nom : « mettre score à 5 », puis « ajouter 2 à score » | Confondre « mettre à » et « ajouter à » | ⑪ |
| sc14 | 4e | Une variable dans une boucle | Une tirelire : 20 € au départ, 8 € ajoutés 5 fois. Tableau des valeurs, tour par tour | Oublier la valeur de départ ; compter un tour de trop ; remettre à zéro dans la boucle | ⑪ |
| sc15 | 4e | Si … alors, sinon | Un cinéma : moins de 12 ans, 5 € ; sinon, 8 €. Un seul des deux messages s'affiche | Exécuter les deux parties | ⑫ |
| sc16 | 4e | Écrire la bonne condition | « Au moins 12 ans », avec les seuls blocs <, = et > : âge > 11 pour un âge entier | Écrire âge > 12 : 12 ans est oublié | ⑫ |
| sc17 | 4e | Écrire un programme | Du problème aux blocs : entrée, calcul, sortie. Location d'un vélo : 5 € puis 3 € par heure | Oublier de demander le nombre, ou de dire le résultat | ⑬ |
| sc18 | 4e | Tester et corriger | Un programme se trompe : je choisis un nombre, je compare avec le résultat attendu, je trouve la ligne fausse | Tester un seul nombre : 2 + 2 et 2 × 2 donnent 4 | ⑭ |
| sc19 | 3e | Plusieurs variables | Largeur, longueur, aire : suivre chaque variable, ligne par ligne | Croire qu'une variable se recalcule toute seule quand une autre change | ⑮ |
| sc20 | 3e | Répéter jusqu'à ce que | Le reste de 47 par 6 : je soustrais 6 jusqu'à ce que le reste soit plus petit que 6 | Inverser la condition d'arrêt | ⑯ |
| sc21 | 3e, facultative | Et, ou, non | Un manège : plus de 9 ans **et** moins de 140 cm | Confondre « et » et « ou » | ⑰ |
| sc22 | 3e | Créer son propre bloc | « définir rectangle », puis l'utiliser quatre fois pour dessiner une table | Croire que « définir » suffit à dessiner | ⑱ |
| sc23 | 3e | Frises et rosaces | Le même triangle : on avance, c'est une frise ; on tourne, c'est une rosace | Oublier de relever le stylo entre deux motifs ; avancer de moins que la largeur du motif | ⑲ |
| sc24 | 3e | Plusieurs scripts ensemble | Un petit jeu : un script déplace le crabe, un autre compte les coquillages | Croire que le deuxième script attend la fin du premier | ⑳ |
| sc25 | 3e 🎓 | Brevet : carrés et triangles | Trois blocs, trois programmes, trois figures | | ㉑ |
| sc26 | 3e 🎓 | Brevet : l'algorithme à deux chemins | Un schéma « oui / non », le programme à compléter, une probabilité | | ㉒ |

Et une fiche mémo (`sc0`), une page par classe. Soit **26 leçons** : 5 en 6e, 6 en 5e, 7 en 4e, 8 en 3e dont 2 brevets et 1 facultative.

**À placer dans les leçons**
- sc1 à sc5 : **sans ordinateur**. Cartes d'instructions en mots, pas de blocs Scratch avant sc5 (dernière page : le même chemin en blocs).
- sc6 à sc11 : pas de variable créée par l'élève. Seul le bloc « réponse » est lu (demandé par le programme de 5e).
- sc10 et sc11 : rectangles, carrés et escaliers seulement (angles de 90°). Les autres polygones sont en an24.
- sc12 : le bouton « drapeau vert » est aussi un événement.
- sc14, sc19, sc20 : un **tableau de suivi** des variables, toujours présenté de la même façon.
- sc16 : Scratch n'a pas de bloc ≤ ni ≥.
- sc17 : lien avec l'expression littérale (r15, c23).
- sc20 : une boucle dont la condition n'est jamais vraie ne s'arrête pas.
- **Mots** : « instruction », « séquence », « script », « lutin », « boucle », « variable », « condition ». Dans les énoncés, le lutin est **Tiki**, pas le chat de Scratch.
- **Calculatrice** : proposée en sc19 et pour les valeurs décimales de sc23. Ailleurs, prévoir le résultat est la compétence travaillée.

**Démonstrations** (le statut est écrit dans la page)
| Statut | Leçons |
|---|---|
| Démontrée | sc3 (un contre-exemple suffit : l'ordre des cartes compte), sc4 (entre 11 nombres, il y a 10 passages), sc16 (pour un nombre entier, « au moins 12 » et « plus de 11 » veulent dire la même chose), sc20 (on retrouve la division euclidienne) |
| Vérifiée sur un exemple, puis admise | sc23 (360 ÷ nombre de motifs, pour un tour complet) |
| Sans objet (définition ou méthode) | les autres |

## Étapes (à partir de 6 leçons dans une classe)
- **5e** : *Lire un programme* (sc6, sc7) ; *Entrée, calcul, sortie* (sc8, sc9) ; *Modifier et répéter* (sc10, sc11).
- **4e** : *Événements et variables* (sc12 à sc14) ; *Les conditions* (sc15, sc16) ; *Écrire et corriger* (sc17, sc18).
- **3e** : *Variables et boucles* (sc19 à sc21) ; *Construire avec des blocs* (sc22 à sc24) ; 🎓 brevets à part.

## Lots
| Lot | Leçons | En plus |
|---|---|---|
| 1 | sc1 à sc5 (6e) | jeu « L'expédition », évaluation de 6e, fiche mémo de 6e ; lexique : instruction, séquence d'instructions, algorithme |
| 2 | sc6 à sc11 (5e) | jeu « Les blocs mélangés », évaluation de 5e ; lexique : script, lutin, entrée, sortie, boucle |
| 3 | sc12 à sc18 (4e) | jeu « Le contrôleur », évaluation de 4e ; lexique : événement, variable (informatique), condition |
| 4 | sc19 à sc24 (3e) | jeu « La rosace » ; lexique : boucle « jusqu'à ce que », bloc personnalisé |
| 5 | sc25, sc26 (3e) | évaluation de 3e, fiche mémo, mode relecture, dernière relecture du chapitre |

Le lot 3 est le plus long. S'il est trop lourd, il sera coupé après sc14.

- **L'expédition** (6e, en ligne ; idée du propriétaire) : huit missions. Le personnage de l'élève traverse un lieu qui lui est propre (récif de Poerava, mer de Teva la nuit, vallée de Tiki), évite les obstacles et fait des actions. Trois dernières missions : 6 cartes au plus, avec « répéter ». Tout programme qui réussit est accepté.
- **Les blocs mélangés** (5e) : des blocs en désordre, une figure à obtenir ; on les touche dans l'ordre, puis le lutin dessine. Tout ordre qui donne la bonne figure est accepté.
- **Le contrôleur** (4e) : le programme avance ligne par ligne ; l'élève dit ce que contient la variable, ou quelle ligne est exécutée ensuite.
- **La rosace** (3e) : une figure à reproduire ; on règle trois nombres (répéter, avancer, tourner), et on voit le tracé obtenu à chaque essai.
- **Évaluations** : 10 questions par classe, 6e comprise. La leçon facultative sc21 reste en dehors.
- **À créer** : un petit **moteur de tracé** (il exécute les blocs et dessine le résultat), utilisé par les leçons, les exercices, les jeux et les tests ; trois familles de blocs en plus (« demander », « dire », « si … sinon ») dans la présentation actuelle. Programmes de **9 lignes au plus**, pour tenir à 360 × 740.
- **Animation** : bouton « Pas à pas », qui exécute un bloc à la fois ; tracé fixe si l'élève réduit les animations.

## Citations officielles (mot pour mot)
- ① BO 2025, 6e : « Identifier une instruction ou une séquence d'instructions »
- ② BO 2025, 6e : « Produire et exécuter une séquence d'instructions » ; exemples Éduscol, 6e : « Il exécute ce programme de calcul à partir d'un nombre donné en entrée et obtient un nombre en sortie. »
- ③ BO 2025, 6e : « Répéter à la main une séquence d'instructions pour accomplir une tâche imposée » ; exemples Éduscol, 6e : « pour obtenir le onzième terme de cette suite, il faut répéter 10 fois l'instruction « multiplier par 2 ». »
- ④ BO 2025, 6e : « Programmer la construction d'un chemin simple »
- ⑤ BO 2026, 5e : « Manipuler des instructions simples et les séquencer. » ; exemples Éduscol 2026, 5e : « L'élève anticipe l'exécution d'une séquence d'instructions. »
- ⑥ BO 2026, 5e : « Identifier les entrées et sorties d'un programme. »
- ⑦ BO 2026, 5e : « Représenter des formules sous la forme d'une expression informatique dans un langage de programmation par blocs. » ; « Prévoir la valeur d'une expression informatique avant son exécution. »
- ⑧ BO 2026, 5e : « Analyser un programme simple donné et modifier ses paramètres. »
- ⑨ BO 2026, 5e : « Effectuer une boucle inconditionnelle simple permettant de répéter une séquence linéaire d'instructions un nombre précis de fois. »
- ⑩ BO 2020 : « Déclenchement d'une action par un événement. » ; attendus Éduscol, 4e : « Il gère le déclenchement d'un script en réponse à un événement. »
- ⑪ BO 2020 : « Notion de variable informatique. » ; attendus Éduscol, 4e : « Il intègre une variable dans un programme de déplacement, de construction géométrique ou de calcul. »
- ⑫ BO 2020 : « Séquences d'instructions, boucles, instructions conditionnelles. » ; attendus Éduscol, 4e : « Il écrit une séquence d'instructions (condition « si … alors » et boucle « répéter … fois »). »
- ⑬ BO 2020, attendu de fin de cycle : « Écrire, mettre au point et exécuter un programme simple. »
- ⑭ BO 2020 : « Écrire, mettre au point (tester, corriger) et exécuter un programme en réponse à un problème donné. »
- ⑮ BO 2020 : même phrase que ⑪ ; exemples Éduscol 2026, 3e : « L'élève sait définir et utiliser plusieurs variables au sein d'un même programme. »
- ⑯ Repères 2019, 3e niveau : boucles « répéter … fois », et « répéter jusqu'à … » ; exemples Éduscol 2026, 3e : « il sait réaliser une boucle pour calculer le reste dans une division par soustractions successives. »
- ⑰ BO 2026, 3e (en vigueur en 2028) : « Utiliser des conditions composées. »
- ⑱ Attendus Éduscol, 3e : « Il décompose un problème en sous-problèmes et traduit un sous-problème en créant un « bloc-personnalisé ». »
- ⑲ Attendus Éduscol, 3e : « Il construit une figure en créant un motif et en le reproduisant à l'aide d'une boucle. »
- ⑳ Attendus Éduscol, 3e : « Il écrit plusieurs scripts fonctionnant en parallèle pour gérer des interactions et créer des jeux. »
- ㉑ Brevet, Amérique du Nord, 21 mai 2026, exercice 4 (sujet officiel, dans `docs/references/`).
- ㉒ Brevet, Asie, 21 juin 2021, exercice 3 (sujet lu, recueil APMEP 2021).

**Classes choisies.** En 4e et en 3e, le texte de 2020 ne répartit pas les notions par année. Les attendus Éduscol de 2019 le font : niveaux 1 et 2 en fin de 4e, niveau 3 en fin de 3e. Le programme de 2026 donne presque la même répartition : le chapitre restera valable en 2027 et en 2028.

## Les deux brevets (figures lues, réponses recalculées par programme)
- **㉑** Trois blocs (initialisation, carré, triangle équilatéral), côté 50 pas.
  1. Après l'initialisation, le lutin est au point de coordonnées (0 ; 0).
  2. Carré : A = **4**, B = **90**. Triangle équilatéral : C = **3**, D = **120**.
  3. Programme 1 : figure **B** (trois carrés autour d'un triangle). Programme 2 : figure **C** (quatre triangles autour d'un carré). Programme 3 : figure **A** (un grand triangle partagé en quatre).
- **㉒** Choisir un nombre N. Si N > 15, calculer 100 − N × 4. Sinon, calculer 2 × (N + 10).
  1. Avec 18 : 100 − 72 = **28**.
  2. Avec 14 : 2 × 24 = **48**.
  3. Deux nombres donnent 32 : **17** et **6**.
  4. Programme à compléter : « si réponse > **15** », puis « dire **2** × (**réponse** + **10**) ».
  5. Nombre premier choisi au hasard entre 10 et 25 : 11, 13, 17, 19 ou 23. Résultats : 42, 46, 32, 24, 8. Probabilité d'obtenir un multiple de 4 : **3/5**.

**Autres vrais sujets, à placer dans les leçons** (tous lus ; réponses recalculées)
| Leçon | Sujet | Réponse |
|---|---|---|
| sc7 | Amérique du Nord, 29 mai 2024, exercice 5 : point de départ du lutin | (−180 ; −150) |
| sc15 | Asie (secours), 21 juin 2021, exercice 3 : si 1er nombre < 2e nombre, motif A, sinon motif B ; on obtient 7, puis 3 | motif B |
| sc17 | Nouvelle-Calédonie, 10 décembre 2026, exercice 4 : 3 × nombre + 5, puis × 2 ; avec 2, avec −3, puis retrouver 40 | 22 ; −8 ; 5 |
| sc19 | Amérique du Nord, 29 mai 2024, exercice 5 : côté 240, puis « mettre côté à côté / 3 » | 80 |
| sc19 | Polynésie, 23 juin 2023, exercice 4 : 20 essais, de 0,5 en 0,5, pour trouver un résultat nul | 5,5 |
| sc22 | Métropole, 10 septembre 2025 : bloc « rectangle » 60 sur 20, puis le dessus de table | répéter 2 fois ; 90° ; 20 pas ; programme C |
| sc23 | Amérique du Sud, 27 novembre 2025, exercice 3 : quatre triangles, en avançant ou en tournant | 3 fois ; 120° ; A donne le dessin 2, B le dessin 3 |
| sc23 | Asie, 15 juin 2026, exercice 4 : triangles et carrés de 40 pas, on avance de 50 et on tourne de 30° | J = 40, K = 120, M = 40, N = 90 ; figure 3 |
| sc23 | Amérique du Nord, 4 juin 2025, exercice 5 : bloc « losange » à remettre dans l'ordre | B, C, A |

## Déjà dans l'app (à ne pas répéter)
| Déjà là | Leçon | Ce que fait ce chapitre |
|---|---|---|
| Polygone régulier : 180° moins l'angle, 360 ÷ n | an24 (4e) | sc10 et sc11 restent aux angles droits ; sc22 et sc23 s'en servent, avec un lien |
| Chercher les diviseurs, « modulo », liste | dv10 (5e) | rien de plus ; sc20 calcule un reste par soustractions |
| Simuler le hasard, compteur de 6 | pb16 (3e) | sc14 explique le compteur, sans hasard |
| Programme de calcul avec des relatifs, avec une lettre | r15, r18, c23 | sc3 : seulement des nombres entiers positifs, en 6e ; sc17 passe aux blocs |
| Motif en losanges, pentagones emboîtés (brevets) | sy21, sy22 (3e) | sc22 apprend à créer un bloc ; ces deux sujets ne sont pas repris |
| Brevets « Deux programmes », « Les deux périmètres », « Les températures » | mode Brevet | non repris : ce serait donner les réponses |
| Formules de tableur | fn15, st14 | rien de plus |
| Se repérer dans le plan | r5 (5e) | sc7 : une question de rappel |
| Fraction irréductible, facteurs premiers (vérifié à ta demande) | f16 (3e), chapitre Multiples | aucun recouvrement : pas de programme sur ce thème ici |
| Lexique | « programme de calcul », « simulation », « tableur » | fiches nouvelles ; « variable » en informatique distinguée de la lettre d'une formule |

Liens en place (build 206) : an24 et dv10 vers sc11, pb16 vers sc14, sy21 et sy22 vers sc22.

## Laissé de côté
- **Listes**, clones, bloc personnalisé avec un nombre à donner : pas demandés.
- **Python** : au lycée.
- **Intelligence artificielle** : citée dans l'introduction du programme de 2026, sans objectif précis.
- **Écrire dans le vrai Scratch** : l'app marche hors ligne ; on lit, on complète et on ordonne des blocs.

## Choix qui reviennent au propriétaire
1. **Découpage** : 26 leçons en 5 lots, avec une évaluation par classe. *Conseillé.*
2. **« Et, ou, non »** (sc21) : au programme de 3e seulement en 2028. *Conseillé* : la garder, facultative jusque-là.
3. **« Plusieurs scripts ensemble »** (sc24) : dans les attendus de 3e de 2019, rare au brevet. *Conseillé* : la garder, non facultative.
4. **Brevets** : carrés et triangles (Amérique du Nord 2026) et l'algorithme à deux chemins (Asie 2021). *Conseillé.*
5. **Place dans l'écran Chapitres** : thème « Données », avec les statistiques et les probabilités. *Conseillé*, sans nouvel onglet.
6. **Leçons déjà vues en classe** : à compléter, par classe (ou « aucune »).

Code : chapitre `algo`, préfixe `sc`, fiche mémo `sc0`, à la fin de `CHAPTER_ORDER`. Code de reprise : une entrée à la fin de `Recovery.CH`, `since: 16` ; « Travail de la classe » : `algo` à la fin de `CHAPS`.
