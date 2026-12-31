/* ===== 8 · UI BREVET BLANC : présentation, pause, exercices, copie à relire, résultat, correction ===== */
UI._bbTop = (title, label, back) => UI._bvTop(title, label, back, UI._bvClock(BrevetBlanc));
UI._bbBar = (k, n) => UI.h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': k }, UI.h('div', { class: 'progress-fill', style: { width: Math.round(100 * k / n) + '%' } }));

UI.screens.brevetBlanc = function () {
  const h = UI.h, B = CONFIG.BREVET, c = BrevetBlanc.cur, E = state.brevet.blanc.evals, half = B.BLANC_ON - B.POINTS;
  const go = () => { const x = BrevetBlanc.cur; Brevet.exam = x.step === 1; UI.go(x.step === 1 ? 'brevetQ' : 'brevetBlancPb'); }, start = () => { if (c && !confirm('Abandonner le brevet blanc commencé ?')) return; if (BrevetBlanc.start()) go(); };
  const rows = E.map((a, i) => { const p = BrevetBlanc.pts(a), t = `${BrevetBlanc.n(p.total)} / ${BrevetBlanc.max(a)}`; return h('button', { class: 'card mcard', 'aria-label': `Brevet blanc du ${fmtDate(a.t)} : ${t}`, onclick: () => UI.go('brevetBlancResult', i) }, h('span', { class: 'mc-name' }, h('strong', { text: fmtDate(a.t) }), h('small', { text: `Sujet ${BrevetBlanc.num(a.id)}${a.self ? '' : ', copie à relire'}` })), h('span', { class: 'mc-stars', text: t })); }).reverse();
  UI.show(h('div', { class: 'lp' }, UI._bvTop('🏁 Brevet blanc', 'Retour au brevet', () => UI.go('brevet')),
    h('p', { html: `<strong>Partie 1</strong> : ${B.QUESTIONS} automatismes, sans calculatrice. ${B.MINUTES} minutes, ${B.POINTS} points.` }),
    h('p', { html: `<strong>Partie 2</strong> : ${BREVET_BLANC[0].exos.length} exercices de vrais sujets, avec calculatrice. 1 h 40, ${half} points.` }),
    h('p', { text: 'Prends une feuille : rédige comme le jour du brevet. Pas d’indice, la correction arrive à la fin. Tu peux faire une pause quand tu veux.' }),
    c ? h('button', { class: 'btn big', text: `▶ Reprendre le sujet ${BrevetBlanc.num(c.id)}, partie ${c.step}`, onclick: go }) : null,
    h('button', { class: c ? 'btn alt' : 'btn big', text: `Commencer le sujet ${BrevetBlanc.num(BrevetBlanc.next().id)}`, onclick: start }), E.length ? h('h2', { text: 'Mes résultats' }) : null, rows.length ? h('div', { class: 'list bvpbs' }, rows) : null));
  UI.tighten(); while (rows.length > 1 && !UI.fits()) rows.pop().remove();
};

UI.screens.brevetBlancBreak = function () {
  const h = UI.h, c = BrevetBlanc.cur; if (!c || c.step !== 2) return UI.go('brevetBlanc');
  UI.show(h('div', { class: 'lp' }, UI._bvTop('Partie 1 terminée', 'Retour au brevet blanc', () => UI.go('brevetBlanc')),
    h('div', { class: 'center' }, UI.tiki('happy', 'big'), h('p', { text: 'Tu peux souffler : le temps ne tourne pas ici.' }), h('p', { text: 'Pour la partie 2, prends une feuille et ta calculatrice. Justifie tes réponses sur la feuille et écris ici tes résultats.' })),
    h('button', { class: 'btn big', text: 'Commencer la partie 2', onclick: () => UI.go('brevetBlancPb') }), h('button', { class: 'btn alt', text: 'Continuer plus tard', onclick: () => UI.go('brevetBlanc') })));
  UI.tighten();
};

// Sommaire de la partie 2 : on circule librement
UI.screens.brevetBlancPb = function () {
  const h = UI.h, c = BrevetBlanc.cur; if (!c || c.step !== 2) return UI.go('brevetBlanc');
  const end = () => { const n = BrevetBlanc.left(); if (!confirm(n ? `Il reste ${n} question${n > 1 ? 's' : ''} sans réponse. Rendre quand même ta copie ?` : 'Rendre ta copie ? Tu ne pourras plus la changer.')) return; UI.go('brevetBlancResult', BrevetBlanc.finish(), true); };
  UI.show(h('div', { class: 'lp' }, UI._bbTop('Partie 2', 'Mettre en pause', () => UI.go('brevetBlanc')), h('p', { text: 'Choisis l’ordre des exercices. Rédige sur ta feuille.' }),
    h('div', { class: 'list bvpbs' }, BrevetBlanc.exos().map((x, e) => { const k = BrevetBlanc.done(e), n = x.qs.length, p = BrevetBlanc.n(x.qs.reduce((s, q) => s + q.pts, 0)) + ' points';
      return h('button', { class: 'card mcard', 'aria-label': `Exercice ${e + 1}. ${x.title}. ${p}. ${k} réponses sur ${n}`, onclick: () => UI.go('brevetBlancRead', e, 0) }, h('span', { class: 'mc-name' }, h('strong', { text: `${x.icon} ${x.title}` }), h('small', { text: p })), h('span', { class: 'mc-stars', text: k === n ? '✓' : `${k} / ${n}` })); })),
    h('button', { class: BrevetBlanc.left() ? 'btn alt' : 'btn big', text: 'Rendre ma copie', onclick: end })));
  UI.tighten();
};

