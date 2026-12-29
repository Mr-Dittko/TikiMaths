# Thalès, lot 2 : 4e (th5 à th8), intégré le 29/12/2026 (build 125)

Texte de Gemini, puis corrections validées par le propriétaire. **Version finale : `js/2-course-thal2.js`** (cours) et `js/2-thal2.js` (exercices tirés au hasard). Rédaction à suivre : voir `thales_decoupage.md`.

## Corrections
- **Partout** : points alignés et droites parallèles, « d'après le théorème de Thalès » ; ni « sécantes », ni « se coupent » ; pas de point O.
- **th5** : « Je sais que » avant le calcul du grand côté ; par étapes, jamais deux morceaux égaux.
- **th6** : réciproque admise (l'exemple l'utilisait pour la « vérifier ») ; rappel 2 sur l'ordre des points ; la 3e colonne seule ne prouve pas le parallélisme ; quiz 2 avec 4,8 ; 8 ; 6 ; 10 (le test parallèle 2 reste réservé à th11).
- **th7** : démonstration par l'absurde ; mauvaises réponses adaptées quand les droites sont parallèles ; pas de « troisième colonne ».
- **th8** : la rivière devient un étang (ST était mesurée le long de la rive) ; les deux ombres s'arrêtent au même point ; bâtons de 1,2 à 1,9 m, hauteurs de 4,8 à 7,6 m.
- **Exercices** : nouveaux tests (`PAR`, `NON`, `NEAR` dans `js/2-thal2.js`) ; en série, th7 mélange droites parallèles et non parallèles.
- **Jeu « Parallèles ou piège ? »** : codé d'après le découpage. « On ne peut pas conclure » = produits égaux avec la paire [MN] et [BC]. Avec des produits différents et cette paire, on pourrait conclure : ces cartes n'existent pas.

---

# Texte reçu

# Chapitre Thalès — Lot 2 : leçons th5 à th8 (4e)

---

### LEÇON th5 — Calculer une longueur avec les fractions
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras rédiger en trois temps le calcul d'une longueur manquante en utilisant directement l'égalité des trois rapports.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 4e : « le théorème de Thalès et sa réciproque dans la configuration des triangles emboîtés »)
- Prérequis : th4.

**P1 · Objectif**
Dans cette leçon, tu vas calculer une longueur manquante en écrivant directement les fractions, sans tracer de tableau.
Tu apprendras à rédiger ta réponse en trois temps et à gérer le cas où il faut additionner deux longueurs avant de calculer.

**P2 · Rappel**
1. Dans un triangle ABC avec M sur [AB], N sur [AC] et (MN) // (BC), quelle égalité donne le théorème de Thalès ?
   - AM/AB = AN/AC = MN/BC ✔
   - AM/MB = AN/NC = MN/BC
   - AM/AB = AC/AN = MN/BC
   - AM/AC = AN/AB = MN/BC
   *Explication : Chaque fraction place un côté du petit triangle au numérateur et le côté correspondant du grand triangle au dénominateur.*

2. On sait que 4/5 = 8/DE. Quelle est la longueur DE ?
   - 10 cm ✔
   - 9 cm
   - 6,4 cm
   - 2,5 cm
   *Explication : On effectue le produit en croix : 5 × 8 ÷ 4 = 40 ÷ 4 = 10 cm.*

