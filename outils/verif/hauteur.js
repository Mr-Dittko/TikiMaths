/* Écrans trop hauts, dès l'écriture d'un modèle de question : beaucoup de tirages, dans les trois écrans où l'élève les voit (séries, « Je connais déjà », « À toi »), avant et après une mauvaise réponse.
   Usage : export NODE_PATH=$(npm root -g) ; node outils/verif/hauteur.js sym [sy20,sy21 ou a20,d20] [tirages, 150] [dossier : le pire écran de chaque modèle] [largeur] [hauteur]
   Une ligne par modèle en défaut seulement : combien de tirages, de combien ça dépasse, et le tirage le pire. Mêmes défauts que chapitre.js (scan.js). */
const fs = require('fs'), path = require('path'), scan = require('./scan.js'), { load, browser, models, keyOf } = require('../app.js'), [, , ID, ONLY = '', N = 150, OUT = '', W = 360, H = 740] = process.argv, AT_ONCE = 4, KEY = keyOf(ID);
const { CHAPTERS } = load(['CHAPTERS']), only = ONLY.split(',').filter(x => x && x !== 'tout'); if (!CHAPTERS[ID]) { console.log('Chapitres : ' + Object.keys(CHAPTERS).join(' ')); process.exit(1); }
const list = models(CHAPTERS, ID).filter(([l, k]) => !only.length || only.includes(l) || only.includes(k)); if (!list.length) { console.log('Aucun modèle trouvé : vérifier les noms. Pour les pourcentages, utiliser chapitre.js.'); process.exit(1); }
if (OUT) fs.mkdirSync(OUT, { recursive: true });

// Exécuté dans la page. `q` est imposée au premier tirage : on voit exactement la même question dans chaque écran
async function run([id, key, lid, k, n, src, replay]) {
  const scan = eval(`(${src})`), make = Chapters.make, placement = Chapters.placement, app = document.querySelector('#app'), sleep = t => new Promise(r => setTimeout(r, t)), wait = async () => { await sleep(12); for (let i = 0; i < 4 && scan(false).length; i++) await sleep(60); }   // l'écran se réajuste avec un léger délai : un défaut ne compte que s'il reste
    , out = {}, vis = b => !b.disabled && !b.hidden && b.offsetHeight;
  const btn = t => [...app.querySelectorAll('button')].find(b => vis(b) && b.textContent.trim().startsWith(t)), pages = CHAPTERS[id].course.find(l => l.id === lid).pages, tries = pages.map((p, i) => [p, i]).filter(([p]) => p.t === 'try' && p.spec && [].concat(p.spec[key] || []).includes(k)).map(x => x[1]);
  const SHOW = { série: () => UI.launch({ serie: { id, lids: [lid] }, back: () => UI.go('home') }), test: () => UI.go('placement', id, lid), ...Object.fromEntries(tries.map(i => [`À toi p${i + 1}`, () => UI.go('courseLesson', id, lid, i)])) }; let shown = 0;
  const play = async (name, q, r, look) => { let left = 1; Chapters.make = (...a) => (left-- > 0 ? q : make.apply(Chapters, a)); Chapters.placement = () => [q, q, q];
    try { SHOW[name](); } finally { Chapters.make = make; Chapters.placement = placement; } if (left > 0 && name !== 'test') return; shown++;
    await wait(); if (await look('avant')) return true;
    for (let s = 0; s < (/^À/.test(name) ? 12 : 1); s++) { const c = [...app.querySelectorAll('.choices .choice, .answer-row .choice')].filter(vis); let did = false;
      if (c.length) { const wrong = c.filter(b => { const t = b.textContent.trim(); return t !== String(q.choices[q.answerIndex]).replace(/<[^>]+>/g, '').trim(); }); (wrong.length ? wrong : c)[(r + s) % (wrong.length || c.length)].click(); did = true; } else { const nine = [...app.querySelectorAll('.wpad .choice')].find(b => b.textContent.trim() === '9' && vis(b)); if (nine) { nine.click(); nine.click(); did = true; } }
      if (did) { await wait(); if (await look('réponse')) return true; } const v = btn('Valider'); if (v && !/leçon/.test(v.textContent)) { v.click(); did = true; await wait(); if (await look('réponse')) return true; } const e = btn('Étape suivante'); if (e) { e.click(); did = true; await wait(); if (await look('étape')) return true; } if (!did) break; } };
  if (replay) { await play(replay.name, replay.q, replay.r, async w => w === replay.when && scan(false).join() === replay.what); return; }
  for (let r = 0; r < n; r++) { const q = make.call(Chapters, { [key]: k }), names = Object.keys(SHOW).filter(x => !/^À/.test(x) || r % 3 === 0);
    for (const name of names) { const hit = new Set(); await play(name, q, r, async when => { for (const b of scan(false)) { const m = b.match(/^dépasse \+(-?\d+)px/), kind = m ? 'dépasse' : b.replace(/ «.*$/, ''), px = m ? +m[1] : 0, x = out[`${name} · ${kind}`] ||= { n: 0, px: -1 }; if (!hit.has(kind)) { x.n++; hit.add(kind); } if (px > x.px) Object.assign(x, { px, what: scan(false).join(), bad: b, when, name, r, q: JSON.parse(JSON.stringify(q)) }); } }); } }
  return { shown, out };
}

(async () => {
  const t0 = Date.now(), B = await browser(+W, +H), queue = [...list], lines = []; let shown = 0;
  await Promise.all(Array.from({ length: AT_ONCE }, async () => { const p = await B.page({ grade: 4 }); for (let m; (m = queue.shift());) { const [l, k] = m, at = list.indexOf(m);
    try { const r = await p.evaluate(run, [ID, KEY, l, k, +N, String(scan), null]); shown += r.shown;
      for (const [name, x] of Object.entries(r.out)) { lines.push([at, `❌ ${l} ${k} · ${name} : ${x.n} tirage(s)${x.px > 0 ? `, jusqu’à +${x.px}px` : ''} (${x.when}, ${x.bad})\n   ${String(x.q.prompt).replace(/<[^>]+>/g, ' ').slice(0, 150)} → ${x.q.choices.map(c => String(c).replace(/<[^>]+>/g, '')).join(' | ').slice(0, 220)}`]);
        if (OUT) { await p.evaluate(run, [ID, KEY, l, k, 1, String(scan), x]); await p.screenshot({ path: path.join(OUT, `${k}-${name.replace(/[^\wÀ-ÿ]+/g, '_')}.png`) }); } }
    } catch (e) { lines.push([at, `❌ ${l} ${k} interrompu : ${e.message.split('\n')[0]}`]); } } }));
  lines.sort((a, b) => a[0] - b[0]).forEach(x => console.log(x[1])); console.log(`${ID} : ${list.length} modèles, ${shown} questions affichées, ${lines.length} défaut(s), ${B.errs.length} erreur(s) ${B.errs.slice(0, 3)}, ${Math.round((Date.now() - t0) / 1000)} s`);
  await B.close(); process.exitCode = lines.length || B.errs.length ? 1 : 0;
})();
