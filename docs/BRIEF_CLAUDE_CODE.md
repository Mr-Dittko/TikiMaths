# Brief — application de révision de mathématiques (collège)

> Nom de travail : **« RévisMaths »** (provisoire — propose 3 noms au propriétaire à la phase 0).
> Origine : on reprend le **moteur mathématique de ManaLab** (jeu PWA existant) et on le met au service d'une vraie app de révision, sans l'univers de jeu.

## 1. Vision
Une application **gratuite, hors-ligne, installable sur téléphone** (PWA) pour **réviser les mathématiques du collège (6e → 3e)** : des séries de questions courtes, générées (les nombres changent à chaque fois), avec **correction expliquée**, **méthodes en schémas** (barres de Singapour) et **répétition espacée** des erreurs. Sobre, rapide, motivante sans être un jeu.

**Principe central : comprendre, pas deviner.** Chaque erreur débouche sur une explication ; la méthode est proposée au bon moment (déjà codé dans ManaLab : « offre de méthode après une erreur »).

## 2. Public
- Collégiens (11-15 ans), sur **smartphone** surtout, parfois tablette ; en classe ou à la maison, **souvent sans connexion**.
- Secondairement : l'enseignant (choisit le niveau de classe, voit un bilan par compétence).
- Le propriétaire est enseignant/concepteur et **développe depuis son téléphone** : voir `CLAUDE.md`.

## 3. Ce qu'on garde de ManaLab (déjà écrit, déjà testé)
Détails et API dans `docs_pack/REUTILISATION_MANALAB.md`. En résumé :
1. **Générateurs de questions** (`ExerciseGenerators`) : ~55 modèles de réflexion (Facile / Moyen / Difficile) + ~23 « automatismes » éclair, 5 compétences (calcul mental, pourcentages, probabilités, statistiques, proportionnalité), filtrables par **niveau de classe** (6e/5e/4e/3e). Résultats propres, 4 choix distincts dont des **pièges = vraies erreurs d'élèves**, explications.
2. **Anti-répétition** (mémoire des dernières questions, « sac » de variantes) et **répétition espacée** (questions ratées qui reviennent, avec délai).
3. **Carnet de méthodes** (`METHODS`, `MethodKit`) : 5 fiches (pourcentages en barres, probabilités en schémas, proportionnalité en tableaux, statistiques, intérêts) avec **leçon en 3 touches**, **atelier de 4 questions**, **rappel espacé**, étoiles ★ de maîtrise.
4. **Utilitaires** (`Utils`) : formatage des nombres (virgule française), aides de calcul mental dans les explications.
5. **Base de questions exportée** (`docs/questions.md`) : tous les modèles avec 3 exemples chacun.

> **Mise à jour 18/12/2026** : la section 4 et la « gamification minimale » du § 7 sont dépassées pour la partie jeu : voir `docs/VISION_JEU.md` (personnage qui évolue, arbre de compétences, Tiki guide). Le reste du brief reste valable.

## 4. Ce qu'on NE garde PAS
L'univers (créatures, œufs, Arène, village, boss, monnaie « Éclats », Tiki le gecko, images, scénario), la progression par déblocages, l'économie, les combats. **Aucune image du jeu.** Les énoncés qui parlent d'« Éclats », de « spécimens », d'« enclos » doivent être **réécrits en contextes réels** (prix, recettes, sport, trajets, sondages) — voir inventaire.

## 5. Fonctionnalités (par priorité)

### MVP (v0.1)
- **Choisir un chapitre/compétence** et lancer une **série de 10 questions** (QCM à 4 choix).
- **Niveau de classe** réglable (6e, 5e, 4e, 3e) : ne propose que les modèles de ce niveau et en dessous.
- **Correction immédiate** après chaque réponse : bonne réponse, explication courte, et **schéma/méthode** si la question en a un.
- **Bilan de fin de série** : score, questions ratées avec correction, bouton « Refaire les erreurs ».
- **Mes erreurs** : répétition espacée (une question ratée revient plus tard, jamais deux fois de suite).
- **Progression locale** (localStorage) : % de réussite par compétence, séries du jour, étoiles de méthodes.
- **Fiches méthodes** : reprendre le Carnet de méthodes (leçon, atelier).
- **PWA hors-ligne** installable.

### v0.2
- **Flash** : automatismes **chronométrés** (3-6 s par question, énoncés ≤ 60 caractères).
- **Défi du jour** (même série pour tous le même jour : graine par date) et **série de jours consécutifs**.
- **Mode Contrôle** : 20 questions mélangées, **sans aide ni explication avant la fin**, note finale.
- **Mode enseignant** (code) : niveau de classe, bilan par compétence, export du bilan (texte copiable).
- **Code de sauvegarde** : exporter/importer la progression sans compte (voir `source_manalab/js/3-state.js`, principe du « code ML2 » : JSON compressé en base64url).

### v0.3 et plus
- **Nouveaux chapitres** du programme (voir `docs_pack/PROGRAMME_ET_CONTENUS.md`) : fractions, nombres relatifs, calcul littéral, équations, géométrie (Pythagore, Thalès, aires/volumes), fonctions linéaires/affines, grandeurs et mesures, algorithmique (Scratch-like en QCM).
- **Parcours « Brevet »** (3e) : sujets types par thème.
- **Questions à réponse saisie** (en plus du QCM) avec vérification tolérante (virgule/point, espaces).
- **Mode « Points faibles »** : série ciblée sur la compétence la moins bien réussie.

