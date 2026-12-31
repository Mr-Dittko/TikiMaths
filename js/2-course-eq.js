/* ===== 2 · DATA COURS « ÉQUATIONS » : 6e (e1, e2) et 5e (e3 à e5) ; 4e dans 2-course-eq4.js et 2-course-eq4b.js ; 3e dans 2-course-eq3.js. Texte de Gemini corrigé : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md ===== */
// Format : objectif, rappel, (balance ou énigmes), découverte, pas à pas, deux exercices, (cas particulier), (démonstration), piège, texte à trous, bilan, quiz.
// `more` : questions sur balance ajoutées à la série d’exercices de la leçon
const EqLesson = (id, level, title, goal, d) => { const Q = ([p, c, e, a, fig]) => ({ p, c, a: a || 0, e, ...(fig ? { fig } : {}) }); return { id, level, title, goal, ...(d.optional ? { optional: true } : {}), pages: [
  { t: 'text', k: 'goal', html: d.aim },
  { t: 'quiz', title: 'Rappel', grid: true, qs: d.recall.map(Q) },
  ...(d.scale ? [{ t: 'quiz', title: d.scale[0], grid: true, qs: d.scale[1].map(Q) }] : []),
  { t: 'text', k: 'discover', title: d.see[0], html: d.see[1], ...(d.see[2] ? { fig: d.see[2] } : {}) },
  { t: 'steps', title: d.walk[0], intro: d.walk[1], steps: d.walk[2], ...(d.walk[3] ? { fig: d.walk[3] } : {}) },
  { t: 'try', spec: { eq: d.kinds[0] }, ...(d.more ? { serie: { eq: [d.kinds[0], ...d.more] } } : {}), grid: true, label: 'À toi', write: id !== 'e5' },
  { t: 'try', spec: { eq: d.kinds[1] }, write: true, stepQ: true, compact: true, grid: true, label: 'À toi : par étapes' },
  ...(d.zero ? [{ t: 'text', k: 'discover', title: d.zero[0], html: d.zero[1] }] : []),
  ...(d.proof ? [{ t: 'text', k: 'proof', html: d.proof }] : []),
  { t: 'text', k: 'trap', html: d.trap },
  { t: 'cloze', title: 'Je prépare mon bilan', parts: d.cloze.map(([text, w, distract, ex]) => ({ text, blanks: { a: w }, distract, ex })) },
  { t: 'cahier', title: 'Bilan : ' + d.note[0], lines: d.note[1], ...(d.note[2] ? { fig: d.note[2] } : {}) },
  { t: 'quiz', title: 'Je vérifie', grid: true, qs: d.check.map(Q) }
] }; };
{ const S = (n, w, total, name) => EqKit.scaleFig(n, w, total, name), B = (rows, total) => EqKit.stripFig(rows, total), one = c => [{ n: '', c }];
CHAPTERS.eq.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : une balance, un exemple, puis à toi.';
CHAPTERS.eq.course = [
EqLesson('e1', '6e', 'Égalités à trous et multiplication', 'trouver un facteur manquant', {
  aim: 'Tu sauras trouver le nombre manquant dans une multiplication à trous. Ce nombre peut être entier, décimal ou une fraction.',
  recall: [['Combien vaut 24 ÷ 6 ?', ['4', '3', '18', '30'], 'Quatre fois six donnent vingt-quatre.'], ['Quelle division correspond à la fraction 5/4 ?', ['5 ÷ 4', '4 ÷ 5', '5 × 4', '5 − 4'], 'On divise le numérateur par le dénominateur.']],
  scale: ['Sur la balance', [['Combien pèse une boîte ?', ['6 kg', '15 kg', '21 kg', '54 kg'], 'On partage 18 kg en 3 parts égales.', 0, S(3, 0, 18)],
    ['Combien pèse une boîte ?', ['2,5 kg', '6 kg', '14 kg', '40 kg'], 'On partage 10 kg en 4 parts égales.', 0, S(4, 0, 10)],
    ['Quelle égalité traduit ce dessin ?', ['5 × … = 35', '5 + … = 35', '35 × … = 5', '… − 5 = 35'], 'Cinq fois la masse d’une boîte donnent 35 kg.', 0, S(5, 0, 35)]]],
  see: ['Un facteur manquant', 'On cherche le nombre manquant :<br>4 × … = 28<br>① On divise le produit par le facteur connu :<br>28 ÷ 4 = 7<br>② On vérifie en multipliant :<br>4 × 7 = 28'],
  walk: ['Quand la division ne se termine pas', '3 × … = 7', ['Le facteur connu est 3, le produit est 7.', 'On écrit la division : 7 ÷ 3', 'Elle ne se termine pas. On garde la fraction : 7/3', 'On vérifie, par définition du quotient : 3 × 7/3 = 7']],
  kinds: ['a1', 'b1'], more: ['w1', 'd1'],
  trap: 'N’arrondis pas un quotient qui ne se termine pas. Pour cette égalité, un élève écrit 3,33 :<br>3 × … = 10<br>On vérifie :<br>3 × 3,33 = 9,99<br>Ce n’est pas 10. La valeur exacte est la fraction 10/3.',
  cloze: [['Pour trouver un facteur manquant, on effectue une {{a}}.', 'division', ['addition', 'soustraction', 'multiplication'], 'Ex. : 4 × … = 20<br>20 ÷ 4 = 5'],
    ['Quand la division ne se termine pas, on garde l’écriture {{a}}.', 'fractionnaire', ['arrondie', 'entière', 'approchée'], 'Ex. : 3 × … = 5<br>Le nombre manquant est 5/3.']],
  note: ['égalités à trous', ['<strong>Titre :</strong> Trouver un facteur manquant.', 'Pour trouver un facteur manquant, on calcule un [[quotient]].', '5 × … = 12<br>12 ÷ 5 = 2,4', 'Si la division ne se termine pas, on écrit une [[fraction]].', '3 × … = 7<br>7 ÷ 3 = 7/3', 'On vérifie avec une [[multiplication]].', '3 × 7/3 = 7']],
  check: [['Quel nombre complète cette égalité ?<br>6 × … = 42', ['7', '36', '48', '252'], 'On divise 42 par 6.'], ['Quelle valeur exacte complète cette égalité ?<br>7 × … = 9', ['9/7', '7/9', '1,28', '2'], 'Le quotient exact de 9 par 7 est une fraction.'],
    ['Quelles égalités sont vraies ?', ['5 × 8/5 = 8', '4/3 × 3 = 4', '5 × 5/8 = 8', '3 × 1,33 = 4'], 'Une fraction multipliée par son dénominateur donne son numérateur.', [0, 1]]]
}),
EqLesson('e2', '6e', 'Problèmes et schéma en barres', 'représenter pour trouver l’inconnue', {
  aim: 'Tu sauras représenter un problème par un schéma en barres et t’en servir pour trouver un nombre inconnu.',
  recall: [['Trois cahiers identiques coûtent 12 € au total. Combien coûte un cahier ?', ['4 €', '9 €', '15 €', '36 €'], 'On partage 12 € en 3 parts égales.'], ['Léa a 15 billes. Elle en a 6 de plus que Tom. Combien Tom a-t-il de billes ?', ['9', '21', '10', '8'], 'Tom a 6 billes de moins que Léa.']],
  scale: ['Sur la balance', [['Tu cherches la masse d’une boîte. Que fais-tu d’abord ?', ['Retirer le poids de 5 kg', 'Partager 25 kg en 4', 'Ajouter 5 kg', 'Retirer une boîte'], 'Il ne reste alors que des boîtes identiques.', 0, S(4, 5, 25)],
    ['Combien pèse une boîte ?', ['6 kg', '8 kg', '18 kg', '26 kg'], 'Sans le poids, il reste 18 kg pour 3 boîtes.', 0, S(3, 4, 22)]]],
  see: ['Deux stylos et un carnet', 'Deux stylos identiques et un carnet à 5 € coûtent 13 € en tout. Quel est le prix d’un stylo ?<br>① On enlève le prix du carnet :<br>13 − 5 = 8<br>② On partage en deux :<br>8 ÷ 2 = 4<br>③ Un stylo coûte 4 €.', B(one([['stylo', 2], ['stylo', 2], ['5', 2, 1]]), 13)],
  walk: ['Avec un écart', 'Dans une classe de 27 élèves, il y a 5 filles de plus que de garçons. Combien y a-t-il de garçons ?', ['Le schéma montre deux parts égales et l’écart de 5.', 'On retire l’écart : 27 − 5 = 22', 'On partage en deux : 22 ÷ 2 = 11', 'Il y a 11 garçons et 16 filles. On vérifie : 11 + 16 = 27'], B([{ n: 'Garçons', c: [['?', 3]] }, { n: 'Filles', c: [['?', 3], ['5', 2, 1]] }], 27)],
  kinds: ['a2', 'b2'], more: ['w2', 'f2'],
  trap: 'Deux enfants ont 20 € ensemble. L’un a 4 € de plus que l’autre. Un élève partage d’abord, puis ajoute et retire 4 : il trouve 14 € et 6 €.<br>14 − 6 = 8<br>L’écart est de 8 €, pas de 4 €. On retire l’écart d’abord :<br>20 − 4 = 16<br>16 ÷ 2 = 8<br>Ils ont 8 € et 12 €.',
  cloze: [['Un {{a}} en barres montre les parts égales et le total.', 'schéma', ['calcul', 'résultat', 'nombre'], 'Ex. : deux parts inconnues et une part de 4, total 18.'],
    ['Pour trouver une part, on commence par {{a}} la partie connue.', 'retirer', ['partager', 'ajouter', 'multiplier'], 'Ex. : 18 − 4 = 14']],
  note: ['schéma en barres', ['<strong>Titre :</strong> Résoudre avec un schéma en barres.', 'Un [[schéma en barres]] montre les parts égales et la partie connue.', 'On retire la partie connue, puis on [[partage]] en parts égales.', '19 − 7 = 12<br>12 ÷ 2 = 6', 'S’il y a un [[écart]] entre deux quantités, on le retire d’abord du total.', 'On termine par une [[vérification]].'], B(one([['?', 2], ['?', 2], ['7', 2, 1]]), 19)],
  check: [['Combien vaut une part inconnue ?', ['7', '10', '13', '14'], 'On retire 6, puis on partage 14 en deux.', 0, B(one([['?', 2], ['?', 2], ['6', 2, 1]]), 20)], ['Deux nombres ont pour somme 30. L’un dépasse l’autre de 8. Quel est le plus petit ?', ['11', '7', '15', '19'], 'On retire 8, puis on partage 22 en deux.']]
}),
EqLesson('e3', '5e', 'Équations x + b = c et x − b = c', 'utiliser l’opération inverse', {
  aim: 'Tu sauras trouver la valeur de l’inconnue dans une addition ou une soustraction, et vérifier ta solution.',
  recall: [['Pour quelle valeur de x cette égalité est-elle vraie ?<br>x + 5 = 12', ['7', '5', '12', '17'], 'Sept plus cinq donnent douze.'], ['Quelle est l’opération inverse de l’addition ?', ['La soustraction', 'La multiplication', 'La division', 'Le carré'], 'Soustraire un nombre annule son addition.']],
  scale: ['Sur la balance', [['On appelle x la masse de la boîte, en kg. Combien vaut x ?', ['13', '14', '21', '29'], 'On retire le poids de 8 kg.', 0, S(1, 8, 21, 'x')],
    ['Quelle équation traduit ce dessin ?', ['x + 12 = 30', '12x = 30', 'x − 12 = 30', 'x + 30 = 12'], 'La boîte et le poids pèsent 30 kg ensemble.', 0, S(1, 12, 30, 'x')]]],
  see: ['Retrouver x', 'On veut résoudre cette équation :<br>x + 9 = 24<br>① On a ajouté 9 à x. L’opération inverse est de soustraire 9.<br>② On calcule :<br>x = 24 − 9<br>x = 15<br>③ On vérifie :<br>15 + 9 = 24'],
  walk: ['Le nombre secret', '« Je pense à un nombre. Je soustrais 7. Je trouve 18. »', ['On appelle x le nombre secret : x − 7 = 18', 'L’opération inverse est d’ajouter 7.', 'On calcule : x = 18 + 7<br>x = 25', 'On vérifie : 25 − 7 = 18']],
  kinds: ['a3', 'b3'], more: ['w3', 'q3'],
  proof: 'Ajouter un nombre puis le soustraire redonne le nombre de départ.<br>15 + 9 = 24<br>24 − 9 = 15<br>De même, si l’on soustrait d’abord :<br>25 − 7 = 18<br>18 + 7 = 25<br><em>Règle admise, vérifiée sur un exemple.</em>',
  trap: 'Équation à résoudre :<br>x − 4 = 10<br>Un élève voit le signe moins et soustrait 4. Il trouve 6. On vérifie :<br>6 − 4 = 2<br>Ce n’est pas 10. Il faut ajouter 4 : la solution est 14.<br>14 − 4 = 10',
  cloze: [['La lettre dont on cherche la valeur s’appelle {{a}}.', 'l’inconnue', ['la somme', 'la solution', 'la différence'], 'Ex. : x + 6 = 19'],
    ['Pour annuler une addition, on effectue une {{a}}.', 'soustraction', ['multiplication', 'division', 'addition'], 'Ex. : x + 6 = 19<br>x = 19 − 6'],
    ['Pour annuler une soustraction, on effectue une {{a}}.', 'addition', ['soustraction', 'division', 'multiplication'], 'Ex. : x − 5 = 12<br>x = 12 + 5']],
  note: ['x + b = c et x − b = c', ['<strong>Titre :</strong> Résoudre avec l’opération inverse.', 'Dans une [[équation]], on cherche la valeur de l’[[inconnue]].', 'On utilise l’[[opération inverse]].', 'x + 9 = 24<br>x = 24 − 9<br>x = 15', 'x − 7 = 18<br>x = 18 + 7<br>x = 25', 'On remplace x par sa valeur pour vérifier la [[solution]].', '15 + 9 = 24']],
  check: [['Quelle est la solution de cette équation ?<br>x + 13 = 29', ['16', '15', '17', '42'], 'On soustrait 13 à 29.'], ['Quelle est la solution de cette équation ?<br>x − 6 = 19', ['25', '13', '12', '24'], 'On ajoute 6 à 19.'], ['Quelle est la solution de cette équation ?<br>x + 3,5 = 10', ['6,5', '7,5', '13,5', '3,5'], 'On soustrait 3,5 à 10.']]
}),
EqLesson('e4', '5e', 'Équations ax = c', 'diviser pour trouver x', {
  aim: 'Tu sauras trouver la valeur de l’inconnue dans une multiplication. La solution peut être entière, décimale ou une fraction.',
  recall: [['Que signifie l’écriture 4x ?', ['4 × x', '4 + x', '4 − x', '4 ÷ x'], 'Devant une lettre, le signe de multiplication est sous-entendu.'], ['Quel nombre complète cette égalité ?<br>5 × … = 35', ['7', '30', '40', '175'], 'On divise 35 par 5.']],
  scale: ['Sur la balance', [['On appelle x la masse d’une boîte, en kg. Quelle équation traduit ce dessin ?', ['4x = 36', 'x + 4 = 36', '36x = 4', 'x − 4 = 36'], 'Quatre fois la masse d’une boîte donnent 36 kg.', 0, S(4, 0, 36, 'x')],
    ['On appelle x la masse d’une boîte, en kg. Combien vaut x ?', ['9', '32', '40', '144'], 'On partage 36 kg en 4 parts égales.', 0, S(4, 0, 36, 'x')]]],
  see: ['Retrouver x', 'On veut résoudre cette équation :<br>3x = 24<br>① On a multiplié x par 3. L’opération inverse est de diviser par 3.<br>② On calcule :<br>x = 24 ÷ 3<br>x = 8<br>③ On vérifie :<br>3 × 8 = 24'],
  walk: ['Le nombre secret', '« Je pense à un nombre. Je le multiplie par 6. Je trouve 13. »', ['On appelle x le nombre secret : 6x = 13', 'L’opération inverse est de diviser par 6.', 'La division ne se termine pas. On garde la fraction : x = 13/6', 'On vérifie : 6 × 13/6 = 13']],
  kinds: ['a4', 'b4'], more: ['w4'],
  zero: ['Un cas particulier', 'Que vaut x dans cette équation ?<br>2x = 0<br>On divise par 2 :<br>x = 0 ÷ 2<br>x = 0<br>La solution est zéro. Zéro est un nombre : l’équation a bien une solution.'],
  proof: 'Multiplier par un nombre non nul, puis diviser par ce nombre, redonne le nombre de départ.<br>8 × 3 = 24<br>24 ÷ 3 = 8<br><em>Règle admise, vérifiée sur un exemple.</em>',
  trap: 'Ne confonds pas ces deux équations :<br>4x = 20<br>x + 4 = 20<br>Pour la première, un élève soustrait 4 et trouve 16. On vérifie :<br>4 × 16 = 64<br>Ce n’est pas 20. Il faut diviser par 4 : la solution est 5.',
  cloze: [['L’écriture 5x désigne une {{a}}.', 'multiplication', ['addition', 'soustraction', 'division'], 'Ex. : 5 × x'],
    ['Pour annuler une multiplication, on effectue une {{a}}.', 'division', ['soustraction', 'addition', 'multiplication'], 'Ex. : 5x = 30<br>x = 30 ÷ 5']],
  note: ['ax = c', ['<strong>Titre :</strong> Résoudre une équation du type ax = c.', 'L’écriture 3x désigne une [[multiplication]].', 'Pour trouver x, on effectue une [[division]].', '3x = 24<br>x = 24 ÷ 3<br>x = 8', 'Si la division ne se termine pas, on garde la [[fraction]].', '6x = 13<br>x = 13/6', 'On [[vérifie]] en remplaçant x par la valeur trouvée.']],
  check: [['Quelle est la solution de cette équation ?<br>8x = 56', ['7', '48', '64', '448'], 'On divise 56 par 8.'], ['Quelle est la solution exacte de cette équation ?<br>9x = 5', ['5/9', '9/5', '4', '0,55'], 'On garde la fraction, car la division ne se termine pas.'], ['Quelle est la solution de cette équation ?<br>3x = 0', ['0', '3', '1/3', 'Aucune solution'], 'Zéro divisé par trois donne zéro.']]
}),
EqLesson('e5', '5e', 'Mettre un problème en équation', 'inconnue, équation, conclusion', {
  aim: 'Tu sauras choisir une inconnue, écrire l’équation d’un problème, la résoudre et conclure.',
  recall: [['Un cahier coûte x euros. Combien coûtent 5 cahiers identiques, en euros ?', ['5x', 'x + 5', 'x − 5', 'x ÷ 5'], 'On multiplie le prix d’un cahier par 5.'], ['Léo a x billes et en gagne 7. Combien en a-t-il maintenant ?', ['x + 7', '7x', 'x − 7', '7 − x'], 'Gagner 7 billes, c’est ajouter 7.']],
  scale: ['Le nombre secret', [['« Je pense à un nombre. J’ajoute 15. Je trouve 42. » Quelle équation ?', ['x + 15 = 42', '15x = 42', 'x − 15 = 42', 'x + 42 = 15'], 'On ajoute 15 au nombre secret.'],
    ['« Je pense à un nombre. Je le multiplie par 4. Je trouve 30. » Quelle équation ?', ['4x = 30', 'x + 4 = 30', '30x = 4', 'x − 4 = 30'], 'On multiplie le nombre secret par 4.'],
    ['Quelle énigme correspond à cette équation ?<br>x − 8 = 13', ['Je soustrais 8, je trouve 13', 'J’ajoute 8, je trouve 13', 'Je multiplie par 8, je trouve 13', 'Je divise par 8, je trouve 13'], 'On retire 8 au nombre secret.']]],
  see: ['Des places de cinéma', 'Six places identiques coûtent 45 €. Quel est le prix d’une place ?<br>① On choisit l’inconnue : soit x le prix d’une place, en euros.<br>② On écrit l’équation et on la résout :<br>6x = 45<br>x = 45 ÷ 6<br>x = 7,5<br>③ On vérifie :<br>6 × 7,5 = 45<br>Une place coûte 7,50 €.'],
  walk: ['Le jeu et le livre', 'Un jeu vidéo coûte 18 € de plus qu’un livre. Le jeu coûte 52 €. Quel est le prix du livre ?', ['Soit x le prix du livre, en euros.', 'On écrit l’équation : x + 18 = 52', 'On la résout : x = 52 − 18<br>x = 34', 'On vérifie : 34 + 18 = 52<br>Le livre coûte 34 €.']],
  kinds: ['a5', 'b5'],
  trap: 'Paul a 15 ans. Il a 4 ans de plus que sa sœur. Quel âge a-t-elle ? Un élève lit « de plus » et ajoute 4 : il trouve 19 ans. Mais Paul serait alors le plus jeune !<br>Soit x l’âge de sa sœur :<br>x + 4 = 15<br>x = 11<br>Sa sœur a 11 ans.',
  cloze: [['On commence par choisir {{a}}.', 'l’inconnue', ['l’opération', 'la réponse', 'l’unité'], 'Ex. : soit x le prix d’un cahier, en euros.'],
    ['Après la vérification, on écrit une phrase de {{a}}.', 'conclusion', ['calcul', 'départ', 'multiplication'], 'Ex. : un cahier coûte 3,50 €.']],
  note: ['mettre en équation', ['<strong>Titre :</strong> Mettre un problème en équation.', '1. On choisit l’[[inconnue]] : soit x le prix d’un billet, en euros.', '2. On écrit l’[[équation]] : 4x = 36', '3. On la [[résout]] : x = 9', '4. On vérifie : 4 × 9 = 36', '5. On écrit la [[conclusion]] avec l’unité : un billet coûte 9 €.']],
  check: [['Huit stylos identiques coûtent 20 €. Soit x le prix d’un stylo, en euros. Quelle équation ?', ['8x = 20', 'x + 8 = 20', 'x − 8 = 20', '20x = 8'], 'Huit fois le prix d’un stylo donnent 20 €.'], ['Un pull coûte x euros. Après une réduction de 9 €, il coûte 35 €. Quelle équation ?', ['x − 9 = 35', 'x + 9 = 35', '9x = 35', 'x ÷ 9 = 35'], 'On retire 9 € au prix de départ.'], ['Léo gagne 17 points et en a maintenant 50. Combien en avait-il au départ ?', ['33', '34', '43', '67'], 'On soustrait 17 à 50.']]
}),
{ id: 'em', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e et 5e', parts: [
    { lid: 'e1', html: '• Facteur manquant : produit ÷ facteur connu. 3 × … = 7 donne 7/3.' },
    { lid: 'e2', html: '• Schéma en barres : retirer la partie connue, puis partager.' },
    { lid: 'e3', html: '• x + 9 = 24 donne x = 24 − 9. x − 7 = 18 donne x = 18 + 7.' },
    { lid: 'e4', html: '• 3x = 24 donne x = 24 ÷ 3.' },
    { lid: 'e5', html: '• Problème : choisir x, écrire l’équation, résoudre, vérifier, conclure.' }] }
] }
];
}
// Espaces insécables dans tous les textes du cours (EqKit.tie), sauf les réponses et les mots à placer
function eqTidy(lessons) { Later.tidy(lessons, eqRaw); } function eqRaw(lessons) { const T = s => EqKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of lessons) l.title = l.title.replace(/[a-z]*x(?: [+−] [a-z])? = [a-z]/g, m => m.replace(/ /g, '\u00a0'));
  for (const l of lessons) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => on(q, ['p', 'e'])); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } }
eqTidy(CHAPTERS.eq.course);
