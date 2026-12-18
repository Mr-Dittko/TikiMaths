# Réutiliser le noyau mathématique de ManaLab

Tout le code est dans `source_manalab/` (copie du dépôt ManaLab, build 297). **Rien n'y est à modifier** : on copie les fichiers utiles dans `js/` du nouveau dépôt puis on les nettoie (§4). Le dossier `source_manalab/` reste comme référence jusqu'à la fin, puis peut être supprimé.

## 1. Fichiers à reprendre (ordre de chargement ManaLab)

| Fichier source (`source_manalab/js/`) | Rôle | Taille | Couplage au jeu |
|---|---|---|---|
| `1-config.js` | Constantes. **Ne pas copier en entier** (34 Ko de réglages du jeu) : en extraire `RECENT_MEMORY`, `REVIEW_GAP_SEC`, `FLASH_REVIEW_CHANCE`, `BIOME_FOCUS_CHANCE` (à supprimer), `EXERCISE_TIER_REQ` (à revoir) et le bloc `METHODS` (seuils, étoiles ; **retirer `PERKS` et `MILESTONES`** qui donnent des Éclats/Mana). | grand | fort |
| `skills_extrait.js` | `SKILLS` : les 5 compétences (`calcul, pourcentage, proba, stats, propor`) avec icône et libellé. | 1 Ko | aucun |
| `2-exercises.js` | **`ExerciseGenerators`** : moteur de tirage + 18 modèles (calcul, %, proba, stats, propor). Contient l'anti-répétition, `generate`, `forCat`, `flashcard`, `_buildChoices`, `_numChoices`, `_balancedWrongs`. | 17 Ko | moyen (§4) |
| `2-exercises-plus.js` | +22 modèles (proba, stats, propor). | 12 Ko | faible (3 énoncés thématiques + `BIOMES`) |
| `2-exercises-hard.js` | +15 modèles « Difficile » (raisonnement en plusieurs étapes, pièges réels d'élèves, aides `D(...)`). | 14 Ko | faible |
| `2-exercises-auto.js` | **23 automatismes** (flash chronométré : 1 pas, énoncé ≤ 60 caractères) + `auto()`. | 8 Ko | moyen (`getFocusCats`) |
| `2-methods.js` | `METHODS` (fiches : pct) + **`MethodKit`** (schémas en barres, étapes de leçon, atelier, rappel). | 18 Ko | faible |
| `2-methods-proba.js` / `-propor.js` / `-stats.js` / `-interest.js` | Les 4 autres méthodes (probabilités en schémas/arbres, proportionnalité en tableaux, statistiques, intérêts). Ils **étendent** `METHODS` et `MethodKit`. | 11-17 Ko chacun | faible |
| `2-hatchlog-lesson.js` | Questions de conclusion « loi des grands nombres » (fréquence vs probabilité). **Utile** pour un chapitre probabilités (simulations). | 2 Ko | aucun (données pures) ; son écran est `8-ui-hatchlog-lesson.js` (dans le pack, à adapter) |
| `4-utils.js` | `Utils` : `formatNum`, `mentalAdd/Sub/Pct/ToPct/Comp/Double…` (astuces de calcul mental insérées dans les explications), RNG. **Retirer la partie audio** (Web Audio du jeu) ou la garder comme sons de réussite. | 13 Ko | audio |
| `5-engine-methods.js` | Étoiles ★ de méthodes (leçon, atelier, maîtrise), offres après erreur, rappels. Moteur **sans DOM**. | 8 Ko | **fort** : récompenses (Éclats/Mana, `PERKS`), `GameEngine`, `emit` |
| `8-ui-methods.js` + `methods.css` (racine du pack : `source_manalab/methods.css`) | Écrans : carnet de méthodes, leçon en 3 touches (schéma à manipuler), offre après erreur, atelier. | 21 Ko + 18 Ko | fort (`UI.openModal`, tuiles et pages du jeu) |
| `3-state.js` / `5-engine.js` | **Référence seulement** : format de la sauvegarde, `Storage.migrate`, `recordQuestionResult` (historique de répétition espacée). À **réécrire en plus simple**, pas à copier. | — | total |
| `source_manalab/autres_gisements/*.js` | Mini-activités mathématiques du jeu (cuisine = proportionnalité, banque = intérêts, plan du camp = échelle, ferme = aires, pêche = proba, traversée = distance/vitesse/durée, carnet d'éclosions = simulations). **Idées et générateurs à extraire** pour de futurs chapitres, **pas à reprendre tels quels**. | — | total |

## 2. Le format d'une question (contrat à respecter)
Chaque modèle de `KINDS` est un objet :
```js
{ grade: 2,            // classe minimale : 1 = 6e, 2 = 5e, 3 = 4e, 4 = 3e
  cat: 'pourcentage',  // compétence (clé de SKILLS)
  make(g) {            // g = ExerciseGenerators (accès à g._randInt, g._pick…)
    const pct = g._pick([10, 20, 25]), base = g._pick([40, 80, 200]);
    return {
      prompt: `Calcule ${pct}% de ${base} € :`,   // HTML autorisé (<strong>) → affichage via innerHTML
      val: pct * base / 100,                      // la bonne réponse (nombre)
      unit: '%',                                  // facultatif : suffixe des 4 choix
      explain: `${pct}% de ${base} = …`,          // correction en français
      deltas: [-15, -10, -5, 5, 10, 20],          // écarts qui fabriquent les 3 pièges
      schema: MethodKit.part(pct, base, 'of')     // facultatif : active la méthode en barres
    };
  } }
```
`ExerciseGenerators.generate('easy'|'medium'|'hard', history)` renvoie la question finale :
`{ key, difficulty, cat, prompt, choices:[4 textes], answerIndex, explain, isReview, method?, schema?, auto? }`.
- `key` identifie une question (`E:` / `M:` / `H:` + énoncé) : sert à l'anti-répétition et à l'historique.
- `history` = tableau `[{ key, question, correctCount, wrongCount, lastSeen }]` : sert à rejouer des questions ratées (`REVIEW_CHANCE` 25 %, avec délai `REVIEW_GAP_SEC`).
- `ExerciseGenerators.grade` (1 à 4) filtre les modèles par classe ; `forCat(cat)` tire dans une compétence ; `flashcard(history)` tire un automatisme (une fois sur deux, un automatisme déjà raté).

Pièges de qualité déjà gérés par le code : 4 choix **distincts**, pièges **de même forme** que la bonne réponse (si la bonne a une virgule, les pièges en ont aussi), jamais de valeur négative ou > 100 % pour un pourcentage, mémoire des dernières questions (`RECENT_MEMORY` = 12), « sac » de variantes (`nextVariant`).

## 3. Démo et vérification immédiate
```bash
node outils/demo-maths.js 300     # 1 200 questions tirées et validées, aperçu de 3 exemples
```
Cette démo charge les fichiers de `source_manalab/js/` **sans les modifier**, avec un `state` minimal et un faux `BIOMES`. Si elle est verte, le noyau est réutilisable tel quel pour un premier essai ; le nettoyage du §4 sert à le rendre propre.

## 4. Découplage du jeu — liste de travail pour la phase 1
1. **`GameEngine.getFocusCats()`** (dans `2-exercises.js` `_byGrade`, `2-exercises-auto.js` `auto`) : « compétence du biome courant ». → Remplacer par un **paramètre explicite** `cats` (la compétence/chapitre choisi par l'élève) ; supprimer `BIOME_FOCUS_CHANCE`.
2. **`GameEngine.methodReviewQuestion()`** (dans `flashcard`) : rappel de méthode dosé par le moteur de jeu. → Le garder, mais le moteur `5-engine-methods.js` sera celui du nouveau dépôt (sans récompenses).
3. **`state.recentQ` / `state.questionHistory`** : le code lit `state` s'il existe, sinon utilise `_mem`. → Garder ce comportement ; fournir `state.recentQ` et `state.questionHistory` dans le nouvel état.
4. **Énoncés thématiques** (≈ 21 % des questions tirées) : « Éclats », « spécimens », « enclos », « synergie », « Mana », « œuf ». → Les **réécrire en contextes réels** de collégien (prix en €, recettes, trajets, résultats sportifs, sondages, jeux de société). Repérer :
   ```bash
   grep -n "Éclats\|spécimen\|enclos\|synergie\|Mana\|œuf\|Arène\|incubat\|boss\|Fenua" source_manalab/js/2-exercises*.js source_manalab/js/2-methods*.js
   ```
   Garder les **valeurs et la structure** du modèle (elles sont validées), ne changer que le **texte** et l'**unité** (`Éclats` → `€`). Mettre à jour `explain`.
5. **`CONFIG.*`** : créer un `1-config.js` minimal avec seulement les constantes utilisées (`grep -o "CONFIG\.[A-Z_]*" source_manalab/js/2-*.js | sort -u`).
6. **`5-engine-methods.js`** : retirer les récompenses (`CONFIG.METHODS.PERKS`, `MILESTONES` en Éclats/Mana, `emit('toast'…)`), garder la logique d'étoiles (★ leçon, ★ atelier, ★ maîtrise = 6 bonnes sur les 8 dernières), des **offres après erreur** (avec « snooze » après 2 refus pendant 24 h) et des **rappels espacés**. Remplacer les récompenses par un simple **message de félicitations** et des **badges** locaux.
7. **`8-ui-methods.js`** : dépend de `UI.openModal` et des tuiles/pages du jeu. → Réécrire la couche écran avec le système de pages du nouveau dépôt, **en gardant** : le rendu des barres/tableaux/graphiques (famille `UI.methodBar*`, dont `methodBarAlt` : alternative textuelle pour lecteur d'écran), la leçon en 3 touches, l'atelier de 4 questions avec **aide qui s'estompe** (`full` → `half` → `none` → `transfer`), `methods.css`.
8. **`4-utils.js`** : supprimer le son du jeu (ou le garder en option), garder les aides `mental*` et `formatNum`.
9. **Noms** : `Tiki` (mascotte du jeu) apparaît dans les textes d'offre de méthode (`hooks` dans `METHODS`) : réécrire ces phrases pour la mascotte/le ton du nouveau produit.

## 5. Les 5 méthodes (Carnet de méthodes)
| Id | Nom | Leçons | Idée pédagogique |
|---|---|---|---|
| `pct` | Schémas en barres | trouver une part · retrouver le tout · augmenter puis diminuer · repères (20 % = 1/5…) | Méthode de Singapour : barre = 100 %, parts égales, valeur d'UNE part. |
| `proba` | Probabilités en schémas | 1 chance sur 5 = 20 % · favorables ÷ possibles · événement contraire · « A ou B » · « A et B » · arbre · gain moyen (tableau) | Barres, arbres pondérés, tableau d'espérance. |
| `propor` | Proportionnalité en tableaux | une flèche × ou ÷ · passer par un nombre commun · reconnaître un tableau proportionnel (intrus) | Coefficient de proportionnalité, passage à l'unité. |
| `stats` | Statistiques en barres | moyenne = égaliser les barres · étendue · médiane · valeur manquante · ajouter une mesure | Diagrammes en barres avec repère (moyenne/médiane). |
| `interet` | Intérêts en tableaux | intérêt d'un jour · simples · composés | Pourcentages répétés (à replacer dans « pourcentages » plutôt qu'à part). |

Chaque méthode a 4 ★ possibles : **leçon**, **atelier** (3/4), **maîtrise en situation** (6/8 dernières), et pour `proba` une ★ « Expérience » (simulation, loi des grands nombres : voir `2-hatchlog-lesson.js` et `autres_gisements/5-engine-hatchlog.js`).

## 6. Tests à reprendre
`source_manalab/tests/run_manalab_COMPLET_reference.js` (295 Ko) contient les vérifications de ManaLab. Chercher et adapter les blocs commençant par **« Exercices »**, **« Questions »**, **« Méthodes »**, **« Automatismes »** (ex. `grep -n "check('Méthodes\|check('Exercices\|check('Questions\|check('Automatismes" …`) : 4 choix distincts, pièges de même forme, jamais deux fois la même question de suite, schémas cohérents avec la bonne réponse, accords (« 1 heure », « 2 heures »), etc. Ne reprendre que ceux qui ne dépendent pas du jeu.

## 7. Base de questions
`source_manalab/docs/questions.md` est **généré** par `source_manalab/tools/export-questions.js` : il liste tous les modèles avec 3 exemples chacun et le nombre de variantes. Le nouvel outil d'export (à adapter, il lit `ExerciseGenerators.KINDS`) sert de **catalogue du programme couvert** — à régénérer à chaque nouveau chapitre.
