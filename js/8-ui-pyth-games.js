/* ===== 8 · UI JEUX PYTHAGORE : « Touche l’hypoténuse ! » et « Théorème ou Réciproque ? » : le doigt choisit un côté du triangle. Triangles dans 2-pyth-games.js. ===== */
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

// ---------- Théorème ou Réciproque ? : dix cartes à trier avec deux boutons ----------
UI.screens.manipPythSort = function (id, idx) {
  const h = UI.h, G = PythGames, game = UI.fracGame(id, idx), MIN = CONFIG.PYTH_GAMES.SORT_MIN, K = [['T', 'Théorème', 'je calcule une longueur'], ['R', 'Réciproque', 'je teste l’angle droit']];
  let deck = G.deck(), i = 0, good = 0, pick = null;
  const start = () => { deck = G.deck(); i = 0; good = 0; pick = null; draw(); };
  const next = () => { i++; pick = null; draw(); };
  const draw = () => {
    if (i >= deck.length) {
      if (good >= MIN) return game.win(`${good} cartes bien triées sur ${deck.length} !`);
      return UI.refresh(h('div', { class: 'lp' }, game.head(), h('p', { class: 'prompt', text: `Tu as bien trié ${good} cartes sur ${deck.length}. Il en faut ${MIN}.` }),
        h('p', { text: 'Regarde ce que tu connais : un angle droit et deux longueurs, ou trois longueurs ?' }), h('button', { class: 'btn big', text: 'Recommencer', onclick: start })));
    }
    const c = deck[i], ok = pick === c.k;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Carte ${i + 1} / ${deck.length} · Bien triées : ${good}` }),
      h('div', { class: 'pycard' }, h('p', { class: 'prompt', text: c.t }), c.fig ? UI.figure(c.fig) : null),
      h('div', { class: 'pysort', role: 'group', 'aria-label': 'Théorème ou réciproque' }, K.map(([k, name, sub]) => h('button', { class: 'choice' + (pick ? (k === c.k ? ' correct' : k === pick ? ' wrong' : '') : ''), disabled: !!pick, onclick: () => { pick = k; if (k === c.k) good++; draw(); } }, h('strong', { text: name }), h('small', { text: sub })))),
      pick ? h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: (ok ? '✅ ' : '❌ ') + G.sortWhy(c) }) : null,
      pick ? h('button', { class: 'btn big', text: i === deck.length - 1 ? 'Voir le résultat' : 'Carte suivante', onclick: next }) : null));
  };
  draw();
};
