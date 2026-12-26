/* ===== 8 · UI JEUX « CALCUL LITTÉRAL » : on touche des boutons. Déroulé commun : UI.relGame. Missions dans 2-lit-games.js. ===== */

// Dessin des tuiles d'un groupe [x², x, nombres] : une couleur par signe
UI.litTiles = (groups, label) => UI.h('div', { class: 'ltiles', role: 'img', 'aria-label': label }, groups.map(g => UI.h('div', { class: 'lgroup' },
  g.flatMap((v, k) => Array.from({ length: Math.abs(v) }, () => UI.h('i', { class: `lt ${['sq', 'bar', 'one'][k]} ${v < 0 ? 'neg' : 'pos'}` }))))));
// Compteur − / + d'une sorte de tuiles
UI.litStep = (name, value, set, min, max, off) => UI.h('div', { class: 'g-row lstep' },
  UI.h('button', { class: 'btn alt', text: '−', 'aria-label': `Retirer : ${name}`, disabled: off || value <= min, onclick: () => set(value - 1) }),
  UI.h('span', { class: 'lval', text: `${name} : ${String(value).replace('-', '−')}` }),
  UI.h('button', { class: 'btn alt', text: '+', 'aria-label': `Ajouter : ${name}`, disabled: off || value >= max, onclick: () => set(value + 1) }));
UI.litChoices = (list, pick, off) => UI.h('div', { class: 'choices short', role: 'group' }, list.map(v => UI.h('button', { class: 'choice', text: v, disabled: off, onclick: () => pick(v) })));

UI.screens.manipLitTiles = function (id, idx) {
  const h = UI.h, G = LitGames;
  UI.relGame(id, idx, {
    done: 'Réduire, développer, factoriser : tu le vois avec les tuiles !',
    make: prev => G.tiles(prev), start: () => ({ x2: 0, x: 0, c: 0, f: -1 }),
    body: (t, s, over, set) => t.kind === 'count' ? [
      t.sides ? h('p', { class: 'gname', text: `Rectangle : ${t.sides[0]} sur ${t.sides[1]}` }) : UI.litTiles(t.groups, 'Tuiles de départ'),
      h('p', { class: 'muted small center', text: 'Ta réponse (rouge : négatif)' }),
      UI.litTiles([[s.x2, s.x, s.c]], 'Tes tuiles'),
      ...[['x²', 'x2'], ['x', 'x'], ['1', 'c']].map(([name, key]) => UI.litStep(name, s[key], v => set({ [key]: v }), -12, 12, over))
    ] : [
      UI.litTiles(t.groups, 'Tuiles à ranger en rectangle'),
      h('div', { class: 'g-row six' }, G.FACTORS.map((f, n) => h('button', { class: 'choice' + (s.f === n ? ' selected' : ''), 'aria-pressed': String(s.f === n), text: G.factorName(f), disabled: over, onclick: () => set({ f: n }) }))),
      h('p', { class: 'gname', text: `${G.FACTORS[s.f] ? G.factorName(G.FACTORS[s.f]) : '…'} × (${LitKit._p4([[s.x, 1], [s.c, 0]])})` }),
      UI.litStep('x', s.x, v => set({ x: v }), 0, 9, over), UI.litStep('1', s.c, v => set({ c: v }), 0, 9, over)],
    check: (t, s) => G.tilesCheck(t, s)
  });
};

UI.screens.manipLitDetect = function (id, idx) {
  const h = UI.h, G = LitGames, game = UI.fracGame(id, idx), N = CONFIG.REL_GAMES.ROUNDS;
  let solved = 0, t = G.detect(), signs = t.start, msg = '', over = false, right = false;
  const answer = r => { right = r.ok; over = true; if (r.ok) solved++; else if (t.kind === 'signs') signs = t.target; msg = (r.ok ? '✅ ' : '❌ ') + r.why; draw(); };
  const draw = () => {
    const body = t.kind === 'last'
      ? h('div', { class: 'lexpr' }, t.tokens.map(k => typeof k === 'string' ? h('span', { text: k }) : h('button', { class: 'choice lop', text: k.op, disabled: over, onclick: () => answer(G.detectPick(t, k.main)) })))
      : h('div', { class: 'lexpr' }, h('span', { text: t.head }), t.terms.map((term, n) => [
        h('button', { class: 'choice lop', text: signs[n] < 0 ? '−' : '+', 'aria-label': `Signe devant ${term}`, disabled: over, onclick: () => { signs = signs.map((v, k) => (k === n ? -v : v)); msg = ''; draw(); } }),
        h('span', { text: term })]));
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Missions réussies : ${solved} / ${N}` }),
      h('p', { class: 'prompt', text: t.text }), body,
      msg ? h('p', { class: 'msg ' + (right ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over ? h('button', { class: 'btn big', text: !right ? 'Nouvelle question' : solved >= N ? 'Terminer' : 'Mission suivante', onclick: () => { if (solved >= N) return game.win('Tu repères les opérations et les signes !'); t = G.detect(t); signs = t.start; msg = ''; over = false; draw(); } })
        : t.kind === 'signs' ? h('button', { class: 'btn big', text: 'Valider', onclick: () => answer(G.detectCheck(t, { signs })) }) : null));
  };
  draw();
};

UI.screens.manipLitGrid = function (id, idx) {
  const h = UI.h, G = LitGames;
  UI.relGame(id, idx, {
    done: 'La double distributivité n’a plus de secret !', once: true,
    make: prev => G.grid(prev), start: () => ({ k: 0 }),
    body: (t, s, over, set, pick) => {
      const cell = n => (t.kind === 'back' ? (over ? '' : t.cells[n]) || t.cells[n] : n < s.k || over ? t.steps[n].right : n === s.k ? '?' : '');
      const grid = h('div', { class: 'lgrid' }, h('span', { text: '×' }), t.cols.map(v => h('b', { text: v })),
        [0, 1].flatMap(r => [h('b', { text: t.rows[r] }), ...[0, 1].map(k => h('span', { class: 'lcell' + (t.kind === 'fill' && s.k === 2 * r + k && !over ? ' now' : ''), text: cell(2 * r + k) }))]));
      if (over) return [grid];
      if (t.kind === 'back') return [grid, UI.litChoices(t.choices, v => pick(v))];
      if (s.k < 4) return [grid, UI.litChoices(t.steps[s.k].choices, v => (v === t.steps[s.k].right ? set({ k: s.k + 1 }) : pick(null)))];
      return [grid, h('p', { class: 'gname', text: 'Réduis la grille :' }), UI.litChoices(t.reduce.choices, v => pick(v))];
    },
    pick: (t, v) => { const right = t.kind === 'back' ? t.right : t.reduce.right; return { ok: v === right, why: v === right ? t.why : v === null ? `On multiplie l’en-tête de la ligne par celui de la colonne, avec les signes. ${t.why}` : `Pas encore. ${t.why}` }; }
  });
};
