/* ===== 2 · DATA COURS « TRIGONOMÉTRIE », fin : 3e, co9 à co12 (sinus et tangente, longueurs, angles, brevet), et fiche mémo. Notes : docs/contenu/trigonometrie_lot3.md ===== */
{ // T(noms [angle droit, P, Q], côté [RP], côté [RQ], rotation, angle marqué, options) ; `S` = calculatrice avec sin et tan
  const S = 'sct', T = (n, a, b, r, mark, o = {}) => TrigKit.fig({ n: [...n], a, b, r, s: 1, ...(mark ? { mark } : {}), ...o }), c = (i, x) => `<span class="c${i}">${x}</span>`;
  // Triangle à l'échelle, angle x en P, hypoténuse 10
  const H = (n, x, r, o = {}) => T(n, 10 * TrigKit.fx('cos', x), 10 * TrigKit.fx('sin', x), r, 'P', { mt: `${x}°`, ...o });
  const KLM = o => T('KLM', 50, 38, 160, 'P', o), CBD = o => H('CBD', 36, 200, { len: { PQ: '15 cm', RQ: '?' }, ...o }), MAN = o => T('MAN', 8.307, 10, 30, 'P', { mt: '?', len: { RQ: '10 cm', PQ: '13 cm' }, ...o }), zip = o => T('BCA', 40, 9, 180, 'P', { len: { RP: '40 m', RQ: '9 m' }, ...o });
const L = [
TrigLesson('co9', '3e', 'Sinus et tangente', 'deux autres quotients', {
  aim: 'Tu connais le cosinus d’un angle aigu. Tu sauras maintenant repérer le côté opposé à un angle, et écrire son sinus et sa tangente.',
  recall: [['Le triangle ABC est rectangle en B. Quelle est l’hypoténuse ?', ['[AC]', '[AB]', '[BC]', 'Le point B'], 'L’hypoténuse est en face de l’angle droit B.'], ['Le triangle ABC est rectangle en B. Quel quotient est égal à cos(C) ?', ['BC/AC', 'AC/BC', 'AB/AC', 'AB/BC'], 'Le côté adjacent à l’angle C est [BC].']],
  see: [['Le côté opposé', `Le triangle KLM est rectangle en K. On regarde l’angle L.<br>${c(2, '[LM] est l’hypoténuse')} (tirets).<br>${c(1, '[KL] est le côté adjacent')} (trait plein).<br>${c(3, '[KM] est le côté opposé')} (points).<br>Le <strong>côté opposé</strong> est en face de l’angle L : il ne le touche pas.`, KLM({ col: 'opp' })],
    ['Trois quotients', 'Le <strong>sinus</strong> est le quotient du côté opposé par l’hypoténuse :<br>sin(L) = KM/LM<br>La <strong>tangente</strong> est le quotient du côté opposé par le côté adjacent :<br>tan(L) = KM/KL<br>Pour le cosinus, rien ne change :<br>cos(L) = KL/LM', KLM({ h: 140, col: 'opp' })],
    ['💡 Une astuce pour retenir', 'On retient trois mots : <strong>CAH, SOH, TOA</strong>.<br>CAH : cosinus, adjacent, hypoténuse.<br>SOH : sinus, opposé, hypoténuse.<br>TOA : tangente, opposé, adjacent.<br>La deuxième lettre donne le numérateur. La troisième donne le dénominateur.']],
  walk: [['Avec des longueurs', 'Combien valent sin(P) et tan(P) ?', ['L’hypoténuse est [PS]. Le côté opposé à l’angle P est [RS]. Le côté adjacent est [PR].', 'Sinus : opposé sur hypoténuse.<br>sin(P) = RS/PS = 28/53', 'Tangente : opposé sur adjacent.<br>tan(P) = RS/PR = 28/45'], T('RPS', 45, 28, 335, 'P', { h: 140, len: { RP: '45 cm', RQ: '28 cm', PQ: '53 cm' } })]],
  kinds: ['a9', 'b9'], more: ['c9', 'd9'],
  proof: [['Quelles valeurs possibles ?', 'L’hypoténuse est le côté le plus long.<br>Diviser le côté opposé par l’hypoténuse donne donc un nombre compris entre 0 et 1.<br>Le <strong>sinus</strong> d’un angle aigu est compris entre 0 et 1.<br>La <strong>tangente</strong> peut dépasser 1 : le côté opposé est parfois plus long que le côté adjacent.<br><em>Propriété démontrée.</em>'],
    ['Seul l’angle compte', 'Deux triangles rectangles ont un angle aigu de même mesure.<br>On peut les emboîter. D’après le théorème de Thalès, leurs longueurs sont proportionnelles.<br>Les quotients de deux côtés correspondants sont donc égaux.<br>Le sinus et la tangente dépendent seulement de l’angle, comme le cosinus.<br><em>Propriété démontrée avec le théorème de Thalès.</em>']],
  trap: [['On cherche tan(G). Tom écrit :<br>tan(G) = FG/FH<br>C’est faux : Tom a pris les côtés de l’angle H.<br>Pour l’angle G, le côté opposé est [FH] et le côté adjacent est [FG] :<br>tan(G) = FH/FG<br>Quand on change d’angle, l’opposé et l’adjacent s’échangent.', T('FGH', 34, 52, 290, 'P', { h: 140 })]],
  cloze: [['Le côté {{a}} à un angle est en face de cet angle.', 'opposé', ['adjacent', 'plus court'], 'Ex. : le triangle KLM est rectangle en K ; pour l’angle L, c’est [KM].'],
    ['Le {{a}} est le quotient du côté opposé par l’hypoténuse.', 'sinus', ['cosinus', 'périmètre'], 'Ex. : le triangle KLM est rectangle en K ; pour l’angle L, ce quotient est KM/LM.'],
    ['La {{a}} est le quotient du côté opposé par le côté adjacent.', 'tangente', ['hauteur', 'somme'], 'Ex. : le triangle KLM est rectangle en K ; pour l’angle L, ce quotient est KM/KL.']],
  note: ['sinus et tangente', ['<strong>Titre :</strong> Cosinus, sinus et tangente.', 'Le triangle ABC est rectangle en A. On regarde l’angle B.', '[[Cosinus]] : adjacent sur hypoténuse.<br>cos(B) = AB/BC', '[[Sinus]] : opposé sur hypoténuse.<br>sin(B) = AC/BC', '[[Tangente]] : opposé sur adjacent.<br>tan(B) = AC/AB']],
  check: [['Quel quotient est égal à sin(E) ?', ['DF/EF', 'DE/EF', 'DF/DE', 'EF/DF'], 'Le côté opposé à l’angle E est [DF]. L’hypoténuse est [EF].', 0, T('DEF', 36, 54, 110, 'P', { h: 140 })],
    ['Le triangle RST est rectangle en S. Quelles égalités sont vraies ?', ['sin(R) = ST/RT', 'tan(R) = ST/RS', 'cos(R) = ST/RT', 'tan(T) = ST/RS'], 'Pour l’angle R, le côté opposé est [ST] et le côté adjacent est [RS].', [0, 1]]]
}),
TrigLesson('co10', '3e', 'Calculer une longueur', 'cosinus, sinus ou tangente', {
  aim: 'Dans un triangle rectangle, tu sauras calculer une longueur quand tu connais un angle aigu et un côté, quel que soit ce côté.',
  recall: [['Le triangle PQR est rectangle en P. Quel est le côté opposé à l’angle Q ?', ['[PR]', '[PQ]', '[QR]', 'Le point P'], 'Il est en face de l’angle Q.'], ['Quel quotient est égal à la tangente d’un angle ?', ['Opposé sur adjacent', 'Opposé sur hypoténuse', 'Adjacent sur opposé', 'Adjacent sur hypoténuse'], 'TOA : tangente, opposé, adjacent.']],
  see: [['Choisir la relation', 'Le triangle BCD est rectangle en C. On cherche CD.<br>Pour l’angle B :<br>[CD] est le côté opposé, on le cherche.<br>[BD] est l’hypoténuse, on la connaît.<br>Opposé et hypoténuse : c’est le <strong>sinus</strong>.<br>sin(B) = CD/BD', CBD()],
    ['Multiplier ou diviser ?', 'On écrit le quotient, puis on regarde la longueur cherchée.<br>Elle est au <strong>numérateur</strong> : on multiplie.<br>CD = BD × sin(B)<br>Elle est au <strong>dénominateur</strong> : on divise.<br>BD = CD ÷ sin(B)<br>C’est la même règle pour le cosinus et la tangente.'],
    ['Rédiger', '<strong>Je sais que</strong> : le triangle BCD est rectangle en C, BD = 15 cm et l’angle B mesure 36°.<br><strong>J’utilise</strong> le sinus de l’angle B :<br>CD = BD × sin(B)<br>CD = 15 × sin(36°)<br>Je tape 15 × sin(36) et je lis 8,816778784.<br><strong>Je conclus</strong> : [CD] mesure environ 8,8 cm.', CBD({ h: 130 }), S]],
  walk: [['Avec la tangente', 'Quelle est la longueur HK, arrondie au dixième ?', ['<strong>Je sais que</strong> : le triangle HJK est rectangle en H, HJ = 6,5 cm et l’angle K mesure 28°.', '[HJ] est le côté opposé, [HK] est le côté adjacent. <strong>J’utilise</strong> la tangente :<br>HK = 6,5 ÷ tan(28°)', 'Je tape 6,5 ÷ tan(28) et je lis 12,22472202.', '<strong>Je conclus</strong> : [HK] mesure environ 12,2 cm.'], H('HKJ', 28, 15, { h: 118, len: { RQ: '6,5 cm', RP: '?' } }), S]],
  kinds: ['a10', 'b10'], more: ['c10', 'd10'], write: [true, true],
  proof: [['Pourquoi cette règle ?', 'Le triangle HJK est rectangle en H.<br>tan(K) est le quotient de HJ par HK. Multiplié par HK, il donne HJ :<br>HJ = HK × tan(K)<br>HJ est un produit. Pour retrouver le facteur HK, on divise par l’autre facteur, qui n’est pas nul :<br>HK = HJ ÷ tan(K)<br><em>Propriété démontrée, avec la définition du quotient.</em>']],
  trap: [['On cherche EF. Nora calcule :<br>11 × cos(64°) ≈ 4,8<br>C’est la longueur du côté adjacent [EG].<br>[EF] est le côté <strong>opposé</strong> à l’angle G. Avec l’hypoténuse, on utilise le sinus :<br>EF = 11 × sin(64°)<br>EF ≈ 9,9<br>[EF] mesure environ 9,9 cm.', H('EGF', 64, 65, { h: 140, len: { PQ: '11 cm', RQ: '?' } }), S]],
  cloze: [['Avec le côté opposé et l’hypoténuse, j’utilise le {{a}}.', 'sinus', ['cosinus', 'carré'], 'Ex. : on connaît l’hypoténuse, 15 cm, et on cherche le côté opposé à l’angle.'],
    ['Avec le côté opposé et le côté adjacent, j’utilise la {{a}}.', 'tangente', ['diagonale', 'somme'], 'Ex. : on connaît le côté opposé, 6,5 cm, et on cherche le côté adjacent.'],
    ['Si la longueur cherchée est au {{a}} du quotient, je multiplie.', 'numérateur', ['dénominateur', 'milieu'], 'Ex. : je cherche CD et j’écris le quotient CD/BD.']],
  note: ['calculer une longueur', ['<strong>Titre :</strong> Calculer une longueur en 3e.', 'Je repère les deux côtés utiles : celui que je [[connais]] et celui que je [[cherche]].', 'Je choisis le [[cosinus]], le [[sinus]] ou la [[tangente]].', 'Exemple : le triangle ABC est rectangle en A, AB = 7 cm et l’angle B mesure 54°.', 'AC = AB × tan(B)<br>AC = 7 × tan(54°)', '[AC] mesure environ 9,6 cm.']],
  check: [['Quelle est la longueur VW, arrondie au dixième ?', ['11,4\u00a0cm', '6,6\u00a0cm', '4,6\u00a0cm', '5,6\u00a0cm'], 'Opposé et adjacent : 8 × tan(55°).', 0, H('VUW', 55, 57, { h: 134, len: { RP: '8 cm', RQ: '?' } }), S],
    ['Le triangle PQR est rectangle en P.<br>PR = 17 cm ; angle Q = 43°<br>Quel calcul donne QR, en cm ?', ['17 ÷ sin(43°)', '17 × sin(43°)', '17 ÷ cos(43°)', '17 × tan(43°)'], '[PR] est le côté opposé à l’angle Q. [QR] est l’hypoténuse, au dénominateur.']]
}),
TrigLesson('co11', '3e', 'Calculer un angle', 'avec sin⁻¹ ou tan⁻¹', {
  aim: 'Dans un triangle rectangle, tu sauras calculer la mesure d’un angle aigu dès que tu connais deux longueurs.',
  recall: [['Que donne la touche cos⁻¹ ?', ['Un angle', 'Une longueur', 'Une aire', 'Un périmètre'], 'Elle retrouve l’angle à partir de son cosinus.'], ['Le triangle UVW est rectangle en V. Quel quotient est égal à sin(U) ?', ['VW/UW', 'UV/UW', 'VW/UV', 'UW/VW'], 'Le côté opposé à l’angle U est [VW].']],
  see: [['Choisir la relation', 'Le triangle AMN est rectangle en M. On cherche l’angle A.<br>[MN] est le côté opposé à l’angle A : 10 cm.<br>[AN] est l’hypoténuse : 13 cm.<br>Opposé et hypoténuse : c’est le <strong>sinus</strong>.<br>sin(A) = MN/AN = 10/13', MAN()],
    ['Rédiger', '<strong>Je sais que</strong> : le triangle AMN est rectangle en M, MN = 10 cm et AN = 13 cm.<br><strong>J’utilise</strong> le sinus de l’angle A :<br>sin(A) = MN/AN = 10/13<br>Je tape sin⁻¹(10 ÷ 13) et je lis 50,28486277.<br><strong>Je conclus</strong> : l’angle A mesure environ 50°.', MAN({ h: 140 }), S],
    ['L’autre angle aigu', '<strong>Rappel de 4e</strong> : dans un triangle rectangle, la somme des deux angles aigus est égale à 90°.<br>L’angle A mesure environ 50°.<br>90 − 50 = 40<br>L’angle N mesure environ 40°.', MAN({ mt: '50°', am: { Q: '40°' } })]],
  walk: [['Avec la tangente', 'Combien mesure l’angle R, arrondi au degré ?', ['<strong>Je sais que</strong> : le triangle RSU est rectangle en S, RS = 9 cm et SU = 16 cm.', '<strong>J’utilise</strong> la tangente : [SU] est opposé, [RS] est adjacent.<br>tan(R) = SU/RS = 16/9', 'Je tape tan⁻¹(16 ÷ 9) et je lis 60,64224646.', '<strong>Je conclus</strong> : l’angle R mesure environ 61°.'], T('SRU', 9, 16, 240, 'P', { h: 138, mt: '?', len: { RP: '9 cm', RQ: '16 cm' } }), S]],
  kinds: ['a11', 'b11'], more: ['c11', 'd11'], write: [true, true],
  trap: [['On sait que sin(C) = 5/7. Enzo tape :<br>sin(5 ÷ 7) ≈ 0,01<br>C’est la mauvaise touche : la touche sin attend un angle. Enzo connaît le sinus et cherche l’angle.<br>Il tape sin⁻¹(5 ÷ 7) et lit 45,5846914.<br>L’angle C mesure environ 46°.', null, S],
    ['Lou tape sin⁻¹(7 ÷ 5) : la calculatrice affiche une <strong>erreur</strong>.<br>7 ÷ 5 = 1,4<br>Le sinus d’un angle aigu est toujours inférieur à 1.<br>Lou a inversé le quotient : il faut diviser le côté opposé par l’hypoténuse.', null, S]],
  cloze: [['Pour retrouver un angle à partir de son sinus, j’utilise la touche {{a}}.', 'sin⁻¹', ['sin', 'tan⁻¹', 'x²'], 'Ex. : le quotient vaut 10/13 ; l’angle mesure environ 50°.'],
    ['Avec les deux côtés de l’angle droit, je calcule un angle avec la {{a}}.', 'tangente', ['diagonale', 'différence'], 'Ex. : le côté opposé mesure 16 cm et le côté adjacent mesure 9 cm.']],
  note: ['calculer un angle', ['<strong>Titre :</strong> Calculer un angle en 3e.', 'Je choisis la relation avec les deux longueurs [[connues]].', 'J’utilise la touche cos⁻¹, [[sin⁻¹]] ou [[tan⁻¹]].', 'Exemple : le triangle ABC est rectangle en A, AB = 11 cm et AC = 6 cm.', 'tan(B) = AC/AB = 6/11', 'L’angle B mesure environ [[29°]].']],
  check: [['Combien mesure l’angle K, arrondi au degré ?', ['25°', '65°', '28°', '62°'], 'Opposé et adjacent : tan⁻¹(7 ÷ 15).', 0, T('LKM', 15, 7, 195, 'P', { h: 115, mt: '?', len: { RP: '15 cm', RQ: '7 cm' } }), S],
    ['Le triangle EFG est rectangle en F.<br>EF = 12 cm ; EG = 19 cm<br>Que faut-il taper pour trouver l’angle G ?', ['sin⁻¹(12 ÷ 19)', 'cos⁻¹(12 ÷ 19)', 'sin(12 ÷ 19)', 'sin⁻¹(19 ÷ 12)'], '[EF] est le côté opposé à l’angle G. [EG] est l’hypoténuse.']]
}),
TrigLesson('co12', '3e', 'Problème de brevet', 'Pythagore et trigonométrie', {
  aim: 'Tu sauras résoudre un problème de brevet : lire le nom d’un angle, choisir le bon outil, rédiger et vérifier.',
  recall: [['On connaît deux longueurs d’un triangle rectangle et on cherche la troisième. Quel outil utiliser ?', ['Pythagore', 'Le cosinus', 'Le sinus', 'La tangente'], 'Avec deux longueurs, le théorème de Pythagore suffit.'], ['Quels côtés relie la tangente ?', ['Opposé et adjacent', 'Opposé et hypoténuse', 'Adjacent et hypoténuse', 'Hypoténuse et angle droit'], 'TOA : tangente, opposé, adjacent.']],
  see: [['Un angle avec trois lettres', 'Au brevet, un angle est souvent nommé avec trois lettres, sous un chapeau. La lettre du <strong>milieu</strong> est le sommet.<br>D’après le brevet 2026 : le triangle ABC est rectangle en A, BC = 5 cm et l’angle ABC mesure 60°. Quelle formule donne AB ?<br>L’angle ABC est l’angle B. [AB] est le côté adjacent :<br>AB = 5 × cos(60°)', T('ABC', 5, 8.66, 0, 'P', { h: 200, s: -1, mt: '60°', len: { PQ: '5 cm' } })],
    ['La tyrolienne : le câble', 'Un câble tendu relie le haut A d’une tour verticale de 9 m au point C du sol horizontal. Le pied B de la tour est à 40 m de C. Quelle est la longueur du câble ?<br>Deux longueurs connues : <strong>Pythagore</strong>.<br>AC² = AB² + BC²<br>AC² = 81 + 1 600 = 1 681<br>AC = √1 681 = 41<br>Le câble mesure 41 m.', zip({ h: 110, len: { RP: '40 m', RQ: '9 m', PQ: '?' } })],
    ['La tyrolienne : l’angle', 'L’angle entre le câble et le sol doit être inférieur à 15°. Est-ce le cas ?<br>[AB] est le côté opposé à l’angle C, [BC] est le côté adjacent : <strong>tangente</strong>.<br>tan(C) = AB/BC = 9/40<br>Je tape tan⁻¹(9 ÷ 40) et je lis 12,68038349.<br>L’angle C mesure environ 13° : la condition est respectée.', zip({ h: 110, mt: '?' }), S]],
  walk: [['La hauteur d’un arbre', 'Léo est à 18 m d’un arbre vertical. Ses yeux O sont à 1,6 m du sol horizontal. L’angle O mesure 42°.', ['[OH] est horizontal : le triangle HOS est rectangle en H. [HS] est le côté opposé à l’angle O, [OH] est le côté adjacent.', 'J’utilise la tangente :<br>HS = 18 × tan(42°)', 'J’ajoute la hauteur des yeux. Je tape 18 × tan(42) + 1,6 et je lis 17,8072728.', '<strong>Je conclus</strong> : l’arbre mesure environ 17,8 m.'], H('HOS', 42, 0, { h: 134, s: -1, len: { RP: '18 m' } }), S]],
  kinds: ['a12', 'b12'], more: ['c12'], write: [true, true],
  trap: [['Mia est à 25 m d’un phare. Ses yeux sont à 1,5 m du sol. Elle voit le sommet du phare avec un angle de 48° au-dessus de l’horizontale.<br>Elle calcule :<br>25 × tan(48°) ≈ 27,8<br>Elle conclut : « Le phare mesure 27,8 m. »<br>Elle oublie la hauteur de ses yeux :<br>25 × tan(48°) + 1,5 ≈ 29,3<br>Le phare mesure environ 29,3 m.', null, S]],
  cloze: [['Dans le nom d’un angle avec trois lettres, le sommet est la lettre du {{a}}.', 'milieu', ['début', 'haut'], 'Ex. : le sommet de l’angle ABC est B.'],
    ['Avec deux longueurs connues, je calcule la troisième avec le théorème de {{a}}.', 'Pythagore', ['Thalès', 'tangente'], 'Ex. : la tour mesure 9 m, elle est à 40 m du point C ; le câble mesure 41 m.']],
  note: ['problème de brevet', ['<strong>Titre :</strong> Problème avec un triangle rectangle.', 'Je fais une [[figure]] avec l’angle droit et les données.', 'Deux longueurs connues, une longueur cherchée : [[Pythagore]].', 'Un angle, connu ou cherché : [[cosinus, sinus ou tangente]].', 'Je garde la valeur de la calculatrice et j’[[arrondis à la fin]].', 'Je réponds par une phrase, avec l’unité.']],
  check: [['Une route monte de 14 m quand on avance de 100 m à l’horizontale. Quel est son angle avec l’horizontale, arrondi au degré ?', ['8°', '82°', '14°', '0°'], 'Opposé et adjacent : tan⁻¹(14 ÷ 100).', 0, null, S],
    ['Le triangle DEF est rectangle en E.<br>DF = 9 cm ; angle EDF = 35°<br>Quel calcul donne EF, en cm ?', ['9 × sin(35°)', '9 × cos(35°)', '9 ÷ sin(35°)', '9 × tan(35°)'], 'Le sommet de l’angle EDF est D. [EF] est le côté opposé, [DF] est l’hypoténuse.']]
}),
{ id: 'com', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e : le cosinus', parts: [
    { lid: 'co1', html: '• Le côté adjacent touche l’angle aigu, mais ce n’est pas l’hypoténuse.' },
    { lid: 'co2', html: '• Le cosinus est le quotient du côté adjacent par l’hypoténuse, compris entre 0 et 1.' },
    { lid: 'co3', html: '• Calculatrice en mode degré : cos(60) affiche 0,5.' },
    { lid: 'co4', html: '• Pour trouver un angle à partir de son cosinus : touche cos⁻¹.' },
    { lid: 'co13', html: '• Triangle rectangle : la somme des deux angles aigus est égale à 90°.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e : les longueurs', parts: [
    { lid: 'co5', html: '• Deux longueurs connues : Pythagore. Une longueur et un angle : le cosinus.' },
    { lid: 'co6', html: '• Côté adjacent : je multiplie l’hypoténuse par le cosinus.' },
    { lid: 'co7', html: '• Hypoténuse : je divise le côté adjacent par le cosinus.' },
    { lid: 'co8', html: '• Problème : figure, angle bien placé, outil, phrase avec l’unité.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
    { lid: 'co9', html: '• CAH, SOH, TOA. Sinus : opposé sur hypoténuse. Tangente : opposé sur adjacent.' },
    { lid: 'co10', html: '• Longueur au numérateur du quotient : je multiplie. Au dénominateur : je divise.' },
    { lid: 'co11', html: '• Angle à partir d’un quotient : touche cos⁻¹, sin⁻¹ ou tan⁻¹.' },
    { lid: 'co12', html: '• Angle ABC : le sommet est B. J’arrondis seulement à la fin.' }] }
] }
];
trigTidy(L); CHAPTERS.trig.course.push(...L);
}
