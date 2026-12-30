# Longueurs, aires et volumes, lot 5 : av17 à av20 (4e), jeu, évaluation de 4e

> Build 158, 30/12/2026. Écrit et relu par Claude, sans Gemini. Découpage : `aires_volumes_decoupage.md`. Suite : lot 6 (av21 à av25, 3e, fiche mémo), le dernier.

## Fichiers
`2-aire4.js` (20 modèles et figures), `2-course-aire4.js` (cours), suite de `2-aire-games.js` (`FillGames`) et de `8-ui-aire-games.js` (jeu), `CONFIG.AIRE_GAMES.FILL_MS`. Écrans : `outils/verif/aires.js` (`l17` à `l20`, `f` = jeu).

## Leçons
| Leçon | Exemples du cours | Modèles | Piège |
|---|---|---|---|
| av17 | pyramide du Louvre, flacon à base triangulaire | volume lu sur la figure, masse ou prix en étapes, choisir le calcul, hauteur ou base manquante, lien avec le prisme | division par 3 oubliée |
| av18 | cornet, cône dont on connaît la génératrice | volume arrondi, étapes, valeur exacte, choisir le calcul, hauteur par Pythagore ou lien avec le cylindre | génératrice prise pour la hauteur |
| av19 | affiche, plan au 1/50 | figure agrandie, étapes, facteur (aire ou périmètre), retour en arrière, plan | aire multipliée par k |
| av20 | maquette de piscine, cône rempli à mi-hauteur | solide agrandi, étapes, facteur (volume, aire ou hauteur), retour en arrière, maquette ou verre conique | volume multiplié par k |

## Jeu « Combien de fois ? »
Six réussites : cône et cylindre, cubes, rayon multiplié, pyramide et pavé, cône et cylindre plus haut, cylindre agrandi. On prévoit le nombre parmi quatre, puis le grand récipient se remplit pas à pas (directement plein si le téléphone demande moins d'animations). Une erreur redonne de nouveaux récipients du même type.

## Choix
- Texte en vigueur en 4e : BO 2020 ; citations ⑭ et ⑮ du découpage.
- Statuts : pyramide vérifiée sur un cube découpé en trois, puis admise ; cône admis (l'expérience ne démontre pas) ; aires × k² démontré pour le rectangle, volumes × k³ pour le pavé droit, admis ailleurs.
- La génératrice est donnée en trop dans plusieurs figures : il faut choisir la bonne mesure.
- Brevets cités : Amérique du Sud, novembre 2026 (Louvre) ; Centres étrangers, juin 2024 (cône à mi-hauteur).
- La 3e a l'évaluation de 4e en attendant le lot 6 (`evalTop: 3`).

## Relecture : défauts corrigés
- Pyramides : la hauteur ne tenait pas dans la figure pour beaucoup de tirages ; dimensions choisies pour qu'elle soit lisible.
- Solides agrandis : la mesure écrite dessous se lisait comme une largeur ; « hauteur » est maintenant écrit.
- Phrases bancales (« On agrandit une figure. L'aire d'une photo… ») et mauvais choix « 1 » absurde : remplacés.
- Jeu : la légende touchait le bas du cylindre ; les récipients vides avaient un trait en trop.
- av20 : une page et un exercice dépassaient de l'écran ; un calcul du bilan était coupé dans le Cahier avec le texte agrandi.
- Verre conique : « contient 256 mL » était ambigu (il n'est rempli qu'en partie), remplacé par « peut contenir ». « L'aire de ses faces » d'une statue devient « l'aire de sa surface ».

## Contrôles
Réponses recalculées depuis l'énoncé ou la figure ; triangles rayon, hauteur, génératrice vérifiés ; racines carrées ajoutées au contrôle des égalités ; 300 parties du jeu recalculées ; rapport des figures agrandies mesuré sur le tracé ; tous les écrans vus à 360 × 740 ; énoncés cachés, Cahier et lexique vérifiés.
