/* ===== 8 · UI JEU « TOUCHE L’HYPOTÉNUSE » : le doigt choisit un côté du triangle. Triangles dans 2-pyth-games.js. ===== */
UI.screens.manipPythHyp = function (id, idx) {
  const h = UI.h, G = PythGames, game = UI.fracGame(id, idx), N = CONFIG.PYTH_GAMES.STREAK, V = PythKit.VIEW;
  let streak = 0, t = G.tri(), pick = -1, msg = '';
  const next = () => { if (streak >= N) return game.win('Tu repères l’hypoténuse dans toutes les positions !'); t = G.tri(t); pick = -1; msg = ''; draw(); };
  const choose = i => {
    if (pick >= 0) return;
    if (i < 0) { msg = 'Touche le milieu d’un côté.'; return draw(); }
    pick = i; streak = i ? 0 : streak + 1; msg = (i ? '❌ ' : '✅ ') + G.why(t, i); draw();
  };
  const draw = () => {
    const over = pick >= 0, box = h('div', { class: 'pygame' + (over ? ' over' : ''), html: UI.methodBarHtml(PythKit.triFig({ ...t, pick: over ? pick : undefined, arrow: over && pick > 0 })), onclick: e => {
      const svg = box.querySelector('svg'), r = svg.getBoundingClientRect(), k = Math.min(r.width / V.W, r.height / V.H);   // le dessin est centré dans son cadre
      choose(G.touch(t, (e.clientX - r.left - (r.width - k * V.W) / 2) / k, (e.clientY - r.top - (r.height - k * V.H) / 2) / k)); } });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Réussites de suite : ${streak} / ${N}` }),
      h('p', { class: 'prompt', text: 'Touche l’hypoténuse de ce triangle rectangle.' }), box,
      over ? null : h('div', { class: 'sr', role: 'group', 'aria-label': 'Côtés du triangle' }, [1, 0, 2].map(i => h('button', { 'aria-label': `Côté ${G.name(t, i)}`, text: G.name(t, i), onclick: () => choose(i) }))),   // lecteur d'écran et clavier
      msg ? h('p', { class: 'msg ' + (pick === 0 ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over ? h('button', { class: 'btn big', text: streak >= N ? 'Terminer' : 'Triangle suivant', onclick: next }) : null));
  };
  draw();
};
