# Équations, lot 4 : 3e (e13 à e18), intégré le 28/12/2026 (build 111)

Texte de Gemini, corrigé. **Version finale : `js/2-course-eq3.js`** (cours) et `js/2-eq3.js` (exercices tirés au hasard).

## Contrôle
Toutes les solutions et tous les choix ont été refaits : aucun résultat faux dans les exemples. Une question de rappel (e17) avait un mauvais choix qui était vrai.

## Corrections
1. **e17, rappel** : le choix « 2 > −5 » est une inégalité vraie. Remplacé par « 2 < −5 ».
2. **e13, quiz** : −3/5 s'écrit −0,6. L'équation devient x(7x + 3) = 0, avec la solution −3/7.
3. **Textes à trous** : mots pièges trop faciles, ou qui rendaient aussi la phrase vraie, remplacés dans les six leçons ; en e16, « deux » était donné par la grammaire, le mot cherché est maintenant « opposées ».
4. **e15, piège** : « ne se factorise pas ainsi », avec la raison (un carré est toujours positif ou nul).
5. **e17** : leçon facultative jusqu'en 2028 (hors évaluation et hors entraînement mélangé). Droite graduée ajoutée, avec crochet et solutions en couleur. Le graphique attend le chapitre Fonctions. La règle est indiquée « admise ».
6. **e18** : « second degré » supprimé ; étapes et vérifications ajoutées.
7. Mots et calculs séparés, « les deux membres » écrit partout.

Évaluation de 3e : 10 questions, e13, e14, e15, e16 et e18 (deux par leçon).

---

Texte d'origine :

# TikiMaths — Chapitre « Équations » — Lot 4 : 3e (e13 à e18)

---

## Leçon e13

* **ID** : e13
* **Titre** : Résoudre une équation produit nul
* **Niveau** : 3e
* **Facultative** : non
* **Objectif** : Tu sauras résoudre une équation du type (ax + b)(cx + d) = 0.
* **Programme** :
  * BO 2020, cycle 4 : « Résoudre algébriquement des équations du premier degré ou s’y ramenant (équations produits), en particulier des équations du type x² = a. »
* **Prérequis** : e9.

### P1 · Objectif
Tu sauras reconnaître une équation produit nul.
Tu sauras la résoudre en la séparant en deux équations du premier degré.

### P2 · Rappel
**Question 1**
Combien vaut ce produit ?
7 × 0
* A) 7
* B) 0 *(bonne réponse)*
* C) 1
* D) −7
*Explication* : Tout nombre multiplié par 0 donne 0.

**Question 2**
Quelle est la solution de cette équation ?
2x − 6 = 0
* A) −3
* B) 6
* C) 3 *(bonne réponse)*
* D) −6
*Explication* : On ajoute 6 aux deux membres (2x = 6), puis on divise par 2.

### P3 · Je découvre
On résout cette équation produit nul :
(x − 4)(x + 7) = 0

① Un produit est nul si l'un de ses facteurs est nul :
x − 4 = 0 ou x + 7 = 0
② On résout chaque équation :
x = 4 ou x = −7
③ Les solutions sont 4 et −7.

### P4 · Pas à pas
Résous cette équation :
(3x + 5)(2x − 9) = 0

* **Étape 1** : Vérifie que c'est un produit égal à 0.
  Les deux facteurs sont 3x + 5 et 2x − 9.
* **Étape 2** : Écris les deux équations du premier degré.
  3x + 5 = 0 ou 2x − 9 = 0
* **Étape 3** : Résous chaque équation séparément.
  3x = −5 donne x = −5/3.
  2x = 9 donne x = 4,5.
* **Étape 4** : Conclus.
  Les solutions sont −5/3 et 4,5.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Résous l'équation produit nul puis vérifie chaque solution.
* *Exemple corrigé* :
  (x + 6)(4x − 12) = 0
  x + 6 = 0 ou 4x − 12 = 0
  x = −6 ou 4x = 12
  x = −6 ou x = 3
  Vérification : (−6 + 6)(−24 − 12) = 0 et (3 + 6)(12 − 12) = 0.
* *Erreurs fréquentes d'élèves* :
  * Garder le signe du nombre dans la parenthèse : trouve x = 6 et x = −3.
  * Développer le produit au lieu d'utiliser la règle : obtient 4x² + 12x − 72 = 0 et reste bloqué.
  * N'écrire qu'une seule des deux solutions : donne seulement x = 3.

**Exercice en étapes**
* *Consigne type* : Résous l'équation produit nul en donnant les valeurs exactes.
* *Exemple corrigé* :
  x(7x − 2) = 0
  Étape 1 : Les deux facteurs sont x et 7x − 2.
  Étape 2 : x = 0 ou 7x − 2 = 0
  Étape 3 : x = 0 ou 7x = 2, soit x = 2/7.
  Étape 4 : Les solutions sont 0 et 2/7.
* *Erreurs fréquentes d'élèves* :
  * Oublier le facteur x seul devant la parenthèse : ne trouve que x = 2/7.
  * Inverser la fraction dans 7x = 2 : écrit x = 7/2.
  * Soustraire 2 au lieu d'ajouter 2 : trouve 7x = −2 puis x = −2/7.

### P6 · Démonstration
*Statut : propriété admise (règle du produit nul).*

Un produit de facteurs est nul si et seulement si au moins un de ses facteurs est nul.
Si A × B = 0, alors :
A = 0 ou B = 0
Condition : le second membre doit être égal à 0.

### P7 · Piège
Attention : cette règle ne fonctionne QUE si le produit est égal à 0 !

Équation :
(x − 1)(x − 2) = 6
Erreur fréquente : un élève écrit x − 1 = 6 ou x − 2 = 6.
Il trouve x = 7 ou x = 8.

Vérification avec 7 :
(7 − 1)(7 − 2) = 6 × 5 = 30
Or 30 ≠ 6 ! Il faut toujours un 0 dans le second membre.

### P8 · Je prépare mon bilan
1. Un produit de facteurs est [nul] si l'un au moins de ses facteurs vaut 0.
   *Mots pièges* : positif, négatif, entier.
   *Exemple* :
   (x − 3)(x + 8) = 0

