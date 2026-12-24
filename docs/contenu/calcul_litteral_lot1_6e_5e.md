# TikiMaths — Chapitre : Le calcul littéral
## Lots 6e et 5e (`c1` à `c11`, hors `c6` déjà livrée)

*Rappel : nombres positifs uniquement sur l'ensemble des niveaux 6e et 5e.*

---

# LOT 1 — NIVEAU 6e (`c1` + Évaluation 6e)

### LEÇON c1 — Suites de motifs évolutifs
- Niveau : 6e      - Facultative : non
- Objectif : Tu sauras repérer la régularité d'une suite de motifs évolutifs et calculer le nombre d'éléments à une étape donnée.
- Programme : « Identifier la structure d’un motif évolutif en repérant une régularité. » — BO n° 16 du 17 avril 2025, Cycle 3, 6e, Algèbre
- Prérequis : Addition et multiplication d'entiers.

**P1 · Objectif** (texte)
Une suite de motifs évolue selon une règle régulière.
Tu sauras repérer cette structure pour trouver le nombre d'éléments à n'importe quelle étape, sans tout dessiner.

**P2 · Rappel** (quiz, 2 × 2)
1) « Calcule $3 \times 10$. » | ✔ $30$ ; $13$ ; $33$ ; $300$ | « Multiplier un entier par $10$ ajoute un zéro : $3 \times 10 = 30$. »
2) « Calcule $4 \times 10 + 2$. » | ✔ $42$ ; $48$ ; $16$ ; $40$ | « On effectue la multiplication en premier : $4 \times 10 = 40$, puis $40 + 2 = 42$. »

**P3 · Je découvre** (texte)
[schéma : trois étapes de carrés en allumettes accolés — étape 1 : 4 allumettes ; étape 2 : 7 allumettes ; étape 3 : 10 allumettes]
On cherche le nombre d'allumettes à l'étape $20$.
① Une allumette verticale reste fixe tout à gauche.
② Chaque nouvelle étape ajoute exactement $3$ allumettes.
③ À l'étape $20$, on a $20$ groupes de $3$ plus $1$ fixe : $3 \times 20 + 1 = 61$.

**P4 · Pas à pas** (étapes)
[schéma : tables rectangulaires accolées — 1 table : 6 chaises ; 2 tables : 10 chaises ; 3 tables : 14 chaises]
On cherche le nombre de chaises pour $15$ tables.
① On repère la part fixe : $2$ chaises aux deux bouts.
② On repère l'ajout par table : $4$ chaises par table.
③ On vérifie sur $3$ tables : $4 \times 3 + 2 = 14$.
④ On calcule pour $15$ tables : $4 \times 15 + 2 = 62$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (allumettes) : « Une suite de motifs compte {U1} allumettes à l'étape 1, {U2} à l'étape 2 et {U3} à l'étape 3. Combien d'allumettes compte l'étape 4 ? »
  - Variante 2 (carreaux) : « Un motif compte {U1} carreaux à l'étape 1, {U2} à l'étape 2 et {U3} à l'étape 3. Combien de carreaux compte l'étape 4 ? »
  - Variante 3 (jetons) : « On dispose {U1} jetons à l'étape 1, {U2} à l'étape 2 et {U3} à l'étape 3. Combien de jetons dispose-t-on à l'étape 4 ? »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5, 6\}$ ; $B \in \{1, 2, 3\}$ ; $U_1 = A + B$ ; $U_2 = 2A + B$ ; $U_3 = 3A + B$
- Contraintes : $B \neq A$ ; 4 choix strictement distincts sur 100 % des tirages.
- Réponse : $4A + B$      - Unité : allumettes, carreaux ou jetons selon variante
- 3 mauvaises réponses plausibles (même famille numérique, réparties autour de la bonne réponse) :
  - Multiplier l'étape 1 par $4$ → $4(A + B)$
  - Ajouter $A - 1$ au lieu de $A$ → $4A + B - 1$
  - Ajouter $A + 1$ au lieu de $A$ → $4A + B + 1$
- Explication : « D'une étape à la suivante, on ajoute {A} éléments : {U3} + {A} = {4A+B}. »
- Exemple chiffré complet : $A = 3$, $B = 2$ ($U_1 = 5$, $U_2 = 8$, $U_3 = 11$) → ✔ $14$ ; $20$ ; $13$ ; $15$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (allumettes) : « Un motif compte {U1} allumettes à l'étape 1, {U2} à l'étape 2 et {U3} à l'étape 3. Combien d'allumettes compte l'étape {N} ? »
  - Variante 2 (carreaux) : « Un motif compte {U1} carreaux à l'étape 1, {U2} à l'étape 2 et {U3} à l'étape 3. Combien de carreaux compte l'étape {N} ? »
  - Variante 3 (tables) : « On aligne des tables : $1$ table donne {U1} places, $2$ tables donnent {U2} places et $3$ tables donnent {U3} places. Combien de places pour {N} tables ? »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5\}$ ; $B \in \{1, 2, 3\}$ ; $N \in \{10, 12, 15, 20, 25\}$ ; $U_k = Ak + B$
- Contraintes : $B \neq A$ ; 4 choix strictement distincts sur 100 % des tirages.
- Sous-questions :
  1) « Combien d'éléments ajoute-t-on à chaque nouvelle étape ? » (réponse : $A$)
  2) « Combien vaut la part fixe qui ne dépend pas du numéro d'étape ? » (réponse : $B$)
  3) « Calcule le nombre d'éléments à l'étape {N}. » (réponse : $A \times N + B$)
- Réponse : $A \times N + B$      - Unité : allumettes, carreaux ou places selon variante
- 3 mauvaises réponses plausibles :
  - Multiplier l'étape 1 par $N$ (piège P7) → $(A + B) \times N$
  - Oublier la part fixe $B$ → $A \times N$
  - Prendre $N - 1$ groupes de $A$ → $A \times (N - 1) + B$
- Explication : « On a {N} groupes de {A} éléments plus la part fixe {B} : {A} × {N} + {B} = {AN+B}. »
- Exemple chiffré complet : $A = 4$, $B = 2$, $N = 15$ ($U_1 = 6$, $U_2 = 10$, $U_3 = 14$) → ✔ $62$ ; $90$ ; $60$ ; $58$.

**P7 · Piège** (texte)
Ne multiplie pas le nombre de l'étape 1 par le numéro de l'étape !
Contre-exemple : avec nos carrés d'allumettes, l'étape 1 compte $4$ allumettes.
Multiplier par $2$ donnerait $8$ allumettes à l'étape 2.
Or l'étape 2 n'en compte que $7$, car un côté est partagé.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour prolonger une suite de motifs, on repère sa {{régularité}} d'une étape à la suivante. » | mots à trouver : régularité | distracteurs : couleur ; hauteur ; moitié
  exemple dessous : « Ex. : pour $4$, $7$, $10$, on ajoute toujours $3$ entre deux termes consécutifs. »
- « On décompose souvent le motif en une part {{fixe}} et une part qui augmente. » | mots à trouver : fixe | distracteurs : nulle ; décimale ; paire
  exemple dessous : « Ex. : dans $3 \times 20 + 1 = 61$, le nombre $1$ ne change jamais. »
- « On vérifie sa règle sur les étapes {{1, 2 et 3}} avant de calculer une étape lointaine. » | mots à trouver : 1, 2 et 3 | distracteurs : 10 et 20 ; paires ; suivantes
  exemple dessous : « Ex. : on teste d'abord sur les tout premiers dessins de la suite. »

**P9 · Bilan** (à recopier)
« Titre : Suites de motifs évolutifs. »
« ① Une [[suite de motifs]] suit une [[régularité]] d'une étape à la suivante. »
« ② On identifie la [[part fixe]] et l'[[ajout constant]] à chaque étape. »
« ③ Cas sans part fixe : on multiplie directement l'ajout par le numéro d'étape. »
« ④ Cas avec part fixe : on multiplie l'ajout par l'étape, puis on ajoute la part fixe. »
« Ex. : $4, 7, 10$ → étape 20 : $3 \times 20 + 1 = 61$ ; $3, 6, 9$ → étape 20 : $3 \times 20 = 60$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Une suite compte $5$, $9$, $13$ jetons aux étapes 1, 2, 3. Combien à l'étape 4 ? » | ✔ $17$ ; $16$ ; $18$ ; $20$ | « On ajoute $4$ jetons à chaque étape : $13 + 4 = 17$. »
2) « Règle : multiplier l'étape par $5$ puis ajouter $2$. Combien à l'étape 10 ? » | ✔ $52$ ; $70$ ; $50$ ; $17$ | « On calcule $5 \times 10 + 2 = 52$. »
3) « Étape 1 : $6$ cubes ; étape 2 : $10$ cubes ; étape 3 : $14$ cubes. Coche ce qui est vrai : » *(plusieurs bonnes réponses possibles)* | ✔ Ajout : $+4$ ; ✔ Part fixe : $2$ ; Étape 10 : $60$ ; ✔ Étape 10 : $42$ | « On ajoute $4$ avec une part fixe de $2$, donc à l'étape 10 on obtient $4 \times 10 + 2 = 42$. »

---

## Évaluation 6e — 10 modèles (`E6-1` à `E6-10`)

| Modèle | Leçon | Compétence évaluée |
| :--- | :---: | :--- |
| **E6-1** | c1 | Étape 4 d'un motif additif ($An + B$) |
| **E6-2** | c1 | Étape 4 d'un motif multiplicatif ($An$) |
| **E6-3** | c1 | Étape 10 d'un motif en ligne |
| **E6-4** | c1 | Étape lointaine (20, 30 ou 50) à partir d'une règle en mots |
| **E6-5** | c1 | Identifier la règle en mots d'une suite de motifs |
| **E6-6** | c1 | Poursuivre une suite numérique additive régulière |
| **E6-7** | c1 | Retrouver le numéro d'étape pour un total donné |
| **E6-8** | c1 | Identifier la part fixe d'un motif |
| **E6-9** | c1 | Vérifier si une règle en mots convient (4 choix justifiés) |
| **E6-10** | c1 | Problème concret de synthèse (tables accolées) |

