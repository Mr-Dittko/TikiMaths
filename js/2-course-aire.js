/* ===== 2 · DATA COURS « LONGUEURS, AIRES ET VOLUMES » : 6e (av1 à av4). Notes : docs/contenu/aires_volumes_lot1.md ===== */
// Même gabarit que les autres chapitres (voir 2-course-fonc.js et 2-course-proba.js)
const AireLesson = (id, level, title, goal, d) => { const L = FoncLesson(id, level, title, goal, d); for (const p of L.pages) if (p.t === 'try') for (const k of ['spec', 'serie']) if (p[k]) p[k] = { aire: p[k].fonc }; return L; };
const aireTidy = list => Later.tidy(list, aireRaw); const aireRaw = list => { statTidy(list); const T = s => AireKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => { on(q, ['p', 'e']); q.c = q.c.map(t => FoncKit.tight(T(t))); }); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
{ const K = AireKit, G = (h, r) => StatKit.grid(h, r);
CHAPTERS.aire.programme = 'Niveau 6e : convertir des longueurs, calculer le périmètre d’un carré, d’un rectangle, d’un disque et d’une figure composée. Source : programme de cycle 3, 2025.';
CHAPTERS.aire.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un exemple, puis à toi.';
CHAPTERS.aire.course = [
AireLesson('av1', '6e', 'Convertir des longueurs', 'du kilomètre au millimètre', {
  aim: 'Tu sauras écrire une longueur dans une autre unité, du kilomètre au millimètre.',
  recall: [['Combien vaut 3,6 × 100 ?', ['360', '36', '3 600', '3,600'], 'Le chiffre des unités devient le chiffre des centaines : 3,6 × 100 = 360'], ['Combien vaut 45 ÷ 10 ?', ['4,5', '450', '0,45', '35'], 'Le nombre devient 10 fois plus petit : 45 ÷ 10 = 4,5']],
  see: [['Plus grand que le mètre', 'Le <strong>mètre</strong> est l’unité de longueur. Un préfixe indique une autre unité.<br><strong>déca</strong> signifie dix :<br>1 dam = 10 m<br><strong>hecto</strong> signifie cent :<br>1 hm = 100 m<br><strong>kilo</strong> signifie mille :<br>1 km = 1 000 m'],
    ['Plus petit que le mètre', 'Je partage un mètre en parts égales.<br><strong>déci</strong> signifie dixième :<br>1 m = 10 dm<br><strong>centi</strong> signifie centième :<br>1 m = 100 cm<br><strong>milli</strong> signifie millième :<br>1 m = 1 000 mm']],
  walk: [['Une affiche', 'Une affiche mesure 1,2 m de haut. Quelle est sa hauteur en centimètres ?', ['Je cherche la relation entre les deux unités :<br>1 m = 100 cm', 'Le centimètre est plus petit que le mètre : il en faut 100 fois plus. Je multiplie :<br>1,2 × 100 = 120', 'L’affiche mesure 120 cm de haut.']],
    ['Un escargot', 'Un escargot parcourt 85 cm. Quelle est cette distance en mètres ?', ['La relation est la même :<br>1 m = 100 cm', 'Le mètre est plus grand que le centimètre : il en faut 100 fois moins. Je divise :<br>85 ÷ 100 = 0,85', 'L’escargot parcourt 0,85 m. C’est un peu moins d’un mètre.']]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1', 'e1'], write: [true, true],
  trap: [['Une table mesure 75 cm de haut. Max veut écrire cette hauteur en mètres. Il multiplie par 100 et trouve 7 500 m.<br>C’est faux : sa table serait plus haute que le mont Blanc !<br>Le mètre est plus grand que le centimètre. Il faut diviser :<br>75 ÷ 100 = 0,75<br>La table mesure 0,75 m.']],
  cloze: [['Dans « kilomètre », le préfixe signifie {{a}}.', 'mille', ['cent', 'dix', 'millième'], 'Ex. : 3 km = 3 000 m'],
    ['Pour écrire une longueur dans une unité plus petite, je {{a}}.', 'multiplie', ['divise', 'soustrais', 'partage'], 'Ex. : 2,5 m = 250 cm']],
  note: ['convertir des longueurs', ['<strong>Titre :</strong> Convertir des longueurs.', '1 km = [[1 000 m]]', '1 m = 10 dm = [[100 cm]] = 1 000 mm', 'Vers une unité plus petite, je [[multiplie]].<br>3,4 m = 340 cm', 'Vers une unité plus grande, je [[divise]].<br>260 m = 0,26 km']],
  check: [['Un colibri mesure 64 mm de long. Quelle est sa longueur en centimètres ?', ['6,4 cm', '640 cm', '0,64 cm', '64 cm'], '1 cm = 10 mm. Je divise : 64 ÷ 10 = 6,4'],
    ['Quelle est la plus grande de ces longueurs ?', ['0,4 km', '390 m', '3 500 cm', '38 000 mm'], 'En mètres, on compare 400 ; 390 ; 35 ; 38.'],
    ['Quelles longueurs sont égales à 2,5 km ?', ['2 500 m', '25 hm', '250 m', '25 000 cm'], '1 km = 1 000 m, et 1 km = 10 hm.', [0, 1]]]
}),
AireLesson('av2', '6e', 'Le périmètre', 'carré, rectangle, polygone', {
  aim: 'Tu sauras calculer le périmètre d’un carré, d’un rectangle ou d’un autre polygone.',
  recall: [['Combien de côtés de même longueur un carré a-t-il ?', ['4', '2', '3', '1'], 'Les quatre côtés d’un carré ont la même longueur.'], ['Une planche mesure 3 m. Quelle est sa longueur en centimètres ?', ['300 cm', '30 cm', '3 000 cm', '0,03 cm'], '1 m = 100 cm. Je multiplie : 3 × 100 = 300']],
  see: [['Le tour du jardin', 'Tiki fait le tour de son jardin rectangulaire.<br>Il parcourt deux longueurs et deux largeurs :<br>9 + 5 + 9 + 5 = 28<br>Il marche 28 m.<br>Le <strong>périmètre</strong> d’une figure est la longueur de son contour.', K.rect(9, 5, '9 m', '5 m', { bh: 76 })],
    ['Calculer plus vite', 'Rectangle de longueur L et de largeur l :<br>P = 2 × (L + l)<br>Pour le jardin :<br>2 × (9 + 5) = 28<br>Carré de côté c :<br>P = 4 × c<br>Pour un carré de 6 m de côté :<br>4 × 6 = 24']],
  walk: [['Une terrasse', 'Cette terrasse a six côtés et tous ses angles sont droits. Quel est son périmètre ?', ['Deux longueurs ne sont pas écrites. Côté horizontal :<br>10 − 4 = 6', 'Côté vertical :<br>7 − 5 = 2', 'J’additionne les six côtés :<br>4 + 5 + 6 + 2 + 10 + 7 = 34<br>Le périmètre est 34 m.'], K.shape('Terrasse en L. Côtés écrits, en mètres : 4 et 5 en haut, 10 en bas, 7 à gauche. Deux côtés sans mesure.', [0, 0], [['L', 4, 0, { t: '4 m' }], ['L', 4, 5, { t: '5 m' }], ['L', 10, 5], ['L', 10, 7], ['L', 0, 7, { t: '10 m' }], ['L', 0, 0, { t: '7 m' }]], { bh: 84 })],
    ['Avec six carreaux', 'Un carreau a 1 cm de côté. Je range 6 carreaux de deux façons.', ['En 2 lignes de 3 carreaux, comme sur la figure, le périmètre est 10 cm :<br>3 + 2 + 3 + 2 = 10', 'En 1 ligne de 6 carreaux, le périmètre est 14 cm :<br>6 + 1 + 6 + 1 = 14', 'Deux figures formées du même nombre de carreaux peuvent avoir des périmètres différents.'], K.tiles([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]])]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2', 'e2'], write: [true, false],
  trap: [['Lina calcule le périmètre de ce rectangle :<br>12 + 7 = 19<br>C’est faux : elle a compté deux côtés seulement.<br>Les deux autres longueurs ne sont pas écrites, mais elles font partie du contour :<br>12 + 7 + 12 + 7 = 38', K.rect(12, 7, '12 cm', '7 cm', { bh: 76 })]],
  cloze: [['Le périmètre d’une figure est la longueur de son {{a}}.', 'contour', ['intérieur', 'centre', 'angle'], 'Ex. : un carré de 5 cm de côté a un périmètre de 20 cm.'],
    ['Pour calculer le périmètre d’un carré, je multiplie la longueur d’un côté par {{a}}.', '4', ['2', '3', '8'], 'Ex. : 9 cm de côté, 36 cm de périmètre.']],
  note: ['le périmètre', ['<strong>Titre :</strong> Le périmètre.', 'Le périmètre d’une figure est la longueur de son [[contour]].', 'Rectangle de longueur L et de largeur l :<br>P = [[2 × (L + l)]]', 'Carré de côté c :<br>P = [[4 × c]]', 'Ex. : un rectangle de 8 cm sur 3 cm.<br>2 × (8 + 3) = 22', 'Son périmètre est 22 cm.']],
  check: [['Un rectangle mesure 10 mm sur 5 mm. Quel est son périmètre ?<br><em>(Brevet, Métropole, juin 2026)</em>', ['30 mm', '30 mm²', '50 mm', '50 mm²'], '2 × (10 + 5) = 30. Un périmètre est une longueur : l’unité est le millimètre.'],
    ['Un potager carré a un périmètre de 48 m. Combien mesure un côté ?', ['12 m', '24 m', '192 m', '44 m'], 'Les quatre côtés ont la même longueur : 48 ÷ 4 = 12'],
    ['Quelles figures ont un périmètre de 24 cm ?', ['Carré : 6 cm', 'Rectangle : 8 cm sur 4 cm', 'Carré : 4 cm', 'Rectangle : 6 cm sur 4 cm'], '4 × 6 = 24 et 2 × (8 + 4) = 24. Les deux autres périmètres sont 16 cm et 20 cm.', [0, 1]]]
}),
AireLesson('av3', '6e', 'Le périmètre d’un disque', 'le nombre π', {
  aim: 'Tu sauras calculer le périmètre d’un disque, à partir de son diamètre ou de son rayon.',
  recall: [['Le rayon d’un cercle mesure 4 cm. Combien mesure son diamètre ?', ['8 cm', '2 cm', '4 cm', '16 cm'], 'Le diamètre est le double du rayon : 2 × 4 = 8'], ['Combien vaut 3,14 × 10 ?', ['31,4', '3,140', '314', '13,14'], 'Le nombre devient 10 fois plus grand : 3,14 × 10 = 31,4']],
  see: [['Rayon et diamètre', 'Cette roue est un <strong>disque</strong> de centre O. Son contour est un <strong>cercle</strong>.<br>Le <strong>rayon</strong> va du centre au bord : 35 cm.<br>Le <strong>diamètre</strong> passe par le centre et va d’un bord à l’autre. C’est le double du rayon :<br>2 × 35 = 70', K.disc({ r: '35 cm', R: 46 })],
    ['Le nombre π', `J’entoure des objets ronds avec une ficelle, puis je la mesure.${G(['', 'Tasse', 'Assiette', 'Roue'], [['Périmètre (cm)', '25,1', '75,4', '220'], ['Diamètre (cm)', '8', '24', '70']])}Je divise le périmètre par le diamètre :<br>25,1 ÷ 8 ≈ 3,14<br>75,4 ÷ 24 ≈ 3,14<br>220 ÷ 70 ≈ 3,14<br>Je trouve toujours environ 3,14. Ce nombre s’appelle <strong>π</strong> (« pi »).`],
    ['La formule', 'Disque de diamètre D et de rayon R :<br>P = π × D<br>P = 2 × π × R<br>π n’est pas un nombre décimal, son écriture ne s’arrête jamais :<br>π = 3,141 592…<br>En 6e, je remplace π par 3,14. J’obtiens une valeur approchée.']],
  walk: [['Un tour de roue', 'Une roue a 70 cm de diamètre. Quelle distance parcourt-elle en un tour ?', ['En un tour, elle avance de la longueur de son contour.', 'Je connais le diamètre :<br>P = π × 70', 'Je prends 3,14 pour π :<br>3,14 × 70 = 219,8', 'Elle parcourt environ 220 cm.']],
    ['Un rond-point', 'Un rond-point a 15 m de rayon. Quel est son périmètre ?', ['Je connais le rayon. Je calcule le diamètre :<br>2 × 15 = 30', 'Je multiplie par π :<br>3,14 × 30 = 94,2', 'Son périmètre est environ 94 m.']]],
  kinds: ['a3', 'b3'], more: ['c3', 'd3', 'e3'], write: [true, false],
  proof: [['Toujours le même quotient', 'Si je multiplie le diamètre d’un disque par 2, son périmètre est aussi multiplié par 2.<br>Le périmètre d’un disque est proportionnel à son diamètre.<br>Le quotient du périmètre par le diamètre est donc le même pour tous les disques : c’est π.<br><em>Propriété admise, observée sur trois objets.</em>']],
  trap: [['Un trampoline a 2 m de rayon. Eva calcule :<br>3,14 × 2 = 6,28<br>C’est faux : 2 m est le rayon, pas le diamètre.<br>Le diamètre mesure 4 m :<br>3,14 × 4 = 12,56<br>Le périmètre est environ 12,6 m.', K.disc({ r: '2 m', R: 42 })]],
  cloze: [['Je divise le périmètre d’un disque par son {{a}} : j’obtiens π.', 'diamètre', ['rayon', 'centre', 'contour'], 'Ex. : 75,4 ÷ 24 ≈ 3,14'],
    ['Si je connais le rayon, je le multiplie d’abord par {{a}}, puis par π.', '2', ['3,14', '4', '10'], 'Ex. : 3,14 × 10 = 31,4 pour un rayon de 5 cm.']],
  note: ['le périmètre d’un disque', ['<strong>Titre :</strong> Le périmètre d’un disque.', 'Le diamètre D est le [[double]] du rayon R.', 'P = [[π × D]] = 2 × π × R', 'Une valeur approchée de π est [[3,14]].', 'Ex. : un disque de 5 cm de diamètre.<br>3,14 × 5 = 15,7', 'Son périmètre est environ 15,7 cm.']],
  check: [['Un disque a 9 cm de rayon. Quel calcul donne son périmètre ?', ['2 × π × 9', 'π × 9', 'π × 9 × 9', '2 × 9'], 'Le diamètre est 2 × 9. Je le multiplie par π.'],
    ['Un cerceau a 80 cm de diamètre. Quel est son périmètre, environ ?', ['251 cm', '126 cm', '502 cm', '83 cm'], '3,14 × 80 = 251,2'],
    ['Quelles phrases sont vraies ?', ['π est plus grand que 3.', '3,14 est proche de π.', 'π est égal à 3,14.', 'π dépend du disque.'], '3,14 est une valeur approchée de π. Ce nombre est le même pour tous les disques.', [0, 1]]]
}),
AireLesson('av4', '6e', 'Périmètre d’une figure composée', 'suivre le contour', {
  aim: 'Tu sauras calculer le périmètre d’une figure formée de plusieurs morceaux : carrés, rectangles, demi-cercles…',
  recall: [['Un disque a 10 m de diamètre. Quel est son périmètre, environ ?', ['31,4 m', '15,7 m', '62,8 m', '13,14 m'], '3,14 × 10 = 31,4'], ['Quelle est la moitié de 251,2 ?', ['125,6', '125,1', '502,4', '120,6'], '251,2 ÷ 2 = 125,6']],
  see: [['Une piste', 'Une piste est formée de deux lignes droites et de deux demi-cercles. Quelle est la longueur d’un tour ?<br>Je suis le bord avec le doigt : une ligne droite, un demi-cercle, une ligne droite, un demi-cercle.<br>Les traits en pointillés ne font pas partie du contour.', K.track(50, 20, '50 m', '20 m', { bh: 74 })],
    ['Un tour de piste', 'Les deux lignes droites :<br>2 × 50 = 100<br>Les deux demi-cercles forment un cercle entier, de 20 m de diamètre :<br>3,14 × 20 = 62,8<br>Le contour entier :<br>100 + 62,8 = 162,8<br>Un tour mesure environ 163 m.']],
  walk: [['Une fenêtre', 'Cette fenêtre est formée d’un rectangle et d’un demi-cercle. Quel est son périmètre ?', ['Le contour contient trois côtés du rectangle :<br>120 + 80 + 120 = 320', 'J’ajoute la moitié d’un cercle de 80 cm de diamètre :<br>3,14 × 80 ÷ 2 = 125,6', 'Le périmètre est environ 446 cm :<br>320 + 125,6 = 445,6'], K.arch(80, 120, '80 cm', '120 cm', { bh: 112 })]],
  kinds: ['a4', 'b4'], more: ['c4', 'd4', 'e4'], write: [true, false],
  trap: [['Deux carrés de 4 cm de côté sont collés. Sami calcule :<br>8 × 4 = 32<br>C’est faux : il compte le côté commun, et même deux fois. Ce côté est à l’intérieur de la figure.<br>Le contour contient 6 côtés :<br>6 × 4 = 24', K.row(2, '4 cm')]],
  cloze: [['Je ne compte pas les traits situés à l’{{a}} de la figure.', 'intérieur', ['extérieur', 'opposé', 'arrière'], 'Ex. : pour deux carrés de 3 cm collés, 6 × 3 = 18'],
    ['Deux demi-cercles de même diamètre forment un {{a}} entier.', 'cercle', ['carré', 'rayon', 'contour'], 'Ex. : 3,14 × 30 = 94,2 pour un diamètre de 30 m.']],
  note: ['périmètre d’une figure composée', ['<strong>Titre :</strong> Périmètre d’une figure composée.', 'Je suis le [[contour]], morceau par morceau.', 'Je ne compte pas les traits [[intérieurs]].', 'Deux demi-cercles de même diamètre forment un [[cercle]].', 'Ex. : deux carrés de 5 cm collés.<br>6 × 5 = 30'], K.row(2, '5 cm', 38)],
  check: [['Quel est le périmètre de ce demi-disque, environ ?', ['25,7 cm', '15,7 cm', '31,4 cm', '41,4 cm'], 'Le demi-cercle : 3,14 × 10 ÷ 2 = 15,7. J’ajoute le diamètre : 15,7 + 10 = 25,7', 0, K.half(10, '10 cm')],
    ['Quels segments font partie du contour ?', ['[AB]', '[CD]', '[BE]', '[AE]'], '[BE] est à l’intérieur.', [0, 1, 3], K.shape('Figure ABCDE formée d’un triangle ABE posé sur un carré BCDE. Le segment [BE] est en pointillés.', [1, 0], [['L', 2, 0.85], ['L', 2, 2.35], ['L', 0, 2.35], ['L', 0, 0.85], ['L', 1, 0]], { names: 'ABCDE', inner: [[0, 0.85, 2, 0.85]], bh: 46 })],
    ['Un rectangle mesure 10 cm sur 6 cm. On retire un carré de 2 cm de côté dans un coin. Quel est le nouveau périmètre ?', ['32 cm', '28 cm', '24 cm', '36 cm'], 'Le contour perd deux côtés de 2 cm et en gagne deux : 2 × (10 + 6) = 32', 0, K.notch('coin', 10, 6, 2, 'cm')]]
})
];
}
aireTidy(CHAPTERS.aire.course);
