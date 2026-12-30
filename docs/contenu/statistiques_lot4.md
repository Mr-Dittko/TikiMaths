# Statistiques, lot 4 : st16, st17, fiche mémo et évaluation de 3e

> Build 147, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `statistiques_decoupage.md` (sources ⑭ et ⑮). Le chapitre est complet.

## Fichiers
`2-stat3b.js` (10 modèles, a16 à e17), `2-course-stat3b.js` (cours et fiche mémo `stm`). Évaluation : `CHAPTERS.stat.evalByGrade[4]`. Brevet à part : `BREVET.stat`. Écrans : `outils/verif/statistiques.js`, `l16`, `l17`, `l18` (fiche mémo), puis `x`, `y`, `e` avec la classe 4.

## Leçons
| Leçon | Sujet | Modèles | Piège |
|---|---|---|---|
| st16 | Brevet, Amérique du Sud, 2025, exercice 2 | pourcentage « au moins », étapes (moyenne, étendue, compter), formule du total, effectif manquant, pourcentage au tableur | 1 h 30 min converti en 130 min |
| st17 | Brevet, Polynésie, 2024, exercice 2, questions 1 à 4 | moyenne arrondie, étapes (étendue, médiane, moyenne), interpréter, valeur ajoutée, choisir la formule | « la médiane est la valeur la plus fréquente » |

## Choix
- « D'après » : les nombres sont ceux des sujets, les textes sont raccourcis. Résultats recalculés : 107 min ; 183 min ; 6 élèves sur 9 ; 50 ; 37,75 % ; environ 24 °C ; médiane 24 ; 35,9 °C.
- st16 : l'en-tête du tableau est raccourci (« Dès 1 h 30 »), une phrase explique la colonne C. La question de vérification sur les 60 % de réponses n'est pas reprise.
- st17 : les deux calculs possibles pour 2019 sont montrés, puis 10,5 °C est écarté, car ce n'est pas réaliste pour un maximum de juin.
- Évaluation de 3e : 10 questions, st11 à st14, st16 et st17. st15 (facultative) n'y est pas.
- Pas de démonstration dans les deux brevets : la justification est la question « Vrai ou faux ? » de st16.

## Relecture du chapitre entier (st1 à st17) : défauts corrigés
- Aucune série de nombres commune à deux leçons, aucun calcul faux.
- Deux questions de st12 et st14 trop hautes dans l'évaluation : textes raccourcis, et l'évaluation se resserre maintenant toute seule quand un écran dépasse (`UI.tighten`).
- st16 : une page coupée au milieu d'un calcul ; « 1 h 30 » coupé en fin de ligne.
- Fiche mémo : phrases au lieu de « ÷ » en début de ligne ; cas de l'effectif pair ajouté pour la médiane.

## Non contrôlé
Les sujets ont été lus dans les recueils de l'APMEP, pas sur un site officiel.

## Contrôles
Chaque réponse est recalculée depuis l'énoncé ou le tableau (500 tirages par modèle) ; les données des deux sujets sont vérifiées par un test.
