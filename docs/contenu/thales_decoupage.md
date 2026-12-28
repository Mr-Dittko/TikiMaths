# Chapitre Thalès — Analyse et découpage (4e et 3e)

> **Statut** : découpage validé par le professeur le 28/12/2026. Les corrections sont déjà appliquées dans ce texte.
> **Fil conducteur** : Le théorème de Thalès est d'abord une situation de proportionnalité entre les longueurs de deux triangles. On part du tableau de proportionnalité, on justifie le produit en croix, puis on passe progressivement à l'écriture en fractions.

## Rédaction choisie par le propriétaire (28/12/2026)
**Jamais « droites sécantes ».** Partout (exemples, bilans, corrections, première étape des exercices) :
- **Je sais que** : les points A, M, B sont alignés. Les points A, N, C sont alignés. Les droites (MN) et (BC) sont parallèles.
- **J'utilise** : d'après le théorème de Thalès, ce tableau est un tableau de proportionnalité. À partir de th4 : d'après le théorème de Thalès, AM/AB = AN/AC = MN/BC.
- **Je conclus** : BC = 9 × 6,5 ÷ 5 = 11,7. La longueur BC est 11,7 cm.
- **Papillon (3e)** : les points B, A, E sont alignés. Les points C, A, D sont alignés. Les droites (BC) et (ED) sont parallèles.
- **Réciproque** : les points A, M, B et A, N, C sont alignés dans le même ordre. Les produits en croix sont égaux. D'après la réciproque du théorème de Thalès, les droites (MN) et (BC) sont parallèles.

## Corrections appliquées au texte de Gemini (validées le 28/12/2026)
1. **th4, écran 4** : le signe « = » vient du parallélisme (théorème), pas d'un calcul sur deux colonnes. Ce calcul est un contrôle.
2. **th4** : la figure porte les lettres et les couleurs, les nombres sont dans le tableau. Écran 8 : numérateur et dénominateur pour les fractions.
3. **th3** : nouvelles longueurs (5 ; 9 ; 6,5 ; 11,7), pour ne pas donner la réponse de th4.
4. **th7** : citation principale du BO 2020 ; démonstration par l'absurde.
5. **th8** : nouvelles longueurs (2 ; 5 ; 1,6 ; 5,6), car la réponse était égale à MB.
6. **th12** : source citée (brevet 2026, exercice 1) ; l'élève prouve le parallélisme au lieu de le recevoir.
7. **th1 et th9** : un repère en plus de la couleur.
8. **Démonstration par les aires** : 3 figures au lieu de 4.
9. **Jeux** : les deux sont gardés, sans glissement ni chrono ; trois réponses distinctes dans le jeu 2.
10. **Lexique** : « côtés homologues » retiré ; « agrandissement » et « réduction » y sont déjà.

## Lots
① th1 à th4 et « Trio Thalès » ; ② th5 à th8 et « Parallèles ou piège ? » ; ③ th9 à th12, fiche mémo, évaluations de 4e et de 3e, fiches du lexique.

---

## A. Analyse : programmes de 4e et 3e, prérequis et limites

### 1. Ce que demandent les programmes (4e et 3e)

