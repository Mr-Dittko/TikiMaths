# Lexique « Demande à Tiki », partie 1 (41 fiches), intégrée le 28/12/2026 (build 112)

Texte de Gemini, corrigé. **Version finale : `js/2-lexicon.js`.**

## Contrôle
Tous les calculs ont été refaits : aucun résultat faux. Un test les revérifie, ainsi que les leçons, les classes, les mots voisins et les fautes en double.

## Corrections de fond
1. **simplifier** : « pour une expression littérale, on dit réduire » est faux dans l'app. La leçon c3 dit « simplifier » pour enlever le signe × (3 × x s'écrit 3x).
2. **augmentation** : « augmenter de 10 % ne revient pas à ajouter 10 € » est faux pour un prix de 100 €. Phrase précisée.
3. **produits en croix** : la fiche donnait la propriété sans dire ce que sont ces produits. « Si et seulement si » supprimé.
4. **demi-droite graduée** : définition qui tournait en rond (« une demi-droite graduée est une demi-droite … »).
5. **multiple** : « dans sa table » s'arrête à 10 pour beaucoup d'élèves. Définition par le produit.
6. **priorités de calcul** : ajout de la règle de gauche à droite à priorité égale.
7. **comparer** : le piège portait sur les nombres négatifs, hors programme de 6e. Remplacé.
8. **ratio** : 2 parts de sirop pour 3 parts d'eau n'est pas réaliste. Remplacé.
9. **fraction** : l'exemple (7/3) et le dessin (3/4) ne correspondaient pas.
10. **abscisse** : le repère est vu dès la 5e, pas en 4e.

## Corrections de forme
- Mots et calculs séparés ; « 1,20 » écrit 1,2 ; mots compliqués retirés (division euclidienne, effectif, consécutifs).
- Synonymes retirés parce qu'ils ouvraient une mauvaise fiche : « sur », « CM » (confondu avec cm), « en plus », « axe des x », « valeur de x ». « Règle de trois » va seulement à quatrième proportionnelle.
- Dessins : 8 fiches, avec les dessins déjà présents dans l'app. Ceux de numérateur et dénominateur n'ajoutaient rien à la fraction affichée.

Les mots de la partie 2 sont dans `LEXICON_SOON` : Tiki répond que la fiche arrive bientôt.

---

Texte d'origine :

# Lexique « Demande à Tiki » — Partie 1 (Rubriques 1 à 4 : 41 fiches)

---

## 1. Calculs (10 mots)

### 1. somme
MOT : somme
LEÇON : c6 (5e)
DÉFINITION : La somme est le résultat d'une addition.
EXEMPLE : 14 + 9 = 23
PHRASE : 23 est la somme de 14 et de 9.
ATTENTION : Ne confonds pas la somme (résultat d'une addition) avec un terme (nombre que l'on additionne).
AUTRES FAÇONS DE LE DIRE : addition, additionner, résultat d'une addition, total
FAUTES FRÉQUENTES : some, somes, saume
VOIR AUSSI : différence, terme

### 2. différence
MOT : différence
LEÇON : c6 (5e)
DÉFINITION : La différence est le résultat d'une soustraction.
EXEMPLE : 19 − 7 = 12
PHRASE : 12 est la différence entre 19 et 7.
ATTENTION : Dans une différence, l'ordre des nombres change le résultat.
AUTRES FAÇONS DE LE DIRE : soustraction, soustraire, écart, résultat d'une soustraction
FAUTES FRÉQUENTES : diference, differance, diférence
VOIR AUSSI : somme, terme

### 3. produit
MOT : produit
LEÇON : c6 (5e)
DÉFINITION : Le produit est le résultat d'une multiplication.
EXEMPLE : 6 × 8 = 48
PHRASE : 48 est le produit de 6 par 8.
ATTENTION : Ne confonds pas le produit (le résultat) avec les facteurs (les nombres multipliés).
AUTRES FAÇONS DE LE DIRE : multiplication, multiplier, résultat d'une multiplication
FAUTES FRÉQUENTES : produi, prodwi, prodit
VOIR AUSSI : quotient, facteur

