# Équations, lot 3 : 4e (e10 à e12), intégré le 27/12/2026 (build 110)

Texte de Gemini, corrigé. **Version finale : `js/2-course-eq4b.js`** (cours) et `js/2-eq4b.js` (exercices tirés au hasard).

## Contrôle
Toutes les solutions, les faux résultats d'élèves et les choix ont été relus et refaits : aucun résultat faux. Citations du BO 2020 et d'Éduscol 4e exactes.

## Corrections
1. **e10, texte à trous** : l'exemple de la 2e phrase (5x = 15) ne montrait aucun regroupement. Remplacé par 6x + 1 = 4x + 11, et « isoler » par « regrouper ».
2. **e10, bilan** : deux opérations faites en une seule ligne. La ligne 3x + 1 = 13 est ajoutée.
3. **e11, nombre secret** : « Diviser par 42 » et « Ajouter 42 » remplacés par des erreurs plausibles (ajouter 6, multiplier par 4).
4. **e11, découverte** : 5(x − 2) = 35 remplacé par 5(x − 2) = 30, car 7 revenait déjà dans l'énigme et dans l'exercice ; la ligne 5x = 40 manquait.
5. **e11, bilan** : la lettre k n'était pas définie, et l'exemple développait alors que la phrase disait de diviser. Les deux méthodes sont montrées sur le même exemple.
6. **e11, texte à trous** : phrase sur le produit de deux nombres négatifs raccourcie ; « opposé » remplacé.
7. **e11, quiz** : le choix 7 pour 3(x + 5) = 27 ne venait d'aucune erreur. Remplacé par 12 (division oubliée).
8. **e12, tarifs** : 8 € la séance et 8 séances donnaient 8 × 8. Remplacé par 12 € contre 30 € + 6 € (5 séances).
9. **e12, textes à trous** : « balance, parenthèse, fraction » et « recopie » étaient trop faciles à écarter ou ambigus.
10. Mots et calculs séparés, « les deux membres » écrit partout, étapes manquantes ajoutées.

---

Texte d'origine :

# TikiMaths — Chapitre « Équations » — Lot 3 : 4e (e10 à e12)

---

## Leçon e10

* **ID** : e10
* **Titre** : Résoudre une équation du type ax + b = cx + d
* **Niveau** : 4e
* **Facultative** : non
* **Objectif** : Tu sauras regrouper les termes en x dans un membre et les nombres dans l'autre pour résoudre une équation.
* **Programme** :
  * Éduscol, attendus de 4e (hors BO) : « Il résout algébriquement une équation du premier degré. »
* **Prérequis** : e9, réduction d'expressions.

### P1 · Objectif
Tu sauras résoudre une équation quand l'inconnue apparaît dans les deux membres.
Tu sauras regrouper les termes en x dans un membre et les nombres dans l'autre.

### P2 · Rappel
**Question 1**
Quelle est la forme réduite de cette expression ?
5x − 2x
* A) 7x
* B) 3x *(bonne réponse)*
* C) 3
* D) 3x²
*Explication* : Cinq x moins deux x donnent trois x.

**Question 2**
Quelle est la solution de cette équation ?
3x + 4 = −5
* A) 3
* B) −1
* C) −3 *(bonne réponse)*
* D) −9
*Explication* : On soustrait 4 aux deux membres (3x = −9), puis on divise par 3.

### B · Balance de Tiki
Observe cette balance en équilibre :
[gauche : boîte x ×5 et poids 4 ; droite : boîte x ×2 et poids 19]

**Question 1**
Quelle équation traduit cette balance ?
* A) 5x + 2x = 4 + 19
* B) 5x + 4 = 2x + 19 *(bonne réponse)*
* C) 9x = 21x
* D) 5x − 4 = 2x + 19
*Explication* : À gauche il y a 5x + 4, à droite il y a 2x + 19.

**Question 2**
Pour n'avoir des boîtes que sur un seul plateau, que retire-t-on des deux plateaux ?
* A) 5 boîtes x
* B) 4 poids
* C) 2 boîtes x *(bonne réponse)*
* D) 19 poids
*Explication* : En retirant 2 boîtes x de chaque plateau, il reste 3 boîtes à gauche.

