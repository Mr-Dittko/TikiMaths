# Pythagore, lot 2 : 3e (py10, py11) et 8 fiches de lexique, intégré le 28/12/2026 (build 117)

Texte de Gemini, puis corrections validées par le propriétaire. **Version finale : `js/2-course-pyth.js`** (cours), `js/2-pyth.js` (exercices tirés au hasard) et `js/2-lexicon.js` (fiches).

## Méthode demandée par le propriétaire (28/12/2026)
**Hypoténuse : on additionne. Côté de l'angle droit : on écrit directement la soustraction** (RS² = ST² − RT²), sans équation à résoudre. C'est plus simple à comprendre et à retenir après l'activité sur les aires des carrés. Appliqué à py10 et py11, et aussi à py6 (nouvel écran « Enlever une aire », pas à pas, bilan, exercice en étapes) et à py9 (échelle). Un test l'impose.

## Corrections
- **py10** : AC = √13 écrit comme valeur exacte ; découverte en deux écrans ; quiz avec AC² = 23 et CD = 11 (144) ; 9,2 cm au lieu de 8,9 cm ; trou « dernier » avec √66 ≈ 8,1 ; exercices ajoutés à la série : arrondir seulement à la fin.
- **py11** : triangle 4,8 ; 5,5 ; 7,3 gardé avec la mention « D'après le brevet 2026 » ; deux questions sur deux écrans, angle BED justifié ; rappel « que compare-t-on ? » ; piège reformulé ; trous « le théorème » et « la réciproque » ; l'angle droit est « donné ou prouvé ».
- **py11, par étapes** : au hasard, un coin à contrôler (dont 4 m, 7 m et 8 m) ou une figure à deux triangles comme au brevet. Série : choisir entre additionner, soustraire, comparer, ou « il manque une information ».
- **Lexique** : contraposée et réciproque définies en général, puis pour Pythagore ; « sens inverse », « qui tombe juste » et « côté adjacent à l'angle droit » retirés ; expressions d'élèves ajoutées.

---

Texte d'origine :

# Chapitre Pythagore — Lot 2 (3e) et Lexique

---

# PARTIE A : LES LEÇONS DE 3e (py10 et py11)

## Leçon py10 — Problèmes en plusieurs étapes

* **ID :** py10
* **Titre :** Problèmes en plusieurs étapes
* **Niveau :** 3e
* **Facultative :** non
* **Objectif :** Tu sauras enchaîner deux calculs de Pythagore en gardant la valeur exacte du premier résultat.
* **Programme :** Éduscol, attendus de 3e (hors BO) : « Il résout des problèmes mettant en jeu des racines carrées. »
* **Prérequis :** Leçons py5 et py6 (calculer l'hypoténuse ou un côté de l'angle droit).
* **Ligne mémo :** Deux triangles : garde le carré exact entre les étapes, arrondis à la fin.

### P1 · Objectif
Tu sauras enchaîner deux calculs de Pythagore dans une figure à deux triangles.
Tu sauras garder la valeur exacte entre les deux étapes pour ne pas fausser le résultat.

### P2 · Rappel
**Question 1 :** Combien vaut le carré de √17 ?
* A. 17 *(bonne réponse)*
* B. 34
* C. 289
* D. 8,5
*Explication :* Par définition, le carré de la racine carrée d'un nombre positif redonne ce nombre.

**Question 2 :** Dans un triangle EFG rectangle en E, EF = 3 cm et EG = 5 cm. Combien vaut FG² ?
* A. 8
* B. 16
* C. 34 *(bonne réponse)*
* D. 64
*Explication :* On additionne les carrés des deux côtés de l'angle droit : 9 plus 25 égale 34.

### P3 · Je découvre
[Figure : triangle ABC rectangle en B, angle droit en bas à gauche ; AB = 2 cm ; BC = 3 cm ; triangle ACD rectangle en C, construit sur le côté commun [AC] ; CD = 6 cm ; AD cherché]

