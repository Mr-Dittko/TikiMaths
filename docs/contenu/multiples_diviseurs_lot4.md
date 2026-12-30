# Multiples, diviseurs et nombres premiers, lot 4 : dv13 à dv17 (4e), jeu et évaluation

> Build 164, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `multiples_diviseurs_decoupage.md`.

## Fichiers
`2-div4.js` (25 modèles, crible `DivKit.sieve`, arbre `DivKit.tree`), `2-course-div4.js` (cours), `TreeGames` dans `2-div-games.js` et son écran dans `8-ui-div-games.js`. Écrans : `outils/verif/divisibilite.js` (`l13` à `l17`, `j`, `e`, `y` ; dernier argument = classe, 3 pour la 4e).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| dv13 | 7 et 8 chaises, les 10 premiers jusqu'à 30, 29 | nombre premier, en étapes, combien entre deux nombres, contre-exemple, liste | « tout impair est premier » (15) |
| dv14 | crible de 1 à 100, 97, 57 | nombre premier, en étapes, nouveau nombre barré, premier suivant, plus petit diviseur | 91 = 7 × 13 |
| dv15 | 132 (deux arbres), 350, 260 | décomposer, en étapes, nombre caché dans l'arbre, bonne décomposition, retrouver le nombre | 90 = 9 × 10, facteur 1 |
| dv16 | 126 avec 21 et 12, 300 et 50, produits A et B | diviseur, en étapes, quotient, non-diviseur, produit multiple de 21… | 20 et 90 : assez de facteurs |
| dv17 | 434 roses et 620 tulipes, 112 et 140 bonbons | plus grand diviseur commun, lots en étapes, maximum, bon calcul, contenu d'un lot | un seul facteur commun |

## Choix
- Démontrées : dv14 (pourquoi s'arrêter à 7) et dv16 (avec la décomposition unique, admise). Admises : dv15, dv17 (vérifiée sur l'exemple). dv13 : définition.
- Vrais sujets de brevet repris : 260 = 4 × 5 × 13 (dv15), divisible par 21 (dv16), 112 et 140 bonbons (dv17).
- Calculatrice proposée en dv17 (sauf « quel calcul »). Jamais en dv14 et dv15. Pas en dv16 : on lit les facteurs sans diviser.
- L'élève écrit la décomposition au clavier, dans n'importe quel ordre.
- Jeu « L'arbre à facteurs » : 3 manches (3, 4 puis 5 facteurs premiers, 13 au plus). Tous les arbres exacts sont acceptés ; chaque erreur est expliquée ; aide après 2 erreurs ; l'élève dit lui-même quand c'est fini.
- Évaluation de 4e : 2 questions de 6e et de 5e, 8 de 4e. Elle sert aussi en 3e jusqu'au lot 5.

## Relecture : défauts corrigés
- Nombres barrés du crible illisibles (un style portait déjà ce nom).
- Une fonction du lot 4 remplaçait une fonction du même nom du lot 2 (explications de dv7) : renommée avant publication.
- « Nombre caché dans l'arbre » : une série n'aurait proposé qu'un seul arbre, car l'énoncé est toujours le même. L'arbre compte maintenant pour distinguer les questions.
- Le test de 29 s'arrêtait sans dire pourquoi ; réciproque de dv16 reformulée ; bouton « Recommencer » coupé en deux.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé seul (800 tirages par modèle) ; crible et arbres recalculés ; jeu vérifié sur 900 nombres ; écrans contrôlés à 360 × 740.
