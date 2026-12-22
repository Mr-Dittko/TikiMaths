# TikiMaths — Chapitre « Les fractions » — Lot 2 : Niveau 5e (f7 à f9)

---

### LEÇON f7 — Additionner et soustraire (dénominateurs quelconques)
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras trouver un dénominateur commun pour additionner ou soustraire deux fractions de dénominateurs quelconques.
- Programme : « Additionner et soustraire des fractions de dénominateurs quelconques. » — BO n° 10 du 5 mars 2026, cycle 4 (5e), rubrique *Nombres rationnels* (complément hors BO : Éduscol, *Exemples de mise en œuvre Cycle 4*, recherche d'un dénominateur commun par liste des multiples, exemples 3/8 + 7/6 et 5/12 − 2/9).
- Prérequis : `f2` (fractions égales), `f6` (addition et soustraction avec dénominateurs multiples), multiples d'un entier.

**P1 · Objectif** (texte)
Quand aucun des deux dénominateurs n'est dans la table de l'autre, il faut transformer les deux fractions. Tu sauras trouver un dénominateur commun, puis additionner ou soustraire.

**P2 · Rappel** (quiz)
1) « Quel est le plus petit multiple commun non nul à 6 et 8 ? » | ✔ 24 ; 48 ; 14 ; 12 | « Multiples de 8 : 8, 16, 24 ; multiples de 6 : 6, 12, 18, 24. Le plus petit multiple commun est 24. »
2) « Combien vaut 2/5 + 3/10 ? » | ✔ 7/10 ; 5/15 ; 5/10 ; 6/10 | « On remplace 2/5 par 4/10, puis on calcule : 4/10 + 3/10 = 7/10. »

**P3 · Je découvre** (texte)
Exemple : calculer 3/8 + 5/6.
① On cherche le plus petit multiple commun à 8 et 6. Multiples de 8 : 8, 16, 24. Multiples de 6 : 6, 12, 18, 24. C'est 24.
② On met les deux fractions sur 24 : 3/8 = (3 × 3)/(8 × 3) = 9/24 et 5/6 = (5 × 4)/(6 × 4) = 20/24.
③ On additionne les numérateurs et on conserve 24 : 9/24 + 20/24 = 29/24.
[schéma : deux barres de même longueur ; la première montre 3/8 découpé en 9/24, la seconde montre 5/6 découpé en 20/24, puis la réunion donne 29 cases sur 24]

**P4 · Pas à pas** (étapes)
« Calcule 5/12 − 2/9. »
① Multiples de 12 : 12, 24, 36. Multiples de 9 : 9, 18, 27, 36. Le plus petit dénominateur commun est 36.
② On transforme la première fraction : 5/12 = (5 × 3)/(12 × 3) = 15/36.
③ On transforme la seconde fraction : 2/9 = (2 × 4)/(9 × 4) = 8/36.
④ On soustrait les numérateurs : 15/36 − 8/36 = 7/36.

**P4 bis · 💡 Astuce** (texte)
Pour trouver vite le plus petit multiple commun, récite seulement la table du PLUS GRAND dénominateur jusqu'à tomber sur un multiple du plus petit.
Ex. : pour 12 et 9, on teste 12 (non), 24 (non), 36 (oui, car 36 = 9 × 4). Inutile de multiplier 12 par 9 !

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Calcule : {A}/{B} {OP} {C}/{D}. »
  - Variante 2 (cuisine, si OP = +) : « Pour préparer un jus de fruits, on mélange {A}/{B} L de jus d'orange et {C}/{D} L de jus d'ananas. Quelle fraction de litre obtient-on ? »
  - Variante 3 (sport, si OP = −) : « Sur une piste d'échauffement, Maya a couru {A}/{B} km et Léo a couru {C}/{D} km. Quelle fraction de kilomètre les sépare ? »
- Variables :
  - Couple (B, D) tiré dans : {(3, 4), (3, 5), (4, 5), (3, 7), (4, 7), (5, 6), (4, 6), (6, 8), (6, 9), (6, 10), (8, 12), (9, 12)} (ordre B/D tiré au sort)
  - M = PPCM(B, D) ; KB = M ÷ B ; KD = M ÷ D
  - A ∈ {1, …, B − 1} avec PGCD(A, B) = 1 ; C ∈ {1, …, D − 1} avec PGCD(C, D) = 1
  - OP ∈ {+, −}
