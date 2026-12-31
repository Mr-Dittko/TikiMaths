# Mode Brevet, lot 4 : brevet blanc complet (3e, build 187)

**Décision du propriétaire (31/12/2026)** : épreuve complète, avec 4 exercices de vrais sujets et la rédaction en auto-évaluation. Lot 5, **après accord** : un 2e sujet.

## Le sujet `b1`
| Exercice | Sujet (énoncé lu, APMEP) | Points |
|---|---|---|
| Les deux triangles | Amérique du Sud, 25 novembre 2026, ex. 2 | 3 |
| Les boules numérotées | Polynésie, 7 septembre 2026, ex. 1 | 3,5 |
| Les deux périmètres | Polynésie, 26 juin 2026, ex. 1 | 4 |
| Les maquettes du Louvre | Amérique du Sud, 25 novembre 2026, ex. 3, partie A (extrait) | 1,5 (choix de l'app) |

Les totaux des trois premiers sont ceux des sujets ; la répartition par question (0,5 point, parfois 1) est celle de l'app.
« Montrer que » devient un calcul ou un choix d'argument. Une question ne donne jamais la réponse d'une autre (l'élève circule librement).

## Fonctionnement
- `js/2-brevet-blanc.js` (`BREVET_BLANC`), `js/5-engine-brevet-blanc.js` (`BrevetBlanc`), `js/8-ui-brevet-blanc.js`. Réglages : `CONFIG.BREVET.BLANC_*`.
- **Partie 1** : écrans et moteur du sujet d'automatismes. `Brevet.exam = true` : `Brevet.cur` désigne alors le sujet de l'épreuve ; un sujet seul commencé reste intact. Une fois terminée, on n'y revient plus.
- **Partie 2** : exercices dans l'ordre voulu, chronomètre de 1 h 40 jamais bloquant, arrêté en pause.
- **Note** : 6 (au dixième) + 12 + 2. Tant que la copie n'est pas relue, la note est sur 18. Quatre cases à cocher à 0,5 point.
- Trois résultats gardés (`state.brevet.blanc.evals`, v20), un seul dans le code de sauvegarde ; une épreuve en cours n'y est pas.
- Contrôle : `node outils/verif/brevet-blanc.js [dossier] [taille de texte]`. Tests : `tests/parties/87-brevet-blanc.js`.
