/* ===== 8 · UI CALCULATRICE : bouton 🧮 et panneau en bas de l'écran (la question reste visible au-dessus). Calculs : 5-engine-calc.js ===== */
// `kind` = 'std' : √, x², x³ et π (tous les chapitres sauf la trigonométrie). `kind` = 'sct' : touches sin et tan (leçons de 3e). Un élève de 3e les a partout : le clavier ne doit pas trahir la réponse.
// Bouton à placer sous un énoncé ; après un calcul, il garde le dernier résultat affiché
UI.calcBtn = function (kind) {
  const b = UI.h('button', { class: 'btn alt calcbtn', type: 'button', text: '🧮 Calculatrice', onclick: () => UI.openCalc(b, kind === 'std' ? 'std' : kind === 'sct' || state.settings.grade === 4) });
  return b;
};
UI.closeCalc = function () { if (!UI._calc) return; const c = UI._calc; UI._calc = null; c.el.remove(); document.body.style.paddingBottom = ''; if (c.from && c.from.focus) c.from.focus(); };
UI.openCalc = function (from, full) {
  if (UI._calc) return UI.closeCalc();
  const h = UI.h; let st = { t: '', res: null, last: null, msg: '' };
  const line = h('p', { class: 'calcline' }), out = h('p', { class: 'calcout', role: 'status' });
  const paint = () => {
    line.textContent = st.t ? st.t.replace(/([+−×÷])/g, ' $1 ').replace(/^ − |(\() − /g, '$1−').replace(/\s+/g, ' ') : 'Tape un calcul';
    out.textContent = st.msg || (st.res !== null ? '= ' + st.res : '…'); out.className = 'calcout' + (st.msg ? ' ko' : '');
    if (st.res !== null) from.textContent = '🧮 ' + st.res;
  };
  const keys = (full === 'std' ? Calc.KEYS_STD : full ? Calc.KEYS3 : Calc.KEYS).map(([k, v]) => h('button', { class: `calckey${/^[\d,]$/.test(k) ? '' : k === '=' ? ' eq' : ' op'}`, type: 'button', 'aria-label': Calc.LABEL[k] || k, text: k, onclick: () => { st = Calc.press(st, v || k); paint(); } }));
  const el = h('section', { class: 'calc', role: 'dialog', tabindex: '-1', 'aria-label': full === 'std' ? 'Calculatrice' : 'Calculatrice en degrés' },
    h('div', { class: 'calctop' }, full === 'std' ? null : h('span', { class: 'calcdeg', text: 'DEG' }), h('strong', { text: 'Calculatrice' }), h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Fermer la calculatrice', text: '✕', onclick: () => UI.closeCalc() })),
    h('div', { class: 'calcscreen' }, line, out), h('div', { class: 'calckeys' + (full ? ' full' : '') }, keys));
  el.onkeydown = e => { if (e.key === 'Escape') UI.closeCalc(); };
  UI._calc = { el, from }; paint(); document.body.append(el);
  if (el.focus) el.focus({ preventScroll: true });
  if (!from.getBoundingClientRect || !el.getBoundingClientRect) return;
  const over = from.getBoundingClientRect().top - el.getBoundingClientRect().top;   // l'énoncé (tout ce qui est au-dessus du bouton) reste visible
  if (over > 0) { document.body.style.paddingBottom = el.getBoundingClientRect().height + 'px'; window.scrollBy(0, over); }
};
