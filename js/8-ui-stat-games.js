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

// « Trouve le milieu » : ranger les cartes, toucher celle du milieu (ou les deux), puis choisir la médiane quand le nombre de cartes est pair
UI.screens.manipStatMid = function (id, idx) {
  const h = UI.h, G = StatGames, C = CONFIG.STAT_GAMES, game = UI.fracGame(id, idx), T = s => StatKit.tie(s);
  let won = 0, t = G.mid(0), out = [], pick = [], msg = '', end = null;   // out : cartes déjà rangées (leur place de départ) ; pick : cartes du milieu touchées
  const start = r => { t = r; out = []; pick = []; msg = ''; end = null; draw(); };
  const finish = ok => { if (ok) won++; end = { ok }; msg = ''; draw(); };
  const sortTap = i => { const left = t.cards.filter((_, k) => !out.includes(k)); if (t.cards[i] === Math.min(...left)) { out.push(i); msg = ''; } else msg = 'Il reste une carte plus petite.'; draw(); };
  const midTap = i => {
    if (pick.includes(i)) pick = pick.filter(x => x !== i); else pick.push(i);
    const c = G.center(t); if (pick.length < c.length) return draw();
    if (!c.every(x => pick.includes(x))) return finish(false);
    if (t.odd) return finish(true); draw();
  };
  const draw = () => {
    const sorting = out.length < t.n, both = !t.odd && pick.length === 2 && !end, c = G.center(t);
    const ask = end ? 'La série est rangée.' : sorting ? 'Range les cartes : touche la plus petite, puis la suivante.' : both ? 'Quelle est la médiane ?' : t.odd ? 'Touche la carte du milieu.' : 'Le nombre de cartes est pair : touche les deux cartes du milieu.';
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manches réussies : ${won} / ${C.ROUNDS}` }), h('p', { class: 'prompt', text: ask }),
      sorting ? h('div', { class: 'mcards', role: 'group', 'aria-label': 'Cartes à ranger' }, t.cards.map((v, i) => (out.includes(i) ? h('span', { class: 'gone', 'aria-hidden': 'true' }) : h('button', { text: String(v), onclick: () => sortTap(i) })))) : null,
      h('div', { class: 'mcards', role: 'group', 'aria-label': 'Cartes rangées' }, t.a.map((v, i) => { const on = end ? c.includes(i) : pick.includes(i);
        return i >= out.length ? h('span', { class: 'gone', 'aria-hidden': 'true' }) : sorting || both || end ? h('span', { class: on ? 'on' : '', text: String(v) }) : h('button', { class: on ? 'on' : '', 'aria-pressed': String(on), text: String(v), onclick: () => midTap(i) }); })),
      both ? h('div', { class: 'choices short', role: 'group' }, t.opts.map(v => h('button', { class: 'choice', text: StatKit._v(v), onclick: () => finish(v === t.m) }))) : null,
      msg ? h('p', { class: 'msg ko', role: 'status', text: msg }) : null,
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: (end.ok ? '✅ ' : '❌ Pas encore. ') + T(G.whyMid(t)) }) : null,
      end ? h('button', { class: 'btn big', text: !end.ok ? 'Nouvel essai' : won >= C.ROUNDS ? 'Terminer' : 'Manche suivante', onclick: () => (won >= C.ROUNDS ? game.win('Tu sais trouver une médiane : on range, puis on cherche le milieu !') : start(G.mid(won, t))) }) : null));
  };
  draw();
};

// « Quelle série ? » : toucher la série qui a la moyenne et l'étendue annoncées ; une erreur montre les calculs de la série touchée
UI.screens.manipStatWhich = function (id, idx) {
  const h = UI.h, G = StatGames, C = CONFIG.STAT_GAMES, game = UI.fracGame(id, idx), T = s => StatKit.tie(s), say = (cls, head, l) => h('p', { class: 'msg ' + cls, role: 'status' }, head, G.about(l).t.map(x => [h('br'), T(x)]));
  let won = 0, t = G.which(0), pick = null;
  const draw = () => {
    const ok = pick === t.right, done = pick !== null;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manches réussies : ${won} / ${C.ROUNDS}` }), h('p', { class: 'prompt', text: T(`Une série a pour moyenne ${t.m} et pour étendue ${t.e}. Touche-la.`) }),
      h('div', { class: 'choices', role: 'group' }, t.L.map((l, i) => h('button', { class: 'choice' + (done && i === t.right ? ' ok' : done && i === pick ? ' ko' : ''), disabled: done, text: T(l.join(' ; ')), onclick: () => { pick = i; if (i === t.right) won++; draw(); } }))),
      done ? say(ok ? 'ok' : 'ko', ok ? '✅ C’est la bonne série.' : '❌ La série touchée ne convient pas.', t.L[pick]) : null,
      done && !ok ? say('ok', 'La bonne série :', t.L[t.right]) : null,
      done ? h('button', { class: 'btn big', text: !ok ? 'Nouvel essai' : won >= C.ROUNDS ? 'Terminer' : 'Manche suivante', onclick: () => { if (won >= C.ROUNDS) return game.win('Tu sais décrire une série avec sa moyenne et son étendue !'); t = G.which(won); pick = null; draw(); } }) : null));
  };
  draw();
};
