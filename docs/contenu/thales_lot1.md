# Thalès, lot 1 : 4e (th1 à th4), intégré le 28/12/2026 (build 124)

Texte de Gemini, puis corrections validées par le propriétaire. **Version finale : `js/2-course-thal.js`** (cours) et `js/2-thal.js` (exercices tirés au hasard). Rédaction à suivre : voir `thales_decoupage.md`.

## Corrections
- **Partout** : points alignés et droites parallèles, « d'après le théorème de Thalès » ; je sais que, j'utilise, je conclus.
- **th1** : rappel 1 changé (un point appartenait à deux segments proposés) ; mot piège « côté » au lieu de « angle » ; la définition précise que les deux autres sommets sont sur les côtés du grand triangle ; quiz 2 raccourci.
- **th2** : découverte en trois écrans ; « elles ne sont pas parallèles » et « on ne sait pas » sont deux réponses différentes ; théorème admis, vérifié sur un second exemple (1,6) ; démonstration par les aires facultative, limitée à AM, AB, AN et AC ; quiz 2 sur un cas concret.
- **th3** : page « Démonstration » retirée ; étape 1 : la bonne réponse cite les points alignés et les droites parallèles.
- **th4** : page « Démonstration » retirée (l'écran 4 justifie le signe « = ») ; un exemple avec la longueur cherchée au numérateur (IJ = 4 × 12,5 ÷ 5 = 10).
- **Exercices** : mauvaises réponses toujours différentes et positives ; une configuration (2,4 ; 3,2) écartée pour deux longueurs trop proches sur la figure.

---

# Texte reçu

# Chapitre Thalès — Lot 1 : leçons th1 à th4 (4e)

---

### LEÇON th1 — Triangles emboîtés et côtés correspondants
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras reconnaître deux triangles emboîtés partageant un sommet et associer leurs côtés correspondants.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 4e : « le théorème de Thalès et sa réciproque dans la configuration des triangles emboîtés »)
- Prérequis : Triangles, alignement de points, droites parallèles.

**P1 · Objectif**
Dans cette leçon, tu vas apprendre à repérer deux triangles emboîtés sur une figure.
Tu sauras associer chaque côté du petit triangle au côté correspondant du grand triangle.

**P2 · Rappel**
1. Sur une figure, les points R, U et S sont alignés dans cet ordre. Le point U appartient donc au segment :
   - [RS] ✔
   - [ST]
   - [RT]
   - [UV]
   *Explication : Si trois points sont alignés dans l'ordre R, U, S, alors U est situé entre R et S, donc sur [RS].*

2. Un triangle possède exactement :
   - 3 sommets et 3 côtés ✔
   - 3 sommets et 4 côtés
   - 4 sommets et 3 côtés
   - 2 sommets et 3 côtés
   *Explication : Un triangle est une figure fermée qui a toujours 3 sommets et 3 côtés.*

