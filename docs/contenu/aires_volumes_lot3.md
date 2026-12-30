# Longueurs, aires et volumes, lot 3 : av8 à av12 (5e), jeu, touche π

> Build 156, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `aires_volumes_decoupage.md`. Suite : lot 4 (volumes de 5e et évaluation de 5e).

## Fichiers
`2-aire5.js` (25 modèles et figures), `2-course-aire5.js` (cours), suite de `2-aire-games.js` (`HeightGames`) et de `8-ui-aire-games.js` (jeu), `CONFIG.AIRE_GAMES`, `5-engine-calc.js` (touche π). Écrans : `outils/verif/aires.js` (`l8` à `l12`, `h` = jeu et calculatrice).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| av8 | triangle de 14 cm et 8 cm, voile, hauteur à l'extérieur | aire lue sur la figure, prix en étapes, choisir le calcul, retrouver une longueur, médiane | un côté pris pour la hauteur |
| av9 | parallélogramme de 11 cm et 6 cm, place de parking, deux bases | aire lue sur la figure, prix de plusieurs pièces, choisir le calcul, retrouver une longueur, comparer au triangle | produit des deux côtés |
| av10 | pizza, couvercle, demi-disque | aire arrondie, prix en étapes, valeur exacte, choisir le calcul, demi-disque, quart ou rayon | périmètre à la place de l'aire |
| av11 | maison, coin coupé, fenêtre, allée | aire lue sur la figure, demi-disque ou disque retiré, choisir le calcul, bande autour, couronne ou trapèze | coin compté deux fois |
| av12 | étagère, carreaux, peinture | deux unités, carreaux ou mur à peindre, conversions, choisir le calcul, nombre de pots | mètres multipliés par des centimètres |

## Jeu « Touche la hauteur »
Six figures à réussir (triangles, parallélogrammes, souvent tournés). La base est en orange, trois segments numérotés partent du sommet opposé. On touche la hauteur sur la figure ou son numéro, puis on choisit le calcul de l'aire. Après une erreur : explication et nouvelle figure.

## Choix
- Statuts : triangle et parallélogramme démontrés quand la hauteur est dans la figure, admis sinon ; médiane démontrée (demandé par le programme 2026) ; disque illustré (parts rangées), puis admis ; av11 et av12 sont des méthodes.
- π : valeur exacte d'abord, puis arrondie avec la touche π (3,14 reste en 6e).
- Le trapèze est traité par découpage, sans formule.
- Sources : brevet 2026 série générale (triangle AED), brevet Polynésie septembre 2026 (disque de 6 cm de diamètre).

## Relecture : défauts corrigés
- Une mesure pouvait toucher un angle droit ou se lire sur le mauvais côté : `AireKit.lay` refuse maintenant ces places. Un tirage sans place est relancé ; le type de triangle est choisi avant, sinon les hauteurs à l'extérieur devenaient rares.
- Choix du type « 13,333333 m² » dans e8 : supprimés.
- Médiane : le codage de [BM] était caché par la hauteur.

## Contrôles
Réponses recalculées depuis l'énoncé ou la figure ; proportions des figures mesurées sur le tracé ; aucun texte sur un trait ; 200 parties du jeu contrôlées ; tous les écrans vus à 360 × 740 ; énoncés cachés et Cahier vérifiés.
