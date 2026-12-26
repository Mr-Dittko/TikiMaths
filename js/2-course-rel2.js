/* ===== 2 · DATA COURS « Les nombres relatifs » : 4e (r11 à r15). Aucune logique, aucun DOM. Complète 2-course-rel.js.
   Contenu rédigé par Gemini (docs/contenu/relatifs_lot2_4e.md), corrigé à l'intégration (relatifs_lot2_corrections.md) ; à relire avec Réglages > Relecture. ===== */
CHAPTERS.rel.course.push(
  { id: 'r11', level: '4e', title: 'Multiplier deux nombres relatifs', goal: '(−3) × (−4) = 12', pages: [
    { t: 'text', k: 'goal', html: 'Tu sais additionner et soustraire des nombres relatifs. Tu sauras maintenant calculer leur <strong>produit</strong> grâce à la règle des signes.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut (−5) + (−5) + (−5) ?', c: ['−15', '15', '−8', '−10'], a: 0, e: 'Trois nombres égaux à −5 font −15.' },
      { p: 'Quel est le produit de 2,5 par 4 ?', c: ['10', '8,5', '6,5', '100'], a: 0, e: 'Quatre fois 2,5 vaut 10.' }] },
    { t: 'text', k: 'discover', title: 'Observe la suite', html: 'Quand le second facteur diminue de 1, le produit augmente de 3 :<br>(−3) × 2 = −6<br>(−3) × 1 = −3<br>(−3) × 0 = 0<br>On continue de la même façon :<br>(−3) × (−1) = 3<br>(−3) × (−2) = 6<br>Le produit de deux négatifs est positif ! La démonstration vient plus loin.' },
    { t: 'text', k: 'discover', title: 'La règle des signes', html: 'On trouve le signe, puis on multiplie les distances à zéro.<br>① Même signe : le produit est <strong>positif</strong>.<br>(−3) × (−4) = 12<br>② Signes contraires : le produit est <strong>négatif</strong>.<br>(−3) × (+4) = −12<br>③ Multiplier par −1 donne l’opposé.<br>(−1) × (−4,5) = 4,5' },
    { t: 'steps', title: 'Deux produits', intro: 'On calcule A = (−2,5) × (+4) et B = (−6) × (−0,5).', steps: [
      'A : les facteurs sont de signes contraires, donc le produit est négatif.',
      'On multiplie les distances à zéro : 2,5 × 4 = 10. Donc A = −10.',
      'B : les deux facteurs sont négatifs, donc le produit est positif.',
      'On multiplie les distances à zéro : 6 × 0,5 = 3. Donc B = 3.'] },
    { t: 'try', spec: { rel: 'mult' }, stepQ: true, label: 'À toi : multiplie' },
    { t: 'text', k: 'proof', title: 'Un facteur négatif', html: '<em>Propriété démontrée sur un exemple générique.</em><br>Un produit par 4 est une somme de 4 termes égaux :<br>(−7) × 4 = (−7) + (−7) + (−7) + (−7)<br>Donc (−7) × 4 = −28.' },
    { t: 'text', k: 'proof', title: 'Deux facteurs négatifs', html: '<em>Propriété démontrée sur un exemple générique.</em><br>Avec la distributivité :<br>(−7) × (−4) + (−7) × 4 = (−7) × (−4 + 4)<br>Le second membre vaut 0.<br>Or (−7) × 4 = −28.<br>Donc (−7) × (−4) est l’opposé de −28 : c’est 28.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas l’addition et la multiplication !<br>La somme de deux négatifs est négative :<br>(−4) + (−5) = −9<br>Leur produit est positif :<br>(−4) × (−5) = 20' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le produit de deux nombres non nuls de même signe est {{a}}.', blanks: { a: 'positif' }, distract: ['négatif', 'nul', 'pair'], ex: 'Ex. : (−3) × (−5) = 15.' },
      { text: 'Le produit de deux nombres non nuls de signes contraires est {{a}}.', blanks: { a: 'négatif' }, distract: ['positif', 'nul', 'entier'], ex: 'Ex. : (−2,5) × 4 = −10.' },
      { text: 'Multiplier un nombre par −1 revient à prendre son {{a}}.', blanks: { a: 'opposé' }, distract: ['double', 'quotient', 'carré'], ex: 'Ex. : (−1) × (−7) = 7.' }] },
    { t: 'cahier', title: 'Bilan : multiplier', lines: [
      '<strong>Titre :</strong> Multiplier deux nombres relatifs.',
      '[[Même signe]] : le produit est [[positif]].',
      '[[Signes contraires]] : le produit est [[négatif]].',
      'On multiplie les [[distances à zéro]].',
      'Multiplier par [[−1]] donne l’[[opposé]].',
      'Ex. : (−2,5) × (−4) = [[10]] ; (−3) × 5 = [[−15]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut (−4) × (−7) ?', c: ['28', '−28', '−11', '11'], a: 0, e: 'Deux négatifs : le produit est positif et 4 × 7 = 28.' },
      { p: 'Que vaut (−1,5) × (+6) ?', c: ['−9', '9', '4,5', '−7,5'], a: 0, e: 'Signes contraires : le produit est négatif et 1,5 × 6 = 9.' },
      { p: 'Quels produits sont égaux à −12 ?', c: ['(−3) × 4', '2,4 × (−5)', '(−6) × (−2)', '(−1) × (−12)'], a: [0, 1], e: 'Les deux autres produits valent 12.' }] }
  ] },

  { id: 'r12', level: '4e', title: 'Produit de plusieurs facteurs', goal: '3 signes − : négatif', pages: [
    { t: 'text', k: 'goal', html: 'Avec 3, 4 ou 5 facteurs relatifs, tu sauras trouver le <strong>signe</strong> d’un seul coup, puis calculer astucieusement.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Parmi ces nombres, lequel est pair ?', c: ['4', '3', '5', '7'], a: 0, e: '4 est divisible par 2.' },
      { p: 'Que vaut (−2) × (−5) ?', c: ['10', '−10', '−7', '7'], a: 0, e: 'Deux facteurs négatifs donnent un produit positif.' }] },
    { t: 'text', k: 'discover', title: 'Compter les signes −', html: 'On compte les facteurs strictement négatifs.<br>① Nombre <strong>pair</strong> : le produit est positif.<br>(−2) × (−3) × (+5) = 30<br>② Nombre <strong>impair</strong> : le produit est négatif.<br>(−2) × (−3) × (−5) = −30<br>③ Si un facteur vaut 0, le produit vaut 0.' },
    { t: 'steps', title: 'Quatre facteurs', intro: 'On calcule C = (−2) × (−3,5) × (+4) × (−5).', steps: [
      'Aucun facteur n’est nul. Il y a 3 facteurs strictement négatifs.',
      '3 est impair, donc le produit est négatif.',
      'On regroupe les distances à zéro : 2 × 5 = 10 et 3,5 × 4 = 14.',
      'On multiplie : 10 × 14 = 140. Donc C = −140.'] },
    { t: 'text', k: 'retain', title: '💡 Astuce', html: 'Regroupe les facteurs dans l’ordre qui t’arrange.<br>2 × 5 = 10<br>4 × 2,5 = 10<br>2 × 0,5 = 1<br>4 × 0,25 = 1' },
    { t: 'try', spec: { rel: 'product' }, stepQ: true, label: 'À toi : calcule' },
    { t: 'text', k: 'proof', title: 'Deux par deux', html: '<em>Propriété démontrée sur un exemple générique.</em><br>Chaque paire de facteurs négatifs donne un produit positif.<br>Avec 4 facteurs négatifs, on forme 2 paires : le produit est positif.<br>Avec 3, il reste un facteur négatif seul : le produit est négatif.' },
    { t: 'text', k: 'trap', html: 'Compte les facteurs <strong>négatifs</strong>, pas tous les facteurs !<br>(−2) × 5 × 3 × 4 = −120<br>Il y a 4 facteurs, mais un seul est négatif.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un produit de facteurs non nuls, on compte les facteurs strictement {{a}}.', blanks: { a: 'négatifs' }, distract: ['positifs', 'pairs', 'entiers'], ex: 'Ex. : (−2) × 3 × (−5) a 2 facteurs négatifs.' },
      { text: 'Si leur nombre est {{a}}, le produit est positif.', blanks: { a: 'pair' }, distract: ['impair', 'nul', 'premier'], ex: 'Ex. : (−2) × (−3) × 5 = 30.' },
      { text: 'Si leur nombre est {{a}}, le produit est négatif.', blanks: { a: 'impair' }, distract: ['pair', 'nul', 'entier'], ex: 'Ex. : (−2) × (−3) × (−5) = −30.' }] },
    { t: 'cahier', title: 'Bilan : plusieurs facteurs', lines: [
      '<strong>Titre :</strong> Produit de plusieurs facteurs relatifs.',
      'Si un facteur vaut [[0]], le produit vaut [[0]].',
      'Sinon, on compte les facteurs strictement [[négatifs]].',
      'Nombre [[pair]] : produit [[positif]].',
      'Nombre [[impair]] : produit [[négatif]].',
      'Ex. : (−2) × (−3) × (−5) = [[−30]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel est le signe de (−4) × (+7) × (−2,5) × (+3) ?', c: ['Positif', 'Négatif', 'Le produit est nul', 'On ne peut pas savoir'], a: 0, e: '2 facteurs strictement négatifs : nombre pair.' },
      { p: 'Que vaut (−2) × (−0,5) × (−9) ?', c: ['−9', '9', '−18', '18'], a: 0, e: '3 facteurs négatifs, et 2 × 0,5 × 9 = 9.' },
      { p: 'Que vaut (−12) × (−5) × 0 × (−3) ?', c: ['0', '−180', '180', '−60'], a: 0, e: 'Un facteur vaut 0, donc le produit vaut 0.' }] }
  ] },

  { id: 'r13', level: '4e', title: 'Diviser deux nombres relatifs', goal: '(−20) ÷ 4 = −5', pages: [
    { t: 'text', k: 'goal', html: 'La division suit la même règle des signes que la multiplication. Tu sauras calculer un <strong>quotient</strong>, écrit avec « ÷ » ou avec une barre de fraction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel nombre complète l’égalité (−4) × … = 24 ?', c: ['−6', '6', '−20', '28'], a: 0, e: '(−4) × (−6) = 24.' },
      { p: 'À quelle division correspond la fraction ⟦18|4⟧ ?', c: ['18 ÷ 4', '4 ÷ 18', '18 − 4', '18 × 4'], a: 0, e: 'La barre de fraction représente une division.' }] },
    { t: 'text', k: 'discover', title: 'La règle des signes', html: 'On trouve le signe, puis on divise les distances à zéro.<br>① Même signe : le quotient est <strong>positif</strong>.<br>(−20) ÷ (−4) = 5<br>② Signes contraires : le quotient est <strong>négatif</strong>.<br>(−20) ÷ 4 = −5<br>③ On ne divise jamais par 0.' },
    { t: 'steps', title: 'Deux quotients', intro: 'On calcule A = (−28) ÷ (+7) et B = (−4,5) ÷ (−0,5).', steps: [
      'A : les signes sont contraires, donc le quotient est négatif.',
      'On divise les distances à zéro : 28 ÷ 7 = 4. Donc A = −4.',
      'B : les deux nombres sont négatifs, donc le quotient est positif.',
      'On divise les distances à zéro : 4,5 ÷ 0,5 = 9. Donc B = 9.'] },
    { t: 'try', spec: { rel: 'quotient' }, stepQ: true, label: 'À toi : divise' },
    { t: 'text', k: 'proof', title: 'Pourquoi ?', html: '<em>Propriété démontrée avec la règle du produit.</em><br>Le quotient de a par b (non nul) est le nombre q tel que b × q = a.<br>La règle des signes du produit impose donc le signe de q.<br>(−24) ÷ (−6) = 4, car (−6) × 4 = −24.' },
    { t: 'text', k: 'trap', html: 'Le signe « − » d’une fraction peut se placer devant la barre, au numérateur ou au dénominateur : c’est le même nombre !<br>−⟦12|4⟧ = ⟦−12|4⟧ = ⟦12|−4⟧ = −3<br>Mais avec deux signes « − » :<br>⟦−12|−4⟧ = 3' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le quotient de deux nombres non nuls de même signe est {{a}}.', blanks: { a: 'positif' }, distract: ['négatif', 'nul', 'impair'], ex: 'Ex. : (−18) ÷ (−3) = 6.' },
      { text: 'Le quotient de deux nombres non nuls de signes contraires est {{a}}.', blanks: { a: 'négatif' }, distract: ['positif', 'nul', 'pair'], ex: 'Ex. : 15 ÷ (−2) = −7,5.' },
      { text: 'La division par le nombre {{a}} est impossible.', blanks: { a: '0' }, distract: ['1', '−1', '10'], ex: 'Ex. : dans a ÷ b, le nombre b n’est pas nul.' }] },
    { t: 'cahier', title: 'Bilan : diviser', lines: [
      '<strong>Titre :</strong> Diviser deux nombres relatifs.',
      'Le diviseur est toujours [[non nul]].',
      '[[Même signe]] : le quotient est [[positif]].',
      '[[Signes contraires]] : le quotient est [[négatif]].',
      'On divise les [[distances à zéro]].',
      'Ex. : (−18) ÷ (−4) = [[4,5]] ; 24 ÷ (−6) = [[−4]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut (−36) ÷ (−9) ?', c: ['4', '−4', '−27', '27'], a: 0, e: 'Même signe : le quotient est positif et 36 ÷ 9 = 4.' },
      { p: 'Que vaut (−15) ÷ (+4) ?', c: ['−3,75', '3,75', '−3,5', '−11'], a: 0, e: 'Signes contraires, et 15 ÷ 4 = 3,75.' },
      { p: 'Quels quotients sont égaux à −5 ?', c: ['(−20) ÷ 4', '⟦15|−3⟧', '⟦−25|−5⟧', '(−10) ÷ (−2)'], a: [0, 1], e: 'Les deux autres quotients valent 5.' }] }
  ] },

  { id: 'r14', level: '4e', title: 'Enchaîner les quatre opérations', goal: '10 − 3 × (−4)', pages: [
    { t: 'text', k: 'goal', html: 'Quand un calcul mélange les quatre opérations et des nombres négatifs, l’ordre est décisif. Tu sauras appliquer les <strong>priorités</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Dans 10 − 3 × 2, quelle opération effectue-t-on en premier ?', c: ['La multiplication', 'La soustraction', 'Au choix', 'Aucune des deux'], a: 0, e: 'La multiplication est prioritaire.' },
      { p: 'Que vaut (−3) × (−4) ?', c: ['12', '−12', '−7', '7'], a: 0, e: 'Deux facteurs négatifs donnent un produit positif.' }] },
    { t: 'text', k: 'discover', title: 'Les priorités', html: 'Elles ne changent pas avec les relatifs.<br>① D’abord les calculs entre parenthèses.<br>② Puis les multiplications et les divisions, de gauche à droite.<br>③ Enfin les additions et les soustractions.<br>A = 5 + (−3) × 4<br>A = 5 + (−12) = −7' },
    { t: 'steps', title: 'Deux calculs', intro: 'On calcule B = 10 − 3 × (−4) et C = (−6 + 2) × (−2,5).', steps: [
      'B : la multiplication est prioritaire, 3 × (−4) = −12.',
      'On termine : B = 10 − (−12) = 22.',
      'C : les parenthèses sont prioritaires, −6 + 2 = −4.',
      'On multiplie ensuite : C = (−4) × (−2,5) = 10.'] },
    { t: 'try', spec: { rel: 'priority' }, stepQ: true, label: 'À toi : les priorités' },
    { t: 'text', k: 'proof', title: 'Une convention', html: '<em>Règle admise : c’est une convention.</em><br>On fixe un ordre pour que chacun trouve le même résultat.<br>4 + (−2) × 5 = 4 + (−10) = −6<br>Calculer de gauche à droite donnerait un autre nombre.' },
    { t: 'text', k: 'trap', title: 'Un nombre ou un calcul ?', html: 'Dans 5 + (−3) × 4, il n’y a rien à calculer dans (−3) : c’est un <strong>nombre</strong>. On commence par la multiplication.<br>5 + (−3) × 4 = 5 + (−12) = −7<br>Dans (5 − 3) × 4, il y a un <strong>calcul</strong> : on commence par lui.<br>(5 − 3) × 4 = 2 × 4 = 8' },
    { t: 'text', k: 'trap', html: 'Attention au signe « − » devant une multiplication !<br>8 − 2 × (−5) = 8 − (−10)<br>8 − (−10) = 8 + 10 = 18<br>Le résultat −2 est faux.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'On calcule en premier les expressions entre {{a}}.', blanks: { a: 'parenthèses' }, distract: ['crochets', 'virgules', 'barres'], ex: 'Ex. : (−6 + 2) × 3 = −12.' },
      { text: 'Sans parenthèses, les multiplications et les {{a}} sont prioritaires.', blanks: { a: 'divisions' }, distract: ['opposés', 'comparaisons', 'soustractions'], ex: 'Ex. : 5 + (−12) ÷ 4 = 2.' }] },
    { t: 'cahier', title: 'Bilan : les priorités', lines: [
      '<strong>Titre :</strong> Priorités opératoires avec les relatifs.',
      'On calcule d’abord les [[parenthèses]].',
      'Ensuite les [[multiplications]] et les [[divisions]].',
      'Enfin les [[additions]] et les [[soustractions]].',
      'Ex. : 10 − 3 × (−4) = 10 − (−12) = [[22]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut −4 + 3 × (−5) ?', c: ['−19', '5', '19', '11'], a: 0, e: '3 × (−5) = −15, puis −4 + (−15) = −19.' },
      { p: 'Que vaut 6 − 2 × (−3) ?', c: ['12', '0', '−12', '−24'], a: 0, e: '2 × (−3) = −6, puis 6 − (−6) = 12.' },
      { p: 'Que vaut (−8 + 2) ÷ (−3) ?', c: ['2', '−2', '−10', '10'], a: 0, e: 'Les parenthèses valent −6, puis (−6) ÷ (−3) = 2.' }] }
  ] },

  { id: 'r15', level: '4e', title: 'Vocabulaire et programmes de calcul', goal: 'somme ou produit ?', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras nommer la <strong>nature</strong> d’une expression, puis exécuter et traduire un programme de calcul avec des nombres relatifs.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Comment s’appelle le résultat d’une soustraction ?', c: ['Une différence', 'Une somme', 'Un produit', 'Un quotient'], a: 0, e: 'Le résultat d’une soustraction est une différence.' },
      { p: 'Que vaut (−4 + 7) × (−2) ?', c: ['−6', '6', '−18', '10'], a: 0, e: 'Les parenthèses valent 3, puis 3 × (−2) = −6.' }] },
    { t: 'text', k: 'discover', title: 'La dernière opération', html: 'La nature d’une expression est donnée par la <strong>dernière</strong> opération effectuée.<br>① −4 + 3 × (−2) est une somme.<br>② (−4 + 3) × (−2) est un produit.<br>③ Pour traduire un programme, on met des parenthèses si une addition passe avant une multiplication.' },
    { t: 'steps', title: 'Un programme', intro: 'Programme : choisir −4, ajouter 6, puis multiplier par −3.', steps: [
      'On part du nombre −4.',
      'On ajoute 6 : −4 + 6 = 2.',
      'On multiplie par −3 : 2 × (−3) = −6.',
      'En une expression : (−4 + 6) × (−3). C’est un produit.'] },
    { t: 'try', spec: { rel: 'program' }, stepQ: true, label: 'À toi : exécute' },
    { t: 'try', spec: { rel: 'translate4' }, label: 'À toi : traduis' },
    { t: 'try', spec: { rel: 'nature' }, label: 'À toi : quelle nature ?' },
    { t: 'text', k: 'trap', html: 'Regarde la <strong>dernière</strong> opération, pas la première !<br>Dans (−4 + 7) × (−2), on commence par une addition.<br>La dernière opération est une multiplication : c’est un produit.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'La nature d’une expression est donnée par la {{a}} opération effectuée.', blanks: { a: 'dernière' }, distract: ['première', 'plus grande', 'prioritaire'], ex: 'Ex. : 5 + (−3) × 4 est une somme.' },
      { text: 'Une multiplication donne un {{a}} et une division donne un {{b}}.', blanks: { a: 'produit', b: 'quotient' }, distract: ['terme', 'facteur', 'reste'], ex: 'Ex. : (−4 + 6) × (−3) est un produit.' }] },
    { t: 'cahier', title: 'Bilan : vocabulaire', lines: [
      '<strong>Titre :</strong> Vocabulaire et programmes de calcul.',
      'Addition : [[somme]]. Soustraction : [[différence]].',
      'Multiplication : [[produit]]. Division : [[quotient]].',
      'La nature vient de la [[dernière]] opération.',
      'Dans un programme, des [[parenthèses]] sont nécessaires si l’addition passe avant.',
      'Ex. : (−4 + 6) × (−3) est un [[produit]] égal à [[−6]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle est la nature de l’expression −8 − 3 × (−2) ?', c: ['Une différence', 'Un produit', 'Une somme', 'Un quotient'], a: 0, e: 'On termine par la soustraction.' },
      { p: 'On choisit −3, on ajoute 5, puis on multiplie par −4. Quelle expression traduit ce programme ?', c: ['(−3 + 5) × (−4)', '−3 + 5 × (−4)', '−3 × 5 − 4', '−3 + (5 − 4)'], a: 0, e: 'L’addition passe avant : les parenthèses sont indispensables.' },
      { p: 'On choisit −3, on ajoute 5, puis on multiplie par −4. Quel nombre obtient-on ?', c: ['−8', '−23', '8', '−32'], a: 0, e: '−3 + 5 = 2, puis 2 × (−4) = −8.' }] }
  ] }
);
