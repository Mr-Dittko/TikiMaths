// Brevet, partie 2 : chaque exercice joué au doigt (énoncé, question, indice, deuxième essai, correction ratée et réussie, résultat), 3 tailles d'écran.
// Usage : node outils/verif/brevet-pb.js [dossier de captures]
const { browser } = require('../app.js'), path = require('path'), scan = require('./scan.js'), OUT = process.argv[2];
(async () => { const bad = [], errs = []; let n = 0;
  await Promise.all([[360, 740], [412, 915], [768, 1024]].map(async ([w, hh], wi) => { const B = await browser(w, hh), p = await B.page({ grade: 4 }); p.setDefaultTimeout(5000);
    const look = async name => { n++; await p.waitForTimeout(25); const b = await p.evaluate(scan); if (b.length) bad.push(`${w}-${name} : ${b.join(' ; ')}`); if (OUT && (!wi || b.length)) await p.screenshot({ path: path.join(OUT, `${w}-${name}.png`) }); };
    await p.evaluate(() => UI.go('home')); await p.click('[aria-label^="Brevet"]'); await look('intro'); await p.click('text=/problèmes guidés/'); await look('liste');
    const P = await p.evaluate(() => BREVET_PB.map(x => [x.id, x.qs.length])), fill = ok => p.evaluate(ok => { const q = BrevetPb.q(UI._pbId), t = q.typed; return t ? { t: ok ? BrevetKit.v(t.v) : '12345' } : { i: ok ? q.answerIndex : (q.answerIndex + 1) % 4 }; }, ok);
    const give = async ok => { const a = await fill(ok); if (a.t) await p.fill('#app input', a.t); else await p.click(`#app .choice >> nth=${a.i}`); };
    for (const [id, N] of P) for (const ok of [0, 1]) {
      await p.evaluate(([id, ok]) => { UI._pbId = id; if (ok) BrevetPb.restart(id); UI.go('brevetPbRead', id); }, [id, ok]); await look(`${id}-${ok}-enonce`); await p.click('text=/^(Commencer|Recommencer)$/');
      for (let i = 0; i < N; i++) {
        if (!ok) { await look(`${id}-q${i + 1}`); await give(0); await p.click('text=/^Valider/'); await look(`${id}-q${i + 1}-essai2`); if (!await p.$('.pbhint')) bad.push(id + ' indice'); }
        if (i === 1 && ok) { await give(1); const was = await p.evaluate(id => JSON.stringify(state.brevet.pb[id]), id); await p.reload(); await p.waitForTimeout(250); await p.evaluate(id => { UI._pbId = id; UI.go('brevetPbRead', id); }, id); if (await p.evaluate(id => JSON.stringify(state.brevet.pb[id]), id) !== was) bad.push(id + ' : non repris'); await look(`${id}-reprise`); await p.click('text=/Reprendre/'); await p.click('text=/Énoncé/'); await look(`${id}-relire`); await p.click('text=/Revenir à la question/'); }
        await give(ok); await p.click('text=/^Valider/'); await look(`${id}-q${i + 1}-${ok ? 'juste' : 'faux'}`); if (!i && !ok) { await p.click('.revise'); await p.click('.backbtn'); if (!await p.$('.ev-item')) bad.push(id + ' : retour de la leçon'); }
        await p.click('text=/Suivante|Voir mon résultat/'); }
      await look(`${id}-fin-${ok}`); if (!(await p.textContent('.score')).startsWith(ok ? `${N} /` : '0 /')) bad.push(id + ' : score'); }
    await p.evaluate(() => UI.go('brevetPb')); await look('liste-finie'); errs.push(...B.errs); await B.close(); }));
  console.log(`${n} écrans, ${bad.length} défaut(s)`); bad.slice(0, 50).forEach(x => console.log(' ', x)); if (errs.length) console.log(errs.slice(0, 5)); process.exitCode = bad.length || errs.length ? 1 : 0; })();