UI.screens.brevetBlancRead = function (e, i) {
  const h = UI.h, c = BrevetBlanc.cur; if (!c || c.step !== 2) return UI.go('brevetBlanc'); const x = BrevetBlanc.exos()[e];
  UI.show(h('div', { class: 'lp' }, UI._bbTop(`${x.icon} Exercice ${e + 1}`, 'Retour aux exercices', () => UI.go('brevetBlancPb')), h('p', { class: 'muted', text: `${x.title}, d’après le brevet, ${x.src}` }), h('p', { html: x.text }), x.fig ? UI.figure(x.fig) : null, x.tab ? h('div', { html: x.tab }) : null,
    h('button', { class: 'btn big', text: i ? `Revenir à la question ${i + 1}` : 'Aux questions ➜', onclick: () => UI.go('brevetBlancQ', e, i) })));
  UI.tighten();
};

UI.screens.brevetBlancQ = function (e, i) {
  const h = UI.h, c = BrevetBlanc.cur; if (!c || c.step !== 2) return UI.go('brevetBlanc');
  const x = BrevetBlanc.exos()[e], d = x.qs[i], q = BrevetBlanc.q(e, i), n = x.qs.length, last = i === n - 1, fig = d.show === 'fig' && x.fig, msg = h('p', { class: 'msg ko', role: 'status', hidden: true });
  const to = f => { const p = Brevet.problem(q, BrevetBlanc.ans(e, i)); msg.hidden = !p; msg.textContent = p; if (p) UI.tighten(); else f(); }, next = () => to(() => (last ? UI.go('brevetBlancPb') : UI.go('brevetBlancQ', e, i + 1)));
  UI.show(h('div', { class: 'lp' + (fig ? ' evfig' : '') }, UI._bbTop(`${x.icon} Exercice ${e + 1}`, 'Retour aux exercices', () => to(() => UI.go('brevetBlancPb'))),
    h('div', { class: 'pbbar' }, h('p', { class: 'count', text: `Question ${i + 1} / ${n}` }), h('button', { class: 'link', text: '📄 Énoncé', onclick: () => UI.go('brevetBlancRead', e, i) })), UI._bbBar(i, n),
    h('div', { class: 'prompt', html: d.q }), d.extra ? h('div', { class: 'pbextra', html: d.extra }) : null, d.show === 'tab' ? h('div', { html: x.tab }) : null, fig ? UI.figure(fig) : null,
    UI._bvField(q, BrevetBlanc.ans(e, i), a => { msg.hidden = true; BrevetBlanc.set(e, i, a); }, next), msg, !d.c || d.calc ? UI.calcBtn() : null,
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' }, i ? h('button', { class: 'btn alt', text: '← Précédente', onclick: () => to(() => UI.go('brevetBlancQ', e, i - 1)) }) : null, h('button', { class: 'btn big', text: last ? 'Fin de l’exercice' : 'Suivante ➜', onclick: next })))));
  UI.tighten();
};

UI.screens.brevetBlancResult = function (i, fresh) {
  const h = UI.h, a = state.brevet.blanc.evals[i]; if (!a) return UI.go('brevetBlanc');
  const P = BrevetBlanc.pts(a), n = BrevetBlanc.n, max = BrevetBlanc.max(a), good = P.total * 3 >= max * 2, todo = BrevetBlanc.todo(a), S = CONFIG.BREVET, line = (t, p, m, cls) => h('div', { class: 'bbline' + (cls || '') }, h('span', { text: t }), h('strong', { text: p }), h('span', { text: ` / ${n(m)}` }));
  UI.show(h('div', { class: 'lp' }, UI._bvTop(fresh ? 'Résultat' : `Brevet blanc du ${fmtDate(a.t)}`, 'Fermer', () => UI.go('brevetBlanc')),
    h('div', { class: 'center' }, a.self && P.total === max ? UI.confetti() : null, UI.tiki(good ? 'celebrate' : 'point'), h('p', { class: 'score', text: `${n(P.total)} / ${max}` })),
    h('div', { class: 'card bblines' }, line('Automatismes', n(P.auto), S.POINTS), a.ex.map((_, e) => line(BrevetBlanc.B(a.id).exos[e].title, n(BrevetBlanc.exPts(a, e)), BrevetBlanc.exMax(a, e))), line('Rédaction', a.self ? n(P.self) : '?', S.BLANC_SELF.length * S.BLANC_PT)),
    a.self ? null : h('p', { text: 'Il reste 2 points : lis la correction, puis relis ta copie.' }),
    h('button', { class: 'btn big', text: '📖 Voir la correction', onclick: () => UI.go('brevetBlancFix', i, 0) }),
    h('button', { class: 'btn alt', text: a.self ? '✍️ Relire encore ma copie' : '✍️ Relire ma copie', onclick: () => UI.go('brevetBlancCopy', i) }),
    todo.length ? h('button', { class: 'btn alt', text: `Leçons à revoir (${todo.length})`, onclick: () => UI.go('brevetBlancTodo', i) }) : null));
  UI.tighten();
};

// Auto-évaluation de la rédaction : l'application ne lit pas la feuille
UI.screens.brevetBlancCopy = function (i) {
  const h = UI.h, a = state.brevet.blanc.evals[i]; if (!a) return UI.go('brevetBlanc'); const L = CONFIG.BREVET.BLANC_SELF, on = L.map((_, k) => !!(a.self && a.self[k])), back = () => UI.go('brevetBlancResult', i);
  const btns = L.map((t, k) => { const b = h('button', { class: 'choice bbcheck', role: 'checkbox', onclick: () => { on[k] = !on[k]; paint(); } }), paint = () => { b.textContent = `${on[k] ? '☑' : '☐'} ${t}`; b.className = 'choice bbcheck' + (on[k] ? ' selected' : ''); b.setAttribute('aria-checked', String(on[k])); }; paint(); return b; });
  UI.show(h('div', { class: 'lp' }, UI._bvTop('✍️ Ma copie', 'Retour au résultat', back), h('p', { text: 'Je ne peux pas lire ta feuille : c’est toi le correcteur. Compare-la avec la correction, puis coche ce que tu as fait dans presque toutes tes réponses.' }),
    h('p', { class: 'muted', text: 'Chaque case vaut un demi-point.' }), h('div', { class: 'choices long' }, btns), h('button', { class: 'btn big', text: 'Valider', onclick: () => { BrevetBlanc.selfEval(i, on); back(); } })));
  UI.tighten();
};

UI.screens.brevetBlancTodo = function (i) {
  const h = UI.h, a = state.brevet.blanc.evals[i]; if (!a) return UI.go('brevetBlanc'); const back = () => UI.go('brevetBlancResult', i);
  UI.show(h('div', { class: 'lp' }, UI._bvTop('Leçons à revoir', 'Retour au résultat', back), h('div', { class: 'list bvpbs' }, BrevetBlanc.todo(a).map(k => { const x = Brevet.lesson(k); return h('button', { class: 'card mcard', onclick: () => { UI.lessonBack = () => UI.go('brevetBlancTodo', i); UI.go('courseLesson', x.id, x.L.id, 0); } }, h('span', { class: 'mc-name' }, h('strong', { text: x.L.title }), h('small', { text: CHAPTERS[x.id].title }))); }))));
  UI.tighten();
};

// Correction : automatismes, puis chaque exercice ; k = rang parmi toutes les questions
UI.screens.brevetBlancFix = function (i, k = 0) {
  const h = UI.h, a = state.brevet.blanc.evals[i]; if (!a) return UI.go('brevetBlanc');
  const all = [...a.auto.items.map((it, q) => ['Automatismes', q, a.auto.total, () => it]), ...a.ex.flatMap((r, e) => r.map((_, q) => [BrevetBlanc.B(a.id).exos[e].title, q, r.length, () => BrevetBlanc.item(a, e, q)]))], n = all.length; k = Math.max(0, Math.min(n - 1, k));
  const [t, q, m, get] = all[k], it = get(), back = () => UI.go('brevetBlancResult', i), to = j => UI.go('brevetBlancFix', i, j), jump = all.findIndex((x, j) => j > k && x[1] === 0), card = UI._bvCard(it, () => to(k));
  UI.show(h('div', { class: 'lp' + (it.fig ? ' evfig' : '') }, UI._bvTop('Correction', 'Retour au résultat', back),
    h('div', { class: 'pbbar' }, h('p', { class: 'count', text: `${t} · ${q + 1}\u00a0/\u00a0${m}` }), jump > 0 ? h('button', { class: 'link', text: 'Passer ➜', 'aria-label': 'Aller à la partie suivante', onclick: () => to(jump) }) : null), UI._bbBar(k + 1, n), card,
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' }, h('button', { class: 'btn alt', text: k ? '← Précédente' : 'Résultat', onclick: k ? () => to(k - 1) : back }), h('button', { class: 'btn big', text: k < n - 1 ? 'Suivante ➜' : 'Relire ma copie', onclick: () => (k < n - 1 ? to(k + 1) : UI.go('brevetBlancCopy', i)) })))));
  UI.tighten(); if (!UI.fits()) UI.squeeze([card.querySelector('.pbextra'), document.querySelector('#app .progress'), card.querySelector('.mbar')]);
};