**P3 · Je découvre**
[figure : triangle RST ; sommet commun R à gauche ; U sur [RS] ; V sur [RT] ; (UV) // (ST) ; aucune longueur ; codage : [RU] et [RS] en bleu trait plein, [RV] et [RT] en vert tirets, [UV] et [ST] en orange pointillés]

① On repère le **sommet commun** : c'est le point R.
② On nomme les deux triangles emboîtés : le petit triangle RUV et le grand triangle RST.
③ On associe les **côtés correspondants** :
- Sur la droite (RS), le côté [RU] correspond au côté [RS] (bleu, trait plein).
- Sur la droite (RT), le côté [RV] correspond au côté [RT] (vert, tirets).
- Les côtés parallèles [UV] et [ST] se correspondent (orange, pointillés).

**P4 · Pas à pas**
[figure : triangle KLM ; sommet commun K en bas à droite ; I sur [KL] ; J sur [KM] ; (IJ) // (LM) ; aucune longueur ; codage : [KI] et [KL] en bleu trait plein, [KJ] et [KM] en vert tirets, [IJ] et [LM] en orange pointillés]

- **Étape 1** : Repère le sommet commun aux deux triangles. C'est le point K.
- **Étape 2** : Nomme le petit triangle (KIJ) et le grand triangle (KLM).
- **Étape 3** : Suis chaque droite partant de K pour associer les côtés : [KI] avec [KL], puis [KJ] avec [KM].
- **Étape 4** : Associe les deux côtés parallèles : [IJ] avec [LM].

**P5 · À toi (Exercice 1 — Associer un côté)**
- Énoncé type : « Sur cette figure, les triangles {S}{P1}{P2} et {S}{G1}{G2} sont emboîtés, avec ({P1}{P2}) // ({G1}{G2}). Quel côté du grand triangle correspond au côté [{CotePetit}] ? »
  (3 variantes de contexte : figure orientée sommet en haut, sommet à gauche, sommet en bas à droite)
- Format de réponse : QCM 4 choix
- Variables :
  - Lettres du triangle ∈ {(R, U, V, S, T), (A, M, N, B, C), (E, H, K, F, G), (P, I, J, Q, R), (D, L, O, F, G), (K, X, Y, L, M)} (6 jeux de lettres)
  - Côté demandé ∈ {côté 1 partant du sommet, côté 2 partant du sommet, côté parallèle} (3 côtés)
- Contraintes : 6 × 3 = 18 tirages distincts. Aucune longueur affichée.
- Réponse : le côté correspondant du grand triangle (`[SG1]`, `[SG2]` ou `[G1G2]`). - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Changer de droite : l'autre côté du grand triangle partant de S (`[SG2]` si on demande `[SG1]`, ou `[SG1]` sinon).
  2. Le morceau restant qui n'est pas un côté du triangle (`[P1G1]` ou `[P2G2]`).
  3. Le côté parallèle du grand triangle (`[G1G2]`), ou un côté du petit triangle (`[SP2]`) si on demande le côté parallèle.
- Explication : Deux côtés correspondants partent du sommet commun sur la même droite, ou sont les deux côtés parallèles.
- Exemple chiffré complet : [figure : triangle DEF ; sommet commun D en haut ; L sur [DE] ; O sur [DF] ; (LO) // (EF)] Question : Quel côté correspond à [DL] ? Choix : [DE] ✔ | [DF] | [LE] | [EF].

**P5 · À toi (Exercice 2 — Trouver l'erreur)**
- Énoncé type : « Sur cette figure, {P1} appartient à [{S}{G1}], {P2} appartient à [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). Quelle affirmation est fausse ? »
  (3 variantes d'orientation de la figure)
- Format de réponse : QCM 4 choix
- Variables : 6 jeux de lettres × 3 types d'affirmation fausse = 18 tirages distincts.
- Contraintes : 3 affirmations vraies (sommet commun, deux paires de côtés correspondants) et 1 affirmation fausse.
- Réponse : l'affirmation fausse (ex. : « [P1G1] est un côté du grand triangle » ou « [SP1] correspond à [SG2] »). - Unité : aucune.
- 3 mauvaises réponses plausibles : les 3 affirmations vraies sur la figure.
- Explication : Un côté du grand triangle part toujours du sommet commun ou relie les deux autres sommets du grand triangle.
- Exemple chiffré complet : [figure : triangle PQR ; sommet commun P à gauche ; I sur [PQ] ; J sur [PR] ; (IJ) // (QR)] Choix : [IQ] est un côté du grand triangle ✔ | Le sommet commun est P | [PI] correspond à [PQ] | [IJ] correspond à [QR].

**P7 · Piège**
[figure : triangle RST ; sommet commun R à gauche ; U sur [RS] ; V sur [RT] ; (UV) // (ST)]

Piège 1 : le segment [US] n'est pas un côté du grand triangle RST.
Le côté du grand triangle qui correspond à [RU] est le côté entier [RS].

Piège 2 : ne change jamais de droite.
Le côté [RU] est sur la droite (RS), donc il ne correspond pas au côté [RT].

**P8 · Je prépare mon bilan**
- Phrase 1 : Deux triangles emboîtés partagent un même {{sommet}}.
  *Exemple : RUV et RST partagent le point R.*
- Phrase 2 : Deux côtés correspondants sont portés par la même {{droite}} ou sont {{parallèles}}.
  *Exemple : [RU] et [RS] sont alignés ; [UV] et [ST] ne se coupent pas.*
- Mots à trouver : sommet, droite, parallèles.
- Distracteurs : milieu, angle, perpendiculaires.

**P9 · Bilan**
- Deux [[triangles emboîtés]] partagent un [[sommet commun]].
- Chaque côté du petit triangle correspond à un côté du grand triangle.
- Deux [[côtés correspondants]] sont sur la même droite ou sont parallèles.
- Exemple : dans RST avec U sur [RS], V sur [RT] et (UV) // (ST),
  [RU] correspond à [RS], [RV] à [RT] et [UV] à [ST].

**P10 · Je vérifie**
1. [figure : triangle FGH ; sommet commun F en haut ; A sur [FG] ; B sur [FH] ; (AB) // (GH)]
   Quel est le côté du grand triangle qui correspond au côté [FB] ?
   - [FH] ✔
   - [FG]
   - [BH]
   - [GH]
   *Explication : Les points F, B et H sont alignés, donc [FB] et [FH] sont sur la même droite.*

2. Sur la même figure, quelles affirmations sont exactes ? *(plusieurs réponses possibles)*
   - Le sommet commun est F ✔
   - [AB] correspond à [GH] ✔
   - [AG] est un côté du grand triangle
   - [FA] correspond à [FH]
   *Explication : F est le sommet commun et (AB) // (GH), tandis que [AG] n'est pas un côté du triangle FGH et [FA] n'est pas sur (FH).*

---

### LEÇON th2 — Le tableau de Thalès
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras ranger les longueurs de deux triangles emboîtés dans un tableau et énoncer que le parallélisme entraîne la proportionnalité.
- Programme : « Faire le lien entre la proportionnalité et certaines configurations ou transformations géométriques (agrandissement réduction, triangles semblables, homothéties). » — BO 2020, cycle 4
- Prérequis : th1, reconnaître un tableau de proportionnalité (p8), agrandissement et réduction (p16).

**P1 · Objectif**
Dans cette leçon, tu vas ranger les longueurs de deux triangles emboîtés dans un tableau.
Tu vas découvrir le théorème de Thalès : quand les droites sont parallèles, ce tableau est un tableau de proportionnalité.

**P2 · Rappel**
1. Voici un tableau : première ligne 3 et 5 ; deuxième ligne 6 et 10. Est-ce un tableau de proportionnalité ?
   - Oui, on multiplie la première ligne par 2 ✔
   - Non, car on ajoute 3 à la première colonne
   - Non, car 10 n'est pas le triple de 5
   - Oui, car on ajoute 2 pour passer d'une colonne à l'autre
   *Explication : On vérifie les quotients : 6 ÷ 3 = 2 et 10 ÷ 5 = 2, donc c'est bien une situation de proportionnalité.*

2. Pour passer d'une figure à son agrandissement, on :
   - multiplie toutes les longueurs par un même nombre supérieur à 1 ✔
   - ajoute un même nombre à toutes les longueurs
   - divise toutes les longueurs par un nombre supérieur à 1
   - multiplie seulement deux côtés sur trois
   *Explication : Un agrandissement conserve les proportions en multipliant toutes les longueurs par un même coefficient supérieur à 1.*

**P3 · Je découvre**
[figure : triangle EFG ; sommet commun E en bas à gauche ; H sur [EF] ; K sur [EG] ; (HK) // (FG) ; EH = 4 cm ; EF = 6 cm ; HK = 8 cm ; FG = 12 cm ; codage : [EH] et [EF] en bleu trait plein, [HK] et [FG] en orange pointillés]

① On range les longueurs dans un tableau : le petit triangle EHK en première ligne, le grand triangle EFG en deuxième ligne. Chaque colonne contient deux côtés correspondants.

| Petit triangle EHK | EH = 4 | HK = 8 |
| :--- | :---: | :---: |
| Grand triangle EFG | EF = 6 | FG = 12 |

② On calcule les quotients pour passer de la ligne 1 à la ligne 2 :
6 ÷ 4 = 1,5
12 ÷ 8 = 1,5

③ **Théorème de Thalès** : dans deux triangles emboîtés, si les deux côtés qui ne partent pas du sommet commun sont parallèles, alors les longueurs des deux triangles sont proportionnelles.
Le grand triangle EFG est un agrandissement du petit triangle EHK.

**P4 · Pas à pas**
[figure : triangle BCD ; sommet commun B en haut à droite ; M sur [BC] ; N sur [BD] ; (MN) // (CD) ; BM = 5 cm ; BC = 8 cm ; BN = 6 cm ; BD = 9,6 cm ; codage : [BM] et [BC] en bleu trait plein, [BN] et [BD] en vert tirets]

- **Étape 1** : Vérifie que l'énoncé indique que les droites sont parallèles. Ici, (MN) // (CD).
- **Étape 2** : Place le petit triangle BMN en ligne 1 et le grand triangle BCD en ligne 2.
- **Étape 3** : Range chaque paire de côtés correspondants dans la même colonne : BM avec BC, puis BN avec BD.

| Petit triangle BMN | BM = 5 | BN = 6 |
| :--- | :---: | :---: |
| Grand triangle BCD | BC = 8 | BD = 9,6 |

- **Étape 4** : Comme (MN) // (CD), le théorème de Thalès affirme que ce tableau est un tableau de proportionnalité.

**P5 · À toi (Exercice 1 — Choisir le bon tableau)**
- Énoncé type : « Sur cette figure, {P1} est sur [{S}{G1}], {P2} est sur [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). On donne {S}{P1} = {a} cm, {S}{G1} = {b} cm, {P1}{P2} = {c} cm et {G1}{G2} = {d} cm. Quel tableau est correct ? »
  (3 variantes : deux côtés issus du sommet ; un côté issu du sommet et les côtés parallèles ; trois colonnes avec une case « ? »)
- Format de réponse : QCM 4 choix
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations) × 3 choix de paires de colonnes = 18 tirages distincts. Lettres variées à chaque tirage.
- Contraintes : toutes les longueurs sont en cm et strictement différentes entre elles dans le tableau.
- Réponse : tableau avec petit triangle en ligne 1 (`a`, `c`) et grand triangle en ligne 2 (`b`, `d`). - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Mélanger les deux triangles sur une même ligne : ligne 1 (`a`, `d`), ligne 2 (`b`, `c`).
  2. Associer des côtés qui ne se correspondent pas : ligne 1 (`a`, `c`), ligne 2 (`d`, `b`).
  3. Mettre la différence `b − a` (le morceau restant) à la place de `b` : ligne 1 (`a`, `c`), ligne 2 (`b − a`, `d`).
- Explication : La première ligne contient uniquement les côtés du petit triangle, la deuxième ceux du grand triangle, avec deux côtés correspondants par colonne.
- Exemple chiffré complet : Config 6 (`4 ; 5 ; 8 ; 10`), triangle PQR, I sur [PQ], J sur [PR], (IJ) // (QR), PI = 4 cm, PQ = 5 cm, PJ = 8 cm, PR = 10 cm.
  - Bon choix ✔ : Ligne 1 : 4 | 8 ; Ligne 2 : 5 | 10.
  - Faux 1 : Ligne 1 : 4 | 10 ; Ligne 2 : 5 | 8.
  - Faux 2 : Ligne 1 : 4 | 8 ; Ligne 2 : 10 | 5.
  - Faux 3 : Ligne 1 : 4 | 8 ; Ligne 2 : 1 | 10.

**P5 · À toi (Exercice 2 — Peut-on utiliser le théorème ?)**
- Énoncé type : « On observe la figure décrite ci-dessous. Peut-on affirmer que le tableau des longueurs est un tableau de proportionnalité grâce au théorème de Thalès ? »
  (3 variantes : droites parallèles annoncées ; droites non parallèles ; rien n'est dit sur le parallélisme)
- Format de réponse : QCM 4 choix
- Variables : 6 jeux de lettres × 3 situations = 18 tirages distincts.
- Contraintes : l'élève ne devine jamais le parallélisme sur la figure.
- Réponse : « Oui, car les droites sont parallèles » (si annoncé) ou « Non, car on ne sait pas si les droites sont parallèles » (sinon). - Unité : aucune.
- 3 mauvaises réponses plausibles : réponses reposant sur l'aspect visuel (« Oui, elles ont l'air parallèles sur la figure »), sur le seul alignement des points, ou sur une négation fausse.
- Explication : Le théorème de Thalès ne s'applique que si l'énoncé indique que les deux droites sont parallèles.
- Exemple chiffré complet : [figure : triangle UVW ; A sur [UV] ; B sur [UW] ; les droites (AB) et (VW) ne sont pas parallèles]
  - Non, car (AB) et (VW) ne sont pas parallèles ✔
  - Oui, car A est sur [UV] et B est sur [UW]
  - Oui, car les deux triangles partagent le sommet U
  - Non, car on ne connaît pas la longueur VW

**P6 · Démonstration**
**Statut** : théorème admis en 4e, vérifié sur un exemple.
Dans le triangle EFG avec (HK) // (FG), on a vérifié que :
6 ÷ 4 = 1,5
12 ÷ 8 = 1,5
Les quotients sont égaux : le tableau est bien un tableau de proportionnalité.

**P6 bis · Pour aller plus loin (facultative — Démonstration par les aires)**
- **Écran 1** : [figure 1 : triangle ABC ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; triangles BMN et CMN coloriés]
  Les triangles BMN et CMN ont la même base [MN] et la même hauteur entre les parallèles : ils ont la même aire.
  En ajoutant l'aire de AMN, les triangles ABN et ACM ont aussi la même aire.
- **Écran 2** : [figure 2 : même triangle ABC ; hauteur issue de N dans AMN et ABN ; hauteur issue de M dans AMN et ACM]
  AMN et ABN ont la même hauteur issue de N : le rapport de leurs aires vaut celui de leurs bases AM et AB.
  De même, pour AMN et ACM, le rapport de leurs aires vaut celui des bases AN et AC.
- **Écran 3** : [figure 3 : même triangle ABC ; égalité des aires ABN et ACM mise en évidence]
  Comme les triangles ABN et ACM ont la même aire, les rapports des bases sont égaux.
  Les longueurs des côtés correspondants sont donc proportionnelles.

**P7 · Piège**
[figure : triangle LMN ; sommet commun L en haut ; P sur [LM] ; Q sur [LN] ; (PQ) et (MN) ne sont clairement pas parallèles ; LP = 3 cm ; LM = 6 cm ; LQ = 4 cm ; LN = 10 cm]

Si les droites (PQ) et (MN) ne sont pas parallèles, on ne peut pas utiliser le théorème de Thalès.
Ici :
6 ÷ 3 = 2
10 ÷ 4 = 2,5
2 ≠ 2,5 : le tableau n'est pas un tableau de proportionnalité.

**P8 · Je prépare mon bilan**
- Phrase 1 : Dans notre tableau de Thalès, la première ligne contient les côtés du {{petit}} triangle et la deuxième ceux du grand triangle.
  *Exemple : ligne 1 : EH = 4 et HK = 8 ; ligne 2 : EF = 6 et FG = 12.*
- Phrase 2 : Si les deux droites sont {{parallèles}}, alors le tableau est un tableau de {{proportionnalité}}.
  *Exemple : comme (HK) // (FG), on multiplie la ligne 1 par 1,5 pour obtenir la ligne 2.*
- Mots à trouver : petit, parallèles, proportionnalité.
- Distracteurs : grand, perpendiculaires, addition.

**P9 · Bilan**
- Dans deux [[triangles emboîtés]], on range les longueurs dans un [[tableau]].
- Ligne 1 : côtés du petit triangle. Ligne 2 : côtés correspondants du grand triangle.
- [[Théorème de Thalès]] : si les droites sont [[parallèles]], alors le tableau est un [[tableau de proportionnalité]].
- Sans droites parallèles, on ne peut pas utiliser ce théorème.
- Exemple : avec (HK) // (FG), EH = 4, EF = 6, HK = 8 et FG = 12, le coefficient d'agrandissement vaut 1,5.

**P10 · Je vérifie**
1. Dans un triangle ABC avec M sur [AB], N sur [AC] et (MN) // (BC), quelle longueur place-t-on sous AM dans le tableau ?
   - AB ✔
   - MB
   - AC
   - BC
   *Explication : Le côté correspondant à [AM] dans le grand triangle est le côté entier [AB].*

2. Dans un triangle RST avec U sur [RS] et V sur [RT], les droites (UV) et (ST) ne sont pas parallèles. Que peut-on dire ?
   - On ne peut pas utiliser le théorème de Thalès ✔
   - Le tableau est quand même proportionnel
   - On peut calculer ST avec un produit en croix
   - Le triangle RST est un agrandissement de RUV
   *Explication : Le parallélisme est indispensable pour avoir une situation de proportionnalité.*

---

### LEÇON th3 — Calculer une longueur avec le tableau
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras calculer une longueur manquante à l'aide du tableau de Thalès et d'un produit en croix justifié par le parallélisme.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4 (complément hors BO : Éduscol, attendus de 4e : « Dans le cadre d'un agrandissement-réduction ou dans une configuration de Thalès, il sait calculer une longueur manquante en utilisant la proportionnalité. »)
- Prérequis : th2, quatrième proportionnelle et produits en croix (p12).

**P1 · Objectif**
Dans cette leçon, tu vas calculer une longueur manquante dans deux triangles emboîtés.
Tu apprendras d'abord à justifier pourquoi tu as le droit d'utiliser le produit en croix.

**P2 · Rappel**
1. Dans un tableau de proportionnalité, la ligne 1 contient 3 et 7, la ligne 2 contient 6 et un nombre inconnu. Quel calcul donne le nombre inconnu ?
   - 6 × 7 ÷ 3 ✔
   - 6 + 7 − 3
   - 3 × 7 ÷ 6
   - 6 × 3 ÷ 7
   *Explication : On multiplie les deux nombres connus en diagonale (6 et 7), puis on divise par le troisième nombre (3).*

2. Pour calculer une longueur avec un produit en croix dans le tableau de Thalès, quelle condition doit être vraie ?
   - Les deux droites sont parallèles ✔
   - Le triangle est rectangle
   - Les longueurs sont des nombres entiers
   - Le sommet commun est en haut de la figure
   *Explication : Ce sont les droites parallèles qui garantissent que le tableau est un tableau de proportionnalité.*

**P3 · Je découvre**
[figure : triangle ABC ; sommet commun A en haut ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; AM = 5 cm ; AB = 9 cm ; MN = 6,5 cm ; BC cherché ; codage : [AM] et [AB] en bleu trait plein, [MN] et [BC] en orange pointillés]

① **Je justifie** : les droites (MN) et (BC) sont parallèles. D'après le théorème de Thalès, le tableau est un tableau de proportionnalité.
② **Je remplis le tableau** :

| Petit triangle AMN | AM = 5 | MN = 6,5 |
| :--- | :---: | :---: |
| Grand triangle ABC | AB = 9 | BC ? |

③ **Je calcule** avec un produit en croix en une seule ligne :
BC = 9 × 6,5 ÷ 5 = 11,7
La longueur BC mesure 11,7 cm.

**P4 · Pas à pas**
[figure : triangle PQR ; sommet commun P à gauche ; I sur [PQ] ; J sur [PR] ; (IJ) // (QR) ; PI = 5 cm ; PQ = 6 cm ; QR = 9 cm ; IJ cherché ; codage : [PI] et [PQ] en bleu trait plein, [IJ] et [QR] en orange pointillés]

- **Étape 1** : Justifie le droit d'utiliser le produit en croix. Les droites (IJ) et (QR) sont parallèles, donc le tableau est un tableau de proportionnalité.
- **Étape 2** : Range les 4 longueurs dans le tableau : ligne 1 (`PI = 5` et `IJ ?`), ligne 2 (`PQ = 6` et `QR = 9`).
- **Étape 3** : Repère les deux nombres connus en diagonale (`5` et `9`) et le troisième nombre (`6`).
- **Étape 4** : Écris le calcul en une ligne :
  IJ = 5 × 9 ÷ 6 = 7,5
  La longueur IJ mesure 7,5 cm.

**P5 · À toi (Exercice 1 — Direct, clavier)**
- Énoncé type : « Sur cette figure, les droites ({P1}{P2}) et ({G1}{G2}) sont parallèles. Le tableau de Thalès est déjà rempli. Calcule la longueur {Cherche} en cm. »
  (3 variantes de contexte : figure avec sommet en haut, à gauche, en bas à droite)
- Format de réponse : saisie nombre au clavier (nombre entier ou décimal à 1 chiffre après la virgule)
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations). Pour chacune, on choisit 2 colonnes parmi 3, et on masque l'une des 4 cases (soit un côté du grand triangle, soit un côté du petit triangle).
- Contraintes : 6 configurations × 4 tirages de case masquée = 24 tirages distincts. Résultat entier ou décimal à 1 chiffre après la virgule (ex. : `9,6`, `12`, `12,5`, `10,8`, `8,4`, `7,5`).
- Réponse : produit des deux nombres connus en diagonale divisé par le troisième. - Unité : cm.
- 3 mauvaises réponses plausibles (pour les séries) :
  1. Ajouter au lieu de multiplier : ex. `c + (b − a)`.
  2. Croiser les mauvais nombres : ex. `a × c ÷ b` (au lieu de `b × c ÷ a`).
  3. Mélanger les deux triangles : ex. `a × b ÷ c`.
- Explication : Comme les droites sont parallèles, on utilise le produit en croix en multipliant les deux nombres en diagonale puis en divisant par le troisième.
- Exemple chiffré complet : Config 5 (`5 ; 8 ; 6 ; 9,6`), triangle DEF, L sur [DE], O sur [DF], (LO) // (EF), DL = 5 cm, DE = 8 cm, DO = 6 cm, DF cherché.
  - Calcul : DF = 8 × 6 ÷ 5 = 9,6 cm.
  - Faux 1 (addition) : 9 cm.
  - Faux 2 (mauvaise diagonale) : 3,8 cm.
  - Faux 3 (mélange) : 6,7 cm.

**P5 · À toi (Exercice 2 — En étapes, clavier)**
- Énoncé type : « Sur cette figure, {P1} appartient à [{S}{G1}], {P2} appartient à [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). Calcule la longueur {Cherche} en cm. »
  (3 variantes d'orientation et de lettres)
- Format de réponse : Étape 1 en QCM 4 choix ; Étape 2 en saisie nombre au clavier.
- Variables : configurations 5, 6, 9, 10 du découpage (coefficient non entier) × 4 cases masquées possibles = 16 tirages distincts.
- Contraintes : toutes les longueurs sont en cm ; résultat entier ou à 1 chiffre après la virgule.
- Sous-questions :
  1. Pourquoi a-t-on le droit d'utiliser le produit en croix dans le tableau ? (4 choix : « Car ({P1}{P2}) // ({G1}{G2}), donc le tableau est un tableau de proportionnalité » ✔ | « Car les points sont alignés » | « Car le triangle est grand » | « Car on connaît trois longueurs »)
  2. Calcule la longueur {Cherche} en cm. (clavier)
- Réponse : étape 1 = parallélisme → proportionnalité ; étape 2 = résultat du produit en croix. - Unité : cm.
- 3 mauvaises réponses plausibles pour l'étape 2 : addition au lieu de multiplication, mauvaise diagonale, mélange des deux triangles.
- Explication : Les droites parallèles justifient la proportionnalité du tableau, ce qui autorise le produit en croix.
- Exemple chiffré complet : Config 10 (`2,5 ; 6 ; 3,5 ; 8,4`), triangle KLM, U sur [KL], V sur [KM], (UV) // (LM), KU = 2,5 cm, KL = 6 cm, KV = 3,5 cm, KM cherché.
  - Étape 1 : Car (UV) // (LM), donc le tableau est un tableau de proportionnalité ✔.
  - Étape 2 : KM = 6 × 3,5 ÷ 2,5 = 8,4 cm.

**P6 · Démonstration**
**Statut** : méthode justifiée par le théorème de Thalès (admis en th2) et la propriété des produits en croix (p12).
Dans un tableau de proportionnalité, on peut calculer une quatrième proportionnelle en multipliant les deux nombres connus en diagonale puis en divisant par le troisième.
Exemple : avec 5 et 6,5 en ligne 1, 9 et BC en ligne 2 :
BC = 9 × 6,5 ÷ 5 = 11,7

**P7 · Piège**
[figure : triangle ABC ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; AM = 5 cm ; AB = 9 cm ; MN = 6,5 cm ; BC cherché]

Erreur fréquente : ajouter la même longueur au lieu de multiplier.
Dire « pour passer de 5 à 9 on ajoute 4, donc BC = 6,5 + 4 = 10,5 » est faux.
Dans une situation de proportionnalité, on multiplie et on divise :
BC = 9 × 6,5 ÷ 5 = 11,7

**P8 · Je prépare mon bilan**
- Phrase 1 : Comme les droites sont {{parallèles}}, le tableau de Thalès est un tableau de {{proportionnalité}}.
  *Exemple : avec (MN) // (BC), on peut calculer BC dans le tableau.*
- Phrase 2 : Pour calculer la longueur manquante, on utilise un {{produit en croix}}.
  *Exemple : BC = 9 × 6,5 ÷ 5 = 11,7.*
- Mots à trouver : parallèles, proportionnalité, produit en croix.
- Distracteurs : perpendiculaires, addition, périmètre.

**P9 · Bilan**
- Pour calculer une longueur avec le [[tableau de Thalès]] :
  1. Je vérifie que les droites sont [[parallèles]].
  2. Le tableau est donc un [[tableau de proportionnalité]].
  3. Je calcule la longueur manquante par un [[produit en croix]] en une ligne.
- Exemple : AM = 5, AB = 9, MN = 6,5 et (MN) // (BC) :
  BC = 9 × 6,5 ÷ 5 = 11,7

**P10 · Je vérifie**
1. [figure : triangle RST ; U sur [RS] ; V sur [RT] ; (UV) // (ST) ; RU = 4 cm ; RS = 5 cm ; UV = 10 cm ; ST cherché]
   Quel calcul donne la longueur ST ?
   - 5 × 10 ÷ 4 ✔
   - 4 × 10 ÷ 5
   - 10 + 1
   - 4 × 5 ÷ 10
   *Explication : Dans le tableau, 5 et 10 sont en diagonale, donc on multiplie 5 par 10 puis on divise par 4.*

2. [figure : triangle GHI ; A sur [GH] ; B sur [GI] ; (AB) // (HI) ; GA = 2,5 cm ; GH = 6 cm ; AB = 4,5 cm ; HI cherché]
   Quelle est la longueur HI ?
   - 10,8 cm ✔
   - 8 cm
   - 1,9 cm
   - 3,3 cm
   *Explication : On effectue le produit en croix : 6 × 4,5 ÷ 2,5 = 27 ÷ 2,5 = 10,8 cm.*

---

### LEÇON th4 — Du tableau aux fractions
- Niveau : 4e      - Facultative : non
- Objectif : Tu sauras traduire un tableau de Thalès en égalité de trois fractions et vérifier que le produit en croix reste identique.
- Programme : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » — BO 2020, cycle 4
- Prérequis : th3.

**P1 · Objectif**
Dans cette leçon, tu vas passer du tableau de Thalès à l'écriture avec des fractions.
Tu vas voir que le produit en croix reste exactement le même.

**P2 · Rappel**
1. Dans un tableau de Thalès, que place-t-on dans une même colonne ?
   - Deux côtés correspondants ✔
   - Deux côtés du petit triangle
   - Deux côtés du grand triangle
   - Un côté et un angle
   *Explication : Chaque colonne associe un côté du petit triangle et le côté correspondant du grand triangle.*

2. Dans la fraction 4/10, quel nombre est le dénominateur ?
   - 10 ✔
   - 4
   - 0,4
   - 14
   *Explication : Dans une fraction, le numérateur est au-dessus du trait de fraction (4) et le dénominateur est en dessous (10).*

**P3.1 · Écran 1 : Rappel du tableau**
[figure : triangle ABC ; sommet commun A en haut ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; lettres et couleurs seulement, aucune longueur sur la figure ; codage : [AM] et [AB] en bleu trait plein, [AN] et [AC] en vert tirets, [MN] et [BC] en orange pointillés]

Voici la figure et le tableau de Thalès déjà connu (longueurs en cm) :

| Petit triangle AMN | AM = 4 | AN = 6 | MN = 5 |
| :--- | :---: | :---: | :---: |
| Grand triangle ABC | AB = 10 | AC = 15 | BC ? |

**P3.2 · Écran 2 : Ce qui reste identique**
Observe les trois colonnes verticales du tableau.
Chaque colonne regroupe deux côtés correspondants de même couleur :
- Colonne bleue : AM et AB
- Colonne verte : AN et AC
- Colonne orange : MN et BC

**P3.3 · Écran 3 : Du trait du tableau aux traits de fraction**
Le trait horizontal qui sépare les deux lignes du tableau se coupe en trois traits de fraction.
Chaque colonne devient une fraction :
- AM/AB (colonne bleue)
- AN/AC (colonne verte)
- MN/BC (colonne orange)

**P3.4 · Écran 4 : Pourquoi le signe « = » ?**
Les droites (MN) et (BC) sont parallèles.
D'après le théorème de Thalès, le tableau est un tableau de proportionnalité, donc les trois quotients sont égaux :
AM/AB = AN/AC = MN/BC
On peut le contrôler sur les deux colonnes connues :
4 ÷ 10 = 0,4
6 ÷ 15 = 0,4

**P3.5 · Écran 5 : Remplacement par les nombres**
Sous le tableau, on remplace les lettres par les longueurs connues, en gardant les mêmes positions et les mêmes couleurs :
4/10 = 6/15 = 5/BC

**P3.6 · Écran 6 : Le produit en croix ne change pas**
On garde seulement les deux fractions utiles pour calculer BC :
4/10 = 5/BC
Les deux nombres connus en diagonale (10 et 5) et le troisième nombre (4) sont exactement au même endroit que dans le tableau.

**P3.7 · Écran 7 : Le calcul unique**
Le produit en croix donne le même calcul dans les deux écritures :
BC = 10 × 5 ÷ 4 = 12,5
La longueur BC mesure 12,5 cm.

**P3.8 · Écran 8 : Ce qui change et ce qui reste identique**
Ce qui change : on n'a plus besoin de tracer les cases du tableau.
Ce qui reste identique :
- le petit triangle au numérateur, le grand triangle au dénominateur ;
- le produit en croix en une seule ligne.

**P5 · À toi (Exercice 1 — Choisir la bonne égalité de fractions)**
- Énoncé type : « Sur cette figure, {P1} est sur [{S}{G1}], {P2} est sur [{S}{G2}] et ({P1}{P2}) // ({G1}{G2}). Quelle égalité de fractions correspond au tableau de Thalès ? »
  (3 variantes d'orientation de la figure)
- Format de réponse : QCM 4 choix
- Variables : 6 jeux de lettres × 3 variantes d'ordre des colonnes = 18 tirages distincts.
- Contraintes : petit triangle au numérateur, grand triangle au dénominateur.
- Réponse : `{S}{P1}/{S}{G1} = {S}{P2}/{S}{G2} = {P1}{P2}/{G1}{G2}`. - Unité : aucune.
- 3 mauvaises réponses plausibles :
  1. Fraction inversée : `{S}{P1}/{S}{G1} = {S}{G2}/{S}{P2} = {P1}{P2}/{G1}{G2}`.
  2. Morceau restant au dénominateur : `{S}{P1}/{P1}{G1} = {S}{P2}/{P2}{G2} = {P1}{P2}/{G1}{G2}`.
  3. Côtés qui ne se correspondent pas : `{S}{P1}/{S}{G2} = {S}{P2}/{S}{G1} = {P1}{P2}/{G1}{G2}`.
- Explication : Chaque fraction associe un côté du petit triangle au numérateur et le côté correspondant du grand triangle au dénominateur.
- Exemple chiffré complet : [figure : triangle EFG ; H sur [EF] ; K sur [EG] ; (HK) // (FG)]
  - EH/EF = EK/EG = HK/FG ✔
  - EH/EF = EG/EK = HK/FG
  - EH/HF = EK/KG = HK/FG
  - EH/EG = EK/EF = HK/FG

**P5 · À toi (Exercice 2 — Calculer une longueur au clavier)**
- Énoncé type : « Dans le triangle {S}{G1}{G2}, les droites ({P1}{P2}) et ({G1}{G2}) sont parallèles. On a écrit l'égalité {a}/{b} = {c}/{Cherche} (ou {a}/{b} = {Cherche}/{d}). Calcule {Cherche} en cm. »
  (3 variantes de lettres et de position de l'inconnue)
- Format de réponse : saisie nombre au clavier (nombre entier ou à 1 chiffre après la virgule)
- Variables : configurations 3, 5, 6, 8, 9, 10 du découpage (6 configurations) × 4 positions possibles de l'inconnue = 24 tirages distincts.
- Contraintes : résultat entier ou décimal à 1 chiffre après la virgule.
- Réponse : résultat du produit en croix en une ligne. - Unité : cm.
- 3 mauvaises réponses plausibles (pour les séries) :
  1. Ajouter au lieu de multiplier.
  2. Croiser les mauvais nombres.
  3. Mélanger numérateur et dénominateur.
- Explication : Dans une égalité de deux fractions, on calcule la longueur manquante avec le produit en croix.
- Exemple chiffré complet : Config 9 (`5 ; 6 ; 9 ; 10,8`), triangle PQR, I sur [PQ], J sur [PR], (IJ) // (QR), égalité 5/6 = 9/QR.
  - Calcul : QR = 6 × 9 ÷ 5 = 10,8 cm.
  - Faux 1 (addition) : 10 cm.
  - Faux 2 (mauvaise diagonale) : 7,5 cm.
  - Faux 3 (mélange) : 3,3 cm.

**P6 · Démonstration**
**Statut** : égalité déduite du théorème de Thalès (admis en th2) et de la définition d'un tableau de proportionnalité.
Si deux lignes sont proportionnelles, alors tous les quotients d'une colonne (ligne 1 divisée par ligne 2) sont égaux.
Exemple :
4/10 = 6/15 = 5/BC
On contrôle : 4 ÷ 10 = 0,4 et 6 ÷ 15 = 0,4.

**P7 · Piège**
Dans l'égalité de fractions, il faut toujours garder le même sens dans toutes les fractions.
Écrire AM/AB = AC/AN est faux : la première fraction a le petit triangle au numérateur, mais la deuxième a le grand triangle au numérateur.
On écrit toujours :
AM/AB = AN/AC = MN/BC

**P8 · Je prépare mon bilan**
- Phrase 1 : Chaque {{colonne}} du tableau de Thalès devient une fraction.
  *Exemple : AM au-dessus de AB donne AM/AB.*
- Phrase 2 : On place les côtés du petit triangle au {{numérateur}} et ceux du grand triangle au {{dénominateur}}.
  *Exemple : 4/10 = 6/15 = 5/BC.*
- Mots à trouver : colonne, numérateur, dénominateur.
- Distracteurs : ligne, produit, quotient.

**P9 · Bilan**
- Chaque colonne du [[tableau de Thalès]] devient une [[fraction]].
- Petit triangle au [[numérateur]], grand triangle au [[dénominateur]].
- Si (MN) // (BC), le théorème de Thalès donne :
  AM/AB = AN/AC = MN/BC
- Le [[produit en croix]] reste identique pour calculer une longueur.
- Exemple : avec 4/10 = 5/BC :
  BC = 10 × 5 ÷ 4 = 12,5

**P10 · Je vérifie**
1. Dans un triangle KLM avec U sur [KL], V sur [KM] et (UV) // (LM), quelle égalité est correcte ?
   - KU/KL = KV/KM = UV/LM ✔
   - KU/KL = KM/KV = UV/LM
   - KU/UL = KV/VM = UV/LM
   - KU/KM = KV/KL = UV/LM
   *Explication : Toutes les fractions placent le petit triangle au numérateur et le côté correspondant du grand triangle au dénominateur.*

2. On sait que 5/8 = 7,5/DE. Quelle est la longueur DE ?
   - 12 cm ✔
   - 10,5 cm
   - 4,7 cm
   - 5,3 cm
   *Explication : On effectue le produit en croix : 8 × 7,5 ÷ 5 = 60 ÷ 5 = 12 cm.*

---

## Vérification obligatoire (Lot 1 corrigé)

### 1. Recalcul de toutes les longueurs
- **th2 (P2 Q1)** : `6 ÷ 3 = 2` et `10 ÷ 5 = 2`. Valide.
- **th2 (P3)** : `6 ÷ 4 = 1,5` et `12 ÷ 8 = 1,5`. Triangle EHK `(4 ; 6 ; 8)` : `8 < 10`. Triangle EFG `(6 ; 9 ; 12)` : `12 < 15`. Valide.
- **th2 (P4)** : Config 5 (`5 ; 6 ; 7,5` et `8 ; 9,6 ; 12`). `8 ÷ 5 = 1,6` et `9,6 ÷ 6 = 1,6`. Valide.
- **th3 (P2 Q1)** : `6 × 7 ÷ 3 = 14`. Valide.
- **th3 (P3)** : Config 7 (`AM = 5`, `AB = 9`, `MN = 6,5`). `BC = 9 × 6,5 ÷ 5 = 11,7`. Valide.
- **th3 (P4)** : Config 9 (`5 ; 7,5 ; 9` et `6 ; 9 ; 10,8`). `IJ = 5 × 9 ÷ 6 = 7,5`. Valide.
- **th3 (P5 ex 1)** : Config 5 (`5 ; 8 ; 6 ; DF`). `DF = 8 × 6 ÷ 5 = 9,6`. Valide.
- **th3 (P5 ex 2)** : Config 10 (`2,5 ; 6 ; 3,5 ; KM`). `KM = 6 × 3,5 ÷ 2,5 = 8,4`. Valide.
- **th3 (P10 Q1)** : Config 6 (`4 ; 5 ; 10 ; ST`). `5 × 10 ÷ 4 = 12,5`. Valide.
- **th3 (P10 Q2)** : Config 10 (`2,5 ; 6 ; 4,5 ; HI`). `6 × 4,5 ÷ 2,5 = 10,8`. Valide.
- **th4 (P3)** : Config 1 (`4 ; 10 ; 6 ; 15 ; 5 ; BC`). `4 ÷ 10 = 0,4` ; `6 ÷ 15 = 0,4` ; `BC = 10 × 5 ÷ 4 = 12,5`. Valide.
- **th4 (P5 ex 2)** : Config 9 (`5 ; 6 ; 9 ; QR`). `QR = 6 × 9 ÷ 5 = 10,8`. Valide.
- **th4 (P10 Q2)** : Config 5 (`5 ; 8 ; 7,5 ; DE`). `DE = 8 × 7,5 ÷ 5 = 12`. Valide.

### 2. Vérification des QCM, réponses et interdits
- 4 choix strictement distincts dans chaque question, une seule bonne réponse (sauf `th1 P10 Q2`, question à plusieurs réponses conforme à la règle 12).
- Aucune réponse d'un quiz `P10` n'est donnée dans une page précédente.
- Aucune égalité de fractions dans `th1`, `th2` et `th3` ; aucune réciproque, aucun papillon, aucune étape `4 × BC = 10 × 5`, aucun LaTeX ni signe `$`.