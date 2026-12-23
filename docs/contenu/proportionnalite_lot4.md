# Chapitre : La proportionnalité — Lot 4 (Niveau 3e : p17 à p19 + Synthèse complète)

---

### LEÇON p17 — Modéliser la proportionnalité par une fonction linéaire
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras traduire une situation de proportionnalité (y compris une évolution en pourcentage) par une fonction linéaire $f(x) = ax$ et calculer une image ou un antécédent.
- Programme : « Modéliser une situation de proportionnalité à l’aide d’une fonction linéaire. » ; « Déterminer, à partir d’un mode de représentation, l’image ou un antécédent d’un nombre par une fonction. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Comprendre et utiliser la notion de fonction*).
- Prérequis : p7 (coefficient de proportionnalité), p15 (formules de proportionnalité), équations $ax = b$, chapitre *Les pourcentages* (coefficient multiplicateur).

**P1 · Objectif** (texte)
Tu sauras traduire une situation de proportionnalité par une fonction linéaire $f(x) = ax$, puis calculer une image ou un antécédent.

**P2 · Rappel** (quiz)
1) « Augmenter un prix de 15 % revient à le multiplier par : » | ✔ $1,15$ ; $0,15$ ; $0,85$ ; $15$ | « Le coefficient multiplicateur d'une hausse de 15 % est $1 + \frac{15}{100} = 1,15$. »
2) « Résous l'équation $4x = 36$. » | ✔ $x = 9$ ; $x = 32$ ; $x = 40$ ; $x = 144$ | « On divise 36 par 4 : $36 \div 4 = 9$. »

**P3 · Je découvre** (texte)
Une fonction linéaire est une fonction de la forme $f(x) = ax$ (où $a$ est un nombre fixé, appelé coefficient). Elle modélise toute situation de proportionnalité de coefficient $a$.
Exemple : un drone se déplace à la vitesse constante de $5\text{ m/s}$. On note $x$ la durée en secondes.
① La distance parcourue est modélisée par la fonction linéaire $d(x) = 5x$.
② **Image de 8 :** on remplace $x$ par 8 : $d(8) = 5 \times 8 = 40$. En 8 s, le drone parcourt 40 m.
③ **Antécédent de 65 :** on résout $5x = 65$, soit $x = 65 \div 5 = 13$. Pour parcourir 65 m, il faut 13 s.
[schéma : boîte fonctionnelle « $x$ (durée en s) → [ $\times 5$ ] → $d(x) = 5x$ (distance en m) », avec flèche aller pour l'image et flèche retour « $\div 5$ » pour l'antécédent]

