# Longueurs, aires et volumes, lot 6 : av21 à av25 (3e), jeu, évaluation de 3e, fiche mémo

> Build 159, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `aires_volumes_decoupage.md`. **Dernier lot : le chapitre est complet.**

## Fichiers
`2-aire3.js` (25 modèles et figures : `ball`, `turned`, `solidFig`, `octo`, `glass`), `2-course-aire3.js` (cours et fiche mémo `avm`), suite de `2-aire-games.js` (`BuildGames`) et de `8-ui-aire-games.js` (jeu). Écrans : `outils/verif/aires.js` (`l21` à `l26`, `a` = jeu).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| av21 | boule de glace, ballon de handball, boules imprimées en 3D | volume arrondi, étapes, valeur exacte, choisir le calcul, demi-boule ou nombre de boules | carré du rayon au lieu du cube |
| av22 | silo, cylindre creusé d'un cône, gobelet, montgolfière | volume lu sur la figure, étapes, quels volumes ajouter ou retirer, valeur exacte, cône sans sa pointe | boule entière au lieu de la demi-boule |
| av23 | boîte, pyramide, verre, rayon d'un cylindre | hauteur d'eau, étapes, choisir le calcul, hauteur, rayon ou arête | diviser par le rayon |
| av24 | brevet : piscine octogonale | aire de l'octogone, étapes, minutes en heures, débit, côté du coin | 0,33 h pris pour 33 min |
| av25 | brevet : bonbons en gélule | volume, étapes, conversions jusqu'au mm³, nombre de bonbons, hauteur du cylindre | 1 dm³ pris pour 100 mm³ |

## Jeu « Assemble le solide »
Six solides : on choisit deux morceaux (cylindre, cône, demi-boule, boule) et un signe. L'ordre ne compte pas pour une somme. L'erreur reconnue est expliquée ; après une réussite, le calcul du volume s'affiche.

## Choix
- Texte en vigueur en 3e : BO 2020 ; citations ⑯, ⑰ et ⑱ du découpage.
- Statut : volume de la boule **admis** (Archimède : 2/3 du cylindre de même rayon et de hauteur 2r). av22 à av25 : méthodes, sans démonstration.
- Brevets cités : métropole, juin 2026 (av21) ; Asie, juin 2026 (av22) ; Amérique du Sud, novembre 2025 (av23) ; Martinique, juillet 2024 (av24) ; Centres étrangers, juin 2026 (av25). Énoncés raccourcis, résultats comparés aux sujets.
- av24 : comme le sujet, le volume 23,715 m³ est arrondi à 24 m³ avant le calcul de la durée.
- Une évaluation par classe : la 3e a la sienne, `evalTop` est retiré.

## Relecture : défauts corrigés
- av22 : l'énoncé du gobelet dépassait de l'écran ; texte et figure réduits. av23 : verre dessiné moins haut.
- av22 : le même rayon (3) revenait dans trois exemples ; la glace devient une montgolfière, le bilan a ses propres nombres.
- Durées : deux mauvais choix, « 2 h 10 min » et « 1 h 70 min », donnaient la même durée ; les quatre choix sont maintenant différents en valeur.
- Mauvais choix à rallonge (« 114,333333 m ») ou absurdes (« 3 bonbons ») remplacés ; balle de 6,5 cm retirée (cube du rayon à six décimales).
- Fiche mémo : les formules étaient coupées en fin de ligne ; elles passent à la ligne entières.

## Contrôles
Réponses recalculées depuis l'énoncé ou la figure (chaque mesure décrite est aussi écrite sur le dessin) ; carrés, cubes et fractions ajoutés au contrôle des égalités ; 150 parties du jeu recalculées ; 75 000 tirages sans choix en double ; tous les écrans vus à 360 × 740 ; énoncés cachés, Cahier et lexique vérifiés.
