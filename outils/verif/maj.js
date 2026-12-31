/* Mise à jour du Service Worker dans un vrai navigateur : seuls les fichiers modifiés sont téléchargés, et un raté laisse l'ancienne version.
   node outils/verif/maj.js [ancien commit]   (par défaut 837df9e = build 188) ; lancer après node outils/preparer.js build.
   Copie l'ancienne et la nouvelle app dans un dossier temporaire, et les sert sur http://localhost avec un serveur qui note les fichiers demandés. */
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), crypto = require('crypto'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..'), REF = process.argv[2] || '837df9e', tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'maj-'));
const names = sw => [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]), local = f => f === './' ? 'index.html' : f;
const hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 16);
const version = (dir, get) => { const sw = get('sw.js'), v = { dir: path.join(tmp, dir), name: String(sw).match(/CACHE_NAME = '([^']+)'/)[1], files: names(String(sw)) };
  for (const f of ['sw.js', ...v.files.map(local)]) { const to = path.join(v.dir, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f === 'sw.js' ? sw : get(f)); }
  v.hashes = v.files.map(f => hash(fs.readFileSync(path.join(v.dir, local(f))))); return v; };
const OLD = version('old', f => execFileSync('git', ['show', `${REF}:${f}`], { cwd: ROOT, maxBuffer: 1 << 26 })), NEW = version('new', f => fs.readFileSync(path.join(ROOT, f)));
if (OLD.name === NEW.name) { console.log(`Même cache (${NEW.name}) : lancer d'abord node outils/preparer.js build`); process.exit(1); }
const changed = NEW.files.filter((f, i) => OLD.hashes[OLD.files.indexOf(f)] !== NEW.hashes[i]), target = changed[changed.length - 1];

// Serveur : site.v = version servie ; site.fault = 'cut' (connexion coupée) ou 'bad' (mauvais contenu) sur le fichier visé
const site = { v: OLD, fault: null, log: [] }, sockets = new Set();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = decodeURIComponent(req.url.split('?')[0]).slice(1) || './'; site.log.push(f);
  if (f === target && site.fault === 'cut') return req.socket.destroy();
  const p = path.join(site.v.dir, local(f));
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
  res.end(f === target && site.fault === 'bad' ? '/* mauvais fichier */' : fs.readFileSync(p));
});
server.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); });

let fails = 0;
const check = (name, ok, info) => { console.log(ok ? '✅' : '❌', name, !ok && info !== undefined ? '→ ' + info : ''); if (!ok) fails++; };
// Fichiers absents ou faux dans le cache d'une version
const missing = (page, v) => page.evaluate(async ({ name, files, hashes }) => {
  if (!(await caches.keys()).includes(name)) return ['cache absent'];
  const c = await caches.open(name), bad = [];
  for (let i = 0; i < files.length; i++) { const r = await c.match(files[i]); const h = r && [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16); if (h !== hashes[i]) bad.push(files[i]); }
  return bad;
}, v);
const update = page => page.evaluate(async () => { const reg = await navigator.serviceWorker.getRegistration();
  return new Promise((done, ko) => { setTimeout(() => ko(new Error('mise à jour sans réponse')), 60000);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' || w.state === 'redundant') done(w.state); }); }, { once: true });
    reg.update().catch(ko); }); });
// Attend qu'une condition asynchrone soit vraie dans la page (l'activation et le ménage des caches ne sont pas immédiats)
const until = async (page, fn, arg) => { for (let i = 0; i < 100; i++) { if (await page.evaluate(fn, arg)) return true; await page.waitForTimeout(200); } return false; };
const settled = () => navigator.serviceWorker.getRegistration().then(r => !!r && !!r.active && r.active.state === 'activated' && !!navigator.serviceWorker.controller);
const asked = () => [...new Set(site.log)].filter(f => f !== 'sw.js').sort();
const same = (a, b) => JSON.stringify(a) === JSON.stringify([...b].sort());

(async () => {
  await new Promise(r => server.listen(0, 'localhost', r));
  const url = `http://localhost:${server.address().port}/`, browser = await chromium.launch();
  const open = async () => { const page = await (await browser.newContext()).newPage(); await page.goto(url); await until(page, settled); await page.reload(); await page.waitForLoadState('networkidle'); return page; };
  try {
    console.log(`${OLD.name} → ${NEW.name} ; modifiés : ${changed.join(', ')}`);
    const page = await open(); await page.evaluate(() => caches.open('autre-app'));
    const intact = async why => { const bad = await missing(page, OLD), w = await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!r.active && !r.waiting; }); check(why + ' : ancienne version active et complète', w && !bad.length, bad.join()); };
    site.v = NEW;
    for (const [fault, why] of [['cut', 'internet coupé pendant la mise à jour'], ['bad', 'mauvais fichier envoyé']]) {
      site.fault = fault; site.log = []; const state = await update(page); check(why + ' : mise à jour refusée', state === 'redundant', state); await intact(why); }
    site.fault = null; site.log = []; let state = await update(page), bad = await missing(page, NEW);
    check('nouvel essai : mise à jour complète', state === 'installed' && !bad.length, state + ' ' + bad.join());
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistration()).waiting.postMessage({ type: 'SKIP_WAITING' }));
    await until(page, async old => !(await caches.keys()).includes(old), OLD.name);
    const keys = await page.evaluate(() => caches.keys());
    check('mise à jour acceptée : ancien cache supprimé, cache d’une autre app gardé', same([...keys].sort(), ['autre-app', NEW.name]), keys.join());
    // Passage direct, sans essai raté avant : ce qui est téléchargé. La 1re page est fermée d'abord : sinon elle pourrait réinstaller l'ancienne version servie de nouveau.
    await page.context().close();
    site.v = OLD; const direct = await open(); site.v = NEW; site.log = []; state = await update(direct);
    check('passage direct : seuls les fichiers modifiés sont demandés', state === 'installed' && same(asked(), changed), asked().join());
    await direct.context().close();
    site.log = []; const first = await open(); bad = await missing(first, NEW);
    check('première visite : tous les fichiers installés', !bad.length, bad.join());
    server.close(); sockets.forEach(s => s.destroy());
    await first.reload(); const text = await first.evaluate(() => document.body.innerText.trim());
    check('serveur arrêté, page rechargée : l’app s’ouvre', text.length > 50, text);
  } finally { await browser.close(); server.close(); sockets.forEach(s => s.destroy()); fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log(fails ? `${fails} défaut(s)` : 'Mise à jour : tout est bon.'); process.exitCode = fails ? 1 : 0;
})().catch(e => { console.log('❌', e.message); process.exit(1); });
