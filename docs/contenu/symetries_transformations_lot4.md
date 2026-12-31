# Symétries et transformations, lot 4 : sy15 à sy19 (3e)

> Build 179, 31/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `symetries_transformations_decoupage.md`.

## Fichiers
`2-sym4.js` (ajouté à `SymKit` : 25 modèles ; `quarter`, `spin`, `homo` = images d'un point ; `rosette` = rosace ; `lineO` = points alignés avec O ; `homT` = figure et son image par une homothétie ; `homG` = la même sur quadrillage), `2-course-sym4.js` (cours), `PlaceGames` dans `2-sym-games.js` et `manipSymPlace` dans `8-ui-sym-games.js` (jeu « Place l'image »). Flèches courbes : `turns` dans `sheet`, `arrow: true` sur un arc de `AngKit.fig`. Tests : fin de `tests/parties/17-symetries.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| sy15 | grande roue, drapeau qui tourne (animation), 60° et 300° | angle et sens ; sommets, segment et description en étapes ; autre sens, retour, horloge ; situations ; phrases | oublier le sens |
| sy16 | rosace de 6 motifs, quart de tour sur quadrillage, compas et rapporteur | quel motif ; angle d'une rosace en étapes ; quel point ; longueurs et angles conservés ; phrases | compter les motifs au lieu des écarts |
| sy17 | ombre d'une lampe, rapport 2,5, triangle de rapport 2 | longueur OM′ ; deux points en étapes ; graduation ; quel point ; phrases | mesurer à partir de M |
| sy18 | boîte percée (−0,5), rapport −1 = demi-tour | longueur OM′ ou MM′ ; signe, rapport et longueur en étapes ; quel point ; trouver le rapport ; phrases | écrire une longueur négative |
| sy19 | rectangle 2 × 1 de rapport 3 | aire ; aire d'un triangle en étapes ; retrouver le rapport ; périmètre, volume, angle ; phrases | multiplier l'aire par le rapport |

## Choix
- « Dans le sens (inverse) des aiguilles d'une montre » : toujours écrit en entier, avec une flèche.
- Aucun vecteur, aucune définition point par point.
- Statuts : sy15 définition ; sy16 constatée au papier calque, puis admise ; sy17 et sy18 démontrées (réciproque de Thalès, si O n'est pas sur (AB)) ; sy19 démontrée pour le rectangle, admise ailleurs.
- Rapport négatif : on calcule les longueurs et les aires sans le signe.
- Calculatrice proposée en sy19 (aires et volumes).
- **Jeu « Place l'image »** : six manches (quart de tour dans chaque sens, puis rapports 2 ; 0,5 ; −1 ; −2). L'élève touche l'image de chaque sommet. Le message d'erreur nomme l'erreur : autre sens, mauvais côté, distance.
- L'évaluation de 3e vient au lot 5. En attendant, les élèves de 3e ont celle de 4e. Lexique : 4 fiches.

## 2e relecture : défauts corrigés
- Une question parlait de « la figure bleue » : couleur retirée.
- Rosaces : la lettre O touchait les motifs, et les numéros 10 à 12 aussi.
- Noms de points mélangés quand deux figures étaient proches.
- Mauvaises réponses peu crédibles (181°, 77,5°) remplacées par des erreurs d'élève.
- Boîte percée : l'image se confondait avec le fond de la boîte.
- Jeu : la lettre O sortait du quadrillage.

## Contrôles
Réponses recalculées depuis l'énoncé et la figure (250 tirages par modèle), figures et calculs du cours relus, une seule place juste à chaque manche, tous les écrans à 360 × 740 et le jeu joué jusqu'à la victoire : 0 défaut. `chapitre.js sym j4` vérifie un seul jeu ; les jeux avancent maintenant ensemble.
