# Chapitre : La proportionnalité — Lot 3 (Niveau 4e : p12 à p16)

---

### LEÇON p12 — Calculer une quatrième proportionnelle (produit en croix)
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras calculer une quatrième proportionnelle à l'aide de l'égalité des produits en croix quand la linéarité ne suffit pas directement.
- Programme : « Calculer une quatrième proportionnelle. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Résoudre des problèmes de proportionnalité*) (complément hors BO : Éduscol *Attendus de fin d'année 4e*, égalité des produits en croix).
- Prérequis : p5 (tableau de proportionnalité), p7 (coefficient de proportionnalité), f2 (fractions égales).

**P1 · Objectif** (texte)
Tu sauras calculer une valeur manquante dans un tableau de proportionnalité à l'aide de l'égalité des produits en croix.

**P2 · Rappel** (quiz)
1) « Deux fractions $\frac{a}{b}$ et $\frac{c}{d}$ (avec $b \neq 0$ et $d \neq 0$) sont égales si et seulement si : » | ✔ $a \times d = b \times c$ ; $a + d = b + c$ ; $a \times b = c \times d$ ; $a - d = b - c$ | « C'est l'égalité des produits en croix pour deux fractions égales. »
2) « Résous l'équation $6 \times x = 42$. » | ✔ $x = 7$ ; $x = 36$ ; $x = 48$ ; $x = 252$ | « On divise 42 par 6 : $42 \div 6 = 7$. »

**P3 · Je découvre** (texte)
Exemple : 6 kg de pommes coûtent 15 €. Combien coûtent 10 kg de ces pommes ?
On range les données dans un tableau de proportionnalité :
- Masse (en kg) : 6 | 10
- Prix (en €) : 15 | $x$
① Les produits en croix sont égaux : $6 \times x = 15 \times 10$.
② Je calcule le produit connu : $15 \times 10 = 150$.
③ Je divise par le troisième nombre : $x = 150 \div 6 = 25$. Les 10 kg coûtent 25 €.
[schéma : tableau 2 × 2 « Masse (kg) : 6 | 10 » et « Prix (€) : 15 | x », avec deux flèches croisées reliant 15 à 10 (en vert) et 6 à x (en bleu)]

**P4 · Pas à pas** (étapes)
« 8 m de tissu coûtent 18 €. Combien coûtent 12 m de ce tissu ? »
① Je construis le tableau : Longueur (en m) : 8 | 12 ; Prix (en €) : 18 | $x$.
② J'écris l'égalité des produits en croix : $8 \times x = 18 \times 12$.
③ Je calcule : $18 \times 12 = 216$, puis $x = 216 \div 8 = 27$.
④ Les 12 m de tissu coûtent 27 €.

**P5 · À toi** (exercice généré)
- Énoncé type (avec tableau 2 × 2 affiché) :
  - Variante 1 (bricolage) : « {A} m de câble électrique coûtent {B} €. À ce tarif proportionnel, combien coûtent {C} m ? »
  - Variante 2 (courses) : « {A} kg de poires coûtent {B} €. À ce tarif proportionnel, combien coûtent {C} kg ? »
  - Variante 3 (nature) : « Une pompe à débit constant verse {B} L d'eau en {A} min. Quel volume verse-t-elle en {C} min ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Si `A = 4` : `B` ∈ {6, 10, 14, 18}, `C` ∈ {6, 10, 14} avec `B ≠ C`
  - Si `A = 6` : `B` ∈ {9, 15, 21}, `C` ∈ {4, 8, 10}
  - Si `A = 8` : `B` ∈ {12, 20, 28}, `C` ∈ {6, 10, 14}
- Contraintes : 27 tirages distincts ; `A` ne divise ni `B` ni `C` (le produit en croix est pertinent) ; le résultat `(B × C) ÷ A` est toujours entier et réaliste (6 à 49 € ou L, tarif de 1,5 à 4,5 €/unité).
- Réponse : `(B × C) ÷ A`      - Unité : € (ou L)
- Sous-questions :
  1) « Quel est le produit des deux nombres connus en diagonale ({B} × {C}) ? » (réponse unique : `B × C`)
  2) « Divise ce produit par {A} pour obtenir la quatrième proportionnelle. » (réponse unique : `(B × C) ÷ A`)
- 3 mauvaises réponses plausibles :
  1. Piège additif (ajouter la différence `C - A` à `B`) → `B + C - A`
  2. Oublier de diviser par `A` → `B × C`
  3. Diviser par 2 au lieu de diviser par `A` → `(B × C) ÷ 2`
  *(Preuve de non-collision : en posant `R = (B × C) ÷ A`, on a `R ≠ B + C - A` car `(B - A)(C - A) ≠ 0` ; comme `A ≥ 4`, on a `R < (B × C) ÷ 2 < B × C` ; enfin `B + C - A` est toujours strictement inférieur à `(B × C) ÷ 2` sur les 27 tirages. Zéro collision.)*
