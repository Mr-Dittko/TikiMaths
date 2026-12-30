/* ===== 2 · DATA COURS « LONGUEURS, AIRES ET VOLUMES », fin : 3e, av21 à av25 (boule, solides composés, retrouver une dimension, deux brevets), et fiche mémo. Notes : docs/contenu/aires_volumes_lot6.md ===== */
{ const K = AireKit;
CHAPTERS.aire.programme += ' Niveau 3e : volume d’une boule, volumes d’assemblages, dimension retrouvée à partir d’un volume, exercices de brevet (programme de cycle 4, 2020).';
const S3 = (kind, d, u, o) => K.solidFig(kind, d, u, o);
const L3 = [
AireLesson('av21', '3e', 'Le volume d’une boule', 'avec le cube du rayon', {
  aim: 'Tu sauras calculer le volume d’une boule.',
  recall: [['Un ballon a un diamètre de 22 cm. Quel est son rayon ?', ['11 cm', '44 cm', '22 cm', '5,5 cm'], '22 ÷ 2 = 11'], ['Combien vaut 4³ ?', ['64', '12', '16', '43'], '4 × 4 × 4 = 64']],
  see: [['Boule et sphère', 'Une <strong>boule</strong> est un solide plein, comme une bille.<br>Sa surface s’appelle une <strong>sphère</strong>.<br>Une bulle de savon a la forme d’une sphère : elle est creuse.<br>Le rayon va du centre à la surface.', K.ball({ r: 3, u: 'cm' })],
    ['La formule', 'Volume d’une boule de rayon r :<br>V = 4/3 × π × r³<br>Une boule de glace a un rayon de 3 cm :<br>3³ = 27<br>4/3 × 27 = 36<br>Valeur exacte : 36π cm³.<br>36 × π ≈ 113,10<br>Son volume est environ 113 cm³.']],
  walk: [['Un ballon de handball', 'Ce ballon a un diamètre de 18 cm. Quel est son volume ?', ['Le rayon est la moitié du diamètre :<br>18 ÷ 2 = 9', 'Je calcule le cube du rayon :<br>9³ = 9 × 9 × 9 = 729', 'J’utilise la formule :<br>4/3 × π × 729 ≈ 3 053,63<br>Le volume est environ 3 054 cm³, soit 3 L environ.']],
    ['Des boules en plastique', 'Une imprimante 3D dispose de 1 000 cm³ de plastique. Elle fabrique des boules pleines de 2,5 cm de rayon. Combien au maximum ?<br><em>(D’après le brevet, métropole, juin 2026)</em>', ['Volume d’une boule :<br>2,5³ = 15,625<br>4/3 × π × 15,625 ≈ 65,45', 'Je divise :<br>1 000 ÷ 65,45 ≈ 15,28', 'Je garde le nombre entier : l’imprimante peut fabriquer 15 boules.']]],
  kinds: ['a21', 'b21'], more: ['c21', 'd21', 'e21'], write: [true, false],
  proof: [['D’où vient 4/3 ?', 'Une boule de rayon r tient juste dans un cylindre de rayon r et de hauteur 2r.<br>Volume du cylindre :<br>π × r² × 2r = 2 × π × r³<br>Archimède a montré que la boule occupe les 2/3 du cylindre :<br>2/3 × 2 = 4/3<br><em>Formule admise.</em>', K.turned({ r: 5, parts: [{ k: 'cyl', h: 10 }], ball: true, bh: 96, alt: 'Une boule dans un cylindre de même rayon et de même hauteur.' })]],
  trap: [['Une boule a un rayon de 5 cm. Nora calcule :<br>4/3 × π × 5² ≈ 104,72<br>C’est faux : elle a pris le carré du rayon. Pour un volume, il faut le cube.<br>5³ = 125<br>4/3 × π × 125 ≈ 523,60<br>Le volume est environ 524 cm³.', K.ball({ r: 5, u: 'cm', px: 42 })]],
  cloze: [['Une bulle de savon a la forme d’une {{a}}.', 'sphère', ['pyramide', 'génératrice', 'médiane'], 'Ex. : la surface d’un ballon.'],
    ['Dans la formule du volume d’une boule, il y a le {{a}} du rayon.', 'cube', ['carré', 'double', 'triple'], 'Ex. : 2 × 2 × 2 = 8']],
  note: ['le volume d’une boule', ['<strong>Titre :</strong> Le volume d’une boule.', 'La surface d’une boule est une [[sphère]].', 'Rayon r :<br>V = [[4/3 × π × r³]]', 'Ex. : rayon 6 cm.', '6³ = 216<br>4/3 × 216 = 288', 'Le volume est 288π cm³, soit environ 905 cm³.']],
  check: [['Une boule a un rayon de 1,5 cm. Quelle est la valeur exacte de son volume ?', ['4,5π cm³', '3π cm³', '3,375π cm³', '36π cm³'], '1,5³ = 3,375. 4/3 × 3,375 = 4,5'],
    ['Quel est environ le volume de cette boule ?', ['4 189 cm³', '33 510 cm³', '419 cm³', '3 142 cm³'], 'Le rayon est 10 cm. 4/3 × π × 1 000 ≈ 4 188,79', 0, K.ball({ d: 20, u: 'cm', px: 42 })],
    ['Un ballon a un diamètre de 24 cm. Quelles phrases sont vraies ?', ['Son rayon est 12 cm', 'Son volume est 2 304π cm³', 'Son volume est 192π cm³', 'Son volume est 1 728π cm³'], '12³ = 1 728. 4/3 × 1 728 = 2 304', [0, 1]]]
}),
AireLesson('av22', '3e', 'Le volume d’un solide composé', 'ajouter ou retirer', {
  aim: 'Tu sauras calculer le volume d’un solide fait de plusieurs morceaux, ou creusé.',
  recall: [['Un cylindre a un rayon de 3 cm et une hauteur de 4 cm. Quelle est la valeur exacte de son volume ?', ['36π cm³', '12π cm³', '24π cm³', '144π cm³'], 'π × 3 × 3 × 4 = 36π'], ['Une boule a un volume de 30 cm³. Quel est le volume d’une demi-boule ?', ['15 cm³', '60 cm³', '7,5 cm³', '10 cm³'], '30 ÷ 2 = 15']],
  see: [['Ajouter', 'Ce silo est un cylindre surmonté d’une demi-boule.<br>Cylindre :<br>π × 3 × 3 × 7 = 63π<br>Demi-boule :<br>4/3 × π × 27 ÷ 2 = 18π<br>Je calcule le total :<br>63π + 18π = 81π<br>Le volume est 81π m³, soit environ 254 m³.', S3('silo', { r: 3, h: 7 }, 'm', { bh: 108 })],
    ['Retirer', 'Ce bloc est un cylindre creusé d’un cône.<br>Cylindre :<br>π × 6 × 6 × 10 = 360π<br>Cône :<br>π × 6 × 6 × 5 ÷ 3 = 60π<br>Je calcule la différence :<br>360π − 60π = 300π<br>Le volume est 300π cm³, soit environ 942 cm³.', S3('creux', { r: 6, h: 10, k: 5 }, 'cm', { bh: 84 })]],
  walk: [['Un gobelet', 'C’est un cône sans sa pointe.<br>Cône : rayon 4,5 cm, hauteur 20 cm.<br>Pointe : rayon 1,8 cm, hauteur 8 cm.<br>Quel est son volume ?<br><em>(D’après le brevet, Asie, juin 2026)</em>', ['Cône entier :<br>π × 4,5 × 4,5 × 20 ÷ 3 = 135π', 'Pointe :<br>π × 1,8 × 1,8 × 8 ÷ 3 = 8,64π', '135π − 8,64π = 126,36π<br>126,36 × π ≈ 396,97<br>Le volume est environ 397 cm³.'], K.turned({ r: 4.5, tip: 8, parts: [{ k: 'frus', h: 12, t: 0.4 }], bh: 56, alt: 'Un cône, pointe en bas. La pointe retirée est en pointillés.' })],
    ['Une montgolfière', 'C’est un cône surmonté d’une demi-boule. Quel est son volume ?', ['Cône :<br>π × 9 × 9 × 10 ÷ 3 = 270π', 'Demi-boule :<br>4/3 × π × 729 ÷ 2 = 486π', 'Total :<br>270π + 486π = 756π<br>756 × π ≈ 2 375,04<br>Le volume est environ 2 375 m³.'], S3('glace', { r: 9, k: 10 }, 'm', { bh: 92 })]],
  kinds: ['a22', 'b22'], more: ['c22', 'd22', 'e22'], write: [true, false],
  trap: [['Une cuve est un cylindre surmonté d’une demi-boule. Tom calcule :<br>360π + 288π = 648π<br>C’est faux : 288π est le volume de la boule entière. Il faut en prendre la moitié.<br>288π ÷ 2 = 144π<br>360π + 144π = 504π<br>Le volume est 504π dm³.', S3('silo', { r: 6, h: 10 }, 'dm', { bh: 104 })]],
  cloze: [['Quand un solide est creusé, je {{a}} le volume du creux.', 'retire', ['double', 'garde', 'multiplie'], 'Ex. : 360π − 60π = 300π'],
    ['Le volume d’une demi-boule est la {{a}} de celui de la boule.', 'moitié', ['somme', 'hauteur', 'différence'], 'Ex. : 36 ÷ 2 = 18']],
  note: ['le volume d’un solide composé', ['<strong>Titre :</strong> Le volume d’un solide composé.', 'Plusieurs morceaux : j’[[ajoute]] les volumes.', 'Un solide creusé : je [[retire]] le volume du creux.', 'Une demi-boule a la [[moitié]] du volume de la boule.', 'Ex. : un cylindre de 180π m³ et une demi-boule de 144π m³.', '180π + 144π = 324π']],
  check: [['Quelle est la valeur exacte du volume de ce solide ?', ['87π m³', '117π m³', '57π m³', '72π m³'], 'Cylindre : 72π. Cône : 15π. 72π + 15π = 87π', 0, S3('fusee', { r: 3, h: 8, k: 5 }, 'm', { bh: 100 })],
    ['Un cylindre de 200 cm³ est creusé d’une demi-boule de 50 cm³. Quel volume reste-t-il ?', ['150 cm³', '250 cm³', '175 cm³', '100 cm³'], '200 − 50 = 150'],
    ['Un cylindre a un volume de 100 cm³. Une boule a un volume de 48 cm³. Quels calculs sont justes ?', ['Cylindre et demi-boule : 124 cm³', 'Cylindre creusé d’une demi-boule : 76 cm³', 'Cylindre et boule : 124 cm³', 'Cylindre et deux demi-boules : 196 cm³'], 'Demi-boule : 48 ÷ 2 = 24. 100 + 24 = 124 et 100 − 24 = 76.', [0, 1]]]
}),
AireLesson('av23', '3e', 'Retrouver une dimension', 'à partir d’un volume', {
  aim: 'Tu sauras retrouver une hauteur ou un rayon quand tu connais le volume.',
  recall: [['1 L = 1 000 cm³<br>Combien de centimètres cubes y a-t-il dans 30 cL ?', ['300 cm³', '30 cm³', '3 000 cm³', '3 cm³'], '30 × 10 = 300'], ['Un disque a un rayon de 5 cm. Quelle est la valeur exacte de son aire ?', ['25π cm²', '10π cm²', '5π cm²', '50π cm²'], 'π × 5 × 5 = 25π']],
  see: [['Prisme ou cylindre', 'Je connais la formule :<br>V = aire de la base × hauteur<br>Pour trouver la hauteur, je divise :<br>hauteur = V ÷ aire de la base<br>Une boîte a une base de 40 cm² et un volume de 320 cm³ :<br>320 ÷ 40 = 8<br>Sa hauteur est 8 cm.'],
    ['Cône ou pyramide', 'Le prisme de même base et de même hauteur a un volume 3 fois plus grand :<br>hauteur = 3 × V ÷ aire de la base<br>Une pyramide a une base de 25 cm² et un volume de 100 cm³ :<br>3 × 100 ÷ 25 = 12<br>Sa hauteur est 12 cm.']],
  walk: [['Un verre de cocktail', 'On verse 25 cL de cocktail dans ce verre. À quelle hauteur arrive le liquide ?<br><em>(D’après le brevet, Amérique du Sud, novembre 2025)</em>', ['Je convertis :<br>25 cL = 250 cm³', 'Aire de la base :<br>π × 2,5 × 2,5 = 6,25π', 'Je divise :<br>250 ÷ (6,25 × π) ≈ 12,73<br>Le liquide arrive à 12,7 cm environ.'], K.glass(5, 15, 0.85, 'cm')],
    ['Retrouver un rayon', 'Un cylindre a un volume de 245π cm³. Sa hauteur est 5 cm. Quel est son rayon ?', ['Je divise par la hauteur :<br>245 ÷ 5 = 49<br>L’aire de la base est 49π cm².', 'L’aire d’un disque est π × r². Donc :<br>r² = 49', '√49 = 7<br>Le rayon est 7 cm.']]],
  kinds: ['a23', 'b23'], more: ['c23', 'd23', 'e23'], write: [true, false],
  trap: [['Un vase cylindrique a un rayon de 4 cm. J’y verse 1 000 cm³ d’eau. Zoé calcule :<br>1 000 ÷ 4 = 250<br>C’est faux : elle divise par le rayon. Il faut diviser par l’aire de la base.<br>π × 4 × 4 = 16π<br>1 000 ÷ (16 × π) ≈ 19,89<br>L’eau arrive à 19,9 cm environ.']],
  cloze: [['Pour trouver la hauteur d’un cylindre, je divise le volume par {{a}}.', 'l’aire de la base', ['le rayon', 'le diamètre', 'le périmètre'], 'Ex. : 320 ÷ 40 = 8'],
    ['Pour trouver une hauteur en centimètres, j’écris le volume en {{a}}.', 'cm³', ['cL', 'dm³', 'L'], 'Ex. : l’aire de la base est en cm².']],
  note: ['retrouver une dimension', ['<strong>Titre :</strong> Retrouver une dimension.', 'Prisme ou cylindre :<br>hauteur = [[V ÷ aire de la base]]', 'Cône ou pyramide :<br>hauteur = [[3 × V ÷ aire de la base]]', 'Les unités vont ensemble : cm, cm² et [[cm³]].', 'Ex. : je verse 25 cL, soit 250 cm³, dans un vase. L’aire de sa base est 20 cm².', '250 ÷ 20 = 12,5<br>L’eau arrive à 12,5 cm.']],
  check: [['Un prisme droit a un volume de 90 cm³. L’aire de sa base est 15 cm². Quelle est sa hauteur ?', ['6 cm', '75 cm', '18 cm', '2 cm'], '90 ÷ 15 = 6'],
    ['Un cylindre a un volume de 48π cm³ et un rayon de 4 cm. Quelle est sa hauteur ?', ['3 cm', '12 cm', '6 cm', '9 cm'], 'Aire de la base : 16π. 48 ÷ 16 = 3'],
    ['L’aire de la base est 12 cm². Quels solides ont une hauteur de 5 cm ?', ['Un cylindre de 60 cm³', 'Un cône de 20 cm³', 'Un cylindre de 20 cm³', 'Un cône de 60 cm³'], 'Cylindre : 60 ÷ 12 = 5. Cône : 3 × 20 ÷ 12 = 5.', [0, 1]]]
}),
AireLesson('av24', '3e', 'Brevet : la piscine octogonale', 'aire, volume, durée', {
  aim: 'Tu sauras résoudre en entier un exercice de brevet : une aire, un volume, puis une durée de remplissage.',
  recall: [['Un triangle rectangle a deux côtés de l’angle droit de 3 m. Quelle est son aire ?', ['4,5 m²', '9 m²', '6 m²', '3 m²'], '3 × 3 ÷ 2 = 4,5'], ['Combien de litres y a-t-il dans 2 m³ ?', ['2 000 L', '200 L', '20 L', '20 000 L'], '1 m³ = 1 000 L']],
  see: [['L’énoncé', '<em>D’après le brevet, Martinique, juillet 2024, exercice 5.</em><br>ABCD est un carré de 5 m de côté. On retire quatre triangles rectangles isocèles identiques.<br>On sait que EF = 2,2 m.<br>L’octogone est la surface d’une piscine de 1,50 m de haut.<br>On la remplit aux trois quarts de sa hauteur. Le robinet débite 12 L/min.', K.octo(5, 1.4, 'm', 'ef', true)],
    ['Question 1 : l’aire', 'Je calcule AE :<br>5 − 2,2 = 2,8<br>2,8 ÷ 2 = 1,4<br>Aire d’un triangle :<br>1,4 × 1,4 ÷ 2 = 0,98<br>Aire de l’octogone :<br>5 × 5 − 4 × 0,98 = 21,08<br>L’aire de l’octogone est 21,08 m².', K.octo(5, 1.4, 'm', 'a')]],
  walk: [['Question 2 : volume et durée', 'Quel volume d’eau faut-il ? Combien de temps dure le remplissage ?', ['Hauteur d’eau :<br>1,5 × 0,75 = 1,125', 'Volume d’eau :<br>21,08 × 1,125 = 23,715<br>Il faut environ 24 m³ d’eau.', '24 m³ = 24 000 L<br>24 000 ÷ 12 = 2 000<br>Le remplissage dure 2 000 min.', '33 × 60 = 1 980<br>2 000 − 1 980 = 20<br>La durée est 33 h 20 min.']]],
  kinds: ['a24', 'b24'], more: ['c24', 'd24', 'e24'], write: [true, true],
  trap: [['Un remplissage dure 500 min. Sur la calculatrice, Yanis lit :<br>500 ÷ 60 ≈ 8,33<br>Il répond : « 8 h 33 min. »<br>C’est faux : 0,33 h n’est pas 33 min.<br>8 × 60 = 480<br>500 − 480 = 20<br>La durée est 8 h 20 min.']],
  cloze: [['Je pars de l’aire du carré, puis je {{a}} les quatre coins.', 'retire', ['dessine', 'mesure', 'double'], 'Ex. : 25 − 3,92 = 21,08'],
    ['Pour trouver la durée du remplissage, je divise le volume d’eau par le {{a}}.', 'débit', ['périmètre', 'rayon', 'prix'], 'Ex. : 24 000 ÷ 12 = 2 000']],
  note: ['brevet, une piscine', ['<strong>Titre :</strong> Brevet : remplir une piscine.', 'Coins coupés : je [[retire]] leur aire de celle du carré.', 'Volume d’eau : [[aire du fond × hauteur d’eau]].', '1 m³ = [[1 000 L]]', 'Durée : volume d’eau ÷ [[débit]].', 'Ex. : pour 500 min, 8 × 60 = 480 et il reste 20. La durée est 8 h 20 min.']],
  check: [['Un carré a 6 m de côté. On coupe quatre coins, d’aire 2 m² chacun. Quelle aire reste-t-il ?', ['28 m²', '34 m²', '16 m²', '32 m²'], '6 × 6 = 36, puis 36 − 4 × 2 = 28'],
    ['Un robinet débite 20 L/min. Combien de temps faut-il pour 6 m³ d’eau ?', ['5 h', '3 h', '30 h', '2 h'], '6 m³ = 6 000 L. 6 000 ÷ 20 = 300. Et 300 min, c’est 5 h.'],
    ['Quelles durées sont égales à 150 min ?', ['2 h 30 min', '2,5 h', '1 h 50 min', '2 h 50 min'], '2 × 60 = 120 et 150 − 120 = 30. Une demi-heure s’écrit 0,5 h.', [0, 1]]]
}),
AireLesson('av25', '3e', 'Brevet : les bonbons en gélule', 'volume, puis conversion', {
  aim: 'Tu sauras résoudre en entier un exercice de brevet : le volume d’une gélule, puis un nombre de bonbons.',
  recall: [['Que forment deux demi-boules de même rayon, collées par leur base ?', ['Une boule', 'Un cylindre', 'Un cône', 'Une pyramide'], 'Chaque demi-boule est la moitié de la boule.'], ['Quel volume est égal à 1 L ?', ['1 dm³', '1 cm³', '1 m³', '1 mm³'], 'Un cube de 1 dm d’arête contient 1 L.']],
  see: [['L’énoncé et la question 1', '<em>D’après le brevet, Centres étrangers, juin 2026, exercice 2.</em><br>Un bonbon a la forme d’une gélule : un cylindre et deux demi-boules de 2,5 mm de rayon.<br>Sa longueur totale est 15 mm.<br>Hauteur du cylindre :<br>15 − 2 × 2,5 = 10<br>Elle est égale à 10 mm.', S3('gelule', { r: 2.5, h: 10 }, 'mm', { bh: 112 })]],
  walk: [['Question 2 : le volume', 'Léa affirme : « Le volume d’un bonbon est compris entre 260 et 262 mm³. » A-t-elle raison ?', ['Cylindre :<br>π × 2,5 × 2,5 × 10 ≈ 196,35', 'Les deux demi-boules forment une boule :<br>4/3 × π × 15,625 ≈ 65,45', 'Total :<br>196,35 + 65,45 = 261,8<br>Le volume est environ 261,8 mm³. Léa a raison.']],
    ['Question 3 : combien de bonbons ?', 'Chaque jour, on fabrique 83 L de mélange. Peut-on produire plus de 300 000 bonbons ?', ['1 L = 1 dm³ = 1 000 000 mm³', '83 L = 83 000 000 mm³', 'Je divise :<br>83 000 000 ÷ 261,8 ≈ 317 035,91<br>On peut produire environ 317 000 bonbons. La réponse est oui.']]],
  kinds: ['a25', 'b25'], more: ['c25', 'd25', 'e25'], write: [true, false],
  trap: [['1 dm = 100 mm<br>Enzo en déduit que 1 dm³ est égal à 100 mm³.<br>C’est faux : un cube de 1 dm d’arête mesure 100 mm dans les trois directions.<br>100 × 100 × 100 = 1 000 000<br>1 dm³ = 1 000 000 mm³']],
  cloze: [['Pour trouver la hauteur du cylindre d’une gélule, je retire deux {{a}} à la longueur totale.', 'rayons', ['diamètres', 'périmètres', 'volumes'], 'Ex. : 15 − 2 × 2,5 = 10'],
    ['Un litre est égal à un {{a}}.', 'dm³', ['cm³', 'mm³', 'm³'], 'Ex. : le volume d’une brique de lait.']],
  note: ['brevet, une gélule', ['<strong>Titre :</strong> Brevet : le volume d’une gélule.', 'Hauteur du cylindre : longueur totale [[moins deux rayons]].', 'Les deux demi-boules forment une [[boule]].', 'Volume : cylindre [[+]] boule.', '1 L = 1 dm³ = [[1 000 000 mm³]]', 'Nombre de bonbons : volume du mélange ÷ volume d’un bonbon.']],
  check: [['Quelle est la hauteur du cylindre dans cette gélule ?', ['10 mm', '13 mm', '16 mm', '7 mm'], '16 − 2 × 3 = 10', 0, S3('gelule', { r: 3, h: 10 }, 'mm', { bh: 100 })],
    ['Dans une gélule, le cylindre a un volume de 90π mm³. Chaque demi-boule a un volume de 18π mm³. Quel est le volume total ?', ['126π mm³', '108π mm³', '162π mm³', '54π mm³'], '90π + 2 × 18π = 126π'],
    ['Quels volumes sont égaux à 2 L ?', ['2 dm³', '2 000 000 mm³', '2 000 mm³', '2 m³'], '1 L = 1 dm³ et 1 dm³ = 1 000 000 mm³.', [0, 1]]]
}),
{ id: 'avm', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e', parts: [
    { lid: 'av1', html: '• 1 km = 1 000 m ; 1 m = 100 cm ; 1 cm = 10 mm' },
    { lid: 'av2', html: '• Périmètre : la longueur du contour. Rectangle : 2 × (L + l)' },
    { lid: 'av3', html: '• Périmètre d’un disque :<br>π × diamètre' },
    { lid: 'av4', html: '• Figure composée : je suis le contour, sans compter les traits intérieurs.' },
    { lid: 'av5', html: '• Aire d’un rectangle : L × l. Aire d’un carré : c × c' },
    { lid: 'av6', html: '• 1 m² = 100 dm² ; 1 dm² = 100 cm²' },
    { lid: 'av7', html: '• Volume : je compte les cubes, sans oublier les cubes cachés.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 5e', parts: [
    { lid: 'av8', html: '• Aire d’un triangle : base × hauteur ÷ 2' },
    { lid: 'av9', html: '• Aire d’un parallélogramme : base × hauteur' },
    { lid: 'av10', html: '• Aire d’un disque : π × r × r' },
    { lid: 'av11', html: '• Aire composée : je découpe, puis j’ajoute ou je retire.' },
    { lid: 'av12', html: '• Avant de calculer une aire : mêmes unités.' },
    { lid: 'av13', html: '• Volume d’un pavé droit : L × l × h' },
    { lid: 'av14', html: '• 1 L = 1 dm³ ; 1 mL = 1 cm³ ; 1 m³ = 1 000 L' },
    { lid: 'av15', html: '• Volume d’un prisme droit :<br>aire de la base × hauteur' },
    { lid: 'av16', html: '• Volume d’un cylindre :<br>π × r × r × h' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'av17', html: '• Volume d’une pyramide :<br>aire de la base × hauteur ÷ 3' },
    { lid: 'av18', html: '• Volume d’un cône :<br>π × r² × h ÷ 3<br>La hauteur va au centre du disque.' },
    { lid: 'av19', html: '• Agrandissement ou réduction de rapport k : les aires sont multipliées par k².' },
    { lid: 'av20', html: '• Agrandissement ou réduction de rapport k : les volumes sont multipliés par k³.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
    { lid: 'av21', html: '• Volume d’une boule : 4/3 × π × r³' },
    { lid: 'av22', html: '• Solide composé : j’ajoute les morceaux, je retire les creux.' },
    { lid: 'av23', html: '• Hauteur d’un prisme ou d’un cylindre :<br>volume ÷ aire de la base' },
    { lid: 'av24', html: '• Durée d’un remplissage :<br>volume d’eau ÷ débit<br>1 m³ = 1 000 L' },
    { lid: 'av25', html: '• 1 dm³ = 1 000 000 mm³. Deux demi-boules forment une boule.' }] }
] }
];
aireTidy(L3); CHAPTERS.aire.course.push(...L3);
}
