# Symétries et transformations, lot 3 : sy11 à sy14 (4e)

> Build 178, 31/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `symetries_transformations_decoupage.md`.

## Fichiers
`2-sym3.js` (ajouté à `SymKit` : 20 modèles ; `twinT` = triangle et son image, `paraT` = parallélogramme, `hexTile` = pavage de 18 hexagones, `triTile` = pavage de triangles), `2-course-sym3.js` (cours), `SlideGames` dans `2-sym-games.js` et `manipSymSlide` dans `8-ui-sym-games.js` (jeu « Glisse le motif »). `sheet` accepte des flèches (`arrows`) ; `frieze` : `hi` = { numéro du motif : classe }. Tests : fin de `tests/parties/17-symetries.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| sy11 | téléphérique, drapeau qui glisse (animation) | quelle figure ; sommets, segment et nom de la translation en étapes ; quatre dessins ; situations ; phrases | dire « B en A » au lieu de « A en B » |
| sy12 | quadrillage, parallélogramme ABDC, compas | quel point ; parallélogramme en étapes (jusqu'au périmètre) ; trajet, aussi en sens inverse ; ordre des lettres ; parallélogrammes particuliers | compter à partir de B |
| sy13 | patron de couture ; 8 cm et 35° ; prouver que deux droites sont parallèles | longueur ; triangle rectangle en étapes (angle, longueur, aire) ; quelle droite ; angle, parfois le troisième ; phrases | une image plus loin n'est pas plus grande |
| sy14 | frise, pavage d'hexagones, frise de demi-tours | frise de 8 motifs ; hexagones en étapes ; hexagones ; triangles ; motif glissé ou non | calculer avec les numéros au lieu de suivre le trajet |

## Choix
- **Aucun vecteur**, ni le mot, ni la notation : « la translation qui transforme A en B ». Sources : programme de 2020, repères et attendus de 4e (Éduscol, 2019).
- Le mot « image » est séparé de l'image d'un nombre par une fonction (sy11 et lexique).
- Statuts : sy13 constatée au papier calque, puis admise ; sy11, sy12 et sy14 : définitions et méthodes.
- Aucune calculatrice : les calculs sont courts.
- Le pavage d'hexagones s'inspire du brevet d'Amérique du Nord 2019 ; le dessin et les numéros sont les nôtres.
- **Jeu « Glisse le motif »** : six manches. Quatre flèches déplacent le motif, son trajet est écrit en mots, puis l'élève valide. Les deux dernières manches demandent « B en A ». L'aide montre le trajet entre les deux points.
- Évaluation de 4e : 10 questions. En 3e, les élèves ont celle de 4e jusqu'au lot 5. Lexique : 2 fiches.

## 2e relecture : défauts corrigés
- Quatre dessins : la question parlait de couleurs (orange, verte), difficile pour un élève daltonien : « la figure coloriée ».
- sy14 : « la même position » pouvait se comprendre « la même place » : « dans le même sens ».
- Lettres posées sur une flèche ou sur une figure ; triangles trop proches, noms mélangés ; motif de départ non visible dans les frises.
- Jeu et un quiz trop hauts pour l'écran.

## Contrôles
Réponses recalculées depuis l'énoncé et la figure (250 tirages par modèle), figures du cours relues, un seul trajet juste à chaque manche, tous les écrans à 360 × 740 et le jeu joué jusqu'à la victoire : 0 défaut.
