/* ===== 8 · UI MINI-PROBLÈMES (Stories) : dessins, recherche, trois coups de pouce, correction. Appelé par l'écran de série. ===== */
// Dessin dans un cadre 320 × H, sur un fond clair fixe (comme une image) : textes toujours foncés
UI.storyScenes = {};   // autres dessins : js/8-ui-stories2.js et 3
UI.storyHtml = function (c) {
  const n = v => Stories._n(v), T = (x, y, s, k = '') => `<text class="${k}" x="${x}" y="${y}" text-anchor="middle">${s}</text>`, E = (x, y, s, z = 24) => `<text x="${x}" y="${y}" font-size="${z}" style="font-size:${z}px" text-anchor="middle">${s}</text>`, L = (k, ...p) => `<polyline class="${k}" points="${p.map(q => q.join()).join(' ')}"/>`, fit = (a, b, W, H) => Math.min(W / a, H / b);
  const corner = (x, y, dx, dy) => L('stang', [x + 10 * dx, y], [x + 10 * dx, y + 10 * dy], [x, y + 10 * dy]), box = k => `<rect class="${k}" x="0" y="0" width="320" height="150"/>`; let o = '';
  if (UI.storyScenes[c.k]) o = UI.storyScenes[c.k](c, { n, T, E, L, box, corner });
  else if (c.k === 'lagon') {
    const s = fit(c.a, c.b, 220, 92), w = c.a * s, h = c.b * s, x = 150 - w / 2, y = 66 - h / 2, X = x + w, Y = y + h, k = Math.max(3, Math.round(h / 24)); o = box('stland') + `<rect class="stsea" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    for (let i = 0; i <= 10; i++) o += [[x + w * i / 10, y], [x + w * i / 10, Y]].map(p => `<circle class="stbuoy" cx="${p[0]}" cy="${p[1]}" r="3"/>`).join(''); for (let i = 1; i < k; i++) o += [x, X].map(q => `<circle class="stbuoy" cx="${q}" cy="${y + h * i / k}" r="3"/>`).join('');
    if (c.tri) o += L('stleg', [x, Y], [X, Y], [X, y]) + L('sthyp', [x, Y], [X, y]) + corner(X, Y, -1, -1) + T(x + w / 2 - 12, y + h / 2 - 8, '?', 'stq');
    o += E(x - 14, Y + 4, '🚤') + E(X + 14, y + 8, '🏁', 20) + T(x + w / 2, Y + 20, `${n(c.a)} m`) + T(X + 34, y + h / 2 + 12, `${n(c.b)} m`);
  } else if (c.k === 'plage') {
    const s = fit(c.a, c.b, 200, 78), w = c.a * s, h = c.b * s, x = 150 - w / 2, X = x + w, Y = 112; o = box('stsea') + `<rect class="stsand" x="0" y="${Y}" width="320" height="38"/>`;
    if (c.tri) o += L('stleg', [x, Y], [X, Y], [X, Y - h]) + L('sthyp', [x, Y], [X, Y - h]) + corner(X, Y, -1, -1) + T(x + w / 2, Y + 18, `${n(c.a)} m`) + T(X + 32, Y - h / 2 + 6, `${n(c.b)} m`) + T(x + w / 2 - 14, Y - h / 2 - 6, '?', 'stq');
    o += E(x - 16, Y + 12, '🏃‍♀️') + E(X + 4, Y - h - 2, '🐢') + (c.tri ? '' : T(60, 140, 'plage') + T(60, 24, 'mer'));
  } else if (c.k === 'mer') {
    const s = fit(c.a, c.b, 190, 96), w = c.a * s * (c.w ? -1 : 1), h = c.b * s, x = 160 - w / 2, X = x + w, Y = 128, y = Y - h, R = c.up ? [x, y] : [X, Y], g = c.w ? -1 : 1; o = box('stsea');
    if (c.tri) o += L('stleg', [x, Y], R, [X, y]) + L('sthyp', [x, Y], [X, y]) + corner(R[0], R[1], c.up ? g : -g, c.up ? 1 : -1) + T((x + X) / 2, c.up ? y - 6 : Y + 17, `${n(c.a)} km`) + T(c.up ? x - 28 * g : X + 30 * g, (y + Y) / 2 + 5, `${n(c.b)} km`) + T((x + X) / 2 + (c.up ? 16 : -16) * g, (y + Y) / 2 + (c.up ? 16 : -6), '?', 'stq');
    const nx = c.w ? 20 : 300; o += E(x - 14 * g, Y + 8, c.from) + E(X + 14 * g, y + 8, c.to) + T(nx, 18, 'N') + L('starr', [nx, 44], [nx, 24]) + L('starr', [nx - 4, 29], [nx, 23], [nx + 4, 29]);
  } else if (c.k === 'ancre') {
    const s = fit(Math.max(c.x, c.r), c.p, 216, 84), x = 44, top = 40, Y = top + c.p * s, X = x + c.x * s, rx = x + c.r * s; o = `<rect class="stsky" x="0" y="0" width="320" height="150"/><rect class="stsea" x="0" y="${top}" width="320" height="${150 - top}"/><rect class="stsand" x="0" y="${Y}" width="320" height="${150 - Y}"/>`;
    if (c.tri) o += L('stleg', [x, Y], [x, top], [X, top]) + L('sthyp', [x, Y], [X, top]) + corner(x, top, 1, 1) + T(x - 22, (top + Y) / 2 + 6, n(c.p) + ' m') + T(x + (X - x) / 2 + 26, top + (Y - top) / 2 + 20, n(c.c) + ' m') + T((x + X) / 2, top - 6, '?', 'stq');
    else o += `<path class="sthyp" d="M${x} ${Y} C ${x + 50} ${Y - 4}, ${x - 18} ${(top + Y) / 2}, ${x + 14} ${top}"/>`;
    o += `<path class="strock" d="M${rx} ${top + 2} l6 -12 l10 -4 l10 8 l6 14 l-4 ${Y - top - 4} h-20 z"/>` + E(c.tri ? X - 12 : x + 14, top + 3, '🛶') + E(x, Y + 12, '⚓', 20) + T(rx + 14, top - 18, 'récif');
  } else {
    const s = fit(c.a, c.b, 190, 88), w = c.a * s, h = c.b * s, x = 150 - w / 2, y = 62 - h / 2, X = x + w, Y = y + h; o = box('stsand') + `<rect class="stfloor" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    if (c.tri) o += L('stleg', [x, Y], [X, Y], [X, y]) + L('sthyp', [x, Y], [X, y]) + T(x + w / 2 - 20, y + h / 2 - 8, `${n(c.d)} m`) + T(X - 14, Y - 8, '?', 'stq');
    o += [[x, y], [X, y], [x, Y], [X, Y]].map(p => `<circle class="stpost" cx="${p[0]}" cy="${p[1]}" r="7"/>`).join('') + T(x + w / 2, Y + 22, `${n(c.a)} m`) + T(X + 32, y + h / 2 + 5, `${n(c.b)} m`);
  }
  return `<div class="mgraph stv"><svg viewBox="0 0 320 150" aria-hidden="true">${o}</svg></div>`;
};

