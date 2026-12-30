# Longueurs, aires et volumes, lot 2 : av5 à av7 (6e), jeu, évaluation de 6e

> Build 155, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `aires_volumes_decoupage.md` (sources ⑤ à ⑦). La partie 6e est complète.

## Fichiers
`2-aire6.js` (15 modèles, cubes en perspective : `AireKit.solid`), `2-course-aire6.js` (cours), `2-aire-games.js` et `8-ui-aire-games.js` (jeu), `CONFIG.AIRE_GAMES`. Écrans : `outils/verif/aires.js` (`l5` à `l7`, `j` = jeu, `e` = évaluation).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| av5 | 4 rangées de 7 carreaux, tapis de 2,5 m sur 1,6 m, carré et rectangle de même périmètre | rectangle ou carré, surface à couvrir et prix, carreaux et demi-carreaux, retrouver un côté, aire ou périmètre | périmètre calculé à la place de l'aire |
| av6 | carré de 1 dm, nappe de 2,4 m², affiche de 650 cm² | convertir, carreaux posés sur un mur, conversion directe, comparer, choisir l'unité | 3 m² = 30 dm² |
| av7 | 5 cubes, pavé de 24 cubes, escalier, deux solides | pavé, solide en couches, couches décrites, comparer deux solides, compléter un pavé | cubes cachés oubliés |

## Jeu et évaluation
- « Le jardin de Tiki » : cinq jardins à dessiner sur 5 rangées de 6 carreaux, avec une aire et un périmètre donnés. Toute forme exacte est acceptée, d'un seul morceau et sans trou. Le deuxième jardin garde l'aire et change le périmètre ; le troisième garde le périmètre et change l'aire. Après 3 erreurs, une solution peut être affichée.
- Évaluation : 10 questions sur les 7 leçons, la même pour toutes les classes en attendant les lots suivants (`evalTop: 1`).

## Choix
- Conversions : seulement m², dm² et cm² (les autres sont hors programme en 6e), sans tableau de conversion (déconseillé par Éduscol).
- Pas de formule du volume du pavé : elle vient en 5e (av13). On compte les cubes, couche par couche.
- Statuts : formule du rectangle vérifiée sur un exemple, puis admise ; 1 m² = 100 dm² démontrée ; pas de démonstration pour av7 (méthode).
- Dans les solides, aucune colonne n'est cachée : les hauteurs ne montent jamais vers l'avant ni vers la droite. Le nombre de cubes se déduit toujours de la figure.

## Relecture : défauts corrigés
- Rectangle de 6 sur 3 : l'aire et le périmètre donnent le même nombre, donc deux bonnes réponses. Cas exclu.
- Solides de b7 trop petits et répétés : au moins 9 cubes. **Piège** : `_heap` cherche au hasard ; une taille impossible (9 cubes dans 2 × 2 × 2) figeait l'application. Les tailles permises sont dans `HEAPS`, un test les vérifie.
- « Un stade rectangulaire » remplacé par « un terrain ».

## Tableur (Probabilités, pb15)
La formule `=ALEA.ENTRE.BORNES([[1;12]])` du bilan était coupée dans le Cahier en grand texte : elle peut maintenant passer à la ligne après un point (`<wbr>`).

## Contrôles
Réponses recalculées depuis l'énoncé ou la figure (500 tirages par modèle) ; conversions du cours recalculées ; 150 parties du jeu résolues ; tous les écrans vus à 360 × 740 ; énoncés cachés : aucun ; Cahier : 0 défaut.