① Dans ABC rectangle en B :
AC² = 2² + 3² = 4 + 9 = 13
② Je garde AC² = 13 sans calculer √13.
③ Dans ACD rectangle en C :
AD² = 13 + 6² = 13 + 36 = 49
AD = √49 = 7 cm

### P4 · Pas à pas
[Figure : triangle MNP rectangle en N, angle droit en bas à droite ; MN = 2 cm ; NP = 6 cm ; triangle MPQ rectangle en P, construit sur le côté commun [MP] ; PQ = 9 cm ; MQ cherché]

**Étape 1 :** Dans le triangle MNP rectangle en N, je calcule le carré du côté commun.
MP² = 2² + 6² = 4 + 36 = 40

**Étape 2 :** Je conserve cette valeur exacte sans arrondir MP.

**Étape 3 :** Dans le triangle MPQ rectangle en P, je remplace directement MP² par 40.
MQ² = 40 + 9² = 40 + 81 = 121

**Étape 4 :** Je prends la racine carrée et je conclus.
MQ = √121 = 11
Le segment [MQ] mesure 11 cm.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Calcule la longueur finale demandée en gardant la valeur exacte à l'étape intermédiaire.
* **Exemple corrigé :** [triangle RST rectangle en S, angle droit en haut ; RS = 1 cm ; ST = 4 cm ; triangle RTU rectangle en T, côté commun [RT] ; TU = 8 cm ; RU cherché]
  Dans RST rectangle en S :
  RT² = RS² + ST²
  RT² = 1² + 4² = 1 + 16 = 17
  Dans RTU rectangle en T :
  RU² = RT² + TU²
  RU² = 17 + 8² = 17 + 64 = 81
  RU = √81 = 9
  Le segment [RU] mesure 9 cm.
* **Erreurs fréquentes :**
  * Arrondir RT à 4,1 trop tôt, ce qui donne RU² = 80,81 puis RU ≈ 9,0 cm au lieu de 9 cm exact.
  * Remettre 17 au carré dans le deuxième calcul (17² + 8² = 353), ce qui donne RU ≈ 18,8 cm.
  * Oublier la racine carrée à la fin et répondre RU = 81 cm.

**Exercice en étapes**
* **Consigne type :** Calcule le carré du côté commun, puis trouve la longueur manquante par soustraction dans le second triangle.
* **Exemple corrigé :** [triangle EFG rectangle en F, angle droit à gauche ; EF = 2 cm ; FG = 5 cm ; triangle EGH rectangle en G, côté commun [EG] ; hypoténuse EH = 15 cm ; GH cherché]
  Dans EFG rectangle en F :
  EG² = EF² + FG²
  EG² = 2² + 5² = 4 + 25 = 29
  Dans EGH rectangle en G, l'hypoténuse est [EH] :
  EH² = EG² + GH²
  15² = 29 + GH²
  GH² = 225 − 29 = 196
  GH = √196 = 14
  Le segment [GH] mesure 14 cm.
* **Erreurs fréquentes :**
  * Additionner 225 et 29 au lieu de soustraire, ce qui donne GH = √254 ≈ 15,9 cm.
  * Arrondir EG à 5,4 trop tôt (5,4² = 29,16), ce qui donne GH² = 195,84 puis GH ≈ 14,0 cm.
  * Soustraire directement les longueurs sans les carrés (15 − 5,4), ce qui donne 9,6 cm.

### P7 · Piège
[Figure : triangle IJK rectangle en J ; IJ = 4 cm ; JK = 6 cm ; triangle IKL rectangle en K, côté commun [IK] ; KL = 12 cm ; IL cherché]

Lina calcule le carré du côté commun puis arrondit √52 à 7 :
IK² = 4² + 6² = 52
IL² = 7² + 12² = 193
IL = √193 ≈ 13,9 cm
En gardant la valeur exacte 52, on trouve le vrai résultat :
IL² = 52 + 144 = 196
IL = √196 = 14 cm

