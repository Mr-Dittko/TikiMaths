/* ===== 8 · UI BREVET : accueil du brevet, sujet d'automatismes, résultat, correction, notions pas encore vues ===== */
UI.brevetMini = function () {   // accueil, élèves de 3e
  const E = state.brevet.evals, last = E[E.length - 1], sub = Brevet.cur ? 'Sujet à finir' : last ? `Dernier : ${Brevet.note(last)} / ${CONFIG.BREVET.POINTS}` : 'Sujets';
  return UI.h('button', { class: 'card mini', 'aria-label': `Brevet : ${sub}`, onclick: () => UI.go('brevet') }, UI.h('strong', { text: '🎓 Brevet' }), UI.h('small', { text: sub }));
};
UI._bvTop = (title, label, back, extra) => UI.h('header', { class: 'top' }, UI.h('h1', { text: title }), extra || null, UI.h('button', { class: 'icon-btn', 'aria-label': label, text: '✕', onclick: back }));

UI.screens.brevet = function () {
  const h = UI.h, B = CONFIG.BREVET, E = state.brevet.evals, skip = Brevet.skipped(), n = E.length;
  const rows = E.map((a, i) => h('button', { class: 'card mcard', 'aria-label': `Sujet du ${fmtDate(a.t)} : ${a.ok} sur ${a.total}`, onclick: () => UI.go('brevetResult', i) },
    h('span', { class: 'mc-name' }, h('strong', { text: `${a.ok} / ${a.total} bonnes réponses` }), h('small', { text: fmtDate(a.t) })), h('span', { class: 'mc-stars', text: `${Brevet.note(a)} / ${B.POINTS}` }))).reverse().slice(0, B.SHOWN), list = n ? h('div', { class: 'list' }, rows) : null;
  const start = () => { Brevet.start(); UI.go('brevetQ'); };
  UI.show(h('div', { class: 'lp' }, UI._bvTop('🎓 Brevet', 'Retour à l’accueil', () => UI.go('home')),
    h('p', { class: 'prompt', text: 'Partie 1 : les automatismes' }),
    h('p', { html: `<strong>${B.QUESTIONS} questions</strong>, ${B.MINUTES} minutes, <strong>sans calculatrice</strong>, sur ${B.POINTS} points. Aucune justification. La correction arrive à la fin.` }),
    Brevet.cur ? h('button', { class: 'btn big', text: '▶ Reprendre mon sujet', onclick: () => UI.go('brevetQ') }) : null,
    h('button', { class: Brevet.cur ? 'btn alt' : 'btn big', text: 'Commencer un nouveau sujet', onclick: () => { if (!Brevet.cur || confirm('Abandonner le sujet commencé ?')) start(); } }),
    skip.length ? h('button', { class: 'btn alt', text: `Notions pas encore vues (${skip.length})`, onclick: () => UI.go('brevetSkip') }) : null,
    n ? h('h2', { text: 'Mes derniers sujets' }) : null, list));
  UI.tighten(); while (rows.length > 1 && !UI.fits()) rows.pop().remove();   // les plus anciens cèdent la place
};

// Notions écartées : l'élève les remet quand il veut
UI.screens.brevetSkip = function () {
  const h = UI.h, list = Brevet.skipped(); if (!list.length) return UI.go('brevet');
  UI.show(h('div', { class: 'lp' }, UI._bvTop('Pas encore vues', 'Retour au brevet', () => UI.go('brevet')),
    h('p', { text: 'Ces notions ne sont plus posées. Touche une notion pour la remettre dans les sujets.' }),
    h('div', { class: 'list' }, list.map(k => h('button', { class: 'card mcard', 'aria-label': `Remettre : ${Brevet.title(k)}`, onclick: () => { Brevet.unskip(k); UI.screens.brevetSkip(); } }, h('span', { class: 'mc-name' }, h('strong', { text: Brevet.title(k) })), h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '↩' }))))));
};

