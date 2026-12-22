# TikiMaths — Chapitre « Les fractions » — Lot 4 : Niveau 3e + Synthèse finale
> **Document de contenu pédagogique destiné à Claude Code**
> - Contenu : Leçons 3e (`f16` et `f17`) + Fiche mémo complète (18 leçons) + Évaluation de fin de chapitre (10 modèles générateurs) + 4 idées de manipulations.
> - Contrôles effectués : 0 doublon prouvé dans les générateurs, trous non permutables, pièges formulés avec égalité complète, citations BO n° 31 du 30 juillet 2020 strictement verbatim (compléments Éduscol séparés hors guillemets), saisie en fraction prise en compte.

---

## 1. Leçons de niveau 3e (`f16` et `f17`)

### LEÇON f16 — Rendre une fraction irréductible
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras simplifier une fraction jusqu'à sa forme irréductible grâce aux critères de divisibilité ou à la décomposition en facteurs premiers.
- Programme : « Fractions irréductibles. » ; « Décomposer un nombre entier en produit de facteurs premiers (à la main ou à l’aide d’un logiciel). » ; « Simplifier une fraction pour la rendre irréductible. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Comprendre et utiliser les notions de divisibilité et de nombres premiers* (complément hors BO : Éduscol, *Repères annuels de progression Cycle 4*, 3e : rendre irréductible une fraction par simplifications successives ou décomposition en facteurs premiers).
- Prérequis : `f2` (fractions égales et simplification), critères de divisibilité par 2, 3, 5 et 9, nombres premiers inférieurs à 30.

**P1 · Objectif** (texte)
Une fraction est irréductible quand on ne peut plus la simplifier. Tu sauras rendre n'importe quelle fraction irréductible, même avec de grands nombres, grâce aux facteurs premiers.

**P2 · Rappel** (quiz)
1) « Parmi ces nombres, lequel est un nombre premier ? » | ✔ 17 ; 15 ; 21 ; 27 | « 17 n'a que deux diviseurs positifs (1 et 17), alors que 15, 21 et 27 sont divisibles par 3. »
2) « Quelle est la décomposition de 30 en produit de facteurs premiers ? » | ✔ 2 × 3 × 5 ; 5 × 6 ; 2 × 15 ; 3 × 10 | « 2, 3 et 5 sont tous premiers, et 2 × 3 × 5 = 30. »

**P3 · Je découvre** (texte)
Exemple : rendre irréductible la fraction 66/30.
① On décompose le numérateur en facteurs premiers : 66 = 2 × 3 × 11.
② On décompose le dénominateur en facteurs premiers : 30 = 2 × 3 × 5.
③ On simplifie par tous les facteurs premiers communs (2 et 3) : 66/30 = (2 × 3 × 11)/(2 × 3 × 5) = 11/5. Comme 11 et 5 n'ont aucun diviseur premier commun, 11/5 est irréductible.

**P4 · Pas à pas** (étapes)
« Rends irréductible la fraction 84/126. »
① On décompose 84 : 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7.
② On décompose 126 : 126 = 2 × 63 = 2 × 3 × 21 = 2 × 3 × 3 × 7.
③ On barre les facteurs communs (un 2, un 3 et un 7) : il reste 2 en haut et 3 en bas.
④ On obtient 84/126 = 2/3, qui est irréductible car 2 et 3 n'ont aucun diviseur commun autre que 1.

**P4 bis · 💡 Astuce** (texte)
Si tu repères tout de suite des diviseurs évidents (comme 10, 2, 3 ou 5), simplifie par étapes successives !
Ex. : 140/350 → on divise par 10 → 14/35 → on divise par 7 → 2/5 (irréductible).

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Rends irréductible la fraction {N}/{D}. »
  - Variante 2 (géométrie) : « Un écran a une hauteur de {N} cm et une largeur de {D} cm. Écris le rapport {N}/{D} sous forme de fraction irréductible. »
  - Variante 3 (école) : « Dans un collège, {N} élèves sur {D} pratiquent un sport en club. Écris la fraction {N}/{D} sous forme irréductible. »
- Variables :
  - Couple (u, v) tiré dans : {(2, 3), (3, 4), (2, 5), (3, 5), (4, 5), (3, 7), (4, 7), (5, 7), (5, 8), (7, 9)} (tous vérifient u < v et PGCD(u, v) = 1)
  - Couple de facteurs premiers distincts (p1, p2) tiré dans : {(2, 3), (2, 5), (2, 7), (3, 5), (3, 7), (5, 7)}
  - k = p1 × p2 ; N = u × k ; D = v × k