### P8 · Je prépare mon bilan
**Phrase 1 :** Entre deux étapes de calcul, on conserve la valeur [exacte] du côté commun.
*Mots pièges :* arrondie, estimée, approchée.
*Exemple :*
AC² = 13
AD² = 13 + 36 = 49

**Phrase 2 :** Pour ne pas fausser le résultat, on arrondit seulement à la [fin] du problème.
*Mots pièges :* moitié, base, suite.
*Exemple :*
AD = √49 = 7 cm

### P9 · Bilan
**Enchaîner deux calculs de Pythagore**
On garde la [[valeur exacte]] du carré du côté commun pour l'étape suivante.
On n'arrondit qu'à la toute fin du problème.
AC² = 2² + 3² = 13
AD² = 13 + 6² = 49
AD = √49 = 7 cm

### P10 · Je vérifie
**Question 1 :** Dans un premier triangle, on trouve AC² = 23. Quelle valeur utilise-t-on pour AC² dans le second triangle ?
* A. 23 *(bonne réponse)*
* B. 4,8
* C. 529
* D. 46
*Explication :* On garde directement la valeur exacte 23 sans passer par un arrondi.

**Question 2 :** Un triangle ABC est rectangle en B avec AB = 4 cm et BC = 4 cm. Le triangle ACD est rectangle en C avec CD = 7 cm. Combien mesure AD ?
* A. 15 cm
* B. 9 cm *(bonne réponse)*
* C. 81 cm
* D. 8,9 cm
*Explication :* On a AC² = 16 + 16 = 32, puis AD² = 32 + 49 = 81, donc AD = 9 cm.

**Question 3 :** Un triangle EFG est rectangle en F avec EF = 2 cm et FG = 10 cm. Le triangle EGH est rectangle en G avec GH = 11 cm. Combien mesure EH ?
* A. 23 cm
* B. 225 cm
* C. 15 cm *(bonne réponse)*
* D. 14,9 cm
*Explication :* On a EG² = 4 + 100 = 104, puis EH² = 104 + 121 = 225, donc EH = 15 cm.

---

## Leçon py11 — Problèmes de brevet

* **ID :** py11
* **Titre :** Problèmes de brevet
* **Niveau :** 3e
* **Facultative :** non
* **Objectif :** Tu sauras choisir seul le bon outil de Pythagore dans un problème en plusieurs questions de type brevet.
* **Programme :** BO 2020, cycle 4 : « Utiliser la racine carrée pour résoudre des problèmes, notamment géométriques. » ; Éduscol, attendus de 3e (hors BO) : « Il résout des problèmes mettant en jeu des racines carrées. »
* **Prérequis :** Leçons py7, py8 et py10.
* **Ligne mémo :** Brevet : angle droit connu pour calculer, 3 côtés connus pour tester.

### P1 · Objectif
Tu sauras choisir seul entre le théorème, la réciproque et le cas où l'égalité n'est pas vérifiée.
Tu sauras justifier chaque angle droit et répondre clairement à la question posée.

### P2 · Rappel
**Question 1 :** On connaît un angle droit et deux côtés d'un triangle. Quel outil permet de calculer le troisième côté ?
* A. La réciproque du théorème de Pythagore
* B. Le théorème de Pythagore *(bonne réponse)*
* C. L'inégalité triangulaire
* D. La mesure à la règle
*Explication :* On utilise le théorème de Pythagore quand on sait déjà que le triangle est rectangle.

**Question 2 :** Un triangle a des côtés de 1,3 m, 8,4 m et 8,5 m. Quel côté isole-t-on pour tester s'il est rectangle ?
* A. 1,3 m
* B. 8,4 m
* C. 8,5 m *(bonne réponse)*
* D. 9,7 m
*Explication :* On calcule toujours séparément le carré du plus grand côté, ici 8,5 m.

