/* ===== 8 · UI JEUX : coloriage magique (une case à la fois : je calcule, je choisis la couleur, le dessin apparaît) ===== */
UI.screens.manipColorGrid = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx], G = Games.colorGrid(), N = G.cells.length;
  let k = 0, errors = 0, tries = 0, msg = '', shake = false; UI._colorGame = G;
  const cell = (c, i) => {
    const col = G.colors[c.color], done = i < k, cur = i === k;
    const el = h('span', { class: 'ccell' + (cur ? ' cur' : '') + (cur && shake ? ' shake' : '') + (done ? ' done' : ''), 'aria-hidden': 'true', text: done ? col.sym : cur ? '?' : '' });
    if (done) Object.assign(el.style, { background: col.bg, color: col.fg, borderColor: col.bg });
    return el;
  };
  const draw = () => {
    const finished = k >= N, c = G.cells[Math.min(k, N - 1)];
    const answers = G.colors.map((col, ci) => {
      const b = h('button', { class: 'cans', 'aria-label': `${col.name}, ${G.values[ci]}`, text: `${col.sym} ${G.values[ci]}`, onclick: () => pick(ci) });
      Object.assign(b.style, { background: col.bg, color: col.fg, borderColor: col.bg });
      return b;
    });
    UI.refresh(h('div', { class: 'lp' },
      h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) })),
      h('p', { class: 'count', text: finished ? `${G.icon} ${G.name}` : `Case ${k + 1} / ${N} · calcule, puis choisis` }),
      h('div', { class: 'colgrid', role: 'img', 'aria-label': `${k} cases coloriées sur ${N}`, style: { gridTemplateColumns: `repeat(${G.n}, 1fr)` } }, G.cells.map(cell)),
      finished ? [h('p', { class: 'msg ok', role: 'status', text: errors ? `Dessin terminé avec ${errors} erreur${errors > 1 ? 's' : ''}. Bravo !` : 'Dessin terminé, sans faute !' }),
        h('button', { class: 'btn big', text: 'Terminer', onclick: () => { Chapters.markManip(id, idx); UI.show(UI.doneBlock(errors ? 'Bien joué !' : 'Sans faute !', () => UI.go('manip', id))); } })]
        : [h('p', { class: 'prompt ccalc', text: `Calcule : ${c.prompt}` }), h('div', { class: 'cansrow', role: 'group', 'aria-label': 'Choisis le résultat' }, answers),
          h('p', { class: 'msg ko', role: 'status', text: msg })]));
    shake = false;
  };
  function pick(ci) {
    const c = G.cells[k];
    if (ci === c.color) { k++; tries = 0; msg = ''; return draw(); }
    errors++; tries++; shake = true;
    msg = tries >= 2 ? `Pas ${G.values[ci]}. ${c.explain} 💡 ${c.tip}` : 'Pas tout à fait. Pense à la barre : 1 % = 1 part sur 100. Essaie encore !';
    draw();
  }
  draw();
};

// Choix du mode : tableau à puzzle (principal) ou grille 5 × 5 (facile)
UI.screens.manipColor = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx], got = Games.PICTURES.filter(p => state.collection.got[p.id]).length;
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Retour', text: '✕', onclick: () => UI.go('manip', id) })),
    UI.tiki('think', 'big'),
    h('p', { class: 'center', text: 'Chaque bon calcul débloque une pièce du tableau. Tableau terminé = image pour ta collection (' + got + '/' + Games.PICTURES.length + ').' }),
    h('button', { class: 'btn big', text: '🧩 Tableau à puzzle', onclick: () => UI.go('manipPuzzle', id, idx) }),
    h('button', { class: 'btn big alt', text: '🎨 Version facile (grille 5 × 5)', onclick: () => UI.go('manipColorGrid', id, idx) })));
};

