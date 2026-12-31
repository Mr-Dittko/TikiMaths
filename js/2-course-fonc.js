/* ===== 2 · DATA COURS « FONCTIONS » : 4e, fn1 à fn4 (lire un graphique, écrire une formule, tableau de valeurs, tracer). Notes : docs/contenu/fonctions_lot1.md ===== */
// En 4e, le vocabulaire des fonctions n'est pas encore donné : on dit « en fonction de » et « valeur », jamais « image », « antécédent » ni f(x).
// Même gabarit que les autres chapitres : `see`, `walk`, `proof`, `trap` = listes d'écrans ; `more` : modèles ajoutés à la série ; `write` : réponse à écrire ; `wide` : choix longs, une colonne
const FoncLesson = (id, level, title, goal, d) => { const Q = ([p, c, e, a, fig]) => ({ p, c, a: a || 0, e, ...(fig ? { fig } : {}) }), F = fig => (fig ? { fig } : {}), W = d.write || [true, true]; return { id, level, title, goal, ...(d.optional ? { optional: true } : {}), pages: [
  { t: 'text', k: 'goal', html: d.aim },
  { t: 'quiz', title: 'Rappel', grid: true, qs: d.recall.map(Q) },
  ...d.see.map(([title, html, fig]) => ({ t: 'text', k: 'discover', title, html, ...F(fig) })),
  ...d.walk.map(([title, intro, steps, fig]) => ({ t: 'steps', title, intro, steps, ...F(fig) })),
  { t: 'try', spec: { fonc: d.kinds[0] }, serie: { fonc: [d.kinds[0], ...d.more] }, grid: true, label: 'À toi', write: W[0] },
  { t: 'try', spec: { fonc: d.kinds[1] }, write: W[1], stepQ: true, compact: true, grid: true, label: 'À toi : exercice 2' },
  ...(d.proof || []).map(([title, html, fig]) => ({ t: 'text', k: 'proof', title, html, ...F(fig) })),
  ...d.trap.map(([html, fig]) => ({ t: 'text', k: 'trap', html, ...F(fig) })),
  { t: 'cloze', title: 'Je prépare mon bilan', parts: d.cloze.map(([text, w, distract, ex]) => ({ text, blanks: Object.fromEntries([].concat(w).map((x, i) => ['ab'[i], x])), distract, ex })) },
  { t: 'cahier', title: 'Bilan : ' + d.note[0], lines: d.note[1], ...F(d.note[2]) },
  { t: 'quiz', title: 'Je vérifie', grid: !d.wide, qs: d.check.map(Q) }
] }; };
// Espaces insécables dans les textes (jamais dans les réponses ni les mots à placer)
const foncTidy = list => Later.tidy(list, foncRaw); const foncRaw = list => { eqTidy(list); const T = s => FoncKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => { on(q, ['p', 'e']); q.c = q.c.map(t => FoncKit.tight(T(t))); }); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
{ const K = FoncKit, G = (xl, yl, xs, ys, xmax, ymax, o) => K.graph({ xl, yl, xs, ys, xmax, ymax, ...o }), T = (b, xs, ys, a = 'x') => K.table(a, xs, b, ys);
  const oven = o => G('Temps (min)', 'Température (°C)', 2, 40, 12, 240, { curves: [[[0, 20], [2, 100], [4, 140], [6, 160], [9, 180], [12, 200]]], ...o }), hike = o => G('Distance (km)', 'Altitude (m)', 2, 200, 12, 1200, { curves: [[[0, 400], [2, 600], [4, 800], [6, 1100], [8, 1000], [10, 800], [12, 500]]], ...o });
  const plant = o => G('Temps (jours)', 'Taille (cm)', 10, 20, 60, 120, { curves: [[[0, 0], [10, 20], [20, 50], [30, 80], [40, 100], [60, 110]]], ...o }), pen = [0, 2, 4, 5, 6, 8, 10], area = x => x * (10 - x), all = Array.from({ length: 11 }, (_, x) => [x, area(x)]), fence = o => G('x', 'A', 1, 5, 10, 30, { mx: 0, my: 0, ...o });
CHAPTERS.fonc.programme = 'Niveau 4e : lire un graphique, écrire une formule, remplir un tableau de valeurs, tracer un graphique. Source : attendus de fin de 4e et repères de progression (Éduscol, 2019).';
CHAPTERS.fonc.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un exemple, puis à toi.';
CHAPTERS.fonc.course = [
FoncLesson('fn1', '4e', 'Lire un graphique', 'dans les deux sens', {
  aim: 'Quand une grandeur dépend d’une autre, un graphique montre leur lien. Tu sauras lire ce graphique dans les deux sens.',
  recall: [['Dans un repère, l’axe horizontal est l’axe des :', ['abscisses', 'ordonnées', 'origines', 'carreaux'], 'L’axe vertical est l’axe des ordonnées.'], ['Un axe est gradué ainsi : 0 ; 40 ; 80. Quel nombre se lit au milieu, entre 40 et 80 ?', ['60', '50', '41', '20'], 'Le milieu de 40 et 80 est 60.']],
  see: [['Une grandeur dépend d’une autre', 'Un four chauffe. Sa température dépend du temps.<br>Ce graphique donne la température <strong>en fonction du</strong> temps.<br>L’axe des abscisses porte le temps.<br>L’axe des ordonnées porte la température.', oven()],
    ['Du temps vers la température', 'Quelle est la température au bout de 4 min ?<br>① Je repère 4 sur l’axe des abscisses.<br>② Je monte jusqu’à la courbe.<br>③ Je lis sur l’axe des ordonnées : 140 °C.', oven({ guide: [4, 140] })]],
  walk: [['Dans l’autre sens', 'Après quelle distance l’altitude est-elle de 800 m ?', ['Je connais l’altitude : je repère 800 sur l’axe des ordonnées.', 'Je suis la ligne horizontale. Elle rencontre la courbe deux fois.', 'Sous chaque point, je lis l’abscisse : 4 et 10.', 'L’altitude est de 800 m après 4 km, puis après 10 km.'], hike({ guides: [[4, 800], [10, 800]] })]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1', 'e1'],
  trap: [['Quelle est la taille de la plante au bout de 20 jours ? Hugo repère 20 sur l’axe des ordonnées et répond 10 cm.<br>C’est faux : 20 est un nombre de jours. Il se repère sur l’axe des abscisses.<br>Au bout de 20 jours, la plante mesure 50 cm.', plant({ guide: [20, 50] })]],
  cloze: [['La distance de freinage dépend de la vitesse. Le graphique donne la distance de freinage en {{a}} de la vitesse.', 'fonction', ['échange', 'dehors', 'moyenne'], 'Ex. : à 60 km/h, on lit 18 m.'],
    ['Sur ce graphique, la vitesse se lit sur l’axe des {{a}} et la distance sur l’axe des {{b}}.', ['abscisses', 'ordonnées'], ['points', 'courbes'], 'Ex. : la vitesse est sur l’axe horizontal.']],
  note: ['lire un graphique', ['<strong>Titre :</strong> Lire un graphique.', 'Ce graphique donne la température d’un four [[en fonction du]] temps.', 'Je connais le temps : je pars de l’axe des [[abscisses]].', 'Au bout de 4 min, la température est de 140 °C.', 'Je connais la température : je pars de l’axe des [[ordonnées]].', 'La température est de 160 °C au bout de 6 min.'], oven({ guides: [[4, 140], [6, 160]] })],
  check: [['Quelle est la température du café au bout de 20 min ?', ['50 °C', '20 °C', '40 °C', '60 °C'], 'On part de 20 sur l’axe des abscisses et on lit 50 sur l’axe des ordonnées.', 0, G('Temps (min)', 'Température (°C)', 10, 20, 60, 100, { curves: [[[0, 80], [10, 60], [20, 50], [30, 40], [50, 30], [60, 25]]] })],
    ['À quelles heures y a-t-il 60 visiteurs dans le musée ?', ['11 h', '16 h', '13 h', '18 h'], 'La ligne horizontale à la hauteur 60 rencontre la courbe pour 11 h et pour 16 h.', [0, 1], G('Heure (h)', 'Visiteurs', 2, 20, 20, 120, { curves: [[[9, 0], [10, 40], [11, 60], [13, 90], [14, 100], [15, 80], [16, 60], [17, 30], [18, 0]]] })]]
}),
FoncLesson('fn2', '4e', 'Écrire une formule', 'avec la lettre x', {
  aim: 'Tu sauras traduire une situation par une formule. La lettre x remplace le nombre qui peut changer.',
  recall: [['Quelle écriture est égale à 4 × x + 9 ?', ['4x + 9', '13x', '4x9', '4 + 9x'], 'Devant une lettre, on peut ne pas écrire le signe ×.'], ['Quelle est l’aire d’un carré de côté x ?', ['x²', '4x', '2x', 'x + 4'], 'On multiplie le côté par lui-même : x × x = x².']],
  see: [['Le même calcul à chaque fois', 'Un livreur demande 3 €, puis 2 € par kilomètre.<br>Pour 5 km :<br>3 + 2 × 5 = 13<br>Pour 9 km :<br>3 + 2 × 9 = 21<br>Le calcul est toujours le même : seul le nombre de kilomètres change.'],
    ['Du calcul à la formule', 'On note x la distance en kilomètres, et P le prix en euros. On écrit x à la place du nombre qui change :<br>P = 3 + 2 × x<br>P = 2x + 3<br>Cette <strong>formule</strong> donne le prix P <strong>en fonction de</strong> x.']],
  walk: [['Une quantité qui diminue', 'Un ruban mesure 90 cm. On coupe des morceaux de 7 cm. Quelle longueur reste-t-il ?', ['Le nombre de morceaux change : je le note x. Je note R la longueur restante, en centimètres.', 'Pour 4 morceaux, je calcule :<br>90 − 7 × 4 = 62', 'Je remplace 4 par x :<br>R = 90 − 7x']],
    ['Une aire', 'Dans un rectangle de 20 cm sur 13 cm, on enlève quatre carrés de côté x cm. Quelle est l’aire A restante, en centimètres carrés ?', ['Aire du rectangle :<br>20 × 13 = 260', 'Aire des quatre carrés :<br>4 × x² = 4x²', 'Je soustrais :<br>A = 260 − 4x²'], K.cut(20, 13, 4)]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2'],
  proof: [['Contrôler sa formule', 'Je contrôle A = 260 − 4x² avec x = 3.<br>Sans la formule : un carré a pour aire 9 cm², donc quatre carrés ont pour aire 36 cm².<br>260 − 36 = 224<br>Avec la formule :<br>260 − 4 × 3² = 224<br><em>Formule vérifiée sur un exemple.</em>']],
  trap: [['Un club demande 20 € d’inscription, puis 6 € par séance. Zoé écrit :<br>P = 26x<br>C’est faux. Pour 2 séances, sa formule donne 52 €. On paie en réalité :<br>20 + 6 × 2 = 32<br>L’inscription se paie une seule fois :<br>P = 6x + 20']],
  cloze: [['Dans une formule, une {{a}} remplace le nombre qui peut changer.', 'lettre', ['parenthèse', 'virgule', 'unité'], 'Ex. : P = 8x + 5'],
    ['Pour contrôler ma formule, je remplace x par un {{a}}.', 'nombre', ['signe', 'point', 'résultat'], 'Ex. : si x = 3, alors P = 8 × 3 + 5 = 29.']],
  note: ['écrire une formule', ['<strong>Titre :</strong> Écrire une formule.', 'Une corde mesure 40 m. On coupe des morceaux de 3 m.', 'Je note [[x]] le nombre qui change, ici le nombre de morceaux.', 'Pour 5 morceaux, il reste :<br>40 − 3 × 5 = 25', 'Pour x morceaux, il reste :<br>R = [[40 − 3x]]', 'Cette formule donne R [[en fonction de]] x.']],
  check: [['Un forfait coûte 12 €, puis 5 € par film. On note x le nombre de films. Quel est le prix P, en euros ?', ['P = 5x + 12', 'P = 12x + 5', 'P = 17x', 'P = 5x − 12'], 'Pour x films, on paie 5x euros, plus le forfait.'],
    ['Un rectangle a deux côtés de 8 cm et deux côtés de x cm. Quel est son périmètre P, en centimètres ?', ['P = 2x + 16', 'P = 8x', 'P = x + 8', 'P = 2x + 8'], 'On ajoute les quatre côtés : x + x + 8 + 8.']]
}),
FoncLesson('fn3', '4e', 'Remplir un tableau de valeurs', 'remplacer x par un nombre', {
  aim: 'Tu sauras utiliser une formule pour remplir un tableau de valeurs.',
  recall: [['Combien vaut 7² ?', ['49', '14', '9', '72'], '7² = 7 × 7 = 49'], ['Combien vaut 50 − 6 × 4 ?', ['26', '176', '40', '74'], 'On calcule d’abord le produit : 6 × 4 = 24. Puis 50 − 24 = 26.']],
  see: [['Un tableau de valeurs', `Une pompe vide un bassin de 120 L. Au bout de x minutes, il reste V litres :<br>V = 120 − 15x<br>${T('V', [0, 2, 4, 6, 8], [120, 90, 60, 30, 0])}Première ligne : les nombres choisis pour x.<br>Deuxième ligne : les valeurs de V calculées avec la formule.`],
    ['Calculer une valeur', 'Quelle est la valeur de V pour x = 6 ?<br>① J’écris la formule :<br>V = 120 − 15x<br>② Je remplace x par 6 :<br>V = 120 − 15 × 6<br>③ Je calcule d’abord le produit :<br>V = 120 − 90 = 30']],
  walk: [['Une formule avec un carré', `On utilise la formule A = x² + 12.${T('A', [1, 3, 4, 7], ['…', '…', '…', '…'])}`, ['Pour x = 1 :<br>A = 1² + 12 = 1 + 12 = 13', 'Pour x = 3 :<br>A = 3² + 12 = 9 + 12 = 21', 'Pour x = 4 et pour x = 7 :<br>A = 16 + 12 = 28<br>A = 49 + 12 = 61', `Le tableau est complet :${T('A', [1, 3, 4, 7], [13, 21, 28, 61])}`]]],
  kinds: ['a3', 'b3'], more: ['c3', 'd3'],
  proof: [['Deux formules, un même tableau', `Voici les valeurs de 3(x + 2) :${T('A', [0, 1, 5], [6, 9, 21])}Et les valeurs de 3x + 6 :${T('B', [0, 1, 5], [6, 9, 21])}On développe : 3(x + 2) = 3x + 6. Les valeurs sont donc égales pour tous les nombres x.<br><em>Démontré avec la distributivité.</em>`]],
  trap: [['On utilise D = x² + 4 avec x = 5. Tom calcule :<br>5 × 2 + 4 = 14<br>C’est faux : le carré de 5 n’est pas le double de 5.<br>D = 5² + 4<br>D = 25 + 4 = 29'],
    ['On utilise P = 3x + 1 avec x = 4. Lou écrit :<br>34 + 1 = 35<br>C’est faux : 3x veut dire 3 × x.<br>P = 3 × 4 + 1<br>P = 12 + 1 = 13']],
  cloze: [['Pour calculer une valeur, je {{a}} la lettre par un nombre.', 'remplace', ['multiplie', 'divise', 'compare'], 'Ex. : si x = 4, alors V = 100 − 5 × 4 = 80.'],
    ['Quand la formule contient x², je calcule le {{a}} avant d’additionner.', 'carré', ['double', 'triple', 'périmètre'], 'Ex. : si x = 6, alors A = 6² + 1 = 36 + 1 = 37.']],
  note: ['le tableau de valeurs', ['<strong>Titre :</strong> Remplir un tableau de valeurs.', 'J’utilise la formule A = x² + 5.', 'Je [[remplace]] x par chaque nombre de la première ligne.', 'Pour x = 3 :<br>A = 3² + 5 = [[14]]', T('A', [0, 1, 3, 10], [5, 6, 14, 105])]],
  check: [[`Voici un tableau de valeurs de T = 30 − 4x.${T('T', [0, 2, 5, 7], [30, 22, '?', 2])}Quel nombre manque ?`, ['10', '130', '21', '12'], 'Pour x = 5, on calcule T = 30 − 4 × 5 = 30 − 20 = 10.'],
    [`Quelle formule donne ce tableau de valeurs ?${T('V', [1, 2, 3, 6], [4, 7, 12, 39])}`, ['V = x² + 3', 'V = 3x + 1', 'V = 4x', 'V = x + 3'], 'V = 3x + 1 convient pour x = 1 et pour x = 2, mais donne 10 pour x = 3. Seule V = x² + 3 convient partout.']]
}),
FoncLesson('fn4', '4e', 'Tracer un graphique', 'du tableau à la courbe', {
  aim: 'Tu sauras placer les points d’un tableau de valeurs, puis tracer la représentation graphique.',
  recall: [['Le point M a pour coordonnées (3 ; 8). Quelle est son abscisse ?', ['3', '8', '11', '5'], 'On écrit toujours l’abscisse en premier.'], ['On utilise la formule A = x(10 − x). Combien vaut A pour x = 4 ?', ['24', '36', '6', '10'], 'On calcule A = 4 × (10 − 4) = 4 × 6 = 24.']],
  see: [['Le tableau', `Avec 20 m de grillage, on forme un enclos rectangulaire. Un côté mesure x mètres, l’autre 10 − x mètres. L’aire, en mètres carrés, est :<br>A = x(10 − x)${T('A', pen, pen.map(area))}Chaque colonne va donner un point.`],
    ['Placer les points', 'La colonne « 2 et 16 » donne le point de coordonnées (2 ; 16).<br>La valeur de x est l’abscisse.<br>La valeur de A est l’ordonnée.<br>Je place ainsi les sept points.', fence({ pts: pen.map(x => [x, area(x)]), guide: [2, 16] })],
    ['Relier les points', 'Les points ne sont pas alignés. Je les relie à main levée, par une courbe régulière, sans angle.<br>J’obtiens la <strong>représentation graphique</strong> de A en fonction de x.', fence({ curves: [all], pts: pen.map(x => [x, area(x)]) })],
    ['Une distance de freinage', `Sur route sèche, la distance de freinage dépend de la vitesse. On note x la vitesse, en km/h, et D la distance, en mètres. D est proche de :<br>D = x² ÷ 200${T('D', [20, 40, 60, 80, 100, 120], [2, 8, 18, 32, 50, 72])}La page suivante montre comment tracer D en fonction de x.`]],
  walk: [['Tracer la courbe', 'On trace D = x² ÷ 200 en fonction de x.', ['Je gradue l’axe des abscisses jusqu’à 120.', 'La plus grande valeur de D est 72 : je gradue l’axe des ordonnées jusqu’à 80.', 'Je place les six points, puis je les relie par une courbe régulière.'], G('Vitesse x (km/h)', 'Distance D (m)', 20, 20, 120, 80, { curves: [[0, 20, 40, 60, 80, 100, 120].map(x => [x, x * x / 200])], pts: [20, 40, 60, 80, 100, 120].map(x => [x, x * x / 200]) })],
    ['Des points alignés', `Au bout de x minutes, un bac contient V litres : V = 5x + 10.${T('V', [0, 2, 4, 6], [10, 20, 30, 40])}`, ['Je place les quatre points du tableau.', 'Les points sont alignés : je les relie avec la règle.'], G('Temps x (min)', 'Volume V (L)', 1, 10, 7, 50, { mx: 0, my: 0, lines: [[[0, 10], [6, 40]]], pts: [[0, 10], [2, 20], [4, 30], [6, 40]] })]],
  kinds: ['a4', 'b4'], more: ['c4', 'd4'], write: [false, true],
  proof: [['Pourquoi pas la règle ?', 'Sur l’enclos, relions (4 ; 24) et (5 ; 25) avec la règle. Pour x = 4,5, on lirait 24,5.<br>La formule donne :<br>4,5 × (10 − 4,5) = 24,75<br>Le segment ne passe pas par le bon point : la vraie courbe est plus haut.<br><em>Vérifié sur un exemple.</em>']],
  trap: [['Pour x = 1, le tableau donne A = 9. Noé place le point (9 ; 1).<br>C’est faux : il a échangé les deux nombres.<br>La valeur de x se lit sur l’axe des abscisses : le bon point est (1 ; 9).', fence({ curves: [all], pts: [[1, 9, 'juste', 1], [9, 1, 'faux']] })]],
  cloze: [['Chaque {{a}} du tableau de valeurs donne un point du graphique.', 'colonne', ['ligne', 'case', 'unité'], 'Ex. : « 3 et 21 » donne le point (3 ; 21).'],
    ['La valeur de x donne l’{{a}} du point.', 'abscisse', ['ordonnée', 'origine', 'aire'], 'Ex. : pour x = 7 et A = 21, je place le point (7 ; 21).']],
  note: ['tracer un graphique', ['<strong>Titre :</strong> Tracer un graphique.', 'Formule : A = x(6 − x)', `${T('A', [0, 1, 2, 3, 4, 5, 6], [0, 5, 8, 9, 8, 5, 0])}La colonne « 2 et 8 » donne le point [[(2 ; 8)]].`, 'Je relie les points par une [[courbe]] régulière.', 'J’utilise la règle seulement si les points sont alignés.'], G('x', 'A', 1, 2, 7, 10, { mx: 0, my: 0, curves: [[[0, 0], [1, 5], [2, 8], [3, 9], [4, 8], [5, 5], [6, 0]]], pts: [[0, 0], [1, 5], [2, 8], [3, 9], [4, 8], [5, 5], [6, 0]] })],
  check: [['Un seul de ces points est sur la représentation graphique de V = 12 − 2x. Lequel ?', ['Le point R', 'Le point S', 'Le point T', 'Le point U'], 'Pour x = 4, on calcule V = 12 − 2 × 4 = 4. Le point R a pour coordonnées (4 ; 4).', 0, G('x', 'V', 1, 2, 8, 14, { mx: 0, pts: [[4, 4, 'R'], [4, 8, 'S'], [2, 10, 'T'], [6, 2, 'U']] })],
    ['Quels points sont sur la représentation graphique de P = 3x + 2 ?', ['(1 ; 5)', '(4 ; 14)', '(5 ; 1)', '(0 ; 3)'], 'Pour x = 1, P = 5. Pour x = 4, P = 14. Pour x = 5, P = 17. Pour x = 0, P = 2.', [0, 1]]]
})
];
}
foncTidy(CHAPTERS.fonc.course);
