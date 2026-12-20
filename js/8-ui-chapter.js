/* ===== 8 · UI CHAPITRES : liste, parcours, cours, manipulations, résumé à trous, exemples guidés ===== */
// Schéma en barres (lecture seule) à partir d'une description { k, p, … }
UI.barBox = (schema, level) => { const box = UI.h('div', { class: 'mbox' }); box.innerHTML = UI.methodBarHtml(MethodKit.scaffoldBar(schema, level)); return box; };
UI.chip = id => { const st = Chapters.status(id); return UI.h('span', { class: 'chip-status st-' + st, text: Chapters.STATUS_LABEL[st] }); };

// ---------- Liste des chapitres ----------
UI.screens.chapters = function () {
  const h = UI.h;
  const cards = CHAPTER_ORDER.map(id => {
    const c = CHAPTERS[id], steps = Chapters.steps(id), done = steps.filter(s => s.done).length;
    return h('button', { class: 'card mcard', onclick: () => UI.go('chapter', id), 'aria-label': `${c.title}, ${done} étapes sur ${steps.length}` },
      UI.ring(Math.round(100 * done / steps.length), `${done}/${steps.length}`),
      h('span', { class: 'mc-name' }, h('strong', { text: c.title }), h('small', { text: c.tagline }), UI.chip(id)),
      h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '›' }));
  });
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Chapitres' }), UI.gear()),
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
    h('header', { class: 'top' }, h('h1', { text: `${c.icon} ${c.title}` }), UI.gear(), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux chapitres', text: '✕', onclick: () => UI.go('chapters') })),
    UI.chip(id), h('div', { class: 'steps' }, rows));
};

// ---------- Manipulations : menu ----------
UI.screens.manip = function (id) {
  const h = UI.h, c = CHAPTERS[id], r = Chapters.rec(id);
  const cards = c.manip.map((m, i) => h('button', { class: 'btn alt left', onclick: () => UI.go(m.type === 'slider' ? 'manipSlider' : m.type === 'color' ? 'manipColor' : m.type === 'voyageur' ? 'manipVoyageur' : 'manipMatch', id, i) },
    (r.manip['m' + i] ? '✓ ' : '') + m.title, h('small', { class: 'block', text: m.text })));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Manipuler' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    h('p', { class: 'muted', text: 'Comprendre en manipulant : touche, glisse, essaie !' }), h('div', { class: 'list' }, cards));
};

