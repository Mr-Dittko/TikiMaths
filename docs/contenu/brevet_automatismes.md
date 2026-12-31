# Mode Brevet, lots 1 et 2 : automatismes (3e, builds 184 et 185)

**Décision du propriétaire (31/12/2026)** : carte « 🎓 Brevet » sur l'accueil en 3e. Lot 1 = sujet d'automatismes. Lot 2 (accordé et fait) = s'entraîner par thème, sujet en cours enregistré. Lot 3 (à accorder) = exercices de vrais sujets mêlant 2-3 chapitres, avec calculatrice ; ensuite brevet blanc complet.
Accordé aussi : chronomètre de 20 min visible, masquable, qui n'arrête jamais l'élève ; bouton « Pas encore vu » : question remplacée, sans perte de points.

## Format (épreuve 2026)
20 min, calculatrice interdite, 6 points, 8 à 10 questions (souvent 9), aucune justification.
Sujets lus (APMEP) : sujets zéro A et B ; 2026 : Amérique du Nord, Asie, Centres étrangers, Polynésie (juin et septembre), Antilles-Guyane, Métropole (juin et septembre), Amérique du Sud, Nouvelle-Calédonie.
Les énoncés de l'app sont **originaux**, avec des nombres tirés au hasard : aucune année ni centre n'est cité.

## Fonctionnement
- `js/2-brevet.js` (`BrevetKit`) : 10 familles (`SLOTS`), 53 modèles. 6 familles sont dans chaque sujet (pourcentages, statistiques, probabilités, nombres, calcul littéral, géométrie) ; 3 autres au hasard parmi 4 (équations et fonctions, grandeurs, aires et volumes, repère et divers).
- 9 modèles viennent des chapitres (`spec`) ; les autres sont écrits pour le brevet. Réponse à écrire (nombre, fraction) ou 4 choix. Une réponse négative est toujours à choisir (pas de touche « − » sur tous les claviers).
- `js/5-engine-brevet.js` (`Brevet`) : les modèles du dernier sujet sont évités ; note = 6 × justes ÷ 9, au dixième ; 10 sujets gardés.
- « Pas encore vu » : la notion (la leçon) n'est plus tirée. Elle revient si l'élève la remet, ou s'il termine la leçon dans l'app.
- **S'entraîner par thème** (lot 2) : 10 thèmes (les familles ; `tabl`, `divis` et `prog` changent de thème avec `th`), 5 questions corrigées une par une, dernier résultat affiché. « Pas encore vu » reste dans le thème.
- **Types ratés** (`miss`) : + 2 à chaque erreur (4 au plus), − 1 à chaque réussite. Plus la valeur est haute, plus le type est tiré, à l'entraînement comme dans les sujets. 🔁 = thème à retravailler.
- **Sujet en cours enregistré** (`cur`) à chaque réponse : questions, réponses, place et temps passé. Le chronomètre s'arrête quand la question n'est plus affichée (pause, app fermée, écran éteint). Le code de sauvegarde ne l'emporte pas. L'entraînement en cours n'est pas enregistré.
- État : `state.brevet` (v18).

## Vérifier
`node outils/verif/brevet.js 5 <dossier>` (écrans), `node tests/parallele.js "Mode Brevet"` (réponses recalculées depuis l'énoncé).
