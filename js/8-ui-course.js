/* ===== 8 · UI COURS : liste des leçons, puis leçon en pages courtes (une idée par page, bouton Suivant) ===== */
const BLOCKS = { goal: ['🎯', 'Objectif'], discover: ['👀', 'Je découvre'], proof: ['🔬', 'Démonstration'], retain: ['🧠', 'À retenir'], trap: ['⚠️', 'Piège à éviter'], build: ['🧩', 'Atelier'] };

UI.lessonTitle = (id, L) => { const t = (SHORT_TITLES[id] || {})[L.id]; return UI.h('h1', { class: t ? 'onel' : '', 'aria-label': L.title, text: t || L.title }); };
// Carte d'une leçon ; next = « à faire maintenant »
UI.lessonCard = function (id, l, next) {
  const h = UI.h, c = CHAPTERS[id], r = Chapters.rec(id), i = c.course.indexOf(l), done = r.course[l.id], at = Chapters.pos(id, l.id).at, exam = (BREVET[id] || []).includes(l.id);
  return h('button', { class: 'card mcard' + (next ? ' next' : '') + (exam ? ' exam' : ''), onclick: () => UI.go('courseLesson', id, l.id, done ? 0 : at), 'aria-label': `Leçon ${i + 1} : ${l.title}${done ? ', faite' : ''}` },
    h('span', { class: 'lnum' + (done ? ' done' : ''), 'aria-hidden': 'true', text: done ? '✓' : exam ? '🎓' : String(i + 1) }),
    h('span', { class: 'mc-name' }, h('strong', { text: l.title }), Chapters.relOf(l, state.settings.grade) > 0 ? h('span', { class: 'chip-status', text: 'Niveau ' + l.level }) : (!done && at > 0 ? h('span', { class: 'chip-status st-learning', text: `▶ Reprendre page ${at + 1} sur ${l.pages.length}` }) : next ? h('span', { class: 'chip-status st-learning', text: '▶ À faire maintenant' }) : null)),
    h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '›' }));
};
// Une étape à une seule leçon ouvre directement la leçon
UI.openStep = (id, s) => { const L = s.ls[0]; if (s.ls.length > 1) UI.go('coursStep', id, s.key); else UI.go('courseLesson', id, L.id, Chapters.rec(id).course[L.id] ? 0 : Chapters.pos(id, L.id).at); };
UI.stepTile = function (id, s, next, showLevel) {
  const h = UI.h, r = Chapters.rec(id), n = s.ls.length, k = s.ls.filter(L => r.course[L.id]).length, all = k === n, exam = s.key === 'brevet';
  return h('button', { class: 'card sttile' + (all ? ' done' : next ? ' next' : '') + (exam ? ' exam' : ''), onclick: () => UI.openStep(id, s), 'aria-label': `${s.name}, ${k} leçon${k > 1 ? 's' : ''} sur ${n}` },
    h('strong', { text: (all ? '✅ ' : exam ? '🎓 ' : '') + s.name }),
    h('small', { text: `${showLevel && !s.name.startsWith('Leçons de') ? s.level + ' · ' : ''}${k ? `${k} sur ${n}` : UI.hwPlural(n)}` }),
    h('span', { class: 'gauge', 'aria-hidden': 'true' }, h('span', { class: 'gauge-fill', style: { width: 100 * k / n + '%' } })));
};
const courseTodo = (id, ls) => ls.find(L => !L.optional && !Chapters.rec(id).course[L.id]) || null;

