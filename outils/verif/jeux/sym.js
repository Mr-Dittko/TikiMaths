/* Jeux du chapitre « Symétries et transformations » : parties complètes, avec erreurs, aide et victoire (voir verif/chapitre.js) */
module.exports = [async ({ p, look, click, bad }) => {
  // « Le miroir » (6e) : à chaque manche, trois mauvais points et l'aide, puis chaque sommet
  for (let r = 0; r < 6; r++) {
    await p.evaluate(() => { state.chapters.sym.manip = {}; if (!window.__m) { window.__m = MirrorGames.rounds; MirrorGames.rounds = () => window.__r = window.__m.call(MirrorGames); } UI.go('manipSymMirror', 'sym', 0); });
    const N = await p.evaluate(() => __r.length), tap = async (s, k, ok) => { const n = await p.evaluate(([s, k, ok]) => { const t = __r[s], n = CONFIG.SYM_GAMES.SIZE, l = MirrorGames.spots().filter(d => MirrorGames.check(t, t.todo[k], d).ok === ok), d = l[Math.floor(Math.random() * l.length)]; return (n - 1 - d[1]) * n + d[0]; }, [s, k, ok]); await p.locator('#app .dot').nth(n).click(); };
    for (let s = 0; s < N; s++) {
      const name = await p.evaluate(s => __r[s].set + '-' + __r[s].name.replace(/\W/g, ''), s), m = await p.evaluate(s => __r[s].todo.length, s); await look('miroir-' + name);
      for (let k = 0; k < 3; k++) { await tap(s, 0, false); await look(`miroir-${name}-faux${k}`); }
      if (!await click('Aide')) bad.push('miroir : pas d’aide'); await look(`miroir-${name}-aide`);
      for (let k = 0; k < m; k++) { await tap(s, k, true); await look(`miroir-${name}-${k === m - 1 ? 'fini' : 'p' + k}`); }
      if (!(await click('Manche suivante') || await click('Terminer'))) { bad.push('miroir bloqué'); break; }
    }
    await look('miroir-fin'); if (!await p.evaluate(() => state.chapters.sym.manip.m0)) bad.push('miroir non gagné');
  }
}];
