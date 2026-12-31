// Brevet blanc joué au doigt : partie 1, pause, exercices, reprise après fermeture, copie, résultat, corrections, leçons ; tout faux puis tout juste ; 3 tailles d'écran.
// Usage : node outils/verif/brevet-blanc.js [dossier de captures] [taille de texte]
const { browser } = require('../app.js'), path = require('path'), scan = require('./scan.js'), OUT = process.argv[2], size = process.argv[3] || 'normal';
(async () => { const bad = [], errs = []; let n = 0;
  await Promise.all((size === 'normal' ? [[360, 740], [412, 915], [768, 1024]] : [[360, 740]]).map(async ([w, hh], wi) => { const B = await browser(w, hh), p = await B.page({ grade: 4, size }); p.setDefaultTimeout(5000); p.on('dialog', d => d.accept());
    const look = async name => { n++; await p.waitForTimeout(25); const b = (await p.evaluate(scan)).filter(x => name !== 'lecons' || !/^dépasse \+\d+px\/0$/.test(x));   // seule liste longue : elle défile
      if (b.length) bad.push(`${w}-${name} : ${b.join(' ; ')}`); if (OUT && (!wi || b.length)) await p.screenshot({ path: path.join(OUT, `${w}-${name}.png`) }); };
    const open = async () => { await p.evaluate(() => UI.go('home')); await p.click('[aria-label^="Brevet"]'); }, give = async a => { if (!a) return; if (a.n) { const f = await p.$$('#app input'); await f[0].fill(a.n); await f[1].fill(a.d); } else if (a.t) await p.fill('#app input', a.t); else await p.click(`#app .choice >> nth=${a.i}`); };
    const pick = (src, ok) => p.evaluate(([src, ok]) => { const q = eval(src); return q.answer ? { n: ok ? String(q.answer.n) : '99', d: ok ? String(q.answer.d) : '7' } : q.typed ? { t: ok ? BrevetKit.v(q.typed.v) : '12345' } : { i: ok ? q.answerIndex : (q.answerIndex + 1) % 4 }; }, [src, ok]);
    await open(); await look('brevet'); await p.click('text=/Brevet blanc/'); await look('intro');
    for (const ok of [0, 1]) {
      await p.click('text=/^Commencer$/'); await look(`${ok}-auto1`);
      for (let i = 0; i < 9; i++) { await give(await pick('Brevet.question()', ok)); if (i === 4 && ok) { await p.click('.top .icon-btn'); await look('partie1-pause'); await p.reload(); await p.waitForTimeout(250); await open(); await look('brevet-reprise'); await p.click('text=/Brevet blanc/'); await p.click('text=/Reprendre la partie 1/'); if (!/5 \/ 9/.test(await p.textContent('.count'))) bad.push('partie 1 non reprise'); } await p.click(i < 8 ? 'text=/Suivante/' : 'text=/^Terminer/'); }
      await look(`${ok}-pause`); await p.click('text=Commencer la partie 2'); await look(`${ok}-sommaire`);
      const X = await p.evaluate(() => BrevetBlanc.exos().map(x => x.qs.length));
      for (let e = 0; e < X.length; e++) { await p.click(`#app .mcard >> nth=${e}`); await look(`${ok}-e${e + 1}-enonce`); await p.click('text=/Aux questions/');
        for (let i = 0; i < X[e]; i++) { await give(await pick(`BrevetBlanc.q(${e}, ${i})`, ok)); await look(`${ok}-e${e + 1}-q${i + 1}`);
          if (i === 1) { await p.click('text=/Énoncé/'); await look(`${ok}-e${e + 1}-relire`); await p.click('text=/Revenir à la question 2/'); await p.click('text=/Précédente/'); await p.click('text=/Suivante/'); }
          if (i === 1 && e === 2 && ok) { const get = () => p.evaluate(() => { const { ms, last, ...c } = state.brevet.blanc.cur; return JSON.stringify(c); }), was = await get(); await p.reload(); await p.waitForTimeout(250); if (await get() !== was) bad.push('partie 2 non reprise'); await open(); await p.click('text=/Brevet blanc/'); await p.click('text=/Reprendre la partie 2/'); await look('sommaire-reprise'); await p.click('#app .mcard >> nth=2'); await p.click('text=/Aux questions/'); await p.click('text=/Suivante/'); }
          await p.click(i < X[e] - 1 ? 'text=/Suivante/' : 'text=/Fin de l’exercice/'); } }
      await look(`${ok}-sommaire-fini`); await p.click('text=Rendre ma copie'); await look(`${ok}-resultat`); const s1 = await p.textContent('.score'); if (s1 !== (ok ? '18 / 18' : '0 / 18')) bad.push('note ' + s1);
      if (!ok) { await p.click('text=/Leçons à revoir/'); await look('lecons'); await p.click('#app .mcard >> nth=0'); await p.click('.backbtn'); if (!/Leçons à revoir/.test(await p.textContent('h1'))) bad.push('retour de la leçon'); await p.click('.top .icon-btn'); }
      await p.click('text=/Voir la correction/'); const N = 9 + X.reduce((a, b) => a + b); for (let k = 0; k < N; k++) { await look(`${ok}-fix${k + 1}`); await p.click(k < N - 1 ? 'text=/Suivante/' : '.pagefoot .btn.big'); }
      await look(`${ok}-copie`); for (let k = 0; k < 4; k++) if (ok || k < 1) await p.click(`.bbcheck >> nth=${k}`); await look(`${ok}-copie-cochee`); await p.click('text=/^Valider/'); await look(`${ok}-note`); const s2 = await p.textContent('.score'); if (s2 !== (ok ? '20 / 20' : '0,5 / 20')) bad.push('note finale ' + s2); await p.click('.top .icon-btn'); await look(`${ok}-intro-fin`); }
    errs.push(...B.errs); await B.close(); }));
  console.log(`${n} écrans, ${bad.length} défaut(s)`); bad.slice(0, 40).forEach(x => console.log(' ', x)); if (errs.length) console.log(errs.slice(0, 5)); process.exitCode = bad.length || errs.length ? 1 : 0; })();
