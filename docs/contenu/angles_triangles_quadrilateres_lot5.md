# Angles, triangles et quadrilatères : lot 5 (4e, an21 à an24)

Écrit par Claude le 30/12/2026. Découpage : `angles_triangles_quadrilateres_decoupage.md`. Fichiers : `js/2-ang5.js` (20 modèles), `js/2-course-ang5.js` (cours), jeu « Égaux ou pas ? » (`TwinGames` dans `2-ang-games.js`, écran dans `8-ui-ang-games.js`).

## Choix
- Texte en vigueur en 4e : programme de cycle 4 de 2020 (cas d'égalité des triangles) et repères de 2019 (lien avec la construction d'un triangle).
- an21 : « égaux » = superposables, retournement compris. Les sommets sont écrits dans le même ordre.
- an22 : trois cas, constatés puis admis. Deux contre-exemples dessinés : mêmes angles ; deux côtés et un angle non compris.
- an23 : la troisième information (côté commun, angle commun, angles opposés par le sommet). La preuve démontre les angles à la base du triangle isocèle, admis en 6e.
- an24 : on tourne de 180° moins l'angle ; 360° en tout pour un polygone régulier (vérifié sur deux exemples, puis admis). Vrai sujet : Asie, 15 juin 2026, exercice 4 (3 fois 40 pas, 120°).
- Évaluation de 4e : dix questions sur les quatre leçons ; elle sert aussi en 3e en attendant (`evalTop: 3`).
- Calculatrice proposée pour e24 seulement (360 ÷ 18…) ; ailleurs, les calculs sont courts.

## 2e relecture (corrigé avant publication)
- **Erreur de maths évitée** : avec deux côtés et un angle non compris, « on ne peut pas savoir » est faux si le côté opposé à l'angle est le plus long (un seul triangle possible). `AngKit._free` ne tire que des cas où deux triangles différents existent, et un test le vérifie.
- Deux fonctions du lot 5 écrasaient celles des lots 2 et 3 (même nom) : renommées ; un test interdit les noms en double dans `2-ang*.js`.
- Les figures de preuve sont vérifiées par le calcul : données vraies, triangles superposables, mauvaises réponses fausses. Les programmes Scratch sont exécutés par les tests.
