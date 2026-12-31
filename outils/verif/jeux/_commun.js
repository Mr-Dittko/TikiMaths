/* Parcours commun des jeux : sert à tout chapitre qui n'a pas son propre fichier verif/jeux/<chapitre>.js.
   Chaque jeu est joué plusieurs fois : R = au hasard, avec les vrais réglages ; S = en jouant juste jusqu'à la victoire (une erreur de temps en temps) ;
   P = au hasard, avec une victoire plus facile pour voir la fin. Un jeu qui bloque, ou qui n'est jamais gagné en S, est signalé.
   Jeux sans réponse connue ici (aire, div, proba, sauf match) : S se joue au hasard ; leur victoire est vérifiée par aires.js, divisibilite.js et probabilites.js. */
// Exécuté une fois dans la page : garde le dernier tirage de chaque jeu et sait quel bouton toucher pour jouer juste
function install() {
  const L = window.__L = {}, mods = { RelGames, LitGames, PropGames, FracGames, EqGames, EqBalance, StatGames, ThalGames, PuisGames };
  for (const m in mods) for (const f of Object.keys(mods[m])) if (typeof mods[m][f] === 'function' && f[0] !== '_') { const old = mods[m][f]; mods[m][f] = function (...a) { const v = old.apply(this, a); (L[m] = L[m] || {})[f] = { v, a, id: ++window.__id }; return v; }; }
  window.__id = 0;
  const cards = UI.pythCards; UI.pythCards = (id, i, o) => cards(id, i, { ...o, make: () => (window.__deck = { list: o.make(), K: o.K.map(k => k[0]) }).list });
  const side = UI.touchSide; UI.touchSide = (id, i, o) => side(id, i, { ...o, make: t => (window.__tri = { t: o.make(t), o }).t });
  const vis = b => !b.disabled && !b.hidden && b.offsetHeight && !b.closest('.tabbar'), all = () => [...document.querySelectorAll('#app button')].filter(b => (vis(b) || (b.closest('.sr') && !b.disabled)) && !/^(Quitter|Retour|Accueil)$/.test(b.getAttribute('aria-label') || '') && !b.textContent.includes('Recommencer '));
  const lab = b => (b.getAttribute('aria-label') || '').trim(), tx = b => b.textContent.replace(/\s/g, ' ').trim(), by = s => all().find(b => tx(b) === s.replace(/\s/g, ' ') || lab(b) === s), q = s => [...document.querySelectorAll('#app ' + s)], num = s => +String(s).replace('−', '-').replace(',', '.').replace(/[^\d.-]/g, ''), rep = (s, n) => Array(Math.max(0, n)).fill(s);
  const next = () => q('button.btn.big').filter(vis).find(b => !/^(Valider|Placer ici|Rassembler|C’est irréductible)$/.test(tx(b)));
  let plan = [], from = -1;
  // Une suite de boutons calculée au début de chaque mission, puis suivie pas à pas
  const planned = (rec, make) => { if (rec.id !== from) { from = rec.id; plan = make(rec.v); } return plan.length ? by(plan.shift()) : null; };
  const card = () => +(q('.count')[0].textContent.match(/\d+/)[0]) - 1, put = (...v) => { const f = q('input').filter(x => x.offsetHeight); v.forEach((x, i) => { f[i].value = String(x).replace('.', ','); f[i].dispatchEvent(new Event('input')); }); return by('Valider'); };
  const SOLVE = {
    slider: () => { const s = q('.prompt').map(p => p.textContent).join(' '), b = num(q('.bar-top')[0].textContent.split('=')[1]), N = q('.tapcell').length, p = +(s.match(/(?:représenter|valent) (\d+) %/) || [])[1], k = p * N / 100; if (/valeur d’une case \?/.test(s)) return put(b / N); if (/Touche les cases/.test(s)) return q('.tapcell.lit').length < k ? q('.tapcell:not(.lit)')[0] : by('Valider'); return put(b * p / 100); },
    match: null, color: () => by('🧩 Tableau à puzzle') || by(UI._puzzle.pieces[+q('.count')[0].textContent.match(/\d+/)[0] - 1].choices[UI._puzzle.pieces[+q('.count')[0].textContent.match(/\d+/)[0] - 1].answerIndex]),
    voyageur: () => { const r = UI._voy[card()]; return q('.pans')[0] ? by(r.choices[r.answerIndex]) : q('.vstep')[r.wrong]; },
    sight: () => planned(L.FracGames.sight, t => [String(t.d), ...rep('Avancer d’une unité', Math.floor(t.n / t.d)), ...rep('Avancer d’un intervalle', t.n % t.d), 'Placer ici']),
    cutter: () => { const t = L.FracGames.cutter.v; if (q('input')[0]) return put(t.n, t.M); const [a, b] = q('.g-row.six'), pick = (r, k) => [...r.children].find(x => tx(x) === '×' + k && !x.classList.contains('selected')); return pick(a, t.M / t.b) || pick(b, t.M / t.d) || by('Rassembler'); },
    blade: () => { const w = q('.bubble-f.whole')[0]; if (w) return w; const [a, b] = q('.gfrac .grow').map(r => [...r.querySelectorAll('button')]), s = q('.bubble-f.selected')[0], hit = a.find(x => b.some(y => tx(x) === tx(y))); return s ? (a.includes(s) ? b : a).find(y => tx(y) === tx(s)) : hit || by('C’est irréductible'); },
    mirror: () => by('Commencer') || by(FracGames.MOVES.find(m => m[0] === L.FracGames.mirror.v.answer)[1]),
    detector: () => by(PropGames.KINDS.find(k => k[0] === L.PropGames.deck.v[card()].kind)[1]),
    recipe: () => planned(L.PropGames.recipe, ([s, w, T]) => [...rep('Sirop : plus', s), ...rep('Eau : plus', w), ...rep('Volume d’une part : plus', T / (s + w) / CONFIG.PROP_GAMES.STEP_ML - 1), 'Valider']),
    aim: () => planned(L.PropGames.target, t => [...rep(`Coefficient ${t.a > 0 ? 'plus' : 'moins'} 1`, Math.floor(Math.abs(t.a))), ...rep(`Coefficient ${t.a > 0 ? 'plus' : 'moins'} 0,5`, Math.abs(t.a) % 1 * 2), 'Valider']),
    relAxis: () => planned(L.RelGames.axis, t => [...rep('Déplacer A de ' + (t.a < 0 ? '−1' : '1'), Math.floor(Math.abs(t.a))), ...rep('Déplacer A de ' + (t.a < 0 ? '−0,5' : '0,5'), Math.abs(t.a) % 1 * 2), 'Valider']),
    relPlane: () => planned(L.RelGames.plane, t => [...rep(t.x < 0 ? 'Vers la gauche' : 'Vers la droite', Math.abs(t.x)), ...rep(t.y < 0 ? 'Vers le bas' : 'Vers le haut', Math.abs(t.y)), 'Valider']),
    relMove: () => planned(L.RelGames.move, t => [...rep('Déplacer le point de ' + (t.r < 0 ? '−5' : '5'), Math.floor(Math.abs(t.r) / 5)), ...rep('Déplacer le point de ' + (t.r < 0 ? '−1' : '1'), Math.abs(t.r) % 5), 'Valider']),
    relSquare: () => by(RelKit._n(L.RelGames.square.v.value)),
    litTiles: () => planned(L.LitGames.tiles, t => { const T = t.target, go = (n, v) => rep(`${v < 0 ? 'Retirer' : 'Ajouter'} : ${n}`, Math.abs(v)); if (t.kind === 'count') return [...go('x²', T.x2), ...go('x', T.x), ...go('1', T.c), 'Valider'];
      for (const f of LitGames.FACTORS) for (let x = 0; x < 10; x++) for (let c = 0; c < 10; c++) if (LitGames.tilesCheck(t, { f: LitGames.FACTORS.indexOf(f), x, c }).ok) return [LitGames.factorName(f), ...go('x', x), ...go('1', c), 'Valider']; return []; }),
    litDetect: () => { const t = L.LitGames.detect.v, l = q('.lop'); return t.kind === 'last' ? l[t.tokens.filter(k => typeof k !== 'string').findIndex(k => k.main)] : l.find((b, n) => (tx(b) === '−') !== (t.target[n] < 0)) || by('Valider'); },
    litGrid: () => { const t = L.LitGames.grid.v; if (t.kind === 'back') return by(t.right); const k = q('.lcell').findIndex(c => c.textContent === '?'); return by(k < 0 ? t.reduce.right : t.steps[k].right); },
    eqSecret: () => { const t = L.EqGames.secret.v, o = t.ops[q('.eqv.unk').length - 1]; return by(`${EqGames.INV[o.s]} ${o.n}`); },
    eqBalance: () => { if (!q('.count').length) return all()[0]; const G = EqBalance, lv = +q('.count')[0].textContent.match(/\d/)[0]; if (by('↩ Annuler ce coup')) return by('↩ Annuler ce coup'); if (q('.eqpad').length < 2) return by(L.EqBalance.verify.v.right); const sides = L.EqBalance.tilt.a[0], P = q('.eqpad').map(p => [...p.querySelectorAll('button')]);
      if (lv === 1) { const t = L.EqBalance.tilt.v, k = sides[0].a > sides[1].a ? 1 : 0, w = L.EqBalance.mission.v; const both = Math.min(sides[0].a, sides[1].a), u = sides[0].a ? 0 : 1, X = w.sides.map(z => z.a), d = sides.map((z, i) => ({ a: z.a - X[i], b: z.b - w.sides[i].b })); // garder les deux plateaux au même retrait
        if (d[0].a !== d[1].a) return P[d[0].a > d[1].a ? 0 : 1].find(b => tx(b) === '− x'); if (d[0].b !== d[1].b) return P[d[0].b > d[1].b ? 0 : 1].find(b => tx(b) === '− 1'); return P[0].find(b => tx(b) === (both ? '− x' : '− 1')); }
      const o = G.opText(G.best(sides)).replace(/\s/g, ' '), miss = P.find(p => p.every(b => !b.classList.contains('selected'))), wrong = P.flat().find(b => b.classList.contains('selected') && tx(b) !== o); return wrong || (miss ? miss.find(b => tx(b) === o) : by('Effectuer')); },
    cards: () => { const c = window.__deck, k = c.list[card()].k; return q('.pysort .choice')[c.K.indexOf(String(k))]; }, side: () => { const { t, o } = window.__tri; return q('.sr button')[[1, 0, 2].indexOf(o.good(t))]; },
    thalTrio: () => { const t = L.ThalGames.round.v; if (q('.thopts')[0]) return q('.thopts .choice')[t.opts.findIndex(o => o.k === 'ok')]; const c0 = t.tiles.find(x => !x.r).c, want = [0, 1, 2, 3].map(k => t.tiles.find(x => x.r === (k < 2 ? 0 : 1) && (x.c === c0) === (k % 2 === 0)).t.replace(/\s/g, ' ')), cells = q('.thcell'), held = q('.thtiles .selected')[0], k = held ? want.findIndex((w, i) => w === tx(held) && tx(cells[i]) !== w) : -1; if (k >= 0) return cells[k]; const bad = cells.find((c, i) => tx(c) !== '…' && tx(c) !== want[i]); return bad || q('.thtiles .choice')[0] || by('Valider'); },
    puisExp: () => { const v = q('.bignum')[0].textContent, c = L.PuisGames.deck.v.find(c => c.v === v); return by(PuisKit._n(c.n)); },
    statLevel: () => { const t = L.StatGames.round.v; if (t.guess) return by(String(t.m)); const b = q('.lvbar'), v = b.map(x => num(x.querySelector('b').textContent)), on = b.some(x => x.classList.contains('on')); return b[v.indexOf(on ? Math.min(...v) : Math.max(...v))]; },
    statMid: () => { const t = L.StatGames.mid.v, c = q('.mcards'); if (c.length > 1) return [...c[0].querySelectorAll('button')].sort((a, b) => num(tx(a)) - num(tx(b)))[0]; if (q('.choices.short')[0]) return by(StatKit._v(t.m)); return StatGames.center(t).map(i => c[0].children[i]).find(b => !b.classList.contains('on')); },
    statWhich: () => q('.choices .choice')[L.StatGames.which.v.right]
  };
  for (const k of ['pythSort', 'pythOps', 'thalPar', 'trigOp', 'trigSct', 'puisTrue', 'foncIa', 'foncLine']) SOLVE[k] = SOLVE.cards; for (const k of ['pythHyp', 'trigAdj']) SOLVE[k] = SOLVE.side;
  window.__solves = t => !!SOLVE[t];
  // Un geste : renvoie le nom de l'état obtenu, 'fin' (gagné), ou '' (plus aucun bouton)
  window.__step = (type, mode, n) => {
    const done = by('Continuer'); if (done && q('.tk, img').length && q('h1')[0].textContent.startsWith('🎉')) return 'fin';
    const l = all(); if (!l.length) return ''; const pick = a => a[Math.floor(Math.random() * a.length)], go = next(), S = SOLVE[type]; let b;
    if (mode === 'S' && S && !(n % 23 === 22 && !/^(sight|recipe|aim|rel(Axis|Plane|Move)|litTiles)$/.test(type))) b = go && !(type === 'color' && !by('Terminer')) ? go : S();
    if (!b) { const f = q('input').filter(x => x.offsetHeight); if (f.length) f.forEach(x => { x.value = String(1 + Math.floor(Math.random() * 60)); x.dispatchEvent(new Event('input')); }); const big = q('button.btn.big').filter(vis); b = mode !== 'S' && big.length && Math.random() < (go ? 0.8 : 0.25) ? pick(big) : go || pick(l); }
    b.click(); const m = q('.msg').find(x => x.textContent.trim()); return `${q('button').filter(vis).length}${m ? (m.classList.contains('ok') ? 'ok' : 'ko') : ''}${q('svg').length ? 'd' : ''}`;
  };
  Object.assign(CONFIG.AIRE_GAMES, { FILL_MS: 120 }); Object.assign(CONFIG.DIV_GAMES, { FLASH_MS: 60 });
}
// Victoire plus facile (mode P)
const EASY = { PYTH_GAMES: { STREAK: 1, SORT_MIN: 1 }, TRIG_GAMES: { STREAK: 1 }, PUIS_GAMES: { STREAK: 1, TRUE_MIN: 1 }, THAL_GAMES: { STREAK: 1, PAR_MIN: 1 }, FONC_GAMES: { IA_MIN: 1, LINE_MIN: 1 }, PROP_GAMES: { PASS: 1 }, FRAC_GAMES: { MIRROR_STREAK: 2, BLADE_STREAK: 1 } };