**Question 3**
Quelle est la masse d'une boîte x ?
* A) 3
* B) 7
* C) 15
* D) 5 *(bonne réponse)*
*Explication* : Après avoir retiré 2 boîtes et 4 poids, 3 boîtes pèsent 15, donc x = 5.

### P3 · Je découvre
On résout cette équation :
6x + 5 = 2x − 11

① On soustrait 2x aux deux membres :
4x + 5 = −11
② On soustrait 5 aux deux membres :
4x = −16
③ On divise par 4 :
x = −4

### P4 · Pas à pas
Résous cette équation (il y a plus de x à droite) :
2x + 13 = 5x − 8

* **Étape 1** : Soustrais 2x aux deux membres pour regrouper les x à droite.
  13 = 3x − 8
* **Étape 2** : Ajoute 8 aux deux membres pour isoler 3x.
  21 = 3x
* **Étape 3** : Divise les deux membres par 3.
  7 = x
* **Étape 4** : Vérifie : 2 × 7 + 13 = 27 et 5 × 7 − 8 = 27.
  La solution est 7.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Résous l'équation en écrivant les opérations sur les deux membres.
* *Exemple corrigé* :
  7x − 3 = 4x + 12
  7x − 3 − 4x = 4x + 12 − 4x
  3x − 3 = 12
  3x − 3 + 3 = 12 + 3
  3x = 15
  x = 5
  Vérification : 7 × 5 − 3 = 32 et 4 × 5 + 12 = 32.
* *Erreurs fréquentes d'élèves* :
  * Ajouter 4x au lieu de soustraire 4x : écrit 11x = 15 et trouve x = 15/11.
  * Soustraire 3 à droite au lieu d'ajouter 3 : écrit 3x = 9 et trouve x = 3.
  * Retirer 4x seulement à droite : écrit 7x − 3 = 12 puis 7x = 15 et trouve x = 15/7.

**Exercice en étapes**
* *Consigne type* : Résous l'équation étape par étape et donne la valeur exacte.
* *Exemple corrigé* :
  3x + 8 = −4x + 3
  Étape 1 : On ajoute 4x aux deux membres :
  7x + 8 = 3
  Étape 2 : On soustrait 8 aux deux membres :
  7x = −5
  Étape 3 : On divise par 7 :
  x = −5/7
  Vérification : 3 × (−5/7) + 8 = 41/7 et −4 × (−5/7) + 3 = 41/7.
* *Erreurs fréquentes d'élèves* :
  * Soustraire 4x au lieu d'ajouter 4x : écrit −x + 8 = 3 et trouve x = 5.
  * Ajouter 8 à droite au lieu de soustraire 8 : écrit 7x = 11 et trouve x = 11/7.
  * Oublier le signe moins dans 3 − 8 : écrit 7x = 5 et trouve x = 5/7.

### P6 · Démonstration
*Statut : propriété démontrée (enchaînement des règles e7 et e8, pour a ≠ c).*

Pour résoudre ax + b = cx + d :
1. On soustrait cx aux deux membres : (a − c)x + b = d.
2. On soustrait b aux deux membres : (a − c)x = d − b.
3. On divise par a − c (non nul).
Chaque étape conserve l'égalité.

### P7 · Piège
Attention à ne pas ajouter les x au lieu de les soustraire !

Équation à résoudre :
5x = 2x + 9
Erreur fréquente : un élève additionne 5x et 2x.
Il trouve : x = 9/7.

Vérification : 5 × 9/7 = 45/7 et 2 × 9/7 + 9 = 81/7.
On soustrait 2x aux deux membres :
3x = 9
x = 3

### P8 · Je prépare mon bilan
1. Pour regrouper les termes en x, on [soustrait] ou on ajoute le même terme aux deux membres.
   *Mots pièges* : multiplie, divise, échange.
   *Exemple* :
   8x = 3x + 15
   8x − 3x = 3x + 15 − 3x

2. Le but est d'[isoler] les termes en x dans un membre et les nombres dans l'autre.
   *Mots pièges* : calculer, inverser, remplacer.
   *Exemple* :
   5x = 15
   x = 3

### P9 · Bilan
Pour résoudre ax + b = cx + d, on regroupe les [[termes en x]] dans un membre.
On regroupe les [[nombres]] dans l'autre membre.
On effectue la même [[opération]] sur les deux membres.
4x + 1 = x + 13
3x = 12
x = 4