- **E6-1 (c1)** : « Un motif compte {U1}, {U2}, {U3} carreaux aux étapes 1, 2, 3. Combien à l'étape 4 ? » | $A \in \{2..6\}$, $B \in \{1..3\}$, $B \neq A$ | ✔ $4A + B$ ; $4(A + B)$ ; $4A + B - 1$ ; $4A + B + 1$ | Explication : « On ajoute {A} à chaque étape : {U3} + {A} = {4A+B}. »
- **E6-2 (c1)** : « Chaque étape ajoute un triangle de {A} bâtonnets ({A}, {2A}, {3A}). Combien à l'étape 4 ? » | $A \in \{3..7\}$ | ✔ $4A$ ; $3A + 1$ ; $5A$ ; $4A - 1$ | Explication : « On calcule $4 \times {A} = {4A}$. »
- **E6-3 (c1)** : « 1 table : {U1} places ; 2 tables : {U2} ; 3 tables : {U3}. Combien pour 10 tables ? » | $A \in \{3, 4, 5\}$, $B \in \{1, 2\}$, $B \neq A$ | ✔ $10A + B$ ; $10(A + B)$ ; $10A$ ; $9A + B$ | Explication : « On calcule ${A} \times 10 + {B} = {10A+B}$. »
- **E6-4 (c1)** : « Règle : multiplier l'étape par {A} puis ajouter {B}. Combien à l'étape {N} ? » | $A \in \{2..5\}$, $B \in \{1..3\}$, $B \neq A$, $N \in \{20, 30, 50\}$ | ✔ $AN + B$ ; $(A + B)N$ ; $AN$ ; $AN - B$ | Explication : « On calcule ${A} \times {N} + {B} = {AN+B}$. »
- **E6-5 (c1)** : « Étapes 1, 2, 3 : {U1}, {U2}, {U3} points. Quelle règle convient ? » | $A \in \{2..5\}$, $B \in \{1..3\}$, $B \neq A$ | ✔ « Étape $\times$ {A} + {B} » ; « Étape $\times$ {B} + {A} » ; « Étape $\times$ {U1} » ; « Étape + {A} » | Explication : « On vérifie : $1 \times {A} + {B} = {U1}$ et $2 \times {A} + {B} = {U2}$. »
- **E6-6 (c1)** : « Suite de nombres : {U1} ; {U2} ; {U3} ; {U4}. Quel est le nombre suivant ? » | $U_1 \in \{2, 3, 4, 5, 7\}$, $A \in \{3..7\}$, $U_1 \neq A, A-1, A+1$ | ✔ $U_4 + A$ ; $U_4 + A - 1$ ; $U_4 + A + 1$ ; $U_4 + U_1$ | Explication : « On ajoute {A} à chaque terme : {U4} + {A} = {U4+A}. »
- **E6-7 (c1)** : « Règle : étape $\times$ {A} + {B}. À quelle étape obtient-on {T} carreaux ? » | $A \in \{2..5\}$, $B \in \{1..3\}$, $B \neq A$, $N \in \{5..10\}$, $T = AN + B$ | ✔ $N$ ; $N - 1$ ; $N + 1$ ; $N + 2$ | Explication : « On vérifie : ${A} \times {N} + {B} = {T}$. »
- **E6-8 (c1)** : « Étapes 1, 2, 3 : {U1}, {U2}, {U3} segments. Chaque étape ajoute {A} segments. Quelle est la part fixe ? » | $A \in \{3..6\}$, $B \in \{1..3\}$, $B \neq A$ | ✔ $B$ ; $A$ ; $U_1$ ; $0$ | Explication : « À l'étape 1, {U1} − {A} = {B}, donc la part fixe vaut {B}. »
- **E6-9 (c1)** : « Étapes 1, 2, 3 : {U1}, {U2}, {U3} jetons. La règle « étape $\times$ {U1} » est-elle valable ? » | $A \in \{2..5\}$, $B \in \{1..3\}$, $B \neq A$ | ✔ « Non, étape 2 donne {2U1} » ; « Non, étape 1 donne {A} » ; « Oui, étape 1 donne {U1} » ; « Oui, ça augmente » | Explication : « À l'étape 2, $2 \times {U1} = {2U1} \neq {U2}$, donc la règle est fausse. »
- **E6-10 (c1)** : « Tables collées : 1 table → {U1} places, 2 → {U2}, 3 → {U3}. Combien pour {N} tables ? » | $A \in \{4, 6\}$, $B = 2$, $N \in \{8, 10, 12, 15\}$ | ✔ $AN + 2$ ; $(A + 2)N$ ; $AN$ ; $AN + 4$ | Explication : « On calcule ${A} \times {N} + 2 = {AN+2}$ places. »

---

# LOT 2 — NIVEAU 5e (`c2` à `c5` et `c7` à `c11` + Évaluation 5e)

*(La leçon `c6 — Reconnaître une somme ou un produit` est déjà livrée séparément.)*

---

### LEÇON c2 — Produire une expression littérale
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras traduire une formule ou un programme de calcul par une expression littérale.
- Programme : « Produire des formules (double, triple, carré, successeur, prédécesseur, aire, périmètre, etc.). » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique (complément hors BO : Éduscol, *Attendus de fin d'année 5e* : « Il produit une expression littérale pour élaborer une formule ou traduire un programme de calcul. »)
- Prérequis : `c1`, périmètre, aire, priorités opératoires.

**P1 · Objectif** (texte)
Une expression littérale contient au moins une lettre qui représente un nombre variable.
Tu sauras traduire une formule ou un programme de calcul à l'aide d'une lettre comme $x$ ou $n$.

**P2 · Rappel** (quiz, 2 × 2)
1) « Quel est le double de $9$ ? » | ✔ $18$ ; $11$ ; $81$ ; $27$ | « Le double d'un nombre est ce nombre multiplié par $2$ : $2 \times 9 = 18$. »
2) « On choisit $5$, on multiplie par $3$, puis on ajoute $4$. Résultat ? » | ✔ $19$ ; $27$ ; $12$ ; $15$ | « On calcule $5 \times 3 = 15$, puis $15 + 4 = 19$. »

**P3 · Je découvre** (texte)
[schéma : programme en deux bulles : « Choisir $x$ » → « Multiplier par $4$ » → « Ajouter $7$ »]
On traduit ce programme en fonction de $x$ :
① On part du nombre choisi : $x$.
② On le multiplie par $4$ : on écrit $4 \times x$.
③ On ajoute $7$ : le résultat est $4 \times x + 7$.

**P4 · Pas à pas** (étapes)
Programme : « Choisir $n$, ajouter $5$, puis multiplier le résultat par $3$. »
① On part du nombre $n$.
② On lui ajoute $5$ : on obtient $n + 5$.
③ On multiplie *tout le résultat* par $3$ : il faut des parenthèses.
④ On obtient l'expression littérale $3 \times (n + 5)$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (formule) : « Quelle expression littérale désigne le produit de $x$ par {A}, augmenté de {B} ? »
  - Variante 2 (courses) : « Un cahier coûte {A} € et une trousse {B} €. Quel est le prix en euros de $x$ cahiers et d'une trousse ? »
  - Variante 3 (programme) : « Choisir $x$, le multiplier par {A}, puis ajouter {B}. Quelle expression obtient-on ? »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5, 6\}$ ; $B \in \{2, 3, 4, 5, 7, 8\}$
- Contraintes : $A \neq B$ ; 4 choix strictement distincts ; au moins 2 choix de la forme $u \times x + v$.
- Réponse : ${A} \times x + {B}$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Inverser $A$ et $B$ (même famille $u \times x + v$) → ${B} \times x + {A}$
  - Mettre des parenthèses à tort (piège P7) → ${A} \times (x + {B})$
  - Additionner $A$ et $B$ devant $x$ → $(A + B) \times x$
- Explication : « On multiplie d'abord $x$ par {A}, ce qui donne {A} × x, puis on ajoute {B} : {A} × x + {B}. »
- Exemple chiffré complet : $A = 4$, $B = 7$ → ✔ $4 \times x + 7$ ; $7 \times x + 4$ ; $4 \times (x + 7)$ ; $11 \times x$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (programme + puis ×) : « Choisir un nombre $x$, lui ajouter {B}, puis multiplier le résultat par {A}. Quelle expression obtient-on ? »
  - Variante 2 (géométrie) : « Un rectangle a pour largeur {A} et pour longueur $x + {B}$. Quelle expression donne son aire ? »
  - Variante 3 (tickets) : « On achète {A} carnets contenant chacun $x$ tickets adultes et {B} tickets enfants. Combien de tickets au total ? »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5, 6\}$ ; $B \in \{2, 3, 4, 5, 7\}$
- Contraintes : $A \neq B$ ; 4 choix strictement distincts ; au moins 2 choix avec parenthèses.
- Sous-questions :
  1) « Quelle expression obtient-on après l'addition de {B} ? » (réponse : $x + {B}$)
  2) « Quelle expression obtient-on en multipliant tout ce résultat par {A} ? » (réponse : ${A} \times (x + {B})$)
- Réponse : ${A} \times (x + {B})$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Inverser $A$ et $B$ (même famille avec parenthèses) → ${B} \times (x + {A})$
  - Oublier les parenthèses (piège P7) → ${A} \times x + {B}$
  - Additionner tout sans multiplier → $x + {A} + {B}$
- Explication : « On calcule d'abord la somme $x + {B}$ entre parenthèses, puis on multiplie le tout par {A} : {A} × (x + {B}). »
- Exemple chiffré complet : $A = 3$, $B = 5$ → ✔ $3 \times (x + 5)$ ; $5 \times (x + 3)$ ; $3 \times x + 5$ ; $x + 3 + 5$.

**P7 · Piège** (texte)
Ne confonds pas « ajouter $5$, puis multiplier par $3$ » et « multiplier par $3$, puis ajouter $5$ » !
Contre-exemple pour $x = 4$ :
• $(4 + 5) \times 3 = 9 \times 3 = 27$.
• $4 \times 3 + 5 = 12 + 5 = 17$.
Sans parenthèses, la multiplication passe toujours avant l'addition.

**P8 · Je prépare mon bilan** (texte à trous)
- « Une expression littérale contient au moins une {{lettre}} qui représente un nombre variable. » | mots à trouver : lettre | distracteurs : virgule ; fraction ; unité
  exemple dessous : « Ex. : dans $4 \times x + 7$, le symbole $x$ peut prendre n'importe quelle valeur. »
- « Le {{successeur}} d'un entier $n$ s'écrit $n + 1$ et son {{prédécesseur}} s'écrit $n - 1$. » | mots à trouver : successeur ; prédécesseur | distracteurs : double ; carré ; triple
  exemple dessous : « Ex. : pour $6$, le nombre juste après est $7$ et celui juste avant est $5$. »
- « Quand une addition passe avant une multiplication, il faut des {{parenthèses}}. » | mots à trouver : parenthèses | distracteurs : accolades ; unités ; virgules
  exemple dessous : « Ex. : ajouter $5$ puis multiplier par $3$ s'écrit $3 \times (x + 5)$. »

**P9 · Bilan** (à recopier)
« Titre : Produire une expression littérale. »
« ① Une [[expression littérale]] comporte au moins une [[lettre]] (une [[variable]]). »
« ② Formules usuelles : double $2 \times n$, triple $3 \times n$, carré $n \times n$. »
« ③ Entiers voisins : [[successeur]] $n + 1$, [[prédécesseur]] $n - 1$. »
« ④ On utilise des [[parenthèses]] si une addition ou soustraction passe avant une multiplication. »
« Ex. : aire d'un rectangle ($L$ et $4$) : $4 \times L$ ; « ajouter $5$, multiplier par $3$ » : $3 \times (x + 5)$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Aire d'un rectangle de longueur $L$ et de largeur $4$ ? » | ✔ $4 \times L$ ; $4 + L$ ; $2 \times L + 8$ ; $L \times L$ | « L'aire d'un rectangle est longueur fois largeur : $4 \times L$. »
2) « Prédécesseur de l'entier $n$ ? » | ✔ $n - 1$ ; $n + 1$ ; $n - 2$ ; $2 \times n$ | « Le prédécesseur est l'entier juste avant $n$, soit $n - 1$. »
3) « Choisir $x$, soustraire $3$, puis multiplier par $5$ : » | ✔ $5 \times (x - 3)$ ; $3 \times (x - 5)$ ; $5 \times x - 3$ ; $x - 3 \times 5$ | « La soustraction est prioritaire grâce aux parenthèses : $5 \times (x - 3)$. »

---