2. Pour résoudre (ax + b)(cx + d) = 0, on résout deux équations du premier [degré].
   *Mots pièges* : membre, facteur, produit.
   *Exemple* :
   x − 3 = 0 ou x + 8 = 0

### P9 · Bilan
Règle du [[produit nul]] : un produit vaut 0 si un [[facteur]] vaut 0.
Si A × B = 0, alors A = 0 ou B = 0.
(x + 2)(3x − 1) = 0
x + 2 = 0 ou 3x − 1 = 0
Les solutions sont −2 et 1/3.

### P10 · Je vérifie
**Question 1**
Quelles sont les solutions de cette équation ?
(x − 5)(x + 9) = 0
* A) −5 et 9
* B) 5 et −9 *(bonne réponse)*
* C) 5 et 9
* D) −5 et −9
*Explication* : x − 5 = 0 donne 5 et x + 9 = 0 donne −9.

**Question 2**
Quelles sont les solutions de cette équation ?
x(5x + 3) = 0
* A) 0 et −3/5 *(bonne réponse)*
* B) 0 et 3/5
* C) 1 et −3/5
* D) −3/5 seulement
*Explication* : x = 0 ou 5x + 3 = 0, ce qui donne x = −3/5.

**Question 3**
Pour quelle équation peut-on appliquer directement la règle du produit nul ?
* A) (x − 2) + (x + 4) = 0
* B) (x − 2)(x + 4) = 1
* C) (2x − 1)(x + 3) = 0 *(bonne réponse)*
* D) 2x − 1 = x + 3
*Explication* : C'est la seule équation qui est un produit égal à 0.

---

## Leçon e14

* **ID** : e14
* **Titre** : Factoriser par un facteur commun pour résoudre une équation
* **Niveau** : 3e
* **Facultative** : non
* **Objectif** : Tu sauras factoriser par un facteur commun pour te ramener à une équation produit nul.
* **Programme** :
  * BO 2020, cycle 4 : « Résoudre algébriquement des équations du premier degré ou s’y ramenant (équations produits), en particulier des équations du type x² = a. »
* **Prérequis** : e13, Calcul littéral c15 (factorisation).

### P1 · Objectif
Tu sauras repérer un facteur commun dans une équation égale à 0.
Tu sauras factoriser pour obtenir une équation produit nul et la résoudre.

### P2 · Rappel
**Question 1**
Quelle est la forme factorisée de cette expression ?
x² + 5x
* A) x(x + 5) *(bonne réponse)*
* B) 5x²
* C) x(x + 1)
* D) 6x
*Explication* : Le facteur commun est x : x × x + x × 5 = x(x + 5).

**Question 2**
Quelle est la forme factorisée de cette expression ?
(x + 2)(3x − 1) + (x + 2)(x + 4)
* A) (x + 2)(4x + 3) *(bonne réponse)*
* B) (x + 2)(3x + 3)
* C) (x + 2)(2x − 5)
* D) 2(x + 2)(4x + 3)
*Explication* : On met (x + 2) en facteur : (3x − 1) + (x + 4) = 4x + 3.

### P3 · Je découvre
On résout cette équation :
x² − 6x = 0

① On repère le facteur commun x et on factorise :
x(x − 6) = 0
② On applique la règle du produit nul :
x = 0 ou x − 6 = 0
③ Les solutions sont 0 et 6.

### P4 · Pas à pas
Résous cette équation :
(x − 3)(2x + 1) + (x − 3)(x + 5) = 0

* **Étape 1** : Repère le facteur commun.
  C'est (x − 3).
* **Étape 2** : Factorise le membre de gauche.
  (x − 3)[(2x + 1) + (x + 5)] = 0
* **Étape 3** : Réduis dans les crochets.
  (x − 3)(3x + 6) = 0
* **Étape 4** : Résous l'équation produit nul.
  x − 3 = 0 ou 3x + 6 = 0.
  Les solutions sont 3 et −2.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Factorise par un facteur commun puis résous l'équation.
* *Exemple corrigé* :
  3x² + 15x = 0
  3x(x + 5) = 0
  3x = 0 ou x + 5 = 0
  x = 0 ou x = −5
  Vérification : 3 × 0² + 15 × 0 = 0 et 3 × (−5)² + 15 × (−5) = 75 − 75 = 0.
* *Erreurs fréquentes d'élèves* :
  * Diviser les deux membres par x : perd la solution x = 0 et ne trouve que x = −5.
  * Écrire 3x(x + 15) = 0 sans diviser 15 par 3 : trouve x = 0 et x = −15.
  * Trouver x = 3 pour 3x = 0 au lieu de x = 0.

**Exercice en étapes**
* *Consigne type* : Factorise, réduis, puis résous l'équation.
* *Exemple corrigé* :
  (2x + 1)(x + 4) − (2x + 1)(3x − 2) = 0
  Étape 1 : Facteur commun (2x + 1) :
  (2x + 1)[(x + 4) − (3x − 2)] = 0
  Étape 2 : On supprime les parenthèses avec le signe moins :
  (2x + 1)(x + 4 − 3x + 2) = 0
  (2x + 1)(−2x + 6) = 0
  Étape 3 : 2x + 1 = 0 ou −2x + 6 = 0.
  Les solutions sont −0,5 et 3.
* *Erreurs fréquentes d'élèves* :
  * Oublier de changer le signe de −2 : trouve (2x + 1)(−2x + 2) = 0 et obtient x = 1 au lieu de 3.
  * Additionner au lieu de soustraire : trouve (2x + 1)(4x + 2) = 0 et obtient x = −0,5 seulement.
  * Garder le facteur commun au carré : écrit (2x + 1)²(−2x + 6) = 0.

### P6 · Démonstration
*Statut : propriété démontrée (distributivité simple + règle du produit nul).*

Pour tous nombres k, a et b :
ka + kb = k(a + b)
Factoriser transforme une somme égale à 0 en un produit égal à 0, sans changer les solutions.

### P7 · Piège
Ne jamais diviser les deux membres par x !
x² = 4x
Diviser par x donne x = 4 et fait perdre la solution 0 (0² = 4 × 0).
On soustrait 4x puis on factorise :
x(x − 4) = 0
Les solutions sont 0 et 4.

