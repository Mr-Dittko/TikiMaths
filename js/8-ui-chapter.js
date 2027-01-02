/* ===== 8 · UI CHAPITRES : liste, parcours, cours, manipulations, résumé à trous, exemples guidés ===== */
// Schéma en barres (lecture seule) à partir d'une description { k, p, … }
UI.barBox = (schema, level) => {
  const list = [].concat(schema);   // plusieurs barres : une liste de schémas, l'une sous l'autre
  const box = UI.h('div', { class: 'mbox' }), paint = () => { box.innerHTML = list.map(s => UI.methodBarHtml(MethodKit.scaffoldBar(s, level))).join(''); };
  paint();
  if (schema.anim) { box.append(UI.h('button', { class: 'btn alt small replay', text: '↻ Revoir', onclick: () => { paint(); box.append(box._replay); } })); box._replay = box.lastChild; }   // l'animation se joue seule ; « Revoir » la relance
  return box;
};
UI.chip = id => { const st = Chapters.status(id); return UI.h('span', { class: 'chip-status st-' + st, text: st === 'validated' && Chapters.mastered(id) ? '🏅 Maîtrisé' : Chapters.STATUS_LABEL[st] }); };

// ---------- Liste des chapitres ----------
// Un onglet par thème, grandes tuiles sur deux colonnes. S'ouvre sur le thème du dernier chapitre utilisé
UI.pips = (n, total) => UI.h('span', { class: 'pips', 'aria-hidden': 'true' }, Array.from({ length: total }, (_, i) => UI.h('span', { class: i < n ? 'on' : '' })));   // étapes faites
UI.screens.chapters = function (theme) {
  const h = UI.h, T = CHAPTER_THEMES.find(t => t.id === theme) || CHAPTER_THEMES.find(t => t.ids.includes(state.lastChapter)) || CHAPTER_THEMES[0];
  UI.tint(T.id);
  const tiles = T.ids.map(id => {
    const c = CHAPTERS[id], steps = Chapters.steps(id), done = steps.filter(s => s.done).length;
    return h('button', { class: 'card chtile', onclick: () => UI.go('chapter', id), 'aria-label': `${c.title}, ${done} étapes sur ${steps.length}` },
      UI.icon(id), h('strong', { text: c.title }), h('small', { text: c.tagline }), ['validated', 'refresh'].includes(Chapters.status(id)) ? UI.chip(id) : UI.pips(done, steps.length));
  });
  UI.show(h('div', { class: 'lp' },
    h('div', { class: 'thhead' }, h('header', { class: 'top' }, h('h1', { text: 'Chapitres' }), h('button', { class: 'btn alt findbtn', text: '🔎 Chercher', 'aria-label': 'Chercher une leçon', onclick: () => UI.go('lessonSearch') }), UI.gear()),
    h('div', { class: 'seg-row themes', role: 'group', 'aria-label': 'Thèmes' }, CHAPTER_THEMES.map(t => h('button', { class: 'choice' + (t === T ? ' selected' : ''), 'aria-pressed': String(t === T), text: t.label, onclick: () => UI.screens.chapters(t.id) })))),
    h('div', { class: 'chtiles' }, tiles),
    CHAPTERS_SOON.length ? h('p', { class: 'muted small', text: 'Bientôt : ' + CHAPTERS_SOON.join(', ') + '.' }) : null));
  if (!UI.fits()) document.querySelectorAll('#app .chtile small').forEach(e => { e.style.display = 'none'; });   // petit écran ou grand texte : titres seuls
  if (!UI.fits()) document.querySelectorAll('#app .chtiles').forEach(e => { e.className += ' tight'; });   // cinq chapitres ou plus dans un thème : cases plus basses
};

