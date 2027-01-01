/* ===== 8 · UI ÉVALUATIONS : passage, résultat, historique, barre d'onglets ===== */
const NAV_TABS = [['home', 'Accueil'], ['chapters', 'Chapitres'], ['cahier', 'Cahier'], ['evals', 'Évaluations']];
const NAV_OF = { home: 'home', chapters: 'chapters', lessonSearch: 'chapters', chapter: 'chapters', cours: 'chapters', coursStep: 'chapters', manip: 'chapters', serie: 'chapters', evalIntro: 'chapters', evals: 'evals', evalDetail: 'evals', progress: 'home', settings: 'home', reviewNotes: 'home', teacher: 'home', settingsLook: 'home', settingsSave: 'home', method: 'home', methods: 'home', train: 'home', manipColor: 'chapters', cahier: 'cahier', cahierBook: 'cahier', cahierPage: 'cahier', collection: 'home', collectionItem: 'home', brevet: 'home', brevetSkip: 'home', brevetThemes: 'home', brevetPb: 'home', brevetBlanc: 'home' };

// Barre d'onglets en bas : seulement sur les écrans « de navigation » (pas pendant une série, une leçon, une évaluation…)
UI.updateNav = function (name) {
  if (NAV_OF[name]) this.lessonFrom = null;   // écran de navigation : on n'est plus dans la leçon trouvée par « Chercher »
  if (typeof document === 'undefined' || !document.body) return;
  if (!this._nav) {
    this._nav = UI.h('nav', { class: 'tabbar', 'aria-label': 'Navigation' });
    document.body.append(this._nav);
  }
  const tab = NAV_OF[name];
  this._nav.hidden = !tab;
  if (document.body.classList && document.body.classList.toggle) document.body.classList.toggle('with-nav', !!tab);
  this._nav.replaceChildren(...NAV_TABS.map(([id, label]) => UI.h('button', { class: 'tab' + (tab === id ? ' on' : ''), 'aria-current': tab === id ? 'page' : 'false', onclick: () => { if (tab !== id) UI.go(id); } },
    UI.icon(id), UI.h('small', { text: label }))));
};

const fmtDate = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const pctOf = a => Math.round(100 * a.ok / a.total);

UI.screens.evalIntro = function (id) {
  const h = UI.h, c = CHAPTERS[id], r = Chapters.rec(id), last = r.evals[r.evals.length - 1];
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Évaluation' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    h('p', { class: 'prompt', text: `${c.title} : ${Chapters.evalSpecs(id).length} questions.` }),
    state.settings.grade > (c.evalTop || 4) ? h('p', { text: `Niveau des questions : ${CONFIG.GRADE_LABELS[c.evalTop - 1]}.` }) : c.evalByGrade || state.settings.grade < (c.evalGrade || 1) ? h('p', { text: `${state.settings.grade < (c.evalGrade || 1) ? 'Ce chapitre est en avance sur ta classe. Niveau des questions' : 'Les questions suivent ta classe'} : ${CONFIG.GRADE_LABELS[Math.max(state.settings.grade, c.evalGrade || 1) - 1]}.` }) : null,
    h('p', { text: `Pas de correction pendant le test : tu la verras à la fin. Pour valider le chapitre, il faut ${CONFIG.EVAL_PASS_PCT} % de réussite, sur ${CONFIG.EVAL_PASS_DAYS} jours différents. Avec ${CONFIG.EVAL_TOP_PCT} % ou plus, il est maîtrisé.` }),
    last ? h('p', { class: 'muted', text: `Dernier essai : ${last.ok} / ${last.total} (${fmtDate(last.t)}).` }) : null,
    h('button', { class: 'btn big', text: 'Commencer', onclick: () => { Evaluation.start(id); UI.go('eval'); } })));
  UI.tighten(); UI.squeeze([document.querySelector('.lp > .muted')]);
};

