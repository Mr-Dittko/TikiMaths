# TikiMaths — Chapitre : Les fractions (6e → 3e)
> **Document de contenu pédagogique destiné à Claude Code**
> - Contenu : Analyse du programme + Découpage complet (17 leçons) + Lot 1 détaillé (6e : `f1` à `f6`).
> - Statut : Lot 1/4 prêt à intégrer. (Lots suivants : Lot 2 = 5e `f7`–`f9`, Lot 3 = 4e `f10`–`f15`, Lot 4 = 3e `f16`–`f17` + Mémo + Évaluation + Manipulations).
> - Règles appliquées : 1 compétence par leçon, format smartphone (écrans courts), pas de mélange langage naturel / symboles, générateurs paramétrés.

---

## 1. Analyse du chapitre « Les fractions » (6e → 3e)

### Prérequis (fin de CM2 — Cycle 3)
- **Source :** BO cycle 3 (avril 2025), rubriques « Nombres entiers », « Fractions » et « Décimaux ».
- Sens « partie d'un tout » et sens « mesure » (dénominateurs ≤ 60 et fractions décimales sur 10, 100, 1 000).
- Passage entre fraction décimale (ou somme de fractions décimales) et écriture à virgule.
- Écriture d'une fraction supérieure à 1 sous forme d'un entier plus une fraction inférieure à 1 (et réciproquement).
- Tables de multiplication, notions de multiple/diviseur, critères de divisibilité par 2, 5 et 10, division euclidienne et division décimale simple.

### Exigences officielles par niveau

| Niveau | Documents sources officiels | Attendus, notions et automatismes clés | Exigences de raisonnement / propriétés |
| :--- | :--- | :--- | :--- |
| **6e** | BO cycle 3 (2025), rubrique *Les fractions* + Éduscol, *Exemples de mise en œuvre Maths 6e* | Sens quotient ($a/b = a \div b$, $b \neq 0$, $b \times a/b = a$, égalités à trous multiplicatives) ; repérage et nombre mixte via division euclidienne ; opérateur multiplicatif ($b/c \times a$) ; égalités et comparaisons (réflexes) ; addition/soustraction (même dénominateur, dénominateurs multiples, cas simples). Automatismes : repères décimaux et compléments à 1. | Définition du quotient institutionnalisée ; égalité de fractions justifiée par une représentation (barre / demi-droite graduée) ; commutativité justifiée par l'aire d'un rectangle. |
| **5e** | BO cycle 4 (2026), rubriques *Nombres rationnels* et *Opérations* + Éduscol 2026, *Exemples de mise en œuvre Cycle 4* | Distinction quotient / fraction / nombre rationnel ; critères de divisibilité par 3 et 9 ; comparaison (dénominateur commun, repères 1 et 0,5) ; addition et soustraction de dénominateurs quelconques ; problèmes avec schéma en barre (part restante + retrouver le total). | Choix raisonné d'une stratégie de comparaison ; modélisation par schéma en barre. *(Note transition 2026-2027 : les dénominateurs quelconques arrivent en 5e dans le BO 2026 et servent aussi de révision aux 4e actuels).* |
| **4e** | BO cycle 4 (2020), *Thème A – Nombres et calculs* + Éduscol, *Repères annuels* & *Attendus 4e* | Nombres rationnels positifs et négatifs (signe, opposé) ; égalité de fractions (produits en croix) ; multiplication (simplifier avant de multiplier, fraction d'une fraction) ; inverse et division ; enchaînements et priorités opératoires. | Exigence BO 2020 : démontrer au moins une propriété du calcul fractionnaire avec le calcul littéral et la définition du quotient ; contre-exemples pour réfuter. |
| **3e** | BO cycle 4 (2020), *Thème A – Divisibilité et nombres premiers* + Éduscol, *Repères annuels* & *Attendus 3e* | Fraction irréductible (simplifications successives ou facteurs premiers) ; problèmes de synthèse type DNB (« fraction du reste », répétitions). | Justification du caractère irréductible (aucun diviseur premier commun) ; modélisation complète (schéma en barre + calcul exact). |

---

## 2. Découpage en 17 leçons (1 compétence unique par leçon)

| ID | Niveau | Titre de la leçon | Objectif (« Tu sauras… ») | Fac. | Prérequis |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `f1` | 6e | La fraction comme quotient | Tu sauras relier une fraction à une division exacte et compléter une multiplication à trou. | non | CM2 (partage, division) |
| `f2` | 6e | Fractions égales et simplification | Tu sauras trouver une fraction égale en multipliant ou en divisant le numérateur et le dénominateur par un même nombre non nul. | non | `f1`, tables de multiplication |
| `f3` | 6e | Entier + fraction et encadrement | Tu sauras écrire une fraction supérieure à 1 sous forme d'un entier plus une fraction inférieure à 1, et l'encadrer entre deux entiers consécutifs. | non | `f1`, division euclidienne |
| `f4` | 6e | Calculer une fraction d'un nombre | Tu sauras calculer une fraction d'un nombre entier en choisissant l'ordre de calcul le plus simple. | non | `f1` |
| `f5` | 6e | Comparer des fractions (réflexes) | Tu sauras comparer rapidement deux fractions de même dénominateur, de même numérateur, ou en les comparant à 1. | non | `f1`, `f3` |
| `f6` | 6e | Additionner et soustraire (dénominateurs multiples) | Tu sauras additionner ou soustraire deux fractions de même dénominateur ou dont un dénominateur est multiple de l'autre. | non | `f2` |
| `f7` | 5e | Additionner et soustraire (dénominateurs quelconques) | Tu sauras trouver un dénominateur commun pour additionner ou soustraire deux fractions quelconques. | non | `f2`, `f6`, multiples |
| `f8` | 5e | Comparer deux fractions quelconques | Tu sauras comparer deux fractions ou deux proportions en les mettant au même dénominateur ou en utilisant le repère 0,5. | non | `f2`, `f5`, `f7` |
| `f9` | 5e | Problèmes : part prise et part restante | Tu sauras calculer la fraction restante après plusieurs parts et retrouver un total à l'aide d'un schéma en barre. | non | `f4`, `f7` |
| `f10` | 4e | Signe d'une fraction (nombres rationnels) | Tu sauras déterminer le signe d'une fraction comportant des nombres négatifs et écrire son opposé. | non | `f1`, nombres relatifs |
| `f11` | 4e | Tester une égalité (produits en croix) | Tu sauras vérifier si deux fractions sont égales à l'aide des produits en croix. | oui | `f2`, `f10` |
| `f12` | 4e | Multiplier deux fractions | Tu sauras multiplier deux fractions en simplifiant avant de calculer, et calculer la fraction d'une fraction. | non | `f2`, `f4`, `f10` |
| `f13` | 4e | L'inverse d'un nombre ou d'une fraction | Tu sauras trouver l'inverse d'un nombre non nul ou d'une fraction sans le confondre avec son opposé. | non | `f10`, `f12` |
| `f14` | 4e | Diviser par une fraction | Tu sauras diviser par une fraction (ou par un entier) en multipliant par son inverse. | non | `f12`, `f13` |
| `f15` | 4e | Enchaîner des opérations sur les fractions | Tu sauras calculer une expression mêlant additions, soustractions, multiplications, divisions et parenthèses avec des fractions. | non | `f7`, `f10`, `f12`, `f14` |
| `f16` | 3e | Rendre une fraction irréductible | Tu sauras simplifier une fraction jusqu'à sa forme irréductible grâce aux critères de divisibilité ou aux facteurs premiers. | non | `f2`, nombres premiers |
| `f17` | 3e | Problèmes de Brevet : fraction du reste | Tu sauras résoudre un problème à étapes mêlant fraction d'un total et fraction du reste (type DNB). | non | `f9`, `f12`, `f14`, `f16` |

### Parcours conseillés
- **6e :** `f1` → `f2` → `f3` → `f4` → `f5` → `f6`
- **5e :** révision `f2`/`f6`, puis `f7` → `f8` → `f9`
- **4e :** révision `f7`, puis `f10` → (`f11`) → `f12` → `f13` → `f14` → `f15`
- **3e :** révision `f15`, puis `f16` → `f17`

---

## 3. Lot 1 — Contenu complet des leçons de 6e (`f1` à `f6`)

### LEÇON f1 — La fraction comme quotient
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras relier une fraction à une division exacte et compléter une multiplication à trou.
- Programme : « Le sens quotient d'une fraction : relier une fraction au résultat exact de la division de son numérateur par son dénominateur ; comprendre et connaître la définition du quotient d'un entier a par un entier b non nul ; compléter des égalités à trous multiplicatives » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : sens partage d'une fraction (CM2), tables de multiplication et division.

**P1 · Objectif** (texte)
Une fraction n'est pas seulement une part de gâteau : c'est aussi le résultat exact d'une division. Tu sauras compléter une multiplication à trou avec une fraction.

**P2 · Rappel** (quiz)
1) « Quel nombre complète l'égalité : 4 × … = 28 ? » | ✔ 7 ; 6 ; 24 ; 32 | « On divise 28 par 4 : 28 ÷ 4 = 7, donc 4 × 7 = 28. »
2) « Dans la fraction 3/5, quel est le dénominateur ? » | ✔ 5 ; 3 ; 8 ; 2 | « Le dénominateur est le nombre écrit sous la barre de fraction : c'est 5. »

