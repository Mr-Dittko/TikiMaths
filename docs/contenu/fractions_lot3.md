# TikiMaths — Chapitre « Les fractions » — Lot 3 : Niveau 4e (f10 à f15)
> **Document de contenu pédagogique destiné à Claude Code**
> - Contenu : Leçons `f10` à `f15` (niveau 4e), version corrigée et vérifiée.
> - Contrôles effectués : 0 doublon prouvé dans les générateurs, trous non permutables, pièges formulés avec égalité complète, citations BO n° 31 du 30 juillet 2020 strictement verbatim (compléments Éduscol séparés hors guillemets), saisie en fraction prise en compte.

---

### LEÇON f10 — Signe d'une fraction (nombres rationnels)
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras déterminer le signe d'une fraction comportant des nombres négatifs et écrire son opposé.
- Programme : « Fractions, nombres rationnels (positifs et négatifs), notion d’inverse. » ; « Calculer avec des nombres relatifs, des fractions, des nombres décimaux. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Repères annuels de progression Cycle 4*, 4e : un nombre rationnel est défini comme quotient d'un entier relatif par un entier relatif non nul).
- Prérequis : `f1` (la fraction comme quotient), règle des signes pour le produit et le quotient de nombres relatifs (4e), opposé d'un nombre (5e).

**P1 · Objectif** (texte)
En 4e, une fraction peut contenir des nombres négatifs : on parle de nombre rationnel. Tu sauras trouver son signe, simplifier ses signes moins et écrire son opposé.

**P2 · Rappel** (quiz)
1) « Quel est le signe du produit (−4) × (−3) ? » | ✔ Positif ; Négatif ; Nul ; On ne peut pas savoir | « Le produit de deux nombres négatifs est positif : (−4) × (−3) = 12. »
2) « Quel est l'opposé du nombre −7 ? » | ✔ 7 ; −7 ; 1/7 ; −1/7 | « Deux nombres opposés ont une somme égale à 0 : −7 + 7 = 0. »

**P3 · Je découvre** (texte)
Une fraction est un quotient : elle suit la même règle des signes que la division de nombres relatifs.
① Un seul signe moins : (−4)/3 = 4/(−3) = −4/3 (quotient négatif).
② Deux signes moins : (−4)/(−3) = 4/3 (quotient positif).
③ Le signe moins peut se placer devant la barre de fraction : c'est l'écriture la plus simple.

**P4 · Pas à pas** (étapes)
« Simplifie l'écriture de −((−5)/(−7)). »
① On compte le nombre total de signes moins : un devant la fraction, un au numérateur et un au dénominateur.
② Il y a 3 signes moins au total.
③ Comme 3 est un nombre impair, le résultat est négatif.
④ On écrit donc : −((−5)/(−7)) = −5/7.

**P4 bis · 💡 Astuce** (texte)
Compte simplement tous les signes « − » présents (devant, en haut, en bas) :
• Nombre PAIR de signes moins (0 ou 2) → fraction POSITIVE.
• Nombre IMPAIR de signes moins (1 ou 3) → fraction NÉGATIVE.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Quelle écriture simplifiée est égale à {EXPR} ? »
  - Variante 2 (sciences) : « Dans un calcul de variation de température (en °C par heure), on obtient le quotient {EXPR}. Quelle écriture simplifiée lui est égale ? »
  - Variante 3 (jeu vidéo) : « Pour calculer un ratio de score, un programme obtient {EXPR}. Quelle écriture simplifiée lui est égale ? »
- Variables :
  - A ∈ {2, 3, 4, 5, 7} ; B ∈ {3, 4, 5, 7, 8, 9}
  - FORME tirée parmi :
    - Cas 1 (résultat −A/B) : `A/(−B)` ou `−((−A)/(−B))`
    - Cas 2 (résultat A/B) : `(−A)/(−B)` ou `−((−A)/B)` ou `−(A/(−B))`
- Contraintes : A ≠ B ; PGCD(A, B) = 1 (garantit que {A/B, −A/B, B/A, −B/A} forme toujours 4 fractions strictement distinctes)
- Réponse : `−A/B` (si Cas 1) ou `A/B` (si Cas 2)      - Unité : aucune
- Sous-questions : 1) « Combien y a-t-il de signes moins au total dans {EXPR} ? » 2) « Le résultat est-il positif ou négatif ? » 3) « Écris la fraction simplifiée. »
- 3 mauvaises réponses plausibles :
  - Erreur de signe (mauvais comptage des signes moins) → opposé de la bonne réponse (`A/B` si Cas 1, `−A/B` si Cas 2)
  - Inversion numérateur/dénominateur avec le bon signe → `−B/A` (si Cas 1) ou `B/A` (si Cas 2)
  - Inversion numérateur/dénominateur avec le mauvais signe → `B/A` (si Cas 1) ou `−B/A` (si Cas 2)
- Explication : « On compte les signes moins dans {EXPR} : un nombre pair donne un quotient positif et un nombre impair donne un quotient négatif, sans inverser la fraction. »
- Exemple chiffré complet : A = 5, B = 7, EXPR = `(−5)/(−7)` → 2 signes moins (pair) → Réponse : `5/7`. Mauvaises réponses : `−5/7` ; `7/5` ; `−7/5`.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (avec calcul littéral, pour tous entiers relatifs a et b, avec b ≠ 0).
Calculons a/b + (−a)/b = (a + (−a))/b = 0/b = 0. La somme de a/b et (−a)/b est nulle : ces deux nombres sont donc opposés. Ainsi, (−a)/b = −(a/b). De même, (−a)/(−b) = a/b d'après la règle des signes d'un quotient.

**P7 · Piège** (texte)
Un signe moins devant la barre de fraction ne s'applique PAS à la fois au numérateur ET au dénominateur !
Contre-exemple : écrire −(4/3) = (−4)/(−3) est FAUX. En effet, −(4/3) est négatif, alors que (−4)/(−3) = 4/3 est positif !

**P8 · Je prépare mon bilan** (texte à trous)
- « Un nombre {{rationnel}} est le quotient d'un entier relatif par un entier relatif non {{nul}}. » | mots à trouver : rationnel ; nul | distracteurs : entier ; négatif ; pair
  exemple dessous : « Ex. : (−4)/3 et 5/7 sont des nombres rationnels. »
- « Le quotient de deux nombres de même signe est {{positif}}, et de signes contraires est {{négatif}}. » | mots à trouver : positif ; négatif | distracteurs : nul ; entier ; opposé
  exemple dessous : « Ex. : (−4)/(−3) = 4/3 et 4/(−3) = −4/3. »