### 4. quotient
MOT : quotient
LEÇON : f1 (6e)
DÉFINITION : Le quotient est le résultat d'une division.
EXEMPLE : 12 ÷ 3 = 4
PHRASE : 4 est le quotient de 12 par 3.
AUTRES FAÇONS DE LE DIRE : division, diviser, résultat d'une division
FAUTES FRÉQUENTES : quotien, cotient, quosient
VOIR AUSSI : produit, fraction

### 5. terme
MOT : terme
LEÇON : c6 (5e)
DÉFINITION : Un terme est un nombre que l'on ajoute ou que l'on soustrait dans un calcul.
EXEMPLE : 11 + 5 = 16
PHRASE : Dans cette addition, 11 et 5 sont les deux termes.
ATTENTION : Dans une multiplication, on ne dit pas « terme » mais « facteur ».
AUTRES FAÇONS DE LE DIRE : nombre d'une addition, nombre d'une soustraction
FAUTES FRÉQUENTES : therme, tairme, treme
VOIR AUSSI : somme, différence, facteur

### 6. facteur
MOT : facteur
LEÇON : c6 (5e)
DÉFINITION : Un facteur est un nombre que l'on multiplie dans un produit.
EXEMPLE : 4 × 9 = 36
PHRASE : Dans cette multiplication, 4 et 9 sont les deux facteurs.
ATTENTION : Dans une addition ou une soustraction, on ne dit pas « facteur » mais « terme ».
AUTRES FAÇONS DE LE DIRE : nombre d'une multiplication, nombre multiplié
FAUTES FRÉQUENTES : facteure, fakteur, factuer
VOIR AUSSI : produit, terme, facteur commun

### 7. carré d'un nombre
MOT : carré d'un nombre
LEÇON : r16 (3e)
DÉFINITION : Le carré d'un nombre est le produit de ce nombre par lui-même.
EXEMPLE : 7² = 7 × 7 = 49
PHRASE : Le carré de 7 est égal à 49.
ATTENTION : Ne multiplie pas par 2 (7² ≠ 14) ; et ne confonds pas avec la figure géométrique du carré.
AUTRES FAÇONS DE LE DIRE : au carré, puissance 2, exposant 2, x²
FAUTES FRÉQUENTES : care, carrer, quarre
VOIR AUSSI : produit, racine carrée

### 8. racine carrée
MOT : racine carrée
LEÇON : e16 (3e)
DÉFINITION : La racine carrée d'un nombre positif est le nombre positif dont le carré donne ce nombre.
EXEMPLE : √81 = 9
PHRASE : La racine carrée de 81 est 9 car 9² = 81.
ATTENTION : Un nombre négatif n'a pas de racine carrée.
AUTRES FAÇONS DE LE DIRE : racine, symbole √, radical
FAUTES FRÉQUENTES : rasine care, racine caree, rassine
VOIR AUSSI : carré d'un nombre, positif

### 9. priorités de calcul
MOT : priorités de calcul
LEÇON : r14 (4e)
DÉFINITION : Les priorités de calcul fixent l'ordre des opérations : parenthèses d'abord, puis multiplications et divisions, puis additions et soustractions.
EXEMPLE : 3 + 4 × 5 = 3 + 20 = 23
PHRASE : On calcule d'abord 4 × 5 avant d'ajouter 3.
ATTENTION : On ne calcule pas toujours de gauche à droite quand il y a une multiplication.
AUTRES FAÇONS DE LE DIRE : ordre des opérations, priorité opératoire, règle de priorité
FAUTES FRÉQUENTES : priorite de calcule, prioritter, priyorite
VOIR AUSSI : parenthèses, produit, somme

