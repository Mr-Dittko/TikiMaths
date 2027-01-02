# Scratch et algorithmes, lot 2 : sc6 à sc11 (5e)

> Build 203, 02/01/2027. Écrit et relu par Claude, sans Gemini. Découpage : `scratch_algorithmes_decoupage.md` (validé le 02/01/2027, aucune leçon vue en classe). Citations du programme : ⑤ à ⑨ du découpage.

## Fichiers
- `2-algo2.js` : `ScrKit` (programmes Scratch : exécution, tracé, scène, blocs affichés, formules en bulles, correction) et 30 modèles `a6` à `e11` ajoutés à `AlgoKit`.
- `2-course-algo2.js` : cours, ateliers, page de 5e de la fiche mémo.
- `2-algo-games.js` (`MixGames`) : jeu « Les blocs mélangés », six figures.
- `8-ui-algo2.js` : `UI.scrLab` (construire, lancer, régler un programme), `UI.sayLab` (formule en bulles), écran du jeu.
- Tests : `tests/parties/18-algorithmes-5e.js`. À l'écran : `outils/verif/jeux/_blocs.js` et `jeux/algo.js`.

**Écrire un programme** : `'a50'` avancer, `'g90'` / `'d90'` tourner ↺ / ↻, `'x-100,50'` aller à, `'o90'` s'orienter, `{ r: 4, b: [...] }` répéter, `{ ask }` demander, `{ say: formule }` dire. Formule : `'r'` = réponse, `['×', ['+', 'r', 10], 2]`. `'a?'` affiche un trou.

**Écrire un atelier** : page `build` du lot 1, avec deux sortes de défi.
- `B({ say, cards, max, sol, prog })` : blocs à poser. `edit` : seuls les nombres se règlent. `stage` : scène avec axes, la place et la direction finales comptent aussi.
- `E({ say, ask, pieces, sol, tests, prog })` : formule à emboîter, essayée avec trois nombres.

Toute solution qui donne la bonne figure (ou les bons résultats) est acceptée, pas seulement `sol`.

## Leçons
| Leçon | Exemple du cours | Ateliers | Modèles | Piège |
|---|---|---|---|---|
| sc6 | avancer 80, tourner ↺, avancer 40 | premier tracé ; deux virages ; corriger | tracé ; étapes ; nombre manquant ; direction finale ; quel programme | l'ordre des blocs |
| sc7 | aller à x : −100 y : 50 ; quatre directions | placer le lutin ; suivre un trait ; corriger | point ; étapes ; direction ; nombre manquant ; quel bloc | 90 pour « vers le haut » |
| sc8 | réponse + 10 : on saisit 4, il dit 14 | répéter le nombre ; un calcul ; corriger | résultat ; étapes ; entrée ou sortie ; retrouver l'entrée ; quel bloc | le mot « réponse » |
| sc9 | (réponse + 10) × 2 : avec 4, 28 | emboîter ; écrire une formule ; corriger | résultat ; étapes ; calcul écrit ; quelle formule ; bulle à droite | réponse + (10 × 2) |
| sc10 | rectangle de 50 sur 20, puis carré | un carré ; un autre rectangle ; corriger | blocs à changer ; étapes ; nombre de pas ; tracé ; côtés agrandis | changer une longueur sur deux |
| sc11 | huit blocs, puis quatre blocs répétés 2 fois | première boucle ; rectangle, escalier ; corriger | nombre de pas ; étapes ; nombre de tours ; tracé ; que mettre dans la boucle | un bloc hors de la boucle |

## Choix
- Aucune démonstration : définitions et méthodes.
- Seulement des quarts de tour : les autres angles viennent en 3e (sc20).
- « Aller à » ne trace pas de trait dans nos programmes : c'est écrit dans la leçon.
- Calculatrice non proposée : prévoir le résultat est la compétence travaillée.
- Programmes de neuf lignes au plus.

## 2e relecture : défauts corrigés
- « Combien de fois faut-il répéter ? » (sc11) : 4 tours retracent aussi le rectangle. La question dit « au minimum ».
- Deux bonnes réponses possibles pour le carré (« 4 blocs, répétés 2 fois ») : mauvais choix changés.
- Trou de sc8 : « l' » éliminait « sortie ». Phrase réécrite, les deux mots sont proposés.
- sc10 : les nombres du cours (50 et 20) ne reviennent plus dans les exercices.
- sc6 : « Au départ » manquait dans une question.
- sc9 : chaque formule A à D tient sur une ligne.
- sc7 : points et lettres qui cachaient les nombres de l'axe ou sortaient du cadre.
- Programmes et ateliers resserrés pour garder l'écran entier.

## Contrôles
Chaque programme affiché est relu dans l'énoncé puis exécuté par un simulateur indépendant (250 tirages par modèle). Les 36 défis d'atelier et leurs versions retournées : la solution réussit, le programme à corriger échoue. Ateliers et jeu joués à l'écran, erreurs comprises, à 360 × 740.

**Non vérifié** : le texte exact du programme du sujet Amérique du Nord 2024, cité dans sc7 (seule la position de départ, −180 et −150, est reprise).