UI.screens.eval = function () {
  const h = UI.h, E = Evaluation.cur;
  if (!E) return UI.go('chapters');
  const q = Evaluation.question(), calc = q.calc ? UI.calcBtn(q.calc) : null;
  if (UI.closeCalc) UI.closeCalc();
  const build = () => {
    const last = !Evaluation.hasNext(), p = E.picks[E.i];
    return [h('header', { class: 'top' }, h('h1', { text: 'Évaluation' }), h('button', { class: 'icon-btn', 'aria-label': 'Abandonner', text: '✕', onclick: () => { if (confirm('Abandonner l’évaluation ? Rien ne sera enregistré.')) { Evaluation.cur = null; UI.go('chapter', E.ch); } } })),
      h('p', { class: 'count', text: `Question ${E.i + 1} / ${E.qs.length}` }),
      h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(100 * E.i / E.qs.length) }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * E.i / E.qs.length) + '%' } })),
      h('p', { class: 'prompt', html: q.prompt }),
      q.figure ? UI.figure(q.figure) : null, calc,
      h('div', { class: 'choices', role: 'group' }, q.choices.map((t, i) => h('button', { class: 'choice' + (p === i ? ' selected' : ''), 'aria-pressed': String(p === i), text: t, onclick: () => { Evaluation.pick(i); UI.refresh(h('div', { class: 'lp' + (q.figure ? ' evfig' : '') }, ...build())); UI.tighten(); } }))),
      h('button', { class: 'btn big', disabled: p === undefined, text: last ? 'Terminer' : 'Suivant', onclick: () => {
        if (last) { const st = Hero.stage(); Evaluation.finish(); UI.evolved = Hero.stage() > st; UI.go('evalDetail', E.ch, Chapters.rec(E.ch).evals.length - 1, true); }
        else { Evaluation.next(); UI.screens.eval(); } } })];
  };
  UI.show(h('div', { class: 'lp' + (q.figure ? ' evfig' : '') }, ...build())); UI.tighten();
};

// Résultat d'un essai (juste après, ou depuis l'historique)
UI.screens.evalDetail = function (id, i, fresh) {
  const h = UI.h, c = CHAPTERS[id], a = Chapters.rec(id).evals[i];
  if (!a) return UI.go('evals');
  const errs = a.items.filter(x => !x.ok).length, pc = pctOf(a);
  const ok = pc >= CONFIG.EVAL_PASS_PCT;
  const start = mode => { if (Evaluation.redo(id, a, mode)) UI.go('eval'); };
  const won = fresh && Chapters.status(id) === 'validated';
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: fresh ? 'Résultat' : `${c.title} · ${fmtDate(a.t)}` }), h('button', { class: 'icon-btn', 'aria-label': 'Fermer', text: '✕', onclick: () => UI.go(fresh ? 'chapter' : 'evals', ...(fresh ? [id] : [])) })),
    h('div', { class: 'center' }, ok ? UI.confetti() : null, UI.tiki(ok ? 'celebrate' : errs > a.total / 2 ? 'sad' : 'point', 'big'), h('p', { class: 'score', text: `${a.ok} / ${a.total} (${pc} %)` }),
      ok && won ? null : h('p', { class: 'verdict ' + (ok ? 'ok' : 'ko'), text: ok ? '✅ Seuil atteint !' : `Seuil : ${CONFIG.EVAL_PASS_PCT} %. Relis les corrections, puis repasse le test.` }),
      won ? h('div', {}, h('p', { class: 'verdict ok', text: Chapters.mastered(id) ? '🏅 Chapitre maîtrisé !' : '🏆 Chapitre validé !' }), Hero.chosen() && UI.evolved ? h('div', { class: 'evolve' }, UI.avatar('small'), h('p', { text: `Ton personnage devient : ${Hero.stageName()} !` })) : Hero.chosen() && Hero.toNext() ? h('p', { class: 'muted', text: `Prochaine évolution : ${Hero.need()}.` }) : null) : fresh && ok ? h('p', { class: 'muted', text: `Encore une réussite un autre jour pour valider le chapitre.` }) : null),
    errs ? h('button', { class: 'btn big', text: `Repasser mes erreurs (${errs})`, onclick: () => start('errors') }) : null,
    h('button', { class: 'btn' + (errs ? ' alt' : ' big'), text: 'Repasser tout le test', onclick: () => start('all') }),
    h('button', { class: 'btn alt', text: '📖 Voir la correction', onclick: () => UI.go('evalReview', id, i, 0, fresh) }),
    h('button', { class: 'btn alt', text: 'Retour', onclick: () => UI.go(fresh ? 'chapter' : 'evals', ...(fresh ? [id] : [])) })));
  UI.tighten(); UI.squeeze([document.querySelector('.lp .center > img'), document.querySelector('.lp > .btn:last-child')]);   // Retour : la croix fait la même chose
};

