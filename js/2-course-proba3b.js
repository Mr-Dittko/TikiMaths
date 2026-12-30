/* ===== 2 · DATA COURS « PROBABILITÉS », fin : pb17 (3e, facultative), brevet de 3e (pb18, pb19) et fiche mémo. Données des sujets : docs/contenu/probabilites_decoupage.md. Notes : probabilites_lot5.md ===== */
{ const K = ProbaKit, N = n => K._nums(n), X = (A, B, hit) => K.dbl(B, A, (b, a) => a * b, hit && ((b, a) => hit(a * b)), '×');
CHAPTERS.proba.programme += ' Leçon facultative : la relation entre réunion et intersection (programme de cycle 4, 2026, en vigueur en 3e à la rentrée 2028). Brevet : Métropole 2025 et Polynésie 2024.';
const L = [
ProbaLesson('pb17', '3e', 'Calculer avec « ou » (facultatif)', 'réunion, intersection et calcul', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2028.<br>Tu sauras calculer la probabilité d’une réunion.',
  recall: [['A = {1 ; 3 ; 4}<br>B = {3 ; 4 ; 7 ; 9}<br>Quel est l’ensemble A ∩ B ?', ['{3 ; 4}', '{1 ; 7 ; 9}', '{1 ; 3 ; 4 ; 7 ; 9}', '{3}'], 'Les issues 3 et 4 sont dans les deux ensembles.'], ['Combien vaut 0,45 + 0,3 − 0,15 ?', ['0,6', '0,9', '0,33', '0,75'], '0,45 + 0,3 = 0,75, puis 0,75 − 0,15 = 0,6.']],
  see: [['Compter les issues', 'Je tire un jeton numéroté de 1 à 12.<br>A : « obtenir un multiple de 3 ».<br>B : « obtenir un nombre pair ».<br>P(A) se lit « P de A » : c’est la probabilité de A.<br>P(A) = ⟦4|12⟧ et P(B) = ⟦6|12⟧<br>P(A ∩ B) = ⟦2|12⟧ et P(A ∪ B) = ⟦8|12⟧', K.venn(N(12), [3, 6, 9, 12], [2, 4, 6, 8, 10, 12])],
    ['La relation', 'Je compare deux sommes.<br>P(A) + P(B) :<br>⟦4|12⟧ + ⟦6|12⟧ = ⟦10|12⟧<br>P(A ∪ B) + P(A ∩ B) :<br>⟦8|12⟧ + ⟦2|12⟧ = ⟦10|12⟧<br>Elles sont égales :<br><strong>P(A ∪ B) + P(A ∩ B) = P(A) + P(B)</strong><br>Pour la réunion, je retire donc l’intersection :<br>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)']],
  walk: [['Sport ou musique', 'Je choisis un élève au hasard. A : « il fait du sport ». B : « il fait de la musique ».<br>P(A) = 0,55 et P(B) = 0,4<br>P(A ∩ B) = 0,2<br>Quelle est la probabilité qu’il fasse du sport ou de la musique ?', ['« Ou » veut dire : l’un, l’autre, ou les deux. Je cherche P(A ∪ B).', 'J’additionne P(A) et P(B) :<br>0,55 + 0,4 = 0,95', 'Je retire P(A ∩ B) :<br>0,95 − 0,2 = 0,75', 'La probabilité cherchée est 0,75.']]],
  kinds: ['a17', 'b17'], more: ['c17', 'd17', 'e17'], write: [true, false],
  proof: [['Pourquoi cette relation ?', 'P(A ∪ B) + P(A ∩ B) = P(A) + P(B)<br>Je regarde combien de fois chaque issue est comptée de chaque côté.<br>Issue dans A et dans B : deux fois à gauche, deux fois à droite.<br>Issue dans un seul évènement : une fois à gauche, une fois à droite.<br>Autre issue : jamais comptée.<br>Les deux sommes sont donc égales.<br><em>Propriété démontrée.</em>']],
  trap: [['Je lance un dé à 6 faces.<br>A : « obtenir un nombre pair ».<br>B : « obtenir plus de 3 ».<br>Rémi calcule ⟦3|6⟧ + ⟦3|6⟧ = 1. Pour lui, l’évènement A ∪ B est certain.<br>C’est faux : 1 et 3 ne réalisent ni A ni B.<br>Il a compté 4 et 6 deux fois.<br>⟦3|6⟧ + ⟦3|6⟧ − ⟦2|6⟧ = ⟦4|6⟧']],
  cloze: [['Dans P(A) + P(B), une issue commune est comptée {{a}} fois.', 'deux', ['une', 'trois', 'zéro'], 'Ex. : 6 est un multiple de 3, et 6 est pair.'],
    ['Pour calculer P(A ∪ B), je {{a}} P(A ∩ B) à la fin.', 'retire', ['double', 'ajoute', 'multiplie'], 'Ex. : avec 0,5 ; 0,2 et 0,1 en commun, je trouve 0,6.']],
  note: ['probabilité d’une réunion', ['<strong>Titre :</strong> Probabilité d’une réunion.', 'P(A ∪ B) + P(A ∩ B) = P(A) + [[P(B)]]', 'Une issue commune est comptée [[deux]] fois dans P(A) + P(B).', 'P(A) = 0,5 et P(B) = 0,3<br>P(A ∩ B) = 0,1', 'P(A ∪ B) : 0,5 + 0,3 − 0,1 = [[0,7]]']],
  wide: true,
  check: [['P(A) = ⟦3|10⟧ ; P(B) = ⟦5|10⟧<br>P(A ∪ B) = ⟦7|10⟧<br>Combien vaut P(A ∩ B) ?', ['⟦1|10⟧', '⟦8|10⟧', '⟦2|10⟧', '⟦4|10⟧'], '⟦3|10⟧ + ⟦5|10⟧ − ⟦7|10⟧ = ⟦1|10⟧'],
    ['On lance un dé à 6 faces.<br>A : « obtenir moins de 3 ».<br>B : « obtenir plus de 4 ».<br>Quelles égalités sont vraies ?', ['P(A ∩ B) = 0', 'P(A ∪ B) = ⟦4|6⟧', 'P(A ∪ B) = ⟦2|6⟧', 'P(A ∩ B) = ⟦4|6⟧'], 'A = {1 ; 2} et B = {5 ; 6} : il n’y a aucune issue commune.', [0, 1]]]
}),
ProbaLesson('pb18', '3e', 'Brevet : deux urnes', 'compter, justifier, comparer', {
  aim: 'Tu sauras résoudre un exercice de brevet : calculer des probabilités dans deux urnes, puis les comparer.',
  recall: [['Quel nombre est premier ?', ['19', '1', '21', '27'], '19 a exactement deux diviseurs : 1 et 19.'], ['Quelle fraction est égale à ⟦4|12⟧ ?', ['⟦1|3⟧', '⟦1|4⟧', '⟦1|8⟧', '⟦3|1⟧'], 'On divise le numérateur et le dénominateur par 4.']],
  see: [['Questions 1 et 2', '<em>D’après le brevet 2025, Métropole, exercice 1.</em><br>Urne A, 6 boules :<br>7 ; 10 ; 12 ; 15 ; 24 ; 30<br>Urne B, 9 boules :<br>2 ; 5 ; 6 ; 8 ; 17 ; 18 ; 21 ; 22 ; 25<br>① Un nombre pair, dans A :<br>10 ; 12 ; 24 ; 30<br>La probabilité est ⟦4|6⟧ = ⟦2|3⟧.<br>② Un nombre premier, dans B :<br>2 ; 5 ; 17<br>La probabilité est ⟦3|9⟧ = ⟦1|3⟧.'],
    ['Questions 3 et 4', '③ Quelle urne contient le plus de multiples de 6 ?<br>A : 12 ; 24 ; 30<br>B : 6 ; 18<br>C’est l’urne A.<br>④ Probabilité d’obtenir un nombre supérieur ou égal à 20 :<br>A : 24 ; 30, donc ⟦2|6⟧ = ⟦1|3⟧<br>B : 21 ; 22 ; 25, donc ⟦3|9⟧ = ⟦1|3⟧<br>La probabilité est la même dans les deux urnes.']],
  walk: [['Question 5 : une boule de plus', 'On ajoute une boule numérotée 50 dans chaque urne. La probabilité d’obtenir un nombre supérieur ou égal à 20 est-elle encore la même ?', ['Urne A, 7 boules :<br>24 ; 30 ; 50 conviennent.<br>La probabilité est ⟦3|7⟧.', 'Urne B, 10 boules :<br>21 ; 22 ; 25 ; 50 conviennent.<br>La probabilité est ⟦4|10⟧.', 'Je compare :<br>3 ÷ 7 ≈ 0,43<br>4 ÷ 10 = 0,4', 'Non : elle est maintenant plus grande dans l’urne A.']]],
  kinds: ['a18', 'b18'], more: ['c18', 'd18', 'e18'], write: [false, false], wide: true,
  trap: [['Deux tombolas :<br>la première a 10 billets, dont 4 gagnants ;<br>la seconde a 20 billets, dont 5 gagnants.<br>Lou choisit la seconde : « Il y a plus de billets gagnants. »<br>C’est faux : je compare les probabilités.<br>4 ÷ 10 = 0,4<br>5 ÷ 20 = 0,25<br>La première est plus avantageuse.']],
  cloze: [['Pour choisir une urne, je compare des {{a}}.', 'probabilités', ['numéros', 'couleurs', 'tailles'], 'Ex. : 2 sur 5, soit 0,4, et 3 sur 10, soit 0,3.'],
    ['Un nombre premier a exactement {{a}} diviseurs.', 'deux', ['trois', 'quatre', 'dix'], 'Ex. : 13 est divisible par 1 et par 13, c’est tout.']],
  note: ['brevet, deux urnes', ['<strong>Titre :</strong> Brevet : deux urnes.', 'A : 2 ; 3 ; 8 ; 14 ; 15<br>B : 4 ; 5 ; 9 ; 20', 'Un nombre premier, dans A :<br>2 ; 3, donc [[⟦2|5⟧]] = 0,4', 'Un nombre premier, dans B :<br>5, donc [[⟦1|4⟧]] = 0,25', 'L’urne [[A]] est plus avantageuse.', 'Je compare des [[probabilités]], pas des nombres de boules.']],
  check: [['Une urne contient les boules 1 ; 4 ; 9 ; 11 ; 23. Quelle est la probabilité d’obtenir un nombre premier ?', ['⟦2|5⟧', '⟦3|5⟧', '⟦4|5⟧', '⟦1|5⟧'], 'Seuls 11 et 23 sont premiers. 1 n’a qu’un diviseur et 9 = 3 × 3.'],
    ['Urne A : 2 boules gagnantes sur 5. Urne B : 6 sur 15. On ajoute une boule gagnante dans chaque urne. Quelles phrases sont vraies ?', ['Avant, les urnes se valent', 'Après, il vaut mieux choisir A', 'Avant, il vaut mieux choisir B', 'Après, les urnes se valent'], 'Avant : ⟦2|5⟧ = ⟦6|15⟧. Après : 3 ÷ 6 = 0,5 et 7 ÷ 16 ≈ 0,44.', [0, 1]]]
}),
ProbaLesson('pb19', '3e', 'Brevet : deux boîtes, un produit', 'tableau, vrai ou faux', {
  aim: 'Tu sauras résoudre un exercice de brevet avec un tableau à double entrée, et justifier une affirmation.',
  recall: [['Quel nombre est un multiple de 3 ?', ['51', '43', '61', '71'], '5 + 1 = 6 : la somme des chiffres est un multiple de 3.'], ['Combien vaut 84 ÷ 7 ?', ['12', '14', '11', '77'], '7 × 12 = 84']],
  see: [['Questions 1 et 2', `<em>D’après le brevet 2024, Polynésie, exercice 4.</em><br>Première boîte : 2 ; 3 ; 5. Seconde boîte : 3 ; 5.<br>Je tire une boule dans chaque boîte et je multiplie.<br>① Le tableau des produits :${X([2, 3, 5], [3, 5], v => v === 15)}② Le produit 15 est écrit dans 2 cases sur 6.<br>Sa probabilité est ⟦2|6⟧ = ⟦1|3⟧.`],
    ['Question 3 : vrai ou faux ?', `« Il y a 2 chances sur 3 d’obtenir un multiple de 3. »${X([2, 3, 5], [3, 5], v => v % 3 === 0)}4 cases sur 6 contiennent un multiple de 3.<br>⟦4|6⟧ = ⟦2|3⟧<br>L’affirmation est vraie.<br>Au brevet, j’écris le calcul et la conclusion.`]],
  walk: [['Question 4 : une troisième boîte', 'On ajoute une troisième boîte, avec deux boules. On multiplie les trois numéros. Anissa obtient 165 et Bilel 78. Quels sont les numéros de la troisième boîte ?', ['Les deux premières boîtes donnent 6 ; 9 ; 10 ; 15 ou 25.', '165 est divisible par 15, mais pas par 6 ; 9 ; 10 ni 25 :<br>165 ÷ 15 = 11', '78 est divisible par 6, mais pas par 9 ; 10 ; 15 ni 25 :<br>78 ÷ 6 = 13', 'Les deux boules portent les numéros 11 et 13.']]],
  kinds: ['a19', 'b19'], more: ['c19', 'd19', 'e19'], write: [false, false], wide: true,
  trap: [[`Boîtes 1 ; 2 ; 4 et 2 ; 4. Je multiplie.${X([1, 2, 4], [2, 4], v => v === 4)}Nina dit : « Quatre produits sont possibles : 2 ; 4 ; 8 ; 16. Donc 4 a une chance sur quatre. »<br>C’est faux : 4 est écrit dans deux cases sur six.<br>Sa probabilité est ⟦2|6⟧ = ⟦1|3⟧.`]],
  cloze: [['Un produit écrit dans deux cases compte {{a}} fois.', 'deux', ['une', 'trois', 'zéro'], 'Ex. : 12 = 3 × 4 et 12 = 6 × 2, donc 2 cases.'],
    ['Pour justifier une affirmation, j’écris un {{a}}.', 'calcul', ['avis', 'souhait', 'slogan'], 'Ex. : « Vrai, car 3 ÷ 12 = 0,25. »']],
  note: ['brevet, deux boîtes', ['<strong>Titre :</strong> Brevet : deux boîtes, un produit.', 'Boîtes 2 ; 3 ; 7 et 3 ; 5', 'Le tableau a 3 × 2 = [[6]] cases :<br>6 ; 9 ; 21 ; 10 ; 15 ; 35', 'Multiples de 3 : [[4]] cases.<br>La probabilité est ⟦4|6⟧ = [[⟦2|3⟧]].', 'Je justifie par un [[calcul]].']],
  check: [['Boîtes 1 ; 4 ; 6 et 5 ; 10. On tire une boule dans chaque boîte et on multiplie. Quelle est la probabilité d’obtenir un multiple de 10 ?', ['⟦5|6⟧', '⟦1|2⟧', '⟦2|3⟧', '⟦1|6⟧'], 'Les produits sont 5 ; 10 ; 20 ; 30 ; 40 ; 60. Seul 5 ne convient pas.'],
    ['Un produit vaut 4 ; 6 ou 10. On le multiplie par un nombre entier et on obtient 66. Quelles phrases sont vraies ?', ['Le produit était 6', 'Le nombre entier est 11', 'Le produit était 4', 'Le nombre entier est 60'], '66 n’est divisible ni par 4, ni par 10. Et 66 ÷ 6 = 11.', [0, 1]]]
}),
{ id: 'pbm', title: 'Fiche mémo', goal: 'l’essentiel de tes leçons terminées', pages: [
  { t: 'text', k: 'retain', title: 'Fiche mémo — 6e et 5e', parts: [
    { lid: 'pb1', html: '• Une probabilité est un nombre de 0 (impossible) à 1 (certain).' },
    { lid: 'pb2', html: '• 3 billes rouges sur 8 : la probabilité de tirer une rouge est ⟦3|8⟧.' },
    { lid: 'pb3', html: '• Je répète l’expérience : la proportion observée est souvent proche de la probabilité, pas toujours égale.' },
    { lid: 'pb4', html: '• Une issue est un résultat possible. Un évènement est réalisé par une ou plusieurs issues.' },
    { lid: 'pb5', html: '• Équiprobabilité : toutes les issues ont la même probabilité.' },
    { lid: 'pb6', html: '• Je divise le nombre d’issues favorables par le nombre d’issues possibles.' },
    { lid: 'pb7', html: '• 12 fois « pile » sur 20 lancers : la fréquence est 12 ÷ 20 = 0,6.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
    { lid: 'pb8', html: '• Évènement contraire : 1 moins la probabilité de l’évènement.' },
    { lid: 'pb9', html: '• Dé truqué : la somme des probabilités est 1. Pour « 2 ou 5 », j’additionne.' },
    { lid: 'pb10', html: '• Cible : je divise l’aire de la zone par l’aire totale.' },
    { lid: 'pb11', html: '• A ∩ B : A et B. A ∪ B : A ou B, ou les deux.' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — 3e', parts: [
    { lid: 'pb12', html: '• Deux épreuves : un tableau à double entrée. Chaque case est une issue.' },
    { lid: 'pb13', html: '• Je compte les cases qui conviennent, puis je divise par le nombre total de cases.' },
    { lid: 'pb14', html: '• « Au moins un » : 1 moins la probabilité de « aucun ».' },
    { lid: 'pb15', html: '• Plus il y a d’essais, plus la fréquence se stabilise près de la probabilité.' },
    { lid: 'pb16', html: '• Un dé au tableur : =ALEA.ENTRE.BORNES(1;6). Deux dés : deux nombres, puis leur somme.' },
    { lid: 'pb17', html: '• P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' }] },
  { t: 'text', k: 'retain', title: 'Fiche mémo — brevet', parts: [
    { lid: 'pb18', html: '• Deux urnes : je compare les probabilités, pas les nombres de boules.' },
    { lid: 'pb19', html: '• Un produit écrit dans deux cases compte deux fois. Je justifie par un calcul.' }] }
] }
];
probaTidy(L); CHAPTERS.proba.course.push(...L);
}
