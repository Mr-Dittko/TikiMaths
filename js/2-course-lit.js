/* ===== 2 · DATA COURS « CALCUL LITTÉRAL » : 6e (c1), 5e (c2 à c11) et 4e (c12 à c16) et 3e (c17 à c23, c18 facultative ; c23 : brevet). Texte de Gemini corrigé (docs/contenu/calcul_litteral_lot1_corrections.md) ;
   c6 : fusion des versions Claude et Gemini, choisie par l'enseignant. */
// Une leçon au format habituel : objectif, rappel, découverte, pas à pas, deux exercices, (démonstration), piège, texte à trous, bilan, quiz.
// Réponse écrite au clavier de l’app sur les deux « À toi » (c5, c6, c10 : on choisit un jugement ou une nature)
const litWriting = id => (['c5', 'c6', 'c10'].includes(id) ? {} : { write: true });
const LitLesson = (id, level, title, goal, d) => ({ id, level, title, goal, ...(d.optional ? { optional: true } : {}), pages: [
  { t: 'text', k: 'goal', html: d.aim },
  { t: 'quiz', title: 'Rappel', grid: true, qs: d.recall.map(([p, c, e]) => ({ p, c, a: 0, e })) },
  ...(d.draw ? [{ t: 'text', k: 'discover', title: d.draw[0], html: d.draw[1] }] : []),
  { t: 'text', k: 'discover', title: d.see[0], html: d.see[1] },
  ...[d.walk, d.walk2].filter(Boolean).map(w => ({ t: 'steps', title: w[0], intro: w[1], steps: w[2] })),
  { t: 'try', spec: { lit: d.kinds[0] }, grid: true, label: 'À toi', ...litWriting(id) },
  { t: 'try', spec: { lit: d.kinds[1] }, ...litWriting(id), stepQ: true, compact: true, grid: true, label: 'À toi : par étapes' },
  ...(d.proof ? [{ t: 'text', k: 'proof', html: d.proof }] : []),
  { t: 'text', k: 'trap', html: d.trap },
  { t: 'cloze', title: 'Je prépare mon bilan', parts: d.cloze.map(([text, blanks, distract, ex]) => ({ text, blanks, distract, ex })) },
  { t: 'cahier', title: 'Bilan : ' + d.note[0], lines: d.note[1] },
  { t: 'quiz', title: 'Je vérifie', grid: true, qs: d.check.map(([p, c, e, a]) => ({ p, c, a: a || 0, e })) }
] });
// Petits dessins (suites de motifs, rectangles d'aires)
const LitDraw = {
  svg(w, body) { return `<svg viewBox="0 0 ${w} 40" width="100%" style="max-height:64px" role="img" aria-label="Trois étapes du motif" fill="none" stroke="currentColor" stroke-width="2">${body}</svg>`; },
  squares() { let x = 6, o = ''; for (let n = 1; n <= 3; n++) { for (let k = 0; k < n; k++) o += `<rect x="${x + 20 * k}" y="10" width="20" height="20"/>`; x += 20 * n + 26; } return this.svg(184, o); },
  tables() { let x = 8, o = ''; for (let n = 1; n <= 3; n++) { o += `<rect x="${x}" y="13" width="${22 * n}" height="14"/><circle cx="${x - 4}" cy="20" r="3"/><circle cx="${x + 22 * n + 4}" cy="20" r="3"/>`; for (let k = 0; k < n; k++) for (const [dx, y] of [[6, 7], [16, 7], [6, 33], [16, 33]]) o += `<circle cx="${x + 22 * k + dx}" cy="${y}" r="3"/>`; x += 22 * n + 30; } return this.svg(218, o); },
  // Rectangle découpé : largeurs [[nom, taille]], hauteurs [[nom, taille]], aire écrite dans chaque morceau
  area(cols, rows, cells, alt) {
    let o = '', y = 20; const txt = (x, yy, s, b) => `<text x="${x}" y="${yy}" font-size="14" text-anchor="middle" dominant-baseline="middle" fill="currentColor"${b ? ' font-weight="700"' : ''}>${s}</text>`;
    rows.forEach(([rn, h], r) => { let x = 30; o += txt(15, y + h / 2, rn);
      cols.forEach(([cn, w], c) => { if (!r) o += txt(x + w / 2, 10, cn); o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--accent)" fill-opacity="${(r + c) % 2 ? 0.1 : 0.25}" stroke="currentColor" stroke-width="2"/>` + txt(x + w / 2, y + h / 2, cells[r][c], true); x += w; }); y += h; });
    const W = 31 + cols.reduce((s, c) => s + c[1], 0), H = y + 1;
    return `<svg viewBox="0 0 ${W} ${H}" style="display:block;width:100%;max-width:280px;margin:0 auto" role="img" aria-label="${alt}">${o}</svg>`;
  }
};
CHAPTERS.lit.courseIntro = 'Des leçons courtes : une idée par page.';
CHAPTERS.lit.course = [
LitLesson('c1', '6e', 'Suites de motifs évolutifs', 'étape 20 sans tout dessiner', {
  aim: 'Tu sauras repérer la régularité d’une suite de motifs et trouver le nombre d’éléments d’une étape, sans tout dessiner.',
  recall: [['Calcule 3 × 10.', ['30', '13', '33', '300'], 'Trois dizaines font trente.'], ['Calcule 4 × 10 + 2.', ['42', '48', '16', '40'], 'La multiplication d’abord : 40, puis 42.']],
  see: ['Des carrés en allumettes', LitDraw.squares() + 'Étapes 1, 2, 3 : 4, 7, 10 allumettes.<br>① Une allumette reste fixe à gauche.<br>② Chaque étape en ajoute 3.<br>③ Étape 20 : 3 × 20 + 1 = 61.'],
  walk: ['Des tables accolées', LitDraw.tables() + '1, 2, 3 tables : 6, 10, 14 chaises. Et pour 15 tables ?', ['Part fixe : 2 chaises aux deux bouts.', 'Chaque table ajoute 4 chaises.', 'On vérifie sur 3 tables : 4 × 3 + 2 = 14.', 'Pour 15 tables : 4 × 15 + 2 = 62.']],
  kinds: ['m1a', 'm1b'],
  trap: 'Ne multiplie pas l’étape 1 par le numéro de l’étape !<br>Étape 1 : 4 allumettes.<br>Multiplier par 2 donnerait 8.<br>Or l’étape 2 en compte 7 : un côté est partagé.',
  cloze: [['Pour prolonger une suite de motifs, on repère sa {{a}}.', { a: 'régularité' }, ['couleur', 'hauteur', 'moitié'], 'Ex. : 4, 7, 10, on ajoute toujours 3.'],
    ['On décompose le motif en une part {{a}} et une part qui augmente.', { a: 'fixe' }, ['nulle', 'décimale', 'paire'], 'Ex. : dans 3 × 20 + 1, le nombre 1 ne change pas.'],
    ['On vérifie sa règle sur les {{a}} étapes avant d’aller loin.', { a: 'premières' }, ['dernières', 'grandes', 'paires'], 'Ex. : on teste les étapes 1, 2 et 3.']],
  note: ['suites de motifs', ['<strong>Titre :</strong> Suites de motifs évolutifs.', 'Une suite de motifs suit une [[régularité]].', 'On repère la [[part fixe]] et l’[[ajout]] à chaque étape.', 'Sans part fixe : [[ajout]] multiplié par l’étape.', 'Avec part fixe : on ajoute ensuite la part fixe.', 'Ex. : 3, 6, 9. Étape 20 : 3 × 20 = 60.', 'Ex. : 4, 7, 10. Étape 20 : 3 × 20 + 1 = 61.']],
  check: [['Étapes 1, 2, 3 : 5, 9, 13 jetons. Combien à l’étape 4 ?', ['17', '16', '18', '20'], 'On ajoute 4 jetons : 13 + 4 = 17.'],
    ['Règle : étape × 5, puis + 2. Combien à l’étape 10 ?', ['52', '70', '50', '17'], 'On calcule 5 × 10 + 2 = 52.'],
    ['Étapes 1, 2, 3 : 6, 10, 14 cubes. Qu’est-ce qui est vrai ?', ['On ajoute 4', 'Part fixe : 2', 'Étape 10 : 42', 'Étape 10 : 60'], 'On ajoute 4, avec une part fixe de 2 : 4 × 10 + 2 = 42.', [0, 1, 2]]]
}),
LitLesson('c2', '5e', 'Produire une expression littérale', 'choisir x, puis écrire', {
  aim: 'Tu sauras traduire une formule ou un programme de calcul avec une lettre, comme x ou n.',
  recall: [['Quel est le double de 9 ?', ['18', '11', '81', '27'], 'Le double : 2 × 9 = 18.'], ['On choisit 5, on multiplie par 3, puis on ajoute 4. Résultat ?', ['19', '27', '12', '15'], '5 × 3 = 15, puis 15 + 4 = 19.']],
  see: ['Un programme', 'Choisir x, multiplier par 4, ajouter 7.<br>① On part du nombre : x.<br>② On multiplie : 4 × x.<br>③ On ajoute 7 : 4 × x + 7.'],
  walk: ['Avec des parenthèses', 'Choisir n, ajouter 5, puis multiplier par 3.', ['On part du nombre n.', 'On ajoute 5 : n + 5.', 'On multiplie tout le résultat par 3 : il faut des parenthèses.', 'On obtient 3 × (n + 5).']],
  kinds: ['p2a', 'p2b'],
  trap: 'L’ordre du programme compte !<br>Pour x = 4 :<br>(4 + 5) × 3 = 27<br>4 × 3 + 5 = 17<br>Sans parenthèses, la multiplication passe d’abord.',
  cloze: [['Dans une expression littérale, une {{a}} représente un nombre.', { a: 'lettre' }, ['virgule', 'fraction', 'unité'], 'Ex. : 4 × x + 7.'],
    ['Pour un entier n, n + 1 est son {{a}} et n − 1 son {{b}}.', { a: 'successeur', b: 'prédécesseur' }, ['double', 'carré', 'triple'], 'Ex. : autour de 6, on trouve 5 et 7.'],
    ['Si une addition passe avant une multiplication, il faut des {{a}}.', { a: 'parenthèses' }, ['accolades', 'unités', 'virgules'], 'Ex. : 3 × (x + 5).']],
  note: ['produire une expression', ['<strong>Titre :</strong> Produire une expression littérale.', 'Une [[lettre]] représente un nombre variable.', 'Double : 2 × n. Triple : 3 × n. Carré : n × n.', '[[Successeur]] : n + 1. [[Prédécesseur]] : n − 1.', 'Des [[parenthèses]] si une somme passe avant un produit.', 'Ex. : ajouter 5, puis multiplier par 3 : 3 × (x + 5).']],
  check: [['Aire d’un rectangle de côtés L et 4 ?', ['4 × L', '4 + L', '2 × L + 8', 'L × L'], 'Aire : un côté multiplié par l’autre.'],
    ['Prédécesseur de l’entier n ?', ['n − 1', 'n + 1', 'n − 2', '2 × n'], 'C’est l’entier juste avant n.'],
    ['Choisir x, soustraire 3, puis multiplier par 5 :', ['5 × (x − 3)', '3 × (x − 5)', '5 × x − 3', 'x − 3 × 5'], 'La soustraction passe avant grâce aux parenthèses.']]
}),
LitLesson('c3', '5e', 'Simplifier une écriture littérale', 'x² et x³', {
  aim: 'Tu sauras supprimer le signe de multiplication quand c’est permis, et utiliser x² et x³.',
  recall: [['Calcule 1 × 7.', ['7', '1', '8', '17'], 'Multiplier par 1 ne change rien.'], ['Calcule 5 × 5.', ['25', '10', '55', '15'], 'Le carré de 5 vaut 25.']],
  see: ['Alléger', 'Écrire plus simplement a × 5 + 1 × b.<br>① Le nombre se place devant : 5a.<br>② 1 × b s’écrit b.<br>③ Le signe plus reste : 5a + b.'],
  walk: ['Parenthèse et carré', 'Simplifie 3 × (x + 2) + y × y.', ['Devant la parenthèse, on supprime le signe de multiplication : 3(x + 2).', 'y × y s’écrit y².', 'Le signe plus reste.', 'On obtient 3(x + 2) + y².']],
  kinds: ['s3a', 's3b'],
  trap: 'Ne confonds pas x² et 2x !<br>Pour x = 5 :<br>x² = 25<br>2x = 10<br>Entre deux nombres, on garde le signe : 2 × 3 n’est pas 23.',
  cloze: [['On peut supprimer le signe de multiplication devant une {{a}}.', { a: 'lettre' }, ['virgule', 'somme', 'division'], 'Ex. : 5 × a s’écrit 5a.'],
    ['x × x s’écrit {{a}} et x × x × x s’écrit {{b}}.', { a: 'x²', b: 'x³' }, ['2x', '3x', 'x + 2'], 'Ex. : pour x = 3, on trouve 9 puis 27.'],
    ['Dans un produit, le {{a}} s’écrit avant la lettre.', { a: 'nombre' }, ['signe', 'carré', 'reste'], 'Ex. : a × 7 s’écrit 7a.']],
  note: ['écriture simplifiée', ['<strong>Titre :</strong> Simplifier une écriture littérale.', 'On supprime le signe de multiplication devant une [[lettre]] ou une [[parenthèse]].', 'Le [[nombre]] s’écrit devant : a × 4 = 4a.', '1 × x = x et 0 × x = 0.', 'x × x = [[x²]] et x × x × x = [[x³]].', 'Entre deux nombres, on garde ce signe : 2 × 5 = 10.']],
  check: [['Écriture simplifiée de c × c × c ?', ['c³', 'c²', '3c', 'c + 3'], 'Trois facteurs égaux à c : c³.'],
    ['Écriture simplifiée de x × 6 + 1 × y ?', ['6x + y', 'x + 6y', '6xy', '6x + 6y'], '6 se place devant x, et 1 × y s’écrit y.'],
    ['Quelles égalités sont vraies pour tout x ?', ['x × 4 = 4x', 'x × x = x²', '0 × x = 0', 'x + x = x²'], 'x + x vaut 2x, pas x².', [0, 1, 2]]]
}),
LitLesson('c4', '5e', 'Calculer par substitution', 'remplacer x par un nombre', {
  aim: 'Substituer, c’est remplacer la lettre par un nombre. Tu sauras calculer la valeur d’une expression.',
  recall: [['Calcule 6².', ['36', '12', '18', '62'], '6² = 6 × 6 = 36.'], ['Calcule 2 + 3 × 4.', ['14', '20', '24', '9'], 'La multiplication d’abord.']],
  see: ['Remplacer x', 'A = 5x + 3 pour x = 4.<br>① Le signe caché : 5 × x + 3.<br>② On remplace : 5 × 4 + 3.<br>③ On calcule : A = 23.'],
  walk: ['Avec un carré', 'B = 2x² + 5 pour x = 3.', ['On écrit B = 2 × x² + 5.', 'On remplace : B = 2 × 3² + 5.', 'Le carré d’abord : 3² = 9, puis 2 × 9 = 18.', 'On ajoute 5 : B = 23.']],
  kinds: ['v4a', 'v4b'],
  trap: 'Ne colle pas les chiffres !<br>Pour x = 4, 5x vaut 20, pas 54.<br>Dans 3x², seul x est au carré.<br>Pour x = 2 : 3 × 4 = 12, pas 36.',
  cloze: [['Avant de remplacer, on rétablit les signes {{a}} cachés.', { a: '×' }, ['+', '−', '='], 'Ex. : 7x + 2 cache un produit.'],
    ['Dans 3x², le {{a}} porte seulement sur x.', { a: 'carré' }, ['double', 'triple', 'quotient'], 'Ex. : pour x = 5, on calcule 3 × 25.']],
  note: ['substitution', ['<strong>Titre :</strong> Calculer par substitution.', '[[Substituer]] : remplacer la lettre par un nombre.', 'On rétablit les signes [[×]] cachés.', 'Parenthèses, puissances, × et ÷, puis + et −.', 'Dans ax², on calcule d’abord [[x²]].', 'Ex. : pour x = 3, 5x + 2 = 17.', 'Ex. : pour x = 3, 2x² + 5 = 23.']],
  check: [['Valeur de 4x − 5 pour x = 3 ?', ['7', '38', '2', '12'], '4 × 3 − 5 = 7.'], ['Valeur de 5x² pour x = 2 ?', ['20', '100', '10', '25'], '2² = 4, puis 5 × 4 = 20.'],
    ['Valeur de 3x + 4y pour x = 2 et y = 1,5 ?', ['12', '11,5', '13,5', '10'], '6 + 6 = 12.']]
}),
LitLesson('c5', '5e', 'Tester une égalité', 'gauche, droite : vraie ?', {
  aim: 'Une égalité a un membre de gauche et un membre de droite. Tu sauras tester si elle est vraie pour un nombre.',
  recall: [['Valeur de 3x + 2 pour x = 4 ?', ['14', '18', '36', '9'], '3 × 4 + 2 = 14.'], ['Valeur de 2(x + 3) pour x = 4 ?', ['14', '11', '26', '9'], '2 × 7 = 14.']],
  see: ['Deux calculs séparés', '3x + 2 = 2x + 7, pour x = 5.<br>① À gauche : 3 × 5 + 2 = 17.<br>② À droite : 2 × 5 + 7 = 17.<br>③ Même valeur : l’égalité est <strong>vraie</strong>.'],
  walk: ['Une égalité fausse', '4x − 1 = 2x + 9, pour x = 3.', ['À gauche : 4 × 3 − 1 = 11.', 'À droite : 2 × 3 + 9 = 15.', 'On compare : 11 ≠ 15.', 'L’égalité est <strong>fausse</strong> pour x = 3.']],
  kinds: ['t5a', 't5b'],
  trap: 'N’écris pas = avant d’avoir calculé !<br>4 × 3 − 1 = 2 × 3 + 9 serait faux.<br>Calcule à gauche, puis à droite.<br>Compare à la fin.',
  cloze: [['Pour tester une égalité, on calcule chaque {{a}} séparément.', { a: 'membre' }, ['produit', 'facteur', 'carré'], 'Ex. : d’abord à gauche, puis à droite.'],
    ['Si les deux valeurs sont égales, l’égalité est {{a}} pour ce nombre.', { a: 'vraie' }, ['fausse', 'nulle', 'impaire'], 'Ex. : 17 et 17.']],
  note: ['tester une égalité', ['<strong>Titre :</strong> Tester une égalité.', 'Elle a un [[membre de gauche]] et un [[membre de droite]].', 'On calcule chaque membre [[séparément]].', 'Valeurs égales : l’égalité est [[vraie]].', 'Valeurs différentes : elle est [[fausse]].', 'Ex. : 3x + 2 = 2x + 7 est vraie pour x = 5.', 'Ex. : 4x − 1 = 2x + 9 est fausse pour x = 3.']],
  check: [['5x − 3 = 3x + 5, pour x = 4 :', ['Vraie : 17 et 17', 'Vraie : 20 et 20', 'Fausse : 17 et 15', 'Fausse : 12 et 17'], '5 × 4 − 3 = 17 et 3 × 4 + 5 = 17.'],
    ['x² = 3x, pour x = 2 :', ['Fausse : 4 et 6', 'Fausse : 4 et 5', 'Vraie : 6 et 6', 'Vraie : 4 et 4'], '2² = 4 et 3 × 2 = 6.']]
}),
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
  ] },
LitLesson('c7', '5e', 'Réduire une expression', 'ax + bx', {
  aim: 'Réduire, c’est écrire avec le moins de termes possible. Tu sauras regrouper les termes en x.',
  recall: [['Écriture simplifiée de 1 × x ?', ['x', '1', 'x²', '1 + x'], 'Multiplier par 1 ne change rien.'], ['Calcule 5,2 + 3,4.', ['8,6', '8,8', '7,6', '9,6'], 'Unités avec unités, dixièmes avec dixièmes.']],
  see: ['Regrouper les x', 'A = 3x + 5x<br>① Trois fois x, puis cinq fois x.<br>② Cela fait huit fois x.<br>③ A = 8x.'],
  walk: ['Avec des nombres seuls', 'B = 4x + 7 + 2x + 3', ['On regroupe : 4x + 2x + 7 + 3.', 'Les termes en x : 4x + 2x = 6x.', 'Les nombres seuls : 7 + 3 = 10.', 'B = 6x + 10, et on s’arrête là.']],
  kinds: ['r7a', 'r7b'],
  proof: 'Statut : <strong>admise</strong>, expliquée sur un exemple.<br>3x + 5x : 3 fois x et 5 fois x, donc 8 fois x.<br>On vérifie pour x = 2 : 6 + 10 = 16 et 8 × 2 = 16.<br>De même : ax + bx = (a + b)x.',
  trap: 'On n’ajoute pas un terme en x et un nombre seul !<br>Pour x = 2 :<br>3x + 5 = 11<br>8x = 16<br>Et 3x + 2x = 5x, pas 5x².',
  cloze: [['Pour réduire ax + bx, on {{a}} a et b, puis on garde x.', { a: 'additionne' }, ['multiplie', 'divise', 'supprime'], 'Ex. : 4x + 3x = 7x.'],
    ['Le terme x seul s’écrit aussi {{a}}.', { a: '1x' }, ['0x', 'x²', '2x'], 'Ex. : 5x + x = 6x.']],
  note: ['réduire', ['<strong>Titre :</strong> Réduire une expression.', '[[Réduire]] : regrouper les termes de même famille.', 'Somme : ax + bx = [[(a + b)x]].', 'Différence : ax − bx = [[(a − b)x]].', 'Les nombres seuls se regroupent à part.', 'Ex. : 4x + 7 + 2x + 3 = 6x + 10.', 'Ex. : 5,4x − 2,1x = 3,3x.']],
  check: [['Forme réduite de 6x + x ?', ['7x', '6x', '6x²', '7x²'], 'x vaut 1x : on obtient 7x.'], ['Forme réduite de 5,4x − 2,1x ?', ['3,3x', '7,5x', '3,3', '3,3x²'], '5,4 − 2,1 = 3,3.'],
    ['Forme réduite de 4x + 5 + 3x + 2 ?', ['7x + 7', '9x + 5', '14x', '7x² + 7'], '4x + 3x = 7x et 5 + 2 = 7.']]
}),
LitLesson('c8', '5e', 'Développer k(a ± b)', '3(x + 5) = ?', {
  aim: 'Développer, c’est transformer un produit en somme ou en différence. Tu sauras distribuer un facteur.',
  recall: [['Calcule 4 × 3x.', ['12x', '7x', '12x²', '43x'], '4 × 3 = 12.'], ['Nature de 4(x + 3) ?', ['Un produit', 'Une somme', 'Une différence', 'Un quotient'], 'On multiplie par 4 en dernier.']],
  draw: ['Un rectangle coupé en deux', LitDraw.area([['x', 130], ['5', 80]], [['3', 60]], [['3 × x', '3 × 5']], 'Rectangle de hauteur 3, coupé en deux morceaux de largeurs x et 5') + 'Le grand rectangle a pour côtés 3 et x + 5.<br>Son aire : 3 × (x + 5).<br>Les deux morceaux : 3 × x et 3 × 5.<br>Donc 3(x + 5) = 3x + 15.'],
  see: ['Distribuer', 'A = 3(x + 5)<br>① 3 multiplie x : 3x.<br>② 3 multiplie 5 : 15.<br>③ A = 3x + 15.'],
  walk: ['Avec une différence', 'B = 4(2x − 3)', ['Le facteur devant la parenthèse est 4.', '4 × 2x = 8x.', 'Le signe moins reste, et 4 × 3 = 12.', 'B = 8x − 12.']],
  kinds: ['d8a', 'd8b'],
  proof: 'Statut : <strong>justifiée par les aires</strong>.<br>' + LitDraw.area([['a', 130], ['b', 80]], [['k', 60]], [['ka', 'kb']], 'Rectangle de hauteur k, coupé en deux morceaux de largeurs a et b') + 'Aire du grand rectangle : k(a + b).<br>Aire des deux morceaux : ka + kb.<br>Donc k(a + b) = ka + kb.',
  trap: 'N’oublie pas le <strong>second</strong> terme !<br>5(x + 3) = 5x + 15, pas 5x + 3.<br>Pour x = 2 :<br>5 × (2 + 3) = 25<br>5 × 2 + 3 = 13',
  cloze: [['Développer, c’est transformer un {{a}} en une {{b}} ou une différence.', { a: 'produit', b: 'somme' }, ['quotient', 'carré', 'nombre'], 'Ex. : 3(x + 4) = 3x + 12.'],
    ['Pour développer k(a + b), on distribue k sur {{a}} terme.', { a: 'chaque' }, ['le premier', 'le second', 'un seul'], 'Ex. : 4(2x − 3) = 8x − 12.']],
  note: ['développer', ['<strong>Titre :</strong> Développer une expression.', '[[Développer]] : passer d’un [[produit]] à une [[somme]] ou une différence.', 'k(a + b) = [[ka + kb]].', 'k(a − b) = [[ka − kb]].', 'On multiplie [[chaque terme]] par k.', 'Ex. : 3(x + 5) = 3x + 15.', 'Ex. : 4(2x − 3) = 8x − 12.']],
  check: [['Développe 6(x + 4).', ['6x + 24', '6x + 4', '6x + 10', '30x'], '6 × x + 6 × 4.'], ['Développe 5(3x − 2).', ['15x − 10', '15x − 2', '15x + 10', '8x − 7'], '5 × 3x − 5 × 2.'],
    ['Quelles expressions sont égales à 2(4x + 3) ?', ['8x + 6', '4x + 3 + 4x + 3', '8x + 3', '14x'], 'C’est deux fois 4x + 3.', [0, 1]]]
}),
LitLesson('c9', '5e', 'Factoriser ka ± kb', 'le facteur commun', {
  aim: 'Factoriser, c’est transformer une somme en produit. Tu sauras repérer un facteur commun.',
  recall: [['Quel nombre divise 12 et 18 ?', ['6', '4', '9', '8'], '12 = 6 × 2 et 18 = 6 × 3.'], ['Développe 5(2x + 3).', ['10x + 15', '10x + 3', '7x + 8', '25x'], 'On distribue 5.']],
  see: ['Le facteur commun', 'A = 6x + 15<br>① 3 divise 6 et 15.<br>② A = <strong>3</strong> × 2x + <strong>3</strong> × 5<br>③ A = <strong>3</strong>(2x + 5)'],
  walk: ['Le 1 caché', 'B = 5x + 5', ['Le facteur commun est 5.', 'On écrit 5 × x + 5 × 1.', 'On met 5 en facteur : B = 5(x + 1).', 'On vérifie : 5(x + 1) = 5x + 5.']],
  kinds: ['f9a', 'f9b'],
  proof: 'Statut : <strong>démontrée</strong> (distributivité lue à l’envers).<br>k(a + b) = ka + kb<br>Donc ka + kb = k(a + b).<br>On vérifie en développant.',
  trap: 'Dans 5x + 5, n’oublie pas le 1 !<br>5x + 5 = 5(x + 1)<br>Écrire 5x + 5 = 5x est faux : il manque 5.',
  cloze: [['Factoriser, c’est transformer une somme ou une différence en un {{a}}.', { a: 'produit' }, ['quotient', 'carré', 'terme'], 'Ex. : 6x + 15 = 3(2x + 5).'],
    ['Pour factoriser 7x + 7, on écrit 7 = 7 × {{a}}.', { a: '1' }, ['0', '7', 'x'], 'Ex. : 5x + 5 = 5(x + 1).']],
  note: ['factoriser', ['<strong>Titre :</strong> Factoriser une expression.', '[[Factoriser]] : passer d’une somme à un [[produit]].', 'ka + kb = [[k(a + b)]].', 'ka − kb = [[k(a − b)]].', 'kx + k = [[k(x + 1)]].', 'Ex. : 8x + 12 = 4(2x + 3).', 'Ex. : 9x − 9 = 9(x − 1).']],
  check: [['Factorise 8x + 12 par 4.', ['4(2x + 3)', '4(2x + 12)', '4(8x + 3)', '20x'], '4 × 2x + 4 × 3.'], ['Factorise 9x − 9.', ['9(x − 1)', '9(x − 9)', '9(x + 1)', '9x'], '9 × x − 9 × 1.']]
}),
LitLesson('c10', '5e', 'Réfuter avec un contre-exemple', 'une valeur suffit', {
  aim: 'Un seul contre-exemple prouve qu’une affirmation générale est fausse. Tu sauras en trouver un.',
  recall: [['Pour x = 2, que vaut 7x ?', ['14', '9', '72', '10'], '7 × 2 = 14.'], ['Pour x = 2, que vaut 4 + 3x ?', ['10', '14', '9', '24'], '4 + 3 × 2 = 10.']],
  see: ['L’affirmation de Léo', '« Pour tout x, 4 + 3x = 7x. »<br>① On teste x = 2.<br>② À gauche : 10. À droite : 14.<br>③ C’est un <strong>contre-exemple</strong> : l’affirmation est fausse.'],
  walk: ['L’affirmation de Maya', '« Pour tout x, x² = 2x. »', ['Pour x = 0 et x = 2, les deux membres sont égaux. Cela ne prouve rien !', 'On essaie x = 3.', 'À gauche : 9. À droite : 6.', 'x = 3 est un contre-exemple.']],
  kinds: ['k10a', 'k10b'],
  trap: 'Un exemple vrai ne prouve rien !<br>4 + 3x = 7x est vraie pour x = 1.<br>Pour x = 2, elle est fausse.<br>Un contre-exemple suffit.',
  cloze: [['Un seul {{a}} suffit pour prouver qu’une affirmation est fausse.', { a: 'contre-exemple' }, ['facteur', 'multiple', 'carré'], 'Ex. : x = 3 pour x² = 2x.'],
    ['Deux exemples vrais ne {{a}} pas qu’une égalité est toujours vraie.', { a: 'prouvent' }, ['réfutent', 'calculent', 'réduisent'], 'Ex. : x = 0 et x = 2 pour x² = 2x.']],
  note: ['contre-exemple', ['<strong>Titre :</strong> Réfuter avec un contre-exemple.', 'Un [[contre-exemple]] rend l’affirmation [[fausse]].', 'Un seul suffit pour [[réfuter]].', 'Des exemples vrais ne suffisent pas pour [[prouver]].', 'On calcule les deux membres séparément.', 'Ex. : pour x = 3, x² = 9 et 2x = 6.']],
  check: [['Contre-exemple à « n² + 1 est impair » ?', ['n = 1', 'n = 0', 'n = 2', 'n = 4'], '1² + 1 = 2, qui est pair.'],
    ['Test de 2(x + 3) = 2x + 3 pour x = 5 :', ['Fausse : 16 et 13', 'Fausse : 16 et 10', 'Vraie : 16 et 16', 'Vraie : 13 et 13'], 'À gauche 2 × 8, à droite 10 + 3.']]
}),
LitLesson('c11', '5e', 'Démontrer une propriété générale', 'avec une lettre', {
  aim: 'Des exemples ne suffisent pas. Tu sauras prouver une propriété pour tous les nombres avec une lettre.',
  recall: [['Quel entier suit l’entier n ?', ['n + 1', '2n', 'n − 1', 'n + 2'], 'C’est son successeur.'], ['Forme factorisée de 3n + 3 ?', ['3(n + 1)', '3(n + 3)', '3n', '6n'], '3 × n + 3 × 1.']],
  see: ['Trois entiers consécutifs', 'Leur somme est un multiple de 3.<br>① On les note n, n + 1 et n + 2.<br>② Somme : 3n + 3.<br>③ 3n + 3 = 3(n + 1) : multiple de 3.'],
  walk: ['Un programme de calcul', 'Choisir x, ajouter 2, multiplier par 3, enlever 6.', ['On écrit 3(x + 2) − 6.', 'On développe : 3(x + 2) = 3x + 6.', 'On réduit : 3x + 6 − 6 = 3x.', 'On obtient toujours le triple de x.']],
  kinds: ['g11a', 'g11b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>Deux entiers consécutifs : n et n + 1.<br>Leur somme : n + (n + 1) = 2n + 1.<br>Elle est donc toujours impaire.',
  trap: 'Vérifier n’est pas démontrer !<br>1 + 2 + 3 = 6<br>4 + 5 + 6 = 15<br>Cela ne prouve rien pour les autres nombres.<br>Il faut une lettre.',
  cloze: [['Pour démontrer, on remplace un nombre quelconque par une {{a}}.', { a: 'lettre' }, ['fraction', 'constante', 'virgule'], 'Ex. : n, n + 1, n + 2.'],
    ['Pour prouver qu’on a un multiple de 3, on {{a}} par 3.', { a: 'factorise' }, ['divise', 'soustrait', 'réduit'], 'Ex. : 3n + 6 = 3(n + 2).']],
  note: ['démontrer', ['<strong>Titre :</strong> Démontrer une propriété générale.', 'Des exemples ne suffisent pas : on utilise une [[lettre]].', 'Pair : [[2n]]. Impair : [[2n + 1]].', 'On [[développe]] et on [[réduit]] un programme.', 'On [[factorise]] par k pour montrer un multiple de k.', 'Ex. : 3n + 3 = 3(n + 1), multiple de 3.']],
  check: [['Comment écrit-on un entier pair ?', ['2n', '2n + 1', 'n + 2', 'n²'], 'C’est un multiple de 2.'], ['5(x + 4) − 20 vaut toujours :', ['5x', '5x + 4', '20', 'x'], '5x + 20 − 20 = 5x.']]
}),
LitLesson('c12', '4e', 'Réduire avec x² et des relatifs', 'par familles', {
  aim: 'Tu sauras réduire une somme ou une différence avec des nombres relatifs et des termes en x².<br>Tu sauras aussi calculer un produit comme 3x × 2x.',
  recall: [['Calcule −5 + 2.', ['−3', '−7', '3', '7'], 'On soustrait les distances à zéro et on garde le signe du nombre le plus éloigné de zéro.'], ['Réduis 4x + 3x.', ['7x', '7x²', '12x', 'x'], 'On additionne 4 et 3 : on obtient 7x.']],
  see: ['Trier par familles', '2x² − 5x + 3x² + 2x<br><strong>Chaque terme se prend avec le signe placé devant lui.</strong><br>① +2x² + 3x² = +5x² (famille des x²)<br>② −5x + 2x = −3x (famille des x)<br>③ Résultat : 5x² − 3x'],
  walk: ['Un produit', '−3x × 2x', ['On rétablit les signes : −3 × x × 2 × x.', 'On multiplie les nombres : −3 × 2 = −6.', 'On multiplie les lettres : x × x = x².', 'Résultat : −6x².']],
  kinds: ['w12a', 'w12b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>Dans un produit, on peut changer l’ordre des facteurs.<br>3x × 2x = 3 × x × 2 × x<br>= (3 × 2) × (x × x)<br>= 6x²',
  trap: 'On ne réunit pas un terme en x² et un terme en x !<br>Pour x = 3 :<br>2x² + 3x = 27<br>5x² = 45',
  cloze: [['Pour réduire, on regroupe les termes de la même {{a}}.', { a: 'famille' }, ['longueur', 'fraction', 'parenthèse'], 'Ex. : 2x² + 3x² = 5x².'],
    ['Un terme qu’on déplace garde le {{a}} placé devant lui.', { a: 'signe' }, ['carré', 'produit', 'quotient'], 'Ex. : 4x − 7 − 2x = 4x − 2x − 7.'],
    ['Dans un produit, on multiplie les nombres entre eux et les {{a}} entre elles.', { a: 'lettres' }, ['sommes', 'différences', 'unités'], 'Ex. : 3x × 2x = 6x².']],
  note: ['réduire avec x²', ['<strong>Titre :</strong> Réduire avec des relatifs et x².', 'Trois familles : termes en [[x²]], en [[x]], nombres seuls.', 'On réduit chaque [[famille]] à part.', 'Chaque terme garde son [[signe]].', 'Produit : nombres ensemble, lettres ensemble.', 'Ex. : 2x² − 5x + 3x² + 2x = 5x² − 3x.', 'Ex. : −3x × 2x = −6x².']],
  check: [['Calcule 4x × (−2x).', ['−8x²', '−8x', '2x²', '8x²'], '4 × (−2) = −8 et x × x = x².'], ['Réduis −3x² + 5x + x² − 2x.', ['−2x² + 3x', '−3x² + 3x', '−2x² + 7x', 'x²'], '−3x² + x² = −2x² et 5x − 2x = 3x.'],
    ['Quelles expressions sont égales à 6x² ?', ['3x × 2x', '8x² − 2x²', '3x + 3x', '(−2x) × (−3x)'], '3x + 3x vaut 6x, pas 6x².', [0, 1, 3]]]
}),
LitLesson('c13', '4e', 'Supprimer des parenthèses', 'signe plus, signe moins', {
  aim: 'Tu sauras supprimer des parenthèses précédées d’un signe plus ou d’un signe moins, puis réduire.',
  recall: [['Quel est l’opposé de −7 ?', ['7', '−7', '0', '1'], 'Deux opposés ont des signes contraires et la même distance à zéro.'], ['Calcule 5 − (−3).', ['8', '2', '−2', '−8'], 'Soustraire, c’est ajouter l’opposé : 5 + 3 = 8.']],
  see: ['Après un signe plus', '4x + (2x − 5)<br>① Un signe plus précède les parenthèses.<br>② On les enlève sans changer les signes : 4x + 2x − 5.<br>③ On réduit : 6x − 5.'],
  walk: ['Après un signe moins', '7x − (3x − 4)', ['Un signe moins précède les parenthèses.', 'On prend l’opposé de chaque terme : −3x et +4.', 'Sans parenthèses : 7x − 3x + 4.', 'On réduit : 4x + 4.']],
  kinds: ['w13a', 'w13b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>Soustraire, c’est ajouter l’opposé.<br>Opposé de a − b : −1 × (a − b).<br>On distribue : −a + b.<br>Donc −(a − b) = −a + b.',
  trap: 'Après un signe moins, <strong>tous</strong> les signes changent !<br>Pour x = 3 :<br>5x − (2x − 3) = 12<br>5x − 2x − 3 = 6',
  cloze: [['Après un signe plus, on enlève les parenthèses en {{a}} les signes.', { a: 'gardant' }, ['changeant', 'doublant', 'multipliant'], 'Ex. : 4x + (2x − 5) = 4x + 2x − 5.'],
    ['Après un signe moins, on prend l’{{a}} de chaque terme.', { a: 'opposé' }, ['double', 'carré', 'quotient'], 'Ex. : −(3x − 4) = −3x + 4.']],
  note: ['supprimer des parenthèses', ['<strong>Titre :</strong> Supprimer des parenthèses.', 'Après un signe plus : on [[garde]] les signes.', 'Après un signe moins : on prend l’[[opposé]] de chaque terme.', 'Ensuite, on [[réduit]].', 'Ex. : 4x + (2x − 5) = 6x − 5.', 'Ex. : 7x − (3x − 4) = 4x + 4.']],
  check: [['Supprime les parenthèses : −(4x − 7).', ['−4x + 7', '−4x − 7', '4x − 7', '−4x + 1'], 'Chaque terme change de signe.'], ['Réduis 8x − (5x + 2).', ['3x − 2', '3x + 2', '13x − 2', '3x − 10'], '8x − 5x − 2 = 3x − 2.'],
    ['Réduis 2x + (3x − 4).', ['5x − 4', '5x + 4', '−x − 4', '6x − 4'], 'Le signe plus garde les signes.']]
}),
LitLesson('c14', '4e', 'Développer : facteur négatif ou en x', '−3(2x − 5)', {
  aim: 'Tu sauras développer un produit quand le facteur devant la parenthèse est négatif ou contient la lettre x.',
  recall: [['Calcule (−3) × (−5).', ['15', '−15', '−8', '8'], 'Le produit de deux nombres négatifs est positif.'], ['Développe 4(2x + 3).', ['8x + 12', '8x + 3', '6x + 7', '20x'], 'On multiplie 2x et 3 par 4.']],
  see: ['Facteur négatif', '−3(2x − 5)<br>① −3 × 2x = −6x<br>② (−3) × (−5) = +15<br>③ Résultat : −6x + 15'],
  walk: ['Facteur en x', '2x(3x + 4)', ['Le facteur devant la parenthèse est 2x.', 'Premier produit : 2x × 3x = 6x².', 'Second produit : 2x × 4 = 8x.', 'Résultat : 6x² + 8x.']],
  kinds: ['w14a', 'w14b'],
  proof: 'Statut : <strong>règle admise</strong>, vérifiée sur un exemple.<br>k(a + b) = ka + kb<br>k(a − b) = ka − kb<br>Pour x = 3 : −3(2x − 5) = −3<br>et −6x + 15 = −3.',
  trap: 'Applique la règle des signes à <strong>chaque</strong> terme !<br>Pour x = 3 :<br>−2(3x − 4) = −10<br>−6x − 8 = −26<br>Le bon résultat est −6x + 8.',
  cloze: [['Développer, c’est transformer un {{a}} en une somme ou une différence.', { a: 'produit' }, ['quotient', 'carré', 'nombre'], 'Ex. : −3(2x − 5) = −6x + 15.'],
    ['Avec un facteur négatif, on applique la règle des {{a}} à chaque terme.', { a: 'signes' }, ['longueurs', 'priorités', 'fractions'], 'Ex. : (−3) × (−5) = +15.'],
    ['Le produit de deux termes en x est un terme en {{a}}.', { a: 'x²' }, ['2x', 'x', '5x'], 'Ex. : 2x × 3x = 6 × x × x.']],
  note: ['développer', ['<strong>Titre :</strong> Développer : facteur négatif ou en x.', '[[Développer]] : passer d’un [[produit]] à une somme ou une différence.', 'k(a + b) = [[ka + kb]] et k(a − b) = [[ka − kb]].', 'Facteur négatif : [[règle des signes]].', 'Ex. : −3(2x − 5) = −6x + 15.', 'Ex. : 2x(3x + 4) = 6x² + 8x.']],
  check: [['Développe −5(2x − 3).', ['−10x + 15', '−10x − 15', '−10x − 3', '10x − 15'], '−5 × 2x = −10x et (−5) × (−3) = +15.'], ['Développe 3x(2x + 5).', ['6x² + 15x', '6x + 15x', '6x² + 5', '5x² + 8x'], '3x × 2x = 6x² et 3x × 5 = 15x.'],
    ['Quelles expressions sont égales à −2x(x − 4) ?', ['−2x² + 8x', '−2x² − 8x', '8x − 2x²', '−2x² − 4'], 'On obtient −2x² + 8x, ou 8x − 2x².', [0, 2]]]
}),
LitLesson('c15', '4e', 'Factoriser : facteur en x ou négatif', 'x(x − 1), −3(2x − 3)', {
  aim: 'Tu sauras repérer un facteur commun, positif, négatif ou avec x.<br>Tu transformeras une somme ou une différence en un produit.',
  recall: [['Factorise 6x + 15 par 3.', ['3(2x + 5)', '3(2x + 15)', '3(6x + 5)', '3(2x − 5)'], '3 × 2x + 3 × 5 = 3(2x + 5).'], ['Développe 3x(x + 2).', ['3x² + 6x', '3x² + 2', '3x + 6x', '9x²'], '3x × x = 3x² et 3x × 2 = 6x.']],
  see: ['Un facteur en x', '5x² + 3x<br>① On écrit : x × 5x + x × 3.<br>② On place x devant la parenthèse.<br>③ Résultat : x(5x + 3).'],
  walk: ['Le 1 caché', 'x² − x', ['On écrit : x × x − x × 1.', 'Le facteur commun est x.', 'On obtient x(x − 1).', 'On vérifie en développant : x² − x.']],
  walk2: ['Un facteur négatif', '−6x + 9', ['On écrit : (−3) × 2x + (−3) × (−3).', 'Le facteur commun est −3.', 'On obtient −3(2x − 3).', 'On vérifie : −3 × (−3) = +9.']],
  kinds: ['w15a', 'w15b'],
  proof: 'Statut : <strong>démontrée</strong> (distributivité lue à l’envers).<br>ka + kb = k(a + b)<br>ka − kb = k(a − b)',
  trap: 'Un terme égal au facteur commun laisse 1 !<br>Pour x = 3 :<br>x² − x = 6<br>x(x) = 9<br>La bonne forme : x(x − 1).',
  cloze: [['Factoriser, c’est transformer une somme ou une différence en un {{a}}.', { a: 'produit' }, ['quotient', 'carré', 'nombre'], 'Ex. : 5x² + 3x = x(5x + 3).'],
    ['On cherche un {{a}} commun à tous les termes.', { a: 'facteur' }, ['reste', 'exposant', 'signe'], 'Ex. : dans 4x² − 6x, on met 2x devant.'],
    ['Pour vérifier une factorisation, on peut {{a}} le résultat.', { a: 'développer' }, ['soustraire', 'diviser', 'encadrer'], 'Ex. : x(x − 1) redonne x² − x.']],
  note: ['factoriser', ['<strong>Titre :</strong> Factoriser par un facteur commun.', '[[Factoriser]] : écrire sous forme de [[produit]].', 'Le [[facteur commun]] peut contenir x.', 'Il peut être négatif : les signes changent.', 'Terme égal au facteur : il reste [[1]].', 'Ex. : x² − x = x(x − 1).', 'Ex. : −6x + 9 = −3(2x − 3).']],
  check: [['Factorise 4x² + 5x.', ['x(4x + 5)', 'x(4x + 5x)', '4x(x + 5)', 'x(4 + 5)'], 'x × 4x + x × 5.'], ['Factorise x² − x.', ['x(x − 1)', 'x(x + 1)', 'x²(1 − x)', 'x(1 − x)'], 'x × x − x × 1.'],
    ['Quelles sont des formes factorisées de −4x − 8 ?', ['−4(x + 2)', '4(−x − 2)', '−4(x − 2)', '−4(x + 8)'], 'En développant, les deux premières redonnent −4x − 8.', [0, 1]]]
}),
LitLesson('c16', '4e', 'Démontrer avec des relatifs', 'toujours égal, multiple de…', {
  aim: 'Tu sauras prouver que deux programmes donnent toujours le même résultat.<br>Tu démontreras aussi une propriété sur les nombres entiers.',
  recall: [['Développe −2(x − 5).', ['−2x + 10', '−2x − 10', '−2x − 5', '2x − 10'], '−2 × x = −2x et (−2) × (−5) = +10.'], ['Réduis 5x − (2x − 1).', ['3x + 1', '3x − 1', '7x − 1', '3x + 5'], '5x − 2x + 1 = 3x + 1.']],
  see: ['Deux programmes', 'A : 3(x − 2) + 6<br>B : 5x − 2x<br>① A = 3x − 6 + 6 = 3x<br>② B = 3x<br>③ Ils donnent toujours le même résultat.'],
  walk: ['Toujours pair', 'n est entier : 2(3n − 1) − (4n − 2).', ['On développe : 6n − 2 − (4n − 2).', 'On supprime les parenthèses : 6n − 2 − 4n + 2.', 'On réduit : 2n.', 'n est entier, donc 2n est pair.']],
  walk2: ['Deux impairs consécutifs', 'Leur somme, avec n entier.', ['On les écrit 2n + 1 et 2n + 3.', 'Leur somme : 4n + 4.', 'On factorise : 4(n + 1).', 'C’est toujours un multiple de 4.']],
  kinds: ['w16a', 'w16b'],
  trap: 'Des exemples ne prouvent pas « toujours » !<br>Pour x = 3 :<br>x² − 3x = 0 et 2x − 6 = 0<br>Pour x = 4 :<br>x² − 3x = 4 et 2x − 6 = 2',
  cloze: [['Deux programmes toujours égaux ont la même forme {{a}}.', { a: 'réduite' }, ['négative', 'entière', 'paire'], 'Ex. : 3(x − 2) + 6 et 5x − 2x donnent 3x.'],
    ['Pour montrer qu’on a un multiple de 4, on {{a}} par 4.', { a: 'factorise' }, ['divise', 'soustrait', 'complète'], 'Ex. : 4n + 4 = 4(n + 1).']],
  note: ['démontrer', ['<strong>Titre :</strong> Démontrer avec le calcul littéral.', 'Des exemples ne prouvent pas « [[toujours]] ».', 'Égalité : on [[développe]] et on [[réduit]].', 'Multiple : on [[factorise]], avec n entier.', 'Ex. : 4(x − 2) − 2(x − 4) = 2x.', 'Ex. : (2n + 1) + (2n + 3) = 4(n + 1).']],
  check: [['Quelle étape prouve que 3(x − 4) + 12 = 3x ?', ['3x − 12 + 12', '3x − 4 + 12', '3x + 12 + 12', '3x − 12 − 12'], 'On développe, puis −12 + 12 = 0.'],
    ['n est entier. Quelle forme prouve que 6n − 12 est un multiple de 6 ?', ['6(n − 2)', '6(n − 12)', '6(n + 2)', '6(2 − n)'], '6 × n − 6 × 2.']]
}),
LitLesson('c17', '3e', 'La double distributivité', '(a + b)(c + d)', {
  aim: 'Tu sauras développer le produit de deux parenthèses, puis réduire le résultat.',
  recall: [['Calcule (−2) × (−4).', ['8', '−8', '−6', '10'], 'Le produit de deux nombres négatifs est positif.'], ['Développe 3x(x − 2).', ['3x² − 6x', '3x² − 2', '3x − 6x', '3x² + 6x'], '3x × x − 3x × 2.']],
  draw: ['Un rectangle coupé en quatre', LitDraw.area([['x', 120], ['5', 80]], [['x', 70], ['2', 40]], [['x²', '5x'], ['2x', '10']], 'Rectangle coupé en quatre morceaux : largeurs x et 5, hauteurs x et 2') + 'Les côtés : x + 2 et x + 5.<br>L’aire : (x + 2)(x + 5).<br>Les quatre morceaux : x² + 5x + 2x + 10.'],
  see: ['Quatre produits', '(x + 2)(x + 5)<br>① On distribue x : x² + 5x.<br>② On distribue 2 : 2x + 10.<br>③ On réduit : x² + 7x + 10.'],
  walk: ['Avec un signe moins', '(2x − 3)(x + 4)', ['On distribue 2x : 2x² + 8x.', 'On distribue −3 : −3x − 12.', 'On regroupe : 2x² + 8x − 3x − 12.', 'On réduit : 2x² + 5x − 12.']],
  kinds: ['y17a', 'y17b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>On pose k = a + b.<br>(a + b)(c + d) = kc + kd<br>= (a + b)c + (a + b)d<br>= ac + bc + ad + bd',
  trap: 'Il y a <strong>quatre</strong> produits, pas deux !<br>Pour x = 3 :<br>(x + 2)(x + 4) = 35<br>x² + 8 = 17',
  cloze: [['Pour développer un produit de deux parenthèses, on effectue {{a}} produits.', { a: 'quatre' }, ['deux', 'trois', 'six'], 'Ex. : (x + 2)(x + 5) = x² + 5x + 2x + 10.'],
    ['Après avoir distribué, on {{a}} les termes de la même famille.', { a: 'réduit' }, ['divise', 'oublie', 'supprime'], 'Ex. : 8x − 3x devient 5x.']],
  note: ['double distributivité', ['<strong>Titre :</strong> La double distributivité.', 'Chaque terme multiplie chaque terme.', '(a + b)(c + d) = [[ac + ad + bc + bd]].', 'On applique la [[règle des signes]].', 'Puis on [[réduit]].', 'Ex. : (2x − 3)(x + 4) = 2x² + 5x − 12.']],
  check: [['Développe (x + 3)(x + 2).', ['x² + 5x + 6', 'x² + 6', 'x² + 6x + 5', '2x + 5'], 'x² + 2x + 3x + 6.'], ['Développe (2x − 1)(x − 4).', ['2x² − 9x + 4', '2x² − 9x − 4', '2x² − 7x + 4', '2x² + 4'], '2x² − 8x − x + 4.']]
}),
LitLesson('c18', '3e', 'Carré d’une somme (facultatif)', '(a + b)² et (a − b)²', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2028.<br>Tu sauras développer le carré d’une somme ou d’une différence.',
  recall: [['Calcule (3x)².', ['9x²', '3x²', '6x²', '6x'], 'On élève 3 et x au carré.'], ['Développe (x + 2)(x + 2).', ['x² + 4x + 4', 'x² + 4', 'x² + 2x + 4', '2x + 4'], 'x² + 2x + 2x + 4.']],
  see: ['Le carré d’une somme', '(x + 4)²<br>① Carré du premier : x².<br>② Double produit : 8x.<br>③ Carré du second : 16.<br>Résultat : x² + 8x + 16.'],
  walk: ['Le carré d’une différence', '(3x − 2)²', ['Carré du premier terme : (3x)² = 9x².', 'Double produit, avec un signe moins : −12x.', 'Carré du second terme : 2² = 4.', 'Résultat : 9x² − 12x + 4.']],
  kinds: ['y18a', 'y18b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>(a + b)² = (a + b)(a + b)<br>= a² + ab + ba + b²<br>= a² + 2ab + b²',
  trap: 'N’oublie jamais le double produit !<br>Pour x = 3 :<br>(x + 2)² = 25<br>x² + 4 = 13',
  cloze: [['Le développement d’un carré de somme contient trois {{a}}.', { a: 'termes' }, ['facteurs', 'quotients', 'signes'], 'Ex. : (x + 4)² = x² + 8x + 16.'],
    ['Le terme du milieu s’appelle le {{a}} produit.', { a: 'double' }, ['carré', 'opposé', 'triple'], 'Ex. : dans (x + 5)², c’est 10x.']],
  note: ['carrés', ['<strong>Titre :</strong> Carré d’une somme ou d’une différence.', '(a + b)² = [[a² + 2ab + b²]].', '(a − b)² = [[a² − 2ab + b²]].', 'Le terme du milieu : le [[double produit]].', 'Ex. : (x + 4)² = x² + 8x + 16.', 'Ex. : (3x − 2)² = 9x² − 12x + 4.']],
  check: [['Développe (x + 5)².', ['x² + 10x + 25', 'x² + 25', 'x² + 5x + 25', 'x² + 10x + 5'], 'Carré, double produit, carré.'], ['Développe (2x − 3)².', ['4x² − 12x + 9', '4x² − 9', '4x² − 12x − 9', '2x² − 12x + 6'], 'Le double produit vaut −12x.']]
}),
LitLesson('c19', '3e', 'Développer (a + b)(a − b)', 'différence de deux carrés', {
  aim: 'Tu sauras développer le produit d’une somme par une différence, aussi pour calculer de tête.',
  recall: [['Calcule (5x)².', ['25x²', '5x²', '10x²', '25x'], 'On élève 5 et x au carré.'], ['Réduis 4x − 4x.', ['0', 'x', '8x', '1'], 'Deux termes opposés s’annulent.']],
  see: ['Les x disparaissent', '(x + 5)(x − 5)<br>① x² − 5x + 5x − 25<br>② −5x + 5x = 0<br>③ Il reste x² − 25.'],
  walk: ['Repérer a et b', '(4x + 3)(4x − 3)', ['On repère a = 4x et b = 3.', 'Premier carré : (4x)² = 16x².', 'Second carré : 3² = 9.', 'Leur différence : 16x² − 9.']],
  walk2: ['Calculer de tête', '102 × 98', ['On écrit (100 + 2)(100 − 2).', 'Premier carré : 100² = 10 000.', 'Second carré : 2² = 4.', 'Résultat : 10 000 − 4 = 9 996.']],
  kinds: ['y19a', 'y19b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>(a + b)(a − b)<br>= a² − ab + ba − b²<br>Les termes −ab et ba s’annulent.<br>Il reste a² − b².',
  trap: 'Chaque facteur est au carré !<br>Pour x = 3 :<br>(4x + 1)(4x − 1) = 143<br>4x² − 1 = 35<br>16x² − 1 = 143',
  cloze: [['Le produit d’une somme par une différence donne la {{a}} de deux carrés.', { a: 'différence' }, ['somme', 'moitié', 'racine'], 'Ex. : (x + 5)(x − 5) = x² − 25.'],
    ['Les deux termes en x sont {{a}} et s’annulent.', { a: 'opposés' }, ['positifs', 'pairs', 'égaux'], 'Ex. : −5x + 5x = 0.']],
  note: ['(a + b)(a − b)', ['<strong>Titre :</strong> Développer (a + b)(a − b).', '(a + b)(a − b) = [[a² − b²]].', 'C’est une [[différence de deux carrés]].', 'Parenthèses autour de 4x : (4x)².', 'Ex. : (4x + 3)(4x − 3) = 16x² − 9.', 'Ex. : 101 × 99 = 9 999.']],
  check: [['Développe (x + 6)(x − 6).', ['x² − 36', 'x² + 36', 'x² − 12', 'x² − 12x + 36'], 'x² − 6².'], ['Développe (5x − 2)(5x + 2).', ['25x² − 4', '5x² − 4', '25x² + 4', '10x² − 4'], '(5x)² − 2².'],
    ['Calcule 21 × 19 de tête.', ['399', '401', '398', '380'], '400 − 1 = 399.']]
}),
LitLesson('c20', '3e', 'Enchaîner les développements', 'gare au signe moins', {
  aim: 'Tu sauras enchaîner plusieurs développements, sans erreur de signe après un signe moins.',
  recall: [['Supprime les parenthèses : −(x² − 3x + 2).', ['−x² + 3x − 2', '−x² − 3x + 2', '−x² + 3x + 2', '−x² − 3x − 2'], 'On prend l’opposé des trois termes.'], ['Développe (x + 1)(x + 4).', ['x² + 5x + 4', 'x² + 4', 'x² + 4x + 4', '2x + 5'], 'x² + 4x + x + 4.']],
  see: ['Des parenthèses de sécurité', '5x − (x + 2)(x + 1)<br>① 5x − (x² + 3x + 2)<br>② 5x − x² − 3x − 2<br>③ −x² + 2x − 2'],
  walk: ['Deux produits', '(x + 3)(x − 2) − 2(x − 5)', ['Premier produit : x² + x − 6.', 'On soustrait 2(x − 5) : −2x + 10.', 'On rassemble : x² + x − 6 − 2x + 10.', 'On réduit : x² − x + 4.']],
  kinds: ['y20a', 'y20b'],
  trap: 'Garde des parenthèses après un signe moins !<br>Pour x = 3 :<br>10 − (x + 1)(x + 2) = −10<br>10 − x² + 3x + 2 = 12',
  cloze: [['Après un signe moins, on développe le produit entre {{a}}.', { a: 'parenthèses' }, ['fractions', 'puissances', 'virgules'], 'Ex. : 5x − (x² + 3x + 2).'],
    ['Pour les enlever, on prend l’{{a}} de chaque terme.', { a: 'opposé' }, ['double', 'carré', 'produit'], 'Ex. : −(x² + 2) = −x² − 2.']],
  note: ['enchaîner', ['<strong>Titre :</strong> Enchaîner les développements.', 'Les [[produits]] d’abord.', 'Après un signe moins : [[parenthèses de sécurité]].', 'Puis tous les signes intérieurs changent.', 'Enfin, on [[réduit]].', 'Ex. : 5x − (x + 2)(x + 1) = −x² + 2x − 2.']],
  check: [['Réduis 3x − (x + 1)(x + 2).', ['−x² − 2', '−x² + 6x + 2', '−x² + 3x + 2', '−x² + 2'], '3x − x² − 3x − 2.'], ['Réduis (x + 2)(x − 1) + 3(x + 2).', ['x² + 4x + 4', 'x² + 4x', 'x² + 2x + 4', 'x² + 4x − 4'], 'x² + x − 2 + 3x + 6.']]
}),
LitLesson('c21', '3e', 'Factoriser a² − b²', 'deux carrés', {
  aim: 'Tu sauras reconnaître une différence de deux carrés et la transformer en un produit.',
  recall: [['Quel entier positif a pour carré 49 ?', ['7', '6', '8', '24'], '7 × 7 = 49.'], ['Quelle expression est égale à 9x² ?', ['(3x)²', '(9x)²', '3x', '(6x)²'], '(3x)² = 9x².']],
  see: ['Reconnaître deux carrés', 'x² − 25<br>① Deux carrés : x² et 5².<br>② Ici a = x et b = 5.<br>③ (x − 5)(x + 5)'],
  walk: ['Avec 4x²', '4x² − 9', ['On écrit (2x)² − 3².', 'On a a = 2x et b = 3.', 'On obtient (2x − 3)(2x + 3).', 'On vérifie en développant : 4x² − 9.']],
  kinds: ['y21a', 'y21b'],
  proof: 'Statut : <strong>démontrée</strong>.<br>(a − b)(a + b) = a² − b²<br>On lit l’égalité à l’envers :<br>a² − b² = (a − b)(a + b)',
  trap: 'Une <strong>somme</strong> de carrés ne se factorise pas ainsi !<br>Pour x = 3 :<br>x² + 9 = 18<br>(x − 3)(x + 3) = 0<br>(x + 3)² = 36',
  cloze: [['Cette identité demande une {{a}} de deux carrés.', { a: 'différence' }, ['somme', 'fraction', 'suite'], 'Ex. : x² − 25, mais pas x² + 25.'],
    ['On repère d’abord les deux {{a}}.', { a: 'carrés' }, ['quotients', 'opposés', 'doubles'], 'Ex. : 9x² = (3x)² et 16 = 4².']],
  note: ['factoriser a² − b²', ['<strong>Titre :</strong> Factoriser a² − b².', 'a² − b² = [[(a − b)(a + b)]].', 'Il faut une [[différence de deux carrés]].', 'On écrit chaque terme comme un [[carré]].', 'Ex. : x² − 25 = (x − 5)(x + 5).', 'Ex. : 4x² − 9 = (2x − 3)(2x + 3).']],
  check: [['Factorise x² − 36.', ['(x − 6)(x + 6)', '(x − 6)²', '(x − 36)(x + 36)', '(x − 18)(x + 18)'], '36 = 6².'], ['Factorise 25x² − 1.', ['(5x − 1)(5x + 1)', '(25x − 1)(25x + 1)', '(5x − 1)²', '(5x + 1)²'], '(5x)² − 1².']]
}),
LitLesson('c22', '3e', 'Choisir la bonne forme', 'développée ou factorisée', {
  aim: 'Une expression a une forme développée et parfois une forme factorisée.<br>Tu sauras choisir la plus utile pour calculer ou prouver.',
  recall: [['Calcule 0 × 17.', ['0', '17', '1', '−17'], 'Un produit par 0 vaut 0.'], ['Valeur de x² − 5x + 6 pour x = 0 ?', ['6', '0', '−5', '1'], 'Les termes en x valent 0.']],
  see: ['Deux formes', 'A = (x − 3)(x + 2)<br>A = x² − x − 6<br>① Pour x = 0, la forme développée donne −6.<br>② Pour x = 3, la forme factorisée donne 0.'],
  walk: ['Un programme de calcul', 'Ajouter 2, mettre au carré, soustraire 4.', ['On écrit (x + 2)(x + 2) − 4.', 'On développe : x² + 2x + 2x + 4 − 4.', 'On réduit : x² + 4x.', 'On factorise : x(x + 4). Le résultat est nul pour x = 0 ou x = −4.']],
  kinds: ['y22a', 'y22b'],
  trap: 'Attention au signe des valeurs qui annulent !<br>A = (x − 3)(x + 2)<br>A vaut 0 pour x = 3 et x = −2.<br>Pour x = −3, A = 6.',
  cloze: [['Pour x = 0, la forme {{a}} donne directement le résultat.', { a: 'développée' }, ['factorisée', 'négative', 'nulle'], 'Ex. : x² − x − 6 donne −6.'],
    ['Pour voir quand une expression vaut 0, on prend la forme {{a}}.', { a: 'factorisée' }, ['développée', 'réduite', 'entière'], 'Ex. : (x − 3)(x + 2) vaut 0 pour x = 3.']],
  note: ['choisir la forme', ['<strong>Titre :</strong> Choisir la bonne forme.', 'Pour x = 0 : [[forme développée]].', 'Pour savoir quand on obtient 0 : [[forme factorisée]].', 'Pour prouver : on transforme avec la lettre.', 'Ex. : pour x = 0, x² − x − 6 = −6.', 'Ex. : pour x = 3, (x − 3)(x + 2) = 0.']],
  check: [['A = (x − 4)(x + 1) = x² − 3x − 4. Que vaut A pour x = 4 ?', ['0', '−4', '5', '4'], 'Un facteur vaut 0.'], ['B = (x + 2)(x − 5) = x² − 3x − 10. Que vaut B pour x = 0 ?', ['−10', '0', '−3', '10'], 'La forme développée donne −10.']]
}),

{ id: 'c23', level: '3e', title: 'Problèmes de brevet', goal: 'De vrais sujets', dense: true, pages: [
    { t: 'text', k: 'goal', html: 'Voici des questions de <strong>vrais sujets de brevet</strong>. Tu connais déjà tous les outils !<br>Tu sauras traduire un <strong>programme de calcul</strong>, puis prouver ce qu’il donne toujours.' },
    { t: 'quiz', title: 'Rappel', grid: true, qs: [
      { p: 'Quelle est la forme factorisée de 5x + 5 ?<br><em>(D’après Brevet, Centres étrangers, juin 2026)</em>', c: ['5(x + 1)', '5(x + 5)', '10x', '5x(1 + 1)'], a: 0, e: '5 × x + 5 × 1 = 5(x + 1).' },
      { p: 'Développer et réduire a(3a − 2).<br><em>(D’après Brevet, Polynésie, sept. 2026)</em>', c: ['3a² − 2a', '3a² − 2', '3a − 2a', '4a − 2a'], a: 0, e: 'a × 3a = 3a² et a × 2 = 2a.' }] },
    { t: 'text', k: 'discover', title: 'Ma méthode', html: '① J’appelle <strong>x</strong> le nombre de départ.<br>② Je traduis chaque étape, avec des <strong>parenthèses</strong> si une somme est multipliée.<br>③ Je <strong>développe</strong>, puis je <strong>réduis</strong>.<br>④ Je <strong>conclus</strong> par une phrase.' },
    { t: 'steps', title: 'Toujours le double ?', intro: 'Choisir un nombre, soustraire 4, multiplier par 2, ajouter 8. Obtient-on toujours le double du nombre de départ ?<br><em>(D’après Brevet, Métropole, juin 2025)</em>', steps: [
      'On part de x, on soustrait 4 : x − 4.',
      'On multiplie par 2, puis on ajoute 8 : 2(x − 4) + 8.',
      'On développe : 2x − 8 + 8 = 2x.',
      'Oui : 2x est le double de x, quel que soit x.'] },
    { t: 'try', spec: { lit: 'z23a', o: { exam: true } }, serie: { lit: 'z23a' }, write: true, stepQ: true, compact: true, grid: true, label: 'À toi : je traduis' },
    { t: 'try', spec: { lit: 'z23b', o: { exam: true } }, serie: { lit: 'z23b' }, write: true, stepQ: true, compact: true, grid: true, label: 'À toi : deux côtés' },
    { t: 'try', spec: { lit: 'z23c', o: { exam: true } }, serie: { lit: 'z23c' }, write: true, stepQ: true, compact: true, grid: true, label: 'À toi : A et B' },
    { t: 'text', k: 'trap', html: 'Des essais ne prouvent pas « toujours » !<br>Pour x = 0, les programmes x² et 2x donnent 0.<br>Pour x = 2, ils donnent 4.<br>Mais pour x = 3 : 9 et 6.<br>Pour prouver, on calcule avec <strong>la lettre x</strong>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'On appelle x le nombre de {{a}}.', blanks: { a: 'départ' }, distract: ['fin', 'côtés', 'signes'], ex: 'Ex. : soustraire 4 donne x − 4.' },
      { text: 'Pour multiplier toute une somme, on l’écrit entre {{a}}.', blanks: { a: 'parenthèses' }, distract: ['guillemets', 'virgules', 'barres'], ex: 'Ex. : ajouter 5, puis multiplier par 2 : 2(x + 5).' },
      { text: 'Pour prouver que deux programmes sont égaux, on compare leurs formes {{a}}.', blanks: { a: 'réduites' }, distract: ['négatives', 'entières', 'paires'], ex: 'Ex. : (x + 3)² − 9 et x(x + 6) donnent x² + 6x.' }] },
    { t: 'cahier', title: 'Bilan : problèmes de brevet', lines: [
      '<strong>Titre :</strong> Calcul littéral au brevet.',
      'J’appelle [[x]] le nombre de départ.',
      'Je traduis chaque étape, avec des [[parenthèses]] si besoin.',
      'Je [[développe]], puis je [[réduis]].',
      'Je conclus par une [[phrase]].',
      'Ex. : 2(x − 4) + 8 = 2x − 8 + 8 = [[2x]].',
      'On obtient toujours le double du nombre de départ.'] },
    { t: 'quiz', title: 'Je vérifie', grid: true, qs: [
      { p: 'Développer et réduire (2x + 3)(x − 4).<br><em>(D’après Brevet, Métropole, juin 2025)</em>', c: ['2x² − 5x − 12', '2x² − 12', '2x² + 5x − 12', '2x² − 5x + 12'], a: 0, e: '2x² − 8x + 3x − 12 = 2x² − 5x − 12.' },
      { p: 'Factoriser 4x² − 25.<br><em>(D’après Brevet, Métropole, sept. 2025)</em>', c: ['(2x − 5)(2x + 5)', '(4x − 5)(4x + 5)', '(2x − 5)²', '(4x − 25)(x + 1)'], a: 0, e: '4x² est le carré de 2x et 25 est le carré de 5.' }] }
  ] },

{ id: 'cm', title: 'Fiche mémo', goal: 'Une ligne par leçon', pages: [
    { t: 'text', k: 'retain', title: 'Fiche mémo — 6e', parts: [
      { lid: 'c1', html: '• Motifs : on repère la part fixe et l’ajout à chaque étape.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e, partie 1', parts: [
      { lid: 'c2', html: '• Une lettre remplace un nombre ; parenthèses si la somme passe d’abord.' },
      { lid: 'c3', html: '• a × 4 = 4a ; 1 × x = x ; x × x = x².' },
      { lid: 'c4', html: '• Substituer : remplacer la lettre par sa valeur, puis calculer.' },
      { lid: 'c5', html: '• Tester : calculer chaque membre à part, puis comparer.' },
      { lid: 'c6', html: '• La dernière opération donne la nature : somme, différence, produit.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e, partie 2', parts: [
      { lid: 'c7', html: '• ax + bx = (a + b)x ; les nombres seuls restent à part.' },
      { lid: 'c8', html: '• k(a + b) = ka + kb et k(a − b) = ka − kb.' },
      { lid: 'c9', html: '• ka + kb = k(a + b) ; kx + k = k(x + 1).' },
      { lid: 'c10', html: '• Un seul contre-exemple prouve qu’une affirmation est fausse.' },
      { lid: 'c11', html: '• Prouver « toujours » : avec une lettre. n entier : pair 2n, impair 2n + 1.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
      { lid: 'c12', html: '• Réduire par familles : x², x, nombres ; chacun garde son signe.' },
      { lid: 'c13', html: '• Après un signe moins, chaque terme de la parenthèse change de signe.' },
      { lid: 'c14', html: '• −3(2x − 5) = −6x + 15 : la règle des signes à chaque terme.' },
      { lid: 'c15', html: '• Facteur commun : x² − x = x(x − 1) ; −6x + 9 = −3(2x − 3).' },
      { lid: 'c16', html: '• Même forme réduite : égaux. n entier : k(n + 1) est un multiple de k.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e, partie 1', parts: [
      { lid: 'c17', html: '• (a + b)(c + d) = ac + ad + bc + bd.' },
      { lid: 'c18', html: '• (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b².' },
      { lid: 'c19', html: '• (a + b)(a − b) = a² − b².' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e, partie 2', parts: [
      { lid: 'c20', html: '• Signe moins devant un produit : développer entre parenthèses.' },
      { lid: 'c21', html: '• a² − b² = (a − b)(a + b) : il faut une différence.' },
      { lid: 'c22', html: '• x = 0 : forme développée ; résultat nul : forme factorisée.' },
      { lid: 'c23', html: '• Programme de calcul : partir de x, traduire, développer, réduire, conclure.' }] }
  ] }
];
// Espaces insécables dans tous les textes du cours (LitKit.tie), sauf les réponses et les mots à placer
const litTidy = list => Later.tidy(list, litRaw); const litRaw = list => { const T = s => LitKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => on(q, ['p', 'e'])); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
litTidy(CHAPTERS.lit.course);
