/* Vérification des écrans, pour n'importe quel chapitre : parcourt tout en se trompant exprès et signale chaque défaut.
   Usage : export NODE_PATH=$(npm root -g) ; node outils/verif/chapitre.js ang [parties] [dossier de captures] [largeur] [hauteur]
   Parties, séparées par des virgules (rien ou « tout » = toutes) : an6 = une leçon, x = écrans et lexique, j = tous les jeux, j1 = le premier (verif/jeux/<chapitre>.js, sinon le parcours commun _commun.js), e = évaluations, y = séries et tests.
   Quatre parties avancent en même temps. Défauts cherchés : écran ou dessin qui dépasse, bouton trop petit, énoncé caché, nombre ou mot coupé en deux lignes, « est-il » coupé, texte hors de sa figure ou sur un autre texte. */
const fs = require('fs'), path = require('path'), { load, browser } = require('../app.js'), [, , ID, PARTS = 'tout', OUT = '', W = 360, H = 740] = process.argv, AT_ONCE = 4;
const { CHAPTERS } = load(['CHAPTERS']), CH = CHAPTERS[ID]; if (!CH) { console.log('Chapitres : ' + Object.keys(CHAPTERS).join(' ')); process.exit(1); }
const scan = require('./scan.js'), COMMON = require('./jeux/_commun.js'), ATELIER = require('./jeux/_atelier.js'), GAMES = path.join(__dirname, 'jeux', ID + '.js'), LESSONS = CH.course.map(l => l.id), LEVELS = ['6e', '5e', '4e', '3e'], used = LEVELS.filter(v => CH.course.some(l => l.level === v)), PLAY = (fs.existsSync(GAMES) ? require(GAMES) : CH.manip || []).map((m, i) => 'j' + (i + 1)), ALL = [...LESSONS, 'x', ...PLAY, 'e', 'y'], TODO = PARTS === 'tout' || !PARTS ? ALL : PARTS.split(',').flatMap(t => (t === 'j' ? PLAY : [t]));
if (TODO.some(t => !ALL.includes(t))) { console.log('Parties : ' + ALL.join(' ')); process.exit(1); }
if (OUT) fs.mkdirSync(OUT, { recursive: true });

