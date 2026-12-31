/* « J'ai un contrôle » dans un vrai navigateur, 360 × 740 : choix, accueil, séances, veille, jour du contrôle, lendemain, avec des titres longs et des travaux de la classe.
   node outils/verif/controle-eleve.js [dossier de captures] [taille de texte : normal, large…] */
const path = require('path'), { browser } = require('../app.js'), OUT = process.argv[2], SIZE = process.argv[3] || 'normal';
(async () => {
  const B = await browser(), bad = [], T0 = new Date(2027, 0, 4, 18).getTime(); let n = 0;
  for (const grade of [1, 2, 3, 4]) {
    const p = await B.page({ grade, size: SIZE });
    const day = d => p.evaluate(t => { const D = window.__D || (window.__D = Date); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(t); } static now() { return t; } }; }, T0 + d * 864e5);
    const look = async name => { n++; await p.waitForTimeout(60); const m = await p.evaluate(() => ({ cur: UI.cur, h: document.documentElement.scrollHeight - innerHeight, w: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('#app button')].filter(x => { const r = x.getBoundingClientRect(); return r.width && r.height < 43.5; }).map(x => x.textContent.slice(0, 20)) }));
      if (m.h > 1 || m.w > 0) bad.push(`${grade} ${name} : dépasse de ${m.h} / ${m.w} px`); if (m.small.length) bad.push(`${grade} ${name} : petit bouton ${m.small[0]}`); if (OUT) await p.screenshot({ path: path.join(OUT, `${grade}-${name}.png`) }); };
    const click = async t => { const ok = await p.evaluate(t => { const b = [...document.querySelectorAll('#app button')].find(x => !x.disabled && x.offsetHeight && x.textContent.trim().startsWith(t)); if (b) b.click(); return !!b; }, t); if (!ok) bad.push(`${grade} : bouton « ${t} » absent (${await p.evaluate(() => UI.cur)})`); };
    const serie = async ok => { for (let i = 0; i < 14 && await p.evaluate(() => UI.cur === 'session'); i++) await p.evaluate(ok => { const q = Session.current(); if (q) { Session.answer(ok ? q.answerIndex : (q.answerIndex + 1) % 4); Session.next(); } UI.go(Session.current() ? 'session' : 'daily'); }, ok); };
    await day(0); await p.evaluate(() => UI.go('train')); await look('reviser'); await click('📝 J’ai un contrôle'); await look('lecons-vide');
    // Les 10 titres les plus longs de la classe
    const ids = await p.evaluate(() => { UI._mk.ks = CHAPTER_ORDER.flatMap(id => UI.hwLessons(id, state.settings.grade).map(L => [L.title.length, `${id}:${L.id}`])).sort((a, b) => b[0] - a[0]).slice(0, 10).map(x => x[1]); UI.go('hwPick'); return UI._mk.ks; });
    await look('lecons-10'); await p.evaluate(k => UI.go('hwLessons', k.split(':')[0]), ids[0]); await look('chapitre'); await p.evaluate(() => UI.go('hwPick')); await click('Suivant'); await look('date'); await p.evaluate(() => document.querySelectorAll('#app .serow')[3].click()); await look('controle-neuf');
    await p.evaluate(() => UI.go('home')); await look('accueil');
    await p.evaluate(() => { const ks = state.exam.ks; for (const [i, d] of [[0, 2], [1, 3]]) Homework.add({ c: 'AAAA-AAAA-AAA' + i, g: state.settings.grade, ks: ks.slice(i, i + 3), due: Daily.addDays(Progress.dayKey(Date.now()), d), res: {} }); UI.go('home'); }); await look('accueil-2-travaux');
    const left = await p.evaluate(() => Exam.cur().left);
    for (let d = 0; d < left; d++) { await day(d); await p.evaluate(() => UI.go('home')); await click('▶ Contrôle'); if (d === left - 1 || !d) await look(`question-j${d}`); await serie(d % 2 === 1); await look(`milieu-j${d}`);
      if (await p.evaluate(() => state.daily.step === 1)) { await click('Continuer'); await serie(true); for (let k = 0; k < 14 && await p.evaluate(() => UI.cur === 'courseLesson'); k++) await p.evaluate(() => { const b = [...document.querySelectorAll('#app .btn.big')].pop(); b.disabled = false; b.click(); }); }
      if (!(await p.evaluate(() => state.daily.step === 2 && UI.cur === 'daily'))) bad.push(`${grade} jour ${d} : séance non finie`); await look(`fin-j${d}`); await click('📝 Mon contrôle'); await look(`controle-j${d}`); }
    await click('Encore une séance'); await look('encore'); await day(left); await p.evaluate(() => UI.go('home')); await look('jour-j'); await click('📝 Contrôle aujourd’hui'); await look('jour-j-lecons');
    await day(left + 1); await p.evaluate(() => UI.go('home')); await look('lendemain'); if (!(await p.evaluate(() => !state.exam && /Mes 5 minutes/.test(document.body.textContent)))) bad.push(`${grade} : pas de retour à la normale`);
    await p.close();
  }
  console.log(`${n} écrans, ${bad.length} défaut(s), ${B.errs.length} erreur(s)`, [...new Set(bad)], [...new Set(B.errs)]); await B.close(); process.exitCode = bad.length || B.errs.length ? 1 : 0;
})().catch(e => { console.log('❌', e.message); process.exit(1); });