### LEÇON c3 — Simplifier l'écriture d'une expression littérale
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras supprimer le signe $\times$ lorsque c'est autorisé et utiliser les notations $x^2$ et $x^3$.
- Programme : « Produire des formules (double, triple, carré, successeur, prédécesseur, aire, périmètre, etc.). » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique (complément hors BO : Éduscol, *Attendus de fin d'année 5e* : « Il utilise les notations $2a$ pour $a \times 2$ ou $2 \times a$ et $ab$ pour $a \times b$, $a^2$ pour $a \times a$ et $a^3$ pour $a \times a \times a$. »)
- Prérequis : `c2`, carré et cube d'un nombre.

**P1 · Objectif** (texte)
Pour ne pas confondre la lettre $x$ et le signe $\times$, on allège l'écriture des produits.
Tu sauras supprimer le signe $\times$ quand c'est autorisé et utiliser $x^2$ et $x^3$.

**P2 · Rappel** (quiz, 2 × 2)
1) « Calcule $1 \times 7$. » | ✔ $7$ ; $1$ ; $8$ ; $17$ | « Multiplier un nombre par $1$ ne le change pas : $1 \times 7 = 7$. »
2) « Calcule $5 \times 5$. » | ✔ $25$ ; $10$ ; $55$ ; $15$ | « Le carré de $5$ vaut $5 \times 5 = 25$. »

**P3 · Je découvre** (texte)
On veut simplifier $a \times 5 + 1 \times b$.
① On place toujours le nombre devant la lettre : $a \times 5 = 5a$.
② Multiplier par $1$ ne change rien : $1 \times b = b$.
③ On garde le signe $+$ entre les deux termes.
L'écriture simplifiée est $5a + b$.

**P4 · Pas à pas** (étapes)
On veut simplifier $3 \times (x + 2) + y \times y$.
① On supprime le signe $\times$ devant la parenthèse : $3(x + 2)$.
② On remplace le produit de deux facteurs égaux $y \times y$ par $y^2$.
③ On ne touche pas au signe $+$ entre les deux termes.
④ L'écriture simplifiée est $3(x + 2) + y^2$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Simplifie l'écriture de $x \times {A} + 1 \times y$. »
  - Variante 2 (périmètre) : « Un polygone a pour périmètre $x \times {A} + 1 \times y$. Quelle est l'écriture simplifiée ? »
  - Variante 3 (budget) : « Un prix s'écrit $x \times {A} + 1 \times y$. Simplifie cette écriture. »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5, 6, 7, 8, 9\}$
- Contraintes : 4 choix strictement distincts ; au moins 2 choix avec un signe $+$.
- Réponse : ${A}x + y$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Garder le coefficient $1$ devant $y$ (même famille) → ${A}x + 1y$
  - Laisser la lettre avant le nombre (même famille) → $x{A} + y$
  - Supprimer le signe $+$ → ${A}xy$
- Explication : « On place le nombre {A} devant $x$ ($x \times {A} = {A}x$) et on simplifie $1 \times y$ en $y$, ce qui donne ${A}x + y$. »
- Exemple chiffré complet : $A = 6$ → ✔ $6x + y$ ; $6x + 1y$ ; $x6 + y$ ; $6xy$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (carré) : « Simplifie l'écriture de ${A} \times x \times x + {B} \times (x + 1)$. »
  - Variante 2 (cube) : « Simplifie l'écriture de ${A} \times x \times x \times x + {B} \times (x + 1)$. »
  - Variante 3 (carré + produit) : « Simplifie l'écriture de ${A} \times x \times x + x \times {B}$. »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5, 6\}$ ; $B \in \{2, 3, 4, 5, 7\}$
- Contraintes : $A \neq B$ ; 4 choix strictement distincts ; au moins 2 choix avec une puissance de $x$.
- Sous-questions :
  1) « Comment s'écrit plus simplement le premier terme ? » (réponse : ${A}x^2$ ou ${A}x^3$)
  2) « Comment s'écrit l'expression complète simplifiée ? »
- Réponse :
  - Variante 1 : ${A}x^2 + {B}(x + 1)$
  - Variante 2 : ${A}x^3 + {B}(x + 1)$
  - Variante 3 : ${A}x^2 + {B}x$
- Unité : aucune
- 3 mauvaises réponses plausibles (Variante 1) :
  - Confondre $x \times x$ et $2x$ (piège P7) → ${2A}x + {B}(x + 1)$
  - Mettre un cube au lieu d'un carré (même famille puissance) → ${A}x^3 + {B}(x + 1)$
  - Oublier les parenthèses → ${A}x^2 + {B}x + 1$
- 3 mauvaises réponses plausibles (Variante 2) :
  - Confondre $x \times x \times x$ et $3x$ → ${3A}x + {B}(x + 1)$
  - Mettre un carré au lieu d'un cube (même famille puissance) → ${A}x^2 + {B}(x + 1)$
  - Oublier les parenthèses → ${A}x^3 + {B}x + 1$
- 3 mauvaises réponses plausibles (Variante 3) :
  - Confondre $x \times x$ et $2x$ → ${2A}x + {B}x$
  - Mettre un cube (même famille puissance) → ${A}x^3 + {B}x$
  - Laisser $x$ devant $B$ → ${A}x^2 + x{B}$
- Explication : « On remplace $x \times x$ par $x^2$ (ou $x \times x \times x$ par $x^3$) et on supprime les signes $\times$ devant les lettres et les parenthèses. »
- Exemple chiffré complet : Variante 1, $A = 4$, $B = 3$ → ✔ $4x^2 + 3(x + 1)$ ; $8x + 3(x + 1)$ ; $4x^3 + 3(x + 1)$ ; $4x^2 + 3x + 1$.

**P7 · Piège** (texte)
Ne confonds pas $x^2$ et $2x$ !
Contre-exemple pour $x = 5$ :
• $x^2 = 5 \times 5 = 25$.
• $2x = 2 \times 5 = 10$.
De même, on ne supprime jamais $\times$ entre deux nombres : $2 \times 3 = 6$, jamais $23$.

**P8 · Je prépare mon bilan** (texte à trous)
- « On peut supprimer le signe $\times$ devant une {{lettre}} ou une {{parenthèse}}. » | mots à trouver : lettre ; parenthèse | distracteurs : virgule ; somme ; division
  exemple dessous : « Ex. : $5 \times a = 5a$ et $3 \times (x + 2) = 3(x + 2)$. »
- « Le produit $x \times x$ se note {{$x^2$}} et $x \times x \times x$ se note {{$x^3$}}. » | mots à trouver : $x^2$ ; $x^3$ | distracteurs : $2x$ ; $3x$ ; $x + 2$
  exemple dessous : « Ex. : pour $a = 3$, le carré vaut $9$ et le cube vaut $27$. »
- « Dans un produit, on écrit toujours le {{nombre}} avant la lettre. » | mots à trouver : nombre | distracteurs : signe ; carré ; reste
  exemple dessous : « Ex. : $a \times 7$ s'écrit $7a$ et non $a7$. »

**P9 · Bilan** (à recopier)
« Titre : Simplifier une écriture littérale. »
« ① On supprime $\times$ devant une [[lettre]] ou une [[parenthèse]] : $3 \times (x + 2) = 3(x + 2)$. »
« ② On écrit toujours le [[nombre]] devant la lettre : $a \times 4 = 4a$. »
« ③ Cas particuliers : $1 \times x = x$ et $0 \times x = 0$. »
« ④ Puissances : $x \times x = [[x^2]]$ (carré) et $x \times x \times x = [[x^3]]$ (cube). »
« ⚠️ Jamais entre deux nombres : $2 \times 5 = 10$ (pas $25$). »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Écriture simplifiée de $c \times c \times c$ ? » | ✔ $c^3$ ; $c^2$ ; $3c$ ; $c + 3$ | « Trois facteurs égaux à $c$ s'écrivent $c^3$. »
2) « Écriture simplifiée de $x \times 6 + 1 \times y$ ? » | ✔ $6x + y$ ; $x6 + y$ ; $6x + 1y$ ; $6xy$ | « On écrit $6$ devant $x$ et $y$ pour $1 \times y$ : $6x + y$. »
3) « Coche les égalités vraies pour tout $x$ : » *(plusieurs bonnes réponses possibles)* | ✔ $x \times 4 = 4x$ ; ✔ $x \times x = x^2$ ; $x + x = x^2$ ; ✔ $0 \times x = 0$ | « $x + x = 2x$ et non $x^2$ ; les trois autres égalités sont exactes. »

---

### LEÇON c4 — Calculer la valeur d'une expression par substitution
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras calculer la valeur numérique d'une expression littérale (y compris avec un carré) en remplaçant la lettre par un nombre positif.
- Programme : « Calculer la valeur d’une expression littérale par substitution. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique *(et rubrique Puissances : « Calculer la valeur d’une expression littérale contenant une puissance simple. »)*
- Prérequis : `c3`, priorités opératoires sur les décimaux positifs.

**P1 · Objectif** (texte)
Substituer, c'est remplacer une lettre par un nombre donné pour calculer la valeur d'une expression.
Tu sauras rétablir les signes $\times$ cachés et respecter les priorités opératoires.

**P2 · Rappel** (quiz, 2 × 2)
1) « Calcule $6^2$. » | ✔ $36$ ; $12$ ; $18$ ; $62$ | « $6^2 = 6 \times 6 = 36$. »
2) « Calcule $2 + 3 \times 4$. » | ✔ $14$ ; $20$ ; $24$ ; $9$ | « La multiplication est prioritaire : $3 \times 4 = 12$, puis $2 + 12 = 14$. »

**P3 · Je découvre** (texte)
On calcule $A = 5x + 3$ pour $x = 4$.
① On rétablit la multiplication cachée : $A = 5 \times x + 3$.
② On remplace $x$ par $4$ : $A = 5 \times 4 + 3$.
③ On calcule en respectant les priorités : $A = 20 + 3 = 23$.

**P4 · Pas à pas** (étapes)
On calcule $B = 2x^2 + 5$ pour $x = 3$.
① On rétablit les multiplications cachées : $B = 2 \times x \times x + 5$.
② On remplace $x$ par $3$ : $B = 2 \times 3 \times 3 + 5$.
③ On calcule d'abord le carré $3^2 = 9$, puis $2 \times 9 = 18$.
④ On ajoute $5$ : $B = 18 + 5 = 23$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (entier) : « Calcule la valeur de $A = {A}x + {B}$ pour $x = {X}$. »
  - Variante 2 (décimal) : « Calcule la valeur de $A = {A}x + {B}$ pour $x = {Xdec}$. »
  - Variante 3 (tarif) : « Un abonnement coûte ${A}x + {B}$ € pour $x$ mois. Quel est le coût pour $x = {X}$ ? »
- Format de réponse : QCM 4 choix
- Variables :
  - Variantes 1 et 3 : $A \in \{2, 3, 4, 5, 6\}$ ; $B \in \{3, 4, 5, 7, 8\}$ ; $X \in \{2, 3, 4, 5, 6\}$
  - Variante 2 : $A \in \{2, 4, 6\}$ ; $B \in \{1, 3, 5\}$ ; $X_{dec} \in \{0{,}5 ; 1{,}5 ; 2{,}5 ; 3{,}5\}$
- Contraintes : 4 choix strictement distincts sur 100 % des tirages.
- Réponse : $A \times X + B$      - Unité : aucune (ou € pour variante 3)
- 3 mauvaises réponses plausibles :
  - Additionner $A$ et $X$ au lieu de multiplier → $A + X + B$
  - Additionner $A$ et $B$ puis multiplier par $X$ → $(A + B) \times X$
  - Oublier d'ajouter $B$ → $A \times X$
