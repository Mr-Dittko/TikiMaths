# Longueurs, aires et volumes, lot 4 : av13 à av16 (5e), évaluation de 5e

> Build 157, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `aires_volumes_decoupage.md`. Suite : lot 5 (av17 à av20, 4e).

## Fichiers
`2-aire5b.js` (20 modèles et solides en perspective), `2-course-aire5b.js` (cours). Écrans : `outils/verif/aires.js` (`l13` à `l16`, `e` = évaluations).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| av13 | couches de cubes, colis, dalle de béton | volume lu sur la figure, prix en étapes, choisir le calcul, dimension manquante, cube ou rangement de petits cubes | dimensions additionnées |
| av14 | cube de 1 dm, aquarium, piscine | conversions, seaux en étapes, comparer 4 contenances, unité plausible, nombre de verres | 1 m³ pris pour 100 L |
| av15 | tente, bac à base hexagonale | volume lu sur la figure, rampe ou abreuvoir en étapes, choisir le calcul, aire de la base ou hauteur manquante, base en L ou hangar | face posée au sol prise pour base |
| av16 | boîte de conserve, récupérateur d'eau | volume arrondi, étapes, valeur exacte, choisir le calcul, demi-cylindre sur un pavé ou citerne en litres | diamètre pris pour le rayon |

## Évaluation
5e : 10 questions sur av8 à av16. Les classes de 4e et de 3e ont celle de 5e en attendant (`evalTop: 2`) ; la 6e garde la sienne (`evalByGrade[1]`).

## Figures
`AireKit.poly3` dessine tout solide convexe en perspective cavalière à partir de ses sommets et de ses faces : contour, arêtes cachées en pointillés, faces teintées, mesures placées par `lay`. `box`, `tent` et `barn` l'utilisent ; `step` (base en L), `cyl` et `tunnel` ont leur propre tracé.

## Choix
- Statuts : pavé droit vérifié sur un exemple, puis admis ; 1 m³ = 1 000 L démontré ; prisme et cylindre illustrés, puis admis.
- « Hauteur du prisme » = distance entre les deux bases, même quand le prisme est couché.
- Source : brevet Asie, juin 2026 (4,5 cm × 4 cm × 10 cm).

## Relecture : défauts corrigés
- Avec un rayon de 2, « 2 × π × r × h » donne le même volume que « π × r² × h » : ce rayon est exclu de d16.
- Choix du type « 21,818182 dm » dans d13 : supprimés.
- Hangars : les tirages ne convenaient presque jamais, puis un toit trop plat rendait la figure confuse ; dimensions revues.
- Lexique : « côé de l'angle droit » proposait « pavé droit » ; une expression presque entière passe maintenant avant un seul mot commun.
- Calculs coupés en fin de ligne (« π / × 5 », « ≈ / 314,16 ») : liés dans tout le chapitre.
- Contextes peu crédibles (jardinière de 6 m) : remplacés.

## Contrôles
Réponses recalculées depuis l'énoncé ou la figure ; proportions des pavés mesurées sur le tracé ; conversions du cours vérifiées ; aucun texte sur un trait ; tous les écrans vus à 360 × 740 ; énoncés cachés, Cahier et lexique vérifiés.