- Contraintes :
  - Si OP = + : N_ok = A × KB + C × KD ; PGCD(N_ok, M) = 1 ; (A + C) × M ≠ (A × KB + C) × (B + D) (garantit 4 choix strictement distincts en écriture et en valeur)
  - Si OP = − : A × KB > C × KD ; N_ok = A × KB − C × KD ; PGCD(N_ok, M) = 1 (garantit 0 < N_ok/(2×M) < N_ok/M < (A×KB − C)/M < (A×KB + C×KD)/M : 0 collision possible)
- Réponse : N_ok/M      - Unité : aucune (ou L, km selon variante)
- Sous-questions : 1) « Quel est le plus petit dénominateur commun à {B} et {D} ? » 2) « Écris les deux fractions avec le dénominateur {M}. » 3) « Calcule le résultat final. »
- 3 mauvaises réponses plausibles :
  - Si OP = + :
    - Additionner aussi les dénominateurs → (A + C)/(B + D)
    - Mettre sur M sans multiplier les numérateurs → (A + C)/M
    - Oublier de multiplier le second numérateur C par KD → (A × KB + C)/M
  - Si OP = − :
    - Additionner au lieu de soustraire → (A × KB + C × KD)/M
    - Oublier de multiplier le second numérateur C par KD → (A × KB − C)/M
    - Additionner les deux dénominateurs communs (M + M) → N_ok/(2 × M)
- Explication : « Le plus petit multiple commun à {B} et {D} est {M}. On remplace {A}/{B} par {A×KB}/{M} et {C}/{D} par {C×KD}/{M}, puis on calcule avec les numérateurs en gardant le dénominateur {M}. »
- Exemple chiffré complet (OP = +) : (B, D) = (8, 6), M = 24, A = 3, C = 5 → « 3/8 + 5/6 » → Réponse : 29/24. Mauvaises réponses : 8/14 ; 8/24 ; 14/24.
- Exemple chiffré complet (OP = −) : (B, D) = (12, 9), M = 36, A = 5, C = 2 → « 5/12 − 2/9 » → Réponse : 7/36. Mauvaises réponses : 23/36 ; 13/36 ; 7/72.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple générique** (appui sur l'égalité des fractions avec multiplicateurs non nuls).
On ne peut pas additionner directement des huitièmes et des sixièmes car les parts ont des tailles différentes. Comme multiplier le numérateur et le dénominateur par un même nombre non nul ne change pas une fraction, 3/8 = 9/24 et 5/6 = 20/24. Les parts sont toutes des vingt-quatrièmes : 9/24 + 20/24 = 29/24.

**P7 · Piège** (texte)
N'additionne jamais les dénominateurs, même après avoir trouvé le dénominateur commun !
Contre-exemple : pour 1/2 + 1/3, le résultat dépasse 1/2 (environ 0,83). Écrire 2/5 = 0,4 est faux : on passe sur 6, puis on calcule 3/6 + 2/6 = 5/6 (et pas 5/12).

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour additionner ou soustraire deux fractions, on cherche d'abord un {{multiple}} commun à leurs deux dénominateurs. » | mots à trouver : multiple | distracteurs : diviseur ; quotient ; reste
  exemple dessous : « Ex. : pour 3/8 et 5/6, le plus petit multiple commun à 8 et 6 est 24. »
- « On transforme chaque fraction pour obtenir le même {{dénominateur}} en multipliant en haut et en bas par un même nombre non nul. » | mots à trouver : dénominateur | distracteurs : numérateur ; produit ; entier
  exemple dessous : « Ex. : 3/8 = 9/24 et 5/6 = 20/24. »
- « Ensuite, on calcule avec les {{numérateurs}} et on conserve le dénominateur commun. » | mots à trouver : numérateurs | distracteurs : dénominateurs ; multiples ; diviseurs
  exemple dessous : « Ex. : 9/24 + 20/24 = 29/24. »

**P9 · Bilan** (à recopier)
« Titre : Additionner et soustraire (dénominateurs quelconques). »
« ① On cherche le plus petit [[multiple commun]] aux deux dénominateurs. »
« ② On réécrit les deux fractions avec ce [[dénominateur commun]]. »
« ③ On additionne ou on soustrait les [[numérateurs]] uniquement. »
« ④ On [[conserve]] le dénominateur commun. »
« Ex. : 5/12 − 2/9 = [[15/36]] − [[8/36]] = [[7/36]]. »

**P10 · Je vérifie** (quiz)
1) « Combien vaut 1/3 + 1/4 ? » | ✔ 7/12 ; 2/7 ; 2/12 ; 7/24 | « On met sur 12 : 1/3 = 4/12 et 1/4 = 3/12, donc 4/12 + 3/12 = 7/12. »
2) « Combien vaut 5/6 − 3/8 ? » | ✔ 11/24 ; 11/48 ; 2/24 ; 29/24 | « On met sur 24 : 5/6 = 20/24 et 3/8 = 9/24, donc 20/24 − 9/24 = 11/24. »
3) « Combien vaut 3/4 + 2/5 ? » | ✔ 23/20 ; 5/9 ; 5/20 ; 17/20 | « On met sur 20 : 3/4 = 15/20 et 2/5 = 8/20, donc 15/20 + 8/20 = 23/20. »

