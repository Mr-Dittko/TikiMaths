/* ===== 2 · DATA COURS « ANGLES, TRIANGLES ET QUADRILATÈRES », fin : 3e (an25 à an29, dont deux brevets), et fiche mémo. Notes : docs/contenu/angles_triangles_quadrilateres_lot6.md ===== */
{ const K = AngKit, grid = StatKit.grid;
  const deg = (n1, n2, T, o) => K.sims([...n1], [...n2], T, o);
  const flags = deg('ABC', 'DEF', [[0, 0], [10, 0], [3, 6.5]], { z: 0.7, a: [1, 2, 3], r2: 25, alt: 'Deux fanions triangulaires ABC et DEF. DEF est plus petit. Les angles de sommets A et D portent la même marque, ceux de B et E aussi, ceux de C et F aussi.' });
  const lens = deg('ABC', 'DEF', K._byLen([7, 5, 4]), { z: 1.5, s1: ['7 cm', '5 cm', '4 cm'], s2: ['10,5 cm', '7,5 cm', '6 cm'], alt: 'Triangle ABC : AB = 7 centimètres, BC = 5 centimètres, AC = 4 centimètres. Triangle DEF : DE = 10,5 centimètres, EF = 7,5 centimètres, DF = 6 centimètres.' });
  const find = deg('GHK', 'LMN', K._byLen([10, 8, 7]), { z: 0.7, a: [1, 2, 0], s1: ['10 cm', '8 cm'], s2: ['7 cm', '?'], r2: 15, alt: 'Triangles GHK et LMN, semblables. GH = 10 centimètres, HK = 8 centimètres, LM = 7 centimètres. MN est à trouver.' });
  // Brevet Polynésie, juin 2026 : ABC rectangle en B, CBF isocèle en B, BGF rectangle en G
  const line = o => K.fan([...'ABCFG'], [90, 32, 60], [3, 4, 4, 2], { more: [['A', 'C'], ['C', 'F'], ['F', 'G']], alt: 'Du point B partent les segments [BA], [BC], [BF] et [BG]. On a aussi tracé [AC], [CF] et [FG]. Les points A, B et G semblent alignés.', ...o });
  // Brevet métropole, juin 2026
  const fly = o => K.cross9([...'ABCDE'], [6.4, 4.8, 4.8, 3.6], { alt: 'Les segments [BD] et [CE] se coupent en A. AB = 6,4 centimètres, AC = AD = 4,8 centimètres, BC = 8 centimètres.', t: { AB: '6,4 cm', AC: '4,8 cm', AD: '4,8 cm', BC: '8 cm' }, rot: 25, bw: 230, ...o });
  const L = [
AngLesson('an25', '3e', 'Triangles semblables : les angles', 'même forme, taille différente', {
  aim: 'Tu sauras reconnaître deux triangles semblables avec leurs angles.',
  recall: [['Deux angles d’un triangle mesurent 40° et 75°. Combien mesure le troisième ?', ['65°', '115°', '75°', '35°'], '180 − 40 − 75 = 65'], ['Trois angles égaux deux à deux : ces triangles sont-ils égaux ?', ['Pas toujours', 'Oui, toujours', 'Non, jamais', 'Oui, s’ils sont rectangles'], 'Ils peuvent avoir des tailles différentes.']],
  see: [['Deux fanions', 'Ces deux fanions ont la même forme, mais pas la même taille.<br>On passe de l’un à l’autre en multipliant toutes les longueurs par un même nombre.<br>ABC et DEF sont des <strong>triangles semblables</strong>.', flags],
    ['Avec les angles', 'Deux triangles semblables ont leurs angles <strong>égaux deux à deux</strong>.<br>Et si deux triangles ont leurs angles égaux deux à deux, alors ils sont semblables.<br>Deux angles suffisent : le troisième se calcule avec la somme de 180°.']],
  walk: [['Ce sont d’autres angles…', 'ABC a un angle de 35° et un angle de 80°. DEF a un angle de 80° et un angle de 65°. Ces triangles sont-ils semblables ?', ['Troisième angle de ABC :<br>180 − 35 − 80 = 65', 'Troisième angle de DEF :<br>180 − 80 − 65 = 35', 'Les angles mesurent 35°, 65° et 80° dans les deux triangles.', 'ABC et DEF sont semblables.']],
    ['Deux triangles rectangles', 'L’un a un angle de 28°. L’autre a un angle de 62°. Ces triangles rectangles sont-ils semblables ?', ['Ils ont chacun un angle de 90°.', 'Troisième angle du premier :<br>90 − 28 = 62', 'Deux angles sont égaux deux à deux : 90° et 62°.', 'Ces triangles sont semblables.']]],
  kinds: ['a25', 'b25'], more: ['c25', 'd25', 'e25'], write: [false, true],
  proof: [['Pourquoi ? D’abord un calque', 'ABC et DEF ont les mêmes angles. DEF est le plus petit.<br>Je place M sur [AB] avec AM = DE.<br>Je trace la parallèle à (BC) passant par M. Elle coupe [AC] en N.<br>Les angles AMN et ABC sont correspondants, donc égaux.', K.small([...'ABCMN'], { bh: 118 })],
    ['Pourquoi ? Puis Thalès', 'AMN et DEF ont un côté égal et ses deux angles égaux : d’après le 3e cas, ils sont égaux.<br>D’après le théorème de Thalès, les côtés de AMN et de ABC sont proportionnels.<br>Donc ceux de DEF et de ABC aussi.<br><em>Propriété démontrée dans ce sens ; l’autre sens est admis.</em>']],
  trap: [['ABC a des angles de 50° et 70°. DEF a des angles de 70° et 60°.<br>Hugo écrit : « 50 n’est pas égal à 60, ils ne sont pas semblables. »<br>C’est faux : il manque le troisième angle.<br>180 − 50 − 70 = 60<br>Les angles sont les mêmes.']],
  cloze: [['Deux triangles {{a}} ont leurs angles égaux deux à deux.', 'semblables', ['rectangles', 'isocèles', 'alignés'], 'Ex. : 35°, 65° et 80° dans les deux triangles.'],
    ['Pour comparer, je calcule d’abord le troisième {{a}} de chaque triangle.', 'angle', ['côté', 'sommet', 'milieu'], 'Ex. : 180 − 35 − 80 = 65']],
  note: ['triangles semblables, les angles', ['<strong>Titre :</strong> Triangles semblables : les angles.', 'Deux triangles semblables ont la même [[forme]].', 'Leurs angles sont [[égaux]] deux à deux.', 'Pour le prouver, [[deux]] angles suffisent.', 'Ex. : avec 35° et 80°, le troisième angle mesure [[65°]].']],
  check: [['Un triangle a des angles de 45° et 60°. Lequel lui est semblable ?', ['Celui de 60° et 75°', 'Celui de 45° et 70°', 'Celui de 60° et 65°', 'Celui de 45° et 45°'], '180 − 45 − 60 = 75'],
    ['Quels triangles sont toujours semblables entre eux ?', ['Les triangles équilatéraux', 'Les triangles rectangles isocèles', 'Les triangles rectangles', 'Les triangles isocèles'], 'Leurs angles sont toujours les mêmes : 60° trois fois, ou 90°, 45° et 45°.', [0, 1]]]
}),
AngLesson('an26', '3e', 'Triangles semblables : les longueurs', 'des côtés proportionnels', {
  aim: 'Tu sauras reconnaître deux triangles semblables avec leurs longueurs.',
  recall: [['Combien vaut 9 ÷ 6 ?', ['1,5', '3', '1,3', '0,5'], '6 × 1,5 = 9'], ['Dans un triangle, où est le plus grand angle ?', ['En face du plus grand côté', 'En face du plus petit côté', 'Toujours en bas', 'Entre les deux grands côtés'], 'Plus le côté est grand, plus l’angle en face est ouvert.']],
  see: [['Des côtés proportionnels', 'Dans deux triangles semblables, les côtés qui se correspondent sont <strong>proportionnels</strong>.<br>Ici, chaque longueur de ABC est multipliée par 1,5.<br>Ce nombre est le <strong>rapport</strong>.', lens],
    ['Je range, puis je divise', `Petit avec petit, moyen avec moyen, grand avec grand :${grid(['ABC', '4 cm', '5 cm', '7 cm'], [['DEF', '6 cm', '7,5 cm', '10,5 cm']])}6 ÷ 4 = 1,5<br>7,5 ÷ 5 = 1,5<br>10,5 ÷ 7 = 1,5<br>Trois quotients égaux : les triangles sont semblables.`]],
  walk: [['Dans le désordre', 'Un triangle a pour côtés 9 cm, 5 cm et 6 cm. Un autre a pour côtés 12 cm, 18 cm et 10 cm. Compare ces triangles.', ['Je range : 5 ; 6 ; 9 et 10 ; 12 ; 18.', '10 ÷ 5 = 2<br>12 ÷ 6 = 2<br>18 ÷ 9 = 2', 'Les trois quotients sont égaux : ils sont semblables, de rapport 2.']],
    ['Un quotient différent', 'Un triangle a pour côtés 4 cm, 6 cm et 8 cm. Un autre a pour côtés 5 cm, 7,5 cm et 9 cm. Compare ces triangles.', ['5 ÷ 4 = 1,25<br>7,5 ÷ 6 = 1,25', '9 ÷ 8 = 1,125', 'Un quotient est différent : ils ne sont pas semblables.']]],
  kinds: ['a26', 'b26'], more: ['c26', 'd26', 'e26'], write: [false, true],
  trap: [['Un triangle a pour côtés 3 cm, 4 cm et 6 cm. Un autre a pour côtés 5 cm, 6 cm et 8 cm.<br>Lina ajoute 2 cm à chaque côté et répond : « Ils sont semblables. »<br>C’est faux : on compare des quotients, pas des différences.<br>6 ÷ 4 = 1,5<br>8 ÷ 6 ≈ 1,33']],
  cloze: [['Dans deux triangles semblables, les longueurs des côtés sont {{a}}.', 'proportionnelles', ['égales', 'parallèles', 'perpendiculaires'], 'Ex. : 4 ; 5 ; 7 et 6 ; 7,5 ; 10,5.'],
    ['Avant de diviser, je {{a}} les longueurs de chaque triangle.', 'range', ['ajoute', 'soustrais', 'mesure'], 'Ex. : 9 ; 5 ; 6 devient 5 ; 6 ; 9.']],
  note: ['triangles semblables, les longueurs', ['<strong>Titre :</strong> Triangles semblables : les longueurs.', 'Leurs côtés sont [[proportionnels]].', 'Je [[range]] les longueurs, puis je divise.', '6 ÷ 4 = 1,5<br>7,5 ÷ 5 = 1,5<br>10,5 ÷ 7 = 1,5', 'Trois quotients [[égaux]] : les triangles sont semblables.', 'Le rapport est [[1,5]].']],
  check: [['Un triangle a pour côtés 2 cm, 3 cm et 4 cm. Lequel lui est semblable ?', ['6 cm ; 9 cm ; 12 cm', '4 cm ; 5 cm ; 6 cm', '6 cm ; 9 cm ; 10 cm', '3 cm ; 4 cm ; 5 cm'], 'Chaque longueur est multipliée par 3.'],
    ['ABC et DEF sont semblables, dans cet ordre. Que peut-on affirmer ?', ['DE ÷ AB = EF ÷ BC', 'Les angles ABC et DEF sont égaux', 'AB = DE', 'DE − AB = EF − BC'], 'Quotients égaux et angles égaux. Les longueurs peuvent être différentes.', [0, 1]]]
}),
AngLesson('an27', '3e', 'Calculer une longueur', 'avec deux triangles semblables', {
  aim: 'Tu sauras calculer une longueur avec deux triangles semblables.',
  recall: [['Dans ce tableau de proportionnalité, 5 va avec 8. Quel nombre va avec 15 ?', ['24', '18', '23', '9,375'], '15 × 8 ÷ 5 = 24'], ['Les triangles RST et UVW sont semblables, dans cet ordre. Quel côté correspond à [ST] ?', ['[VW]', '[UV]', '[UW]', '[RS]'], 'S va avec V, et T va avec W.']],
  see: [['Un tableau suffit', `GHK et LMN sont semblables, dans cet ordre.${grid(['GHK', 'GH = 10', 'HK = 8'], [['LMN', 'LM = 7', 'MN = ?']])}Je multiplie en diagonale, puis je divise :<br>8 × 7 ÷ 10 = 5,6<br>MN = 5,6 cm`, find],
    ['Trois étapes', '① Je justifie : pourquoi les triangles sont semblables.<br>② J’écris dans un tableau les côtés qui se <strong>correspondent</strong>.<br>③ Je fais <strong>un seul calcul</strong>.<br>Puis je vérifie : dans le plus grand triangle, la longueur doit être plus grande.']],
  walk: [['Vu au brevet', 'Deux triangles rectangles sont semblables. Le premier a pour côtés 18 cm, 24 cm et 30 cm. Son côté de 24 cm correspond à un côté de 38,4 cm. Quel est le périmètre du second ?<br><em>(D’après le brevet, Amérique du Sud, novembre 2023)</em>', ['Rapport :<br>38,4 ÷ 24 = 1,6', 'Périmètre du premier :<br>18 + 24 + 30 = 72', 'Les longueurs sont multipliées par 1,6, le périmètre aussi :<br>72 × 1,6 = 115,2', 'Le périmètre du second est 115,2 cm.']],
    ['Avec les angles', 'Les angles de sommets R et U sont égaux, ceux de S et V aussi. RS = 12 cm, RT = 9 cm et UV = 8 cm. Combien mesure UW ?', ['Deux angles sont égaux deux à deux : RST et UVW sont semblables.', '[RS] correspond à [UV], et [RT] correspond à [UW].', '9 × 8 ÷ 12 = 6<br>UW = 6 cm']]],
  kinds: ['a27', 'b27'], more: ['c27', 'd27', 'e27'], write: [true, true],
  trap: [['ABC et DEF sont semblables, dans cet ordre. AB = 6 cm, DE = 9 cm et BC = 10 cm. Tom cherche EF :<br>10 × 6 ÷ 9 ≈ 6,7<br>C’est faux : DEF est le plus grand, EF doit dépasser 10 cm.<br>10 × 9 ÷ 6 = 15<br>EF = 15 cm']],
  cloze: [['J’écris dans un tableau les côtés qui se {{a}}.', 'correspondent', ['coupent', 'ressemblent', 'prolongent'], 'Ex. : [GH] avec [LM], et [HK] avec [MN].'],
    ['Si le second triangle est plus petit, son rapport est plus petit que {{a}}.', '1', ['0', '0,1', '0,5'], 'Ex. : 7 ÷ 10 = 0,7']],
  note: ['calculer avec des triangles semblables', ['<strong>Titre :</strong> Calculer avec des triangles semblables.', 'Je sais que deux angles sont égaux deux à deux.', 'Je conclus : les triangles sont [[semblables]].', 'J’écris les côtés qui se correspondent dans un [[tableau]].', 'Ex. : 8 × 7 ÷ 10 = [[5,6]]', 'Je vérifie : le grand triangle a les plus [[grandes]] longueurs.']],
  check: [['ABC et DEF sont semblables, dans cet ordre. AB = 4 cm, AC = 6 cm et DE = 10 cm. Combien mesure DF ?', ['15 cm', '12 cm', '2,4 cm', '16 cm'], '6 × 10 ÷ 4 = 15'],
    ['Le rapport entre deux triangles semblables est 3. Que peut-on dire du second triangle ?', ['Ses côtés sont 3 fois plus longs', 'Son périmètre est 3 fois plus grand', 'Ses angles sont 3 fois plus grands', 'Ses côtés ont 3 cm de plus'], 'Les longueurs sont multipliées par 3. Les angles ne changent pas.', [0, 1]]]
}),
AngLesson('an28', '3e', 'Brevet : alignés ou non ?', 'trois angles autour d’un point', {
  aim: 'Tu sauras résoudre en entier un exercice de brevet : prouver que trois points sont alignés, ou non.',
  recall: [['Un triangle est isocèle. Ses angles à la base mesurent 70°. Combien mesure le troisième ?', ['40°', '70°', '110°', '55°'], '180 − 2 × 70 = 40'], ['Dans un triangle rectangle, que vaut le cosinus d’un angle aigu ?', ['Côté adjacent ÷ hypoténuse', 'Côté opposé ÷ hypoténuse', 'Hypoténuse ÷ côté adjacent', 'Côté opposé ÷ côté adjacent'], 'L’hypoténuse est au dénominateur.']],
  see: [['L’énoncé', '<em>D’après le brevet, Polynésie, juin 2026, exercice 2.</em><br>AB = 3 cm, AC = 5 cm, BC = BF = 4 cm et BG = 2 cm.<br>L’angle BCF mesure 74°. BGF est rectangle en G.<br>Les points A, B et G sont-ils alignés ?', line({ bh: 128 })],
    ['Le plan', 'A, B et G sont alignés seulement si l’angle ABG est <strong>plat</strong>.<br>Il est formé de trois angles : ABC, CBF et FBG.<br>Je calcule chaque angle dans son triangle, puis j’ajoute.<br>La somme doit être exactement 180°.']],
  walk: [['Question 1 : l’angle CBF', 'BC = BF = 4 cm et l’angle BCF mesure 74°. Combien mesure l’angle CBF ?', ['BC = BF : le triangle CBF est isocèle en B.', 'Ses angles à la base sont égaux : l’angle CFB mesure 74° aussi.', '180 − 2 × 74 = 32<br>L’angle CBF mesure 32°.']],
    ['Question 2 : l’angle ABC', 'AB = 3 cm, BC = 4 cm et AC = 5 cm. Le triangle ABC est-il rectangle ?', ['AC² = 5² = 25', 'AB² + BC² = 3² + 4²<br>9 + 16 = 25', 'D’après la réciproque du théorème de Pythagore, ABC est rectangle en B.', 'L’angle ABC mesure 90°.']],
    ['Question 3 : conclure', 'BGF est rectangle en G, BG = 2 cm et BF = 4 cm. Les points A, B et G sont-ils alignés ?', ['Cosinus de l’angle FBG :<br>2 ÷ 4 = 0,5', 'Avec la touche cos⁻¹, l’angle FBG mesure 60°.', '90 + 32 + 60 = 182', 'L’angle ABG n’est pas plat : les points ne sont pas alignés.']]],
  kinds: ['a28', 'b28'], more: ['c28', 'd28', 'e28'], write: [false, true],
  trap: [['Sur la figure, A, B et G semblent alignés. Sara répond oui.<br>C’est faux : une figure ne prouve rien.<br>La somme des angles est 182°, pas 180°.<br>L’écart de 2° est trop petit pour se voir.', K.fan([...'ABCFG'], [90, 32, 60], [4, 4, 4, 4], { r: 34, bh: 118, t: ['90°', '32°', '60°'], alt: 'Du point B partent quatre segments. Angle ABC : 90 degrés. Angle CBF : 32 degrés. Angle FBG : 60 degrés. Les points A, B et G semblent alignés.' })]],
  cloze: [['Trois points sont alignés si l’angle formé est un angle {{a}}.', 'plat', ['droit', 'aigu', 'obtus'], 'Ex. : 90 + 30 + 60 = 180'],
    ['Pour prouver, je {{a}} les angles : je ne me fie pas à la figure.', 'calcule', ['regarde', 'devine', 'décalque'], 'Ex. : 90 + 32 + 60 = 182']],
  note: ['brevet, points alignés', ['<strong>Titre :</strong> Brevet : alignés ou non ?', 'Je calcule chaque angle de sommet B.', 'Triangle isocèle : 180 − 2 × [[angle à la base]].', 'Trois côtés connus : [[réciproque]] de Pythagore.', 'Triangle rectangle : [[cosinus]].', 'Alignés seulement si la somme est [[180°]].']],
  check: [['Trois angles de sommet B, côte à côte, mesurent 75°, 40° et 65°. Les points extrêmes sont-ils alignés avec B ?', ['Oui', 'Non, il manque 5°', 'Non, il y a 5° de trop', 'On ne peut pas savoir'], '75 + 40 + 65 = 180'],
    ['Quelles preuves sont acceptées pour dire qu’un angle est droit ?', ['La réciproque de Pythagore', 'Les deux autres angles font 90°', 'La figure le montre', 'Le triangle a l’air rectangle'], 'Une preuve s’appuie sur une propriété, jamais sur l’allure.', [0, 1]]]
}),
AngLesson('an29', '3e', 'Brevet : deux triangles semblables', 'Pythagore, Thalès, angles, aire', {
  aim: 'Tu sauras résoudre en entier un exercice de brevet avec deux triangles semblables.',
  recall: [['(BC) et (DE) sont parallèles. Une droite les coupe. Comment sont deux angles alternes-internes ?', ['Égaux', 'Droits', 'Supplémentaires', 'Différents'], 'C’est la propriété vue en 5e.'], ['Un triangle rectangle a pour côtés de l’angle droit 6 cm et 5 cm. Quelle est son aire ?', ['15 cm²', '30 cm²', '11 cm²', '22 cm²'], '6 × 5 ÷ 2 = 15']],
  see: [['L’énoncé', '<em>D’après le brevet, métropole, juin 2026, exercice 2.</em><br>Les droites (BC) et (DE) sont parallèles.<br>Les droites (BD) et (CE) se coupent en A.<br>AB = 6,4 cm, AC = AD = 4,8 cm et BC = 8 cm.', fly()]],
  walk: [['Question 1 : l’angle droit', 'Prouve que ABC est rectangle en A.', ['BC² = 8² = 64', '6,4² + 4,8² = 40,96 + 23,04<br>40,96 + 23,04 = 64', 'BC² = AB² + AC² : d’après la réciproque du théorème de Pythagore, ABC est rectangle en A.']],
    ['Question 2 : les longueurs', 'Calcule DE et AE.', ['(BC) et (DE) sont parallèles : j’utilise le théorème de Thalès.', '[AB] correspond à [AD] : 6,4 va avec 4,8.', '8 × 4,8 ÷ 6,4 = 6<br>DE = 6 cm', '4,8 × 4,8 ÷ 6,4 = 3,6<br>AE = 3,6 cm'], fly({ bh: 112 })],
    ['Question 3 : semblables', 'Prouve que ABC et ADE sont semblables.', ['Les angles ABC et ADE sont alternes-internes, et (BC) et (DE) sont parallèles : ils sont égaux.', 'Les angles BAC et DAE sont opposés par le sommet : ils sont égaux.', 'Deux angles sont égaux deux à deux : ABC et ADE sont semblables.'], fly({ t: {}, bh: 92 })],
    ['Question 4 : l’aire', 'Calcule l’aire du quadrilatère BCDE.', ['Il est formé de quatre triangles rectangles en A.', '6,4 × 4,8 ÷ 2 = 15,36<br>4,8 × 4,8 ÷ 2 = 11,52', '4,8 × 3,6 ÷ 2 = 8,64<br>3,6 × 6,4 ÷ 2 = 11,52', '15,36 + 11,52 + 8,64 + 11,52 = 47,04<br>L’aire est 47,04 cm².'], fly({ t: {}, side: true, sq: true, bh: 92 })]],
  kinds: ['a29', 'b29'], more: ['c29', 'd29', 'e29'], write: [true, true],
  trap: [['Pour l’aire du quadrilatère BCDE, Malo multiplie les deux diagonales :<br>11,2 × 8,4 = 94,08<br>C’est faux : il trouve l’aire du grand rectangle autour. Les quatre triangles en couvrent la moitié.<br>94,08 ÷ 2 = 47,04', K.fig({ pts: { B: [-6.4, 0], C: [0, -4.8], D: [4.8, 0], E: [0, 3.6] }, segs: [['B', 'D'], ['C', 'E'], ['B', 'C', { c: 'gs gn' }], ['C', 'D', { c: 'gs gn' }], ['D', 'E', { c: 'gs gn' }], ['E', 'B', { c: 'gs gn' }], ...[[[-6.4, -4.8], [4.8, -4.8]], [[4.8, -4.8], [4.8, 3.6]], [[4.8, 3.6], [-6.4, 3.6]], [[-6.4, 3.6], [-6.4, -4.8]]].map(([p, q]) => [p, q, { c: 'gh' }])], bw: 200, bh: 112, alt: 'Quadrilatère BCDE aux diagonales perpendiculaires, dans un rectangle en pointillés. Chaque triangle est la moitié d’un petit rectangle.' })]],
  cloze: [['Deux angles égaux deux à deux : les triangles sont {{a}}.', 'semblables', ['égaux', 'isocèles', 'rectangles'], 'Ex. : ABC et ADE.'],
    ['Pour calculer DE, j’utilise le théorème de {{a}}.', 'Thalès', ['Pythagore', 'Tiki', 'Gauss'], 'Ex. : 8 × 4,8 ÷ 6,4 = 6']],
  note: ['brevet, triangles semblables', ['<strong>Titre :</strong> Brevet : deux triangles semblables.', 'Angle droit : réciproque de [[Pythagore]].', 'Longueur : théorème de [[Thalès]].', 'Semblables : je cite [[deux]] égalités d’angles.', 'Parallèles : angles [[alternes-internes]] égaux.', 'Aire : j’ajoute les aires des [[triangles rectangles]].']],
  check: [['Dans l’exercice, AB = 6,4 cm et AD = 4,8 cm. Quel est le rapport, de ABC vers ADE ?', ['0,75', '1,6', '1,25', '0,5'], '4,8 ÷ 6,4 = 0,75'],
    ['Quels arguments prouvent que ABC et ADE sont semblables ?', ['Deux angles alternes-internes égaux', 'Deux angles opposés par le sommet', 'La même aire', 'Un côté commun'], 'Avec ces deux égalités, les angles sont égaux deux à deux.', [0, 1]]]
}),
{ id: 'anm', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e (1)', parts: [
    { lid: 'an1', html: '• Angle ABC : le sommet B est au milieu.' },
    { lid: 'an2', html: '• Rapporteur : le centre sur le sommet, le zéro sur un côté.' },
    { lid: 'an3', html: '• Deux angles opposés par le sommet sont égaux.' },
    { lid: 'an4', html: '• La bissectrice partage un angle en deux angles égaux.' },
    { lid: 'an5', html: '• Trois longueurs : compas. Un angle : rapporteur.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e (2)', parts: [
    { lid: 'an6', html: '• Somme des angles d’un triangle : 180°' },
    { lid: 'an7', html: '• Triangle isocèle : deux angles égaux. Équilatéral : trois angles de 60°.' },
    { lid: 'an8', html: '• Médiatrice de [AB] : les points à égale distance de A et de B.' },
    { lid: 'an9', html: '• Les médiatrices se coupent au centre du cercle circonscrit.' },
    { lid: 'an10', html: '• Je lis le codage : marques égales, longueurs égales.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 5e (1)', parts: [
    { lid: 'an11', html: '• Alternes-internes : entre les droites, de part et d’autre de la sécante.' },
    { lid: 'an12', html: '• Droites parallèles : angles alternes-internes égaux, correspondants égaux.' },
    { lid: 'an13', html: '• Angles alternes-internes égaux : droites parallèles.' },
    { lid: 'an14', html: '• J’enchaîne : une propriété par étape.' },
    { lid: 'an15', html: '• Triangle possible : le plus grand côté est plus petit que la somme des deux autres.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 5e (2)', parts: [
    { lid: 'an16', html: '• Hauteur : angle droit. Médiane : milieu du côté opposé.' },
    { lid: 'an17', html: '• Parallélogramme : côtés opposés égaux, diagonales de même milieu.' },
    { lid: 'an18', html: '• Pour prouver : côtés opposés ou diagonales.' },
    { lid: 'an19', html: '• Rectangle : diagonales égales. Losange : diagonales perpendiculaires.' },
    { lid: 'an20', html: '• D’abord un parallélogramme, puis rectangle ou losange.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'an21', html: '• Triangles égaux : superposables.' },
    { lid: 'an22', html: '• Trois cas d’égalité : trois côtés ; deux côtés et l’angle compris ; un côté et ses deux angles.' },
    { lid: 'an23', html: '• Pour prouver une égalité : je compare deux triangles.' },
    { lid: 'an24', html: '• Avec Scratch, je tourne de 180° moins l’angle.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
    { lid: 'an25', html: '• Triangles semblables : angles égaux deux à deux.' },
    { lid: 'an26', html: '• Triangles semblables : côtés proportionnels.' },
    { lid: 'an27', html: '• J’écris les côtés qui se correspondent dans un tableau.' },
    { lid: 'an28', html: '• Points alignés : la somme des angles est exactement 180°.' },
    { lid: 'an29', html: '• Au brevet : une propriété citée à chaque question.' }] }
] }
];
angTidy(L); CHAPTERS.ang.course.push(...L);
CHAPTERS.ang.programme += ' Niveau 3e : triangles semblables, exercices de brevet (programme de cycle 4, 2020).'; }
