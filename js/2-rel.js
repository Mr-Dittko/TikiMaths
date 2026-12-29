/* ===== 2 · DATA/GÉNÉRATEUR « NOMBRES RELATIFS » 5e (leçons r1 à r10). Aucun DOM.
   Kinds : translate, sign (r1) · read, place (r2) · opposite (r3) · compare, rank, extreme (r4 ; extreme : évaluation) · coords, point (r5) · add (r6) · sub (r7)
   · paren, simplify (r8) · chain (r9) · problem (r10).
   Toujours 4 choix différents. `figure` = dessin de l'énoncé ({ m: 'draw', axis | plane }). `subs` = étapes à choix (pages « À toi »).
   Valeurs et corrections : docs/contenu/relatifs_lot1_5e.md et relatifs_lot1_corrections.md. */
const RelKit = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _r(v) { return Math.round(v * 100) / 100 || 0; },
  _nf: new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }),   // un seul formateur : toLocaleString en crée un à chaque appel (lent)
  _n(v) { return this._nf.format(this._r(v)).replace('-', '−'); },
  _s(v) { return v > 0 ? '+' + this._n(v) : this._n(v); },          // avec signe
  _par(v) { return `(${this._s(v)})`; },                             // (+3), (−5)
  _neg(v) { return v < 0 ? `(${this._n(v)})` : this._n(v); },
  _mix(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); },
  // bonne réponse + les 3 premières mauvaises différentes, mélangées
  _choices(right, wrongs) {
    const list = [right];
    for (const w of wrongs) if (list.length < 4 && !list.includes(w)) list.push(w);
    const choices = this._mix(list);
    return { choices, answerIndex: choices.indexOf(right) };
  },
  _num(right, wrongs, unit) {
    const w = v => this._n(v) + (unit ? ' ' + this._unit(v, unit) : '');
    return this._choices(w(right), wrongs.map(w));
  },
  _unit(v, unit) { return unit === 'points' && Math.abs(v) < 2 ? 'point' : unit; },   // « 1 point », « −1,5 point », « 2 points »
  // Espaces insécables : un signe reste avec son nombre, une ponctuation avec son mot, une comparaison entière sur une ligne
  tie(s) {
    return String(s).replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/([+−×÷=<>]) (?=[(\d−⟦]|\[\[|<strong>[\d−])/g, '$1\u00a0').replace(/ (?=<strong>[+−]<)/g, '\u00a0')
      .replace(/(?<![<>]\s−?[\d,]*)(−?\d[\d,]*) ([<>])\u00a0(−?\d[\d,]*)(?! ?[<>\d])/g, '$1\u00a0$2\u00a0$3').replace(/(\d) (?=°C|€|(?:m|ans|points?)(?![a-zà-ÿ]))/g, '$1\u00a0');
  },
  _sub(t, right, wrongs, e) { const c = this._choices(right, wrongs); return { t, choices: c.choices, right: c.answerIndex, e }; },
  _last(t, q) { return { t, choices: q.choices, right: q.answerIndex, e: q.explain }; },

  // ----- Droite graduée : quel point, à quelle abscisse -----
  _LINES: [
    { step: 1, min: -8, max: 6, xs: [-7, -6, -5, -4, -3, -2, -1, 2, 3, 4, 5] },
    { step: 0.5, min: -5, max: 3, xs: [-4.5, -3.5, -2.5, -1.5, -0.5, 1.5, 2.5] },
    { step: 0.2, min: -3, max: 3, xs: [-2.8, -2.6, -2.4, -2.2, -1.8, -1.6, -1.4, -1.2, -0.8, -0.6, -0.4, 1.4, 2.2, 2.4] }
  ],
  _line(fine) {   // 70 % de négatifs au moins ; `fine` : pas de 0,5 ou 0,2 seulement (évaluation)
    const L = this._p(fine ? this._LINES.slice(1) : this._LINES), wantNeg = Math.random() < 0.75, xs = L.xs.filter(x => (x < 0) === wantNeg);
    return { ...L, x: this._p(xs) };
  },
  // step 1 : seuls 0 et 1 sont écrits (sinon on lirait la réponse)
  _axis(L, points) { return { m: 'draw', axis: { min: L.min, max: L.max, step: L.step, only01: L.step === 1, pts: points } }; },
  // ----- Repère -----
  _coord() {
    const V = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
    for (;;) { const x = this._p(V), y = this._p(V); if (Math.abs(x) !== Math.abs(y) && (x < 0 || y < 0)) return [x, y]; }
  },
  _co(x, y) { return `(${this._n(x)} ; ${this._n(y)})`; },

  _build: {
    translate() {
      const neg = Math.random() < 0.5, kind = this._p(['temp', 'sea', 'floor', 'date']);
      const A = kind === 'floor' ? this._p([1, 2, 3, 4, 5]) : kind === 'date' ? this._p([44, 52, 63, 100, 212, 476]) : this._p([2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 18, 20, 25]);
      const c = {
        temp: { unit: '°C', p: `Il fait ${A} °C ${neg ? 'en dessous' : 'au-dessus'} de zéro. Quel nombre relatif représente cette température ?` },
        sea: { unit: 'm', p: neg ? `Un sous-marin navigue à ${A} m sous le niveau de la mer. Quel nombre relatif représente son altitude ?` : `Un phare s’élève à ${A} m au-dessus du niveau de la mer. Quel nombre relatif représente son altitude ?` },
        floor: { unit: '', p: neg ? `Une voiture est au ${A === 1 ? '1er' : A + 'e'} sous-sol. Le rez-de-chaussée est le niveau 0. Quel nombre relatif représente cet étage ?` : `Un bureau est au ${A === 1 ? '1er' : A + 'e'} étage. Le rez-de-chaussée est le niveau 0. Quel nombre relatif représente cet étage ?` },
        date: { unit: '', p: `Un événement a eu lieu en ${A} ${neg ? 'avant' : 'après'} J.-C. Quel nombre relatif représente cette année ?` }
      }[kind];
      const right = neg ? -A : A;
      return { prompt: c.p, ...this._choices(this._s(right) + (c.unit ? ' ' + c.unit : ''), [-right, right < 0 ? -(A + 10) : A + 10, 0].map(v => this._s(v) + (c.unit ? ' ' + c.unit : ''))),
        explain: neg ? `Une valeur en dessous de zéro se note avec le signe moins : ${this._s(right)}.` : `Une valeur au-dessus de zéro est positive : ${this._s(right)}.` };
    },

    sign() {
      const x = Math.random() < 0.2 ? 0 : this._p([-12, -8, -3.5, -2, -0.4, 0.6, 3, 4.5, 9, 15]);
      const C = { n: 'Il est strictement négatif.', p: 'Il est strictement positif.', z: 'Il est à la fois positif et négatif.', no: 'Il n’est ni positif ni négatif.' };
      const right = x === 0 ? C.z : x < 0 ? C.n : C.p;
      return { prompt: `Que peut-on dire du nombre ${this._n(x)} ?`, sig: `|${x}`, ...this._choices(right, Object.values(C)),
        explain: x === 0 ? 'Le nombre 0 est le seul nombre à la fois positif et négatif : il n’est ni strictement positif ni strictement négatif.' : `${this._n(x)} est différent de 0 et ${x < 0 ? 'inférieur' : 'supérieur'} à 0.` };
    },

    read(o = {}) {
      const L = this._line(o.fine), x = L.x, P = L.step, n = Math.trunc(Math.abs(x)), f = this._r(Math.abs(x) - n), side = x < 0 ? -1 : 1;
      const wrongs = [f ? this._r(side * (n - f)) : -x, -x, this._r(x + side * P), this._r(x - side * P), this._r(x + side), this._r(x - side)];
      const ctx = this._p(['Quelle est l’abscisse du point M ?', 'Sur cette droite graduée, quelle est l’abscisse du point M ?', 'Lis l’abscisse du point M.']);
      const q = { prompt: ctx, figure: this._axis(L, [{ x, l: 'M' }]), ...this._num(x, wrongs),
        explain: `Un intervalle vaut ${this._n(P)}. M est à ${x < 0 ? 'gauche' : 'droite'} de 0 : son abscisse est ${this._n(x)}.` };
      q.subs = [this._sub('Quelle est la valeur d’un intervalle entre deux graduations ?', this._n(P), [1, 0.5, 0.2, 0.1, 2].map(v => this._n(v)), `Un intervalle vaut ${this._n(P)}.`), this._last('Quelle est l’abscisse du point M ?', q)];
      return q;
    },

    place(o = {}) {
      const L = this._line(o.fine), x = L.x, pts = [x];
      for (const v of this._mix([-x, x + 1, x - 1, x + 2, x - 2, 1 - x, -1 - x, x + 3, x - 3])) {
        const w = this._r(v);
        if (pts.length < 4 && w >= L.min && w <= L.max && w !== 0 && pts.every(p => Math.abs(p - w) >= 0.6)) pts.push(w);
      }
      pts.sort((a, b) => a - b);
      const names = ['A', 'B', 'C', 'D'], right = 'Le point ' + names[pts.indexOf(x)];
      return { prompt: `Quel point a pour abscisse ${this._n(x)} ?`, figure: this._axis(L, pts.map((p, i) => ({ x: p, l: names[i] }))),
        choices: names.map(c => 'Le point ' + c), answerIndex: names.map(c => 'Le point ' + c).indexOf(right),
        explain: `Un intervalle vaut ${this._n(L.step)}. L’abscisse ${this._n(x)} se place à ${x < 0 ? 'gauche' : 'droite'} de 0.` };
    },

    opposite(o = {}) {
      const way = this._p(o.noDouble ? ['opp', 'dist'] : ['opp', 'dist', 'double']);
      const X = [-14, -12, -11, -8.5, -7, -5.2, -4.2, -3, -2.5, -1.8, -0.8, 2.5, 4, 6.3, 9, 11];
      const pool = way === 'double' || (way === 'dist' && Math.random() < 0.75) ? X.filter(v => v < 0) : X;
      const x = this._p(pool), a = Math.abs(x), right = way === 'dist' ? a : -x;
      const wrongs = [way === 'dist' ? -a : x, 0, this._r(right + 1), this._r(right - 1)];
      const prompt = way === 'opp' ? `Quel est l’opposé de ${this._n(x)} ?` : way === 'dist' ? `Quelle est la distance à zéro (valeur absolue) de ${this._n(x)} ?` : `À quel nombre est égal −(${this._n(x)}) ?`;
      return { prompt, ...this._num(right, wrongs),
        explain: way === 'dist' ? `Une distance à zéro est toujours positive : celle de ${this._n(x)} est ${this._n(a)}.` : `Deux nombres opposés ont une somme égale à 0 : l’opposé de ${this._n(x)} est ${this._n(-x)}.` };
    },

    compare(o = {}) {
      const kind = this._p(o.dec ? [2, 2, 3] : [1, 1, 2, 2, 3]);
      let a, b;
      if (kind === 1) { const V = [-15, -12, -9, -8, -6, -5, -3, -2, -1]; do { a = this._p(V); b = this._p(V); } while (a === b); }
      else if (kind === 2) [a, b] = this._mix(this._p([[-4.2, -4.15], [-2.7, -2.35], [-1.8, -1.25], [-6.4, -6.09], [-3.5, -3.12], [-0.9, -0.45], [-5.1, -5.08], [-7.3, -7.25]]));
      else [a, b] = this._mix([this._p([-25, -18, -12, -9]), this._p([1, 2, 3])]);
      const A = this._n(a), B = this._n(b), right = `${A} ${a < b ? '<' : '>'} ${B}`;
      const where = this._p([`Compare ${A} et ${B}.`, `On relève ${A} °C à Lille et ${B} °C à Nancy. Quelle comparaison est vraie ?`, `Quelle comparaison est vraie entre ${A} et ${B} ?`]);
      const q = { prompt: where, ...this._choices(right, [`${A} ${a < b ? '>' : '<'} ${B}`, `${A} = ${B}`, 'On ne peut pas les comparer']),
        explain: kind === 3 ? `Un nombre strictement négatif est inférieur à un nombre strictement positif : ${right}.` : `Entre deux nombres négatifs, le plus grand a la plus petite distance à zéro : ${right}.` };
      q.subs = [this._sub(`${A} et ${B} sont-ils de même signe ?`, kind === 3 ? 'Non, de signes contraires' : 'Oui, de même signe', [kind === 3 ? 'Oui, de même signe' : 'Non, de signes contraires'], kind === 3 ? 'L’un est négatif, l’autre positif.' : 'Ils sont tous les deux négatifs.'),
        this._last('Quelle comparaison est vraie ?', q)];
      return q;
    },

    // Le plus grand ou le plus petit de 4 nombres ; deux ont la même partie entière (−2,5 et −2,15 : piège de lecture)
    extreme() {
      const max = Math.random() < 0.5, n = this._p(max ? [1, 2, 3, 4, 5] : [6, 7, 8, 9]), d = this._p([3, 4, 5, 6]), e = this._p([12, 15, 18, 25]), far = -(n + d / 10), near = -(n + e / 100);
      const rest = max ? [-(n + this._p([1, 2, 3])), -(n + this._p([4, 5, 7, 10]))] : [-this._p([1, 2, 3, 4]), this._p([1, 2, 3, 5, 7, 10, 12])], right = max ? near : far, all = [near, far, ...rest];
      return { prompt: `Quel est le plus ${max ? 'grand' : 'petit'} de ces nombres ?`, sig: `|${[...all].sort()}`, ...this._num(right, all.filter(v => v !== right)),
        explain: max ? `Tous ces nombres sont négatifs : le plus grand est le plus proche de 0. C’est ${this._n(right)}.` : `Le plus petit est le plus à gauche sur la droite graduée. C’est ${this._n(right)}.` };
    },

    rank() {
      // deux négatifs de même partie entière, un négatif plus éloigné de 0, puis 0 ou un positif
      const n = this._p([1, 2, 3, 4, 5]), set = [-(n + this._p([1, 2, 3, 5])), -(n + this._p([3, 4, 5]) / 10), -(n + this._p([12, 15, 25]) / 100), this._p([0, 0.5, 1, 2.1, 3, 4])];
      const up = Math.random() < 0.5, sorted = [...set].sort((a, b) => (up ? a - b : b - a)), sep = up ? ' < ' : ' > ';
      const w = l => l.map(v => this._n(v)).join(sep);
      const byDist = [...set].sort((a, b) => (up ? Math.abs(a) - Math.abs(b) : Math.abs(b) - Math.abs(a)));
      const swapped = [sorted[1], sorted[0], sorted[2], sorted[3]], reversed = [...sorted].reverse(), mid = [sorted[0], sorted[2], sorted[1], sorted[3]];
      return { prompt: `Quelle liste est rangée dans l’ordre ${up ? 'croissant' : 'décroissant'} ?`, sig: `|${set}`, ...this._choices(w(sorted), [w(byDist), w(swapped), w(reversed), w(mid)]),
        explain: `Sur une droite graduée, on lit les nombres de gauche à droite dans l’ordre croissant. Ici : ${w(sorted)}.` };
    },

    coords() {
      const [x, y] = this._coord();
      const right = this._co(x, y), wrongs = [[y, x], [-x, y], [x, -y], [-y, x], [-x, -y], [y, -x]].map(([a, b]) => this._co(a || 0, b || 0));
      const q = { prompt: this._p(['Quelles sont les coordonnées du point M ?', 'Sur la carte d’un jeu vidéo, un trésor est en M. Quelles sont ses coordonnées ?', 'Sur ce plan d’un parc, un banc est en M. Quelles sont ses coordonnées ?']),
        figure: { m: 'draw', plane: { r: 5, pts: [{ x, y, l: 'M' }] } }, ...this._choices(right, wrongs),
        explain: `On lit d’abord l’abscisse (axe horizontal) : ${this._n(x)}. Puis l’ordonnée (axe vertical) : ${this._n(y)}.` };
      const V = v => this._n(v), others = v => [-v, v + 1, v - 1, -v + 1].map(t => V(t || 0));
      q.subs = [this._sub('Quelle est l’abscisse de M (axe horizontal) ?', V(x), [V(y), ...others(x), V(x + 2)], `L’abscisse de M est ${V(x)}.`),
        this._sub('Quelle est l’ordonnée de M (axe vertical) ?', V(y), [V(x), ...others(y), V(y + 2)], `L’ordonnée de M est ${V(y)}.`)];
      return q;
    },

    point() {
      const [x, y] = this._coord(), pts = [[x, y]];
      for (const [a, b] of this._mix([[y, x], [-x, y], [x, -y], [-y, x], [-x, -y], [y, -x]]))
        if (pts.length < 4 && !pts.some(p => p[0] === (a || 0) && p[1] === (b || 0))) pts.push([a || 0, b || 0]);
      const order = this._mix(pts), names = ['A', 'B', 'C', 'D'], choices = names.map(c => 'Le point ' + c);
      return { prompt: `Quel point a pour coordonnées ${this._co(x, y)} ?`,
        figure: { m: 'draw', plane: { r: 5, pts: order.map((p, i) => ({ x: p[0], y: p[1], l: names[i] })) } },
        choices, answerIndex: order.findIndex(p => p[0] === x && p[1] === y),
        explain: `L’abscisse ${this._n(x)} se lit sur l’axe horizontal, puis l’ordonnée ${this._n(y)} sur l’axe vertical.` };
    },

    add() {
      const same = Math.random() < 0.5;
      let a, b;
      for (;;) {
        if (same) { const V = [-9, -8, -7, -6, -5, -4, -3, -2.5, -1.5]; a = this._p(V); b = this._p(V); }
        else [a, b] = this._mix([this._p([-12, -11, -9, -8, -7, -6, -5, -4, -3.5]), this._p([2, 3, 4, 5, 6, 7, 8, 9, 2.5])]);
        if (Math.abs(a) !== Math.abs(b)) break;
      }
      const R = this._r(a + b), big = this._r(Math.abs(a) + Math.abs(b)), gap = this._r(Math.abs(Math.abs(a) - Math.abs(b))), sg = R < 0 ? -1 : 1;
      const way = this._p(['calc', 'calc', 'game', 'temp']);
      const prompt = way === 'calc' ? `Calcule : ${this._par(a)} + ${this._par(b)}.`
        : way === 'game' ? `Un joueur fait ${this._s(a)} ${this._unit(a, 'points')}, puis ${this._s(b)} ${this._unit(b, 'points')}. Quel est son bilan ?`
          : `Il fait ${this._n(a)} °C. La température varie ensuite de ${this._s(b)} °C. Quelle est la nouvelle température ?`;
      const unit = way === 'temp' ? '°C' : way === 'game' ? 'points' : '';
      const wrongs = same ? [-R, -gap, gap] : [-R, sg * big, -sg * big];
      const q = { prompt, ...this._num(R, wrongs, unit),
        explain: same ? `Même signe : on garde le signe et on additionne les distances à zéro. On obtient ${this._n(R)}.`
          : `Signes contraires : on garde le signe de la plus grande distance à zéro et on soustrait les distances à zéro. On obtient ${this._n(R)}.` };
      q.subs = [this._sub('Quel sera le signe du résultat ?', R < 0 ? 'Négatif (−)' : 'Positif (+)', [R < 0 ? 'Positif (+)' : 'Négatif (−)'], same ? `Même signe : on garde ce signe. Le résultat est ${R < 0 ? 'négatif' : 'positif'}.` : `Signes contraires : ${this._n(Math.abs(a) > Math.abs(b) ? a : b)} a la plus grande distance à zéro. Le résultat est ${R < 0 ? 'négatif' : 'positif'}.`), this._last('Quel est le résultat ?', q)];
      return q;
    },

    sub(o = {}) {
      const dec = !o.e4 && Math.random() < 0.3;
      let a, b;
      for (;;) {
        if (o.e4) {   // évaluation 4e : valeurs de la révision
          a = this._p([-9, -7.5, -6, -4.5, -3, 2.5, 4]); b = this._p([-8, -6.5, -5, -3.5, -2, 5.5, 7]);
          if (Math.abs(a) !== Math.abs(b)) break; continue;
        }
        const k = this._p([1, 2, 3, 4]);
        if (k === 1) { a = this._p([2, 3, 4, 5, 6]); b = this._p([7, 8, 9, 11, 12]); }
        else if (k === 2) { a = this._p([2, 3, 4, 5, 6, 7]); b = this._p([-8, -7, -6, -5, -4, -3, -2]); }
        else if (k === 3) { a = this._p([-9, -8, -7, -6, -5, -4, -3]); b = this._p([2, 3, 4, 5, 6, 7]); }
        else { a = this._p([-10, -9, -8, -7, -6, -5, -4, -3]); b = this._p([-9, -8, -7, -6, -5, -4, -3, -2]); }
        if (dec) { const d = this._p([0.5, 0.2, 0.4]); a = this._r(a + Math.sign(a) * 0.5); b = this._r(b + Math.sign(b) * d); }
        if (Math.abs(a) !== Math.abs(b)) break;
      }
      const R = this._r(a - b), way = this._p(['calc', 'calc', 'temp', 'alt']);
      const calc = `${this._par(a)} − ${this._par(b)}`;
      const prompt = way === 'calc' ? `Calcule : ${calc}.`
        : way === 'temp' ? `Aujourd’hui il fait ${this._n(a)} °C, hier il faisait ${this._n(b)} °C. Calcule la différence : ${calc}.`
          : `Un point est à ${this._n(a)} m, un autre à ${this._n(b)} m. Calcule la différence d’altitude : ${calc}.`;
      const unit = way === 'temp' ? '°C' : way === 'alt' ? 'm' : '';
      const q = { prompt, ...this._num(R, [this._r(a + b), this._r(b - a), this._r(-a - b)], unit),
        explain: `Soustraire ${this._par(b)} revient à ajouter son opposé ${this._par(-b)} : ${this._par(a)} + ${this._par(-b)} = ${this._n(R)}.` };
      q.subs = [this._sub(`Quel est l’opposé du nombre soustrait ${this._par(b)} ?`, this._s(-b), [this._s(b), '0', this._s(this._r(-b + 1))], `L’opposé de ${this._s(b)} est ${this._s(-b)}.`),
        this._last(`Calcule : ${this._par(a)} + ${this._par(-b)}.`, q)];
      return q;
    },

    paren() {
      const V = [2, 3, 4, 5, 6, 7, 8], a = this._p(V); let b; do { b = this._p([2, 3, 4, 5, 6, 7, 9]); } while (b === a);
      const need = () => this._p([`${a} + (−${b})`, `${a} − (−${b})`, `${a} − (+${b})`, `−(−${b})`]);
      const free = () => this._mix([`(−${a}) + ${b}`, `(+${a}) − ${b}`, `(−${a}) − ${b}`]);
      const c = this._p([2, 3, 4, 5].filter(v => v !== a && v !== b)), A = b + c + a, SAME = 'Non : sans elles, le résultat est le même.', DIFF = 'Oui : sans elles, le résultat change.';
      if (Math.random() < 0.3) {   // parenthèses autour d'un calcul : a − (b + c), a − (b − c), a + (b + c)
        const minus = Math.random() < 0.65, [hi, lo] = b > c ? [b, c] : [c, b], [expr, no] = !minus ? [`${A} + (${b} + ${c})`, `${A} + ${b} + ${c}`] : Math.random() < 0.5 ? [`${A} − (${b} + ${c})`, `${A} − ${b} + ${c}`] : [`${A} − (${hi} − ${lo})`, `${A} − ${hi} − ${lo}`];
        const v = !minus ? A + b + c : expr.includes('+') ? A - b - c : A - hi + lo, w = !minus ? v : expr.includes('+') ? A - b + c : A - hi - lo;
        return { prompt: `Dans ${expr}, les parenthèses sont-elles indispensables ?`,
          ...this._choices(minus ? DIFF : SAME, [minus ? SAME : DIFF, 'Oui : elles séparent deux signes qui se suivent.', 'Non : on peut toujours supprimer des parenthèses.']),
          explain: `Avec les parenthèses : ${expr} = ${v}. Sans elles : ${no} = ${w}.` };
      }
      if (Math.random() < 0.35) {
        const right = need(), others = free();
        return { prompt: 'Dans quelle expression les parenthèses sont-elles indispensables ?', sig: `|${right}|${others[0]}`, ...this._choices(right, others),
          explain: `Dans ${right}, les parenthèses séparent deux signes qui se suivent.` };
      }
      const yes = Math.random() < 0.5, expr = yes ? need() : free()[0];
      const Y = 'Oui : elles séparent deux signes qui se suivent.', N = 'Non : le nombre est au début, aucun signe ne le précède.';
      const wrongs = yes ? ['Non : on peut toujours supprimer des parenthèses.', 'Non : il n’y a qu’une seule opération.', 'Oui : tout nombre négatif doit être entre parenthèses.']
        : [Y, 'Oui : tout nombre négatif doit être entre parenthèses.', 'Non : le résultat est positif.'];
      return { prompt: this._p([`Dans ${expr}, les parenthèses sont-elles indispensables ?`, `Observe ${expr}. Les parenthèses sont-elles indispensables ?`]), ...this._choices(yes ? Y : N, wrongs),
        explain: yes ? 'Deux signes ne s’écrivent jamais côte à côte : les parenthèses sont indispensables.' : 'Au début d’une expression, aucun signe ne précède le nombre : les parenthèses ne sont pas indispensables.' };
    },

    simplify() {
      let a, b, c, o1, o2;
      do {
        a = this._p([-7, -5, -4, -3, 4, 6, 8]); b = this._p([-9, -6, -5, -2, 3, 5, 7]); c = this._p([-8, -4, -3, 2, 6, 9]);
        o1 = this._p(['+', '−']); o2 = this._p(['+', '−']);
      } while (new Set([a, b, c].map(Math.abs)).size < 3 || (o1 === '+' && o2 === '+') || (b > 0 && c > 0));
      const eff = (o, v) => ((o === '−') !== (v < 0) ? '−' : '+'), flip = s => (s === '+' ? '−' : '+');
      const s1 = eff(o1, b), s2 = eff(o2, c), w = (x, y) => `${this._n(a)} ${x} ${Math.abs(b)} ${y} ${Math.abs(c)}`, right = w(s1, s2);
      const q = { prompt: `Quelle est l’écriture simplifiée de ${this._par(a)} ${o1} ${this._par(b)} ${o2} ${this._par(c)} ?`,
        ...this._choices(right, [w(flip(s1), s2), w(s1, flip(s2)), w(flip(s1), flip(s2))]),
        explain: `Deux signes identiques qui se suivent donnent +, deux signes contraires donnent − : ${right}.` };
      q.subs = [[o1, b, s1], [o2, c, s2]].map(([o, v, s]) => this._sub(`Comment se simplifie ${o} ${this._par(v)} ?`, `${s} ${Math.abs(v)}`, [`${flip(s)} ${Math.abs(v)}`], `${o} ${this._par(v)} s’écrit ${s} ${Math.abs(v)}.`));
      q.subs.push(this._last('Quelle est l’écriture simplifiée de toute l’expression ?', q));
      for (const s of q.subs) s.as = 'bare';   // réponse écrite : sans parenthèses, sans calculer
      return q;
    },

    chain() {
      const half = Math.random() < 0.3, pos = [this._p([2, 3, 4, 5, 6, 7, 8, 9]), this._p([2, 3, 4, 5, 6, 7, 8, 9])], neg = [this._p([2, 3, 4, 5, 6, 7, 8, 9]), this._p([2, 3, 4, 5, 6, 7, 8, 9])];
      if (half) { pos[0] += 0.5; neg[0] += 0.5; neg[1] += 0.5; }
      const Sp = this._r(pos[0] + pos[1]); let Sn = this._r(neg[0] + neg[1]);
      if (Sp === Sn) { neg[1] += 1; Sn = this._r(Sn + 1); }
      const R = this._r(Sp - Sn), terms = this._mix([pos[0], pos[1], -neg[0], -neg[1]]);
      const flat = terms.map((v, i) => (i ? `${v < 0 ? '−' : '+'} ${this._n(Math.abs(v))}` : this._n(v))).join(' ');
      const withPar = terms.map((v, i) => (i === 2 ? `− ${this._par(-v)}` : (i ? '+ ' : '') + this._par(v))).join(' ');
      const way = this._p(['flat', 'par', 'score']);
      const prompt = way === 'flat' ? `Calcule : ${flat}.` : way === 'par' ? `Simplifie puis calcule : ${withPar}.`
        : `Sur 4 manches, un joueur marque ${terms.map(v => this._s(v)).join(' ; ')} points. Quel est son total ?`;
      const sg = R < 0 ? -1 : 1;
      const q = { prompt, ...this._num(R, [-R, this._r(sg * (Sp + Sn)), this._r(R + 2 * (Math.abs(R) === 1 ? Math.sign(R) : this._p([-1, 1])))], way === 'score' ? 'points' : ''),
        explain: `Les termes positifs font ${this._n(Sp)}, les termes négatifs font ${this._n(-Sn)} : ${this._n(Sp)} − ${this._n(Sn)} = ${this._n(R)}.` };
      q.subs = [this._sub('Quelle est la somme des termes positifs ?', this._s(Sp), [this._s(-Sp), this._s(Sn), this._s(this._r(Sp + 1)), this._s(this._r(Sp - 1))], `La somme des positifs est ${this._s(Sp)}.`),
        this._sub('Quelle est la somme des termes négatifs ?', this._s(-Sn), [this._s(Sn), this._s(-Sp), this._s(this._r(-Sn - 1)), this._s(this._r(-Sn + 1))], `La somme des négatifs est ${this._s(-Sn)}.`),
        this._last('Quel est le résultat final ?', q)];
      return q;
    },

    problem(o = {}) {
      const way = o.temp ? 'gapT' : this._p(['gapT', 'gapS', 'gapD', 'endT', 'endE', 'endA']);
      let a, b, prompt, unit;
      if (way.startsWith('gap')) {
        if (way === 'gapT') { a = this._p([-12, -10, -8, -7, -6, -5, -4, -3]); b = this._p([2, 3, 4, 5, 6, 7, 8, 9]); unit = '°C'; prompt = `Ce matin il faisait ${this._n(a)} °C. Cet après-midi il fait ${this._n(b)} °C. De combien de degrés la température a-t-elle augmenté ?`; }
        else if (way === 'gapS') { a = this._p([-45, -38, -32, -28, -25, -20]); b = this._p([-15, -12, -10, -8, -5]); unit = 'm'; prompt = `Un sous-marin passe d’une altitude de ${this._n(a)} m à une altitude de ${this._n(b)} m. De combien de mètres est-il remonté ?`; }
        else {
          do { a = this._p([-384, -287, -106, -100, -70, -63]); b = a + this._p([45, 52, 56, 62, 68, 72, 75]); } while (b >= 0);
          unit = 'ans'; prompt = `Un savant est né en ${-a} avant J.-C. et mort en ${-b} avant J.-C. Combien d’années a-t-il vécu ?`;
        }
        const R = b - a, q = { prompt, ...this._num(R, [Math.abs(a + b), a - b, Math.abs(Math.abs(b) - Math.abs(a)), Math.abs(a) + Math.abs(b), R + 2, R - 2], unit),
          explain: `On soustrait la valeur de départ à la valeur d’arrivée : ${this._par(b)} − ${this._par(a)} = ${this._n(R)}.` };
        q.subs = [this._calc('Quel calcul donne le résultat ?', `${this._par(b)} − ${this._par(a)}`, [`${this._par(b)} + ${this._par(a)}`, `${this._par(a)} − ${this._par(b)}`], `On soustrait la valeur de départ : ${this._par(b)} − ${this._par(a)}.`), this._last('Quel est le résultat ?', q)];
        return q;
      }
      if (way === 'endT') { a = this._p([-9, -8, -6, -5, -4, -3]); b = this._p([2, 7, 10, 11, -2, -4]); unit = '°C'; prompt = `Il fait ${this._n(a)} °C. La température ${b > 0 ? 'monte' : 'baisse'} de ${Math.abs(b)} °C. Quelle est la nouvelle température ?`; }
      else if (way === 'endE') { a = this._p([-4, -3, -2, -1]); b = this._p([5, 6, 7, 8, 9]); unit = ''; prompt = `Un ascenseur part du niveau ${this._n(a)} et monte de ${b} étages. À quel niveau arrive-t-il ?`; }
      else { a = this._p([-45, -35, -25, -15]); b = this._p([20, 30, 40, 60]); unit = '€'; prompt = `Un compte affiche ${this._n(a)} €. On y dépose ${b} €. Quel est le nouveau solde ?`; }
      const R = a + b, q = { prompt, ...this._num(R, [a - b, -R, b - a, Math.abs(a) + Math.abs(b), R + 2, R - 2], unit),
        explain: `On ajoute la variation à la valeur de départ : ${this._par(a)} + ${this._par(b)} = ${this._n(R)}.` };
      q.subs = [this._calc('Quel calcul donne le résultat ?', `${this._par(a)} + ${this._par(b)}`, [`${this._par(a)} − ${this._par(b)}`, `${this._par(b)} − ${this._par(a)}`], `On ajoute la variation au départ : ${this._par(a)} + ${this._par(b)}.`), this._last('Quel est le résultat ?', q)];
      return q;
    }
  },

  _calc(...args) { return { ...this._sub(...args), as: 'calc' }; },   // réponse écrite : un calcul

  tied(kind, opts) {
    const q = this.question(kind, opts);
    for (const k of ['prompt', 'explain']) q[k] = this.tie(q[k]);
    for (const s of q.subs || []) { s.t = this.tie(s.t); s.e = this.tie(s.e); }
    return q;
  },
  question(kind, opts) {
    const q = this._build[kind].call(this, opts);
    return { ref: { rel: kind }, key: `R:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${q.sig || ''}`, difficulty: 'medium', cat: 'relatif', isReview: false, ...q };
  }
};

// Les modèles rejoignent les séries mélangées et la compétence « Nombres relatifs » à partir de la 5e (ajoutés À LA FIN)
for (const [diff, kind] of [['easy', 'translate'], ['easy', 'sign'], ['easy', 'opposite'], ['medium', 'read'], ['medium', 'place'], ['medium', 'compare'], ['medium', 'rank'], ['medium', 'coords'], ['medium', 'point'], ['medium', 'add'], ['medium', 'sub'], ['medium', 'paren'], ['hard', 'simplify'], ['hard', 'chain'], ['hard', 'problem']])
  ExerciseGenerators.KINDS[diff].push({ grade: 2, cat: 'relatif', make() { return RelKit.tied(kind); } });
