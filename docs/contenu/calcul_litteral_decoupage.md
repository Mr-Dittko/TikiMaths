# TikiMaths — Chapitre : Le calcul littéral
## Étape 1 : Analyse du programme (6e → 3e) et découpage en leçons (v2)

*Périmètre : Calcul littéral uniquement. Les équations (modèles pré-algébriques de recherche d'inconnue en 6e, résolution d'équations du premier degré en 4e, équations produits nul et mise en équation en 3e) seront traitées dans un chapitre dédié « Équations ».*

---

## 1. Analyse du programme officiel (6e → 3e)

### Niveau 6e — BO n° 16 du 17 avril 2025 (Nouveau programme Cycle 3)
* **Statut dans TikiMaths :** **1 leçon dédiée** (`c1`) + **10 modèles d'évaluation** (`E6-1` à `E6-10`).
* **Objectifs d'apprentissage — rubrique *Algèbre* (verbatim BO 2025, Cycle 3) :**
  * « Identifier des régularités et poursuivre une suite de motifs évolutive. »
  * « Identifier et formuler une règle de calcul pour poursuivre une suite de nombres. »
  * « Exécuter un programme de calcul. »
* **Cadre didactique (BO 2025, 6e) :** En 6e, la pensée algébrique reste ancrée dans des situations concrètes et visuelles (motifs évolutifs, règles formulées en mots) sans formalisme littéral (pas de lettre $x$ ni de réduction algébrique).

### Niveau 5e — BO n° 10 du 5 mars 2026 (Nouveau programme Cycle 4, rentrée 2026)
* **Automatismes — rubrique *Calcul littéral et algébrique* (verbatim BO 2026, 5e) :**
  * « Identifier des régularités et poursuivre une suite de motifs évolutive. »
  * « Trouver le nombre d’éléments pour une étape donnée dans une suite de motifs évolutive. »
  * « Identifier la structure d’un motif évolutif en repérant une régularité. »
* **Objectifs d'apprentissage — rubrique *Calcul littéral et algébrique* (verbatim BO 2026, 5e) :**
  * « Produire des formules (double, triple, carré, successeur, prédécesseur, aire, périmètre, etc.). »
  * « Calculer la valeur d’une expression littérale par substitution. »
  * « Tester si une égalité entre expressions algébriques comportant une variable est vraie ou fausse. »
  * « Identifier si une expression littérale est une somme ou un produit. » *(à vérifier verbatim exact dans le PDF BO 2026 si formulation légèrement différente)*
  * « Utiliser la distributivité simple pour développer, factoriser et réduire une expression littérale. » *(sur nombres positifs en 5e)*
  * « Utiliser le calcul littéral pour démontrer une propriété générale. »
  * « Réfuter une affirmation à l’aide d’un contre-exemple. »
* **Objectif lié — rubrique *Puissances* (verbatim BO 2026, 5e) :**
  * « Calculer la valeur d’une expression littérale contenant une puissance simple. »
