/* ===== 2 · DATA COURS « PYTHAGORE » : 4e, py1 à py6 (la suite arrive par lots). Texte de Gemini corrigé : docs/contenu/pythagore_lot_4e.md ===== */
// Format : objectif, rappel, découverte, pas à pas, (deuxième idée), deux exercices, (propriété), piège, texte à trous, bilan, quiz.
// `more` : modèles ajoutés à la série d'exercices de la leçon
const PythLesson = (id, level, title, goal, d) => { const Q = ([p, c, e, a, fig]) => ({ p, c, a: a || 0, e, ...(fig ? { fig } : {}) }), F = fig => (fig ? { fig } : {}); return { id, level, title, goal, pages: [
  { t: 'text', k: 'goal', html: d.aim },
  { t: 'quiz', title: 'Rappel', grid: true, qs: d.recall.map(Q) },
  { t: 'text', k: 'discover', title: d.see[0], html: d.see[1], ...F(d.see[2]) },
  ...(d.also ? [{ t: 'text', k: 'discover', title: d.also[0], html: d.also[1], ...F(d.also[2]) }] : []),
  { t: 'steps', title: d.walk[0], intro: d.walk[1], steps: d.walk[2], ...F(d.walk[3]) },
  { t: 'try', spec: { pyth: d.kinds[0] }, serie: { pyth: [d.kinds[0], ...d.more] }, grid: true, label: 'À toi', write: !!d.write },
  { t: 'try', spec: { pyth: d.kinds[1] }, write: id !== 'py1', stepQ: true, compact: true, grid: true, label: 'À toi : par étapes' },
  ...(Array.isArray(d.proof) ? d.proof.map(([title, html, fig]) => ({ t: 'text', k: 'proof', title, html, ...F(fig) })) : d.proof ? [{ t: 'text', k: 'proof', html: d.proof }] : []),   // une démonstration peut avoir plusieurs écrans
  { t: 'text', k: 'trap', html: d.trap[0], ...F(d.trap[1]) },
  { t: 'cloze', title: 'Je prépare mon bilan', parts: d.cloze.map(([text, w, distract, ex]) => ({ text, blanks: { a: w }, distract, ex })) },
  { t: 'cahier', title: 'Bilan : ' + d.note[0], lines: d.note[1], ...F(d.note[2]) },
  { t: 'quiz', title: 'Je vérifie', grid: true, qs: d.check.map(Q) }
] }; };
{ const T = o => PythKit.triFig(o), S = l => PythKit.sqFig(l), LT = (...l) => PythKit.LT(...l);
CHAPTERS.pyth.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un dessin, un exemple, puis à toi.';
CHAPTERS.pyth.course = [
PythLesson('py1', '4e', 'Reconnaître l’hypoténuse', 'repérer les côtés d’un triangle rectangle', {
  aim: 'Tu sauras repérer l’hypoténuse d’un triangle rectangle, même quand le triangle est tourné. Tu sauras aussi nommer les côtés de l’angle droit.',
  recall: [['Combien mesure un angle droit ?', ['90°', '45°', '60°', '180°'], 'Un angle droit mesure toujours 90 degrés.'], ['Sur un dessin, quel signe indique un angle droit ?', ['Un petit carré', 'Un petit arc', 'Deux petits traits', 'Une croix'], 'Le petit carré placé au sommet code un angle droit.']],
  see: ['En face de l’angle droit', '① Le petit carré est au sommet F : l’angle droit est en F.<br>② Le côté en face de F est [EG]. C’est l’<strong>hypoténuse</strong>.<br>③ [EF] et [FG] se touchent en F. Ce sont les <strong>côtés de l’angle droit</strong>.', T({ n: ['F', 'G', 'E'], a: 40, b: 58, r: 90 })],
  walk: ['Un triangle tourné', '', ['Je repère le sommet de l’angle droit : le petit carré est en M.', 'Je regarde le côté en face de M : c’est [KL].', 'Je conclus : l’hypoténuse est [KL]. Les côtés de l’angle droit sont [KM] et [LM].'], T({ n: ['M', 'K', 'L'], a: 40, b: 50, r: 231.34 })],
  kinds: ['a1', 'b1'], more: ['c1', 'd1'],
  trap: ['Léo choisit [BC], « parce que ce côté est penché ». C’est faux : [BC] touche l’angle droit en B.<br>En face de B, il y a [AC] : c’est l’hypoténuse.<br>On vérifie : l’hypoténuse est toujours le côté le plus long. Ici, 53 cm est la plus grande longueur.<br><em>Propriété admise, vérifiée sur un exemple.</em>', T({ n: ['B', 'A', 'C'], a: 28, b: 45, r: 121.89, s: -1, len: { RP: '28 cm', RQ: '45 cm', PQ: '53 cm' } })],
  cloze: [['L’hypoténuse est le côté {{a}} à l’angle droit.', 'opposé', ['voisin', 'égal', 'parallèle'], 'Ex. : dans le triangle EFG rectangle en F, c’est le côté en face de F.'],
    ['L’hypoténuse est le côté le plus {{a}} du triangle rectangle.', 'long', ['court', 'droit', 'horizontal'], 'Ex. : les côtés mesurent 12 cm, 35 cm et 37 cm. L’hypoténuse mesure 37 cm.']],
  note: ['l’hypoténuse', ['<strong>Titre :</strong> L’hypoténuse d’un triangle rectangle.', 'L’[[hypoténuse]] est le côté opposé à l’angle droit.', 'C’est toujours le côté le plus long.', 'Les deux autres côtés sont les [[côtés de l’angle droit]].', 'Exemple : le triangle ABC est rectangle en A. Son hypoténuse est [BC].'], T({ n: ['A', 'B', 'C'], a: 36, b: 56, r: 270 })],
  check: [['Le triangle MNP est rectangle en P. Quelle est l’hypoténuse ?', ['[MN]', '[MP]', '[NP]', 'Le point P'], 'C’est le côté en face de P.'], ['Un triangle rectangle a des côtés de 33 cm, 56 cm et 65 cm. Quelle est la longueur de l’hypoténuse ?', ['65 cm', '33 cm', '56 cm', '89 cm'], 'L’hypoténuse est le côté le plus long.'],
    ['Le triangle IJK est rectangle en J. Quelles affirmations sont vraies ?', ['[IK] est l’hypoténuse', '[IJ] est un côté de l’angle droit', '[IJ] est l’hypoténuse', '[IK] est le côté le plus court'], 'L’hypoténuse [IK] est en face de J, et [IJ] touche l’angle droit.', [0, 1]]]
}),
PythLesson('py2', '4e', 'Carrés parfaits et racine carrée', 'retrouver le côté d’un carré', {
  aim: 'Tu connaîtras les carrés parfaits de 1 à 144. Tu sauras trouver le côté d’un carré quand tu connais son aire.',
  recall: [['Quelle est l’aire d’un carré de côté 5 cm ?', ['25 cm²', '10 cm²', '15 cm²', '20 cm²'], 'On multiplie la longueur du côté par elle-même.'], ['Combien vaut 8² ?', ['64', '16', '48', '82'], 'Le carré de 8 est le produit de 8 par 8.']],
  see: ['De l’aire au côté', 'Combien mesure le côté de ce carré ?<br>① On cherche le nombre positif qui, multiplié par lui-même, donne 49.<br>② On connaît ce carré parfait :<br>7 × 7 = 49<br>③ Ce nombre est la <strong>racine carrée</strong> de 49 :<br>√49 = 7<br>Le côté mesure 7 cm.', S([{ k: 1, a: '49 cm²', s: '?', n: 'ABCD' }])],
  walk: ['Un autre carré', 'On cherche la longueur EF.', ['On écrit l’égalité : EF² = 121', 'On teste des carrés parfaits :<br>10² = 100<br>11² = 121', 'On écrit la racine carrée :<br>EF = √121<br>EF = 11', 'On conclut : le côté mesure 11 cm.'], S([{ k: 1, a: '121 cm²', s: '?', n: 'EFGH' }])],
  kinds: ['a2', 'b2'], more: ['c2'], write: true,
  trap: ['Inès pense que le carré de 6 est 12, et que la racine carrée de 36 est 18. C’est faux :<br>6² = 6 × 6 = 36<br>√36 = 6<br>18 × 18 = 324<br>Le carré n’est pas le double. La racine carrée n’est pas la moitié.'],
  cloze: [['Un carré parfait est le produit d’un nombre {{a}} par lui-même.', 'entier', ['décimal', 'négatif', 'quelconque'], 'Ex. : 5 × 5 = 25'],
    ['La racine carrée d’un nombre positif est le nombre positif dont le {{a}} est égal à ce nombre.', 'carré', ['double', 'triple', 'quart'], 'Ex. : 10 × 10 = 100<br>√100 = 10']],
  note: ['racine carrée', ['<strong>Titre :</strong> Carrés parfaits et racine carrée.', 'Les [[carrés parfaits]] de 1 à 144 :<br>1 ; 4 ; 9 ; 16 ; 25 ; 36 ; 49 ; 64 ; 81 ; 100 ; 121 ; 144.', 'La [[racine carrée]] d’un nombre positif est le nombre positif dont le carré est égal à ce nombre.', '8² = 64<br>√64 = 8', 'Un carré d’aire 64 cm² a donc un côté de 8 cm.']],
  check: [['Combien vaut √144 ?', ['12', '14', '36', '72'], '12 multiplié par 12 donne 144.'], ['Un carré a une aire de 81 cm². Combien mesure son côté ?', ['9 cm', '18 cm', '20,25 cm', '40,5 cm'], '9 multiplié par 9 donne 81.'],
    ['Quels nombres sont des carrés parfaits ?', ['49', '121', '50', '80'], '49 est le carré de 7, et 121 est le carré de 11.', [0, 1]]]
}),
PythLesson('py3', '4e', 'Encadrer une racine carrée', 'valeur exacte et valeur approchée', {
  aim: 'Tu sauras encadrer une racine carrée entre deux entiers qui se suivent. Tu sauras aussi distinguer la valeur exacte et une valeur approchée.',
  recall: [['Combien vaut 7² ?', ['49', '14', '42', '77'], '7 multiplié par 7 donne 49.'], ['Quel est l’arrondi au dixième de 4,472 ?', ['4,5', '4,4', '4,47', '5'], 'Le chiffre des centièmes est 7 : on arrondit au dixième supérieur.']],
  see: ['Entre deux carrés parfaits', `20 n’est pas un carré parfait.<br>① On l’encadre entre deux carrés parfaits qui se suivent :<br>${LT(16, 20, 25)}<br>② Plus l’aire est grande, plus le côté est grand :<br>${LT(4, '√20', 5)}`, S([{ k: 4, a: '16', s: '4' }, { k: 4.47, a: '20', s: '√20' }, { k: 5, a: '25', s: '5' }])],
  also: ['Exacte ou approchée ?', 'Un carré a une aire de 20 cm².<br>La <strong>valeur exacte</strong> de son côté, en cm, est √20.<br>La calculatrice affiche 4,472… Ce nombre ne s’arrête pas : on l’arrondit.<br>La <strong>valeur approchée</strong> au dixième s’écrit avec le signe ≈ :<br>√20 ≈ 4,5'],
  walk: ['Encadrer, puis arrondir', 'On étudie √55.', [`On encadre 55 entre deux carrés parfaits qui se suivent :<br>${LT(49, 55, 64)}`, `On prend les racines carrées :<br>${LT(7, '√55', 8)}`, 'La calculatrice affiche 7,416…', 'On arrondit au dixième :<br>√55 ≈ 7,4']],
  kinds: ['a3', 'b3'], more: ['d3', 'c3'],
  proof: `Plus l’aire d’un carré est grande, plus son côté est grand. Les racines carrées sont donc rangées dans le même ordre que les nombres :<br>${LT(4, 7, 9)}<br>${LT(2, '√7', 3)}<br>On vérifie à la calculatrice :<br>√7 ≈ 2,6<br><em>Propriété admise, vérifiée sur un exemple.</em>`,
  trap: ['Nolan calcule √13 à la calculatrice, puis il écrit :<br>√13 = 3,6<br>C’est faux : 3,6 est seulement une valeur approchée. On vérifie :<br>3,6 × 3,6 = 12,96<br>Ce n’est pas 13. Il faut écrire :<br>√13 ≈ 3,6'],
  cloze: [['On encadre d’abord le nombre entre deux {{a}} parfaits qui se suivent.', 'carrés', ['multiples', 'diviseurs', 'produits'], `Ex. : ${LT(36, 40, 49)}<br>${LT(6, '√40', 7)}`],
    ['Une valeur approchée s’écrit avec le signe {{a}}.', '≈', ['=', '<', '−'], 'Ex. : 6,3 est proche de √40.']],
  note: ['encadrer une racine', ['<strong>Titre :</strong> Encadrer une racine carrée.', 'On encadre le nombre entre deux [[carrés parfaits]] qui se suivent.', `${LT(16, 20, 25)}<br>${LT(4, '√20', 5)}`, '√20 est la [[valeur exacte]].', 'La calculatrice donne une [[valeur approchée]] :<br>√20 ≈ 4,5']],
  check: [['Entre quels entiers consécutifs se trouve √70 ?', ['8 et 9', '7 et 8', '9 et 10', '69 et 71'], '70 est entre 64 et 81.'], ['Entre quels entiers consécutifs se trouve √110 ?', ['10 et 11', '9 et 10', '11 et 12', '54 et 56'], '110 est entre 100 et 121.'], ['Quelle écriture est correcte ?', ['√10 ≈ 3,2', '√10 = 3,2', '√10 = 5', '√10 ≈ 5'], 'Une valeur arrondie s’écrit avec le signe ≈.']]
}),
PythLesson('py4', '4e', 'L’égalité de Pythagore', 'les aires des trois carrés', {
  aim: 'Tu sauras écrire l’égalité de Pythagore dans un triangle rectangle, sans te tromper de côté.',
  recall: [['Le triangle DEF est rectangle en E. Quelle est l’hypoténuse ?', ['[DF]', '[DE]', '[EF]', 'Le point E'], 'Le côté en face de l’angle droit E est [DF].'], ['Le segment [AB] mesure 4 cm. Combien vaut AB² ?', ['16', '8', '44', '12'], 'AB² est le produit de AB par AB : 4 × 4 = 16.']],
  see: ['Trois carrés, trois aires', '① On compare les aires des trois carrés :<br>9 + 16 = 25<br>② L’aire du grand carré est la somme des aires des deux autres.<br>③ Avec les noms des côtés, c’est l’<strong>égalité de Pythagore</strong> :<br>BC² = AB² + AC²', PythKit.sidesFig({ n: ['A', 'B', 'C'], a: 3, b: 4, r: 90, s: -1 })],
  walk: ['Écrire l’égalité', '', ['Je vérifie que le triangle est rectangle : l’angle droit est en Q.', 'Je repère l’hypoténuse : le côté en face de Q est [PR].', 'J’écris le carré de l’hypoténuse seul d’un côté du signe égal :<br>PR² = PQ² + QR²'], T({ n: ['Q', 'P', 'R'], a: 55, b: 40, r: 180 })],
  kinds: ['a4', 'b4'], more: ['c4'],
  proof: [
    ['Démonstration : étape 1', 'On prend quatre triangles rectangles identiques. Leurs côtés mesurent a, b et c, et c est l’hypoténuse.<br>On les place dans les coins d’un grand carré de côté a + b.<br>Au centre, il reste un quadrilatère. Ses quatre côtés mesurent c.', PythKit.puzFig('corners')],
    ['Démonstration : étape 2', 'Les deux angles aigus du triangle font 90° ensemble.<br>En haut, trois angles forment un angle plat :<br>180° − 90° = 90°<br>L’angle « ? » est droit, les trois autres aussi : c’est un carré d’aire c².', PythKit.puzFig('angles')],
    ['Démonstration : étape 3', 'On fait glisser trois triangles, sans changer le grand carré.<br>Regarde l’espace libre : il devient deux carrés, d’aires a² et b².', PythKit.puzFig('move')],
    ['Démonstration : étape 4', 'Le grand carré n’a pas changé, et les quatre triangles non plus.<br>L’espace libre a donc la même aire avant et après :<br>c² = a² + b²<br><em>Propriété démontrée.</em>', PythKit.puzFig('end')]],
  trap: ['Sam prend [AB] pour l’hypoténuse. Il écrit :<br>AB² = AC² + BC²<br>C’est faux : [AB] touche l’angle droit. On vérifie :<br>AB² = 20² = 400<br>AC² + BC² = 441 + 841 = 1282<br>L’hypoténuse est [BC]. Il faut écrire :<br>BC² = AB² + AC²', T({ n: ['A', 'B', 'C'], a: 20, b: 21, r: 200, len: { RP: '20 cm', RQ: '21 cm', PQ: '29 cm' } })],
  cloze: [['On utilise le théorème de Pythagore dans un triangle {{a}}.', 'rectangle', ['isocèle', 'équilatéral', 'quelconque'], 'Ex. : le triangle ABC a un angle droit en A.'],
    ['Le carré de l’hypoténuse est égal à la {{a}} des carrés des deux autres côtés.', 'somme', ['différence', 'moitié', 'racine'], 'Ex. : le triangle EFG est rectangle en F.<br>EG² = EF² + FG²']],
  note: ['théorème de Pythagore', ['<strong>Titre :</strong> Le théorème de Pythagore.', '[[Si]] un triangle est rectangle, [[alors]] le carré de la longueur de l’[[hypoténuse]] est égal à la [[somme des carrés]] des longueurs des deux autres côtés.', 'Exemple : le triangle ABC est rectangle en A.', 'BC² = AB² + AC²']],
  check: [['Le triangle RST est rectangle en T. Quelle est l’égalité de Pythagore ?', ['RS² = RT² + ST²', 'RT² = RS² + ST²', 'ST² = RS² + RT²', 'RS = RT + ST'], 'L’hypoténuse est [RS], en face de T : son carré est seul.'], ['Sur les côtés de l’angle droit, les carrés ont des aires de 30 cm² et 45 cm². Quelle est l’aire du carré construit sur l’hypoténuse ?', ['75 cm²', '15 cm²', '60 cm²', '1350 cm²'], 'On additionne les aires : 30 + 45 = 75.'],
    ['Le triangle UVW est rectangle en V. Quelles égalités sont vraies ?', ['UW² = UV² + VW²', 'UV² + VW² = UW²', 'UV² = UW² + VW²', 'UW = UV + VW'], 'L’hypoténuse est [UW]. On peut écrire la même égalité dans les deux sens.', [0, 1]]]
}),
PythLesson('py5', '4e', 'Calculer l’hypoténuse', 'additionner les carrés', {
  aim: 'Tu sauras calculer la longueur de l’hypoténuse. Tu sauras aussi rédiger en trois temps : je sais que, j’utilise, je conclus.',
  recall: [['Combien vaut 3² + 5² ?', ['34', '64', '16', '8'], 'On calcule d’abord les carrés : 9 + 25 = 34.'], ['BC est une longueur, et BC² = 169. Combien vaut BC ?', ['13', '84,5', '169', '14'], 'La racine carrée de 169 est 13, car 13 × 13 = 169.']],
  see: ['Rédiger en trois temps', '<strong>Je sais que</strong> le triangle MNP est rectangle en M.<br><strong>J’utilise</strong> le théorème de Pythagore :<br>NP² = MN² + MP²<br>NP² = 6² + 8² = 36 + 64 = 100<br><strong>Je conclus :</strong><br>NP = √100 = 10<br>L’hypoténuse mesure 10 cm.', T({ n: ['M', 'N', 'P'], a: 6, b: 8, r: 270, s: -1, len: { RP: '6 cm', RQ: '8 cm', PQ: '?' } })],
  walk: ['Un autre triangle', '', ['Je sais que le triangle EFG est rectangle en E.', 'J’utilise le théorème de Pythagore :<br>FG² = EF² + EG²<br>FG² = 8² + 15²<br>FG² = 64 + 225 = 289', 'Je prends la racine carrée :<br>FG = √289 = 17', 'Je conclus : l’hypoténuse [FG] mesure 17 cm.'], T({ n: ['E', 'F', 'G'], a: 8, b: 15, r: 118.07, s: -1, len: { RP: '8 cm', RQ: '15 cm', PQ: '?' } })],
  kinds: ['a5', 'b5'], more: ['c5'], write: true,
  trap: ['Maya veut calculer √(9 + 16). Elle écrit :<br>√9 + √16 = 3 + 4 = 7<br>C’est faux : on calcule d’abord la somme.<br>9 + 16 = 25<br>√25 = 5<br>La racine carrée d’une somme n’est pas la somme des racines carrées.'],
  cloze: [['Pour calculer l’hypoténuse, on {{a}} les carrés des deux côtés de l’angle droit.', 'additionne', ['soustrait', 'multiplie', 'divise'], 'Ex. : les côtés mesurent 7 cm et 24 cm.<br>BC² = 49 + 576 = 625'],
    ['À la fin, on calcule la {{a}} du nombre trouvé.', 'racine carrée', ['moitié', 'somme', 'différence'], 'Ex. : BC² = 625<br>BC = √625 = 25']],
  note: ['calculer l’hypoténuse', ['<strong>Titre :</strong> Calculer l’hypoténuse.', 'Je sais que le triangle MNP est rectangle en M.', 'J’utilise le [[théorème de Pythagore]] :<br>NP² = MN² + MP²<br>NP² = 36 + 64 = 100', 'Je conclus avec la [[racine carrée]] :<br>NP = √100 = 10', 'L’hypoténuse mesure 10 cm.']],
  check: [['Le triangle ABC est rectangle en A, avec AB = 9 cm et AC = 40 cm. Combien mesure BC ?', ['41 cm', '49 cm', '1681 cm', '31 cm'], 'BC² = 81 + 1600 = 1681. Donc BC = √1681 = 41.'], ['Le triangle EFG est rectangle en F, avec EF = 2,5 cm et FG = 6 cm. Combien vaut EG² ?', ['42,25', '8,5', '72,25', '29,75'], 'EG² = 6,25 + 36 = 42,25.'], ['Le triangle IJK est rectangle en I, avec IJ = 2 cm et IK = 5 cm. Quelle est la valeur exacte de JK ?', ['√29 cm', '7 cm', '√7 cm', '29 cm'], 'JK² = 4 + 25 = 29. Donc JK = √29.']]
}),
PythLesson('py6', '4e', 'Calculer un côté de l’angle droit', 'soustraire les carrés', {
  aim: 'Tu sauras calculer un côté de l’angle droit quand tu connais l’hypoténuse et l’autre côté.',
  recall: [['Quelle est la solution de l’équation 40 + x = 121 ?', ['81', '161', '71', '11'], 'On soustrait 40 aux deux membres : 121 − 40 = 81.'], ['Combien vaut 17² − 15² ?', ['64', '4', '514', '2'], 'On calcule d’abord les carrés : 289 − 225 = 64.']],
  see: ['Soustraire les carrés', '<strong>Je sais que</strong> le triangle RST est rectangle en R. L’hypoténuse est [ST].<br><strong>J’utilise</strong> le théorème de Pythagore :<br>ST² = RS² + RT²<br>169 = RS² + 25<br>RS² = 169 − 25 = 144<br><strong>Je conclus :</strong><br>RS = √144 = 12<br>Le côté [RS] mesure 12 cm.', T({ n: ['R', 'S', 'T'], a: 12, b: 5, r: 157.38, s: -1, len: { RP: '?', RQ: '5 cm', PQ: '13 cm' } })],
  walk: ['Un autre triangle', '', ['Je sais que le triangle UVW est rectangle en U. L’hypoténuse est [VW].', 'J’utilise le théorème de Pythagore :<br>VW² = UV² + UW²<br>29² = 20² + UW²<br>841 = 400 + UW²', 'Je soustrais 400 aux deux membres :<br>UW² = 841 − 400 = 441', 'Je prends la racine carrée :<br>UW = √441 = 21<br>Le côté [UW] mesure 21 cm.'], T({ n: ['U', 'V', 'W'], a: 20, b: 21, r: 0, s: -1, len: { RP: '20 cm', RQ: '?', PQ: '29 cm' } })],
  kinds: ['a6', 'b6'], more: ['c6', 'd6'], write: true,
  trap: ['Tom cherche KM. Il additionne les carrés :<br>KM² = 1369 + 144 = 1513<br>KM ≈ 38,9<br>C’est impossible : [KM] serait plus long que l’hypoténuse. Il faut soustraire :<br>KM² = 1369 − 144 = 1225<br>KM = √1225 = 35<br>Le côté [KM] mesure 35 cm.', T({ n: ['K', 'L', 'M'], a: 12, b: 35, r: 270, s: 1, len: { RP: '12 cm', RQ: '?', PQ: '37 cm' } })],
  cloze: [['Pour trouver un côté de l’angle droit, on calcule la {{a}} de deux carrés.', 'différence', ['somme', 'moitié', 'multiplication'], 'Ex. : l’hypoténuse mesure 25 cm et un côté mesure 7 cm.<br>AB² = 625 − 49 = 576'],
    ['Un côté de l’angle droit est toujours plus {{a}} que l’hypoténuse.', 'court', ['long', 'grand', 'large'], 'Ex. : 24 cm est inférieur à 25 cm.']],
  note: ['un côté de l’angle droit', ['<strong>Titre :</strong> Calculer un côté de l’angle droit.', 'Le triangle RST est rectangle en R. L’[[hypoténuse]] est [ST].', 'ST² = RS² + RT²<br>169 = RS² + 25', 'On [[soustrait]] les carrés :<br>RS² = 169 − 25 = 144', 'RS = √144 = 12<br>Le côté [RS] mesure 12 cm.']],
  check: [['Le triangle MNP est rectangle en M, avec MN = 28 cm et NP = 53 cm. Combien mesure MP ?', ['45 cm', '2025 cm', '25 cm', '81 cm'], 'MP² = 2809 − 784 = 2025. Donc MP = √2025 = 45.'], ['Le triangle ABC est rectangle en A, avec AC = 9 cm et BC = 41 cm. Quel calcul donne AB² ?', ['41² − 9²', '41² + 9²', '9² − 41²', '41 − 9'], 'L’hypoténuse est [BC] : on enlève le carré de 9 au carré de 41.'], ['L’hypoténuse mesure 17 cm. Quelle longueur est impossible pour un côté de l’angle droit ?', ['18,5 cm', '16 cm', '9 cm', '3 cm'], 'L’hypoténuse est le côté le plus long : un autre côté mesure moins de 17 cm.']]
}),
{ id: 'pym', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'py1', html: '• Hypoténuse : côté en face de l’angle droit, le plus long.' },
    { lid: 'py2', html: '• Racine carrée : 8² = 64 et 8 est positif, donc √64 = 8.' },
    { lid: 'py3', html: `• ${LT(16, 20, 25)}, donc ${LT(4, '√20', 5)}. Valeur approchée : √20 ≈ 4,5.` },
    { lid: 'py4', html: '• Triangle ABC rectangle en A : BC² = AB² + AC².' },
    { lid: 'py5', html: '• Hypoténuse : on additionne les carrés, puis on prend la racine carrée.' },
    { lid: 'py6', html: '• Côté de l’angle droit : on soustrait les carrés, puis on prend la racine carrée.' }] }
] }
];
}
eqTidy(CHAPTERS.pyth.course);
