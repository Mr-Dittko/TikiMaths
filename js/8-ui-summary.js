/* ===== 8 · UI SUMMARY : bilan de fin de série ===== */
UI.screens.summary = function () {
  const h = UI.h, S = Session, sum = S.summary(), ratio = sum.total ? sum.ok / sum.total : 0;
  const tier = CONFIG.SUMMARY_TIERS.find(t => ratio >= t.min);
  const errs = sum.errors.map(e => h('li', { class: 'err' },
    h('p', { class: 'err-q', html: e.prompt }),
    h('p', { text: `Ta réponse : ${e.choices[e.chosen]} · Bonne réponse : ${e.choices[e.answerIndex]}` }),
    h('p', { class: 'explain', html: e.explain })));
  UI.show(
    h('h1', { text: 'Bilan' }),
    h('p', { class: 'score', text: `${sum.ok} / ${sum.total}` }),
    h('p', { text: tier.text }),
    h('p', { class: 'muted', text: `Durée : ${UI.duration(sum.sec)}` }),
    sum.errors.length ? [h('h2', { text: 'À revoir' }), h('ul', { class: 'errs' }, errs)] : null,
    sum.errors.length ? h('button', { class: 'btn big', text: 'Refaire les erreurs', onclick: () => { if (S.retryErrors()) UI.go('session'); } }) : null,
    h('button', { class: 'btn' + (sum.errors.length ? ' alt' : ' big'), text: 'Rejouer', onclick: () => UI.launch({ cats: sum.mode === 'errors' ? null : UI.lastCats }) }),
    h('button', { class: 'btn alt', text: 'Accueil', onclick: () => UI.go('home') }));
};
