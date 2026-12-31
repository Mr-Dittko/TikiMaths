/* ===== 2 · DATA COURS « Les pourcentages » : 12 leçons courtes et une fiche mémo, en pages. Aucune logique, aucun DOM. =====
   Contenu rédigé en brouillon : à relire avec Réglages > Relecture.
   Pages : text {k:'goal|discover|retain|trap', title?, html, bar?} · steps {title, intro?, steps[], bar?} · lesson {k} (manipulation du Carnet)
           try {spec, scaffold, label} (exercice jumeau, réponse tapée) · quiz {title, qs[]} (qs : {p, c[4], a, e} ou spec de question) */
CHAPTERS.pct.programme = 'Niveau de chaque leçon : 6e (définition, repères, trouver une part, retrouver le tout, proportion), 5e (augmenter et réduire), 4e (pourcentage d’une quantité, coefficient multiplicateur), 3e (prix de départ, enchaînement, taux d’évolution, brevet). Sources : BO cycle 3 (2025), cycle 4 (2026 et 2020), voir docs/references.';
CHAPTERS.pct.courseIntro = 'Un cours en <strong>12 leçons courtes</strong> et une fiche mémo, à faire dans l’ordre. Les leçons sont rangées selon ta classe : « Rappels », « Mon niveau » et « À venir ». Tu as manqué le cours ? Commence par les rappels. Tu connais déjà un sujet ? Touche « Je connais déjà » dans la leçon.';
CHAPTERS.pct.course = [
  { id: 'l1', level: '6e', title: 'Ce qu’est un pourcentage', goal: 'Dire ce que veut dire « 25 % »', pages: [
    { t: 'text', k: 'goal', html: 'À la fin de cette leçon, tu sauras dire ce que veut dire « 25 % » et dessiner la barre qui le représente.<br>Durée : environ 5 minutes.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Combien font 100 ÷ 4 ?', c: ['25', '20', '40', '4'], a: 0, e: '100 ÷ 4 = 25 : on partage 100 en 4 parts égales.' },
      { p: 'Quelle fraction représente « un quart » ?', c: ['1/4', '1/2', '4/1', '1/5'], a: 0, e: 'Un quart = 1 part sur 4 parts égales : 1/4.' }] },
    { t: 'text', k: 'discover', title: 'Pour cent', html: 'Le mot « pourcentage » vient de <strong>« pour cent »</strong>, c’est-à-dire <strong>pour 100</strong>.<br>Dire <strong>25 %</strong>, c’est dire <strong>25 pour 100</strong>, ou <strong>25/100</strong>.<br>Exemple : dans une classe de 20 élèves, 5 portent des lunettes. 5/20 = 25/100 : c’est <strong>25 %</strong> de la classe.' },
    { t: 'text', k: 'discover', title: 'Pour 100 grammes', html: 'Un yaourt contient <strong>12 %</strong> de sucre. Cela veut dire : <strong>12 g de sucre pour 100 g</strong> de yaourt.<br>① Dans 200 g, il y a 2 fois plus de sucre : 2 × 12 = <strong>24 g</strong>.<br>② Dans 50 g, il y en a 2 fois moins : 12 ÷ 2 = <strong>6 g</strong>.<br>La quantité change, mais c’est toujours 12 %.' },
    { t: 'try', spec: { coef: 'cent' }, stepQ: true, scaffold: 'none', label: 'À toi : pour 100 grammes' },
    { t: 'text', k: 'proof', title: 'Pourquoi 5/20 = 25 %', html: '<em>Propriété admise (vue sur les fractions) puis utilisée.</em><br>Deux fractions sont égales si on multiplie (ou divise) le <strong>numérateur</strong> <em>et</em> le <strong>dénominateur</strong> par le même nombre.<br>5/20 = ⟦5 × <strong>5</strong>|20 × <strong>5</strong>⟧ = <strong>25/100</strong>.<br>Donc 5 élèves sur 20, c’est bien 25 élèves sur 100, soit 25 %.' },
    { t: 'text', k: 'discover', title: 'Une barre pour voir', html: 'On représente le <strong>tout</strong> par une barre. La barre <strong>entière vaut 100 %</strong>.<br>Ici, la barre est partagée en 4 parts égales et 1 part est colorée : c’est <strong>25 %</strong> de la barre.', bar: { k: 'rep', p: 25 } },
    { t: 'text', k: 'trap', html: '<strong>« 25 % » ne veut pas dire « 25 ».</strong> Un pourcentage dépend toujours du tout.<br>25 % de 80 €, c’est 20 €.<br>25 % de 400 €, c’est 100 €.<br>C’est le même pourcentage, mais pas la même somme.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Dire 25 %, c’est dire 25 pour {{a}}, soit la fraction {{b}}.', blanks: { a: '100', b: '25/100' }, distract: ['10', '25/10', '100/25'], ex: 'Ex. : 5 élèves sur 20 = 25/100 = 25 % de la classe.' },
      { text: 'Sur un schéma en barre, la barre entière représente le {{a}} et vaut {{b}}.', blanks: { a: 'tout', b: '100 %' }, distract: ['prix', '10 %', '50 %'], ex: 'Ex. : 25 % de la barre, c’est une seule de ses 4 cases.' }] },
    { t: 'cahier', title: 'Bilan : ce qu’est un pourcentage', lines: [
      '<strong>Titre :</strong> Ce qu’est un pourcentage.',
      'Un pourcentage est une fraction sur [[100]].',
      'Ex. : 25 % = [[25]] pour 100 = [[25/100]].',
      'La barre entière représente le [[tout]] : elle vaut [[100 %]].',
      'Ex. : 12 % de sucre, c’est [[12 g]] de sucre pour 100 g.',
      'Piège : 25 % de 80 € et 25 % de 400 € ne sont pas la même [[somme]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '« 50 % » veut dire :', c: ['50 pour 100', '5 pour 100', '50 pour 10', '15 pour 100'], a: 0, e: '% se lit « pour cent » : 50 % = 50 pour 100 = 50/100.' },
      { p: 'Un biscuit contient 30 % de sucre. Combien de sucre dans 200 g de biscuits ?', c: ['60 g', '30 g', '15 g', '170 g'], a: 0, e: '30 g pour 100 g, donc 2 × 30 = 60 g pour 200 g.' },
      { p: 'Dans une boîte de 50 perles, 9 sont bleues. Quel pourcentage ?', c: ['18 %', '9 %', '41 %', '50 %'], a: 0, e: '9/50 = 18/100 = 18 %.' }] }
  ] },

  { id: 'l2', level: '6e', title: 'Les repères', goal: 'Partager 100 % en parts égales', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras partager la barre (100 %) en parts égales et connaître les repères à retenir : 50 %, 25 %, 20 %, 10 %.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '25 % veut dire :', c: ['25 pour 100', '25 sur 10', '2,5 pour 100', '52 pour 100'], a: 0, e: '25 % = 25 pour 100 = 25/100.' },
      { p: 'Que vaut la barre entière ?', c: ['100 %', '10 %', '50 %', '1 %'], a: 0, e: 'La barre entière, c’est le tout : 100 %.' }] },
    { t: 'text', k: 'discover', title: 'On partage 100 %', html: 'On partage la barre (100 %) en <strong>parts égales</strong>. Selon le nombre de parts, chaque part ne vaut pas la même chose :<table class="tbl"><tr><th>Nombre de parts</th><th>Chaque part vaut</th></tr><tr><td>2</td><td>50 %</td></tr><tr><td>4</td><td>25 %</td></tr><tr><td>5</td><td>20 %</td></tr><tr><td>10</td><td>10 %</td></tr><tr><td>100</td><td>1 %</td></tr></table>Exemple : 100 ÷ 4 = 25, donc 4 parts de 25 %.' },
    { t: 'lesson', k: 'rep', title: 'Je manipule', html: 'Touche les parts pour voir à quelle fraction correspond un pourcentage.' },
    { t: 'steps', title: '60 % : pas un repère', intro: 'Comment écrire <strong>60 %</strong> en fraction ?', bar: { k: 'rep', p: 60 }, steps: [
      'Je cherche un partage en parts égales : 100 % se partage en <strong>5 parts de 20 %</strong>.',
      '60 % = 20 % + 20 % + 20 % : il me faut <strong>3 parts</strong>.',
      'J’ai pris 3 parts sur 5 : <strong>60 % = 3/5</strong>.'] },
    { t: 'try', spec: { mk: 'rep' }, scaffold: 'none', label: 'À toi : fraction et pourcentage' },
    { t: 'text', k: 'proof', title: 'Pourquoi 25 % = 1/4 et 60 % = 3/5', html: '<em>On applique la propriété des fractions égales.</em><br>25 % = 25/100. On divise le numérateur et le dénominateur par <strong>25</strong> : 25/100 = ⟦25 ÷ 25|100 ÷ 25⟧ = <strong>1/4</strong>.<br>60 % = 60/100. On divise par <strong>20</strong> : 60/100 = ⟦60 ÷ 20|100 ÷ 20⟧ = <strong>3/5</strong>.<br>C’est exactement ce que montre la barre : 3 parts de 20 % sur 5 parts.' },
    { t: 'text', k: 'trap', html: 'Une barre coupée en <strong>4 parts</strong> : chaque part vaut <strong>25 %</strong>.<br>Ne confonds pas le <em>nombre de parts</em> (4) et la <em>valeur d’une part</em> (25 %).<br>25 %, c’est 1 part sur 4, ou 25 parts sur 100. Ce n’est <strong>pas</strong> 1 part sur 25.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Si on partage 100 % en 4 parts égales, chaque part vaut {{a}}, soit la fraction {{b}}.', blanks: { a: '25 %', b: '1/4' }, distract: ['4 %', '20 %', '1/25'], ex: 'Ex. : 100 ÷ 4 = 25 ; 50 % = 1/2 ; 25 % = 1/4 ; 20 % = 1/5 ; 10 % = 1/10.' },
      { text: 'Pour 60 %, je prends {{a}} parts de 20 % : la barre entière a {{b}} parts de 20 %.', blanks: { a: '3', b: '5' }, distract: ['60', '20', '100'], ex: 'Ex. : 60 % = 20 % + 20 % + 20 % : 3 parts sur 5, donc 3/5.' }] },
    { t: 'cahier', title: 'Bilan : les pourcentages repères', lines: [
      '<strong>Titre :</strong> Les pourcentages repères.',
      'On partage [[100 %]] en parts égales :',
      '50 % = [[1/2]] · 25 % = [[1/4]] · 20 % = [[1/5]] · 10 % = [[1/10]].',
      'Pour un autre pourcentage, on compte le nombre de parts de la barre : 60 % = [[3]] parts de 20 % sur [[5]] parts, donc [[3/5]].',
      'De même, 75 % = [[3]] parts de 25 % sur [[4]] parts, donc [[3/4]].',
      'Piège : 25 %, c’est 1 part sur [[4]], et non 1 part sur 25.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'On partage 100 % en 5 parts égales. Chaque part vaut :', c: ['20 %', '5 %', '25 %', '50 %'], a: 0, e: '100 ÷ 5 = 20 : chaque part vaut 20 %.' },
      { p: '75 % = 3 parts de 25 %. Quelle fraction ?', c: ['3/4', '3/5', '1/4', '3/10'], a: 0, e: '100 % = 4 parts de 25 %. On en prend 3 : 3/4.' },
      { p: '40 % = 2 parts de 20 %. Quelle fraction ?', c: ['2/5', '2/4', '1/5', '4/5'], a: 0, e: '100 % = 5 parts de 20 %. On en prend 2 : 2/5.' }] }
  ] },

  { id: 'l3', level: '6e', title: 'Trouver une part', goal: '25 % de 80 €', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>trouver une part</strong> : par exemple 25 % de 80 €.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'On partage 100 % en 4 parts égales. Une part vaut :', c: ['25 %', '4 %', '20 %', '40 %'], a: 0, e: '100 ÷ 4 = 25 : chaque part vaut 25 %.' },
      { p: '60 % = 3 parts de 20 % sur 5 parts. Quelle fraction ?', c: ['3/5', '5/3', '3/20', '2/5'], a: 0, e: '3 parts sur 5 : 3/5.' }] },
    { t: 'text', k: 'discover', title: 'Trouver une part', html: 'Exemple : <strong>25 % de 80 €</strong>.<br>① Je coupe : 25 % = 1 part sur 4.<br>② Valeur d’<strong>UNE</strong> part : 80 ÷ 4 = 20.<br>③ Je compte : 1 part, donc <strong>20 €</strong>.', bar: { k: 'part', p: 25, b: 80, op: 'of' } },
    { t: 'lesson', k: 'part', title: 'Je manipule', html: 'Trouve la part en touchant les cases.' },
    { t: 'steps', title: '60 % de 30 €', bar: { k: 'part', p: 60, b: 30, op: 'of' }, steps: [
      '60 % = 3 parts de 20 % : on partage le tout (30 €) en <strong>5 parts</strong>.',
      'Valeur d’UNE part : 30 ÷ 5 = <strong>6 €</strong>.',
      'On prend 3 parts : 3 × 6 = <strong>18 €</strong>.'] },
    { t: 'try', spec: { mk: 'part', op: 'of' }, stepQ: true, scaffold: 'half', label: 'À toi : trouve la part' },
    { t: 'text', k: 'discover', title: 'Sans découpage simple', html: 'Combien font <strong>7 % de 300</strong> ? On passe par <strong>1 %</strong>.<br>① 1 %, c’est 1 part sur 100 : 300 ÷ 100 = <strong>3</strong>.<br>② 7 %, c’est 7 de ces parts : 7 × 3 = <strong>21</strong>.<br>On a calculé 7/100 de 300.' },
    { t: 'try', spec: { coef: 'one' }, stepQ: true, scaffold: 'none', label: 'À toi : passe par 1 %' },
    { t: 'text', k: 'proof', title: 'Pourquoi la méthode de la barre est correcte', html: '<em>Propriété admise (prendre une fraction d’un nombre), vérifiée sur un exemple.</em><br><strong>25 % de 80</strong> : 25 % = 1/4, et « prendre 1 part sur 4 », c’est multiplier par 1/4.<br>1/4 × 80 = 80 ÷ 4 = <strong>20</strong> : c’est la valeur d’UNE part.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Étape 1 : je trouve la valeur d’UNE part en divisant le {{a}} par le {{b}}.', blanks: { a: 'tout', b: 'nombre de parts' }, distract: ['pourcentage', '100', 'parts prises'], ex: 'Ex. : 60 % de 30 € (3/5) → 1 part : 30 ÷ 5 = 6 €.' },
      { text: 'Étape 2 : je {{a}} une part par le nombre de parts {{b}}.', blanks: { a: 'multiplie', b: 'prises' }, distract: ['divise', 'ajoute', 'totales'], ex: 'Ex. : pour 60 %, on prend 3 parts : 3 × 6 = 18 €.' },
      { text: 'Pour calculer 1 % d’un nombre, je le divise par {{a}}.', blanks: { a: '100' }, distract: ['1', '10'], ex: 'Ex. : 1 % de 300 vaut 3, donc 7 % de 300 valent 7 × 3 = 21.' }] },
    { t: 'cahier', title: 'Bilan : trouver une part', lines: [
      '<strong>Titre :</strong> Trouver une part.',
      '① Valeur d’[[UNE part]] = [[tout]] ÷ nombre de parts.',
      '② On multiplie par le nombre de parts [[prises]].',
      'Ex. : 60 % de 30 € (3/5) → 30 ÷ [[5]] = [[6 €]], puis [[3]] × 6 = [[18 €]].',
      'Sans découpage simple, je passe par [[1 %]].',
      'Ex. : 7 % de 300 → 300 ÷ [[100]] = [[3]], puis 7 × 3 = [[21]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '75 % de 32 € ?', c: ['24 €', '8 €', '43 €', '16 €'], a: 0, e: '32 ÷ 4 = 8, puis 3 × 8 = 24.' },
      { p: '40 % de 45 km ?', c: ['18 km', '9 km', '27 km', '5 km'], a: 0, e: '45 ÷ 5 = 9, puis 2 × 9 = 18.' },
      { p: '6 % de 200 ?', c: ['12', '6', '120', '194'], a: 0, e: '200 ÷ 100 = 2, puis 6 × 2 = 12.' }] }
  ] },
  { id: 'l9', level: '6e', title: 'Retrouver le tout', goal: '25 % valent 30 €', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>retrouver le tout</strong> quand on connaît une part : 25 % valent 30 €.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '25 % d’un prix, c’est 1 part sur 4. Le prix entier, c’est :', c: ['4 parts', '1 part', '25 parts', '100 parts'], a: 0, e: 'Le tout, ce sont les 4 parts.' },
      { p: 'Une part vaut 30 €. Combien valent 4 parts ?', c: ['120 €', '34 €', '7,50 €', '90 €'], a: 0, e: '4 × 30 = 120.' }] },
    { t: 'text', k: 'discover', title: 'Retrouver le tout', html: 'Exemple : <strong>25 % valent 30 €.</strong> Combien vaut le tout ?<br>① 25 % = 1 part sur 4 : 1 part vaut 30 €.<br>② Le tout, ce sont les 4 parts : 4 × 30 = <strong>120 €</strong>.', bar: { k: 'whole', p: 25, part: 30 } },
    { t: 'lesson', k: 'whole', title: 'Je manipule', html: 'Retrouve le tout en touchant les cases.' },
    { t: 'steps', title: '60 % valent 24 €', bar: { k: 'whole', p: 60, part: 24 }, steps: [
      '60 % = 3 parts de 20 % : les <strong>3 parts</strong> valent 24 €.',
      'Valeur d’UNE part : 24 ÷ 3 = <strong>8 €</strong>.',
      'Le tout, ce sont 5 parts : 5 × 8 = <strong>40 €</strong>.'] },
    { t: 'try', spec: { mk: 'whole' }, stepQ: true, scaffold: 'none', label: 'À toi : retrouve le tout' },
    { t: 'text', k: 'trap', html: 'Avant de calculer, demande-toi : <strong>je connais le tout, ou seulement une part ?</strong> Si 20 % d’un prix valent 15 €, le prix entier est <em>plus grand</em> que 15 € : 20 % = 1 part sur 5, donc le prix entier est 5 × 15 = <strong>75 €</strong>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Étape 1 : je trouve la valeur d’UNE part en divisant la {{a}} par le {{b}}.', blanks: { a: 'valeur connue', b: 'nombre de parts connues' }, distract: ['tout', '100', 'nombre total de parts'], ex: 'Ex. : 75 % valent 60 € (3/4) → 1 part : 60 ÷ 3 = 20 €.' },
      { text: 'Étape 2 : je multiplie par le nombre {{a}} de parts pour obtenir le {{b}}.', blanks: { a: 'total', b: 'tout' }, distract: ['connu', 'pourcentage', 'reste'], ex: 'Ex. : 4 parts en tout → le tout = 4 × 20 = 80 €.' },
      { text: 'Avant de calculer, je vérifie si je connais le {{a}} ou seulement une {{b}}.', blanks: { a: 'tout', b: 'part' }, distract: ['taux', 'prix final', 'différence'], ex: 'Ex. : si 20 % valent 15 €, le prix entier est plus grand que 15 € (75 €).' }] },
    { t: 'cahier', title: 'Bilan : retrouver le tout', lines: [
      '<strong>Titre :</strong> Retrouver le tout.',
      '① Valeur d’[[UNE part]] = [[valeur connue]] ÷ nombre de parts connues.',
      '② Le tout = une part × nombre [[total]] de parts.',
      'Ex. : 75 % valent 60 € (3/4) → 60 ÷ [[3]] = [[20 €]], puis [[4]] × 20 = [[80 €]].',
      'Piège : vérifier si on connaît le [[tout]] ou une [[part]] (le tout est plus grand que la part).'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '10 % d’un trajet font 7 km. Quelle est la longueur du trajet ?', c: ['70 km', '17 km', '0,7 km', '63 km'], a: 0, e: '10 % = 1 part sur 10, donc 10 × 7 = 70 km.' },
      { p: '40 % d’une somme valent 18 €. Quelle est la somme entière ?', c: ['45 €', '90 €', '9 €', '58 €'], a: 0, e: '2 parts valent 18 €, 1 part vaut 9 €, et 5 × 9 = 45 €.' }] }
  ] },
  { id: 'l7', level: '6e', title: 'Exprimer une proportion en pourcentage', goal: '12 élèves sur 40, c’est quel pourcentage ?', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>exprimer une proportion</strong> (une partie sur un tout) sous forme de <strong>pourcentage</strong> : 12 élèves sur 40, c’est quel pourcentage ?' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quelle fraction est égale à 25 % ?', c: ['1/4', '1/2', '2/5', '1/5'], a: 0, e: '25 % = 25/100 = 1/4.' },
      { p: '1/5 est égal à :', c: ['20 %', '15 %', '5 %', '1,5 %'], a: 0, e: '1/5 = 20/100 = 20 %.' }] },
    { t: 'text', k: 'discover', title: 'Partie et tout', html: 'Dans une classe de <strong>40</strong> élèves, <strong>12</strong> sont gauchers. La <strong>proportion</strong> de gauchers est le rapport <strong>partie ÷ tout = 12/40</strong>.<br>Pour l’écrire en pourcentage, on cherche une fraction égale de dénominateur <strong>100</strong>.' },
    { t: 'steps', title: '12 élèves sur 40', steps: [
      'La partie est 12, le tout est 40 : la proportion est <strong>12/40</strong>.',
      'On simplifie par 4 : 12/40 = <strong>3/10</strong>.',
      'On cherche le dénominateur 100 (× 10 au numérateur et au dénominateur) : 3/10 = <strong>30/100</strong>, soit <strong>30 %</strong>.',
      'Autre méthode : 12 ÷ 40 = 0,3. Or 0,3 s’écrit aussi 0,30, soit 30 centièmes : 0,30 = 30/100 = <strong>30 %</strong>. (Ou : 0,3 × 100 = <strong>30</strong>, donc 30 %.)'] },
    { t: 'try', spec: { coef: 'prop' }, scaffold: 'none', label: 'À toi : exprime la proportion en %' },
    { t: 'text', k: 'proof', title: 'Pourquoi « partie ÷ tout × 100 »', html: '<em>Propriété démontrée.</em><br>On cherche le pourcentage p tel que partie/tout = p/100 (le tout est différent de 0).<br>On multiplie les deux membres de l’égalité (celui de gauche et celui de droite) par 100 : <strong>p = partie/tout × 100</strong>.<br>Exemple : p = 12/40 × 100 = 0,3 × 100 = <strong>30</strong>. C’est bien 30 %.' },
    { t: 'text', k: 'trap', html: '<strong>Le tout est au dénominateur.</strong> 12 élèves sur 40 : 12/40 = 30 %, et non 40/12. Contrôle : une partie plus petite que le tout donne un pourcentage <em>inférieur à 100 %</em>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'La proportion est le quotient de la {{a}} par le {{b}}.', blanks: { a: 'partie', b: 'tout' }, distract: ['100', 'pourcentage', 'reste'], ex: 'Ex. : 12 élèves sur 40 → proportion = 12/40.' },
      { text: 'Pour passer en pourcentage, on écrit une fraction sur {{a}}, ou on {{b}} la proportion par 100.', blanks: { a: '100', b: 'multiplie' }, distract: ['10', 'divise', 'additionne'], ex: 'Ex. : 12 ÷ 40 = 0,3 → 0,3 × 100 = 30 %.' }] },
    { t: 'cahier', title: 'Bilan : exprimer une proportion en pourcentage', lines: [
      '<strong>Titre :</strong> Exprimer une proportion en pourcentage.',
      'Proportion = [[partie]] ÷ [[tout]] (le tout est toujours [[au dénominateur]]).',
      'En pourcentage : fraction sur [[100]], ou partie ÷ tout [[× 100]].',
      'Ex. : 12 sur 40 → [[12/40]] = 0,3 → 0,3 × 100 = [[30 %]].',
      'Piège : si la partie est plus petite que le tout, le pourcentage est inférieur à [[100 %]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Dans un sac de 50 billes, 10 sont rouges. Quel pourcentage ?', c: ['20 %', '10 %', '5 %', '40 %'], a: 0, e: '10/50 = 20/100 = 20 %. 💡 De 50 à 100, on multiplie par 2 : 10 × 2 = 20.' },
      { p: 'Sur 20 élèves, 15 ont réussi le test. Quel pourcentage de réussite ?', c: ['75 %', '15 %', '85 %', '25 %'], a: 0, e: '15/20 = 75/100 = 75 %. 💡 De 20 à 100, on multiplie par 5 : 15 × 5 = 75.' },
      { p: '8 sur 10, c’est :', c: ['80 %', '8 %', '18 %', '10 %'], a: 0, e: '8/10 = 80/100 = 80 %. 💡 De 10 à 100, on multiplie par 10 : 8 × 10 = 80.' }] }
  ] },

  { id: 'l4', level: '5e', title: 'Augmenter et réduire', goal: 'Un prix après +25 % ou −25 %', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer un prix <strong>après une augmentation ou une réduction</strong> en pourcentage, avec la barre.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '20 % de 50 € ?', c: ['10 €', '20 €', '30 €', '25 €'], a: 0, e: '20 % = 1 part sur 5 : 50 ÷ 5 = 10.' },
      { p: '25 % de 40 € ?', c: ['10 €', '25 €', '4 €', '15 €'], a: 0, e: '25 % = 1 part sur 4 : 40 ÷ 4 = 10.' }] },
    { t: 'text', k: 'discover', title: 'Augmenter', html: 'Un article coûte 80 €. Son prix <strong>augmente de 25 %</strong>.<br>Le prix de départ est le tout : <strong>100 %</strong>. On <strong>ajoute</strong> 25 % : la nouvelle barre vaut 125 % du départ.<br>① 25 % de 80 = 20. ② 80 + 20 = <strong>100 €</strong>.', bar: { k: 'part', p: 25, b: 80, op: 'plus', anim: true } },
    { t: 'text', k: 'discover', title: 'Réduire', html: 'Même article à 80 €, mais en <strong>réduction de 25 %</strong> : on <strong>enlève</strong> 25 % du prix de départ.<br>① 25 % de 80 = 20. ② 80 − 20 = <strong>60 €</strong>.', bar: { k: 'part', p: 25, b: 80, op: 'minus', anim: true } },
    { t: 'try', spec: { mk: 'part', op: 'plus' }, scaffold: 'half', label: 'À toi : une augmentation' },
    { t: 'try', spec: { mk: 'part', op: 'minus' }, scaffold: 'none', label: 'À toi : une réduction' },
    { t: 'lesson', k: 'chain', title: 'Je manipule', html: 'Que se passe-t-il si on augmente de 20 % puis qu’on diminue de 20 % ? Découvre-le.' },
    { t: 'text', k: 'trap', title: 'Un contre-exemple', html: 'Affirmation : « +20 % puis −20 %, on retrouve le prix de départ ». <strong>Elle est fausse</strong>, et un seul <strong>contre-exemple</strong> suffit à le prouver : 100 € → 120 € → 120 − 24 = <strong>96 €</strong>, pas 100 €.<br>Le deuxième pourcentage se calcule sur la <em>nouvelle</em> barre, qui est plus grande.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Augmenter de 25 %, c’est calculer 25 % du prix de départ puis l’{{a}} au prix de {{b}}.', blanks: { a: 'ajouter', b: 'départ' }, distract: ['enlever', 'multiplier', 'fin'], ex: 'Ex. : 80 € avec +25 % → 25 % de 80 = 20, donc 80 + 20 = 100 €.' },
      { text: 'Réduire de 25 %, c’est calculer 25 % du prix de départ puis l’{{a}} au prix de {{b}}.', blanks: { a: 'enlever', b: 'départ' }, distract: ['ajouter', 'diviser', 'fin'], ex: 'Ex. : 80 € avec −25 % → 25 % de 80 = 20, donc 80 − 20 = 60 €.' },
      { text: 'Lors de deux variations, la 2e se calcule sur la {{a}} base : +20 % puis −20 % ne redonne {{b}} le prix de départ.', blanks: { a: 'nouvelle', b: 'pas' }, distract: ['même', 'toujours', 'première'], ex: 'Ex. : 100 € → (+20 %) 120 € → (−20 % de 120 = −24) 96 € ≠ 100 €.' }] },
    { t: 'cahier', title: 'Bilan : augmenter et réduire', lines: [
      '<strong>Titre :</strong> Augmenter et réduire.',
      'Augmenter de p % : on calcule p % du départ, puis on l’[[ajoute]].',
      'Réduire de p % : on calcule p % du départ, puis on l’[[enlève]].',
      'Ex. : 80 € avec +25 % → 80 + [[20]] = [[100 €]] ; avec −25 % → 80 − [[20]] = [[60 €]].',
      'Piège : +20 % puis −20 % ne revient [[pas]] au départ (100 € → 120 € → [[96 €]]), car la base change.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un prix de 60 € augmente de 50 %. Nouveau prix ?', c: ['90 €', '110 €', '30 €', '120 €'], a: 0, e: '50 % de 60 = 30, donc 60 + 30 = 90 €.' },
      { p: 'Un prix de 200 € baisse de 10 %. Nouveau prix ?', c: ['180 €', '190 €', '20 €', '210 €'], a: 0, e: '10 % de 200 = 20, donc 200 − 20 = 180 €.' },
      { p: 'On augmente un prix de 10 %, puis on le diminue de 10 %. Le prix final est :', c: ['plus petit que le prix de départ', 'égal au prix de départ', 'plus grand que le prix de départ', 'nul'], a: 0, e: 'Le 2e pourcentage se calcule sur un prix plus grand : on enlève plus qu’on a ajouté. Exemple : 100 → 110 → 99.' }] }
  ] },

  { id: 'l5', level: '4e', title: 'Prendre un pourcentage d’une quantité', goal: 'Prendre 15,5 % de 200', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>prendre un pourcentage d’une quantité</strong>, pour <em>n’importe quel</em> pourcentage (15,5 %, 7 %…).' },
    { t: 'text', k: 'discover', title: 'Pourquoi une autre méthode ?', html: 'La barre est parfaite quand le pourcentage se découpe joliment (50 %, 25 %, 20 %, 10 %). Mais pour <strong>15,5 %</strong> ou <strong>7 %</strong>, il n’y a pas de beau découpage.<br>Il nous faut une méthode valable <strong>dans tous les cas</strong>. Une calculatrice peut aider.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '25 % de 80 vaut :', c: ['20', '25', '32', '55'], a: 0, e: '80 ÷ 4 = 20.' },
      { p: 'Le pourcentage 25 % s’écrit en fraction :', c: ['25/100', '25/10', '100/25', '1/25'], a: 0, e: '25 % = 25 pour 100 = 25/100.' }] },
    { t: 'text', k: 'discover', title: 'On multiplie', html: 'Prendre 25 % de 80, c’est <strong>multiplier 80 par 25/100</strong>.<br>25/100 × 80 = 0,25 × 80 = <strong>20</strong><br>Prendre p % d’une quantité, c’est multiplier la quantité par <strong>p/100</strong>.<br>Pour une baisse de 20 %, il faut une étape de plus : c’est la leçon suivante.' },
    { t: 'steps', title: '15,5 % de 200', steps: [
      'Je multiplie 200 par 15,5/100 : <strong>15,5/100 × 200</strong>.',
      '15,5 ÷ 100 = <strong>0,155</strong>.',
      '0,155 × 200 = <strong>31</strong>.',
      '<strong>À la calculatrice</strong>, on tape tout à la suite : <strong>15,5 × 200 ÷ 100</strong> (la barre de fraction se tape ÷) ou <strong>15,5 ÷ 100 × 200</strong>.'] },
    { t: 'try', spec: { coef: 'of' }, scaffold: 'none', label: 'À toi : prendre un pourcentage' },
    { t: 'text', k: 'proof', title: 'Pourquoi p % de q = q % de p', html: '<em>Propriété démontrée pour tous les nombres p et q.</em><br>p % de q = p/100 × q = ⟦p × q|100⟧.<br>q % de p = q/100 × p = ⟦q × p|100⟧.<br>Comme p × q = q × p, les deux sont <strong>égaux</strong>. Exemple : 4 % de 50 = 0,04 × 50 = 2 et 50 % de 4 = 0,5 × 4 = 2.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour prendre un pourcentage d’une quantité, on {{a}} la quantité par le pourcentage écrit en fraction sur {{b}}.', blanks: { a: 'multiplie', b: '100' }, distract: ['divise', '10', '1000'], ex: 'Ex. : 15,5 % de 200 = 15,5/100 × 200 = 0,155 × 200 = 31.' },
      { text: 'À la calculatrice, la barre de fraction se tape {{a}}.', blanks: { a: '÷' }, distract: ['×', '+', '−'], ex: 'Ex. : 15,5 % de 200 → on tape 15,5 × 200 ÷ 100 = 31.' }] },
    { t: 'cahier', title: 'Bilan : prendre un pourcentage d’une quantité', lines: [
      '<strong>Titre :</strong> Prendre un pourcentage d’une quantité.',
      'Pour prendre p % d’une quantité, on [[multiplie]] cette quantité par [[p/100]].',
      'Ex. : 15,5 % de 200 = 15,5/100 × 200 = [[0,155]] × 200 = [[31]].',
      'À la calculatrice : 15,5 × 200 [[÷ 100]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: '15 % de 40 ?', c: ['6', '15', '25', '55'], a: 0, e: '15/100 × 40 = 0,15 × 40 = 6.' },
      { p: '3,5 % de 400 ?', c: ['14', '1,4', '140', '35'], a: 0, e: '3,5/100 × 400 = 0,035 × 400 = 14.' }] }
  ] },
  { id: 'l10', level: '4e', title: 'Le coefficient multiplicateur', goal: 'Augmenter ou réduire en un seul calcul', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>augmenter ou réduire</strong> une quantité avec <strong>un seul calcul</strong> : une multiplication par le <strong>coefficient multiplicateur</strong>.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: '15 % de 40 vaut :', c: ['6', '15', '25', '55'], a: 0, e: '15/100 × 40 = 0,15 × 40 = 6.' },
      { p: 'Un prix de 80 € augmente de 25 %. Nouveau prix ?', c: ['100 €', '105 €', '20 €', '60 €'], a: 0, e: '25 % de 80 = 20, donc 80 + 20 = 100 €.' }] },
    { t: 'text', k: 'discover', title: 'Le coefficient multiplicateur', html: '<strong>Augmenter de 15,5 %</strong> : on garde 100 % <em>et</em> on ajoute 15,5 %, soit 115,5 % du départ. 115,5/100 = <strong>1,155</strong> : on multiplie par 1,155.<br><strong>Réduire de 15,5 %</strong> : 100 % − 15,5 % = 84,5 %, on multiplie par <strong>0,845</strong>.<table class="tbl"><tr><th>Variation</th><th>On multiplie par</th></tr><tr><td>+ 20 %</td><td>1,2</td></tr><tr><td>− 20 %</td><td>0,8</td></tr><tr><td>+ 15,5 %</td><td>1,155</td></tr><tr><td>− 50 %</td><td>0,5</td></tr></table>' },
    { t: 'steps', title: '40 € augmentés de 15 %', steps: [
      'Augmenter de 15 % : coefficient <strong>1 + 15/100 = 1,15</strong>.',
      'Nouveau prix : 40 × 1,15 = <strong>46 €</strong>.'] },
    { t: 'try', spec: { coef: 'up' }, stepQ: true, scaffold: 'none', label: 'À toi : une augmentation' },
    { t: 'try', spec: { coef: 'down' }, stepQ: true, scaffold: 'none', label: 'À toi : une réduction' },
    { t: 'text', k: 'proof', title: 'Pourquoi un seul calcul suffit', html: '<em>Propriété démontrée (on met P en facteur).</em><br>Le prix de départ est P.<br>Hausse de 25 % : P + 25/100 × P = (1 + 0,25) × P = <strong>1,25 × P</strong>.<br>Baisse de 25 % : P − 25/100 × P = (1 − 0,25) × P = <strong>0,75 × P</strong>.<br>On fait de même avec tous les pourcentages.' },
    { t: 'text', k: 'trap', html: '<strong>1,155 et 15,5 % ne sont pas la même chose :</strong> 1,155 est le <em>coefficient</em> d’une augmentation de 15,5 %.<br>Réduire de 20 %, ce n’est pas multiplier par 0,2 : c’est multiplier par <strong>0,8</strong>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Augmenter de 15 %, c’est multiplier par {{a}} ; réduire de 15 %, c’est multiplier par {{b}}.', blanks: { a: '1,15', b: '0,85' }, distract: ['0,15', '1,5', '0,015'], ex: 'Ex. : 1 + 15/100 = 1,15 et 1 − 15/100 = 0,85.' },
      { text: 'Pour trouver le nouveau prix, je {{a}} le prix de départ par le {{b}}.', blanks: { a: 'multiplie', b: 'coefficient' }, distract: ['divise', 'taux'], ex: 'Ex. : 40 € avec +15 % → 40 × 1,15 = 46 €.' }] },
    { t: 'cahier', title: 'Bilan : le coefficient multiplicateur', lines: [
      '<strong>Titre :</strong> Le coefficient multiplicateur.',
      'Augmenter de t %, c’est multiplier par [[1 + t/100]].',
      'Réduire de t %, c’est multiplier par [[1 − t/100]].',
      'Ex. : 40 € avec +15 % → 40 × [[1,15]] = [[46 €]].',
      'Piège : pour une baisse de 20 %, on multiplie par [[0,8]], et non par 0,2.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Quel coefficient correspond à une augmentation de 8 % ?', c: ['1,08', '0,08', '0,92', '1,8'], a: 0, e: '1 + 8/100 = 1,08.' },
      { p: 'Quel coefficient correspond à une baisse de 30 % ?', c: ['0,7', '0,3', '1,3', '0,03'], a: 0, e: '1 − 30/100 = 0,7.' },
      { p: 'Un club de 60 adhérents perd 30 % d’adhérents. Combien en reste-t-il ?', c: ['42', '18', '78', '30'], a: 0, e: '60 × 0,7 = 42.' }] }
  ] },
  { id: 'l11', level: '3e', title: 'Retrouver le prix de départ', goal: 'Après +20 %, un prix vaut 60 € : départ ?', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras <strong>retrouver le prix de départ</strong> quand on connaît le prix après une augmentation ou une réduction.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel coefficient correspond à une augmentation de 20 % ?', c: ['1,2', '0,2', '0,8', '2'], a: 0, e: '1 + 20/100 = 1,2.' },
      { p: 'On a 5 × ? = 20. Pour trouver ?, on :', c: ['divise 20 par 5', 'multiplie 20 par 5', 'ajoute 5 à 20', 'retire 5 de 20'], a: 0, e: '20 ÷ 5 = 4 : on « défait » la multiplication par une division.' }] },
    { t: 'text', k: 'discover', title: 'Retrouver le prix de départ', html: 'Après une hausse de 20 %, un prix vaut <strong>60 €</strong>. Quel était le prix de départ ?<br>① Coefficient : <strong>1,2</strong>.<br>② Prix de départ × 1,2 = 60.<br>③ Donc prix de départ = 60 ÷ 1,2 = <strong>50 €</strong>. <em>On divise par le coefficient.</em>' },
    { t: 'steps', title: 'Après une baisse', intro: 'Après une baisse de 30 %, un village compte <strong>350 habitants</strong>. Combien en avait-il avant ?', steps: [
      'Baisse de 30 % : coefficient <strong>1 − 30/100 = 0,7</strong>.',
      'La population de départ, multipliée par 0,7, donne 350.',
      'On divise : 350 ÷ 0,7 = <strong>500 habitants</strong>.'] },
    { t: 'try', spec: { coef: 'back' }, stepQ: true, scaffold: 'none', label: 'À toi : après une hausse' },
    { t: 'try', spec: { coef: 'backdown' }, stepQ: true, scaffold: 'none', label: 'À toi : après une baisse' },
    { t: 'text', k: 'proof', title: 'Pourquoi on divise par le coefficient', html: '<em>Propriété démontrée.</em><br>Prix de départ × coefficient = prix final, avec un coefficient <strong>c ≠ 0</strong>.<br>On divise les deux membres de l’égalité par c : <strong>prix de départ = prix final ÷ c</strong>.<br>Exemple : D × 1,2 = 60, donc D = 60 ÷ 1,2 = 50.<br><em>Pour trouver le nombre manquant d’une multiplication à trous, on fait une division.</em>' },
    { t: 'text', k: 'trap', html: 'Pour annuler une hausse de 25 %, on <strong>divise</strong> par 1,25 : 100 ÷ 1,25 = <strong>80 €</strong>.<br>Erreur fréquente : faire une baisse de 25 %, c’est-à-dire multiplier par 0,75 : 100 × 0,75 = 75 € <em>(faux)</em>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour retrouver le prix de départ, je {{a}} le prix final par le {{b}}.', blanks: { a: 'divise', b: 'coefficient' }, distract: ['multiplie', 'taux', 'retire'], ex: 'Ex. : après +20 %, prix = 60 € → prix de départ = 60 ÷ 1,2 = 50 €.' },
      { text: 'Pour annuler une hausse de 15 %, je divise par {{a}} ; je ne multiplie pas par {{b}}.', blanks: { a: '1,15', b: '0,85' }, distract: ['0,15', '1,5'], ex: 'Ex. : après +25 %, prix = 100 € → 100 ÷ 1,25 = 80 €. Multiplier par 0,75 donnerait 75 € (faux).' }] },
    { t: 'cahier', title: 'Bilan : retrouver le prix de départ', lines: [
      '<strong>Titre :</strong> Retrouver le prix de départ.',
      'Prix de départ × [[coefficient]] = prix final, donc prix de départ = prix final [[÷]] coefficient (coefficient ≠ 0).',
      'Ex. : après +20 %, prix = 60 € → prix de départ = 60 ÷ [[1,2]] = [[50 €]].',
      'Ex. : après −30 %, population = 350 → départ = 350 ÷ [[0,7]] = [[500]].',
      'Piège : pour annuler +25 %, on [[divise]] par 1,25 : 100 ÷ 1,25 = [[80 €]]. Multiplier par 0,75 donne 75 € : c’est faux.'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Après une hausse de 10 %, un abonnement coûte 33 €. Quel était son prix de départ ?', c: ['30 €', '29,70 €', '36,30 €', '23 €'], a: 0, e: '33 ÷ 1,1 = 30.' },
      { p: 'Après une baisse de 20 %, un vélo coûte 240 €. Quel était son prix de départ ?', c: ['300 €', '288 €', '192 €', '260 €'], a: 0, e: '240 ÷ 0,8 = 300.' }] }
  ] },
  { id: 'l12', level: '3e', title: 'Enchaîner deux variations', goal: 'Le résultat de deux hausses ou baisses', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer le résultat de <strong>deux variations qui se suivent</strong> : hausse ou baisse, et de quel pourcentage en tout.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel coefficient correspond à une augmentation de 20 % ?', c: ['1,2', '0,2', '0,8', '2'], a: 0, e: '1 + 20/100 = 1,2.' },
      { p: 'Quel coefficient correspond à une baisse de 20 % ?', c: ['0,8', '0,2', '1,2', '0,98'], a: 0, e: '1 − 20/100 = 0,8.' }] },
    { t: 'text', k: 'discover', title: 'Enchaîner deux variations', html: '+20 % puis −20 % : ce n’est <strong>pas</strong> 0 %.<br>① Hausse de 20 % : coefficient <strong>1,2</strong>.<br>② Baisse de 20 % : coefficient <strong>0,8</strong>.<br>③ On multiplie les coefficients : 1,2 × 0,8 = <strong>0,96</strong>, soit <strong>−4 %</strong> en tout.' },
    { t: 'steps', title: 'Deux baisses de suite', intro: 'Une récolte baisse de 20 %, puis encore de 10 %. Quelle est la baisse en tout ?', steps: [
      'Les coefficients sont <strong>0,8</strong> et <strong>0,9</strong>.',
      'On les multiplie : 0,8 × 0,9 = <strong>0,72</strong>.',
      '0,72 est inférieur à 1 : c’est une baisse.',
      '1 − 0,72 = 0,28 : la baisse est de <strong>28 %</strong>, et non de 30 %.'] },
    { t: 'try', spec: { coef: 'chain' }, stepQ: true, scaffold: 'none', label: 'À toi : le coefficient' },
    { t: 'try', spec: { coef: 'chaintaux' }, stepQ: true, scaffold: 'none', label: 'À toi : le pourcentage en tout' },
    { t: 'text', k: 'proof', title: 'Pourquoi on multiplie les coefficients', html: '<em>Propriété démontrée.</em><br>Un prix P devient P × 1,2, puis (P × 1,2) × 0,8.<br>On peut regrouper les facteurs : P × (1,2 × 0,8) = P × 0,96.<br>Comme 0,96 = 1 − 0,04, le prix a baissé de <strong>4 %</strong> en tout.' },
    { t: 'text', k: 'trap', html: '<strong>Les pourcentages ne s’additionnent pas</strong> : ce sont les coefficients qu’on multiplie.<br>100 € avec +20 % : 120 €. Puis −20 % de 120 € : 24 €, soit 96 €. On ne retrouve pas 100 €.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour enchaîner deux variations, on {{a}} les {{b}}.', blanks: { a: 'multiplie', b: 'coefficients' }, distract: ['additionne', 'taux', 'pourcentages'], ex: 'Ex. : +20 % puis −20 % → 1,2 × 0,8 = 0,96.' },
      { text: 'Un coefficient de 0,96 correspond à une {{a}} de {{b}} %.', blanks: { a: 'baisse', b: '4' }, distract: ['hausse', '96'], ex: 'Ex. : 1 − 0,96 = 0,04 : en tout, −4 %.' }] },
    { t: 'cahier', title: 'Bilan : enchaîner deux variations', lines: [
      '<strong>Titre :</strong> Enchaîner deux variations.',
      'On [[multiplie]] les [[coefficients]] (les pourcentages ne s’additionnent pas).',
      'Ex. : +20 % puis −20 % → 1,2 × 0,8 = [[0,96]], soit [[−4 %]] en tout.',
      'Ex. : −20 % puis −10 % → 0,8 × 0,9 = [[0,72]], soit [[−28 %]] en tout.',
      'Coefficient supérieur à 1 : [[hausse]]. Coefficient inférieur à 1 : [[baisse]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Une hausse de 10 % puis une baisse de 10 % : par quel nombre multiplie-t-on en tout ?', c: ['0,99', '1', '0,9', '1,1'], a: 0, e: '1,1 × 0,9 = 0,99 : −1 % en tout.' },
      { p: 'Une population augmente de 10 %, puis encore de 10 %. Quelle est la hausse en tout ?', c: ['21 %', '20 %', '11 %', '100 %'], a: 0, e: '1,1 × 1,1 = 1,21, soit une hausse de 21 %.' }] }
  ] },
  { id: 'l8', level: '3e', title: 'Retrouver un taux d’évolution', goal: 'De 80 € à 100 €, c’est +25 %', pages: [
    { t: 'text', k: 'goal', html: 'Tu sauras calculer <strong>de combien de pour cent</strong> une quantité a augmenté ou baissé, à partir de la valeur de départ et de la valeur d’arrivée.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Quel coefficient correspond à une augmentation de 25 % ?', c: ['1,25', '0,25', '0,75', '2,5'], a: 0, e: '1 + 25/100 = 1,25.' },
      { p: 'Un prix de 80 € augmente de 25 %. Nouveau prix ?', c: ['100 €', '105 €', '20 €', '60 €'], a: 0, e: '80 × 1,25 = 100 €.' }] },
    { t: 'text', k: 'discover', title: 'Le problème à l’envers', html: 'Un article passe de <strong>80 €</strong> à <strong>100 €</strong>. De combien de pour cent a-t-il augmenté ?<br>① Variation : 100 − 80 = <strong>20 €</strong>.<br>② On compare au <strong>prix de départ</strong> : 20/80 = 0,25.<br>③ 0,25 = 25/100 : <strong>+25 %</strong>.' },
    { t: 'steps', title: 'Une baisse : de 50 € à 40 €', steps: [
      'Variation : 40 − 50 = <strong>−10 €</strong> (le prix a baissé).',
      'On compare au prix de départ : −10/50 = <strong>−0,2</strong>.',
      '−0,2 = −20/100 : c’est une <strong>baisse de 20 %</strong>.'] },
    { t: 'try', spec: { coef: 'evolup' }, stepQ: true, scaffold: 'none', label: 'À toi : une hausse' },
    { t: 'try', spec: { coef: 'evoldown' }, stepQ: true, scaffold: 'none', label: 'À toi : une baisse' },
    { t: 'text', k: 'discover', title: 'Avec le coefficient', html: 'Autre méthode : le <strong>coefficient</strong> est <strong>arrivée ÷ départ</strong>.<br>De 80 à 100 : 100 ÷ 80 = 1,25 = 1 + 0,25, donc <strong>+25 %</strong>.<br>De 50 à 40 : 40 ÷ 50 = 0,8 = 1 − 0,2, donc <strong>−20 %</strong>.' },
    { t: 'quiz', title: 'À toi : avec le coefficient', qs: [
      { p: 'De 50 € à 60 €. Coefficient : 60 ÷ 50 = 1,2. Quel est le taux d’évolution ?', c: ['+20 %', '+12 %', '−20 %', '+120 %'], a: 0, e: '1,2 = 1 + 0,2, donc une hausse de 20 %.' },
      { p: 'De 200 € à 150 €. Coefficient : 150 ÷ 200 = 0,75. Quel est le taux d’évolution ?', c: ['−25 %', '−75 %', '+25 %', '−15 %'], a: 0, e: '0,75 = 1 − 0,25, donc une baisse de 25 %.' }] },
    { t: 'text', k: 'proof', title: 'Pourquoi (arrivée − départ) ÷ départ', html: '<em>Propriété démontrée.</em><br>Soit D le départ, A l’arrivée et t le taux (en écriture décimale). On a A = D × (1 + t).<br>On divise par D (D ≠ 0) : A/D = 1 + t, donc <strong>t = A/D − 1 = ⟦A − D|D⟧</strong>.<br>Exemple : ⟦100 − 80|80⟧ = 0,25 = 25 %.' },
    { t: 'text', k: 'trap', title: 'Un contre-exemple', html: 'Affirmation : « si une hausse de 25 % fait passer de 80 à 100, une baisse de 25 % ramène de 100 à 80 ». <strong>Elle est fausse</strong> : 25 % de 100 = 25, donc 100 − 25 = <strong>75</strong>, pas 80.<br>On divise toujours par la valeur de <strong>départ</strong> : de 100 à 80, c’est −20/100 = <strong>−20 %</strong>.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Le taux d’évolution se calcule avec la formule : (arrivée − départ) ÷ {{a}}.', blanks: { a: 'départ' }, distract: ['arrivée', '100', 'variation'], ex: 'Ex. : de 80 € à 100 € → (100 − 80) ÷ 80 = 20/80 = 0,25 = +25 %.' },
      { text: 'Un taux positif indique une {{a}} ; un taux négatif indique une {{b}}.', blanks: { a: 'augmentation', b: 'diminution' }, distract: ['proportion', 'division', 'erreur'], ex: 'Ex. : de 50 € à 40 € → (40 − 50) ÷ 50 = −0,2 = −20 % (baisse de 20 %).' },
      { text: 'Autre méthode : coefficient = {{a}} ÷ {{b}}, puis taux = coefficient − 1.', blanks: { a: 'arrivée', b: 'départ' }, distract: ['variation', '100', 'taux'], ex: 'Ex. : de 80 € à 100 € → 100 ÷ 80 = 1,25 → 1,25 − 1 = +0,25 (+25 %).' }] },
    { t: 'cahier', title: 'Bilan : retrouver un taux d’évolution', lines: [
      '<strong>Titre :</strong> Retrouver un taux d’évolution.',
      'Taux = (arrivée − départ) ÷ [[départ]] (positif = [[hausse]], négatif = [[baisse]]).',
      'Ou : coefficient = [[arrivée ÷ départ]], puis taux = [[coefficient − 1]].',
      'Ex. : de 80 € à 100 € → (100 − 80) ÷ [[80]] = [[0,25]] = [[+25 %]].',
      'Ex. : de 50 € à 40 € → (40 − 50) ÷ [[50]] = [[−0,2]] = [[−20 %]].',
      'Piège : on divise toujours par le [[départ]] (de 100 à 80 : −20 ÷ [[100]] = −20 %, pas −25 %).'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un village passe de 400 à 460 habitants. Quel est le taux d’évolution ?', c: ['+15 %', '+60 %', '+13 %', '−15 %'], a: 0, e: '⟦460 − 400|400⟧ = 0,15 = +15 %.' },
      { p: 'Un stock passe de 60 à 42. Quel est le taux d’évolution ?', c: ['−30 %', '−18 %', '+30 %', '−70 %'], a: 0, e: '⟦42 − 60|60⟧ = −0,3 = −30 %.' },
      { p: 'Le coefficient d’une évolution est 1,15. Le taux d’évolution est :', c: ['+15 %', '+1,15 %', '+115 %', '−15 %'], a: 0, e: '1,15 = 1 + 0,15, donc +15 %.' }] }
  ] },

  // Énoncés de vrais sujets (sources : docs/contenu/pourcentages_brevet.md). `serie` : les séries tirent le même type de problème avec d’autres nombres.
  { id: 'l13', level: '3e', title: 'Problèmes de brevet', goal: 'De vrais sujets', dense: true, pages: [
    { t: 'text', k: 'goal', html: 'Voici des problèmes de <strong>vrais sujets de brevet</strong>. Tu connais déjà tous les outils !<br>Tu sauras reconnaître la question posée et choisir le bon calcul.' },
    { t: 'quiz', title: 'Rappel', qs: [
      { p: 'Un article coûte 80 €. Son prix baisse de 10 %. Quel calcul donne le prix final ?<br><em>(Brevet, Centres étrangers, juin 2026)</em>', c: ['80 − 10/100 × 80', '80 − 10', '80 − 10/100', '(80 − 10/100) × 80'], a: 0, e: 'On retire 10 % de 80 € : 80 − 8 = 72 €.' },
      { p: 'Une augmentation de 9 % correspond à une multiplication par :<br><em>(D’après Brevet, Polynésie, sept. 2023)</em>', c: ['1,09', '1,9', '9/100', '0,91'], a: 0, e: '1 + 9/100 = 1,09.' }] },
    { t: 'text', k: 'discover', title: 'Ma méthode', html: 'Je cherche ce que demande l’énoncé :<br>① <strong>une partie</strong> : je multiplie le tout par p/100 ;<br>② <strong>un pourcentage</strong> : je divise la partie par le tout ;<br>③ <strong>la valeur d’arrivée</strong> : je multiplie par le coefficient ;<br>④ <strong>la valeur de départ</strong> : je divise par le coefficient.' },
    { t: 'text', k: 'discover', title: 'Lis l’énoncé', html: 'On teste une intelligence artificielle (IA) sur 28 000 images d’objets du quotidien et 8 000 images de véhicules.<br>a. Elle reconnaît 90 % des objets du quotidien. Combien d’images cela fait-il ?<br>b. Elle reconnaît 5 600 images de véhicules. Quel est son pourcentage de réussite ?<br><em>(D’après Brevet, Amérique du Nord, juin 2026)</em>' },
    { t: 'steps', title: 'L’IA et les images', intro: '28 000 objets, dont 90 % reconnus. 8 000 véhicules, dont 5 600 reconnus.', steps: [
      'a. On cherche une partie. On multiplie : 90/100 × 28 000 = <strong>25 200 images</strong>.',
      'b. On cherche un pourcentage. On divise la partie par le tout : 5 600 ÷ 8 000 = 0,7.',
      '0,7 = 70/100 : le pourcentage de réussite est <strong>70 %</strong>.'] },
    { t: 'try', spec: { coef: 'fish', o: { exam: true } }, serie: { coef: 'fish' }, stepQ: true, scaffold: 'none', label: 'À toi : la remise' },
    { t: 'try', spec: { coef: 'town', o: { exam: true } }, serie: { coef: 'town' }, stepQ: true, scaffold: 'none', label: 'À toi : la ville' },
    { t: 'try', spec: { coef: 'wild', o: { exam: true } }, serie: { coef: 'wild' }, stepQ: true, scaffold: 'none', label: 'À toi : les guépards' },
    { t: 'text', k: 'trap', title: 'La bonne valeur de départ', html: 'Le pourcentage d’évolution se calcule sur la valeur de <strong>départ</strong>.<br>De 1 200 à 170 guépards, on divise la baisse par 1 200, et non par 170.<br><strong>Vérifie toujours à la fin.</strong> Pour la ville : 18 475 × 1,12 = 20 692. C’est juste.' },
    { t: 'cloze', title: 'Je prépare mon bilan', parts: [
      { text: 'Pour trouver un pourcentage, je divise la {{a}} par le {{b}}.', blanks: { a: 'partie', b: 'tout' }, distract: ['reste', 'coefficient'], ex: 'Ex. : 5 600 images sur 8 000 : 5 600 ÷ 8 000 = 0,7, soit 70 %.' },
      { text: 'Pour retrouver la valeur de départ, je {{a}} la valeur d’arrivée par le {{b}}.', blanks: { a: 'divise', b: 'coefficient' }, distract: ['multiplie', 'pourcentage'], ex: 'Ex. : après +12 %, il y a 20 692 habitants : 20 692 ÷ 1,12 = 18 475.' },
      { text: 'Pour un pourcentage de baisse, je divise la baisse par la valeur de {{a}}.', blanks: { a: 'départ' }, distract: ['arrivée', '100'], ex: 'Ex. : de 1 200 à 170 : 1 030 ÷ 1 200 ≈ 0,86, soit environ 86 %.' }] },
    { t: 'cahier', title: 'Bilan : problèmes de brevet', lines: [
      '<strong>Titre :</strong> Problèmes de brevet avec des pourcentages.',
      '① Une partie : je [[multiplie]] le tout par p/100.',
      '② Un pourcentage : je divise la [[partie]] par le [[tout]].',
      '③ La valeur d’arrivée : je [[multiplie]] par le coefficient.',
      '④ La valeur de départ : je [[divise]] par le coefficient.',
      'Ex. : après +12 %, 20 692 habitants → 20 692 ÷ [[1,12]] = [[18 475]].'] },
    { t: 'quiz', title: 'Je vérifie', qs: [
      { p: 'Un article coûte 25 €. Quel est son prix après une augmentation de 14 % ?<br><em>(Brevet, Amérique du Nord, juin 2025)</em>', c: ['28,50 €', '39 €', '3,50 €', '21,50 €'], a: 0, e: '25 × 1,14 = 28,50 €.' },
      { p: 'À Paris, la température moyenne était de 10,73 °C en 1924 et de 13,50 °C en 2024. La hausse dépasse-t-elle 25 % ?<br><em>(D’après Brevet, Polynésie, sept. 2026)</em>', c: ['Oui : environ 25,8 %', 'Non : environ 20,5 %', 'Non : 2,77 %', 'Oui : 27,7 %'], a: 0, e: '13,50 − 10,73 = 2,77, puis 2,77 ÷ 10,73 ≈ 0,258, soit environ 25,8 %.' }] }
  ] },

  { id: 'l6', title: 'Bilan et fiche mémo', goal: 'Tout en une page', pages: [
    { t: 'text', k: 'retain', title: 'Ce que tu sais faire', parts: [{ lid: 'l1', html: '• Dire ce que veut dire « 25 % » (25 pour 100).' }, { lid: 'l2', html: '• Partager la barre (100 %) en parts égales et utiliser les repères.' }, { lid: 'l3', html: '• Trouver une part.' }, { lid: 'l9', html: '• Retrouver le tout.' }, { lid: 'l4', html: '• Calculer après une augmentation ou une réduction.' }, { lid: 'l7', html: '• Exprimer une proportion en pourcentage (12 sur 40 = 30 %).' }, { lid: 'l5', html: '• Prendre un pourcentage d’une quantité, même 15,5 %.' }, { lid: 'l10', html: '• Utiliser le coefficient multiplicateur.' }, { lid: 'l11', html: '• Retrouver un prix de départ en divisant par le coefficient.' }, { lid: 'l12', html: '• Enchaîner deux variations en multipliant les coefficients.' }, { lid: 'l8', html: '• Retrouver un taux d’évolution : (arrivée − départ) ÷ départ.' }, { lid: 'l13', html: '• Résoudre des problèmes de brevet.' }] },
    { t: 'text', k: 'proof', title: 'Les deux méthodes sont d’accord', html: '<em>Vérification sur un exemple : ce n’est pas une preuve générale (voir les démonstrations des leçons « Trouver une part » et « Prendre un pourcentage d’une quantité »).</em><br>Avec la barre : 25 % de 80 → 80 ÷ 4 = 20.<br>Avec le calcul : 25 % de 80 = 25/100 × 80 = 0,25 × 80 = 20.<br>C’est le même résultat, car 25/100 = 1/4 et × 1/4 = ÷ 4. La barre aide à <strong>comprendre</strong>, le calcul est valable <strong>pour tous les pourcentages</strong>.' },
    { t: 'text', k: 'retain', title: 'Fiche mémo — Les pourcentages', parts: [{ lid: 'l1', html: 'Sens : 25 % = <strong>25/100</strong> ; la barre entière vaut <strong>100 %</strong>.' }, { lid: 'l2', html: 'Repères : 50 % = 1/2 · 25 % = 1/4 · 20 % = 1/5 · 10 % = 1/10.' }, { lid: 'l3', html: 'Part / Tout : toujours passer par <strong>UNE part</strong> (diviser, puis multiplier).' }, { lid: 'l7', html: 'Proportion : partie ÷ tout puis × 100 (le tout est au dénominateur).' }, { lid: 'l4', html: 'Hausse / Baisse : j’ajoute ou j’enlève le % du <strong>départ</strong> (la base change après chaque variation).' }, { lid: 'l5', html: 'Pourcentage d’une quantité : p % de N = p/100 × N.' }, { lid: 'l10', html: 'Coefficient : 1 + t/100 pour une hausse de t %, 1 − t/100 pour une baisse.' }, { lid: 'l11', html: 'Prix de départ : prix final ÷ coefficient.' }, { lid: 'l12', html: 'Deux variations : on multiplie les deux coefficients.' }, { lid: 'l8', html: 'Taux : (arrivée − départ) ÷ départ (ou arrivée ÷ départ − 1).' }, { lid: 'l13', html: 'Brevet : je cherche si on demande une partie, un pourcentage, l’arrivée ou le départ.' }] },
    { t: 'text', k: 'discover', title: 'Et maintenant ?', html: 'Pour t’entraîner : <strong>S’entraîner</strong> (séries et jeux), puis l’<strong>Évaluation</strong> du chapitre.' }
  ] }
];

// Pages « bilan » : le texte complet (relecture) est la somme des morceaux ; l'écran n'affiche que les leçons terminées
for (const L of CHAPTERS.pct.course) for (const pg of L.pages) if (pg.parts) pg.html = pg.parts.map(x => x.html).join('<br>');