- Explication : « On remplace $x$ par {X} : {A} × {X} + {B} = {AX} + {B} = {AX+B}. »
- Exemple chiffré complet : Variante 2, $A = 4$, $B = 3$, $X_{dec} = 1{,}5$ → $4 \times 1{,}5 + 3 =$ ✔ $9$ ; $8{,}5$ ; $10{,}5$ ; $6$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Calcule la valeur de $B = {A}x^2 + {B}$ pour $x = {X}$. »
  - Variante 2 (aire) : « L'aire d'une figure vaut ${A}x^2 + {B}\text{ cm}^2$. Calcule cette aire pour $x = {X}$. »
  - Variante 3 (jeu vidéo) : « Un score vaut ${A}x^2 + {B}$ points au niveau $x$. Calcule le score pour $x = {X}$. »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4\}$ ; $B \in \{1, 3, 5, 7\}$ ; $X \in \{2, 3, 4, 5\}$
- Contraintes : $A \ge 2$ et $X \ge 2$ garantissent 4 choix strictement distincts.
- Sous-questions :
  1) « Combien vaut $x^2$ pour $x = {X}$ ? » (réponse : $X^2$)
  2) « Combien vaut ${A}x^2 + {B}$ ? » (réponse : $A \times X^2 + B$)
- Réponse : $A \times X^2 + B$      - Unité : aucune (ou $\text{cm}^2$ / points selon variante)
- 3 mauvaises réponses plausibles :
  - Confondre $x^2$ et $2x$ → $2 \times A \times X + B$
  - Mettre $A \times X$ au carré (piège P7) → $(A \times X)^2 + B$
  - Additionner $A$ et $X^2$ au lieu de multiplier → $A + X^2 + B$
- Explication : « On calcule d'abord le carré ${X}^2 = {X^2}$, puis ${A} \times {X^2} + {B} = {AX^2+B}$. »
- Exemple chiffré complet : $A = 3$, $B = 5$, $X = 4$ → $3 \times 16 + 5 =$ ✔ $53$ ; $29$ ; $149$ ; $24$.

**P7 · Piège** (texte)
Ne colle pas les chiffres quand tu remplaces $x$ !
Pour $x = 4$, $5x$ vaut $5 \times 4 = 20$, jamais $54$.
Attention aussi au carré dans $3x^2$ : seul $x$ est au carré.
Pour $x = 2$, $3x^2 = 3 \times 4 = 12$, et non $(3 \times 2)^2 = 36$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Avant de remplacer la lettre par un nombre, on rétablit les signes {{$\times$}} cachés. » | mots à trouver : $\times$ | distracteurs : $+$ ; $-$ ; $=$
  exemple dessous : « Ex. : $7x + 2$ signifie sept multiplié par $x$ plus deux. »
- « Dans $3x^2$, le {{carré}} s'applique uniquement à la lettre $x$. » | mots à trouver : carré | distracteurs : double ; triple ; quotient
  exemple dessous : « Ex. : pour $x = 5$, on calcule $3 \times 5 \times 5 = 75$. »

**P9 · Bilan** (à recopier)
« Titre : Calculer par substitution. »
« ① [[Substituer]], c'est remplacer chaque lettre par la valeur donnée. »
« ② On rétablit d'abord tous les signes [[$\times$]] cachés. »
« ③ On suit les [[priorités opératoires]] : parenthèses, puissances, multiplications, additions. »
« ④ Cas du carré : dans $ax^2$, on calcule d'abord $x^2$, puis on multiplie par $a$. »
« Ex. : pour $x = 3$, $5x + 2 = 17$ et $2x^2 + 5 = 2 \times 9 + 5 = 23$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Valeur de $4x - 5$ pour $x = 3$ ? » | ✔ $7$ ; $38$ ; $2$ ; $12$ | « On calcule $4 \times 3 - 5 = 12 - 5 = 7$. »
2) « Valeur de $5x^2$ pour $x = 2$ ? » | ✔ $20$ ; $100$ ; $10$ ; $25$ | « On calcule $2^2 = 4$, puis $5 \times 4 = 20$. »
3) « Valeur de $3x + 4y$ pour $x = 2$ et $y = 1{,}5$ ? » | ✔ $12$ ; $11{,}5$ ; $13{,}5$ ; $10$ | « On calcule $3 \times 2 + 4 \times 1{,}5 = 6 + 6 = 12$. »

---

### LEÇON c5 — Tester une égalité
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras tester si une égalité entre deux expressions littérales est vraie ou fausse pour une valeur donnée de la lettre.
- Programme : « Tester si une égalité entre expressions algébriques comportant une variable est vraie ou fausse. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique
- Prérequis : `c4`.

**P1 · Objectif** (texte)
Une égalité comporte un membre de gauche et un membre de droite séparés par $=$.
Tu sauras tester si une égalité est vraie ou fausse pour un nombre donné en calculant chaque membre séparément.

**P2 · Rappel** (quiz, 2 × 2)
1) « Valeur de $3x + 2$ pour $x = 4$ ? » | ✔ $14$ ; $18$ ; $36$ ; $9$ | « On calcule $3 \times 4 + 2 = 14$. »
2) « Valeur de $2(x + 3)$ pour $x = 4$ ? » | ✔ $14$ ; $11$ ; $26$ ; $9$ | « On calcule $4 + 3 = 7$, puis $2 \times 7 = 14$. »

**P3 · Je découvre** (texte)
[schéma : tableau à deux colonnes « Membre de gauche : $3x + 2$ » | « Membre de droite : $2x + 7$ »]
On teste $3x + 2 = 2x + 7$ pour $x = 5$.
① Membre de gauche : $3 \times 5 + 2 = 17$.
② Membre de droite : $2 \times 5 + 7 = 17$.
③ $17 = 17$ : l'égalité est **vraie** pour $x = 5$.

**P4 · Pas à pas** (étapes)
On teste $4x - 1 = 2x + 9$ pour $x = 3$.
① Membre de gauche : $4 \times 3 - 1 = 11$.
② Membre de droite : $2 \times 3 + 9 = 15$.
③ On compare les deux valeurs : $11 \neq 15$.
④ L'égalité est **fausse** pour $x = 3$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (égalité vraie) : « Teste si ${A}x + {B} = {C}x + {D}$ est vraie pour $x = {X}$. »
  - Variante 2 (égalité fausse) : « Teste si ${A}x + {B} = {C}x + {D}$ est vraie pour $x = {X}$. »
  - Variante 3 (avec carré) : « Teste si $x^2 + {B} = {C}x + {D}$ est vraie pour $x = {X}$. »
- Format de réponse : QCM 4 choix justifiés (2 choix « Vraie », 2 choix « Fausse »)
- Variables : $A \in \{4, 5, 6\}$ ; $C \in \{2, 3\}$ ; $X \in \{2, 3, 4, 5\}$ ; $B \in \{1, 2, 3, 4\}$ ; $E \in \{2, 3, 4\}$
  - Cas vrai : $D = (A - C)X + B$ → $G = M_d = AX + B$
  - Cas faux : $D = (A - C)X + B + E$ → $G = AX + B$ et $M_d = G + E$
- Contraintes : 4 choix strictement distincts sur 100 % des tirages.
- Réponse :
  - Si vraie : « Vraie ($G = G$) » → écrit « Vraie : {G} = {G} »
  - Si fausse : « Fausse : {G} ≠ {Md} »
- Unité : aucune
- 3 mauvaises réponses plausibles :
  - Si vraie : « Vraie : {G+2} = {G+2} » ; « Fausse : {G} ≠ {G+2} » ; « Fausse : {G+2} ≠ {G} »
  - Si fausse : « Fausse : {Md} ≠ {G} » ; « Vraie : {G} = {G} » ; « Vraie : {Md} = {Md} »
- Explication : « Pour $x = {X}$, le membre de gauche vaut {G} et celui de droite vaut {Md}, donc l'égalité est {vraie/fausse}. »
- Exemple chiffré complet : $4x + 2 = 2x + 11$ pour $x = 3$ → ✔ « Fausse : $14 \neq 17$ » ; « Fausse : $17 \neq 14$ » ; « Vraie : $14 = 14$ » ; « Vraie : $17 = 17$ ».

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 : « Teste si ${A}(x + {B}) = {C}x + {D}$ est vraie pour $x = {X}$. »
  - Variante 2 (périmètres) : « Un rectangle a pour périmètre ${A}(x + {B})$ et un polygone ${C}x + {D}$. Ont-ils le même périmètre pour $x = {X}$ ? »
  - Variante 3 (programmes) : « Deux programmes donnent ${A}(x + {B})$ et ${C}x + {D}$. Donnent-ils le même résultat pour $x = {X}$ ? »
- Format de réponse : QCM 4 choix justifiés (2 choix « Vraie », 2 choix « Fausse »)
- Variables : $A \in \{2, 3, 4\}$ ; $B \in \{2, 3, 4\}$ ; $C \in \{2, 3\}$ ; $X \in \{2, 3, 4, 5\}$ ; $G = A(X + B)$ ; $D = G - CX$ (cas vrai, avec $D > 0$) ou $D = G - CX + E$ avec $E \in \{2, 3\}$ (cas faux)
- Contraintes : $D > 0$ ; 4 choix strictement distincts.
- Sous-questions :
  1) « Calcule le membre de gauche ${A}(x + {B})$ pour $x = {X}$. » (réponse : $G$)
  2) « Calcule le membre de droite ${C}x + {D}$ pour $x = {X}$. » (réponse : $M_d$)
  3) « L'égalité est-elle vraie ou fausse ? »
- Réponse : « Vraie : {G} = {G} » (ou « Fausse : {G} ≠ {Md} »)      - Unité : aucune
- 3 mauvaises réponses plausibles : même structure équilibrée 2 Vraie / 2 Fausse.
- Explication : « Membre de gauche : ${A} \times ({X} + {B}) = {G}$. Membre de droite : ${C} \times {X} + {D} = {Md}$. »
- Exemple chiffré complet : $3(x + 2) = 2x + 10$ pour $x = 4$ → $G = 18$, $M_d = 18$ → ✔ « Vraie : $18 = 18$ ».

**P7 · Piège** (texte)
N'écris jamais le signe $=$ entre les deux membres avant d'avoir calculé !
Si tu écris $4 \times 3 - 1 = 2 \times 3 + 9$, tu écris une égalité fausse ($11 = 15$).
Calcule toujours le membre de gauche d'un côté, puis le membre de droite de l'autre.
Compare seulement à la fin.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour tester une égalité, on calcule chaque {{membre}} séparément. » | mots à trouver : membre | distracteurs : produit ; facteur ; carré
  exemple dessous : « Ex. : pour $3x + 2 = 2x + 7$, on calcule d'abord la partie gauche, puis la partie droite. »
- « Si les deux valeurs sont égales, l'égalité est {{vraie}} pour ce nombre. » | mots à trouver : vraie | distracteurs : fausse ; nulle ; impaire
  exemple dessous : « Ex. : $17 = 17$ montre que $x = 5$ convient. »

**P9 · Bilan** (à recopier)
« Titre : Tester une égalité. »
« ① Une égalité comporte un [[membre de gauche]] et un [[membre de droite]]. »
« ② On calcule chaque membre [[séparément]] pour la valeur donnée. »
« ③ Résultats égaux → l'égalité est [[vraie]] pour cette valeur. »
« ④ Résultats différents → l'égalité est [[fausse]] pour cette valeur. »
« Ex. : pour $x = 5$, $3x + 2 = 17$ et $2x + 7 = 17$ (vraie) ; pour $x = 3$, $4x - 1 = 11$ et $2x + 9 = 15$ (fausse). »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « $5x - 3 = 3x + 5$ pour $x = 4$ : » | ✔ Vraie ($17 = 17$) ; Vraie ($20 = 20$) ; Fausse ($17 \neq 15$) ; Fausse ($12 \neq 17$) | « Gauche : $5 \times 4 - 3 = 17$ ; droite : $3 \times 4 + 5 = 17$. »
2) « $x^2 = 3x$ pour $x = 2$ : » | ✔ Fausse ($4 \neq 6$) ; Fausse ($6 \neq 4$) ; Vraie ($6 = 6$) ; Vraie ($4 = 4$) | « Gauche : $2^2 = 4$ ; droite : $3 \times 2 = 6$, donc $4 \neq 6$. »

