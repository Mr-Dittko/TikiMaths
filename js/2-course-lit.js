/* ===== 2 · DATA COURS « CALCUL LITTÉRAL » : leçon c6 (fusion des versions Claude et Gemini, choisie par l’enseignant). */
CHAPTERS.lit.courseIntro = 'Des leçons courtes : une idée par page.';
CHAPTERS.lit.course = [
  { id: 'c6', level: '5e', title: 'Reconnaître une somme ou un produit', goal: 'somme ou produit ?', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras reconnaître la nature d’une expression avec une lettre : somme, différence ou produit.' },
    { t: 'quiz', title: 'Rappel', grid: true, qs: [
      { p: 'Dans le calcul 4 + 3 × 5, quelle opération effectue-t-on en premier ?', c: ['La multiplication 3 × 5', 'L’addition 4 + 3', 'L’addition 4 + 5', 'Les deux en même temps'], a: 0, e: 'La multiplication est prioritaire sur l’addition : on calcule d’abord 3 × 5 = 15, puis 4 + 15 = 19.' },
      { p: 'Quelle écriture est égale à 4(x + 2) ?', c: ['4 × (x + 2)', '4 + (x + 2)', '4 × x + 2', '4 + x × 2'], a: 0, e: 'Un signe de multiplication est sous-entendu devant une parenthèse : 4(x + 2) signifie 4 × (x + 2).' }] },
    { t: 'text', k: 'discover', title: 'La dernière opération', html: 'La nature d’une expression est donnée par la <strong>dernière</strong> opération à effectuer.<br>Pour 4x + 7 :<br>① on multiplie 4 par x ;<br>② on ajoute 7 ;<br>③ la dernière opération est une addition : c’est une <strong>somme</strong>.<br>Ses deux termes sont 4x et 7.' },
    { t: 'steps', title: 'Avec des parenthèses', intro: 'Quelle est la nature de 3(x + 5) ?', steps: [
      'Le signe × est caché : 3 × (x + 5).',
      'On calcule d’abord la parenthèse : x + 5.',
      'On multiplie ensuite par 3 : c’est la dernière opération.',
      '3(x + 5) est un <strong>produit</strong>. Ses facteurs sont 3 et x + 5.'] },
    { t: 'text', k: 'discover', title: 'Et la différence ?', html: 'Pour 7x − 2 :<br>① on multiplie 7 par x ;<br>② on soustrait 2 ;<br>③ la dernière opération est une soustraction : c’est une <strong>différence</strong>.<br>Ses deux termes sont 7x et 2.' },
    { t: 'try', spec: { lit: 'nature' }, grid: true, label: 'À toi' },
    { t: 'try', spec: { lit: 'steps' }, stepQ: true, compact: true, grid: true, label: 'À toi : en deux étapes' },
    { t: 'text', k: 'trap', html: 'La première opération ne donne pas la nature.<br>x + 5 × 3 est une somme.<br>(x + 5) × 3 est un produit.<br>Pour x égal à 1 : 1 + 5 × 3 = 16, mais (1 + 5) × 3 = 18.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour déterminer la nature d’une expression, on repère la {{a}} opération effectuée selon les {{b}} opératoires.', blanks: { a: 'dernière', b: 'priorités' }, distract: ['première', 'longueurs', 'unités'], ex: 'Ex. : pour 3x + 5, on multiplie d’abord, puis on ajoute.' },
      { text: 'Quand l’opération finale est une addition, l’expression est une {{a}} et ses éléments s’appellent des {{b}}.', blanks: { a: 'somme', b: 'termes' }, distract: ['différence', 'produit', 'facteurs'], ex: 'Ex. : 4x + 7, avec 4x et 7.' },
      { text: 'Quand l’opération finale est une soustraction, l’expression est une {{a}} composée de deux {{b}}.', blanks: { a: 'différence', b: 'termes' }, distract: ['somme', 'produit', 'facteurs'], ex: 'Ex. : 5x − 3, avec 5x et 3.' },
      { text: 'Quand l’opération finale est une multiplication, l’expression est un {{a}} et ses éléments s’appellent des {{b}}.', blanks: { a: 'produit', b: 'facteurs' }, distract: ['somme', 'quotient', 'termes'], ex: 'Ex. : 6(x + 2), avec 6 et x + 2.' }] },
    { t: 'cahier', title: 'Bilan : somme, différence, produit', lines: [
      '<strong>Titre :</strong> Reconnaître une somme, une différence ou un produit.',
      '① La nature d’une expression est celle de la [[dernière opération]] effectuée.',
      '② Une [[somme]] (addition finale) ou une [[différence]] (soustraction finale) est formée de [[termes]].',
      '③ Un [[produit]] (multiplication finale) est formé de [[facteurs]].',
      '④ Pour repérer la dernière opération, on rétablit d’abord les [[multiplications cachées]].',
      'Ex. : 3x + 5 est une [[somme]] ; 7x − 2 est une [[différence]] ; 4(x + 2) est un [[produit]].'] },
    { t: 'quiz', title: 'Je vérifie', grid: true, qs: [
      { p: 'Quelle est la nature de 7x − 2 ?', c: ['Une différence', 'Un produit', 'Une somme', 'Un quotient'], a: 0, e: 'On multiplie d’abord, la soustraction vient en dernier.' },
      { p: 'Quelles expressions sont des produits ?', c: ['5x', '(x + 2)(x − 3)', '2(x + 1) + 4', 'x² + 9'], a: [0, 1], e: 'Un produit se termine par une multiplication, même si le signe × est caché.' },
      { p: 'Quels sont les facteurs de 6(x − 4) ?', c: ['6 et x − 4', '6x et 4', '6 et x', 'x et 4'], a: 0, e: 'On multiplie 6 par la parenthèse entière.' }] }
  ] }
];
