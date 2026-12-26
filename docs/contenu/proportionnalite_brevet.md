# Proportionnalité : leçon p20 « Problèmes de brevet » et audit du chapitre (26/12/2026, build 104)

Règle : année et centre cités seulement si l'énoncé a été lu dans le sujet (transcriptions de l'APMEP acceptées) ; sinon « type brevet ».

| Place dans p20 | Sujet | Réponse | Source lue (APMEP) |
|---|---|---|---|
| Rappel | 90 km/h, temps pour 45 km | 30 min | Sujet 0 B, 2026 |
| Rappel | Drapeau de la France, ratio 3 : 2, longueur 90 cm | 60 cm | Métropole, sept. 2025 |
| Pas à pas | 250 kg de ciment pour 1 m³ de béton, ratio 2 : 7 : 5, pour 4 m³ | 1 000 ; 3 500 ; 2 500 kg | Amérique du Nord, mai 2024 |
| À toi 1 (`mix`) | Cocktail Bora-Bora, ratio 10 : 6 : 2, 90 cL | 30 cL (choix du sujet) | Polynésie, juin 2024 |
| À toi 2 (`harvest`) | 9 600 m² moissonnés en 80 min, 5 400 m² restants | 45 min | Métropole et Antilles, sept. 2024 |
| À toi 3 (`fill`) | Robinet de 12 L/min, 24 m³ | 2 000 min = 33 h 20 min | Martinique, juillet 2024 |
| Quiz | Éléphant à 5 m/s, cochon à 17 km/h | Oui, 18 km/h | Métropole et Antilles, sept. 2024 |
| Quiz | Vélo à 20 km/h, trajet de 15 km | 45 min | Antilles et Guyane, juin 2026 |

- Les énoncés sont parfois raccourcis (« D'après »). `spec.o.exam` = énoncé du sujet ; `serie` = même modèle avec d'autres nombres, marqué « Type brevet ».
- Pas de page « Démonstration » : aucune propriété nouvelle.

## Corrections de l'audit
- **Choix qui trahissaient la réponse** : p1 (quatre phrases de même forme), p8 (toujours les quatre mêmes choix).
- **Compétences annoncées, maintenant exercées** : diviser (p2), soustraire (p3), sens inverse (p7), lire une valeur sur un graphique (p11), ratio à trois nombres (p13, p14), masse volumique (p15, une seule leçon : décision du propriétaire), trouver le rapport (p16), trouver a par le calcul (p18), problème à étapes (p19, `trip`).
- **Pièges enseignés, maintenant proposés** : troisième quotient différent (p8), mauvaise diagonale (p12), total divisé par un seul nombre du ratio (p14), erreur de sens avec 3,6 (p19).
- p12 : l'étape 1 ne donne plus le calcul. p13 : « Vérifier un ratio » n'est plus présenté comme une démonstration. p17 : page « Image et antécédent » avant le drone.
- Fiche mémo : plus de symboles d'opération au milieu d'une phrase (p2, p4, p16, p19).
- Graphiques : chiffres plus gros. Jeu « Aligne la droite » : bouton « Valider », la droite n'est tracée qu'après.
- `PropKit.question(kind, o)` : `o.way` choisit une des questions d'un modèle, `o.exam` l'énoncé du sujet. `_tie` pose les espaces insécables.
