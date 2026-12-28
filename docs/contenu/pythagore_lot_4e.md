# Pythagore, lot 4e (py1 à py9) : texte de Gemini et corrections validées le 28/12/2026

**Version finale de py1 à py9 : `js/2-course-pyth.js`** (cours) et `js/2-pyth.js` (exercices tirés au hasard), builds 114 à 116.

## Corrections déjà appliquées (py1 à py9)
- **Toutes** : explication écrite pour chaque question du quiz final ; mots et calculs séparés.
- **py1** : 5-12-13 remplacé dans le piège (28-45-53), le texte à trous (12-35-37) et le quiz (33-56-65).
- **py2** : « Tu sauras connaître » reformulé ; √144 et l'aire 36 du quiz variées ; le bilan parle de longueur du côté.
- **py3** : passage aux racines justifié (plus l'aire est grande, plus le côté est grand) ; quiz avec √70 au lieu de √40, déjà dans le texte à trous.
- **py4** : piège, l'erreur est « prendre [AB] pour l'hypoténuse », avec 20-21-29 ; démonstration en quatre écrans, dont un animé, avec la justification des angles (les deux angles aigus font 90° ensemble) ; texte à trous : « somme » au lieu de « hypoténuse », que la grammaire donnait ; quiz avec des aires de 30 et 45 cm².
- **py5** : rappel avec 3² + 5² (6² + 8² donnait déjà la suite) ; texte à trous avec 7-24-25, « racine carrée » en entier ; quiz avec 9-40-41.
- **py6** : ligne 169 = RS² + 25 ajoutée ; rappel avec 40 + x = 121 ; piège avec 12-35-37 ; texte à trous : « différence de deux carrés » ; quiz avec 28-45-53 et 9-40-41 ; question 3 reformulée comme validé.
- **py7** : titre court « Prouver un angle droit » ; on dit que l'angle droit est en face du plus grand côté ; rappels variés (7² + 9²) ; pas à pas avec 4 ; 7,5 ; 8,5 ; réciproque admise.
- **py8** : titre court « Triangle non rectangle » ; exercices tirés au hasard, avec des résultats proches mais différents ; textes à trous reformulés (« différents », « vérifiée ») ; « contraposée » seulement dans la démonstration, mot facultatif ; quiz : [AC] est le plus grand côté, 100 ≠ 94.
- **py9** : cadre photo panoramique ; cour de 21 m sur 20 m dans les exercices ; texte à trous « opposé » ; quiz avec un mât de 12 m et un câble qui part du sommet (12,5 m).
- **Méthode (28/12/2026, build 117)** : pour un côté de l'angle droit, soustraction écrite directement, sans équation (py6 et py9). Voir `pythagore_lot2_3e.md`.

---

# Chapitre Pythagore — Lot 4e (leçons py1 à py9)

---

## Leçon py1 — Reconnaître l'hypoténuse

* **ID :** py1
* **Titre :** Reconnaître l'hypoténuse
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras repérer l'hypoténuse et les côtés de l'angle droit dans n'importe quel triangle rectangle.
* **Programme :** BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. »
* **Prérequis :** Reconnaître un triangle rectangle et le codage d'un angle droit.

### P1 · Objectif
Tu sauras repérer l'hypoténuse dans un triangle rectangle, même quand le triangle est tourné.
Tu sauras aussi nommer les deux côtés de l'angle droit.

### P2 · Rappel
**Question 1 :** Combien mesure un angle droit ?
* A. 45°
* B. 90° *(bonne réponse)*
* C. 180°
* D. 60°
*Explication :* Un angle droit mesure toujours 90 degrés.

**Question 2 :** Sur un dessin, quel signe indique un angle droit ?
* A. Un petit arc de cercle
* B. Deux petits traits
* C. Un petit carré *(bonne réponse)*
* D. Une croix
*Explication :* Le petit carré placé au sommet code un angle droit.

### P3 · Je découvre
[Figure : triangle EFG rectangle en F, angle droit en haut à droite]

① Je cherche le petit carré de l'angle droit.
Il est placé au sommet F.
② Le côté en face du sommet F est le segment [EG].
C'est l'hypoténuse du triangle EFG.
③ Les deux côtés qui touchent l'angle droit sont [FE] et [FG].
Ce sont les côtés de l'angle droit.

### P4 · Pas à pas
[Figure : triangle KLM rectangle en M, angle droit en bas, côté [KL] horizontal en haut]

**Étape 1 :** Je repère le sommet de l'angle droit.
Le petit carré est en M.

**Étape 2 :** Je regarde le côté opposé au sommet M.
C'est le segment [KL].

**Étape 3 :** Je conclus.
L'hypoténuse est [KL].
Les côtés de l'angle droit sont [MK] et [ML].

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Nomme l'hypoténuse du triangle rectangle représenté.
* **Exemple corrigé :** [triangle RST rectangle en S, angle droit à gauche]
  Le sommet de l'angle droit est S.
  L'hypoténuse est le côté [RT].
* **Erreurs fréquentes :**
  * Choisir le côté horizontal parce qu'il sert de base au dessin.
  * Choisir un côté qui touche le petit carré de l'angle droit.
  * Donner un seul point au lieu d'un segment.

**Exercice en étapes**
* **Consigne type :** Indique le sommet de l'angle droit, puis l'hypoténuse, puis les deux côtés de l'angle droit.
* **Exemple corrigé :** [triangle UVW rectangle en U, angle droit en haut]
  Sommet de l'angle droit : U.
  Hypoténuse : [VW].
  Côtés de l'angle droit : [UV] et [UW].
* **Erreurs fréquentes :**
  * Inverser l'hypoténuse et l'un des côtés de l'angle droit.
  * Oublier le sommet de l'angle droit dans le nom des deux autres côtés.

### P7 · Piège
[Figure : triangle ABC rectangle en B, angle droit en haut ; AB = 5 cm ; BC = 12 cm ; AC = 13 cm]

Léo dit que [BC] est l'hypoténuse parce que c'est le côté penché à droite.
C'est faux : le côté [BC] touche l'angle droit en B.
En face de l'angle droit B se trouve le côté [AC].
De plus, 13 est plus grand que 12 et que 5.
L'hypoténuse est donc [AC].

### P8 · Je prépare mon bilan
**Phrase 1 :** Dans un triangle rectangle, l'hypoténuse est le côté [opposé] à l'angle droit.
*Mots pièges :* voisin, égal, parallèle.
*Exemple :* Dans le triangle EFG rectangle en F, le côté en face de F est [EG].

**Phrase 2 :** L'hypoténuse est toujours le côté le plus [long] du triangle rectangle.
*Mots pièges :* court, droit, horizontal.
*Exemple :* Pour des côtés de 5 cm, 12 cm et 13 cm, le plus grand mesure 13 cm.

### P9 · Bilan
**L'hypoténuse d'un triangle rectangle**
Dans un triangle rectangle, l'[[hypoténuse]] est le côté opposé à l'angle droit.
C'est toujours le côté le plus long du triangle.
Les deux autres côtés sont les [[côtés de l'angle droit]].
*Exemple :* Dans le triangle ABC rectangle en A, l'hypoténuse est [BC].

### P10 · Je vérifie
**Question 1 :** Dans un triangle MNP rectangle en P, quelle est l'hypoténuse ?
* A. [MN] *(bonne réponse)*
* B. [MP]
* C. [NP]
* D. P

**Question 2 :** Un triangle rectangle a des côtés de 8 cm, 15 cm et 17 cm. Quelle est la longueur de son hypoténuse ?
* A. 8 cm
* B. 15 cm
* C. 17 cm *(bonne réponse)*
* D. 23 cm

**Question 3 :** Quelles affirmations sont vraies pour un triangle IJK rectangle en J ? *(plusieurs bonnes réponses)*
* A. L'hypoténuse est [IK] *(bonne réponse)*
* B. L'hypoténuse est [IJ]
* C. [JI] et [JK] sont les côtés de l'angle droit *(bonne réponse)*
* D. [IK] est le côté le plus court

---

## Leçon py2 — Carrés parfaits et racine carrée

* **ID :** py2
* **Titre :** Carrés parfaits et racine carrée
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras connaître les carrés parfaits jusqu'à 144 et trouver le côté d'un carré à partir de son aire.
* **Programme :** BO 2020, cycle 4 : « Définition de la racine carrée. » ; BO 2020, cycle 4 : « Les carrés parfaits de 1 à 144. »
* **Prérequis :** Calculer l'aire d'un carré, utiliser la notation du carré d'un nombre.

### P1 · Objectif
Tu sauras reconnaître les carrés parfaits de 1 à 144.
Tu sauras trouver la longueur du côté d'un carré quand tu connais son aire.

### P2 · Rappel
**Question 1 :** Quelle est l'aire d'un carré de côté 5 cm ?
* A. 10 cm²
* B. 20 cm²
* C. 25 cm² *(bonne réponse)*
* D. 15 cm²
*Explication :* L'aire d'un carré est égale au côté multiplié par lui-même.

**Question 2 :** Combien vaut 8² ?
* A. 16
* B. 64 *(bonne réponse)*
* C. 48
* D. 82
*Explication :* Le carré de 8 est égal au produit de 8 par 8.

### P3 · Je découvre
[Figure : carré ABCD d'aire 49 cm² ; côté AB cherché]

① Je cherche le nombre positif qui, multiplié par lui-même, donne 49.
② Je connais mes tables de carrés :
7 × 7 = 49
7² = 49
③ Ce nombre s'appelle la racine carrée de 49 :
√49 = 7
Le côté du carré mesure 7 cm.

### P4 · Pas à pas
[Figure : carré EFGH d'aire 121 cm² ; côté EF cherché]

**Étape 1 :** Je cherche le nombre positif dont le carré vaut 121.
EF² = 121

**Étape 2 :** Je teste les carrés parfaits proches.
10² = 100
11² = 121

**Étape 3 :** J'écris la racine carrée et je conclus.
EF = √121
EF = 11
Le côté EF mesure 11 cm.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Calcule la racine carrée du nombre donné.
* **Exemple corrigé :** Calculer √81.
  9 × 9 = 81
  √81 = 9
* **Erreurs fréquentes :**
  * Diviser le nombre par 2 au lieu de chercher sa racine carrée.
  * Confondre 9² avec 9 × 2.

**Exercice en étapes**
* **Consigne type :** Un carré a une aire donnée. Trouve la longueur de son côté.
* **Exemple corrigé :** Un carré a une aire de 144 cm².
  c² = 144
  c = √144
  c = 12
  Le côté mesure 12 cm.
* **Erreurs fréquentes :**
  * Diviser l'aire par 4 (confusion avec le périmètre).
  * Oublier l'unité de longueur (cm et non cm²).

### P7 · Piège
Inès veut calculer 6² puis √36.
Elle écrit que 6² vaut 12 et que √36 vaut 18.
C'est faux : le carré n'est pas le double, et la racine carrée n'est pas la moitié.
Vérification :
6² = 6 × 6 = 36
√36 = 6
18 × 18 = 324

### P8 · Je prépare mon bilan
**Phrase 1 :** Un carré parfait est le produit d'un nombre [entier] par lui-même.
*Mots pièges :* décimal, fractionnaire, quelconque.
*Exemple :*
8 × 8 = 64

**Phrase 2 :** La racine carrée d'un nombre positif est le nombre positif dont le [carré] vaut ce nombre.
*Mots pièges :* double, triple, quart.
*Exemple :*
10 × 10 = 100
√100 = 10

### P9 · Bilan
**Carrés parfaits et racine carrée**
Les [[carrés parfaits]] de 1 à 144 sont :
1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.
La [[racine carrée]] d'un nombre positif est le côté du carré ayant ce nombre pour aire.
*Exemple :*
√64 = 8

### P10 · Je vérifie
**Question 1 :** Combien vaut √144 ?
* A. 72
* B. 12 *(bonne réponse)*
* C. 14
* D. 36

**Question 2 :** Un carré a une aire de 36 cm². Combien mesure son côté ?
* A. 9 cm
* B. 18 cm
* C. 6 cm *(bonne réponse)*
* D. 12 cm

**Question 3 :** Quels nombres sont des carrés parfaits ? *(plusieurs bonnes réponses)*
* A. 49 *(bonne réponse)*
* B. 50
* C. 121 *(bonne réponse)*
* D. 80

---

## Leçon py3 — Encadrer et approcher une racine carrée

* **ID :** py3
* **Titre :** Encadrer et approcher une racine carrée
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras encadrer une racine carrée entre deux entiers consécutifs et donner sa valeur approchée à la calculatrice.
* **Programme :** Éduscol, attendus de 4e (hors BO) : « Il encadre la racine carrée d'un nombre positif entre deux entiers. »
* **Prérequis :** Leçon py2 (carrés parfaits de 1 à 144).

### P1 · Objectif
Tu sauras encadrer une racine carrée entre deux entiers qui se suivent.
Tu sauras aussi distinguer la valeur exacte et la valeur approchée.

### P2 · Rappel
**Question 1 :** Combien vaut 7² ?
* A. 14
* B. 49 *(bonne réponse)*
* C. 42
* D. 77
*Explication :* 7 multiplié par 7 donne 49.

**Question 2 :** Quel est l'arrondi au dixième de 4,472 ?
* A. 4,4
* B. 4,47
* C. 4,5 *(bonne réponse)*
* D. 5
*Explication :* Le chiffre des centièmes est 7, donc on arrondit au dixième supérieur.

### P3 · Je découvre
[Figure : carré IJKL d'aire 20 cm² ; comparé à un carré d'aire 16 cm² et un carré d'aire 25 cm²]

① 20 n'est pas un carré parfait.
Je l'encadre entre deux carrés parfaits qui se suivent :
16 < 20 < 25
② Je prends la racine carrée de chaque nombre :
√16 < √20 < √25
4 < √20 < 5
③ La valeur exacte du côté est √20.
À la calculatrice, j'obtiens la valeur approchée au dixième :
√20 ≈ 4,5

### P4 · Pas à pas
Encadrer √55 entre deux entiers consécutifs, puis arrondir au dixième.

**Étape 1 :** Je cherche les deux carrés parfaits qui encadrent 55.
49 < 55 < 64

**Étape 2 :** Je passe aux racines carrées.
7 < √55 < 8

**Étape 3 :** Je tape √55 à la calculatrice.
La calculatrice affiche environ 7,416.

**Étape 4 :** J'arrondis au dixième avec le signe environ égal.
√55 ≈ 7,4

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Encadre la racine carrée entre deux entiers consécutifs.
* **Exemple corrigé :** Encadrer √90.
  81 < 90 < 100
  9 < √90 < 10
* **Erreurs fréquentes :**
  * Encadrer 90 entre 89 et 91 au lieu de deux carrés parfaits.
  * Écrire 81 < √90 < 100 en oubliant de prendre la racine carrée des bornes.

**Exercice en étapes**
* **Consigne type :** Encadre la racine carrée entre deux entiers, puis donne sa valeur approchée au dixième.
* **Exemple corrigé :** Pour √30.
  25 < 30 < 36
  5 < √30 < 6
  √30 ≈ 5,5
* **Erreurs fréquentes :**
  * Utiliser le signe égal au lieu du signe environ égal pour la valeur approchée.
  * Couper les chiffres au lieu d'arrondir (écrire 5,4 au lieu de 5,5 pour 5,477).

### P7 · Piège
Nolan tape √20 à la calculatrice et écrit :
√20 = 4,5
C'est faux : 4,5 n'est qu'une valeur approchée.
Vérification :
4,5 × 4,5 = 20,25
20,25 ≠ 20
Il faut donc écrire :
√20 ≈ 4,5

### P8 · Je prépare mon bilan
**Phrase 1 :** Pour encadrer une racine carrée, on encadre d'abord le nombre entre deux [carrés] parfaits qui se suivent.
*Mots pièges :* multiples, diviseurs, produits.
*Exemple :*
36 < 40 < 49
6 < √40 < 7

**Phrase 2 :** Une valeur approchée s'écrit toujours avec le symbole [≈].
*Mots pièges :* =, <, −.
*Exemple :* √40 est proche de 6,3.

### P9 · Bilan
**Encadrement et valeur approchée**
Pour encadrer une racine carrée, on utilise deux carrés parfaits consécutifs.
16 < 20 < 25
4 < √20 < 5
La [[valeur exacte]] garde le signe égal ; la [[valeur approchée]] utilise le signe environ égal.
√20 ≈ 4,5

### P10 · Je vérifie
**Question 1 :** Entre quels entiers consécutifs se trouve √40 ?
* A. 6 et 7 *(bonne réponse)*
* B. 5 et 6
* C. 7 et 8
* D. 39 et 41

**Question 2 :** Entre quels entiers consécutifs se trouve √110 ?
* A. 9 et 10
* B. 10 et 11 *(bonne réponse)*
* C. 11 et 12
* D. 54 et 56

**Question 3 :** Quelle écriture est correcte ?
* A. √10 = 3,2
* B. √10 = 5
* C. √10 ≈ 3,2 *(bonne réponse)*
* D. √10 ≈ 5

---

## Leçon py4 — Écrire l'égalité de Pythagore

* **ID :** py4
* **Titre :** Écrire l'égalité de Pythagore
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras écrire l'égalité de Pythagore dans un triangle rectangle à partir des aires des carrés construits sur ses côtés.
* **Programme :** BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. »
* **Prérequis :** Leçon py1 (hypoténuse), calcul littéral (substituer une valeur).

### P1 · Objectif
Tu sauras relier les aires des trois carrés construits sur les côtés d'un triangle rectangle.
Tu sauras écrire l'égalité de Pythagore sans te tromper de côté.

### P2 · Rappel
**Question 1 :** Dans un triangle DEF rectangle en E, quelle est l'hypoténuse ?
* A. [DE]
* B. [EF]
* C. [DF] *(bonne réponse)*
* D. E
*Explication :* Le côté opposé à l'angle droit E est [DF].

**Question 2 :** Si AB = 4 cm, combien vaut AB² ?
* A. 8
* B. 16 *(bonne réponse)*
* C. 44
* D. 12
*Explication :* AB² est le produit de AB par AB, soit 4 fois 4.

### P3 · Je découvre
[Figure : triangle ABC rectangle en A, angle droit en haut à gauche ; trois carrés dessinés sur les côtés : aire 9 cm² sur [AB], aire 16 cm² sur [AC], aire 25 cm² sur [BC] ; AB = 3 cm ; AC = 4 cm ; BC = 5 cm]

① Je compare les aires des trois carrés construits sur les côtés :
9 + 16 = 25
② L'aire du grand carré sur l'hypoténuse est égale à la somme des aires des deux petits carrés.
③ J'écris cette relation avec les noms des côtés :
BC² = AB² + AC²
C'est l'égalité de Pythagore.

### P4 · Pas à pas
[Figure : triangle PQR rectangle en Q, angle droit en bas à droite ; aucune longueur affichée]

**Étape 1 :** Je vérifie que le triangle est rectangle.
Le triangle PQR est rectangle en Q.

**Étape 2 :** Je repère l'hypoténuse.
Le côté en face de Q est [PR].

**Étape 3 :** Je place le carré de l'hypoténuse seul d'un côté du signe égal.
PR² = PQ² + QR²

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Écris l'égalité de Pythagore pour le triangle rectangle donné.
* **Exemple corrigé :** [triangle IJK rectangle en I, angle droit en haut]
  L'hypoténuse est [JK].
  JK² = IJ² + IK²
* **Erreurs fréquentes :**
  * Écrire le carré d'un côté de l'angle droit comme la somme des deux autres carrés.
  * Oublier les exposants 2 (écrire JK = IJ + IK).

**Exercice en étapes**
* **Consigne type :** Nomme l'hypoténuse, puis écris l'égalité de Pythagore, puis vérifie avec les aires des carrés.
* **Exemple corrigé :** [triangle LMN rectangle en M ; LM = 5 cm ; MN = 12 cm ; LN = 13 cm]
  Hypoténuse : [LN].
  LN² = LM² + MN²
  13² = 5² + 12²
  169 = 25 + 144
* **Erreurs fréquentes :**
  * Écrire le carré d'un côté de l'angle droit seul devant le signe égal.
  * Additionner 5 et 12 avant de mettre au carré.

### P6 · Démonstration
*Statut : propriété démontrée (démonstration par les aires).*

**Écran 1 :** On construit un grand carré de côté a + b contenant quatre triangles rectangles identiques (côtés a et b, hypoténuse c) dans les quatre coins. Au centre apparaît un quadrilatère de côté c.
**Écran 2 :** En additionnant les angles sur un bord du grand carré, on montre que chaque angle du quadrilatère central mesure 90°. C'est un carré d'aire c².
**Écran 3 :** Dans un second grand carré identique de côté a + b, on déplace les quatre mêmes triangles pour former deux rectangles de côtés a et b.
**Écran 4 :** L'espace libre forme deux carrés d'aires a² et b². Les deux grands carrés ont la même aire et contiennent les quatre mêmes triangles, donc les aires libres sont égales :
c² = a² + b²

### P7 · Piège
[Figure : triangle ABC rectangle en A ; AB = 3 cm ; AC = 4 cm ; BC = 5 cm]

Sam écrit l'égalité en mettant le côté AB seul :
AB² = AC² + BC²
C'est faux : [AB] est un côté de l'angle droit, pas l'hypoténuse.
Vérification :
AB² = 3² = 9
AC² + BC² = 4² + 5² = 16 + 25 = 41
9 ≠ 41
L'égalité juste met l'hypoténuse [BC] seule :
BC² = AB² + AC²

### P8 · Je prépare mon bilan
**Phrase 1 :** Le théorème de Pythagore s'applique uniquement dans un triangle [rectangle].
*Mots pièges :* isocèle, équilatéral, quelconque.
*Exemple :* Le triangle ABC possède un angle droit en A.

**Phrase 2 :** Le carré de la longueur de l'[hypoténuse] est égal à la somme des carrés des deux autres côtés.
*Mots pièges :* hauteur, médiane, diagonale.
*Exemple :* Dans le triangle EFG rectangle en F :
EG² = EF² + FG²

### P9 · Bilan
**Le théorème de Pythagore**
Si un triangle est rectangle, le carré de la longueur de l'[[hypoténuse]] est égal à la somme des carrés des longueurs des deux autres côtés.
*Exemple :* Si ABC est rectangle en A, alors :
BC² = AB² + AC²

### P10 · Je vérifie
**Question 1 :** Dans un triangle RST rectangle en T, quelle est l'égalité de Pythagore ?
* A. RT² = RS² + ST²
* B. RS² = RT² + ST² *(bonne réponse)*
* C. ST² = RS² + RT²
* D. RS = RT + ST

**Question 2 :** Un triangle rectangle porte deux petits carrés d'aires 25 cm² et 144 cm² sur les côtés de l'angle droit. Quelle est l'aire du carré sur l'hypoténuse ?
* A. 169 cm² *(bonne réponse)*
* B. 119 cm²
* C. 17 cm²
* D. 13 cm²

**Question 3 :** Dans un triangle UVW rectangle en V, quelles égalités sont vraies ? *(plusieurs bonnes réponses)*
* A. UW² = UV² + VW² *(bonne réponse)*
* B. UV² + VW² = UW² *(bonne réponse)*
* C. UV² = UW² + VW²
* D. UW = UV + VW

---

## Leçon py5 — Calculer la longueur de l'hypoténuse

* **ID :** py5
* **Titre :** Calculer la longueur de l'hypoténuse
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras calculer la longueur de l'hypoténuse d'un triangle rectangle en rédigeant en trois temps.
* **Programme :** Éduscol, attendus de 4e (hors BO) : « Il sait calculer une longueur d'un côté d'un triangle rectangle à partir de la connaissance des longueurs des deux autres côtés. »
* **Prérequis :** Leçons py3 et py4.

### P1 · Objectif
Tu sauras calculer la longueur de l'hypoténuse d'un triangle rectangle.
Tu sauras rédiger ta réponse en trois temps : Je sais que, J'utilise, Je conclus.

### P2 · Rappel
**Question 1 :** Combien vaut 6² + 8² ?
* A. 28
* B. 100 *(bonne réponse)*
* C. 196
* D. 14
*Explication :* 6² vaut 36 et 8² vaut 64 ; leur somme fait 100.

**Question 2 :** Si BC² = 169, combien vaut BC ?
* A. 13 *(bonne réponse)*
* B. 84,5
* C. 169
* D. 14
*Explication :* La racine carrée de 169 est 13 car 13 fois 13 égale 169.

### P3 · Je découvre
[Figure : triangle MNP rectangle en M, angle droit en bas à droite ; MN = 6 cm ; MP = 8 cm ; NP cherché]

① **Je sais que** le triangle MNP est rectangle en M.
② **J'utilise** le théorème de Pythagore :
NP² = MN² + MP²
NP² = 6² + 8²
NP² = 36 + 64 = 100
③ **Je conclus** en prenant la racine carrée :
NP = √100 = 10
L'hypoténuse [NP] mesure 10 cm.

### P4 · Pas à pas
[Figure : triangle EFG rectangle en E, angle droit en haut ; EF = 8 cm ; EG = 15 cm ; FG cherché]

**Étape 1 :** Je sais que le triangle EFG est rectangle en E.

**Étape 2 :** J'écris l'égalité de Pythagore et je remplace par les nombres.
FG² = EF² + EG²
FG² = 8² + 15²
FG² = 64 + 225 = 289

**Étape 3 :** Je prends la racine carrée pour trouver FG.
FG = √289 = 17

**Étape 4 :** Je conclus.
L'hypoténuse [FG] mesure 17 cm.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Calcule la longueur de l'hypoténuse (arrondie au dixième si besoin).
* **Exemple corrigé :** [triangle ABC rectangle en A ; AB = 7 cm ; AC = 24 cm ; BC cherché]
  Je sais que ABC est rectangle en A.
  J'utilise le théorème de Pythagore :
  BC² = AB² + AC²
  BC² = 7² + 24²
  BC² = 49 + 576 = 625
  BC = √625 = 25
  Je conclus : BC mesure 25 cm.
* **Erreurs fréquentes :**
  * Oublier de prendre la racine carrée à la fin (répondre 625 cm).
  * Additionner 7 et 24 au lieu d'additionner leurs carrés.
  * Calculer 7 × 2 au lieu de 7².

**Exercice en étapes**
* **Consigne type :** Calcule la longueur exacte puis la valeur approchée au dixième de l'hypoténuse.
* **Exemple corrigé :** [triangle RST rectangle en R ; RS = 4 cm ; RT = 7 cm ; ST cherché]
  ST² = RS² + RT²
  ST² = 4² + 7²
  ST² = 16 + 49 = 65
  ST = √65
  ST ≈ 8,1
  L'hypoténuse mesure environ 8,1 cm.
* **Erreurs fréquentes :**
  * Écrire ST = 8,1 au lieu de ST ≈ 8,1.
  * Croire que √(16 + 49) est égal à √16 + √49.

### P7 · Piège
Pour calculer √(9 + 16), Maya écrit :
√(9 + 16) = √9 + √16 = 3 + 4 = 7
C'est faux : on doit toujours calculer la somme sous la racine d'abord.
Vérification :
9 + 16 = 25
√25 = 5
5 ≠ 7
La racine carrée d'une somme n'est pas égale à la somme des racines carrées.

### P8 · Je prépare mon bilan
**Phrase 1 :** Pour calculer l'hypoténuse, on [additionne] les carrés des deux côtés de l'angle droit.
*Mots pièges :* soustrait, multiplie, divise.
*Exemple :*
BC² = 5² + 12² = 25 + 144 = 169

**Phrase 2 :** À la fin du calcul, on prend la [racine] carrée pour obtenir la longueur.
*Mots pièges :* moitié, somme, différence.
*Exemple :*
BC² = 169
BC = √169 = 13

### P9 · Bilan
**Calculer l'hypoténuse**
1. Je sais que le triangle est rectangle.
2. J'utilise le [[théorème]] de Pythagore et j'additionne les carrés.
3. Je conclus en prenant la racine carrée.
BC² = 36 + 64 = 100
BC = √100 = 10 cm

### P10 · Je vérifie
**Question 1 :** Dans un triangle ABC rectangle en A, AB = 5 cm et AC = 12 cm. Quelle est la longueur BC ?
* A. 13 cm *(bonne réponse)*
* B. 17 cm
* C. 169 cm
* D. 11 cm

**Question 2 :** Dans un triangle EFG rectangle en F, FE = 2,5 cm et FG = 6 cm. Combien vaut EG² ?
* A. 8,5
* B. 29,75
* C. 42,25 *(bonne réponse)*
* D. 17

**Question 3 :** Dans un triangle IJK rectangle en I, IJ = 2 cm et IK = 5 cm. Quelle est la valeur exacte de JK ?
* A. 7 cm
* B. √29 cm *(bonne réponse)*
* C. √7 cm
* D. 29 cm

---

## Leçon py6 — Calculer un côté de l'angle droit

* **ID :** py6
* **Titre :** Calculer un côté de l'angle droit
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras calculer la longueur d'un côté de l'angle droit d'un triangle rectangle par soustraction des carrés.
* **Programme :** Éduscol, attendus de 4e (hors BO) : « Il sait calculer une longueur d'un côté d'un triangle rectangle à partir de la connaissance des longueurs des deux autres côtés. »
* **Prérequis :** Leçon py5, résolution d'une équation du type a + x = b.

### P1 · Objectif
Tu sauras calculer la longueur d'un côté de l'angle droit quand tu connais l'hypoténuse et l'autre côté.
Tu sauras pourquoi il faut soustraire les carrés.

### P2 · Rappel
**Question 1 :** Quelle est la solution de l'équation 25 + x = 169 ?
* A. 194
* B. 144 *(bonne réponse)*
* C. 134
* D. 14
*Explication :* On retire 25 des deux membres : 169 moins 25 donne 144.

**Question 2 :** Combien vaut 17² − 15² ?
* A. 4
* B. 514
* C. 64 *(bonne réponse)*
* D. 32
*Explication :* 17² vaut 289 et 15² vaut 225 ; leur différence vaut 64.

### P3 · Je découvre
[Figure : triangle RST rectangle en R, angle droit en haut ; RT = 5 cm ; ST = 13 cm ; RS cherché]

① **Je sais que** le triangle RST est rectangle en R.
L'hypoténuse est [ST].
② **J'utilise** le théorème de Pythagore :
ST² = RS² + RT²
13² = RS² + 5²
RS² = 169 − 25 = 144
③ **Je conclus :**
RS = √144 = 12
Le côté [RS] mesure 12 cm.

### P4 · Pas à pas
[Figure : triangle UVW rectangle en U, angle droit à gauche ; UV = 20 cm ; VW = 29 cm ; UW cherché]

**Étape 1 :** Je sais que UVW est rectangle en U.
L'hypoténuse est [VW].

**Étape 2 :** J'écris l'égalité de Pythagore et je remplace.
VW² = UV² + UW²
29² = 20² + UW²
841 = 400 + UW²

**Étape 3 :** J'isole UW² en soustrayant 400.
UW² = 841 − 400 = 441

**Étape 4 :** Je prends la racine carrée et je conclus.
UW = √441 = 21
Le côté [UW] mesure 21 cm.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Calcule la longueur du côté de l'angle droit manquant.
* **Exemple corrigé :** [triangle ABC rectangle en B ; AB = 9 cm ; AC = 41 cm ; BC cherché]
  Je sais que ABC est rectangle en B.
  J'utilise le théorème de Pythagore :
  AC² = AB² + BC²
  41² = 9² + BC²
  1681 = 81 + BC²
  BC² = 1681 − 81 = 1600
  BC = √1600 = 40
  Je conclus : BC mesure 40 cm.
* **Erreurs fréquentes :**
  * Additionner 1681 et 81 au lieu de soustraire.
  * Soustraire dans le mauvais sens (81 − 1681) et trouver un nombre négatif.
  * Oublier la racine carrée à la fin.

**Exercice en étapes**
* **Consigne type :** Calcule la valeur exacte puis la valeur approchée au dixième du côté cherché.
* **Exemple corrigé :** [triangle DEF rectangle en D ; DE = 4 cm ; EF = 9 cm ; DF cherché]
  EF² = DE² + DF²
  9² = 4² + DF²
  81 = 16 + DF²
  DF² = 81 − 16 = 65
  DF = √65
  DF ≈ 8,1
  Le côté [DF] mesure environ 8,1 cm.
* **Erreurs fréquentes :**
  * Trouver un côté plus grand que l'hypoténuse (9 cm) sans s'apercevoir de l'erreur.
  * Écrire DF = 8,1 au lieu de DF ≈ 8,1.

### P7 · Piège
[Figure : triangle KLM rectangle en K ; KL = 8 cm ; LM = 17 cm ; KM cherché]

Tom additionne les deux carrés :
KM² = 17² + 8² = 289 + 64 = 353
KM = √353 ≈ 18,8
C'est impossible : le côté [KM] serait plus long que l'hypoténuse [LM] qui mesure 17 cm.
Il fallait soustraire :
KM² = 17² − 8² = 289 − 64 = 225
KM = √225 = 15 cm

### P8 · Je prépare mon bilan
**Phrase 1 :** Pour trouver un côté de l'angle droit, on [soustrait] le carré du côté connu au carré de l'hypoténuse.
*Mots pièges :* additionne, multiplie, ajoute.
*Exemple :*
RS² = 13² − 5² = 169 − 25 = 144

**Phrase 2 :** Un côté de l'angle droit est toujours plus [court] que l'hypoténuse.
*Mots pièges :* long, grand, large.
*Exemple :* 12 cm est inférieur à 13 cm.

### P9 · Bilan
**Calculer un côté de l'angle droit**
On écrit d'abord l'égalité de Pythagore avec l'hypoténuse seule.
On isole ensuite le carré cherché par une soustraction.
RS² = 13² − 5² = 144
RS = √144 = 12 cm

### P10 · Je vérifie
**Question 1 :** Dans un triangle MNP rectangle en M, MN = 12 cm et NP = 13 cm. Quelle est la longueur MP ?
* A. 5 cm *(bonne réponse)*
* B. 25 cm
* C. 17,7 cm
* D. 1 cm

**Question 2 :** Dans un triangle ABC rectangle en A, AC = 7 cm et BC = 25 cm. Quel calcul donne AB² ?
* A. 25² + 7²
* B. 25² − 7² *(bonne réponse)*
* C. 7² − 25²
* D. 25 − 7

**Question 3 :** Dans un triangle rectangle, l'hypoténuse mesure 17 cm et un côté mesure 8 cm. Sans calculer, quelle réponse est impossible pour le troisième côté ?
* A. 15 cm
* B. 14,5 cm
* C. 18,8 cm *(bonne réponse)*
* D. 16 cm

---

## Leçon py7 — Montrer qu'un triangle est rectangle

* **ID :** py7
* **Titre :** Montrer qu'un triangle est rectangle
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras démontrer qu'un triangle est rectangle à partir des longueurs de ses trois côtés.
* **Programme :** BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. » ; Éduscol, attendus de 4e (hors BO) : « Il démontre qu'un triangle est un triangle rectangle à partir de la connaissance des longueurs de ses côtés. »
* **Prérequis :** Leçon py4 (égalité de Pythagore).

### P1 · Objectif
Tu sauras prouver qu'un triangle est rectangle quand tu connais ses trois longueurs.
Tu sauras calculer séparément avant de conclure.

### P2 · Rappel
**Question 1 :** Parmi 8 cm, 15 cm et 17 cm, quel est le plus grand côté ?
* A. 8 cm
* B. 15 cm
* C. 17 cm *(bonne réponse)*
* D. 23 cm
*Explication :* 17 est le plus grand des trois nombres.

**Question 2 :** Combien vaut 8² + 15² ?
* A. 289 *(bonne réponse)*
* B. 529
* C. 46
* D. 161
*Explication :* 8² vaut 64 et 15² vaut 225 ; leur somme fait 289.

### P3 · Je découvre
[Figure : triangle UVW sans codage d'angle droit, sommet V en bas ; UV = 8 cm ; VW = 15 cm ; UW = 17 cm]

① Je repère le plus grand côté : c'est [UW].
UW² = 17² = 289
② Je calcule séparément la somme des carrés des deux autres côtés :
UV² + VW² = 8² + 15² = 64 + 225 = 289
③ Je compare les deux résultats :
UW² = UV² + VW²
D'après la réciproque du théorème de Pythagore, le triangle UVW est rectangle en V.

### P4 · Pas à pas
[Figure : triangle ABC sans codage d'angle droit ; AB = 10 cm ; AC = 24 cm ; BC = 26 cm]

**Étape 1 :** Je repère le plus grand côté : [BC].
BC² = 26² = 676

**Étape 2 :** Je calcule la somme des carrés des deux autres côtés.
AB² + AC² = 10² + 24² = 100 + 576 = 676

**Étape 3 :** Je constate l'égalité.
BC² = AB² + AC²

**Étape 4 :** Je conclus avec la réciproque.
D'après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en A.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Démontre que le triangle est rectangle et précise en quel sommet.
* **Exemple corrigé :** [triangle DEF ; DE = 3,5 cm ; DF = 12 cm ; EF = 12,5 cm]
  Plus grand côté : [EF].
  EF² = 12,5² = 156,25
  DE² + DF² = 3,5² + 12² = 12,25 + 144 = 156,25
  EF² = DE² + DF²
  D'après la réciproque du théorème de Pythagore, DEF est rectangle en D.
* **Erreurs fréquentes :**
  * Écrire EF² = DE² + DF² dès la première ligne avant d'avoir calculé.
  * Se tromper de sommet pour l'angle droit (dire rectangle en E au lieu de D).

**Exercice en étapes**
* **Consigne type :** Calcule le carré du plus grand côté, puis la somme des carrés des deux autres, puis conclus.
* **Exemple corrigé :** [triangle GHI ; GH = 4 cm ; HI = 7,5 cm ; GI = 8,5 cm]
  GI² = 8,5² = 72,25
  GH² + HI² = 4² + 7,5² = 16 + 56,25 = 72,25
  GI² = GH² + HI²
  D'après la réciproque du théorème de Pythagore, GHI est rectangle en H.
* **Erreurs fréquentes :**
  * Choisir un petit côté comme côté isolé.
  * Citer le théorème au lieu de sa réciproque.

### P6 · Démonstration
*Statut : propriété admise.*
En 4e, on admet la réciproque du théorème de Pythagore : si le carré du plus grand côté d'un triangle est égal à la somme des carrés des deux autres côtés, alors ce triangle est rectangle.

### P7 · Piège
[Figure : triangle MNP dessiné avec un angle proche de 90° ; MN = 5 cm ; NP = 11 cm ; MP = 12 cm]

Zoé regarde le dessin et dit que MNP est rectangle en N.
C'est faux : un dessin ne prouve jamais qu'un angle est droit.
Vérification :
MP² = 12² = 144
MN² + NP² = 5² + 11² = 25 + 121 = 146
144 ≠ 146
Le triangle MNP n'est pas rectangle.

### P8 · Je prépare mon bilan
**Phrase 1 :** Pour prouver qu'un triangle est rectangle, on utilise la [réciproque] du théorème de Pythagore.
*Mots pièges :* définition, hauteur, symétrie.
*Exemple :*
BC² = AB² + AC²
Le triangle ABC est rectangle en A.

**Phrase 2 :** On calcule [séparément] le carré du plus grand côté et la somme des carrés des deux autres.
*Mots pièges :* ensemble, mentalement, au hasard.
*Exemple :*
17² = 289
8² + 15² = 289

### P9 · Bilan
**La réciproque du théorème de Pythagore**
On calcule séparément le carré du plus grand côté et la somme des carrés des deux autres.
S'ils sont égaux, d'après la [[réciproque]] du théorème de Pythagore, le triangle est rectangle.
17² = 289
8² + 15² = 289

### P10 · Je vérifie
**Question 1 :** Pour montrer qu'un triangle ABC est rectangle, quel outil utilise-t-on ?
* A. La réciproque du théorème de Pythagore *(bonne réponse)*
* B. Le théorème de Pythagore
* C. La définition du carré
* D. L'équerre sur le dessin

**Question 2 :** Un triangle RST a pour côtés RS = 7 cm, ST = 24 cm et RT = 25 cm. En quel sommet est-il rectangle ?
* A. R
* B. S *(bonne réponse)*
* C. T
* D. Il n'est pas rectangle

**Question 3 :** Pour tester si EFG (EF = 16 cm, FG = 30 cm, EG = 34 cm) est rectangle, quel carré calcule-t-on seul ?
* A. EF²
* B. FG²
* C. EG² *(bonne réponse)*
* D. 16² + 30²

---

## Leçon py8 — Montrer qu'un triangle n'est pas rectangle

* **ID :** py8
* **Titre :** Montrer qu'un triangle n'est pas rectangle
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras démontrer qu'un triangle n'est pas rectangle quand l'égalité de Pythagore n'est pas vérifiée.
* **Programme :** BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. » (Complément BO 2026, 4e, applicable à la rentrée 2027 : « Connaitre le théorème de Pythagore, sa réciproque, sa contraposée. » — mot « contraposée » facultatif, méthode obligatoire).
* **Prérequis :** Leçon py7.

### P1 · Objectif
Tu sauras prouver qu'un triangle n'est pas rectangle à partir de ses trois longueurs.
Tu sauras rédiger la conclusion sans confondre avec la réciproque.

### P2 · Rappel
**Question 1 :** Combien vaut 7² + 8² ?
* A. 113 *(bonne réponse)*
* B. 225
* C. 30
* D. 15
*Explication :* 7² vaut 49 et 8² vaut 64 ; 49 plus 64 égale 113.

**Question 2 :** Les nombres 113 et 121 sont-ils égaux ?
* A. Oui
* B. Non, 113 ≠ 121 *(bonne réponse)*
* C. Oui, à peu près
* D. On ne peut pas savoir
*Explication :* 113 est différent de 121.

### P3 · Je découvre
[Figure : triangle DEF sans codage d'angle droit, sommet E en haut ; DE = 6 cm ; EF = 8 cm ; DF = 9 cm]

① Je repère le plus grand côté : c'est [DF].
DF² = 9² = 81
② Je calcule séparément la somme des carrés des deux autres côtés :
DE² + EF² = 6² + 8² = 36 + 64 = 100
③ Je compare les deux résultats :
81 ≠ 100
L'égalité de Pythagore n'est pas vérifiée, donc le triangle DEF n'est pas rectangle.

### P4 · Pas à pas
[Figure : triangle KLM sans codage d'angle droit ; KL = 7 cm ; LM = 8 cm ; KM = 11 cm]

**Étape 1 :** Je calcule le carré du plus grand côté [KM].
KM² = 11² = 121

**Étape 2 :** Je calcule la somme des carrés des deux autres côtés.
KL² + LM² = 7² + 8² = 49 + 64 = 113

**Étape 3 :** Je compare les deux résultats.
121 ≠ 113
KM² ≠ KL² + LM²

**Étape 4 :** Je conclus.
L'égalité de Pythagore n'est pas vérifiée, donc le triangle KLM n'est pas rectangle.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Le triangle est-il rectangle ? Justifie par un calcul.
* **Exemple corrigé :** [triangle ABC ; AB = 8 cm ; BC = 14 cm ; AC = 16 cm]
  Plus grand côté : [AC].
  AC² = 16² = 256
  AB² + BC² = 8² + 14² = 64 + 196 = 260
  256 ≠ 260
  L'égalité de Pythagore n'est pas vérifiée, donc ABC n'est pas rectangle.
* **Erreurs fréquentes :**
  * Conclure « d'après la réciproque » au lieu de constater que l'égalité de Pythagore n'est pas vérifiée.
  * Dire que le triangle est « presque rectangle » parce que 256 et 260 sont proches.

**Exercice en étapes**
* **Consigne type :** Calcule séparément les carrés, compare-les, puis conclus sur la nature du triangle.
* **Exemple corrigé :** [triangle PQR ; PQ = 2,5 cm ; QR = 3,5 cm ; PR = 4,3 cm]
  PR² = 4,3² = 18,49
  PQ² + QR² = 2,5² + 3,5² = 6,25 + 12,25 = 18,5
  18,49 ≠ 18,5
  Le triangle PQR n'est pas rectangle.
* **Erreurs fréquentes :**
  * Arrondir 18,49 à 18,5 et conclure à tort que le triangle est rectangle.
  * Ne pas isoler le plus grand côté.

### P6 · Démonstration
*Statut : propriété démontrée (raisonnement par l'absurde).*
Si le triangle était rectangle, alors d'après le théorème de Pythagore, le carré du plus grand côté serait égal à la somme des carrés des deux autres côtés.
Comme les deux résultats sont différents, le triangle ne peut pas être rectangle.
*(Remarque facultative : cette propriété s'appelle aussi la contraposée du théorème de Pythagore.)*

### P7 · Piège
[Figure : triangle RST ; RS = 2,5 cm ; ST = 3,5 cm ; RT = 4,3 cm]

Yanis calcule :
RT² = 18,49
RS² + ST² = 18,5
Il dit que c'est presque égal donc le triangle est rectangle.
C'est faux : en mathématiques, il faut une égalité exacte.
18,49 ≠ 18,5
Le triangle RST n'est pas rectangle.

### P8 · Je prépare mon bilan
**Phrase 1 :** Si le carré du plus grand côté est [différent] de la somme des carrés des deux autres, le triangle n'est pas rectangle.
*Mots pièges :* égal, identique, pareil.
*Exemple :*
81 ≠ 100
Le triangle n'est pas rectangle.

**Phrase 2 :** Pour conclure qu'un triangle n'est pas rectangle, on ne cite jamais la [réciproque].
*Mots pièges :* longueur, somme, mesure.
*Exemple :* On écrit que l'égalité de Pythagore n'est pas vérifiée.

### P9 · Bilan
**Montrer qu'un triangle n'est pas rectangle**
On calcule séparément le carré du plus grand côté et la somme des carrés des deux autres.
S'ils sont différents, l'égalité de Pythagore n'est pas vérifiée : le triangle n'est pas rectangle.
*(Vocabulaire facultatif : [[contraposée]].)*
9² = 81
6² + 8² = 100

### P10 · Je vérifie
**Question 1 :** Dans un triangle ABC, AC² = 36 et AB² + BC² = 41. Que peut-on conclure ?
* A. ABC est rectangle en B
* B. ABC n'est pas rectangle *(bonne réponse)*
* C. ABC est rectangle en A
* D. On ne peut pas conclure

**Question 2 :** Un triangle a pour côtés 4 cm, 5 cm et 6 cm. Est-il rectangle ?
* A. Oui, car 4 + 5 > 6
* B. Oui, car 4² + 5² = 6²
* C. Non, car 41 ≠ 36 *(bonne réponse)*
* D. Non, car 9 ≠ 6

**Question 3 :** Pour un triangle non rectangle, quelle phrase de conclusion est correcte ?
* A. D'après la réciproque, il n'est pas rectangle
* B. L'égalité de Pythagore n'est pas vérifiée, donc il n'est pas rectangle *(bonne réponse)*
* C. Comme les nombres sont proches, il est rectangle
* D. D'après le dessin, il n'est pas rectangle

---

## Leçon py9 — Résoudre un problème concret

* **ID :** py9
* **Titre :** Résoudre un problème concret
* **Niveau :** 4e
* **Facultative :** non
* **Objectif :** Tu sauras modéliser une situation concrète par un triangle rectangle et utiliser Pythagore pour répondre à la question.
* **Programme :** BO 2020, cycle 4 : « Utiliser la racine carrée pour résoudre des problèmes, notamment géométriques. »
* **Prérequis :** Leçons py5, py6, py7 et py8.

### P1 · Objectif
Tu sauras repérer un triangle rectangle caché dans un problème de la vie courante.
Tu sauras choisir le bon calcul et répondre par une phrase avec l'unité.

### P2 · Rappel
**Question 1 :** Un mur vertical et un sol horizontal forment un angle :
* A. Aigu
* B. Droit *(bonne réponse)*
* C. Obtus
* D. Plat
*Explication :* Un mur vertical est perpendiculaire au sol horizontal.

**Question 2 :** Dans un rectangle ABCD, les quatre angles sont :
* A. Droits *(bonne réponse)*
* B. De 60°
* C. De 45°
* D. Différents
*Explication :* Par définition, un rectangle possède quatre angles droits.

### P3 · Je découvre
[Figure : échelle [AB] de 2,5 m appuyée contre un mur vertical [AC] perpendiculaire au sol horizontal [BC] ; BC = 1,5 m ; hauteur AC cherchée]

① Je modélise par le triangle ABC rectangle en C.
L'échelle [AB] est l'hypoténuse.
② J'utilise le théorème de Pythagore :
AB² = AC² + BC²
2,5² = AC² + 1,5²
AC² = 6,25 − 2,25 = 4
③ Je conclus :
AC = √4 = 2
Le sommet de l'échelle atteint 2 m de hauteur.

### P4 · Pas à pas
Un écran de tablette rectangulaire mesure 24 cm de large sur 10 cm de haut. Quelle est la longueur de sa diagonale ?

**Étape 1 :** Je fais un croquis et je nomme un triangle ABC rectangle en B.
AB = 24 cm et BC = 10 cm. La diagonale [AC] est l'hypoténuse.

**Étape 2 :** J'utilise le théorème de Pythagore.
AC² = AB² + BC²
AC² = 24² + 10²
AC² = 576 + 100 = 676

**Étape 3 :** Je prends la racine carrée.
AC = √676 = 26

**Étape 4 :** Je réponds au problème.
La diagonale de l'écran mesure 26 cm.

### P5 · Exercices

**Exercice direct**
* **Consigne type :** Résous le problème en précisant le triangle rectangle utilisé.
* **Exemple corrigé :** Pour aller de A à C dans un parc rectangulaire ABCD (AB = 24 m, BC = 7 m), Léo coupe en diagonale. Quelle distance parcourt-il ?
  Le triangle ABC est rectangle en B.
  AC² = AB² + BC²
  AC² = 24² + 7²
  AC² = 576 + 49 = 625
  AC = √625 = 25
  Léo parcourt 25 m.
* **Erreurs fréquentes :**
  * Placer l'échelle ou la diagonale sur un côté de l'angle droit au lieu de l'hypoténuse.
  * Oublier l'unité dans la phrase de réponse.

**Exercice en étapes**
* **Consigne type :** Fais un croquis, vérifie si un angle est droit à l'aide de Pythagore, puis réponds à la question.
* **Exemple corrigé :** Un menuisier assemble une étagère triangulaire de côtés 16 cm, 30 cm et 34 cm. L'angle entre les deux petits côtés est-il droit ?
  34² = 1156
  16² + 30² = 256 + 900 = 1156
  L'égalité est vérifiée.
  D'après la réciproque du théorème de Pythagore, l'étagère possède bien un angle droit.
* **Erreurs fréquentes :**
  * Utiliser le théorème pour calculer alors qu'on connaît déjà les trois longueurs.
  * Oublier de répondre à la question concrète posée.

### P7 · Piège
Une échelle de 2,5 m est posée à 1,5 m d'un mur.
Kylian calcule la hauteur atteinte sur le mur en additionnant :
h² = 2,5² + 1,5² = 6,25 + 2,25 = 8,5
h = √8,5 ≈ 2,9 m
C'est impossible : une échelle de 2,5 m ne peut pas monter à 2,9 m de haut !
L'échelle est l'hypoténuse, donc il faut soustraire :
h² = 2,5² − 1,5² = 6,25 − 2,25 = 4
h = 2 m

### P8 · Je prépare mon bilan
**Phrase 1 :** Avant de calculer dans un problème sans dessin, on fait un [croquis] pour repérer l'angle droit.
*Mots pièges :* calcul, tableau, graphique.
*Exemple :* On dessine le mur vertical, le sol horizontal et l'échelle penchée.

**Phrase 2 :** Une échelle appuyée ou la diagonale d'un rectangle joue toujours le rôle de l'[hypoténuse].
*Mots pièges :* aire, périmètre, hauteur.
*Exemple :* Dans un rectangle ABCD, la diagonale [AC] est en face de l'angle droit B.

### P9 · Bilan
**Résoudre un problème avec Pythagore**
1. Faire un croquis et repérer le triangle rectangle.
2. Choisir le théorème (calculer) ou la réciproque (prouver un angle droit).
3. Conclure par une phrase avec l'unité.
d² = 24² + 10² = 676
d = 26 cm

### P10 · Je vérifie
**Question 1 :** Un mât vertical de 12 m est tenu par un câble tendu fixé au sol à 5 m du pied du mât. Quelle est la longueur du câble ?
* A. 13 m *(bonne réponse)*
* B. 17 m
* C. 10,9 m
* D. 7 m

**Question 2 :** Un jardin rectangulaire mesure 15 m sur 8 m. Quelle distance économise-t-on en coupant par la diagonale au lieu de longer deux côtés ?
* A. 17 m
* B. 6 m *(bonne réponse)*
* C. 23 m
* D. 8 m

**Question 3 :** Pour vérifier si un mur est bien perpendiculaire au sol, on marque un point à 0,5 m sur le sol, un point à 1,2 m sur le mur, et on mesure 1,3 m entre les deux marques. Le mur est-il droit ?
* A. Oui, car 0,5² + 1,2² = 1,3² *(bonne réponse)*
* B. Non, car 0,5 + 1,2 ≠ 1,3
* C. Oui, car 0,5 + 1,2 > 1,3
* D. On ne peut pas savoir

---

## Vérification obligatoire du lot 4e (py1 à py9)

### 1. Contrôle de la diversité des triplets rectangles
* Proportionnels à (3 ; 4 ; 5) — **3 au maximum, respecté strictement :**
  1. (3 ; 4 ; 5) en py4
  2. (6 ; 8 ; 10) en py5
  3. (1,5 ; 2 ; 2,5) en py9
* Autres familles utilisées :
  * (5 ; 12 ; 13) et multiples/moitiés : (5 ; 12 ; 13), (2,5 ; 6 ; 6,5), (10 ; 24 ; 26), (0,5 ; 1,2 ; 1,3).
  * (8 ; 15 ; 17) et multiples/moitiés : (8 ; 15 ; 17), (4 ; 7,5 ; 8,5), (16 ; 30 ; 34).
  * (7 ; 24 ; 25) et moitiés : (7 ; 24 ; 25), (3,5 ; 12 ; 12,5).
  * (20 ; 21 ; 29) en py6 P4.
  * (9 ; 40 ; 41) en py6 P5.

### 2. Tableau de contrôle des quiz (P2 et P10)

| Leçon | Quiz | Question | Choix A | Choix B | Choix C | Choix D | Bonne(s) | Contrôle |
|---|---|---|---|---|---|---|---|---|
| py1 | P2 | Q1 | 45° | 90° | 180° | 60° | B | 4 valeurs distinctes |
| py1 | P2 | Q2 | arc | 2 traits | petit carré | croix | C | 4 codages distincts |
| py1 | P10 | Q1 | [MN] | [MP] | [NP] | P | A | 4 objets distincts |
| py1 | P10 | Q2 | 8 cm | 15 cm | 17 cm | 23 cm | C | 4 valeurs distinctes |
| py1 | P10 | Q3 | [IK] hyp. | [IJ] hyp. | [JI],[JK] côtés | [IK] court | A, C | QCM multiple valide |
| py2 | P2 | Q1 | 10 cm² | 20 cm² | 25 cm² | 15 cm² | C | 5×5 = 25 |
| py2 | P2 | Q2 | 16 | 64 | 48 | 82 | B | 8×8 = 64 |
| py2 | P10 | Q1 | 72 | 12 | 14 | 36 | B | 12² = 144 |
| py2 | P10 | Q2 | 9 cm | 18 cm | 6 cm | 12 cm | C | 6² = 36 |
| py2 | P10 | Q3 | 49 (7²) | 50 | 121 (11²) | 80 | A, C | QCM multiple valide |
| py3 | P2 | Q1 | 14 | 49 | 42 | 77 | B | 7² = 49 |
| py3 | P2 | Q2 | 4,4 | 4,47 | 4,5 | 5 | C | 4,472 → 4,5 |
| py3 | P10 | Q1 | 6 et 7 | 5 et 6 | 7 et 8 | 39 et 41 | A | 36 < 40 < 49 |
| py3 | P10 | Q2 | 9 et 10 | 10 et 11 | 11 et 12 | 54 et 56 | B | 100 < 110 < 121 |
| py3 | P10 | Q3 | √10 = 3,2 | √10 = 5 | √10 ≈ 3,2 | √10 ≈ 5 | C | √10 ≈ 3,162 ≈ 3,2 |
| py4 | P2 | Q1 | [DE] | [EF] | [DF] | E | C | opposé à E |
| py4 | P2 | Q2 | 8 | 16 | 44 | 12 | B | 4² = 16 |
| py4 | P10 | Q1 | RT²=RS²+ST² | RS²=RT²+ST² | ST²=RS²+RT² | RS=RT+ST | B | opposé à T : [RS] |
| py4 | P10 | Q2 | 169 cm² | 119 cm² | 17 cm² | 13 cm² | A | 25 + 144 = 169 |
| py4 | P10 | Q3 | UW²=UV²+VW² | UV²+VW²=UW² | UV²=UW²+VW² | UW=UV+VW | A, B | QCM multiple valide |
| py5 | P2 | Q1 | 28 | 100 | 196 | 14 | B | 36 + 64 = 100 |
| py5 | P2 | Q2 | 13 | 84,5 | 169 | 14 | A | √169 = 13 |
| py5 | P10 | Q1 | 13 cm | 17 cm | 169 cm | 11 cm | A | √(25+144) = 13 |
| py5 | P10 | Q2 | 8,5 | 29,75 | 42,25 | 17 | C | 6,25 + 36 = 42,25 |
| py5 | P10 | Q3 | 7 cm | √29 cm | √7 cm | 29 cm | B | 4 + 25 = 29 |
| py6 | P2 | Q1 | 194 | 144 | 134 | 14 | B | 169 − 25 = 144 |
| py6 | P2 | Q2 | 4 | 514 | 64 | 32 | C | 289 − 225 = 64 |
| py6 | P10 | Q1 | 5 cm | 25 cm | 17,7 cm | 1 cm | A | √(169−144) = 5 |
| py6 | P10 | Q2 | 25²+7² | 25²−7² | 7²−25² | 25−7 | B | 625 − 49 = 576 |
| py6 | P10 | Q3 | 15 cm | 14,5 cm | 18,8 cm | 16 cm | C | 18,8 > 17 impossible |
| py7 | P2 | Q1 | 8 cm | 15 cm | 17 cm | 23 cm | C | max(8,15,17) = 17 |
| py7 | P2 | Q2 | 289 | 529 | 46 | 161 | A | 64 + 225 = 289 |
| py7 | P10 | Q1 | Réciproque | Théorème | Définition | Équerre | A | 4 outils distincts |
| py7 | P10 | Q2 | R | S | T | Non rect. | B | 7²+24²=25², opposé à S |
| py7 | P10 | Q3 | EF² | FG² | EG² | 16²+30² | C | 34 est le plus grand |
| py8 | P2 | Q1 | 113 | 225 | 30 | 15 | A | 49 + 64 = 113 |
| py8 | P2 | Q2 | Oui | Non 113≠121 | À peu près | Inconnu | B | 113 ≠ 121 |
| py8 | P10 | Q1 | Rect. en B | Non rect. | Rect. en A | Inconnu | B | 36 ≠ 41 |
| py8 | P10 | Q2 | Oui 4+5>6 | Oui 4²+5²=6² | Non 41≠36 | Non 9≠6 | C | 16+25=41 ≠ 36 |
| py8 | P10 | Q3 | Réciproque | Égalité non vérif. | Proches | Dessin | B | 4 conclusions distinctes |
| py9 | P2 | Q1 | Aigu | Droit | Obtus | Plat | B | 90° |
| py9 | P2 | Q2 | Droits | 60° | 45° | Différents | A | 90° |
| py9 | P10 | Q1 | 13 m | 17 m | 10,9 m | 7 m | A | √(144+25) = 13 |
| py9 | P10 | Q2 | 17 m | 6 m | 23 m | 8 m | B | (15+8) − 17 = 6 |
| py9 | P10 | Q3 | Oui 0,5²+1,2²=1,3² | Non 0,5+1,2≠1,3 | Oui 0,5+1,2>1,3 | Inconnu | A | 0,25 + 1,44 = 1,69 |