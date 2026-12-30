# Angles, triangles et quadrilatères : lot 3 (5e, an11 à an15)

Écrit par Claude le 30/12/2026. Découpage : `angles_triangles_quadrilateres_decoupage.md`. Fichiers : `js/2-ang3.js` (25 modèles), `js/2-course-ang3.js` (cours), jeu « Trois baguettes » dans `2-ang-games.js` et `8-ui-ang-games.js`.

## Choix
- « Sécante » est expliquée une seule fois, en an11 (échelle contre deux étagères).
- an11 donne seulement les noms : aucune question n'y demande une mesure, car « égaux si parallèles » arrive en an12.
- Preuves d'an12 et d'an13 : avec un demi-tour autour du milieu O. Les deux propriétés du demi-tour sont admises, et c'est écrit.
- an14 : preuve avec la parallèle passant par un sommet ; un vrai sujet (Asie, 15 juin 2026, exercice 4 : 30°).
- an15 : trois cas (triangle, trop court, points alignés). On compare toujours la plus grande longueur à la somme des deux autres.
- Pas de calculatrice : les calculs sont courts et sont la compétence travaillée.

## 2e relecture (corrigé avant publication)
- Mesures écrites plus près d'un autre angle que du leur : option `own` de `AngKit.fig`.
- Figure fausse dans `e14` : un test vérifie maintenant que chaque arc va d'un côté tracé à l'autre.
- La description des figures d'an13 donnait la réponse (« ne sont pas parallèles ») : retiré.
- « Correspondants » coupé en deux colonnes : `UI.twoCols` passe les réponses sur une colonne dès qu'un mot a 14 lettres (tous les chapitres).
- Lexique : le thème « Pythagore » devient « Triangles », avec les fiches des triangles ; le thème « Angles » débordait.
