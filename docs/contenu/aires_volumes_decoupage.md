# Chapitre Longueurs, aires et volumes : découpage (6e à 3e)

> **Statut** : **validé le 30/12/2026 (« OK pour tout »)** : 25 leçons, 6 lots, évaluation en 6e, deux brevets, p19 passée en 4e. Leçons vues en classe : **aucune**. Écrit par Claude, sans Gemini. **Lot 1 en ligne (build 154)** : `aires_volumes_lot1.md`. **Lot 2 en ligne (build 155)** : `aires_volumes_lot2.md`. **Lot 3 en ligne (build 156)** : `aires_volumes_lot3.md`. **Lot 4 en ligne (build 157)** : `aires_volumes_lot4.md`. **Lot 5 en ligne (build 158)** : `aires_volumes_lot5.md`. **Lot 6 en ligne (build 159)** : `aires_volumes_lot6.md`. Chapitre complet.
> **Fil conducteur** : mesurer, c'est compter des unités (des centimètres, des carrés, des cubes). Une formule sert à compter plus vite. Ensuite, presque tout s'écrit « aire de la base × hauteur ».
> **Prérequis** : multiplier des décimaux, remplacer une lettre par un nombre. En 4e et en 3e : rapport k (p16), Pythagore.

## Leçons
| Leçon | Classe | Titre | Une idée (exemple principal) | Erreur fréquente | Source |
|---|---|---|---|---|---|
| av1 | 6e | Convertir des longueurs | Une affiche de 1,2 m : 120 cm, car 1 m = 100 cm | Déplacer la virgule dans le mauvais sens | ① |
| av2 | 6e | Le périmètre | Le tour du jardin : carré, rectangle, polygone | Oublier les côtés dont la longueur n'est pas écrite | ② |
| av3 | 6e | Le périmètre d'un disque | Une roue de 70 cm de diamètre fait un tour : π × 70, soit environ 220 cm | Prendre le rayon pour le diamètre | ③ |
| av4 | 6e | Périmètre d'une figure composée | Une piste : deux lignes droites et deux demi-cercles | Compter les traits intérieurs | ④ |
| av5 | 6e | L'aire du rectangle et du carré | 4 rangées de 7 carreaux, donc 4 × 7 = 28 | Confondre aire et périmètre | ⑤ |
| av6 | 6e | Convertir des aires | 1 dm² = 100 cm², 1 m² = 100 dm² | Croire que 1 m² = 10 dm² | ⑥ |
| av7 | 6e | Le volume en cubes | Compter les cubes de 1 cm d'arête, couche par couche | Oublier les cubes cachés | ⑦ |
| av8 | 5e | L'aire d'un triangle | La moitié d'un rectangle : base × hauteur ÷ 2 | Prendre un côté à la place de la hauteur | ⑧ |
| av9 | 5e | L'aire d'un parallélogramme | On découpe, on recolle : un rectangle | Multiplier les deux côtés | ⑨ |
| av10 | 5e | L'aire d'un disque | Une pizza de 15 cm de rayon : π × 15 × 15 | Calculer 2 × π × r, ou garder le diamètre | ⑩ |
| av11 | 5e | L'aire d'une figure composée | Découper et ajouter, ou compléter et retirer | Compter deux fois la partie commune | ⑨ |
| av12 | 5e | Problèmes d'aires et d'unités | Peindre un mur, carreler une pièce : même unité avant de calculer | Multiplier des mètres par des centimètres | ⑪ |
| av13 | 5e | Le volume du pavé droit | Une couche, puis le nombre de couches : L × l × h | Ajouter les trois dimensions | ⑫ |
| av14 | 5e | Litres et mètres cubes | 1 L = 1 dm³, 1 mL = 1 cm³, 1 m³ = 1 000 L | Croire que 1 m³ = 100 L | ⑬ |
| av15 | 5e | Le volume d'un prisme droit | Une tente : aire du triangle × longueur de la tente | Prendre pour base la face posée au sol | ⑫ |
| av16 | 5e | Le volume d'un cylindre | Une boîte de conserve : aire du disque × hauteur | Garder le diamètre | ⑩ |
| av17 | 4e | Le volume d'une pyramide | Le tiers du prisme de même base et de même hauteur ; pyramide du Louvre | Oublier de diviser par 3 | ⑭ |
| av18 | 4e | Le volume d'un cône | Trois cônes remplissent un cylindre | Prendre la génératrice pour la hauteur | ⑭ |
| av19 | 4e | Agrandir : les aires | Longueurs × 3, donc aires × 9 (× k²) | Multiplier l'aire par k | ⑮ |
| av20 | 4e | Agrandir : les volumes | Arêtes × 2, donc volume × 8 (× k³) | Multiplier le volume par k | ⑮ |
| av21 | 3e | Le volume d'une boule | Une boule de glace : 4/3 × π × r³ | Calculer r² à la place de r³ | ⑯ |
| av22 | 3e | Volume d'un solide composé | Un silo : cylindre et demi-boule ; un gobelet : grand cône moins petit cône | Compter une boule entière pour une demi-boule | ⑰ |
| av23 | 3e | Retrouver une dimension | 25 cL dans un verre cylindrique : hauteur = volume ÷ aire de la base | Diviser par le rayon ; oublier de convertir | ⑱ |
| av24 | 3e 🎓 | Brevet : la piscine octogonale | Aires, volume, puis durée de remplissage | | ⑲ |
| av25 | 3e 🎓 | Brevet : les bonbons en gélule | Cylindre et deux demi-boules, puis litres et mm³ | | ⑳ |

