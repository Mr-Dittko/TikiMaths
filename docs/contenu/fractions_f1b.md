# TikiMaths — Chapitre : Les fractions (Complément 6e)
> **Document de contenu pédagogique destiné à Claude Code**
> - Contenu : Leçon `f1b` (à insérer entre `f1` et `f2`).
> - Règles appliquées : citations BO mot pour mot, zéro mélange langage naturel / symboles, trous non permutables, générateurs sans doublons sur 100 % des tirages.

---

### LEÇON f1b — Placer une fraction sur une demi-droite graduée et graduer un segment
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras placer une fraction sur une demi-droite graduée et graduer un segment de longueur donnée.
- Programme : « Placer une fraction sur une demi-droite graduée dans des cas simples » ; « Graduer un segment de longueur donnée » — BO n° 16 du 17 avril 2025, cycle 3 (6e), rubrique *Les fractions — Le sens quotient d'une fraction* (complément hors BO : Éduscol, *Exemples pour la mise en œuvre du programme de mathématiques en 6e*, pliage en 2, 4 ou 8 et guide-âne).
- Prérequis : `f1` (la fraction comme quotient).

**P1 · Objectif** (texte)
Une fraction est un nombre qui a sa place précise sur une demi-droite graduée. Tu sauras la placer et partager un segment en parts égales.

**P2 · Rappel** (quiz)
1) « On partage une bande de 1 m en 5 parts égales. Quelle fraction de mètre mesure une part ? » | ✔ 1/5 ; 5/1 ; 1/4 ; 1/6 | « Une part sur 5 parts égales mesure un cinquième de mètre, soit 1/5. »
2) « On partage une ficelle de 3 m en 4 morceaux égaux. Quelle fraction de mètre mesure un morceau ? » | ✔ 3/4 ; 4/3 ; 1/4 ; 3/7 | « Le quotient exact de 3 par 4 s'écrit 3/4. »

**P3 · Je découvre** (texte)
On veut placer 7/4 sur une demi-droite graduée.
① Le dénominateur est 4 : on partage chaque unité en 4 intervalles égaux.
② Chaque intervalle vaut 1/4 (un quart d'unité).
③ Le numérateur est 7 : on avance de 7 intervalles à partir de 0.
[schéma : une demi-droite graduée de 0 à 2, chaque unité partagée en 4 intervalles égaux ; 7 petits arcs depuis 0 mènent au point d'abscisse 7/4, situé un intervalle avant 2]

**P4 · Pas à pas (1) — Lire une abscisse** (étapes)
« Lis la fraction repérée par le point M, placé 2 intervalles après 1 quand l'unité vaut 5 intervalles. »
① Entre 0 et 1, on compte 5 intervalles égaux : le dénominateur est 5.
② De 0 à 1, il y a déjà 5 intervalles : le nombre 1 correspond à 5/5.
③ Le point M est 2 intervalles plus loin : 5 + 2 = 7 intervalles depuis 0.
④ L'abscisse du point M est 7/5.
[schéma : une demi-droite graduée de 0 à 2 en cinquièmes ; accolade de 5 intervalles de 0 à 1, puis 2 intervalles supplémentaires jusqu'au point M]

**P4 bis · Pas à pas (2) — Graduer un segment** (étapes)
« On veut graduer un segment [AB] de longueur 3 cm en 5 parts égales. »
① Pour partager en 2, 4 ou 8, un pliage en deux répété suffit. Pour 5 parts, on utilise un guide-âne (réseau de droites parallèles régulièrement espacées).
② On place A sur la ligne 0 et B sur la ligne 5 : les droites coupent le segment en 5 parts égales.
③ Une part mesure le quotient de 3 par 5 : 3/5 cm.
④ Les graduations depuis A indiquent 3/5, 6/5, 9/5, 12/5 et 15/5 (soit 3 cm).
[schéma : un réseau de 6 droites parallèles équidistantes numérotées de 0 à 5, traversé obliquement par un segment [AB] de longueur 3 cm avec A sur la ligne 0 et B sur la ligne 5 ; 4 graduations intermédiaires étiquetées 3/5, 6/5, 9/5 et 12/5]

**P5 · À toi (1) — Lire une fraction sur une demi-droite graduée** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Sur cette demi-droite graduée, chaque unité est partagée en {B} intervalles égaux. Le point M est placé à {A} intervalles après 0. Quelle est l'abscisse du point M ? »
  - Variante 2 (sport) : « Sur une piste, chaque kilomètre est partagé en {B} tronçons égaux. Un coureur se trouve au bout de {A} tronçons après le départ. Quelle fraction de kilomètre a-t-il parcourue ? »
  - Variante 3 (nature) : « Sur une règle de jardin, chaque mètre est partagé en {B} parts égales. Une plante atteint la marque située {A} parts après 0. Quelle fraction de mètre mesure-t-elle ? »
- [schéma généré : une demi-droite graduée de 0 à 3, chaque unité découpée en {B} intervalles égaux, avec le point M mis en couleur à la {A}e graduation après 0]
- Variables : B ∈ {3, 4, 5, 6, 8} ; A ∈ {2, 3, …, 3×B − 1}
- Contraintes : PGCD(A, B) = 1 ; A ≥ 2 (garantit que la fraction est irréductible, non entière, et que les 4 choix sont mathématiquement tous distincts sans aucune exception)
- Réponse : A/B      - Unité : aucune (ou km, m selon variante)
- Sous-questions : 1) « Combien y a-t-il d'intervalles égaux entre 0 et 1 (c'est le dénominateur) ? » 2) « De combien d'intervalles avance-t-on à partir de 0 (c'est le numérateur) ? »
- 3 mauvaises réponses plausibles :
  - Compter les deux extrémités 0 et 1 (B + 1 traits au lieu de B intervalles) → A/(B + 1)
  - Compter le trait 0 comme premier pas → (A + 1)/B
  - Inverser numérateur et dénominateur → B/A