---

### LEÇON f8 — Comparer deux fractions quelconques
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras comparer deux fractions ou deux proportions en utilisant le repère 0,5 ou en les mettant au même dénominateur.
- Programme : « Comparer des fractions. » — BO n° 10 du 5 mars 2026, cycle 4 (5e), rubrique *Nombres rationnels* (complément hors BO : Éduscol, *Exemples de mise en œuvre Cycle 4*, comparer par la méthode la plus adaptée — fractions égales, comparaison à 1, comparaison à 0,5 — et comparer des proportions).
- Prérequis : `f2` (fractions égales), `f5` (réflexes de comparaison), `f7` (dénominateur commun).

**P1 · Objectif** (texte)
Pour comparer deux fractions quelconques ou deux proportions, tu peux parfois conclure très vite grâce à la moitié (0,5), et sinon utiliser un dénominateur commun.

**P2 · Rappel** (quiz)
1) « Quelle fraction est égale à 0,5 (la moitié) ? » | ✔ 6/12 ; 5/12 ; 7/12 ; 1/5 | « La moitié de 12 est 6, donc 6/12 = 1/2 = 0,5. »
2) « Quelle fraction est la plus grande entre 5/8 et 11/9 ? » | ✔ 11/9 ; 5/8 ; Elles sont égales ; On ne peut pas savoir | « On compare à 1 : 5/8 est inférieur à 1 et 11/9 est supérieur à 1, donc 11/9 est plus grand. »

**P3 · Je découvre** (texte)
Exemple : comparer 5/12 et 7/10 grâce au repère 0,5.
① La moitié de 12 est 6. Comme 5 < 6, on a 5/12 < 0,5.
② La moitié de 10 est 5. Comme 7 > 5, on a 7/10 > 0,5.
③ Sans mettre au même dénominateur, on conclut : 5/12 < 0,5 < 7/10, donc 5/12 < 7/10.
[schéma : un segment gradué de 0 à 1 avec le repère 0,5 au centre ; 5/12 placé à gauche de 0,5 et 7/10 placé à droite de 0,5]

**P4 · Pas à pas** (étapes)
« En basket, Lina réussit 5 tirs sur 8 et Tom réussit 7 tirs sur 12. Qui a la meilleure proportion de réussite ? »
① On compare 5/8 et 7/12. Les deux dépassent 0,5 (car 5 > 4 et 7 > 6) : le repère 0,5 ne suffit pas.
② On cherche le plus petit dénominateur commun à 8 et 12 : c'est 24.
③ On réécrit les deux fractions sur 24 : 5/8 = 15/24 et 7/12 = 14/24.
④ Comme 15 > 14, on a 15/24 > 14/24, soit 5/8 > 7/12 : Lina a la meilleure proportion.

