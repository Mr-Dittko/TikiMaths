# Scratch et algorithmes, lot 5 : sc25, sc26 (brevet), évaluation de 3e et liens

> Build 206, 02/01/2027. Écrit et relu par Claude, sans Gemini. Découpage : `scratch_algorithmes_decoupage.md`. **Dernier lot du chapitre.**

## Fichiers
`2-algo5.js` (`VarKit.pair`, `two`, `flow`, `fork` ; 10 modèles dans `AlgoKit`), `2-course-algo5.js` (cours, deux lignes de la fiche mémo). Tests : fin de `tests/parties/18-algorithmes-3e.js`.
Moteur des blocs (`2-algo3.js`) : `s'orienter à`, `effacer tout`, et `defs` (blocs déjà définis, pas affichés dans l'atelier).

## Leçons
| Leçon | Exemple du cours | Ateliers | Modèles | Piège |
|---|---|---|---|---|
| sc25 | carrés et triangles : trois blocs à compléter, trois programmes, trois figures | compléter un bloc ; tracer la figure B ou C ; corriger | reconnaître le dessin ; régler un bloc en étapes ; nombre de tours ; longueur ou angle ; position finale | choisir la figure d'après le premier bloc |
| sc26 | schéma à deux chemins : 100 − N × 4 si N > 15, sinon 2 × (N + 10) | écrire le programme ; même résultat par deux chemins ; corriger | calculer ; retrouver les nombres en étapes ; compléter la condition ; probabilité ; comparer | oublier de vérifier la condition |

Chaque atelier a deux versions.

## Sources
- sc25 : brevet, Amérique du Nord, mai 2026. sc26 : brevet, Asie, juin 2021. Énoncés reformulés et abrégés, réponses refaites par programme.

## Choix
- Pas de démonstration : ces leçons réutilisent des résultats déjà vus.
- Évaluation de 3e : 10 questions (sc19, sc20, sc22 à sc26). sc21, facultative, n'y est pas.
- Évaluation de 3e : les questions trop hautes pour un écran (d24, e24, c26) restent dans les exercices, pas dans l'évaluation.
- « 🤖 Pour t'aider : … » en première page de an24 et dv10 (vers sc11), pb16 (vers sc14), sy21 et sy22 (vers sc22) : `SEE_ALSO` (`2-chapters.js`). Jamais vers une classe supérieure, un test le vérifie. « ↩ Retour » ramène à la leçon.
- Mode relecture : rien à ajouter, les ateliers et la 3e y étaient déjà.
- Lexique : rien de nouveau.

## 2e relecture : défauts corrigés
- Trop de tours de boucle redessinent la même figure : mauvais choix retirés, et « sans repasser sur un trait » ajouté (aussi dans une question du lot 4).
- Compléter le programme (c26) : deux formules équivalentes pouvaient être proposées, comme 5 × (N + 2) et (N + 2) × 5. Comparées et refusées (20 000 tirages).
- Mauvaises conditions qui donnaient le même résultat que la bonne : refusées par essai des nombres de 1 à 40.
- Parenthèses invisibles dans les blocs des ateliers : la bulle du dedans a maintenant un contour.
- Figures A, B, C trop petites : agrandies. Équations de la question 3 coupées en fin de ligne : une égalité par ligne.
- Dernière relecture des 26 leçons : aucune erreur de maths trouvée ; un accord corrigé (sc13).

## Contrôles
Réponses recalculées depuis l'énoncé et la figure, programmes exécutés, écrans du chapitre à 360 × 740 : 0 défaut.
