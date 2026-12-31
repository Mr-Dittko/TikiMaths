/* ===== 8 · UI BREVET : accueil du brevet, sujet d'automatismes, résultat, correction, notions pas encore vues ===== */
UI.brevetTile = function (tile) {   // accueil, élèves de 3e ; un point signale un sujet commencé
  const E = state.brevet.evals, last = E[E.length - 1], open = state.brevet.blanc.cur || state.brevet.cur, sub = state.brevet.blanc.cur ? 'brevet blanc à finir' : state.brevet.cur ? 'sujet à finir' : last ? `dernier : ${Brevet.note(last)} sur ${CONFIG.BREVET.POINTS}` : 'sujets';
  const t = tile('brevet', 'Brevet', `Brevet : ${sub}`, 'brevet'); if (open) t.append(UI.h('i', { class: 'started', 'aria-hidden': 'true' })); return t;
};
UI._bvTop = (title, label, back, extra) => UI.h('header', { class: 'top' }, UI.h('h1', { text: title }), extra || null, UI.h('button', { class: 'icon-btn', 'aria-label': label, text: '✕', onclick: back }));

UI.screens.brevet = function () {
  Brevet.exam = false;
  const h = UI.h, B = CONFIG.BREVET, E = state.brevet.evals, skip = Brevet.skipped(), n = E.length;
  const rows = E.map((a, i) => h('button', { class: 'card mcard', 'aria-label': `Sujet du ${fmtDate(a.t)} : ${a.ok} sur ${a.total}`, onclick: () => UI.go('brevetResult', i) },
    h('span', { class: 'mc-name' }, h('strong', { text: `${a.ok} / ${a.total} bonnes réponses` }), h('small', { text: fmtDate(a.t) })), h('span', { class: 'mc-stars', text: `${Brevet.note(a)} / ${B.POINTS}` }))).reverse().slice(0, B.SHOWN), list = n ? h('div', { class: 'list' }, rows) : null;
  const start = () => { Brevet.start(); UI.go('brevetQ'); }, about = h('p', { html: `<strong>${B.QUESTIONS} questions</strong>, ${B.MINUTES} minutes, <strong>sans calculatrice</strong>, sur ${B.POINTS} points. Aucune justification. La correction arrive à la fin.` });
  UI.show(h('div', { class: 'lp' }, UI._bvTop('🎓 Brevet', 'Retour à l’accueil', () => UI.go('home')),
    h('p', { class: 'prompt', text: 'Partie 1 : les automatismes' }),
    about,
    Brevet.cur ? h('button', { class: 'btn big', text: '▶ Reprendre mon sujet', onclick: () => UI.go('brevetQ') }) : null,
    h('button', { class: Brevet.cur ? 'btn alt' : 'btn big', text: 'Commencer un nouveau sujet', onclick: () => { if (!Brevet.cur || confirm('Abandonner le sujet commencé ?')) start(); } }),
    h('button', { class: 'btn alt', text: '🎯 S’entraîner par thème', onclick: () => UI.go('brevetThemes') }),
    h('button', { class: 'btn alt', text: '📝 Partie 2 : problèmes guidés', onclick: () => UI.go('brevetPb') }),
    h('button', { class: 'btn alt', text: `🏁 Brevet blanc, sur ${B.BLANC_ON}`, onclick: () => UI.go('brevetBlanc') }),
    skip.length ? h('button', { class: 'btn alt', text: `Notions pas encore vues (${skip.length})`, onclick: () => UI.go('brevetSkip') }) : null,
    n ? h('h2', { text: 'Mes derniers sujets' }) : null, list));
  UI.tighten(); while (rows.length > 1 && !UI.fits()) rows.pop().remove();   // les plus anciens cèdent la place, puis la présentation
  UI.squeeze([about]);
};

// Notions écartées : l'élève les remet quand il veut
UI.screens.brevetSkip = function () {
  const h = UI.h, list = Brevet.skipped(); if (!list.length) return UI.go('brevet');
  UI.show(h('div', { class: 'lp' }, UI._bvTop('Pas encore vues', 'Retour au brevet', () => UI.go('brevet')),
    h('p', { text: 'Ces notions ne sont plus posées. Touche une notion pour la remettre dans les sujets.' }),
    h('div', { class: 'list' }, list.map(k => h('button', { class: 'card mcard', 'aria-label': `Remettre : ${Brevet.title(k)}`, onclick: () => { Brevet.unskip(k); UI.screens.brevetSkip(); } }, h('span', { class: 'mc-name' }, h('strong', { text: Brevet.title(k) })), h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '↩' }))))));
};

