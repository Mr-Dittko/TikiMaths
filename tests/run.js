/* Tests TikiMaths (Node seul). Usage : node tests/run.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let fails = 0, total = 0;
const check = (name, ok, info) => { total++; if (!ok) { fails++; console.log('❌', name, info !== undefined ? '→ ' + info : ''); } };

const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const sw = read('sw.js');
const files = [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

// --- PWA / cache ---
const loaded = [...scripts, ...[...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map(m => m[1])];
for (const f of loaded) {
  check('fichier existe : ' + f, fs.existsSync(path.join(ROOT, f)));
  check('dans le cache du SW : ' + f, files.includes(f));
}
for (const f of files) if (f !== './') check('FILES existe : ' + f, fs.existsSync(path.join(ROOT, f)));
JSON.parse(read('manifest.json'));

// --- Chargement des scripts dans l'ordre d'index.html (contexte vm) ---
const ctx = { console, Math, Date, JSON, setTimeout() {}, setInterval() {}, localStorage: { getItem: () => null, setItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
let code = '';
for (const s of scripts) if (!/9-main|8-ui/.test(s)) code += read(s) + '\n;\n';
code += '\nthis.__t = { CONFIG };';
vm.runInContext(code, ctx);
const T = ctx.__t;

// --- Build et cache synchronisés ---
check('CACHE_NAME = tikimaths-v' + T.CONFIG.BUILD, sw.includes(`'tikimaths-v${T.CONFIG.BUILD}'`));

console.log(fails ? `\n${fails}/${total} test(s) en échec.` : `OK : ${total} vérifications.`);
process.exit(fails ? 1 : 0);