**P4 · Pas à pas** (étapes)
« Un magasin applique une réduction de 20 % sur tous ses articles. On note $x$ le prix initial (en €) et $p(x)$ le prix soldé. »
① Diminuer de 20 % revient à multiplier par $1 - \frac{20}{100} = 0,8$.
② La situation est modélisée par la fonction linéaire $p(x) = 0,8x$.
③ Image de 45 : $p(45) = 0,8 \times 45 = 36$. Un article à 45 € coûte 36 € après réduction.
④ Antécédent de 24 : $0,8x = 24$, donc $x = 24 \div 0,8 = 30$. Un article payé 24 € coûtait 30 € avant réduction.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (image, contexte concret) : « Une situation de proportionnalité est modélisée par la fonction linéaire $f(x) = \{a\}x$. Quelle est l'image de $\{x_0\}$ par $f$ ? »
  - Variante 2 (antécédent, contexte concret) : « Un robinet à débit constant verse $\{a\}\text{ L}$ par minute, ce qui se modélise par $V(x) = \{a\}x$. Quel est l'antécédent de $\{y_0\}$ par $V$ ? »
  - Variante 3 (antécédent, pourcentage) : « Après une baisse de 20 %, le prix est modélisé par $p(x) = 0,8x$. Quel était le prix initial (l'antécédent) d'un article vendu $\{0,8 \times x_0\}$ € ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Variantes 1 et 2 : `a` ∈ {3, 4, 5, 6, 8} ; `x_0` ∈ {4, 5, 6, 7, 9, 11} avec `x_0 ≠ a` (`y_0 = a × x_0`)
  - Variante 3 : `x_0` ∈ {20, 25, 30, 35, 40, 45, 50, 60, 75, 80}
- Contraintes : 30 tirages distincts en Variantes 1–2 + 10 en Variante 3 ; résultats toujours entiers et réalistes.
- Réponse : `a × x_0` (Variante 1) ou `x_0` (Variantes 2 et 3)      - Unité : aucune (ou min, ou €)
- 3 mauvaises réponses plausibles :
  - Variante 1 (image) :
    1. Additionner `a` et `x_0` → `a + x_0`
    2. Erreur d'une unité sur `x_0` → `a × (x_0 + 1)`
    3. Soustraire `a` à `a × x_0` → `a × (x_0 - 1)`
    *(Preuve de non-collision : comme `a ≥ 3` et `x_0 ≥ 4`, on a `a + x_0 < a × (x_0 - 1) < a × x_0 < a × (x_0 + 1)` dès que `a(x_0 - 2) > x_0`, vrai pour tous les couples sauf `(3, 4)` où `3 + 4 = 7 ≠ 9 = 3 × 3`. Zéro collision.)*
  - Variante 2 (antécédent de `y_0`) :
    1. Confondre antécédent et image (multiplier `y_0` par `a`) → `y_0 × a`
    2. Soustraire `a` à `y_0` → `y_0 - a`
    3. Additionner `a` à `y_0` → `y_0 + a`
    *(Preuve de non-collision : `x_0 < y_0 - a < y_0 + a < y_0 × a` car `y_0 - a - x_0 = (a - 1)x_0 - a ≥ 2 × 4 - 3 = 5 > 0`. Zéro collision.)*
  - Variante 3 (antécédent pour `0,8x`) :
    1. Multiplier par `0,8` au lieu de diviser → `0,64 × x_0`
    2. Ajouter 20 € → `0,8 × x_0 + 20`
    3. Multiplier par `1,2` (erreur classique « +20 % annule −20 % ») → `0,96 × x_0`
    *(Preuve de non-collision : `0,64 x_0 < 0,96 x_0 < x_0` ; et `0,8 x_0 + 20 ≠ x_0` sauf si `x_0 = 100`, exclu de l'ensemble. Zéro collision.)*
- Explication : « L'image de $x$ se calcule en multipliant par le coefficient $a$ ; l'antécédent de $y$ se calcule en divisant $y$ par $a$ ($a \neq 0$). »
- Exemple chiffré complet : Variante 2, a = 6, x_0 = 7 → y_0 = 42. Antécédent de 42 : 42 ÷ 6 = 7. Mauvais choix : 252 (42 × 6), 36 (42 − 6), 48 (42 + 6).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (lien entre fonction linéaire et proportionnalité).
Soit $f(x) = ax$ avec $a \neq 0$.
Pour tout nombre $x$, on obtient $f(x)$ en multipliant $x$ par le même nombre non nul $a$ : les valeurs de $f(x)$ sont donc proportionnelles à celles de $x$.
Pour trouver l'antécédent d'un nombre $y$, on résout $ax = y$, ce qui donne l'unique solution $x = \frac{y}{a}$ (car $a \neq 0$).

**P7 · Piège** (texte)
Ne confonds pas **image** et **antécédent** !
Contre-exemple : pour $f(x) = 4x$, calculer l'**image** de 12 donne $f(12) = 4 \times 12 = 48$.
Calculer l'**antécédent** de 12 consiste à chercher $x$ tel que $4x = 12$, ce qui donne $x = 12 \div 4 = 3$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Une fonction linéaire s'écrit $f(x) = ax$ et modélise une situation de {{proportionnalité}} de coefficient {{$a$}}. » | mots à trouver : proportionnalité ; $a$ | distracteurs : soustraction ; $x$ ; $0$
  exemple dessous : « Ex. : une vitesse de $5\text{ m/s}$ se modélise par $d(x) = 5x$. »
- « Pour calculer l'{{image}} de $x$, on multiplie $x$ par $a$ ; pour calculer l'{{antécédent}} de $y$, on divise $y$ par $a$ ($a \neq 0$). » | mots à trouver : image ; antécédent | distracteurs : opposé ; quotient ; inverse
  exemple dessous : « Ex. : pour $f(x) = 4x$, l'image de 12 est 48 et l'antécédent de 12 est 3. »

**P9 · Bilan** (à recopier)
« Titre : Fonction linéaire et proportionnalité. »
« Une fonction linéaire [[$f(x) = ax$]] modélise une situation de [[proportionnalité]] de coefficient $a$. »
« Une hausse de $t\,\%$ se modélise par $a = 1 + \frac{t}{100}$ ; une baisse de $t\,\%$ par $a = 1 - \frac{t}{100}$. »
« [[Image]] de $x$ : on calcule $a \times x$. »
« [[Antécédent]] de $y$ : on résout $ax = y$, soit $x = y \div a$ (avec $a \neq 0$). »
« Ex. : pour $f(x) = 5x$, l'image de 8 est [[40]] et l'antécédent de 65 est [[13]]. »

**P10 · Je vérifie** (quiz)
1) « Parmi ces fonctions, lesquelles sont des fonctions linéaires ? » | ✔ $f(x) = 7x$ ; ✔ $g(x) = -2,5x$ ; ✔ $h(x) = \frac{x}{3}$ ; $k(x) = 3x + 4$ | « Les trois premières sont de la forme $ax$ (avec $a = 7$, $a = -2,5$ et $a = \frac{1}{3}$), alors que $k(x) = 3x + 4$ ajoute 4. »
2) « Soit $f(x) = 6x$. Quel est l'antécédent de 42 par $f$ ? » | ✔ 7 ; 252 ; 36 ; 48 | « On résout $6x = 42$, donc $x = 42 \div 6 = 7$. »
3) « Un prix augmente de 10 %. Quelle fonction linéaire modélise le nouveau prix $p(x)$ en fonction du prix initial $x$ ? » | ✔ $p(x) = 1,1x$ ; $p(x) = 0,1x$ ; $p(x) = 0,9x$ ; $p(x) = x + 10$ | « Augmenter de 10 % revient à multiplier par $1 + 0,10 = 1,1$. »

---

### LEÇON p18 — Déterminer une fonction linéaire (calcul et graphique)
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras retrouver le coefficient $a$ d'une fonction linéaire à partir d'un nombre non nul et de son image ou par lecture sur sa droite représentative.
- Programme : « Représenter graphiquement une fonction linéaire, une fonction affine. » ; « Modéliser une situation de proportionnalité à l’aide d’une fonction linéaire. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème B, *Comprendre et utiliser la notion de fonction*). *(Complément facultatif, non évalué : lien graphique avec le théorème de Thalès, issu du BO 2026 applicable en 3e en 2028.)*
- Prérequis : p11 (graphique et proportionnalité), p17 (fonction linéaire).

