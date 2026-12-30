# Chapitre Probabilités : découpage (6e à 3e)

> **Statut** : **validé par le propriétaire le 30/12/2026** (choix 1 à 5). Lot 1 en ligne (build 148), notes : `probabilites_lot1.md`. Lot 2 en ligne (build 149), notes : `probabilites_lot2.md`. Lot 3 en ligne (build 150), notes : `probabilites_lot3.md`. Lot 4 en ligne (build 151), notes : `probabilites_lot4.md`. Lot 5 en ligne (build 152), notes : `probabilites_lot5.md`. **Chapitre terminé.** Écrit par Claude, sans Gemini.
> **Fil conducteur** : on liste ce qui peut arriver, on compte, on écrit un nombre entre 0 et 1. Puis on répète l'expérience et on compare avec les fréquences.
> **Prérequis** : fréquences (st3, st4), fractions égales, pourcentages. Nombres premiers et multiples pour les brevets.

## Leçons
| Leçon | Classe | Titre | Une idée | Erreur fréquente | Source |
|---|---|---|---|---|---|
| pb1 | 6e | Placer une probabilité entre 0 et 1 | Impossible = 0, certain = 1 ; pièce équilibrée au milieu | Croire que « très rare » veut dire « impossible » | ① |
| pb2 | 6e | Calculer une probabilité | 3 boules noires sur 10 : 3/10 = 0,3 = 30 % | Diviser les noires par les blanches (3/7) | ② |
| pb3 | 6e | Répéter une expérience | 60 lancers d'un dé : comparer la proportion de 6 à 1/6 | « Le 6 n'est pas sorti, il va sortir » | ③ |
| pb4 | 5e | Expérience, issue, évènement | Lister les issues, puis celles qui réalisent l'évènement | Confondre une issue et un évènement | ④ |
| pb5 | 5e | A-t-on le droit de compter ? | Les issues doivent avoir la même probabilité (dé équilibré, objets identiques) | « Deux issues, donc une chance sur deux » | ⑤ |
| pb6 | 5e | Probabilité d'un évènement | Issues favorables sur issues possibles ; fraction, décimal, pourcentage | Oublier une issue favorable | ⑤ ⑥ |
| pb7 | 5e | Noter les fréquences | 20 lancers dans un tableau d'effectifs et de fréquences (suite de st4) | Prendre la fréquence observée pour la probabilité | ⑦ |
| pb8 | 4e | L'évènement contraire | Gagner : 0,4, donc perdre : 1 − 0,4 = 0,6 | Contraire de « plus de 4 » : dire « moins de 4 » | ⑧ |
| pb9 | 4e | Issues de probabilités différentes | Dé truqué ou osselet : la somme des probabilités est 1, on additionne celles qui conviennent | Compter les issues comme avec un dé équilibré | ⑨ |
| pb10 | 4e | Probabilité et aires | Cible : aire de la zone sur aire totale | Comparer les longueurs au lieu des aires | ⑨ |
| pb11 | 4e, facultative | « Et », « ou » : ∩ et ∪ | Avec A = {3 ; 6} et B = {2 ; 4 ; 6}, lire l'intersection et la réunion | Compter deux fois l'issue commune | ⑩ |
| pb12 | 3e | Deux épreuves : lister les issues | Tableau à double entrée : une pièce puis un dé, 12 issues | Compter (fille ; garçon) et (garçon ; fille) pour une seule issue | ⑪ |
| pb13 | 3e | Deux épreuves : calculer | Compter les cases du tableau : tirage avec remise, somme de deux dés | Croire que toutes les sommes ont la même probabilité | ⑪ |
| pb14 | 3e | « Au moins un » | Passer par le contraire : au moins une fille = pas deux garçons | Compter seulement « exactement une » | ⑫ |
| pb15 | 3e | Fréquence et probabilité | 10, 100, puis 10 000 lancers : la fréquence se stabilise | Trouver un dé truqué après 10 lancers | ⑬ |
| pb16 | 3e | Simuler le hasard | Nombre aléatoire entre 1 et 6, au tableur et avec Scratch | Se tromper de bornes ; croire que la somme de deux dés est un nombre au hasard de 2 à 12 | ⑭ |
| pb17 | 3e, facultative | Calculer avec « ou » | P(A ∪ B) + P(A ∩ B) = P(A) + P(B) | Additionner sans retirer la partie commune | ⑮ |
| pb18 | 3e 🎓 | Brevet : deux urnes | Compter, justifier 1/3, comparer deux probabilités | | ⑯ |
| pb19 | 3e 🎓 | Brevet : deux boîtes, un produit | Tableau à double entrée, puis vrai ou faux | | ⑰ |

