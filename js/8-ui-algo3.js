/* ===== 8 · UI ATELIERS DE VARIABLES, DE CONDITIONS ET DE TOUCHES (4e), jeu « Le contrôleur ». Moteur : VarKit ; mise en page : .scl et .svp dans methods.css ===== */
// Bloc court : sans « et attendre », « avancer de 50 », « tourner ↺ 90° »
UI.blkFace = c => AlgoKit.tie(ScrKit.short(VarKit.line(c)[1].replace(' et attendre', '').replace('stylo en position d’écriture', 'stylo en position<br>d’écriture').replace(/seconde(s?)$/, 's')));
// Carte de la palette, sur deux lignes
UI.blkTile = c => { const t = UI.blkFace(c); return c.pen !== undefined ? t.replace('relever ', 'relever<br>') : c.until !== undefined ? t.replace('jusqu’à ce que ', '…<br>') : c.a !== undefined || c.g !== undefined || c.d !== undefined ? t.replace(/^(\S+) (.*)$/, '$1<br>$2') : c.wait || c.call || c.def ? t : Array.isArray(c.say) && VarKit.words(c).length < 27 ? t : c.say !== undefined || c.ask ? t.replace(/^(\S+) (.*)$/, '$1<br>$2') : c.si !== undefined ? t.replace(/^si (.*) alors$/, 'si … alors<br>$1') : c.r !== undefined ? t : c.set && typeof c.e === 'object' ? t.replace(' à ', ' à<br>') : t.replace(/ à(?=[ \u00a0])/, '<br>à'); };
// Programme : on = chemin du bloc exécuté, at = place choisie, pick(chemin)
UI.blkList = (prog, { on, at, won, pick }) => {
  const h = UI.h, K = VarKit, same = (a, b) => !!a && !!b && a.join() === b.join(), two = c => (Array.isArray(c.si) && /^(et|ou)$/.test(c.si[0])) || (c.set && K.words(c).length > 32); let n = 0;
  return h('div', { class: 'sclist', role: 'group', 'aria-label': 'Ton programme' }, K.rows(prog).map(({ c, d, at: p }) => {
    if (!p) return h('span', { class: `scbl sctl d${d}`, text: 'sinon' }); n++; const lock = won || c.lock || c.def || c.on, cls = `scbl d${d} ` + (c.hole ? 'shole' : 's' + K.line(c)[0]) + (two(c) ? ' two' : '') + (same(on, p) && !won ? ' on' : '') + (!won && same(at, p) ? ' sel' : ''), html = c.hole ? '…' : c.until && K.words(c).length > 30 ? UI.blkFace(c).replace(/ce que /, 'ce que<br>') : two(c) ? UI.blkTile(c) : UI.blkFace(c);   // bloc long : sur deux lignes
    return lock ? h('span', { class: cls, html }) : h('button', { class: cls, html, 'aria-label': `Ligne ${n} : ${c.hole ? 'place vide' : K.words(c)}. Choisir cette place`, onclick: () => pick(p) });
  }));
};
// Seuls les blocs possibles à la place choisie sont proposés
UI.blkPal = (cards, kind, add) => UI.h('div', { class: 'scpal free' }, cards.filter(c => VarKit.kind(c) === kind).map(c => UI.h('button', { class: 'scbl s' + VarKit.line(c)[0], 'aria-label': 'Mettre le bloc : ' + VarKit.words(c), html: UI.blkTile(c), onclick: () => add(c) })));