- « L'{{opposé}} de a/b est −a/b, car leur somme vaut 0. » | mots à trouver : opposé | distracteurs : inverse ; quotient ; double
  exemple dessous : « Ex. : 4/3 + (−4/3) = 0. »

**P9 · Bilan** (à recopier)
« Titre : Signe d'une fraction (nombres rationnels). »
« Un [[nombre rationnel]] est le quotient de deux entiers relatifs (dénominateur non nul). »
« ① Même signe en haut et en bas : la fraction est [[positive]]. »
« ② Signes contraires : la fraction est [[négative]]. »
« ③ On place un seul signe moins [[devant]] la barre de fraction. »
« Ex. : (−4)/(−3) = [[4/3]] ; (−4)/3 = 4/(−3) = [[−4/3]]. »

**P10 · Je vérifie** (quiz)
1) « Quelle fraction est égale à (−4)/(−9) ? » | ✔ 4/9 ; −4/9 ; 9/4 ; −9/4 | « Deux signes moins donnent un quotient positif : (−4)/(−9) = 4/9. »
2) « Quel est l'opposé de 5/8 ? » | ✔ −5/8 ; 8/5 ; −8/5 ; 5/8 | « L'opposé de 5/8 est −5/8, car 5/8 + (−5/8) = 0. »
3) « Quelle écriture est égale à −((−3)/(−5)) ? » | ✔ −3/5 ; 3/5 ; 5/3 ; −5/3 | « Il y a 3 signes moins au total (nombre impair), donc le résultat est négatif : −3/5. »

---

### LEÇON f11 — Tester une égalité (produits en croix)
- Niveau : 4e      - Facultative : oui
- Objectif : Tu sauras vérifier si deux fractions sont égales à l'aide des produits en croix.
- Programme : « Égalité de fractions (démonstration possible à partir de la définition du quotient). » ; « les règles de calcul sur les nombres relatifs et les fractions, notamment la condition d’égalité de deux fractions (si ad = bc, alors a/b = c/d et réciproquement) » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs*.
- Prérequis : `f2` (fractions égales), `f10` (signe d'une fraction).

**P1 · Objectif** (texte)
Comment savoir rapidement si 6/9 et 10/15 sont égales quand aucun dénominateur n'est multiple de l'autre ? Tu sauras tester l'égalité de deux fractions grâce aux produits en croix.

**P2 · Rappel** (quiz)
1) « Les fractions 2/3 et 10/15 sont-elles égales ? » | ✔ Oui ; Non ; Seulement si on ajoute 8 ; On ne peut pas savoir | « On multiplie 2 et 3 par 5 : 2 × 5 = 10 et 3 × 5 = 15, donc 2/3 = 10/15. »
2) « Combien vaut (−4) × (−9) ? » | ✔ 36 ; −36 ; −13 ; 13 | « Le produit de deux nombres négatifs est positif : (−4) × (−9) = 36. »

**P3 · Je découvre** (texte)
On veut savoir si 6/9 et 10/15 sont égales.
① On calcule le premier produit en diagonale : 6 × 15 = 90.
② On calcule le second produit en diagonale : 9 × 10 = 90.
③ Les deux produits en croix sont égaux (90 = 90), donc 6/9 = 10/15.
[schéma : les fractions 6/9 et 10/15 côte à côte reliées par deux flèches croisées en X : 6 vers 15 (étiquette × = 90) et 9 vers 10 (étiquette × = 90)]

**P4 · Pas à pas** (étapes)
« Les fractions 5/7 et 8/10 sont-elles égales ? »
① On calcule le premier produit en croix : 5 × 10 = 50.
② On calcule le second produit en croix : 7 × 8 = 56.
③ On compare les deux résultats : 50 ≠ 56.
④ Les produits en croix sont différents, donc 5/7 ≠ 8/10.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Les fractions {A}/{B} et {C}/{D} sont-elles égales ? »
  - Variante 2 (cuisine) : « Une recette utilise {A} verres de sucre pour {B} verres de farine, et une autre {C} verres de sucre pour {D} verres de farine. Les proportions {A}/{B} et {C}/{D} sont-elles égales ? »
  - Variante 3 (sport) : « Lors de deux matchs, Lina réussit {A} tirs sur {B} et Tom réussit {C} tirs sur {D}. Leurs proportions de réussite {A}/{B} et {C}/{D} sont-elles égales ? »
- Variables (2 cas équiprobables : ÉGAL ou INÉGAL) :
  - **Cas ÉGAL** : p ∈ {2, 3, 4, 5}, q ∈ {3, 5, 7} avec p < q et PGCD(p, q) = 1 ; m, n ∈ {2, 3, 4, 5} avec m ≠ n → A = p × m ; B = q × m ; C = p × n ; D = q × n ; P = A × D (= B × C)
  - **Cas INÉGAL** : A ∈ {2, 3, 4, 5, 7}, B ∈ {3, 4, 5, 7, 8, 9} avec A < B et PGCD(A, B) = 1 ; k ∈ {2, 3, 4, 5} → C = A + k ; D = B + k ; P1 = A × D ; P2 = B × C
- Contraintes :
  - Dans le Cas ÉGAL : p < q et m ≠ n garantissent A × C ≠ B × D et A + D ≠ B + C
  - Dans le Cas INÉGAL : A < B et k ≥ 2 garantissent P1 < P2 et A + D = B + C
  - 2 choix commencent par « Oui » et 2 choix commencent par « Non » dans les deux cas (0 doublon possible)
- Réponse :
  - Cas ÉGAL : « Oui, car {A} × {D} = {P} et {B} × {C} = {P} »
  - Cas INÉGAL : « Non, car {A} × {D} = {P1} et {B} × {C} = {P2} »
- Unité : aucune
- Sous-questions : 1) « Combien vaut le premier produit en croix {A} × {D} ? » 2) « Combien vaut le second produit en croix {B} × {C} ? » 3) « Conclus si les deux fractions sont égales. »
- 3 mauvaises réponses plausibles :
  - **Si Cas ÉGAL** :
    - Erreur d'addition en croix → « Oui, car {A} + {D} = {B} + {C} »
    - Multiplication horizontale au lieu de diagonale → « Non, car {A} × {C} = {A×C} et {B} × {D} = {B×D} »
    - Croire que des dénominateurs différents empêchent l'égalité → « Non, car les deux fractions n'ont pas le même dénominateur »
  - **Si Cas INÉGAL** :
    - Croire qu'ajouter un même nombre en haut et en bas conserve la fraction → « Oui, car on a ajouté {k} au numérateur et au dénominateur »
    - Fausse égalité des produits en croix → « Oui, car {A} × {D} et {B} × {C} valent tous les deux {P1} »
    - Erreur de méthode (addition en croix fausse) → « Non, car {A} + {D} ≠ {B} + {C} »
