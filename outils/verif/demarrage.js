/* Temps d'affichage de l'accueil : app déjà installée, téléphone lent simulé (processeur ralenti), médiane de 7 ouvertures.
   node outils/verif/demarrage.js [dossier de l'app] [ralentissement]   (par défaut : ce dépôt, 6) */
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const DIR = path.resolve(process.argv[2] || path.join(__dirname, '../..')), SLOW = +process.argv[3] || 6, WARM = 2, RUNS = 7;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f === '/') f = '/index.html'; fs.readFile(path.join(DIR, f), (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d || ''); }); });
(async () => {
  await new Promise(r => server.listen(0, 'localhost', r));
  const url = `http://localhost:${server.address().port}/`, browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } }), first = await ctx.newPage();
    await first.goto(url);
    await first.evaluate(async () => { state.hero.asked = true; state.settings.asked = true; state.settings.grade = 3; Storage.save(); await navigator.serviceWorker.ready; });
    await first.close();
    const times = [];
    for (let i = 0; i < WARM + RUNS; i++) {
      const page = await ctx.newPage();
      await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: SLOW });
      await page.goto(url);
      const t = await page.evaluate(() => new Promise(done => { const read = () => { const p = performance.getEntriesByName('first-contentful-paint')[0]; if (p) done(p.startTime); else setTimeout(read, 100); }; read(); }));
      if (i >= WARM) times.push(t);
      await page.close();
    }
    times.sort((a, b) => a - b);
    console.log(`Accueil affiché en ${(times[(RUNS - 1) / 2] / 1000).toFixed(1)} s (processeur ralenti ${SLOW} fois ; de ${(times[0] / 1000).toFixed(1)} à ${(times[RUNS - 1] / 1000).toFixed(1)} s)`);
  } finally { await browser.close(); server.close(); }
})().catch(e => { console.log('❌', e.message); process.exit(1); });