### P3 · Je découvre
[Figure : triangle AED sans codage d'angle droit ; AE = 4,8 cm ; ED = 5,5 cm ; AD = 7,3 cm ; point B sur la droite (AE) tel que A, E, B soient alignés dans cet ordre]

① **Question 1 :** Montrer que AED est rectangle en E.
AD² = 7,3² = 53,29
AE² + ED² = 4,8² + 5,5² = 53,29
D'après la réciproque, AED est rectangle en E.
② **Question 2 :** On donne EB = 6 cm. Calculer BD au dixième près.
③ Comme A, E, B sont alignés, BED est rectangle en E :
BD² = 6² + 5,5² = 66,25
BD = √66,25 ≈ 8,1 cm

### P4 · Pas à pas
[Figure : terrain rectangulaire ABCD ; AB = 80 m ; BC = 39 m ; diagonale [AC] tracée en pointillés]
Pour aller de A à C, Yanis longe les bords [AB] et [BC], tandis que Mila coupe en diagonale par [AC]. Quelle distance Mila économise-t-elle ?

**Étape 1 :** Je justifie l'angle droit.
ABCD est un rectangle, donc le triangle ABC est rectangle en B.

**Étape 2 :** Je calcule la diagonale AC avec le théorème de Pythagore.
AC² = 80² + 39² = 6400 + 1521 = 7921
AC = √7921 = 89

**Étape 3 :** Je calcule le trajet de Yanis.
80 + 39 = 119

**Étape 4 :** Je compare les deux trajets et je conclus.
119 − 89 = 30
Mila économise 30 m.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Justifie l'angle droit grâce à la figure, puis calcule la longueur demandée.
* **Exemple corrigé :** [voile rectangulaire EFGH ; EF = 7,7 m ; FG = 3,6 m ; renfort en diagonale [EG] cherché]
  EFGH est un rectangle, donc EFG est rectangle en F.
  J'utilise le théorème de Pythagore :
  EG² = EF² + FG²
  EG² = 7,7² + 3,6² = 59,29 + 12,96 = 72,25
  EG = √72,25 = 8,5
  Le renfort [EG] mesure 8,5 m.
* **Erreurs fréquentes :**
  * Citer la réciproque du théorème de Pythagore alors qu'on calcule une longueur (erreur de rédaction).
  * Additionner les longueurs sans les mettre au carré (7,7 + 3,6), ce qui donne 11,3 m.
  * Oublier de prendre la racine carrée et répondre 72,25 m.

**Exercice en étapes**
* **Consigne type :** Vérifie si l'angle est droit, puis réponds à la question concrète.
* **Exemple corrigé :** [terrasse quadrilatère MNPQ sans codage d'angle droit ; MN = 3,9 m ; NP = 8 m ; diagonale MP = 9 m]
  Un maçon veut savoir si le coin N de la terrasse est bien un angle droit.
  Plus grand côté du triangle MNP : [MP].
  MP² = 9² = 81
  MN² + NP² = 3,9² + 8² = 15,21 + 64 = 79,21
  81 ≠ 79,21
  L'égalité de Pythagore n'est pas vérifiée, donc MNP n'est pas rectangle en N.
  Non, le coin N de la terrasse n'est pas un angle droit.
* **Erreurs fréquentes :**
  * Utiliser le théorème de Pythagore directement en supposant l'angle N droit, puis calculer MP = √79,21 ≈ 8,9 m sans conclure sur le problème.
  * Écrire 81 = 79,21 à peu près et répondre « oui, le coin est droit ».
  * Ne pas répondre à la question posée (s'arrêter à « 81 ≠ 79,21 »).

### P7 · Piège
[Figure : triangle RST sans codage d'angle droit ; RS = 6 cm ; ST = 7 cm ; RT = 10 cm]

Noé affirme que le triangle RST est rectangle en S pour calculer la suite.
C'est faux : aucun angle droit n'est donné ni prouvé !
RT² = 10² = 100
RS² + ST² = 6² + 7² = 85
100 ≠ 85
Le triangle RST n'est pas rectangle.

### P8 · Je prépare mon bilan
**Phrase 1 :** Pour calculer une longueur dans un triangle rectangle, on cite le [théorème] de Pythagore.
*Mots pièges :* dessin, périmètre, résultat.
*Exemple :*
AC² = 80² + 39² = 7921
AC = 89 m

**Phrase 2 :** Avant de calculer dans un rectangle, on rappelle que ses angles sont [droits].
*Mots pièges :* aigus, obtus, plats.
*Exemple :* Dans le rectangle ABCD, le triangle ABC est rectangle en B.

### P9 · Bilan
**Réussir un problème de brevet**
1. Angle droit connu ou justifié : on utilise le [[théorème de Pythagore]].
2. Trois côtés connus : on fait deux calculs séparés pour tester l'angle droit.
3. Si c'est égal, on cite la [[réciproque]] ; sinon, le triangle n'est pas rectangle.
4. On conclut toujours par une phrase avec l'unité.

### P10 · Je vérifie
**Question 1 :** Dans un triangle ABC, on sait que AB = 6,5 cm, BC = 7,2 cm et AC = 9,7 cm. On trouve 9,7² = 94,09 et 6,5² + 7,2² = 94,09. Que conclut-on ?
* A. ABC est rectangle en B *(bonne réponse)*
* B. ABC est rectangle en A
* C. ABC est rectangle en C
* D. ABC n'est pas rectangle
*Explication :* Le plus grand côté est [AC], donc l'angle droit est au sommet opposé B.

**Question 2 :** Un jardin rectangulaire mesure 6 m sur 9,1 m. Quelle est la longueur de sa diagonale ?
* A. 15,1 m
* B. 10,9 m *(bonne réponse)*
* C. 118,81 m
* D. 6,9 m
*Explication :* On calcule 6² + 9,1² = 36 + 82,81 = 118,81, dont la racine carrée vaut 10,9 m.

**Question 3 :** Dans un problème de brevet, quelles règles sont toujours vraies ? *(plusieurs bonnes réponses)*
* A. On justifie un angle droit avant d'utiliser le théorème *(bonne réponse)*
* B. On cite la réciproque pour calculer une longueur
* C. On répond par une phrase avec l'unité *(bonne réponse)*
* D. On peut arrondir dès la première étape
*Explication :* Il faut toujours justifier l'angle droit avant d'appliquer le théorème et conclure avec l'unité demandée.

---

# PARTIE B : 8 FICHES DE LEXIQUE

### Fiche 1
MOT : hypoténuse
LEÇON : py1 (4e)
DÉFINITION : Dans un triangle rectangle, c'est le côté situé en face de l'angle droit. C'est toujours le côté le plus long.
EXEMPLE : Dans un triangle ABC rectangle en A, le côté en face de A est le segment [BC].
PHRASE : Dans le triangle ABC rectangle en A, l'hypoténuse est le segment [BC].
ATTENTION : Ce n'est pas forcément le côté penché ou le côté du bas si le triangle est tourné.
AUTRES FAÇONS DE LE DIRE : grand côté, côté opposé à l'angle droit, le plus long côté
FAUTES FRÉQUENTES : hypothénuse, ipoténuse, hypothenuze, hipotenuse
VOIR AUSSI : côté de l'angle droit, théorème de Pythagore
DESSIN : Triangle rectangle avec un petit carré à l'angle droit et une flèche pointant vers le côté en face.

### Fiche 2
MOT : côté de l'angle droit
LEÇON : py1 (4e)
DÉFINITION : Dans un triangle rectangle, c'est l'un des deux côtés qui forment l'angle droit.
EXEMPLE : Dans un triangle ABC rectangle en A, les deux côtés qui touchent le sommet A sont [AB] et [AC].
PHRASE : Les segments [AB] et [AC] sont les deux côtés de l'angle droit du triangle ABC.
ATTENTION : Un côté de l'angle droit est toujours plus court que l'hypoténuse.
AUTRES FAÇONS DE LE DIRE : petit côté, côté qui touche l'angle droit, côté adjacent à l'angle droit
FAUTES FRÉQUENTES : côté de l'angle droi, coter de l'angle droit, côté d'angle droit
VOIR AUSSI : hypoténuse, théorème de Pythagore
DESSIN : Triangle rectangle avec les deux côtés touchant le petit carré tracés en couleur.

### Fiche 3
MOT : carré parfait
LEÇON : py2 (4e)
DÉFINITION : C'est un nombre entier obtenu en multipliant un nombre entier par lui-même.
EXEMPLE :
7 × 7 = 49
PHRASE : Le nombre 49 est un carré parfait car il est égal au produit de 7 par 7.
ATTENTION : Ne confonds pas avec le double d'un nombre entier : 14 n'est pas un carré parfait.
AUTRES FAÇONS DE LE DIRE : nombre au carré, carré d'un entier, carré qui tombe juste
FAUTES FRÉQUENTES : caré parfait, carrer parfait, carré parfais
VOIR AUSSI : carré d'un nombre, racine carrée

### Fiche 4
MOT : valeur exacte
LEÇON : py3 (4e)
DÉFINITION : C'est l'écriture précise d'un nombre, sans aucun arrondi ni chiffre coupé.
EXEMPLE :
AB = √20
PHRASE : La valeur exacte de la longueur AB s'écrit √20 avec le signe égal.
ATTENTION : Dès que tu arrondis un résultat affiché par la calculatrice, ce n'est plus une valeur exacte.
AUTRES FAÇONS DE LE DIRE : résultat précis, vraie valeur, nombre sans arrondi
FAUTES FRÉQUENTES : valeur exate, valeur exakte, valeure exacte
VOIR AUSSI : valeur approchée, racine carrée, égalité

### Fiche 5
MOT : valeur approchée
LEÇON : py3 (4e)
DÉFINITION : C'est un nombre décimal proche de la valeur exacte, obtenu en arrondissant.
EXEMPLE :
√20 ≈ 4,5
PHRASE : 4,5 est une valeur approchée au dixième de √20.
ATTENTION : On écrit toujours une valeur approchée avec le signe environ égal et jamais avec le signe égal.
AUTRES FAÇONS DE LE DIRE : arrondi, résultat à peu près, nombre arrondi
FAUTES FRÉQUENTES : valeur aprochée, valeur approcher, valeur aprocher
VOIR AUSSI : valeur exacte, encadrer, racine carrée

### Fiche 6
MOT : théorème de Pythagore
LEÇON : py4 (4e)
DÉFINITION : Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.
EXEMPLE :
BC² = AB² + AC²
PHRASE : J'utilise le théorème de Pythagore pour calculer la longueur d'un côté d'un triangle rectangle.
ATTENTION : Il ne s'applique que si l'on sait déjà que le triangle est rectangle.
AUTRES FAÇONS DE LE DIRE : égalité de Pythagore, formule de Pythagore, règle de Pythagore
FAUTES FRÉQUENTES : téorème de pytagore, théorème de pytagore, theorème de pithagore
VOIR AUSSI : hypoténuse, réciproque, égalité
DESSIN : Triangle rectangle avec un carré dessiné sur chacun de ses trois côtés.

### Fiche 7
MOT : réciproque
LEÇON : py7 (4e)
DÉFINITION : Propriété obtenue en échangeant le « si » et le « alors » d'une propriété. Elle n'est pas toujours vraie.
EXEMPLE : Si BC² = AB² + AC², alors le triangle ABC est rectangle en A.
PHRASE : La réciproque du théorème de Pythagore sert à prouver qu'un triangle est rectangle.
ATTENTION : Ne cite jamais la réciproque pour calculer une longueur ni pour montrer qu'un triangle n'est pas rectangle.
AUTRES FAÇONS DE LE DIRE : sens inverse, théorème à l'envers, prouver l'angle droit
FAUTES FRÉQUENTES : réciprok, récyproque, réciproc
VOIR AUSSI : théorème de Pythagore, contraposée, démontrer

### Fiche 8
MOT : contraposée
LEÇON : py8 (4e, facultatif)
DÉFINITION : Propriété qui permet de conclure qu'un triangle n'est pas rectangle quand l'égalité de Pythagore est fausse.
EXEMPLE :
9² ≠ 6² + 8²
PHRASE : D'après la contraposée du théorème de Pythagore, le triangle DEF n'est pas rectangle.
ATTENTION : Mot facultatif au programme actuel : il suffit d'écrire que l'égalité de Pythagore n'est pas vérifiée.
AUTRES FAÇONS DE LE DIRE : égalité non vérifiée, prouver que ce n'est pas rectangle, pas d'angle droit
FAUTES FRÉQUENTES : contraposer, contraposé, contrapozée
VOIR AUSSI : réciproque, théorème de Pythagore, démontrer

---

# VÉRIFICATION OBLIGATOIRE

### 1. Recalcul de tous les carrés, sommes et valeurs approchées
* **py10 · P2 Q2 :** 3² + 5² = 9 + 25 = 34. Exact.
* **py10 · P3 :** 2² + 3² = 4 + 9 = 13 ; 13 + 6² = 13 + 36 = 49 ; √49 = 7. Exact.
* **py10 · P4 :** 2² + 6² = 4 + 36 = 40 ; 40 + 9² = 40 + 81 = 121 ; √121 = 11. Exact.
* **py10 · P5 Direct :** 1² + 4² = 1 + 16 = 17 ; 17 + 8² = 17 + 64 = 81 ; √81 = 9. Exact.
* **py10 · P5 Étapes :** 2² + 5² = 4 + 25 = 29 ; 15² − 29 = 225 − 29 = 196 ; √196 = 14. Exact.
* **py10 · P7 Piège :** 4² + 6² = 16 + 36 = 52 ; 52 + 12² = 52 + 144 = 196 ; √196 = 14. Avec 7 : 7² + 12² = 49 + 144 = 193 ; √193 ≈ 13,892 ≈ 13,9. Exact.
* **py10 · P10 Q2 :** 4² + 4² = 16 + 16 = 32 ; 32 + 7² = 32 + 49 = 81 ; √81 = 9. Exact.
* **py10 · P10 Q3 :** 2² + 10² = 4 + 100 = 104 ; 104 + 11² = 104 + 121 = 225 ; √225 = 15. Exact.
* **py11 · P3 :** 4,8² = 23,04 ; 5,5² = 30,25 ; 23,04 + 30,25 = 53,29 ; 7,3² = 53,29. Ensuite : 6² + 5,5² = 36 + 30,25 = 66,25 ; √66,25 ≈ 8,139 ≈ 8,1. Exact.
* **py11 · P4 :** 80² = 6400 ; 39² = 1521 ; 6400 + 1521 = 7921 ; 89² = 7921. Détour : 80 + 39 = 119 ; 119 − 89 = 30. Exact.
* **py11 · P5 Direct :** 7,7² = 59,29 ; 3,6² = 12,96 ; 59,29 + 12,96 = 72,25 ; 8,5² = 72,25. Exact.
* **py11 · P5 Étapes :** 9² = 81 ; 3,9² + 8² = 15,21 + 64 = 79,21 ; 81 ≠ 79,21. Exact.
* **py11 · P7 Piège :** 10² = 100 ; 6² + 7² = 36 + 49 = 85 ; 100 ≠ 85. Exact.
* **py11 · P10 Q1 :** 6,5² + 7,2² = 42,25 + 51,84 = 94,09 ; 9,7² = 94,09. Exact.
* **py11 · P10 Q2 :** 6² + 9,1² = 36 + 82,81 = 118,81 ; 10,9² = 118,81. Exact.

### 2. Tableau de contrôle des questions à choix (P2 et P10)

| Leçon | Page | Q | Choix A | Choix B | Choix C | Choix D | Bonne(s) | Pourquoi chaque mauvais choix est faux |
|---|---|---|---|---|---|---|---|---|
| py10 | P2 | Q1 | 17 | 34 | 289 | 8,5 | A | B = 17×2 (double) ; C = 17² (oubli de la racine) ; D = 17÷2 (moitié). |
| py10 | P2 | Q2 | 8 | 16 | 34 | 64 | C | A = 3+5 (sans carré) ; B = 25−9 (soustraction) ; D = (3+5)² (somme avant carré). |
| py10 | P10 | Q1 | 23 | 4,8 | 529 | 46 | A | B = √23 arrondi (pas AC²) ; C = 23² (mis au carré deux fois) ; D = 23×2. |
| py10 | P10 | Q2 | 15 cm | 9 cm | 81 cm | 8,9 cm | B | A = 4+4+7 (somme des côtés) ; C = AD² (oubli de √) ; D = erreur d'arrondi prématuré. |
| py10 | P10 | Q3 | 23 cm | 225 cm | 15 cm | 14,9 cm | C | A = 2+10+11 ; B = EH² (oubli de √) ; D = erreur d'arrondi prématuré. |
| py11 | P2 | Q1 | Réciproque | Théorème | Inégalité | Règle | B | A sert à prouver un angle droit ; C teste l'existence d'un triangle ; D ne prouve rien. |
| py11 | P2 | Q2 | 1,3 m | 8,4 m | 8,5 m | 9,7 m | C | A et B sont les petits côtés ; D est la somme 1,3 + 8,4 (pas un côté). |
| py11 | P10 | Q1 | Rect. en B | Rect. en A | Rect. en C | Non rect. | A | B et C ne sont pas opposés au plus grand côté [AC] ; D est faux car l'égalité est vraie. |
| py11 | P10 | Q2 | 15,1 m | 10,9 m | 118,81 m | 6,9 m | B | A = 6+9,1 ; C = d² (oubli de √) ; D = √(9,1²−6²) (soustraction au lieu d'addition). |
| py11 | P10 | Q3 | Justifier angle | Réciproque calcul | Phrase + unité | Arrondir tôt | A, C | B confond théorème et réciproque ; D fausse le résultat final. |

### 3. Liste des triangles utilisés (contrôle anti-doublon)
* **py10 (triangles à valeurs intermédiaires irrationnelles, aucun triplet interdit) :** (2 ; 3 ; √13) et (√13 ; 6 ; 7) ; (2 ; 6 ; √40) et (√40 ; 9 ; 11) ; (1 ; 4 ; √17) et (√17 ; 8 ; 9) ; (2 ; 5 ; √29) et (√29 ; 14 ; 15) ; (4 ; 6 ; √52) et (√52 ; 12 ; 14) ; (4 ; 4 ; √32) et (√32 ; 7 ; 9) ; (2 ; 10 ; √104) et (√104 ; 11 ; 15).
* **py11 (triangles imposés ou issus de la liste libre) :**
  * (4,8 ; 5,5 ; 7,3) — imposé par le brief (P3).
  * (5,5 ; 6 ; √66,25) — non interdit (P3).
  * (39 ; 80 ; 89) — liste libre (P4).
  * (3,6 ; 7,7 ; 8,5) — liste libre ÷ 10 (P5 Direct).
  * (3,9 ; 8 ; 9) — non rectangle (P5 Étapes).
  * (6 ; 7 ; 10) — non rectangle (P7).
  * (1,3 ; 8,4 ; 8,5) — liste libre ÷ 10 (P2 Q2).
  * (6,5 ; 7,2 ; 9,7) — liste libre ÷ 10 (P10 Q1).
  * (6 ; 9,1 ; 10,9) — liste libre ÷ 10 (P10 Q2).
* **Bilan :** 0 triangle de la liste interdite, 0 multiple de 3-4-5.

### 4. Cinq questions d'élèves pour le lexique (avec mot attendu)
1. « C'est quoi le grand côté en face de l'angle droit ? » → **hypoténuse**
2. « Comment on appelle le résultat avec le signe environ égal ? » → **valeur approchée**
3. « Quel théorème on utilise pour prouver qu'un triangle est rectangle ? » → **réciproque**
4. « Pourquoi 49 est un nombre spécial pour la racine carrée ? » → **carré parfait**
5. « Comment s'appelle la règle quand l'égalité de Pythagore est fausse ? » → **contraposée**