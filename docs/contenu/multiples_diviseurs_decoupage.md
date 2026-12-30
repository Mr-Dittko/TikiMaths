# Chapitre Multiples, diviseurs et nombres premiers : découpage (6e à 3e)

> **Statut** : **validé le 30/12/2026 (« OK pour tout »).** Leçons déjà vues en classe : aucune. **Chapitre terminé** : les 5 lots (dv1 à dv22) et la fiche mémo sont en ligne, build 165. Écrit par Claude, sans Gemini.
> **Fil conducteur** : un nombre entier se range en rangées égales, donc il s'écrit comme un produit. En découpant le plus possible, on arrive aux nombres premiers. Avec eux, on partage en lots égaux et on prévoit quand deux évènements se retrouvent.
> **Prérequis** : tables de multiplication, division posée. En 4e et en 3e : notation puissance (pu1).

## Leçons
| Leçon | Classe | Titre | Une idée (exemple principal) | Erreur fréquente | Source |
|---|---|---|---|---|---|
| dv1 | 6e | Multiple ou diviseur ? | 56 = 7 × 8 : 56 est un multiple de 7, et 7 est un diviseur de 56 | Inverser les deux mots | ① |
| dv2 | 6e | Divisible par 2, par 5, par 10 | On regarde le chiffre des unités : 1 340, 1 345, 1 346 | Regarder un autre chiffre que celui des unités | ② |
| dv3 | 6e | Trouver tous les diviseurs | 24 biscuits en rangées égales : 1 × 24, 2 × 12, 3 × 8, 4 × 6 | Oublier 1 et le nombre lui-même | ③ |
| dv4 | 6e | La division euclidienne | 295 roses par bouquets de 18 : 295 = 18 × 16 + 7 | Laisser un reste plus grand que le diviseur | ④ |
| dv5 | 6e | Quotient ou quotient + 1 ? | 536 passagers, des bus de 45 places : 12 bus, pas 11 | Répondre par le quotient sans relire la question | ⑤ |
| dv6 | 6e | Les diviseurs communs | 18 et 30 : 1, 2, 3 et 6 | Donner seulement le plus grand, ou oublier 1 | ③ |
| dv7 | 6e | Les multiples communs | 6 et 10 : 30, 60, 90… | Croire qu'il faut toujours multiplier les deux nombres (6 × 10) | ③ |
| dv8 | 5e | Divisible par 3, par 9 | 738 : 7 + 3 + 8 = 18 | Regarder le chiffre des unités, comme pour 2 et 5 | ⑥ |
| dv9 | 5e | Tester n'importe quel diviseur | 420 livres : 18 étagères, non (reste 6) ; 21 étagères, oui | Croire qu'un quotient à virgule convient | ⑦ |
| dv10 | 5e | Un algorithme pour les diviseurs | Les 12 diviseurs de 60 : on teste 1, 2, 3… et on s'arrête quand les paires se croisent ; puis en blocs Scratch | S'arrêter trop tôt | ⑧ |
| dv11 | 5e | Partager en lots identiques | 36 stylos et 48 gommes : 1, 2, 3, 4, 6 ou 12 trousses | Diviser un seul des deux nombres | ⑨ |
| dv12 | 5e | Quand se retrouvent-ils ? | Un bus toutes les 12 min, un autre toutes les 18 min : ensemble au bout de 36 min | Additionner les deux durées | ⑨ |
| dv13 | 4e | Les nombres premiers | Exactement deux diviseurs ; la liste jusqu'à 30 (il y en a 10) | Croire que 1 est premier, ou que tout nombre impair est premier | ⑩ |
| dv14 | 4e | Le crible, jusqu'à 100 | On barre les multiples de 2, 3, 5 et 7 : il reste 25 nombres premiers | Croire que 91 est premier (91 = 7 × 13) | ⑪ |
| dv15 | 4e | Décomposer en facteurs premiers | 132 = 2 × 2 × 3 × 11, avec un arbre, puis par divisions | S'arrêter à 4 × 3 × 11 | ⑫ |
| dv16 | 4e | Lire les diviseurs dans la décomposition | 126 = 2 × 3 × 3 × 7 : divisible par 21 et par 18, pas par 12 | Oublier qu'il faut assez de facteurs (deux fois 2 pour 12) | ⑬ |
| dv17 | 4e | Le plus grand nombre de lots | 434 roses et 620 tulipes : 62 bouquets au plus | Ne prendre qu'un seul facteur commun | ⑭ |
| dv18 | 3e | Décomposer un grand nombre | 2 220 = 2² × 3 × 5 × 37, avec la calculatrice et les puissances | Confondre 2 × 2 × 2 = 2³ et 2 × 3 | ⑮ |
| dv19 | 3e | Se retrouver : grands nombres | Deux ampoules, 153 s et 187 s : ensemble au bout de 1 683 s, soit 28 min 3 s | Multiplier 153 par 187 | ⑯ |
| dv20 | 3e | Les engrenages | Roues de 24 et 36 dents : même position après 3 tours et 2 tours | Donner le même nombre de tours aux deux roues | ⑯ |
| dv21 | 3e 🎓 | Brevet : les paniers de légumes | Lots, reste d'une division, multiple à trouver | | ⑰ |
| dv22 | 3e 🎓 | Brevet : les deux circuits | Durées, facteurs premiers, premier retour ensemble | | ⑱ |