**P1 · Objectif** (texte)
Tu sauras retrouver l'expression $f(x) = ax$ d'une fonction linéaire à partir d'un calcul ou de sa représentation graphique.

**P2 · Rappel** (quiz)
1) « La représentation graphique d'une fonction linéaire est toujours : » | ✔ Une droite passant par l'origine O(0 ; 0) ; Une courbe passant par O(0 ; 0) ; Une droite horizontale ne passant pas par O ; Un cercle centré en O | « Une fonction linéaire traduit une proportionnalité : sa droite passe toujours par l'origine. »
2) « Que vaut le quotient $(-12) \div 4$ ? » | ✔ $-3$ ; $3$ ; $-8$ ; $-48$ | « Le quotient d'un nombre négatif par un nombre positif est négatif : $(-12) \div 4 = -3$. »

**P3 · Je découvre** (texte)
Pour retrouver le coefficient $a$ d'une fonction linéaire $f$, il suffit de connaître l'image d'un seul nombre non nul $x$ : $a = \frac{f(x)}{x}$.
Exemple (par le calcul) : $f$ est une fonction linéaire telle que $f(4) = 10$. Quelle est son expression ?
① Comme $f(x) = ax$, on a $a \times 4 = 10$.
② Je divise par 4 : $a = 10 \div 4 = 2,5$.
③ L'expression de la fonction est $f(x) = 2,5x$.
[schéma : flèche « $4 \xrightarrow{\times a} 10$ » et calcul encadré « $a = 10 \div 4 = 2,5$ »]

**P4 · Pas à pas** (étapes)
« Sur un graphique, la droite représentant une fonction linéaire $g$ passe par l'origine O(0 ; 0) et par le point $A(3 ; -6)$. Détermine l'expression de $g$. »
① Je lis les coordonnées du point $A$ sur la droite : abscisse $x = 3$ et ordonnée $g(3) = -6$.
② Je calcule le coefficient $a = \frac{g(3)}{3} = \frac{-6}{3} = -2$.
③ L'expression de la fonction linéaire est $g(x) = -2x$.
[schéma : repère orthogonal gradué de $-4$ à $4$ en abscisse et de $-8$ à $8$ en ordonnée, droite passant par O(0 ; 0) et le point $A(3 ; -6)$ mis en évidence avec des pointillés vers 3 et $-6$]

**P5 · À toi** (exercice généré — avec support graphique dessiné)
- Support graphique affiché : un repère orthogonal gradué avec une droite passant par l'origine O(0 ; 0) et un point $A(x_A ; y_A)$ clairement marqué à une intersection exacte du quadrillage (avec ses pointillés vers les axes).
- Énoncé type : « La droite ci-dessus représente une fonction linéaire $f(x) = ax$. Elle passe par le point $A(\{x_A\} ; \{y_A\})$. Quelle est la valeur du coefficient $a$ ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - `x_A` ∈ {2, 3, 4, 5}
  - `a` ∈ {$-4$, $-3$, $-2$, $2$, $3$, $4$} (`y_A = a × x_A`)
- Contraintes : 24 configurations graphiques distinctes ; coordonnées entières exactes et lisibles sur smartphone (`-20 ≤ y_A ≤ 20`) ; travaille le signe de $a$ et le piège d'inversion $x_A / y_A$.
- Réponse : `a` (`y_A ÷ x_A`)      - Unité : aucune
- 3 mauvaises réponses plausibles :
  1. Erreur de signe → `-a`
  2. Répondre l'ordonnée `y_A` sans diviser par `x_A` → `y_A`
  3. Soustraire `x_A` à `y_A` (si `a > 0`) ou ajouter `x_A` à `y_A` (si `a < 0`) → `y_A - x_A` (si `a > 0`) ou `y_A + x_A` (si `a < 0`)
  *(Preuve de non-collision : pour `a ≥ 2` et `x_A ≥ 2`, on a `y_A - x_A = (a - 1)x_A`. Si `a = 2` et `x_A = 2`, `y_A - x_A = 2 = a` : pour éviter cette unique collision, on remplace le choix 3 par `a + 1` lorsque `(a, x_A) = (2, 2)` et par `a - 1` lorsque `(a, x_A) = (-2, 2)`. Sur tous les autres tirages, `|y_A - x_A| ≥ 3 ≠ |a|` et `< |y_A|`. Zéro collision sur 100 % des 24 tirages.)*
- Explication : « Le coefficient d'une fonction linéaire vaut $a = \frac{y_A}{x_A} = \frac{\{y_A\}}{\{x_A\}} = \{a\}$. »
- Exemple chiffré complet : $x_A = 3$, $a = -2 \implies y_A = -6$. Coefficient : $(-6) \div 3 = -2$. Mauvais choix : $2$, $-6$, $-3$ (`-6 + 3`).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (calcul du coefficient $a$).
Si $f(x) = ax$ et si on connaît un nombre $x \neq 0$ et son image $f(x)$, alors en divisant les deux membres de $ax = f(x)$ par $x$ (non nul), on obtient $a = \frac{f(x)}{x}$.
*(Complément facultatif, non évalué : sur le graphique, le théorème de Thalès permet de justifier que pour tout point $M(x ; ax)$ de la droite, le rapport $\frac{y}{x}$ reste constant et égal à $a$.)*