// Correction : une question par écran
UI.screens.evalReview = function (id, i, k = 0, fresh) {
  const h = UI.h, a = Chapters.rec(id).evals[i];
  if (!a) return UI.go('evals');
  const n = a.items.length; k = Math.max(0, Math.min(n - 1, k)); const it = a.items[k];
  UI.show(h('div', { class: 'lp' + (it.fig ? ' evfig' : '') },
    h('header', { class: 'top' }, h('h1', { text: `Correction ${k + 1} / ${n}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au résultat', text: '✕', onclick: () => UI.go('evalDetail', id, i, fresh) })),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': k + 1 }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * (k + 1) / n) + '%' } })),
    h('div', { class: 'ev-item ' + (it.ok ? 'ok' : 'ko') },
      h('strong', { text: `${it.ok ? '✅ Réussie' : '❌ Ratée'}` }), h('p', { class: 'prompt', html: it.p }),
      it.fig ? UI.figure(it.fig) : null,
      h('p', { text: it.ok ? `Ta réponse : ${it.g}` : `Ta réponse : ${it.g} — Bonne réponse : ${it.c}` }),
      it.e ? h('p', { class: 'explain', html: it.e }) : null,
      it.ok ? null : UI.reviseBtn(it.ref, () => UI.go('evalReview', id, i, k, fresh))),
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' },
      k > 0 ? h('button', { class: 'btn alt', text: '← Précédente', onclick: () => UI.go('evalReview', id, i, k - 1, fresh) }) : h('button', { class: 'btn alt', text: 'Résultat', onclick: () => UI.go('evalDetail', id, i, fresh) }),
      k < n - 1 ? h('button', { class: 'btn big', text: 'Suivante ➜', onclick: () => UI.go('evalReview', id, i, k + 1, fresh) }) : h('button', { class: 'btn big', text: 'Terminer', onclick: () => UI.go('evalDetail', id, i, fresh) })))));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};

// Onglet Évaluations : historique de tous les chapitres
UI.screens.evals = function () {
  const h = UI.h, hist = Evaluation.history();
  const rows = hist.map(({ ch, i, att }) => h('button', { class: 'card mcard', 'aria-label': `${CHAPTERS[ch].title}, ${att.ok} sur ${att.total}, ${fmtDate(att.t)}`, onclick: () => UI.go('evalDetail', ch, i) },
    h('span', { class: 'card-icon', 'aria-hidden': 'true', text: pctOf(att) >= CONFIG.EVAL_PASS_PCT ? '✅' : '📝' }),
    h('span', { class: 'mc-name' }, h('strong', { text: CHAPTERS[ch].title }), h('small', { text: `${fmtDate(att.t)}${att.kind === 'redo' ? ' · repassée' : ''}` })),
    h('span', { class: 'mc-stars', text: `${att.ok}/${att.total}` })));
  UI.show(h('header', { class: 'top' }, h('h1', { text: 'Évaluations' }), UI.gear()),
    hist.length ? [h('p', { class: 'muted', text: 'Touche un essai pour revoir la correction et le repasser.' }), h('div', { class: 'list' }, rows)]
      : [h('p', { text: 'Aucune évaluation pour le moment.' }), h('p', { class: 'muted', text: 'Tu les passes à la fin d’un chapitre.' }), h('button', { class: 'btn big', text: 'Voir les chapitres', onclick: () => UI.go('chapters') })]);
};