- Explication : « Par égalité des produits en croix, on calcule ({B} × {C}) ÷ {A} = {B × C} ÷ {A} = {(B × C) ÷ A}. »
- Exemple chiffré complet : A = 6, B = 15, C = 10 → (15 × 10) ÷ 6 = 150 ÷ 6 = 25 €. Mauvais choix : 19 (15 + 4), 150, 75 (150 ÷ 2).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (à partir de l'égalité des quotients).
Dans un tableau de proportionnalité (nombres non nuls), les quotients de chaque colonne sont égaux : $\frac{b}{a} = \frac{x}{c}$.
En multipliant les deux membres par $a \times c$, on obtient $b \times c = a \times x$, donc $x = \frac{b \times c}{a}$ (avec $a \neq 0$).
Exemple : si 4 kg coûtent 10 € et 6 kg coûtent $x$ €, alors $\frac{10}{4} = \frac{x}{6}$, donc $4 \times x = 10 \times 6 = 60$ et $x = 15$ €.

**P7 · Piège** (texte)
Ne multiplie pas les mauvais nombres !
On multiplie toujours les deux nombres situés sur la **même diagonale**, puis on divise par le nombre restant (en face de $x$).
Contre-exemple : dans le tableau `6 | 10` et `15 | x`, calculer $(6 \times 15) \div 10 = 9$ € est FAUX : 10 kg ne peuvent pas coûter moins cher que 6 kg !

**P8 · Je prépare mon bilan** (texte à trous)
- « Dans un tableau de proportionnalité à 4 cases, les produits en {{croix}} sont {{égaux}}. » | mots à trouver : croix ; égaux | distracteurs : ligne ; inverses ; différents
  exemple dessous : « Ex. : 6 | 10 et 15 | $x$ donne $6 \times x = 15 \times 10$. »
- « Pour trouver la valeur manquante, on multiplie les deux nombres connus en {{diagonale}}, puis on {{divise}} par le troisième nombre non nul. » | mots à trouver : diagonale ; divise | distracteurs : colonne ; soustrait ; additionne
  exemple dessous : « Ex. : $x = (15 \times 10) \div 6 = 150 \div 6 = 25$. »

**P9 · Bilan** (à recopier)
« Titre : Quatrième proportionnelle (produit en croix). »
« Dans un tableau de proportionnalité, les [[produits en croix]] sont égaux. »
« Pour calculer la quatrième proportionnelle, on multiplie les deux nombres connus en [[diagonale]]. »
« On [[divise]] ensuite ce produit par le troisième nombre (non nul). »
« Ex. : 6 kg → 15 € et 10 kg → $x$ € donne $x = (15 \times 10) \div 6 = [[25]]$ €. »

**P10 · Je vérifie** (quiz)
1) « Dans un tableau de proportionnalité, 4 m coûtent 14 €. Combien coûtent 6 m ? » | ✔ 21 € ; 16 € ; 84 € ; 9,33 € | « On calcule $(14 \times 6) \div 4 = 84 \div 4 = 21$ €. »
2) « Une imprimante imprime 20 pages en 8 s. Combien de pages imprime-t-elle en 14 s ? » | ✔ 35 pages ; 26 pages ; 280 pages ; 11,4 pages | « On calcule $(20 \times 14) \div 8 = 280 \div 8 = 35$ pages. »
3) « Pour 3 kg → 9 € et 6 kg → ?, quelle méthode est la plus rapide ? » | ✔ Doubler 9 € (linéarité multiplicative) ; Poser un produit en croix ; Diviser 9 par 6 ; Ajouter 3 à 9 | « Quand une relation mentale est évidente (ici $\times 2$), la linéarité est plus rapide que le produit en croix. »

---

### LEÇON p13 — Comprendre et utiliser un ratio
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras traduire un ratio entre deux ou trois grandeurs par une égalité de quotients et trouver une quantité manquante à partir d'une part connue.
- Programme : « Notion de ratio. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Résoudre des problèmes de proportionnalité*) (formulation BO 2020 : « deux nombres $a$ et $b$ sont dans le ratio $2 : 3$ si $\frac{a}{2} = \frac{b}{3}$ ; trois nombres $a, b, c$ sont dans le ratio $2 : 3 : 7$ si $\frac{a}{2} = \frac{b}{3} = \frac{c}{7}$ »).
- Prérequis : p7 (coefficient de proportionnalité), p12 (quatrième proportionnelle).

**P1 · Objectif** (texte)
Tu sauras lire un ratio comme $2 : 3$ ou $1 : 2 : 5$ et calculer une quantité manquante à partir d'une part connue.

**P2 · Rappel** (quiz)
1) « Si 3 parts égales valent 18 €, combien vaut 1 part ? » | ✔ 6 € ; 15 € ; 54 € ; 21 € | « On divise par 3 : $18 \div 3 = 6$ €. »
2) « Si 1 part vaut 7 g, combien valent 5 parts égales ? » | ✔ 35 g ; 12 g ; 2 g ; 75 g | « On multiplie par 5 : $5 \times 7 = 35$ g. »

