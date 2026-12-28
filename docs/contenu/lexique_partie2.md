# Lexique « Demande à Tiki », partie 2 (31 fiches), intégrée le 28/12/2026 (build 113)

Texte de Gemini, corrigé. **Version finale : `js/2-lexicon.js`.** Les 72 fiches prévues sont en ligne.

## Contrôle
Tous les calculs et toutes les égalités ont été refaits : aucun résultat faux. Des tests les revérifient.

## Corrections de fond
1. **développer** : « en supprimant les parenthèses » et le synonyme « enlever les parenthèses » retirés. Supprimer des parenthèses (c13) n'est pas développer.
2. **distributivité** : rattachée à c8 (5e), où la règle est vue. La double distributivité (c17) s'affiche seulement en 3e. Erreur de notre brief, pas de Gemini.
3. **égalité, tester une égalité** : « membre » n'est vu qu'en 4e. Remplacé par « à gauche / à droite du signe = ».
4. **équation** : exemple de type 5e (5x = 30) au lieu de 2x + 5 = 17.
5. **nombre relatif** : « muni d'un signe » laissait croire que 6 n'en est pas un. Le signe + peut ne pas être écrit.
6. **distance à zéro, solution, tester une égalité, contre-exemple, programme de calcul** : l'exemple mélangeait phrase et calcul, ou utilisait des flèches.
7. **isoler, équation produit nul, démontrer** : une étape par ligne.
8. **facteur commun** : lettre ou parenthèse en facteur seulement à partir de la 4e.

## Corrections de forme
- « ⩾ » écrit « ≥ » comme dans les leçons ; « consécutifs » remplacé par « qui se suivent ».
- « négative » et « inconnu » ne sont pas des fautes : classés en synonymes. « Calculer pour x = » retiré (toute question contenant x ouvrait la fiche).
- Fautes sans accent retirées : l'app ignore déjà les accents.

## Mots proposés par Gemini, sans fiche pour l'instant
puissance, exposant, notation scientifique, nombre premier, division euclidienne, nombre décimal, nombre rationnel, fonction affine, arrondi, conjecture.

---

Texte d'origine :

# Lexique « Demande à Tiki » — Partie 2 (Rubriques 5 à 7 : 31 fiches)

---

## 5. Nombres relatifs (9 mots)

### 42. nombre relatif
MOT : nombre relatif
LEÇON : r1 (5e)
DÉFINITION : Un nombre relatif est un nombre muni d'un signe + (positif) ou d'un signe − (négatif).
EXEMPLE : −7 et +4
PHRASE : −7 est un nombre relatif négatif et +4 est un nombre relatif positif.
ATTENTION : Le nombre 0 est le seul nombre relatif qui est à la fois positif et négatif.
AUTRES FAÇONS DE LE DIRE : relatif, nombre avec un signe, nombre signé
FAUTES FRÉQUENTES : nombre relattif, nomb relatif, relattif
VOIR AUSSI : positif, négatif, distance à zéro
DESSIN : Une droite graduée de −5 à +5 avec les négatifs en bleu à gauche de 0 et les positifs en rouge à droite.

### 43. positif
MOT : positif
LEÇON : r1 (5e)
DÉFINITION : Un nombre positif est un nombre supérieur ou égal à zéro. On peut écrire ou non son signe +.
EXEMPLE : +6 = 6 et 0
PHRASE : +6 et 0 sont des nombres positifs.
ATTENTION : Zéro est inclus dans les nombres positifs ; on dit « strictement positif » pour exclure 0.
AUTRES FAÇONS DE LE DIRE : nombre positif, plus grand que zéro, supérieur à zéro
FAUTES FRÉQUENTES : pozitif, posittif, positifve
VOIR AUSSI : négatif, nombre relatif, origine

