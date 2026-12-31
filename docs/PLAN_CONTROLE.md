# Plan : « J'ai un contrôle »

Écrit le 31/12/2026, point de départ : build 190. **En attente de l'accord du propriétaire, rien n'est codé.** À supprimer une fois le travail publié, avec une ligne dans `HISTORIQUE.md`.

## But
L'élève coche les leçons de son contrôle et la date. Jusque-là, **« Mes 5 minutes » révise ces leçons** ; ensuite, elle reprend normalement. Pas de nouvelle carte sur l'accueil, pas de nouveau contenu de maths, rien n'est envoyé.
Différence avec le travail de la classe : le professeur donne 1 à 3 leçons à faire une fois ; ici, l'élève prépare tout un contrôle, en plusieurs passages.

## Ce que voit l'élève
1. **Entrée** : bouton « 📝 J'ai un contrôle » dans « Réviser ». Il choisit ses leçons (10 au maximum, jamais au-dessus de sa classe), puis la date (de demain à 30 jours). Mêmes écrans que « Préparer un travail ».
2. **Accueil** : la carte « ▶ Mes 5 minutes » devient « ▶ Contrôle vendredi », avec « 5 leçons sur 8 revues ». Les jours de la semaine restent affichés. Un travail de la classe garde sa carte, au-dessus.
3. **Écran du contrôle** (depuis « Réviser » et la fin de séance) : date et liste des leçons avec leur état : « pas encore revue », « 🔁 à retravailler », « ✅ réussie la dernière fois ». Toucher une leçon l'ouvre. Boutons « Encore une séance », « Modifier », « Retirer ».
4. **Le jour du contrôle** : la carte dit « Contrôle aujourd'hui » et ouvre cet écran, pour relire une leçon. Aucune question imposée.
5. **Le lendemain** : « Mes 5 minutes » redevient normale, sans écran en plus.

Ton : jamais « tu es prêt », jamais de reproche. L'app dit seulement ce qui est revu et ce qui reste. Un seul contrôle à la fois.

## Répartition
| Moment | Séance |
|---|---|
| Jours ordinaires | 3 leçons × 2 questions (au lieu de 2 × 2), puis, comme aujourd'hui : quelques pages d'une leçon ratée, ou 2 autres leçons |
| La veille | série mélangée : 1 question par leçon du contrôle, puis quelques pages d'une leçon ratée |

- Choix des leçons : une jamais revue, une ratée, une jamais revue… S'il reste peu de jours, les jamais revues passent toutes d'abord. Ensuite, celles réussies depuis le plus longtemps.
- Contrôle ajouté la veille : directement la série mélangée.
- « Mes 5 minutes » déjà faites ce jour-là : le contrôle commence le lendemain, ou tout de suite avec « Encore une séance ».
- Jour manqué : rien à rattraper, le choix se refait chaque jour avec ce qui reste.

Simulation (un élève qui rate une leçon sur deux, une séance par jour, aujourd'hui compris) : avec 3 leçons par jour, tout est vu avant la veille dans tous les cas essayés.

| Leçons | Jours avant le contrôle | Passages par leçon, en moyenne |
|---|---|---|
| 4 | 3 | 2,6 |
| 8 | 4 | 2,2 |
| 8 | 7 | 3,4 |
| 10 | 5 | 2,3 |

Avec 2 leçons par jour, il manque parfois 2 leçons avant la veille (8 leçons en 4 jours, 10 en 5) : d'où le passage à 3.

## À coder
1. **`js/1-config.js`** : `EXAM: { LESSONS: 10, AHEAD: 30, PER_DAY: 3, EVE_QUESTIONS: 1 }`, `SAVE_VERSION` 21.
2. **`js/3-state.js`** : `state.exam = null | { ks, due, log: { leçon: { n, ok, d } } }` (nombre de passages, dernier résultat, dernier jour), avec sa migration : leçons inconnues retirées, date illisible = pas de contrôle. Ancienne sauvegarde : `null`.
3. **`js/5-engine-exam.js`** (nouveau, placé avant `5-engine-daily.js`) : contrôle en cours, choix du jour, veille, résultats, fin. Aucun DOM.
4. **`js/5-engine-daily.js`** : `today`, `advance`, `questions` et `record` demandent à `Exam` s'il y a un contrôle en cours ; sinon, rien ne change. Les dates de révision (`state.reviews`) suivent les mêmes règles qu'aujourd'hui.
5. **`js/8-ui-exam.js`** (nouveau) : écran du contrôle. `8-ui-daily.js` : textes de la carte et de la fin de séance. `8-ui-home.js` : bouton dans « Réviser ».
6. **`js/8-ui-homework.js`** : les écrans « leçons » et « date » servent aux deux usages (nombre maximum, titre, retour, suite). Rien ne change pour le professeur.
7. Le fichier de sauvegarde garde le contrôle ; le code de reprise court, non (comme les travaux de la classe).

## Vérifier
- Tests : choix de chaque jour pour 1, 4, 8 et 10 leçons sur 1 à 30 jours ; toutes les leçons passent au moins une fois ; veille, jour J et lendemain ; jour manqué ; leçon jamais au-dessus de la classe ; anciennes sauvegardes ; sans contrôle, « Mes 5 minutes » donne exactement les mêmes séances qu'avant.
- Écrans à 360 × 740 : accueil avec 2 travaux de la classe et un contrôle, « Réviser », 10 leçons aux titres longs. Vérifications existantes `daily.js` et `travail.js`, et une nouvelle `outils/verif/controle-eleve.js`.
- Temps de démarrage : `demarrage.js`, pas plus lent qu'au build 190.
- Suite complète, `preparer.js build`, `maj.js`, publication, notification.

## À décider par le propriétaire
1. **Après le contrôle**, ses leçons entrent-elles dans « Mes 5 minutes » comme « vues en classe » ? Proposé : **oui**, car un contrôle porte sur des leçons vues. Risque : un élève qui coche une leçon non vue la reverra ensuite. Ceci modifierait la règle du 28/12/2026 (une leçon non vue n'entre dans les révisions que si l'élève la termine ou la valide).
2. **Une leçon jamais ouverte dans l'app** : proposé : des questions d'abord, puis quelques pages si c'est raté (comme aujourd'hui pour les leçons vues en classe).

## Hors du plan
Contrôle envoyé par le professeur (code plus long que celui de 12 caractères), plusieurs contrôles à la fois, note ou pronostic, rappel sur le téléphone.
