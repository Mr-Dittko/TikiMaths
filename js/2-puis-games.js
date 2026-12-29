/* ===== 2 · DATA JEU « LE BON EXPOSANT » : vingt cartes [chiffres, exposant, trois autres exposants]. Écriture décimale affichée, une seule réponse. Aucun DOM ===== */
const PuisGames = {
  CARDS: [[52, 2, 3, -2, 1], [84, 3, 4, 2, -3], [19, 4, 3, 5, -4], [37, 5, 4, 6, -5], [625, 6, 5, 7, -6], [41, 7, 6, 8, -7], [95, 1, 2, 0, -1], [204, 5, 3, 4, 6], [-76, 4, -4, 3, 5], [8, 6, 7, 5, -6],
    [63, -1, 1, -2, 0], [85, -2, -3, 2, -1], [29, -3, -2, -4, 3], [17, -4, -3, -5, 4], [94, -5, -4, -6, 5], [31, -6, -5, -7, 6], [502, -2, -3, -4, 2], [-68, -3, 3, -2, -4], [8, -4, -3, -5, 4], [405, -5, -6, -4, 5]],
  deck() { return LitKit._mix(this.CARDS).map(([m, n, ...w]) => ({ m, n, v: PuisKit.val(m, n), opts: [n, ...w].sort((a, b) => a - b) })); },
  why(c) { const K = PuisKit, V = K.dec(1, c.n); return K.tie(`${c.v} = ${K.dec(c.m, -K._d(c.m))} × ${V}<br>${c.v} = ${K.sci(c.m, c.n)}`); },
  table(c) { return PuisKit.table([c.v], c.n); }
};
// « Vrai ou Piège ? » : [V ou P, affirmation, explication, calculs justes]. Cartes de 4e (28) ; EXTRA = cartes de pu9 à pu11, réservées à la 3e (environ la moitié de la partie). Une moitié environ de pièges, nombre variable.
const PuisTrue = {
  CARDS: [
    ['V', '10⁻³ = 0,001', 'Le chiffre 1 est au 3e rang après la virgule.', ['10⁻³ = ⟦1|1 000⟧ = 0,001']], ['V', '12 × 10³ = 12 000', 'L’égalité est vraie, même si 12 × 10³ n’est pas une notation scientifique.', ['12 × 1 000 = 12 000']],
    ['V', '(−2)⁴ = 16', 'Il y a 4 facteurs négatifs, un nombre pair.', ['(−2) × (−2) × (−2) × (−2) = 16']], ['V', '−3² = −9', 'Sans parenthèses, l’exposant porte seulement sur 3.', ['−(3 × 3) = −9']],
    ['V', '3 × 2² = 12', 'On calcule d’abord la puissance.', ['2² = 4', '3 × 4 = 12']], ['V', '10⁰ = 1', 'C’est la convention de l’exposant zéro.', ['10 ÷ 10 = 1']],
    ['V', '5³ = 125', 'Il y a 3 facteurs égaux à 5.', ['5 × 5 × 5 = 125']], ['V', '10³ + 10² = 1 100', 'On calcule d’abord les puissances, puis la somme.', ['1 000 + 100 = 1 100']],
    ['V', '0,1² = 0,01', 'Un dixième de un dixième, c’est un centième.', ['0,1 × 0,1 = 0,01']], ['V', '(−1)⁶ = 1', 'Il y a 6 facteurs négatifs, un nombre pair.', ['(−1) × (−1) × (−1) × (−1) × (−1) × (−1) = 1']],
    ['V', '5 × 10⁻² = 0,05', 'Multiplier par 10⁻², c’est diviser par 100.', ['5 ÷ 100 = 0,05']], ['V', '7 × 10⁻³ > 7 × 10⁻⁴', 'Le plus grand exposant est −3.', ['0,007 > 0,000 7']],
    ['V', '6,3 × 10⁻⁵ est une notation scientifique', 'Le nombre devant est supérieur ou égal à 1 et strictement inférieur à 10.', []], ['V', '2 Mo = 2 × 10⁶ o', 'Le préfixe méga correspond à 10⁶.', ['2 Mo = 2 000 000 o']],
    ['P', '10⁻³ = −1 000', 'Une puissance de 10 est toujours un nombre positif.', ['10⁻³ = ⟦1|1 000⟧ = 0,001']], ['P', '10⁴ = 40', 'L’exposant est le nombre de facteurs égaux à 10.', ['10 × 10 × 10 × 10 = 10 000']],
    ['P', '−5² = 25', 'Sans parenthèses, l’exposant porte seulement sur 5.', ['−(5 × 5) = −25']], ['P', '(−3)² = −9', 'Il y a 2 facteurs négatifs, un nombre pair.', ['(−3) × (−3) = 9']],
    ['P', '2 × 5² = 100', 'On calcule d’abord la puissance.', ['5² = 25', '2 × 25 = 50']], ['P', '2³ = 6', 'Il y a 3 facteurs égaux à 2.', ['2 × 2 × 2 = 8']],
    ['P', '10³ + 10² = 10⁵', 'On calcule d’abord les puissances, puis la somme.', ['1 000 + 100 = 1 100', '10⁵ = 100 000']], ['P', '2,5 × 10² = 2,500', '2 unités deviennent 2 centaines.', ['2,5 × 100 = 250']],
    ['P', '10⁰ = 0', 'C’est la convention de l’exposant zéro.', ['10 ÷ 10 = 1', '10⁰ = 1']], ['P', '0,2² = 0,4', 'Il y a 2 facteurs égaux à 0,2.', ['0,2 × 0,2 = 0,04']],
    ['P', '10⁻² = 0,001', 'Le chiffre 1 est au 2e rang après la virgule.', ['10⁻² = ⟦1|100⟧ = 0,01']], ['P', '9,1 × 10⁴ > 1,2 × 10⁵', 'On compare d’abord les exposants.', ['91 000 < 120 000']],
    ['P', '45 × 10³ est une notation scientifique', '45 n’est pas inférieur à 10.', ['45 × 10³ = 4,5 × 10⁴']], ['P', '3 µm = 3 × 10⁻³ m', 'Le préfixe micro correspond à 10⁻⁶.', ['3 µm = 3 × 10⁻⁶ m']]],
  EXTRA: [
    ['V', '10⁴ × 10² = 10⁶', 'On compte les facteurs égaux à 10 : 4, puis 2, donc 6.', ['10 000 × 100 = 1 000 000']], ['V', '⟦10⁷|10⁴⟧ = 10³', 'On simplifie par 4 facteurs. Il en reste 3.', ['10⁷ = 10⁴ × 10³']], ['V', '4⁻¹ = 0,25', 'L’exposant −1 donne l’inverse.', ['4⁻¹ = ⟦1|4⟧ = 0,25']],
    ['V', '3⁴ × 3 = 3⁵', 'Le facteur 3 seul compte pour 1.', ['(3 × 3 × 3 × 3) × 3 = 3⁵']], ['V', '⟦2³|2⁵⟧ = 2⁻²', 'On simplifie par 3 facteurs. Il en reste 2 au dénominateur.', ['⟦2³|2⁵⟧ = ⟦1|2²⟧ = 2⁻²']], ['V', '(5 × 10³) × (4 × 10²) = 2 × 10⁶', 'On obtient 20 × 10⁵, puis on réajuste.', ['5 × 4 = 20', '20 × 10⁵ = 2 × 10⁶']],
    ['P', '10³ × 10⁴ = 10¹²', 'On compte les facteurs, on ne multiplie pas les exposants.', ['10³ × 10⁴ = 10⁷']], ['P', '5⁻² = −25', 'C’est l’inverse de 25, un nombre positif.', ['5⁻² = ⟦1|5²⟧ = ⟦1|25⟧']], ['P', '2³ × 2² = 4⁵', 'Il y a 5 facteurs, mais ils sont égaux à 2.', ['8 × 4 = 32', '2³ × 2² = 2⁵']],
    ['P', '⟦10⁸|10²⟧ = 10⁴', 'On simplifie par 2 facteurs. Il en reste 6.', ['⟦10⁸|10²⟧ = 10⁶']], ['P', '6⁰ = 0', 'C’est la convention de l’exposant zéro.', ['6 ÷ 6 = 1', '6⁰ = 1']], ['P', '(3 × 10²) × (2 × 10⁵) = 5 × 10⁷', 'On multiplie les nombres devant.', ['3 × 2 = 6', '(3 × 10²) × (2 × 10⁵) = 6 × 10⁷']]],
  deck(grade = 3) { const N = CONFIG.PUIS_GAMES.TRUE_CARDS, v = LitKit._p([4, 5, 6]), T = s => PuisKit.tie(s), pull = (L, k, n) => LitKit._mix(L.filter(c => c[0] === k)).slice(0, n), take = (k, n) => { const x = grade > 3 ? Math.ceil(n / 2) : 0; return [...pull(this.EXTRA, k, x), ...pull(this.CARDS, k, n - x)]; }; return LitKit._mix([...take('V', v), ...take('P', N - v)]).map(([k, t, w, l]) => ({ k, t: T(t), w: T(w), lines: l.map(T) })); },
  why(c) { return `${c.k === 'V' ? 'C’est vrai.' : 'C’est un piège.'} ${c.w}`; }
};
