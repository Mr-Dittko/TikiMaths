/* Outils de la 2e relecture (docs/PROMPT_RELECTURE.md). Avant : export NODE_PATH=$(npm root -g)
   node outils/relecture.js tirages ang an6,an7            = sous Node : durée, variété, choix en double, figures serrées
   node outils/relecture.js planche ang an6,an7 dossier    = images : figures du cours, puis tirages de chaque modèle avec réponse et explication
   node outils/relecture.js captures dossier image.png "motif" [colonnes] = planche des captures faites par verif/chapitre.js
   node outils/relecture.js lexique                        = fautes de frappe : chaque mot reste trouvé
   node outils/relecture.js texte ang dossier              = écrans du chapitre avec les trois tailles de texte */
const fs = require('fs'), path = require('path'), { load, browser, models, keyOf } = require('./app.js'), [, , what, ...A] = process.argv;
const pick = (C, id, l) => { const only = (l || '').split(',').filter(Boolean); return models(C, id).filter(([x]) => !only.length || only.includes(x)); }, dir = d => { fs.mkdirSync(d, { recursive: true }); return d; };
const jobs = {
  tirages(id, lessons) {
    const { CHAPTERS: C, Chapters } = load(['CHAPTERS', 'Chapters']), KEY = keyOf(id); let bad = 0;
    for (const [l, k] of pick(C, id, lessons)) { const t = Date.now(), seen = new Set(), twice = q => new Set(q.choices).size !== 4 || (q.subs || []).some(s => s.choices && new Set(s.choices).size !== (s.choices.length === 2 || s.choices.length === 3 ? s.choices.length : 4)); let tight = 0, ko = null;
      for (let i = 0; i < 300; i++) { const q = Chapters.make({ [KEY]: k }); seen.add(q.key || q.prompt); if (q.figure && q.figure.geo && q.figure.geo.tight) tight++; if (twice(q)) ko = q.prompt; }
      if (tight || ko) bad++; console.log(`${l} ${k} : ${seen.size} différents sur 300, ${tight} figures serrées, ${Date.now() - t} ms${ko ? ' ❌ choix en double : ' + ko : ''}`); }
    for (const l of C[id].course) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)]) if (f && f.geo && f.geo.tight) { bad++; console.log('❌ figure du cours serrée', l.id, p.title || p.k); }
    console.log(bad ? `${bad} à revoir` : 'OK');
  },
  async planche(id, lessons, out) {
    dir(out); const B = await browser(1300, 1000), p = await B.page(), only = (lessons || '').split(',').filter(Boolean), list = pick(load(['CHAPTERS']).CHAPTERS, id, lessons);
    const show = async (name, l) => { if (!l.length) return; await p.evaluate(l => { document.body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,310px);gap:8px;background:#fff;padding:6px;font:13px sans-serif">' + l.map(([t, f]) => `<div style="border:1px solid #ccc;padding:3px"><div>${t}</div>${f ? UI.methodBarHtml(f) : ''}</div>`).join('') + '</div>'; }, l); await p.screenshot({ path: path.join(out, name + '.png'), fullPage: true }); console.log(name + '.png'); };
    await show('cours', await p.evaluate(([id, only]) => CHAPTERS[id].course.filter(l => !only.length || only.includes(l.id)).flatMap(l => l.pages.flatMap((g, i) => [[`${l.id} p${i + 1}`, g.fig], ...(g.qs || []).map(q => [l.id + ' q', q.fig])].filter(x => x[1]))), [id, only]));
    for (const l of [...new Set(list.map(x => x[0]))]) await show(l, await p.evaluate(([key, ks]) => ks.flatMap(k => { const one = () => { const q = Chapters.make({ [key]: k }), c = (l, r) => l.map((x, i) => (i === r ? `<u>${x}</u>` : x)).join(' | '); return [`<b>${k}</b> ${q.prompt}<br>${c(q.choices, q.answerIndex)}<br><i>${q.explain}</i>${(q.subs || []).map(s => `<br>• ${s.t} ${c(s.choices, s.right)} <i>${s.e}</i>`).join('')}`, q.figure, !!q.subs]; }, a = [one(), one(), one(), one()]; return a[0][2] ? a : [...a, one(), one(), one(), one()]; }), [keyOf(id), list.filter(x => x[0] === l).map(x => x[1])]));
    if (B.errs.length) console.log('ERREURS', B.errs.slice(0, 3)); await B.close();
  },
  async captures(from, out, motif = '.', cols = 6) {
    const B = await browser(cols * 300, 800), p = await B.page(), f = fs.readdirSync(from).filter(x => new RegExp(motif).test(x)).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }));
    await p.setContent(`<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:4px;font:11px sans-serif">` + f.map(x => `<div>${x}<img style="width:100%" src="data:image/png;base64,${fs.readFileSync(path.join(from, x)).toString('base64')}"></div>`).join('') + '</div>'); await p.screenshot({ path: out, fullPage: true }); console.log(f.length + ' captures'); await B.close();
  },
  lexique() {
    const { LEXICON, Lexicon } = load(['LEXICON', 'Lexicon']); let n = 0, bad = 0;
    for (const { w } of LEXICON.filter(c => c.w.length > 5)) for (const q of [w.slice(0, 2) + w.slice(3), w.slice(0, 3) + w[4] + w[3] + w.slice(5), w.slice(0, 3) + 'z' + w.slice(4)]) { n++; const r = Lexicon.find(q), h = r.kind === 'card' ? r.card.w : (r.cards || []).map(c => c.w).join(); if (!h.includes(w)) { bad++; console.log(w, '|', q, '|', h || r.kind); } }
    console.log(`${n} fautes essayées, ${bad} mot(s) non trouvé(s)`);
  },
  async texte(id, out) {
    dir(out); const B = await browser(); let bad = 0;
    for (const size of ['normal', 'large', 'xlarge']) { const p = await B.page({ size }), list = await p.evaluate(id => [['chapters', CHAPTER_THEMES.find(t => t.ids.includes(id)).id], ['chapter', id], ['cours', id], ['manip', id], ...(CHAPTERS[id].manip || []).map((m, i) => ["manip" + m.type[0].toUpperCase() + m.type.slice(1), id, i])].filter(a => a[0] && UI.screens[a[0]]), id);
      for (const [i, a] of list.entries()) { const [h, w] = await p.evaluate(a => { UI.go(...a); const e = document.documentElement; return [e.scrollHeight - innerHeight, e.scrollWidth - innerWidth]; }, a); if (h > 1 || w > 0) { bad++; console.log('❌', size, a.join(' '), `+${h}px/${w}`); } await p.screenshot({ path: path.join(out, `texte-${size}-${i + 1}-${a[0]}.png`) }); } }
    console.log(`${bad} défaut(s)`, B.errs.slice(0, 3)); await B.close();
  }
};
if (!jobs[what]) { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(1); }
Promise.resolve(jobs[what](...A)).catch(e => { console.log('❌', e.message); process.exit(1); });