**P3 · Je découvre** (texte)
On coupe une ficelle de 3 m en 4 morceaux égaux.
① La longueur d'un morceau est le résultat de la division : 3 ÷ 4.
② En fraction, ce nombre s'écrit 3/4 (et ici 3 ÷ 4 = 0,75 m).
③ Comme 4 morceaux refont 3 m, on a : 4 × 3/4 = 3.
[schéma : une bande de longueur totale 3 m découpée en 4 parts égales, la première part mise en couleur avec l'étiquette 3/4 m]

**P4 · Pas à pas** (étapes)
« Complète l'égalité : 7 × … = 5. »
① Le nombre cherché est le quotient de 5 par 7.
② La division de 5 par 7 ne s'arrête jamais : il n'existe pas d'écriture décimale exacte.
③ On écrit donc la fraction exacte : 5/7.
④ On vérifie avec la définition : 7 × 5/7 = 5.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Complète la multiplication à trou par la fraction exacte : {B} × … = {A}. »
  - Variante 2 (cuisine) : « On verse {A} L de jus de fruit de façon égale dans {B} carafes. Quelle fraction de litre contient chaque carafe ? »
  - Variante 3 (sport) : « Une course de {A} km est partagée en {B} relais égaux. Quelle fraction de kilomètre court chaque élève ? »
- Variables : A ∈ {2, 3, 4, 5, 7, 8, 11} ; B ∈ {3, 6, 7, 9, 11}
- Contraintes : A ≠ B ; PGCD(A, B) = 1
- Réponse : A/B      - Unité : aucune (ou L, km selon variante)
- Sous-questions : 1) « Quel nombre divise-t-on (il ira au numérateur) ? » 2) « Par quel nombre divise-t-on (il ira au dénominateur) ? »
- 3 mauvaises réponses plausibles :
  - Inversion numérateur et dénominateur → B/A
  - Confusion avec le total des deux nombres au dénominateur → A/(A + B)
  - Soustraction au lieu de division → |B − A|
- Explication : « Le quotient exact de {A} par {B} est la fraction {A}/{B}. En effet, si l'on multiplie {A}/{B} par {B}, on retrouve exactement {A}. »
- Exemple chiffré complet : A = 5, B = 7 → « 7 × … = 5 » → Réponse : 5/7. Mauvaises réponses : 7/5 ; 5/12 ; 2.

**P6 · Démonstration** (texte)
Statut : **Définition** (vérifiée sur un exemple décimal, puis admise pour tous les entiers avec b ≠ 0).
La multiplication est l'opération inverse de la division. Par exemple, 3 ÷ 4 = 0,75 et 4 × 0,75 = 3. Pour tout entier a et tout entier b non nul, a/b est le résultat exact de a ÷ b : c'est donc le nombre tel que b × a/b = a.

**P7 · Piège** (texte)
Ne confonds pas le haut et le bas ! Dans 7 × … = 3, on cherche 3 ÷ 7 : c'est 3/7, et pas 7/3.
Contre-exemple : si on met 7/3, alors 7 × 7/3 = 49/3 (plus de 16), ce qui n'est pas égal à 3 !

**P8 · Je prépare mon bilan** (texte à trous)
- « La fraction a/b est le résultat exact de la {{division}} de a par b, avec b différent de {{zéro}}. » | mots à trouver : division ; zéro | distracteurs : multiplication ; soustraction ; un
  exemple dessous : « Ex. : 3/4 = 3 ÷ 4 = 0,75. »
