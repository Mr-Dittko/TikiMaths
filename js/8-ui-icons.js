/* ===== 8 · UI ICÔNES : dessins au trait de l'app (barre d'onglets, accueil, chapitres). Un tracé par icône, dans un carré de 24 ; la couleur est celle du texte ===== */
UI.ICONS = {
  // Écrans
  home: 'M4 11 L12 4 L20 11 V20 H14.5 V14.5 H9.5 V20 H4 Z',
  chapters: 'M12 6 C9.5 4.5 6 4.5 3.5 5.5 V18.5 C6 17.5 9.5 17.5 12 19 C14.5 17.5 18 17.5 20.5 18.5 V5.5 C18 4.5 14.5 4.5 12 6 Z M12 6 V19',
  cahier: 'M6 3.5 H19 V20.5 H6 Z M9.5 3.5 V20.5 M12.5 8 H16 M12.5 12 H16',
  evals: 'M5 3.5 H19 V20.5 H5 Z M8.5 9 L10 10.5 L12.5 7.5 M8.5 15 L10 16.5 L12.5 13.5 M15 9.5 H16 M15 15.5 H16',
  settings: 'M4 7 H13 M17.5 7 H20 M4 17 H6.5 M11 17 H20 M15.2 4.8 A2.2 2.2 0 1 1 15.2 9.2 A2.2 2.2 0 1 1 15.2 4.8 M8.8 14.8 A2.2 2.2 0 1 1 8.8 19.2 A2.2 2.2 0 1 1 8.8 14.8',
  train: 'M12 3.5 A8.5 8.5 0 1 1 12 20.5 A8.5 8.5 0 1 1 12 3.5 M12 8 A4 4 0 1 1 12 16 A4 4 0 1 1 12 8 M12 12 H12.01',
  lexique: 'M4 5 H20 V16 H12 L7.5 20 V16 H4 Z M9.8 9 C10 7 14 7 14 9.2 C14 10.6 12 10.6 12 12 M12 13.9 H12.01',
  progress: 'M4 20 H20 M6.5 16.5 V12 M12 16.5 V8 M17.5 16.5 V4.5',
  brevet: 'M2.5 9.5 L12 5 L21.5 9.5 L12 14 Z M6.5 11.8 V16.5 C9.5 19 14.5 19 17.5 16.5 V11.8 M21.5 9.5 V15',
  lock: 'M6 11 H18 V20 H6 Z M8.5 11 V8 C8.5 3.4 15.5 3.4 15.5 8 V11',
  // Chapitres (mêmes codes que CHAPTERS)
  frac: 'M12 3.5 A8.5 8.5 0 1 1 12 20.5 A8.5 8.5 0 1 1 12 3.5 M12 3.5 V12 L19.4 16.2',
  rel: 'M4 8 H11 M7.5 4.5 V11.5 M13 17 H20 M18 4 L6 20',
  puis: 'M5 20 L12 11 M5 11 L12 20 M15 5 L17 3.5 V10',
  div: 'M4 12 H20 M12 5.5 H12.01 M12 18.5 H12.01',
  lit: 'M5 7 L13 18 M13 7 L5 18 M16 12.5 H21 M18.5 10 V15',
  eq: 'M12 4 V20 M8 20 H16 M5 7 H19 M5 7 L2.5 13 H7.5 Z M19 7 L16.5 13 H21.5 Z',
  fonc: 'M4 3.5 V20 H21 M6 17 C10 17 11 6 19 5',
  pct: 'M18 5 L6 19 M7 4.5 A2.5 2.5 0 1 1 7 9.5 A2.5 2.5 0 1 1 7 4.5 M17 14.5 A2.5 2.5 0 1 1 17 19.5 A2.5 2.5 0 1 1 17 14.5',
  prop: 'M3.5 6 H20.5 V18 H3.5 Z M3.5 12 H20.5 M9 6 V18 M15 6 V18',
  ang: 'M20 19 H4 L16 5 M9.5 19 C9.5 16.5 8.8 15 7.5 14.6',
  algo: 'M4 4 H13 V9 H4 Z M8 9 H19 V14 H8 Z M4 14 H13 V19 H4 Z',
  sym: 'M12 3 V21 M9 7 L3 17 H9 Z M15 7 L21 17 H15 Z',
  pyth: 'M5 4.5 V19.5 H20 Z M5 15.5 H9 V19.5',
  thales: 'M12 3.5 L3.5 20 H20.5 Z M8 11.5 H16',
  trig: 'M4 19 H20 V6 Z M9 19 C9 17.5 8.6 16.4 8 15.8',
  aire: 'M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z M4 7.5 L12 12 L20 7.5 M12 12 V21',
  stat: 'M4 20 H20 M6.5 16.5 V12 M12 16.5 V8 M17.5 16.5 V4.5',
  proba: 'M4.5 4.5 H19.5 V19.5 H4.5 Z M8.5 8.5 H8.51 M15.5 8.5 H15.51 M12 12 H12.01 M8.5 15.5 H8.51 M15.5 15.5 H15.51'
};
UI.icon = id => UI.h('span', { class: 'ico', 'aria-hidden': 'true', html: `<svg viewBox="0 0 24 24"><path d="${UI.ICONS[id]}"/></svg>` });

// Couleur du thème d'un chapitre (ou d'un thème) sur tout l'écran ; sans argument : la couleur de l'app. Jamais dans une leçon : les figures gardent leurs couleurs
UI.themeOf = id => (CHAPTER_THEMES.find(t => t.id === id || t.ids.includes(id)) || {}).id;
UI.tint = id => { const t = id && UI.themeOf(id); document.getElementById('app').className = t ? 'th th-' + t : ''; };
UI.TINTED = ['chapter', 'cours', 'coursStep', 'memo'];   // écrans d'un chapitre à la couleur de son thème (1er argument : le chapitre)
