/* ===== 8 · UI CORE : création d'éléments, changement d'écran, retour du téléphone ===== */
const UI = {
  screens: {},   // nom → fonction d'affichage (déclarées dans 8-ui-*.js)
  cur: null,

  // h('button', { class: 'btn', text: 'OK', onclick: fn }, enfants…) — html : contenu HTML généré par l'app (énoncés, explications)
  h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'onclick') el.onclick = v;
      else if (k === 'disabled') el.disabled = true;
      else if (k === 'style') Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...kids.flat(2).filter(x => x !== null && x !== undefined && x !== false));
    return el;
  },

  show(...nodes) {
    const root = document.getElementById('app');
    root.replaceChildren(...nodes.flat(2).filter(x => x !== null && x !== undefined && x !== false));
    window.scrollTo && window.scrollTo(0, 0);
    const t = root.querySelector && root.querySelector('h1');
    if (t) { t.setAttribute('tabindex', '-1'); t.focus(); }
  },

  // Affiche un écran ; le bouton Retour du téléphone ramène à l'accueil
  go(name, ...args) {
    this.screens[name](...args);
    if (typeof history !== 'undefined') {
      if (this.cur === null) history.replaceState({ s: name }, '', '#' + name);
      else if (this.cur !== name) history.pushState({ s: name }, '', '#' + name);
    }
    this.cur = name;
  },
  init() {
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('popstate', () => { this.screens.home(); this.cur = 'home'; });
    }
  },

  // Durée « 1 min 05 s »
  duration(sec) { const m = Math.floor(sec / 60), s = sec % 60; return m ? `${m} min ${String(s).padStart(2, '0')} s` : `${s} s`; },
  gradeLabel() { return CONFIG.GRADE_LABELS[state.settings.grade - 1]; }
};
