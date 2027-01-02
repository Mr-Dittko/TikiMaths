/* Joue un atelier de programmation (page `build` du cours, ou jeu « L'expédition ») comme un élève : programme vide, programme trop court, trois échecs, « Voir une solution »,
   puis la solution posée carte par carte. Le défi affiché doit être dans window.__task. Animations coupées pendant le contrôle. */
module.exports = async ({ p, look, bad, name }) => {
  if (await p.evaluate(() => !!(__task.rose || __task.play))) return require('./_rosace.js')({ p, look, bad, name });
  if (await p.evaluate(() => !!(__task.vari || __task.press))) return require('./_variables.js')({ p, look, bad, name });
  if (await p.evaluate(() => !!(__task.blocks || __task.expr))) return require('./_blocs.js')({ p, look, bad, name });
  const ev = (f, a) => p.evaluate(f, a), act = l => ev(l => { const b = [...document.querySelectorAll('.alab button')].find(b => !b.disabled && ((b.getAttribute('aria-label') || '') === l || b.textContent.trim() === l)); if (b) b.click(); return !!b; }, l), must = async l => { if (!await act(l)) bad.push(`${name} : bouton « ${l} » introuvable`); };
  await ev(() => { UI.__still = UI.__still || UI.algoStill; UI.algoStill = () => true; });
  const t = await ev(() => JSON.parse(JSON.stringify({ sol: __task.sol, look: __task.look || '', max: __task.max, prog: __task.prog || null, cards: __task.cards }))), word = c => ev(([c, l]) => 'Ajouter la carte : ' + (c === 'r' ? 'répéter' : c === 'A' ? AlgoKit.LOOK[l].act : AlgoKit.name(c)), [c, t.look]), text = () => ev(() => document.querySelector('.alab .msg').textContent), DEL = 'Retirer la carte avant le curseur', RESET = 'Recommencer au début';
  await look(name); await must('▶ Lancer'); await look(name + '-lance'); if (await text().then(x => /✅/.test(x))) bad.push(`${name} : réussi sans rien faire`);
  await must(RESET); await must('Pas à pas'); await look(name + '-pas'); await must(RESET);
  const clear = async () => { for (let k = 0; k < 30 && await act(DEL); k++); }; await clear();
  // Programme le plus long possible : l'écran doit encore tenir
  const num = t.sol.length === t.max && t.sol.every((c, k) => c === t.cards[k % 3 % t.cards.length]); for (let k = 0; k < t.max; k++) await act(await word(t.cards[num ? 0 : k % 3 % t.cards.length])); await look(name + '-plein'); await act(await word(t.cards[0])); await look(name + '-trop'); await act('▶ Lancer'); await look(name + '-plein-lance');
  if (/✅/.test(await text())) return bad.push(`${name} : un programme quelconque réussit`);
  await must(RESET); await clear(); for (let k = 0; k < 3; k++) await must('▶ Lancer'); await look(name + '-aide'); await must('💡 Voir une solution'); await look(name + '-solution'); await must(RESET); await clear();
  for (const c of t.sol) { if (!c.r) { await must(await word(c)); continue; } await must(await word('r')); const [, , first] = await ev(() => CONFIG.ALGO.REPEAT); for (let k = first; k < c.r; k++) await must('Une fois de plus'); await look(name + '-boucle'); for (const b of c.b) await must(await word(b)); await look(name + '-boucle2'); await must('Fin du cadre. Placer le curseur après'); }
  await look(name + '-pret'); await must('▶ Lancer'); await look(name + '-fini'); const m = await text(); if (!/✅/.test(m)) bad.push(`${name} : solution refusée (${m})`);
  await ev(() => { UI.algoStill = UI.__still; });
};