**P4 bis · 💡 Astuce** (texte)
Pour tester en 2 secondes si une fraction dépasse 0,5, compare le DOUBLE du numérateur au dénominateur !
Ex. : pour 4/9, on calcule 2 × 4 = 8 et 8 < 9, donc 4/9 < 0,5. Pour 5/8, on calcule 2 × 5 = 10 et 10 > 8, donc 5/8 > 0,5.

**P5 · À toi (1) — Utiliser le repère 0,5** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Parmi ces quatre fractions, laquelle est supérieure à 0,5 ? »
  - Variante 2 (sport) : « Quatre joueuses ont chacune une proportion de matchs gagnés. Laquelle a gagné plus de la moitié de ses matchs ? »
  - Variante 3 (école) : « Quatre classes ont voté pour une sortie. Dans laquelle plus de la moitié des élèves ont-ils voté oui ? »
- Variables :
  - Bonne réponse F_ok tirée dans : {3/5, 4/7, 5/9, 6/11, 7/13, 5/8, 7/12} (toutes strictement entre 0,5 et 1)
  - 3 mauvaises réponses tirées sans remise dans : {2/5, 3/7, 4/9, 5/11, 6/13, 3/8, 5/12} (toutes strictement inférieures à 0,5 et deux à deux distinctes en valeur : 0,375 ; 0,400 ; 0,417 ; 0,429 ; 0,444 ; 0,455 ; 0,462)
- Contraintes : tirage sans remise pour les 3 mauvaises réponses (garantit 4 fractions strictement distinctes dans 100 % des tirages)
- Réponse : F_ok      - Unité : aucune
- Sous-questions : 1) « Pour chaque fraction, calcule le double du numérateur. » 2) « Pour laquelle ce double est-il supérieur au dénominateur ? »
- 3 mauvaises réponses plausibles :
  - Fraction juste en dessous de 0,5 avec un grand dénominateur (piège du « grand chiffre ») → tirée dans la liste < 0,5
  - Fraction juste en dessous de 0,5 → tirée dans la liste < 0,5
  - Autre fraction < 0,5 → tirée dans la liste < 0,5
- Explication : « Pour {F_ok}, le double du numérateur dépasse le dénominateur : cette fraction est supérieure à 0,5, alors que les trois autres sont inférieures à 0,5. »
- Exemple chiffré complet : F_ok = 4/7 ; mauvaises réponses : 5/11 ; 6/13 ; 5/12 → Réponse : 4/7 (car 2 × 4 = 8 > 7).

**P5 bis · À toi (2) — Comparer deux proportions (dénominateur commun)** (exercice généré)
- Énoncé type :
  - Variante 1 (sport) : « Au handball, {P1} a marqué {A} buts sur {B} tirs et {P2} a marqué {C} buts sur {D} tirs. Quelle comparaison est vraie ? »
  - Variante 2 (jeu vidéo) : « Dans un tournoi, {P1} a gagné {A} parties sur {B} et {P2} a gagné {C} parties sur {D}. Quelle comparaison est vraie ? »
  - Variante 3 (école) : « À un quiz, {P1} a réussi {A} questions sur {B} et {P2} a réussi {C} questions sur {D}. Quelle comparaison est vraie ? »
- Variables :
  - Couple (B, D) tiré dans : {(3, 4), (3, 5), (4, 5), (4, 6), (5, 6), (6, 8), (6, 9), (8, 12), (9, 12)}
  - M = PPCM(B, D) ; KB = M ÷ B ; KD = M ÷ D
  - A ∈ {1, …, B − 1} avec PGCD(A, B) = 1 ; C ∈ {1, …, D − 1} avec PGCD(C, D) = 1
  - P1, P2 : deux prénoms distincts (ex. Lina, Tom, Inès, Noah, Jade, Léo)
- Contraintes :
  - A × KB ≠ C × KD (les deux fractions ne sont pas égales)
  - (2 × A − B) × (2 × C − D) > 0 (les deux fractions sont du même côté de 0,5, ce qui impose le passage au même dénominateur)
