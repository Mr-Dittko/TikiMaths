/* ===== 8 · UI JEU « LA MACHINE À NOMBRES » (fonctions) : envoyer des nombres, observer, choisir la formule. Missions dans 2-fonc-games.js. ===== */
UI.screens.manipFoncMachine = function (id, idx) {
  const h = UI.h, G = FoncGames, C = CONFIG.FONC_GAMES, T = s => FoncKit.tie(s).replace(/ (?=[+−×=])|(?<=[+−×=]) /g, '\u00a0'), game = UI.fracGame(id, idx);
  let solved = 0, t = G.mission(), sent = [], choose = false, end = null;
  const next = () => { if (solved >= C.ROUNDS) return game.win('Tu sais retrouver une formule à partir de ses valeurs !'); t = G.mission(end.ok ? t : { ...t, round: t.round - 1 }); sent = []; choose = false; end = null; draw(); };
  const draw = () => {
    const last = sent[sent.length - 1], cell = v => h('td', { text: v === undefined ? '…' : String(v) }), cols = Array.from({ length: C.TRIES }, (_, i) => sent[i]);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Formules trouvées : ${solved} / ${C.ROUNDS}` }),
      h('div', { class: 'fmach', role: 'img', 'aria-label': last === undefined ? 'Machine : elle attend un nombre' : `Entrée ${last}, sortie ${t.good.f(last)}` }, h('b', { class: 'fio', text: last === undefined ? 'x' : String(last) }), h('span', { class: 'farr', text: '➜' }), h('span', { class: 'fbox', text: end ? T(t.good.s) : '⚙️ ?' }), h('span', { class: 'farr', text: '➜' }), h('b', { class: 'fio out', text: last === undefined ? '?' : String(t.good.f(last)) })),
      h('table', { class: 'thtab valtab' }, h('tr', {}, h('th', { scope: 'row', text: 'Entrée x' }), cols.map(cell)), h('tr', {}, h('th', { scope: 'row', text: 'Sortie' }), cols.map(x => cell(x === undefined ? undefined : t.good.f(x))))),
      end ? null : h('p', { class: 'prompt', text: choose ? 'Quelle est la formule de la machine ?' : !sent.length ? 'Envoie un nombre dans la machine.' : 'Envoie un autre nombre, ou choisis la formule.' }),
      end || choose ? null : h('div', { class: 'g-row four', role: 'group', 'aria-label': 'Nombres à envoyer' }, t.inputs.map(x => h('button', { class: 'choice', disabled: sent.includes(x), text: String(x), 'aria-label': `Envoyer ${x}`, onclick: () => { sent.push(x); choose = sent.length >= C.TRIES; draw(); } }))),
      !end && choose ? h('div', { class: 'choices short', role: 'group' }, t.list.map((g, k) => h('button', { class: 'choice', text: T(g.s), onclick: () => { end = G.pick(t, k, sent); if (end.ok) solved++; draw(); } }))) : null,
      !end && !choose && sent.length ? h('button', { class: 'btn alt', text: 'Je connais la formule', onclick: () => { choose = true; draw(); } }) : null,
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: (end.ok ? '✅ ' : '❌ ') + T(end.why) }) : null,
      end ? h('button', { class: 'btn big', text: !end.ok ? 'Nouvelle machine' : solved >= C.ROUNDS ? 'Terminer' : 'Machine suivante', onclick: next }) : null));
  };
  draw();
};
// « Image ou antécédent ? » (3e) : dix cartes, écran commun UI.pythCards
UI.screens.manipFoncIa = function (id, idx) {
  UI.pythCards(id, idx, { make: () => FoncGames.iaDeck(), why: c => FoncGames.iaWhy(c), min: CONFIG.FONC_GAMES.IA_MIN, label: 'Image ou antécédent', count: 'Réussites',
    K: [['I', 'l’image de'], ['A', 'un antécédent de']],
    win: (n, N) => `Cartes réussies : ${n} sur ${N} !`, lost: (n, N) => `Cartes réussies : ${n} sur ${N}.`, hint: 'Cherche d’abord le nombre de départ. C’est un antécédent du résultat. Le résultat est son image.' });
};
// « À chaque droite sa fonction » (3e)
UI.screens.manipFoncLine = function (id, idx) {
  UI.pythCards(id, idx, { make: () => FoncGames.lineDeck(), why: c => FoncGames.lineWhy(c), min: CONFIG.FONC_GAMES.LINE_MIN, label: 'Choix de la droite', count: 'Réussites',
    K: [['0', '(d₁)'], ['1', '(d₂)'], ['2', '(d₃)']],
    win: (n, N) => `Droites trouvées : ${n} sur ${N} !`, lost: (n, N) => `Droites trouvées : ${n} sur ${N}.`, hint: 'Commence par b : où la droite coupe-t-elle l’axe vertical ? Regarde ensuite a : la droite monte-t-elle ou descend-elle ?' });
};
