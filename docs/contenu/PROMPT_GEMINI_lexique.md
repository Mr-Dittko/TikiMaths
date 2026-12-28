# Brief Gemini : le lexique « Demande à Tiki »

À coller dans le chat NotebookLM. Chaque mot est suivi de la leçon où il est expliqué et de sa classe (relevé fait dans l'application le 28/12/2026).

```
LEXIQUE « DEMANDE À TIKI »

BUT
L'élève tape un mot (ou une question courte : « c'est quoi un quotient ? »). L'application affiche une fiche écrite d'avance. Ce n'est PAS une intelligence artificielle : elle fonctionne sans internet et ne répond qu'aux mots de cette liste. Tu écris les fiches. Tu ne résous aucun exercice.

LES 72 MOTS (leçon, classe)

1. Calculs
somme (c6, 5e) ; différence (c6, 5e) ; produit (c6, 5e) ; quotient (f1, 6e) ; terme (c6, 5e) ; facteur (c6, 5e) ; carré d'un nombre (r16, 3e) ; racine carrée (e16, 3e) ; priorités de calcul (r14, 4e) ; parenthèses (r8, 5e)

2. Fractions
fraction (f1, 6e) ; numérateur (f2, 6e) ; dénominateur (f2, 6e) ; simplifier (f2, 6e) ; fraction irréductible (f16, 3e) ; inverse (f13, 4e) ; encadrer (f3, 6e) ; comparer (f5, 6e) ; produits en croix (f11, 4e) ; multiple (f7, 5e) ; diviseur (f16, 3e) ; demi-droite graduée (f1b, 6e) ; abscisse (f1b, 6e)

3. Pourcentages
pourcentage (l1, 6e) ; proportion (l7, 6e) ; augmentation (l4, 5e) ; réduction (l4, 5e) ; coefficient multiplicateur (l10, 4e) ; taux d'évolution (l8, 3e)

4. Proportionnalité
proportionnel (p1, 6e) ; coefficient de proportionnalité (p7, 5e) ; linéarité (p2, 6e) ; retour à l'unité (p4, 6e) ; quatrième proportionnelle (p12, 4e) ; échelle (p6, 6e) ; vitesse moyenne (p10, 5e) ; ratio (p13, 4e) ; agrandissement (p16, 4e) ; fonction linéaire (p17, 3e) ; image (p17, 3e) ; antécédent (p17, 3e)

5. Nombres relatifs
nombre relatif (r1, 5e) ; positif (r1, 5e) ; négatif (r1, 5e) ; opposé (r3, 5e) ; distance à zéro (r3, 5e) ; repère (r5, 5e) ; origine (r2, 5e) ; coordonnées (r5, 5e) ; ordonnée (r5, 5e)

6. Calcul littéral
expression littérale (c2, 5e) ; variable (c2, 5e) ; substituer (c4, 5e) ; réduire (c7, 5e) ; développer (c8, 5e) ; factoriser (c9, 5e) ; facteur commun (c9, 5e) ; distributivité (c17, 3e) ; identité remarquable (e15, 3e) ; contre-exemple (c10, 5e) ; démontrer (c11, 5e) ; programme de calcul (r15, 4e)

7. Équations
égalité (c5, 5e) ; équation (e3, 5e) ; inconnue (e2, 6e) ; membre (e6, 4e) ; solution (e6, 4e) ; tester une égalité (c5, 5e) ; opération inverse (e3, 5e) ; isoler (e7, 4e) ; équation produit nul (e13, 3e) ; inéquation (e17, 3e, facultatif)

FORMAT D'UNE FICHE (toujours ces lignes, dans cet ordre)
MOT : quotient
LEÇON : f1 (6e)
DÉFINITION : Le quotient est le résultat d'une division.
EXEMPLE : 12 ÷ 3 = 4
PHRASE : 4 est le quotient de 12 par 3.
ATTENTION : (facultatif) la confusion la plus fréquente, en une phrase.
À PARTIR DE LA 4e : (facultatif) une définition plus précise, seulement si elle est vraiment différente.
AUTRES FAÇONS DE LE DIRE : division, diviser, résultat d'une division
FAUTES FRÉQUENTES : quotien, cotient, quosient
VOIR AUSSI : produit, fraction
DESSIN : (facultatif) une ligne qui décrit un dessin utile. Au plus 20 fiches avec dessin.
Cette fiche est un modèle : garde-la, et écris les 71 autres.

RÈGLES DE DÉFINITION
- Une phrase, deux au maximum. 20 mots par phrase au plus.
- Mots simples : un élève de la classe indiquée doit comprendre seul. N'utilise pas un mot plus difficile que le mot expliqué, ni un mot vu dans une classe supérieure.
- Jamais de définition qui tourne en rond (« simplifier, c'est rendre plus simple »).
- Une définition est mathématiquement exacte. Exemples : une abscisse est un nombre, pas une ligne ; on dit la « distance à zéro ».
- Distingue bien : opposé et inverse ; terme et facteur ; multiple et diviseur ; image et antécédent ; expression et équation ; simplifier et réduire ; développer et factoriser.
- « Réduction » a deux sens (prix ; figure), « carré » aussi (nombre ; figure), et « positif » inclut 0 : dis-le clairement.

EXEMPLES
- Un calcul court, juste, seul sur sa ligne. Les mots vont dans PHRASE.
- Résultats entiers ou décimaux simples. Une fraction seulement si la division ne se termine pas, sauf quand le mot parle des fractions.
- Nombres différents d'une fiche à l'autre. Pas de LaTeX, aucun signe $. Écris : −, ×, ÷, 3x, 7/3, x².

FAUTES FRÉQUENTES ET AUTRES FAÇONS DE LE DIRE
- 2 à 5 fautes réelles d'élèves par mot : son (quotien), lettre oubliée (numerateur), mot voisin (dénominatteur). L'application ignore déjà les accents, les majuscules et le pluriel : ne liste pas ces fautes-là.
- Une même faute n'est jamais donnée à deux mots différents.
- « Autres façons » : synonymes, verbe ou expression d'élève (« le chiffre du bas » pour dénominateur).

VOIR AUSSI : 1 à 3 mots, tous pris dans la liste des 72, écrits exactement pareil.

INTERDIT
- « ça change de côté, ça change de signe » ; « ça marche » ; « tomber juste » ; « les deux côtés » d'une équation (écris « les deux membres »).
- Citer le programme officiel, inventer une leçon ou un numéro de leçon.
- Recopier un dictionnaire, un manuel ou un site : textes originaux.
- Écrire du code.

À LA FIN DU FICHIER
1. 10 questions que des élèves pourraient taper, avec le mot attendu. Ex. : « comment on appelle le résultat d'une division » → quotient.
2. 10 mots de collège absents de la liste mais que les élèves demanderaient dans ces 6 chapitres. Le nom seulement, sans fiche.
3. Vérification : 72 fiches ; chaque calcul refait ; chaque « voir aussi » présent dans la liste ; aucune faute en double. Écris « À VÉRIFIER » à côté de tout point dont tu n'es pas sûr.

Livre un seul fichier .md. Si c'est trop long : rubriques 1 à 4 d'abord, puis 5 à 7.
```
