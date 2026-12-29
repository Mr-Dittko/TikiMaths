/* ===== 8 · UI JEU « TRIO THALÈS » : on touche une longueur puis une case du tableau, ensuite la bonne égalité de fractions. Données : 2-thal-games.js ===== */
UI.screens.manipThalTrio = function (id, idx) {
  const h = UI.h, G = ThalGames, game = UI.fracGame(id, idx), N = CONFIG.THAL_GAMES.STREAK;
  let streak = 0, t = G.round(), cells, held, stage, pick, msg;
  const reset = () => { cells = [-1, -1, -1, -1]; held = -1; stage = 'tab'; pick = -1; msg = null; };
  const next = () => { if (streak >= N) return game.win('Figure, tableau et fractions : tu sais tout relier !'); t = G.round(t); reset(); draw(); };
  const tap = k => {   // case du tableau : pose l'étiquette choisie, ou reprend celle qui y est
    if (stage !== 'tab') return;
    if (held >= 0) { cells = cells.map(x => (x === held ? -1 : x)); cells[k] = held; held = -1; msg = null; } else if (cells[k] >= 0) { held = cells[k]; cells[k] = -1; } else msg = ['ko', 'Touche d’abord une longueur, puis une case.'];
    draw();
  };
  const valid = () => { const e = G.check(t, cells); if (e) { streak = 0; msg = ['ko', '❌ ' + e]; } else { stage = 'eq'; msg = ['ok', '✅ Tableau juste !']; } draw(); };
  const choose = i => { if (pick >= 0) return; pick = i; const ok = t.opts[i].k === 'ok'; streak = ok ? streak + 1 : 0; msg = [ok ? 'ok' : 'ko', (ok ? '✅ ' : '❌ ') + G.why(t, t.opts[i].k)]; draw(); };
  const draw = () => {
    const cell = k => h('button', { class: 'choice thcell' + (cells[k] < 0 ? ' empty' : ''), 'aria-label': `Ligne ${k < 2 ? 1 : 2}, colonne ${k % 2 + 1} : ${cells[k] < 0 ? 'vide' : t.tiles[cells[k]].t}`, disabled: stage !== 'tab', text: cells[k] < 0 ? '…' : t.tiles[cells[k]].t, onclick: () => tap(k) });
    const free = t.tiles.map((x, i) => [x, i]).filter(([, i]) => !cells.includes(i)), [S, A, B, C, D] = t.n;
    UI.refresh(h('div', { class: 'lp thgame' }, game.head(),
      h('p', { class: 'count', text: `Réussites de suite : ${streak} / ${N}` }),
      h('p', { class: 'prompt', text: stage === 'tab' ? 'Les points sont alignés et les droites sont parallèles. Range les longueurs dans le tableau.' : 'Quelle égalité correspond à ce tableau ?' }), UI.figure(t.fig),
      h('div', { class: 'thgrid', role: 'group', 'aria-label': 'Tableau de Thalès' }, h('b', { text: S + A + B }), cell(0), cell(1), h('b', { text: S + C + D }), cell(2), cell(3)),
      stage === 'tab' ? h('div', { class: 'thtiles', role: 'group', 'aria-label': 'Longueurs à ranger' }, free.map(([x, i]) => h('button', { class: 'choice' + (held === i ? ' selected' : ''), 'aria-pressed': String(held === i), text: x.t, onclick: () => { held = held === i ? -1 : i; msg = null; draw(); } })))
        : h('div', { class: 'thopts', role: 'group', 'aria-label': 'Égalités de fractions' }, t.opts.map((o, i) => (pick >= 0 && i !== pick && o.k !== 'ok') ? null : h('button', { class: 'choice' + (pick < 0 ? '' : o.k === 'ok' ? ' correct' : i === pick ? ' wrong' : ''), disabled: pick >= 0, text: o.t, onclick: () => choose(i) })).filter(Boolean)),
      msg ? h('p', { class: 'msg ' + msg[0], role: 'status', text: msg[1] }) : null,
      stage === 'tab' && !free.length ? h('button', { class: 'btn big', text: 'Valider', onclick: valid }) : null,
      pick >= 0 ? h('button', { class: 'btn big', text: streak >= N ? 'Terminer' : 'Figure suivante', onclick: next }) : null));
  };
  reset(); draw();
};

// ---------- « Parallèles ou piège ? » : dix cartes, trois réponses (UI.pythCards) ----------
UI.screens.manipThalPar = function (id, idx) {
  UI.pythCards(id, idx, { make: () => ThalPar.deck().map(c => ({ ...c, t: c.text })), why: c => ThalPar.why(c), label: 'Parallèles ou piège', count: 'Réussites', min: CONFIG.THAL_GAMES.PAR_MIN,
    K: [['P', 'Parallèles'], ['N', 'Pas parallèles'], ['I', 'On ne peut pas conclure']],
    win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Les longueurs partent-elles toutes du sommet commun ? Les produits en croix sont-ils égaux ?' });
};
