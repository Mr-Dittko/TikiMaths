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
    document.title = t && this.cur !== 'home' ? `${t.textContent.replace(/\s+/g, ' ').trim().slice(0, 40)} · ${CONFIG.APP_NAME}` : CONFIG.APP_NAME;   // un titre par page
  },

  // Met à jour l'écran affiché SANS recentrer ni remonter en haut (interactions à l'intérieur d'un écran)
  refresh(...nodes) { document.getElementById('app').replaceChildren(...nodes.flat(2).filter(x => x !== null && x !== undefined && x !== false)); },

  // Affiche un écran ; le bouton Retour du téléphone ramène à l'accueil
  go(name, ...args) {
    this.screens[name](...args);
    if (typeof history !== 'undefined') {
      if (this.cur === null) history.replaceState({ s: name }, '', '#' + name);
      else if (this.cur !== name) history.pushState({ s: name }, '', '#' + name);
    }
    this.cur = name;
    if (this.updateNav) this.updateNav(name);
  },
  init() {
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('popstate', () => { this.screens.home(); this.cur = 'home'; });
    }
  },

  // Applique thème et taille du texte (réglages de l'élève)
  applySettings() {
    const st = state.settings, el = document.documentElement, size = CONFIG.TEXT_SIZES.find(t => t.id === st.textSize) || CONFIG.TEXT_SIZES[0];
    if (st.theme === 'auto') el.removeAttribute('data-theme'); else el.setAttribute('data-theme', st.theme);
    el.setAttribute('data-text', size.id);
    el.style.setProperty('--tscale', String(size.scale));
    const meta = document.querySelector && document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const dark = st.theme === 'dark' || (st.theme === 'auto' && typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches);
      meta.setAttribute('content', dark ? CONFIG.THEME_COLORS.dark : CONFIG.THEME_COLORS.light);
    }
  },

  // Message bref (annoncé aux lecteurs d'écran)
  toast(text) {
    const el = this.h('div', { class: 'toast', role: 'status', text });
    document.body.append(el);
    setTimeout(() => el.remove(), CONFIG.TOAST_MS);
  },
  // Bandeau avec boutons (hors de #app : il reste quand on change d'écran). actions : [{ text, onclick, alt }]
  banner(text, actions) {
    const el = this.h('div', { class: 'banner', role: 'alert' }, this.h('p', { text }),
      actions.map(a => this.h('button', { class: 'btn' + (a.alt ? ' alt' : ''), text: a.text, onclick: () => { el.remove(); a.onclick && a.onclick(); } })));
    document.body.append(el);
    return el;
  },

  // Durée « 1 min 05 s »
  duration(sec) { const m = Math.floor(sec / 60), s = sec % 60; return m ? `${m} min ${String(s).padStart(2, '0')} s` : `${s} s`; },
  gradeLabel() { return CONFIG.GRADE_LABELS[state.settings.grade - 1]; }
};