- Réponse : « {A}/{B} > {C}/{D} ({P1} réussit mieux) » si A × KB > C × KD, sinon « {A}/{B} < {C}/{D} ({P2} réussit mieux) »      - Unité : aucune
- Sous-questions : 1) « Quel est le plus petit dénominateur commun à {B} et {D} ? » 2) « Écris {A}/{B} et {C}/{D} avec le dénominateur {M}. » 3) « Quelle est la plus grande des deux fractions ? »
- 3 mauvaises réponses plausibles :
  - Comparaison inversée (croire que le plus grand numérateur ou le plus grand dénominateur gagne seul) → symbole opposé avec l'autre prénom
  - Égalité fausse → « {A}/{B} = {C}/{D} (même proportion) »
  - Affirmation fausse sur le repère 1 → « Les deux fractions dépassent 1 » (toujours faux car A < B et C < D)
- Explication : « On met sur {M} : {A}/{B} = {A×KB}/{M} et {C}/{D} = {C×KD}/{M}. On compare ensuite les numérateurs {A×KB} et {C×KD}. »
- Exemple chiffré complet : (B, D) = (8, 12), M = 24, A = 5, C = 7, P1 = Lina, P2 = Tom → 5/8 = 15/24 et 7/12 = 14/24 → Réponse : « 5/8 > 7/12 (Lina réussit mieux) ». Mauvaises réponses : « 5/8 < 7/12 (Tom réussit mieux) » ; « 5/8 = 7/12 (même proportion) » ; « Les deux fractions dépassent 1 ».

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple générique** (appui sur l'égalité des fractions et la comparaison de fractions de même dénominateur).
En multipliant en haut et en bas par un même nombre non nul, on ne change aucun des deux nombres : 5/8 = 15/24 et 7/12 = 14/24. Comme les parts sont toutes des vingt-quatrièmes et que 15 > 14, on obtient 5/8 > 7/12.

**P7 · Piège** (texte)
Ne compare jamais les numérateurs seuls quand les dénominateurs sont différents !
Contre-exemple : entre 5/8 et 7/12, le nombre 7 dépasse 5. Pourtant, 5/8 = 15/24 et 7/12 = 14/24 : c'est donc 5/8 qui est la plus grande fraction !

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour comparer vite une fraction à 0,5, on compare son numérateur à la {{moitié}} de son dénominateur. » | mots à trouver : moitié | distracteurs : somme ; différence ; limite
  exemple dessous : « Ex. : la moitié de 12 est 6, et 5 < 6, donc 5/12 < 0,5. »
- « Si les repères 1 et 0,5 ne suffisent pas, on met les deux fractions au même {{dénominateur}}. » | mots à trouver : dénominateur | distracteurs : numérateur ; résultat ; quotient
  exemple dessous : « Ex. : pour comparer 5/8 et 7/12, on réécrit les deux fractions sur 24 : 15/24 et 14/24. »
- « Une fois le dénominateur commun trouvé, la plus grande fraction est celle qui a le plus grand {{numérateur}}. » | mots à trouver : numérateur | distracteurs : dénominateur ; diviseur ; reste
  exemple dessous : « Ex. : 15 > 14, donc 15/24 > 14/24, soit 5/8 > 7/12. »

**P9 · Bilan** (à recopier)
« Titre : Comparer deux fractions quelconques. »
« ① Réflexes rapides : comparer à [[1]] ou à [[0,5]] (la moitié). »
« ② Méthode générale : mettre au [[même dénominateur]]. »
« ③ Comparer ensuite les [[numérateurs]]. »
« Ex. : 5/12 < 0,5 et 7/10 > 0,5, donc [[5/12 < 7/10]]. »
« Ex. : 5/8 = 15/24 et 7/12 = 14/24, donc [[5/8 > 7/12]]. »

**P10 · Je vérifie** (quiz)
1) « Laquelle de ces fractions est supérieure à 0,5 ? » | ✔ 5/8 ; 3/7 ; 4/9 ; 5/12 | « La moitié de 8 est 4 et 5 > 4, donc 5/8 dépasse 0,5 (les trois autres sont inférieures à la moitié). »
2) « Quelle comparaison est vraie entre 3/4 et 5/6 ? » | ✔ 3/4 < 5/6 ; 3/4 > 5/6 ; 3/4 = 5/6 ; 5/6 > 1 | « On met sur 12 : 3/4 = 9/12 et 5/6 = 10/12, donc 3/4 < 5/6. »
3) « Au tir à l'arc, Noah réussit 2 flèches sur 3 et Jade réussit 7 flèches sur 10. Qui a la meilleure proportion ? » | ✔ Jade ; Noah ; Ils ont la même proportion ; On ne peut pas savoir | « On met sur 30 : 2/3 = 20/30 et 7/10 = 21/30, donc Jade a une meilleure proportion. »

