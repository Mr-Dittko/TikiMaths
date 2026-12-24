/* ===== 2 · DATA COURS « CALCUL LITTÉRAL » : leçon c6 en deux versions (Claude et Gemini) pour comparaison.
   c6g : texte de Gemini intégré tel quel, sans correction (docs/contenu/calcul_litteral_c6_gemini_remarques.md). */
CHAPTERS.lit.courseIntro = 'La même leçon écrite deux fois, pour comparer.';
CHAPTERS.lit.course = [
  { id: 'c6', level: '5e', title: 'Somme ou produit (Claude)', goal: 'somme ou produit ?', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras reconnaître la nature d’une expression avec une lettre : somme, différence ou produit.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Dans 4 + 3 × 5, quelle opération fait-on en dernier ?', c: ['L’addition', 'La multiplication', 'La division', 'La soustraction'], a: 0, e: 'La multiplication est prioritaire, l’addition vient ensuite.' },
      { p: 'Que signifie 5x ?', c: ['5 × x', '5 + x', '5 − x', 'Un nombre à deux chiffres'], a: 0, e: 'Le signe × est sous-entendu entre un nombre et une lettre.' }] },
    { t: 'text', k: 'discover', title: 'La dernière opération', html: 'La nature d’une expression est donnée par la <strong>dernière</strong> opération à effectuer.<br>Pour 4x + 7 :<br>① on multiplie 4 par x ;<br>② on ajoute 7 ;<br>③ la dernière opération est une addition : c’est une <strong>somme</strong>.<br>Ses deux termes sont 4x et 7.' },
    { t: 'steps', title: 'Avec des parenthèses', intro: 'Quelle est la nature de 3(x + 5) ?', steps: [
      'Le signe × est caché : 3 × (x + 5).',
      'On calcule d’abord la parenthèse : x + 5.',
      'On multiplie ensuite par 3 : c’est la dernière opération.',
      '3(x + 5) est un <strong>produit</strong>. Ses facteurs sont 3 et x + 5.'] },
    { t: 'try', spec: { lit: 'claude' }, label: 'À toi' },
    { t: 'text', k: 'trap', html: 'La première opération ne donne pas la nature.<br>x + 5 × 3 est une somme.<br>(x + 5) × 3 est un produit.<br>Pour x égal à 1 : 1 + 5 × 3 = 16, mais (1 + 5) × 3 = 18.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'La nature d’une expression est donnée par la {{a}} opération à effectuer.', blanks: { a: 'dernière' }, distract: ['première', 'plus grande'], ex: 'Ex. : 2x + 9 est une somme.' },
      { text: 'Les nombres ou expressions que l’on ajoute s’appellent des {{a}}.', blanks: { a: 'termes' }, distract: ['facteurs', 'quotients'], ex: 'Ex. : dans 6x + 1, ce sont 6x et 1.' },
      { text: 'Les nombres ou expressions que l’on multiplie s’appellent des {{a}}.', blanks: { a: 'facteurs' }, distract: ['termes', 'sommes'], ex: 'Ex. : dans 4(x − 2), ce sont 4 et x − 2.' }] },
    { t: 'cahier', title: 'Bilan : somme ou produit', lines: [
      'La nature vient de la [[dernière]] opération.',
      'Dernière opération : addition, c’est une [[somme]].',
      'Dernière opération : soustraction, c’est une [[différence]].',
      'Dernière opération : multiplication, c’est un [[produit]].',
      'Ex. : 3(x + 5) est un [[produit]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle est la nature de 7x − 2 ?', c: ['Une différence', 'Un produit', 'Une somme', 'Un quotient'], a: 0, e: 'On multiplie d’abord, la soustraction vient en dernier.' },
      { p: 'Quelles expressions sont des produits ?', c: ['5x', '(x + 2)(x − 3)', '2(x + 1) + 4', 'x² + 9'], a: [0, 1], e: 'Un produit se termine par une multiplication, même si le signe × est caché.' },
      { p: 'Quels sont les facteurs de 6(x − 4) ?', c: ['6 et x − 4', '6x et 4', '6 et x', 'x et 4'], a: 0, e: 'On multiplie 6 par la parenthèse entière.' }] }
  ] },

  { id: 'c6g', level: '5e', title: 'Somme ou produit (Gemini)', goal: 'somme ou produit ?', pages: [
    { t: 'text', k: 'goal', html: 'En calcul littéral, une expression peut être une somme, une différence ou un produit. Tu sauras identifier sa nature en repérant la dernière opération effectuée.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Dans le calcul 4 + 3 × 5, quelle opération effectue-t-on en premier ?', c: ['La multiplication 3 × 5', 'L’addition 4 + 3', 'L’addition 4 + 5', 'Les deux en même temps'], a: 0, e: 'La multiplication est prioritaire sur l’addition : on calcule d’abord 3 × 5 = 15, puis 4 + 15 = 19.' },
      { p: 'Quelle écriture est égale à 4(x + 2) ?', c: ['4 × (x + 2)', '4 + (x + 2)', '4 × x + 2', '4 + x × 2'], a: 0, e: 'Un signe de multiplication est sous-entendu devant une parenthèse : 4(x + 2) signifie 4 × (x + 2).' }] },
    { t: 'text', k: 'discover', html: 'Quelle est la nature de l’expression 3x + 5 ?<br>① On rétablit la multiplication cachée : 3x + 5 = 3 × x + 5.<br>② Par priorité opératoire, on calcule d’abord 3 × x, puis on ajoute 5 en dernier.<br>③ La dernière opération est une addition : 3x + 5 est une <strong>somme</strong> (ses termes sont 3x et 5).<br><table class="tree"><tr><td><strong>+ 5</strong><br><small>dernière opération : addition → somme</small></td></tr><tr><td>│</td></tr><tr><td>3 × x</td></tr></table>' },
    { t: 'steps', title: 'Pas à pas', intro: 'Quelle est la nature de l’expression 4(x + 2) ?', steps: [
      'On rétablit la multiplication cachée : 4(x + 2) = 4 × (x + 2).',
      'Les parenthèses sont prioritaires : on effectue d’abord l’addition x + 2.',
      'On effectue en dernier la multiplication par 4.',
      'La dernière opération est une multiplication : 4(x + 2) est un <strong>produit</strong> (ses facteurs sont 4 et x + 2).'] },
    { t: 'text', k: 'discover', title: 'Et la différence ?', html: 'Quelle est la nature de l’expression 7x − 2 (pour un nombre x positif) ?<br>① On rétablit la multiplication cachée : 7x − 2 = 7 × x − 2.<br>② On calcule d’abord 7 × x, puis on soustrait 2 en dernier.<br>③ La dernière opération est une soustraction : 7x − 2 est une <strong>différence</strong> (ses termes sont 7x et 2).' },
    { t: 'try', spec: { lit: 'gemini' }, stepQ: true, compact: true, label: 'À toi' },
    { t: 'text', k: 'proof', html: 'Statut : <strong>Définition et règle de méthode</strong> (vérifiée sur un exemple numérique).<br>La nature d’une expression littérale est celle de la dernière opération effectuée lorsqu’on la calcule pour une valeur de x.<br>Exemple pour x = 5 :<br>• 2x + 3 = 2 × 5 + 3 = 10 + 3 = 13 : la dernière opération est une addition, donc 2x + 3 est une somme.<br>• 2(x + 3) = 2 × (5 + 3) = 2 × 8 = 16 : la dernière opération est une multiplication, donc 2(x + 3) est un produit.' },
    { t: 'text', k: 'trap', html: 'Ne te fie ni au premier signe lu, ni à la seule présence de parenthèses !<br>Contre-exemple : dans 3(x + 4) + 2, on voit des parenthèses et une multiplication au début, pourtant cette expression n’est pas un produit.<br>Pour x = 5 : 3 × (5 + 4) + 2 = 3 × 9 + 2 = 27 + 2 = 29.<br>La dernière opération est l’addition avec 2 : 3(x + 4) + 2 est une <strong>somme</strong>, pas un produit.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour déterminer la nature d’une expression, on repère la {{a}} opération effectuée selon les {{b}} opératoires.', blanks: { a: 'dernière', b: 'priorités' }, distract: ['première', 'longueurs', 'unités'], ex: 'Ex. : dans 3x + 5 = 3 × x + 5, la multiplication est prioritaire et l’addition vient en dernier.' },
      { text: 'Quand l’opération finale est une addition, l’expression est une {{a}} et ses éléments s’appellent des {{b}}.', blanks: { a: 'somme', b: 'termes' }, distract: ['différence', 'produit', 'facteurs'], ex: 'Ex. : 4x + 7 est une somme dont les termes sont 4x et 7.' },
      { text: 'Quand l’opération finale est une soustraction, l’expression est une {{a}} composée de deux {{b}}.', blanks: { a: 'différence', b: 'termes' }, distract: ['somme', 'produit', 'facteurs'], ex: 'Ex. : 5x − 3 est une différence dont les termes sont 5x et 3.' },
      { text: 'Quand l’opération finale est une multiplication, l’expression est un {{a}} et ses éléments s’appellent des {{b}}.', blanks: { a: 'produit', b: 'facteurs' }, distract: ['somme', 'quotient', 'termes'], ex: 'Ex. : 6(x + 2) est un produit dont les facteurs sont 6 et x + 2.' }] },
    { t: 'cahier', title: 'Bilan : somme, différence, produit', lines: [
      '<strong>Titre :</strong> Reconnaître une somme, une différence ou un produit.',
      '① La nature d’une expression est celle de la [[dernière opération]] effectuée.',
      '② Une [[somme]] (addition finale) ou une [[différence]] (soustraction finale) est formée de [[termes]].',
      '③ Un [[produit]] (multiplication finale) est formé de [[facteurs]].',
      '④ Pour repérer la dernière opération, on rétablit d’abord les [[multiplications cachées]].',
      'Ex. : 3x + 5 est une [[somme]] ; 7x − 2 est une [[différence]] ; 4(x + 2) est un [[produit]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle est la nature de l’expression 5(x + 2) + 3 ?', c: ['Une somme de termes 5(x + 2) et 3', 'Un produit de facteurs 5 et x + 2 + 3', 'Un produit de facteurs 5(x + 2) et 3', 'Une somme de termes 5 et x + 5'], a: 0, e: 'On calcule d’abord le produit 5(x + 2), puis on ajoute 3 en dernier : c’est une somme de termes 5(x + 2) et 3.' },
      { p: 'Quelle est la nature de l’expression 8(x − 1) ?', c: ['Un produit de facteurs 8 et x − 1', 'Une différence de termes 8x et 1', 'Une différence de termes 8 et x − 1', 'Un produit de facteurs 8x et 1'], a: 0, e: 'Les parenthèses imposent de calculer d’abord x − 1, puis de multiplier par 8 en dernier : c’est un produit de facteurs 8 et x − 1.' },
      { p: 'Coche chaque expression littérale qui est un produit :', c: ['6(x + 4)', '3x', '3x + 4', '2(x + 4) − 5'], a: [0, 1], e: 'Les expressions 6(x + 4) et 3x se terminent par une multiplication, alors que 3x + 4 est une somme et 2(x + 4) − 5 est une différence.' }] }
  ] }
];
