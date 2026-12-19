/* ===== 8 · UI RELECTURE (enseignant) : ✅ valider ou 🚩 à changer + commentaire ; export de tous les drapeaux en un lot ===== */
UI.screens.review = function () {
  const h = UI.h, all = Review.stats();
  const msg = h('p', { class: 'msg', role: 'status' });
  const box = h('textarea', { class: 'code', rows: 6, 'aria-label': 'Drapeaux à copier', spellcheck: 'false', readonly: 'readonly' });
  box.hidden = true;
  const say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const copy = async () => {
    const t = Review.exportText(); if (!t) return say('Aucun drapeau pour le moment.', false);
    box.value = t; box.hidden = false;
    try { await navigator.clipboard.writeText(t); say(`${all.flag} drapeau${all.flag > 1 ? 'x' : ''} copié${all.flag > 1 ? 's' : ''} ! Colle-les dans la conversation avec Claude.`, true); }
    catch (e) { box.focus(); box.select(); say('Texte affiché : copie-le à la main.', true); }
  };
  const pctDone = all.total ? Math.round(100 * all.ok / all.total) : 0, rs = Review.resume();
  const card = g => {
    const s = Review.stats(g.id), next = Review.nextTodo(g.id);
    return h('button', { class: 'card mcard', 'aria-label': `${g.title} : ${s.ok + s.flag + s.fix} relus sur ${s.total}, ${s.flag} drapeaux, ${s.fix} à re-valider`, onclick: () => UI.go('reviewItem', g.id, next < 0 ? 0 : next) },
      h('span', { class: 'card-icon', 'aria-hidden': 'true', text: g.icon }),
      h('span', { class: 'mc-name' }, h('strong', { text: g.title }), h('small', { text: next < 0 ? '✅ Tout est relu' : `${s.ok + s.flag + s.fix} / ${s.total} relus` + (s.flag ? ` · 🚩 ${s.flag}` : '') + (s.fix ? ` · 🔧 ${s.fix}` : '') })),
      h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: next < 0 ? '↻' : '▶' }));
  };
  // Trois vues (cours, questions, drapeaux) pour que chaque écran tienne dans la fenêtre
  const body = h('div'), tabs = h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Vues' });
  let tab = UI._rvTab || 'course';
  const paint = () => {
    UI._rvTab = tab;
    tabs.replaceChildren(...[['course', '📘 Cours'], ['q', '❓ Questions'], ['flags', `🚩 ${all.flag + all.fix}`]].map(([k, t]) => h('button', { class: 'choice' + (tab === k ? ' selected' : ''), 'aria-pressed': String(tab === k), text: t, onclick: () => { tab = k; paint(); } })));
    body.replaceChildren(...(tab === 'course' ? [h('div', { class: 'list' }, Review.groups().filter(g => !g.id.startsWith('q:')).map(card))]
      : tab === 'q' ? [h('div', { class: 'list' }, Review.groups().filter(g => g.id.startsWith('q:')).map(card))]
      : [h('p', { class: 'muted', text: 'Copie tous tes drapeaux d’un coup et colle-les dans la conversation.' }),
        h('button', { class: 'btn big', disabled: !all.flag, text: `📋 Copier mes drapeaux (${all.flag})`, onclick: copy }), box, msg,
        h('button', { class: 'btn alt', disabled: !all.flag, text: 'Marquer les drapeaux comme traités', onclick: () => { if (confirm('Marquer tous les drapeaux comme corrigés ? Ils passeront en 🔧 « à re-valider ». Les ✅ restent.')) { Review.clearFlags(); UI.screens.review(); } } })]));
  };
  paint();
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Relecture' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux réglages', text: '✕', onclick: () => UI.go('settings') })),
    h('p', { class: 'count', text: `${all.ok} validés sur ${all.total} (${pctDone} %) · ✅ ${all.ok} 🚩 ${all.flag} 🔧 ${all.fix} ⏳ ${all.todo}` }),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pctDone) }, h('div', { class: 'progress-fill', style: { width: pctDone + '%' } })),
    rs ? h('button', { class: 'btn big', text: '▶ Reprendre où j’en étais', onclick: () => UI.go('reviewItem', rs.g, rs.i) }) : h('p', { class: 'msg ok', text: '🎉 Tout est relu et validé !' }),
    tabs, body));
};

