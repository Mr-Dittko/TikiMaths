/* ===== 2 · DATA COURS « ÉQUATIONS », suite : 4e (e6 à e9). Texte de Gemini corrigé : docs/contenu/equations_lot2_4e.md. Format : EqLesson (2-course-eq.js) ===== */
{ const S = (l, r) => EqKit.pans(l, r), L = [
EqLesson('e6', '4e', 'Solution d’une équation', 'tester un nombre', {
  aim: 'Tu sauras repérer l’inconnue et les deux membres d’une équation. Tu sauras tester si un nombre relatif en est solution.',
  recall: [['Combien vaut ce calcul ?<br>−4 × 3', ['−12', '12', '−7', '−1'], 'Le produit d’un nombre négatif par un nombre positif est négatif.'], ['Que vaut cette expression pour x = −2 ?<br>3x + 5', ['−1', '11', '1', '−11'], 'On remplace x par −2 :<br>−6 + 5 = −1']],
  see: ['Tester un nombre', 'Le nombre −3 est-il solution de cette équation ?<br>2x + 7 = 1<br>① On calcule le membre de gauche :<br>2 × (−3) + 7 = −6 + 7 = 1<br>② Le membre de droite vaut 1.<br>③ Les deux membres sont égaux : −3 est solution.'],
  walk: ['Quand x est dans les deux membres', 'Le nombre 4 est-il solution de cette équation ?<br>3x − 5 = x + 6', ['On calcule le membre de gauche :<br>3 × 4 − 5 = 7', 'On calcule le membre de droite :<br>4 + 6 = 10', 'On compare : 7 ≠ 10', 'Le nombre 4 n’est pas solution.']],
  kinds: ['a6', 'b6'], more: ['q6'],
  trap: 'N’écris pas le signe égal avant d’avoir vérifié !<br>Un élève teste 2 dans cette équation :<br>4x − 1 = 2x + 5<br>Il écrit 7 = 9. C’est faux !<br>On calcule chaque membre séparément :<br>4 × 2 − 1 = 7<br>2 × 2 + 5 = 9<br>Puis on compare : 7 ≠ 9. Le nombre 2 n’est pas solution.',
  cloze: [['Dans une équation, la lettre dont on cherche la valeur s’appelle l’{{a}}.', 'inconnue', ['opération', 'égalité', 'expression'], 'Ex. : 3x − 4 = 11'],
    ['Un nombre est {{a}} s’il rend les deux membres égaux.', 'solution', ['positif', 'différent', 'négatif'], 'Ex. : on teste 5 dans 3x − 4 = 11.<br>3 × 5 − 4 = 11']],
  note: ['solution d’une équation', ['<strong>Titre :</strong> Tester une solution.', 'Une [[équation]] est une égalité avec une [[inconnue]].', 'Elle a deux [[membres]] : un à gauche et un à droite du signe égal.', 'Un nombre est [[solution]] si les deux membres sont égaux.', 'Ex. : on teste −4 dans 2x + 9 = 1.', '2 × (−4) + 9 = 1', 'Le nombre −4 est solution.']],
  check: [['Quel nombre est solution de cette équation ?<br>3x − 2 = −11', ['−3', '3', '−4', '−13'], 'On remplace x par −3 :<br>3 × (−3) − 2 = −11'], ['Pour x = −1, que vaut le membre de gauche ?<br>5x + 8 = 3', ['3', '13', '−3', '−13'], '5 × (−1) + 8 = 3'], ['Quelle équation a −2 pour solution ?', ['x − 3 = −5', 'x + 5 = 7', '2x = 8', '3x + 1 = −8'], 'On remplace x par −2 :<br>−2 − 3 = −5']]
}),
EqLesson('e7', '4e', 'Équations x + a = b', 'agir sur les deux membres', {
  aim: 'Tu sauras garder une égalité en effectuant la même opération sur les deux membres, puis résoudre une équation comme x + 11 = 4.',
  recall: [['Combien vaut ce calcul ?<br>−6 + 6', ['0', '12', '−12', '6'], 'La somme de deux nombres opposés vaut 0.'], ['Combien vaut ce calcul ?<br>−5 − 8', ['−13', '3', '−3', '13'], 'Soustraire 8, c’est ajouter −8 : la somme de deux nombres négatifs est négative.']],
  scale: ['La balance de Tiki', [['La balance est en équilibre. Quelle équation traduit ce dessin ?', ['x + 9 = 23', '9x = 23', 'x − 9 = 23', 'x + 23 = 9'], 'À gauche, il y a la boîte x et le poids 9.', 0, S({ n: 1, w: 9 }, { w: 23 })],
    ['Que retires-tu sur chaque plateau pour isoler la boîte ?', ['9', '23', '14', '32'], 'On retire 9 à gauche et à droite : la balance reste en équilibre.', 0, S({ n: 1, w: 9 }, { w: 23 })],
    ['Combien vaut x ?', ['14', '32', '13', '23'], '23 − 9 = 14', 0, S({ n: 1, w: 9 }, { w: 23 })]]],
  see: ['Avec des nombres relatifs', 'On résout cette équation :<br>x + 11 = 4<br>① On soustrait 11 aux deux membres :<br>x + 11 − 11 = 4 − 11<br>② On calcule chaque membre :<br>x = −7<br>③ On vérifie :<br>−7 + 11 = 4<br>La solution est −7.'],
  walk: ['Avec une soustraction', 'On résout cette équation :<br>x − 8 = −13', ['On soustrait 8 à x. Pour isoler x, on ajoute 8.', 'On ajoute 8 aux deux membres :<br>x − 8 + 8 = −13 + 8', 'On calcule chaque membre :<br>x = −5', 'On vérifie :<br>−5 − 8 = −13']],
  kinds: ['a7', 'b7'], more: ['w7', 'q7'],
  proof: 'Si deux nombres sont égaux, on conserve l’égalité en ajoutant (ou en soustrayant) le même nombre aux deux membres.<br>x + 10 = 3<br>x + 10 − 10 = 3 − 10<br>x = −7<br><em>Propriété admise, vraie pour tous les nombres relatifs.</em>',
  trap: 'Agis sur les deux membres !<br>x − 6 = −10<br>Un élève supprime 6 à gauche, sans rien faire à droite. Il trouve −10. On vérifie :<br>−10 − 6 = −16<br>Ce n’est pas −10. On ajoute 6 aux deux membres :<br>x = −10 + 6<br>x = −4',
  cloze: [['On effectue la même opération sur les deux {{a}}.', 'membres', ['signes', 'inconnues', 'solutions'], 'Ex. : x + 5 − 5 = 2 − 5'],
    ['Pour annuler une soustraction, on {{a}} le même nombre aux deux membres.', 'ajoute', ['soustrait', 'divise', 'multiplie'], 'Ex. : x − 9 = 3<br>x − 9 + 9 = 3 + 9']],
  note: ['x + a = b', ['<strong>Titre :</strong> Résoudre une équation du type x + a = b.', 'On [[isole]] x en agissant sur les deux [[membres]].', 'On [[ajoute]] ou on [[soustrait]] le même nombre dans chaque membre.', 'x + 7 = 2<br>x + 7 − 7 = 2 − 7<br>x = −5', 'On vérifie : −5 + 7 = 2']],
  check: [['Quelle est la solution de cette équation ?<br>x + 14 = 5', ['−9', '19', '9', '−19'], 'On soustrait 14 aux deux membres :<br>5 − 14 = −9'], ['Quelle est la solution de cette équation ?<br>x − 9 = −17', ['−8', '−26', '8', '26'], 'On ajoute 9 aux deux membres :<br>−17 + 9 = −8'], ['Quelle est la solution de cette équation ?<br>−6 + x = −2', ['4', '−8', '−4', '8'], 'On ajoute 6 aux deux membres :<br>−2 + 6 = 4']]
}),
EqLesson('e8', '4e', 'Équations ax = b', 'diviser les deux membres', {
  aim: 'Tu sauras résoudre une équation comme −3x = 12, et écrire la solution exacte en fraction si besoin.',
  recall: [['Combien vaut ce quotient ?<br>−18 ÷ 3', ['−6', '6', '−15', '−21'], 'Un nombre négatif divisé par un nombre positif donne un nombre négatif.'], ['Combien vaut ce quotient ?<br>−20 ÷ (−4)', ['5', '−5', '−16', '16'], 'Le quotient de deux nombres négatifs est positif.']],
  scale: ['La balance de Tiki', [['La balance est en équilibre. Quelle équation traduit ce dessin ?', ['6x = 48', 'x + 6 = 48', 'x − 6 = 48', '48x = 6'], 'Six boîtes de masse x s’écrivent 6x.', 0, S({ n: 6 }, { w: 48 })],
    ['On partage chaque plateau en parts égales. En combien de parts, pour isoler une boîte ?', ['6', '48', '8', '42'], 'Il y a 6 boîtes à gauche : on divise les deux membres par 6.', 0, S({ n: 6 }, { w: 48 })],
    ['Combien vaut x ?', ['8', '42', '54', '288'], '48 ÷ 6 = 8', 0, S({ n: 6 }, { w: 48 })]]],
  see: ['Avec un nombre négatif', 'On résout cette équation :<br>−3x = 12<br>① On divise les deux membres par −3 :<br>−3x ÷ (−3) = 12 ÷ (−3)<br>② On calcule chaque membre :<br>x = −4<br>③ On vérifie :<br>−3 × (−4) = 12<br>La solution est −4.'],
  walk: ['Solution en fraction', 'On résout cette équation :<br>−3x = −7', ['Le nombre devant x est −3.', 'On divise les deux membres par −3 :<br>−3x ÷ (−3) = −7 ÷ (−3)', 'La division ne se termine pas. On garde la fraction :<br>x = 7/3', 'On vérifie :<br>−3 × 7/3 = −7']],
  kinds: ['a8', 'b8'], more: ['w8'],
  proof: 'Si deux nombres sont égaux, on conserve l’égalité en divisant les deux membres par le même nombre non nul. On ne divise jamais par 0.<br>−2x = 18<br>−2x ÷ (−2) = 18 ÷ (−2)<br>x = −9<br><em>Propriété admise, vraie pour tout nombre non nul.</em>',
  trap: 'Ne perds pas le signe moins !<br>−5x = 30<br>Un élève divise par 5 et trouve 6. On vérifie :<br>−5 × 6 = −30<br>Ce n’est pas 30. On divise les deux membres par −5 :<br>x = 30 ÷ (−5)<br>x = −6',
  cloze: [['Pour résoudre ax = b, on {{a}} les deux membres par a.', 'divise', ['soustrait', 'ajoute', 'multiplie'], 'Ex. : −2x ÷ (−2) = 10 ÷ (−2)'],
    ['Si a est négatif, on divise par a en gardant son {{a}}.', 'signe', ['double', 'inverse', 'carré'], 'Ex. : −4x = 20<br>x = 20 ÷ (−4)']],
  note: ['ax = b', ['<strong>Titre :</strong> Résoudre une équation du type ax = b.', 'On [[divise]] les deux membres par a (a n’est pas nul).', 'Si a est négatif, on garde son [[signe]].', 'Si le quotient ne se termine pas, on garde la [[fraction]].', '−7x = 10<br>x = −10/7']],
  check: [['Quelle est la solution de cette équation ?<br>−4x = 28', ['−7', '7', '32', '24'], 'On divise les deux membres par −4 :<br>28 ÷ (−4) = −7'], ['Quelle est la solution exacte de cette équation ?<br>−9x = −5', ['5/9', '−5/9', '9/5', '−9/5'], 'Le quotient de deux nombres négatifs est positif.'], ['Quelle est la solution de cette équation ?<br>−x = 9', ['−9', '9', '10', '8'], '−x signifie −1 × x. On divise les deux membres par −1.']]
}),
EqLesson('e9', '4e', 'Équations ax + b = c', 'deux étapes, dans le bon ordre', {
  aim: 'Tu sauras retrouver un nombre secret en deux étapes, puis résoudre une équation comme 4x − 5 = 19.',
  recall: [['Quelle est la solution de cette équation ?<br>x + 6 = −2', ['−8', '4', '−4', '8'], 'On soustrait 6 aux deux membres :<br>−2 − 6 = −8'], ['Quelle est la solution de cette équation ?<br>−2x = 14', ['−7', '7', '16', '12'], 'On divise les deux membres par −2 :<br>14 ÷ (−2) = −7']],
  scale: ['Le nombre secret', [['« Je pense à un nombre. Je le multiplie par 7. J’ajoute 3. Je trouve 38. » Quelle équation ?', ['7x + 3 = 38', '3x + 7 = 38', '7x − 3 = 38', 'x + 10 = 38'], 'Multiplier x par 7, puis ajouter 3, donne 7x + 3.'],
    ['« Je le multiplie par 7. J’ajoute 3. Je trouve 38. » Quelle opération défais-tu en premier ?', ['Ajouter 3', 'Multiplier par 7', 'Ajouter 7', 'Multiplier par 3'], 'On défait d’abord la dernière opération effectuée.'],
    ['« Je le multiplie par 7. J’ajoute 3. Je trouve 38. » Quel est le nombre secret ?', ['5', '6', '35', '41'], '38 − 3 = 35<br>35 ÷ 7 = 5']]],
  see: ['Deux étapes', 'On résout cette équation :<br>4x − 5 = 19<br>① On ajoute 5 aux deux membres :<br>4x − 5 + 5 = 19 + 5<br>4x = 24<br>② On divise les deux membres par 4 :<br>x = 6<br>③ On vérifie :<br>4 × 6 − 5 = 19<br>La solution est 6.'],
  walk: ['Avec un nombre négatif devant x', 'On résout cette équation :<br>−3x + 8 = 23', ['On soustrait 8 aux deux membres :<br>−3x + 8 − 8 = 23 − 8<br>−3x = 15', 'On divise les deux membres par −3 :<br>−3x ÷ (−3) = 15 ÷ (−3)', 'On calcule :<br>x = −5', 'On vérifie :<br>−3 × (−5) + 8 = 23']],
  kinds: ['a9', 'b9'], more: ['o9', 'r9', 'q9'],
  proof: 'On résout ax + b = c, avec a non nul.<br>① On soustrait b aux deux membres :<br>ax = c − b<br>② On divise les deux membres par a :<br>x = (c − b) ÷ a<br>Chaque étape conserve l’égalité.<br><em>Méthode démontrée avec les propriétés des deux leçons précédentes.</em>',
  trap: 'Attention à l’ordre !<br>3x + 6 = 18<br>Un élève divise par 3, mais oublie de diviser 6 :<br>x + 6 = 6<br>Il trouve 0. On vérifie :<br>3 × 0 + 6 = 6<br>Ce n’est pas 18. On soustrait d’abord 6 :<br>3x = 12<br>x = 4',
  cloze: [['Pour résoudre ax + b = c, on commence par {{a}} le terme en x.', 'isoler', ['diviser', 'doubler', 'supprimer'], 'Ex. : 2x + 5 = 13<br>2x = 8'],
    ['On {{a}} ensuite les deux membres par le nombre devant x.', 'divise', ['ajoute', 'soustrait', 'multiplie'], 'Ex. : 2x = 8<br>x = 4']],
  note: ['ax + b = c', ['<strong>Titre :</strong> Résoudre une équation du type ax + b = c.', '1. On [[isole]] le terme en x : on ajoute ou on soustrait.', '2. On [[divise]] les deux membres par a, avec son signe.', '−4x + 3 = 15<br>−4x = 12<br>x = −3', '3. On [[vérifie]] : −4 × (−3) + 3 = 15']],
  check: [['Quelle est la solution de cette équation ?<br>2x − 9 = 11', ['10', '1', '20', '−10'], 'On ajoute 9 : 2x = 20<br>On divise par 2 : x = 10'], ['Quelle est la solution de cette équation ?<br>−5x + 4 = 19', ['−3', '3', '−4,6', '4,6'], 'On soustrait 4 : −5x = 15<br>On divise par −5 : x = −3'], ['Que fais-tu d’abord sur les deux membres ?<br>6x + 7 = −5', ['Soustraire 7', 'Ajouter 7', 'Diviser par 6', 'Ajouter 5'], 'On isole d’abord 6x.']]
})
];
eqTidy(L);
const C = CHAPTERS.eq.course; C.splice(C.length - 1, 0, ...L);   // avant la fiche mémo
C[C.length - 1].pages.push({ t: 'text', k: 'retain', title: 'Fiche mémo — 4e', parts: [
  { lid: 'e6', html: '• Solution : le nombre rend les deux membres égaux.' },
  { lid: 'e7', html: '• x + 11 = 4 : on soustrait 11 aux deux membres.' },
  { lid: 'e8', html: '• −3x = 12 : on divise les deux membres par −3.' },
  { lid: 'e9', html: '• 4x − 5 = 19 : on isole 4x, puis on divise par 4.' }].map(p => ({ ...p, html: EqKit.tie(p.html) })) });
}
