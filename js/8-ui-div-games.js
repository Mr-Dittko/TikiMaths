/* ===== 8 · UI JEU « LA CHAÎNE DES NOMBRES » (6e) : toucher un multiple ou un diviseur du dernier nombre. Règles et vérifications dans 2-div-games.js. ===== */
UI.screens.manipDivChain = function (id, idx) {
  const h = UI.h, G = ChainGames, C = CONFIG.DIV_GAMES, game = UI.fracGame(id, idx), T = s => DivKit.tie(s), R = G.rounds();
  let won = 0, chain = [], end = null, bad = 0, help = false;
  const start = () => { chain = [R[won].start]; end = null; bad = 0; help = false; draw(); };
  const touch = n => { end = G.check(chain, n); if (end.ok) { chain.push(n); help = false; } else bad++; draw(); };
  const undo = () => { chain.pop(); end = null; help = false; draw(); };
  const draw = () => {
    const t = R[won], done = chain.length >= t.goal, last = chain[chain.length - 1], can = G.next(chain), stuck = !can.length;
    const cell = n => { const used = chain.includes(n), now = n === last; return h('button', { class: (now ? 'now' : used ? 'on' : '') + (help && can.includes(n) ? ' can' : ''), text: String(n), disabled: used, 'aria-label': `${n}${now ? ', dernier nombre' : used ? ', déjà utilisé' : ''}`, onclick: () => touch(n) }); };
    const say = end ? (end.ok ? '✅ ' : '❌ ') + end.why : 'Chaque nombre ne sert qu’une fois.';
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length} · Chaîne : ${chain.length} / ${t.goal} nombres` }),
      h('p', { class: 'prompt', html: T(stuck ? `Aucun nombre possible après <strong>${last}</strong>.` : `Touche un multiple ou un diviseur de <strong>${last}</strong>.`) }),
      h('div', { class: 'garden chain', role: 'group', 'aria-label': `Nombres de 1 à ${C.MAX}` }, Array.from({ length: C.MAX }, (_, i) => cell(i + 1))),
      h('p', { class: 'count', text: `${chain.length > C.TRAIL ? '… → ' : ''}${chain.slice(-C.TRAIL).join(' → ')}` }),
      h('p', { class: 'msg ' + (end ? (end.ok ? 'ok' : 'ko') : ''), role: 'status', text: T(say) }),
      done ? h('p', { text: stuck ? 'Objectif atteint !' : 'Objectif atteint ! Tu peux encore allonger ta chaîne.' }) : stuck ? h('p', { text: 'Retire le dernier nombre, puis choisis un autre chemin.' }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: () => { if (won + 1 >= R.length) return game.win('Tu sais trouver des multiples et des diviseurs\u00a0!'); won++; start(); } })
        : h('div', { class: 'plbtns gdbtns' }, h('button', { class: 'btn alt', text: 'Retirer le dernier', disabled: chain.length < 2, onclick: undo }), bad >= C.TRIES ? h('button', { class: 'btn alt', text: 'Aide', disabled: help || stuck, onclick: () => { help = true; end = null; draw(); } }) : null)));
  };
  start();
};
/* ===== JEU « LE CHIFFRE CACHÉ » (5e) : cocher tous les chiffres possibles, puis valider ===== */
UI.screens.manipDivHidden = function (id, idx) {
  const h = UI.h, G = HiddenGames, C = CONFIG.DIV_GAMES, game = UI.fracGame(id, idx), T = s => DivKit.tie(s), R = G.rounds();
  let won = 0, picks = [], end = null, bad = 0, help = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais utiliser les critères de 3 et de 9\u00a0!'); won++; picks = []; end = null; bad = 0; help = false; draw(); };
  const draw = () => {
    const t = R[won], done = end && end.ok;
    const key = d => { const on = picks.includes(d); return h('button', { class: on ? 'now' : '', text: String(d), disabled: done, 'aria-pressed': String(on), onclick: () => { picks = on ? picks.filter(x => x !== d) : [...picks, d].sort((a, b) => a - b); end = null; draw(); } }); };
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(`Touche tous les chiffres possibles pour que ce nombre soit <strong>${G.goal(t)}</strong>.`) }),
      h('p', { class: 'hidnum', 'aria-label': `Nombre : ${G.show(t, ' chiffre caché ')}`, text: G.show(t) }),
      h('div', { class: 'garden chain five', role: 'group', 'aria-label': 'Chiffres de 0 à 9' }, Array.from({ length: 10 }, (_, d) => key(d))),
      h('p', { class: 'msg ' + (end ? (end.ok ? 'ok' : 'ko') : ''), role: 'status', text: T(end ? (end.ok ? '✅ ' : '❌ ') + end.why : 'Il peut y avoir un ou plusieurs chiffres.') }),
      done ? h('p', { text: T(`Nombres possibles : ${G.good(t).map(d => G.show(t, d)).join(' ; ')}`) }) : help ? h('p', { text: T(G.help(t)) }) : null,
      done ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next })
        : h('div', { class: 'plbtns gdbtns' }, bad >= C.HIDDEN_TRIES ? h('button', { class: 'btn alt', text: 'Aide', disabled: help, onclick: () => { help = true; end = null; draw(); } }) : null,
          h('button', { class: 'btn', text: 'Valider', disabled: !picks.length, onclick: () => { end = G.check(t, picks); if (!end.ok) bad++; draw(); } }))));
  };
  draw();
};
/* ===== JEU « L'ARBRE À FACTEURS » (4e) : choisir un nombre au bout d'une branche, écrire un de ses facteurs ===== */
UI.screens.manipDivTree = function (id, idx) {
  const h = UI.h, G = TreeGames, game = UI.fracGame(id, idx), T = s => DivKit.tie(s), R = G.rounds();
  let won = 0, miss = 0, tree = [R[0]], sel = '', text = '', end = null, over = false;
  const next = () => { if (won + 1 >= R.length) return game.win('Tu sais décomposer un nombre en facteurs premiers\u00a0!'); won++; miss = 0; tree = [R[won]]; sel = ''; text = ''; end = null; over = false; draw(); };
  const cut = () => { end = G.cut(tree, sel, +text); text = ''; if (end.ok) miss = 0; else if (++miss >= CONFIG.DIV_GAMES.TREE_TRIES && !DivKit._prime(G.at(tree, sel)[0])) end.why += ' Essaie 2, 3, 5, 7, 11 ou 13.'; if (end.ok) sel = null; draw(); };
  const draw = () => {
    const L = G.leaves(tree), cur = sel === null ? null : G.at(tree, sel)[0];
    const press = k => { text = k === '⌫' ? text.slice(0, -1) : (text + k).replace(/^0+(?=\d)/, '').slice(0, 3); end = null; draw(); };
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manche ${won + 1} / ${R.length}` }),
      h('p', { class: 'prompt', html: T(over ? `<strong>${tree[0]}</strong> est décomposé.` : cur === null ? 'Touche un nombre à casser, ou termine.' : `Écris un facteur pour casser <strong>${cur}</strong>.`) }),
      tree.length > 1 ? h('div', { class: 'treebox', html: UI.geoHtml(DivKit.tree(tree).geo) }) : null,
      over ? null : h('div', { class: 'treeleaves', role: 'group', 'aria-label': 'Nombres au bout des branches' }, L.map(([p, n]) => h('button', { class: 'choice' + (p === sel ? ' selected' : ''), 'aria-pressed': String(p === sel), text: String(n), onclick: () => { sel = p; text = ''; end = null; draw(); } }))),
      over || cur === null ? null : h('p', { class: 'treeline', role: 'status', text: T(`${cur} = ${text || '…'} × ■`) }),
      over || cur === null ? null : h('div', { class: 'treepad' }, [...'01234⌫56789'].map(k => h('button', { class: 'choice', text: k, 'aria-label': k === '⌫' ? 'Effacer' : k, onclick: () => press(k) })), h('button', { class: 'choice go', text: 'OK', disabled: !text, onclick: cut })),
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: T((end.ok ? '✅ ' : '❌ ') + end.why) }) : null,
      over ? h('p', { text: 'Un autre arbre donne les mêmes facteurs.' }) : null,
      over ? h('button', { class: 'btn big', text: won + 1 >= R.length ? 'Terminer' : 'Manche suivante', onclick: next })
        : h('div', { class: 'plbtns treebtns' }, h('button', { class: 'btn alt', text: 'Recommencer', disabled: tree.length < 2, onclick: () => { tree = [R[won]]; sel = ''; text = ''; end = null; draw(); } }),
          h('button', { class: 'btn', text: 'Tout est premier', onclick: () => { end = G.done(tree); over = end.ok; if (!over) sel = null; draw(); } }))));
  };
  draw();
};
