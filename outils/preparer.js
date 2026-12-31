/* Tâches répétitives d'un lot (outil de travail, jamais chargé par l'app). À lancer après avoir créé les fichiers du lot.
   node outils/preparer.js          = ajoute les nouveaux js/… à index.html et à sw.js, et les nouvelles leçons à la FIN des listes du code de reprise
   node outils/preparer.js build    = en plus : numéro de build + 1 (config, cache, docs)
   À chaque lancement, en dernier : empreintes des fichiers dans sw.js (HASHES).
   Les listes du code de reprise ne sont jamais réordonnées ni raccourcies : sinon les anciens codes des élèves seraient mal lus. */
const fs = require('fs'), path = require('path'), { ROOT, load } = require('./app.js'), file = f => path.join(ROOT, f), read = f => fs.readFileSync(file(f), 'utf8'), done = [], todo = [];
const edit = (f, from, to) => { const s = read(f), n = s.split(from).length - 1; if (!n) { todo.push(`${f} : « ${from} » introuvable`); return; } fs.writeFileSync(file(f), s.split(from).join(to)); };
// 1. Nouveaux scripts : 2-ang3.js se place après 2-ang2.js (ou 2-ang.js), 2-course-ang3.js après 2-course-ang2.js
const isNew = fs.readdirSync(file('js')).filter(f => /\.js$/.test(f) && !read('index.html').includes(`"js/${f}"`)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
for (const f of isNew) { const m = f.match(/^(.*?\D)(\d+)\.js$/); let prev = null; for (let k = m ? +m[2] - 1 : 0; k > 0 && !prev; k--) { const p = `${m[1]}${k > 1 ? k : ''}.js`; if (read('index.html').includes(`"js/${p}"`)) prev = p; }
  if (!prev) { todo.push(`js/${f} : premier fichier de sa série, à placer à la main dans index.html (ordre des modules), puis relancer`); continue; }
  edit('index.html', `<script src="js/${prev}"></script>`, `<script src="js/${prev}"></script>\n<script src="js/${f}"></script>`); done.push(`index.html : js/${f} après ${prev}`); }
// 2. Cache hors-ligne : même ordre que index.html
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
scripts.forEach((f, i) => { if (read('sw.js').includes(`'${f}'`)) return; edit('sw.js', `'${scripts[i - 1]}'`, `'${scripts[i - 1]}', '${f}'`); done.push(`sw.js : ${f}`); });
// 3. Code de reprise : leçons et jeux ajoutés à la fin (chapitres depuis la version 16 seulement)
{ const { CHAPTERS, Recovery } = load(['CHAPTERS', 'Recovery']);
  for (const [id, c] of Object.entries(CHAPTERS)) { const R = Recovery.CH[id]; if (!R) { todo.push(`Recovery.CH : chapitre ${id} à ajouter à la fin, avec since: 16`); continue; }
    const want = { course: c.course.map(l => l.id), cahier: c.course.filter(l => l.pages.some(p => p.t === 'cahier')).map(l => l.id), manip: (c.manip || []).map((_, i) => 'm' + i) };
    for (const k of Object.keys(want)) { const add = want[k].filter(x => !R[k].includes(x)); if (!add.length) continue; if (!(R.since >= 16)) { todo.push(`code de reprise, ${id}.${k} : ${add.join()} à placer dans une case libre`); continue; }
      const s = read('js/5-engine-recovery.js'), at = s.search(new RegExp(`^    ${id}: \\{`, 'm')), a = s.indexOf(`${k}: [`, at), b = s.indexOf(']', a); if (at < 0 || a < at) { todo.push(`code de reprise : liste ${id}.${k} introuvable`); continue; }
      fs.writeFileSync(file('js/5-engine-recovery.js'), s.slice(0, b) + (R[k].length ? ', ' : '') + add.map(x => `'${x}'`).join(', ') + s.slice(b)); done.push(`code de reprise, ${id}.${k} : ${add.join()}`); } } }
// 4. Numéro de build, partout en même temps
if (process.argv[2] === 'build') { const n = +read('js/1-config.js').match(/BUILD: (\d+)/)[1], v = n + 1;
  edit('js/1-config.js', `BUILD: ${n}`, `BUILD: ${v}`); edit('sw.js', `tikimaths-v${n}`, `tikimaths-v${v}`); edit('docs/ETAT_DU_PROJET.md', `Dernière mise à jour : build ${n}`, `Dernière mise à jour : build ${v}`); edit('docs/PROMPT_REPRISE.md', `build ${n}`, `build ${v}`); done.push(`build ${v}`); }
// 5. Empreintes des fichiers du cache, après tout le reste ('./' = index.html)
{ const sw = read('sw.js'), files = [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  const hash = f => require('crypto').createHash('sha256').update(fs.readFileSync(file(f === './' ? 'index.html' : f))).digest('hex').slice(0, 16);
  const next = sw.replace(/const HASHES = \[[^\]]*\];/, () => `const HASHES = [${files.map(f => `'${hash(f)}'`).join(', ')}];`);
  if (!/const HASHES = \[/.test(sw)) todo.push('sw.js : « const HASHES = [] » introuvable');
  else if (next !== sw) { fs.writeFileSync(file('sw.js'), next); done.push('sw.js : empreintes'); } }
console.log(done.length ? 'Fait :\n- ' + done.join('\n- ') : 'Rien à ajouter.'); if (todo.length) { console.log('À FAIRE À LA MAIN :\n- ' + todo.join('\n- ')); process.exitCode = 1; }