### 10. parenthèses
MOT : parenthèses
LEÇON : r8 (5e)
DÉFINITION : Les parenthèses sont des signes qui regroupent une partie d'un calcul à effectuer en premier.
EXEMPLE : (3 + 4) × 5 = 7 × 5 = 35
PHRASE : Grâce aux parenthèses, on calcule 3 + 4 avant de multiplier par 5.
ATTENTION : Supprimer des parenthèses sans réfléchir change souvent le résultat du calcul.
AUTRES FAÇONS DE LE DIRE : calcul entre parenthèses, crochets
FAUTES FRÉQUENTES : parentese, paranthese, parentaise
VOIR AUSSI : priorités de calcul, développer

---

## 2. Fractions (13 mots)

### 11. fraction
MOT : fraction
LEÇON : f1 (6e)
DÉFINITION : Une fraction est l'écriture d'un quotient de deux nombres entiers, avec le second différent de zéro.
EXEMPLE : 7/3
PHRASE : 7/3 est la fraction qui représente 7 divisé par 3.
ATTENTION : Le nombre du bas d'une fraction ne peut jamais être égal à 0.
AUTRES FAÇONS DE LE DIRE : écriture fractionnaire, part d'un gâteau, sur
FAUTES FRÉQUENTES : fracsion, fraktion, fration
VOIR AUSSI : quotient, numérateur, dénominateur
DESSIN : Un disque partagé en 4 parts égales avec 3 parts coloriées pour montrer 3/4.

### 12. numérateur
MOT : numérateur
LEÇON : f2 (6e)
DÉFINITION : Le numérateur est le nombre écrit au-dessus du trait de fraction.
EXEMPLE : 5/8
PHRASE : Dans la fraction 5/8, le numérateur est 5.
ATTENTION : Ne confonds pas le numérateur (en haut) avec le dénominateur (en bas).
AUTRES FAÇONS DE LE DIRE : nombre du haut, chiffre du haut
FAUTES FRÉQUENTES : numeratteur, nummerateur, numerater
VOIR AUSSI : fraction, dénominateur
DESSIN : La fraction 5/8 avec une flèche pointant vers le 5 en haut.

### 13. dénominateur
MOT : dénominateur
LEÇON : f2 (6e)
DÉFINITION : Le dénominateur est le nombre écrit en dessous du trait de fraction. Il n'est jamais égal à zéro.
EXEMPLE : 5/8
PHRASE : Dans la fraction 5/8, le dénominateur est 8.
ATTENTION : Pour additionner deux fractions, il faut qu'elles aient le même dénominateur.
AUTRES FAÇONS DE LE DIRE : nombre du bas, chiffre du bas
FAUTES FRÉQUENTES : denominatteur, denomiateur, denomminateur
VOIR AUSSI : fraction, numérateur
DESSIN : La fraction 5/8 avec une flèche pointant vers le 8 en bas.

### 14. simplifier
MOT : simplifier
LEÇON : f2 (6e)
DÉFINITION : Simplifier une fraction, c'est diviser son numérateur et son dénominateur par un même nombre entier plus grand que 1.
EXEMPLE : 12/18 = 2/3
PHRASE : On simplifie 12/18 en divisant le haut et le bas par 6.
ATTENTION : On ne simplifie jamais en soustrayant un même nombre en haut et en bas ; et pour une expression littérale, on dit « réduire ».
AUTRES FAÇONS DE LE DIRE : simplification, réduire une fraction
FAUTES FRÉQUENTES : sinplifier, simpliffier, simplifer
VOIR AUSSI : fraction, fraction irréductible, réduire

### 15. fraction irréductible
MOT : fraction irréductible
LEÇON : f16 (3e)
DÉFINITION : Une fraction est irréductible quand on ne peut plus la simplifier.
EXEMPLE : 7/10
PHRASE : 7/10 est irréductible car 7 et 10 n'ont que 1 comme diviseur commun.
ATTENTION : Une fraction irréductible n'a pas forcément des petits nombres, comme 17/25.
AUTRES FAÇONS DE LE DIRE : fraction simplifiée au maximum, impossible à simplifier
FAUTES FRÉQUENTES : ireductible, irreduktible, irredutible
VOIR AUSSI : fraction, simplifier, diviseur

