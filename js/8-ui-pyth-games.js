/* ===== 8 · UI JEUX PYTHAGORE : « Touche l’hypoténuse ! », « Addition ou soustraction ? » et « Théorème ou Réciproque ? » : le doigt choisit un côté du triangle. Triangles dans 2-pyth-games.js. ===== */
UI.screens.manipPythHyp = function (id, idx) {
  UI.touchSide(id, idx, { N: CONFIG.PYTH_GAMES.STREAK, make: t => PythGames.tri(t), good: () => 0, ask: () => 'Touche l’hypoténuse de ce triangle rectangle.', why: (t, i) => PythGames.why(t, i), win: 'Tu repères l’hypoténuse dans toutes les positions !', arrow: true });
};
// Toucher le bon côté d'un triangle rectangle. o : { N réussites de suite, make(précédent) → triangle, good(t) → n° du côté juste, ask(t), why(t, côté), win, arrow = flèche de l'angle droit après une erreur }
UI.touchSide = function (id, idx, o) {
  const h = UI.h, G = PythGames, game = UI.fracGame(id, idx), N = o.N, V = PythKit.VIEW;
  let streak = 0, t = o.make(), pick = -1, msg = '';
  const next = () => { if (streak >= N) return game.win(o.win); t = o.make(t); pick = -1; msg = ''; draw(); };
  const choose = i => {
    if (pick >= 0) return;
    if (i < 0) { msg = 'Touche le milieu d’un côté.'; return draw(); }
    const ok = i === o.good(t); pick = i; streak = ok ? streak + 1 : 0; msg = (ok ? '✅ ' : '❌ ') + o.why(t, i); draw();
  };
  const draw = () => {
    const over = pick >= 0, box = h('div', { class: 'pygame' + (over ? ' over' : ''), html: UI.methodBarHtml(PythKit.triFig({ ...t, pick: over ? pick : undefined, good: o.good(t), arrow: !!o.arrow && over && pick > 0 })), onclick: e => {
      const svg = box.querySelector('svg'), r = svg.getBoundingClientRect(), k = Math.min(r.width / V.W, r.height / V.H);   // le dessin est centré dans son cadre
      choose(G.touch(t, (e.clientX - r.left - (r.width - k * V.W) / 2) / k, (e.clientY - r.top - (r.height - k * V.H) / 2) / k)); } });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Réussites de suite : ${streak} / ${N}` }),
      h('p', { class: 'prompt', text: o.ask(t) }), box,
      over ? null : h('div', { class: 'sr', role: 'group', 'aria-label': 'Côtés du triangle' }, [1, 0, 2].map(i => h('button', { 'aria-label': `Côté ${G.name(t, i)}`, text: G.name(t, i), onclick: () => choose(i) }))),   // lecteur d'écran et clavier
      msg ? h('p', { class: 'msg ' + (pick === o.good(t) ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over ? h('button', { class: 'btn big', text: streak >= N ? 'Terminer' : 'Triangle suivant', onclick: next }) : null));
  };
  draw();
};

// ---------- Dix cartes à trier avec deux boutons : « Théorème ou Réciproque ? » et « Addition ou soustraction ? » ----------
// o : { make → cartes { k, t, fig, back, lines }, K : [[k, nom, sous-titre]], label, why(c), win(n, sur), lost(n, sur), hint, min } ; `pre` d'une carte = calculs montrés avant la réponse
UI.pythCards = function (id, idx, o) {
  const h = UI.h, game = UI.fracGame(id, idx), MIN = o.min || CONFIG.PYTH_GAMES.SORT_MIN;
  let deck, i, good, pick;
  const start = () => { deck = o.make(); i = 0; good = 0; pick = null; draw(); };
  const next = () => { i++; pick = null; draw(); };
  const draw = () => {
    if (i >= deck.length) {
      if (good >= MIN) return game.win(o.win(good, deck.length));
      return UI.refresh(h('div', { class: 'lp' }, game.head(), h('p', { class: 'prompt', text: `${o.lost(good, deck.length)} Il en faut ${MIN}.` }),
        h('p', { text: o.hint }), h('button', { class: 'btn big', text: 'Recommencer', onclick: start })));
    }
    const c = deck[i], ok = pick === c.k, fig = pick && !ok && c.back || c.fig;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Carte ${i + 1} / ${deck.length} · ${o.count} : ${good}` }),
      h('div', { class: 'pycard' }, h('p', { class: 'prompt', text: c.t }), fig ? UI.figure(fig) : null, c.tab ? h('div', { html: c.tab }) : null, (c.pre || []).map(t => h('div', { class: 'pycalc', text: t }))),
      h('div', { class: 'pysort' + (o.K.length > 2 ? ' three' : ''), role: 'group', 'aria-label': o.label }, o.K.map(([k, name, sub]) => h('button', { class: 'choice' + (pick ? (k === c.k ? ' correct' : k === pick ? ' wrong' : '') : ''), disabled: !!pick, onclick: () => { pick = k; if (k === c.k) good++; draw(); } }, h('strong', { text: name }), sub ? h('small', { text: sub }) : null))),
      pick ? h('div', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status' }, h('div', { text: (ok ? '✅ ' : '❌ ') + o.why(c) }), (c.lines || []).map(t => h('div', { class: 'pycalc', text: t }))) : null,
      pick ? h('button', { class: 'btn big', text: i === deck.length - 1 ? 'Voir le résultat' : 'Carte suivante', onclick: next }) : null));
  };
  start();
};
UI.screens.manipPythSort = function (id, idx) {
  UI.pythCards(id, idx, { make: () => PythGames.deck(), why: c => PythGames.sortWhy(c), label: 'Théorème ou réciproque', count: 'Bien triées',
    K: [['T', 'Théorème', 'je calcule une longueur'], ['R', 'Réciproque', 'je teste l’angle droit']],
    win: (n, N) => `${n} cartes bien triées sur ${N} !`, lost: (n, N) => `Tu as bien trié ${n} cartes sur ${N}.`, hint: 'Regarde ce que tu connais : un angle droit et deux longueurs, ou trois longueurs ?' });
};
UI.screens.manipPythOps = function (id, idx) {
  UI.pythCards(id, idx, { make: () => PythGames.opDeck(), why: c => PythGames.opWhy(c), label: 'Addition ou soustraction', count: 'Réussites',
    K: [['A', '➕\nJ’additionne'], ['S', '➖\nJe soustrais']],
    win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Repère d’abord l’hypoténuse, en face de l’angle droit. Est-ce elle que tu cherches ?' });
};