- « Le quotient a/b est le nombre qui, multiplié par {{b}}, donne {{a}}. » | mots à trouver : b ; a | distracteurs : 1 ; 10 ; a + b
  exemple dessous : « Ex. : 7 × 5/7 = 5. »
- « Quand la division ne s'arrête jamais, la fraction n'est pas un nombre {{décimal}} : on garde la fraction. » | mots à trouver : décimal | distracteurs : entier ; exact ; positif
  exemple dessous : « Ex. : 5 ÷ 3 = 1,666… donc la valeur exacte est 5/3. »

**P9 · Bilan** (à recopier)
« Titre : La fraction comme quotient. »
« Pour deux entiers a et b (avec [[b ≠ 0]]) : »
« ① [[a/b]] est le [[quotient]] exact de a ÷ b. »
« ② C'est le nombre tel que [[b × a/b = a]]. »
« ③ a/b peut être entier, décimal ou [[non décimal]]. »
« Ex. : 6/2 = 3 ; 3/4 = 0,75 ; 5/3 (non décimal) et 3 × 5/3 = 5. »

**P10 · Je vérifie** (quiz)
1) « Quel nombre complète exactement 9 × … = 4 ? » | ✔ 4/9 ; 9/4 ; 5 ; 4/13 | « Le quotient exact de 4 par 9 s'écrit 4/9, car 9 × 4/9 = 4. »
2) « Combien vaut 11 × 7/11 ? » | ✔ 7 ; 11 ; 77 ; 7/121 | « Par définition du quotient, multiplier 7/11 par 11 redonne exactement 7. »
3) « Parmi ces fractions, laquelle n'est PAS un nombre décimal ? » | ✔ 2/3 ; 3/4 ; 7/2 ; 12/3 | « La division de 2 par 3 ne s'arrête jamais, alors que 3/4 = 0,75, 7/2 = 3,5 et 12/3 = 4. »

---

### LEÇON f2 — Fractions égales et simplification
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras trouver une fraction égale en multipliant ou en divisant le numérateur et le dénominateur par un même nombre non nul.
- Programme : « Comparer des fractions : établir des égalités de fractions » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : `f1`, tables de multiplication, critères de divisibilité par 2, 5 et 10.

**P1 · Objectif** (texte)
Une même quantité peut s'écrire avec plusieurs fractions différentes. Tu sauras fabriquer des fractions égales et simplifier une fraction.

**P2 · Rappel** (quiz)
1) « Par quel nombre multiplie-t-on 4 pour obtenir 28 ? » | ✔ 7 ; 6 ; 8 ; 24 | « Dans la table de 4, on sait que 4 × 7 = 28. »
2) « Quel nombre est divisible à la fois par 2 et par 5 ? » | ✔ 30 ; 25 ; 18 ; 12 | « Un nombre divisible par 2 et par 5 se termine par 0, comme 30. »

**P3 · Je découvre** (texte)
On veut compléter : 2/3 = …/12.
① Pour passer de 3 à 12, on multiplie par 4 : 3 × 4 = 12.
② On multiplie aussi le numérateur par 4 : 2 × 4 = 8.
③ On obtient une fraction égale : 2/3 = 8/12.
[schéma : deux barres de même longueur superposées ; celle du haut coupée en 3 parts avec 2 colorées (2/3), celle du bas coupée en 12 parts avec 8 colorées (8/12), alignées au même endroit]

**P4 · Pas à pas** (étapes)
« Simplifie la fraction 15/20. »
① On cherche un diviseur commun à 15 et 20.
② 15 et 20 se terminent par 5 ou 0 : ils sont divisibles par 5.
③ On divise en haut et en bas par 5 : 15 ÷ 5 = 3 et 20 ÷ 5 = 4.
④ On obtient la fraction simplifiée : 15/20 = 3/4.

**P5 · À toi (1) — Compléter une fraction égale** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Complète l'égalité de fractions : {A}/{B} = ?/{D}. »
  - Variante 2 (cuisine) : « Une recette demande {A}/{B} d'une plaquette de beurre. Combien de {D}-ièmes de plaquette cela représente-t-il ? »
  - Variante 3 (jeu vidéo) : « Tu as réussi {A}/{B} des défis d'un monde. Pour garder la même proportion sur {D} défis, combien dois-tu en réussir ? »
- Variables : A ∈ {1, 2, 3, 4, 5, 7} ; B ∈ {2, 3, 4, 5, 6, 7, 8} ; K ∈ {2, 3, 4, 5, 6, 7} ; D = B × K
- Contraintes : A ≠ B ; PGCD(A, B) = 1 ; D ≤ 60
- Réponse : A × K      - Unité : aucune
- Sous-questions : 1) « Par quel nombre a-t-on multiplié {B} pour obtenir {D} ? » 2) « Multiplie {A} par ce même nombre. »
- 3 mauvaises réponses plausibles :
  - Addition au lieu de multiplication → A + (D − B)
  - On répond le multiplicateur K au lieu du numérateur → K
  - On multiplie A par B au lieu de K → A × B
- Explication : « Pour passer de {B} à {D}, on multiplie par {K}. On multiplie donc le numérateur par {K} : {A} × {K} = {A×K}. »
- Exemple chiffré complet : A = 4, B = 7, K = 4 (D = 28) → « 4/7 = ?/28 » → Réponse : 16. Mauvaises réponses : 25 ; 4 ; 28.

**P5 bis · À toi (2) — Simplifier une fraction** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Simplifie au maximum la fraction {N}/{D}. »
  - Variante 2 (sport) : « Un basketteur a réussi {N} paniers sur {D} tirs. Simplifie la fraction {N}/{D}. »
  - Variante 3 (nature) : « Dans un verger, {N} arbres sur {D} sont des pommiers. Écris la fraction {N}/{D} sous forme simplifiée. »
- Variables : A ∈ {1, 2, 3, 4, 5, 7} ; B ∈ {2, 3, 4, 5, 6, 7, 8, 9} ; K ∈ {2, 3, 4, 5, 6, 7, 10} ; N = A × K ; D = B × K
- Contraintes : A < B ; PGCD(A, B) = 1 ; D ≤ 90
- Réponse : A/B      - Unité : aucune
- Sous-questions : 1) « Quel nombre divise à la fois {N} et {D} ? » 2) « Divise le numérateur et le dénominateur par ce nombre. »
- 3 mauvaises réponses plausibles :
  - On divise seulement le numérateur → A/D
  - On divise seulement le dénominateur → N/B
  - On soustrait K en haut et en bas au lieu de diviser → (N − K)/(D − K)
