/* ===== 8 · UI SETTINGS : réglages (classe, thème, taille du texte, sauvegarde, effacer) ===== */
UI.screens.settings = function () {
  const h = UI.h, st = state.settings;
  const seg = (items, current, onPick, label) => h('div', { class: 'seg-row', role: 'group', 'aria-label': label }, items.map(it => h('button', {
    class: 'choice' + (current === it.id ? ' selected' : ''), 'aria-pressed': String(current === it.id), text: (current === it.id ? '✓ ' : '') + it.label,
    onclick: () => { onPick(it.id); Storage.save(); UI.applySettings(); UI.screens.settings(); } })));
  const msg = h('p', { class: 'msg', role: 'status' });
  const code = h('textarea', { class: 'code', rows: 4, 'aria-label': 'Code de sauvegarde', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
  const say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const copy = async () => {
    const c = await Backup.export(); code.value = c;
    try { await navigator.clipboard.writeText(c); say('Code copié ! Garde-le dans tes notes ou envoie-le-toi.', true); }
    catch (e) { code.focus(); code.select(); say('Code affiché : copie-le à la main.', true); }
  };
  const restore = async () => {
    const r = await Backup.parse(code.value);
    if (!r.ok) return say(r.error, false);
    if (!confirm('Remplacer ta progression actuelle par celle de ce code ?')) return;
    state = r.state; Storage.save(); UI.applySettings(); UI.go('home'); UI.toast('Progression restaurée ✅');
  };
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Réglages' }),
      h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('h2', { text: 'Ma classe' }),
    h('p', { class: 'muted', text: 'On te propose les questions de ce niveau et des niveaux d’avant.' }),
    seg(CONFIG.GRADE_LABELS.map((label, i) => ({ id: i + 1, label })), st.grade, v => { st.grade = v; }, 'Niveau de classe'),
    h('h2', { text: 'Mon personnage' }),
    h('button', { class: 'btn alt', text: Hero.chosen() ? 'Changer de personnage' : 'Choisir mon personnage', onclick: () => UI.go('hero') }),
    h('h2', { text: 'Apparence' }),
    h('p', { class: 'muted', text: 'Thème' }), seg(CONFIG.THEMES, st.theme, v => { st.theme = v; }, 'Thème'),
    h('p', { class: 'muted', text: 'Taille du texte' }), seg(CONFIG.TEXT_SIZES, st.textSize, v => { st.textSize = v; }, 'Taille du texte'),
    h('h2', { text: 'Sauvegarde' }),
    h('p', { class: 'muted', text: 'Pas de compte : ta progression reste sur ce téléphone. Pour la garder ou la changer de téléphone, copie ton code.' }),
    h('button', { class: 'btn', text: 'Copier mon code', onclick: copy }),
    code,
    h('button', { class: 'btn alt', text: 'Restaurer depuis ce code', onclick: restore }),
    msg,
    h('h2', { text: 'Enseignant' }),
    h('button', { class: 'btn alt', text: '🔍 Relecture du contenu', onclick: () => UI.go('review') }),
    h('h2', { text: 'Mes données' }),
    h('p', { class: 'muted', text: 'Elles restent sur ton téléphone. Aucun compte, aucun serveur.' }),
    h('button', { class: 'btn alt danger', text: 'Effacer ma progression', onclick: () => {
      if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { Storage.reset(); UI.applySettings(); UI.go('home'); } } }),
    h('p', { class: 'muted small', text: `TikiMaths · build ${CONFIG.BUILD}` }));
};
