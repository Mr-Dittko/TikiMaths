# Chapitre Symétries et transformations : découpage (6e à 3e)

> **Statut** : **validé le 31/12/2026, aucune leçon vue en classe. Lots 1 à 4 (sy1 à sy19) en ligne, builds 176 à 179. Lot 5 : attendre l'accord du propriétaire.** Écrit par Claude, sans Gemini. Point de départ : build 175.
> **Fil conducteur** : chaque transformation est un geste. On plie, on fait un demi-tour, on glisse, on tourne, on agrandit. Pour chacune : la reconnaître, construire l'image, puis dire ce qui ne change pas.
> **Prérequis** : médiatrice (an8), parallélogramme (an17, an18). En 3e : rapport d'agrandissement (p16), aires × k² (av19), Thalès.

## Leçons
| Leçon | Classe | Titre | Une idée (exemple principal) | Erreur fréquente | Source |
|---|---|---|---|---|---|
| sy1 | 6e | Reconnaître une symétrie axiale | Une tache d'encre pliée : les deux moitiés se superposent | Prendre une figure glissée pour une figure symétrique | ① |
| sy2 | 6e | Les axes de symétrie d'une figure | Un cerf-volant a 1 axe, un rectangle 2, un carré 4 | Compter les diagonales d'un rectangle comme des axes | ② |
| sy3 | 6e | Le symétrique sur un quadrillage | Un bateau et son reflet : on compte les carreaux jusqu'à l'axe, vertical, horizontal ou en diagonale | Glisser la figure au lieu de la retourner ; compter mal avec un axe en diagonale | ③ |
| sy4 | 6e | Le symétrique d'un point sur papier blanc | L'axe est la médiatrice de [MM′] : équerre et règle, ou compas seul | Oublier l'angle droit | ④ |
| sy5 | 6e | Ce que la symétrie axiale conserve | Un triangle de côtés 3, 5 et 6 cm : son symétrique a les mêmes longueurs et les mêmes angles, on construit sans tout recommencer | Croire que le symétrique d'un cercle change de rayon | ⑤ |
| sy6 | 5e | Le demi-tour, ou symétrie centrale | Une carte à jouer : la tête en bas, c'est la même. Demi-tour ou pliage ? | Confondre symétrie centrale et symétrie axiale | ⑥ |
| sy7 | 5e | Le symétrique d'un point par rapport à un point | O est le milieu de [MM′] : règle et compas, puis quadrillage | S'arrêter au centre ; placer M′ du même côté que M | ⑥ |
| sy8 | 5e | Ce que le demi-tour conserve | Le symétrique d'une droite est une droite parallèle : on prouve un parallélisme, on trouve une longueur ou un angle | Croire que c'est aussi vrai pour toute symétrie axiale | ⑦ |
| sy9 | 5e | Le centre de symétrie d'une figure | Le panneau « sens interdit » en a un, le triangle équilatéral non | Croire que deux axes ou un beau dessin suffisent : le triangle équilatéral a 3 axes et aucun centre | ⑧ |
| sy10 | 5e | Symétries dans les frises et les pavages | Un carrelage : quel motif est l'image d'un autre, par quel axe ou quel centre ? Aire d'une frise | Donner la transformation sans dire son axe ou son centre | ⑧ |
| sy11 | 4e | Reconnaître une translation | Un ascenseur, un tiroir : on glisse sans tourner. « La translation qui transforme A en B » | Inverser le départ et l'arrivée | ⑨ |
| sy12 | 4e | Construire l'image par une translation | 3 carreaux à droite, 2 vers le haut, pour chaque point ; sans quadrillage : un parallélogramme | Placer l'image à partir de B au lieu de glisser chaque point ; écrire les sommets du parallélogramme dans le mauvais ordre | ⑩ |
| sy13 | 4e | Ce que la translation conserve | Une pièce de tissu glissée : longueurs, angles, aires et droites parallèles | Croire qu'une image plus loin est plus grande | ⑪ |
| sy14 | 4e | Translations dans les frises et les pavages | Un pavage d'hexagones : la translation qui transforme 2 en 12 | Glisser d'un motif voisin sans contrôler la longueur | ⑫ |
| sy15 | 3e | Reconnaître une rotation | Une grande roue : un centre, un angle, un sens | Oublier le sens ; confondre 90° dans un sens et 270° dans l'autre | ⑬ |
| sy16 | 3e | L'image par une rotation | Une rosace de 6 pétales : 360 ÷ 6 = 60 ; compas et rapporteur, puis quart de tour sur quadrillage | Compter les motifs au lieu des écarts entre les motifs | ⑬ |
| sy17 | 3e | L'homothétie de rapport positif | Un projecteur : le centre O, OM = 4 cm, rapport 2,5, OM′ = 10 cm | Mesurer à partir de M au lieu de O | ⑭ |
| sy18 | 3e | L'homothétie de rapport négatif | L'image est de l'autre côté du centre, comme dans un papillon de Thalès ; rapport −1 : un demi-tour | Donner une longueur négative | ⑮ |
| sy19 | 3e | Homothétie : longueurs et aires | Rapport 3 : longueurs × 3, aires × 9 ; retrouver le rapport | Multiplier l'aire par le rapport | ⑯ |
| sy20 | 3e | Quelle transformation ? | Symétrie axiale, demi-tour, translation, rotation ou homothétie : trois questions pour choisir | Oublier de préciser axe, centre, angle, sens ou rapport | ⑰ |
| sy21 | 3e 🎓 | Brevet : le motif en losanges | Quatre transformations, puis un hexagone avec Scratch | | ⑱ |
| sy22 | 3e 🎓 | Brevet : les pentagones emboîtés | Homothétie de rapport 3/4 : longueur, aire, angle, Scratch | | ⑲ |

