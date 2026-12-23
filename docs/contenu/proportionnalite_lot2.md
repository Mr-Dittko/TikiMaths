# Chapitre : La proportionnalité — Lot 2 (Niveau 5e : p7 à p11)

---

### LEÇON p7 — Calculer et utiliser un coefficient de proportionnalité
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras calculer le coefficient de proportionnalité d'une situation concrète et l'utiliser pour trouver une valeur manquante.
- Programme : « Utiliser un coefficient de proportionnalité dans des contextes concrets (prix unitaire, vitesse moyenne, échelle, etc.). » — BO n° 10 du 5 mars 2026 (Cycle 4, 5e, rubrique *Proportionnalité*) (complément hors BO : Éduscol *Exemples de mise en œuvre Cycle 4 2026*, le coefficient de proportionnalité met en jeu des grandeurs et on conserve les unités).
- Prérequis : p4 (retour à l'unité), p5 (tableau de proportionnalité), f1 (fraction comme quotient).

**P1 · Objectif** (texte)
Tu sauras calculer le coefficient de proportionnalité d'une situation concrète et l'utiliser pour passer d'une grandeur à l'autre.

**P2 · Rappel** (quiz)
1) « 4 kg de pommes coûtent 10 €. Quel est le prix d'1 kg de pommes ? » | ✔ 2,50 € ; 6 € ; 40 € ; 0,40 € | « On divise le prix par la masse : 10 ÷ 4 = 2,50 €. »
2) « Si 1 m de tissu coûte 3,50 €, combien coûtent 6 m de ce tissu ? » | ✔ 21 € ; 9,50 € ; 18 € ; 24,50 € | « On multiplie le prix d'un mètre par 6 : 6 × 3,50 = 21 €. »

**P3 · Je découvre** (texte)
Exemple : un robinet remplit un bassin à débit constant. En 4 min, il verse 14 L. Quel volume verse-t-il en 6 min ?
① Je calcule le coefficient de proportionnalité (le volume pour 1 min) : 14 ÷ 4 = 3,5 L/min.
② Pour passer de la durée (en min) au volume (en L), on multiplie toujours par 3,5.
③ Pour 6 min : 6 × 3,5 = 21. Le robinet verse 21 L en 6 min.
[schéma : tableau 2 lignes « Durée (en min) : 4 | 6 » et « Volume (en L) : 14 | 21 », avec une flèche verticale à droite allant de la ligne 1 vers la ligne 2 portant « × 3,5 »]

**P4 · Pas à pas** (étapes)
« 5 m de câble électrique coûtent 12,50 €. Combien coûtent 8 m de ce câble ? »
① Je calcule le coefficient de proportionnalité (prix pour 1 m) : 12,50 ÷ 5 = 2,50 €/m.
② Je multiplie la nouvelle longueur par ce coefficient : 8 × 2,50 = 20.
③ Les 8 m de câble coûtent 20 €.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (courses) : « {A} kg de pommes de terre coûtent {B} €. À ce tarif proportionnel, combien coûtent {C} kg ? »
  - Variante 2 (bricolage) : « {A} m de câble électrique coûtent {B} €. À ce tarif proportionnel, combien coûtent {C} m ? »
  - Variante 3 (nature) : « Un tuyau d'arrosage à débit constant verse {B} L d'eau en {A} min. Quel volume verse-t-il en {C} min ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - Couples `(A, C)` ∈ {(4, 6), (4, 10), (6, 4), (6, 8), (6, 10), (8, 6), (8, 10)}
  - `k` ∈ {1,5 ; 2,5 ; 3,5 ; 4,5} (`B = k × A`)
- Contraintes : `A` et `C` pairs avec `A ≠ C` et `C` non multiple de `A` ; `B` et la réponse `k × C` sont toujours entiers ; 28 tirages distincts ; bornes réalistes vérifiées (masses de 4 à 10 kg, prix de 6 € à 45 €, volumes de 6 L à 45 L en 4 à 10 min).
- Réponse : `k × C`      - Unité : € (ou L)
- Sous-questions :
  1) « Quel est le coefficient de proportionnalité (la valeur pour 1 unité) ? » (réponse unique : `k`)
  2) « Quelle est la valeur cherchée pour {C} unités ? » (réponse unique : `k × C`)
- 3 mauvaises réponses plausibles :
  1. Piège additif (ajouter la différence `C − A` à `B`) → `B + (C − A)`
  2. Répondre le coefficient de proportionnalité seul → `k`
  3. Additionner le coefficient au lieu de multiplier → `C + k`
  *(Preuve de non-collision : `k × C` et `B + C − A` sont entiers et diffèrent de `(k − 1)(C − A) ≠ 0` car `k ≥ 1,5` et `A ≠ C` ; `k` et `C + k` sont décimaux finissant par `,5` et diffèrent de `C ≥ 4`. Zéro collision sur 100 % des 28 tirages.)*
- Explication : « Le coefficient de proportionnalité vaut {B} ÷ {A} = {k}. On multiplie ensuite {C} par {k} : {C} × {k} = {k × C}. »
- Exemple chiffré complet : A = 4, C = 6, k = 3,5 → B = 14 L. Coefficient : 14 ÷ 4 = 3,5 L/min. Réponse : 6 × 3,5 = 21 L. Mauvais choix : 16 (14 + 2), 3,5, 9,5 (6 + 3,5).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée sur un exemple** (sens du quotient).
Si 4 m de ruban coûtent 14 €, le prix pour 1 m est le quotient 14 ÷ 4 = 3,5 €.
Pour n'importe quelle longueur, on multiplie donc par 3,5 : pour 7 m, on paie 7 × 3,5 = 24,50 €.
Inversement, pour retrouver la longueur à partir du prix, on divise par 3,5 (car 3,5 ≠ 0).