// Tableau à puzzle : pièces irrégulières à débloquer par de bons calculs
UI.screens.manipPuzzle = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx], P = Games.puzzle(), N = P.pieces.length, pic = P.picture;
  let k = 0, errors = 0, tries = 0, msg = '', tip = false; UI._puzzle = P;
  const pts = pc => pc.poly.map(p => (p[0] * 100).toFixed(1) + ',' + (p[1] * 100).toFixed(1)).join(' ');
  const svg = () => {
    const covers = P.pieces.map((pc, i) => i < k ? '' : `<polygon points="${pts(pc)}" fill="${i === k ? '#ffe28a' : '#2bb3c0'}" stroke="${i === k ? '#b8860b' : '#ffffff'}" stroke-width="${i === k ? 1.2 : 0.6}"/><text x="${(pc.seed[0] * 100).toFixed(1)}" y="${(pc.seed[1] * 100 + 2.5).toFixed(1)}" font-size="7" text-anchor="middle" font-weight="700" fill="${i === k ? '#3b2b00' : '#052e33'}">${i + 1}</text>`).join('');
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${pic.alt}. ${k} pièces débloquées sur ${N}"><image href="${pic.src}" width="100" height="100"/>${covers}<rect width="100" height="100" fill="none" stroke="#0a5878" stroke-width="1"/></svg>`;
  };
  const draw = () => {
    const done = k >= N, pc = P.pieces[Math.min(k, N - 1)];
    UI.refresh(h('div', { class: 'lp' },
      h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manipColor', id, idx) })),
      h('p', { class: 'count', text: done ? pic.title : `Pièce ${k + 1} / ${N} · calcule, puis choisis` }),
      h('div', { class: 'puzzle', html: svg() }),
      done ? [h('p', { class: 'msg ok', role: 'status', text: errors ? `Image débloquée avec ${errors} erreur${errors > 1 ? 's' : ''}. Bravo !` : 'Image débloquée, sans faute !' }),
        h('button', { class: 'btn big', text: 'Terminer', onclick: finish })]
        : [h('p', { class: 'prompt ccalc', text: `Calcule : ${pc.prompt}` }),
          h('div', { class: 'pans', role: 'group', 'aria-label': 'Choisis le résultat' }, pc.choices.map((c, i) => h('button', { class: 'cans pa', text: c, onclick: () => pick(i) }))),
          h('p', { class: 'msg ko', role: 'status', text: tip ? '💡 ' + pc.tip : msg }),
          tip ? null : h('button', { class: 'btn small alt', text: '💡 Astuce', onclick: () => { tip = true; draw(); } })]));
  };
  function pick(i) {
    const pc = P.pieces[k];
    if (i === pc.answerIndex) { k++; tries = 0; msg = ''; tip = false; return draw(); }
    errors++; tries++; tip = false;
    msg = tries >= 2 ? `Pas ${pc.choices[i]}. ${pc.explain} 💡 ${pc.tip}` : 'Pas tout à fait. Essaie encore, ou demande une astuce !';
    draw();
  }
  function finish() {
    Chapters.markManip(id, idx);
    const fresh = !state.collection.got[pic.id]; state.collection.got[pic.id] = state.collection.got[pic.id] || Date.now(); Storage.save();
    UI.show(UI.doneBlock(fresh ? 'Image ajoutée à ta collection !' : 'Bien joué !', () => UI.go(fresh ? 'collection' : 'manip', id)));
  }
  draw();
};

// Ma collection : galerie des images débloquées (les autres : silhouette grise)
UI.screens.collection = function (pg) {
  const h = UI.h, all = Games.PICTURES, size = CONFIG.COLLECTION_PAGE, pages = Math.ceil(all.length / size), p = Math.min(Math.max(pg || 0, 0), pages - 1);
  const got = all.filter(x => state.collection.got[x.id]).length;
  const tiles = all.slice(p * size, p * size + size).map(x => {
    const own = !!state.collection.got[x.id];
    return h('button', { class: 'ctile' + (own ? '' : ' locked'), 'aria-label': own ? x.title : 'Image à débloquer', onclick: () => own ? UI.go('collectionItem', x.id) : UI.toast('À débloquer avec le coloriage magique (tableau à puzzle)') },
      h('img', { src: x.src, alt: own ? x.alt : '' }), h('small', { text: own ? x.title : '???' }));
  });
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: '🖼️ Ma collection' }), h('button', { class: 'icon-btn', 'aria-label': 'Accueil', text: '✕', onclick: () => UI.go('home') })),
    h('p', { class: 'count', text: `${got} / ${all.length} images` }),
    h('div', { class: 'cgal' }, tiles),
    pages > 1 ? h('div', { class: 'seg-row' }, h('button', { class: 'seg', text: '‹', 'aria-label': 'Page précédente', onclick: () => UI.go('collection', p - 1) }), h('span', { class: 'count', text: `${p + 1}/${pages}` }), h('button', { class: 'seg', text: '›', 'aria-label': 'Page suivante', onclick: () => UI.go('collection', p + 1) })) : null));
};
UI.screens.collectionItem = function (pid) {
  const h = UI.h, x = Games.PICTURES.find(q => q.id === pid) || Games.PICTURES[0];
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: x.title }), h('button', { class: 'icon-btn', 'aria-label': 'Retour', text: '✕', onclick: () => UI.go('collection') })),
    h('div', { class: 'puzzle' }, h('img', { src: x.src, alt: x.alt }))));
};

