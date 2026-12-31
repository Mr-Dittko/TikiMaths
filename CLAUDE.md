# CLAUDE.md — application de révision de mathématiques (collège)

Lis d'abord `docs/ETAT_DU_PROJET.md` (état, architecture, règles pédagogiques, organisation du travail), puis `docs/BRIEF_CLAUDE_CODE.md` (produit) et `docs/docs_pack/REUTILISATION_MANALAB.md` (code repris de ManaLab) avant toute modification.
Avant de conclure une tâche : `node tests/run.js` doit passer. **Commits atomiques en français** (conventional commits : `feat(...)`, `fix(...)`, `docs(...)`).

## Le propriétaire
- Travaille **100 % sur smartphone** (GitHub + Claude Code mobile), parle **français**.
- **Notification obligatoire** (rappelé le 28/12/2026, élargi le 29/12/2026) : envoyer une notification (`PushNotification`) dans deux cas :
  1. **à chaque travail terminé et poussé sur `main`**, dès le push, sans attendre la mise en ligne. Jamais avant le push ;
  2. **à chaque fois que Claude a besoin du propriétaire** (question, choix, accord sur un plan, blocage), juste avant de s'arrêter pour attendre sa réponse. Le message dit ce qui est attendu.
  Si les deux arrivent en même temps, une seule notification suffit.
- Veut des **réponses courtes**, et à la fin de chaque tâche un **« test 20 s sur téléphone »** (2-3 gestes pour vérifier).
- La clarté, l'économie de jetons et la stabilité priment sur tout le reste.

## Règles techniques (héritées de ManaLab, éprouvées)
- **Zéro build, zéro dépendance** : HTML5, CSS3, JavaScript natif. **Interdits** : React, TypeScript, Vite, Webpack, npm côté app, CDN. Doit marcher **100 % hors-ligne** (PWA : `manifest.json` + `sw.js`).
- **Cache du Service Worker** : à chaque ajout/suppression de fichier ou changement notable, incrémenter `CACHE_NAME` dans `sw.js` **et** le numéro de build affiché dans l'app, ensemble ; tenir la liste `FILES` de `sw.js` et les `<script>` de `index.html` à jour. Un test vérifie que tout fichier chargé est dans le cache.
- **Architecture modulaire à bannières numérotées** (`js/1-config.js`, `js/2-data-*.js`, `js/3-state.js`, `js/4-utils.js`, `js/5-engine-*.js`, `js/6-…`, `js/8-ui-*.js`, `js/9-main.js`) : **un module n'utilise jamais un module situé plus bas dans la liste**. Les modules « moteur » (`5-engine*`) et « données » (`2-*`) n'accèdent **jamais au DOM** (ce qui les rend testables sous Node).
- **Équilibrage et réglages dans `js/1-config.js`** (jamais de nombre magique dans la logique).
- **Toute nouvelle propriété de `state`** a sa **migration** (`Storage.migrate`) pour ne jamais casser une sauvegarde existante.
- **Mobile d'abord** : tout doit fonctionner à **360 px de large sans débordement horizontal**, zones tactiles **≥ 44 px**, **pas de `:hover`**, texte lisible (≥ 16 px pour le contenu), contraste suffisant, `prefers-reduced-motion` respecté.
- **Un écran = tout le contenu visible sans défiler** (téléphone 360 × 740) : si ça dépasse, couper en écrans (Suivant / onglets `seg-row` / `UI.splitLines`, `UI.squeeze`, `UI.fits()` mesurent la vraie fenêtre, donc ça s'adapte aux tablettes et ordinateurs). Seules les listes longues peuvent défiler. Envelopper l'écran dans `<div class="lp">` (version compacte) et vérifier à 360 × 740 avant de conclure.
- **Chantiers multi-fichiers** : propose un **mini-plan** et attends « OK ». **Micro-corrections** : directement.
- Questions de maths : **résultats entiers ou décimaux simples**, **4 choix distincts**, explication en français courte, énoncés adaptés à des collégiens (14-15 ans max de vocabulaire), pas de jargon de jeu.

## Contenu pédagogique
- **Claude écrit tout le contenu** (découpage, leçons, exercices, bilans, lexique), **sans Gemini** (décision du 29/12/2026). Marche à suivre : `docs/ETAT_DU_PROJET.md` § 0 bis. Le **découpage** est validé par le propriétaire avant d'écrire ; chaque lot a une **vraie 2e relecture** (`docs/PROMPT_RELECTURE.md`) avant d'être publié. Règles de rédaction : `docs/REGLES_CONTENU.md`.

- **Vérifier avant d'implémenter** : à chaque contenu ou demande, contrôler d'abord ; en cas de problème, demander l'avis du propriétaire avant de coder.

## Références officielles
- **Avant tout contenu pédagogique** (leçons, exercices, niveaux) : lis `docs/REFERENCES_OFFICIELLES.md` et les PDF de `docs/references/` (BO cycle 3 2025 (6e), cycle 4 2026 (5e) et cycle 4 2020 (4e, 3e) = textes qui font foi ; cycle 4 2020 = texte en vigueur en 4e/3e jusqu'en 2027/2028 ; Eduscol 2019 = documents d'accompagnement). Ce sont les références institutionnelles (décision du 19/12/2026). Chaque leçon comporte une démonstration dont le statut (admise / démontrée) est indiqué.

- **Chaque leçon d'un chapitre a un `level`** (`'6e'|'5e'|'4e'|'3e'` = classe où elle est vue au programme ; seul le bilan final n'en a pas). L'écran Cours range selon la classe de l'élève : Rappels (niveau inférieur) | Mon niveau | À venir. Un test vérifie les niveaux. Le bilan/fiche mémo (`parts: [{lid, html}]`) n'affiche que les leçons terminées en entier.

## Mascotte et jeu
- **Tiki le gecko est le guide** (décision du 18/12/2026) : images `img/tiki/*.webp` reprises de ManaLab avec l'accord du propriétaire (`UI.tiki(humeur, taille)`), ton direct et encourageant. **Aucune autre image de ManaLab** sans accord.
- **Personnage de l'élève** : brouillons SVG dans `assets/personnages/` (illustrations finales à venir). Vision, décisions et garde-fous du jeu : `docs/VISION_JEU.md` (à lire avant de toucher à la progression ou aux récompenses).

## Tests
- **Outils pour aller vite et économiser les jetons** : tableau des commandes dans `docs/ETAT_DU_PROJET.md` § 0. Tous les écrans et jeux d'un chapitre : `node outils/verif/chapitre.js <chapitre>`. Vérifications indépendantes lancées ensemble ; planches plutôt que captures une par une.
- `docs/HISTORIQUE.md` (détail des anciens lots) : à chercher avec `grep`, pas à lire en entier. Chaque lot publié y ajoute une entrée courte.
- Vérifications dans `tests/parties/` (un fichier par chapitre). `node tests/parallele.js` = les mêmes, plus vite.
- `node tests/run.js` (Node seul, sans dépendance) : contexte `vm` qui charge les scripts dans l'ordre d'`index.html`. Chaque nouveau générateur de questions a un test (4 choix distincts, bonne réponse présente, aucune valeur `NaN`).
- Modèle de test : `source_manalab/tests/run_manalab_COMPLET_reference.js` (très gros, spécifique à ManaLab : ne t'en sers que comme exemple de style).

## Git
- Branche de travail indiquée par la session. Pousse après chaque commit. **Le propriétaire autorise (18/12/2026) de pousser aussi sur `main` en fast-forward après chaque commit.** Pas de pull request sauf demande explicite.
