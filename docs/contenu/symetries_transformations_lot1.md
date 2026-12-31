# Symétries et transformations, lot 1 : sy1 à sy5 (6e)

> Build 176, 31/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `symetries_transformations_decoupage.md` (validé le 31/12/2026, aucune leçon vue en classe).

## Fichiers
`2-sym.js` (`SymKit` : 25 modèles ; `sheet` = dessins sur quadrillage avec axe, `shapes` = figures et leurs axes, `blank` = papier blanc, `twin` = deux triangles symétriques), `2-course-sym.js` (cours), `2-sym-games.js` et `8-ui-sym-games.js` (jeu « Le miroir »). Tests : `tests/parties/17-symetries.js`. Jeu à l'écran : `outils/verif/jeux/sym.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| sy1 | tache d'encre, deux drapeaux | symétrique, glissée, tournée ou trop loin ; plier en étapes ; quatre dessins ; situations ; phrases | figure glissée |
| sy2 | cerf-volant 1, rectangle 2, triangle équilatéral 3, carré 4 | compter les axes ; plier un quadrilatère en étapes ; quelle droite ; quelle figure ; lettres | diagonales du rectangle |
| sy3 | bateau et reflet, axe en diagonale, triangle ABC | quel point (axe vertical ou horizontal, puis en diagonale) ; triangle en étapes ; nombre de carreaux ; quatre dessins | figure glissée ; aller tout droit avec un axe en diagonale |
| sy4 | médiatrice de [MM′], équerre, compas | quel point ; équerre en étapes ; compas ; distances ; phrases | oublier l'angle droit |
| sy5 | triangle 6, 5, 3 cm ; 7 cm et 48° | longueur ; périmètre en étapes ; cercle ; angle ; phrases | doubler le rayon |

## Choix
- **Axe en diagonale** : on suit une ligne du quadrillage jusqu'à l'axe, on tourne à angle droit, on compte autant. Les distances restent entières.
- Statuts : sy2 et sy5 constatées par pliage, puis admises ; sy1, sy3 et sy4 sont une définition ou des méthodes. Aucune calculatrice.
- **Jeu « Le miroir »** (idée du propriétaire) : six manches, deux formes simples, deux dessins avec un axe vertical, deux dessins avec un axe en diagonale. On touche le symétrique de chaque sommet ; la figure finie donne son nom. 18 figures.
- Évaluation de 6e : 10 questions. Lexique : 3 fiches, nouveau thème « Symétries » ; phrase d'accueil du lexique raccourcie pour garder l'écran entier.

## 2e relecture : défauts corrigés
- sy3 : le piège annonçait un glissement de 6 carreaux, la figure en montre 5 (un test compare maintenant les deux).
- Points proposés trop serrés sur les quadrillages ; dessin « trop loin » peu visible ; noms de points contre le nom de l'axe ; quadrillage trop foncé.
- sy2 : le texte à trous était vrai aussi pour un carré ; le tableau dit maintenant de quelles figures on parle.
- Un motif du quadrillage était symétrique : remplacé (un test vérifie qu'aucun ne l'est).
- Jeu : une manche pouvait manquer de figure ; dessins en diagonale redessinés.

## Contrôles
Réponses recalculées depuis l'énoncé et la figure (250 tirages par modèle), figures du cours relues, tous les écrans à 360 × 740 et le jeu joué jusqu'à la victoire : 0 défaut.
