/* Jeu « L'expédition » (6e) : les huit missions, dans les trois lieux (Poerava, Teva, Tiki), à l'endroit et retournées, jusqu'à la victoire (voir verif/chapitre.js) */
const ATELIER = require('./_atelier.js');
module.exports = [async ({ p, look, click, bad }) => {
  for (const [hero, flip] of [['a', false], ['b', true], ['', false]]) {
    await p.evaluate(([hero, flip]) => { state.hero.id = hero; state.chapters.algo.manip = {}; state.algo.lv = 0; QuestGames.__l = QuestGames.__l || QuestGames.level; QuestGames.level = (n, l) => (window.__task = QuestGames.__l.call(QuestGames, n, l, flip)); UI.go('manipAlgoQuest', 'algo', 0); }, [hero, flip]);
    await look(`expedition-${hero}-menu`); const N = await p.evaluate(() => QuestGames.LEVELS.length); if (!await click('▶ Commencer')) bad.push('expédition : pas de départ');
    for (let k = 0; k < N; k++) { await ATELIER({ p, look, bad, name: `expedition-${hero}-m${k + 1}` }); if (!(await click('Mission suivante') || await click('Terminer'))) { bad.push(`expédition : bloquée à la mission ${k + 1}`); break; } }
    await look(`expedition-${hero}-fin`); if (!await p.evaluate(() => state.chapters.algo.manip.m0 && state.algo.lv === QuestGames.LEVELS.length)) bad.push('expédition non gagnée');
    await p.evaluate(() => UI.go('manipAlgoQuest', 'algo', 0)); await look(`expedition-${hero}-menu-fini`);
  }
}, async ({ p, look, click, bad }) => {   // Jeu « Les blocs mélangés » (5e), deux parties
  await p.evaluate(() => { MixGames.__l = MixGames.__l || MixGames.level; MixGames.level = n => (window.__task = MixGames.__l.call(MixGames, n)); });
  for (const g of [1, 2]) { await p.evaluate(() => { state.chapters.algo.manip = {}; UI.go('manipAlgoMix', 'algo', 1); }); const N = await p.evaluate(() => MixGames.ROUNDS);
    for (let k = 0; k < N; k++) { await ATELIER({ p, look, bad, name: `blocs${g}-f${k + 1}` }); if (!(await click('Figure suivante') || await click('Terminer'))) { bad.push(`blocs mélangés : bloqué à la figure ${k + 1}`); break; } }
    await look(`blocs${g}-fin`); if (!await p.evaluate(() => state.chapters.algo.manip.m1)) bad.push('blocs mélangés : jeu non gagné'); }
}, async ({ p, look, bad }) => {   // Jeu « Le contrôleur » (4e), trois parties : une mauvaise réponse, puis la bonne
  await p.evaluate(() => { ControlGames.__l = ControlGames.__l || ControlGames.level; ControlGames.level = n => (window.__g = ControlGames.__l.call(ControlGames, n)); });
  for (const g of [1, 2, 3]) {
    await p.evaluate(() => { state.chapters.algo.manip = {}; UI.go('manipAlgoControl', 'algo', 2); });
    for (let n = 0; n < 5; n++) { const N = await p.evaluate(() => __g.qs.length); for (let k = 0; k < N; k++) {
      await look(`controleur${g}-p${n + 1}-q${k + 1}`); for (const ok of [false, true]) { await p.evaluate(([k, ok]) => { const q = __g.qs[k], j = ok ? q.right : (q.right + 1) % 4; document.querySelectorAll('.choices .choice')[j].click(); }, [k, ok]); await look(`controleur${g}-p${n + 1}-q${k + 1}-${ok ? 'juste' : 'faux'}`); }
      if (!await p.evaluate(() => { const b = document.querySelector('.btn.big'); if (b) b.click(); return !!b; })) bad.push(`contrôleur : bloqué au programme ${n + 1}`);
    } }
    await look(`controleur${g}-fin`); if (!await p.evaluate(() => state.chapters.algo.manip.m2)) bad.push('contrôleur : jeu non gagné');
  }
}, async ({ p, look, click, bad }) => {   // Jeu « La rosace » (3e), deux parties
  await p.evaluate(() => { RoseGames.__l = RoseGames.__l || RoseGames.level; RoseGames.level = n => { const g = RoseGames.__l.call(RoseGames, n); window.__task = { rose: true, ...g }; return g; }; });
  for (const g of [1, 2]) { await p.evaluate(() => { state.chapters.algo.manip = {}; UI.go('manipAlgoRose', 'algo', 3); }); const N = await p.evaluate(() => RoseGames.ROUNDS);
    for (let k = 0; k < N; k++) { await ATELIER({ p, look, bad, name: `rosace${g}-f${k + 1}` }); if (!(await click('Rosace suivante') || await click('Terminer'))) { bad.push(`rosace : bloquée à la figure ${k + 1}`); break; } }
    await look(`rosace${g}-fin`); if (!await p.evaluate(() => state.chapters.algo.manip.m3)) bad.push('rosace : jeu non gagné'); }
}];
