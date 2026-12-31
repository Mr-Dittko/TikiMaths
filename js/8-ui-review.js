/* ===== 8 · UI RELECTURE (enseignant) : mode relecture = barre ✅ Valider / 🔧 À changer en bas de n'importe quel écran ; notes à copier en un lot ===== */
// Cible de relecture de l'écran courant : par défaut l'écran lui-même ; les écrans de contenu la précisent avec UI.rv(id, titre, extrait)
UI.rvReset = function (name, args) {
  const key = [name, ...args.filter(a => typeof a === 'string' || typeof a === 'number')].join('.');
  Review.target = { id: 'ecran.' + key, title: 'Écran « ' + name + ' »' + (args.length && typeof args[0] === 'string' ? ' (' + args[0] + ')' : ''), snap: null };
};
UI.rv = function (id, title, snap) {
  const fixed = state.reviewOn && Review.items().find(x => x.id === id);
  Review.target = fixed ? { id: fixed.id, title: fixed.title, text: fixed.text } : { id, title, snap: snap || null };
  if (this.rvPaint) this.rvPaint();
};
UI.rvSnap = function (t) {
  if (t.text !== undefined) return Review.plain(t.text);
  if (t.snap) return t.snap;
  const app = typeof document !== 'undefined' && document.getElementById('app');
  return app ? String(app.textContent || '').replace(/\s+/g, ' ').trim() : '';
};
UI.rvPaint = function () {
  if (typeof document === 'undefined' || !document.body) return;
  if (!this._rvBar) { this._rvBar = UI.h('div', { class: 'rvbar', role: 'region', 'aria-label': 'Relecture' }); document.body.append(this._rvBar); }
  const on = state.reviewOn && !!Review.target;
  this._rvBar.hidden = !on;
  if (document.body.classList && document.body.classList.toggle) document.body.classList.toggle('rv-on', on);
  if (!on) return;
  const h = UI.h, t = Review.target, rec = Review.get(t), n = Review.flags().length;
  const st = !rec ? 'pas encore relu' : rec.s === 'ok' ? '✅ validé' : rec.s === 'fix' ? '🔧 corrigé, à re-valider' : '🔧 à changer' + (rec.c ? ' : ' + rec.c : '');
  this._rvBar.replaceChildren(
    h('p', { class: 'rv-st', text: `${t.title} · ${st}` }),
    h('div', { class: 'rv-btns' },
      h('button', { class: 'btn rv-ok', text: '✅ Valider', onclick: () => { Review.set(t, 'ok', '', ''); UI.toast('Validé ✅'); UI.rvPaint(); } }),
      h('button', { class: 'btn rv-ko', text: '🔧 À changer', onclick: () => UI.rvPanel() }),
      h('button', { class: 'btn alt rv-notes', 'aria-label': `Notes de relecture (${n})`, text: '📋 ' + n, onclick: () => UI.go('reviewNotes') })));
};
// Feuille de saisie : motifs rapides + commentaire libre
UI.rvPanel = function () {
  const h = UI.h, t = Review.target, rec = Review.get(t), tags = new Set();
  const close = () => { if (panel.parentNode) panel.remove(); };
  const ta = h('textarea', { class: 'code', rows: 3, 'aria-label': 'Ce qu’il faut changer', maxlength: String(CONFIG.REVIEW_COMMENT_MAX), placeholder: 'Commentaire personnalisé (facultatif si un motif est choisi)' });
  if (rec && rec.s === 'flag') ta.value = rec.c;
  const tagRow = h('div', { class: 'rv-tags', role: 'group', 'aria-label': 'Motifs rapides' }, CONFIG.REVIEW_TAGS.map(x => {
    const b = h('button', { class: 'rv-tag', 'aria-pressed': 'false', text: x, onclick: () => { const on = !tags.has(x); on ? tags.add(x) : tags.delete(x); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on); } });
    return b;
  }));
  const save = () => {
    const c = [...tags].join(' · ') + (tags.size && ta.value.trim() ? ' — ' : '') + ta.value.trim();
    Review.set(t, 'flag', c, UI.rvSnap(t)); close(); UI.toast('Noté 🔧'); UI.rvPaint();
  };
  const panel = h('div', { class: 'rvpanel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'À changer' },
    h('div', { class: 'rvsheet' }, h('p', { class: 'muted', text: t.title }), tagRow, ta,
      h('div', { class: 'rv-btns' }, h('button', { class: 'btn alt', text: 'Annuler', onclick: close }), h('button', { class: 'btn big', text: 'Enregistrer', onclick: save }))));
  document.body.append(panel);
};

// Notes de relecture : tout ce qui est « à changer », à copier d'un seul coup
UI.screens.reviewNotes = function () {
  const h = UI.h, flags = Review.flags(), okN = Object.values(state.review).filter(r => r.s === 'ok').length, fixN = Object.values(state.review).filter(r => r.s === 'fix').length;
  const msg = h('p', { class: 'msg', role: 'status' }), box = h('textarea', { class: 'code', rows: 6, 'aria-label': 'Notes à copier', spellcheck: 'false', readonly: 'readonly' });
  box.hidden = true;
  const say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const copy = async () => {
    const t = Review.exportText(); if (!t) return say('Aucune note pour le moment.', false);
    box.value = t; box.hidden = false;
    try { await navigator.clipboard.writeText(t); say(`${flags.length} note${flags.length > 1 ? 's' : ''} copiée${flags.length > 1 ? 's' : ''} ! Colle-les dans la conversation avec Claude.`, true); }
    catch (e) { box.focus(); box.select(); say('Texte affiché : copie-le à la main.', true); }
  };
  UI.show(h('div', { class: 'lp' },
    h('header', { class: 'top' }, h('h1', { text: 'Notes de relecture' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux réglages', text: '✕', onclick: () => UI.go('settings') })),
    h('p', { class: 'count', text: `🔧 ${flags.length} à changer · ✅ ${okN} validés · à re-valider ${fixN}` }),
    h('button', { class: 'btn big', disabled: !flags.length, text: `📋 Copier tout (${flags.length})`, onclick: copy }), box, msg,
    flags.length ? h('div', { class: 'list rv-list' }, flags.map(r => h('div', { class: 'card rv-note' },
      h('strong', { text: r.n || r.id }), h('small', { class: 'muted', text: r.id }), h('span', { text: r.c || '(pas de commentaire)' }),
      h('button', { class: 'btn alt small', text: 'Supprimer', onclick: () => { Review.remove(r.id); UI.screens.reviewNotes(); } })))) : h('p', { class: 'muted', text: state.reviewOn ? 'Rien à changer pour l’instant.' : 'Active le mode relecture dans les réglages, puis navigue normalement.' }),
    flags.length ? h('button', { class: 'btn alt', text: 'Marquer comme traitées', onclick: () => { if (confirm('Marquer toutes les notes comme corrigées ? Elles passeront en « à re-valider ».')) { Review.clearFlags(); UI.screens.reviewNotes(); } } }) : null));
};