- **En 4e (configuration des triangles emboîtés)** :
  - Faire le lien entre deux triangles emboîtés à côtés parallèles et la proportionnalité des longueurs.
  - Calculer une longueur manquante grâce au théorème de Thalès, d'abord avec un tableau de proportionnalité et un produit en croix justifié, puis avec l'égalité des trois rapports.
  - Démontrer que deux droites sont parallèles (réciproque) ou ne sont pas parallèles (contraposée, mot facultatif) en comparant des produits en croix exacts.
  - Résoudre des problèmes concrets (mesure indirecte d'une hauteur, d'une ombre, d'une largeur).
- **En 3e (configuration du papillon et synthèse)** :
  - Reconnaître la configuration du papillon et associer les côtés correspondants en suivant les points alignés de chaque côté du sommet commun.
  - Calculer une longueur et tester le parallélisme dans un papillon en écrivant directement les fractions (le tableau reste une aide de vérification).
  - Mobiliser Thalès et sa réciproque dans des problèmes de type brevet, éventuellement combinés avec le théorème de Pythagore.

### 2. Prérequis déjà en ligne dans TikiMaths (à réactiver en questions de rappel)

- **Proportionnalité** : coefficient de proportionnalité (`p7`), reconnaître un tableau de proportionnalité (`p8`), quatrième proportionnelle et produits en croix (`p12`), agrandissement et réduction (`p16`).
- **Fractions** : tester une égalité de fractions avec les produits en croix (`f11`). *Attention : cette leçon est facultative, un rappel explicite de la méthode est donc prévu dans `th6`.*
- **Géométrie et calcul** : théorème de Pythagore (utilisé uniquement dans `th12`), conversions d'unités de longueur, alignement de points, droites parallèles et perpendiculaires.

### 3. Points de rigueur transversaux

- **Sens de lecture du tableau** : ligne 1 = petit triangle ; ligne 2 = grand triangle. Le coefficient pour passer de la ligne 1 à la ligne 2 est le rapport d'agrandissement (`AB ÷ AM`). La fraction `AM/AB` est le rapport de réduction (son inverse). On ne les appelle jamais du même nom.
- **Produit en croix direct** : on multiplie les deux nombres connus en diagonale, puis on divise par le troisième, en un seul calcul isolé sur sa ligne. Jamais d'étape intermédiaire du type `4 × BC = 10 × 5` ni d'équation à résoudre.
- **Sens des phrases (calculer vs tester)** : pour calculer une longueur, on SAIT que les droites sont parallèles. Pour tester le parallélisme, on le CHERCHE : on n'écrit jamais d'égalité de rapports avant de l'avoir vérifiée. On calcule séparément les deux produits en croix, puis on compare.
- **Produits exacts vs quotients arrondis** : pour tester le parallélisme, on compare toujours des produits en croix exacts, jamais des quotients arrondis.
  - *Contre-exemple* : si `AM = 4`, `AB = 7`, `AN = 13` et `AC = 23`, les quotients arrondis au centième sont tous deux égaux à `0,57` (`4 ÷ 7 ≈ 0,571` et `13 ÷ 23 ≈ 0,565`), alors que les produits en croix sont différents :
    4 × 23 = 92
    7 × 13 = 91
    92 ≠ 91, donc les droites ne sont pas parallèles.
- **Rédaction en trois temps** : « Je sais que », « J'utilise », « Je conclus ».
- **Unités** : toutes les longueurs d'un même tableau sont exprimées dans la même unité.

### 4. Limites du chapitre et rubrique « Plus tard »

- **Hors chapitre** : trigonométrie (cosinus, sinus, tangente), homothéties, triangles semblables, aires et volumes agrandis.
- **Pythagore** : autorisé uniquement dans `th12` (problèmes de brevet).
- **Rubrique « Plus tard »** : la propriété de la droite des milieux (issue du BO 2026) n'a pas de leçon dédiée ici ; elle sera mentionnée en ouverture « Plus tard ».

---

## B. Critique du découpage de départ et tableau des leçons

### 1. Critique du découpage de départ (`th1` à `th12`)

- **`th1` à `th5` (4e)** : **GARDER telles quelles.** La progression respecte parfaitement la diminution de l'aide (repérage → tableau → calcul avec tableau → passage aux fractions → calcul avec fractions et rédaction complète) avec une seule compétence par leçon.
- **`th6` et `th7` (4e)** : **GARDER séparées.** Isoler la réciproque (`th6`, droites parallèles, avec rappel de `f11`, condition d'ordre des points et piège de la 3e colonne) du cas non parallèle (`th7`, logique par l'absurde / contraposée) évite la surcharge cognitive.
- **`th8` (4e)** : **GARDER.** Elle ancre le théorème dans le réel (arbre, ombre, rivière) et offre le cadre idéal pour traiter le calcul préalable d'une longueur totale (`AB = AM + MB`).
- **`th9` à `th12` (3e)** : **GARDER telles quelles.** Le papillon est bien isolé en 3e, avec une entrée dédiée au repérage des côtés correspondants (`th9`), suivie du calcul (`th10`), du test de parallélisme (`th11`) et de la synthèse brevet (`th12`).

**Total : 12 leçons** (respecte la limite de 13 leçons maximum, une compétence par leçon).

### 2. Où placer le cas `AB = AM + MB` ?

- **Dès `th1` et `th2`** : signalé comme **piège d'identification** (le segment `[MB]` n'est pas un côté du grand triangle `ABC`, donc on ne le met jamais dans le tableau).
- **Dans `th5` (fin de leçon)** : un premier exercice guidé où l'énoncé donne `AM` et `MB` (calcul préalable `AB = AM + MB` avant d'écrire les rapports).
- **Dans `th8` (problèmes concrets)** : travaillé de façon naturelle (ex. : distance totale entre l'observateur et l'arbre = distance observateur-bâton + distance bâton-arbre), puis réinvesti en `th12`.

