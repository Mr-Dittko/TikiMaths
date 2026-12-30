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
