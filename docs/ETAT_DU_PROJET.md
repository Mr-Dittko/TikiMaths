# État du projet TikiMaths — à lire en premier pour reprendre

Dernière mise à jour : build 179 (31/12/2026). Tout est sur `main`, tests et écrans sans défaut.

**16 chapitres en ligne, complets** : pourcentages, fractions, proportionnalité, relatifs, calcul littéral, équations, Pythagore, Thalès, puissances, trigonométrie, fonctions, statistiques, probabilités, aires et volumes (`aire`), multiples et diviseurs (`div`), angles, triangles et quadrilatères (`ang`, le dernier). **En cours : symétries et transformations (`sym`), lots 1 à 4 en ligne (6e à 3e, sy1 à sy19) ; lot 5 à venir, après accord du propriétaire.**

**Où trouver quoi (ne lire que l'utile, pour économiser les jetons)**
- Commencer un chapitre : ce fichier, `docs/REGLES_CONTENU.md`, et un seul modèle de découpage, `docs/contenu/angles_triangles_quadrilateres_decoupage.md`.
- Un chapitre déjà en ligne : chercher son nom dans `docs/HISTORIQUE.md` (`grep`), puis lire ses notes `docs/contenu/<chapitre>_lotN.md`. Ne pas lire `HISTORIQUE.md` en entier.
- Programmes officiels : `pdftotext -layout docs/references/<fichier>.pdf <sortie>.txt`, puis `grep`. Ne pas ouvrir les PDF entiers.
- Tests : `tests/parties/01-base.js` et le fichier du chapitre seulement.
- Message pour une nouvelle discussion : `docs/PROMPT_REPRISE.md`.

## 0. Outils pour aller vite (à utiliser à chaque lot)
Avant les outils d'écran : `export NODE_PATH=$(npm root -g)`.

| Étape | Commande | Durée |
|---|---|---|
| Tests pendant l'écriture | `node tests/parallele.js Angles` (les blocs dont le titre contient ce mot) | quelques secondes |
| Nouveaux fichiers dans `index.html` et `sw.js`, leçons dans le code de reprise | `node outils/preparer.js` | immédiat |
| La même chose, avec le numéro de build + 1 (**une seule fois par publication**) | `node outils/preparer.js build` | immédiat |
| Tirages : variété, choix en double, figures serrées | `node outils/relecture.js tirages ang an6,an7` | quelques secondes |
| Images des questions, pour la 2e relecture | `node outils/relecture.js planche ang an6,an7 dossier` | quelques secondes |
| Tous les écrans d'un chapitre ou d'un lot | `node outils/verif/chapitre.js ang` ou `… ang an6,an7,x,e dossier` | environ 1 min |
| Les jeux d'un chapitre | `node outils/verif/chapitre.js ang j` | moins d'1 min |
| Rassembler des captures en une image | `node outils/relecture.js captures dossier image.png "motif" 6` | quelques secondes |
| Lexique : fautes de frappe ; trois tailles de texte | `node outils/relecture.js lexique` ; `… texte ang dossier` | quelques secondes |
| Avant de publier : tous les tests | `node tests/parallele.js` | environ 1 min |
| Avant de publier : la suite d'origine | `node tests/run.js` (en arrière-plan ; lent, pas bloqué) | environ 4 min |
| Avant de publier : énoncés cachés, calculatrice, cahier | `node outils/verif/enonces.js 360 740 2`, `calculatrice.js` et `cahier.js` | 1 à 6 min |

**`chapitre.js`, l'outil de vérification** : il marche pour tout chapitre et se trompe exprès. Il signale : écran ou dessin qui dépasse, bouton trop petit, énoncé caché, nombre, mot ou « est-il » coupé, texte hors de sa figure ou sur un autre. Il remplace les anciens scripts par chapitre. Dans le dossier de captures, un écran en défaut finit par `_KO.png`. Il ne juge ni les maths ni la beauté : toujours regarder une planche. Une figure très pâle peut n'être qu'une animation en cours.

**Jeux** : parcours commun `outils/verif/jeux/_commun.js` (au hasard, puis en jouant juste jusqu'à la victoire). Nouveau jeu : écrire `outils/verif/jeux/<chapitre>.js` (modèle : `ang.js`), ou ajouter sa bonne réponse dans `SOLVE` du parcours commun.

**Gagner du temps et des jetons**
- Lancer ensemble, dans un seul appel, les vérifications indépendantes (3 navigateurs à la fois au plus).
- Regarder des planches, jamais des captures une par une ; afficher seulement la fin des résultats (`tail`, `cut`).
- Pendant l'écriture, ne vérifier que le lot ; tout le reste une seule fois, avant de publier.
- Ne pas mesurer la durée d'un script lancé avec d'autres : il paraît bloqué alors qu'il est lent.

**Pièges déjà rencontrés**
- Tirage « jusqu'à ce que ça convienne » : vérifier qu'une solution existe toujours, sinon l'app se fige.
- Ne jamais retirer un modèle de `KINDS`, une leçon du code de reprise ou un jeu de `manip` : on ajoute à la fin.
- Deux calculs proposés ne doivent pas tomber sur la même valeur (cylindre de rayon 2 : 2 × π × r × h = π × r² × h).
- Réponses courtes, sans « A(x) = » devant ; pas de données inutiles à côté d'un graphique ; un tarif ou une série par ligne.
- Exercice en étapes : `long` = énoncé sans la question finale. Un `<br>` seul entre deux nombres les colle pour les tests et les lecteurs d'écran.
- Leçon facultative : ses modèles restent hors de `KINDS` et de l'évaluation.
- Clavier de l'app : `pos = true` retire la touche « − » quand la réponse est une longueur (trois rangées au lieu de quatre).
- Calcul long : ajouter le modèle à `CONFIG.CALC.MODELS`, sauf si ce calcul est la compétence travaillée (un test le signale).

**À réutiliser pour les figures** : `AireKit.lay` (figure libre, tournée, qui place seule ses textes ; `geo.tight` = un texte sans place ; `air` = marge en haut et en bas), `UI._letters` (lettres des points d'un graphique), `UI._planeGraph` (repère complet), `UI.nb` (« est-il » jamais coupé, automatique), `AngKit.dq` (quadrilatère et ses codages).

**Code de reprise** : format sans limite de chapitres. Nouveau chapitre = une entrée à la fin de `Recovery.CH`, avec `since: 16`.

**Lexique à tenir à jour** (demande du propriétaire, 28/12/2026) : à chaque nouveau chapitre ou lot de leçons mis en ligne, ajouter ses mots nouveaux au lexique (fiches écrites puis relues par Claude) et relier les fiches à leur leçon. Une fiche peut arriver avant sa leçon : elle s'affiche alors sans le bouton « Voir la leçon », à ajouter quand la leçon est en ligne.

## 0 bis. Ajouter un nouveau chapitre
Ordre à suivre :
**Claude écrit tout, sans Gemini** (décision du 29/12/2026).
1. **Découpage** : lire le programme officiel (`docs/references/`) et ce qui est déjà en ligne. Proposer les leçons (niveau, objectif, citation mot pour mot, exemple principal, erreur fréquente), les jeux, les lots et les choix qui reviennent au propriétaire. Texte dans `docs/contenu/<chapitre>_decoupage.md`. **Attendre l'accord. Aucun code avant.**
2. **Écrire un lot** (4 à 5 leçons) directement dans le code : cours, exercices, jeu, tests. Règles : `docs/REGLES_CONTENU.md` et § 5 ci-dessous.
3. **Vérifier les calculs par programme** : chaque réponse est recalculée à partir de l'énoncé seul (modèle : `tests/parties/16-angles.js`), et chaque égalité du cours aussi.
4. **2e relecture, séparée de l'écriture**, avec `docs/PROMPT_RELECTURE.md` : lire des exemples de chaque modèle de question et regarder les captures de toutes les pages. Corriger.
5. **Publier le lot** : tests, écrans à 360 × 740, build + 1, notes dans `docs/contenu/<chapitre>_lotN.md` (choix, sources, ce que la relecture a corrigé), push, notification.
6. **Compte rendu court**, puis attendre l'accord pour le lot suivant. Un doute de maths ou de programme : poser la question avant de coder.
7. **Dernier lot** : problème de brevet (3e), fiche mémo, évaluation par classe, fiches du lexique, relecture (`5-engine-review.js`), leçons vues en classe (`CONFIG.DAILY.SEEN`, à demander).

**Préfixe et code** : exemple des angles : `ang` (leçons `an1…`, fiche mémo `anm`). Modèle à suivre : `2-ang*.js`, `2-course-ang*.js`, `2-ang-games.js`, `8-ui-ang-games.js`, `evalByGrade`. En plus de la liste du § 4 :
- `CHAPTER_ORDER`, `CHAPTERS`, retirer le chapitre de `CHAPTERS_SOON`, compétence dans `2-skills.js` ;
- `5-engine-recovery.js` : nouveau bloc `since: 16` à la fin de `CH`, sans toucher aux listes existantes ;
- `5-engine-homework.js` : identifiant à la fin de `CHAPS` ; `2-chapters.js` : thème (`CHAPTER_THEMES`), étapes (`COURSE_STEPS`), brevet (`BREVET`), titres courts (`SHORT_TITLES`) ;
- `5-engine-review.js` : leçons, jeux et modèles d'évaluation dans la relecture ;
- `8-ui-chapter.js` : table `SCREEN` (type de jeu → écran) ;
- clé `spec` des exercices : à ajouter dans `Chapters.make` (comme `prop` et `frac`).
Déjà là : saisie d'une réponse négative (`answer.signed`, touche « − »), graphiques avec valeurs négatives (`ymin`), demi-droite graduée des fractions (à étendre à la droite avec négatifs).

**Vérification des écrans** : `outils/verif/chapitre.js` (§ 0), puis regarder une planche de captures.

**En attente côté propriétaire** : relecture sur téléphone des fractions et de la proportionnalité ; § 7 (exemple de leçon) absent du brief v2, à remettre ou non ; document n° 14 (modalités du brevet) à fournir en PDF.

## 1. Ce que c'est
PWA hors-ligne de révision de maths (6e → 3e), sans build ni dépendance. Propriétaire : enseignant de maths, travaille **sur smartphone**, en français, veut des **réponses courtes** + un **« test 20 s sur téléphone »** à la fin de chaque tâche + une **notification** (`PushNotification`) quand un travail est terminé. Règles de code : `CLAUDE.md`. Produit : `docs/BRIEF_CLAUDE_CODE.md`. Jeu : `docs/VISION_JEU.md`. Références officielles : `docs/REFERENCES_OFFICIELLES.md` + `docs/references/` (PDF).

## 2. Organisation du travail (depuis le 29/12/2026)
- **Vérifier le contenu ou la demande avant de coder** ; en cas de problème, demander l'avis du propriétaire avant de modifier.
- **Claude Code fait tout** : découpage, contenu pédagogique, code, tests et 2e relecture (§ 0 bis). **Gemini n'est plus utilisé** (décision du 29/12/2026). Les fichiers `PROMPT_GEMINI_*` de `docs/contenu/` sont gardés comme historique.
- Le propriétaire relit dans l'app avec le **mode relecture** (Réglages) et colle l'export « RELECTURE TikiMaths — n à changer » dans la discussion ; Claude applique.
- Chantier multi-fichiers : **mini-plan puis « OK »** ; micro-correction : directement. Commits atomiques en français, push sur la branche de la session **et** `main` en fast-forward (`git push -q -u origin <branche> && git push -q origin HEAD:main`).
- À chaque changement : `CONFIG.BUILD` (`js/1-config.js`) et `CACHE_NAME` (`sw.js`) augmentent ensemble ; `FILES` de `sw.js` et `<script>` d'`index.html` à jour (un test le vérifie).

## 3. Architecture (modules à bannières numérotées, un module n'utilise jamais un module situé plus bas)
- `1-config.js` : tous les réglages (BUILD, SAVE_VERSION, séries, jeux, classes…).
- `2-*` données/générateurs (jamais de DOM) : `2-exercises*.js` (modèles de questions par compétence), `2-methods*.js` (Carnet de méthodes, schémas en barres), `2-coef.js` (CoefKit : questions de coefficient, avec sous-questions `subs`), `2-games.js` (coloriage, puzzle, voyageur), `2-frac-games.js` (les 4 jeux des fractions : viseur, découpeur, sabre, miroir ; écrans dans `8-ui-frac-games.js`, réglages `CONFIG.FRAC_GAMES`), `2-chapters.js` (chapitres : manipulations, évaluation), **`2-course-pct.js` (le cours « pourcentages » : 12 leçons)**, `2-course-frac.js` (fractions, f1 à f17 + fiche mémo), `2-frac.js` (FracKit : questions de fractions à 4 choix, `spec: {frac}` dans les pages `try`, compétence « Fractions »). Une question peut porter un dessin `figure` (demi-droite, segment) qui fait partie de l'énoncé : séries, « À toi », erreurs. Si la réponse est une fraction (`answer`), l'élève l'**écrit** (`UI.fracInput`, vérifiée par `Answer.frac`) dans les pages « À toi » et les séries du chapitre ; la série mélangée reste en 4 choix. Réponse relative : `answer.signed` ajoute la touche « − ». Une étape de `subs` peut aussi être à choix (`choices` + `right`). Au-delà de 10 leçons, le menu des séries a un onglet par classe.
- `3-state.js` : état + `Storage.migrate` (toute nouvelle propriété d'état a sa migration).
- `5-engine-*` (jamais de DOM) : `chapter` (parcours, séries par leçon, niveaux), `eval`, `session`, `progress`, `hero`, `review` (mode relecture), `backup` (code long TM1 + fichier), **`recovery` (code de reprise court)**.
- `8-ui-*` : écrans. `UI.h(tag, attrs, ...kids)` crée le DOM ; `UI.go(nom, ...args)` change d'écran ; `UI.fits()/squeeze/splitLines` pour tenir à 360 × 740 ; `9-main.js` démarre.
- Tests : `tests/run.js` (vm Node + faux DOM). Piège : le faux DOM n'ignore pas `null` dans `replaceChildren` (un vrai navigateur écrit « null ») → toujours `.filter(Boolean)`. Vérifs visuelles Playwright : `outils/verif/README.md`.

## 4. Le cours : modèle de données (`CHAPTERS.<id>.course`)
Une leçon : `{ id, level: '6e'|'5e'|'4e'|'3e', title, goal, optional?, pages: [...] }`. Le bilan final (l6) n'a pas de `level`. Types de pages :
- `text` (`k`: goal / discover / proof / retain / trap, `html`, option `bar` = schéma en barre (fractions : `{m:'frac', n, lit, lit2, top, labels}`, demi-droite `{m:'frac', line:{den, max, mark, points, arcs}}`, segment `seg`, guide-âne `guide`, produits en croix `cross: [a,b,c,d]`, carré quadrillé `squares: {cols, rows, col, row}`, ou une liste), `anim: true` = animation) ; `parts: [{lid, html}]` = bilan qui n'affiche que les leçons terminées.
- `steps` (titre, `steps[]`, `bar`), `lesson` (manipulation du Carnet), `quiz` (`qs: [{p, c[4], a, e}]` ; `a: [0, 1]` = plusieurs bonnes réponses, cases à cocher puis « Valider »), `try` (exercice généré : `spec: {mk|coef|frac|g}`, `stepQ: true` = en sous-questions, `serie` = modèle utilisé par S'entraîner si l'énoncé de la page est fixe, `scaffold`, `label`).
- `cloze` : texte à trous (`parts: [{text avec {{a}}, blanks, distract, ex}]`), puis `cahier` : lignes à recopier (`[[mot]]` en gras).
**Ordre actuel** : l1, l2, l3, l9, l7, l4, l5, l10, l11, l12, l8, l6. **Niveaux** : 6e = l1 l2 l3 l9 l7 ; 5e = l4 ; 4e = l5 l10 ; 3e = l11 l12 l8. L'écran Cours range par classe de l'élève (choisie au 1er lancement) : **Rappels | Mon niveau | À venir**.
**Ajouter un chapitre** : fichier `js/2-course-<id>.js` + entrée dans `2-chapters.js` (`eval: []` et `manip: []` = étapes masquées) + générateurs `try` + compétence dans `2-skills.js` + bloc dans `5-engine-recovery.js` + tests + `<script>`/`FILES`/BUILD.

## 5. Règles pédagogiques fixées par le propriétaire (à respecter dans tout contenu)
1. **Une compétence par leçon** ; chaque leçon finit par un **texte à trous** (exemple sous chaque phrase), un **bilan à recopier au cahier** et un **quiz « Je vérifie »**.
2. **Ne jamais mélanger langage naturel et écriture mathématique** dans une même phrase (« on multiplie par 3 : 3 × 6 = 18 », jamais « puis × 3 = 6 »).
3. Chaque leçon a une **démonstration** dont le statut est dit (propriété admise / démontrée / vérification sur exemple) ; **pas de démonstration s'il n'y a rien à démontrer** ; préciser les conditions (diviseur ≠ 0). Utiliser **numérateur / dénominateur**.
4. **Astuce de calcul mental** seulement s'il existe une vraie astuce ; sinon aucune.
5. Éviter les pourcentages « évidents » (50 %, 20 %…) dans les exercices « retrouver le tout » (`CONFIG.WHOLE_PCTS`).
6. Exercices à étapes : **d'abord le coefficient, puis le calcul** ; dans le cours le pas à pas est permis, pas dans les séries.
7. Questions : résultats entiers ou décimaux simples, 4 choix distincts, explication courte, vocabulaire de 14-15 ans, contextes variés (pas toujours des soldes).
8. Contenu **facultatif** pour les niveaux supérieurs (`optional`), jamais caché.
9. Une fraction s'écrit toujours numérateur au-dessus du dénominateur, même avec « … » ou une expression : `⟦numérateur|dénominateur⟧` (un test le vérifie).
10. **Questions à plusieurs réponses à petites doses, seulement si pertinent** (décision du 23/12/2026) : quiz « Je vérifie » uniquement, une au plus par leçon, 1 à 3 bonnes réponses non annoncées, tout ou rien. Rien dans les séries ni l'évaluation. Présentes dans p1 à p19 (pas p16) et f2 (un test compte les 19 : l’ajuster à chaque ajout). Varier le nombre de bonnes réponses (2 le plus souvent, parfois 3).
11. **Vocabulaire mathématique exact, mais accessible** (décision du 23/12/2026) : « au numérateur et au dénominateur » (pas « en haut et en bas »), « quand le quotient est entier » (pas « ça tombe juste »), « cette méthode est valable » (pas « ça marche »), « les points (ne) sont (pas) alignés avec l’origine », « situation de proportionnalité ».

12. **Graduation et intervalle** (décision du 25/12/2026) : la **graduation** est le trait où l’on place un point, l’**intervalle** est l’espace entre deux traits. Un point n’est jamais « à un intervalle de » : il est « une graduation à gauche de », ou on « avance de 3 intervalles ».

### Réponse écrite au clavier de l’app (builds 95 à 98)
- **Où** : les « À toi » des leçons seulement (page `write: true`). Séries, évaluations, quiz : 4 choix.
- **Quand** : l’élève doit produire un nombre, une expression, un calcul ou une décomposition. On garde les choix quand il juge ou compare (vrai/faux, signe, nature, « laquelle », lecture d’un point sur un dessin).
- **Jugement** (`LitWrite.check`) : une réponse égale mais non terminée ne compte pas de faute ; après `CONFIG.WRITE_TRIES` fautes, la réponse s’affiche. La question posée doit se comprendre **sans voir les choix**.
- **Calcul littéral** : mode par modèle dans `LitWrite.KINDS` ; `.as` sur une étape impose un autre mode. **Autres chapitres** : nombres reconnus par `LitWrite.numbers` ; `.as` = `calc`, `bare` ou `primes` posé par le générateur.

## 6. Fonctions de l'app (pour mémoire)
Cours en leçons courtes (une idée par page, bouton Suivant, position mémorisée), « Pas à pas » + animations des barres, Cahier (bilans à copier), S'entraîner (**série par leçons cochées** + jeux : coloriage magique/puzzle, voyageur à 5 contextes ; fractions : viseur gradué, découpeur de barres, sabre à facteurs, miroir signe et inverse), Évaluation par chapitre (validation sur 2 jours de réussite → le personnage évolue), collection d'images, mode relecture enseignant, **code de reprise court** (24 caractères ; 36 dès que les fractions sont commencées, version 2) + feuille de partage (AirDrop / Partage rapide / Bluetooth) + fichier `.tikimaths`, bouton « Forcer la mise à jour » (Réglages) si un vieux service worker bloque. **Le code court ne garde que l'essentiel** ; il se fonde sur des listes figées dans `5-engine-recovery.js` : **ne jamais réordonner, seulement ajouter à la fin** (un test vérifie la couverture). Un nouveau chapitre ou une nouvelle leçon doit y être ajouté (largeurs prévues : pourcentages 16 leçons, fractions 20, 8 manipulations chacun).

## 7. Reste à faire / idées
**À faire plus tard, après les audits (décision du propriétaire, 26/12/2026)** :
- **« Mes 5 minutes »** : étape ① faite (build 121, `5-engine-daily.js`, `8-ui-daily.js`, réglages `CONFIG.DAILY`, vérification `outils/verif/daily.js`). 2 leçons × 2 questions, puis 4 pages de la leçon ratée ou 2 autres leçons. Une leçon revient après 2, 7, 21 puis 60 jours ; ratée : le lendemain. Objectif : 5 jours sur 7.
  - **Priorité aux leçons déjà vues en classe** (`CONFIG.DAILY.SEEN`, à compléter au fil de l'année), pour ne pas empiéter sur le travail du remplaçant ; s'y ajoutent les leçons terminées dans l'app. **Confirmé par le propriétaire (28/12/2026)** : en 4e, la réciproque de Pythagore (py7 à py9) n'est pas vue ; en 3e, les équations produit nul et la suite (e13 à e18) non plus. Elles n'entrent dans les révisions que d'un élève qui les termine ou les valide lui-même.
  - **« Travail de la classe »** (étape ②, plan validé le 29/12/2026). **En ligne (code : build 134 ; lien et QR code : build 135)** : le professeur prépare un travail (Réglages → Mode enseignant → Préparer un travail : classe, 1 à 3 leçons, date) et obtient un **code de 12 caractères**, un **lien** (`…/TikiMaths/#t=CODE` ; la partie après `#` n'est jamais envoyée au serveur) et un **QR code** à projeter ; l'élève ouvre le lien ou entre le code (Réglages → Travail de la classe), voit le travail, l'ajoute ; carte sur l'accueil ; chaque leçon = leçon terminée, puis 5 questions, quel que soit le score. 2 travaux à faire au maximum, 7 jours de retard acceptés. Date passée : les leçons comptent comme vues en classe dans « Mes 5 minutes » (`state.homework.seen`), même si le travail n'est pas fait. Rien n'est envoyé. Le code de reprise court ne garde pas les travaux, le fichier de sauvegarde si. Fichiers : `js/5-engine-homework.js` (code, règles ; `CHAPS` et `CONFIG.HOMEWORK.START` ne changent jamais ; **un nouveau chapitre s'ajoute à la fin de `CHAPS`**), `js/8-ui-homework.js`, réglages `CONFIG.HOMEWORK`, vérification `outils/verif/travail.js`. Lien ouvert hors de l'app installée : le code à recopier est affiché. QR code dessiné par `js/5-engine-qr.js` (sans dépendance), relu par un lecteur indépendant : `outils/verif/qr.py`.
  - **Mode enseignant** (build 135, demandé le 29/12/2026) : Réglages → Mode enseignant, mot de passe `CONFIG.TEACHER_CODE`, demandé une fois par appareil (`state.teacher`). Contient : préparer un travail, relecture, notes de relecture. Simple barrière contre les curieux : le mot de passe est lisible dans le code, donc **ne jamais y mettre de donnée confidentielle**.
  - **Collection d'images mise de côté** (29/12/2026) : `CONFIG.COLLECTION: false` ; les images gagnées restent dans la sauvegarde.
  - **Rangement par thème** (validé le 29/12/2026, build 136) : écran Chapitres = 4 onglets (`CHAPTER_THEMES`, `js/2-chapters.js` ; **un nouveau chapitre s'ajoute dans un thème**, un test le vérifie), tuiles sur 2 colonnes. Vérification : `outils/verif/chapitres.js`.
  - **Cahier** (validé le 29/12/2026, build 139) : étagère par thème (`cahier`), sommaire d'une page par classe (`cahierBook`), bilans sur pages lignées (`cahierPage`), couverture qui s'ouvre. `js/8-ui-cahier.js`, couleurs `CONFIG.CAHIER_COLORS`. Ouvrir un bilan ici ne change pas la position dans la leçon. Vérification : `outils/verif/cahier.js`.
  - **Leçons par étapes** (validé le 29/12/2026, build 137) : `COURSE_STEPS` et `BREVET` (`js/2-chapters.js`), `Chapters.courseTabs`. À partir de 6 leçons dans un onglet du cours (`CONFIG.COURSE_STEPS_FROM`, fiche mémo non comptée) : une tuile par étape ; sinon la liste. **Leçons de brevet toujours à part, en évidence (🎓).** Les noms d'étapes disent tout de suite ce qu'on fait et emploient « Théorème » et « Réciproque » (Pythagore, Thalès). **Nouvelle leçon = la placer dans son étape** (des tests le vérifient). Vérification : `outils/verif/etapes.js`.
  - **Leçon « somme des angles »** : faite (co13, build 138).
  - **Étapes suivantes** : ② travail de la classe (lot A fait, lot B à faire) ; ③ mode Contrôle ; ④ rappel choisi par l'élève et mode Vacances.
- **Chapitre en cours** : symétries et transformations (17e chapitre, code `sym`). Découpage validé le 31/12/2026, aucune leçon vue en classe : `docs/contenu/symetries_transformations_decoupage.md` (22 leçons, 5 lots). En ligne : lot 1 (6e) `docs/contenu/symetries_transformations_lot1.md`, lot 2 (5e) `docs/contenu/symetries_transformations_lot2.md`, lot 3 (4e) `docs/contenu/symetries_transformations_lot3.md`, lot 4 (3e) `docs/contenu/symetries_transformations_lot4.md`. Suite : lot 5 (sy20 à sy22, évaluation de 3e, fiche mémo, mode relecture, étapes de 3e, dernière relecture), après accord.
- **Audits** : reste le chapitre Pourcentages (`docs/PROMPT_AUDIT.md`) ; fractions, proportionnalité, relatifs et littéral sont faits.
- **Leçons vues en classe** : à demander à la fin de chaque chapitre, pour `CONFIG.DAILY.SEEN`. Aucune en fonctions, statistiques, probabilités, aires, multiples et angles.
- **Mode Brevet** (3e) : automatismes sans calculatrice (l'épreuve 2026 commence par 20 minutes, 6 points), puis problèmes mêlant les chapitres.

Proposées, pas encore décidées : leçons en deux temps (« Comprendre » puis « Retenir ») ; côté professeur, lien ou QR code vers une leçon ; observer 3 à 5 élèves pendant 10 minutes sans les aider.

Autres idées (non planifiées) :
- Chapitres en ligne : relecture sur téléphone par l'enseignant au fil de l'eau.
- Contenu des **autres chapitres** (équations, géométrie) : écrit et intégré par Claude (§ 0 bis).
- Relire les nouveaux bilans de l5, l10, l11, l12 et les 4 lignes de mémo ajoutées.
- Jeu « Enseigne à Tiki » (remettre les étapes d'une méthode dans l'ordre) ; modèles d'exercices type LearningApps dans « S'entraîner » ; images WebP de la collection (le propriétaire les fournira) ; illustrations finales des personnages.
- Documents officiels : 13 des 14 sources officielles retenues sont dans `docs/references/` (index : `docs/REFERENCES_OFFICIELLES.md`). La page BO des modalités du brevet refuse le téléchargement automatique : demander le PDF au propriétaire.