**P7 · Piège** (texte)
Attention au sens de la division pour calculer le coefficient !
Contre-exemple : 4 kg de pommes coûtent 10 €. Pour passer de la masse (ligne 1) au prix (ligne 2), on calcule 10 ÷ 4 = 2,5 €/kg.
Calculer 4 ÷ 10 = 0,4 donne le coefficient dans l'autre sens (nombre de kg pour 1 €) : multiplier 6 kg par 0,4 donnerait 2,40 €, ce qui est absurde.

**P8 · Je prépare mon bilan** (texte à trous)
- « Le {{coefficient}} de proportionnalité est le nombre par lequel on {{multiplie}} les valeurs d'une grandeur pour obtenir celles de l'autre. » | mots à trouver : coefficient ; multiplie | distracteurs : diviseur ; soustrait ; reste
  exemple dessous : « Ex. : 4 min → 14 L, donc le coefficient vaut 14 ÷ 4 = 3,5 L/min. »
- « Pour passer de la deuxième grandeur à la première, on {{divise}} par ce même nombre non nul. » | mots à trouver : divise | distracteurs : soustrait ; ajoute ; multiplie
  exemple dessous : « Ex. : pour verser 21 L à 3,5 L/min, il faut 21 ÷ 3,5 = 6 min. »

**P9 · Bilan** (à recopier)
« Titre : Le coefficient de proportionnalité. »
« Le [[coefficient de proportionnalité]] permet de passer d'une grandeur à l'autre en [[multipliant]]. »
« Il se calcule en divisant une valeur de la deuxième grandeur par la valeur correspondante de la première. »
« Dans le sens inverse, on [[divise]] par ce coefficient non nul. »
« Ex. : 4 min → 14 L donne un coefficient de 14 ÷ 4 = [[3,5]] L/min, donc 6 min → 6 × 3,5 = [[21]] L. »

**P10 · Je vérifie** (quiz)
1) « 5 kg de cerises coûtent 22,50 €. Quel est le coefficient de proportionnalité pour passer de la masse (en kg) au prix (en €) ? » | ✔ 4,5 €/kg ; 17,5 €/kg ; 27,5 €/kg ; 112,5 €/kg | « On divise le prix par la masse : 22,50 ÷ 5 = 4,5 €/kg. »
2) « Avec un coefficient de 2,5 €/m pour du ruban, combien coûtent 7 m ? » | ✔ 17,50 € ; 9,50 € ; 2,80 € ; 15 € | « On multiplie la longueur par le coefficient : 7 × 2,5 = 17,50 €. »
3) « Un robinet a un débit constant de 4 L/min. Combien de minutes faut-il pour verser 30 L ? » | ✔ 7,5 min ; 120 min ; 26 min ; 34 min | « Dans le sens inverse, on divise par le coefficient : 30 ÷ 4 = 7,5 min. »

---

### LEÇON p8 — Reconnaître la proportionnalité dans un tableau
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras vérifier si un tableau contextualisé représente ou non une situation de proportionnalité en comparant les quotients.
- Programme : « Identifier des situations de proportionnalité dans des contextes concrets (prix, recettes, distances, échelles). » ; « Reconnaitre une situation de proportionnalité à partir d’un tableau ou d’un graphique. » — BO n° 10 du 5 mars 2026 (Cycle 4, 5e, rubrique *Proportionnalité*) (complément hors BO : Éduscol 2026, tableaux toujours associés à une situation concrète).
- Prérequis : p1 (reconnaître la proportionnalité), p7 (coefficient de proportionnalité).

**P1 · Objectif** (texte)
Tu sauras déterminer si un tableau traduit une situation de proportionnalité en calculant les quotients de chaque colonne.

**P2 · Rappel** (quiz)
1) « Que vaut le quotient 18 ÷ 4 ? » | ✔ 4,5 ; 14 ; 4 ; 72 | « On calcule 18 ÷ 4 = 4,5. »
2) « Les quotients 12 ÷ 3 et 20 ÷ 5 sont-ils égaux ? » | ✔ Oui, ils valent tous les deux 4 ; Non, car 12 ≠ 20 ; Non, car 3 ≠ 5 ; Oui, ils valent tous les deux 15 | « On a 12 ÷ 3 = 4 et 20 ÷ 5 = 4, donc les deux quotients sont égaux. »

**P3 · Je découvre** (texte)
Exemple : ce tableau donne le prix de cahiers dans une papeterie. Le prix est-il proportionnel au nombre de cahiers ?
- Nombre de cahiers : 2 | 5 | 8
- Prix (en €) : 5 | 12,50 | 20
① Colonne 1 : 5 ÷ 2 = 2,5.
② Colonne 2 : 12,50 ÷ 5 = 2,5.
③ Colonne 3 : 20 ÷ 8 = 2,5.
Tous les quotients sont égaux à 2,5 : le prix est proportionnel au nombre de cahiers.
[schéma : tableau 2 lignes « Nombre de cahiers : 2 | 5 | 8 » et « Prix (en €) : 5 | 12,50 | 20 » avec les trois quotients « = 2,5 » affichés sous chaque colonne]

