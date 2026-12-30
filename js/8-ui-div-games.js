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
