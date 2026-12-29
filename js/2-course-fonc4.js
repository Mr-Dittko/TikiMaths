/* ===== 2 · DATA COURS « FONCTIONS », fin : 3e, fn13 à fn18 (modéliser, comparer, tableur, fonction carré facultative, brevet), et fiche mémo. Notes : docs/contenu/fonctions_lot4.md ===== */
{ const K = FoncKit, S = (rows, hit) => K.sheet(rows, hit), T3 = (xs, ...rows) => K.table3(xs, rows), D = (l, o) => K.plane(l, o);
  const gym = o => K.duo([[8, 0, 'A'], [3, 30, 'B']], { xl: 'Séances', yl: 'Prix (€)', xs: 2, mx: 1, ys: 20, my: 10, xmax: 10, ymax: 80, at: 6, ...o });
  const dnb = o => K.quad(x => (x - 1) * (x + 3), [2, 1], { names4: ['C₁', 'C₂'], xmin: -4, xmax: 4, ...o }), cine = o => K.duo([[11, 0, 'd₁'], [5, 50, 'd₂'], [0, 240, 'd₃']], { xl: 'Entrées', yl: 'Prix (€)', xs: 5, mx: 0, ys: 50, my: 0, xmax: 45, ymax: 300, at: 10, ...o });
  const L = [
FoncLesson('fn13', '3e', 'Trouver la fonction d’une situation', 'de l’énoncé à la formule', {
  aim: 'Tu sauras traduire un énoncé par une fonction, et dire quelles valeurs x peut prendre.',
  recall: [['Un rectangle a un périmètre de 24 cm. Combien trouve-t-on en ajoutant sa longueur et sa largeur ?', ['12 cm', '24 cm', '48 cm', '6 cm'], 'C’est la moitié du périmètre : 24 ÷ 2 = 12.'], ['Quelle expression obtient-on en développant x(9 − x) ?', ['9x − x²', '9x − x', '9 − x²', '9x − 2x'], 'On multiplie 9 par x, puis x par x.']],
  see: [['Un rectangle', 'Un rectangle a un périmètre de 30 cm. Un côté mesure x cm.<br>① La longueur et la largeur ajoutées donnent :<br>30 ÷ 2 = 15<br>② L’autre côté mesure 15 − x.<br>③ Je multiplie les deux côtés pour trouver l’aire :<br>A(x) = x(15 − x)', K.rect(['15 − x', 'x'], 'Rectangle de côtés x et 15 − x.')],
    ['Une fonction pour modéliser', 'La fonction A donne l’aire pour chaque valeur de x. On dit qu’elle <strong>modélise</strong> la situation.<br>Pour un côté de 4 cm :<br>A(4) = 4 × (15 − 4) = 44<br>L’aire est 44 cm².<br>Les longueurs x et 15 − x sont positives : x est compris entre 0 et 15.']],
  walk: [['Une plaque découpée', 'Dans une plaque de 26 cm sur 18 cm, on retire quatre carrés de côté x cm. Quelle fonction R donne l’aire restante ?', ['Aire de la plaque, en cm² :<br>26 × 18 = 468', 'Aire des quatre carrés :<br>4 × x² = 4x²', 'Je soustrais :<br>R(x) = 468 − 4x²', 'Deux carrés tiennent sur la largeur : 2x ne dépasse pas 18. Donc x est compris entre 0 et 9.'], K.cut(26, 18, 4)],
    ['Un drone qui descend', 'Un drone est à 120 m du sol. Il descend de 4 m par seconde. Quelle fonction h donne sa hauteur après x secondes ?', ['En x secondes, il descend de 4x mètres.', 'Je soustrais :<br>h(x) = 120 − 4x', 'Il touche le sol quand sa hauteur est 0 :<br>120 − 4x = 0<br>x = 30', 'La fonction h modélise la descente pour x compris entre 0 et 30.']]],
  kinds: ['a13', 'b13'], more: ['c13', 'd13'], write: [false, true],
  proof: [['Deux formules pour une aire', 'Un rectangle a pour côtés x et 15 − x.<br>Lou écrit : A(x) = x(15 − x)<br>Noé écrit : A(x) = 15x − x²<br>Je développe la formule de Lou :<br>x(15 − x) = 15x − x²<br>Les deux formules donnent la même fonction.<br><em>Démontré avec la distributivité.</em>']],
  trap: [['Un rectangle a un périmètre de 36 cm et un côté de x cm. Max pense que l’autre côté mesure 36 − x.<br>C’est faux : x et 36 − x ajoutés donnent 36, le périmètre entier.<br>Une longueur et une largeur donnent la moitié :<br>36 ÷ 2 = 18<br>L’autre côté mesure 18 − x.']],
  cloze: [['Modéliser une situation, c’est la traduire par une {{a}}.', 'fonction', ['consigne', 'réponse', 'unité'], 'Ex. : l’aire d’un carré de côté x se note A(x) = x².'],
    ['Une longueur ne peut pas être un nombre {{a}}.', 'négatif', ['décimal', 'entier', 'pair'], 'Ex. : si un côté mesure 9 − x, alors x ne dépasse pas 9.']],
  note: ['modéliser une situation', ['<strong>Titre :</strong> Trouver la fonction d’une situation.', 'Un rectangle a un périmètre de 44 cm et un côté de x cm.', 'Longueur et largeur ajoutées : 44 ÷ 2 = [[22]]', 'Autre côté : [[22 − x]]', 'Aire : A(x) = [[x(22 − x)]]', 'Les longueurs sont positives : x est compris entre 0 et [[22]].']],
  check: [['Un rectangle a un périmètre de 50 cm et un côté de x cm. Quelle expression donne son aire A(x) ?', ['x(25 − x)', 'x(50 − x)', '50x', '25 − x'], '50 ÷ 2 = 25<br>L’autre côté mesure 25 − x.'],
    ['Une bougie de 21 cm diminue de 3 cm par heure. Sa hauteur est h(x) = 21 − 3x après x heures. Quelles valeurs x peut-il prendre ?', ['De 0 à 7', 'De 0 à 21', 'De 0 à 3', 'De 7 à 21'], 'Elle est entièrement brûlée quand 21 − 3x = 0, donc pour x = 7.']]
}),
FoncLesson('fn14', '3e', 'Comparer deux fonctions', 'résoudre f(x) = g(x)', {
  aim: 'Tu sauras trouver pour quel nombre deux fonctions ont la même image, avec un tableau, un graphique ou un calcul.',
  recall: [['Quelle est la solution de cette équation ?<br>7x = 4x + 15', ['5', '15', '3', '11'], 'On soustrait 4x : 3x = 15<br>On divise par 3 : x = 5'], ['Le point (2 ; 9) est sur la courbe de f et sur celle de g. Quelle égalité est vraie ?', ['f(2) = g(2)', 'f(9) = g(9)', 'f(2) = g(9)', 'f(9) = 2'], 'f(2) = 9 et g(2) = 9']],
  see: [['Avec un tableau', `Une salle de sport propose deux tarifs.<br>Tarif A : 8 € la séance.<br>f(x) = 8x<br>Tarif B : 30 €, puis 3 € la séance.<br>g(x) = 3x + 30${T3([2, 4, 6, 8], ['f(x)', [16, 32, 48, 64]], ['g(x)', [36, 42, 48, 54]])}Pour x = 6, les deux images sont égales : 6 est une solution de l’équation f(x) = g(x).`],
    ['Avec un graphique', 'Les deux droites se coupent en un point. Je lis son <strong>abscisse</strong> : 6.<br>C’est la solution de f(x) = g(x).<br>Avant 6 séances, A est en dessous : il est moins cher.<br>Après 6 séances, B est moins cher.', gym({ guide: [6, 48] })]],
  walk: [['Avec un calcul', 'Pour combien de séances les deux prix sont-ils égaux ?', ['J’écris l’équation f(x) = g(x) :<br>8x = 3x + 30', 'Je soustrais 3x aux deux membres :<br>5x = 30', 'Je divise par 5 :<br>x = 6', 'Je vérifie avec les deux images :<br>f(6) = 8 × 6 = 48<br>g(6) = 3 × 6 + 30 = 48']]],
  kinds: ['a14', 'b14'], more: ['c14', 'd14', 'e14'],
  proof: [['Pourquoi l’abscisse ?', 'Un point est sur les deux courbes. Son abscisse est x.<br>Il est sur la courbe de f : son ordonnée est f(x).<br>Il est sur la courbe de g : son ordonnée est g(x).<br>Ce point a une seule ordonnée, donc f(x) = g(x).<br>Son abscisse est bien une solution de l’équation.<br><em>Démontré avec la définition de la courbe.</em>']],
  trap: [['On cherche la solution de f(x) = g(x). Nino voit le point commun (−1 ; 3) et répond 3.<br>C’est faux : 3 est l’image commune.<br>La solution est la valeur de x, donc l’abscisse : −1.', D([[-1, 2, 'f'], [2, 5, 'g']], { ymin: -2, ymax: 6, pts: [[-1, 3]] })]],
  cloze: [['Deux courbes se coupent en un point. La solution de f(x) = g(x) est son {{a}}.', 'abscisse', ['ordonnée', 'image', 'aire'], 'Ex. : elles se coupent en (4 ; 7), donc la solution est 4.'],
    ['Pour vérifier une solution, je calcule les deux {{a}}.', 'images', ['droites', 'équations', 'antécédents'], 'Ex. : f(4) = 7 et g(4) = 7']],
  note: ['comparer deux fonctions', ['<strong>Titre :</strong> Résoudre f(x) = g(x).', 'Dans un tableau : je cherche une colonne avec deux images [[égales]].', 'Sur un graphique : je lis l’[[abscisse]] du point commun.', 'Par le calcul :<br>9x = 4x + 35<br>5x = [[35]]<br>x = [[7]]']],
  check: [['Quelle est la solution de f(x) = g(x) ?', ['2', '1', '−2', '3'], 'Les droites se coupent au point (2 ; 1).', 0, D([[-1, 3, 'f'], [2, -3, 'g']], { ymin: -4, ymax: 5 })],
    ['f(x) = 6x − 1<br>g(x) = 2x + 11<br>Quelle est la solution de f(x) = g(x) ?', ['3', '17', '12', '4'], '6x − 1 = 2x + 11<br>4x = 12<br>x = 3']]
}),
FoncLesson('fn15', '3e', 'Utiliser un tableur', 'une formule, puis on l’étire', {
  aim: 'Tu sauras écrire la formule d’une fonction dans un tableur et dire ce qu’elle devient quand on l’étire.',
  recall: [['h(x) = 4x + 7<br>Quelle est l’image de 5 par h ?', ['27', '52', '16', '48'], 'h(5) = 4 × 5 + 7 = 20 + 7 = 27'], ['Combien vaut 10 − 2 × 3 ?', ['4', '24', '6', '−4'], 'On calcule d’abord le produit : 10 − 6 = 4.']],
  see: [['Les cellules', `Un <strong>tableur</strong> est un logiciel qui calcule dans un tableau. Les colonnes portent des lettres, les lignes portent des numéros.${S([['x', 0, 1, 2, 3], ['f(x)', '', '', '', '']], 'C1')}La cellule encadrée est dans la colonne C et la ligne 1 : son adresse est C1.<br>Elle contient le nombre 1.`],
    ['Écrire une formule', `f(x) = 3x + 2${S([['x', 0, 1, 2, 3], ['f(x)', 2, '', '', '']], 'B2')}Dans B2, on saisit :<br><strong>=3*B1+2</strong><br>① Une formule commence par le signe =.<br>② Le signe * veut dire « multiplié par ».<br>③ B1 est l’adresse du nombre x.`],
    ['Étirer la formule', `f(x) = 3x + 2<br>On étire B2 vers la droite. Le tableur recopie la formule et change la lettre :<br>C2 contient =3*C1+2<br>D2 contient =3*D1+2${S([['x', 0, 1, 2, 3], ['f(x)', 2, 5, 8, 11]], 'D2')}Chaque image est calculée avec le nombre écrit au-dessus.`]],
  walk: [['Chercher une solution', `Un rectangle a un périmètre de 40 cm et un côté de x cm. Son aire est A(x) = x(20 − x). On cherche une aire de 75 cm².${S([['x', 3, 4, 5, 6], ['A(x)', 51, 64, 75, 84]], 'B2')}`, ['Dans B2, je saisis :<br>=B1*(20-B1)', 'J’étire la formule vers la droite.', 'Je cherche 75 dans la ligne 2 : il est en D2.', 'Au-dessus, je lis 5. Un côté de 5 cm donne une aire de 75 cm².']]],
  kinds: ['a15', 'b15'], more: ['c15', 'd15'],
  proof: [['Le tableau ne montre pas tout', `f(x) = 4x − 2 et g(x) = 2x + 3${T3([0, 1, 2, 3], ['f(x)', [-2, 2, 6, 10]], ['g(x)', [3, 5, 7, 9]])}Aucune colonne n’a deux images égales. Pourtant :<br>4x − 2 = 2x + 3<br>2x = 5<br>x = 2,5<br>La solution existe, mais 2,5 n’est pas dans le tableau.<br><em>Démontré par un contre-exemple.</em>`]],
  trap: [[`g(x) = 6x + 1${S([['x', 2, 3, 4], ['g(x)', 13, 13, 13]], 'B2')}Zoé saisit =6*2+1 dans B2, puis elle étire. Elle obtient 13 partout.<br>C’est faux : sa formule ne contient pas d’adresse, donc rien ne change.<br>Il faut saisir =6*B1+1.`]],
  cloze: [['Dans un tableur, une formule commence par le signe {{a}}.', 'égal', ['plus', 'fois', 'moins'], 'Ex. : =7*B1-5'],
    ['Quand on étire une formule vers la droite, la {{a}} de la colonne change.', 'lettre', ['largeur', 'couleur', 'hauteur'], 'Ex. : =7*B1-5 devient =7*C1-5.']],
  note: ['utiliser un tableur', ['<strong>Titre :</strong> Formule de tableur.', 'f(x) = 5x − 4, avec x en B1', 'Dans B2, je saisis : [[=5*B1-4]]', 'La formule commence par le signe [[=]].', 'J’étire vers la droite : C2 contient [[=5*C1-4]].']],
  check: [[`h(x) = 9 − x<br>Quelle formule saisir en B2 ?${S([['x', 'h(x)'], [4, ''], [5, '']], 'B2')}`, ['=9-A2', '=9-B2', '9-A2', '=9-4'], 'Le nombre x est dans la cellule A2. La formule commence par le signe =.'],
    ['B2 contient =2*B1+8. On étire vers la droite. Que contient E2 ?', ['=2*E1+8', '=2*B1+8', '=2*E2+8', '=2*B4+8'], 'La lettre change : B1 devient E1.']]
}),
FoncLesson('fn16', '3e', 'La fonction carré (facultatif)', 'x² = a sur un graphique', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2028.<br>Tu sauras reconnaître la courbe de la fonction carré et y lire les solutions de x² = a.',
  recall: [['Combien vaut (−3)² ?', ['9', '−9', '−6', '6'], '(−3) × (−3) = 9'], ['Quelles sont les solutions de l’équation x² = 49 ?', ['7 et −7', '7 seulement', '24,5', 'Aucune'], '7² = 49 et (−7)² = 49']],
  see: [['La courbe', `f(x) = x²${K.table('x', [-3, -2, -1, 0, 1, 2, 3], 'f(x)', [9, 4, 1, 0, 1, 4, 9])}Les points ne sont pas alignés. On trace la courbe à main levée : elle s’appelle une <strong>parabole</strong>.`, K.sq({ pts: [-3, -2, -1, 0, 1, 2, 3].map(x => [x, x * x]) })],
    ['Deux côtés identiques', 'Les nombres −3 et 3 ont la même image, 9.<br>L’axe des ordonnées est un axe de symétrie de la courbe.<br>La courbe ne descend jamais sous l’axe des abscisses : un carré est toujours positif ou nul.', K.sq({ guides: [[-3, 9], [3, 9]] })]],
  walk: [['Résoudre x² = 4', 'Quelles sont les solutions de x² = 4 ?', ['Je repère 4 sur l’axe des ordonnées.', 'La ligne horizontale rencontre la courbe deux fois.', 'Je lis les abscisses : les solutions sont −2 et 2.', 'Et pour x² = −1 ? À la hauteur −1, il n’y a aucun point : pas de solution.'], K.sq({ guides: [[-2, 4], [2, 4]] })]],
  kinds: ['a16', 'b16'], more: ['c16', 'd16', 'e16'], write: [false, false],
  proof: [['Pourquoi cette symétrie ?', 'Prenons un nombre x et son opposé −x.<br>(−x)² = (−x) × (−x) = x²<br>Ils ont la même image.<br>Les points d’abscisses x et −x sont donc à la même hauteur, de chaque côté de l’axe des ordonnées.<br><em>Démontré avec la règle des signes.</em>']],
  trap: [['Ali place les points (0 ; 0) et (1 ; 1), puis il les relie avec sa règle.<br>C’est faux. Sur son segment, le point d’abscisse 0,5 a pour ordonnée 0,5.<br>Or f(0,5) = 0,5² = 0,25.<br>La courbe passe plus bas : on la trace à main levée.']],
  cloze: [['La courbe de la fonction carré est une {{a}}.', 'parabole', ['droite', 'diagonale', 'médiatrice'], 'Ex. : elle passe par (0 ; 0), (2 ; 4) et (−2 ; 4).'],
    ['Deux nombres {{a}} ont le même carré.', 'opposés', ['voisins', 'inverses', 'positifs'], 'Ex. : 5² = 25 et (−5)² = 25']],
  note: ['la fonction carré', ['<strong>Titre :</strong> La fonction carré, f(x) = x².', 'Sa courbe est une [[parabole]].', 'L’axe des ordonnées est un axe de [[symétrie]].', 'Les solutions de x² = 9 sont [[−3 et 3]].', 'x² = −4 n’a [[aucune]] solution.']],
  check: [['Quelles sont les solutions de x² = 1 ?', ['−1 et 1', '1 seulement', '0 et 1', 'Aucune'], 'À la hauteur 1, on rencontre la courbe pour x = −1 et pour x = 1.', 0, K.sq()],
    ['Combien l’équation x² = −16 a-t-elle de solutions ?', ['Aucune', 'Une', 'Deux', 'Quatre'], 'Un carré n’est jamais négatif.']]
}),
FoncLesson('fn17', '3e', 'Brevet : deux fonctions', 'un exercice de 2026 en entier', {
  aim: 'Tu sauras résoudre en entier un exercice de brevet : calcul, équation, tableur, graphique et justification.',
  recall: [['h(x) = (x − 4)(x + 2)<br>Quelle est l’image de −1 par h ?', ['−5', '5', '−3', '−15'], 'h(−1) = (−1 − 4) × (−1 + 2) = −5 × 1 = −5'], ['Quelles sont les solutions de x² − 25 = 0 ?', ['5 et −5', '5 seulement', '12,5', '0 et 25'], 'x² = 25, donc x = 5 ou x = −5.']],
  see: [['Questions 1 et 2 : calculer', '<em>D’après le brevet 2026, exercice 2.</em><br>f(x) = (x − 1)(x + 3)<br>g(x) = 2x + 1<br>① Calculer f(−4) :<br>f(−4) = (−4 − 1) × (−4 + 3)<br>f(−4) = −5 × (−1) = 5<br>② Trouver l’antécédent de 2 par g :<br>2x + 1 = 2<br>2x = 1<br>x = 0,5'],
    ['Question 3 : le tableur', `Voici un extrait de la feuille de calcul.${S([['x', 0, 1, 2, 3, 4], ['f(x)', -3, 0, 5, 12, 21], ['g(x)', 1, 3, 5, 7, 9]], 'B3')}① Formule à saisir en B3, puis à étirer :<br>=2*B1+1<br>② Une solution de f(x) = g(x) :<br>dans la colonne D, les deux images sont égales à 5. La solution est 2.`],
    ['Question 4 : le graphique', '① La fonction g est affine : sa courbe est la droite C₂. La courbe C₁ est celle de f.<br>② Les courbes se coupent en deux points. Les solutions de f(x) = g(x) sont leurs abscisses : −2 et 2.', dnb({ pts: [[-2, -3], [2, 5]] })]],
  walk: [['Question 5 : justifier', 'Lola affirme : f(x) = g(x) a les mêmes solutions que x² − 4 = 0. A-t-elle raison ?', ['Je développe f(x) :<br>(x − 1)(x + 3) = x² + 3x − x − 3', 'Je réduis :<br>f(x) = x² + 2x − 3', 'J’écris l’équation :<br>x² + 2x − 3 = 2x + 1', 'Je soustrais 2x, puis 1, aux deux membres :<br>x² − 4 = 0', 'C’est la même équation, écrite autrement : Lola a raison.']]],
  kinds: ['a17', 'b17'], more: ['c17', 'd17'], write: [false, true],
  trap: [[`f(x) = (x − 1)(x + 5)<br>g(x) = 4x + 4${T3([0, 1, 2, 3, 4], ['f(x)', [-5, 0, 7, 16, 27]], ['g(x)', [4, 8, 12, 16, 20]])}Rayan lit 3 et conclut : « 3 est la seule solution. »<br>C’est faux : le tableau s’arrête à 0. Pour x = −3 :<br>f(−3) = −4 × 2 = −8<br>g(−3) = 4 × (−3) + 4 = −8<br>−3 est aussi une solution.`]],
  cloze: [['« Par lecture graphique » : je lis la réponse sur le {{a}}.', 'dessin', ['calcul', 'brouillon', 'programme'], 'Ex. : je lis l’abscisse de chaque point commun.'],
    ['Pour comparer (x − 1)(x + 3) et x² + 2x − 3, je peux {{a}} la première expression.', 'développer', ['diviser', 'mesurer', 'tracer'], 'Ex. : (x − 2)(x + 5) = x² + 3x − 10']],
  note: ['brevet, deux fonctions', ['<strong>Titre :</strong> Brevet : f(x) = g(x).', 'Image : je [[remplace]] x. Antécédent : je résous une [[équation]].', 'Tableur : la formule commence par [[=]] et contient une adresse.', 'Graphique : je lis les [[abscisses]] des points communs.', 'Justifier : je [[développe]], je réduis, puis je conclus par une phrase.']],
  check: [['f(x) = (x − 2)(x + 6)<br>Combien vaut f(−3) ?', ['−15', '15', '−3', '−9'], 'f(−3) = (−3 − 2) × (−3 + 6) = −5 × 3 = −15'],
    ['f(x) = (x − 2)(x + 5)<br>g(x) = 3x − 1<br>Quelle équation a les mêmes solutions que f(x) = g(x) ?', ['x² − 9 = 0', 'x² + 9 = 0', 'x² − 11 = 0', 'x² + 6x = 0'], 'x² + 3x − 10 = 3x − 1<br>x² − 9 = 0']]
}),
FoncLesson('fn18', '3e', 'Brevet : situation concrète', 'trois tarifs à comparer', {
  aim: 'Tu sauras comparer plusieurs tarifs au brevet : associer une fonction, lire un graphique et conclure par une phrase.',
  recall: [['Quelle est la solution de cette équation ?<br>10x = 4x + 30', ['5', '30', '6', '3'], '6x = 30, donc x = 5.'], ['Quelle est la droite d’une fonction linéaire ?', ['Elle passe par l’origine', 'Elle est horizontale', 'Elle descend', 'Elle est verticale'], 'f(0) = a × 0 = 0']], wide: true,
  see: [['L’énoncé', '<em>D’après le brevet 2024, Amérique du Nord, exercice 3.</em><br>Un cinéma propose trois tarifs. On note x le nombre d’entrées.<br>• Classique : 11 € par entrée.<br>h(x) = 11x<br>• Essentiel : 50 € par an, puis 5 € par entrée.<br>f(x) = 50 + 5x<br>• Liberté : 240 € par an, entrées illimitées.<br>g(x) = 240'],
    ['Le graphique', 'Droite d₁ : Classique<br>Droite d₂ : Essentiel<br>Droite d₃ : Liberté<br>Quel prix est proportionnel au nombre d’entrées ?<br>La droite d₁ passe par l’origine, donc h est linéaire. C’est le tarif Classique.', cine()]],
  walk: [['Avec 200 €', 'Quel tarif donne le plus d’entrées ?', ['Classique :<br>11 × 18 = 198<br>11 × 19 = 209<br>J’ai 18 entrées.', 'Essentiel :<br>50 + 5x = 200<br>x = 30<br>J’ai 30 entrées.', 'Liberté coûte 240 € : c’est trop cher.', 'Je conclus : avec 200 €, le tarif Essentiel donne le plus d’entrées.']],
    ['Choisir Liberté', 'À partir de combien d’entrées le tarif Liberté est-il le moins cher ?', ['Je cherche quand Essentiel et Liberté sont égaux :<br>50 + 5x = 240', 'Je résous :<br>5x = 190<br>x = 38', 'Pour 38 entrées, Classique coûte plus cher :<br>11 × 38 = 418', 'Pour 38 entrées, Essentiel et Liberté coûtent 240 €. À partir de 39 entrées, Liberté est le moins cher.'], cine({ guide: [38, 240] })]],
  kinds: ['a18', 'b18'], more: ['c18', 'd18'], write: [false, true],
  trap: [['À partir de combien d’entrées Essentiel est-il moins cher que Classique ?<br>11x = 5x + 50<br>6x = 50<br>x ≈ 8,3<br>Eva répond : « 8,3 entrées. » C’est impossible : un nombre d’entrées est entier.<br>Pour 8 entrées : 88 € et 90 €.<br>Pour 9 entrées : 99 € et 95 €.<br>La réponse est 9 entrées.']],
  cloze: [['Un prix proportionnel est représenté par une droite qui passe par l’{{a}}.', 'origine', ['abscisse', 'image', 'aire'], 'Ex. : h(x) = 11x, donc h(0) = 0.'],
    ['Un nombre d’entrées est toujours un nombre {{a}}.', 'entier', ['pair', 'négatif', 'premier'], 'Ex. : je trouve x ≈ 6,4 et je teste 6, puis 7.']],
  note: ['brevet, comparer des tarifs', ['<strong>Titre :</strong> Brevet : comparer des tarifs.', 'J’écris une [[fonction]] pour chaque tarif.', 'Un prix proportionnel donne une droite qui passe par l’[[origine]].', 'Prix égaux : je résous une [[équation]] ou je lis le point commun.', 'Je [[teste]] les nombres entiers voisins.', 'Je conclus par une phrase.']],
  check: [['Tarif A : 9 € par entrée.<br>Tarif B : 40 € par an, puis 4 € par entrée.<br>Pour combien d’entrées les prix sont-ils égaux ?', ['8', '10', '5', '40'], '9x = 4x + 40<br>5x = 40<br>x = 8'],
    ['Quelles fonctions traduisent un prix proportionnel au nombre x d’entrées ?', ['f(x) = 7x', 'f(x) = 12x', 'f(x) = 7x + 20', 'f(x) = 120'], 'Il faut une fonction linéaire : f(x) = ax.', [0, 1]]]
}),
{ id: 'fnm', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'fn1', html: '• « La température en fonction du temps » : le temps se lit sur l’axe des abscisses.' },
    { lid: 'fn2', html: '• Formule : je fais le calcul avec un nombre, puis je remplace ce nombre par x.' },
    { lid: 'fn3', html: '• Tableau de valeurs : je remplace x par chaque nombre.' },
    { lid: 'fn4', html: '• Graphique : je place les points du tableau, puis je trace la courbe.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e : image, antécédent', parts: [
    { lid: 'fn5', html: '• f(8) = 30 : 30 est l’image de 8, et 8 est un antécédent de 30.' },
    { lid: 'fn6', html: '• Calculer une image : je remplace x. Un nombre négatif s’écrit entre parenthèses.' },
    { lid: 'fn7', html: '• Tableau : nombres de départ en première ligne, images en deuxième ligne.' },
    { lid: 'fn8', html: '• Courbe : une image se lit à partir des abscisses, un antécédent à partir des ordonnées.' },
    { lid: 'fn9', html: '• Calculer un antécédent de 12 : je résous l’équation f(x) = 12.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e : fonctions affines', parts: [
    { lid: 'fn10', html: '• Fonction affine : f(x) = ax + b. Si b est égal à 0, elle est linéaire.' },
    { lid: 'fn11', html: '• Sa courbe est une droite : deux points pour tracer, un troisième pour contrôler.' },
    { lid: 'fn12', html: '• b se lit sur l’axe vertical. J’avance de 1 et je monte de a.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e : problèmes', parts: [
    { lid: 'fn13', html: '• Modéliser : je traduis l’énoncé par une fonction, puis je cherche les valeurs possibles de x.' },
    { lid: 'fn14', html: '• f(x) = g(x) : je lis l’abscisse du point commun, ou je résous l’équation.' },
    { lid: 'fn15', html: '• Tableur : la formule commence par = et contient une adresse, comme =5*B1-4.' },
    { lid: 'fn16', html: '• x² = 9 a deux solutions, −3 et 3. x² = −4 n’en a aucune.' },
    { lid: 'fn17', html: '• Brevet : pour justifier, je développe, je réduis, puis je conclus par une phrase.' },
    { lid: 'fn18', html: '• Tarifs : je teste les nombres entiers voisins avant de conclure.' }] }
] }
  ];
  foncTidy(L); CHAPTERS.fonc.course.push(...L);
  CHAPTERS.fonc.programme = CHAPTERS.fonc.programme.replace('coefficient directeur)', 'coefficient directeur), problèmes modélisés par des fonctions, tableur. La fonction carré, du programme de 2026, est facultative');
}
