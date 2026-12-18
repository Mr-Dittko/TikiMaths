# Programme de maths du collège visé et état des contenus

## 1. Ce que ManaLab couvre déjà (à garder tel quel pour le MVP)

Modèles de **réflexion** (onglet « Exercices » : Facile / Moyen / Difficile), par compétence et par classe minimale (`grade` : 1 = 6e, 2 = 5e, 3 = 4e, 4 = 3e) :

| Compétence | 6e | 5e | 4e | 3e | Total | Automatismes (flash) |
|---|---|---|---|---|---|---|
| 🧮 Calcul mental | 7 | 0 | 0 | 0 | 7 | 7 |
| ％ Pourcentages | 0 | 2 | 5 | 4 | 11 | 5 |
| 🎲 Probabilités | 0 | 4 | 5 | 6 | 15 | 3 |
| 📊 Statistiques | 2 | 3 | 2 | 4 | 11 | 4 |
| ⚖️ Proportionnalité | 1 | 2 | 4 | 4 | 11 | 4 |
| **Total** | **10** | **11** | **16** | **18** | **55** | **23** |

Chaque modèle produit des centaines de variantes (nombres tirés au hasard) ; voir `source_manalab/docs/questions.md` pour la liste complète avec exemples.

### Points faibles à corriger en priorité
- **Le calcul mental s'arrête à la 6e** (7 modèles de 6e, aucun après) : pas de calcul avec fractions, décimaux, relatifs, puissances, priorités opérationnelles, calcul littéral.
- **Pas de géométrie, pas de fonctions, pas d'équations, pas de grandeurs et mesures** (aires, volumes, conversions d'unités) : ManaLab visait « proba, %, stats, proportionnalité ».
- **Pas de questions à réponse saisie** (QCM uniquement).
- Environ **21 % des énoncés tirés parlent du jeu** (Éclats, spécimens, enclos…) : à réécrire (voir `REUTILISATION_MANALAB.md` §4).
- Les **méthodes** (schémas en barres) ne couvrent que pourcentages, probabilités, proportionnalité, statistiques et intérêts.

## 2. Programme cible (cycle 3 fin → cycle 4) — chapitres proposés

Découpage par **chapitres** (un chapitre = une carte sur l'accueil, avec sa jauge de maîtrise). Les 5 premiers existent déjà (en gras) ; les autres sont à écrire, **un à la fois**, avec modèles + test + fiche méthode.

**Nombres et calculs**
1. **Calcul mental et opérations** *(existant, 6e)* — étendre : priorités, décimaux, divisions, multiples/diviseurs, critères de divisibilité (5e à 3e).
2. Fractions : simplifier, comparer, additionner, multiplier, fraction d'une quantité (6e → 4e).
3. Nombres relatifs : repérage, comparer, additionner/soustraire, multiplier/diviser (5e → 4e).
4. Puissances et notation scientifique (4e → 3e) ; racines carrées (4e → 3e).
5. Arithmétique : PGCD, nombres premiers, fractions irréductibles (3e).
6. Calcul littéral : expressions, développer, factoriser, identités remarquables (5e → 3e).
7. Équations et inéquations du 1er degré, mise en équation de problèmes (5e → 3e).

**Organisation et gestion de données**
8. **Proportionnalité** *(existant)* — compléter : échelles, vitesses, conversions, pourcentages et proportionnalité (6e → 3e).
9. **Pourcentages** *(existant)* — compléter : évolutions successives, pourcentage d'évolution, taux réciproque (5e → 3e).
10. **Statistiques** *(existant)* — compléter : tableaux d'effectifs, fréquences, diagrammes, moyenne pondérée, quartiles (6e → 3e).
11. **Probabilités** *(existant)* — compléter : arbres, expériences à deux épreuves, fréquence/probabilité (4e → 3e).
12. Fonctions : notion, tableau de valeurs, fonctions linéaires et affines, représentation graphique (3e).

**Grandeurs et géométrie**
13. Grandeurs et mesures : durées, vitesses, conversions d'unités, périmètres, aires, volumes (6e → 3e).
14. Géométrie plane : angles, triangles, parallèles/perpendiculaires, symétries, Pythagore, Thalès, trigonométrie (6e → 3e).
15. Géométrie dans l'espace : solides, patrons, volumes, sections, agrandissement/réduction (6e → 3e).
16. Algorithmique et programmation : lire un algorithme, boucles, variables (en QCM) (cycle 4).

## 3. Comment ajouter un chapitre (recette)
1. Ajouter la compétence dans `SKILLS` (icône, libellé) et dans la table « programme par niveau ».
2. Écrire les **modèles** dans un nouveau fichier `js/2-exercises-<chapitre>.js` (même format que `2-exercises-plus.js`) : `grade`, `cat`, `make(g)` → `{ prompt, val, explain, deltas }`. **Pièges = vraies erreurs d'élèves** (ex. oublier de passer à l'unité, confondre aire et périmètre).
3. Quelques **automatismes** (1 pas, énoncé ≤ 60 caractères) dans le même fichier ou dans `2-exercises-auto.js`.
4. Si une méthode visuelle existe (barres, tableaux, schémas), l'ajouter à `METHODS` + `MethodKit` ; sinon simple explication.
5. **Test** : 4 choix distincts, bonne réponse présente, pas de `NaN`, cas limites (ex. dénominateurs, résultats négatifs pour les relatifs).
6. Enregistrer le fichier dans `index.html` **et** dans `sw.js` (`FILES`), incrémenter `CACHE_NAME` et le build.
7. Régénérer le catalogue (`tools/export-questions.js` adapté) et relire 20 énoncés au hasard (vocabulaire, unités, plausibilité des valeurs).

## 4. Principes de rédaction des questions (repris de ManaLab)
- Un énoncé = une idée ; ≤ 25 mots hors données ; vocabulaire du programme.
- Résultats **entiers** ou décimaux simples (1 chiffre après la virgule en général) ; virgule française à l'affichage.
- Un seul pas pour **Facile** ; deux pas ou un piège pour **Moyen** ; raisonnement en plusieurs étapes (« Étape 1 / Étape 2 ») pour **Difficile**.
- Les **mauvaises réponses sont de vraies erreurs** : valeur obtenue en se trompant d'opération, en oubliant une étape, en confondant avec/sans pourcentage, etc. (voir la fonction `D(val, pièges, unité, pas)` dans `2-exercises-hard.js`).
- **Contextes réels** : prix, recettes, trajets, sport, sondages, jeux de société, consommation d'énergie, forfaits téléphone, soldes.
- Les explications montrent le calcul **puis** une astuce de calcul mental quand elle existe (`Utils.mental*`).
