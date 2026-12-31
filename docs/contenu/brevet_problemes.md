# Mode Brevet, lot 3 : problèmes guidés (3e, build 186)

**Décision du propriétaire (31/12/2026)** : 4 exercices de vrais sujets mêlant 2 ou 3 chapitres, plus un 5e (programmes de calcul). Calculatrice autorisée, lieu et date du sujet affichés. Ensuite, **après accord** : brevet blanc complet.

| id | Exercice | Sujet (énoncé lu, APMEP) | Chapitres |
|---|---|---|---|
| `gazon` | Le terrain à gazonner | Métropole, Antilles, Guyane, 10 septembre 2026, ex. 2 | Pythagore, aires, division |
| `rampe` | La rampe de skate | Nouvelle-Calédonie, 10 décembre 2026, ex. 3 | Thalès, trigonométrie |
| `loisirs` | Le centre de loisirs | Antilles-Guyane, 30 juin 2026, ex. 3 | Fonctions, proportionnalité, tableur |
| `medailles` | Les médailles | Métropole, 30 juin 2026, ex. 1 | Statistiques, pourcentages |
| `programmes` | Deux programmes | Centres étrangers, 18 juin 2026, ex. 3 | Calcul littéral, équations, Scratch |

## Adaptations
- Les nombres et les figures sont ceux du sujet. « Montrer que » devient un calcul ou un choix d'argument ; quelques questions sont coupées en deux. D'où « D'après le brevet ».
- Médailles : la question « plus de 20 % » demande le pourcentage exact (25 %).
- Rampe : Thalès rédigé comme le propriétaire le demande, longueur en un seul calcul.

## Fonctionnement
- `js/2-brevet-pb.js` (`BREVET_PB`) : données ; dans `c`, le premier choix est le bon (l'ordre est mélangé à l'affichage). `calc: true` : calculatrice utile avec des choix.
- `js/5-engine-brevet-pb.js` (`BrevetPb`) : deux essais par question. Après une erreur, l'indice s'affiche. Résultat : 2 seul, 1 avec aide, 0 raté. Tout est enregistré dans `state.brevet.pb` (v19), même la réponse en cours. Seule une réussite sans aide compte comme juste dans la maîtrise du chapitre.
- `js/8-ui-brevet-pb.js` : liste, énoncé (relisible à tout moment), question, correction, résultat.
- Contrôle : `node outils/verif/brevet-pb.js [dossier]` (tous les écrans, 3 tailles). Tests : `tests/parties/86-brevet-pb.js`.