**P3 · Je découvre** (texte)
Deux nombres $a$ et $b$ sont dans le ratio $3 : 1$ si $\frac{a}{3} = \frac{b}{1}$. Cela signifie qu'il y a 3 parts égales de la première grandeur pour 1 part de la seconde.
Exemple : une vinaigrette est préparée avec de l'huile et du vinaigre dans le ratio $3 : 1$. On verse 15 cL d'huile. Quel volume de vinaigre faut-il ?
① L'huile représente 3 parts qui valent 15 cL : 1 part vaut $15 \div 3 = 5$ cL.
② Le vinaigre représente 1 part : $1 \times 5 = 5$ cL.
③ Il faut 5 cL de vinaigre.
[schéma : barre d'huile composée de 3 cases égales (total 15 cL, soit 5 cL par case) au-dessus d'une barre de vinaigre d'1 case (5 cL)]

**P4 · Pas à pas** (étapes)
« Pour préparer du mortier, on mélange du sable et du gravier dans le ratio $2 : 3$. On utilise 14 seaux de sable. Combien de seaux de gravier faut-il ? »
① Le sable correspond au premier nombre (2 parts) : 2 parts valent 14 seaux.
② Je calcule la valeur d'1 part : $14 \div 2 = 7$ seaux.
③ Le gravier correspond à 3 parts : $3 \times 7 = 21$ seaux.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (cuisine) : « Pour préparer une boisson, le sirop et l'eau sont dans le ratio {a} : {b}. On verse {a × u} cL de sirop. Quel volume d'eau faut-il verser ? »
  - Variante 2 (peinture) : « Pour obtenir une teinte verte, on mélange de la peinture bleue et jaune dans le ratio {a} : {b}. On utilise {a × u} mL de peinture bleue. Quel volume de peinture jaune faut-il ? »
  - Variante 3 (sport) : « Dans un club, le nombre de filles et le nombre de garçons sont dans le ratio {a} : {b}. Il y a {a × u} filles. Combien y a-t-il de garçons ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Couples `(a, b)` ∈ {(2, 3), (2, 5), (3, 4), (3, 5), (4, 5)}
  - `u` ∈ {3, 4, 5, 6} (valeur d'1 part)
- Contraintes : 20 tirages distincts ; quantités entières et réalistes (sirop/peinture : 6 à 24 cL/mL et 9 à 30 cL/mL ; club : 6 à 24 filles et 9 à 30 garçons).
- Réponse : `b × u`      - Unité : cL (ou mL, ou garçons)
- Sous-questions :
  1) « Quelle est la valeur d'une seule part ? » (réponse unique : `u`)
  2) « Quelle est la valeur des {b} parts cherchées ? » (réponse unique : `b × u`)
- 3 mauvaises réponses plausibles :
  1. S'arrêter à la valeur d'1 part → `u`
  2. Piège additif (ajouter `b - a` à la quantité connue) → `a × u + (b - a)`
  3. Donner le total des deux quantités → `(a + b) × u`
  *(Preuve de non-collision : comme `u ≥ 3` et `2 ≤ a < b`, on a strictement `u < a × u + (b - a) < b × u < (a + b) × u`. Zéro collision sur 100 % des 20 tirages.)*
- Explication : « {a} parts valent {a × u}, donc 1 part vaut {a × u} ÷ {a} = {u}. Les {b} parts valent {b} × {u} = {b × u}. »
- Exemple chiffré complet : a = 2, b = 5, u = 4 → 8 cL de sirop. 1 part = 4 cL ; eau = 5 × 4 = 20 cL. Mauvais choix : 4, 11 (8 + 3), 28 (7 × 4).

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (lien entre ratio et proportionnalité).
Dire que $a$ et $b$ sont dans le ratio $2 : 5$ signifie que $\frac{a}{2} = \frac{b}{5}$.
Cette valeur commune est la valeur d'une part : les grandeurs $(a ; b)$ sont donc proportionnelles aux nombres $(2 ; 5)$.
Exemple : avec $a = 6$ et $b = 15$, on a bien $\frac{6}{2} = 3$ et $\frac{15}{5} = 3$ (chaque part vaut 3).

**P7 · Piège** (texte)
L'ordre des nombres dans un ratio est essentiel !
Contre-exemple : un ratio `sirop : eau` de $1 : 5$ signifie 1 part de sirop pour 5 parts d'eau.
Si on inverse en $5 : 1$, on met 5 parts de sirop pour 1 part d'eau : la boisson n'a plus du tout le même goût !

**P8 · Je prépare mon bilan** (texte à trous)
- « Deux nombres $a$ et $b$ sont dans le ratio $2 : 3$ si les {{quotients}} $\frac{a}{2}$ et $\frac{b}{3}$ sont {{égaux}}. » | mots à trouver : quotients ; égaux | distracteurs : produits ; différents ; opposés
  exemple dessous : « Ex. : 14 et 21 sont dans le ratio $2 : 3$ car $14 \div 2 = 7$ et $21 \div 3 = 7$. »
- « L'{{ordre}} des nombres dans un ratio correspond exactement à celui des grandeurs citées. » | mots à trouver : ordre | distracteurs : écart ; double ; total
  exemple dessous : « Ex. : ratio huile : vinaigre de $3 : 1$ signifie 3 parts d'huile pour 1 part de vinaigre. »

**P9 · Bilan** (à recopier)
« Titre : Comprendre et utiliser un ratio. »
« Deux nombres $a$ et $b$ sont dans le ratio $2 : 3$ si [[$\frac{a}{2} = \frac{b}{3}$]]. »
« Trois nombres $a$, $b$, $c$ sont dans le ratio $2 : 3 : 7$ si [[$\frac{a}{2} = \frac{b}{3} = \frac{c}{7}$]]. »
« L'[[ordre]] des nombres dans un ratio doit toujours être respecté. »
« Ex. : sable : gravier = $2 : 3$ et 14 seaux de sable → 1 part = [[7]] seaux → gravier = [[21]] seaux. »

