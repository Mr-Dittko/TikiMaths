# Multiples, diviseurs et nombres premiers, lot 1 : dv1 à dv4 (6e)

> Build 161, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `multiples_diviseurs_decoupage.md` (validé le 30/12/2026).

## Fichiers
`2-div.js` (20 modèles, figures au format `geo`), `2-course-div.js` (cours). Écrans : `outils/verif/divisibilite.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| dv1 | 56 coquillages, 52 et les boîtes de 6, 92 = 80 + 12 | multiple suivant ou précédent, ranger par paquets, phrase vraie, choisir un multiple, choisir un diviseur | inverser les deux mots |
| dv2 | 1 340, 1 345, 1 346 ; 268 dattes | choisir un nombre, chiffre effacé, quels critères, compléter un lot, phrase vraie | regarder un autre chiffre |
| dv3 | 24 biscuits, 20, 16 | diviseur manquant, compter en étapes, liste complète, rangement impossible, nombre de diviseurs | oublier 1 et le nombre |
| dv4 | 295 roses, 437 par 12, film de 200 min | quotient ou reste, partage en étapes, bonne égalité, retrouver le dividende, reste impossible | reste plus grand que le diviseur |

## Choix
- Statuts : dv2 démontrée (dizaines et unités séparées) ; dv1, dv3 et dv4 sont des définitions ou des méthodes, sans démonstration.
- Aucune calculatrice dans ce lot : en dv2 et dv4, le calcul est la compétence travaillée ; ailleurs, les calculs se font avec les tables.
- Une égalité comme 100 = 12 × 7 + 16 est dite vraie, mais ce n'est pas la division euclidienne : jamais « égalité fausse ».
- Lexique : thème « Nombres entiers » avec multiple et diviseur (reliés à dv1), critère de divisibilité, division euclidienne, dividende, reste.
- Code de reprise : version 15, 32 cases. **La version tient sur 4 bits : 15 est la dernière possible.** Un chapitre de plus demandera un nouveau format.

## Relecture : défauts corrigés
- « Combien de œufs », « d'yaourts » : accords refaits.
- Diviseur manquant : un nombre déjà affiché, comme 1, pouvait être proposé.
- Retrouver le dividende, choisir l'égalité : calculs trop longs, nombres réduits.
- dv2 : la démonstration ne parlait pas de 10 ; l'explication « il est impair, et ce n'est pas 5 » était peu claire.
- dv4 : titre « Des cartons de 12 » sans carton dans l'énoncé ; mots et calculs mélangés dans la division posée.
- dv1 : le point d'interrogation passait seul à la ligne dans le titre.
- Écran Réviser : « Multiples et diviseurs » dépassait de sa case. La compétence s'appelle « Divisibilité », et `divisibilite.js` contrôle maintenant ces noms.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé seul (800 tirages par modèle) ; toutes les égalités du cours et des explications sont recalculées ; la division posée est refaite sur 500 tirages ; tous les écrans vus à 360 × 740 ; énoncés cachés : aucun.