**P4 · Pas à pas** (étapes)
« Un club de sport propose les tarifs suivants. Le prix est-il proportionnel au nombre de séances ?
- Nombre de séances : 2 | 4 | 6
- Prix (en €) : 14 | 24 | 34 »
① Colonne 1 : 14 ÷ 2 = 7.
② Colonne 2 : 24 ÷ 4 = 6.
③ Dès la deuxième colonne, 7 ≠ 6 : les quotients ne sont pas égaux, donc ce tableau ne représente pas une situation de proportionnalité.

**P5 · À toi** (exercice généré)
- Énoncé type : « Observe ce tableau de données ({Contexte}). La deuxième grandeur est-elle proportionnelle à la première ? Choisis la bonne réponse avec sa justification. »
  - Tableau affiché (3 colonnes) :
    - Variante 1 (papeterie) : Nombre de carnets (`A1 | A2 | A3`) / Prix en € (`B1 | B2 | B3`)
    - Variante 2 (cuisine) : Nombre de personnes (`A1 | A2 | A3`) / Masse de farine en g (`B1 | B2 | B3`)
    - Variante 3 (sport) : Durée en min (`A1 | A2 | A3`) / Volume d'eau versé en L (`B1 | B2 | B3`)
- Format de réponse : **QCM 4 choix avec justification** (jamais un simple Oui/Non)
- Variables :
  - Triplets `(A1, A2, A3)` ∈ {(2, 4, 6), (2, 5, 8), (3, 5, 8), (4, 6, 10)} (note : `A1 ≥ 2` toujours, donc la première colonne ne commence jamais par 1)
  - `k` ∈ {2, 3, 4, 5} (pour variantes 1 et 3) ou `k` ∈ {40, 50, 60} (pour variante 2, en g de farine par personne : 80 g à 600 g, réaliste)
  - `type` ∈ {proportionnel, non_proportionnel} (50 % / 50 %) ; si `non_proportionnel`, frais fixes `F` ∈ {2, 4, 6} (ou `F` ∈ {20, 30} en variante 2), donc `Bi = k × Ai + F`
- Contraintes : 48 tirages distincts ; quotients simples ; dans 100 % des tirages, les valeurs de la 2e ligne augmentent strictement et `A1 ≥ 2`, ce qui rend les 4 justifications toujours factuellement cohérentes et strictement distinctes.
- Réponse :
  - Si `proportionnel` → ✔ « Oui, car les quotients ligne 2 ÷ ligne 1 sont tous égaux à {k}. »
  - Si `non_proportionnel` → ✔ « Non, car les quotients ligne 2 ÷ ligne 1 ne sont pas tous égaux. »
- Unité : aucune
- 3 mauvaises réponses plausibles (avec justification) :
  - Si `proportionnel` :
    1. « Oui, car les valeurs de la deuxième ligne augmentent toutes. » *(mauvaise justification : augmenter ne suffit pas)*
    2. « Non, car les quotients ligne 2 ÷ ligne 1 ne sont pas tous égaux. » *(conclusion fausse)*
    3. « Non, car la première colonne ne commence pas par 1. » *(idée fausse classique sur les tableaux)*
  - Si `non_proportionnel` :
    1. « Oui, car les valeurs de la deuxième ligne augmentent toutes. » *(piège classique)*
    2. « Oui, car les quotients ligne 2 ÷ ligne 1 sont tous égaux. » *(conclusion fausse)*
    3. « Non, car la première colonne ne commence pas par 1. » *(mauvaise justification)*
- Explication :
  - Si `proportionnel` : « On calcule les quotients pour chaque colonne : ils valent tous {k}, donc le tableau est un tableau de proportionnalité. »
  - Si `non_proportionnel` : « Les quotients des deux premières colonnes sont différents ({B1} ÷ {A1} ≠ {B2} ÷ {A2}), donc ce n'est pas une situation de proportionnalité. »
- Exemple chiffré complet : Variante 1, `(2, 4, 6)`, `k = 3`, `F = 4` → Prix : `10 € | 16 € | 22 €`. Quotients : `10 ÷ 2 = 5` et `16 ÷ 4 = 4`. Réponse : ✔ « Non, car les quotients ligne 2 ÷ ligne 1 ne sont pas tous égaux. »

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée** (conséquence directe de la définition).
Dans une situation de proportionnalité, chaque valeur de la deuxième ligne s'obtient en multipliant celle de la première ligne par un même nombre non nul `k`.
Donc le quotient de la deuxième ligne par la première vaut toujours `k`.
Si un seul quotient diffère, il n'existe pas de coefficient unique : le tableau n'est pas proportionnel.

**P7 · Piège** (texte)
Ne t'arrête pas après avoir vérifié seulement deux colonnes !
Contre-exemple : dans le tableau `2 → 6`, `4 → 12`, `6 → 15`, les deux premières colonnes donnent le même quotient (`6 ÷ 2 = 3` et `12 ÷ 4 = 3`), mais la troisième donne `15 ÷ 6 = 2,5`.
Il faut vérifier TOUTES les colonnes pour conclure « oui ». En revanche, deux quotients différents suffisent pour conclure « non ».

**P8 · Je prépare mon bilan** (texte à trous)
- « Pour vérifier si un tableau traduit une proportionnalité, on calcule le {{quotient}} de chaque colonne dans le même sens. » | mots à trouver : quotient | distracteurs : produit ; périmètre ; reste
  exemple dessous : « Ex. : 5 ÷ 2 = 2,5 ; 12,5 ÷ 5 = 2,5 ; 20 ÷ 8 = 2,5. »
