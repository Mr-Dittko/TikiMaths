/* ===== 2 · DATA COURS « Les nombres relatifs » : 3e (r16, r17) et fiche mémo (rm). Aucune logique, aucun DOM. Complète 2-course-rel2.js.
   Contenu rédigé par Gemini (docs/contenu/relatifs_lot3_3e.md), corrigé à l'intégration (relatifs_lot3_corrections.md) ; à relire avec Réglages > Relecture. ===== */
CHAPTERS.rel.course.push(
  { id: 'r16', level: '3e', title: 'Carrés, signes et substitution', goal: '(−3)² et −3²', pages: [
    { t: 'text', k: 'goal', html: 'En 3e, on remplace souvent la lettre x par un nombre négatif. Tu sauras placer les <strong>parenthèses</strong> et distinguer (−3)² de −3².' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut (−5) × (−5) ?', c: ['25', '−25', '−10', '10'], a: 0, e: 'Le produit de deux nombres négatifs est positif.' },
      { p: 'Dans 3x + 4, quelle opération est cachée entre 3 et x ?', c: ['Une multiplication', 'Une addition', 'Une soustraction', 'Une division'], a: 0, e: '3x signifie 3 × x.' }] },
    { t: 'text', k: 'discover', title: 'Avec des parenthèses', html: 'Un nombre négatif qui remplace une lettre se met entre <strong>parenthèses</strong>.<br>① Le carré d’un négatif est positif :<br>(−4)² = (−4) × (−4) = 16<br>② Sans parenthèses, le signe est hors du carré :<br>−4² = −(4 × 4) = −16<br>③ Pour x = −2 :<br>3x − 5 = 3 × (−2) − 5 = −11' },
    { t: 'steps', title: 'Pour x = −3', intro: 'On calcule B = x² − 7 et C = −x² + 10.', steps: [
      'B : on remplace x par (−3). B = (−3)² − 7.',
      'Le carré d’abord : (−3)² = 9. Donc B = 9 − 7 = 2.',
      'C : le signe « − » reste devant le carré. C = −(−3)² + 10.',
      '(−3)² = 9, son opposé est −9. Donc C = −9 + 10 = 1.'] },
    { t: 'try', spec: { rel: 'subst' }, stepQ: true, label: 'À toi : remplace x' },
    { t: 'text', k: 'proof', title: 'Deux carrés', html: '<em>Propriété démontrée avec la règle des signes.</em><br>(−a)² = (−a) × (−a)<br>Les deux facteurs sont de même signe, donc (−a)² = a².<br>Mais −a² est l’opposé du carré.<br>(−5)² = 25 et −5² = −25.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas (−a)² et −a², ni x² et 2x !<br>Pour x = −3 : x² = 9, mais 2x = −6.<br>Si tu tapes −3² à la calculatrice, elle affiche −9 : elle calcule l’opposé du carré. Tape les parenthèses.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le carré d’un nombre négatif est un nombre {{a}}.', blanks: { a: 'positif' }, distract: ['négatif', 'impair', 'nul'], ex: 'Ex. : (−6)² = 36.' },
      { text: 'Sans parenthèses, −5² est l’{{a}} du carré de 5.', blanks: { a: 'opposé' }, distract: ['inverse', 'double', 'quotient'], ex: 'Ex. : −5² = −25.' },
      { text: 'Un nombre négatif qui remplace une lettre se met entre {{a}}.', blanks: { a: 'parenthèses' }, distract: ['guillemets', 'virgules', 'barres'], ex: 'Ex. : pour x = −4, x² − 10 = 6.' }] },
    { t: 'cahier', title: 'Bilan : carrés et substitution', lines: [
      '<strong>Titre :</strong> Carrés, signes et substitution.',
      '(−a)² = [[a²]] : ce nombre est positif ou nul.',
      '−a² = [[−(a × a)]] : c’est l’opposé du carré.',
      'Pour remplacer une lettre par un négatif, on met des [[parenthèses]].',
      'Ex. : pour x = −3, x² − 5 = [[4]].',
      'Ex. : pour x = −3, −x² + 5 = [[−4]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut (−7)² ?', c: ['49', '−49', '−14', '14'], a: 0, e: '(−7) × (−7) = 49.' },
      { p: 'Que vaut −6² ?', c: ['−36', '36', '−12', '12'], a: 0, e: 'Le carré porte seulement sur 6.' },
      { p: 'Que vaut 2x − 5 pour x = −4 ?', c: ['−13', '3', '−3', '13'], a: 0, e: '2 × (−4) − 5 = −8 − 5 = −13.' }] }
  ] },

  { id: 'r17', level: '3e', title: 'Calculs combinés sans calculatrice', goal: '⟦−14 + 2|5 − 9⟧', pages: [
    { t: 'text', k: 'goal', html: 'Au brevet, une partie se fait <strong>sans calculatrice</strong>. Tu sauras mener un calcul combiné avec des relatifs, y compris avec une grande barre de fraction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut (−18) ÷ (−3) ?', c: ['6', '−6', '−15', '15'], a: 0, e: 'Deux négatifs donnent un quotient positif.' },
      { p: 'Que vaut 5 − 2 × (−4) ?', c: ['13', '−3', '−12', '3'], a: 0, e: '2 × (−4) = −8, puis 5 − (−8) = 13.' }] },
    { t: 'text', k: 'discover', title: 'La barre de fraction', html: 'Elle joue le rôle de parenthèses cachées.<br>⟦−14 + 2|5 − 9⟧<br>① Numérateur : −14 + 2 = −12<br>② Dénominateur : 5 − 9 = −4<br>③ Quotient : (−12) ÷ (−4) = 3<br>On vérifie le signe avant de valider.' },
    { t: 'steps', title: 'Deux calculs', intro: 'On calcule A = ⟦3 × (−6) + 2|−4 − 4⟧ et B = (−5 + 2) × (−4) − 15.', steps: [
      'A, numérateur : 3 × (−6) + 2 = −18 + 2 = −16.',
      'A, dénominateur : −4 − 4 = −8. Donc A = 2.',
      'B : les parenthèses d’abord, −5 + 2 = −3.',
      'Puis le produit : (−3) × (−4) = 12. Donc B = 12 − 15 = −3.'] },
    { t: 'try', spec: { rel: 'combo' }, stepQ: true, label: 'À toi : calcule' },
    { t: 'text', k: 'proof', title: 'Deux blocs', html: '<em>Convention admise, vérifiée sur un exemple.</em><br>La barre remplace deux paires de parenthèses :<br>⟦−10 + 4|3 − 5⟧ = (−10 + 4) ÷ (3 − 5)<br>(−6) ÷ (−2) = 3' },
    { t: 'text', k: 'trap', html: 'Ne simplifie jamais un terme d’une somme avec le dénominateur !<br>⟦−6 + 2|2⟧ = ⟦−4|2⟧ = −2<br>Le résultat n’est pas −6.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'On calcule à part le {{a}} et le {{b}}, puis on divise.', blanks: { a: 'numérateur', b: 'dénominateur' }, distract: ['facteur', 'produit', 'reste'], ex: 'Ex. : ⟦−8 + 2|−3⟧ = 2.' },
      { text: 'La barre de fraction joue le rôle de {{a}}.', blanks: { a: 'parenthèses' }, distract: ['soustractions', 'puissances', 'opposés'], ex: 'Ex. : ⟦4 − 10|2⟧ = −3.' }] },
    { t: 'cahier', title: 'Bilan : calculs combinés', lines: [
      '<strong>Titre :</strong> Calculs combinés avec des relatifs.',
      'Barre de fraction : le [[numérateur]], puis le [[dénominateur]], puis on [[divise]].',
      'Ordre : [[parenthèses]], carrés, puis × et ÷, puis + et −.',
      'On contrôle le [[signe]] à chaque étape.',
      'Ex. : ⟦−14 + 2|5 − 9⟧ = [[3]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Que vaut ⟦−15 + 3|−4⟧ ?', c: ['3', '−3', '4,5', '−4,5'], a: 0, e: 'Numérateur −12, puis (−12) ÷ (−4) = 3.' },
      { p: 'Que vaut (−3) × (−5) − 4 × 5 ?', c: ['−5', '5', '35', '−35'], a: 0, e: '15 − 20 = −5.' },
      { p: 'Que vaut ⟦4 − 10|−2 + 5⟧ ?', c: ['−2', '2', '−3', '3'], a: 0, e: '(−6) ÷ 3 = −2.' }] }
  ] },

  { id: 'rm', title: 'Fiche mémo', goal: 'Une ligne par leçon', pages: [
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e, partie 1', parts: [
      { lid: 'r1', html: '• 0 est à la fois positif et négatif, mais pas strictement.' },
      { lid: 'r2', html: '• Sur une droite graduée, les négatifs sont à gauche de 0.' },
      { lid: 'r3', html: '• Opposés : leur somme vaut 0. Une distance à 0 est positive.' },
      { lid: 'r4', html: '• Entre deux négatifs, le plus grand est le plus proche de 0.' },
      { lid: 'r5', html: '• Point du plan : (abscisse ; ordonnée), horizontal d’abord.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e, partie 2', parts: [
      { lid: 'r6', html: '• Même signe : on ajoute les distances. Sinon, on les soustrait.' },
      { lid: 'r7', html: '• Soustraire un nombre, c’est ajouter son opposé.' },
      { lid: 'r8', html: '• Deux signes identiques : +. Deux signes contraires : −.' },
      { lid: 'r9', html: '• On regroupe les positifs, puis les négatifs.' },
      { lid: 'r10', html: '• Écart = valeur d’arrivée − valeur de départ.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
      { lid: 'r11', html: '• Produit : même signe, positif ; signes contraires, négatif.' },
      { lid: 'r12', html: '• Nombre impair de facteurs négatifs : produit négatif.' },
      { lid: 'r13', html: '• Quotient (diviseur non nul) : même règle des signes.' },
      { lid: 'r14', html: '• Parenthèses, puis × et ÷, puis + et −.' },
      { lid: 'r15', html: '• La nature d’une expression vient de la dernière opération.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
      { lid: 'r16', html: '• (−3)² = 9 mais −3² = −9 : attention aux parenthèses.' },
      { lid: 'r17', html: '• Fraction : numérateur, puis dénominateur, puis on divise.' }] }
  ] }
);

// Réponse écrite au pavé (+ et −) sur les « À toi » dont la réponse est un nombre (r4, r5, r8 : on choisit ou on écrit un calcul)
for (const l of CHAPTERS.rel.course) if (['r2', 'r3', 'r6', 'r7', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'r15', 'r16', 'r17'].includes(l.id)) for (const p of l.pages) if (p.t === 'try') p.write = true;