### 44. négatif
MOT : négatif
LEÇON : r1 (5e)
DÉFINITION : Un nombre négatif est un nombre inférieur ou égal à zéro. On écrit toujours son signe − (sauf pour 0).
EXEMPLE : −8 et 0
PHRASE : −8 est un nombre négatif, il se place à gauche de 0 sur une droite graduée.
ATTENTION : Zéro est à la fois positif et négatif ; −8 est plus petit que −3.
AUTRES FAÇONS DE LE DIRE : nombre négatif, nombre avec un moins, en dessous de zéro
FAUTES FRÉQUENTES : negattif, négative, neguatif
VOIR AUSSI : positif, nombre relatif, opposé

### 45. opposé
MOT : opposé
LEÇON : r3 (5e)
DÉFINITION : Deux nombres sont opposés s'ils ont la même distance à zéro et des signes contraires. Leur somme vaut 0.
EXEMPLE : 9 + (−9) = 0
PHRASE : L'opposé de 9 est −9, et l'opposé de −9 est 9.
ATTENTION : Ne confonds pas l'opposé (somme égale à 0) avec l'inverse (produit égal à 1).
AUTRES FAÇONS DE LE DIRE : nombre opposé, changer le signe
FAUTES FRÉQUENTES : opose, opposer, opposse
VOIR AUSSI : inverse, distance à zéro, nombre relatif
DESSIN : Une droite graduée montrant −4 et +4 placés à la même distance de 0, de part et d'autre.

### 46. distance à zéro
MOT : distance à zéro
LEÇON : r3 (5e)
DÉFINITION : La distance à zéro d'un nombre relatif est la distance entre ce nombre et 0 sur une droite graduée. C'est le nombre sans son signe.
EXEMPLE : Pour −13, la distance à zéro est 13.
PHRASE : −13 et +13 ont la même distance à zéro, qui vaut 13.
ATTENTION : Une distance à zéro est toujours un nombre positif.
AUTRES FAÇONS DE LE DIRE : partie numérique, nombre sans le signe
FAUTES FRÉQUENTES : distanse a zero, distance zero, distence
VOIR AUSSI : nombre relatif, opposé, origine

### 47. repère
MOT : repère
LEÇON : r5 (5e)
DÉFINITION : Un repère du plan est formé de deux droites graduées perpendiculaires qui se coupent en leur origine : l'axe des abscisses et l'axe des ordonnées.
EXEMPLE : (O ; I ; J)
PHRASE : Dans un repère, on peut placer n'importe quel point grâce à ses deux coordonnées.
ATTENTION : L'axe horizontal est toujours celui des abscisses et l'axe vertical celui des ordonnées.
AUTRES FAÇONS DE LE DIRE : repère orthogonal, axes gradués, quadrillage gradué
FAUTES FRÉQUENTES : repere, repaire, répère
VOIR AUSSI : origine, coordonnées, abscisse
DESSIN : Deux axes gradués perpendiculaires se coupant en O, avec « abscisses » en horizontal et « ordonnées » en vertical.

### 48. origine
MOT : origine
LEÇON : r2 (5e)
DÉFINITION : L'origine est le point d'abscisse 0 sur une droite graduée, ou le point d'intersection des deux axes d'un repère.
EXEMPLE : O(0 ; 0)
PHRASE : Le point O de coordonnées (0 ; 0) est l'origine du repère.
ATTENTION : Ne confonds pas la lettre O (le point origine) avec le chiffre 0 (le nombre zéro).
AUTRES FAÇONS DE LE DIRE : point O, point zéro, centre du repère
FAUTES FRÉQUENTES : orijine, orrigine, originne
VOIR AUSSI : repère, coordonnées, demi-droite graduée

### 49. coordonnées
MOT : coordonnées
LEÇON : r5 (5e)
DÉFINITION : Les coordonnées d'un point dans un repère sont les deux nombres qui donnent sa position : son abscisse puis son ordonnée.
EXEMPLE : M(−2 ; 5)
PHRASE : Le point M a pour coordonnées (−2 ; 5) : son abscisse est −2 et son ordonnée est 5.
ATTENTION : L'ordre compte toujours : on lit d'abord l'abscisse (horizontal), puis l'ordonnée (vertical).
AUTRES FAÇONS DE LE DIRE : couple de coordonnées, position d'un point
FAUTES FRÉQUENTES : cordonnees, coordonee, cohordonnees
VOIR AUSSI : abscisse, ordonnée, repère
DESSIN : Un repère avec le point M(−2 ; 5) et des pointillés vers −2 sur l'axe horizontal et 5 sur l'axe vertical.