- « Il faut vérifier {{toutes}} les colonnes pour répondre oui, mais un seul quotient {{différent}} suffit pour répondre non. » | mots à trouver : toutes ; différent | distracteurs : deux ; pair ; négatif
  exemple dessous : « Ex. : 14 ÷ 2 = 7 et 24 ÷ 4 = 6 : comme 7 ≠ 6, on s'arrête et on répond non. »

**P9 · Bilan** (à recopier)
« Titre : Reconnaître la proportionnalité dans un tableau. »
« On calcule le [[quotient]] de la deuxième ligne par la première pour chaque colonne. »
« Si [[tous]] les quotients sont égaux, le tableau représente une situation de proportionnalité. »
« Si deux quotients sont [[différents]], ce n'est pas une situation de proportionnalité. »
« Ex. : 14 ÷ 2 = 7 et 24 ÷ 4 = 6, donc [[7 ≠ 6]] : pas de proportionnalité. »

**P10 · Je vérifie** (quiz)
1) « Le tableau `3 kg → 12 €`, `5 kg → 20 €`, `7 kg → 28 €` représente-t-il une situation de proportionnalité ? » | ✔ Oui, tous les quotients valent 4 ; Non, car les masses sont impaires ; Non, car les prix augmentent de 8 € ; Oui, car 28 > 12 | « On vérifie : 12 ÷ 3 = 4, 20 ÷ 5 = 4 et 28 ÷ 7 = 4. »
2) « Dans le tableau `2 h → 10 €`, `4 h → 18 €`, `6 h → 26 €`, pourquoi n'y a-t-il pas proportionnalité ? » | ✔ Car 10 ÷ 2 = 5 alors que 18 ÷ 4 = 4,5 ; Car on ajoute 8 € à chaque colonne ; Car les nombres sont pairs ; Car 26 n'est pas un multiple de 10 | « Les quotients 5 et 4,5 sont différents. »
3) « Pour prouver qu'un tableau de 4 colonnes EST proportionnel, combien de quotients doit-on vérifier ? » | ✔ Les 4 quotients ; 2 quotients suffisent ; 1 seul quotient ; 3 quotients | « Il faut vérifier toutes les colonnes pour être sûr que le coefficient est partout le même. »

---

### LEÇON p9 — Utiliser une échelle numérique
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras utiliser une échelle numérique (comme 1/1 000 ou 1 : 50 000) pour calculer une distance réelle ou une distance sur un plan.
- Programme : « Identifier des situations de proportionnalité dans des contextes concrets (prix, recettes, distances, échelles). » ; « Utiliser un coefficient de proportionnalité dans des contextes concrets (prix unitaire, vitesse moyenne, échelle, etc.). » — BO n° 10 du 5 mars 2026 (Cycle 4, 5e, rubrique *Proportionnalité*).
- Prérequis : p6 (échelle graphique), p7 (coefficient de proportionnalité), conversions m / cm / km.

**P1 · Objectif** (texte)
Tu sauras lire une échelle numérique comme 1/500 ou 1 : 2 000 et calculer une distance réelle ou une distance sur le plan.

**P2 · Rappel** (quiz)
1) « Combien de centimètres y a-t-il dans 1 mètre ? » | ✔ 100 cm ; 10 cm ; 1 000 cm ; 10 000 cm | « On a 1 m = 100 cm. »
2) « Convertis 3 500 cm en mètres. » | ✔ 35 m ; 350 m ; 3,5 m ; 35 000 m | « Pour passer des cm aux m, on divise par 100 : 3 500 ÷ 100 = 35 m. »

**P3 · Je découvre** (texte)
Une échelle numérique, comme 1/500 (ou 1 : 500), signifie que 1 cm sur le plan représente 500 cm en réalité (dans la même unité).
Exemple : sur le plan d'une cour à l'échelle 1/500, un mur mesure 6 cm. Quelle est sa longueur réelle en mètres ?
① 1 cm sur le plan représente 500 cm en réalité.
② Pour 6 cm : 6 × 500 = 3 000 cm.
③ Je convertis en mètres : 3 000 cm = 30 m. Le mur mesure 30 m en réalité.
[schéma : tableau 2 lignes « Plan (en cm) : 1 | 6 » et « Réalité (en cm) : 500 | 3 000 », avec flèche latérale « × 500 » et conversion « = 30 m »]

**P4 · Pas à pas** (étapes)
« Sur un plan de parc à l'échelle 1/2 000, une allée mesure 80 m en réalité. Quelle est sa longueur sur le plan (en cm) ? »
① Je convertis la longueur réelle dans la même unité que le plan (en cm) : 80 m = 8 000 cm.
② Pour passer de la réalité au plan, je divise par 2 000 : 8 000 ÷ 2 000 = 4.
③ L'allée mesure 4 cm sur le plan.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (bâtiment, `E` ∈ {100, 200, 500}) : « Sur le plan d'un gymnase à l'échelle 1/{E}, un terrain mesure {L} cm. Quelle est sa longueur réelle en mètres ? »
  - Variante 2 (quartier, `E` ∈ {1 000, 2 000, 5 000}) : « Sur le plan d'un quartier à l'échelle 1/{E}, une rue mesure {L} cm. Quelle est sa longueur réelle en mètres ? »
  - Variante 3 (parc, `E` ∈ {1 000, 2 000, 5 000}) : « Sur le plan d'un parc à l'échelle 1/{E}, un sentier mesure {L} cm. Quelle est sa longueur réelle en mètres ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - `E` ∈ {100, 200, 500, 1 000, 2 000, 5 000} (associé à la variante réaliste correspondante)
  - `L` ∈ {3, 4, 5, 6, 7, 8} (en cm sur le plan)
