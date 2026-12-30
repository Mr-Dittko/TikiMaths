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
