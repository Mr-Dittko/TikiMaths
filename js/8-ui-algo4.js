/* ===== 8 · UI ATELIERS DE 3e : figure à régler avec trois nombres (frise, rosace), petit jeu à programmer puis à jouer, jeu « La rosace ». Moteurs : VarKit, RoseGames ; mise en page : .scl, .svp et .srose dans methods.css ===== */
/* task : { rose: true, say, shape, frise: true (on avance) ou non (on tourne), goal : [répéter, côté, avancer ou tourner], start, free : réglages permis (0, 1, 2) }. Toute figure identique est acceptée */
UI.roseLab = function (task, o = {}) {
  const h = UI.h, K = VarKit, G = RoseGames, C = CONFIG.ALGO, R = C.ROSE, T = s => AlgoKit.tie(s), make = v => G.prog(task.shape, v, task.frise), goal = K.run(make(task.goal)).segs;
  let val = [...task.start], res = null, i = 0, timer = null, tries = 0, won = false, msg = '', good = false, seenSol = false; const root = h('div', { class: 'scl svp srose' });
  const stop = () => { clearInterval(timer); timer = null; }, reset = () => { stop(); res = null; i = 0; msg = ''; good = false; }, edit = f => { if (won) return; reset(); f(); draw(); }, lim = (v, [a, b]) => Math.max(a, Math.min(b, v));
  const step = [s => lim(val[0] + s, R.N), s => lim(val[1] + 10 * s, R.SIDE), s => (task.frise ? lim(val[2] + 10 * s, R.SIDE) : G.TURN[lim(G.TURN.indexOf(val[2]) + s, [0, G.TURN.length - 1])])], NAME = ['Répéter', 'Côté', task.frise ? 'Avancer' : 'Tourner'], UNIT = ['', '', task.frise ? '' : '°'];
  const finish = () => { stop(); msg = res.msg; good = res.ok; if (good) { won = true; if (o.win) o.win(); } else tries++; };
  const go = () => {
    if (won) return; if (timer) { stop(); i = res.steps.length; finish(); return draw(); } reset(); res = K.test({ draw: true, sol: make(task.goal) }, make(val)); if (UI.algoStill()) { i = res.steps.length; finish(); return draw(); }
    const jump = Math.ceil(res.steps.length / C.FRAMES); timer = setInterval(() => { if (!root.isConnected) return stop(); i = Math.min(res.steps.length, i + jump); if (i >= res.steps.length) finish(); draw(); }, C.STEP_MIN / 2); draw();
  };
  const show = () => { reset(); val = [...task.goal]; seenSol = true; msg = 'Voici une solution : lance-la.'; draw(); };
  const draw = () => {
    const on = !!timer, done = res && i >= res.steps.length, st = res && i ? res.steps[i - 1] : null, P = make(val), big = task.frise, g = K.board(goal, res ? res.segs : [], st, big ? R.WIDE : R.W, big ? R.LOW : R.H, `Figure à obtenir : ${task.goal[0]} motifs, ${task.frise ? 'sur une ligne' : 'autour d’un point'}.`);
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), h('div', { class: big ? 'scwide' : 'scmain' }, h('div', { class: 'scside' }, h('div', { class: 'scbd', html: UI.geoHtml(g).replace('<svg ', `<svg style="width:${Math.round(g.W)}px" `) })), UI.blkList(big ? P.slice(1) : P, { won: true })),
      h('p', { class: 'muted small scale', text: 'Recouvre toute la figure grise.' }),
      won ? null : h('div', { class: 'srknobs' }, NAME.map((n, k) => (task.free.includes(k) ? h('div', { class: 'srknob', role: 'group', 'aria-label': n }, h('span', {}, `${n} `, h('b', { text: val[k] + UNIT[k] })), h('button', { class: 'altile', 'aria-label': `${n} : diminuer`, text: '−', onclick: () => edit(() => { val[k] = step[k](-1); }) }), h('button', { class: 'altile', 'aria-label': `${n} : augmenter`, text: '+', onclick: () => edit(() => { val[k] = step[k](1); }) })) : null))),
      won ? null : h('div', { class: 'alrun' }, h('button', { class: 'btn', text: on ? '⏭ Finir' : '▶ Lancer', onclick: go }), tries >= C.TRIES && !seenSol && !on ? h('button', { class: 'btn alt sq', 'aria-label': 'Voir une solution', text: '💡', onclick: show }) : null, h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { val = [...task.start]; }) })),
      h('p', { class: 'msg ' + (good ? 'ok' : done ? 'ko' : ''), role: 'status', text: T(msg ? (good ? '✅ ' : done ? '❌ ' : '') + msg : on ? 'Le lutin dessine…' : 'Règle les nombres, puis lance.') })].filter(Boolean));
  };
  draw(); return root;
};

