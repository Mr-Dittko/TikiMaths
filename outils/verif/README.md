# Vérifications à 360 × 740 (Playwright, hors tests Node)

Pré-requis : `export NODE_PATH=$(npm root -g)` (Playwright est préinstallé dans la session cloud), lancer depuis `/home/user/TikiMaths`.

| Script | Rôle | Résultat attendu |
|---|---|---|
| **`chapitre.js`** | **un seul outil pour tous les chapitres**, à utiliser pour les nouveaux : `chapitre.js ang` (tout, environ 1 min), `chapitre.js ang an11,an12,x dossier` (parties et captures). Jeux : `chapitre.js ang j` (tous) ; parcours dans `jeux/<chapitre>.js`, sinon le parcours commun `jeux/_commun.js` (`j1` = le premier jeu) | `0 défaut(s), 0 erreur(s)` |
| **`hauteur.js`** | **écrans trop hauts, sur des centaines de tirages** : `hauteur.js sym a20,d20` ou `hauteur.js sym tout 40`. Séries, « Je connais déjà » et « À toi », avant et après une mauvaise réponse. Un défaut ne compte que s'il reste après le réajustement de l'écran | `0 défaut(s), 0 erreur(s)` |
| `scan.js` | la liste des défauts cherchés à l'écran, commune à `chapitre.js` et `hauteur.js` : ajouter une vérification ici | (pas lancé seul) |
| `maj.js` | mise à jour hors ligne : seuls les fichiers modifiés sont téléchargés, un raté garde l'ancienne version. `maj.js [ancien commit]`, après `preparer.js build` | `Mise à jour : tout est bon.` |
| `demarrage.js` | temps d'affichage de l'accueil sur téléphone lent simulé : `demarrage.js [dossier] [ralentissement]` | environ 2 s |
| `controle-eleve.js` | « J'ai un contrôle » : choix, séances, veille, jour J, lendemain, dans les 4 classes, avec les titres les plus longs | `104 écrans, 0 défaut(s), 0 erreur(s)` |
| `../controle.js` | tous les contrôles avant de publier, en une commande | `TOUT EST BON` |
| `fit2.js` | tous les écrans principaux tiennent sans défiler | `viewport 740 tabbar 0` puis `[]` (filtrer avec `grep -v "^ok"`) |
| `bl.js` | remplit tous les textes à trous et feuillette tous les bilans de toutes les leçons | `[]` (l'ordre des mots est aléatoire : relancer 2-3 fois) |
| `cq2.js` | pages « À toi » (étapes, mauvaises réponses) de l5/l10/l11/l12 | `[]` |
| `cl.js` | hauteur des onglets de la liste du cours | 740 partout |
| `gr.js` | liste du cours pour les 4 classes (3 onglets) | 740 partout |
| `fonctions.js` | chapitre Fonctions, comme `trigo.js` : `l1` à `l19` (l19 = fiche mémo), `x`, `y`, `e`, à lancer en parallèle ; dernier argument 4 = élève de 3e | `0 défaut(s) [] []` |
| `probabilites.js` | chapitre Probabilités, même principe : `l1` à `l19`, `l20` (fiche mémo), `x`, `j`, `b` et `c` (jeux), `e` (évaluation), `y` | `0 défaut(s) [] []` |
| `aires.js` | chapitre Longueurs, aires et volumes, même principe : `l1` à `l26`, `x`, `j`, `h`, `f` et `a` (jeux), `e` (évaluation), `y` | `0 défaut(s) [] []` |
| `divisibilite.js` | chapitre Multiples, diviseurs et nombres premiers, même principe : `l1` à `l23`, `x`, `j` (jeux), `e` (évaluation), `y` | `0 défaut(s) [] []` |
| `calculatrice.js` | tous les écrans où la calculatrice est proposée, avant et après la réponse (arguments : largeur, hauteur, tirages, chapitres) | `0 défaut(s) {} []` |
| `enonces.js` | tous les chapitres : l’énoncé de chaque exercice « À toi » reste lisible à chaque étape (arguments : largeur, hauteur, tirages par page, taille de texte, dossier de captures) | `0 défaut(s) {} []` |
| `statistiques.js` | chapitre Statistiques, même principe : `l1` à `l5`, `x`, `y`, `e` | `0 défaut(s) [] []` |
| `chercher.js` | chercher une leçon : résultats, fautes, rien trouvé, retour depuis la leçon | `0 défaut(s) [] []` |
| `brevet.js` | mode Brevet : chaque modèle (question, réponse mal écrite, correction), sujet joué au doigt | `0 défaut(s)` |
| `cahier.js` | étagère, sommaires et tous les bilans du Cahier | `0 défaut(s) [] []` |
| `daily.js` | « Mes 5 minutes » sur 12 jours, en 5e, 4e et 3e | `0 défaut(s) [] []` |
| `sv2.js` | aller-retour du code de reprise dans un vrai navigateur | classe et leçons restaurées |

Les chemins de ces scripts sont écrits pour `/home/user/TikiMaths`.

Planches de relecture, tirages, fautes de frappe du lexique, tailles de texte : `node outils/relecture.js` (sans argument : mode d'emploi). Ajouts répétitifs d'un lot et numéro de build : `node outils/preparer.js build`. Les anciens parcours par chapitre ne servent plus que pour gagner certains jeux : `aires.js`, `divisibilite.js`, `probabilites.js` ; le dossier de captures est leur **premier** argument (`aires.js dossier 360 740 j`).