* **Compléments (hors BO 2026 — *Éduscol, Attendus de fin d'année 5e* et *Exemples de mise en œuvre Cycle 4, 2026*) :**
  * *Éduscol, Attendus de fin d'année 5e* : « Il utilise les notations $2a$ pour $a \times 2$ ou $2 \times a$ et $ab$ pour $a \times b$, $a^2$ pour $a \times a$ et $a^3$ pour $a \times a \times a$. »
  * *Éduscol, Attendus de fin d'année 5e* : « Il utilise la distributivité simple pour réduire une expression littérale de la forme $ax + bx$ où $a$ et $b$ sont des nombres décimaux. »
  * *Éduscol, Attendus de fin d'année 5e* : « Il produit une expression littérale pour élaborer une formule ou traduire un programme de calcul. »
* **Limite stricte 5e :** La distributivité simple (développement, factorisation, réduction) est travaillée avec des **nombres positifs** (entiers et décimaux). Les facteurs négatifs, le facteur $-1$ devant une parenthèse et les facteurs littéraux de degré supérieur ($x \times x$ dans un développement) relèvent de la 4e.

### Niveau 4e — BO n° 31 du 30 juillet 2020 (Cycle 4 consolidé) et compléments Éduscol
* **Connaissances et compétences — Thème A *Nombres et calculs* (verbatim BO 2020) :**
  * « Utiliser le calcul littéral. »
  * « Les élèves abordent les bases du calcul littéral, qu’ils mettent en œuvre pour modéliser une situation, démontrer une propriété générale […] »
* **Compléments (hors BO 2020 — *Éduscol, Repères annuels / Attendus de fin d'année 4e* et *Exemples de mise en œuvre Cycle 4, 2026*) :**
  * *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* : travail de la distributivité simple dans les quatre sens ($k(a \pm b)$ et $(a \pm b)k$, développement et factorisation) avec des **nombres relatifs** et des **facteurs littéraux**.
  * *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* : explicitation du rôle du facteur $-1$ pour supprimer des parenthèses précédées d'un signe $-$ : $-(4x - 2) = -1 \times (4x - 2) = -4x + 2$ (lien avec l'opposé) ; factorisation du type $x^2 - x = x \times x - x = x(x - 1)$ ; réduction d'expressions du type $-x - (5x - 2)$ et $2x^2 - 3x + x^2$.
  * *Éduscol, Attendus de fin d'année 4e* : réduction de produits simples ($3x \times 2x = 6x^2$) et démonstration de propriétés générales ou d'équivalence de programmes de calcul.
* **Exclusion stricte :** Les équations du premier degré ($ax + b = c$, $ax + b = cx + d$) sont réservées au chapitre *Équations*.

### Niveau 3e — BO n° 31 du 30 juillet 2020 (Cycle 4 consolidé) et DNB 2026+
* **Compétences et repères — Thème A *Nombres et calculs* (verbatim BO 2020 et *Éduscol Repères annuels / Attendus de fin d'année 3e*) :**
  * « Le travail sur les expressions littérales est consolidé avec des transformations d’expressions, des programmes de calcul […] » (*Éduscol, Repères annuels 3e*).
  * **Double distributivité :** « $(a + b)(c + d) = ac + ad + bc + bd$ en posant $k = a + b$ et en utilisant la simple distributivité. » (*Éduscol, Repères annuels 3e*).
  * **Identité remarquable $a^2 - b^2$ :** développement de $(a + b)(a - b)$ et « factorisation d’une expression du type $a^2 - b^2$ » (*Éduscol, Attendus de fin d'année 3e* et *Repères annuels 3e*).
* **Précision sur $(a + b)^2$ et $(a - b)^2$ (transition BO 2020 → BO 2026) :** Dans le programme actuellement en vigueur en 3e (BO 2020), les identités $(a + b)^2$ et $(a - b)^2$ ne sont pas exigibles par cœur. Elles deviendront exigibles en 3e à la **rentrée 2028** (entrée en vigueur du BO 2026 en 3e). La leçon dédiée (`c18`) est donc marquée **facultative** et **non évaluée** dans les 10 modèles de 3e.

### Articulation avec les autres chapitres de TikiMaths (zéro doublon)
* **Chapitre *Les nombres relatifs* (déjà produit) :** la leçon `r15` a travaillé la substitution numérique avec des relatifs et la distinction $(-3)^2$ vs $-3^2$.
* **Futur chapitre *Équations* :** reprendra le test d'égalité (`c5`) et les transformations d'expressions (`c14`, `c15`, `c21`) pour résoudre les équations du premier degré et les équations produits nul.
* **Futur chapitre *Fonctions* :** s'appuiera sur la production de formules (`c2`) et la substitution (`c4`).

---

## 2. Découpage proposé en 22 leçons (1 compétence unique par leçon)

Chaque leçon est calibrée pour **9 à 12 écrans courts** sur smartphone, avec un générateur propre et une seule compétence visée.

### Lot 1 — Niveau 6e (`c1`, 1 leçon)

| ID | Niveau | Titre de la leçon | Objectif (« Tu sauras… ») | Fac. | Prérequis | Couverture BO (verbatim) | Support visuel & générateur dédié |
| :--- | :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **c1** | **6e** | Suites de motifs évolutifs | Tu sauras repérer la régularité d'une suite de motifs évolutifs et calculer le nombre d'éléments à une étape donnée. | non | Opérations sur les entiers (CM2/6e) | « Identifier des régularités et poursuivre une suite de motifs évolutive. » ; « Identifier et formuler une règle de calcul pour poursuivre une suite de nombres. » *(BO 2025, Cycle 3, Algèbre)* | **Schéma de motifs aux étapes 1, 2, 3** (carrés, allumettes, carreaux, tables) ; générateur saisie numérique / QCM : trouver le nombre d'éléments à l'étape 4, 5 ou à un rang lointain (10, 20, 50) à partir de la structure du motif. |

#### Tableau de correspondance Leçon → Modèle d'évaluation (Niveau 6e — 10 modèles)
| Modèle | Leçon ciblée | Compétence évaluée |
| :--- | :---: | :--- |
| **E6-1** | c1 | Trouver le nombre d'éléments à l'étape suivante (étape 4) d'un motif additif simple ($a \times n + b$) |
| **E6-2** | c1 | Trouver le nombre d'éléments à l'étape 4 d'un motif multiplicatif simple ($a \times n$) |
| **E6-3** | c1 | Calculer le nombre d'éléments à un rang intermédiaire (étape 10) d'un motif en ligne (ex. tables et chaises) |
| **E6-4** | c1 | Calculer le nombre d'éléments à un rang lointain (étape 20 ou 50) sans tout dessiner |
| **E6-5** | c1 | Identifier la règle en mots qui décrit une suite de motifs dessinée (QCM 4 choix) |
| **E6-6** | c1 | Poursuivre une suite numérique additive régulière et trouver le terme suivant |
| **E6-7** | c1 | Trouver le rang (numéro d'étape) correspondant à un nombre d'éléments donné |
| **E6-8** | c1 | Décomposer un motif géométrique en « part fixe + part qui augmente » (ex. allumettes ou carreaux) |
| **E6-9** | c1 | Vérifier si une règle formulée en mots convient pour les étapes 1, 2 et 3 d'un motif (QCM 4 choix justifiés) |
| **E6-10** | c1 | Problème concret sur une suite de motifs (tables accolées, escalier de cubes, bordure de carreaux) |

---

### Lot 2 — Niveau 5e (`c2` à `c11`, 10 leçons)

| ID | Niveau | Titre de la leçon | Objectif (« Tu sauras… ») | Fac. | Prérequis | Couverture BO / Éduscol | Support visuel & générateur dédié |
| :--- | :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **c2** | **5e** | Produire une expression littérale | Tu sauras traduire une formule géométrique, un prix ou un programme de calcul par une expression littérale. | non | c1, périmètre, aire | « Produire des formules (double, triple, carré, successeur, prédécesseur, aire, périmètre, etc.). » *(BO 2026, 5e)* ; « Il produit une expression littérale pour élaborer une formule ou traduire un programme de calcul. » *(Éduscol, Attendus 5e)* | Schéma d'un rectangle de dimensions $L$ et $3$ ou schéma d'un programme en 2 étapes ; générateur QCM 4 choix : traduire un programme de calcul ou une formule en fonction de $x$ ou $n$. |
| **c3** | **5e** | Simplifier l'écriture d'une expression littérale | Tu sauras supprimer le signe $\times$ lorsque c'est autorisé et utiliser les notations $x^2$ et $x^3$. | non | c2, carré et cube | « Il utilise les notations $2a$ pour $a \times 2$ ou $2 \times a$ et $ab$ pour $a \times b$, $a^2$ pour $a \times a$ et $a^3$ pour $a \times a \times a$. » *(Éduscol, Attendus 5e)* | Générateur QCM 4 choix : simplifier un produit avec nombres et lettres ($1 \times x = x$, $x \times x = x^2$, $a \times 4 = 4a$, piège $2 \times 3 \neq 23$ et $x + x \neq x^2$). |
| **c4** | **5e** | Calculer la valeur d'une expression par substitution | Tu sauras calculer la valeur numérique d'une expression littérale (y compris avec un carré) en remplaçant la lettre par un nombre positif. | non | c3, priorités opératoires | « Calculer la valeur d’une expression littérale par substitution. » ; « Calculer la valeur d’une expression littérale contenant une puissance simple. » *(BO 2026, 5e)* | Générateur saisie numérique / QCM : substituer un entier ou décimal positif dans $ax + b$, $a(x + b)$ ou $ax^2 + b$ (piège : rétablir le signe $\times$ caché). |
| **c5** | **5e** | Tester une égalité | Tu sauras tester si une égalité entre deux expressions littérales est vraie ou fausse pour une valeur donnée de la lettre. | non | c4 | « Tester si une égalité entre expressions algébriques comportant une variable est vraie ou fausse. » *(BO 2026, 5e)* | Présentation en deux colonnes (Membre de gauche / Membre de droite) ; générateur QCM 4 choix justifiés : vraie ou fausse avec les valeurs calculées des deux membres. |
| **c6** | **5e** | Reconnaître une somme ou un produit | Tu sauras identifier si une expression littérale est une somme (ou différence) ou un produit en repérant la dernière opération effectuée. | non | c3, priorités opératoires | « Identifier si une expression littérale est une somme ou un produit. » *(BO 2026, 5e)* | Arbre de calcul / encadrement de l'opération principale ; générateur QCM 4 choix justifiés : somme, différence ou produit pour des expressions du type $3x + 5$, $3(x + 5)$, $2x \times (x + 1)$, $x^2 - 4$. |
| **c7** | **5e** | Réduire une expression simple ($ax + bx$) | Tu sauras réduire une somme ou une différence de termes en $x$ avec des coefficients entiers ou décimaux positifs. | non | c3, c6 | « Il utilise la distributivité simple pour réduire une expression littérale de la forme $ax + bx$ où $a$ et $b$ sont des nombres décimaux. » *(Éduscol, Attendus 5e)* | Schéma de segments de longueur $x$ mis bout à bout ; générateur QCM 4 choix : réduire $ax + bx$, $ax - bx$, $ax + x$ ou $ax + b + cx$ (piège : $3x + 5 \neq 8x$). |
| **c8** | **5e** | Développer une expression simple $k(a \pm b)$ | Tu sauras développer un produit de la forme $k(a + b)$ ou $k(a - b)$ avec des nombres positifs. | non | c3, c6, distributivité numérique | « Utiliser la distributivité simple pour développer, factoriser et réduire une expression littérale. » *(BO 2026, 5e)* | Schéma d'aire d'un rectangle découpé en deux + flèches de distribution ; générateur QCM 4 choix : développer $k(ax + b)$ ou $k(ax - b)$ avec $k, a, b > 0$ (piège : oublier de distribuer sur le second terme). |
| **c9** | **5e** | Factoriser une expression simple $ka \pm kb$ | Tu sauras repérer un facteur commun numérique positif pour transformer une somme ou une différence en produit. | non | c6, c8, multiples | « Utiliser la distributivité simple pour développer, factoriser et réduire une expression littérale. » *(BO 2026, 5e)* | Mise en évidence visuelle du facteur commun ; générateur QCM 4 choix : factoriser $kax + kb$ ou $kax - kb$ avec $k > 0$ (dont cas $kx + k = k(x + 1)$). |
| **c10** | **5e** | Réfuter une affirmation avec un contre-exemple | Tu sauras montrer qu'une égalité ou une affirmation générale est fausse en trouvant un contre-exemple numérique. | non | c4, c5 | « Réfuter une affirmation à l’aide d’un contre-exemple. » *(BO 2026, 5e)* | Générateur QCM 4 choix : choisir la valeur de $x$ qui réfute une égalité fausse (ex. $x^2 = 2x$ vraie pour $x = 2$ et $x = 0$, mais fausse pour $x = 3$) et vérifier les deux membres. |
| **c11** | **5e** | Démontrer une propriété générale (5e) | Tu sauras utiliser une lettre et la distributivité simple pour prouver qu'une propriété est vraie pour tous les nombres. | non | c2, c7, c8, c9 | « Utiliser le calcul littéral pour démontrer une propriété générale. » *(BO 2026, 5e)* | Générateur QCM 4 choix : traduire « trois entiers consécutifs » ($n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$) ou prouver qu'un programme de calcul donne toujours un multiple de $k$. |

#### Tableau de correspondance Leçon → Modèle d'évaluation (Niveau 5e — 10 modèles)
| Modèle | Leçon(s) ciblée(s) | Compétence évaluée |
| :--- | :---: | :--- |
| **E5-1** | c2 | Traduire un programme de calcul ou une formule géométrique par une expression littérale |
| **E5-2** | c3 | Simplifier l'écriture d'un produit avec nombres, lettres, $x^2$ et $x^3$ |
| **E5-3** | c4 | Substituer un entier ou décimal positif dans $ax + b$ ou $ax^2 + b$ |
| **E5-4** | c5 | Tester si une égalité est vraie ou fausse pour une valeur donnée |
| **E5-5** | c6 | Identifier si une expression littérale est une somme (différence) ou un produit |
| **E5-6** | c7 | Réduire une expression simple avec termes en $x$ et constantes (entiers et décimaux positifs) |
| **E5-7** | c8 | Développer une expression $k(ax \pm b)$ avec $k > 0$ |
| **E5-8** | c9 | Factoriser une expression $kax \pm kb$ par un facteur commun numérique positif |
| **E5-9** | c10 | Réfuter une affirmation générale à l'aide d'un contre-exemple numérique |
| **E5-10** | c11 | Démontrer une propriété générale simple (multiple, entiers consécutifs) par le calcul littéral |

---

### Lot 3 — Niveau 4e (`c12` à `c16`, 5 leçons)

| ID | Niveau | Titre de la leçon | Objectif (« Tu sauras… ») | Fac. | Prérequis | Couverture BO / Éduscol | Support visuel & générateur dédié |
| :--- | :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **c12** | **4e** | Réduire avec des relatifs et des termes en $x^2$ | Tu sauras réduire une somme comportant des termes en $x^2$, en $x$ et constants avec des coefficients relatifs, ainsi que des produits comme $3x \times 2x$. | non | c7, nombres relatifs (`r8`, `r10`) | « Utiliser le calcul littéral. » *(BO 2020, Thème A)* ; complément hors BO : *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* ($3x \times 2x = 6x^2$, réduction de $2x^2 - 3x + x^2$). | Code couleur par famille ($x^2$, $x$, constantes) ; générateur QCM 4 choix : réduire une somme de 4 à 5 termes avec coefficients relatifs ou calculer $ax \times bx$. |
| **c13** | **4e** | Supprimer des parenthèses précédées de $+$ ou $-$ | Tu sauras supprimer des parenthèses précédées d'un signe $+$ ou d'un signe $-$ (en utilisant le facteur $-1$ / l'opposé) puis réduire. | non | c12, opposé d'un relatif (`r1`) | « Utiliser le calcul littéral. » *(BO 2020, Thème A)* ; complément hors BO : *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* (« le rôle du facteur $-1$ est explicité : $-(4x - 2) = -1 \times (4x - 2) = -4x + 2$ »). | Générateur QCM 4 choix : réduire $ax - (bx + c)$, $ax - (bx - c)$ et $ax + (bx - c)$ (piège : oublier de changer le signe du second terme). |
| **c14** | **4e** | Développer avec des relatifs et des facteurs littéraux | Tu sauras développer une expression de la forme $k(a \pm b)$ ou $(a \pm b)k$ avec $k$ négatif ou littéral simple (ex. $-3(2x - 5)$ ou $2x(3x + 4)$). | non | c8, c12, produit de relatifs (`r10`) | « Utiliser le calcul littéral. » *(BO 2020, Thème A)* ; complément hors BO : *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* (distributivité simple dans les quatre sens avec relatifs et facteurs littéraux). | Flèches de distribution avec gestion des signes ; générateur QCM 4 choix : développer $k(ax + b)$ avec $k < 0$ ou $k = mx$. |
| **c15** | **4e** | Factoriser par un facteur commun (relatif ou littéral) | Tu sauras repérer un facteur commun numérique ou littéral (dont le cas $x^2 \pm x$) pour factoriser une somme ou une différence. | non | c9, c14 | « Utiliser le calcul littéral. » *(BO 2020, Thème A)* ; complément hors BO : *Éduscol, Exemples de mise en œuvre Cycle 4 (2026)* ($x^2 - x = x \times x - x = x(x - 1)$). | Mise en évidence visuelle du facteur commun ; générateur QCM 4 choix : factoriser $ax^2 + bx$, $kax + kb$ avec relatifs, et cas piège $x^2 - x$. |
| **c16** | **4e** | Démontrer une équivalence ou une propriété (4e) | Tu sauras utiliser le calcul littéral (développement, réduction, factorisation avec relatifs) pour prouver que deux programmes de calcul ou deux expressions sont toujours égaux. | non | c12, c13, c14, c15 | « Les élèves abordent les bases du calcul littéral, qu’ils mettent en œuvre pour […] démontrer une propriété générale […] » *(BO 2020, Thème A)*. | Générateur QCM 4 choix : démontrer l'équivalence de deux programmes de calcul (avec soustractions et distributivité) ou prouver une propriété sur des entiers ($2n$, $2n + 1$). |

#### Tableau de correspondance Leçon → Modèle d'évaluation (Niveau 4e — 10 modèles)
| Modèle | Leçon(s) ciblée(s) | Compétence évaluée |
| :--- | :---: | :--- |
| **E4-1** | c12 | Réduire une somme de termes en $x^2$, en $x$ et constants avec coefficients relatifs |
| **E4-2** | c12 | Calculer un produit littéral simple ($ax \times bx$ ou $ax \times b$) avec signes relatifs |
| **E4-3** | c13 | Supprimer des parenthèses précédées d'un signe $-$ et réduire |
| **E4-4** | c13 | Supprimer des parenthèses précédées de $+$ ou $-$ dans une expression mixte |
| **E4-5** | c14 | Développer avec la distributivité simple pour $k < 0$ |
| **E4-6** | c14 | Développer un produit de la forme $ax(bx + c)$ puis réduire |
| **E4-7** | c15 | Factoriser par un facteur commun numérique avec signes relatifs |
| **E4-8** | c15 | Factoriser par un facteur commun littéral (dont le cas $x^2 \pm x$) |
| **E4-9** | c16 | Prouver l'équivalence de deux programmes de calcul par développement et réduction |
| **E4-10** | c14, c16 | Problème de synthèse : démontrer une propriété générale sur des nombres pairs/impairs ou consécutifs |

---

### Lot 4 — Niveau 3e (`c17` à `c22`, 5 leçons obligatoires + 1 facultative)

| ID | Niveau | Titre de la leçon | Objectif (« Tu sauras… ») | Fac. | Prérequis | Couverture BO / Éduscol | Support visuel & générateur dédié |
| :--- | :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **c17** | **3e** | Développer avec la double distributivité | Tu sauras développer et réduire un produit de la forme $(a + b)(c + d)$ avec des nombres relatifs. | non | c12, c14 | « $(a + b)(c + d) = ac + ad + bc + bd$ en posant $k = a + b$ et en utilisant la simple distributivité. » *(Éduscol, Repères annuels 3e)* | Tableau à double entrée $2 \times 2$ (ou rectangle découpé en 4) ; générateur QCM 4 choix : développer $(ax + b)(cx + d)$ avec signes variés. |
| **c18** | **3e** | Développer $(a + b)^2$ et $(a - b)^2$ | Tu sauras développer un carré de la forme $(ax + b)^2$ ou $(ax - b)^2$ sans oublier le double produit. | **oui** *(exigible en 2028, BO 2026)* | c17 | Hors BO 2020 (non exigible par cœur avant la rentrée 2028 ; anticipé du BO 2026, 3e). **Leçon facultative, non évaluée.** | Carré découpé en 4 zones ($a^2$, $ab$, $ab$, $b^2$) ; générateur QCM 4 choix : développer $(ax + b)^2$ et $(ax - b)^2$ (piège : $(x + 3)^2 \neq x^2 + 9$). |
| **c19** | **3e** | Développer $(a + b)(a - b)$ | Tu sauras reconnaître et développer rapidement un produit de la forme $(a + b)(a - b) = a^2 - b^2$ (y compris en calcul mental). | non | c17 | Développement de $(a + b)(a - b)$ *(Éduscol, Attendus de fin d'année 3e)*. | Générateur QCM 4 choix : développer $(ax + b)(ax - b)$ (piège : $4x^2$ vs $2x^2$) et application au calcul mental (ex. $101 \times 99$). |
| **c20** | **3e** | Enchaîner développements et suppressions de parenthèses | Tu sauras développer et réduire une expression complexe mêlant double distributivité, simple distributivité et signe $-$ devant un produit. | non | c13, c14, c17 | « Le travail sur les expressions littérales est consolidé avec des transformations d’expressions, des programmes de calcul […] » *(Éduscol, Repères annuels 3e)*. | Mise en évidence des crochets de sécurité après un signe $-$ ; générateur QCM 4 choix : réduire $(x + a)(x + b) - (cx + d)$ ou $k(x + a) - (x + b)(x + c)$. |
| **c21** | **3e** | Factoriser avec l'identité $a^2 - b^2$ | Tu sauras reconnaître une différence de deux carrés $a^2 - b^2$ et la factoriser sous la forme $(a - b)(a + b)$. | non | c19, carrés parfaits | « La factorisation d’une expression du type $a^2 - b^2$ » *(Éduscol, Repères annuels 3e)*. | Identification visuelle des deux blocs $a$ et $b$ ; générateur QCM 4 choix : factoriser $x^2 - c^2$, $k^2x^2 - c^2$ ou $(x + p)^2 - c^2$ (piège : $4x^2 = (2x)^2$, pas $(4x)^2$). |
| **c22** | **3e** | Choisir la bonne forme et prouver au Brevet | Tu sauras choisir la forme la plus adaptée (développée ou factorisée) pour calculer une valeur ou démontrer un résultat type DNB. | non | c15, c17, c20, c21 | « Le travail sur les expressions littérales est consolidé avec des transformations d’expressions, des programmes de calcul […] » *(Éduscol, Repères annuels 3e)* ; *DNB 2026+*. | Générateur QCM 4 choix : choisir la forme qui rend le calcul mental immédiat (pour $x = 0$ ou une racine évidente) ou valider l'étape clé d'un programme de calcul type Brevet. |

#### Tableau de correspondance Leçon → Modèle d'évaluation (Niveau 3e — 10 modèles, sans la leçon facultative `c18`)
| Modèle | Leçon(s) ciblée(s) | Compétence évaluée |
| :--- | :---: | :--- |
| **E3-1** | c17 | Développer et réduire $(x + a)(x + b)$ avec $a, b$ relatifs |
| **E3-2** | c17 | Développer et réduire $(ax + b)(cx + d)$ avec coefficients relatifs |
| **E3-3** | c19 | Développer un produit $(ax + b)(ax - b)$ avec $a, b$ entiers |
| **E3-4** | c19 | Calcul mental rapide utilisant $(a + b)(a - b) = a^2 - b^2$ (ex. $98 \times 102$) |
| **E3-5** | c20 | Développer et réduire $(x + a)(x + b) + k(x + c)$ |
| **E3-6** | c20 | Développer et réduire une expression avec signe $-$ devant un produit |
| **E3-7** | c21 | Factoriser une différence de carrés simple $x^2 - c^2$ |
| **E3-8** | c21 | Factoriser $k^2x^2 - c^2$ (avec carré parfait $k^2 \in \{4, 9, 16, 25\}$) |
| **E3-9** | c22 | Choisir la forme la plus adaptée (développée ou factorisée) pour calculer pour $x = \dots$ |
| **E3-10** | c17, c22 | Problème type DNB : programme de calcul avec démonstration algébrique |