Et une fiche mémo (`avm`), quatre pages (une par classe). Soit **25 leçons** : 7 en 6e, 9 en 5e, 4 en 4e, 5 en 3e dont 2 brevets. Aucune n'est facultative : toutes sont dans les programmes en vigueur.

**À placer dans les leçons**
- av2, av5 : deux figures de même aire et de périmètres différents (contre-exemple).
- av8 : la médiane partage un triangle en deux triangles de même aire (demandé en 5e, à démontrer).
- av10 à av16 : valeur exacte avec π, puis valeur arrondie. En 6e, on utilise 3,14.
- av18 : si seule la génératrice est donnée, Pythagore donne la hauteur (un seul exercice).

**Démonstrations** (le statut est écrit dans la page)
| Statut | Leçons |
|---|---|
| Démontrée | av6 (carré quadrillé), av8 et av9 (découpage), av19 et av20 (sur le rectangle et le pavé) |
| Vérifiée sur un exemple | av5 et av13 (carreaux, cubes, dimensions entières) |
| Illustrée, puis admise | av10 (disque découpé en parts), av15 et av16 |
| Admise | av3 (le quotient périmètre ÷ diamètre est toujours π), av17, av18, av21 |
| Sans objet (méthode) | av1, av2, av4, av7, av11, av12, av14, av22, av23 |

## Étapes (à partir de 6 leçons dans une classe)
- **6e** : *Mesurer un contour* (av1 à av4) ; *Mesurer une surface, un solide* (av5 à av7).
- **5e** : *Calculer une aire* (av8 à av12) ; *Calculer un volume* (av13 à av16).
- 4e et 3e : une liste suffit ; 🎓 brevets à part.

## Lots
| Lot | Leçons | En plus |
|---|---|---|
| 1 | av1 à av4 (6e) | lexique : périmètre, cercle, disque, rayon, diamètre, π |
| 2 | av5 à av7 (6e) | jeu « Le jardin de Tiki », évaluation de 6e, lexique : aire, volume |
| 3 | av8 à av12 (5e) | jeu « Touche la hauteur », lexique : hauteur, base d'une figure, médiane d'un triangle, parallélogramme ; touche π de la calculatrice |
| 4 | av13 à av16 (5e) | évaluation de 5e, lexique : pavé droit, prisme droit, cylindre, contenance |
| 5 | av17 à av20 (4e) | jeu « Combien de fois ? », évaluation de 4e, lexique : pyramide, cône, génératrice |
| 6 | av21 à av25 (3e) | jeu « Assemble le solide », évaluation de 3e, fiche mémo, lexique : boule, sphère ; dernière relecture |

