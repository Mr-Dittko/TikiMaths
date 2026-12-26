/* ===== 8 · UI SUMMARY : bilan de fin de série ===== */
UI.screens.summary = function () {
  const h = UI.h, S = Session, sum = S.summary(), ratio = sum.total ? sum.ok / sum.total : 0;
  const tier = CONFIG.SUMMARY_TIERS.find(t => ratio >= t.min);
  UI.show(h('div', { class: 'lp' },
    h('h1', { text: 'Bilan' }),
    h('div', { class: 'center' }, UI.tiki(ratio >= 0.5 ? 'happy' : 'point'), h('p', { class: 'score', text: `${sum.ok} / ${sum.total}` }), h('p', { text: tier.text }), h('p', { class: 'muted', text: `Durée : ${UI.duration(sum.sec)}` })),
    sum.errors.length ? h('button', { class: 'btn big', text: 'Refaire les erreurs', onclick: () => { if (S.retryErrors()) UI.go('session'); } }) : null,
    sum.errors.length ? h('button', { class: 'btn alt', text: `📖 Voir mes erreurs (${sum.errors.length})`, onclick: () => UI.go('summaryErrors', 0) }) : null,
    h('button', { class: 'btn' + (sum.errors.length ? ' alt' : ' big'), text: 'Rejouer', onclick: () => UI.launch(sum.mode === 'errors' ? {} : UI.lastSerie ? { serie: UI.lastSerie, back: UI.serieBack } : { cats: UI.lastCats }) }),
    UI.serieBack ? h('button', { class: 'btn alt', text: '↩ Revenir à la leçon', onclick: UI.serieBack }) : null,
    h('button', { class: 'btn alt', text: 'Accueil', onclick: () => UI.go('home') })));
};

// Les erreurs de la série : une par écran
UI.screens.summaryErrors = function (k = 0) {
  const h = UI.h, sum = Session.summary(), n = sum.errors.length;
  if (!n) return UI.go('summary');
  k = Math.max(0, Math.min(n - 1, k)); const e = sum.errors[k];
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: `À revoir ${k + 1} / ${n}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au bilan', text: '✕', onclick: () => UI.go('summary') })),
    h('div', { class: 'err' }, h('p', { class: 'prompt', html: e.prompt }), e.figure ? UI.figure(e.figure) : null,
      h('p', { text: `Ta réponse : ${e.typed !== undefined ? e.typed : e.choices[e.chosen]} · Bonne réponse : ${e.choices[e.answerIndex]}` }),
      h('p', { class: 'explain', html: e.explain }), UI.reviseBtn(e.ref, () => UI.go('summaryErrors', k))),
    h('div', { class: 'pagefoot' }, h('div', { class: 'row' },
      k > 0 ? h('button', { class: 'btn alt', text: '← Précédente', onclick: () => UI.go('summaryErrors', k - 1) }) : h('button', { class: 'btn alt', text: 'Bilan', onclick: () => UI.go('summary') })),
      k < n - 1 ? h('button', { class: 'btn big', text: 'Suivante ➜', onclick: () => UI.go('summaryErrors', k + 1) }) : h('button', { class: 'btn big', text: 'Terminer', onclick: () => UI.go('summary') }))));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};
