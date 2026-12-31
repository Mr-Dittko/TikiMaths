/* ===== 8 · UI JEU « LE NOMBRE SECRET DE TIKI » : on remonte l'énigme en touchant les opérations inverses. Missions dans 2-eq-games.js. ===== */
UI.screens.manipEqSecret = function (id, idx) {
  const h = UI.h, G = EqGames, game = UI.fracGame(id, idx), N = CONFIG.EQ_GAMES.ROUNDS;
  let solved = 0, t = G.secret(), left = t.ops.length, msg = '', over = false, right = false;
  const next = () => { if (solved >= N) return game.win('Tu sais remonter une énigme avec les opérations inverses !'); t = G.secret(right ? t : { round: t.round - 1 }); left = t.ops.length; msg = ''; over = false; right = false; draw(); };
  const pick = b => {
    const r = G.pick(t, left, b);
    if (!r.ok) { over = true; right = false; msg = '❌ ' + r.why; return draw(); }
    left--; msg = '✅ ' + r.why;
    if (!left) { over = true; right = true; solved++; }
    draw();
  };
  const draw = () => {
    // chaîne des nombres : connus à partir de la fin, « ? » avant
    const cells = t.values.flatMap((v, k) => [h('b', { class: 'eqv' + (k < left ? ' unk' : ''), text: k < left ? '?' : String(v) }), k < t.ops.length ? h('span', { class: 'eqo', text: `${t.ops[k].s} ${t.ops[k].n}` }) : null]).filter(Boolean);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Énigmes réussies : ${solved} / ${N}` }),
      h('div', { class: 'eqsay' }, UI.tiki('think'), h('p', { class: 'prompt', text: `«\u00a0${t.text}\u00a0»` })),
      h('div', { class: 'eqchain', role: 'img', 'aria-label': `Suite des calculs : ${t.values.map((v, k) => (k < left ? 'inconnu' : v) + (k < t.ops.length ? `, ${t.ops[k].s} ${t.ops[k].n}, ` : '')).join('')}` }, cells),
      over ? null : h('p', { class: 'muted center', text: `On part de ${t.values[left]}. Quelle opération effectues-tu pour revenir en arrière ?` }),
      over ? null : h('div', { class: 'choices short', role: 'group' }, G.buttons(t).map(b => h('button', { class: 'choice', text: `${b.s} ${b.n}`, onclick: () => pick(b) }))),
      msg ? h('p', { class: 'msg ' + (msg[0] === '✅' ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over && right ? h('p', { class: 'explain', html: `Le nombre secret est <strong>${t.x}</strong>. On vérifie\u00a0:<br>${G.verify(t).join('<br>')}` }) : null,
      over ? h('button', { class: 'btn big', text: !right ? 'Nouvelle énigme' : solved >= N ? 'Terminer' : 'Énigme suivante', onclick: next }) : null));
  };
  draw();
};
