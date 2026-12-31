/* ===== 2 · DATA COURS « La proportionnalité » : 4e (p12 à p16). Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/CORRECTIONS_ANCIENS_LOTS.md), corrigé à l'intégration ; à relire avec Réglages > Relecture.
   Dessins : { m: 'draw', table | barre (n, labels, lit, lit2) | sim }. ===== */
CHAPTERS.prop.programme += ' Niveau 4e : quatrième proportionnelle, ratio et partage, formules et grandeurs quotients, agrandissement et réduction. Source : BO cycle 4 (2020).';
CHAPTERS.prop.course.push(
  { id: 'p12', level: '4e', title: 'La quatrième proportionnelle', goal: '15 × 10 ÷ 6 = 25', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer une valeur manquante dans un tableau de proportionnalité avec un <strong>produit en croix</strong>, en un seul calcul.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Les fractions a/b et c/d (b et d non nuls) sont égales si et seulement si :', c: ['a × d = b × c', 'a + d = b + c', 'a × b = c × d', 'a − d = b − c'], a: 0, e: 'C’est l’égalité des produits en croix.' },
      { p: 'Que vaut 14 × 3 ÷ 6 ?', c: ['7', '28', '42', '11'], a: 0, e: '14 × 3 = 42, puis 42 ÷ 6 = 7.' }] },
    { t: 'text', k: 'discover', title: 'Des pommes', html: '6 kg coûtent 15 €. Combien coûtent 10 kg ?<br>① On multiplie les deux nombres connus en diagonale : 15 et 10.<br>② On divise par le troisième : 6.<br>③ Un seul calcul :<br>15 × 10 ÷ 6 = 25<br>Les 10 kg coûtent <strong>25 €</strong>.', bar: { m: 'draw', n: 4, labels: ['6', '10', '15', '?'], lit: [], table: { labels: ['Masse (en kg)', 'Prix (en €)'], c: 2, gaps: [], labw: 92 } } },
    { t: 'steps', title: 'Du tissu', intro: '8 m de tissu coûtent 18 €. Combien coûtent 12 m ?', bar: { m: 'draw', n: 4, labels: ['8', '12', '18', '?'], lit: [], table: { labels: ['Longueur (en m)', 'Prix (en €)'], c: 2, gaps: [], labw: 92 } }, steps: [
      'Les deux nombres connus en diagonale sont 18 et 12. Le troisième est 8.',
      'J’écris un seul calcul :<br>18 × 12 ÷ 8 = 27',
      'Les 12 m coûtent <strong>27 €</strong>.'] },
    { t: 'try', spec: { prop: 'cross' }, stepQ: true, label: 'À toi : produit en croix' },
    { t: 'text', k: 'proof', title: 'Pourquoi c’est vrai', html: '<em>Propriété démontrée à partir de l’égalité des quotients.</em><br>Les quotients des colonnes sont égaux : x/c = b/a (a et c non nuls).<br>On multiplie les deux membres par c :<br>x = b × c ÷ a<br>Ex. : 4 kg → 10 € et 6 kg → x :<br>x = 10 × 6 ÷ 4 = 15' },
    { t: 'text', k: 'trap', html: 'Ne multiplie pas les mauvais nombres !<br>On multiplie les deux nombres d’une <strong>même diagonale</strong>, puis on divise par le nombre <strong>en diagonale de x</strong>.<br>6 → 15 et 10 → x : calculer 6 × 15 ÷ 10 = 9 € est FAUX, 10 kg coûtent plus que 6 kg.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un tableau de proportionnalité à 4 cases, les produits en {{a}} sont {{b}}.', blanks: { a: 'croix', b: 'égaux' }, distract: ['ligne', 'inverses', 'différents'], ex: 'Ex. : 6 × 25 = 15 × 10.' },
      { text: 'On multiplie les deux nombres connus en {{a}}, puis on {{b}} par le troisième.', blanks: { a: 'diagonale', b: 'divise' }, distract: ['colonne', 'soustrait', 'additionne'], ex: 'Ex. : x = 15 × 10 ÷ 6 = 25.' }] },
    { t: 'cahier', title: 'Bilan : produit en croix', lines: [
      '<strong>Titre :</strong> Quatrième proportionnelle.',
      'Dans un tableau de proportionnalité, les [[produits en croix]] sont égaux.',
      'On multiplie les deux nombres connus en [[diagonale]].',
      'On [[divise]] ensuite par le troisième nombre.',
      'Ex. : 6 kg → 15 € et 10 kg → x :<br>x = 15 × 10 ÷ 6 = [[25]]'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '4 m coûtent 14 €. Quels calculs donnent le prix de 6 m ?', c: ['14 × 6 ÷ 4', '14 ÷ 4 × 6', '14 + 2', '4 × 6 ÷ 14'], a: [0, 1], e: 'Produit en croix, ou prix d’1 m puis × 6 : on trouve 21 €.' },
      { p: 'Une imprimante imprime 20 pages en 8 s. Combien en 14 s ?', c: ['35 pages', '26 pages', '280 pages', '11,4 pages'], a: 0, e: '20 × 14 ÷ 8 = 35 pages.' },
      { p: '3 kg coûtent 9 €. Pour le prix de 6 kg, quelle méthode est la plus rapide ?', c: ['Doubler 9 €', 'Poser un produit en croix', 'Diviser 9 par 6', 'Ajouter 3 à 9'], a: 0, e: '6 kg, c’est 2 fois 3 kg : pas besoin de produit en croix.' }] }
  ] },

  { id: 'p13', level: '4e', title: 'Comprendre un ratio', goal: 'a/2 = b/3', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras lire un ratio comme 2 : 3 ou 1 : 2 : 5 et trouver une quantité à partir d’une part connue.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '3 parts égales valent 18 €. Combien vaut 1 part ?', c: ['6 €', '15 €', '54 €', '21 €'], a: 0, e: '18 ÷ 3 = 6 €.' },
      { p: '1 part vaut 7 g. Combien valent 5 parts égales ?', c: ['35 g', '12 g', '2 g', '75 g'], a: 0, e: '5 × 7 = 35 g.' }] },
    { t: 'text', k: 'discover', title: 'Une vinaigrette', html: 'Huile et vinaigre sont dans le ratio 3 : 1 (a/3 = b/1) : 3 parts d’huile pour 1 de vinaigre. On verse 15 cL d’huile.<br>① 1 part : 15 ÷ 3 = 5 cL.<br>② Vinaigre : 1 part, soit <strong>5 cL</strong>.', bar: { m: 'draw', n: 4, labels: ['5 cL', '5 cL', '5 cL', '5 cL'], lit: [0, 1, 2], lit2: [3], top: 'huile (3 parts) · vinaigre (1 part)' } },
    { t: 'steps', title: 'Du béton', intro: 'Dans un béton, le sable et le gravier sont dans le ratio 2 : 3. On utilise 14 seaux de sable. Combien de seaux de gravier ?', steps: [
      'Le sable correspond à 2 parts : 2 parts valent 14 seaux.',
      '1 part : 14 ÷ 2 = 7 seaux.',
      'Le gravier correspond à 3 parts : 3 × 7 = <strong>21 seaux</strong>.'] },
    { t: 'try', spec: { prop: 'ratio' }, stepQ: true, label: 'À toi : utilise le ratio' },
    { t: 'text', k: 'discover', title: 'Vérifier un ratio', html: 'a et b sont dans le ratio 2 : 5 si a/2 = b/5. Cette valeur commune est la valeur d’une part.<br>Avec a = 6 et b = 15 : 6 ÷ 2 = 3 et 15 ÷ 5 = 3. Les quotients sont égaux : <strong>oui</strong>.<br>Avec a = 8 et b = 15 : 8 ÷ 2 = 4 et 15 ÷ 5 = 3. Les quotients sont différents : <strong>non</strong>.' },
    { t: 'text', k: 'trap', html: 'L’ordre des nombres est essentiel !<br>sirop : eau = 1 : 5, c’est 1 part de sirop pour 5 parts d’eau.<br>En inversant (5 : 1), on met 5 parts de sirop pour 1 d’eau : la boisson n’a plus le même goût.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'a et b sont dans le ratio 2 : 3 si les {{a}} a/2 et b/3 sont {{b}}.', blanks: { a: 'quotients', b: 'égaux' }, distract: ['produits', 'différents', 'opposés'], ex: 'Ex. : 14 ÷ 2 = 7 et 21 ÷ 3 = 7.' },
      { text: 'L’{{a}} des nombres d’un ratio est celui des grandeurs citées.', blanks: { a: 'ordre' }, distract: ['écart', 'double', 'total'], ex: 'Ex. : huile : vinaigre = 3 : 1.' }] },
    { t: 'cahier', title: 'Bilan : le ratio', lines: [
      '<strong>Titre :</strong> Comprendre un ratio.',
      'a et b sont dans le ratio 2 : 3 si [[a/2 = b/3]].',
      'a, b, c sont dans le ratio 2 : 3 : 7 si [[a/2 = b/3 = c/7]].',
      'L’[[ordre]] des nombres doit être respecté.',
      'Ex. : sable : gravier = 2 : 3, 14 seaux de sable : 1 part = [[7]], gravier = [[21]] seaux.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Dans quels cas a et b sont-ils dans le ratio 2 : 5 ?', c: ['a/2 = b/5', '2 parts de a pour 5 parts de b', 'a = 6 et b = 15', 'a = 5 et b = 2'], a: [0, 1, 2], e: '6 ÷ 2 = 15 ÷ 5 = 3. Avec 5 et 2, l’ordre est inversé.' },
      { p: 'Farine et sucre sont dans le ratio 4 : 1. Avec 200 g de farine, quelle masse de sucre ?', c: ['50 g', '800 g', '196 g', '40 g'], a: 0, e: '4 parts valent 200 g : 1 part de sucre vaut 50 g.' },
      { p: 'Les nombres 10, 15 et 35 sont dans le ratio :', c: ['2 : 3 : 7', '1 : 2 : 3', '2 : 5 : 7', '3 : 2 : 7'], a: 0, e: '10 ÷ 2 = 15 ÷ 3 = 35 ÷ 7 = 5.' }] }
  ] },

  { id: 'p14', level: '4e', title: 'Partager selon un ratio', goal: '35 € selon 2 : 3', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras partager une somme, une masse ou un volume en deux ou trois parts selon un <strong>ratio</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Pour un partage selon le ratio 2 : 3, combien y a-t-il de parts égales au total ?', c: ['5 parts', '6 parts', '2 parts', '3 parts'], a: 0, e: '2 + 3 = 5 parts.' },
      { p: 'On partage 40 € en 5 parts égales. Combien vaut 1 part ?', c: ['8 €', '35 €', '200 €', '10 €'], a: 0, e: '40 ÷ 5 = 8 €.' }] },
    { t: 'text', k: 'discover', title: 'Lina et Sam', html: 'On partage 35 € entre Lina et Sam, dans cet ordre, selon le ratio 2 : 3.<br>① 2 + 3 = 5 parts.<br>② 1 part : 35 ÷ 5 = 7 €.<br>③ Lina : 14 €, Sam : 21 € (14 + 21 = 35).', bar: { m: 'draw', n: 5, labels: ['7 €', '7 €', '7 €', '7 €', '7 €'], lit: [0, 1], lit2: [2, 3, 4], top: 'Lina (2 parts) · Sam (3 parts)' } },
    { t: 'steps', title: 'Trois parts', intro: 'On partage 600 g de farine selon le ratio 1 : 2 : 3. Que vaut chaque part ?', steps: [
      'Nombre de parts : 1 + 2 + 3 = 6.',
      '1 part : 600 ÷ 6 = 100 g.',
      'Les trois parts : <strong>100 g, 200 g et 300 g</strong> (total : 600 g).'] },
    { t: 'try', spec: { prop: 'share' }, stepQ: true, label: 'À toi : partage' },
    { t: 'text', k: 'proof', title: 'La somme des parts', html: '<em>Propriété démontrée (somme des parts égales).</em><br>Partager T selon 2 : 5, c’est découper T en 7 parts égales de valeur u = T/7.<br>Les parts valent 2u et 5u : leur somme est 7u = T.<br>Ex. : 28 € donne 8 € et 20 €.' },
    { t: 'text', k: 'trap', html: 'Ne divise pas le total par un seul nombre du ratio !<br>Pour partager 35 € selon 2 : 3, diviser par 2 ou par 3 est FAUX.<br>Le total correspond à la <strong>somme</strong> des parts : on divise par 5.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'On {{a}} les nombres du ratio pour trouver le nombre {{b}} de parts.', blanks: { a: 'additionne', b: 'total' }, distract: ['multiplie', 'minimal', 'pair'], ex: 'Ex. : 2 + 3 = 5 parts.' },
      { text: 'On {{a}} le total par ce nombre pour trouver la valeur d’{{b}} part.', blanks: { a: 'divise', b: 'une' }, distract: ['multiplie', 'deux', 'chaque'], ex: 'Ex. : 35 ÷ 5 = 7 €.' }] },
    { t: 'cahier', title: 'Bilan : partager', lines: [
      '<strong>Titre :</strong> Partager selon un ratio.',
      '① On additionne les nombres du ratio : le nombre [[total de parts]].',
      '② On divise la quantité totale pour trouver [[une part]].',
      '③ On multiplie une part par chaque nombre du ratio.',
      'Ex. : 35 € selon 2 : 3 : 1 part = [[7 €]], parts de [[14 €]] et [[21 €]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '40 € sont partagés entre Lina et Sam, dans cet ordre, selon le ratio 2 : 3. Qu’est-ce qui est juste ?', c: ['1 part vaut 8 €', 'Sam reçoit 24 €', '1 part vaut 20 €', 'Lina reçoit 20 €'], a: [0, 1], e: '40 ÷ 5 = 8 € : Lina a 16 € et Sam 24 €.' },
      { p: 'On prépare 500 mL de vinaigrette (huile : vinaigre = 3 : 1). Quel volume d’huile ?', c: ['375 mL', '125 mL', '300 mL', '250 mL'], a: 0, e: '4 parts de 125 mL : l’huile vaut 3 × 125 = 375 mL.' },
      { p: 'On partage 1,2 kg selon le ratio 1 : 2 : 3. Combien vaut la plus grande part ?', c: ['0,6 kg', '0,2 kg', '0,4 kg', '0,8 kg'], a: 0, e: '1 part : 1,2 ÷ 6 = 0,2 kg, donc 3 parts : 0,6 kg.' }] }
  ] },

  { id: 'p15', level: '4e', title: 'Formules et grandeurs quotients', goal: 'U = R × I', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras utiliser une formule de proportionnalité (cercle, loi d’Ohm, vitesse) et donner le résultat avec la <strong>bonne unité</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quelle formule donne la distance d à vitesse constante v pendant une durée t ?', c: ['d = v × t', 'd = v + t', 'd = v ÷ t', 'd = t ÷ v'], a: 0, e: 'La distance est la vitesse multipliée par la durée.' },
      { p: 'Si y = 5 × x et x = 3, que vaut y ?', c: ['15', '8', '2', '53'], a: 0, e: 'y = 5 × 3 = 15.' }] },
    { t: 'text', k: 'discover', title: 'La loi d’Ohm', html: 'Une formule y = k × x (k constant non nul) traduit une proportionnalité.<br>Tension U (volts, V), intensité I (ampères, A), résistance R (ohms, Ω) : U = R × I.<br>Avec R = 50 Ω et I = 0,2 A :<br>U = 50 × 0,2 = <strong>10 V</strong>.' },
    { t: 'text', k: 'discover', title: 'Les grandeurs quotients', html: 'Elles s’obtiennent en divisant une grandeur par une autre :<br>• vitesse = distance ÷ durée (km/h) ;<br>• débit = volume ÷ durée (L/min) ;<br>• masse volumique = masse ÷ volume (g/cm³).<br>Ex. : 200 cm³ de fer pèsent 1 580 g : 1 580 ÷ 200 = <strong>7,9 g/cm³</strong>.' },
    { t: 'steps', title: 'Le cercle', intro: 'La longueur d’un cercle de rayon r est L = 2 × π × r. Et pour r = 5 cm ?', steps: [
      'Je remplace r par 5 : L = 2 × π × 5.',
      'La longueur exacte est <strong>10π cm</strong>.',
      'Le coefficient entre le rayon et la longueur est 2π.'] },
    { t: 'try', spec: { prop: 'formula' }, label: 'À toi : utilise la formule' },
    { t: 'text', k: 'proof', title: 'Retrouver x', html: '<em>Propriété démontrée.</em><br>Si y = k × x (k non nul), on divise les deux membres par k : x = y/k.<br>Ex. : U = R × I avec U = 12 V et R = 30 Ω : I = 12 ÷ 30 = 0,4 A.' },
    { t: 'text', k: 'trap', html: 'Toutes les formules ne sont PAS proportionnelles !<br>L = 2πr l’est : si r double, L double.<br>L’aire d’un carré A = c × c ne l’est pas : si c passe de 3 à 6 cm, A passe de 9 à 36 cm² (4 fois plus).' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Une formule y = k × x traduit une {{a}} de coefficient {{b}}.', blanks: { a: 'proportionnalité', b: 'k' }, distract: ['soustraction', '0', 'x'], ex: 'Ex. : U = 50 × I, coefficient 50.' },
      { text: 'La longueur d’un cercle est proportionnelle à son {{a}}, de coefficient {{b}}.', blanks: { a: 'rayon', b: '2π' }, distract: ['aire', 'π', 'r'], ex: 'Ex. : r = 5 cm donne L = 10π cm.' }] },
    { t: 'cahier', title: 'Bilan : les formules', lines: [
      '<strong>Titre :</strong> Formules de proportionnalité.',
      'y = k × x (k non nul) décrit une [[proportionnalité]].',
      'Distance [[d = v × t]], loi d’Ohm [[U = R × I]], cercle [[L = 2πr]].',
      'Pour retrouver x : [[x = y ÷ k]].',
      'Piège : vérifier la cohérence des [[unités]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quelles formules traduisent une proportionnalité ?', c: ['L = 2πr, selon r', 'U = 40 × I, selon I', 'd = 90 × t, selon t', 'A = c × c, selon c'], a: [0, 1, 2], e: 'c × c n’est pas de la forme k × c avec k constant.' },
      { p: 'Quelle est la longueur exacte d’un cercle de rayon 7 cm ?', c: ['14π cm', '7π cm', '49π cm', '9π cm'], a: 0, e: 'L = 2 × π × 7 = 14π cm.' },
      { p: 'U = R × I avec U = 18 V et R = 60 Ω. Que vaut I ?', c: ['0,3 A', '1 080 A', '42 A', '3,3 A'], a: 0, e: 'I = 18 ÷ 60 = 0,3 A.' }] }
  ] },

  { id: 'p16', level: '4e', title: 'Agrandissement et réduction', goal: 'Longueurs × k', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer les longueurs d’une figure agrandie ou réduite avec son <strong>rapport k</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Si on multiplie un nombre positif par 0,5, le résultat est :', c: ['Plus petit qu’au départ', 'Plus grand qu’au départ', 'Égal au départ', 'Négatif'], a: 0, e: 'Multiplier par un nombre inférieur à 1 rend plus petit.' },
      { p: 'Que vaut 12 × 1,5 ?', c: ['18', '13,5', '8', '15'], a: 0, e: 'Calcul mental : 1,5 = 1 + 0,5. Donc 12 × 1 = 12, puis on ajoute la moitié de 12 : 12 + 6 = 18.' }] },
    { t: 'text', k: 'discover', title: 'Un rectangle agrandi', html: 'Toutes les longueurs sont multipliées par un même nombre positif <strong>k</strong>, le rapport.<br>k &gt; 1 : <strong>agrandissement</strong>.<br>0 &lt; k &lt; 1 : <strong>réduction</strong>.<br>Exemple : un rectangle de 4 cm sur 6 cm, avec k = 1,5.<br>4 × 1,5 = 6 cm<br>6 × 1,5 = 9 cm', bar: { m: 'draw', sim: { shape: 'rect', from: ['4 cm', '6 cm'], to: ['6 cm', '9 cm'], op: '× 1,5', up: true } } },
    { t: 'steps', title: 'Un triangle réduit', intro: 'Un côté de 12 cm, réduit dans le rapport k = 0,25.', bar: { m: 'draw', sim: { shape: 'tri', from: ['12 cm'], to: ['?'], op: '× 0,25', up: false } }, steps: [
      'k = 0,25 est inférieur à 1 : la longueur doit diminuer.',
      '12 × 0,25 = 3.',
      'Le côté réduit mesure <strong>3 cm</strong>.'] },
    { t: 'try', spec: { prop: 'enlarge', o: { way: 'length' } }, label: 'À toi : agrandis ou réduis' },
    { t: 'text', k: 'proof', title: 'Trouver le rapport', html: '<em>Propriété vérifiée sur un exemple.</em><br>longueur d’arrivée = k × longueur de départ, donc k = arrivée ÷ départ.<br>Ex. : un côté de 8 cm devient 20 cm : k = 20 ÷ 8 = 2,5.' },
    { t: 'try', spec: { prop: 'enlarge', o: { way: 'k' } }, label: 'À toi : trouve le rapport' },
    { t: 'text', k: 'trap', html: 'Agrandir n’est JAMAIS ajouter une même longueur !<br>Avec 2 cm de plus, un rectangle de 4 cm sur 6 cm passe à 6 cm sur 8 cm. Or 6 ÷ 4 = 1,5, mais 8 ÷ 6 n’est pas égal à 1,5 : la forme est déformée.', bar: { m: 'draw', sim: { shape: 'rect', from: ['4 cm', '6 cm'], to: ['6 cm', '8 cm'], op: '+ 2 cm', up: true, no: true } } },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dans un agrandissement ou une réduction, on {{a}} toutes les longueurs par {{b}}.', blanks: { a: 'multiplie', b: 'k' }, distract: ['ajoute', '2', '0'], ex: 'Ex. : 12 × 0,25 = 3 cm.' },
      { text: 'Si k > 1, c’est un {{a}} ; si 0 < k < 1, c’est une {{b}}.', blanks: { a: 'agrandissement', b: 'réduction' }, distract: ['décalage', 'division', 'symétrie'], ex: 'Ex. : k = 1,5 agrandit ; k = 0,25 réduit.' }] },
    { t: 'cahier', title: 'Bilan : agrandir, réduire', lines: [
      '<strong>Titre :</strong> Agrandissement et réduction.',
      'Les longueurs sont [[multipliées]] par le rapport k.',
      'Si [[k > 1]] : agrandissement ; si [[0 < k < 1]] : réduction.',
      'k = [[longueur d’arrivée ÷ longueur de départ]].',
      'Ex. : 4 cm avec k = 1,5 : 4 × 1,5 = [[6 cm]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un segment de 10 cm est réduit avec k = 0,4. Quelle est sa longueur ?', c: ['4 cm', '25 cm', '9,6 cm', '10,4 cm'], a: 0, e: '10 × 0,4 = 4 cm.' },
      { p: 'Un côté de 5 cm devient 15 cm. Quel est le rapport k ?', c: ['3', '10', '0,33', '75'], a: 0, e: '15 ÷ 5 = 3.' },
      { p: 'Un rapport k = 0,8 correspond à :', c: ['Une réduction', 'Un agrandissement', 'Une figure identique', 'Une déformation'], a: 0, e: '0 < 0,8 < 1 : les longueurs diminuent.' }] }
  ] }
);
