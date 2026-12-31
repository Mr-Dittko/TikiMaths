/* ===== 8 · UI HOMEWORK : « Travail de la classe » (carte d'accueil, travail de l'élève, code, préparation par le professeur). Règles : 5-engine-homework.js ===== */
UI.hwTop = (title, back) => UI.h('header', { class: 'top' }, UI.h('h1', { text: title }), UI.h('button', { class: 'icon-btn', 'aria-label': 'Retour', text: '✕', onclick: back }));
UI.hwLesson = k => { const x = Daily.lesson(k); return { title: x.L.title, chap: CHAPTERS[x.id].title }; };
UI.hwPlural = n => `${n} leçon${n > 1 ? 's' : ''}`;

// Carte(s) de l'accueil : une par travail
UI.hwCards = function () {
  const h = UI.h;
  return Homework.active().map(w => {
    const done = Homework.isDone(w), late = Homework.late(w), N = Homework.next(w), n = w.ks.length;
    const title = done ? '✅ Travail terminé' : late ? 'Travail en retard' : `Pour ${Homework.soon(w.due)}`;
    const sub = done ? `Pour ${Homework.soon(w.due)} · ${UI.hwPlural(n)}` : `${UI.hwPlural(Homework.count(w))} sur ${n} · ${late ? 'encore possible' : UI.hwLesson(N.k).title}`;
    return h('button', { class: 'card mcard slim hwcard' + (done ? ' ok' : ''), onclick: () => UI.go('homework', w.c) },
      done ? null : h('span', { class: 'card-icon', 'aria-hidden': 'true', text: '📌' }), h('span', { class: 'mc-name' }, h('strong', { text: title }), h('small', { text: sub })), h('span', { 'aria-hidden': 'true', text: '›' }));
  });
};

// Le travail : ses leçons et ce qu'il reste à faire
UI.screens.homework = function (c = UI._hw) {
  const h = UI.h; Homework.record();
  const w = Homework.get(c); if (!w) return UI.go('home');
  UI._hw = c;
  const done = Homework.isDone(w), late = Homework.late(w), N = Homework.next(w);
  const rows = w.ks.map(k => { const r = w.res[k], L = UI.hwLesson(k), read = Daily.done(k);
    return h('li', { class: r ? 'ok' : '' }, h('strong', { text: `${r ? '✅ ' : N.k === k ? '👉 ' : ''}${L.title}` }),
      h('small', { text: r ? `${L.chap} · fait, ${r.ok} sur ${r.n}` : read ? `${L.chap} · encore ${CONFIG.HOMEWORK.QUESTIONS} questions` : `${L.chap} · leçon et questions` })); });
  const go = () => {
    const x = Daily.lesson(N.k);
    if (N.t === 'lesson') { UI.lessonBack = null; return UI.go('courseLesson', x.id, x.lid, Chapters.pos(x.id, x.lid).at); }
    if (Homework.start(N.k)) { UI.lastCats = null; UI.lastSerie = null; UI.serieBack = () => UI.go('homework', c); UI.go('session'); }
  };
  UI.show(h('div', { class: 'lp' }, UI.hwTop('Travail de la classe', () => UI.go('home')),
    h('div', { class: 'center' }, UI.tiki(done ? 'celebrate' : 'happy'), h('p', { class: 'verdict' + (done ? ' ok' : ''), text: done ? 'Travail terminé !' : late ? `C’était pour le ${Homework.date(w.due)}` : `Pour ${Homework.soon(w.due)}` }),
      done ? h('p', { text: `Pour le ${Homework.date(w.due)}` }) : late ? h('p', { text: `Tu peux encore le faire jusqu’au ${Homework.date(Homework.last(w))}.` }) : null),
    h('ul', { class: 'dres' }, rows),
    done ? null : h('button', { class: 'btn big', text: N.t === 'serie' ? `▶ Répondre aux ${CONFIG.HOMEWORK.QUESTIONS} questions` : Chapters.pos(...N.k.split(':')).at ? '▶ Continuer la leçon' : '▶ Commencer la leçon', onclick: go }),
    h('button', { class: 'btn' + (done ? ' big' : ' alt'), text: 'Accueil', onclick: () => UI.go('home') }),
    done ? null : h('button', { class: 'link', text: 'Retirer ce travail', onclick: () => { if (confirm('Retirer ce travail de l’accueil ? Tes leçons terminées restent enregistrées.')) { Homework.remove(c); UI.go('home'); } } })));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};

