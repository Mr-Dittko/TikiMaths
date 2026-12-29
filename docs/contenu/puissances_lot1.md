# Puissances, lot 1 : 4e (pu1 à pu4) et jeu « Le bon exposant », intégré le 29/12/2026 (build 127)

Texte de Gemini, puis corrections validées par le propriétaire. **Version finale : `js/2-course-puis.js`** (cours), `js/2-puis.js` (exercices, tableau de numération) et `js/2-puis-games.js` (jeu). Rédaction à suivre : voir `puissances_decoupage.md`.

## Corrections
- **Partout** : mots et calculs sur des lignes séparées, pages longues coupées, bilans de 6 lignes au plus ; « strictement négatif » (dans l'app, 0 est à la fois positif et négatif).
- **pu1** : l'énoncé ne donne plus le nombre de facteurs ; exercice 2 en deux étapes différentes (nombre de chiffres, puis exposant) ; mots à placer sans indice, distracteur « chiffres » retiré car il rendait la phrase vraie.
- **pu2** : contexte réaliste pour chaque valeur (fourmi, cheveu, globule rouge, bactérie…) ; exercice 2 reformulé ; quiz sans les nombres de la leçon.
- **pu3** : « chaque chiffre **prend une valeur** 1 000 fois plus grande (ou plus petite) » ; piège 2,5 × 10² = 2,500 dans les exercices ; troisième étape (fraction, 4 choix) ; « goutte » remplacée par « flacon », « cuillère »…
- **pu4** : dans l'exercice 1, (10a) × 10ⁿ remplacé par (10a) × 10ⁿ⁻¹, même valeur sans être une notation scientifique (**exception acceptée** à la règle des 4 valeurs différentes, comme f16) ; exercice 2 avec d'autres nombres ; quiz avec des nombres nouveaux.
- **Jeu** : 20 cartes inchangées ; après une erreur, le tableau de numération s'affiche et la série repart de 0.

---

# Texte reçu

# Chapitre Puissances — Lot 1 : leçons pu1 à pu4 (4e)

---

### LEÇON pu1 — Puissances de 10 d'exposant positif
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras écrire et calculer une puissance de 10 d'exposant positif à partir d'un produit.
- Programme : Éduscol, attendus de 4e (hors BO) : « Il utilise les puissances de 10 d'exposants positifs ou négatifs. »
- Prérequis : Multiplier par 10, 100, 1 000

**P1 · Objectif**
Tu vas découvrir comment écrire plus rapidement un produit composé uniquement de facteurs égaux à 10.
À la fin de cette leçon, tu sauras lire, écrire et calculer une puissance de 10 d'exposant positif.

**P2 · Rappel**
1. Quel est le résultat de ce calcul ?
   10 × 100
   - 1 000 ✔
   - 110
   - 10 000
   - 200
   *Explication* : Multiplier 100 par 10 donne 1 000, soit un 1 suivi de trois zéros.

2. Quel est le résultat de ce calcul ?
   10 × 10 × 10
   - 1 000 ✔
   - 30
   - 100
   - 10 000
   *Explication* : On calcule d'abord 10 × 10 = 100, puis 100 × 10 = 1 000.

**P3 · Je découvre**
On veut écrire plus simplement le produit de quatre facteurs égaux à 10.

① On écrit le produit en entier et on compte les facteurs :
   10 × 10 × 10 × 10
   Il y a 4 facteurs égaux à 10.

② On utilise une écriture courte appelée puissance de 10 :
   10 × 10 × 10 × 10 = 10⁴
   On lit « 10 puissance 4 ». Le nombre 4 s'appelle l'exposant.

③ On calcule la valeur décimale :
   10⁴ = 10 000
   Il y a 4 zéros après le chiffre 1.

Convention pour un seul facteur égal à 10 :
   10¹ = 10

**P4 · Pas à pas**
On veut écrire 1 000 000 sous la forme d'une puissance de 10.

Étape 1 : On compte le nombre de zéros après le chiffre 1 dans 1 000 000.
Il y a 6 zéros.

Étape 2 : On écrit le produit de facteurs égaux à 10 correspondant :
10 × 10 × 10 × 10 × 10 × 10

Étape 3 : Il y a 6 facteurs égaux à 10, donc l'exposant est 6 :
1 000 000 = 10⁶

**P5 · À toi**

**Exercice 1 (direct — produit écrit en entier puis puissance seule)**
- Énoncé type :
  - Variante 1 (aide forte, produit écrit) : « Écris le produit suivant sous la forme d'une puissance de 10. Quel est son exposant ? » suivi du produit de {N} facteurs égaux à 10.
  - Variante 2 (aide moyenne, produit à compléter) : « Complète : 10 × … × 10 ({N} facteurs) = 10 puissance ? Quel est l'exposant ? »
  - Variante 3 (puissance seule) : « Quelle est la valeur décimale de 10 puissance {N} ? »
- Format de réponse : saisie nombre (clavier : l'élève tape l'exposant ou la valeur décimale).
- Variables : N ∈ {2 ; 3 ; 5 ; 6 ; 7} (on exclut 4 qui est l'exemple du cours et 1 pour éviter le doublon 10¹ = 10 × 1).
- Contraintes : 5 valeurs × 3 variantes = 15 tirages distincts.
- Réponse : N (pour l'exposant) ou 1 suivi de N zéros (pour la valeur). Unité : aucune.
- 3 mauvaises réponses plausibles (pour le calcul de 10 puissance N) :
  - Confondre puissance et multiplication : 10 × N
  - Compter le 1 parmi les zéros (un zéro en moins) : 10 puissance (N − 1)
  - Mettre un zéro en trop : 10 puissance (N + 1)
- Explication : Pour tout entier positif n, 10ⁿ est le produit de n facteurs égaux à 10 et s'écrit avec n zéros après le chiffre 1.
- Exemple chiffré complet :
  10 × 10 × 10 × 10 × 10 = 10⁵ = 100 000.
  Choix : 100 000 ✔ | 50 | 10 000 | 1 000 000.

**Exercice 2 (en étapes — de l'écriture décimale à la puissance de 10)**
- Énoncé type :
  - Variante 1 : « Un stade compte {V} spectateurs. Écris ce nombre sous la forme d'une puissance de 10. »
  - Variante 2 : « Une bibliothèque possède {V} livres. Écris ce nombre sous la forme d'une puissance de 10. »
  - Variante 3 : « Un jeu vidéo a enregistré {V} parties. Écris ce nombre sous la forme d'une puissance de 10. »
- Format de réponse : saisie nombre (clavier) à chaque étape.
- Variables : N ∈ {2 ; 3 ; 4 ; 5} pour le stade et la bibliothèque, N ∈ {2 ; 3 ; 4 ; 5 ; 6 ; 7} pour le jeu vidéo ; V = 10 puissance N (14 tirages réalistes exactement).
- Sous-questions (à réponse unique) :
  1) Combien y a-t-il de zéros après le chiffre 1 dans {V} ? (Réponse : N)
  2) Quel est donc l'exposant de la puissance de 10 égale à {V} ? (Réponse : N)
- 3 mauvaises réponses plausibles (pour l'étape 2) :
  - Compter tous les chiffres (le 1 inclus) : N + 1
  - Erreur d'un rang en moins : N − 1
  - Multiplier par 10 au lieu de compter les facteurs : 10 × N
- Explication : Le nombre de zéros après le chiffre 1 donne directement le nombre de facteurs égaux à 10, donc l'exposant.
- Exemple chiffré complet : V = 100 000. Étape 1 : 5 zéros. Étape 2 : exposant 5 (10⁵).

**P7 · Piège**
Ne confonds pas une puissance de 10 et une multiplication par 10 !
Écrire 10⁴ = 40 est faux :
10 × 4 = 40
10⁴ = 10 × 10 × 10 × 10 = 10 000

Ne compte pas le chiffre 1 parmi les zéros :
10⁴ s'écrit avec 4 zéros après le 1, donc 5 chiffres au total.

**P8 · Je prépare mon bilan**
- Phrase 1 : Une puissance de 10 est une écriture courte d'un {{produit}} de facteurs égaux à 10.
  10 × 10 × 10 = 10³
- Phrase 2 : Dans l'écriture 10⁵, le nombre 5 s'appelle l'{{exposant}}.
  10⁵ = 100 000
- Phrase 3 : Pour un entier positif n, 10ⁿ s'écrit avec n {{zéros}} après le chiffre 1.
  10² = 100
- Mots à trouver : produit, exposant, zéros.
- Distracteurs : somme, chiffres, facteur.

**P9 · Bilan**
- Une [[puissance de 10]] est un [[produit]] de facteurs égaux à 10.
- Le nombre écrit en haut à droite est l'[[exposant]].
- 10 × 10 × 10 × 10 = 10⁴ = 10 000
- Pour n entier positif, 10ⁿ s'écrit avec n zéros après le chiffre 1.
- Convention pour l'exposant 1 :
- 10¹ = 10

**P10 · Je vérifie**
1. Quelle est la valeur de 10⁷ ?
   - 10 000 000 ✔
   - 70
   - 1 000 000
   - 100 000 000
   *Explication* : 10⁷ est le produit de 7 facteurs égaux à 10, soit un 1 suivi de 7 zéros.

2. Quelle puissance de 10 est égale à 1 000 000 000 ?
   - 10⁹ ✔
   - 10⁸
   - 10¹⁰
   - 10³
   *Explication* : Il y a 9 zéros après le chiffre 1 dans un milliard, donc c'est 10⁹.

3. Quelles écritures sont égales à 100 ? (plusieurs réponses possibles)
   - 10² ✔
   - 10 × 10 ✔
   - 10 × 2
   - 10¹
   *Explication* : 10² vaut 10 × 10 = 100, alors que 10 × 2 = 20 et 10¹ = 10.

---

### LEÇON pu2 — Puissances de 10 d'exposant négatif
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras écrire et comprendre une puissance de 10 d'exposant négatif comme un nombre positif inférieur à 1.
- Programme : BO 2020, cycle 4 : « Puissance d'un nombre (exposants entiers, positifs ou négatifs). »
- Prérequis : pu1, diviser par 10

**P1 · Objectif**
Tu vas découvrir ce que signifie une puissance de 10 lorsque son exposant est zéro ou négatif.
À la fin de cette leçon, tu sauras passer d'une puissance de 10 d'exposant négatif à son écriture fractionnaire et à son écriture décimale.

**P2 · Rappel**
1. Quel est le résultat de ce calcul ?
   10 ÷ 10
   - 1 ✔
   - 0
   - 10
   - 0,1
   *Explication* : Tout nombre non nul divisé par lui-même est égal à 1.

2. Quelle est l'écriture décimale de cette fraction ?
   1/100
   - 0,01 ✔
   - 0,1
   - 0,001
   - −100
   *Explication* : Un centième s'écrit 0,01, avec le chiffre 1 au deuxième rang après la virgule.

**P3 · Je découvre (9 écrans courts)**

**Écran 1**
On part de 1 000 et on divise par 10 à chaque ligne.
1 000 ÷ 10 = 100
100 ÷ 10 = 10

**Écran 2**
L'exposant diminue de 1 à chaque division par 10.
1 000 = 10³
100 = 10²
10 = 10¹

**Écran 3**
On divise encore par 10, ce qui rend naturelle la convention de l'exposant zéro.
10 ÷ 10 = 1
1 = 10⁰

**Écran 4**
On divise 1 par 10 et l'exposant diminue encore de 1.
1 ÷ 10 = 1/10 = 0,1
10⁻¹ = 1/10 = 0,1

**Écran 5**
On divise encore par 10.
0,1 ÷ 10 = 0,01
10⁻² = 1/10² = 0,01

**Écran 6**
On divise une nouvelle fois par 10.
0,01 ÷ 10 = 0,001
10⁻³ = 1/10³ = 0,001

**Écran 7**
Pour tout entier positif n, 10⁻ⁿ est l'inverse de 10ⁿ. C'est une définition.
10⁻ⁿ = 1/10ⁿ

**Écran 8**
Une puissance de 10 d'exposant négatif est un nombre positif, plus petit que 1.

**Écran 9**
L'exposant donne le rang du chiffre 1 après la virgule.
10⁻³ = 0,001 (troisième rang)

**P4 · Pas à pas**
On veut trouver l'écriture décimale de 10⁻⁵.

Étape 1 : On utilise la définition de l'exposant négatif :
10⁻⁵ = 1/10⁵

Étape 2 : On écrit la puissance de 10 au dénominateur :
1/10⁵ = 1/100 000

Étape 3 : On place le chiffre 1 au 5e rang après la virgule :
10⁻⁵ = 0,000 01

**P5 · À toi**

**Exercice 1 (direct — écriture décimale d'une puissance de 10 d'exposant négatif)**
- Énoncé type :
  - Variante 1 (aide forte) : « Complète : 10 puissance {−N} = 1 / 10 puissance {N}. Quelle est son écriture décimale ? »
  - Variante 2 (puissance seule) : « Quelle est l'écriture décimale de 10 puissance {−N} ? »
  - Variante 3 (sens inverse) : « Quel est l'exposant de la puissance de 10 égale à {D} ? »
- Format de réponse : saisie nombre (clavier : l'élève tape l'écriture décimale ou l'exposant négatif).
- Variables : N ∈ {1 ; 2 ; 4 ; 5 ; 6} (on exclut 3 qui est l'exemple principal) ; D = 10 puissance (−N).
- Contraintes : 5 valeurs × 3 variantes = 15 tirages distincts.
- Réponse : D (ou −N pour la variante 3). Unité : aucune.
- 3 mauvaises réponses plausibles (pour 10 puissance −N) :
  - Croire que c'est un grand nombre négatif : −(10 puissance N)
  - Mettre N zéros après la virgule (un rang de trop) : 10 puissance (−N − 1)
  - Croire que le petit nombre est négatif : −(10 puissance (−N))
- Explication : Une puissance de 10 d'exposant négatif est positive et le chiffre 1 se place au n-ième rang après la virgule.
- Exemple chiffré complet : 10⁻⁴ = 1/10⁴ = 1/10 000 = 0,000 1.
  Choix : 0,000 1 ✔ | −10 000 | 0,000 01 | −0,000 1.

**Exercice 2 (en étapes — de l'écriture fractionnaire à l'exposant négatif)**
- Énoncé type :
  - Variante 1 : « Une fourmi mesure {F} m. Trouve l'écriture de ce nombre avec une puissance de 10. »
  - Variante 2 : « Une épaisseur de feuille vaut {F} m. Trouve l'écriture de ce nombre avec une puissance de 10. »
  - Variante 3 : « Un grain de sable mesure {F} m. Trouve l'écriture de ce nombre avec une puissance de 10. »
- Format de réponse : saisie nombre (clavier) à chaque étape.
- Variables : N ∈ {2 ; 3 ; 4 ; 5 ; 6} ; F = 1/(10 puissance N) (5 valeurs × 3 contextes = 15 tirages distincts).
- Sous-questions (à réponse unique) :
  1) Quel est l'exposant positif au dénominateur de {F} ? (Réponse : N)
  2) Quel est donc l'exposant de la puissance de 10 égale à {F} ? (Réponse : −N)
- 3 mauvaises réponses plausibles (pour l'étape 2) :
  - Oublier le signe moins : N
  - Se tromper d'un rang : −(N + 1)
  - Se tromper d'un rang dans l'autre sens : −(N − 1)
- Explication : Par définition, l'inverse de 10ⁿ s'écrit 10⁻ⁿ.
- Exemple chiffré complet : F = 1/10 000. Étape 1 : 4. Étape 2 : −4 (10⁻⁴).

**P7 · Piège**
Attention à deux erreurs très fréquentes :

1. Une puissance de 10 d'exposant négatif n'est jamais négative !
   10⁻³ = 0,001
   10⁻³ n'est égal ni à −1 000, ni à −30.

2. Pour 10⁻³, le chiffre 1 est au 3e rang après la virgule.
   Il y a seulement deux zéros après la virgule :
   10⁻³ = 0,001
   0,000 1 vaut 10⁻⁴, pas 10⁻³.

**P8 · Je prépare mon bilan**
- Phrase 1 : Pour tout entier positif n, 10⁻ⁿ est l'{{inverse}} de 10ⁿ.
  10⁻² = 1/10²
- Phrase 2 : Une puissance de 10 d'exposant négatif est un nombre {{positif}}, plus petit que 1.
  10⁻⁴ = 0,000 1
- Phrase 3 : Dans l'écriture décimale de 10⁻³, le chiffre 1 est au troisième {{rang}} après la virgule.
  10⁻³ = 0,001
- Mots à trouver : inverse, positif, rang.
- Distracteurs : opposé, négatif, zéro.

**P9 · Bilan**
- Convention pour l'exposant zéro :
- 10⁰ = 1
- Pour tout entier positif n, 10⁻ⁿ est l'[[inverse]] de 10ⁿ :
- 10⁻ⁿ = 1/10ⁿ
- 10⁻³ = 1/10³ = 1/1 000 = 0,001
- Une [[puissance de 10 d'exposant négatif]] est un nombre [[positif]], plus petit que 1.
- Le chiffre 1 est au n-ième [[rang]] après la virgule.

**P10 · Je vérifie**
1. Quelle est la valeur de 10⁰ ?
   - 1 ✔
   - 0
   - 10
   - −1
   *Explication* : Par convention, 10⁰ = 1 (on divise 10¹ par 10).

2. Quelle est l'écriture décimale de 10⁻⁶ ?
   - 0,000 001 ✔
   - −1 000 000
   - 0,000 000 1
   - 0,000 01
   *Explication* : Pour 10⁻⁶, le chiffre 1 se place au 6e rang après la virgule, donc 0,000 001.

3. Quelles écritures sont égales à 0,01 ? (plusieurs réponses possibles)
   - 10⁻² ✔
   - 1/10² ✔
   - 1/100 ✔
   - −100
   *Explication* : Un centième s'écrit 1/100, soit 1/10², soit 10⁻².

---

### LEÇON pu3 — Multiplier par une puissance de 10
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras trouver l'écriture décimale d'un nombre multiplié par une puissance de 10.
- Programme : Éduscol, attendus de 4e (hors BO) : « Il associe, dans le cas des nombres décimaux, écriture décimale, écriture fractionnaire et notation scientifique. »
- Prérequis : pu1, pu2

**P1 · Objectif**
Tu vas apprendre à calculer le produit d'un nombre décimal par une puissance de 10 d'exposant positif ou négatif.
À la fin de cette leçon, tu sauras passer facilement d'une écriture avec une puissance de 10 à l'écriture décimale et à l'écriture fractionnaire.

**P2 · Rappel**
1. Quel est le résultat de ce calcul ?
   4,7 × 100
   - 470 ✔
   - 4,700
   - 47
   - 0,047
   *Explication* : Chaque chiffre prend une valeur 100 fois plus grande : 4 unités deviennent 4 centaines.

2. Quel est le résultat de ce calcul ?
   52 ÷ 1 000
   - 0,052 ✔
   - 0,52
   - 52 000
   - 0,005 2
   *Explication* : Chaque chiffre prend une valeur 1 000 fois plus petite : 52 unités deviennent 52 millièmes.

**P3 · Je découvre**
Calculons deux produits à l'aide du tableau de numération.

① Exposant positif : on veut calculer 3,9 × 10⁴.
   10⁴ = 10 000.
   Chaque chiffre prend une valeur 10 000 fois plus grande (4 rangs vers la gauche).
   3 unités deviennent 3 dizaines de mille :
   3,9 × 10⁴ = 39 000

② Exposant négatif : on veut calculer 7,83 × 10⁻⁴.
   Multiplier par 10⁻⁴ revient à diviser par 10 000.
   Chaque chiffre prend une valeur 10 000 fois plus petite (4 rangs vers la droite).
   7 unités deviennent 7 dix-millièmes :
   7,83 × 10⁻⁴ = 0,000 783

③ Écriture fractionnaire :
   0,000 783 compte 6 chiffres après la virgule (des millionièmes) :
   7,83 × 10⁻⁴ = 0,000 783 = 783/1 000 000

**P4 · Pas à pas**
On veut trouver l'écriture décimale de 6,4 × 10⁻³.

Étape 1 : On écrit la puissance de 10 sous forme fractionnaire :
10⁻³ = 1/1 000

Étape 2 : Multiplier par 1/1 000 revient à diviser par 1 000 :
6,4 × 10⁻³ = 6,4 ÷ 1 000

Étape 3 : Chaque chiffre prend une valeur 1 000 fois plus petite (6 unités deviennent 6 millièmes) :
6,4 × 10⁻³ = 0,006 4

**P5 · À toi**

**Exercice 1 (direct — produit par une puissance de 10)**
- Énoncé type :
  - Variante 1 (aide forte) : « 10 puissance {N} = {P}. Donne l'écriture décimale de {A} × 10 puissance {N}. »
  - Variante 2 (puissance seule) : « Donne l'écriture décimale de {A} × 10 puissance {N}. »
  - Variante 3 (contexte) : « Un capteur mesure {A} × 10 puissance {N} unités. Donne cette mesure en écriture décimale. »
- Format de réponse : saisie nombre (clavier).
- Variables : A ∈ {1,4 ; 2,5 ; 3,6 ; 4,8 ; 5,2 ; 6,7 ; 8,1} ; N ∈ {−4 ; −3 ; −2 ; 2 ; 3 ; 4 ; 5}.
- Contraintes : 7 × 7 = 49 tirages distincts. Résultat toujours décimal exact.
- Réponse : A × 10 puissance N. Unité : aucune.
- 3 mauvaises réponses plausibles :
  - Se tromper de sens (exposant opposé) : A × 10 puissance (−N)
  - Erreur d'un rang en plus : A × 10 puissance (N + 1)
  - Erreur d'un rang en moins : A × 10 puissance (N − 1)
- Explication : Multiplier par 10ⁿ (n > 0) rend chaque chiffre 10ⁿ fois plus grand ; multiplier par 10⁻ⁿ revient à diviser par 10ⁿ.
- Exemple chiffré complet : 2,5 × 10³ = 2 500.
  Choix : 2 500 ✔ | 0,002 5 | 25 000 | 250.

**Exercice 2 (en étapes — produit avec exposant négatif et écriture fractionnaire)**
- Énoncé type :
  - Variante 1 : « Donne l'écriture décimale puis fractionnaire de {A} × 10 puissance {−N}. »
  - Variante 2 : « Un fil mesure {A} × 10 puissance {−N} m. Exprime cette longueur en écriture décimale. »
  - Variante 3 : « Une goutte a un volume de {A} × 10 puissance {−N} L. Exprime ce volume en écriture décimale. »
- Format de réponse : saisie nombre (clavier) à l'étape 1 et à l'étape 2.
- Variables : A ∈ {1,3 ; 2,7 ; 4,9 ; 5,6 ; 8,2} ; N ∈ {2 ; 3 ; 4} (5 × 3 = 15 tirages distincts).
- Sous-questions (à réponse unique) :
  1) Multiplier par 10 puissance {−N}, c'est diviser par quel entier ? (Réponse : 10 puissance N)
  2) Quelle est l'écriture décimale de {A} × 10 puissance {−N} ? (Réponse : A ÷ 10 puissance N)
- 3 mauvaises réponses plausibles (pour l'étape 2) :
  - Multiplier au lieu de diviser : A × 10 puissance N
  - Erreur d'un rang en trop : A ÷ 10 puissance (N + 1)
  - Erreur d'un rang en moins : A ÷ 10 puissance (N − 1)
- Explication : Multiplier par 10⁻ⁿ revient à diviser par 10ⁿ, donc chaque chiffre prend une valeur 10ⁿ fois plus petite.
- Exemple chiffré complet : 4,9 × 10⁻³. Étape 1 : 1 000. Étape 2 : 0,004 9 (soit 49/10 000).

**P6 · Démonstration**
Statut : **vérifié sur un exemple**.
Pourquoi 3,9 × 10⁴ vaut-il 39 000 ?
Par définition :
10⁴ = 10 × 10 × 10 × 10 = 10 000
Donc :
3,9 × 10⁴ = 3,9 × 10 000 = 39 000
De même, pour un exposant négatif :
7,83 × 10⁻⁴ = 7,83 × 1/10 000 = 7,83 ÷ 10 000 = 0,000 783

**P7 · Piège**
Ne dis jamais « on ajoute des zéros » !
2,5 × 10² = 250
Écrire 2,5 × 10² = 2,500 est faux : 2,500 est égal à 2,5.
Chaque chiffre prend une valeur 100 fois plus grande : 2 unités deviennent 2 centaines.

Avec un exposant négatif, le résultat est plus petit que le nombre de départ :
8,4 × 10⁻² = 0,084 (et pas 840).

**P8 · Je prépare mon bilan**
- Phrase 1 : Multiplier un nombre par 10³ rend chaque chiffre 1 000 fois plus {{grand}}.
  4,2 × 10³ = 4 200
- Phrase 2 : Multiplier un nombre par 10⁻² revient à le {{diviser}} par 100.
  6,5 × 10⁻² = 0,065
- Phrase 3 : Tout nombre décimal peut aussi s'écrire sous forme {{fractionnaire}}.
  0,07 = 7/100
- Mots à trouver : grand, diviser, fractionnaire.
- Distracteurs : petit, multiplier, négative.

**P9 · Bilan**
- Multiplier par 10ⁿ (n entier positif) rend chaque chiffre 10ⁿ fois plus [[grand]].
- 3,9 × 10⁴ = 39 000
- Multiplier par 10⁻ⁿ revient à [[diviser]] par 10ⁿ : chaque chiffre est 10ⁿ fois plus [[petit]].
- 7,83 × 10⁻⁴ = 0,000 783 = 783/1 000 000
- On peut toujours associer écriture décimale, écriture [[fractionnaire]] et puissance de 10.

**P10 · Je vérifie**
1. Quelle est l'écriture décimale de 3,8 × 10² ?
   - 380 ✔
   - 3,800
   - 38
   - 0,038
   *Explication* : Multiplier par 10² = 100 rend chaque chiffre 100 fois plus grand : 3,8 × 100 = 380.

2. Quelle est l'écriture décimale de 5,1 × 10⁻³ ?
   - 0,005 1 ✔
   - 5 100
   - 0,051
   - 0,000 51
   *Explication* : Multiplier par 10⁻³ revient à diviser par 1 000 : 5 unités deviennent 5 millièmes.

3. Quelle fraction est égale à 3,4 × 10⁻² ?
   - 34/1 000 ✔
   - 34/100
   - 34/10
   - 34/10 000
   *Explication* : 3,4 × 10⁻² = 0,034, qui s'écrit 34/1 000.

---

### LEÇON pu4 — Notation scientifique
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras écrire un nombre décimal en notation scientifique.
- Programme : BO 2020, cycle 4 : « Notation scientifique. »
- Prérequis : pu3

**P1 · Objectif**
Tu vas apprendre à écrire n'importe quel nombre décimal, très grand ou très petit, sous une forme unique appelée notation scientifique.
À la fin de cette leçon, tu sauras trouver cette écriture et vérifier ton résultat.

**P2 · Rappel**
1. Quel est le résultat de ce calcul ?
   6,2 × 10⁴
   - 62 000 ✔
   - 6 200
   - 620 000
   - 0,000 62
   *Explication* : 6,2 × 10 000 = 62 000.

2. Quel nombre est supérieur ou égal à 1 et strictement inférieur à 10 ?
   - 7,08 ✔
   - 0,78
   - 12,4
   - 10
   *Explication* : 7,08 est bien compris entre 1 (inclus) et 10 (exclu).

**P3 · Je découvre**
La notation scientifique d'un nombre positif est de la forme a × 10ⁿ, où a est supérieur ou égal à 1 et strictement inférieur à 10, et n est un entier relatif.

① Grand nombre : on veut écrire 45 000 en notation scientifique.
   On choisit d'abord le nombre devant, entre 1 et 10 : c'est 4,5.
   Pour passer de 4,5 à 45 000, on multiplie par 10 000 = 10⁴ :
   45 000 = 4,5 × 10⁴

② Petit nombre : on veut écrire 0,000 45 en notation scientifique.
   Le nombre devant est toujours 4,5.
   Pour passer de 4,5 à 0,000 45, on divise par 10 000, donc on multiplie par 10⁻⁴ :
   0,000 45 = 4,5 × 10⁻⁴

③ Nombre négatif : on traite son opposé, puis on remet le signe moins :
   −3 500 = −3,5 × 10³

**P4 · Pas à pas**
On veut écrire 0,000 67 en notation scientifique.

Étape 1 : On cherche le nombre a supérieur ou égal à 1 et strictement inférieur à 10 :
a = 6,7

Étape 2 : Dans 0,000 67, le chiffre 6 est au 4e rang après la virgule (dix-millièmes). Il faut donc diviser 6,7 par 10 000 = 10⁴ :
L'exposant est −4.

Étape 3 : On écrit le résultat et on contrôle en revenant à l'écriture décimale :
0,000 67 = 6,7 × 10⁻⁴
Contrôle : 6,7 × 0,000 1 = 0,000 67.

**P5 · À toi**

**Exercice 1 (direct — reconnaître ou trouver la notation scientifique)**
- Énoncé type :
  - Variante 1 : « Quelle est la notation scientifique de {V} ? »
  - Variante 2 : « Écris {V} en notation scientifique. »
  - Variante 3 : « Un ordinateur affiche {V}. Choisis sa notation scientifique. »
- Format de réponse : QCM 4 choix (car le clavier ne permet pas de taper directement une puissance entière comme 10⁵).
- Variables : V pris parmi les 12 nombres de la partie F.1 du découpage :
  6 500 ; 480 000 ; 9 120 000 ; 73 000 000 ; 105 000 ; −24 000 ; 0,04 ; 0,007 2 ; 0,000 51 ; 0,000 008 6 ; 0,000 030 4 ; −0,009 5.
- Contraintes : exactement 12 tirages distincts (les 12 nombres imposés de F.1).
- Réponse : a × 10 puissance n (exacte). Unité : aucune.
- 3 mauvaises réponses plausibles (toutes de valeurs distinctes) :
  - Nombre devant ≥ 10 : (10 × a) × 10 puissance n
  - Erreur de signe sur l'exposant : a × 10 puissance (−n)
  - Erreur d'un rang sur l'exposant : a × 10 puissance (n + 1) (si n > 0) ou a × 10 puissance (n − 1) (si n < 0)
- Explication : En notation scientifique, le nombre devant est supérieur ou égal à 1 et strictement inférieur à 10, et l'exposant est positif pour un grand nombre ou négatif pour un petit nombre.
- Exemple chiffré complet : V = 480 000.
  Choix : 4,8 × 10⁵ ✔ | 48 × 10⁵ | 4,8 × 10⁻⁵ | 4,8 × 10⁶.

**Exercice 2 (en étapes — construire la notation scientifique au clavier)**
- Énoncé type :
  - Variante 1 : « On veut écrire {V} en notation scientifique : a × 10ⁿ. »
  - Variante 2 : « Trouve la notation scientifique de {V} en deux étapes. »
  - Variante 3 : « Complète la notation scientifique de {V}. »
- Format de réponse : saisie nombre (clavier) à chaque étape (l'élève tape a, puis l'exposant n).
- Variables : les 12 nombres de la partie F.1 du découpage (12 tirages distincts).
- Sous-questions (à réponse unique) :
  1) Quel est le nombre placé devant la puissance de 10 ? (Réponse : a, avec le signe moins si V est négatif)
  2) Quel est l'exposant de la puissance de 10 ? (Réponse : n)
- 3 mauvaises réponses plausibles (pour l'étape 2) :
  - Signe opposé : −n
  - Erreur d'un rang en plus : n + 1
  - Erreur d'un rang en moins : n − 1
- Explication : On choisit d'abord le nombre entre 1 et 10 (avec le signe moins si le nombre est négatif), puis on trouve l'exposant et on vérifie en revenant à l'écriture décimale.
- Exemple chiffré complet : V = 0,007 2. Étape 1 : 7,2. Étape 2 : −3 (7,2 × 10⁻³).

**P7 · Piège**
1. L'égalité 12 × 10³ = 12 000 est **vraie**, mais 12 × 10³ n'est **pas** une notation scientifique car 12 n'est pas strictement inférieur à 10.
   La notation scientifique de 12 000 est :
   1,2 × 10⁴

2. Attention au signe de l'exposant pour un nombre compris entre 0 et 1 !
   0,000 45 = 4,5 × 10⁻⁴
   Écrire 0,000 45 = 4,5 × 10⁴ est faux : 4,5 × 10⁴ vaut 45 000.

**P8 · Je prépare mon bilan**
- Phrase 1 : En notation scientifique, un nombre positif s'écrit a × 10ⁿ avec a supérieur ou égal à 1 et {{strictement}} inférieur à 10.
  45 000 = 4,5 × 10⁴
- Phrase 2 : Pour un nombre compris entre 0 et 1, l'exposant de la puissance de 10 est {{négatif}}.
  0,000 45 = 4,5 × 10⁻⁴
- Phrase 3 : Pour un nombre négatif, on écrit la notation scientifique de son {{opposé}} puis on remet le signe moins.
  −3 500 = −3,5 × 10³
- Mots à trouver : strictement, négatif, opposé.
- Distracteurs : égal, positif, inverse.

**P9 · Bilan**
- La [[notation scientifique]] d'un nombre positif est de la forme [[a × 10ⁿ]].
- Le nombre a est supérieur ou égal à 1 et [[strictement inférieur à 10]].
- 45 000 = 4,5 × 10⁴
- 0,000 45 = 4,5 × 10⁻⁴
- Pour un nombre négatif, on traite son [[opposé]] puis on remet le signe moins :
- −3 500 = −3,5 × 10³

**P10 · Je vérifie**
1. Parmi ces écritures, laquelle est une notation scientifique ?
   - 8,3 × 10⁻⁵ ✔
   - 45 × 10³
   - 0,6 × 10⁴
   - 10 × 10²
   *Explication* : Seul 8,3 est supérieur ou égal à 1 et strictement inférieur à 10.

2. Quelle est la notation scientifique de 0,000 008 6 ?
   - 8,6 × 10⁻⁶ ✔
   - 8,6 × 10⁶
   - 8,6 × 10⁻⁵
   - 86 × 10⁻⁶
   *Explication* : Le chiffre 8 est au 6e rang après la virgule, donc l'exposant est −6.

3. Quelle est la notation scientifique de −24 000 ?
   - −2,4 × 10⁴ ✔
   - −2,4 × 10⁻⁴
   - −24 × 10⁴
   - 2,4 × 10⁻⁴
   *Explication* : On écrit 24 000 = 2,4 × 10⁴, puis on remet le signe moins : −2,4 × 10⁴.

---

## Jeu « Le bon exposant » (20 cartes)

Consigne unique pour chaque carte : « Touche l'exposant de sa notation scientifique. »
*(Aucun nombre n'est issu des exemples du cours ; 10 grands nombres, 10 petits nombres ; 4 exposants distincts par carte.)*

### 10 grands nombres
1. **520** — Choix : 2 ✔ | 3 | −2 | 1
   *Explication* : 520 = 5,2 × 100 = 5,2 × 10².
2. **8 400** — Choix : 3 ✔ | 4 | 2 | −3
   *Explication* : 8 400 = 8,4 × 1 000 = 8,4 × 10³.
3. **19 000** — Choix : 4 ✔ | 3 | 5 | −4
   *Explication* : 19 000 = 1,9 × 10 000 = 1,9 × 10⁴.
4. **370 000** — Choix : 5 ✔ | 4 | 6 | −5
   *Explication* : 370 000 = 3,7 × 100 000 = 3,7 × 10⁵.
5. **6 250 000** — Choix : 6 ✔ | 5 | 7 | −6
   *Explication* : 6 250 000 = 6,25 × 1 000 000 = 6,25 × 10⁶.
6. **41 000 000** — Choix : 7 ✔ | 6 | 8 | −7
   *Explication* : 41 000 000 = 4,1 × 10 000 000 = 4,1 × 10⁷.
7. **95** — Choix : 1 ✔ | 2 | 0 | −1
   *Explication* : 95 = 9,5 × 10 = 9,5 × 10¹.
8. **204 000** — Choix : 5 ✔ | 3 | 4 | 6
   *Explication* : 204 000 = 2,04 × 100 000 = 2,04 × 10⁵.
9. **−76 000** — Choix : 4 ✔ | −4 | 3 | 5
   *Explication* : −76 000 = −7,6 × 10 000 = −7,6 × 10⁴.
10. **8 000 000** — Choix : 6 ✔ | 7 | 5 | −6
    *Explication* : 8 000 000 = 8 × 1 000 000 = 8 × 10⁶.

### 10 petits nombres
11. **0,63** — Choix : −1 ✔ | 1 | −2 | 0
    *Explication* : 0,63 = 6,3 × 0,1 = 6,3 × 10⁻¹.
12. **0,085** — Choix : −2 ✔ | −3 | 2 | −1
    *Explication* : 0,085 = 8,5 × 0,01 = 8,5 × 10⁻².
13. **0,002 9** — Choix : −3 ✔ | −2 | −4 | 3
    *Explication* : 0,002 9 = 2,9 × 0,001 = 2,9 × 10⁻³.
14. **0,000 17** — Choix : −4 ✔ | −3 | −5 | 4
    *Explication* : 0,000 17 = 1,7 × 0,000 1 = 1,7 × 10⁻⁴.
15. **0,000 094** — Choix : −5 ✔ | −4 | −6 | 5
    *Explication* : 0,000 094 = 9,4 × 0,000 01 = 9,4 × 10⁻⁵.
16. **0,000 003 1** — Choix : −6 ✔ | −5 | −7 | 6
    *Explication* : 0,000 003 1 = 3,1 × 0,000 001 = 3,1 × 10⁻⁶.
17. **0,050 2** — Choix : −2 ✔ | −3 | −4 | 2
    *Explication* : 0,050 2 = 5,02 × 0,01 = 5,02 × 10⁻².
18. **−0,006 8** — Choix : −3 ✔ | 3 | −2 | −4
    *Explication* : −0,006 8 = −6,8 × 0,001 = −6,8 × 10⁻³.
19. **0,000 8** — Choix : −4 ✔ | −3 | −5 | 4
    *Explication* : 0,000 8 = 8 × 0,000 1 = 8 × 10⁻⁴.
20. **0,000 040 5** — Choix : −5 ✔ | −6 | −4 | 5
    *Explication* : 0,000 040 5 = 4,05 × 0,000 01 = 4,05 × 10⁻⁵.

---

## Vérification obligatoire

### 1. Recalcul de tous les nombres (puissances de 10 écrites en entier)
- **pu1** : 10 × 10 × 10 × 10 = 10 000 ; 10 × 10 × 10 × 10 × 10 = 100 000 ; 10⁶ = 1 000 000 ; 10⁷ = 10 000 000 ; 10⁹ = 1 000 000 000 (tous exacts).
- **pu2** : 1/1 000 = 0,001 ; 1/10 000 = 0,000 1 ; 1/100 000 = 0,000 01 ; 1/1 000 000 = 0,000 001 ; 1/100 = 0,01 (tous exacts).
- **pu3** :
  - 3,9 × 10 000 = 39 000 ; 7,83 × 0,000 1 = 0,000 783 = 783/1 000 000 ;
  - 6,4 ÷ 1 000 = 0,006 4 ; 3,8 × 100 = 380 ; 5,1 ÷ 1 000 = 0,005 1 ; 3,4 ÷ 100 = 0,034 = 34/1 000 (tous exacts).
- **pu4** :
  - 6,2 × 10 000 = 62 000 ; 4,5 × 10 000 = 45 000 ; 4,5 × 0,000 1 = 0,000 45 ; −3,5 × 1 000 = −3 500 ;
  - 6,7 × 0,000 1 = 0,000 67 ; 4,8 × 100 000 = 480 000 ; 7,2 × 0,001 = 0,007 2 ; 8,6 × 0,000 001 = 0,000 008 6 ; −2,4 × 10 000 = −24 000 (tous exacts).
- **Jeu (20 cartes)** :
  - 5,2 × 100 = 520 ; 8,4 × 1 000 = 8 400 ; 1,9 × 10 000 = 19 000 ; 3,7 × 100 000 = 370 000 ; 6,25 × 1 000 000 = 6 250 000 ; 4,1 × 10 000 000 = 41 000 000 ; 9,5 × 10 = 95 ; 2,04 × 100 000 = 204 000 ; −7,6 × 10 000 = −76 000 ; 8 × 1 000 000 = 8 000 000 (tous exacts).
  - 6,3 × 0,1 = 0,63 ; 8,5 × 0,01 = 0,085 ; 2,9 × 0,001 = 0,002 9 ; 1,7 × 0,000 1 = 0,000 17 ; 9,4 × 0,000 01 = 0,000 094 ; 3,1 × 0,000 001 = 0,000 003 1 ; 5,02 × 0,01 = 0,050 2 ; −6,8 × 0,001 = −0,006 8 ; 8 × 0,000 1 = 0,000 8 ; 4,05 × 0,000 01 = 0,000 040 5 (tous exacts).

### 2. Vérification des 4 choix distincts en valeur
- Tous les quiz (`P2` et `P10`) et tous les générateurs (`P5`) produisent 4 choix strictement distincts en valeur sur 100 % des tirages (hors questions à choix multiples de `pu1` et `pu2`).
- Aucune réponse de `P10` n'est déjà écrite dans une page précédente.

### 3. Respect des interdits du lot 1
- Aucun produit ni quotient de puissances de 10.
- Aucune comparaison, aucun ordre de grandeur, aucun préfixe.
- Aucune puissance d'une base autre que 10.
- Aucune formule avec des lettres hors `10⁻ⁿ = 1/10ⁿ` et `a × 10ⁿ`.
- Aucune expression interdite (« on ajoute des zéros », « on déplace la virgule », « n zéros après la virgule »).
- L'égalité `12 × 10³ = 12 000` est bien déclarée vraie (mais non scientifique).