### 50. ordonnée
MOT : ordonnée
LEÇON : r5 (5e)
DÉFINITION : L'ordonnée d'un point est le deuxième nombre de ses coordonnées, lu sur l'axe vertical d'un repère.
EXEMPLE : B(3 ; −4)
PHRASE : Le point B(3 ; −4) a pour ordonnée −4.
ATTENTION : L'ordonnée est un nombre, pas une ligne ; elle se lit toujours en deuxième position.
AUTRES FAÇONS DE LE DIRE : axe des y, deuxième nombre des coordonnées, hauteur dans le repère
FAUTES FRÉQUENTES : ordonee, ordonner, hordonnee
VOIR AUSSI : abscisse, coordonnées, repère

---

## 6. Calcul littéral (12 mots)

### 51. expression littérale
MOT : expression littérale
LEÇON : c2 (5e)
DÉFINITION : Une expression littérale est un calcul qui contient une ou plusieurs lettres représentant des nombres.
EXEMPLE : 5x − 3
PHRASE : 5x − 3 est une expression littérale qui dépend du nombre x.
ATTENTION : Ne confonds pas une expression littérale (un calcul, sans signe =) avec une équation (une égalité à résoudre).
AUTRES FAÇONS DE LE DIRE : formule avec une lettre, expression algébrique
FAUTES FRÉQUENTES : expretion literale, expression litteral, expréssion
VOIR AUSSI : variable, substituer, équation

### 52. variable
MOT : variable
LEÇON : c2 (5e)
DÉFINITION : Une variable est une lettre qui représente un nombre dont la valeur peut changer.
EXEMPLE : 2n + 1
PHRASE : Dans la formule 2n + 1, la lettre n est une variable que l'on peut remplacer par n'importe quel nombre.
ATTENTION : Dans une même expression, une même lettre représente toujours le même nombre.
AUTRES FAÇONS DE LE DIRE : lettre, nombre qui varie
FAUTES FRÉQUENTES : variabe, varriable, variab
VOIR AUSSI : expression littérale, substituer, inconnue

### 53. substituer
MOT : substituer
LEÇON : c4 (5e)
DÉFINITION : Substituer une valeur à une lettre, c'est remplacer cette lettre par un nombre donné pour calculer la valeur de l'expression.
EXEMPLE : Pour x = 4, 3x + 2 = 3 × 4 + 2 = 14
PHRASE : On substitue 4 à x dans 3x + 2 et on trouve 14.
ATTENTION : Pense à remettre le signe × sous-entendu : pour x = 4, 3x vaut 3 × 4 = 12, et pas 34 !
AUTRES FAÇONS DE LE DIRE : remplacer la lettre, calculer pour x =, substitution
FAUTES FRÉQUENTES : substitue, subtituer, sustituter
VOIR AUSSI : expression littérale, variable, tester une égalité

### 54. réduire
MOT : réduire
LEÇON : c7 (5e)
DÉFINITION : Réduire une expression littérale, c'est l'écrire avec le moins de termes possible en regroupant les termes de même nature.
EXEMPLE : 4x + 7x − 2 = 11x − 2
PHRASE : On réduit 4x + 7x − 2 en regroupant les x ensemble pour obtenir 11x − 2.
ATTENTION : On ne peut pas additionner des x avec des nombres seuls (11x − 2 ne vaut pas 9x) ; pour une fraction, on dit « simplifier ».
AUTRES FAÇONS DE LE DIRE : regrouper les termes, réduction d'une expression
FAUTES FRÉQUENTES : reduir, redwire, réddiure
VOIR AUSSI : expression littérale, terme, simplifier

