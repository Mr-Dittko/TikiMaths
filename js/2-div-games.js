/* ===== 2 · DATA JEU « LA CHAÎNE DES NOMBRES » (6e) : de nombre en nombre, chaque nombre est un multiple ou un diviseur du précédent, et ne sert qu'une fois. Aucun DOM. ===== */
const ChainGames = {
  linked(a, b) { return a !== b && (a % b === 0 || b % a === 0); },
  // Nombres encore possibles après la chaîne
  next(chain) { const a = chain[chain.length - 1], out = []; for (let n = 1; n <= CONFIG.DIV_GAMES.MAX; n++) if (!chain.includes(n) && this.linked(a, n)) out.push(n); return out; },
  // Trois manches : [départ, longueur à atteindre] ; départs différents
  rounds() { const l = LitKit._mix(CONFIG.DIV_GAMES.STARTS); return CONFIG.DIV_GAMES.GOALS.map((goal, i) => ({ start: l[i], goal })); },
  // Une chaîne de la longueur voulue (on va d'abord vers les nombres qui ont le moins de suites)
  solve({ start, goal }) {
    let left = 20000; const go = c => { if (c.length >= goal) return c; if (left-- < 0) return null; for (const n of this.next(c).map(n => [n, this.next([...c, n]).length]).sort((a, b) => a[1] - b[1])) { const r = go([...c, n[0]]); if (r) return r; } return null; };
    return go([start]);
  },
  check(chain, n) {
    const a = chain[chain.length - 1];
    if (chain.includes(n)) return { ok: false, why: `${n} est déjà dans la chaîne.` };
    if (!this.linked(a, n)) return { ok: false, why: `${n} n’est ni un multiple ni un diviseur de ${a}.` };
    return { ok: true, why: n > a ? `${n} = ${a} × ${n / a}, donc ${n} est un multiple de ${a}.` : `${a} = ${n} × ${a / n}, donc ${n} est un diviseur de ${a}.` };
  }
};
/* ===== JEU « LE CHIFFRE CACHÉ » (5e) : dans 4■7, trouver tous les chiffres qui rendent le nombre divisible par 3, par 9, ou par 2 et par 3. ===== */
const HiddenGames = {
  value(t, d) { return +t.digits.map((x, i) => (i === t.at ? d : x)).join(''); },
  good(t) { return Array.from({ length: 10 }, (_, d) => d).filter(d => t.by.every(k => this.value(t, d) % k === 0)); },
  // Le chiffre caché n'est jamais le premier : 0 est donc toujours permis
  rounds() {
    return CONFIG.DIV_GAMES.HIDDEN.map(({ by, size }) => { for (;;) { const t = { by, at: LitKit._int(1, size - 1), digits: Array.from({ length: size }, (_, i) => LitKit._int(i ? 0 : 1, 9)) }; if (by.length > 1) t.at = size - 1; if (this.good(t).length) return t; } });
  },
  goal(t) { return `divisible par ${t.by.join(' et par ')}`; },
  show(t, c = '■') { return t.digits.map((x, i) => (i === t.at ? c : x)).join('').replace(/(.)(?=(.{3})+$)/g, '$1\u00a0'); },
  sum(t) { return t.digits.reduce((s, x, i) => s + (i === t.at ? 0 : x), 0); },
  // Réponse de l'élève : d'abord un chiffre faux, sinon un oubli
  check(t, picks) {
    const g = this.good(t), bad = picks.find(d => !g.includes(d)), S = this.sum(t);
    if (bad !== undefined) { const k = t.by.find(k => this.value(t, bad) % k), n = AireKit._v(this.value(t, bad)); return { ok: false, why: k === 2 ? `Avec ${bad}, on obtient ${n} : ce nombre est impair.` : `Avec ${bad}, la somme des chiffres est ${S + bad} : ce n’est pas un multiple de ${k}.` }; }
    if (picks.length < g.length) return { ok: false, why: picks.length ? 'Ces chiffres conviennent, mais il en manque.' : 'Touche au moins un chiffre.' };
    return { ok: true, why: `${g.length > 1 ? `Sommes des chiffres : ${g.map(d => S + d).join(' ; ')}` : `Somme des chiffres : ${S + g[0]}`}.` };
  },
  help(t) { const [a, ...r] = t.digits.filter((_, i) => i !== t.at), k = t.by[t.by.length - 1]; return `Sans le chiffre caché : ${[a, ...r].join(' + ')} = ${this.sum(t)}. Quels chiffres faut-il ajouter pour obtenir un multiple de ${k} ?${t.by.includes(2) ? ' Le chiffre caché est aussi celui des unités.' : ''}`; }
};
/* ===== JEU « L'ARBRE À FACTEURS » (4e) : casser un nombre en deux facteurs, puis recommencer jusqu'aux nombres premiers. Tous les arbres exacts sont acceptés. ===== */
const TreeGames = {
  // Une manche par nombre de facteurs premiers ; nombres différents
  rounds() { const seen = []; return CONFIG.DIV_GAMES.TREE.map(({ size, max }) => { const l = []; for (let n = 12; n <= max; n++) { const F = DivKit._fac(n); if (F.length === size && new Set(F).size > 1 && F[F.length - 1] <= CONFIG.DIV_GAMES.TREE_PRIME && !seen.includes(n)) l.push(n); } const v = LitKit._p(l); seen.push(v); return v; }); },
  // Feuilles de l'arbre, de gauche à droite : [chemin, nombre]
  leaves(t, path = '') { return t.length > 1 ? [...this.leaves(t[1], path + 0), ...this.leaves(t[2], path + 1)] : [[path, t[0]]]; },
  at(t, path) { return [...path].reduce((k, i) => k[+i + 1], t); },
  // Casser la feuille `path` avec le facteur d
  cut(t, path, d) {
    const k = this.at(t, path), n = k[0];
    if (DivKit._prime(n)) return { ok: false, why: `${n} est premier : on ne peut plus le casser.` };
    if (d === 0) return { ok: false, why: '0 n’est un facteur d’aucun de ces nombres.' };
    if (d === 1 || d === n) return { ok: false, why: `${n} = 1 × ${n} : cela ne casse pas le nombre.` };
    if (d > n || n % d) return { ok: false, why: d > n ? `${d} est plus grand que ${n}.` : `${n} = ${d} × ${Math.floor(n / d)} + ${n % d} : ${d} n’est pas un diviseur de ${n}.` };
    k.push([d], [n / d]); return { ok: true, why: `${n} = ${d} × ${n / d}` };
  },
  // L'élève pense avoir fini
  done(t) { const bad = this.leaves(t).map(l => l[1]).find(n => !DivKit._prime(n)); return bad ? { ok: false, why: `Pas encore : ${bad} n’est pas premier.` } : { ok: true, why: `${t[0]} = ${DivKit._dec(t[0])}` }; }
};
/* ===== JEU « LES DEUX PHARES » (3e) : deux phares clignotent à des rythmes différents ; prévoir leur prochain éclair commun, puis le voir arriver. ===== */
const BeaconGames = {
  // Une manche par ligne de CONFIG.DIV_GAMES.BEACONS ; peu d'éclairs avant la rencontre, pour que l'animation reste courte
  rounds() {
    const C = CONFIG.DIV_GAMES; return C.BEACONS.map(([lo, hi]) => { const l = []; for (let a = 4; a <= hi; a++) for (let b = 4; b <= hi; b++) { const m = DivKit._lcm(a, b); if (a % b && b % a && m >= lo && m <= hi && m / a + m / b <= C.FLASHES && Math.max(...DivKit._fac(m)) <= C.TREE_PRIME) l.push({ a, b, m }); } return LitKit._p(l); });
  },
  check({ a, b, m }, v) {
    if (v === 0) return { ok: false, why: '0, c’est maintenant. Cherche le prochain éclair commun.' };
    for (const [k, n] of [[a, 'rouge'], [b, 'vert']]) if (v % k) return { ok: false, why: `${v} n’est pas un multiple de ${k} : le phare ${n} ne s’allume pas.` };
    return v === m ? { ok: true, why: `${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}` } : { ok: false, why: `À ${v} s, les deux s’allument, mais il y a un éclair commun avant.` };
  },
  help({ a, b }) { return `${a} = ${DivKit._exp(a)} et ${b} = ${DivKit._exp(b)}. Prends chaque facteur premier, avec son plus grand exposant.`; },
  // Éclairs dans l'ordre : [seconde, rouge allumé, vert allumé], jusqu'à la rencontre
  flashes({ a, b, m }) { const l = []; for (let t = 1; t <= m; t++) if (t % a === 0 || t % b === 0) l.push([t, t % a === 0, t % b === 0]); return l; }
};
