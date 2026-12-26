/* ===== 8 · UI JEUX « NOMBRES RELATIFS » : on touche des boutons (pas de glisser). Les missions sont dans 2-rel-games.js.
   L'élève répond d'abord ; le résultat (dessin complet) n'est montré qu'après une bonne réponse. ===== */

// Déroulé commun : compteur, consigne, zone de réponse, « Valider », puis mission suivante
UI.relGame = function (id, idx, G) {
  const h = UI.h, game = UI.fracGame(id, idx), N = CONFIG.REL_GAMES.ROUNDS;
  let solved = 0, t = G.make(), s = G.start(), msg = '', over = false, right = false;
  const draw = () => {
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Missions réussies : ${solved} / ${N}` }),
      h('p', { class: 'prompt', text: t.text }),
      G.body(t, s, over, patch => { s = Object.assign({}, s, patch); msg = ''; draw(); }, value => answer(value)),
      msg ? h('p', { class: 'msg ' + (right ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over ? h('button', { class: 'btn big', text: !right ? 'Nouvelle question' : solved >= N ? 'Terminer' : 'Mission suivante', onclick: () => { if (solved >= N) return game.win(G.done); t = G.make(t); s = G.start(); msg = ''; over = false; draw(); } })
        : G.check ? h('button', { class: 'btn big', text: 'Valider', onclick: () => answer() }) : null));
  };
  const answer = value => {
    const r = G.check ? G.check(t, s) : G.pick(t, value);
    right = r.ok;
    if (r.ok) { solved++; over = true; msg = `✅ ${r.why}`; } else { msg = `❌ ${r.why}`; over = !!G.once; }   // once : une seule réponse par question
    draw();
  };
  draw();
};

// Rangée de boutons de déplacement
UI.relMoves = (moves, over) => UI.h('div', { class: 'g-row ' + (moves.length === 4 ? 'four' : 'three') }, moves.map(([text, label, run, off]) =>
  UI.h('button', { class: 'btn alt', text, 'aria-label': label, disabled: over || off, onclick: run })));

UI.screens.manipRelAxis = function (id, idx) {
  const n = v => RelKit._n(v);
  UI.relGame(id, idx, {
    done: 'Les opposés et la distance à zéro n’ont plus de secret !',
    make: prev => RelGames.axis(prev), start: () => ({ a: 0 }),
    body: (t, s, over, set) => [
      UI.figure({ m: 'draw', axis: { min: -6, max: 6, step: 0.5, pts: over ? [{ x: s.a, l: 'A' }, ...(s.a ? [{ x: -s.a, l: 'A′' }] : [])] : [{ x: s.a, l: 'A' }], jumps: over && s.a ? [[0, s.a], [0, -s.a]] : null } }),
      UI.relMoves([-1, -0.5, 0.5, 1].map(k => [(k > 0 ? '+' : '') + n(k), `Déplacer A de ${n(k)}`, () => set({ a: s.a + k }), Math.abs(s.a + k) > 6]), over),
      over ? UI.h('p', { class: 'count', text: `A = ${n(s.a)} · opposé : ${n(-s.a)} · distance à zéro : ${n(Math.abs(s.a))}` }) : null],
    check: (t, s) => ({ ok: s.a === t.a, why: s.a === t.a ? t.why : 'Pas à cet endroit. Compte les graduations depuis 0.' })
  });
};

UI.screens.manipRelPlane = function (id, idx) {
  const step = (s, set, k, d, text, label) => [text, label, () => set({ [k]: s[k] + d }), Math.abs(s[k] + d) > 5];
  UI.relGame(id, idx, {
    done: 'Tu places les points sans te tromper d’axe !',
    make: prev => RelGames.plane(prev), start: () => ({ x: 0, y: 0 }),
    body: (t, s, over, set) => [
      UI.figure({ m: 'draw', plane: { r: 5, guide: over, pts: [{ x: s.x, y: s.y, l: 'M' }] } }),
      UI.relMoves([step(s, set, 'x', -1, '←', 'Vers la gauche'), step(s, set, 'x', 1, '→', 'Vers la droite'), step(s, set, 'y', -1, '↓', 'Vers le bas'), step(s, set, 'y', 1, '↑', 'Vers le haut')], over)],
    check: (t, s) => ({ ok: s.x === t.x && s.y === t.y, why: RelGames.planeWhy(t, s.x, s.y) })
  });
};

UI.screens.manipRelMove = function (id, idx) {
  const n = v => RelKit._n(v);
  UI.relGame(id, idx, {
    done: 'Ajouter et soustraire, c’est se déplacer !',
    make: prev => RelGames.move(prev), start: () => ({ p: 0 }),
    body: (t, s, over, set) => [
      UI.figure({ m: 'draw', axis: { min: -12, max: 12, step: 1, every: 4, pts: [{ x: s.p, l: n(s.p) }], jumps: over ? [[0, t.a], [t.a, t.r]] : null } }),
      UI.relMoves([-5, -1, 1, 5].map(k => [(k > 0 ? '+' : '') + n(k), `Déplacer le point de ${n(k)}`, () => set({ p: s.p + k }), Math.abs(s.p + k) > 12]), over)],
    check: (t, s) => ({ ok: s.p === t.r, why: s.p === t.r ? `${t.why} Arrivée : ${n(t.r)}.` : 'Pas encore. Fais le trajet à partir de 0, en deux temps.' })
  });
};

UI.screens.manipRelSquare = function (id, idx) {
  const n = v => RelKit._n(v);
  UI.relGame(id, idx, {
    done: 'Les parenthèses ne te piègent plus !', once: true,
    make: prev => RelGames.square(prev), start: () => ({}),
    body: (t, s, over, set, pick) => over
      ? [UI.h('p', { class: 'gname', text: `(−${t.a})² = ${n(t.a * t.a)}` }), UI.h('p', { class: 'gname', text: `−${t.a}² = ${n(-t.a * t.a)}` }),
        UI.figure({ m: 'draw', axis: { min: -2 * t.a * t.a, max: 2 * t.a * t.a, step: t.a * t.a, pts: [{ x: -t.a * t.a, l: `−${t.a}²` }, { x: t.a * t.a, l: `(−${t.a})²` }] } })]
      : UI.h('div', { class: 'choices', role: 'group' }, t.choices.map(v => UI.h('button', { class: 'choice', text: n(v), onclick: () => pick(v) }))),
    pick: (t, v) => ({ ok: v === t.value, why: v === t.value ? t.why : RelGames.squareWhy(t, v) })
  });
};
