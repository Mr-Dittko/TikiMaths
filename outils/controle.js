/* Tous les contrôles avant de publier, en une seule commande : une ligne par contrôle, et le détail seulement en cas de défaut.
   Usage : export NODE_PATH=$(npm root -g) ; node outils/controle.js sym [leçons du lot : sy20,sy21] [dossier]   (à lancer en arrière-plan : environ 5 minutes)
   Sans leçons : tout le chapitre. Sans chapitre : seulement les contrôles communs à l'app.
   Les résultats complets et les captures sont dans le dossier (par défaut : dossier temporaire du système). Code de sortie 0 = tout est bon. Ne remplace pas la 2e relecture. */
const fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process'), { ROOT, load } = require('./app.js'), [, , ID = '', LOT = '', OUT = path.join(os.tmpdir(), 'tikimaths-controle')] = process.argv, MAX = 3;
const { CHAPTERS } = load(['CHAPTERS']); if (ID && !CHAPTERS[ID]) { console.log('Chapitres : ' + Object.keys(CHAPTERS).join(' ')); process.exit(1); }
const lids = ID ? (LOT ? LOT.split(',') : CHAPTERS[ID].course.map(l => l.id)) : [], half = Math.ceil(lids.length / 2), v = f => 'outils/verif/' + f, dir = n => path.join(OUT, n), ko = lids.filter(l => !CHAPTERS[ID].course.some(x => x.id === l)); if (ko.length) { console.log('Leçon inconnue : ' + ko.join(' ')); process.exit(1); }
// [nom, place prise (3 au plus en même temps), commande, phrase attendue]. La plupart des anciens scripts sortent toujours avec le code 0 : on lit donc aussi leur dernière ligne
const OK = /(^|\D)0 défaut/, jobs = [
  ['tests', 2, ['tests/parallele.js'], /OK : \d+ parties/],
  ...[0, 1].map(r => [`calculatrice ${r + 1}`, 1, [v('calculatrice.js'), '360', '740', '4', Object.keys(CHAPTERS).filter((_, i) => i % 2 === r).join()], OK]), ['énoncés', 1, [v('enonces.js'), '360', '740', '2'], OK], ['cahier', 1, [v('cahier.js')], OK],
  ...(ID ? [['leçons 1', 1, [v('chapitre.js'), ID, lids.slice(0, half).join(), dir('lecons')], OK], ...(lids.length > half ? [['leçons 2', 1, [v('chapitre.js'), ID, lids.slice(half).join(), dir('lecons')], OK]] : []), ['écrans, évaluations, séries', 1, [v('chapitre.js'), ID, 'x,e,y', dir('ecrans')], OK], ...((CHAPTERS[ID].manip || []).length ? [['jeux', 1, [v('chapitre.js'), ID, 'j', dir('jeux')], OK]] : []), ['hauteur', 1, [v('hauteur.js'), ID, LOT || 'tout', LOT ? '150' : '40', dir('hauteur')], /(^|\D)0 défaut|^Aucun modèle/m], ['tirages', 1, ['outils/relecture.js', 'tirages', ID, LOT], /^OK$/m]] : []),
  ['mes 5 minutes', 1, [v('daily.js')], OK], ['lexique', 1, [v('lexique.js')], /défauts : \[\]/], ['fautes de frappe', 1, ['outils/relecture.js', 'lexique'], /, 0 mot\(s\) non trouvé/], ['étapes', 1, [v('etapes.js')], OK], ['chapitres', 1, [v('chapitres.js')], OK], ['chercher une leçon', 1, [v('chercher.js')], OK]
];
fs.mkdirSync(OUT, { recursive: true }); const t0 = Date.now(), bad = []; let used = 0, left = jobs.length;
const next = () => { while (jobs.length) { const i = jobs.findIndex(j => used + j[1] <= MAX); if (i < 0) return; const [name, w, args, good] = jobs.splice(i, 1)[0], t = Date.now(), log = path.join(OUT, name.replace(/[^\wÀ-ÿ]+/g, '-') + '.txt'); used += w; let out = '';
  const c = spawn(process.execPath, args, { cwd: ROOT }); c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { out += d; });
  c.on('close', code => { used -= w; fs.writeFileSync(log, out); const lines = out.trim().split('\n'), errs = /\[ ?'|TypeError|ReferenceError/.test(lines.slice(-1)[0]), ok = code === 0 && good.test(out) && !errs; if (!ok) bad.push(name);
    console.log(`${ok ? '✅' : '❌'} ${name}, ${Math.round((Date.now() - t) / 1000)} s${ok ? '' : `\n${lines.filter(l => /❌|défaut|rror|^ {2}/.test(l)).concat(lines.slice(-2)).filter((l, i, a) => a.indexOf(l) === i).slice(0, 15).map(l => '   ' + l.slice(0, 220)).join('\n')}\n   Tout le détail : ${log}`}`);
    if (--left) next(); else { console.log(bad.length ? `À CORRIGER : ${bad.join(', ')}.` : `TOUT EST BON, ${Math.round((Date.now() - t0) / 1000)} s. Captures : ${OUT}`); process.exitCode = bad.length ? 1 : 0; } }); } };
next();
