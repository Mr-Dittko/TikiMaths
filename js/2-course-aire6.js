/* ===== 2 · DATA COURS « LONGUEURS, AIRES ET VOLUMES », suite de la 6e : av5 à av7. Suite de 2-course-aire.js. Notes : docs/contenu/aires_volumes_lot2.md ===== */
{ const K = AireKit, box = (L, l) => Array.from({ length: L * l }, (_, i) => [i % L, Math.floor(i / L)]);
CHAPTERS.aire.programme = 'Niveau 6e : convertir des longueurs et des aires, calculer le périmètre d’un carré, d’un rectangle, d’un disque et d’une figure composée, calculer l’aire d’un carré et d’un rectangle, déterminer un volume en comptant des cubes. Source : programme de cycle 3, 2025.';
const L6 = [
AireLesson('av5', '6e', 'L’aire du rectangle et du carré', 'mesurer une surface', {
  aim: 'Tu sauras calculer l’aire d’un rectangle ou d’un carré.',
  recall: [['Un carré a 6 cm de côté. Quel est son périmètre ?', ['24 cm', '36 cm', '12 cm', '18 cm'], 'Les quatre côtés ont la même longueur : 4 × 6 = 24'], ['Combien vaut 2,5 × 4 ?', ['10', '8,20', '100', '6,5'], '2,5 + 2,5 = 5, puis 5 + 5 = 10']],
  see: [['Compter les carreaux', 'Un carreau de 1 cm de côté a une aire de 1 <strong>centimètre carré</strong> : 1 cm².<br>Ce rectangle contient 4 rangées de 7 carreaux :<br>4 × 7 = 28<br>Son <strong>aire</strong> est 28 cm². L’aire mesure la surface d’une figure.', K.tiles(box(7, 4))],
    ['Les formules', 'Rectangle de longueur L et de largeur l :<br>A = L × l<br>Pour 7 cm sur 4 cm :<br>7 × 4 = 28<br>Carré de côté c :<br>A = c × c<br>Pour un carré de 5 cm de côté :<br>5 × 5 = 25<br>Son aire est 25 cm².']],
  walk: [['Un tapis', 'Un tapis rectangulaire mesure 2,5 m sur 1,6 m. Quelle est son aire ?', ['Les deux longueurs sont en mètres. L’aire sera en mètres carrés.', 'Je multiplie la longueur par la largeur :<br>2,5 × 1,6 = 4', 'L’aire du tapis est 4 m².']],
    ['Même contour, autre surface', 'Un carreau a 1 cm de côté. Je compare ce carré à un rectangle de 5 cm sur 1 cm.', ['Les deux périmètres sont égaux à 12 cm :<br>4 × 3 = 12<br>2 × (5 + 1) = 12', 'Aire du carré :<br>3 × 3 = 9<br>Aire du rectangle :<br>5 × 1 = 5', 'Deux figures de même périmètre peuvent avoir des aires différentes.'], K.tiles(box(3, 3))]],
  kinds: ['a5', 'b5'], more: ['c5', 'd5', 'e5'], write: [true, false],
  proof: [['Avec des demi-carreaux', 'Ce rectangle mesure 3,5 cm sur 2 cm.<br>Je compte 6 carreaux entiers et 2 demi-carreaux :<br>6 + 1 = 7<br>Je multiplie la longueur par la largeur :<br>3,5 × 2 = 7<br>Je trouve la même aire : 7 cm².<br><em>Formule vérifiée sur un exemple, puis admise.</em>', K.ruled(3.5, 2, 70)]],
  trap: [['Un jardin mesure 8 m sur 5 m. Tom veut savoir quelle surface semer. Il calcule :<br>2 × (8 + 5) = 26<br>C’est faux : 26 m est le périmètre, la longueur du contour.<br>Pour la surface, je calcule l’aire :<br>8 × 5 = 40<br>Tom doit semer 40 m² de gazon.']],
  cloze: [['Je mesure la surface d’une figure : je cherche son {{a}}.', 'aire', ['périmètre', 'contour', 'centre'], 'Ex. : 9 cm² pour un carré de 3 cm de côté.'],
    ['L’aire d’un rectangle est le {{a}} de sa longueur par sa largeur.', 'produit', ['quotient', 'reste', 'périmètre'], 'Ex. : 6 × 2 = 12']],
  note: ['l’aire du rectangle et du carré', ['<strong>Titre :</strong> L’aire du rectangle et du carré.', 'L’aire mesure la [[surface]] d’une figure.', 'Rectangle de longueur L et de largeur l :<br>A = [[L × l]]', 'Carré de côté c :<br>A = [[c × c]]', 'Ex. : un rectangle de 9 cm sur 4 cm.<br>9 × 4 = 36', 'Son aire est 36 cm².']],
  check: [['Un carré a 7 m de côté. Quelle est son aire ?', ['49 m²', '28 m²', '14 m²', '21 m²'], '7 × 7 = 49. Le nombre 28 est son périmètre, en mètres.'],
    ['Un rectangle a une aire de 48 cm² et une largeur de 6 cm. Quelle est sa longueur ?', ['8 cm', '42 cm', '18 cm', '288 cm'], '6 × 8 = 48. Je divise : 48 ÷ 6 = 8'],
    ['Pour quelles tâches faut-il calculer une aire ?', ['Peindre un mur', 'Semer une pelouse', 'Clôturer un champ', 'Border un tapis'], 'Peindre et semer, c’est recouvrir une surface. Une clôture ou une bordure suit le contour.', [0, 1]]]
}),
AireLesson('av6', '6e', 'Convertir des aires', 'm², dm² et cm²', {
  aim: 'Tu sauras convertir une aire de m² en dm² ou de dm² en cm², et inversement.',
  recall: [['Combien de décimètres dans 1 m ?', ['10', '100', '1 000', '0,1'], 'Déci signifie dixième : 1 m = 10 dm'], ['Combien vaut 3,7 × 100 ?', ['370', '37', '3 700', '3,700'], 'Le chiffre des unités devient le chiffre des centaines : 3,7 × 100 = 370']],
  see: [['Un décimètre carré', 'Ce carré a 1 dm de côté. Son aire est 1 dm².<br>Son côté mesure aussi 10 cm. Je le partage en carreaux de 1 cm², en 10 rangées de 10 :<br>10 × 10 = 100<br>1 dm² = 100 cm²', K.tiles(box(10, 10), 120)],
    ['Dans les deux sens', 'De la même façon :<br>1 m² = 100 dm²<br>Un cm² est le centième d’un dm² :<br>1 cm² = 0,01 dm²<br>Un dm² est le centième d’un m² :<br>1 dm² = 0,01 m²'],
    ['Se faire une idée', 'Voici des aires approchées.<br>1 mm² : une tête d’épingle.<br>1 cm² : un ongle.<br>1 dm² : la paume d’une main.<br>1 m² : une petite table carrée.<br>1 km² : un carré de 1 km de côté, comme un petit village.']],
  walk: [['Une nappe', 'Une nappe a une aire de 2,4 m². Écris cette aire en dm².', ['Je cherche la relation :<br>1 m² = 100 dm²', 'Le dm² est plus petit que le m² : il en faut 100 fois plus. Je multiplie :<br>2,4 × 100 = 240', 'L’aire de la nappe est 240 dm².']],
    ['Une affiche', 'Une affiche a une aire de 650 cm². Écris cette aire en dm².', ['Je cherche la relation :<br>1 dm² = 100 cm²', 'Le dm² est plus grand que le cm² : il en faut 100 fois moins. Je divise :<br>650 ÷ 100 = 6,5', 'L’aire de l’affiche est 6,5 dm².']]],
  kinds: ['a6', 'b6'], more: ['c6', 'd6', 'e6'], write: [true, true],
  proof: [['Pourquoi 100, et pas 10 ?', 'Je prends un carré de 1 m de côté.<br>Un mètre contient 10 dm. Le long d’un côté, je range donc 10 carrés de 1 dm².<br>Il y a 10 rangées comme celle-là :<br>10 × 10 = 100<br>1 m² = 100 dm²<br><em>Propriété démontrée.</em>']],
  trap: [['Zoé convertit 3 m² en dm². Elle répond 30 dm².<br>C’est faux : elle a utilisé la relation des longueurs.<br>1 m = 10 dm<br>Pour les aires, la relation est différente :<br>1 m² = 100 dm²<br>3 × 100 = 300<br>L’aire est 300 dm².']],
  cloze: [['Dans un mètre carré, il y a {{a}} décimètres carrés.', '100', ['10', '1 000', '20'], 'Ex. : 5 m² = 500 dm²'],
    ['Pour convertir des cm² en dm², je {{a}} par 100.', 'divise', ['multiplie', 'remplace', 'additionne'], 'Ex. : 450 cm² = 4,5 dm²']],
  note: ['convertir des aires', ['<strong>Titre :</strong> Convertir des aires.', '1 m² = [[100 dm²]]', '1 dm² = [[100 cm²]]', 'Vers une unité plus petite, je [[multiplie]] par 100.<br>1,5 m² = 150 dm²', 'Vers une unité plus grande, je [[divise]] par 100.<br>80 cm² = 0,8 dm²']],
  check: [['Combien de cm² dans 7 dm² ?', ['700 cm²', '70 cm²', '7 000 cm²', '0,07 cm²'], '1 dm² = 100 cm². Je multiplie : 7 × 100 = 700'],
    ['Une ardoise a une aire de 520 cm². Quelle est son aire en dm² ?', ['5,2 dm²', '52 dm²', '0,52 dm²', '5 200 dm²'], '1 dm² = 100 cm². Je divise : 520 ÷ 100 = 5,2'],
    ['Quelles aires sont égales à 4 m² ?', ['400 dm²', 'Carré : 2 m de côté', '40 dm²', 'Carré : 4 m de côté'], '4 × 100 = 400 et 2 × 2 = 4. Un carré de 4 m de côté a une aire de 16 m².', [0, 1]]]
}),
AireLesson('av7', '6e', 'Le volume en cubes', 'le centimètre cube', {
  aim: 'Tu sauras déterminer le volume d’un solide en comptant des cubes, et comparer deux volumes.',
  recall: [['Combien vaut 2 × 3 × 4 ?', ['24', '9', '14', '10'], '2 × 3 = 6, puis 6 × 4 = 24'], ['Combien de faces un cube a-t-il ?', ['6', '4', '8', '12'], 'Un cube a 6 faces : dessus, dessous et quatre autour.']],
  see: [['Un centimètre cube', 'Le <strong>volume</strong> d’un solide mesure la place qu’il occupe.<br>Un cube de 1 cm d’arête a un volume de 1 <strong>centimètre cube</strong> : 1 cm³.<br>Ce solide est formé de 5 cubes. Son volume est 5 cm³.', K.solid([[[2, 1, 1, 1]]], { bh: 76, s: 34 })],
    ['Couche par couche', 'Je compte les cubes de la couche du bas. Il y a 3 rangées de 4 cubes :<br>3 × 4 = 12<br>Ce pavé a 2 couches identiques :<br>2 × 12 = 24<br>Son volume est 24 cm³.', K.solid([K.block(4, 3, 2)], { bh: 104 })]],
  walk: [['Un escalier', 'Chaque cube a 1 cm d’arête. Quel est le volume de cet escalier ?', ['Couche du bas : 2 rangées de 3 cubes, donc 6 cubes.', 'Couche du milieu : 4 cubes. Couche du haut : 2 cubes.', 'J’ajoute les trois couches :<br>6 + 4 + 2 = 12<br>Le volume est 12 cm³.'], K.solid([[[3, 2, 1], [3, 2, 1]]], { bh: 104 })],
    ['Lequel est le plus grand ?', 'Les cubes sont identiques. Quel solide a le plus grand volume ?', ['Solide A : 3 couches de 2 cubes.<br>3 × 2 = 6', 'Solide B : 1 couche de 8 cubes.', 'Le solide B a le plus grand volume. Le solide le plus haut n’est pas toujours le plus grand.'], K.solid([K.block(1, 2, 3), K.block(4, 2, 1)], { bh: 96 })]],
  kinds: ['a7', 'b7'], more: ['c7', 'd7', 'e7'], write: [true, false],
  trap: [['Nour compte les cubes qu’elle voit sur ce pavé. Elle trouve 10 cm³.<br>C’est faux : 2 cubes sont cachés à l’arrière.<br>La couche du bas contient 6 cubes. Il y a 2 couches :<br>2 × 6 = 12<br>Le volume est 12 cm³.', K.solid([K.block(3, 2, 2)], { bh: 84 })]],
  cloze: [['L’unité « cm³ » se lit « centimètre {{a}} ».', 'cube', ['carré', 'triple', 'rond'], 'Ex. : 6 cm³ pour un solide de 6 petits dés de 1 cm.'],
    ['Un pavé a 3 couches de 8 cubes. Il contient {{a}} cubes.', '24', ['11', '16', '38'], 'Ex. : 2 couches de 10 cubes, 20 cubes en tout.']],
  note: ['le volume en cubes', ['<strong>Titre :</strong> Le volume en cubes.', 'Un cube de 1 cm d’arête a un volume de [[1 cm³]].', 'Je compte les cubes [[couche]] par couche.', 'Je n’oublie pas les cubes [[cachés]].', 'Ex. : 3 couches de 10 cubes.<br>3 × 10 = 30', 'Le volume est 30 cm³.']],
  check: [['Chaque cube a 1 cm d’arête. Quel est le volume de ce pavé ?', ['30 cm³', '10 cm³', '22 cm³', '15 cm³'], 'La couche du bas contient 10 cubes, et il y a 3 couches : 3 × 10 = 30', 0, K.solid([K.block(5, 2, 3)], { bh: 96 })],
    ['Quel solide a le plus grand volume ?', ['Le solide A', 'Le solide B', 'Aucun : ils sont égaux', 'Impossible à savoir'], 'Solide A : 5 cubes en bas et 3 au-dessus, donc 8. Solide B : 6 cubes.', 0, K.solid([[[2, 1, 0], [2, 2, 1]], K.block(3, 2, 1)], { bh: 84 })],
    ['Quels pavés ont un volume de 24 cm³ ?', ['2 couches de 12 cubes', '4 couches de 6 cubes', '3 couches de 6 cubes', '2 couches de 10 cubes'], 'Avec des cubes de 1 cm³ : 2 × 12 = 24 et 4 × 6 = 24. Les autres volumes sont 18 cm³ et 20 cm³.', [0, 1]]]
})
];
aireTidy(L6); CHAPTERS.aire.course.push(...L6);
}
