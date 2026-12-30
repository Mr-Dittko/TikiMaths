/* ===== 8 · UI JEU « LE JARDIN DE TIKI » (aires, 6e) : toucher les carreaux pour obtenir une aire et un périmètre donnés. Toute forme exacte est acceptée. Manches et vérifications dans 2-aire-games.js. ===== */
UI.screens.manipAireGarden = function (id, idx) {
  const h = UI.h, G = AireGames, C = CONFIG.AIRE_GAMES, game = UI.fracGame(id, idx), T = s => AireKit.tie(s), R = G.rounds();
  let won = 0, on = new Set(), tries = 0, end = null;
  const cells = () => [...on].map(k => k.split(',').map(Number)), start = () => { on = new Set(); tries = 0; end = null; draw(); };
  const touch = k => { if (end && end.shown) on = new Set(); if (on.has(k)) on.delete(k); else on.add(k); end = null; draw(); };   // après une solution affichée, on repart d'un plateau vide
  const check = () => { end = G.check(R[won], cells()); if (end.ok) won++; else tries++; draw(); };
  const show = () => { on = new Set(G.solve(R[won]).map(c => c.join())); end = { shown: true, why: 'Voici un jardin qui convient. Il y en a d’autres : efface tout, puis trouve le tien.' }; draw(); };
  const draw = () => {
    const ok = end && end.ok, t = R[ok ? won - 1 : won], side = (x, y) => ['t', 'r', 'b', 'l'].filter((_, i) => { const [a, b] = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]; return !on.has(`${x + a},${y + b}`); }).map(s => ' gd-' + s).join('');
    const tile = (x, y) => { const k = `${x},${y}`, o = on.has(k), at = { class: o ? 'on' + side(x, y) : '', 'aria-label': `Rangée ${y + 1}, carreau ${x + 1}${o ? ', choisi' : ''}` }; return ok ? h('span', { class: at.class }) : h('button', { ...at, 'aria-pressed': String(o), onclick: () => touch(k) }); };
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Jardins réussis : ${won} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(`Dessine un jardin d’un seul morceau.<br>Aire : <strong>${t.a} m²</strong><br>Périmètre : <strong>${t.p} m</strong>`) }),
      h('div', { class: 'garden', role: 'group', 'aria-label': `Quadrillage de ${C.ROWS} rangées de ${C.COLS} carreaux`, style: { gridTemplateColumns: `repeat(${C.COLS}, 46px)` } }, Array.from({ length: C.ROWS * C.COLS }, (_, i) => tile(i % C.COLS, Math.floor(i / C.COLS)))),
      end ? h('p', { class: 'msg ' + (ok ? 'ok' : end.shown ? '' : 'ko'), role: 'status', text: T((ok ? '✅ ' : end.shown ? '' : '❌ ') + end.why) }) : h('p', { text: T('Un carreau a 1 m de côté.') }),
      ok ? h('button', { class: 'btn big', text: won >= R.length ? 'Terminer' : 'Jardin suivant', onclick: () => (won >= R.length ? game.win('Tu sais distinguer l’aire et le périmètre !') : start()) })
        : h('div', { class: 'plbtns gdbtns' }, h('button', { class: 'btn alt', text: 'Effacer', disabled: !on.size, onclick: () => { on = new Set(); end = null; draw(); } }), h('button', { class: 'btn big', text: 'Valider', disabled: !on.size || !!end, onclick: check })),
      !ok && tries >= C.TRIES && !(end && end.shown) ? h('button', { class: 'btn alt', text: 'Voir un jardin possible', onclick: show }) : null));
  };
  start();
};