- Explication : « L'unité est partagée en {B} intervalles égaux : le dénominateur est {B}. On avance de {A} intervalles depuis 0 : l'abscisse est {A}/{B}. »
- Exemple chiffré complet : B = 5, A = 7 → Réponse : 7/5. Mauvaises réponses : 7/6 ; 8/5 ; 5/7.

**P5 bis · À toi (2) — Graduer un segment de longueur donnée** (exercice généré)
- Énoncé type :
  - Variante 1 (géométrie) : « Un segment [AB] mesure {L} cm. On le partage en {N} parts égales avec un guide-âne. Quelle fraction de centimètre indique la {K}e graduation à partir de A ? »
  - Variante 2 (bricolage) : « Une planche mesure {L} m. On la gradue en {N} parts égales. Quelle fraction de mètre indique la {K}e marque depuis le bord ? »
  - Variante 3 (cuisine) : « Une barre de pâte mesure {L} dm. On la découpe en {N} parts égales. Quelle fraction de décimètre correspond à la {K}e marque depuis le bord ? »
- [schéma généré : un segment [AB] de longueur totale {L} divisé en {N} parts égales, avec une flèche pointant sur la {K}e graduation à partir de A]
- Variables : N ∈ {5, 7, 11} ; L ∈ {2, 3, 4, 5} ; K ∈ {2, 3, 4}
- Contraintes : L < N ; K < N ; K ≠ L ; K + L ≠ N (N étant premier, les 4 choix sont tous des fractions irréductibles strictement distinctes)
- Réponse : (K × L)/N      - Unité : cm (ou m, dm selon variante)
- Sous-questions : 1) « Quelle fraction mesure une seule part du segment de longueur {L} partagé en {N} ? » 2) « Multiplie cette fraction par {K} pour obtenir la {K}e graduation. »
- 3 mauvaises réponses plausibles :
  - Oublier la longueur totale L (raisonner sur 1 unité) → K/N
  - Donner la longueur d'une seule part sans multiplier par K → L/N
  - Additionner K et L au lieu de les multiplier → (K + L)/N