---

### LEÇON f9 — Problèmes : part prise et part restante
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras calculer la fraction restante après plusieurs parts et retrouver un total à l'aide d'un schéma en barre.
- Programme : « Résoudre des problèmes avec des additions et soustractions de fractions. » — BO n° 10 du 5 mars 2026, cycle 4 (5e), rubrique *Nombres rationnels* (complément hors BO : Éduscol, *Exemples de mise en œuvre Cycle 4*, appui sur un modèle en barre : problème du roman de Sarah, 1/6 puis 5/8, 15 pages restantes).
- Prérequis : `f4` (fraction d'un nombre), `f7` (addition et soustraction de fractions de dénominateurs quelconques).

**P1 · Objectif** (texte)
Quand plusieurs parts d'un même tout ont déjà été prises, on peut calculer la fraction qui reste, puis retrouver la quantité de départ grâce à un schéma en barre.

**P2 · Rappel** (quiz)
1) « On a mangé 5/12 d'une tarte. Quelle fraction de la tarte reste-t-il ? » | ✔ 7/12 ; 5/7 ; 6/12 ; 17/12 | « La tarte entière vaut 12/12, donc il reste 12/12 − 5/12 = 7/12. »
2) « Si 3 parts égales sur 8 pèsent 150 g, combien pèse 1 part ? » | ✔ 50 g ; 450 g ; 120 g ; 400 g | « On divise 150 par 3 : 150 ÷ 3 = 50 g pour une part. »

**P3 · Je découvre** (texte)
Sarah lit 1/6 de son roman le matin, puis 5/8 du roman le soir. Il lui reste 15 pages. Combien de pages compte son roman ?
① Part déjà lue (sur 24) : 1/6 + 5/8 = 4/24 + 15/24 = 19/24.
② Part restante : 1 − 19/24 = 24/24 − 19/24 = 5/24.
③ Sur la barre, 5 parts valent 15 pages : 1 part vaut 15 ÷ 5 = 3 pages. Le roman (24 parts) compte 24 × 3 = 72 pages.
[schéma : une barre de 24 cases égales : 4 cases bleues (matin, 1/6), 15 cases vertes (soir, 5/8) et 5 cases orange étiquetées « reste : 5/24 = 15 pages » ; accolade totale « 24 parts = 72 pages »]

**P4 · Pas à pas** (étapes)
« Pour un voyage, on paie 1/4 du prix à la réservation, puis 2/5 un mois avant. Il reste 210 € à payer. Quel est le prix total ? »
① On additionne les deux fractions déjà payées sur 20 : 1/4 + 2/5 = 5/20 + 8/20 = 13/20.
② On calcule la fraction restante : 20/20 − 13/20 = 7/20.
③ Les 7 parts restantes valent 210 €, donc 1 part vaut : 210 ÷ 7 = 30 €.
④ Le prix total (20 parts) vaut : 20 × 30 = 600 €.

**P5 · À toi (1) — Calculer la fraction restante** (exercice généré)
- Énoncé type :
  - Variante 1 (école) : « Un élève lit {A}/{B} d'un roman samedi, puis {C}/{D} du roman dimanche. Quelle fraction du roman lui reste-t-il à lire ? »
  - Variante 2 (nature) : « Dans un jardin, {A}/{B} de la surface sert au potager et {C}/{D} aux fleurs. Quelle fraction du jardin reste-t-il pour la pelouse ? »
  - Variante 3 (cuisine) : « On utilise {A}/{B} d'un bidon de lait pour des crêpes, puis {C}/{D} du bidon pour un gâteau. Quelle fraction du bidon reste-t-il ? »
