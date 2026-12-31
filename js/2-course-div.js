/* ===== 2 · DATA COURS « MULTIPLES, DIVISEURS ET NOMBRES PREMIERS » : 6e (dv1 à dv4). Notes : docs/contenu/multiples_diviseurs_lot1.md ===== */
// Même gabarit que les autres chapitres (voir 2-course-fonc.js). `nocalc` : le calcul est la compétence travaillée, aucune calculatrice dans les questions fixes
const DivLesson = (id, level, title, goal, d) => { const L = FoncLesson(id, level, title, goal, d); for (const p of L.pages) { if (p.t === 'try') for (const k of ['spec', 'serie']) if (p[k]) p[k] = { div: p[k].fonc }; if (d.nocalc) (p.qs || []).forEach(q => { q.calc = false; }); } return L; };
const divTidy = list => Later.tidy(list, divRaw); const divRaw = list => { statTidy(list); const T = s => DivKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => { on(q, ['p', 'e']); q.c = q.c.map(t => DivKit.list(T(t))); }); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
{ const K = DivKit;
CHAPTERS.div.programme = 'Niveau 6e : multiples et diviseurs, critères de divisibilité par 2, 5 et 10, division euclidienne. Source : programme de cycle 3, 2025.';
CHAPTERS.div.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un exemple, puis à toi.';
CHAPTERS.div.course = [
DivLesson('dv1', '6e', 'Multiple ou diviseur ?', 'deux mots pour un produit', {
  aim: 'Tu sauras reconnaître un multiple et un diviseur, et utiliser le bon mot.',
  recall: [['Combien vaut 6 × 9 ?', ['54', '56', '45', '15'], '6 × 9 = 54'], ['Combien vaut 63 ÷ 7 ?', ['9', '8', '7', '56'], '7 × 9 = 63, donc 63 ÷ 7 = 9']],
  see: [['Des rangées égales', 'Tiki range 56 coquillages en 7 rangées de 8. Il n’en reste aucun.<br>56 = 7 × 8<br>56 est un <strong>multiple</strong> de 7.<br>7 est un <strong>diviseur</strong> de 56.', K.dots([[7, 8]], [], 16)],
    ['Trois phrases, une idée', 'L’égalité 56 = 7 × 8 permet de dire :<br>• 56 est un multiple de 7 ;<br>• 56 est <strong>divisible</strong> par 7 ;<br>• 7 est un diviseur de 56.<br>Ces phrases ont le même sens. Elles restent vraies si on remplace 7 par 8.'],
    ['La liste des multiples', 'Pour trouver les multiples de 7, je multiplie 7 par 0, par 1, par 2, par 3…<br>0 ; 7 ; 14 ; 21 ; 28 ; 35…<br>Cette liste ne s’arrête jamais.<br>0 est un multiple de tous les nombres entiers.']],
  walk: [['Des boîtes de 6', '52 est-il un multiple de 6 ?', ['Je cherche 52 dans la table de 6 :<br>6 × 8 = 48', 'Je passe au multiple suivant :<br>6 × 9 = 54', '52 est entre 48 et 54. Il n’est pas dans la table de 6.', '52 n’est pas un multiple de 6. Avec 52 œufs, on ne peut pas remplir exactement des boîtes de 6.'], K.band(6, 7, 10, 52)],
    ['Un nombre plus grand', '4 est-il un diviseur de 92 ?', ['92 dépasse la table de 4. Je le coupe en deux morceaux :<br>92 = 80 + 12', 'Chaque morceau est un multiple de 4 :<br>80 = 4 × 20<br>12 = 4 × 3', 'Je regroupe :<br>92 = 4 × 23', '4 est un diviseur de 92.']]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1', 'e1'], write: [true, true],
  trap: [['Noé sait que 40 = 8 × 5. Il écrit : « 8 est un multiple de 40 ».<br>C’est faux : il a inversé les deux mots.<br>Les multiples de 40 sont dans la table de 40 :<br>0 ; 40 ; 80 ; 120…<br>8 n’y est pas.<br>8 est un diviseur de 40, et 40 est un multiple de 8.']],
  cloze: [['63 = 9 × 7, donc 63 est un {{a}} de 9.', 'multiple', ['diviseur', 'reste', 'quotient'], 'Ex. : 63 est aussi dans la table de 7.'],
    ['34 = 2 × 17, donc 17 est un {{a}} de 34.', 'diviseur', ['multiple', 'double', 'reste'], 'Ex. : 34 ÷ 17 = 2, sans reste.']],
  note: ['multiple ou diviseur', ['<strong>Titre :</strong> Multiple ou diviseur ?', 'Je sais que :<br>48 = 6 × 8', '48 est un [[multiple]] de 6.', '48 est [[divisible]] par 6.', '6 est un [[diviseur]] de 48.', '0 est un multiple de tous les nombres entiers.']],
  check: [['Quelle phrase est vraie ?', ['3 est un diviseur de 27', '3 est un multiple de 27', '27 est un diviseur de 3', '27 est un multiple de 4'], '27 = 3 × 9'],
    ['Quel nombre est un multiple de 9 ?', ['45', '49', '19', '39'], '9 × 5 = 45'],
    ['Quels nombres sont des multiples de 8 ?', ['32', '0', '28', '18'], '8 × 4 = 32 et 8 × 0 = 0', [0, 1]]]
}),
DivLesson('dv2', '6e', 'Divisible par 2, par 5, par\u00a010', 'le chiffre des unités suffit', { nocalc: true,
  aim: 'Tu sauras dire, sans poser de division, si un nombre est divisible par 2, par 5 ou par 10.',
  recall: [['Quel est le chiffre des unités de 7 062 ?', ['2', '6', '0', '7'], 'C’est le dernier chiffre : 2.'], ['Quel nombre est pair ?', ['38', '83', '25', '61'], '38 = 2 × 19']],
  see: [['J’observe', 'Multiples de 2 :<br>0 ; 2 ; 4 ; 6 ; 8 ; 10 ; 12 ; 14…<br>Multiples de 5 :<br>0 ; 5 ; 10 ; 15 ; 20 ; 25…<br>Multiples de 10 :<br>0 ; 10 ; 20 ; 30 ; 40…<br>Dans chaque liste, les mêmes chiffres des unités reviennent.'],
    ['Les trois critères', `Je regarde seulement le <strong>chiffre des unités</strong>.${StatKit.grid(['Divisible', 'Chiffre des unités'], [['par 2', '0, 2, 4, 6 ou 8'], ['par 5', '0 ou 5'], ['par 10', '0']])}Un nombre divisible par 2 est un nombre pair.`]],
  walk: [['Trois nombres', 'Parmi 2, 5 et 10, par quels nombres sont divisibles 1 340 ; 1 345 ; 1 346 ?', ['1 340 se termine par 0. Il est divisible par 2, par 5 et par 10.', '1 345 se termine par 5. Il est divisible par 5. Il n’est pas divisible par 2, ni par 10.', '1 346 se termine par 6. Il est divisible par 2. Il n’est pas divisible par 5, ni par 10.']],
    ['Des sachets de dattes', 'Une boutique a 268 dattes. Peut-elle les répartir en sachets de 5, sans reste ? En sachets de 2 ?', ['Le chiffre des unités de 268 est 8.', 'Ce n’est ni 0 ni 5 : 268 n’est pas divisible par 5. Il resterait des dattes.', '8 est pair : 268 est divisible par 2. Elle peut faire des sachets de 2 dattes.']]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2', 'e2'], write: [false, true],
  proof: [['Pourquoi un seul chiffre ?', 'Je sépare les dizaines et les unités :<br>1 346 = 134 × 10 + 6<br>10 est divisible par 2, par 5 et par 10.<br>Les 134 dizaines le sont donc aussi. Il reste à regarder 6.<br>6 est divisible par 2, mais ni par 5 ni par 10. C’est donc pareil pour 1 346.<br><em>Propriété démontrée : ce raisonnement est valable pour tout nombre entier.</em>']],
  trap: [['Mia affirme : « 553 est divisible par 5, car il contient deux 5 ».<br>C’est faux : ces chiffres 5 sont ceux des centaines et des dizaines.<br>Le chiffre des unités est 3.<br>553 n’est pas divisible par 5 :<br>5 × 110 = 550<br>5 × 111 = 555']],
  cloze: [['Un nombre entier est divisible par 5 si son chiffre des {{a}} est 0 ou 5.', 'unités', ['dizaines', 'centaines', 'milliers'], 'Ex. : 735 et 9 120.'],
    ['Un nombre entier divisible par 2 est un nombre {{a}}.', 'pair', ['impair', 'voisin', 'inverse'], 'Ex. : 918 = 2 × 459']],
  note: ['les critères de divisibilité', ['<strong>Titre :</strong> Divisible par 2, par 5, par 10.', 'Je regarde le chiffre des [[unités]].', 'Divisible par 2 : il est égal à 0, 2, 4, 6 ou 8.', 'Divisible par 5 : il est égal à [[0 ou 5]].', 'Divisible par 10 : il est égal à [[0]].', 'Ex. : 870 est divisible par 2, par 5 et par 10.']],
  check: [['Quel nombre est divisible par 2, mais pas par 5 ?', ['2 354', '2 345', '2 350', '2 543'], '2 354 se termine par 4.'],
    ['Avec 475 billes, quels sachets peut-on remplir, sans reste ?', ['De 5 billes', 'De 2 billes', 'De 10 billes', 'De 4 billes'], '475 se termine par 5 : il est divisible par 5. Il est impair : 2, 4 et 10 ne conviennent pas.'],
    ['Quelles phrases sont vraies pour 690 ?', ['Il est pair', 'Il est divisible par 5', 'Il est divisible par 10', 'Il est impair'], '690 se termine par 0 : les trois critères sont vérifiés.', [0, 1, 2]]]
}),
DivLesson('dv3', '6e', 'Trouver tous les diviseurs', 'sans en oublier', {
  aim: 'Tu sauras trouver tous les diviseurs d’un nombre entier jusqu’à 30.',
  recall: [['Quel produit est égal à 32 ?', ['4 × 8', '4 × 9', '3 × 12', '6 × 5'], '4 × 8 = 32'], ['Quel nombre est un diviseur de 35 ?', ['7', '6', '3', '4'], '35 = 7 × 5']],
  see: [['Ranger 24 biscuits', 'Je range 24 biscuits en rangées égales. Voici deux façons.<br>Il y en a d’autres :<br>1 rangée de 24<br>2 rangées de 12', K.dots([[3, 8], [4, 6]], ['3 × 8', '4 × 6'], 16)],
    ['Les diviseurs vont par deux', 'Chaque produit égal à 24 donne deux diviseurs :<br>1 × 24<br>2 × 12<br>3 × 8<br>4 × 6<br>Les diviseurs de 24 sont :<br>1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12 ; 24']],
  walk: [['Les diviseurs de 20', 'Quels sont tous les diviseurs de 20 ?', ['J’essaie 1, puis 2 :<br>1 × 20 = 20<br>2 × 10 = 20', 'J’essaie 3 : 20 n’est pas dans la table de 3.', 'J’essaie 4 :<br>4 × 5 = 20', 'Le suivant est 5 : je l’ai déjà trouvé, je m’arrête. Les diviseurs de 20 sont :<br>1 ; 2 ; 4 ; 5 ; 10 ; 20']],
    ['Un carré', 'Quels sont tous les diviseurs de 16 ?', ['J’essaie 1, puis 2 :<br>1 × 16 = 16<br>2 × 8 = 16', '3 ne convient pas. J’essaie 4 :<br>4 × 4 = 16', '4 est écrit deux fois, mais c’est un seul diviseur. Les diviseurs de 16 sont :<br>1 ; 2 ; 4 ; 8 ; 16'], K.dots([[4, 4]], [], 17)]],
  kinds: ['a3', 'b3'], more: ['c3', 'd3', 'e3'], write: [true, true],
  trap: [['Adam cherche les diviseurs de 14. Il répond : 2 et 7.<br>Sa liste n’est pas complète. Il a oublié un produit :<br>1 × 14 = 14<br>Les diviseurs de 14 sont :<br>1 ; 2 ; 7 ; 14<br>Commence toujours par 1 et par le nombre lui-même.']],
  cloze: [['Le nombre {{a}} est un diviseur de tous les nombres entiers.', '1', ['0', '2', '10'], 'Ex. : c’est le plus petit diviseur de 17.'],
    ['Si je connais un produit égal à 22, je connais deux {{a}} de 22.', 'diviseurs', ['multiples', 'chiffres', 'restes'], 'Ex. : 2 × 11 = 22 donne 2 et 11.']],
  note: ['trouver tous les diviseurs', ['<strong>Titre :</strong> Trouver tous les diviseurs.', 'Je cherche les produits égaux à 28 :<br>1 × 28 ; 2 × 14 ; [[4 × 7]]', 'Les diviseurs de 28 sont :<br>1 ; 2 ; 4 ; 7 ; 14 ; 28', 'Je n’oublie ni [[1]], ni le nombre [[lui-même]].']],
  check: [['Combien 15 a-t-il de diviseurs ?', ['4', '2', '3', '5'], 'Les diviseurs de 15 sont 1 ; 3 ; 5 ; 15.'],
    ['On range 27 cubes en rangées égales. Quel nombre de rangées est possible ?', ['9', '7', '6', '4'], '9 × 3 = 27'],
    ['Quels nombres sont des diviseurs de 30 ?', ['6', '30', '1', '60'], '6 × 5 = 30 et 1 × 30 = 30. Dans l’autre sens, 60 est un multiple de 30.', [0, 1, 2]]]
}),
DivLesson('dv4', '6e', 'La division euclidienne', 'quotient et reste', { nocalc: true,
  aim: 'Tu sauras effectuer une division euclidienne : trouver le quotient et le reste.',
  recall: [['Quel est le plus grand multiple de 8 qui ne dépasse pas 50 ?', ['48', '56', '40', '50'], '8 × 6 = 48 et 8 × 7 = 56'], ['Combien vaut 295 − 180 ?', ['115', '125', '105', '475'], '295 − 180 = 115']],
  see: [['Des bouquets de roses', 'Un fleuriste a 295 roses. Il fait des bouquets de 18.<br>Avec 16 bouquets :<br>18 × 16 = 288<br>295 − 288 = 7<br>Il reste 7 roses : ce n’est pas assez pour un autre bouquet.<br>295 = 18 × 16 + 7'],
    ['Les quatre mots', `J’ai fait la <strong>division euclidienne</strong> de 295 par 18.${StatKit.grid(['Mot', 'Nombre'], [['Dividende', 295], ['Diviseur', 18], ['Quotient', 16], ['Reste', 7]])}Le reste est toujours plus petit que le diviseur :<br>7 < 18`],
    ['Je pose la division', 'Je partage 29 dizaines :<br>18 × 1 = 18<br>29 − 18 = 11<br>J’abaisse le 5, cela donne 115 :<br>18 × 6 = 108<br>115 − 108 = 7', K.long(295, 18)]],
  walk: [['Diviser 437 par 12', 'Quels sont le quotient et le reste de la division euclidienne de 437 par 12 ?', ['Je partage 43 dizaines :<br>12 × 3 = 36<br>43 − 36 = 7', 'J’abaisse le 7, cela donne 77 :<br>12 × 6 = 72<br>77 − 72 = 5', 'Le quotient est 36 et le reste est 5 :<br>437 = 12 × 36 + 5', 'Je contrôle le reste :<br>5 < 12']],
    ['Un film de 200 minutes', 'Un film dure 200 minutes. Combien de temps dure-t-il, en heures et minutes ?', ['Une heure dure 60 minutes. Je divise 200 par 60.', 'Je cherche le quotient :<br>60 × 3 = 180<br>60 × 4 = 240', 'J’écris l’égalité :<br>200 = 60 × 3 + 20', 'Le film dure 3 h 20 min.']]],
  kinds: ['a4', 'b4'], more: ['c4', 'd4', 'e4'], write: [true, true],
  trap: [['Inès divise 100 par 12. Elle écrit :<br>100 = 12 × 7 + 16<br>Cette égalité est vraie, mais 16 n’est pas le reste : il est plus grand que 12.<br>On peut encore enlever une fois 12 :<br>100 = 12 × 8 + 4<br>Le quotient est 8 et le reste est 4.']],
  cloze: [['47 = 9 × 5 + 2. Dans la division euclidienne de 47 par 9, le nombre 2 est le {{a}}.', 'reste', ['quotient', 'diviseur', 'dividende'], 'Ex. : 5 sachets de 9 billes, et 2 billes à part.'],
    ['Le reste est toujours plus petit que le {{a}}.', 'diviseur', ['quotient', 'produit', 'chiffre'], 'Ex. : 70 = 8 × 8 + 6, et 6 < 8']],
  note: ['la division euclidienne', ['<strong>Titre :</strong> La division euclidienne.', 'Division euclidienne de 250 par 15 :<br>250 = 15 × 16 + 10', '15 est le diviseur.', '16 est le [[quotient]] et 10 est le [[reste]].', 'Le reste est toujours plus petit que le [[diviseur]] :<br>10 < 15']],
  check: [['Quel est le reste de la division euclidienne de 75 par 8 ?', ['3', '9', '11', '5'], '75 = 8 × 9 + 3'],
    ['130 = 14 × 9 + 4. Quel est le quotient de la division euclidienne de 130 par 14 ?', ['9', '14', '4', '13'], '14 est le diviseur et 4 est le reste.'],
    ['Quelles égalités correspondent à une division euclidienne par 6 ?', ['44 = 6 × 7 + 2', '54 = 6 × 9 + 0', '44 = 6 × 6 + 8', '50 = 6 × 7 + 8'], 'Les quatre égalités sont vraies, mais 8 est plus grand que 6 : ce n’est pas un reste.', [0, 1]]]
})
];
divTidy(CHAPTERS.div.course); }
