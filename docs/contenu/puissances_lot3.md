# Puissances, lot 3 : 3e (pu9 à pu13), évaluations, fiche mémo, lexique, intégré le 29/12/2026 (build 129)

**Écrit par Claude** d'après `puissances_decoupage.md` (accord du propriétaire, 29/12/2026), puis relu une 2e fois avec `docs/PROMPT_VERIF_GEMINI.md`. Texte final dans le code : `js/2-course-puis3.js` (cours, fiche mémo `pum`), `js/2-puis3.js` (exercices), `js/2-puis-games.js` (`EXTRA` : cartes de 3e), `js/2-lexicon.js`.

## Choix faits
- **pu9** : définition par l'inverse, a différent de 0. On montre que (1/2)⁻¹ = 2 : le résultat n'est pas toujours plus petit que 1.
- **pu10** : compter les facteurs, jamais « on additionne les exposants » (BO 2020 : définition plutôt que formule). Une page montre 10⁵ × 10⁻³, nécessaire pour pu11.
- **pu11** : une page ajoutée pour un nombre devant inférieur à 1 (0,6 × 10⁴ = 6 × 10³), nécessaire pour les problèmes de brevet. Quotient par une puissance d'exposant négatif : pas traité.
- **pu11, exercice 2** : le choix 12 × 10⁵ est égal au résultat, mais n'est pas une notation scientifique. La question demande la notation scientifique (même accord que pu4).
- **pu12** : bactéries et rebonds, exemples des attendus de 3e. Hauteurs de départ choisies pour des résultats entiers. La question « 18 heures, une division toutes les 30 minutes » vient des attendus Éduscol de 3e : 2³⁶ = 68 719 476 736.
- **pu13** : questions 5, 6 et 7 de l'exercice 3, partie B, du brevet 2026, série générale (PDF du ministère lu dans `docs/references/`). Énoncé raccourci, « D'après le brevet 2026 ». Les autres problèmes sont inventés.
- **Jeu** : 12 cartes de 3e, environ la moitié de la partie pour un élève de 3e ; un élève de 4e ne les voit pas.
- **Évaluations** : 4e = pu1 à pu8 ; 3e = 5 rappels de 4e, puis pu9 à pu13.
- **Lexique** : 9 fiches (thème « Puissances »).
- **« Mes 5 minutes »** : pu5 à pu13 restent en dehors de `CONFIG.DAILY.SEEN` (pas vraiment vus en classe, réponse du propriétaire du 29/12/2026).

## Valeurs réelles non contrôlées à la source
5 × 10⁶ globules rouges par µL de sang (valeur courante). Les consommations des maisons, centres et parcs sont inventées pour l'exercice.

## Trouvé à la 2e relecture et corrigé
- « L'inverse de 8¹ » remplacé par « l'inverse de 8 ».
- « Ce nombre » imprécis dans les questions sur la durée : question réécrite.
- Deux textes à trous maladroits réécrits (pu12, pu13).
- Bilan de pu10 coupé sur deux écrans : raccourci.
- Unité « Wh » seule en début de ligne : elle reste avec son nombre.
