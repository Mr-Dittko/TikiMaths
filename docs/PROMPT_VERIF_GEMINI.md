# Vérifier un lot de Gemini (avant toute intégration)

**Mode d'emploi** : joindre le fichier `.md` de Gemini et écrire :

> Vérifie ce lot avec `docs/PROMPT_VERIF_GEMINI.md`.

**Règle** : on vérifie, on signale, on **attend l'accord du propriétaire**. Aucun code avant. (L'audit d'un chapitre déjà en ligne se fait avec `PROMPT_AUDIT.md`.)

## 0. Avant de lire
Relire `ETAT_DU_PROJET.md` § 5, `BRIEF_GEMINI.md` § 4, 8, 9 et 10, le découpage validé du chapitre et les corrections déjà demandées. Vérifier que **chaque correction validée est appliquée partout**, pas seulement à un endroit.

## 1. Exactitude (tout, pas un échantillon)
- Recalculer par script chaque égalité et chaque valeur approchée ; refaire à la main ce que le script ne lit pas. Ne pas se fier au tableau de contrôle de Gemini.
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

## 5. Ce que je rends (court, lisible sur téléphone)
1. Avis en 2 lignes : intégrable ou non, plus gros défaut.
2. Tableau : 🔴 faux ou bloquant · 🟠 gêne l'élève · 🟡 amélioration, avec leçon et page, **texte actuel → texte proposé**.
3. Ce que Claude corrige lui-même, et ce qui doit retourner à Gemini (message prêt à coller, seulement si c'est utile).
4. Ce qui n'a pas pu être vérifié et les choix qui reviennent au professeur.

Distinguer une erreur certaine d'un choix discutable. Ne pas inventer de défaut. Puis **attendre l'accord**.

## 6. Après l'accord
Garder le texte livré dans `docs/contenu/<chapitre>_lotN.md` avec la liste des corrections, puis intégrer (`ETAT_DU_PROJET.md` § 0 bis).
