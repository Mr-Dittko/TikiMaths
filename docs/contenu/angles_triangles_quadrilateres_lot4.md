# Angles, triangles et quadrilatères : lot 4 (5e, an16 à an20)

Écrit par Claude le 30/12/2026. Découpage : `angles_triangles_quadrilateres_decoupage.md`. Fichiers : `js/2-ang4.js` (25 modèles), `js/2-course-ang4.js` (cours), jeu « Le quatrième sommet » (`CornerGames` dans `2-ang-games.js`, écran dans `8-ui-ang-games.js`).

## Choix
- an16 : trois droites pour un même triangle, puis le triangle rectangle (centre du cercle au milieu de l'hypoténuse). Propriétés constatées puis admises. Aucune aire : av8 l'a déjà fait.
- an17 : définition par les côtés opposés parallèles ; propriétés démontrées par le demi-tour (propriétés du demi-tour admises). Deux constructions : compas, puis milieu des diagonales.
- an18 : trois preuves (diagonales, côtés parallèles, côtés égaux). Celle des côtés égaux est admise, et c'est écrit. « Non croisé » est précisé à chaque fois.
- an19 : rectangle = parallélogramme avec un angle droit ; losange = avec deux côtés voisins égaux ; carré = les deux.
- an20 : toujours « d'abord parallélogramme, puis ce qu'il a en plus ». Vrais sujets : Amérique du Nord, 3 juin 2026, question 3 (quatre moitiés égales) ; Polynésie, 26 juin 2026, question 9.
- Jeu : sur un quadrillage, tout point exact est accepté (jusqu'à trois pour un parallélogramme).
- Évaluation de 5e : dix questions, une par leçon ; elle sert aussi en 4e et en 3e en attendant (`evalTop: 2`).
- Pas de calculatrice : les calculs sont courts.

## 2e relecture (corrigé avant publication)
- Mesure d'angle écrite hors du parallélogramme : option `own`.
- Longueur d'une demi-diagonale trop près d'un côté : elle passe dans l'énoncé.
- Une question parlait d'une hauteur en dehors du triangle sans que le cours le montre : page ajoutée.
- Titre trop long qui poussait la croix hors de l'écran (an18, et an11 d'un pixel) : titres raccourcis, et `verif/chapitre.js` signale maintenant tout bouton hors de l'écran.
- Fin d'évaluation à 90 % : l'écran dépassait de 15 px (tous les chapitres) ; bouton « Voir la correction » raccourci.
- Lexique : le thème « Angles » débordait avec les deux nouvelles fiches ; « bissectrice » passe dans « Triangles » et « rapporteur » dans « Mesures ».