- Explication : « {N} et {D} sont tous les deux dans la table de {K}. On divise le numérateur et le dénominateur par {K} pour obtenir {A}/{B}. »
- Exemple chiffré complet : A = 3, B = 5, K = 7 (N = 21, D = 35) → « Simplifie 21/35 » → Réponse : 3/5. Mauvaises réponses : 3/35 ; 21/5 ; 14/28.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur une représentation** (la démonstration algébrique sera vue au cycle 4).
Si on recoupe chaque tiers d'une bande en 2 parts égales, il y a 2 fois plus de parts au total (3 × 2 = 6) et 2 fois plus de parts colorées (2 × 2 = 4). La longueur colorée ne change pas : 2/3 = 4/6.

**P7 · Piège** (texte)
On n'a JAMAIS le droit d'ajouter ou de soustraire un même nombre en haut et en bas !
Contre-exemple : 1/2 = 0,5. Si on ajoute 2 au numérateur et au dénominateur, on obtient 3/4 = 0,75. Or 0,5 ≠ 0,75 : les fractions ne sont pas égales !

**P8 · Je prépare mon bilan** (texte à trous)
- « Une fraction ne change pas quand on {{multiplie}} ou quand on {{divise}} le numérateur et le dénominateur par un même nombre non nul. » | mots à trouver : multiplie ; divise | distracteurs : ajoute ; soustrait ; remplace
  exemple dessous : « Ex. : 2/3 = (2 × 4)/(3 × 4) = 8/12. »
- « {{Simplifier}} une fraction, c'est trouver une fraction égale avec des nombres plus {{petits}}. » | mots à trouver : Simplifier ; petits | distracteurs : Agrandir ; grands ; pairs
  exemple dessous : « Ex. : 15/20 = (15 ÷ 5)/(20 ÷ 5) = 3/4. »

**P9 · Bilan** (à recopier)
« Titre : Fractions égales et simplification. »
« On ne change pas une fraction si on [[multiplie]] ou si on [[divise]] »
« le numérateur et le dénominateur par un [[même nombre non nul]]. »
« ⚠️ Jamais d'addition ni de soustraction ! »
« Ex. : 2/3 = [[8/12]] (en multipliant par 4). »
« Ex. : 15/20 = [[3/4]] (en divisant par 5). »

**P10 · Je vérifie** (quiz)
1) « Quelle fraction est égale à 3/5 ? » | ✔ 12/20 ; 6/8 ; 12/15 ; 5/7 | « On multiplie 3 et 5 par 4 : 3 × 4 = 12 et 5 × 4 = 20. »
2) « Complète l'égalité : 7/4 = 35/… » | ✔ 20 ; 32 ; 28 ; 16 | « On multiplie 7 par 5 pour obtenir 35, donc on calcule 4 × 5 = 20. »
3) « Quelle est la forme simplifiée de 24/30 ? » | ✔ 4/5 ; 12/10 ; 3/4 ; 2/3 | « On divise 24 et 30 par 6 : 24 ÷ 6 = 4 et 30 ÷ 6 = 5. »

---

### LEÇON f3 — Entier + fraction et encadrement
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras écrire une fraction supérieure à 1 sous forme d'un entier plus une fraction inférieure à 1, et l'encadrer entre deux entiers consécutifs.
- Programme : « Comparer et encadrer des fractions ; utiliser une division euclidienne pour écrire une fraction sous la forme d'un nombre mixte » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : `f1`, division euclidienne (quotient et reste).

**P1 · Objectif** (texte)
Quand le numérateur dépasse le dénominateur, la fraction contient une ou plusieurs unités entières. Tu sauras la décomposer en nombre mixte et l'encadrer entre deux entiers consécutifs.

**P2 · Rappel** (quiz)
1) « Dans la division euclidienne de 17 par 5, quels sont le quotient et le reste ? » | ✔ quotient 3, reste 2 ; quotient 2, reste 7 ; quotient 4, reste 3 ; quotient 3, reste 5 | « On a 17 = 5 × 3 + 2, et le reste 2 est bien inférieur à 5. »
2) « Combien vaut la fraction 12/4 ? » | ✔ 3 ; 4 ; 8 ; 16 | « Douze quarts valent 12 ÷ 4 = 3 unités entières. »

**P3 · Je découvre** (texte)
On veut décomposer 17/5.
① On cherche combien de fois 5 rentre dans 17 : 17 = 5 × 3 + 2.
② Il y a 3 unités entières (15/5 = 3) et il reste 2 cinquièmes.
③ On écrit : 17/5 = 3 + 2/5. Donc 17/5 est compris entre 3 et 4 : 3 < 17/5 < 4.
[schéma : une demi-droite graduée en cinquièmes de 0 à 4 ; trois grands arcs de 0 à 1, 1 à 2, 2 à 3, puis deux petits pas pour placer 17/5 entre 3 et 4]

**P4 · Pas à pas** (étapes)
« Écris 23/4 en entier + fraction inférieure à 1, puis encadre 23/4. »
① On fait la division euclidienne de 23 par 4 : 23 = 4 × 5 + 3.
② Le quotient 5 donne le nombre d'unités entières.
③ Le reste 3 donne le numérateur restant : 23/4 = 5 + 3/4.
④ Comme 3/4 est inférieur à 1, on obtient l'encadrement : 5 < 23/4 < 6.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Écris la fraction {A}/{B} sous la forme entier + fraction inférieure à 1. »
  - Variante 2 (cuisine) : « Un boulanger découpe des pizzas en {B} parts égales et vend {A} parts. Combien de pizzas entières et quelle fraction de pizza a-t-il vendues ? »
  - Variante 3 (sport) : « Un nageur effectue {A}/{B} de longueur de bassin. Écris cette distance en longueurs entières plus une fraction de longueur. »
- Variables : B ∈ {3, 4, 5, 6, 7, 8} ; Q ∈ {1, 2, 3, 4, 5, 6} ; R ∈ {1, …, B − 1} ; A = B × Q + R
- Contraintes : 0 < R < B ; A ≤ 50
- Réponse : Q + R/B (et encadrement Q < A/B < Q + 1)      - Unité : aucune
- Sous-questions : 1) « Combien de fois {B} rentre-t-il dans {A} (le quotient entier) ? » 2) « Quel est le reste de la division euclidienne ? » 3) « Écris la somme entier + fraction. »
- 3 mauvaises réponses plausibles :
  - Inversion du quotient et du reste → R + Q/B (si R ≠ Q, sinon (Q + 1) + R/B)
  - Remplacement du dénominateur par le quotient → Q + R/Q (si Q ≠ B, sinon Q + R/(B + 1))
  - Oubli de retirer les unités entières du numérateur → Q + A/B
