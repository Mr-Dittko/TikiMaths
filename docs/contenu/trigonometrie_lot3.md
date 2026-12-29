# Trigonométrie, lot 3 : co9 à co12 (3e), jeu « Cosinus, sinus ou tangente ? », évaluations, fiche mémo, intégré le 29/12/2026 (build 132)

**Écrit par Claude** d'après `trigonometrie_decoupage.md`, puis relu une 2e fois avec `docs/PROMPT_RELECTURE.md`. Texte final dans le code : `js/2-course-trig3.js` (cours, fiche mémo `com`), `js/2-trig3.js` (exercices), `js/2-trig-games.js` (jeu), `js/2-lexicon.js`.

## Choix faits
- **co9** : côté opposé, sinus, tangente (BO 2020). Triangle 28, 45, 53. Astuce CAH, SOH, TOA. Deux démonstrations : le sinus est compris entre 0 et 1, alors que la tangente peut dépasser 1 ; les quotients dépendent seulement de l'angle (Thalès).
- **co10** : repérer les deux côtés utiles, choisir la relation. Longueur au numérateur : on multiplie ; au dénominateur : on divise. Calcul en une ligne, jamais d'équation.
- **co11** : touches sin⁻¹ et tan⁻¹. Démonstration : la somme des deux angles aigus est égale à 90°.
- **co12** : angle nommé avec trois lettres ; Pythagore puis tangente (tyrolienne) ; hauteur d'un arbre avec la hauteur des yeux. « D'après le brevet 2026 » : question 7 de la première partie, série générale (PDF du ministère lu dans `docs/references/`). Les autres problèmes sont inventés, « type brevet ».
- **Exercices** : la réponse reste la même si l'élève arrondit la valeur intermédiaire au centième. Aucun autre choix ne donne le bon résultat.
- **Calculatrice** : touches sin, tan, sin⁻¹ et tan⁻¹ dans les leçons de 3e, et partout pour un élève de 3e (le clavier ne trahit pas la réponse). Un élève de 4e garde le clavier simple dans les leçons de 4e.
- **Évaluations** : 4e = co1 à co8 ; 3e = quatre modèles de rappel de 4e, puis co9 à co12.
- **Lexique** : côté opposé, sinus, tangente.
- **« Mes 5 minutes »** : co1 à co3 dans `CONFIG.DAILY.SEEN` pour la 4e seulement (réponse du propriétaire du 29/12/2026, build 133).

## Trouvé à la 2e relecture et corrigé
- Mesure de l'angle parfois plus près de l'angle droit que de l'angle marqué : placement corrigé, y compris dans les lots 1 et 2, avec un test.
- Une mauvaise touche pouvait donner le même angle arrondi : ces données sont écartées.
- Corrections trop longues sur petit écran : version courte « Opposé [ST], adjacent [RS] : tangente. »
- Hauteur de l'arbre : préciser que [OH] est horizontal.

## Non vérifié
Les longueurs et pentes des situations (téléski, rampe, toboggan, tyrolienne) sont plausibles, pas tirées d'une source. La limite de 15° de la tyrolienne est une donnée de l'exercice, pas une norme.