// Écran d'un mini-problème dans une série : énoncé et dessin, deux réponses, aide seulement si l'élève la demande
UI.storyQuestion = function (q, after) {
  const h = UI.h, S = Session, s = q.story, C = CONFIG.STORY, top = () => h('header', { class: 'top' },
    h('button', { class: 'icon-btn', 'aria-label': 'Quitter la série', text: '✕', onclick: () => { if (confirm('Quitter la série ? Tes réponses déjà données restent enregistrées.')) { if (UI.serieBack) UI.serieBack(); else UI.go('home'); } } }),
    h('p', { class: 'count', text: S.mode === 'story' ? 'Les aventures' : `${S.index()} / ${S.total}` + (q.les ? ` · ${CHAPTERS[q.les.split(':')[0]].title}` : '') }));
  let i = 0, given = [], tries = 0, hint = 0, step = 0, wrong = 0, text = '', note = '', fold = null;
  const fig = (tri, end) => UI.figure({ m: 'draw', story: { ...s.scene, ...(tri ? { tri: 1 } : {}), ...(end ? { end: 1 } : {}) } }), title = () => h('h1', { class: 'sttitle', text: `🧭 ${s.title}` });
  const done = ok => {
    const was = Hero.stage(), won = ok ? Adventures.win(s.k, !hint && !tries) : '', gain = !ok || !Hero.chosen() ? '' : Hero.stage() > was ? `✨ Ton personnage devient : ${Hero.stageName()} !` : !Hero.toNext() ? '' : won === 'new' ? '🧭 Il compte pour ton personnage.' : won === 'later' ? '🔁 Il comptera si tu le refais une autre semaine.' : '';
    const r = S.answerTyped(Stories.said(s, given), ok), out = () => { S.next(); UI.go(S.current() ? 'session' : after); }, img = fig(true, true), story = h('p', { class: 'ststory', html: s.text });
    UI.show(h('div', { class: 'lp story' }, top(), title(), story, img,
      h('div', { class: 'feedback', 'aria-live': 'polite' }, h('p', { class: 'verdict ' + (ok ? 'ok' : 'ko'), text: ok ? `✅ Bravo !${hint || tries ? ' Réussi avec un coup de pouce.' : ''}` : '❌ Pas tout à fait' }), gain ? h('p', { class: 'stgain', text: gain }) : null,
        ok ? null : h('p', { text: `Bonne réponse : ${r.correct}` }), h('div', { class: 'explain' }, s.sol.map(t => h('p', { html: t }))), h('p', { class: 'pbhint', text: `🧠 ${s.idea}` }),
        ok ? null : UI.reviseBtn(q.ref, out), S.mode === 'story' ? h('button', { class: 'btn alt', text: ok ? '🔁 Avec d’autres nombres' : '🔁 Réessayer avec d’autres nombres', onclick: () => { S.next(); UI.playStory(s.k); } }) : null, h('button', { class: 'btn big', text: r.last ? (after === 'summary' ? 'Voir le bilan' : after === 'adventures' ? 'Retour aux aventures' : 'Continuer') : 'Suivant', onclick: out }))));
    UI.tighten(); UI.squeeze([story]); if (!UI.fits()) img.className += ' wfig'; UI.squeeze([img]);
  };
  const next = v => {   // réponse à l'une des deux questions ; on ne corrige qu'à la fin
    given[i] = v; text = ''; note = ''; if (++i < s.asks.length) return draw();
    if (Stories.right(s, given)) return done(true);
    if (++tries >= C.TRIES) return done(false);
    i = 0; given = []; note = hint ? 'Pas encore : vérifie tes deux réponses.' : 'Pas encore : vérifie tes deux réponses, ou prends un coup de pouce.'; draw();
  };
  const draw = () => {
    const stepping = hint === 3 && step < s.steps.length, A = s.asks[i], cur = stepping ? { t: s.steps[step][0], v: s.steps[step][2], u: s.steps[step][3] } : A, story = h('p', { class: 'ststory', html: s.text }), img = fig(hint >= 2), msg = h('p', { class: 'msg ko', role: 'status', text: note, hidden: !note });
    const tell = t => { note = t; msg.textContent = t; msg.hidden = !t; settle(); };
    const found = s.steps.slice(0, step).map(x => `${x[1].replace(/ /g, '\u00a0')}\u00a0: ${x[3] ? Stories.u(x[2], x[3]) : Stories._n(x[2])}`), hintEl = !hint ? null : h('p', { class: 'pbhint', role: 'status', text: hint === 3 && found.length ? `✓ ${found.join(' · ')}` : `💡 ${s.hint}` });
    let zone;
    if (cur.c) zone = h('div', { class: 'choices short' + (cur.c.length === 3 && cur.c.every(t => t.length < 5) ? ' trio' : ''), role: 'group' }, cur.c.map((t, k) => h('button', { class: 'choice', text: t, onclick: () => next(k) })));
    else {
      const box = h('p', { class: 'wbox', role: 'status', 'aria-label': 'Ta réponse' }), paint = () => { box.textContent = text || '…'; }, press = k => { text = k === '⌫' ? text.slice(0, -1) : text.length < C.DIGITS ? text + k : text; if (note) tell(''); paint(); };
      const ok = () => {
        const v = Answer.parse(text); if (v === null) return tell('Écris un nombre.'); if (!stepping) return next(v);
        if (Math.abs(v - cur.v) < 1e-9) { step++; wrong = 0; text = ''; note = ''; return draw(); }
        if (++wrong >= C.TRIES) { const a = `La réponse était ${cur.u ? Stories.u(cur.v, cur.u) : Stories._n(cur.v)}.`; step++; wrong = 0; text = ''; note = a; return draw(); } tell('Pas encore. Réessaie.');
      };
      paint(); zone = h('div', {}, h('div', { class: 'wrow' + (cur.u ? ' unit' : '') }, box, cur.u ? h('b', { text: cur.u }) : null, h('button', { class: 'btn alt', text: 'Valider', onclick: ok })),
        h('div', { class: 'g-row wpad six' }, ['1', '2', '3', '4', '5', '⌫', '6', '7', '8', '9', '0', ','].map(k => h('button', { class: 'choice', text: k, 'aria-label': k === '⌫' ? 'Effacer' : k, onclick: () => press(k) }))));
    }
    const NAMES = ['💡 Un coup de pouce', '💡 Voir le schéma', '💡 Les étapes'], back = h('button', { class: 'link', text: '▼ Revoir l’énoncé', hidden: true, onclick: () => { const open = story.hidden; for (const e of [story, img]) e.hidden = !open; zone.hidden = open; back.textContent = open ? '▲ Revenir à la réponse' : '▼ Revoir l’énoncé'; } });
    UI.show(h('div', { class: 'lp story' }, top(), title(), story, img, back, hintEl,
      h('p', { class: 'stask', html: `<strong>${stepping ? `Étape ${step + 1} / ${s.steps.length}. ` : ''}${cur.t}</strong>` }), msg, zone,
      h('div', { class: 'row pbtools' }, hint < 3 ? h('button', { class: 'btn alt', text: NAMES[hint], onclick: () => { hint++; text = ''; note = ''; draw(); } }) : null, UI.calcBtn('std'))));
    fold = () => { back.hidden = false; story.hidden = true; }; const settle = () => { UI.tighten(); if (!UI.fits()) img.className += ' wfig'; if (!UI.fits() && !story.hidden) fold(); };
    settle();
  };
  draw();
};
