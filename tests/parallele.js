/* Lance tests/run.js en 4 parties simultanées : mêmes vérifications, environ 4 fois plus vite. Usage : node tests/parallele.js
   Pendant la mise au point : node tests/parallele.js Probabilités = seulement les blocs dont le titre contient ce mot (ne remplace pas la suite entière avant de publier).
   Chaque bloc de premier niveau « { … } » écrit après le début commun va dans une seule partie ; le lanceur vérifie qu'aucun bloc n'est oublié. */
const fs = require('fs'), path = require('path'), { Worker, isMainThread, workerData } = require('worker_threads');
const FILE = path.join(__dirname, 'run.js'), PARTS = 4, ONLY = isMainThread ? process.argv[2] : workerData.only;
if (isMainThread && ONLY) { const w = new Worker(__filename, { workerData: { k: 1, only: ONLY } }); w.on('exit', c => { console.log(`(partiel : ${ONLY})`); process.exitCode = c; }); }
else if (isMainThread) {
  const t0 = Date.now(), blocks = cut(0).n, runs = Array.from({ length: PARTS }, (_, k) => new Promise(done => {
    let out = ''; const w = new Worker(__filename, { workerData: { k }, stdout: true });
    w.stdout.on('data', d => { out += d; }); w.on('error', e => { out += `❌ partie ${k + 1} interrompue : ${e.stack}\n`; }); w.on('exit', code => setImmediate(() => done({ k, code, out })));
  }));
  Promise.all(runs).then(R => {
    const seen = R.flatMap(r => [...r.out.matchAll(/^#bloc (\d+)$/gm)].map(m => +m[1])).sort((a, b) => a - b), full = seen.length === blocks && seen.every((b, i) => b === i), ends = R.every(r => /vérifications\.|test\(s\) en échec/.test(r.out));
    R.forEach(r => process.stdout.write(r.out.replace(/^#bloc \d+\n/gm, '').replace(/^(OK|\n?\d+\/)/gm, `Partie ${r.k + 1} · $1`)));
    const ok = full && ends && R.every(r => r.code === 0);
    console.log(ok ? `OK : ${PARTS} parties, ${blocks} blocs, ${Math.round((Date.now() - t0) / 1000)} s.` : `ÉCHEC${full ? '' : ' : des blocs n’ont pas été lancés'}.`); process.exitCode = ok ? 0 : 1;
  });
} else {
  const src = cut(workerData.k).src, M = new (require('module'))(FILE, null); M.filename = FILE; M.paths = module.paths; M._compile(src, FILE);
}
// Découpe : le début (jusqu'à `const bk`) est commun, les deux blocs asynchrones vont dans la partie 1, les autres sont répartis selon leur taille
function cut(k) {
  const L = fs.readFileSync(FILE, 'utf8').split('\n'), a = L.findIndex(l => l.startsWith('const bk = (async')), b = L.findIndex(l => l.startsWith('const relDone = bk.then(')); let depth = null, n = 0; const list = [];
  if (a < 0 || b < a) throw new Error('run.js a changé de forme : adapter tests/parallele.js');
  for (let i = L.findIndex((l, j) => j > b && l === '});') + 1; i < L.length; i++) { if (depth === null && /^\{/.test(L[i])) { depth = i; } if (depth !== null && /^\}$|\}$/.test(L[i]) && (i + 1 >= L.length || /^(\S|$)/.test(L[i + 1] || ''))) { list.push([depth, i]); depth = null; } }
  const load = Array(PARTS).fill(0); load[0] = 9000; const order = [...list.keys()].sort((x, y) => size(list[y]) - size(list[x])), to = [];
  for (const i of order) { const p = load.indexOf(Math.min(...load)); to[i] = p; if (ONLY) to[i] = (L[list[i][0] - 1] || '').includes(ONLY) ? 1 : 0; load[p] += size(list[i]); }
  list.forEach(([s], i) => { L[s] = `${to[i] === k ? `console.log('#bloc ${i}');` : 'if (false) '}${L[s]}`; n++; });
  if (k) { L[a] = L[a].replace('(async', 'false && (async'); L[b] = 'const relDone = Promise.resolve().then(() => { return;'; }
  return { src: L.join('\n'), n };
  function size([s, e]) { return L.slice(s, e + 1).join('').length / 10; }
}
