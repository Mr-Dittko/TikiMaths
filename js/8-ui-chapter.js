/* ===== 8 · UI CHAPITRES : liste, parcours, cours, manipulations, résumé à trous, exemples guidés ===== */
UI.chip = id => { const st = Chapters.status(id); return UI.h('span', { class: 'chip-status st-' + st, text: Chapters.STATUS_LABEL[st] }); };

// ---------- Liste des chapitres ----------
UI.screens.chapters = function () {
  const h = UI.h;
  const cards = CHAPTER_ORDER.map(id => {
    const c = CHAPTERS[id], steps = Chapters.steps(id), done = steps.filter(s => s.done).length;
    return h('button', { class: 'card mcard', onclick: () => UI.go('chapter', id), 'aria-label': `${c.title}, ${done} étapes sur ${steps.length}` },
      h('span', { class: 'card-icon', 'aria-hidden': 'true', text: c.icon }),
      h('span', { class: 'mc-name' }, h('strong', { text: c.title }), h('small', { text: c.tagline }), UI.chip(id)),
      h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: `${done}/${steps.length}` }));
  });
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Chapitres' })),
    h('p', { class: 'muted', text: 'Cours, manipulations, résumé, exercices guidés, puis évaluation.' }),
    h('div', { class: 'list' }, cards),
    h('h2', { text: 'Bientôt' }),
    h('ul', { class: 'soon' }, CHAPTERS_SOON.map(t => h('li', { text: t }))));
};