/* task : voir VarKit.test. On touche une place du programme, puis le bloc à y mettre. o.win() est appelé une fois, à la réussite. */
UI.varLab = function (task, o = {}) {
  const h = UI.h, K = VarKit, C = CONFIG.ALGO, T = s => AlgoKit.tie(s), names = Object.keys(task.v0 || {}), duo = !!task.prog[0].on, goal = task.draw ? K.run(task.sol, { defs: task.defs }).segs : null;
  let prog = K.copy(task.prog), at = K.hole(prog), res = null, i = 0, timer = null, tries = 0, won = false, msg = '', good = false, seenSol = false, seen = {}, now = null;
  const root = h('div', { class: 'scl svp' });
  const stop = () => { clearInterval(timer); timer = null; }, reset = () => { stop(); res = null; i = 0; msg = ''; good = false; }, edit = f => { if (won) return; reset(); seen = {}; now = null; f(); draw(); };
  const set = (p, c) => { const up = K.get(prog, p.slice(0, -1)); up[p[p.length - 1]] = c; };
  const add = c => edit(() => { set(at, K.put(K.get(prog, at), c)); at = K.hole(prog) || at; });
  const win = () => { won = true; if (o.win) o.win(); }, empty = () => { if (!K.hole(prog)) return false; reset(); tries++; at = K.hole(prog); msg = 'Il reste une place vide.'; draw(); return true; };
  const finish = () => { stop(); msg = res.msg; good = res.ok; if (good) win(); else tries++; };
  const go = step => {
    if (won || (!res && empty())) return; if (!res || i >= res.steps.length) { reset(); res = K.test(task, prog); }
    if (step) { stop(); i++; if (i >= res.steps.length) finish(); return draw(); } if (timer) { stop(); return draw(); } if (UI.algoStill()) { i = res.steps.length; finish(); return draw(); }
    const jump = Math.ceil(res.steps.length / C.FRAMES); timer = setInterval(() => { if (!root.isConnected) return stop(); i = Math.min(res.steps.length, i + jump); if (i >= res.steps.length) finish(); draw(); }, Math.max(C.STEP_MIN, Math.min(C.VAR_MS, C.RUN_MS / res.steps.length))); draw();
  };
  // Mode « je choisis un nombre » : chaque nombre touché est testé ; gagné quand tous donnent la bonne sortie
  const probe = r => { if (won || empty()) return; const x = K.test({ ...task, tests: [r] }, prog); seen[r] = x.rows[0]; now = r; good = x.ok; msg = x.ok ? `Juste avec ${r}. Continue.` : x.msg; if (!x.ok) tries++; if (task.tests.every(n => seen[n] && seen[n].ok)) { msg = 'Tous les tests sont bons.'; win(); } draw(); };
  const show = () => { reset(); seen = {}; now = null; prog = K.copy(task.sol); at = null; msg = task.probe ? 'Voici une solution : teste-la.' : 'Voici une solution : lance-la.'; seenSol = true; draw(); };

  const list = () => UI.blkList(prog, { on: res && i ? res.steps[Math.min(i, res.steps.length) - 1].at : null, at, won, pick: p => edit(() => { at = p; }) });
  const table = () => {
    const rows = task.probe ? task.tests.map(n => seen[n]) : res && i >= res.steps.length ? res.rows : [], want = n => K._said(K.run(task.sol, task.names ? { v: Object.fromEntries(task.names.map((k, j) => [k, n[j]])) } : { r: n }).said);
    if (task.names) return h('table', { class: 'sctab' }, task.names.map((k, j) => h('tr', {}, h('th', { text: k }), task.tests.map(n => h('td', { text: String(n[j]) })))), h('tr', {}, h('th', { text: 'Il faut' }), task.tests.map(n => h('td', { text: want(n) }))), h('tr', { class: 'got' }, h('th', { text: 'Il dit' }), task.tests.map((n, j) => h('td', { class: rows[j] ? (rows[j].ok ? 'ok' : 'ko') : '', text: rows[j] ? rows[j].got : '…' }))));
    return h('table', { class: 'sctab' }, h('tr', {}, h('th', { text: 'On saisit' }), task.tests.map(n => h('td', {}, task.probe && !won ? h('button', { class: 'scbl', 'aria-label': `Tester le nombre ${n}`, text: String(n), onclick: () => probe(n) }) : String(n)))), h('tr', {}, h('th', { text: 'Il faut' }), task.tests.map(n => h('td', { text: want(n) }))), h('tr', { class: 'got' }, h('th', { text: 'Il dit' }), task.tests.map((n, j) => h('td', { class: rows[j] ? (rows[j].ok ? 'ok' : 'ko') : '', text: rows[j] ? rows[j].got : '…' }))));
  };
  // Contenu des variables (ou suivi tour par tour) pendant l'exécution
  const watch = () => {
    const S = res ? res.steps.slice(0, i) : [], v = S.length ? S[S.length - 1].v : task.v0; if (!task.track) return h('p', { class: 'svars' + (duo ? ' duo' : '') }, duo ? h('span', { class: 'rep' }, 'temps ', h('b', { text: `${K.n(S.length ? S[S.length - 1].T : 0)} s` })) : null, duo ? h('span', {}, 'x ', h('b', { text: K.n(S.length ? S[S.length - 1].x : 0) })) : null, names.map(k => h('span', {}, `${k} `, h('b', { text: K.n(v[k] || 0) }))));
    const l = K.turns(S, task.track), turns = K.turns(K.run(task.sol, { v: task.v0 }).steps, task.track).length - 1; return h('div', { html: K.track(task.track, [...l.slice(0, turns + 1), ...Array(Math.max(0, turns + 1 - l.length)).fill('…')]) });
  };
  // Figure à obtenir et tracé du lutin
  const board = () => { const st = res && i ? res.steps[Math.min(i, res.steps.length) - 1] : null, g = K.board(goal, res ? res.segs : [], st, C.DRAW_W, C.DRAW_H, `Figure à obtenir : ${task.alt}.`); return h('div', { class: 'scbd', html: UI.geoHtml(g).replace('<svg ', `<svg style="width:${Math.round(g.W)}px" `) }); };
  const draw = () => {
    const on = !!timer, done = res && i >= res.steps.length, kind = at ? K.kind(K.get(prog, at)) : '', step = res && i && !done ? K.note(res.steps[i - 1]) : '', hint = !won && tries >= C.TRIES && !seenSol && !on;
    const say = h('p', { class: 'msg ' + (good ? 'ok' : done || now !== null ? 'ko' : ''), role: 'status', text: T(step ? step : msg ? (good ? '✅ ' : done || now !== null ? '❌ ' : '') + msg : at ? 'Choisis un bloc à mettre ici.' : task.probe ? 'Touche un nombre à tester.' : 'Lance, ou touche une ligne.') });   // nombres à tester : le message est à côté du bouton ↺
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), ...(task.draw ? [h('div', { class: 'scmain' }, h('div', { class: 'scside' }, board()), list())] : [list(), task.tests ? table() : watch()]),
      won || !at ? null : UI.blkPal(task.cards, kind, add),
      won ? null : h('div', { class: 'alrun' }, task.probe ? null : h('button', { class: 'btn', text: on ? '⏸ Pause' : '▶ Lancer', onclick: () => go(false) }), task.probe ? null : h('button', { class: 'btn alt', text: 'Pas à pas', onclick: () => go(true) }), hint ? h('button', { class: 'btn alt sq', 'aria-label': 'Voir une solution', text: '💡', onclick: show }) : null, h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { prog = K.copy(task.prog); at = K.hole(prog); }) }), task.probe ? say : null),
      task.probe && !won ? null : say].filter(Boolean));
  };
  draw(); return root;
};

