# Prompts Gemini : les 4 personnages et leurs 4 évolutions

16 images à produire : 4 personnages × 4 stades. Chaque bloc gris se copie en entier dans Gemini (création d'image).

## Ce qui rend l'évolution désirable
Dans l'application, les stades pas encore atteints sont montrés **en ombre**. La silhouette doit donc déjà faire envie : elle grandit et change nettement à chaque stade.

| Stade | Silhouette | Tenue | Lumière |
|---|---|---|---|
| 1. Apprenti | simple, étroite | tunique unie, sac en toile | aucune |
| 2. Navigateur | un pied en avant, un accessoire | ceinture tressée, petite cape | une perle dorée |
| 3. Héros | large, cape au vent | col, épaulières, bronze et or | une pierre qui brille |
| 4. Demi-dieu | très grande, flotte, couronne | or, nacre, cape d'eau et d'étoiles | yeux, cheveux, étoiles |

Ce qui ne change **jamais** pour un personnage : visage, couleur de peau, coiffure, couleur principale de la tenue.

## Marche à suivre
1. **Commence par le prompt A1.** Refais-le jusqu'à ce que le style te plaise vraiment : il fixe le style des 15 autres.
2. Fais **B1, C1, D1** en **joignant l'image A1** (référence de style).
3. Pour chaque personnage, fais les stades 2, 3 et 4 **dans l'ordre**, en **joignant l'image du stade 1 et celle du stade précédent** (référence du visage).
4. Une conversation Gemini par personnage. Une seule image par message.
5. Enregistre en qualité maximale, avec ces noms : `perso-a-1.png`, `perso-a-2.png`… jusqu'à `perso-d-4.png`.
6. Envoie-les à Claude. Il retire le fond magenta, vérifie, allège les images et les intègre. **Commence par A1 à A4** : on les essaie dans l'application avant de produire les 12 autres.

Le fond magenta est voulu : un vrai fond transparent n'est pas garanti avec Gemini, et cette couleur s'enlève facilement.

## Vérifier chaque image (10 secondes)
- Même visage et même coiffure que le stade 1 ?
- Corps entier, pieds et cape non coupés ?
- Deux mains correctes, cinq doigts ?
- Fond uni, sans ombre au sol ?
- Pas de tatouage, d'arme, de texte ni de ressemblance avec un personnage connu ?
- Regardée de très loin, la silhouette est-elle différente du stade précédent ?

## Phrases de correction (à envoyer à la suite)
- Visage différent : « Garde exactement cette image, mais reprends le visage et la coiffure de l'image du stade 1 jointe. »
- Trop sage : « Garde le même personnage et la même pose. Rends la silhouette plus spectaculaire : cape plus ample, couronne plus grande, contrastes plus forts. »
- Trop chargé : « Garde le même personnage. Simplifie : moins de petits détails, de grandes formes nettes. »
- Fond raté : « Garde exactement le personnage. Remplace tout le fond par un magenta uni #FF00FF, sans ombre ni halo. »
- Image coupée : « Même image, recule le cadrage pour voir le personnage en entier avec une marge. »


---

## Personnage A : la voyageuse aux cheveux longs

### A1 · Apprenti → `perso-a-1.png`
Aucune image à joindre.

```text
Crée une image. Personnage : une jeune femme d'environ 18 ans, membre d'une famille de grands navigateurs dans un monde imaginaire inspiré des îles du Pacifique. Peau brun doré, visage ovale, grands yeux bruns, sourire franc et confiant, longs cheveux noirs et lisses jusqu'au milieu du dos. Personnalité : curieuse et vive.

Stade : APPRENTI (stade 1 sur 4). Le tout début de l'aventure : attachant, simple, plein d'envie. Il doit donner envie de le voir grandir.
Posture : debout, détendue, une main tenant la bretelle de son sac, regard vers le spectateur. Silhouette simple et étroite.
Tenue : tunique toute simple turquoise lagon en tissu uni et léger, pantalon court en toile beige, ceinture de corde, petit sac en toile, pieds nus. Aucun bijou, aucune dorure, aucun effet magique.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### A2 · Navigateur → `perso-a-2.png`
Joindre : `perso-a-1.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau brun doré, visage ovale, grands yeux bruns, sourire franc et confiant, longs cheveux noirs et lisses jusqu'au milieu du dos.

Stade : NAVIGATEUR (stade 2 sur 4).
Ce qui change : il est temps de prendre la mer. Posture plus droite, un pied légèrement en avant, regard vers l'horizon.
Tenue : la même tunique turquoise lagon, plus soignée, avec une large ceinture tressée, une courte cape de voyage en toile claire sur une épaule, des bracelets de corde et des sandales. Accessoire : une pagaie en bois clair.
Effet : aucun effet magique. Une seule petite touche dorée, une perle à la ceinture.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### A3 · Héros → `perso-a-3.png`
Joindre : `perso-a-1.png` et `perso-a-2.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau brun doré, visage ovale, grands yeux bruns, sourire franc et confiant, longs cheveux noirs et lisses jusqu'au milieu du dos.

Stade : HÉROS (stade 3 sur 4).
Ce qui change : la silhouette devient nettement plus large et plus imposante. Posture héroïque, poings sur les hanches, torse ouvert, sourire assuré, cape soulevée par le vent.
Tenue : une tenue de héros riche dans les mêmes tons turquoise lagon, rehaussée de bronze et d'or : grand col ouvragé en bois et nacre, épaulières en bois sculpté en forme de vagues, longue cape qui flotte sur le côté, ceinture large avec une pierre lumineuse.
Effet : la pierre de la ceinture brille, et quelques lignes de lumière courent sur les bords de la cape. Les motifs sont géométriques et simples : vagues, triangles, étoiles.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### A4 · Demi-dieu → `perso-a-4.png`
Joindre : `perso-a-1.png` et `perso-a-3.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau brun doré, visage ovale, grands yeux bruns, sourire franc et confiant, longs cheveux noirs et lisses jusqu'au milieu du dos.

Stade : DEMI-DIEU (stade 4 sur 4).
Ce qui change : c'est la récompense ultime, elle doit couper le souffle. Le personnage flotte légèrement au-dessus du sol, bras un peu écartés, paumes ouvertes, visage serein et puissant.
Tenue : une tenue de lumière turquoise lagon et or, une couronne en forme de soleil et de vagues, une immense cape qui se transforme vers le bas en vague d'eau et en ciel étoilé, des bijoux d'or et de nacre.
Effet : yeux légèrement lumineux, mèches de cheveux aux pointes dorées, cinq petites étoiles bien nettes en arc autour de la tête. Tous les effets ont des bords nets et restent tout près du personnage : pas de brume, pas de lueur diffuse sur le fond (l'application ajoutera elle-même l'aura).

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

---

## Personnage B : le voyageur au chignon

### B1 · Apprenti → `perso-b-1.png`
Joindre : `perso-a-1.png` (style).

```text
Crée une image. L'image jointe sert UNIQUEMENT de référence de style, de proportions, de lumière et de cadrage. Crée une personne différente.

Personnage : un jeune homme d'environ 18 ans, membre d'une famille de grands navigateurs dans un monde imaginaire inspiré des îles du Pacifique. Peau brune, visage fin, sourcils marqués, regard calme, cheveux brun foncé attachés en chignon haut, sans barbe. Personnalité : calme et observateur.

Stade : APPRENTI (stade 1 sur 4). Le tout début de l'aventure : attachant, simple, plein d'envie. Il doit donner envie de le voir grandir.
Posture : debout, détendue, une main tenant la bretelle de son sac, regard vers le spectateur. Silhouette simple et étroite.
Tenue : tunique toute simple vert profond comme la forêt en tissu uni et léger, pantalon court en toile beige, ceinture de corde, petit sac en toile, pieds nus. Aucun bijou, aucune dorure, aucun effet magique.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### B2 · Navigateur → `perso-b-2.png`
Joindre : `perso-b-1.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 18 ans, peau brune, visage fin, sourcils marqués, regard calme, cheveux brun foncé attachés en chignon haut, sans barbe.

Stade : NAVIGATEUR (stade 2 sur 4).
Ce qui change : il est temps de prendre la mer. Posture plus droite, un pied légèrement en avant, regard vers l'horizon.
Tenue : la même tunique vert profond comme la forêt, plus soignée, avec une large ceinture tressée, une courte cape de voyage en toile claire sur une épaule, des bracelets de corde et des sandales. Accessoire : une longue-vue en bois et corde.
Effet : aucun effet magique. Une seule petite touche dorée, une perle à la ceinture.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### B3 · Héros → `perso-b-3.png`
Joindre : `perso-b-1.png` et `perso-b-2.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 18 ans, peau brune, visage fin, sourcils marqués, regard calme, cheveux brun foncé attachés en chignon haut, sans barbe.

Stade : HÉROS (stade 3 sur 4).
Ce qui change : la silhouette devient nettement plus large et plus imposante. Posture héroïque, poings sur les hanches, torse ouvert, sourire assuré, cape soulevée par le vent.
Tenue : une tenue de héros riche dans les mêmes tons vert profond comme la forêt, rehaussée de bronze et d'or : grand col ouvragé en bois et nacre, épaulières en bois sculpté en forme de vagues, longue cape qui flotte sur le côté, ceinture large avec une pierre lumineuse.
Effet : la pierre de la ceinture brille, et quelques lignes de lumière courent sur les bords de la cape. Les motifs sont géométriques et simples : vagues, triangles, étoiles.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### B4 · Demi-dieu → `perso-b-4.png`
Joindre : `perso-b-1.png` et `perso-b-3.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 18 ans, peau brune, visage fin, sourcils marqués, regard calme, cheveux brun foncé attachés en chignon haut, sans barbe.

Stade : DEMI-DIEU (stade 4 sur 4).
Ce qui change : c'est la récompense ultime, elle doit couper le souffle. Le personnage flotte légèrement au-dessus du sol, bras un peu écartés, paumes ouvertes, visage serein et puissant.
Tenue : une tenue de lumière vert profond comme la forêt et or, une couronne en forme de soleil et de vagues, une immense cape qui se transforme vers le bas en vague d'eau et en ciel étoilé, des bijoux d'or et de nacre.
Effet : yeux légèrement lumineux, mèches de cheveux aux pointes dorées, cinq petites étoiles bien nettes en arc autour de la tête. Tous les effets ont des bords nets et restent tout près du personnage : pas de brume, pas de lueur diffuse sur le fond (l'application ajoutera elle-même l'aura).

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

---

## Personnage C : la voyageuse aux boucles

### C1 · Apprenti → `perso-c-1.png`
Joindre : `perso-a-1.png` (style).

```text
Crée une image. L'image jointe sert UNIQUEMENT de référence de style, de proportions, de lumière et de cadrage. Crée une personne différente.

Personnage : une jeune femme d'environ 18 ans, membre d'une famille de grands navigateurs dans un monde imaginaire inspiré des îles du Pacifique. Peau claire dorée par le soleil, quelques taches de rousseur, yeux noisette, sourire malicieux, cheveux châtain foncé très bouclés et volumineux coupés aux épaules. Personnalité : malicieuse et énergique.

Stade : APPRENTI (stade 1 sur 4). Le tout début de l'aventure : attachant, simple, plein d'envie. Il doit donner envie de le voir grandir.
Posture : debout, détendue, une main tenant la bretelle de son sac, regard vers le spectateur. Silhouette simple et étroite.
Tenue : tunique toute simple orange mangue en tissu uni et léger, pantalon court en toile beige, ceinture de corde, petit sac en toile, pieds nus. Aucun bijou, aucune dorure, aucun effet magique.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### C2 · Navigateur → `perso-c-2.png`
Joindre : `perso-c-1.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau claire dorée par le soleil, quelques taches de rousseur, yeux noisette, sourire malicieux, cheveux châtain foncé très bouclés et volumineux coupés aux épaules.

Stade : NAVIGATEUR (stade 2 sur 4).
Ce qui change : il est temps de prendre la mer. Posture plus droite, un pied légèrement en avant, regard vers l'horizon.
Tenue : la même tunique orange mangue, plus soignée, avec une large ceinture tressée, une courte cape de voyage en toile claire sur une épaule, des bracelets de corde et des sandales. Accessoire : une carte des étoiles roulée.
Effet : aucun effet magique. Une seule petite touche dorée, une perle à la ceinture.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### C3 · Héros → `perso-c-3.png`
Joindre : `perso-c-1.png` et `perso-c-2.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau claire dorée par le soleil, quelques taches de rousseur, yeux noisette, sourire malicieux, cheveux châtain foncé très bouclés et volumineux coupés aux épaules.

Stade : HÉROS (stade 3 sur 4).
Ce qui change : la silhouette devient nettement plus large et plus imposante. Posture héroïque, poings sur les hanches, torse ouvert, sourire assuré, cape soulevée par le vent.
Tenue : une tenue de héros riche dans les mêmes tons orange mangue, rehaussée de bronze et d'or : grand col ouvragé en bois et nacre, épaulières en bois sculpté en forme de vagues, longue cape qui flotte sur le côté, ceinture large avec une pierre lumineuse.
Effet : la pierre de la ceinture brille, et quelques lignes de lumière courent sur les bords de la cape. Les motifs sont géométriques et simples : vagues, triangles, étoiles.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### C4 · Demi-dieu → `perso-c-4.png`
Joindre : `perso-c-1.png` et `perso-c-3.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : une jeune femme d'environ 18 ans, peau claire dorée par le soleil, quelques taches de rousseur, yeux noisette, sourire malicieux, cheveux châtain foncé très bouclés et volumineux coupés aux épaules.

Stade : DEMI-DIEU (stade 4 sur 4).
Ce qui change : c'est la récompense ultime, elle doit couper le souffle. Le personnage flotte légèrement au-dessus du sol, bras un peu écartés, paumes ouvertes, visage serein et puissant.
Tenue : une tenue de lumière orange mangue et or, une couronne en forme de soleil et de vagues, une immense cape qui se transforme vers le bas en vague d'eau et en ciel étoilé, des bijoux d'or et de nacre.
Effet : yeux légèrement lumineux, mèches de cheveux aux pointes dorées, cinq petites étoiles bien nettes en arc autour de la tête. Tous les effets ont des bords nets et restent tout près du personnage : pas de brume, pas de lueur diffuse sur le fond (l'application ajoutera elle-même l'aura).

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

---

## Personnage D : le voyageur à la barbe

### D1 · Apprenti → `perso-d-1.png`
Joindre : `perso-a-1.png` (style).

```text
Crée une image. L'image jointe sert UNIQUEMENT de référence de style, de proportions, de lumière et de cadrage. Crée une personne différente.

Personnage : un jeune homme d'environ 22 ans, membre d'une famille de grands navigateurs dans un monde imaginaire inspiré des îles du Pacifique. Peau brun foncé, carrure solide, visage rond et chaleureux, yeux noirs rieurs, cheveux noirs courts et crépus, courte barbe noire bien taillée. Personnalité : solide et bienveillant.

Stade : APPRENTI (stade 1 sur 4). Le tout début de l'aventure : attachant, simple, plein d'envie. Il doit donner envie de le voir grandir.
Posture : debout, détendue, une main tenant la bretelle de son sac, regard vers le spectateur. Silhouette simple et étroite.
Tenue : tunique toute simple bleu nuit en tissu uni et léger, pantalon court en toile beige, ceinture de corde, petit sac en toile, pieds nus. Aucun bijou, aucune dorure, aucun effet magique.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### D2 · Navigateur → `perso-d-2.png`
Joindre : `perso-d-1.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 22 ans, peau brun foncé, carrure solide, visage rond et chaleureux, yeux noirs rieurs, cheveux noirs courts et crépus, courte barbe noire bien taillée.

Stade : NAVIGATEUR (stade 2 sur 4).
Ce qui change : il est temps de prendre la mer. Posture plus droite, un pied légèrement en avant, regard vers l'horizon.
Tenue : la même tunique bleu nuit, plus soignée, avec une large ceinture tressée, une courte cape de voyage en toile claire sur une épaule, des bracelets de corde et des sandales. Accessoire : une corde de marin enroulée sur l'épaule.
Effet : aucun effet magique. Une seule petite touche dorée, une perle à la ceinture.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### D3 · Héros → `perso-d-3.png`
Joindre : `perso-d-1.png` et `perso-d-2.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 22 ans, peau brun foncé, carrure solide, visage rond et chaleureux, yeux noirs rieurs, cheveux noirs courts et crépus, courte barbe noire bien taillée.

Stade : HÉROS (stade 3 sur 4).
Ce qui change : la silhouette devient nettement plus large et plus imposante. Posture héroïque, poings sur les hanches, torse ouvert, sourire assuré, cape soulevée par le vent.
Tenue : une tenue de héros riche dans les mêmes tons bleu nuit, rehaussée de bronze et d'or : grand col ouvragé en bois et nacre, épaulières en bois sculpté en forme de vagues, longue cape qui flotte sur le côté, ceinture large avec une pierre lumineuse.
Effet : la pierre de la ceinture brille, et quelques lignes de lumière courent sur les bords de la cape. Les motifs sont géométriques et simples : vagues, triangles, étoiles.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

### D4 · Demi-dieu → `perso-d-4.png`
Joindre : `perso-d-1.png` et `perso-d-3.png`.

```text
Crée une nouvelle image du MÊME personnage que sur l'image jointe, à un stade plus avancé de son aventure. Garde exactement le même visage, le même âge, la même couleur de peau, la même coiffure et le même style de dessin. Rappel : un jeune homme d'environ 22 ans, peau brun foncé, carrure solide, visage rond et chaleureux, yeux noirs rieurs, cheveux noirs courts et crépus, courte barbe noire bien taillée.

Stade : DEMI-DIEU (stade 4 sur 4).
Ce qui change : c'est la récompense ultime, elle doit couper le souffle. Le personnage flotte légèrement au-dessus du sol, bras un peu écartés, paumes ouvertes, visage serein et puissant.
Tenue : une tenue de lumière bleu nuit et or, une couronne en forme de soleil et de vagues, une immense cape qui se transforme vers le bas en vague d'eau et en ciel étoilé, des bijoux d'or et de nacre.
Effet : yeux légèrement lumineux, mèches de cheveux aux pointes dorées, cinq petites étoiles bien nettes en arc autour de la tête. Tous les effets ont des bords nets et restent tout près du personnage : pas de brume, pas de lueur diffuse sur le fond (l'application ajoutera elle-même l'aura).

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies et lisibles, tête légèrement agrandie (corps d'environ 4 têtes et demie), couleurs vives, lumière chaude venant d'en haut à gauche, matières soignées (tissu, bois, corde).

Cadrage : format portrait 2:3, un seul personnage, en entier de la tête aux pieds, de face légèrement tourné de trois quarts, centré, une petite marge tout autour. Le dessin doit rester lisible réduit à la taille d'un pouce : grandes formes, peu de détails minuscules.
Fond : une seule couleur unie magenta pur (#FF00FF), sans décor, sans sol, sans ombre portée, sans halo. Aucun magenta ni rose vif sur le personnage.
Respecter : personnage original, qui ne ressemble à aucun personnage de film ou de jeu existant ; tenue couvrante, adaptée à des collégiens ; peau sans tatouage ; aucun symbole religieux, aucune divinité réelle ; aucune arme ; aucun texte.
```

---

## Décor de l'accueil (jour et nuit)

Deux images, avec la **même composition** : `ile-jour.png` puis `ile-nuit.png`. Elles remplacent le dessin actuel, sans rien changer d'autre dans l'application. À faire de préférence après A1, en joignant A1 comme référence de style.

Ce qui compte pour l'application :
- le personnage et son ombre sont posés **par l'application** : le décor doit être vide ;
- le bas de l'image est caché par une carte, le haut porte le titre à gauche et le bouton des réglages à droite ;
- sur un petit téléphone, seul le bas de l'image reste visible.

### Jour → `ile-jour.png`

```text
Crée une image de décor de jeu mobile, format portrait 4:5, sans aucun personnage ni animal.
Scène : une plage de sable clair sur une petite île imaginaire du Pacifique, en plein jour. Mer turquoise calme, une montagne volcanique verte et bleutée au loin, quelques petits nuages ronds, un cocotier penché tout à gauche.

Composition, à respecter exactement :
- quart du bas : sable lisse et vide, vu légèrement de dessus, sur toute la largeur. Un personnage y sera posé ensuite, un peu à gauche du centre, et un autre à droite ;
- milieu : la mer et la montagne, peu détaillées et un peu floues, pour qu'un personnage coloré se détache bien devant ;
- quart du haut : ciel bleu clair, simple et uni, sans nuage dans le coin en haut à gauche ;
- le cocotier reste dans le quart gauche et ne dépasse pas les deux tiers de la hauteur.

Style : illustration de jeu mobile moderne et haut de gamme, rendu 3D stylisé et doux, formes arrondies, couleurs vives, lumière chaude venant d'en haut à gauche. Même style que l'image jointe.
Respecter : aucun texte, aucun cadre, aucun bâtiment, aucune statue, aucun symbole religieux, aucune ressemblance avec un film ou un jeu existant.
```

### Nuit → `ile-nuit.png`

Joindre : `ile-jour.png`.

```text
Reprends exactement l'image jointe : même plage, même cadrage, même cocotier, même montagne, aux mêmes endroits. Change seulement le moment : c'est la nuit.
Ciel bleu nuit avec des étoiles nettes et une lune claire en haut à droite, mer sombre avec un léger reflet de lune, sable encore bien visible, un peu éclairé par la lune. Le quart du haut reste sombre et simple : un titre blanc sera posé dessus.
Aucun personnage, aucun animal, aucun texte, aucun cadre.
```
