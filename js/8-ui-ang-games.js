/* ===== 8 · UI JEU « OUVRE L'ANGLE » (6e) : ouvrir l'angle sans rapporteur ; après « Vérifier », le rapporteur montre l'écart. Règles : 2-ang-games.js ===== */
UI.screens.manipAngOpen = function (id, idx) {
  const h = UI.h, G = OpenGames, C = CONFIG.ANG_GAMES, game = UI.fracGame(id, idx), T = s => AngKit.tie(s), R = G.rounds();
  let won = 0, v = R[0].from, end = null, bad = 0, help = false;
  const move = d => { v = G.move(v, d); end = null; draw(); };
  const send = () => { end = G.check(R[won], v); if (!end.ok) bad++; draw(); };
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais estimer un angle sans rapporteur\u00a0!'); won++; v = R[won].from; end = null; bad = 0; help = false; draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok, b = (text, d) => h('button', { class: 'btn alt', text, onclick: () => move(d) });
    const fig = AngKit.prot(v, t.side, null, { plain: !end, ...(end && v !== t.goal ? { ghost: t.goal } : {}), alt: end ? `Le rapporteur montre ${v} degrés. En pointillés : ${t.goal} degrés.` : 'Un angle à ouvrir ou à fermer.' });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(`Ouvre un angle de <strong>${t.goal}°</strong>, sans rapporteur.`) }),
      UI.figure(fig),
      done ? null : h('div', { class: 'angbtns' }, b('Fermer un peu', -C.SMALL), b('Ouvrir un peu', C.SMALL), b('Fermer beaucoup', -C.BIG), b('Ouvrir beaucoup', C.BIG)),
      end ? h('p', { class: 'msg ' + (done ? 'ok' : 'ko'), role: 'status', text: T((done ? '✅ ' : '❌ ') + end.why) }) : null,
      help && !done ? h('p', { text: T(G.help(t)) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : h('button', { class: 'btn big', text: 'Vérifier', disabled: !!end, onclick: send }),
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; draw(); } }) : null));
  };
  draw();
};

/* ===== 8 · UI JEU « TROIS BAGUETTES » (5e) : toucher trois baguettes ; les arcs se coupent, ou non. Règles : 2-ang-games.js ===== */
UI.screens.manipAngSticks = function (id, idx) {
  const h = UI.h, G = StickGames, C = CONFIG.ANG_GAMES, game = UI.fracGame(id, idx), T = s => AngKit.tie(s), R = G.rounds();
  let won = 0, on = [], end = null, bad = 0, help = false;
  const tap = v => { if (end) { end = null; on = []; } on = on.includes(v) ? on.filter(x => x !== v) : on.length < 3 ? [...on, v] : on; draw(); };
  const send = () => { end = G.check(R[won], on); if (!end.ok) bad++; draw(); };
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais reconnaître un triangle constructible\u00a0!'); won++; on = []; end = null; bad = 0; help = false; draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok, max = Math.max(...t.list);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(t.goal === 'yes' ? 'Choisis trois baguettes qui <strong>forment</strong> un triangle.' : 'Choisis trois baguettes qui <strong>ne forment pas</strong> de triangle.') }),
      done ? null : h('div', { class: 'rods' }, t.list.map(v => h('button', { class: 'rod' + (on.includes(v) ? ' on' : ''), 'aria-pressed': String(on.includes(v)), 'aria-label': `Baguette de ${v} centimètres`, onclick: () => tap(v) }, h('span', { text: `${v}\u00a0cm` }), h('i', { style: { width: `${Math.round(100 * v / max)}%` } })))),
      end ? UI.figure(AngKit.sticks(...G.sort(on), { bh: 84, names: [] })) : null,
      end ? h('p', { class: 'msg ' + (done ? 'ok' : 'ko'), role: 'status', text: T((done ? '✅ ' : '❌ ') + end.why + (done ? '' : ' Essaie d’autres baguettes.')) }) : null,
      help && !done ? h('p', { text: T(G.help(t)) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : end ? null : h('button', { class: 'btn big', text: 'Vérifier', disabled: on.length < 3, onclick: send }),
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; draw(); } }) : null));
  };
  draw();
};

