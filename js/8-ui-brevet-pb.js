/* ===== 8 · UI BREVET, PARTIE 2 : liste des exercices, énoncé, questions guidées, correction, résultat ===== */
UI.screens.brevetPb = function () {
  const h = UI.h;
  UI.show(h('div', { class: 'lp' }, UI._bvTop('📝 Problèmes', 'Retour au brevet', () => UI.go('brevet')),
    h('p', { text: 'De vrais exercices de 2026, guidés pas à pas. La calculatrice est autorisée.' }),
    h('div', { class: 'list bvpbs' }, BREVET_PB.map(p => { const r = BrevetPb.rec(p.id), n = p.qs.length, sub = BrevetPb.started(p.id) ? `▶ ${r.res.length} / ${n}` : r && r.best ? `${r.best[0]} / ${r.best[1]}` : '➜';
      return h('button', { class: 'card mcard', 'aria-label': `${p.title}. ${p.chaps}. ${sub === '➜' ? `${n} questions` : sub}`, onclick: () => UI.go('brevetPbRead', p.id) }, h('span', { class: 'mc-name' }, h('strong', { text: `${p.icon} ${p.title}` }), h('small', { text: p.chaps })), h('span', { class: 'mc-stars', text: sub })); }))));
  UI.tighten();
};

// Énoncé : au départ, et à tout moment pendant l'exercice
UI.screens.brevetPbRead = function (id, back) {
  const h = UI.h, p = BrevetPb.P(id); if (!p) return UI.go('brevetPb');
  const on = BrevetPb.started(id), over = BrevetPb.over(id), go = () => { if (over) BrevetPb.restart(id); BrevetPb.open(id); UI.go('brevetPbQ', id); };
  UI.show(h('div', { class: 'lp' }, UI._bvTop(`${p.icon} ${p.title}`, back ? 'Revenir à la question' : 'Retour aux problèmes', () => (back ? UI.go('brevetPbQ', id) : UI.go('brevetPb'))),
    h('p', { class: 'muted', text: `D’après le brevet, ${p.src}` }), h('p', { html: p.text }), p.fig ? UI.figure(p.fig) : null, p.tab ? h('div', { html: p.tab }) : null,
    h('button', { class: 'btn big', text: back ? '↩ Revenir à la question' : on ? '▶ Reprendre' : over ? 'Recommencer' : 'Commencer', onclick: back ? () => UI.go('brevetPbQ', id) : go }),
    on && !back ? h('button', { class: 'btn alt', text: 'Recommencer au début', onclick: () => { BrevetPb.restart(id); go(); } }) : null));
  UI.tighten();
};

UI.screens.brevetPbQ = function (id) {
  const h = UI.h, p = BrevetPb.P(id), r = p && BrevetPb.rec(id); if (!r) return UI.go('brevetPb'); if (BrevetPb.over(id)) return UI.go('brevetPbEnd', id);
  const i = BrevetPb.at(id), n = p.qs.length, d = p.qs[i], q = BrevetPb.q(id), msg = h('p', { class: 'msg ko', role: 'status', hidden: true }), again = () => UI.screens.brevetPbQ(id), say = m => { msg.hidden = false; msg.textContent = m; UI.tighten(); };
  const check = () => { if (Brevet.blank(q, r.a)) return say(q.typed ? 'Écris ta réponse.' : 'Choisis une réponse.'); const e = Brevet.problem(q, r.a); if (e) return say(e); BrevetPb.check(id); again(); };
  const next = () => { if (BrevetPb.next(id)) again(); else UI.go('brevetPbEnd', id); };
  const fig = d.fig || (d.show === 'fig' && p.fig), drawn = fig ? UI.figure(fig) : d.show === 'tab' ? h('div', { html: p.tab }) : null, extra = d.extra ? h('div', { class: 'pbextra', html: d.extra }) : null;
  const calc = !d.c || d.calc, top = [UI._bvTop(`${p.icon} ${p.title}`, 'Quitter l’exercice', () => UI.go('brevetPb')),
    h('div', { class: 'pbbar' }, h('p', { class: 'count', text: `Question ${i + 1} / ${n}` }), h('button', { class: 'link', text: '📄 Énoncé', onclick: () => UI.go('brevetPbRead', id, true) })),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': r.res.length }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * r.res.length / n) + '%' } })), h('div', { class: 'prompt', html: d.q })];
  if (r.shown) {
    const v = r.res[i], L = Brevet.lesson(d.les);
    UI.show(h('div', { class: 'lp' + (fig ? ' evfig' : '') }, top, extra, drawn,
      h('div', { class: 'ev-item ' + (v ? 'ok' : 'ko') }, h('strong', { text: v ? '✅ Réussie' : '❌ Ratée' }), v ? null : h('p', { text: `Ta réponse : ${BrevetPb.given(id)}` }), h('p', { text: `Bonne réponse : ${BrevetPb.good(id)}` }),
        h('p', { class: 'explain', html: d.sol }), v === 2 || !L ? null : h('button', { class: 'link revise', text: '📖 Revoir la leçon', onclick: () => { UI.lessonBack = () => UI.go('brevetPbQ', id); UI.go('courseLesson', L.id, L.L.id, 0); } })),
      h('div', { class: 'pagefoot' }, h('button', { class: 'btn big', text: i + 1 < n ? 'Suivante ➜' : 'Voir mon résultat', onclick: next }))));
    UI.tighten(); UI.squeeze([drawn, extra]); return;
  }
  UI.show(h('div', { class: 'lp' + (fig ? ' evfig' : '') }, top, extra, drawn,
    UI._bvField(q, r.a, a => { msg.hidden = true; BrevetPb.set(id, a); }, check), msg,
    r.hint ? h('p', { class: 'pbhint', role: 'status', html: `${r.try ? '<strong>Pas encore.</strong> ' : ''}💡 ${d.hint}` }) : null,
    r.hint && !calc ? null : h('div', { class: 'row pbtools' }, calc ? UI.calcBtn() : null, r.hint ? null : h('button', { class: 'btn alt', text: '💡 Un indice', onclick: () => { BrevetPb.hint(id); again(); } })),
    h('div', { class: 'pagefoot' }, h('button', { class: 'btn big', text: 'Valider', onclick: check }))));
  UI.tighten();
};

UI.screens.brevetPbEnd = function (id) {
  const h = UI.h, p = BrevetPb.P(id), r = p && BrevetPb.rec(id); if (!r || !BrevetPb.over(id)) return UI.go('brevetPb');
  const n = r.res.length, ok = r.res.filter(x => x).length, help = r.res.filter(x => x === 1).length, out = () => UI.go('brevetPb');
  UI.show(h('div', { class: 'lp' }, UI._bvTop(`${p.icon} ${p.title}`, 'Retour aux problèmes', out),
    h('div', { class: 'center' }, ok === n ? UI.confetti() : null, UI.tiki(ok * 3 >= n * 2 ? 'celebrate' : 'point', 'big'), h('p', { class: 'score', text: `${ok} / ${n}` }),
      h('p', { text: help ? `Dont ${help} avec un indice ou au deuxième essai.` : ok === n ? 'Tout seul et sans faute, bravo !' : 'Relis l’énoncé, puis recommence plus tard.' })),
    h('button', { class: 'btn big', text: 'Choisir un autre exercice', onclick: out }),
    h('button', { class: 'btn alt', text: 'Refaire cet exercice', onclick: () => { BrevetPb.restart(id); UI.go('brevetPbQ', id); } })));
  UI.tighten();
};
