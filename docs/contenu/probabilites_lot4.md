# Probabilités, lot 4 : pb12 à pb16 (3e)

> Build 151, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `probabilites_decoupage.md`. Textes en vigueur en 3e : programme de cycle 4 (2020), attendus de 3e et repères 2019.

## Fichiers
`2-proba3.js` (25 modèles, ajoutés à `ProbaKit`), `2-course-proba3.js` (cours). Dessins : `dbl` (tableau à double entrée), `freqs` (courbe de la fréquence), `scr` (blocs Scratch).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| pb12 | pièce puis dé, deux roues | nombre d'issues, étapes, case manquante, liste d'issues, compter pour un évènement | deux enfants : trois issues au lieu de quatre |
| pb13 | urne avec remise, somme de deux dés | somme, étapes, produit, somme la plus probable, deux roues ou menu | 11 sommes, « une chance sur 11 » |
| pb14 | urne, deux enfants | 1 − p, étapes, trouver le contraire, compter, avec remise | oublier le cas « deux fois » |
| pb15 | pièce, 10 000 lancers de dé | fréquence, étapes, dé équilibré ou truqué, contenu d'un sac, lire une courbe | conclure après 10 lancers |
| pb16 | tableur, Scratch | bornes, lire un programme, formule de la somme, nombres possibles, simuler une somme | un seul nombre au hasard de 2 à 12 |

## Choix
- Tableau à double entrée seulement, pas d'arbre. Tirages toujours avec remise.
- Statuts : pb12, m × n démontrée ; pb13, règle admise ; pb14, démontré avec l'évènement contraire ; pb15, stabilisation admise, illustrée par l'effet d'un seul lancer ; pb16, pas de propriété.
- pb13, « Je vérifie » : question du brevet 2026 (base d'images, 0,56). Énoncé raccourci, données d'origine.
- pb15 terminée donne l'étoile « Expérience » ; le code de reprise la retrouve d'après la leçon. Qui a déjà fini la leçon la garde.
- pb16, exercice 2 : réponses à choisir, sans clavier. Le clavier faisait disparaître le programme.
- Jeu « La course des sommes » : une manche est réussie quand l'élève compte les bonnes cases, pas quand sa somme gagne. Le hasard ne donne donc pas de point.

## Relecture : défauts corrigés
- « Au moins un D » alors que la seconde roue n'avait pas de D : réponse fausse. La lettre est maintenant sur les deux roues.
- pb16 : programme caché pendant l'exercice. L'outil de vérification le contrôle désormais.
- Le signe « < » du programme est écrit en code HTML.
- Fréquences à plus de trois décimales, arrondies à l'écran : écartées.
- pb13 : tableaux trop hauts, resserrés. Jeu : drapeau hors de l'écran, trois réponses seulement pour la somme 2.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau, la courbe ou le programme ; égalités du cours recalculées ; écrans vus à 360 × 740.
