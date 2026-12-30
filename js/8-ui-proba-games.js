/* ===== 8 · UI JEUX « PLACE L'ÉVÈNEMENT », « COMPOSE LE SAC » et « LA COURSE DES SOMMES » (probabilités) : toucher le segment gradué pour placer l'évènement (ou les flèches), puis valider. Situations dans 2-proba-games.js. ===== */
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

// « Compose le sac » : toucher une boule change sa couleur ; valider quand le sac donne la probabilité demandée. Manches dans 2-proba-games.js
UI.screens.manipProbaBag = function (id, idx) {
  const h = UI.h, G = ProbaGames, C = CONFIG.PROBA_GAMES, R = C.BAGS.length, game = UI.fracGame(id, idx), T = s => ProbaKit.tie(s), NAME = { b: 'bleue', r: 'rouge', j: 'jaune' };
  let won = 0, t, b, end;
  const start = r => { t = r; b = Array(r.n).fill('b'); end = null; draw(); };
  const touch = i => { const o = ['b', ...t.want.map(w => w.c[0])]; b = b.map((c, k) => (k === i ? o[(o.indexOf(c) + 1) % o.length] : c)); draw(); };
  const draw = () => {
    const two = t.want.length > 1, ok = end && end.ok, ask = t.want.map(w => `tirer une ${w.c} : <strong>${w.d}</strong>`);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Sacs réussis : ${won} / ${R}` }),
      h('p', { class: 'prompt', html: T(`Colorie les boules pour obtenir ${two ? 'ces probabilités' : 'cette probabilité'} :<br>${ask.join('<br>')}`) }),
      end ? null : h('p', { text: two ? 'Touche une boule : rouge, jaune, puis bleue.' : 'Touche une boule : rouge, puis bleue.' }),
      h('div', { class: 'pbag', role: 'group', 'aria-label': `Sac de ${t.n} boules`, style: { gridTemplateColumns: `repeat(${t.n === 8 ? 4 : t.n === 12 ? 4 : 5}, 46px)` } }, b.map((c, i) => (end ? h('span', { class: 'c' + c, text: c.toUpperCase() }) : h('button', { class: 'c' + c, 'aria-label': `Boule ${i + 1} : ${NAME[c]}`, text: c.toUpperCase(), onclick: () => touch(i) })))),
      end ? h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', html: (ok ? '✅ ' : `❌ Ton sac : ${t.want.map(w => { const k = b.filter(c => c === w.c[0]).length; return `${k} ${w.c}${k > 1 ? 's' : ''}`; }).join(' et ')} sur ${t.n}.<br>`) + G.bagWhy(t).map(T).join('<br>') }) : null,
      end ? h('button', { class: 'btn big', text: !ok ? 'Nouvel essai' : won >= R ? 'Terminer' : 'Sac suivant', onclick: () => (won >= R ? game.win('Tu sais composer un sac pour une probabilité donnée !') : start(G.bagRound(won, t))) })
        : h('button', { class: 'btn big', text: 'Valider', disabled: b.every(c => c === 'b'), onclick: () => { end = { ok: G.bagOk(t, b) }; if (end.ok) won++; draw(); } })));
  };
  start(G.bagRound(0));
};

// « La course des sommes » : choisir une somme, lancer deux dés jusqu'à l'arrivée, puis compter les cases du tableau. Manches dans 2-proba-games.js
UI.screens.manipProbaRace = function (id, idx) {
  const h = UI.h, G = ProbaGames, C = CONFIG.PROBA_GAMES, R = C.RACE.length, game = UI.fracGame(id, idx), T = s => ProbaKit.tie(s), N = n => ProbaKit._nums(n);
  let won = 0, t, pick, ask = false, opts = null, end = null;
  const start = () => { t = G.raceRound(won); pick = null; ask = false; opts = null; end = null; draw(); };
  const roll = n => { for (let i = 0; i < n && t.win === null; i++) t = G.raceThrow(t); draw(); };
  const track = () => h('div', { class: 'race', role: 'group', 'aria-label': 'Piste de course' }, t.sums.map(s => h('div', { class: 'rl' + (s === pick ? ' me' : '') + (s === t.win ? ' first' : '') },
    h('b', { text: String(s) }), h('span', { class: 'rt', 'aria-hidden': 'true' }, h('i', { style: { width: 100 * t.pos[s] / C.FINISH + '%' } })), h('small', { text: String(t.pos[s]), 'aria-label': `${t.pos[s]} sur ${C.FINISH}` }))));
  const draw = () => {
    const dice = t.m === t.n ? `deux dés à ${t.m} faces` : `un dé à ${t.m} faces et un dé à ${t.n} faces`, over = t.win !== null;
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Manches réussies : ${won} / ${R}` }),
      pick === null ? h('p', { class: 'prompt', text: T(`On lance ${dice} et on additionne. Quelle somme va gagner la course ?`) })
        : ask ? h('p', { class: 'prompt', text: T(`Combien de cases du tableau donnent la somme ${pick} ?`) })
          : h('p', { class: 'prompt', role: 'status', text: T(over ? `La somme ${t.win} gagne en ${t.throws} lancers.${pick === t.win ? ' C’est la tienne !' : ` La tienne est à ${t.pos[pick]}.`}` : t.last ? `Lancer ${t.throws} : ${t.last[0]} + ${t.last[1]} = ${t.last[0] + t.last[1]}` : `Ta somme : ${pick}. La première à ${C.FINISH} gagne.`) }),
      pick === null ? h('div', { class: 'rpick', role: 'group', 'aria-label': 'Choisir une somme' }, t.sums.map(s => h('button', { class: 'choice', text: String(s), onclick: () => { pick = s; draw(); } }))) : null,
      pick !== null && !ask ? track() : null,
      pick !== null && !ask && !over ? h('div', { class: 'g-row three' }, [['1 lancer', 1], ['10 lancers', 10], ['Arrivée', 9999]].map(([x, n]) => h('button', { class: 'btn alt', text: x, onclick: () => roll(n) }))) : null,
      over && !ask ? h('button', { class: 'btn big', text: 'Comprendre avec le tableau', onclick: () => { ask = true; opts = G.raceOpts(t, pick); draw(); } }) : null,
      ask ? h('div', { html: ProbaKit.dbl(N(t.m), N(t.n), (a, b) => a + b, end ? (a, b) => a + b === pick : null, '+') }) : null,
      ask && !end ? h('div', { class: 'choices short', role: 'group' }, opts.map(v => h('button', { class: 'choice', text: String(v), onclick: () => { end = { ok: v === G.raceCells(t, pick), v }; if (end.ok) won++; draw(); } }))) : null,
      end ? h('p', { class: 'msg ' + (end.ok ? 'ok' : 'ko'), role: 'status', text: T((end.ok ? '✅ ' : `❌ Ta réponse : ${end.v}. `) + G.raceWhy(t, pick)) }) : null,
      end ? h('button', { class: 'btn big', text: !end.ok ? 'Nouvel essai' : won >= R ? 'Terminer' : 'Course suivante', onclick: () => (won >= R ? game.win('Tu sais pourquoi certaines sommes sortent plus souvent : elles occupent plus de cases !') : start()) }) : null));
  };
  start();
};
