# Fiche de démarrage (la seule page à lire au début d'une discussion)

TikiMaths : app web hors ligne de révision de maths (6e à 3e), sans build ni dépendance. Le propriétaire enseigne les maths, travaille **sur smartphone**, en français. Principes : comprendre, pas deviner (chaque erreur mène à une explication) ; ton encourageant, jamais brutal (« Pas tout à fait ») ; aucun compte, aucun serveur, aucune statistique : les données restent sur le téléphone. **Le code et les tests font foi** ; `CLAUDE.md` donne les règles.

## 1. Lire ensuite, selon la tâche seulement
| Tâche | Lire |
|---|---|
| Nouveau chapitre ou nouveau lot | `ETAT_DU_PROJET.md` § 0 bis, 4 et 5 ; `REGLES_CONTENU.md` ; le découpage du chapitre et les notes de son dernier lot (`docs/contenu/`). Modèle de découpage : `symetries_transformations_decoupage.md` |
| Relire un lot avant de publier | `PROMPT_RELECTURE.md` |
| Auditer un chapitre | `PROMPT_AUDIT.md` |
| Corriger un chapitre en ligne | `grep` de son nom dans `HISTORIQUE.md`, puis ses notes `docs/contenu/<chapitre>_lotN.md` |
| Programmes officiels | `REFERENCES_OFFICIELLES.md` (index), puis `pdftotext -layout docs/references/<fichier>.pdf <sortie>.txt` et `grep` |
| Écrans, accueil, travail de la classe, sauvegarde | `ETAT_DU_PROJET.md` § 3, 6 et 7 |
| Choisir la suite, tout ce qui reste à faire | `A_FAIRE.md` |
| Mini-problèmes de Poerava et Teva | `A_FAIRE.md` § 3 et 4, puis `contenu/enonces_personnages.md` |
| Récompenses, personnage | `VISION_JEU.md` |

À ne pas lire en entier (chercher avec `grep`) : `HISTORIQUE.md`, `contenu/CORRECTIONS_ANCIENS_LOTS.md`. Les documents du début, les textes de Gemini et la copie de ManaLab ont été supprimés le 31/12/2026 : ils restent dans l'historique Git (commit `3e9e9be`).

## 2. Déroulement d'un travail
1. Vérifier la demande. Un doute de maths ou de programme : poser la question avant de coder.
2. Chantier sur plusieurs fichiers : mini-plan, puis attendre « OK ». Micro-correction : directement.
3. Écrire, vérifier au fur et à mesure (§ 3), faire la 2e relecture s'il y a du contenu.
4. `node outils/preparer.js build` **une seule fois**, puis `controle.js` : tout doit être bon.
5. Noter : `HISTORIQUE.md` (entrée courte en haut), notes du lot, `ETAT_DU_PROJET.md` si l'état change.
6. Commit en français, puis `git push -q -u origin <branche> && git push -q origin HEAD:main`. Vérifier avec `git ls-remote origin`.
7. Notification (`PushNotification`), puis compte rendu court avec un « test 20 s sur téléphone ». Un lot à la fois : attendre l'accord pour le suivant.

## 3. Commandes
D'abord : `export NODE_PATH=$(npm root -g)`. `sym`, `sy20` et `a20` sont des exemples de chapitre, de leçon et de modèle de question.

| Quand | Commande | Durée |
|---|---|---|
| Dès qu'un modèle est écrit : choix en double, variété, figures serrées | `node outils/relecture.js tirages sym sy20,sy21` | secondes |
| Dès qu'un modèle est écrit : **écrans trop hauts**, sur 150 tirages | `node outils/verif/hauteur.js sym a20,d20` (ou des leçons, ou `tout 40`) | 10 s par leçon |
| Tests du bloc en cours | `node tests/parallele.js Symétries` | secondes |
| Nouveaux fichiers et nouvelles leçons à déclarer | `node outils/preparer.js` | immédiat |
| Après **toute** modification d'un fichier de l'app, juste avant les tests : empreintes de `sw.js` | `node outils/preparer.js` | immédiat |
| Mini-problèmes de Poerava et Teva : tous les écrans et les trois aides | `node outils/verif/stories.js [dossier]` | 15 s |
| Après un changement de `sw.js` : mise à jour dans un vrai navigateur (après `preparer.js build` ; `<commit>` = version déjà en ligne) | `node outils/verif/maj.js <commit>` | 30 s |
| Tous les écrans du lot, avec captures | `node outils/verif/chapitre.js sym sy20,sy21,x dossier` (jeux : `j`) | 20 à 60 s |
| Regarder les questions en image | `node outils/relecture.js planche sym sy20 dossier` | secondes |
| Regarder les écrans en une image | `node outils/relecture.js captures dossier image.png "motif" 8` | secondes |
| **Avant de publier : tout, en une fois** | `node outils/controle.js sym sy20,sy21,sy22` (en arrière-plan) | 5 min |