// Chronomètre : visible ou caché d'un toucher, jamais bloquant
UI._bvClock = function () {
  const txt = () => { const s = Brevet.time(), a = Math.abs(s); return `${s < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; };
  const el = UI.h('button', { class: 'bvclock', type: 'button', onclick: () => { state.brevet.clock = !state.brevet.clock; Storage.save(); paint(); } });
  const paint = () => { const on = state.brevet.clock, late = on && Brevet.time() < 0; el.textContent = on ? `⏱ ${txt()}` : '⏱'; el.className = 'bvclock' + (late ? ' late' : ''); el.setAttribute('aria-label', on ? `${late ? 'Temps dépassé' : 'Temps restant'} : ${txt()}. Cacher le chronomètre` : 'Afficher le chronomètre'); };
  paint(); if (typeof clearInterval === 'undefined') return el;
  clearInterval(UI._bvTick); UI._bvTick = setInterval(() => { if (!Brevet.cur || el.isConnected === false) return clearInterval(UI._bvTick); paint(); }, 1000);
  return el;
};

UI.screens.brevetQ = function () {
  const h = UI.h, c = Brevet.cur; if (!c) return UI.go('brevet');
  const q = Brevet.question(), a = c.ans[c.i], last = c.i === c.qs.length - 1, msg = h('p', { class: 'msg ko', role: 'status', hidden: true }); let field = null;
  const ok = () => { const p = Brevet.problem(q, c.ans[c.i]); msg.hidden = !p; msg.textContent = p; if (p) UI.tighten(); return !p; };
  const move = d => { c.i += d; UI.screens.brevetQ(); };
  const next = () => {
    if (!ok()) return; if (!last) return move(1);
    const n = Brevet.left(); if (n && !confirm(`Il reste ${n} question${n > 1 ? 's' : ''} sans réponse. Terminer quand même ?`)) return;
    Brevet.finish(); UI.go('brevetResult', state.brevet.evals.length - 1, true);
  };
  if (q.answer) {
    const f = UI.fracInput(q.answer, next), boxes = f.boxes; if (a) { boxes[0].value = a.n || ''; boxes[1].value = a.d || ''; }
    boxes.forEach(b => { b.oninput = () => { msg.hidden = true; Brevet.answer(f.values()); }; }); field = h('div', { class: 'answer-row has-frin' }, f.el);
  } else if (q.typed) {
    const inp = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' }); inp.value = a && a.text || '';
    inp.oninput = () => { msg.hidden = true; Brevet.answer({ text: inp.value }); }; inp.onkeydown = e => { if (e.key === 'Enter') next(); };
    field = h('div', { class: 'answer-row' }, inp, q.typed.unit ? h('span', { class: 'unit', text: q.typed.unit }) : null);
  } else {
    const btns = q.choices.map((t, i) => h('button', { class: 'choice' + (a && a.i === i ? ' selected' : ''), 'aria-pressed': String(!!(a && a.i === i)), text: t, onclick: () => { Brevet.answer({ i }); btns.forEach((b, k) => { b.className = 'choice' + (k === i ? ' selected' : ''); b.setAttribute('aria-pressed', String(k === i)); }); } }));
    field = h('div', { class: 'choices' + (!UI.twoCols(q.choices) ? ' long' : q.choices.every(t => t.length <= 14) ? ' short' : ''), role: 'group' }, btns);
  }
  UI.show(h('div', { class: 'lp' + (q.figure ? ' evfig' : '') },
    UI._bvTop('Brevet', 'Mettre le sujet en pause', () => UI.go('brevet'), UI._bvClock()),
    h('p', { class: 'count', text: `Question ${c.i + 1} / ${c.qs.length} · sans calculatrice` }),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': c.qs.length, 'aria-valuenow': c.i }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * c.i / c.qs.length) + '%' } })),
    h('div', { class: 'prompt', html: q.prompt }), q.figure ? UI.figure(q.figure) : null, field, msg,
    Brevet.other() ? h('button', { class: 'link', text: 'Pas encore vu : changer de question', onclick: () => { Brevet.notSeen(); UI.screens.brevetQ(); } }) : null,
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' }, c.i ? h('button', { class: 'btn alt', text: '← Précédente', onclick: () => { if (ok()) move(-1); } }) : null, h('button', { class: 'btn big', text: last ? 'Terminer' : 'Suivante ➜', onclick: next })))));
  UI.tighten();
};

UI.screens.brevetResult = function (i, fresh) {
  const h = UI.h, a = state.brevet.evals[i]; if (!a) return UI.go('brevet');
  const errs = a.total - a.ok, good = a.ok * 3 >= a.total * 2, late = a.sec > CONFIG.BREVET.MINUTES * 60, back = () => UI.go('brevet');
  UI.show(h('div', { class: 'lp' }, UI._bvTop(fresh ? 'Résultat' : `Sujet du ${fmtDate(a.t)}`, 'Fermer', back),
    h('div', { class: 'center' }, a.ok === a.total ? UI.confetti() : null, UI.tiki(good ? 'celebrate' : 'point', 'big'), h('p', { class: 'score', text: `${Brevet.note(a)} / ${CONFIG.BREVET.POINTS}` }),
      h('p', { text: `${a.ok} bonne${a.ok > 1 ? 's' : ''} réponse${a.ok > 1 ? 's' : ''} sur ${a.total}, en ${UI.duration(a.sec)}.` }),
      h('p', { class: 'verdict' + (good ? ' ok' : ''), text: errs === 0 ? 'Sans faute, bravo !' : good ? 'Bien joué ! Relis la correction.' : 'Relis la correction, puis recommence.' }), late ? h('p', { class: 'muted', text: `Au brevet, tu auras ${CONFIG.BREVET.MINUTES} minutes.` }) : null),
    h('button', { class: 'btn big', text: '📖 Voir la correction', onclick: () => UI.go('brevetReview', i, 0) }),
    h('button', { class: 'btn alt', text: 'Un nouveau sujet', onclick: () => { if (Brevet.cur && !confirm('Abandonner le sujet commencé ?')) return; Brevet.start(); UI.go('brevetQ'); } }),
    h('button', { class: 'btn alt', text: 'Retour', onclick: back })));
  UI.tighten();
};

// Correction : une question par écran
UI.screens.brevetReview = function (i, k = 0) {
  const h = UI.h, a = state.brevet.evals[i]; if (!a) return UI.go('brevet');
  const n = a.items.length; k = Math.max(0, Math.min(n - 1, k)); const it = a.items[k], L = Brevet.lesson(it.les), done = () => UI.go('brevetResult', i), to = d => UI.go('brevetReview', i, k + d);
  UI.show(h('div', { class: 'lp' + (it.fig ? ' evfig' : '') }, UI._bvTop(`Correction ${k + 1} / ${n}`, 'Retour au résultat', done),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': k + 1 }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * (k + 1) / n) + '%' } })),
    h('div', { class: 'ev-item ' + (it.ok ? 'ok' : 'ko') }, h('strong', { text: it.ok ? '✅ Réussie' : '❌ Ratée' }), h('div', { class: 'prompt', html: it.p }), it.fig ? UI.figure(it.fig) : null,
      h('p', { text: `Ta réponse : ${it.g}` }), it.ok ? null : h('p', { text: `Bonne réponse : ${it.c}` }), h('p', { class: 'explain', html: it.e }),
      it.ok || !L ? null : h('button', { class: 'link revise', text: '📖 Revoir la leçon', onclick: () => { UI.lessonBack = () => UI.go('brevetReview', i, k); UI.go('courseLesson', L.id, L.L.id, 0); } })),
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' }, h('button', { class: 'btn alt', text: k ? '← Précédente' : 'Résultat', onclick: k ? () => to(-1) : done }), h('button', { class: 'btn big', text: k < n - 1 ? 'Suivante ➜' : 'Terminer', onclick: k < n - 1 ? () => to(1) : done })))));
  UI.tighten();
};