---

### LEÇON c7 — Réduire une expression simple ($ax + bx$)
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras réduire une somme ou une différence de termes en $x$ avec des coefficients entiers ou décimaux positifs.
- Programme : « Développer, factoriser et réduire une expression littérale simple. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique (complément hors BO : Éduscol, *Attendus de fin d'année 5e* : « Il utilise la distributivité simple pour réduire une expression littérale de la forme $ax + bx$ où $a$ et $b$ sont des nombres décimaux. »)
- Prérequis : `c3`, `c6`.

**P1 · Objectif** (texte)
Réduire une expression, c'est l'écrire avec le moins de termes possible.
Tu sauras regrouper les termes en $x$ ensemble et les nombres seuls ensemble.

**P2 · Rappel** (quiz, 2 × 2)
1) « Écriture simplifiée de $1 \times x$ ? » | ✔ $x$ ; $1$ ; $x^2$ ; $1 + x$ | « Multiplier par $1$ ne change pas le nombre : $1 \times x = x$. »
2) « Calcule $5{,}2 + 3{,}4$. » | ✔ $8{,}6$ ; $8{,}8$ ; $7{,}6$ ; $9{,}6$ | « On additionne unités et dixièmes : $5{,}2 + 3{,}4 = 8{,}6$. »

**P3 · Je découvre** (texte)
[schéma : un segment de longueur $3x$ mis bout à bout avec un segment de longueur $5x$, total $8x$]
On veut réduire $A = 3x + 5x$.
① Les deux termes sont de la même famille (en $x$).
② On factorise par $x$ : $3x + 5x = (3 + 5)x$.
③ On additionne les coefficients : $A = 8x$.

**P4 · Pas à pas** (étapes)
On veut réduire $B = 4x + 7 + 2x + 3$.
① On regroupe les termes en $x$ et les nombres seuls : $4x + 2x + 7 + 3$.
② On réduit les termes en $x$ : $4x + 2x = 6x$.
③ On réduit les nombres seuls : $7 + 3 = 10$.
④ On obtient $B = 6x + 10$ (et on s'arrête là).

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (entiers) : « Réduis l'expression $A = {A}x + {B}x$. »
  - Variante 2 (décimaux) : « Réduis l'expression $B = {Ad}x + {Bd}x$. »
  - Variante 3 (soustraction) : « Réduis l'expression $C = {A}x - {B}x$. »
- Format de réponse : QCM 4 choix
- Variables :
  - Variante 1 : $A \in \{2, 3, 4, 5, 6, 7\}$ ; $B \in \{1, 2, 3, 4, 5\}$ ($B = 1$ écrit $x$ ; exclure $A = 2, B = 2$)
  - Variante 2 : $A_d \in \{1{,}2 ; 2{,}4 ; 3{,}5 ; 5{,}2\}$ ; $B_d \in \{1{,}3 ; 2{,}1 ; 3{,}4 ; 4{,}5\}$ ($A_d \neq B_d$)
  - Variante 3 : $A \in \{5, 6, 7, 8, 9\}$ ; $B \in \{1, 2, 3, 4\}$ ($A - B \ge 2$)
- Contraintes : 4 choix strictement distincts ; au moins 2 choix en $x$.
- Réponse : $(A + B)x$ (ou $(A_d + B_d)x$ ou $(A - B)x$)      - Unité : aucune
- 3 mauvaises réponses plausibles (Variante 1) :
  - Multiplier les coefficients (même famille en $x$) → $(A \times B)x$
  - Erreur de $1$ sur le coefficient (même famille en $x$) → $(A + B - 1)x$
  - Mettre $x$ au carré (piège P7) → $(A + B)x^2$
- 3 mauvaises réponses plausibles (Variante 2) :
  - Soustraire les coefficients (même famille en $x$) → $|A_d - B_d|x$
  - Erreur de $1$ sur les unités (même famille en $x$) → $(A_d + B_d + 1)x$
  - Mettre $x$ au carré → $(A_d + B_d)x^2$
- 3 mauvaises réponses plausibles (Variante 3) :
  - Additionner au lieu de soustraire (même famille en $x$) → $(A + B)x$
  - Oublier $x$ → $A - B$
  - Mettre $x$ au carré → $(A - B)x^2$
- Explication : « On additionne (ou soustrait) les coefficients des termes en $x$ : {A} ± {B} = {R}, donc {R}x. »
- Exemple chiffré complet : Variante 1, $5x + x$ → ✔ $6x$ ; $5x$ ; $6x^2$ ; $7x$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (calcul direct) : « Réduis l'expression $C = {A}x + {C} + {B}x + {D}$. »
  - Variante 2 (périmètre) : « Un quadrilatère a pour côtés ${A}x$, ${C}$, ${B}x$ et ${D}$. Donne son périmètre réduit. »
  - Variante 3 (achat) : « On paie ${A}x + {C}$ € le matin et ${B}x + {D}$ € l'après-midi. Donne la dépense totale réduite. »
- Format de réponse : QCM 4 choix
- Variables : $A \in \{2, 3, 4, 5\}$ ; $B \in \{1, 2, 3, 4\}$ ; $C \in \{2, 3, 4, 5\}$ ; $D \in \{1, 2, 3, 4\}$
- Contraintes : $B \neq C$ ; 4 choix strictement distincts ; au moins 2 choix de la forme $ux + v$.
- Sous-questions :
  1) « Réduis d'abord les termes en $x$ : ${A}x + {B}x$. » (réponse : $(A + B)x$)
  2) « Réduis ensuite les nombres seuls et donne l'expression finale. » (réponse : $(A + B)x + (C + D)$)
- Réponse : $(A + B)x + (C + D)$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Mélanger les familles (même famille $ux + v$) → $(A + C)x + (B + D)$
  - Tout regrouper en $x$ (piège P7) → $(A + B + C + D)x$
  - Mettre $x$ au carré → $(A + B)x^2 + (C + D)$
- Explication : « On regroupe ${A}x + {B}x = {A+B}x$ et ${C} + {D} = {C+D}$, ce qui donne {A+B}x + {C+D}. »
- Exemple chiffré complet : $3x + 4 + 2x + 5$ → ✔ $5x + 9$ ; $7x + 7$ ; $14x$ ; $5x^2 + 9$.

**P6 · Démonstration** (texte)
*Statut : Propriété démontrée (distributivité simple).*
Pour tous nombres positifs $a$, $b$ et $x$ :
$ax + bx = (a + b)x$ et $ax - bx = (a - b)x$ (pour $a \ge b$).
Exemple : $5{,}2x + 3{,}4x = (5{,}2 + 3{,}4)x = 8{,}6x$.

**P7 · Piège** (texte)
On ne peut jamais additionner un terme en $x$ avec un nombre seul !
Contre-exemple pour $x = 2$ :
• $3x + 5 = 3 \times 2 + 5 = 11$.
• $8x = 8 \times 2 = 16$.
De même, $3x + 2x = 5x$, jamais $5x^2$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour réduire $ax + bx$, on {{additionne}} les coefficients et on garde la lettre $x$. » | mots à trouver : additionne | distracteurs : multiplie ; divise ; supprime
  exemple dessous : « Ex. : $4x + 3x = 7x$. »
- « Le terme $x$ seul correspond au produit {{$1x$}}. » | mots à trouver : $1x$ | distracteurs : $0x$ ; $x^2$ ; $2x$
  exemple dessous : « Ex. : $5x + x = 6x$. »

**P9 · Bilan** (à recopier)
« Titre : Réduire une expression simple. »
« ① [[Réduire]], c'est regrouper les termes de la même famille. »
« ② Somme : $ax + bx = [[(a + b)x]]$. »
« ③ Différence : $ax - bx = [[(a - b)x]]$ (avec $a \ge b$). »
« ④ On regroupe les termes en $x$ ensemble et les [[constantes]] ensemble. »
« Ex. : $6x + x = 7x$ ; $5{,}4x - 2{,}1x = 3{,}3x$ ; $4x + 7 + 2x + 3 = 6x + 10$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Forme réduite de $6x + x$ ? » | ✔ $7x$ ; $6x$ ; $6x^2$ ; $7x^2$ | « Comme $x = 1x$, on obtient $6x + 1x = 7x$. »
2) « Forme réduite de $5{,}4x - 2{,}1x$ ? » | ✔ $3{,}3x$ ; $7{,}5x$ ; $3{,}3$ ; $3{,}3x^2$ | « On soustrait les coefficients : $5{,}4 - 2{,}1 = 3{,}3$, donc $3{,}3x$. »
3) « Forme réduite de $4x + 5 + 3x + 2$ ? » | ✔ $7x + 7$ ; $9x + 5$ ; $14x$ ; $7x^2 + 7$ | « On regroupe $4x + 3x = 7x$ et $5 + 2 = 7$. »

---

### LEÇON c8 — Développer une expression simple $k(a \pm b)$
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras développer un produit de la forme $k(a + b)$ ou $k(a - b)$ avec des nombres positifs.
- Programme : « Développer, factoriser et réduire une expression littérale simple. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique
- Prérequis : `c3`, `c6`, distributivité numérique.

**P1 · Objectif** (texte)
Développer un produit, c'est le transformer en une somme ou une différence.
Tu sauras distribuer un facteur positif sur chaque terme d'une parenthèse.

**P2 · Rappel** (quiz, 2 × 2)
1) « Calcule $4 \times 3x$. » | ✔ $12x$ ; $7x$ ; $12x^2$ ; $43x$ | « On multiplie les nombres : $4 \times 3 = 12$, donc $12x$. »
2) « Nature de l'expression $4(x + 3)$ ? » | ✔ Un produit ; Une somme ; Une différence ; Un quotient | « La dernière opération est la multiplication par $4$. »

