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