### P8 · Je prépare mon bilan
1. Pour résoudre une équation avec x², on la ramène à un second membre égal à [zéro].
   *Mots pièges* : un, deux, dix.
   *Exemple* :
   x² − 8x = 0

2. On [factorise] par le facteur commun pour obtenir une équation produit nul.
   *Mots pièges* : développe, divise, soustrait.
   *Exemple* :
   x(x − 8) = 0

### P9 · Bilan
Pour résoudre une équation avec un [[facteur commun]] :
1. On met le second membre à 0.
2. On [[factorise]] pour obtenir un [[produit nul]].
x² − 9x = 0
x(x − 9) = 0
Les solutions sont 0 et 9.

### P10 · Je vérifie
**Question 1**
Quelles sont les solutions de cette équation ?
x² + 7x = 0
* A) 0 et 7
* B) −7 seulement
* C) 0 et −7 *(bonne réponse)*
* D) 1 et −7
*Explication* : x(x + 7) = 0 donne x = 0 ou x = −7.

**Question 2**
Quelles sont les solutions de cette équation ?
2x² − 6x = 0
* A) 0 et 3 *(bonne réponse)*
* B) 0 et −3
* C) 2 et 3
* D) 0 et 6
*Explication* : 2x(x − 3) = 0 donne 2x = 0 (soit 0) ou x − 3 = 0 (soit 3).

**Question 3**
Quelles sont les solutions de cette équation ?
(x − 1)(x + 2) + (x − 1)(2x + 7) = 0
* A) 1 et 3
* B) −1 et −3
* C) 1 et −9
* D) 1 et −3 *(bonne réponse)*
*Explication* : (x − 1)(3x + 9) = 0 donne x = 1 ou 3x = −9 (soit x = −3).

---

## Leçon e15

* **ID** : e15
* **Titre** : Factoriser avec a² − b² pour résoudre une équation
* **Niveau** : 3e
* **Facultative** : non
* **Objectif** : Tu sauras factoriser avec a² − b² pour te ramener à une équation produit nul.
* **Programme** :
  * BO 2020, cycle 4 : « Résoudre algébriquement des équations du premier degré ou s’y ramenant (équations produits), en particulier des équations du type x² = a. »
  * Éduscol, repères de 3e (hors BO) : « La factorisation d’une expression du type a² - b² permet de résoudre des équations produits se ramenant au premier degré (notamment des équations du type x² = a en lien avec la racine carrée). »
* **Prérequis** : e13, Calcul littéral c21 (factorisation a² − b²).

### P1 · Objectif
Tu sauras reconnaître une différence de deux carrés dans une équation.
Tu sauras la factoriser avec a² − b² = (a − b)(a + b) pour la résoudre.

### P2 · Rappel
**Question 1**
Quelle est la forme factorisée de cette expression ?
x² − 25
* A) (x − 5)²
* B) (x − 25)(x + 25)
* C) (x − 5)(x + 5) *(bonne réponse)*
* D) (x + 5)²
*Explication* : 25 = 5², donc x² − 5² = (x − 5)(x + 5).

**Question 2**
Quelle est la forme factorisée de cette expression ?
9x² − 16
* A) (3x − 4)(3x + 4) *(bonne réponse)*
* B) (9x − 4)(9x + 4)
* C) (3x − 16)(3x + 16)
* D) (3x − 4)²
*Explication* : 9x² = (3x)² et 16 = 4², donc (3x − 4)(3x + 4).

### P3 · Je découvre
On résout cette équation :
x² − 49 = 0

① On reconnaît a² − b² avec a = x et b = 7 :
(x − 7)(x + 7) = 0
② On applique la règle du produit nul :
x − 7 = 0 ou x + 7 = 0
③ Les solutions sont 7 et −7.

### P4 · Pas à pas
Résous cette équation :
(x + 2)² − 9 = 0

* **Étape 1** : Reconnais a² − b².
  a = x + 2 et b = 3 (car 9 = 3²).
* **Étape 2** : Factorise avec (a − b)(a + b).
  [(x + 2) − 3][(x + 2) + 3] = 0
* **Étape 3** : Réduis chaque facteur.
  (x − 1)(x + 5) = 0
* **Étape 4** : Résous l'équation produit nul.
  x − 1 = 0 ou x + 5 = 0.
  Les solutions sont 1 et −5.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Factorise avec a² − b² puis résous l'équation.
* *Exemple corrigé* :
  4x² − 81 = 0
  (2x − 9)(2x + 9) = 0
  2x − 9 = 0 ou 2x + 9 = 0
  x = 4,5 ou x = −4,5
  Vérification : 4 × 4,5² − 81 = 81 − 81 = 0 et 4 × (−4,5)² − 81 = 0.
* *Erreurs fréquentes d'élèves* :
  * Oublier de prendre la racine carrée de 4 : écrit (4x − 9)(4x + 9) = 0 et trouve 2,25 et −2,25.
  * Oublier la solution négative : donne seulement x = 4,5.
  * Écrire (2x − 81)(2x + 81) = 0 et trouve 40,5 et −40,5.

**Exercice en étapes**
* *Consigne type* : Factorise à l'aide de a² − b², réduis, puis résous l'équation.
* *Exemple corrigé* :
  (3x − 1)² − 16 = 0
  Étape 1 : a = 3x − 1 et b = 4.
  Étape 2 : (3x − 1 − 4)(3x − 1 + 4) = 0
  Étape 3 : (3x − 5)(3x + 3) = 0
  Étape 4 : 3x − 5 = 0 ou 3x + 3 = 0.
  Les solutions sont 5/3 et −1.
* *Erreurs fréquentes d'élèves* :
  * Utiliser 16 au lieu de 4 : écrit (3x − 17)(3x + 15) = 0 et trouve 17/3 et −5.
  * Développer l'expression : obtient 9x² − 6x − 15 = 0 et reste bloqué.
  * Mal réduire −1 + 4 : écrit (3x − 5)(3x + 5) = 0 et trouve 5/3 et −5/3.

### P6 · Démonstration
*Statut : propriété démontrée (identité remarquable + produit nul).*

