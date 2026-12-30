/* ===== 2 · DATA QUESTIONS « STATISTIQUES », brevet de 3e : st16 et st17. Complète StatKit (2-stat3.js). Aucun DOM. Notes : docs/contenu/statistiques_lot4.md ===== */
Object.assign(StatKit, {
  // ---------- st16 : durées, pourcentage, tableur ----------
  TIMES: [
    { t: 'Des élèves ont noté leur temps de lecture de la semaine, en minutes.', w: 'lisent' }, { t: 'Des élèves ont noté leur temps de sport de la semaine, en minutes.', w: 'font du sport' }, { t: 'Des élèves ont noté leur temps de musique de la semaine, en minutes.', w: 'jouent de la musique' }
  ],
  _hm(m) { const h = Math.floor(m / 60), r = m % 60; return `${h} h${r ? ' ' + r : ''}`; },
  // n durées différentes ; le seuil est toujours dans la série (« au moins » le compte)
  _tl(n) {
    for (;;) { const S = this._p(this.TIMES), lim = this._p([75, 80, 90, 100, 105]), l = LitKit._mix([lim, ...LitKit._mix(Array.from({ length: 180 }, (_, i) => i + 20).filter(x => x !== lim)).slice(0, n - 1)]), k = l.filter(x => x >= lim).length, s = this._sum(l), wrong = 100 * Math.floor(lim / 60) + lim % 60; if (s % n || k < 2 || k > n - 2 || k * 2 === n || Math.abs(l[0] - l[n - 1]) === this._rg(l)) continue;
      return { S, l, n, lim, k, s, hm: this._hm(lim), bad: l.filter(x => x >= wrong).length, say: `${S.t}<br>${l.join(' ; ')}`, up: this._sort(l.filter(x => x >= lim)) }; }
  },
  a16() {
    const o = this._tl(this._p([8, 10])), p = 100 * o.k / o.n, W = [100 * (o.k - 1) / o.n, 100 - p, o.k, 100 * o.bad / o.n, p + 5, p + 15].filter(w => w > 0 && w !== p);
    return this._num(`${o.say}<br>Quel pourcentage des élèves ${o.S.w.replace('lisent', 'lit').replace('font', 'fait').replace('jouent', 'joue')} au moins ${o.hm} ?`, p, W, `${o.hm} = ${o.lim} min. On compte ${o.k} durées : ${o.up.join(' ; ')}. ${o.k} ÷ ${o.n} = ${this._v(o.k / o.n)} = ${this._v(p)} %`, 'Convertis en minutes, compte, puis divise par l’effectif total.', '%');
  },
  b16() {
    const o = this._tl(this._p([6, 7, 8])), M = Math.max(...o.l), m = Math.min(...o.l), a = o.s / o.n, r = M - m, W = [o.k - 1, o.bad, o.n - o.k, o.k + 1, o.k + 2, o.k + 3].filter(w => w > 0 && w !== o.k), q = `Combien d’élèves ${o.S.w} au moins ${o.hm} ?`, e = `${o.hm} = ${o.lim} min. On compte : ${o.up.join(' ; ')}. Il y en a ${o.k}.`;
    return { ...this._num(`${o.say}<br>${q}`, o.k, W, e, ''), write: undefined, long: o.say, subs: [
      this._stepNum('Quel est le temps moyen ?', a, [r, M, a + 10, a - 5].filter(w => w !== a), `La somme est ${o.s}. On calcule ${o.s} ÷ ${o.n} = ${this._v(a)}.`, 'Additionne tout, puis divise par le nombre d’élèves.', 'min'),
      this._stepNum('Quelle est l’étendue ?', r, [Math.abs(o.l[0] - o.l[o.n - 1]), M, a, r + 10].filter(w => w && w !== r), `${M} − ${m} = ${r}`, 'Soustrais la plus petite durée de la plus grande.', 'min'),
      this._stepNum(q, o.k, W, e, `Convertis ${o.hm} en minutes.`)] };
  },
  // Sondage dans un tableur : la colonne qui commence à 1 h compte de 1 h à 1 h 29
  _poll(tot) {
    for (;;) { const v = [0, 1, 2, 3].map(() => this._int(12, 160)), N = tot || this._sum(v); if (tot) { v[3] = tot - v[0] - v[1] - v[2]; if (v[3] < 12) continue; } if (new Set(v).size < 4) continue; return { v, N }; }
  },
  _head: ['Dès', '0 h', '1 h', '1 h 30', '2 h', 'Total'],
  _asks: ['On demande à des élèves leur temps d’écran par jour.', 'On demande à des élèves leur temps passé dehors par jour.'],
  _colC: 'La colonne C compte ceux qui répondent de 1 h à 1 h 29.',
  c16() {
    const R = this._p([['6e', '5e', '4e'], ['3e A', '3e B', '3e C'], ['4e A', '4e B']]), rows = R.map(n => [n, ...[0, 1, 2, 3].map(() => this._int(4, 48)), '']);
    return LitKit._q(`${this._p(this._asks)}${FoncKit.sheet([this._head, ...rows], 'F2')}Quelle formule saisir en F2, avant de l’étirer vers le bas ?`, '=SOMME(B2:E2)', ['=SOMME(B2:F2)', `=SOMME(B2:B${rows.length + 1})`, 'SOMME(B2:E2)'], 'On additionne les cellules B2 à E2. F2 reçoit le résultat : elle n’est pas dans la plage.');
  },
  d16() {
    const o = this._poll(this._p([200, 250, 300, 350, 400, 450])), i = this._int(0, 3), C = 'BCDE'[i], x = o.v[i], rest = o.v.filter((_, j) => j !== i), s = this._sum(rest);
    return this._num(`${this._p(this._asks)}${FoncKit.sheet([this._head, ['Total', ...o.v.map((v, j) => (j === i ? '' : v)), o.N]], C + '2')}Quel nombre manque en ${C}2 ?`, x, [s, o.N - rest[0], x + 10, x - 10, x + 5].filter(w => w > 0 && w !== x), `Les autres effectifs : ${rest.join(' + ')} = ${s}. On calcule ${o.N} − ${s} = ${x}.`, 'La colonne F contient le total des quatre autres.');
  },
  e16() {
    const o = this._poll(this._p([200, 250, 400, 500])), k = this._int(1, 3), n = this._sum(o.v.slice(0, k)), p = 100 * n / o.N, T = ['1 h', '1 h 30', '2 h'][k - 1];
    return this._num(`${this._p(this._asks)} ${this._colC}${FoncKit.sheet([this._head, ['Total', ...o.v, o.N]])}Quel pourcentage des élèves répond moins de ${T} ?`, p, [n, 100 - p, 100 * o.v[k] / o.N, 100 * this._sum(o.v.slice(0, k + 1)) / o.N, p + 10, p - 10, p - 5].filter(w => w > 0 && Math.abs(w - p) > 1e-9 && (w < 100 || w === n)), `${k > 1 ? `${o.v.slice(0, k).join(' + ')} = ${n}. ` : `Effectif : ${n}. `}${n} ÷ ${o.N} = ${this._v(n / o.N)} = ${this._v(p)} %`, 'Additionne les bonnes colonnes, puis divise par le total.', '%');
  },

  // ---------- st17 : températures ----------
  MEAS: [
    { t: 'Voici des températures maximales de juin, en °C.', u: '°C', lo: 170, hi: 330, w: 'des températures sont', x: 'La température', n: 'plus chaud', c: 'plus froid' }, { t: 'Voici les masses de valises, en kilogrammes.', u: 'kg', lo: 80, hi: 230, w: 'des masses sont', x: 'La masse', n: 'plus lourd', c: 'plus léger' }, { t: 'Voici les longueurs de sauts, en mètres.', u: 'm', lo: 21, hi: 58, w: 'des longueurs sont', x: 'La longueur', n: 'plus long', c: 'plus court' }
  ],
  // Calculs en dixièmes, pour rester exacts
  _ms(ns, ok) {
    for (;;) { const S = this._p(this.MEAS), n = this._p(ns), d = LitKit._mix(Array.from({ length: S.hi - S.lo + 1 }, (_, i) => i + S.lo)).slice(0, n), s = this._sum(d), a = this._sort(d), r = this._rg(d), md = a[(n - 1) / 2]; if (r < (S.hi - S.lo) * 0.4 || Math.abs(d[0] - d[n - 1]) === r || d[(n - 1) / 2] === md || s === n * md || r === md || (ok && !ok(s, n))) continue;
      return { S, n, l: d.map(x => x / 10), a: a.map(x => x / 10), s: s / 10, m: s / n / 10, r: r / 10, med: md / 10, txt: `${S.t}<br>${d.map(x => this._v(x / 10)).join(' ; ')}` }; }
  },
  _d(x) { return Math.round(x * 10) / 10; },
  a17() {
    const o = this._ms([5, 7, 9], (s, n) => { const f = s / n / 10 % 1; return Math.abs(f - 0.5) > 0.06 && f > 0.06 && f < 0.94; }), v = Math.round(o.m);
    return this._num(`${o.txt}<br>Quelle est la moyenne, arrondie à l’unité ?`, v, [v === Math.floor(o.m) ? v + 1 : v - 1, Math.round(o.med), Math.round(o.r), v + 2, v + 3].filter(w => w !== v), `La somme est ${this._v(o.s)}. On calcule ${this._v(o.s)} ÷ ${o.n} ≈ ${this._v(Math.round(o.m * 100) / 100)}, donc environ ${v}.`, 'Additionne, divise par l’effectif, puis arrondis.', o.S.u);
  },
  b17() {
    const o = this._ms([5], (s, n) => s % n === 0), u = o.S.u, D = l => [...new Set(l.map(this._d))], M = o.a[4], m = o.a[0], me = this._d(o.m), W = D([o.med, o.r, me + 1, me - 1, me + 0.5]).filter(w => w > 0 && w !== me), e = `La somme est ${this._v(o.s)}. On calcule ${this._v(o.s)} ÷ 5 = ${this._v(me)}.`;
    return { ...this._num(`${o.txt}<br>Quelle est la moyenne ?`, me, W, e, '', u), write: undefined, long: o.txt, subs: [
      this._stepNum('Quelle est l’étendue ?', o.r, D([Math.abs(o.l[0] - o.l[4]), M, o.r + 1, o.r + 0.5]).filter(w => w && w !== o.r), `${this._v(M)} − ${this._v(m)} = ${this._v(o.r)}`, 'Soustrais la plus petite valeur de la plus grande.', u),
      this._stepNum('Quelle est la médiane ?', o.med, [o.l[2], o.a[1], o.a[3], me, o.a[0], o.a[4]].filter(w => w !== o.med), `On range : ${o.a.map(x => this._v(x)).join(' ; ')}. La valeur du milieu est ${this._v(o.med)}.`, 'Range d’abord les valeurs.', u),
      this._stepNum('Quelle est la moyenne ?', me, W, e, 'Additionne les cinq valeurs, puis divise par 5.', u)] };
  },
  c17() {
    const o = this._ms([7, 9]), S = o.S, V = `${this._v(o.med)} ${S.u}`;
    return LitKit._q(`${S.t}<br>${o.a.map(x => this._v(x)).join(' ; ')}<br>La médiane est ${V}. Que peut-on affirmer ?`, `Au moins la moitié ${S.w} de ${V} ou moins.`, [`${S.x} moyenne est de ${V}.`, `${S.x} la plus fréquente est de ${V}.`, `L’écart entre les deux valeurs extrêmes est de ${V}.`], `${(o.n + 1) / 2} valeurs sur ${o.n} sont inférieures ou égales à ${this._v(o.med)}. C’est au moins la moitié.`);
  },
  // Une valeur ajoutée agrandit l'étendue : elle est la plus grande ou la plus petite
  d17() {
    const S = this._p(this.MEAS), f = S.u === 'm' ? 1 : 5, a = this._int(S.lo + (S.u === 'm' ? 8 : 60), S.lo + (S.u === 'm' ? 14 : 100)), r = this._int(6, 12) * f + this._int(0, 4), e = r + this._int(1, 6) * (S.u === 'm' ? 1 : 7), b = a + r, up = Math.random() < 0.6, x = up ? a + e : b - e, V = y => this._v(y / 10), W = (up ? [b + e, b, e, x + 10, x - 5] : [Math.abs(a - e), a, e, x + 10, x + 5]).filter(w => w > 0 && w !== x).map(w => w / 10);
    return this._num(`Une série va de ${V(a)} ${S.u} à ${V(b)} ${S.u}. On ajoute une valeur : c’est ${up ? 'la plus grande' : 'la plus petite'}. L’étendue devient ${V(e)} ${S.u}. Quelle est la valeur ajoutée ?`, x / 10, W, up ? `La plus petite valeur reste ${V(a)}. On calcule ${V(a)} + ${V(e)} = ${V(x)}.` : `La plus grande valeur reste ${V(b)}. On calcule ${V(b)} − ${V(e)} = ${V(x)}.`, 'Pars de la valeur extrême qui ne change pas.', S.u);
  },
  e17() {
    const o = this._ms([5]), i = this._int(0, 2), R = '(B2:F2)', F = [`=MEDIANE${R}`, `=MOYENNE${R}`, `=MAX${R}-MIN${R}`], N = ['la médiane', 'la moyenne', 'l’étendue'], v = this._v([o.med, this._d(o.m), o.r][i]);
    return LitKit._q(`${o.S.t}${FoncKit.sheet([['N°', 1, 2, 3, 4, 5], [o.S.u, ...o.l]])}Quelle formule calcule ${N[i]} ?`, F[i], i === 2 ? [F[0], `=MAX${R}`, `=F2-B2`] : [F[1 - i], F[2], F[i].slice(1)], [`MEDIANE calcule la médiane. Le tableur affiche ${v}.`, 'MOYENNE additionne, puis divise par l’effectif.', `L’étendue est la plus grande valeur moins la plus petite. Le tableur affiche ${v}.`][i]);
  }
});
for (const kind of [16, 17].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'stats', make() { return StatKit.question(kind); } });
