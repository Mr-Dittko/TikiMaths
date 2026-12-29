# État du projet TikiMaths — à lire en premier pour reprendre

Dernière mise à jour : build 129 (29/12/2026). Tests : `node tests/run.js` → OK (3754 vérifications). **Prochain chapitre : cosinus** (message prêt : `docs/PROMPT_NOUVEAU_CHAPITRE.md`).

**Chapitres en ligne, complets** : pourcentages, fractions, proportionnalité, nombres relatifs, calcul littéral, équations, Pythagore, Thalès, puissances. **Puissances complet (build 129)** : 13 leçons (pu1 à pu8 en 4e, pu9 à pu13 en 3e), fiche mémo, 2 jeux, évaluations de 4e et de 3e, 9 fiches de lexique (`docs/contenu/puissances_decoupage.md`, `puissances_lot1.md` à `puissances_lot3.md`). Depuis le lot 2, **Claude écrit lui-même le contenu**, avec une 2e relecture avant intégration (accord du 29/12/2026). `CONFIG.DAILY.SEEN` : seulement pu1 à pu4 en 3e, le reste n'a pas vraiment été vu en classe (29/12/2026). Calculs à partir de la définition, sans formule à apprendre ; ordre de grandeur = puissance de 10 la plus proche (nombre devant inférieur à 5 : on garde l'exposant ; sinon, exposant suivant). Thalès (découpage validé le 28/12/2026, 12 leçons, 2 jeux : `docs/contenu/thales_decoupage.md` ; message du lot 1, th1 à th4 : `docs/contenu/PROMPT_GEMINI_thales_lot1.md` ; fil conducteur : tableau de proportionnalité, produit en croix justifié, puis passage expliqué aux fractions ; longueur calculée directement en un seul calcul, BC = 10 × 5 ÷ 4, jamais d'équation ; p12 suit la même écriture depuis le build 122), puis puissances, puis cosinus ; ensuite **🔔 rappeler au propriétaire le « lien de la classe »** (voir § 7). **À venir** : Géométrie, coupée en chapitres courts en commençant par la 4e et la 3e : Pythagore et Thalès (faits), puis Trigonométrie (ordre proposé au propriétaire ; brief : `docs/contenu/PROMPT_GEMINI_pythagore.md`).

**Puissances, détails** : `js/2-puis.js` et `js/2-puis2.js`, `js/2-puis3.js` (nombres gardés en entiers [m, e] = m × 10^e, jamais d'arrondi ; `PuisKit.table` = tableau de numération), `js/2-course-puis.js`, `js/2-course-puis2.js`, `js/2-course-puis3.js`, `js/2-puis-games.js`, `js/8-ui-puis-games.js` ; réponse au clavier `write: { exact: true }` (comparaison relative) ; code de reprise version 9 (places prévues jusqu'à pu13 et `pum`) ; vérification des écrans : `outils/verif/puissances.js`.

**Thalès, complet** (4e et 3e, 12 leçons, 2 évaluations). En ligne (build 126) : th1 à th12, fiche mémo (`thm`, 3 pages), « Trio Thalès » (figure, tableau, fractions ; 5 réussites de suite) et « Parallèles ou piège ? » (10 cartes, 8 justes). Corrections du lot 2 : `docs/contenu/thales_lot2.md`. Lot 3 : `docs/contenu/thales_lot3.md` (papillon : dessin `thal` avec `fly: true`, angles droits `code`, demi-tour `half` ; suite des questions dans `js/2-thal2.js` et `js/2-thal3.js`, cours dans `js/2-course-thal2.js` et `js/2-course-thal3.js`). **Rédaction du propriétaire, à suivre partout** (`docs/contenu/thales_decoupage.md`) : points alignés, droites parallèles, « d'après le théorème de Thalès » ; **jamais « droites sécantes »**. Corrections du lot 1 : `docs/contenu/thales_lot1.md`. Fichiers : `js/2-thal.js` (ThalKit : questions, dessin `thal` = triangles emboîtés à l'échelle, `areas` = démonstration par les aires, `tab` = tableau de Thalès), `js/2-course-thal.js`, `js/2-thal-games.js`, `js/8-ui-thal-games.js`. Reprise version 8. Vérification : `outils/verif/thales.js` (lots `l1` à `l13`, `e` = évaluations et `x`, en parallèle).

