/* Commun aux outils : charger l'app sous Node (modules 1 à 5, sans écran) ou dans un vrai navigateur. Jamais chargé par l'app. */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
function load(names) {
  const x = { console, Math, Date, JSON, localStorage: { getItem() {}, setItem() {} } }; x.window = x; vm.createContext(x);
  let c = ''; for (const m of fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/src="(js\/[1-5]-[^"]+)"/g)) c += fs.readFileSync(path.join(ROOT, m[1]), 'utf8') + '\n;\n';
  vm.runInContext(`${c}\nthis.__o = { ${names.join(', ')} };`, x); return x.__o;
}
// Serveur local + Chromium. page({ size, grade }) ouvre un élève neuf ; errs = erreurs JavaScript vues
async function browser(W = 360, H = 740) {
  const http = require('http'), { chromium } = require('playwright'), mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' }, errs = [];
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': mime[path.extname(f)] || 'text/plain' }); r.end(d || ''); }); }).listen(0), b = await chromium.launch();
  const page = async ({ grade = 1, size = 'normal' } = {}) => { const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForTimeout(200); await p.evaluate(([g, s]) => { state.hero.asked = true; state.settings.asked = true; state.settings.grade = g; state.settings.textSize = s; UI.applySettings(); }, [grade, size]); return p; };
  return { page, errs, close: async () => { await b.close(); srv.close(); } };
}
// Modèles d'un chapitre : tous les genres cités par ses leçons ([id de leçon, genre]). key : nom du chapitre dans `spec`, s'il est différent (thales : thal)
const keyOf = id => ({ thales: 'thal' }[id] || id);
const models = (C, id, key = keyOf(id)) => C[id].course.flatMap(l => { const out = new Set(), see = v => { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) return v.forEach(see); for (const [k, x] of Object.entries(v)) { if (k === key) [].concat(x).forEach(y => typeof y === 'string' && out.add(y)); else if (k !== 'fig') see(x); } }; see(l.pages); return [...out].map(k => [l.id, k]); });
module.exports = { ROOT, load, browser, keyOf, models };
