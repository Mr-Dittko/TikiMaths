/* ===== 2 · DATA COURS « FONCTIONS » : 3e, fn10 à fn12 (fonctions affines : reconnaître, tracer la droite, lire a et b). Notes : docs/contenu/fonctions_lot3.md ===== */
// La fonction linéaire est vue en p17 et p18 (proportionnalité) ; fn10 y renvoie sans refaire la leçon
{ const K = FoncKit, T = (n, xs, ys) => K.table('x', xs, `${n}(x)`, ys), D = (l, o) => K.plane(l, o);
  const L = [
FoncLesson('fn10', '3e', 'Reconnaître une fonction affine', 'f(x) = ax + b', {
  aim: 'Tu sauras reconnaître une fonction affine et trouver les nombres a et b.',
  recall: [['Quelle expression obtient-on en développant 5(x − 2) ?', ['5x − 10', '5x − 2', '5x + 10', '3x'], 'On multiplie x par 5, puis 2 par 5.'], ['f(x) = 6x + 11<br>Quelle est l’image de 0 par f ?', ['11', '17', '0', '6'], 'f(0) = 6 × 0 + 11 = 11']],
  see: [['Une forme à reconnaître', 'Une <strong>fonction affine</strong> s’écrit :<br>f(x) = ax + b<br>a et b sont deux nombres fixés.<br>Par exemple :<br>f(x) = 4x − 7<br>Le nombre qui multiplie x est a. Le nombre ajouté est b :<br>a = 4 et b = −7'],
    ['Deux cas particuliers', 'Si b est égal à 0, la fonction est <strong>linéaire</strong>. Tu l’as vue avec la proportionnalité :<br>g(x) = 6x<br>Si a est égal à 0, la fonction est <strong>constante</strong>. Tous les nombres ont la même image :<br>h(x) = 5']],
  walk: [['Remettre dans l’ordre', 'g(x) = 9 − 2x<br>Quels sont a et b ?', ['J’écris d’abord le terme en x :<br>g(x) = −2x + 9', 'Le nombre qui multiplie x est −2, avec son signe :<br>a = −2', 'Le nombre ajouté est 9 :<br>b = 9']],
    ['Développer d’abord', 'h(x) = 3(x + 4) − 5<br>Quels sont a et b ?', ['Je développe :<br>h(x) = 3x + 12 − 5', 'Je réduis :<br>h(x) = 3x + 7', 'La fonction h est affine :<br>a = 3 et b = 7']]],
  kinds: ['a10', 'b10'], more: ['c10', 'd10'], write: [false, true],
  proof: [['Affine et proportionnalité', 'f(x) = 4x − 7<br>f(2) = 4 × 2 − 7 = 1<br>f(4) = 4 × 4 − 7 = 9<br>Le nombre de départ a doublé, mais 9 n’est pas le double de 1.<br>Une fonction affine ne traduit donc pas toujours une proportionnalité : il faut b = 0.<br><em>Démontré par un contre-exemple.</em>']],
  trap: [['k(x) = 8 − x<br>Sami écrit : a = 8 et b = −1.<br>C’est faux : a est le nombre qui multiplie x, même s’il est écrit en dernier.<br>k(x) = −1x + 8<br>a = −1 et b = 8']],
  cloze: [['Dans f(x) = ax + b, le nombre a est celui qui {{a}} x.', 'multiplie', ['divise', 'remplace', 'précède'], 'Ex. : f(x) = 7x + 2, donc a = 7.'],
    ['Une fonction affine avec b égal à 0 est une fonction {{a}}.', 'linéaire', ['négative', 'inverse', 'carrée'], 'Ex. : f(x) = 3x']],
  note: ['fonction affine', ['<strong>Titre :</strong> Fonction affine.', 'Une fonction affine s’écrit [[f(x) = ax + b]].', 'f(x) = 10 − 3x', 'J’écris d’abord le terme en x :<br>f(x) = −3x + 10', 'a = [[−3]] et b = [[10]]', 'Si b est égal à 0, la fonction est [[linéaire]].']],
  check: [['f(x) = 7 − 4x<br>Quels sont a et b ?', ['a = −4 et b = 7', 'a = 7 et b = −4', 'a = 4 et b = 7', 'a = 7 et b = 4'], 'f(x) = −4x + 7'],
    ['Quelles fonctions sont affines ?', ['f(x) = x − 8', 'f(x) = −x', 'f(x) = x² + 1', 'f(x) = 2 ÷ x'], 'f(x) = −x s’écrit aussi −1x + 0. Dans x² + 1, x est au carré. Dans 2 ÷ x, x est au diviseur.', [0, 1]]]
}),
FoncLesson('fn11', '3e', 'Tracer la droite', 'deux points suffisent', {
  aim: 'Tu sauras tracer la représentation graphique d’une fonction affine.',
  recall: [['f(x) = −2x + 5<br>Quelle est l’image de 4 par f ?', ['−3', '13', '3', '−13'], 'f(4) = −2 × 4 + 5 = −8 + 5 = −3'], ['On sait que f(6) = 1. Quel point est sur la courbe de f ?', ['(6 ; 1)', '(1 ; 6)', '(6 ; 0)', '(0 ; 1)'], 'L’abscisse est 6. L’ordonnée est son image, 1.']],
  see: [['Une droite', `f(x) = 2x − 3${T('f', [0, 1, 2, 3], [-3, -1, 1, 3])}Les quatre points sont alignés.<br>La représentation graphique d’une fonction affine est une <strong>droite</strong>.<br><em>Propriété admise.</em>`, D([[2, -3]], { ymin: -4, ymax: 4, pts: [[0, -3], [1, -1], [2, 1], [3, 3]] })],
    ['Deux cas à connaître', 'La droite (d₁) représente une fonction linéaire, g(x) = 2x. Elle passe par l’origine du repère.<br>La droite (d₂) représente une fonction constante, h(x) = 3. Elle est horizontale.', D([[2, 0, 'd₁'], [0, 3, 'd₂']], { ymin: -4 })]],
  walk: [['Tracer avec deux points', 'On trace la droite de la fonction f.<br>f(x) = −x + 4', ['Je calcule une première image :<br>f(0) = 4', 'Je calcule une image plus loin de 0 :<br>f(5) = −5 + 4 = −1', 'Je place les points (0 ; 4) et (5 ; −1), puis je trace la droite avec la règle.', 'Je contrôle avec un troisième point :<br>f(2) = −2 + 4 = 2<br>Le point (2 ; 2) est bien sur la droite.'], D([[-1, 4]], { xmin: -2, xmax: 7, ymin: -3, ymax: 6, pts: [[0, 4], [5, -1], [2, 2]] })]],
  kinds: ['a11', 'b11'], more: ['c11', 'd11'], write: [false, true],
  proof: [['Pourquoi une droite ?', `f(x) = 2x − 3${T('f', [0, 1, 2, 3], [-3, -1, 1, 3])}Chaque fois que x augmente de 1, l’image augmente de 2 : on monte toujours de la même façon.<br>Les points sont donc sur une même droite.<br><em>Vérifié sur un exemple. La propriété générale est admise.</em>`]],
  trap: [['f(x) = x + 2<br>Tom place l’origine (0 ; 0) et le point (3 ; 5), puis il les relie.<br>C’est faux : f(0) = 2. La droite passe par le point (0 ; 2).<br>Seule la droite d’une fonction linéaire passe par l’origine.', D([[1, 2]], { ymin: -2, ymax: 6, pts: [[0, 2], [3, 5]] })]],
  cloze: [['La représentation graphique d’une fonction affine est une {{a}}.', 'droite', ['courbe fermée', 'demi-droite', 'parabole'], 'Ex. : f(x) = 2x + 1 donne les points (0 ; 1), (1 ; 3) et (2 ; 5), qui sont alignés.'],
    ['Je calcule un troisième point pour {{a}} mon tracé.', 'contrôler', ['effacer', 'agrandir', 'colorier'], 'Ex. : s’il n’est pas aligné avec les deux autres, je cherche l’erreur.']],
  note: ['tracer la droite', ['<strong>Titre :</strong> Tracer une fonction affine.', 'La représentation graphique est une [[droite]].', 'f(x) = 3x − 2', 'Deux images : f(0) = [[−2]] et f(2) = [[4]]', 'Je place (0 ; −2) et (2 ; 4). Je trace la droite.', 'Je contrôle : f(1) = [[1]]'], D([[3, -2]], { ymin: -4, ymax: 5, pts: [[0, -2], [2, 4], [1, 1]] })],
  check: [['f(x) = −3x + 1<br>Par quel point passe la droite de f ?', ['(2 ; −5)', '(−5 ; 2)', '(2 ; 7)', '(0 ; −3)'], 'f(2) = −3 × 2 + 1 = −5'],
    ['Quelle fonction est représentée par une droite qui passe par l’origine ?', ['f(x) = −5x', 'f(x) = x − 5', 'f(x) = 5', 'f(x) = 5 − x'], 'Seule la fonction linéaire donne 0 pour image de 0.']]
}),
FoncLesson('fn12', '3e', 'Lire a et b sur la droite', 'retrouver la formule', {
  aim: 'Tu sauras retrouver la formule d’une fonction affine à partir de sa droite.',
  recall: [['g(x) = 9x − 4<br>Quels sont a et b ?', ['a = 9 et b = −4', 'a = −4 et b = 9', 'a = 9 et b = 4', 'a = −9 et b = −4'], 'Le nombre qui multiplie x est 9. Le nombre ajouté est −4.'], ['Quelle est l’abscisse d’un point placé sur l’axe des ordonnées ?', ['0', '1', '−1', 'On ne sait pas'], 'Sur l’axe des ordonnées, l’abscisse est toujours 0.']],
  see: [['Lire b', 'f(0) = a × 0 + b = b<br>La droite coupe donc l’axe des ordonnées à la hauteur b.<br>Ce nombre s’appelle <strong>l’ordonnée à l’origine</strong>.<br>Ici, on lit b = 1.', D([[2, 1]], { ymin: -3, pts: [[0, 1]] })],
    ['Lire a', 'Je pars d’un point de la droite. J’avance de 1.<br>Je monte alors de 2.<br>Ce nombre a s’appelle <strong>le coefficient directeur</strong>.<br>Ici, on lit a = 2.<br>La formule est donc :<br>f(x) = 2x + 1', D([[2, 1]], { ymin: -3, step: [0, 1, 1, 2] })],
    ['Le sens de la droite', 'On regarde de gauche à droite.<br>Si a est positif, la droite monte : (d₁).<br>Si a est négatif, la droite descend : (d₂).<br>Si a est égal à 0, la droite est horizontale : (d₃).', D([[1, 1, 'd₁'], [-2, -1, 'd₂'], [0, -3, 'd₃']])]],
  walk: [['Une droite qui descend', 'Quelle est la formule de cette fonction affine g ?', ['La droite coupe l’axe des ordonnées à la hauteur 4 :<br>b = 4', 'J’avance de 1 : je descends de 3.', 'On descend, donc a est négatif :<br>a = −3', 'J’écris la formule :<br>g(x) = −3x + 4'], D([[-3, 4]], { step: [0, 4, 1, -3] })],
    ['Entre deux carreaux', 'Quelle est la formule de cette fonction affine h ?', ['La droite coupe l’axe des ordonnées à la hauteur −2 :<br>b = −2', 'Si j’avance de 1, j’arrive entre deux lignes. J’avance donc de 2 : je monte de 1.', 'Je divise :<br>a = 1 ÷ 2 = 0,5', 'J’écris la formule :<br>h(x) = 0,5x − 2'], D([[0.5, -2]], { ymax: 3, step: [0, -2, 2, 1] })]],
  kinds: ['a12', 'b12'], more: ['c12', 'd12', 'e12'],
  proof: [['Pourquoi avancer de 1 ?', 'f(x) = ax + b<br>On remplace x par x + 1 :<br>f(x + 1) = a(x + 1) + b<br>On développe :<br>f(x + 1) = ax + a + b<br>C’est l’image de x, plus a :<br>f(x + 1) = f(x) + a<br>Quand x augmente de 1, l’image augmente donc de a.<br><em>Démontré avec la distributivité.</em>']],
  trap: [['Combien vaut b ? Emma regarde l’axe horizontal et répond 2.<br>C’est faux : b se lit sur l’axe vertical.<br>La droite coupe l’axe des ordonnées à la hauteur −4 : b = −4.', D([[2, -4]], { ymax: 4, pts: [[0, -4]] })]],
  cloze: [['L’ordonnée à l’origine b se lit sur l’axe {{a}}.', 'vertical', ['horizontal', 'des abscisses', 'gradué en x'], 'Ex. : f(x) = 5x + 3. La droite passe par le point (0 ; 3).'],
    ['Si le coefficient directeur est négatif, la droite {{a}} de gauche à droite.', 'descend', ['monte', 'tourne', 's’arrête'], 'Ex. : f(x) = −2x + 1']],
  note: ['lire a et b', ['<strong>Titre :</strong> Lire a et b sur la droite.', 'b est l’[[ordonnée à l’origine]] : la droite coupe l’axe vertical en −1.', 'a est le [[coefficient directeur]] : j’avance de 1, je monte de 3.', 'f(x) = [[3x − 1]]', 'Si a est négatif, la droite [[descend]].'], D([[3, -1]], { ymin: -5, ymax: 4, step: [0, -1, 1, 3] })],
  check: [['Quelle est la formule de cette fonction ?', ['f(x) = −x + 2', 'f(x) = x + 2', 'f(x) = 2x − 1', 'f(x) = −x − 2'], 'La droite coupe l’axe des ordonnées à la hauteur 2. On avance de 1 et on descend de 1.', 0, D([[-1, 2]], { ymin: -3, ymax: 5 })],
    ['f(x) = −4x + 9<br>Comment est la droite de f ?', ['Elle descend', 'Elle monte', 'Elle est horizontale', 'Elle est verticale'], 'Le coefficient directeur −4 est négatif.']]
})
  ];
  foncTidy(L); CHAPTERS.fonc.course.push(...L);
  CHAPTERS.fonc.programme = CHAPTERS.fonc.programme.replace('courbe, équation)', 'courbe, équation), fonctions affines (formule, droite, coefficient directeur)');
}
