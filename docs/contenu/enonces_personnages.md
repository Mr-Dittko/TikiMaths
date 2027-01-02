# Énoncés selon le personnage — validés le 02/01/2027, intégrés au build 201

Prénoms fixes choisis par le propriétaire : **Poerava** et **Teva** (à faire confirmer, comme les motifs, par une personne qui connaît la culture polynésienne). Les textes exacts, avec les prénoms, sont dans `js/2-hero-decor.js`.

Règles acceptées par le propriétaire (01/01/2027) : seul le décor change, jamais le calcul ni la difficulté ; environ un exercice sur trois ; jamais en évaluation ni au brevet. On commence par Pourcentages et Proportionnalité.
Les nombres ci-dessous sont des exemples : l'application les tire au hasard, comme aujourd'hui.

## Pourcentages
| Modèle | Gardienne du lagon | Navigateur aux étoiles |
|---|---|---|
| Prendre un pourcentage (`of`) | Sur 400 poissons comptés dans le lagon, 15 % sont des poissons-papillons. Combien y a-t-il de poissons-papillons ? | Un trajet en pirogue mesure 400 km. Le navigateur en a parcouru 15 %. Combien de kilomètres a-t-il parcourus ? |
| Exprimer en pourcentage (`prop`) | Sur 80 coraux observés, 60 sont en bonne santé. Quel est le pourcentage de coraux en bonne santé ? | Sur 40 nuits en mer, 30 sont sans nuages. Quel est le pourcentage de nuits sans nuages ? |
| Hausse, baisse (`up`, `down`) | Une zone protégée abrite 400 poissons. Ce nombre augmente de 15 %. Quel est le nouveau nombre de poissons ? | Une pirogue parcourt 120 km par jour. Cette distance baisse de 15 %. Quelle est la nouvelle distance ? |
| Retrouver le départ (`back`, `backdown`) | Après une augmentation de 20 %, une zone protégée abrite 480 poissons. Quel était le nombre de poissons au départ ? | Après une baisse de 20 %, une pirogue parcourt 96 km par jour. Quelle était la distance au départ ? |
| Trouver le taux (`evolup`, `evoldown`) | Le nombre de poissons d'une zone protégée passe de 400 à 460. De quel pourcentage a-t-il augmenté ? | La distance parcourue chaque jour par une pirogue passe de 120 km à 90 km. De quel pourcentage a-t-elle baissé ? |

## Proportionnalité
| Modèle | Gardienne du lagon | Navigateur aux étoiles |
|---|---|---|
| Multiplier (`mult`) | Un filtre nettoie 12 L d'eau de mer en 3 minutes, à débit constant. Combien de litres nettoie-t-il en 9 minutes ? | Une pirogue parcourt 24 km en 3 heures, à vitesse constante. Quelle distance parcourt-elle en 9 heures ? |
| Additionner (`add`) | Pour nourrir les poissons d'un aquarium, il faut 10 g de graines pour 2 jours et 25 g pour 5 jours. Quelle masse faut-il pour 7 jours ? | Pour un équipage, il faut 10 L d'eau pour 2 jours et 25 L pour 5 jours. Quelle quantité d'eau faut-il pour 7 jours ? |
| Passer par l'unité (`unit`) | 3 bocaux identiques contiennent 12 L d'eau de mer. Quelle quantité contiennent 5 bocaux ? | 3 cordages identiques mesurent 12 m en tout. Quelle longueur totale mesurent 5 cordages ? |
| Tableau (`table`) | Durée (en min) / Eau filtrée (en L) | Durée (en h) / Distance (en km) |
| Échelle (`scale`) | Sur ce plan du récif, deux zones de corail sont distantes de 5 cm. Quelle est la distance réelle entre elles ? | Sur cette carte de la côte, un trajet en pirogue mesure 5 cm. Quelle est sa longueur réelle ? |

## Pythagore — mini-problèmes, validés par le propriétaire le 02/01/2027, en ligne au build 207

**Demande du propriétaire (02/01/2027)** : pas d'habillage d'un exercice d'application directe. Le contexte est cohérent et utile dans la vraie vie ; mini-problème de recherche ou de modélisation, qui reste simple. Modèle apprécié : le raccourci (plus court chemin, inégalité triangulaire cachée, Pythagore, optimisation). La première proposition (bouées, îlots, coraux nommés A, B, C) est abandonnée.