**Pythagore, complet** (4e et 3e, 11 leçons, 2 évaluations). Découpage et corrections validés : `docs/contenu/pythagore_decoupage.md`. **En ligne (build 121) : les 11 leçons, py1 à py11**, démonstration animée en py4, fiche mémo (`pym`, 3 pages), jeux « Touche l'hypoténuse ! », « Addition ou soustraction ? » (build 123 : trois carrés, puis triangle, puis phrase ; 9 sur 10) et « Théorème ou Réciproque ? ». Un nouveau jeu s'ajoute **à la fin** de `manip` (réussites enregistrées par numéro) ; `after` règle sa place dans le menu. **Méthode du propriétaire** : hypoténuse = addition ; côté de l'angle droit = soustraction écrite directement (RS² = ST² − RT²), jamais d'équation. Fichiers : `js/2-pyth.js` (PythKit : questions, dessins `tri` = triangle rectangle tourné, avec un second triangle par `duo` ou `ext`, `sq` = carrés d'aire donnée, `sides` = carrés construits sur les côtés, `puz` = démonstration par les aires), `js/2-course-pyth.js`, `js/2-pyth-games.js`, `js/8-ui-pyth-games.js`. Reprise version 7. Vérification des écrans : `outils/verif/pyth.js` (lots `l1` à `l11`, `lex`, `ev`, `ops` et `x`, à lancer en parallèle). **Évaluations** (`CHAPTERS.pyth.eval` = 4e, aussi proposée aux classes plus jeunes ; `evalByGrade[4]` = 3e) : 4e sur py1 à py9 ; 3e avec 3 rappels de 4e, puis 7 questions sur py10 et py11. Textes reçus et corrections appliquées : `docs/contenu/pythagore_lot_4e.md` et `pythagore_lot2_3e.md`.

**Équations, complet** (28/12/2026). Découpage validé (18 leçons) : `docs/contenu/equations_decoupage.md`. **En ligne : e1 à e18** (e17, inéquations, facultative jusqu'en 2028), fiche mémo, une évaluation par classe, jeu « Le nombre secret de Tiki ». Fichiers : `js/2-eq.js` (EqKit : questions, dessins `scale1` = balance et `strips` = barres), `js/2-eq4.js` (e6 à e9 : relatifs, dessin `scale2` = balance à deux plateaux), `js/2-eq4b.js` (e10 à e12), `js/2-eq3.js` (e13 à e18, dessin `ray` = solutions d'une inéquation), `js/2-course-eq.js`, `js/2-course-eq4.js`, `js/2-course-eq4b.js`, `js/2-course-eq3.js`, `js/2-eq-games.js`, `js/8-ui-eq-games.js`. Code de reprise : version 6 (e1 à e18 et `em` réservés). Une page de quiz peut porter un dessin (`fig`). Contrôle des écrans : `node outils/verif/eq.js`. Jeu « La balance de Tiki » (4e, trois niveaux, 4 missions ; la dernière a x des deux côtés : `js/2-eq-balance.js`, `js/8-ui-eq-balance.js`, réglages `CONFIG.EQ_BALANCE`, contrôle `outils/verif/eq-balance.js`).

**Lexique « Demande à Tiki »** (28/12/2026) : **complet, 97 fiches** pour les 9 chapitres en ligne (textes : `docs/contenu/lexique_partie1.md`, `lexique_partie2.md`, avec 10 mots à ajouter plus tard). Fichiers : `js/2-lexicon.js` (fiches ; `LEXICON_SOON` = mots annoncés sans fiche, vide pour l'instant), `js/5-engine-lexicon.js` (recherche), `js/8-ui-lexicon.js`, réglages `CONFIG.LEXICON`, contrôle `outils/verif/lexique.js`. Boutons : accueil et leçons. Fonctionnement : recherche d'un mot, hors ligne, sans IA, fautes de frappe acceptées, lien vers la leçon, désactivé pendant les évaluations ; si le mot est inconnu, l'app le dit et propose les plus proches. Brief : `docs/contenu/PROMPT_GEMINI_lexique.md` (72 mots).

**Lexique à tenir à jour** (demande du propriétaire, 28/12/2026) : à chaque nouveau chapitre ou lot de leçons mis en ligne, ajouter ses mots nouveaux au lexique (fiches écrites puis relues par Claude) et relier les fiches à leur leçon. Une fiche peut arriver avant sa leçon : elle s'affiche alors sans le bouton « Voir la leçon », à ajouter quand la leçon est en ligne.

## 0. REPRISE : audit des chapitres, avant tout nouveau chapitre (décision du 26/12/2026)
- **Un chapitre par nouvelle session** (Claude Opus conseillé). Ordre : celui que les élèves utiliseront le plus tôt ; à défaut fractions, proportionnalité, relatifs, pourcentages, puis calcul littéral.
- **Audit** : leçons, quiz (à plusieurs réponses compris), exercices et sous-questions, évaluation, jeux : bonne réponse, 4 choix distincts, réponse au clavier, vocabulaire (§ 5), écran 360 × 740. Un sondage antérieur n’a cherché que les choix égaux en valeur.
- **Problème de brevet** : chaque chapitre se termine par une leçon de niveau 3e. **Fractions, proportionnalité et relatifs : fait** (`f18`, `p20` et `r18`, sources dans `docs/contenu/fractions_brevet.md`, `proportionnalite_brevet.md` et `relatifs_brevet.md` ; les annales de l'APMEP suffisent pour citer l'année et le centre). Ailleurs : à proposer à partir des sujets officiels, partie concernée seulement si elle se comprend seule ; année et centre seulement si le sujet officiel a été lu, sinon « type brevet ».
- **Liste des problèmes et énoncés proposés d’abord, accord du propriétaire ensuite.**
- **Prompt d'audit** : `docs/PROMPT_AUDIT.md` (audit complet, puis accord du propriétaire avant toute modification). Fractions, proportionnalité, relatifs et calcul littéral : fait (`docs/contenu/proportionnalite_brevet.md`, `relatifs_brevet.md`, `calcul_litteral_brevet.md`) ; reste pourcentages.
- **Ajouts du build 103** (tous les chapitres) :
  - « Je connais déjà » = test de 3 questions (`Chapters.placement`, `CONFIG.PLACEMENT_QUESTIONS`), une erreur renvoie à la leçon ;
  - « 📖 Revoir la leçon » après une erreur (série, erreurs de la série, correction d'évaluation) : `Chapters.lessonOf(ref)`, tables `CHAPTERS.<id>.revise` pour les modèles d'évaluation ;
  - après le dernier « À toi », bouton « M'entraîner sur cette leçon » (série de la leçon, puis retour) ;
  - à l'accueil, « S'entraîner » est renommé **« Réviser »** (« S'entraîner » reste l'étape d'un chapitre).
- Calcul littéral : c18 est facultative et hors évaluation de 3e (décision du propriétaire).
- Code de reprise, places libres : fractions 0, relatifs 1, calcul littéral 0, proportionnalité 3, pourcentages 4.
- En attente : relecture du clavier sur téléphone.

**Historique récent** : calcul littéral, découpage et corrections dans `docs/contenu/calcul_litteral_*.md` (builds 89 à 93 ; préférences : `docs/REGLES_CONTENU.md` § 10 ; tandem : `contenu/PROMPT_GEMINI_tandem.md`). Clavier de l’app : builds 95 à 98 (§ 5). Builds 99 et 100 : « graduation » et « intervalle ».

## 0 bis. Ajouter un nouveau chapitre (après l’audit)
Ordre à suivre :
**Claude écrit tout, sans Gemini** (décision du 29/12/2026).
1. **Découpage** : lire le programme officiel (`docs/references/`) et ce qui est déjà en ligne. Proposer les leçons (niveau, objectif, citation mot pour mot, exemple principal, erreur fréquente), les jeux, les lots et les choix qui reviennent au propriétaire. Texte dans `docs/contenu/<chapitre>_decoupage.md`. **Attendre l'accord. Aucun code avant.**
2. **Écrire un lot** (4 à 5 leçons) directement dans le code : cours, exercices, jeu, tests. Règles : `docs/REGLES_CONTENU.md` et § 5 ci-dessous.
3. **Vérifier les calculs par programme** : chaque réponse est recalculée à partir de l'énoncé seul (modèle : bloc « Puissances » de `tests/run.js`), et chaque égalité du cours aussi.
4. **2e relecture, séparée de l'écriture**, avec `docs/PROMPT_RELECTURE.md` : lire des exemples de chaque modèle de question et regarder les captures de toutes les pages. Corriger.
5. **Publier le lot** : tests, écrans à 360 × 740, build + 1, notes dans `docs/contenu/<chapitre>_lotN.md` (choix, sources, ce que la relecture a corrigé), push, notification.
6. **Compte rendu court**, puis attendre l'accord pour le lot suivant. Un doute de maths ou de programme : poser la question avant de coder.
7. **Dernier lot** : problème de brevet (3e), fiche mémo, évaluation par classe, fiches du lexique, relecture (`5-engine-review.js`), leçons vues en classe (`CONFIG.DAILY.SEEN`, à demander).

**Préfixe et code** : exemple des relatifs : `rel` (leçons `r1…`, fiche mémo `rm`). Modèle à suivre : la proportionnalité (`2-course-prop*.js`, `2-prop*.js`, `2-prop-games.js`, `8-ui-prop-games.js`, `evalByGrade`). En plus de la liste du § 4 :
- `CHAPTER_ORDER`, `CHAPTERS`, retirer le chapitre de `CHAPTERS_SOON`, compétence dans `2-skills.js` ;
- `5-engine-recovery.js` : nouveau bloc `since: 4`, sans toucher aux listes existantes ; vérifier la longueur du code de reprise ;
- `5-engine-review.js` : leçons, jeux et modèles d'évaluation dans la relecture ;
- `8-ui-chapter.js` : table `SCREEN` (type de jeu → écran) ;
- clé `spec` des exercices : à ajouter dans `Chapters.make` (comme `prop` et `frac`).
Déjà là : saisie d'une réponse négative (`answer.signed`, touche « − »), graphiques avec valeurs négatives (`ymin`), demi-droite graduée des fractions (à étendre à la droite avec négatifs).

**Vérification des écrans** : parcourir chaque page de leçon, l'évaluation et les jeux avec Playwright à 360 × 740 (les textes un peu longs débordent facilement, surtout les quiz et les corrections avec dessin).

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
  - **🔔 À RAPPELER AU PROPRIÉTAIRE dès que Thalès, puissances et cosinus sont terminés** : le « lien de la classe » (étape ②, décision du 28/12/2026). Ne pas le commencer avant.
  - **Étapes suivantes** : ② lien de la classe (leçons et date choisies par l'enseignant, sans compte ni donnée envoyée) ; ③ mode Contrôle ; ④ rappel choisi par l'élève et mode Vacances.
- **Prochains chapitres, dans cet ordre (28/12/2026)** : ① Thalès (fait), ② puissances (fait), ③ **cosinus** (4e, vu très rapidement en classe). À la fin de chacun, ajouter ses leçons déjà vues en classe à `CONFIG.DAILY.SEEN` (Thalès et puissances de 10 ont été vus en 3e, le cosinus en 4e).
- **Mode Brevet** (3e) : automatismes sans calculatrice (l'épreuve 2026 commence par 20 minutes, 6 points), puis problèmes mêlant les chapitres.

Proposées, pas encore décidées : leçons en deux temps (« Comprendre » puis « Retenir ») ; côté professeur, lien ou QR code vers une leçon ; observer 3 à 5 élèves pendant 10 minutes sans les aider.

Autres idées (non planifiées) :
- Chapitres en ligne : relecture sur téléphone par l'enseignant au fil de l'eau.
- Contenu des **autres chapitres** (équations, géométrie) : écrit et intégré par Claude (§ 0 bis).
- Relire les nouveaux bilans de l5, l10, l11, l12 et les 4 lignes de mémo ajoutées.
- Jeu « Enseigne à Tiki » (remettre les étapes d'une méthode dans l'ordre) ; modèles d'exercices type LearningApps dans « S'entraîner » ; images WebP de la collection (le propriétaire les fournira) ; illustrations finales des personnages.
- Documents officiels : 13 des 14 sources officielles retenues sont dans `docs/references/` (index : `docs/REFERENCES_OFFICIELLES.md`). La page BO des modalités du brevet refuse le téléchargement automatique : demander le PDF au propriétaire.
