// (texte agrandi : la liste de résultats peut défiler)
// Chercher une leçon : résultats, faute, rien, retour depuis la leçon ; 3 tailles d'écran, tailles de texte, clair et sombre. Usage : node outils/verif/chercher.js [dossier de captures]
const { browser } = require('../app.js'), path = require('path'), OUT = process.argv[2];
(async () => { const bad = [], errs = []; let n = 0;
  await Promise.all([[360, 740], [412, 915], [768, 1024]].map(async ([w, hh]) => { const B = await browser(w, hh), p = await B.page({ grade: 3 });
    for (const size of await p.evaluate(() => CONFIG.TEXT_SIZES.map(x => x.id))) for (const theme of w === 360 ? ['light', 'dark'] : ['light']) {
      await p.evaluate(([size, theme]) => { state.settings.textSize = size; state.settings.theme = theme; UI.applySettings(); Chapters.markCourse('pyth', 'py1'); UI.go('chapters'); }, [size, theme]);
      const look = async (name, scroll) => { n++; await p.waitForTimeout(30); const m = await p.evaluate(() => { const e = document.documentElement; return { v: !UI.fits(), x: e.scrollWidth - innerWidth, s: [...document.querySelectorAll('#app button,#app input')].filter(x => x.offsetHeight && (x.offsetHeight < 44 || x.offsetWidth < 44)).length, c: [...document.querySelectorAll('#app button')].filter(x => x.scrollWidth > x.clientWidth + 1).length }; });
        if ((m.v && !scroll) || m.x > 0 || m.s || m.c) bad.push(`${w}-${size}-${theme}-${name} ${JSON.stringify(m)}`); if (OUT) await p.screenshot({ path: path.join(OUT, `${w}-${size}-${theme}-${name}.png`) }); };
      await look('0-chapitres'); await p.click('.findbtn'); await look('1-vide');
      for (const [i, q] of ['hypoténuse', 'angle', 'virgulle', 'bus', 'brouette', 'triangle qrstuv', 'fractions', 'aire'].entries()) { await p.fill('.lexin', q); await look(`${i + 2}-${q.replace(/[^a-z]/g, '')}`, size !== 'normal'); }
      await p.click('text=/Voir plus/'); await look('a-tout', true);
      await p.fill('.lexin', 'hypoténuse'); await p.click('.find'); const t = await p.evaluate(() => document.querySelector('h1').textContent); if (!/hypoténuse/.test(t)) bad.push('ouvre ' + t);
      await p.click('[aria-label="Quitter la leçon"]'); if (await p.inputValue('.lexin').catch(() => '') !== 'hypoténuse') bad.push('retour aux résultats'); if (!await p.$('.find .lnum.done')) bad.push('coche absente'); }
    errs.push(...B.errs); await B.close(); }));
  console.log(`${n} écrans, ${bad.length} défaut(s)`, bad, errs); process.exitCode = bad.length || errs.length ? 1 : 0; })();
