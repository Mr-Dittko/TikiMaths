/* ===== 2 · DATA COURS « LONGUEURS, AIRES ET VOLUMES » : 5e, av13 à av16 (volumes). Suite de 2-course-aire5.js. Notes : docs/contenu/aires_volumes_lot4.md ===== */
{ const K = AireKit;
CHAPTERS.aire.programme = 'Niveau 6e : convertir des longueurs et des aires, calculer des périmètres, l’aire d’un carré et d’un rectangle, déterminer un volume en comptant des cubes (programme de cycle 3, 2025). Niveau 5e : aires du triangle, du parallélogramme, du disque et d’une figure composée, volumes du pavé droit, du prisme droit et du cylindre, conversions (programme de cycle 4, 2026).';
const L5 = [
AireLesson('av13', '5e', 'Le volume du pavé droit', 'couche par couche', {
  aim: 'Tu sauras calculer le volume d’un pavé droit ou d’un cube.',
  recall: [['Un solide est formé de 3 couches de 12 cubes de 1 cm³. Quel est son volume ?', ['36 cm³', '15 cm³', '4 cm³', '33 cm³'], '3 couches de 12 cubes : 3 × 12 = 36'], ['Quelle est l’aire d’un rectangle de 8 cm sur 5 cm ?', ['40 cm²', '26 cm²', '13 cm²', '20 cm²'], '8 × 5 = 40']],
  see: [['Couche par couche', 'Ce pavé droit mesure 6 cm sur 4 cm sur 3 cm.<br>Une couche contient 4 rangées de 6 cubes de 1 cm³ :<br>6 × 4 = 24<br>Il y a 3 couches :<br>24 × 3 = 72<br>Son volume est 72 cm³.', K.solid([K.block(6, 4, 3)], { bh: 104 })],
    ['Les formules', 'Pavé droit de longueur L, de largeur l et de hauteur h :<br>V = L × l × h<br>Ici :<br>7 × 5 × 4 = 140<br>Son volume est 140 cm³.<br>Cube d’arête c :<br>V = c × c × c<br>On écrit aussi : V = c³.', K.box(7, 5, 4, 'cm', { bh: 84 })]],
  walk: [['Un colis', 'Un colis est un pavé droit de 40 cm sur 25 cm sur 20 cm. Quel est son volume ?', ['Les trois longueurs sont en centimètres. Le volume sera en centimètres cubes.', 'Je multiplie les trois dimensions :<br>40 × 25 × 20 = 20 000', 'Le volume du colis est 20 000 cm³.']],
    ['Une dalle de béton', 'Une dalle mesure 5 m sur 4 m. Son épaisseur est 12 cm. Quel est son volume ?', ['Les unités sont différentes. J’écris tout en mètres :<br>12 cm = 0,12 m', 'Je multiplie les trois dimensions :<br>5 × 4 × 0,12 = 2,4', 'Le volume de la dalle est 2,4 m³.']]],
  kinds: ['a13', 'b13'], more: ['c13', 'd13', 'e13'], write: [true, false],
  proof: [['Quelle face poser au sol ?', 'Ce pavé droit mesure 5 cm sur 3 cm sur 2 cm.<br>Je compte 2 couches de 15 cubes :<br>15 × 2 = 30<br>Si je le pose sur sa plus petite face, je compte 5 couches de 6 cubes :<br>6 × 5 = 30<br>Le volume ne dépend pas de la face choisie.<br><em>Formule vérifiée sur un exemple, puis admise pour toutes les dimensions.</em>', K.solid([K.block(5, 3, 2)], { bh: 84 })]],
  trap: [['Une boîte mesure 6 cm sur 5 cm sur 2 cm. Hugo calcule :<br>6 + 5 + 2 = 13<br>C’est faux : une somme de longueurs est une longueur, pas un volume.<br>Pour un volume, je multiplie :<br>6 × 5 × 2 = 60<br>Le volume de la boîte est 60 cm³.', K.box(6, 5, 2, 'cm', { bh: 72 })]],
  cloze: [['Le volume d’un pavé droit est le {{a}} de ses trois dimensions.', 'produit', ['total', 'double', 'quotient'], 'Ex. : 5 × 4 × 2 = 40'],
    ['Un cube de 3 cm d’arête a un volume de 27 {{a}}.', 'cm³', ['cm²', 'cm', 'm³'], 'Ex. : 3 × 3 × 3 = 27']],
  note: ['le volume du pavé droit', ['<strong>Titre :</strong> Le volume du pavé droit.', 'Pavé droit :<br>V = [[L × l × h]]', 'Cube d’arête c :<br>V = c × c × c = [[c³]]', 'Les trois longueurs sont dans la même [[unité]].', 'Ex. : 8 cm sur 5 cm sur 3 cm.<br>8 × 5 × 3 = 120', 'Son volume est 120 cm³.']],
  check: [['Un pavé droit mesure 4,5 cm sur 4 cm sur 10 cm. Quel est son volume ?<br><em>(D’après le brevet, Asie, juin 2026)</em>', ['180 cm³', '18,5 cm³', '18 cm³', '360 cm³'], '4,5 × 4 = 18, puis 18 × 10 = 180'],
    ['Quel est le volume d’un cube de 4 cm d’arête ?', ['64 cm³', '12 cm³', '16 cm³', '96 cm³'], '4 × 4 × 4 = 64'],
    ['Quels pavés droits ont un volume de 24 cm³ ?', ['4 cm sur 3 cm sur 2 cm', '6 cm sur 2 cm sur 2 cm', '8 cm sur 8 cm sur 8 cm', '10 cm sur 8 cm sur 6 cm'], '4 × 3 × 2 = 24 et 6 × 2 × 2 = 24. Pour les deux autres, c’est la somme des longueurs qui donne 24.', [0, 1]]]
}),
AireLesson('av14', '5e', 'Litres et mètres cubes', 'du volume à la contenance', {
  aim: 'Tu sauras passer des centimètres cubes aux litres, et des mètres cubes aux litres.',
  recall: [['Un cube a une arête de 10 cm. Quel est son volume ?', ['1 000 cm³', '30 cm³', '100 cm³', '600 cm³'], '10 × 10 × 10 = 1 000'], ['Combien vaut 3 500 ÷ 1 000 ?', ['3,5', '35', '0,35', '350'], 'Le nombre devient 1 000 fois plus petit : 3 500 ÷ 1 000 = 3,5']],
  see: [['Le litre', 'La <strong>contenance</strong> d’un récipient est le volume de liquide qu’il peut contenir.<br>Un cube de 1 dm d’arête contient 1 litre :<br>1 L = 1 dm³<br>Son arête mesure 10 cm. Il contient donc 1 000 cubes de 1 cm³ :<br>1 L = 1 000 cm³', K.box(10, 10, 10, 'cm', { bh: 84 })],
    ['Les autres unités', 'Les préfixes ont le même sens que pour les longueurs :<br>1 L = 10 dL<br>1 L = 100 cL<br>1 L = 1 000 mL<br>Dans 1 L, il y a 1 000 mL et 1 000 cm³, donc :<br>1 mL = 1 cm³<br>Pour les grands volumes :<br>1 m³ = 1 000 L']],
  walk: [['Un aquarium', 'Un aquarium mesure 80 cm sur 30 cm sur 40 cm. Quelle est sa contenance, en litres ?', ['Je calcule son volume, en cm³ :<br>80 × 30 × 40 = 96 000', 'La relation est :<br>1 L = 1 000 cm³', 'Le litre est plus grand que le centimètre cube. Je divise :<br>96 000 ÷ 1 000 = 96<br>L’aquarium contient 96 L.']],
    ['Une piscine', 'Une piscine est un pavé droit de 8 m sur 4 m. L’eau a une profondeur de 1,5 m. Combien de litres d’eau contient-elle ?', ['Je calcule le volume d’eau, en m³ :<br>8 × 4 × 1,5 = 48', 'Dans 1 m³, il y a 1 000 L. Je multiplie :<br>48 × 1 000 = 48 000', 'La piscine contient 48 000 L d’eau.']]],
  kinds: ['a14', 'b14'], more: ['c14', 'd14', 'e14'], write: [true, false],
  proof: [['Pourquoi 1 m³ = 1 000 L ?', 'Voici un cube de 1 m d’arête :<br>1 m = 10 dm<br>Au fond, je pose 10 rangées de 10 cubes de 1 dm³ :<br>10 × 10 = 100<br>Il faut 10 couches pour remplir le cube :<br>100 × 10 = 1 000<br>1 m³ = 1 000 dm³, et 1 dm³ = 1 L.<br><em>Propriété démontrée.</em>', K.box(10, 10, 10, 'dm', { bh: 88 })]],
  trap: [['Une citerne contient 3 m³ d’eau. Karim calcule :<br>3 × 100 = 300<br>C’est faux : 1 m = 100 cm est une relation entre des longueurs.<br>Pour les volumes :<br>1 m³ = 1 000 L<br>3 × 1 000 = 3 000<br>La citerne contient 3 000 L.']],
  cloze: [['Un litre est le volume d’un cube de 1 {{a}} d’arête.', 'dm', ['cm', 'm', 'mm'], 'Ex. : c’est la contenance d’un carton de lait.'],
    ['Dans 1 m³, il y a {{a}} litres.', '1 000', ['10', '100', '10 000'], 'Ex. : une piscine de 50 m³ contient 50 000 L.']],
  note: ['litres et mètres cubes', ['<strong>Titre :</strong> Litres et mètres cubes.', '1 L = [[1 dm³]]', '1 L = 1 000 mL', '1 mL = [[1 cm³]]', '1 m³ = [[1 000 L]]', 'Ex. : un bidon de 5 000 cm³.<br>5 000 ÷ 1 000 = 5<br>Il contient 5 L.']],
  check: [['Écris 2,5 L en cm³.', ['2 500 cm³', '250 cm³', '25 cm³', '25 000 cm³'], '1 L = 1 000 cm³. Je multiplie : 2,5 × 1 000 = 2 500'],
    ['Un bassin a un volume de 0,6 m³. Quelle est sa contenance ?', ['600 L', '60 L', '6 000 L', '6 L'], '1 m³ = 1 000 L. Je multiplie : 0,6 × 1 000 = 600'],
    ['Quelles contenances sont égales à 0,5 L ?', ['500 mL', '50 cL', '5 dm³', '50 cm³'], '1 L = 1 000 mL, et 1 L = 100 cL. Mais 5 dm³ = 5 L, et 50 cm³ = 50 mL.', [0, 1]]]
}),
AireLesson('av15', '5e', 'Le volume d’un prisme droit', 'aire de la base × hauteur', {
  aim: 'Tu sauras reconnaître la base d’un prisme droit, puis calculer son volume.',
  recall: [['Un triangle a une base de 6 cm et une hauteur de 4 cm. Quelle est son aire ?', ['12 cm²', '24 cm²', '10 cm²', '20 cm²'], '6 × 4 ÷ 2 = 12'], ['Un pavé droit mesure 5 cm sur 4 cm sur 3 cm. Quel est son volume ?', ['60 cm³', '12 cm³', '23 cm³', '94 cm³'], '5 × 4 × 3 = 60']],
  see: [['Reconnaître les bases', 'Un <strong>prisme droit</strong> a deux faces parallèles et superposables : ce sont ses <strong>bases</strong>.<br>Toutes les autres faces sont des rectangles.<br>La <strong>hauteur du prisme</strong> est la distance entre les deux bases.<br>Ici, les bases sont les deux triangles, même si le prisme est couché.', K.tent(6, 3, 5, 9, 'cm', { bare: true, bh: 88, alt: 'Prisme droit couché. Ses bases sont des triangles.' })],
    ['La formule', 'Volume d’un prisme droit :<br>V = aire de la base × hauteur du prisme<br>Aire du triangle :<br>8 × 6 ÷ 2 = 24<br>Hauteur du prisme : 11 cm.<br>24 × 11 = 264<br>Son volume est 264 cm³.', K.tent(8, 0, 6, 11, 'cm', { bh: 96 })]],
  walk: [['Une tente de fête', 'Cette tente est un prisme droit. Quel est son volume ?', ['Les bases sont les triangles, à l’avant et à l’arrière :<br>4 × 2 ÷ 2 = 4', 'La hauteur du prisme est la longueur de la tente, 5 m :<br>4 × 5 = 20', 'Le volume de la tente est 20 m³.'], K.tent(4, 2, 2, 5, 'm', { bh: 112 })],
    ['Un bac à compost', 'Un bac est un prisme droit. Sa base est un hexagone d’aire 0,8 m². Sa hauteur est 50 cm. Quel est son volume ?', ['L’aire est en m². J’écris la hauteur en mètres :<br>50 cm = 0,5 m', 'L’aire de la base est connue. Je multiplie :<br>0,8 × 0,5 = 0,4', 'Le volume du bac est 0,4 m³. Sa contenance est 400 L.']]],
  kinds: ['a15', 'b15'], more: ['c15', 'd15', 'e15'], write: [true, false],
  proof: [['La moitié d’un pavé', 'Je coupe un pavé droit de 6 cm sur 5 cm sur 4 cm le long d’une diagonale. J’obtiens deux prismes de même volume :<br>6 × 4 × 5 ÷ 2 = 60<br>Avec la formule, l’aire du triangle est :<br>6 × 4 ÷ 2 = 12<br>Puis 12 × 5 = 60.<br>Les deux calculs donnent 60 cm³.<br><em>Formule illustrée sur cet exemple, puis admise.</em>', K.box(6, 5, 4, 'cm', { bh: 84, segs: [{ a: [0, 4, 0], b: [6, 0, 0], c: 'gl' }, { a: [0, 4, 5], b: [6, 0, 5], c: 'gd' }] })]],
  trap: [['Zoé prend pour base le rectangle posé au sol. Elle calcule :<br>6 × 5 × 4 = 120<br>C’est faux : le rectangle n’est pas une base de ce prisme.<br>Aire du triangle :<br>6 × 4 ÷ 2 = 12<br>12 × 5 = 60<br>Le volume est 60 m³.', K.tent(6, 3, 4, 5, 'm', { bh: 112 })]],
  cloze: [['Les deux bases d’un prisme droit sont superposables et {{a}}.', 'parallèles', ['perpendiculaires', 'sécantes', 'voisines'], 'Ex. : l’avant et l’arrière d’une tente.'],
    ['Volume d’un prisme droit : je multiplie l’aire de la {{a}} par la hauteur du prisme.', 'base', ['diagonale', 'médiane', 'largeur'], 'Ex. : 12 × 5 = 60']],
  note: ['le volume d’un prisme droit', ['<strong>Titre :</strong> Le volume d’un prisme droit.', 'Un prisme droit a deux bases [[parallèles]] et superposables.', 'V = [[aire de la base × hauteur]]', 'Ex. : un triangle de base 6 cm et de hauteur 5 cm.<br>6 × 5 ÷ 2 = 15', 'Hauteur du prisme : 10 cm.<br>15 × 10 = 150', 'Son volume est 150 cm³.']],
  check: [['La base d’un prisme droit a une aire de 15 cm². La hauteur du prisme est 8 cm. Quel est son volume ?', ['120 cm³', '60 cm³', '23 cm³', '240 cm³'], '15 × 8 = 120. L’aire de la base est déjà calculée.'],
    ['Quel est le volume de ce prisme droit ?', ['70 cm³', '140 cm³', '35 cm³', '16 cm³'], '5 × 4 ÷ 2 = 10, puis 10 × 7 = 70', 0, K.tent(5, 0, 4, 7, 'cm', { bh: 88 })],
    ['Quels solides sont des prismes droits ?', ['Un pavé droit', 'Un cube', 'Une boule', 'Un cylindre'], 'Un pavé droit et un cube ont deux bases rectangulaires. Une boule et un cylindre ont une surface arrondie.', [0, 1]]]
}),
AireLesson('av16', '5e', 'Le volume d’un cylindre', 'aire du disque × hauteur', {
  aim: 'Tu sauras calculer le volume d’un cylindre : une valeur exacte avec π, puis une valeur arrondie.',
  recall: [['Quelle est la valeur exacte de l’aire d’un disque de 5 cm de rayon ?', ['25π cm²', '10π cm²', '5π cm²', '100π cm²'], 'π × 5 × 5 = 25π'], ['Un prisme droit a une base d’aire 12 cm² et une hauteur de 5 cm. Quel est son volume ?', ['60 cm³', '30 cm³', '17 cm³', '120 cm³'], '12 × 5 = 60']],
  see: [['La formule', 'Un <strong>cylindre</strong> a deux bases : ce sont deux disques superposables et parallèles.<br>Comme pour un prisme droit, je multiplie l’aire de la base par la hauteur :<br>V = π × r × r × h<br>On écrit aussi : V = π × r² × h.', K.cyl({ r: 3, h: 7, u: 'cm', bh: 84 })],
    ['Valeur exacte, valeur arrondie', 'Un cylindre a un rayon de 3 cm et une hauteur de 7 cm.<br>Valeur exacte :<br>π × 3 × 3 × 7 = 63π<br>Avec la touche π de la calculatrice :<br>63 × π ≈ 197,92<br>Son volume est environ 198 cm³.']],
  walk: [['Une boîte de conserve', 'Cette boîte est un cylindre de 8 cm de diamètre. Quel est son volume ?', ['Je cherche d’abord le rayon :<br>8 ÷ 2 = 4', 'Valeur exacte :<br>π × 4 × 4 × 11 = 176π', 'Valeur approchée :<br>176 × π ≈ 552,92<br>Le volume est environ 553 cm³.'], K.cyl({ d: 8, h: 11, u: 'cm', bh: 80 })],
    ['Un récupérateur d’eau', 'Un récupérateur est un cylindre de 0,5 m de rayon et de 1,2 m de haut. Quelle est sa contenance ?', ['Je calcule le volume, en m³ :<br>π × 0,5 × 0,5 × 1,2 = 0,3π', '1 m³ = 1 000 L. Je multiplie :<br>0,3 × π × 1 000 ≈ 942,48', 'Sa contenance est environ 942 L.']]],
  kinds: ['a16', 'b16'], more: ['c16', 'd16', 'e16'], write: [true, false],
  proof: [['Une pile de jetons', 'J’empile des jetons ronds de 1 cm d’épaisseur. Leur rayon est 5 cm.<br>Le volume d’un jeton, en cm³, est :<br>π × 5 × 5 × 1 = 25π<br>Avec 6 jetons, la pile mesure 6 cm de haut :<br>25π × 6 = 150π<br>C’est l’aire du disque multipliée par la hauteur.<br><em>Formule illustrée, puis admise.</em>', K.cyl({ r: 5, h: 6, u: 'cm', bh: 72, cuts: 6 })]],
  trap: [['Un verre a un diamètre de 6 cm et une hauteur de 10 cm. Tom calcule :<br>π × 6 × 6 × 10 ≈ 1 130,97<br>C’est faux : 6 cm est le diamètre.<br>Le rayon est 3 cm :<br>π × 3 × 3 × 10 ≈ 282,74<br>Le volume est environ 283 cm³. Tom a trouvé un volume quatre fois trop grand.']],
  cloze: [['Chaque base d’un cylindre est un {{a}}.', 'disque', ['rectangle', 'triangle', 'carré'], 'Ex. : le couvercle d’une boîte de conserve.'],
    ['Pour le volume d’un cylindre, je multiplie {{a}} de la base par la hauteur.', 'l’aire', ['le rayon', 'le périmètre', 'le diamètre'], 'Ex. : 25π × 6 = 150π']],
  note: ['le volume d’un cylindre', ['<strong>Titre :</strong> Le volume d’un cylindre.', 'Rayon r, hauteur h :<br>V = π × r × r × h = [[π × r² × h]]', 'Si je connais le diamètre, je calcule d’abord le [[rayon]].', 'Ex. : rayon 2 cm, hauteur 9 cm.', 'Valeur exacte : [[36π]] cm³.', 'Valeur approchée :<br>36π ≈ 113,1']],
  check: [['Un cylindre a un rayon de 2 cm et une hauteur de 5 cm. Quelle est la valeur exacte de son volume ?', ['20π cm³', '10π cm³', '80π cm³', '50π cm³'], 'π × 2 × 2 × 5 = 20π'],
    ['Quel est le volume de ce cylindre, environ ?', ['314 cm³', '1 257 cm³', '126 cm³', '79 cm³'], 'Le rayon est 5 cm. Je calcule : π × 5 × 5 × 4 = 100π, et 100π ≈ 314,16.', 0, K.cyl({ d: 10, h: 4, u: 'cm', bh: 60 })],
    ['Quels cylindres ont un volume de 36π cm³ ?', ['Rayon 3 cm, hauteur 4 cm', 'Rayon 6 cm, hauteur 1 cm', 'Rayon 4 cm, hauteur 3 cm', 'Rayon 12 cm, hauteur 3 cm'], 'π × 3 × 3 × 4 = 36π et π × 6 × 6 × 1 = 36π. Les autres volumes sont 48π cm³ et 432π cm³.', [0, 1]]]
})
];
aireTidy(L5); CHAPTERS.aire.course.push(...L5);
}