// Réglages → Travail de la classe : l'élève entre le code (préparation : Réglages → Mode enseignant)
UI.screens.hwCode = function (error = '') {
  const h = UI.h, msg = h('p', { class: 'msg ko', role: 'status', text: error });
  const inp = h('input', { class: 'code hwin', type: 'text', 'aria-label': 'Code de la classe', placeholder: 'K7QM-4TZ9-WH2P', spellcheck: 'false', autocapitalize: 'characters', autocomplete: 'off' });
  const see = () => { const r = Homework.parse(inp.value); if (r.ok) UI.go('hwAdd', r.w); else msg.textContent = r.error; };
  inp.onkeydown = e => { if (e.key === 'Enter') see(); };
  const paste = async () => { try { inp.value = (await navigator.clipboard.readText()).trim(); if (inp.value) see(); else msg.textContent = 'Rien à coller : copie d’abord le code.'; } catch (e) { inp.focus(); msg.textContent = 'Colle à la main : appui long dans la case.'; } };
  UI.show(h('div', { class: 'lp hwt' }, UI.hwTop('Travail de la classe', () => UI.go('settings')),
    h('p', { text: 'Écris le code donné par ton professeur. Les tirets et les majuscules sont facultatifs.' }), inp,
    h('button', { class: 'btn alt', text: '📋 Coller', onclick: paste }), h('button', { class: 'btn big', text: 'Voir le travail', onclick: see }), msg));
};

// L'élève voit le travail avant de l'ajouter
// from = 'link' : ouvert par le lien ou le QR code : hors de l'app installée, on donne aussi le code à y recopier (les données ne sont pas partagées, surtout sur iPhone)
UI.screens.hwAdd = function (w, from) {
  const h = UI.h, no = Homework.refuse(w), G = CONFIG.GRADE_LABELS, other = w.g !== state.settings.grade;
  UI.show(h('div', { class: 'lp' }, UI.hwTop('Travail de la classe', () => UI.go(from === 'teacher' ? 'hwDone' : from === 'link' ? 'home' : 'hwCode')),
    h('div', { class: 'center' }, UI.tiki('happy'), h('p', { class: 'verdict', text: `Pour le ${Homework.date(w.due)}` }), h('p', { text: `Classe de ${G[w.g - 1]} · ${UI.hwPlural(w.ks.length)}` })),
    h('ul', { class: 'dres' }, w.ks.map(k => { const L = UI.hwLesson(k); return h('li', null, h('strong', { text: L.title }), h('small', { text: L.chap })); })),
    no ? h('p', { class: 'msg ko', role: 'status', text: no }) : [other ? h('p', { class: 'muted', text: `Ton app est réglée sur la classe de ${G[state.settings.grade - 1]}. Vérifie que ce code est bien pour toi.` }) : null,
      h('button', { class: 'btn big', text: 'Ajouter à mon accueil', onclick: () => { if (Homework.add(w)) { UI.go('home'); UI.toast('Travail ajouté ✅'); } } })],
    h('button', { class: 'btn alt', text: no ? 'Accueil' : 'Annuler', onclick: () => UI.go('home') }),
    from === 'link' && !UI.installed() ? h('div', { class: 'hwapp' }, h('p', { text: 'TikiMaths est déjà installé ? Ouvre l’app : Réglages, puis « Travail de la classe », et écris ce code.' }), h('strong', { text: w.c })) : null));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};