- Contraintes : 36 tirages distincts ; longueur réelle en mètres toujours entière (`L × E ÷ 100`) ; bornes réalistes vérifiées (terrain de 3 m à 40 m ; rue/sentier de 30 m à 400 m).
- Réponse : `L × E ÷ 100`      - Unité : m
- Sous-questions :
  1) « Quelle est la longueur réelle en centimètres ? » (réponse unique : `L × E`)
  2) « Convertis ce résultat en mètres. » (réponse unique : `L × E ÷ 100`)
- 3 mauvaises réponses plausibles :
  1. Oublier de convertir les cm en m → `L × E`
  2. Diviser par 10 au lieu de 100 lors de la conversion → `L × E ÷ 10`
  3. Diviser par 1 000 au lieu de 100 lors de la conversion → `L × E ÷ 1 000`
  *(Preuve de non-collision : en posant `R = L × E ÷ 100 > 0`, les quatre choix valent `R/10 < R < 10 R < 100 R`. Zéro collision sur 100 % des 36 tirages.)*
- Explication : « À l'échelle 1/{E}, {L} cm représentent {L} × {E} = {L × E} cm, soit {L × E ÷ 100} m. »
- Exemple chiffré complet : E = 500, L = 6 → 6 × 500 = 3 000 cm = 30 m. Mauvais choix : 3 000, 300, 3.

**P6 · Démonstration** (texte)
Statut : **Propriété vérifiée sur un exemple** (sens du rapport d'échelle).
Une échelle est le quotient de la longueur sur le plan par la longueur réelle, exprimées dans la **même unité**.
Exemple : si un mur de 20 m (soit 2 000 cm) est dessiné par un segment de 4 cm, le rapport vaut `4 / 2 000 = 1 / 500`. L'échelle est donc `1/500`.

**P7 · Piège** (texte)
Ne confonds pas l'unité de l'échelle !
Contre-exemple : à l'échelle `1/1 000`, 1 cm sur le plan représente `1 000 cm` (soit 10 m), et NON `1 000 m`.
Un segment de 5 cm représente donc `5 × 10 = 50 m` (et non 5 000 m).

**P8 · Je prépare mon bilan** (texte à trous)
- « Dans une échelle numérique, la longueur sur le plan et la longueur réelle sont toujours exprimées dans la {{même}} unité. » | mots à trouver : même | distracteurs : plus grande ; différente ; double
  exemple dessous : « Ex. : à l'échelle 1/500, 1 cm sur le plan représente 500 cm en réalité. »
- « Pour trouver la longueur réelle, on {{multiplie}} la longueur du plan par le dénominateur de l'échelle, puis on {{convertit}} si besoin. » | mots à trouver : multiplie ; convertit | distracteurs : divise ; soustrait ; simplifie
  exemple dessous : « Ex. : 6 cm à l'échelle 1/500 → 6 × 500 = 3 000 cm = 30 m. »

**P9 · Bilan** (à recopier)
« Titre : L'échelle numérique. »
« Une échelle numérique compare le plan et la réalité dans la [[même unité]]. »
« À l'échelle 1/500, 1 cm sur le plan représente [[500 cm]] en réalité. »
« Plan vers réalité : on [[multiplie]] par le dénominateur, puis on convertit. »
« Réalité vers plan : on convertit en cm, puis on [[divise]] par le dénominateur. »
« Ex. : 6 cm à l'échelle 1/500 → 6 × 500 = 3 000 cm = [[30 m]]. »

**P10 · Je vérifie** (quiz)
1) « À l'échelle 1/200, que représente 1 cm sur le plan ? » | ✔ 2 m ; 200 m ; 20 m ; 0,2 m | « 1 cm représente 200 cm, et 200 cm = 2 m. »
2) « Sur un plan à l'échelle 1/1 000, un bâtiment mesure 4 cm. Quelle est sa longueur réelle ? » | ✔ 40 m ; 4 000 m ; 400 m ; 4 m | « On calcule 4 × 1 000 = 4 000 cm, soit 40 m. »
3) « Un mur mesure 25 m en réalité. Quelle est sa longueur sur un plan à l'échelle 1/500 ? » | ✔ 5 cm ; 50 cm ; 0,5 cm ; 12,5 cm | « On convertit 25 m = 2 500 cm, puis on divise : 2 500 ÷ 500 = 5 cm. »

---

### LEÇON p10 — Vitesse moyenne : distance et durée
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras calculer une vitesse moyenne ou une distance parcourue à vitesse constante dans des cas simples en conservant les unités.
- Programme : « Utiliser un coefficient de proportionnalité dans des contextes concrets (prix unitaire, vitesse moyenne, échelle, etc.). » — BO n° 10 du 5 mars 2026 (Cycle 4, 5e, rubrique *Proportionnalité*) (complément hors BO : Éduscol, dire « 60 kilomètres par heure » et conserver les unités).
- Prérequis : p7 (coefficient de proportionnalité), durées usuelles.

**P1 · Objectif** (texte)
Tu sauras calculer une vitesse moyenne ou une distance parcourue à vitesse constante, en gardant les bonnes unités.