Et une fiche mémo (`sym0`), une page par classe. Soit **22 leçons** : 5 en 6e, 5 en 5e, 4 en 4e, 8 en 3e dont 2 brevets. Aucune n'est facultative.

**À placer dans les leçons**
- sy4 : un point de l'axe est son propre symétrique ; si M′ est le symétrique de M, alors M est celui de M′.
- sy5 : symétriques d'une droite, d'un segment, d'un angle et d'un cercle ; construire la figure entière.
- sy8 : les propriétés du parallélogramme viennent du demi-tour (an17) : le rappeler, sans les refaire.
- sy11 : le mot « image » (d'un point, d'une figure) est distingué de l'image d'un nombre par une fonction.
- sy12 : la translation qui transforme A en B transforme C en D : ABDC est un parallélogramme (ou aplati si les points sont alignés).
- sy15 : « dans le sens des aiguilles d'une montre » écrit en entier, avec une flèche. Un demi-tour est une rotation de 180°.
- sy19 : une phrase et un exemple pour les volumes (déjà vu en av20) ; avec un rapport négatif, on calcule avec le rapport sans son signe.
- **Rédaction** : on nomme toujours la transformation en entier (« la symétrie d'axe (d) », « la rotation de centre O et d'angle 60° dans le sens… »).
- **Calculatrice** : proposée en sy19 (aires) et sy22. Ailleurs, les calculs sont courts.

**Démonstrations** (le statut est écrit dans la page)
| Statut | Leçons |
|---|---|
| Démontrée | sy7 (un seul point possible : le milieu), sy9 pour le parallélogramme (diagonales de même milieu), sy17 et sy18 (droite parallèle à son image : réciproque de Thalès), sy19 (aire × k², avec un rectangle) |
| Constatée, puis admise | sy2 et sy5 (pliage), sy8 (papier calque), sy13 (glissement), sy16 (papier calque) |
| Sans objet (définition ou méthode) | sy1, sy3, sy4, sy6, sy10, sy11, sy12, sy14, sy15, sy20 à sy22 |

La définition « point par point » de la translation, de la rotation et de l'homothétie n'est pas au programme de 2020 : on montre le geste et la méthode de construction, sans définition formelle à apprendre.

## Étapes (à partir de 6 leçons dans une classe)
- **3e** : *Rotation* (sy15, sy16) ; *Homothétie* (sy17 à sy19) ; *Toutes les transformations* (sy20) ; 🎓 brevets à part.
- 6e, 5e et 4e : une liste suffit.

## Lots
| Lot | Leçons | En plus |
|---|---|---|
| 1 | sy1 à sy5 (6e) | jeu « Le miroir », évaluation de 6e ; lexique : symétrie axiale, axe de symétrie, symétrique d'un point |
| 2 | sy6 à sy10 (5e) | jeu « Trouve le centre », évaluation de 5e ; lexique : symétrie centrale, demi-tour, centre de symétrie, frise, pavage |
| 3 | sy11 à sy14 (4e) | jeu « Glisse le motif », évaluation de 4e ; lexique : translation, image d'une figure |
| 4 | sy15 à sy19 (3e) | jeu « Place l'image » ; lexique : rotation, rosace, homothétie, rapport d'homothétie |
| 5 | sy20 à sy22 (3e) | évaluation de 3e, fiche mémo, mode relecture, dernière relecture du chapitre |

