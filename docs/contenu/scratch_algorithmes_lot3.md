# Scratch et algorithmes, lot 3 : sc12 à sc18 (4e)

> Build 204, 02/01/2027. Écrit et relu par Claude, sans Gemini. Découpage : `scratch_algorithmes_decoupage.md` (validé le 02/01/2027, aucune leçon vue en classe). Citations du programme : ⑩ à ⑭ du découpage.

## Fichiers
- `2-algo3.js` : `VarKit` (variables, conditions, touches : exécution ligne par ligne, blocs affichés, tableau de suivi, correction), 35 modèles `a12` à `e18` ajoutés à `AlgoKit`, et `ControlGames` (jeu « Le contrôleur », cinq programmes).
- `2-course-algo3.js` : cours, ateliers, page de 4e de la fiche mémo.
- `8-ui-algo3.js` : `UI.varLab` (programme à compléter ou à corriger), `UI.keyLab` (touches), écran du jeu.
- Tests : `tests/parties/18-algorithmes-4e.js`. À l'écran : `outils/verif/jeux/_variables.js` et `jeux/algo.js`.

**Écrire un programme** : `{ set, e }` mettre à, `{ add, e }` ajouter à, `{ ask }` demander, `{ say }` dire, `{ dx }` / `{ dy }` ajouter à x / à y, `{ go }` aller à, `{ r, b }` répéter, `{ si, b, no }` si, alors, sinon, `{ hole: true }` place vide. `lock: true` : le bloc ne change pas.

**Écrire un atelier** : page `build`, défi avec `vari` ou `press`.
- `vari` : `{ say, prog, cards, sol }` avec `tests` (nombres saisis, comparés avec le résultat attendu) ou `v0` (valeurs avant le lancement). `track` : tableau tour par tour. `probe` : l'élève choisit lui-même les nombres à tester.
- `press` : `{ say, keys, cards, sol, from, to }` : un bloc sous chaque touche, puis le lutin va en A.

Tout programme qui donne les bons résultats est accepté, pas seulement `sol`.

## Leçons
| Leçon | Exemple du cours | Ateliers | Modèles | Piège |
|---|---|---|---|---|
| sc12 | la flèche droite ajoute 10 à x | deux touches ; quatre touches ; corriger | position ; étapes ; quel bloc ; quel script ; nombre d'appuis | changer y pour aller à droite |
| sc13 | mettre score à 5, ajouter 2 | arriver à une valeur ; raconter une histoire ; corriger | valeur finale ; étapes ; quel bloc ; gain ou perte ; nombre manquant | « mettre à » et « ajouter à » |
| sc14 | tirelire : 20, puis 8 ajouté 5 fois | départ et boucle ; nombre de tours ; corriger | valeur finale ; étapes ; tableau ; nombre de tours ; bloc dans la boucle | remettre à zéro dans la boucle |
| sc15 | cinéma : moins de 12 ans, 5 €, sinon 8 € | remplir alors et sinon ; choisir la condition ; corriger | que dit le lutin ; étapes ; si sans sinon ; retrouver l'entrée ; ligne non exécutée | exécuter les deux parties |
| sc16 | au moins 12 ans : réponse > 11 | bonne condition ; « alors » refuse ; corriger | quelle condition ; nombre limite ; entier qui convient ; traduire ; programme à compléter | oublier le nombre limite |
| sc17 | vélo : 5 €, puis 3 € par heure | entrée, calcul, sortie ; deux calculs ; avec une condition | quelle formule ; étapes ; ordre des blocs ; que dit le lutin ; bloc manquant | oublier de demander ou de dire |
| sc18 | le double : 2 + 2 et 2 × 2 donnent 4 | choisir ses nombres ; un prix ; une condition | nombre qui ne montre pas l'erreur ; étapes ; remplacer une ligne ; nombre qui montre l'erreur ; ligne fausse | tester un seul nombre |

## Choix
- Une seule démonstration, sc16 (démontrée) : pour un nombre entier, « au moins 12 » et « plus de 11 » veulent dire la même chose. Les autres leçons : définitions et méthodes.
- Dans les ateliers de sc16, « (nombre entier) » est écrit quand la grandeur pourrait être décimale.
- « réponse » vaut 0 avant « demander ».
- Calculatrice non proposée : les calculs sont courts, et suivre la variable est la compétence travaillée.
- « Évènement » s'écrit comme dans le chapitre Probabilités ; le lexique trouve aussi « événement ».

## 2e relecture : défauts corrigés
- Corriger « Moins de 5 km » (sc15) : avec deux cartes, une chance sur deux au hasard. Quatre cartes maintenant.
- sc18 : des blocs faux combinés formaient un programme juste. Seule la condition se change.
- Choix avec parenthèses coupés au milieu sur deux colonnes : une seule colonne.
- « Un parc coûte 10 € » : « L'entrée du parc coûte 10 € ».
- Une variable remise à la même valeur (« mettre à 3 » deux fois) : tirage écarté.
- Tableau de suivi, palettes et messages resserrés pour garder l'écran entier.

## Contrôles
Chaque programme affiché est relu dans l'énoncé puis exécuté par un simulateur indépendant. Pour les ateliers, **toutes les façons** de remplir les places sont jouées (697 programmes) : l'app et le simulateur donnent le même verdict. Jeu : chaque question recalculée à partir du programme affiché. Ateliers et jeu joués à l'écran, erreurs comprises, à 360 × 740.