Pour tous nombres a et b :
(a − b)(a + b) = a² + ab − ba − b² = a² − b²
Ainsi, a² − b² = 0 équivaut à (a − b)(a + b) = 0, soit a = b ou a = −b.

### P7 · Piège
Attention : a² + b² = 0 ne se factorise PAS avec a² − b² !

Équation :
x² + 9 = 0
Erreur fréquente : un élève écrit (x − 3)(x + 3) = 0 et trouve 3 et −3.

Vérification avec 3 :
3² + 9 = 9 + 9 = 18
Or 18 ≠ 0 ! Un carré est toujours positif ou nul, donc x² + 9 ⩾ 9 : aucune solution.

### P8 · Je prépare mon bilan
1. Pour factoriser une différence de deux carrés, on utilise une identité [remarquable].
   *Mots pièges* : simple, négative, linéaire.
   *Exemple* :
   x² − 36 = (x − 6)(x + 6)

2. Une somme d'un carré et d'un nombre strictement positif égale à 0 n'a aucune [solution].
   *Mots pièges* : parenthèse, fraction, factorisation.
   *Exemple* :
   x² + 4 = 0 est impossible.

### P9 · Bilan
Pour résoudre une équation de la forme a² − b² = 0 :
On [[factorise]] : (a − b)(a + b) = 0.
On résout ensuite l'équation [[produit nul]].
x² − 64 = 0
(x − 8)(x + 8) = 0
Les solutions sont 8 et −8.

### P10 · Je vérifie
**Question 1**
Quelles sont les solutions de cette équation ?
x² − 100 = 0
* A) 10 seulement
* B) 50 et −50
* C) 10 et −10 *(bonne réponse)*
* D) Aucune solution
*Explication* : (x − 10)(x + 10) = 0 donne 10 et −10.

**Question 2**
Quelles sont les solutions de cette équation ?
9x² − 1 = 0
* A) 1/3 et −1/3 *(bonne réponse)*
* B) 1/9 et −1/9
* C) 3 et −3
* D) 1 et −1
*Explication* : (3x − 1)(3x + 1) = 0 donne 1/3 et −1/3.

**Question 3**
Quelles sont les solutions de cette équation ?
(x − 4)² − 25 = 0
* A) 9 et 1
* B) 9 et −1 *(bonne réponse)*
* C) 29 et −21
* D) −9 et 1
*Explication* : (x − 4 − 5)(x − 4 + 5) = (x − 9)(x + 1) = 0, soit 9 et −1.

---

## Leçon e16

* **ID** : e16
* **Titre** : Résoudre une équation du type x² = a
* **Niveau** : 3e
* **Facultative** : non
* **Objectif** : Tu sauras trouver le nombre de solutions de x² = a selon le signe de a et les écrire avec une racine carrée.
* **Programme** :
  * BO 2020, cycle 4 : « Résoudre algébriquement des équations du premier degré ou s’y ramenant (équations produits), en particulier des équations du type x² = a. »
  * BO 2020, cycle 4 : « À l’occasion d’activités de recherche, ils peuvent rencontrer des nombres irrationnels, par exemple dans l’utilisation du théorème de Pythagore ou la résolution d’équations de la forme x² = a. »
  * Éduscol, repères de 3e (hors BO) : « La factorisation d’une expression du type a² - b² permet de résoudre des équations produits se ramenant au premier degré (notamment des équations du type x² = a en lien avec la racine carrée). »
* **Prérequis** : e15, racine carrée.

### P1 · Objectif
Tu sauras déterminer le nombre de solutions de x² = a selon le signe de a.
Tu sauras écrire les solutions exactes avec le symbole √.

### P2 · Rappel
**Question 1**
Combien vaut ce calcul ?
(−6)²
* A) −36
* B) −12
* C) 36 *(bonne réponse)*
* D) 12
*Explication* : (−6) × (−6) = 36 : le carré d'un nombre négatif est positif.

**Question 2**
Quel nombre positif a pour carré 11 ?
* A) 5,5
* B) √11 *(bonne réponse)*
* C) 121
* D) 11
*Explication* : Par définition, √11 est le nombre positif dont le carré vaut 11.

### P3 · Je découvre
Les trois cas pour résoudre x² = a :
① Si a > 0 : x² = 13 a deux solutions, √13 et −√13.
② Si a = 0 : x² = 0 a une seule solution, 0.
③ Si a < 0 : x² = −5 n'a aucune solution.
(Un carré n'est jamais négatif.)

### P4 · Pas à pas
Résous cette équation :
3x² − 7 = 29

* **Étape 1** : Isole le terme en x².
  3x² = 36
* **Étape 2** : Divise par 3.
  x² = 12
* **Étape 3** : Regarde le signe de 12.
  12 > 0, donc il y a deux solutions.
* **Étape 4** : Écris les solutions exactes.
  x = √12 ou x = −√12.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Donne le nombre de solutions puis résous l'équation.
* *Exemple corrigé* :
  x² = 81
  81 > 0, donc il y a deux solutions :
  x = √81 = 9 ou x = −√81 = −9.
  Vérification : 9² = 81 et (−9)² = 81.
* *Erreurs fréquentes d'élèves* :
  * Oublier la solution négative : écrit seulement x = 9.
  * Diviser par 2 au lieu de prendre la racine carrée : écrit x = 40,5.
  * Écrire √(−81) pour la deuxième solution au lieu de −√81.

**Exercice en étapes**
* *Consigne type* : Ramène l'équation à la forme x² = a, puis résous-la.
* *Exemple corrigé* :
  2x² + 11 = 5
  Étape 1 : On soustrait 11 aux deux membres :
  2x² = −6
  Étape 2 : On divise par 2 :
  x² = −3
  Étape 3 : −3 < 0, or un carré est toujours positif ou nul.
  Cette équation n'a aucune solution.
* *Erreurs fréquentes d'élèves* :
  * Écrire x = √(−3) ou x = −√3 alors que (−√3)² = 3 ≠ −3.
  * Oublier le signe moins dans 5 − 11 : trouve 2x² = 6 puis x = √3 et −√3.
  * Prendre la racine carrée avant d'isoler x².

### P6 · Démonstration
*Statut : propriété démontrée (lien avec a² − b² = 0 pour a > 0).*

Si a > 0, alors a = (√a)².
L'équation x² = a s'écrit :
x² − (√a)² = 0
(x − √a)(x + √a) = 0
On obtient bien exactement deux solutions : √a et −√a.

### P7 · Piège
Attention à la place du signe moins avec la racine carrée !

Équation :
x² = −16
Erreur fréquente : un élève répond x = −4.

Vérification avec −4 :
(−4)² = (−4) × (−4) = 16
Or 16 ≠ −16 ! L'équation x² = −16 n'a aucune solution.

### P8 · Je prépare mon bilan
1. Si a est strictement positif, l'équation x² = a possède [deux] solutions opposées.
   *Mots pièges* : une, aucune, trois.
   *Exemple* :
   x² = 7
   Solutions : √7 et −√7.

2. Si a est strictement [négatif], l'équation x² = a n'a aucune solution.
   *Mots pièges* : positif, nul, entier.
   *Exemple* :
   x² = −9
   Aucune solution.

### P9 · Bilan
Pour résoudre x² = a, on regarde le [[signe]] de a :
• Si a > 0 : deux solutions, [[√a]] et [[−√a]].
• Si a = 0 : une solution, 0.
• Si a < 0 : aucune solution.
x² = 17
Solutions : √17 et −√17.

### P10 · Je vérifie
**Question 1**
Combien de solutions possède cette équation ?
x² = −25
* A) 2 solutions
* B) 1 solution
* C) 0 solution *(bonne réponse)*
* D) Une infinité
*Explication* : Un carré ne peut jamais être négatif, donc il n'y a aucune solution.

