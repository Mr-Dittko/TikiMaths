# Statistiques, lot 2 : st6 à st10 (4e)

> Build 145, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `statistiques_decoupage.md` (sources ⑤ à ⑨).

## Fichiers
`2-stat4.js` (25 modèles, a6 à e10), `2-course-stat4.js` (cours), jeu dans `2-stat-games.js` (`mid`, `center`, `whyMid`) et `8-ui-stat-games.js`. Diagramme circulaire en degrés : `K.pie(parts, { deg: true })`, `upto` = parts déjà tracées. Écrans : `outils/verif/statistiques.js`, `l6` à `l10`, puis `x`, `y`, `e` avec la classe 3.

## Leçons
| Leçon | Exemple du cours | Modèles | Piège |
|---|---|---|---|
| st6 | cours de musique, verger | angle, tableau, pourcentage, retour à l'effectif, angle manquant | prendre 40 % pour 40° |
| st7 | livres lus, œufs par nid | moyenne, total, barres, valeurs répétées | diviser par le nombre de colonnes |
| st8 | temps de marche, températures | effectif impair, pair, interpréter, rang | oublier de ranger |
| st9 | âges de judokas, enfants par famille | tableau, barres, effectif pair, compter jusqu'à une valeur | valeur au milieu du tableau |
| st10 | économies, prix de maisons | effet d'une valeur très grande ou très petite, valeur ajoutée, interpréter | « la moitié dépasse la moyenne » |

## Choix
- Effectif pair : la leçon dit que tout nombre entre les deux valeurs centrales convient, puis qu'on choisit en général leur milieu (Éduscol 2026 : « la médiane n'est généralement pas unique »). Les questions demandent toujours le milieu.
- Interprétation : « au moins la moitié des valeurs… ou moins », seule phrase toujours exacte quand des valeurs sont égales.
- On compte les effectifs « jusqu'à » une valeur, sans parler d'effectifs cumulés.
- Pas de démonstration en st8 et st9 (définition). st6, st7 et st10 : vérifié sur un exemple.
- Pas d'étendue dans ce lot : elle arrive en 3e.
- Évaluation de 4e : 8 questions de 4e, 2 de 5e. Un élève de 3e passe celle-ci en attendant la sienne ; l'écran annonce « Niveau des questions : 4e ».
- st8, « Je vérifie » : série du brevet 2026 (première partie, question 6), médiane 11.

## Relecture : défauts corrigés
- Tableaux trop larges (noms raccourcis) ; trois écrans trop hauts (st7, st9, st10).
- Modèle e10 : quatre valeurs de moyenne 9 dont la plus grande valait 40, impossible avec des nombres positifs.
- Modèle c10 : un coureur à 78 km ; ce sont maintenant des cyclistes.
- Calculs mêlés à une phrase, ou coupés à la ligne avant ÷ ou ×.
- « Le plus riche » remplacé.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure (500 tirages par modèle) ; toutes les égalités du cours sont recalculées.