// Cours : trois onglets selon la classe. Peu de leçons : une liste ; beaucoup : une tuile par étape (Chapters.courseTabs)
UI.screens.cours = function (id) {
  const h = UI.h, c = CHAPTERS[id], g = state.settings.grade, groups = Chapters.courseTabs(id, g), next = courseTodo(id, c.course);
  const nPages = groups.length, own = Math.max(0, groups.findIndex(x => x.rel === 0)); let pg = UI._coursePg && UI._coursePg[id] != null ? Math.min(UI._coursePg[id], nPages - 1) : own;
  const tabs = h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Leçons' }), box = h('div', { class: 'cbox' });
  const paint = () => {
    const G = groups[pg];
    UI._coursePg = Object.assign(UI._coursePg || {}, { [id]: pg });
    tabs.replaceChildren(...groups.map((gr, k) => h('button', { class: 'choice' + (pg === k ? ' selected' : ''), 'aria-pressed': String(pg === k), text: gr.label, onclick: () => { pg = k; paint(); UI.denseList(); } })));
    if (G.steps) {
      const all = [...G.steps, ...(G.brevet ? [G.brevet] : []), ...G.memo.map(L => ({ key: L.id, name: L.title, level: '', ls: [L] }))], todo = G.rel > 0 ? null : all.find(s => courseTodo(id, s.ls));
      const many = new Set(G.steps.map(s => s.level)).size > 1;
      box.replaceChildren(h('div', { class: 'sttiles' }, all.map(s => UI.stepTile(id, s, s === todo, many && s.level))));
    } else {
      const cards = [...G.list.map(L => UI.lessonCard(id, L, L === next)), ...(!G.brevet ? [] : G.brevet.ls.length > 1 ? [UI.stepTile(id, G.brevet, G.brevet.ls.includes(next), G.rel > 0)] : [UI.lessonCard(id, G.brevet.ls[0], G.brevet.ls[0] === next)]), ...G.memo.map(L => UI.lessonCard(id, L, L === next))];
      box.replaceChildren(h('div', { class: 'list' + (cards.length > CONFIG.COURSE_PAGE_SIZE ? ' dense' : '') }, cards));   // beaucoup de leçons : cartes serrées
    }
  };
  paint();
  UI.show(h('div', { class: 'lp cl' },
    h('header', { class: 'top' }, h('h1', { text: 'Cours' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au chapitre', text: '✕', onclick: () => UI.go('chapter', id) })),
    h('details', { class: 'prog' }, h('summary', { text: 'ℹ️ Comment ça marche ?' }), h('p', { class: 'muted small', html: c.courseIntro })),
    nPages > 1 ? tabs : null, box));
  UI.denseList();
};
// Grand texte sur petit écran : cartes serrées
UI.denseList = () => { if (!UI.fits()) document.querySelectorAll('#app .lp.cl .list, #app .sttiles').forEach(e => { if (!/ dense/.test(e.className)) e.className += ' dense'; }); };
// Les leçons d'une étape
UI.screens.coursStep = function (id, key) {
  const h = UI.h, s = Chapters.courseSteps(id, state.settings.grade).find(x => x.key === key); if (!s) return UI.go('cours', id);
  const todo = Chapters.relOf(s.ls[0], state.settings.grade) > 0 ? null : courseTodo(id, s.ls);
  UI.show(h('div', { class: 'lp cl' },
    h('header', { class: 'top' }, h('h1', { text: s.name }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au cours', text: '✕', onclick: () => UI.go('cours', id) })),
    h('p', { class: 'muted', text: CHAPTERS[id].title }),
    h('div', { class: 'list' }, s.ls.map(L => UI.lessonCard(id, L, L === todo)))));
  UI.denseList();
};
// Sortie d'une leçon : son étape s'il y reste quelque chose à faire, sinon le cours
UI.leaveLesson = (id, lid) => { const f = UI.lessonFrom; if (f && f.key === `${id}:${lid}`) return f.back();   // leçon trouvée par « Chercher » : retour aux résultats
  const s = Chapters.stepOf(id, lid, state.settings.grade); if (s && courseTodo(id, s.ls)) UI.go('coursStep', id, s.key); else UI.go('cours', id); };

// Question de quiz : statique { p, c[4], a, e } (choix mélangés) ou description générée
UI.quizItem = it => {
  if (it.p) { const order = it.c.map((_, i) => i).sort(() => Math.random() - 0.5); const many = Array.isArray(it.a); return { prompt: it.p, choices: order.map(i => it.c[i]), answerIndex: many ? -1 : order.indexOf(it.a), answers: many ? it.a.map(x => order.indexOf(x)) : null, explain: it.e, figure: it.fig || null, calc: it.calc ?? (Calc.long(it.e) ? 'std' : false) }; }
  return Chapters.make(it);
};

UI.screens.courseLesson = function (id, lid, i = 0, sub = 0) {
  const h = UI.h, c = CHAPTERS[id], L = c.course.find(l => l.id === lid), pages = L.pages, pg = pages[i], last = i === pages.length - 1;
  UI.rv && UI.rv(`chap.cours.${lid}.p${i + 1}`, `Leçon ${lid} · page ${i + 1} sur ${pages.length}`);
  const back = UI.lessonBack;   // ouverte par « Revoir la leçon » : on ne touche pas à la position mémorisée
  if (!back) Chapters.visit(id, lid, i);
  const seen = Chapters.passed(id, lid, i);   // page déjà validée : on peut naviguer sans répondre de nouveau
  let nChunks = 1, textPage = null, cahBtns = null, refit = null;
  const nextBtn = h('button', { class: 'btn big', disabled: true, text: last ? (back ? '↩ Revenir' : '✅ Terminer la leçon') : 'Suivant ➜', onclick: () => {
    if (sub < nChunks - 1) UI.go('courseLesson', id, lid, i, sub + 1);
    else if (last && back) { Chapters.markCourse(id, lid); back(); }
    else if (last) { Chapters.markCourse(id, lid); Daily.learned(id, lid); Progress.touchDay(); Storage.save(); UI.toast('Leçon terminée ✅'); const w = Homework.waiting(`${id}:${lid}`); if (Daily.page(id, lid, i)) UI.go('daily'); else if (w) UI.go('homework', w.c); else UI.leaveLesson(id, lid); }
    else if (!back && Daily.page(id, lid, i)) { Chapters.visit(id, lid, i + 1); UI.go('daily'); } else UI.go('courseLesson', id, lid, i + 1); } });
  // Dernier « À toi » de la leçon réussi ou corrigé : bouton vers la série de cette leçon (tous les chapitres) ; on revient ensuite à la page suivante
  const tip = !back && pg.t === 'try' && !pages.slice(i + 1).some(p => p.t === 'try') ? h('button', { class: 'btn alt traintip', hidden: true, text: '💪 M’entraîner sur cette leçon', onclick: () => UI.launch({ serie: { id, lids: [lid] }, back: () => UI.go('courseLesson', id, lid, i + 1) }) }) : null;
  let count = null;
  const showTip = () => { if (!tip.parentNode) return; tip.hidden = false;   // écran plein : on retire le numéro de page, puis on serre le texte, puis on retire le titre du bloc
    if (!UI.fits()) count.hidden = true;
    if (!UI.fits()) tip.parentNode.className = 'lp dense';
    const head = !UI.fits() && document.querySelector('.lp .blk-h'); if (head) head.hidden = true; };
  const unlock = () => { nextBtn.disabled = false; if (count && tip) { showTip(); if (typeof requestAnimationFrame === 'function') requestAnimationFrame(showTip); } };   // 2e mesure : la correction peut encore s’allonger
  if (seen) unlock();
  const block = (k, title, nodes, extra) => { const [ic, def] = BLOCKS[k] || ['📌', '']; return h('section', { class: 'blk ' + k + (extra ? ' ' + extra : '') }, h('h2', { class: 'blk-h' }, h('span', { 'aria-hidden': 'true', text: ic }), h('span', { text: ' ' + (title || def) })), nodes); };
  const body = [];
  if (pg.t === 'text' || pg.t === 'cahier') {
    const cah = pg.t === 'cahier', written = !!Chapters.rec(id).cahier[lid];
    // Bilan à recopier en entier au cahier (les mots importants sont en gras)
    // Page « bilan » à morceaux : seules les leçons terminées en entier y figurent
    const rd = Chapters.rec(id).course, mine = pg.parts ? pg.parts.filter(x => rd[x.lid]) : null;
    const src = cah ? pg.lines.map(l => l.replace(/\[\[([^\]]+)\]\]/g, '<strong>$1</strong>')).join('<br>') : mine ? (mine.length ? mine.map(x => x.html).join('<br>') + (mine.length < pg.parts.length ? '<br><em>La suite s’ajoute quand tu termines d’autres leçons.</em>' : '') : '<em>Termine une leçon : son résumé s’ajoute ici.</em>') : pg.html;
    const tp = { lines: String(src).split(/(?<=<br\s*\/?>)|(?=<table)|(?<=<\/table>)/i), p: h('p', { html: src }), barEl: pg.bar ? UI.barBox(pg.bar, 'full') : pg.fig ? UI.figure(pg.fig) : null }; textPage = tp;
    if (cah) {
      cahBtns = h('div', { class: 'row cah-row' }, h('button', { class: 'btn' + (written ? ' alt' : ''), text: written ? '✅ Déjà écrit' : '✅ C’est écrit', onclick: () => { Chapters.markCahier(id, lid); UI.toast('Bien joué ✍️'); UI.go('courseLesson', id, lid, i, sub); } }));
      body.push(block('retain', '✍️ Au cahier', [h('p', { class: 'muted small', text: 'Prends ton cahier : écris le titre, puis recopie ce bilan en entier.' }), tp.p, pg.fig ? tp.barEl : null, cahBtns]));
      if (written) unlock();
    } else {
      body.push(block(pg.k, pg.title, [tp.p, tp.barEl, pg.calc ? UI.calcBtn(pg.calc) : null]));
      if (pg.k === 'goal') body.unshift(h('div', { class: 'tiki-say' }, UI.tiki('point')));
      const also = pg.k === 'goal' && !back && SEE_ALSO[lid] && Brevet.lesson(`algo:${SEE_ALSO[lid]}`);   // leçon utile d'un autre chapitre : on y va, puis on revient ici
      if (also) body.push(h('button', { class: 'btn alt also', text: `🤖 Pour t’aider : ${also.L.title} (${also.L.level})`, onclick: () => { UI.lessonBack = () => { UI.lessonBack = null; UI.go('courseLesson', id, lid, i); }; UI.go('courseLesson', also.id, also.L.id, 0); } }));
      unlock();
    }
  } else if (pg.t === 'steps') {
    let shown = seen ? pg.steps.length : 1, from = 0, all = false; const box = h('div'), figEl = pg.fig && !pg.bar ? UI.figure(pg.fig) : null, at = pg.fig && pg.fig.tri && pg.fig.tri.arrow;   // `at` : étape où la flèche part
    const paint = () => {
      box.replaceChildren(...[from > 0 ? h('button', { class: 'link', text: all ? '▲ Réduire les étapes' : `▼ Revoir ${from > 1 ? `les ${from} étapes précédentes` : 'l’étape précédente'}`, onclick: () => { all = !all; paint(); } }) : null,
        h('ol', { class: 'ex-steps', 'aria-live': 'polite', start: String((all ? 0 : from) + 1) }, pg.steps.slice(all ? 0 : from, shown).map((t, k) => h('li', { html: t, class: (all ? 0 : from) + k === shown - 1 ? 'new' : '' }))),
        shown < pg.steps.length ? h('button', { class: 'btn alt', text: 'Étape suivante', onclick: () => { shown++; draw(); } }) : null].filter(Boolean));
    };
    // si ça ne tient plus à l'écran, les premières étapes se replient (on garde les dernières)
    const draw = () => { all = false; paint(); if (at && shown >= at && !figEl.className.includes('arrowon')) figEl.className += ' arrowon'; while (!UI.fits() && from < shown - 1) { from++; paint(); } if (shown >= pg.steps.length) unlock(); };
    body.push(block('discover', '✍️ ' + pg.title, [pg.intro ? h('p', { html: pg.intro }) : null, pg.bar ? UI.barBox(pg.bar, 'full') : figEl, box, pg.calc ? UI.calcBtn(pg.calc) : null])); draw();
    refit = () => { from = 0; draw(); };   // page déjà vue : toutes les étapes sont là, on mesure une fois la page affichée
  } else if (pg.t === 'lesson') {
    body.push(block('discover', pg.title, [h('p', { html: pg.html }), h('button', { class: 'btn', text: '▶ Lancer la manipulation', onclick: () => UI.go('lesson', MethodKit.sample(pg.k), c.method, done => { if (done) Chapters.markLesson(id, pg.k); UI.go('courseLesson', id, lid, done ? i + 1 : i); }) })]));
    unlock();
  } else if (pg.t === 'try') {
    const keep = UI._tryKeep && UI._tryKeep.lid === lid && UI._tryKeep.i === i ? UI._tryKeep : null; UI._tryKeep = null;   // retour de l'aide pas à pas : même question
    const q = keep ? keep.q : Chapters.make(pg.spec); let done = false, bar = pg.scaffold !== 'none'; const barBox = h('div');
    const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', class: 'num', 'aria-label': 'Ta réponse', enterkeyhint: 'done' });
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    // Exemple à faire seul, étape par étape : chaque étape de la méthode devient une question
    const subs = pg.stepQ ? UI.stepSubs(q) : null, calcEl = q.calc ? UI.calcBtn(q.calc) : null; let si = 0;
    if (pg.write && !pg.spec.lit && !pg.spec.eq && !pg.spec.pyth && !pg.spec.thal && !pg.spec.puis && !pg.spec.trig && !pg.spec.fonc && !pg.spec.stat && !pg.spec.proba && !pg.spec.aire && !pg.spec.div && !pg.spec.ang && !pg.spec.sym && !pg.spec.algo) LitWrite.numbers(q);   // relatifs : les réponses qui sont des nombres
    if (pg.write && (q.write || (subs && subs.some(x => x.write)))) {   // l'élève écrit sa réponse avec le clavier de l'app
      body.push(block('discover', '✍️ ' + (pg.label || 'À toi'), UI.writeExo(q, subs, unlock), q.figure ? 'hasfig' : ''));
    } else if (!subs && q.val === undefined) {   // pas de nombre à taper (comparaison de fractions) : 4 choix
      const figEl = q.figure ? UI.figure(q.figure) : null, btns = q.choices.map((t, n) => h('button', { class: 'choice', text: t, onclick: () => {
        if (done) return; done = true; const ok = n === q.answerIndex;
        btns.forEach((b, m) => { b.disabled = true; if (m === q.answerIndex) b.className = 'choice correct'; else if (m === n) b.className = 'choice wrong'; });
        fb.replaceChildren(h('p', { class: 'verdict ' + (ok ? 'ok' : 'ko'), text: ok ? '✅ Bravo !' : '❌ Pas tout à fait' }), h('p', { class: 'explain', html: q.explain }));
        if (!UI.fits()) btns.forEach((b, m) => { b.hidden = m !== n && m !== q.answerIndex; });
        UI.squeeze([calcEl, ...btns.filter((b, m) => m !== q.answerIndex)]);
        if (figEl && !UI.fits()) figEl.className += ' wfig';
        UI.tighten();
        unlock(); UI.squeeze([calcEl]); } }));
      body.push(block('discover', '✍️ ' + (pg.label || 'À toi'), [h('p', { class: 'prompt', html: q.prompt }), figEl, calcEl, h('div', { class: 'choices' + (!UI.twoCols(q.choices) ? ' long' : pg.grid ? ' short' : ''), role: 'group' }, btns), fb].filter(Boolean), q.figure ? 'hasfig' : ''));
    } else {
    if (subs) bar = false;   // le schéma est une aide à la demande (il donnerait déjà la réponse de l'étape 1)
    const paint = () => barBox.replaceChildren(...(bar && q.schema ? [UI.barBox(q.schema, pg.scaffold === 'full' ? 'full' : 'half')] : []));
    const hint = q.schema ? h('button', { class: 'link', text: '💡 Indice : montre-moi le schéma', hidden: bar, onclick: () => { bar = true; paint(); hint.hidden = true; } }) : null;
    if (hint && bar) hint.hidden = true;
    const help = q.schema && MethodKit.helpSteps(q.schema) ? h('button', { class: 'link', text: '🎬 Pas à pas', onclick: () => { UI._tryKeep = { lid, i, q }; UI.go('lesson', q.schema, id, () => UI.go('courseLesson', id, lid, i, sub), { help: true }); } }) : null;
    let frin = null;   // étape « écris la fraction » : deux cases à la place du nombre
    const submit = pick => {
      if (done) return;
      const cur = subs ? subs[si] : null, more = subs && si < subs.length - 1;
      let right, note = '';
      const mark = (b, m) => { b.disabled = true; if (m === cur.right) b.className = 'choice correct'; else if (m === pick) b.className = 'choice wrong'; };
      if (cur && cur.choices) {   // étape à choix (positif ou négatif, oui ou non)
        right = pick === cur.right;
        row.children.forEach ? row.children.forEach(mark) : Array.from(row.children).forEach(mark);
      } else if (frin) {
        const r = Answer.frac(frin.values(), cur.answer);
        if (r.err) { fb.replaceChildren(h('p', { class: 'msg ko', text: r.err })); UI.tighten(); UI.squeeze([hint]); return; }
        right = r.ok; note = r.note; frin.lock(right);
      } else {
        if (Answer.parse(input.value) === null) { fb.replaceChildren(h('p', { class: 'msg ko', text: 'Écris seulement un nombre, par exemple 12,5.' })); UI.tighten(); UI.squeeze([hint]); return; }
        right = Answer.matches(input.value, cur ? cur.v : q.val); input.disabled = true;
      }
      done = true; go.hidden = true;
      fb.replaceChildren(...(cur ? [h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), html: `${right ? '✅ Bravo !' : '❌ Pas tout à fait.'} ${note ? note + ' ' : ''}${cur.e}` })] : [h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), text: right ? '✅ Bravo !' : '❌ Pas tout à fait' }), right ? null : h('p', { text: `Bonne réponse : ${q.choices[q.answerIndex]}` }), h('p', { class: 'explain', html: q.explain })]).concat([
        more ? h('button', { class: 'btn alt', text: 'Étape suivante', onclick: () => { si++; done = false; input.value = ''; input.disabled = false; go.hidden = false; fb.replaceChildren(); setPrompt(); (frin || input).focus && (frin || input).focus(); } }) : null]).filter(Boolean));
      if (cur && cur.choices && !UI.fits()) Array.from(row.children).forEach((b, m) => { b.hidden = m !== pick && m !== cur.right; });
      UI.squeeze([...(more ? [] : [calcEl]), barBox, hint, row, ...(subs ? [] : [promptEl])]);   // étapes : l'énoncé reste toujours visible
      if (cur && !UI.fits()) promptEl.innerHTML = UI.fracs(`<strong>${cur.t}</strong>`);   // trop long une fois corrigé : on replie l’histoire, on garde la question de l’étape
      if (!more) { unlock(); UI.squeeze([calcEl]); }
    };
    const inRow = !!(q.figure || q.answer || (subs && subs.some(x => x.answer)));   // « Valider » à côté de la réponse : gagne de la place
    const go = h('button', { class: 'btn big alt', text: 'Valider', onclick: () => submit() }), row = h('div', { class: 'answer-row' }, input, UI.unitEl(q.unit, input));
    input.onkeydown = e => { if (e.key === 'Enter') submit(); };
    const promptEl = h('p', { class: 'prompt', html: q.prompt }), setPrompt = () => {
      if (!subs) return;
      const cur = subs[si]; frin = cur.answer ? UI.fracInput(cur.answer, submit) : null;
      promptEl.innerHTML = UI.fracs(`${q.long || q.prompt}${/<\/table>$/.test(q.long || '') ? '' : '<br>'}<strong>${cur.t}</strong>`);   // `long` : énoncé sans sa question finale
      row.className = 'answer-row' + (frin ? ' has-frin' : inRow ? ' inrow' : '');
      row.hidden = false; go.hidden = !!cur.choices;
      if (cur.choices) { row.className = 'answer-row two' + (!UI.twoCols(cur.choices) || !pg.grid && cur.choices.some(t => t.length > 14) ? ' one' : ''); row.replaceChildren(...cur.choices.map((t, n) => h('button', { class: 'choice', text: t, onclick: () => submit(n) }))); return; }
      row.replaceChildren(...[frin ? frin.el : input, frin ? null : UI.unitEl(cur.unit !== undefined ? cur.unit : q.unit, input), inRow ? go : null].filter(Boolean));
    };
    setPrompt();
    if (inRow && !subs) { row.className = 'answer-row inrow'; row.append(go); }   // dessin sans étapes : « Valider » doit rester là
    const figEl = q.figure ? UI.figure(q.figure) : null;   // le dessin fait partie de l’énoncé : toujours visible
    body.push(block('discover', '✍️ ' + (pg.label || 'À toi'), [promptEl, figEl, barBox, calcEl, row, h('div', { class: 'helprow' }, hint, help), inRow ? null : go, fb].filter(Boolean), pg.compact ? 'tight-q' : q.figure ? 'hasfig' : ''));
    paint();
    if (calcEl && typeof requestAnimationFrame === 'function') requestAnimationFrame(() => UI.tightBlock(calcEl));
    }
  } else if (pg.t === 'build') {   // atelier : construire un programme et le lancer
    body.push(block('build', pg.title, [UI.algoBuild(pg, unlock)]));
  } else if (pg.t === 'cloze') {
    // Texte à trous du bilan : on touche un mot, puis un trou ; l'exemple reste sous la phrase pour associer méthode et exemple
    let pi = 0, sel = null, placed = {}, status = {}, tries = 0;
    const box = h('div'), res = k => ({ blanks: Object.fromEntries(Object.entries(pg.parts[k].blanks).map(([id, w]) => [id, { answer: w }])), distract: pg.parts[k].distract });
    let bank = Cloze.bank(res(0));
    const draw = () => {
      const part = pg.parts[pi], R = res(pi), ids = Object.keys(part.blanks), isLast = pi === pg.parts.length - 1;
      const used = new Set(Object.values(placed).filter(Boolean).map(t => t.id)), full = ids.every(x => placed[x]), ok = ids.every(x => status[x] === 'ok');
      let n = 0;
      const par = h('p', { class: 'cloze' }, Cloze.segments(part.text).map(seg => {
        if (seg.t === 'text') return h('span', { html: seg.html });
        const bid = seg.id, tok = placed[bid], st = status[bid]; n++;
        return h('button', { class: 'blank' + (tok ? ' filled' : '') + (st === 'ok' ? ' ok' : st === 'ko' ? ' ko' : ''), 'aria-label': `Trou ${n}${tok ? ', ' + tok.word : ', vide'}`, disabled: st === 'ok', text: tok ? tok.word : '＿＿', onclick: () => { placed[bid] = sel || null; if (sel) sel = null; status[bid] = undefined; draw(); } });
      }));
      const chips = bank.filter(t => !used.has(t.id)).map(t => h('button', { class: 'chip' + (sel && sel.id === t.id ? ' selected' : ''), 'aria-pressed': String(!!(sel && sel.id === t.id)), text: t.word, onclick: () => { sel = sel && sel.id === t.id ? null : t; draw(); } }));
      const check = () => { const r = Cloze.check(R, placed); tries++; ids.forEach(x => { status[x] = r.ok[x] ? 'ok' : 'ko'; }); if (r.all && isLast) unlock(); draw(); };
      const reveal = () => { const left = [...bank]; ids.forEach(x => { const j = left.findIndex(t => t.word === part.blanks[x]); placed[x] = left.splice(j, 1)[0]; status[x] = 'ok'; }); if (isLast) unlock(); draw(); };
      const bad = ids.filter(x => status[x] === 'ko').length;
      const hint = h('p', { class: 'muted small', text: pi === 0 && !ok ? 'Touche un mot, puis un trou.' : `Partie ${pi + 1} / ${pg.parts.length}` });
      box.replaceChildren(...[hint, par, h('p', { class: 'ex', html: part.ex }),
        ok ? null : h('div', { class: 'bank', role: 'group', 'aria-label': 'Mots disponibles' }, chips),
        h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: ok ? '✅ Juste !' : bad ? `${bad} trou${bad > 1 ? 's' : ''} à revoir : change le mot.` : '' }),
        ok ? (isLast ? null : h('button', { class: 'btn big', text: 'Partie suivante ➜', onclick: () => { pi++; placed = {}; status = {}; tries = 0; sel = null; bank = Cloze.bank(res(pi)); draw(); } }))
          : h('div', { class: 'row cah-row' }, h('button', { class: 'btn', disabled: !full, text: 'Vérifier', onclick: check }), tries >= CONFIG.CLOZE_REVEAL_AFTER ? h('button', { class: 'btn alt', text: 'Voir la correction', onclick: reveal }) : null)].filter(Boolean));
      if (!UI.fits()) UI.squeeze([hint]);
    };
    body.push(block('retain', '✅ ' + pg.title, [box])); draw();
  } else if (pg.t === 'quiz') {
    const qs = pg.qs.map(UI.quizItem), box = h('div'); let k = 0, good = 0, countEl = null;
    const draw = () => {
      const q = qs[k]; let answered = false;
      const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
      // Plusieurs bonnes réponses : on coche puis on valide ; juste seulement si tout est bon. Leur nombre n'est jamais annoncé.
      const many = q.answers, picked = new Set(), isRight = m => (many ? many.includes(m) : m === q.answerIndex);
      const valider = many ? h('button', { class: 'btn alt', disabled: true, text: 'Valider', onclick: () => finish(many.length === picked.size && many.every(m => picked.has(m))) }) : null;
      const btns = q.choices.map((t, n) => h('button', { class: 'choice' + (many ? ' multi' : ''), 'aria-pressed': many ? 'false' : null, text: t, onclick: () => {
        if (answered) return;
        if (!many) { picked.add(n); finish(n === q.answerIndex); return; }
        if (picked.has(n)) picked.delete(n); else picked.add(n);
        btns[n].className = 'choice multi' + (picked.has(n) ? ' selected' : ''); btns[n].setAttribute('aria-pressed', String(picked.has(n))); valider.disabled = !picked.size; } }));
      const finish = ok => {
        answered = true; if (ok) good++; if (valider) valider.hidden = true;
        const base = many ? 'choice multi' : 'choice';
        btns.forEach((b, m) => { b.disabled = true; const mine = picked.has(m); if (isRight(m)) b.className = base + (many && !mine ? ' missed' : ' correct'); else if (mine) b.className = base + ' wrong'; });
        fb.replaceChildren(h('p', { class: 'verdict ' + (ok ? 'ok' : 'ko'), text: ok ? '✅ Exact !' : '❌ Pas tout à fait' }), h('p', { class: 'explain', html: q.explain }),
          k + 1 < qs.length ? h('button', { class: 'btn alt', text: 'Question suivante', onclick: () => { k++; draw(); } }) : h('p', { class: 'muted', text: `${good} / ${qs.length} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''}.` }));
        if (!UI.fits()) btns.forEach((b, m) => { b.hidden = !picked.has(m) && !isRight(m); });
        if (figEl && !UI.fits()) figEl.className += ' wfig';
        UI.squeeze([calcEl, ...btns.filter((b, m) => !isRight(m)), countEl]); UI.tighten();
        if (k + 1 >= qs.length) { unlock(); UI.squeeze([calcEl]); } };
      countEl = h('p', { class: 'count', text: `Question ${k + 1} / ${qs.length}` });
      const figEl = q.figure ? UI.figure(q.figure) : null, calcEl = q.calc ? UI.calcBtn(q.calc) : null;   // dessin de l’énoncé (balance)
      const short = pg.grid && UI.twoCols(q.choices) && !(q.answers && q.choices.some(t => /( \d{3}){2}/.test(t))) || (q.answers || q.prompt.length > 80) && q.choices.every(t => t.length <= (q.answers ? 12 : 6));   // longue question, réponses courtes : 2 colonnes
      box.replaceChildren(countEl, h('p', { class: 'prompt', html: q.prompt }), ...[figEl, many ? h('p', { class: 'muted small multi-hint', text: 'Coche toutes les bonnes réponses.' }) : null, calcEl, h('div', { class: 'choices' + (short ? ' short' : ''), role: 'group' }, btns), valider, fb].filter(Boolean));
      if (k) { if (figEl && !UI.fits()) figEl.className += ' wfig'; UI.tighten(); UI.tightBlock(box); UI.squeeze([countEl]); }   // question suivante : la page est déjà affichée, on peut mesurer
    };
    body.push(block(pg.title === 'Rappel' ? 'discover' : 'retain', (pg.title === 'Rappel' ? '🔁 ' : '✅ ') + pg.title, [box])); draw();
  }
  UI.show(h('div', { class: 'lp' + (L.dense ? ' dense' : '') },
    h('header', { class: 'top' }, UI.lessonTitle(id, L), back ? h('button', { class: 'btn alt backbtn', text: '↩ Retour', onclick: back }) : UI.askBtn(() => UI.go('courseLesson', id, lid, i, sub)), back ? null : h('button', { class: 'icon-btn', 'aria-label': 'Quitter la leçon', text: '✕', onclick: () => UI.leaveLesson(id, lid) })),
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': pages.length, 'aria-valuenow': i + 1, 'aria-label': `Page ${i + 1} sur ${pages.length}` }, h('div', { class: 'progress-fill', style: { width: Math.round(100 * (i + 1) / pages.length) + '%' } })),
    count = h('p', { class: 'count', text: `Page ${i + 1} / ${pages.length}` }),
    body, tip,
    h('div', { class: 'pagefoot' },
      h('div', { class: 'row' }, i > 0 || sub > 0 ? h('button', { class: 'btn alt', text: '← Précédent', onclick: () => (sub > 0 ? UI.go('courseLesson', id, lid, i, sub - 1) : UI.go('courseLesson', id, lid, i - 1)) }) : back ? null : h('button', { class: 'btn alt', text: 'Je connais déjà', onclick: () => UI.go('placement', id, lid) })),
      nextBtn)));
  if (refit) refit();
  // Texte trop long pour l'écran : il est coupé en plusieurs écrans (calcul mis en cache selon la taille de la fenêtre)
  if (textPage && !UI.fits()) {
    const key = `${lid}.${i}.${window.innerWidth}x${window.innerHeight}`;
    const ch = UI._chunks[key] || (UI._chunks[key] = UI.splitLines(textPage));
    nChunks = ch.length; textPage.p.innerHTML = UI.joinLines(ch[Math.min(sub, nChunks - 1)]);
    if (textPage.barEl) textPage.barEl.hidden = sub < nChunks - 1;
    if (sub < nChunks - 1) { nextBtn.textContent = 'Suivant ➜'; if (cahBtns) nextBtn.disabled = false; }
    if (cahBtns) cahBtns.hidden = sub < nChunks - 1;   // « C’est écrit » seulement sur le dernier écran du bilan
  }
};

