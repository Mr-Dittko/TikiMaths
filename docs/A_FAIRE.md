# Ce qui reste à faire (liste unique, à tenir à jour)

À jour le 02/01/2027, build 210. Une ligne terminée se retire d'ici et se note dans `HISTORIQUE.md`. Les idées marquées « piste » ne sont pas validées par le propriétaire.

## 1. Priorités avant fin janvier 2027
Les élèves auront l'app mi ou fin janvier, pendant le congé du propriétaire : elle doit donner envie et un rythme sans lui.
1. **L'expédition de la semaine** : fonctionnement à revoir avec le propriétaire, puis accord, puis code (§ 2).
2. **Mini-problèmes pour la 3e** : il n'y en a aucun (§ 3).
3. **Anciens énoncés de Pourcentages et Proportionnalité** : à remplacer ou à retirer (§ 4).

## 2. L'expédition de la semaine (à décider ensemble, rien n'est codé)
Idée acceptée dans son principe : chaque lundi, un problème des « Aventures » et une courte révision.

Ce qui existe déjà et doit rester cohérent :
- **« Mes 5 minutes »** (`5-engine-daily.js`) : 2 leçons × 2 questions par jour, objectif 5 jours sur 7, leçons vues en classe d'abord.
- **« Les aventures »** (`5-engine-adventures.js`) : 24 problèmes. 2 nouveaux au plus comptent par semaine, du lundi au dimanche, pour les stades du personnage.
- **« Travail de la classe »** et **« J'ai un contrôle »** : autres cartes possibles sur l'accueil, déjà plein à 360 × 740.
- **Garde-fous** (`VISION_JEU.md`) : pas de notification, pas de minuteur, pas de culpabilité, aucune donnée en ligne, pas de récompense par question.

Questions à trancher :
1. Contenu exact : combien de problèmes, combien de questions de révision, quelle durée ?
2. Choix du problème : par l'app (lequel, de quelle classe ?) ou par l'élève entre deux ou trois ?
3. Révision : en plus de « Mes 5 minutes », ou à sa place ce jour-là ? Lien avec le problème de la semaine, pour préparer la notion ?
4. Le problème de l'expédition compte-t-il parmi les 2 de la semaine ?
5. Semaine manquée, vacances scolaires : que voit l'élève ? (accepté : une semaine manquée ne coûte rien)
6. Où l'afficher sur l'accueil, et que devient la carte une fois l'expédition finie ?
7. Trace gardée : simple coche, page de carnet de voyage, île qui s'allume (§ 5) ?
8. Début : première semaine d'utilisation de l'élève, ou même date pour tous ?

## 3. Mini-problèmes : ce qui existe et ce qui manque
Critères (propriétaire, 02/01/2027) : le contexte sert vraiment, une décision à prendre et un nombre qui la justifie, l'énoncé ne dit pas la méthode, nombres plausibles, énoncé court, nombres **et décision** qui changent. Jamais l'habillage d'un exercice d'application directe. Énoncés validés **avant** de coder. Tous les textes : `contenu/enonces_personnages.md`.

| Classe | En ligne | Chapitres couverts | Objectif proposé (piste) |
|---|---|---|---|
| 6e | 12 | proportionnalité 4, aires 3, multiples 3, fractions 1, symétries 1 | suffisant ; plus tard : pourcentages, statistiques, angles |
| 5e | 6 | proportionnalité 2, aires 1, multiples 1, angles 1, relatifs 1 | 6 de plus |
| 4e | 6 | Pythagore 6 | 6 de plus, hors Pythagore |
| 3e | **0** | aucun | 12 |

Pistes par chapitre, à transformer en énoncés complets :

| Chapitre | 5e | 4e | 3e |
|---|---|---|---|
| Pourcentages | comparer deux remises de nature différente (en % et en €) | + 20 % puis − 20 % : revient-on au départ ? | une population baisse de 10 % par an : sous le seuil dans combien d'années ? |
| Fractions | partager une réserve restante | deux filtres successifs : quelle part reste-t-il ? | |
| Proportionnalité | fait (2) | p12 à p15, p19 : recette ou mélange à corriger | vitesse moyenne d'un aller-retour (piège de la moyenne) |
| Relatifs | fait (1) | | |
| Littéral, équations | formule pour un motif de bouées | à partir de combien de jours une location est-elle moins chère ? | choisir des dimensions avec une contrainte |
| Thalès | | hauteur d'un cocotier avec son ombre ; largeur d'une passe sans la traverser | agrandir un plan |
| Trigonométrie | | | angle d'une échelle ou d'une corde : sûr ou dangereux ? |
| Pythagore | | fait (6) | à quelle distance voit-on une île à l'horizon ? |
| Puissances | | grandeurs très petites ou très grandes : plausible ou non ? | |
| Fonctions | | lire une marée : quand passer ? | deux tarifs, lequel choisir ? ; meilleure aire pour un filet donné |
| Statistiques | une moyenne qui trompe | moyenne ou médiane ? | deux séries de mesures : laquelle est la plus régulière ? |
| Probabilités | | un jeu est-il équitable ? | deux tirages : faut-il continuer ? |
| Aires et volumes | fait (1) | réservoir en cylindre | dimensions doublées : volume multiplié par 8 |
| Multiples et diviseurs | fait (1) | | lots identiques sans reste, le plus possible |
| Angles, symétries | fait (1) | | |

