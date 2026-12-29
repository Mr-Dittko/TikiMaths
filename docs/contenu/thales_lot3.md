# Thalès, lot 3 : 3e (th9 à th12), fiche mémo, évaluations et lexique, intégré le 29/12/2026 (build 126)

Texte de Gemini, puis corrections validées par le propriétaire. **Version finale : `js/2-course-thal3.js`** (cours et fiche mémo), `js/2-thal3.js` (exercices), `js/2-chapters.js` (évaluations) et `js/2-lexicon.js` (thème Thalès). Rédaction à suivre : voir `thales_decoupage.md`.

## Corrections
- **Partout** : points alignés et droites parallèles, jamais « sécantes » ni « se coupent » ; « fractions » au lieu de « rapports » dans les leçons ; pas de point O.
- **th9** : choix adaptés quand on demande le côté parallèle ; démonstration : ABC est le plus petit triangle, propriété démontrée à partir du théorème admis en 4e.
- **th10** : quiz 2 avec 5 ; 9 ; 14,4 (figure lisible).
- **th11** : mauvaises réponses adaptées quand les droites sont parallèles ; exercices sans les nombres des exemples ; quiz 2 avec 4 ; 6 ; 5 ; 7,6.
- **th12** : l'angle droit en E est prouvé (réciproque de Pythagore) avant le parallélisme ; exercice 1 avec des données, une seule réponse juste ; exercice 2 en trois étapes, sans longueurs égales ; quiz 1 sur un cas concret ; bilan avec un exemple.
- **Fiche mémo** : « droite des milieux » retirée.
- **Évaluation de 4e** : th1 à th8. **Évaluation de 3e** : 5 rappels de 4e (th5, th6, th7, th8), puis 5 questions sur th9 à th12 ; M1 remplacé par « choisir le bon outil ». La rivière est remplacée par les problèmes d'ombres de th8.
- **Lexique** : 8 fiches, dont « théorème de Thalès » et « réciproque du théorème de Thalès » ; « rapport d'agrandissement » et « rapport de réduction » mènent aux fiches existantes.

---

# Texte reçu

# Chapitre Thalès — Lot 3 : leçons th9 à th12 (3e), fiche mémo, évaluations et lexique

---

### LEÇON th9 — La configuration du papillon
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras reconnaître une configuration du papillon, associer les côtés correspondants et écrire l'égalité des trois rapports.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 3e : « le théorème de Thalès et sa réciproque dans la configuration papillon »)
- Prérequis : th5, symétrie centrale.

**P1 · Objectif**
En 4e, les deux triangles étaient emboîtés l'un dans l'autre.
En 3e, tu vas découvrir la configuration du papillon : deux triangles opposés par un sommet commun, avec deux côtés parallèles.

**P2 · Rappel**
1. Dans un triangle ABC avec M sur [AB], N sur [AC] et (MN) // (BC), quelle égalité donne le théorème de Thalès ?
   - AM/AB = AN/AC = MN/BC ✔
   - AM/MB = AN/NC = MN/BC
   - AM/AC = AN/AB = MN/BC
   - AM/AB = AC/AN = MN/BC
   *Explication : Chaque fraction associe deux côtés correspondants, le petit triangle au numérateur et le grand au dénominateur.*

2. Quelle transformation géométrique correspond à un demi-tour autour d'un point A ?
   - Une symétrie centrale de centre A ✔
   - Une symétrie axiale
   - Une translation
   - Un agrandissement
   *Explication : La symétrie centrale de centre A fait tourner la figure d'un demi-tour (180°) autour de A.*

