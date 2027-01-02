/* ===== 2 · DATA MINI-PROBLÈMES DE 6e (Poerava et Teva). Aucun DOM. Même forme que js/2-stories.js ; validés par le propriétaire le 02/01/2027. ===== */
Object.assign(Stories.INFO, {
  enclos: { t: 'L’enclos', who: 'a', g: 1, ch: 'aire', les: ['av5', 'av2'] }, plages: { t: 'Quelle plage d’abord ?', who: 'a', g: 1, ch: 'prop', les: ['p4'] }, seau: { t: 'Le seau d’eau', who: 'a', g: 1, ch: 'sym', les: ['sy5', 'sy3'] },
  traversees: { t: 'Les traversées', who: 'b', g: 1, ch: 'div', les: ['dv5'] }, eau: { t: 'L’eau à bord', who: 'b', g: 1, ch: 'prop', les: ['p4'] }, passe: { t: 'La passe', who: 'b', g: 1, ch: 'prop', les: ['p6'] } });
Object.assign(Stories, {
  // Trois rectangles de même périmètre [longueur, largeur] en mètres
  PENS: [[[10, 2], [8, 4], [6, 6]], [[10, 3], [9, 4], [7, 6]], [[9, 1], [7, 3], [5, 5]], [[12, 2], [10, 4], [8, 6]], [[12, 3], [10, 5], [8, 7]], [[14, 2], [11, 5], [8, 8]], [[13, 5], [10, 8], [15, 3]]],
  enclos() {
    const R = LitKit._mix(this._p(this.PENS)), A = R.map(([a, b]) => a * b), v = Math.max(...A), i = A.indexOf(v), m = x => this.u(x, 'm'), nm = ([a, b]) => `${m(a)} sur ${m(b)}`;
    return { text: `Poerava a ${m(2 * (R[0][0] + R[0][1]))} de filet pour entourer des nids de tortues. Trois enclos rectangulaires sont possibles : ${nm(R[0])}, ${nm(R[1])} ou ${nm(R[2])}.`, scene: { k: 'enclos', R },
      asks: [{ t: 'Quel enclos protège la plus grande surface ?', c: R.map(nm), a: i }, { t: 'Quelle est l’aire de cet enclos ?', v, u: 'm²' }],
      hint: 'Les trois enclos utilisent le même filet. Que dois-tu comparer : le tour ou l’intérieur ?', steps: R.map(r => [`Quelle est l’aire de l’enclos de ${nm(r)} ?`, `${r[0]} × ${r[1]}`, r[0] * r[1], 'm²']),
      sol: [...R.map(([a, b]) => `${a} × ${b} = ${this.u(a * b, 'm²')}`), `L’enclos de ${nm(R[i])} est le plus grand.`], idea: 'Avec le même tour, l’aire peut changer. Plus le rectangle ressemble à un carré, plus elle est grande.', w: R[i][0] + R[i][1] };
  },

  // Longueurs des plages (m) et déchets pour 100 m : la plage qui a le plus de déchets n'est jamais la plus sale
  plages() {
    let L, r, n; do { L = [this._p([150, 200, 250, 300, 400]), this._p([50, 100, 150, 200])]; r = [this._p([20, 30, 40, 50]), this._p([40, 50, 60, 70, 80])]; n = L.map((x, i) => x * r[i] / 100); } while (r[1] <= r[0] || n[0] <= n[1] || !n.every(Number.isInteger));
    const s = this._p([0, 1]), P = s ? [1, 0] : [0, 1], i = s ? 0 : 1, l = P.map(k => L[k]), d = P.map(k => n[k]), q = P.map(k => r[k]), one = k => `${d[k]} ÷ ${l[k]} × 100 = ${q[k]}`;
    return { text: `Deux plages ont la même largeur. Sur la première, longue de ${this.u(l[0], 'm')}, il y a ${d[0]} déchets. Sur la deuxième, longue de ${this.u(l[1], 'm')}, il y en a ${d[1]}. Poerava commence par la plus sale.`, scene: { k: 'plages', l, d },
      asks: [{ t: 'Quelle plage nettoie-t-elle d’abord ?', c: ['La première', 'La deuxième'], a: i }, { t: 'Sur cette plage, combien y a-t-il de déchets pour 100\u00a0m, en moyenne ?', v: q[i], u: '' }],
      hint: 'Les plages n’ont pas la même longueur. Comment les comparer de façon juste ?', steps: [0, 1].map(k => [`Première plage : combien de déchets pour 100\u00a0m ?`.replace('Première', k ? 'Deuxième' : 'Première'), k ? 'Deuxième plage' : 'Première plage', q[k], '']),
      sol: ['Pour 100\u00a0m de plage :', `Première : ${one(0)}`, `Deuxième : ${one(1)}`, `La ${i ? 'deuxième' : 'première'} plage est la plus sale.`], idea: 'Pour comparer, on se ramène à la même longueur. Les totaux seuls peuvent tromper.', w: q[1 - i] };
  },

  // Quadrillage : camp à a carreaux du bord, tortue à b carreaux, d carreaux entre les deux le long du bord ; il faut toucher l'eau à x = d × a ÷ (a + b)
  SHORES: [[2, 4, 12], [4, 2, 12], [3, 3, 12], [2, 3, 10], [3, 2, 10], [3, 1, 12], [2, 4, 9], [4, 2, 9], [4, 1, 10], [4, 4, 10]],
  seau() {
    const [a, b, d] = this._p(this.SHORES), x = d * a / (a + b), at = () => 1 + Math.floor(Math.random() * (d - 1)); let P; do P = [x, at(), at()]; while (P.some((p, i) => P.some((q, j) => j > i && Math.abs(p - q) < 2)));
    P.sort((p, q) => p - q); const i = P.indexOf(x), N = 'PQR';
    return { text: 'Une tortue échouée a besoin d’eau. Poerava part du camp, remplit son seau au bord de l’eau, puis rejoint la tortue. Un carreau mesure 10\u00a0m. H est le point du bord en face du camp.', scene: { k: 'seau', a, b, d, x, P },
      asks: [{ t: 'Où doit-elle toucher l’eau pour marcher le moins possible ?', c: [...N], a: i }, { t: 'À combien de mètres de H est ce point ?', v: 10 * x, u: 'm' }],
      hint: 'Refais le dessin sur un papier quadrillé. Et si le camp était de l’autre côté du bord de l’eau ?', steps: [['Trace le symétrique du camp par rapport au bord de l’eau. À combien de carreaux du bord est-il ?', 'Symétrique (carreaux du bord)', a, ''], ['Relie ce symétrique à la tortue, à la règle. À combien de carreaux de H coupes-tu le bord ?', 'Carreaux depuis H', x, '']],
      sol: ['Partir du camp ou de son symétrique, c’est la même longueur.', 'Du symétrique à la tortue, le plus court est la ligne droite.', `Elle coupe le bord en ${N[i]}, à ${this._n(x)} carreaux de H : ${this.u(10 * x, 'm')}.`], idea: 'Une symétrie transforme un trajet plié en ligne droite, sans changer sa longueur.', w: 10 * (d - x) === 10 * x ? 10 * x + 10 : 10 * (d - x) };
  },

  // Places (Teva compris), personnes, minutes par traversée ; le dernier retour ne compte pas
  traversees() {
    let p, n, d, t; do { p = this._p([4, 5, 6, 7, 8]); n = 11 + Math.floor(Math.random() * 20); t = Math.ceil(n / (p - 1)); d = this._p([6, 8, 10]); } while (t < 3 || t > 5 || Math.ceil(n / p) === t);
    const v = (2 * t - 1) * d, lim = v + this._p([-d, -d / 2, d / 2]), ok = lim > v, mn = x => this.u(x, 'min');
    return { text: `Une pirogue a ${p} places, dont celle de Teva qui la conduit. ${n} personnes attendent. Une traversée dure ${mn(d)}, à l’aller comme au retour. La marée bloque le passage dans ${mn(lim)}.`, scene: { k: 'traversees', p, n, d, t },
      asks: [{ t: 'Tout le monde peut-il passer à temps ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de minutes faut-il pour faire passer tout le monde ?', v, u: 'min' }],
      hint: 'Imagine le premier aller. Combien de personnes descendent ? Que fait Teva ensuite ?', steps: [['Sans compter Teva, combien de personnes passent à chaque aller ?', 'Par aller', p - 1, ''], ['Combien d’allers faut-il ?', 'Allers', t, ''], ['Après le dernier aller, tout le monde est passé. Combien y a-t-il de retours ?', 'Retours', t - 1, '']],
      sol: [`${p} − 1 = ${p - 1} personnes par aller.`, `${n} ÷ ${p - 1} : il faut ${t} allers, car ${t - 1} × ${p - 1} = ${(t - 1) * (p - 1)} ne suffit pas.`, `${t} allers et ${t - 1} retours : ${2 * t - 1} × ${d} = ${mn(v)}.`, ok ? 'Tout le monde passe avant la marée.' : 'C’est trop long : il faut une deuxième pirogue.'], idea: 'On suit l’histoire pas à pas : Teva occupe une place, et le dernier retour ne compte pas.', w: 2 * t * d };
  },

  // Personnes, jours, réserve ; la quantité d'eau à bord est proche de la limite
  eau() {
    const n = this._p([3, 4, 5, 6]), j = this._p([3, 4, 5, 6]), l = this._p([2, 3]), r = this._p([1, 2]), v = n * l * (j + r), sans = n * l * j, ok = this._p([0, 1]), top = Math.ceil((v + 1) / 5) * 5, low = Math.ceil(sans / 5) * 5, S = ok ? top : low < v ? low : sans, L = x => this.u(x, 'L');
    return { text: `Teva prépare un voyage de ${j} jours pour un équipage de ${n} personnes. Chaque personne boit ${L(l)} d’eau par jour. Il prévoit toujours ${r} jour${r > 1 ? 's' : ''} de réserve. Il a ${L(S)} d’eau.`, scene: { k: 'eau', n, j, l, r, S },
      asks: [{ t: 'A-t-il assez d’eau pour partir ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de litres d’eau faut-il en tout ?', v, u: 'L' }],
      hint: 'Pour combien de jours Teva doit-il prévoir de l’eau ?', steps: [['Avec la réserve, pour combien de jours faut-il de l’eau ?', 'Jours', j + r, ''], ['Combien de litres l’équipage boit-il en un jour ?', 'Par jour', n * l, 'L']],
      sol: [`Jours à prévoir : ${j} + ${r} = ${j + r}`, `Par jour : ${n} × ${l} = ${L(n * l)}`, `En tout : ${n * l} × ${j + r} = ${L(v)}`, ok ? `Il a ${L(S)} : c’est assez.` : `Il a ${L(S)} : ce n’est pas assez, il manque ${L(v - S)}.`], idea: 'En mer, on garde toujours une marge de sécurité.', w: sans };
  },

  // Carte : centimètres, kilomètres pour 1 cm, minutes pour 1 km
  passe() {
    let c, e, t, v; do { c = this._p([4, 5, 6, 7, 8, 9]); e = this._p([2, 3]); t = this._p([5, 6, 8]); v = c * e * t; } while (v > 120); const lim = v + this._p([-12, -6, 6, 12]), ok = lim > v, mn = x => this.u(x, 'min');
    return { text: `Teva rejoint la passe, l’entrée du lagon. Elle est à ${this.u(c, 'cm')} sur sa carte, où ${this.u(1, 'cm')} représente ${this.u(e, 'km')}. La pirogue parcourt ${this.u(1, 'km')} en ${mn(t)}. La passe devient dangereuse dans ${mn(lim)}.`, scene: { k: 'passe', c, e },
      asks: [{ t: 'Teva arrive-t-il à temps ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de minutes dure le trajet ?', v, u: 'min' }],
      hint: 'La carte donne des centimètres. De quoi as-tu besoin pour trouver une durée ?', steps: [['Quelle est la distance réelle jusqu’à la passe ?', 'Distance', c * e, 'km'], [`À ${mn(t)} par kilomètre, combien de minutes faut-il ?`, 'Durée', v, 'min']],
      sol: [`Distance réelle : ${c} × ${e} = ${this.u(c * e, 'km')}`, `Durée : ${c * e} × ${t} = ${mn(v)}`, ok ? `Il reste ${mn(lim)} : Teva arrive à temps.` : `Il reste ${mn(lim)} : Teva arrive trop tard, il attend la prochaine marée.`], idea: 'La carte donne une distance, la vitesse donne une durée.', w: c * t };
  }
});