Et une fiche mémo (`pbm`). Soit 19 leçons, dont 2 facultatives et 2 brevets.

**La 6e est concernée** : le programme 2025, en vigueur, demande trois choses, une par leçon (pb1 à pb3). On n'y exige pas les mots « issue » et « évènement » : « Il n’est pas attendu que l’élève utilise le vocabulaire spécifique aux probabilités (expérience, issue, univers, évènement) de manière autonome, mais le professeur peut l’employer. »

**Différence entre pb3, pb7 et pb15**, qui parlent toutes de répétition : pb3 compare une proportion à une probabilité ; pb7 construit le tableau et rappelle la fréquence ; pb15 fait varier le nombre de lancers.

## Étapes (3e)
1. **Expériences à deux épreuves** : pb12, pb13, pb14
2. **Fréquences et simulation** : pb15, pb16
3. **Calculer avec « ou » (facultatif)** : pb17
4. 🎓 **Brevet**, à part : pb18, pb19

En 6e, 5e et 4e : 4 leçons au plus par classe, une liste suffit.

## Lots
| Lot | Leçons | En plus |
|---|---|---|
| 1 | pb1 à pb3 (6e) | jeu « Place l'évènement », lexique : probabilité, hasard ; questions déjà en ligne corrigées |
| 2 | pb4 à pb7 (5e) | jeu « Compose le sac », évaluation de 5e, lexique : expérience aléatoire, issue, évènement, équiprobabilité ; lien ajouté dans « fréquence » |
| 3 | pb8 à pb11 (4e) | évaluation de 4e, lexique : évènement contraire |
| 4 | pb12 à pb16 (3e) | jeu « La course des sommes », lexique : tableau à double entrée, simulation |
| 5 | pb17 à pb19 | fiche mémo, évaluation de 3e, dernière relecture du chapitre |

