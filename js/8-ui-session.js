/* ===== 8 · UI SESSION : question + correction ===== */
UI.screens.session = function () {
  const h = UI.h, S = Session, q = S.current();
  if (!q) { UI.go('summary'); return; }
  const pct = Math.round((S.index() - 1) * 100 / S.total);
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const btns = q.choices.map((c, i) => h('button', { class: 'choice', text: c, onclick: () => answer(i) }));

  function answer(i) {
    const r = S.answer(i);
    if (!r) return;
    btns.forEach((b, k) => {
      b.disabled = true;
      if (k === r.correctIndex) { b.classList.add('correct'); b.textContent = '✓ ' + b.textContent; }
      else if (k === i) { b.classList.add('wrong'); b.textContent = '✗ ' + b.textContent; }
    });
    fb.append(...[
      h('p', { class: 'verdict ' + (r.ok ? 'ok' : 'ko'), text: r.ok ? '✅ Bravo !' : '❌ Pas tout à fait' }),
      r.ok ? null : h('p', { text: `Bonne réponse : ${r.correct}` }),
      h('p', { class: 'explain', html: r.explain }),
      // L'écran de méthode arrive en phase 4 : l'offre est déjà calculée par le moteur
      h('button', { class: 'btn big', text: r.last ? 'Voir le bilan' : 'Suivant', onclick: () => { S.next(); UI.go(S.current() ? 'session' : 'summary'); } })
    ].filter(Boolean));
    fb.querySelector && fb.querySelector('.btn') && fb.querySelector('.btn').focus();
  }

  UI.show(
    h('header', { class: 'top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Quitter la série', text: '✕', onclick: () => { if (confirm('Quitter la série ? Tes réponses déjà données restent enregistrées.')) UI.go('home'); } }),
      h('p', { class: 'count', text: `${S.index()} / ${S.total}` })),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct }, h('div', { class: 'progress-fill', style: { width: pct + '%' } })),
    h('h1', { class: 'prompt', html: q.prompt }),
    q.isReview ? h('p', { class: 'muted small', text: '↻ Une question à revoir' }) : null,
    h('div', { class: 'choices' }, btns),
    fb);
};