### P10 · Je vérifie
**Question 1**
Quelle est la solution de cette équation ?
6x − 2 = 2x + 10
* A) 2
* B) 3 *(bonne réponse)*
* C) 1,5
* D) −3
*Explication* : On soustrait 2x (4x − 2 = 10), on ajoute 2 (4x = 12), on divise par 4.

**Question 2**
Quelle est la solution de cette équation ?
x + 9 = 4x − 6
* A) 1
* B) −5
* C) 3
* D) 5 *(bonne réponse)*
*Explication* : On soustrait x (9 = 3x − 6), on ajoute 6 (15 = 3x), on divise par 3.

**Question 3**
Quelle est la solution de cette équation ?
5x + 2 = −x + 8
* A) 1 *(bonne réponse)*
* B) 1,5
* C) 2,5
* D) −1
*Explication* : On ajoute x aux deux membres (6x + 2 = 8), puis 6x = 6, donc x = 1.

---

## Leçon e11

* **ID** : e11
* **Titre** : Résoudre une équation avec des parenthèses
* **Niveau** : 4e
* **Facultative** : non
* **Objectif** : Tu sauras développer et réduire les membres d'une équation avant de la résoudre.
* **Programme** :
  * Éduscol, attendus de 4e (hors BO) : « Il résout algébriquement une équation du premier degré. »
* **Prérequis** : e10, distributivité simple (chapitre Calcul littéral).

### P1 · Objectif
Tu sauras résoudre une équation comportant des parenthèses.
Tu sauras choisir entre diviser d'abord ou développer d'abord.

### P2 · Rappel
**Question 1**
Quelle est la forme développée de cette expression ?
4(x + 5)
* A) 4x + 5
* B) 4x + 20 *(bonne réponse)*
* C) 4x + 9
* D) 9x
*Explication* : On multiplie x et 5 par 4 : 4 × x + 4 × 5 = 4x + 20.

**Question 2**
Quelle est la forme développée de cette expression ?
−3(x − 2)
* A) −3x − 6
* B) −3x − 2
* C) −3x + 6 *(bonne réponse)*
* D) 3x + 6
*Explication* : −3 × x donne −3x et −3 × (−2) donne +6.

### B · Nombre secret
« Je pense à un nombre. J'ajoute 4. Je multiplie le résultat par 6. Je trouve 42. »

**Question 1**
Si on appelle x le nombre secret, quelle équation traduit cette énigme ?
* A) 6x + 4 = 42
* B) 6(x + 4) = 42 *(bonne réponse)*
* C) 4(x + 6) = 42
* D) x + 24 = 42
*Explication* : On ajoute d'abord 4 à x, puis on multiplie toute la somme par 6.

**Question 2**
Pour remonter à l'envers, quelle opération défait-on en PREMIER ?
* A) Ajouter 4
* B) Multiplier par 6 *(bonne réponse)*
* C) Diviser par 42
* D) Ajouter 42
*Explication* : La dernière opération effectuée est « × 6 », on commence donc par diviser par 6.

**Question 3**
Quel est le nombre secret ?
* A) 7
* B) 11
* C) 6
* D) 3 *(bonne réponse)*
*Explication* : 42 ÷ 6 = 7, puis 7 − 4 = 3.

### P3 · Je découvre
Deux méthodes pour résoudre :
5(x − 2) = 35

① Méthode 1 (diviser par 5, commode car 35 est multiple de 5) :
x − 2 = 7
x = 9
② Méthode 2 (développer, marche toujours) :
5x − 10 = 35
x = 9
③ Vérification : 5 × (9 − 2) = 35.

### P4 · Pas à pas
Résous cette équation (il faut développer) :
−2(x − 5) = 3x + 15

* **Étape 1** : Développe le membre de gauche avec la distributivité simple.
  −2x + 10 = 3x + 15
* **Étape 2** : Ajoute 2x aux deux membres.
  10 = 5x + 15
* **Étape 3** : Soustrais 15 aux deux membres.
  −5 = 5x
* **Étape 4** : Divise par 5 et vérifie.
  x = −1. Vérification : −2 × (−6) = 12 et 3 × (−1) + 15 = 12.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Résous l'équation avec la méthode la plus commode.
