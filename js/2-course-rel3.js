/* ===== 2 · DATA COURS « Les nombres relatifs » : 3e (r16 à r18) et fiche mémo (rm). Aucune logique, aucun DOM. Complète 2-course-rel2.js.
   Contenu rédigé par Gemini, corrigé à l'intégration (relatifs_lot3_corrections.md) ; à relire avec Réglages > Relecture. ===== */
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

  { id: 'r18', level: '3e', title: 'Problèmes de brevet', goal: 'De vrais sujets', dense: true, pages: [
    { t: 'text', k: 'goal', html: 'Voici des questions de <strong>vrais sujets de brevet</strong>. Tu connais déjà tous les outils !<br>Tu sauras suivre un <strong>programme de calcul</strong> qui commence par un nombre négatif.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Calculer −7 + 12 − 5.<br><em>(Brevet, Nouvelle-Calédonie, déc. 2026)</em>', c: ['0', '−10', '10', '−24'], a: 0, e: 'Les termes négatifs font −12, et 12 − 12 = 0.' },
      { p: 'Que vaut (x − 1)(x + 3) pour x = −4 ?<br><em>(D’après Brevet, Amérique du Nord, juin 2026)</em>', c: ['5', '−5', '21', '−35'], a: 0, e: '−4 − 1 = −5 et −4 + 3 = −1. Puis (−5) × (−1) = 5.' }] },
    { t: 'text', k: 'discover', title: 'Ma méthode', html: '① J’écris <strong>une ligne par étape</strong>.<br>② Je reprends toujours le <strong>dernier résultat</strong>.<br>③ Je mets les nombres négatifs entre <strong>parenthèses</strong> après un signe ou sous un carré.<br>④ Je contrôle le <strong>signe</strong> avant de passer à la suite.' },
    { t: 'text', k: 'discover', title: 'Lis l’énoncé', html: 'On choisit un nombre de départ.<br>• D’un côté : on ajoute 2, puis on multiplie par 4.<br>• De l’autre : on multiplie le nombre de départ par 5, puis on soustrait 3.<br>À la fin, on multiplie les deux nombres obtenus.<br>Quel est le résultat quand on choisit −3 ?<br><em>(D’après Brevet, Amérique du Nord, mai 2024)</em>' },
    { t: 'steps', title: 'Deux côtés', intro: 'Nombre de départ : −3. D’un côté : ajouter 2, multiplier par 4. De l’autre : multiplier par 5, soustraire 3.', steps: [
      'Premier côté : −3 + 2 = −1, puis −1 × 4 = <strong>−4</strong>.',
      'Second côté, on repart de −3 : −3 × 5 = −15.',
      'Puis −15 − 3 = <strong>−18</strong>.',
      'On multiplie : (−4) × (−18) = <strong>72</strong>. Deux négatifs : le produit est positif.'] },
    { t: 'try', spec: { rel: 'progLin', o: { exam: true } }, serie: { rel: 'progLin' }, stepQ: true, label: 'À toi : trois étapes' },
    { t: 'try', spec: { rel: 'progSq', o: { exam: true } }, serie: { rel: 'progSq' }, stepQ: true, label: 'À toi : avec un carré' },
    { t: 'try', spec: { rel: 'progSelf', o: { exam: true } }, serie: { rel: 'progSelf' }, stepQ: true, label: 'À toi : le nombre de départ' },
    { t: 'text', k: 'trap', html: '« Soustraire le nombre de départ » : s’il est négatif, il faut des parenthèses !<br>Départ −2, dernier résultat 3 :<br>3 − (−2) = 3 + 2 = 5<br>Écrire 3 − 2 = 1 est faux ici.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'À chaque étape, on repart du dernier {{a}}.', blanks: { a: 'résultat' }, distract: ['signe', 'facteur', 'opposé'], ex: 'Ex. : départ −2, multiplier par −2 : 4. Puis ajouter 4 : 4 + 4 = 8.' },
      { text: 'Pour mettre un nombre négatif au carré, on l’écrit entre {{a}}.', blanks: { a: 'parenthèses' }, distract: ['guillemets', 'virgules', 'barres'], ex: 'Ex. : (−2)² = 4.' },
      { text: 'Soustraire un nombre de départ négatif revient à ajouter son {{a}}.', blanks: { a: 'opposé' }, distract: ['carré', 'double', 'quotient'], ex: 'Ex. : 3 − (−2) = 3 + 2 = 5.' }] },
    { t: 'cahier', title: 'Bilan : problèmes de brevet', lines: [
      '<strong>Titre :</strong> Programmes de calcul au brevet.',
      'J’écris [[une ligne]] par étape.',
      'Je reprends toujours le [[dernier résultat]].',
      'Je mets les nombres négatifs entre [[parenthèses]].',
      'Ex. : départ −2, multiplier par −2, ajouter 4, multiplier par 4.',
      '−2 × (−2) = [[4]] ; 4 + 4 = [[8]] ; 8 × 4 = [[32]]'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'On choisit −3, on multiplie par −2, puis on ajoute 5. Quel est le résultat ?<br><em>(D’après Brevet, Métropole et Antilles-Guyane, juin 2023)</em>', c: ['11', '−1', '1', '−11'], a: 0, e: '−3 × (−2) = 6, puis 6 + 5 = 11.' },
      { p: 'On choisit −3, on multiplie par 3, on ajoute 5, puis on multiplie par 2. Quel est le résultat ?<br><em>(D’après Brevet, Nouvelle-Calédonie, déc. 2026)</em>', c: ['−8', '28', '1', '−4'], a: 0, e: '−3 × 3 = −9, puis −9 + 5 = −4, puis −4 × 2 = −8.' }] }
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
      { lid: 'r8', html: '• Signes qui se suivent : identiques, on ajoute ; contraires, on soustrait.' },
      { lid: 'r9', html: '• On regroupe les positifs, puis les négatifs.' },
      { lid: 'r10', html: '• Écart : on soustrait la valeur de départ à la valeur d’arrivée.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
      { lid: 'r11', html: '• Produit : même signe, positif ; signes contraires, négatif.' },
      { lid: 'r12', html: '• Nombre impair de facteurs négatifs : produit négatif.' },
      { lid: 'r13', html: '• Quotient (diviseur non nul) : même règle des signes.' },
      { lid: 'r14', html: '• Parenthèses, puis multiplications et divisions, puis le reste.' },
      { lid: 'r15', html: '• La nature d’une expression vient de la dernière opération.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
      { lid: 'r16', html: '• (−3)² = 9 mais −3² = −9 : attention aux parenthèses.' },
      { lid: 'r17', html: '• Fraction : numérateur, puis dénominateur, puis on divise.' },
      { lid: 'r18', html: '• Programme de calcul : une ligne par étape, en contrôlant le signe.' }] }
  ] }
);

// Réponse écrite au pavé (+ et −) sur les « À toi » dont la réponse est un nombre (r1, r4 : on choisit ; r5 : on lit un point sur un dessin, donc 4 choix)
for (const l of CHAPTERS.rel.course) if (['r2', 'r3', 'r6', 'r8', 'r7', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14', 'r15', 'r16', 'r17', 'r18'].includes(l.id)) for (const p of l.pages) if (p.t === 'try') p.write = true;
// Espaces insécables dans tous les textes du cours (RelKit.tie), sauf les réponses et les mots à placer
const relTidy = list => Later.tidy(list, relRaw); const relRaw = list => { const T = s => RelKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => on(q, ['p', 'e'])); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
relTidy(CHAPTERS.rel.course);