- Explication : « On compare les produits en croix {A} × {D} et {B} × {C}. Deux fractions sont égales si et seulement si leurs produits en croix sont égaux. »
- Exemple chiffré complet (ÉGAL) : p = 2, q = 3, m = 3, n = 5 → 6/9 et 10/15 → Réponse : « Oui, car 6 × 15 = 90 et 9 × 10 = 90 ». Mauvaises réponses : « Oui, car 6 + 15 = 9 + 10 » ; « Non, car 6 × 10 = 60 et 9 × 15 = 135 » ; « Non, car les deux fractions n'ont pas le même dénominateur ».
- Exemple chiffré complet (INÉGAL) : A = 5, B = 7, k = 3 → 5/7 et 8/10 → Réponse : « Non, car 5 × 10 = 50 et 7 × 8 = 56 ». Mauvaises réponses : « Oui, car on a ajouté 3 au numérateur et au dénominateur » ; « Oui, car 5 × 10 et 7 × 8 valent tous les deux 50 » ; « Non, car 5 + 10 ≠ 7 + 8 ».

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (calcul littéral et définition du quotient, avec b ≠ 0 et d ≠ 0).
• Si a/b = c/d, on multiplie les deux membres par b × d : (a/b) × b × d = (c/d) × b × d. Par définition du quotient, (a/b) × b = a et (c/d) × d = c, donc a × d = c × b.
• Réciproquement, si a × d = b × c, on divise les deux membres par b × d (non nul) : a/b = c/d.

**P7 · Piège** (texte)
Attention à bien multiplier en DIAGONALE, et jamais en ligne !
Contre-exemple : pour 2/3 et 4/6 (qui sont égales), en diagonale on trouve 2 × 6 = 12 et 3 × 4 = 12 (égaux). En ligne, 2 × 4 = 8 et 3 × 6 = 18 sont différents : ce calcul ne teste pas l'égalité !

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour tester si a/b = c/d (avec b ≠ 0 et d ≠ 0), on compare les {{produits}} en croix a × d et b × c. » | mots à trouver : produits | distracteurs : sommes ; quotients ; différences
  exemple dessous : « Ex. : pour 6/9 et 10/15, on calcule 6 × 15 = 90 et 9 × 10 = 90. »
- « Si a × d = b × c, alors les deux fractions sont {{égales}}. » | mots à trouver : égales | distracteurs : inverses ; opposées ; positives
  exemple dessous : « Ex. : 90 = 90, donc 6/9 = 10/15. »
- « Si a × d ≠ b × c, alors les deux fractions sont {{différentes}}. » | mots à trouver : différentes | distracteurs : égales ; inverses ; nulles
  exemple dessous : « Ex. : 5 × 10 = 50 et 7 × 8 = 56 (50 ≠ 56), donc 5/7 ≠ 8/10. »

**P9 · Bilan** (à recopier)
« Titre : Tester une égalité (produits en croix). »
« Pour deux fractions a/b et c/d (avec [[b ≠ 0]] et [[d ≠ 0]]) : »
« ① On calcule les deux [[produits en croix]] : a × d et b × c. »
« ② Les fractions sont [[égales]] si et seulement si [[a × d = b × c]]. »
« Ex. : 6/9 et 10/15 → 6 × 15 = [[90]] et 9 × 10 = [[90]], donc 6/9 = 10/15. »
« Ex. : 5/7 et 8/10 → 5 × 10 = [[50]] ≠ 7 × 8 = [[56]], donc 5/7 ≠ 8/10. »

**P10 · Je vérifie** (quiz)
1) « Les fractions 4/6 et 10/15 sont-elles égales ? » | ✔ Oui, car 4 × 15 = 60 et 6 × 10 = 60 ; Non, car 4 × 10 = 40 et 6 × 15 = 90 ; Non, car 6 ≠ 15 ; Oui, car 4 + 15 = 6 + 10 | « Les deux produits en croix valent tous les deux 60, donc 4/6 = 10/15. »
2) « Les fractions (−4)/6 et 6/(−9) sont-elles égales ? » | ✔ Oui, car (−4) × (−9) = 36 et 6 × 6 = 36 ; Non, car les signes moins ne sont pas au même endroit ; Non, car (−4) × 6 = −24 et 6 × (−9) = −54 ; Oui, car −4 + (−9) = −13 | « Les deux produits en croix valent 36, donc les deux fractions sont égales. »
3) « Les fractions 3/4 et 5/6 sont-elles égales ? » | ✔ Non, car 3 × 6 = 18 et 4 × 5 = 20 ; Oui, car on a ajouté 2 en haut et en bas ; Oui, car 3 × 6 = 20 et 4 × 5 = 20 ; Non, car 3 + 6 ≠ 4 + 5 | « Les produits en croix 18 et 20 sont différents, donc 3/4 ≠ 5/6. »

---

### LEÇON f12 — Multiplier deux fractions
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras multiplier deux fractions en simplifiant avant de calculer, et calculer la fraction d'une fraction.
- Programme : « Somme, différence, produit, quotient de nombres décimaux, de deux nombres rationnels. » ; « Il est attendu de démontrer au moins une propriété du calcul fractionnaire en utilisant le calcul littéral et la définition du quotient. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Attendus de fin d'année 4e*, exemples 5/2 × (−7)/3 et (−3)/7 × 14/(−5)).
- Prérequis : `f2` (simplification), `f4` (fraction d'un nombre), `f10` (signe d'une fraction).

**P1 · Objectif** (texte)
Pour multiplier deux fractions, pas besoin de dénominateur commun ! Tu sauras multiplier deux fractions (positives ou négatives), simplifier avant de calculer et prendre la fraction d'une fraction.

**P2 · Rappel** (quiz)
1) « Combien vaut 3 × 2/5 ? » | ✔ 6/5 ; 6/15 ; 5/5 ; 2/15 | « On multiplie seulement le numérateur par 3 : 3 × 2 = 6, donc 6/5. »
2) « Quel est le signe du produit (−5) × (−2) ? » | ✔ Positif ; Négatif ; Nul ; On ne peut pas savoir | « Le produit de deux nombres négatifs est positif : (−5) × (−2) = 10. »

