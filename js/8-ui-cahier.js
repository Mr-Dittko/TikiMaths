/* ===== 8 · UI CAHIER : les cahiers rangés par thème, le sommaire d'un cahier (une page par classe), les bilans sur pages lignées ===== */
const cahierName = t => { const s = t.replace(/^Bilan : /, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
const cahierColor = id => CONFIG.CAHIER_COLORS[CHAPTER_ORDER.indexOf(id) % CONFIG.CAHIER_COLORS.length];

// Couverture d'un cahier : étiquette, symbole, bilans écrits
UI.cahierCover = function (id) {
  const h = UI.h, L = Chapters.cahiers(id);
  return [h('span', { class: 'cb-lb', text: CHAPTERS[id].title }), h('span', { class: 'cb-ic', 'aria-hidden': 'true', text: CHAPTERS[id].icon }), h('span', { class: 'cb-n', text: `${L.filter(x => x.done).length} / ${L.length} écrits` })];
};

UI.screens.cahier = function (theme) {
  const h = UI.h, T = CHAPTER_THEMES.find(t => t.id === theme) || CHAPTER_THEMES.find(t => t.ids.includes(state.lastChapter)) || CHAPTER_THEMES[0];
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: '📓 Mes cahiers' }), UI.gear()),
    h('div', { class: 'seg-row themes', role: 'group', 'aria-label': 'Thèmes' }, CHAPTER_THEMES.map(t => h('button', { class: 'choice' + (t === T ? ' selected' : ''), 'aria-pressed': String(t === T), text: t.label, onclick: () => UI.screens.cahier(t.id) }))),
    h('div', { class: 'shelf' }, T.ids.map(id => h('button', { class: 'cbook', style: { background: cahierColor(id) }, onclick: () => { Chapters.open(id); UI.go('cahierBook', id, null, true); } }, UI.cahierCover(id))))));
  UI.tighten();
};

// Répartit des éléments en pages qui tiennent dans la fenêtre ; draw(liste) affiche une page
UI.cahierSplit = function (items, draw) {
  const out = []; let rest = items.slice();
  while (rest.length) {
    let k = rest.length; draw(rest);
    while (k > 1 && !UI.fits()) draw(rest.slice(0, --k));
    out.push(rest.slice(0, k)); rest = rest.slice(k);
  }
  return out;
};

