/* ===== 2 · DATA COURS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 6e (dv5 à dv7). Notes : docs/contenu/multiples_diviseurs_lot2.md ===== */
{ const K = DivKit, L = [
DivLesson('dv5', '6e', 'Quotient ou quotient + 1 ?', 'la question décide', {
  aim: 'Tu sauras utiliser le quotient et le reste pour répondre à un problème.',
  recall: [['Quel est le reste de la division euclidienne de 58 par 7 ?', ['2', '8', '9', '5'], '58 = 7 × 8 + 2'], ['19 billes sont rangées par sachets de 5. Combien de billes reste-t-il ?', ['4', '3', '1', '9'], '19 = 5 × 3 + 4']],
  see: [['536 passagers', 'On transporte 536 passagers dans des bus de 45 places.<br>536 = 45 × 11 + 41<br>11 bus sont pleins. Il reste 41 passagers : on ne les laisse pas sur le quai !<br>11 + 1 = 12<br>Il faut <strong>12 bus</strong>.'],
    ['Une division, trois questions', '30 élèves montent dans des minibus de 8 places :<br>30 = 8 × 3 + 6<br>Minibus pleins : 3, c’est le <strong>quotient</strong>.<br>Minibus nécessaires : 4, c’est le <strong>quotient plus 1</strong>.<br>Élèves dans le dernier : 6, c’est le <strong>reste</strong>.', K.fill(30, 8)]],
  walk: [['Du carrelage', 'Il faut 130 carreaux. Ils sont vendus par caisses de 12. Combien de caisses faut-il acheter ?', ['Je fais la division euclidienne :<br>130 = 12 × 10 + 10', 'Avec 10 caisses, il manque encore 10 carreaux.', 'J’achète une caisse de plus :<br>10 + 1 = 11', 'Il faut acheter 11 caisses.']],
    ['Un ruban', 'Un ruban mesure 250 cm. Combien de morceaux de 35 cm peut-on couper ?', ['Je fais la division euclidienne :<br>250 = 35 × 7 + 5', 'Il reste 5 cm : ce n’est pas assez pour un autre morceau.', 'Je garde le quotient : on peut couper 7 morceaux.']]],
  kinds: ['a5', 'b5'], more: ['c5', 'd5', 'e5'], write: [true, true],
  trap: [['Léo range 185 livres sur des étagères de 20 livres. Il calcule :<br>185 = 20 × 9 + 5<br>Il répond : « Il faut 9 étagères ».<br>Son calcul est juste, mais 5 livres n’ont pas de place.<br>Il faut 10 étagères.<br>Avant de répondre, relis toujours la question.']],
  cloze: [['Pour savoir combien de boîtes sont pleines, je réponds par le {{a}}.', 'quotient', ['reste', 'diviseur', 'dividende'], 'Ex. : 65 = 12 × 5 + 5 donne 5 boîtes pleines de 12 œufs.'],
    ['50 = 9 × 5 + 5. Pour asseoir 50 personnes sur des bancs de 9 places, il faut {{a}} bancs.', '6', ['5', '9', '4'], 'Ex. : les 5 dernières personnes ont aussi besoin d’un banc.']],
  note: ['quotient ou quotient + 1', ['<strong>Titre :</strong> Quotient ou quotient + 1 ?', '75 personnes, des barques de 8 places :<br>75 = 8 × 9 + 3', 'Barques pleines : [[9]], le quotient.', 'Barques nécessaires : [[10]], car il reste 3 personnes.', 'Je relis toujours la [[question]].']],
  check: [['200 chaises sont rangées par rangées de 30. On calcule : 200 = 30 × 6 + 20. Combien de rangées sont complètes ?', ['6', '7', '20', '30'], 'Les 20 dernières chaises ne forment pas une rangée complète.'],
    ['Un ascenseur monte 9 personnes à la fois. Combien de voyages faut-il pour 48 personnes ?', ['6', '5', '3', '9'], '48 = 9 × 5 + 3. Il reste 3 personnes : il faut un voyage de plus.'],
    ['On range 62 pots dans des cartons de 7. On calcule : 62 = 7 × 8 + 6. Quelles phrases sont vraies ?', ['8 cartons sont pleins', 'Il faut 9 cartons', 'Il faut 8 cartons', 'Il reste 7 pots'], '8 cartons sont pleins, et les 6 derniers pots vont dans un carton de plus.', [0, 1]]]
}),
DivLesson('dv6', '6e', 'Les diviseurs communs', 'dans les deux listes', {
  aim: 'Tu sauras trouver tous les diviseurs communs à deux nombres.',
  recall: [['Quels sont tous les diviseurs de 10 ?', ['1 ; 2 ; 5 ; 10', '2 ; 5', '1 ; 2 ; 5', '0 ; 10 ; 20'], '1 × 10 = 10 et 2 × 5 = 10'], ['Quel nombre n’est pas un diviseur de 21 ?', ['9', '7', '3', '1'], '1 × 21 = 21 et 3 × 7 = 21']],
  see: [['Deux listes', 'Voici tous les diviseurs de 18 et tous les diviseurs de 30.<br>Au milieu : ceux qui sont dans les deux listes. Ce sont les <strong>diviseurs communs</strong> à 18 et 30.<br>Il y en a quatre :<br>1 ; 2 ; 3 ; 6', K.bubbles(18, 30)],
    ['À quoi ça sert ?', 'Tiki a 18 pommes et 30 biscuits. Il prépare des sachets identiques, sans reste.<br>Le nombre de sachets est un diviseur commun : 1, 2, 3 ou 6.<br>Au maximum, il prépare 6 sachets. Dans chacun, il met 3 pommes et 5 biscuits :<br>18 = 6 × 3<br>30 = 6 × 5']],
  walk: [['12 et 20', 'Quels sont les diviseurs communs à 12 et 20 ?', ['Diviseurs de 12 :<br>1 ; 2 ; 3 ; 4 ; 6 ; 12', 'Diviseurs de 20 :<br>1 ; 2 ; 4 ; 5 ; 10 ; 20', 'Je garde les nombres présents dans les deux listes. Les diviseurs communs sont :<br>1 ; 2 ; 4']],
    ['Des colliers', 'Lina a 16 perles rouges et 24 perles bleues. Elle fait des colliers identiques, sans reste. Combien de colliers au maximum ?', ['Diviseurs de 16 :<br>1 ; 2 ; 4 ; 8 ; 16', 'Je garde ceux qui divisent aussi 24 :<br>1 ; 2 ; 4 ; 8', 'Le plus grand est 8. Elle fait 8 colliers, avec 2 perles rouges et 3 perles bleues chacun.']]],
  kinds: ['a6', 'b6'], more: ['c6', 'd6', 'e6'], write: [true, false],
  trap: [['On demande à Zoé tous les diviseurs communs à 10 et 15. Elle répond : 5.<br>5 est bien un diviseur commun, mais elle a oublié 1.<br>Diviseurs de 10 :<br>1 ; 2 ; 5 ; 10<br>Diviseurs de 15 :<br>1 ; 3 ; 5 ; 15<br>Les diviseurs communs sont 1 et 5.']],
  cloze: [['3 est un diviseur de 9 et de 24. C’est un diviseur {{a}} à 9 et 24.', 'commun', ['égal', 'pair', 'contraire'], 'Ex. : 3 est dans les deux listes de diviseurs.'],
    ['Les diviseurs communs à 8 et 28 sont 1, 2 et {{a}}.', '4', ['8', '7', '14'], 'Ex. : 8 est dans la liste de 8, mais pas dans celle de 28.']],
  note: ['les diviseurs communs', ['<strong>Titre :</strong> Les diviseurs communs.', 'Diviseurs de 14 :<br>1 ; 2 ; 7 ; 14', 'Diviseurs de 21 :<br>1 ; 3 ; 7 ; 21', 'Les diviseurs [[communs]] à 14 et 21 sont [[1 et 7]].', '[[1]] est un diviseur commun à tous les nombres entiers.']],
  check: [['Quel nombre est un diviseur commun à 16 et 28 ?', ['4', '8', '7', '3'], '16 = 4 × 4 et 28 = 4 × 7'],
    ['Quels sont tous les diviseurs communs à 6 et 15 ?', ['1 ; 3', '3', '1 ; 2 ; 3', '1 ; 3 ; 5'], 'Diviseurs de 6 : 1 ; 2 ; 3 ; 6. Diviseurs de 15 : 1 ; 3 ; 5 ; 15.'],
    ['Avec 27 roses et 18 tulipes, on fait des bouquets identiques, sans reste. Quels nombres de bouquets sont possibles ?', ['3', '9', '6', '2'], '27 = 9 × 3 et 18 = 9 × 2. Les nombres 2 et 6 ne sont pas des diviseurs de 27.', [0, 1]]]
}),
DivLesson('dv7', '6e', 'Les multiples communs', 'quand deux listes se croisent', {
  aim: 'Tu sauras trouver des multiples communs à deux nombres, et le plus petit, autre que 0.',
  recall: [['Quel nombre est un multiple de 12 ?', ['36', '6', '32', '22'], '12 × 3 = 36'], ['Quelle liste donne des multiples de 7 ?', ['14 ; 21 ; 28', '7 ; 17 ; 27', '1 ; 7', '14 ; 24 ; 34'], '7 × 2 = 14, 7 × 3 = 21 et 7 × 4 = 28']],
  see: [['Deux listes qui se croisent', 'En haut, les multiples de 6. En bas, les multiples de 10.<br>Ils se retrouvent à 0, à 30, à 60. Ce sont des <strong>multiples communs</strong> à 6 et 10.<br>On peut continuer sans fin :<br>90 ; 120 ; 150…<br>Le plus petit, autre que 0, est 30.', K.beats(6, 10, 60)],
    ['Et le produit ?', 'Le produit de deux nombres est toujours un multiple commun. Est-ce le plus petit ?<br>Pour 4 et 9, oui :<br>4 × 9 = 36<br>Pour 6 et 10, non :<br>6 × 10 = 60, mais 30 convient déjà.']],
  walk: [['8 et 12', 'Quel est le plus petit multiple commun à 8 et 12, autre que 0 ?', ['Je prends les multiples du plus grand nombre, 12 :<br>12 ; 24 ; 36…', '12 est-il un multiple de 8 ? Non :<br>8 × 1 = 8<br>8 × 2 = 16', '24 est-il un multiple de 8 ? Oui :<br>8 × 3 = 24', 'Le plus petit multiple commun, autre que 0, est 24.']],
    ['Deux manèges', 'Un manège démarre toutes les 15 min, un autre toutes les 20 min. Ils démarrent ensemble à 14 h. Quand cela arrive-t-il de nouveau ?', ['Je cherche un multiple commun à 15 et 20.', 'Le plus petit, sauf 0, est 60 :<br>60 = 15 × 4<br>60 = 20 × 3', '60 min font 1 h. Ils démarrent ensemble à 15 h.'], K.beats(15, 20, 60)]],
  kinds: ['a7', 'b7'], more: ['c7', 'd7', 'e7'], write: [true, false],
  trap: [['Yanis cherche le plus petit multiple commun à 4 et 6, autre que 0. Il répond : 24, car 4 × 6 = 24.<br>24 est bien un multiple commun. Mais ce n’est pas le plus petit :<br>12 = 4 × 3<br>12 = 6 × 2<br>La réponse est 12.']],
  cloze: [['Le {{a}} de deux nombres entiers est toujours un multiple commun à ces deux nombres.', 'produit', ['reste', 'quotient', 'diviseur'], 'Ex. : 5 × 8 = 40, et 40 est dans les deux tables.'],
    ['Le plus petit multiple commun à 10 et 15, autre que 0, est {{a}}.', '30', ['150', '5', '60'], 'Ex. : 5 n’est pas un multiple de 10, c’est un diviseur.']],
  note: ['les multiples communs', ['<strong>Titre :</strong> Les multiples communs.', 'Multiples de 6 :<br>0 ; 6 ; 12 ; 18 ; 24 ; 30 ; 36…', 'Multiples de 9 :<br>0 ; 9 ; 18 ; 27 ; 36…', 'Multiples [[communs]] à 6 et 9 :<br>0 ; 18 ; 36…', 'Le plus petit, autre que 0, est [[18]].', 'Le [[produit]] 54 est aussi un multiple commun.']],
  check: [['Quel nombre est un multiple commun à 3 et 7 ?', ['42', '37', '24', '28'], '42 = 3 × 14 et 42 = 7 × 6'],
    ['Quel est le plus petit multiple commun à 8 et 10, autre que 0 ?', ['40', '80', '2', '18'], '40 = 8 × 5 et 40 = 10 × 4'],
    ['Quels nombres sont des multiples communs à 5 et 6 ?', ['30', '60', '0', '56'], '0, 30 et 60 sont dans les deux tables. 56 n’est pas un multiple de 5.', [0, 1, 2]]]
})
];
divTidy(L); CHAPTERS.div.course.push(...L);
CHAPTERS.div.programme = 'Niveau 6e : multiples et diviseurs, critères de divisibilité par 2, 5 et 10, division euclidienne et problèmes, diviseurs et multiples communs. Source : programme de cycle 3, 2025.'; }