/* Petit jeu (sc24) : on complète le script du compteur, puis on joue avec les flèches. Le personnage est celui de l'élève. task : { play: true, say, map, cards, prog, sol } ; les coquillages sont les « * » du plan */
UI.playLab = function (task, o = {}) {
  const h = UI.h, K = VarKit, A = AlgoKit, C = CONFIG.ALGO, T = s => A.tie(s), W = A.world(task.map, 1, { item: '🐚' }), { look, face } = UI.algoFace(), L = A.LOOK[look], MOVE = { gauche: [-1, 0], haut: [0, 1], bas: [0, -1], droite: [1, 0] };
  let prog = K.copy(task.prog), at = K.hole(prog), pos = W.start, got = [], msg = '', good = false, bad = false, over = false, tries = 0, won = false, seenSol = false; const root = h('div', { class: 'scl svp splay' });
  const home = () => { pos = W.start; got = []; msg = ''; good = bad = over = false; }, edit = f => { if (won) return; home(); f(); draw(); }, now = () => K.play(prog, got.length), name = task.sol.find(c => c.set).set;
  const fail = m => { bad = over = true; tries++; msg = m; };
  const move = k => {
    if (won || over) return; msg = ''; const p = [pos[0] + MOVE[k][0], pos[1] + MOVE[k][1]]; if (p[0] < 0 || p[1] < 0 || p[0] >= W.w || p[1] >= W.h) { msg = 'C’est le bord du plan.'; return draw(); } if (W.rocks.some(q => A._eq(p, q))) { msg = `Il y a ${L.block} : contourne-le.`; return draw(); }
    pos = p; const j = W.items.findIndex(q => A._eq(p, q)); if (j >= 0 && !got.includes(j)) {
      got = [...got, j]; const a = now(), b = K.play(task.sol, got.length), n = got.length; if (a.v[name] !== b.v[name]) fail(`${n} coquillage${n > 1 ? 's' : ''} touché${n > 1 ? 's' : ''}, mais ${name} contient ${K.n(a.v[name] || 0)}.`); else if (a.over && !b.over) fail(`Le jeu s’arrête trop tôt : il reste ${W.items.length - n} coquillage${W.items.length - n > 1 ? 's' : ''}.`); else if (!a.over && b.over) fail('Tout est ramassé, mais le jeu ne s’arrête pas.'); else if (b.over) { if (K._said(a.said) !== K._said(b.said)) fail(`Le lutin dit ${K._said(a.said)}, pas ${K._said(b.said)}.`); else { won = good = true; msg = `« ${b.said[0]} » : ton jeu est programmé !`; if (o.win) o.win(); } } else msg = `${name} contient ${K.n(a.v[name])}.`; }
    draw();
  };
  const s = Math.min(Math.floor(296 / W.w), C.PLAY_S), S = A.scene(W, look, s), board = (() => { const q = Math.round(s * 0.42), b = h('div', { class: 'alboard alab' }); b.innerHTML = UI.geoHtml(S).replace('</svg></div>', `<g class="alwho"><circle class="alface" r="${q - 2}"/><svg x="${-q + 3}" y="${-q + 3}" width="${2 * q - 6}" height="${2 * q - 6}" viewBox="${face.box}"><defs><clipPath id="alclip"><circle cx="${face.c[0]}" cy="${face.c[1]}" r="${face.c[2]}"/></clipPath></defs><image href="${face.src}" width="${face.w}" height="${face.h}" clip-path="url(#alclip)"/></svg></g></svg></div>`); return b; })();
  const place = () => {
    const f = c => (board.querySelector ? board.querySelector(c) : null), who = f('.alwho'), [X, Y] = A.at(W, s, 2, pos), c = p => `colonne ${p[0] + 1}, ligne ${p[1] + 1}`; board.setAttribute('role', 'img'); board.setAttribute('aria-label', `${L.who} : ${c(pos)}, à partir du bas à gauche. Coquillages à toucher : ${W.items.filter((_, i) => !got.includes(i)).map(c).join(' ; ') || 'aucun'}. Obstacles : ${W.rocks.map(c).join(' ; ')}.`);
    if (!who) return; who.style.transform = `translate(${X}px,${Y}px)`; W.items.forEach((_, i) => { const e = f('.i' + i); if (e) e.style.opacity = got.includes(i) ? '.15' : '1'; });
  };
  const fit = () => { const g = board.querySelector && board.querySelector('svg'); if (!g || !root.isConnected) return; let H = S.H; g.style.height = H + 'px'; while (!UI.fits() && H > C.BOARD_MIN) { H -= 6; g.style.height = H + 'px'; } };
  const draw = () => {
    place(); const kind = at ? K.kind(K.get(prog, at)) : '', s = now();
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), board, UI.blkList(prog, { at, won, pick: p => edit(() => { at = at && at.join() === p.join() ? K.hole(prog) : p; }) }),
      at ? UI.blkPal(task.cards, kind, c => edit(() => { const up = K.get(prog, at.slice(0, -1)), k = at[at.length - 1]; up[k] = K.put(up[k], c); at = K.hole(prog); })) : h('p', { class: 'svars' }, h('span', {}, `${name} `, h('b', { text: K.n(s.v[name] || 0) }))),
      won || at ? null : h('div', { class: 'alrun' }, Object.keys(MOVE).map(k => h('button', { class: 'btn', disabled: over, 'aria-label': `Appuyer sur ${K.KEY[k][0]}`, text: K.KEY[k][1], onclick: () => move(k) })), tries >= C.TRIES && !seenSol ? h('button', { class: 'btn alt sq', 'aria-label': 'Voir une solution', text: '💡', onclick: () => { home(); prog = K.copy(task.sol); at = null; seenSol = true; msg = 'Voici une solution : joue !'; draw(); } }) : null, h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => { const all = !bad || seenSol; edit(() => { if (all) { prog = K.copy(task.prog); at = K.hole(prog); } }); } })),
      h('p', { class: 'msg ' + (good ? 'ok' : bad ? 'ko' : ''), role: 'status', text: T(msg ? (good ? '✅ ' : bad ? '❌ ' : '') + msg + (bad ? ' Change un bloc.' : '') : at ? 'Choisis un bloc à mettre ici.' : 'Joue avec les flèches.') })].filter(Boolean)); fit();
  };
  draw(); if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fit); return root;
};

/* ---------- Jeu « La rosace » (3e) ---------- */
UI.screens.manipAlgoRose = function (id, idx, n = 0) {
  const h = UI.h, G = RoseGames, game = UI.fracGame(id, idx), last = n + 1 >= G.ROUNDS, foot = h('div', { class: 'row' }), g = G.level(n);
  const win = () => foot.replaceChildren(h('button', { class: 'btn big', text: last ? 'Terminer' : 'Rosace suivante ➜', onclick: () => (last ? game.win('Bravo : tu sais régler une rosace\u00a0!') : UI.go('manipAlgoRose', id, idx, n + 1)) }));
  UI.show(h('div', { class: 'lp alq' }, game.head(), h('p', { class: 'count', text: `Rosace ${n + 1} / ${G.ROUNDS}` }), UI.roseLab({ rose: true, say: 'Reproduis la figure grise. Trois nombres sont à régler.', ...g }, { win }), foot));
};