Et une fiche mémo (`dvm`), quatre pages (une par classe). Soit **22 leçons** : 7 en 6e, 5 en 5e, 5 en 4e, 5 en 3e dont 2 brevets. Aucune n'est facultative.

**À placer dans les leçons**
- dv1 : les trois phrases « est un multiple de », « est divisible par », « est un diviseur de ». 0 est un multiple de tous les nombres (une phrase).
- dv7 : le plus petit multiple commun est parfois le produit (4 et 9), parfois non (6 et 10).
- dv9 : 💡 astuce de calcul mental : 371 = 350 + 21, deux multiples de 7, donc 371 aussi.
- dv10 : 36 a un nombre impair de diviseurs (6 × 6).
- dv13 : 2 est le seul nombre premier pair ; contre-exemple avec 9 et 15.
- dv17 : toutes les compositions possibles, puis la plus grande.
- **Vocabulaire** : « plus grand diviseur commun » et « plus petit multiple commun » en toutes lettres. Les sigles PGCD et PPCM ne sont pas dans les programmes : jamais dans les leçons, seulement reconnus par la recherche du lexique.

**Démonstrations** (le statut est écrit dans la page)
| Statut | Leçons |
|---|---|
| Démontrée | dv2 (1 346 = 134 × 10 + 6), dv8 (738 = 7 × 99 + 3 × 9 + 18), dv10 (les diviseurs vont par paires), dv14 (pourquoi s'arrêter à 7 : 11 × 11 dépasse 100), dv16 (on regroupe les facteurs) |
| Admise | dv15 (une seule décomposition, à l'ordre près) |
| Vérifiée sur un exemple, puis admise | dv17 et dv19 (facteurs communs, plus petit multiple commun) |
| Sans objet (définition ou méthode) | dv1, dv3 à dv7, dv9, dv11 à dv13, dv18, dv20 |

## Étapes (à partir de 6 leçons dans une classe)
- **6e** : *Multiples et diviseurs* (dv1 à dv3) ; *La division euclidienne* (dv4, dv5) ; *Diviseurs et multiples communs* (dv6, dv7).
- 5e, 4e et 3e : une liste suffit ; 🎓 brevets à part.

## Lots
| Lot | Leçons | En plus |
|---|---|---|
| 1 | dv1 à dv4 (6e) | lexique : critère de divisibilité, division euclidienne, dividende, reste ; code de reprise |
| 2 | dv5 à dv7 (6e) | jeu « La chaîne des nombres », évaluation de 6e, lexique : multiple commun, diviseur commun |
| 3 | dv8 à dv12 (5e) | jeu « Le chiffre caché », évaluation de 5e |
| 4 | dv13 à dv17 (4e) | jeu « L'arbre à facteurs », évaluation de 4e, lexique : nombre premier, crible, décomposition en facteurs premiers |
| 5 | dv18 à dv22 (3e) | jeu « Les deux phares », évaluation de 3e, fiche mémo ; dernière relecture |

- **La chaîne des nombres** (6e) : une grille de 1 à 30. Chaque nombre touché doit être un multiple ou un diviseur du précédent, et ne sert qu'une fois. Faire la chaîne la plus longue ; toute chaîne exacte compte.
- **Le chiffre caché** (5e) : dans 4■7, trouver **tous** les chiffres qui rendent le nombre divisible par 3, ou par 9, ou par 2 et 3 à la fois…
- **L'arbre à facteurs** (4e) : casser un nombre en deux, puis encore, jusqu'à n'avoir que des nombres premiers. Tous les arbres exacts sont acceptés.
- **Les deux phares** (3e) : deux phares clignotent à des rythmes différents ; prévoir le prochain éclair commun, puis le voir arriver.
- **Évaluations** : 10 questions par classe, 6e comprise.
- **Calculatrice** : proposée en dv9, dv17 à dv22 et pour les divisions longues ailleurs. **Pas** en dv2, dv4, dv8, dv14 et dv15 : le calcul y est la compétence travaillée.
- **Dessins à créer** : rangées de jetons (rectangles), bandes de multiples sur une ligne de temps, grille du crible, arbre de facteurs, roues dentées.

## Citations officielles (mot pour mot)
- ① BO 2025, CM2 : « Déterminer si un nombre entier inférieur ou égal à 10 est un diviseur d’un nombre entier donné ou si un nombre entier donné est un multiple d’un nombre entier inférieur ou égal à 10 » ; 6e : « Les notions de diviseur et de multiple et les tables de multiplication sont réactivées en vue de leur utilisation dans le calcul sur les fractions (simplification, addition et soustraction). »
- ② BO 2025, CM2 : « Seuls les critères de divisibilité par 2, 5 et 10 figurent au programme. »
- ③ BO 2025, CM2 : « Déterminer tous les diviseurs d’un nombre entier inférieur ou égal à 30 » ; « Déterminer les diviseurs communs à deux nombres entiers inférieurs ou égaux à 30 » ; « Déterminer des multiples communs à deux nombres entiers inférieurs à 15 »
- ④ BO 2025, 6e : « Effectuer la division euclidienne d’un nombre entier par un nombre entier inférieur à 100 »
- ⑤ BO 2025, 6e : « Résoudre des problèmes mettant en jeu des divisions euclidiennes »
- ⑥ BO 2026, 5e : « Connaitre les critères de divisibilité par 3 et par 9. »
- ⑦ BO 2026, 5e : « Utiliser les notions de multiples et diviseurs. » ; attendus Éduscol, 5e : « Il détermine si un nombre entier est ou n’est pas multiple ou diviseur d’un autre nombre entier. »
- ⑧ BO 2026, 5e : « Mobiliser un algorithme dans le cadre du calcul numérique. » ; exemples Éduscol 2026, 5e : « trouver les diviseurs d’un nombre, compter le nombre de diviseurs »
- ⑨ Exemples Éduscol 2026, 5e : « Il résout des problèmes faisant intervenir les notions de multiples, diviseurs, quotient et reste. »
- ⑩ BO 2020 : « Définition d’un nombre premier ; liste des nombres premiers inférieurs ou égaux à 30. »
- ⑪ BO 2020 : « Déterminer les nombres premiers inférieurs ou égaux à 100. » ; attendus Éduscol, 4e : « Il détermine la liste des nombres premiers inférieurs à 100. »
- ⑫ Attendus Éduscol, 4e : « Il décompose un nombre entier en produit de facteurs premiers. »
- ⑬ BO 2020 : « Déterminer si un entier est ou n’est pas multiple ou diviseur d’un autre entier. »
- ⑭ Attendus Éduscol, 4e : « Il modélise et résout des problèmes simples mettant en jeu les notions de divisibilité et de nombre premier. » (l'exemple des 434 roses et 620 tulipes en vient)
- ⑮ BO 2020 : « Décomposer un nombre entier en produit de facteurs premiers (à la main ou à l’aide d’un logiciel). » ; attendus Éduscol, 3e : 2 220 fait partie des exemples.
- ⑯ BO 2020 : « Modéliser et résoudre des problèmes mettant en jeu la divisibilité (engrenages, conjonction de phénomènes, etc.). » ; l'exemple des deux ampoules vient des attendus Éduscol de 3e.
- ⑰ Brevet, Nouvelle-Calédonie, 7 décembre 2023, exercice 2 (sujet lu, recueil APMEP 2023).
- ⑱ Brevet, Centres étrangers, 10 juin 2024, exercice 2 (sujet lu, recueil APMEP 2024).

**Pourquoi les nombres premiers sont en 4e.** Le programme 2026 de 5e, en vigueur cette année, ne les demande plus : il les cite seulement en prolongement possible (« Notion de nombre premier et développements sur ce thème »). Le texte de 2020 vaut encore en 4e et en 3e. Les attendus de 2019 les plaçaient dès la 5e : les élèves de 4e en ont donc peut-être déjà vu une partie.

## Les deux brevets (relus, puis recalculés par programme)
- **⑰** José a 39 salades, 78 carottes et 51 aubergines. Les paniers ont tous la même composition, sans reste.
  1. 39 = 3 × 13 ; 78 = 2 × 3 × 13 ; 51 = 3 × 17. Au plus **3 paniers** : 13 salades, 26 carottes et 17 aubergines.
  2. Avec 13 paniers : 51 = 13 × 3 + 12, donc 12 aubergines en trop ; il en manque 1 pour arriver à 52.
  3. Entre 110 et 125 tomates : 117 = 13 × 9, donc 117 au maximum.
- **⑱** Circuit 1 : 5 exercices de 40 s, chacun suivi de 16 s de repos. Circuit 2 : 10 exercices de 30 s, chacun suivi de 5 s de repos.
  1. 5 × 56 = 280 s ; 10 × 35 = 350 s.
  2. 280 = 2³ × 5 × 7 ; 350 = 2 × 5² × 7.
  3. À 2 800 s : 10 tours pour Camille, 8 tours pour Dominique, tous les deux au départ. Première fois ensemble : 1 400 s, soit 23 min 20 s (5 tours et 4 tours).

**Autres vrais sujets, à placer dans les leçons** (tous lus et recalculés)
| Leçon | Sujet | Réponse |
|---|---|---|
| dv8 | Polynésie, 7 septembre 2026, question 7 : la bonne justification pour « 4 836 est divisible par 3 » | la somme des chiffres |
| dv8 | Asie, 15 juin 2026, question 4 : 2 025 et 2 026 sont-ils divisibles par 9 ? | 2 025 seulement |
| dv9 | Brevet 2026 (sujet officiel), question 8 : un diviseur de 387 autre que 1 et 387 | 3, 9, 43 ou 129 |
| dv16 | Polynésie, 9 septembre 2024, exercice 1 : des nombres décomposés, lesquels sont divisibles par 21 ? | ceux qui ont 3 et 7 |
| dv15 | Métropole, 19 septembre 2024, affirmation 1 : 260 = 4 × 5 × 13 est-elle une décomposition en facteurs premiers ? | non, 4 n'est pas premier |
| dv17 | Métropole, 30 juin 2026, exercice 4 : 112 bonbons à la fraise et 140 au caramel | 28 sachets (4 et 5) |
| dv19 | Polynésie, 23 juin 2023 : un tour en 60 s et un tour en 72 s | 360 s (6 tours et 5 tours) |

## Déjà dans l'app (à ne pas répéter)
| Déjà là | Leçon | Ce que fait ce chapitre |
|---|---|---|
| Rendre une fraction irréductible, avec les facteurs premiers | f16 (3e) | dv15 apprend à décomposer, ce que f16 suppose déjà su ; **aucune fraction à simplifier ici**, un lien vers f16 |
| Jeu « Sabre à facteurs » : barrer les facteurs communs d'une fraction | Fractions | « L'arbre à facteurs » construit la décomposition |
| Plus petit dénominateur commun | f7 (5e) | dv7 et dv12 : multiples communs sans fraction |
| Division euclidienne pour écrire 17/5 = 3 + 2/5 | f3 (6e) | dv4 et dv5 : la division elle-même et ses problèmes |
| Démontrer avec n : somme de trois entiers consécutifs, 2n et 2n + 1 | c-leçons de calcul littéral (5e, 4e) | rien de plus |
| Probabilités avec multiples et nombres premiers | pb5, pb18, pb19 | ajouter un lien vers dv13 |
| Fiches de lexique « multiple » et « diviseur » | f7, f16 | les relier à dv1 |

## Laissé de côté
- **L'infinité des nombres premiers** : simple prolongement possible en 5e, démonstration difficile.
- **Le tableur** pour chercher des diviseurs : remplacé par l'algorithme en blocs (dv10).
- **La division décimale** : une autre compétence, absente de l'app.

## Choix qui te reviennent
1. **Découpage** : 22 leçons en 5 lots, avec une évaluation par classe, 6e comprise. *Conseillé.*
2. **Nombres premiers en 4e** (et non en 5e), pour suivre le programme 2026. *Conseillé.*
3. **Brevets** : paniers de légumes et deux circuits. *Conseillé* : ils couvrent les deux grands types, lots et retour ensemble.
4. **Leçons déjà vues en classe** : à compléter, par classe (ou « aucune »).

Code : chapitre `div`, préfixe `dv`, fiche mémo `dvm`, à la fin de `CHAPTER_ORDER`, thème « Nombres ». Code de reprise : version 15, bloc de 32 cases.