- Contraintes : p1 < p2 et u < v garantissent 4 écritures strictement distinctes dans 100 % des tirages (u/v, (u×p2)/(v×p2), (u×p1)/(v×p1) et v/u)
- Réponse : u/v      - Unité : aucune
- Sous-questions : 1) « Donne la décomposition en facteurs premiers de {N} et de {D}. » 2) « Quel est le produit des facteurs premiers communs ? » 3) « Quelle est la fraction irréductible obtenue ? »
- 3 mauvaises réponses plausibles :
  - Simplification incomplète (divisé seulement par p1) → (u × p2)/(v × p2)
  - Simplification incomplète (divisé seulement par p2) → (u × p1)/(v × p1)
  - Inversion numérateur et dénominateur après simplification → v/u
- Explication : « {N} et {D} sont tous les deux divisibles par {p1} et par {p2}, donc par {k}. En divisant en haut et en bas par {k}, on obtient {u}/{v}, qui est irréductible. »
- Exemple chiffré complet : (u, v) = (3, 5), (p1, p2) = (2, 7) → k = 14 → N = 42, D = 70 → « Rends irréductible 42/70 » → Réponse : 3/5. Mauvaises réponses : 21/35 ; 6/10 ; 5/3.

**P6 · Démonstration** (texte)
Statut : **Définition et propriété admise** (unicité de la décomposition en facteurs premiers).
Une fraction a/b (a et b entiers, b ≠ 0) est irréductible si le seul diviseur positif commun à a et b est 1. En supprimant tous les facteurs premiers communs à a et b, il ne reste aucun diviseur premier commun : la fraction obtenue est donc irréductible.

**P7 · Piège** (texte)
Ne t'arrête pas après une seule simplification !
Contre-exemple : écrire que 18/24 = 9/12 est irréductible est FAUX. En effet, 9 et 12 sont encore tous les deux divisibles par 3 : il faut continuer jusqu'à 3/4.

**P8 · Je prépare mon bilan** (texte à trous)
- « Une fraction est {{irréductible}} lorsque son numérateur et son dénominateur n'ont que {{1}} comme diviseur commun positif. » | mots à trouver : irréductible ; 1 | distracteurs : décimale ; 0 ; 2
  exemple dessous : « Ex. : 11/5 est irréductible car 11 et 5 n'ont aucun diviseur commun autre que 1. »
- « Pour rendre une fraction irréductible, on peut décomposer le numérateur et le dénominateur en produit de facteurs {{premiers}}. » | mots à trouver : premiers | distracteurs : pairs ; négatifs ; décimaux
  exemple dessous : « Ex. : 66/30 = (2 × 3 × 11)/(2 × 3 × 5) = 11/5. »

**P9 · Bilan** (à recopier)
« Titre : Rendre une fraction irréductible. »
« ① Une fraction est [[irréductible]] si le seul diviseur commun positif au numérateur et au dénominateur est [[1]]. »
« ② Méthode 1 : simplifications [[successives]] avec les critères de divisibilité (2, 3, 5, 9). »
« ③ Méthode 2 : décomposition en [[facteurs premiers]], puis on simplifie par les facteurs communs. »
« Ex. : 66/30 = (2 × 3 × 11)/(2 × 3 × 5) = [[11/5]]. »

**P10 · Je vérifie** (quiz)
1) « Parmi ces fractions, laquelle est irréductible ? » | ✔ 14/15 ; 14/21 ; 15/25 ; 18/24 | « 14 = 2 × 7 et 15 = 3 × 5 n'ont aucun facteur premier commun : 14/15 est irréductible. »
2) « Quelle est la forme irréductible de 45/60 ? » | ✔ 3/4 ; 9/12 ; 15/20 ; 4/3 | « On divise par 15 (soit par 3 puis par 5) : 45/60 = 3/4. »
3) « Quelle est la forme irréductible de 72/108 ? » | ✔ 2/3 ; 6/9 ; 12/18 ; 3/2 | « 72 = 2 × 2 × 2 × 3 × 3 et 108 = 2 × 2 × 3 × 3 × 3 : après simplification, il reste 2/3. »

---

