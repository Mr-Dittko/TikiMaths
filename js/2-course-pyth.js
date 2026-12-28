/* ===== 2 · DATA COURS « PYTHAGORE » : 4e, py1 à py3 (la suite arrive par lots). Texte de Gemini corrigé : docs/contenu/pythagore_lot_4e.md ===== */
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
  ...(d.proof ? [{ t: 'text', k: 'proof', html: d.proof }] : []),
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
{ id: 'pym', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'py1', html: '• Hypoténuse : côté en face de l’angle droit, le plus long.' },
    { lid: 'py2', html: '• Racine carrée : 8² = 64 et 8 est positif, donc √64 = 8.' },
    { lid: 'py3', html: `• ${LT(16, 20, 25)}, donc ${LT(4, '√20', 5)}. Valeur approchée : √20 ≈ 4,5.` }] }
] }
];
}
eqTidy(CHAPTERS.pyth.course);