Nouveau problème : l'ajouter dans `Stories.INFO` **et** à la fin de `Recovery.STORIES`, dans `WANT` du test `07-pythagore-problemes.js`, et vérifier avec `outils/verif/stories.js`. L'onglet 3e des « Aventures » apparaît tout seul.

## 4. Anciens énoncés de Poerava et Teva (`js/2-hero-decor.js`, build 201)
Relus le 02/01/2027 : **aucun ne répond aux critères du § 3**. Les 13 modèles (8 de Pourcentages, 5 de Proportionnalité, pour chaque personnage) sont des exercices d'application où seul le décor change : aucune décision, aucun nombre qui sert à quelque chose.
- Les plus artificiels : la distance journalière de la pirogue qui augmente ou baisse de 15 %, les bocaux et les cordages identiques, le filtre à débit constant, le pourcentage de nuits sans nuages.
- Les plus proches d'un vrai besoin : coraux en bonne santé, eau de l'équipage, échelle de la carte. Ils peuvent servir de départ à un mini-problème.

Proposition de Claude, **à valider** : retirer les prénoms de ces exercices (ils redeviennent des exercices d'entraînement ordinaires, `CONFIG.HERO_SHARE`) et garder Poerava et Teva pour les vrais problèmes ; écrire à la place des mini-problèmes de pourcentages (il n'y en a aucun). Les calculs et la difficulté des séries ne changent pas.

## 5. Progression et motivation
- **Réglage des stades « année entière »** : à décider **avant la rentrée 2027** (tableau proposé dans `contenu/enonces_personnages.md`). Changer les nombres demande une migration : voir `Storage._heroFloor`.
- Pistes proposées, pas décidées : carnet de voyage (une page par problème réussi), carte des îles (un chapitre validé allume une île), messages écrits par le propriétaire avant son absence et affichés à chaque stade.
- Animation de l'ombre qui se dévoile ; icônes dessinées partout.
- Une 3e paire de personnages, plus tard, à voir. Image du décor attendue : `PROMPT_PERSONNAGES.md`.
- Faire confirmer les prénoms et les motifs des tenues par une personne qui connaît la culture polynésienne.

## 6. Contenu des chapitres
- **Pourcentages** : deux petites leçons, intérêts simples et intérêts composés (demande du 31/12/2026). Départ : `js/2-methods-interest.js`. Classe à vérifier, plan à valider.
- **Prochains chapitres proposés** : nombres décimaux et opérations (6e-5e), solides et repérage dans l'espace, durées. Pas encore choisi.
- Relire les bilans de l5, l10, l11, l12 et les 4 lignes de mémo ajoutées.
- Leçons vues en classe (`CONFIG.DAILY.SEEN`) : à compléter par le propriétaire. Aucune en fonctions, statistiques, probabilités, aires, multiples, angles, symétries et Scratch.

## 7. Outils pour l'élève et le professeur
- « Mes 5 minutes » : rappel choisi par l'élève et mode Vacances.
- Travail de la classe : lot B ; contrôle envoyé par le professeur, à envisager.
- Pistes : lien ou QR code vers une leçon ; leçons en deux temps (« Comprendre », puis « Retenir ») ; jeu « Enseigne à Tiki » ; exercices de type LearningApps.
- `outils/verif/travail.js` signale des écrans un peu hauts (+ 24 px avec trois titres très longs).

## 8. Côté propriétaire
- Relire sur téléphone : fractions, proportionnalité, puis les autres chapitres et les 24 problèmes.
- PDF des modalités du brevet (document n° 14), et décision sur l'exemple de leçon du brief (§ 7).
- À la reprise : observer 3 à 5 élèves pendant 10 minutes sans les aider ; vérifier le démarrage sur de vrais téléphones.
