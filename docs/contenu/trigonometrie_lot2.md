# Trigonométrie, lot 2 : co5 à co8 (4e), jeu « Multiplier ou diviser ? », intégré le 29/12/2026 (build 131)

**Écrit par Claude** d'après `trigonometrie_decoupage.md`, puis relu une 2e fois avec `docs/PROMPT_RELECTURE.md`. Texte final dans le code : `js/2-course-trig2.js` (cours), `js/2-trig2.js` (exercices), `js/2-trig-games.js` (jeu).

## Choix faits
- **co5** : deux longueurs connues → Pythagore (7, 24, 25). Blocage : EF = 8 cm, angle E = 35°, on cherche DE. « Une longueur ne suffit pas » est démontré par un contre-exemple (deux triangles d'hypoténuse 10 cm).
- **co6** : DE = EF × cos(E) est démontré avec la définition du quotient, sans équation. 8 × cos(35°) ≈ 6,6. Piège : arrondir le cosinus trop tôt.
- **co7** : NP = MN ÷ cos(N) vient du produit de co6 (retrouver un facteur). 6 ÷ cos(40°) ≈ 7,8. Contrôle : l'hypoténuse est plus longue que le côté adjacent.
- **co8** : échelle de 13 m, pied à 5 m → 12 m avec Pythagore, puis environ 67° (attendu de 4e : entre 65° et 75°). Pas de page de démonstration : la leçon n'énonce aucune propriété nouvelle.
- **Exercices** : longueurs au dixième, angles au degré. La réponse reste la même si l'élève arrondit le cosinus au centième. Mauvais choix : opération inversée, autre angle aigu, cosinus arrondi trop tôt.
- **Problèmes** : échelle, cerf-volant, câble, toboggan, toit, escalier mécanique. Figure droite (mur vertical, sol horizontal).
- **Lexique** : aucun mot nouveau.

## Trouvé à la 2e relecture et corrigé
- Textes de figures qui se touchaient (mesure de l'angle sur l'angle droit, longueur sur un nom) : placement automatique et test. Les figures simples de Pythagore en profitent aussi.
- Figures de problèmes penchées : elles sont maintenant droites.
- « Perpendiculaires » coupé en deux dans une réponse : question réécrite.
- « Arrondis au dixième » quand la réponse est exacte : « si besoin » ajouté.
- Mot piège « inconnu » qui rendait une phrase vraie : remplacé.
- Écran de 80 sur 60 cm : encore un triangle 3-4-5, changé en 90 sur 50 cm.
- Sol horizontal non précisé dans la question de sécurité : ajouté.

## Non vérifié
Les longueurs et pentes des situations (toboggan, toit, escalier mécanique) sont plausibles, pas tirées d'une source.
