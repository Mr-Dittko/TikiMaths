# Symétries et transformations, lot 2 : sy6 à sy10 (5e)

> Build 177, 31/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `symetries_transformations_decoupage.md`.

## Fichiers
`2-sym2.js` (ajouté à `SymKit` : 25 modèles ; `twinO` = deux triangles symétriques par rapport à O, `frieze` = frise de 6 motifs, `hexa` = hexagone et ses 6 triangles), `2-course-sym2.js` (cours), `CenterGames` dans `2-sym-games.js` et `manipSymCenter` dans `8-ui-sym-games.js` (jeu « Trouve le centre »). `sheet` accepte maintenant des centres (`centers`). Tests : fin de `tests/parties/17-symetries.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| sy6 | carte à jouer, drapeau qui tourne (animation) | quel geste ; sommets et segments en étapes ; quatre dessins ; situations ; phrases | pli pris pour un demi-tour |
| sy7 | O milieu de [MM′], compas, quadrillage | quel point ; construction en étapes ; longueurs ; milieu et symétrique ; trajet | rester sur la même ligne |
| sy8 | triangle 4, 5, 7 cm ; 9 cm et 74° ; prouver que deux droites sont parallèles | longueur ; quadrilatère en étapes ; quelle droite ; angle ; phrases | symétrie axiale : pas toujours parallèles |
| sy9 | sens interdit, parallélogramme, étoile, rectangle | quelle figure ; sommets opposés en étapes ; lettres ; quel point ; centre et axes | triangle équilatéral : 3 axes, aucun centre |
| sy10 | frise, pavage de triangles, hexagone | quel motif ; frise en étapes ; hexagone ; aire ; quelle symétrie | oublier de dire le centre ou l'axe |

## Choix
- « Demi-tour » pour le geste, « symétrie centrale » pour nommer et rédiger (décision du découpage).
- Statuts : sy7 démontrée (angle plat et distance au centre) ; sy9 démontrée (diagonales du parallélogramme) ; sy8 constatée au papier calque, puis admise ; sy6 et sy10 : définitions et méthodes.
- Aucune calculatrice : les calculs sont dans les tables.
- **Jeu « Trouve le centre »** : six manches (triangle, quadrilatère, deux dessins, deux figures qui se touchent, une figure seule). Un point faux montre où le demi-tour envoie la figure ; l'aide relie deux sommets qui s'échangent.
- Évaluation de 5e : 10 questions. Lexique : 5 fiches.
- Seul le demi-tour est animé ; les autres gestes viendront avec leurs leçons.

## 2e relecture : défauts corrigés
- sy9 : le bilan disait qu'un triangle n'a jamais de centre, sans que la leçon l'ait dit avant : ajouté au piège.
- sy8 : deux droites symétriques, il manquait « O n'est pas sur la droite » ; figures ajoutées aux deux exemples guidés ; mots pièges du texte à trous trop proches de la bonne réponse.
- sy6 : phrase à trous reformulée ; un motif trop proche de son demi-tour retiré.
- Dessins coupés au bord (quatre dessins), noms de points illisibles sur un trait, figures trop proches de O.
- Jeu : si le demi-tour sort du quadrillage, le message le dit (aucun pointillé n'est visible).
- sy10 : page de l'hexagone trop haute de 8 pixels.

## Contrôles
Réponses recalculées depuis l'énoncé et la figure (250 tirages par modèle), figures du cours relues, un seul centre possible à chaque manche (400 parties), tous les écrans à 360 × 740 et le jeu joué jusqu'à la victoire : 0 défaut.
