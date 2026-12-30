# Probabilités, lot 1 : pb1 à pb3 (6e)

> Build 148, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `probabilites_decoupage.md` (sources ① à ③).

## Fichiers
`2-proba.js` (15 modèles, dessins), `2-course-proba.js` (cours), `2-proba-games.js` et `8-ui-proba-games.js` (jeu), dessins affichés par `8-ui-methods-bars.js` (`pscale` = segment gradué de 0 à 1, `bag` = contenu d'un sac, `wheel` = roue). Écrans : `outils/verif/probabilites.js`.

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| pb1 | dé (7, plus petit que 10), pièce, 9 billes rouges sur 10 | impossible, certain ou une chance sur deux ; lire le segment ; nombre possible ou non ; comparer des évènements | « très rare » pris pour « impossible » |
| pb2 | 3 boules noires sur 10, roue à 8 secteurs, dé | fraction, pourcentage, dé, retrouver un nombre d'objets | diviser les verts par les bleus |
| pb3 | 60 lancers de dé, 10 à 1 000 lancers de pièce | nombre attendu, proportion, écart, pas de mémoire, résultat le plus proche | « le 6 va forcément sortir » |

## Choix
- En 6e, ni « issue », ni « univers », ni « équiprobabilité », ni « fréquence » (un test le vérifie). « Évènement » est employé dans son sens courant.
- « Une probabilité est entre 0 et 1 » : démontré en pb2 quand chaque boule a autant de chances d'être tirée. « La proportion se rapproche de la probabilité » : règle admise, observée sur un exemple. Les tableaux de lancers du cours sont des exemples inventés, réalistes.
- Une lettre rappelle chaque couleur : la couleur seule ne porte jamais l'information.
- Pas d'évaluation propre à la 6e (choix 1) : l'étape est masquée jusqu'au lot 2.
- Jeu « Place l'évènement » (demande du propriétaire) : une situation, trois évènements placés l'un après l'autre sur le même segment ; 9 bien placés pour gagner. Ensuite le segment a moins d'intervalles que de cas : il faut simplifier la fraction. On touche le segment, ou on utilise les flèches.
- Lexique : probabilité et hasard rejoignent le thème Statistiques, renommé « Stats et probas » (un thème de plus faisait déborder l'écran).

## Questions déjà en ligne
- Reclassées : roues, « chances sur » et billes rouges en 6e ; « ne pas rouge » et graines en 5e ; contraire (pluie, perdre) en 4e.
- Les 5 modèles hors programme sont **remplacés à la même place** par des questions au programme, au lieu d'être retirés : les évaluations déjà enregistrées désignent une question par son rang, un retrait les aurait décalées. Nouvelles questions : rouge ou bleue (4e), nombre de « pile » attendu (4e), pièce puis roue, somme de deux roues, deux fois le même numéro (3e, tableau à double entrée).
- Séries de lancers : deux épreuves au plus.
- Fiche de méthode : chaque leçon porte sa classe ; « A et B » et « gain moyen » retirés ; deux lancers au plus.

## Relecture : défauts corrigés
- Nombre attendu avec 20 lancers de pièce : trois réponses seulement.
- Comparer des évènements : la réponse certaine ou impossible revenait trop souvent, elle se devinait.
- pb3, exercice en étapes : le tableau disparaissait à partir de la 2e étape. Chaque question rappelle maintenant ses nombres.
- « 1 000 » coupé en fin de ligne ; égalités coupées ; bilan de pb2 sur deux écrans.
- Anciennes questions : « 0.9 » avec un point ; « 10 sont comptées une seule fois ».

## Contrôles
Chaque réponse est recalculée depuis l'énoncé, le tableau ou la figure (600 tirages par modèle) ; chaque place du jeu est recalculée depuis le texte (2 000 situations) ; toutes les égalités du cours sont recalculées ; tous les écrans vus à 360 × 740.
