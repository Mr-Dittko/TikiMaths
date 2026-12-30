/* ===== 2 · DATA COURS « PROBABILITÉS » : 4e (pb8 à pb11). Suite de 2-course-proba5.js. Notes : docs/contenu/probabilites_lot3.md ===== */
{ const K = ProbaKit, G = (h, r) => StatKit.grid(h, r), N = n => Array.from({ length: n }, (_, i) => i + 1);
CHAPTERS.proba.programme += ' Niveau 4e : évènements contraires, issues qui n’ont pas la même probabilité, calcul par les aires (programme de cycle 4, 2020, et attendus de 4e). Réunion et intersection : facultatif jusqu’en 2027.';
const L4 = [
ProbaLesson('pb8', '4e', 'L’évènement contraire', 'ce qui n’arrive pas', {
  aim: 'Tu sauras décrire l’évènement contraire d’un évènement, puis calculer sa probabilité.',
  recall: [['Combien vaut 1 − 0,35 ?', ['0,65', '0,75', '0,35', '1,35'], '0,35 + 0,65 = 1'], ['Combien vaut 1 − ⟦2|7⟧ ?', ['⟦5|7⟧', '⟦1|7⟧', '⟦3|7⟧', '⟦2|7⟧'], 'On écrit 1 sous la forme ⟦7|7⟧, puis on soustrait.']],
  see: [['Deux évènements contraires', 'Je tire une de ces cartes au hasard. Les cartes entourées réalisent « obtenir un multiple de 4 ».<br>Les autres réalisent l’<strong>évènement contraire</strong> : « ne pas obtenir un multiple de 4 ».<br>Chaque issue réalise un seul de ces deux évènements.', K.cards(N(9), [3, 7])],
    ['Leurs probabilités', '« Obtenir un multiple de 4 » :<br>⟦2|9⟧<br>« Ne pas obtenir un multiple de 4 » :<br>⟦7|9⟧<br>La somme est égale à 1 :<br>⟦2|9⟧ + ⟦7|9⟧ = 1<br>Si je connais l’une, je calcule donc l’autre :<br>1 − ⟦2|9⟧ = ⟦7|9⟧']],
  walk: [['La météo', 'La probabilité qu’il pleuve demain est 30 %. Quelle est la probabilité qu’il ne pleuve pas ?', ['« Il pleut » et « il ne pleut pas » sont deux évènements contraires.', 'La somme de leurs probabilités est égale à 1, c’est-à-dire à 100 %.', 'Je soustrais :<br>100 − 30 = 70', 'La probabilité qu’il ne pleuve pas est 70 %.']]],
  kinds: ['a8', 'b8'], more: ['c8', 'd8', 'e8'], write: [true, false],
  proof: [['Pourquoi la somme est 1 ?', 'Une expérience a n issues de même probabilité. L’évènement est réalisé par k issues.<br>Toutes les autres réalisent son contraire : il y en a n − k.<br>La somme des probabilités est :<br>⟦k|n⟧ + ⟦n − k|n⟧ = ⟦n|n⟧ = 1<br><em>Propriété démontrée s’il y a équiprobabilité, admise dans les autres cas.</em>']],
  trap: [['On lance un dé à 6 faces.<br>Quel est le contraire de « obtenir plus de 4 » ? Lina répond : « Obtenir moins de 4. »<br>C’est faux : elle a oublié l’issue 4. Elle ne réalise aucun des deux évènements.<br>Le contraire est « obtenir 4 ou moins ».<br>Les issues sont 1 ; 2 ; 3 ; 4.']],
  cloze: [['Deux évènements sont contraires quand chaque issue réalise {{a}} des deux.', 'un seul', ['aucun', 'chacun', 'au moins un'], 'Ex. : avec un dé, « obtenir 5 » et « ne pas obtenir 5 ».'],
    ['La somme de leurs probabilités est égale à {{a}}.', '1', ['0', '2', '0,5'], 'Ex. : 0,15 + 0,85']],
  note: ['l’évènement contraire', ['<strong>Titre :</strong> L’évènement contraire.', 'Le contraire de « gagner » est « ne pas [[gagner]] ».', 'La somme de leurs probabilités est égale à [[1]].', 'Probabilité de gagner : 0,08', 'Probabilité de ne pas gagner :<br>1 − 0,08 = [[0,92]]', 'Le contraire de « plus de 3 » est « [[3 ou moins]] ».']],
  wide: true,
  check: [['Un jeu donne de 0 à 10 points. Quel est le contraire de « avoir au moins 7 points » ?', ['Avoir moins de 7 points', 'Avoir 7 points ou moins', 'Avoir plus de 7 points', 'Avoir exactement 7 points'], '« Au moins 7 » contient le nombre 7 : son contraire ne le contient pas.'],
    ['On tire une carte numérotée de 1 à 10. Quels évènements sont contraires ?', ['« Pair » et « impair »', '« 5 ou moins » et « plus de 5 »', '« Multiple de 3 » et « multiple de 5 »', '« Moins de 8 » et « plus de 8 »'], 'Dans les deux derniers cas, certaines issues ne réalisent aucun des deux évènements, par exemple 1 ou 8.', [0, 1]]]
}),
ProbaLesson('pb9', '4e', 'Des issues de probabilités différentes', 'additionner au lieu de compter', {
  aim: 'Tu sauras calculer une probabilité quand les issues n’ont pas toutes la même probabilité.',
  recall: [['Combien vaut 0,1 + 0,3 + 0,25 ?', ['0,65', '0,29', '0,56', '0,75'], '0,1 + 0,3 = 0,4, puis 0,4 + 0,25 = 0,65.'], ['Combien vaut 1 − 0,88 ?', ['0,12', '0,22', '0,02', '1,88'], '0,88 + 0,12 = 1']],
  see: [['L’osselet', `Un osselet est un petit os. Il peut tomber sur quatre côtés, que l’on note A, B, C et D.<br>On admet ces probabilités :${G(['Côté', 'A', 'B', 'C', 'D'], [['Probabilité', 0.1, 0.4, 0.4, 0.1]])}Il n’y a pas équiprobabilité.<br>La somme est égale à 1 :<br>0,1 + 0,4 + 0,4 + 0,1 = 1`],
    ['Additionner', `Quelle est la probabilité d’obtenir B ou C ?${G(['Côté', 'A', 'B', 'C', 'D'], [['Probabilité', 0.1, 0.4, 0.4, 0.1]])}Deux issues réalisent cet évènement : B et C.<br>J’additionne leurs probabilités :<br>0,4 + 0,4 = 0,8<br>Ce n’est pas ⟦2|4⟧ : je ne peux pas compter les issues.`]],
  walk: [['Un dé truqué', `Un dé truqué a 4 faces. Une probabilité manque.${G(['Face', 1, 2, 3, 4], [['Probabilité', 0.15, 0.2, 0.25, '?']])}Quelle est la probabilité d’obtenir un nombre pair ?`, ['Somme des probabilités connues :<br>0,15 + 0,2 + 0,25 = 0,6', 'La somme totale est 1. Pour le 4 :<br>1 − 0,6 = 0,4', 'Les nombres pairs sont 2 et 4 :<br>0,2 + 0,4 = 0,6']]],
  kinds: ['a9', 'b9'], more: ['c9', 'd9', 'e9'], write: [true, false],
  proof: [['Pourquoi additionner ?', 'Un sac contient 10 billes : 5 rouges, 3 vertes et 2 bleues.<br>Rouge a pour probabilité 0,5 et bleu 0,2.<br>« Rouge ou bleu » : je compte 7 billes sur 10, donc 0,7.<br>J’additionne : 0,5 + 0,2 = 0,7<br>Je trouve le même résultat.<br><em>Règle admise, vérifiée sur un exemple.</em>']],
  trap: [['Un dé à 6 faces est truqué.<br>Le 6 a pour probabilité 0,5 et chacune des autres faces 0,1.<br>Inès dit : « Il y a 3 nombres pairs sur 6, donc une chance sur deux. »<br>C’est faux : les issues n’ont pas la même probabilité.<br>Pour 2, 4 et 6, j’additionne :<br>0,1 + 0,1 + 0,5 = 0,7']],
  cloze: [['Avec un dé {{a}}, je ne peux pas seulement compter les issues.', 'truqué', ['équilibré', 'coloré', 'numéroté'], 'Ex. : le 1 a pour probabilité 0,3 et le 2 a pour probabilité 0,05.'],
    ['Pour « obtenir A ou C », je dois {{a}} les probabilités des deux issues.', 'additionner', ['multiplier', 'comparer', 'soustraire'], 'Ex. : 0,35 et 0,25 donnent 0,6.']],
  note: ['probabilités différentes', ['<strong>Titre :</strong> Des issues de probabilités différentes.', 'Une roue a trois secteurs inégaux : A, B et C.', 'A a pour probabilité 0,45 et B 0,2.', 'La [[somme]] de toutes les probabilités est 1.', 'Pour C :<br>1 − 0,45 − 0,2 = [[0,35]]', 'Pour « A ou B », j’[[additionne]] :<br>0,45 + 0,2 = 0,65']],
  check: [['Quelle est la probabilité d’obtenir R ou T ?', ['⟦3|4⟧', '⟦2|3⟧', '⟦1|2⟧', '⟦1|4⟧'], 'R occupe la moitié de la roue et T un quart : ⟦1|2⟧ + ⟦1|4⟧ = ⟦3|4⟧.', 0, K.sectors([['R', 2], ['S', 1], ['T', 1]])],
    ['Une expérience a trois issues. Quelles listes peuvent être leurs probabilités ?', ['0,2 ; 0,3 ; 0,5', '0,6 ; 0,3 ; 0,1', '0,4 ; 0,4 ; 0,4', '0,1 ; 0,2 ; 0,3'], 'La somme doit être égale à 1. Les deux dernières listes donnent 1,2 et 0,6.', [0, 1]]]
}),
ProbaLesson('pb10', '4e', 'Probabilité et aires', 'la fléchette au hasard', {
  aim: 'Tu sauras calculer la probabilité de toucher une zone d’une cible, avec des aires.',
  recall: [['Quelle est l’aire d’un carré de 6 cm de côté ?', ['36 cm²', '24 cm²', '12 cm²', '18 cm²'], '6 × 6 = 36'], ['Quelle est l’aire d’un disque de 10 cm de rayon ?', ['100π cm²', '20π cm²', '10π cm²', '400π cm²'], 'On calcule π × rayon × rayon : ici, 10 × 10 = 100.']],
  see: [['Compter les carreaux', 'Une fléchette arrive au hasard sur cette cible : aucun point n’est avantagé.<br>Il y a 20 carreaux de même aire, dont 7 colorés.<br>La probabilité de toucher la zone colorée est :<br>⟦7|20⟧ = 0,35', K.target(5, 4, [1, 2, 6, 7, 8, 11, 12])],
    ['Avec des aires', 'Sans carreaux, je calcule les aires.<br>Cible : 40 × 20 = 800<br>Zone colorée : 16 × 10 = 160<br>La probabilité est :<br>⟦aire de la zone|aire totale⟧ = ⟦160|800⟧ = 0,2', K.zone(40, 20, 16, 10)]],
  walk: [['Une cible ronde', 'Quelle est la probabilité de toucher le disque central ?', ['Aire de la cible, en cm² :<br>π × 20 × 20 = 400π', 'Aire du disque central, en cm² :<br>π × 10 × 10 = 100π', 'Je divise et je simplifie par π :<br>⟦100π|400π⟧ = ⟦100|400⟧ = ⟦1|4⟧'], K.discs(20, 10)]],
  kinds: ['a10', 'b10'], more: ['c10', 'd10', 'e10'], write: [false, false],
  proof: [['Pourquoi des aires ?', 'Je partage la cible en petits carreaux de même aire.<br>La fléchette arrive au hasard : chaque carreau a la même probabilité.<br>Compter les carreaux de la zone, c’est mesurer son aire.<br>Je divise donc l’aire de la zone par l’aire totale.<br><em>Règle admise. « Au hasard » est une hypothèse : le joueur ne vise pas.</em>']],
  trap: [['Le grand carré a 30 cm de côté, le petit 15 cm.<br>Malo dit : « Le côté est la moitié, donc une chance sur deux. »<br>C’est faux : je compare les aires.<br>15 × 15 = 225<br>30 × 30 = 900<br>La probabilité est :<br>⟦225|900⟧ = ⟦1|4⟧', K.zone(30, 30, 15, 15)]],
  cloze: [['Pour une cible, je compare des {{a}}, pas des longueurs.', 'aires', ['périmètres', 'rayons', 'angles'], 'Ex. : 36 cm² sur 144 cm², donc une chance sur quatre.'],
    ['Je divise l’aire de la zone gagnante par l’aire {{a}}.', 'totale', ['perdante', 'coloriée', 'voisine'], 'Ex. : 12 ÷ 48 = 0,25']],
  note: ['probabilité et aires', ['<strong>Titre :</strong> Probabilité et aires.', 'Une fléchette arrive au hasard sur une cible.', 'Je divise l’[[aire]] de la zone par l’aire [[totale]].', 'Cible : 40 × 25 = 1 000', 'Zone gagnante : 10 × 8 = 80', 'Probabilité : 80 ÷ 1 000 = [[0,08]]']],
  check: [['Une fléchette arrive au hasard. Quelle est la probabilité de toucher la zone colorée ?', ['⟦3|8⟧', '⟦3|5⟧', '⟦5|8⟧', '⟦1|6⟧'], '6 carreaux sur 16 sont colorés : ⟦6|16⟧ = ⟦3|8⟧.', 0, K.target(4, 4, [0, 1, 4, 5, 9, 10])],
    ['Une cible ronde a un rayon de 30 cm. Le disque gagnant a un rayon de 10 cm. Quelle est la probabilité de gagner ?', ['⟦1|9⟧', '⟦1|3⟧', '⟦1|6⟧', '⟦1|8⟧'], 'Les aires sont 100π et 900π : ⟦100|900⟧ = ⟦1|9⟧.']]
}),
ProbaLesson('pb11', '4e', 'Avec « et », avec « ou » (facultatif)', 'intersection et réunion', {
  optional: true,
  aim: 'Leçon <strong>facultative</strong> jusqu’en 2027.<br>Tu sauras lire et écrire l’intersection et la réunion de deux évènements.',
  recall: [['Quels sont les diviseurs de 8 ?', ['1 ; 2 ; 4 ; 8', '2 ; 4 ; 8', '1 ; 8', '8 ; 16 ; 24'], '1 × 8 = 8 et 2 × 4 = 8'], ['Quels sont les nombres impairs de 4 à 10 ?', ['5 ; 7 ; 9', '4 ; 6 ; 8 ; 10', '5 ; 7', '3 ; 5 ; 7 ; 9'], 'On commence à 4 : le nombre 3 ne convient pas.']],
  see: [['Un évènement est un ensemble', 'Je lance un dé à 6 faces.<br>A : « obtenir un multiple de 3 ».<br>B : « obtenir un nombre pair ».<br>J’écris les issues entre accolades :<br>A = {3 ; 6}<br>B = {2 ; 4 ; 6}', K.venn(N(6), [3, 6], [2, 4, 6])],
    ['Intersection et réunion', 'L’<strong>intersection</strong> contient les issues qui réalisent A et B :<br>A ∩ B = {6}<br>La <strong>réunion</strong> contient les issues qui réalisent A ou B, ou les deux :<br>A ∪ B = {2 ; 3 ; 4 ; 6}', K.venn(N(6), [3, 6], [2, 4, 6])],
    ['Deux autres mots', 'Le <strong>complémentaire</strong> de B contient toutes les issues qui ne sont pas dans B :<br>{1 ; 3 ; 5}<br>C’est l’évènement contraire de B.<br>L’<strong>ensemble vide</strong> ne contient aucune issue. Il s’écrit ∅ : c’est un évènement impossible.']],
  walk: [['Dix cartes', 'Je tire une carte numérotée de 1 à 10.<br>A : « obtenir un diviseur de 10 ».<br>B : « obtenir plus de 7 ».', ['J’écris les deux ensembles :<br>A = {1 ; 2 ; 5 ; 10}<br>B = {8 ; 9 ; 10}', 'L’issue commune est 10 :<br>A ∩ B = {10}', 'Je réunis toutes les issues :<br>A ∪ B = {1 ; 2 ; 5 ; 8 ; 9 ; 10}', 'A ∪ B contient 6 issues sur 10. Sa probabilité est ⟦6|10⟧.']]],
  kinds: ['a11', 'b11'], more: ['c11', 'd11', 'e11'], write: [false, false], col: true,
  trap: [['A contient 2 issues et B en contient 3.<br>Paul dit : « A ∪ B contient 5 issues. »<br>C’est faux : 6 est dans A et dans B. Paul l’a compté deux fois.<br>A ∪ B = {2 ; 3 ; 4 ; 6}<br>Il y a 4 issues.', K.venn(N(6), [3, 6], [2, 4, 6])]],
  cloze: [['A ∩ B contient les issues qui réalisent A {{a}} B.', 'et', ['ou', 'sans', 'sauf'], 'Ex. : si A = {1 ; 4} et B = {4 ; 5}, c’est {4}.'],
    ['A ∪ B se lit « A {{a}} B ».', 'union', ['inter', 'plus', 'moins'], 'Ex. : si A = {1 ; 4} et B = {4 ; 5}, c’est {1 ; 4 ; 5}.']],
  note: ['intersection et réunion', ['<strong>Titre :</strong> Intersection et réunion.', 'A = {1 ; 2 ; 4 ; 8}<br>B = {6 ; 7 ; 8}', 'Intersection, avec « [[et]] » :<br>A ∩ B = {8}', 'Réunion, avec « [[ou]] » :<br>A ∪ B = {1 ; 2 ; 4 ; 6 ; 7 ; 8}', 'Une issue commune s’écrit [[une seule fois]].']],
  wide: true,
  check: [['A = {2 ; 5 ; 9}<br>B = {1 ; 5 ; 7 ; 9}<br>Quel est l’ensemble A ∩ B ?', ['{5 ; 9}', '{1 ; 2 ; 5 ; 7 ; 9}', '{1 ; 2 ; 7}', '{5}'], 'Les issues 5 et 9 sont dans les deux ensembles.'],
    ['On lance un dé à 8 faces.<br>A : « obtenir un nombre pair ».<br>B : « obtenir un multiple de 4 ».<br>Quelles égalités sont vraies ?', ['A ∩ B = {4 ; 8}', 'A ∪ B = {2 ; 4 ; 6 ; 8}', 'A ∩ B = {2 ; 6}', 'A ∪ B = {4 ; 8}'], 'Les multiples de 4 sont tous pairs : B est contenu dans A.', [0, 1]]]
})
];
probaTidy(L4); CHAPTERS.proba.course.push(...L4);
}