### LEÇON f17 — Problèmes de Brevet : fraction du reste
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras résoudre un problème à étapes mêlant fraction d'un total et fraction du reste (type DNB).
- Programme : « Calculer avec des nombres relatifs, des fractions, des nombres décimaux. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Attendus de fin d'année 3e* et *Exemples de mise en œuvre Cycle 4*, 3e : problème du marchand de muguet vendant 3/4 le matin et 2/5 du reste l'après-midi, 12 bouquets restants).
- Prérequis : `f9` (part prise et part restante), `f12` (multiplier deux fractions), `f14` (diviser par une fraction), `f16` (fraction irréductible).

**P1 · Objectif** (texte)
Au Brevet, un grand classique demande de prendre une fraction « du reste ». Tu sauras enchaîner les étapes avec un schéma en barre et des multiplications de fractions pour retrouver la quantité de départ.

**P2 · Rappel** (quiz)
1) « Un marchand vend 3/4 de ses bouquets le matin. Quelle fraction de ses bouquets lui reste-t-il à midi ? » | ✔ 1/4 ; 3/4 ; 2/4 ; 4/3 | « Il reste 1 − 3/4 = 4/4 − 3/4 = 1/4 des bouquets. »
2) « Combien vaut 2/5 de 1/4 (sous forme irréductible) ? » | ✔ 1/10 ; 2/9 ; 3/20 ; 8/5 | « Prendre 2/5 de 1/4 revient à multiplier : 2/5 × 1/4 = 2/20 = 1/10. »

**P3 · Je découvre** (texte)
Le 1er mai, un marchand vend 3/4 de ses bouquets le matin, puis 2/5 DU RESTE l'après-midi. Il lui reste 12 bouquets le soir. Combien en avait-il au départ ?
① Après le matin, il reste : 1 − 3/4 = 1/4 du total.
② L'après-midi, il vend 2/5 de ce reste, donc il lui en reste 3/5 du reste : 3/5 × 1/4 = 3/20 du total.
③ Ces 3/20 valent 12 bouquets : 1/20 vaut 12 ÷ 3 = 4 bouquets. Au départ (20/20), il avait 20 × 4 = 80 bouquets.
[schéma : une barre de 4 grands blocs (3 blocs bleus = matin, 1 bloc = reste du matin) ; le 4e bloc est redécoupé en 5 petites parts : 2 vertes (après-midi) et 3 orange étiquetées « 3/20 = 12 bouquets »]

**P4 · Pas à pas** (étapes)
« Léo dépense 2/3 de son budget pour un vélo, puis 3/5 du reste pour un casque. Il lui reste 36 €. Quel était son budget initial ? »
① Fraction restante après le vélo : 1 − 2/3 = 1/3.
② Après avoir dépensé 3/5 du reste, il garde 2/5 de ce reste : 2/5 × 1/3 = 2/15 du budget initial.
③ Les 2 parts restantes sur 15 valent 36 €, donc 1 part vaut : 36 ÷ 2 = 18 €.
④ Le budget initial (15 parts) vaut : 15 × 18 = 270 €.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (courses) : « Un fleuriste vend {A}/{B} de ses bouquets le matin, puis {C}/{D} du reste l'après-midi. Le soir, il lui reste {V} bouquets. Combien de bouquets avait-il au début de la vente ? »
  - Variante 2 (sport) : « Lors d'une randonnée de 3 jours, on parcourt {A}/{B} du trajet le jour 1, puis {C}/{D} du reste le jour 2. Il reste {V} km pour le jour 3. Quelle est la longueur totale du trajet ? »
  - Variante 3 (école) : « Pour un voyage scolaire, {A}/{B} du prix est financé par la mairie, puis {C}/{D} du reste par une vente de gâteaux. Il reste {V} € à la charge des familles. Quel est le coût total ? »
- Variables :
  - Quadruplet (A, B, C, D) tiré dans la liste vérifiée :
    - `(3, 4, 2, 5)` → reste final `R/M = 3/20`
    - `(2, 3, 3, 5)` → reste final `R/M = 2/15`
    - `(2, 5, 1, 2)` → reste final `R/M = 3/10`
    - `(1, 4, 2, 5)` → reste final `R/M = 9/20`
    - `(3, 5, 1, 4)` → reste final `R/M = 3/10`
    - `(1, 3, 2, 5)` → reste final `R/M = 2/5`
  - K ∈ {4, 5, 6, 8, 10, 12} ; V = R × K