- Variables :
  - Quadruplet (A, B, C, D) tiré dans la liste vérifiée :
    {(1, 6, 5, 8), (1, 4, 2, 5), (1, 3, 1, 4), (1, 3, 2, 5), (1, 4, 1, 6), (1, 3, 1, 5), (1, 4, 3, 10), (2, 9, 1, 6), (1, 6, 3, 8), (2, 5, 1, 6), (1, 4, 1, 5), (2, 7, 1, 3)}
  - M = PPCM(B, D) ; KB = M ÷ B ; KD = M ÷ D ; S = A × KB + C × KD ; R = M − S
- Contraintes : liste pré-vérifiée garantissant S < M, S ≠ R, PGCD(R, M) = 1 et 4 choix strictement distincts en écriture et en valeur pour 100 % des 12 cas
- Réponse : R/M      - Unité : aucune
- Sous-questions : 1) « Quel est le plus petit dénominateur commun à {B} et {D} ? » 2) « Quelle fraction totale a déjà été prise ({A}/{B} + {C}/{D}) ? » 3) « Quelle fraction reste-t-il (1 moins la part prise) ? »
- 3 mauvaises réponses plausibles :
  - Donner la fraction prise au lieu de la fraction restante → S/M
  - Additionner numérateurs et dénominateurs puis soustraire à 1 → (B + D − A − C)/(B + D)
  - Soustraire les deux fractions entre elles au lieu de calculer le reste → |A × KB − C × KD|/M
- Explication : « Sur le dénominateur {M}, la part prise vaut {A×KB}/{M} + {C×KD}/{M} = {S}/{M}. Il reste donc {M}/{M} − {S}/{M} = {R}/{M}. »
- Exemple chiffré

**P5 bis · À toi (2) — Retrouver le total grâce au schéma en barre** (exercice généré)
- Énoncé type :
  - Variante 1 (école) : « Après avoir lu {A}/{B} puis {C}/{D} de son livre, il reste {V} pages à lire à Sam. Combien de pages compte le livre ? »
  - Variante 2 (courses) : « Pour acheter un casque audio, on paie {A}/{B} du prix en janvier, puis {C}/{D} en février. Il reste {V} € à payer. Quel est le prix total ? »
  - Variante 3 (nature) : « On utilise {A}/{B} d'un récupérateur d'eau pour le potager, puis {C}/{D} pour les fleurs. Il reste {V} L d'eau. Quelle était la contenance totale ? »
- Variables :
  - Quadruplet (A, B, C, D) tiré dans la même liste vérifiée que P5 (M ∈ {12, 15, 18, 20, 21, 24, 30} ; S ≥ 5 ; R ≥ 4)
  - K ∈ {3, 4, 5, 6, 8, 10} ; V = R × K
- Contraintes : 60 ≤ M × K ≤ 300 (quantités réalistes pour un livre, un casque audio ou un récupérateur d'eau ; garantit aussi 0 < K < S×K < M×K < (M+R)×K : 0 collision possible)
- Réponse : M × K      - Unité : pages, € ou L selon variante
- Sous-questions : 1) « Quelle fraction du total reste-t-il (sur {M}) ? » 2) « Quelle est la valeur d'UNE part (en divisant {V} par {R}) ? » 3) « Quelle est la valeur du total ({M} parts) ? »
- 3 mauvaises réponses plausibles :
  - Donner la quantité déjà prise au lieu du total → S × K
  - S'arrêter à la valeur d'UNE part sans multiplier par M → K
  - Ajouter encore le reste V au total trouvé → (M + R) × K
- Explication : « Il reste {R}/{M}, qui correspondent à {V}. Une part vaut {V} ÷ {R} = {K}, donc le total ({M} parts) vaut {M} × {K} = {M×K}. »
- Exemple chiffré complet : (1, 6, 5, 8) → M = 24, S = 19, R = 5 ; K = 3 → V = 15 pages → Réponse : 72 pages. Mauvaises réponses : 57 ; 3 ; 87.

**P7 · Piège** (texte)
Ne confonds pas la fraction PRISE et la fraction RESTANTE !
Contre-exemple : si on a lu 19/24 d'un roman et qu'il reste 15 pages, les 15 pages représentent les 5/24 qui RESTENT, et pas les 19/24 déjà lus !

