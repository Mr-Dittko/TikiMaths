# Fonctions, lot 4 : fn13 à fn18, fiche mémo et évaluation de 3e

Écrit par Claude le 29/12/2026 (build 143). Découpage validé : `fonctions_decoupage.md`. Sources : ⑮ à ⑲ du découpage, et le sujet officiel cité plus bas. Le chapitre est complet.

## Contenu
| Leçon | Exemples du cours | Exercices (modèles) |
|---|---|---|
| fn13 Trouver la fonction d'une situation | rectangle de périmètre 30 cm, plaque 26 × 18 découpée, drone 120 − 4x | a13 expression, b13 en étapes, c13 valeurs possibles de x, d13 sens d'une égalité |
| fn14 Comparer deux fonctions | 8x et 3x + 30 (tableau, graphique, calcul) | a14 graphique, b14 en étapes, c14 tableau, d14 équation, e14 tarif le moins cher |
| fn15 Utiliser un tableur | 3x + 2, x(20 − x) | a15 formule, b15 en étapes, c15 formule étirée, d15 nombre affiché |
| fn16 La fonction carré (facultative) | x² = 9, x² = 4, x² = −1 | a16 x² = a, b16 en étapes, c16 encadrer, d16 image, e16 symétrie |
| fn17 Brevet : deux fonctions | (x − 1)(x + 3) et 2x + 1 | a17 deux solutions sur le graphique, b17 en étapes, c17 formule de la droite, d17 équation équivalente |
| fn18 Brevet : situation concrète | cinéma : 11x, 50 + 5x, 240 | a18 moins cher, b18 en étapes, c18 budget, d18 graphique |

## Choix
- **fn17** : brevet 2026, exercice 2, les cinq questions. Le tableau du sujet va de 0 à 8 ; l'écran en montre un extrait, de 0 à 4.
- **fn18** : brevet, Amérique du Nord, 29 mai 2024, exercice 3 (sujet lu sur apmep.fr). « D'après » : questions choisies, textes raccourcis. Résultats refaits : 30 entrées avec 200 €, égalité à 38 entrées, Liberté moins cher à partir de 39.
- **fn16** est facultative (programme de 2026, en vigueur en 3e à la rentrée 2028) : ses questions restent dans sa leçon et sa série, jamais dans les révisions ni dans l'évaluation.
- Statuts : fn13 démontré par la distributivité, fn14 par la définition de la courbe, fn15 par un contre-exemple, fn16 par la règle des signes. Pas de démonstration dans les deux brevets : la justification est la question 5 de fn17.
- Évaluation de 3e (`evalByGrade[4]`) : fn5 à fn15 et les deux brevets.
- Tableur : `FoncKit.sheet(lignes, 'B2')`. Droites d'un graphique qui part de 0 : `FoncKit.duo`. Courbe et droite : `FoncKit.quad`. Les noms sont placés par `FoncKit._names`, loin des tracés.

## Relecture : défauts corrigés
- Réponses comme « A(x) = x(25 − x) » coupées en deux : la question demande maintenant l'expression seule.
- Tableau vertical du tableur trop haut à 360 × 740 : une ligne de moins.
- Deux questions de lecture graphique donnaient les prix en plus du dessin : énoncés raccourcis.
- Exercices en étapes : la question finale était affichée avec chaque étape. Elle ne l'est plus.
- Nom de la droite B traversé par les pointillés.
- Tarifs mis un par ligne, produit (x − 2)(x + 7) jamais coupé.
- Deux tarifs presque confondus sur certains graphiques : les pentes sont maintenant bien différentes.
- Même équation (résultat 35) dans fn14 et fn18 : nombres changés.