- Contraintes : 40 ≤ M × K ≤ 300 ; sur cette liste, `1 < R < M − R < M < M + R`, ce qui garantit 4 choix entiers strictement distincts dans 100 % des tirages
- Réponse : M × K      - Unité : bouquets, km ou € selon variante
- Sous-questions : 1) « Quelle fraction du total reste-t-il après la première étape ? » 2) « Quelle fraction du total reste-t-il à la fin ? » 3) « Quelle était la quantité totale de départ ? »
- 3 mauvaises réponses plausibles :
  - Calculer seulement la quantité déjà utilisée au lieu du total → (M − R) × K
  - S'arrêter à la valeur d'une seule part (V ÷ R) → K
  - Ajouter encore le reste V au total trouvé → (M + R) × K
- Explication : « Après la 1re étape, il reste {B−A}/{B}. À la fin, il reste {D−C}/{D} de ce reste, soit {R}/{M} du total, qui valent {V}. Une part vaut {V} ÷ {R} = {K}, donc le total vaut {M} × {K} = {M×K}. »
- Exemple chiffré complet : (3, 4, 2, 5) → R/M = 3/20 ; K = 4 → V = 12 bouquets → Réponse : 80 bouquets. Mauvaises réponses : 68 ; 4 ; 92.

**P7 · Piège** (texte)
Ne confonds JAMAIS « 2/5 DU RESTE » et « 2/5 DU TOTAL » !
Contre-exemple : si on vend 3/4 le matin et 2/5 du reste l'après-midi, écrire 3/4 + 2/5 = 23/20 est FAUX (on aurait vendu plus que le total !). Il faut calculer 2/5 × 1/4 = 1/10 du total.

**P8 · Je prépare mon bilan** (texte à trous)
- « Prendre une fraction du {{reste}} revient à {{multiplier}} cette fraction par la fraction restante. » | mots à trouver : reste ; multiplier | distracteurs : total ; additionner ; diviser
  exemple dessous : « Ex. : 2/5 du reste (1/4), c'est 2/5 × 1/4 = 2/20 = 1/10 du total. »
- « Pour retrouver la quantité de départ à partir du reste final, on peut diviser la valeur restante par son {{numérateur}}, puis multiplier par son {{dénominateur}}. » | mots à trouver : numérateur ; dénominateur | distracteurs : reste ; produit ; inverse
  exemple dessous : « Ex. : si 3/20 valent 12 bouquets, on fait 12 ÷ 3 = 4, puis 4 × 20 = 80 bouquets. »

**P9 · Bilan** (à recopier)
« Titre : Problèmes de Brevet — fraction du reste. »
« ① On calcule le [[1er reste]] : 1 moins la première fraction. »
« ② « Fraction [[du reste]] » = [[multiplier]] la fraction par le 1er reste. »
« ③ On trouve la fraction du [[reste final]] (ou on multiplie les parts restantes). »
« ④ On divise la quantité restante par le numérateur, puis on multiplie par le dénominateur. »
« Ex. : 3/20 valent 12 → 12 ÷ 3 = [[4]], puis 4 × 20 = [[80]]. »

**P10 · Je vérifie** (quiz)
1) « On lit 1/3 d'un livre lundi, puis 3/4 du reste mardi. Quelle fraction du livre a-t-on lue mardi ? » | ✔ 1/2 ; 3/4 ; 1/4 ; 13/12 | « Il restait 2/3 lundi, donc mardi on lit 3/4 × 2/3 = 6/12 = 1/2 du livre. »
2) « Dans le même problème, quelle fraction du livre reste-t-il à lire mercredi ? » | ✔ 1/6 ; 1/4 ; 1/3 ; 5/6 | « Il reste 1/4 des 2/3, soit 1/4 × 2/3 = 2/12 = 1/6 du livre. »
3) « Si les 2/15 d'un trajet représentent 14 km, quelle est la longueur totale du trajet ? » | ✔ 105 km ; 28 km ; 7 km ; 91 km | « Une part vaut 14 ÷ 2 = 7 km, donc les 15 parts valent 15 × 7 = 105 km. »

---

## 2. Fiche mémo du chapitre « Les fractions » (1 ligne par leçon)

*Affichée progressivement dans TikiMaths : chaque ligne se débloque uniquement lorsque l'élève a terminé la leçon correspondante.*

