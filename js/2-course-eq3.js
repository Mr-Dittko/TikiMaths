/* ===== 2 · DATA COURS « ÉQUATIONS », 3e (e13 à e18, e17 facultative). Texte de Gemini corrigé : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. Format : EqLesson (2-course-eq.js) ===== */
{ const R = (v, right) => EqKit.rayFig(v, right), Q = 'Quelles sont les solutions de cette équation ?<br>', L = [
EqLesson('e13', '3e', 'Équation produit nul', 'un produit égal à 0', {
  aim: 'Tu sauras reconnaître une équation produit nul, puis la résoudre avec deux équations plus simples.',
  recall: [['Combien vaut ce produit ?<br>7 × 0', ['0', '7', '1', '−7'], 'Tout nombre multiplié par 0 donne 0.'], ['Quelle est la solution de cette équation ?<br>2x − 6 = 0', ['3', '−3', '6', '−6'], 'On ajoute 6 : 2x = 6<br>On divise par 2 : x = 3']],
  see: ['Un produit égal à 0', 'On résout cette équation :<br>(x − 4)(x + 7) = 0<br>① Un produit est nul si l’un au moins de ses facteurs est nul :<br>x − 4 = 0 ou x + 7 = 0<br>② On résout chaque équation :<br>x = 4 ou x = −7<br>③ Les solutions sont 4 et −7.'],
  walk: ['Avec des coefficients', 'On résout cette équation :<br>(3x + 5)(2x − 9) = 0', ['C’est un produit égal à 0. Ses facteurs sont 3x + 5 et 2x − 9.', 'On écrit deux équations :<br>3x + 5 = 0 ou 2x − 9 = 0', 'On résout la première :<br>3x = −5<br>x = −5/3', 'On résout la seconde :<br>2x = 9<br>x = 4,5', 'Les solutions sont −5/3 et 4,5.']],
  kinds: ['a13', 'b13'], more: ['o13'],
  proof: 'Un produit est nul si l’un au moins de ses facteurs est nul, et seulement dans ce cas.<br>Si A × B = 0, alors :<br>A = 0 ou B = 0<br>Condition : le second membre doit être égal à 0.<br><em>Règle admise.</em>',
  trap: 'Cette règle est valable seulement si le produit est égal à 0 !<br>(x − 1)(x − 2) = 6<br>Un élève écrit x − 1 = 6 et trouve 7. On vérifie :<br>(7 − 1)(7 − 2) = 30<br>Ce n’est pas 6. Le second membre doit être 0 pour utiliser la règle.',
  cloze: [['Un produit est {{a}} si l’un au moins de ses facteurs vaut 0.', 'nul', ['négatif', 'inverse', 'carré'], 'Ex. : (x − 3)(x + 8) = 0'],
    ['Pour résoudre une équation produit nul, on résout une équation pour chaque {{a}}.', 'facteur', ['membre', 'solution', 'signe'], 'Ex. : x − 3 = 0 ou x + 8 = 0']],
  note: ['équation produit nul', ['<strong>Titre :</strong> Résoudre une équation produit nul.', 'Un [[produit]] est nul si l’un au moins de ses [[facteurs]] est nul.', '(x + 2)(3x − 1) = 0', 'x + 2 = 0 ou 3x − 1 = 0', 'x = −2 ou x = 1/3', 'Les [[solutions]] sont −2 et 1/3.']],
  check: [[Q + '(x − 5)(x + 9) = 0', ['5 et −9', '−5 et 9', '5 et 9', '−5 et −9'], 'x − 5 = 0 donne 5.<br>x + 9 = 0 donne −9.'], [Q + 'x(7x + 3) = 0', ['0 et −3/7', '0 et 3/7', '1 et −3/7', '−3/7 seulement'], 'x = 0 ou 7x + 3 = 0'], ['Pour quelle équation peux-tu utiliser directement la règle du produit nul ?', ['(2x − 1)(x + 3) = 0', '(x − 2) + (x + 4) = 0', '(x − 2)(x + 4) = 1', '2x − 1 = x + 3'], 'C’est la seule équation qui est un produit égal à 0.']]
}),
EqLesson('e14', '3e', 'Factoriser pour résoudre', 'un facteur commun', {
  aim: 'Tu sauras factoriser par un facteur commun pour obtenir une équation produit nul, puis la résoudre.',
  recall: [['Quelle est la forme factorisée de cette expression ?<br>x² + 5x', ['x(x + 5)', '5x²', 'x(x + 1)', '6x'], 'Le facteur commun est x :<br>x × x + x × 5'], ['Quelle est la forme factorisée de cette expression ?<br>(x + 2)(3x − 1) + (x + 2)(x + 4)', ['(x + 2)(4x + 3)', '(x + 2)(3x + 3)', '(x + 2)(2x − 5)', '2(x + 2)(4x + 3)'], 'Le facteur commun est x + 2 :<br>(3x − 1) + (x + 4) = 4x + 3']],
  see: ['Mettre x en facteur', 'On résout cette équation :<br>x² − 6x = 0<br>① Le facteur commun est x. On factorise :<br>x(x − 6) = 0<br>② Un produit est nul si l’un au moins de ses facteurs est nul :<br>x = 0 ou x − 6 = 0<br>③ Les solutions sont 0 et 6.'],
  walk: ['Une parenthèse en facteur', 'On résout cette équation :<br>(x − 3)(2x + 1) + (x − 3)(x + 5) = 0', ['Le facteur commun est x − 3.', 'On factorise :<br>(x − 3)[(2x + 1) + (x + 5)] = 0', 'On réduit dans les crochets :<br>(x − 3)(3x + 6) = 0', 'On résout :<br>x − 3 = 0 ou 3x + 6 = 0', 'Les solutions sont 3 et −2.']],
  kinds: ['a14', 'b14'], more: ['o14'],
  proof: 'Pour tous nombres k, a et b :<br>ka + kb = k(a + b)<br>Factoriser remplace une somme par un produit toujours égal. Les solutions de l’équation ne changent donc pas.<br><em>Propriété démontrée avec la distributivité.</em>',
  trap: 'Ne divise pas les deux membres par x !<br>x² = 4x<br>Un élève divise par x et trouve seulement 4. Il a perdu la solution 0 :<br>0² = 4 × 0<br>On soustrait 4x, puis on factorise :<br>x² − 4x = 0<br>x(x − 4) = 0<br>Les solutions sont 0 et 4.',
  cloze: [['Pour résoudre x² = 8x, on commence par {{a}} 8x aux deux membres.', 'soustraire', ['ajouter', 'multiplier', 'diviser'], 'Ex. : x² − 8x = 0'],
    ['Ensuite, on {{a}} pour obtenir une équation produit nul.', 'factorise', ['développe', 'divise', 'additionne'], 'Ex. : x(x − 8) = 0']],
  note: ['factoriser pour résoudre', ['<strong>Titre :</strong> Résoudre avec un facteur commun.', '1. On obtient un second membre égal à [[zéro]].', '2. On [[factorise]] par le facteur commun.', '3. On résout l’équation [[produit nul]].', 'x² = 9x<br>x² − 9x = 0<br>x(x − 9) = 0', 'Les solutions sont 0 et 9.']],
  check: [[Q + 'x² + 7x = 0', ['0 et −7', '0 et 7', '−7 seulement', '1 et −7'], 'On factorise : x(x + 7) = 0'], [Q + '2x² − 6x = 0', ['0 et 3', '0 et −3', '2 et 3', '0 et 6'], 'On factorise : 2x(x − 3) = 0'], [Q + '(x − 1)(x + 2) + (x − 1)(2x + 7) = 0', ['1 et −3', '1 et 3', '−1 et −3', '1 et −9'], 'On factorise : (x − 1)(3x + 9) = 0']]
}),
EqLesson('e15', '3e', 'Résoudre avec a² − b²', 'une différence de deux carrés', {
  aim: 'Tu sauras reconnaître une différence de deux carrés, la factoriser, puis résoudre l’équation.',
  recall: [['Quelle est la forme factorisée de cette expression ?<br>x² − 25', ['(x − 5)(x + 5)', '(x − 5)²', '(x − 25)(x + 25)', '(x + 5)²'], '25 = 5²'], ['Quelle est la forme factorisée de cette expression ?<br>9x² − 16', ['(3x − 4)(3x + 4)', '(9x − 4)(9x + 4)', '(3x − 16)(3x + 16)', '(3x − 4)²'], '9x² = (3x)²<br>16 = 4²']],
  see: ['Deux carrés', 'On résout cette équation :<br>x² − 49 = 0<br>① On reconnaît a² − b², avec a = x et b = 7. On factorise :<br>(x − 7)(x + 7) = 0<br>② Un produit est nul si l’un au moins de ses facteurs est nul :<br>x − 7 = 0 ou x + 7 = 0<br>③ Les solutions sont 7 et −7.'],
  walk: ['Le carré d’une parenthèse', 'On résout cette équation :<br>(x + 2)² − 9 = 0', ['On reconnaît a² − b² :<br>a = x + 2 et b = 3', 'On factorise :<br>[(x + 2) − 3][(x + 2) + 3] = 0', 'On réduit chaque facteur :<br>(x − 1)(x + 5) = 0', 'On résout :<br>x − 1 = 0 ou x + 5 = 0', 'Les solutions sont 1 et −5.']],
  kinds: ['a15', 'b15'], more: ['o15'],
  proof: 'Pour tous nombres a et b :<br>(a − b)(a + b) = a² + ab − ba − b²<br>(a − b)(a + b) = a² − b²<br>Les équations a² − b² = 0 et (a − b)(a + b) = 0 ont donc les mêmes solutions.<br><em>Propriété démontrée avec la double distributivité.</em>',
  trap: 'Une somme de deux carrés ne se factorise pas ainsi !<br>x² + 9 = 0<br>Un élève écrit (x − 3)(x + 3) = 0 et trouve 3 et −3. On vérifie :<br>3² + 9 = 18<br>Ce n’est pas 0. Un carré est toujours positif ou nul, donc x² + 9 vaut au moins 9. L’équation n’a aucune solution.',
  cloze: [['Pour factoriser a² − b², on utilise une identité {{a}}.', 'remarquable', ['commune', 'opposée', 'inverse'], 'Ex. : x² − 36 = (x − 6)(x + 6)'],
    ['L’équation x² + 4 = 0 n’a aucune {{a}}.', 'solution', ['inconnue', 'égalité', 'opération'], 'Ex. : x² + 4 vaut toujours au moins 4.']],
  note: ['résoudre avec a² − b²', ['<strong>Titre :</strong> Résoudre avec une différence de deux carrés.', 'On [[factorise]] : a² − b² = (a − b)(a + b)', 'On résout l’équation [[produit nul]].', 'x² − 64 = 0<br>(x − 8)(x + 8) = 0', 'Les solutions sont 8 et −8.']],
  check: [[Q + 'x² − 100 = 0', ['10 et −10', '10 seulement', '50 et −50', 'Aucune solution'], 'On factorise : (x − 10)(x + 10) = 0'], [Q + '9x² − 1 = 0', ['1/3 et −1/3', '1/9 et −1/9', '3 et −3', '1 et −1'], 'On factorise : (3x − 1)(3x + 1) = 0'], [Q + '(x − 4)² − 25 = 0', ['9 et −1', '9 et 1', '29 et −21', '−9 et 1'], 'On factorise :<br>(x − 4 − 5)(x − 4 + 5) = 0<br>(x − 9)(x + 1) = 0']]
}),
EqLesson('e16', '3e', 'Équations x²\u00a0=\u00a0a', 'aucune, une ou deux solutions', {
  aim: 'Tu sauras trouver le nombre de solutions de x² = a, puis les écrire avec une racine carrée si besoin.',
  recall: [['Combien vaut ce calcul ?<br>(−6)²', ['36', '−36', '−12', '12'], '(−6) × (−6) = 36'], ['Quel nombre positif a pour carré 11 ?', ['√11', '5,5', '121', '11'], '√11 est le nombre positif dont le carré est 11.']],
  see: ['Trois cas', 'Le nombre de solutions dépend du signe de a.<br>① a est positif : deux solutions.<br>x² = 13<br>Les solutions sont √13 et −√13.<br>② a est nul : une seule solution.<br>x² = 0<br>La solution est 0.<br>③ a est négatif : aucune solution.<br>x² = −5<br>Un carré n’est jamais négatif.'],
  walk: ['Isoler x² d’abord', 'On résout cette équation :<br>3x² − 7 = 29', ['On ajoute 7 aux deux membres :<br>3x² = 36', 'On divise les deux membres par 3 :<br>x² = 12', '12 est positif : il y a deux solutions.', 'Les solutions exactes sont √12 et −√12.']],
  kinds: ['a16', 'b16'], more: ['o16'],
  proof: 'Si a est strictement positif, alors a = (√a)².<br>L’équation x² = a s’écrit :<br>x² − (√a)² = 0<br>(x − √a)(x + √a) = 0<br>Les solutions sont donc √a et −√a.<br><em>Propriété démontrée avec a² − b² et la règle du produit nul.</em>',
  trap: 'Regarde d’abord le signe du second membre !<br>x² = −16<br>Un élève répond −4. On vérifie :<br>(−4)² = 16<br>Ce n’est pas −16. Un carré n’est jamais négatif : cette équation n’a aucune solution.',
  cloze: [['Si a est strictement positif, x² = a a deux solutions {{a}}.', 'opposées', ['égales', 'inverses', 'négatives'], 'Ex. : x² = 7<br>Les solutions sont √7 et −√7.'],
    ['Si a est strictement {{a}}, l’équation x² = a n’a aucune solution.', 'négatif', ['positif', 'entier', 'décimal'], 'Ex. : x² = −9']],
  note: ['x² = a', ['<strong>Titre :</strong> Résoudre une équation du type x² = a.', 'On regarde le [[signe]] de a.', '• a est positif : [[deux]] solutions, √a et −√a.', '• a est nul : une solution, 0.', '• a est négatif : [[aucune]] solution.', 'x² = 17<br>Les solutions sont √17 et −√17.']],
  check: [['Combien cette équation a-t-elle de solutions ?<br>x² = −25', ['Aucune', 'Une seule', 'Deux', 'Une infinité'], 'Un carré n’est jamais négatif.'], ['Quelles sont les solutions exactes de cette équation ?<br>x² = 15', ['√15 et −√15', '√15 seulement', '7,5 et −7,5', '225 et −225'], '15 est positif : il y a deux solutions opposées.'], [Q + '5x² − 20 = 0', ['2 et −2', '4 et −4', '√20 et −√20', 'Aucune solution'], '5x² = 20<br>x² = 4']]
}),
EqLesson('e17', '3e', 'Inéquations ax ≥ b (facultatif)', 'des solutions en grand nombre', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2028.<br>Tu sauras résoudre une inéquation comme −2x ≥ 10 et représenter ses solutions sur une droite graduée.',
  recall: [['Lequel de ces nombres vérifie cette inégalité ?<br>x ≥ −2', ['−1', '−5', '−3', '−10'], 'Sur la droite graduée, −1 est à droite de −2.'], ['On sait que 2 < 5. On multiplie les deux membres par −1. Quelle inégalité est vraie ?', ['−2 > −5', '−2 < −5', '−2 = −5', '2 < −5'], '−2 est à droite de −5 : le sens a changé.']],
  see: ['Le sens de l’inégalité', 'Le signe ≥ se lit « supérieur ou égal à ».<br>① On divise par un nombre positif : le sens reste le même.<br>3x ≥ 12<br>x ≥ 4<br>② On divise par un nombre négatif : le sens change.<br>−2x ≥ 10<br>x ≤ −5<br>Il y a une infinité de solutions.'],
  walk: ['Sur une droite graduée', 'On résout cette inéquation :<br>−3x ≥ 6<br>Ses solutions sont en couleur sur la droite.', ['−3 est négatif : le sens va changer.', 'On divise les deux membres par −3 :<br>x ≤ −2', 'Les solutions sont −2 et tous les nombres à gauche de −2.', 'Le crochet est tourné vers les solutions : −2 est une solution.'], R(-2, false)],
  kinds: ['a17', 'b17'], more: ['d17', 'o17'],
  proof: 'On divise les deux membres d’une inégalité par un même nombre.<br>• S’il est strictement positif, le sens reste le même.<br>• S’il est strictement négatif, le sens change.<br>On ne divise jamais par 0.<br>6 ≥ 4<br>6 ÷ (−2) = −3 et 4 ÷ (−2) = −2<br>−3 ≤ −2<br><em>Règle admise, vérifiée sur un exemple.</em>',
  trap: 'Seul compte le signe du nombre par lequel on divise !<br>−5x ≥ −15<br>Un élève garde le sens et écrit x ≥ 3. On teste 4 :<br>−5 × 4 = −20<br>Or −20 est plus petit que −15. On divise par −5, qui est négatif : le sens change.<br>x ≤ 3',
  cloze: [['Quand on divise par un nombre négatif, le {{a}} de l’inégalité change.', 'sens', ['nombre', 'membre', 'produit'], 'Ex. : −2x ≥ 8<br>x ≤ −4'],
    ['Sur la droite graduée, le crochet est tourné vers les {{a}}.', 'solutions', ['négatifs', 'opérations', 'inconnues'], 'Ex. : pour x ≥ 4, il est tourné vers la droite.']],
  note: ['inéquations ax ≥ b', ['<strong>Titre :</strong> Résoudre une inéquation du type ax ≥ b.', 'On [[divise]] les deux membres par a (a n’est pas nul).', '• a est positif : le [[sens]] reste le même.', '• a est négatif : le sens [[change]].', '−4x ≥ 12<br>x ≤ −3'], R(-3, false)],
  check: [['Quelles sont les solutions de cette inéquation ?<br>6x ≥ −18', ['x ≥ −3', 'x ≤ −3', 'x ≥ 3', 'x ≥ −24'], 'On divise par 6, qui est positif : le sens reste le même.'], ['Quelles sont les solutions de cette inéquation ?<br>−3x ≥ 15', ['x ≤ −5', 'x ≥ −5', 'x ≤ 5', 'x ≥ 5'], 'On divise par −3, qui est négatif : le sens change.'], ['Les solutions sont en couleur. Quelle inégalité traduit ce dessin ?', ['x ≥ 2', 'x ≤ 2', 'x ≥ −2', 'x ≤ −2'], 'Le crochet est tourné vers la droite.', 0, R(2, true)]]
}),
EqLesson('e18', '3e', 'Problèmes de brevet', 'équation, solutions, réponse', {
  aim: 'Tu sauras traduire un problème de brevet par une équation, puis écarter une solution qui ne convient pas.',
  recall: [['Un carré a pour côté x + 3. Quelle est son aire ?', ['(x + 3)²', '4(x + 3)', 'x² + 9', '2(x + 3)'], 'L’aire d’un carré est côté × côté.'], ['Un carré de côté x cm a une aire de 25 cm². On résout x² = 25. Quelle est la longueur du côté ?', ['5 cm', '5 cm ou −5 cm', '12,5 cm', '−5 cm'], 'Une longueur est positive : on garde 5.']],
  see: ['Deux aires égales', 'Un carré de côté x cm a la même aire qu’un rectangle de x + 4 cm sur x − 2 cm. Combien vaut x ?<br>① On écrit que les aires sont égales :<br>x² = (x + 4)(x − 2)<br>② On développe. Les x² s’annulent :<br>x² = x² + 2x − 8<br>0 = 2x − 8<br>x = 4<br>③ On vérifie les deux aires :<br>4² = 16<br>8 × 2 = 16'],
  walk: ['Une solution à écarter', 'On ajoute 2 cm au côté d’un carré. Son aire vaut alors 49 cm². Combien mesurait le côté au départ ?', ['On appelle x le côté de départ, en cm :<br>(x + 2)² = 49', 'On se ramène à 0, puis on factorise :<br>(x + 2)² − 7² = 0<br>(x − 5)(x + 9) = 0', 'On résout :<br>x = 5 ou x = −9', 'Une longueur est positive : on écarte −9. Le côté mesurait 5 cm.', 'On vérifie :<br>(5 + 2)² = 49']],
  kinds: ['a18', 'b18'], more: ['o18'],
  trap: 'Une solution de l’équation n’est pas toujours une réponse au problème !<br>L’aire d’un carré de côté x cm est 36 cm².<br>x² = 36<br>Les solutions sont 6 et −6. Un élève répond : « Le côté mesure 6 cm ou −6 cm. »<br>Une longueur est positive : la seule réponse est 6 cm.',
  cloze: [['Dans un problème de géométrie, on {{a}} une solution négative pour une longueur.', 'écarte', ['garde', 'additionne', 'développe'], 'Ex. : x² = 64<br>Le côté mesure 8 cm.'],
    ['Dans un programme de calcul, le nombre de départ peut être {{a}}.', 'négatif', ['une longueur', 'une aire', 'une équation'], 'Ex. : (x − 1)(x + 4) = 0<br>1 et −4 conviennent.']],
  note: ['problèmes de brevet', ['<strong>Titre :</strong> Résoudre un problème de brevet.', '1. On choisit x, puis on écrit l’[[équation]].', '2. On la résout : développer, factoriser ou utiliser x² = a.', '3. On [[écarte]] une solution impossible, comme une longueur négative.', '4. On [[vérifie]] dans l’énoncé, puis on conclut par une phrase.']],
  check: [['L’aire d’un carré de côté x cm est égale à 18 cm². Quelle est la longueur exacte de son côté ?', ['√18 cm', '√18 cm ou −√18 cm', '9 cm', '4,5 cm'], 'x² = 18<br>Une longueur est positive : on garde √18.'], ['Un programme de calcul donne (x − 2)(x + 5). Pour quels nombres de départ obtient-on 0 ?', ['2 et −5', '2 seulement', '−2 et 5', '0 seulement'], 'Le nombre de départ peut être négatif : 2 et −5 conviennent.'], ['Un carré de côté x cm a la même aire qu’un rectangle de x + 3 cm sur x − 1 cm. Combien vaut x ?', ['1,5', '3', '2', '4'], 'x² = x² + 2x − 3<br>2x = 3']]
})
];
eqTidy(L);
for (const l of L) for (const p of l.pages) for (const q of p.qs || []) q.c = q.c.map(t => EqKit.tieEq(t));
const C = CHAPTERS.eq.course; C.splice(C.length - 1, 0, ...L);   // avant la fiche mémo
C[C.length - 1].pages.push({ t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
  { lid: 'e13', html: '• Un produit est nul si l’un au moins de ses facteurs est nul.' },
  { lid: 'e14', html: '• x² = 4x : on soustrait 4x, puis on factorise. On ne divise pas par x.' },
  { lid: 'e15', html: '• x² − 49 = 0 : (x − 7)(x + 7) = 0' },
  { lid: 'e16', html: '• x² = a : deux solutions si a est positif, 0 si a est nul, aucune si a est négatif.' },
  { lid: 'e17', html: '• −2x ≥ 10 : on divise par un nombre négatif, le sens change.' },
  { lid: 'e18', html: '• Problème : on écarte les solutions impossibles.' }].map(p => ({ ...p, html: EqKit.tie(p.html) })) });
}