**P3 · Je découvre** (texte)
[schéma : grand rectangle de largeur $3$ et longueur $x + 5$, découpé en deux rectangles d'aires $3x$ et $15$]
On veut développer $A = 3(x + 5)$.
① On multiplie $3$ par le premier terme $x$ : $3 \times x = 3x$.
② On multiplie $3$ par le second terme $5$ : $3 \times 5 = 15$.
③ On additionne les deux résultats : $A = 3x + 15$.

**P4 · Pas à pas** (étapes)
On veut développer $B = 4(2x - 3)$.
① On repère le facteur devant la parenthèse : $4$.
② On multiplie $4$ par $2x$ : $4 \times 2x = 8x$.
③ On garde le signe $-$ et on multiplie $4$ par $3$ : $4 \times 3 = 12$.
④ On obtient la différence : $B = 8x - 12$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (somme) : « Développe $A = {K}(x + {B})$. »
  - Variante 2 (différence) : « Développe $B = {K}(x - {B})$. »
  - Variante 3 (facteur à droite) : « Développe $C = (x + {B}) \times {K}$. »
- Format de réponse : QCM 4 choix
- Variables : $K \in \{2, 3, 4, 5, 6, 7\}$ ; $B \in \{2, 3, 4, 5, 8\}$
- Contraintes : $K \ge 2$ ; 4 choix strictement distincts ; au moins 2 choix de la forme $ux \pm v$.
- Réponse : ${K}x + {KB}$ (ou ${K}x - {KB}$ pour variante 2)      - Unité : aucune
- 3 mauvaises réponses plausibles (Variantes 1 et 3) :
  - Oublier de distribuer sur $B$ (piège P7, même famille) → ${K}x + {B}$
  - Additionner $K$ et $B$ au lieu de multiplier (même famille) → ${K}x + (K + B)$ (exclure $K = 2, B = 2$)
  - Tout regrouper en $x$ → $(K + KB)x$
- 3 mauvaises réponses plausibles (Variante 2) :
  - Oublier de distribuer sur $B$ (piège P7, même famille) → ${K}x - {B}$
  - Changer $-$ en $+$ → ${K}x + {KB}$
  - Oublier de multiplier $x$ → $x - {KB}$
- Explication : « On distribue {K} sur $x$ et sur {B} : ${K} \times x = {K}x$ et ${K} \times {B} = {KB}$. »
- Exemple chiffré complet : Variante 1, $5(x + 3)$ → ✔ $5x + 15$ ; $5x + 3$ ; $5x + 8$ ; $20x$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (somme) : « Développe $A = {K}({A}x + {B})$. »
  - Variante 2 (différence) : « Développe $B = {K}({A}x - {B})$. »
  - Variante 3 (aire) : « Un rectangle a pour côtés {K} et ${A}x + {B}$. Donne son aire développée. »
- Format de réponse : QCM 4 choix
- Variables : $K \in \{2, 3, 4, 5, 6\}$ ; $A \in \{2, 3, 4\}$ ; $B \in \{2, 3, 4, 5\}$
- Contraintes : exclure $K = 2, B = 2$ ; 4 choix strictement distincts ; au moins 2 choix de la forme $ux \pm v$.
- Sous-questions :
  1) « Calcule le premier produit ${K} \times {A}x$. » (réponse : ${KA}x$)
  2) « Calcule le second produit et écris l'expression développée. » (réponse : ${KA}x \pm {KB}$)
- Réponse : ${KA}x + {KB}$ (ou ${KA}x - {KB}$)      - Unité : aucune
- 3 mauvaises réponses plausibles (Variantes 1 et 3) :
  - Oublier de distribuer sur $B$ (piège P7, même famille) → ${KA}x + {B}$
  - Oublier de distribuer sur $Ax$ (même famille) → ${A}x + {KB}$
  - Tout regrouper en $x$ → $(KA + KB)x$
- 3 mauvaises réponses plausibles (Variante 2) :
  - Oublier de distribuer sur $B$ (piège P7, même famille) → ${KA}x - {B}$
  - Changer $-$ en $+$ → ${KA}x + {KB}$
  - Oublier de distribuer sur $Ax$ → ${A}x - {KB}$
- Explication : « On calcule ${K} \times {A}x = {KA}x$ et ${K} \times {B} = {KB}$, donc ${KA}x \pm {KB}$. »
- Exemple chiffré complet : Variante 2, $4(3x - 5)$ → ✔ $12x - 20$ ; $12x - 5$ ; $12x + 20$ ; $3x - 20$.

**P6 · Démonstration** (texte)
*Statut : Propriété justifiée par l'aire d'un rectangle.*
Un rectangle de largeur $k$ et de longueur $a + b$ a pour aire $k(a + b)$.
Découpé en deux rectangles de longueurs $a$ et $b$, son aire vaut $ka + kb$.
Donc $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$ (pour $a \ge b$).

**P7 · Piège** (texte)
N'oublie jamais de distribuer sur le **second** terme !
Contre-exemple : $5(x + 3) = 5x + 15$, et non $5x + 3$.
Pour $x = 2$ :
• $5 \times (2 + 3) = 5 \times 5 = 25$.
• $5 \times 2 + 3 = 13$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Développer, c'est transformer un {{produit}} en une {{somme}} ou une différence. » | mots à trouver : produit ; somme | distracteurs : quotient ; carré ; nombre
  exemple dessous : « Ex. : $3(x + 4) = 3x + 12$. »
- « Pour développer $k(a + b)$, on distribue le facteur $k$ sur {{chaque}} terme de la parenthèse. » | mots à trouver : chaque | distracteurs : le premier ; le second ; un seul
  exemple dessous : « Ex. : $4(2x - 3) = 8x - 12$. »

**P9 · Bilan** (à recopier)
« Titre : Développer une expression simple. »
« ① [[Développer]], c'est transformer un [[produit]] en une [[somme]] (ou différence). »
« ② Somme : $k(a + b) = [[ka + kb]]$. »
« ③ Différence : $k(a - b) = [[ka - kb]]$. »
« ④ On multiplie le facteur $k$ par [[chaque terme]] de la parenthèse. »
« Ex. : $3(x + 5) = 3x + 15$ ; $4(2x - 3) = 8x - 12$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Développe $6(x + 4)$. » | ✔ $6x + 24$ ; $6x + 4$ ; $6x + 10$ ; $30x$ | « On distribue $6$ : $6 \times x + 6 \times 4 = 6x + 24$. »
2) « Développe $5(3x - 2)$. » | ✔ $15x - 10$ ; $15x - 2$ ; $15x + 10$ ; $8x - 7$ | « On calcule $5 \times 3x = 15x$ et $5 \times 2 = 10$, donc $15x - 10$. »
3) « Coche les expressions égales à $2(4x + 3)$ : » *(plusieurs bonnes réponses possibles)* | ✔ $8x + 6$ ; $8x + 3$ ; ✔ $4x + 3 + 4x + 3$ ; $14x$ | « $2(4x + 3) = 8x + 6$, soit deux fois $(4x + 3)$. »

---

### LEÇON c9 — Factoriser une expression simple $ka \pm kb$
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras repérer un facteur commun numérique positif pour transformer une somme ou une différence en produit.
- Programme : « Développer, factoriser et réduire une expression littérale simple. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique
- Prérequis : `c6`, `c8`, multiples et diviseurs.

**P1 · Objectif** (texte)
Factoriser est l'opération inverse de développer : on transforme une somme en produit.
Tu sauras repérer un facteur commun caché dans les deux termes.

**P2 · Rappel** (quiz, 2 × 2)
1) « Diviseur commun à $12$ et $18$ ? » | ✔ $6$ ; $4$ ; $9$ ; $8$ | « $12 = 6 \times 2$ et $18 = 6 \times 3$. »
2) « Développe $5(2x + 3)$. » | ✔ $10x + 15$ ; $10x + 3$ ; $7x + 8$ ; $25x$ | « On distribue $5$ : $10x + 15$. »

**P3 · Je découvre** (texte)
[schéma : $6x + 15 = \mathbf{3} \times 2x + \mathbf{3} \times 5 = \mathbf{3}(2x + 5)$ avec le facteur commun $\mathbf{3}$ en couleur]
On veut factoriser $A = 6x + 15$.
① On repère un diviseur commun à $6$ et $15$ : c'est $3$.
② On fait apparaître ce facteur : $3 \times 2x + 3 \times 5$.
③ On met $3$ devant la parenthèse : $A = 3(2x + 5)$.

**P4 · Pas à pas** (étapes)
On veut factoriser $B = 5x + 5$.
① Le facteur commun aux deux termes est $5$.
② On écrit le second terme avec $1$ : $5 \times x + 5 \times 1$.
③ On met $5$ en facteur : $B = 5(x + 1)$.
④ On vérifie en développant : $5(x + 1) = 5x + 5$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (facteur donné, somme) : « Factorise $A = {KA}x + {KB}$ par {K}. »
  - Variante 2 (facteur donné, différence) : « Factorise $B = {KA}x - {KB}$ par {K}. »
  - Variante 3 (cas $+K$) : « Factorise $C = {K}x + {K}$. »
- Format de réponse : QCM 4 choix
- Variables :
  - Variantes 1 et 2 : $K \in \{2, 3, 4, 5, 6\}$ ; $A \in \{1, 2, 3\}$ ; $B \in \{2, 3, 5\}$ ($A, B$ premiers entre eux)
  - Variante 3 : $K \in \{2, 3, 4, 5, 6, 7, 8, 9\}$
- Contraintes : 4 choix strictement distincts ; au moins 3 choix de la forme $K(\dots)$.
- Réponse : ${K}({A}x + {B})$ ; ${K}({A}x - {B})$ ; ${K}(x + 1)$      - Unité : aucune
- 3 mauvaises réponses plausibles (Variante 1) :
  - Oublier de diviser le second terme (même famille) → ${K}({A}x + {KB})$
  - Oublier de diviser le premier terme (même famille) → ${K}({KA}x + {B})$
  - Tout additionner → $(KA + KB)x$
- 3 mauvaises réponses plausibles (Variante 2) :
  - Oublier de diviser le second terme (même famille) → ${K}({A}x - {KB})$
  - Changer $-$ en $+$ (même famille) → ${K}({A}x + {B})$
  - Oublier de diviser le premier terme (même famille) → ${K}({KA}x - {B})$
- 3 mauvaises réponses plausibles (Variante 3) :
  - Garder $K$ dans la parenthèse (même famille) → ${K}(x + {K})$
  - Mettre un signe $-$ (même famille) → ${K}(x - 1)$
  - Oublier le $+ 1$ (piège P7) → ${K}x$
- Explication : « On met {K} en facteur : ${K} \times {A}x \pm {K} \times {B} = {K}({A}x \pm {B})$. »
- Exemple chiffré complet : Variante 3, $7x + 7$ → ✔ $7(x + 1)$ ; $7(x + 7)$ ; $7(x - 1)$ ; $7x$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 (trouver le facteur, somme) : « Factorise au maximum l'expression $A = {KA}x + {KB}$. »
  - Variante 2 (trouver le facteur, différence) : « Factorise au maximum l'expression $B = {KA}x - {KB}$. »
  - Variante 3 (périmètre) : « Un périmètre vaut ${KA}x + {KB}$. Écris-le sous forme factorisée au maximum. »
- Format de réponse : QCM 4 choix
- Variables : $K \in \{3, 4, 5, 6, 7\}$ ; $A \in \{2, 3\}$ ; $B \in \{3, 5\}$ ($A$ et $B$ premiers entre eux)
- Contraintes : 4 choix strictement distincts ; au moins 3 choix factorisés.
- Sous-questions :
  1) « Quel est le plus grand facteur commun à ${KA}$ et ${KB}$ ? » (réponse : $K$)
  2) « Écris l'expression factorisée par {K}. » (réponse : ${K}({A}x \pm {B})$)
- Réponse : ${K}({A}x + {B})$ (ou ${K}({A}x - {B})$)      - Unité : aucune
- 3 mauvaises réponses plausibles : ${K}({A}x \pm {KB})$ ; ${K}({KA}x \pm {B})$ ; ${K}({A}x \mp {B})$.
- Explication : « Le plus grand diviseur commun de {KA} et {KB} est {K}, donc ${KA}x \pm {KB} = {K}({A}x \pm {B})$. »
- Exemple chiffré complet : $10x - 15$ ($K = 5, A = 2, B = 3$) → ✔ $5(2x - 3)$ ; $5(2x - 15)$ ; $5(10x - 3)$ ; $5(2x + 3)$.

**P6 · Démonstration** (texte)
*Statut : Propriété démontrée (lecture inverse de la distributivité).*
Comme $k(a + b) = ka + kb$, on lit cette égalité de droite à gauche :
$ka + kb = k(a + b)$ et $ka - kb = k(a - b)$.
On vérifie toujours une factorisation en développant le résultat.