- Explication : « Dans {A}, il y a {Q} fois {B} et il reste {R}, car {A} = {B} × {Q} + {R}. Donc {A}/{B} = {Q} + {R}/{B}, qui se situe entre {Q} et {Q+1}. »
- Exemple chiffré complet : B = 6, Q = 4, R = 5 (A = 29) → « Décompose 29/6 » → Réponse : 4 + 5/6 (encadrement : 4 < 29/6 < 5). Mauvaises réponses : 5 + 4/6 ; 4 + 5/4 ; 4 + 29/6.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple générique** (application de la division euclidienne).
Comme 23 = 4 × 5 + 3, on partage 23 quarts en 20 quarts plus 3 quarts : 23/4 = 20/4 + 3/4. Or 20/4 = 5 et 3/4 < 1 (car 3 < 4), donc 23/4 = 5 + 3/4 et 5 < 23/4 < 6.

**P7 · Piège** (texte)
Vérifie toujours que la fraction restante est bien inférieure à 1 !
Contre-exemple : pour 19/5, écrire 2 + 9/5 est exact, mais 9/5 dépasse encore 1. Il faut prendre le plus grand quotient possible : 19 = 5 × 3 + 4, donc 19/5 = 3 + 4/5.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour décomposer une fraction supérieure à 1, on fait la division {{euclidienne}} du numérateur par le dénominateur. » | mots à trouver : euclidienne | distracteurs : décimale ; posée ; exacte
  exemple dessous : « Ex. : pour 17/5, on écrit 17 = 5 × 3 + 2. »
- « Le {{quotient}} donne le nombre entier et le {{reste}} donne le numérateur de la fraction restante. » | mots à trouver : quotient ; reste | distracteurs : diviseur ; dénominateur ; produit
  exemple dessous : « Ex. : 17/5 = 3 + 2/5. »
- « Cette fraction est alors encadrée entre le quotient et l'entier {{suivant}}. » | mots à trouver : suivant | distracteurs : précédent ; double ; pair
  exemple dessous : « Ex. : 3 < 17/5 < 4. »

**P9 · Bilan** (à recopier)
« Titre : Entier + fraction et encadrement. »
« ① On fait la [[division euclidienne]] du numérateur par le dénominateur. »
« ② Fraction = [[quotient]] + [[reste]] / dénominateur. »
« ③ Encadrement : [[quotient]] < fraction < [[quotient + 1]]. »
« Ex. : 23 = 4 × 5 + 3 → 23/4 = [[5 + 3/4]], donc [[5 < 23/4 < 6]]. »

**P10 · Je vérifie** (quiz)
1) « Comment s'écrit 19/4 sous la forme entier + fraction inférieure à 1 ? » | ✔ 4 + 3/4 ; 3 + 4/4 ; 4 + 19/4 ; 5 + 1/4 | « On a 19 = 4 × 4 + 3, donc 19/4 = 4 + 3/4. »
2) « Entre quels deux entiers consécutifs est comprise la fraction 25/6 ? » | ✔ 4 et 5 ; 3 et 4 ; 5 et 6 ; 6 et 7 | « Comme 25 = 6 × 4 + 1, on a 25/6 = 4 + 1/6, compris entre 4 et 5. »
3) « À quelle unique fraction est égal le nombre mixte 3 + 2/7 ? » | ✔ 23/7 ; 5/7 ; 32/7 ; 14/7 | « 3 unités font 21/7, et 21/7 + 2/7 = 23/7. »

---

### LEÇON f4 — Calculer une fraction d'un nombre
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras calculer une fraction d'un nombre entier en choisissant l'ordre de calcul le plus simple.
- Programme : « La fraction comme opérateur multiplicatif : utiliser une multiplication pour appliquer une fraction à un nombre entier ; multiplier une fraction par un nombre entier » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : `f1` (sens quotient), tables de multiplication et division.

**P1 · Objectif** (texte)
Calculer une fraction d'un nombre, c'est multiplier cette fraction par ce nombre. Tu sauras calculer par exemple 2/5 de 60 € en choisissant l'ordre de calcul le plus malin.

**P2 · Rappel** (quiz)
1) « Combien vaut un quart de 24 billes ? » | ✔ 6 billes ; 4 billes ; 12 billes ; 20 billes | « Un quart de 24, c'est 24 divisé par 4 : 24 ÷ 4 = 6. »
2) « Combien vaut 3 × 1/5 ? » | ✔ 3/5 ; 3/15 ; 4/5 ; 1/15 | « Trois fois un cinquième, c'est trois cinquièmes : 3/5. »

**P3 · Je découvre** (texte)
On veut calculer 2/5 de 60 €.
① « 2/5 de 60 », c'est la multiplication : 2/5 × 60.
② On divise d'abord 60 par 5 pour trouver un cinquième : 60 ÷ 5 = 12 €.
③ On prend ensuite 2 parts : 2 × 12 = 24 €. Donc 2/5 × 60 = 24 €.
[schéma : une barre représentant 60 € coupée en 5 cases égales de 12 € chacune, avec 2 cases colorées formant 24 €]