### 16. inverse
MOT : inverse
LEÇON : f13 (4e)
DÉFINITION : Deux nombres sont inverses si leur produit est égal à 1.
EXEMPLE : 3/4 × 4/3 = 1
PHRASE : L'inverse de 3/4 est 4/3, et l'inverse de 5 est 1/5.
ATTENTION : Ne confonds pas l'inverse (produit égal à 1) avec l'opposé (somme égale à 0) ; 0 n'a pas d'inverse.
AUTRES FAÇONS DE LE DIRE : inverser une fraction, retourner une fraction
FAUTES FRÉQUENTES : invairse, inverce, anverse
VOIR AUSSI : produit, opposé, fraction

### 17. encadrer
MOT : encadrer
LEÇON : f3 (6e)
DÉFINITION : Encadrer un nombre, c'est trouver un nombre plus petit que lui et un nombre plus grand que lui.
EXEMPLE : 2 < 7/3 < 3
PHRASE : On a encadré la fraction 7/3 entre les deux entiers consécutifs 2 et 3.
ATTENTION : Vérifie toujours que les symboles < sont dans le même sens.
AUTRES FAÇONS DE LE DIRE : encadrement, placer entre deux nombres
FAUTES FRÉQUENTES : ancadrer, encadré, encader
VOIR AUSSI : comparer, fraction, demi-droite graduée

### 18. comparer
MOT : comparer
LEÇON : f5 (6e)
DÉFINITION : Comparer deux nombres, c'est dire lequel est le plus grand, lequel est le plus petit, ou s'ils sont égaux.
EXEMPLE : 3/4 < 5/6
PHRASE : Pour comparer 3/4 et 5/6, on les écrit avec le même dénominateur 12.
ATTENTION : Entre deux nombres négatifs, le plus grand est celui qui est le plus proche de zéro.
AUTRES FAÇONS DE LE DIRE : comparaison, ranger, classer, plus grand ou plus petit
FAUTES FRÉQUENTES : conparer, comparrer, conparé
VOIR AUSSI : encadrer, fraction, égalité

### 19. produits en croix
MOT : produits en croix
LEÇON : f11 (4e)
DÉFINITION : Deux fractions sont égales si et seulement si les produits de leurs nombres en diagonale sont égaux.
EXEMPLE : 3/5 = 6/10 car 3 × 10 = 5 × 6
PHRASE : Les produits en croix valent tous les deux 30, donc les fractions sont égales.
ATTENTION : N'utilise pas les produits en croix pour additionner deux fractions.
AUTRES FAÇONS DE LE DIRE : règle de trois, produit en croix, égalité des produits en croix
FAUTES FRÉQUENTES : produit en croi, produit en croa, produis en croix
VOIR AUSSI : fraction, quatrième proportionnelle, produit
DESSIN : Deux fractions côte à côte avec deux flèches qui se croisent en X entre numérateurs et dénominateurs.

### 20. multiple
MOT : multiple
LEÇON : f7 (5e)
DÉFINITION : Un nombre entier est un multiple d'un autre s'il est dans sa table de multiplication.
EXEMPLE : 42 = 6 × 7
PHRASE : 42 est un multiple de 6 et aussi un multiple de 7.
ATTENTION : Ne confonds pas multiple (plus grand ou égal, sauf 0) et diviseur (plus petit ou égal).
AUTRES FAÇONS DE LE DIRE : dans la table de, divisible par
FAUTES FRÉQUENTES : multipe, multyple, mulltiple
VOIR AUSSI : diviseur, produit

### 21. diviseur
MOT : diviseur
LEÇON : f16 (3e)
DÉFINITION : Un nombre entier non nul est un diviseur d'un autre si la division euclidienne a un reste égal à zéro.
EXEMPLE : 45 ÷ 9 = 5
PHRASE : 9 est un diviseur de 45 car le reste de la division est 0.
ATTENTION : Ne confonds pas diviseur (9 divise 45) et multiple (45 est un multiple de 9).
AUTRES FAÇONS DE LE DIRE : divise, diviseur commun
FAUTES FRÉQUENTES : divisseur, divizeur, diviseure
VOIR AUSSI : multiple, quotient, fraction irréductible