### 3. Tableau du découpage

| ID | Classe | Titre | Objectif en une phrase | Prérequis | Citation officielle | Facultative ? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `th1` | 4e | Triangles emboîtés et côtés correspondants | Reconnaître deux triangles emboîtés partageant un sommet et associer leurs côtés correspondants. | Triangles, alignement | Éduscol, attendus de 4e (hors BO) : « le théorème de Thalès et sa réciproque dans la configuration des triangles emboîtés » | Non |
| `th2` | 4e | Le tableau de Thalès | Ranger les longueurs de deux triangles emboîtés dans un tableau et énoncer que le parallélisme entraîne la proportionnalité. | `th1`, `p8`, `p16` | BO 2020, cycle 4 : « Faire le lien entre la proportionnalité et certaines configurations ou transformations géométriques (agrandissement réduction, triangles semblables, homothéties). » | Non |
| `th3` | 4e | Calculer une longueur avec le tableau | Calculer une longueur manquante à l'aide du tableau de Thalès et d'un produit en croix justifié par le parallélisme. | `th2`, `p12` | Éduscol, attendus de 4e (hors BO) : « Dans le cadre d'un agrandissement-réduction ou dans une configuration de Thalès, il sait calculer une longueur manquante en utilisant la proportionnalité. » | Non |
| `th4` | 4e | Du tableau aux fractions | Traduire un tableau de Thalès en égalité de trois fractions et vérifier que le produit en croix reste identique. | `th3` | BO 2020, cycle 4 : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » | Non |
| `th5` | 4e | Calculer une longueur avec les fractions | Rédiger en trois temps le calcul d'une longueur manquante en utilisant directement l'égalité des trois rapports. | `th4` | Éduscol, attendus de 4e (hors BO) : « le théorème de Thalès et sa réciproque dans la configuration des triangles emboîtés » | Non |
| `th6` | 4e | Montrer que deux droites sont parallèles | Utiliser la réciproque du théorème de Thalès (produits en croix égaux et points alignés dans le même ordre) pour prouver un parallélisme. | `th5`, `p8` (rappel `f11`) | Éduscol, attendus de 4e (hors BO) : « Il démontre le parallélisme de deux droites en s'appuyant sur des rapports de longueurs. » | Non |
| `th7` | 4e | Montrer que deux droites ne sont pas parallèles | Prouver que deux droites ne sont pas parallèles en constatant que les produits en croix exacts ne sont pas égaux. | `th6` | BO 2020, cycle 4 : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » | Non |
| `th8` | 4e | Problèmes concrets avec Thalès | Modéliser une situation réelle (hauteur, ombre, largeur) par des triangles emboîtés pour calculer une longueur inaccessible. | `th5` | Éduscol, attendus de 4e (hors BO) : « Dans le cadre d'un agrandissement-réduction ou dans une configuration de Thalès, il sait calculer une longueur manquante en utilisant la proportionnalité. » | Non |
| `th9` | 3e | La configuration du papillon | Reconnaître une configuration du papillon, associer les côtés correspondants et écrire l'égalité des trois rapports. | `th5` | Éduscol, attendus de 3e (hors BO) : « le théorème de Thalès et sa réciproque dans la configuration papillon » | Non |
| `th10` | 3e | Calculer une longueur dans un papillon | Calculer une longueur manquante dans une configuration du papillon avec une rédaction complète en trois temps. | `th9` | Éduscol, attendus de 3e (hors BO) : « En appliquant le théorème de Thalès, il effectue des calculs de longueurs. » | Non |
| `th11` | 3e | Tester le parallélisme dans un papillon | Déterminer si deux droites sont parallèles ou non dans un papillon en comparant les produits en croix exacts et l'ordre des points. | `th6`, `th7`, `th9` | Éduscol, attendus de 3e (hors BO) : « le théorème de Thalès et sa réciproque dans la configuration papillon » | Non |
| `th12` | 3e | Problèmes de brevet | Résoudre des problèmes complexes combinant le théorème de Thalès, sa réciproque et le théorème de Pythagore. | `th10`, `th11`, Pythagore | BO 2020, cycle 4 : « Le théorème de Thalès et sa réciproque (configurations des triangles emboîtés et du papillon). » | Non |

---

## C. Fiches synthétiques par leçon

