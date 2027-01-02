/* ===== 8 · UI ATELIERS DE BLOCS (5e) : programme Scratch à construire ou à modifier (tracé), formule à emboîter (demander, dire), jeu « Les blocs mélangés ». Moteur : ScrKit ; mise en page : .scl dans methods.css ===== */
// Bloc court, pour les boutons : « avancer de 50 », « tourner ↺ 90° »
UI.scrShort = c => ScrKit.short(ScrKit.line(c)[1]).replace(/ : /g, ' ');

/* task : défi de tracé (voir ScrKit.test). o.win() est appelé une fois, à la réussite.
   Curseur `cur` = [place dans le programme, place dans la boucle ou -1]. Le bloc choisi est celui qui précède le curseur : ses nombres se règlent sous le programme. */
UI.scrLab = function (task, o = {}) {
  const h = UI.h, K = ScrKit, C = CONFIG.ALGO, N = C.NUM, T = s => AlgoKit.tie(s), copy = p => (p || []).map(c => (c.r ? { r: c.r, b: [...c.b] } : c));
  let prog = copy(task.prog), cur = [task.edit ? 0 : prog.length, -1], res = null, i = 0, timer = null, tries = 0, won = false, msg = '', good = false, seenSol = false, room = C.LAB_H;
  const root = h('div', { class: 'scl' + (task.stage ? ' wide' : '') }), word = c => (c.r || c[0] === 'r' ? `répéter ${c.r || c.slice(1)} fois` : K.words(c));
  const stop = () => { clearInterval(timer); timer = null; }, reset = () => { stop(); res = null; i = 0; }, edit = f => { if (won) return; reset(); msg = ''; good = false; f(); draw(); };
  const add = t => edit(() => {
    if (K.size(prog) >= task.max) { msg = `${task.max} blocs au plus : retires-en un.`; return; }
    if (t[0] === 'r') { if (cur[1] >= 0) { msg = 'Une seule boucle suffit.'; return; } prog.splice(cur[0], 0, { r: +t.slice(1) || C.REPEAT[2], b: [] }); cur = [cur[0], 0]; } else if (cur[1] >= 0) { prog[cur[0]].b.splice(cur[1], 0, t); cur = [cur[0], cur[1] + 1]; } else { prog.splice(cur[0], 0, t); cur = [cur[0] + 1, -1]; } });
  // Retire le bloc choisi ; au début d'une boucle, c'est la boucle qui part
  const del = () => edit(() => { if (cur[1] > 0) { prog[cur[0]].b.splice(cur[1] - 1, 1); cur = [cur[0], cur[1] - 1]; } else if (cur[1] === 0) { prog.splice(cur[0], 1); cur = [cur[0], -1]; } else if (cur[0] > 0) { const c = prog[cur[0] - 1]; if (c.r && c.b.length) cur = [cur[0] - 1, c.b.length]; else { prog.splice(cur[0] - 1, 1); cur = [cur[0] - 1, -1]; } } });
  const sel = () => (cur[1] > 0 ? prog[cur[0]].b[cur[1] - 1] : cur[1] === 0 ? prog[cur[0]] : cur[0] > 0 ? prog[cur[0] - 1] : null), put = c => { if (cur[1] > 0) prog[cur[0]].b[cur[1] - 1] = c; else prog[cur[0] - 1] = c; };
  // Nombres réglables du bloc choisi : [[nom, valeur, changer(±1)]]
  const knobs = () => {
    const c = sel(), lim = (v, [a, b]) => Math.max(a, Math.min(b, v)); if (!c || task.once || won) return []; if (c.r) return cur[1] === 0 ? [['Répéter', c.r, s => { c.r = lim(c.r + s, C.REPEAT); }]] : []; const v = K.args(c);
    if (c[0] === 'a') return [['Avancer', v[0], s => put('a' + lim(v[0] + s * N.STEP, N.MOVE))]]; if (c[0] === 'o') return [['Direction', v[0], s => put('o' + K.norm(v[0] + 90 * s))]];
    return c[0] === 'x' ? [['x', v[0], s => put(`x${lim(v[0] + 50 * s, N.X)},${v[1]}`)], ['y', v[1], s => put(`x${v[0]},${lim(v[1] + 50 * s, N.Y)}`)]] : [];
  };
  const finish = () => { stop(); msg = res.msg; good = res.ok; if (good) { won = true; if (o.win) o.win(); } else tries++; };
  const go = step => { if (won) return; if (!res || i >= res.steps.length) { reset(); msg = ''; good = false; res = K.test(task, prog); if (!res.steps.length) { finish(); return draw(); } }
    if (step) { stop(); i++; if (i >= res.steps.length) finish(); return draw(); } if (timer) { stop(); return draw(); } if (UI.algoStill()) { i = res.steps.length; finish(); return draw(); }
    timer = setInterval(() => { if (!root.isConnected) return stop(); i++; if (i >= res.steps.length) finish(); draw(); }, Math.max(C.STEP_MIN, Math.min(C.STEP_MS, C.RUN_MS / res.steps.length))); draw(); };
  const show = () => { reset(); prog = copy(task.sol); cur = [prog.length, -1]; msg = 'Voici une solution : lance-la.'; good = false; seenSol = true; draw(); };

  const list = () => {
    const now = res && i ? res.steps[i - 1].at : null, is = (a, b) => now && now[0] === a && (b === undefined ? now.length === 1 : now[1] === b), at = (a, b) => cur[0] === a && cur[1] === b, caret = () => (task.edit || won ? null : h('span', { class: 'sccur', 'aria-hidden': 'true' }));
    const row = (c, a, b) => h('button', { class: `scbl s${K.line(c)[0]}` + (is(a, b) ? ' on' : '') + (!won && (b === undefined ? at(a + 1, -1) : at(a, b + 1)) ? ' sel' : ''), disabled: won, html: UI.scrShort(c), 'aria-label': `Bloc ${a + 1}${b === undefined ? '' : `, dans la boucle, ${b + 1}`} : ${word(c)}. Choisir ce bloc`, onclick: () => edit(() => { cur = b === undefined ? [a + 1, -1] : [a, b + 1]; }) }), out = [won || task.edit ? h('span', { class: 'scbl sev', text: 'quand ⚑ cliqué' }) : h('button', { class: 'scbl sev', 'aria-label': 'Quand le drapeau est cliqué. Placer le curseur au début', text: 'quand ⚑ cliqué', onclick: () => edit(() => { cur = [0, -1]; }) })];
    if (task.stage) out.pop(); if (at(0, -1)) out.push(caret());
    prog.forEach((c, a) => { if (!c.r) out.push(row(c, a)); else out.push(h('div', { class: 'scloop' + (now && now[0] === a && now.length > 1 ? ' run' : '') }, h('button', { class: 'scbl sctl' + (!won && at(a, 0) ? ' sel' : ''), disabled: won, html: UI.scrShort(c), 'aria-label': `Boucle : répéter ${c.r} fois. Placer le curseur au début de la boucle`, onclick: () => edit(() => { cur = [a, 0]; }) }), h('div', { class: 'scin' }, at(a, 0) ? caret() : null, c.b.map((t, b) => [row(t, a, b), at(a, b + 1) ? caret() : null])), task.edit ? null : h('button', { class: 'scbl sctl end', disabled: won, 'aria-label': 'Fin de la boucle. Placer le curseur après', text: 'fin', onclick: () => edit(() => { cur = [a + 1, -1]; }) }))); if (at(a + 1, -1)) out.push(caret()); });
    return h('div', { class: 'sclist', role: 'group', 'aria-label': 'Ton programme' }, out);
  };
  const board = () => { const g = K.lab(task, prog, res ? i : 0, task.stage ? room / 7 : C.LAB_W, room); return h('div', { class: 'scbd', html: UI.geoHtml(g).replace('<svg ', `<svg style="width:${Math.round(g.W)}px" `) }); };
  const paint = () => {
    const n = K.size(prog), on = !!timer, used = t => K.flat(prog.map(c => (c.r ? { r: 1, b: c.b } : c))).filter(x => x.t === t).length + prog.filter(c => c.r && 'r' + c.r === t).length, left = {}, pal = won || task.edit ? [] : task.cards.filter(t => { if (!task.once) return true; left[t] = (left[t] || 0) + 1; return left[t] > used(t); }), kn = knobs();
    const step = ([name, v, f]) => h('span', { class: 'scknob' }, h('span', { text: name }), h('button', { class: 'altile', 'aria-label': `${name} : diminuer`, text: '−', onclick: () => edit(() => f(-1)) }), h('b', { text: K.n(v) }), h('button', { class: 'altile', 'aria-label': `${name} : augmenter`, text: '+', onclick: () => edit(() => f(1)) }));
    const text = h('p', { class: 'msg ' + (good ? 'ok' : res && !on && i >= res.steps.length ? 'ko' : ''), role: 'status', text: T(msg ? (good ? '✅ ' : res && i >= res.steps.length ? '❌ ' : '') + msg : task.edit ? (kn.length ? 'Règle le nombre, puis lance.' : 'Touche un bloc pour le régler.') : task.once ? 'Touche les blocs dans l’ordre.' : `${n} bloc${n > 1 ? 's' : ''} sur ${task.max} au plus`) });
    const knob = kn.length ? h('div', { class: 'scknobs' }, kn.map(step)) : null, hint = !won && tries >= C.TRIES && !seenSol && !on ? h('button', { class: 'btn alt ' + (task.stage ? 'sq' : 'alsol'), 'aria-label': 'Voir une solution', text: task.stage ? '💡' : '💡 Solution', onclick: show }) : null;
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), h('div', { class: 'scmain' }, h('div', { class: 'scside' }, board(), task.stage ? null : [knob, hint]), list()),
      task.stage ? knob : null,
      pal.length ? h('div', { class: 'scpal' }, pal.map(t => h('button', { class: `scbl s${t[0] === 'r' ? 'ctl' : 'mvt'}`, 'aria-label': 'Ajouter le bloc : ' + (t === 'r' ? 'répéter' : word(t)), html: (t[0] === 'r' ? (t === 'r' ? 'répéter … fois' : UI.scrShort({ r: +t.slice(1) })) : UI.scrShort(t)).replace(/^(\S+) (de )?(.*)$/, '$1<span>$3</span>'), onclick: () => add(t) }))) : null,
      won ? null : h('div', { class: 'alrun' }, h('button', { class: 'btn', text: on ? '⏸ Pause' : '▶ Lancer', onclick: () => go(false) }), h('button', { class: 'btn alt', text: 'Pas à pas', onclick: () => go(true) }), task.stage ? hint : null, task.edit ? null : h('button', { class: 'btn alt sq', 'aria-label': 'Retirer le bloc choisi', text: '⌫', disabled: !n, onclick: del }), h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { prog = copy(task.prog); cur = [task.edit ? 0 : prog.length, -1]; }) })),
      text].flat().filter(Boolean));
  };
  // Le dessin rétrécit si le programme prend de la place
  const draw = () => { room = C.LAB_H; paint(); if (root.isConnected && !timer) while (!UI.fits() && room > (task.stage ? C.STAGE_MIN : C.BOARD_MIN)) { room -= 20; paint(); } };
  draw(); if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => { if (root.isConnected && !res) draw(); }); return root;
};

