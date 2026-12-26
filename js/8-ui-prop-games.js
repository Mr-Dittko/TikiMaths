/* ===== 8 · UI JEUX « PROPORTIONNALITÉ » : on touche des boutons (pas de glisser). Les règles sont dans 2-prop-games.js. ===== */

// ---------- Le détecteur de proportionnalité ----------
UI.screens.manipDetector = function (id, idx) {
  const h = UI.h, G = PropGames, C = CONFIG.PROP_GAMES, game = UI.fracGame(id, idx);
  let deck = G.deck(), i = 0, good = 0, answer = null;
  const restart = () => { deck = G.deck(); i = good = 0; answer = null; draw(); };
  const end = () => {
    if (good >= C.PASS) return game.win(`${good} cartes justes sur ${C.CARDS} : bien vu !`);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'prompt', text: `${good} justes sur ${C.CARDS}. Il en faut ${C.PASS}.` }),
      h('button', { class: 'btn big', text: 'Recommencer', onclick: restart })));
  };
  const draw = () => {
    const c = deck[i], ok = answer === c.kind, label = G.KINDS.find(k => k[0] === c.kind)[1];
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Carte ${i + 1} / ${C.CARDS} · justes : ${good}` }),
      h('p', { class: 'prompt', text: c.format === 'text' ? c.text : c.format === 'table' ? 'Ce tableau représente-t-il une situation de proportionnalité ?' : 'Ce graphique représente-t-il une situation de proportionnalité ?' }),
      c.figure ? UI.figure(c.figure) : null,
      answer === null ? h('div', { class: 'choices', role: 'group' }, G.KINDS.map(([k, text]) => h('button', { class: 'choice', text, onclick: () => { answer = k; if (k === c.kind) good++; draw(); } })))
        : [h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: `${ok ? '✅' : '❌'} ${label}. ${c.why}` }),
          h('button', { class: 'btn big', text: i + 1 < C.CARDS ? 'Carte suivante' : 'Terminer', onclick: () => { if (i + 1 >= C.CARDS) return end(); i++; answer = null; draw(); } })]));
  };
  draw();
};

// ---------- La recette au ratio ----------
UI.screens.manipRecipe = function (id, idx) {
  const h = UI.h, G = PropGames, C = CONFIG.PROP_GAMES, game = UI.fracGame(id, idx);
  let solved = 0, t = G.recipe(), s = 0, w = 0, ml = C.STEP_ML, over = false, msg = '';
  const next = () => { t = G.recipe(t); s = w = 0; ml = C.STEP_ML; over = false; msg = ''; draw(); };
  const step = (label, value, minus, plus) => h('div', { class: 'stepper', role: 'group', 'aria-label': label },
    h('button', { class: 'btn alt', 'aria-label': `${label} : moins`, text: '−', disabled: over, onclick: () => { minus(); msg = ''; draw(); } }),
    h('p', { text: value }),
    h('button', { class: 'btn alt', 'aria-label': `${label} : plus`, text: '+', disabled: over, onclick: () => { plus(); msg = ''; draw(); } }));
  const parts = n => `${n} part${n > 1 ? 's' : ''}`;
  const check = () => {
    const r = G.recipeCheck(t, s, w, ml), total = (s + w) * ml;
    if (r.ok) { solved++; over = true; msg = `✅ ${s} × ${ml} = ${s * ml} mL de sirop, ${w} × ${ml} = ${w * ml} mL d’eau.`; }
    else msg = r.why === 'empty' ? 'Il faut du sirop et de l’eau.' : r.why === 'ratio' ? `Le ratio n’est pas ${t[0]} : ${t[1]}. Change le nombre de parts.` : `Le ratio est bon, mais tu obtiens ${total} mL au lieu de ${t[2]} mL.`;
    draw();
  };
  const draw = () => {
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Recettes réussies : ${solved} / ${C.RECIPE_ROUNDS}` }),
      h('p', { class: 'prompt', text: `Prépare ${t[2]} mL de boisson. Ratio sirop : eau = ${t[0]} : ${t[1]}.` }),
      s + w ? h('div', { class: 'gbar', role: 'img', 'aria-label': `${parts(s)} de sirop et ${parts(w)} d’eau` }, Array.from({ length: s + w }, (_, i) => h('i', { class: i < s ? 'a' : 'b' }))) : h('div', { class: 'gbar', role: 'img', 'aria-label': 'Verre vide' }, h('i')),
      step('Sirop', `Sirop : ${parts(s)}`, () => { s = Math.max(0, s - 1); }, () => { s = Math.min(C.MAX_PARTS, s + 1); }),
      step('Eau', `Eau : ${parts(w)}`, () => { w = Math.max(0, w - 1); }, () => { w = Math.min(C.MAX_PARTS, w + 1); }),
      step('Volume d’une part', `1 part = ${ml} mL`, () => { ml = Math.max(C.STEP_ML, ml - C.STEP_ML); }, () => { ml = Math.min(C.MAX_ML, ml + C.STEP_ML); }),
      h('p', { class: 'msg ' + (over ? 'ok' : 'ko'), role: 'status', text: msg }),
      over ? h('button', { class: 'btn big', text: solved >= C.RECIPE_ROUNDS ? 'Terminer' : 'Recette suivante', onclick: () => (solved >= C.RECIPE_ROUNDS ? game.win('Des recettes bien dosées !') : next()) })
        : h('button', { class: 'btn big', text: 'Valider', onclick: check })));
  };
  draw();
};