- **`f1` (6e)** — La fraction $a/b$ ($b \neq 0$) est le quotient exact de $a \div b$, donc $b \times (a/b) = a$.
- **`f1b` (6e)** — Sur une demi-droite graduée, le dénominateur donne le nombre d'intervalles par unité et le numérateur le nombre de pas depuis 0.
- **`f2` (6e)** — On obtient une fraction égale en multipliant ou en divisant en haut et en bas par un même nombre non nul.
- **`f3` (6e)** — La division euclidienne de $a$ par $b$ donne le nombre mixte (quotient + reste/$b$) et l'encadrement entre deux entiers consécutifs.
- **`f4` (6e)** — Calculer une fraction d'un nombre revient à multiplier la fraction par ce nombre (en divisant d'abord par le dénominateur quand ça tombe juste).
- **`f5` (6e)** — Trois réflexes pour comparer : même dénominateur, même numérateur (ordre inversé), ou comparaison à 1.
- **`f6` (6e)** — Pour additionner ou soustraire quand un dénominateur est multiple de l'autre, on met au même dénominateur et on calcule uniquement les numérateurs.
- **`f7` (5e)** — Pour additionner ou soustraire deux fractions quelconques, on cherche le plus petit multiple commun aux deux dénominateurs.
- **`f8` (5e)** — Pour comparer deux fractions quelconques, on teste le repère 0,5 (la moitié) ou on les met au même dénominateur.
- **`f9` (5e)** — Dans un problème de parts, la fraction restante vaut $1$ moins la somme des parts prises, et un schéma en barre aide à retrouver le total.
- **`f10` (4e)** — Un nombre rationnel suit la règle des signes du quotient : nombre pair de signes moins → positif, nombre impair → négatif.
- **`f11` (4e)** — Deux fractions $a/b$ et $c/d$ ($b \neq 0, d \neq 0$) sont égales si et seulement si leurs produits en croix sont égaux ($a \times d = b \times c$).
- **`f12` (4e)** — Pour multiplier deux fractions, on règle le signe, on simplifie avant de calculer, puis on multiplie en haut et en bas.
- **`f13` (4e)** — Deux nombres sont inverses si leur produit vaut 1 : ils ont le même signe, et 0 n'a pas d'inverse.
- **`f14` (4e)** — Diviser par une fraction non nulle revient à multiplier par son inverse (on inverse toujours la deuxième fraction).
- **`f15` (4e)** — Dans un enchaînement d'opérations sur les fractions : parenthèses d'abord, puis multiplications/divisions, puis additions/soustractions.
- **`f16` (3e)** — Une fraction est irréductible quand son numérateur et son dénominateur n'ont que 1 comme diviseur commun positif (simplifications ou facteurs premiers).
- **`f17` (3e)** — « Fraction du reste » signifie multiplier la fraction par ce qui reste après la première étape, puis remonter au total.

---

## 3. Évaluation de fin de chapitre — 10 modèles générateurs

*Chaque modèle correspond à un type de question tiré aléatoirement, couvrant les 4 niveaux (6e → 3e).*

### Modèle 1 — Quotient et demi-droite graduée (`f1`, `f1b` — 6e)
- Énoncé type : « Complète l'égalité par la fraction exacte : {B} × … = {A}. »
- Variables : A ∈ {2, 3, 4, 5, 7, 8} ; B ∈ {3, 6, 7, 9, 11}
- Contraintes : A ≠ B ; PGCD(A, B) = 1
- Réponse : A/B      - Unité : aucune
- 3 mauvaises réponses plausibles : B/A ; A/(A + B) ; |B − A|
- Explication : « Le quotient exact de {A} par {B} est {A}/{B}, car {B} × {A}/{B} = {A}. »
- Exemple chiffré complet : 7 × … = 4 → Réponse : 4/7 (pièges : 7/4 ; 4/11 ; 3).

### Modèle 2 — Nombre mixte et encadrement (`f3` — 6e)
- Énoncé type : « Écris {A}/{B} sous forme d'un entier plus une fraction inférieure à 1. »
- Variables : B ∈ {3, 4, 5, 6, 7} ; Q ∈ {2, 3, 4, 5} ; R ∈ {1, …, B − 1} ; A = B × Q + R
- Contraintes : 0 < R < B ; R ≠ Q
- Réponse : Q + R/B      - Unité : aucune
- 3 mauvaises réponses plausibles : R + Q/B ; Q + A/B ; (Q + 1) + R/B
- Explication : « Comme {A} = {B} × {Q} + {R}, on a {A}/{B} = {Q} + {R}/{B}. »
- Exemple chiffré complet : 23/5 → Réponse : 4 + 3/5 (pièges : 3 + 4/5 ; 4 + 23/5 ; 5 + 3/5).

