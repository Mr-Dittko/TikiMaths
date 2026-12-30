# Multiples, diviseurs et nombres premiers, lot 2 : dv5 à dv7 (6e), jeu et évaluation

> Build 162, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `multiples_diviseurs_decoupage.md`.

## Fichiers
`2-div2.js` (15 modèles, figures), `2-course-div2.js` (cours), `2-div-games.js` et `8-ui-div-games.js` (jeu). Écrans : `outils/verif/divisibilite.js` (`l5` à `l7`, `j`, `e`).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| dv5 | 536 passagers, 30 élèves en minibus, 130 carreaux, ruban de 250 cm | problème direct, en étapes, avec la division donnée, places libres, retrouver la question | répondre 9 au lieu de 10 étagères |
| dv6 | 18 et 30, 12 et 20, colliers de 16 et 24 perles | compter, lots identiques en étapes, choisir un nombre, liste complète, nombre de lots impossible | oublier 1 |
| dv7 | 6 et 10, 4 et 9, 8 et 12, deux manèges | plus petit multiple commun, deux horaires en étapes, choisir un nombre, choisir une liste, autant de l'un que de l'autre | croire que le produit est toujours le plus petit |

## Choix
- Sans démonstration : ce sont des méthodes. Les sigles PGCD et PPCM ne sont pas écrits ; on dit « le plus petit, autre que 0 ».
- Calculatrice proposée en dv5 (problème direct et en étapes) : on y travaille le sens du quotient et du reste, pas la technique de la division.
- Jeu « La chaîne des nombres » : trois manches (5, 8 puis 11 nombres), nombre de départ imposé. Toute chaîne exacte compte et peut continuer après l'objectif. Aide après 3 erreurs.
- Évaluation de 6e : 10 questions sur les 7 leçons. Les autres classes la voient avec la mention « Niveau des questions : 6e » jusqu'aux lots suivants.
- La fiche « diviseur commun » était un synonyme de « diviseur » : elle devient une fiche à part, avec « multiple commun ».

## Relecture : défauts corrigés
- Réponses en liste : un nombre était coupé en deux lignes (« 6 » puis « 3 » pour 63). La coupure se fait maintenant entre deux nombres, dans tout le chapitre ; `divisibilite.js` le contrôle.
- Le plus grand diviseur commun était presque toujours 2 : il varie maintenant.
- Un film de musée « toutes les 4 minutes » : situation peu crédible, remplacée.
- dv7 : deux réponses égales possibles dans une étape ; explication du plus petit multiple commun imprécise à cause de 0 ; un écran trop haut.
- Jeu : la chaîne n'était pas affichée dans l'ordre ; consigne maladroite quand aucun nombre n'est possible.
- Travail de la classe : un code de reprise collé là par erreur pouvait afficher « Un caractère est faux ». Il est maintenant reconnu, quelle que soit sa longueur.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé seul (800 tirages par modèle) ; égalités du cours et des explications recalculées ; chaque départ du jeu a une solution pour chaque objectif ; tous les écrans vus à 360 × 740.
