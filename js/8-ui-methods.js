/* ===== 8 · UI MÉTHODES : leçon en 3 touches (cours, « Pas à pas », « Voir la méthode ») et offre après erreur. Le carnet et l'atelier ont été retirés au build 193 ===== */
// Tiki, le guide : image selon l'humeur (happy | think | point | celebrate | sad), taille '' | 'big' | 'huge'. Toujours décoratif.
UI.TIKI_MOODS = ['happy', 'think', 'point', 'celebrate', 'sad'];
UI.tiki = (mood, size) => UI.h('img', { class: 'tiki ' + (size || ''), src: `img/tiki/tiki_${UI.TIKI_MOODS.includes(mood) ? mood : 'happy'}.webp`, alt: '', 'aria-hidden': 'true', width: 512, height: 512 });
UI.pick = arr => arr[Math.floor(Math.random() * arr.length)];

// ---------- Leçon en 3 touches (page plein écran). onDone(completed) à la fin ou à la sortie ----------
UI.screens.lesson = function (schema, id, onDone, opts = {}) {
  const h = UI.h, steps = opts.help ? MethodKit.helpSteps(schema) : MethodKit.steps(schema), finish = onDone || (() => UI.go('train'));
  let i = 0, picked = [];
  const leave = completed => {
    if (!completed) return finish(false);
    if (opts.help) return finish(true);   // aide pas à pas
    MethodEngine.completeMethodLesson(id); Storage.save();   // la méthode ne sera plus proposée d'elle-même
    finish(true);
  };
  const draw = () => {
    const st = steps[i], a = st.act, tap = a.type === 'tap', cut = a.type === 'cut';
    picked = [];
    const box = h('div', { class: 'mbox' });
    box.innerHTML = cut ? UI.cutHtml(a, st.bars[0]) : UI.methodBarHtml(st.bars[0], { tap });
    const calc = a.calc ? h('div', { class: 'ml-calc', 'aria-live': 'polite' }, h('small', { text: 'Calcul' }), h('span', { html: MethodKit.calcLine(a.calc, [], a.need || 0) })) : null;
    const count = tap ? h('p', { class: 'ml-count', 'aria-live': 'polite', text: `0 / ${a.need} ${a.unit || 'part'}${a.need > 1 ? 's' : ''}` }) : null;
    const go = h('button', { class: 'btn big', disabled: tap || cut, text: a.type === 'btn' ? a.label : a.type === 'end' ? (opts.help ? '↩ Retour à l’exercice' : '✅ J’ai compris !') : 'Suivant ➜',
      onclick: () => { if (a.type === 'end') leave(true); else { i++; draw(); } } });
    if (cut) UI.bindCut(box, a, () => { go.disabled = false; });
    if (tap) box.querySelectorAll('.mcell[data-i], .mcol[data-i]').forEach(cell => cell.addEventListener('click', () => {
      const k = Number(cell.dataset.i), at = picked.indexOf(k);
      if (at >= 0) picked.splice(at, 1);
      else if ((a.ok && !a.ok.includes(k)) || picked.length >= a.need) { cell.classList.add('shake'); setTimeout(() => cell.classList.remove('shake'), 400); return; }
      else picked.push(k);
      cell.classList.toggle('sel', picked.includes(k));
      count.textContent = `${picked.length} / ${a.need} ${a.unit || 'part'}${a.need > 1 ? 's' : ''}`;
      go.disabled = picked.length !== a.need;
      count.classList.toggle('ok', picked.length === a.need);
      if (calc) { const sp = calc.querySelector('span'); sp.innerHTML = UI.fracs(MethodKit.calcLine(a.calc, picked, a.need)); calc.classList.toggle('ok', picked.length === a.need); }
    }));
    UI.show(
      h('header', { class: 'top' }, UI.tiki(i === steps.length - 1 ? 'celebrate' : 'think'), h('div', { class: 'dots', role: 'img', 'aria-label': `Étape ${i + 1} sur ${steps.length}` }, steps.map((_, k) => h('span', { class: k <= i ? 'on' : '' }))),
        h('button', { class: 'icon-btn', 'aria-label': 'Fermer la leçon', text: '✕', onclick: () => leave(false) })),
      h('div', { class: 'bubble' }, h('p', { class: 'ml-say', html: st.say })), box,
      st.bars[0].anim ? h('button', { class: 'btn alt small replay', text: '↻ Revoir l’animation', onclick: () => { box.innerHTML = UI.methodBarHtml(st.bars[0], { tap }); } }) : null, calc, count, go);
  };
  draw();
};

// ---------- Offre de méthode après une erreur (bloc inséré dans la correction) ----------
// kind : 'full' (1re fois : bien visible) | 'bubble' (ensuite). proceed : suite de la série après la leçon.
UI.methodOfferBlock = function (question, kind, proceed) {
  const h = UI.h, id = question.method, box = h('div', { class: 'offer ' + kind });
  const answer = yes => { MethodEngine.methodOfferAnswer(id, yes); Storage.save(); if (yes) UI.go('lesson', question.schema, id, () => proceed()); else box.hidden = true; };
  box.append(UI.tiki('point', kind === 'full' ? 'big' : ''), h('div', { class: 'offer-body' },
    h('p', { class: 'offer-hook', text: `« ${UI.pick(METHODS[id].hooks)} »` }),
    h('div', { class: 'row' }, h('button', { class: 'btn', text: '🔍 Montre-moi !', onclick: () => answer(true) }), h('button', { class: 'btn alt', text: 'Passer', onclick: () => answer(false) }))));
  return box;
};