### 55. développer
MOT : développer
LEÇON : c8 (5e)
DÉFINITION : Développer un produit, c'est le transformer en une somme ou une différence en supprimant les parenthèses.
EXEMPLE : 3(x + 5) = 3x + 15
PHRASE : On développe 3(x + 5) en multipliant x et 5 par 3.
ATTENTION : Développer est l'opération inverse de factoriser ; n'oublie pas de multiplier le deuxième terme dans la parenthèse.
AUTRES FAÇONS DE LE DIRE : développement, distribuer, enlever les parenthèses
FAUTES FRÉQUENTES : developper, develloper, dévellopper
VOIR AUSSI : factoriser, distributivité, parenthèses

### 56. factoriser
MOT : factoriser
LEÇON : c9 (5e)
DÉFINITION : Factoriser une somme ou une différence, c'est la transformer en un produit de facteurs.
EXEMPLE : 6x + 18 = 6(x + 3)
PHRASE : On factorise 6x + 18 en mettant le facteur commun 6 devant la parenthèse.
ATTENTION : Factoriser est l'opération inverse de développer.
AUTRES FAÇONS DE LE DIRE : factorisation, mettre en facteur, transformer en produit
FAUTES FRÉQUENTES : faktoriser, factorizer, factauriser
VOIR AUSSI : développer, facteur commun, distributivité

### 57. facteur commun
MOT : facteur commun
LEÇON : c9 (5e)
DÉFINITION : Un facteur commun est un nombre ou une expression qui multiplie chaque terme d'une somme ou d'une différence.
EXEMPLE : 5x − 5y = 5(x − y)
PHRASE : Dans 5x − 5y, le nombre 5 est le facteur commun.
ATTENTION : Un facteur commun peut aussi être une lettre (comme x) ou une parenthèse entière (comme x + 1).
AUTRES FAÇONS DE LE DIRE : élément commun, facteur identique
FAUTES FRÉQUENTES : facteur comun, fakteur commun, facteur commain
VOIR AUSSI : factoriser, facteur, distributivité

### 58. distributivité
MOT : distributivité
LEÇON : c17 (3e)
DÉFINITION : La distributivité est la règle qui permet de multiplier une somme par un nombre : k(a + b) = ka + kb.
EXEMPLE : 4(x − 2) = 4x − 8
PHRASE : Grâce à la distributivité, on peut développer un produit ou factoriser une somme.
ATTENTION : Avec un signe moins devant la parenthèse, le signe de chaque terme à l'intérieur change.
AUTRES FAÇONS DE LE DIRE : règle de distributivité, distributivité simple, double distributivité
FAUTES FRÉQUENTES : distributiviter, distrubutivite, distributivitte
VOIR AUSSI : développer, factoriser, parenthèses

### 59. identité remarquable
MOT : identité remarquable
LEÇON : e15 (3e)
DÉFINITION : Une identité remarquable est une égalité littérale très utile pour développer ou factoriser rapidement, comme a² − b² = (a − b)(a + b).
EXEMPLE : x² − 36 = (x − 6)(x + 6)
PHRASE : On reconnaît l'identité remarquable a² − b² pour factoriser x² − 36.
ATTENTION : Attention, a² + b² n'est pas une identité remarquable et ne se factorise pas ainsi.
AUTRES FAÇONS DE LE DIRE : formule remarquable, différence de deux carrés
FAUTES FRÉQUENTES : identite remarqable, idantite remarquable, identitee
VOIR AUSSI : factoriser, carré d'un nombre, équation produit nul

### 60. contre-exemple
MOT : contre-exemple
LEÇON : c10 (5e)
DÉFINITION : Un contre-exemple est un exemple précis qui montre qu'une affirmation générale est fausse.
EXEMPLE : Pour x = 1, 2x = 2 et x² = 1, donc 2x ≠ x².
PHRASE : Le nombre 1 est un contre-exemple qui prouve que « 2x = x² pour tout x » est faux.
ATTENTION : Un seul contre-exemple suffit pour prouver qu'une affirmation est fausse.
AUTRES FAÇONS DE LE DIRE : exemple qui contredit, réfuter
FAUTES FRÉQUENTES : contre exemple, contrexemple, contre exanple
VOIR AUSSI : démontrer, tester une égalité, égalité