### 22. demi-droite graduée
MOT : demi-droite graduée
LEÇON : f1b (6e)
DÉFINITION : Une demi-droite graduée est une demi-droite qui commence à 0 et porte des graduations régulièrement espacées.
EXEMPLE : 0 — 1 — 2 — 3
PHRASE : On place la fraction 3/2 exactement au milieu entre 1 et 2 sur la demi-droite graduée.
ATTENTION : L'écart entre deux graduations consécutives doit toujours représenter la même unité.
AUTRES FAÇONS DE LE DIRE : axe gradué, droite graduée, règle graduée
FAUTES FRÉQUENTES : demi droite graduer, demidroite, droite gradue
VOIR AUSSI : abscisse, origine, encadrer
DESSIN : Une demi-droite horizontale partant de 0 avec des traits réguliers marqués 0, 1, 2, 3 et une flèche à droite.

### 23. abscisse
MOT : abscisse
LEÇON : f1b (6e)
DÉFINITION : L'abscisse d'un point est le nombre qui indique sa position sur une droite graduée ou sur l'axe horizontal.
EXEMPLE : A(2,5)
PHRASE : Le point A a pour abscisse 2,5.
ATTENTION : L'abscisse est un nombre, pas un trait ni une ligne.
À PARTIR DE LA 4e : Dans un repère du plan, l'abscisse est le premier nombre des coordonnées d'un point, lu sur l'axe horizontal.
AUTRES FAÇONS DE LE DIRE : position sur l'axe, premier nombre des coordonnées, axe des x
FAUTES FRÉQUENTES : absisse, abcisse, absice
VOIR AUSSI : demi-droite graduée, ordonnée, coordonnées
DESSIN : Une droite graduée avec un point A placé en 2,5 et une flèche indiquant « abscisse = 2,5 ».

---

## 3. Pourcentages (6 mots)

### 24. pourcentage
MOT : pourcentage
LEÇON : l1 (6e)
DÉFINITION : Un pourcentage est une fraction dont le dénominateur est égal à 100.
EXEMPLE : 25 % = 25/100 = 0,25
PHRASE : 25 % d'une classe signifie 25 élèves sur 100, soit un quart de la classe.
ATTENTION : Un pourcentage s'applique toujours à une quantité de départ précise.
AUTRES FAÇONS DE LE DIRE : sur cent, %, pour cent
FAUTES FRÉQUENTES : poursentage, pourcantaje, porsentage
VOIR AUSSI : proportion, fraction

### 25. proportion
MOT : proportion
LEÇON : l7 (6e)
DÉFINITION : La proportion d'une partie dans un ensemble est le quotient de l'effectif de cette partie par l'effectif total.
EXEMPLE : 15/20 = 0,75 = 75 %
PHRASE : Si 15 élèves sur 20 font du sport, la proportion est 15/20, soit 75 %.
ATTENTION : Une proportion est toujours un nombre compris entre 0 et 1 (ou entre 0 % et 100 %).
AUTRES FAÇONS DE LE DIRE : part, fréquence, fraction d'un total
FAUTES FRÉQUENTES : proporsion, propotion, proporttion
VOIR AUSSI : pourcentage, quotient, fraction

### 26. augmentation
MOT : augmentation
LEÇON : l4 (5e)
DÉFINITION : Une augmentation est une hausse d'une valeur, obtenue en ajoutant une quantité ou un pourcentage à la valeur de départ.
EXEMPLE : 50 + 10 % × 50 = 55
PHRASE : Après une augmentation de 10 %, un article à 50 € coûte 55 €.
ATTENTION : Augmenter de 10 % ne revient pas à ajouter 10 € !
AUTRES FAÇONS DE LE DIRE : hausse, augmenter, majoration, en plus
FAUTES FRÉQUENTES : ogmentation, augmantation, augmentasion
VOIR AUSSI : réduction, pourcentage, coefficient multiplicateur

