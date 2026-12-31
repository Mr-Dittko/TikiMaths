/* ===== 8 · UI JEU « LE MIROIR » (6e) : toucher le symétrique de chaque sommet pour finir la figure. Règles et figures : 2-sym-games.js ===== */
UI.screens.manipSymMirror = function (id, idx) {
  const h = UI.h, G = MirrorGames, C = CONFIG.SYM_GAMES, N = C.SIZE, game = UI.fracGame(id, idx), T = s => SymKit.tie(s), R = G.rounds(), all = G.spots();
  let won = 0, n = 0, on = null, msg = '', bad = 0, help = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais compléter une figure par symétrie\u00a0!'); won++; n = bad = 0; on = null; msg = ''; help = false; draw(); };
  const tap = p => { const t = R[won]; if (n >= t.todo.length) return; const r = G.check(t, t.todo[n], p); if (r.ok) { n++; on = null; msg = ''; bad = 0; help = false; } else { on = p; msg = r.why; bad++; } draw(); };
  const draw = () => {
    const t = R[won], a = t.axis, done = n >= t.todo.length, now = done ? null : t.todo[n], eq = (p, q) => !!p && !!q && p[0] === q[0] && p[1] === q[1], M = p => SymKit.flip(a, p), rd = v => Math.round(v * 100) / 100;
    const xy = ([x, y]) => `${rd(x * 10 + 5)} ${rd((N - 1 - y) * 10 + 5)}`, line = (l, z) => 'M' + l.map(xy).join('L') + (z ? 'z' : ''), placed = p => !SymKit.side(a, p) || t.todo.slice(0, n).some(q => eq(p, q));
    const back = Array.from({ length: N }, (_, i) => `M${i * 10 + 5} 5V${N * 10 - 5}M5 ${i * 10 + 5}H${N * 10 - 5}`).join(''), axis = a.k === 'v' ? [[a.c, -0.4], [a.c, N - 0.6]] : a.k === 'd' ? [[-0.4, -0.4], [N - 0.6, N - 0.6]] : [[-0.4, N - 0.6], [N - 0.6, -0.4]];
    const part = t.half.slice(1).map((p, i) => [t.half[i], p]).filter(([p, q]) => placed(p) && placed(q)).map(l => line(l.map(M))).join(''), way = now ? (a.k === 'v' ? [now, M(now)] : [now, G.turn(a, now), M(now)]) : [];
    const svg = h('div', { class: 'gridsvg mirror', 'aria-hidden': 'true', html: `<svg viewBox="0 0 ${N * 10} ${N * 10}"><path class="g0" d="${back}"/>${done ? `<path class="gfull" d="${line([...t.half, ...t.half.slice().reverse().map(M)], true)}"/>${t.plus.length ? `<path class="gmore" d="${t.plus.flatMap(l => [line(l), line(l.map(M))]).join('')}"/>` : ''}` : `<path class="g1" d="${line(t.half)}"/>${part ? `<path class="g3" d="${part}"/>` : ''}`}${done ? '' : `<path class="gaxis" d="${line(axis)}"/>`}${help && now ? `<path class="g2" d="${line(way)}"/>` : ''}</svg>` });
    const cells = Array.from({ length: N }, (_, r) => N - 1 - r).flatMap(y => all.filter(p => p[1] === y)).map(p => {
      const cur = eq(p, now), old = !done && t.half.some(q => eq(p, q)), put = !done && t.todo.slice(0, n).some(q => eq(p, M(q))), wrong = eq(p, on);
      return h('button', { class: 'dot' + (cur ? ' now' : old ? ' old' : put ? ' good' : wrong ? ' bad' : done ? ' off' : ''), disabled: done, 'aria-label': `Point colonne ${p[0] + 1}, ligne ${p[1] + 1}${cur ? ', point orange' : old ? ', figure de départ' : put ? ', déjà placé' : ''}`, onclick: () => tap(p) });
    });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(done ? `C’est <strong>${t.name}</strong>\u00a0!` : 'Touche le symétrique du <strong>point orange</strong> par rapport à la droite rouge.') }),
      h('div', { class: 'gridgame', style: { gridTemplateColumns: `repeat(${N}, 1fr)` } }, svg, ...cells),
      msg ? h('p', { class: 'msg ko', role: 'status', text: T('❌ ' + msg) }) : null,
      done ? h('p', { class: 'msg ok', role: 'status', text: '✅ Figure terminée. Les deux moitiés se superposent.' }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : null,
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; draw(); } }) : null));
  };
  draw();
};

