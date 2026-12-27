/* ===== 8 · UI JEU « LA BALANCE DE TIKI » : trois niveaux, des boutons pour chaque plateau. Missions et règles dans 2-eq-balance.js. ===== */
// Lignes de l'équation : l'opération est écrite des deux côtés, avec une flèche. On garde les dernières lignes.
UI.eqLines = (lines, now) => {
  const h = UI.h, G = EqBalance, bend = right => h('span', { class: 'eqarr', 'aria-hidden': 'true', html: `<svg viewBox="0 0 14 24"><path d="${right ? 'M3 2C13 8 13 16 4 21M4 21l1-6M4 21l6-1' : 'M11 2C1 8 1 16 10 21M10 21l-1-6M10 21l-6-1'}"/></svg>` });
  const row = l => [l.op ? h('div', { class: 'eqop' }, h('span', { text: l.op }), bend(false), h('i'), bend(true), h('span', { text: l.op })) : null, h('p', { class: 'eqline', text: G.line(l.sides) })];
  const keep = lines.slice(-CONFIG.EQ_BALANCE.LINES); if (lines.length > keep.length) keep[0] = { sides: keep[0].sides };
  return h('div', { class: 'eqlines' }, keep.flatMap(row).filter(Boolean), now ? h('p', { class: 'eqline bad', text: now }) : null);
};