async function part(B, lot, res) {
  const p = await B.page({ grade: 1 }), seen = new Set(), bad = res.bad, ev = (f, a) => p.evaluate(f, a);
  const look = async name => { res.n++; await p.waitForTimeout(40); const l = await ev(scan, /-p\d+-try/.test(name)); for (const x of l) bad.push(`${name} : ${x}`); if (OUT && (l.length || !seen.has(name))) { seen.add(name); await p.screenshot({ path: path.join(OUT, name.replace(/[^\w-]/g, '_') + (l.length ? '_KO' : '') + '.png') }); } };
  const click = t => ev(t => { const x = [...document.querySelectorAll('#app button')].find(b => !b.disabled && !b.hidden && b.offsetHeight && b.textContent.trim().startsWith(t)); if (x) x.click(); return !!x; }, t), any = async (...l) => { for (const t of l) if (await click(t)) return true; return false; };
  const choose = k => ev(k => { const l = [...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b => !b.disabled && b.offsetHeight); if (!l.length) return false; l[k % l.length].click(); return true; }, k);
  const fill = () => ev(() => { const f = [...document.querySelectorAll('#app input')].filter(x => !x.disabled && x.offsetHeight); if (f.length) { f.forEach((x, k) => { x.value = '1' + k; x.dispatchEvent(new Event('input')); }); return true; } const k = [...document.querySelectorAll('#app .wpad .choice')].find(b => b.textContent.trim() === '9' && !b.disabled && b.offsetHeight); if (k) { k.click(); k.click(); return true; } return false; });

  if (LESSONS.includes(lot)) { const pages = CH.course.find(l => l.id === lot).pages, memo = !CH.course.find(l => l.id === lot).level;
    const go = (i, s, done) => ev(([id, l, i, s, all]) => { state.chapters[id].course = all ? Object.fromEntries(CHAPTERS[id].course.map(x => [x.id, true])) : {}; UI.go('courseLesson', id, l, i, s); }, [ID, lot, i, s, memo || done]);
    for (const [i, { t }] of pages.entries()) for (let rep = 0; rep < (t === 'try' ? 12 : 1); rep++) { const name = `${lot}-p${i + 1}-${t}`; await go(i); await look(name);
      if (t === 'text' || t === 'cahier') for (let s = 1; s < 4; s++) { if (!await ev(([l, i, s]) => { const k = Object.keys(UI._chunks || {}).find(k => k.startsWith(l + '.' + i + '.')); return !!k && s < UI._chunks[k].length; }, [lot, i, s])) break; await go(i, s); await look(`${name}-suite${s}`); }
      if (t === 'steps') for (let s = 0; s < 6 && await click('Étape suivante'); s++) await look(`${name}-et${s + 2}`);
      if (t === 'build') { const T = await ev(([id, l, i]) => CHAPTERS[id].course.find(x => x.id === l).pages[i].tasks.length, [ID, lot, i]); for (let k = 0; k < 2 * T; k++) { await ev(([k]) => { QuestGames.__p = QuestGames.__p || QuestGames.pick; QuestGames.pick = l => (window.__task = k % 2 ? QuestGames.flip(l[k >> 1]) : l[k >> 1]); }, [k]); await go(i); await ATELIER({ p, look, bad, name: `${name}-d${k}` }); if (await ev(() => [...document.querySelectorAll('.pagefoot .btn')].pop().disabled)) bad.push(`${name} : suite fermée après la réussite`); } await ev(() => { QuestGames.pick = QuestGames.__p; }); }
      if (t === 'steps') { await go(i, 0, true); await look(name + '-revue'); }   // leçon déjà faite, rouverte
      if (t === 'quiz' || t === 'try') for (let s = 0; s < 14; s++) { let did = await choose(rep + s + 1) || await fill(); if (did) await look(`${name}-r${s}a`); if (await click('Valider')) { await look(`${name}-r${s}b`); did = true; } if (await any('Question suivante', 'Étape suivante')) { await look(`${name}-r${s}c`); did = true; } if (!did) break; } } }

  if (lot === 'x') {
    for (const g of [1, 2, 3, 4]) for (const a of [['chapters'], ['chapter', ID], ['cours', ID], ['manip', ID], ['serie', ID], ['train'], ['home'], ['lexique', {}], ['evals']]) { await ev(([id, a, g]) => { state.settings.grade = g; state.lastChapter = id; state.chapters[id].course = { [CHAPTERS[id].course[0].id]: true }; UI.go(...a); }, [ID, a, g]); await look(a[0] + g); }
    const words = await ev(id => { const L = CHAPTERS[id].course.map(l => l.id); return LEXICON.filter(c => L.includes(c.l)).map(c => c.w); }, ID); for (const w of words) { await ev(w => UI.go('lexique', { word: w }), w); await look('lexique-' + w); }
    for (const t of await ev(words => LEXICON_THEMES.map((t, i) => (words.some(w => JSON.stringify(t).includes(`"${w}"`)) ? i : -1)).filter(i => i >= 0), words)) { await ev(t => UI.go('lexique', { theme: t }), t); await look('lexique-theme' + t); }
    await ev(() => UI.go('train')); const long = await ev(() => [...document.querySelectorAll('#app .skrow')].filter(b => { const e = b.getBoundingClientRect().right, r = document.createRange(); r.selectNodeContents(b); return [...r.getClientRects()].some(c => c.right > e - 2); }).map(b => b.textContent)); if (long.length) bad.push('Réviser : nom trop long ' + long.join());
  }

  if (lot === 'e') for (const g of [1, 2, 3, 4].filter(g => (g === CH.evalGrade && CH.eval.length) || ((CH.evalByGrade || {})[g] || []).length)) for (let r = 0; r < 8; r++) { await ev(([id, g]) => { state.settings.grade = g; UI.go('evalIntro', id); }, [ID, g]); await look('eval-intro' + g); await click('Commencer');
    for (let s = 0; s < 10; s++) { await look(`eval${g}-q${s + 1}`); if (!await choose(r + s)) { bad.push('évaluation bloquée'); break; } await look(`eval${g}-r${s + 1}`); if (!await any('Question suivante', 'Suivant', 'Terminer', 'Voir')) break; } await look(`eval${g}-fin`); }

  if (lot === 'y') { for (const v of used) for (let r = 0; r < 8; r++) { await ev(([id, v]) => UI.launch({ serie: { id, lids: CHAPTERS[id].course.filter(x => x.level === v).map(x => x.id) }, back: () => UI.go('home') }), [ID, v]); for (let s = 0; s < 10; s++) { await look(`serie${v}-q${s + 1}`); if (!await choose(r)) break; await look(`serie${v}-r${s + 1}`); if (!await any('Continuer', 'Suivant', 'Question suivante', 'Voir')) break; } }
    for (const l of LESSONS.filter(l => CH.course.find(x => x.id === l).level)) for (let r = 0; r < 6; r++) { await ev(([id, l]) => UI.go('placement', id, l), [ID, l]); await look('test-' + l); await choose(r); await look(`test-${l}-r`); } }

  if (/^j/.test(lot)) { const all = fs.existsSync(GAMES) ? require(GAMES) : COMMON(ID, CH.manip || []), G = lot === 'j' ? all : [all[+lot.slice(1) - 1]]; if (all.length < (CH.manip || []).length) bad.push(`${CH.manip.length - all.length} jeu(x) sans parcours dans verif/jeux/${ID}.js`); for (const f of G) await f({ p, look, click, bad }); }
  await p.context().close();
}

(async () => {
  const t0 = Date.now(), B = await browser(+W, +H), queue = [...TODO], out = [];
  await Promise.all(Array.from({ length: AT_ONCE }, async () => { for (let lot; (lot = queue.shift());) { const r = { lot, n: 0, bad: [] }; out.push(r); try { await part(B, lot, r); } catch (e) { r.bad.push('interrompu : ' + e.message.split('\n')[0]); } } }));
  out.sort((a, b) => ALL.indexOf(a.lot) - ALL.indexOf(b.lot)); for (const r of out) { const l = [...new Set(r.bad)]; if (l.length || !r.n) console.log(`❌ ${r.lot} : ${r.n} écrans, ${l.length} défaut(s)\n  ${l.slice(0, 12).join('\n  ')}`); }
  const n = out.reduce((t, r) => t + r.n, 0), k = out.reduce((t, r) => t + new Set(r.bad).size, 0); console.log(`${ID} (${out.map(r => r.lot).join(' ')}) : ${n} écrans, ${k} défaut(s), ${B.errs.length} erreur(s) ${B.errs.slice(0, 3)}, ${Math.round((Date.now() - t0) / 1000)} s`);
  await B.close(); process.exitCode = k || B.errs.length ? 1 : 0;
})();
