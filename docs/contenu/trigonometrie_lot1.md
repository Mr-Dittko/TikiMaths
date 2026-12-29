# Trigonométrie, lot 1 : co1 à co4 (4e), calculatrice, jeu, lexique, intégré le 29/12/2026 (build 130)

**Écrit par Claude** d'après `trigonometrie_decoupage.md`, puis relu une 2e fois avec `docs/PROMPT_RELECTURE.md`. Texte final dans le code : `js/2-course-trig.js` (cours), `js/2-trig.js` (exercices), `js/2-trig-games.js` (jeu), `js/2-lexicon.js` (angle aigu, côté adjacent, cosinus, mode degré, arrondir), `js/5-engine-calc.js` et `js/8-ui-calc.js` (calculatrice).

## Choix faits
- **co2** : 4 ÷ 5 et 8 ÷ 10 dans deux triangles emboîtés, puis démonstration avec Thalès et les produits en croix. « Compris entre 0 et 1 » est démontré par la longueur de l'hypoténuse.
- **co3** : arrondi au centième. cos(60°) = 0,5 est démontré avec un triangle équilatéral. Piège du mode radian : cos(60) affiche −0,9524129804.
- **co4** : « à chaque cosinus correspond un seul angle aigu » est annoncé comme admis. Quotients tirés pour que la réponse au degré reste la même si l'élève arrondit d'abord le quotient au centième, et pour rester loin d'un demi-degré.
- **Mauvais choix** : quotient inversé, autre angle aigu, mode radian, autre arrondi, cos au lieu de cos⁻¹ (donne 1°).
- **Calculatrice** : 10 chiffres affichés, parenthèse finale fermée toute seule, erreurs expliquées (division par 0, cosinus supérieur à 1). Une calculatrice du commerce peut montrer un ou deux chiffres de plus ou de moins.
- **« Mes 5 minutes »** : aucune leçon ajoutée à `CONFIG.DAILY.SEEN`. À demander au propriétaire à la fin du chapitre.

## Trouvé à la 2e relecture et corrigé
- Trois affichages de calculatrice faux dans leurs derniers chiffres, repérés par le recalcul automatique.
- Le couple 5 et 8 revenait trop souvent : autres nombres dans le rappel de co2, les pièges, les trous et le lexique.
- Texte à trous de co1 : un mot piège donnait une phrase presque vraie, phrase réécrite.
- Dernière étape des exercices 2 : elle répétait l'énoncé, elle commence maintenant par « Conclus ».
- Lettres seules en début de ligne (« rectangle en / A ») : elles restent avec « en ».
- Figure du quiz de co4 trop petite : triangle tourné.
- Calculatrice ouverte : elle cachait parfois le bas de la figure, la page remonte maintenant toute seule.
- Écrans « Réviser » et lexique : une ligne de plus les faisait défiler, boutons resserrés.

## Non vérifié
Noms des touches selon les modèles (« seconde », « SHIFT », Arccos, Acs) et des réglages (« DEG », « Degré », « D ») : usage courant, pas contrôlé sur les notices.
