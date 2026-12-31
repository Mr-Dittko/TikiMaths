// Mode Brevet : accueil, présentation, chaque modèle (question, réponse mal écrite, correction ratée et réussie), résultat, notions pas vues, sujet joué au doigt.
// Usage : node outils/verif/brevet.js [tirages par modèle = 6] [dossier de captures] [modèles séparés par des virgules]
const { browser } = require('../app.js'), path = require('path'), scan = require('./scan.js'), N = +process.argv[2] || 6, OUT = process.argv[3], ONLY = (process.argv[4] || '').split(',').filter(Boolean);
(async () => { const bad = [], errs = []; let n = 0;
  await Promise.all([[360, 740], [412, 915], [768, 1024]].map(async ([w, hh], wi) => { const B = await browser(w, hh), p = await B.page({ grade: 4 }); let say = () => true; p.on('dialog', d => (say() ? d.accept() : d.dismiss()));
    const look = async (name, shot) => { n++; await p.waitForTimeout(25); const b = await p.evaluate(scan); if (b.length) bad.push(`${w}-${name} : ${b.join(' ; ')}`); if (OUT && (shot || b.length)) await p.screenshot({ path: path.join(OUT, `${w}-${name}.png`) }); };
    const kinds = (await p.evaluate(() => Brevet.items().map(it => it.k))).filter(k => !ONLY.length || ONLY.includes(k));
    for (const k of kinds) for (let i = 0; i < (wi ? 2 : N); i++) {
      await p.evaluate(([k, i]) => { const it = Brevet.items().find(x => x.k === k); Brevet.cur = { qs: [0, 1, 2].map(() => Brevet.make(it)), i: 1, ans: [], t0: Date.now() - (i % 2 ? 1300 : 65) * 1000 }; UI.go('brevetQ'); }, [k, i]); await look(`q-${k}-${i}`, !wi && i < 2);
      const f = await p.$$('#app input'); if (f.length) { for (const x of f) await x.fill('a,b'); await p.click('text=/Suivante/'); await look(`faux-${k}-${i}`); if (!await p.$('.msg:not([hidden])')) bad.push(`${k} : pas de message`); }
      for (const ok of [0, 1]) { await p.evaluate(ok => { const q = Brevet.cur ? Brevet.question() : window._q; window._q = q; Brevet.cur = { qs: [q, q, q], i: 0, ans: [], t0: Date.now() - 9e5 }; const a = q.typed ? { text: ok ? BrevetKit.v(q.typed.v) : '12345' } : q.answer ? { n: ok ? String(q.answer.n) : '123', d: ok ? String(q.answer.d) : '7' } : { i: ok ? q.answerIndex : (q.answerIndex + 1) % 4 }; Brevet.cur.ans = [a, a, a]; const r = Brevet.finish(); if (r.ok !== (ok ? 3 : 0)) throw new Error('note fausse ' + q.k); UI.go('brevetReview', state.brevet.evals.length - 1, 1); }, ok); await look(`cor${ok}-${k}-${i}`, !wi && i < 2 && !ok); } }
    if (ONLY.length) { errs.push(...B.errs); await B.close(); return; }
    // Un vrai sujet, au doigt
    await p.evaluate(() => { state.brevet.evals = []; UI.go('home'); }); await look('accueil', true); await p.click('[aria-label^="Brevet"]'); await look('intro-0', true); await p.click('text=Commencer un nouveau sujet');
    await p.click('.bvclock'); await look('sans-chrono', true); await p.click('.bvclock');
    for (let s = 0; s < 3; s++) await p.click('text=/Pas encore vu/');
    for (let i = 0; i < 9; i++) { const f = await p.$$('#app input'); if (i !== 4) { if (f.length) for (const x of f) await x.fill('3'); else await p.click('#app .choice'); } await look(`sujet-${i}`); if (i === 3) { await p.click('text=/Précédente/'); await p.click('text=/Suivante/'); if (f.length && await p.inputValue('#app input') !== '3') bad.push('réponse perdue'); } await p.click(i < 8 ? 'text=/Suivante/' : 'text=/^Terminer/'); }
    await look('resultat', true); await p.click('[aria-label="Fermer"]'); await look('intro-1', true); await p.click('text=/Notions pas encore vues/'); await look('pas-vues', true); await p.click('.list button'); await p.click('[aria-label="Retour au brevet"]');
    await p.evaluate(() => { while (state.brevet.evals.length < 10) state.brevet.evals.push(state.brevet.evals[0]); Brevet.start(); UI.go('brevet'); }); await look('intro-plein', true);
    errs.push(...B.errs); await B.close(); }));
  console.log(`${n} écrans, ${bad.length} défaut(s)`); bad.slice(0, 60).forEach(x => console.log(' ', x)); if (errs.length) console.log(errs.slice(0, 5)); process.exitCode = bad.length || errs.length ? 1 : 0; })();
