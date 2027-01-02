/* ===== 8 · UI ATELIER DE PROGRAMMATION : poser des cartes, lancer, suivre pas à pas, corriger. Sert aux pages `build` du cours et au jeu « L'expédition ». Moteur : AlgoKit ; défis et messages : QuestGames ===== */
// Carte affichée en petit dans le programme
UI.algoTile = t => ({ F: '↑', L: '↰', R: '↱' }[t] || (AlgoKit.ABS[t[0]] && t.length > 1 ? `${t.slice(1)} ${{ N: '↑', E: '→', S: '↓', O: '←' }[t[0]]}` : `${t[0]} ${t.slice(1)}`));
UI.algoStill = () => typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

/* task : défi (voir 2-course-algo.js). o : { win() appelé une fois à la réussite, face : image du personnage, s : côté maximal d'une case }
   Le curseur `cur` = [place dans le programme, place dans la boucle ou -1] : les cartes s'ajoutent à cet endroit. */
UI.algoLab = function (task, o = {}) {
  const h = UI.h, K = AlgoKit, G = QuestGames, C = CONFIG.ALGO, num = task.num !== undefined, L = K.LOOK[task.look] || {}, W = num ? null : G.world(task), copy = p => (p || []).map(c => (c.r ? { r: c.r, b: [...c.b] } : c)), T = s => K.tie(s);
  let prog = copy(task.prog), cur = [prog.length, -1], res = null, i = 0, timer = null, tries = 0, won = false, msg = '', good = false, seenSol = false;
  const word = t => (t === 'r' ? 'répéter' : t === 'A' ? L.act : K.name(t)), loop = () => (cur[1] >= 0 ? prog[cur[0]] : null), root = h('div', { class: 'alab' + (num ? ' alnb' : '') });
  const stop = () => { clearInterval(timer); timer = null; }, reset = () => { stop(); res = null; i = 0; };
  const edit = f => { if (won) return; reset(); msg = ''; f(); draw(); };
  const add = t => edit(() => {
    if (K.size(prog) >= task.max) { msg = task.cards.includes('r') ? `Pas plus de ${task.max} cartes : pense à la carte « répéter ».` : `Pas plus de ${task.max} cartes. Retires-en une d’abord.`; return; }
    if (t === 'r') { if (cur[1] >= 0) { msg = 'On ne met pas une carte « répéter » dans une autre. Touche ⤶ pour sortir du cadre.'; return; } prog.splice(cur[0], 0, { r: C.REPEAT[2], b: [] }); cur = [cur[0], 0]; } else if (cur[1] >= 0) { prog[cur[0]].b.splice(cur[1], 0, t); cur = [cur[0], cur[1] + 1]; } else { prog.splice(cur[0], 0, t); cur = [cur[0] + 1, -1]; } });
  // Retirer la carte placée juste avant le curseur ; au début d'un cadre « répéter », c'est le cadre qui part
  const del = () => edit(() => { if (cur[1] > 0) { prog[cur[0]].b.splice(cur[1] - 1, 1); cur = [cur[0], cur[1] - 1]; } else if (cur[1] === 0) { prog.splice(cur[0], 1); cur = [cur[0], -1]; } else if (cur[0] > 0) { const c = prog[cur[0] - 1]; if (c.r && c.b.length) cur = [cur[0] - 1, c.b.length]; else { prog.splice(cur[0] - 1, 1); cur = [cur[0] - 1, -1]; } } });
  const turns = d => edit(() => { const l = loop(); l.r = Math.max(C.REPEAT[0], Math.min(C.REPEAT[1], l.r + d)); });
  const finish = () => { stop(); msg = res.msg; good = res.ok; if (good) { won = true; if (o.win) o.win(); } else tries++; };
  const go = step => { if (won) return; if (!res || i >= res.steps.length) { reset(); msg = ''; good = false; res = G.test(task, prog); if (!res.steps.length) { finish(); return draw(); } }
    if (step) { stop(); i++; if (i >= res.steps.length) finish(); return draw(); }
    if (timer) { stop(); return draw(); }
    if (UI.algoStill()) { i = res.steps.length; finish(); return draw(); }
    timer = setInterval(() => { if (!root.isConnected) return stop(); i++; if (i >= res.steps.length) finish(); draw(); }, Math.max(C.STEP_MIN, Math.min(C.STEP_MS, C.RUN_MS / res.steps.length))); draw(); };
  const show = () => { reset(); prog = copy(task.sol); cur = [prog.length, -1]; msg = 'Voici une solution. Lance-la et observe.'; good = false; seenSol = true; draw(); };

  // ---------- Plateau : le décor est dessiné une fois, le personnage se déplace ----------
  const s = W ? Math.min(o.s || 44, Math.floor(296 / W.w)) : 0, S = W ? K.scene(W, task.look, s) : null, board = h('div', { class: 'alboard' });
  if (W) {
    const q = Math.round(s * 0.42), robot = K.bot(0, 0, s, 0, task.look === 'bus').map(e => `<path class="${e.c}" d="${e.d}"/>`).join('');
    const who = !o.face ? robot : `<g class="alturn"><path class="alnose" d="M0 ${-Math.round(s * 0.52)}l${Math.round(s * 0.2)} ${Math.round(s * 0.22)}h${-2 * Math.round(s * 0.2)}z"/></g><circle class="alface" r="${q - 2}"/><svg x="${-q + 3}" y="${-q + 3}" width="${2 * q - 6}" height="${2 * q - 6}" viewBox="${o.face.box}"><defs><clipPath id="alclip"><circle cx="${o.face.c[0]}" cy="${o.face.c[1]}" r="${o.face.c[2]}"/></clipPath></defs><image href="${o.face.src}" width="${o.face.w}" height="${o.face.h}" clip-path="url(#alclip)"/></svg>`;
    board.innerHTML = UI.geoHtml(S).replace('</svg></div>', `<path class="altr" d=""/><g class="alwho">${o.face ? who : `<g class="alturn">${who}</g>`}</g></svg></div>`);
  }
  const place = () => {
    const st = res && i ? res.steps[i - 1] : null, x = st ? st.x : W.start[0], y = st ? st.y : W.start[1], d = st ? st.d : W.d, [X, Y] = K.at(W, s, 2, [x, y]), f = c => (board.querySelector ? board.querySelector(c) : null), who = f('.alwho'), turn = f('.alturn'), tr = f('.altr');
    board.setAttribute('role', 'img'); board.setAttribute('aria-label', `${L.who} : colonne ${x + 1}, ligne ${y + 1}${task.look === 'bus' ? '' : `, tourné vers ${K.WAY[((d % 4) + 4) % 4]}`}. Arrivée : colonne ${W.goal[0] + 1}, ligne ${W.goal[1] + 1}. Plan de ${W.w} colonnes et ${W.h} lignes, à partir du bas à gauche.${W.rocks.length ? ` Obstacles : ${W.rocks.map(p => `colonne ${p[0] + 1}, ligne ${p[1] + 1}`).join(' ; ')}.` : ''}${W.items.length ? ` À visiter : ${W.items.map(p => `colonne ${p[0] + 1}, ligne ${p[1] + 1}`).join(' ; ')}.` : ''}`);
    if (!who) return; who.style.transform = `translate(${X}px,${Y}px)`; if (turn && task.look !== 'bus') turn.style.transform = `rotate(${d * 90}deg)`;
    who.setAttribute('class', 'alwho' + (st && st.stop ? ' bump' : '')); tr.setAttribute('d', st ? 'M' + K.run(W, prog).trail.slice(0, st.trail).map(p => K.at(W, s, 2, p).join(' ')).join('L') : '');
    W.items.forEach((_, k) => { const e = f('.i' + k); if (e) e.style.opacity = st && st.got.includes(k) ? '.25' : '1'; });
  };
  const chain = () => { const l = res ? res.steps.slice(0, i) : []; return h('div', { class: 'alchain', role: 'status' }, h('span', { class: 'aln st' }, h('small', { text: 'départ' }), h('b', { text: String(task.num) })), l.map((x, k) => h('span', { class: 'aln' + (k === l.length - 1 ? ' on' : '') }, h('b', { text: String(x.v) }))), h('span', { class: 'aln go' }, h('small', { text: 'but' }), h('b', { text: task.goal === undefined ? `${task.nth}e` : String(task.goal) }))); };

  // ---------- Programme ----------
  const strip = () => {
    const now = res && i ? res.steps[i - 1].at : null, is = (a, b) => now && now[0] === a && (b === undefined ? now.length === 1 : now[1] === b), bad = !!(res && i && res.steps[i - 1].stop), at = (a, b) => cur[0] === a && cur[1] === b, caret = () => h('span', { class: 'alcur', 'aria-hidden': 'true' });
    const tile = (t, a, b, on) => h('button', { class: 'altile' + (/^[+−×]|\d/.test(t) ? ' wide' : '') + (on ? (bad ? ' ko' : ' on') : ''), disabled: won, 'aria-label': `Carte ${a + 1}${b === undefined ? '' : `, dans le cadre, ${b + 1}`} : ${word(t)}. Placer le curseur après`, onclick: () => edit(() => { cur = b === undefined ? [a + 1, -1] : [a, b + 1]; }) }, h('span', { text: t === 'A' ? L.sign : UI.algoTile(t) }));
    const out = [h('button', { class: 'altile first', disabled: won, 'aria-label': 'Début du programme. Placer le curseur ici', text: '▶', onclick: () => edit(() => { cur = [0, -1]; }) })]; if (at(0, -1)) out.push(caret());
    prog.forEach((c, a) => {
      if (!c.r) out.push(tile(c, a, undefined, is(a))); else out.push(h('span', { class: 'alloop' + (now && now[0] === a && now.length > 1 ? ' run' : '') }, h('button', { class: 'altile head', disabled: won, 'aria-label': `Cadre : répéter ${c.r} fois. Placer le curseur au début du cadre`, text: `🔁 ${c.r}×`, onclick: () => edit(() => { cur = [a, 0]; }) }), at(a, 0) ? caret() : null, c.b.map((t, b) => [tile(t, a, b, is(a, b)), at(a, b + 1) ? caret() : null]), h('button', { class: 'altile out', disabled: won, 'aria-label': 'Fin du cadre. Placer le curseur après', text: '⤶', onclick: () => edit(() => { cur = [a + 1, -1]; }) })));
      if (at(a + 1, -1)) out.push(caret()); });
    return h('div', { class: 'alprog', role: 'group', 'aria-label': 'Ton programme' }, out);
  };
  // Le plateau prend la place libre : il rétrécit si le programme occupe plusieurs lignes
  const fit = () => { const g = board.querySelector && board.querySelector('svg'); if (!g || !root.isConnected) return; let H = S.H; g.style.height = H + 'px'; while (!UI.fits() && H > C.BOARD_MIN) { H -= 8; g.style.height = H + 'px'; } };
  const draw = () => {
    if (W) place(); const l = loop(), used = t => task.once && K.flat(prog).filter(x => x.t === t).length >= task.cards.filter(x => x === t).length, n = K.size(prog), on = !!timer;
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), W ? board : chain(), strip(),
      won ? null : h('div', { class: 'alpal' + (num ? ' txt' : task.cards.length > 4 ? ' five' : '') }, task.cards.map(t => h('button', { class: 'alcard' + (t === 'r' ? ' rep' : ''), disabled: !!used(t), 'aria-label': 'Ajouter la carte : ' + word(t), onclick: () => add(t) }, num && t !== 'r' ? null : h('span', { 'aria-hidden': 'true', text: t === 'r' ? '🔁' : t === 'A' ? L.sign : UI.algoTile(t).replace(/^1 /, '') }), h('b', { text: { L: 'gauche', R: 'droite' }[t] || (task.look === 'bus' ? K.ABS[t[0]][0].replace(/^l[’e] ?/, '') : word(t)) })))),
      won || !l ? null : h('div', { class: 'alrep' }, h('span', { text: 'Répéter' }), h('button', { class: 'altile', 'aria-label': 'Une fois de moins', text: '−', onclick: () => turns(-1) }), h('b', { text: String(l.r) }), h('button', { class: 'altile', 'aria-label': 'Une fois de plus', text: '+', onclick: () => turns(1) }), h('span', { text: 'fois' })),
      won ? null : h('div', { class: 'alrun' }, h('button', { class: 'btn', text: on ? '⏸ Pause' : '▶ Lancer', onclick: () => go(false) }), h('button', { class: 'btn alt', text: 'Pas à pas', onclick: () => go(true) }), h('button', { class: 'btn alt sq', 'aria-label': 'Retirer la carte avant le curseur', text: '⌫', disabled: !n, onclick: del }), h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { prog = copy(task.prog); cur = [prog.length, -1]; }) })),
      h('p', { class: 'msg ' + (good ? 'ok' : res && !on && i >= res.steps.length ? 'ko' : ''), role: 'status', text: T(msg ? (good ? '✅ ' : res && i >= res.steps.length ? '❌ ' : '') + msg : `${n} carte${n > 1 ? 's' : ''} sur ${task.max} au plus`) }),
      !won && tries >= C.TRIES && !seenSol && !on ? h('button', { class: 'btn alt alsol', text: '💡 Voir une solution', onclick: show }) : null].filter(Boolean));
    if (W && !on) fit();
  };
  draw(); if (W && typeof requestAnimationFrame === 'function') requestAnimationFrame(fit); return root;
};