module.exports = (id, manip) => manip.map((m, i) => async ({ p, look, bad }) => {
  const type = m.type, screen = 'manip' + type[0].toUpperCase() + type.slice(1); if (!await p.evaluate(() => !!window.__step)) await p.evaluate(install);
  let wins = 0;
  for (const [mode, grade, max] of [['R', 3, 60], ['S', 3, 400], ['S', 4, 400], ['P', 2, 80], ['R', 4, 60]]) {
    const old = await p.evaluate(([s, id, i, g, easy]) => { const old = {}; for (const k in easy) { old[k] = { ...CONFIG[k] }; Object.assign(CONFIG[k], easy[k]); } state.settings.grade = g; state.chapters[id].manip = {}; UI.go(s, id, i); return old; }, [screen, id, i, grade, mode === 'P' ? EASY : {}]);
    await look(`${type}-debut`); let s = '';
    for (let n = 0; n < max; n++) { s = await p.evaluate(([t, m, n]) => window.__step(t, m, n), [type, mode, n]); if (s === 'fin') { await look(`${type}-fin`); if (mode === 'S') wins++; break; } if (!s) { bad.push(`${type} : plus aucun bouton`); break; } await look(`${type}-${s}`); }
    if (mode === 'S' && s !== 'fin' && await p.evaluate(t => window.__solves(t), type)) bad.push(`${type} : pas gagné en ${max} gestes`);
    if (s === 'fin' && !await p.evaluate(([id, i]) => !!state.chapters[id].manip['m' + i], [id, i])) bad.push(`${type} : victoire non enregistrée`);
    await p.evaluate(o => { for (const k in o) Object.assign(CONFIG[k], o[k]); }, old);
  }
});
