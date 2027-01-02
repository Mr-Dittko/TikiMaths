# Scratch et algorithmes, lot 4 : sc19 à sc24 (3e)

> Build 205, 02/01/2027. Écrit et relu par Claude, sans Gemini. Découpage : `scratch_algorithmes_decoupage.md` (validé le 02/01/2027, aucune leçon vue en classe). Citations du programme : ⑮ à ⑳ du découpage.

## Fichiers
- `2-algo3.js` : moteur `VarKit` étendu (boucle « jusqu'à ce que », et / ou / non, avancer, tourner, stylo, blocs définis, attente, scripts en même temps).
- `2-algo4.js` : dessins et comparaison de figures, suivi ligne par ligne (`VarKit.trace`), correction des nouveaux ateliers, 30 modèles `a19` à `e24`, `RoseGames` (jeu « La rosace », six figures).
- `2-course-algo4.js` : cours, ateliers, page de 3e de la fiche mémo.
- `8-ui-algo4.js` : `UI.roseLab` (nombres à régler), `UI.playLab` (petit jeu programmé puis joué), écran du jeu. `8-ui-algo3.js` : `UI.blkList` et `UI.blkPal`, communs aux ateliers.
- Tests : `tests/parties/18-algorithmes-3e.js`. À l'écran : `outils/verif/jeux/_variables.js`, `_rosace.js` et `algo.js`.

**Blocs en plus** : `{ until, b }` répéter jusqu'à ce que, `{ wait }` attendre, `{ a }` avancer, `{ g }` / `{ d }` tourner à gauche / à droite, `{ pen: 0 | 1 }` stylo, `{ def, b }` définir, `{ call }` utiliser, `['et', c1, c2]`, `['ou', …]`, `['non', c]`, `'touche'`. Scripts en même temps : une liste de `{ on, b }`.

**Ateliers en plus** (page `build`) :
- `vari` avec `draw: true` et `alt` : on compare les figures ; avec `names` : plusieurs nombres par essai.
- `rose` : `{ say, shape, frise, goal, start, free }`, trois nombres (répéter, côté, avancer ou tourner). Toute figure identique est acceptée.
- `play` : `{ say, map, cards, prog, sol }`. L'élève complète le compteur, puis joue avec les flèches et son personnage.

## Leçons
| Leçon | Exemple du cours | Ateliers | Modèles | Piège |
|---|---|---|---|---|
| sc19 | jardin : largeur, longueur, aire | trois variables ; échanger deux valeurs ; corriger | troisième variable ; étapes ; aire non recalculée ; deux variables dans une boucle ; pourcentage répété | une variable ne se recalcule pas toute seule |
| sc20 | reste de 47 par 6 | le reste ; atteindre un but ; corriger la condition | reste ; étapes ; quotient ; quelle condition ; boucle sans fin | inverser la condition d'arrêt |
| sc21 (facultative) | manège : plus de 9 ans et moins de 140 cm | et ou ou ; entre deux nombres ; non | nombre qui convient ; étapes ; traduire une règle ; que dit le lutin ; non | « et » dans la phrase, « ou » dans le programme |
| sc22 | bloc « rectangle », puis quatre planches | définir ; utiliser ; corriger | quel dessin ; étapes ; nombre de motifs ; nombre manquant ; ligne à changer | croire que « définir » trace |
| sc23 | le même triangle : avancer ou tourner | régler une frise ; régler une rosace ; corriger | angle ; étapes ; quel dessin ; nombre de motifs ; longueur d'une frise | tourner trop peu ; stylo oublié |
| sc24 | le lutin avance, chrono compte | deux scripts ; le petit jeu ; corriger le compteur | scripts lancés ; étapes ; valeur après un temps ; qui finit d'abord ; position et score | croire qu'un script attend l'autre |

## Choix
- Démonstrations : sc20 (démontrée, pour 47 et 6) et sc23 (règle vérifiée sur un exemple, puis admise). Les autres leçons : définitions et méthodes.
- sc21 est facultative jusqu'en 2028 : elle a sa propre étape, et ses modèles ne sont pas dans les séries mélangées.
- Calculatrice : tout sc19, et sc23 pour les angles décimaux.
- Petit jeu : chaque coquillage est compté une fois. La leçon dit que, dans le vrai Scratch, il doit aussi se cacher.
- Brevets cités : Amérique du Nord 2024 (sc19), Métropole 2025 (sc22), Amérique du Sud 2025 (sc23). Ces sujets ont été lus pour le découpage.
- Lot 5 : évaluation de 3e, leçons de brevet, mode relecture, liens depuis an24, dv10, pb16, sy21 et sy22.

## 2e relecture : défauts corrigés
- Quel dessin : deux carrés avancés ou tournés donnaient la même image à une place différente. Ces tirages sont écartés.
- Une variable appelée « pas » se lisait « ne … pas » : elle s'appelle k.
- Texte à trous de sc22 : « couleur » rendait la phrase presque vraie. Mot remplacé.
- Le sens de départ du lutin est écrit dans les questions de dessin.
- Petit jeu : le bouton ↺ effaçait le programme après une erreur. Il remet d'abord le personnage au départ.
- Blocs longs et palettes resserrés pour garder l'écran entier.

## Contrôles
Chaque programme affiché est relu dans l'énoncé puis exécuté par un simulateur indépendant. Pour les ateliers à blocs, **toutes les façons** de remplir les places sont jouées : l'app et le simulateur donnent le même verdict. Petits jeux : tous les coquillages sont accessibles. Ateliers et jeu joués à l'écran, erreurs comprises, à 360 × 740.
