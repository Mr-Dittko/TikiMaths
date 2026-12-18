/* ===== 8 · UI SETTINGS : réglages ===== */
UI.screens.settings = function () {
  const h = UI.h;
  const grades = CONFIG.GRADE_LABELS.map((label, i) => h('button', {
    class: 'choice' + (state.settings.grade === i + 1 ? ' selected' : ''), 'aria-pressed': String(state.settings.grade === i + 1),
    text: (state.settings.grade === i + 1 ? '✓ ' : '') + label,
    onclick: () => { state.settings.grade = i + 1; Storage.save(); UI.screens.settings(); } }));
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Réglages' }),
      h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    h('h2', { text: 'Ma classe' }),
    h('p', { class: 'muted', text: 'On te propose les questions de ce niveau et des niveaux d’avant.' }),
    h('div', { class: 'choices' }, grades),
    h('h2', { text: 'Mes données' }),
    h('p', { class: 'muted', text: 'Elles restent sur ton téléphone. Aucun compte, aucun serveur.' }),
    h('button', { class: 'btn alt danger', text: 'Effacer ma progression', onclick: () => {
      if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { Storage.reset(); UI.go('home'); } } }));
};