**P7 · Piège** (texte)
En factorisant $5x + 5$, n'oublie pas le $1$ dans la parenthèse !
On écrit $5 \times x + 5 \times 1 = 5(x + 1)$, et jamais $5x$.
Vérification : $5(x + 1) = 5x + 5$, alors que $5x$ ne redonne pas $+ 5$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Factoriser, c'est transformer une somme ou une différence en un {{produit}}. » | mots à trouver : produit | distracteurs : quotient ; carré ; terme
  exemple dessous : « Ex. : $6x + 15 = 3(2x + 5)$. »
- « Pour factoriser $7x + 7$, on réécrit le second terme comme $7 \times {{1}}$. » | mots à trouver : $1$ | distracteurs : $0$ ; $7$ ; $x$
  exemple dessous : « Ex. : $5x + 5 = 5(x + 1)$. »

**P9 · Bilan** (à recopier)
« Titre : Factoriser une expression simple. »
« ① [[Factoriser]], c'est transformer une somme (ou différence) en un [[produit]]. »
« ② Somme : $ka + kb = [[k(a + b)]]$. »
« ③ Différence : $ka - kb = [[k(a - b)]]$. »
« ④ Cas piège : $kx + k = [[k(x + 1)]]$ (ne pas oublier le $1$). »
« Ex. : $8x + 12 = 4(2x + 3)$ ; $9x - 9 = 9(x - 1)$. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Factorise $8x + 12$ par $4$. » | ✔ $4(2x + 3)$ ; $4(2x + 12)$ ; $4(8x + 3)$ ; $20x$ | « $8x + 12 = 4 \times 2x + 4 \times 3 = 4(2x + 3)$. »
2) « Factorise $9x - 9$. » | ✔ $9(x - 1)$ ; $9(x - 9)$ ; $9(x + 1)$ ; $9x$ | « $9x - 9 = 9 \times x - 9 \times 1 = 9(x - 1)$. »

---

### LEÇON c10 — Réfuter une affirmation avec un contre-exemple
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras montrer qu'une égalité ou une affirmation générale est fausse en trouvant un contre-exemple numérique.
- Programme : « Réfuter une affirmation à l’aide d’un contre-exemple. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique
- Prérequis : `c4`, `c5`.

**P1 · Objectif** (texte)
En mathématiques, un seul **contre-exemple** suffit à prouver qu'une affirmation générale est fausse.
Tu sauras choisir un nombre simple pour réfuter une égalité fausse.

**P2 · Rappel** (quiz, 2 × 2)
1) « Pour $x = 2$, que vaut $7x$ ? » | ✔ $14$ ; $9$ ; $72$ ; $10$ | « On calcule $7 \times 2 = 14$. »
2) « Pour $x = 2$, que vaut $4 + 3x$ ? » | ✔ $10$ ; $14$ ; $9$ ; $24$ | « On calcule $4 + 3 \times 2 = 10$. »

**P3 · Je découvre** (texte)
Léo affirme : « Pour tout $x$, $4 + 3x = 7x$. »
① On teste avec $x = 2$.
② Membre de gauche : $4 + 3 \times 2 = 10$. Membre de droite : $7 \times 2 = 14$.
③ $10 \neq 14$ : $x = 2$ est un **contre-exemple**, l'affirmation est fausse.

**P4 · Pas à pas** (étapes)
Maya affirme : « Pour tout $x$, $x^2 = 2x$. »
① Pour $x = 0$ ($0 = 0$) et $x = 2$ ($4 = 4$), cela fonctionne, mais cela ne prouve rien !
② On choisit un autre nombre : $x = 3$.
③ Gauche : $3^2 = 9$. Droite : $2 \times 3 = 6$.
④ $9 \neq 6$ : $x = 3$ est un contre-exemple qui réfute l'affirmation.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 : « Un élève affirme : « Pour tout $x$, $x^2 = {K}x$. » Quelle valeur est un contre-exemple ? »
  - Variante 2 : « Un élève affirme : « Pour tout $x$, ${A} + {B}x = {S}x$. » Quelle valeur est un contre-exemple ? »
  - Variante 3 : « Un élève affirme : « Pour tout entier $n$, $n^2 + 1$ est impair. » Quelle valeur est un contre-exemple ? »
- Format de réponse : QCM 4 choix
- Variables :
  - Variante 1 : $K \in \{2, 3, 4, 5\}$
  - Variante 2 : $A \in \{2, 3, 4, 5\}$ ; $B \in \{2, 3, 4, 5\}$ ; $S = A + B$
  - Variante 3 : choix numériques $1, 0, 2, 4$
- Contraintes : 4 choix strictement distincts ; au moins 3 choix sont des valeurs de $x$ (ou $n$).
- Réponse :
  - Variante 1 : $x = {K + 1}$
  - Variante 2 : $x = 2$
  - Variante 3 : $n = 1$
- Unité : aucune
- 3 mauvaises réponses plausibles (Variante 1) : $x = 0$ (vrai) ; $x = {K}$ (vrai) ; « Aucun »
- 3 mauvaises réponses plausibles (Variante 2) : $x = 1$ (vrai) ; « Aucun » ; « $x = 1$ car $S = S$ » → simplifié en : $x = 1$ ; « Aucun, c'est vrai » ; « Il faut $3$ exemples » (ou mieux, en Variante 2 utiliser $x^2 + {K} = ({K}+1)x$ vraie pour $x = 1$ et $x = K$, avec choix $x = 1$, $x = K$, $x = K + 1$, « Aucun » → 3 valeurs numériques + « Aucun » !).
- Explication : « Pour $x = {K+1}$, le membre de gauche vaut ${(K+1)^2}$ et celui de droite vaut ${K(K+1)}$ : ils sont différents. »
- Exemple chiffré complet : Variante 1, $K = 3$ → ✔ $x = 4$ ; $x = 0$ ; $x = 3$ ; Aucun.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 : « Un élève affirme : « Pour tout $x$, ${K}(x + {B}) = {K}x + {B}$. » Teste avec $x = {X}$ pour conclure. »
  - Variante 2 : « Un élève affirme : « Pour tout $x$, $(x + {B})^2 = x^2 + {B^2}$. » Teste avec $x = {X}$ pour conclure. »
  - Variante 3 : « Un élève affirme : « Pour tout $x$, ${A} + {B}x = {S}x$. » Teste avec $x = {X}$ pour conclure. »
- Format de réponse : QCM 4 choix justifiés (2 « Fausse », 2 « Vraie »)
- Variables : $K \in \{2, 3, 4, 5\}$ ; $B \in \{2, 3, 4\}$ ; $X \in \{2, 3, 4\}$
- Contraintes : $X \ge 2$ garantit $G \neq M_d$ sur 100 % des tirages.
- Sous-questions :
  1) « Calcule le membre de gauche pour $x = {X}$. » (réponse : $G$)
  2) « Calcule le membre de droite pour $x = {X}$. » (réponse : $M_d$)
  3) « Conclus sur l'affirmation. »
- Réponse : « Fausse : {G} ≠ {Md} »      - Unité : aucune
- 3 mauvaises réponses plausibles : « Fausse : {Md} ≠ {G} » ; « Vraie : {G} = {G} » ; « Vraie : {Md} = {Md} ».
- Explication : « Pour $x = {X}$, on trouve {G} à gauche et {Md} à droite : $x = {X}$ est un contre-exemple. »
- Exemple chiffré complet : Variante 1, $3(x + 2) = 3x + 2$ pour $x = 4$ → ✔ « Fausse : $18 \neq 14$ » ; « Fausse : $14 \neq 18$ » ; « Vraie : $18 = 18$ » ; « Vraie : $14 = 14$ ».

**P7 · Piège** (texte)
Ne te laisse pas tromper par un exemple qui fonctionne !
L'égalité $4 + 3x = 7x$ est vraie pour $x = 1$ ($7 = 7$).
Pourtant, elle est fausse en général : pour $x = 2$, $10 \neq 14$.
Un exemple vrai ne prouve rien ; un seul contre-exemple suffit à réfuter.

**P8 · Je prépare mon bilan** (texte à trous)
- « Un seul {{contre-exemple}} suffit pour prouver qu'une affirmation générale est fausse. » | mots à trouver : contre-exemple | distracteurs : facteur ; multiple ; carré
  exemple dessous : « Ex. : $x = 3$ montre que $x^2 = 2x$ est fausse car $9 \neq 6$. »
- « Vérifier une égalité sur deux exemples ne {{prouve}} pas qu'elle est toujours vraie. » | mots à trouver : prouve | distracteurs : réfute ; calcule ; réduit
  exemple dessous : « Ex. : $x^2 = 2x$ fonctionne pour $0$ et $2$, mais pas pour $3$. »

**P9 · Bilan** (à recopier)
« Titre : Réfuter avec un contre-exemple. »
« ① Un [[contre-exemple]] est une valeur qui rend une affirmation [[fausse]]. »
« ② Un seul contre-exemple suffit pour [[réfuter]] une affirmation générale. »
« ③ Des exemples vrais ne suffisent jamais pour [[prouver]] une propriété. »
« ④ On calcule les deux membres séparément pour montrer qu'ils sont [[différents]]. »
« Ex. : pour $x = 3$, $x^2 = 9$ et $2x = 6$, donc $x^2 = 2x$ est fausse en général. »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Contre-exemple à « $n^2 + 1$ est impair » ? » | ✔ $n = 1$ ; $n = 0$ ; $n = 2$ ; $n = 4$ | « Pour $n = 1$, $1^2 + 1 = 2$, qui est pair. »
2) « Test de $2(x + 3) = 2x + 3$ pour $x = 5$ : » | ✔ Fausse ($16 \neq 13$) ; Fausse ($13 \neq 16$) ; Vraie ($16 = 16$) ; Vraie ($13 = 13$) | « Gauche : $2 \times 8 = 16$ ; droite : $10 + 3 = 13$. »

---

### LEÇON c11 — Démontrer une propriété générale (5e)
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras utiliser une lettre et la distributivité simple pour prouver qu'une propriété est vraie pour tous les nombres.
- Programme : « Utiliser le calcul littéral pour démontrer une propriété générale. » — BO n° 10 du 5 mars 2026, Cycle 4, 5e, Calcul littéral et algébrique (complément hors BO : Éduscol, *Attendus de fin d'année 5e* : « Il utilise une lettre pour démontrer une propriété générale. »)
- Prérequis : `c2`, `c7`, `c8`, `c9`.

**P1 · Objectif** (texte)
Des exemples ne suffisent pas pour prouver une propriété pour tous les nombres.
Tu sauras utiliser une lettre pour rédiger une vraie démonstration générale.

**P2 · Rappel** (quiz, 2 × 2)
1) « Entier qui suit l'entier $n$ ? » | ✔ $n + 1$ ; $2n$ ; $n - 1$ ; $n + 2$ | « Le successeur de $n$ s'écrit $n + 1$. »
2) « Forme factorisée de $3n + 3$ ? » | ✔ $3(n + 1)$ ; $3(n + 3)$ ; $3n$ ; $6n$ | « On met $3$ en facteur : $3 \times n + 3 \times 1 = 3(n + 1)$. »

**P3 · Je découvre** (texte)
On prouve que la somme de trois entiers consécutifs est un multiple de $3$.
① On note $n$, $n + 1$ et $n + 2$ trois entiers consécutifs.
② On calcule leur somme : $n + (n + 1) + (n + 2) = 3n + 3$.
③ On factorise par $3$ : $3n + 3 = 3(n + 1)$, qui est toujours un multiple de $3$.

