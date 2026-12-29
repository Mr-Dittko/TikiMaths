# Puissances, lot 2 : 4e (pu5 à pu8) et jeu « Vrai ou Piège ? », intégré le 29/12/2026 (build 128)

**Écrit directement par Claude** d'après `puissances_decoupage.md` (accord du propriétaire, 29/12/2026), puis relu une 2e fois avec `docs/PROMPT_VERIF_GEMINI.md`. Le texte final est dans le code : `js/2-course-puis2.js` (cours), `js/2-puis2.js` (exercices), `js/2-puis-games.js` (cartes du jeu).

## Choix faits
- **pu5** : aucun nombre devant entre 5 et 5,5 dans les questions d'ordre de grandeur. La règle validée donne 10⁵ pour 5,2 × 10⁴, alors que 10⁴ est un peu plus proche : la définition « puissance de 10 la plus proche » y serait fausse.
- **pu5** : comparaisons avec 4 nombres (question du plus grand ou du plus petit, rangement de A, B, C), car comparer deux nombres ne donne pas 4 réponses possibles. Les 8 comparaisons du découpage ont servi de modèle.
- **pu6** : seulement les six préfixes de nano à giga ; octet, watt, mètre, litre, gramme.
- **pu7** : le mot « base » est donné une fois, il ne sert dans aucune question. Pas de problème de croissance (pu12).
- **pu8** : signes expliqués sans `r16` (3e), avec le nombre de facteurs négatifs (`r12`).
- **Jeu** : 28 cartes de 4e, 10 par partie dont 4 à 6 vraies, 9 justes pour gagner. Pas de produit ni de quotient de puissances (pu10, 3e). La carte « 10³ + 10² = 10⁵ » est gardée : en 4e, elle se vérifie par les priorités.

## Grandeurs réelles de pu5 (valeurs arrondies)
- Terre-Lune, Terre-Soleil, diamètre du Soleil : valeurs arrondies de la NASA (384 400 km ; environ 150 millions de km ; 1 391 400 km).
- Lumière : 299 792 458 m/s (valeur exacte du système international), arrondie à 300 000 000.
- Population de la France : Insee, 69,1 millions au 1er janvier 2026.
- Population mondiale : environ 8,2 milliards (valeur du découpage, ONU ; non relue à la source). L'ordre de grandeur, 10¹⁰, ne change pas avec l'année.
- Globule rouge, bactérie, cellule, pollen, grain de sable, feuille : tailles courantes, variables. L'énoncé donne toujours la valeur et dit « environ ».

## Trouvé à la 2e relecture et corrigé
- Deux bilans coupés sur deux écrans (pu5, pu8), raccourcis.
- L'échelle de pu5 donnait d'avance la réponse pour le cheveu et le virus : objets changés.
- Message d'aide des préfixes, qui demandait de « compter » : remplacé.
- Justification de pu5 : la conclusion venait avant la comparaison.
- Parenthèses plus petites que la fraction dans (3/4)² : agrandies.