### 27. réduction
MOT : réduction
LEÇON : l4 (5e)
DÉFINITION : Pour un prix, une réduction est une baisse ; pour une figure, une réduction est une copie plus petite qui garde la même forme.
EXEMPLE : 80 − 25 % × 80 = 60
PHRASE : Après une réduction de 25 %, un manteau à 80 € coûte 60 €.
ATTENTION : En géométrie, réduire une figure multiplie toutes ses longueurs par un nombre compris entre 0 et 1.
AUTRES FAÇONS DE LE DIRE : remise, solde, baisse, diminuer, rabais
FAUTES FRÉQUENTES : reduksion, redution, réducttion
VOIR AUSSI : augmentation, agrandissement, pourcentage

### 28. coefficient multiplicateur
MOT : coefficient multiplicateur
LEÇON : l10 (4e)
DÉFINITION : Le coefficient multiplicateur est le nombre par lequel on multiplie une valeur de départ pour obtenir la valeur finale après un pourcentage d'évolution.
EXEMPLE : 1 + 20/100 = 1,20
PHRASE : Pour augmenter un prix de 20 %, on le multiplie par le coefficient multiplicateur 1,20.
ATTENTION : Pour une baisse de 20 %, on soustrait : le coefficient multiplicateur vaut 1 − 0,20 = 0,80.
AUTRES FAÇONS DE LE DIRE : CM, facteur d'évolution, multiplier par 1 + t/100
FAUTES FRÉQUENTES : coeficient multiplicateur, coefficiant, coéfficient
VOIR AUSSI : augmentation, réduction, taux d'évolution

### 29. taux d'évolution
MOT : taux d'évolution
LEÇON : l8 (3e)
DÉFINITION : Le taux d'évolution est le pourcentage qui mesure une augmentation ou une baisse par rapport à la valeur de départ.
EXEMPLE : (69 − 60) ÷ 60 = 0,15 = 15 %
PHRASE : Passer de 60 € à 69 € correspond à un taux d'évolution de +15 %.
ATTENTION : On divise toujours par la valeur de départ, jamais par la valeur d'arrivée.
AUTRES FAÇONS DE LE DIRE : pourcentage d'évolution, variation en pourcentage
FAUTES FRÉQUENTES : tau d'evolution, tot d'evolution, taux devolusion
VOIR AUSSI : coefficient multiplicateur, augmentation, réduction

---

## 4. Proportionnalité (12 mots)

### 30. proportionnel
MOT : proportionnel
LEÇON : p1 (6e)
DÉFINITION : Deux grandeurs sont proportionnelles si on obtient les valeurs de l'une en multipliant celles de l'autre par un même nombre non nul.
EXEMPLE : 3 kg → 9 € et 5 kg → 15 €
PHRASE : Le prix des pommes est proportionnel à leur masse car on multiplie toujours par 3.
ATTENTION : L'âge et la taille d'une personne ne sont pas proportionnels.
AUTRES FAÇONS DE LE DIRE : proportionnalité, tableau de proportionnalité
FAUTES FRÉQUENTES : proporsionnel, proportionel, propotionnel
VOIR AUSSI : coefficient de proportionnalité, linéarité, fonction linéaire

### 31. coefficient de proportionnalité
MOT : coefficient de proportionnalité
LEÇON : p7 (5e)
DÉFINITION : Le coefficient de proportionnalité est le nombre fixe par lequel on multiplie la première ligne d'un tableau pour obtenir la seconde.
EXEMPLE : 18 ÷ 4 = 4,5
PHRASE : Si 4 cahiers coûtent 18 €, le coefficient de proportionnalité est 4,5.
ATTENTION : Il ne faut pas confondre ce nombre avec un nombre que l'on ajoute.
AUTRES FAÇONS DE LE DIRE : nombre multiplicateur, prix unitaire, opérateur de proportionnalité
FAUTES FRÉQUENTES : coeficient de proportionnalite, coefficiant de proportionnalite
VOIR AUSSI : proportionnel, retour à l'unité, fonction linéaire
DESSIN : Un tableau à deux lignes avec une flèche courbe sur le côté droit marquée « × 4,5 ».