// Sommaire : une page par classe, ouverte à celle de l'élève (ou à celle du bilan `lid` qu'on vient de quitter). anim : la couverture s'ouvre
UI.screens.cahierBook = function (id, lid, anim) {
  const h = UI.h, list = Chapters.cahiers(id), G = CONFIG.GRADE_LABELS, mine = state.settings.grade - 1;
  let pages = [{ level: '', items: [] }], at = 0;
  const draw = (p, n) => {
    const go = (d, text, label) => h('button', { class: 'btn alt', disabled: !pages[at + d], 'aria-label': label, text, onclick: () => { at += d; draw(pages[at]); } });
    UI.refresh(h('div', { class: 'lp cbk' },
      h('header', { class: 'top' }, h('h1', { text: `📓 ${CHAPTERS[id].title}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux cahiers', text: '✕', onclick: () => UI.go('cahier') })),
      h('div', { class: 'cpage' }, h('p', { class: 'ctitle', text: `Sommaire · ${p.level}` }),
        p.items.map(x => h('button', { class: 'crow', 'aria-label': `${cahierName(x.title)}, ${x.done ? 'écrit' : 'à écrire'}`, onclick: () => UI.go('cahierPage', id, x.lid) },
          h('span', { class: 'cnum', 'aria-hidden': 'true', text: String(x.num) }), h('span', { class: 'cname', text: cahierName(x.title) }), h('span', { class: x.done ? 'cok' : 'cgo', 'aria-hidden': 'true', text: x.done ? '✓' : '›' })))),
      h('div', { class: 'cnav' }, go(-1, '‹', 'Page précédente'), h('button', { class: 'btn alt mid', text: 'Mes cahiers', onclick: () => UI.go('cahier') }), go(1, '›', 'Page suivante'))));
  };
  const all = G.map(level => ({ level, items: list.filter(x => x.level === level) })).filter(g => g.items.length)
    .flatMap(g => UI.cahierSplit(g.items, items => draw({ level: g.level, items })).map(items => ({ level: g.level, items })));
  pages = all;
  const near = lid ? pages.findIndex(p => p.items.some(x => x.lid === lid)) : pages.findIndex(p => p.level === G[mine]);
  // classe absente du chapitre : la plus proche en dessous, sinon la première
  at = near >= 0 ? near : Math.max(0, pages.reduce((b, p, i) => (G.indexOf(p.level) < mine && (b < 0 || p.level !== pages[b].level) ? i : b), -1));
  UI.show(); draw(pages[at]);
  const t = document.querySelector('#app h1'); if (t && t.focus) { t.setAttribute('tabindex', '-1'); t.focus(); }
  const page = anim && document.querySelector('.cpage');
  if (page && page.append) page.append(h('div', { class: 'cbook cbopen', 'aria-hidden': 'true', style: { background: cahierColor(id) } }, UI.cahierCover(id)));
};

// Un bilan sur sa page lignée (plusieurs pages si le texte est grand). `end` : arriver sur la dernière
UI.screens.cahierPage = function (id, lid, end) {
  const h = UI.h, list = Chapters.cahiers(id), i = list.findIndex(x => x.lid === lid), x = list[i], pg = CHAPTERS[id].course.find(l => l.id === lid).pages[x.page];
  let pages = [[]], at = 0;
  const bold = l => l.replace(/\[\[([^\]]+)\]\]/g, '<strong>$1</strong>');
  const items = pg.lines.map((l, n) => ({ cls: n ? 'cline' : 'cline ctitle', html: n ? bold(l) : bold(l).replace(/^<strong>Titre\s*:\s*<\/strong>\s*/, '') })).concat(pg.fig ? [{ fig: pg.fig }] : []);
  const draw = its => {
    const prev = at > 0 ? () => { at--; draw(pages[at]); } : i > 0 ? () => UI.go('cahierPage', id, list[i - 1].lid, true) : null;
    const next = at < pages.length - 1 ? () => { at++; draw(pages[at]); } : list[i + 1] ? () => UI.go('cahierPage', id, list[i + 1].lid) : null;
    UI.refresh(h('div', { class: 'lp cbk' + (dense ? ' dense' : '') },
      h('header', { class: 'top' }, h('h1', { text: `📓 ${CHAPTERS[id].title}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au sommaire', text: '✕', onclick: () => UI.go('cahierBook', id, lid) })),
      h('div', { class: 'cpage bil' }, its.map(it => (it.fig ? h('div', { class: 'cfig' }, UI.figure(it.fig)) : h('p', { class: it.cls, html: it.html })))),
      h('button', { class: 'btn' + (x.done ? ' alt' : ''), disabled: x.done, text: x.done ? '✅ Déjà écrit' : '✅ C’est écrit', onclick: () => { Chapters.markCahier(id, lid); x.done = true; UI.toast('Bien joué ✍️'); draw(pages[at]); } }),
      h('div', { class: 'cnav' }, h('button', { class: 'btn alt', disabled: !prev, 'aria-label': 'Page précédente', text: '‹', onclick: prev }), h('button', { class: 'btn alt mid', text: 'Sommaire', onclick: () => UI.go('cahierBook', id, lid) }), h('button', { class: 'btn alt', disabled: !next, 'aria-label': 'Page suivante', text: '›', onclick: next }))));
    // Chaque ligne du bilan occupe un nombre entier de lignes de cahier, même avec une fraction
    const box = document.querySelector('.cpage'), one = box && box.getBoundingClientRect && typeof getComputedStyle === 'function' ? parseFloat(getComputedStyle(box).lineHeight) : 0;
    if (one) box.querySelectorAll('.cline').forEach(p => { p.style.minHeight = `${Math.ceil((p.getBoundingClientRect().height - 1) / one) * one}px`; });
  };
  let dense = false;
  UI.show(); draw(items);
  if (!UI.fits()) { dense = true; draw(items); }
  pages = UI.cahierSplit(items, draw);
  at = end ? pages.length - 1 : 0; draw(pages[at]);
  const t = document.querySelector('#app h1'); if (t && t.focus) { t.setAttribute('tabindex', '-1'); t.focus(); }
};

// ---------- Fiches mémo : tous les résumés au même endroit (Réviser). Seules les leçons terminées y figurent ----------
UI.screens.memos = function (theme) {
  const h = UI.h, T = CHAPTER_THEMES.find(t => t.id === theme) || CHAPTER_THEMES.find(t => t.ids.includes(state.lastChapter)) || CHAPTER_THEMES[0];
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: '📋 Fiches mémo' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour à Réviser', text: '✕', onclick: () => UI.go('train') })),
    h('div', { class: 'seg-row themes', role: 'group', 'aria-label': 'Thèmes' }, CHAPTER_THEMES.map(t => h('button', { class: 'choice' + (t === T ? ' selected' : ''), 'aria-pressed': String(t === T), text: t.label, onclick: () => UI.screens.memos(t.id) }))),
    h('div', { class: 'chtiles' }, T.ids.map(id => { const m = Chapters.memo(id), c = CHAPTERS[id];
      return h('button', { class: 'card chtile', 'aria-label': `${c.title}, ${m.done} résumés sur ${m.total}`, onclick: () => UI.go('memo', id) }, h('span', { class: 'card-icon', 'aria-hidden': 'true', text: c.icon }), h('strong', { text: c.title }), h('small', { text: m.done ? `${m.done} sur ${m.total} résumés` : 'À débloquer' })); }))));
  if (!UI.fits()) document.querySelectorAll('#app .chtiles').forEach(e => { e.className += ' tight'; });
};

UI.screens.memo = function (id) {
  const h = UI.h, c = CHAPTERS[id], M = Chapters.memo(id), theme = CHAPTER_THEMES.find(t => t.ids.includes(id)).id;
  const top = () => h('header', { class: 'top' }, h('h1', { text: `📋 ${c.title}` }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux fiches mémo', text: '✕', onclick: () => UI.go('memos', theme) }));
  const course = () => h('button', { class: 'btn alt', text: '📖 Ouvrir le cours', onclick: () => { Chapters.open(id); UI.go('cours', id); } });
  if (!M.pages.length) return UI.show(h('div', { class: 'lp' }, top(), h('div', { class: 'tiki-say' }, UI.tiki('point'), h('p', { text: 'Termine une leçon : son résumé s’ajoutera ici.' })), course()));
  const p = h('p'), title = h('h2'), prev = h('button', { class: 'btn alt', text: '← Avant' }), next = h('button', { class: 'btn', text: 'Suite ➜' }), pager = h('div', { class: 'row' }, prev, next);
  UI.show(h('div', { class: 'lp' }, top(), h('div', { class: 'recap memo' }, title, p), M.done < M.total ? h('p', { class: 'muted small', text: `${M.done} résumés sur ${M.total} : la suite s’ajoute avec les leçons.` }) : null, pager, course()));
  const S = M.pages.flatMap(g => { title.textContent = g.title; return UI.splitLines({ lines: g.html.split(/(?<=<br\s*\/?>)|(?=<table)|(?<=<\/table>)/i), p, barEl: null }).map(ls => ({ title: g.title, ls })); });
  let at = 0;
  const draw = () => { title.textContent = S[at].title; p.innerHTML = UI.joinLines(S[at].ls); prev.disabled = !at; next.disabled = at === S.length - 1; prev.hidden = next.hidden = S.length < 2; };
  prev.onclick = () => { at--; draw(); }; next.onclick = () => { at++; draw(); }; draw();
};
