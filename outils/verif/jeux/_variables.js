/* Joue un atelier de variables et de conditions (places à remplir, lignes à changer, nombres à tester) ou de touches, comme un élève : essai sans rien faire, mauvais blocs, aide, « Voir une solution », puis la solution posée à la main. Appelé par _atelier.js */
module.exports = async ({ p, look, bad, name }) => {
  const ev = (f, a) => p.evaluate(f, a), act = l => ev(l => { const b = [...document.querySelectorAll('.scl button')].find(b => !b.disabled && (b.getAttribute('aria-label') || b.textContent.trim()) === l); if (b) b.click(); return !!b; }, l), must = async l => { if (!await act(l)) bad.push(`${name} : bouton « ${l} » introuvable`); };
  await ev(() => { UI.__still = UI.__still || UI.algoStill; UI.algoStill = () => true; });
  const t = await ev(() => JSON.parse(JSON.stringify(__task))), text = () => ev(() => document.querySelector('.scl .msg').textContent), won = async () => /✅ (Le programme donne|À la fin|Tous les tests|Le lutin est en A :)/.test((await text()).replace(/\u00a0/g, ' ')), word = c => ev(c => VarKit.words(c), c), RESET = 'Recommencer au début', SOL = 'Voir une solution';
  const done = async () => { await look(name + '-fini'); if (!await won()) bad.push(`${name} : solution refusée (${await text()})`); await ev(() => { UI.algoStill = UI.__still; }); };
  await look(name);
  if (t.press) {
    const KEY = await ev(() => Object.fromEntries(Object.entries(VarKit.KEY).map(([k, v]) => [k, v[0]]))), hit = k => must(`Appuyer sur ${KEY[k]}`);
    for (const k of t.keys) { await hit(k); await look(`${name}-${k}`); } if (await won()) bad.push(`${name} : réussi sans rien faire`);
    for (let k = 0; k < 3; k++) await hit(t.keys.find(k => !t.prog || !t.prog[k] || JSON.stringify(t.prog[k]) !== JSON.stringify(t.sol[k]))); await look(name + '-aide'); await must(SOL); await look(name + '-solution'); await must(RESET);
    const put = async (k, c) => { if (!await ev(k => { const b = [...document.querySelectorAll('.skeys button')].find(b => (b.getAttribute('aria-label') || '').startsWith(`Touche ${k} :`)); b.click(); return true; }, KEY[k])) bad.push(name); await must('Mettre le bloc : ' + await word(c)); };
    for (const k of t.keys) await put(k, t.cards.find(c => JSON.stringify(c) !== JSON.stringify(t.sol[k]))); await hit(t.keys[0]); await look(name + '-faux'); if (!/❌/.test(await text())) bad.push(`${name} : touche fausse acceptée`);
    await must(RESET); for (const k of t.keys) await put(k, t.sol[k]); const go = async (k, n) => { for (let i = 0; i < n; i++) await hit(k); }, [dx, dy] = [0, 1].map(i => (t.to[i] - t.from[i]) / 50); await go(dx > 0 ? 'droite' : 'gauche', Math.abs(dx)); await go(dy > 0 ? 'haut' : 'bas', Math.abs(dy)); return done();
  }
  // Essai complet : lancer, ou toucher chaque nombre à tester
  const run = async () => { if (!t.probe) return must('▶ Lancer'); for (const n of t.tests) if (!await won()) await must(`Tester le nombre ${n}`); };
  await run(); await look(name + '-lance'); if (await won()) bad.push(`${name} : réussi sans rien faire`); await must(RESET);
  const full = l => l.flatMap((c, i) => [[[i], c], ...['b', 'no'].flatMap(k => (c[k] ? full(c[k]).map(([p, x]) => [[i, k, ...p], x]) : []))]), at = (l, p) => p.reduce((x, k) => x[k], l), card = c => (c.si !== undefined ? { si: c.si } : c.r !== undefined ? { r: c.r } : c), plain = c => JSON.stringify(card(Object.fromEntries(Object.entries(c).filter(([k]) => k !== 'lock'))));
  const pick = i => ev(i => { const b = [...document.querySelectorAll('.scl .sclist > *')].filter(x => x.textContent !== 'sinon')[i]; if (b.tagName !== 'BUTTON') return false; b.click(); return true; }, i), rows = full(t.sol);
  // Mauvais blocs : à chaque place, une carte possible qui n'est pas la bonne
  const fill = async wrong => { for (const [i, [p, c]] of rows.entries()) { const old = at(t.prog, p); if (old.lock || (!wrong && !old.hole && plain(old) === plain(c))) continue; if (!await pick(i)) { bad.push(`${name} : ligne ${i + 1} impossible à choisir`); continue; } const k = x => (x.si !== undefined ? 'si' : x.r !== undefined ? 'r' : 'x'), list = t.cards.filter(x => k(x) === k(c) && (!wrong || plain(x) !== plain(c))); if (!wrong) { if (!t.cards.some(x => plain(x) === plain(c))) bad.push(`${name} : la carte de la solution manque (ligne ${i + 1})`); await must('Mettre le bloc : ' + await word(card(c))); await look(`${name}-b${i}`); } else if (list.length) await must('Mettre le bloc : ' + await word(list[0])); } };
  await fill(true); await look(name + '-faux'); await run(); await look(name + '-faux-lance'); if (await won()) bad.push(`${name} : des blocs faux réussissent`); await must(RESET);
  for (let k = 0; k < 3; k++) { if (!t.probe) await must('▶ Lancer'); else for (const n of t.tests) await must(`Tester le nombre ${n}`); } await look(name + '-aide'); await must(SOL); await look(name + '-solution'); await must(RESET);
  await fill(false); await look(name + '-pret'); if (!t.probe) { const N = await ev(() => VarKit.run(__task.sol, { r: (__task.tests || [0])[0], v: __task.v0 }).steps.length); for (let k = 0; k < Math.min(4, N - 1); k++) { await must('Pas à pas'); await look(`${name}-pas${k}`); } } await run(); return done();
};
