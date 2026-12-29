# 2e relecture d'un lot (avant toute publication)

**Quand** : après avoir écrit un lot et fait passer les tests. Relire comme si le texte venait de quelqu'un d'autre, à partir des **captures des écrans** et d'**exemples tirés de chaque modèle de question**, pas du code seul.

**Règle** : corriger directement les erreurs sûres. Un choix discutable (programme, méthode, règle déjà validée) : demander l'avis du propriétaire avant. (L'audit d'un chapitre déjà en ligne se fait avec `PROMPT_AUDIT.md`.)

## 0. Avant de lire
Relire `ETAT_DU_PROJET.md` § 5, `REGLES_CONTENU.md` § 4, 8, 9 et 10, le découpage validé du chapitre et les corrections déjà demandées. Vérifier que **chaque correction validée est appliquée partout**, pas seulement à un endroit.

## 1. Exactitude (tout, pas un échantillon)
- Recalculer par script chaque égalité et chaque valeur approchée ; refaire à la main ce que le script ne lit pas. Les réponses sont recalculées à partir de l'énoncé, jamais avec le code qui a créé la question.
- Pour chaque question : la bonne réponse se déduit-elle **de l'énoncé seul** ? Chercher la donnée manquante et le contre-exemple.
- Pour chaque mauvais choix : est-il vraiment faux ? Vient-il d'une vraie erreur d'élève ?
- Ne jamais déclarer fausse une égalité vraie.

## 2. Questions et textes à trous
- 4 choix différents en valeur, une seule bonne réponse (sauf question à plusieurs réponses, une au plus par leçon, dans P10).
- Une explication d'une phrase sous chaque question (P2 et P10).
- Trous : l'exemple ne contient pas le mot ; aucun mot piège ne rend la phrase vraie ; **la grammaire ne donne pas la réponse** (« l' », « de », accord).
- La réponse d'un quiz n'est pas déjà écrite dans les pages précédentes de la leçon.
- Mêmes nombres d'une leçon à l'autre : faire la liste des répétitions.

## 3. Programme et progression
- Citations comparées mot à mot aux textes de `docs/references/` (BO et Éduscol séparés), niveau de classe juste.
- Aucune notion utilisée avant la leçon qui l'explique.
- Démonstration : statut dit, conditions dites ; aucune pour une définition.

## 4. Forme
- Mots et calculs séparés, vocabulaire exact, unités.
- Pages de 4 à 6 lignes courtes, bilan de 6 lignes au plus, réponses de quiz courtes (grille 2 × 2).
- Figures : données complètes, cohérentes avec le texte, 3 longueurs au plus, positions variées.
- Contextes réalistes, énoncé complet sans dessin.

## 5. Ce que je rends
- Dans `docs/contenu/<chapitre>_lotN.md` : choix faits, sources, valeurs non contrôlées, défauts trouvés et corrigés.
- Au propriétaire (court, lisible sur téléphone) : ce qui est en ligne, ce que la relecture a corrigé, ce qui n'a pas pu être vérifié, les choix qui lui reviennent.

Distinguer une erreur certaine d'un choix discutable. Ne pas inventer de défaut.
