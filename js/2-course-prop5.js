/* ===== 2 · DATA COURS « La proportionnalité » : 5e (p7 à p11). Aucune logique, aucun DOM.
   Contenu rédigé par Gemini (docs/contenu/CORRECTIONS_ANCIENS_LOTS.md), corrigé à l'intégration ; à relire avec Réglages > Relecture.
   Dessins : { m: 'draw', arrows | table | graph | graphs }. ===== */
CHAPTERS.prop.programme += ' Niveau 5e : coefficient de proportionnalité, reconnaître dans un tableau ou sur un graphique, échelle numérique, vitesse moyenne. Source : BO cycle 4 (2026).';
CHAPTERS.prop.course.push(
  { id: 'p7', level: '5e', title: 'Le coefficient de proportionnalité', goal: '4 min → 14 L : × 3,5', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer le <strong>coefficient de proportionnalité</strong> et l’utiliser pour passer d’une grandeur à l’autre.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '4 kg de pommes coûtent 10 €. Quel est le prix d’1 kg ?', c: ['2,50 €', '6 €', '40 €', '0,40 €'], a: 0, e: 'On divise le prix par la masse : 10 ÷ 4 = 2,50 €.' },
      { p: '1 m de tissu coûte 3,50 €. Combien coûtent 6 m ?', c: ['21 €', '9,50 €', '18 €', '24,50 €'], a: 0, e: 'On multiplie par 6 : 6 × 3,50 = 21 €.' }] },
    { t: 'text', k: 'discover', title: 'Un robinet', html: 'À débit constant, il verse 14 L en 4 min. Et en 6 min ?<br>① Le coefficient (volume pour 1 min) : 14 ÷ 4 = 3,5 L/min.<br>② Durée → volume : on multiplie toujours par 3,5.<br>③ 6 × 3,5 = 21. Il verse <strong>21 L</strong>.', bar: { m: 'draw', n: 4, labels: ['4', '6', '14', '21'], lit: [3], table: { labels: ['Durée (en min)', 'Volume (en L)'], c: 2, gaps: ['× 3,5'], labw: 92 } } },
    { t: 'steps', title: 'Du câble', intro: '5 m de câble coûtent 12,50 €. Combien coûtent 8 m ?', steps: [
      'Le coefficient (prix pour 1 m) : 12,50 ÷ 5 = 2,50 €/m.',
      'Je multiplie la longueur par ce coefficient : 8 × 2,50 = 20.',
      'Les 8 m coûtent <strong>20 €</strong>.'] },
    { t: 'try', spec: { prop: 'coef' }, stepQ: true, label: 'À toi : trouve le coefficient' },
    { t: 'text', k: 'proof', title: 'Le quotient', html: '<em>Propriété vérifiée sur un exemple (sens du quotient).</em><br>4 m de ruban coûtent 14 €, donc 1 m coûte 14 ÷ 4 = 3,5 €.<br>Pour toute longueur, on multiplie par 3,5 : 7 m coûtent 7 × 3,5 = 24,50 €.<br>Dans l’autre sens (du prix à la longueur), on divise par 3,5.' },
    { t: 'text', k: 'trap', html: 'Attention au sens de la division !<br>4 kg coûtent 10 €. De la masse au prix : 10 ÷ 4 = 2,5 €/kg.<br>4 ÷ 10 = 0,4 est le coefficient dans l’autre sens : 6 kg × 0,4 donnerait 2,40 €, ce qui est absurde.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le {{a}} de proportionnalité est le nombre par lequel on {{b}} une grandeur pour obtenir l’autre.', blanks: { a: 'coefficient', b: 'multiplie' }, distract: ['diviseur', 'soustrait', 'reste'], ex: 'Ex. : 4 min → 14 L, coefficient 14 ÷ 4 = 3,5.' },
      { text: 'Dans l’autre sens, on {{a}} par ce même nombre non nul.', blanks: { a: 'divise' }, distract: ['soustrait', 'ajoute', 'multiplie'], ex: 'Ex. : pour 21 L, il faut 21 ÷ 3,5 = 6 min.' }] },
    { t: 'cahier', title: 'Bilan : le coefficient', lines: [
      '<strong>Titre :</strong> Le coefficient de proportionnalité.',
      'Le [[coefficient de proportionnalité]] permet de passer d’une grandeur à l’autre en [[multipliant]].',
      'On le calcule en divisant une valeur de la 2e grandeur par la valeur correspondante de la 1re.',
      'Dans l’autre sens, on [[divise]] par ce coefficient.',
      'Ex. : 4 min → 14 L : 14 ÷ 4 = [[3,5]] L/min, donc 6 min → [[21]] L.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '5 kg de cerises coûtent 22,50 €. Quel est le coefficient de la masse (kg) vers le prix (€) ?', c: ['4,5 €/kg', '17,5 €/kg', '27,5 €/kg', '112,5 €/kg'], a: 0, e: 'On divise le prix par la masse : 22,50 ÷ 5 = 4,5.' },
      { p: '5 kg de cerises coûtent 22,50 €. Quels calculs donnent le prix de 8 kg ?', c: ['8 × 4,5', '22,50 ÷ 5 × 8', '22,50 + 3', '8 ÷ 4,5'], a: [0, 1], e: '1 kg coûte 22,50 ÷ 5 = 4,50 €, puis on multiplie par 8.' },
      { p: 'Un robinet a un débit de 4 L/min. Combien de minutes faut-il pour verser 30 L ?', c: ['7,5 min', '120 min', '26 min', '34 min'], a: 0, e: 'Dans l’autre sens, on divise : 30 ÷ 4 = 7,5 min.' }] }
  ] },

  { id: 'p8', level: '5e', title: 'Proportionnel dans un tableau ?', goal: 'Comparer les quotients', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras dire si un tableau traduit une proportionnalité en calculant le <strong>quotient</strong> de chaque colonne.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Que vaut le quotient 18 ÷ 4 ?', c: ['4,5', '14', '4', '72'], a: 0, e: '18 ÷ 4 = 4,5.' },
      { p: 'Les quotients 12 ÷ 3 et 20 ÷ 5 sont-ils égaux ?', c: ['Oui, ils valent 4', 'Non, car 12 ≠ 20', 'Non, car 3 ≠ 5', 'Oui, ils valent 15'], a: 0, e: '12 ÷ 3 = 4 et 20 ÷ 5 = 4.' }] },
    { t: 'text', k: 'discover', title: 'Des cahiers', html: 'Le prix est-il proportionnel au nombre de cahiers ?<br>① 5 ÷ 2 = 2,5.<br>② 12,50 ÷ 5 = 2,5.<br>③ 20 ÷ 8 = 2,5.<br>Tous les quotients sont égaux : <strong>oui</strong>.', bar: { m: 'draw', n: 6, labels: ['2', '5', '8', '5', '12,50', '20'], lit: [], table: { labels: ['Nombre de cahiers', 'Prix (en €)'], c: 3, gaps: [], labw: 92 } } },
    { t: 'steps', title: 'Un club de sport', intro: 'Le prix est-il proportionnel au nombre de séances ?', bar: { m: 'draw', n: 6, labels: ['2', '4', '6', '14', '24', '34'], lit: [], table: { labels: ['Séances', 'Prix (en €)'], c: 3, gaps: [], labw: 92 } }, steps: [
      '1re colonne : 14 ÷ 2 = 7.',
      '2e colonne : 24 ÷ 4 = 6.',
      '7 ≠ 6 : les quotients ne sont pas égaux, donc <strong>ce n’est pas proportionnel</strong>.'] },
    { t: 'try', spec: { prop: 'quotient' }, label: 'À toi : proportionnel ?' },
    { t: 'text', k: 'proof', title: 'Pourquoi le quotient', html: '<em>Propriété démontrée à partir de la définition.</em><br>Si c’est proportionnel, chaque valeur de la 2e ligne vaut celle de la 1re multipliée par un même nombre k.<br>Donc chaque quotient vaut k.<br>Si un seul quotient diffère, ce nombre k n’existe pas.' },
    { t: 'text', k: 'trap', html: 'Ne t’arrête pas après deux colonnes !<br>Dans le tableau 2 → 6, 4 → 12, 6 → 15, on a 6 ÷ 2 = 3 et 12 ÷ 4 = 3, mais 15 ÷ 6 = 2,5.<br>Pour dire « oui », vérifie <strong>toutes</strong> les colonnes. Deux quotients différents suffisent pour dire « non ».' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'On calcule le {{a}} de chaque colonne, toujours dans le même sens.', blanks: { a: 'quotient' }, distract: ['produit', 'périmètre', 'reste'], ex: 'Ex. : 5 ÷ 2 = 2,5 et 20 ÷ 8 = 2,5.' },
      { text: 'Il faut vérifier {{a}} les colonnes pour dire oui, mais un seul quotient {{b}} suffit pour dire non.', blanks: { a: 'toutes', b: 'différent' }, distract: ['deux', 'pair', 'négatif'], ex: 'Ex. : 14 ÷ 2 = 7 et 24 ÷ 4 = 6, donc non.' }] },
    { t: 'cahier', title: 'Bilan : dans un tableau', lines: [
      '<strong>Titre :</strong> Reconnaître la proportionnalité dans un tableau.',
      'On calcule le [[quotient]] de la 2e ligne par la 1re pour chaque colonne.',
      'Si [[tous]] les quotients sont égaux, c’est proportionnel.',
      'Si deux quotients sont [[différents]], ce n’est pas proportionnel.',
      'Ex. : 14 ÷ 2 = 7 et 24 ÷ 4 = 6, [[7 ≠ 6]] : pas de proportionnalité.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quels tableaux sont proportionnels ?', c: ['2 → 6 et 5 → 15', '4 → 10 et 6 → 15', '2 → 7 et 4 → 9', '3 → 6, 5 → 10, 7 → 15'], a: [0, 1], e: 'Les quotients valent 3 puis 2,5. Ailleurs, ils ne sont pas tous égaux.' },
      { p: '2 h → 10 €, 4 h → 18 €, 6 h → 26 €. Pourquoi n’est-ce pas proportionnel ?', c: ['10 ÷ 2 = 5 mais 18 ÷ 4 = 4,5', 'On ajoute 8 € à chaque fois', 'Les nombres sont pairs', '26 n’est pas un multiple de 10'], a: 0, e: 'Les quotients 5 et 4,5 sont différents.' },
      { p: 'Pour prouver qu’un tableau de 4 colonnes EST proportionnel, combien de quotients vérifier ?', c: ['Les 4', '2 suffisent', '1 seul', '3'], a: 0, e: 'Il faut vérifier toutes les colonnes.' }] }
  ] },

  { id: 'p9', level: '5e', title: 'L’échelle numérique', goal: '1/500 : 1 cm → 500 cm', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras lire une échelle comme 1/500 ou 1 : 50 000 et calculer une distance réelle ou sur le plan.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien de centimètres y a-t-il dans 1 mètre ?', c: ['100 cm', '10 cm', '1 000 cm', '10 000 cm'], a: 0, e: '1 m = 100 cm.' },
      { p: 'Convertis 3 500 cm en mètres.', c: ['35 m', '350 m', '3,5 m', '35 000 m'], a: 0, e: 'On divise par 100 : 3 500 ÷ 100 = 35 m.' }] },
    { t: 'text', k: 'discover', title: 'Le mur de la cour', html: 'L’échelle 1/500 (ou 1 : 500) : 1 cm sur le plan représente 500 cm en réalité.<br>Un mur mesure 6 cm sur le plan.<br>① 6 × 500 = 3 000 cm.<br>② 3 000 cm = <strong>30 m</strong>.', bar: { m: 'draw', arrows: [['Plan', 'Réalité'], ['1 cm', '500 cm'], '× 6', ['6 cm', '3 000 cm']] } },
    { t: 'text', k: 'discover', title: 'Une carte au 1 : 50 000', html: '1 cm sur la carte représente 50 000 cm, soit <strong>0,5 km</strong>.<br>(1 km = 1 000 m = 100 000 cm)<br>Un trajet mesure 6 cm sur la carte :<br>① 6 × 50 000 = 300 000 cm.<br>② 300 000 ÷ 100 000 = <strong>3 km</strong>.' },
    { t: 'steps', title: 'Une allée du parc', intro: 'Plan au 1/2 000 : une allée mesure 80 m en réalité. Et sur le plan ?', steps: [
      'Je convertis en cm : 80 m = 8 000 cm.',
      'De la réalité au plan, je divise par 2 000 : 8 000 ÷ 2 000 = 4.',
      'L’allée mesure <strong>4 cm</strong> sur le plan.'] },
    { t: 'try', spec: { prop: 'numscale' }, stepQ: true, label: 'À toi : utilise l’échelle' },
    { t: 'text', k: 'proof', title: 'Le rapport', html: '<em>Propriété vérifiée sur un exemple (sens de l’échelle).</em><br>L’échelle est le quotient longueur sur le plan ÷ longueur réelle, dans la <strong>même unité</strong>.<br>Un mur de 20 m (2 000 cm) dessiné sur 4 cm : 4/2 000 = 1/500.' },
    { t: 'text', k: 'trap', html: 'Attention à l’unité !<br>Au 1/1 000, 1 cm représente 1 000 cm, soit 10 m, et NON 1 000 m.<br>Un segment de 5 cm représente donc 5 × 10 = 50 m.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'La longueur sur le plan et la longueur réelle sont exprimées dans la {{a}} unité.', blanks: { a: 'même' }, distract: ['plus grande', 'différente', 'double'], ex: 'Ex. : au 1/500, 1 cm représente 500 cm.' },
      { text: 'Pour la longueur réelle, on {{a}} par le dénominateur de l’échelle, puis on {{b}} l’unité.', blanks: { a: 'multiplie', b: 'convertit' }, distract: ['divise', 'soustrait', 'simplifie'], ex: 'Ex. : 6 × 500 = 3 000 cm = 30 m.' }] },
    { t: 'cahier', title: 'Bilan : l’échelle numérique', lines: [
      '<strong>Titre :</strong> L’échelle numérique.',
      'Elle compare le plan et la réalité dans la [[même unité]].',
      'Au 1/500, 1 cm sur le plan représente [[500 cm]].',
      'Plan → réalité : on [[multiplie]] par le dénominateur, puis on convertit.',
      'Réalité → plan : on convertit en cm, puis on [[divise]].',
      'Ex. : au 1/500, 6 cm → 3 000 cm = [[30 m]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Échelle 1/1 000 : qu’est-ce qui est juste ?', c: ['1 cm représente 10 m', '5 cm représentent 50 m', '1 mm représente 1 m', '1 cm représente 100 m'], a: [0, 1, 2], e: '1 cm vaut 1 000 cm = 10 m ; 1 mm vaut 1 m.' },
      { p: 'Au 1/1 000, un bâtiment mesure 4 cm sur le plan. Quelle est sa longueur réelle ?', c: ['40 m', '4 000 m', '400 m', '4 m'], a: 0, e: '4 × 1 000 = 4 000 cm, soit 40 m.' },
      { p: 'Un mur mesure 25 m. Quelle longueur sur un plan au 1/500 ?', c: ['5 cm', '50 cm', '0,5 cm', '12,5 cm'], a: 0, e: '25 m = 2 500 cm, puis 2 500 ÷ 500 = 5 cm.' }] }
  ] },

  { id: 'p10', level: '5e', title: 'La vitesse moyenne', goal: '360 km en 3 h : 120 km/h', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer une <strong>vitesse moyenne</strong> ou une distance, en gardant les bonnes unités.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'À 80 km/h (80 kilomètres par heure), quelle distance parcourt-on en 1 heure ?', c: ['80 km', '40 km', '160 km', '1 km'], a: 0, e: '80 km/h : 80 kilomètres en 1 heure.' },
      { p: 'Quelle fraction d’heure représentent 30 minutes ?', c: ['0,5 h', '0,3 h', '3 h', '0,25 h'], a: 0, e: '30 min, c’est la moitié d’une heure : 0,5 h.' }] },
    { t: 'text', k: 'discover', title: 'Un train', html: 'La <strong>vitesse moyenne</strong> d’un trajet est la vitesse constante qui ferait le même trajet dans le même temps.<br>Un train parcourt 360 km en 3 h.<br>① En 1 h : 360 ÷ 3 = 120 km.<br>② Sa vitesse moyenne est 120 km/h.', bar: { m: 'draw', arrows: [['3 h', '360 km'], '÷ 3', ['1 h', '120 km']] } },
    { t: 'steps', title: 'À vélo', intro: 'Une cycliste roule à 20 km/h pendant 2 h 30 min. Quelle distance parcourt-elle ?', steps: [
      'En 1 h, elle parcourt 20 km. Et 2 h 30 min = 2,5 h.',
      'Je multiplie la vitesse par la durée : 20 × 2,5 = 50.',
      'Elle parcourt <strong>50 km</strong>.'] },
    { t: 'try', spec: { prop: 'speed' }, label: 'À toi : vitesse ou distance' },
    { t: 'text', k: 'proof', title: 'Le coefficient', html: '<em>Propriété vérifiée sur un exemple.</em><br>À vitesse constante, la distance est proportionnelle à la durée : la vitesse est le coefficient.<br>Un bateau parcourt 75 km en 3 h : 75 ÷ 3 = 25 km/h.<br>En 5 h : 5 × 25 = 125 km.' },
    { t: 'text', k: 'trap', html: 'Convertis bien les minutes !<br>1 h 30 min ne s’écrit PAS 1,3 h : c’est 1,5 h.<br>À 80 km/h pendant 1 h 30 min, on parcourt 80 × 1,5 = 120 km (et non 104 km).' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'À vitesse constante, la distance est {{a}} à la {{b}} du trajet.', blanks: { a: 'proportionnelle', b: 'durée' }, distract: ['égale', 'longueur', 'masse'], ex: 'Ex. : à 80 km/h, 240 km en 3 h.' },
      { text: 'Pour une vitesse en km/h, on {{a}} la distance en km par la durée en {{b}}.', blanks: { a: 'divise', b: 'heures' }, distract: ['multiplie', 'secondes', 'minutes'], ex: 'Ex. : 360 ÷ 3 = 120 km/h.' }] },
    { t: 'cahier', title: 'Bilan : vitesse moyenne', lines: [
      '<strong>Titre :</strong> Vitesse moyenne.',
      'À vitesse constante, la distance est [[proportionnelle]] à la durée.',
      'Vitesse : on [[divise]] la distance par la durée.',
      'Distance : on [[multiplie]] la vitesse par la durée.',
      'Ex. : 360 km en 3 h : 360 ÷ 3 = [[120 km/h]].',
      'Piège : 1 h 30 min vaut [[1,5 h]] et non 1,3 h.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un scooter parcourt 90 km en 2 h. Quelle est sa vitesse moyenne ?', c: ['45 km/h', '180 km/h', '88 km/h', '92 km/h'], a: 0, e: '90 ÷ 2 = 45 km/h.' },
      { p: 'Un marcheur avance à 5 km/h pendant 3 h. Quelle distance parcourt-il ?', c: ['15 km', '8 km', '2 km', '20 km'], a: 0, e: '5 × 3 = 15 km.' },
      { p: 'À la vitesse constante de 60 km/h, qu’est-ce qui est juste ?', c: ['En 30 min : 30 km', 'En 1 h 30 : 90 km', 'En 15 min : 15 km', 'En 1 h 30 : 78 km'], a: [0, 1, 2], e: '1 h 30 = 1,5 h : 60 × 1,5 = 90 km, et non 60 × 1,3.' }] }
  ] },

  { id: 'p11', level: '5e', title: 'Proportionnalité et graphique', goal: 'Une droite par l’origine', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras reconnaître une proportionnalité sur un graphique et y <strong>lire</strong> une valeur.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quelles sont les coordonnées de l’origine O d’un repère ?', c: ['(0 ; 0)', '(1 ; 1)', '(0 ; 1)', '(1 ; 0)'], a: 0, e: 'L’origine est le point où les deux axes se coupent.' },
      { p: 'Le point A(3 ; 12) a pour abscisse :', c: ['3', '12', '15', '4'], a: 0, e: 'L’abscisse est le premier nombre (axe horizontal).' }] },
    { t: 'text', k: 'discover', title: 'Le prix selon la masse', html: 'On place (1 ; 3), (2 ; 6) et (4 ; 12).<br>Ils sont alignés avec l’origine : <strong>proportionnel</strong>.<br>Pour des objets qu’on compte, on garde seulement les points.', bar: { m: 'draw', graph: { xl: 'Masse (en kg)', yl: 'Prix (en €)', xmax: 5, xs: 1, ymax: 15, ys: 3, lines: [[[0, 0], [5, 15]]], pts: [[0, 0], [1, 3], [2, 6], [4, 12]] } } },
    { t: 'steps', title: 'Lire le graphique', intro: 'La droite passe par O et par le point (2 ; 5) : 2 kg pour 5 €. Combien coûtent 4 kg ?', bar: { m: 'draw', graph: { xl: 'Masse (en kg)', yl: 'Prix (en €)', xmax: 5, xs: 1, ymax: 15, ys: 5, lines: [[[0, 0], [5, 12.5]]], pts: [[2, 5]], guide: [4, 10] } }, steps: [
      'Je repère 4 sur l’axe horizontal (la masse).',
      'Je monte jusqu’à la droite, puis je vais vers l’axe des prix.',
      'Je lis 10 : 4 kg coûtent <strong>10 €</strong>.'] },
    { t: 'try', spec: { prop: 'graph', o: { way: 'read' } }, label: 'À toi : lis le graphique' },
    { t: 'try', spec: { prop: 'graph', o: { way: 'know' } }, label: 'À toi : proportionnel ?' },
    { t: 'text', k: 'proof', title: 'Pourquoi une droite', html: '<em>Propriété admise en 5e, vérifiée sur un exemple.</em><br>Si la 1re grandeur vaut 0, la 2e aussi (0 × k = 0) : on passe par l’origine.<br>Chaque fois qu’on avance de 1, on monte de la même hauteur k : les points forment une droite.' },
    { t: 'text', k: 'trap', html: 'Il faut les DEUX : une droite ET passer par l’origine.<br>À gauche, la droite part de 4 € (frais fixes). À droite, c’est une courbe. Aucun des deux n’est proportionnel.', bar: { m: 'draw', graphs: [{ xl: '', yl: '', xmax: 4, xs: 1, ymax: 16, ys: 4, lines: [[[0, 4], [4, 12]]], pts: [], cross: true }, { xl: '', yl: '', xmax: 4, xs: 1, ymax: 16, ys: 4, lines: [[[0, 0], [1, 1], [2, 4], [3, 9], [4, 16]]], pts: [], cross: true }] } },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Une proportionnalité se représente par une {{a}} qui passe par l’{{b}} du repère.', blanks: { a: 'droite', b: 'origine' }, distract: ['courbe', 'graduation', 'moitié'], ex: 'Ex. : (0 ; 0), (1 ; 3) et (4 ; 12).' },
      { text: 'Pour des objets comptés, les points doivent être {{a}} avec (0 ; 0).', blanks: { a: 'alignés' }, distract: ['courbés', 'verticaux', 'séparés'], ex: 'Ex. : 1 cahier 2 €, 2 cahiers 4 €.' }] },
    { t: 'cahier', title: 'Bilan : graphique', lines: [
      '<strong>Titre :</strong> Graphique et proportionnalité.',
      'Une proportionnalité se représente par une [[droite]] passant par l’[[origine]] O(0 ; 0).',
      'Pour des objets comptés, les points sont [[alignés]] avec l’origine.',
      'Réciproquement, une droite qui passe par l’origine représente une [[proportionnalité]].',
      'Piège : il faut les [[deux]] conditions.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Qu’est-ce qui représente une proportionnalité ?', c: ['Droite par (0 ; 0) et (2 ; 7)', 'Points (0 ; 0), (1 ; 3), (2 ; 6)', 'Droite par (0 ; 5) et (2 ; 9)', 'Courbe par (0 ; 0), (1 ; 1), (2 ; 4)'], a: [0, 1], e: 'Il faut des points alignés avec l’origine.' },
      { p: 'Une courbe passe par (0 ; 0), (1 ; 1), (2 ; 4) et (3 ; 9). Est-ce proportionnel ?', c: ['Non, les points ne sont pas alignés', 'Oui, elle passe par l’origine', 'Oui, les valeurs augmentent', 'Non, les nombres sont entiers'], a: 0, e: 'Les points ne forment pas une droite.' },
      { p: 'Une droite passe par l’origine et par (2 ; 7). Quelle est l’ordonnée du point d’abscisse 6 ?', c: ['21', '11', '14', '42'], a: 0, e: '6 = 3 × 2, donc 3 × 7 = 21.' }] }
  ] }
);