**Question 2**
Quelles sont les solutions exactes de cette équation ?
x² = 15
* A) 7,5 et −7,5
* B) √15 seulement
* C) √15 et −√15 *(bonne réponse)*
* D) 225 et −225
*Explication* : 15 > 0, donc les deux solutions exactes sont √15 et −√15.

**Question 3**
Quelles sont les solutions de cette équation ?
5x² − 20 = 0
* A) 2 et −2 *(bonne réponse)*
* B) 4 et −4
* C) √20 et −√20
* D) Aucune solution
*Explication* : 5x² = 20 donne x² = 4, donc x = 2 ou x = −2.

---

## Leçon e17 *(facultative — exigible rentrée 2028)*

* **ID** : e17
* **Titre** : Résoudre une inéquation du type ax ⩾ b
* **Niveau** : 3e
* **Facultative** : oui *(exigible rentrée 2028)*
* **Objectif** : Tu sauras résoudre analytiquement (y compris avec multiplication par un négatif) et graphiquement une inéquation ax ⩾ b, et représenter ses solutions sur une droite graduée.
* **Programme** :
  * BO 2026, 3e (facultative, exigible rentrée 2028) : « Résoudre analytiquement et graphiquement une inéquation du premier degré du type ax ≥ b. »
* **Prérequis** : e8, ordre et multiplication par un nombre négatif, fonctions linéaires.

### P1 · Objectif
Tu sauras résoudre une inéquation ax ⩾ b par le calcul et sur un graphique.
Tu sauras représenter les solutions sur une droite graduée.

### P2 · Rappel
**Question 1**
Lequel de ces nombres vérifie l'inégalité x ⩾ −2 ?
* A) −5
* B) −3
* C) −1 *(bonne réponse)*
* D) −10
*Explication* : −1 est plus grand que −2, donc −1 ⩾ −2.

**Question 2**
On sait que 2 < 5. Si on multiplie les deux membres par −1, que devient l'inégalité ?
* A) −2 < −5
* B) −2 > −5 *(bonne réponse)*
* C) −2 = −5
* D) 2 > −5
*Explication* : Sur la droite graduée, −2 est à droite de −5, donc le sens change.

### P3 · Je découvre
① Coefficient positif (le sens reste le même) :
3x ⩾ 12
x ⩾ 4
② Coefficient négatif (le sens s'inverse) :
−2x ⩾ 10
x ⩽ −5
③ Sur la droite graduée, le crochet est tourné vers les solutions.

### P4 · Pas à pas
Résous graphiquement et par le calcul :
−3x ⩾ 6

* **Étape 1** : Par le calcul, divise par −3 (< 0).
  Le sens de l'inégalité change : x ⩽ −2.
* **Étape 2** : Graphiquement, trace la droite de f(x) = −3x.
  Repère l'ordonnée 6 sur l'axe vertical.
* **Étape 3** : Lis les abscisses des points de la droite situés au-dessus de 6.
  Ce sont tous les nombres x ⩽ −2.
* **Étape 4** : Représente sur une droite graduée.
  [hachuré à gauche de −2 ; crochet ] tourné vers la gauche en −2]

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Résous l'inéquation et décris les solutions sur une droite graduée.
* *Exemple corrigé* :
  4x ⩾ −20
  4 > 0, donc on divise par 4 sans changer le sens :
  x ⩾ −5
  Droite graduée : tous les nombres à droite de −5, crochet [ tourné vers la droite en −5.
  Vérification avec x = 0 : 4 × 0 = 0 ⩾ −20 (vrai).
* *Erreurs fréquentes d'élèves* :
  * Changer le sens parce que −20 est négatif : écrit x ⩽ −5 alors que 4 est positif.
  * Soustraire 4 au lieu de diviser : écrit x ⩾ −24.
  * Tourner le crochet vers les nombres refusés.

**Exercice en étapes**
* *Consigne type* : Résous l'inéquation avec un coefficient négatif puis teste une valeur.
* *Exemple corrigé* :
  −7x ⩾ 21
  Étape 1 : Le coefficient −7 est négatif.
  Étape 2 : On divise par −7 et on inverse le sens :
  x ⩽ 21 ÷ (−7)
  x ⩽ −3
  Étape 3 : Vérification avec x = −4 : −7 × (−4) = 28 ⩾ 21 (vrai).
* *Erreurs fréquentes d'élèves* :
  * Oublier d'inverser le sens : écrit x ⩾ −3 (or pour x = 0, 0 ⩾ 21 est faux).
  * Oublier le signe moins dans la division : écrit x ⩽ 3.
  * Ajouter 7 au lieu de diviser : écrit x ⩾ 28.

### P6 · Démonstration
*Statut : propriété admise (ordre et multiplication).*

Multiplier ou diviser les deux membres d'une inégalité par un nombre :
• strictement positif conserve le sens ;
• strictement négatif inverse le sens.
Condition : on ne divise jamais par 0.

### P7 · Piège
Attention : seul le signe du nombre par lequel on DIVISE compte !

Inéquation :
−5x ⩾ −15
Erreur fréquente : un élève oublie de changer le sens et écrit x ⩾ 3.

Vérification avec x = 4 (qui vérifie 4 ⩾ 3) :
−5 × 4 = −20
Or −20 est plus petit que −15 !
On divise par −5 (< 0), donc x ⩽ 3.

### P8 · Je prépare mon bilan
1. Quand on divise les deux membres d'une inéquation par un nombre négatif, le [sens] de l'inégalité change.
   *Mots pièges* : signe, membre, crochet.
   *Exemple* :
   −2x ⩾ 8
   x ⩽ −4

2. Pour représenter les solutions sur une droite graduée, un [crochet] indique si la borne est incluse.
   *Mots pièges* : point, flèche, trait.
   *Exemple* :
   Pour x ⩾ 4, la borne 4 est incluse.

### P9 · Bilan
Pour résoudre ax ⩾ b (a ≠ 0), on divise par a :
• Si a > 0 : le [[sens]] reste le même.
• Si a < 0 : le [[sens]] s'inverse.
On représente sur une [[droite graduée]] avec un [[crochet]].
−4x ⩾ 12
x ⩽ −3

### P10 · Je vérifie
**Question 1**
Quelles sont les solutions de cette inéquation ?
6x ⩾ −18
* A) x ⩽ −3
* B) x ⩾ −3 *(bonne réponse)*
* C) x ⩾ 3
* D) x ⩾ −24
*Explication* : On divise par 6 (> 0), le sens ne change pas : x ⩾ −3.