### Modèle 3 — Fraction d'un nombre (`f4` — 6e)
- Énoncé type : « Calcule {A}/{B} de {N} €. »
- Variables : B ∈ {4, 5, 6, 7, 8} ; A ∈ {2, 3, 4, 5} ; K ∈ {4, 5, 6, 8, 9, 10} ; N = B × K
- Contraintes : A < B ; PGCD(A, B) = 1
- Réponse : A × K      - Unité : €
- 3 mauvaises réponses plausibles : K ; (A + 1) × K ; K + A
- Explication : « On calcule {N} ÷ {B} = {K}, puis {A} × {K} = {A×K} €. »
- Exemple chiffré complet : 3/5 de 40 € → Réponse : 24 € (pièges : 8 ; 32 ; 11).

### Modèle 4 — Addition/soustraction de dénominateurs quelconques (`f6`, `f7` — 5e)
- Énoncé type : « Calcule : {A}/{B} + {C}/{D}. »
- Variables : (B, D) ∈ {(3, 4), (3, 5), (4, 5), (5, 6), (4, 6), (6, 8), (8, 12)} ; M = PPCM(B, D) ; KB = M ÷ B ; KD = M ÷ D ; A ∈ {1, …, B − 1} ; C ∈ {1, …, D − 1}
- Contraintes : PGCD(A, B) = 1 ; PGCD(C, D) = 1 ; PGCD(A×KB + C×KD, M) = 1 ; (A + C) × M ≠ (A×KB + C) × (B + D)
- Réponse : (A × KB + C × KD)/M      - Unité : aucune
- 3 mauvaises réponses plausibles : (A + C)/(B + D) ; (A + C)/M ; (A × KB + C)/M
- Explication : « Sur le dénominateur commun {M}, on obtient {A×KB}/{M} + {C×KD}/{M} = {A×KB+C×KD}/{M}. »
- Exemple chiffré complet : 3/8 + 5/6 → Réponse : 29/24 (pièges : 8/14 ; 8/24 ; 14/24).

### Modèle 5 — Comparer deux fractions (`f5`, `f8` — 5e)
- Énoncé type : « Quelle comparaison est vraie entre {A}/{B} et {C}/{D} ? »
- Variables : (B, D) ∈ {(4, 6), (5, 6), (6, 8), (8, 12), (9, 12)} ; M = PPCM(B, D) ; KB = M ÷ B ; KD = M ÷ D ; A ∈ {1, …, B − 1} ; C ∈ {1, …, D − 1}
- Contraintes : PGCD(A, B) = 1 ; PGCD(C, D) = 1 ; A × KB ≠ C × KD ; (A − C) × (A×KB − C×KD) < 0 (le piège de comparer les numérateurs seuls échoue)
- Réponse : comparaison vraie (« {A}/{B} > {C}/{D} » ou « {A}/{B} < {C}/{D} »)      - Unité : aucune
- 3 mauvaises réponses plausibles : comparaison inversée ; « {A}/{B} = {C}/{D} » ; « Les deux fractions dépassent 1 »
- Explication : « Sur {M}, on a {A}/{B} = {A×KB}/{M} et {C}/{D} = {C×KD}/{M}, ce qui permet de comparer les numérateurs. »
- Exemple chiffré complet : 5/8 et 7/12 → Réponse : « 5/8 > 7/12 ».

### Modèle 6 — Signe et produits en croix (`f10`, `f11` — 4e)
- Énoncé type : « Quelle écriture simplifiée est égale à {EXPR} ? »
- Variables : A ∈ {2, 3, 5, 7} ; B ∈ {3, 4, 5, 7, 8} ; EXPR ∈ {`(−A)/(−B)`, `A/(−B)`, `−((−A)/(−B))`, `−(A/(−B))`}
- Contraintes : A ≠ B ; PGCD(A, B) = 1
- Réponse : `A/B` (si nombre pair de « − ») ou `−A/B` (si nombre impair)      - Unité : aucune
- 3 mauvaises réponses plausibles : opposé de la réponse ; `B/A` ; `−B/A`
- Explication : « On compte le nombre total de signes moins : pair donne un quotient positif, impair donne un quotient négatif. »
- Exemple chiffré complet : −((−3)/(−5)) → Réponse : −3/5 (pièges : 3/5 ; 5/3 ; −5/3).