/* Défi des touches : { press: true, keys, cards, prog : { droite: bloc }, sol, from, to }. On met un bloc sous chaque touche, puis on joue avec les touches pour aller en A */
UI.keyLab = function (task, o = {}) {
  const h = UI.h, K = VarKit, C = CONFIG.ALGO, T = s => AlgoKit.tie(s), start = () => ({ ...(task.prog || {}) }), free = () => task.keys.find(k => !prog[k]) || null;
  let prog = start(), key = free(), pos = task.from, msg = '', good = false, bad = false, tries = 0, won = false, seenSol = false, hit = ''; const root = h('div', { class: 'scl wide skl' });
  const edit = f => { if (won) return; msg = ''; good = bad = false; hit = ''; f(); draw(); };
  const press = k => {
    if (won) return; hit = k; good = bad = false; if (!prog[k]) { tries++; bad = true; msg = 'Cette touche n’a pas de bloc.'; return draw(); }
    pos = K.press(prog, k, pos); const at = pos[0] === task.to[0] && pos[1] === task.to[1], w = K.wrongKey(task, prog); if (!K.same(prog[k], task.sol[k])) { tries++; bad = true; msg = `${K.KEY[k][1]} : il faut aller ${K.WAY[k]}.`; }
    else if (at && !w) { won = good = true; msg = 'Le lutin est en A : tes touches sont bien programmées.'; if (o.win) o.win(); } else msg = at ? `En A ! Vérifie aussi la touche ${K.KEY[w][1]}.` : `Le lutin est en (${K.n(pos[0])} ; ${K.n(pos[1])}).`; draw();
  };
  const draw = () => root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), h('div', { class: 'scbd', html: UI.geoHtml(ScrKit.stage({ pts: { A: task.to }, who: { x: pos[0], y: pos[1], d: 90 }, s: C.KEY_S }).geo) }),
    h('div', { class: 'skeys', role: 'group', 'aria-label': 'Tes scripts' }, task.keys.map(k => h('div', {}, h('span', { class: 'scbl sev' + (hit === k ? ' on' : ''), html: `touche <b>${K.KEY[k][1]}</b>` }), h('button', { class: 'scbl ' + (prog[k] ? 'smvt' : 'shole') + (!won && key === k ? ' sel' : ''), disabled: won, html: prog[k] ? K.line(prog[k])[1] : '…', 'aria-label': `Touche ${K.KEY[k][0]} : ${prog[k] ? K.words(prog[k]) : 'place vide'}. Choisir cette place`, onclick: () => edit(() => { key = k; }) })))),
    won ? null : h('div', { class: 'scpal' }, task.cards.map(c => h('button', { class: 'scbl smvt', disabled: !key, 'aria-label': 'Mettre le bloc : ' + K.words(c), html: K.line(c)[1].replace(/^(\S+) (.*)$/, '$1<span>$2</span>'), onclick: () => edit(() => { prog[key] = c; key = free() || key; }) }))),
    won ? null : h('div', { class: 'alrun' }, task.keys.map(k => h('button', { class: 'btn', 'aria-label': `Appuyer sur ${K.KEY[k][0]}`, text: K.KEY[k][1], onclick: () => press(k) })), tries >= C.TRIES && !seenSol ? h('button', { class: 'btn alt sq', 'aria-label': 'Voir une solution', text: '💡', onclick: () => { prog = { ...task.sol }; key = null; pos = task.from; hit = ''; bad = false; seenSol = true; msg = 'Voici une solution : joue !'; draw(); } }) : null, h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { prog = start(); key = free(); pos = task.from; }) })),
    h('p', { class: 'msg ' + (good ? 'ok' : bad ? 'ko' : ''), role: 'status', text: T((good ? '✅ ' : bad ? '❌ ' : '') + (msg || (key && !prog[key] ? 'Choisis un bloc.' : 'Joue avec les touches.'))) })].filter(Boolean));
  draw(); return root;
};

