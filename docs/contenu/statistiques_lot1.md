# Statistiques, lot 1 : st1, st2 (6e), st3 à st5 (5e)

> Build 144, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `statistiques_decoupage.md` (sources ① à ④).

## Fichiers
`2-stat.js` (25 modèles, dessins), `2-course-stat.js` (cours), `2-stat-games.js` et `8-ui-stat-games.js` (jeu), dessins affichés par `8-ui-methods-bars.js` (`stbars` = barres graduées, `pie` = disque). Vérification des écrans : `outils/verif/statistiques.js`.

## Leçons
| Leçon | Exemple du cours | Modèles | Piège |
|---|---|---|---|
| st1 | prêts d'une bibliothèque, pains vendus | lire, comparer, chercher la barre, tableau à double entrée, total | compter 1 par intervalle |
| st2 | sport préféré, glaces, verger | moitié ou quart, nombre de personnes, part manquante | lire 25 % comme 25 personnes |
| st3 | pointures, animaux | effectif, effectif total, effectif manquant, barres | confondre valeur et effectif |
| st4 | élèves à vélo, animaux marins | décimale, pourcentage, trois écritures, comparer des groupes | comparer les effectifs |
| st5 | billes, trajets en bus | moyenne, jour à 0, total, toutes les valeurs augmentent | oublier le 0 |

## Choix
- Diagramme circulaire en 6e : seulement un demi-disque et un quart de disque à reconnaître ; les autres parts ont leur pourcentage écrit. La part à lire commence toujours en haut, à droite, en bas ou à gauche du disque.
- Le nom est écrit à côté de chaque part : la couleur seule ne porte jamais l'information.
- Démonstrations : somme des fréquences égale à 1 (démontrée) ; toutes les valeurs augmentent (vérifié sur un exemple). Aucune en st1, st2 et st3 (lecture, définition).
- Évaluation de 5e proposée à toutes les classes. En 6e, l'écran annonce « Niveau des questions : 5e » ; pas d'évaluation propre à la 6e.
- Jeu : 3 manches en déplaçant des cubes, puis 2 manches où il faut calculer la hauteur commune.

## Questions déjà en ligne reclassées
Moyenne dès la 5e, médiane dès la 4e, étendue en 3e (`2-exercises-auto.js`, `2-exercises-plus.js`). L'atelier et les rappels de la fiche « Statistiques en barres » suivent aussi la classe ; en 6e, seule la moyenne y reste. La classe est écrite à côté de chaque leçon de la fiche.

## Relecture : défauts corrigés
- Tableaux plus larges que leur cadre (st4, frères et sœurs) ; le script le contrôle maintenant.
- Exemple impossible : 15 % de 28 élèves. Les effectifs du cours et des questions donnent maintenant des nombres entiers de personnes.
- Trou « comprise entre 0 et … » : 10, 50 et 100 rendaient aussi la phrase vraie. Phrase remplacée.
- « Combien de élèves » ; « Combien de verres à la mangue » (contexte remplacé) ; « fréquentation », trop proche de « fréquence ».
- Lexique : « fréquence » menait à la fiche « proportion ».
- Code de reprise : avec 12 chapitres, un code complet dépassait la longueur acceptée (160, portée à 240).
- Écrans qui dépassaient avec un chapitre de plus : thèmes du lexique, choix des leçons du « Travail de la classe ».

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure (700 tirages par modèle) ; toutes les égalités du cours sont recalculées ; citations comparées aux PDF de `docs/references/`.