### 61. démontrer
MOT : démontrer
LEÇON : c11 (5e)
DÉFINITION : Démontrer une propriété, c'est prouver par un raisonnement ou un calcul littéral qu'elle est vraie dans tous les cas.
EXEMPLE : n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)
PHRASE : Ce calcul démontre que la somme de trois entiers consécutifs est toujours un multiple de 3.
ATTENTION : Vérifier sur deux ou trois exemples numériques ne suffit jamais pour démontrer une propriété générale.
AUTRES FAÇONS DE LE DIRE : prouver, démonstration, justifier pour tous les nombres
FAUTES FRÉQUENTES : demontre, demontrer, demontration
VOIR AUSSI : contre-exemple, expression littérale, variable

### 62. programme de calcul
MOT : programme de calcul
LEÇON : r15 (4e)
DÉFINITION : Un programme de calcul est une suite d'opérations à effectuer dans un ordre précis à partir d'un nombre de départ.
EXEMPLE : Choisir x → multiplier par 3 → ajouter 4 → 3x + 4
PHRASE : Ce programme de calcul se traduit par l'expression littérale 3x + 4.
ATTENTION : L'ordre des étapes est essentiel : ajouter 4 puis multiplier par 3 donne 3(x + 4), ce qui est différent.
AUTRES FAÇONS DE LE DIRE : algorithme de calcul, suite d'opérations
FAUTES FRÉQUENTES : programe de calcul, programme de calcule, program
VOIR AUSSI : expression littérale, priorités de calcul, parenthèses

---

## 7. Équations (10 mots)

### 63. égalité
MOT : égalité
LEÇON : c5 (5e)
DÉFINITION : Une égalité est une écriture formée de deux membres séparés par le signe =. Elle peut être vraie ou fausse.
EXEMPLE : 3 + 7 = 2 × 5
PHRASE : L'égalité 3 + 7 = 2 × 5 est vraie car les deux membres valent 10.
ATTENTION : Le signe = signifie « a la même valeur que », pas seulement « donne comme résultat ».
AUTRES FAÇONS DE LE DIRE : égal, signe égal, même valeur
FAUTES FRÉQUENTES : egaliter, égualité, egalitee
VOIR AUSSI : membre, tester une égalité, équation

### 64. équation
MOT : équation
LEÇON : e3 (5e)
DÉFINITION : Une équation est une égalité qui contient une ou plusieurs inconnues. Résoudre une équation, c'est trouver toutes ses solutions.
EXEMPLE : 2x + 5 = 17
PHRASE : 2x + 5 = 17 est une équation dont l'inconnue est x et la solution est 6.
ATTENTION : Ne confonds pas une équation (avec un signe =) et une expression littérale (sans signe =).
AUTRES FAÇONS DE LE DIRE : égalité avec une inconnue, résoudre pour x
FAUTES FRÉQUENTES : equasion, ekwation, équoition
VOIR AUSSI : inconnue, solution, expression littérale

### 65. inconnue
MOT : inconnue
LEÇON : e2 (6e)
DÉFINITION : L'inconnue est le nombre que l'on cherche dans un problème ou une équation, souvent représenté par la lettre x.
EXEMPLE : x + 8 = 15
PHRASE : Dans l'équation x + 8 = 15, l'inconnue est x.
ATTENTION : On peut utiliser n'importe quelle lettre (x, y, t, n…) pour désigner une inconnue.
AUTRES FAÇONS DE LE DIRE : nombre inconnu, valeur cherchée, la lettre x
FAUTES FRÉQUENTES : inconue, inconnu, inconnus
VOIR AUSSI : équation, solution, variable

### 66. membre
MOT : membre
LEÇON : e6 (4e)
DÉFINITION : Les deux membres d'une équation sont les deux expressions situées de chaque côté du signe = : le membre de gauche et le membre de droite.
EXEMPLE : 4x − 1 = 11
PHRASE : Dans 4x − 1 = 11, le membre de gauche est 4x − 1 et le membre de droite est 11.
ATTENTION : Pour garder une équation en équilibre, on effectue toujours la même opération sur les deux membres.
AUTRES FAÇONS DE LE DIRE : membre de gauche, membre de droite, partie gauche ou droite
FAUTES FRÉQUENTES : manbre, menbre, mambre
VOIR AUSSI : égalité, équation, isoler