// ---------- Manipulation 1 : la barre magique. L'élève calcule (valeur d'une case), colorie, puis calcule le résultat.
// Aucun résultat n'est affiché à l'avance : impossible de tâtonner. ----------
UI.screens.manipSlider = function (id, idx) {
  UI.rv && UI.rv(`chap.manip.${idx + 1}`, `Manipulation : ${CHAPTERS[id].manip[idx].title}`);
  const h = UI.h, m = CHAPTERS[id].manip[idx], E = ExerciseGenerators;
  // Chaque mission coupe la barre autrement (4, 5 puis 10 cases) ; jamais 0 % ni 100 %
  const mission = n => { const step = m.steps[Math.min(n, m.steps.length - 1)], N = 100 / step, b = E._pick(m.bases), k = E._randInt(N <= 5 ? 1 : 2, N <= 5 ? N - 1 : N - 2); return { b, k, p: k * step, step, N, cell: b / N }; };
  let solved = 0, cur = mission(0), stage = 1, lit = new Set(), msg = '', ok = false;
  const draw = () => {
    const { N, step } = cur, cols = N <= 5 ? N : 5;
    const header = h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) }));
    const intro = h('p', { class: 'prompt', html: `La barre entière (<strong>100 %</strong>) vaut <strong>${cur.b}</strong>. Elle est coupée en <strong>${N} cases</strong> égales : chaque case représente <strong>${step} %</strong> de la barre.` });
    const cells = Array.from({ length: N }, (_, i) => h('button', { class: 'mcell tapcell' + (lit.has(i) ? ' lit' : ''), disabled: stage !== 2, 'aria-pressed': String(lit.has(i)), 'aria-label': `Case ${i + 1}, ${step} %`, text: stage > 2 ? Utils.formatNum(cur.cell) : `${step} %`,
      onclick: () => { if (lit.has(i)) lit.delete(i); else lit.add(i); msg = ''; draw(); } }));
    const grid = h('div', { class: 'bar-real' }, h('div', { class: 'bar-top', text: `100 % = ${cur.b}` }), h('div', { class: 'cgrid', style: { gridTemplateColumns: `repeat(${cols},1fr)` } }, cells));
    const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' });
    const feedback = h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg });
    const bad = t => { msg = t; draw(); };
    let q, action, label;
    if (stage === 1) {
      q = 'Quelle est la <strong>valeur</strong> d’une case ? <small class="block">(sa valeur, pas son pourcentage)</small>'; label = 'Valider';
      action = () => { if (Answer.matches(input.value, cur.cell)) { stage = 2; msg = ''; ok = false; draw(); } else bad(`Pas tout à fait. Une case = la barre ÷ ${N}, donc ${cur.b} ÷ ${N}.`); };
    } else if (stage === 2) {
      q = `Touche les cases à colorier pour représenter <strong>${cur.p} %</strong>.`; label = 'Valider';
      action = () => { if (lit.size === cur.k) { stage = 3; msg = ''; draw(); } else bad(lit.size < cur.k ? `Il manque des cases : ${cur.p} % ÷ ${step} % = ${cur.k} cases.` : `Trop de cases : ${cur.p} % ÷ ${step} % = ${cur.k} cases.`); };
    } else {
      q = `Combien valent <strong>${cur.p} %</strong> de ${cur.b} ? <small class="block">(nombre de cases × valeur d’une case)</small>`; label = 'Valider';
      action = () => { if (Answer.matches(input.value, cur.k * cur.cell)) { solved++; ok = true; stage = 4; msg = `✅ ${cur.k} × ${Utils.formatNum(cur.cell)} = ${Utils.formatNum(cur.k * cur.cell)}. Donc ${cur.p} % de ${cur.b} = ${Utils.formatNum(cur.k * cur.cell)}.`; draw(); } else bad(`Pas tout à fait : ${cur.k} cases de ${Utils.formatNum(cur.cell)}, soit ${cur.k} × ${Utils.formatNum(cur.cell)}.`); };
    }
    const done = stage === 4;
    input.onkeydown = e => { if (e.key === 'Enter') action(); };
    UI.refresh(h('div', { class: 'lp' }, header, h('p', { class: 'count', text: `Mission ${Math.min(solved + (done ? 0 : 1), m.missions)} / ${m.missions} · étape ${Math.min(stage, 3)} / 3` }), intro, grid,
      done ? null : h('p', { class: 'prompt', html: q }),
      stage === 2 || done ? null : h('div', { class: 'answer-row' }, input),
      feedback,
      done ? h('button', { class: 'btn big', text: solved >= m.missions ? 'Terminer' : 'Mission suivante', onclick: () => {
          if (solved >= m.missions) { Chapters.markManip(id, idx); UI.show(UI.doneBlock('Bravo, tu as compris la barre !', () => UI.go('manip', id))); }
          else { cur = mission(solved); stage = 1; lit = new Set(); msg = ''; ok = false; draw(); } } })
        : h('button', { class: 'btn big', text: label, onclick: action })));
  };
  draw();
};

UI.confetti = () => UI.h('div', { class: 'confetti', 'aria-hidden': 'true' }, Array.from({ length: 14 }, (_, i) => UI.h('i', { style: { left: (4 + i * 7) + '%', animationDelay: (i % 5) * 0.15 + 's', background: ['#f59e0b', '#0b7a85', '#ef4444', '#22c55e', '#6366f1'][i % 5] } })));
UI.doneBlock = (text, onNext) => UI.h('div', { class: 'center' }, UI.confetti(), UI.tiki('celebrate', 'huge'), UI.h('h1', { text: '🎉 ' + text }), UI.h('button', { class: 'btn big', text: 'Continuer', onclick: onNext }));

