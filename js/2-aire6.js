/* ===== 2 · DATA QUESTIONS « LONGUEURS, AIRES ET VOLUMES », suite de la 6e : av5 à av7 (aire du rectangle et du carré, conversions d'aires, volume en cubes). Aucun DOM. Notes : docs/contenu/aires_volumes_lot2.md =====
   Conversions d'aires : seulement m², dm² et cm² (les autres sont hors programme en 6e). Volume : compter des cubes de 1 cm d'arête, sans formule du pavé (5e). */
Object.assign(AireKit, {
  // ---------- figures ----------
  // Assemblages de cubes en perspective, posés côte à côte. Un solide = rangées de l'avant vers l'arrière, une hauteur par colonne : [[2, 1], [3, 1]].
  // Les hauteurs ne montent jamais vers l'avant ni vers la droite (mono) : aucune colonne n'est cachée, le nombre de cubes se déduit de la figure.
  mono(H) { return H.every((r, z) => r.every((h, x) => h >= 0 && (x === 0 || h <= r[x - 1]) && (z === 0 || h >= H[z - 1][x]))); },
  cubes(H) { return H.flat().reduce((a, b) => a + b, 0); },
  seen(H) { let n = 0; H.forEach((r, z) => r.forEach((h, x) => { for (let y = 0; y < h; y++) if (y === h - 1 || (r[x + 1] || 0) <= y || ((H[z - 1] || [])[x] || 0) <= y) n++; })); return n; },   // cubes visibles
  layer(H, y) { return H.flat().filter(h => h > y).length; },
  block(L, l, h) { return Array.from({ length: l }, () => Array(L).fill(h)); },
  solid(list, opt = {}) {
    const DX = 0.46, DY = 0.36, W = 300, bh = opt.bh || 112, gap = 1, dim = list.map(H => ({ w: H[0].length + H.length * DX, h: Math.max(...H.flat()) + H.length * DY })), tw = dim.reduce((a, d) => a + d.w, 0) + gap * (list.length - 1), th = Math.max(...dim.map(d => d.h));
    const s = Math.min(opt.s || 30, 270 / tw, bh / th), f = v => Math.round(v * 10) / 10, base = f(th * s + 6), els = []; let left = (W - tw * s) / 2;
    list.forEach((H, i) => {
      const X = (x, z) => f(left + (x + z * DX) * s), Y = (y, z) => f(base - (y + z * DY) * s), face = (c, p) => els.push({ c, d: 'M' + p.map(([x, y, z]) => `${X(x, z)} ${Y(y, z)}`).join('L') + 'z' });
      for (let z = H.length - 1; z >= 0; z--) H[z].forEach((h, x) => { for (let y = 0; y < h; y++) {
        if (y === h - 1) face('cu ct', [[x, h, z], [x + 1, h, z], [x + 1, h, z + 1], [x, h, z + 1]]);
        if ((H[z][x + 1] || 0) <= y) face('cu cs', [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]);
        if (((H[z - 1] || [])[x] || 0) <= y) face('cu cf', [[x, y, z], [x + 1, y, z], [x + 1, y + 1, z], [x, y + 1, z]]);
      } });
      if (list.length > 1) els.push({ t: 'ABC'[i], c: 'gv', x: f(left + H[0].length * s / 2), y: base + 19, a: 'middle' });
      left += (dim[i].w + gap) * s;
    });
    const say = H => H.map((r, z) => `${z === 0 ? 'devant' : z === H.length - 1 ? 'au fond' : `rangée ${z + 1}`} ${r.join(', ')}`).join(' ; ');
    return { m: 'draw', geo: { W, H: Math.round(base + (list.length > 1 ? 24 : 6)), els, solids: list, alt: list.map((H, i) => `${list.length > 1 ? `Solide ${'ABC'[i]}` : 'Assemblage de cubes'}. Hauteur des colonnes, de gauche à droite : ${say(H)}.`).join(' ') } };
  },
  // Rectangle quadrillé en carreaux, demi-carreaux compris
  ruled(L, l, bh = 84) { const g = []; for (let y = 0; y < l; y++) for (let x = 0; x < L; x++) g.push([x, y, Math.min(1, L - x)]); return this.shape(`Rectangle de ${this._v(L)} cm sur ${l} cm, partagé en carreaux de 1 cm de côté.`, [0, 0], [['L', L, 0], ['L', L, l], ['L', 0, l], ['L', 0, 0]], { grid: g, bh, flat: true }); },
  // Figure au hasard sur un quadrillage, sans trou
  _cells(a, b) {
    for (;;) {
      const n = this._int(a, b), C = [[0, 0]], has = (x, y) => C.some(c => c[0] === x && c[1] === y);
      while (C.length < n) { const [x, y] = this._p(C), [i, j] = this._p([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + i, y + j)) C.push([x + i, y + j]); }
      const mx = Math.min(...C.map(c => c[0])), my = Math.min(...C.map(c => c[1])), cells = C.map(([x, y]) => [x - mx, y - my]), W = Math.max(...cells.map(c => c[0])) + 1, H = Math.max(...cells.map(c => c[1])) + 1; if (W > 6 || H > 3 || H < 2) continue;
      const P = AireGames.perim(cells), figure = this.tiles(cells); if (figure.geo.n !== P || P === n) continue;
      return { n, P, figure };
    }
  },
  // Assemblage au hasard, sans colonne cachée. Il faut largeur × profondeur × hauteur > min, sinon la recherche ne finit jamais : HEAPS donne les tailles permises pour 9 cubes ou plus
  HEAPS: [[2, 2, 3], [2, 3, 2], [2, 3, 3], [3, 2, 2], [3, 2, 3], [3, 3, 2], [3, 3, 3], [4, 2, 2], [4, 2, 3], [4, 3, 2]],
  _heap(cols, rows, top, min, max) {
    for (;;) { const H = Array.from({ length: rows }, () => Array(cols).fill(0)); for (let z = rows - 1; z >= 0; z--) for (let x = 0; x < cols; x++) { const m = Math.min(x ? H[z][x - 1] : top, z < rows - 1 ? H[z + 1][x] : top); H[z][x] = this._int(Math.max(0, m - 2), m); }
      const n = this.cubes(H); if (n >= min && n <= max && H[rows - 1][0] === top && H[rows - 1][cols - 1] > 0 && H[0][0] > 0 && new Set(H.flat()).size > 1) return H; }
  },

  // ---------- av5 : aire d'un carré, d'un rectangle ----------
  a5() {
    if (Math.random() < 0.4) {
      const [t, u, vs] = this._p([['Une dalle carrée', 'cm', [25, 30, 40, 50]], ['Une cour carrée', 'm', [12, 15, 18, 20]], ['Une serviette carrée', 'cm', [30, 32, 35]], ['Un jardin carré', 'm', [6.5, 7.5, 8.5, 9]], ['Un badge carré', 'mm', [22, 25, 28, 35]], ['Une nappe carrée', 'm', [1.2, 1.4, 1.5]]]), c = this._p(vs);
      return this._num(`${t} a ${this._v(c)} ${u} de côté. Quelle est son aire ?`, c * c, [4 * c, 2 * c, c * c * 2], `Je multiplie le côté par lui-même : ${this._v(c)} × ${this._v(c)} = ${this._v(c * c)}.`, 'Multiplie le côté par lui-même.', u + '²');
    }
    const [t, u, A, B, k] = this._p([['Une chambre rectangulaire', 'm', [6, 10], [4, 6], 2], ['Une photo rectangulaire', 'cm', [13, 20], [8, 12], 1], ['Un tapis rectangulaire', 'm', [21, 35], [11, 18], 10], ['Un bassin rectangulaire', 'm', [12, 25], [4, 10], 1], ['Un timbre rectangulaire', 'mm', [32, 40], [20, 30], 1], ['Un champ rectangulaire', 'm', [80, 150], [35, 70], 1]]), L = this._int(...A) / k, l = this._int(...B) / k; if (l >= L) return this.a5();
    return this._num(`${t} mesure ${this._v(L)} ${u} de long et ${this._v(l)} ${u} de large. Quelle est son aire ?`, L * l, [2 * (L + l), L + l, 2 * L * l], `Je multiplie la longueur par la largeur : ${this._v(L)} × ${this._v(l)} = ${this._v(L * l)}.`, 'Multiplie la longueur par la largeur.', u + '²');
  },
  // Problème : aire, puis nombre de boîtes, puis prix
  b5() {
    for (;;) {
      const [who, A, B, box, plur, cov, price] = this._p([['Une terrasse', [6, 12], [3, 8], 'Une boîte de carrelage', 'boîtes de carrelage', [2, 3], [24, 45]], ['Une pelouse', [12, 25], [8, 16], 'Un sac de graines', 'sacs de graines', [20, 25, 40], [9, 16]], ['Un mur', [6, 12], [2, 4], 'Un pot de peinture', 'pots de peinture', [6, 8, 12], [19, 36]], ['Un salon', [5, 9], [4, 7], 'Un paquet de parquet', 'paquets de parquet', [2, 3], [28, 48]]]);
      const L = this._int(...A), l = this._int(...B), c = this._p(cov), S = L * l, n = S / c, k = this._int(...price); if (L <= l || n % 1 || n < 3 || n > 24 || n === k) continue;
      const long = `${who} rectangulaire mesure ${L} m sur ${l} m. ${box} couvre ${c} m² et coûte ${k} €.`, last = this._num(`${long} Combien coûtent les ${plur} pour toute la surface ?`, n * k, [S * k, n + k, (n - 1) * k, (n + 1) * k], `${n} × ${k} = ${this._v(n * k)}`, 'Multiplie le prix par le nombre trouvé.', '€');
      return { ...last, write: undefined, long, subs: [
        this._stepNum(`Quelle est l’aire à couvrir ?`, S, [2 * (L + l), L + l, S * 2], `${L} × ${l} = ${S}`, 'Multiplie la longueur par la largeur.', 'm²'),
        this._stepNum(`L’aire est ${S} m². Combien faut-il de ${plur} ?`, n, [S, S - c, n + 1, S * c], `${S} ÷ ${c} = ${n}`, `Cherche combien de fois ${c} m² dans ${S} m².`),
        this._stepNum(`Combien coûtent les ${n} ${plur} ?`, n * k, [S * k, n + k, (n - 1) * k, (n + 1) * k], last.explain, 'Multiplie le prix par le nombre trouvé.', '€')] };
    }
  },
  // Compter les carreaux
  c5() {
    if (Math.random() < 0.35) { const l = this._int(2, 3), L = this._int(3, 6) + 0.5, S = L * l; return { ...this._num('Un carreau a 1 cm de côté. Quelle est l’aire de ce rectangle ?', S, [Math.floor(L) * l, Math.ceil(L) * l, 2 * (L + l)], `Il y a ${Math.floor(L) * l} carreaux entiers et ${l} demi-carreaux : ${Math.floor(L) * l} + ${this._v(l / 2)} = ${this._v(S)}.`, 'Deux demi-carreaux valent un carreau.', 'cm²'), figure: this.ruled(L, l) }; }
    const { n, P, figure } = this._cells(5, 10);
    return { ...this._num('Un carreau a 1 cm de côté. Quelle est l’aire de cette figure ?', n, [P, n + 1, n - 1], `La figure contient ${n} carreaux de 1 cm². (Son contour mesure ${P} cm : c’est le périmètre.)`, 'Compte les carreaux.', 'cm²'), figure };
  },
  // Retrouver un côté
  d5() {
    const u = this._p(['m', 'cm']);
    if (Math.random() < 0.35) { const c = this._int(4, 12); return this._num(`L’aire d’un carré est ${c * c} ${u}². Combien mesure un côté ?`, c, [c * c / 4, c * c / 2, 2 * c, c + 1], `${c} × ${c} = ${c * c}, donc un côté mesure ${c} ${u}.`, 'Cherche un nombre multiplié par lui-même.', u); }
    const L = this._int(8, 25), l = this._int(3, Math.min(12, L - 1)), S = L * l, k = Math.random() < 0.5, [g, r] = k ? [L, l] : [l, L];
    return this._num(`Un rectangle a une aire de ${S} ${u}². Sa ${k ? 'longueur' : 'largeur'} est ${g} ${u}. Quelle est sa ${k ? 'largeur' : 'longueur'} ?`, r, [S - g, S / 2 - g, S / 2, r + 2], `La longueur multipliée par la largeur donne ${S}. Je divise : ${S} ÷ ${g} = ${r}.`, `Cherche le nombre qui, multiplié par ${g}, donne ${S}.`, u);
  },
  // Aire ou périmètre ? Choisir le calcul
  TASKS: [['Un pré', 'm', [60, 120], [30, 55], 'On pose une clôture tout autour. Quel calcul donne la longueur de la clôture ?', 'P'], ['Un cadre', 'cm', [40, 70], [20, 35], 'On colle un ruban sur tout le bord. Quel calcul donne la longueur du ruban ?', 'P'], ['Un terrain', 'm', [95, 115], [60, 72], 'Léo court le long du bord. Quel calcul donne la longueur d’un tour ?', 'P'],
    ['Un mur', 'm', [5, 12], [2, 4], 'On veut le peindre en entier. Quel calcul donne la surface à peindre ?', 'A'], ['Un jardin', 'm', [15, 40], [8, 14], 'On sème du gazon partout. Quel calcul donne la surface à semer ?', 'A'], ['Une table', 'cm', [120, 180], [70, 95], 'On la recouvre d’une vitre. Quel calcul donne la surface de la vitre ?', 'A']],
  e5() {
    const [t, u, A, B, ask, k] = this._p(this.TASKS), L = this._int(...A), l = this._int(...B), P = `2 × (${L} + ${l})`, S = `${L} × ${l}`; if (L * l === 2 * (L + l)) return this.e5();   // aire et périmètre égaux (6 sur 3) : deux bonnes réponses
    return LitKit._q(`${t} rectangulaire mesure ${L} ${u} sur ${l} ${u}. ${ask}`, k === 'P' ? P : S, [k === 'P' ? S : P, `${L} + ${l}`, `2 × ${L} × ${l}`], k === 'P' ? 'C’est la longueur du contour : un périmètre. J’ajoute la longueur et la largeur, puis je multiplie par 2.' : 'C’est la mesure de la surface : une aire. Je multiplie la longueur par la largeur.');
  },

  // ---------- av6 : convertir des aires (m², dm², cm²) ----------
  UA: { m: 'mètres carrés', dm: 'décimètres carrés', cm: 'centimètres carrés' },
  _whyA(v, a, b) { const down = this.U[a] > this.U[b], [g, p] = down ? [a, b] : [b, a]; return `1 ${g}² = 100 ${p}². ${down ? `L’unité est plus petite, je multiplie : ${this._v(v)} × 100 = ${this._v(v * 100)}` : `L’unité est plus grande, je divise : ${this._v(v)} ÷ 100 = ${this._v(v / 100)}`}`; },
  _convA(prompt, v, a, b) { const down = this.U[a] > this.U[b], R = this._r(down ? v * 100 : v / 100); return this._num(prompt, R, down ? [v * 10, v / 100, v * 1000] : [v / 10, v * 100, v / 1000], this._whyA(v, a, b), `Pense à la relation : 1 ${down ? a : b}² = 100 ${down ? b : a}².`, b + '²'); },
  THINGS2: [['Une nappe a une aire de #.', 'm', 'dm', [1.8, 2.4, 3.2, 4.5]], ['Un tableau blanc a une aire de #.', 'm', 'dm', [1.5, 2.7, 3.6]], ['Une porte a une aire de #.', 'dm', 'm', [165, 180, 205]], ['Une vitre a une aire de #.', 'dm', 'm', [35, 72, 96, 140]], ['Une ardoise a une aire de #.', 'cm', 'dm', [480, 540, 620]], ['Un livre ouvert a une aire de #.', 'cm', 'dm', [650, 740, 890]], ['Une photo a une aire de #.', 'cm', 'dm', [75, 130, 150]], ['Un tapis de souris a une aire de #.', 'dm', 'cm', [3.8, 4.6, 5.2]], ['Une feuille de papier a une aire de #.', 'dm', 'cm', [6.2, 4.4, 3.1]]],
  a6() { const [t, a, b, vs] = this._p(this.THINGS2), v = this._p(vs); return this._convA(`${t.replace('#', `${this._v(v)} ${a}²`)} Écris cette aire en ${this.UA[b]}.`, v, a, b); },
  // Des carreaux posés : aire en cm², puis en dm²
  b6() {
    const [L, l] = this._p([[20, 20], [30, 20], [25, 20], [20, 15], [45, 20], [40, 30], [30, 30], [40, 20], [50, 20], [35, 20]]), n = this._int(11, 45), S = L * l, d = S / 100, R = n * d, long = `Un carreau ${L === l ? `carré a ${L} cm de côté` : `rectangulaire mesure ${L} cm sur ${l} cm`}. On en pose ${n} sur un mur.`;
    const last = this._num(`${long} Quelle aire recouvrent-ils, en dm² ?`, R, [n * d * 10, n + d, n * S, R + d], `${n} × ${d} = ${this._v(R)}`, 'Multiplie l’aire d’un carreau par le nombre de carreaux.', 'dm²');
    return { ...last, write: undefined, long, subs: [
      this._stepNum('Quelle est l’aire d’un carreau, en cm² ?', S, [2 * (L + l), L + l, S / 10, S * 2], `${L} × ${l} = ${this._v(S)}`, L === l ? 'Multiplie le côté par lui-même.' : 'Multiplie les deux dimensions.', 'cm²'),
      this._stepNum(`Convertis ${this._v(S)} cm² en dm².`, d, [S / 10, S * 100, S / 1000], `1 dm² = 100 cm². ${this._v(S)} ÷ 100 = ${d}`, 'Dans 1 dm², il y a 100 cm².', 'dm²'),
      this._stepNum(`Un carreau a une aire de ${d} dm². Quelle est l’aire de ${n} carreaux, en dm² ?`, R, [n + d, R + d, R * 10, R - d], last.explain, 'Multiplie l’aire d’un carreau par le nombre de carreaux.', 'dm²')] };
  },
  c6() { const [a, b] = this._p([['m', 'dm'], ['dm', 'm'], ['dm', 'cm'], ['cm', 'dm']]), n = this._int(12, 98), v = this.U[a] > this.U[b] ? n / 10 : this._p([n, n * 10]); return this._convA(`Écris ${this._v(v)} ${a}² en ${b}².`, v, a, b); },
  // Comparer des aires
  d6() {
    for (;;) {
      const big = Math.random() < 0.5, us = ['m', 'dm', 'cm', this._p(['dm', 'cm'])], c = us.map(() => 5 * this._int(3, 60)), t = big ? Math.max(...c) : Math.min(...c), i = c.indexOf(t); if (new Set(c).size < 4) continue;   // aires en dm²
      const w = us.map((u, j) => (u === 'm' ? c[j] / 100 : u === 'dm' ? c[j] : c[j] * 100)), naive = w.indexOf(big ? Math.max(...w) : Math.min(...w)); if (naive === i) continue;   // le nombre le plus grand n'est jamais la bonne réponse
      const s = us.map((u, j) => `${this._v(w[j])} ${u}²`), o = this._mix([0, 1, 2, 3]);
      return LitKit._q(`Quelle est la ${big ? 'plus grande' : 'plus petite'} de ces aires ?`, s[i], s.filter((_, j) => j !== i), `J’écris tout en dm² : ${o.map(j => `${s[j]}${us[j] === 'dm' ? '' : ` = ${c[j]} dm²`}`).join(' ; ')}.`);
    }
  },
  // Choisir l'unité : [objet, dimensions d'un rectangle de même aire, unité]
  SIZES2: [['L’aire d’un timbre', 3, 2, 'cm'], ['L’aire de l’écran d’un téléphone', 15, 7, 'cm'], ['L’aire d’une page de cahier', 30, 20, 'cm'], ['L’aire d’une chambre', 4, 3, 'm'], ['L’aire d’une salle de classe', 9, 6, 'm'], ['L’aire d’un court de tennis', 24, 11, 'm'], ['L’aire d’un terrain de football', 105, 68, 'm'], ['L’aire d’une carte à jouer', 9, 6, 'cm'], ['L’aire de la couverture d’un livre', 20, 13, 'cm'], ['L’aire d’un confetti', 5, 4, 'mm'], ['L’aire d’une carte SIM', 12, 9, 'mm'], ['L’aire d’une touche de clavier', 15, 15, 'mm'],
    ['L’aire de la ville de Paris', 15, 7, 'km'], ['L’aire de la Corse', 145, 60, 'km'], ['L’aire de la France métropolitaine', 1100, 500, 'km'], ['L’aire du lac d’Annecy', 9, 3, 'km'], ['L’aire d’une piscine olympique', 50, 25, 'm'], ['L’aire de la ville de Marseille', 20, 12, 'km'], ['L’aire d’un terrain de basket', 28, 15, 'm'], ['L’aire d’une carte postale', 15, 10, 'cm'], ['L’aire de Monaco', 2, 1, 'km'], ['L’aire du lac Léman', 58, 10, 'km'], ['L’aire du dos d’une coccinelle', 6, 5, 'mm'], ['L’aire de l’écran d’une tablette', 25, 17, 'cm'], ['L’aire d’un gymnase', 44, 23, 'm'], ['L’aire d’une carte mémoire', 15, 11, 'mm']],
  e6() {
    const [t, a, b, u] = this._p(this.SIZES2);
    return LitKit._q(`${t} est d’environ ${this._v(a * b)} … Quelle est l’unité ?`, u + '²', ['mm', 'cm', 'm', 'km'].filter(k => k !== u).map(k => k + '²'), `C’est l’aire d’un rectangle de ${this._v(a)} ${u} sur ${b} ${u}. Les autres unités donnent une aire trop grande ou trop petite.`);
  },

  // ---------- av7 : le volume en cubes ----------
  _ask: 'Chaque cube a 1 cm d’arête.',
  a7() {
    for (;;) { const L = this._int(2, 5), l = this._int(2, 3), h = this._int(2, 4), H = this.block(L, l, h), n = L * l * h, V = this.seen(H); if (n > 45) continue;
      return { ...this._num(`${this._ask} Quel est le volume de ce pavé ?`, n, [V, L * l, L * h, n + L], `La couche du bas contient ${l} rangées de ${L} cubes, donc ${L * l} cubes. Il y a ${h} couches : ${h} × ${L * l} = ${n}.`, 'Compte une couche, puis le nombre de couches.', 'cm³'), figure: this.solid([H]) }; }
  },
  b7() {
    for (;;) { const H = this._heap(...this._p(this.HEAPS), 9, 20), n = this.cubes(H), g = this.layer(H, 0), r = n - g, V = this.seen(H); if (r < 2 || r === g || V === n) continue;
      const long = `${this._ask} Aucune colonne n’est cachée derrière les autres.`, last = this._num(`${long} Quel est le volume de ce solide ?`, n, [V, g, n + 1, n + 2], `${g} + ${r} = ${n}`, 'Ajoute les cubes de toutes les couches.', 'cm³');
      return { ...last, write: undefined, long, figure: this.solid([H]), subs: [
        this._stepNum('Combien de cubes contient la couche du bas ?', g, [g - 1, r, n, g + 2], `Sous chaque colonne, il y a un cube posé au sol. Je compte ${g} colonnes.`, 'Compte aussi les cubes cachés sous les autres.'),
        this._stepNum('Combien de cubes sont au-dessus de cette couche ?', r, [r + 1, r - 1, g, r + 2], Array.from({ length: Math.max(...H.flat()) - 1 }, (_, y) => `Couche ${y + 2} : ${this.layer(H, y + 1)}`).join('. ') + `. Total : ${r}.`, 'Compte couche par couche, vers le haut.'),
        this._stepNum('Quel est le volume du solide ?', n, [V, g, n + 1, n + 2], last.explain, 'Ajoute les cubes de toutes les couches.', 'cm³')] }; }
  },
  // Volume décrit par ses couches
  c7() {
    if (Math.random() < 0.5) { const k = this._int(3, 6), c = this._int(6, 15); return this._num(`${this._ask} Un pavé contient ${k} couches de ${c} cubes. Quel est son volume ?`, k * c, [k + c, (k - 1) * c, k * c + c, c], `${k} × ${c} = ${k * c}`, 'Multiplie par le nombre de couches.', 'cm³'); }
    for (;;) { const k = this._int(3, 4), v = [this._int(2, 5)]; while (v.length < k) v.push(v[v.length - 1] + this._int(2, 6)); v.reverse(); const n = v.reduce((a, b) => a + b, 0); if (n > 48) continue;
      return this._num(`${this._ask} Un solide a ${k} couches. De bas en haut, elles contiennent ${v.slice(0, -1).join(', ')} et ${v[k - 1]} cubes. Quel est son volume ?`, n, [k * v[0], n - v[k - 1], v[0], n + 1], `${v.join(' + ')} = ${n}`, 'Ajoute les cubes des couches.', 'cm³'); }
  },
  // Comparer deux solides
  d7() {
    for (;;) {
      const mk = () => this._heap(this._int(2, 3), 2, this._int(2, 3), 5, 12), A = mk(), B = mk(), a = this.cubes(A), b = this.cubes(B), eq = Math.random() < 0.35; if (eq ? a !== b || JSON.stringify(A) === JSON.stringify(B) : a === b || Math.abs(a - b) > 3) continue;
      const O = ['Le solide A', 'Le solide B', 'Aucun : ils sont égaux', 'Impossible à savoir'], i = a > b ? 0 : b > a ? 1 : 2;
      return { ...LitKit._q('Les cubes sont tous identiques. Quel solide a le plus grand volume ?', O[i], O.filter((_, j) => j !== i), `Je compte tous les cubes, même les cubes cachés sous les autres. Solide A : ${a} cubes. Solide B : ${b} cubes.`), figure: this.solid([A, B]) };
    }
  },
  // Compléter pour obtenir un pavé
  e7() {
    for (;;) { const c = this._int(2, 4), r = this._int(2, 3), h = this._int(2, 3), H = this._heap(c, r, h, 5, 26), n = this.cubes(H), T = c * r * h, m = T - n; if (m < 2 || m === n || m > 14) continue;
      return { ...this._num(`On ajoute des cubes pour former un pavé de ${h} couches de ${c * r} cubes. Combien de cubes faut-il ajouter ?`, m, [T, n, m + 1, m - 1], `Le pavé contient ${h} × ${c * r} = ${T} cubes. Le solide en contient déjà ${n} : ${T} − ${n} = ${m}.`, 'Compte les cubes déjà posés.'), figure: this.solid([H]) }; }
  }
});
for (const kind of ['a5', 'b5', 'c5', 'd5', 'e5', 'a6', 'b6', 'c6', 'd6', 'e6', 'a7', 'b7', 'c7', 'd7', 'e7']) ExerciseGenerators.KINDS.medium.push({ grade: 1, cat: 'aire', make() { return AireKit.question(kind); } });
