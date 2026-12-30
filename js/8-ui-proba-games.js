/* ===== 8 · UI JEU « PLACE L'ÉVÈNEMENT » (probabilités) : toucher le segment gradué pour placer l'évènement (ou les flèches), puis valider. Situations dans 2-proba-games.js. ===== */
UI.screens.manipProbaPlace = function (id, idx) {
  const h = UI.h, G = ProbaGames, C = CONFIG.PROBA_GAMES, game = UI.fracGame(id, idx), T = s => ProbaKit.tie(s);
  let won = 0, level = 0, s = G.situation(0), i = 0, pos = null, end = null;
  const set = v => { pos = Math.max(0, Math.min(s.div, v)); draw(); };
  const touch = ev => { const svg = ev.currentTarget.querySelector('svg'), r = svg.getBoundingClientRect(); set(Math.round(UI.probaAt((ev.clientX - r.left) / r.width) * s.div)); };
  const next = () => { pos = null; end = null; if (won >= C.GOAL) return game.win('Tu sais placer une probabilité entre 0 et 1 !'); if (++i >= s.ev.length) { level++; s = G.situation(level, s); i = 0; } draw(); };
  const draw = () => {
    const e = s.ev[i], shown = end ? i + 1 : i, pts = s.ev.slice(0, shown).map((x, k) => [x.at / s.div, 'ABC'[k]]), miss = end && !end.ok ? pos / s.div : null;
    const seg = UI.probaScaleHtml({ div: s.div, pts, words: level === 0, cur: !end && pos !== null ? pos / s.div : null, miss, big: true });
    const move = (t, l, d) => h('button', { class: 'btn alt', text: t, 'aria-label': l, onclick: () => set(pos === null ? (d > 0 ? 0 : s.div) : pos + d) });
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Évènements bien placés : ${won} / ${C.GOAL}` }), h('p', { text: T(s.t) }),
      h('p', { class: 'prompt', text: T(`${'ABC'[i]} : ${e.t}`) }),
      h('div', end ? { html: seg } : { class: 'pltap', html: seg, role: 'slider', tabindex: '0', 'aria-label': 'Segment gradué de 0 à 1', 'aria-valuemin': '0', 'aria-valuemax': String(s.div), 'aria-valuenow': String(pos || 0), 'aria-valuetext': pos === null ? 'rien de placé' : `graduation ${pos} sur ${s.div}`, onclick: touch }),
      end ? null : h('div', { class: 'plbtns' }, move('◀', 'Reculer d’une graduation', -1), h('button', { class: 'btn big', text: pos === null ? 'Touche le segment' : 'Valider', disabled: pos === null, onclick: () => { end = { ok: pos === e.at }; if (end.ok) won++; draw(); } }), move('▶', 'Avancer d’une graduation', 1)),
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: T((end.ok ? '✅ ' : '❌ Ce n’est pas cette graduation. ') + G.why(s, e)) }) : null,
      shown ? h('ul', { class: 'pllist' }, s.ev.slice(0, shown).map((x, k) => h('li', {}, h('b', { text: 'ABC'[k] + ' ' }), T(x.t)))) : null,
      end ? h('button', { class: 'btn big', text: won >= C.GOAL ? 'Terminer' : i + 1 < s.ev.length ? 'Évènement suivant' : 'Nouvelle situation', onclick: next }) : null));
  };
  draw();
};