**P10 · Je vérifie** (quiz)
1) « Parmi ces propositions, lesquelles traduisent que $a$ et $b$ sont dans le ratio $2 : 5$ ? » | ✔ $\frac{a}{2} = \frac{b}{5}$ ; ✔ Pour 2 parts de $a$, il y a 5 parts de $b$ ; ✔ $a = 6$ et $b = 15$ ; $a = 5$ et $b = 2$ | « Le ratio $2 : 5$ signifie $\frac{a}{2} = \frac{b}{5}$, ce qui est vérifié par 6 et 15 ($6 \div 2 = 15 \div 5 = 3$), alors que $a = 5$ et $b = 2$ inverse l'ordre. »
2) « Dans une recette, la farine et le sucre sont dans le ratio $4 : 1$. On utilise 200 g de farine. Quelle masse de sucre faut-il ? » | ✔ 50 g ; 800 g ; 196 g ; 40 g | « 4 parts valent 200 g, donc 1 part de sucre vaut $200 \div 4 = 50$ g. »
3) « Les nombres 10, 15 et 35 sont dans le ratio : » | ✔ $2 : 3 : 7$ ; $1 : 2 : 3$ ; $2 : 5 : 7$ ; $3 : 2 : 7$ | « En divisant chaque nombre par 5, on obtient 2, 3 et 7 : $\frac{10}{2} = \frac{15}{3} = \frac{35}{7} = 5$. »

---

### LEÇON p14 — Partager une quantité selon un ratio
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras partager une quantité totale en deux ou trois parts selon un ratio donné à l'aide d'un schéma en barres.
- Programme : « Partager une quantité (par exemple une somme d’argent) en deux ou trois parts selon un ratio donné. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Résoudre des problèmes de proportionnalité*).
- Prérequis : p13 (comprendre un ratio), p4 (retour à l'unité).

**P1 · Objectif** (texte)
Tu sauras partager une somme, une masse ou un volume en deux ou trois parts selon un ratio donné.

**P2 · Rappel** (quiz)
1) « Si on partage une quantité selon le ratio $2 : 3$, combien y a-t-il de parts égales au total ? » | ✔ 5 parts ; 6 parts ; 2 parts ; 3 parts | « On additionne les nombres du ratio : $2 + 3 = 5$ parts égales. »
2) « On partage 40 € en 5 parts égales. Combien vaut 1 part ? » | ✔ 8 € ; 35 € ; 200 € ; 10 € | « On divise le total par le nombre de parts : $40 \div 5 = 8$ €. »

**P3 · Je découvre** (texte)
Exemple : on partage 35 € entre Lina et Sam selon le ratio $2 : 3$. Combien reçoit chacun ?
① Je compte le nombre total de parts : $2 + 3 = 5$ parts égales.
② Je calcule la valeur d'1 part : $35 \div 5 = 7$ €.
③ Lina reçoit $2 \times 7 = 14$ € et Sam reçoit $3 \times 7 = 21$ €.
Vérification : $14 + 21 = 35$ €.
[schéma : barre totale de 35 € découpée en 5 cases égales de 7 € : 2 cases bleues pour Lina (14 €) et 3 cases vertes pour Sam (21 €)]

**P4 · Pas à pas** (étapes)
« On partage 600 g de farine en trois parts selon le ratio $1 : 2 : 3$. Quelle est chaque part ? »
① Nombre total de parts : $1 + 2 + 3 = 6$ parts égales.
② Valeur d'1 part : $600 \div 6 = 100$ g.
③ Les trois parts valent : $1 \times 100 = 100$ g, $2 \times 100 = 200$ g et $3 \times 100 = 300$ g.
④ Vérification : $100 + 200 + 300 = 600$ g.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (argent) : « On partage {T} € entre Lina et Sam selon le ratio {a} : {b}. Quelle somme reçoit Sam ? »
  - Variante 2 (cuisine) : « On prépare {T} mL de vinaigrette (vinaigre : huile) selon le ratio {a} : {b}. Quel volume d'huile utilise-t-on ? »
  - Variante 3 (école) : « On partage un budget de {T} € entre deux clubs (dessin : musique) selon le ratio {a} : {b}. Quelle somme reçoit le club musique ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Couples `(a, b)` ∈ {(2, 3), (2, 5), (3, 4), (3, 5), (4, 5)} (`S = a + b` ∈ {5, 7, 8, 9})
  - `u` ∈ {10, 15, 20, 25, 30} (`T = S × u`)
- Contraintes : 25 tirages distincts ; `T` compris entre 50 et 270 (€ ou mL), réaliste sur tous les tirages ; valeur d'1 part et réponse toujours entières.
- Réponse : `b × u`      - Unité : € (ou mL)
- Sous-questions :
  1) « Combien y a-t-il de parts égales au total ? » (réponse unique : `a + b`)
  2) « Quelle est la valeur d'une seule part ? » (réponse unique : `u`)
  3) « Quelle est la valeur de la part demandée ({b} parts) ? » (réponse unique : `b × u`)
- 3 mauvaises réponses plausibles :
  1. Donner la première part (`a` parts) au lieu de la seconde (`b` parts) → `a × u`
  2. S'arrêter à la valeur d'1 part → `u`
  3. Retirer seulement 1 part au total → `T - u`
  *(Preuve de non-collision : comme `2 ≤ a < b`, on a `1 < a < b < a + b - 1`, donc strictement `u < a × u < b × u < T - u`. Zéro collision sur 100 % des 25 tirages.)*
