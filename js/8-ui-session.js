/* ===== 8 · UI SESSION : question + correction ===== */
UI.screens.session = function () {
  const h = UI.h, S = Session, q = S.current();
  const after = S.mode === 'daily' ? 'daily' : S.mode === 'homework' ? 'homework' : S.mode === 'story' ? 'adventures' : 'summary';
  if (!q) { UI.go(after); return; }
  UI.rv && UI.rv('sq.' + Review.hash(q.key || q.prompt), `Question de série (${q.cat || ''})`, `${Review.plain(q.prompt)} → bonne réponse : ${q.choices[q.answerIndex]}. ${Review.plain(q.explain)}`);
  if (q.story) return UI.storyQuestion(q, after);
  const pct = Math.round((S.index() - 1) * 100 / S.total);
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' }), progEl = h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct }, h('div', { class: 'progress-fill', style: { width: pct + '%' } }));
  const figEl = q.figure ? UI.figure(q.figure) : null;
  const promptEl = h('h1', { class: 'prompt', html: q.prompt }), offerTiki = () => (fb.querySelector ? fb.querySelector('.tiki') : null);
  const typed = !!(q.input && q.answer);   // série du chapitre : l'élève écrit sa fraction au lieu de choisir
  const btns = typed ? [] : q.choices.map((c, i) => h('button', { class: 'choice', text: c, onclick: () => answer(i) }));
  const msg = h('p', { class: 'msg ko', role: 'status' });
  const submit = () => {
    if (S.current() !== q) return;
    const v = Answer.frac(frin.values(), q.answer);
    if (v.err) { msg.textContent = v.err; return; }
    const r = S.answerTyped(frin.text(), v.ok);
    msg.textContent = ''; msg.hidden = true; go.hidden = true; frin.lock(v.ok);
    correction(r, v.note);
    UI.squeeze([progEl, offerTiki(), promptEl, figEl, row]);
  };
  const frin = typed ? UI.fracInput(q.answer, submit) : null;
  const go = typed ? h('button', { class: 'btn big alt', text: 'Valider', onclick: submit }) : null;
  const row = typed ? h('div', { class: 'answer-row has-frin' }, frin.el, go) : null;

  const proceed = () => { S.next(); UI.go(S.current() ? 'session' : after); };
  function correction(r, note) {
    fb.append(...[
      h('p', { class: 'verdict ' + (r.ok ? 'ok' : 'ko'), text: r.ok ? '✅ Bravo !' : '❌ Pas tout à fait' }),
      note ? h('p', { text: note }) : null,
      r.ok ? null : h('p', { text: `Bonne réponse : ${r.correct}` }),
      h('p', { class: 'explain', html: r.explain }),
      r.offer ? UI.methodOfferBlock(q, r.offer, proceed) : null,
      !r.ok && !r.offer && q.schema ? h('button', { class: 'link', text: '💡 Voir la méthode', onclick: () => UI.go('lesson', q.schema, q.method, () => proceed()) }) : null,
      r.ok ? null : UI.reviseBtn(q.ref, proceed),
      h('button', { class: 'btn big', text: r.last ? (after === 'summary' ? 'Voir le bilan' : 'Continuer') : 'Suivant', onclick: proceed })
    ].filter(Boolean));
  }
  function answer(i) {
    const r = S.answer(i);
    if (!r) return;
    btns.forEach((b, k) => {
      b.disabled = true;
      if (k === r.correctIndex) { b.classList.add('correct'); UI.setText(b, '✓ ' + (b._raw || b.textContent)); }
      else if (k === i) { b.classList.add('wrong'); UI.setText(b, '✗ ' + (b._raw || b.textContent)); }
    });
    correction(r);
    // La correction doit tenir à l'écran : on ne garde que la bonne réponse et celle choisie, puis seulement la bonne
    if (!UI.fits()) btns.forEach((b, k) => { b.hidden = k !== r.correctIndex && k !== i; });
    UI.squeeze([...btns.filter((b, k) => k !== r.correctIndex), progEl, offerTiki(), promptEl, figEl]);
    if (!UI.fits()) document.querySelector('.lp').className += ' dense';
    fb.querySelector && fb.querySelector('.btn') && fb.querySelector('.btn').focus();
  }

  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' },
      h('button', { class: 'icon-btn', 'aria-label': 'Quitter la série', text: '✕', onclick: () => { if (confirm('Quitter la série ? Tes réponses déjà données restent enregistrées.')) { if (UI.serieBack) UI.serieBack(); else UI.go('home'); } } }),
      h('p', { class: 'count', text: `${S.index()} / ${S.total}` + (q.les ? ` · ${CHAPTERS[q.les.split(':')[0]].title}` : '') })),
    progEl,
    promptEl,
    figEl,
    q.isReview ? h('p', { class: 'muted small', text: '↻ Une question à revoir' }) : null,
    q.calc ? UI.calcBtn(q.calc) : null,
    typed ? row : h('div', { class: 'choices' }, btns),
    typed ? msg : null,
    fb));
};