### `th1` — Triangles emboîtés et côtés correspondants (4e)
- **Figure principale** : [triangle RST orienté vers la droite, sommet commun R à gauche ; U sur [RS] ; V sur [RT] ; (UV) // (ST) ; aucune longueur, codage couleur sur les trois paires de côtés correspondants, doublé d'un autre repère (trait plein, tirets, pointillés)]
- **Écriture utilisée** : aucune écriture algébrique (repérage visuel et paires de côtés).
- **Erreur d'élève la plus fréquente** : associer `[RU]` avec `[RT]` (changer de droite) ou prendre `[US]` comme côté du grand triangle.
- **Démonstration prévue** : aucune (définition et repérage).

### `th2` — Le tableau de Thalès (4e)
- **Figure principale** : [triangle EFG, sommet commun E en bas à gauche ; H sur [EF] ; K sur [EG] ; (HK) // (FG) ; EH = 4 cm ; EF = 6 cm ; HK = 8 cm ; FG = 12 cm]
- **Écriture utilisée** : tableau de proportionnalité seul (rempli, puis à compléter).
- **Erreur d'élève la plus fréquente** : placer `HF` dans le tableau à la place de `EF`, ou mélanger petit et grand triangle sur une même ligne.
- **Démonstration prévue** : vérifiée sur un exemple (mesures et quotients égaux), théorème admis (renvoi vers la page facultative de démonstration par les aires).

### `th3` — Calculer une longueur avec le tableau (4e)
- **Figure principale** : [triangle ABC, sommet commun A en haut ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; AM = 5 cm ; AB = 9 cm ; MN = 6,5 cm ; BC cherché]
- **Calcul** :
  BC = 9 × 6,5 ÷ 5 = 11,7
- **Écriture utilisée** : tableau de proportionnalité seul + produit en croix en une ligne.
- **Erreur d'élève la plus fréquente** : ajouter une même longueur au lieu de multiplier (ex. : `9 − 5 = 4`, donc `BC = 6,5 + 4`), ou utiliser le produit en croix sans vérifier que les droites sont parallèles.
- **Démonstration prévue** : aucune (application directe du théorème admis en `th2` et de `p12`).

### `th4` — Du tableau aux fractions (4e)
- **Figure principale** : [triangle ABC, sommet commun A en haut ; M sur [AB] ; N sur [AC] ; (MN) // (BC) ; lettres et couleurs seulement, aucune longueur sur la figure]
- **Longueurs, dans le tableau** : AM = 4 cm ; AB = 10 cm ; AN = 6 cm ; AC = 15 cm ; MN = 5 cm ; BC cherché *(exemple de référence du professeur)*
- **Écriture utilisée** : tableau et fractions côte à côte / l'un sous l'autre.
- **Erreur d'élève la plus fréquente** : inverser une fraction par rapport aux autres (petit sur grand dans la première, grand sur petit dans la deuxième).
- **Démonstration prévue** : l'égalité `AM/AB = AN/AC = MN/BC` vient du théorème admis en `th2` ; elle est contrôlée sur les deux colonnes connues.

### `th5` — Calculer une longueur avec les fractions (4e)
- **Figure principale** : [triangle PQR, sommet commun P à droite ; I sur [PQ] ; J sur [PR] ; (IJ) // (QR) ; PI = 5 cm ; PQ = 7 cm ; PJ = 10 cm ; PR cherché]
- **Écriture utilisée** : fractions seules (rédaction en trois temps : Je sais que / J'utilise / Je conclus).
- **Erreur d'élève la plus fréquente** : mettre `IQ` au dénominateur au lieu de `PQ = PI + IQ`, ou oublier de citer le parallélisme dans « Je sais que ».
- **Démonstration prévue** : aucune (application et rédaction).

### `th6` — Montrer que deux droites sont parallèles (4e)
- **Figure principale** : [triangle DFG, sommet commun D en bas ; K sur [DF] ; L sur [DG] ; DK = 3 cm ; DF = 7,5 cm ; DL = 4 cm ; DG = 10 cm ; question : (KL) // (FG) ?]
- **Écriture utilisée** : tableau puis fractions (calcul séparé des deux produits en croix).
- **Erreur d'élève la plus fréquente** : écrire `DK/DF = DL/DG` dès le début avant de l'avoir prouvé, ou utiliser la colonne `KL` et `FG` (piège signalé), ou conclure d'après la figure.
- **Démonstration prévue** : réciproque admise en 4e (vérifiée sur un exemple).

### `th7` — Montrer que deux droites ne sont pas parallèles (4e)
- **Figure principale** : [triangle KLM, sommet commun K en haut à gauche ; U sur [KL] ; V sur [KM] ; KU = 4 cm ; KL = 7 cm ; KV = 13 cm ; KM = 23 cm ; question : (UV) // (LM) ?]
- **Écriture utilisée** : fractions seules (comparaison des produits en croix exacts).
- **Erreur d'élève la plus fréquente** : diviser à la calculatrice et conclure « parallèles » parce que les deux quotients s'arrondissent à `0,57`.
- **Démonstration prévue** : démontrée par l'absurde à partir du théorème (« si elles étaient parallèles, les produits en croix seraient égaux ; ils ne le sont pas, donc elles ne sont pas parallèles »).

### `th8` — Problèmes concrets avec Thalès (4e)
- **Figure principale** : [schéma d'un arbre vertical [BC] et d'un bâton vertical [MN] planté au sol ; rayon du soleil passant par C, N et le point A au sol ; AM = 2 m ; MB = 5 m ; MN = 1,6 m ; hauteur BC cherchée]
- **Calcul** :
  BC = 7 × 1,6 ÷ 2 = 5,6
- **Écriture utilisée** : fractions seules (avec calcul préalable `AB = AM + MB = 7 m`).
- **Erreur d'élève la plus fréquente** : oublier d'additionner `AM` et `MB` pour obtenir `AB`, ou mélanger des mètres et des centimètres.
- **Démonstration prévue** : aucune (modélisation ; rappel que deux droites perpendiculaires à une même droite sont parallèles).

### `th9` — La configuration du papillon (3e)
- **Figure principale** : [points B, A, D alignés et points C, A, E alignés, orientées horizontalement ; (BC) // (DE) ; aucune longueur, codage couleur suivant chaque droite passant par A, doublé d'un autre repère (trait plein, tirets, pointillés)]
- **Écriture utilisée** : fractions seules (le tableau est proposé en aide de vérification).
- **Erreur d'élève la plus fréquente** : associer les côtés d'après leur position visuelle (gauche avec gauche, droite avec droite) au lieu de suivre chaque droite passant par A.
- **Démonstration prévue** : démontrée par symétrie centrale de centre A (voir section E).

### `th10` — Calculer une longueur dans un papillon (3e)
- **Figure principale** : [points U, O, R alignés et points V, O, S alignés ; (UV) // (RS) ; OU = 5 cm ; OR = 8 cm ; OV = 6 cm ; OS cherché]
- **Écriture utilisée** : fractions seules (rédaction en trois temps).
- **Erreur d'élève la plus fréquente** : inverser un rapport ou confondre les deux segments d'une même droite.
- **Démonstration prévue** : aucune (application du théorème dans le papillon).

### `th11` — Tester le parallélisme dans un papillon (3e)
- **Figure principale** : [points G, F, I alignés et points H, F, J alignés ; FG = 4,2 cm ; FI = 6 cm ; FH = 5,6 cm ; FJ = 8 cm ; question : (GH) // (IJ) ?]
- **Écriture utilisée** : fractions seules (produits en croix exacts).
- **Erreur d'élève la plus fréquente** : oublier la condition d'ordre des points alignés (`G, F, I` et `H, F, J` dans le même ordre).
- **Démonstration prévue** : réciproque admise dans le papillon (lien par symétrie centrale avec la réciproque en 4e).

### `th12` — Problèmes de brevet (3e)
- **Figure principale** : [papillon de centre A ; B, A, E alignés ; C, A, D alignés ; ABC rectangle en B ; BC = 7,2 cm ; DE = 4,8 cm ; AE = 5,5 cm ; AD = 7,3 cm ; AB cherché]
- **Source** : brevet 2026, série générale, exercice 1 (`docs/references/dnb-2026-sujet-maths-serie-generale.pdf`). À citer. La question 1 (AED rectangle en E) est déjà traitée dans le chapitre Pythagore : la rappeler.
- **Déroulé** : ① (BC) et (ED) sont perpendiculaires à la même droite (BE), donc elles sont parallèles (à prouver, jamais donné) ; ② Thalès pour AB ; ③ question ajoutée, hors sujet officiel : AC avec Pythagore.
  AB = 7,2 × 5,5 ÷ 4,8 = 8,25
  AC² = 8,25² + 7,2² = 119,9025
  AC = 10,95
- **Écriture utilisée** : fractions seules + théorème de Pythagore.
- **Erreur d'élève la plus fréquente** : appliquer Thalès avant d'avoir justifié le parallélisme (via les deux angles droits), ou confondre les hypothèses de Pythagore et de Thalès.
- **Démonstration prévue** : aucune (synthèse de compétences).

---

## D. La leçon `th4` (passage du tableau aux fractions), écran par écran

**Exemple unique utilisé sur toute la leçon** : triangle `ABC`, `M` sur `[AB]`, `N` sur `[AC]`, `(MN) // (BC)`, avec `AM = 4`, `AB = 10`, `AN = 6`, `AC = 15`, `MN = 5`, `BC` cherché. Les trois paires de côtés correspondants portent trois couleurs distinctes (bleu, vert, orange).

- **Écran 1 (Rappel du tableau)** : On affiche la figure (lettres et couleurs, sans longueur) et le tableau de proportionnalité déjà connu : ligne 1 (`AM = 4`, `AN = 6`, `MN = 5`), ligne 2 (`AB = 10`, `AC = 15`, `BC ?`).
- **Écran 2 (Ce qui reste identique : les colonnes)** : On met en évidence les trois colonnes verticales colorées : chaque colonne regroupe deux côtés correspondants, le petit en haut et le grand en bas.
- **Écran 3 (Transformation visuelle)** : Le trait horizontal qui sépare la ligne 1 et la ligne 2 s'allonge puis se coupe en trois traits de fraction : chaque colonne devient une fraction (`AM/AB`, `AN/AC`, `MN/BC`).
- **Écran 4 (Pourquoi le signe `=` ?)** : Les droites (MN) et (BC) sont parallèles, donc le tableau est un tableau de proportionnalité, donc les trois quotients sont égaux : `AM/AB = AN/AC = MN/BC`. On contrôle ensuite sur les deux colonnes connues (`4 ÷ 10 = 0,4` et `6 ÷ 15 = 0,4`).
- **Écran 5 (Remplacement par les nombres)** : Sous le tableau, on écrit l'égalité numérique `4/10 = 6/15 = 5/BC` en gardant exactement les mêmes couleurs et les mêmes positions.
- **Écran 6 (Le produit en croix ne change pas)** : On trace la même croix dans le tableau et dans les fractions `4/10 = 5/BC` : les deux nombres connus en diagonale (`10` et `5`) et le troisième nombre (`4`) sont au même endroit.
- **Écran 7 (Le calcul unique)** : On effectue le même calcul dans les deux écritures :
  BC = 10 × 5 ÷ 4 = 12,5
- **Écran 8 (Bilan : ce qui change / ce qui ne change pas)** : Ce qui change, c'est l'écriture (plus besoin de tracer les cases du tableau) ; ce qui reste identique, c'est l'ordre (petit triangle au numérateur, grand triangle au dénominateur) et le produit en croix.

---

## E. Démonstrations

### 1. Triangles emboîtés : démonstration par les aires (en 3 figures)

- **Figure 1 (Même aire pour `BMN` et `CMN`)** : Dans le triangle `ABC` avec `(MN) // (BC)`, les triangles `BMN` et `CMN` ont la même base `[MN]` et la même hauteur (distance entre les parallèles) : ils ont donc la même aire, ce qui entraîne que les triangles `ABN` et `ACM` ont aussi la même aire (en ajoutant l'aire de `AMN`).
- **Figure 2 (Rapport des aires = rapport des bases)** : Les triangles `AMN` et `ABN` ont la même hauteur issue de `N`, donc le rapport de leurs aires vaut `AM/AB` ; de même, `AMN` et `ACM` ont la même hauteur issue de `M`, donc le rapport de leurs aires vaut `AN/AC`.
- **Figure 3 (Conclusion)** : Comme `Aire(ABN) = Aire(ACM)`, on obtient `AM/AB = AN/AC`. *(L'égalité avec `MN/BC` s'obtient en traçant la parallèle à `(AB)` passant par `N`.)*

**Avis pédagogique** : Cette démonstration est trop abstraite pour la majorité des élèves de 4e lors de la découverte (elle mobilise des rapports d'aires et des hauteurs extérieures). **Il vaut mieux admettre le théorème en `th2` (en le vérifiant sur un exemple) et proposer cette démonstration par les aires en page facultative « Pour aller plus loin ».**

### 2. Configuration du papillon : symétrie centrale autour de A

- **Oui, un demi-tour autour de A (symétrie centrale de centre A) suffit.**
- Si les points `B`, `A`, `M` et `C`, `A`, `N` sont alignés avec `(MN) // (BC)`, on construit `M'` et `N'`, symétriques respectifs de `M` et `N` par rapport à `A`.
- La symétrie centrale conserve les longueurs (`AM' = AM`, `AN' = AN`, `M'N' = MN`), l'alignement (`M'` sur `(AB)`, `N'` sur `(AC)`) et le parallélisme (`(M'N') // (MN) // (BC)`).
- On se retrouve exactement dans la configuration des triangles emboîtés `AM'N'` et `ABC`, d'où l'égalité des trois rapports. Cette justification est courte, visuelle et tout à fait accessible en 3e.

### 3. Réciproque du théorème de Thalès

- **Statut : admise en 4e et en 3e.**
- La démonstration classique (par unicité du point `N'` sur `[AC)` tel que `(MN') // (BC)`) est délicate au collège et n'est pas attendue par les programmes. On la fait découvrir et vérifier par l'observation, puis on l'admet en insistant sur la nécessité de la condition d'ordre des points.

---

## F. Données pour les exercices (vérifiées)

### 1. Dix configurations avec droites parallèles

*(Déjà prises par les figures principales : n° 1 pour th4, n° 2 pour th2, n° 4 pour th5, n° 7 pour th3. Tests déjà pris : parallèles 1 pour th6 et 2 pour th11, non parallèles 1 pour th7. Les exercices utilisent les autres.)*

*(Coefficient entier dans 2 configurations seulement : n° 3 et n° 8. Toutes les longueurs sont en cm. Chaque triangle vérifie l'inégalité triangulaire.)*

| N° | Petit triangle (côté 1 ; côté 2 ; côté 3) | Grand triangle (côté 1 ; côté 2 ; côté 3) | Coefficient (petit → grand) | Vérification triangle (plus grand < somme des 2 autres) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 4 ; 6 ; 5 | 10 ; 15 ; 12,5 | 2,5 | 6 < 4 + 5 (9) et 15 < 10 + 12,5 (22,5) |
| 2 | 4 ; 6 ; 8 | 6 ; 9 ; 12 | 1,5 | 8 < 4 + 6 (10) et 12 < 6 + 9 (15) |
| 3 | 3,5 ; 4,5 ; 6 | 7 ; 9 ; 12 | 2 (entier) | 6 < 3,5 + 4,5 (8) et 12 < 7 + 9 (16) |
| 4 | 5 ; 7 ; 10 | 7 ; 9,8 ; 14 | 1,4 | 10 < 5 + 7 (12) et 14 < 7 + 9,8 (16,8) |
| 5 | 5 ; 6 ; 7,5 | 8 ; 9,6 ; 12 | 1,6 | 7,5 < 5 + 6 (11) et 12 < 8 + 9,6 (17,6) |
| 6 | 4 ; 8 ; 10 | 5 ; 10 ; 12,5 | 1,25 | 10 < 4 + 8 (12) et 12,5 < 5 + 10 (15) |
| 7 | 5 ; 6,5 ; 8 | 9 ; 11,7 ; 14,4 | 1,8 | 8 < 5 + 6,5 (11,5) et 14,4 < 9 + 11,7 (20,7) |
| 8 | 2,4 ; 3,2 ; 4 | 7,2 ; 9,6 ; 12 | 3 (entier) | 4 < 2,4 + 3,2 (5,6) et 12 < 7,2 + 9,6 (16,8) |
| 9 | 5 ; 7,5 ; 9 | 6 ; 9 ; 10,8 | 1,2 | 9 < 5 + 7,5 (12,5) et 10,8 < 6 + 9 (15) |
| 10 | 2,5 ; 3,5 ; 4,5 | 6 ; 8,4 ; 10,8 | 2,4 | 4,5 < 2,5 + 3,5 (6) et 10,8 < 6 + 8,4 (14,4) |

### 2. Cinq tests où les droites sont parallèles

1. Côtés `(3 ; 7,5)` et `(4 ; 10)` :
   3 × 10 = 30
   7,5 × 4 = 30
   30 = 30 → droites parallèles.
2. Côtés `(4,2 ; 6)` et `(5,6 ; 8)` :
   4,2 × 8 = 33,6
   6 × 5,6 = 33,6
   33,6 = 33,6 → droites parallèles.
3. Côtés `(4,5 ; 7,5)` et `(6 ; 10)` :
   4,5 × 10 = 45
   7,5 × 6 = 45
   45 = 45 → droites parallèles.
4. Côtés `(2,8 ; 4,2)` et `(5 ; 7,5)` :
   2,8 × 7,5 = 21
   4,2 × 5 = 21
   21 = 21 → droites parallèles.
5. Côtés `(3,6 ; 9)` et `(4,4 ; 11)` :
   3,6 × 11 = 39,6
   9 × 4,4 = 39,6
   39,6 = 39,6 → droites parallèles.

### 3. Cinq tests où les droites ne sont pas parallèles

1. Côtés `(4 ; 7)` et `(13 ; 23)` *(piège des quotients arrondis à 0,57)* :
   4 × 23 = 92
   7 × 13 = 91
   92 ≠ 91 → droites non parallèles.
2. Côtés `(3 ; 5)` et `(5 ; 8)` :
   3 × 8 = 24
   5 × 5 = 25
   24 ≠ 25 → droites non parallèles.
3. Côtés `(4,2 ; 6)` et `(5,5 ; 8)` :
   4,2 × 8 = 33,6
   6 × 5,5 = 33
   33,6 ≠ 33 → droites non parallèles.
4. Côtés `(4,5 ; 7)` et `(6,5 ; 10)` :
   4,5 × 10 = 45
   7 × 6,5 = 45,5
   45 ≠ 45,5 → droites non parallèles.
5. Côtés `(3,5 ; 6)` et `(5,2 ; 9)` :
   3,5 × 9 = 31,5
   6 × 5,2 = 31,2
   31,5 ≠ 31,2 → droites non parallèles.

---

## G. Deux jeux courts, au toucher, sans glissement ni chrono

### Jeu 1 : « Trio Thalès » (relie figure, tableau et fractions)
- **But** : Une figure (triangles emboîtés dès `th4`, papillon seulement à partir de `th9`) s'affiche en haut de l'écran. L'élève touche une longueur, puis sa case dans le tableau. Il touche ensuite l'égalité de fractions correspondante parmi 3 propositions (dont 2 pièges : fraction inversée ou `MB` au lieu de `AB`).
- **Règle de réussite** : 5 configurations réussies de suite sans erreur pour débloquer le badge.
- **Point fort** : Consolide directement le pont visuel entre figure, tableau et fractions (`th4` et `th9`).
- **Point faible** : Ne fait pas pratiquer le calcul numérique du produit en croix.

### Jeu 2 : « Parallèles ou piège ? » (après `th7`)
- **But** : L'écran affiche une figure avec 4 longueurs et deux produits en croix déjà calculés. L'élève touche l'un des **trois boutons** : « Parallèles », « Non parallèles », « On ne peut pas conclure » (données insuffisantes, par exemple la seule colonne `MN` et `BC` avec une autre).
- **Règle de réussite** : 8 bonnes réponses sur 10, sans chrono.
- **Point fort** : Entraîne très efficacement contre les pièges classiques (figure trompeuse, 3e colonne `MN` et `BC` insuffisante, produits proches mais différents).
- **Point faible** : Demande un temps de lecture court sur téléphone ; il faut limiter le nombre de données affichées à 4 longueurs maximum.

---

## H. Mots du lexique à ajouter

*(Sans les fiches. « Réciproque », « contraposée », « produits en croix » et « quatrième proportionnelle » sont déjà dans le lexique.)*

- Côtés correspondants
- Triangles emboîtés
- Configuration du papillon
- Sommet commun
- Points alignés dans le même ordre
- Rapport de longueurs
- Rapport d'agrandissement / Rapport de réduction (à relier aux fiches « agrandissement » et « réduction », déjà en ligne)

---

## Vérification obligatoire

- **Recalcul des longueurs et produits en croix** :
  - Les 10 configurations parallèles ont toutes été vérifiées : produit de chaque côté du petit triangle par le coefficient = côté du grand triangle, et inégalité triangulaire vérifiée pour les 20 triangles. Seules 2 configurations (n° 3 et n° 8) ont un coefficient entier (≤ 3).
  - Les 10 tests de parallélisme (5 parallèles, 5 non parallèles) ont tous leurs produits en croix exacts vérifiés.
- **Couverture des objectifs cités** :
  - Triangles emboîtés + proportionnalité + calcul de longueur (4e) : `th1`, `th2`, `th3`, `th4`, `th5`, `th8`.
  - Réciproque et non-parallélisme en 4e : `th6`, `th7`.
  - Papillon (calcul + réciproque/contraposée) en 3e : `th9`, `th10`, `th11`, `th12`.
  - Les citations du tableau ont été comparées aux textes de `docs/references/` par Claude.
- **Apparition des fractions** :
  - L'écriture en fractions n'apparaît pas dans `th1`, `th2` ni `th3`. Elle est introduite et expliquée en `th4`, puis utilisée seule à partir de `th5`.
- **Règles de forme** :
  - Aucun code LaTeX ni signe `$`. Calculs isolés sur leur ligne. Maximum 4 longueurs par figure principale.