# Multiples, diviseurs et nombres premiers, lot 3 : dv8 à dv12 (5e), jeu et évaluation

> Build 163, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `multiples_diviseurs_decoupage.md`.

## Fichiers
`2-div3.js` (25 modèles, arcs, programme), `2-course-div3.js` (cours), `HiddenGames` dans `2-div-games.js` et son écran dans `8-ui-div-games.js`. Écrans : `outils/verif/divisibilite.js` (`l8` à `l12`, `j`, `e`, `y` ; dernier argument = classe, 2 pour la 5e).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| dv8 | 738 places, 2 025 et 2 026, 57 864 | choisir un nombre, partage en étapes, par 3 et/ou 9, nombre à ajouter, deux critères à la fois | 529 se termine par 9 |
| dv9 | 420 livres, 387, 1 000 feuilles, 371 de tête | diviseur, partage en étapes, multiple, couper en deux multiples, lire la calculatrice | 250 ÷ 4 = 62,5 |
| dv10 | 60 (arcs et programme), 36, 10 dans le programme | compter, en étapes, lire le programme, nombre impair de diviseurs, rectangles | s'arrêter à 5 pour 48 |
| dv11 | 36 stylos et 48 gommes, 60 BD et 84 romans, 90 macarons et 54 éclairs | maximum, en étapes, contenu d'un lot, nombre impossible, entre deux bornes | diviser un seul des deux nombres |
| dv12 | bus 12 et 18 min, médiathèque 6 et 8 jours, bateaux 16 et 20 min | durée, heure en étapes, nombre de passages, une durée possible, nombre de fois | additionner les durées |

## Choix
- Démontrées : dv8 (738 = 7 × 99 + 3 × 9 + 7 + 3 + 8) et dv10 (les diviseurs vont par paires). Les autres leçons sont des méthodes.
- Calculatrice proposée en dv9 (diviseur, partage, multiple, affichage), pas dans l'astuce de calcul mental. Jamais en dv8.
- dv10 : le programme utilise le vrai bloc Scratch « modulo », expliqué dans la page.
- Jeu « Le chiffre caché » : 4 manches (par 3, par 9, par 2 et 3, puis 4 chiffres). Il faut **tous** les chiffres. Chaque erreur est expliquée ; aide après 2 erreurs. Le premier chiffre n'est jamais caché.
- Évaluation de 5e : 2 questions de 6e, 8 de 5e. Elle sert aussi en 4e et en 3e, avec la mention « Niveau des questions : 5e », jusqu'aux lots suivants.
- 5 leçons en 5e : pas d'étapes (à partir de 6).

## Relecture : défauts corrigés
- Faux bloc Scratch (« reste de 60 / d ») remplacé par « 60 modulo d ».
- « Après combien de minutes… » avec une réponse qui n'était pas la première rencontre : question reformulée (« Au bout de laquelle de ces durées… »).
- Encadrement trop serré qui donnait la réponse (« plus de 2 et moins de 4 »).
- Phrases coupées avant un nombre, liste de paires illisible, titre court « Se retrouver » peu clair.
- Aires et volumes : le tirage d'un dessin de prisme abandonnait après 60 essais ; un texte pouvait alors toucher un trait (environ 1 fois sur 8 000 en av15). Limite portée à 400 essais.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé seul (800 tirages par modèle) ; égalités du cours et des explications recalculées ; jeu vérifié sur 1 600 nombres ; tous les écrans vus à 360 × 740.
