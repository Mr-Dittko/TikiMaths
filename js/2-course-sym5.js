/* ===== 2 · DATA COURS « SYMÉTRIES ET TRANSFORMATIONS » : 3e, sy20 à sy22 (choisir la transformation, deux brevets) et fiche mémo sym0. Notes : docs/contenu/symetries_transformations_lot5.md ===== */
{ const K = SymKit, flag = [[0, 0], [0, 3], [2, 3], [2, 2], [1, 2], [1, 0]], red = f => K._red2(f);
  // Deux figures d'un même quadrillage : figure 1 et son image
  const pair = (M, N, o) => K.sheet({ s: o.s || 17, panels: [{ w: o.w || 12, h: o.h || 5, grid: true, halo: true, ...(o.axis ? { axis: { k: 'v', c: o.axis }, name: '(d)' } : {}), polys: [[M, 'gs'], [N, 'gsi']], segs: o.segs || [], centers: o.O ? [[o.O, 'O', o.oat || [0, 16]]] : [], dots: o.dots || [], texts: (o.texts || []).map(([p, t]) => [p, t, 'gv ghl']) }], alt: o.alt, info: { M, N, O: o.O, axis: o.axis } });
  const F1 = K.move(flag, 1, 1), tri = [[1, 1], [4, 1], [2, 4]], O2 = [6, 3], tri2 = tri.map(p => K.half(O2, p)), F3 = K.move(flag, 1, 1), mir = c => F3.map(([x, y]) => [2 * c - x, y]);
  const penta = o => K.nest(5, 0.75, [...'ABCDE'], [...'HIJF'], { alt: 'Pentagone régulier ABCDE et son image AHIJF, plus petite, par l’homothétie de centre A. A, H et B sont alignés. A, F et E aussi.', ...o });
  // Dix pentagones emboîtés, de sommet commun A
  const ten = (() => { const P = [[0, 0], [1, 0]]; for (let i = 2, t = 0; i < 5; i++) { t += 72; const [x, y] = P[i - 1]; P.push([x + Math.cos(t * Math.PI / 180), y + Math.sin(t * Math.PI / 180)]); } const d = 0.32, L = Array.from({ length: 10 }, (_, k) => P.map(([x, y]) => [d + x * 0.75 ** k, y * 0.75 ** k])); return K.sheet({ s: 40, panels: [{ w: 1.65, h: 1.56, polys: L.map((l, k) => [l, k ? 'gsn' : 'gs']) }], alt: 'Dix pentagones réguliers emboîtés, qui ont un sommet en commun. Chacun est plus petit que le précédent.', info: { L } }); })();

const L = [
SymLesson('sy20', '3e', 'Quelle transformation ?', 'trois questions pour choisir', { wide: true,
  aim: 'Tu sauras reconnaître une transformation parmi cinq, et la décrire en entier.',
  recall: [['Quelle transformation retourne une figure, comme un miroir ?', ['La symétrie axiale', 'La symétrie centrale', 'La translation', 'La rotation'], 'C’est comme un pli le long de l’axe.'], ['Une homothétie a pour rapport 1,8. L’image est :', ['plus grande', 'plus petite', 'de même taille', 'retournée'], '1,8 est plus grand que 1 : la figure est agrandie.']],
  see: [['Trois questions', '① La taille change ? C’est une <strong>homothétie</strong>.<br>② La figure est retournée, comme dans un miroir ? C’est une <strong>symétrie axiale</strong>.<br>③ La figure a tourné ?<br>• Non : c’est une <strong>translation</strong>.<br>• D’un demi-tour : c’est une <strong>symétrie centrale</strong>.<br>• D’un autre angle : c’est une <strong>rotation</strong>.'],
    ['Que faut-il préciser ?', '• Symétrie axiale : son axe<br>• Symétrie centrale : son centre<br>• Translation : un point et son image<br>• Rotation : son centre, son angle, son sens<br>• Homothétie : son centre et son rapport<br>Sans ces précisions, on ne peut pas construire l’image.']],
  walk: [['Trouver et décrire', 'Quelle transformation transforme la figure 1 en la figure 2 ?', ['La taille est la même : ce n’est pas une homothétie.', 'La figure 2 n’est pas retournée, et elle n’a pas tourné.', 'C’est une translation. Je choisis un sommet et son image : A et B.', 'C’est la translation qui transforme A en B.'], pair(F1, K.move(F1, 7, 1), { h: 6, s: 15, dots: [[[1, 1], 'A', [-10, 5]], [[8, 2], 'B', [-10, 5]]], texts: [[[2, 3.5], '1'], [[9, 4.5], '2']], alt: 'Quadrillage. Le drapeau 1 et le drapeau 2 ont la même taille et sont dans le même sens. A est un sommet du drapeau 1. B est le même sommet du drapeau 2.' })],
    ['Vu au brevet', 'Quelle transformation transforme ABC en EDF ?<br><em>(D’après le brevet, Amérique du Sud, novembre 2026)</em>', ['La taille est la même.', 'ABC a fait un demi-tour : la pointe C est en haut, la pointe F est en bas.', 'O est le milieu de [AE], de [BD] et de [CF].', 'C’est la symétrie de centre O.'], pair(tri, tri2, { h: 6, s: 15, O: O2, dots: [[tri[0], 'A', [-10, 6]], [tri[1], 'B', [11, 8]], [tri[2], 'C', [-9, -4]], [tri2[0], 'E', [10, 0]], [tri2[1], 'D', [-11, -2]], [tri2[2], 'F', [11, 9]]], alt: 'Quadrillage. Le triangle ABC est à gauche de O, le triangle EDF est à droite. O est le milieu de [AE], de [BD] et de [CF].' })]],
  kinds: ['a20', 'b20'], more: ['c20', 'd20', 'e20'], write: [false, false],
  trap: [['Iris répond : « C’est une symétrie axiale. »<br>C’est vrai, mais incomplet : quel est l’<strong>axe</strong> ?<br>La droite (e) ne convient pas : elle est trop près de la figure 1.<br>La bonne réponse est : la symétrie d’axe (d).', pair(F3, mir(6), { h: 5, s: 17, axis: 6, segs: [[[4, -0.25], [4, 5.25], 'gk']], texts: [[[4, 5.4], '(e)'], [[2, 3.5], '1'], [[10, 3.5], '2']], alt: 'Quadrillage. Deux drapeaux retournés l’un par rapport à l’autre. La droite (d) est à la même distance des deux drapeaux. La droite (e) est plus près du drapeau 1.' })]],
  cloze: [['Si la taille change, c’est une {{a}}.', 'homothétie', ['rotation', 'translation', 'symétrie'], 'Ex. : une photo agrandie.'], ['Pour décrire une rotation, je donne le centre, l’angle et le {{a}}.', 'sens', ['rapport', 'milieu', 'côté'], 'Ex. : comme les aiguilles d’une montre.']],
  note: ['choisir la transformation', ['<strong>Titre :</strong> Quelle transformation ?', 'La taille change : [[homothétie]] (centre, rapport).', 'Figure retournée : [[symétrie axiale]] (axe).', 'Figure qui glisse : [[translation]] (un point et son image).', 'Demi-tour : [[symétrie centrale]] (centre).', 'Autre angle : [[rotation]] (centre, angle, sens).']],
  check: [['Une figure et son image ont la même taille. La figure a tourné de 45° autour de K. Que manque-t-il pour décrire la rotation ?', ['Le sens', 'Le centre', 'L’angle', 'Rien'], 'Le centre est K et l’angle est 45°, mais on peut tourner dans deux sens.'],
    ['L’image d’un segment de 4 cm est un segment de 4 cm, qui n’est pas parallèle au premier. Quelles transformations sont possibles ?', ['Une rotation', 'Une symétrie axiale', 'Une translation', 'Une homothétie de rapport 2'], 'Une translation donne un segment parallèle. L’homothétie de rapport 2 donne 8 cm.', [0, 1]]]
}),
SymLesson('sy21', '3e', 'Brevet : le motif en losanges', 'quatre transformations et Scratch', { wide: true,
  aim: 'Tu sauras résoudre en entier un exercice de brevet : quatre transformations, puis un programme Scratch.',
  recall: [['Quel angle faut-il pour faire un demi-tour ?', ['180°', '90°', '360°', '60°'], 'La moitié d’un tour : 360 ÷ 2 = 180'], ['Un losange a un angle de 60°. Combien mesure l’angle voisin ?', ['120°', '60°', '30°', '300°'], 'Deux angles voisins d’un losange : 180 − 60 = 120']],
  see: [['L’énoncé', '<em>D’après le brevet, Polynésie, septembre 2025.</em><br>Ce motif vient d’un mur du palais de l’Alhambra, en Espagne.<br>Il est formé de 12 losanges superposables, de côté 5 cm.', K.motif12({ s: 40 })],
    ['Se repérer', 'Les losanges 1, 3, 5, 7, 9 et 11 touchent A. Ils partagent un tour complet en six :<br>360 ÷ 6 = 60<br>Autour de A, d’un losange au suivant, on tourne de 60°.<br>Je travaille avec les losanges, un par un : je cherche où va chacun.']],
  walk: [['Questions 1 et 2', 'Image du losange 1 par la symétrie de centre A ? Image du losange 3 par la symétrie d’axe (AF) ?', ['Demi-tour autour de A : le losange 1 arrive sur le losange 7.', 'L’axe (AF) passe entre les losanges 3 et 5.', 'Je plie le long de (AF) : le losange 3 arrive sur le losange 5.'], K.motif12({ s: 34, pts: 'F', axe: 120, hi: { 3: 'gs', 5: 'gsi' }, alt: 'Losanges 3 et 5 coloriés. Le segment [AF] est tracé.' })],
    ['Question 3', 'Une rotation de centre A transforme le losange 3 en le losange 11. Quelle est l’image du losange 7 ?', ['Je tourne dans le sens des aiguilles d’une montre : de 3 à 1, puis de 1 à 11.', '2 × 60 = 120<br>L’angle est 120°.', 'Je tourne le losange 7 de 120°, dans le même sens : il arrive sur le losange 3.'], K.motif12({ s: 32, pts: '', hi: { 3: 'gs', 11: 'gsi' }, alt: 'Losanges 3 et 11 coloriés.' })],
    ['Question 4', 'Quelle est l’image du losange 8 par la translation qui transforme A en E ?', ['De A à E, on monte tout droit.', 'Le losange 8 fait le même trajet, sans tourner.', 'Il arrive sur le losange 5.'], K.motif12({ s: 36, pts: 'E', hi: { 8: 'gs', 5: 'gsi' }, alt: 'Losanges 8 et 5 coloriés. E est au-dessus de A, en haut du motif.' })],
    ['L’hexagone avec Scratch', `Les losanges 1, 2 et 3 forment un hexagone régulier. Que faut-il écrire, avec 10 pas pour 1 cm ?${K.bloc('hexagone', null, [['a', null], ['t', null]])}`, ['Un hexagone a 6 côtés : je répète 6 fois.', 'Côté de 5 cm :<br>5 × 10 = 50<br>J’avance de 50 pas.', 'Je tourne de :<br>360 ÷ 6 = 60', 'Pour le motif entier, je répète 6 fois : hexagone, puis tourner de 60°.']]],
  kinds: ['a21', 'b21'], more: ['c21', 'd21', 'e21'], write: [false, false],
  trap: [['Question 3 : Ali tourne le losange 7 de 120°, mais dans l’autre sens. Il trouve le losange 11.<br>C’est faux : je garde le <strong>même sens</strong> que de 3 à 11.<br>De 3 à 11, on passe par 1.<br>De 7, on passe par 5 et on arrive en 3.', K.motif12({ s: 34, pts: '', hi: { 7: 'gs', 3: 'gsi' }, alt: 'Losanges 7 et 3 coloriés.' })]],
  cloze: [['Un losange et son image sont {{a}}.', 'superposables', ['alignés', 'perpendiculaires', 'agrandis'], 'Ex. : dans le motif, tous les côtés mesurent 5 cm.'], ['Pour tracer le motif, on répète 6 fois l’hexagone en tournant autour du {{a}} A.', 'point', ['losange', 'segment', 'côté'], 'Ex. : 6 × 60 = 360']],
  note: ['brevet, le motif en losanges', ['<strong>Titre :</strong> Brevet : le motif en losanges.', 'Symétrie centrale : je fais un [[demi-tour]] autour de A.', 'Symétrie axiale : je [[plie]] le long de l’axe.', 'Rotation : je garde le même [[angle]] et le même [[sens]].', 'Translation : même [[trajet]] pour tous les points.', 'Scratch : je tourne de 360 ÷ [[nombre de côtés]].']],
  check: [['Six losanges partagent un tour complet autour de A : 1, 2, 3, 4, 5, 6, dans l’ordre. Quelle est l’image du losange 2 par la symétrie de centre A ?', ['Le losange 5', 'Le losange 4', 'Le losange 6', 'Le losange 3'], 'Un demi-tour, c’est trois losanges plus loin : 2 + 3 = 5'],
    [`Quelles phrases sont vraies pour ce bloc ?${K.bloc('figure', 4, [['a', 70], ['t', 90]])}`, ['Il trace un carré', 'Côté : 70 pas', 'Il trace un losange de 60°', 'Il trace 70 pas en tout'], 'Quatre côtés de 70 pas et quatre angles droits.', [0, 1]]]
}),
SymLesson('sy22', '3e', 'Brevet : les pentagones emboîtés', 'homothétie, aire, angle et Scratch', { wide: true,
  aim: 'Tu sauras résoudre en entier un exercice de brevet : homothétie, longueur, aire, angle et Scratch.',
  recall: [['Combien vaut 3/4 en écriture décimale ?', ['0,75', '3,4', '1,33', '0,34'], '3 ÷ 4 = 0,75'], ['Une homothétie a pour rapport 0,2. Par combien les aires sont-elles multipliées ?', ['0,04', '0,2', '0,4', '0,02'], '0,2 × 0,2 = 0,04']],
  see: [['L’énoncé', '<em>D’après le brevet, Amérique du Sud, novembre 2026.</em><br>ABCDE est un pentagone régulier de côté 20 cm. Son aire est environ 688,19 cm². L’angle ABC mesure 108°.<br>AHIJF est son image par l’homothétie de centre A et de rapport 3/4.<br>A, H, B et M sont alignés dans cet ordre.', penta({ m: true, bh: 120 })],
    ['Le plan', 'Le rapport est plus petit que 1 : AHIJF est une réduction.<br>• Une longueur : je multiplie par le rapport.<br>• Une aire : je multiplie par le carré du rapport.<br>• Un angle ne change pas.<br>La forme est la même : AHIJF est aussi un pentagone régulier.']],
  walk: [['Questions 1 et 2', 'Combien mesure un côté de AHIJF ? Quelle est l’aire de AHIJF, au centième près ?', ['Côté de départ : 20 cm. Rapport : 3/4<br>20 × 0,75 = 15<br>Un côté mesure 15 cm.', 'Aire : je multiplie par le carré du rapport.<br>0,75 × 0,75 = 0,5625', '688,19 × 0,5625 ≈ 387,11<br>L’aire de AHIJF est environ 387,11 cm².']],
    ['Question 3', 'Combien mesure l’angle MBC ?', ['A, B et M sont alignés : l’angle ABM est plat, il mesure 180°.', 'L’angle ABC mesure 108°.', '180 − 108 = 72<br>L’angle MBC mesure 72°.'], penta({ m: true, bh: 112 })],
    ['Scratch : dix pentagones', `Le plus grand côté mesure 200 pas. Que faut-il écrire ?${K.loops('pentagone', null, null, '3 / 4')}`, ['Le premier côté mesure 200 pas : « mettre côté à 200 ».', 'Il y a 10 pentagones : je répète 10 fois.', 'Dans le bloc « pentagone », je répète 5 fois : avancer de « côté » pas, tourner de 72°.'], ten]],
  kinds: ['a22', 'b22'], more: ['c22', 'd22', 'e22'], write: [true, true],
  trap: [[`Hugo place « mettre côté à côté × 3 / 4 » <strong>avant</strong> le bloc « pentagone ».<br>Son plus grand pentagone est alors trop petit :<br>200 × 0,75 = 150<br>Il faut d’abord tracer, puis réduire.${K.loops('pentagone', 200, 10, '3 / 4')}`]],
  cloze: [['AHIJF est une {{a}} de ABCDE.', 'réduction', ['rotation', 'symétrie', 'translation'], 'Ex. : un côté passe de 20 cm à 15 cm.'], ['Pour l’aire, je multiplie par le {{a}} du rapport.', 'carré', ['double', 'cube', 'quart'], 'Ex. : 0,75 × 0,75 = 0,5625']],
  note: ['brevet, les pentagones', ['<strong>Titre :</strong> Brevet : les pentagones emboîtés.', 'Longueur : je multiplie par le [[rapport]].', 'Aire : je multiplie par le [[carré]] du rapport.', 'Angle MBC : A, B et M sont alignés, donc<br>180 − 108 = [[72]]', 'Scratch : je trace, [[puis]] je réduis le côté.']],
  check: [['Des pentagones sont emboîtés. Le premier a des côtés de 200 pas. À chaque fois, le côté est multiplié par 0,75. Combien mesure le côté du troisième ?', ['112,5 pas', '150 pas', '100 pas', '84,375 pas'], '200 × 0,75 = 150, puis 150 × 0,75 = 112,5'],
    ['ABCDE est régulier et AB = 20 cm. Son image est AHIJF, par l’homothétie de centre A et de rapport 3/4. Quelles égalités sont vraies ?', ['HB = 5 cm', 'AF = 15 cm', 'HB = 15 cm', 'AF = 20 cm'], 'AH = 15 cm et 20 − 15 = 5. [AF] est un côté de AHIJF.', [0, 1]]]
}),
{ id: 'sym0', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e', parts: [
    { lid: 'sy1', html: '• Symétrie axiale : les deux figures se superposent par pliage le long de l’axe.' },
    { lid: 'sy2', html: '• Axes de symétrie : rectangle 2, losange 2, carré 4.' },
    { lid: 'sy3', html: '• Quadrillage : même distance de chaque côté de l’axe, à angle droit.' },
    { lid: 'sy4', html: '• L’axe est la médiatrice de [MM′].' },
    { lid: 'sy5', html: '• La symétrie conserve les longueurs et les angles.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 5e', parts: [
    { lid: 'sy6', html: '• Symétrie centrale : un demi-tour autour d’un point.' },
    { lid: 'sy7', html: '• Le centre O est le milieu de [MM′].' },
    { lid: 'sy8', html: '• Demi-tour : une droite et son image sont parallèles.' },
    { lid: 'sy9', html: '• Centre de symétrie : la figure se superpose à elle-même après un demi-tour.' },
    { lid: 'sy10', html: '• Je précise toujours l’axe ou le centre.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'sy11', html: '• Translation : la figure glisse sans tourner.' },
    { lid: 'sy12', html: '• A donne B et C donne D : ABDC est un parallélogramme.' },
    { lid: 'sy13', html: '• Une droite et son image sont parallèles.' },
    { lid: 'sy14', html: '• Frise, pavage : je refais le même trajet pour chaque motif.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e (1)', parts: [
    { lid: 'sy15', html: '• Rotation : un centre, un angle, un sens.' },
    { lid: 'sy16', html: '• Rosace de 6 motifs : 360 ÷ 6 = 60' },
    { lid: 'sy17', html: '• Homothétie de rapport 3 : OM′ = 3 × OM, à partir du centre O.' },
    { lid: 'sy18', html: '• Rapport négatif : l’image est de l’autre côté du centre.' },
    { lid: 'sy19', html: '• Rapport k : longueurs × k, aires × k², volumes × k³.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e (2)', parts: [
    { lid: 'sy20', html: '• Pour choisir : la taille, le retournement, puis l’angle.' },
    { lid: 'sy21', html: '• Rotation : même angle et même sens pour chaque motif.' },
    { lid: 'sy22', html: '• Au brevet : longueur × rapport, aire × carré du rapport.' }] }
] }
];
symTidy(L); CHAPTERS.sym.course.push(...L); }