**P4 · Pas à pas** (étapes)
« Calcule 5/4 × 3 (quand 3 n'est pas dans la table de 4). »
① Ici, 3 n'est pas multiple de 4 : diviser 3 par 4 en premier donne un nombre à virgule.
② On multiplie d'abord les deux entiers du haut : 5 × 3 = 15.
③ On garde le dénominateur 4 : 5/4 × 3 = 15/4.
④ En écriture décimale, on obtient : 15 ÷ 4 = 3,75.

**P4 bis · 💡 Astuce** (texte)
Quand le nombre entier est dans la table du dénominateur, divise TOUJOURS en premier !
Ex. : pour 3/7 × 42, calcule d'abord 42 ÷ 7 = 6, puis 3 × 6 = 18. C'est bien plus rapide que 3 × 42 = 126 puis 126 ÷ 7 !

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (école) : « Dans une classe de {N} élèves, {A}/{B} viennent à pied. Combien d'élèves viennent à pied ? »
  - Variante 2 (courses) : « Un sac de riz pèse {N} kg. On utilise {A}/{B} du sac. Quelle masse de riz utilise-t-on ? »
  - Variante 3 (sport) : « Un match dure {N} minutes. Léo a joué {A}/{B} du match. Combien de minutes a-t-il jouées ? »
- Variables : B ∈ {3, 4, 5, 6, 7, 8, 9} ; A ∈ {2, 3, 4, 5, 7} ; K ∈ {3, 4, 5, 6, 7, 8, 9, 10, 12} ; N = B × K
- Contraintes : A < B ; PGCD(A, B) = 1 ; N ≤ 120
- Réponse : A × K (soit A × N ÷ B)      - Unité : élèves, kg ou min selon variante
- Sous-questions : 1) « Combien vaut 1/{B} de {N} (en divisant {N} par {B}) ? » 2) « Multiplie ce résultat par {A}. »
- 3 mauvaises réponses plausibles :
  - Oubli de multiplier par A (donne la valeur d'une seule part) → K
  - Calcul de la part restante au lieu de la part prise → (B − A) × K
  - Addition de A au lieu de multiplication → K + A
- Explication : « On partage {N} en {B} parts égales : {N} ÷ {B} = {K}. On prend ensuite {A} parts : {A} × {K} = {A×K}. »
- Exemple chiffré complet : A = 3, B = 5, K = 12 (N = 60) → « 3/5 de 60 min » → Réponse : 36 min. Mauvaises réponses : 12 ; 24 ; 15.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple générique** (commutativité et définition du quotient, avec dénominateur non nul).
Prendre 2/5 de 60, c'est prendre 2 fois un cinquième de 60, soit 2 × (60/5) = 2 × 12 = 24. On retrouve le même résultat en faisant (2 × 60)/5 = 120/5 = 24.

**P7 · Piège** (texte)
Ne multiplie JAMAIS le dénominateur par l'entier !
Contre-exemple : 3 × 2/5 = 6/5 (soit 1,2), et PAS 6/15. En effet, 6/15 = 2/5 : si on multiplie en haut et en bas par 3, la fraction ne grandit même pas !

**P8 · Je prépare mon bilan** (texte à trous)
- « Calculer une fraction d'un nombre revient à {{multiplier}} la fraction par ce {{nombre}}. » | mots à trouver : multiplier ; nombre | distracteurs : diviser ; ajouter ; dénominateur
  exemple dessous : « Ex. : 3/4 de 28 = 3/4 × 28. »
- « Pour calculer a/b × c, on {{divise}} d'abord c par b quand cela tombe juste, puis on multiplie par {{a}}. » | mots à trouver : divise ; a | distracteurs : multiplie ; b ; c
  exemple dessous : « Ex. : 3/4 × 28 = 3 × (28 ÷ 4) = 3 × 7 = 21. »

**P9 · Bilan** (à recopier)
« Titre : Calculer une fraction d'un nombre. »
« Prendre [[a/b]] d'un nombre c, c'est calculer [[a/b × c]]. »
« ① Si c est multiple de b : on [[divise]] par b, puis on multiplie par a. »
« ② Sinon : on multiplie a par c, et on [[garde]] le dénominateur b. »
« Ex. : 2/5 × 60 = 2 × (60 ÷ 5) = 2 × 12 = [[24]]. »
« Ex. : 5/4 × 3 = (5 × 3)/4 = [[15/4]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut 3/4 de 32 € ? » | ✔ 24 € ; 8 € ; 12 € ; 28 € | « On divise 32 par 4 pour obtenir 8, puis on calcule 3 × 8 = 24 €. »
2) « Combien vaut 7 × 2/3 ? » | ✔ 14/3 ; 14/21 ; 9/3 ; 2/21 | « On multiplie seulement le numérateur par 7 : 7 × 2 = 14, donc 14/3. »
3) « Quel calcul donne le même résultat que 4/7 × 35 ? » | ✔ 4 × (35 ÷ 7) ; (35 ÷ 4) × 7 ; 4 ÷ (35 × 7) ; 35 + 4/7 | « On peut diviser 35 par 7 en premier (ce qui donne 5), puis multiplier par 4 pour trouver 20. »

---

### LEÇON f5 — Comparer des fractions (réflexes)
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras comparer rapidement deux fractions de même dénominateur, de même numérateur, ou en les comparant à 1.
- Programme : « Comparer des fractions : comparer et encadrer des fractions ; ordonner une liste de nombres écrits sous forme de fractions ou de nombres mixtes » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : `f1`, `f3` (sens d'une fraction supérieure ou inférieure à 1).

**P1 · Objectif** (texte)
Avant de te lancer dans des calculs, trois réflexes simples permettent de comparer très vite deux fractions. Tu sauras repérer le bon réflexe en un coup d'œil.

**P2 · Rappel** (quiz)
1) « Parmi ces fractions, laquelle est égale à 1 ? » | ✔ 7/7 ; 7/1 ; 1/7 ; 7/10 | « Quand le numérateur et le dénominateur sont égaux (non nuls), la fraction vaut 1. »
2) « La fraction 9/5 est-elle plus grande ou plus petite que 1 ? » | ✔ Plus grande que 1 ; Plus petite que 1 ; Égale à 1 ; On ne peut pas savoir | « 9 est supérieur à 5, donc 9/5 dépasse une unité entière (5/5). »

**P3 · Je découvre** (texte)
Trois réflexes pour comparer sans calcul :
① Même dénominateur (5/9 et 7/9) : les parts ont la même taille, donc 7 parts dépassent 5 parts → 7/9 > 5/9.
② Même numérateur (3/4 et 3/8) : plus le dénominateur est grand, plus chaque part est petite → 3/4 > 3/8.
③ Comparaison à 1 (7/8 et 10/9) : 7/8 < 1 et 10/9 > 1, donc 7/8 < 10/9.
[schéma : deux barres de même longueur ; celle du haut coupée en 4 avec 3 parts colorées (3/4), celle du bas coupée en 8 avec 3 parts colorées (3/8), montrant visuellement que 3/4 est plus grand que 3/8]