**P7 · Piège** (texte)
Attention à ne pas inverser l'abscisse et l'ordonnée dans le quotient !
Contre-exemple : si la droite passe par $A(2 ; 6)$, on a $f(2) = 6$, donc $a = \frac{6}{2} = 3$ (ordonnée divisée par abscisse).
Calculer $\frac{2}{6}$ est FAUX : la fonction $f(x) = 3x$ vérifie bien $3 \times 2 = 6$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour retrouver le coefficient $a$ d'une fonction linéaire, on divise l'{{image}} $f(x)$ par le nombre non nul {{$x$}}. » | mots à trouver : image ; $x$ | distracteurs : abscisse ; $0$ ; $1$
  exemple dessous : « Ex. : si $f(4) = 10$, alors $a = 10 \div 4 = 2,5$. »
- « Sur un graphique, la droite passe par l'origine et par un point $A(x_A ; y_A)$ : le coefficient vaut {{$y_A \div x_A$}}. » | mots à trouver : $y_A \div x_A$ | distracteurs : $x_A \div y_A$ ; $y_A - x_A$ ; $x_A \times y_A$
  exemple dessous : « Ex. : si la droite passe par $A(3 ; -6)$, alors $a = (-6) \div 3 = -2$. »

**P9 · Bilan** (à recopier)
« Titre : Déterminer une fonction linéaire. »
« La représentation graphique de $f(x) = ax$ est une [[droite]] passant par l'[[origine]] O(0 ; 0). »
« Pour calculer $a$, il suffit d'un seul nombre non nul $x$ et de son image : [[$a = f(x) \div x$]]. »
« Sur un graphique avec un point $A(x_A ; y_A)$ ($x_A \neq 0$), on calcule [[$a = y_A \div x_A$]]. »
« Ex. : si la droite passe par $A(3 ; -6)$, alors $a = (-6) \div 3 = [[-2]]$, donc $f(x) = [[-2x]]$. »

**P10 · Je vérifie** (quiz)
1) « $f$ est une fonction linéaire telle que $f(5) = 15$. Quelle est l'expression de $f(x)$ ? » | ✔ $f(x) = 3x$ ; $f(x) = 10x$ ; $f(x) = 75x$ ; $f(x) = \frac{1}{3}x$ | « On calcule $a = 15 \div 5 = 3$, donc $f(x) = 3x$. »
2) « La droite d'une fonction linéaire passe par O(0 ; 0) et par $B(4 ; -12)$. Quel est son coefficient $a$ ? » | ✔ $-3$ ; $3$ ; $-8$ ; $-48$ | « On divise l'ordonnée par l'abscisse : $(-12) \div 4 = -3$. »
3) « Parmi ces points, lesquels appartiennent à la droite représentant $f(x) = -2x$ ? » | ✔ $(0 ; 0)$ ; ✔ $(3 ; -6)$ ; ✔ $(-2 ; 4)$ ; $(4 ; -2)$ | « On vérifie $y = -2x$ : $-2 \times 0 = 0$, $-2 \times 3 = -6$ et $-2 \times (-2) = 4$, alors que $-2 \times 4 = -8 \neq -2$. »

---

### LEÇON p19 — Grandeurs quotients et conversions (type DNB)
- Niveau : 3e      - Facultative : non
- Objectif : Tu sauras résoudre un problème de vitesse ou de débit mêlant proportionnalité et changement d'unités ($\text{km/h} \leftrightarrow \text{m/s}$, $\text{m}^3/\text{s} \leftrightarrow \text{L/min}$).
- Programme : « Mener des calculs impliquant des grandeurs mesurables, notamment des grandeurs composées, exprimer les résultats dans les unités adaptées. » ; « Vérifier la cohérence des résultats du point de vue des unités. » ; « Effectuer des conversions d’unités. » — BO n° 31 du 30 juillet 2020 (Cycle 4, Thème C, *Grandeurs et mesures*).
- Prérequis : p10 (vitesse moyenne), p15 (formules de proportionnalité), conversions de longueurs, volumes et durées.

**P1 · Objectif** (texte)
Tu sauras convertir une vitesse ($\text{km/h} \leftrightarrow \text{m/s}$) ou un débit et résoudre un problème à étapes type Brevet.

**P2 · Rappel** (quiz)
1) « Combien de secondes y a-t-il dans 1 heure ? » | ✔ $3\,600\text{ s}$ ; $60\text{ s}$ ; $600\text{ s}$ ; $360\text{ s}$ | « 1 heure vaut 60 minutes et 1 minute vaut 60 secondes : $60 \times 60 = 3\,600\text{ s}$. »
2) « Combien de litres contient $1\text{ m}^3$ ? » | ✔ $1\,000\text{ L}$ ; $100\text{ L}$ ; $10\text{ L}$ ; $10\,000\text{ L}$ | « On a $1\text{ m}^3 = 1\,000\text{ dm}^3 = 1\,000\text{ L}$. »

**P3 · Je découvre** (texte)
Exemple : un guépard court à $72\text{ km/h}$. Quelle est sa vitesse en $\text{m/s}$ ?
① J'exprime la distance en mètres : $72\text{ km} = 72\,000\text{ m}$.
② J'exprime la durée en secondes : $1\text{ h} = 3\,600\text{ s}$.
③ Je divise la distance par la durée : $72\,000 \div 3\,600 = 20$. Sa vitesse est de $20\text{ m/s}$.
💡 Astuce : pour passer de $\text{km/h}$ à $\text{m/s}$, on divise directement par $3,6$ ($72 \div 3,6 = 20$).
[schéma : double flèche de conversion « $\text{km/h} \xrightarrow{\div 3,6} \text{m/s}$ » et flèche retour « $\text{m/s} \xrightarrow{\times 3,6} \text{km/h}$ »]