// « Revoir la leçon » après une erreur : bouton (ou rien si la question ne vient d'aucune leçon). `back` ramène d'où l'on vient.
UI.reviseBtn = (ref, back) => {
  const f = Chapters.lessonOf(ref);
  return f ? UI.h('button', { class: 'link revise', text: '📖 Revoir la leçon', onclick: () => { UI.lessonBack = back; UI.go('courseLesson', f.id, f.L.id, 0); } }) : null;
};

// « Je connais déjà » : petit test ; tout réussi = leçon validée, une erreur = on fait la leçon
UI.screens.placement = function (id, lid) {
  const h = UI.h, L = CHAPTERS[id].course.find(l => l.id === lid), qs = Chapters.placement(id, lid);
  if (!qs.length) {   // rien à tester (fiche mémo) : validation directe, après confirmation
    if (confirm('Valider cette leçon sans la faire ?')) Chapters.markCourse(id, lid);
    return UI.leaveLesson(id, lid);
  }
  let k = 0;
  const draw = () => {
    const q = qs[k]; let done = false;
    const count = h('p', { class: 'count', text: `Question ${k + 1} / ${qs.length} : toutes justes pour valider` }), fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const prompt = h('p', { class: 'prompt', html: q.prompt }), fig = q.figure ? UI.figure(q.figure) : null, calcEl = q.calc ? UI.calcBtn(q.calc) : null;
    const btns = q.choices.map((t, n) => h('button', { class: 'choice', text: t, onclick: () => {
      if (done) return; done = true; const ok = n === q.answerIndex, more = k + 1 < qs.length;
      btns.forEach((b, m) => { b.disabled = true; if (m === q.answerIndex) b.className = 'choice correct'; else if (m === n) b.className = 'choice wrong'; });
      fb.replaceChildren(...[h('p', { class: 'verdict ' + (ok ? 'ok' : 'ko'), text: ok ? (more ? '✅ Bravo !' : '✅ Tout est juste !') : '❌ Fais la leçon, tu vas y arriver.' }),
        h('p', { class: 'explain', html: q.explain }),
        h('button', { class: 'btn big', text: !ok ? 'Faire la leçon' : more ? 'Question suivante' : 'Valider la leçon', onclick: () => {
          if (!ok) return UI.go('courseLesson', id, lid, 0);
          if (more) { k++; return draw(); }
          Chapters.markCourse(id, lid); Daily.learned(id, lid); UI.toast('Leçon validée ✅'); const w = Homework.waiting(`${id}:${lid}`); if (w) UI.go('homework', w.c); else UI.leaveLesson(id, lid); } })]);
      if (!UI.fits()) btns.forEach((b, m) => { b.hidden = m !== n && m !== q.answerIndex; });
      if (!UI.fits()) count.parentNode.className = 'lp dense';
      UI.squeeze([count, calcEl, ...btns.filter((b, m) => m !== q.answerIndex), prompt, fig]); } }));
    UI.show(h('div', { class: 'lp' },
      h('header', { class: 'top' }, UI.lessonTitle(id, L), h('button', { class: 'icon-btn', 'aria-label': 'Quitter le test', text: '✕', onclick: () => UI.leaveLesson(id, lid) })),
      count, prompt, fig, calcEl, h('div', { class: 'choices', role: 'group' }, btns), fb));
    UI.tighten();
  };
  draw();
};