### 32. linéarité
MOT : linéarité
LEÇON : p2 (6e)
DÉFINITION : La linéarité permet de calculer dans une situation de proportionnalité en additionnant deux colonnes ou en multipliant une colonne par un nombre.
EXEMPLE : 2 lots → 7 € donc 6 lots → 21 €
PHRASE : Par linéarité, pour 3 fois plus de lots, on paie 3 fois plus cher.
ATTENTION : Cette méthode ne s'applique que si la situation est bien proportionnelle.
AUTRES FAÇONS DE LE DIRE : passage d'une colonne à l'autre, additionner des colonnes
FAUTES FRÉQUENTES : linearitter, linairite, lineairite
VOIR AUSSI : proportionnel, retour à l'unité

### 33. retour à l'unité
MOT : retour à l'unité
LEÇON : p4 (6e)
DÉFINITION : Le retour à l'unité consiste à calculer la valeur pour 1 objet ou 1 unité, puis à multiplier par la quantité voulue.
EXEMPLE : 5 stylos → 10 € donc 1 stylo → 2 € et 7 stylos → 14 €
PHRASE : Grâce au retour à l'unité, on trouve le prix d'un stylo puis celui de 7 stylos.
ATTENTION : Pense à bien diviser par le nombre d'objets de départ pour trouver la valeur de 1.
AUTRES FAÇONS DE LE DIRE : passer par 1, prix à l'unité, méthode de l'unité
FAUTES FRÉQUENTES : retour a lunite, retour a l'unitter, retoure a l'unite
VOIR AUSSI : proportionnel, coefficient de proportionnalité, linéarité

### 34. quatrième proportionnelle
MOT : quatrième proportionnelle
LEÇON : p12 (4e)
DÉFINITION : Dans un tableau de proportionnalité à quatre cases, la quatrième proportionnelle est le nombre manquant que l'on calcule à partir des trois autres.
EXEMPLE : 4 × 15 ÷ 6 = 10
PHRASE : Dans le tableau (6 ; 4) et (15 ; ?), la quatrième proportionnelle vaut 10.
ATTENTION : Vérifie toujours que les grandeurs de chaque ligne sont dans la même unité.
AUTRES FAÇONS DE LE DIRE : valeur manquante, produit en croix dans un tableau
FAUTES FRÉQUENTES : quatrieme proportionel, catrieme proportionnelle, 4eme proportionel
VOIR AUSSI : proportionnel, produits en croix

### 35. échelle
MOT : échelle
LEÇON : p6 (6e)
DÉFINITION : L'échelle d'un plan est le quotient d'une longueur sur le dessin par la longueur réelle, exprimées dans la même unité.
EXEMPLE : 1/500
PHRASE : À l'échelle 1/500, 1 cm sur le plan représente 500 cm (soit 5 m) en réalité.
ATTENTION : Convertis toujours les deux longueurs dans la même unité avant de calculer une échelle.
AUTRES FAÇONS DE LE DIRE : échelle d'une carte, échelle d'un plan
FAUTES FRÉQUENTES : echele, écheles, eschelle
VOIR AUSSI : proportionnel, agrandissement, réduction

### 36. vitesse moyenne
MOT : vitesse moyenne
LEÇON : p10 (5e)
DÉFINITION : La vitesse moyenne est le quotient de la distance parcourue par la durée du parcours.
EXEMPLE : 180 ÷ 2 = 90
PHRASE : Une voiture qui parcourt 180 km en 2 heures a une vitesse moyenne de 90 km/h.
ATTENTION : Attention aux unités : 1 h 30 min s'écrit 1,5 h, et pas 1,30 h !
AUTRES FAÇONS DE LE DIRE : vitesse, kilomètres par heure, d ÷ t
FAUTES FRÉQUENTES : vitese moyenne, vitesse moyene, vittesse
VOIR AUSSI : quotient, proportionnel

