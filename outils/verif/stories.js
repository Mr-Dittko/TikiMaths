// Mini-problèmes de Poerava et Teva : chaque écran (énoncé, trois coups de pouce, étapes, réussite, échec), 3 tailles.
// Usage : node outils/verif/stories.js [dossier de captures] [dark] [tirages]
const { browser } = require('../app.js'), path = require('path'), scan = require('./scan.js'), OUT = process.argv[2], DARK = process.argv[3] === 'dark', REP = +process.argv[4] || 4;
(async () => { const bad = [], errs = []; let n = 0;
  await Promise.all([[360, 740], [412, 915], [768, 1024]].map(async ([w, hh], wi) => { const B = await browser(w, hh), p = await B.page({ grade: 3 }); p.setDefaultTimeout(5000); if (DARK) await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    let r = 0; const look = async name => { n++; await p.waitForTimeout(25); const b = await p.evaluate(scan); if (b.length) bad.push(`${w}-${name} : ${b.join(' ; ')}`); if (OUT && ((!wi && !r) || b.length)) await p.screenshot({ path: path.join(OUT, `${w}-${name}${r ? '-' + r : ''}.png`) }); };
    const tap = t => p.evaluate(t => { const b = [...document.querySelectorAll('#app button')].find(x => x.textContent === t); if (!b) throw Error('bouton absent : ' + t); b.click(); }, t), type = async v => { for (const c of String(v).replace('.', ',')) await tap(c); await tap('Valider'); };
    const give = async (x, ok) => (x.c ? tap(x.c[ok ? x.a : (x.a + 1) % x.c.length]) : type(ok ? x.v : Math.round((x.v + 1) * 100) / 100));
    for (; r < (wi ? 1 : REP); r++) for (const k of await p.evaluate(() => Object.keys(Stories.INFO))) {
      const go = () => p.evaluate(k => { const q = Stories.question(k); Session.start({ questions: [q] }); UI.go('session'); return q.story; }, k); let s = await go();
      await look(`${k}-1`); await give(s.asks[0], true); await look(`${k}-2`); await give(s.asks[1], true); await look(`${k}-3juste`);
      s = await go(); await give(s.asks[0], false); await give(s.asks[1], false); await look(`${k}-4essai`); await tap('💡 Un coup de pouce'); await look(`${k}-5aide`); await give(s.asks[0], true); await look(`${k}-5aideb`); await tap('💡 Voir le schéma'); await look(`${k}-6schema`); await tap('💡 Les étapes');
      for (const [i, x] of s.steps.entries()) { await look(`${k}-7etape${i + 1}`); await type(x[2]); } await look(`${k}-8fin`); await give(s.asks[1], false); await look(`${k}-9rate`); }
    errs.push(...B.errs); await B.close(); }));
  console.log(`${n} écrans, ${bad.length} défaut(s)`); bad.slice(0, 50).forEach(x => console.log(' ', x)); if (errs.length) console.log(errs.slice(0, 5)); process.exitCode = bad.length || errs.length ? 1 : 0; })();
