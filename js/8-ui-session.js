/* ===== 8 · UI SESSION : question + correction ===== */
UI.screens.session = function () {
  const h = UI.h, S = Session, q = S.current();
  if (!q) { UI.go('summary'); return; }
  UI.rv && UI.rv('sq.' + Review.hash(q.key), `Question de série (${q.cat || ''})`, `${Review.plain(q.prompt)} → bonne réponse : ${q.choices[q.answerIndex]}. ${Review.plain(q.explain)}`);
  const pct = Math.round((S.index() - 1) * 100 / S.total);
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' }), progEl = h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct }, h('div', { class: 'progress-fill', style: { width: pct + '%' } }));
  const figEl = q.figure ? UI.figure(q.figure) : null;
  const promptEl = h('h1', { class: 'prompt', html: q.prompt }), offerTiki = () => (fb.querySelector ? fb.querySelector('.tiki') : null);
  const btns = q.choices.map((c, i) => h('button', { class: 'choice', text: c, onclick: () => answer(i) }));

  const proceed = () => { S.next(); UI.go(S.current() ? 'session' : 'summary'); };
  function answer(i) {
    const r = S.answer(i);
    if (!r) return;
    btns.forEach((b, k) => {
      b.disabled = true;
      if (k === r.correctIndex) { b.classList.add('correct'); UI.setText(b, '✓ ' + (b._raw || b.textContent)); }
      else if (k === i) { b.classList.add('wrong'); UI.setText(b, '✗ ' + (b._raw || b.textContent)); }
    });
    fb.append(...[
      h('p', { class: 'verdict ' + (r.ok ? 'ok' : 'ko'), text: r.ok ? '✅ Bravo !' : '❌ Pas tout à fait' }),
      r.ok ? null : h('p', { text: `Bonne réponse : ${r.correct}` }),
      h('p', { class: 'explain', html: r.explain }),
      r.offer ? UI.methodOfferBlock(q, r.offer, proceed) : null,
      !r.ok && !r.offer && q.schema ? h('button', { class: 'link', text: '💡 Voir la méthode', onclick: () => UI.go('lesson', q.schema, q.method, () => proceed()) }) : null,
      h('button', { class: 'btn big', text: r.last ? 'Voir le bilan' : 'Suivant', onclick: proceed })
    ].filter(Boolean));
    // La correction doit tenir à l'écran : on ne garde que la bonne réponse et celle choisie, puis seulement la bonne
    if (!UI.fits()) btns.forEach((b, k) => { b.hidden = k !== r.correctIndex && k !== i; });
    UI.squeeze([...btns.filter((b, k) => k !== r.correctIndex), progEl, offerTiki(), promptEl, figEl]);
    fb.querySelector && fb.querySelector('.btn') && fb.querySelector('.btn').focus();
  }

  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Quitter la série', text: '✕', onclick: () => { if (confirm('Quitter la série ? Tes réponses déjà données restent enregistrées.')) UI.go('home'); } }),
      h('p', { class: 'count', text: `${S.index()} / ${S.total}` })),
    progEl,
    promptEl,
    figEl,
    q.isReview ? h('p', { class: 'muted small', text: '↻ Une question à revoir' }) : null,
    h('div', { class: 'choices' }, btns),
    fb));
};