**Question 2**
Quelles sont les solutions de cette inéquation ?
−3x ⩾ 15
* A) x ⩾ −5
* B) x ⩽ 5
* C) x ⩽ −5 *(bonne réponse)*
* D) x ⩾ 5
*Explication* : On divise par −3 (< 0), le sens s'inverse : x ⩽ −5.

**Question 3**
Sur le graphique de f(x) = 2x, comment lit-on les solutions de 2x ⩾ 6 ?
* A) Les abscisses où la droite est au-dessus de y = 6 *(bonne réponse)*
* B) Les abscisses où la droite est en dessous de y = 6
* C) Uniquement le point d'abscisse 3
* D) Les ordonnées supérieures à 6
*Explication* : On cherche les valeurs de x telles que f(x) ⩾ 6.

---

## Leçon e18

* **ID** : e18
* **Titre** : Résoudre un problème par une équation (Brevet)
* **Niveau** : 3e
* **Facultative** : non
* **Objectif** : Tu sauras modéliser un problème géométrique ou concret par une équation et interpréter la solution.
* **Programme** :
  * BO 2020, cycle 4 : « Résoudre algébriquement des équations du premier degré ou s’y ramenant (équations produits), en particulier des équations du type x² = a. »
* **Prérequis** : e12, e13, e14, e15, e16.

### P1 · Objectif
Tu sauras modéliser un problème de niveau Brevet par une équation du 1er ou du 2nd degré.
Tu sauras écarter une solution qui n'a pas de sens dans le contexte.

### P2 · Rappel
**Question 1**
Un carré a pour côté x + 3. Quelle est son aire ?
* A) 4(x + 3)
* B) x² + 9
* C) (x + 3)² *(bonne réponse)*
* D) 2(x + 3)
*Explication* : L'aire d'un carré vaut côté × côté, soit (x + 3)².

**Question 2**
Si x désigne une longueur en cm, quelle solution de x² = 25 convient au problème ?
* A) 5 et −5
* B) −5 seulement
* C) 5 seulement *(bonne réponse)*
* D) Aucune
*Explication* : Une longueur est toujours positive, donc on garde uniquement 5.

### P3 · Je découvre
Un carré de côté x cm a la même aire qu'un rectangle de longueur x + 4 cm et de largeur x − 2 cm.
Quelle est la valeur de x ?

① On écrit l'égalité des aires :
x² = (x + 4)(x − 2)
② On développe et on simplifie les x² :
x² = x² + 2x − 8
0 = 2x − 8
③ On trouve x = 4. Vérification : 4² = 16 et 8 × 2 = 16 cm².

### P4 · Pas à pas
On agrandit un carré de côté x cm en ajoutant 2 cm à son côté. Son aire vaut alors 49 cm².
Quelle était la longueur x du côté initial ?

* **Étape 1** : Traduis l'énoncé par une équation.
  (x + 2)² = 49
* **Étape 2** : Ramène à 0 et factorise avec a² − b².
  (x + 2)² − 7² = 0
  (x − 5)(x + 9) = 0
* **Étape 3** : Résous l'équation produit nul.
  x = 5 ou x = −9.
* **Étape 4** : Interprète dans le contexte.
  Une longueur est positive, donc x = 5 cm. Vérification : (5 + 2)² = 49 cm².

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Mets ce programme de calcul en équation et trouve tous les nombres de départ possibles.
* *Exemple corrigé* :
  Programme : choisir un nombre x, soustraire 3, élever au carré, puis soustraire 16.
  Pour quels nombres de départ obtient-on 0 ?
  (x − 3)² − 16 = 0
  (x − 3 − 4)(x − 3 + 4) = 0
  (x − 7)(x + 1) = 0
  x = 7 ou x = −1.
  Vérification : (7 − 3)² − 16 = 0 et (−1 − 3)² − 16 = 0.
* *Erreurs fréquentes d'élèves* :
  * Oublier la solution négative −1 alors qu'un programme de calcul accepte les nombres négatifs.
  * Écrire x² − 3² − 16 = 0 en oubliant les parenthèses : trouve x = 5 et x = −5.
  * Factoriser avec 16 au lieu de 4 : trouve x = 19 et x = −13.