- **Place l'évènement** (6e) : une situation, une échelle de 0 à 1, toucher la bonne graduation.
- **Compose le sac** (5e) : colorier les boules pour obtenir la probabilité demandée (idée d'Éduscol, 6e : 1/4, 25 % ou 0,25). Sac de 8, 12 ou 20 boules.
- **La course des sommes** (3e) : choisir une somme de deux dés, lancer beaucoup de fois, voir laquelle avance le plus, puis expliquer avec le tableau.
- **Évaluations** : 10 questions en 5e, 4e et 3e. pb11 et pb17 (facultatives) n'y sont pas. L'évaluation de 5e porte aussi sur pb1 à pb3.
- **Dessins à créer** : échelle de 0 à 1, sac de boules, roue, cible quadrillée, dé, tableau à double entrée, fréquences selon le nombre de lancers.

## Citations officielles (mot pour mot)
- ① BO 2025, 6e : « Savoir que la probabilité d’un évènement est un nombre compris entre 0 et 1 »
- ② BO 2025, 6e : « Calculer des probabilités dans des situations simples d’équiprobabilité »
- ③ BO 2025, 6e : « Comparer des résultats d’une expérience aléatoire répétée à une probabilité calculée »
- ④ BO 2026, 5e : « Utiliser le vocabulaire des probabilités dans des contextes concrets : expérience aléatoire, issue, évènement. »
- ⑤ BO 2026, 5e : « Attribuer des probabilités dans des cas simples (équiprobabilité). »
- ⑥ BO 2026, 5e : « Donner la probabilité sous diverses formes (fraction, décimale, pourcentage) pour les cinq premiers évènements ci-dessus. »
- ⑦ BO 2026, 5e : « Répéter matériellement une expérience aléatoire simple. Enregistrer les résultats observés dans un tableau d’effectifs et de fréquences. »
- ⑧ BO 2020 : « Probabilité d’événements certains, impossibles, contraires. » ; attendus Éduscol, 4e : « Il reconnaît des événements contraires et s’en sert pour calculer des probabilités. »
- ⑨ Attendus Éduscol, 4e : « Il calcule des probabilités dans des cas d’équiprobabilité comme les osselets (à partir d’informations admises sur les probabilités de chaque face), des cibles (par calcul d’aires)… » ; repères 2019, 4e : « Les calculs de probabilités concernent des situations simples, mais ne relevant pas nécessairement du modèle équiprobable. »
- ⑩ BO 2026, 4e : « Définir : complémentaire, réunion, intersection, ensemble vide (évènement impossible). » (en vigueur en 4e à la rentrée 2027)
- ⑪ Attendus Éduscol, 3e : « À partir de dénombrements, il calcule des probabilités pour des expériences aléatoires simples à une ou deux épreuves. » ; repères 2019, 3e : « Les dénombrements s’appuient alors uniquement sur des tableaux à double entrée, la notion d’arbre ne figurant pas au programme. »
- ⑫ Attendus Éduscol, 3e : « Calcule la probabilité que le couple ait au moins une fille. » et « Il peut utiliser le fait que c’est l’événement contraire d’avoir deux garçons. »
- ⑬ BO 2020 : « Faire le lien entre fréquence et probabilité. » ; attendus Éduscol, 3e : « Il fait le lien entre stabilisation des fréquences et probabilités. »
- ⑭ Repères 2019, 3e : « Les élèves simulent une expérience aléatoire à l’aide d’un tableur ou d’un logiciel de programmation. »
- ⑮ BO 2026, 3e : « Connaitre et savoir appliquer la relation 𝑃(𝐴 ∪ 𝐵) + 𝑃(𝐴 ∩ 𝐵) = 𝑃(𝐴) + 𝑃(𝐵). » (en vigueur en 3e à la rentrée 2028)
- ⑯ Brevet, Métropole Antilles Guyane, 26 juin 2025, exercice 1 (sujet lu, recueil APMEP 2025).
- ⑰ Brevet, Polynésie, 27 juin 2024, exercice 4 (sujet lu, recueil APMEP 2024).

## Les deux brevets (recopiés, puis recalculés par programme)
- **⑯** Urne A : 7 ; 10 ; 12 ; 15 ; 24 ; 30. Urne B : 2 ; 5 ; 6 ; 8 ; 17 ; 18 ; 21 ; 22 ; 25. Boules indiscernables au toucher.
  1. Nombre pair dans A : 4/6 = 2/3.
  2. Nombre premier dans B : 2 ; 5 ; 17, donc 3/9 = 1/3.
  3. Multiples de 6 : trois dans A (12 ; 24 ; 30), deux dans B (6 ; 18). Réponse : l'urne A.
  4. Au moins 20 : 2/6 dans A et 3/9 dans B, soit 1/3 dans les deux.
  5. Avec une boule 50 de plus dans chaque urne : 3/7 et 4/10. Les probabilités ne sont plus égales.
- **⑰** Boîte 1 : 2 ; 3 ; 5. Boîte 2 : 3 ; 5. On s'intéresse au produit.
  1. Produits : 6 ; 10 ; 9 ; 15 ; 15 ; 25.
  2. Obtenir 15 : 2/6 = 1/3.
  3. Multiple de 3 : 4/6 = 2/3. L'affirmation « 2 chances sur 3 » est vraie.
  4. Troisième boîte : 165 = 15 × 11 et 78 = 6 × 13, seules possibilités. Les nombres sont 11 et 13.
- **Brevet 2026 (sujet officiel)**, exercice 3, question 4 : 28 000 images sur 50 000, soit 0,56. À placer dans « Je vérifie » de pb13, avec un tableau.

## Déjà dans l'app
- **À garder** : 18 modèles de questions d'entraînement ; fiche de méthode « Probabilités en schémas » ; thème « Données » et compétence « Probabilités » ; fiche de lexique « fréquence » ; faux tableur. Aucun mot de probabilités dans le lexique.
- **Rien en 6e** : aucune question de probabilités n'y arrive, alors que le programme 2025 en demande.

**Questions dans la mauvaise classe** (champ `grade` : 1 = 6e, 4 = 3e)
| Question | Fichier | Aujourd'hui | Proposition |
|---|---|---|---|
| Roue, « 3 chances sur 5 », billes rouges (4 modèles) | `auto` 25 et 27, `plus` 15, `exercises` 134 | 5e | 6e |
| Contraire : « Gagner : 35 %, perdre ? », pluie (2 modèles) | `auto` 26, `plus` 38 | 5e | 4e |
| Fréquence de germination | `plus` 19 | 4e | 5e, et corriger « On a lancé 20 fois une graine » en « On a semé 20 graines » |
| Billes « pas rouge », même question que `plus` 34 | `exercises` 170 | 4e | 5e, comme l'autre |
| Séries de 2 à 4 lancers de pièce | `plus` 24 | 3e | 3e, mais deux épreuves au plus |

**Questions hors programme du collège** (5 modèles)
| Question | Fichier | Aujourd'hui | Problème |
|---|---|---|---|
| Gain moyen, bénéfice moyen (2 modèles) | `plus` 28, `hard` 54 | 3e | L'espérance n'est dans aucun des textes |
| Deux tirages sans remise | `hard` 45 | 3e | Produit de probabilités ; les attendus donnent un tirage avec remise |
| Réussir les deux, 40 % et 50 % | `exercises` 162 | 3e | Produit de probabilités, pas de tableau possible |
| Au moins une réussite en 2 essais | `hard` 50 | 4e | Même problème, et une classe trop tôt |

**Fiche « Probabilités en schémas »** : elle montre tout, dès la 6e, y compris le gain moyen et la multiplication des probabilités. Proposition : une classe par leçon, comme pour les statistiques (`KIND_GRADES`), et retirer ces deux sujets.

**Étoile impossible à gagner** : la 4e étoile de cette fiche (« Expérience ») n'est donnée nulle part. Ses questions existent (`2-simulation-lesson.js`) mais aucun écran ne les affiche. Proposition : les reprendre dans pb15 et donner l'étoile à la fin de cette leçon.

## Choix à valider
1. **Ajouter la 6e** : trois leçons courtes, car le programme 2025 l'exige. Pas d'évaluation propre à la 6e, comme en Statistiques.
2. **Facultatives** : pb11 (« et », « ou ») et pb17 (relation avec ∪ et ∩), jusqu'en 2027 et 2028. Leurs questions restent dans leur leçon.
3. **Tableau à double entrée seulement**, pas d'arbre : c'est la consigne des repères de 2019, encore valables en 3e. Le CM2 et le programme 2026 l'acceptent ; on pourra l'ajouter en 2028.
4. **Questions en ligne** : reclasser les premières, retirer les 5 modèles hors programme.
5. **Étoile « Expérience »** : la rendre possible avec pb15.
6. **Leçons déjà vues en classe** : **aucune** (réponse du propriétaire du 30/12/2026) : `CONFIG.DAILY.SEEN` reste sans Probabilités.

Orthographe : « évènement », comme dans les programmes de 2025 et 2026 ; le lexique acceptera aussi « événement ».

Code : chapitre `proba`, préfixe `pb`, fiche mémo `pbm`, à la fin de `CHAPTER_ORDER`, thème « Données ». Bloc de reprise : version 13, 24 cases.