// ---------- Parcours d'un chapitre ----------
UI.screens.chapter = function (id) {
  const h = UI.h, c = CHAPTERS[id], go = { cours: ['cours'], manip: ['manip'], resume: ['resume'], guide: ['guide'], train: null, eval: ['evalIntro'] };
  const rows = Chapters.steps(id).map((s, i) => h('button', { class: 'step' + (s.done ? ' done' : ''), onclick: () => {
      if (s.key === 'train') UI.launch({ cats: [c.skill] }); else UI.go(go[s.key][0], id); } },
    h('span', { class: 'step-n', 'aria-hidden': 'true', text: s.done ? '✓' : String(i + 1) }),
    h('span', { class: 'step-txt' }, h('strong', { text: s.label }), h('small', { text: s.sub })),
    h('span', { class: 'sr', text: s.done ? 'terminée' : 'à faire' })));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: `${c.icon} ${c.title}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux chapitres', text: '✕', onclick: () => UI.go('chapters') })),
    UI.chip(id), h('div', { class: 'steps' }, rows));
};

// ---------- Cours ----------
UI.screens.cours = function (id) {
  const h = UI.h, c = CHAPTERS[id], me = METHODS[c.method], r = Chapters.rec(id);
  const lessons = c.lessons.map(k => h('button', { class: 'btn alt left', text: (r.lessons[k] ? '✓ ' : '') + me.lessons[k],
    onclick: () => UI.go('lesson', MethodKit.sample(k), c.method, done => { if (done) Chapters.markLesson(id, k); UI.go('cours', id); }) }));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Cours' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    c.intro.map(t => h('p', { html: t })),
    h('div', { class: 'recap' }, h('h2', { text: 'À retenir' }), h('ol', {}, me.recap.map(t => h('li', { html: t })))),
    h('h2', { text: 'Les leçons' }), h('p', { class: 'muted', text: 'Touche les schémas pour les manipuler.' }), h('div', { class: 'list' }, lessons),
    h('button', { class: 'btn big', text: 'Retour au chapitre', onclick: () => UI.go('chapter', id) }));
};

// ---------- Manipulations : menu ----------
UI.screens.manip = function (id) {
  const h = UI.h, c = CHAPTERS[id], r = Chapters.rec(id);
  const cards = c.manip.map((m, i) => h('button', { class: 'btn alt left', onclick: () => UI.go(m.type === 'slider' ? 'manipSlider' : 'manipMatch', id, i) },
    (r.manip['m' + i] ? '✓ ' : '') + m.title, h('small', { class: 'block', text: m.text })));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Manipuler' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    h('p', { class: 'muted', text: 'Comprendre en manipulant : touche, glisse, essaie !' }), h('div', { class: 'list' }, cards));
};

// ---------- Manipulation 1 : la barre magique (curseur) ----------
UI.screens.manipSlider = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx], N = 100 / m.step, E = ExerciseGenerators;
  const mission = () => { const b = E._pick(m.bases), p = m.step * E._randInt(1, N - 1); return { b, target: b * p / 100 }; };
  let solved = 0, cur = mission(), p = 50, msg = '', ok = false;
  const draw = () => {
    const val = cur.b * p / 100, lit = p / m.step;
    const cells = Array.from({ length: N }, (_, i) => h('div', { class: 'mcell' + (i < lit ? ' lit' : ''), 'aria-hidden': 'true' }));
    const range = h('input', { type: 'range', min: 0, max: 100, step: m.step, value: String(p), class: 'range', 'aria-label': 'Pourcentage', 'aria-valuetext': `${p} pour cent` });
    range.oninput = () => { p = Number(range.value); msg = ''; ok = false; draw(); range.focus && range.focus(); };
    const nudge = d => h('button', { class: 'icon-btn round', 'aria-label': d < 0 ? 'Moins' : 'Plus', text: d < 0 ? '−' : '+', onclick: () => { p = Math.max(0, Math.min(100, p + d * m.step)); msg = ''; ok = false; draw(); } });
    UI.refresh(
      h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) })),
      h('p', { class: 'count', text: `Mission ${Math.min(solved + 1, m.missions)} / ${m.missions}` }),
      h('p', { class: 'prompt', html: `Règle la barre pour que <strong>${p} %</strong> de <strong>${cur.b}</strong> fasse <strong>${Utils.formatNum(cur.target)}</strong>.` }),
      h('div', { class: 'mbar' }, h('div', { class: 'mbar-top', text: `Chaque case = ${m.step} % = ${Utils.formatNum(cur.b * m.step / 100)}` }), h('div', { class: 'mbar-cells', role: 'img', 'aria-label': `${lit} cases colorées sur ${N}` }, cells)),
      h('div', { class: 'slider-row' }, nudge(-1), range, nudge(1)),
      h('p', { class: 'ml-calc' + (ok ? ' ok' : ''), 'aria-live': 'polite' }, `${p} % de ${cur.b} = `, h('strong', { text: Utils.formatNum(val) })),
      h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg }),
      ok ? h('button', { class: 'btn big', text: solved >= m.missions ? 'Terminer' : 'Mission suivante', onclick: () => { if (solved >= m.missions) { Chapters.markManip(id, idx); UI.show(UI.doneBlock('Bravo, tu as réglé la barre !', () => UI.go('manip', id))); } else { cur = mission(); p = 50; msg = ''; ok = false; draw(); } } })
        : h('button', { class: 'btn big', text: 'Valider', onclick: () => {
          if (Math.abs(val - cur.target) < 1e-9) { solved++; ok = true; msg = '✅ Exact !'; } else msg = val < cur.target ? `${Utils.formatNum(val)}, c’est trop petit : ajoute des cases.` : `${Utils.formatNum(val)}, c’est trop grand : enlève des cases.`;
          draw(); } }));
  };
  draw();
};

UI.doneBlock = (text, onNext) => UI.h('div', { class: 'center' }, UI.tiki('celebrate', 'huge'), UI.h('h1', { text: '🎉 ' + text }), UI.h('button', { class: 'btn big', text: 'Continuer', onclick: onNext }));

// ---------- Manipulation 2 : associer (touche un pourcentage puis sa fraction) ----------
UI.screens.manipMatch = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx], E = ExerciseGenerators;
  const pairs = [...m.pairs].sort(() => Math.random() - 0.5).slice(0, m.count);
  const rights = pairs.map(p => p[1]).sort(() => Math.random() - 0.5), matched = {};
  let sel = null, errors = 0, msg = '';
  const draw = () => {
    const left = pairs.map(([a]) => h('button', { class: 'choice' + (sel === a ? ' selected' : '') + (matched[a] ? ' correct' : ''), disabled: !!matched[a], 'aria-pressed': String(sel === a), text: (matched[a] ? '✓ ' : '') + a, onclick: () => { sel = sel === a ? null : a; msg = ''; draw(); } }));
    const right = rights.map(b => { const used = Object.values(matched).includes(b);
      return h('button', { class: 'choice' + (used ? ' correct' : ''), disabled: used, text: (used ? '✓ ' : '') + b, onclick: () => {
        if (!sel) { msg = 'Touche d’abord un pourcentage.'; return draw(); }
        const good = pairs.find(p => p[0] === sel)[1] === b;
        if (good) { matched[sel] = b; msg = '✅ Bien joué !'; } else { errors++; msg = 'Pas cette fraction. Pense à la barre : 25 % = 1 part sur 4.'; }
        sel = null; draw(); } }); });
    const all = pairs.every(([a]) => matched[a]);
    UI.refresh(
      h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) })),
      h('p', { class: 'muted', text: m.text }),
      h('div', { class: 'match' }, h('div', { class: 'choices' }, left), h('div', { class: 'choices' }, right)),
      h('p', { class: 'msg ' + (msg.startsWith('✅') ? 'ok' : 'ko'), role: 'status', text: msg }),
      all ? h('button', { class: 'btn big', text: 'Terminer', onclick: () => { Chapters.markManip(id, idx); UI.show(UI.doneBlock(errors ? 'Bien joué !' : 'Sans faute !', () => UI.go('manip', id))); } }) : null);
  };
  draw();
};

// ---------- Résumé à compléter : touche un mot, puis touche un trou ----------
UI.screens.resume = function (id) {
  const h = UI.h, res = CHAPTERS[id].resume, bank = Cloze.bank(res), placed = {}, status = {};
  let sel = null, tries = 0, revealed = false, solved = false;
  const ids = Object.keys(res.blanks), used = () => new Set(Object.values(placed).filter(Boolean).map(t => t.id));
  const draw = () => {
    const free = bank.filter(t => !used().has(t.id)), full = ids.every(i => placed[i]);
    let n = 0;
    const pars = res.template.map(par => h('p', { class: 'cloze' }, Cloze.segments(par).map(seg => {
      if (seg.t === 'text') return h('span', { html: seg.html });
      const bid = seg.id, k = ++n, tok = placed[bid], st = status[bid];
      return h('button', { class: 'blank' + (tok ? ' filled' : '') + (st === 'ok' ? ' ok' : st === 'ko' ? ' ko' : ''), 'aria-label': `Trou ${k}${tok ? ', ' + tok.word : ', vide'}`, disabled: solved || st === 'ok',
        text: tok ? tok.word : '＿＿', onclick: () => {
          const old = placed[bid];
          placed[bid] = sel || null; if (sel) sel = null;   // un mot choisi prend la place ; sinon on vide le trou
          status[bid] = undefined; void old;
          draw(); } });
    })));
    const chips = free.map(t => h('button', { class: 'chip' + (sel && sel.id === t.id ? ' selected' : ''), 'aria-pressed': String(!!(sel && sel.id === t.id)), disabled: solved, text: t.word, onclick: () => { sel = sel && sel.id === t.id ? null : t; draw(); } }));
    const check = () => {
      const r = Cloze.check(res, placed); tries++;
      ids.forEach(i => { status[i] = r.ok[i] ? 'ok' : 'ko'; });
      if (r.all) { solved = true; if (!revealed) Chapters.markResume(id); }
      draw();
    };
    const reveal = () => { revealed = true; const left = [...bank]; ids.forEach(i => { const j = left.findIndex(t => t.word === res.blanks[i].answer); placed[i] = left.splice(j, 1)[0]; status[i] = 'ok'; }); solved = true; draw(); };
    const bad = ids.filter(i => status[i] === 'ko').length;
    UI.refresh(
      h('header', { class: 'top' }, h('h1', { text: 'Résumé à compléter' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
      h('p', { class: 'muted', text: 'Touche un mot, puis touche le trou où il va.' }), pars,
      solved ? null : h('div', { class: 'bank', role: 'group', 'aria-label': 'Mots disponibles' }, chips),
      h('p', { class: 'msg ' + (solved ? 'ok' : 'ko'), role: 'status', text: solved ? (revealed ? 'Voilà la correction. Relis-la, puis refais l’exercice plus tard.' : '✅ Bravo, tout est juste !') : bad ? `${bad} trou${bad > 1 ? 's' : ''} à revoir (en rouge). Touche-le pour changer le mot.` : '' }),
      solved ? h('button', { class: 'btn big', text: 'Retour au chapitre', onclick: () => UI.go('chapter', id) })
        : [h('button', { class: 'btn big', disabled: !full, text: 'Vérifier', onclick: check }), tries >= CONFIG.CLOZE_REVEAL_AFTER ? h('button', { class: 'btn alt', text: 'Voir la correction', onclick: reveal }) : null]);
  };
  draw();
};

// ---------- Exemples guidés : un exemple pas à pas, puis un exercice jumeau à compléter ----------
UI.screens.guide = function (id, i = 0) {
  const h = UI.h, c = CHAPTERS[id], g = c.guide[i];
  const next = () => { if (i + 1 < c.guide.length) UI.screens.guide(id, i + 1); else UI.show(UI.doneBlock('Exemples guidés terminés !', () => UI.go('chapter', id))); };
  const head = txt => h('header', { class: 'top' }, h('h1', { text: txt }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) }));
  const bar = (q, level) => { const b = MethodKit.scaffoldBar(q.schema, level), box = h('div', { class: 'mbox' }); box.innerHTML = UI.methodBarHtml(b); return box; };
  const twin = () => {
    const q = Chapters.make(g);
    let done = false, showBar = g.scaffold === 'half', barBox = h('div');
    const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' });
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const paint = () => { barBox.replaceChildren(...(showBar && q.schema ? [bar(q, g.scaffold === 'none' ? 'half' : g.scaffold)] : [])); };
    const hint = h('button', { class: 'link', text: '💡 Indice : montre-moi le schéma', onclick: () => { showBar = true; paint(); hint.hidden = true; } });
    if (showBar) hint.hidden = true;
    const submit = () => {
      if (done) return;
      if (input.value.trim() === '') { fb.replaceChildren(h('p', { class: 'msg ko', text: 'Écris ta réponse (un nombre).' })); return; }
      if (Answer.parse(input.value) === null) { fb.replaceChildren(h('p', { class: 'msg ko', text: 'Je ne comprends pas cette réponse : écris seulement un nombre, par exemple 12,5.' })); return; }
      done = true; input.disabled = true; const right = Answer.matches(input.value, q.val);
      if (right) Chapters.markGuide(id, i);
      go.hidden = true;
      fb.replaceChildren(...[h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), text: right ? '✅ Bravo !' : '❌ Pas tout à fait' }), right ? null : h('p', { text: `Bonne réponse : ${q.choices[q.answerIndex]}` }), h('p', { class: 'explain', html: q.explain }),
        right ? h('button', { class: 'btn big', text: i + 1 < c.guide.length ? 'Exemple suivant' : 'Terminer', onclick: next }) : [h('button', { class: 'btn big', text: 'Essayer un autre exercice', onclick: twin }), h('button', { class: 'btn alt', text: 'Revoir l’exemple', onclick: () => UI.screens.guide(id, i) })]].flat().filter(Boolean));
    };
    const go = h('button', { class: 'btn big', text: 'Valider', onclick: submit });
    input.onkeydown = e => { if (e.key === 'Enter') submit(); };
    UI.show(head(`À toi ! ${i + 1} / ${c.guide.length}`), h('p', { class: 'muted', text: g.label }), h('p', { class: 'prompt', html: q.prompt }), barBox,
      h('div', { class: 'answer-row' }, input, q.unit ? h('span', { class: 'unit', text: q.unit }) : null), hint, go, fb);
    paint();
  };
  // Exemple : on dévoile les étapes une à une
  const q = Chapters.make(g), steps = Chapters.explainSteps(q.explain);
  let shown = 1;
  const example = () => {
    const list = steps.slice(0, shown).map((t, k) => h('li', { html: t, class: k === shown - 1 ? 'new' : '' }));
    UI.refresh(head(`Exemple ${i + 1} / ${c.guide.length}`), h('p', { class: 'muted', text: g.label }), h('p', { class: 'prompt', html: q.prompt }), q.schema ? bar(q, 'full') : null,
      h('ol', { class: 'ex-steps', 'aria-live': 'polite' }, list),
      shown < steps.length ? h('button', { class: 'btn big', text: 'Étape suivante', onclick: () => { shown++; example(); } })
        : [h('p', { class: 'verdict ok', text: `Réponse : ${q.choices[q.answerIndex]}` }), h('button', { class: 'btn big', text: 'À toi de jouer !', onclick: twin })]);
  };
  UI.show(head(`Exemple ${i + 1} / ${c.guide.length}`)); example();
};