// ---------- Manipulation 2 : associer (touche un pourcentage puis sa fraction) ----------
UI.screens.manipMatch = function (id, idx) {
  UI.rv && UI.rv(`chap.manip.${idx + 1}`, `Manipulation : ${CHAPTERS[id].manip[idx].title}`);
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
  const h = UI.h, res = CHAPTERS[id].resume, bank = Cloze.bank(res), placed = {}, status = {}, NP = res.template.length;
  let sel = null, tries = 0, revealed = false, solved = false, pi = 0;
  const ids = Object.keys(res.blanks), used = () => new Set(Object.values(placed).filter(Boolean).map(t => t.id));
  const parIds = k => Cloze.segments(res.template[k]).filter(x => x.t === 'blank').map(x => x.id);   // un paragraphe par écran
  const parWords = k => new Set(parIds(k).map(i => res.blanks[i].answer));
  const draw = () => {
    const mine = parIds(pi), words = parWords(pi), isLast = pi === NP - 1;
    // mots du paragraphe + intrus (une pastille par mot attendu ici, les intrus à chaque écran)
    const free = bank.filter(t => !used().has(t.id) && (words.has(t.word) || (res.distract || []).includes(t.word)));
    const full = mine.every(i => placed[i]), paraOk = mine.every(i => status[i] === 'ok');
    let n = 0;
    for (let k = 0; k < pi; k++) n += parIds(k).length;
    const par = [h('p', { class: 'cloze' }, Cloze.segments(res.template[pi]).map(seg => {
      if (seg.t === 'text') return h('span', { html: seg.html });
      const bid = seg.id, k = ++n, tok = placed[bid], st = status[bid];
      return h('button', { class: 'blank' + (tok ? ' filled' : '') + (st === 'ok' ? ' ok' : st === 'ko' ? ' ko' : ''), 'aria-label': `Trou ${k}${tok ? ', ' + tok.word : ', vide'}`, disabled: solved || st === 'ok',
        text: tok ? tok.word : '＿＿', onclick: () => { placed[bid] = sel || null; if (sel) sel = null; status[bid] = undefined; draw(); } });
    })), res.bars && res.bars[pi] ? UI.barBox(res.bars[pi], 'half') : null];
    const chips = free.map(t => h('button', { class: 'chip' + (sel && sel.id === t.id ? ' selected' : ''), 'aria-pressed': String(!!(sel && sel.id === t.id)), disabled: solved, text: t.word, onclick: () => { sel = sel && sel.id === t.id ? null : t; draw(); } }));
    const check = () => {
      const r = Cloze.check(res, placed); tries++;
      mine.forEach(i => { status[i] = r.ok[i] ? 'ok' : 'ko'; });
      if (isLast && mine.every(i => r.ok[i]) && r.all) { solved = true; if (!revealed) Chapters.markResume(id); }
      draw();
    };
    const reveal = () => { revealed = true; const left = [...bank]; ids.forEach(i => { const j = left.findIndex(t => t.word === res.blanks[i].answer); placed[i] = left.splice(j, 1)[0]; status[i] = 'ok'; }); draw(); };
    const bad = mine.filter(i => status[i] === 'ko').length;
    UI.refresh(h('div', { class: 'lp' },
      h('header', { class: 'top' }, h('h1', { text: 'Résumé à compléter' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
      h('p', { class: 'count', text: `Partie ${pi + 1} / ${NP}` + (solved || pi > 0 ? '' : ' · touche un mot, puis un trou') }), par,
      solved ? null : h('div', { class: 'bank', role: 'group', 'aria-label': 'Mots disponibles' }, chips),
      h('p', { class: 'msg ' + (solved || paraOk ? 'ok' : 'ko'), role: 'status', text: solved ? (revealed ? 'Voilà la correction. Relis-la, puis refais l’exercice plus tard.' : '✅ Bravo, tout est juste !') : paraOk ? '✅ Cette partie est juste.' : bad ? `${bad} trou${bad > 1 ? 's' : ''} à revoir (en rouge).` : '' }),
      h('div', { class: 'pagefoot' },
        solved ? h('button', { class: 'btn big', text: 'Retour au chapitre', onclick: () => UI.go('chapter', id) })
          : paraOk && !isLast ? h('button', { class: 'btn big', text: 'Partie suivante ➜', onclick: () => { pi++; sel = null; draw(); } })
          : [h('button', { class: 'btn big', disabled: !full, text: 'Vérifier', onclick: check }), tries >= CONFIG.CLOZE_REVEAL_AFTER ? h('button', { class: 'btn alt', text: 'Voir la correction', onclick: reveal }) : null],
        pi > 0 && !solved ? h('button', { class: 'btn alt', text: '← Partie précédente', onclick: () => { pi--; sel = null; draw(); } }) : null)));
  };
  draw();
};

// ---------- Exemples guidés : un exemple pas à pas, puis un exercice jumeau à compléter ----------
UI.screens.guide = function (id, i = 0) {
  UI.rv && UI.rv(`chap.guide.${i + 1}`, `Exemple guidé ${i + 1}`);
  const h = UI.h, c = CHAPTERS[id], g = c.guide[i];
  const next = () => { if (i + 1 < c.guide.length) UI.screens.guide(id, i + 1); else UI.show(UI.doneBlock('Exemples guidés terminés !', () => UI.go('chapter', id))); };
  const head = txt => h('header', { class: 'top' }, h('h1', { text: txt }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) }));
  const bar = (q, level) => { const b = MethodKit.scaffoldBar(q.schema, level), box = h('div', { class: 'mbox' }); box.innerHTML = UI.methodBarHtml(b); return box; };
  const twin = () => {
    const q = Chapters.make(g);
    const subs = g.stepQ ? UI.stepSubs(q) : null; let si = 0, okAll = true;
    let done = false, showBar = g.scaffold === 'half' && !subs, barBox = h('div');
    const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' });
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const paint = () => { barBox.replaceChildren(...(showBar && q.schema ? [bar(q, g.scaffold === 'none' ? 'half' : g.scaffold)] : [])); };
    const hint = h('button', { class: 'link', text: '💡 Indice : montre-moi le schéma', onclick: () => { showBar = true; paint(); hint.hidden = true; } });
    if (showBar) hint.hidden = true;
    const submit = () => {
      if (done) return;
      if (input.value.trim() === '') { fb.replaceChildren(h('p', { class: 'msg ko', text: 'Écris ta réponse (un nombre).' })); return; }
      if (Answer.parse(input.value) === null) { fb.replaceChildren(h('p', { class: 'msg ko', text: 'Je ne comprends pas cette réponse : écris seulement un nombre, par exemple 12,5.' })); return; }
      done = true; input.disabled = true;
      if (subs) {   // exemple en étapes : une question par étape, énoncé toujours visible
        const cur = subs[si], right = Answer.matches(input.value, cur.v), more = si < subs.length - 1; okAll = okAll && right; go.hidden = true;
        if (!more && okAll) Chapters.markGuide(id, i);
        fb.replaceChildren(h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), html: `${right ? '✅ Bravo !' : '❌ Pas tout à fait.'} ${cur.e}` }),
          more ? h('button', { class: 'btn alt', text: 'Étape suivante', onclick: () => { si++; done = false; input.value = ''; input.disabled = false; go.hidden = false; fb.replaceChildren(); setPrompt(); } })
            : h('button', { class: 'btn big', text: i + 1 < c.guide.length ? 'Exemple suivant' : 'Terminer', onclick: next }));
        UI.squeeze([barBox, hint, row]); return;
      }
      const right = Answer.matches(input.value, q.val);
      if (right) Chapters.markGuide(id, i);
      go.hidden = true;
      fb.replaceChildren(...[h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), text: right ? '✅ Bravo !' : '❌ Pas tout à fait' }), right ? null : h('p', { text: `Bonne réponse : ${q.choices[q.answerIndex]}` }), h('p', { class: 'explain', html: q.explain }),
        right ? h('button', { class: 'btn big', text: i + 1 < c.guide.length ? 'Exemple suivant' : 'Terminer', onclick: next }) : [h('button', { class: 'btn big', text: 'Essayer un autre exercice', onclick: twin }), h('button', { class: 'btn alt', text: 'Revoir l’exemple', onclick: () => UI.screens.guide(id, i) })]].flat().filter(Boolean));
      UI.squeeze([barBox, hint, row, promptEl]);
    };
    const go = h('button', { class: 'btn big', text: 'Valider', onclick: submit }), promptEl = h('p', { class: 'prompt', html: q.prompt }), setPrompt = () => { if (subs) promptEl.innerHTML = UI.fracs(`${q.prompt}<br><strong>${subs[si].t}</strong>`); }, row = h('div', { class: 'answer-row' }, input, UI.unitEl(q.unit, input));
    setPrompt();
    input.onkeydown = e => { if (e.key === 'Enter') submit(); };
    UI.show(h('div', { class: 'lp' }, head(`À toi ! ${i + 1} / ${c.guide.length}`), h('p', { class: 'muted', text: g.label }), promptEl, barBox, row, hint, go, fb));
    paint();
  };
  // Exemple : on dévoile les étapes une à une
  const q = Chapters.make(g), steps = Chapters.explainSteps(q.explain);
  let shown = 1, from = 0;
  const example = () => {
    const list = steps.slice(from, shown).map((t, k) => h('li', { html: t, class: from + k === shown - 1 ? 'new' : '' }));
    const barEl = q.schema ? bar(q, 'full') : null;
    UI.refresh(h('div', { class: 'lp' }, head(`Exemple ${i + 1} / ${c.guide.length}`), h('p', { class: 'muted', text: g.label }), h('p', { class: 'prompt', html: q.prompt }), barEl,
      from > 0 ? h('p', { class: 'muted small', text: `… (${from} étape${from > 1 ? 's' : ''} déjà vue${from > 1 ? 's' : ''})` }) : null,
      h('ol', { class: 'ex-steps', 'aria-live': 'polite', start: String(from + 1) }, list),
      shown < steps.length ? h('button', { class: 'btn big', text: 'Étape suivante', onclick: () => { shown++; from = 0; example(); } })
        : [h('p', { class: 'verdict ok', text: `Réponse : ${q.choices[q.answerIndex]}` }), h('button', { class: 'btn big', text: 'À toi de jouer !', onclick: twin })]));
    // trop long : les premières étapes se replient (on garde les dernières), puis le schéma
    if (!UI.fits() && from < shown - 1) { from++; example(); } else if (!UI.fits() && barEl) barEl.hidden = true;
  };
  UI.show(head(`Exemple ${i + 1} / ${c.guide.length}`)); example();
};
