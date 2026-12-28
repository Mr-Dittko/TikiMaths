# Pythagore : découpage validé le 28/12/2026 (11 leçons)

## Corrections validées (elles priment sur le texte de Gemini ci-dessous)
1. Au plus 3 triangles proportionnels à 3-4-5 dans tout le chapitre (8 des 14 triplets proposés l'étaient).
2. **py10** : AB = 2, BC = 3, CD = 6, angles droits en B et C ; donc AC = √13 et AD = 7.
3. **py8** : la citation principale est celle du BO 2020.
4. Le piège √(9 + 16) est traité dans py5.
5. **Deux jeux** : « Touche l'hypoténuse » et « Théorème ou Réciproque ? ». Boutons ou côtés à toucher, pas de glissement, pas de chrono imposé.
6. « Racine carrée » est déjà au lexique.
7. Idée pour py11 : brevet 2026, exercice 1, question 1 (triangle AED rectangle en E ; 4,8 ; 5,5 ; 7,3).

## Publications
① py1 à py3 et « Touche l'hypoténuse » (build 114) ; ② py4 à py6 et la démonstration animée (build 115) ; ③ py7 à py9 et « Théorème ou Réciproque ? » (build 116) ; ④ py10, py11, fiche mémo de 3e et 8 fiches de lexique (build 117) ; ⑤ évaluations de 4e et de 3e (build 118). Chapitre complet.

---

# Chapitre Pythagore — Analyse et découpage pédagogique

**Public prioritaire :** élèves de 4e et de 3e.
**Statut :** découpage seul, en attente de validation par le professeur avant rédaction des leçons.

---

## A. Analyse : programmes, prérequis et critique du découpage de départ

### 1. Ce que demandent la 4e et la 3e
* **En 4e (programme en vigueur, BO 2020 et attendus Éduscol) :** l'élève découvre les carrés parfaits de 1 à 144, la définition de la racine carrée d'un nombre positif (comme côté d'un carré d'aire donnée) et son encadrement entre deux entiers. Il apprend le théorème de Pythagore pour calculer une longueur manquante (hypoténuse ou côté de l'angle droit) dans un triangle rectangle, ainsi que la réciproque et la méthode permettant de montrer qu'un triangle est rectangle ou non à partir de ses trois longueurs. Il réinvestit ces outils dans des problèmes concrets simples.
* **En 3e (programme en vigueur, BO 2020 et attendus Éduscol) :** le théorème et sa réciproque sont réactivés et mobilisés dans des problèmes plus complexes (plusieurs étapes, enchaînement de deux triangles rectangles, distinction stricte entre valeur exacte avec √ et valeur approchée avec ≈) et dans des exercices de type brevet.
* **Limites strictes du chapitre :** aucun recours au théorème de Thalès ni à la trigonométrie (cosinus, sinus, tangente), qui feront l'objet de chapitres dédiés.

### 2. Prérequis et liens avec les chapitres déjà en ligne
* **Acquis des classes antérieures (rappelés dans les 2 questions de rappel en début de leçon) :** reconnaître un triangle rectangle, repérer le codage d'un angle droit, calculer l'aire d'un carré.
* **Lien avec le chapitre « Calcul littéral » (déjà en ligne) :** substituer une valeur numérique à une lettre dans une égalité (par exemple remplacer AB par 6 dans AB²), manipuler la notation du carré d'un nombre.
* **Lien avec le chapitre « Équations » (déjà en ligne) :** isoler une inconnue dans une égalité additive du type a + x = b (indispensable pour passer de 36 + AC² = 100 à AC² = 100 − 36 lorsqu'on cherche un côté de l'angle droit).

### 3. Critique du découpage de départ (py1 à py10)
* **py1 (4e) — Gardée.** Indispensable pour fixer le vocabulaire et neutraliser dès le départ l'erreur consistant à confondre l'hypoténuse avec un côté de l'angle droit sur un triangle tourné.
* **py2 (4e) — Coupée en deux leçons (py2 et py3).** La leçon de départ regroupait trois compétences distinctes : les carrés parfaits et la définition géométrique de la racine carrée, l'encadrement entre deux entiers, et l'usage de la calculatrice (valeur exacte vs valeur approchée). Pour respecter la règle d'une seule compétence par leçon, on sépare :
  * **py2 (4e) :** carrés parfaits de 1 à 144 et définition de la racine carrée (côté d'un carré d'aire donnée).
  * **py3 (4e) :** encadrer une racine carrée entre deux entiers et obtenir une valeur approchée à la calculatrice (= contre ≈).
* **py3 de départ (4e) — Gardée et décalée en py4.** Écrire l'égalité de Pythagore à partir des aires des carrés construits sur les côtés (fil conducteur n° 1), avant tout calcul de longueur.
* **py4 de départ (4e) — Gardée et décalée en py5.** Calculer la longueur de l'hypoténuse (addition des carrés, rédaction en trois temps).
* **py5 de départ (4e) — Gardée et décalée en py6.** Calculer la longueur d'un côté de l'angle droit (soustraction des carrés, lien avec les équations).
* **py6 de départ (4e) — Gardée et décalée en py7.** Montrer qu'un triangle est rectangle (réciproque, calculs séparés avant toute conclusion).
* **py7 de départ (4e) — Gardée et décalée en py8.** Montrer qu'un triangle n'est pas rectangle. La méthode est obligatoire ; le mot « contraposée » (BO 2026) est présenté comme facultatif.
* **py8 de départ (4e) — Gardée et décalée en py9.** Résoudre un problème concret en 4e (échelle, diagonale, chemin le plus court), sans dessin fourni dans les derniers exercices.
* **py9 de départ (3e) — Gardée et décalée en py10.** Résoudre un problème en plusieurs étapes en 3e (deux triangles rectangles accolés, conservation de la valeur exacte avant l'arrondi final).
* **py10 de départ (3e) — Gardée et décalée en py11.** Problèmes de brevet sélectionnés ou adaptés pour n'utiliser que Pythagore (sans Thalès ni trigonométrie).

**Bilan :** 11 leçons au total (inférieur au plafond de 12), une seule compétence par leçon.

### 4. Rubrique « Plus tard » (hors programme actuel)
* **Cercle circonscrit au triangle rectangle :** propriété et réciproque arrivant en 4e avec le programme 2026 (applicable à la rentrée 2027). Non traité dans ce chapitre.

---

## B. Tableau du découpage (11 leçons)

| ID | Classe | Titre | Objectif en une phrase | Prérequis | Citation officielle | Facultative |
|---|---|---|---|---|---|---|
| py1 | 4e | Reconnaître l'hypoténuse | Identifier l'hypoténuse et les côtés de l'angle droit dans un triangle rectangle, quelle que soit son orientation. | Triangle rectangle, angle droit (rappels) | BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. » | Non |
| py2 | 4e | Carrés parfaits et racine carrée | Connaître les carrés parfaits de 1 à 144 et trouver le côté d'un carré à partir de son aire grâce à la racine carrée. | Aire d'un carré (rappel), notation du carré | BO 2020, cycle 4 : « Définition de la racine carrée. » ; BO 2020, cycle 4 : « Les carrés parfaits de 1 à 144. » | Non |
| py3 | 4e | Encadrer et approcher une racine carrée | Encadrer une racine carrée entre deux entiers consécutifs et distinguer valeur exacte (=) et valeur approchée (≈) à la calculatrice. | py2 | Éduscol, attendus de 4e (hors BO) : « Il encadre la racine carrée d'un nombre positif entre deux entiers. » | Non |
| py4 | 4e | Écrire l'égalité de Pythagore | Relier les aires des carrés construits sur les côtés d'un triangle rectangle pour écrire l'égalité de Pythagore. | py1, calcul littéral (substitution) | BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. » | Non |
| py5 | 4e | Calculer la longueur de l'hypoténuse | Calculer la longueur de l'hypoténuse d'un triangle rectangle en rédigeant en trois temps. | py3, py4 | Éduscol, attendus de 4e (hors BO) : « Il sait calculer une longueur d'un côté d'un triangle rectangle à partir de la connaissance des longueurs des deux autres côtés. » | Non |
| py6 | 4e | Calculer un côté de l'angle droit | Calculer la longueur d'un côté de l'angle droit d'un triangle rectangle par soustraction des carrés. | py5, équations (a + x = b) | Éduscol, attendus de 4e (hors BO) : « Il sait calculer une longueur d'un côté d'un triangle rectangle à partir de la connaissance des longueurs des deux autres côtés. » | Non |
| py7 | 4e | Montrer qu'un triangle est rectangle | Démontrer qu'un triangle est rectangle à partir de ses trois longueurs en utilisant la réciproque du théorème de Pythagore. | py4 | BO 2020, cycle 4 : « Le théorème de Pythagore et sa réciproque. » ; Éduscol, attendus de 4e (hors BO) : « Il démontre qu'un triangle est un triangle rectangle à partir de la connaissance des longueurs de ses côtés. » | Non |
| py8 | 4e | Montrer qu'un triangle n'est pas rectangle | Démontrer qu'un triangle n'est pas rectangle en comparant séparément le carré du plus grand côté et la somme des carrés des deux autres. | py7 | BO 2026, 4e, applicable à la rentrée 2027 : « Connaitre le théorème de Pythagore, sa réciproque, sa contraposée. » (mot « contraposée » facultatif, méthode obligatoire) | Non |
| py9 | 4e | Résoudre un problème concret | Modéliser une situation concrète (échelle, diagonale, chemin le plus court) par un triangle rectangle et calculer la longueur cherchée. | py5, py6, py7, py8 | BO 2020, cycle 4 : « Utiliser la racine carrée pour résoudre des problèmes, notamment géométriques. » | Non |
| py10 | 3e | Problèmes en plusieurs étapes | Enchaîner deux calculs de Pythagore dans une figure composée en conservant la valeur exacte intermédiaire avant l'arrondi final. | py5, py6, py9 | Éduscol, attendus de 3e (hors BO) : « Il résout des problèmes mettant en jeu des racines carrées. » | Non |
| py11 | 3e | Problèmes de brevet | Résoudre des problèmes de type brevet mobilisant le théorème de Pythagore, sa réciproque et les racines carrées (sans Thalès ni trigonométrie). | py7, py8, py10 | BO 2020, cycle 4 : « Utiliser la racine carrée pour résoudre des problèmes, notamment géométriques. » ; Éduscol, attendus de 3e (hors BO) : « Il résout des problèmes mettant en jeu des racines carrées. » | Non |

---

## C. Détail par leçon (figure, erreur fréquente, démonstration)

### py1 — Reconnaître l'hypoténuse
* **Figure principale :** [triangle EFG rectangle en F, angle droit en haut à droite ; aucune longueur affichée ; côté [EG] en face de l'angle droit à identifier]
* **Erreur la plus fréquente :** prendre le côté horizontal ou le côté qui semble « penché » pour l'hypoténuse au lieu du côté opposé à l'angle droit.
* **Démonstration prévue :** aucune (définition).

### py2 — Carrés parfaits et racine carrée
* **Figure principale :** [carré ABCD d'aire 49 cm² ; longueur du côté AB cherchée]
* **Erreur la plus fréquente :** calculer 6 × 2 = 12 au lieu de 6² = 36, ou diviser l'aire par 2 au lieu de prendre la racine carrée.
* **Démonstration prévue :** aucune (définition).

### py3 — Encadrer et approcher une racine carrée
* **Figure principale :** [carré IJKL d'aire 20 cm² ; encadrement du côté IJ entre deux carrés d'aires 16 cm² et 25 cm²]
* **Erreur la plus fréquente :** confondre valeur exacte (= √20) et valeur approchée (≈ 4,5), ou écrire √(9 + 16) = √9 + √16.
* **Démonstration prévue :** vérifiée sur un exemple (contre-exemple numérique : √(9 + 16) = √25 = 5 alors que √9 + √16 = 3 + 4 = 7).

### py4 — Écrire l'égalité de Pythagore
* **Figure principale :** [triangle ABC rectangle en A, angle droit en haut à gauche ; trois carrés dessinés sur les côtés d'aires 9 cm², 16 cm² et 25 cm² ; AB = 3 cm ; AC = 4 cm ; BC = 5 cm]
* **Erreur la plus fréquente :** ajouter les longueurs au lieu de leurs carrés, ou isoler un côté de l'angle droit seul d'un côté du signe =.
* **Démonstration prévue :** démontrée (démonstration par les aires, détaillée en partie D).

### py5 — Calculer la longueur de l'hypoténuse
* **Figure principale :** [triangle MNP rectangle en M, angle droit en bas à droite ; MN = 6 cm ; MP = 8 cm ; NP cherché]
* **Erreur la plus fréquente :** oublier de prendre la racine carrée à la fin du calcul (répondre NP = 100 cm au lieu de 10 cm).
* **Démonstration prévue :** aucune (application directe du théorème démontré en py4).

### py6 — Calculer un côté de l'angle droit
* **Figure principale :** [triangle RST rectangle en R, angle droit en haut ; RT = 5 cm ; ST = 13 cm ; RS cherché]
* **Erreur la plus fréquente :** additionner les deux carrés au lieu de soustraire le carré du côté connu au carré de l'hypoténuse.
* **Démonstration prévue :** aucune (application du théorème démontré en py4 et résolution d'une équation du type a + x = b).

### py7 — Montrer qu'un triangle est rectangle
* **Figure principale :** [triangle UVW sans codage d'angle droit, sommet V en bas ; UV = 8 cm ; VW = 15 cm ; UW = 17 cm]
* **Erreur la plus fréquente :** conclure « rectangle » d'après l'allure du dessin, ou écrire l'égalité UW² = UV² + VW² avant de l'avoir vérifiée.
* **Démonstration prévue :** admise (réciproque du théorème de Pythagore).

### py8 — Montrer qu'un triangle n'est pas rectangle
* **Figure principale :** [triangle DEF sans codage d'angle droit, sommet E en haut ; DE = 6 cm ; EF = 8 cm ; DF = 9 cm]
* **Erreur la plus fréquente :** écrire « d'après la réciproque » au lieu de constater que l'égalité de Pythagore n'est pas vérifiée, ou choisir un petit côté comme hypoténuse supposée.
* **Démonstration prévue :** démontrée (raisonnement par l'absurde court : si le triangle était rectangle, l'égalité de Pythagore serait vraie, ce qui est faux).

### py9 — Résoudre un problème concret
* **Figure principale :** [échelle [AB] de longueur 2,5 m appuyée contre un mur vertical [AC] perpendiculaire au sol horizontal [BC] ; pied de l'échelle à BC = 1,5 m du mur ; hauteur AC cherchée]
* **Erreur la plus fréquente :** mal traduire l'énoncé sans dessin (placer la longueur de l'échelle sur le mur vertical au lieu de l'hypoténuse).
* **Démonstration prévue :** aucune (modélisation et application).

### py10 — Problèmes en plusieurs étapes
* **Figure principale :** [deux triangles rectangles accolés ABC rectangle en B et ACD rectangle en C ; AB = 3 cm ; BC = 4 cm ; CD = 12 cm ; AD cherché]
* **Erreur la plus fréquente :** arrondir la longueur intermédiaire AC (quand AC² n'est pas un carré parfait) avant de calculer la seconde étape, ce qui fausse le résultat final.
* **Démonstration prévue :** aucune (enchaînement de deux applications du théorème).

### py11 — Problèmes de brevet
* **Figure principale :** [terrain rectangulaire ABCD avec AB = 24 m et BC = 7 m ; chemin en diagonale [AC] à calculer puis comparaison avec le détour par B]
* **Erreur la plus fréquente :** mélanger théorème et réciproque dans un problème à deux questions, ou oublier de justifier qu'un angle est droit (par exemple dans un rectangle).
* **Démonstration prévue :** aucune (synthèse et réinvestissement).

---

## D. Démonstration du théorème et statut de la réciproque

### 1. Démonstration du théorème de Pythagore par les aires (4 écrans maximum)
* **Écran 1 — Le grand carré :** un grand carré de côté a + b est découpé en 4 triangles rectangles identiques (côtés de l'angle droit a et b, hypoténuse c) placés dans les quatre coins. Au centre apparaît un quadrilatère de côté c.
* **Écran 2 — L'aire centrale c² :** en additionnant les angles sur un côté du grand carré, on montre que chaque angle du quadrilatère central mesure 90°. C'est donc un carré d'aire c².
* **Écran 3 — Le déplacement des 4 triangles :** dans un second grand carré identique de côté a + b, on fait glisser les 4 mêmes triangles rectangles pour les regrouper deux par deux en deux rectangles de côtés a et b.
* **Écran 4 — L'égalité des aires :** la surface laissée libre dans le second grand carré est formée de deux carrés : l'un d'aire a², l'autre d'aire b². Comme les deux grands carrés ont la même aire et contiennent les 4 mêmes triangles, les aires restantes sont égales :
c² = a² + b²

### 2. Statut de la réciproque
* **La réciproque du théorème de Pythagore est admise** en 4e. (Sa démonstration complète par construction d'un triangle rectangle auxiliaire et cas d'égalité des triangles alourdirait le parcours mobile ; on la vérifie visuellement sur un exemple avant de l'admettre et de travailler la rigueur de sa rédaction.)

---

## E. Liste de triplets pour les exercices

### 1. Triangles rectangles (14 triplets tous distincts)

1. **(3 ; 4 ; 5)** — py4
3² = 9
4² = 16
5² = 25
9 + 16 = 25

2. **(6 ; 8 ; 10)** — py5
6² = 36
8² = 64
10² = 100
36 + 64 = 100

3. **(5 ; 12 ; 13)** — py6
5² = 25
12² = 144
13² = 169
25 + 144 = 169

4. **(8 ; 15 ; 17)** — py7
8² = 64
15² = 225
17² = 289
64 + 225 = 289

5. **(1,5 ; 2 ; 2,5)** — py9
1,5² = 2,25
2² = 4
2,5² = 6,25
2,25 + 4 = 6,25

6. **(7 ; 24 ; 25)** — py11
7² = 49
24² = 576
25² = 625
49 + 576 = 625

7. **(9 ; 12 ; 15)** — réserve py5 / py7
9² = 81
12² = 144
15² = 225
81 + 144 = 225

8. **(12 ; 16 ; 20)** — réserve py6 / py9
12² = 144
16² = 256
20² = 400
144 + 256 = 400

9. **(2,4 ; 3,2 ; 4)** — réserve py5 (décimaux)
2,4² = 5,76
3,2² = 10,24
4² = 16
5,76 + 10,24 = 16

10. **(3,6 ; 4,8 ; 6)** — réserve py6 (décimaux)
3,6² = 12,96
4,8² = 23,04
6² = 36
12,96 + 23,04 = 36

11. **(4,5 ; 6 ; 7,5)** — réserve py7 (décimaux)
4,5² = 20,25
6² = 36
7,5² = 56,25
20,25 + 36 = 56,25

12. **(2,5 ; 6 ; 6,5)** — réserve py9 (décimaux)
2,5² = 6,25
6² = 36
6,5² = 42,25
6,25 + 36 = 42,25

13. **(20 ; 21 ; 29)** — réserve py10
20² = 400
21² = 441
29² = 841
400 + 441 = 841

14. **(9 ; 40 ; 41)** — réserve py11
9² = 81
40² = 1600
41² = 1681
81 + 1600 = 1681

### 2. Triangles non rectangles qui y ressemblent (6 triplets tous distincts)

1. **(6 ; 8 ; 9)** — py8
6² = 36
8² = 64
9² = 81
36 + 64 = 100 (différent de 81)

2. **(4 ; 5 ; 6)** — réserve py8
4² = 16
5² = 25
6² = 36
16 + 25 = 41 (différent de 36)

3. **(5 ; 11 ; 12)** — réserve py8
5² = 25
11² = 121
12² = 144
25 + 121 = 146 (différent de 144)

4. **(7 ; 8 ; 11)** — réserve py8 / py9
7² = 49
8² = 64
11² = 121
49 + 64 = 113 (différent de 121)

5. **(2,5 ; 3,5 ; 4,3)** — réserve py8 (décimaux très proches)
2,5² = 6,25
3,5² = 12,25
4,3² = 18,49
6,25 + 12,25 = 18,5 (différent de 18,49)

6. **(8 ; 14 ; 16)** — réserve py11
8² = 64
14² = 196
16² = 256
64 + 196 = 260 (différent de 256)

---

## F. Deux idées de jeux courts jouables au doigt

### Idée 1 : « Touche l'hypoténuse ! » (pour py1)
* **But :** un triangle rectangle apparaît à l'écran dans une orientation aléatoire ; l'élève doit toucher du doigt le côté qui est l'hypoténuse avant la fin d'un chrono court.
* **Règle de réussite :** enchaîner 10 bonnes réponses d'affilée (ou atteindre 12 points en 30 secondes), avec un retour visuel immédiat qui allume l'angle droit et trace une flèche vers le côté opposé en cas d'erreur.
* **Point fort :** automatise le repérage visuel sur des triangles tournés et élimine très vite la confusion avec le côté horizontal.
* **Point faible :** ne fait pas travailler le calcul ni l'écriture littérale.

### Idée 2 : « Théorème ou Réciproque ? » (pour py7 / py8)
* **But :** une carte s'affiche avec un mini-énoncé ou une figure codée (parfois avec un angle droit et 2 longueurs, parfois sans angle droit et 3 longueurs) ; l'élève glisse la carte à gauche (« Théorème : je calcule une longueur ») ou à droite (« Réciproque : je teste l'angle droit »).
* **Règle de réussite :** trier 10 cartes avec au moins 9 bonnes réponses.
* **Point fort :** attaque directement la confusion majeure entre théorème et réciproque (fil conducteur n° 4) en moins d'une minute.
* **Point faible :** reste au niveau du choix de méthode et ne vérifie pas la rédaction ni le calcul.

---

## G. Mots du lexique à ajouter (sans fiches)
* Hypoténuse
* Côté de l'angle droit
* Carré parfait
* Racine carrée
* Valeur exacte
* Valeur approchée
* Théorème
* Réciproque
* Contraposée (mention : vocabulaire facultatif, programme 2026)

---

## Vérification obligatoire

### 1. Recalcul des carrés de tous les triangles
* Triangles rectangles : 9+16=25 ; 36+64=100 ; 25+144=169 ; 64+225=289 ; 2,25+4=6,25 ; 49+576=625 ; 81+144=225 ; 144+256=400 ; 5,76+10,24=16 ; 12,96+23,04=36 ; 20,25+36=56,25 ; 6,25+36=42,25 ; 400+441=841 ; 81+1600=1681. Tous vérifiés.
* Triangles non rectangles : 36+64=100≠81 ; 16+25=41≠36 ; 25+121=146≠144 ; 49+64=113≠121 ; 6,25+12,25=18,5≠18,49 ; 64+196=260≠256. Tous vérifiés.

### 2. Couverture de tous les objectifs cités
* « Le théorème de Pythagore et sa réciproque. » → py1, py4, py7.
* « Définition de la racine carrée. » → py2.
* « Les carrés parfaits de 1 à 144. » → py2.
* « Utiliser la racine carrée pour résoudre des problèmes, notamment géométriques. » → py9, py11.
* « Il encadre la racine carrée d'un nombre positif entre deux entiers. » → py3.
* « Il sait calculer une longueur d'un côté d'un triangle rectangle à partir de la connaissance des longueurs des deux autres côtés. » → py5, py6.
* « Il démontre qu'un triangle est un triangle rectangle à partir de la connaissance des longueurs de ses côtés. » → py7.
* « Il résout des problèmes mettant en jeu des racines carrées. » → py10, py11.
* « Connaitre le théorème de Pythagore, sa réciproque, sa contraposée. » → py8 (mot « contraposée » facultatif).