// ---------- Professeur : classe, leçons, date, code ----------
// Les écrans « leçons » et « date » servent aussi à « J'ai un contrôle » (UI._mk.exam, 8-ui-exam.js)
UI.mkMax = M => (M.exam ? CONFIG.EXAM.LESSONS : CONFIG.HOMEWORK.LESSONS);
UI.screens.hwGrade = function () {
  const h = UI.h, M = UI._mk; if (!M) return UI.go('teacher');
  UI.show(h('div', { class: 'lp' }, UI.hwTop('1. La classe', () => UI.go('teacher')), h('p', { text: 'Pour quelle classe ?' }),
    h('div', { class: 'list' }, CONFIG.GRADE_LABELS.map((label, i) => h('button', { class: 'btn big' + (M.g === i + 1 ? '' : ' alt'), text: label, onclick: () => { if (M.g !== i + 1) { M.g = i + 1; M.ks = M.ks.filter(k => Chapters.minGrade(Daily.lesson(k).L) <= M.g); } UI.go('hwPick'); } })))));
};
// Leçons d'un chapitre qu'on peut donner à cette classe
UI.hwLessons = (id, g) => Chapters.seriesLessons(id).filter(L => Chapters.minGrade(L) <= g && Homework.can(`${id}:${L.id}`));
UI.screens.hwPick = function () {
  const h = UI.h, M = UI._mk; if (!M) return UI.go('teacher');
  const n = M.ks.length, ids = CHAPTER_ORDER.filter(id => UI.hwLessons(id, M.g).length), help = h('p', { text: M.exam ? `Ouvre un chapitre, puis coche les leçons de ton contrôle (${UI.mkMax(M)} au maximum).` : `Classe de ${CONFIG.GRADE_LABELS[M.g - 1]} : ouvre un chapitre, puis coche ses leçons (${CONFIG.HOMEWORK.LESSONS} au maximum).` });
  UI.show(h('div', { class: 'lp' }, UI.hwTop(M.exam ? '1. Mes leçons' : '2. Les leçons', () => UI.go(!M.exam ? 'hwGrade' : Exam.cur() ? 'exam' : 'train')), help,
    h('div', { class: 'list tight two' }, ids.map(id => { const k = M.ks.filter(x => x.startsWith(id + ':')).length; return h('button', { class: 'choice serow' + (k ? ' selected' : ''), text: CHAPTERS[id].title + (k ? ` (${k})` : ''), onclick: () => UI.go('hwLessons', id) }); })),
    n && !M.exam ? h('ul', { class: 'dres' }, M.ks.map(k => h('li', { class: 'ok' }, h('strong', { text: UI.hwLesson(k).title })))) : null,
    h('button', { class: 'btn big', disabled: !n, text: n ? `Suivant (${UI.hwPlural(n)})` : 'Choisis au moins une leçon', onclick: () => UI.go('hwDate') })));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
  if (n) UI.squeeze([help]);   // la consigne s'efface quand des leçons sont déjà cochées et que la place manque
};
UI.screens.hwLessons = function (id) {
  const h = UI.h, M = UI._mk; if (!M) return UI.go('teacher');
  const all = UI.hwLessons(id, M.g), levels = all.length > 10 ? CONFIG.GRADE_LABELS.filter(x => all.some(L => L.level === x)) : [], tab = !levels.length ? null : levels.includes(M.tab[id]) ? M.tab[id] : levels[levels.length - 1];
  const list = all.filter(L => !tab || L.level === tab), key = L => `${id}:${L.id}`, again = () => UI.screens.hwLessons(id);
  UI.show(h('div', { class: 'lp' }, UI.hwTop(CHAPTERS[id].title, () => UI.go('hwPick')),
    levels.length ? h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Classes' }, levels.map(x => h('button', { class: 'choice' + (x === tab ? ' selected' : ''), 'aria-pressed': String(x === tab), text: x, onclick: () => { M.tab[id] = x; again(); } }))) : null,
    h('div', { class: 'list tight' + (list.length > 7 ? ' two' : '') }, list.map(L => { const k = key(L), on = M.ks.includes(k);
      return h('button', { class: 'choice serow' + (on ? ' selected' : ''), 'aria-pressed': String(on), text: (on ? '☑ ' : '☐ ') + L.title, onclick: () => {
        if (on) M.ks = M.ks.filter(x => x !== k); else if (M.ks.length >= UI.mkMax(M)) return UI.toast(`${UI.mkMax(M)} leçons au maximum`); else M.ks.push(k); again(); } }); })),
    h('button', { class: 'btn big', text: `Valider (${M.ks.length} sur ${UI.mkMax(M)})`, onclick: () => UI.go('hwPick') })));
};
UI.screens.hwDate = function () {
  const h = UI.h, M = UI._mk; if (!M || !M.ks.length) return UI.go('teacher');
  const today = Progress.dayKey(Date.now()), min = M.exam ? Daily.addDays(today, 1) : today, max = Daily.addDays(today, M.exam ? CONFIG.EXAM.AHEAD : CONFIG.HOMEWORK.AHEAD), days = Array.from({ length: 7 }, (_, i) => Daily.addDays(today, i + 1)).filter(d => new Date(d + 'T12:00').getDay() !== 0);
  const pick = d => { M.due = d; if (!M.exam) UI.go('hwDone'); else if (Exam.set(M.ks, d)) UI.go('exam'); }, msg = h('p', { class: 'msg ko', role: 'status' }), inp = h('input', { class: 'hwin', type: 'date', min, max, 'aria-label': 'Autre date' });
  UI.show(h('div', { class: 'lp hwt' }, UI.hwTop(M.exam ? '2. La date' : '3. La date', () => UI.go('hwPick')), h('p', { text: M.exam ? 'Le contrôle est :' : 'Le travail est à faire pour :' }),
    h('div', { class: 'list tight two' }, days.map(d => { const t = Homework.date(d); return h('button', { class: 'choice serow' + (M.exam && M.due === d ? ' selected' : ''), text: t[0].toUpperCase() + t.slice(1), onclick: () => pick(d) }); })),
    h('p', { text: 'Ou une autre date :' }), inp,
    h('button', { class: 'btn', text: 'Choisir cette date', onclick: () => { const d = inp.value; if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) msg.textContent = 'Choisis une date.'; else if (d < min || d > max) msg.textContent = M.exam ? `Choisis une date entre demain et le ${Homework.date(max)}.` : `Choisis une date avant le ${Homework.date(max)}.`; else pick(d); } }), msg));
};
UI.hwText = w => `Travail TikiMaths (${CONFIG.GRADE_LABELS[w.g - 1]}), pour le ${Homework.date(w.due)} :\n${w.ks.map(k => { const L = UI.hwLesson(k); return `• ${L.title} (${L.chap})`; }).join('\n')}\n\nLien : ${Homework.link(w)}\n\nApp déjà installée ? Réglages, puis « Travail de la classe ». Code : ${Homework.encode(w)}`;
UI.screens.hwDone = function () {
  const h = UI.h, M = UI._mk; if (!M || !M.ks.length || !M.due) return UI.go('teacher');
  const w = { g: M.g, ks: M.ks, due: M.due }, code = Homework.encode(w), msg = h('p', { class: 'msg', role: 'status' }), say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const copy = async () => { try { await navigator.clipboard.writeText(UI.hwText(w)); say('Message copié : colle-le dans l’ENT.', true); } catch (e) { say('Copie impossible : recopie le code.', false); } };
  const share = async () => { if (navigator.share) { try { await navigator.share({ title: 'Travail TikiMaths', text: UI.hwText(w) }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } copy(); };
  UI.show(h('div', { class: 'lp hwt' }, UI.hwTop('Le code du travail', () => UI.go('hwDate')),
    h('p', { text: `${CONFIG.GRADE_LABELS[w.g - 1]}, pour le ${Homework.date(w.due)} :` }), h('ul', { class: 'dres' }, w.ks.map(k => { const L = UI.hwLesson(k); return h('li', null, h('strong', { text: L.title }), h('small', { text: L.chap })); })),
    h('div', { class: 'bigcode hwbig', 'aria-label': 'Code du travail', text: code }),
    h('button', { class: 'btn big', text: '📤 Partager', onclick: share }), h('button', { class: 'btn', text: '📋 Copier le message', onclick: copy }), msg,
    h('div', { class: 'serall' }, h('button', { class: 'btn alt', text: '🔳 QR code', onclick: () => UI.go('hwQr', w) }), h('button', { class: 'btn alt', text: '👀 Vue élève', onclick: () => { const r = Homework.parse(code); if (r.ok) UI.go('hwAdd', r.w, 'teacher'); } }))));
  if (!UI.fits()) document.querySelector('.lp').className += ' dense';
};

// QR code à projeter : toujours noir sur blanc, même en thème sombre
UI.qrSvg = text => {
  const q = Qr.make(text), m = CONFIG.HOMEWORK.QR_MARGIN, n = q.length + 2 * m;
  return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code du travail" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${q.map((r, y) => r.map((v, x) => (v ? `M${x + m} ${y + m}h1v1h-1z` : '')).join('')).join('')}"/></svg>`;
};
// Image PNG du QR code, pour l'ENT ou un diaporama
UI.qrImage = text => new Promise(ok => {
  const q = Qr.make(text), m = CONFIG.HOMEWORK.QR_MARGIN, z = CONFIG.HOMEWORK.QR_PIXELS, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = (q.length + 2 * m) * z;
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#000'; q.forEach((r, i) => r.forEach((v, j) => { if (v) x.fillRect((j + m) * z, (i + m) * z, z, z); }));
  c.toBlob(ok, 'image/png');
});
UI.screens.hwQr = function (w) {
  const h = UI.h; if (!w) return UI.go('teacher');
  const link = Homework.link(w), msg = h('p', { class: 'msg', role: 'status' }), say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const send = async () => {
    try {
      const img = await UI.qrImage(link), name = `travail-${w.due}.png`, file = typeof File !== 'undefined' ? new File([img], name, { type: 'image/png' }) : null;
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Travail TikiMaths' }); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(img); a.download = name; document.body.appendChild(a); a.click(); a.remove(); say('Image enregistrée dans tes téléchargements.', true);
    } catch (e) { if (!e || e.name !== 'AbortError') say('Envoi de l’image impossible sur cet appareil.', false); }
  };
  UI.show(h('div', { class: 'lp hwt' }, UI.hwTop('QR code du travail', () => (UI._mk && UI._mk.due ? UI.go('hwDone') : UI.go('home'))),
    h('p', { class: 'center', text: `Classe de ${CONFIG.GRADE_LABELS[w.g - 1]}, pour le ${Homework.date(w.due)}` }),
    h('div', { class: 'hwqr', html: UI.qrSvg(link) }),
    h('p', { class: 'center', text: 'Scanne avec l’appareil photo, ou écris ce code dans l’app :' }), h('div', { class: 'bigcode hwbig', text: Homework.encode(w) }),
    h('button', { class: 'btn big', text: '📤 Envoyer l’image', onclick: send }), msg));
};

// ---------- Ouverture par le lien ----------
UI.installed = () => (typeof navigator !== 'undefined' && navigator.standalone === true) || (typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches);
// Lit le lien dans l'adresse ; true = un travail (ou son erreur) est affiché. 1er lancement : l'élève choisit d'abord sa classe, puis retrouve le travail
UI.openLink = function (hash) {
  const text = Homework.fromHash(hash); if (text === null) return false;
  const r = Homework.parse(text);
  if (!state.settings.asked) { UI._link = hash; UI.go('gradePick'); return true; }
  UI._link = null;
  if (!r.ok) UI.go('hwCode', `Lien incomplet ou abîmé. ${r.error}`); else if (Homework.get(r.w.c)) UI.go('homework', r.w.c); else UI.go('hwAdd', r.w, 'link');
  return true;
};
