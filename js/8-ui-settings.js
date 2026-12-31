/* ===== 8 · UI SETTINGS : menu de réglages + écrans Affichage, Sauvegarde ===== */
// Réglages : un menu, puis un écran par thème (chaque écran tient sur un téléphone)
const settingsHelpers = redraw => {
  const h = UI.h, st = state.settings;
  const seg = (items, current, onPick, label) => h('div', { class: 'seg-row', role: 'group', 'aria-label': label }, items.map(it => h('button', {
    class: 'choice' + (current === it.id ? ' selected' : ''), 'aria-pressed': String(current === it.id), text: (current === it.id ? '✓ ' : '') + it.label,
    onclick: () => { onPick(it.id); Storage.save(); UI.applySettings(); redraw(); } })));
  const msg = h('p', { class: 'msg', role: 'status' });
  const code = h('textarea', { class: 'code', rows: 3, 'aria-label': 'Code de reprise', placeholder: 'Écris ou colle ton code ici', spellcheck: 'false', autocapitalize: 'characters', autocomplete: 'off' });
  const say = (t, ok) => { msg.className = 'msg ' + (ok ? 'ok' : 'ko'); msg.textContent = t; };
  const short = () => Recovery.encode(state);
  const copy = async () => {
    try { await navigator.clipboard.writeText(short()); say('Code copié ! Colle-le dans tes notes ou un message.', true); }
    catch (e) { say('Copie impossible : recopie le code à la main.', false); }
  };
  // Feuille de partage du téléphone : AirDrop (iPhone), Partage rapide / Samsung / Bluetooth (Android), Messages, mail…
  const share = async () => {
    const text = `Mon code TikiMaths : ${short()}`;
    if (navigator.share) { try { await navigator.share({ title: 'Mon code TikiMaths', text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copy();
  };
  const fileName = () => `tikimaths-${Progress.dayKey(Date.now())}.tikimaths`;
  const shareFile = async () => {
    const full = await Backup.export(), file = typeof File !== 'undefined' ? new File([full], fileName(), { type: 'text/plain' }) : null;
    try { if (file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Ma sauvegarde TikiMaths' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([full], { type: 'text/plain' })); a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); say('Fichier enregistré dans tes téléchargements.', true); }
    catch (e) { say('Envoi du fichier impossible sur ce téléphone.', false); }
  };
  const apply = async text => {
    const r = Recovery.isShort(text) ? Recovery.parse(text, { theme: state.settings.theme, textSize: state.settings.textSize }) : await Backup.parse(text);
    if (!r.ok) return say(r.error, false);
    if (!confirm('Remplacer ta progression actuelle par celle de ce code ?')) return;
    state = r.state; Storage.save(); UI.applySettings(); UI.go('home'); UI.toast('Progression restaurée ✅');
  };
  const restore = () => apply(code.value);
  const paste = async () => {
    try { code.value = (await navigator.clipboard.readText()).trim(); say(code.value ? 'Code collé : touche « Restaurer ».' : 'Rien à coller : copie d’abord ton code.', !!code.value); }
    catch (e) { code.focus(); say('Colle à la main : appui long dans la case.', false); }
  };
  const openFile = h('input', { type: 'file', accept: '.tikimaths,.txt,text/plain', hidden: '', 'aria-label': 'Ouvrir un fichier de sauvegarde', onchange: async () => {
    const f = openFile.files && openFile.files[0]; if (!f) return;
    try { code.value = (await f.text()).trim(); apply(code.value); } catch (e) { say('Fichier illisible.', false); } openFile.value = ''; } });
  return { h, st, seg, msg, code, copy, share, shareFile, paste, openFile, restore, short };
};
const settingsTop = (title, back) => UI.h('header', { class: 'top' }, UI.h('h1', { text: title }), UI.h('button', { class: 'icon-btn', 'aria-label': back ? 'Retour aux réglages' : 'Retour à l’accueil', text: '✕', onclick: () => UI.go(back ? 'settings' : 'home') }));

const settingsItem = (icon, title, sub, go) => UI.h('button', { class: 'card mcard slim', onclick: go },
  UI.h('span', { class: 'card-icon', 'aria-hidden': 'true', text: icon }), UI.h('span', { class: 'mc-name' }, UI.h('strong', { text: title }), UI.h('small', { text: sub })), UI.h('span', { class: 'mc-stars', 'aria-hidden': 'true', text: '›' }));
UI.screens.settings = function () {
  const h = UI.h, item = settingsItem;
  UI.show(settingsTop('Réglages', false),
    h('div', { class: 'list setlist' },
      item('🎓', 'Ma classe et affichage', `${CONFIG.GRADE_LABELS[state.settings.grade - 1] || ''} · thème · taille du texte`, () => UI.go('settingsLook')),
      item('🦎', 'Mon personnage', Hero.chosen() ? Hero.name(state.hero.id) : 'À choisir', () => UI.go('hero')),
      item('📌', 'Travail de la classe', 'Entrer le code du professeur', () => UI.go('hwCode')),
      item('💾', 'Sauvegarde et données', 'Copier, restaurer ou effacer', () => UI.go('settingsSave')),
      item('🔑', 'Mode enseignant', state.teacher ? 'Ouvert sur cet appareil' : 'Avec un mot de passe', () => UI.go('teacher'))),
    h('p', { class: 'muted small', text: `TikiMaths · build ${CONFIG.BUILD}` }),
    h('button', { class: 'btn alt', text: '🔄 Forcer la mise à jour', onclick: () => UI.forceUpdate() }));
};

// Mode enseignant : préparer un travail, relecture. Le mot de passe est demandé une fois par appareil
UI.screens.teacher = function () {
  const h = UI.h, item = settingsItem;
  if (!state.teacher) {
    const msg = h('p', { class: 'msg ko', role: 'status' }), inp = h('input', { class: 'hwin', type: 'password', 'aria-label': 'Mot de passe', autocapitalize: 'none', autocomplete: 'off', spellcheck: 'false' });
    const open = () => { if (inp.value.trim() !== CONFIG.TEACHER_CODE) { msg.textContent = 'Ce n’est pas le bon mot de passe.'; return; } state.teacher = true; Storage.save(); UI.screens.teacher(); };
    inp.onkeydown = e => { if (e.key === 'Enter') open(); };
    return UI.show(h('div', { class: 'lp hwt' }, settingsTop('Mode enseignant', true), h('p', { text: 'Cette partie est réservée aux enseignants. Écris le mot de passe.' }), inp, h('button', { class: 'btn big', text: 'Ouvrir', onclick: open }), msg));
  }
  UI.show(settingsTop('Mode enseignant', true),
    h('div', { class: 'list setlist' },
      item('📌', 'Préparer un travail', 'Leçons, date, code et QR code', () => { UI._mk = { g: state.settings.grade, ks: [], due: '', tab: {} }; UI.go('hwGrade'); }),
      item('🔍', 'Relecture : ' + (state.reviewOn ? 'ACTIVÉE' : 'désactivée'), state.reviewOn ? 'Touche pour désactiver' : 'Valider et noter chaque écran', () => { state.reviewOn = !state.reviewOn; Storage.save(); UI.screens.teacher(); UI.rvPaint(); }),
      item('📋', 'Notes de relecture', `${Review.flags().length} à changer · à copier d’un coup`, () => UI.go('reviewNotes'))),
    h('p', { class: 'muted', text: 'Rien n’est envoyé : l’app ne te dit pas qui a fait le travail.' }),
    h('button', { class: 'btn alt', text: '🔒 Fermer le mode enseignant', onclick: () => { state.teacher = false; state.reviewOn = false; Storage.save(); UI.go('settings'); UI.rvPaint(); } }));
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
  const { h, msg, code, copy, share, shareFile, paste, openFile, restore, short } = settingsHelpers(() => UI.screens.settingsSave());
  const tab = UI._saveTab || 'save', setTab = t => { UI._saveTab = t; UI.screens.settingsSave(); };
  const tabs = h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Sauvegarde' }, [['save', 'Sauvegarder'], ['restore', 'Restaurer']].map(([id, label]) => h('button', { class: 'choice' + (tab === id ? ' selected' : ''), 'aria-pressed': String(tab === id), text: label, onclick: () => setTab(id) })));
  // Code long (beaucoup de chapitres commencés) : écriture plus petite, boutons côte à côte, pour tenir sur un écran
  const value = short(), long = value.length > CONFIG.LONG_CODE;
  const copyBtn = h('button', { class: 'btn' + (long ? ' alt' : ''), text: long ? '📋 Copier' : '📋 Copier le code', onclick: copy }), fileBtn = h('button', { class: 'btn alt', text: long ? '📄 Fichier' : '📄 Envoyer le fichier complet', onclick: shareFile });
  const body = tab === 'save' ? [
    h('div', { class: 'bigcode' + (long ? ' long' : ''), 'aria-label': 'Ton code de reprise', text: value }),
    h('p', { class: 'muted small', text: long ? 'Ton code est long : envoie-le plutôt que de le recopier.' : 'Note ce code sur papier. Il garde ta classe, ton personnage, tes leçons, bilans et notes (pas les questions à revoir).' }),
    h('button', { class: 'btn big', text: '📤 Envoyer mon code', onclick: share }),
    long ? null : h('p', { class: 'muted small', text: 'iPhone : AirDrop. Android : Partage rapide, Samsung, Bluetooth. Ou Messages, mail…' }),
    ...(long ? [h('div', { class: 'serall' }, copyBtn, fileBtn)] : [copyBtn, fileBtn]), msg
  ] : [
    h('p', { class: 'muted small', text: 'Écris le code (tirets et majuscules facultatifs), colle-le ou ouvre un fichier .tikimaths.' }),
    code,
    h('div', { class: 'serall' }, h('button', { class: 'btn alt', text: '📋 Coller', onclick: paste }), h('button', { class: 'btn alt', text: '📂 Ouvrir un fichier', onclick: () => openFile.click() }), openFile),
    h('button', { class: 'btn big', text: 'Restaurer', onclick: restore }), msg,
    h('button', { class: 'btn alt danger', text: 'Effacer ma progression', onclick: () => {
      if (confirm('Effacer toute ta progression ? Cette action est définitive.')) { Storage.reset(); UI.applySettings(); UI.go('home'); } } })];
  UI.show(settingsTop('Sauvegarde', true), tabs, ...body);
};

// 1er lancement : dans quelle classe es-tu ? (la 6e voit tout le cours ; les autres classes : « Mon niveau » d'abord, puis les « Rappels »)
UI.screens.gradePick = function () {
  const h = UI.h;
  UI.show(h('div', { class: 'lp' }, h('header', { class: 'top' }, h('h1', { text: 'Ta classe' })), UI.tiki('happy', 'big'),
    h('p', { class: 'center', text: 'Dans quelle classe es-tu ?' }),
    h('div', { class: 'list' }, CONFIG.GRADE_LABELS.map((label, i) => h('button', { class: 'btn big', text: label, onclick: () => { state.settings.grade = i + 1; state.settings.asked = true; Storage.save(); if (UI._link && UI.openLink(UI._link)) return; if (!state.hero.asked) UI.go('hero'); else UI.go('home'); } }))),
    h('p', { class: 'muted small center', text: 'Tu pourras changer plus tard dans les réglages. Le cours est le même pour tous : la classe sert à ranger les leçons.' })));
};
