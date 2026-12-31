/* ===== 2 · DATA « BREVET BLANC » : la partie 2 (12 points d'exercices) de chaque sujet, sans aide. Aucun DOM. Notes : docs/contenu/brevet_blanc.md =====
   { id, exos: [exercice au format de BREVET_PB, sans hint] }. pts : points de la question (0,5 si absent) ; les totaux sont ceux des vrais sujets.
   Une question ne donne jamais la réponse d'une autre : l'élève circule librement. */
const BlancKit = {
  S: '<strong>Je sais que</strong> : ', U: '<strong>J’utilise</strong> ', C: '<strong>Je conclus</strong> : ',
  T: (t, x, y, a = 'middle') => ({ t, x, y, a }), k: d => ({ c: 'gk thin', d }),   // texte et trait fin d'une figure
  // Met un sujet en forme : points par défaut, espaces insécables
  make(b) {
    const nb = s => s.replace(/(\d) (?=(?:°C|c?m[²³]?|g|h|min)(?!\p{L}))/gu, '$1\u00a0').replace(/(\d\u00a0h) (?=\d)/g, '$1\u00a0'), T2 = (s, q) => nb(BrevetKit.tidy(s, q)), tidy = s => (s && !/<table|<span/.test(s) ? T2(s, true) : s);
    return { ...b, exos: b.exos.map(e => ({ ...e, text: T2(e.text), qs: e.qs.map(q => ({ ...q, pts: q.pts || CONFIG.BREVET.BLANC_PT, q: T2(q.q, true), extra: tidy(q.extra), sol: T2(q.sol) })) })) };
  }
};
// Les sujets, dans l'ordre où ils sont proposés (le 2e est dans 2-brevet-blanc2.js)
const BREVET_BLANC = (() => {
  const { S, U, C, T, k } = BlancKit;
  const wings = { m: 'draw', geo: { W: 300, H: 146, alt: 'Segments [PM] et [BS] qui se coupent en T. MT = 84, TS = 35, PS = 37, MS = 91. On trace aussi [BP].', els: [
    { c: 'gs', d: 'M44 118L170 58L198 118z' }, { c: 'gs gn', d: 'M170 58L157 31H227z' }, { c: 'gk', d: 'M227 31L198 118' },
    T('84', 98, 82), T('35', 178, 104, 'end'), T('37', 220, 82, 'start'), T('91', 121, 138), T('M', 32, 122), T('S', 208, 132), T('T', 181, 47), T('B', 146, 32), T('P', 239, 32)] } };
  const shapes = { m: 'draw', geo: { W: 300, H: 134, alt: 'Rectangle ABCD : AB = 3x + 1, AD = x − 2. Triangle IJK isocèle en K : IK = JK = 2x, IJ = 2x + 9.', els: [
    { c: 'gs', d: 'M52 40H146V96H52z' }, { c: 'gs', d: 'M190 108H282L236 26z' }, k('M61 40v9h-9M137 40v9h9M61 96v-9h-9M137 96v-9h9'), k('M208 67l8 5M205 72l8 5M264 67l-8 5M267 72l-8 5'),
    T('3x + 1', 99, 32), T('x − 2', 46, 73, 'end'), T('2x', 202, 62, 'end'), T('2x + 9', 236, 127), T('A', 44, 38), T('B', 155, 38), T('C', 155, 108), T('D', 44, 108), T('I', 182, 112), T('J', 291, 112), T('K', 236, 19)] } };
  const balls = StatKit.bars({ items: [[1, 8], [2, 10], [3, 12], [4, 20], [5, 22], [6, 18], [7, 10]].map(([n, v]) => [String(n), v]), ys: 10, my: 2, ymax: 24, xl: 'Numéro de la boule', yl: 'Fréquence (%)' });
  const nour = ProbaKit.scr([['var', 'demander x et attendre'], ['var', 'mettre ABCD à [8 × x − 2]'], ['var', 'mettre IJK à [6 × x + 9]'], ['ctl', 'si [ABCD = IJK] alors'], ['var', 'dire « Les périmètres sont égaux »', 1], ['ctl', 'sinon'], ['var', 'dire « Ils ne sont pas égaux »', 1]]);
  const sheet = (rows, hit) => FoncKit.sheet([['x', 'ABCD', 'IJK'], ...rows], hit), n = '<br>';
  return [{ id: 'b1', exos: [
    { id: 'triangles', icon: '📐', title: 'Les deux triangles', src: 'Amérique du Sud, novembre 2026', fig: wings,
      text: 'La figure est faite à main levée. Les longueurs sont en centimètres.<br>Les points P, T, M sont alignés. Les points B, T, S sont alignés.<br>MT = 84, TS = 35, PS = 37 et MS = 91.',
      qs: [
        { q: 'Le triangle MTS est rectangle. En quel point, et pourquoi ?', show: 'fig', c: ['En T, car MS² = MT² + TS²', 'En S, car MS² = MT² + TS²', 'En T, car MS = MT + TS', 'En M, car TS² = MT² + MS²'], les: 'pyth:py7', sol: `Le plus grand côté est [MS].${n}MS² = 91² = 8 281${n}MT² + TS² = 84² + 35² = 7 056 + 1 225 = 8 281${n}${U}la réciproque du théorème de Pythagore : MS² = MT² + TS².${n}${C}MTS est rectangle en T.` },
        { q: 'Quelle est la nature du triangle PTS ?', show: 'fig', c: ['Rectangle en T', 'Rectangle en S', 'Isocèle en T', 'Équilatéral'], les: 'ang:an3', sol: `${S}MTS est rectangle en T, donc (MT) et (TS) sont perpendiculaires.${n}P est sur la droite (MT).${n}${C}PTS est aussi rectangle en T.` },
        { q: 'On veut montrer que TP = 12 cm. Quel calcul convient ?', show: 'fig', c: ['√(37² − 35²)', '√(37² + 35²)', '37 − 35', '√(35² − 12²)'], les: 'pyth:py6', sol: `${S}PTS est rectangle en T. [PS] est l’hypoténuse.${n}${U}le théorème de Pythagore :${n}TP² = PS² − TS²${n}TP² = 37² − 35² = 1 369 − 1 225 = 144${n}${C}TP = √144 = 12 cm.` },
        { q: 'On sait que TP = 12 cm. Les droites (MS) et (BP) sont parallèles. Combien mesure BT ?', show: 'fig', v: 5, unit: 'cm', les: 'thales:th10', sol: `${S}les points P, T, M sont alignés. Les points B, T, S sont alignés. Les droites (MS) et (BP) sont parallèles.${n}D’après le théorème de Thalès,${n}TP/TM = TB/TS = BP/MS${n}12/84 = TB/35${n}${C}TB = 35 × 12 ÷ 84 = 5 cm.` },
        { q: 'Combien mesure l’angle TMS ? Arrondis au degré.', show: 'fig', v: 23, unit: '°', les: 'trig:co11', sol: `${S}MTS est rectangle en T.${n}tan(M) = TS/MT = 35/84${n}On tape tan⁻¹(35 ÷ 84) et on lit environ 22,6.${n}${C}l’angle TMS mesure environ 23°.` },
        { q: 'Les droites (MS) et (BP) sont parallèles. Pourquoi les angles TPB et TMS sont-ils égaux ?', show: 'fig', c: ['Ils sont alternes-internes', 'Ils sont correspondants', 'Ils sont opposés par le sommet', 'Ils sont dans un triangle isocèle'], les: 'ang:an12', sol: `${S}(MS) et (BP) sont parallèles, coupées par la droite (PM).${n}TPB et TMS sont des angles alternes-internes.${n}${C}ces angles sont égaux. L’angle TPB mesure aussi environ 23°.` }
      ] },
    { id: 'boules', icon: '🎱', title: 'Les boules numérotées', src: 'Polynésie, septembre 2026',
      text: 'Une boîte opaque contient 7 boules, identiques au toucher. Elles sont numérotées de 1 à 7.<br>On tire une boule au hasard, on note son numéro, puis on la remet dans la boîte. On recommence 100 fois.<br>Le diagramme donne la fréquence de chaque numéro.', fig: balls,
      qs: [
        { q: 'Quels numéros, de 1 à 7, sont des nombres premiers ?', c: ['2 ; 3 ; 5 ; 7', '1 ; 3 ; 5 ; 7', '1 ; 2 ; 3 ; 5 ; 7', '3 ; 5 ; 7'], les: 'div:dv13', sol: `Un nombre premier a exactement deux diviseurs : 1 et lui-même.${n}1 n’a qu’un diviseur : il n’est pas premier.${n}4 et 6 sont divisibles par 2.${n}${C}2, 3, 5 et 7 sont premiers.` },
        { q: 'Pourquoi la probabilité de tirer un nombre premier est-elle 4/7 ?', c: ['4 boules sur 7 ont un numéro premier', '4 boules sur 7 ont un numéro impair', '4 est le numéro du milieu', '4 tirages sur 7 donnent toujours un nombre premier'], les: 'proba:pb6', sol: `Les 7 boules ont la même probabilité d’être tirées.${n}4 boules ont un numéro premier : 2, 3, 5 et 7.${n}${C}la probabilité est 4/7.` },
        { q: 'Quelle est la fréquence de la boule numéro 2 ?', show: 'fig', v: 10, unit: '%', les: 'stat:st1', sol: `On lit la hauteur de la barre du numéro 2.${n}${C}la fréquence est 10 %.` },
        { q: 'Quelle est la somme des fréquences des numéros premiers ?', show: 'fig', v: 54, unit: '%', pts: 1, les: 'proba:pb7', sol: `Numéros premiers : 2, 3, 5 et 7.${n}On lit leurs fréquences : 10 ; 12 ; 22 ; 10.${n}10 + 12 + 22 + 10 = 54${n}${C}la somme est 54 %.` },
        { q: 'Écris la probabilité 4/7 en pourcentage. Arrondis à l’unité.', v: 57, unit: '%', les: 'pct:l7', sol: `4 ÷ 7 ≈ 0,571${n}0,571 × 100 = 57,1${n}${C}la probabilité est environ 57 %. Ce n’est pas 54 %.` },
        { q: 'La probabilité et la fréquence obtenue ne sont pas égales. Pourquoi ?', c: ['La fréquence dépend du hasard des tirages', 'La probabilité change à chaque tirage', 'Une boule est plus lourde que les autres', 'Le calcul de la probabilité est faux'], les: 'proba:pb15', sol: `La fréquence vient de 100 tirages au hasard. Elle change d’une expérience à l’autre.${n}${C}avec beaucoup plus de tirages, elle se rapproche en général de la probabilité.` }
      ] },
    { id: 'perimetres', icon: '🔲', title: 'Les deux périmètres', src: 'Polynésie, juin 2026', fig: shapes,
      text: 'ABCD est un rectangle et IJK est un triangle isocèle.<br>x est un nombre supérieur ou égal à 5.<br>Nour cherche pour quelle valeur de x les deux périmètres sont égaux. Le périmètre du triangle IJK est 6x + 9.',
      qs: [
        { q: 'Combien mesure AB pour x = 10 ?', show: 'fig', v: 31, unit: '', les: 'lit:c4', sol: `AB = 3x + 1${n}Pour x = 10 : 3 × 10 + 1 = 31${n}${C}AB = 31.` },
        { q: 'Quel est le périmètre du rectangle ABCD pour x = 10 ?', show: 'fig', v: 78, unit: '', les: 'aire:av2', sol: `Pour x = 10, AB = 31.${n}AD = 10 − 2 = 8${n}Périmètre : 2 × (31 + 8) = 78${n}${C}le périmètre est 78.` },
        { q: 'On veut montrer que le périmètre de ABCD est 8x − 2. Quelle expression faut-il réduire ?', show: 'fig', c: ['2(3x + 1) + 2(x − 2)', '3x + 1 + x − 2', '2(3x + 1) + x − 2', '(3x + 1)(x − 2)'], les: 'lit:c8', sol: `Le rectangle a deux longueurs et deux largeurs :${n}2(3x + 1) + 2(x − 2)${n}= 6x + 2 + 2x − 4${n}= 8x − 2` },
        { q: 'Nour a écrit ce programme. Que répond-il si elle saisit 7 ?', extra: nour, c: ['« Ils ne sont pas égaux »', '« Les périmètres sont égaux »', '« 54 »', '« 51 »'], les: 'lit:c4', sol: `Pour x = 7 :${n}ABCD : 8 × 7 − 2 = 54${n}IJK : 6 × 7 + 9 = 51${n}54 et 51 sont différents.${n}${C}le programme répond « Ils ne sont pas égaux ».` },
        { q: 'Le périmètre de ABCD est 8x − 2. Quelle formule saisir en B2, avant de l’étirer vers le bas ?', extra: sheet([[5, '', ''], [6, '', ''], [7, '', '']], 'B2'), c: ['=8*A2-2', '=8*5-2', '=8*B2-2', '=8*A1-2'], les: 'fonc:fn15', sol: `La valeur de x est dans la cellule A2.${n}${C}on saisit =8*A2-2${n}Quand on étire vers le bas, A2 devient A3, puis A4.` },
        { q: 'Nour affirme : « S’il existe une solution, elle est entre 5 et 6. » Pourquoi ?', extra: sheet([[5, 38, 39], [6, 46, 45], [7, 54, 51]]), c: ['L’ordre change entre 5 et 6', 'Les périmètres sont égaux à 5', 'ABCD est toujours plus grand', 'x est toujours plus petit que 6'], les: 'eq:e6', sol: `Pour x = 5 : 38 est plus petit que 39.${n}Pour x = 6 : 46 est plus grand que 45.${n}${C}l’ordre change entre 5 et 6, donc l’égalité a lieu entre 5 et 6.` },
        { q: 'Résous l’équation 8x − 2 = 6x + 9. Que vaut x ?', v: 5.5, unit: '', pts: 1, les: 'eq:e10', sol: `On soustrait 6x : 2x − 2 = 9${n}On ajoute 2 : 2x = 11${n}On divise par 2 : x = 5,5${n}${C}les périmètres sont égaux pour x = 5,5.` }
      ] },
    { id: 'maquettes', icon: '🔺', title: 'Les maquettes du Louvre', src: 'Amérique du Sud, novembre 2026',
      text: 'La pyramide du Louvre a une base carrée de 35,4 m de côté et une hauteur de 21,6 m.<br>Pour sa boutique, Naomi a commandé des maquettes de cette pyramide : 390 rouges et 585 bleues.<br>Elle les répartit toutes dans des lots identiques.',
      qs: [
        { q: 'La pyramide a une base carrée de 35,4 m de côté et une hauteur de 21,6 m. Quel est son volume, arrondi au millier ?', v: 9000, unit: 'm³', les: 'aire:av17', sol: `Volume = aire de la base × hauteur ÷ 3${n}35,4² × 21,6 ÷ 3 = 9 022,752${n}${C}le volume est environ 9 000 m³.` },
        { q: 'Naomi répartit 390 maquettes rouges et 585 bleues dans des lots identiques. Combien de lots peut-elle faire au maximum ?', v: 195, unit: 'lots', les: 'div:dv17', sol: `390 = 2 × 3 × 5 × 13${n}585 = 3 × 3 × 5 × 13${n}Facteurs communs : 3 × 5 × 13 = 195${n}${C}elle peut faire 195 lots au maximum.` },
        { q: 'Avec 390 rouges et 585 bleues, elle fait le plus grand nombre de lots possible. Que contient chaque lot ?', calc: true, c: ['2 rouges et 3 bleues', '3 rouges et 2 bleues', '6 rouges et 9 bleues', '10 rouges et 15 bleues'], les: 'div:dv17', sol: `Il y a 195 lots.${n}390 ÷ 195 = 2${n}585 ÷ 195 = 3${n}${C}chaque lot contient 2 maquettes rouges et 3 bleues.` }
      ] }
  ] }].map(b => BlancKit.make(b));
})();