`controle.js` écrit une ligne par contrôle et le détail seulement en cas de défaut. Aucun outil ne juge les maths ni la beauté : regarder les planches.

## 4. Économiser les jetons
- Lancer ensemble les commandes indépendantes (3 navigateurs au plus) ; n'afficher que la fin (`tail`, `cut`).
- `hauteur.js` avant `chapitre.js` : corriger tous les débordements en une fois, au lieu de relancer.
- Des planches, jamais des captures une par une, et seulement les écrans nouveaux.
- Lire une fonction avec `grep -n` et `sed -n`, pas un fichier entier. Beaucoup de lignes sont très longues : ajouter `cut -c1-300`.
- Tests d'un nouveau lot : partir de `VERIF` (fin de `tests/parties/01-base.js`), modèle : dernier bloc de `17-symetries.js`.

## 5. Pièges déjà rencontrés
- Les pages de cours sont préparées à leur première lecture (`2-later.js`) : ne rien lire d'une page au chargement. Un nouveau champ de page modifié par un `…Tidy` s'ajoute à `Later.KEYS`.
- Fichier de l'app modifié : relancer `node outils/preparer.js` (sinon le test des empreintes échoue). Toujours augmenter le build avant de publier : sans cela les élèves ne reçoivent rien.
- Tirage « jusqu'à ce que ça convienne » : vérifier qu'une solution existe toujours, sinon l'app se fige.
- Ne jamais retirer un modèle de `KINDS`, une leçon du code de reprise ou un jeu de `manip` : on ajoute à la fin.
- Deux choix ne doivent pas tomber sur la même valeur (cylindre de rayon 2 : 2 × π × r × h = π × r² × h).
- Question posée hors de la leçon : elle ne doit jamais parler d'une figure absente de l'écran.
- Réponses longues : peu de réponses longues dans une même question ; énoncé court s'il y a une figure.
- Réponses courtes, sans « A(x) = » devant ; pas de données inutiles à côté d'un graphique ; un tarif ou une série par ligne.
- Exercice en étapes : `long` = énoncé sans la question finale. Un `<br>` seul entre deux nombres les colle pour les tests et les lecteurs d'écran.
- Leçon facultative : ses modèles restent hors de `KINDS` et de l'évaluation.
- Clavier de l'app : `pos = true` retire la touche « − » quand la réponse est une longueur.
- Calcul long : ajouter le modèle à `CONFIG.CALC.MODELS`, sauf si ce calcul est la compétence travaillée (un test le signale).
- Un outil d'écran mesure trop tôt : l'app se réajuste avec un léger délai. Une figure très pâle peut n'être qu'une animation en cours.
- Un script lancé avec d'autres paraît bloqué alors qu'il est lent.

## 6. Où est quoi
- `js/1-config.js` réglages ; `2-*` données et questions (`2-<chapitre>.js`), cours (`2-course-<chapitre>.js`), chapitres et étapes (`2-chapters.js`), lexique (`2-lexicon.js`) ; `3-state.js` sauvegarde ; `5-engine-*` moteur ; `8-ui-*` écrans ; `9-main.js` démarrage. Un module n'utilise jamais un module situé plus bas ; `2-*` et `5-*` ne touchent jamais à l'écran.
- Codes des chapitres : `pct` `frac` `prop` `rel` `lit` `eq` `pyth` `thales` `puis` `trig` `fonc` `stat` `proba` `aire` `div` `ang` `sym` `algo`.
- Figures à réutiliser : `AngKit.fig`, `AngKit.dq` (quadrilatère codé), `SymKit.sheet` (quadrillage, transformations), `AireKit.lay` (figure libre qui place ses textes ; `geo.tight` = un texte sans place), `UI._planeGraph` (repère), `UI._letters` (lettres d'un graphique), `ScrKit` (programmes Scratch : blocs, tracé, scène, formules), `VarKit` (variables, conditions, tableau de suivi). Programme à construire et lancer dans une leçon : page `build`, `docs/contenu/scratch_algorithmes_lot1.md` (robot, calcul) `_lot2.md` (blocs Scratch) , `_lot3.md` (variables, conditions, touches) et `_lot4.md` (blocs définis, rosaces, petit jeu, scripts en même temps).
- Tests : `tests/parties/`, un fichier par chapitre ; `01-base.js` est commun.