**P3 · Je découvre** (texte)
On veut calculer 2/3 × 4/5 (c'est aussi « les 2/3 de 4/5 »).
① On multiplie les numérateurs entre eux : 2 × 4 = 8.
② On multiplie les dénominateurs entre eux : 3 × 5 = 15.
③ On obtient : 2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15.
[schéma : un carré unité coupé en 5 colonnes (4 colonnes colorées en bleu pour 4/5) puis coupé en 3 lignes (2 lignes hachurées en vert pour prendre 2/3 des 4/5) : 8 petites cases sur 15 sont doublement colorées]

**P4 · Pas à pas (simplifier AVANT de calculer)** (étapes)
« Calcule (−3)/7 × 14/(−5). »
① On règle le signe en premier : deux signes moins donnent un produit positif → 3/7 × 14/5.
② On écrit sur une seule barre sans calculer tout de suite : (3 × 14)/(7 × 5).
③ On décompose 14 = 2 × 7 et on simplifie par 7 en haut et en bas : (3 × 2 × 7)/(7 × 5) = (3 × 2)/5.
④ On termine le calcul : (3 × 2)/5 = 6/5.

**P4 bis · 💡 Astuce** (texte)
Simplifie TOUJOURS avant de multiplier !
Ex. : pour 8/9 × 3/4, écris (2 × 4 × 3)/(3 × 3 × 4) et barre 4 et 3 en haut et en bas : tu trouves 2/3 de tête, sans jamais passer par 24/36 !

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct, signes quelconques) : « Calcule et simplifie : ({S1}{N1})/{D1} × ({S2}{N2})/{D2}. »
  - Variante 2 (cuisine, positif uniquement, N1 < D1 et N2 < D2) : « Il reste {N2}/{D2} d'une tablette de chocolat. Léa mange les {N1}/{D1} de ce reste. Quelle fraction de la tablette entière a-t-elle mangée ? »
  - Variante 3 (nature, positif uniquement, N1 < D1 et N2 < D2) : « Dans un parc, la forêt couvre {N2}/{D2} du terrain, et {N1}/{D1} de cette forêt est composée de chênes. Quelle fraction du parc représentent les chênes ? »
- Variables :
  - u, v ∈ {1, 2, 3, 5, 7} ; x, y ∈ {2, 3, 5, 7} ; k ∈ {2, 3, 4, 5, 7}
  - Choix de la diagonale simplifiable :
    - Diagonale 1 : N1 = u × k ; D1 = x ; N2 = v ; D2 = y × k
    - Diagonale 2 : N1 = u ; D1 = x × k ; N2 = v × k ; D2 = y
  - Signes S1, S2 ∈ {+, −} (pour Variantes 2 et 3 : S1 = + et S2 = +) ; S = signe de S1 × S2
- Contraintes :
  - PGCD(u × v, x × y) = 1 ; PGCD(N1, D1) = 1 ; PGCD(N2, D2) = 1 (chaque fraction de départ est déjà simplifiée, seul le facteur k se simplifie en diagonale)
  - Pour Variantes 2 et 3 : N1 < D1 et N2 < D2
  - Les 4 fractions simplifiées (réponse + 3 pièges) sont deux à deux distinctes
- Réponse : S × (u × v)/(x × y)      - Unité : aucune
- Sous-questions : 1) « Quel est le signe du produit ? » 2) « Par quel nombre peut-on simplifier en diagonale avant de multiplier ? » 3) « Quel est le produit simplifié ? »
- 3 mauvaises réponses plausibles :
  - Oubli de diviser le numérateur par k lors de la simplification → forme simplifiée de S × (u × v × k)/(x × y)
  - Oubli de diviser le dénominateur par k lors de la simplification → forme simplifiée de S × (u × v)/(x × y × k)
  - Si S1 = − ou S2 = − : erreur de signe → −S × (u × v)/(x × y)
  - Si S1 = + et S2 = + : multiplication en croix au lieu de ligne → forme simplifiée de (N1 × D2)/(D1 × N2)
- Explication : « On détermine le signe, on simplifie par {k} en haut et en bas avant de multiplier, puis on multiplie les numérateurs entre eux et les dénominateurs entre eux. »
- Exemple chiffré complet (contexte positif, Diagonale 1) : u = 1, v = 2, x = 5, y = 3, k = 3 → 3/5 × 2/9 → simplification par 3 → Réponse : 2/15. Mauvaises réponses : 2/5 ; 2/45 ; 27/10.
- Exemple chiffré complet (relatifs, Diagonale 2) : u = 3, v = 1, x = 2, y = 5, k = 7, S1 = −, S2 = − → (−3)/14 × 7/(−5) → simplification par 7 → Réponse : 3/10. Mauvaises réponses : 21/10 ; 3/70 ; −3/10.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (calcul littéral et définition du quotient, pour tous relatifs a, b, c, d avec b ≠ 0 et d ≠ 0).
Par définition du quotient, b × (a/b) = a et d × (c/d) = c.
On multiplie ces deux égalités membre à membre : (b × d) × (a/b × c/d) = a × c.
Or, par définition du quotient de a × c par b × d, le nombre qui multiplié par b × d donne a × c est (a × c)/(b × d).
Donc : a/b × c/d = (a × c)/(b × d).

**P7 · Piège** (texte)
Ne cherche PAS de dénominateur commun pour multiplier deux fractions, et multiplie bien les dénominateurs entre eux !
Contre-exemple : écrire 2/3 × 4/3 = 8/3 est FAUX. On multiplie aussi les dénominateurs : 2/3 × 4/3 = (2 × 4)/(3 × 3) = 8/9.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour multiplier deux fractions, on multiplie les {{numérateurs}} entre eux en haut, et les {{dénominateurs}} entre eux en bas. » | mots à trouver : numérateurs ; dénominateurs | distracteurs : signes ; opposés ; multiples
  exemple dessous : « Ex. : 2/3 × 4/5 = (2 × 4)/(3 × 5) = 8/15. »
- « Avant de calculer le produit, on cherche à {{simplifier}} un facteur commun en haut et en bas. » | mots à trouver : simplifier | distracteurs : additionner ; inverser ; encadrer
  exemple dessous : « Ex. : 3/7 × 14/5 = (3 × 2 × 7)/(7 × 5) = 6/5. »
- « Prendre la fraction d'une fraction revient à {{multiplier}} les deux fractions entre elles. » | mots à trouver : multiplier | distracteurs : additionner ; diviser ; soustraire
  exemple dessous : « Ex. : prendre 2/3 de 4/5, c'est calculer 2/3 × 4/5 = 8/15. »