// Page « atelier » d'une leçon : la suite s'ouvre quand le programme réussit
UI.algoBuild = (pg, unlock) => { const t = QuestGames.pick(pg.tasks); return (t.rose ? UI.roseLab : t.play ? UI.playLab : t.vari ? UI.varLab : t.press ? UI.keyLab : t.blocks ? UI.scrLab : t.expr ? UI.sayLab : UI.algoLab)(t, { win: unlock }); };

/* ---------- Jeu « L'expédition » (6e) : choix de la mission, puis l'atelier dans le lieu du personnage ---------- */
UI.algoFace = function () {
  const id = state.hero.id; if (!Hero.chosen()) return { look: 't', face: { src: 'img/tiki/tiki_happy.webp', w: 512, h: 512, box: '0 0 512 512', c: [256, 256, 256] } };
  return { look: id, face: { src: Hero.src(), w: 520, h: 780, ...CONFIG.ALGO.FACE } };
};
UI.screens.manipAlgoQuest = function (id, idx, lv) {
  const h = UI.h, G = QuestGames, game = UI.fracGame(id, idx), { look, face } = UI.algoFace(), N = G.LEVELS.length, top = state.chapters[id].manip['m' + idx] ? N : state.algo.lv, open = k => UI.go('manipAlgoQuest', id, idx, k);
  if (lv === undefined) return UI.show(h('div', { class: 'lp' }, game.head(),
    h('div', { class: 'alhero' }, Hero.chosen() ? UI.avatar('small') : UI.tiki('point', 'huge'), h('div', {}, h('h2', { text: G.PLACE[look] }), h('p', { text: 'Construis un programme pour chaque mission. Plusieurs solutions sont possibles.' }))),
    h('div', { class: 'allv' }, G.LEVELS.map((l, k) => h('button', { class: 'choice' + (k < top ? ' correct' : ''), disabled: k > top, 'aria-label': `Mission ${k + 1} : ${l.name}${k < top ? ', réussie' : k > top ? ', pas encore ouverte' : ''}`, onclick: () => open(k) }, h('b', { text: k < top ? '✓' : k > top ? '🔒' : String(k + 1) }), h('span', { text: l.name })))),
    top < N ? h('button', { class: 'btn big', text: top ? `▶ Mission ${top + 1}` : '▶ Commencer', onclick: () => open(top) }) : null));
  const t = G.level(lv, look), foot = h('div', { class: 'row' }), last = lv + 1 >= N;
  const win = () => { if (lv >= state.algo.lv) { state.algo.lv = lv + 1; Storage.save(); } foot.replaceChildren(h('button', { class: 'btn big', text: last ? 'Terminer' : 'Mission suivante ➜', onclick: () => (last && state.algo.lv >= N ? game.win('Expédition réussie : tu sais programmer un trajet\u00a0!') : open(last ? undefined : lv + 1)) })); };
  foot.replaceChildren(h('button', { class: 'btn alt', text: '← Les missions', onclick: () => open() }));
  UI.show(h('div', { class: 'lp alq' }, game.head(), h('p', { class: 'count', text: `Mission ${lv + 1} / ${N} : ${t.name}` }), UI.algoLab(t, { win, face, s: 48 }), foot));
};