// ---------- Aligne la droite ----------
UI.screens.manipAim = function (id, idx) {
  const h = UI.h, G = PropGames, C = CONFIG.PROP_GAMES, game = UI.fracGame(id, idx), third = state.settings.grade === 4;
  let solved = 0, t = G.target(third), a = 0, shown = 0, hit = false, tried = false;   // a : coefficient choisi ; shown : droite tracée au dernier « Valider »
  const num = v => String(v).replace('-', '−').replace('.', ',');
  const draw = () => {
    const graph = { xl: 'x', yl: 'y', xmax: 5, xs: 1, ymin: third ? -20 : 0, ymax: 20, ys: 5, lines: [[[0, 0], G.end(shown)]], pts: [[t.x, t.y]] };
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Droites alignées : ${solved} / ${C.AIM_ROUNDS}` }),
      h('p', { class: 'prompt', text: `Fais passer la droite par A(${t.x}\u00a0;\u00a0${num(t.y)}).` }),
      UI.figure({ m: 'draw', graph }),
      h('p', { class: 'gname', text: third ? `f(x) = ${num(a)}x` : `Coefficient : ${num(a)}` }),
      h('div', { class: 'g-row four' }, [-1, -0.5, 0.5, 1].map(k => h('button', { class: 'btn alt', 'aria-label': `Coefficient ${k > 0 ? 'plus' : 'moins'} ${num(Math.abs(k))}`, text: (k > 0 ? '+' : '−') + num(Math.abs(k)),
        disabled: hit || a + k > C.A_MAX || a + k < (third ? -C.A_MAX : 0), onclick: () => { a += k; draw(); } }))),
      hit ? null : h('button', { class: 'btn big', text: 'Valider', onclick: () => { shown = a; tried = true; hit = a === t.a; if (hit) solved++; draw(); } }),
      !hit && tried ? h('p', { class: 'msg', role: 'status', text: `Avec ${num(shown)}, la droite passe par (${t.x}\u00a0;\u00a0${num(shown * t.x)}). Il faut ${num(t.y)}.` }) : null,
      hit ? h('p', { class: 'msg ok', role: 'status', text: `✅ ${num(a)} × ${t.x} = ${num(t.y)}.` }) : null,
      hit ? h('button', { class: 'btn big', text: solved >= C.AIM_ROUNDS ? 'Terminer' : 'Point suivant', onclick: () => { if (solved >= C.AIM_ROUNDS) return game.win('Des droites bien alignées !'); t = G.target(third, t); a = 0; shown = 0; hit = false; tried = false; draw(); } }) : null));
  };
  draw();
};