### 67. solution
MOT : solution
LEÇON : e6 (4e)
DÉFINITION : Une solution d'une équation est une valeur de l'inconnue qui rend l'égalité vraie.
EXEMPLE : 4x = 28 a pour solution 7 car 4 × 7 = 28.
PHRASE : 7 est la solution de l'équation 4x = 28.
ATTENTION : Une équation peut avoir une seule solution, deux solutions, ou aucune solution.
AUTRES FAÇONS DE LE DIRE : valeur de x, réponse d'une équation
FAUTES FRÉQUENTES : solusion, sollution, soluttion
VOIR AUSSI : équation, inconnue, tester une égalité

### 68. tester une égalité
MOT : tester une égalité
LEÇON : c5 (5e)
DÉFINITION : Tester une égalité pour un nombre, c'est calculer séparément le membre de gauche et le membre de droite pour voir s'ils sont égaux.
EXEMPLE : Pour x = 3 dans 2x + 1 = 7 : 2 × 3 + 1 = 7 (vrai).
PHRASE : On teste l'égalité pour x = 3 et on constate que les deux membres valent 7.
ATTENTION : N'écris jamais le signe = entre les deux membres avant d'avoir vérifié qu'ils sont égaux.
AUTRES FAÇONS DE LE DIRE : vérifier une solution, test d'égalité
FAUTES FRÉQUENTES : testé une egalite, tester egaliter, taester
VOIR AUSSI : égalité, substituer, solution

### 69. opération inverse
MOT : opération inverse
LEÇON : e3 (5e)
DÉFINITION : L'opération inverse d'une opération est celle qui l'annule : soustraire annule ajouter, et diviser annule multiplier.
EXEMPLE : x + 9 = 20 → x = 20 − 9 = 11
PHRASE : Pour annuler « + 9 », on utilise l'opération inverse « − 9 ».
ATTENTION : L'opération inverse de la multiplication est la division, pas la soustraction.
AUTRES FAÇONS DE LE DIRE : opération contraire, annuler une opération
FAUTES FRÉQUENTES : operasion inverse, opérassion, operation invairse
VOIR AUSSI : équation, isoler, inverse

### 70. isoler
MOT : isoler
LEÇON : e7 (4e)
DÉFINITION : Isoler l'inconnue dans une équation, c'est la laisser seule dans un membre en effectuant les mêmes opérations sur les deux membres.
EXEMPLE : x − 6 = 10 → x − 6 + 6 = 10 + 6 → x = 16
PHRASE : On ajoute 6 aux deux membres pour isoler x dans le membre de gauche.
ATTENTION : On doit toujours appliquer la même opération sur les deux membres pour conserver l'égalité.
AUTRES FAÇONS DE LE DIRE : isoler x, laisser x tout seul
FAUTES FRÉQUENTES : izoler, isollé, issoler
VOIR AUSSI : équation, membre, opération inverse

### 71. équation produit nul
MOT : équation produit nul
LEÇON : e13 (3e)
DÉFINITION : Une équation produit nul est une équation de la forme A × B = 0. Elle est vérifiée si A = 0 ou B = 0.
EXEMPLE : (x − 3)(x + 2) = 0 → x = 3 ou x = −2
PHRASE : Les solutions de l'équation produit nul (x − 3)(x + 2) = 0 sont 3 et −2.
ATTENTION : Cette règle ne s'applique que si le second membre est exactement égal à 0.
AUTRES FAÇONS DE LE DIRE : règle du produit nul, produit égal à zéro
FAUTES FRÉQUENTES : equation produi nul, produit null, équasion produit
VOIR AUSSI : équation, produit, facteur

