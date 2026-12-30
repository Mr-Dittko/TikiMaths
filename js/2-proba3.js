/* ===== 2 · DATA QUESTIONS « PROBABILITÉS », 3e : pb12 à pb16 (deux épreuves, « au moins un », fréquence et probabilité, simulation). Suite de 2-proba4.js. Aucun DOM. Notes : docs/contenu/probabilites_lot4.md =====
   Mêmes lettres que dans 2-proba.js : `a…` question directe, `b…` en étapes, `c…` à `e…` pour les séries et l'évaluation. */
Object.assign(ProbaKit, {
  // ---------- dessins ----------
  // Tableau à double entrée : f(ligne, colonne) donne la case, hit(ligne, colonne, i, j) les cases à colorer
  dbl(rows, cols, f, hit, corner = '') {
    return `<table class="thtab valtab dbl"><tr><th scope="col">${corner}</th>${cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr>${rows.map((r, i) => `<tr><th scope="row">${r}</th>${cols.map((c, j) => `<td${hit && hit(r, c, i, j) ? ' class="hit"' : ''}>${f(r, c)}</td>`).join('')}</tr>`).join('')}</table>`;
  },
  // Fréquence selon le nombre d'essais (de 0 à N) ; p : probabilité en pointillés, facultative
  freqs(N, pts, p = null) { return { m: 'draw', pfreq: { N, pts, p } }; },
  // Une suite d'essais simulés, dont la fréquence finale est à moins de 0,015 de p
  _trail(p, N = 1000, rnd = Math.random) {
    for (;;) {
      const at = [10, 20, 30, 40, 50, 60, 80, 100, 130, 160, 200, 250, 300, 350, 400, 500, 600, 700, 800, 900, 1000].map(x => x * N / 1000), pts = []; let k = 0;
      for (let i = 1; i <= N; i++) { if (rnd() < p) k++; if (at.includes(i)) pts.push([i, Math.round(1000 * k / i) / 1000]); }
      if (Math.abs(k / N - p) < 0.015 && Math.abs(pts[0][1] - p) > 0.05) return pts;
    }
  },
  // Programme Scratch : [type (ev, ctl, var), texte, décalage] ; dans le texte, (6) est un nombre et [ … ] un bloc vert
  scr(lines) { return `<span class="scr">${lines.map(([k, t, d]) => `<span class="sl s${k} d${d || 0}">${t.replace(/\((\d+)\)/g, '<b>$1</b>').replace(/\[(.*?)\]/g, '<i>$1</i>')}</span>`).join('')}</span>`; },
  figText3(bar) { const o = bar.pfreq, l = o.pts[o.pts.length - 1]; return `Courbe de la fréquence selon le nombre d’essais, de 0 à ${o.N}. Au bout de ${o.pts[0][0]} essais : ${this._v(o.pts[0][1])}. Au bout de ${l[0]} essais : ${this._v(l[1])}.${o.p === null ? '' : ` Droite en pointillés : ${this._v(o.p)}.`}`; },
  _big(n) { return String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0'); },
  _nums(n) { return Array.from({ length: n }, (_, i) => i + 1); },
  _et(l) { return `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`; },

  // ---------- pb12 : deux épreuves, lister les issues ----------
  a12() {
    const S = this._int(0, 4), m = S === 0 ? 2 : this._int(3, 8), n = S < 2 ? this._p([4, 6, 8, 10, 12]) : this._int(3, 9), v = m * n;
    const t = [`On lance une pièce, puis un dé à ${n} faces.`, `On tire une carte parmi ${m} cartes différentes, puis on lance un dé à ${n} faces.`, `On fait tourner une roue à ${m} secteurs différents, puis une autre à ${n} secteurs différents.`, `On choisit au hasard une entrée parmi ${m}, puis un dessert parmi ${n}.`, `On choisit au hasard un tee-shirt parmi ${m}, puis un short parmi ${n}.`][S];
    return this._num(`${t} Combien d’issues cette expérience à deux épreuves a-t-elle ?`, v, this._not(v, [m + n, v - n, v + m, v / 2, 2 * n, v + 1]).filter(x => x % 1 === 0), `Le tableau a ${m} lignes et ${n} colonnes : ${m} × ${n} = ${v}.`, 'Imagine le tableau : une case par issue.');
  },
  b12() {
    for (;;) {
      const m = this._int(3, 6), n = this._int(4, 8), L = [...'ABCDEF'].slice(0, m), V = L.filter(x => 'AE'.includes(x)), C = L.filter(x => !'AE'.includes(x)), one = this._p(L), [lt, ll] = this._p([[`la lettre ${one}`, [one]], ['une consonne', C], ...(V.length > 1 ? [['une voyelle', V]] : [])]), ev = this._event(n, k => k >= 2 && k < n); if (!ev || / ou /.test(ev[0])) continue;
      const a = ll.length, b = ev[1].length, v = a * b, x = this._p(L), long = `Une boîte contient les lettres ${this._et(L)}. Un sac contient ${n} jetons, numérotés de 1 à ${n}. On tire au hasard une lettre, puis un jeton.`, q = `Combien d’issues réalisent « obtenir ${lt} et ${ev[0]} » ?`, W = this._not(v, [a + b, m * n, b, v + 1, v + 2, v + a, v - 1]), e = `${a} ligne${a > 1 ? 's' : ''} et ${b} colonnes conviennent : ${a} × ${b} = ${v}.`;
      return { ...this._num(`${long} ${q}`, v, W, e, ''), write: undefined, long, subs: [
        this._stepNum('On fait un tableau : une ligne par lettre, une colonne par jeton. Combien d’issues y a-t-il ?', m * n, this._not(m * n, [m + n, m * n - n, m * n + m, 2 * n]), `${m} × ${n} = ${m * n}`, 'Multiplie le nombre de lignes par le nombre de colonnes.'),
        this._stepNum(`Combien d’issues contiennent la lettre ${x} ?`, n, this._not(n, [1, m, m * n, n - 1, n + 1]), `Ce sont les cases de la ligne ${x} : il y en a ${n}.`, `Regarde la ligne ${x}.`),
        this._stepNum(q, v, W, e, 'Trouve les bonnes lignes, puis les bonnes colonnes.')] };
    }
  },
  // Une case manque : l'ordre des deux épreuves compte
  c12() {
    const die = Math.random() < 0.6, cols = this._nums(4), rows = die ? [1, 2, 3, 4] : ['A', 'B', 'C', 'D'].slice(0, this._int(3, 4)), r = this._p(rows), c = this._p(cols.filter(x => x !== r)), S = (x, y) => `(${x} ; ${y})`, up = l => l[(l.indexOf(r) + 1) % l.length];
    const t = die ? 'On lance un dé rouge, puis un dé bleu, à 4 faces chacun. On écrit d’abord le nombre du dé rouge : une ligne par nombre rouge.' : `On tire une lettre, puis un nombre. On écrit d’abord la lettre : une ligne par lettre.`;
    return LitKit._q(`${t}${this.dbl(rows, cols, (x, y) => (x === r && y === c ? '?' : S(x, y)))}Quelle issue manque ?`, S(r, c), [S(c, r), S(up(rows), c), S(r, c % 4 + 1)], `Ligne ${r}, colonne ${c} : l’issue est ${S(r, c)}. L’ordre compte.`);
  },
  d12() {
    if (Math.random() < 0.6) {
      const [t, x, y] = this._p([['On lance deux fois une pièce. On note P pour « pile » et F pour « face ».', 'P', 'F'], ['Une famille a deux enfants. On note F pour « fille » et G pour « garçon », du plus âgé au plus jeune.', 'F', 'G'], ['On joue deux fois à un jeu. On note G pour « gagné » et P pour « perdu ».', 'G', 'P'], ['Un sac contient une boule rouge et une boule noire. On tire une boule, on la remet, puis on en tire une autre. On note R ou N.', 'R', 'N'], ['On passe deux fois devant un feu. On note V s’il est vert, R s’il est rouge.', 'V', 'R'], ['Une joueuse tire deux fois au but. On note B pour « but » et A pour « arrêt ».', 'B', 'A']]);
      return LitKit._q(`${t} Quelles sont les issues ?`, `${x}${x} ; ${x}${y} ; ${y}${x} ; ${y}${y}`, LitKit._mix([`${x}${x} ; ${x}${y} ; ${y}${y}`, `${x}${y} ; ${y}${x}`, `${x}${x} ; ${y}${y}`, `${x} ; ${y}`]), `${x}${y} et ${y}${x} sont deux issues différentes : l’ordre compte. Il y a 2 × 2 = 4 issues.`);
    }
    const [x, y] = this._p(['AB', 'CD', 'MN', 'RS', 'EF', 'JK', 'TU']), n = this._p([2, 3]), N = this._nums(n), r = [...N.map(k => x + k), ...N.map(k => y + k)], J = l => l.join(' ; ');
    return LitKit._q(`On tire une lettre parmi ${x} et ${y}, puis un nombre parmi ${this._et(N)}. Quelles sont les issues ?`, J(r), LitKit._mix([J([x, y, ...N]), J(N.map(k => x + k)), J(r.slice(0, -1)), J([x + 1, y + 2])]), `Une issue est formée d’une lettre et d’un nombre : 2 × ${n} = ${2 * n} issues.`);
  },
  e12() {
    const n = this._p([4, 6, 8, 10]), h = n / 2, a = this._int(1, n - 1), b = this._int(a + 1, n), [ev, v, W, e] = this._p([['obtenir deux fois le même nombre', n, [1, n * n, 2 * n, 2], `Ce sont (1 ; 1), (2 ; 2)… jusqu’à (${n} ; ${n}) : il y en a ${n}.`], [`obtenir ${a} et ${b}, dans n’importe quel ordre`, 2, [1, 4, n, 2 * n], `Ce sont (${a} ; ${b}) et (${b} ; ${a}).`], [`obtenir ${b} avec le dé rouge`, n, [1, 2, 2 * n, n * n], `Le dé bleu peut donner ${n} nombres : il y a ${n} issues.`], [`obtenir deux nombres ${a % 2 ? 'impairs' : 'pairs'}`, h * h, [h, n, 2 * h + 1, n * n], `${h} lignes et ${h} colonnes conviennent : ${h} × ${h} = ${h * h}.`]]);
    return this._num(`On lance un dé rouge, puis un dé bleu, à ${n} faces chacun. Combien d’issues réalisent « ${ev} » ?`, v, this._not(v, [...W, v + 1, v + 3]), e, 'Imagine le tableau : une ligne par nombre rouge, une colonne par nombre bleu.');
  },

  // ---------- pb13 : deux épreuves, calculer une probabilité ----------
  a13() {
    const [n, t] = this._p([[4, 'd'], [6, 'd'], [6, 'd'], [3, 'r'], [4, 'r'], [5, 'r'], [3, 'j'], [4, 'j'], [5, 'j']]), s = this._int(2, 2 * n), k = n - Math.abs(s - n - 1), N = this._nums(n), S = { d: `On lance deux dés équilibrés à ${n} faces`, r: `On fait tourner deux fois une roue à ${n} secteurs égaux, numérotés de 1 à ${n}`, j: `Un sac contient ${n} jetons, numérotés de 1 à ${n}. On en tire un, on le remet, on en tire un autre` }[t];
    return this._frac(`${S}, et on additionne.${this.dbl(N, N, (a, b) => a + b, null, '+')}Quelle est la probabilité d’obtenir ${s} ?`, [k, n * n], [[1, 2 * n - 1], [k + 1, n * n], [k - 1, n * n], [k + 2, n * n], [1, n * n]], `Case${k > 1 ? 's' : ''} avec un ${s} : ${k} sur ${n * n}.`);
  },
  b13() {
    const N = this._int(3, 6), k = this._int(2, N - 1), b = this._bag([k, N - k]), un = b.un, le = b.B.f ? 'le' : 'la', long = `${b.t.replace(/ On en tire .*$/, '')} On en tire ${un} au hasard, on ${le} remet, puis on en tire ${un} autre.`, w = `deux ${b.W} ${b.col(0)}s`, q = `Quelle est la probabilité de tirer ${w} ?`, W = [[k, N], [2 * k, N * N], [k, N * N], [1, N * N], [k * k - 1, N * N]], e = `${k * k} cases sur ${N * N} conviennent : ${this._fr(k * k, N * N)}.`;
    return { ...this._frac(`${long} ${q}`, [k * k, N * N], W, e), long, figure: b.fig(), subs: [
      this._stepNum(`On fait un tableau : une ligne et une colonne par ${b.B.w}. Combien de cases a-t-il ?`, N * N, this._not(N * N, [2 * N, N, k * N, N * N + N]), `Il y a ${N} ${b.W} à chaque tirage : ${N} × ${N} = ${N * N}.`, `Compte ${b.B.f ? 'tous' : 'toutes'} les ${b.W}, à chaque tirage.`),
      this._stepNum(`Combien de cases donnent ${w} ?`, k * k, this._not(k * k, [k, 2 * k, k * N, N * N - k * k, k * k + 1]), `${k} lignes et ${k} colonnes conviennent : ${k} × ${k} = ${k * k}.`, 'Compte les lignes, puis les colonnes qui conviennent.'),
      this._stepFrac(q, [k * k, N * N], W, e)] };
  },
  // Deux boîtes, un produit
  c13() {
    for (;;) {
      const [m, n] = this._p([[3, 2], [2, 3], [3, 3], [4, 2], [4, 3]]), D = LitKit._mix([1, 2, 3, 4, 5, 6, 7, 8, 9]), A = D.slice(0, m).sort((a, b) => a - b), B = LitKit._mix([2, 3, 4, 5, 6, 7]).slice(0, n).sort((a, b) => a - b), P = A.flatMap(a => B.map(b => a * b)), x = this._p([10, 12, 15, 20]);
      const [ev, ok] = this._p([['un produit pair', v => v % 2 === 0], ['un produit impair', v => v % 2 === 1], ['un multiple de 3', v => v % 3 === 0], ['un multiple de 5', v => v % 5 === 0], [`un produit plus grand que ${x}`, v => v > x]]), g = P.filter(ok), k = g.length, N = m * n; if (k < 2 || k > N - 1 || 2 * k === N) continue;
      return this._frac(`Une boîte contient les nombres ${this._et(A)}. Une autre contient les nombres ${this._et(B)}. On tire au hasard un nombre dans chaque boîte, puis on les multiplie. Quelle est la probabilité d’obtenir ${ev} ?`, [k, N], [[N - k, N], [k - 1, N], [k + 1, N], [1, k], [k, m + n]].filter(([a, b]) => a < b), `Le tableau a ${N} cases. ${k} conviennent : ${this._list(g.sort((a, b) => a - b))}.`);
    }
  },
  // Somme la plus probable, ou deux sommes de même probabilité
  d13() {
    const n = this._p([4, 6, 8, 10, 12, 20]), top = n + 1, t = `On lance deux dés équilibrés à ${n} faces et on additionne les deux nombres.`, O = this._nums(2 * n).slice(1);
    if (Math.random() < 0.4) return LitKit._q(`${t} Quelle somme a le plus de chances d’arriver ?`, top, [2 * n, ...LitKit._mix(O.filter(x => x !== top && x < 2 * n))], `La somme ${top} est écrite dans ${n} cases du tableau : c’est le plus grand nombre de cases.`);
    let s; do s = this._int(2, 2 * n); while (s === top); const r = 2 * n + 2 - s, k = n - Math.abs(s - top);
    return LitKit._q(`${t} Quelle somme a la même probabilité que la somme ${s} ?`, r, LitKit._mix(O.filter(x => x !== r && x !== s)), `${k > 1 ? `Chacune est écrite dans ${k} cases` : 'Chacune est écrite dans une seule case'} du tableau.`);
  },
  e13() {
    for (;;) {
      const m = this._int(3, 6), n = this._int(3, 6), a = this._int(1, m - 1), b = this._int(1, n - 1), k = a * b, N = m * n; if (2 * k === N || a + b < 3) continue; const s = x => (x > 1 ? 's' : '');
      const t = this._p([`Une roue a ${m} secteurs égaux, dont ${a} rouge${s(a)}. Une autre a ${n} secteurs égaux, dont ${b} rouge${s(b)}. On les fait tourner. Quelle est la probabilité de tomber deux fois sur le rouge ?`, `Un menu propose ${m} entrées, dont ${a} au fromage, et ${n} desserts, dont ${b} au chocolat. On choisit une entrée et un dessert au hasard. Quelle est la probabilité d’avoir du fromage et du chocolat ?`, `Dans un tiroir, il y a ${m} tee-shirts, dont ${a} noir${s(a)}. Dans un autre, il y a ${n} shorts, dont ${b} noir${s(b)}. On prend un tee-shirt et un short au hasard. Quelle est la probabilité d’être tout en noir ?`]);
      return this._frac(t, [k, N], [[a + b, m + n], [a + b, N], [1, N], [(m - a) * (n - b), N], [k + 1, N], [k + 2, N]].filter(([x, y]) => x < y), `Le tableau a ${m} × ${n} = ${N} cases. ${a} × ${b} = ${k} : ${k} case${s(k)} convien${k > 1 ? 'nent' : 't'}.`);
    }
  },

  // ---------- pb14 : « au moins un » ----------
  a14() {
    const S = this._p([{ t: 'Une joueuse tire deux fois au but. La probabilité qu’elle ne marque aucun but est', q: 'qu’elle marque au moins un but', r: [6, 45] }, { t: 'On achète deux billets de tombola. La probabilité de n’avoir aucun billet gagnant est', q: 'd’avoir au moins un billet gagnant', r: [55, 96] }, { t: 'Deux bus doivent passer. La probabilité qu’aucun ne soit en retard est', q: 'qu’au moins un soit en retard', r: [40, 90] }, { t: 'On plante deux graines. La probabilité qu’aucune ne germe est', q: 'qu’au moins une germe', r: [2, 30] }, { t: 'On fait tourner deux fois une roue. La probabilité de ne jamais gagner est', q: 'de gagner au moins une fois', r: [20, 90] }]);
    let p; do p = this._int(...S.r); while (p === 50); const v = 100 - p, F = this._forms(p), V = x => this._v(x / F.d);
    return this._num(`${S.t} ${F.t}. Quelle est la probabilité ${S.q} ?`, v / F.d, this._not(v, [p, p / 2, v / 2, v < 90 ? v + 10 : v - 10]).map(x => x / F.d), `Les deux évènements sont contraires : ${F.all} − ${V(p)} = ${V(v)}${F.u ? '. La probabilité est ' + v + ' %' : ''}.`, 'Le contraire de « au moins un » est « aucun ».', F.u);
  },
  b14() {
    const n = this._p([4, 5, 6, 8, 10, 12]), die = n !== 5, f = die ? this._int(1, n) : this._p(['A', 'B', 'C', 'D', 'E']), N = n * n, z = (n - 1) * (n - 1), k = N - z, one = `au moins un ${f}`;
    const long = die ? `On lance deux fois un dé équilibré à ${n} faces.` : `On fait tourner deux fois une roue à 5 secteurs égaux : A, B, C, D et E.`, q = `Quelle est la probabilité d’obtenir ${one} ?`, W = [[z, N], [2, n], [1, N], [k - 1, N], [k + 2, N]], e = `1 − ${this._fr(z, N)} = ${this._fr(k, N)}`;
    return { ...this._frac(`${long} ${q}`, [k, N], W, e), long, subs: [
      this._stepNum('Combien d’issues le tableau à double entrée contient-il ?', N, this._not(N, [2 * n, n, z, N - n]), `${n} × ${n} = ${N}`, 'Une ligne par résultat du premier essai, une colonne par résultat du second.'),
      this._stepNum(`Combien d’issues ne contiennent aucun ${f} ?`, z, this._not(z, [N - n, n - 1, N - 1, 2 * (n - 1)]), `À chaque essai, il reste ${n - 1} résultats : ${n - 1} × ${n - 1} = ${z}.`, `Enlève la ligne ${f} et la colonne ${f}.`),
      this._stepFrac(q, [k, N], W, e)] };
  },
  c14() {
    const S = this._p([['On lance deux fois un dé à 6 faces.', 'obtenir', 'n’obtenir', '6', 0], ['On lance deux fois un dé à 8 faces.', 'obtenir', 'n’obtenir', '1', 0], ['Une famille a deux enfants.', 'avoir', 'n’avoir', 'garçon', 0], ['Une famille a deux enfants.', 'avoir', 'n’avoir', 'fille', 1], ['On joue deux fois à la tombola.', 'gagner', 'ne gagner', 'lot', 0], ['Une équipe tire deux penaltys.', 'marquer', 'ne marquer', 'but', 0], ['On tire deux fois une boule, avec remise.', 'tirer', 'ne tirer', 'boule rouge', 1], ['On croise deux feux.', 'avoir', 'n’avoir', 'feu vert', 0]]), [t, v, no, x, f] = S, un = f ? 'une' : 'un', pl = /\d/.test(x) ? x : x.split(' ').map(w => (w === 'feu' ? 'feux' : w + 's')).join(' ');
    const F = { m: `${v} au moins ${un} ${x}`, a: `${no} aucun${f ? 'e' : ''} ${x}`, d: `${v} deux ${pl}`, p: `${v} au plus ${un} ${x}`, s: `${v} exactement ${un} ${x}` }, C = { m: 'a', a: 'm', d: 'p', p: 'd' }, k = this._p(['m', 'm', 'a', 'd', 'p']), r = C[k];
    return LitKit._q(`${t} Quel est l’évènement contraire de « ${F[k]} » ?`, this._S(F[r]), Object.keys(F).filter(i => i !== k && i !== r).map(i => this._S(F[i])), `On peut en ${v} 0, 1 ou 2. « ${this._S(F[k])} » : ${{ m: '1 ou 2', a: '0', d: '2', p: '0 ou 1' }[k]}. Il reste ${{ m: '0', a: '1 ou 2', d: '0 ou 1', p: '2' }[k]}.`);
  },
  d14() {
    for (;;) {
      const m = this._int(2, 6), n = this._int(3, 7), A = [...'ABCDEFG'].slice(0, m), B = [...'ABCDEFG'].slice(0, n), x = this._p(A.slice(0, n)), v = m + n - 1; if (m === n && Math.random() < 0.5) continue;
      return this._num(`Une roue a ${m} secteurs : ${this._et(A)}. Une autre a ${n} secteurs : ${this._et(B)}. On les fait tourner. Combien d’issues contiennent au moins un ${x} ?`, v, this._not(v, [m + n, m + n - 2, 1, (m - 1) * (n - 1), 2]), `La ligne ${x} a ${n} cases et la colonne ${x} en a ${m}. Elles ont une case en commun : ${n} + ${m} − 1 = ${v}.`, `Regarde la ligne ${x} et la colonne ${x} du tableau.`);
    }
  },
  e14() {
    const N = this._p([3, 4, 5, 6, 10]), g = this._int(1, N - 2), b = this._bag([g, N - g]), un = b.un, le = b.B.f ? 'le' : 'la', T = N * N, z = (N - g) * (N - g), k = T - z;
    return this._frac(`${b.t.replace(/ On en tire .*$/, '')} On en tire ${un} au hasard, on ${le} remet, puis on en tire ${un} autre. Quelle est la probabilité de tirer au moins ${b.one(0)} ?`, [k, T], [[z, T], [2 * g, N], [g, N], [g * g, T], [2 * g * (N - g), T], [k + 1, T], [k - 1, T]].filter(([a, c]) => a < c), `Aucun${b.B.f ? '' : 'e'} ${b.col(0)} : ${N - g} × ${N - g} = ${z} issues sur ${T}. Donc 1 − ${this._fr(z, T)} = ${this._fr(k, T)}.`);
  },

  // ---------- pb15 : fréquence et probabilité ----------
  a15() {
    for (;;) {
      const S = this._p([{ p: 1 / 6, t: n => `On simule ${n} lancers d’un dé à 6 faces.`, r: k => `Le 6 sort ${k} fois.`, w: 'du 6' }, { p: 0.5, t: n => `On simule ${n} lancers d’une pièce équilibrée.`, r: k => `« Pile » sort ${k} fois.`, w: 'de « pile »' }, { p: 0.25, t: n => `On simule ${n} tours d’une roue à 4 secteurs égaux.`, r: k => `Le secteur bleu sort ${k} fois.`, w: 'du bleu' }, { p: 0.1, t: n => `On simule ${n} lancers d’un dé à 10 faces.`, r: k => `Le 7 sort ${k} fois.`, w: 'du 7' }]);
      const N = this._p([200, 500, 1000, 2000, 5000]), k = Math.round(N * S.p) + this._int(-Math.round(N / 40), Math.round(N / 40)), f = k / N; if (k < 5 || 1000 * k % N || Math.abs(f - S.p) < 0.002) continue;
      return this._num(`${S.t(this._big(N))} ${S.r(this._big(k))} Quelle est la fréquence ${S.w}, en écriture décimale ?`, f, this._not(f, [S.p === 1 / 6 ? 0.6 : S.p, f / 10, f * 10 < 1 ? f * 10 : 1 - f, 1 - f]), `${this._big(k)} ÷ ${this._big(N)} = ${this._v(f)}. C’est une fréquence, pas la probabilité.`, 'Divise par le nombre total d’essais.');
    }
  },
  b15() {
    for (;;) {
      const p = this._p([0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.65, 0.7, 0.75, 0.8]), k1 = this._int(1, 9), k2 = Math.round(100 * p) + this._int(-7, 7), k3 = Math.round(1000 * p) + this._int(-11, 11), f1 = k1 / 10, f3 = k3 / 1000; if (Math.abs(f1 - p) < 0.11 || k3 % 10 === 0) continue;
      const S = this._p([['On fait tourner une roue, de plus en plus de fois.', 'Tours', 'Gagnés', 'tours', 'de gagner'], ['On lance une punaise, de plus en plus de fois.', 'Lancers', 'Pointe en l’air', 'lancers', 'que la pointe soit en l’air'], ['Un ordinateur simule des tirages dans un sac.', 'Tirages', 'Boules noires', 'tirages', 'de tirer une noire']]);
      const long = `${S[0]}${StatKit.grid([S[1], 10, 100, this._big(1000)], [[S[2], k1, k2, k3]])}`, q = `Quelle valeur est la plus proche de la probabilité ${S[4]} ?`, W = this._not(p, [f1, Math.round(100 - 100 * p) / 100, p + 0.15, p - 0.1, p + 0.2]).filter(x => x < 1 && Math.abs(x - p) > 0.09).map(x => this._v(x)), e = `Après ${this._big(1000)} ${S[3]}, la fréquence ${this._v(f3)} est proche de ${this._v(p)}.`;
      return { ...LitKit._q(`${long}${q}`, this._v(p), W, e), long, subs: [
        this._stepNum(`Quelle est la fréquence après 10 ${S[3]} ?`, f1, this._not(f1, [k1, k1 / 100, 1 - f1, k2 / 100]), `${k1} ÷ 10 = ${this._v(f1)}`, 'Divise par le nombre d’essais.'),
        this._stepNum(`Quelle est la fréquence après ${this._big(1000)} ${S[3]} ?`, f3, this._not(f3, [k3 / 100, k3 / 10000, 1 - f3, f1]), `${k3} ÷ ${this._big(1000)} = ${this._v(f3)}`, 'Divise par le nombre d’essais.'),
        this._step(q, this._v(p), W, e)] };
    }
  },
  // Dé truqué ou non ? Il faut beaucoup de lancers pour en juger
  c15() {
    const s = this._int(0, 2), n = s === 0 ? this._p([10, 20]) : this._p([3000, 5000, 8000, 10000]), f = this._int(0, 5); let a;
    do {
      if (s === 0) { const c = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) c[this._int(0, 5)]++; a = c.map(x => 100 * x / n); }
      else { a = [0, 0, 0, 0, 0, 0].map(() => this._int(s === 1 ? 16 : 11, s === 1 ? 17 : 15)); a[f] = 0; a[f] = 100 - StatKit._sum(a); }
    } while (s === 0 ? Math.max(...a) < 30 || Math.min(...a) > 0 : s === 1 ? a[f] < 16 || a[f] > 18 : a[f] < 27);
    const C = ['Il faut plus de lancers', 'Le dé semble équilibré', 'Le dé semble truqué'], W = [...C.filter((_, i) => i !== s), 'Le dé est équilibré, c’est certain'], e = [`${n} lancers, c’est trop peu : la fréquence peut être loin de la probabilité.`, 'Toutes les fréquences sont proches de ⟦1|6⟧, environ 0,17. Cela ne donne pas une certitude.', `Le ${f + 1} a pour fréquence ${this._v(a[f] / 100)}, loin de 0,17, après beaucoup de lancers.`][s];
    return LitKit._q(`On lance ${this._big(n)} fois un dé à 6 faces.${StatKit.grid(['Face', 1, 2, 3, 4, 5, 6], [['Fréq.', ...a.map(x => x / 100)]])}Que peut-on dire ?`, C[s], W, e);
  },
  // Retrouver le contenu d'un sac à partir d'une fréquence
  d15() {
    for (;;) {
      const N = this._p([4, 5, 8, 10, 20]), r = this._int(1, N - 1), n = this._p([1000, 2000, 5000, 10000]), k = Math.round(n * r / N + (Math.random() - 0.5) * n * 0.012), f = k / n; if (r * 2 === N || 1000 * k % n || k === n * r / N || Math.abs(f * N - r) > 0.2) continue;
      const B = this._p(this.BAGS), [c, d] = LitKit._mix(this.COLORS).map(x => x[B.f]), un = B.f ? 'un' : 'une', le = B.f ? 'le' : 'la';
      return this._num(`${B.in} ${N} ${B.w}s, ${c}s ou ${d}s. On en tire ${un}, on ${le} remet, et on recommence : ${this._big(n)} tirages en tout. On obtient ${this._big(k)} fois ${un} ${c}. Combien de ${B.w}s ${c}s y a-t-il probablement ?`, r, this._not(r, [N - r, r + 1, r - 1, r + 2, N]), `La fréquence est ${this._v(f)}. On calcule ${this._v(f)} × ${N} = ${this._v(this._r(f * N))} : c’est proche de ${r}.`, 'Calcule la fréquence, puis cette part du nombre total.');
    }
  },
  // Quelle expérience a donné cette courbe ?
  e15() {
    const E = LitKit._mix([['Obtenir « pile » avec une pièce équilibrée', 0.5], ['Obtenir 6 avec un dé équilibré à 6 faces', 1 / 6], ['Obtenir moins de 5 avec un dé équilibré à 6 faces', 2 / 3], ['Tirer une boule rouge : 3 rouges et 7 noires', 0.3], ['Tirer une boule rouge : 9 rouges et 1 noire', 0.9], ['Obtenir plus de 2 avec un dé équilibré à 10 faces', 0.8], ['Tirer une boule rouge : 1 rouge et 19 noires', 0.05], ['Obtenir plus de 6 avec un dé équilibré à 10 faces', 0.4]]), r = E[0], L = [r]; for (const x of E.slice(1)) if (L.length < 4 && L.every(y => Math.abs(x[1] - y[1]) > 0.14)) L.push(x);
    if (L.length < 4) return this.e15();
    return { ...LitKit._q('On répète une expérience et on trace la fréquence. Quelle est cette expérience ?', r[0], L.slice(1).map(x => x[0]), `La fréquence se stabilise près de ${this._v(Math.round(r[1] * 100) / 100)}. C’est ${Math.round(r[1] * 100) / 100 === r[1] ? '' : 'environ '}la probabilité de cet évènement.`), figure: this.freqs(1000, this._trail(r[1])) };
  },

  // ---------- pb16 : simuler ----------
  _alea(a, b) { return `=ALEA.ENTRE.\u200bBORNES(${a};${b})`; },
  a16() {
    const sheet = Math.random() < 0.5, S = (a, b) => (sheet ? this._alea(a, b) : `nombre aléatoire entre ${a} et ${b}`), n = this._p([4, 6, 8, 10, 12, 20]), a0 = this._int(2, 9), b0 = a0 + this._int(4, 12), [t, a, b] = this._p([[`le lancer d’un dé à ${n} faces`, 1, n], [`le tirage d’un jeton numéroté de 1 à ${n + 5}`, 1, n + 5], [`le choix d’un nombre entier de ${a0} à ${b0}`, a0, b0]]);
    return LitKit._q(`${sheet ? 'Au tableur, quelle formule' : 'Avec Scratch, quel bloc'} simule ${t} ?`, S(a, b), [S(a - 1, b), S(a, b - 1), S(a, b + 1)], `Le plus petit nombre possible est ${a}, le plus grand est ${b}.`);
  },
  _prog(n, N, cond) { return this.scr([['ev', 'quand le drapeau est cliqué'], ['var', 'mettre compteur à (0)'], ['ctl', `répéter (${N}) fois`], ['var', `mettre dé à [nombre aléatoire entre (1) et (${n})]`, 1], ['ctl', `si [${cond}] alors`, 1], ['var', 'ajouter (1) à compteur', 2]]); },
  b16() {
    for (;;) {
      const n = this._p([4, 6, 8, 10, 12]), N = this._p([60, 120, 240, 300, 600]), k = this._int(1, n), s = this._int(0, 2), c = s === 0 ? 1 : s === 1 ? n - k : k - 1, v = N * c / n; if (N % n || c < 1 || c >= n || 2 * c === n) continue;
      const long = `Voici un programme.${this._prog(n, N, `dé ${['=', '&gt;', '&lt;'][s]} (${k})`)}`, q = 'À la fin, environ quelle valeur le compteur aura-t-il ?', W = this._not(v, [N - v, N / n, c, N / 2, v + 10]), e = `La probabilité est ${this._fr(c, n)}. On calcule ${N} × ${this._fr(c, n)} = ${v}.`;
      return { ...this._num(`${long}${q}`, v, W, e, ''), write: undefined, long, subs: [
        this._stepNum('Combien de lancers ce programme simule-t-il ?', N, this._not(N, [n, 1, N + n, N / 2]), `Le bloc « répéter » recommence ${N} fois.`, 'Regarde le bloc « répéter ».'),
        this._stepNum('Pour combien de valeurs du dé le compteur augmente-t-il ?', c, this._not(c, [n - c, n, k, c + 1, c + 2]), `Le dé va de 1 à ${n}. Valeur${c > 1 ? 's' : ''} qui convien${c > 1 ? 'nent' : 't'} : ${this._list(this._nums(n).filter(x => (s === 0 ? x === k : s === 1 ? x > k : x < k)))}.`, `Le dé va de 1 à ${n}.`),
        this._stepNum(q, v, W, e, 'Prends la part attendue du nombre de lancers.')] };
    }
  },
  c16() {
    for (;;) {
      const n = this._p([4, 6, 8, 10, 12, 20]), a = this._int(1, n), b = this._int(1, n); if (a === b) continue;
      return LitKit._q(`Au tableur, les colonnes A et B simulent deux dés à ${n} faces.${FoncKit.sheet([['Dé 1', 'Dé 2', 'Somme'], [a, b, '']], 'C2')}Quelle formule saisir en C2, avant de l’étirer vers le bas ?`, '=A2+B2', [this._alea(2, 2 * n), `=${a}+${b}`, 'A2+B2'], 'On additionne les deux dés de la ligne. Un signe = commence la formule.');
    }
  },
  d16() {
    const a = this._int(1, 12), b = a + this._int(4, 9), out = Math.random() < 0.6, IN = [a, b, this._int(a + 1, b - 1)], OUT = LitKit._mix([a - 1, b + 1, b + 2, b + 5]), R = out ? this._p([a - 1, b + 1]) : this._p([a, b]);
    return LitKit._q(`Une cellule contient ${this._alea(a, b)}. Quel nombre ${out ? 'ne peut pas' : 'peut'} s’afficher ?`, R, out ? IN : OUT.slice(0, 3), `Le tableur affiche un nombre entier de ${a} à ${b}, bornes comprises.`);
  },
  e16() {
    const n = this._p([4, 6, 8, 10, 12, 20]), t = this._p(['la somme de deux dés', 'la somme obtenue avec deux roues', 'la somme de deux cartes tirées avec remise', 'la somme de deux jetons tirés avec remise']), B = (a, b) => `nombre aléatoire entre ${a} et ${b}`;
    return LitKit._q(`Avec Scratch, on veut simuler ${t}, ${/dés/.test(t) ? `à ${n} faces chacun` : `${/roues|cartes/.test(t) ? 'numérotées' : 'numérotés'} de 1 à ${n}`}. Quel calcul convient ?`, `${B(1, n)} + ${B(1, n)}`, [B(2, 2 * n), `2 × ${B(1, n)}`, B(1, 2 * n)], `Il faut deux nombres au hasard, puis leur somme. Avec un seul, la somme ${n + 1} ne serait pas la plus probable.`);
  }
});
for (const kind of [12, 13, 14, 15, 16].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(l => l + n))) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'proba', make() { return ProbaKit.question(kind); } });