- **Le jardin de Tiki** (6e) : toucher des carreaux pour obtenir une aire **et** un périmètre donnés. Toute forme exacte est acceptée.
- **Touche la hauteur** (5e) : un triangle ou un parallélogramme, une base en couleur ; toucher la hauteur qui va avec, puis le bon calcul.
- **Combien de fois ?** (4e) : un récipient, un autre ; prévoir le nombre de remplissages (3 cônes pour 1 cylindre, 8 petits cubes pour un cube d'arête double), puis voir l'animation.
- **Assemble le solide** (3e) : choisir les morceaux (cylindre, cône, boule, demi-boule) et « ajouter » ou « retirer » pour calculer le volume du solide affiché.
- **Évaluations** : 10 questions par classe, 6e comprise.
- **Dessins à créer** : figures cotées et codées, quadrillage, disque et demi-disques, empilements de cubes, solides en perspective cavalière (pavé, prisme, cylindre, pyramide, cône, boule, assemblages).

## Citations officielles (mot pour mot)
- ① BO 2025, 6e : « L’élève sait convertir en mètre une longueur donnée dans une autre unité, multiple ou sous-multiple du mètre. »
- ② BO 2025, 6e : « Il sait que le périmètre d’une figure plane est la longueur de son contour. L’élève sait calculer le périmètre d’un carré et d’un rectangle. »
- ③ BO 2025, 6e : « Savoir que le périmètre du disque est proportionnel à son diamètre » ; « Calculer le périmètre d’un disque »
- ④ BO 2025, 6e : « Calculer des périmètres de figures composées » ; « Résoudre des problèmes impliquant des longueurs »
- ⑤ BO 2025, 6e : « Connaître la formule de l’aire d’un carré ou d’un rectangle » ; « Calculer l’aire d’un carré ou d’un rectangle »
- ⑥ BO 2025, 6e : « Effectuer des conversions d’aire » ; exemples Éduscol, 6e, après les conversions entre m², dm² et cm² : « Les autres conversions d’aire ne figurent pas au programme. »
- ⑦ BO 2025, 6e : « Connaître l’unité centimètre cube » ; « Comparer des volumes » ; « Déterminer un volume »
- ⑧ BO 2026, 5e : « Calculer l’aire d’un triangle. » ; « Démontrer qu’une médiane partage un triangle en deux triangles d’aires égales. »
- ⑨ BO 2026, 5e : « Savoir calculer l’aire d’un parallélogramme et de figures complexes. »
- ⑩ BO 2026, 5e : « Calculer l’aire du disque, le volume du cylindre de révolution. »
- ⑪ BO 2026, 5e : « Résoudre des problèmes faisant appel à des conversions d’unités de longueur et d’unités d’aires. »
- ⑫ BO 2026, 5e : « Calculer le volume du cube, du pavé droit, du prisme droit. »
- ⑬ BO 2026, 5e : « Connaitre et convertir des unités usuelles (volume et capacité). »
- ⑭ BO 2020 : « Volume d’un prisme, d’une pyramide, d’un cylindre, d’un cône, d’une boule. » ; attendus Éduscol, 4e : « Il calcule le volume d’une pyramide, d’un cône. »
- ⑮ BO 2020 : « Utiliser un rapport de réduction ou d'agrandissement (architecture, maquettes) pour calculer des longueurs, des aires, des volumes. » ; repères 2019 : effet « d’un agrandissement ou d’une réduction » placé en 4e.
- ⑯ Attendus Éduscol, 3e : « Il calcule le volume d’une boule. »
- ⑰ Attendus Éduscol, 3e : « Il calcule les volumes d’assemblages de solides étudiés au cours du cycle. »
- ⑱ BO 2020 : « Mener des calculs impliquant des grandeurs mesurables, notamment des grandeurs composées, exprimer les résultats dans les unités adaptées. »
- ⑲ Brevet, Martinique, 3 juillet 2024, exercice 5 (sujet lu, recueil APMEP 2024).
- ⑳ Brevet, Centres étrangers, 18 juin 2026, exercice 2, partie A (sujet lu, recueil APMEP 2026).

## Les deux brevets (recopiés, puis recalculés par programme)
- **⑲** Carré ABCD de 5 m de côté ; on retire aux quatre coins des triangles rectangles isocèles identiques ; EF = 2,2 m. L'octogone obtenu est la surface d'une piscine de 1,50 m de haut.
  1. AE = (5 − 2,2) ÷ 2 = 1,4 m. Aire de AEL : 1,4 × 1,4 ÷ 2 = 0,98 m². Aire de l'octogone : 25 − 4 × 0,98 = 21,08 m².
  2. Remplie aux trois quarts de la hauteur : 21,08 × 1,125 = 23,715, soit environ 24 m³.
  3. Robinet de 12 L/min : 24 000 ÷ 12 = 2 000 min, soit 33 h 20 min.
- **⑳** Gélule de 15 mm de long : un cylindre et deux demi-boules de 2,5 mm de rayon.
  1. Hauteur du cylindre : 15 − 2 × 2,5 = 10 mm.
  2. Cylindre : 62,5π, soit environ 196 mm³. Les deux demi-boules : environ 65 mm³. Total : environ 261,8 mm³. Léa a raison (entre 260 et 262).
  3. 83 L = 83 000 000 mm³, soit environ 317 000 bonbons. Plus de 300 000 : oui.

**Autres vrais sujets, à placer dans les leçons** (tous lus et recalculés)
| Leçon | Sujet | Réponse |
|---|---|---|
| av2 | Métropole, 30 juin 2026, question 8 : périmètre d'un rectangle de 10 mm sur 5 mm | 30 mm |
| av8 | Brevet 2026 (sujet officiel), exercice 1 : aire du triangle AED, rectangle en E, 4,8 cm et 5,5 cm | 13,2 cm² |
| av10 | Polynésie, 7 septembre 2026, question 8 : aire d'un disque de 6 cm de diamètre | π × 3² |
| av13 | Asie, 15 juin 2026, question 3 : pavé de 4,5 cm sur 4 cm sur 10 cm | 180 cm³ |
| av17 | Amérique du Sud, 25 novembre 2026, exercice 3 : pyramide du Louvre (côté 35,4 m, hauteur 21,6 m) | environ 9 000 m³ |
| av20 | Centres étrangers, 10 juin 2024 : chapeau conique rempli à mi-hauteur | 1/8 = 12,5 %, donc moins de 15 % |
| av21 | Métropole, 30 juin 2026, exercice 3 : boules de 2,5 cm de rayon, 1 000 cm³ de plastique | environ 65 cm³ ; 15 boules |
| av22 | Asie, 15 juin 2026, exercice 2 : gobelet (rayons 4,5 et 1,8 cm, hauteurs 20 et 8 cm) | environ 424 − 27 = 397 cm³ |
| av23 | Amérique du Sud, 27 novembre 2025, exercice 5 : 25 cL dans un verre de 5 cm de diamètre | environ 12,7 cm |

## Déjà dans l'app (à ne pas répéter)
| Déjà là | Leçon | Ce que fait ce chapitre |
|---|---|---|
| Rapport k, longueurs seulement | p16 (4e) | av19 et av20 : aires et volumes, avec un rappel d'une question |
| Échelles | p6, p9 | rien de plus |
| L = 2πr comme exemple de proportionnalité | p15 (4e) | av3 construit la formule, en 6e |
| Débits, masse volumique, 1 m³ = 1 000 L | p15, p19 | av14 explique d'où vient l'égalité ; débit seulement dans le brevet |
| Probabilités avec des aires, disque compris | pb10 (4e) | ajouter un lien vers av10 |
| Aire du carré et racine carrée | py2, py3 | rien de plus |
| Aire d'un rectangle avec x | c8, fn13, e18 | rien de plus : ici, pas de lettre inconnue |
| Préfixes kilo, milli… | pu6 (4e) | av1 : seulement les unités de longueur de 6e |

- **Aucune question d'entraînement** sur ce thème dans la série mélangée, et aucune fiche de lexique sur le périmètre, l'aire ou le volume. Rien à reclasser.
- **Calculatrice** : elle n'a pas de touche π, il faut l'ajouter (lot 3).

## Demandé par les programmes, mais laissé de côté ici
- **Espace** : patrons, perspective, sections de solides, sphère terrestre. Assez pour un chapitre à part.
- **Durées et horaires** (6e, 5e) : absents de l'app.
- **Grandeurs produits**, comme l'énergie en kWh (4e) : une leçon à ajouter plus tard en Proportionnalité.
- **p19** (km/h en m/s, débits) était classée en 3e ; les attendus de 2019 placent ces conversions en **4e** : elle y est passée au build 154.
- Homothétie, symétries, translations : chapitre de géométrie.

## Choix (tous validés le 30/12/2026)
1. **Découpage** : 25 leçons en 6 lots, de la 6e à la 3e.
2. **Évaluation de 6e** : oui, car il y a 7 leçons de 6e (il n'y en a pas en Statistiques ni en Probabilités).
3. **Brevets** : piscine octogonale et bonbons en gélule.
4. **Laissés de côté** (liste ci-dessus) : d'accord pour plus tard ? Et passer p19 en 4e ?
5. **Leçons déjà vues en classe** : à compléter.

Code : chapitre `aire`, préfixe `av`, fiche mémo `avm`, à la fin de `CHAPTER_ORDER`, thème « Géométrie ». Bloc de reprise : version 14, 32 cases.