* *Exemple corrigé* :
  4(x + 3) = 28
  On divise les deux membres par 4 :
  x + 3 = 7
  On soustrait 3 aux deux membres :
  x = 4
  Vérification : 4 × (4 + 3) = 4 × 7 = 28.
* *Erreurs fréquentes d'élèves* :
  * Ne multiplier que le premier terme : écrit 4x + 3 = 28 et trouve x = 25/4.
  * Diviser seulement le membre de gauche par 4 : écrit x + 3 = 28 et trouve x = 25.
  * Ajouter 3 au lieu de soustraire 3 : écrit x = 7 + 3 = 10.

**Exercice en étapes**
* *Consigne type* : Développe, puis résous l'équation et donne la valeur exacte.
* *Exemple corrigé* :
  −3(x − 4) = 6x + 5
  Étape 1 : On développe à gauche :
  −3x + 12 = 6x + 5
  Étape 2 : On ajoute 3x aux deux membres :
  12 = 9x + 5
  Étape 3 : On soustrait 5 aux deux membres :
  7 = 9x
  Étape 4 : On divise par 9 :
  x = 7/9
  Vérification : −3 × (7/9 − 4) = 29/3 et 6 × 7/9 + 5 = 29/3.
* *Erreurs fréquentes d'élèves* :
  * Perdre le signe moins sur −3 × (−4) : écrit −3x − 12 = 6x + 5 et trouve x = −17/9.
  * Ne pas multiplier −4 par −3 : écrit −3x − 4 = 6x + 5 et trouve x = −1.
  * Soustraire 3x à droite au lieu d'ajouter 3x : écrit 12 = 3x + 5 et trouve x = 7/3.

### P6 · Démonstration
*Statut : propriété démontrée (distributivité simple).*

Pour tous nombres k, a et b :
k(a + b) = ka + kb
Développer remplace un membre par une expression égale.
Les solutions de l'équation ne changent donc pas.

### P7 · Piège
Attention au signe moins devant une parenthèse !

Équation à résoudre :
−4(x − 3) = 20
Erreur fréquente : un élève écrit −4x − 12 = 20 et trouve x = −8.

Vérification : −4 × (−8 − 3) = 44 ≠ 20.
En développant bien :
−4x + 12 = 20
x = −2

### P8 · Je prépare mon bilan
1. Pour supprimer des parenthèses, on [développe] à l'aide de la distributivité simple.
   *Mots pièges* : soustrait, factorise, réduit.
   *Exemple* :
   3(x + 2) = 3x + 6

2. Avec un facteur négatif devant une parenthèse, le produit de deux nombres négatifs est [positif].
   *Mots pièges* : négatif, nul, opposé.
   *Exemple* :
   −4(x − 1) = −4x + 4

### P9 · Bilan
Pour résoudre une équation avec parenthèses :
1. On [[développe]] avec la distributivité simple.
2. Si k divise le second membre, on peut [[diviser]] d'abord par k.
−3(x − 1) = 12
−3x + 3 = 12
x = −3

### P10 · Je vérifie
**Question 1**
Quelle est la solution de cette équation ?
3(x + 5) = 27
* A) 7
* B) 4 *(bonne réponse)*
* C) 14
* D) 9
*Explication* : On divise par 3 (x + 5 = 9), puis on soustrait 5 (x = 4).

**Question 2**
Quelle est la solution de cette équation ?
−2(x − 4) = 14
* A) 11
* B) 3
* C) −3 *(bonne réponse)*
* D) −11
*Explication* : On divise par −2 (x − 4 = −7), puis on ajoute 4 (x = −3).

**Question 3**
Quelle équation obtient-on en développant celle-ci ?
−5(x − 2) = 15
* A) −5x − 10 = 15
* B) −5x − 2 = 15
* C) 5x − 10 = 15
* D) −5x + 10 = 15 *(bonne réponse)*
*Explication* : −5 × x = −5x et −5 × (−2) = +10.

---

## Leçon e12