**Exercice en étapes**
* *Consigne type* : Modélise cette situation géométrique, résous l'équation et conclus.
* *Exemple corrigé* :
  Un carré a un côté de x cm. Son aire est égale à 5 fois son côté. Quelle est la valeur de x ?
  Étape 1 : Aire = x², 5 fois le côté = 5x.
  Étape 2 : x² = 5x, soit x² − 5x = 0.
  Étape 3 : x(x − 5) = 0 donne x = 0 ou x = 5.
  Étape 4 : Pour un vrai carré (x > 0), le côté mesure 5 cm.
  Vérification : aire 25 cm² et 5 × 5 = 25.
* *Erreurs fréquentes d'élèves* :
  * Confondre aire et périmètre : écrit 4x = 5x et trouve x = 0.
  * Garder x = 0 comme côté d'un carré.
  * Diviser par x directement sans expliquer pourquoi x ≠ 0.

### P7 · Piège
Attention : toutes les solutions mathématiques ne sont pas valides dans un problème !

Problème : L'aire d'un carré de côté x cm vaut 36 cm².
Équation :
x² = 36
Solutions mathématiques : 6 et −6.

Erreur fréquente : conclure « Le côté mesure 6 cm ou −6 cm ».
Une longueur est toujours positive !
La seule réponse au problème est 6 cm.

### P8 · Je prépare mon bilan
1. Dans un problème de géométrie, une longueur est toujours [positive].
   *Mots pièges* : négative, nulle, impossible.
   *Exemple* :
   Pour x² = 64, le côté mesure 8 cm.

2. Dans un programme de calcul, un nombre de départ peut être positif ou [négatif].
   *Mots pièges* : géométrique, impossible, interdit.
   *Exemple* :
   (x − 1)(x + 4) = 0 donne 1 et −4.

### P9 · Bilan
Pour un problème de niveau Brevet :
1. Exprimer les grandeurs en fonction de x et écrire l'[[équation]].
2. Choisir la bonne méthode (1er degré, [[produit nul]], [[x² = a]]).
3. [[Interpréter]] : écarter les solutions impossibles (longueur négative).
4. [[Vérifier]] le résultat dans l'énoncé et conclure.

### P10 · Je vérifie
**Question 1**
L'aire d'un carré de côté x cm est égale à 18 cm². Quelle est la longueur exacte de son côté ?
* A) √18 cm et −√18 cm
* B) 9 cm
* C) √18 cm *(bonne réponse)*
* D) 4,5 cm
*Explication* : x² = 18 donne √18 et −√18 ; une longueur est positive, donc √18 cm.

**Question 2**
Un programme de calcul donne l'expression (x − 2)(x + 5). Pour quels nombres de départ obtient-on 0 ?
* A) 2 seulement
* B) 2 et −5 *(bonne réponse)*
* C) −2 et 5
* D) 0 seulement
*Explication* : Dans un programme de calcul, les deux solutions 2 et −5 conviennent.

**Question 3**
Un carré de côté x cm a la même aire qu'un rectangle de dimensions x + 3 cm et x − 1 cm. Quelle est la valeur de x ?
* A) 1,5 cm *(bonne réponse)*
* B) 3 cm
* C) 2 cm
* D) 4 cm
*Explication* : x² = x² + 2x − 3 donne 2x = 3, soit x = 1,5 cm (aire : 2,25 cm²).

---

## Vérification obligatoire (Lot 4 : e13 à e18)

### 1. Tableau de contrôle des questions à choix (P2 et P10)

| Leçon | Quiz | Question | Choix A | Choix B | Choix C | Choix D | Bonne réponse | Contrôle (4 valeurs/solutions distinctes) |
|---|---|---|---|---|---|---|---|---|
| e13 | P2 | Q1 (7 × 0) | 7 | 0 | 1 | −7 | B (0) | OK |
| e13 | P2 | Q2 (2x − 6 = 0) | −3 | 6 | 3 | −6 | C (3) | OK |
| e13 | P10 | Q1 ((x − 5)(x + 9) = 0) | −5 ; 9 | 5 ; −9 | 5 ; 9 | −5 ; −9 | B (5 ; −9) | OK |
| e13 | P10 | Q2 (x(5x + 3) = 0) | 0 ; −3/5 | 0 ; 3/5 | 1 ; −3/5 | −3/5 | A (0 ; −3/5) | OK |
| e13 | P10 | Q3 (produit nul) | sol. −1 | sol. −1 ± √10 | sol. 0,5 ; −3 | sol. 4 | C | OK (4 ensembles de solutions distincts) |
| e14 | P2 | Q1 (x² + 5x, x = 2) | 14 | 20 | 6 | 12 | A (14) | OK |
| e14 | P2 | Q2 (fact., x = 2) | 44 | 36 | −4 | 88 | A (44) | OK |
| e14 | P10 | Q1 (x² + 7x = 0) | 0 ; 7 | −7 | 0 ; −7 | 1 ; −7 | C (0 ; −7) | OK |
| e14 | P10 | Q2 (2x² − 6x = 0) | 0 ; 3 | 0 ; −3 | 2 ; 3 | 0 ; 6 | A (0 ; 3) | OK |
| e14 | P10 | Q3 (facteur commun) | 1 ; 3 | −1 ; −3 | 1 ; −9 | 1 ; −3 | D (1 ; −3) | OK |
| e15 | P2 | Q1 (x² − 25, x = 2) | 9 | −621 | −21 | 49 | C (−21) | OK |
| e15 | P2 | Q2 (9x² − 16, x = 2) | 20 | 308 | −220 | 4 | A (20) | OK |
| e15 | P10 | Q1 (x² − 100 = 0) | 10 | 50 ; −50 | 10 ; −10 | ∅ | C (10 ; −10) | OK |
| e15 | P10 | Q2 (9x² − 1 = 0) | 1/3 ; −1/3 | 1/9 ; −1/9 | 3 ; −3 | 1 ; −1 | A (1/3 ; −1/3) | OK |
| e15 | P10 | Q3 ((x − 4)² − 25 = 0) | 9 ; 1 | 9 ; −1 | 29 ; −21 | −9 ; 1 | B (9 ; −1) | OK |
| e16 | P2 | Q1 ((−6)²) | −36 | −12 | 36 | 12 | C (36) | OK |
| e16 | P2 | Q2 (carré 11) | 5,5 | √11 | 121 | 11 | B (√11) | OK |
| e16 | P10 | Q1 (x² = −25) | 2 | 1 | 0 | ∞ | C (0) | OK |
| e16 | P10 | Q2 (x² = 15) | ±7,5 | √15 | ±√15 | ±225 | C (±√15) | OK |
| e16 | P10 | Q3 (5x² − 20 = 0) | ±2 | ±4 | ±√20 | ∅ | A (±2) | OK |
| e17 | P2 | Q1 (x ⩾ −2) | −5 | −3 | −1 | −10 | C (−1) | OK |
| e17 | P2 | Q2 (2 < 5 × (−1)) | −2 < −5 | −2 > −5 | −2 = −5 | 2 > −5 | B (−2 > −5) | OK |
| e17 | P10 | Q1 (6x ⩾ −18) | x ⩽ −3 | x ⩾ −3 | x ⩾ 3 | x ⩾ −24 | B (x ⩾ −3) | OK |
| e17 | P10 | Q2 (−3x ⩾ 15) | x ⩾ −5 | x ⩽ 5 | x ⩽ −5 | x ⩾ 5 | C (x ⩽ −5) | OK |
| e17 | P10 | Q3 (graphique) | au-dessus | en dessous | x = 3 | ordonnées | A | OK |
| e18 | P2 | Q1 (aire, x = 2) | 20 | 13 | 25 | 10 | C (25) | OK |
| e18 | P2 | Q2 (longueur) | ±5 | −5 | 5 | ∅ | C (5) | OK |
| e18 | P10 | Q1 (aire 18) | ±√18 | 9 | √18 | 4,5 | C (√18) | OK |
| e18 | P10 | Q2 (prog.) | 2 | 2 ; −5 | −2 ; 5 | 0 | B (2 ; −5) | OK |
| e18 | P10 | Q3 (aire) | 1,5 | 3 | 2 | 4 | A (1,5) | OK |