/* ===== 8 · UI JEU « LE QUATRIÈME SOMMET » (5e) : toucher un point du quadrillage ; la figure et ses diagonales apparaissent. Règles : 2-ang-games.js ===== */
UI.screens.manipAngCorner = function (id, idx) {
  const h = UI.h, G = CornerGames, C = CONFIG.ANG_GAMES, game = UI.fracGame(id, idx), T = s => AngKit.tie(s), R = G.rounds(), all = G.spots(), W = C.GRID_W, H = C.GRID_H;
  let won = 0, on = null, end = null, bad = 0, help = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais terminer un parallélogramme\u00a0!'); won++; on = end = null; bad = 0; help = false; draw(); };
  const tap = p => { if (end && end.ok) return; on = p; end = G.check(R[won], p); if (!end.ok) bad++; draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok, xy = ([x, y]) => `${x * 10 + 5} ${(H - 1 - y) * 10 + 5}`, line = (l, z) => 'M' + l.map(xy).join('L') + (z ? 'z' : ''), s = end && end.s, eq = (a, b) => a[0] === b[0] && a[1] === b[1];
    const back = Array.from({ length: W }, (_, i) => `M${i * 10 + 5} 5V${H * 10 - 5}`).join('') + Array.from({ length: H }, (_, i) => `M5 ${i * 10 + 5}H${W * 10 - 5}`).join('');
    const svg = h('div', { class: 'gridsvg', 'aria-hidden': 'true', html: `<svg viewBox="0 0 ${W * 10} ${H * 10}"><path class="g0" d="${back}"/>${s ? `<path class="g1" d="${line(s.order, true)}"/><path class="g2" d="${line([s.order[0], s.order[2]])}${line([s.order[1], s.order[3]])}"/>` : ''}</svg>` });
    const cells = Array.from({ length: H }, (_, r) => H - 1 - r).flatMap(y => all.filter(p => p[1] === y)).map(p => { const old = t.P.some(q => eq(p, q)), mine = on && eq(p, on); return h('button', { class: 'dot' + (old ? ' old' : mine ? (done ? ' good' : ' bad') : ''), disabled: old || !!done, 'aria-label': `Point colonne ${p[0] + 1}, ligne ${p[1] + 1}${old ? ', déjà placé' : ''}`, onclick: () => tap(p) }); });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(`Touche le quatrième sommet pour former <strong>${G.NAME[t.goal]}</strong>.`) }),
      h('div', { class: 'gridgame', style: { gridTemplateColumns: `repeat(${W}, 1fr)` } }, svg, ...cells),
      end ? h('p', { class: 'msg ' + (done ? 'ok' : 'ko'), role: 'status', text: T((done ? '✅ ' : '❌ ') + end.why) }) : null,
      help && !done ? h('p', { text: T(G.help[t.goal]) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : null,
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; draw(); } }) : null));
  };
  draw();
};

/* ===== 8 · UI JEU « ÉGAUX OU PAS ? » (4e) : choisir le cas d'égalité. Règles : 2-ang-games.js ===== */
UI.screens.manipAngTwins = function (id, idx) {
  const h = UI.h, G = TwinGames, game = UI.fracGame(id, idx), T = s => AngKit.tie(s), R = G.rounds();
  let won = 0, end = null, wrong = [];
  const next = () => { if (won + 1 >= R.length) return game.win('Tu connais les cas d’égalité\u00a0!'); won++; end = null; wrong = []; draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok, c = done && G.counter(t);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      c ? null : h('p', { class: 'prompt', text: 'Quel codage prouve que ces triangles sont égaux\u00a0?' }),
      UI.figure(c ? c.fig : t.fig),
      done ? null : h('div', { class: 'choices long' }, G.CASES.map(k => h('button', { class: 'choice' + (wrong.includes(k) ? ' wrong' : ''), disabled: wrong.includes(k), text: G.label(k), onclick: () => { end = G.check(t, k); if (!end.ok) wrong.push(k); draw(); } }))),
      end ? h('p', { class: 'msg ' + (done ? 'ok' : 'ko'), role: 'status', text: T((done ? '✅ ' : '❌ ') + end.why) }) : null,
      c ? h('p', { text: T(c.text) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : null));
  };
  draw();
};

/* ===== 8 · UI JEU « TROUVE LE SEMBLABLE » (3e) : toucher les deux triangles semblables. Règles : 2-ang-games.js ===== */
UI.screens.manipAngAlike = function (id, idx) {
  const h = UI.h, G = TwinShape, C = CONFIG.ANG_GAMES, game = UI.fracGame(id, idx), T = s => AngKit.tie(s), R = G.rounds();
  let won = 0, on = [], end = null, bad = 0, help = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais reconnaître des triangles semblables\u00a0!'); won++; on = []; end = null; bad = 0; help = false; draw(); };
  const tap = i => { if (end && end.ok) return; if (end) { end = null; on = []; } on = on.includes(i) ? on.filter(x => x !== i) : [...on, i]; if (on.length === 2) { end = G.check(R[won], ...[...on].sort()); if (!end.ok) bad++; } draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', text: 'Touche les deux triangles semblables. Leur taille ne compte pas.' }),
      h('div', { class: 'alike' }, t.map((x, i) => h('button', { class: 'choice' + (on.includes(i) ? (end ? (done ? ' correct' : ' wrong') : ' sel') : ''), disabled: !!done, 'aria-pressed': String(on.includes(i)), 'aria-label': `Triangle ${i + 1} : ${x.know[0]} degrés et ${x.know[1]} degrés`, onclick: () => tap(i) }, h('span', { 'aria-hidden': 'true', html: `<svg viewBox="0 0 100 70"><path d="${x.d}"/></svg><b>${i + 1}</b>` }), h('span', { text: `${x.know[0]}° et ${x.know[1]}°` })))),
      end ? h('p', { class: 'msg ' + (done ? 'ok' : 'ko'), role: 'status', text: T((done ? '✅ ' : '❌ ') + end.why) }) : null,
      help && !done ? h('p', { text: T(G.help) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : null,
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; draw(); } }) : null));
  };
  draw();
};