**P9 · Bilan** (à recopier)
« Titre : Multiplier deux fractions. »
« ① On détermine d'abord le [[signe]] du produit. »
« ② On [[multiplie]] les numérateurs entre eux et les dénominateurs entre eux. »
« ③ On [[simplifie]] avant de calculer dès que c'est possible. »
« ④ Prendre la fraction d'une fraction, c'est [[multiplier]] les deux fractions. »
« Ex. : (−3)/7 × 14/(−5) = (3 × 2 × 7)/(7 × 5) = [[6/5]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut (−5)/2 × 7/3 ? » | ✔ −35/6 ; 35/6 ; −15/14 ; −35/5 | « Un seul signe moins donne un résultat négatif, puis 5 × 7 = 35 et 2 × 3 = 6. »
2) « Combien vaut 8/9 × 3/4 sous forme simplifiée ? » | ✔ 2/3 ; 32/27 ; 11/13 ; 2/9 | « On simplifie par 4 et par 3 avant de calculer : (2 × 4 × 3)/(3 × 3 × 4) = 2/3. »
3) « Léa boit les 3/4 de la moitié d'une bouteille de jus. Quelle fraction de la bouteille entière a-t-elle bue ? » | ✔ 3/8 ; 3/2 ; 5/4 ; 1/4 | « Prendre 3/4 de 1/2 revient à multiplier : 3/4 × 1/2 = 3/8. »

---

### LEÇON f13 — L'inverse d'un nombre ou d'une fraction
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras trouver l'inverse d'un nombre non nul ou d'une fraction sans le confondre avec son opposé.
- Programme : « Fractions, nombres rationnels (positifs et négatifs), notion d’inverse. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Repères annuels de progression Cycle 4*, 4e : la notion d'inverse est introduite ; *Attendus de fin d'année 4e* : il utilise l'inverse pour calculer).
- Prérequis : `f10` (signe d'une fraction), `f12` (multiplier deux fractions).

**P1 · Objectif** (texte)
Pour apprendre à diviser par une fraction, tu as besoin d'un outil clé : l'inverse. Tu sauras trouver l'inverse de n'importe quel nombre non nul, sans jamais le confondre avec son opposé.

**P2 · Rappel** (quiz)
1) « Combien vaut 5 × 1/5 ? » | ✔ 1 ; 0 ; 5 ; 25 | « Multiplier 1/5 par 5 donne 5/5, qui est égal à 1. »
2) « Quel est le signe du produit (−3/4) × (−4/3) ? » | ✔ Positif ; Négatif ; Nul ; On ne peut pas savoir | « Le produit de deux nombres négatifs est positif : (−3/4) × (−4/3) = 12/12 = 1. »

**P3 · Je découvre** (texte)
Deux nombres sont INVERSES l'un de l'autre lorsque leur PRODUIT est égal à 1.
① L'inverse de 5 est 1/5 (soit 0,2), car 5 × 1/5 = 1.
② L'inverse de 3/4 est 4/3, car 3/4 × 4/3 = 12/12 = 1.
③ L'inverse de −3/4 est −4/3 : un nombre et son inverse ont TOUJOURS le même signe !

**P4 · Pas à pas** (étapes)
« Trouve l'inverse de −7, puis l'inverse de 0,25. »
① Pour −7 : on garde le signe moins et on écrit 1 sur 7 → l'inverse de −7 est −1/7 (car (−7) × (−1/7) = 1).
② Pour 0,25 : on l'écrit d'abord en fraction → 0,25 = 1/4.
③ On inverse le numérateur et le dénominateur → 4/1 = 4.
④ On vérifie : 0,25 × 4 = 1. L'inverse de 0,25 est donc 4.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct, Mode 1 fraction) : « Quel est l'inverse de la fraction {S}{A}/{B} ? »
  - Variante 2 (calcul direct, Mode 2 entier) : « Quel est l'inverse du nombre {S}{N} ? »
  - Variante 3 (vérification de produit, Mode 1 ou 2) : « Par quel nombre faut-il multiplier {X} pour obtenir 1 ? »
- Variables (2 modes équiprobables) :
  - **Mode 1 (fraction)** : A ∈ {2, 3, 4, 5, 7, 8, 9} ; B ∈ {2, 3, 4, 5, 7, 8, 9} ; S ∈ {+, −} ; X = S × A/B
  - **Mode 2 (entier)** : N ∈ {2, 3, 4, 5, 6, 7, 8, 9} ; S ∈ {+, −} ; X = S × N
- Contraintes :
  - Mode 1 : PGCD(A, B) = 1 et A ≠ B (garantit que B/A, −A/B, −B/A et 1/B sont 4 valeurs strictement distinctes dans 100 % des cas)
  - Mode 2 : N ∈ {2, …, 9} garantit que 1/N, −N, −1/N et 0,{N} sont 4 valeurs strictement distinctes dans 100 % des cas (car N² ≠ 10 pour tout entier N)
- Réponse :
  - Mode 1 : S × B/A
  - Mode 2 : S × 1/N