### 37. ratio
MOT : ratio
LEÇON : p13 (4e)
DÉFINITION : Un ratio compare deux ou trois quantités en indiquant le nombre de parts égales de chacune.
EXEMPLE : 2 : 3
PHRASE : Un sirop préparé au ratio 2 : 3 contient 2 parts de sirop pour 3 parts d'eau, soit 5 parts en tout.
ATTENTION : Dans un ratio 2 : 3, l'ordre compte : ce n'est pas la même chose que 3 : 2.
AUTRES FAÇONS DE LE DIRE : partage selon un ratio, parts proportionnelles
FAUTES FRÉQUENTES : rassio, rathio, ratiot
VOIR AUSSI : proportionnel, proportion, fraction
DESSIN : Une barre de 5 cases égales : 2 cases rouges pour le sirop et 3 cases bleues pour l'eau.

### 38. agrandissement
MOT : agrandissement
LEÇON : p16 (4e)
DÉFINITION : Un agrandissement d'une figure multiplie toutes ses longueurs par un même nombre plus grand que 1, sans changer les angles.
EXEMPLE : 4 × 2,5 = 10
PHRASE : Un segment de 4 cm agrandi par 2,5 mesure 10 cm.
ATTENTION : Dans un agrandissement, les angles ne sont pas multipliés : ils restent identiques.
AUTRES FAÇONS DE LE DIRE : agrandir une figure, zoom, rapport d'agrandissement
FAUTES FRÉQUENTES : agrandisement, aggrandissement, agrandicement
VOIR AUSSI : réduction, échelle, proportionnel
DESSIN : Deux triangles de même forme côte à côte, le second ayant des côtés deux fois plus longs que le premier.

### 39. fonction linéaire
MOT : fonction linéaire
LEÇON : p17 (3e)
DÉFINITION : Une fonction linéaire associe à tout nombre x le produit ax, où a est un nombre fixé.
EXEMPLE : f(x) = 3x
PHRASE : La fonction qui triple chaque nombre est une fonction linéaire de coefficient 3.
ATTENTION : Sa représentation graphique est toujours une droite qui passe par l'origine du repère.
AUTRES FAÇONS DE LE DIRE : fonction de proportionnalité, f(x) = ax
FAUTES FRÉQUENTES : foncsion lineaire, fonction linere, fonction lineair
VOIR AUSSI : proportionnel, coefficient de proportionnalité, image
DESSIN : Un repère avec une droite qui passe par l'origine O(0 ; 0).

### 40. image
MOT : image
LEÇON : p17 (3e)
DÉFINITION : L'image d'un nombre x par une fonction f est le résultat f(x) obtenu après calcul.
EXEMPLE : f(4) = 3 × 4 = 12
PHRASE : Pour f(x) = 3x, l'image de 4 est 12.
ATTENTION : Ne confonds pas l'image (le nombre d'arrivée, lu sur l'axe vertical) avec l'antécédent (le nombre de départ).
AUTRES FAÇONS DE LE DIRE : nombre d'arrivée, résultat d'une fonction, f(x)
FAUTES FRÉQUENTES : imaje, immage, ymage
VOIR AUSSI : antécédent, fonction linéaire, ordonnée

### 41. antécédent
MOT : antécédent
LEÇON : p17 (3e)
DÉFINITION : Un antécédent d'un nombre y par une fonction f est un nombre de départ x qui a pour image y.
EXEMPLE : 3x = 15 donne x = 5
PHRASE : Pour f(x) = 3x, l'antécédent de 15 est 5 car f(5) = 15.
ATTENTION : Ne confonds pas l'antécédent (nombre de départ, sur l'axe horizontal) avec l'image (nombre d'arrivée).
AUTRES FAÇONS DE LE DIRE : nombre de départ, valeur de x
FAUTES FRÉQUENTES : antesedent, antécedant, antécédant
VOIR AUSSI : image, fonction linéaire, abscisse