* **ID** : e12
* **Titre** : Mettre un problème en équation et le résoudre
* **Niveau** : 4e
* **Facultative** : non
* **Objectif** : Tu sauras choisir une inconnue, traduire un problème par une équation du premier degré et conclure.
* **Programme** :
  * BO 2020, cycle 4 : « Mettre un problème en équation en vue de sa résolution. »
  * Éduscol, attendus de 4e (hors BO) : « Il introduit une lettre pour désigner une valeur inconnue et met un problème en équation. »
* **Prérequis** : e9, e10, e11.

### P1 · Objectif
Tu sauras traduire un problème de périmètre, de tarifs ou de calcul par une équation.
Tu sauras vérifier ta solution dans l'énoncé et répondre à la question posée.

### P2 · Rappel
**Question 1**
Un rectangle a pour largeur x et pour longueur x + 4.
Quel est son périmètre ?
* A) 2x + 4
* B) 4x + 8 *(bonne réponse)*
* C) x + 4
* D) 4x + 4
*Explication* : On additionne les 4 côtés : x + (x + 4) + x + (x + 4) = 4x + 8.

**Question 2**
On choisit un nombre x, on le multiplie par 3, puis on soustrait 5.
Quelle expression obtient-on ?
* A) 3(x − 5)
* B) 5x − 3
* C) 3x − 5 *(bonne réponse)*
* D) 3x + 5
*Explication* : Multiplier x par 3 donne 3x, puis soustraire 5 donne 3x − 5.

### B · Choisir la bonne équation

**Texte 1**
Léa choisit un nombre x. Elle le multiplie par 4 et ajoute 7. Elle obtient le même résultat qu'en multipliant x par 2 et en ajoutant 19.

Quelle équation traduit ce problème ?
* A) 4x + 7 = 2x + 19 *(bonne réponse)*
* B) 4(x + 7) = 2(x + 19)
* C) 4x − 7 = 2x + 19
* D) 6x = 26
*Explication* : Le premier calcul donne 4x + 7 et le second donne 2x + 19.

**Texte 2**
La piscine A coûte 6 € l'entrée. La piscine B coûte 15 € d'abonnement plus 3 € l'entrée. Pour combien d'entrées x paie-t-on le même prix ?

Quelle équation traduit ce problème ?
* A) 6x = 15x + 3
* B) 6 + x = 15 + 3x
* C) 6x = 3x + 15 *(bonne réponse)*
* D) 6x + 15 = 3x
*Explication* : Piscine A : 6x euros. Piscine B : 3x + 15 euros.

### P3 · Je découvre
Un rectangle a un périmètre de 38 cm. Sa longueur mesure 5 cm de plus que sa largeur. Quelle est sa longueur ?

① Soit x la largeur en cm. La longueur vaut x + 5.
② Équation et résolution :
4x + 10 = 38
x = 7
③ Largeur 7 cm, longueur 12 cm. Périmètre : 2 × (7 + 12) = 38 cm.
La longueur mesure 12 cm.

### P4 · Pas à pas
Un club propose le tarif A à 8 € la séance, ou le tarif B à 24 € d'inscription plus 5 € la séance. Pour combien de séances les deux tarifs sont-ils égaux ?

* **Étape 1** : Choisis l'inconnue.
  Soit x le nombre de séances.
* **Étape 2** : Écris l'équation.
  8x = 5x + 24
* **Étape 3** : Résous l'équation.
  3x = 24
  x = 8
* **Étape 4** : Vérifie dans l'énoncé et conclus.
  Tarif A : 8 × 8 = 64 €. Tarif B : 24 + 5 × 8 = 64 €.
  Les deux tarifs sont égaux pour 8 séances.

### P5 · Exercices

**Exercice direct**
* *Consigne type* : Mets ce programme de calcul en équation, résous-la et conclus.
* *Exemple corrigé* :
  Je choisis un nombre. Je lui ajoute 6, puis je multiplie le résultat par 3. Je trouve 39. Quel est ce nombre ?
  Soit x le nombre choisi.
  3(x + 6) = 39
  x + 6 = 13
  x = 7
  Vérification : 7 + 6 = 13 et 13 × 3 = 39. Le nombre choisi est 7.
* *Erreurs fréquentes d'élèves* :
  * Oublier les parenthèses : écrit 3x + 6 = 39 et trouve x = 11.
  * Confondre « ajoute 6 » et « fois 6 » : écrit 3 × 6x = 39 et trouve x = 13/6.
  * Ajouter 6 au lieu de soustraire 6 à la fin : écrit x = 13 + 6 = 19.

