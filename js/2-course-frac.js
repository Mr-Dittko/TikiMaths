/* ===== 2 · DATA COURS « Les fractions » : 6e (f1, f1b, f2 à f6) 5e (f7 à f9) et 4e (f10 à f15), 3e (f16 à f18) et la fiche mémo. Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/fractions_lot1.md, fractions_f1b.md, fractions_lot2.md, fractions_lot3.md, fractions_lot4.md), corrigé à l'intégration ; à relire avec Réglages > Relecture.
   Même format de pages que 2-course-pct.js ; `bar` : { m: 'frac', n, lit, lit2, top, labels } ou { m: 'frac', line: { den, max, mark } } (ou une liste). ===== */
CHAPTERS.frac.programme = 'Niveau 6e : sens quotient, demi-droite graduée, fractions égales, entier + fraction, fraction d’un nombre, comparaison, addition et soustraction. Niveau 5e : dénominateurs quelconques, comparaison, problèmes. Niveau 4e : signe, produits en croix, multiplication, inverse, division, enchaînements. Niveau 3e : fraction irréductible, problèmes de brevet. Sources : BO cycle 3 (2025), « Les fractions » ; BO cycle 4 (2026), « Nombres rationnels » (5e) ; BO cycle 4 (2020), « Nombres et calculs » (4e et 3e) ; voir docs/references.';
CHAPTERS.frac.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre. Les leçons sont rangées selon ta classe. Tu connais déjà un sujet ? Touche « Je connais déjà » dans la leçon.';
CHAPTERS.frac.course = [
  { id: 'f1', level: '6e', title: 'La fraction comme quotient', goal: 'Compléter 7 × … = 5', pages: [
    { t: 'text', k: 'goal', html: 'Une fraction n’est pas seulement une part de gâteau : c’est aussi le <strong>résultat exact d’une division</strong>.<br>Tu sauras compléter une multiplication à trou avec une fraction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel nombre complète l’égalité : 4 × … = 28 ?', c: ['7', '6', '24', '32'], a: 0, e: 'On divise 28 par 4 : 28 ÷ 4 = 7, donc 4 × 7 = 28.' },
      { p: 'Dans la fraction 3/5, quel est le dénominateur ?', c: ['5', '3', '8', '2'], a: 0, e: 'Le dénominateur est le nombre écrit sous la barre de fraction : c’est 5.' }] },
    { t: 'text', k: 'discover', title: 'Partager 3 m', html: 'On coupe une ficelle de 3 m en 4 morceaux égaux.<br>① La longueur d’un morceau est le résultat de la division : 3 ÷ 4.<br>② En fraction, ce nombre s’écrit 3/4. Ici : 3 ÷ 4 = 0,75.<br>③ Les 4 morceaux refont 3 m :<br>4 × 3/4 = 3.', bar: { m: 'frac', n: 4, lit: 1, top: '3 m', labels: ['3/4'] } },
    { t: 'steps', title: '7 × … = 5', intro: 'Complète l’égalité : <strong>7 × … = 5</strong>.', steps: [
      'Le nombre cherché est le <strong>quotient</strong> de 5 par 7.',
      'La division de 5 par 7 ne s’arrête jamais : il n’y a pas d’écriture décimale exacte.',
      'On écrit donc la fraction exacte : <strong>5/7</strong>.',
      'On vérifie avec la définition : 7 × 5/7 = 5.'] },
    { t: 'try', spec: { frac: 'quotient' }, stepQ: true, label: 'À toi : écris le quotient' },
    { t: 'text', k: 'proof', title: 'Le quotient', html: '<em>Définition, vérifiée sur un exemple puis admise pour tous les entiers (avec b ≠ 0).</em><br>La division est l’opération inverse de la multiplication.<br>Exemple : 3 ÷ 4 = 0,75 et 4 × 0,75 = 3.<br>Le quotient a/b est le résultat exact de a ÷ b : c’est le nombre tel que b × a/b = a.' },
    { t: 'text', k: 'trap', html: '<strong>Ne confonds pas le numérateur et le dénominateur !</strong><br>Pour 7 × … = 3, on cherche 3 ÷ 7 : c’est 3/7, et non 7/3.<br>Contre-exemple : 7 × 7/3 = 49/3, soit plus de 16. Ce n’est pas 3.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'La fraction a/b est le résultat exact de la {{a}} de a par b, avec b différent de {{b}}.', blanks: { a: 'division', b: 'zéro' }, distract: ['multiplication', 'soustraction', 'un'], ex: 'Ex. : 3/4 = 3 ÷ 4 = 0,75.' },
      { text: 'Le quotient a/b est le nombre qui, multiplié par {{a}}, donne {{b}}.', blanks: { a: 'b', b: 'a' }, distract: ['1', '10', 'a + b'], ex: 'Ex. : 7 × 5/7 = 5.' },
      { text: 'Quand la division ne s’arrête jamais, le quotient n’a pas d’écriture {{a}} exacte : on garde la {{b}}.', blanks: { a: 'décimale', b: 'fraction' }, distract: ['fractionnaire', 'division', 'somme'], ex: 'Ex. : 5 ÷ 3 = 1,666… donc la valeur exacte est 5/3.' }] },
    { t: 'cahier', title: 'Bilan : la fraction comme quotient', lines: [
      '<strong>Titre :</strong> La fraction comme quotient.',
      'a et b sont deux entiers, avec [[b ≠ 0]].',
      '① [[a/b]] est le [[quotient]] exact de a par b.',
      '② C’est le nombre tel que [[b × a/b = a]].',
      '③ a/b peut être entier, décimal ou [[non décimal]].',
      'Ex. : 6/2 = 3 ; 3/4 = 0,75 ; 3 × 5/3 = 5.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel nombre complète exactement 9 × … = 4 ?', c: ['4/9', '9/4', '5', '4/13'], a: 0, e: 'Le quotient exact de 4 par 9 s’écrit 4/9, car 9 × 4/9 = 4.' },
      { p: 'Combien vaut 11 × 7/11 ?', c: ['7', '11', '77', '7/121'], a: 0, e: 'Par définition du quotient, multiplier 7/11 par 11 redonne 7.' },
      { p: 'Laquelle de ces fractions n’est PAS un nombre décimal ?', c: ['2/3', '3/4', '7/2', '12/3'], a: 0, e: 'La division de 2 par 3 ne s’arrête jamais, alors que 3/4 = 0,75, 7/2 = 3,5 et 12/3 = 4.' }] }
  ] },

  { id: 'f1b', level: '6e', title: 'Demi-droite graduée et segment', goal: 'Placer 7/4', pages: [
    { t: 'text', k: 'goal', html: 'Une fraction est un nombre qui a sa place précise sur une <strong>demi-droite graduée</strong>.<br>Tu sauras la placer et partager un segment en parts égales.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'On partage une bande de 1 m en 5 parts égales. Quelle fraction de mètre mesure une part ?', c: ['1/5', '5/1', '1/4', '1/6'], a: 0, e: 'Une part sur 5 parts égales mesure un cinquième de mètre, soit 1/5.' },
      { p: 'On partage une ficelle de 3 m en 4 morceaux égaux. Quelle fraction de mètre mesure un morceau ?', c: ['3/4', '4/3', '1/4', '3/7'], a: 0, e: 'Un morceau représente 1/4 de la ficelle, mais on demande sa longueur en mètres : 3 ÷ 4 = 3/4 m. On peut couper chaque mètre en 4 : un morceau reçoit 3 quarts de mètre.' }] },
    { t: 'text', k: 'discover', title: 'Placer 7/4', html: '① Le dénominateur est 4 : on partage chaque unité en 4 intervalles égaux.<br>② Chaque intervalle vaut 1/4 (un quart d’unité).<br>③ Le numérateur est 7 : on avance de 7 intervalles à partir de 0.', bar: { m: 'frac', line: { den: 4, max: 2, mark: 7, arcs: 7 } } },
    { t: 'steps', title: 'Lire une abscisse', intro: 'Lis la fraction repérée par le point M, placé <strong>2 graduations après 1</strong> quand l’unité est partagée en 5 intervalles.', steps: [
      'Entre 0 et 1, on compte 5 intervalles égaux : le dénominateur est 5.',
      'De 0 à 1, il y a déjà 5 intervalles : le nombre 1 correspond à 5/5.',
      'De 1 à M, on avance encore de 2 intervalles : 5 + 2 = 7 intervalles depuis 0.',
      'L’abscisse du point M est <strong>7/5</strong>.'], bar: { m: 'frac', line: { den: 5, max: 2, points: [{ i: 7, l: 'M' }], arcs: [5, 2] } } },
    { t: 'steps', title: 'Graduer un segment', intro: 'Gradue [AB], long de 3 cm, en <strong>5 parts égales</strong>.', steps: [
      'Pour 2, 4 ou 8 parts, un pliage en deux répété suffit. Pour 5 parts, on utilise un <strong>guide-âne</strong> (droites parallèles régulièrement espacées).',
      'On place A sur la droite 0 et B sur la droite 5 : les droites coupent le segment en 5 parts égales.',
      'Une part mesure le quotient de 3 par 5 : 3/5 cm.',
      'Depuis A, les graduations indiquent 3/5, 6/5, 9/5, 12/5 et 15/5 (soit 3 cm).'], bar: { m: 'frac', guide: { parts: 5, total: '3 cm', labels: ['', '3/5', '6/5', '9/5', '12/5', ''] } } },
    { t: 'try', spec: { frac: 'read' }, stepQ: true, label: 'À toi : lis l’abscisse' },
    { t: 'try', spec: { frac: 'place' }, label: 'À toi : trouve le point' },
    { t: 'try', spec: { frac: 'segment' }, stepQ: true, label: 'À toi : gradue le segment' },
    { t: 'text', k: 'proof', title: 'Deux démarches, un point', html: '<em>Propriété vérifiée sur un exemple (le partage régulier avec le guide-âne est admis en 6e ; il sera démontré plus tard au collège).</em><br>Partager un segment de longueur 3 en 4 parts égales donne une part égale à 3 ÷ 4, soit 3/4.<br>En quarts, 3 intervalles de 1/4 mesurent aussi 3 × 1/4 = 3/4.' },
    { t: 'text', k: 'trap', html: 'Compte les <strong>intervalles</strong>, jamais les graduations (les traits) !<br>Contre-exemple : entre 0 et 1, avec 3 graduations, l’unité est coupée en 4 intervalles égaux. Ce sont des quarts, pas des tiers.', bar: { m: 'frac', top: '3 graduations, mais 4 intervalles', line: { den: 4, max: 1, arcs: 4 } } },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Sur une demi-droite graduée, le {{a}} indique le nombre d’{{b}} égaux dans une unité.', blanks: { a: 'dénominateur', b: 'intervalles' }, distract: ['numérateur', 'extrémités', 'entiers'], ex: 'Ex. : pour placer 7/4, on partage chaque unité en 4 parts égales.' },
      { text: 'À partir de 0, on avance du nombre d’intervalles indiqué par le {{a}}.', blanks: { a: 'numérateur' }, distract: ['dénominateur', 'quotient', 'reste'], ex: 'Ex. : pour 7/4, on avance de 7 intervalles à partir de 0.' },
      { text: 'Pour graduer un segment en 5 ou 7 parts égales sans règle graduée, on utilise un {{a}}.', blanks: { a: 'guide-âne' }, distract: ['quotient', 'rapporteur', 'pliage'], ex: 'Ex. : un segment de 3 cm partagé en 5 donne des parts de 3/5 cm.' }] },
    { t: 'cahier', title: 'Bilan : demi-droite graduée et segment', lines: [
      '<strong>Titre :</strong> Demi-droite graduée et segment.',
      '① Le [[dénominateur]] donne le nombre d’[[intervalles]] égaux dans une unité.',
      '② Le [[numérateur]] donne le nombre d’intervalles à partir de [[zéro]].',
      '③ Pour graduer un segment : [[pliage]] (en 2, 4 ou 8) ou [[guide-âne]].',
      '⚠️ On compte les intervalles, jamais les graduations (les traits) !',
      'Ex. : pour 7/4, l’unité est partagée en [[4]] intervalles et on avance de [[7]] intervalles.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Entre 0 et 1, il y a 3 graduations (petits traits) régulièrement espacées. Quelle est la valeur d’un intervalle ?', c: ['1/4', '1/3', '1/2', '1/5'], a: 0, e: 'Trois graduations découpent l’unité en 4 intervalles égaux : chacun vaut 1/4.' },
      { p: 'Chaque unité est partagée en 6 intervalles égaux. Quelle fraction se trouve 1 graduation après 1 ?', c: ['7/6', '1/6', '2/6', '6/7'], a: 0, e: 'Le nombre 1 correspond à 6/6. À la graduation suivante, on lit 7/6.' },
      { p: 'On partage [AB], long de 4 cm, en 5 parts égales. Quelle fraction de cm indique la 2e graduation après A ?', c: ['8/5', '2/5', '4/5', '6/5'], a: 0, e: 'Une part mesure 4/5 cm : 2 parts mesurent 2 × 4/5 = 8/5 cm.' }] }
  ] },

  { id: 'f2', level: '6e', title: 'Fractions égales et simplification', goal: '15/20 = 3/4', pages: [
    { t: 'text', k: 'goal', html: 'Une même quantité peut s’écrire avec plusieurs fractions différentes.<br>Tu sauras fabriquer des <strong>fractions égales</strong> et <strong>simplifier</strong> une fraction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Par quel nombre multiplie-t-on 4 pour obtenir 28 ?', c: ['7', '6', '8', '24'], a: 0, e: 'Dans la table de 4 : 4 × 7 = 28.' },
      { p: 'Quel nombre est divisible à la fois par 2 et par 5 ?', c: ['30', '25', '18', '12'], a: 0, e: 'Un nombre divisible par 2 et par 5 se termine par 0, comme 30.' }] },
    { t: 'text', k: 'discover', title: 'Compléter 2/3 = ⟦…|12⟧', html: '① Pour passer de 3 à 12, on multiplie par 4 : 3 × 4 = 12.<br>② On multiplie aussi le numérateur par 4 : 2 × 4 = 8.<br>③ On obtient une fraction égale : 2/3 = 8/12.', bar: [{ m: 'frac', n: 3, lit: 2, top: '2/3' }, { m: 'frac', n: 12, lit: 8, top: '8/12' }] },
    { t: 'steps', title: 'Simplifier 15/20', steps: [
      'On cherche un <strong>diviseur commun</strong> à 15 et 20.',
      '15 et 20 se terminent par 5 ou 0 : ils sont divisibles par 5.',
      'On divise le numérateur et le dénominateur par 5 : 15 ÷ 5 = 3 et 20 ÷ 5 = 4.',
      'On obtient la fraction simplifiée : <strong>15/20 = 3/4</strong>.'] },
    { t: 'try', spec: { frac: 'equal' }, stepQ: true, label: 'À toi : complète l’égalité' },
    { t: 'try', spec: { frac: 'simplify' }, stepQ: true, label: 'À toi : simplifie' },
    { t: 'text', k: 'proof', title: 'Pourquoi 2/3 = 4/6', html: '<em>Propriété vérifiée sur une représentation (la démonstration générale sera vue au cycle 4).</em><br>On recoupe chaque tiers en 2 : il y a 2 fois plus de parts (3 × 2 = 6) et 2 fois plus de parts colorées (2 × 2 = 4). La longueur colorée ne change pas.', bar: [{ m: 'frac', n: 3, lit: 2, top: '2/3' }, { m: 'frac', n: 6, lit: 4, top: '4/6' }] },
    { t: 'text', k: 'trap', html: 'On n’a <strong>jamais</strong> le droit d’ajouter un même nombre au numérateur et au dénominateur, ni de le soustraire !<br>Contre-exemple : 1/2 = 0,5. En ajoutant 2 au numérateur et au dénominateur, on obtient 3/4 = 0,75. Or 0,5 ≠ 0,75.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour obtenir une fraction égale, on peut {{a}} le numérateur et le dénominateur par un {{b}} nombre non nul.', blanks: { a: 'multiplier', b: 'même' }, distract: ['augmenter', 'diminuer', 'autre'], ex: 'Ex. : 2/3 = ⟦2 × 4|3 × 4⟧ = 8/12.' },
      { text: 'Simplifier une fraction, c’est {{a}} le numérateur et le dénominateur par un même nombre, pour obtenir des nombres plus {{b}}.', blanks: { a: 'diviser', b: 'petits' }, distract: ['retrancher', 'grands', 'augmenter'], ex: 'Ex. : 15/20 = ⟦15 ÷ 5|20 ÷ 5⟧ = 3/4.' }] },
    { t: 'cahier', title: 'Bilan : fractions égales', lines: [
      '<strong>Titre :</strong> Fractions égales et simplification.',
      'Une fraction ne change pas si on [[multiplie]] ou si on [[divise]]',
      'le numérateur et le dénominateur par un [[même nombre non nul]].',
      '⚠️ Jamais d’addition ni de soustraction !',
      'Ex. : 2/3 = [[8/12]] (en multipliant par 4).',
      'Ex. : 15/20 = [[3/4]] (en divisant par 5).'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelles fractions sont égales à 3/4 ?', c: ['6/8', '15/20', '9/12', '4/3'], a: [0, 1, 2], e: 'Les trois se simplifient en 3/4.' },
      { p: 'Complète l’égalité : 7/4 = ⟦35|…⟧', c: ['20', '32', '28', '16'], a: 0, e: 'On a multiplié 7 par 5 pour obtenir 35, donc on calcule 4 × 5 = 20.' },
      { p: 'Quelle est la forme simplifiée de 24/30 ?', c: ['4/5', '12/10', '3/4', '2/3'], a: 0, e: 'On divise par 6 : 24 ÷ 6 = 4 et 30 ÷ 6 = 5.' }] }
  ] },

  { id: 'f3', level: '6e', title: 'Entier + fraction et encadrement', goal: '17/5 = 3 + 2/5', pages: [
    { t: 'text', k: 'goal', html: 'Quand le numérateur dépasse le dénominateur, la fraction contient des <strong>unités entières</strong>.<br>Tu sauras l’écrire sous la forme entier + fraction, puis l’encadrer entre deux entiers consécutifs.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Division euclidienne de 17 par 5 : quels sont le quotient et le reste ?', c: ['quotient 3, reste 2', 'quotient 2, reste 7', 'quotient 4, reste 3', 'quotient 3, reste 5'], a: 0, e: '17 = 5 × 3 + 2, et le reste 2 est bien inférieur à 5.' },
      { p: 'Combien vaut la fraction 12/4 ?', c: ['3', '4', '8', '16'], a: 0, e: 'Douze quarts valent 12 ÷ 4 = 3 unités entières.' }] },
    { t: 'text', k: 'discover', title: 'Décomposer 17/5', html: '① Combien de fois 5 rentre dans 17 ? On a 17 = 5 × 3 + 2.<br>② Il y a 3 unités entières et il reste 2 cinquièmes.<br>③ On écrit 17/5 = 3 + 2/5 : c’est un <strong>nombre mixte</strong> (entier + fraction).<br>Donc 3 < 17/5 < 4.', bar: { m: 'frac', line: { den: 5, max: 4, mark: 17 } } },
    { t: 'steps', title: 'Décomposer 23/4', intro: 'Écris <strong>23/4</strong> en entier + fraction, puis encadre-le.', steps: [
      'Division euclidienne de 23 par 4 : 23 = 4 × 5 + 3.',
      'Le quotient 5 donne le nombre d’unités entières.',
      'Le reste 3 donne le numérateur restant : 23/4 = 5 + 3/4.',
      'Comme 3/4 est inférieur à 1, on obtient : <strong>5 < 23/4 < 6</strong>.'] },
    { t: 'try', spec: { frac: 'mixed' }, stepQ: true, label: 'À toi : décompose' },
    { t: 'text', k: 'proof', title: 'Pourquoi 23/4 = 5 + 3/4', html: '<em>Propriété vérifiée sur un exemple (division euclidienne).</em><br>Comme 23 = 4 × 5 + 3, on partage 23 quarts en 20 quarts et 3 quarts : 23/4 = 20/4 + 3/4.<br>Or 20/4 = 5, et 3/4 est inférieur à 1 (car 3 < 4).<br>Donc 23/4 = 5 + 3/4.' },
    { t: 'text', k: 'trap', html: 'La fraction restante doit être <strong>inférieure à 1</strong> !<br>Contre-exemple : écrire 19/5 = 2 + 9/5 est exact, mais 9/5 dépasse encore 1.<br>On prend le plus grand quotient : 19 = 5 × 3 + 4, donc 19/5 = 3 + 4/5.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour décomposer une fraction supérieure à 1, on fait la division {{a}} du numérateur par le dénominateur.', blanks: { a: 'euclidienne' }, distract: ['décimale', 'à virgule', 'exacte'], ex: 'Ex. : pour 17/5, on écrit 17 = 5 × 3 + 2.' },
      { text: 'Le {{a}} donne le nombre entier et le {{b}} donne le numérateur de la fraction restante.', blanks: { a: 'quotient', b: 'reste' }, distract: ['diviseur', 'dénominateur', 'produit'], ex: 'Ex. : 17/5 = 3 + 2/5.' },
      { text: 'La fraction est alors comprise entre le quotient et l’entier {{a}}.', blanks: { a: 'suivant' }, distract: ['précédent', 'double', 'opposé'], ex: 'Ex. : 3 < 17/5 < 4.' }] },
    { t: 'cahier', title: 'Bilan : entier + fraction', lines: [
      '<strong>Titre :</strong> Entier + fraction et encadrement.',
      '① On fait la [[division euclidienne]] du numérateur par le dénominateur.',
      '② Le [[quotient]] donne les unités entières ; le [[reste]] devient le numérateur.',
      '③ La fraction est comprise entre le quotient et l’entier [[suivant]].',
      'Ex. : 23 = 4 × 5 + 3, donc 23/4 = [[5 + 3/4]].',
      'Encadrement : [[5 < 23/4 < 6]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Comment s’écrit 19/4 sous la forme entier + fraction inférieure à 1 ?', c: ['4 + 3/4', '3 + 4/4', '4 + 19/4', '5 + 1/4'], a: 0, e: '19 = 4 × 4 + 3, donc 19/4 = 4 + 3/4.' },
      { p: 'Entre quels entiers est comprise 25/6 ?', c: ['4 et 5', '3 et 4', '5 et 6', '6 et 7'], a: 0, e: '25 = 6 × 4 + 1, donc 25/6 = 4 + 1/6.' },
      { p: 'Quelle fraction est égale à 3 + 2/7 ?', c: ['23/7', '5/7', '32/7', '14/7'], a: 0, e: '3 unités font 21/7, et 21/7 + 2/7 = 23/7.' }] }
  ] },

  { id: 'f4', level: '6e', title: 'Calculer une fraction d’un nombre', goal: '2/5 de 60 €', pages: [
    { t: 'text', k: 'goal', html: 'Calculer une fraction d’un nombre, c’est <strong>multiplier</strong> cette fraction par ce nombre.<br>Tu sauras calculer 2/5 de 60 € en choisissant l’ordre de calcul le plus malin.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien vaut un quart de 24 billes ?', c: ['6 billes', '4 billes', '12 billes', '20 billes'], a: 0, e: 'Un quart de 24 : 24 ÷ 4 = 6.' },
      { p: 'Combien vaut 3 × 1/5 ?', c: ['3/5', '3/15', '4/5', '1/15'], a: 0, e: 'Trois fois un cinquième, c’est trois cinquièmes : 3/5.' }] },
    { t: 'text', k: 'discover', title: '2/5 de 60 €', html: '① « 2/5 de 60 » s’écrit avec une multiplication : 2/5 × 60.<br>② On cherche un cinquième : 60 ÷ 5 = 12.<br>③ On prend 2 parts : 2 × 12 = 24.<br>Donc 2/5 × 60 = 24, soit 24 €.', bar: { m: 'frac', n: 5, lit: 2, top: '60 €', labels: ['12', '12', '12', '12', '12'] } },
    { t: 'steps', title: '5/4 × 3', intro: 'Calcule <strong>5/4 × 3</strong> (3 n’est pas un multiple de 4).', steps: [
      '3 n’est pas un multiple de 4 : diviser d’abord donne un nombre à virgule.',
      'On multiplie d’abord le numérateur par 3 : 5 × 3 = 15.',
      'On garde le dénominateur 4 : <strong>5/4 × 3 = 15/4</strong>.',
      'En écriture décimale : 15 ÷ 4 = 3,75.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Quand le nombre entier est un multiple du dénominateur (dans sa table), <strong>divise en premier</strong> !<br>Pour 3/7 × 42 : 42 ÷ 7 = 6, puis 3 × 6 = 18.<br>C’est bien plus rapide que 3 × 42 = 126, puis 126 ÷ 7.' },
    { t: 'try', spec: { frac: 'of' }, stepQ: true, label: 'À toi : calcule la fraction' },
    { t: 'text', k: 'proof', title: 'Deux chemins, un résultat', html: '<em>Propriété vérifiée sur un exemple (dénominateur non nul).</em><br>Prendre 2/5 de 60, c’est prendre 2 fois un cinquième de 60 : 2 × 12 = 24.<br>On trouve le même résultat avec ⟦2 × 60|5⟧ = 120/5 = 24.' },
    { t: 'text', k: 'trap', html: 'Ne multiplie <strong>jamais</strong> le dénominateur par l’entier !<br>Contre-exemple : 3 × 2/5 = 6/5, et non 6/15.<br>En effet 6/15 = 2/5 : la fraction n’aurait même pas grandi.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Calculer une fraction d’un nombre revient à {{a}} la fraction par ce {{b}}.', blanks: { a: 'multiplier', b: 'nombre' }, distract: ['diviser', 'ajouter', 'dénominateur'], ex: 'Ex. : 3/4 de 28 = 3/4 × 28.' },
      { text: 'Pour calculer a/b × c, on {{a}} d’abord c par b quand le quotient est entier, puis on multiplie par {{b}}.', blanks: { a: 'divise', b: 'a' }, distract: ['multiplie', 'b', 'c'], ex: 'Ex. : 28 ÷ 4 = 7, puis 3 × 7 = 21.' }] },
    { t: 'cahier', title: 'Bilan : fraction d’un nombre', lines: [
      '<strong>Titre :</strong> Calculer une fraction d’un nombre.',
      'Prendre [[a/b]] d’un nombre c, c’est calculer [[a/b × c]].',
      '① Si c est multiple de b : on [[divise]] par b, puis on multiplie par a.',
      '② Sinon : on multiplie a par c, et on [[garde]] le dénominateur b.',
      'Ex. : 2/5 × 60 = 2 × 12 = [[24]].',
      'Ex. : 5/4 × 3 = [[15/4]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut 3/4 de 32 € ?', c: ['24 €', '8 €', '12 €', '28 €'], a: 0, e: '32 ÷ 4 = 8, puis 3 × 8 = 24.' },
      { p: 'Combien vaut 7 × 2/3 ?', c: ['14/3', '14/21', '9/3', '2/21'], a: 0, e: 'On multiplie seulement le numérateur : 7 × 2 = 14, donc 14/3.' },
      { p: 'Quel calcul donne le même résultat que 4/7 × 35 ?', c: ['4 × (35 ÷ 7)', '(35 ÷ 4) × 7', '4 ÷ (35 × 7)', '35 + 4/7'], a: 0, e: 'On divise d’abord : 35 ÷ 7 = 5, puis 4 × 5 = 20.' }] }
  ] },

  { id: 'f5', level: '6e', title: 'Comparer des fractions', goal: '3 réflexes sans calcul', pages: [
    { t: 'text', k: 'goal', html: 'Trois réflexes simples permettent de comparer très vite deux fractions.<br>Tu sauras repérer le bon réflexe en un coup d’œil.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Parmi ces fractions, laquelle est égale à 1 ?', c: ['7/7', '7/1', '1/7', '7/10'], a: 0, e: 'Quand le numérateur et le dénominateur sont égaux (non nuls), la fraction vaut 1.' },
      { p: 'La fraction 9/5 est-elle plus grande ou plus petite que 1 ?', c: ['Plus grande que 1', 'Plus petite que 1', 'Égale à 1', 'On ne peut pas savoir'], a: 0, e: '9 est supérieur à 5 : 9/5 dépasse une unité entière (5/5).' }] },
    { t: 'text', k: 'discover', title: 'Trois réflexes', html: '① Même dénominateur : les parts ont la même taille. 7/9 > 5/9.<br>② Même numérateur : plus le dénominateur est grand, plus la part est petite. 3/4 > 3/8.<br>③ Comparer à 1 : 7/8 < 1 < 10/9.', bar: [{ m: 'frac', n: 4, lit: 3, top: '3/4' }, { m: 'frac', n: 8, lit: 3, top: '3/8' }] },
    { t: 'steps', title: 'Ranger trois fractions', intro: 'Range dans l’ordre croissant : <strong>5/8 ; 9/8 ; 5/6</strong>.', steps: [
      'On compare à 1 : seule 9/8 dépasse 1. C’est la plus grande.',
      'Il reste 5/8 et 5/6 : elles ont le même numérateur.',
      'Des huitièmes sont plus petits que des sixièmes, donc 5/8 < 5/6.',
      'Ordre croissant : <strong>5/8 < 5/6 < 9/8</strong>.'] },
    { t: 'try', spec: { frac: 'compare' }, label: 'À toi : compare' },
    { t: 'text', k: 'proof', title: 'Pourquoi 4/5 > 4/9', html: '<em>Propriété vérifiée sur un exemple (partage d’une même unité).</em><br>Un gâteau coupé en 5 parts égales donne des parts plus grandes que coupé en 9. Donc 1/5 > 1/9.<br>En prenant 4 parts de chaque : 4/5 > 4/9.' },
    { t: 'text', k: 'trap', html: 'Avec le même numérateur, l’ordre <strong>s’inverse</strong> !<br>Contre-exemple : 8 est plus grand que 3, mais 1/8 est plus petit que 1/3.<br>Plus on coupe en beaucoup de parts, plus chaque part est petite.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Si deux fractions ont le même {{a}}, la plus grande a le plus {{b}} numérateur.', blanks: { a: 'dénominateur', b: 'grand' }, distract: ['numérateur', 'petit', 'simple'], ex: 'Ex. : 7/9 > 5/9 car 7 > 5.' },
      { text: 'Si deux fractions ont le même {{a}}, la plus grande a le plus {{b}} dénominateur.', blanks: { a: 'numérateur', b: 'petit' }, distract: ['dénominateur', 'grand', 'long'], ex: 'Ex. : 3/4 > 3/7 car 4 < 7.' },
      { text: 'Une fraction est inférieure à {{a}} quand son numérateur est plus {{b}} que son dénominateur.', blanks: { a: '1', b: 'petit' }, distract: ['0', 'grand', 'proche'], ex: 'Ex. : 7/8 < 1 et 10/9 > 1, donc 7/8 < 10/9.' }] },
    { t: 'cahier', title: 'Bilan : comparer (3 réflexes)', lines: [
      '<strong>Titre :</strong> Comparer des fractions.',
      '① Même dénominateur : la plus grande a le plus [[grand]] numérateur.',
      '② Même numérateur : la plus grande a le plus [[petit]] dénominateur.',
      '③ Numérateur plus petit que le dénominateur : la fraction est inférieure à [[1]].',
      'Ex. : [[7/9 > 5/9]] ; [[3/4 > 3/7]] ; [[7/8 < 1 < 10/9]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle est la plus grande fraction entre 5/7 et 5/9 ?', c: ['5/7', '5/9', 'Elles sont égales', 'On ne peut pas savoir'], a: 0, e: 'Même numérateur : des septièmes sont plus grands que des neuvièmes.' },
      { p: 'Quelle comparaison est vraie ?', c: ['11/12 < 4/3', '11/12 > 4/3', '11/12 = 4/3', '4/3 < 1'], a: 0, e: '11/12 est inférieur à 1 et 4/3 est supérieur à 1.' },
      { p: 'Quelle liste est rangée dans l’ordre croissant ?', c: ['3/8 < 3/5 < 7/6', '3/5 < 3/8 < 7/6', '7/6 < 3/8 < 3/5', '3/8 < 7/6 < 3/5'], a: 0, e: '3/8 < 3/5 (même numérateur), toutes deux inférieures à 1, puis 7/6 > 1.' }] }
  ] },

  { id: 'f6', level: '6e', title: 'Additionner et soustraire', goal: '2/5 + 3/10', pages: [
    { t: 'text', k: 'goal', html: 'Pour additionner ou soustraire des fractions, les parts doivent avoir la <strong>même taille</strong>.<br>Tu sauras le faire quand un dénominateur est un multiple de l’autre.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien vaut 3/7 + 2/7 ?', c: ['5/7', '5/14', '6/7', '1/7'], a: 0, e: '3 septièmes plus 2 septièmes font 5 septièmes.' },
      { p: 'Complète l’égalité : 2/3 = ⟦…|12⟧', c: ['8', '6', '11', '4'], a: 0, e: 'On a multiplié 3 par 4, donc on calcule 2 × 4 = 8.' }] },
    { t: 'text', k: 'discover', title: '2/5 + 3/10', html: '① 10 est un multiple de 5 (dans la table de 5) : on choisit 10 comme dénominateur commun.<br>② On transforme : 2/5 = ⟦2 × 2|5 × 2⟧ = 4/10.<br>③ On additionne les numérateurs et on garde 10 :<br>4/10 + 3/10 = 7/10.', bar: { m: 'frac', n: 10, lit: 4, lit2: 3, top: '4/10 + 3/10' } },
    { t: 'steps', title: '5/4 − 3/8', steps: [
      'On repère le multiple : 8 = 4 × 2, donc on met tout sur 8.',
      'On multiplie le numérateur et le dénominateur par 2 : 5/4 = 10/8.',
      'On soustrait les numérateurs et on garde 8 : 10/8 − 3/8 = 7/8.',
      'Le résultat est <strong>7/8</strong>.'] },
    { t: 'text', k: 'discover', title: 'Avec un entier', html: 'On remplace l’entier par une fraction de même dénominateur.<br>Exemple : 1 = 5/5, donc 1 − 2/5 = 5/5 − 2/5 = 3/5.<br>Exemple : 2 = 8/4, donc 2 + 3/4 = 8/4 + 3/4 = 11/4.' },
    { t: 'try', spec: { frac: 'addsub' }, stepQ: true, label: 'À toi : calcule' },
    { t: 'text', k: 'proof', title: 'Compter des parts', html: '<em>Propriété vérifiée sur un exemple (parts de même taille).</em><br>Calculer 3/7 + 2/7, c’est compter 3 septièmes et 2 septièmes : 5 septièmes.<br>Si les dénominateurs diffèrent, on passe d’abord par une fraction égale.', bar: { m: 'frac', n: 7, lit: 3, lit2: 2, top: '3/7 + 2/7' } },
    { t: 'text', k: 'trap', html: 'On n’additionne <strong>jamais</strong> les dénominateurs !<br>Contre-exemple : une moitié plus une moitié font un entier : 1/2 + 1/2 = 1.<br>En additionnant les dénominateurs, on trouverait 2/4, soit une moitié : c’est faux.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour additionner ou soustraire deux fractions, elles doivent d’abord avoir le même {{a}}.', blanks: { a: 'dénominateur' }, distract: ['numérateur', 'résultat', 'quotient'], ex: 'Ex. : pour 2/5 + 3/10, on transforme 2/5 en 4/10.' },
      { text: 'On calcule seulement avec les {{a}} et on {{b}} le dénominateur commun.', blanks: { a: 'numérateurs', b: 'garde' }, distract: ['dénominateurs', 'additionne', 'multiplie'], ex: 'Ex. : 4/10 + 3/10 = 7/10.' }] },
    { t: 'cahier', title: 'Bilan : additionner et soustraire', lines: [
      '<strong>Titre :</strong> Additionner et soustraire des fractions.',
      '① On met les deux fractions au [[même dénominateur]].',
      '② On calcule avec les [[numérateurs]] uniquement.',
      '③ On [[garde]] le dénominateur commun.',
      '⚠️ On n’additionne jamais les dénominateurs !',
      'Ex. : 5/4 − 3/8 = [[10/8]] − 3/8 = [[7/8]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut 1/3 + 5/6 ?', c: ['7/6', '6/9', '6/6', '2/6'], a: 0, e: '1/3 = 2/6, puis 2/6 + 5/6 = 7/6.' },
      { p: 'Combien vaut 2/3 − 1/12 ?', c: ['7/12', '1/9', '1/12', '9/12'], a: 0, e: '2/3 = 8/12, puis 8/12 − 1/12 = 7/12.' },
      { p: 'Combien vaut 1 − 3/7 ?', c: ['4/7', '2/7', '3/6', '4/1'], a: 0, e: '1 = 7/7, puis 7/7 − 3/7 = 4/7.' }] }
  ] },

  { id: 'f7', level: '5e', title: 'Additionner et soustraire : cas général', goal: '3/8 + 5/6', pages: [
    { t: 'text', k: 'goal', html: 'Quand aucun des deux dénominateurs n’est un multiple de l’autre, il faut <strong>transformer les deux fractions</strong>.<br>Tu sauras trouver un dénominateur commun, puis additionner ou soustraire.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel est le plus petit multiple commun non nul à 6 et 8 ?', c: ['24', '48', '14', '12'], a: 0, e: 'Multiples de 8 : 8, 16, 24 ; multiples de 6 : 6, 12, 18, 24. Le plus petit multiple commun est 24.' },
      { p: 'Combien vaut 2/5 + 3/10 ?', c: ['7/10', '5/15', '5/10', '6/10'], a: 0, e: 'On remplace 2/5 par 4/10, puis on calcule : 4/10 + 3/10 = 7/10.' }] },
    { t: 'text', k: 'discover', title: '3/8 + 5/6', html: '① On cherche le plus petit multiple commun à 8 et 6.<br>Multiples de 8 : 8, 16, 24.<br>Multiples de 6 : 6, 12, 18, 24. C’est 24.<br>② On met les deux fractions sur 24 :<br>3/8 = ⟦3 × 3|8 × 3⟧ = 9/24 et 5/6 = ⟦5 × 4|6 × 4⟧ = 20/24.<br>③ On additionne les numérateurs et on conserve 24 :<br>9/24 + 20/24 = 29/24.', bar: [{ m: 'frac', n: 24, lit: 9, lit2: 15, top: '9/24 + 20/24' }, { m: 'frac', n: 24, lit2: 5, top: 'En tout : 29/24' }] },
    { t: 'steps', title: '5/12 − 2/9', intro: 'Calcule <strong>5/12 − 2/9</strong>.', steps: [
      'Multiples de 12 : 12, 24, 36. Multiples de 9 : 9, 18, 27, 36. Le plus petit dénominateur commun est 36.',
      'On transforme la première fraction : 5/12 = ⟦5 × 3|12 × 3⟧ = 15/36.',
      'On transforme la seconde fraction : 2/9 = ⟦2 × 4|9 × 4⟧ = 8/36.',
      'On soustrait les numérateurs : <strong>15/36 − 8/36 = 7/36</strong>.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Pour trouver le plus petit multiple commun, écris les multiples du <strong>plus grand</strong> dénominateur, jusqu’à trouver un multiple du plus petit.<br>Pour 12 et 9, on teste 12 (non), 24 (non), 36 (oui, car 36 = 9 × 4).<br>Inutile de multiplier 12 par 9 !' },
    { t: 'try', spec: { frac: 'addany' }, stepQ: true, label: 'À toi : calcule' },
    { t: 'text', k: 'proof', title: 'Des parts de même taille', html: '<em>Propriété vérifiée sur un exemple (égalité des fractions avec un multiplicateur non nul).</em><br>On ne peut pas additionner directement des huitièmes et des sixièmes : les parts n’ont pas la même taille.<br>Multiplier le numérateur et le dénominateur par un même nombre non nul ne change pas une fraction : 3/8 = 9/24 et 5/6 = 20/24.<br>Les parts sont alors toutes des vingt-quatrièmes : 9/24 + 20/24 = 29/24.' },
    { t: 'text', k: 'trap', html: 'N’additionne <strong>jamais</strong> les dénominateurs, même après avoir trouvé le dénominateur commun !<br>Contre-exemple : écrire 1/2 + 1/3 = 2/5 est faux, car 2/5 est plus petit que 1/2.<br>On passe sur 6 : 3/6 + 2/6 = 5/6 (et pas 5/12).' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour additionner ou soustraire deux fractions, on cherche d’abord un {{a}} commun à leurs deux dénominateurs.', blanks: { a: 'multiple' }, distract: ['diviseur', 'quotient', 'reste'], ex: 'Ex. : pour 3/8 et 5/6, on choisit 24, car 24 = 8 × 3 et 24 = 6 × 4.' },
      { text: 'On transforme chaque fraction pour obtenir le même {{a}} en multipliant le numérateur et le dénominateur par un même nombre non nul.', blanks: { a: 'dénominateur' }, distract: ['numérateur', 'produit', 'entier'], ex: 'Ex. : 3/8 = 9/24 et 5/6 = 20/24.' },
      { text: 'Ensuite, on calcule avec les {{a}} et on conserve le dénominateur commun.', blanks: { a: 'numérateurs' }, distract: ['dénominateurs', 'multiples', 'diviseurs'], ex: 'Ex. : 9/24 + 20/24 = 29/24.' }] },
    { t: 'cahier', title: 'Bilan : dénominateurs quelconques', lines: [
      '<strong>Titre :</strong> Additionner et soustraire (dénominateurs quelconques).',
      '① On cherche le plus petit [[multiple commun]] aux deux dénominateurs.',
      '② On réécrit les deux fractions avec ce [[dénominateur commun]].',
      '③ On additionne ou on soustrait les [[numérateurs]] uniquement.',
      '④ On [[conserve]] le dénominateur commun.',
      'Ex. : 5/12 − 2/9 = [[15/36]] − [[8/36]] = [[7/36]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut 1/3 + 1/4 ?', c: ['7/12', '2/7', '2/12', '7/24'], a: 0, e: 'On met sur 12 : 1/3 = 4/12 et 1/4 = 3/12, donc 4/12 + 3/12 = 7/12.' },
      { p: 'Combien vaut 5/6 − 3/8 ?', c: ['11/24', '11/48', '2/24', '29/24'], a: 0, e: 'On met sur 24 : 5/6 = 20/24 et 3/8 = 9/24, donc 20/24 − 9/24 = 11/24.' },
      { p: 'Combien vaut 3/4 + 2/5 ?', c: ['23/20', '5/9', '5/20', '17/20'], a: 0, e: 'On met sur 20 : 3/4 = 15/20 et 2/5 = 8/20, donc 15/20 + 8/20 = 23/20.' }] }
  ] },

  { id: 'f8', level: '5e', title: 'Comparer deux fractions quelconques', goal: '5/8 ou 7/12 ?', pages: [
    { t: 'text', k: 'goal', html: 'Pour comparer deux fractions quelconques ou deux proportions, tu peux parfois conclure très vite grâce à la <strong>moitié</strong> (0,5).<br>Sinon, tu utiliseras un <strong>dénominateur commun</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quelle fraction est égale à 0,5 (la moitié) ?', c: ['6/12', '5/12', '7/12', '1/5'], a: 0, e: 'La moitié de 12 est 6, donc 6/12 = 1/2 = 0,5.' },
      { p: 'Quelle fraction est la plus grande entre 5/8 et 11/9 ?', c: ['11/9', '5/8', 'Elles sont égales', 'On ne peut pas savoir'], a: 0, e: 'On compare à 1 : 5/8 est inférieur à 1 et 11/9 est supérieur à 1, donc 11/9 est plus grand.' }] },
    { t: 'text', k: 'discover', title: 'Le repère 0,5', html: 'On compare 5/12 et 7/10.<br>① La moitié de 12 est 6. Comme 5 < 6, on a 5/12 < 0,5.<br>② La moitié de 10 est 5. Comme 7 > 5, on a 7/10 > 0,5.<br>③ Sans dénominateur commun, on conclut : 5/12 < 7/10.', bar: { m: 'frac', line: { den: 60, max: 1, half: true, points: [{ i: 25, l: '5/12' }, { i: 42, l: '7/10' }] } } },
    { t: 'steps', title: 'Qui réussit le mieux ?', intro: 'Au basket, Lina réussit 5 tirs sur 8 et Tom réussit 7 tirs sur 12.', steps: [
      'On compare 5/8 et 7/12. Les deux dépassent 0,5 (car 5 > 4 et 7 > 6) : le repère 0,5 ne suffit pas.',
      'On cherche le plus petit dénominateur commun à 8 et 12 : c’est 24.',
      'On réécrit les deux fractions sur 24 : 5/8 = 15/24 et 7/12 = 14/24.',
      'Comme 15 > 14, on a <strong>5/8 > 7/12</strong> : Lina a la meilleure proportion.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Pour tester en 2 secondes si une fraction dépasse 0,5, compare le <strong>double du numérateur</strong> au dénominateur !<br>Pour 4/9 : 2 × 4 = 8 et 8 < 9, donc 4/9 < 0,5.<br>Pour 5/8 : 2 × 5 = 10 et 10 > 8, donc 5/8 > 0,5.' },
    { t: 'try', spec: { frac: 'half' }, label: 'À toi : plus de la moitié ?' },
    { t: 'try', spec: { frac: 'prop' }, stepQ: true, label: 'À toi : compare' },
    { t: 'text', k: 'proof', title: 'Pourquoi 5/8 > 7/12', html: '<em>Propriété vérifiée sur un exemple (égalité des fractions, puis comparaison avec le même dénominateur).</em><br>En multipliant le numérateur et le dénominateur par un même nombre non nul, on ne change aucun des deux nombres : 5/8 = 15/24 et 7/12 = 14/24.<br>Toutes les parts sont des vingt-quatrièmes et 15 > 14 : on obtient 5/8 > 7/12.' },
    { t: 'text', k: 'trap', html: 'Ne compare <strong>jamais</strong> les numérateurs seuls quand les dénominateurs sont différents !<br>Contre-exemple : entre 5/8 et 7/12, le nombre 7 dépasse 5.<br>Pourtant 5/8 = 15/24 et 7/12 = 14/24 : c’est 5/8 la plus grande !' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour comparer vite une fraction à 0,5, on compare son numérateur à la {{a}} de son dénominateur.', blanks: { a: 'moitié' }, distract: ['somme', 'différence', 'limite'], ex: 'Ex. : pour 5/12, on calcule 12 ÷ 2 = 6. Comme 5 < 6, on a 5/12 < 0,5.' },
      { text: 'Si les repères 1 et 0,5 ne suffisent pas, on met les deux fractions au même {{a}}.', blanks: { a: 'dénominateur' }, distract: ['numérateur', 'résultat', 'quotient'], ex: 'Ex. : pour comparer 5/8 et 7/12, on les réécrit sur 24 : 15/24 et 14/24.' },
      { text: 'Avec le même dénominateur, la plus grande fraction est celle qui a le plus grand {{a}}.', blanks: { a: 'numérateur' }, distract: ['dénominateur', 'diviseur', 'reste'], ex: 'Ex. : 15 > 14, donc 15/24 > 14/24, soit 5/8 > 7/12.' }] },
    { t: 'cahier', title: 'Bilan : comparer (cas général)', lines: [
      '<strong>Titre :</strong> Comparer deux fractions quelconques.',
      '① Réflexes rapides : comparer à [[1]] ou à [[0,5]] (la moitié).',
      '② Méthode générale : mettre au [[même dénominateur]].',
      '③ Comparer ensuite les [[numérateurs]].',
      'Ex. : 5/12 < 0,5 et 7/10 > 0,5, donc [[5/12 < 7/10]].',
      'Ex. : 5/8 = 15/24 et 7/12 = 14/24, donc [[5/8 > 7/12]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Laquelle de ces fractions est supérieure à 0,5 ?', c: ['5/8', '3/7', '4/9', '5/12'], a: 0, e: 'La moitié de 8 est 4 et 5 > 4, donc 5/8 dépasse 0,5. Les trois autres sont inférieures à la moitié.' },
      { p: 'Quelle comparaison est vraie entre 3/4 et 5/6 ?', c: ['3/4 < 5/6', '3/4 > 5/6', '3/4 = 5/6', '5/6 > 1'], a: 0, e: 'On met sur 12 : 3/4 = 9/12 et 5/6 = 10/12, donc 3/4 < 5/6.' },
      { p: 'Au tir à l’arc, Noah réussit 2 flèches sur 3 et Jade réussit 7 flèches sur 10. Qui a la meilleure proportion ?', c: ['Jade', 'Noah', 'Ils ont la même proportion', 'On ne peut pas savoir'], a: 0, e: 'On met sur 30 : 2/3 = 20/30 et 7/10 = 21/30, donc Jade a une meilleure proportion.' }] }
  ] },

  { id: 'f9', level: '5e', title: 'Problèmes : part prise et part restante', goal: 'Le roman de Sarah', pages: [
    { t: 'text', k: 'goal', html: 'Quand plusieurs parts d’un même tout ont déjà été prises, on peut calculer la <strong>fraction qui reste</strong>.<br>Tu sauras ensuite retrouver la quantité de départ grâce à un <strong>schéma en barre</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'On a mangé 5/12 d’une tarte. Quelle fraction de la tarte reste-t-il ?', c: ['7/12', '5/7', '6/12', '17/12'], a: 0, e: 'La tarte entière vaut 12/12, donc il reste 12/12 − 5/12 = 7/12.' },
      { p: 'Si 3 parts égales sur 8 pèsent 150 g, combien pèse 1 part ?', c: ['50 g', '450 g', '120 g', '400 g'], a: 0, e: 'On divise 150 par 3 : 150 ÷ 3 = 50 g pour une part.' }] },
    { t: 'text', k: 'discover', title: 'Le roman de Sarah', html: 'Sarah lit 1/6 de son roman le matin, puis 5/8 du roman le soir. Il lui reste 15 pages. Combien de pages compte son roman ?<br>① Part déjà lue : 1/6 + 5/8 = 4/24 + 15/24 = 19/24.<br>② Part restante : 24/24 − 19/24 = 5/24.<br>③ 5 parts valent 15 pages : 1 part vaut 15 ÷ 5 = 3 pages.<br>Le roman compte 24 × 3 = 72 pages.', bar: { m: 'frac', n: 24, lit: 4, lit2: 15, top: 'Matin 4 parts · Soir 15 · Reste 5' } },
    { t: 'steps', title: 'Le prix d’un voyage', intro: 'On paie 1/4 du prix à la réservation, puis 2/5 du prix un mois avant. Il reste <strong>210 €</strong> à payer. Quel est le prix total ?', steps: [
      'On additionne les deux fractions déjà payées, sur 20 : 1/4 + 2/5 = 5/20 + 8/20 = 13/20.',
      'On calcule la fraction restante : 20/20 − 13/20 = 7/20.',
      'Les 7 parts restantes valent 210 €, donc 1 part vaut : 210 ÷ 7 = 30 €.',
      'Le prix total (20 parts) vaut : <strong>20 × 30 = 600 €</strong>.'] },
    { t: 'try', spec: { frac: 'rest' }, stepQ: true, label: 'À toi : que reste-t-il ?' },
    { t: 'try', spec: { frac: 'total' }, stepQ: true, label: 'À toi : retrouve le total' },
    { t: 'text', k: 'proof', title: 'Le compte est bon', html: '<em>Méthode vérifiée sur un exemple.</em><br>Le roman est partagé en 24 parts égales. On en a lu 19 : il en reste 24 − 19 = 5.<br>Ces 5 parts valent 15 pages : 1 part vaut 15 ÷ 5 = 3 pages, et le roman compte 24 × 3 = 72 pages.<br>Vérification : 1/6 de 72 = 12, 5/8 de 72 = 45, et 72 − 12 − 45 = 15.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas la fraction <strong>prise</strong> et la fraction <strong>restante</strong> !<br>Exemple : on a lu 19/24 d’un roman et il reste 15 pages. Les 15 pages représentent les 5/24 qui restent, et pas les 19/24 déjà lus !' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un problème, la quantité totale correspond toujours à la fraction égale à {{a}}.', blanks: { a: '1' }, distract: ['0', '10', '100'], ex: 'Ex. : avec des vingt-quatrièmes, le total vaut 24/24 = 1.' },
      { text: 'Pour trouver la fraction restante, on {{a}} la somme des parts prises à 1.', blanks: { a: 'soustrait' }, distract: ['additionne', 'multiplie', 'divise'], ex: 'Ex. : après 19/24 lus, il reste 24/24 − 19/24 = 5/24.' },
      { text: 'Si plusieurs parts égales valent une quantité connue, on calcule d’abord la valeur d’{{a}} part en divisant, puis on multiplie pour retrouver le {{b}}.', blanks: { a: 'une', b: 'total' }, distract: ['deux', 'reste', 'dénominateur'], ex: 'Ex. : si 5 parts valent 15 pages, 1 part vaut 15 ÷ 5 = 3 pages, puis 24 × 3 = 72 pages.' }] },
    { t: 'cahier', title: 'Bilan : part prise et part restante', lines: [
      '<strong>Titre :</strong> Problèmes de part prise et part restante.',
      '① On additionne les fractions [[prises]] sur le même dénominateur.',
      '② On calcule la fraction [[restante]] en la retranchant à [[1]].',
      '③ On trace un [[schéma en barre]] pour trouver la valeur d’[[une part]].',
      '④ On multiplie par le nombre total de parts pour trouver le [[total]].',
      'Ex. : 5/24 valent 15 pages : 15 ÷ 5 = [[3]] pages, puis 24 × 3 = [[72]] pages.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'On dépense 1/3 puis 1/4 de ses économies. Quelle fraction reste-t-il ?', c: ['5/12', '7/12', '1/12', '5/7'], a: 0, e: 'On a dépensé 4/12 + 3/12 = 7/12, donc il reste 12/12 − 7/12 = 5/12.' },
      { p: 'Les 3/8 d’un réservoir contiennent 27 L d’eau. Quelle est la contenance totale du réservoir ?', c: ['72 L', '9 L', '45 L', '99 L'], a: 0, e: 'Une part vaut 27 ÷ 3 = 9 L, donc les 8 parts valent 8 × 9 = 72 L.' },
      { p: 'Après avoir parcouru 1/4 puis 2/5 d’un sentier, il reste 14 km. Quelle est la longueur totale du sentier ?', c: ['40 km', '26 km', '2 km', '54 km'], a: 0, e: 'On a parcouru 5/20 + 8/20 = 13/20. Il reste 7/20, soit 14 km : 1 part vaut 2 km, donc le total vaut 20 × 2 = 40 km.' }] }
  ] },

  { id: 'f10', level: '4e', title: 'Signe d’une fraction', goal: '(−4)/(−3) = 4/3', pages: [
    { t: 'text', k: 'goal', html: 'Une fraction, positive ou négative, est un <strong>nombre rationnel</strong>. En 4e, tu rencontres des fractions avec des nombres négatifs.<br>Tu sauras trouver leur signe, simplifier les signes moins et écrire leur opposé.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel est le signe du produit (−4) × (−3) ?', c: ['Positif', 'Négatif', 'Nul', 'On ne peut pas savoir'], a: 0, e: 'Le produit de deux nombres négatifs est positif : (−4) × (−3) = 12.' },
      { p: 'Quel est l’opposé du nombre −7 ?', c: ['7', '−7', '1/7', '−1/7'], a: 0, e: 'Deux nombres opposés ont une somme égale à 0 : −7 + 7 = 0.' }] },
    { t: 'text', k: 'discover', title: 'La règle des signes', html: 'Une fraction est un quotient : elle suit la même règle des signes que la division de nombres relatifs.<br>① Un seul signe moins (quotient négatif) :<br>(−4)/3 = 4/(−3) = −4/3.<br>② Deux signes moins (quotient positif) :<br>(−4)/(−3) = 4/3.<br>③ Le plus simple est de placer le signe moins devant la barre de fraction.' },
    { t: 'steps', title: 'Simplifier les signes', intro: 'Simplifie l’écriture de <strong>−((−5)/(−7))</strong>.', steps: [
      'On compte les signes moins : un devant la fraction, un au numérateur et un au dénominateur.',
      'Il y a 3 signes moins au total.',
      'Comme 3 est un nombre impair, le résultat est négatif.',
      'On écrit donc : <strong>−((−5)/(−7)) = −5/7</strong>.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Compte simplement tous les signes « − » présents (devant la fraction, au numérateur, au dénominateur).<br>• Nombre <strong>pair</strong> de signes moins (0 ou 2) : la fraction est positive.<br>• Nombre <strong>impair</strong> de signes moins (1 ou 3) : la fraction est négative.' },
    { t: 'try', spec: { frac: 'sign' }, stepQ: true, label: 'À toi : trouve le signe' },
    { t: 'text', k: 'proof', title: 'Deux nombres opposés', html: '<em>Propriété démontrée (calcul littéral, pour tous entiers relatifs a et b, avec b ≠ 0).</em><br>a/b + (−a)/b = ⟦a + (−a)|b⟧ = 0/b = 0.<br>La somme est nulle : ces deux nombres sont opposés. Ainsi (−a)/b = −(a/b).<br>De même, (−a)/(−b) = a/b d’après la règle des signes d’un quotient.' },
    { t: 'text', k: 'trap', html: 'Un signe moins devant la barre ne s’applique <strong>pas</strong> à la fois au numérateur et au dénominateur !<br>Contre-exemple : écrire −(4/3) = (−4)/(−3) est faux.<br>−(4/3) est négatif, alors que (−4)/(−3) = 4/3 est positif.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le quotient d’un entier relatif par un entier relatif non {{b}} est toujours un nombre {{a}}.', blanks: { a: 'rationnel', b: 'nul' }, distract: ['entier', 'négatif', 'opposé'], ex: 'Ex. : (−4)/3 et 5/7. En revanche, on ne peut pas diviser par 0.' },
      { text: 'Le quotient de deux nombres de même signe est {{a}}, et de signes contraires est {{b}}.', blanks: { a: 'positif', b: 'négatif' }, distract: ['nul', 'entier', 'opposé'], ex: 'Ex. : (−4)/(−3) = 4/3 et 4/(−3) = −4/3.' },
      { text: 'L’{{a}} de a/b est −a/b, car leur somme vaut 0.', blanks: { a: 'opposé' }, distract: ['inverse', 'quotient', 'double'], ex: 'Ex. : 4/3 + (−4/3) = 0.' }] },
    { t: 'cahier', title: 'Bilan : signe d’une fraction', lines: [
      '<strong>Titre :</strong> Signe d’une fraction (nombres rationnels).',
      'Un [[nombre rationnel]] est le quotient de deux entiers relatifs (dénominateur non nul).',
      '① Même signe au numérateur et au dénominateur : la fraction est [[positive]].',
      '② Signes contraires : la fraction est [[négative]].',
      '③ On place un seul signe moins [[devant]] la barre de fraction.',
      'Ex. : (−4)/(−3) = [[4/3]] ; (−4)/3 = 4/(−3) = [[−4/3]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle fraction est égale à (−4)/(−9) ?', c: ['4/9', '−4/9', '9/4', '−9/4'], a: 0, e: 'Deux signes moins donnent un quotient positif : (−4)/(−9) = 4/9.' },
      { p: 'Quel est l’opposé de 5/8 ?', c: ['−5/8', '8/5', '−8/5', '5/8'], a: 0, e: 'L’opposé de 5/8 est −5/8, car 5/8 + (−5/8) = 0.' },
      { p: 'Quelle écriture est égale à −((−3)/(−5)) ?', c: ['−3/5', '3/5', '5/3', '−5/3'], a: 0, e: 'Il y a 3 signes moins au total (nombre impair) : le résultat est négatif, −3/5.' }] }
  ] },

  { id: 'f11', level: '4e', optional: true, title: 'Tester une égalité (produits en croix)', goal: '6/9 = 10/15 ?', pages: [
    { t: 'text', k: 'goal', html: 'Comment savoir rapidement si 6/9 et 10/15 sont égales, quand aucun dénominateur n’est multiple de l’autre ?<br>Tu sauras le tester grâce aux <strong>produits en croix</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Les fractions 2/3 et 10/15 sont-elles égales ?', c: ['Oui', 'Non', 'Seulement si on ajoute 8', 'On ne peut pas savoir'], a: 0, e: 'On multiplie 2 et 3 par 5 : 2 × 5 = 10 et 3 × 5 = 15, donc 2/3 = 10/15.' },
      { p: 'Combien vaut (−4) × (−9) ?', c: ['36', '−36', '−13', '13'], a: 0, e: 'Le produit de deux nombres négatifs est positif : (−4) × (−9) = 36.' }] },
    { t: 'text', k: 'discover', title: '6/9 et 10/15', html: '① Premier produit en diagonale : 6 × 15 = 90.<br>② Second produit en diagonale : 9 × 10 = 90.<br>③ Les deux produits en croix sont égaux, donc 6/9 = 10/15.', bar: { m: 'frac', cross: [6, 9, 10, 15] } },
    { t: 'steps', title: '5/7 et 8/10', intro: 'Les fractions <strong>5/7 et 8/10</strong> sont-elles égales ?', steps: [
      'Premier produit en croix : 5 × 10 = 50.',
      'Second produit en croix : 7 × 8 = 56.',
      'On compare les deux résultats : 50 ≠ 56.',
      'Les produits en croix sont différents, donc <strong>5/7 ≠ 8/10</strong>.'] },
    { t: 'try', spec: { frac: 'cross' }, stepQ: true, label: 'À toi : teste l’égalité' },
    { t: 'text', k: 'proof', title: 'Pourquoi c’est vrai', html: '<em>Propriété démontrée (calcul littéral et définition du quotient, avec b ≠ 0 et d ≠ 0).</em><br>• Si a/b = c/d, on multiplie les deux membres par b × d. Comme (a/b) × b = a et (c/d) × d = c, on obtient a × d = c × b.<br>• Réciproquement, si a × d = b × c, on divise les deux membres par b × d (non nul) : a/b = c/d.' },
    { t: 'text', k: 'trap', html: 'Multiplie en <strong>diagonale</strong>, jamais en ligne !<br>Contre-exemple : 2/3 et 4/6 sont égales. En diagonale : 2 × 6 = 12 et 3 × 4 = 12.<br>En ligne : 2 × 4 = 8 et 3 × 6 = 18, des résultats différents. Ce calcul ne teste pas l’égalité.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour tester si a/b = c/d (avec b ≠ 0 et d ≠ 0), on compare les {{a}} en croix a × d et b × c.', blanks: { a: 'produits' }, distract: ['sommes', 'quotients', 'différences'], ex: 'Ex. : pour 6/9 et 10/15, on calcule 6 × 15 = 90 et 9 × 10 = 90.' },
      { text: 'Si a × d = b × c, alors les deux fractions sont {{a}}.', blanks: { a: 'égales' }, distract: ['inverses', 'opposées', 'positives'], ex: 'Ex. : 90 = 90, donc 6/9 = 10/15.' },
      { text: 'Si a × d ≠ b × c, alors les deux fractions sont {{a}}.', blanks: { a: 'différentes' }, distract: ['égales', 'inverses', 'nulles'], ex: 'Ex. : 5 × 10 = 50 et 7 × 8 = 56, donc 5/7 ≠ 8/10.' }] },
    { t: 'cahier', title: 'Bilan : produits en croix', lines: [
      '<strong>Titre :</strong> Tester une égalité (produits en croix).',
      'Pour deux fractions a/b et c/d (avec [[b ≠ 0]] et [[d ≠ 0]]) :',
      '① On calcule les deux [[produits en croix]] : a × d et b × c.',
      '② Les fractions sont [[égales]] si et seulement si [[a × d = b × c]].',
      'Ex. : 6 × 15 = [[90]] et 9 × 10 = [[90]], donc 6/9 = 10/15.',
      'Ex. : 5 × 10 = [[50]] et 7 × 8 = [[56]], donc 5/7 ≠ 8/10.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Les fractions 4/6 et 10/15 sont-elles égales ?', c: ['Oui, car 4 × 15 = 60 et 6 × 10 = 60', 'Non, car 4 × 10 = 40 et 6 × 15 = 90', 'Non, car 6 ≠ 15', 'Oui, car 4 × 6 = 24 et 10 × 15 = 150'], a: 0, e: 'Les deux produits en croix valent 60, donc 4/6 = 10/15.' },
      { p: 'Les fractions (−4)/6 et 6/(−9) sont-elles égales ?', c: ['Oui, car (−4) × (−9) = 36 et 6 × 6 = 36', 'Non, car les signes moins sont mal placés', 'Non, car (−4) × 6 = −24 et 6 × (−9) = −54', 'Oui, car il y a un 6 dans chaque fraction'], a: 0, e: 'Les deux produits en croix valent 36, donc les deux fractions sont égales.' },
      { p: 'Les fractions 3/4 et 5/6 sont-elles égales ?', c: ['Non, car 3 × 6 = 18 et 4 × 5 = 20', 'Oui, car on ajoute 2 aux deux nombres', 'Oui, car 3 × 4 = 12 et 5 × 6 = 30', 'Non, car 3 × 5 = 15 et 4 × 6 = 24'], a: 0, e: 'Les produits en croix 18 et 20 sont différents, donc 3/4 ≠ 5/6.' }] }
  ] },

  { id: 'f12', level: '4e', title: 'Multiplier deux fractions', goal: '2/3 × 4/5', pages: [
    { t: 'text', k: 'goal', html: 'Pour multiplier deux fractions, pas besoin de dénominateur commun !<br>Tu sauras les multiplier (positives ou négatives), <strong>simplifier avant de calculer</strong> et prendre la fraction d’une fraction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien vaut 3 × 2/5 ?', c: ['6/5', '6/15', '5/5', '2/15'], a: 0, e: 'On multiplie seulement le numérateur par 3 : 3 × 2 = 6, donc 6/5.' },
      { p: 'Quel est le signe du produit (−5) × (−2) ?', c: ['Positif', 'Négatif', 'Nul', 'On ne peut pas savoir'], a: 0, e: 'Le produit de deux nombres négatifs est positif : (−5) × (−2) = 10.' }] },
    { t: 'text', k: 'discover', title: '2/3 × 4/5', html: 'C’est aussi « les 2/3 de 4/5 ».<br>① On multiplie les numérateurs : 2 × 4 = 8.<br>② On multiplie les dénominateurs : 3 × 5 = 15.<br>③ On obtient : 2/3 × 4/5 = ⟦2 × 4|3 × 5⟧ = 8/15.', bar: { m: 'frac', squares: { cols: 5, rows: 3, col: 4, row: 2 }, top: '8 cases sur 15' } },
    { t: 'steps', title: 'Simplifier avant', intro: 'Calcule <strong>(−3)/7 × 14/(−5)</strong>.', steps: [
      'Le signe d’abord : deux signes moins donnent un produit positif, soit 3/7 × 14/5.',
      'On écrit sur une seule barre, sans calculer : ⟦3 × 14|7 × 5⟧.',
      'On décompose 14 = 2 × 7 et on simplifie par 7 : ⟦3 × 2 × 7|7 × 5⟧ = ⟦3 × 2|5⟧.',
      'On termine le calcul : <strong>⟦3 × 2|5⟧ = 6/5</strong>.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Simplifie <strong>toujours</strong> avant de multiplier !<br>Pour 8/9 × 3/4, écris ⟦2 × 4 × 3|3 × 3 × 4⟧ et simplifie par 4, puis par 3 : tu trouves 2/3 de tête, sans passer par 24/36.' },
    { t: 'try', spec: { frac: 'mult' }, stepQ: true, label: 'À toi : multiplie' },
    { t: 'text', k: 'proof', title: 'Pourquoi les deux nombres', html: '<em>Propriété démontrée (calcul littéral et définition du quotient, avec b ≠ 0 et d ≠ 0).</em><br>Par définition, b × a/b = a et d × c/d = c.<br>On multiplie ces deux égalités : (b × d) × (a/b × c/d) = a × c.<br>Le nombre qui, multiplié par b × d, donne a × c est ⟦a × c|b × d⟧.<br>Donc a/b × c/d = ⟦a × c|b × d⟧.' },
    { t: 'text', k: 'trap', html: 'Pas de dénominateur commun pour multiplier, et multiplie bien les dénominateurs entre eux !<br>Contre-exemple : écrire 2/3 × 4/3 = 8/3 est faux.<br>2/3 × 4/3 = ⟦2 × 4|3 × 3⟧ = 8/9.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour multiplier deux fractions, le numérateur du produit est le produit des {{a}}, et son dénominateur est le produit des {{b}}.', blanks: { a: 'numérateurs', b: 'dénominateurs' }, distract: ['signes', 'opposés', 'multiples'], ex: 'Ex. : 2/3 × 4/5 = ⟦2 × 4|3 × 5⟧ = 8/15.' },
      { text: 'Avant de calculer le produit, on cherche à {{a}} un facteur commun au numérateur et au dénominateur.', blanks: { a: 'simplifier' }, distract: ['additionner', 'inverser', 'encadrer'], ex: 'Ex. : 3/7 × 14/5 = ⟦3 × 2 × 7|7 × 5⟧ = 6/5.' },
      { text: 'Prendre la fraction d’une fraction revient à {{a}} les deux fractions entre elles.', blanks: { a: 'multiplier' }, distract: ['additionner', 'diviser', 'soustraire'], ex: 'Ex. : prendre 2/3 de 4/5, c’est calculer 2/3 × 4/5 = 8/15.' }] },
    { t: 'cahier', title: 'Bilan : multiplier', lines: [
      '<strong>Titre :</strong> Multiplier deux fractions.',
      '① On détermine d’abord le [[signe]] du produit.',
      '② On [[multiplie]] les numérateurs entre eux et les dénominateurs entre eux.',
      '③ On [[simplifie]] avant de calculer dès que c’est possible.',
      '④ Prendre la fraction d’une fraction, c’est [[multiplier]] les deux fractions.',
      'Ex. : (−3)/7 × 14/(−5) = ⟦3 × 2 × 7|7 × 5⟧ = [[6/5]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut (−5)/2 × 7/3 ?', c: ['−35/6', '35/6', '−15/14', '−35/5'], a: 0, e: 'Un seul signe moins donne un résultat négatif, puis 5 × 7 = 35 et 2 × 3 = 6.' },
      { p: 'Combien vaut 8/9 × 3/4 sous forme simplifiée ?', c: ['2/3', '32/27', '11/13', '2/9'], a: 0, e: 'On simplifie par 4 et par 3 avant de calculer : ⟦2 × 4 × 3|3 × 3 × 4⟧ = 2/3.' },
      { p: 'Léa boit les 3/4 de la moitié d’une bouteille de jus. Quelle fraction de la bouteille entière a-t-elle bue ?', c: ['3/8', '3/2', '5/4', '1/4'], a: 0, e: 'Prendre 3/4 de 1/2 revient à multiplier : 3/4 × 1/2 = 3/8.' }] }
  ] },

  { id: 'f13', level: '4e', title: 'L’inverse d’un nombre ou d’une fraction', goal: 'L’inverse de 3/4', pages: [
    { t: 'text', k: 'goal', html: 'Pour diviser par une fraction, tu as besoin d’un outil clé : <strong>l’inverse</strong>.<br>Tu sauras trouver l’inverse de tout nombre non nul, sans le confondre avec son opposé.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien vaut 5 × 1/5 ?', c: ['1', '0', '5', '25'], a: 0, e: 'Multiplier 1/5 par 5 donne 5/5, qui est égal à 1.' },
      { p: 'Quel est le signe du produit (−3/4) × (−4/3) ?', c: ['Positif', 'Négatif', 'Nul', 'On ne peut pas savoir'], a: 0, e: 'Le produit de deux nombres négatifs est positif : (−3/4) × (−4/3) = 12/12 = 1.' }] },
    { t: 'text', k: 'discover', title: 'Produit égal à 1', html: 'Deux nombres sont <strong>inverses</strong> quand leur <strong>produit</strong> est égal à 1.<br>① L’inverse de 5 est 1/5 (soit 0,2), car 5 × 1/5 = 1.<br>② L’inverse de 3/4 est 4/3, car 3/4 × 4/3 = 12/12 = 1.<br>③ L’inverse de −3/4 est −4/3 : un nombre et son inverse ont toujours le même signe.' },
    { t: 'steps', title: '−7 et 0,25', intro: 'Trouve l’inverse de <strong>−7</strong>, puis l’inverse de <strong>0,25</strong>.', steps: [
      'Pour −7, on garde le signe moins et on écrit 1 sur 7 : l’inverse est −1/7, car (−7) × (−1/7) = 1.',
      'Pour 0,25, on l’écrit d’abord en fraction : 0,25 = 1/4.',
      'On échange le numérateur et le dénominateur : 4/1 = 4.',
      'On vérifie : 0,25 × 4 = 1. <strong>L’inverse de 0,25 est 4.</strong>'] },
    { t: 'try', spec: { frac: 'inverse' }, stepQ: true, label: 'À toi : trouve l’inverse' },
    { t: 'text', k: 'proof', title: 'L’inverse de a/b', html: '<em>Propriété démontrée (calcul littéral, pour a ≠ 0 et b ≠ 0).</em><br>(a/b) × (b/a) = ⟦a × b|b × a⟧ = 1, car a × b ≠ 0.<br>Le produit vaut 1 : l’inverse de a/b est bien b/a.' },
    { t: 'text', k: 'trap', html: '① Ne confonds pas <strong>opposé</strong> (somme égale à 0) et <strong>inverse</strong> (produit égal à 1) ! L’opposé de 5 est −5, alors que son inverse est 1/5.<br>② Le nombre 0 n’a <strong>pas</strong> d’inverse : aucun nombre multiplié par 0 ne donne 1.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Deux nombres sont inverses l’un de l’autre lorsque leur {{a}} est égal à {{b}}.', blanks: { a: 'produit', b: '1' }, distract: ['somme', '0', 'quotient'], ex: 'Ex. : 5 × 1/5 = 1, donc 5 et 1/5 sont inverses.' },
      { text: 'Un nombre non nul et son inverse ont toujours le même {{a}}.', blanks: { a: 'signe' }, distract: ['dénominateur', 'chiffre', 'opposé'], ex: 'Ex. : l’inverse de −3/4 est −4/3, tous deux négatifs.' },
      { text: 'Le nombre {{a}} est le seul nombre qui n’a pas d’inverse.', blanks: { a: '0' }, distract: ['1', '−1', '10'], ex: 'Ex. : un nombre multiplié par 0 donne 0, jamais 1.' }] },
    { t: 'cahier', title: 'Bilan : l’inverse', lines: [
      '<strong>Titre :</strong> L’inverse d’un nombre ou d’une fraction.',
      '① Deux nombres sont [[inverses]] si leur [[produit]] vaut [[1]].',
      '② L’inverse de a (non nul) est [[1/a]].',
      '③ L’inverse de a/b (a ≠ 0, b ≠ 0) est [[b/a]].',
      '④ Un nombre et son inverse ont le [[même signe]]. Le nombre [[0]] n’a pas d’inverse.',
      'Ex. : l’inverse de −5 est [[−1/5]] ; l’inverse de −3/4 est [[−4/3]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel est l’inverse de −3/7 ?', c: ['−7/3', '3/7', '7/3', '−1/7'], a: 0, e: 'On garde le signe moins et on échange numérateur et dénominateur : (−3/7) × (−7/3) = 1.' },
      { p: 'Quel est l’inverse de 0,5 ?', c: ['2', '−0,5', '1/2', '−2'], a: 0, e: 'Comme 0,5 = 1/2, son inverse est 2, car 0,5 × 2 = 1.' },
      { p: 'Quelle affirmation est vraie pour le nombre 4 ?', c: ['Inverse : 1/4 ; opposé : −4', 'Inverse : −4 ; opposé : 1/4', 'Inverse : 0,4 ; opposé : −4', 'Inverse : −1/4 ; opposé : −4'], a: 0, e: 'On a 4 × 1/4 = 1 (inverse) et 4 + (−4) = 0 (opposé).' }] }
  ] },

  { id: 'f14', level: '4e', title: 'Diviser par une fraction', goal: '7/4 ÷ 2/3', pages: [
    { t: 'text', k: 'goal', html: 'Diviser par une fraction est simple quand on connaît l’inverse : on transforme la division en <strong>multiplication</strong>.<br>Tu sauras diviser deux fractions, et diviser une fraction par un entier.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel est l’inverse de 2/3 ?', c: ['3/2', '−2/3', '−3/2', '1/3'], a: 0, e: 'On échange numérateur et dénominateur en gardant le signe : 2/3 × 3/2 = 1.' },
      { p: 'Combien vaut 5/6 × 9/10 sous forme simplifiée ?', c: ['3/4', '15/12', '45/16', '14/16'], a: 0, e: 'On simplifie par 5 et par 3 avant de calculer : ⟦5 × 3 × 3|2 × 3 × 2 × 5⟧ = 3/4.' }] },
    { t: 'text', k: 'discover', title: '7/4 ÷ 2/3', html: 'Diviser par un nombre non nul, c’est <strong>multiplier par son inverse</strong>.<br>① On garde la première fraction : 7/4.<br>② On multiplie par l’inverse de 2/3, qui est 3/2.<br>③ 7/4 ÷ 2/3 = 7/4 × 3/2 = ⟦7 × 3|4 × 2⟧ = 21/8.' },
    { t: 'steps', title: 'Avec un signe moins', intro: 'Calcule <strong>5/6 ÷ (−10/9)</strong>.', steps: [
      'On multiplie par l’inverse de −10/9, qui est −9/10.',
      'Un seul signe moins : le résultat est négatif, −(5/6 × 9/10).',
      'On simplifie par 5 et par 3 : −⟦5 × 3 × 3|2 × 3 × 2 × 5⟧.',
      'Le résultat simplifié est <strong>−3/4</strong>.'] },
    { t: 'text', k: 'discover', title: 'Diviser par un entier', html: 'Pour diviser une fraction par un entier non nul, on écrit l’entier sur 1 : 4 = 4/1, dont l’inverse est 1/4.<br>(−3/5) ÷ 4 = (−3/5) × (1/4) = −3/20.' },
    { t: 'try', spec: { frac: 'div' }, stepQ: true, label: 'À toi : divise' },
    { t: 'text', k: 'proof', title: 'Pourquoi l’inverse', html: '<em>Propriété démontrée (calcul littéral et définition du quotient, avec b ≠ 0, c ≠ 0 et d ≠ 0).</em><br>Soit q = (a/b) ÷ (c/d). Par définition du quotient, (c/d) × q = a/b.<br>On multiplie les deux membres par d/c, l’inverse de c/d :<br>1 × q = (a/b) × (d/c), donc q = (a/b) × (d/c).' },
    { t: 'text', k: 'trap', html: 'On inverse toujours la <strong>deuxième</strong> fraction (le diviseur), jamais la première !<br>Contre-exemple : écrire 1/2 ÷ 3/4 = 2/1 × 3/4 = 3/2 est faux.<br>Le bon calcul : 1/2 ÷ 3/4 = 1/2 × 4/3 = 2/3.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Diviser par un nombre non nul revient à {{a}} par son {{b}}.', blanks: { a: 'multiplier', b: 'inverse' }, distract: ['additionner', 'opposé', 'dénominateur'], ex: 'Ex. : 7/4 ÷ 2/3 = 7/4 × 3/2 = 21/8.' },
      { text: 'Dans une division de deux fractions, on garde la {{a}} fraction et on inverse la {{b}}.', blanks: { a: 'première', b: 'deuxième' }, distract: ['plus grande', 'négative', 'simplifiée'], ex: 'Ex. : 5/6 ÷ 10/9 = 5/6 × 9/10 = 3/4.' }] },
    { t: 'cahier', title: 'Bilan : diviser', lines: [
      '<strong>Titre :</strong> Diviser par une fraction.',
      '① [[Diviser]] par un nombre non nul, c’est [[multiplier]] par son [[inverse]].',
      '② On garde la [[première]] fraction et on inverse la [[deuxième]].',
      '③ On simplifie ensuite avant de multiplier.',
      'Ex. : 7/4 ÷ 2/3 = 7/4 × [[3/2]] = [[21/8]].',
      'Ex. : (−3/5) ÷ 4 = (−3/5) × [[1/4]] = [[−3/20]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut 5/9 ÷ 1/2 ?', c: ['10/9', '5/18', '9/10', '18/5'], a: 0, e: 'Diviser par 1/2 revient à multiplier par son inverse 2 : 5/9 × 2 = 10/9.' },
      { p: 'Combien vaut (−3/5) ÷ 4 ?', c: ['−3/20', '−12/5', '3/20', '−20/3'], a: 0, e: 'Diviser par 4 revient à multiplier par 1/4 : (−3/5) × (1/4) = −3/20.' },
      { p: 'Combien vaut 2/3 ÷ (−4/9) sous forme simplifiée ?', c: ['−3/2', '−8/27', '3/2', '−2/3'], a: 0, e: 'On calcule 2/3 × (−9/4) et on simplifie par 2 et par 3 : −3/2.' }] }
  ] },

  { id: 'f15', level: '4e', title: 'Enchaîner des opérations sur les fractions', goal: '5/3 − 6 × 1/5', pages: [
    { t: 'text', k: 'goal', html: 'Avec les fractions, les règles de <strong>priorité</strong> ne changent pas !<br>Tu sauras dans quel ordre effectuer un calcul avec plusieurs opérations et des parenthèses.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Dans le calcul 5/3 − 6 × 1/5, quelle opération effectue-t-on en premier ?', c: ['La multiplication 6 × 1/5', 'La soustraction 5/3 − 6', 'On lit de gauche à droite', 'On met tout sur 15 d’abord'], a: 0, e: 'La multiplication est prioritaire sur la soustraction.' },
      { p: 'Dans le calcul 7/6 − (−1/2 + 1/3), par quoi commence-t-on ?', c: ['Le calcul entre parenthèses (−1/2 + 1/3)', 'La soustraction 7/6 − (−1/2)', 'Multiplier par 6', 'Supprimer les parenthèses sans changer les signes'], a: 0, e: 'Les calculs entre parenthèses sont toujours prioritaires.' }] },
    { t: 'text', k: 'discover', title: '5/3 − 6 × 1/5', html: '① La multiplication est prioritaire : 6 × 1/5 = 6/5.<br>② On recopie le reste : 5/3 − 6/5.<br>③ On met sur 15 : 25/15 − 18/15 = 7/15.' },
    { t: 'steps', title: 'Avec des parenthèses', intro: 'Calcule <strong>7/6 − (−1/2 + 1/3)</strong>.', steps: [
      'D’abord l’intérieur des parenthèses, sur 6 : −1/2 + 1/3 = −3/6 + 2/6 = −1/6.',
      'On recopie avec les parenthèses autour du négatif : 7/6 − (−1/6).',
      'Soustraire un nombre, c’est additionner son opposé : 7/6 + 1/6 = 8/6.',
      'On simplifie par 2 : <strong>4/3</strong>.'] },
    { t: 'try', spec: { frac: 'chain' }, stepQ: true, label: 'À toi : calcule' },
    { t: 'text', k: 'proof', title: 'La multiplication d’abord', html: '<em>Règle admise (priorité des opérations), vérifiée sur un exemple.</em><br>La multiplication passe avant : 1/2 + 1/2 × 2/3 = 1/2 + 1/3 = 5/6.<br>En commençant par l’addition, on trouverait 1 × 2/3 = 2/3, un autre nombre.<br>Tout le monde suit donc le même ordre.' },
    { t: 'text', k: 'trap', html: 'Même avec le <strong>même</strong> dénominateur, la multiplication reste prioritaire !<br>Contre-exemple : écrire 5/4 − 3/4 × 2/3 = 1/3 est faux (on a soustrait en premier).<br>3/4 × 2/3 = 2/4, puis 5/4 − 2/4 = 3/4.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un enchaînement d’opérations, on effectue en premier les calculs entre {{a}}.', blanks: { a: 'parenthèses' }, distract: ['fractions', 'signes', 'virgules'], ex: 'Ex. : dans 7/6 − (−1/2 + 1/3), on calcule d’abord −1/2 + 1/3 = −1/6.' },
      { text: 'Ensuite, les {{a}} et les divisions sont prioritaires sur les additions et les {{b}}.', blanks: { a: 'multiplications', b: 'soustractions' }, distract: ['parenthèses', 'simplifications', 'inverses'], ex: 'Ex. : dans 5/3 − 6 × 1/5, on calcule d’abord 6 × 1/5 = 6/5.' },
      { text: 'On n’a besoin d’un dénominateur commun que pour {{a}} ou soustraire, jamais pour multiplier ou diviser.', blanks: { a: 'additionner' }, distract: ['simplifier', 'inverser', 'encadrer'], ex: 'Ex. : 5/3 − 6/5 = 25/15 − 18/15 = 7/15.' }] },
    { t: 'cahier', title: 'Bilan : enchaîner les opérations', lines: [
      '<strong>Titre :</strong> Enchaîner des opérations sur les fractions.',
      'Ordre des [[priorités]] :',
      '① Les calculs entre [[parenthèses]].',
      '② Les [[multiplications]] et les [[divisions]] (on simplifie avant !).',
      '③ Les [[additions]] et les [[soustractions]] (au même dénominateur).',
      'Ex. : 5/4 − 3/4 × 2/3 = 5/4 − [[2/4]] = [[3/4]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Combien vaut 1/2 + 1/2 × 2/3 ?', c: ['5/6', '2/3', '1/6', '2/5'], a: 0, e: 'La multiplication est prioritaire : 1/2 × 2/3 = 1/3, puis 1/2 + 1/3 = 3/6 + 2/6 = 5/6.' },
      { p: 'Combien vaut (1/2 + 1/4) × 2/3 ?', c: ['1/2', '2/3', '5/6', '3/8'], a: 0, e: 'Parenthèses d’abord : 1/2 + 1/4 = 3/4, puis 3/4 × 2/3 = 2/4 = 1/2.' },
      { p: 'Combien vaut 7/4 − 3/4 × 1/2 ?', c: ['11/8', '1/2', '17/8', '11/4'], a: 0, e: 'Multiplication d’abord : 3/4 × 1/2 = 3/8, puis 7/4 − 3/8 = 14/8 − 3/8 = 11/8.' }] }
  ] },

  { id: 'f16', level: '3e', title: 'Rendre une fraction irréductible', goal: '84/126 = 2/3', pages: [
    { t: 'text', k: 'goal', html: 'Une fraction est <strong>irréductible</strong> quand on ne peut plus la simplifier.<br>Tu sauras rendre n’importe quelle fraction irréductible, même avec de grands nombres, grâce aux facteurs premiers.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Parmi ces nombres, lequel est un nombre premier ?', c: ['17', '15', '21', '27'], a: 0, e: '17 n’a que deux diviseurs positifs (1 et 17), alors que 15, 21 et 27 sont divisibles par 3.' },
      { p: 'Quelle est la décomposition de 30 en produit de facteurs premiers ?', c: ['2 × 3 × 5', '5 × 6', '2 × 15', '3 × 10'], a: 0, e: '2, 3 et 5 sont tous premiers, et 2 × 3 × 5 = 30.' }] },
    { t: 'text', k: 'discover', title: 'Simplifier 66/30', html: '① On décompose le numérateur en facteurs premiers : 66 = 2 × 3 × 11.<br>② On décompose le dénominateur : 30 = 2 × 3 × 5.<br>③ On simplifie par tous les facteurs communs (2 et 3) :<br>66/30 = ⟦2 × 3 × 11|2 × 3 × 5⟧ = 11/5.<br>Comme 11 et 5 n’ont aucun diviseur premier commun, 11/5 est irréductible.' },
    { t: 'steps', title: 'Avec 84/126', intro: 'Rends irréductible la fraction <strong>84/126</strong>.', steps: [
      'On décompose 84 : 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7.',
      'On décompose 126 : 126 = 2 × 63 = 2 × 3 × 21 = 2 × 3 × 3 × 7.',
      'On barre les facteurs communs (un 2, un 3 et un 7) : il reste 2 au numérateur et 3 au dénominateur.',
      'On obtient <strong>84/126 = 2/3</strong>, irréductible car 2 et 3 n’ont aucun diviseur commun autre que 1.'] },
    { t: 'text', k: 'discover', title: '💡 Astuce', html: 'Si tu repères tout de suite des diviseurs évidents (comme 10, 2, 3 ou 5), simplifie par étapes successives !<br>Exemple avec 140/350.<br>On divise par 10 : 140/350 = 14/35.<br>On divise par 7 : 14/35 = 2/5, irréductible.' },
    { t: 'try', spec: { frac: 'irred' }, stepQ: true, label: 'À toi : rends irréductible' },
    { t: 'text', k: 'proof', title: 'Quand est-ce fini ?', html: '<em>Définition et propriété admise (unicité de la décomposition en facteurs premiers).</em><br>Une fraction a/b (a et b entiers, b ≠ 0) est irréductible si le seul diviseur positif commun à a et b est 1.<br>En supprimant tous les facteurs premiers communs à a et b, il ne reste aucun diviseur premier commun : la fraction obtenue est donc irréductible.' },
    { t: 'text', k: 'trap', html: 'Ne t’arrête pas après une seule simplification !<br>Contre-exemple : écrire que 18/24 = 9/12 est irréductible est faux.<br>En effet, 9 et 12 sont encore tous les deux divisibles par 3 : il faut continuer jusqu’à 3/4.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Une fraction est {{a}} lorsque son numérateur et son dénominateur n’ont que {{b}} comme diviseur commun positif.', blanks: { a: 'irréductible', b: '1' }, distract: ['décimale', '0', '2'], ex: 'Ex. : 11 et 5 n’ont aucun facteur premier commun, donc 11/5 ne se simplifie plus.' },
      { text: 'Pour rendre une fraction irréductible, on peut décomposer le numérateur et le dénominateur en produit de facteurs {{a}}.', blanks: { a: 'premiers' }, distract: ['pairs', 'négatifs', 'décimaux'], ex: 'Ex. : 66/30 = ⟦2 × 3 × 11|2 × 3 × 5⟧ = 11/5.' }] },
    { t: 'cahier', title: 'Bilan : fraction irréductible', lines: [
      '<strong>Titre :</strong> Rendre une fraction irréductible.',
      '① Une fraction est [[irréductible]] si le seul diviseur commun positif au numérateur et au dénominateur est [[1]].',
      '② Méthode 1 : simplifications [[successives]] avec les critères de divisibilité (2, 3, 5, 9).',
      '③ Méthode 2 : décomposition en [[facteurs premiers]], puis on simplifie par les facteurs communs.',
      'Ex. : 66/30 = ⟦2 × 3 × 11|2 × 3 × 5⟧ = [[11/5]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Parmi ces fractions, laquelle est irréductible ?', c: ['14/15', '14/21', '15/25', '18/24'], a: 0, e: '14 = 2 × 7 et 15 = 3 × 5 n’ont aucun facteur premier commun : 14/15 est irréductible.' },
      { p: 'Quelle est la forme irréductible de 45/60 ?', c: ['3/4', '9/12', '15/20', '4/3'], a: 0, e: 'On divise par 15 (soit par 3 puis par 5) : 45/60 = 3/4.' },
      { p: 'Quelle est la forme irréductible de 72/108 ?', c: ['2/3', '6/9', '12/18', '3/2'], a: 0, e: '72 = 2 × 2 × 2 × 3 × 3 et 108 = 2 × 2 × 3 × 3 × 3 : après simplification, il reste 2/3.' }] }
  ] },

  { id: 'f17', level: '3e', title: 'Fraction du reste (type brevet)', goal: '2/5 du reste', pages: [
    { t: 'text', k: 'goal', html: 'Certains problèmes de brevet demandent de prendre une fraction « <strong>du reste</strong> ».<br>Tu sauras enchaîner les étapes avec un schéma en barre et des multiplications de fractions pour retrouver la quantité de départ.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Un marchand vend 3/4 de ses bouquets le matin. Quelle fraction de ses bouquets lui reste-t-il à midi ?', c: ['1/4', '3/4', '2/4', '4/3'], a: 0, e: 'Il reste 1 − 3/4 = 4/4 − 3/4 = 1/4 des bouquets.' },
      { p: 'Combien vaut 2/5 de 1/4 (sous forme irréductible) ?', c: ['1/10', '2/9', '3/20', '8/5'], a: 0, e: 'Prendre 2/5 de 1/4 revient à multiplier : 2/5 × 1/4 = 2/20 = 1/10.' }] },
    { t: 'text', k: 'discover', title: 'Le muguet', html: 'Le 1er mai, un marchand vend 3/4 de ses bouquets le matin, puis 2/5 <strong>du reste</strong> l’après-midi. Il lui en reste 12. Combien au départ ?<br>① Après le matin : 1 − 3/4 = 1/4 du total.<br>② Il reste ensuite 3/5 de ce reste : 3/5 × 1/4 = 3/20.<br>③ 3/20 valent 12 : 1/20 vaut 12 ÷ 3 = 4, donc au départ 20 × 4 = <strong>80 bouquets</strong>.', bar: [{ m: 'frac', n: 4, lit: 3, top: 'Matin : 3/4' }, { m: 'frac', n: 20, lit: 15, lit2: 2, top: 'Reste : 3/20 = 12 bouquets' }] },
    { t: 'steps', title: 'Le budget de Léo', intro: 'Léo dépense 2/3 de son budget pour un vélo, puis 3/5 <strong>du reste</strong> pour un casque. Il lui reste 36 €. Quel était son budget ?', steps: [
      'Fraction restante après le vélo : 1 − 2/3 = 1/3.',
      'Après avoir dépensé 3/5 du reste, il garde 2/5 de ce reste : 2/5 × 1/3 = 2/15 du budget initial.',
      'Les 2 parts restantes sur 15 valent 36 €, donc 1 part vaut : 36 ÷ 2 = 18 €.',
      'Le budget initial (15 parts) vaut : 15 × 18 = <strong>270 €</strong>.'] },
    { t: 'try', spec: { frac: 'brevet' }, stepQ: true, label: 'À toi : retrouve le total' },
    { t: 'text', k: 'proof', title: 'Pourquoi on multiplie', html: '<em>Propriété démontrée (calcul littéral).</em><br>Soit T le total. On prend a/b du total, puis c/d du reste.<br>Après la 1re étape, il reste T − a/b × T = (1 − a/b) × T.<br>Après la 2e, il reste (1 − c/d) × (1 − a/b) × T : on multiplie les deux fractions restantes.' },
    { t: 'text', k: 'trap', html: 'Ne confonds jamais « 2/5 <strong>du reste</strong> » et « 2/5 <strong>du total</strong> » !<br>Contre-exemple : on vend 3/4 le matin, puis 2/5 du reste. Répondre qu’on a vendu 3/4 + 2/5 = 23/20 du stock est faux : c’est plus que le total.<br>L’après-midi, on vend 2/5 × 1/4 = 1/10 du total.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Prendre une fraction du {{a}} revient à {{b}} cette fraction par la fraction restante.', blanks: { a: 'reste', b: 'multiplier' }, distract: ['total', 'additionner', 'diviser'], ex: 'Ex. : on vend 3/4, puis 2/5 du quart invendu : 2/5 × 1/4 = 1/10.' },
      { text: 'Pour retrouver la quantité de départ, on peut diviser la valeur restante par le {{a}} de sa fraction, puis multiplier par son {{b}}.', blanks: { a: 'numérateur', b: 'dénominateur' }, distract: ['reste', 'produit', 'inverse'], ex: 'Ex. : 3/20 valent 12. On calcule 12 ÷ 3 = 4, puis 4 × 20 = 80.' }] },
    { t: 'cahier', title: 'Bilan : fraction du reste', lines: [
      '<strong>Titre :</strong> Fraction du reste (type brevet).',
      '① On calcule le [[1er reste]] : 1 moins la première fraction.',
      '② « Fraction [[du reste]] » = [[multiplier]] la fraction par le 1er reste.',
      '③ On trouve la fraction du [[reste final]] (ou on multiplie les parts restantes).',
      '④ On divise la quantité restante par le numérateur, puis on multiplie par le dénominateur.',
      'Ex. : 3/20 du total valent 12. On calcule 12 ÷ 3 = [[4]], puis 4 × 20 = [[80]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'On lit 1/3 d’un livre lundi, puis 3/4 du reste mardi. Quelle fraction du livre a-t-on lue mardi ?', c: ['1/2', '3/4', '1/4', '13/12'], a: 0, e: 'Après lundi, il restait 2/3, donc mardi on lit 3/4 × 2/3 = 6/12 = 1/2 du livre.' },
      { p: 'Dans le même problème, quelle fraction du livre reste-t-il à lire mercredi ?', c: ['1/6', '1/4', '1/3', '5/6'], a: 0, e: 'Il reste 1/4 des 2/3, soit 1/4 × 2/3 = 2/12 = 1/6 du livre.' },
      { p: 'Si les 2/15 d’un trajet représentent 14 km, quelle est la longueur totale du trajet ?', c: ['105 km', '28 km', '7 km', '91 km'], a: 0, e: 'Une part vaut 14 ÷ 2 = 7 km, donc les 15 parts valent 15 × 7 = 105 km.' }] }
  ] },

  // Énoncés de vrais sujets (sources : docs/contenu/fractions_brevet.md). `serie` : les séries tirent le même type de problème avec d’autres nombres.
  { id: 'f18', level: '3e', title: 'Problèmes de brevet', goal: 'De vrais sujets', dense: true, pages: [
    { t: 'text', k: 'goal', html: 'Voici des problèmes de <strong>vrais sujets de brevet</strong>. Tu connais déjà tous les outils !<br>Tu sauras repérer le tout, calculer la fraction restante et retrouver une quantité.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Calcule 2/3 + 3/4.<br><em>(Brevet 2026, série générale)</em>', c: ['17/12', '5/7', '5/12', '6/7'], a: 0, e: 'On met sur 12 : 2/3 = 8/12 et 3/4 = 9/12, donc 8/12 + 9/12 = 17/12.' },
      { p: 'Calcule 3/5 − 1/4. Donne une fraction irréductible.<br><em>(Sujet de référence n° 1)</em>', c: ['7/20', '2/9', '1/10', '17/20'], a: 0, e: 'On met sur 20 : 3/5 = 12/20 et 1/4 = 5/20, donc 12/20 − 5/20 = 7/20.' }] },
    { t: 'text', k: 'discover', title: 'Ma méthode', html: '① Je repère le <strong>tout</strong> (la propriété, la Terre, le prix) : il vaut 1.<br>② Je calcule la <strong>fraction restante</strong> : 1 moins la fraction prise.<br>③ Si l’énoncé dit « du reste », je <strong>multiplie</strong> par la fraction restante.<br>④ Pour une quantité, je cherche d’abord la valeur d’<strong>une part</strong>.' },
    { t: 'text', k: 'discover', title: 'Lis l’énoncé', html: 'Un propriétaire terrien a vendu le quart de sa propriété en 2001 et les quatre cinquièmes du <strong>reste</strong> en 2002.<br>a. Quelle fraction a été vendue en 2002 ?<br>b. Quelle fraction reste invendue ?<br>c. La partie invendue représente 6 hectares. Quelle était la superficie de la propriété ?<br><em>(Brevet, Bordeaux, Caen, Limoges…, juin 2003)</em>' },
    { t: 'steps', title: 'La propriété', intro: 'Un quart est vendu en 2001, puis les quatre cinquièmes du <strong>reste</strong> en 2002. Il reste 6 ha invendus.', steps: [
      'a. Après 2001, il reste 1 − 1/4 = 3/4 de la propriété.',
      'En 2002, il vend les quatre cinquièmes de ce reste : 4/5 × 3/4 = 12/20 = <strong>3/5</strong>.',
      'b. Il reste un cinquième de ce reste : 1/5 × 3/4 = <strong>3/20</strong>.',
      'c. 3 parts valent 6 ha, donc 1 part vaut 6 ÷ 3 = 2 ha. La propriété mesurait 20 × 2 = <strong>40 ha</strong>.'] },
    { t: 'try', spec: { frac: 'land', o: { exam: true } }, serie: { frac: 'land' }, stepQ: true, label: 'À toi : la propriété' },
    { t: 'try', spec: { frac: 'ocean', o: { exam: true } }, serie: { frac: 'ocean' }, stepQ: true, label: 'À toi : l’océan Pacifique' },
    { t: 'try', spec: { frac: 'pay', o: { exam: true } }, serie: { frac: 'pay' }, grid: true, label: 'À toi : le vélo de Léa' },
    { t: 'text', k: 'trap', title: 'La bonne fraction', html: 'Une quantité va avec <strong>sa</strong> fraction !<br>Dans le problème de la propriété, les 6 ha sont les 3/20 invendus, et non les 3/5 vendus en 2002.<br><strong>Vérifie toujours à la fin.</strong> Sur 40 ha, on vend 10 ha, puis les quatre cinquièmes de 30 ha, soit 24 ha.<br>Il reste 40 − 10 − 24 = 6 ha : c’est juste.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un problème, on repère d’abord le {{a}}, qui correspond à la fraction égale à {{b}}.', blanks: { a: 'tout', b: '1' }, distract: ['reste', '0', 'numérateur'], ex: 'Ex. : la propriété entière, c’est 20/20.' },
      { text: 'Pour calculer une fraction du {{a}}, on {{b}} cette fraction par la fraction restante.', blanks: { a: 'reste', b: 'multiplie' }, distract: ['tout', 'additionne', 'divise'], ex: 'Ex. : 1/4 vendu, puis 4/5 des 3/4 : 4/5 × 3/4 = 3/5.' },
      { text: 'Pour retrouver le total, on calcule d’abord la valeur d’une {{a}}.', blanks: { a: 'part' }, distract: ['fraction', 'somme', 'différence'], ex: 'Ex. : 3/20 du total valent 6 ha. On calcule 6 ÷ 3 = 2, puis 20 × 2 = 40 ha.' }] },
    { t: 'cahier', title: 'Bilan : problèmes de brevet', lines: [
      '<strong>Titre :</strong> Problèmes de brevet avec des fractions.',
      '① Je repère le [[tout]] : il vaut [[1]].',
      '② Fraction restante : [[1 moins]] la fraction prise.',
      '③ « Du reste » : je [[multiplie]] par la fraction restante.',
      '④ Je cherche la valeur d’[[une part]], puis le total.',
      'Ex. : 3/20 du total valent 6 ha. 6 ÷ 3 = [[2]], puis 20 × 2 = [[40]] ha.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelle durée correspond à 1/10 d’heure ?<br><em>(Brevet 2026, série générale)</em>', c: ['6 min', '0,1 min', '1 min', '10 min'], a: 0, e: 'Une heure dure 60 min, donc un dixième d’heure dure 60 ÷ 10 = 6 min.' },
      { p: 'Une touriste a dépensé 2/7 de son budget pour l’avion, 3/7 pour l’hôtel et 1/7 pour les repas. Le reste est pour les loisirs. Quelle fraction est-ce ?<br><em>(Brevet, série pro, Polynésie, 2020)</em>', c: ['1/7', '6/7', '8/7', '7/6'], a: 0, e: '2/7 + 3/7 + 1/7 = 6/7, donc il reste 1/7.' }] }
  ] },

  // Fiche mémo : une ligne par leçon, affichée seulement quand la leçon est terminée (une page par classe)
  { id: 'fm', title: 'Fiche mémo', goal: 'Une ligne par leçon', pages: [
    { t: 'text', k: 'retain', title: 'Fiche mémo — 6e', parts: [
      { lid: 'f1', html: '• La fraction a/b (b ≠ 0) est le quotient exact de a ÷ b, donc b × (a/b) = a.' },
      { lid: 'f1b', html: '• Sur une demi-droite graduée, le dénominateur donne le nombre d’intervalles par unité et le numérateur le nombre d’intervalles à partir de 0.' },
      { lid: 'f2', html: '• On obtient une fraction égale en multipliant (ou divisant) numérateur et dénominateur par un même nombre non nul.' },
      { lid: 'f3', html: '• La division euclidienne de a par b donne le nombre mixte (le quotient est l’entier, le reste est le numérateur) et l’encadrement entre deux entiers.' },
      { lid: 'f4', html: '• Calculer une fraction d’un nombre, c’est multiplier la fraction par ce nombre (en divisant d’abord par le dénominateur quand le quotient est entier).' },
      { lid: 'f5', html: '• Trois réflexes pour comparer : même dénominateur, même numérateur (ordre inversé), ou comparaison à 1.' },
      { lid: 'f6', html: '• Quand un dénominateur est multiple de l’autre, on met au même dénominateur, puis on additionne ou soustrait les numérateurs.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e', parts: [
      { lid: 'f7', html: '• Pour additionner ou soustraire deux fractions quelconques, on cherche le plus petit multiple commun aux deux dénominateurs.' },
      { lid: 'f8', html: '• Pour comparer deux fractions quelconques, on teste le repère 0,5 (la moitié) ou on les met au même dénominateur.' },
      { lid: 'f9', html: '• Dans un problème de parts, la fraction restante vaut 1 moins la somme des parts prises ; un schéma en barre aide à retrouver le total.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
      { lid: 'f10', html: '• Un quotient est positif si le nombre de signes moins est pair, négatif s’il est impair.' },
      { lid: 'f11', html: '• a/b et c/d (b ≠ 0, d ≠ 0) sont égales si et seulement si a × d = b × c (produits en croix).' },
      { lid: 'f12', html: '• Multiplier : on règle le signe, on simplifie avant de calculer, puis on multiplie numérateurs entre eux et dénominateurs entre eux.' },
      { lid: 'f13', html: '• Deux nombres sont inverses si leur produit vaut 1 : ils ont le même signe, et 0 n’a pas d’inverse.' },
      { lid: 'f14', html: '• Diviser par une fraction non nulle, c’est multiplier par son inverse (on inverse toujours la deuxième).' },
      { lid: 'f15', html: '• Enchaînement : parenthèses d’abord, puis multiplications et divisions, puis additions et soustractions.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
      { lid: 'f16', html: '• Une fraction est irréductible quand son numérateur et son dénominateur n’ont que 1 comme diviseur commun positif (simplifications ou facteurs premiers).' },
      { lid: 'f17', html: '• « Fraction du reste » : on multiplie la fraction par ce qui reste après la première étape, puis on remonte au total.' },
      { lid: 'f18', html: '• Problème de brevet : le tout vaut 1, on cherche la fraction restante, puis la valeur d’une part.' }] }
  ] }
];

// Réponse écrite (pavé ou cases) sur « f16 »
for (const l of CHAPTERS.frac.course) if (l.id === 'f16') for (const p of l.pages) if (p.t === 'try') p.write = true;