// Chronomètre : visible ou caché d'un toucher, jamais bloquant
UI._bvClock = function (src = Brevet) {
  const txt = () => { const s = src.time(), a = Math.abs(s); return `${s < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; };
  const el = UI.h('button', { class: 'bvclock', type: 'button', onclick: () => { state.brevet.clock = !state.brevet.clock; Storage.save(); paint(); } });
  const paint = () => { const on = state.brevet.clock, late = on && src.time() < 0; el.textContent = on ? `⏱ ${txt()}` : '⏱'; el.className = 'bvclock' + (late ? ' late' : ''); el.setAttribute('aria-label', on ? `${late ? 'Temps dépassé' : 'Temps restant'} : ${txt()}. Cacher le chronomètre` : 'Afficher le chronomètre'); };
  src.tick(); paint(); if (typeof clearInterval === 'undefined') return el;
  clearInterval(UI._bvTick); UI._bvTick = setInterval(() => { if (!src.cur || el.isConnected === false) return clearInterval(UI._bvTick); src.tick(); paint(); }, 1000);
  return el;
};

// Réponse à une question : cases de fraction, nombre à écrire ou 4 choix. set(a) reçoit chaque changement, submit() la touche Entrée
UI._bvField = function (q, a, set, submit) {
  const h = UI.h;
  if (q.answer) {
    const f = UI.fracInput(q.answer, submit); if (a) { f.boxes[0].value = a.n || ''; f.boxes[1].value = a.d || ''; }
    f.boxes.forEach(b => { b.oninput = () => set({ n: String(f.boxes[0].value), d: String(f.boxes[1].value) }); }); return h('div', { class: 'answer-row has-frin' }, f.el);
  }
  if (q.typed) {
    const inp = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' }); inp.value = a && a.text || '';
    inp.oninput = () => set({ text: inp.value }); inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
    return h('div', { class: 'answer-row' }, inp, q.typed.unit ? h('span', { class: 'unit', text: q.typed.unit }) : null);
  }
  const btns = q.choices.map((t, i) => h('button', { class: 'choice' + (a && a.i === i ? ' selected' : ''), 'aria-pressed': String(!!(a && a.i === i)), text: t, onclick: () => { set({ i }); btns.forEach((b, k) => { b.className = 'choice' + (k === i ? ' selected' : ''); b.setAttribute('aria-pressed', String(k === i)); }); } }));
  return h('div', { class: 'choices' + (!UI.twoCols(q.choices) ? ' long' : q.choices.every(t => t.length <= 14) ? ' short' : ''), role: 'group' }, btns);
};
// Correction d'une question ; back = où revenir après la leçon
UI._bvCard = function (it, back) {
  const h = UI.h, L = Brevet.lesson(it.les);
  return h('div', { class: 'ev-item ' + (it.ok ? 'ok' : 'ko') }, h('strong', { text: it.ok ? '✅ Réussie' : '❌ Ratée' }), h('div', { class: 'prompt', html: it.p }), it.x ? h('div', { class: 'pbextra', html: it.x }) : null, it.fig ? UI.figure(it.fig) : null,
    h('p', { text: `Ta réponse : ${it.g}` }), it.ok ? null : h('p', { text: `Bonne réponse : ${it.c}` }), h('p', { class: 'explain', html: it.e }),
    it.ok || !L ? null : h('button', { class: 'link revise', text: '📖 Revoir la leçon', onclick: () => { UI.lessonBack = back; UI.go('courseLesson', L.id, L.L.id, 0); } }));
};

UI.screens.brevetQ = function () {
  const h = UI.h, c = Brevet.cur, exam = Brevet.exam, home = exam ? 'brevetBlanc' : 'brevet'; if (!c) return UI.go(home);
  const q = Brevet.question(), a = c.ans[c.i], last = c.i === c.qs.length - 1, msg = h('p', { class: 'msg ko', role: 'status', hidden: true });
  const ok = () => { const p = Brevet.problem(q, c.ans[c.i]); msg.hidden = !p; msg.textContent = p; if (p) UI.tighten(); return !p; };
  const move = d => { Brevet.move(d); UI.screens.brevetQ(); };
  const next = () => {
    if (!ok()) return; if (!last) return move(1);
    const n = Brevet.left(); if (exam) { if (!confirm(`${n ? `Il reste ${n} question${n > 1 ? 's' : ''} sans réponse. ` : ''}Terminer la partie 1 ? Tu ne pourras plus y revenir.`)) return; BrevetBlanc.endAuto(); return UI.go('brevetBlancBreak'); }
    if (n && !confirm(`Il reste ${n} question${n > 1 ? 's' : ''} sans réponse. Terminer quand même ?`)) return;
    Brevet.finish(); UI.go('brevetResult', state.brevet.evals.length - 1, true);
  };
  const field = UI._bvField(q, a, v => { msg.hidden = true; Brevet.answer(v); }, next);
  UI.show(h('div', { class: 'lp' + (q.figure ? ' evfig' : '') },
    UI._bvTop(exam ? 'Partie 1' : 'Brevet', 'Mettre le sujet en pause', () => UI.go(home), UI._bvClock()),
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
  const n = a.items.length; k = Math.max(0, Math.min(n - 1, k)); const it = a.items[k], done = () => UI.go('brevetResult', i), to = d => UI.go('brevetReview', i, k + d);
  UI.show(h('div', { class: 'lp' + (it.fig ? ' evfig' : '') }, UI._bvTop(`Correction ${k + 1} / ${n}`, 'Retour au résultat', done),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': k + 1 }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * (k + 1) / n) + '%' } })),
    UI._bvCard(it, () => UI.go('brevetReview', i, k)),
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' }, h('button', { class: 'btn alt', text: k ? '← Précédente' : 'Résultat', onclick: k ? () => to(-1) : done }), h('button', { class: 'btn big', text: k < n - 1 ? 'Suivante ➜' : 'Terminer', onclick: k < n - 1 ? () => to(1) : done })))));
  UI.tighten();
};

// ---------- S'entraîner par thème ----------
UI.screens.brevetThemes = function () {
  const h = UI.h, T = Brevet.themes(), again = T.some(t => t.open && t.again);
  UI.show(h('div', { class: 'lp' }, UI._bvTop('🎯 Par thème', 'Retour au brevet', () => UI.go('brevet')),
    h('p', { text: `${CONFIG.BREVET.TRAIN} questions, corrigées une par une.` + (again ? ' 🔁 = à retravailler.' : '') }),
    h('div', { class: 'bvgrid' }, T.map(t => { const sub = !t.open ? 'Pas encore vu' : t.last ? `Dernier : ${t.last[0]} / ${t.last[1]}` : t.again ? 'À retravailler' : 'À commencer', re = t.open && t.again;
      return h('button', { class: 'card bvth', disabled: !t.open, 'aria-label': `${t.name}. ${sub}${re && t.last ? '. À retravailler' : ''}`, onclick: () => { if (Brevet.train(t.id)) UI.go('brevetTrain'); } }, h('strong', { text: t.name }), h('small', { text: sub + (re ? ' 🔁' : '') })); }))));
  UI.tighten();
};

UI.screens.brevetTrain = function () {
  const h = UI.h, t = Brevet.tr; if (!t) return UI.go('brevetThemes');
  const N = CONFIG.BREVET.TRAIN, q = t.qs[t.i], it = t.res[t.i], msg = h('p', { class: 'msg ko', role: 'status', hidden: true }), again = () => UI.screens.brevetTrain();
  const say = m => { msg.hidden = false; msg.textContent = m; UI.tighten(); };
  const check = () => { if (Brevet.blank(q, t.a)) return say(q.typed || q.answer ? 'Écris ta réponse.' : 'Choisis une réponse.'); const p = Brevet.problem(q, t.a); if (p) return say(p); Brevet.trainCheck(); again(); };
  const next = () => { if (Brevet.trainNext()) again(); else UI.go('brevetTrainEnd'); };
  UI.show(h('div', { class: 'lp' + (q.figure ? ' evfig' : '') }, UI._bvTop(Brevet.themeName(t.th), 'Arrêter l’entraînement', () => { Brevet.tr = null; UI.go('brevetThemes'); }),
    h('p', { class: 'count', text: `Question ${t.i + 1} / ${N} · sans calculatrice` }),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': N, 'aria-valuenow': t.res.length }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * t.res.length / N) + '%' } })),
    it ? UI._bvCard(it, () => UI.go('brevetTrain')) : [h('div', { class: 'prompt', html: q.prompt }), q.figure ? UI.figure(q.figure) : null, UI._bvField(q, t.a, v => { msg.hidden = true; t.a = v; }, check), msg,
      Brevet.trainCanSwap() ? h('button', { class: 'link', text: 'Pas encore vu : changer de question', onclick: () => { Brevet.trainSwap(); again(); } }) : null],
    h('div', { class: 'pagefoot' }, h('button', { class: 'btn big', text: !it ? 'Valider' : t.res.length < N ? 'Suivante ➜' : 'Voir mon résultat', onclick: it ? next : check }))));
  UI.tighten();
};

UI.screens.brevetTrainEnd = function () {
  const h = UI.h, t = Brevet.tr; if (!t || !t.res.length) return UI.go('brevetThemes');
  const n = t.res.length, ok = t.res.filter(x => x.ok).length, out = () => { Brevet.tr = null; UI.go('brevetThemes'); };
  UI.show(h('div', { class: 'lp' }, UI._bvTop(Brevet.themeName(t.th), 'Retour aux thèmes', out),
    h('div', { class: 'center' }, ok === n ? UI.confetti() : null, UI.tiki(ok * 3 >= n * 2 ? 'celebrate' : 'point', 'big'), h('p', { class: 'score', text: `${ok} / ${n}` }),
      h('p', { text: ok === n ? 'Sans faute, bravo !' : 'Les types de questions ratés reviendront plus souvent.' })),
    h('button', { class: 'btn big', text: `Encore ${CONFIG.BREVET.TRAIN} questions`, onclick: () => { Brevet.train(t.th); UI.go('brevetTrain'); } }),
    h('button', { class: 'btn alt', text: 'Choisir un autre thème', onclick: out })));
  UI.tighten();
};