- **Le miroir** (6e, en ligne) : compléter une figure sommet par sommet ; formes simples, puis dessins, avec un axe vertical, puis en diagonale (idée du propriétaire).
- **Trouve le centre** (5e, en ligne) : deux figures sur un quadrillage ; toucher le point autour duquel on fait le demi-tour.
- **Glisse le motif** (4e, en ligne) : on donne « la translation qui transforme A en B » ; l'élève déplace le motif avec des flèches, puis valide.
- **Place l'image** (3e, en ligne) : toucher l'image de chaque sommet par un quart de tour, puis par une homothétie de rapport 2 ; 0,5 ; −1 ou −2.
- **Évaluations** : 10 questions par classe, 6e comprise.
- **Figures à créer** : quadrillage avec motif, axe et image ; animations des cinq gestes (arrêtées si l'élève réduit les animations) ; pavages de losanges et d'hexagones ; rosace. Cases d'au moins 44 px dans les jeux, donc 7 colonnes au plus.

## Citations officielles (mot pour mot)
- ① BO 2025, 6e, titre « Symétrie axiale » ; exemples Éduscol, 6e : « L'élève constate par pliage la conservation des distances par une symétrie axiale »
- ② BO 2025, automatismes de 6e : « Il reconnaît si une figure possède un ou plusieurs axes de symétrie. »
- ③ BO 2025, CM2 (poursuivi en 6e) : « Construire, sur papier quadrillé, la figure symétrique d'une figure donnée par rapport à une droite verticale, horizontale ou une diagonale du quadrillage »
- ④ BO 2025, 6e : « Connaître la définition du symétrique d'un point par rapport à une droite »
- ⑤ BO 2025, 6e : « Connaître et utiliser les propriétés de la symétrie axiale pour effectuer des constructions »
- ⑥ BO 2026, 5e : « Définir le demi-tour, ou symétrie centrale. »
- ⑦ BO 2026, 5e : « Connaitre les propriétés du demi-tour. » ; attendus Éduscol, 5e : « Il prouve que deux droites sont parallèles en utilisant la conservation du parallélisme par les symétries (axiale et centrale). »
- ⑧ Exemples Éduscol 2026, 5e : « Les élèves identifient des symétries axiales ou centrales dans des frises, des pavages, des rosaces. »
- ⑨ BO 2020 : « Comprendre l'effet d'une translation, d'une symétrie (axiale et centrale), d'une rotation, d'une homothétie sur une figure. »
- ⑩ Attendus Éduscol, 4e : « Il transforme une figure par translation. » ; repères 2019, 4e : « le lien est alors fait entre translation et parallélogramme. »
- ⑪ Attendus Éduscol, 4e : « Il comprend l'effet d'une translation : conservation du parallélisme, des longueurs, des aires et des angles. »
- ⑫ Attendus Éduscol, 4e : « Il identifie des translations dans des frises et des pavages. »
- ⑬ Attendus Éduscol, 3e : « il transforme une figure par rotation et par homothétie et il comprend l'effet d'une rotation et d'une homothétie. »
- ⑭ Même phrase que ⑬ ; repères 2019, 3e : « Le lien est fait entre angle et rotation, entre le théorème de Thalès et les homothéties. »
- ⑮ Repères 2019, 3e : « une figure par rotation et par homothétie (de rapport positif ou négatif) »
- ⑯ Attendus Éduscol, 3e : « Dans une homothétie de rapport k, il calcule des longueurs, des aires et des volumes. »
- ⑰ Attendus Éduscol, 3e : « Il décrit les transformations permettant de construire la rosace suivante »
- ⑱ Brevet, Polynésie, 8 septembre 2025 (sujet lu, recueil APMEP 2025, pages 35 et suivantes).
- ⑲ Brevet, Amérique du Sud, 25 novembre 2026, exercice 4 (sujet lu, recueil APMEP 2026).

**Classes choisies.** Le programme de 2020 ne répartit pas les transformations par année ; les repères et attendus de 2019 le font : translation en 4e, rotation et homothétie en 3e. C'est le découpage déjà prévu dans le chapitre Angles.

## Les deux brevets (figures lues, réponses recalculées par programme)
- **⑱** Motif de 12 losanges autour d'un point A.
  1. Symétrie centrale de centre A : le losange 1 devient le losange **7**.
  2. Symétrie d'axe (AF) : le losange 3 devient le losange **5**.
  3. Rotation de centre A qui transforme 3 en 11 (120°, sens des aiguilles d'une montre) : le losange 7 devient le losange **3**.
  4. Translation qui transforme A en E : le losange 8 devient le losange **5**.
  5. Scratch, hexagone de 5 cm avec 10 pas pour 1 cm : répéter **6** fois, avancer de **50** pas, tourner de **60** degrés.
  6. Le script qui trace le motif : répéter 6 fois « hexagone, tourner de 60 degrés » (script **C**).
- **⑲** Pentagone régulier de côté 20 cm, homothétie de centre A et de rapport 3/4.
  1. 20 × 3/4 = 15 cm.
  2. 688,19 × 0,75² ≈ 387,11 cm².
  3. L'angle MBC mesure 180 − 108 = 72°.
  4. Scratch : A = 5, B = 72, C = 200, D = 10.

**Autres vrais sujets, à placer dans les leçons** (tous lus ; réponses recalculées)
| Leçon | Sujet | Réponse |
|---|---|---|
| sy7 | Antilles-Guyane, 30 juin 2026, question 2 : symétrique de K par rapport à O, sur quadrillage | M |
| sy9 | Polynésie, 7 septembre 2026, exercice 4 : panneaux qui ont un centre de symétrie | sens interdit : oui (les autres panneaux seront redessinés ou écartés) |
| sy10 | Amérique du Nord, 4 juin 2019 : hexagone ABCDEF, image de CDEO par la symétrie de centre O ; image de [AO] par la symétrie d'axe (CF) | FABO ; [EO] |
| sy14 | Centres étrangers, 18 juin 2026, question 2 : translation qui transforme le motif 2 en 6 ; image de 4 | 8 |
| sy14 | Amérique du Nord, 4 juin 2019 : pavage d'hexagones, 2 devient 12 ; image de 14 | 19 |
| sy16 | Amérique du Nord, 3 juin 2021 : huit carrés, 1 devient 2 ; image de 8 | 1 |
| sy16 | Métropole, 28 juin 2021 : dix pentagones, 36° entre deux voisins ; de 1 à 3 | 72° |
| sy17 | Asie, 25 juin 2018, exercice 6 : cinq figures régulièrement espacées | rapport 3 ; figure C ; figure B |
| sy18 | Antilles-Guyane, 30 juin 2026, exercice 1 : ABM est l'image de AET | −2,5 |
| sy19 | Métropole, 28 juin 2021 : homothétie de rapport 2, aire du motif | 4 fois |
| sy20 | Amérique du Sud, 25 novembre 2026, question 4 : passer de ABC à EDF | symétrie centrale |

## Déjà dans l'app (à ne pas répéter)
| Déjà là | Leçon | Ce que fait ce chapitre |
|---|---|---|
| Médiatrice d'un segment, construction au compas | an8 (6e) | sy4 : elle devient l'axe ; la construction est rappelée, pas refaite |
| Le demi-tour, dans des démonstrations (propriétés admises) | an12, an13, an17, an18, an19 (5e) ; th9 (3e) | sy6 à sy8 l'apprennent vraiment ; relier ces leçons à sy8 |
| Parallélogramme : propriétés et preuves | an17, an18 (5e) | sy9 et sy12 s'en servent |
| Agrandissement et réduction, rapport k | p16 (4e) | sy17 : on ajoute un centre et une position |
| Aires × k², volumes × k³ | av19, av20 (4e) | sy19 : même règle, avec une homothétie |
| Papillon de Thalès | th9 à th12 (3e) | sy18 : lien avec le rapport négatif, sans refaire les calculs |
| Triangles semblables, rapport entre les longueurs | an25 à an27 (3e) | une phrase en sy19 |
| Polygone avec Scratch | an24 (4e) | sy21 et sy22 : mêmes blocs |
| Axe de symétrie d'une parabole | chapitre Fonctions | rien de plus |
| Lexique | aucune fiche sur les transformations ; « image » existe pour les fonctions | fiches nouvelles ; « image d'une figure » séparée |

## Laissé de côté
- **Vecteurs**, somme de vecteurs, relation de Chasles (3e, programme 2026) : en vigueur en 2028 seulement.
- **Frises avec Scratch** (bloc personnalisé) : pour le futur chapitre de programmation.
- **Enchaîner deux transformations** : non demandé.

## Choix qui reviennent au propriétaire
1. **Découpage** : 22 leçons en 5 lots, avec une évaluation par classe. *Conseillé.*
2. **3e : rotation et homothétie, ou vecteurs ?** Le texte de 2026 remplace rotation et homothétie par les vecteurs, mais en 3e il ne s'applique qu'à la rentrée 2028. *Conseillé* : rotation et homothétie maintenant ; aucun vecteur, à ajouter en 2028.
3. **Homothétie de rapport négatif** (sy18) : demandée par les repères de 2019, et tombée au brevet en juin 2026. *Conseillé* : la garder, non facultative.
4. **Vocabulaire en 5e** : « demi-tour » et « symétrie centrale ». *Conseillé* : employer les deux ; « demi-tour » pour le geste, « symétrie centrale » pour nommer et rédiger.
5. **Brevets** : les losanges (toutes les transformations) et les pentagones (homothétie et Scratch). *Conseillé.*
6. **Leçons déjà vues en classe** : à compléter, par classe (ou « aucune »).

Code : chapitre `sym`, préfixe `sy`, fiche mémo `sym0` (un identifiant distinct du chapitre), à la fin de `CHAPTER_ORDER`, thème « Géométrie ». Code de reprise : une entrée à la fin de `Recovery.CH`, `since: 16` ; « Travail de la classe » : `sym` à la fin de `CHAPS`.
