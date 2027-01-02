# Vision « jeu » de TikiMaths — décisions du 18/12/2026

Principe : **la trame récompense la maîtrise, jamais l'activité.** Ce document remplace, pour la partie jeu, la section « Gamification minimale » du brief.

## Décisions du propriétaire
- **Personnage de l'élève** : Poerava ou Teva (prénoms fixes, deux personnages seulement, 02/01/2027 ; énoncés à leur nom dans les séries, jamais en évaluation) ; humain, un peu fantastique, inspiré de la mythologie polynésienne. Choisi au premier lancement, affiché sur l'accueil, il **évolue par paliers** quand des chapitres sont validés et des problèmes des « Aventures » réussis (rythme de fin janvier à juillet 2027, décidé le 02/01/2027) : stade 2 à 2 chapitres et 2 problèmes, stade 3 à 5 chapitres dont 1 maîtrisé et 5 problèmes, stade 4 à 9 chapitres dont 4 maîtrisés et 10 problèmes dont 4 sans aide ; 2 nouveaux problèmes au plus comptent par semaine (maîtrisé = au moins 90 % à une évaluation complète ; `CONFIG.HERO_AT`, `HERO_TOP`, `HERO_PB`, `HERO_STAR`, `STORY.WEEK`) ; noms par personnage dans `CONFIG.HERO_STAGES`.
- **Tiki** reste le **guide** (coups de pouce, corrections, méthodes). Images reprises de ManaLab, autorisées : `img/tiki/tiki_{happy,think,point,celebrate,sad}.webp`.
- **Arbre de compétences** = carte du programme (prérequis réels), **verrou doux** (« recommandé », jamais « interdit »).
- **Monnaie virtuelle : à rediscuter.** Par défaut : pas de monnaie, déblocages directs par la maîtrise.
- **Illustrations** : WebP dans `assets/personnages/`, faites par le propriétaire avec Gemini (`PROMPT_RETOUCHES.md`), détourées par `outils/detourer.py`. Les stades pas encore atteints s'affichent en ombre (31/12/2026).
- **Pas de test élèves avant la reprise du propriétaire** (congé paternité) : avancer par petites briques réversibles.

## Évaluations (ossature)
1. **Formative** : les séries actuelles (déjà là).
2. **Validation de chapitre** (finale) : série sans aide, seuil à fixer (80 %) réussi sur **deux jours différents**.
3. **Sommative** : mélange de plusieurs chapitres (mode Contrôle, v0.2).
4. Un chapitre validé redevient **« à rafraîchir »** après quelques semaines (rappel espacé).

## Garde-fous
- **Pédagogie** : jamais de récompense « par question » ; plafond quotidien ; réponses aléatoires ou trop rapides ne comptent pas ; correction et méthodes restent centrales ; le cosmétique n'achète aucun avantage ; séries de 10 questions + message « assez pour aujourd'hui ».
- **Éthique** : pas de classement ni de comparaison ; pas de culpabilité (série qui se perd → « gel »/semaines) ; pas de notification, de loot box ni de minuteur d'attente ; **aucune donnée en ligne**.
- **Pas de cliché fille/garçon** (01/01/2027) : elle est scientifique et audacieuse, lui calme et observateur ; aucun des deux en retrait.
- **Culture** : personnages et motifs *inspirés* de la Polynésie, sans représenter une divinité précise ni des tatouages à signification sans validation par des personnes compétentes localement.
- **Projet** : chaque brique est réversible et testée (`node tests/run.js`) ; pas d'images lourdes (hors-ligne, 360 px) ; une brique à la fois.

## Ordre prévu
1. Contenu et évaluations (nouveaux chapitres, validation de chapitre, Contrôle).
2. Carte du programme (statuts : à découvrir → en cours → validé → solide → à rafraîchir).
3. Personnage : choix au premier lancement, accueil, évolution par paliers (3-4 stades).
4. Récompenses cosmétiques ; (monnaie ?) ; un seul mini-jeu de calcul (Flash).
5. Mission du jour : **« Mes 5 minutes »** (build 121). Objectif de 5 jours sur 7 (décision du 28/12/2026) : un jour manqué ne remet rien à zéro, l'accueil n'affiche plus la série de jours de suite.

## Parcours d'un chapitre (décidé le 18/12/2026)
Cours (manipulations, exercices guidés et bilans dans les leçons) → S'entraîner (séries + jeux facultatifs) → Évaluation (depuis le build 47) (10 questions, 80 % sur 2 jours différents = validé, « à rafraîchir » après 28 jours).
**Règle : chaque chapitre contient au moins une activité de manipulation** (curseur, association, découpage…) pour aider la compréhension.
