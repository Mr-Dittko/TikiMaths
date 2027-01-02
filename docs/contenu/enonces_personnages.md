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

## Pythagore — PROPOSITION du 02/01/2027, à valider par le propriétaire avant de coder
Calculs, figures et réponses inchangés. Seuls le texte et l'unité changent (m pour Poerava, km ou cm pour Teva).

| Modèle | Poerava | Teva |
|---|---|---|
| py5, hypoténuse (`a5`, avec figure) | Poerava place trois bouées A, B et C. Le triangle ABC est rectangle en A. Combien de mètres séparent B et C ? | Teva navigue entre trois îlots A, B et C. Le triangle ABC est rectangle en A. Combien de kilomètres séparent B et C ? |
| py6, côté de l'angle droit (`a6`, avec figure) | Poerava observe trois coraux D, E et F. Le triangle DEF est rectangle en D. Combien de mètres séparent D et F ? | Teva repère trois phares D, E et F. Le triangle DEF est rectangle en D. Combien de kilomètres séparent D et F ? |
| py7 et py8, rectangle ou non (`a7`, `a8`, avec figure) | La zone protégée de Poerava est un triangle MNP. Voici ses longueurs, en mètres. Est-il rectangle ? | Sur sa carte du ciel, Teva relie trois étoiles M, N et P. Voici les longueurs, en centimètres. Le triangle MNP est-il rectangle ? |
| py9, côté de l'angle droit (`a9`) | Une corde tendue de 25 m relie le bateau de Poerava à son ancre, posée au fond du lagon. L'ancre est à 7 m du point du fond situé juste sous le bateau. Le fond est horizontal. Quelle est la profondeur ? (24 m) | Sur la pirogue de Teva, un cordage tendu de 6,5 m relie le haut du mât vertical au pont horizontal, à 1,6 m du pied du mât. Quelle est la hauteur du mât ? (6,3 m) |
| py9, hypoténuse (`a9`) | Un jardin de corail rectangulaire mesure 20 m sur 21 m. Poerava nage en ligne droite d'un coin au coin opposé. Quelle distance parcourt-elle ? (29 m) | Teva navigue 20 km vers le nord, puis 21 km vers l'est. À quelle distance de son point de départ est-il ? (29 km) |
| py9, angle droit ou non (`b9`) | Poerava fabrique un panneau triangulaire. Ses côtés mesurent 8 cm, 15 cm et 17 cm. L'angle entre les deux petits côtés est-il droit ? (oui) | Teva découpe une pièce triangulaire pour réparer sa voile. Ses côtés mesurent 8 cm, 15 cm et 17 cm. L'angle entre les deux petits côtés est-il droit ? (oui) |
| py9, raccourci (`c9`) | Une zone protégée rectangulaire mesure 40 m sur 30 m. Poerava la traverse par la diagonale au lieu de longer deux côtés. Combien de mètres gagne-t-elle ? (20 m) | Une île est à 40 km à l'est et 30 km au nord de Teva. Il y va en ligne droite, au lieu d'aller vers l'est, puis vers le nord. Combien de kilomètres gagne-t-il ? (20 km) |

- Seule liste de nombres adaptée : la profondeur de l'ancre (de 12 à 24 m, pour rester plausible).
- Sans décor : py1 à py4 (carrés et racines), exercices en étapes de py5 à py8, py10 (figures sans contexte), py11 (brevet), évaluations.