**P3 · Je découvre**
[figure : triangle PQR ; sommet commun P à droite ; I sur [PQ] ; J sur [PR] ; (IJ) // (QR) ; PI = 5 cm ; PQ = 7 cm ; PJ = 10 cm ; PR cherché ; codage : [PI] et [PQ] en bleu trait plein, [PJ] et [PR] en vert tirets]

On rédige toujours en trois temps :

① **Je sais que** : dans le triangle PQR, le point I appartient à [PQ], le point J appartient à [PR] et (IJ) // (QR).
② **J'utilise** le théorème de Thalès :
PI/PQ = PJ/PR = IJ/QR
On remplace par les longueurs connues :
5/7 = 10/PR
③ **Je conclus** avec un produit en croix :
PR = 7 × 10 ÷ 5 = 14
La longueur PR mesure 14 cm.

**P4 · Pas à pas (cas où l'énoncé donne MB au lieu de AB)**
[figure : triangle ABC ; sommet commun A en haut ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; AM = 5 cm ; MB = 3 cm ; MN = 6 cm ; BC cherché ; codage : [AM] et [AB] en bleu trait plein, [MN] et [BC] en orange pointillés]

- **Étape 1** : Calcule d'abord la longueur totale du grand côté [AB] :
  AB = AM + MB = 5 + 3 = 8
  Le côté AB mesure 8 cm.
- **Étape 2 (Je sais que)** : M appartient à [AB], N appartient à [AC] et (MN) // (BC).
- **Étape 3 (J'utilise)** : d'après le théorème de Thalès :
  AM/AB = AN/AC = MN/BC
  5/8 = 6/BC
- **Étape 4 (Je conclus)** :
  BC = 8 × 6 ÷ 5 = 9,6
  La longueur BC mesure 9,6 cm.

**P5 · À toi (Exercice 1 — Direct, clavier)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, {P1} appartient à [{S}{G1}], {P2} appartient à [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm et {cNom} = {c} cm. Calcule {Cherche} en cm. »
  (3 variantes d'orientation de la figure et de lettres)
- Format de réponse : saisie nombre au clavier (entier ou décimal à 1 chiffre après la virgule)
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations) × 4 tirages de longueur cherchée = 24 tirages distincts.
- Contraintes : toutes les longueurs sont en cm ; résultat entier ou à 1 chiffre après la virgule.
- Réponse : produit en croix en une ligne. - Unité : cm.
- 3 mauvaises réponses plausibles (pour les séries) :
  1. Ajouter au lieu de multiplier.
  2. Croiser les mauvais nombres.
  3. Mélanger numérateur et dénominateur.
- Explication : D'après le théorème de Thalès, on écrit l'égalité des rapports puis on calcule la longueur manquante par un produit en croix.
- Exemple chiffré complet : Config 6 (`4 ; 5 ; 10 ; 12,5`), triangle DEF, L sur [DE], O sur [DF], (LO) // (EF), DL = 4 cm, DE = 5 cm, LO = 10 cm, EF cherché.
  - Calcul : EF = 5 × 10 ÷ 4 = 12,5 cm.
  - Faux 1 (addition) : 11 cm.
  - Faux 2 (mauvaise diagonale) : 8 cm.
  - Faux 3 (mélange) : 2 cm.

**P5 · À toi (Exercice 2 — En étapes, avec calcul préalable AB = AM + MB)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, {P1} appartient à [{S}{G1}], {P2} appartient à [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). On donne {S}{P1} = {a} cm, {P1}{G1} = {m} cm et {P1}{P2} = {c} cm. Calcule {G1}{G2} en cm. »
  (3 variantes d'orientation et de lettres)
- Format de réponse : Étape 1 saisie nombre au clavier ; Étape 2 saisie nombre au clavier.
- Variables : configurations 3, 5, 6, 8, 9, 10 (6 configurations) × 3 choix de côtés = 18 tirages distincts.
- Contraintes : `m = b − a` est toujours positif et différent de `a` ; résultat entier ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Calcule d'abord la longueur totale {S}{G1} en cm. (clavier : `a + m`)
  2. Calcule maintenant la longueur {G1}{G2} en cm. (clavier : `(a + m) × c ÷ a`)
- Réponse : étape 1 = `b` ; étape 2 = `d`. - Unité : cm.
- 3 mauvaises réponses plausibles pour l'étape 2 :
  1. Utiliser `m` à la place de `b` dans la fraction : `m × c ÷ a`.
  2. Ajouter `m` à `c` : `c + m`.
  3. Inverser la fraction : `a × c ÷ b`.
- Explication : Il faut d'abord additionner les deux morceaux pour obtenir le côté entier du grand triangle, puis appliquer le produit en croix.
- Exemple chiffré complet : Config 9 (`5 ; 6 ; 7,5 ; 9`), triangle RST, U sur [RS], V sur [RT], (UV) // (ST), RU = 5 cm, US = 1 cm, UV = 7,5 cm.
  - Étape 1 : RS = 5 + 1 = 6 cm.
  - Étape 2 : ST = 6 × 7,5 ÷ 5 = 9 cm.

**P7 · Piège**
[figure : triangle ABC ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; AM = 5 cm ; MB = 3 cm ; MN = 6 cm ; BC cherché]

Erreur fréquente : mettre MB au dénominateur à la place de AB.
Écrire 5/3 = 6/BC est faux, car [MB] n'est pas un côté du grand triangle ABC.
On calcule toujours AB = 5 + 3 = 8, puis on écrit :
5/8 = 6/BC

**P8 · Je prépare mon bilan**
- Phrase 1 : Une rédaction de Thalès comporte trois temps : « Je sais que », « J'utilise » et « {{Je conclus}} ».
  *Exemple : Je sais que (IJ) // (QR), j'utilise le théorème de Thalès, je trouve PR = 14 cm.*
- Phrase 2 : Si l'énoncé donne AM et MB, on calcule d'abord la longueur {{AB}} par une {{addition}}.
  *Exemple : si AM = 5 et MB = 3, alors le grand côté vaut 5 + 3 = 8.*
- Mots à trouver : Je conclus, AB, addition.
- Distracteurs : Je mesure, MB, soustraction.

**P9 · Bilan**
- Rédaction de [[Thalès]] en trois temps : [[Je sais que]], [[J'utilise]], [[Je conclus]].
- Si l'énoncé donne AM et MB, je calcule d'abord AB = AM + MB.
- J'écris l'égalité des trois fractions puis je calcule par un [[produit en croix]].
- Exemple : avec 5/7 = 10/PR :
  PR = 7 × 10 ÷ 5 = 14

**P10 · Je vérifie**
1. Dans un triangle KLM, U est sur [KL], V est sur [KM] et (UV) // (LM). On donne KU = 4 cm, UL = 6 cm et UV = 5 cm. Quelle égalité écrit-on pour calculer LM ?
   - 4/10 = 5/LM ✔
   - 4/6 = 5/LM
   - 6/10 = 5/LM
   - 10/4 = 5/LM
   *Explication : Le grand côté KL vaut 4 + 6 = 10 cm, donc on écrit KU/KL = UV/LM, soit 4/10 = 5/LM.*

2. [figure : triangle EFG ; H sur [EF] ; K sur [EG] ; (HK) // (FG) ; EH = 2,5 cm ; EF = 6 cm ; EK = 3,5 cm ; EG cherché]
   Quelle est la longueur EG ?
   - 8,4 cm ✔
   - 7 cm
   - 1,5 cm
   - 4,3 cm
   *Explication : On écrit 2,5/6 = 3,5/EG, puis on calcule : 6 × 3,5 ÷ 2,5 = 8,4 cm.*

---

### LEÇON th6 — Montrer que deux droites sont parallèles
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras utiliser la réciproque du théorème de Thalès (produits en croix égaux et points alignés dans le même ordre) pour prouver un parallélisme.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 4e : « Il démontre le parallélisme de deux droites en s'appuyant sur des rapports de longueurs. »)
- Prérequis : th5, reconnaître un tableau de proportionnalité (p8), rappel sur les produits en croix (f11).

**P1 · Objectif**
Dans cette leçon, on ne sait pas encore si les deux droites sont parallèles : on cherche à le prouver.
Tu vas apprendre la réciproque du théorème de Thalès et ses deux conditions indispensables.

**P2 · Rappel (incluant le rappel de f11)**
1. Pour tester si les fractions 3/5 et 9/15 sont égales, on compare leurs produits en croix :
   - 3 × 15 = 45 et 5 × 9 = 45, donc elles sont égales ✔
   - 3 × 9 = 27 et 5 × 15 = 75, donc elles ne sont pas égales
   - 3 + 15 = 18 et 5 + 9 = 14, donc elles ne sont pas égales
   - 15 − 5 = 10 et 9 − 3 = 6, donc elles ne sont pas égales
   *Explication : Deux fractions sont égales si et seulement si leurs produits en croix sont égaux.*

2. Quand on cherche à prouver que deux droites sont parallèles, a-t-on le droit d'écrire l'égalité des rapports dès la première ligne ?
   - Non, on doit d'abord vérifier si les produits en croix sont égaux ✔
   - Oui, car la figure montre qu'elles sont parallèles
   - Oui, si les points sont alignés
   - Oui, si les longueurs sont en cm
   *Explication : Tant qu'on n'a pas prouvé le parallélisme, on ne sait pas si les rapports sont égaux.*

**P3 · Je découvre**
[figure : triangle DFG ; sommet commun D en bas ; K sur [DF] ; L sur [DG] ; DK = 3 cm ; DF = 7,5 cm ; DL = 4 cm ; DG = 10 cm ; question : (KL) // (FG) ? ; codage : [DK] et [DF] en bleu trait plein, [DL] et [DG] en vert tirets]

On range les côtés qui partent du sommet commun D dans un tableau :

| Petit triangle DKL | DK = 3 | DL = 4 |
| :--- | :---: | :---: |
| Grand triangle DFG | DF = 7,5 | DG = 10 |

① **Je calcule séparément** les deux produits en croix :
DK × DG = 3 × 10 = 30
DF × DL = 7,5 × 4 = 30
Les produits en croix sont égaux, donc DK/DF = DL/DG.

② **Je vérifie l'ordre des points** : les points D, K, F d'une part et D, L, G d'autre part sont alignés dans le même ordre.

③ **Je conclus** : d'après la **réciproque du théorème de Thalès**, les droites (KL) et (FG) sont parallèles.

**P4 · Pas à pas (avec les fractions directement)**
[figure : triangle RST ; sommet commun R à gauche ; U sur [RS] ; V sur [RT] ; RU = 4,5 cm ; RS = 7,5 cm ; RV = 6 cm ; RT = 10 cm ; question : (UV) // (ST) ?]

- **Étape 1** : Repère les deux rapports des côtés qui partent de R : RU/RS = 4,5/7,5 et RV/RT = 6/10. (N'écris pas le signe « = » tout de suite.)
- **Étape 2** : Calcule séparément les deux produits en croix :
  4,5 × 10 = 45
  7,5 × 6 = 45
  Les produits sont égaux, donc RU/RS = RV/RT.
- **Étape 3** : Vérifie que les points R, U, S et R, V, T sont alignés dans le même ordre.
- **Étape 4** : Conclus : d'après la réciproque du théorème de Thalès, les droites (UV) et (ST) sont parallèles.

**P5 · À toi (Exercice 1 — Direct, QCM 4 choix)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, {P1} appartient à [{S}{G1}] et {P2} appartient à [{S}{G2}]. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. Quels produits en croix faut-il calculer pour tester si ({P1}{P2}) // ({G1}{G2}) ? »
  (3 variantes d'orientation et de lettres)
- Format de réponse : QCM 4 choix
- Variables : les 5 tests parallèles du découpage × 4 jeux de lettres = 20 tirages distincts.
- Contraintes : les 4 longueurs sont toutes différentes entre elles.
- Réponse : `{a} × {d}` et `{b} × {c}`. - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Multiplier les deux côtés du petit triangle et ceux du grand : `{a} × {c}` et `{b} × {d}`.
  2. Multiplier les côtés sur la même droite : `{a} × {b}` et `{c} × {d}`.
  3. Additionner en diagonale : `{a} + {d}` et `{b} + {c}`.
- Explication : On compare les rapports des côtés partant du sommet commun en multipliant en croix : numérateur de l'un par dénominateur de l'autre.
- Exemple chiffré complet : Test parallèle 4 (`2,8 ; 4,2 ; 5 ; 7,5`), triangle ABC, M sur [AB], N sur [AC], AM = 2,8 cm, AB = 4,2 cm, AN = 5 cm, AC = 7,5 cm.
  - 2,8 × 7,5 et 4,2 × 5 ✔
  - 2,8 × 5 et 4,2 × 7,5
  - 2,8 × 4,2 et 5 × 7,5
  - 2,8 + 7,5 et 4,2 + 5

**P5 · À toi (Exercice 2 — En étapes, clavier puis QCM)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, les points {S}, {P1}, {G1} et {S}, {P2}, {G2} sont alignés dans le même ordre. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. »
  (3 variantes de lettres et d'orientation)
- Format de réponse : Étape 1 clavier (premier produit en croix) ; Étape 2 QCM 4 choix (conclusion).
- Variables : les 5 tests parallèles du découpage × 3 jeux de lettres = 15 tirages distincts.
- Contraintes : produits exacts entiers ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Calcule le produit en croix {a} × {d}. (clavier)
  2. Sachant que {b} × {c} donne le même résultat, que peux-tu conclure ? (4 choix : « ({P1}{P2}) // ({G1}{G2}) d'après la réciproque du théorème de Thalès » ✔ | « ({P1}{P2}) // ({G1}{G2}) d'après le théorème de Thalès » | « Les droites sont perpendiculaires » | « On ne peut pas conclure »)
- Réponse : étape 1 = `a × d` ; étape 2 = parallèles d'après la réciproque. - Unité : aucune.
- 3 mauvaises réponses plausibles pour l'étape 1 (séries) : `a × c`, `a × b`, `a + d`.
- Explication : Comme les produits en croix sont égaux et les points alignés dans le même ordre, la réciproque du théorème de Thalès prouve le parallélisme.
- Exemple chiffré complet : Test parallèle 5 (`3,6 ; 9 ; 4,4 ; 11`), triangle EFG, H sur [EF], K sur [EG].
  - Étape 1 : 3,6 × 11 = 39,6.
  - Étape 2 : (HK) // (FG) d'après la réciproque du théorème de Thalès ✔.

**P6 · Démonstration**
**Statut** : réciproque admise en 4e, vérifiée sur un exemple.
Dans le triangle DFG avec K sur [DF] et L sur [DG], on a vérifié :
3 × 10 = 30
7,5 × 4 = 30
Les produits en croix sont égaux et les points D, K, F et D, L, G sont alignés dans le même ordre, donc (KL) // (FG).

**P7 · Piège**
Piège 1 : la colonne des côtés parallèles (KL et FG) ne suffit pas pour conclure.
On utilise toujours les deux colonnes des côtés qui partent du sommet commun D (DK et DF ; DL et DG).

Piège 2 : un dessin ne prouve jamais rien.
Même si deux droites ont l'air parallèles sur la figure, il faut prouver l'égalité des produits en croix et l'ordre des points.

**P8 · Je prépare mon bilan**
- Phrase 1 : Pour montrer que deux droites sont parallèles, on utilise la {{réciproque}} du théorème de Thalès.
  *Exemple : comme 3 × 10 = 30 et 7,5 × 4 = 30, on conclut que (KL) // (FG).*
- Phrase 2 : On vérifie que les {{produits en croix}} sont égaux et que les points sont alignés dans le même {{ordre}}.
  *Exemple : D, K, F d'un côté et D, L, G de l'autre.*
- Mots à trouver : réciproque, produits en croix, ordre.
- Distracteurs : somme, milieu, triangle.

**P9 · Bilan**
- Pour prouver que deux droites sont [[parallèles]] :
  1. Je calcule séparément les deux [[produits en croix]] des côtés partant du sommet commun.
  2. Je vérifie que les points sont alignés [[dans le même ordre]].
  3. Si les produits sont égaux, je conclus avec la [[réciproque du théorème de Thalès]].
- Exemple : DK = 3, DF = 7,5, DL = 4, DG = 10 :
  3 × 10 = 30
  7,5 × 4 = 30
  Les produits sont égaux, donc (KL) // (FG).

**P10 · Je vérifie**
1. Dans un triangle ABC, M est sur [AB] et N est sur [AC]. On connaît AM, AB, MN et BC. Peut-on prouver que (MN) // (BC) ?
   - Non, il faut les deux paires de côtés qui partent de A ✔
   - Oui, avec un seul produit en croix
   - Oui, si MN est plus petit que BC
   - Oui, d'après la figure
   *Explication : La réciproque exige de comparer les deux rapports des côtés qui partent du sommet commun A (AM/AB et AN/AC).*

2. Dans un triangle PQR, I est sur [PQ] et J est sur [PR]. On donne PI = 4,2 cm, PQ = 6 cm, PJ = 5,6 cm et PR = 8 cm. Les droites (IJ) et (QR) sont-elles parallèles ?
   - Oui, car 4,2 × 8 = 33,6 et 6 × 5,6 = 33,6 ✔
   - Non, car 4,2 × 5,6 ≠ 6 × 8
   - Non, car les longueurs ne sont pas entières
   - On ne peut pas conclure
   *Explication : Les produits en croix sont tous deux égaux à 33,6 et les points sont alignés dans le même ordre, donc (IJ) // (QR).*

---

### LEÇON th7 — Montrer que deux droites ne sont pas parallèles
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras prouver que deux droites ne sont pas parallèles en constatant que les produits en croix exacts ne sont pas égaux.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : BO 2026, applicable en 3e à la rentrée 2028 : « Connaitre et appliquer le théorème de Thalès, sa réciproque, sa contraposée (configurations des triangles emboités et configuration dite du papillon). »)
- Prérequis : th6.

**P1 · Objectif**
Dans cette leçon, tu vas apprendre à prouver que deux droites ne sont pas parallèles.
Tu verras pourquoi il faut toujours comparer des produits en croix exacts, jamais des quotients arrondis.

**P2 · Rappel**
1. Les fractions 2/3 et 5/7 sont-elles égales ?
   - Non, car 2 × 7 = 14 et 3 × 5 = 15 ✔
   - Oui, car 3 − 2 = 1 et 7 − 5 = 2
   - Oui, car leurs dénominateurs sont proches
   - Non, car 2 × 5 = 10 et 3 × 7 = 21
   *Explication : Les produits en croix sont 14 et 15 : comme 14 ≠ 15, les deux fractions ne sont pas égales.*

2. Dans un triangle ABC avec M sur [AB] et N sur [AC], si les droites (MN) et (BC) étaient parallèles, que saurait-on sur les rapports AM/AB et AN/AC ?
   - Ils seraient égaux ✔
   - Ils seraient différents
   - Leur somme vaudrait 1
   - Ils seraient des nombres entiers
   *Explication : D'après le théorème de Thalès, le parallélisme entraîne l'égalité des rapports.*

**P3 · Je découvre**
[figure : triangle KLM ; sommet commun K en haut à gauche ; U sur [KL] ; V sur [KM] ; KU = 4 cm ; KL = 7 cm ; KV = 13 cm ; KM = 23 cm ; question : (UV) // (LM) ? ; codage : [KU] et [KL] en bleu trait plein, [KV] et [KM] en vert tirets]

① **Je calcule séparément** les deux produits en croix exacts :
KU × KM = 4 × 23 = 92
KL × KV = 7 × 13 = 91

② **Je compare** :
92 ≠ 91
Donc KU/KL ≠ KV/KM.

③ **Je conclus** : si les droites (UV) et (LM) étaient parallèles, les rapports seraient égaux d'après le théorème de Thalès.
Ce n'est pas le cas, donc les droites (UV) et (LM) ne sont pas parallèles.

**P4 · Pas à pas**
[figure : triangle ABC ; sommet commun A en bas ; M sur [AB] ; N sur [AC] ; AM = 4,5 cm ; AB = 7 cm ; AN = 6,5 cm ; AC = 10 cm ; question : (MN) // (BC) ?]

- **Étape 1** : Repère les deux rapports des côtés qui partent de A : AM/AB = 4,5/7 et AN/AC = 6,5/10.
- **Étape 2** : Calcule séparément les deux produits en croix exacts :
  4,5 × 10 = 45
  7 × 6,5 = 45,5
- **Étape 3** : Compare les deux résultats :
  45 ≠ 45,5
  Donc AM/AB ≠ AN/AC.
- **Étape 4** : Conclus : d'après le théorème de Thalès, les droites (MN) et (BC) ne sont pas parallèles.

**P5 · À toi (Exercice 1 — Direct, QCM 4 choix)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, {P1} appartient à [{S}{G1}] et {P2} appartient à [{S}{G2}]. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. Les droites ({P1}{P2}) et ({G1}{G2}) sont-elles parallèles ? »
  (3 variantes de lettres et d'orientation)
- Format de réponse : QCM 4 choix
- Variables : les 5 tests parallèles et les 5 tests non parallèles du découpage (10 tests) × 2 jeux de lettres = 20 tirages distincts.
- Contraintes : produits en croix exacts comparés sans arrondi.
- Réponse : « Non, car {p1} ≠ {p2} » (si non parallèles) ou « Oui, car {p1} = {p2} » (si parallèles). - Unité : aucune.
- 3 mauvaises réponses plausibles : conclusion inverse, comparaison de quotients arrondis, ou « On ne peut pas savoir ».
- Explication : On compare toujours les produits en croix exacts : s'ils sont différents, les droites ne sont pas parallèles.
- Exemple chiffré complet : Test non parallèle 3 (`4,2 ; 6 ; 5,5 ; 8`), triangle DEF, L sur [DE], O sur [DF].
  - Non, car 4,2 × 8 = 33,6 et 6 × 5,5 = 33 ✔
  - Oui, car 33,6 et 33 sont presque égaux
  - Oui, car 4,2 ÷ 6 = 0,7 et 5,5 ÷ 8 ≈ 0,7
  - On ne peut pas conclure

**P5 · À toi (Exercice 2 — En étapes, clavier puis QCM)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, {P1} appartient à [{S}{G1}] et {P2} appartient à [{S}{G2}]. On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {S}{P2} = {c} cm et {S}{G2} = {d} cm. »
  (3 variantes de lettres)
- Format de réponse : Étape 1 clavier (premier produit en croix) ; Étape 2 QCM 4 choix.
- Variables : les 5 tests non parallèles du découpage × 3 jeux de lettres = 15 tirages distincts.
- Contraintes : produits exacts entiers ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Calcule le produit en croix {a} × {d}. (clavier)
  2. Sachant que {b} × {c} = {p2}, que peux-tu conclure ? (4 choix : « Les droites ne sont pas parallèles car les produits sont différents » ✔ | « Les droites sont parallèles car les produits sont proches » | « Les droites sont parallèles d'après la figure » | « Il manque la troisième colonne »)
- Réponse : étape 1 = `a × d` ; étape 2 = non parallèles. - Unité : aucune.
- 3 mauvaises réponses plausibles pour l'étape 1 (séries) : `a × c`, `b × c`, `a + d`.
- Explication : Si les produits en croix exacts sont différents, même de peu, les droites ne sont pas parallèles.
- Exemple chiffré complet : Test non parallèle 5 (`3,5 ; 6 ; 5,2 ; 9`), triangle PQR, I sur [PQ], J sur [PR].
  - Étape 1 : 3,5 × 9 = 31,5.
  - Étape 2 : Sachant que 6 × 5,2 = 31,2, les droites ne sont pas parallèles car les produits sont différents ✔.

**P6 · Démonstration**
**Statut** : démontrée par l'absurde à partir du théorème de Thalès.
Si les droites (UV) et (LM) étaient parallèles, alors le théorème de Thalès donnerait KU/KL = KV/KM, donc les produits en croix seraient égaux.
Or 4 × 23 = 92 et 7 × 13 = 91 : comme 92 ≠ 91, c'est impossible.
Donc les droites (UV) et (LM) ne sont pas parallèles. *(On appelle parfois ce raisonnement la contraposée du théorème de Thalès.)*

**P7 · Piège**
Attention aux quotients arrondis à la calculatrice !
Avec KU = 4, KL = 7, KV = 13 et KM = 23 :
4 ÷ 7 ≈ 0,57
13 ÷ 23 ≈ 0,57
Les deux quotients arrondis au centième sont égaux à 0,57, pourtant les droites ne sont pas parallèles :
4 × 23 = 92
7 × 13 = 91
92 ≠ 91. Compare toujours les produits en croix exacts !

**P8 · Je prépare mon bilan**
- Phrase 1 : Si les produits en croix exacts sont {{différents}}, alors les droites ne sont pas {{parallèles}}.
  *Exemple : 4 × 23 = 92 et 7 × 13 = 91, donc (UV) et (LM) se coupent.*
- Phrase 2 : On ne compare jamais des quotients {{arrondis}}, mais toujours des produits {{exacts}}.
  *Exemple : 4 ÷ 7 et 13 ÷ 23 donnent tous deux 0,57 au centième, mais 92 ≠ 91.*
- Mots à trouver : différents, parallèles, arrondis, exacts.
- Distracteurs : égaux, perpendiculaires, entiers.

**P9 · Bilan**
- Pour montrer que deux droites ne sont [[pas parallèles]] :
  1. Je calcule séparément les deux [[produits en croix exacts]].
  2. Je constate qu'ils sont [[différents]].
  3. Je conclus avec le [[théorème de Thalès]] que les droites ne sont pas parallèles.
- Ne jamais utiliser de [[quotients arrondis]].
- Exemple :
  4 × 23 = 92
  7 × 13 = 91
  92 ≠ 91, donc (UV) et (LM) ne sont pas parallèles.

**P10 · Je vérifie**
1. Pour tester le parallélisme, un élève trouve 28 et 28,4 pour les deux produits en croix exacts. Que doit-il conclure ?
   - Les droites ne sont pas parallèles ✔
   - Les droites sont parallèles car l'écart est petit
   - Il faut arrondir 28,4 à 28
   - On ne peut pas savoir
   *Explication : Dès que les deux produits en croix exacts sont différents (28 ≠ 28,4), les droites ne sont pas parallèles.*

2. Dans un triangle RST, U est sur [RS] et V est sur [RT]. On donne RU = 3 cm, RS = 5 cm, RV = 5 cm et RT = 8 cm. Les droites (UV) et (ST) sont-elles parallèles ?
   - Non, car 3 × 8 = 24 et 5 × 5 = 25 ✔
   - Oui, car 3 ÷ 5 = 0,6 et 5 ÷ 8 ≈ 0,6
   - Oui, car les points sont alignés dans le même ordre
   - Non, car 3 + 8 ≠ 5 + 5
   *Explication : Les produits en croix exacts valent 24 et 25 : comme 24 ≠ 25, les droites ne sont pas parallèles.*

---

### LEÇON th8 — Problèmes concrets avec Thalès
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras modéliser une situation réelle (hauteur, ombre, largeur) par des triangles emboîtés pour calculer une longueur inaccessible.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 4e : « Dans le cadre d'un agrandissement-réduction ou dans une configuration de Thalès, il sait calculer une longueur manquante en utilisant la proportionnalité. »)
- Prérequis : th5, droites perpendiculaires à une même droite, conversions d'unités de longueur.

**P1 · Objectif**
Dans cette leçon, tu vas utiliser le théorème de Thalès pour résoudre des problèmes de la vie courante : mesurer la hauteur d'un arbre, d'un immeuble ou la largeur d'une rivière.
Tu apprendras à vérifier les unités et à justifier le parallélisme avant de calculer.

**P2 · Rappel**
1. Deux droites perpendiculaires à une même troisième droite sont :
   - parallèles entre elles ✔
   - perpendiculaires entre elles
   - sécantes en un point
   - de même longueur
   *Explication : Si deux droites forment chacune un angle droit avec le sol, alors elles sont parallèles entre elles.*

2. Quelle est la longueur 1,6 m exprimée en cm ?
   - 160 cm ✔
   - 16 cm
   - 1 600 cm
   - 0,16 cm
   *Explication : 1 m = 100 cm, donc 1,6 × 100 = 160 cm.*

**P3 · Je découvre**
[figure : schéma d'un arbre vertical [BC] et d'un bâton vertical [MN] planté au sol horizontal (AB) ; rayon du soleil passant par C, N et le point A au sol ; angles droits codés en M et B ; AM = 2 m ; MB = 5 m ; MN = 1,6 m ; hauteur BC cherchée]

① **Je justifie le parallélisme** : le bâton [MN] et l'arbre [BC] sont tous deux perpendiculaires au sol (AB), donc (MN) // (BC).
② **Je calcule la distance totale AB** :
AB = AM + MB = 2 + 5 = 7
La distance AB vaut 7 m.
③ **J'utilise le théorème de Thalès** dans le triangle ABC (M sur [AB], N sur [AC], (MN) // (BC)) :
AM/AB = AN/AC = MN/BC
2/7 = 1,6/BC
④ **Je conclus** :
BC = 7 × 1,6 ÷ 2 = 5,6
L'arbre mesure 5,6 m de haut.

**P4 · Pas à pas (largeur d'une rivière)**
[figure : rivière entre deux rives parallèles (UV) et (ST) ; sommet R sur la berge ; U sur [RS] ; V sur [RT] ; (UV) // (ST) ; RU = 5 m ; RS = 9 m ; UV = 8 m ; largeur ST cherchée]

- **Étape 1** : Vérifie que toutes les longueurs sont dans la même unité (ici, tout est en mètres) et que les rives sont parallèles : (UV) // (ST).
- **Étape 2 (Je sais que)** : U appartient à [RS], V appartient à [RT] et (UV) // (ST).
- **Étape 3 (J'utilise)** : d'après le théorème de Thalès :
  RU/RS = RV/RT = UV/ST
  5/9 = 8/ST
- **Étape 4 (Je conclus)** :
  ST = 9 × 8 ÷ 5 = 14,4
  La distance ST mesure 14,4 m.

**P5 · À toi (Exercice 1 — Direct, clavier)**
- Énoncé type : « Un bâton vertical de {c} m est planté à {a} m du bout de son ombre. L'ombre de l'arbre situé dans le même alignement mesure {b} m au total. Calcule la hauteur de l'arbre en m. »
  (3 variantes de contexte réalistes : arbre et bâton ; lampadaire et panneau ; immeuble et poteau)
- Format de réponse : saisie nombre au clavier (entier ou décimal à 1 chiffre après la virgule)
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations) × 3 contextes = 18 tirages distincts.
- Contraintes : toutes les longueurs sont en mètres ; hauteurs réalistes (entre 2 m et 15 m).
- Réponse : `b × c ÷ a`. - Unité : m.
- 3 mauvaises réponses plausibles (pour les séries) :
  1. Ajouter au lieu de multiplier : `c + (b − a)`.
  2. Croiser les mauvais nombres : `a × c ÷ b`.
  3. Mélanger les deux triangles : `a × b ÷ c`.
- Explication : Le bâton et l'arbre sont verticaux, donc parallèles : on applique le théorème de Thalès.
- Exemple chiffré complet : Config 5 (`a = 5 m`, `b = 8 m`, `c = 6 m`), hauteur d'un immeuble :
  - Calcul : 8 × 6 ÷ 5 = 9,6 m.
  - Faux 1 : 9 m ; Faux 2 : 3,8 m ; Faux 3 : 6,7 m.

**P5 · À toi (Exercice 2 — En étapes, avec addition préalable)**
- Énoncé type : « Pour mesurer la hauteur d'un arbre [BC], Léo plante un bâton vertical [MN] de {c} m à {m} m de l'arbre. L'ombre du bâton au sol mesure AM = {a} m. »
  (3 variantes de contexte : arbre, tour, mât de drapeau)
- Format de réponse : Étape 1 clavier (longueur totale AB) ; Étape 2 clavier (hauteur BC).
- Variables : configurations 3, 5, 6, 8, 9, 10 (6 configurations) × 3 contextes = 18 tirages distincts.
- Contraintes : `m = b − a` ; toutes les longueurs sont en mètres ; résultat entier ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Calcule d'abord la distance totale AB en m. (clavier : `a + m`)
  2. Calcule ensuite la hauteur BC de l'arbre en m. (clavier : `(a + m) × c ÷ a`)
- Réponse : étape 1 = `b` ; étape 2 = `d`. - Unité : m.
- 3 mauvaises réponses plausibles pour l'étape 2 (séries) :
  1. Utiliser `m` à la place de `b` : `m × c ÷ a`.
  2. Ajouter `m` à `c` : `c + m`.
  3. Inverser le rapport : `a × c ÷ b`.
- Explication : On additionne d'abord AM et MB pour obtenir AB, puis on calcule la hauteur avec le produit en croix.
- Exemple chiffré complet : Config 8 (`a = 2,4 m`, `m = 4,8 m`, `c = 3,2 m`), mât de drapeau :
  - Étape 1 : AB = 2,4 + 4,8 = 7,2 m.
  - Étape 2 : BC = 7,2 × 3,2 ÷ 2,4 = 9,6 m.

**P7 · Piège**
Piège 1 : mélanger les unités.
Si AM = 2 m et MN = 160 cm, il faut d'abord tout mettre dans la même unité (160 cm = 1,6 m) avant de faire le produit en croix.

Piège 2 : oublier d'additionner les deux distances au sol.
Si l'énoncé donne AM = 2 m et MB = 5 m, la longueur AB vaut 2 + 5 = 7 m (et non 5 m).

**P8 · Je prépare mon bilan**
- Phrase 1 : Deux objets verticaux sont {{perpendiculaires}} au sol horizontal, donc ils sont {{parallèles}} entre eux.
  *Exemple : un bâton et un arbre plantés droit forment chacun un angle droit avec le sol.*
- Phrase 2 : Avant de calculer avec Thalès, toutes les longueurs doivent être dans la même {{unité}}.
  *Exemple : on convertit 160 cm en 1,6 m pour calculer en mètres.*
- Mots à trouver : perpendiculaires, parallèles, unité.
- Distracteurs : alignés, égaux, fraction.

**P9 · Bilan**
- Pour résoudre un [[problème concret]] avec Thalès :
  1. Je fais une [[figure codée]] et je mets toutes les longueurs dans la même [[unité]].
  2. Je justifie le [[parallélisme]] (ex. : deux droites perpendiculaires au sol).
  3. Si besoin, je calcule la longueur totale par une [[addition]].
  4. J'applique le théorème de Thalès et le produit en croix.
- Exemple : AM = 2 m, MB = 5 m, MN = 1,6 m :
  AB = 2 + 5 = 7
  BC = 7 × 1,6 ÷ 2 = 5,6

**P10 · Je vérifie**
1. Un poteau vertical de 150 cm fait une ombre de 2,5 m. Quelle conversion faut-il faire pour calculer en mètres ?
   - 150 cm = 1,5 m ✔
   - 150 cm = 15 m
   - 150 cm = 0,15 m
   - Aucune conversion n'est nécessaire
   *Explication : 1 m = 100 cm, donc 150 cm = 1,5 m.*

2. Un bâton vertical de 1,5 m est placé à 4 m d'un mur. L'ombre du bâton mesure 2 m. Quelle est la hauteur du mur ?
   - 4,5 m ✔
   - 3 m
   - 5,5 m
   - 6 m
   *Explication : La distance totale vaut 2 + 4 = 6 m, donc la hauteur du mur vaut 6 × 1,5 ÷ 2 = 4,5 m.*

---

## Vérification obligatoire (Lot 2 corrigé)

### 1. Recalcul de toutes les longueurs et produits en croix
- **th5 (P2 Q2)** : `5 × 8 ÷ 4 = 10`. Valide.
- **th5 (P3)** : Config 4 (`5 ; 7 ; 10` et `7 ; 9,8 ; 14`). `PR = 7 × 10 ÷ 5 = 14`. Valide.
- **th5 (P4)** : Config 5 (`5 ; 6 ; 7,5` et `8 ; 9,6 ; 12`). `AB = 5 + 3 = 8` ; `BC = 8 × 6 ÷ 5 = 9,6`. Valide.
- **th5 (P5 ex 1)** : Config 6 (`4 ; 5 ; 10 ; EF`). `EF = 5 × 10 ÷ 4 = 12,5`. Valide.
- **th5 (P5 ex 2)** : Config 9 (`5 ; 6 ; 7,5 ; 9`). `RS = 5 + 1 = 6` ; `ST = 6 × 7,5 ÷ 5 = 9`. Valide.
- **th5 (P10 Q2)** : Config 10 (`2,5 ; 6 ; 3,5 ; EG`). `EG = 6 × 3,5 ÷ 2,5 = 8,4`. Valide.
- **th6 (P2 Q1)** : `3 × 15 = 45` et `5 × 9 = 45`. Valide.
- **th6 (P3)** : Test parallèle 1 (`3 ; 7,5 ; 4 ; 10`). `3 × 10 = 30` ; `7,5 × 4 = 30`. Valide.
- **th6 (P4)** : Test parallèle 3 (`4,5 ; 7,5 ; 6 ; 10`). `4,5 × 10 = 45` ; `7,5 × 6 = 45`. Valide.
- **th6 (P5 ex 1)** : Test parallèle 4 (`2,8 ; 4,2 ; 5 ; 7,5`). `2,8 × 7,5 = 21` ; `4,2 × 5 = 21`. Valide.
- **th6 (P5 ex 2)** : Test parallèle 5 (`3,6 ; 9 ; 4,4 ; 11`). `3,6 × 11 = 39,6` ; `9 × 4,4 = 39,6`. Valide.
- **th6 (P10 Q2)** : Test parallèle 2 (`4,2 ; 6 ; 5,6 ; 8`). `4,2 × 8 = 33,6` ; `6 × 5,6 = 33,6`. Valide.
- **th7 (P2 Q1)** : `2 × 7 = 14` et `3 × 5 = 15`. Valide.
- **th7 (P3)** : Test non parallèle 1 (`4 ; 7 ; 13 ; 23`). `4 × 23 = 92` ; `7 × 13 = 91`. Valide.
- **th7 (P4)** : Test non parallèle 4 (`4,5 ; 7 ; 6,5 ; 10`). `4,5 × 10 = 45` ; `7 × 6,5 = 45,5`. Valide.
- **th7 (P5 ex 1)** : Test non parallèle 3 (`4,2 ; 6 ; 5,5 ; 8`). `4,2 × 8 = 33,6` ; `6 × 5,5 = 33`. Valide.
- **th7 (P5 ex 2)** : Test non parallèle 5 (`3,5 ; 6 ; 5,2 ; 9`). `3,5 × 9 = 31,5` ; `6 × 5,2 = 31,2`. Valide.
- **th7 (P10 Q2)** : Test non parallèle 2 (`3 ; 5 ; 5 ; 8`). `3 × 8 = 24` ; `5 × 5 = 25`. Valide.
- **th8 (P3)** : `AB = 2 + 5 = 7` ; `BC = 7 × 1,6 ÷ 2 = 5,6`. Valide.
- **th8 (P4)** : Config 7 (`5 ; 6,5 ; 8` et `9 ; 11,7 ; 14,4`). `ST = 9 × 8 ÷ 5 = 14,4`. Valide.
- **th8 (P5 ex 1)** : Config 5 (`5 ; 8 ; 6 ; 9,6`). `8 × 6 ÷ 5 = 9,6`. Valide.
- **th8 (P5 ex 2)** : Config 8 (`2,4 ; 7,2 ; 3,2 ; 9,6`). `AB = 2,4 + 4,8 = 7,2` ; `BC = 7,2 × 3,2 ÷ 2,4 = 9,6`. Valide.
- **th8 (P10 Q2)** : `AB = 2 + 4 = 6` ; `hauteur = 6 × 1,5 ÷ 2 = 4,5`. Valide.

### 2. Vérification des QCM, réponses et règles
- 4 choix strictement distincts dans chaque question, une seule bonne réponse.
- Aucune réponse d'un quiz `P10` n'est donnée dans une page précédente.
- Aucune égalité écrite avant vérification dans `th6` et `th7`.
- Condition d'alignement dans le même ordre présente dans `th6`.
- Aucun papillon, aucun Pythagore, aucun LaTeX ni signe `$`.