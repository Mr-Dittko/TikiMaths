# Probabilités, lot 3 : pb8 à pb11 (4e)

> Build 150, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `probabilites_decoupage.md` (sources ⑧ à ⑩). Textes en vigueur en 4e : programme de cycle 4 (2020), attendus de 4e et repères 2019.

## Fichiers
`2-proba4.js` (20 modèles, ajoutés à `ProbaKit`), `2-course-proba4.js` (cours). Nouveaux dessins : `target` (cible quadrillée, rectangulaire ou ronde) et `venn` (deux évènements).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| pb8 | 9 cartes et les multiples de 4, météo | calculer 1 − p, étapes, trouver le contraire, nombre d'objets, fractions | « moins de 4 » pris pour le contraire de « plus de 4 » |
| pb9 | osselet, dé truqué à 4 faces | probabilité manquante, étapes, additionner, liste de somme 1, dé truqué à 6 faces | compter les faces d'un dé truqué |
| pb10 | cible quadrillée, rectangle, cible ronde | carreaux, étapes, carrés, disques, retrouver une aire | comparer les côtés au lieu des aires |
| pb11, facultative | dé (multiples de 3, pairs), 10 cartes | intersection ou réunion, étapes, compter, lire le schéma, situer une issue | compter deux fois l'issue commune |

## Choix
- Statuts : pb8, somme égale à 1 démontrée s'il y a équiprobabilité, admise sinon ; pb9, addition admise, vérifiée en comptant des billes ; pb10, règle admise, expliquée par un quadrillage, avec l'hypothèse « le joueur ne vise pas » ; pb11, définitions seulement.
- Osselet : les quatre côtés sont notés A, B, C et D. Les probabilités (0,1 ; 0,4 ; 0,4 ; 0,1) sont admises, comme le demandent les attendus. Ce sont des valeurs arrondies, non vérifiées dans un document officiel.
- pb11 reste facultative jusqu'à la rentrée 2027 : ses questions ne sortent que dans sa leçon et dans sa série.
- Évaluation de 4e : trois questions par leçon de pb8 à pb10, une sur pb6. En 3e, elle est proposée jusqu'au lot 5 ; l'écran annonce « Niveau des questions : 4e » (`evalTop`).
- Pas de jeu dans ce lot (découpage validé).

## Relecture : défauts corrigés
- Choix « 0,667 » qui se repérait tout de suite ; tirages avec trois réponses seulement.
- « Secteurs de tailles différentes » avec deux probabilités égales : devenu « ils n'ont pas tous la même taille ».
- Osselet aux probabilités irréalistes dans les questions : remplacé par une roue.
- pb9, étapes : la dernière question rappelle de quelle probabilité elle parle.
- Aires écrites 5000 : devenues 5 000. Ensembles et « A ∩ B » coupés en fin de ligne.
- Cible ronde : le rayon ressemblait à un diamètre. pb10, « Je vérifie » dépassait de l'écran.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure ; égalités du cours recalculées ; écrans vus à 360 × 740.