- Explication : « Une part mesure {L}/{N}, car on partage {L} en {N} parts égales. À la {K}e graduation, on a {K} parts : {K} × {L}/{N} = {K×L}/{N}. »
- Exemple chiffré complet : N = 7, L = 3, K = 2 → Réponse : 6/7 cm. Mauvaises réponses : 2/7 ; 3/7 ; 5/7.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (pour le guide-âne, la propriété de partage régulier est **admise** en 6e et sera démontrée plus tard au collège).
Partager un segment de longueur 3 en 4 parts égales donne une part égale à 3 ÷ 4, soit 3/4. Sur une demi-droite graduée en quarts, 3 intervalles de 1/4 mesurent aussi 3 × 1/4 = 3/4. Les deux démarches donnent le même point.

**P7 · Piège** (texte)
Ne compte JAMAIS les traits au lieu des intervalles !
Contre-exemple : entre 0 et 1, s'il y a 3 petits traits à l'intérieur, l'unité est coupée en 4 intervalles égaux. Ce sont donc des quarts (1/4, 2/4, 3/4), et pas des tiers !
[schéma : un segment de 0 à 1 avec 3 petits traits intérieurs barrés d'un « ❌ 3 traits », et 4 arcs en dessous marqués « ✔ 4 intervalles = quarts »]

**P8 · Je prépare mon bilan** (texte à trous)
- « Sur une demi-droite graduée, le {{dénominateur}} indique le nombre d'{{intervalles}} égaux dans une unité. » | mots à trouver : dénominateur ; intervalles | distracteurs : numérateur ; traits ; centimètres
  exemple dessous : « Ex. : pour placer 7/4, on partage chaque unité en 4 intervalles égaux. »
- « À partir de 0, on avance du nombre d'intervalles indiqué par le {{numérateur}}. » | mots à trouver : numérateur | distracteurs : dénominateur ; quotient ; reste
  exemple dessous : « Ex. : pour 7/4, on avance de 7 intervalles à partir de 0. »
- « Pour graduer un segment en 5 ou 7 parts égales sans règle graduée, on utilise un {{guide-âne}}. » | mots à trouver : guide-âne | distracteurs : compas ; rapporteur ; pliage
  exemple dessous : « Ex. : avec un guide-âne, un segment de 3 cm partagé en 5 donne des parts de 3/5 cm. »

**P9 · Bilan** (à recopier)
« Titre : Demi-droite graduée et segment. »
« ① Le [[dénominateur]] donne le nombre d'[[intervalles]] dans une unité. »
« ② Le [[numérateur]] donne le nombre de pas à partir de [[zéro]]. »
« ③ Pour graduer un segment : [[pliage]] (en 2, 4 ou 8) ou [[guide-âne]]. »
« ⚠️ On compte les intervalles, jamais les traits ! »
« Ex. : 7/4 se place à [[7]] intervalles après 0 quand l'unité vaut [[4]] intervalles. »

**P10 · Je vérifie** (quiz)
1) « Entre 0 et 1, une demi-droite comporte 3 petits traits régulièrement espacés. Quelle est la valeur d'un intervalle ? » | ✔ 1/4 ; 1/3 ; 1/2 ; 1/5 | « Trois traits intérieurs découpent l'unité en 4 intervalles égaux, donc chaque intervalle vaut 1/4. »
2) « Chaque unité est partagée en 6 intervalles égaux. Quelle fraction se trouve 1 intervalle après 1 ? » | ✔ 7/6 ; 1/6 ; 2/6 ; 6/7 | « Le nombre 1 correspond à 6/6, donc 1 intervalle plus loin on obtient 7/6. »
3) « On partage un segment de 4 cm en 5 parts égales avec un guide-âne. Quelle fraction de centimètre indique la 2e graduation depuis A ? » | ✔ 8/5 ; 2/5 ; 4/5 ; 6/5 | « Une part mesure 4/5 cm, donc 2 parts mesurent 2 × 4/5 = 8/5 cm. »