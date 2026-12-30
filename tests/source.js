/* Recolle les fichiers de tests/parties/ dans l'ordre de leur nom : un seul programme, un fichier par chapitre.
   Un nouveau chapitre = un nouveau fichier 17-….js (entre les chapitres et 80-lexique.js), rien d'autre à modifier. Les constantes de 01-base.js servent partout. */
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, 'parties'), NAMES = fs.readdirSync(DIR).filter(f => /\.js$/.test(f)).sort();
const TEXTS = NAMES.map(f => fs.readFileSync(path.join(DIR, f), 'utf8'));
// Une ligne du programme recollé → fichier et ligne d'origine
const where = n => { for (const [i, t] of TEXTS.entries()) { const c = t.split('\n').length - (i < TEXTS.length - 1 ? 1 : 0); if (n <= c) return `tests/parties/${NAMES[i]}:${n}`; n -= c; } return '?'; };
const FILE = path.join(__dirname, 'run.js'), clear = e => String(e && e.stack || e).replace(/(?:file:\/\/)?\S*run\.js:(\d+)/g, (_, n) => where(+n));
function run(src) { const M = new (require('module'))(FILE, null); M.filename = FILE; M.paths = module.paths; const stop = e => { console.log('❌ tests interrompus :', clear(e)); process.exit(1); }; process.on('uncaughtException', stop); process.on('unhandledRejection', stop); M._compile(src, FILE); }
module.exports = { source: () => TEXTS.join(''), run };
