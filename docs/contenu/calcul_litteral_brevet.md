# Calcul littéral : leçon c23 « Problèmes de brevet » et audit du chapitre (26/12/2026, build 106)

Règle : année et centre cités seulement si l'énoncé a été lu dans le sujet (transcriptions de l'APMEP acceptées) ; sinon « type brevet ».

| Place dans c23 | Sujet | Réponse | Source lue (APMEP) |
|---|---|---|---|
| Rappel | Forme factorisée de 5x + 5 | 5(x + 1) | Centres étrangers, juin 2026 |
| Rappel | Développer a(3a − 2) | 3a² − 2a | Polynésie, sept. 2026 |
| Pas à pas | − 4, × 2, + 8 : toujours le double ? | 2(x − 4) + 8 = 2x | Métropole, juin 2025 |
| À toi 1 (`z23a`) | × 3, + 5, × 2 | 2(3x + 5) = 6x + 10 | D'après Nouvelle-Calédonie, déc. 2026 |
| À toi 2 (`z23b`) | + 4 d'un côté, − 2 de l'autre, produit, − carré du départ | (x + 4)(x − 2) − x² = 2x − 8 | Polynésie, juin 2025 |
| À toi 3 (`z23c`) | A : + 3, au carré, − 9 ; B : + 6, × nombre de départ | x² + 6x pour les deux | Métropole et Antilles-Guyane, sept. 2026 |
| Quiz | Développer (2x + 3)(x − 4) | 2x² − 5x − 12 | Métropole, juin 2025 |
| Quiz | Factoriser 4x² − 25 | (2x − 5)(2x + 5) | Métropole, sept. 2025 |

- `spec.o.exam` = énoncé du sujet ; `serie` = même modèle avec d'autres nombres, marqué « Type brevet ». Dans la série, A et B de `z23c` sont égaux une fois sur deux.
- Énoncés courts : ils restent affichés à toutes les étapes (360 × 740). Pas de page « Démonstration » : aucune propriété nouvelle.

## Corrections de l'audit
- **Aucun calcul faux** trouvé (2 000 tirages par modèle).
- **Le sens avant la règle** : rectangle coupé en 2 (c8) puis en 4 (c17), `LitDraw.area` ; dessin du motif dans les exercices de c1 (`figure.motif`).
- **Corrections qui montrent le calcul** : c8, c12 à c14, c17 à c20, c22 (`LitKit._four` = les quatre produits).
- **c7** : règle admise et expliquée sur un exemple (la factorisation arrive en c9).
- **c22** : étape « Quelle forme est la plus utile ? », réponse 0 une fois sur deux, (x + a)(x + a) développé comme en c17 (c18 est facultative), étape en double supprimée.
- **Évaluations** (décision du propriétaire) : 3e, programme à traduire (n° 4), preuve (n° 6) et facteur commun (n° 7) à la place d'une question sur deux de c19, c20 et c21 ; 4e, substitution (n° 2) et somme ou produit (n° 4), c12 et c13 regroupées ; 6e, n° 9 : « Oui » une fois sur deux.
- **Textes** : « dépense réduite » → « Écris la dépense totale, puis réduis » ; « signe de multiplication » dans les phrases de c3 ; expressions non coupées en fin de ligne (`LitKit.tie`).
- **Choix peu crédibles** remplacés : x(x) en c15, 3n en c11, « Fausse : 13 et 13 » en c10 ; plus de « (3n) » en c16.
- **Jeux** : détecteur et grille, une seule réponse par question. En cliquant au hasard, le détecteur se gagne encore (une erreur n'enlève pas de mission).
- c12 garde ses deux idées ; c18 reste facultative et hors évaluation (décisions du propriétaire).