**P4 · Pas à pas** (étapes)
« Une pompe a un débit constant de $15\text{ L/min}$. Combien de temps (en minutes) faut-il pour remplir un bassin de $0,9\text{ m}^3$ ? »
① Je convertis le volume en litres : $0,9\text{ m}^3 = 0,9 \times 1\,000 = 900\text{ L}$.
② Les unités correspondent maintenant (L et L/min). Je divise le volume par le débit : $900 \div 15 = 60$.
③ Il faut $60\text{ min}$, soit $1\text{ h}$, pour remplir le bassin.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 ($\text{km/h} \to \text{m/s}$) : « Un véhicule roule à la vitesse constante de $\{3,6 \times v\}\text{ km/h}$. Quelle est sa vitesse en $\text{m/s}$ ? »
  - Variante 2 ($\text{m/s} \to \text{km/h}$) : « Un vent souffle à la vitesse constante de $\{v\}\text{ m/s}$. Quelle est sa vitesse en $\text{km/h}$ ? »
  - Variante 3 (débit, type DNB) : « Une pompe a un débit constant de $\{D\}\text{ L/min}$. Quel volume (en $\text{m}^3$) verse-t-elle en $\{t\}$ minutes ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Variantes 1 et 2 : `v` ∈ {5, 10, 15, 20, 25, 30, 35} (vitesses en km/h : 18 à 126 km/h, réalistes)
  - Variante 3 : `D` ∈ {20, 25, 40, 50} (L/min) ; `t` ∈ {50, 100, 120, 200} (min) avec `D × t` multiple de `1 000` (résultat entier en $\text{m}^3$ entre 1 et 10 $\text{m}^3$)
- Contraintes : 14 tirages en Variantes 1–2 + 12 tirages en Variante 3 = 26 tirages distincts ; tous les résultats sont entiers et réalistes.
- Réponse : `v` (Var. 1), `3,6 × v` (Var. 2), `(D × t) ÷ 1 000` (Var. 3)      - Unité : m/s (Var. 1), km/h (Var. 2), m³ (Var. 3)
- 3 mauvaises réponses plausibles :
  - Variante 1 : `3,6 × v × 10` (erreur de virgule), `3,6 × v ÷ 60` (diviser par 60 au lieu de 3,6), `v × 10` (erreur d'un facteur 10)
  - Variante 2 : `v × 60` (multiplier par 60), `v × 36` (erreur de virgule sur 3,6), `v ÷ 3,6` (inverser le sens — pour éviter une valeur non entière, remplacer par `v + 36` qui est entier et toujours ≠ `3,6 × v` car `v ≠ 13,85`)
  - Variante 3 : `D × t` (oublier la conversion L → m³), `(D × t) ÷ 100` (diviser par 100), `(D × t) ÷ 10` (diviser par 10)
  *(Preuve de non-collision : en Variante 3, avec `R = (D × t) ÷ 1 000`, les quatre choix valent `R < 10 R < 100 R < 1 000 R`. En Variante 1, `0,06 v < v < 10 v < 36 v`. En Variante 2, `3,6 v`, `v + 36`, `36 v`, `60 v` sont strictement distincts pour tout `v ∈ {5, …, 35}`. Zéro collision.)*
- Explication :
  - Var. 1 : « On divise par 3,6 (car $1\text{ km} = 1\,000\text{ m}$ et $1\text{ h} = 3\,600\text{ s}$) : $\{3,6 \times v\} \div 3,6 = \{v\}\text{ m/s}$. »
  - Var. 2 : « On multiplie par 3,6 : $\{v\} \times 3,6 = \{3,6 \times v\}\text{ km/h}$. »
  - Var. 3 : « En $\{t\}$ min, la pompe verse $\{D\} \times \{t\} = \{D \times t\}\text{ L}$, soit $\{(D \times t) \div 1\,000\}\text{ m}^3$. »
- Exemple chiffré complet : Variante 1, v = 25 → 90 km/h ÷ 3,6 = 25 m/s. Mauvais choix : 900, 1,5 (90 ÷ 60), 250.

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (facteur 3,6 entre $\text{km/h}$ et $\text{m/s}$).
Une vitesse de $1\text{ m/s}$ signifie $1\text{ m}$ parcouru en $1\text{ s}$.
En $1\text{ h}$ ($3\,600\text{ s}$), on parcourt $3\,600\text{ m}$, soit $3,6\text{ km}$.
Donc $1\text{ m/s} = 3,6\text{ km/h}$ : pour passer de $\text{m/s}$ à $\text{km/h}$, on multiplie par $3,6$ ; dans l'autre sens, on divise par $3,6$.

**P7 · Piège** (texte)
Ne mélange jamais deux unités incompatibles dans un même calcul !
Contre-exemple : une voiture roule à $90\text{ km/h}$ pendant $20\text{ min}$.
Calculer $90 \times 20 = 1\,800\text{ km}$ est FAUX : la vitesse est en $\text{km/h}$, donc la durée doit être en heures ($20\text{ min} = \frac{1}{3}\text{ h}$), ce qui donne $90 \times \frac{1}{3} = 30\text{ km}$.

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour convertir une vitesse de $\text{m/s}$ en $\text{km/h}$, on {{multiplie}} par {{$3,6$}}. » | mots à trouver : multiplie ; $3,6$ | distracteurs : divise ; $60$ ; $1\,000$
  exemple dessous : « Ex. : $20\text{ m/s} = 20 \times 3,6 = 72\text{ km/h}$. »
- « Pour convertir un volume de litres en $\text{m}^3$, on {{divise}} par {{$1\,000$}}. » | mots à trouver : divise ; $1\,000$ | distracteurs : multiplie ; $100$ ; $3,6$
  exemple dessous : « Ex. : $2\,500\text{ L} = 2\,500 \div 1\,000 = 2,5\text{ m}^3$. »

**P9 · Bilan** (à recopier)
« Titre : Grandeurs quotients et conversions. »
« Avant tout calcul, on vérifie que toutes les [[unités]] sont cohérentes. »
« Repères indispensables : $1\text{ h} = [[3\,600\text{ s}]]$ et $1\text{ m}^3 = [[1\,000\text{ L}]]$. »
« Vitesses : de $\text{m/s}$ à $\text{km/h}$, on [[multiplie]] par $3,6$ ; de $\text{km/h}$ à $\text{m/s}$, on [[divise]] par $3,6$. »
« Ex. : $72\text{ km/h} = 72 \div 3,6 = [[20\text{ m/s}]]$. »

**P10 · Je vérifie** (quiz)
1) « Convertis $54\text{ km/h}$ en $\text{m/s}$. » | ✔ $15\text{ m/s}$ ; $194,4\text{ m/s}$ ; $0,9\text{ m/s}$ ; $150\text{ m/s}$ | « On divise par $3,6$ : $54 \div 3,6 = 15\text{ m/s}$. »
2) « Un coureur atteint $10\text{ m/s}$. Quelle est sa vitesse en $\text{km/h}$ ? » | ✔ $36\text{ km/h}$ ; $600\text{ km/h}$ ; $3,6\text{ km/h}$ ; $100\text{ km/h}$ | « On multiplie par $3,6$ : $10 \times 3,6 = 36\text{ km/h}$. »
3) « Une fuite perd $5\text{ L/h}$. Quel volume (en $\text{m}^3$) est perdu en $200\text{ h}$ ? » | ✔ $1\text{ m}^3$ ; $1\,000\text{ m}^3$ ; $10\text{ m}^3$ ; $0,1\text{ m}^3$ | « En 200 h, la fuite perd $5 \times 200 = 1\,000\text{ L}$, soit $1\text{ m}^3$. »