### Modèle 7 — Multiplier deux fractions en simplifiant (`f12` — 4e)
- Énoncé type : « Calcule et simplifie : ({S1}{N1})/{D1} × ({S2}{N2})/{D2}. »
- Variables : u, v ∈ {1, 2, 3, 5} ; x, y ∈ {2, 3, 5, 7} ; k ∈ {2, 3, 5, 7} ; N1 = u × k ; D1 = x ; N2 = v ; D2 = y × k ; S1, S2 ∈ {+, −} ; S = signe(S1 × S2)
- Contraintes : PGCD(u×v, x×y) = 1 ; PGCD(N1, D1) = 1 ; PGCD(N2, D2) = 1 ; S1 = − ou S2 = −
- Réponse : S × (u × v)/(x × y)      - Unité : aucune
- 3 mauvaises réponses plausibles : −S × (u × v)/(x × y) ; S × (u × v × k)/(x × y) ; S × (u × v)/(x × y × k)
- Explication : « On règle le signe, on simplifie par {k} avant de calculer, puis on multiplie en haut et en bas. »
- Exemple chiffré complet : (−6)/5 × 2/9 (k = 3) → Réponse : −4/15 (pièges : 4/15 ; −4/5 ; −4/45).

### Modèle 8 — Inverse et division de fractions (`f13`, `f14` — 4e)
- Énoncé type : « Calcule et simplifie : {A}/{B} ÷ (−{C}/{D}). »
- Variables : A, B, C, D ∈ {2, 3, 4, 5, 6, 7, 8, 9}
- Contraintes : PGCD(A, B) = 1 ; PGCD(C, D) = 1 ; A ≠ B ; C ≠ D ; A × D ≠ B × C ; A × C ≠ B × D
- Réponse : forme simplifiée de −(A × D)/(B × C)      - Unité : aucune
- 3 mauvaises réponses plausibles : forme simplifiée de (A × D)/(B × C) ; forme simplifiée de −(A × C)/(B × D) ; forme simplifiée de −(B × C)/(A × D)
- Explication : « Diviser par −{C}/{D} revient à multiplier par son inverse −{D}/{C}. »
- Exemple chiffré complet : 5/6 ÷ (−10/9) → Réponse : −3/4 (pièges : 3/4 ; −25/27 ; −4/3).

### Modèle 9 — Enchaînement d'opérations et fraction irréductible (`f15`, `f16` — 4e/3e)
- Énoncé type : « Calcule et écris sous forme irréductible : {A}/{B} − {C}/{B} × {D}/{E}. »
- Variables : B ∈ {3, 4, 5} ; E ∈ {2, 3, 5} ; D ∈ {2, 3, 4} ; A ∈ {3, 5, 7} ; C ∈ {1, 2, 3}
- Contraintes : D ≠ E ; PGCD(A, B) = 1 ; PGCD(C, B) = 1 ; PGCD(D, E) = 1 ; A > C ; A × E > C × D ; A × |E − D| ≠ 2 × C × D ; A × (E − 1) ≠ 2 × C × D
- Réponse : forme irréductible de (A × E − C × D)/(B × E)      - Unité : aucune
- 3 mauvaises réponses plausibles : forme irréductible de ((A − C) × D)/(B × E) ; forme irréductible de (A × E + C × D)/(B × E) ; forme irréductible de (A − C × D)/(B × E)
- Explication : « La multiplication est prioritaire : on calcule d'abord {C}/{B} × {D}/{E}, puis on met au même dénominateur et on simplifie. »
- Exemple chiffré complet : 5/4 − 3/4 × 2/3 → Réponse : 3/4 (pièges : 1/3 ; 7/4 ; −1/12).

### Modèle 10 — Problème de synthèse : fraction du reste (`f9`, `f17` — 3e)
- Énoncé type : « Un commerçant vend {A}/{B} de son stock le matin, puis {C}/{D} du reste l'après-midi. Il lui reste {V} articles le soir. Combien d'articles avait-il au départ ? »
- Variables : (A, B, C, D) ∈ {(3, 4, 2, 5), (2, 3, 3, 5), (2, 5, 1, 2), (1, 4, 2, 5), (3, 5, 1, 4)} (reste final R/M) ; K ∈ {4, 5, 6, 8, 10} ; V = R × K
- Contraintes : 40 ≤ M × K ≤ 240
- Réponse : M × K      - Unité : articles
- 3 mauvaises réponses plausibles : (M − R) × K ; K ; (M + R) × K
- Explication : « Il reste {R}/{M} du stock, soit {V} articles. Une part vaut {V} ÷ {R} = {K}, donc le stock initial vaut {M} × {K} = {M×K} articles. »
- Exemple chiffré complet : (3, 4, 2, 5), K = 4, V = 12 → Réponse : 80 articles (pièges : 68 ; 4 ; 92).

