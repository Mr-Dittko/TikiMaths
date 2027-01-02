/* ===== 2 · DATA MINI-PROBLÈMES DE 5e (Poerava et Teva). Aucun DOM. Même forme que js/2-stories.js ; validés par le propriétaire le 02/01/2027. ===== */
Object.assign(Stories.INFO, {
  compter: { t: 'Compter sans tout voir', who: 'a', g: 2, ch: 'prop', les: ['p7'] }, bassin: { t: 'Le bassin de soin', who: 'a', g: 2, ch: 'aire', les: ['av14', 'av13'] }, recepteurs: { t: 'Le récepteur en panne', who: 'a', g: 2, ch: 'ang', les: ['an15'] },
  courant: { t: 'Avec le courant', who: 'b', g: 2, ch: 'prop', les: ['p10'] }, mat: { t: 'Le mât', who: 'b', g: 2, ch: 'div', les: ['dv12'] }, rocher: { t: 'Le rocher sous l’eau', who: 'b', g: 2, ch: 'rel', les: ['r7', 'r10'] } });
Object.assign(Stories, {
  // [marquées, observées, marquées parmi les observées]
  MARKS: [[20, 40, 8], [20, 40, 5], [30, 50, 10], [24, 40, 8], [15, 30, 5], [25, 40, 5], [30, 42, 7], [20, 50, 5], [40, 36, 12], [25, 24, 6]],
  compter() {
    const [M, O, f] = this._p(this.MARKS), k = O / f, v = M * k, lim = v + this._p([-30, -20, 20, 30]), low = v < lim;
    return { text: `Poerava marque ${M} tortues, puis les relâche. Plus tard, elle en observe ${O} au hasard : ${f} sont marquées. S’il y a moins de ${lim} tortues dans le lagon, il faut renforcer la protection.`, scene: { k: 'compter', M, O, f },
      asks: [{ t: 'Faut-il renforcer la protection ?', c: ['Oui', 'Non'], a: low ? 0 : 1 }, { t: 'Combien y a-t-il de tortues dans le lagon, environ ?', v, u: '' }],
      hint: `Parmi les ${O} tortues observées, quelle part est marquée ? Et dans tout le lagon ?`, steps: [[`${f} tortues marquées sur ${O} observées : cela fait 1 marquée sur combien ?`, '1 marquée sur', k, ''], [`Dans tout le lagon, ${M} sont marquées. Combien y a-t-il de tortues, environ ?`, 'Dans le lagon', v, '']],
      sol: [`${O} ÷ ${f} = ${k} : 1 tortue sur ${k} est marquée.`, `On suppose que c’est pareil dans tout le lagon : ${M} × ${k} = ${v}`, `Il y a environ ${v} tortues. ${low ? `C’est moins de ${lim} : il faut renforcer la protection.` : `C’est plus de ${lim} : la protection suffit.`}`], idea: 'Les biologistes estiment ainsi une population sans compter tous les animaux.', w: M + O - f };
  },

  // [longueur, largeur, hauteur d'eau] en mètres, litres par minute
  POOLS: [[2, 1.5, 0.4, 20], [2, 1, 0.3, 20], [3, 2, 0.5, 50], [2.5, 2, 0.4, 40], [1.5, 1, 0.4, 20], [2, 2, 0.5, 25], [3, 1, 0.3, 30], [2, 1.2, 0.5, 30], [2.5, 1, 0.6, 50]],
  bassin() {
    const [a, b, h, q] = this._p(this.POOLS), V = Math.round(a * b * h * 1000) / 1000, L = Math.round(V * 1000), v = L / q, lim = v + this._p([-15, -10, 10, 15]), ok = lim > v, m = x => this.u(x, 'm'), mn = x => this.u(x, 'min');
    return { text: `Une tortue blessée arrive dans ${mn(lim)}. Poerava prépare un bassin vide de ${m(a)} sur ${m(b)}. Il faut ${m(h)} d’eau. Le robinet donne ${this.u(q, 'L')} d’eau par minute.`, scene: { k: 'bassin', a, b, h },
      asks: [{ t: 'Le bassin sera-t-il prêt à temps ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de minutes faut-il pour mettre l’eau ?', v, u: 'min' }],
      hint: 'Le robinet donne des litres. Combien de litres d’eau faut-il ?', steps: [['Quel est le volume d’eau, en mètres cubes ?', 'Volume', V, 'm³'], [`${this.u(1, 'm³')} contient ${this.u(1000, 'L')}. Combien de litres cela fait-il ?`, 'Litres', L, 'L']],
      sol: [`Volume : ${this._n(a)} × ${this._n(b)} × ${this._n(h)} = ${this.u(V, 'm³')}`, `${this._n(V)} × ${this._n(1000)} = ${this.u(L, 'L')}`, `Durée : ${this._n(L)} ÷ ${q} = ${mn(v)}`, ok ? 'Le bassin sera prêt à temps.' : 'Il ne sera pas prêt : il faut un deuxième tuyau.'], idea: 'Du volume aux litres, des litres aux minutes : on avance une grandeur à la fois.', w: v * 2 };
  },

  // Distance entre les récepteurs D, mesures a et b en km
  recepteurs() {
    let D, a, b; do { D = this._p([10, 11, 12, 13, 14, 15]); a = this._p([4, 5, 6, 7, 8, 9]); b = D - a + this._p([-3, -2, -1, 1, 2, 3]); } while (b < 2 || b >= D || a >= D || b === a); const v = D - a, ok = b > v, km = x => this.u(x, 'km');
    return { text: `Deux récepteurs sont à ${km(D)} l’un de l’autre. Ils cherchent la même tortue. Le premier indique qu’elle est à ${km(a)} de lui. Le deuxième indique qu’elle est à ${km(b)} de lui.`, scene: { k: 'recepteurs', D, a, b },
      asks: [{ t: 'Les deux mesures sont-elles possibles en même temps ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: `À ${km(a)} du premier récepteur, à quelle distance du deuxième est-elle, au minimum ?`, v, u: 'km' }],
      hint: `Trace le cercle de ${km(a)} autour du premier récepteur. Quel point est le plus près du deuxième ?`, steps: [[`Combien font ${a} + ${b} ?`, 'Somme des deux mesures', a + b, 'km'], ['Au plus près du deuxième récepteur, la tortue est entre les deux, sur la ligne droite. Quelle distance reste-t-il ?', 'Distance minimale', v, 'km']],
      sol: [`Au plus près, la tortue est entre les deux récepteurs : ${D} − ${a} = ${km(v)}.`, ok ? `${km(b)} est plus grand que ${km(v)} : c’est possible.` : `${km(b)} est plus petit que ${km(v)} : c’est impossible.`, ok ? `${a} + ${b} = ${a + b}, et ${a + b} > ${D} : le triangle existe.` : `${a} + ${b} = ${a + b}, et ${a + b} < ${D} : le triangle n’existe pas. Un récepteur se trompe.`], idea: 'Dans un triangle, deux côtés mis bout à bout dépassent toujours le troisième.', w: D };
  },

  // [distance en km, vitesse de la pirogue, vitesse du courant en km/h, demi-heures de jour possibles (non, oui)]
  CURRENTS: [[12, 6, 2, [8, 10]], [9, 6, 3, [6, 7, 9]], [12, 8, 4, [6, 7, 9]], [6, 4, 2, [6, 7, 9]], [16, 6, 2, [11, 13]], [8, 6, 2, [7]], [15, 8, 2, [9]]],
  courant() {
    const [d, v, c, H] = this._p(this.CURRENTS), up = d * 60 / (v + c), dn = d * 60 / (v - c), tot = up + dn, hh = this._p(H), lim = hh * 30, ok = lim > tot, mn = x => this.u(x, 'min'), kh = x => this.u(x, 'km/h'), day = `${this.u(Math.floor(hh / 2), 'h')}${hh % 2 ? `\u00a0${this.u(30, 'min')}` : ''}`;
    return { text: `Teva va sur une île à ${this.u(d, 'km')}, puis revient aussitôt. Sans courant, sa pirogue avance à ${kh(v)}. Le courant ajoute ${kh(c)} à l’aller et enlève ${kh(c)} au retour. Il reste ${day} de jour.`, scene: { k: 'courant', d, v, c },
      asks: [{ t: 'Rentrera-t-il avant la nuit ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de minutes dure l’aller-retour ?', v: tot, u: 'min' }],
      hint: 'L’aller et le retour durent-ils le même temps ? Étudie-les l’un après l’autre.', steps: [['À quelle vitesse avance-t-il à l’aller ?', 'Aller', v + c, 'km/h'], ['Combien de minutes dure l’aller ?', 'Durée', up, 'min'], ['À quelle vitesse avance-t-il au retour ?', 'Retour', v - c, 'km/h'], ['Combien de minutes dure le retour ?', 'Durée', dn, 'min']],
      sol: [`Aller, à ${kh(v + c)} : ${d} ÷ ${v + c} × 60 = ${mn(up)}`, `Retour, à ${kh(v - c)} : ${d} ÷ ${v - c} × 60 = ${mn(dn)}`, `En tout : ${up} + ${dn} = ${mn(tot)}`, `${ok ? 'Il rentre avant la nuit' : 'Il ne rentre pas avant la nuit'} : il reste ${mn(lim)} de jour.`], idea: 'Le courant ne se compense pas : il ralentit Teva plus longtemps qu’il ne l’aide.', w: 2 * d * 60 / v };
  },

  // [un équipage passe tous les a jours, l'autre tous les b jours, jours avant de se retrouver]
  CREWS: [[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [10, 15, 30], [6, 10, 30], [4, 10, 20], [9, 12, 36]],
  mat() {
    const [a, b, v] = this._p(this.CREWS), lim = v + this._p([-4, -3, 3, 5]), ok = lim > v, j = x => this.u(x, 'jours');
    return { text: `Pour changer son mât, Teva a besoin de deux équipages ensemble. L’un passe tous les ${j(a)}, l’autre tous les ${j(b)}. Ils sont là aujourd’hui, mais le mât arrive demain. L’ancien tient encore ${j(lim)}.`, scene: { k: 'mat', a, b, v },
      asks: [{ t: 'L’ancien mât tiendra-t-il jusqu’à leur retour ensemble ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Dans combien de jours les deux équipages seront-ils de nouveau ensemble ?', v, u: 'jours' }],
      hint: 'Écris les jours où chaque équipage passe. Quand ont-ils un jour en commun ?', steps: [[`Le premier équipage passe dans ${a} jours, puis dans ${2 * a} jours. Et la fois suivante ?`, 'Premier, 3e passage', 3 * a, 'jours'], [`Le deuxième passe dans ${b} jours. Et la fois suivante ?`, 'Deuxième, 2e passage', 2 * b, 'jours']],
      sol: [`Premier : ${Array.from({ length: v / a }, (_, i) => a * (i + 1)).join(', ')}`, `Deuxième : ${Array.from({ length: v / b }, (_, i) => b * (i + 1)).join(', ')}`, `Ils se retrouvent dans ${j(v)}.`, ok ? `Le mât tient encore ${j(lim)} : Teva peut attendre.` : `Le mât ne tient que ${j(lim)} : Teva doit trouver d’autres bras avant.`], idea: 'Deux évènements réguliers se retrouvent au premier multiple commun.', w: a * b === v ? a + b : a * b };
  },

  // Hauteurs en mètres par rapport au zéro de la carte
  rocher() {
    const one = x => Math.round(x * 10) / 10; let R, M; do { R = this._p([-0.7, -0.8, -0.9, -1.1, -1.2, -1.3]); M = this._p([-0.4, -0.3, -0.2, 0.1, 0.2, 0.3]); } while (M - R < 0.45 || M - R > 1.15);
    const v = one(M - R), need = one(v + this._p([-0.2, -0.1, 0.1, 0.2])), ok = v > need, m = x => this.u(x, 'm'), up = M > 0, abs = x => this._n(Math.abs(x));
    return { text: `Sur la carte, les hauteurs se lisent à partir du niveau zéro. Le haut d’un rocher est à ${m(R)} et la surface de la mer à ${up ? '+' : ''}${m(M)}. La pirogue de Teva a besoin de ${m(need)} d’eau.`, scene: { k: 'rocher', R, M },
      asks: [{ t: 'Teva peut-il passer au-dessus du rocher ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Quelle hauteur d’eau y a-t-il au-dessus du rocher ?', v, u: 'm' }],
      hint: 'Dessine une droite verticale. Place le zéro, le rocher et la mer.', steps: [['Du haut du rocher au niveau zéro, combien de mètres y a-t-il ?', 'Du rocher au zéro', -R, 'm'], ['Du niveau zéro à la surface de la mer, combien de mètres y a-t-il ?', 'Du zéro à la mer', Math.abs(M), 'm']],
      sol: [`Hauteur d’eau : ${this._n(M)} − (${this._n(R)}) = ${this._n(M)} + ${abs(R)} = ${m(v)}`, `La pirogue a besoin de ${m(need)}.`, ok ? 'Il y a assez d’eau : Teva peut passer.' : 'Il n’y a pas assez d’eau : Teva contourne le rocher ou attend la marée haute.'], idea: 'La distance entre deux niveaux est une différence : le plus haut moins le plus bas.', w: one(-R - M) };
  }
});