UI.screens.reviewItem = function (gid, idx) {
  const h = UI.h, list = Review.inGroup(gid), g = Review.groups().find(x => x.id === gid);
  if (!list.length) return UI.go('review');
  idx = (idx + list.length) % list.length;
  const it = list[idx], rec = Review.get(it);
  let q = null;
  const body = h('div', { class: 'rv-body' });
  const flagBox = h('div', { class: 'rv-flag' });
  const paint = () => {
    if (it.text !== undefined) { body.replaceChildren(h('p', { html: it.text })); return; }
    q = q || it.q();
    body.replaceChildren(h('p', { class: 'prompt', html: q.prompt }),
      h('ul', { class: 'rv-choices' }, q.choices.map((t, i) => h('li', { class: i === q.answerIndex ? 'good' : '', text: (i === q.answerIndex ? '✓ ' : '• ') + t }))),
      h('p', { class: 'explain', html: q.explain }));
  };
  const snap = () => it.text !== undefined ? Review.plain(it.text) : `${Review.plain(q.prompt)} → bonne réponse : ${q.choices[q.answerIndex]}. ${Review.plain(q.explain)}`;
  const go = d => UI.go('reviewItem', gid, idx + d);
  const done = () => { const n = Review.nextTodo(gid, idx + 1); if (n < 0) { UI.toast('Groupe terminé 🎉'); UI.go('review'); } else UI.go('reviewItem', gid, n); };
  const ta = h('textarea', { class: 'code', rows: 3, 'aria-label': 'Ce qu’il faut changer', maxlength: String(CONFIG.REVIEW_COMMENT_MAX), placeholder: 'Précisions (facultatif si un motif est choisi)' });
  if (rec && rec.s === 'flag') ta.value = rec.c;
  const tags = new Set(), tagRow = h('div', { class: 'rv-tags', role: 'group', 'aria-label': 'Motifs rapides' }, CONFIG.REVIEW_TAGS.map(t => {
    const b = h('button', { class: 'rv-tag', 'aria-pressed': 'false', text: t, onclick: () => { const on = !tags.has(t); on ? tags.add(t) : tags.delete(t); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); } });
    return b;
  }));
  const fullComment = () => [...tags].join(' · ') + (tags.size && ta.value.trim() ? ' — ' : '') + ta.value.trim();
  const main = h('div', { class: 'rv-main' });
  const openFlag = () => { main.hidden = true; foot.hidden = true; flagBox.replaceChildren(h('p', { class: 'muted', text: it.title }), tagRow, ta,
    h('div', { class: 'row' }, h('button', { class: 'btn alt', text: 'Annuler', onclick: () => { flagBox.replaceChildren(); main.hidden = false; foot.hidden = false; } }),
      h('button', { class: 'btn big', text: 'Enregistrer 🚩', onclick: () => { Review.set(it, 'flag', fullComment(), snap()); done(); } }))); ta.focus(); };
  const foot = h('div', { class: 'pagefoot' },
    h('div', { class: 'row' }, h('button', { class: 'btn big', text: '✅ Valider', onclick: () => { Review.set(it, 'ok', '', ''); done(); } }), h('button', { class: 'btn big danger', text: '🚩 À changer', onclick: openFlag })),
    h('div', { class: 'row' }, h('button', { class: 'btn alt', text: '← Préc.', onclick: () => go(-1) }), it.q ? h('button', { class: 'btn alt', text: '🔄 Autre exemple', onclick: () => { q = null; paint(); } }) : null, h('button', { class: 'btn alt', text: 'Passer →', onclick: () => go(1) })));
  paint();
  main.replaceChildren(...[h('p', { class: 'muted', text: it.title }),
    rec ? h('p', { class: 'chip-status ' + (rec.s === 'ok' ? 'st-validated' : 'st-refresh'), text: rec.s === 'ok' ? '✅ déjà validé' : rec.s === 'fix' ? '🔧 corrigé : à re-valider' + (rec.c ? ' (avant : ' + rec.c + ')' : '') : '🚩 déjà signalé' }) : null,
    h('div', { class: 'recap' }, body)].filter(Boolean));
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Relecture' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour à la liste', text: '✕', onclick: () => UI.go('review') })),
    h('p', { class: 'count', text: `${g.title} · ${idx + 1} / ${list.length}` }),
    main, flagBox, foot));
};
