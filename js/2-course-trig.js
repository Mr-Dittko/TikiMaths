/* ===== 2 · DATA COURS « TRIGONOMÉTRIE » : 4e, co1 à co4 et co13 (côté adjacent, cosinus, calculatrice, calculer un angle, autre angle aigu). Notes : docs/contenu/trigonometrie_lot1.md ===== */
// Rédaction : « Je sais que… J'utilise… Je conclus… ». Le triangle change à chaque exemple ; il reste le même à l'intérieur d'un exemple.
// `see`, `walk`, `proof`, `trap` = listes d'écrans ; `more` : modèles ajoutés à la série ; `write` : pages « À toi » avec réponse à écrire ; `wide` : choix longs, une colonne ; `calc` : bouton de la calculatrice sur les pages d'exemple
const TrigLesson = (id, level, title, goal, d) => { const Q = ([p, c, e, a, fig, calc]) => ({ p, c, a: a || 0, e, ...(fig ? { fig } : {}), ...(calc ? { calc } : {}) }), F = (fig, calc) => ({ ...(fig ? { fig } : {}), ...(calc ? { calc } : {}) }), W = d.write || [false, false]; return { id, level, title, goal, pages: [
  { t: 'text', k: 'goal', html: d.aim },
  { t: 'quiz', title: 'Rappel', grid: true, qs: d.recall.map(Q) },
  ...d.see.map(([title, html, fig, calc, k]) => ({ t: 'text', k: k || 'discover', title, html, ...F(fig, calc) })),
  ...d.walk.map(([title, intro, steps, fig, calc]) => ({ t: 'steps', title, intro, steps, ...F(fig, calc) })),
  { t: 'try', spec: { trig: d.kinds[0] }, serie: { trig: [d.kinds[0], ...d.more] }, grid: true, label: 'À toi', write: W[0] },
  { t: 'try', spec: { trig: d.kinds[1] }, write: W[1], stepQ: true, compact: true, grid: true, label: 'À toi : exercice 2' },
  ...(d.proof || []).map(([title, html, fig, calc]) => ({ t: 'text', k: 'proof', title, html, ...F(fig, calc) })),
  ...d.trap.map(([html, fig, calc]) => ({ t: 'text', k: 'trap', html, ...F(fig, calc) })),
  { t: 'cloze', title: 'Je prépare mon bilan', parts: d.cloze.map(([text, w, distract, ex]) => ({ text, blanks: Object.fromEntries([].concat(w).map((x, i) => ['ab'[i], x])), distract, ex })) },
  { t: 'cahier', title: 'Bilan : ' + d.note[0], lines: d.note[1], ...F(d.note[2]) },
  { t: 'quiz', title: 'Je vérifie', grid: !d.wide, qs: d.check.map(Q) }
] }; };
// Mise au propre d'une liste de leçons, sur place : espaces insécables (« 5 cm », « l'angle B », « cos(B) = ») dans les textes et les figures
const trigTidy = list => Later.tidy(list, trigRaw); const trigRaw = list => {
  eqTidy(list);
  const cm = v => v.replace(/(\d) (cm|m)\b/g, '$1\u00a0$2'), fix = (o, tie) => Object.keys(o).forEach(k => {
    if (typeof o[k] === 'string') { o[k] = cm(o[k]); if (tie || /^(html|intro|p|e|text|ex)$/.test(k)) o[k] = TrigKit.tie(o[k]); }
    else if (o[k] && typeof o[k] === 'object' && k !== 'spec') fix(o[k], k === 'steps' || k === 'lines');
  }); fix(list);
};
{ // n = [sommet de l'angle droit, P, Q] ; a, b = longueurs des côtés [RP] et [RQ] ; r = rotation ; mark = angle étudié
  const T = (n, a, b, r, mark, o = {}) => TrigKit.fig({ n: [...n], a, b, r, s: 1, mark, ...o }), c = (i, x) => `<span class="c${i}">${x}</span>`;
  const ABC = o => T('ABC', 40, 58, 270, 'P', o), nest = o => ThalKit.fig({ n: [...'BMNAC'], g: [8, 10, 6], k: 0.5, d: 20, s: -1, code: true, ...o });
CHAPTERS.trig.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : une figure, un exemple, puis à toi.';
CHAPTERS.trig.course = [
TrigLesson('co1', '4e', 'Le côté adjacent', 'ne pas le confondre avec l’hypoténuse', {
  aim: 'Dans un triangle rectangle, tu sais déjà repérer l’hypoténuse. Tu sauras maintenant reconnaître le côté adjacent à un angle aigu.',
  recall: [['Un angle aigu mesure :', ['moins de 90°', 'exactement 90°', 'plus de 90°', '180°'], 'Un angle aigu est plus petit qu’un angle droit.'], ['Le triangle KLM est rectangle en K. Quelle est l’hypoténuse ?', ['[LM]', '[KL]', '[KM]', 'Le point K'], 'L’hypoténuse est le côté en face de l’angle droit K.']],
  see: [['Un angle droit, deux angles aigus', 'Le triangle ABC est rectangle en A.<br>L’angle A est droit : il mesure 90°.<br>Les angles B et C sont <strong>aigus</strong> : chacun mesure moins de 90°.<br>On s’intéresse à l’angle B, marqué sur la figure.', ABC()],
    ['Le côté adjacent à l’angle B', `L’angle B est formé par deux côtés : [AB] et [BC].<br>${c(2, '[BC] est l’hypoténuse')} (tirets).<br>${c(1, '[AB] est le côté adjacent')} à l’angle B (trait plein).<br>Le <strong>côté adjacent</strong> touche l’angle, mais ce n’est pas l’hypoténuse.`, ABC({ col: true })]],
  walk: [['Un triangle tourné', 'Quel est le côté adjacent à l’angle P ?', ['L’angle droit est en N. L’hypoténuse est le côté en face : [MP].', 'L’angle P est formé par les côtés [NP] et [MP].', '[MP] est l’hypoténuse. Le côté adjacent à l’angle P est donc [NP].'], T('NPM', 56, 42, 200, 'P')],
    ['Et pour l’autre angle ?', 'C’est le même triangle, mais on regarde l’angle M.', ['L’hypoténuse ne change pas : c’est [MP].', 'L’angle M est formé par les côtés [MN] et [MP].', 'Le côté adjacent à l’angle M est [MN]. Quand on change d’angle, le côté adjacent change.'], T('NPM', 56, 42, 200, 'Q')]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1'],
  trap: [['On regarde l’angle E. Sami répond : « Le côté adjacent est [EF], car il touche l’angle E. »<br>C’est faux : [EF] est l’hypoténuse, le côté en face de l’angle droit D.<br>Le côté adjacent à l’angle E est [DE].', T('DEF', 58, 40, 75, 'P')]],
  cloze: [['Dans un triangle rectangle, deux angles sont {{a}}.', 'aigus', ['droits', 'obtus', 'plats'], 'Ex. : le triangle ABC est rectangle en A ; les angles B et C mesurent moins de 90°.'],
    ['Le côté {{a}} à un angle aigu touche cet angle. Le côté le plus long est l’{{b}}.', ['adjacent', 'hypoténuse'], ['opposé', 'angle droit'], 'Ex. : le triangle ABC est rectangle en A ; pour l’angle B, le premier est [AB] ; le second est [BC].']],
  note: ['le côté adjacent', ['<strong>Titre :</strong> Le côté adjacent à un angle aigu.', 'Dans un triangle rectangle, un [[angle aigu]] est formé par deux côtés : l’[[hypoténuse]] et le [[côté adjacent]] à cet angle.', 'Exemple : le triangle ABC est rectangle en A.', 'Le côté adjacent à l’angle B est [AB].', 'Le côté adjacent à l’angle C est [AC].'], ABC({ h: 130 })],
  check: [['Quel est le côté adjacent à l’angle S ?', ['[RS]', '[ST]', '[RT]', 'Le point R'], 'L’angle S est formé par [RS] et [ST]. L’hypoténuse est [ST].', 0, T('RTS', 38, 56, 130, 'Q', { h: 150 })],
    ['Le triangle UVW est rectangle en V. Quelles affirmations sont vraies ?', ['[UW] est l’hypoténuse', '[UV] est le côté adjacent à l’angle U', '[UW] est le côté adjacent à l’angle W', '[VW] est le côté adjacent à l’angle U'], 'L’angle U est formé par [UV] et par l’hypoténuse [UW].', [0, 1]]], wide: true
}),
TrigLesson('co2', '4e', 'Le cosinus d’un angle', 'un quotient de deux longueurs', {
  aim: 'Tu sauras écrire le cosinus d’un angle aigu avec les longueurs de deux côtés d’un triangle rectangle.',
  recall: [['Lequel de ces quotients est inférieur à 1 ?', ['6/11', '11/6', '9/4', '7/7'], 'Le numérateur 6 est plus petit que le dénominateur 11.'], ['Le triangle EFG est rectangle en E. Quel est le côté adjacent à l’angle G ?', ['[EG]', '[FG]', '[EF]', 'Le point E'], 'L’angle G est formé par [EG] et par l’hypoténuse [FG].']],
  see: [['Un même angle, deux triangles', 'Les triangles BMN et BAC sont rectangles en M et en A. Ils ont le même angle B.<br>On divise le côté adjacent par l’hypoténuse.<br>Petit triangle :<br>4 ÷ 5 = 0,8<br>Grand triangle :<br>8 ÷ 10 = 0,8<br>Les deux quotients sont égaux.', nest({ len: { p1: '4 cm', g1: '8 cm', p2: '5 cm', g2: '10 cm' } })],
    ['Le cosinus', `Ce quotient dépend seulement de l’angle. On l’appelle le <strong>cosinus</strong> de l’angle :<br>longueur du ${c(1, 'côté adjacent')} divisée par longueur de l’${c(2, 'hypoténuse')}.<br>Le triangle IJK est rectangle en I :<br>cos(J) = ⟦${c(1, 'IJ')}|${c(2, 'JK')}⟧<br>On lit « cosinus de J ».`, T('IJK', 54, 36, 320, 'P', { col: true })]],
  walk: [['Écrire un cosinus', 'Combien vaut cos(T) ?', ['L’angle droit est en S. L’hypoténuse est [RT].', 'Le côté adjacent à l’angle T est [ST].', 'J’écris le quotient :<br>cos(T) = ST/RT', 'Je remplace par les longueurs :<br>cos(T) = 20/29'], T('STR', 20, 21, 160, 'P', { len: { RP: '20 cm', PQ: '29 cm', RQ: '21 cm' } })]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2'],
  proof: [['Démonstration : 1', 'Pourquoi le quotient est-il le même dans les deux triangles ?<br>Les droites (MN) et (AC) sont perpendiculaires à (AB). Elles sont donc parallèles.<br>Les points B, M, A sont alignés. Les points B, N, C sont alignés.<br>D’après le théorème de Thalès :<br>BM/BA = BN/BC', nest()],
    ['Démonstration : 2', 'On écrit les produits en croix de BM/BA = BN/BC :<br>BM × BC = BA × BN<br>Ce sont aussi les produits en croix de cette égalité :<br>BM/BN = BA/BC<br>Le quotient du côté adjacent par l’hypoténuse est donc le même dans les deux triangles.<br><em>Propriété démontrée avec le théorème de Thalès.</em>'],
    ['Toujours inférieur à 1', 'L’hypoténuse est le côté le plus long. Le côté adjacent est donc plus court qu’elle.<br>On divise une longueur par une longueur plus grande : le quotient est compris entre 0 et 1.<br>Le cosinus d’un angle aigu est <strong>compris entre 0 et 1</strong>.<br><em>Propriété démontrée.</em>']],
  trap: [['Yanis écrit :<br>cos(E) = 17/8<br>C’est faux : 17 ÷ 8 = 2,125 et un cosinus d’angle aigu est inférieur à 1.<br>L’hypoténuse se place au dénominateur :<br>cos(E) = DE/EF = 8/17', T('DEF', 8, 15, 20, 'P', { len: { RP: '8 cm', PQ: '17 cm' } })]],
  cloze: [['Pour obtenir un cosinus, on divise la longueur du côté {{a}} par celle de l’{{b}}.', ['adjacent', 'hypoténuse'], ['opposé', 'angle droit'], 'Ex. : le triangle ABC est rectangle en A ; cos(B) = AB/BC'],
    ['Le cosinus d’un angle aigu est toujours {{a}} à 1.', 'inférieur', ['supérieur', 'égal'], 'Ex. : 3 ÷ 4 = 0,75']],
  note: ['le cosinus', ['<strong>Titre :</strong> Le cosinus d’un angle aigu.', 'Le [[cosinus]] d’un angle aigu est le quotient de la longueur du [[côté adjacent]] par la longueur de l’[[hypoténuse]].', 'Le triangle ABC est rectangle en A :<br>cos(B) = AB/BC', 'Exemple : AB = 5 cm et BC = 13 cm.<br>cos(B) = 5/13', 'Le cosinus d’un angle aigu est [[compris entre 0 et 1]].'], T('ABC', 45, 52, 270, 'P', { h: 120 })],
  check: [['Quel quotient est égal à cos(L) ?', ['KL/JL', 'JL/KL', 'JK/JL', 'JK/KL'], 'Le côté adjacent à l’angle L est [KL]. L’hypoténuse est [JL].', 0, T('KJL', 40, 52, 45, 'Q', { h: 150 })],
    ['Le triangle PQR est rectangle en Q.<br>PQ = 12 cm ; QR = 35 cm ; PR = 37 cm<br>Combien vaut cos(P) ?', ['12/37', '37/12', '35/37', '12/35'], 'Le côté adjacent à l’angle P est [PQ]. L’hypoténuse est [PR].<br>cos(P) = PQ/PR = 12/37']]
}),
TrigLesson('co3', '4e', 'Le cosinus à la calculatrice', 'mode degré, touche cos, arrondi', {
  aim: 'Tu sauras calculer le cosinus d’un angle avec une calculatrice réglée en mode degré, puis arrondir le résultat.<br>Tu peux utiliser ta calculatrice, ou celle de l’application avec le bouton 🧮.',
  recall: [['Avec un rapporteur, en quelle unité mesure-t-on un angle ?', ['En degrés', 'En centimètres', 'En grammes', 'En centièmes'], 'Un angle droit mesure 90 degrés : on écrit 90°.'], ['Quel est l’arrondi au centième de 0,473 ?', ['0,47', '0,48', '0,5', '0,4'], 'Le chiffre des millièmes est 3 : on arrondit au centième inférieur.']],
  see: [['Régler le mode degré', 'Une calculatrice connaît plusieurs unités d’angle. Au collège, on choisit le <strong>degré</strong> : « DEG », « Degré » ou « D » dans les réglages.<br><strong>Le test</strong> : tape cos(60).<br>① Tu lis 0,5 : le mode est bon.<br>② Tu lis un autre nombre : change le mode.<br>La calculatrice de l’application est toujours en degrés.', null, true],
    ['Calculer, puis arrondir', 'On cherche cos(35°).<br>① Je tape cos(35) et je lis 0,8191520443.<br>② Ce nombre est une valeur approchée. Je l’arrondis au centième : le chiffre des millièmes est 9.<br>③ J’écris avec le signe ≈ :<br>cos(35°) ≈ 0,82', null, true]],
  walk: [['Un autre angle', 'On cherche cos(50°), arrondi au centième.', ['Je teste le mode : cos(60) affiche 0,5.', 'Je tape cos(50) et je lis 0,6427876097.', 'Le chiffre des millièmes est 2 : j’arrondis au centième inférieur.', 'J’écris avec le signe ≈ :<br>cos(50°) ≈ 0,64'], null, true]],
  kinds: ['a3', 'b3'], more: ['c3'], write: [true, true],
  proof: [['Pourquoi cos(60°) = 0,5 ?', 'Le triangle EFG est équilatéral : ses côtés mesurent 6 cm et ses angles mesurent 60°.<br>On trace la hauteur [EH] : H est aussi le milieu de [FG], donc GH = 3 cm.<br>Le triangle EHG est rectangle en H :<br>cos(G) = GH/EG = 3/6 = 0,5<br><em>Valeur exacte, démontrée.</em>', T('HEG', 5.196, 3, 270, 'Q', { mt: '60°', len: { PQ: '6 cm', RQ: '3 cm' }, ext: { n: 'F', d: 3 } })]],
  trap: [['Inès tape cos(60) et lit −0,9524129804.<br>Elle écrit :<br>cos(60°) ≈ −0,95<br>C’est faux : le cosinus d’un angle aigu est compris entre 0 et 1.<br>Sa calculatrice est en mode radian, une autre unité d’angle. Elle choisit le mode degré et elle lit 0,5.']],
  cloze: [['Avant de calculer un cosinus, je règle la calculatrice en mode {{a}}.', 'degré', ['radian', 'grade'], 'Ex. : cos(60) affiche 0,5.'],
    ['Devant une valeur arrondie, j’écris le signe {{a}}.', '≈', ['=', '+', '÷'], 'Ex. : la calculatrice affiche 0,8191520443 et je garde 0,82.']],
  note: ['le cosinus à la calculatrice', ['<strong>Titre :</strong> Le cosinus à la calculatrice.', 'Je règle la calculatrice en [[mode degré]].', 'Je teste : cos(60) doit afficher 0,5.', 'Je tape cos, puis la mesure de l’angle.', 'J’arrondis et j’écris le signe [[≈]].', 'Exemple, arrondi au centième :<br>cos(35°) ≈ 0,82']],
  check: [['Nour tape cos(60) et lit 0,5. Que peut-on dire ?', ['Le mode est « degré »', 'Le mode est « radian »', 'La touche est fausse', 'Il faut arrondir'], 'En mode degré, cos(60) affiche exactement 0,5.'],
    ['Combien vaut cos(20°), arrondi au centième ?', ['0,94', '0,93', '0,41', '0,9'], 'La calculatrice affiche 0,9396926208. Le chiffre des millièmes est 9 : on arrondit au centième supérieur.', 0, null, true]]
}),
TrigLesson('co4', '4e', 'Calculer un angle', 'à partir de deux longueurs', {
  aim: 'Tu sauras calculer la mesure d’un angle aigu d’un triangle rectangle, quand tu connais le côté adjacent et l’hypoténuse.',
  recall: [['Quel est l’arrondi à l’unité de 38,62 ?', ['39', '38', '38,6', '40'], 'Le chiffre des dixièmes est 6 : on arrondit à l’unité supérieure.'], ['Le triangle GHI est rectangle en G. Quel quotient est égal à cos(H) ?', ['GH/HI', 'HI/GH', 'GI/HI', 'GI/GH'], 'Le côté adjacent à l’angle H est [GH]. L’hypoténuse est [HI].']],
  see: [['Retrouver l’angle', 'Tu connais l’angle et tu cherches son cosinus : touche cos.<br>cos(60°) = 0,5<br>Tu connais le cosinus et tu cherches l’angle : touche <strong>cos⁻¹</strong>.<br>Tape cos⁻¹(0,5) et tu lis 60 : l’angle mesure 60°.<br>Sur ta calculatrice, c’est souvent « seconde » ou « SHIFT », puis cos. Elle s’appelle parfois Arccos ou Acs.', null, true],
    ['Je sais que, j’utilise', '<strong>Je sais que</strong> : le triangle ABC est rectangle en A, AB = 5 cm et BC = 8 cm.<br><strong>J’utilise</strong> le cosinus de l’angle B :<br>cos(B) = AB/BC<br>cos(B) = 5/8', T('ABC', 5, 6.245, 270, 'P', { mt: '?', len: { RP: '5 cm', PQ: '8 cm' } })],
    ['Je conclus', 'Je tape cos⁻¹(5 ÷ 8) et je lis 51,31781255.<br><strong>Je conclus</strong> : l’angle B mesure environ 51°.', T('ABC', 5, 6.245, 270, 'P', { mt: '51°', len: { RP: '5 cm', PQ: '8 cm' } }), true]],
  walk: [['Un triangle tourné', 'Combien mesure l’angle K, arrondi au degré ?', ['<strong>Je sais que</strong> : le triangle KLM est rectangle en L, KL = 4,5 cm et KM = 9,2 cm.', '<strong>J’utilise</strong> le cosinus de l’angle K :<br>cos(K) = KL/KM = ⟦4,5|9,2⟧', 'Je tape cos⁻¹(4,5 ÷ 9,2) et je lis 60,71655641.', '<strong>Je conclus</strong> : l’angle K mesure environ 61°.'], T('LMK', 8.024, 4.5, 30, 'Q', { h: 140, mt: '?', len: { RQ: '4,5 cm', PQ: '9,2 cm' } }), true]],
  kinds: ['a4', 'b4'], more: ['c4', 'd4'], write: [true, true],
  proof: [['Vérifier son résultat', 'Avec cos(B) = 5/8, on a trouvé un angle d’environ 51°. On vérifie avec la touche cos :<br>cos(51°) ≈ 0,63<br>5 ÷ 8 ≈ 0,63<br>Les deux arrondis sont égaux.<br>À chaque cosinus compris entre 0 et 1 correspond un seul angle aigu.<br><em>Propriété admise, vérifiée sur cet exemple.</em>', null, true]],
  trap: [['Le triangle DEF est rectangle en D, avec DE = 7 cm et EF = 10 cm. Enzo tape cos(7 ÷ 10) et lit 0,9999253697. Il conclut : « L’angle E mesure 1°. »<br>C’est faux : la touche cos donne un cosinus, pas un angle.<br>Il faut taper cos⁻¹(7 ÷ 10). L’angle E mesure environ 46°.', null, true],
    ['Attention, cos⁻¹ est le nom d’une touche. Il ne veut pas dire « 1 divisé par cos ».<br>Si la calculatrice affiche une erreur, regarde ton quotient : l’hypoténuse doit être au dénominateur.<br>cos⁻¹(9 ÷ 6) est impossible, car 9 ÷ 6 = 1,5 et un cosinus ne dépasse pas 1.', null, true]],
  cloze: [['La touche cos⁻¹ donne la mesure de l’angle à partir de son {{a}}.', 'cosinus', ['périmètre', 'aire', 'hypoténuse'], 'Ex. : je tape cos⁻¹(0,5) et je lis 60.'],
    ['Avant d’utiliser la touche cos⁻¹, j’écris un quotient avec l’hypoténuse au {{a}}.', 'dénominateur', ['numérateur', 'produit'], 'Ex. : le triangle ABC est rectangle en A, AB = 4 cm et BC = 9 cm ; je tape cos⁻¹(4 ÷ 9).']],
  note: ['calculer un angle', ['<strong>Titre :</strong> Calculer un angle avec le cosinus.', '<strong>Je sais que</strong> : le triangle DEF est [[rectangle]] en D, DE = 6 cm et EF = 9 cm.', '<strong>J’utilise</strong> le [[cosinus]] de l’angle E :<br>cos(E) = DE/EF = 6/9', 'Je tape [[cos⁻¹]](6 ÷ 9) et je lis 48,1896851.', '<strong>Je conclus</strong> : l’angle E mesure environ 48°.']],
  check: [['Combien mesure l’angle Y, arrondi au degré ?', ['54°', '36°', '58°', '1°'], 'cos(Y) = XY/YZ = 7/12<br>Il faut taper cos⁻¹(7 ÷ 12).', 0, T('XYZ', 7, 9.747, 240, 'P', { h: 130, mt: '?', len: { RP: '7 cm', PQ: '12 cm' } }), true],
    ['On sait que cos(H) = 0,3. Que faut-il taper pour trouver l’angle H ?', ['cos⁻¹(0,3)', 'cos(0,3)', '1 ÷ cos(0,3)', '0,3 ÷ cos'], 'On connaît le cosinus et on cherche l’angle : on utilise la touche cos⁻¹.']]
}),
// co13 : ajoutée le 29/12/2026 (l'identifiant suit l'ordre de création, la place suit la progression). Notes : docs/contenu/trigonometrie_co13.md
TrigLesson('co13', '4e', 'L’autre angle aigu', 'la somme des angles', {
  aim: 'Tu sauras trouver le troisième angle d’un triangle quand tu en connais deux. Dans un triangle rectangle, une soustraction suffit.',
  recall: [['Le triangle PQR est rectangle en Q. Combien mesure l’angle Q ?', ['90°', '180°', '45°', '60°'], 'L’angle Q est droit : il mesure 90°.'], ['Combien vaut 180 − (64 + 48) ?', ['68', '164', '78', '58'], 'On calcule d’abord la parenthèse : 64 + 48 = 112. Puis 180 − 112 = 68.']],
  see: [['Trois angles, 180° en tout', 'La somme des angles d’un triangle est égale à <strong>180°</strong>.<br>Dans le triangle DEF, l’angle D mesure 50° et l’angle E mesure 60°.<br>50 + 60 = 110<br>180 − 110 = 70<br>L’angle F mesure 70°.<br><em>Propriété admise, vue en 6e.</em>', T('DEF', 9.397, 8.66, 0, '', { h: 150, s: -1, code: false, ang: 50, am: { R: '50°', P: '60°', Q: '?' } })],
    ['Dans un triangle rectangle', 'Le triangle GHI est rectangle en G : l’angle G mesure 90°.<br>Pour les angles H et I, il reste :<br>180 − 90 = 90<br>Dans un triangle rectangle, <strong>la somme des deux angles aigus est égale à 90°</strong>.<br><em>Propriété démontrée avec la somme des angles.</em>', T('GHI', 48, 36, 180, 'P', { h: 150, am: { Q: '' } }), null, 'proof']],
  walk: [['Une seule soustraction', 'Combien mesure l’angle M ?', ['<strong>Je sais que</strong> : le triangle KLM est rectangle en L et l’angle K mesure 35°.', '<strong>J’utilise</strong> : la somme des angles K et M est égale à 90°.', 'Je calcule :<br>90 − 35 = 55', '<strong>Je conclus</strong> : l’angle M mesure 55°.'], T('LKM', 8.192, 5.736, 200, 'P', { h: 150, mt: '35°', am: { Q: '?' } })],
    ['D’abord le cosinus', 'Combien mesurent les angles S et T, arrondis au degré ?', ['<strong>Je sais que</strong> : le triangle RST est rectangle en R, RS = 6 cm et ST = 11 cm.', '<strong>J’utilise</strong> le cosinus de l’angle S :<br>cos(S) = RS/ST = 6/11', 'Je tape cos⁻¹(6 ÷ 11) et je lis 56,94426885.<br>L’angle S mesure environ 57°.', 'Pour l’autre angle aigu :<br>90 − 57 = 33<br><strong>Je conclus</strong> : l’angle T mesure environ 33°.'], T('RST', 6, 9.22, 240, 'P', { h: 130, mt: '?', len: { RP: '6 cm', PQ: '11 cm' }, am: { Q: '?' } }), true]],
  kinds: ['a13', 'b13'], more: ['c13', 'd13'], write: [true, true],
  trap: [['Le triangle UVW n’est pas rectangle. L’angle U mesure 40° et l’angle V mesure 75°. Noé calcule :<br>90 − 40 = 50<br>Il conclut : « L’angle W mesure 50°. »<br>C’est faux : il n’y a pas d’angle droit. On utilise les trois angles :<br>40 + 75 = 115<br>180 − 115 = 65<br>L’angle W mesure 65°.']],
  cloze: [['La somme des angles d’un triangle est égale à {{a}}.', '180°', ['90°', '360°', '100°'], 'Ex. : les trois angles d’un triangle équilatéral mesurent chacun 60°.'],
    ['Dans un triangle rectangle, la somme des deux angles {{a}} est égale à 90°.', 'aigus', ['droits', 'obtus', 'plats'], 'Ex. : un angle mesure 20° et l’autre mesure 70°.']],
  note: ['l’autre angle aigu', ['<strong>Titre :</strong> L’autre angle aigu.', 'La somme des angles d’un triangle est égale à [[180°]].', 'Dans un triangle rectangle, la somme des deux angles aigus est égale à [[90°]].', 'Exemple : le triangle ABC est rectangle en A et l’angle B mesure 28°.', '90 − 28 = 62', 'L’angle C mesure [[62°]].']],
  check: [['Le triangle EFG est rectangle en F. L’angle E mesure 17°. Combien mesure l’angle G ?', ['73°', '163°', '17°', '83°'], 'La somme des angles E et G est égale à 90° : 90 − 17 = 73.'],
    ['Un triangle a un angle de 30° et un angle de 80°. Est-il rectangle ?', ['Non, l’autre mesure 70°', 'Oui, l’autre mesure 90°', 'Oui, l’autre mesure 60°', 'On ne peut pas savoir'], '30 + 80 = 110 et 180 − 110 = 70. Aucun angle ne mesure 90°.']]
})
];
trigTidy(CHAPTERS.trig.course);
}
