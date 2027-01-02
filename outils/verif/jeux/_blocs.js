/* Joue un atelier de blocs Scratch (tracé, nombres à régler, formule à emboîter) comme un élève : essai sans rien faire, programme trop long, trois échecs, « Voir une solution », puis la solution posée à la main. Appelé par _atelier.js */
module.exports = async ({ p, look, bad, name }) => {
  const ev = (f, a) => p.evaluate(f, a), act = l => ev(l => { const b = [...document.querySelectorAll('.scl button')].find(b => !b.disabled && (b.getAttribute('aria-label') || b.textContent.trim()) === l); if (b) b.click(); return !!b; }, l), must = async l => { if (!await act(l)) bad.push(`${name} : bouton « ${l} » introuvable`); };
  await ev(() => { UI.__still = UI.__still || UI.algoStill; UI.algoStill = () => true; });
  const t = await ev(() => JSON.parse(JSON.stringify(__task))), text = () => ev(() => document.querySelector('.scl .msg').textContent), won = async () => /✅/.test(await text()), RESET = 'Recommencer au début', PLAY = '▶ Lancer', SOL = 'Voir une solution';
  await look(name); await must(PLAY); await look(name + '-lance'); if (await won()) bad.push(`${name} : réussi sans rien faire`); await must(RESET);
  const help = async () => { for (let k = 0; k < 3; k++) await must(PLAY); await look(name + '-aide'); await must(SOL); await look(name + '-solution'); await must(RESET); }, end = async () => { await look(name + '-pret'); await must(PLAY); await look(name + '-fini'); if (!await won()) bad.push(`${name} : solution refusée (${await text()})`); await ev(() => { UI.algoStill = UI.__still; }); };
  if (t.expr) {
    const say = x => (x === 'r' ? 'Placer le bloc réponse' : typeof x === 'string' && x[0] === '"' ? `Placer le mot « ${x.slice(1)} »` : ['+', '−', '×'].includes(x) ? `Placer une bulle ${{ '+': 'plus', '−': 'moins', '×': 'fois' }[x]}` : `Placer le nombre ${x}`), flat = x => (Array.isArray(x) ? [x[0], ...flat(x[1]), ...flat(x[2])] : [x]);
    await help(); for (let k = 0; k < 9 && await act('Vider la place choisie'); k++); const list = flat(t.sol); for (const [k, x] of list.entries()) { await must(say(x)); await look(`${name}-p${k}`); } return end();
  }
  const word = c => ev(c => (c[0] === 'r' ? 'répéter' + (c === 'r' ? '' : ` ${c.slice(1)} fois`) : ScrKit.words(c)), c), DEL = 'Retirer le bloc choisi', num = c => c.slice(1).split(',').map(Number), same = { a: 'Avancer', o: 'Direction' };
  await must('Pas à pas'); await look(name + '-pas'); await must(RESET);
  const turn = async (knob, from, to, step) => { for (let k = 0; k < Math.abs(to - from) / step; k++) await must(`${knob} : ${to > from ? 'augmenter' : 'diminuer'}`); };
  if (t.edit) {
    await help(); for (const [i, c] of t.sol.entries()) { await must(await ev(([i, c]) => `Bloc ${i + 1} : ${ScrKit.words(c)}. Choisir ce bloc`, [i, t.prog[i]])); await look(`${name}-b${i}`); const a = num(t.prog[i]), b = num(c); if (c[0] === 'x') { await turn('x', a[0], b[0], 50); await turn('y', a[1], b[1], 50); } else if (same[c[0]]) await turn(same[c[0]], a[0], b[0], c[0] === 'a' ? 10 : 90); } return end();
  }
  const clear = async () => { for (let k = 0; k < 30 && await act(DEL); k++); }; await clear();
  if (!t.once) { for (let k = 0; k <= t.max; k++) { await act('Ajouter le bloc : ' + await word(t.cards[k === 0 && t.cards.includes('r') ? t.cards.indexOf('r') : k % 3])); if (k >= t.max - 1) await look(`${name}-plein${k}`); } await must(PLAY); await look(name + '-plein-lance'); if (await won()) return bad.push(`${name} : un programme quelconque réussit`); await must(RESET); await clear(); }
  await help(); await clear(); const first = await ev(() => CONFIG.ALGO.REPEAT[2]), add = async c => { const card = t.once ? c : t.cards.find(x => x[0] === c[0]); await must('Ajouter le bloc : ' + await word(card)); if (c[0] === 'a' && !t.once) await turn('Avancer', num(card)[0], num(c)[0], 10); };
  for (const c of t.sol) { if (!c.r) { await add(c); await look(`${name}-${c}`); continue; } await must('Ajouter le bloc : ' + await word(t.once ? 'r' + c.r : 'r')); if (!t.once) await turn('Répéter', first, c.r, 1); await look(name + '-boucle'); for (const b of c.b) await add(b); await look(name + '-boucle2'); }
  return end();
};