---

## 4. Quatre idées de manipulations (jeux courts sur smartphone)

1. **Le viseur gradué (`f1b`, `f3` — 6e)**
   - **Ce que l'élève manipule :** un curseur déplaçable le long d'une demi-droite graduée (de 0 à 3) et un bouton « Couper l'unité en … » (2, 3, 4, 5, 6 ou 8 intervalles).
   - **But :** placer exactement une fraction cible (ex. 7/4 ou 11/5) en choisissant d'abord la bonne graduation puis en glissant le gecko Tiki sur le bon cran.
   - **Règle de réussite :** 5 fractions placées exactement sans erreur de graduation (droit à 1 essai de correction par manche).

2. **Le découpeur de barres égales (`f2`, `f6`, `f7` — 6e/5e)**
   - **Ce que l'élève manipule :** deux barres fractionnaires superposées (ex. 3/8 et 5/6) avec un curseur de subdivision qui recoupe chaque barre en parts plus fines (×2, ×3, ×4…).
   - **But :** synchroniser la taille des cases des deux barres pour obtenir le même dénominateur commun, puis glisser les cases colorées dans une barre résultat pour lire la somme.
   - **Règle de réussite :** réussir 4 additions/soustractions en trouvant le plus petit dénominateur commun (bonus si trouvé en moins de 3 clics).

3. **Le sabre à facteurs (`f12`, `f16` — 4e/3e)**
   - **Ce que l'élève manipule :** une grande fraction (ex. 84/126) ou un produit de fractions (ex. 8/9 × 3/4) dont chaque nombre se décompose en bulles de facteurs premiers lorsqu'on tape dessus.
   - **But :** toucher par paires un même facteur premier au numérateur et au dénominateur pour les faire disparaître jusqu'à obtenir la forme irréductible.
   - **Règle de réussite :** éliminer tous les facteurs communs sans jamais supprimer un facteur seul ; 5 fractions rendues irréductibles d'affilée.

4. **Le miroir Signe & Inverse (`f10`, `f13`, `f14` — 4e)**
   - **Ce que l'élève manipule :** une carte-fraction (ex. −3/5) devant deux boutons d'action : « Opposé (±) » et « Inverse (↕) ».
   - **But :** transformer rapidement la carte selon la consigne affichée (« Trouve son inverse », « Trouve son opposé », ou « Transforme ÷ (−3/5) en × … »).
   - **Règle de réussite :** 10 bonnes transformations en 45 secondes sans confondre opposé et inverse.

---

## Corrections à l'intégration (approuvées par l'enseignant le 22/12/2026)
1. f17, piège : « écrire 3/4 + 2/5 = 23/20 est FAUX » (le calcul est juste) → « Répondre qu'on a vendu 3/4 + 2/5 = 23/20 du stock est faux : c'est plus que le total. »
2. f17, exercice : tirage (1/3 puis 2/5 du reste) limité aux totaux 45, 60, 75 et 90 (sinon quantités non entières).
3. Évaluation, modèle 5 : contrainte « piège des numérateurs » retirée (elle ne laissait que 2 questions).
4. f17 : démonstration ajoutée (calcul littéral).
5. Évaluation adaptée à la classe : 6e = modèles 1 à 3 + comparer et additionner (niveau 6e) ; 5e = modèles 1 à 5 + problèmes 5e ; 4e = modèles 1 à 9 + un problème 5e ; 3e = les 10 modèles.
6. Manipulation « Signe & Inverse » : carte de départ et carte à obtenir (au lieu d'une consigne qui donne la réponse).

Adaptations : f16, la décomposition devient deux étapes à 4 choix (numérateur, puis dénominateur) ; fiche mémo en une page par classe ; jeux à toucher (pas de glisser) ; viseur : toute graduation qui permet de placer exactement est acceptée ; chrono en option, désactivé par défaut.
Jeux (build 72) : viseur = 2 essais par fraction puis la bonne place est montrée ; découpeur = le résultat s'écrit après avoir rassemblé les cases, bonus en moins de 3 touches ; miroir = 10 transformations d'affilée (une erreur remet à 0).
Build 73 (demande de l'enseignant) : f17, la variante « randonnée » (jusqu'à 180 km le premier jour) est remplacée par des livres à ranger.
