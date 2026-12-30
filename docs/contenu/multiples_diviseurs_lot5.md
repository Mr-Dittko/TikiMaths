# Multiples, diviseurs et nombres premiers, lot 5 : dv18 à dv22 (3e), fiche mémo, jeu et évaluation

> Build 165, 30/12/2026. Écrit et relu par Claude, sans Gemini. Dernier lot. Découpage : `multiples_diviseurs_decoupage.md`.

## Fichiers
`2-div5.js` (25 modèles, roues dentées `DivKit.gears`), `2-course-div5.js` (cours et fiche mémo `dvm`), `BeaconGames` dans `2-div-games.js` et son écran dans `8-ui-div-games.js`. Écrans : `outils/verif/divisibilite.js` (`l18` à `l23`, `j`, `e`, `y` ; dernier argument = classe, 4 pour la 3e).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| dv18 | 2 220, 1 323, 319 | décomposer, en étapes, retrouver le nombre, exposant, plus petit facteur premier | 2³ n'est pas 2 × 3 |
| dv19 | ampoules 153 s et 187 s, pilotes 60 s et 72 s | multiple commun, en étapes, bon calcul, nombre de tours, problème | multiplier les deux durées |
| dv20 | 24 et 36 dents, 40 et 15 dents, vélo 44 et 16 dents | tours de A, en étapes, tours de A et B, tours de B, nombre de dents | « autant de tours » |
| dv21 | 39 salades, 78 carottes, 51 aubergines | diviseur commun à trois nombres, en étapes, reste ou manque, multiple entre deux nombres, contenu | oublier la troisième quantité |
| dv22 | circuits de 280 s et 350 s | durée, en étapes, nombre de tours, minutes et secondes, qui finit un tour | compter un seul repos |

## Choix
- Sujets de brevet : Polynésie, juin 2023 (dv19) ; Nouvelle-Calédonie, décembre 2023, exercice 2 (dv21) ; Centres étrangers, juin 2024, exercice 2 (dv22). Les énoncés sont adaptés et le cours dit « D'après ».
- dv19 : méthode vérifiée sur un exemple, puis admise. dv18 et dv20 : méthodes.
- Calculatrice proposée dans les cinq leçons : les calculs sont longs, la méthode est la compétence visée.
- Décompositions avec puissances : à choisir (le clavier n'a pas d'exposant).
- Jeu « Les deux phares » : 3 manches de plus en plus longues ; chaque erreur est expliquée ; aide après 2 erreurs ; les éclairs défilent jusqu'à la rencontre (image finale directe si les animations sont réduites).
- Évaluation de 3e : 3 questions de 4e, 7 de 3e.

## Relecture : défauts corrigés
- Exposant au-delà de 6 affiché « NaN » dans une réponse fausse.
- Énoncé de « Les deux circuits » trop long pour l'écran : raccourci. Durée « 60 min » supprimée.
- Repos de 7, 11, 13 s et phares de 74 s et 185 s : nombres plus simples.
- « 2⁴ × 11 » coupé en fin de ligne.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé seul ; dents des roues comptées ; jeu vérifié sur 900 tirages ; tout le chapitre (dv1 à dv22, fiche mémo, jeux, évaluations) contrôlé à 360 × 740.