- Explication : « Il y a {a} + {b} = {a + b} parts égales. Une part vaut {T} ÷ {a + b} = {u}, donc les {b} parts valent {b} × {u} = {b × u}. »
- Exemple chiffré complet : a = 2, b = 3, u = 20 → T = 100 €. 5 parts de 20 € ; Sam reçoit 3 × 20 = 60 €. Mauvais choix : 40, 20, 80.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (somme des parts égales).
Partager un total $T$ selon le ratio $2 : 5$ revient à découper $T$ en $2 + 5 = 7$ parts égales de valeur $u = \frac{T}{7}$.
Les deux parts valent $2u$ et $5u$ : leur somme vaut $2u + 5u = 7u = T$, et $\frac{2u}{2} = \frac{5u}{5} = u$.
Exemple : pour $T = 28$ €, 1 part vaut 4 €, les parts sont 8 € et 20 € ($8 + 20 = 28$ €).

**P7 · Piège** (texte)
Ne divise jamais le total par un seul des nombres du ratio !
Contre-exemple : pour partager 35 € selon le ratio $2 : 3$, diviser 35 par 2 ou par 3 est FAUX : le total correspond à la **somme** des parts ($2 + 3 = 5$ parts), donc on divise par 5.

**P8 · Je prépare mon bilan** (texte à trous)
- « Étape 1 : on {{additionne}} les nombres du ratio pour trouver le nombre {{total}} de parts égales. » | mots à trouver : additionne ; total | distracteurs : multiplie ; minimal ; pair
  exemple dessous : « Ex. : pour le ratio $2 : 3$, il y a $2 + 3 = 5$ parts au total. »
- « Étape 2 : on {{divise}} la quantité totale par ce nombre de parts pour trouver la valeur d'{{une}} part. » | mots à trouver : divise ; une | distracteurs : multiplie ; deux ; chaque
  exemple dessous : « Ex. : pour 35 € en 5 parts, 1 part vaut $35 \div 5 = 7$ €. »

**P9 · Bilan** (à recopier)
« Titre : Partager selon un ratio. »
« ① On additionne les nombres du ratio pour obtenir le nombre [[total de parts]]. »
« ② On divise la quantité totale par ce nombre pour trouver [[une part]]. »
« ③ On multiplie la valeur d'une part par chaque nombre du ratio. »
« Ex. : 35 € selon $2 : 3$ → 5 parts de [[7 €]] → parts de [[14 €]] et [[21 €]]. »

**P10 · Je vérifie** (quiz)
1) « On partage 10 € en deux parts selon le ratio $2 : 3$. Quelles sont les deux parts ? » | ✔ 4 € et 6 € ; 2 € et 8 € ; 3 € et 7 € ; 5 € et 5 € | « Il y a $2 + 3 = 5$ parts de 2 €, donc $2 \times 2 = 4$ € et $3 \times 2 = 6$ €. »
2) « On prépare 500 mL de vinaigrette (huile : vinaigre) dans le ratio $3 : 1$. Quel est le volume d'huile ? » | ✔ 375 mL ; 125 mL ; 300 mL ; 250 mL | « Il y a 4 parts de $500 \div 4 = 125$ mL, donc 3 parts d'huile valent $3 \times 125 = 375$ mL. »
3) « On partage 1,2 kg en trois parts selon le ratio $1 : 2 : 3$. Combien vaut la plus grande part ? » | ✔ 0,6 kg ; 0,2 kg ; 0,4 kg ; 0,8 kg | « Il y a 6 parts de $1,2 \div 6 = 0,2$ kg, donc la plus grande part (3 parts) vaut $3 \times 0,2 = 0,6$ kg. »

---

### LEÇON p15 — Formules de proportionnalité et grandeurs quotients
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras utiliser une formule de proportionnalité ($d = v \times t$, $L = 2\pi r$, loi d'Ohm) pour calculer une grandeur et vérifier son unité.
- Programme : « Utiliser une formule liant deux grandeurs dans une situation de proportionnalité (par exemple la longueur d’un cercle en fonction de son rayon, la loi d’Ohm exprimant la tension en fonction de l’intensité, la distance parcourue en fonction du temps à vitesse constante, etc.). » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Résoudre des problèmes de proportionnalité*).
- Prérequis : p7 (coefficient de proportionnalité), p10 (vitesse moyenne), p12 (quatrième proportionnelle).

**P1 · Objectif** (texte)
Tu sauras utiliser une formule de proportionnalité (longueur d'un cercle, loi d'Ohm, vitesse) pour calculer une grandeur avec la bonne unité.

**P2 · Rappel** (quiz)
1) « Quelle formule donne la distance $d$ parcourue à vitesse constante $v$ pendant une durée $t$ ? » | ✔ $d = v \times t$ ; $d = v + t$ ; $d = v \div t$ ; $d = t \div v$ | « La distance est le produit de la vitesse par la durée : $d = v \times t$. »
2) « Si $y = 5 \times x$ et $x = 3$, que vaut $y$ ? » | ✔ 15 ; 8 ; 2 ; 53 | « On remplace $x$ par 3 : $y = 5 \times 3 = 15$. »

**P3 · Je découvre** (texte)
Une formule de la forme $y = k \times x$ (avec $k$ constant non nul) traduit une situation de proportionnalité.
Exemple (électricité) : la loi d'Ohm relie la tension $U$ (en V) et l'intensité $I$ (en A) par $U = R \times I$, où $R$ est la résistance (en $\Omega$).
Pour $R = 50\ \Omega$ et $I = 0,2\text{ A}$ :
① Je repère la formule : $U = R \times I$.
② Je remplace les lettres par leurs valeurs : $U = 50 \times 0,2$.
③ Je calcule et j'écris l'unité : $U = 10\text{ V}$.
[schéma : encadré mettant en correspondance $U = R \times I$ avec $U$ en V, $R = 50\ \Omega$ et $I = 0,2\text{ A}$]

