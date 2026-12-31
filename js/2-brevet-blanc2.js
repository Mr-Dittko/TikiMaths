/* ===== 2 · DATA « BREVET BLANC », sujet 2 (même format que 2-brevet-blanc.js). Aucun DOM. ===== */
BREVET_BLANC.push((() => {
  const { S, U, C, T, k } = BlancKit, n = '<br>';
  const kite = { m: 'draw', geo: { W: 300, H: 200, alt: 'Les droites (BE) et (TM) se coupent en A. ABM est rectangle en A. AT = 2,2 m, TM = 7,7 m, AE = 1,92 m, MB = 7,3 m.', els: [
    { c: 'gs', d: 'M107 110V18L250 110z' }, { c: 'gs gn', d: 'M107 110H50L107 158z' }, { c: 'gk', d: 'M50 110L107 18M107 158L250 110' }, k('M107 101h9v9'), k('M50 182H250M50 178v8M250 178v8'),
    T('2,2 m', 84, 104), T('1,92 m', 112, 129, 'start'), T('7,3 m', 185, 58, 'start'), T('7,7 m', 150, 198), T('A', 98, 126), T('B', 107, 13), T('T', 39, 115), T('M', 262, 115), T('E', 107, 174)] } };
  const medal = { m: 'draw', geo: { W: 300, H: 100, alt: 'Cylindre plat. Diamètre : 8,5 cm. Hauteur : 0,92 cm.', els: [
    { c: 'gs', d: 'M30 32V50A90 22 0 0 0 210 50V32A90 22 0 0 0 30 32z' }, { c: 'gs', d: 'M30 32A90 22 0 0 0 210 32A90 22 0 0 0 30 32z' }, k('M222 32V50M218 32h8M218 50h8'), k('M30 80H210M30 76v8M210 76v8'), T('0,92 cm', 230, 46, 'start'), T('8,5 cm', 120, 97)] } };
  const Y = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024], V = ['13,47', '12,87', '13,39', '13,91', '13,66', '14,28', '12,86', '14,30', '14,27', '13,50'], years = `<table class="thtab pbmed"><tr>${'<th scope="col">Année</th><th scope="col">°C</th>'.repeat(2)}</tr>${[0, 1, 2, 3, 4].map(i => `<tr>${[i, i + 5].map(j => `<th scope="row">${Y[j]}</th><td>${V[j]}</td>`).join('')}</tr>`).join('')}</table>`;
  const scr = ProbaKit.scr([['var', 'demander une année et attendre'], ['var', 'mettre Écart à [réponse − 2024]'], ['var', 'mettre Température à [13,5 + 0,025 × Écart]'], ['var', 'dire Température']]);
  const prog = 'Programme : d’un côté, ajouter 7. De l’autre, soustraire 7. Multiplier les deux résultats. Ajouter 49.';
  return BlancKit.make({ id: 'b2', exos: [
    { id: 'cerfvolant', icon: '🪁', title: 'Le cerf-volant', src: 'Antilles-Guyane, juin 2026', fig: kite,
      text: 'La figure n’est pas en vraie grandeur.<br>Les droites (BE) et (TM) se coupent en A. Le triangle ABM est rectangle en A.<br>AT = 2,2 m, TM = 7,7 m, AE = 1,92 m et MB = 7,3 m.',
      qs: [
        { q: 'Combien mesure AM ?', show: 'fig', v: 5.5, unit: 'm', les: 'pyth:py10', sol: `${S}A est sur le segment [TM].${n}AM = TM − AT = 7,7 − 2,2 = 5,5${n}${C}AM = 5,5 m.` },
        { q: 'Combien mesure AB ?', show: 'fig', v: 4.8, unit: 'm', pts: 1, les: 'pyth:py6', sol: `${S}ABM est rectangle en A. [MB] est l’hypoténuse. AM = 5,5 m.${n}${U}le théorème de Pythagore :${n}AB² = MB² − AM²${n}AB² = 7,3² − 5,5² = 53,29 − 30,25 = 23,04${n}${C}AB = √23,04 = 4,8 m.` },
        { q: 'Combien mesure l’angle ABM ? Arrondis au degré.', show: 'fig', v: 49, unit: '°', pts: 1, les: 'trig:co11', sol: `${S}ABM est rectangle en A.${n}sin(B) = AM/MB = 5,5/7,3${n}On tape sin⁻¹(5,5 ÷ 7,3) et on lit environ 48,9.${n}${C}l’angle ABM mesure environ 49°.` },
        { q: 'Les droites (TE) et (BM) sont-elles parallèles ? Pourquoi ?', show: 'fig', calc: true, c: ['Oui, car AT/AM = AE/AB', 'Non, car AT/AM ≠ AE/AB', 'Oui, car ABM est rectangle en A', 'Non, car AT ≠ AE'], pts: 1, les: 'thales:th11', sol: `${S}les points T, A, M et E, A, B sont alignés dans le même ordre.${n}AT × AB = 2,2 × 4,8 = 10,56${n}AM × AE = 5,5 × 1,92 = 10,56${n}Donc AT/AM = AE/AB.${n}${C}d’après la réciproque du théorème de Thalès, (TE) // (BM).` },
        { q: 'Une homothétie de centre A transforme le triangle AET en ABM. Quel est son rapport ?', show: 'fig', calc: true, c: ['−2,5', '2,5', '−0,4', '0,4'], les: 'sym:sy18', sol: `T a pour image M : AM ÷ AT = 5,5 ÷ 2,2 = 2,5${n}T et M sont de part et d’autre de A : le rapport est négatif.${n}${C}le rapport est −2,5.` }
      ] },
    { id: 'temperatures', icon: '🌡️', title: 'Les températures', src: 'Polynésie, septembre 2026', tab: years,
      text: 'Voici la température moyenne à Paris, chaque année, de 2015 à 2024.<br>Pour la suite, on estime qu’elle augmente de 0,025 °C par an.',
      qs: [
        { q: 'Quelle est l’étendue de ces températures ?', show: 'tab', v: 1.44, unit: '°C', les: 'stat:st11', sol: `Plus grande valeur : 14,30. Plus petite valeur : 12,86.${n}14,30 − 12,86 = 1,44${n}${C}l’étendue est 1,44 °C.` },
        { q: 'Dans un tableur, les années sont en B1 à K1 et les températures en B2 à K2. Quelle formule donne la température la plus basse ?', c: ['=MIN(B2:K2)', '=MIN(B1:K1)', '=MIN(B2:L2)', '=MIN(B1:L1)'], les: 'stat:st14', sol: `Les températures sont dans les cellules B2 à K2.${n}MIN donne la plus petite valeur de la plage.${n}${C}on saisit =MIN(B2:K2)` },
        { q: 'La température moyenne était de 10,73 °C en 1924 et de 13,50 °C en 2024. L’augmentation dépasse-t-elle 25 % ?', calc: true, c: ['Oui, elle est d’environ 25,8 %', 'Oui, elle est d’environ 27,7 %', 'Non, elle est d’environ 20,5 %', 'Non, elle est de 2,77 %'], les: 'pct:l8', sol: `Augmentation : 13,50 − 10,73 = 2,77.${n}On compare au départ : 2,77 ÷ 10,73 ≈ 0,258${n}${C}l’augmentation est d’environ 25,8 %. Elle dépasse 25 %.` },
        { q: 'En 2024, la température moyenne était de 13,50 °C. Elle augmente de 0,025 °C par an. Quelle température est prévue en 2034 ?', v: 13.75, unit: '°C', les: 'fonc:fn2', sol: `De 2024 à 2034, il y a 10 ans.${n}10 × 0,025 = 0,25${n}13,50 + 0,25 = 13,75${n}${C}on prévoit 13,75 °C.` },
        { q: 'On choisit l’année 2044. Quelle valeur prend la variable Écart ?', extra: scr, v: 20, unit: '', les: 'lit:c4', sol: `Écart, c’est réponse − 2024.${n}2044 − 2024 = 20${n}${C}Écart vaut 20.` },
        { q: 'Au bout de x années après 2024, la température sera 13,5 + 0,025x. En quelle année atteindra-t-elle 15 °C ?', v: 2084, unit: '', les: 'eq:e9', sol: `On résout 13,5 + 0,025x = 15.${n}On soustrait 13,5 : 0,025x = 1,5${n}On divise par 0,025 : x = 60${n}2024 + 60 = 2084${n}${C}elle atteindra 15 °C en 2084.` }
      ] },
    { id: 'mystere', icon: '🔢', title: 'Le programme mystère', src: 'Amérique du Sud, novembre 2026',
      text: '<strong>Programme de calcul</strong><br>• Choisir un nombre.<br>• D’un côté, lui ajouter 7. De l’autre, lui soustraire 7.<br>• Multiplier les deux résultats.<br>• Ajouter 49.',
      qs: [
        { q: 'On choisit 9. Quel résultat obtient-on ?', extra: prog, v: 81, unit: '', les: 'rel:r15', sol: `9 + 7 = 16${n}9 − 7 = 2${n}16 × 2 = 32${n}32 + 49 = 81${n}${C}on obtient 81.` },
        { q: 'On choisit −9. Quel résultat obtient-on ?', extra: prog, v: 81, unit: '', les: 'rel:r15', sol: `−9 + 7 = −2${n}−9 − 7 = −16${n}(−2) × (−16) = 32${n}32 + 49 = 81${n}${C}on obtient 81.` },
        { q: 'On choisit x. Quelle expression correspond au programme ?', extra: prog, c: ['(x + 7) × (x − 7) + 49', 'x + 7 × x − 7 + 49', '7x × (−7x) + 49', '(7 + x) × (7 − x) + 49'], les: 'lit:c2', sol: `On ajoute 7 : x + 7.${n}On soustrait 7 : x − 7.${n}On multiplie les deux résultats, avec des parenthèses. Puis on ajoute 49.${n}(x + 7) × (x − 7) + 49` },
        { q: 'On choisit x. Quelle est la forme développée et réduite du résultat ?', extra: prog, c: ['x²', '98 − x²', 'x² + 98', 'x² + 14x'], les: 'lit:c19', sol: `(x + 7)(x − 7) + 49${n}= x² − 7x + 7x − 49 + 49${n}= x²${n}${C}le programme donne le carré du nombre choisi.` },
        { q: 'Quels nombres de départ donnent 169 ?', extra: prog, calc: true, c: ['13 et −13', '13 seulement', '84,5 et −84,5', '15 et −15'], les: 'eq:e16', sol: `Le résultat est x². On résout x² = 169.${n}Deux nombres ont pour carré 169 : 13 et −13.${n}${C}les nombres de départ sont 13 et −13.` }
      ] },
    { id: 'medaille', icon: '🥈', title: 'La médaille d’argent', src: 'Polynésie, juin 2026', fig: medal,
      text: 'En 2024, Camille va à Tahiti pour voir les épreuves de surf des Jeux olympiques.<br>Un surfeur y gagne une médaille d’argent. Elle a la forme d’un cylindre de 8,5 cm de diamètre et de 0,92 cm de hauteur.<br>1 cm³ d’argent pèse 10,5 g.<br>Volume d’un cylindre : π × R² × h.',
      qs: [
        { q: 'Le voyage de Camille dure 22 h 10 min, avec une attente de 2 h 20 min entre les deux vols. Combien de temps durent les deux vols ?', c: ['19 h 50 min', '20 h 10 min', '20 h 30 min', '24 h 30 min'], les: 'prop:p10', sol: `22 h 10 min, c’est 21 h 70 min.${n}On retire 2 h 20 min : il reste 19 h 50 min.${n}${C}les deux vols durent 19 h 50 min.` },
        { q: 'Quel est le volume de la médaille ? Arrondis au dixième.', extra: 'Volume d’un cylindre : π × R² × h', show: 'fig', v: 52.2, unit: 'cm³', pts: 1, les: 'aire:av16', sol: `Rayon : 8,5 ÷ 2 = 4,25 cm.${n}Volume : π × 4,25² × 0,92 ≈ 52,2${n}${C}le volume est environ 52,2 cm³.` },
        { q: '1 cm³ d’argent pèse 10,5 g. Quelle est la masse de la médaille ? Arrondis au gramme.', show: 'fig', v: 548, unit: 'g', pts: 1, les: 'prop:p19', sol: `Le volume est environ 52,2 cm³.${n}52,2 × 10,5 = 548,1${n}${C}la médaille pèse environ 548 g.` }
      ] }
  ] });
})());
