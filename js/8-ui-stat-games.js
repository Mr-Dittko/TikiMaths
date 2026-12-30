/* ===== 8 · UI JEU « ÉGALISE LES BARRES » (statistiques) : toucher une barre pour prendre un cube, une autre pour le poser. Manches dans 2-stat-games.js. ===== */
UI.screens.manipStatLevel = function (id, idx) {
  const h = UI.h, G = StatGames, C = CONFIG.STAT_GAMES, game = UI.fracGame(id, idx), T = s => StatKit.tie(s);
  let won = 0, t = G.round(0), b = t.bars, from = null, end = null, moves = 0;
  const start = r => { t = r; b = r.bars; from = null; end = null; moves = 0; draw(); };
  const touch = i => { if (from === null) { if (b[i]) from = i; } else { const c = G.move(b, from, i); if (c !== b) moves++; b = c; from = null; if (G.level(b)) { won++; end = { ok: true }; } } draw(); };
  const draw = () => {
    const cube = Math.min(C.CUBE, Math.floor(C.BOX / Math.max(...t.bars, ...b))), play = !end && !t.guess, shown = end && t.guess ? b.map(() => t.m) : b;
    const bar = (v, i) => { const cubes = Array.from({ length: v }, (_, k) => h('i', { class: 'cube' + (from === i && k === v - 1 ? ' up' : ''), style: { height: cube + 'px' } })), a = { class: 'lvbar' + (from === i ? ' on' : ''), 'aria-label': `Barre ${i + 1} : ${v} cube${v > 1 ? 's' : ''}` }, kids = [h('span', { class: 'lvcol' }, cubes), h('b', { text: String(v) })];
      return play ? h('button', { ...a, 'aria-pressed': String(from === i), onclick: () => touch(i) }, kids) : h('div', { ...a, role: 'img' }, kids); };
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manches réussies : ${won} / ${C.ROUNDS}` }),
      h('p', { class: 'prompt', text: end ? 'Toutes les barres ont la même hauteur.' : t.guess ? 'Sans déplacer de cube : quelle sera la hauteur commune ?' : from === null ? 'Touche une barre pour prendre un cube.' : 'Touche la barre où poser le cube.' }),
      h('div', { class: 'lvbox', role: 'group', 'aria-label': 'Barres de cubes' }, shown.map(bar)),
      play ? h('button', { class: 'btn alt', text: '↺ Recommencer la manche', disabled: !moves && from === null, onclick: () => { b = t.bars; from = null; moves = 0; draw(); } }) : null,
      t.guess && !end ? h('div', { class: 'choices short', role: 'group' }, t.opts.map(v => h('button', { class: 'choice', text: String(v), onclick: () => { end = { ok: v === t.m, v }; if (end.ok) won++; draw(); } }))) : null,
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: (end.ok ? '✅ ' : `❌ Ta réponse : ${end.v}. `) + T(G.why(t)) }) : null,
      end ? h('button', { class: 'btn big', text: !end.ok ? 'Nouvel essai' : won >= C.ROUNDS ? 'Terminer' : 'Manche suivante', onclick: () => (won >= C.ROUNDS ? game.win('Tu sais trouver une moyenne : on additionne, puis on partage !') : start(G.round(won, t))) }) : null));
  };
  draw();
};
