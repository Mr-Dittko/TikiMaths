/* ===== 8 · UI JEUX : coloriage magique (une case à la fois : je calcule, je choisis la couleur, le dessin apparaît) ===== */
UI.screens.manipColor = function (id, idx) {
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
    msg = tries >= 2 ? `Pas ${G.values[ci]}. ${c.explain}` : 'Pas tout à fait. Pense à la barre : 1 % = 1 part sur 100. Essaie encore !';
    draw();
  }
  draw();
};