**Exercice en étapes**
* *Consigne type* : Suis les 5 étapes pour résoudre ce problème de périmètre.
* *Exemple corrigé* :
  Un triangle isocèle a un périmètre de 32 cm. Chacun des deux côtés égaux mesure 4 cm de plus que la base. Quelle est la longueur de la base ?
  Étape 1 : Soit x la longueur de la base en cm. Chaque côté égal vaut x + 4.
  Étape 2 : x + (x + 4) + (x + 4) = 32, soit 3x + 8 = 32.
  Étape 3 : 3x = 24, donc x = 8.
  Étape 4 : Base 8 cm, côtés égaux 12 cm. 8 + 12 + 12 = 32 cm.
  Étape 5 : La base mesure 8 cm.
* *Erreurs fréquentes d'élèves* :
  * Oublier un côté égal du triangle : écrit x + (x + 4) = 32 et trouve x = 14.
  * Confondre « 4 cm de plus » et « 4 fois plus » : écrit x + 4x + 4x = 32 et trouve x = 32/9.
  * Ajouter 8 au lieu de soustraire 8 : écrit 3x = 40 et trouve x = 40/3.

### P7 · Piège
Attention : la valeur de x ne répond pas toujours directement à la question !

Un rectangle a un périmètre de 30 cm. Sa longueur mesure 3 cm de plus que sa largeur. Quelle est sa longueur ?
Si x est la largeur :
4x + 6 = 30
x = 6

Erreur fréquente : répondre « La longueur est 6 cm ».
Or x est la largeur ! La longueur vaut 6 + 3 = 9 cm.
Vérification : 2 × (6 + 9) = 30 cm.

### P8 · Je prépare mon bilan
1. La première étape consiste à choisir l'[inconnue] en précisant son unité.
   *Mots pièges* : solution, réponse, formule.
   *Exemple* :
   Soit x la largeur en cm.

2. Après avoir résolu l'équation, on [vérifie] le résultat dans l'énoncé.
   *Mots pièges* : multiplie, recopie, divise.
   *Exemple* :
   2 × (7 + 12) = 38 cm

3. Il faut relire la [question] pour s'assurer que x est bien la grandeur demandée.
   *Mots pièges* : balance, parenthèse, fraction.
   *Exemple* :
   x = 7 est la largeur, donc la longueur vaut 12 cm.

### P9 · Bilan
Pour résoudre un problème par une équation :
1. Choisir l'[[inconnue]] (avec son unité).
2. Écrire l'[[équation]] qui traduit l'énoncé.
3. [[Résoudre]] l'équation.
4. [[Vérifier]] le résultat dans le texte de l'énoncé.
5. Rédiger une phrase qui répond à la [[question]].

### P10 · Je vérifie
**Question 1**
Un carré de côté x cm a le même périmètre qu'un rectangle de 7 cm sur 5 cm.
Quelle équation traduit ce problème ?
* A) 4x = 12
* B) 4x = 24 *(bonne réponse)*
* C) x² = 35
* D) 2x = 24
*Explication* : Le périmètre du carré est 4x et celui du rectangle est 2 × (7 + 5) = 24.

**Question 2**
Un cinéma propose 9 € la place, ou une carte à 18 € puis 6 € la place.
Pour combien de places paie-t-on le même prix ?
* A) 3 places
* B) 9 places
* C) 2 places
* D) 6 places *(bonne réponse)*
*Explication* : 9x = 6x + 18 donne 3x = 18, donc x = 6 places (54 € dans les deux cas).

**Question 3**
Dans un problème, x désigne l'âge de Tom. Sa sœur a 3 ans de plus que lui. On trouve x = 11.
Quel est l'âge de sa sœur ?
* A) 8 ans
* B) 11 ans
* C) 14 ans *(bonne réponse)*
* D) 33 ans
*Explication* : Tom a 11 ans, donc sa sœur a 11 + 3 = 14 ans.

---

## Vérification obligatoire (Lot 3 : e10 à e12)

### 1. Tableau de contrôle des questions à choix (P2, B, P10)