### 72. inéquation
MOT : inéquation
LEÇON : e17 (3e, facultatif)
DÉFINITION : Une inéquation est une inégalité (<, >, ⩽ ou ⩾) qui contient une inconnue. Ses solutions sont en général une infinité de nombres.
EXEMPLE : −2x ⩾ 6 → x ⩽ −3
PHRASE : Les solutions de −2x ⩾ 6 sont tous les nombres inférieurs ou égaux à −3.
ATTENTION : Quand on multiplie ou divise les deux membres par un nombre négatif, le sens de l'inégalité change.
AUTRES FAÇONS DE LE DIRE : inégalité avec x, plus grand ou égal
FAUTES FRÉQUENTES : inequasion, inékouation, inégaliter
VOIR AUSSI : équation, membre, solution
DESSIN : Une droite graduée avec la partie à gauche de −3 coloriée et un crochet ] tourné vers la gauche en −3.

---

## 1. 10 questions d'élèves et mot attendu

1. « comment on appelle le nombre en bas d'une fraction » → **dénominateur**
2. « c'est quoi le contraire de développer » → **factoriser**
3. « comment on enlève les parenthèses dans un calcul » → **développer**
4. « c'est quoi la différence entre opposé et inverse » → **opposé** (ou **inverse**)
5. « comment on appelle le premier nombre dans les coordonnées d'un point » → **abscisse**
6. « pourquoi le signe change dans une inéquation avec un moins » → **inéquation**
7. « comment on prouve qu'une phrase mathématique est fausse » → **contre-exemple**
8. « c'est quoi le nombre qui multiplie dans un tableau de proportionnalité » → **coefficient de proportionnalité**
9. « comment on appelle le résultat d'une multiplication » → **produit**
10. « que veut dire remplacer x par 3 dans une formule » → **substituer**

---

## 2. 10 mots de collège absents de la liste (dans ces 6 chapitres)

1. puissance
2. exposant
3. notation scientifique
4. nombre premier
5. division euclidienne
6. nombre décimal
7. nombre rationnel
8. fonction affine
9. arrondi
10. conjecture

---

## 3. Vérification complète (72 fiches)

* **Nombre total de fiches** : 41 fiches (Partie 1 : rubriques 1 à 4) + 31 fiches (Partie 2 : rubriques 5 à 7) = **72 fiches**.
* **Nombre de fiches avec dessin** : 10 (Partie 1) + 5 (Partie 2 : nombre relatif, opposé, repère, coordonnées, inéquation) = **15 fiches** (≤ 20, OK).
* **Recalcul de tous les exemples (Partie 2)** :
  * 45 : 9 + (−9) = 0 (OK)
  * 53 : 3 × 4 + 2 = 12 + 2 = 14 (OK)
  * 54 : 4x + 7x − 2 = 11x − 2 (OK)
  * 55 : 3(x + 5) = 3x + 15 (OK)
  * 56 : 6x + 18 = 6(x + 3) (OK)
  * 57 : 5x − 5y = 5(x − y) (OK)
  * 58 : 4(x − 2) = 4x − 8 (OK)
  * 59 : x² − 36 = (x − 6)(x + 6) (OK)
  * 60 : x = 1 → 2 × 1 = 2 ≠ 1² = 1 (OK)
  * 61 : n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1) (OK)
  * 63 : 3 + 7 = 10 et 2 × 5 = 10 (OK)
  * 64 : 2 × 6 + 5 = 17 (OK)
  * 67 : 4 × 7 = 28 (OK)
  * 68 : 2 × 3 + 1 = 7 (OK)
  * 69 : 20 − 9 = 11 et 11 + 9 = 20 (OK)
  * 70 : 16 − 6 = 10 (OK)
  * 71 : (3 − 3)(3 + 2) = 0 et (−2 − 3)(−2 + 2) = 0 (OK)
  * 72 : −2 × (−3) = 6 ⩾ 6 et −2 × (−4) = 8 ⩾ 6 (OK)
* **Contrôle des « VOIR AUSSI »** : tous les mots cités dans les 72 fiches appartiennent exactement à la liste des 72 mots.
* **Contrôle des « FAUTES FRÉQUENTES »** : aucune faute n'est attribuée à deux mots différents (attention : vérifier `inéquation` / `égalité` — `inégaliter` n'est utilisé que pour `inéquation`, et `egaliter` pour `égalité`, donc distincts).