- Unité : aucune
- Sous-questions : 1) « L'inverse de {X} est-il positif ou négatif ? » 2) « Quelle fraction multipliée par {X} donne 1 ? »
- 3 mauvaises réponses plausibles :
  - **Si Mode 1** :
    - Confondre inverse et opposé → −S × A/B
    - Changer le signe en plus d'inverser → −S × B/A
    - Mettre 1 au numérateur en gardant le dénominateur B → S × 1/B
  - **Si Mode 2** :
    - Confondre inverse et opposé → −S × N
    - Changer le signe en prenant l'inverse → −S × 1/N
    - Piège décimal classique (écrire 0,{N} pour l'inverse de N) → S × 0,{N}
- Explication : « Deux nombres inverses ont le même signe et leur produit vaut 1. L'inverse de {X} est donc {REPONSE}. »
- Exemple chiffré complet (Mode 1) : A = 5, B = 8, S = − → inverse de −5/8 → Réponse : −8/5. Mauvaises réponses : 5/8 ; 8/5 ; −1/8.
- Exemple chiffré complet (Mode 2) : N = 4, S = − → inverse de −4 → Réponse : −1/4. Mauvaises réponses : 4 ; 1/4 ; −0,4.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (calcul littéral, pour tous nombres relatifs a ≠ 0 et b ≠ 0).
Calculons le produit de a/b par b/a : (a/b) × (b/a) = (a × b)/(b × a) = (a × b)/(a × b) = 1 (car a × b ≠ 0).
Comme leur produit vaut 1, l'inverse de la fraction a/b est bien la fraction b/a.

**P7 · Piège** (texte)
Deux pièges à éviter absolument :
① Ne confonds pas OPPOSÉ (somme égale à 0) et INVERSE (produit égal à 1) ! Contre-exemple : l'opposé de 5 est −5 (5 + (−5) = 0), alors que l'inverse de 5 est 1/5 (5 × 1/5 = 1).
② Le nombre 0 n'a PAS d'inverse : aucun nombre multiplié par 0 ne peut donner 1 !

**P8 · Je prépare mon bilan** (texte à trous)
- « Deux nombres sont inverses l'un de l'autre lorsque leur {{produit}} est égal à {{1}}. » | mots à trouver : produit ; 1 | distracteurs : somme ; 0 ; quotient
  exemple dessous : « Ex. : 5 × 1/5 = 1, donc 5 et 1/5 sont inverses. »
- « Un nombre non nul et son inverse ont toujours le même {{signe}}. » | mots à trouver : signe | distracteurs : dénominateur ; chiffre ; opposé
  exemple dessous : « Ex. : l'inverse de −3/4 est −4/3 (tous deux négatifs). »
- « Le nombre {{0}} est le seul nombre qui n'a pas d'inverse. » | mots à trouver : 0 | distracteurs : 1 ; −1 ; 10
  exemple dessous : « Ex. : 0 × b = 0, jamais égal à 1. »

**P9 · Bilan** (à recopier)
« Titre : L'inverse d'un nombre ou d'une fraction. »
« ① Deux nombres sont [[inverses]] si leur [[produit]] vaut [[1]]. »
« ② L'inverse de a (non nul) est [[1/a]]. »
« ③ L'inverse de a/b (a ≠ 0, b ≠ 0) est [[b/a]]. »
« ④ Un nombre et son inverse ont le [[même signe]]. Le nombre [[0]] n'a pas d'inverse. »
« Ex. : inverse de −5 → [[−1/5]] ; inverse de −3/4 → [[−4/3]]. »

**P10 · Je vérifie** (quiz)
1) « Quel est l'inverse de −3/7 ? » | ✔ −7/3 ; 3/7 ; 7/3 ; −1/7 | « On garde le signe moins et on échange numérateur et dénominateur : (−3/7) × (−7/3) = 1. »
2) « Quel est l'inverse de 0,5 ? » | ✔ 2 ; −0,5 ; 1/2 ; −2 | « Comme 0,5 = 1/2, son inverse est 2, car 0,5 × 2 = 1. »
3) « Quelle affirmation est vraie pour le nombre 4 ? » | ✔ Son inverse est 1/4 et son opposé est −4 ; Son inverse est −4 et son opposé est 1/4 ; Son inverse est 0,4 et son opposé est −4 ; Son inverse est −1/4 et son opposé est −4 | « On a 4 × 1/4 = 1 (inverse) et 4 + (−4) = 0 (opposé). »

---

### LEÇON f14 — Diviser par une fraction
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras diviser par une fraction (ou par un entier) en multipliant par son inverse.
- Programme : « Somme, différence, produit, quotient de nombres décimaux, de deux nombres rationnels. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Repères annuels de progression Cycle 4*, 4e : les opérations entre fractions sont étendues à la multiplication et à la division ; *Attendus de fin d'année 4e*, exemple 5/9 ÷ 1/2).
- Prérequis : `f12` (multiplier deux fractions), `f13` (inverse d'un nombre ou d'une fraction).

**P1 · Objectif** (texte)
Diviser par une fraction est tout simple si tu connais l'inverse : on transforme la division en multiplication ! Tu sauras diviser deux fractions et diviser une fraction par un entier.

**P2 · Rappel** (quiz)
1) « Quel est l'inverse de 2/3 ? » | ✔ 3/2 ; −2/3 ; −3/2 ; 1/3 | « On échange numérateur et dénominateur en gardant le signe : 2/3 × 3/2 = 1. »
2) « Combien vaut 5/6 × 9/10 sous forme simplifiée ? » | ✔ 3/4 ; 15/12 ; 45/16 ; 14/16 | « On simplifie par 5 et par 3 avant de calculer : (5 × 3 × 3)/(2 × 3 × 2 × 5) = 3/4. »

**P3 · Je découvre** (texte)
Règle : diviser par un nombre non nul, c'est multiplier par son inverse.
Exemple : calculer 7/4 ÷ 2/3.
① On garde la première fraction telle quelle : 7/4.
② On remplace la division par une multiplication par l'inverse de 2/3, qui est 3/2.
③ On calcule le produit : 7/4 ÷ 2/3 = 7/4 × 3/2 = (7 × 3)/(4 × 2) = 21/8.

**P4 · Pas à pas (avec simplification et signe)** (étapes)
« Calcule 5/6 ÷ (−10/9). »
① On remplace la division par une multiplication par l'inverse de −10/9, qui est −9/10.
② On règle le signe : un seul signe moins donne un résultat négatif → −(5/6 × 9/10).
③ On simplifie par 5 et par 3 avant de calculer : −(5 × 3 × 3)/(2 × 3 × 2 × 5) = −3/4.
④ Le résultat simplifié est −3/4.

**P4 bis · Diviser une fraction par un entier (exemple)** (texte)
Pour diviser une fraction par un entier non nul (comme −3/5 ÷ 4), on écrit l'entier comme fraction sur 1 (4 = 4/1), dont l'inverse est 1/4.
Ex. : (−3/5) ÷ 4 = (−3/5) × (1/4) = −3/20.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct, signes quelconques) : « Calcule et simplifie : ({S1}{A})/{B} ÷ ({S2}{C})/{D}. »
  - Variante 2 (géométrie, positif uniquement) : « Un rectangle a une aire de {A}/{B} m² et une largeur de {C}/{D} m. Quelle est sa longueur exacte en mètres ? »
  - Variante 3 (nature/débit, positif uniquement) : « Un robinet remplit {A}/{B} d'une cuve en {C}/{D} d'heure. Quelle fraction de la cuve remplit-il en 1 heure ? »
- Variables :
  - A, B, C, D ∈ {2, 3, 4, 5, 6, 7, 8, 9, 10}
  - S1, S2 ∈ {+, −} (pour Variantes 2 et 3 : S1 = + et S2 = +) ; S = signe de S1 × S2
- Contraintes :
  - PGCD(A, B) = 1 ; PGCD(C, D) = 1
  - A ≠ B ; C ≠ D ; A × D ≠ B × C ; A × C ≠ B × D (garantit algébriquement 4 valeurs strictement distinctes dans 100 % des tirages)
  - Toutes les réponses sont affichées sous forme simplifiée
- Réponse : forme simplifiée de S × (A × D)/(B × C)      - Unité : aucune (ou m selon variante)
- Sous-questions : 1) « Quel est l'inverse de la deuxième fraction ({S2}{C})/{D} ? » 2) « Écris la multiplication correspondante. » 3) « Calcule et simplifie le produit. »
- 3 mauvaises réponses plausibles :
  - Oublier d'inverser la deuxième fraction (multiplier directement) → forme simplifiée de S × (A × C)/(B × D)
  - Inverser la première fraction au lieu de la deuxième → forme simplifiée de S × (B × C)/(A × D)
  - Si S1 = − ou S2 = − : erreur de signe → forme simplifiée de −S × (A × D)/(B × C)
  - Si S1 = + et S2 = + : inverser les deux fractions à la fois → forme simplifiée de (B × D)/(A × C)