// Le voyageur s'est trompé : trouve l'étape fausse, puis la bonne valeur (soldes de Noël)
UI.screens.manipVoyageur = function (id, idx) {
  UI.rv && UI.rv(`chap.manip.${idx + 1}`, `Manipulation : ${CHAPTERS[id].manip[idx].title}`);
  const h = UI.h, m = CHAPTERS[id].manip[idx], R = Games.voyageurSet(), N = R.length;
  let k = 0, errors = 0, phase = 0, tries = 0, msg = '', picked = -1, ok = false; UI._voy = R;
  const draw = () => {
    const q = R[k], cntEl = h('p', { class: 'count', text: `Calcul ${k + 1} / ${N}` }), storyEl = h('p', { class: 'vstory', html: q.story }), steps = q.steps.map((t, i) => {
      const found = phase > 0 && i === q.wrong;
      return h('button', { class: 'vstep' + (found ? ' bad' : ''), disabled: phase > 0, 'aria-label': `Étape ${i + 1} : ${t}`, onclick: () => tapStep(i) }, h('b', { text: String(i + 1) }), h('span', { html: t }));
    });
    UI.refresh(h('div', { class: 'lp' },
      h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) })),
      cntEl,
      storyEl,
      h('div', { class: 'vsteps', role: 'group', 'aria-label': 'Étapes du calcul' }, phase === 0 ? steps : steps.filter((_, i) => i === q.wrong)),
      phase === 0 ? [h('p', { class: 'prompt', text: 'Touche l’étape où Mako s’est trompé.' }), h('p', { class: 'msg ko', role: 'status', text: msg })]
        : phase === 1 ? [h('p', { class: 'prompt', text: q.fixPrompt }),
          h('div', { class: 'pans one', role: 'group' }, q.choices.map((c, i) => h('button', { class: 'cans pa' + (picked === i ? (ok ? ' good' : ' bad') : ''), text: c, onclick: () => fix(i) }))),
          h('p', { class: 'msg ko', role: 'status', text: msg })]
        : [h('p', { class: 'msg ok', role: 'status', html: '✅ ' + q.why }), h('p', { class: 'muted', html: '💡 ' + q.tip }),
          h('button', { class: 'btn big', text: k + 1 < N ? 'Calcul suivant ➜' : 'Terminer', onclick: next })]));
    if (phase > 0) UI.squeeze([storyEl, cntEl]);   // les phases de correction sont plus longues : l'histoire se replie si besoin
  };
  function tapStep(i) {
    const q = R[k];
    if (i === q.wrong) { phase = 1; tries = 0; msg = ''; return draw(); }
    errors++; tries++;
    msg = tries >= 2 ? `Pas l’étape ${i + 1}. Indice : ${q.hint}` : i < q.wrong ? 'Cette étape-là est juste. Cherche plus loin.' : 'Cette étape découle de la précédente. Cherche l’erreur plus tôt.';
    draw();
  }
  function fix(i) {
    const q = R[k]; picked = i;
    if (i === q.answerIndex) { ok = true; phase = 2; msg = ''; return draw(); }
    errors++; ok = false; msg = 'Ce n’est pas ça. Refais le calcul calmement, ou regarde l’indice : ' + q.hint; draw(); picked = -1;
  }
  function next() {
    if (k + 1 < N) { k++; phase = 0; tries = 0; msg = ''; picked = -1; ok = false; return draw(); }
    Chapters.markManip(id, idx);
    UI.show(UI.doneBlock(errors ? 'Bien joué, détective !' : 'Aucune erreur ne t’échappe !', () => UI.go('manip', id)));
  }
  draw();
};
