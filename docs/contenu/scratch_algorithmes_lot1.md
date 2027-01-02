# Scratch et algorithmes, lot 1 : sc1 à sc5 (6e)

> Build 202, 02/01/2027. Écrit et relu par Claude, sans Gemini. Découpage : `scratch_algorithmes_decoupage.md` (validé le 02/01/2027, aucune leçon vue en classe).

## Fichiers
`2-algo.js` (`AlgoKit` : cartes, exécution d'un programme, plateau, 25 modèles), `2-course-algo.js` (cours et ateliers), `2-algo-games.js` (`QuestGames` : huit missions, test d'un programme), `8-ui-algo.js` (`UI.algoLab` : plateau, programme, « Lancer », « Pas à pas » ; écran du jeu). Tests : `tests/parties/18-algorithmes.js`. À l'écran : `outils/verif/jeux/_atelier.js` joue un atelier, `jeux/algo.js` joue les missions.

**Écrire un atelier** : page `{ t: 'build', title, tasks: [défis] }`. Défi : `say`, `map` (S départ, G but, # obstacle, * objet) ou `num` et `goal` / `nth`, `cards` (`'r'` = répéter), `max`, `prog` (programme à corriger), `sol`. Un défi est tiré au hasard, parfois retourné. « Suivant » s'ouvre quand le programme marche, ou si la page a déjà été passée ; après trois échecs, « Voir une solution ».

## Leçons
| Leçon | Exemples du cours | Ateliers | Modèles | Piège |
|---|---|---|---|---|
| sc1 | bus, 3 cases vers l'est puis 2 vers le nord | ordonner trois cartes ; passer par l'école ; corriger | arrivée ; étapes ; compter les instructions ; instruction manquante ; quelle phrase | commencer par la 2e instruction |
| sc2 | avancer, tourner à gauche, tourner à droite | premier trajet ; éviter les rochers ; corriger | arrivée ; étapes ; quel programme ; direction ; phrases | gauche de l'écran |
| sc3 | entrer 4 : 15 ; entrer 5 : 42 | viser un nombre ; trois cartes ; corriger | résultat ; étapes ; carte cachée ; cartes échangées ; quel programme | ordre des cartes |
| sc4 | 1 ; 2 ; 4 ; 8 ; 16 et 5 ; 8 ; 11 | deux cartes ; le n-ième nombre ; corriger | résultat ; étapes ; répétitions pour le n-ième ; carte répétée ; nombre à atteindre | une répétition de trop |
| sc5 | escalier de 3 marches ; le même en blocs Scratch | deux motifs ; corriger | arrivée ; étapes ; motif d'une trace ; nombre de fois ; cases parcourues | répéter une seule carte |

## Choix
- « Répéter » compte pour une carte. Pas de boucle dans une boucle en 6e.
- sc3 : démontrée par un contre-exemple. sc4 : démontrée en comptant. Les autres sont des définitions ou des méthodes.
- Calculatrice non proposée : prévoir le résultat est la compétence travaillée, et les nombres restent petits.
- Fiche mémo `sc0` créée dès ce lot (page de 6e) : sinon l'écran des fiches mémo restait vide.
- Jeu : missions à ouvrir dans l'ordre (`state.algo.lv`, sauvegarde v24). Sans personnage choisi, Tiki joue.

## 2e relecture : défauts corrigés
- sc1 : le tirage des exercices par étapes tournait sans fin ; corrigé.
- Mauvais choix trop loin de la réponse (sc3) : ils sont maintenant proches.
- Explications de sc1, sc2 et sc5 raccourcies ; cartes plus courtes dans les énoncés (« à droite » après la flèche), pour garder l'écran entier.
- Numéro d'une carte confondu avec le nombre de cases : il est maintenant dans une pastille.
- Le mot « algorithme » manquait dans le cours : ajouté en sc3.
- Programme long : le plateau rétrécit au lieu de pousser les boutons hors de l'écran.

## Contrôles
Chaque programme affiché est relu dans l'énoncé puis exécuté par un simulateur indépendant (250 tirages par modèle). Chaque solution d'atelier et de mission réussit, chaque programme à corriger échoue. Les missions 6 à 8 sont impossibles sans la boucle (recherche du plus court chemin). Ateliers et missions joués à l'écran, erreurs comprises, à 360 × 740.