**P4 · Pas à pas** (étapes)
« Range dans l'ordre croissant : 5/8 ; 9/8 ; 5/6. »
① On compare chaque fraction à 1 : seule 9/8 dépasse 1. C'est donc la plus grande.
② Il reste 5/8 et 5/6 : elles ont le même numérateur (5).
③ Des huitièmes sont plus petits que des sixièmes (car 8 > 6), donc 5/8 < 5/6.
④ Ordre croissant : 5/8 < 5/6 < 9/8.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Compare les fractions {F1} et {F2} avec le bon symbole. »
  - Variante 2 (cuisine) : « Pour une pâte à crêpes, Sam verse {F1} L de lait et Inès verse {F2} L. Quelle comparaison est vraie ? »
  - Variante 3 (sport) : « Maël a parcouru {F1} du circuit et Zoé en a parcouru {F2}. Quelle comparaison est vraie ? »
- Variables (3 cas équiprobables) :
  - Cas 1 (même dénominateur) : D ∈ {5, 6, 7, 8, 9, 11, 12} ; A, B ∈ {1, …, 15} → F1 = A/D ; F2 = B/D
  - Cas 2 (même numérateur) : N ∈ {2, 3, 4, 5, 7, 8} ; D1, D2 ∈ {3, 4, 5, 6, 7, 8, 9, 10, 12} → F1 = N/D1 ; F2 = N/D2
  - Cas 3 (par rapport à 1) : A, B, C, D ∈ {3, …, 12} avec A < B et C > D → F1 = A/B ; F2 = C/D (ordre F1/F2 tiré au sort)
- Contraintes : F1 ≠ F2 ; dans le cas 3, A ≠ C et B ≠ D (favoriser les cas où A > C, ex. 8/9 et 5/4)
- Réponse : comparaison vraie (« {F1} < {F2} » ou « {F1} > {F2} »)      - Unité : aucune
- Sous-questions : 1) « Quel réflexe utilises-tu (même dénominateur, même numérateur, ou comparaison à 1) ? » 2) « Quelle est la plus grande fraction ? »
- 3 mauvaises réponses plausibles :
  - Symbole inversé → comparaison opposée
  - Égalité fausse → « {F1} = {F2} »
  - Refus de conclure → « On ne peut pas comparer sans calculatrice »
- Explication :
  - Cas 1 : « Même dénominateur {D} : la plus grande fraction est celle qui a le plus grand numérateur. »
  - Cas 2 : « Même numérateur {N} : la plus grande fraction est celle qui a le plus petit dénominateur. »
  - Cas 3 : « Une fraction est inférieure à 1 et l'autre est supérieure à 1 : celle qui dépasse 1 est la plus grande. »
- Exemple chiffré complet : Cas 2 avec N = 4, D1 = 7, D2 = 5 → comparer 4/7 et 4/5 → Réponse : « 4/7 < 4/5 ». Mauvaises réponses : « 4/7 > 4/5 » ; « 4/7 = 4/5 » ; « On ne peut pas comparer sans calculatrice ».

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (sens du partage d'une même unité).
Si on partage un même gâteau en 5 parts égales, chaque part est plus grande que si on le partage en 9 parts égales. Donc 1/5 > 1/9, et en prenant 4 parts de chaque : 4/5 > 4/9.

**P7 · Piège** (texte)
Avec le même numérateur, l'ordre s'INVERSE !
Contre-exemple : 8 est plus grand que 3, mais 1/8 = 0,125 est plus PETIT que 1/3 ≈ 0,333. Plus on coupe en beaucoup de parts, plus chaque part est petite !

**P8 · Je prépare mon bilan** (texte à trous)
- « Si deux fractions ont le même {{dénominateur}}, la plus grande a le plus {{grand}} numérateur. » | mots à trouver : dénominateur ; grand | distracteurs : numérateur ; petit ; pair
  exemple dessous : « Ex. : 7/9 > 5/9 car 7 > 5. »
- « Si deux fractions ont le même {{numérateur}}, la plus grande a le plus {{petit}} dénominateur. » | mots à trouver : numérateur ; petit | distracteurs : dénominateur ; grand ; impair
  exemple dessous : « Ex. : 3/4 > 3/7 car 4 < 7. »
- « Une fraction est inférieure à {{1}} quand son numérateur est plus {{petit}} que son dénominateur. » | mots à trouver : 1 ; petit | distracteurs : 0 ; grand ; égal
  exemple dessous : « Ex. : 7/8 < 1 et 10/9 > 1, donc 7/8 < 10/9. »

**P9 · Bilan** (à recopier)
« Titre : Comparer des fractions (3 réflexes). »
« ① Même [[dénominateur]] : plus grand numérateur = plus grande fraction. »
« ② Même [[numérateur]] : plus [[petit]] dénominateur = plus grande fraction. »
« ③ Comparaison à [[1]] : numérateur < dénominateur → fraction < 1. »
« Ex. : 7/9 > 5/9 ; 3/4 > 3/7 ; 7/8 < 1 < 10/9. »

**P10 · Je vérifie** (quiz)
1) « Quelle est la plus grande fraction entre 5/7 et 5/9 ? » | ✔ 5/7 ; 5/9 ; Elles sont égales ; On ne peut pas savoir | « Même numérateur 5 : des septièmes sont plus grands que des neuvièmes, donc 5/7 > 5/9. »
2) « Quelle comparaison est vraie entre 11/12 et 4/3 ? » | ✔ 11/12 < 4/3 ; 11/12 > 4/3 ; 11/12 = 4/3 ; 4/3 < 1 | « On a 11/12 < 1 et 4/3 > 1, donc 11/12 < 4/3. »
3) « Quelle liste est rangée dans l'ordre croissant ? » | ✔ 3/8 < 3/5 < 7/6 ; 3/5 < 3/8 < 7/6 ; 7/6 < 3/8 < 3/5 ; 3/8 < 7/6 < 3/5 | « On a 3/8 < 3/5 (même numérateur), toutes deux inférieures à 1, puis 7/6 > 1. »

---

### LEÇON f6 — Additionner et soustraire (dénominateurs multiples)
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras additionner ou soustraire deux fractions de même dénominateur ou dont un dénominateur est multiple de l'autre.
- Programme : « Effectuer des opérations sur les fractions : additionner et soustraire des fractions (de même dénominateur ou de dénominateurs multiples l'un de l'autre) » — BO cycle 3 (2025), rubrique *Les fractions*, et Éduscol, *Exemples de mise en œuvre Maths 6e*.
- Prérequis : `f2` (fractions égales), tables de multiplication.

**P1 · Objectif** (texte)
Pour additionner ou soustraire des fractions, les parts doivent avoir la même taille. Tu sauras mettre deux fractions au même dénominateur quand l'un est multiple de l'autre, puis calculer.