**P2 · Rappel** (quiz)
1) « Une voiture roule à 80 km/h (80 kilomètres par heure). Quelle distance parcourt-elle en 1 heure ? » | ✔ 80 km ; 40 km ; 160 km ; 1 km | « 80 km/h signifie 80 kilomètres parcourus en 1 heure. »
2) « Quelle fraction d'heure représente 30 minutes ? » | ✔ 0,5 h ; 0,3 h ; 3 h ; 0,25 h | « 30 minutes, c'est la moitié d'une heure, soit 0,5 h. »

**P3 · Je découvre** (texte)
À vitesse constante, la distance parcourue est proportionnelle à la durée du trajet. La vitesse moyenne est le coefficient de proportionnalité.
Exemple : un train parcourt 360 km en 3 h. Quelle est sa vitesse moyenne ?
① Je cherche la distance parcourue en 1 h : 360 ÷ 3 = 120.
② Le train parcourt 120 km en 1 h.
③ Sa vitesse moyenne est de 120 km/h (120 kilomètres par heure).
[schéma : tableau 2 lignes « Durée (en h) : 3 | 1 » et « Distance (en km) : 360 | 120 », avec flèche latérale « × 120 »]

**P4 · Pas à pas** (étapes)
« Une cycliste roule à la vitesse constante de 20 km/h pendant 2,5 h (2 h 30 min). Quelle distance parcourt-elle ? »
① En 1 h, elle parcourt 20 km.
② Je multiplie la vitesse par la durée : 20 × 2,5 = 50.
③ Elle parcourt 50 km.

**P5 · À toi** (exercice généré)
- Énoncé type :
  - Variante 1 (vélo, `v` ∈ {15, 18, 20, 24}) : « Un cycliste roule à vitesse constante et parcourt {d} km en {t} h. Quelle est sa vitesse moyenne en km/h ? »
  - Variante 2 (voiture, `v` ∈ {60, 70, 80, 90}) : « Une voiture roule à vitesse constante et parcourt {d} km en {t} h. Quelle est sa vitesse moyenne en km/h ? »
  - Variante 3 (train, `v` ∈ {120, 150, 180}) : « Un train roule à vitesse constante et parcourt {d} km en {t} h. Quelle est sa vitesse moyenne en km/h ? »
- Format de réponse : saisie nombre (ou QCM 4 choix en mode révision)
- Variables :
  - `t` ∈ {2, 3, 4} (en heures)
  - `v` selon variante (en km/h) ; `d = v × t` (en km)
- Contraintes : 33 tirages distincts ; vitesse et distance toujours entières et réalistes (vélo : 30 à 96 km en 2 à 4 h ; voiture : 120 à 360 km ; train : 240 à 720 km).
- Réponse : `v` (`d ÷ t`)      - Unité : km/h
- 3 mauvaises réponses plausibles :
  1. Multiplier la distance par la durée → `d × t`
  2. Soustraire la durée à la distance → `d − t`
  3. Additionner la distance et la durée → `d + t`
  *(Preuve de non-collision : comme `t ≥ 2` et `v ≥ 15`, on a `d − t − v = v(t − 1) − t ≥ 15 − 2 = 13 > 0`, donc strictement `v < d − t < d + t < d × t`. Zéro collision sur 100 % des 33 tirages.)*
- Explication : « La vitesse moyenne est la distance parcourue en 1 h : {d} ÷ {t} = {v} km/h. »
- Exemple chiffré complet : Variante 2, v = 80, t = 3 → d = 240 km. Réponse : 240 ÷ 3 = 80 km/h. Mauvais choix : 720 (240 × 3), 237 (240 − 3), 243 (240 + 3).

**P6 · Démonstration** (texte)
Statut : **Propriété démontrée sur un exemple** (lien avec le coefficient de proportionnalité).
Si un bateau parcourt 75 km en 3 h à vitesse constante, sa vitesse est le coefficient `75 ÷ 3 = 25 km/h`.
En 5 h, il parcourt donc `5 × 25 = 125 km`.
Les unités se suivent : des kilomètres divisés par des heures donnent des kilomètres par heure (`km/h`).

**P7 · Piège** (texte)
Attention à la conversion des minutes en heures décimales !
Contre-exemple : `1 h 30 min` ne s'écrit PAS `1,3 h`.
Comme 30 min est la moitié d'une heure, `1 h 30 min = 1,5 h`.
À 80 km/h pendant 1 h 30 min, on parcourt `80 × 1,5 = 120 km` (et non `80 × 1,3 = 104 km`).

**P8 · Je prépare mon bilan** (texte à trous)
- « À vitesse constante, la distance parcourue est {{proportionnelle}} à la {{durée}} du trajet. » | mots à trouver : proportionnelle ; durée | distracteurs : égale ; longueur ; masse
  exemple dessous : « Ex. : à 80 km/h, on parcourt 80 km en 1 h et 240 km en 3 h. »
- « Pour calculer une vitesse moyenne en km/h, on {{divise}} la distance en kilomètres par la durée en {{heures}}. » | mots à trouver : divise ; heures | distracteurs : multiplie ; secondes ; minutes
  exemple dessous : « Ex. : 360 km en 3 h → 360 ÷ 3 = 120 km/h. »

**P9 · Bilan** (à recopier)
« Titre : Vitesse moyenne. »
« À vitesse constante, la distance est [[proportionnelle]] à la durée. »
« Pour calculer une vitesse moyenne, on [[divise]] la distance par la durée. »
« Pour calculer une distance, on [[multiplie]] la vitesse par la durée. »
« Ex. : 360 km en 3 h donne 360 ÷ 3 = [[120 km/h]]. »
« Piège : 1 h 30 min vaut [[1,5 h]] et non 1,3 h. »