**P4 · Pas à pas** (étapes)
« La longueur $L$ d'un cercle de rayon $r$ est donnée par la formule $L = 2 \times \pi \times r$. Quelle est la longueur exacte d'un cercle de rayon $r = 5\text{ cm}$ ? »
① Je remplace $r$ par 5 dans la formule : $L = 2 \times \pi \times 5$.
② Je multiplie les nombres entre eux : $2 \times 5 = 10$.
③ La longueur exacte du cercle est $10\pi\text{ cm}$.
④ Le coefficient de proportionnalité entre le rayon et la longueur du cercle est $2\pi$.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (électricité — loi d'Ohm) : « La loi d'Ohm s'écrit $U = R \times I$. Pour une résistance $R = \{K\}\ \Omega$ et une intensité $I = \{X\}\text{ A}$, quelle est la tension $U$ (en V) ? »
  - Variante 2 (vitesse) : « À vitesse constante, $d = v \times t$. Un véhicule roule à $v = \{K\}\text{ km/h}$ pendant $t = \{X\}\text{ h}$. Quelle distance $d$ parcourt-il (en km) ? »
  - Variante 3 (débit) : « Un tuyau a un débit constant $D = \{K\}\text{ L/min}$. Le volume versé est donné par $V = D \times t$. Quel volume $V$ (en L) verse-t-il en $t = \{X\}\text{ min}$ ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - `K` ∈ {20, 40, 60, 80, 100}
  - `X` ∈ {0,2 ; 0,4 ; 0,5 ; 0,8}
- Contraintes : 20 tirages distincts ; résultat `K × X` toujours entier et réaliste (4 à 80 V, 4 à 80 km, 4 à 80 L).
- Réponse : `K × X`      - Unité : V (ou km, ou L)
- 3 mauvaises réponses plausibles :
  1. Diviser au lieu de multiplier → `K ÷ X`
  2. Additionner les deux grandeurs → `K + X`
  3. Soustraire les deux grandeurs → `K - X`
  *(Preuve de non-collision : comme `X < 1`, `K × X` et `K ÷ X` sont des entiers vérifiant `K × X < K < K ÷ X`, tandis que `K - X` et `K + X` sont des décimaux non entiers distincts. Zéro collision sur 100 % des 20 tirages.)*
- Explication : « On remplace les lettres par leurs valeurs dans la formule : {K} × {X} = {K × X}. »
- Exemple chiffré complet : Variante 1, K = 40, X = 0,5 → U = 40 × 0,5 = 20 V. Mauvais choix : 80 (40 ÷ 0,5), 40,5 (40 + 0,5), 39,5 (40 − 0,5).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (retrouver la grandeur de départ).
Si deux grandeurs vérifient $y = k \times x$ (avec $k \neq 0$), alors en divisant les deux membres par $k$, on obtient $x = \frac{y}{k}$.
Exemple : dans la loi d'Ohm $U = R \times I$, si $U = 12\text{ V}$ et $R = 30\ \Omega$, alors $I = 12 \div 30 = 0,4\text{ A}$.

**P7 · Piège** (texte)
Toutes les formules géométriques ne sont PAS des situations de proportionnalité !
Contre-exemple : la longueur d'un cercle $L = 2\pi \times r$ est proportionnelle au rayon $r$ (si $r$ double, $L$ double).
En revanche, l'aire d'un carré $A = c \times c$ n'est PAS proportionnelle au côté $c$ : si $c$ passe de 3 cm à 6 cm (il double), l'aire passe de $9\text{ cm}^2$ à $36\text{ cm}^2$ (elle est multipliée par 4).

**P8 · Je prépare mon bilan** (texte à trous)
- « Une formule du type $y = k \times x$ (avec $k$ constant non nul) traduit une situation de {{proportionnalité}} de coefficient {{$k$}}. » | mots à trouver : proportionnalité ; $k$ | distracteurs : soustraction ; $0$ ; $x$
  exemple dessous : « Ex. : $U = 50 \times I$ traduit la proportionnalité entre $U$ et $I$, de coefficient 50. »
- « La longueur $L = 2\pi r$ d'un cercle est proportionnelle à son {{rayon}}, de coefficient {{$2\pi$}}. » | mots à trouver : rayon ; $2\pi$ | distracteurs : aire ; $\pi$ ; $r$
  exemple dessous : « Ex. : pour $r = 5\text{ cm}$, $L = 10\pi\text{ cm}$ ; pour $r = 10\text{ cm}$, $L = 20\pi\text{ cm}$. »

**P9 · Bilan** (à recopier)
« Titre : Formules de proportionnalité. »
« Une formule $y = k \times x$ ($k$ constant non nul) décrit une situation de [[proportionnalité]]. »
« Exemples officiels : distance [[$d = v \times t$]], loi d'Ohm [[$U = R \times I$]], cercle [[$L = 2\pi r$]]. »
« Pour retrouver $x$ à partir de $y$, on divise : [[$x = y \div k$]]. »
« Piège : toujours vérifier la cohérence des [[unités]] avant de calculer. »

**P10 · Je vérifie** (quiz)
1) « Parmi ces formules, lesquelles traduisent une situation de proportionnalité entre la première grandeur et la variable ? » | ✔ $L = 2\pi r$ (longueur d'un cercle en fonction du rayon $r$) ; ✔ $U = 40 \times I$ (tension en fonction de l'intensité $I$) ; ✔ $d = 90 \times t$ (distance en fonction de la durée $t$) ; $A = c \times c$ (aire d'un carré en fonction du côté $c$) | « Les trois premières sont de la forme $y = k \times x$ avec $k$ constant, alors que $c \times c$ n'est pas proportionnel à $c$. »
2) « Quelle est la longueur exacte d'un cercle de rayon $7\text{ cm}$ ? » | ✔ $14\pi\text{ cm}$ ; $7\pi\text{ cm}$ ; $49\pi\text{ cm}$ ; $9\pi\text{ cm}$ | « On applique $L = 2 \times \pi \times r = 2 \times \pi \times 7 = 14\pi\text{ cm}$. »
3) « Avec la loi d'Ohm $U = R \times I$, si $U = 18\text{ V}$ et $R = 60\ \Omega$, que vaut l'intensité $I$ ? » | ✔ $0,3\text{ A}$ ; $1\,080\text{ A}$ ; $42\text{ A}$ ; $3,3\text{ A}$ | « On divise la tension par la résistance : $I = 18 \div 60 = 0,3\text{ A}$. »