// ---------- Parcours d'un chapitre ----------
UI.screens.chapter = function (id) {
  const h = UI.h, c = CHAPTERS[id], go = { cours: ['cours'], train: ['manip'], eval: ['evalIntro'] };
  Chapters.open(id);
  const rows = Chapters.steps(id).map((s, i) => h('button', { class: 'step' + (s.done ? ' done' : ''), onclick: () => {
      UI.go(go[s.key][0], id); } },
    h('span', { class: 'step-n', 'aria-hidden': 'true', text: s.done ? '✓' : String(i + 1) }),
    h('span', { class: 'step-txt' }, h('strong', { text: s.label }), h('small', { text: s.sub })),
    h('span', { class: 'sr', text: s.done ? 'terminée' : 'à faire' })));
  UI.show(
    h('header', { class: 'top' }, h('h1', { class: 'cht', text: `${c.icon} ${c.title}` }), UI.gear(), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux chapitres', text: '✕', onclick: () => UI.go('chapters') })),
    UI.chip(id), h('div', { class: 'steps' }, rows),
    c.eval.length ? null : h('p', { class: 'muted', text: 'D’autres leçons et l’évaluation arrivent bientôt.' }));
};

// ---------- Manipulations : menu ----------
UI.screens.manip = function (id) {
  const h = UI.h, c = CHAPTERS[id], r = Chapters.rec(id);
  const SCREEN = { algoQuest: 'manipAlgoQuest', algoMix: 'manipAlgoMix', algoControl: 'manipAlgoControl', algoRose: 'manipAlgoRose', symMirror: 'manipSymMirror', symCenter: 'manipSymCenter', symSlide: 'manipSymSlide', symPlace: 'manipSymPlace', slider: 'manipSlider', match: 'manipMatch', color: 'manipColor', voyageur: 'manipVoyageur', sight: 'manipSight', cutter: 'manipCutter', blade: 'manipBlade', mirror: 'manipMirror', detector: 'manipDetector', recipe: 'manipRecipe', aim: 'manipAim', relAxis: 'manipRelAxis', relPlane: 'manipRelPlane', relMove: 'manipRelMove', relSquare: 'manipRelSquare', litTiles: 'manipLitTiles', litDetect: 'manipLitDetect', litGrid: 'manipLitGrid', eqSecret: 'manipEqSecret', eqBalance: 'manipEqBalance', pythHyp: 'manipPythHyp', thalTrio: 'manipThalTrio', puisExp: 'manipPuisExp', trigAdj: 'manipTrigAdj', trigOp: 'manipTrigOp', trigSct: 'manipTrigSct', probaRace: 'manipProbaRace', foncMachine: 'manipFoncMachine', foncIa: 'manipFoncIa', foncLine: 'manipFoncLine', probaPlace: 'manipProbaPlace', probaBag: 'manipProbaBag', angOpen: 'manipAngOpen', angSticks: 'manipAngSticks', angCorner: 'manipAngCorner', angTwins: 'manipAngTwins', angAlike: 'manipAngAlike', divChain: 'manipDivChain', divHidden: 'manipDivHidden', divTree: 'manipDivTree', divBeacon: 'manipDivBeacon', aireGarden: 'manipAireGarden', aireHeight: 'manipAireHeight', aireFill: 'manipAireFill', aireBuild: 'manipAireBuild', statLevel: 'manipStatLevel', statMid: 'manipStatMid', statWhich: 'manipStatWhich', puisTrue: 'manipPuisTrue', thalPar: 'manipThalPar', pythSort: 'manipPythSort', pythOps: 'manipPythOps' };
  const place = ([m, i]) => (m.after === undefined ? i : m.after + 0.5), cards = c.manip.map((m, i) => [m, i]).sort((a, b) => place(a) - place(b)).map(([m, i]) => h('button', { class: 'btn alt left', onclick: () => UI.go(SCREEN[m.type], id, i) },
    (r.manip['m' + i] ? '✓ ' : '') + m.title, h('small', { class: 'block', text: m.text })));
  const serie = h('button', { class: 'btn big left', onclick: () => UI.go('serie', id) }, '🎯 Série d’exercices', h('small', { class: 'block', text: 'Choisis les leçons à travailler.' }));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'S’entraîner' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    h('p', { class: 'muted', text: c.manip.length ? 'Une série, ou des jeux pour manipuler.' : 'Une série de 10 questions sur les leçons de ton choix.' }), h('div', { class: 'list manips' }, serie, cards));
  if (!UI.fits()) document.querySelectorAll('#app .list small').forEach(e => { e.style.display = 'none'; });   // téléphone petit : titres seuls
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

// ---------- Série d'exercices : choix des leçons à travailler ----------
UI.screens.serie = function (id) {
  const h = UI.h, c = CHAPTERS[id], g = state.settings.grade, ls = Chapters.seriesLessons(id);
  UI._serieSel = UI._serieSel || {};
  let sel = UI._serieSel[id] || ls.filter(L => Chapters.minGrade(L) <= g).map(L => L.id);
  if (!sel.length) sel = ls.map(L => L.id);
  const go = h('button', { class: 'btn big', onclick: () => { UI._serieSel[id] = sel; UI.launch({ serie: { id, lids: sel } }); } });
  const list = h('div');
  // Longue liste : un onglet par classe (la classe de l'élève d'abord) ; « Tout » et « Aucune » agissent sur l'onglet affiché
  const levels = ls.length > 10 ? CONFIG.GRADE_LABELS.filter(x => ls.some(L => L.level === x)) : [];
  UI._serieTab = UI._serieTab || {};
  let tab = levels.length ? (levels.includes(UI._serieTab[id]) ? UI._serieTab[id] : levels.includes(CONFIG.GRADE_LABELS[g - 1]) ? CONFIG.GRADE_LABELS[g - 1] : levels[0]) : null;
  const shown = () => ls.filter(L => !tab || L.level === tab), tabs = levels.length ? h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Classes' }) : null;
  const paint = () => {
    go.textContent = sel.length ? `▶ Lancer la série (${sel.length} leçon${sel.length > 1 ? 's' : ''})` : 'Choisis au moins une leçon'; go.disabled = !sel.length;
    if (tabs) tabs.replaceChildren(...levels.map(x => { const n = ls.filter(L => L.level === x && sel.includes(L.id)).length;
      return h('button', { class: 'choice' + (x === tab ? ' selected' : ''), 'aria-pressed': String(x === tab), text: n ? `${x} (${n})` : x, onclick: () => { tab = UI._serieTab[id] = x; paint(); } }); }));
    list.className = 'list tight' + (shown().length > 7 ? ' two' : '');
    list.replaceChildren(...shown().map(L => { const on = sel.includes(L.id);
      return h('button', { class: 'choice serow' + (on ? ' selected' : ''), 'aria-pressed': String(on), onclick: () => { sel = on ? sel.filter(x => x !== L.id) : [...sel, L.id]; paint(); } },
        (on ? '☑ ' : '☐ ') + L.title); }));
  };
  paint();
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Quelles leçons ?' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour', text: '✕', onclick: () => UI.go('manip', id) })),
    tabs, list,
    h('div', { class: 'serall' }, h('button', { class: 'btn alt', text: 'Tout', onclick: () => { sel = [...new Set([...sel, ...shown().map(L => L.id)])]; paint(); } }), h('button', { class: 'btn alt', text: 'Aucune', onclick: () => { const off = shown().map(L => L.id); sel = sel.filter(x => !off.includes(x)); paint(); } })), go));
};