- Explication : « Diviser par ({S2}{C})/{D} revient à multiplier par son inverse ({S2}{D})/{C}. On calcule ensuite ({S1}{A})/{B} × ({S2}{D})/{C} en simplifiant si possible. »
- Exemple chiffré complet (contexte positif) : A = 5, B = 6, C = 10, D = 9 → 5/6 ÷ 10/9 = 5/6 × 9/10 → Réponse : 3/4. Mauvaises réponses : 25/27 ; 4/3 ; 27/25.
- Exemple chiffré complet (relatifs) : A = 7, B = 4, C = 2, D = 3, S1 = +, S2 = − → 7/4 ÷ (−2/3) = 7/4 × (−3/2) → Réponse : −21/8. Mauvaises réponses : −7/6 ; −8/21 ; 21/8.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (calcul littéral et définition du quotient, pour a, b, c, d relatifs avec b ≠ 0, c ≠ 0 et d ≠ 0).
Cherchons le quotient q = (a/b) ÷ (c/d). Par définition du quotient, q vérifie : (c/d) × q = a/b.
Multiplions les deux membres de cette égalité par d/c (l'inverse de c/d) :
(d/c) × (c/d) × q = (a/b) × (d/c), donc 1 × q = (a/b) × (d/c), soit q = (a/b) × (d/c).

**P7 · Piège** (texte)
On inverse TOUJOURS la DEUXIÈME fraction (le diviseur), jamais la première !
Contre-exemple : écrire 1/2 ÷ 3/4 = 2/1 × 3/4 = 3/2 est FAUX. Le bon calcul est 1/2 ÷ 3/4 = 1/2 × 4/3 = 2/3.

**P8 · Je prépare mon bilan** (texte à trous)
- « Diviser par un nombre non nul revient à {{multiplier}} par son {{inverse}}. » | mots à trouver : multiplier ; inverse | distracteurs : additionner ; opposé ; dénominateur
  exemple dessous : « Ex. : 7/4 ÷ 2/3 = 7/4 × 3/2 = 21/8. »
- « Dans une division de deux fractions, on garde la {{première}} fraction et on inverse la {{deuxième}}. » | mots à trouver : première ; deuxième | distracteurs : plus grande ; négative ; simplifiée
  exemple dessous : « Ex. : 5/6 ÷ 10/9 = 5/6 × 9/10 = 3/4. »

**P9 · Bilan** (à recopier)
« Titre : Diviser par une fraction. »
« ① [[Diviser]] par un nombre non nul, c'est [[multiplier]] par son [[inverse]]. »
« ② On garde la [[première]] fraction et on inverse la [[deuxième]]. »
« ③ On simplifie ensuite avant de multiplier. »
« Ex. : 7/4 ÷ 2/3 = 7/4 × [[3/2]] = [[21/8]]. »
« Ex. : (−3/5) ÷ 4 = (−3/5) × [[1/4]] = [[−3/20]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut 5/9 ÷ 1/2 ? » | ✔ 10/9 ; 5/18 ; 9/10 ; 18/5 | « Diviser par 1/2 revient à multiplier par son inverse 2 : 5/9 × 2 = 10/9. »
2) « Combien vaut (−3/5) ÷ 4 ? » | ✔ −3/20 ; −12/5 ; 3/20 ; −20/3 | « Diviser par 4 revient à multiplier par 1/4 : (−3/5) × (1/4) = −3/20. »
3) « Combien vaut 2/3 ÷ (−4/9) sous forme simplifiée ? » | ✔ −3/2 ; −8/27 ; 3/2 ; −2/3 | « On calcule 2/3 × (−9/4) et on simplifie par 2 et par 3 : −3/2. »

---

### LEÇON f15 — Enchaîner des opérations sur les fractions
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras calculer une expression mêlant additions, soustractions, multiplications, divisions et parenthèses avec des fractions.
- Programme : « Calculer avec des nombres relatifs, des fractions, des nombres décimaux. » — BO n° 31 du 30 juillet 2020, cycle 4, *Thème A – Nombres et calculs* (complément hors BO : Éduscol, *Attendus de fin d'année 4e*, exemples : 5/3 − 6 × 1/5 ; 7/6 − (−1/2 + 1/3) ; −7/4 + 1/9 ÷ 4).
- Prérequis : `f7` (addition/soustraction), `f10` (signe), `f12` (multiplication), `f14` (division), priorités opératoires (5e).

**P1 · Objectif** (texte)
Avec les fractions, les règles de priorité ne changent pas ! Tu sauras repérer dans quel ordre effectuer un calcul mêlant plusieurs opérations et parenthèses.

**P2 · Rappel** (quiz)
1) « Dans le calcul 5/3 − 6 × 1/5, quelle opération effectue-t-on en premier ? » | ✔ La multiplication 6 × 1/5 ; La soustraction 5/3 − 6 ; On lit de gauche à droite ; On met tout sur 15 d'abord | « La multiplication est prioritaire sur la soustraction. »
2) « Dans le calcul 7/6 − (−1/2 + 1/3), par quoi commence-t-on ? » | ✔ Le calcul entre parenthèses (−1/2 + 1/3) ; La soustraction 7/6 − (−1/2) ; Multiplier par 6 ; Supprimer les parenthèses sans changer les signes | « Les calculs entre parenthèses sont toujours prioritaires. »

**P3 · Je découvre** (texte)
Exemple : calculer A = 5/3 − 6 × 1/5.
① La multiplication est prioritaire : 6 × 1/5 = 6/5.
② On recopie le reste du calcul : A = 5/3 − 6/5.
③ On met sur le dénominateur commun 15 : A = 25/15 − 18/15 = 7/15.

**P4 · Pas à pas (avec parenthèses et négatifs)** (étapes)
« Calcule B = 7/6 − (−1/2 + 1/3). »
① On calcule d'abord l'intérieur des parenthèses sur 6 : −1/2 + 1/3 = −3/6 + 2/6 = −1/6.
② On recopie avec les parenthèses autour du négatif : B = 7/6 − (−1/6).
③ Soustraire un nombre revient à additionner son opposé : B = 7/6 + 1/6 = 8/6.
④ On simplifie par 2 : B = 4/3.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct, priorité de la multiplication) : « Calcule et simplifie : {A}/{B} {OP} {C}/{B} × {D}/{E}. »
  - Variante 2 (programme de calcul, si OP = +) : « On ajoute {A}/{B} au produit de {C}/{B} par {D}/{E}. Quel résultat simplifié obtient-on ? »
  - Variante 3 (programme de calcul, si OP = −) : « On soustrait le produit de {C}/{B} par {D}/{E} à la fraction {A}/{B}. Quel résultat simplifié obtient-on ? »