---

## 4. Fiche mémo du chapitre (paginée par niveau)

*Chaque ligne n'est affichée à l'élève que lorsqu'il a terminé la leçon correspondante.*

### Page 1 — Niveau 6e (`p1` à `p6`)
- **p1 · Reconnaître** : Deux grandeurs sont proportionnelles si on multiplie les mesures de l'une par un même nombre non nul pour obtenir celles de l'autre.
- **p2 · Linéarité multiplicative** : Si on multiplie ou divise une grandeur par un nombre non nul, on fait la même opération sur l'autre.
- **p3 · Linéarité additive** : Si on additionne ou soustrait deux valeurs d'une grandeur, on fait de même sur les valeurs correspondantes.
- **p4 · Retour à l'unité** : On calcule d'abord la valeur pour 1 unité en divisant, puis on multiplie par la quantité cherchée.
- **p5 · Tableau** : Chaque ligne porte le nom de la grandeur et son unité ; on choisit la méthode la plus simple pour compléter une colonne.
- **p6 · Échelle graphique** : Sur un plan ou une carte, les longueurs dessinées sont proportionnelles aux longueurs réelles indiquées sur la barre d'échelle.

### Page 2 — Niveau 5e (`p7` à `p11`)
- **p7 · Coefficient** : Le coefficient de proportionnalité est le nombre par lequel on multiplie une grandeur pour obtenir l'autre ; dans l'autre sens, on divise.
- **p8 · Tableau et quotients** : Un tableau traduit une proportionnalité si et seulement si tous les quotients d'une ligne par l'autre sont égaux.
- **p9 · Échelle numérique** : Une échelle comme $1/500$ compare le plan et la réalité dans la même unité : $1\text{ cm}$ représente $500\text{ cm}$, soit $5\text{ m}$.
- **p10 · Vitesse moyenne** : À vitesse constante, la vitesse est le quotient de la distance par la durée ; la distance est le produit de la vitesse par la durée.
- **p11 · Graphique** : Une situation de proportionnalité se représente par une droite (ou des points alignés) passant par l'origine $O(0 ; 0)$.

### Page 3 — Niveau 4e (`p12` à `p16`)
- **p12 · Produit en croix** : Dans un tableau de proportionnalité à 4 cases, on multiplie les deux nombres connus en diagonale puis on divise par le troisième.
- **p13 · Ratio** : Deux nombres $a$ et $b$ sont dans le ratio $2 : 3$ si $\frac{a}{2} = \frac{b}{3}$ ; l'ordre des nombres doit toujours être respecté.
- **p14 · Partage proportionnel** : Pour partager un total selon un ratio, on additionne les parts, on calcule la valeur d'une part, puis on multiplie.
- **p15 · Formules** : Toute formule du type $y = k \times x$ ($k$ constant non nul) décrit une proportionnalité ($d = v \times t$, $U = R \times I$, $L = 2\pi r$).
- **p16 · Agrandissement-réduction** : Toutes les longueurs sont multipliées par le rapport $k > 0$ (agrandissement si $k > 1$, réduction si $0 < k < 1$).