/* ---------- Jeu « Le contrôleur » (4e) ---------- */
UI.screens.manipAlgoControl = function (id, idx) {
  const h = UI.h, G = ControlGames, K = VarKit, game = UI.fracGame(id, idx), T = s => AlgoKit.tie(s);
  let n = 0, g = G.level(0), k = 0, wrong = [], ok = false;
  const next = () => { if (k + 1 < g.qs.length) k++; else if (n + 1 < G.ROUNDS) { n++; k = 0; g = G.level(n); } else return game.win('Bravo : tu sais suivre un programme ligne par ligne\u00a0!'); wrong = []; ok = false; draw(); };
  const draw = () => {
    const q = g.qs[k], s = g.steps[q.i], isVar = s.c.set || s.c.add, prev = q.i ? g.steps[q.i - 1].v[g.v] : undefined, val = isVar && ok ? s.v[g.v] : prev, end = k + 1 >= g.qs.length;
    UI.refresh(h('div', { class: 'lp scl svp ctrl' }, game.head(), h('p', { class: 'count', text: `Programme ${n + 1} / ${G.ROUNDS} · question ${k + 1} / ${g.qs.length}` }),
      h('div', { html: T(K.code(g.prog, { num: true, on: s.at })) }),
      h('p', { class: 'svars' }, g.r === undefined ? null : h('span', { class: 'rep' }, 'réponse ', h('b', { text: String(g.r) })), h('span', {}, `${g.v} `, h('b', { text: val === undefined ? '…' : K.n(val) }))),
      h('p', { class: 'prompt', text: T(q.t) }),
      ok ? null : h('div', { class: 'choices' }, q.choices.map((c, j) => h('button', { class: 'choice' + (wrong.includes(j) ? ' wrong' : ''), disabled: wrong.includes(j), text: T(c), onclick: () => { if (j === q.right) ok = true; else wrong.push(j); draw(); } }))),
      ok || wrong.length ? h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: T(ok ? '✅ ' + q.why : '❌ Relis la ligne encadrée, puis réessaie.') }) : null,
      ok ? h('button', { class: 'btn big', text: !end ? 'Continuer' : n + 1 < G.ROUNDS ? 'Programme suivant' : 'Terminer', onclick: next }) : null));
  };
  draw();
};
