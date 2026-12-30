/* ===== 8 · UI MÉTHODES : carnet, fiche, leçon en 3 touches, offre après erreur, atelier ===== */
// Tiki, le guide : image selon l'humeur (happy | think | point | celebrate | sad), taille '' | 'big' | 'huge'. Toujours décoratif.
UI.TIKI_MOODS = ['happy', 'think', 'point', 'celebrate', 'sad'];
UI.tiki = (mood, size) => UI.h('img', { class: 'tiki ' + (size || ''), src: `img/tiki/tiki_${UI.TIKI_MOODS.includes(mood) ? mood : 'happy'}.webp`, alt: '', 'aria-hidden': 'true', width: 512, height: 512 });
UI.pick = arr => arr[Math.floor(Math.random() * arr.length)];
UI.stars = id => { const n = MethodEngine.methodStars(id), max = 3 + (CONFIG.METHODS.EXTRA[id] ? 1 : 0); return '★'.repeat(n) + '☆'.repeat(max - n); };

// ---------- Carnet : liste des méthodes ----------
UI.screens.methods = function () {
  const h = UI.h, tot = MethodEngine.methodTotalStars(), max = MethodEngine.methodMaxStars();
  const cards = Object.keys(METHODS).map(id => h('button', { class: 'card mcard m-' + id, onclick: () => UI.go('method', id), 'aria-label': `${METHODS[id].name}, ${MethodEngine.methodStars(id)} étoile(s)` },
    h('span', { class: 'card-icon', 'aria-hidden': 'true', text: METHODS[id].icon }),
    h('span', { class: 'mc-name' }, h('strong', { text: METHODS[id].name }), h('small', { text: METHODS[id].tagline })),
    h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: UI.stars(id) })));
  UI.show(h('div', { class: 'lp cl' },
    h('header', { class: 'top' }, h('h1', { text: 'Méthodes' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('div', { class: 'tiki-say' }, UI.tiki('happy'), h('p', { html: `Mes astuces en schémas ! ★ <strong>${tot} / ${max}</strong>` })),
    h('div', { class: 'list' }, cards)));
};

// ---------- Fiche d'une méthode ----------
UI.screens.method = function (id) {
  const h = UI.h, me = METHODS[id], m = state.methods[id], extra = CONFIG.METHODS.EXTRA[id];
  const star = (on, label, cls) => h('span', { class: 'star' + (on ? ' on ' + (cls || '') : '') }, h('b', { 'aria-hidden': 'true', text: '★' }), h('small', { text: label }), h('span', { class: 'sr', text: on ? ' obtenue' : ' pas encore' }));
  const lessons = Object.keys(me.lessons).map(k => h('button', { class: 'btn alt left', text: me.lessons[k] + (MethodKit.KIND_GRADES[id] ? ` (${CONFIG.GRADE_LABELS[MethodKit.KIND_GRADES[id][k] - 1]})` : ''), onclick: () => UI.go('lesson', MethodKit.sample(k), id, () => UI.go('method', id)) }));
  // Deux onglets pour que chaque écran tienne dans la fenêtre : « À retenir » puis « S'entraîner »
  const body = h('div'); let tab = UI._methodTab && UI._methodTab[id] || 'learn', part = 0;
  const tabs = h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Sections' });
  const paint = () => {
    UI._methodTab = Object.assign(UI._methodTab || {}, { [id]: tab });
    tabs.replaceChildren(...[['learn', '📖 À retenir'], ['train', '🎯 S’entraîner']].map(([k, t]) => h('button', { class: 'choice' + (tab === k ? ' selected' : ''), 'aria-pressed': String(tab === k), text: t, onclick: () => { tab = k; part = 0; paint(); } })));
    if (tab === 'train') {
      body.replaceChildren(...[h('h2', { text: 'Leçons' }), h('div', { class: 'list' }, lessons),
        h('p', { class: 'muted', text: `Atelier : 4 questions, l’aide s’efface peu à peu. ${CONFIG.METHODS.WORKSHOP_PASS} bonnes réponses = ★.${extra && !m.exp ? ` ★ ${extra.label} : termine la leçon « ${extra.title} » (3e).` : ''}` }),
        h('button', { class: 'btn big', text: m.workshop ? 'Refaire un atelier' : 'Commencer l’atelier', onclick: () => UI.go('workshop', id) })]);
      return;
    }
    // « À retenir » : si la liste est trop longue pour l'écran, elle est coupée en plusieurs écrans (Suite ➜)
    const ol = h('ol', {}), pager = h('div', { class: 'row' }), box = h('div', { class: 'recap' }, ol);
    body.replaceChildren(box, pager);
    const tp = { lines: me.recap.map(r => `<li>${r}</li>`), p: ol, barEl: null }; let ch;
    const prev = h('button', { class: 'btn alt', text: '← Avant' }), next = h('button', { class: 'btn alt', text: 'Suite ➜' });
    pager.replaceChildren(prev, next);
    ol.innerHTML = UI.joinLines(tp.lines);
    if (UI.fits()) { pager.replaceChildren(); return; }
    const key = `m.${id}.${window.innerWidth}x${window.innerHeight}`;
    ch = UI._chunks[key] || (UI._chunks[key] = UI.splitLines(tp));
    part = Math.min(part, ch.length - 1);
    ol.innerHTML = UI.joinLines(ch[part]); ol.setAttribute('start', String(1 + ch.slice(0, part).reduce((a, c) => a + c.length, 0)));
    prev.hidden = part === 0; next.hidden = part >= ch.length - 1;
    prev.onclick = () => { part--; paint(); }; next.onclick = () => { part++; paint(); };
    box.setAttribute('aria-label', `Partie ${part + 1} sur ${ch.length}`);
  };
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: `${me.icon} ${me.name}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux méthodes', text: '✕', onclick: () => UI.go('methods') })),
    h('p', { class: 'muted', text: me.tagline }),
    h('div', { class: 'stars3' }, star(m.lesson, 'Leçon', 'bronze'), star(m.workshop, 'Atelier', 'silver'), star(m.gold, 'Maîtrise', 'gold'), extra ? star(m.exp, extra.label, 'exp') : null),
    tabs, body));
  paint();
};

// ---------- Leçon en 3 touches (page plein écran). onDone(completed) à la fin ou à la sortie ----------
UI.screens.lesson = function (schema, id, onDone, opts = {}) {
  const h = UI.h, steps = opts.help ? MethodKit.helpSteps(schema) : MethodKit.steps(schema), finish = onDone || (() => UI.go('method', id));
  let i = 0, picked = [];
  const leave = completed => {
    if (!completed) return finish(false);
    if (opts.help) return finish(true);   // aide pas à pas : pas d'étoile de méthode
    const fresh = MethodEngine.completeMethodLesson(id); Storage.save();
    if (fresh) UI.show(h('div', { class: 'center' }, UI.tiki('celebrate', 'huge'), h('h1', { text: '★ Bravo !' }), h('p', { text: `Tu as obtenu la ★ Leçon de « ${METHODS[id].name} ».` }),
      h('button', { class: 'btn big', text: 'Continuer', onclick: () => finish(true) })));
    else finish(true);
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

// ---------- Atelier : 4 questions, aide qui s'estompe ----------
UI.screens.workshop = function (id, focus) {
  const h = UI.h, qs = MethodEngine.methodWorkshop(id, focus), W = CONFIG.METHODS.WORKSHOP_PASS;
  const LABEL = { full: 'Avec le schéma complet', half: 'Schéma à moitié', none: 'À toi de jouer', transfer: 'Autre situation' };
  let i = 0, ok = 0;
  const next = () => {
    if (i >= qs.length) return result();
    const q = qs[i], hasBar = q.scaffold === 'full' || q.scaffold === 'half', done = { v: false };
    const cutMode = q.scaffold === 'half' && (!q.schema.m || q.schema.m === 'pct') && ['part', 'whole', 'rep'].includes(q.schema.k), cc = cutMode ? MethodKit.calc(q.schema) : null;
    const cutAct = cutMode && cc ? { ok: cc.n, u: cc.u, choices: MethodKit.cutChoices(cc.n), why: q.why } : null, useCut = !!cutAct;
    const why = q.why ? `<div class="mw-why">💡 ${q.why}</div>` : '';
    const barBox = h('div', { class: 'mbox' });
    barBox.innerHTML = useCut ? UI.cutHtml(cutAct) : hasBar ? UI.methodBarHtml(MethodKit.scaffoldBar(q.schema, q.scaffold)) + (q.scaffold === 'full' ? why : '') : '';
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const nx = h('button', { class: 'btn big', hidden: true, text: i + 1 >= qs.length ? 'Voir mon résultat' : 'Suite ➜', onclick: () => { i++; next(); } });
    const btns = q.choices.map((c, k) => h('button', { class: 'choice', disabled: useCut, text: c, onclick: () => pick(k) }));
    const hint = !hasBar ? h('button', { class: 'link', text: '💡 Indice : montre-moi le schéma', onclick: () => { barBox.innerHTML = UI.methodBarHtml(MethodKit.scaffoldBar(q.schema, 'half')) + why; hint.hidden = true; } }) : null;
    function pick(k) {
      if (done.v) return; done.v = true;
      const right = k === q.answerIndex;
      MethodEngine.recordLessonResult(q, right);
      if (right) ok++;
      btns.forEach((b, j) => { b.disabled = true; if (j === q.answerIndex) { b.classList.add('correct'); UI.setText(b, '✓ ' + (b._raw || b.textContent)); } else if (j === k) { b.classList.add('wrong'); b.textContent = '✗ ' + b.textContent; } });
      fb.append(h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), text: right ? '✅ Bravo !' : '❌ Pas tout à fait' }), h('p', { class: 'explain', html: q.explain }));
      nx.hidden = false; nx.focus();
      if (!UI.fits()) btns.forEach((b, j) => { b.hidden = j !== q.answerIndex && j !== k; });
      UI.squeeze([...btns.filter((b, j) => j !== q.answerIndex), barBox, hint]);
    }
    if (useCut) UI.bindCut(barBox, cutAct, () => btns.forEach(b => { b.disabled = false; }));
    UI.show(h('div', { class: 'lp' },
      h('header', { class: 'top' }, h('p', { class: 'count', text: `🎓 Atelier · ${i + 1} / ${qs.length}` }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter l’atelier', text: '✕', onclick: () => UI.go('method', id) })),
      h('p', { class: 'muted small', text: LABEL[q.scaffold] }), barBox,
      h('h1', { class: 'prompt', html: q.prompt }), h('div', { class: 'choices' }, btns), hint, fb, nx));
  };
  const result = () => {
    const r = MethodEngine.finishMethodWorkshop(id, ok); Storage.save();
    UI.show(h('div', { class: 'center' }, UI.tiki(r.passed ? 'celebrate' : 'sad', 'huge'),
      h('h1', { text: r.passed ? (r.fresh ? '★ Argent débloqué !' : 'Atelier réussi !') : 'Presque !' }),
      h('p', { class: 'score', text: `${ok} / ${qs.length}` }),
      h('p', { text: r.passed ? `Tu maîtrises « ${METHODS[id].name} ». Continue à t’en servir en séance pour viser l’or !` : `Il faut ${W} bonnes réponses sur ${qs.length}. Relis la fiche et réessaie !` }),
      h('button', { class: 'btn big', text: r.passed ? '↻ Refaire un atelier' : '↻ Réessayer', onclick: () => UI.go('workshop', id, focus) }),
      h('button', { class: 'btn alt', text: 'Retour à la fiche', onclick: () => UI.go('method', id) })));
  };
  next();
};
