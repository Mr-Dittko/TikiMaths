/* ===== 2 · DATA/GÉNÉRATEUR « BREVET » : partie 1 de l'épreuve de 3e (automatismes, sans calculatrice). Aucun DOM.
   Types de questions relevés dans les 10 sujets de 2026 et les 2 sujets zéro : docs/contenu/brevet_automatismes.md.
   SLOTS : familles de questions. `always` = présente dans chaque sujet. items : { k: modèle (fonction ci-dessus, ou fn + arg), les: 'chapitre:leçon' (à revoir), th: thème d'entraînement si ce n'est pas la famille, w: poids (1 si absent), make() ou spec (modèle d'un chapitre) }.
   Une question a toujours 4 choix (utiles pour « Mes erreurs »). Si l'élève doit écrire : typed = { v, unit } (nombre) ou answer = { t: 'frac', n, d } (fraction). ===== */
const BrevetKit = {
  _p(a) { return ExerciseGenerators._pick(a); },
  _mix(a) { const l = [...a]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; },
  v(x) { const [a, b] = String(Math.round(Math.abs(x) * 1000) / 1000).split('.'); return (x < 0 ? '−' : '') + (a.length > 3 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : a) + (b ? ',' + b : ''); },
  // Espaces insécables : ponctuation double, unités, calculs (et « = » dans un énoncé)
  tidy(s, eq) {
    const u = 'km/h|km|cm|mm|min|cL|L|h|m³|dm³|€|%';
    s = String(s).replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(new RegExp(`(\\d) (?=(?:${u})(?![a-zà-ÿ]))`, 'g'), '$1\u00a0').replace(/ ([+−×÷]) /g, '\u00a0$1\u00a0');
    return eq ? s.replace(/ = /g, '\u00a0=\u00a0') : s;
  },
  gcd(a, b) { return b ? this.gcd(b, a % b) : a; },
  // Quatre choix, la bonne réponse n'importe où
  _q(prompt, right, wrongs, explain, more) {
    const w = [...new Set(wrongs)].filter(x => x !== right).slice(0, 3), all = this._mix([right, ...w]);
    return { prompt, choices: all, answerIndex: all.indexOf(right), explain, ...more };
  },
  // Réponse = un nombre. errs = résultats de vraies erreurs ; write = false : choix seulement (réponse négative : pas de touche « − » sur tous les claviers)
  _num(prompt, val, errs, unit, explain, more = {}) {
    const st = Number.isInteger(val) ? Math.max(1, Math.round(Math.abs(val) / 10)) : 0.5, clean = errs.map(x => Math.round(x * 1000) / 1000).filter(x => (val >= 0 && !more.neg ? x > 0 : true) && (!Number.isInteger(val) || Number.isInteger(x)));
    const near = [1, 2, 3, 4].flatMap(k => [val + k * st, val - k * st]).filter(x => more.neg || x > 0), w = more.neg ? [...new Set([...clean, ...near])].filter(x => x !== val).slice(0, 3) : ExerciseGenerators._spread(val, clean, near), s = x => this.v(x) + (unit === '°' ? '°' : unit ? ' ' + unit : '');
    const { neg, ...rest } = more; return { ...this._q(prompt, s(val), w.map(s), explain, rest), ...(neg ? {} : { typed: { v: val, unit: unit || '' } }) };
  },
  // Réponse = une fraction ; errs = [[n, d], …], de valeurs toutes différentes
  _fr(prompt, n, d, errs, explain, more) {
    const g = this.gcd(n, d), N = n / g, D = d / g, out = [];
    for (const [a, b] of [...errs, [D - N, D], [N + 1, D], [N, D + 1], [N + 2, D + 1], [N, D + 3]]) if (a > 0 && b > 0 && a * D !== N * b && !out.some(([x, y]) => x * b === a * y)) out.push([a, b]);
    const s = ([a, b]) => `${a}/${b}`; return { ...this._q(prompt, s([n, d]), out.map(s), explain, more), answer: { t: 'frac', n, d } };
  },

  // ---------- pourcentages ----------
  reduc() {
    const [t, P] = this._p([[10, [30, 45, 60, 70, 80, 90, 120, 150, 250, 400, 800]], [10, [35, 40, 50, 65, 110, 140, 180, 300, 600]], [20, [30, 40, 60, 80, 150, 200]], [25, [40, 60, 80, 120, 200]]]), n = this._p(P), up = Math.random() < 0.3, a = n * t / 100, val = up ? n + a : n - a, o = this._p(['Un article coûte', 'Un vélo coûte', 'Un billet d’avion coûte', 'Un abonnement annuel coûte', 'Un casque audio coûte']);
    return this._num(`${n < 100 && /avion/.test(o) ? 'Un article coûte' : o} ${this.v(n)} €. ${up ? `Quel est son prix après une augmentation de ${t} % ?` : `Quel est son prix après une réduction de ${t} % ?`}`, val, [up ? n - a : n + a, a, up ? n + t : n - t], '€', `${t} % de ${this.v(n)} : ${this.v(a)}. Puis ${this.v(n)} ${up ? '+' : '−'} ${this.v(a)} = ${this.v(val)} €.`, { cat: 'pourcentage' });
  },
  partof() {
    const p = this._p([10, 20, 25, 50, 75]), n = this._p([120, 160, 200, 240, 300, 400, 600, 800]), a = p * n / 100, no = Math.random() < 0.5, [who, w1, w2, w3 = w1] = this._p([['élèves d’un collège', 'portent des lunettes', 'ne portent pas de lunettes'], ['élèves d’un collège', 'participent à un tournoi d’échecs', 'ne participent pas à ce tournoi', 'participent à ce tournoi'], ['adhérents d’un club', 'viennent en vélo', 'ne viennent pas en vélo'], ['arbres d’un parc', 'sont des chênes', 'ne sont pas des chênes']]), [N, ...R] = who.split(' '), val = no ? n - a : a;
    const how = { 10: `${n} ÷ 10 = ${a}`, 20: `${n} ÷ 5 = ${a}`, 25: `${n} ÷ 4 = ${a}`, 50: `${n} ÷ 2 = ${a}`, 75: `${n} ÷ 4 = ${n / 4}, puis 3 × ${n / 4} = ${a}` }[p];
    return this._num(`Sur les ${n} ${N} ${R.join(' ')}, ${p} % ${w1}. Combien ${/^[aeé]/.test(N) ? 'd’' : 'de '}${N} ${no ? w2 : w3} ?`, val, [no ? a : n - a, p, n - p], '', `${p} % de ${n} : ${how}.${no ? ` Puis ${n} − ${a} = ${val}.` : ''}`, { cat: 'pourcentage' });
  },
  pcalc() {
    const n = this._p([45, 60, 70, 80, 90, 120, 150]), t = this._p([10, 15, 20, 30, 5]), up = Math.random() < 0.4, s = up ? '+' : '−', f = `⟦${t}|100⟧`;
    return this._q(`Un article coûte ${n} €. Son prix ${up ? 'augmente' : 'baisse'} de ${t} %. Quel calcul donne son nouveau prix ?`, `${n} ${s} ${f} × ${n}`, [`${n} ${s} ${t}`, `${n} ${s} ${f}`, `${f} × ${n}`], `${t} % de ${n} se calcule par ${f} × ${n}. On ${up ? 'ajoute' : 'retire'} ce résultat à ${n}.`.replace('retire ce résultat à', 'retire ce résultat de'), { cat: 'pourcentage' });
  },
  pprop() {
    const [n, c] = this._p([[25, 4], [50, 2], [20, 5], [200, 0.5], [250, 0.4], [300, 1 / 3], [500, 0.2]]); let p; do { p = this._p([12, 16, 20, 24, 28, 30, 32, 36, 40, 44, 48, 52, 55, 60, 64, 70, 75, 80]); } while (!Number.isInteger(p * n / 100)); const k = p * n / 100;
    const [a, b, e] = this._p([[`Une association a ${n} adhérents, dont ${k} femmes.`, 'de femmes', 0], [`Un verger a ${n} arbres, dont ${k} pommiers.`, 'de pommiers', 0], [`Un club a ${n} membres, dont ${k} débutants.`, 'de débutants', 0]]);
    return this._num(`${a} Quel est le pourcentage ${b} ?`, p, [k, 100 - p, n - k].filter(x => x < 100), '%', `Proportion : ${k}/${n} = ${p}/100. C’est ${p} %.`, { cat: 'pourcentage' });
  },

  // ---------- statistiques ----------
  _serie(n, min, max) { const s = new Set(); while (s.size < n - 1) s.add(min + Math.floor(Math.random() * (max - min + 1))); const l = [...s]; l.push(this._p(l)); return this._mix(l); },
  medimp() {
    const n = this._p([5, 7, 7, 9]); let l, o, m, mean; do { l = this._serie(n, 2, 28); o = [...l].sort((a, b) => a - b); m = o[(n - 1) / 2]; mean = l.reduce((a, b) => a + b) / n; } while (l[(n - 1) / 2] === m);
    return this._num(`Quelle est la médiane de cette série ?<br>${l.join(' ; ')}`, m, [l[(n - 1) / 2], Math.round(mean), o[n - 1] - o[0], o[(n + 1) / 2], o[(n - 3) / 2]], '', `On range : ${o.join(' ; ')}. Il y a ${n} valeurs : la médiane est la ${(n + 1) / 2}e, soit ${m}.`, { cat: 'stats' });
  },
  medpair() {
    const n = this._p([4, 6, 8]); let l, o, a, b; do { l = this._serie(n, 5, 20); o = [...l].sort((x, y) => x - y); a = o[n / 2 - 1]; b = o[n / 2]; } while (a === b || (l[n / 2 - 1] + l[n / 2]) === a + b); const m = (a + b) / 2;
    return this._num(`Quelle est la médiane de cette série ?<br>${l.join(' ; ')}`, m, [(l[n / 2 - 1] + l[n / 2]) / 2, a, b, m + 1, m - 1], '', `On range : ${o.join(' ; ')}. Il y a ${n} valeurs : on prend le milieu entre ${a} et ${b}, soit ${this.v(m)}.`, { cat: 'stats' });
  },
  mean() {
    const n = this._p([4, 4, 5]), m = this._p([8, 9, 10, 11, 12, 13, 14, 15]); let l; do { l = Array.from({ length: n - 1 }, () => m - 5 + Math.floor(Math.random() * 11)); l.push(n * m - l.reduce((a, b) => a + b)); } while (l[n - 1] < 1 || l[n - 1] > 20 || new Set(l).size < 3); const S = n * m, o = [...l].sort((a, b) => a - b);
    return this._num(`Voici les notes d’un élève : ${l.join(' ; ')}. Quelle est la moyenne de ces notes ?`, m, [o[Math.floor(n / 2)], o[n - 1] - o[0], m + 1, m - 1], '', `Somme : ${S}. Il y a ${n} notes : ${S} ÷ ${n} = ${m}.`, { cat: 'stats' });
  },

  // ---------- probabilités ----------
  _bag() { const C = this._mix(['rouges', 'vertes', 'bleues', 'jaunes']).slice(0, this._p([2, 3])), N = C.map(() => this._p([2, 3, 4, 5, 6, 7])); return { C, N, T: N.reduce((a, b) => a + b) }; },
  _say(l) { return l.length < 2 ? l[0] : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; },
  bag() {
    let b; do { b = this._bag(); } while (b.N[0] * 2 === b.T); const { C, N, T } = b, one = C[0].slice(0, -1), list = this._say(this._mix(C.map((c, i) => `${N[i]} boules ${c}`)));
    return this._fr(`Un sac contient ${list}. On tire une boule au hasard. Quelle est la probabilité qu’elle soit ${one} ?`, N[0], T, [[N[0], T - N[0]], [1, C.length], [T - N[0], T], [1, N[0]]], `Il y a ${T} boules en tout, dont ${N[0]} ${C[0]}. La probabilité est ${N[0]}/${T}.`, { cat: 'proba' });
  },
  notbag() {
    let b; do { b = this._bag(); } while (b.N[0] * 2 === b.T); const { C, N, T } = b, one = C[0].slice(0, -1), list = this._say(this._mix(C.map((c, i) => `${N[i]} boules ${c}`)));
    return this._fr(`Un sac contient ${list}. On tire une boule au hasard. Quelle est la probabilité qu’elle ne soit pas ${one} ?`, T - N[0], T, [[N[0], T], [N[0], T - N[0]], [1, T]], `Il y a ${T} boules en tout. ${T - N[0]} ne sont pas ${C[0]} : la probabilité est ${T - N[0]}/${T}.`, { cat: 'proba' });
  },
  contr() {
    const p = this._p([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.15, 0.25, 0.35, 0.45, 0.65, 0.85]), q = Math.round((1 - p) * 100) / 100, [a, b] = this._p([['de tirer une boule rouge', 'de ne pas tirer une boule rouge'], ['de gagner à un jeu', 'de ne pas gagner'], ['qu’il pleuve demain', 'qu’il ne pleuve pas demain']]);
    const w = [p, Math.round((1 + p) * 100) / 100, Math.round((10 - p * 10) * 100) / 100, Math.round((q + 0.1) * 100) / 100].filter(x => x !== q).map(x => this.v(x));
    return { ...this._q(`La probabilité ${a} est ${this.v(p)}. Quelle est la probabilité ${b} ?`, this.v(q), w, `Les deux probabilités ont pour somme 1 : 1 − ${this.v(p)} = ${this.v(q)}.`, { cat: 'proba' }), typed: { v: q, unit: '' } };
  },
  plist() {
    const T = this._p([[ 'pair', x => x % 2 === 0], ['un multiple de 3', x => x % 3 === 0], ['un multiple de 5', x => x % 5 === 0], ['inférieur à 10', x => x < 10]]), n = this._p([8, 10]); let l, k; do { const s = new Set(); while (s.size < n) s.add(2 + Math.floor(Math.random() * 40)); l = [...s].sort((a, b) => a - b); k = l.filter(T[1]).length; } while (k < 2 || k === n / 2 || k > n - 2);
    return this._fr(`Un sac contient ${n} boules. Voici leurs numéros :<br>${l.join(' ; ')}<br>On tire une boule au hasard. Quelle est la probabilité que son numéro soit ${T[0]} ?`, k, n, [[k, n - k], [n - k, n], [1, k], [1, n]], `Numéros qui conviennent : ${l.filter(T[1]).join(' ; ')}. Il y en a ${k} sur ${n} : la probabilité est ${k}/${n}.`, { cat: 'proba' });
  },
  freq() {
    const k = this._p([3, 4, 6, 7]), l = this._mix(Array.from({ length: 10 }, (_, i) => (i < k ? 'pile' : 'face')));
    return this._fr(`On lance 10 fois une pièce. Voici les résultats :<br>${l.join(', ')}.<br>Quelle est la fréquence de « pile » ?`, k, 10, [[1, 2], [k, 10 - k], [10 - k, 10]], `« Pile » apparaît ${k} fois sur 10 lancers : la fréquence est ${k}/10.`, { cat: 'stats' });
  },

  // ---------- nombres et calculs ----------
  sci() {
    const e = this._p([4, 5, 6, 7, 8, -2, -3, -4, -5]), m = this._p([1.2, 2.5, 3.4, 4.58, 5.31, 6.07, 7.9, 8.15, 9.3, 3.112]), pow = x => `10<sup>${this.v(x)}</sup>`, dg = String(m).replace('.', ''), dec = dg.length - 1;
    const txt = e > 0 ? this.v(Math.round(m * 10 ** e)) : '0,' + '0'.repeat(-e - 1) + dg, s = (a, x) => `${this.v(a)} × ${pow(x)}`, S = t => t.replace(/<sup>(.*?)<\/sup>/, (_, x) => [...x].map(c => ({ '−': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }[c])).join(''));
    return this._q(`Quelle est la notation scientifique de ${txt} ?`, S(s(m, e)), [S(s(m, -e)), S(s(Math.round(m * 1000) / 100, e - 1)), S(s(m, e + 1)), S(s(+dg, e - dec))].map(x => x), `Le premier facteur est ${this.v(m)}, compris entre 1 et 10. La virgule se décale de ${Math.abs(e)} rangs${e < 0 ? ' et le nombre est plus petit que 1' : ''} : ${S(s(m, e))}.`, { cat: 'puissance' });
  },
  fsum() {
    const [b, d] = this._p([[3, 4], [2, 3], [5, 7], [2, 5], [3, 5], [4, 5], [3, 7], [2, 7]]), sg = Math.random() < 0.5 ? 1 : -1; let a, c, n; do { a = 1 + Math.floor(Math.random() * (b - 1)); c = 1 + Math.floor(Math.random() * (d - 1)); if (Math.random() < 0.3) a += b; n = a * d + sg * c * b; } while (n <= 0 || this.gcd(a, b) > 1); const D = b * d;
    return this._fr(`Calcule ${a}/${b} ${sg > 0 ? '+' : '−'} ${c}/${d}.`, n, D, [sg > 0 ? [a + c, b + d] : [Math.abs(a - c), Math.abs(d - b)], [a * c, D], [a + c, D]], `Dénominateur commun ${D} : ${a * d}/${D} ${sg > 0 ? '+' : '−'} ${c * b}/${D} = ${n}/${D}.`, { cat: 'fraction' });
  },
  fdiv() {
    let a, b, c, d; do { [a, b, c, d] = [this._p([2, 3, 4, 5, 7]), this._p([3, 4, 5, 7, 8, 9]), this._p([2, 3, 5, 7, 8]), this._p([3, 4, 5, 7, 9])]; } while (this.gcd(a, b) > 1 || this.gcd(c, d) > 1 || this.gcd(a, c) > 1 || this.gcd(b, d) > 1 || new Set([a * d / (b * c), a * c / (b * d), b * c / (a * d), (a + d) / (b + c)]).size < 4);
    return this._fr(`Calcule ${a}/${b} ÷ ${c}/${d}.`, a * d, b * c, [[a * c, b * d], [b * c, a * d], [a + d, b + c]], `On multiplie par l’inverse : ${a}/${b} × ${d}/${c} = ${a * d}/${b * c}.`, { cat: 'fraction' });
  },
  relsum() {
    if (Math.random() < 0.5) { let a, b; do { a = this._p([2.5, 3.5, 4.7, 5.2, 6.4, 7.8, 8.1, 9.6]); b = this._p([1.5, 2.3, 3.5, 4.1, 5.6, 6.2, 7.4]); } while (a === b); const r = Math.round((b - a) * 10) / 10; return this._num(`Calcule −${this.v(a)} + ${this.v(b)}.`, r, [-r, -(a + b), a + b], '', `Les signes sont contraires. On soustrait les distances à zéro : ${this.v(Math.max(a, b))} − ${this.v(Math.min(a, b))} = ${this.v(Math.abs(r))}. Le résultat est ${r < 0 ? 'négatif' : 'positif'} : ${this.v(r)}.`, { cat: 'relatif', neg: true }); }
    let a, b, c, r; do { a = 3 + Math.floor(Math.random() * 10); b = 3 + Math.floor(Math.random() * 14); c = 2 + Math.floor(Math.random() * 9); r = -a + b - c; } while (a === b || r === 0 || Math.abs(r) === c); return this._num(`Calcule −${a} + ${b} − ${c}.`, r, [-r, a + b - c, -a + b + c, -a - b - c], '', `−${a} + ${b} = ${this.v(b - a)}, puis ${this.v(b - a)} − ${c} = ${this.v(r)}.`, { cat: 'relatif', neg: true });
  },
  decfr() {
    const [t, n, d] = this._p([['0,75', 3, 4], ['0,25', 1, 4], ['0,2', 1, 5], ['0,6', 3, 5], ['0,8', 4, 5], ['0,4', 2, 5], ['0,3', 3, 10], ['0,7', 7, 10], ['0,9', 9, 10], ['0,35', 7, 20], ['0,45', 9, 20], ['0,15', 3, 20], ['1,5', 3, 2], ['1,25', 5, 4], ['2,5', 5, 2], ['0,05', 1, 20]]), dec = t.split(',')[1], D = 10 ** dec.length, N = Math.round(parseFloat(t.replace(',', '.')) * D);
    return this._fr(`Écris ${t} sous la forme d’une fraction.`, n, d, [[N, D * 10], [+dec, D / 10 > 1 ? D / 10 : 1], [n, d * 2], [n + d, d]], n === N && d === D ? `${t}, c’est ${N}/${D}.` : `${t}, c’est ${N}/${D}. En simplifiant, on trouve ${n}/${d}.`, { cat: 'fraction' });
  },
  third() {
    const [w, k] = this._p([['le tiers', 3], ['le quart', 4], ['la moitié', 2], ['le cinquième', 5]]), n = k * this._p([6, 7, 8, 9, 12, 15, 18, 25]);
    return this._num(`Quel est ${w} de ${n} ?`.replace('Quel est la', 'Quelle est la'), n / k, [n * k, n - k, n / (k === 2 ? 4 : 2)], '', `On divise par ${k} : ${n} ÷ ${k} = ${n / k}.`, { cat: 'calcul' });
  },

  // ---------- calcul littéral ----------
  _x() { return this._p(['x', 'x', 'a', 'y']); },
  red() {
    const x = this._x(), a = this._p([3, 4, 5, 6, 7, 8]); let b; do { b = this._p([2, 3, 4, 5, 6, 9]); } while (b === a); const sub = a > b + 1 && Math.random() < 0.4;
    return sub ? this._q(`Réduis l’expression ${a}${x} − ${b}${x}.`, `${a - b}${x}`, [`${a - b}`, `${a - b}${x}²`, `${a + b}${x}`], `On compte les ${x} : ${a} − ${b} = ${a - b}. Il reste ${a - b}${x}.`, { cat: 'litteral' })
      : this._q(`Réduis l’expression ${a}${x} + ${b}${x}.`, `${a + b}${x}`, [`${a + b}${x}²`, `${a * b}${x}²`, `${a * b}${x}`], `On compte les ${x} : ${a} + ${b} = ${a + b}. Il y a ${a + b}${x}.`, { cat: 'litteral' });
  },
  dev() {
    const x = this._x(), k = this._p([1, 2, 3, 4, 5]), a = this._p([2, 3, 4, 5]), b = this._p([1, 2, 3, 6, 7]), s = this._p(['−', '+']), c = n => (n === 1 ? '' : n), o = s === '−' ? '+' : '−';
    return this._q(`Développe et réduis ${c(k)}${x}(${a}${x} ${s} ${b}).`, `${k * a}${x}² ${s} ${c(k * b)}${x}`, [`${k * a}${x}² ${s} ${b}`, `${k * a}${x} ${s} ${c(k * b)}${x}`, `${k * a}${x}² ${o} ${c(k * b)}${x}`], `${c(k)}${x} × ${a}${x} = ${k * a}${x}² et ${c(k)}${x} × ${b} = ${c(k * b)}${x}. On obtient ${k * a}${x}² ${s} ${c(k * b)}${x}.`, { cat: 'litteral' });
  },
  fact() {
    const x = this._x(), k = this._p([2, 3, 4, 5, 6, 7, 9]), b = this._p([1, 2, 3, 4, 5, 10].filter(b => b !== k)), s = this._p(['+', '−']);
    return this._q(`Factorise ${k}${x} ${s} ${k * b}.`, `${k}(${x} ${s} ${b})`, [`${k}(${x} ${s} ${k * b})`, `${k}${x}(1 ${s} ${b})`, `${x}(${k} ${s} ${k * b})`], `${k} est un facteur commun : ${k}${x} = ${k} × ${x} et ${k * b} = ${k} × ${b}. On obtient ${k}(${x} ${s} ${b}).`, { cat: 'litteral' });
  },
  conj() {
    const x = this._p(['x', 'x', 'a']), a = this._p([1, 2, 3, 4, 5]); let b; do { b = this._p([2, 3, 4, 5, 6, 7]); } while (b === a); const c = n => (n === 1 ? '' : n), A = `${c(a)}${x}`, sq = `${c(a * a)}${x}²`, w = a === 1 ? [b === 2 ? `${x}² − 2` : `${x}² − ${2 * b}`, `2${x} − ${b * b}`] : [`${a}${x}² − ${b * b}`, `${2 * a}${x} − ${2 * b}`];
    return this._q(`Développe et réduis <span class="nb">(${A} − ${b})(${A} + ${b})</span>.`, `${sq} − ${b * b}`, [`${sq} + ${b * b}`, ...w], `(a − b)(a + b) = a² − b². Ici : (${A})² − ${b}² = ${sq} − ${b * b}.`, { cat: 'litteral' });
  },
  subst() {
    let a, b, x, r; do { a = this._p([-5, -4, -3, -2, 2, 3, 4]); b = this._p([-9, -7, -4, 3, 5, 8]); x = this._p([-3, -2, 2, 3, 4, 5]); r = a * x + b; } while (r === 0 || (a > 0 && x > 0 && b > 0) || a * x === -2 * b || Math.abs(r) === Math.abs(a * x)); const P = n => (n < 0 ? `(${this.v(n)})` : n), s = b < 0 ? '−' : '+', B = Math.abs(b);
    return this._num(`On considère l’expression A = ${this.v(a)}x ${s} ${B}. Combien vaut A pour x = ${this.v(x)} ?`, r, [-a * x + b, a + x + b, a * x - b, -r], '', `A = ${this.v(a)} × ${P(x)} ${s} ${B} = ${this.v(a * x)} ${s} ${B} = ${this.v(r)}.`, { cat: 'litteral', neg: true });
  },
  expr() {
    const n = this._p(['n', 'x', 'y']), L = { 'la moitié': `⟦${n}|2⟧`, 'le double': `2${n}`, 'le carré': `${n}²`, 'le triple': `3${n}`, 'le tiers': `⟦${n}|3⟧` }, W = { 'la moitié': `la moitié de ${n}, c’est ${n} divisé par 2`, 'le double': `le double de ${n}, c’est 2 × ${n}`, 'le carré': `le carré de ${n}, c’est ${n} × ${n}`, 'le triple': `le triple de ${n}, c’est 3 × ${n}`, 'le tiers': `le tiers de ${n}, c’est ${n} divisé par 3` }, k = this._p(Object.keys(L)), num = /tri|tiers/.test(k) ? 3 : 2;
    return this._q(`On note ${n} un nombre. Quelle expression donne ${k} de ${n} ?`, L[k], [...(num === 3 ? [`3${n}`, `⟦${n}|3⟧`, `${n} + 3`, `${n} − 3`] : [`2${n}`, `⟦${n}|2⟧`, `${n}²`, `${n} + 2`]).filter(x => x !== L[k])], `${W[k][0].toUpperCase() + W[k].slice(1)}.`, { cat: 'litteral' });
  },

  // ---------- équations, fonctions, tableaux ----------
  equ() {
    const a = this._p([2, 3, 4, 5, 6, 10]), b = this._p([-15, -12, -8, -5, 3, 4, 7, 9, 16]), neg = Math.random() < 0.4; let x; do { x = this._p([2, 3, 4, 5, 6, 7, 8, 9]); } while (a * x + b === 0 || a * x === Math.abs(b) || (!neg && a * x + b < 0)); if (neg) x = -x; const c = a * x + b, s = b < 0 ? '−' : '+', B = Math.abs(b), C = this.v;
    return this._num(`Quelle est la solution de l’équation ${a}x ${s} ${B} = ${C(c)} ?`, x, [-x, (c + b) / a, c - b - a, c - b], '', `${a}x = ${C(c)} ${b < 0 ? '+' : '−'} ${B} = ${C(a * x)}, donc x = ${C(a * x)} ÷ ${a} = ${C(x)}.`, { cat: 'equation', ...(neg ? { neg: true } : {}) });
  },
  eqcalc() {
    const a = this._p([3, 4, 5, 6, 7]), b = this._p([2, 3, 5, 8].filter(b => b !== a)), c = this._p([20, 23, 25, 30, 32]), m = Math.random() < 0.6, s = m ? '−' : '+', o = m ? '+' : '−';
    return this._q(`Pour résoudre l’équation ${a}x ${s} ${b} = ${c}, quel calcul donne x ?`, `x = ⟦${c} ${o} ${b}|${a}⟧`, [`x = ⟦${c}|${a}⟧ ${o} ${b}`, `x = ${c} × ${a} ${o} ${b}`, `x = ⟦${c} ${s} ${b}|${a}⟧`], `D’abord ${a}x = ${c} ${o} ${b}. Ensuite on divise tout par ${a}.`, { cat: 'equation' });
  },
  image() {
    let a, b, x, r; do { a = this._p([2, 3, 4, 5, -2, -3]); b = this._p([-9, -5, -4, -1, 2, 6, 7]); x = this._p([-2, 2, 3, 4, 5, 6]); r = a * x + b; } while (r === 0 || r === x); const f = this._p(['f', 'g', 'h']), s = b < 0 ? '−' : '+', B = Math.abs(b), P = x < 0 ? `(${this.v(x)})` : x;
    return this._num(`La fonction ${f} est définie par ${f}(x) = ${this.v(a)}x ${s} ${B}. Quelle est l’image de ${this.v(x)} par ${f} ?`, r, [a * x - b, a + x + b, -a * x + b, a * x], '', `${f}(${this.v(x)}) = ${this.v(a)} × ${P} ${s} ${B} = ${this.v(a * x)} ${s} ${B} = ${this.v(r)}.`, { cat: 'fonction', neg: true });
  },
  tabl() {
    let a, k, m; do { a = this._p([3, 4, 5, 6, 7, 8]); k = this._p([2, 3, 4, 5]); m = this._p([2, 3, 4, 5, 10]); } while (m === k || a * m > 60); const b = a * k, c = a * m, r = b * m;
    return this._num(`Ce tableau est un tableau de proportionnalité.<table class="thtab valtab bvtab"><tr><td>${a}</td><td>${b}</td></tr><tr><td>${c}</td><td>?</td></tr></table>Quel nombre remplace le point d’interrogation ?`, r, [c + b - a, b + m, b * a, c * m], '', `Pour passer de ${a} à ${c}, on multiplie par ${m}. On fait de même : ${b} × ${m} = ${r}.`, { cat: 'propor' });
  },

  // ---------- grandeurs et mesures ----------
  vit() {
    const [mn, k] = this._p([[30, 2], [15, 4], [20, 3], [10, 6], [12, 5], [6, 10], [5, 12], [3, 20], [45, 0]]), d = mn === 45 ? this._p([6, 9, 12, 15]) : this._p(k > 5 ? [1.5, 2, 2.5, 4, 5] : [3, 4, 5, 6, 7, 8, 12]), v = Math.round(d * 60 / mn * 100) / 100, who = v <= 16 ? 'Une personne court' : v <= 32 ? 'Une cycliste parcourt' : 'Une voiture parcourt';
    return this._num(`${who} ${this.v(d)} km en ${mn} minutes. Quelle est sa vitesse moyenne, en km/h ?`, v, [d * mn, mn / d, d + mn, v / 2], 'km/h', mn === 45 ? `En 15 minutes : ${d} ÷ 3 = ${d / 3} km. En 60 minutes : 4 × ${d / 3} = ${v} km. La vitesse est ${v} km/h.` : `60 minutes, c’est ${k} fois ${mn} minutes : ${k} × ${this.v(d)} = ${this.v(v)} km en une heure.`, { cat: 'propor' });
  },
  duree() {
    const [v, d] = this._p([[20, 15], [20, 5], [40, 10], [40, 60], [60, 45], [90, 45], [90, 30], [80, 20], [80, 60], [100, 25], [12, 3], [12, 9], [60, 20], [120, 40], [30, 45], [50, 75], [16, 4]]), t = d * 60 / v, part = this.gcd(d, v), who = v <= 16 ? 'Une personne court' : v <= 40 ? 'Un vélo roule' : 'Une voiture roule', n = d / part, D = v / part;
    return this._num(`${who} à ${v} km/h. Combien de minutes met-${who === 'Un vélo roule' ? 'il' : 'elle'} pour parcourir ${d} km ?`, t, [d, 60 - t, t + 15, v - d], 'min', `En une heure, ${v} km. Pour ${d} km, il faut ${n}/${D} d’une heure : ${D === 1 ? `${n} × 60` : n === 1 ? `60 ÷ ${D}` : `${n} × ${60 / D}`} = ${t} minutes.`, { cat: 'propor' });
  },
  dist() {
    const h = this._p([1, 2, 3]), half = this._p([15, 30, 30, 45]), v = this._p([20, 40, 60, 80, 100]), d = v * h + v * half / 60, c = v * half / 60;
    return this._num(`${v <= 20 ? 'Un cycliste roule' : 'Un car roule'} pendant ${h} h ${half} min à la vitesse moyenne de ${v} km/h. Quelle distance parcourt-il ?`, d, [v * h, Math.round(v * (h + half / 100)), v * h + half, v * (h + 1)], 'km', `En ${h} h : ${h} × ${v} = ${h * v} km. En ${half} min : ${c} km. En tout : ${h * v} + ${c} = ${d} km.`, { cat: 'propor' });
  },
  arrive() {
    const h = this._p([7, 8, 9, 13, 14, 16, 17]), m = this._p([10, 15, 20, 25, 35, 40, 45]); let t; do { t = this._p([25, 32, 38, 43, 47, 50, 53, 55]); } while (m + t < 62); const S = (a, b) => `${a} h ${b < 10 ? '0' : ''}${b}`, r = m + t - 60, left = 60 - m;
    return this._q(`Un bus part à ${S(h, m)}. Le trajet dure ${t} min. À quelle heure arrive-t-il ?`, S(h + 1, r), [S(h, r), S(h + 1, r + 10 > 59 ? r - 1 : r + 10), S(h + 2, r)], `De ${S(h, m)} à ${h + 1} h, il y a ${left} min. Il reste ${t} − ${left} = ${t - left} min : le bus arrive à ${S(h + 1, r)}.`, { cat: 'calcul' });
  },
  heure() {
    if (Math.random() < 0.35) { const n = this._p([2, 3, 4, 5, 6]); return this._num(`Un trajet dure ${n * 60} min. Quelle est sa durée, en heures ?`, n, [n * 6, n + 1, n - 1], 'h', `Une heure, c’est 60 minutes : ${n * 60} ÷ 60 = ${n} h.`, { cat: 'calcul' }); }
    const [n, d] = this._p([[1, 10], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [2, 5], [1, 6], [1, 12], [3, 10]]), v = 60 * n / d;
    return this._num(`Combien de minutes y a-t-il dans ${n}/${d} d’heure ?`, v, [d, 100 * n / d, 60 / d, 60 - v], 'min', `Une heure, c’est 60 minutes : 60 ÷ ${d} = ${60 / d}${n > 1 ? `, puis ${n} × ${60 / d} = ${v}` : ''} minutes.`, { cat: 'calcul' });
  },
  conv() {
    const T = this._p([[' L', 'cL', 100, [1.5, 0.75, 2.4, 0.33, 3.2, 0.5], '1 L = 100 cL'], [' L', 'cm³', 1000, [3.57, 1.2, 0.25, 2.8, 4.05, 0.6], '1 L = 1 dm³ = 1 000 cm³'], [' m³', 'L', 1000, [1.5, 0.8, 2.3, 0.45, 3.6], '1 m³ = 1 000 dm³ = 1 000 L']]), [u, w, k, L, rule] = T, a = this._p(L), v = Math.round(a * k * 100) / 100;
    return this._num(`Convertis ${this.v(a)}${u} en ${w}.`, v, [v / 10, v * 10, v / 100, v * 100], w, `${rule}. Donc ${this.v(a)}${u} = ${this.v(a)} × ${this.v(k)} = ${this.v(v)} ${w}.`, { cat: 'aire' });
  },

  // ---------- aires, périmètres, volumes ----------
  pave() {
    const [a, b, c] = this._p([[5, 2, 4], [4, 3, 10], [6, 5, 3], [10, 4, 2], [5, 4, 3], [7, 2, 5], [8, 5, 2], [4.5, 4, 10], [2.5, 4, 6], [6, 4, 5], [9, 2, 5], [3, 3, 10], [7, 4, 10], [12, 5, 2], [8, 3, 5], [6, 2, 10], [15, 2, 4], [3.5, 2, 10], [5, 3, 6], [20, 5, 4]]), v = a * b * c;
    return this._num(`Un pavé droit mesure ${this.v(a)} cm de long, ${b} cm de large et ${c} cm de haut. Quel est son volume ?`, v, [a + b + c, a * b, 2 * (a * b + b * c + a * c), a * b + c], 'cm³', `Longueur × largeur × hauteur : ${this.v(a)} × ${b} × ${c} = ${v} cm³.`, { cat: 'aire' });
  },
  triaire() {
    const [a, b, c] = this._p([[6, 8, 10], [3, 4, 5], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), n = this._p([['A', 'B', 'C'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['R', 'S', 'T']]), v = a * b / 2, sw = Math.random() < 0.5, [p, q] = sw ? [b, a] : [a, b];
    return this._num('Quelle est l’aire de ce triangle ?', v, [a * b, a + b + c, a * c / 2, b * c / 2], 'cm²', `Le triangle est rectangle : on multiplie les côtés de l’angle droit, puis on divise par 2. ${p} × ${q} ÷ 2 = ${v} cm².`, { cat: 'aire', figure: { m: 'draw', tri: { r: 0, s: this._p([1, -1]), code: true, n, a: p, b: q, len: { RP: `${p}\u00a0cm`, RQ: `${q}\u00a0cm`, PQ: `${c}\u00a0cm` } } } });
  },
  disq() {
    const r = this._p([3, 4, 5, 6, 7, 8, 9, 10]), D = Math.random() < 0.6;
    return this._q(`Quel calcul donne l’aire d’un disque de ${D ? `diamètre ${2 * r}` : `rayon ${r}`} cm ?`, `π × ${r}²`, D ? [`π × ${2 * r}²`, `2 × π × ${r}`, `2 × π × ${2 * r}`] : [`π × ${2 * r}²`, `2 × π × ${r}`, `π × ${r}`], `${D ? `Le rayon est la moitié du diamètre : ${2 * r} ÷ 2 = ${r} cm. ` : ''}L’aire d’un disque est π × rayon² : π × ${r}².`, { cat: 'aire' });
  },
  peri() {
    if (Math.random() < 0.5) { const c = this._p([3, 4, 5, 6, 7, 8, 9, 12, 2.5, 3.5]), n = this._p(['Un losange', 'Un carré']); return this._num(`${n} a des côtés de ${this.v(c)} cm. Quel est son périmètre ?`, 4 * c, [c * c, 2 * c, 3 * c], 'cm', `Les quatre côtés ont la même longueur : 4 × ${this.v(c)} = ${4 * c} cm.`, { cat: 'aire' }); }
    const [a, b] = this._p([[10, 5], [12, 4], [9, 6], [15, 5], [8, 3], [20, 7], [11, 4], [14, 6]]); return this._num(`Un rectangle mesure ${a} mm sur ${b} mm. Quel est son périmètre ?`, 2 * (a + b), [a * b, a + b, 2 * a + b], 'mm', `On fait le tour : 2 × (${a} + ${b}) = ${2 * (a + b)} mm.`, { cat: 'aire' });
  },

  // ---------- géométrie ----------
  angsum() {
    const n = this._p(['ABC', 'DEF', 'KLM', 'RST', 'MNP']); if (Math.random() < 0.4) { const a = this._p([25, 28, 32, 35, 40, 48, 55, 62, 65]); return this._num(`Le triangle ${n} est rectangle en ${n[1]}. L’angle de sommet ${n[0]} mesure ${a}°. Combien mesure l’angle de sommet ${n[2]} ?`, 90 - a, [180 - a, a, 100 - a], '°', `Dans un triangle rectangle, les deux angles aigus ont pour somme 90° : 90 − ${a} = ${90 - a}°.`, { cat: 'ang' }); }
    let a, b; do { a = this._p([30, 40, 45, 47, 53, 60, 65, 70, 75, 100]); b = this._p([25, 35, 40, 50, 53, 60, 65, 80]); } while (a === b || a + b > 160 || a + b === 90); const v = 180 - a - b;
    return this._num(`Dans le triangle ${n}, l’angle de sommet ${n[0]} mesure ${a}° et l’angle de sommet ${n[1]} mesure ${b}°. Combien mesure l’angle de sommet ${n[2]} ?`, v, [a + b, 180 - a, 180 - b, 360 - a - b], '°', `La somme des angles d’un triangle est 180° : 180 − ${a} − ${b} = ${v}°.`, { cat: 'ang' });
  },
  // adj : on cherche le côté adjacent (sinon l'hypoténuse)
  cosf(adj) {
    const n = this._p([['A', 'B', 'C'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['R', 'S', 'T']]), [R, P, Q] = n, h = this._p([5, 6, 8, 10, 12]), x = this._p([35, 40, 50, 60, 65]), b = 10 * Math.cos(x * Math.PI / 180), a = 10 * Math.sin(x * Math.PI / 180), L = `${h}\u00a0cm`, A = `${R}${Q}`, H = `${P}${Q}`;
    const F = [`${h} × cos(${x}°)`, `${h} ÷ cos(${x}°)`, `${h} × sin(${x}°)`, `${h} ÷ sin(${x}°)`], right = adj ? F[0] : F[1];
    return this._q(`Le triangle ${n.join('')} est rectangle en ${R}. Quel calcul donne la longueur ${adj ? A : H}, en cm ?`, right, F, adj ? `cos(${x}°) = ${A}/${H}. On connaît l’hypoténuse, donc ${A} = ${H} × cos(${x}°) = ${h} × cos(${x}°).` : `cos(${x}°) = ${A}/${H}. On cherche l’hypoténuse, donc ${H} = ${A} ÷ cos(${x}°) = ${h} ÷ cos(${x}°).`, { cat: 'trigonometrie', figure: { m: 'draw', tri: { r: 0, s: this._p([1, -1]), code: true, n, a, b, mark: 'Q', mt: `${x}°`, len: adj ? { PQ: L, RQ: '?' } : { PQ: '?', RQ: L } } } });
  },
  thal() {
    const p = this._p([[3, 4, 5], [4, 5, 6], [3, 5, 6], [4, 6, 7], [5, 6, 8], [4, 5, 7]]), m = this._p([2, 3]), n = this._p(ThalKit.NAMES).split(''), g = p.map(x => x * m), [S, M, N, B, C] = n, k = this._p(['g3', 'p3', 'g1']), cm = x => `${x}\u00a0cm`;
    const len = k === 'g1' ? { p1: cm(p[0]), g1: '?', p3: cm(p[2]), g3: cm(g[2]) } : { p1: cm(p[0]), g1: cm(g[0]), p3: k === 'p3' ? '?' : cm(p[2]), g3: k === 'g3' ? '?' : cm(g[2]) }, val = { g3: g[2], p3: p[2], g1: g[0] }[k], name = { g3: B + C, p3: M + N, g1: S + B }[k];
    const ratio = k === 'g1' ? `De ${M}${N} à ${B}${C}, on multiplie par ${m} (${p[2]} × ${m} = ${g[2]})` : `De ${S}${M} à ${S}${B}, on multiplie par ${m} (${p[0]} × ${m} = ${g[0]})`, end = k === 'p3' ? `Donc ${name} = ${g[2]} ÷ ${m} = ${val} cm.` : `Donc ${name} = ${k === 'g3' ? p[2] : p[0]} × ${m} = ${val} cm.`;
    return this._num(`Les points ${S}, ${M}, ${B} sont alignés. Les points ${S}, ${N}, ${C} sont alignés. Les droites (${M}${N}) et (${B}${C}) sont parallèles. Combien mesure ${name} ?`, val, k === 'g3' ? [p[2] + g[0] - p[0], p[2], g[0] + p[2]] : k === 'p3' ? [g[2] - g[0] + p[0], g[2] - p[0], g[2] * m] : [p[0] + g[2] - p[2], g[2] - p[0], p[0] + p[2]], 'cm', `D’après le théorème de Thalès, les longueurs sont proportionnelles. ${ratio}. ${end}`, { cat: 'thales', figure: ThalKit.fig({ n, g, k: 1 / m, s: this._p([1, -1]), len }) });
  },

  // ---------- divisibilité, programmes ----------
  _ds(n) { return [...String(n)].reduce((a, c) => a + +c, 0); },
  divis() {
    const d = this._p([3, 9]), R = () => this._p([100, 300, 900, 1200, 2000]) + Math.floor(Math.random() * 99); let y, l; do { y = R(); } while (this._ds(y) % d || y % 10 === 0); do { l = [R(), R(), R()]; } while (l.some(x => this._ds(x) % d === 0) || new Set(l).size < 3 || !l.some(x => x % 10 === 3 || x % 10 === 9)); const v = x => this.v(x);
    return this._q(`Lequel de ces nombres est divisible par ${d} ?`, v(y), l.map(v), `On additionne les chiffres : ${[...String(y)].join(' + ')} = ${this._ds(y)}. ${this._ds(y)} est divisible par ${d}, donc ${v(y)} aussi.`, { cat: 'div' });
  },
  prog() {
    const x = this._p([1, 2, 3, 4, 5]), a = this._p([2, 4, 6, 8]), b = this._p([2, 4, 6, 10, 12]), r = (x * a + b) / 2;
    return this._num(`Voici un programme de calcul :<br>• choisir un nombre ;<br>• le multiplier par ${a} ;<br>• ajouter ${b} ;<br>• diviser par 2.<br>On choisit ${x}. Quel est le résultat ?`, r, [x * a + b, x * a + b / 2, (x + a + b) / 2, x * (a + b) / 2], '', `${x} × ${a} = ${x * a}, puis ${x * a} + ${b} = ${x * a + b}, puis ${x * a + b} ÷ 2 = ${r}.`, { cat: 'litteral' });
  },
};

BrevetKit.SLOTS = [
  { id: 'pct', name: 'Pourcentages', always: true, items: [{ k: 'reduc', les: 'pct:l4', w: 3 }, { k: 'partof', les: 'pct:l3', w: 2 }, { k: 'pcalc', les: 'pct:l5' }, { k: 'pprop', les: 'pct:l7' }] },
  { id: 'stat', name: 'Statistiques', always: true, items: [{ k: 'medimp', les: 'stat:st8', w: 3 }, { k: 'medpair', les: 'stat:st8' }, { k: 'mean', les: 'stat:st5' }] },
  { id: 'proba', name: 'Probabilités', always: true, items: [{ k: 'bag', les: 'proba:pb2', w: 2 }, { k: 'notbag', les: 'proba:pb8' }, { k: 'contr', les: 'proba:pb8' }, { k: 'plist', les: 'proba:pb6' }, { k: 'freq', les: 'proba:pb7' }] },
  { id: 'nombres', name: 'Nombres et fractions', always: true, items: [{ k: 'sci', les: 'puis:pu4', w: 2 }, { k: 'fsum', les: 'frac:f7' }, { k: 'fdiv', les: 'frac:f14' }, { k: 'relsum', les: 'rel:r9' }, { k: 'decfr', les: 'frac:f2' }, { k: 'third', les: 'frac:f4' }] },
  { id: 'lit', name: 'Calcul littéral', always: true, items: [{ k: 'red', les: 'lit:c7' }, { k: 'dev', les: 'lit:c14' }, { k: 'fact', les: 'lit:c9' }, { k: 'conj', les: 'lit:c19' }, { k: 'subst', les: 'lit:c4' }, { k: 'expr', les: 'lit:c2' }] },
  { id: 'geo', name: 'Géométrie', always: true, items: [{ k: 'angsum', les: 'ang:an6' }, { k: 'iso', les: 'ang:an7', spec: { ang: 'a7' } }, { k: 'quad', les: 'ang:an10', spec: { ang: ['a10', 'b10'] } }, { k: 'cosq', les: 'trig:co2', spec: { trig: 'a2' } }, { k: 'cosadj', fn: 'cosf', arg: true, les: 'trig:co6' }, { k: 'coshyp', fn: 'cosf', arg: false, les: 'trig:co7' }, { k: 'thal', les: 'thales:th3' }] },
  { id: 'eq', name: 'Équations et fonctions', items: [{ k: 'equ', les: 'eq:e9', w: 2 }, { k: 'eqcalc', les: 'eq:e9' }, { k: 'image', les: 'fonc:fn6' }, { k: 'graph', les: 'fonc:fn1', spec: { fonc: 'b1' } }, { k: 'tabl', th: 'mesure', les: 'prop:p5' }] },
  { id: 'mesure', name: 'Vitesses et mesures', items: [{ k: 'vit', les: 'prop:p10' }, { k: 'duree', les: 'prop:p10' }, { k: 'dist', les: 'prop:p10' }, { k: 'arrive', les: '' }, { k: 'heure', les: 'frac:f4' }, { k: 'conv', les: 'aire:av14' }] },
  { id: 'aire', name: 'Aires et volumes', items: [{ k: 'pave', les: 'aire:av13' }, { k: 'triaire', les: 'aire:av8' }, { k: 'disq', les: 'aire:av10' }, { k: 'peri', les: 'aire:av2' }] },
  { id: 'repere', name: 'Repère et symétries', items: [{ k: 'coords', les: 'rel:r5', spec: { rel: 'coords' } }, { k: 'axe', les: 'rel:r2', spec: { rel: 'read' } }, { k: 'symc', les: 'sym:sy7', spec: { sym: 'a7' } }, { k: 'transl', les: 'sym:sy14', spec: { sym: 'a14' } }, { k: 'transf', les: 'sym:sy20', spec: { sym: 'a20' } }, { k: 'divis', th: 'nombres', les: 'div:dv8', w: 2 }, { k: 'prog', th: 'lit', les: 'rel:r15' }] }
];
BrevetKit.NAMES = { arrive: 'Calculer une heure d’arrivée' };   // modèle sans leçon dans l'app