**P10 · Je vérifie** (quiz)
1) « Un scooter parcourt 90 km en 2 h. Quelle est sa vitesse moyenne ? » | ✔ 45 km/h ; 180 km/h ; 88 km/h ; 92 km/h | « On divise la distance par la durée : 90 ÷ 2 = 45 km/h. »
2) « Un marcheur avance à 5 km/h pendant 3 h. Quelle distance parcourt-il ? » | ✔ 15 km ; 8 km ; 2 km ; 20 km | « On multiplie la vitesse par la durée : 5 × 3 = 15 km. »
3) « Un train roule à 120 km/h pendant 1 h 30 min. Quelle distance parcourt-il ? » | ✔ 180 km ; 156 km ; 150 km ; 240 km | « 1 h 30 min = 1,5 h, donc on calcule 120 × 1,5 = 180 km. »

---

### LEÇON p11 — Reconnaître et représenter la proportionnalité sur un graphique
- Niveau : 5e      - Facultative : non
- Objectif : Tu sauras reconnaître graphiquement une situation de proportionnalité (droite ou nuage de points passant par l'origine) et lire une valeur sur le graphique.
- Programme : « Représenter une situation de proportionnalité par un tableau ou un graphique. » ; « Reconnaitre une situation de proportionnalité à partir d’un tableau ou d’un graphique. » ; « Reconnaitre graphiquement qu’un nuage de points est ou n’est pas associé à une situation de proportionnalité entre données discrètes. » ; « Caractériser graphiquement la proportionnalité. » — BO n° 10 du 5 mars 2026 (Cycle 4, 5e, rubriques *Proportionnalité* et *Fonctions*).
- Prérequis : p5 (tableau), p8 (reconnaître dans un tableau), repère orthogonal (5e).

**P1 · Objectif** (texte)
Tu sauras reconnaître sur un graphique si deux grandeurs sont proportionnelles et lire une valeur correspondante.

**P2 · Rappel** (quiz)
1) « Dans un repère, quelles sont les coordonnées de l'origine O ? » | ✔ (0 ; 0) ; (1 ; 1) ; (0 ; 1) ; (1 ; 0) | « L'origine O est le point où les deux axes se coupent, de coordonnées (0 ; 0). »
2) « Dans un repère, le point A(3 ; 12) a pour abscisse : » | ✔ 3 ; 12 ; 15 ; 4 | « Le premier nombre des coordonnées est l'abscisse (axe horizontal) : ici 3. »

**P3 · Je découvre** (texte)
Une situation de proportionnalité se représente par une droite passant par l'origine O(0 ; 0) — ou, pour des données discrètes (ex. nombre d'objets), par un nuage de points alignés avec l'origine.
Exemple : on place les points du tableau « Masse (kg) : 1 | 2 | 4 » et « Prix (€) : 3 | 6 | 12 ».
① On place les points (1 ; 3), (2 ; 6) et (4 ; 12) dans le repère.
② Tous ces points sont alignés avec l'origine (0 ; 0).
③ La droite qui les relie passe par l'origine : c'est bien une situation de proportionnalité.
[schéma : repère orthogonal avec axe horizontal « Masse (en kg) » de 0 à 5, axe vertical « Prix (en €) » de 0 à 15, points placés en (0;0), (1;3), (2;6), (4;12) reliés par une demi-droite rouge]