/* Défi de calcul : emboîter des bulles dans le bloc « dire ». `at` = chemin de la place choisie dans l'arbre ([] = toute la formule, [1] = à gauche du signe, [2] = à droite) */
UI.sayLab = function (task, o = {}) {
  const h = UI.h, K = ScrKit, C = CONFIG.ALGO, T = s => AlgoKit.tie(s), copy = e => (Array.isArray(e) ? e.map(copy) : e === undefined ? null : e);
  let e = copy(task.prog), at = [], res = null, tries = 0, won = false, seenSol = false, msg = ''; const root = h('div', { class: 'scl' });
  const get = p => p.reduce((x, k) => x[k], e), set = (p, v) => { if (!p.length) e = v; else get(p.slice(0, -1))[p[p.length - 1]] = v; }, hole = (x, p) => (x === null ? p : Array.isArray(x) ? hole(x[1], [...p, 1]) || hole(x[2], [...p, 2]) : null), flat = x => (Array.isArray(x) ? [x[0], ...flat(x[1]), ...flat(x[2])] : [x]);
  const edit = f => { if (won) return; res = null; msg = ''; f(); draw(); }, name = t => (t === 'r' ? 'le bloc réponse' : typeof t === 'string' && t[0] === '"' ? `le mot « ${t.slice(1)} »` : ['+', '−', '×'].includes(t) ? `une bulle ${{ '+': 'plus', '−': 'moins', '×': 'fois' }[t]}` : `le nombre ${t}`);
  const add = t => edit(() => { set(at, ['+', '−', '×'].includes(t) ? [t, null, null] : t); at = hole(e, []) || at; });
  const del = () => edit(() => { if (get(at) === null && at.length) at = at.slice(0, -1); set(at, null); });
  const go = () => { if (won) return; if (!K.full(e)) { res = null; tries++; msg = 'Il reste une place vide.'; return draw(); } res = K.tryOut(task, e); msg = res.msg; if (res.ok) { won = true; if (o.win) o.win(); } else tries++; draw(); };
  const show = () => { res = null; e = copy(task.sol); at = []; msg = 'Voici une solution : lance-la.'; seenSol = true; draw(); };
  const same = p => !won && p.length === at.length && p.every((k, j) => k === at[j]), pick = p => edit(() => { at = p; });
  const tree = (x, p) => (Array.isArray(x) ? h('span', { class: 'scop' + (same(p) ? ' sel' : '') }, tree(x[1], [...p, 1]), h('button', { class: 'scsign', disabled: won, text: x[0], 'aria-label': `Choisir la bulle ${K.text(x.map(y => (y === null ? '…' : y)))}`, onclick: () => pick(p) }), tree(x[2], [...p, 2])) : h('button', { class: 'scslot' + (x === 'r' ? ' rep' : x === null ? ' empty' : '') + (same(p) ? ' sel' : ''), disabled: won, text: x === null ? '' : x === 'r' ? 'réponse' : typeof x === 'string' ? x.slice(1) : String(x), 'aria-label': x === null ? 'Place vide. Choisir cette place' : `Choisir ${name(x)}`, onclick: () => pick(p) }));
  const draw = () => {
    const used = flat(e), left = {}, ok = !!(res && res.ok), free = t => { left[t] = (left[t] || 0) + 1; return used.filter(x => x === t).length >= left[t]; };
    root.replaceChildren(...[h('p', { class: 'alsay', html: T(task.say) }), h('span', { class: 'scr', html: T(K.code([{ ask: task.ask || K.ASK.ask }], { flag: false })).replace(/^<span class="scr">|<\/span>$/g, '') }), h('div', { class: 'scsay', role: 'group', 'aria-label': 'Bloc dire' }, h('span', { text: 'dire' }), tree(e, [])),
      h('table', { class: 'sctab' }, h('tr', {}, h('th', { text: 'On saisit' }), task.tests.map(n => h('td', { text: String(n) }))), h('tr', {}, h('th', { text: 'Il doit dire' }), task.tests.map(n => h('td', { text: K.n(K.val(task.sol, n)) }))), h('tr', { class: 'got' }, h('th', { text: 'Il dit' }), task.tests.map((n, j) => h('td', { class: res ? (res.rows[j].ok ? 'ok' : 'ko') : '', text: res ? K.n(res.rows[j].got) : '…' })))),
      won ? null : h('div', { class: 'scpal pieces' }, task.pieces.map(t => h('button', { class: ['+', '−', '×'].includes(t) ? 'scop' : 'scslot' + (t === 'r' ? ' rep' : ''), disabled: free(t), 'aria-label': `Placer ${name(t)}`, html: ['+', '−', '×'].includes(t) ? `<b> </b> ${t} <b> </b>` : t === 'r' ? 'réponse' : typeof t === 'string' ? t.slice(1) : String(t), onclick: () => add(t) }))),
      won ? null : h('div', { class: 'alrun' }, h('button', { class: 'btn', text: '▶ Lancer', onclick: go }), tries >= C.TRIES && !seenSol ? h('button', { class: 'btn alt sq', 'aria-label': 'Voir une solution', text: '💡', onclick: show }) : null, h('button', { class: 'btn alt sq', 'aria-label': 'Vider la place choisie', text: '⌫', disabled: e === null, onclick: del }), h('button', { class: 'btn alt sq', 'aria-label': 'Recommencer au début', text: '↺', onclick: () => edit(() => { e = copy(task.prog); at = hole(e, []) || []; }) })),
      h('p', { class: 'msg ' + (ok ? 'ok' : res ? 'ko' : ''), role: 'status', text: T(msg ? (ok ? '✅ ' : res ? '❌ ' : '') + msg : hole(e, []) ? 'Touche une pièce pour la placer.' : 'Touche ce qu’il faut changer.') }),
      ].filter(Boolean));
  };
  at = hole(e, []) || []; draw(); return root;
};

/* ---------- Jeu « Les blocs mélangés » (5e) ---------- */
UI.screens.manipAlgoMix = function (id, idx, n = 0) {
  const h = UI.h, game = UI.fracGame(id, idx), N = MixGames.ROUNDS, last = n + 1 >= N, foot = h('div', { class: 'row' });
  const win = () => foot.replaceChildren(h('button', { class: 'btn big', text: last ? 'Terminer' : 'Figure suivante ➜', onclick: () => (last ? game.win('Bravo : tu sais remettre un programme dans l’ordre\u00a0!') : UI.go('manipAlgoMix', id, idx, n + 1)) }));
  UI.show(h('div', { class: 'lp alq' }, game.head(), h('p', { class: 'count', text: `Figure ${n + 1} / ${N}` }), UI.scrLab(MixGames.level(n), { win }), foot));
};