---

### LEÇON p16 — Agrandissement et réduction : longueurs
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras utiliser un rapport d'agrandissement ou de réduction pour calculer les longueurs d'une figure agrandie ou réduite.
- Programme : « Résoudre des problèmes utilisant la proportionnalité (pourcentages, échelles, agrandissement réduction). » (Thème B) ; « Utiliser un rapport de réduction ou d'agrandissement (architecture, maquettes) pour calculer des longueurs, des aires, des volumes. » (Thème C) — BO n° 31 du 30 juillet 2020 (complément hors BO : Éduscol *Attendus 4e*, proportionnalité des longueurs en géométrie).
- Prérequis : p7 (coefficient de proportionnalité), p9 (échelle numérique), p12 (quatrième proportionnelle).

**P1 · Objectif** (texte)
Tu sauras calculer les longueurs d'une figure agrandie ou réduite en utilisant son rapport $k$.

**P2 · Rappel** (quiz)
1) « Si on multiplie un nombre positif par $0,5$, le résultat est : » | ✔ Plus petit que le nombre de départ ; Plus grand que le nombre de départ ; Égal au nombre de départ ; Négatif | « Multiplier un nombre positif par un nombre inférieur à 1 le rend plus petit. »
2) « Que vaut $12 \times 1,5$ ? » | ✔ 18 ; 13,5 ; 8 ; 15 | « $12 \times 1 = 12$ et $12 \times 0,5 = 6$, donc $12 + 6 = 18$. »

**P3 · Je découvre** (texte)
Dans un agrandissement ou une réduction de rapport $k > 0$, toutes les longueurs de la figure de départ sont multipliées par $k$.
- Si $k > 1$, c'est un **agrandissement**.
- Si $0 < k < 1$, c'est une **réduction**.
Exemple : on agrandit un rectangle de $4\text{ cm}$ sur $6\text{ cm}$ dans le rapport $k = 1,5$.
① Largeur agrandie : $4 \times 1,5 = 6\text{ cm}$.
② Longueur agrandie : $6 \times 1,5 = 9\text{ cm}$.
③ Les longueurs sont proportionnelles (coefficient $k = 1,5$).
[schéma : deux rectangles semblables côte à côte, le petit de 4 cm × 6 cm, flèche « × 1,5 » vers le grand de 6 cm × 9 cm]

**P4 · Pas à pas** (étapes)
« Un triangle a un côté de $12\text{ cm}$. On le réduit dans le rapport $k = 0,25$. Quelle est la nouvelle longueur de ce côté ? »
① Je vérifie que $k = 0,25 < 1$ : la nouvelle longueur doit être plus petite que $12\text{ cm}$.
② Je multiplie la longueur de départ par le rapport $k$ : $12 \times 0,25 = 3$.
③ Le côté réduit mesure $3\text{ cm}$.
[schéma : un grand triangle avec un côté marqué 12 cm, flèche « × 0,25 » vers un petit triangle semblable avec le côté correspondant marqué 3 cm]

**P5 · À toi** (exercice généré — avec support graphique dessiné)
- Support graphique affiché : deux figures semblables côte à côte (deux rectangles ou deux triangles), la figure de départ portant la longueur `{L} cm`, une flèche indiquant « Rapport $k = \{k\}$ », et la figure d'arrivée portant `?` sur le côté correspondant.
- Énoncé type :
  - Variante 1 (triangle) : « On réalise un agrandissement ou une réduction de ce triangle dans le rapport $k = \{k\}$. Le côté indiqué mesure `{L}` cm sur la figure de départ. Quelle est sa longueur sur la figure obtenue ? »
  - Variante 2 (rectangle) : « On réalise un agrandissement ou une réduction de ce rectangle dans le rapport $k = \{k\}$. Un côté mesure `{L}` cm sur la figure de départ. Quelle est sa longueur sur la figure obtenue ? »
  - Variante 3 (maquette) : « Une maquette est réalisée à partir de ce plan dans le rapport $k = \{k\}$. Un mur mesure `{L}` cm sur le dessin de départ. Quelle est sa longueur sur la figure obtenue ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - `L` ∈ {8, 12, 16, 20} (en cm)
  - `k` ∈ {0,25 ; 0,5 ; 2 ; 2,5 ; 4}