### 2. Vérification de chaque solution dans l'équation de départ

* **e13** :
  * P3 : (4 − 4)(4 + 7) = 0 ; (−7 − 4)(−7 + 7) = 0 (OK)
  * P4 : (3 × (−5/3) + 5)(−10/3 − 9) = 0 ; (13,5 + 5)(2 × 4,5 − 9) = 0 (OK)
  * P5 direct : (−6 + 6)(−36) = 0 ; 9 × (12 − 12) = 0 (OK)
  * P5 étapes : 0 × (−2) = 0 ; (2/7)(2 − 2) = 0 (OK)
  * P9 : (−2 + 2)(−7) = 0 ; (7/3)(1 − 1) = 0 (OK)
* **e14** :
  * P3 : 0² − 0 = 0 ; 6² − 36 = 0 (OK)
  * P4 : (3 − 3)(7) + (3 − 3)(8) = 0 ; (−5)(−3) + (−5)(3) = 15 − 15 = 0 (OK)
  * P5 direct : 3 × 0 + 0 = 0 ; 3 × 25 − 75 = 0 (OK)
  * P5 étapes : (0)(3,5) − (0)(−3,5) = 0 ; (7)(7) − (7)(7) = 0 (OK)
  * P7 : 0² = 0 ; 4² = 16 = 4 × 4 (OK)
  * P9 : 0² − 0 = 0 ; 9² − 81 = 0 (OK)
* **e15** :
  * P3 : 7² − 49 = 0 ; (−7)² − 49 = 0 (OK)
  * P4 : (1 + 2)² − 9 = 0 ; (−5 + 2)² − 9 = 9 − 9 = 0 (OK)
  * P5 direct : 4 × 4,5² − 81 = 0 ; 4 × (−4,5)² − 81 = 0 (OK)
  * P5 étapes : (5 − 1)² − 16 = 0 ; (−3 − 1)² − 16 = 16 − 16 = 0 (OK)
  * P9 : 8² − 64 = 0 ; (−8)² − 64 = 0 (OK)
* **e16** :
  * P3 : (√13)² = 13 ; (−√13)² = 13 ; 0² = 0 (OK)
  * P4 : 3 × (√12)² − 7 = 36 − 7 = 29 ; 3 × (−√12)² − 7 = 29 (OK)
  * P5 direct : 9² = 81 ; (−9)² = 81 (OK)
  * P5 étapes : 2x² + 11 = 5 → x² = −3 < 0 → ∅ (OK)
  * P9 : (√17)² = 17 ; (−√17)² = 17 (OK)
* **e17** :
  * P3 : 3 × 4 = 12 ⩾ 12 ; −2 × (−5) = 10 ⩾ 10 (OK)
  * P4 : −3 × (−2) = 6 ⩾ 6 et pour x = −3, −3 × (−3) = 9 ⩾ 6 (OK)
  * P5 direct : 4 × (−5) = −20 ⩾ −20 et pour x = 0, 0 ⩾ −20 (OK)
  * P5 étapes : −7 × (−3) = 21 ⩾ 21 et pour x = −4, 28 ⩾ 21 (OK)
  * P7 : −5 × 3 = −15 ⩾ −15 et pour x = 0, 0 ⩾ −15 (OK)
  * P9 : −4 × (−3) = 12 ⩾ 12 et pour x = −4, 16 ⩾ 12 (OK)
* **e18** (équations + vérification dans l'énoncé) :
  * P3 : x = 4 → carré 4 × 4 = 16 cm², rectangle 8 × 2 = 16 cm² (OK)
  * P4 : x = 5 → (5 + 2)² = 7² = 49 cm² (OK)
  * P5 direct : (7 − 3)² − 16 = 0 et (−1 − 3)² − 16 = 0 (OK)
  * P5 étapes : x = 5 → aire 5² = 25 cm² et 5 × 5 = 25 (OK)
  * P10 Q3 : x = 1,5 → carré 1,5² = 2,25 cm², rectangle 4,5 × 0,5 = 2,25 cm² (OK)