/* « Trouve le centre » (5e) : toucher le centre du demi-tour. Une erreur montre la figure obtenue autour du point touché. Règles et figures : CenterGames, 2-sym-games.js */
UI.screens.manipSymCenter = function (id, idx) {
  const h = UI.h, G = CenterGames, C = CONFIG.SYM_CENTER, N = C.SIZE, game = UI.fracGame(id, idx), T = s => SymKit.tie(s), R = G.rounds(), all = G.spots(), eq = (p, q) => !!p && !!q && p[0] === q[0] && p[1] === q[1];
  let won = 0, on = null, msg = '', bad = 0, help = false, done = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais trouver le centre d’un demi-tour\u00a0!'); won++; bad = 0; on = null; msg = ''; help = done = false; draw(); };
  const tap = p => { if (done) return; const r = G.check(R[won], p); on = p; msg = r.why; if (r.ok) { done = true; help = false; } else bad++; draw(); };
  const draw = () => {
    const t = R[won], rd = v => Math.round(v * 100) / 100, at = ([x, y]) => [rd(x * 10 + 5), rd((N - 1 - y) * 10 + 5)], line = (l, z) => 'M' + l.map(p => at(p).join(' ')).join('L') + (z ? 'z' : ''), O = on || t.O, [cx, cy] = at(O);
    const back = Array.from({ length: N }, (_, i) => `M${i * 10 + 5} 5V${N * 10 - 5}M5 ${i * 10 + 5}H${N * 10 - 5}`).join('');
    const svg = h('div', { class: 'gridsvg mirror', 'aria-hidden': 'true', html: `<svg viewBox="0 0 ${N * 10} ${N * 10}"><path class="g0" d="${back}"/><path class="gfa" d="${line(t.A, true)}"/>${t.B ? `<path class="gfb" d="${line(t.B, true)}"/>` : ''}${on ? `<path class="gghost" style="transform-origin:${cx}px ${cy}px" d="${line(t.A.map(p => SymKit.half(O, p)), true)}"/>` : ''}${help || done ? `<path class="g2" d="${line(G.link(t))}"/>` : ''}</svg>` });
    const cells = Array.from({ length: N }, (_, r) => N - 1 - r).flatMap(y => all.filter(p => p[1] === y)).map(p => h('button', { class: 'dot' + (eq(p, on) ? (done ? ' good' : ' bad') : ''), disabled: done, 'aria-label': `Point colonne ${p[0] + 1}, ligne ${p[1] + 1}`, onclick: () => tap(p) }));
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(t.B ? 'Un demi-tour amène une figure sur l’autre. Touche le <strong>centre</strong> de ce demi-tour.' : 'Touche le <strong>centre de symétrie</strong> de la figure.') }),
      h('div', { class: 'gridgame', style: { gridTemplateColumns: `repeat(${N}, 1fr)` } }, svg, ...cells),
      msg ? h('p', { class: 'msg ko', role: 'status', text: T('❌ ' + msg) }) : null,
      help ? h('p', { class: 'msg', role: 'status', text: 'Le trait relie deux sommets qui s’échangent. Le centre est son milieu.' }) : null,
      done ? h('p', { class: 'msg ok', role: 'status', text: '✅ C’est le centre. Il est au milieu de deux sommets qui s’échangent.' }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next }) : null,
      !done && bad >= C.TRIES && !help ? h('button', { class: 'btn alt', text: 'Aide', onclick: () => { help = true; on = null; msg = ''; draw(); } }) : null));
  };
  draw();
};