**Règles tirées de cette demande**
1. Le personnage a une décision à prendre ; la réponse finale est cette décision, pas une longueur.
2. L'élève trouve lui-même le triangle rectangle : l'énoncé ne dit ni « triangle rectangle » ni « hypoténuse ».
3. Nombres plausibles, simplifications dites dans l'énoncé.
4. Énoncé de 4 lignes au plus, un dessin, puis deux réponses : la décision, et le nombre qui la justifie.
5. Les nombres changent à chaque tirage, et la bonne décision aussi.

| Problème | Leçon | Énoncé (exemple) | Étapes et réponse | Idée cachée |
|---|---|---|---|---|
| 1. Le raccourci | py9 | Poerava surveille un lagon rectangulaire de 1 200 m sur 500 m. Pour aller d'un coin au coin opposé, elle peut suivre les bouées du bord ou couper tout droit. Combien de mètres gagne-t-elle ? | bord : 1 700 m ; tout droit : 1 300 m ; gain : 400 m ; couper est-il toujours plus court ? oui, quelles que soient les dimensions | inégalité triangulaire |
| 2. Le sauvetage | py9 | Une tortue est prise dans un filet. Poerava peut nager tout droit, ou courir 120 m sur la plage, puis nager 50 m perpendiculairement à la plage. Elle court à 2 m/s et nage à 1 m/s. Quel chemin est le plus rapide ? | tout droit : 130 m, 130 s ; par la plage : 60 + 50 = 110 s ; par la plage. Avec 60 m de plage et 80 m de nage : 110 s contre 100 s, tout droit | le plus court n'est pas toujours le plus rapide |
| 3. La balise | py5 | Une tortue porte une balise. Le récepteur de Poerava capte jusqu'à 14 km. La tortue est à 9 km à l'est et 12 km au nord du récepteur. Peut-on encore la suivre ? | distance : 15 km ; 15 > 14 : non | portée = disque |
| 4. Avant la nuit | py5 | Teva a navigué 12 km vers le nord, puis 5 km vers l'est. Il rentre tout droit, à 5 km/h. Il reste 2 h de jour. Arrive-t-il avant la nuit ? | retour : 13 km ; en 2 h : 10 km ; non | distance et vitesse |
| 5. Le mouillage | py6 | Teva jette l'ancre par 7 m de fond, avec 25 m de corde. Le vent peut pousser la pirogue dans toutes les directions. Un récif affleure à 20 m du point situé au-dessus de l'ancre. Risque-t-il de le toucher ? (fond plat, corde tendue au pire) | la pirogue peut s'écarter de 24 m ; 24 > 20 : oui, il doit s'ancrer plus loin | pire cas, cercle |
| 6. L'abri d'équerre | py7, py8 | Teva pose quatre poteaux pour un abri de 4 m sur 3 m. Les côtés opposés ont la même longueur. Il n'a pas d'équerre, mais il mesure une diagonale : 5,2 m. Les coins sont-ils droits ? | 5,2² = 27,04 et 4² + 3² = 25 : non ; la diagonale est trop longue : il rapproche ces deux poteaux jusqu'à 5 m | contrôle des maçons |

**Où** : dans les séries et « Mes 5 minutes » des leçons py5 à py9, **un au plus par série** (trois problèmes longs dans une série de dix seraient trop). Jamais en évaluation, au brevet, dans « Je connais déjà » ni dans le travail de la classe. Le raccourci est aussi un exemple guidé de py9 (`walk2`).
**Aide** (bouton « Un coup de pouce », jamais d'office) : ① une question pour démarrer ; ② le triangle apparaît sur le dessin ; ③ les étapes une par une. Deux essais ; une réussite avec aide compte comme une réussite.
**Code** : `js/2-stories.js` (textes, nombres, aides), `js/8-ui-stories.js` (dessins, écran), `Chapters.series(…, { story: true })`, `CONFIG.STORY`. Tests : `tests/parties/07-pythagore-problemes.js` ; écrans : `outils/verif/stories.js`.
**Personnages** : les deux vivent les mêmes aventures ; tous les élèves voient donc les six problèmes.
**Plus tard, à voir** : à quelle distance voit-on apparaître une île à l'horizon ? (3e, calculatrice).