- Variables :
  - B ∈ {3, 4, 5, 6} ; E ∈ {2, 3, 4, 5} ; D ∈ {2, 3, 4, 5} ; A ∈ {2, 3, 5, 7} ; C ∈ {1, 2, 3, 5} ; OP ∈ {+, −}
- Contraintes :
  - D ≠ E (avec D ≥ 2 et E ≥ 2) ; PGCD(A, B) = 1 ; PGCD(C, B) = 1 ; PGCD(D, E) = 1
  - A × |E − D| ≠ 2 × C × D ; A × (E − 1) ≠ 2 × C × D
  - Si OP = − : A > C et A × E > C × D (résultat positif)
  - Ces contraintes garantissent algébriquement 4 résultats simplifiés strictement distincts dans 100 % des tirages
- Réponse : forme simplifiée de (A × E + C × D)/(B × E) si OP = +, ou (A × E − C × D)/(B × E) si OP = −      - Unité : aucune
- Sous-questions : 1) « Quel est le résultat de la multiplication prioritaire {C}/{B} × {D}/{E} ? » 2) « Écris {A}/{B} avec le même dénominateur que ce produit. » 3) « Calcule et simplifie le résultat final. »
- 3 mauvaises réponses plausibles :
  - Erreur de priorité (faire l'addition ou soustraction avant la multiplication, piégé par le même dénominateur B !) → forme simplifiée de ((A ± C) × D)/(B × E)
  - Erreur d'opération (inverser + et −) → forme simplifiée de (A × E ∓ C × D)/(B × E)
  - Oubli de multiplier le numérateur A par E lors de la mise au même dénominateur → forme simplifiée de (A ± C × D)/(B × E)
- Explication : « La multiplication est prioritaire : on calcule d'abord {C}/{B} × {D}/{E} = {C×D}/{B×E}, puis on met {A}/{B} sur {B×E} avant d'effectuer la dernière opération. »
- Exemple chiffré complet : A = 5, B = 4, C = 3, D = 2, E = 3, OP = − → « 5/4 − 3/4 × 2/3 » → produit prioritaire : 3/4 × 2/3 = 6/12 = 2/4, puis 5/4 − 2/4 = 3/4 → Réponse : 3/4. Mauvaises réponses : 1/3 ; 7/4 ; −1/12.

**P7 · Piège** (texte)
Même si deux fractions ont déjà le MÊME dénominateur, la multiplication reste TOUJOURS prioritaire !
Contre-exemple : écrire 5/4 − 3/4 × 2/3 = 1/3 est FAUX (ce serait faire 5/4 − 3/4 en premier). On calcule d'abord 3/4 × 2/3 = 2/4, puis 5/4 − 2/4 = 3/4.

**P8 · Je prépare mon bilan** (texte à trous)
- « Dans un enchaînement d'opérations, on effectue en premier les calculs entre {{parenthèses}}. » | mots à trouver : parenthèses | distracteurs : fractions ; signes ; virgules
  exemple dessous : « Ex. : dans 7/6 − (−1/2 + 1/3), on calcule d'abord −1/2 + 1/3 = −1/6. »
- « Ensuite, les {{multiplications}} et les divisions sont prioritaires sur les additions et les {{soustractions}}. » | mots à trouver : multiplications ; soustractions | distracteurs : parenthèses ; simplifications ; inverses
  exemple dessous : « Ex. : dans 5/3 − 6 × 1/5, on calcule d'abord 6 × 1/5 = 6/5. »
- « On n'a besoin d'un dénominateur commun que pour {{additionner}} ou soustraire, jamais pour multiplier ou diviser. » | mots à trouver : additionner | distracteurs : simplifier ; inverser ; encadrer
  exemple dessous : « Ex. : 5/3 − 6/5 = 25/15 − 18/15 = 7/15. »

**P9 · Bilan** (à recopier)
« Titre : Enchaîner des opérations sur les fractions. »
« Ordre des [[priorités]] : »
« ① Les calculs entre [[parenthèses]]. »
« ② Les [[multiplications]] et les [[divisions]] (on simplifie avant !). »
« ③ Les [[additions]] et les [[soustractions]] (au même dénominateur). »
« Ex. : 5/4 − 3/4 × 2/3 = 5/4 − [[2/4]] = [[3/4]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut 1/2 + 1/2 × 2/3 ? » | ✔ 5/6 ; 2/3 ; 1/6 ; 4/6 | « La multiplication est prioritaire : 1/2 × 2/3 = 1/3, puis 1/2 + 1/3 = 3/6 + 2/6 = 5/6. »
2) « Combien vaut (1/2 + 1/4) × 2/3 ? » | ✔ 1/2 ; 2/3 ; 5/6 ; 3/8 | « Parenthèses d'abord : 1/2 + 1/4 = 3/4, puis 3/4 × 2/3 = 2/4 = 1/2. »
3) « Combien vaut 7/4 − 3/4 × 1/2 ? » | ✔ 11/8 ; 1/2 ; 17/8 ; 4/8 | « Multiplication d'abord : 3/4 × 1/2 = 3/8, puis 7/4 − 3/8 = 14/8 − 3/8 = 11/8. »

---

## Corrections à l'intégration (approuvées par l'enseignant le 22/12/2026)
1. f11 : le piège « Non, car A + D ≠ B + C » était toujours faux (A + D = B + C dans le cas inégal) → remplacé par un produit « en ligne » (A × C et B × D) ; quiz Q3 : « Non, car 3 × 5 = 15 et 4 × 6 = 24 ».
2. f15 « Je vérifie » : Q1, 4/6 remplacé par 2/5 ; Q3, 4/8 remplacé par 11/4 (deux choix de même valeur).
3. f14, rectangle : « Un côté mesure C/D m. Combien mesure l'autre côté ? » (la largeur pouvait dépasser la longueur).
4. f14, robinet : seulement les tirages où l'on remplit au plus une cuve en 1 heure.
5. f15 : démonstration ajoutée (règle admise, vérifiée sur un exemple).
6. f10 : objectif commençant par « Une fraction, positive ou négative, est un nombre rationnel ».

Adaptations à l'application : touche « − » devant les cases de saisie ; étapes à choix (positif/négatif, oui/non) dans « À toi » ; pas d'étape « écris la multiplication » en f14 ; jamais de résultat entier en f14 et f15 ; dessins des produits en croix (f11) et du carré quadrillé (f12).