**P2 · Rappel** (quiz)
1) « Combien vaut 3/7 + 2/7 ? » | ✔ 5/7 ; 5/14 ; 6/7 ; 1/7 | « Les parts sont déjà des septièmes : 3 septièmes plus 2 septièmes font 5 septièmes. »
2) « Complète l'égalité : 2/3 = …/12 » | ✔ 8 ; 6 ; 11 ; 4 | « On multiplie 3 par 4 pour obtenir 12, donc on calcule 2 × 4 = 8. »

**P3 · Je découvre** (texte)
On veut calculer 2/5 + 3/10.
① 10 est dans la table de 5 (10 = 5 × 2) : on choisit 10 comme dénominateur commun.
② On transforme 2/5 en dixièmes : 2/5 = (2 × 2)/(5 × 2) = 4/10.
③ On additionne seulement les numérateurs et on garde 10 : 4/10 + 3/10 = 7/10.
[schéma : une barre de 10 cases ; 4 cases colorées en bleu montrant 2/5 = 4/10, puis 3 cases colorées en vert montrant 3/10, soit 7 cases colorées sur 10 au total]

**P4 · Pas à pas** (étapes)
« Calcule 5/4 − 3/8. »
① On repère le multiple : 8 = 4 × 2, donc on met tout sur 8.
② On transforme 5/4 en multipliant en haut et en bas par 2 : 5/4 = 10/8.
③ On soustrait les numérateurs et on garde le dénominateur 8 : 10/8 − 3/8 = 7/8.
④ Le résultat est 7/8.

**P4 bis · Avec un entier (exemple)** (texte)
Pour calculer avec un entier (comme 1 − 2/5 ou 2 + 3/4), on remplace l'entier par une fraction de même dénominateur.
Ex. : 1 = 5/5, donc 1 − 2/5 = 5/5 − 2/5 = 3/5.
Ex. : 2 = 8/4, donc 2 + 3/4 = 8/4 + 3/4 = 11/4.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Calcule : {A}/{B} {OP} {C}/{D}. »
  - Variante 2 (cuisine, si OP = +) : « On verse {A}/{B} L d'eau puis {C}/{D} L de sirop dans une carafe. Quelle fraction de litre obtient-on ? »
  - Variante 3 (nature, si OP = −) : « Un sentier mesure {A}/{B} km. Après avoir marché {C}/{D} km, quelle fraction de kilomètre reste-t-il ? »
- Variables : B ∈ {2, 3, 4, 5, 6, 7} ; K ∈ {2, 3, 4, 5} ; D = B × K ; A ∈ {1, …, 2×B} ; C ∈ {1, …, D − 1} ; OP ∈ {+, −}
- Contraintes : D ≤ 30 ; si OP = −, alors A × K > C (résultat positif) ; PGCD(numérateur final, D) = 1
- Réponse : (A × K + C)/D si OP = + ; (A × K − C)/D si OP = −      - Unité : aucune (ou L, km selon variante)
- Sous-questions : 1) « Par quel nombre multiplie-t-on {B} pour obtenir {D} ? » 2) « Quelle fraction sur {D} est égale à {A}/{B} ? » 3) « Calcule le résultat final. »
- 3 mauvaises réponses plausibles :
  - On additionne ou soustrait aussi les dénominateurs → (A + C)/(B + D) (pour +) ou |A − C|/(D − B) (pour −)
  - On oublie de multiplier le numérateur A par K → (A + C)/D (pour +) ou |A − C|/D (pour −)
  - On garde le plus petit dénominateur B sans transformer → (A + C)/B (pour +) ou |A − C|/B (pour −)
- Explication : « Comme {D} = {B} × {K}, on remplace {A}/{B} par {A×K}/{D}. On calcule ensuite avec les numérateurs et on garde le dénominateur {D}. »
- Exemple chiffré complet : A = 2, B = 3, K = 3 (D = 9), C = 1, OP = + → « Calcule 2/3 + 1/9 » → 2/3 = 6/9, puis 6/9 + 1/9 = 7/9. Mauvaises réponses : 3/12 ; 3/9 ; 3/3.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (comptage de parts de même taille).
Calculer 3/7 + 2/7, c'est ajouter 3 septièmes et 2 septièmes : on compte des parts identiques, ce qui donne 5 septièmes, donc 5/7. Si les dénominateurs diffèrent, on passe d'abord par une fraction égale pour obtenir des parts de même taille.

**P7 · Piège** (texte)
On n'additionne JAMAIS les dénominateurs entre eux !
Contre-exemple : une moitié plus une moitié font un entier, donc 1/2 + 1/2 = 1. Si on additionnait les dénominateurs, on trouverait 2/4 = 1/2 : c'est faux !

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour additionner ou soustraire deux fractions, elles doivent d'abord avoir le même {{dénominateur}}. » | mots à trouver : dénominateur | distracteurs : numérateur ; résultat ; chiffre
  exemple dessous : « Ex. : pour 2/5 + 3/10, on transforme 2/5 en 4/10. »
- « On additionne ou on soustrait seulement les {{numérateurs}} et on {{garde}} le dénominateur commun. » | mots à trouver : numérateurs ; garde | distracteurs : dénominateurs ; additionne ; multiplie
  exemple dessous : « Ex. : 4/10 + 3/10 = 7/10. »

**P9 · Bilan** (à recopier)
« Titre : Additionner et soustraire des fractions. »
« ① On met les deux fractions au [[même dénominateur]]. »
« ② On calcule avec les [[numérateurs]] uniquement. »
« ③ On [[garde]] le dénominateur commun. »
« ⚠️ On n'additionne JAMAIS les dénominateurs ! »
« Ex. : 5/4 − 3/8 = [[10/8]] − 3/8 = [[7/8]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut 1/3 + 5/6 ? » | ✔ 7/6 ; 6/9 ; 6/6 ; 2/6 | « On transforme 1/3 en 2/6, puis on calcule 2/6 + 5/6 = 7/6. »
2) « Combien vaut 2/3 − 1/12 ? » | ✔ 7/12 ; 1/9 ; 1/12 ; 9/12 | « On transforme 2/3 en 8/12, puis on calcule 8/12 − 1/12 = 7/12. »
3) « Combien vaut 1 − 3/7 ? » | ✔ 4/7 ; 2/7 ; 3/6 ; 4/1 | « On remplace 1 par 7/7, puis on calcule 7/7 − 3/7 = 4/7. »