UI.screens.manipEqBalance = function (id, idx) {
  const h = UI.h, G = EqBalance, C = CONFIG.EQ_BALANCE, game = UI.fracGame(id, idx);
  let level = 0, solved = 0, t = null, sides, lines, pick, err, msg, good, phase, check;
  const begin = l => { level = l; solved = 0; fresh(); };
  const fresh = () => { t = G.mission(level, solved); reset(); };
  const reset = () => { sides = t.sides; lines = [{ sides }]; pick = [null, null]; err = 0; msg = ''; good = true; phase = 'play'; draw(); };
  const say = (text, ok) => { msg = text; good = ok; };
  const settled = () => {   // l'équilibre est rétabli : nouvelle ligne, puis vérification si x est seul
    if (G.solved(sides)) { phase = 'check'; check = G.verify(t); say('', true); }
  };
  const step = (k, o) => {   // niveau 1 : une boîte ou un poids de 1 sur un seul plateau
    const r = G.apply(sides[k], o, true); if (r.why) { say(r.why, false); return draw(); }
    sides = sides.map((s, n) => (n === k ? r.side : s)); const tilt = G.tilt(sides, t.x);
    if (tilt) say(`La balance penche ${tilt < 0 ? 'à gauche' : 'à droite'}.`, false);
    else { const n = lines[lines.length - 1].sides, more = sides[0].a + sides[0].b > n[0].a + n[0].b; lines = G.addLine(lines, sides); say(more ? 'Équilibre gardé, mais x n’est pas plus près d’être seul.' : 'Équilibre !', !more); settled(); }
    draw();
  };
  const fail = () => { if (err >= C.TRIES) { phase = 'lost'; say('Voici une façon de résoudre :', false); return true; } return false; };
  const play = () => {   // niveaux 2 et 3
    const r = G.move(t, sides, pick); if (r.bad) err++;
    if (!r.ok) { say(r.why, false); fail(); if (phase === 'play') pick = [null, null]; return draw(); }
    if (r.tilt) { sides = r.sides; phase = 'tilt'; say(r.why, false); return draw(); }
    lines = [...lines, { sides: r.sides, op: G.opText(pick[0]) }]; sides = r.sides; pick = [null, null]; say(r.why || 'Oui, l’égalité est gardée.', !r.why); settled(); draw();
  };
  const undo = () => { sides = lines[lines.length - 1].sides; pick = [null, null]; phase = 'play'; msg = ''; fail(); draw(); };
  const next = () => {
    if (solved < C.ROUNDS) return fresh();
    if (level === G.LEVELS.length) return game.win('Tu sais isoler x en agissant sur les deux membres !');
    UI.toast(`Niveau ${level} réussi ✅`); begin(level + 1);
  };

  const menu = () => UI.show(h('div', { class: 'lp' }, game.head(), h('div', { class: 'eqsay' }, UI.tiki('point'), h('p', { class: 'prompt', text: 'Isole x en gardant l’équilibre. Choisis ton niveau.' })),
    h('div', { class: 'list' }, G.LEVELS.map((l, k) => h('button', { class: 'btn left' + (k ? ' alt' : ''), onclick: () => begin(k + 1) }, `${k + 1}. ${l.name}`, h('small', { class: 'block', text: l.text }))))));

  const pads = () => {   // les boutons du plateau (ou membre) de gauche, puis ceux de droite
    const names = level < 3 ? ['Plateau gauche', 'Plateau droit'] : ['Membre de gauche', 'Membre de droite'];
    const ops = level === 1 ? [{ s: '−', n: 1 }, { s: '+', n: 1 }, { s: '−', x: 1 }, { s: '+', x: 1 }] : G.options(sides);
    return h('div', { class: 'eqpads' }, names.map((name, k) => h('div', { class: 'eqpad', role: 'group', 'aria-label': name }, h('p', { class: 'muted small center', text: name }),
      ops.map(o => level === 1 ? h('button', { class: 'choice', text: G.opText(o), 'aria-label': `${name} : ${o.s === '−' ? 'retirer' : 'ajouter'} ${o.x ? 'une boîte x' : '1'}`, onclick: () => step(k, o) })
        : h('button', { class: 'choice' + (G.same(pick[k], o) ? ' selected' : ''), text: G.opText(o), 'aria-pressed': String(G.same(pick[k], o)), onclick: () => { pick[k] = G.same(pick[k], o) ? null : o; msg = ''; draw(); } })))));
  };
  const draw = () => {
    const tilt = G.tilt(sides, t.x), at = s => ({ n: s.a, w: s.b });
    const pan = level < 3 ? h('div', { class: 'eqscale', role: 'img', 'aria-label': `${tilt ? `La balance penche ${tilt < 0 ? 'à gauche' : 'à droite'}` : 'Balance en équilibre'}. À gauche : ${G.side(sides[0])}. À droite : ${G.side(sides[1])}.`, html: UI.methodScale2Html({ l: at(sides[0]), r: at(sides[1]), tilt }) }) : null;
    const lostTxt = phase === 'lost' ? UI.eqLines(G.solution(t)) : null;
    const acts = phase === 'play' ? h('div', {}, pads(), h('div', { class: 'row' }, h('button', { class: 'btn alt', text: '↺ Recommencer', disabled: lines.length === 1 && !tilt, onclick: () => { const e = err; reset(); err = e; } }), level > 1 ? h('button', { class: 'btn', text: 'Effectuer', disabled: !pick[0] && !pick[1], onclick: play }) : null)) : null, rows = phase === 'lost' ? null : UI.eqLines(lines, tilt ? G.line(sides, '≠') : '');
    UI.refresh(h('div', { class: 'lp eqbal' }, game.head(),
      h('p', { class: 'count', text: `Niveau ${level} · ${G.LEVELS[level - 1].name} · ${solved} / ${C.ROUNDS}` }),
      phase === 'play' || phase === 'tilt' ? h('p', { class: 'prompt', text: level === 1 ? 'Laisse une seule boîte x, seule sur son plateau, sans perdre l’équilibre.' : level === 2 ? 'Choisis une opération pour chaque plateau.' : 'Choisis une opération pour chaque membre.' }) : null,
      phase === 'lost' ? null : pan, ...(level < 3 ? [acts, rows] : [rows, acts]),   // boutons fixes sous la balance : on peut toucher plusieurs fois de suite
      msg ? h('p', { class: 'msg ' + (good ? 'ok' : 'ko'), role: 'status', text: msg }) : null, lostTxt,
      phase === 'tilt' ? h('button', { class: 'btn big', text: '↩ Annuler ce coup', onclick: undo }) : null,
      phase === 'check' ? h('p', { class: 'prompt', text: `x est seul ! Vérifie : remplace x par ${EqKit._R(t.x)} dans ${check.expr.replace(/ /g, '\u00a0')}. Combien trouves-tu ?` }) : null,
      phase === 'check' ? UI.litChoices(check.choices, v => { if (v === check.right) { phase = 'won'; solved++; say(`✅ ${check.calc} = ${check.right}${check.other ? ` et ${check.other}` : ''} : la solution est ${EqKit._R(t.x)}.`, true); } else say(`Refais le calcul : ${check.calc}`, false); draw(); }) : null,
      phase === 'won' || phase === 'lost' ? h('button', { class: 'btn big', text: phase === 'lost' ? 'Nouvelle mission' : solved < C.ROUNDS ? 'Mission suivante' : level < G.LEVELS.length ? 'Niveau suivant' : 'Terminer', onclick: phase === 'lost' ? fresh : next }) : null));
  };
  menu();
};
