/* ===== 2 · DATA COURS « Les nombres relatifs » : 5e (r1 à r10). Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/relatifs_lot1_5e.md), corrigé à l'intégration (relatifs_lot1_corrections.md) ; à relire avec Réglages > Relecture.
   Dessins (`bar`) : { m: 'draw', axis: { min, max, step, pts, jumps, vertical } } · { m: 'draw', plane: { r, pts, guide } }. ===== */
CHAPTERS.rel.programme = 'Niveaux 5e à 3e : repérage, opposé, comparaison, les quatre opérations, priorités, programmes de calcul, carrés et substitution. Sources : BO cycle 4 (2026 et 2020) ; voir docs/references.';
CHAPTERS.rel.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre. Les leçons sont rangées selon ta classe. Tu connais déjà un sujet ? Touche « Je connais déjà » dans la leçon.';
CHAPTERS.rel.course = [
  { id: 'r1', level: '5e', title: 'Découvrir les nombres relatifs', goal: '−4 °C, −12 m, +5', pages: [
    { t: 'text', k: 'goal', html: 'Certaines grandeurs passent sous zéro : une température, un étage en sous-sol, une profondeur. Tu sauras les traduire par des <strong>nombres relatifs</strong> et dire leur signe.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel nombre complète l’égalité 4,5 + … = 10 ?', c: ['5,5', '6,5', '4,5', '14,5'], a: 0, e: 'On calcule la différence : 10 − 4,5 = 5,5.' },
      { p: 'Parmi ces nombres, lequel est le plus petit ?', c: ['0,8', '1,2', '0,95', '2,1'], a: 0, e: '0,8 est inférieur à 0,95, à 1,2 et à 2,1.' }] },
    { t: 'text', k: 'discover', title: 'Sous zéro', html: 'Quatre degrés sous zéro s’écrivent −4 °C.<br>① Un nombre relatif a un <strong>signe</strong> (+ ou −) suivi d’un nombre sans signe.<br>② Au-dessus de zéro, les nombres sont positifs : +5 s’écrit aussi 5.<br>③ En dessous de zéro, ils sont négatifs : −4 ou −2,5.', bar: { m: 'draw', axis: { min: -6, max: 6, step: 1, pts: [{ x: -4, l: '−4' }] } } },
    { t: 'text', k: 'discover', title: 'Et zéro ?', html: '① <strong>Positif</strong> veut dire supérieur ou égal à 0.<br>② <strong>Négatif</strong> veut dire inférieur ou égal à 0.<br>③ Le nombre 0 est donc à la fois positif et négatif. C’est le seul !<br>④ Les autres sont <strong>strictement positifs</strong> ou <strong>strictement négatifs</strong>.' },
    { t: 'steps', title: 'Traduire une situation', intro: 'On écrit chaque situation avec un nombre relatif.', steps: [
      'Un plongeur est à 12 m sous la mer : on écrit −12 m. Ce nombre est <strong>strictement négatif</strong>.',
      'Le Mont-Blanc culmine à 4 806 m au-dessus de la mer : on écrit +4 806 m. Ce nombre est <strong>strictement positif</strong>.',
      'L’empereur Auguste est né en 63 avant J.-C. : on écrit −63.',
      'La glace fond à 0 °C. Le nombre 0 est à la fois positif et négatif.'] },
    { t: 'try', spec: { rel: 'translate' }, label: 'À toi : traduis' },
    { t: 'try', spec: { rel: 'sign' }, label: 'À toi : quel signe ?' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas « positif » et « <strong>strictement</strong> positif » !<br>Le nombre 0 est à la fois positif et négatif. Mais 0 n’est ni strictement positif ni strictement négatif : « strictement » exclut 0.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Les nombres supérieurs ou égaux à zéro sont des nombres {{a}}.', blanks: { a: 'positifs' }, distract: ['entiers', 'pairs', 'opposés'], ex: 'Ex. : +7 ; 3,2 et 0 sont des nombres positifs.' },
      { text: 'Les nombres inférieurs ou égaux à zéro sont des nombres {{a}}.', blanks: { a: 'négatifs' }, distract: ['inverses', 'pairs', 'nuls'], ex: 'Ex. : −5 ; −1,4 et 0 sont des nombres négatifs.' },
      { text: 'Un nombre non nul est soit strictement positif, soit {{a}}.', blanks: { a: 'strictement négatif' }, distract: ['nul', 'entier', 'égal à zéro'], ex: 'Ex. : −8 est strictement négatif, mais 0 ne l’est pas.' }] },
    { t: 'cahier', title: 'Bilan : les nombres relatifs', lines: [
      '<strong>Titre :</strong> Les nombres relatifs.',
      'Un nombre [[positif]] est supérieur ou égal à 0 (le signe + peut être omis).',
      'Un nombre [[négatif]] est inférieur ou égal à 0 (précédé du signe −).',
      'Le nombre [[0]] est à la fois positif et négatif.',
      'Un nombre non nul est [[strictement positif]] ou [[strictement négatif]].',
      'Ex. : 5 m sous la mer s’écrit [[−5]] m.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle affirmation est vraie à propos du nombre 0 ?', c: ['Il est à la fois positif et négatif', 'Il est strictement positif', 'Il est strictement négatif', 'Il n’est ni positif ni négatif'], a: 0, e: '0 est à la fois positif et négatif, mais il n’est ni strictement positif ni strictement négatif.' },
      { p: 'L’année 44 avant J.-C. correspond au nombre relatif :', c: ['−44', '+44', '−4,4', '0'], a: 0, e: 'Une année avant J.-C. se note avec un signe moins : −44.' },
      { p: 'Quels nombres sont strictement négatifs ?', c: ['−3,5', '−12', '0', '+4'], a: [0, 1], e: 'Seuls −3,5 et −12 sont strictement inférieurs à 0.' }] }
  ] },

  { id: 'r2', level: '5e', title: 'Repérer sur une droite graduée', goal: 'A(−3), B(+2)', pages: [
    { t: 'text', k: 'goal', html: 'En prolongeant la demi-droite graduée à gauche de 0, on obtient une <strong>droite graduée</strong>. Tu sauras lire une abscisse et placer un point.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Entre 0 et 1, il y a 5 intervalles égaux. Quelle est la valeur d’un intervalle ?', c: ['0,2', '0,5', '0,25', '5'], a: 0, e: 'On calcule 1 ÷ 5 = 0,2.' },
      { p: 'On part de 1 et on avance de 3 intervalles de 0,5 vers la droite. Sur quel nombre arrive-t-on ?', c: ['2,5', '1,3', '3,5', '4'], a: 0, e: 'Trois intervalles valent 1,5 et 1 + 1,5 = 2,5.' }] },
    { t: 'text', k: 'discover', title: 'La droite graduée', html: 'Elle a une origine O (abscisse 0), un sens et une unité.<br>① Les positifs sont à droite de 0, les négatifs à gauche.<br>② Le point A d’abscisse −3 se note A(−3).<br>③ À gauche de 0, plus on va à gauche, plus on s’éloigne de 0 : −2,4 est à gauche de −2.', bar: { m: 'draw', axis: { min: -4, max: 4, step: 1, pts: [{ x: -3, l: 'A' }, { x: 2, l: 'B' }] } } },
    { t: 'steps', title: 'Lire une abscisse', intro: 'Le point M est placé une graduation à gauche de −3.', bar: { m: 'draw', axis: { min: -5, max: 1, step: 0.5, pts: [{ x: -3.5, l: 'M' }] } }, steps: [
      'Entre 0 et 1, il y a 2 intervalles égaux : d’une graduation à la suivante, on avance de 0,5.',
      'M est à gauche de 0 : son abscisse est négative.',
      'En allant vers la gauche, on passe −1, −2, −3, puis on avance encore d’une graduation, soit 0,5.',
      'L’abscisse de M est <strong>−3,5</strong>. On écrit M(−3,5).'] },
    { t: 'try', spec: { rel: 'read' }, stepQ: true, label: 'À toi : lis l’abscisse' },
    { t: 'try', spec: { rel: 'place' }, label: 'À toi : place le point' },
    { t: 'text', k: 'trap', html: 'Attention au sens de lecture à gauche de 0 !<br>Deux dixièmes à gauche de −3, c’est l’abscisse <strong>−3,2</strong> et non −2,8.<br>Le nombre −2,8 est entre −3 et −2, donc à droite de −3.', bar: { m: 'draw', axis: { min: -4, max: -2, step: 0.2, pts: [{ x: -3.2, l: '−3,2' }, { x: -2.8, l: '−2,8' }] } } },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le nombre qui repère un point sur une droite graduée s’appelle son {{a}}.', blanks: { a: 'abscisse' }, distract: ['ordonnée', 'opposé', 'origine'], ex: 'Ex. : le point placé sur −4 a pour abscisse −4, on note A(−4).' },
      { text: 'Le point d’abscisse 0 s’appelle l’{{a}} de la droite graduée.', blanks: { a: 'origine' }, distract: ['abscisse', 'unité', 'extrémité'], ex: 'Ex. : l’origine est souvent notée O(0).' },
      { text: 'Les nombres négatifs sont placés à {{a}} de l’origine.', blanks: { a: 'gauche' }, distract: ['droite', 'dessus', 'égale distance'], ex: 'Ex. : −2,5 est entre −3 et −2.' }] },
    { t: 'cahier', title: 'Bilan : la droite graduée', lines: [
      '<strong>Titre :</strong> Repérage sur une droite graduée.',
      'Chaque point est repéré par un nombre : son [[abscisse]].',
      'Le point d’abscisse 0 est l’[[origine]] O.',
      'Les positifs sont à [[droite]] de O, les négatifs à [[gauche]].',
      '⚠️ À gauche de 0, on compte en s’éloignant vers la gauche.',
      'Ex. : le point M(−3,5) est au milieu entre −4 et −3.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Entre quels entiers consécutifs se situe le point d’abscisse −4,3 ?', c: ['−5 et −4', '−4 et −3', '4 et 5', '−3 et −2'], a: 0, e: 'En partant de 0 vers la gauche, −4,3 est après −4 et avant −5.' },
      { p: 'Sur une droite graduée tous les 0,5, on part de −1 et on avance de 3 intervalles vers la gauche. Quelle est l’abscisse du point d’arrivée ?', c: ['−2,5', '−0,5', '+0,5', '−4'], a: 0, e: 'Trois intervalles valent 1,5 vers la gauche à partir de −1 : on arrive à −2,5.' },
      { p: 'Le point B est 4 unités à gauche de l’origine. Comment le note-t-on ?', c: ['B(−4)', 'B(+4)', 'B(0,4)', '−B(4)'], a: 0, e: 'À 4 unités à gauche de 0, l’abscisse est −4.' }] }
  ] },

  { id: 'r3', level: '5e', title: 'Opposé et distance à zéro', goal: 'opposé de −4 : 4', pages: [
    { t: 'text', k: 'goal', html: 'Les nombres +4 et −4 sont symétriques par rapport à 0. Tu sauras trouver l’<strong>opposé</strong> et la <strong>distance à zéro</strong> (valeur absolue) d’un nombre relatif.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'À quelle distance de l’origine se trouve le point A(+6) ?', c: ['6 unités', '−6 unités', '0 unité', '12 unités'], a: 0, e: 'La distance entre O et A(+6) est de 6 unités.' },
      { p: 'B est le symétrique de A(+3) par rapport à O. Quelle est son abscisse ?', c: ['−3', '+3', '0', '−6'], a: 0, e: 'Le symétrique de +3 est 3 unités à gauche de 0.' }] },
    { t: 'text', k: 'discover', title: 'À égale distance de 0', html: '① Les nombres +4,5 et −4,5 sont à 4,5 unités de 0 : leur <strong>distance à zéro</strong> est 4,5. Elle est toujours positive.<br>② Deux nombres dont la somme vaut 0 sont <strong>opposés</strong> : 4,5 + (−4,5) = 0.<br>③ L’opposé de a se note −a. L’opposé de −4,5 est −(−4,5) = 4,5.', bar: { m: 'draw', axis: { min: -5, max: 5, step: 1, pts: [{ x: -4.5, l: '−4,5' }, { x: 4.5, l: '4,5' }], jumps: [[0, -4.5], [0, 4.5]] } } },
    { t: 'steps', title: 'Trouver l’opposé', intro: 'On cherche l’opposé et la distance à zéro de −7, de 2,3 et de 0.', steps: [
      'Pour −7 : son opposé est 7, car −7 + 7 = 0. Sa distance à zéro est 7.',
      'Pour 2,3 : son opposé est −2,3, car 2,3 + (−2,3) = 0. Sa distance à zéro est 2,3.',
      'Pour 0 : son opposé est 0. Sa distance à zéro est 0.',
      'L’opposé de −7 s’écrit −(−7), et il vaut 7.'] },
    { t: 'try', spec: { rel: 'opposite' }, label: 'À toi' },
    { t: 'text', k: 'proof', title: 'L’opposé de l’opposé', html: '<em>Propriété démontrée à partir de la définition de l’opposé.</em><br>Par définition, a + (−a) = 0.<br>Comme on peut changer l’ordre : (−a) + a = 0.<br>Donc a est l’opposé de −a : <strong>−(−a) = a</strong>.<br>Ex. : −(−5) = 5.' },
    { t: 'text', k: 'trap', html: 'Une distance à zéro n’est jamais négative. Et « −a » n’est pas toujours un nombre négatif !<br>Si a = −6, alors −a = −(−6) = 6, qui est positif.<br>La distance à zéro de −6 est 6, jamais −6.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Deux nombres sont {{a}} lorsque leur somme est égale à zéro.', blanks: { a: 'opposés' }, distract: ['égaux', 'négatifs', 'positifs'], ex: 'Ex. : 3,5 + (−3,5) = 0.' },
      { text: 'Deux nombres opposés sont {{a}} par rapport à l’origine.', blanks: { a: 'symétriques' }, distract: ['confondus', 'parallèles', 'négatifs'], ex: 'Ex. : −4 et 4 sont à 4 unités de O, de part et d’autre.' },
      { text: 'La distance à zéro d’un nombre est toujours un nombre {{a}}.', blanks: { a: 'positif' }, distract: ['négatif', 'entier', 'nul'], ex: 'Ex. : la distance à zéro de −9,2 est 9,2.' }] },
    { t: 'cahier', title: 'Bilan : opposé et distance à zéro', lines: [
      '<strong>Titre :</strong> Opposé et distance à zéro.',
      'L’[[opposé]] de a est le nombre −a tel que a + (−a) = [[0]].',
      'L’opposé de l’opposé redonne le nombre : [[−(−a) = a]].',
      'La [[distance à zéro]] (valeur absolue) est toujours positive.',
      'Le nombre [[0]] est son propre opposé.',
      'Ex. : l’opposé de −6,4 est [[6,4]], sa distance à zéro est [[6,4]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel est l’opposé de −3,8 ?', c: ['3,8', '−3,8', '0', '−8,3'], a: 0, e: 'La somme de −3,8 et 3,8 vaut 0.' },
      { p: 'Quelle est la distance à zéro de −15 ?', c: ['15', '−15', '0', '30'], a: 0, e: 'Le point d’abscisse −15 est à 15 unités de l’origine.' },
      { p: 'À quel nombre est égal −(−9) ?', c: ['9', '−9', '0', '−18'], a: 0, e: 'L’opposé de −9 est 9.' }] }
  ] },

  { id: 'r4', level: '5e', title: 'Comparer des nombres relatifs', goal: '−4 > −9', pages: [
    { t: 'text', k: 'goal', html: 'Entre −12 °C et −4 °C, quelle température est la plus basse ? Tu sauras <strong>comparer</strong> et <strong>ranger</strong> des nombres relatifs.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel symbole complète 3,45 … 3,5 ?', c: ['<', '>', '=', '≥'], a: 0, e: '3,45 a 4 dixièmes contre 5 pour 3,5.' },
      { p: 'Sur une droite graduée, lequel est le plus à gauche ?', c: ['−7', '−2', 'Ils sont au même endroit', 'On ne peut pas savoir'], a: 0, e: '−7 est à 7 unités à gauche de 0.' }] },
    { t: 'text', k: 'discover', title: 'De gauche à droite', html: 'Sur une droite graduée, les nombres grandissent de gauche à droite.<br>① Un nombre strictement négatif est inférieur à un nombre strictement positif : −100 < 2.<br>② Deux positifs se comparent comme en 6e : 3,2 < 3,8.<br>③ Entre deux négatifs, le plus grand est le plus proche de 0 : −4 > −9.', bar: { m: 'draw', axis: { min: -10, max: 4, step: 1, only01: true, pts: [{ x: -9, l: '−9' }, { x: -4, l: '−4' }, { x: 2, l: '2' }] } } },
    { t: 'steps', title: 'Ranger une liste', intro: 'On range dans l’ordre croissant : −3,4 ; 2,1 ; −3,15 ; 0 ; −5.', steps: [
      'On sépare les négatifs (−5 ; −3,4 ; −3,15), le zéro et les positifs (2,1).',
      'On compare les distances à zéro des négatifs : 5 > 3,4 > 3,15.',
      'Pour les négatifs, l’ordre est inversé : −5 < −3,4 < −3,15.',
      'La liste rangée est : −5 < −3,4 < −3,15 < 0 < 2,1.'] },
    { t: 'try', spec: { rel: 'compare' }, stepQ: true, label: 'À toi : compare' },
    { t: 'try', spec: { rel: 'rank' }, label: 'À toi : range' },
    { t: 'text', k: 'proof', title: 'La règle', html: '<em>Règle admise, vérifiée sur la droite graduée.</em><br>Un nombre est plus petit qu’un autre s’il est à sa gauche.<br>Le point d’abscisse −7 est à gauche de −3.<br>Donc −7 < −3, alors que 7 > 3.' },
    { t: 'text', k: 'trap', html: 'Entre deux nombres négatifs, l’ordre est l’inverse de celui des positifs !<br>8 > 3, mais −8 < −3.<br>De même −4,2 < −4,15, car 4,20 > 4,15.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Un nombre strictement négatif est {{a}} à un nombre strictement positif.', blanks: { a: 'inférieur' }, distract: ['supérieur', 'égal', 'opposé'], ex: 'Ex. : −15 < 2.' },
      { text: 'Entre deux négatifs, le plus grand a la plus {{a}} distance à zéro.', blanks: { a: 'petite' }, distract: ['grande', 'longue', 'entière'], ex: 'Ex. : −3 > −11, car 3 < 11.' },
      { text: 'Ranger dans l’ordre {{a}}, c’est écrire du plus petit au plus grand.', blanks: { a: 'croissant' }, distract: ['décroissant', 'opposé', 'symétrique'], ex: 'Ex. : −6 < −2,5 < 0 < 4.' }] },
    { t: 'cahier', title: 'Bilan : comparer', lines: [
      '<strong>Titre :</strong> Comparer des nombres relatifs.',
      'Sur une droite graduée, les nombres grandissent de [[gauche à droite]].',
      'Un nombre strictement négatif est [[inférieur]] à un nombre strictement positif.',
      'Entre deux négatifs, le plus grand a la plus [[petite distance à zéro]].',
      'Ex. : −12 < [[−4]] < 0 < 1,5.',
      'Ex. : −5,2 < [[−5,15]], car 5,20 > 5,15.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel est le plus grand nombre : −8 ; −2,5 ; −2,15 ; −10 ?', c: ['−2,15', '−10', '−2,5', '−8'], a: 0, e: 'Tous sont négatifs : le plus grand a la plus petite distance à zéro.' },
      { p: 'Quelle liste est dans l’ordre croissant ?', c: ['−7 < −3,4 < −3,2 < 1', '−3,2 < −3,4 < −7 < 1', '−7 < −3,2 < −3,4 < 1', '1 < −3,2 < −3,4 < −7'], a: 0, e: 'De gauche à droite, on rencontre −7, puis −3,4, puis −3,2, puis 1.' },
      { p: 'Quelles inégalités sont vraies ?', c: ['−9 < −4', '−0,5 < 0', '−3,1 > −3,05', '−12 > 2'], a: [0, 1], e: '−9 est à gauche de −4, et −0,5 est à gauche de 0.' }] }
  ] },

  { id: 'r5', level: '5e', title: 'Se repérer dans le plan', goal: 'A(−2 ; 3)', pages: [
    { t: 'text', k: 'goal', html: 'Pour repérer un point sur une carte, une droite ne suffit plus : il en faut deux, perpendiculaires. Tu sauras lire et placer des <strong>coordonnées</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que signifie « deux droites sont perpendiculaires » ?', c: ['Elles forment un angle droit', 'Elles ne se coupent jamais', 'Elles sont confondues', 'Elles ont la même longueur'], a: 0, e: 'Deux droites perpendiculaires se coupent à angle droit.' },
      { p: 'Sur un axe horizontal, où se place −3 ?', c: ['3 unités à gauche de 0', '3 unités à droite de 0', '3 unités au-dessus de 0', '3 unités en dessous de 0'], a: 0, e: 'Les nombres négatifs sont à gauche de 0.' }] },
    { t: 'text', k: 'discover', title: 'Le repère', html: 'Deux axes perpendiculaires se coupent à l’origine O(0 ; 0).<br>① L’axe horizontal : les <strong>abscisses</strong>.<br>② L’axe vertical : les <strong>ordonnées</strong>.<br>③ On écrit toujours A(abscisse ; ordonnée). Ici A(−2 ; 3).', bar: { m: 'draw', plane: { r: 4, pts: [{ x: -2, y: 3, l: 'A' }], guide: true } } },
    { t: 'steps', title: 'Lire deux points', intro: 'On lit les coordonnées de B et de C.', bar: { m: 'draw', plane: { r: 4, pts: [{ x: 3, y: -2, l: 'B' }, { x: 0, y: -4, l: 'C' }] } }, steps: [
      'Pour B, on lit d’abord l’axe horizontal : l’abscisse est 3.',
      'Puis l’axe vertical : l’ordonnée est −2. Donc B(3 ; −2).',
      'C est sur l’axe des ordonnées : son abscisse est 0.',
      'Son ordonnée est −4. Donc C(0 ; −4).'] },
    { t: 'try', spec: { rel: 'coords' }, stepQ: true, label: 'À toi : lis le point' },
    { t: 'try', spec: { rel: 'point' }, label: 'À toi : place le point' },
    { t: 'text', k: 'trap', html: 'N’inverse jamais l’abscisse et l’ordonnée !<br>A(−2 ; 4) n’est pas au même endroit que B(4 ; −2).<br>💡 Dans l’alphabet, <strong>A</strong>bscisse vient avant <strong>O</strong>rdonnée : on lit d’abord l’axe horizontal.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un repère orthogonal, les deux axes sont {{a}}.', blanks: { a: 'perpendiculaires' }, distract: ['parallèles', 'négatifs', 'horizontaux'], ex: 'Ex. : ils se coupent à l’origine O(0 ; 0).' },
      { text: 'La première coordonnée est l’{{a}}, lue sur l’axe horizontal.', blanks: { a: 'abscisse' }, distract: ['ordonnée', 'opposé', 'altitude'], ex: 'Ex. : pour A(−3 ; 5), c’est −3.' },
      { text: 'La seconde coordonnée est l’{{a}}, lue sur l’axe vertical.', blanks: { a: 'ordonnée' }, distract: ['abscisse', 'origine', 'distance'], ex: 'Ex. : pour A(−3 ; 5), c’est 5.' }] },
    { t: 'cahier', title: 'Bilan : le repère', lines: [
      '<strong>Titre :</strong> Repère orthogonal.',
      'Deux axes [[perpendiculaires]] se coupent à l’[[origine]] O(0 ; 0).',
      'L’axe horizontal est l’axe des [[abscisses]].',
      'L’axe vertical est l’axe des [[ordonnées]].',
      'On écrit toujours M([[abscisse]] ; [[ordonnée]]).',
      'Ex. : P([[−4]] ; [[2]]) est 4 unités à gauche de O et 2 au-dessus.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Pour D(−5 ; 3), quelle est l’ordonnée ?', c: ['3', '−5', '−3', '5'], a: 0, e: 'L’ordonnée est la seconde coordonnée.' },
      { p: 'Un point est sur l’axe des abscisses, 4 unités à gauche de O. Quelles sont ses coordonnées ?', c: ['(−4 ; 0)', '(0 ; −4)', '(4 ; 0)', '(−4 ; −4)'], a: 0, e: 'Sur l’axe des abscisses, l’ordonnée est 0.' },
      { p: 'Où se situe E(2 ; −3) par rapport à O ?', c: ['2 à droite, 3 en dessous', '2 à gauche, 3 au-dessus', '3 à droite, 2 en dessous', '2 à droite, 3 au-dessus'], a: 0, e: 'L’abscisse 2 va à droite, l’ordonnée −3 va vers le bas.' }] }
  ] },

  { id: 'r6', level: '5e', title: 'Additionner deux relatifs', goal: '(−4) + (−6) = −10', pages: [
    { t: 'text', k: 'goal', html: 'Tu sais additionner des positifs. Tu sauras maintenant additionner deux <strong>nombres relatifs</strong>, de même signe ou de signes contraires.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien vaut 7,5 + (−7,5) ?', c: ['0', '15', '−15', '7,5'], a: 0, e: 'La somme de deux nombres opposés vaut 0.' },
      { p: 'Entre −8 et 5, lequel a la plus grande distance à zéro ?', c: ['−8', '5', 'Ils ont la même', '0'], a: 0, e: 'La distance à zéro de −8 est 8.' }] },
    { t: 'text', k: 'discover', title: 'Des points à un jeu', html: '① Perdre 4 points puis 6 : on perd 10 points.<br>(−4) + (−6) = −10<br>② Gagner 5 points puis en perdre 8 : on perd 3 points.<br>(+5) + (−8) = −3<br>Signes contraires : signe de la plus grande distance à zéro, puis on soustrait les distances.', bar: { m: 'draw', axis: { min: -4, max: 6, step: 1, pts: [{ x: -3, l: '−3' }], jumps: [[0, 5], [5, -3]] } } },
    { t: 'steps', title: 'Deux sommes', intro: 'On calcule A = (−3,5) + (−2,4) et B = (−9) + (+4).', steps: [
      'A : même signe. On garde le signe −.',
      'On additionne les distances à zéro : 3,5 + 2,4 = 5,9. Donc A = −5,9.',
      'B : signes contraires. La plus grande distance à zéro est celle de −9 : le résultat est négatif.',
      'On soustrait les distances à zéro : 9 − 4 = 5. Donc B = −5.'] },
    { t: 'try', spec: { rel: 'add' }, stepQ: true, label: 'À toi : additionne' },
    { t: 'text', k: 'proof', title: 'Même signe', html: '<em>Propriété démontrée sur un exemple générique, avec les opposés.</em><br>On calcule (−6) + (−9) en ajoutant 6 + 9 :<br>(−6) + 6 + (−9) + 9 = 0.<br>Donc (−6) + (−9) est l’opposé de 6 + 9 : c’est −15.' },
    { t: 'text', k: 'proof', title: 'Signes contraires', html: '<em>Propriété démontrée sur un exemple générique.</em><br>On écrit −9 comme une somme : (−6) + (−3).<br>6 + (−9) = 6 + (−6) + (−3)<br>6 + (−6) = 0, il reste −3.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas avec la multiplication : la somme de deux négatifs est <strong>toujours négative</strong> !<br>(−4) + (−5) = −9, jamais 9.<br>Perdre 4 puis 5 points, c’est perdre 9 points.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Même signe : on garde le signe et on {{a}} les distances à zéro.', blanks: { a: 'additionne' }, distract: ['soustrait', 'multiplie', 'compare'], ex: 'Ex. : (−3) + (−5) = −8.' },
      { text: 'Signes contraires : on garde le signe de la plus grande {{a}}.', blanks: { a: 'distance à zéro' }, distract: ['somme', 'différence', 'partie décimale'], ex: 'Ex. : (−7) + (+4) est négatif, car 7 > 4.' },
      { text: 'Puis on {{a}} la plus petite distance à zéro de la plus grande.', blanks: { a: 'soustrait' }, distract: ['additionne', 'divise', 'double'], ex: 'Ex. : (−7) + (+4) = −3, car 7 − 4 = 3.' }] },
    { t: 'cahier', title: 'Bilan : additionner', lines: [
      '<strong>Titre :</strong> Additionner deux nombres relatifs.',
      '[[Même signe]] : on garde le signe et on [[additionne]] les distances à zéro.',
      'Ex. : (−6) + (−4) = [[−10]].',
      '[[Signes contraires]] : signe de la plus grande distance à zéro, et on [[soustrait]] les distances.',
      'Ex. : (−9) + (+3) = [[−6]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut (−6) + (−7) ?', c: ['−13', '13', '−1', '1'], a: 0, e: 'Deux négatifs : on garde le signe − et on additionne 6 + 7 = 13.' },
      { p: 'Que vaut (+4,5) + (−8,5) ?', c: ['−4', '4', '−13', '13'], a: 0, e: 'Signes contraires : le résultat est négatif et 8,5 − 4,5 = 4.' },
      { p: 'Quelles sommes sont égales à −5 ?', c: ['(−2) + (−3)', '(+4) + (−9)', '(−8) + (−3)', '(+7) + (−2)'], a: [0, 1], e: 'Les deux autres sommes valent −11 et 5.' }] }
  ] },

  { id: 'r7', level: '5e', title: 'Soustraire deux relatifs', goal: '5 − (−2) = 5 + 2', pages: [
    { t: 'text', k: 'goal', html: 'Comment calculer 3 − 8 ou 5 − (−2) ? Tu sauras transformer une <strong>soustraction</strong> en une addition que tu connais.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel est l’opposé de −6 ?', c: ['6', '−6', '0', '−12'], a: 0, e: '(−6) + (+6) = 0.' },
      { p: 'Que vaut (−5) + (+9) ?', c: ['4', '−4', '−14', '14'], a: 0, e: 'Signes contraires : le résultat est positif et 9 − 5 = 4.' }] },
    { t: 'text', k: 'discover', title: 'Une hausse', html: 'De −3 °C à 5 °C, de combien monte la température ?<br>Elle monte de 3 °C jusqu’à 0, puis encore de 5 °C.<br>La hausse est de 8 °C :<br>5 − (−3) = 5 + 3 = 8<br>Soustraire −3 revient à ajouter 3.', bar: { m: 'draw', axis: { min: -4, max: 6, step: 1, pts: [{ x: -3, l: '−3' }, { x: 5, l: '5' }], jumps: [[-3, 0], [0, 5]] } } },
    { t: 'text', k: 'discover', title: 'Ajouter l’opposé', html: 'Soustraire un nombre, c’est <strong>ajouter son opposé</strong>.<br>① On garde le premier nombre.<br>② On remplace « − » par « + » et le second nombre par son opposé.<br>(+5) − (−3) = (+5) + (+3) = 8<br>(+3) − (+8) = (+3) + (−8) = −5' },
    { t: 'steps', title: 'Deux différences', intro: 'On calcule C = (−4) − (+7) et D = (−6,5) − (−2,5).', steps: [
      'C : l’opposé de +7 est −7. On écrit C = (−4) + (−7).',
      'On additionne deux négatifs : C = −11.',
      'D : l’opposé de −2,5 est +2,5. On écrit D = (−6,5) + (+2,5).',
      'Signes contraires : 6,5 − 2,5 = 4 et le signe est −. Donc D = −4.'] },
    { t: 'try', spec: { rel: 'sub' }, stepQ: true, label: 'À toi : soustrais' },
    { t: 'text', k: 'proof', title: 'Sur un exemple', html: '<em>Propriété démontrée sur un exemple générique.</em><br>3,1 − (−2) = 3,1 + 2 + (−2) − (−2)<br>En effet 2 + (−2) = 0, on n’a donc rien changé.<br>Or (−2) − (−2) = 0.<br>Il reste 3,1 − (−2) = 3,1 + 2 = 5,1.' },
    { t: 'text', k: 'trap', html: 'Ne change <strong>jamais</strong> le signe du premier nombre !<br>(−5) − (−3) = (−5) + (+3) = −2<br>Écrire (+5) + (+3) est faux.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Soustraire un nombre relatif revient à {{a}} son opposé.', blanks: { a: 'additionner' }, distract: ['soustraire', 'multiplier', 'comparer'], ex: 'Ex. : 4 − (−3) = 4 + 3 = 7.' },
      { text: 'On ne change pas le {{a}} nombre.', blanks: { a: 'premier' }, distract: ['second', 'plus grand', 'négatif'], ex: 'Ex. : (−6) − (+2) = (−6) + (−2) = −8.' }] },
    { t: 'cahier', title: 'Bilan : soustraire', lines: [
      '<strong>Titre :</strong> Soustraire deux nombres relatifs.',
      'Soustraire un nombre, c’est [[additionner]] son [[opposé]].',
      'On garde le [[premier nombre]] tel quel.',
      'Ex. : (+5) − (−4) = (+5) + (+4) = [[9]].',
      'Ex. : (−3) − (+7) = (−3) + (−7) = [[−10]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'À quelle addition est égale (−7) − (−4) ?', c: ['(−7) + (+4)', '(−7) + (−4)', '(+7) + (+4)', '(+7) + (−4)'], a: 0, e: 'On garde −7 et on ajoute l’opposé de −4.' },
      { p: 'Que vaut (+3) − (+10) ?', c: ['−7', '7', '−13', '13'], a: 0, e: '(+3) + (−10) = −7.' },
      { p: 'Que vaut (−4,5) − (+2,5) ?', c: ['−7', '−2', '2', '7'], a: 0, e: '(−4,5) + (−2,5) = −7.' }] }
  ] },

  { id: 'r8', level: '5e', title: 'Parenthèses et écriture simplifiée', goal: '5 + (−2) = 5 − 2', pages: [
    { t: 'text', k: 'goal', html: 'Certaines parenthèses sont <strong>obligatoires</strong>, d’autres peuvent disparaître. Tu sauras les reconnaître, dire pourquoi, et simplifier une écriture.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut −(−5) ?', c: ['5', '−5', '0', '−10'], a: 0, e: 'L’opposé de −5 est 5.' },
      { p: 'Quelle expression est égale à (+4) − (−6) ?', c: ['(+4) + (+6)', '(+4) + (−6)', '(−4) + (+6)', '(−4) + (−6)'], a: 0, e: 'Soustraire −6 revient à ajouter 6.' }] },
    { t: 'text', k: 'discover', title: 'Deux signes à la suite', html: 'On n’écrit jamais deux signes côte à côte.<br>① Dans 5 + (−2) ou 7 − (−3), les parenthèses sont <strong>indispensables</strong>.<br>② Au début d’un calcul, on peut les retirer : (+4) s’écrit 4 et (−4) s’écrit −4.' },
    { t: 'text', k: 'discover', title: 'Simplifier', html: 'Deux signes identiques donnent <strong>+</strong> :<br>+ (+a) s’écrit + a<br>− (−a) s’écrit + a<br>Deux signes contraires donnent <strong>−</strong> :<br>+ (−a) s’écrit − a<br>− (+a) s’écrit − a' },
    { t: 'text', k: 'discover', title: 'Autour d’un calcul', html: 'Des parenthèses sont aussi indispensables quand les enlever <strong>change le résultat</strong>.<br>Avec : 8 − (3 + 5) = 8 − 8 = 0<br>Sans : 8 − 3 + 5 = 10<br>Mais 8 + (3 + 5) et 8 + 3 + 5 sont égaux : ici, on peut les enlever.' },
    { t: 'steps', title: 'Une expression', intro: 'On simplifie E = (−5) + (−3) − (−8) − (+2).', steps: [
      'Au début, (−5) s’écrit −5.',
      '+ (−3) devient − 3.',
      '− (−8) devient + 8.',
      '− (+2) devient − 2. Donc E = −5 − 3 + 8 − 2.'] },
    { t: 'try', spec: { rel: 'paren' }, label: 'À toi : indispensables ?' },
    { t: 'try', spec: { rel: 'simplify' }, stepQ: true, label: 'À toi : simplifie' },
    { t: 'text', k: 'proof', title: 'Pourquoi ?', html: '<em>Propriété démontrée avec la règle de soustraction.</em><br>Soustraire, c’est ajouter l’opposé :<br>a − (−b) = a + b<br>a − (+b) = a + (−b)<br>On lit aussi : a + (−b) = a − b.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas − (−4) et + (−4) !<br>10 − (−4) = 10 + 4 = 14<br>10 + (−4) = 10 − 4 = 6' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Des parenthèses sont indispensables pour séparer deux {{a}} qui se suivent.', blanks: { a: 'signes' }, distract: ['chiffres', 'entiers', 'termes'], ex: 'Ex. : 5 + (−3).' },
      { text: 'L’écriture − (−a) se simplifie en {{a}}.', blanks: { a: '+ a' }, distract: ['− a', '0', 'a − a'], ex: 'Ex. : 7 − (−2) = 7 + 2.' },
      { text: 'Les écritures + (−a) et − (+a) se simplifient en {{a}}.', blanks: { a: '− a' }, distract: ['+ a', '0', '+ 2a'], ex: 'Ex. : 5 + (−3) et 5 − (+3) donnent 5 − 3.' }] },
    { t: 'cahier', title: 'Bilan : les parenthèses', lines: [
      '<strong>Titre :</strong> Parenthèses et écriture simplifiée.',
      'Elles sont [[indispensables]] entre deux signes qui se suivent, ou si les enlever [[change le résultat]].',
      'Signes identiques : + (+a) et − (−a) s’écrivent [[+ a]].',
      'Signes contraires : + (−a) et − (+a) s’écrivent [[− a]].',
      'Au [[début]] d’une expression, on supprime les parenthèses et le signe +.',
      'Ex. : (−3) − (−5) + (−2) = [[−3 + 5 − 2]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Où les parenthèses sont-elles indispensables ?', c: ['8 + (−3)', '(−8) + 3', '(+8) − 3', '(−8) − 3'], a: 0, e: 'Dans 8 + (−3), elles séparent + et −.' },
      { p: 'Quelle est l’écriture simplifiée de (+4) − (−7) + (−5) ?', c: ['4 + 7 − 5', '4 − 7 − 5', '4 + 7 + 5', '−4 + 7 − 5'], a: 0, e: '− (−7) devient + 7 et + (−5) devient − 5.' },
      { p: 'Quelles expressions sont égales à −6 + 2 ?', c: ['(−6) − (−2)', '(−6) + (+2)', '(−6) + (−2)', '(+6) − (+2)'], a: [0, 1], e: '− (−2) et + (+2) se simplifient tous deux en + 2.' }] }
  ] },

  { id: 'r9', level: '5e', title: 'Enchaîner additions et soustractions', goal: '8 − 5 + 3 − 10', pages: [
    { t: 'text', k: 'goal', html: 'Avec 4 ou 5 nombres, calculer de gauche à droite est long. Tu sauras simplifier, puis <strong>regrouper</strong> astucieusement les termes.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quelle est l’écriture simplifiée de (−3) − (−8) − (+4) ?', c: ['−3 + 8 − 4', '−3 − 8 − 4', '−3 + 8 + 4', '3 + 8 − 4'], a: 0, e: '− (−8) devient + 8 et − (+4) devient − 4.' },
      { p: 'Que vaut (−12) + (+7) ?', c: ['−5', '5', '−19', '19'], a: 0, e: 'Le résultat est négatif et 12 − 7 = 5.' }] },
    { t: 'text', k: 'discover', title: 'Regrouper', html: 'A = −5 + 8 − 3 + 5 − 10<br>① Les opposés −5 et +5 s’annulent : A = 8 − 3 − 10<br>② Les termes négatifs : −3 − 10 = −13<br>③ Il reste : A = 8 − 13 = −5' },
    { t: 'steps', title: 'Avec des parenthèses', intro: 'On calcule B = (−4) + (+9) − (−2) + (−7) − (+6).', steps: [
      'On simplifie : B = −4 + 9 + 2 − 7 − 6.',
      'On regroupe les positifs : 9 + 2 = 11.',
      'On regroupe les négatifs : −4 − 7 − 6 = −17.',
      'On termine : B = 11 − 17 = −6.'] },
    { t: 'try', spec: { rel: 'chain' }, stepQ: true, label: 'À toi : enchaîne' },
    { t: 'text', k: 'proof', title: 'Changer l’ordre', html: '<em>Propriété admise, vérifiée sur un exemple.</em><br>On peut changer l’ordre des termes et les regrouper, si chacun garde son signe.<br>−4 + 7 − 6 = −4 − 6 + 7<br>= −10 + 7 = −3' },
    { t: 'text', k: 'trap', html: 'Quand tu déplaces un terme, emporte <strong>le signe placé devant lui</strong> !<br>10 − 4 + 6 = 10 + 6 − 4 = 12<br>Calculer 10 − 10 = 0 est faux : le signe « − » ne porte que sur 4.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Avant de calculer avec des parenthèses, on commence par {{a}} l’écriture.', blanks: { a: 'simplifier' }, distract: ['inverser', 'multiplier', 'encadrer'], ex: 'Ex. : (−3) − (−7) = −3 + 7.' },
      { text: 'On peut déplacer un terme s’il garde son {{a}}.', blanks: { a: 'signe' }, distract: ['rang', 'double', 'résultat'], ex: 'Ex. : −4 + 8 − 6 = −4 − 6 + 8 = −2.' },
      { text: 'On peut supprimer deux termes {{a}}, car leur somme vaut 0.', blanks: { a: 'opposés' }, distract: ['positifs', 'négatifs', 'égaux'], ex: 'Ex. : −7 + 4 + 7 = 4.' }] },
    { t: 'cahier', title: 'Bilan : enchaîner', lines: [
      '<strong>Titre :</strong> Enchaîner additions et soustractions.',
      'On [[simplifie]] d’abord l’écriture.',
      'On supprime les paires de nombres [[opposés]].',
      'On regroupe les [[positifs]] et les [[négatifs]].',
      '⚠️ Chaque nombre se déplace avec son [[signe]].',
      'Ex. : −5 + 9 − 3 + 2 = 11 − 8 = [[3]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut 8 − 5 + 3 − 10 ?', c: ['−4', '4', '−10', '0'], a: 0, e: 'Positifs : 11. Négatifs : −15. Donc 11 − 15 = −4.' },
      { p: 'Que vaut −6 + 4,5 − 2 + 6 ?', c: ['2,5', '−2,5', '14,5', '6,5'], a: 0, e: '−6 et 6 s’annulent, il reste 4,5 − 2 = 2,5.' },
      { p: 'Que vaut (−3) − (−5) + (−8) − (+1) ?', c: ['−7', '−17', '7', '−5'], a: 0, e: 'On simplifie : −3 + 5 − 8 − 1 = 5 − 12 = −7.' }] }
  ] },

  { id: 'r10', level: '5e', title: 'Problèmes avec des relatifs', goal: 'de −6 °C à 4 °C', pages: [
    { t: 'text', k: 'goal', html: 'Une hausse de température, un écart d’altitude, l’âge d’un personnage de l’Antiquité : tu sauras choisir entre <strong>addition</strong> et <strong>soustraction</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut (+4) − (−7) ?', c: ['11', '−3', '3', '−11'], a: 0, e: 'Soustraire −7 revient à ajouter 7.' },
      { p: 'Quelle est la différence entre 15 et 9 ?', c: ['6', '24', '−6', '135'], a: 0, e: '15 − 9 = 6.' }] },
    { t: 'text', k: 'discover', title: 'Deux situations', html: '① <strong>Valeur finale</strong> après une variation : on additionne.<br>Il fait −3 °C, la température monte de 7 °C : −3 + 7 = 4 °C.<br>② <strong>Écart</strong> : valeur d’arrivée moins valeur de départ.<br>De −14 m à −5 m : (−5) − (−14) = 9 m.' },
    { t: 'steps', title: 'Cicéron', intro: 'Cicéron, homme politique romain, est né en −106 et mort en −43. À quel âge est-il mort ?', steps: [
      'On cherche une durée entre deux dates.',
      'On calcule : date de fin moins date de départ, (−43) − (−106).',
      'On simplifie : −43 + 106 = 63.',
      'Un âge est positif, c’est vraisemblable : il est mort à 63 ans.'] },
    { t: 'try', spec: { rel: 'problem' }, stepQ: true, label: 'À toi : résous' },
    { t: 'text', k: 'trap', html: 'Pour un écart, ne soustrais pas les distances à zéro !<br>De −4 °C à 6 °C, l’écart n’est pas 6 − 4 = 2 °C.<br>Il y a 4 °C jusqu’à 0, puis encore 6 °C : 6 − (−4) = 10 °C.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour une valeur finale, on {{a}} la variation à la valeur de départ.', blanks: { a: 'additionne' }, distract: ['soustrait', 'multiplie', 'oppose'], ex: 'Ex. : −5 + 8 = 3.' },
      { text: 'Pour un écart, on {{a}} la valeur de départ à la valeur d’arrivée.', blanks: { a: 'soustrait' }, distract: ['additionne', 'divise', 'compare'], ex: 'Ex. : (−4) − (−12) = 8.' },
      { text: 'À la fin, on vérifie la {{a}} du résultat.', blanks: { a: 'vraisemblance' }, distract: ['symétrie', 'divisibilité', 'graduation'], ex: 'Ex. : une durée de vie est toujours positive.' }] },
    { t: 'cahier', title: 'Bilan : les problèmes', lines: [
      '<strong>Titre :</strong> Problèmes avec des nombres relatifs.',
      'Pour une valeur finale, on [[additionne]] la variation à la valeur de départ.',
      'Pour un écart, on [[soustrait]] la valeur de départ à la valeur d’arrivée.',
      'On contrôle le [[signe]] et la [[vraisemblance]].',
      'Ex. : de −7 °C à 5 °C, la hausse est de [[12]] °C.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un ascenseur part du niveau −2 et monte de 7 étages. Où arrive-t-il ?', c: ['5', '−9', '9', '−5'], a: 0, e: '(−2) + 7 = 5.' },
      { p: 'Quel est l’écart entre −8 °C et 3 °C ?', c: ['11 °C', '5 °C', '−5 °C', '−11 °C'], a: 0, e: '3 − (−8) = 11.' },
      { p: 'Un compte affiche −15 €. On dépose 40 €, puis on dépense 32 €. Quel est le solde ?', c: ['−7 €', '7 €', '−87 €', '23 €'], a: 0, e: '−15 + 40 − 32 = −7.' }] }
  ] }
];