- Contraintes : 20 tirages distincts ; résultat `L × k` toujours entier (2 cm à 80 cm, réaliste) ; travaille le piège de l'addition (`L + k`) et celui du sens du rapport (`L ÷ k`).
- Réponse : `L × k`      - Unité : cm
- 3 mauvaises réponses plausibles :
  1. Piège additif (ajouter `k` au lieu de multiplier) → `L + k`
  2. Diviser par `k` au lieu de multiplier → `L ÷ k`
  3. Soustraire `k` → `L - k`
  *(Preuve de non-collision : comme `L ≥ 8` et `k ≠ 1`, les quatre valeurs `L × k`, `L + k`, `L - k` et `L ÷ k` sont toujours exactes — entières ou décimales à 1 chiffre — et strictement distinctes sur 100 % des 20 tirages.)*
- Explication : « Dans un agrandissement ou une réduction de rapport {k}, on multiplie chaque longueur par {k} : {L} × {k} = {L × k} cm. »
- Exemple chiffré complet : L = 12 cm, k = 2,5 → 12 × 2,5 = 30 cm. Mauvais choix : 14,5 (12 + 2,5), 4,8 (12 ÷ 2,5), 9,5 (12 − 2,5).

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (calcul du rapport $k$).
Si un segment de longueur initiale $L_{\text{départ}}$ devient un segment de longueur $L_{\text{arrivée}}$, alors $L_{\text{arrivée}} = k \times L_{\text{départ}}$, donc le rapport vaut $k = \frac{L_{\text{arrivée}}}{L_{\text{départ}}}$.
Exemple : un côté de $8\text{ cm}$ devient $20\text{ cm}$ ; le rapport d'agrandissement vaut $20 \div 8 = 2,5$.

**P7 · Piège** (texte)
Agrandir une figure ne consiste JAMAIS à ajouter une même longueur à chaque côté !
Contre-exemple : un rectangle de $4\text{ cm}$ sur $6\text{ cm}$ auquel on ajoute $2\text{ cm}$ à chaque côté devient un rectangle de $6\text{ cm}$ sur $8\text{ cm}$.
Les rapports des côtés sont différents : $\frac{6}{4} = 1,5$ alors que $\frac{8}{6} \neq 1,5$. La forme a été déformée : ce n'est pas un agrandissement !
[schéma : rectangle 4 × 6 comparé à un rectangle 6 × 8 barré d'une croix rouge avec la mention « 6 ÷ 4 ≠ 8 ÷ 6 »]

**P8 · Je prépare mon bilan** (texte à trous)
- « Dans un agrandissement ou une réduction de rapport $k > 0$, on {{multiplie}} toutes les longueurs par {{$k$}}. » | mots à trouver : multiplie ; $k$ | distracteurs : ajoute ; $2$ ; $0$
  exemple dessous : « Ex. : un côté de 12 cm réduit de rapport $0,25$ mesure $12 \times 0,25 = 3\text{ cm}$. »
- « Si $k > 1$, c'est un {{agrandissement}} ; si $0 < k < 1$, c'est une {{réduction}}. » | mots à trouver : agrandissement ; réduction | distracteurs : décalage ; division ; symétrie
  exemple dessous : « Ex. : $k = 1,5$ est un agrandissement ; $k = 0,25$ est une réduction. »

**P9 · Bilan** (à recopier)
« Titre : Agrandissement et réduction (longueurs). »
« Toutes les longueurs de la figure de départ sont [[multipliées]] par le rapport $k > 0$. »
« Si [[$k > 1$]], c'est un agrandissement ; si [[$0 < k < 1$]], c'est une réduction. »
« Le rapport vaut toujours [[longueur d'arrivée ÷ longueur de départ]]. »
« Ex. : un côté de 4 cm agrandi de rapport 1,5 mesure $4 \times 1,5 = [[6\text{ cm}]]$. »

**P10 · Je vérifie** (quiz)
1) « Un segment de $10\text{ cm}$ est réduit dans le rapport $k = 0,4$. Quelle est sa nouvelle longueur ? » | ✔ $4\text{ cm}$ ; $25\text{ cm}$ ; $9,6\text{ cm}$ ; $10,4\text{ cm}$ | « On multiplie la longueur par le rapport : $10 \times 0,4 = 4\text{ cm}$. »
2) « Un côté de $5\text{ cm}$ devient un côté de $15\text{ cm}$ après agrandissement. Quel est le rapport $k$ ? » | ✔ $3$ ; $10$ ; $0,33$ ; $75$ | « On calcule longueur d'arrivée ÷ longueur de départ : $15 \div 5 = 3$. »
3) « Un rapport $k = 0,8$ correspond à : » | ✔ Une réduction ; Un agrandissement ; Une figure identique ; Une déformation | « Comme $0 < 0,8 < 1$, toutes les longueurs diminuent : c'est une réduction. »
---

## Intégration (build 79) : corrections validées par le propriétaire
Leçons dans `js/2-course-prop4.js`, générateurs dans `js/2-prop4.js`. Ces fichiers font foi sur le texte ci-dessus.
- p12 : « en face de x » devient « en diagonale de x » ; la mention d'Éduscol sur le produit en croix n'est pas reprise (non retrouvée dans les attendus de 4e).
- p13 : « mortier » devient « béton » ; question à cocher reformulée.
- p15 : exercice avec cercle et calcul inverse, mauvais choix revus, débits réalistes ; page « Les grandeurs quotients » ajoutée.
- p12 et p14 : une question à plusieurs bonnes réponses dans « Je vérifie ».
- Énoncés, choix et explications raccourcis pour tenir à 360 × 740 ; écriture LaTeX remplacée par du texte.