// Réponse écrite : case + clavier maison (le clavier du téléphone rend x² et les signes pénibles). Jugement : LitWrite.check.
// subs : exercice par étapes ; une étape sans .write garde ses choix.
UI.writeExo = function (q, subs, unlock) {
  const h = UI.h, steps = subs || [{ write: q.write, e: q.explain }], pad = LitWrite.keys(q), zone = h('div');
  const prompt = h('p', { class: 'prompt', html: q.prompt });
  const fig = q.figure ? UI.figure(q.figure) : null;
  const calcEl = q.calc ? UI.calcBtn(q.calc) : null;
  let si = 0, answered = false, story = false;
  const full = () => UI.fracs(`${q.long || q.prompt}${/<\/table>$/.test(q.long || '') ? '' : '<br>'}<strong>${steps[si].t}</strong>`), brief = () => UI.fracs(`<strong>${steps[si].t}</strong>`);
  // Énoncé replié : ce bouton l'échange avec le clavier (la réponse déjà tapée est gardée)
  const back = h('button', { class: 'link', text: '▼ Revoir l’énoncé', hidden: true, onclick: () => { story = !story; zone.hidden = story; prompt.innerHTML = story ? full() : brief(); back.textContent = story ? '▲ Revenir à la réponse' : '▼ Revoir l’énoncé'; } });
  const show = () => {
    const cur = steps[si], w = cur.write, more = si < steps.length - 1;
    let text = '', wrong = 0;
    answered = false; back.hidden = true; if (calcEl) calcEl.hidden = false;
    if (cur.t) prompt.innerHTML = full();
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' }), inputs = h('div');
    const done = (right, note) => {
      inputs.hidden = true; answered = true; back.hidden = true;
      fb.replaceChildren(...[h('p', { class: 'verdict ' + (right ? 'ok' : 'ko'), text: right ? '✅ Bravo !' : '❌ Pas tout à fait' }),
        right ? (note ? h('p', { text: note }) : null) : h('p', { text: `Bonne réponse : ${w ? w.show || w.target : cur.choices ? cur.choices[cur.right] : `${cur.answer.n < 0 ? '−' : ''}${Math.abs(cur.answer.n)}/${cur.answer.d}`}` }),
        h('p', { class: 'explain', html: cur.e }),
        more ? h('button', { class: 'btn alt', text: 'Étape suivante', onclick: () => { si++; show(); } }) : null].filter(Boolean));
      if (!more) unlock();   // avant la mesure : il ajoute « M’entraîner sur cette leçon »
      fit();
    };
    if (w) {
      const box = h('p', { class: 'wbox', role: 'status', 'aria-label': 'Ta réponse' });
      const paint = () => { box.textContent = (w.exact ? PuisKit.group(text) : text.replace(/([^(])([+−×])/g, '$1 $2 ')) || '…'; };
      const press = k => { if (k === '⌫') text = text.slice(0, /[a-z]²$/.test(text) ? -2 : -1); else if (text.length < 24) text += k; fb.replaceChildren(); paint(); };
      paint();
      const valid = h('button', { class: 'btn alt', text: 'Valider', onclick: () => {
          const r = LitWrite.check(text, w);
          if (r.state === 'wrong') wrong++;
          if (r.state === 'ok' || wrong >= CONFIG.WRITE_TRIES) return done(r.state === 'ok', r.note);
          fb.replaceChildren(h('p', { class: 'msg ko', text: (r.state === 'wrong' ? '❌ ' : '✏️ ') + r.note }));
          fit();
        } });
      inputs.append(h('div', { class: 'wrow' + (w.unit ? ' unit' : '') }, box, ...(w.unit ? [h('b', { text: w.unit })] : []), valid),
        h('div', { class: `g-row ${pad.cols === 5 ? 'five' : 'four'} wpad` }, pad.keys.map(k => h('button', { class: 'choice', text: k, 'aria-label': k === '⌫' ? 'Effacer' : k, onclick: () => press(k) }))));
    } else if (cur.answer) {   // fraction à écrire dans ses deux cases
      let fr = null;
      const check = () => {
        const r = Answer.frac(fr.values(), cur.answer);
        if (r.err) return fb.replaceChildren(h('p', { class: 'msg ko', text: r.err }));
        fr.lock(r.ok); go.hidden = true; inputs.hidden = false; done(r.ok, r.note);
        inputs.hidden = false;
      };
      const go = h('button', { class: 'btn alt', text: 'Valider', onclick: check });
      fr = UI.fracInput(cur.answer, check);
      inputs.append(h('div', { class: 'answer-row has-frin' }, fr.el), go);
    } else {
      inputs.append(h('div', { class: 'choices' + (!UI.twoCols(cur.choices) ? ' long' : cur.choices.every(t => String(t).length <= 16 && !/^=?[A-Z]{4}/.test(t)) ? ' short' : ''), role: 'group' }, cur.choices.map((t, n) => h('button', { class: 'choice', text: t, onclick: () => done(n === cur.right) }))));
    }
    zone.replaceChildren(inputs, fb);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fit);
  };
  // Écran trop court : on retire d’abord le titre du bloc, on réduit le dessin, puis les marges (touches à 44 px).
  // En dernier, l’histoire se replie ; tant que l’élève n’a pas répondu, un bouton la rend (contrôle : outils/verif/enonces.js)
  const fit = () => {
    const blk = zone.parentNode, head = blk && blk.querySelector('.blk-h');
    if (!UI.fits() && head) head.hidden = true;
    if (!UI.fits() && fig && !/wfig/.test(fig.className)) fig.className += ' wfig';
    if (!UI.fits() && blk && !/wtight/.test(blk.className)) blk.className += ' wtight';
    if (answered || !Calc.long(steps[si].e)) UI.squeeze([calcEl]);   // réponse donnée, ou étape sans calcul long : l'énoncé passe avant la calculatrice
    UI.tighten(); if (!UI.fits()) UI.squeeze([document.querySelector('.lp > .count')]);   // « Page 6 / 11 » : la barre de progression reste
    if (!UI.fits() && steps[si].t && !story) { prompt.innerHTML = brief(); back.hidden = answered; }
  };
  show();
  return [prompt, fig, back, calcEl, zone].filter(Boolean);
};