**P4 · Pas à pas** (étapes)
« Sur le graphique d'une situation de proportionnalité, la droite passe par O(0 ; 0) et par le point (2 ; 5) représentant 2 kg pour 5 €. Combien coûtent 4 kg ? »
① Je repère 4 sur l'axe horizontal (la masse en kg).
② Je monte verticalement jusqu'à la droite, puis je lis la valeur sur l'axe vertical (le prix en €).
③ Je lis 10 : 4 kg coûtent 10 €.
[schéma : repère avec droite passant par (0;0) et (2;5), pointillés montant de x = 4 jusqu'à la droite puis vers y = 10]

**P5 · À toi** (exercice généré — avec support graphique dessiné)
- Support graphique affiché : un repère orthogonal gradué avec les deux axes nommés (ex. axe horizontal « Masse (en kg) » de 0 à 5, axe vertical « Prix (en €) » de 0 à 20) affichant le tracé généré.
- Énoncé type : « Observe ce graphique ({Contexte}). Représente-t-il une situation de proportionnalité ? »
  - Variante 1 (courses) : Masse (en kg) / Prix (en €)
  - Variante 2 (sport) : Durée (en min) / Distance (en km)
  - Variante 3 (papeterie, données discrètes) : Nombre de cahiers / Prix (en €)
- Format de réponse : QCM 4 choix
- Variables :
  - `cas` ∈ {1 : droite passant par O ; 2 : nuage de 4 points alignés avec O ; 3 : droite ne passant PAS par O (`y = a x + b`, `b` ∈ {2, 4, 6}) ; 4 : courbe passant par O (`y = x²` ou ligne brisée passant par `(0;0)`)}
  - `a` ∈ {2, 3, 4} (pente pour les cas 1, 2, 3) ; `b` ∈ {2, 4, 6} (ordonnée à l'origine pour le cas 3)
- Contraintes : 24 configurations graphiques distinctes ; les cas pièges 3 (droite sans origine) et 4 (courbe avec origine) représentent chacun 25 % des tirages.
- Réponse :
  - Cas 1 ou 2 → ✔ « Oui, car les points sont alignés avec l'origine (0 ; 0). »
  - Cas 3 → ✔ « Non, car la droite ne passe pas par l'origine (0 ; 0). »
  - Cas 4 → ✔ « Non, car les points ne sont pas alignés (ce n'est pas une droite). »
- Unité : aucune
- 3 mauvaises réponses plausibles : les 3 autres justifications ci-dessus (plus « Oui, car la courbe monte régulièrement. » pour remplacer la bonne réponse quand besoin). Les 4 choix sont toujours strictement distincts.
- Explication : « Une situation de proportionnalité est représentée par une droite (ou des points alignés) passant par l'origine O(0 ; 0) : les deux conditions sont indispensables. »
- Exemple chiffré complet : Cas 3, `a = 2`, `b = 4` → droite passant par `(0 ; 4)`, `(2 ; 8)`, `(4 ; 12)`. Réponse : ✔ « Non, car la droite ne passe pas par l'origine (0 ; 0). »

**P6 · Démonstration** (texte)
Statut : **Propriété admise en 5e, vérifiée sur un exemple** (sera démontrée en 3e avec le théorème de Thalès).
Dans une situation de proportionnalité, si la première grandeur vaut 0, alors la seconde vaut aussi 0 (car `0 × k = 0`) : la représentation passe donc par l'origine O(0 ; 0).
De plus, à chaque fois qu'on avance de 1 unité horizontalement, on monte toujours de la même hauteur `k` : les points forment donc une droite.

**P7 · Piège** (texte)
Il faut les DEUX conditions en même temps : une droite ET qui passe par l'origine !
Contre-exemple 1 : une droite qui coupe l'axe vertical en `(0 ; 4)` (frais fixes de 4 €) n'est PAS une situation de proportionnalité.
Contre-exemple 2 : une courbe qui passe par `(0 ; 0)` mais qui se courbe vers le haut n'est PAS une situation de proportionnalité.
[schéma : deux petits repères côte à côte, l'un avec une droite passant par (0;4) barrée d'une croix rouge, l'autre avec une courbe passant par (0;0) barrée d'une croix rouge]

**P8 · Je prépare mon bilan** (texte à trous)
- « Une situation de proportionnalité se représente par une {{droite}} qui passe par l'{{origine}} du repère. » | mots à trouver : droite ; origine | distracteurs : courbe ; graduation ; moitié
  exemple dessous : « Ex. : les points (0 ; 0), (1 ; 3) et (4 ; 12) sont alignés avec l'origine. »
- « Pour des données discrètes, le nuage de points doit être {{aligné}} avec le point (0 ; 0). » | mots à trouver : aligné | distracteurs : courbé ; vertical ; séparé
  exemple dessous : « Ex. : 1 cahier → 2 €, 2 cahiers → 4 €, 3 cahiers → 6 € : points alignés avec (0 ; 0). »

**P9 · Bilan** (à recopier)
« Titre : Graphique et proportionnalité. »
« Une situation de proportionnalité se représente par une [[droite]] passant par l'[[origine]] O(0 ; 0). »
« Pour des données discrètes, les points sont [[alignés]] avec l'origine O(0 ; 0). »
« Réciproquement, toute droite passant par l'origine décrit une situation de [[proportionnalité]]. »
« Piège : il faut les [[deux]] conditions (droite ET passage par l'origine). »

**P10 · Je vérifie** (quiz)
1) « Un graphique montre une droite qui passe par les points (0 ; 5) et (2 ; 9). Est-ce une situation de proportionnalité ? » | ✔ Non, car la droite ne passe pas par l'origine ; Oui, car c'est une droite ; Oui, car la droite monte ; Non, car 5 est impair | « Une droite qui passe par (0 ; 5) ne passe pas par l'origine (0 ; 0). »
2) « Un graphique montre une courbe qui passe par (0 ; 0), (1 ; 1), (2 ; 4) et (3 ; 9). Est-ce une situation de proportionnalité ? » | ✔ Non, car les points ne sont pas alignés ; Oui, car elle passe par l'origine ; Oui, car les valeurs augmentent ; Non, car les coordonnées sont entières | « Les points ne forment pas une droite, donc ce n'est pas proportionnel. »
3) « Sur une droite passant par l'origine et par le point (2 ; 7), quelle est l'ordonnée du point d'abscisse 6 ? » | ✔ 21 ; 11 ; 14 ; 42 | « Comme c'est proportionnel et que 6 = 3 × 2, on calcule 3 × 7 = 21. »
---

## Intégration (build 78) : corrections validées par le propriétaire
Leçons dans `js/2-course-prop5.js`, générateurs dans `js/2-prop5.js`. Ces fichiers font foi sur le texte ci-dessus.
- p9 : page « Une carte au 1 : 50 000 » ajoutée (réponse en km) ; exercice dans les deux sens, plus la carte.
- p10 : vitesse moyenne définie ; l'exercice demande la vitesse ou la distance (dont 1 h 30), mauvais choix revus.
- p11 : graphique jusqu'à 30, cahiers en points seuls ; bilan « une droite qui monte depuis l'origine » ; renvoi à Thalès retiré.
- p7, p10 : « démontrée sur un exemple » devient « vérifiée sur un exemple ».
- p7 à p11 : une question à plusieurs bonnes réponses dans « Je vérifie ». En 6e, p2 et f2 passent à 3 bonnes réponses.
- Énoncés, choix et explications raccourcis quand il le fallait pour tenir à 360 × 740.
