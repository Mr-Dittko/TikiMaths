# Probabilités, lot 2 : pb4 à pb7 (5e)

> Build 149, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `probabilites_decoupage.md`. Textes officiels : programme de cycle 4 (2026), partie 5e, et document Éduscol associé.

## Fichiers
`2-proba5.js` (20 modèles, ajoutés à `ProbaKit`), `2-course-proba5.js` (cours). Nouveaux dessins : `pcards` (cartes, certaines entourées) et `wheel` avec `p` (secteurs inégaux). Jeu : `2-proba-games.js` et `8-ui-proba-games.js`, réglages dans `CONFIG.PROBA_GAMES`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| pb4 | lettres de LUNE, jour de la semaine | compter les issues, les lister, évènement réalisé par une issue, évènement impossible ou certain | « un nombre impair » pris pour une issue |
| pb5 | roue à 5 secteurs égaux, roue inégale, 5 billes | situation d'équiprobabilité ou non, sac, roue inégale, « une chance sur deux », lettres d'un mot | pluie : deux issues, donc une chance sur deux |
| pb6 | 20 jetons, mois de 30 jours | fraction, pourcentage en étapes, tableau d'effectifs, retrouver l'évènement, comparer des sacs | oublier une issue favorable |
| pb7 | 20 tirages, 20 lancers d'une vraie pièce | fréquence d'une liste, effectif manquant, fréquence manquante, fréquence ou probabilité, retrouver un effectif | prendre la fréquence pour la probabilité |

## Choix
- Statuts : pb5 « une chance sur 8 » et pb6 « favorables sur possibles » sont des règles admises, expliquées sur un exemple. pb7 renvoie à la propriété démontrée en Statistiques (somme des fréquences). pb4 : définitions seulement.
- « Dé équilibré » est présenté comme une hypothèse, acceptée par symétrie.
- Lettre écrite deux fois : pour la lettre obtenue, une seule issue ; pour calculer, on compte les cartes.
- Une seule évaluation, de 5e : elle porte aussi sur pb1 à pb3. L'évaluation de 4e viendra avec le lot 3.
- Jeu « Compose le sac » : 5 sacs de 8, 12 ou 20 boules ; les deux derniers demandent deux couleurs. En cas d'erreur, le sac de l'élève est décrit, puis la réponse expliquée.

## Relecture : défauts corrigés
- Listes de P et de F peu vraisemblables pour une pièce : l'écart à 0,5 est limité. Fréquences d'un dé à 4 faces trop éloignées de 0,25.
- « Obtenir 7 ou 11 » donnait la liste des issues dans la question.
- pb7, exercice en étapes : trois petites étapes, avec les nombres rappelés.
- pb6, « Je vérifie » reprenait le piège (multiples de 5) : remplacé par les diviseurs de 10.
- Un mot coupé dans un bouton, des nombres séparés de leur mot, une page trop haute (pb5).

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure ; chaque sac du jeu est recalculé depuis la probabilité écrite ; égalités du cours recalculées ; écrans vus à 360 × 740.