**P4 · Pas à pas** (étapes)
Programme : « Choisir $x$, ajouter $2$, multiplier par $3$, enlever $6$. »
① On traduit le programme : $3(x + 2) - 6$.
② On développe : $3(x + 2) = 3x + 6$.
③ On réduit : $3x + 6 - 6 = 3x$.
④ Quel que soit $x$, on obtient toujours son triple $3x$.

**P5 · À toi (1) — Exercice direct** (exercice généré)
- Énoncé type :
  - Variante 1 (multiple) : « Pour tout entier $n$, un calcul donne ${K}n + {KB}$. Quelle factorisation prouve que c'est un multiple de {K} ? »
  - Variante 2 (géométrie) : « Un périmètre vaut ${K}n + {KB}$. Quelle factorisation montre qu'il est multiple de {K} ? »
  - Variante 3 (programme) : « Un programme donne ${K}n + {KB}$. Quelle forme prouve que le résultat est divisible par {K} ? »
- Format de réponse : QCM 4 choix
- Variables : $K \in \{2, 3, 4, 5, 6, 7\}$ ; $B \in \{1, 2, 3, 4\}$
- Contraintes : 4 choix strictement distincts ; au moins 2 choix de la forme $K(\dots)$.
- Réponse : ${K}(n + {B})$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Oublier de diviser $KB$ (même famille) → ${K}(n + {KB})$
  - Mettre un signe $-$ (même famille) → ${K}(n - {B})$
  - Oublier le terme constant → ${K}n$
- Explication : « On factorise par {K} : ${K}n + {KB} = {K}(n + {B})$, ce qui est un multiple de {K}. »
- Exemple chiffré complet : $K = 4$, $B = 3$ ($4n + 12$) → ✔ $4(n + 3)$ ; $4(n + 12)$ ; $4(n - 3)$ ; $4n$.

**P5 bis · À toi (2) — Exercice en étapes** (exercice généré)
- Énoncé type :
  - Variante 1 : « Programme : choisir $x$, ajouter {B}, multiplier par {K}, soustraire {KB}. Quelle expression réduite prouve le résultat ? »
  - Variante 2 : « On simplifie ${K}(x + {B}) - {KB}$ pour prouver une propriété. Quel résultat obtient-on ? »
  - Variante 3 : « Un jeu calcule ${K}(x + {B}) - {KB}$ points pour une mise $x$. Combien obtient-on toujours ? »
- Format de réponse : QCM 4 choix
- Variables : $K \in \{2, 3, 4, 5, 6\}$ ; $B \in \{2, 3, 4, 5\}$
- Contraintes : 4 choix strictement distincts ; au moins 3 choix en $x$.
- Sous-questions :
  1) « Développe d'abord ${K}(x + {B})$. » (réponse : ${K}x + {KB}$)
  2) « Soustrais {KB} pour obtenir l'expression réduite finale. » (réponse : ${K}x$)
- Réponse : ${K}x$      - Unité : aucune
- 3 mauvaises réponses plausibles :
  - Oublier de distribuer $K$ sur $B$ (même famille) → ${K}x + {B}$
  - Additionner au lieu de soustraire (même famille) → ${K}x + {2KB}$
  - Donner une constante → ${KB}$
- Explication : « On développe ${K}(x + {B}) - {KB} = {K}x + {KB} - {KB} = {K}x$. »
- Exemple chiffré complet : $K = 4$, $B = 3$ → $4(x + 3) - 12 =$ ✔ $4x$ ; $4x + 3$ ; $4x + 24$ ; $12$.

**P6 · Démonstration** (texte)
*Statut : Propriété démontrée (calcul littéral).*
Pour tout entier $n$, un nombre pair s'écrit $2n$ et un impair $2n + 1$.
La somme de deux entiers consécutifs $n$ et $n + 1$ vaut $n + (n + 1) = 2n + 1$.
Elle est donc toujours impaire.

**P7 · Piège** (texte)
Ne confonds pas « vérifier sur 3 exemples » et « démontrer » !
Écrire $1 + 2 + 3 = 6$ et $4 + 5 + 6 = 15$ ne prouve pas la propriété pour tous les entiers.
Il existe une infinité de nombres : seule une lettre $n$ ou $x$ permet de tous les couvrir.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour démontrer pour tous les nombres, on représente un nombre quelconque par une {{lettre}}. » | mots à trouver : lettre | distracteurs : fraction ; constante ; virgule
  exemple dessous : « Ex. : trois entiers consécutifs s'écrivent $n$, $n + 1$ et $n + 2$. »
- « Pour prouver qu'une expression est multiple de $3$, on la {{factorise}} par $3$. » | mots à trouver : factorise | distracteurs : divise ; soustrait ; réduit
  exemple dessous : « Ex. : $3n + 6 = 3(n + 2)$. »

**P9 · Bilan** (à recopier)
« Titre : Démontrer une propriété générale. »
« ① Des exemples ne suffisent pas : on utilise une [[lettre]] ($n$ ou $x$). »
« ② Écritures utiles : pair [[$2n$]], impair [[$2n + 1$]], multiple de $k$ [[$kn$]]. »
« ③ On [[développe]] et on [[réduit]] pour simplifier un programme de calcul. »
« ④ On [[factorise]] par $k$ pour prouver qu'un résultat est multiple de $k$. »
« Ex. : $n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$ (multiple de $3$). »

**P10 · Je vérifie** (quiz, 2 × 2)
1) « Écriture d'un entier pair ($n$ entier) ? » | ✔ $2n$ ; $2n + 1$ ; $n + 2$ ; $n^2$ | « Un entier pair est un multiple de $2$, donc $2n$. »
2) « $5(x + 4) - 20$ vaut toujours : » | ✔ $5x$ ; $5x + 4$ ; $20$ ; $x$ | « $5(x + 4) - 20 = 5x + 20 - 20 = 5x$. »

---

## Évaluation 5e — 10 modèles (`E5-1` à `E5-10`)

| Modèle | Leçon | Compétence évaluée |
| :--- | :---: | :--- |
| **E5-1** | c2 | Traduire un programme de calcul par une expression littérale |
| **E5-2** | c3 | Simplifier l'écriture d'un produit avec $x^2$ et $1 \times y$ |
| **E5-3** | c4 | Substituer un entier positif dans $ax^2 + b$ |
| **E5-4** | c5 | Tester si une égalité est vraie ou fausse pour $x$ donné |
| **E5-5** | c6 | Identifier si une expression est une somme, différence ou produit |
| **E5-6** | c7 | Réduire une expression simple avec termes en $x$ et constantes |
| **E5-7** | c8 | Développer $k(ax - b)$ avec $k > 0$ |
| **E5-8** | c9 | Factoriser $kax + kb$ par un facteur commun positif |
| **E5-9** | c10 | Réfuter une affirmation avec un contre-exemple |
| **E5-10** | c11 | Démontrer une propriété générale par le calcul littéral |

- **E5-1 (c2)** : « Choisir $x$, ajouter {B}, puis multiplier par {A}. Expression ? » | $A \in \{2..6\}$, $B \in \{2..7\}$, $A \neq B$ | ✔ ${A}(x + {B})$ ; ${B}(x + {A})$ ; ${A}x + {B}$ ; $x + {A} + {B}$ | Explication : « L'addition passe avant la multiplication : ${A}(x + {B})$. »
- **E5-2 (c3)** : « Écriture simplifiée de ${A} \times x \times x + 1 \times y$ ? » | $A \in \{2..7\}$ | ✔ ${A}x^2 + y$ ; ${A}x^2 + 1y$ ; ${2A}x + y$ ; ${A}x^2y$ | Explication : « $x \times x = x^2$ et $1 \times y = y$, donc ${A}x^2 + y$. »
- **E5-3 (c4)** : « Valeur de ${A}x^2 + {B}$ pour $x = {X}$ ? » | $A \in \{2, 3, 4\}$, $B \in \{1, 3, 5, 7\}$, $X \in \{2..5\}$ | ✔ $AX^2 + B$ ; $2AX + B$ ; $(AX)^2 + B$ ; $A + X^2 + B$ | Explication : « ${X}^2 = {X^2}$, puis ${A} \times {X^2} + {B} = {AX^2+B}$. »
- **E5-4 (c5)** : « ${A}x + {B} = {C}x + {D}$ pour $x = {X}$ : » | $A \in \{4..6\}$, $C \in \{2, 3\}$, $X \in \{2..4\}$, $B \in \{1..3\}$ (alternance vrai/faux) | ✔ « Vraie : {G} = {G} » (ou « Fausse : {G} ≠ {Md} ») + 3 choix équilibrés 2 Vraie / 2 Fausse | Explication : « Gauche : {G} ; droite : {Md}. »
- **E5-5 (c6)** : « Nature de ${A}(x + {B})$ (ou ${A}x + {B}$) ? » | $A \in \{2..6\}$, $B \in \{2..7\}$, $A \neq B$ | ✔ « Produit : {A} et $x + {B}$ » ; « Produit : ${A}x$ et {B} » ; « Somme : ${A}x$ et {B} » ; « Somme : {A} et $x + {B}$ » | Explication : « La dernière opération effectuée donne la nature de l'expression. »
- **E5-6 (c7)** : « Réduis ${A}x + {C} + {B}x + {D}$. » | $A \in \{2..5\}$, $B \in \{1..4\}$, $C \in \{2..5\}$, $D \in \{1..4\}$, $B \neq C$ | ✔ $(A + B)x + (C + D)$ ; $(A + C)x + (B + D)$ ; $(A + B + C + D)x$ ; $(A + B)x^2 + (C + D)$ | Explication : « ${A}x + {B}x = {A+B}x$ et ${C} + {D} = {C+D}$. »
- **E5-7 (c8)** : « Développe ${K}({A}x - {B})$. » | $K \in \{2..6\}$, $A \in \{2..4\}$, $B \in \{2..5\}$ | ✔ ${KA}x - {KB}$ ; ${KA}x - {B}$ ; ${KA}x + {KB}$ ; ${A}x - {KB}$ | Explication : « ${K} \times {A}x - {K} \times {B} = {KA}x - {KB}$. »
- **E5-8 (c9)** : « Factorise ${KA}x + {KB}$ par {K}. » | $K \in \{2..6\}$, $A \in \{2, 3\}$, $B \in \{3, 5\}$ ($A, B$ premiers entre eux) | ✔ ${K}({A}x + {B})$ ; ${K}({A}x + {KB})$ ; ${K}({KA}x + {B})$ ; $(KA + KB)x$ | Explication : « ${K} \times {A}x + {K} \times {B} = {K}({A}x + {B})$. »
- **E5-9 (c10)** : « Contre-exemple à « Pour tout $x$, $x^2 = {K}x$ » ? » | $K \in \{2..5\}$ | ✔ $x = {K + 1}$ ; $x = 0$ ; $x = {K}$ ; Aucun | Explication : « Pour $x = {K+1}$, ${(K+1)^2} \neq {K(K+1)}$. »
- **E5-10 (c11)** : « ${K}(x + {B}) - {KB}$ vaut toujours : » | $K \in \{2..6\}$, $B \in \{2..5\}$ | ✔ ${K}x$ ; ${K}x + {B}$ ; ${K}x + {2KB}$ ; ${KB}$ | Explication : « ${K}(x + {B}) - {KB} = {K}x + {KB} - {KB} = {K}x$. »