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
}, async ({ p, look, click, bad }) => {
  // « Trouve le centre » (5e) : à chaque manche, trois mauvais points, l'aide, puis le centre
  for (let r = 0; r < 8; r++) {
    await p.evaluate(() => { state.chapters.sym.manip = {}; if (!window.__c) { window.__c = CenterGames.rounds; CenterGames.rounds = () => window.__r = window.__c.call(CenterGames); } UI.go('manipSymCenter', 'sym', 1); });
    const N = await p.evaluate(() => __r.length), tap = async (s, ok) => { const n = await p.evaluate(([s, ok]) => { const t = __r[s], n = CONFIG.SYM_CENTER.SIZE, l = CenterGames.spots().filter(d => CenterGames.check(t, d).ok === ok), d = l[Math.floor(Math.random() * l.length)]; return (n - 1 - d[1]) * n + d[0]; }, [s, ok]); await p.locator('#app .dot').nth(n).click(); };
    for (let s = 0; s < N; s++) {
      const name = `centre-${r}-${s}`; await look(name); for (let k = 0; k < 3; k++) { await tap(s, false); await look(`${name}-faux${k}`); }
      if (!await click('Aide')) bad.push('centre : pas d’aide'); await look(`${name}-aide`); await tap(s, false); await look(`${name}-aide-faux`); await tap(s, true); await look(`${name}-fini`);
      if (!(await click('Manche suivante') || await click('Terminer'))) { bad.push('centre bloqué'); break; }
    }
    await look('centre-fin'); if (!await p.evaluate(() => state.chapters.sym.manip.m1)) bad.push('centre non gagné');
  }
}, async ({ p, look, click, bad }) => {
  // « Glisse le motif » (4e) : à chaque manche, deux mauvais trajets, l'aide, puis le bon
  for (let r = 0; r < 8; r++) {
    await p.evaluate(() => { state.chapters.sym.manip = {}; if (!window.__g) { window.__g = SlideGames.rounds; SlideGames.rounds = () => window.__r = window.__g.call(SlideGames); } UI.go('manipSymSlide', 'sym', 2); });
    const N = await p.evaluate(() => __r.length), move = async ([x, y]) => { for (const [n, k] of [[x < 0 ? 0 : 1, Math.abs(x)], [y > 0 ? 3 : 2, Math.abs(y)]]) for (let i = 0; i < k; i++) await p.locator('#app .g-row button').nth(n).click(); };
    for (let s = 0; s < N; s++) {
      const name = `glisse-${r}-${s}`, v = await p.evaluate(s => __r[s].v, s), one = await p.evaluate(s => { const t = __r[s], n = CONFIG.SYM_SLIDE.SIZE - 1; return [[1, 0], [-1, 0], [0, 1], [0, -1]].find(d => SymKit.inside(SymKit.move(t.S, ...d), n, n) && !(d[0] === t.v[0] && d[1] === t.v[1])); }, s); await look(name);
      await move(one); if (!await click('Valider')) bad.push('glisse : pas de Valider'); await look(`${name}-faux0`); await click('Valider'); await look(`${name}-faux1`);
      if (!await click('Aide')) bad.push('glisse : pas d’aide'); await look(`${name}-aide`); await click('Valider'); await look(`${name}-aide-faux`); await move([-one[0], -one[1]]); await move(v); await look(`${name}-place`); await click('Valider'); await look(`${name}-fini`);
      if (!(await click('Manche suivante') || await click('Terminer'))) { bad.push('glisse bloqué'); break; }
    }
    await look('glisse-fin'); if (!await p.evaluate(() => state.chapters.sym.manip.m2)) bad.push('glisse non gagné');
  }
}, async ({ p, look, click, bad }) => {
  // « Place l'image » (3e) : à chaque manche, trois mauvais points, l'aide, puis chaque sommet
  for (let r = 0; r < 8; r++) {
    await p.evaluate(() => { state.chapters.sym.manip = {}; if (!window.__p) { window.__p = PlaceGames.rounds; PlaceGames.rounds = () => window.__r = window.__p.call(PlaceGames); } UI.go('manipSymPlace', 'sym', 3); });
    const N = await p.evaluate(() => __r.length), tap = async (s, k, ok) => { const n = await p.evaluate(([s, k, ok]) => { const t = __r[s], n = CONFIG.SYM_PLACE.SIZE, l = PlaceGames.spots().filter(d => PlaceGames.check(t, t.A[k], d).ok === ok), d = l[Math.floor(Math.random() * l.length)]; return (n - 1 - d[1]) * n + d[0]; }, [s, k, ok]); await p.locator('#app .dot').nth(n).click(); };
    for (let s = 0; s < N; s++) {
      const name = `place-${r}-${s}`, m = await p.evaluate(s => __r[s].A.length, s); await look(name); for (let k = 0; k < 3; k++) { await tap(s, 0, false); await look(`${name}-faux${k}`); }
      if (!await click('Aide')) bad.push('place : pas d’aide'); await look(`${name}-aide`); await tap(s, 0, false); await look(`${name}-aide-faux`);
      for (let k = 0; k < m; k++) { await tap(s, k, true); await look(`${name}-${k === m - 1 ? 'fini' : 'p' + k}`); }
      if (!(await click('Manche suivante') || await click('Terminer'))) { bad.push('place bloqué'); break; }
    }
    await look('place-fin'); if (!await p.evaluate(() => state.chapters.sym.manip.m3)) bad.push('place non gagné');
  }
}];
