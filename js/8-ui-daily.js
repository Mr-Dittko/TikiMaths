/* ===== 8 · UI DAILY : « Mes 5 minutes » (carte d'accueil, étape du milieu, fin de séance) ===== */
UI.weekDots = function () {
  const h = UI.h, W = Daily.week();
  return h('span', { class: 'week', role: 'img', 'aria-label': `${W.n} jours travaillés cette semaine, objectif ${W.goal}` }, W.days.map((d, i) => h('span', { class: 'wd' + (d.on ? ' on' : '') + (d.today ? ' now' : ''), 'aria-hidden': 'true', text: d.on ? '✓' : 'LMMJVSD'[i] })));
};
UI.weekText = () => { const W = Daily.week(); return W.n >= W.goal ? 'Objectif atteint 🎉' : `${W.n} / ${W.goal} jours cette semaine`; };

// Gros bouton de l'accueil : un « ▶ » au début du titre devient un rond de lecture
UI.dailyBtn = function (title, sub, ok) {
  const h = UI.h, play = title.startsWith('▶ ');
  return h('button', { class: 'daily' + (ok ? ' ok' : ''), onclick: () => UI.startDaily() }, play ? h('span', { class: 'play', 'aria-hidden': 'true', text: '▶ ' }) : null, h('span', { class: 'daily-txt' }, h('strong', { text: play ? title.slice(2) : title }), h('small', { text: sub })));
};

UI.dailyCard = function () {
  const D = Daily.today(), E = Exam.cur(); if (E) return UI.examCard(E, D);
  const [title, sub] = D.step === 2 ? ['✅ Fait pour aujourd’hui', 'À demain !'] : D.step === 1 ? ['▶ Finir mes 5 minutes', ''] : ['▶ Mes 5 minutes', ''];
  return UI.dailyBtn(title, sub ? `${sub} · ${UI.weekText()}` : UI.weekText(), D.step === 2);
};

// Reprend la séance là où elle en est
UI.startDaily = function () {
  const D = Daily.today(), E = Exam.cur(); if (E && !E.left) return UI.go('exam');
  if (D.step === 0) { if (UI.dailySerie()) return; Daily.advance(); }
  if (Daily.today().step === 1) return UI.dailyNext();
  UI.go('daily');
};
UI.dailySerie = function () { if (!Daily.start()) return false; UI.lastCats = null; UI.lastSerie = null; UI.serieBack = null; UI.go('session'); return true; };
UI.dailyNext = function () {
  const N = Daily.today().next, x = N && N.t === 'lesson' ? Daily.lesson(N.k) : null;
  if (x) { UI.lessonBack = null; return UI.go('courseLesson', x.id, x.lid, Chapters.pos(x.id, x.lid).at); }
  if (!UI.dailySerie()) { Daily.finish(); UI.go('daily'); }
};

UI.screens.daily = function () {
  const h = UI.h; Daily.record();
  if (Daily.today().step === 0) return UI.go('home');   // rien de fait aujourd'hui (minuit passé, série interrompue)
  const D = Daily.today(), N = D.next, end = D.step === 2, E = Exam.live(), many = Object.keys(D.res).length > CONFIG.EXAM.PER_DAY + 1, title = k => { const x = Daily.lesson(k); return x ? x.L.title : ''; };
  const rows = many ? [] : Object.entries(D.res).filter(([k]) => Daily.lesson(k)).map(([k, ok]) => h('li', { class: ok ? 'ok' : 'ko' }, h('strong', { text: `${ok ? '✅' : '🔁'} ${title(k)}` }), h('small', { text: !E || !E.ks.includes(k) ? `${CHAPTERS[Daily.lesson(k).id].title} · à revoir ${Daily.when(k)}` : ok ? 'Réussie' : 'À retravailler' })));
  const open = end && D.open && !Daily.done(D.open) ? Daily.lesson(D.open) : null;
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: E ? UI.examTitle(E) : 'Mes 5 minutes' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('div', { class: 'center' }, UI.tiki(end ? 'celebrate' : 'happy'), h('p', { class: 'verdict' + (end ? ' ok' : ''), text: end ? 'C’est fait pour aujourd’hui !' : 'Première partie terminée' }),
      end ? h('p', { text: UI.weekText() }) : null, end ? UI.weekDots() : null),
    rows.length ? h('ul', { class: 'dres' }, rows) : null,
    E && rows.length + many ? h('p', { class: 'dsum', hidden: !many, text: `${Object.values(D.res).filter(Boolean).length} leçons réussies sur ${Object.keys(D.res).length}.` }) : null,
    end ? null : h('p', { text: N.t === 'lesson' ? `Maintenant, lis quelques pages de la leçon « ${title(N.k)} ».` : N.ks.some(k => D.res[k] === false) ? 'Maintenant, on s’entraîne sur ce qui a bloqué.' : 'Maintenant, encore quelques questions.' }),
    end ? null : h('button', { class: 'btn big', text: 'Continuer', onclick: UI.dailyNext }),
    end && E ? h('div', { class: 'row trainrow' }, h('button', { class: 'btn', text: 'Accueil', onclick: () => UI.go('home') }), h('button', { class: 'btn alt', text: '📝 Mon contrôle', onclick: () => UI.go('exam') }))
      : h('button', { class: 'btn' + (end ? ' big' : ' alt'), text: end ? 'Accueil' : 'Plus tard', onclick: () => UI.go('home') }),
    open ? h('button', { class: 'btn alt', text: '📖 Continuer la leçon', onclick: () => UI.go('courseLesson', open.id, open.lid, Chapters.pos(open.id, open.lid).at) }) : null));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
  // Contrôle, titres longs : les leçons réussies laissent la place, puis toute la liste (elle reste dans « Mon contrôle »)
  const sum = document.querySelector('.dsum'); if (sum) for (const s of ['.dres li.ok', '.dres li']) if (!UI.fits()) { sum.hidden = false; document.querySelectorAll(s).forEach(x => { x.hidden = true; }); }
};
