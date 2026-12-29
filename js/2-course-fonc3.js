/* ===== 2 · DATA COURS « FONCTIONS » : 3e, fn5 à fn9 (image et antécédent, calculer une image, lire un tableau, lire une courbe, calculer un antécédent). Notes : docs/contenu/fonctions_lot2.md ===== */
// p17 (proportionnalité) présente déjà les mots « image » et « antécédent » avec f(x) = ax ; ici, la fonction est quelconque
{ const K = FoncKit, T = (n, xs, ys) => K.table('x', xs, `${n}(x)`, ys), A = (...l) => ({ m: 'draw', arrows: l }), C = (P, o) => K.curve3(P, o);
  const c1 = [[-4, -1], [-3, 2], [-1, 4], [1, 2], [3, -2], [5, 2]], c2 = [[-4, 5], [-3, 2], [-2, 0], [0, -2], [2, 0], [3, 2], [4, 5]], c3 = [[-4, 0], [-2, 3], [0, 0], [2, -2], [4, 0], [5, 2]], c4 = [[-3, -2], [-1, 2], [1, 4], [3, 2], [5, -1]];
  const L = [
FoncLesson('fn5', '3e', 'Image et antécédent', 'lire g(3) = 15', {
  aim: 'Tu sauras lire et écrire une égalité comme g(3) = 15, puis dire quel nombre est l’image et quel nombre est un antécédent.',
  recall: [['On utilise la formule A = x² + 1. Combien vaut A pour x = 8 ?', ['65', '17', '81', '64'], 'A = 8² + 1 = 64 + 1 = 65'], ['Combien vaut (−6)² ?', ['36', '−36', '−12', '12'], '(−6) × (−6) = 36']],
  see: [['Une fonction', 'On choisit un nombre. On calcule son carré, puis on ajoute 6.<br>Chaque nombre de départ donne un seul résultat : c’est une <strong>fonction</strong>.<br>On lui donne un nom : g.', A(['1', '7'], ['3', '15'], ['10', '106'])],
    ['La notation g(x)', 'On note x le nombre de départ. C’est la <strong>variable</strong>.<br>Le résultat se note g(x). On lit « g de x ».<br>g(x) = x² + 6<br>On écrit aussi :<br>g : x ↦ x² + 6<br>On lit : « g est la fonction qui, à x, associe x² + 6 ».'],
    ['Lire une égalité', 'g(3) = 15<br>15 est <strong>l’image</strong> de 3 par la fonction g.<br>3 est <strong>un antécédent</strong> de 15 par la fonction g.<br>Le nombre de départ est entre parenthèses. Le résultat est à droite du signe égal.', A(['antécédent', 'image'], ['3', '15'])]],
  walk: [['D’une phrase à une égalité', '« L’image de 4 par la fonction h est −9. »', ['Le nombre de départ est 4 : il s’écrit entre parenthèses.', 'Le résultat est −9 : il s’écrit à droite du signe égal.', 'J’écris :<br>h(4) = −9']],
    ['Avec le mot antécédent', '« 7 est un antécédent de 2 par la fonction k. »', ['Un antécédent est un nombre de départ : 7 s’écrit entre parenthèses.', 'Son image est 2.', 'J’écris :<br>k(7) = 2']]],
  kinds: ['a5', 'b5'], more: ['c5', 'd5'], write: [false, true],
  proof: [['Un seul ou plusieurs ?', 'On reprend g(x) = x² + 6.<br>g(3) = 3² + 6 = 15<br>g(−3) = (−3)² + 6 = 15<br>Le nombre 15 a donc deux antécédents : 3 et −3.<br>Un nombre peut avoir plusieurs antécédents, mais il a une seule image.<br><em>Démontré par le calcul.</em>']],
  trap: [['On sait que f(5) = 20. Adam pense que f(5) veut dire f × 5.<br>C’est faux : f n’est pas un nombre, c’est le nom d’une fonction.<br>On lit « f de 5 ». Les parenthèses contiennent le nombre de départ.']],
  cloze: [['f(6) = 20<br>Le nombre 20 est l’{{a}} de 6 par la fonction f.', 'image', ['antécédent', 'inverse', 'opposé'], 'Ex. : h(2) = 11, et 11 est le résultat obtenu avec 2.'],
    ['Un nombre de départ est un {{a}} de son image.', 'antécédent', ['produit', 'coefficient', 'carré'], 'Ex. : h(2) = 11, et 2 est le nombre de départ.']],
  note: ['image et antécédent', ['<strong>Titre :</strong> Image et antécédent.', 'Une fonction associe à un nombre x un seul nombre, noté [[f(x)]].', 'f(8) = 30', '30 est l’[[image]] de 8 par f.', '8 est un [[antécédent]] de 30 par f.', 'Un nombre peut avoir plusieurs antécédents.'], A(['antécédent', 'image'], ['8', '30'])],
  check: [['On sait que h(−1) = 12. Quelle phrase est vraie ?', ['12 est l’image de −1', '−1 est l’image de 12', '12 est un antécédent de −1', 'h est égal à −12'], 'Le nombre entre parenthèses, −1, est le nombre de départ. Son image est 12.'],
    ['Comment lit-on f : x ↦ 5x − 2 ?', ['À x, f associe 5x − 2', 'À 5x − 2, f associe x', 'f est égal à 5x − 2', 'x est égal à 5x − 2'], 'La flèche va du nombre de départ x vers son image 5x − 2.']], wide: true
}),
FoncLesson('fn6', '3e', 'Calculer une image', 'remplacer x par un nombre', {
  aim: 'Tu sauras calculer l’image d’un nombre, même négatif, avec une formule ou un programme de calcul.',
  recall: [['Combien vaut 5 × (−7) ?', ['−35', '35', '−2', '−12'], 'Les deux facteurs sont de signes contraires : le produit est négatif.'], ['Combien vaut −9 + 4 ?', ['−5', '−13', '5', '13'], 'On part de −9 et on avance de 4.']],
  see: [['Remplacer x', 'f(x) = 7x − 4<br>Quelle est l’image de 5 ?<br>① Je remplace x par 5 :<br>f(5) = 7 × 5 − 4<br>② Je calcule d’abord le produit :<br>f(5) = 35 − 4 = 31<br>L’image de 5 par f est 31.'],
    ['Avec un nombre négatif', 'f(x) = 7x − 4<br>Quelle est l’image de −3 ?<br>① Je remplace x par −3, entre parenthèses :<br>f(−3) = 7 × (−3) − 4<br>② Je calcule :<br>f(−3) = −21 − 4 = −25']],
  walk: [['Avec un carré', 'On cherche l’image de −2 par la fonction h.<br>h(x) = x² − 5x', ['Je remplace chaque x par −2 :<br>h(−2) = (−2)² − 5 × (−2)', 'Je calcule le carré :<br>(−2)² = 4', 'Je calcule le produit :<br>5 × (−2) = −10', 'Je termine :<br>h(−2) = 4 − (−10) = 14']],
    ['Avec un programme', 'La fonction p donne le résultat de ce programme :<br>• Choisir un nombre<br>• Soustraire 6<br>• Multiplier par 3', ['Je cherche l’image de 2. Je pars de 2.', 'Je soustrais 6 :<br>2 − 6 = −4', 'Je multiplie par 3 :<br>−4 × 3 = −12', 'J’écris :<br>p(2) = −12']]],
  kinds: ['a6', 'b6'], more: ['c6', 'd6'],
  proof: [['Du programme à la formule', 'Reprenons ce programme avec un nombre x : on soustrait 6, puis on multiplie par 3.<br>p(x) = 3(x − 6)<br>On développe :<br>p(x) = 3x − 18<br>Les deux formules donnent donc les mêmes images. On contrôle avec 2 :<br>3 × 2 − 18 = −12<br><em>Démontré avec la distributivité.</em>']],
  trap: [['k(x) = x² + 1<br>Léo cherche l’image de −4. Il écrit :<br>−4² + 1 = −16 + 1 = −15<br>C’est faux : il faut le carré de −4, donc des parenthèses.<br>k(−4) = (−4)² + 1<br>k(−4) = 16 + 1 = 17']],
  cloze: [['Pour calculer une image, je remplace {{a}} x par le nombre choisi.', 'chaque', ['un seul', 'le premier', 'le dernier'], 'Ex. : f(x) = x² + x<br>f(4) = 4² + 4 = 20'],
    ['Si le nombre choisi est négatif, je l’écris entre {{a}}.', 'parenthèses', ['guillemets', 'virgules', 'carrés'], 'Ex. : f(x) = 2x + 9<br>f(−1) = 2 × (−1) + 9 = 7']],
  note: ['calculer une image', ['<strong>Titre :</strong> Calculer une image.', 'f(x) = x² − 9', 'Je [[remplace]] x par le nombre choisi.', 'S’il est négatif, je l’écris entre [[parenthèses]].', 'f(−5) = (−5)² − 9', 'f(−5) = 25 − 9 = [[16]]']],
  check: [['f(x) = −2x + 9<br>Quelle est l’image de −4 par f ?', ['17', '1', '−17', '3'], 'f(−4) = −2 × (−4) + 9 = 8 + 9 = 17'],
    ['h(x) = (x + 7)(x − 1)<br>Combien vaut h(−5) ?', ['−12', '12', '−8', '−4'], 'h(−5) = (−5 + 7) × (−5 − 1) = 2 × (−6) = −12']]
}),
FoncLesson('fn7', '3e', 'Lire un tableau de valeurs', 'image et antécédents', {
  aim: 'Tu sauras lire une image et des antécédents dans un tableau de valeurs.',
  recall: [['On sait que f(9) = 4. Quel nombre est l’image de 9 ?', ['4', '9', '36', '13'], 'L’image se lit à droite du signe égal.'], ['On sait que f(9) = 4. Quel nombre est un antécédent de 4 ?', ['9', '4', '5', '36'], 'Un antécédent est un nombre de départ : il est entre parenthèses.']],
  see: [['Les deux lignes', `Voici un tableau de valeurs de la fonction f.${T('f', [-4, -1, 0, 3, 5], [3, 5, -1, 3, 8])}Première ligne : les nombres de départ.<br>Deuxième ligne : leurs images.<br>Chaque colonne donne une égalité. La première donne :<br>f(−4) = 3`],
    ['Lire une image', `Quelle est l’image de −1 ?${T('f', [-4, -1, 0, 3, 5], [3, 5, -1, 3, 8])}① Je cherche −1 dans la première ligne.<br>② Je lis en dessous : 5.<br>f(−1) = 5`]],
  walk: [['Lire des antécédents', `Quels sont les antécédents de 0 dans ce tableau ?${T('g', [-5, -2, 1, 4, 6], [7, 0, -3, 0, 9])}`, ['Je cherche 0 dans la deuxième ligne, celle des images.', 'Je le trouve deux fois.', 'Je lis au-dessus : −2 et 4.', 'Dans ce tableau, les antécédents de 0 sont −2 et 4 :<br>g(−2) = 0<br>g(4) = 0']]],
  kinds: ['a7', 'b7'], more: ['c7', 'd7'],
  proof: [['Le tableau ne dit pas tout', `Voici des valeurs de k(x) = x² + x.${T('k', [1, 2, 3, 5], [2, 6, 12, 30])}Dans ce tableau, 6 a un seul antécédent : 2.<br>Calculons pourtant l’image de −3 :<br>k(−3) = (−3)² + (−3) = 6<br>Un antécédent peut manquer dans le tableau.<br><em>Démontré par le calcul.</em>`]],
  trap: [[`Quelle est l’image de 5 ?${T('h', [-3, 2, 5, 8], [5, -6, 1, 4])}Malo cherche 5 dans la ligne de h(x). Il répond −3.<br>C’est faux : 5 est le nombre de départ. Il se cherche dans la première ligne.<br>h(5) = 1`]],
  cloze: [['Dans un tableau de valeurs, l’image d’un nombre se lit dans la {{a}} ligne.', 'deuxième', ['première', 'même', 'plus longue'], 'Ex. : f(3) = 10, et 10 est écrit sous 3.'],
    ['Si un nombre apparaît deux fois parmi les images, on lit deux {{a}}.', 'antécédents', ['formules', 'fonctions', 'tableaux'], 'Ex. : f(1) = 7 et f(6) = 7, donc on lit 1 et 6.']],
  note: ['lire un tableau de valeurs', ['<strong>Titre :</strong> Lire un tableau de valeurs.', `${T('f', [-2, 1, 3, 7], [4, 6, 4, -5])}Première ligne : les [[nombres de départ]].`, 'Deuxième ligne : leurs [[images]].', 'L’image de 7 est [[−5]].', 'Dans ce tableau, les antécédents de 4 sont [[−2 et 3]].']],
  check: [[`Quelle est l’image de 2 par la fonction g ?${T('g', [-6, -1, 2, 4], [2, 9, -3, 7])}`, ['−3', '−6', '4', '9'], 'On cherche 2 dans la première ligne et on lit en dessous : −3.'],
    [`Dans ce tableau, quels nombres sont des antécédents de 1 par la fonction v ?${T('v', [0, 1, 3, 8], [1, 5, 0, 1])}`, ['0', '8', '5', '3'], 'On cherche 1 dans la deuxième ligne. On lit au-dessus 0 et 8.', [0, 1]]]
}),
FoncLesson('fn8', '3e', 'Lire une courbe', 'aucun, un ou plusieurs antécédents', {
  aim: 'Tu sauras lire une image et des antécédents sur la courbe d’une fonction.',
  recall: [['Quelle est l’ordonnée du point de coordonnées (−7 ; 2) ?', ['2', '−7', '−5', '7'], 'L’ordonnée est le deuxième nombre.'], ['Sur quel axe lit-on les abscisses ?', ['L’axe horizontal', 'L’axe vertical', 'Les deux axes', 'La courbe'], 'L’axe vertical est celui des ordonnées.']],
  see: [['La courbe d’une fonction', 'Voici la courbe de la fonction f. Chaque point a pour coordonnées x et f(x).<br>Le point M(3 ; −2) est sur la courbe :<br>f(3) = −2', C(c1, { pts: [[3, -2, 'M', 1]] })],
    ['Lire une image', 'Quelle est l’image de −1 ?<br>① Je repère −1 sur l’axe des abscisses.<br>② Je rejoins la courbe.<br>③ Je lis sur l’axe des ordonnées : 4.<br>f(−1) = 4', C(c1, { guide: [-1, 4] })]],
  walk: [['Lire des antécédents', 'Quels sont les antécédents de 2 ?', ['2 est une image : je le repère sur l’axe des ordonnées.', 'Je suis la ligne horizontale. Elle rencontre la courbe trois fois.', 'Je lis les abscisses : −3 ; 1 et 5. Ce sont les antécédents de 2.', 'Et pour 5 ? À la hauteur 5, la ligne ne rencontre pas la courbe : on ne lit aucun antécédent.'], C(c1, { guides: [[-3, 2], [1, 2], [5, 2]] })]],
  kinds: ['a8', 'b8'], more: ['c8', 'd8', 'e8'],
  proof: [['Pourquoi une seule image ?', 'Une fonction associe à chaque nombre x un seul nombre f(x).<br>Il y a donc un seul point de la courbe pour chaque abscisse.<br>Une droite verticale rencontre la courbe une fois au plus. Une droite horizontale peut la rencontrer plusieurs fois.<br><em>Conséquence de la définition d’une fonction.</em>']],
  trap: [['Quels sont les antécédents de 2 ? Inès repère 2 sur l’axe des abscisses et lit 0.<br>C’est faux : elle a lu l’image de 2.<br>Il faut partir de 2 sur l’axe des ordonnées. Les antécédents de 2 sont −3 et 3.', C(c2, { guides: [[-3, 2], [3, 2]] })]],
  cloze: [['Pour lire une image, je pars de l’axe des {{a}}.', 'abscisses', ['ordonnées', 'images', 'courbes'], 'Ex. : f(6) = 1, et je pars de 6.'],
    ['Pour lire des antécédents, je suis une ligne {{a}} jusqu’à la courbe.', 'horizontale', ['verticale', 'courbe', 'brisée'], 'Ex. : pour les antécédents de 3, je reste à la hauteur 3.']],
  note: ['lire une courbe', ['<strong>Titre :</strong> Lire une courbe.', 'Un nombre peut avoir zéro, un ou plusieurs [[antécédents]].', 'Image de 5 : je pars des [[abscisses]]. Je lis −1.', 'Antécédents de 2 : je pars des [[ordonnées]]. Je lis [[−1 et 3]].'], C(c4, { guides: [[5, -1], [-1, 2], [3, 2]] })],
  check: [['Quelle est l’image de −2 par la fonction h ?', ['3', '2', '−3', '0'], 'On part de −2 sur l’axe des abscisses et on lit 3 sur l’axe des ordonnées.', 0, C(c3)],
    ['Quels nombres sont des antécédents de 0 par la fonction h ?', ['−4', '4', '−2', '3'], 'La courbe rencontre l’axe des abscisses pour x = −4, pour x = 0 et pour x = 4.', [0, 1], C(c3)]]
}),
FoncLesson('fn9', '3e', 'Calculer un antécédent', 'résoudre f(x) = 10', {
  aim: 'Tu sauras trouver un antécédent par le calcul, en résolvant une équation.',
  recall: [['Quelle est la solution de cette équation ?<br>5x + 2 = 17', ['3', '15', '3,8', '−3'], 'On soustrait 2 : 5x = 15<br>On divise par 5 : x = 3'], ['Quelles sont les solutions de cette équation ?<br>(x − 8)(x + 1) = 0', ['8 et −1', '−8 et 1', '8 et 1', '0 et 8'], 'x − 8 = 0 donne 8.<br>x + 1 = 0 donne −1.']],
  see: [['De la question à l’équation', 'f(x) = 3x − 5<br>Quel est l’antécédent de 10 ?<br>On connaît l’image : 10. On cherche le nombre de départ x.<br>On veut :<br>f(x) = 10<br>Il faut donc résoudre :<br>3x − 5 = 10'],
    ['Résoudre et vérifier', '3x − 5 = 10<br>① On ajoute 5 aux deux membres :<br>3x = 15<br>② On divise les deux membres par 3 :<br>x = 5<br>③ On vérifie :<br>f(5) = 3 × 5 − 5 = 10<br>L’antécédent de 10 est 5.']],
  walk: [['Avec un résultat négatif', 'On cherche l’antécédent de 26 par la fonction g.<br>g(x) = −3x + 11', ['J’écris l’équation :<br>−3x + 11 = 26', 'Je soustrais 11 aux deux membres :<br>−3x = 15', 'Je divise les deux membres par −3 :<br>x = −5', 'Je vérifie :<br>g(−5) = −3 × (−5) + 11 = 26']],
    ['Les antécédents de 0', 'On cherche les antécédents de 0 par la fonction h.<br>h(x) = (x − 3)(x + 7)', ['J’écris l’équation :<br>(x − 3)(x + 7) = 0', 'Un produit est nul si l’un au moins de ses facteurs est nul :<br>x − 3 = 0 ou x + 7 = 0', 'Les antécédents de 0 sont 3 et −7.']]],
  kinds: ['a9', 'b9'], more: ['c9', 'd9', 'e9'],
  proof: [['Combien d’antécédents ?', 'f(x) = 3x − 5<br>On cherche un antécédent d’un nombre y :<br>3x − 5 = y<br>3x = y + 5<br>x = (y + 5) ÷ 3<br>Il y a toujours une seule solution : avec cette fonction, chaque nombre a un seul antécédent.<br><em>Démontré en résolvant l’équation.</em>']],
  trap: [['f(x) = 2x + 3<br>Quel est l’antécédent de 9 ? Jade calcule :<br>f(9) = 2 × 9 + 3 = 21<br>C’est faux : 21 est l’image de 9. On cherche x tel que f(x) = 9 :<br>2x + 3 = 9<br>2x = 6<br>x = 3']],
  cloze: [['Pour trouver un antécédent de 10 par f, je résous l’{{a}} f(x) = 10.', 'équation', ['image', 'addition', 'unité'], 'Ex. : f(x) = x + 4, donc j’écris x + 4 = 10.'],
    ['Pour vérifier, je calcule l’{{a}} du nombre trouvé.', 'image', ['opposé', 'inverse', 'aire'], 'Ex. : je trouve 6 et je calcule f(6) = 6 + 4 = 10.']],
  note: ['calculer un antécédent', ['<strong>Titre :</strong> Calculer un antécédent.', 'f(x) = 5x − 8<br>Je cherche l’antécédent de 12.', 'Je résous l’[[équation]] f(x) = 12 :', '5x − 8 = 12<br>5x = [[20]]<br>x = [[4]]', 'Je vérifie : f(4) = 5 × 4 − 8 = [[12]]']],
  check: [['f(x) = −3x + 7<br>Quel est l’antécédent de 19 par f ?', ['−4', '4', '−50', '12'], '−3x + 7 = 19<br>−3x = 12<br>x = −4'],
    ['g(x) = x(x + 6)<br>Quels sont les antécédents de 0 par g ?', ['0 et −6', '0 et 6', '−6 seulement', '6 seulement'], 'x = 0 ou x + 6 = 0']]
})
  ];
  foncTidy(L); CHAPTERS.fonc.course.push(...L);
  CHAPTERS.fonc.programme += ' Niveau 3e : image et antécédent (égalité, formule, programme de calcul, tableau, courbe, équation). Source : BO cycle 4 (2020) et attendus de fin de 3e (Éduscol, 2019).';
}
