/* ===== 8 · UI JEUX D'AIRES : « LE JARDIN DE TIKI » (6e) et, plus bas, « TOUCHE LA HAUTEUR » (5e). Le jardin : toucher les carreaux pour obtenir une aire et un périmètre donnés. Toute forme exacte est acceptée. Manches et vérifications dans 2-aire-games.js. ===== */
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
/* « Touche la hauteur » (5e) : toucher la hauteur liée à la base en couleur, puis choisir le calcul de l'aire. Figures dans HeightGames (2-aire-games.js). */
UI.screens.manipAireHeight = function (id, idx) {
  const h = UI.h, G = HeightGames, game = UI.fracGame(id, idx), T = s => AireKit.tie(s), kinds = G.KINDS;
  let won = 0, g = G.make(kinds[0], true), pick = -1, calc = null, sel = null;
  const next = () => { if (won >= kinds.length) return game.win('Tu sais trouver la hauteur, puis calculer une aire !'); g = G.make(kinds[won]); pick = -1; calc = null; sel = null; draw(); };
  const choose = i => { if (pick >= 0 || i < 0) return; pick = i; draw(); };
  const draw = () => {
    const over = pick >= 0, ok = over && g.cands[pick].k === 'h', done = sel !== null, good = done && sel === calc.good, fig = calc ? G.measured(g) : G.figure(g, pick), W = fig.geo.W, H = fig.geo.H;
    const box = h('div', { class: 'pygame hgame' + (over ? ' over' : ''), html: UI.geoHtml(fig.geo), onclick: e => { if (over) return; const r = box.querySelector('svg').getBoundingClientRect(), k = Math.min(r.width / W, r.height / H); choose(G.touch(g, (e.clientX - r.left - (r.width - k * W) / 2) / k, (e.clientY - r.top - (r.height - k * H) / 2) / k)); } });
    const say = (yes, t) => h('p', { class: 'msg ' + (yes ? 'ok' : 'ko'), role: 'status', text: T((yes ? '✅ ' : '❌ ') + t) });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Figures réussies : ${won} / ${kinds.length}` }),
      h('p', { class: 'prompt', text: calc ? 'Quel calcul donne l’aire de cette figure ?' : 'La base est en orange. Quel segment est la hauteur ?' }), box,
      over ? null : h('div', { class: 'hpick', role: 'group', 'aria-label': 'Segments' }, g.cands.map((c, i) => h('button', { class: 'choice', text: String(i + 1), 'aria-label': `Segment ${i + 1}`, onclick: () => choose(i) }))),
      over && !calc ? say(ok, G.why(g, pick)) : null,
      calc ? h('div', { class: 'choices hcalc' }, calc.list.map(t => h('button', { class: 'choice' + (done ? (t === calc.good ? ' correct' : t === sel ? ' wrong' : '') : ''), text: T(t), disabled: done, onclick: () => { sel = t; if (t === calc.good) won++; draw(); } }))) : null,
      done ? say(good, calc.why) : null,
      over && !calc ? h('button', { class: 'btn big', text: ok ? 'Calculer l’aire' : 'Nouvelle figure', onclick: () => { if (ok) { calc = G.calcs(g); draw(); } else next(); } }) : null,
      done ? h('button', { class: 'btn big', text: good && won >= kinds.length ? 'Terminer' : 'Figure suivante', onclick: next }) : null));
  };
  draw();
};
/* « Combien de fois ? » (4e) : prévoir le nombre de remplissages, puis voir le grand récipient se remplir. Manches dans FillGames (2-aire-games.js). */
UI.screens.manipAireFill = function (id, idx) {
  const h = UI.h, G = FillGames, game = UI.fracGame(id, idx), T = s => AireKit.tie(s), kinds = G.KINDS;
  let won = 0, g = G.make(kinds[0]), sel = null, box = null, tell = null, timer = null;
  const next = () => { clearInterval(timer); if (won >= kinds.length) return game.win('Tu sais comparer deux volumes !'); g = G.make(kinds[won]); sel = null; draw(); };
  const show = n => { box.innerHTML = UI.geoHtml(G.figure(g, n).geo); tell.textContent = `Versé : ${n} fois`; };
  const pour = () => {
    let n = 0; clearInterval(timer); if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return show(g.n);
    timer = setInterval(() => { if (!box.isConnected || n >= g.n) return clearInterval(timer); show(++n); }, CONFIG.AIRE_GAMES.FILL_MS / g.n);
  };
  const choose = v => { sel = v; if (v === g.n) won++; draw(); pour(); };
  const draw = () => {
    const done = sel !== null, ok = sel === g.n; box = h('div', { class: 'fillgame', html: UI.geoHtml(G.figure(g, 0).geo) }); tell = h('p', { class: 'count', role: 'status', text: done ? 'Versé : 0 fois' : 'Le petit récipient est plein d’eau.' });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Récipients réussis : ${won} / ${kinds.length}` }), h('p', { class: 'prompt', text: T(g.ask) }), box, tell,
      h('div', { class: 'choices hcalc' }, g.list.map(n => h('button', { class: 'choice' + (done ? (n === g.n ? ' correct' : n === sel ? ' wrong' : '') : ''), text: `${n} fois`, disabled: done, onclick: () => choose(n) }))),
      done ? h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: T((ok ? '✅ ' : '❌ ') + g.why) }) : null,
      done ? h('button', { class: 'btn big', text: ok && won >= kinds.length ? 'Terminer' : ok ? 'Récipients suivants' : 'Nouveaux récipients', onclick: next }) : null));
  };
  draw();
};
// « Assemble le solide » (3e) : deux morceaux et un signe, puis « Valider »
UI.screens.manipAireBuild = function (id, idx) {
  const h = UI.h, G = BuildGames, game = UI.fracGame(id, idx), T = s => AireKit.tie(s), kinds = G.rounds();
  let won = 0, g = G.make(kinds[0]), a = null, op = null, b = null, done = null;
  const next = () => { if (won >= kinds.length) return game.win('Tu sais décomposer un solide !'); g = G.make(kinds[won]); clear(); };
  const clear = () => { a = op = b = done = null; draw(); };
  const pick = p => { if (a === null) a = p; else if (op === null) a = p; else b = p; draw(); };
  const sign = s => { op = s; draw(); };
  const check = () => { done = { ok: G.right(g, a, op, b), tip: G.tip(g, a, op, b) }; if (done.ok) won++; draw(); };
  const draw = () => {
    const slot = x => x || '…', btn = (t, on, fn, dis) => h('button', { class: 'choice' + (on ? ' selected' : ''), 'aria-pressed': on ? 'true' : 'false', text: t, disabled: dis, onclick: fn });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Solides réussis : ${won} / ${kinds.length}` }), h('p', { class: 'prompt', text: 'Quels volumes faut-il ajouter ou retirer ?' }),
      h('div', { class: 'fillgame', html: UI.geoHtml(G.figure(g).geo) }),
      h('p', { class: 'hsum', role: 'status', text: `${slot(a)} ${op || '…'} ${slot(b)}` }),
      done ? null : h('div', { class: 'choices hcalc' }, G.PIECES.map(p => btn(p, p === b || (b === null && p === a), () => pick(p), false))),
      done ? null : h('div', { class: 'choices hcalc' }, [['+', '+ ajouter'], ['−', '− retirer']].map(([s, t]) => btn(t, op === s, () => sign(s), a === null))),
      done ? h('p', { class: 'msg ' + (done.ok ? 'ok' : 'ko'), role: 'status', text: T(done.ok ? `✅ ${G.sum(g)}` : `❌ ${done.tip}`) }) : null,
      done ? h('button', { class: 'btn big', text: done.ok ? (won >= kinds.length ? 'Terminer' : 'Solide suivant') : 'Réessayer', onclick: done.ok ? next : clear })
        : h('div', { class: 'hcalc' }, h('button', { class: 'btn ghost', text: 'Effacer', disabled: a === null, onclick: clear }), h('button', { class: 'btn', text: 'Valider', disabled: b === null, onclick: check }))));
  };
  draw();
};