### Page 4 — Niveau 3e (`p17` à `p19`)
- **p17 · Fonction linéaire** : Une fonction linéaire $f(x) = ax$ modélise la proportionnalité ; l'image de $x$ vaut $ax$ et l'antécédent de $y$ vaut $y \div a$ ($a \neq 0$).
- **p18 · Déterminer $a$** : Le coefficient d'une fonction linéaire vaut $a = f(x) \div x$ (avec $x \neq 0$), soit l'ordonnée divisée par l'abscisse d'un point de sa droite.
- **p19 · Conversions** : Pour passer de $\text{m/s}$ à $\text{km/h}$, on multiplie par $3,6$ ; dans l'autre sens, on divise par $3,6$ ; et $1\text{ m}^3 = 1\,000\text{ L}$.

---

## 5. Évaluation de fin de chapitre (10 modèles générateurs — filtrage cumulatif)

*Règle de filtrage : un élève de 6e reçoit les modèles 6e (M1–M3) ; un 5e reçoit M1–M5 ; un 4e reçoit M1–M8 ; un 3e reçoit les 10 modèles M1–M10. Toutes les questions ont une réponse unique.*

### M1 — Niveau 6e (couvre `p1`, `p2`) · Linéarité multiplicative
- Énoncé : « Dans une boulangerie, {A} pains identiques coûtent {P} €. Combien coûtent {K × A} pains ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `A` ∈ {3, 4, 5, 6} ; `P` ∈ {7, 8, 9, 11, 13} ; `K` ∈ {2, 3, 4} (60 tirages)
- Réponse : `P × K` € | Mauvais choix : `P + K`, `P + (K - 1) × A`, `P × (K + 1)` (zéro collision)

### M2 — Niveau 6e (couvre `p4`, `p5`) · Retour à l'unité dans un tableau
- Énoncé : « Dans un tableau de proportionnalité, {A} kg de poires coûtent {u × A} €. Combien coûtent {B} kg ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `(A, B)` ∈ {(3, 5), (3, 7), (4, 7), (5, 8), (6, 7)} ; `u` ∈ {2, 3, 4, 5} (20 tirages)
- Réponse : `u × B` € | Mauvais choix : `u`, `u × A + (B - A)`, `u × (B + 1)` (zéro collision)

### M3 — Niveau 6e (couvre `p6`) · Échelle graphique
- Énoncé : « Sur une carte, une barre d'échelle de 2 cm représente {2 × E} km en réalité. Quelle distance réelle représentent {L} cm sur cette carte ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `E` ∈ {5, 10, 15, 20, 25} ; `L` ∈ {3, 5, 7, 9} (20 tirages)
- Réponse : `L × E` km | Mauvais choix : `2 × L × E` (oublier de diviser par 2 cm), `L + 2 × E`, `E` (zéro collision)

### M4 — Niveau 5e (couvre `p7`, `p8`, `p10`) · Coefficient et vitesse moyenne
- Énoncé : « Un train roule à vitesse constante et parcourt {v × t} km en {t} h. Quelle est sa vitesse moyenne en km/h ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `v` ∈ {80, 90, 110, 120, 140, 150, 160} ; `t` ∈ {2, 3, 4} (21 tirages)
- Réponse : `v` km/h | Mauvais choix : `v × t × t`, `v × t - t`, `v × t + t` (zéro collision)

### M5 — Niveau 5e (couvre `p9`, `p11`) · Reconnaissance graphique
- Support graphique affiché : repère orthogonal avec droite passant par O, droite ne passant pas par O, ou courbe passant par O.
- Énoncé : « Ce graphique représente-t-il une situation de proportionnalité ? »
- Format : QCM 4 choix avec justification (24 tirages distincts, identique au principe de `p11`)
- Réponse : selon le cas tiré (« Oui, droite passant par O » / « Non, ne passe pas par O » / « Non, pas une droite »)

### M6 — Niveau 4e (couvre `p12`) · Quatrième proportionnelle (produit en croix)
- Énoncé : « Complète ce tableau de proportionnalité : {A} m coûtent {B} € ; combien coûtent {C} m ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `A = 4` (`B` ∈ {6, 10, 14}, `C` ∈ {6, 10, 14} avec `B ≠ C`), `A = 6` (`B` ∈ {9, 15, 21}, `C` ∈ {4, 8, 10}), `A = 8` (`B` ∈ {12, 20, 28}, `C` ∈ {6, 10, 14}) (24 tirages)
- Réponse : `(B × C) ÷ A` € | Mauvais choix : `B + C - A`, `B × C`, `(B × C) ÷ 2` (zéro collision)

### M7 — Niveau 4e (couvre `p13`, `p14`) · Partage selon un ratio
- Énoncé : « On partage {(a + b) × u} € entre deux associations selon le ratio {a} : {b}. Quelle somme reçoit la seconde association ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `(a, b)` ∈ {(2, 3), (2, 5), (3, 4), (3, 5), (4, 5)} ; `u` ∈ {10, 15, 20, 25} (20 tirages)
- Réponse : `b × u` € | Mauvais choix : `a × u`, `u`, `(a + b - 1) × u` (zéro collision)

### M8 — Niveau 4e (couvre `p15`, `p16`) · Agrandissement-réduction (longueurs)
- Support graphique affiché : deux figures semblables avec longueur initiale `{L}` cm et rapport `k`.
- Énoncé : « On applique un agrandissement ou une réduction de rapport $k = \{k\}$ à cette figure. Quelle est la nouvelle longueur du côté de $\{L\}\text{ cm}$ ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `L` ∈ {8, 12, 16, 20} ; `k` ∈ {0,25 ; 0,5 ; 2 ; 2,5 ; 4} (20 tirages)
- Réponse : `L × k` cm | Mauvais choix : `L + k`, `L ÷ k`, `L - k` (zéro collision)