| Leçon | Quiz | Question | Choix A | Choix B | Choix C | Choix D | Bonne réponse | Contrôle (4 valeurs/solutions distinctes) |
|---|---|---|---|---|---|---|---|---|
| e10 | P2 | Q1 (5x − 2x, test x = 2) | 7x (14) | 3x (6) | 3 (3) | 3x² (12) | B (3x) | OK (14 ≠ 6 ≠ 3 ≠ 12) |
| e10 | P2 | Q2 (3x + 4 = −5) | 3 | −1 | −3 | −9 | C (−3) | OK |
| e10 | B | Q1 (balance) | 5x + 2x = 4 + 19 (sol. 23/7) | 5x + 4 = 2x + 19 (sol. 5) | 9x = 21x (sol. 0) | 5x − 4 = 2x + 19 (sol. 23/3) | B (sol. 5) | OK (23/7 ≠ 5 ≠ 0 ≠ 23/3) |
| e10 | B | Q2 (retirer) | 5 boîtes x | 4 poids | 2 boîtes x | 19 poids | C | OK |
| e10 | B | Q3 (masse x) | 3 | 7 | 15 | 5 | D (5) | OK |
| e10 | P10 | Q1 (6x − 2 = 2x + 10) | 2 | 3 | 1,5 | −3 | B (3) | OK |
| e10 | P10 | Q2 (x + 9 = 4x − 6) | 1 | −5 | 3 | 5 | D (5) | OK |
| e10 | P10 | Q3 (5x + 2 = −x + 8) | 1 | 1,5 | 2,5 | −1 | A (1) | OK |
| e11 | P2 | Q1 (4(x + 5), test x = 2) | 4x + 5 (13) | 4x + 20 (28) | 4x + 9 (17) | 9x (18) | B (4x + 20) | OK (13 ≠ 28 ≠ 17 ≠ 18) |
| e11 | P2 | Q2 (−3(x − 2), test x = 2) | −3x − 6 (−12) | −3x − 2 (−8) | −3x + 6 (0) | 3x + 6 (12) | C (−3x + 6) | OK (−12 ≠ −8 ≠ 0 ≠ 12) |
| e11 | B | Q1 (énigme) | 6x + 4 = 42 (sol. 19/3) | 6(x + 4) = 42 (sol. 3) | 4(x + 6) = 42 (sol. 4,5) | x + 24 = 42 (sol. 18) | B (sol. 3) | OK (19/3 ≠ 3 ≠ 4,5 ≠ 18) |
| e11 | B | Q2 (1re op.) | + 4 | × 6 | ÷ 42 | + 42 | B (× 6) | OK |
| e11 | B | Q3 (nombre) | 7 | 11 | 6 | 3 | D (3) | OK |
| e11 | P10 | Q1 (3(x + 5) = 27) | 7 | 4 | 14 | 9 | B (4) | OK |
| e11 | P10 | Q2 (−2(x − 4) = 14) | 11 | 3 | −3 | −11 | C (−3) | OK |
| e11 | P10 | Q3 (−5(x − 2) = 15) | −5x − 10 = 15 (sol. −5) | −5x − 2 = 15 (sol. −17/5) | 5x − 10 = 15 (sol. 5) | −5x + 10 = 15 (sol. −1) | D (sol. −1) | OK (−5 ≠ −17/5 ≠ 5 ≠ −1) |
| e12 | P2 | Q1 (périmètre, test x = 2) | 2x + 4 (8) | 4x + 8 (16) | x + 4 (6) | 4x + 4 (12) | B (4x + 8) | OK (8 ≠ 16 ≠ 6 ≠ 12) |
| e12 | P2 | Q2 (prog., test x = 2) | 3(x − 5) (−9) | 5x − 3 (7) | 3x − 5 (1) | 3x + 5 (11) | C (3x − 5) | OK (−9 ≠ 7 ≠ 1 ≠ 11) |
| e12 | B | Texte 1 | 4x + 7 = 2x + 19 (sol. 6) | 4(x + 7) = 2(x + 19) (sol. 5) | 4x − 7 = 2x + 19 (sol. 13) | 6x = 26 (sol. 13/3) | A (sol. 6) | OK (6 ≠ 5 ≠ 13 ≠ 13/3) |
| e12 | B | Texte 2 | 6x = 15x + 3 (sol. −1/3) | 6 + x = 15 + 3x (sol. −4,5) | 6x = 3x + 15 (sol. 5) | 6x + 15 = 3x (sol. −5) | C (sol. 5) | OK (−1/3 ≠ −4,5 ≠ 5 ≠ −5) |
| e12 | P10 | Q1 (carré/rect.) | 4x = 12 (sol. 3) | 4x = 24 (sol. 6) | x² = 35 (sol. √35) | 2x = 24 (sol. 12) | B (sol. 6) | OK (3 ≠ 6 ≠ √35 ≠ 12) |
| e12 | P10 | Q2 (cinéma) | 3 | 9 | 2 | 6 | D (6) | OK |
| e12 | P10 | Q3 (âge sœur) | 8 | 11 | 14 | 33 | C (14) | OK |