## 6. Écrans (mobile 360 px)
1. **Accueil** : salutation neutre, bouton **« Réviser »** (reprend où on s'est arrêté), cartes de chapitres avec jauge de maîtrise, accès Flash / Contrôle / Mes erreurs / Méthodes.
2. **Séance** : barre de progression (3/10), énoncé, 4 gros boutons de réponse (≥ 44 px), pas de chrono par défaut.
3. **Correction** : ✅/❌, bonne réponse, explication, schéma en barres s'il existe, bouton « Suivant ». Après une **erreur**, offre discrète de méthode (« Veux-tu voir la méthode ? »).
4. **Bilan** : score, durée, erreurs à revoir, étoiles gagnées.
5. **Méthodes** : liste de fiches, leçon pas à pas (3 touches), atelier.
6. **Progression** : par chapitre, historique des séances (30 derniers jours), séries.
7. **Réglages** : niveau de classe, son (facultatif), taille du texte, code enseignant, sauvegarde/import, thème clair/sombre.

## 7. Direction visuelle et ton
- **Sobre et chaleureux** : fond clair par défaut + thème sombre, une couleur d'accent, grands boutons arrondis, beaucoup d'espace. **Pas** le lagon bioluminescent de ManaLab.
- Une **mascotte légère optionnelle** (à décider avec le propriétaire) ; sinon un ton direct et encourageant (« Presque ! Regarde la méthode. »). Jamais de moquerie, jamais de « mauvaise réponse » brutal : « Pas tout à fait ».
- Gamification **minimale** : séries de jours, étoiles de méthode, badges de jalons. Pas de monnaie, pas de monstres, pas de pression sociale.
- Accessibilité : contraste AA, `aria-label` sur les boutons-icônes, alternative textuelle des schémas (déjà codée : `methodBarAlt`), navigation clavier, `prefers-reduced-motion`, option « texte plus grand ».

## 8. Données et vie privée
- **Aucun compte, aucun serveur, aucune analytics.** Tout en `localStorage`. Mentionner clairement dans l'app : « Tes données restent sur ton téléphone ».
- Un seul point d'entrée de sauvegarde (`Storage`) avec **migrations** versionnées.

## 9. Architecture cible (reprend les conventions ManaLab)
```text
index.html  styles.css  manifest.json  sw.js
js/
  1-config.js          réglages (RECENT_MEMORY, REVIEW_GAP_SEC, FLASH_REVIEW_CHANCE, METHODS…)
  2-skills.js          SKILLS (compétences / chapitres), programme par niveau
  2-exercises*.js      générateurs (repris de ManaLab, nettoyés)
  2-methods*.js        fiches + MethodKit (repris, nettoyés)
  3-state.js           état + localStorage + migrations
  4-utils.js           Utils (nombres, aides de calcul mental)
  5-engine-session.js  séance : tirage, correction, bilan (ZÉRO DOM)
  5-engine-progress.js maîtrise par chapitre, répétition espacée, séries de jours
  5-engine-methods.js  étoiles, offres, rappels (repris, nettoyé)
  8-ui-*.js            écrans
  9-main.js            démarrage
tests/run.js           tests Node
```
Règle : un module n'utilise jamais un module situé plus bas ; les modules 2- et 5- n'ont **aucun accès au DOM**.

## 10. Phases de réalisation (chaque phase = un mini-plan validé puis des commits atomiques)
- **Phase 0 — Cadrage et squelette** : `CLAUDE.md`, nom, `index.html`/`manifest.json`/`sw.js`/`styles.css` minimaux, `tests/run.js` (modèle : chargement des scripts depuis `index.html` + test « tout fichier est dans le cache du SW »), dossier `source_manalab/` conservé en lecture seule.
- **Phase 1 — Reprise du noyau mathématique** : copier les générateurs et les méthodes dans `js/`, **les découpler du jeu** (liste précise dans `REUTILISATION_MANALAB.md` §4), réécrire les énoncés thématiques, `node outils/demo-maths.js` vert, tests repris.
- **Phase 2 — État, progression, répétition espacée** : `3-state.js` simplifié, historique des questions, maîtrise par compétence.
- **Phase 3 — Écrans MVP** : accueil, séance, correction, bilan, mes erreurs, réglages.
- **Phase 4 — Méthodes** : adapter `8-ui-methods.js` + `methods.css` (carnet, leçon, atelier).
- **Phase 5 — PWA et finitions** : hors-ligne vérifié, icône, accessibilité, test 360 px, sauvegarde/import.
- **Phase 6+ — Contenu** : nouveaux chapitres (voir programme), un chapitre à la fois, chacun avec ses modèles, son test et sa fiche méthode.

## 11. Critères de qualité (« terminé » pour une phase)
- `node tests/run.js` passe ; `node outils/demo-maths.js` passe.
- 360 px sans défilement horizontal ; zones tactiles ≥ 44 px ; aucun `:hover` utile.
- Fonctionne **avion activé** après une première ouverture.
- Aucune propriété de `state` sans migration ; `CACHE_NAME` et numéro de build incrémentés ensemble.
- Questions : 4 choix distincts, pas de `NaN`, explication présente, vocabulaire collège.

## 12. Décisions à prendre avec le propriétaire (poser les questions au début)
1. **Nom** de l'application et identité visuelle (couleur d'accent, mascotte ou non).
2. **Périmètre du MVP** : garder les 5 compétences de ManaLab telles quelles, ou ajouter tout de suite fractions/relatifs/calcul littéral ?
3. **QCM seulement** ou aussi **réponse saisie** dès le départ ?
4. **Mode enseignant** : utile dès la v0.1 ? (code, bilan)
5. **Publication** : GitHub Pages (comme ManaLab) ; nom de domaine ?
6. **Git** : pousse-t-on aussi sur `main` après chaque commit (comme dans ManaLab) ?