**P8 · Je prépare mon bilan** (texte à trous)
- « Dans un problème, la quantité totale correspond toujours à la fraction égale à {{1}}. » | mots à trouver : 1 | distracteurs : 0 ; 10 ; 100
  exemple dessous : « Ex. : avec des vingt-quatrièmes, le total vaut 24/24 = 1. »
- « Pour trouver la fraction restante, on {{soustrait}} la somme des parts prises à 1. » | mots à trouver : soustrait | distracteurs : additionne ; multiplie ; divise
  exemple dessous : « Ex. : après 19/24 lus, il reste 24/24 − 19/24 = 5/24. »
- « Si plusieurs parts égales valent une quantité connue, on calcule d'abord la valeur d'{{une}} part en divisant, puis on multiplie pour retrouver le {{total}}. » | mots à trouver : une ; total | distracteurs : deux ; reste ; dénominateur
  exemple dessous : « Ex. : si 5 parts valent 15 pages, 1 part vaut 15 ÷ 5 = 3 pages, puis 24 × 3 = 72 pages. »

**P9 · Bilan** (à recopier)
« Titre : Problèmes de part prise et part restante. »
« ① On additionne les fractions [[prises]] sur le même dénominateur. »
« ② On calcule la fraction [[restante]] en la retranchant à [[1]]. »
« ③ On trace un [[schéma en barre]] pour trouver la valeur d'[[une part]]. »
« ④ On multiplie par le nombre total de parts pour trouver le [[total]]. »
« Ex. : 5/24 valent 15 pages → 15 ÷ 5 = [[3]] pages, puis 24 × 3 = [[72]] pages. »

**P10 · Je vérifie** (quiz)
1) « On dépense 1/3 puis 1/4 de ses économies. Quelle fraction reste-t-il ? » | ✔ 5/12 ; 7/12 ; 1/12 ; 5/7 | « On a dépensé 4/12 + 3/12 = 7/12, donc il reste 12/12 − 7/12 = 5/12. »
2) « Les 3/8 d'un réservoir contiennent 27 L d'eau. Quelle est la contenance totale du réservoir ? » | ✔ 72 L ; 9 L ; 45 L ; 99 L | « Une part vaut 27 ÷ 3 = 9 L, donc les 8 parts valent 8 × 9 = 72 L. »
3) « Après avoir parcouru 1/4 puis 2/5 d'un sentier, il reste 7 km. Quelle est la longueur totale du sentier ? » | ✔ 20 km ; 13 km ; 1 km ; 27 km | « On a parcouru 5/20 + 8/20 = 13/20, il reste 7/20 soit 7 km : 1 part vaut 1 km, donc le total vaut 20 km. »

---

## Corrections à l’intégration (builds 67 et 68, validées par le propriétaire)
Le document est arrivé en deux envois (la fin de f9 à partir de « À toi (2) »).
1. f7, Piège : « Écrire 2/5 = 0,4 est faux » remplacé par « écrire 1/2 + 1/3 = 2/5 est faux, car 2/5 est plus petit que 1/2 ».
2. f7, exercice : couple (6, 10) retiré (aucun tirage ne respecte la contrainte).
3. f8, repère 0,5 : les noms des joueuses et des classes sont ajoutés aux choix.
4. f8, proportions : au moins un tirage sur deux piège celui qui compare les seuls numérateurs ; choix écrits « Lina réussit mieux : 5/8 > 7/12 » ; « à deux quiz différents ».
5. f7, variante sport : « Quelle est la différence entre leurs deux distances, en km ? ».

Ajustements de mise en forme : titre de f7 raccourci (« Additionner et soustraire : cas général ») ; f8 « repère 0,5 » en 4 choix sans sous-questions ;
les sous-questions « Écris les deux fractions avec le dénominateur M » sont posées une fraction à la fois (on demande le numérateur).
6. f9 : démonstration (P6) absente du document, rédigée à l’intégration (méthode vérifiée sur l’exemple du roman).
7. f9, « retrouver le total » : « puis C/D du prix » et « puis C/D du récupérateur » ; l’explication commence par l’addition des deux parts.
8. f9, quiz 3 : 14 km restants, réponse 40 km (l’ancienne réponse, 20, était le dénominateur commun).
