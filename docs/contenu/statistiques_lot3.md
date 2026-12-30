# Statistiques, lot 3 : st11 à st15 (3e)

> Build 146, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `statistiques_decoupage.md` (sources ⑨ à ⑬).

## Fichiers
`2-stat3.js` (25 modèles, a11 à e15), `2-course-stat3.js` (cours), jeu « Quelle série ? » dans `2-stat-games.js` (`which`, `about`) et `8-ui-stat-games.js` (`manipStatWhich`). Dessins : `K.hist({ xl, from, w, vals, ymax })` et `K.boxes({ from, to, my, ls, items })` (`statHistHtml`, `statBoxHtml` dans `8-ui-methods-bars.js`). Tableur : `FoncKit.sheet`. Leçon à formules : `col: true` met les choix de « À toi » sur une colonne. Écrans : `outils/verif/statistiques.js`, `l11` à `l15`, puis `x`, `y`, `e` avec la classe 4.

## Leçons
| Leçon | Exemple du cours | Modèles | Piège |
|---|---|---|---|
| st11 | randonnées, ludothèque | liste, tableau, températures négatives, retrouver une valeur extrême, barres | soustraire la première et la dernière valeur, ou les effectifs |
| st12 | tir à l'arc, serres de tomates | deux séries de même moyenne, tableau de quatre personnes, phrase juste, retrouver la série | conclure avec la moyenne seule |
| st13 | appels, plants | ranger une valeur, lire, compter dans une liste, pourcentage, additionner des classes | compter 22 dans [18 ; 22[ |
| st14 | ventes de pains, course à étapes | formule du total ou de la moyenne, nombre affiché, étendue, étirer | oublier le signe =, ou compter la cellule du total |
| st15 (facultative) | natation, notes | quartiles (effectif multiple de 4 ou non), lire une boîte, comparer, interpréter | croire qu'une partie longue contient plus de valeurs |

## Choix
- Quartiles : Q1 est la plus petite valeur telle qu'au moins un quart des valeurs lui soient inférieures ou égales ; Q3, au moins trois quarts. Autour des quartiles, on dit « environ » un quart.
- st13 : seulement des classes de même largeur, où la hauteur est l'effectif (attendus de 3e). La leçon et le lexique le disent.
- Démonstration en st11 : ajouter le même nombre partout ne change pas l'étendue (calcul littéral). Pas de démonstration en st12 à st15 (définitions et méthodes).
- st15 est hors des révisions et des évaluations.
- Étapes de 3e prêtes dans `COURSE_STEPS.stat` ; elles s'affichent à partir de 6 leçons, donc avec le lot 4.
- Pas encore d'évaluation de 3e : un élève de 3e passe celle de 4e jusqu'au lot 4.

## Relecture : défauts corrigés
- Trois écrans trop hauts (st12, st14) ; formules coupées en deux dans les choix.
- Deux exemples de textes à trous donnaient la réponse.
- Message du jeu : chaque calcul est sur sa ligne.
- Hors chapitre : « enclos » remplacé par « potager » dans une question de Fonctions (mot refusé au hasard par un test).

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure (400 tirages par modèle) ; les quartiles par leur définition, les formules par un petit tableur de test ; dans le jeu, une seule série convient.
