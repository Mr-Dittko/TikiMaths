/* ===== 8 · UI SETTINGS : menu de réglages + écrans Affichage, Sauvegarde ===== */
// Réglages : un menu, puis un écran par thème (chaque écran tient sur un téléphone)
const settingsHelpers = redraw => {
  const h = UI.h, st = state.settings;
  const seg = (items, current, onPick, label) => h('div', { class: 'seg-row', role: 'group', 'aria-label': label }, items.map(it => h('button', {
    class: 'choice' + (current === it.id ? ' selected' : ''), 'aria-pressed': String(current === it.id), text: (current === it.id ? '✓ ' : '') + it.label,
    onclick: () => { onPick(it.id); Storage.save(); UI.applySettings(); redraw(); } })));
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
  return { h, st, seg, msg, code, copy, restore };
};
const settingsTop = (title, back) => UI.h('header', { class: 'top' }, UI.h('h1', { text: title }), UI.h('button', { class: 'icon-btn', 'aria-label': back ? 'Retour aux réglages' : 'Retour à l’accueil', text: '✕', onclick: () => UI.go(back ? 'settings' : 'home') }));

UI.screens.settings = function () {
  const h = UI.h, item = (icon, title, sub, go) => h('button', { class: 'card mcard slim', onclick: go },
    h('span', { class: 'card-icon', 'aria-hidden': 'true', text: icon }), h('span', { class: 'mc-name' }, h('strong', { text: title }), h('small', { text: sub })), h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '›' }));
  UI.show(settingsTop('Réglages', false),
    h('div', { class: 'list' },
      item('🎓', 'Ma classe et affichage', `${CONFIG.GRADE_LABELS[state.settings.grade - 1] || ''} · thème · taille du texte`, () => UI.go('settingsLook')),
      item('🦎', 'Mon personnage', Hero.chosen() ? Hero.name(state.hero.id) : 'À choisir', () => UI.go('hero')),
      item('💾', 'Sauvegarde et données', 'Copier, restaurer ou effacer ma progression', () => UI.go('settingsSave')),
      item('🔍', 'Mode relecture : ' + (state.reviewOn ? 'ACTIVÉ' : 'désactivé'), state.reviewOn ? 'Touche pour désactiver' : 'Enseignant : naviguer et valider / noter', () => { state.reviewOn = !state.reviewOn; Storage.save(); UI.screens.settings(); UI.rvPaint(); }),
      state.reviewOn ? item('📋', 'Notes de relecture', `${Review.flags().length} à changer · à copier d’un coup`, () => UI.go('reviewNotes')) : null),
    h('p', { class: 'muted small', text: `TikiMaths · build ${CONFIG.BUILD}` }),
    h('button', { class: 'btn alt', text: '🔄 Forcer la mise à jour', onclick: () => UI.forceUpdate() }));
};

UI.screens.settingsLook = function () {
  const { h, st, seg } = settingsHelpers(() => UI.screens.settingsLook());
  UI.show(settingsTop('Ma classe et affichage', true),
    h('h2', { text: 'Ma classe' }),
    seg(CONFIG.GRADE_LABELS.map((label, i) => ({ id: i + 1, label })), st.grade, v => { st.grade = v; st.asked = true; }, 'Niveau de classe'),
    h('h2', { text: 'Thème' }), seg(CONFIG.THEMES, st.theme, v => { st.theme = v; }, 'Thème'),
    h('h2', { text: 'Taille du texte' }), seg(CONFIG.TEXT_SIZES, st.textSize, v => { st.textSize = v; }, 'Taille du texte'));
};

UI.screens.settingsSave = function () {
  const { h, msg, code, copy, restore } = settingsHelpers(() => UI.screens.settingsSave());
  UI.show(settingsTop('Sauvegarde et données', true),
    h('p', { class: 'muted', text: 'Pas de compte : ta progression reste sur ce téléphone. Pour la garder ou la changer de téléphone, copie ton code.' }),
    h('button', { class: 'btn', text: 'Copier mon code', onclick: copy }),
    code,
    h('button', { class: 'btn alt', text: 'Restaurer depuis ce code', onclick: restore }),
    msg,
    h('button', { class: 'btn alt danger', text: 'Effacer ma progression', onclick: () => {
      if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { Storage.reset(); UI.applySettings(); UI.go('home'); } } }));
};

// Force la dernière version : désinscrit le service worker, vide les caches, recharge (la progression n'est pas touchée : elle est dans localStorage)
UI.forceUpdate = async function () {
  UI.toast('Mise à jour… ⏳');
  try {
    if ('serviceWorker' in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
    if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
  } catch (e) { /* on recharge quand même */ }
  location.reload();
};

// 1er lancement : dans quelle classe es-tu ? (la 6e voit tout le cours ; les autres classes : « Mon niveau » d'abord, puis les « Rappels »)
UI.screens.gradePick = function () {
  const h = UI.h;
  UI.show(h('div', { class: 'lp' }, h('header', { class: 'top' }, h('h1', { text: 'Ta classe' })), UI.tiki('happy', 'big'),
    h('p', { class: 'center', text: 'Dans quelle classe es-tu ?' }),
    h('div', { class: 'list' }, CONFIG.GRADE_LABELS.map((label, i) => h('button', { class: 'btn big', text: label, onclick: () => { state.settings.grade = i + 1; state.settings.asked = true; Storage.save(); if (!state.hero.asked) UI.go('hero'); else UI.go('home'); } }))),
    h('p', { class: 'muted small center', text: 'Tu pourras changer plus tard dans ⚙️ Réglages. Le cours est le même pour tous : la classe sert à ranger les leçons.' })));
};