### M9 — Niveau 3e (couvre `p17`, `p18`) · Fonction linéaire (coefficient graphique)
- Support graphique affiché : droite passant par O(0 ; 0) et le point $A(x_A ; y_A)$.
- Énoncé : « La droite ci-dessus représente une fonction linéaire $f(x) = ax$ et passe par $A(\{x_A\} ; \{y_A\})$. Quelle est la valeur de $a$ ? »
- Format : saisie nombre ou QCM 4 choix
- Variables : `x_A` ∈ {2, 3, 4, 5} ; `a` ∈ {$-4$, $-3$, $-2$, $2$, $3$, $4$} (`y_A = a × x_A`, 24 tirages)
- Réponse : `a` | Mauvais choix : `-a`, `y_A`, et `y_A ± x_A` (ou `a ± 1` si `|a| = 2` et `x_A = 2`, zéro collision)

### M10 — Niveau 3e (couvre `p19`) · Conversion de vitesse (type DNB)
- Énoncé : « Une voiture roule à $\{3,6 \times v\}\text{ km/h}$. Quelle est sa vitesse en $\text{m/s}$ ? » (ou sens inverse `{v} m/s → km/h`, 50 % / 50 %)
- Format : saisie nombre ou QCM 4 choix
- Variables : `v` ∈ {5, 10, 15, 20, 25, 30, 35, 40} (16 tirages par sens = 32 tirages)
- Réponse : `v` m/s (ou `3,6 × v` km/h) | Mauvais choix : même construction sans collision que `p19`

---

## 6. Trois idées de manipulations (jeux courts smartphone)

*Règles smartphone : boutons tactiles (tap) uniquement, chrono optionnel et désactivé par défaut, vraie démarche mathématique, équivalence mathématique acceptée.*

### Jeu 1 — « Le détecteur de proportionnalité » (Niveaux 6e–5e)
- **Ce que l'élève manipule :** une carte centrale affiche tantôt un tableau contextualisé de 3 colonnes, tantôt un graphique cartésien, tantôt une courte situation de la vie courante. Sous la carte : 3 gros boutons tactiles (`Proportionnel`, `Pas proportionnel : frais fixes / ne passe pas par O`, `Pas proportionnel : tarifs ou courbe irréguliers`).
- **But :** classer une série de 8 cartes sans se faire piéger par les situations qui « augmentent » sans être proportionnelles.
- **Règle de réussite :** 7 cartes justes sur 8 ; en cas d'erreur, l'appli affiche immédiatement le contre-exemple chiffré ou le point du graphique qui invalide la proportionnalité.

### Jeu 2 — « La recette au ratio » (Niveau 4e)
- **Ce que l'élève manipule :** un verre doseur divisé en cases égales (schéma en barres) et deux boutons tactiles (`+1 part` / `-1 part`) pour deux ingrédients (ex. sirop et eau), ainsi qu'un bouton `Valider`.
- **But :** reproduire un ratio cible (ex. $2 : 5$) pour atteindre un volume total donné (ex. $350\text{ mL}$), en choisissant d'abord la bonne répartition de parts puis le bon volume par part.
- **Règle de réussite :** toute représentation équivalente du ratio respectant le total (ex. 2 parts de 50 mL et 5 parts de 50 mL, ou 4 parts de 25 mL et 10 parts de 25 mL) est validée.

### Jeu 3 — « Aligne la droite ! » (Niveaux 5e–3e)
- **Ce que l'élève manipule :** un repère orthogonal où un point cible $A(x_A ; y_A)$ est affiché, ainsi que deux boutons tactiles (`Pente −0,5` / `Pente +0,5` ou `−1` / `+1`) qui font pivoter une droite ancrée à l'origine O(0 ; 0) en affichant en direct son équation $f(x) = ax$.
- **But :** ajuster le coefficient $a$ pour que la droite passant par l'origine passe exactement par le point cible $A$ (y compris pour des coefficients négatifs en 3e).
- **Règle de réussite :** la droite passe exactement par $A$ (validation dès que $a \times x_A = y_A$) sur 6 défis consécutifs.
---

## Intégration (build 80) : corrections validées par le propriétaire
Leçons et fiche mémo dans `js/2-course-prop3.js`, générateurs dans `js/2-prop3.js`. Ces fichiers font foi sur le texte ci-dessus.
- Évaluation : 10 questions pour chaque classe (`evalByGrade`), avec les exercices de toutes les leçons de la classe et des classes inférieures.
- p18 : le point est montré sans écrire ses coordonnées ; le piège x/y est dans les réponses (à la place de y ± x).
- p19 : page et exercice m³/s → L/min ; question à plusieurs bonnes réponses dans « Je vérifie ».
- Fiche mémo : « en proportionnalité » ajouté en p2 à p4 ; lignes raccourcies.

### Jeux (build 81, `js/2-prop-games.js`)
- Détecteur : « un montant de départ » (écarts réguliers, 0 ne donne pas 0) ou « le rythme change » (0 donne 0, écarts inégaux) : une seule réponse par carte.
- Recette : boutons + et − pour les parts et pour le volume d'une part (pas de 25 mL).
- Aligne la droite : « coefficient » avant la 3e, f(x) = ax en 3e seulement (avec les coefficients négatifs).
