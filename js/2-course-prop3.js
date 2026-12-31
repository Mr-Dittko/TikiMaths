/* ===== 2 · DATA COURS « La proportionnalité » : 4e (p19, déplacée de la 3e le 30/12/2026), 3e (p17, p18, p20) et fiche mémo. Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/CORRECTIONS_ANCIENS_LOTS.md), corrigé à l'intégration ; à relire avec Réglages > Relecture. ===== */
CHAPTERS.prop.programme += ' Aussi en 4e : conversions de vitesses et de débits (attendus Éduscol, 2019). Niveau 3e : fonction linéaire, coefficient et graphique, problèmes de brevet. Source : BO cycle 4 (2020).';
CHAPTERS.prop.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre. Les leçons sont rangées selon ta classe. Tu connais déjà un sujet ? Touche « Je connais déjà » dans la leçon.';
CHAPTERS.prop.course.push(
  { id: 'p19', level: '4e', title: 'Conversions et grandeurs quotients', goal: '72 km/h = 20 m/s', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras convertir une vitesse ou un débit et résoudre un problème à étapes.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien de secondes dans 1 heure ?', c: ['3 600 s', '60 s', '600 s', '360 s'], a: 0, e: '60 × 60 = 3 600 s.' },
      { p: 'Combien de litres dans 1 m³ ?', c: ['1 000 L', '100 L', '10 L', '10 000 L'], a: 0, e: '1 m³ = 1 000 dm³ = 1 000 L.' }] },
    { t: 'text', k: 'discover', title: 'Un guépard', html: 'Il court à 72 km/h. Et en m/s ?<br>① 72 km = 72 000 m.<br>② 1 h = 3 600 s.<br>③ 72 000 ÷ 3 600 = <strong>20 m/s</strong>.<br>Astuce : de km/h à m/s, on divise par 3,6.', bar: { m: 'draw', arrows: [['72 km/h', '20 m/s'], '× 3,6 ← · → ÷ 3,6'] } },
    { t: 'text', k: 'discover', title: 'Un débit', html: 'Une rivière débite 0,005 m³/s. Et en L/min ?<br>① 0,005 m³ = 5 L, donc 5 L/s.<br>② En 1 min (60 s) : 5 × 60 = <strong>300 L/min</strong>.' },
    { t: 'steps', title: 'Un bassin', intro: 'Une pompe débite 15 L/min. Combien de temps pour remplir 0,9 m³ ?', steps: [
      'Je convertis : 0,9 m³ = 900 L.',
      'Les unités correspondent : 900 ÷ 15 = 60.',
      'Il faut <strong>60 min</strong>, soit 1 h.'] },
    { t: 'try', spec: { prop: 'convert' }, label: 'À toi : convertis' },
    { t: 'try', spec: { prop: 'trip' }, stepQ: true, label: 'À toi : un problème à étapes' },
    { t: 'text', k: 'proof', title: 'Le nombre 3,6', html: '<em>Propriété démontrée.</em><br>1 m/s : 1 m en 1 s. En 1 h (3 600 s), on parcourt 3 600 m = 3,6 km.<br>Donc 1 m/s = 3,6 km/h : on multiplie par 3,6 dans un sens, on divise dans l’autre.' },
    { t: 'text', k: 'trap', html: 'Ne mélange pas les unités !<br>90 km/h pendant 20 min : 90 × 20 = 1 800 km est FAUX.<br>20 min = 1/3 h, donc 90 × 1/3 = 30 km.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'De m/s en km/h, on {{a}} par {{b}}.', blanks: { a: 'multiplie', b: '3,6' }, distract: ['divise', '60', '1 000'], ex: 'Ex. : 20 m/s = 72 km/h.' },
      { text: 'De litres en m³, on {{a}} par {{b}}.', blanks: { a: 'divise', b: '1 000' }, distract: ['multiplie', '100', '3,6'], ex: 'Ex. : 2 500 L = 2,5 m³.' }] },
    { t: 'cahier', title: 'Bilan : conversions', lines: [
      '<strong>Titre :</strong> Grandeurs quotients et conversions.',
      'Avant de calculer, on vérifie les [[unités]].',
      '1 h = [[3 600 s]] et 1 m³ = [[1 000 L]].',
      'm/s → km/h : on [[multiplie]] par 3,6 ; km/h → m/s : on [[divise]].',
      'Ex. : 72 km/h = [[20 m/s]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelles vitesses sont égales à 72 km/h ?', c: ['20 m/s', '1,2 km/min', '200 m/s', '72 m/s'], a: [0, 1], e: '72 ÷ 3,6 = 20 m/s et 72 ÷ 60 = 1,2 km/min.' },
      { p: 'Un coureur atteint 10 m/s. Sa vitesse en km/h ?', c: ['36 km/h', '600 km/h', '3,6 km/h', '100 km/h'], a: 0, e: '10 × 3,6 = 36 km/h.' },
      { p: 'Une fuite perd 5 L/h. Volume perdu en 200 h ?', c: ['1 m³', '1 000 m³', '10 m³', '0,1 m³'], a: 0, e: '5 × 200 = 1 000 L = 1 m³.' }] }
  ] },

  { id: 'p17', level: '3e', title: 'La fonction linéaire', goal: 'f(x) = ax', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras traduire une proportionnalité par une <strong>fonction linéaire</strong> f(x) = ax, puis calculer une image ou un antécédent.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Augmenter un prix de 15 % revient à le multiplier par :', c: ['1,15', '0,15', '0,85', '15'], a: 0, e: '1 + 15/100 = 1,15.' },
      { p: 'Résous l’équation 4x = 36.', c: ['x = 9', 'x = 32', 'x = 40', 'x = 144'], a: 0, e: '36 ÷ 4 = 9.' }] },
    { t: 'text', k: 'discover', title: 'Image et antécédent', html: 'Une <strong>fonction</strong> f associe à chaque nombre x un seul nombre, noté <strong>f(x)</strong> : on lit « f de x ».<br>Exemple : f(8) = 40.<br>• 40 est l’<strong>image</strong> de 8 par f.<br>• 8 est un <strong>antécédent</strong> de 40 par f.<br>L’image, c’est le résultat. L’antécédent, c’est le nombre de départ.', bar: { m: 'draw', arrows: [['antécédent', 'image'], ['8', '40']] } },
    { t: 'text', k: 'discover', title: 'Un drone', html: 'f(x) = ax modélise toute proportionnalité de coefficient a.<br>Un drone vole à 5 m/s : d(x) = 5x (x en secondes).<br>① <strong>Image</strong> de 8 : d(8) = 5 × 8 = 40 m.<br>② <strong>Antécédent</strong> de 65 : 5x = 65, donc x = 13 s.', bar: { m: 'draw', arrows: [['x = 8 s', 'd(x) = 40 m']] } },
    { t: 'steps', title: 'Les soldes', intro: 'Réduction de 20 %. x est le prix initial, p(x) le prix soldé.', steps: [
      'Diminuer de 20 %, c’est multiplier par 1 − 20/100 = 0,8 : p(x) = 0,8x.',
      'Image de 45 : p(45) = 0,8 × 45 = <strong>36 €</strong>.',
      'Antécédent de 24 : 0,8x = 24, donc x = 24 ÷ 0,8 = <strong>30 €</strong>.'] },
    { t: 'try', spec: { prop: 'linear' }, label: 'À toi : image ou antécédent' },
    { t: 'text', k: 'proof', title: 'Le lien', html: '<em>Propriété démontrée.</em><br>Avec f(x) = ax (a non nul), on obtient f(x) en multipliant x toujours par a : f(x) est proportionnel à x.<br>L’antécédent de y vérifie ax = y : une seule solution, x = y/a.' },
    { t: 'text', k: 'trap', html: 'Ne confonds pas <strong>image</strong> et <strong>antécédent</strong> !<br>Avec f(x) = 4x :<br>image de 12 : f(12) = 48 ;<br>antécédent de 12 : 4x = 12, donc x = 3.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'f(x) = ax modélise une situation de {{a}} de coefficient {{b}}.', blanks: { a: 'proportionnalité', b: 'a' }, distract: ['soustraction', 'x', '0'], ex: 'Ex. : 5 m/s donne d(x) = 5x.' },
      { text: 'Pour l’{{a}} de x on multiplie par a ; pour l’{{b}} de y on divise par a.', blanks: { a: 'image', b: 'antécédent' }, distract: ['opposé', 'quotient', 'inverse'], ex: 'Ex. : f(x) = 4x : image de 12 : 48 ; antécédent : 3.' }] },
    { t: 'cahier', title: 'Bilan : fonction linéaire', lines: [
      '<strong>Titre :</strong> Fonction linéaire et proportionnalité.',
      '[[f(x) = ax]] modélise une [[proportionnalité]] de coefficient a.',
      'Hausse de t % : a = 1 + t/100 ; baisse : a = 1 − t/100.',
      '[[Image]] de x : a × x.',
      '[[Antécédent]] de y : y ÷ a (a non nul).',
      'Ex. : f(x) = 5x : image de 8 [[40]], antécédent de 65 [[13]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelles fonctions sont linéaires ?', c: ['f(x) = 7x', 'g(x) = −2,5x', 'h(x) = x/3', 'k(x) = 3x + 4'], a: [0, 1, 2], e: 'k ajoute 4 : elle n’est pas de la forme ax.' },
      { p: 'f(x) = 6x. Quel est l’antécédent de 42 ?', c: ['7', '252', '36', '48'], a: 0, e: '42 ÷ 6 = 7.' },
      { p: 'Un prix augmente de 10 %. Quelle fonction donne le nouveau prix ?', c: ['p(x) = 1,1x', 'p(x) = 0,1x', 'p(x) = 0,9x', 'p(x) = x + 10'], a: 0, e: 'On multiplie par 1 + 0,10 = 1,1.' }] }
  ] },

  { id: 'p18', level: '3e', title: 'Trouver le coefficient', goal: 'a = f(x) ÷ x', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras retrouver f(x) = ax à partir d’un calcul ou de sa <strong>droite</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'La représentation graphique d’une fonction linéaire est :', c: ['Une droite passant par O(0 ; 0)', 'Une courbe passant par O', 'Une droite horizontale loin de O', 'Un cercle de centre O'], a: 0, e: 'C’est une proportionnalité : la droite passe par l’origine.' },
      { p: 'Que vaut (−12) ÷ 4 ?', c: ['−3', '3', '−8', '−48'], a: 0, e: 'Négatif ÷ positif = négatif.' }] },
    { t: 'text', k: 'discover', title: 'Par le calcul', html: 'Il suffit d’une image d’un nombre non nul.<br>f est linéaire et f(4) = 10.<br>① a × 4 = 10.<br>② a = 10 ÷ 4 = 2,5.<br>③ <strong>f(x) = 2,5x</strong>.', bar: { m: 'draw', arrows: [['4', '10'], '× 2,5'] } },
    { t: 'steps', title: 'Sur un graphique', intro: 'La droite de g passe par O et par A(3 ; −6).', bar: { m: 'draw', graph: { xl: 'x', yl: 'y', xmin: 0, xmax: 4, xs: 1, ymin: -8, ymax: 2, ys: 2, lines: [[[0, 0], [4, -8]]], pts: [[3, -6]], guide: [3, -6] } }, steps: [
      'Je lis le point A : x = 3 et g(3) = −6.',
      'a = g(3) ÷ 3 = −6 ÷ 3 = −2.',
      'Donc <strong>g(x) = −2x</strong>.'] },
    { t: 'try', spec: { prop: 'coefa', o: { way: 'read' } }, label: 'À toi : lis le graphique' },
    { t: 'try', spec: { prop: 'coefa', o: { way: 'calc' } }, label: 'À toi : par le calcul' },
    { t: 'text', k: 'proof', title: 'Le calcul de a', html: '<em>Propriété démontrée.</em><br>Si f(x) = ax avec x non nul, on divise les deux membres par x : a = f(x)/x.<br>Pour aller plus loin (non évalué) : le théorème de Thalès montre que y/x est le même en tout point de la droite.' },
    { t: 'text', k: 'trap', html: 'N’inverse pas abscisse et ordonnée !<br>La droite passe par A(2 ; 6) : a = 6 ÷ 2 = 3 (ordonnée ÷ abscisse).<br>2 ÷ 6 est FAUX : f(x) = 3x vérifie 3 × 2 = 6.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour trouver a, on divise l’{{a}} par le nombre non nul {{b}}.', blanks: { a: 'image', b: 'x' }, distract: ['abscisse', '0', '1'], ex: 'Ex. : f(4) = 10 donne a = 2,5.' },
      { text: 'La droite passe par O et par A : le coefficient vaut l’{{a}} de A divisée par son {{b}}.', blanks: { a: 'ordonnée', b: 'abscisse' }, distract: ['origine', 'opposé', 'graduation'], ex: 'Ex. : A(3 ; −6) donne a = −2.' }] },
    { t: 'cahier', title: 'Bilan : déterminer a', lines: [
      '<strong>Titre :</strong> Déterminer une fonction linéaire.',
      'f(x) = ax se représente par une [[droite]] passant par l’[[origine]].',
      'Un nombre non nul et son image : [[a = f(x) ÷ x]].',
      'Sur un graphique : [[a = ordonnée ÷ abscisse]].',
      'Ex. : A(3 ; −6) : a = [[−2]], donc f(x) = [[−2x]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'f est linéaire et f(5) = 15. Que vaut f(x) ?', c: ['f(x) = 3x', 'f(x) = 10x', 'f(x) = 75x', 'f(x) = x/3'], a: 0, e: 'a = 15 ÷ 5 = 3.' },
      { p: 'La droite passe par O et B(4 ; −12). Quel est a ?', c: ['−3', '3', '−8', '−48'], a: 0, e: '−12 ÷ 4 = −3.' },
      { p: 'Quels points sont sur la droite de f(x) = −2x ?', c: ['(0 ; 0)', '(3 ; −6)', '(−2 ; 4)', '(4 ; −2)'], a: [0, 1, 2], e: 'On vérifie y = −2x. Pour 4, on attend −8.' }] }
  ] },

  { id: 'p20', level: '3e', title: 'Problèmes de brevet', goal: 'De vrais sujets', dense: true, pages: [
    { t: 'text', k: 'goal', html: 'Voici des problèmes de <strong>vrais sujets de brevet</strong>. Tu connais déjà tous les outils !<br>Tu sauras choisir la bonne méthode : passer par 1, trouver une part d’un ratio ou convertir les unités.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Une voiture roule à 90 km/h. Combien de temps met-elle pour parcourir 45 km ?<br><em>(Sujet 0 B, 2026)</em>', c: ['30 min', '15 min', '45 min', '1 h'], a: 0, e: '45 km, c’est la moitié de 90 km : il faut la moitié d’une heure, soit 30 min.' },
      { p: 'La longueur et la largeur du drapeau de la France sont dans le ratio 3 : 2. Quelle est la largeur d’un drapeau de longueur 90 cm ?<br><em>(D’après Brevet, Métropole, sept. 2025)</em>', c: ['60 cm', '54 cm', '135 cm', '45 cm'], a: 0, e: '3 parts valent 90 cm, donc 1 part vaut 30 cm. La largeur est 2 × 30 = 60 cm.' }] },
    { t: 'text', k: 'discover', title: 'Ma méthode', html: '① Je repère les deux grandeurs et je vérifie qu’elles sont <strong>proportionnelles</strong>.<br>② J’écris les données avec les <strong>mêmes unités</strong>.<br>③ Je cherche la valeur pour <strong>1</strong> : 1 m³, 1 min ou 1 part.<br>④ Je multiplie ou je divise, puis j’écris l’unité demandée.' },
    { t: 'text', k: 'discover', title: 'Lis l’énoncé', html: 'Pour faire 1 m³ de béton, il faut 250 kg de ciment.<br>a. Quelle masse de ciment faut-il pour 4 m³ de béton ?<br>b. Les masses de ciment, de gravier et de sable sont dans le ratio 2 : 7 : 5. Quelles masses de gravier et de sable faut-il pour ces 4 m³ ?<br><em>(D’après Brevet, Amérique du Nord, mai 2024)</em>' },
    { t: 'steps', title: 'Le béton', intro: '250 kg de ciment pour 1 m³ de béton. On prépare 4 m³. Ciment, gravier et sable : ratio 2 : 7 : 5.', steps: [
      'a. Ciment pour 4 m³ : 4 × 250 = <strong>1 000 kg</strong>.',
      'b. Le ciment correspond à 2 parts, donc 1 part vaut 1 000 ÷ 2 = 500 kg.',
      'Le gravier correspond à 7 parts : 7 × 500 = <strong>3 500 kg</strong>.',
      'Le sable correspond à 5 parts : 5 × 500 = <strong>2 500 kg</strong>.'] },
    { t: 'try', spec: { prop: 'mix', o: { exam: true } }, serie: { prop: 'mix' }, stepQ: true, label: 'À toi : le cocktail' },
    { t: 'try', spec: { prop: 'harvest', o: { exam: true } }, serie: { prop: 'harvest' }, stepQ: true, label: 'À toi : la moisson' },
    { t: 'try', spec: { prop: 'fill', o: { exam: true } }, serie: { prop: 'fill' }, stepQ: true, label: 'À toi : la piscine' },
    { t: 'text', k: 'trap', title: 'Heures et minutes', html: 'Une heure dure <strong>60 min</strong>, pas 100 min !<br>2 000 ÷ 60 ≈ 33,33 : cela ne fait <strong>PAS</strong> 33 h 33 min.<br>On pose la division euclidienne : 2 000 = 33 × 60 + 20.<br>La durée est 33 h 20 min.<br><strong>Vérifie :</strong> 33 h font 1 980 min, et 1 980 + 20 = 2 000.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Avant de calculer, on écrit toutes les données dans les mêmes {{a}}.', blanks: { a: 'unités' }, distract: ['ratios', 'tableaux', 'quotients'], ex: 'Ex. : 24 m³ = 24 000 L avec un débit en L/min.' },
      { text: 'Dans un ratio, on calcule d’abord la valeur d’une {{a}}, puis on {{b}}.', blanks: { a: 'part', b: 'multiplie' }, distract: ['somme', 'additionne', 'soustrait'], ex: 'Ex. : 2 parts valent 1 000 kg. On calcule 1 000 ÷ 2 = 500, puis 7 × 500 = 3 500 kg.' },
      { text: 'Pour écrire une durée en heures et minutes, on divise les minutes par {{a}} : le {{b}} donne les minutes.', blanks: { a: '60', b: 'reste' }, distract: ['100', 'quotient', '3,6'], ex: 'Ex. : 2 000 = 33 × 60 + 20, soit 33 h 20 min.' }] },
    { t: 'cahier', title: 'Bilan : problèmes de brevet', lines: [
      '<strong>Titre :</strong> Problèmes de brevet, proportionnalité.',
      '① Je vérifie que les grandeurs sont [[proportionnelles]].',
      '② J’écris les données dans les [[mêmes unités]].',
      '③ Je cherche la valeur pour [[1]] : 1 m³, 1 min ou 1 part.',
      'Ex. : ratio 2 : 7 : 5 et 1 000 kg de ciment : 1 part = [[500]] kg, gravier = [[3 500]] kg.',
      'Ex. : 2 000 min = 33 × 60 + 20, soit [[33 h 20 min]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un éléphant court à 5 m/s. Est-il plus rapide qu’un cochon à 17 km/h ?<br><em>(D’après Brevet, Métropole et Antilles, sept. 2024)</em>', c: ['Oui : 18 km/h', 'Non : 5 < 17', 'Non : 3 km/h', 'Oui : 50 km/h'], a: 0, e: '5 × 3,6 = 18 km/h, et 18 > 17.' },
      { p: 'Un vélo roule à la vitesse moyenne de 20 km/h. Quelle est la durée d’un trajet de 15 km ?<br><em>(Brevet, Antilles et Guyane, juin 2026)</em>', c: ['45 min', '75 min', '30 min', '1 h 20 min'], a: 0, e: '15 ÷ 20 = 0,75 h, soit 0,75 × 60 = 45 min.' }] }
  ] },

  // Fiche mémo : une ligne par leçon, affichée seulement quand la leçon est terminée (une page par classe)
  { id: 'pm', title: 'Fiche mémo', goal: 'Une ligne par leçon', pages: [
    { t: 'text', k: 'retain', title: 'Fiche mémo — 6e', parts: [
      { lid: 'p1', html: '• Proportionnel : on multiplie les deux grandeurs par un même nombre non nul.' },
      { lid: 'p2', html: '• Si on multiplie ou divise une grandeur par un nombre, on fait de même avec l’autre.' },
      { lid: 'p3', html: '• En proportionnalité, on peut additionner ou soustraire deux colonnes.' },
      { lid: 'p4', html: '• On divise pour trouver la valeur pour 1, puis on multiplie par la quantité cherchée.' },
      { lid: 'p5', html: '• Tableau : chaque ligne a une grandeur et une unité.' },
      { lid: 'p6', html: '• Échelle graphique : dessin et réalité sont proportionnels.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 5e', parts: [
      { lid: 'p7', html: '• Coefficient : on multiplie par lui ; dans l’autre sens, on divise.' },
      { lid: 'p8', html: '• Un tableau est proportionnel si tous les quotients sont égaux.' },
      { lid: 'p9', html: '• Échelle 1/500 : 1 cm représente 500 cm, soit 5 m.' },
      { lid: 'p10', html: '• Vitesse = distance ÷ durée ; distance = vitesse × durée.' },
      { lid: 'p11', html: '• Graphique : droite (ou points alignés) passant par l’origine.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
      { lid: 'p12', html: '• Produit en croix : multiplier la diagonale, diviser par le troisième.' },
      { lid: 'p13', html: '• Ratio 2 : 3 : a/2 = b/3, dans l’ordre.' },
      { lid: 'p14', html: '• Partage : additionner les nombres du ratio, trouver 1 part, multiplier.' },
      { lid: 'p15', html: '• y = k × x : proportionnalité (d = vt, U = RI, L = 2πr).' },
      { lid: 'p16', html: '• On multiplie les longueurs par k : agrandissement si k > 1, réduction si 0 < k < 1.' },
      { lid: 'p19', html: '• De m/s en km/h, on multiplie par 3,6. Volume : 1 m³ = 1 000 L.' }] },
    { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
      { lid: 'p17', html: '• f(x) = ax : image ax, antécédent y ÷ a (a non nul).' },
      { lid: 'p18', html: '• a = f(x) ÷ x, soit ordonnée ÷ abscisse (x non nul).' },
      { lid: 'p20', html: '• Problème de brevet : mêmes unités, valeur pour 1 (ou pour une part), puis conversion finale.' }] }
  ] }
);

// Réponse écrite (pavé ou cases) sur « p18 »
for (const l of CHAPTERS.prop.course) if (l.id === 'p18') for (const p of l.pages) if (p.t === 'try') p.write = true;