### 2. Vérification de chaque solution dans l'équation de départ

* **e10** :
  * B : 5x + 4 = 2x + 19 avec x = 5 → G = 25 + 4 = 29 ; D = 10 + 19 = 29 (OK)
  * P3 : 6x + 5 = 2x − 11 avec x = −4 → G = −24 + 5 = −19 ; D = −8 − 11 = −19 (OK)
  * P4 : 2x + 13 = 5x − 8 avec x = 7 → G = 14 + 13 = 27 ; D = 35 − 8 = 27 (OK)
  * P5 direct : 7x − 3 = 4x + 12 avec x = 5 → G = 35 − 3 = 32 ; D = 20 + 12 = 32 (OK)
  * P5 étapes : 3x + 8 = −4x + 3 avec x = −5/7 → G = −15/7 + 56/7 = 41/7 ; D = 20/7 + 21/7 = 41/7 (OK)
  * P7 : 5x = 2x + 9 avec x = 3 → G = 15 ; D = 6 + 9 = 15 (OK)
  * P9 : 4x + 1 = x + 13 avec x = 4 → G = 17 ; D = 17 (OK)
* **e11** :
  * B : 6(x + 4) = 42 avec x = 3 → G = 6 × 7 = 42 ; D = 42 (OK)
  * P3 : 5(x − 2) = 35 avec x = 9 → G = 5 × 7 = 35 ; D = 35 (OK)
  * P4 : −2(x − 5) = 3x + 15 avec x = −1 → G = −2 × (−6) = 12 ; D = −3 + 15 = 12 (OK)
  * P5 direct : 4(x + 3) = 28 avec x = 4 → G = 4 × 7 = 28 ; D = 28 (OK)
  * P5 étapes : −3(x − 4) = 6x + 5 avec x = 7/9 → G = −3 × (−29/9) = 29/3 ; D = 14/3 + 15/3 = 29/3 (OK)
  * P7 : −4(x − 3) = 20 avec x = −2 → G = −4 × (−5) = 20 ; D = 20 (OK)
  * P9 : −3(x − 1) = 12 avec x = −3 → G = −3 × (−4) = 12 ; D = 12 (OK)
* **e12** (équations + vérification dans l'énoncé) :
  * P3 : 4x + 10 = 38 → x = 7. Énoncé : largeur 7 cm, longueur 7 + 5 = 12 cm. Périmètre : 7 + 12 + 7 + 12 = 38 cm (OK).
  * P4 : 8x = 5x + 24 → x = 8. Énoncé : 8 séances au tarif A = 8 × 8 = 64 € ; au tarif B = 24 + 5 × 8 = 64 € (OK).
  * P5 direct : 3(x + 6) = 39 → x = 7. Énoncé : 7 + 6 = 13, puis 13 × 3 = 39 (OK).
  * P5 étapes : 3x + 8 = 32 → x = 8. Énoncé : base 8 cm, deux côtés égaux de 8 + 4 = 12 cm. Périmètre : 8 + 12 + 12 = 32 cm (OK).
  * P7 : 4x + 6 = 30 → x = 6. Énoncé : largeur 6 cm, longueur 6 + 3 = 9 cm. Périmètre : 2 × (6 + 9) = 30 cm (OK).
  * P10 Q2 : 9x = 6x + 18 → x = 6. Énoncé : 6 × 9 = 54 € et 18 + 6 × 6 = 54 € (OK).