**P3 · Je découvre**
[figure : droites (BD) et (CE) sécantes en A, orientées horizontalement ; (BC) // (DE) ; aucune longueur ; codage : [AB] et [AD] en bleu trait plein, [AC] et [AE] en vert tirets, [BC] et [DE] en orange pointillés]

① On repère le **sommet commun** : c'est le point A, intersection des deux droites (BD) et (CE).
② Pour associer les côtés correspondants, on **suit chaque droite** qui passe par A :
- Sur la droite (BD) : [AB] correspond à [AD] (bleu, trait plein).
- Sur la droite (CE) : [AC] correspond à [AE] (vert, tirets).
- Les côtés parallèles [BC] et [DE] se correspondent (orange, pointillés).
③ Comme (BC) // (DE), le théorème de Thalès donne :
AB/AD = AC/AE = BC/DE
*(Astuce : tu peux toujours vérifier avec un tableau : triangle ABC en ligne 1, triangle ADE en ligne 2.)*

**P4 · Pas à pas**
[figure : droites (KM) et (LN) sécantes en O, orientées verticalement ; (KL) // (MN) ; aucune longueur ; codage : [OK] et [OM] en bleu trait plein, [OL] et [ON] en vert tirets, [KL] et [MN] en orange pointillés]

- **Étape 1** : Repère le sommet commun aux deux triangles. C'est le point O.
- **Étape 2** : Choisis le triangle du numérateur (OKL) et celui du dénominateur (OMN).
- **Étape 3** : Suis chaque droite passant par O : OK/OM (sur la droite KM) et OL/ON (sur la droite LN).
- **Étape 4** : Ajoute les deux côtés parallèles :
  OK/OM = OL/ON = KL/MN

**P5 · À toi (Exercice 1 — Associer un côté dans un papillon)**
- Énoncé type : « Sur cette figure, les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S} et ({P1}{P2}) // ({G1}{G2}). Quel côté correspond au côté [{S}{P1}] ? »
  (3 variantes d'orientation : papillon horizontal, vertical, incliné)
- Format de réponse : QCM 4 choix
- Variables : 6 jeux de lettres × 3 côtés demandés = 18 tirages distincts.
- Contraintes : aucune longueur affichée ; le sommet commun est toujours le point d'intersection.
- Réponse : le côté correspondant dans l'autre triangle (`[SG1]`, `[SG2]` ou `[G1G2]`). - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Suivre la position visuelle au lieu de la droite : `[SG2]` (le côté du même côté de l'écran).
  2. Le côté parallèle `[G1G2]`.
  3. L'autre côté du même triangle `[SP2]`.
- Explication : Dans un papillon, deux côtés correspondants issus du sommet commun sont toujours portés par la même droite.
- Exemple chiffré complet : [figure : droites (UR) et (VS) sécantes en O ; (UV) // (RS)] Quel côté correspond à [OU] ?
  - [OR] ✔ | [OS] | [RS] | [OV].

**P5 · À toi (Exercice 2 — Choisir la bonne égalité de rapports)**
- Énoncé type : « Les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S} et ({P1}{P2}) // ({G1}{G2}). Quelle égalité donne le théorème de Thalès ? »
  (3 variantes d'orientation)
- Format de réponse : QCM 4 choix
- Variables : 6 jeux de lettres × 3 ordres des fractions = 18 tirages distincts.
- Contraintes : toutes les fractions d'une même égalité gardent le même triangle au numérateur.
- Réponse : `{S}{P1}/{S}{G1} = {S}{P2}/{S}{G2} = {P1}{P2}/{G1}{G2}`. - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Changer de droite (position visuelle) : `{S}{P1}/{S}{G2} = {S}{P2}/{S}{G1} = {P1}{P2}/{G1}{G2}`.
  2. Inverser une fraction : `{S}{P1}/{S}{G1} = {S}{G2}/{S}{P2} = {P1}{P2}/{G1}{G2}`.
  3. Mettre le segment entier `{P1}{G1}` au dénominateur : `{S}{P1}/{P1}{G1} = {S}{P2}/{P2}{G2} = {P1}{P2}/{G1}{G2}`.
- Explication : On suit chaque droite qui passe par le sommet commun en gardant le même triangle au numérateur.
- Exemple chiffré complet : [figure : droites (GI) et (HJ) sécantes en F ; (GH) // (IJ)]
  - FG/FI = FH/FJ = GH/IJ ✔
  - FG/FJ = FH/FI = GH/IJ
  - FG/FI = FJ/FH = GH/IJ
  - FG/GI = FH/HJ = GH/IJ

**P6 · Démonstration**
**Statut** : démontrée par symétrie centrale de centre A.
[figure : papillon (BD) et (CE) sécantes en A, (BC) // (DE), avec B' et C' symétriques de B et C par rapport à A sur [AD] et [AE]]

On fait un demi-tour (symétrie centrale de centre A) au triangle ABC pour obtenir le triangle AB'C'.
La symétrie centrale conserve les longueurs (AB' = AB, AC' = AC, B'C' = BC), l'alignement et le parallélisme ((B'C') // (BC) // (DE)).
Les triangles AB'C' et ADE sont donc emboîtés : on retrouve le théorème de Thalès de 4e, d'où :
AB/AD = AC/AE = BC/DE

**P7 · Piège**
[figure : droites (BD) et (CE) sécantes en A ; B en haut à gauche, C en bas à gauche ; D en bas à droite, E en haut à droite ; (BC) // (DE)]

Erreur fréquente : associer les côtés qui sont « tous les deux en haut » ([AB] avec [AE]).
En passant par A, la droite (BD) descend vers D : le côté [AB] correspond à [AD], jamais à [AE].
Suis toujours la droite qui passe par le sommet commun !

**P8 · Je prépare mon bilan**
- Phrase 1 : Dans une configuration du {{papillon}}, deux droites sont {{sécantes}} au sommet commun.
  *Exemple : les droites (BD) et (CE) se coupent en A.*
- Phrase 2 : Pour associer les côtés correspondants, on suit chaque {{droite}} passant par le sommet commun.
  *Exemple : B, A, D sont alignés, donc AB correspond à AD.*
- Mots à trouver : papillon, sécantes, droite.
- Distracteurs : emboîtés, perpendiculaires, hauteur.

**P9 · Bilan**
- Dans une [[configuration du papillon]], deux droites sont [[sécantes]] en un sommet commun A.
- Si les deux autres côtés sont [[parallèles]], le théorème de Thalès s'applique.
- Pour écrire les fractions, on suit chaque [[droite]] passant par A.
- Exemple : (BD) et (CE) sécantes en A, avec (BC) // (DE) :
  AB/AD = AC/AE = BC/DE

**P10 · Je vérifie**
1. Les droites (PR) et (QS) sont sécantes en M et (PQ) // (RS). Quel côté correspond au côté [MP] ?
   - [MR] ✔
   - [MS]
   - [PR]
   - [RS]
   *Explication : Les points P, M et R sont alignés sur la droite (PR), donc [MP] correspond à [MR].*

2. Sur la même figure, quelles égalités sont justes ? *(plusieurs réponses possibles)*
   - MP/MR = MQ/MS = PQ/RS ✔
   - MR/MP = MS/MQ = RS/PQ ✔
   - MP/MR = MS/MQ = PQ/RS
   - MP/MS = MQ/MR = PQ/RS
   *Explication : On peut mettre le triangle MPQ au numérateur ou au dénominateur, à condition de garder le même sens dans les trois fractions.*

---

### LEÇON th10 — Calculer une longueur dans un papillon
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras calculer une longueur manquante dans une configuration du papillon avec une rédaction complète en trois temps.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 3e : « En appliquant le théorème de Thalès, il effectue des calculs de longueurs. »)
- Prérequis : th9.

**P1 · Objectif**
Dans cette leçon, tu vas calculer une longueur manquante dans une configuration du papillon.
Tu rédigeras directement avec les fractions en trois temps : « Je sais que », « J'utilise », « Je conclus ».

**P2 · Rappel**
1. Les droites (KM) et (LN) sont sécantes en P et (KL) // (MN). Quelle égalité donne le théorème de Thalès ?
   - PK/PM = PL/PN = KL/MN ✔
   - PK/PN = PL/PM = KL/MN
   - PK/KM = PL/LN = KL/MN
   - PK/PM = PN/PL = KL/MN
   *Explication : On suit la droite (KM) pour PK/PM et la droite (LN) pour PL/PN, en gardant le triangle PKL au numérateur.*

2. On sait que 4/5 = 6/DE. Quelle est la longueur DE ?
   - 7,5 cm ✔
   - 7 cm
   - 4,8 cm
   - 3,3 cm
   *Explication : On effectue le produit en croix : 5 × 6 ÷ 4 = 30 ÷ 4 = 7,5 cm.*

**P3 · Je découvre**
[figure : droites (UR) et (VS) sécantes en O ; (UV) // (RS) ; OU = 5 cm ; OR = 8 cm ; OV = 6 cm ; OS cherché ; codage : [OU] et [OR] en bleu trait plein, [OV] et [OS] en vert tirets]

① **Je sais que** : les droites (UR) et (VS) sont sécantes en O et (UV) // (RS).
② **J'utilise** le théorème de Thalès :
OU/OR = OV/OS = UV/RS
On remplace par les longueurs connues :
5/8 = 6/OS
③ **Je conclus** avec un produit en croix en une seule ligne :
OS = 8 × 6 ÷ 5 = 9,6
La longueur OS mesure 9,6 cm.

**P4 · Pas à pas**
[figure : droites (BD) et (CE) sécantes en A ; (BC) // (DE) ; AB = 4 cm ; AD = 5 cm ; DE = 12,5 cm ; BC cherché ; codage : [AB] et [AD] en bleu trait plein, [BC] et [DE] en orange pointillés]

- **Étape 1 (Je sais que)** : les droites (BD) et (CE) sont sécantes en A et (BC) // (DE).
- **Étape 2 (J'utilise)** : d'après le théorème de Thalès :
  AB/AD = AC/AE = BC/DE
- **Étape 3** : Remplace par les longueurs connues :
  4/5 = BC/12,5
- **Étape 4 (Je conclus)** :
  BC = 4 × 12,5 ÷ 5 = 10
  La longueur BC mesure 10 cm.

**P5 · À toi (Exercice 1 — Direct, clavier)**
- Énoncé type : « Les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S} et ({P1}{P2}) // ({G1}{G2}). On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm et {cNom} = {c} cm. Calcule {Cherche} en cm. »
  (3 variantes d'orientation du papillon)
- Format de réponse : saisie nombre au clavier (entier ou décimal à 1 chiffre après la virgule)
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations) × 4 longueurs cherchées possibles = 24 tirages distincts.
- Contraintes : toutes les longueurs sont en cm ; résultat entier ou à 1 chiffre après la virgule.
- Réponse : produit en croix en une ligne. - Unité : cm.
- 3 mauvaises réponses plausibles (pour les séries) :
  1. Ajouter au lieu de multiplier.
  2. Croiser les mauvais nombres.
  3. Inverser une fraction.
- Explication : D'après le théorème de Thalès dans le papillon, on écrit l'égalité des rapports puis on calcule par un produit en croix.
- Exemple chiffré complet : Config 9 (`5 ; 6 ; 7,5 ; 9`), droites (KM) et (LN) sécantes en O, (KL) // (MN), OK = 5 cm, OM = 6 cm, OL = 7,5 cm, ON cherché.
  - Calcul : ON = 6 × 7,5 ÷ 5 = 9 cm.
  - Faux 1 (addition) : 8,5 cm ; Faux 2 (mauvaise diagonale) : 6,3 cm ; Faux 3 (mélange) : 4 cm.

**P5 · À toi (Exercice 2 — En étapes, QCM puis clavier)**
- Énoncé type : « Les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S} et ({P1}{P2}) // ({G1}{G2}). On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm et {P1}{P2} = {c} cm. Calcule {G1}{G2} en cm. »
  (3 variantes d'orientation)
- Format de réponse : Étape 1 QCM 4 choix (égalité numérique) ; Étape 2 clavier (calcul).
- Variables : configurations 5, 6, 9, 10 × 4 jeux de lettres = 16 tirages distincts.
- Contraintes : résultat entier ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Quelle égalité numérique permet de calculer {G1}{G2} ? (4 choix : `{a}/{b} = {c}/{G1}{G2}` ✔ | `{a}/{b} = {G1}{G2}/{c}` | `{a}/{c} = {G1}{G2}/{b}` | `{b}/{a} = {c}/{G1}{G2}`)
  2. Calcule la longueur {G1}{G2} en cm. (clavier)
- Réponse : étape 1 = `{a}/{b} = {c}/{G1}{G2}` ; étape 2 = `b × c ÷ a`. - Unité : cm.
- 3 mauvaises réponses plausibles pour l'étape 2 (séries) : addition, mauvaise diagonale, fraction inversée.
- Explication : On place les longueurs du même triangle au numérateur, puis on effectue le produit en croix.
- Exemple chiffré complet : Config 10 (`2,5 ; 6 ; 4,5 ; 10,8`), droites (PR) et (QS) sécantes en M, (PQ) // (RS), MP = 2,5 cm, MR = 6 cm, PQ = 4,5 cm.
  - Étape 1 : 2,5/6 = 4,5/RS ✔.
  - Étape 2 : RS = 6 × 4,5 ÷ 2,5 = 10,8 cm.

**P7 · Piège**
[figure : droites (UR) et (VS) sécantes en O ; (UV) // (RS) ; OU = 5 cm ; OR = 8 cm ; OV = 6 cm ; OS cherché]

Erreur fréquente : inverser la deuxième fraction en écrivant 5/8 = OS/6.
Le côté OV (6 cm) appartient au même triangle que OU (5 cm) : ils doivent tous les deux être au numérateur.
On écrit :
5/8 = 6/OS

**P8 · Je prépare mon bilan**
- Phrase 1 : Dans un papillon, on vérifie d'abord que deux droites sont {{sécantes}} et que les deux autres sont {{parallèles}}.
  *Exemple : (UR) et (VS) se coupent en O et (UV) // (RS).*
- Phrase 2 : On écrit l'égalité des trois {{rapports}}, puis on calcule la longueur manquante par un {{produit en croix}}.
  *Exemple : 5/8 = 6/OS donne OS = 8 × 6 ÷ 5 = 9,6.*
- Mots à trouver : sécantes, parallèles, rapports, produit en croix.
- Distracteurs : perpendiculaires, alignés, sommes.

**P9 · Bilan**
- Pour calculer une longueur dans un [[papillon]] :
  1. [[Je sais que]] : deux droites sont sécantes en O et les deux autres sont [[parallèles]].
  2. [[J'utilise]] le théorème de Thalès pour écrire l'égalité des trois rapports.
  3. [[Je conclus]] avec un [[produit en croix]] en une seule ligne.
- Exemple : avec 5/8 = 6/OS :
  OS = 8 × 6 ÷ 5 = 9,6

**P10 · Je vérifie**
1. Les droites (AC) et (BD) sont sécantes en O et (AB) // (CD). On donne OA = 3,5 cm, OC = 7 cm et AB = 6 cm. Quelle est la longueur CD ?
   - 12 cm ✔
   - 9,5 cm
   - 3 cm
   - 4,1 cm
   *Explication : D'après le théorème de Thalès, 3,5/7 = 6/CD, donc CD = 7 × 6 ÷ 3,5 = 12 cm.*

2. Les droites (EG) et (FH) sont sécantes en I et (EF) // (GH). On donne IE = 2,4 cm, IG = 7,2 cm et IH = 9,6 cm. Quelle est la longueur IF ?
   - 3,2 cm ✔
   - 4,8 cm
   - 28,8 cm
   - 14,4 cm
   *Explication : On écrit 2,4/7,2 = IF/9,6, donc IF = 2,4 × 9,6 ÷ 7,2 = 3,2 cm.*

---

### LEÇON th11 — Tester le parallélisme dans un papillon
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras déterminer si deux droites sont parallèles ou non dans un papillon en comparant les produits en croix exacts et l'ordre des points.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 3e : « le théorème de Thalès et sa réciproque dans la configuration papillon »)
- Prérequis : th6, th7, th9.

**P1 · Objectif**
Dans cette leçon, tu vas tester si deux droites sont parallèles ou non dans une configuration du papillon.
La méthode est la même qu'en 4e : produits en croix exacts et vérification de l'ordre des points.

**P2 · Rappel**
1. Pour tester le parallélisme de deux droites, que doit-on toujours comparer ?
   - Les produits en croix exacts ✔
   - Des quotients arrondis au centième
   - Les sommes des longueurs
   - L'aspect visuel de la figure
   *Explication : Seuls les produits en croix exacts permettent de savoir avec certitude si deux rapports sont égaux.*

2. Si les deux produits en croix exacts sont différents, que peut-on conclure ?
   - Les deux droites ne sont pas parallèles ✔
   - Les deux droites sont parallèles
   - Les deux droites sont perpendiculaires
   - On ne peut pas conclure
   *Explication : D'après le théorème de Thalès, si les rapports ne sont pas égaux, les droites ne peuvent pas être parallèles.*

**P3 · Je découvre (cas parallèle)**
[figure : droites (GI) et (HJ) sécantes en F ; FG = 4,2 cm ; FI = 6 cm ; FH = 5,6 cm ; FJ = 8 cm ; question : (GH) // (IJ) ? ; codage : [FG] et [FI] en bleu trait plein, [FH] et [FJ] en vert tirets]

① **Je calcule séparément** les deux produits en croix exacts pour FG/FI et FH/FJ :
4,2 × 8 = 33,6
6 × 5,6 = 33,6
Les produits sont égaux, donc FG/FI = FH/FJ.

② **Je vérifie l'ordre des points** : les points G, F, I d'une part et H, F, J d'autre part sont alignés dans le même ordre (le point F est entre G et I, et entre H et J).

③ **Je conclus** : d'après la **réciproque du théorème de Thalès**, les droites (GH) et (IJ) sont parallèles.

**P4 · Pas à pas (cas non parallèle)**
[figure : droites (BD) et (CE) sécantes en A ; AB = 3,5 cm ; AD = 6 cm ; AC = 5,2 cm ; AE = 9 cm ; question : (BC) // (DE) ?]

- **Étape 1** : Repère les deux rapports des côtés qui partent de A : AB/AD = 3,5/6 et AC/AE = 5,2/9.
- **Étape 2** : Calcule séparément les deux produits en croix exacts :
  3,5 × 9 = 31,5
  6 × 5,2 = 31,2
- **Étape 3** : Compare les résultats :
  31,5 ≠ 31,2
  Donc AB/AD ≠ AC/AE.
- **Étape 4** : Conclus : d'après le théorème de Thalès, les droites (BC) et (DE) ne sont pas parallèles.

**P5 · À toi (Exercice 1 — Direct, QCM 4 choix)**
- Énoncé type : « Les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S}. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. Les droites ({P1}{P2}) et ({G1}{G2}) sont-elles parallèles ? »
  (3 variantes d'orientation du papillon)
- Format de réponse : QCM 4 choix
- Variables : les 5 tests parallèles et les 5 tests non parallèles du découpage (10 tests) × 2 jeux de lettres = 20 tirages distincts.
- Contraintes : les points sont toujours alignés dans l'ordre du papillon (`P1, S, G1` et `P2, S, G2`).
- Réponse : « Oui, car {p1} = {p2} (réciproque) » ou « Non, car {p1} ≠ {p2} ». - Unité : aucune.
- 3 mauvaises réponses plausibles : conclusion inverse, comparaison de quotients arrondis, « On ne peut pas conclure ».
- Explication : On compare les deux produits en croix exacts et on vérifie que les points sont alignés dans le même ordre.
- Exemple chiffré complet : Test parallèle 4 (`2,8 ; 4,2 ; 5 ; 7,5`), droites (KM) et (LN) sécantes en O.
  - Oui, car 2,8 × 7,5 = 21 et 4,2 × 5 = 21 ✔
  - Non, car 2,8 × 5 ≠ 4,2 × 7,5
  - Non, car les points ne sont pas dans le même triangle
  - On ne peut pas conclure

**P5 · À toi (Exercice 2 — En étapes, clavier puis QCM)**
- Énoncé type : « Les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S}. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. »
  (3 variantes d'orientation)
- Format de réponse : Étape 1 clavier (`a × d`) ; Étape 2 QCM 4 choix (conclusion).
- Variables : les 10 tests du découpage × 2 jeux de lettres = 20 tirages distincts.
- Contraintes : produits exacts entiers ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Calcule le produit en croix {a} × {d}. (clavier)
  2. Sachant que {b} × {c} = {p2}, que peux-tu conclure ? (4 choix : bonne conclusion selon égalité ou différence ✔ | conclusion inverse | « Elles sont perpendiculaires » | « Il manque une longueur »)
- Réponse : étape 1 = `a × d` ; étape 2 = parallèles (réciproque) ou non parallèles (Thalès). - Unité : aucune.
- 3 mauvaises réponses plausibles pour l'étape 1 (séries) : `a × c`, `a × b`, `a + d`.
- Explication : Des produits en croix égaux (avec points alignés dans le même ordre) prouvent le parallélisme ; des produits différents prouvent le contraire.
- Exemple chiffré complet : Test non parallèle 3 (`4,2 ; 6 ; 5,5 ; 8`), droites (PR) et (QS) sécantes en M.
  - Étape 1 : 4,2 × 8 = 33,6.
  - Étape 2 : Sachant que 6 × 5,5 = 33, les droites (PQ) et (RS) ne sont pas parallèles ✔.

**P6 · Démonstration**
**Statut** : réciproque admise dans le papillon (lien direct avec la 4e par symétrie centrale de centre F).
Par un demi-tour autour de F, le triangle FGH devient un triangle FG'H' emboîté dans FIJ, en conservant les longueurs et l'alignement.
On retrouve ainsi la réciproque du théorème de Thalès vue en 4e.

**P7 · Piège**
Attention à l'ordre des points !
Pour que la réciproque s'applique, le sommet commun F doit être **entre** G et I sur la première droite, et aussi **entre** H et J sur la deuxième droite.
Si F est entre G et I, mais que H et J sont du même côté de F, les points ne sont pas alignés dans le même ordre : les droites (GH) et (IJ) ne sont pas parallèles, même si les produits en croix sont égaux !

**P8 · Je prépare mon bilan**
- Phrase 1 : Dans un papillon, pour prouver que deux droites sont parallèles, les points doivent être alignés dans le même {{ordre}}.
  *Exemple : G, F, I d'une part et H, F, J d'autre part.*
- Phrase 2 : Si les produits en croix exacts sont {{égaux}}, on conclut avec la {{réciproque}} ; s'ils sont {{différents}}, elles ne sont pas parallèles.
  *Exemple : 33,6 = 33,6 donc (GH) // (IJ) ; 31,5 ≠ 31,2 donc (BC) et (DE) se coupent.*
- Mots à trouver : ordre, égaux, réciproque, différents.
- Distracteurs : triangle, arrondis, symétrie.

**P9 · Bilan**
- Pour tester le [[parallélisme]] dans un papillon :
  1. Je calcule séparément les deux [[produits en croix exacts]].
  2. Si les produits sont égaux et les points alignés [[dans le même ordre]], les droites sont parallèles ([[réciproque]]).
  3. Si les produits sont différents, les droites ne sont [[pas parallèles]] (théorème de Thalès).
- Exemple :
  4,2 × 8 = 33,6
  6 × 5,6 = 33,6
  Les produits sont égaux, donc (GH) // (IJ).

**P10 · Je vérifie**
1. Les droites (AC) et (BD) sont sécantes en O. On donne OA = 3,6 cm, OC = 9 cm, OB = 4,4 cm et OD = 11 cm. Les droites (AB) et (CD) sont-elles parallèles ?
   - Oui, car 3,6 × 11 = 39,6 et 9 × 4,4 = 39,6 ✔
   - Non, car 3,6 × 4,4 ≠ 9 × 11
   - Non, car O est entre A et C
   - On ne peut pas conclure
   *Explication : Les produits en croix valent tous deux 39,6 et les points A, O, C et B, O, D sont alignés dans le même ordre.*

2. Les droites (PR) et (QS) sont sécantes en M. On donne MP = 4,5 cm, MR = 7 cm, MQ = 6,5 cm et MS = 10 cm. Les droites (PQ) et (RS) sont-elles parallèles ?
   - Non, car 4,5 × 10 = 45 et 7 × 6,5 = 45,5 ✔
   - Oui, car 45 et 45,5 sont très proches
   - Oui, car 4,5 ÷ 7 ≈ 0,64 et 6,5 ÷ 10 = 0,65
   - On ne peut pas conclure
   *Explication : Les produits en croix exacts sont différents (45 ≠ 45,5), donc les droites ne sont pas parallèles.*

---

### LEÇON th12 — Problèmes de brevet
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras résoudre des problèmes complexes combinant le théorème de Thalès, sa réciproque et le théorème de Pythagore.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4
- Prérequis : th10, th11, théorème de Pythagore et sa réciproque.

**P1 · Objectif**
Au brevet, le théorème de Thalès est souvent combiné avec d'autres propriétés : droites perpendiculaires, ou théorème de Pythagore.
Dans cette leçon, tu vas apprendre à enchaîner ces étapes sans rien oublier.

**P2 · Rappel**
1. Si deux droites (BC) et (ED) sont toutes les deux perpendiculaires à une même droite (BE), alors :
   - (BC) // (ED) ✔
   - (BC) et (ED) sont perpendiculaires
   - BC = ED
   - B, C, E et D sont alignés
   *Explication : Deux droites perpendiculaires à une même troisième droite sont parallèles entre elles.*

2. Dans un triangle ABC rectangle en B, quelle égalité donne le théorème de Pythagore ?
   - AC² = AB² + BC² ✔
   - AB² = AC² + BC²
   - BC² = AB² + AC²
   - AC = AB + BC
   *Explication : Dans un triangle rectangle, le carré de l'hypoténuse [AC] est égal à la somme des carrés des deux autres côtés.*

**P3.1 · Je découvre — Étape 1 : prouver le parallélisme (DNB 2026, ex. 1)**
[figure : papillon de centre A ; B, A, E alignés ; C, A, D alignés ; angle droit codé en B dans ABC ; BC = 7,2 cm ; DE = 4,8 cm ; AE = 5,5 cm ; AD = 7,3 cm ; AB cherché, puis AC cherché]
*(Source : DNB 2026, série générale, exercice 1. Rappel Pythagore : AED est rectangle en E car 4,8² + 5,5² = 53,29 = 7,3².)*

Le parallélisme n'est pas donné dans l'énoncé : il faut le prouver.
Les droites (BC) et (ED) sont toutes deux perpendiculaires à la même droite (BE).
Donc (BC) // (ED).

**P3.2 · Je découvre — Étape 2 : calculer AB avec Thalès**
Les droites (BE) et (CD) sont sécantes en A et (BC) // (ED).
D'après le théorème de Thalès :
AB/AE = AC/AD = BC/ED
AB/5,5 = 7,2/4,8
AB = 7,2 × 5,5 ÷ 4,8 = 8,25
La longueur AB mesure 8,25 cm.

**P3.3 · Je découvre — Étape 3 : calculer AC avec Pythagore (question ajoutée)**
Dans le triangle ABC rectangle en B, d'après le théorème de Pythagore :
AC² = AB² + BC²
AC² = 8,25² + 7,2² = 119,9025
AC = 10,95
La longueur AC mesure 10,95 cm.

**P4 · Pas à pas (Triangles emboîtés + Pythagore)**
[figure : triangle ABC rectangle en B ; M sur [AB] ; N sur [AC] ; angle droit codé en M et en B ; AM = 4 cm ; AB = 10 cm ; MN = 3 cm ; BC cherché, puis AC cherché]

- **Étape 1** : (MN) et (BC) sont perpendiculaires à (AB), donc (MN) // (BC).
- **Étape 2** : Par le théorème de Thalès :
  4/10 = 3/BC
  BC = 10 × 3 ÷ 4 = 7,5
- **Étape 3** : Dans le triangle ABC rectangle en B, par Pythagore :
  AC² = 10² + 7,5² = 156,25
  AC = 12,5

**P5 · À toi (Exercice 1 — Choisir le bon outil, QCM 4 choix)**
- Énoncé type : « Dans un problème de brevet, on veut {Objectif}. Quelle propriété faut-il utiliser ? »
  (3 variantes de figures : papillon avec angles droits, triangles emboîtés avec triangle rectangle, rampe d'accès)
- Format de réponse : QCM 4 choix
- Variables : 4 objectifs (prouver le parallélisme avec 2 angles droits ; calculer un côté avec parallèles ; calculer l'hypoténuse d'un triangle rectangle ; prouver qu'un triangle est rectangle) × 4 contextes = 16 tirages distincts.
- Contraintes : une seule propriété convient à chaque objectif.
- Réponse : la propriété adaptée. - Unité : aucune.
- 3 mauvaises réponses plausibles : les 3 autres propriétés du chapitre (Thalès, réciproque de Thalès, Pythagore, réciproque de Pythagore, perpendiculaires à une même droite).
- Explication : Chaque étape d'un problème de brevet mobilise un outil précis selon les données connues.
- Exemple chiffré complet : On sait que (MN) ⊥ (AB) et (BC) ⊥ (AB). On veut montrer que (MN) // (BC).
  - Deux droites perpendiculaires à une même droite sont parallèles ✔
  - Le théorème de Thalès
  - Le théorème de Pythagore
  - La réciproque du théorème de Thalès

**P5 · À toi (Exercice 2 — Enchaîner Thalès et Pythagore, en étapes)**
- Énoncé type : « Sur cette figure, les droites ({P1}{G1}) et ({P2}{G2}) sont sécantes en {S}, ({P1}{P2}) ⊥ ({P1}{G1}) et ({G1}{G2}) ⊥ ({P1}{G1}). On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm et {P1}{P2} = {c} cm. »
  (3 variantes : triangles emboîtés, papillon, schéma de pente)
- Format de réponse : Étape 1 clavier (Thalès) ; Étape 2 clavier (Pythagore).
- Variables : triplets pythagoriciens simples mis à l'échelle :
  - Famille (3 ; 4 ; 5) × k (avec k ∈ {1 ; 1,5 ; 2 ; 2,5 ; 3})
  - Famille (5 ; 12 ; 13) × k (avec k ∈ {0,5 ; 1})
  - Famille (8 ; 15 ; 17) × k (avec k ∈ {0,5 ; 1})
  Combinaisons petit/grand triangle : ≥ 18 tirages distincts.
- Contraintes : toutes les longueurs (y compris l'hypoténuse finale) sont entières ou décimales simples.
- Sous-questions :
  1. Après avoir justifié que ({P1}{P2}) // ({G1}{G2}), calcule {G1}{G2} avec Thalès (en cm). (clavier)
  2. Calcule ensuite l'hypoténuse {S}{G2} avec Pythagore (en cm). (clavier)
- Réponse : étape 1 = `b × c ÷ a` ; étape 2 = racine carrée de `b² + d²`. - Unité : cm.
- 3 mauvaises réponses plausibles pour l'étape 2 (séries) : `b + d`, `b² + d²` (oubli de la racine), soustraction au lieu d'addition.
- Explication : On calcule d'abord le côté manquant avec Thalès, puis l'hypoténuse du triangle rectangle avec Pythagore.
- Exemple chiffré complet : Triangle rectangle (3 ; 4 ; 5) agrandi par 2 (`6 ; 8 ; 10`), `a = 4 cm`, `b = 8 cm`, `c = 3 cm`.
  - Étape 1 (Thalès) : `d = 8 × 3 ÷ 4 = 6 cm`.
  - Étape 2 (Pythagore) : `hypoténuse² = 8² + 6² = 100`, donc `hypoténuse = 10 cm`.

**P7 · Piège**
Au brevet, les droites parallèles ne sont pas toujours annoncées directement dans l'énoncé !
Si tu vois deux angles droits sur la même droite, tu dois **d'abord** écrire :
« Les deux droites sont perpendiculaires à une même droite, donc elles sont parallèles. »
Seulement ensuite, tu as le droit d'appliquer le théorème de Thalès.

**P8 · Je prépare mon bilan**
- Phrase 1 : Deux droites {{perpendiculaires}} à une même droite sont {{parallèles}} entre elles.
  *Exemple : (BC) ⊥ (BE) et (ED) ⊥ (BE), donc (BC) // (ED).*
- Phrase 2 : Pour calculer une longueur avec des parallèles, j'utilise {{Thalès}} ; dans un triangle rectangle, j'utilise {{Pythagore}}.
  *Exemple : produit en croix pour AB, puis somme des carrés pour AC.*
- Mots à trouver : perpendiculaires, parallèles, Thalès, Pythagore.
- Distracteurs : sécantes, égales, symétrie.

**P9 · Bilan**
- Dans un [[problème de brevet]], je vérifie l'ordre des étapes :
  1. Prouver le [[parallélisme]] si ce n'est pas donné (ex. : deux angles droits).
  2. Calculer une longueur avec le [[théorème de Thalès]].
  3. Calculer le 3e côté d'un triangle rectangle avec [[Pythagore]].
- Je rédige chaque étape séparément avec ses propres conditions.

**P10 · Je vérifie**
1. Dans un exercice de brevet, deux triangles forment un papillon de centre A. Les angles en B et en E sont droits. Quelle étape dois-tu faire en premier avant d'appliquer Thalès ?
   - Prouver que (BC) // (ED) grâce aux deux angles droits ✔
   - Calculer l'hypoténuse avec Pythagore
   - Mesurer les côtés à la règle
   - Écrire directement l'égalité des trois fractions
   *Explication : Le théorème de Thalès exige de savoir que les deux droites sont parallèles ; il faut donc d'abord le démontrer.*

2. Dans un triangle ABC rectangle en B, on vient de trouver AB = 12 cm avec Thalès, et on sait que BC = 5 cm. Quelle est la longueur AC ?
   - 13 cm ✔
   - 17 cm
   - 169 cm
   - 7 cm
   *Explication : D'après le théorème de Pythagore, AC² = 12² + 5² = 144 + 25 = 169, donc AC = 13 cm.*

---

## Fiche mémo du chapitre Thalès (paginée par classe)

### Page 1 — 4e : Triangles emboîtés et calculs (`th1` à `th5`)
- **th1** : Triangles emboîtés : côtés correspondants sur même droite ou parallèles.
- **th2** : Droites parallèles → le tableau (petit ligne 1, grand ligne 2) est proportionnel.
- **th3** : Avec des parallèles, on calcule une longueur par produit en croix en une ligne.
- **th4** : Chaque colonne devient une fraction (petit/grand) : AM/AB = AN/AC = MN/BC.
- **th5** : Rédaction en 3 temps ; si on donne AM et MB, calculer d'abord AB = AM + MB.

### Page 2 — 4e : Tester le parallélisme et problèmes (`th6` à `th8`)
- **th6** : Réciproque : produits en croix égaux + points dans le même ordre → parallèles.
- **th7** : Produits en croix exacts différents (jamais d'arrondi !) → non parallèles.
- **th8** : Problème concret : même unité partout et parallélisme justifié avant calcul.

### Page 3 — 3e : Papillon et brevet (`th9` à `th12`)
- **th9** : Papillon : suivre chaque droite passant par le sommet commun pour les rapports.
- **th10** : Papillon avec parallèles : calcul de longueur par produit en croix en 3 temps.
- **th11** : Papillon : tester le parallélisme avec produits exacts et ordre des points.
- **th12** : Brevet : prouver d'abord le parallélisme, puis enchaîner Thalès et Pythagore.
- *Plus tard : droite des milieux (cas particulier de Thalès avec les milieux).*

---

## Évaluations de fin de chapitre (4e et 3e, QCM 4 choix)

### Tableau de couverture « Leçon → Modèle »

| Classe | Modèles utilisés (10 questions) | Couverture des leçons |
| :--- | :--- | :--- |
| **4e** | M1, M2, M3, M4, M5, M6, M7, M8, M9, M10 | `th1` (M1), `th2` (M2), `th3` (M3), `th4` (M4), `th5` (M5, M6), `th6` (M7), `th7` (M8, M9), `th8` (M10) — 100 % des leçons de 4e |
| **3e** | M1, M5, M6, M7, M8, M10 + M11, M12, M13, M14 | Révision 4e (6 modèles) + `th9` (M11), `th10` (M12), `th11` (M13), `th12` (M14) — 100 % du chapitre |

### Modèles de niveau 4e (M1 à M10)

- **M1 (`th1`, 4e)** : Sur une figure de triangles emboîtés `{S}{P1}{P2}` et `{S}{G1}{G2}` avec `({P1}{P2}) // ({G1}{G2})`, associer un côté du petit triangle à son côté correspondant du grand triangle. (6 jeux de lettres × 3 côtés = 18 tirages. Pièges : changer de droite, morceau restant `[P1G1]`, autre côté.)
- **M2 (`th2`, 4e)** : Choisir le tableau de proportionnalité correct pour 4 longueurs données (configs 3, 5, 6, 8, 9, 10 × 3 paires de colonnes = 18 tirages. Pièges : mélanger petit/grand sur une ligne, inverser une colonne, mettre `b − a`).
- **M3 (`th3`, 4e)** : Calculer une longueur manquante à partir d'un tableau de Thalès rempli (configs 3, 5, 6, 8, 9, 10 × 4 cases = 24 tirages. Pièges : addition au lieu de multiplication, mauvaise diagonale, mélange).
- **M4 (`th4`, 4e)** : Choisir l'égalité de trois fractions correspondant à une figure de triangles emboîtés (6 jeux de lettres × 3 ordres = 18 tirages. Pièges : fraction inversée, `MB` au dénominateur, changement de droite).
- **M5 (`th5`, 4e)** : Calculer une longueur manquante directement avec les fractions dans des triangles emboîtés (configs 3, 5, 6, 8, 9, 10 × 4 longueurs = 24 tirages).
- **M6 (`th5`, 4e)** : Calculer une longueur quand l'énoncé donne `AM` et `MB` au lieu de `AB` (configs 3, 5, 6, 8, 9, 10 × 3 côtés = 18 tirages. Piège principal : utiliser `MB` au lieu de `AM + MB`).
- **M7 (`th6`, 4e)** : Prouver que deux droites sont parallèles dans des triangles emboîtés (5 tests parallèles × 4 jeux de lettres = 20 tirages. Pièges : mauvais produits en croix, « Non », « On ne peut pas conclure »).
- **M8 (`th7`, 4e)** : Prouver que deux droites ne sont pas parallèles avec produits en croix exacts proches (5 tests non parallèles × 4 jeux de lettres = 20 tirages. Piège principal : conclure « Oui » à partir de quotients arrondis).
- **M9 (`th6`/`th7`, 4e)** : Reconnaître si les données permettent de conclure (piège de la 3e colonne `MN` et `BC`, ou points non alignés dans le même ordre ; 6 jeux de lettres × 3 cas = 18 tirages).
- **M10 (`th8`, 4e)** : Problème concret (hauteur d'un arbre, d'un mur ou largeur d'une rivière) avec addition préalable ou conversion m/cm (6 configs × 3 contextes = 18 tirages).

### Modèles de niveau 3e (M11 à M14)

- **M11 (`th9`, 3e)** : Écrire l'égalité des trois rapports dans une configuration du papillon (6 jeux de lettres × 3 orientations = 18 tirages. Pièges : associer selon la position visuelle gauche/droite, inverser une fraction).
- **M12 (`th10`, 3e)** : Calculer une longueur manquante dans un papillon (configs 3, 5, 6, 8, 9, 10 × 4 longueurs = 24 tirages).
- **M13 (`th11`, 3e)** : Tester si deux droites sont parallèles ou non dans un papillon (10 tests du découpage × 2 jeux de lettres = 20 tirages).
- **M14 (`th12`, 3e)** : Problème de type brevet combinant parallélisme (deux angles droits), Thalès et Pythagore (familles pythagoriciennes simples × orientations = 18 tirages).

---

## Fiches du lexique à ajouter

- **Côtés correspondants** : Dans deux triangles emboîtés ou en papillon, deux côtés qui jouent le même rôle : ils sont portés par la même droite passant par le sommet commun, ou sont les deux côtés parallèles.
- **Triangles emboîtés** : Deux triangles qui partagent un même sommet, le petit étant placé à l'intérieur du grand (configuration de Thalès étudiée en 4e).
- **Configuration du papillon** : Deux triangles opposés par un sommet commun, formés par deux droites sécantes coupées par deux droites parallèles (étudiée en 3e).
- **Sommet commun** : Le point qui appartient à la fois aux deux triangles dans une configuration de Thalès.
- **Points alignés dans le même ordre** : Condition indispensable pour la réciproque du théorème de Thalès : les points doivent être rangés dans le même sens sur chacune des deux droites sécantes.
- **Rapport de longueurs** : Quotient de deux longueurs exprimées dans la même unité, écrit sous forme de fraction (ex. : AM/AB).
- **Rapport d'agrandissement / Rapport de réduction** : Coefficient qui multiplie les longueurs d'une figure pour obtenir son agrandissement (> 1) ou sa réduction (< 1). *(Voir aussi les fiches « agrandissement » et « réduction ».)*

---

## Vérification obligatoire (Lot 3 corrigé)

- **Recalcul de toutes les longueurs et produits en croix** :
  - `th10` P2 Q2 : `5 × 6 ÷ 4 = 7,5`. Valide.
  - `th10` P3 : `8 × 6 ÷ 5 = 9,6`. Valide.
  - `th10` P4 : `4 × 12,5 ÷ 5 = 10`. Valide.
  - `th10` P5 ex 1 : `6 × 7,5 ÷ 5 = 9`. Valide.
  - `th10` P5 ex 2 : `6 × 4,5 ÷ 2,5 = 10,8`. Valide.
  - `th10` P10 Q1 : `7 × 6 ÷ 3,5 = 12`. Valide.
  - `th10` P10 Q2 : `2,4 × 9,6 ÷ 7,2 = 3,2`. Valide.
  - `th11` P3 : `4,2 × 8 = 33,6` et `6 × 5,6 = 33,6`. Valide.
  - `th11` P4 : `3,5 × 9 = 31,5` et `6 × 5,2 = 31,2`. Valide.
  - `th11` P10 Q1 : `3,6 × 11 = 39,6` et `9 × 4,4 = 39,6`. Valide.
  - `th11` P10 Q2 : `4,5 × 10 = 45` et `7 × 6,5 = 45,5`. Valide.
  - `th12` P3 (DNB 2026) : `4,8² + 5,5² = 53,29 = 7,3²` ; `AB = 7,2 × 5,5 ÷ 4,8 = 8,25` ; `AC² = 8,25² + 7,2² = 119,9025` ; `AC = 10,95`. Valide.
  - `th12` P4 : `BC = 10 × 3 ÷ 4 = 7,5` ; `AC² = 10² + 7,5² = 156,25` ; `AC = 12,5`. Valide.
  - `th12` P5 ex 2 : `d = 8 × 3 ÷ 4 = 6` ; `hypoténuse² = 8² + 6² = 100` → `10`. Valide.
  - `th12` P10 Q2 : `AC² = 12² + 5² = 169` → `13`. Valide.
- **Vérification des QCM, réponses et règles** :
  - 4 choix distincts partout ; une seule question à plusieurs réponses (`th9 P10 Q2`), conforme à la règle 12.
  - Aucune réponse d'un quiz `P10` donnée dans une page précédente.
  - Aucun LaTeX, aucun signe `$`, aucune étape `4 × BC = 10 × 5`, calculs isolés sur leur ligne.