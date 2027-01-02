/* ===== 8 · UI CORE : création d'éléments, changement d'écran, retour du téléphone ===== */
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const UI = {
  screens: {},   // nom → fonction d'affichage (déclarées dans 8-ui-*.js)
  cur: null,

  // Fractions : « a/b » s'écrit avec la barre horizontale (numérateur au-dessus du dénominateur). ⟦num|den⟧ pour les fractions composées.
  _frac(n, d) { return `<span class="frac" role="math" aria-label="${n.replace(/<[^>]+>/g, '')} sur ${d.replace(/<[^>]+>/g, '')}"><span class="fn" aria-hidden="true">${n}</span><span class="fd" aria-hidden="true">${d}</span></span>`; },
  // « est-il », « reste-t-il », « 25 % », « 1 200 » : jamais coupés en fin de ligne (balises et dessins laissés tels quels)
  INV: /[A-Za-zÀ-ÿœ]-(?:t-)?(?:ils?|elles?|on|je|tu|ce|nous|vous)(?![A-Za-zÀ-ÿœ])|\d [%€]|\d \d{3}(?!\d)/,
  nb(html) { return UI.INV.test(html) ? html.replace(/<svg[\s\S]*?<\/svg>|<span class="nb">.*?<\/span>|<\/?[A-Za-z][^<>]*>|([A-Za-zÀ-ÿœ]+-(?:t-)?(?:ils?|elles?|on|je|tu|ce|nous|vous)(?![A-Za-zÀ-ÿœ])|[+−]?(?:\d{1,3}(?: \d{3})+|\d+)(?:,\d+)? [%€](?: [?!])?|(?<![\d,])\d{1,3}(?: \d{3})+(?![\d]))/g, (m, w) => w ? `<span class="nb">${w}</span>` : m) : html; },
  fracs(html) {
    const s = UI.nb(String(html == null ? '' : html));
    if (s.indexOf('/') < 0 && s.indexOf('⟦') < 0) return s;
    // « (−4)/3 » : le signe moins reste au numérateur ; « −4/3 » : le signe se place devant la barre
    const U = /^(km|m|cm|mm|g|kg|l|L|h|s|min|€|ou|et)$/, tok = '\\(−(?:\\d+(?:,\\d+)?|[a-z])\\)|[−-]?\\d+(?:,\\d+)?|[A-Za-zÀ-ÿ]{1,8}', bare = t => t.replace(/^\((.*)\)$/, '$1');
    const re = new RegExp(`(?<![\\w/>])(${tok})/(${tok})(?![\\w/])`, 'g');
    return s.replace(/⟦([^|⟧]*)\|([^⟧]*)⟧/g, (_, n, d) => UI._frac(n, d)).split(/(<\/?[A-Za-z][^<>]*>)/).map((part, i) => i % 2 || part.indexOf('/') < 0 ? part   // i impair = balise (un « < » mathématique n’en est pas une)
      : part.replace(re, (m, n, d) => (/^[A-Za-zÀ-ÿ]+$/.test(n) && /^[A-Za-zÀ-ÿ]+$/.test(d) && (U.test(n) || U.test(d))) ? m
        : /^[−-]/.test(n) ? '−' + UI._frac(n.slice(1), bare(d)) : UI._frac(bare(n), bare(d)))).join('');
  },
  // Texte d'un élément (fractions comprises) ; _raw garde le texte brut pour pouvoir le préfixer (✓ / ✗)
  setText(el, v) {
    el._raw = String(v);
    if (/⟦|\)\/|\/\(|\d\/\d|[A-Za-zÀ-ÿ]\/\d|\d\/[A-Za-zÀ-ÿ]|[A-Za-zÀ-ÿ]{2,}\/[A-Za-zÀ-ÿ]{2,}/.test(el._raw) && UI.fracs(esc(el._raw)) !== esc(el._raw) || UI.INV.test(el._raw)) el.innerHTML = UI.fracs(esc(el._raw)); else el.textContent = el._raw;
  },

  // h('button', { class: 'btn', text: 'OK', onclick: fn }, enfants…) — html : contenu HTML généré par l'app (énoncés, explications)
  // Réponses sur deux colonnes : seulement si aucun mot n'est trop long pour une demi-largeur (« Correspondants »)
  twoCols: list => !list.some(t => /[A-Za-zÀ-ÿœ]{14,}|rotation de centre.*aiguilles|réponse.{8,}/.test(String(t).replace(/<[^>]+>/g, ''))),
  h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') UI.setText(el, v);
      else if (k === 'html') el.innerHTML = UI.fracs(v);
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
    if (name !== 'courseLesson' && name !== 'lesson') this.lessonBack = null;   // « Revoir la leçon » : le retour ne vaut que dans la leçon
    if (this.updateNav) this.updateNav(name);   // avant l'écran : la barre d'onglets réserve sa place dans la mesure « ça tient »
    if (this.closeCalc) this.closeCalc();   // la calculatrice se ferme quand on change d'écran
    if (this.rvReset) this.rvReset(name, args);   // relecture : cible par défaut = l'écran
    this.tint(this.TINTED.includes(name) ? args[0] : null);   // avant l'écran : couleur du thème, ou retour à celle de l'app
    this.screens[name](...args);
    if (this.rvPaint) this.rvPaint();
    if (typeof history !== 'undefined') {
      if (this.cur === null) history.replaceState({ s: name }, '', '#' + name);
      else if (this.cur !== name) history.pushState({ s: name }, '', '#' + name);
    }
    this.cur = name;
  },
  init() {
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('popstate', () => { this.lessonBack = this.lessonFrom = null; if (this.closeCalc) this.closeCalc(); this.screens.home(); this.cur = 'home'; });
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

// Le contenu tient-il sur l'écran ? (se base sur la vraie fenêtre : s'adapte au téléphone, à la tablette et à l'ordinateur)
UI.fits = function () { try { const e = document.documentElement; return !(e && e.scrollHeight > window.innerHeight + 1); } catch (_) { return true; } };
// Découpe un texte (lignes séparées par <br>) en écrans successifs qui tiennent chacun dans la fenêtre. tp = { lines, p, barEl }
UI.splitLines = function (tp) {
  const out = []; let rest = tp.lines.slice();
  const set = (ls, bar) => { tp.p.innerHTML = UI.joinLines(ls); if (tp.barEl) tp.barEl.hidden = !bar; };
  while (rest.length) {
    set(rest, true); if (UI.fits() || rest.length === 1) { out.push(rest.slice()); break; }
    let k = rest.length - 1; set(rest.slice(0, k), false);
    while (k > 1 && !UI.fits()) { k--; set(rest.slice(0, k), false); }
    out.push(rest.slice(0, k)); rest = rest.slice(k);
  }
  return out;
};
// Cache, un par un, les éléments (du moins utile au plus utile) jusqu'à ce que tout tienne dans la fenêtre
UI.squeeze = function (els) { for (const e of els) { if (UI.fits()) return; if (e) e.hidden = true; } };
// Encore trop long : textes et marges serrés (classe `dense`)
UI.tighten = function () { if (UI.fits()) return; const e = document.querySelector('.lp'); if (e && !/ dense/.test(e.className)) e.className += ' dense'; };
// Encore trop haut : marges du bloc réduites, puis son titre caché
UI.tightBlock = function (el) { const b = el && el.closest && el.closest('.blk'); if (UI.fits() || !b) return; UI.tighten(); if (!UI.fits()) b.className += ' wtight'; UI.squeeze([b.querySelector('.blk-h'), document.querySelector('.lp > .count')]); };
UI._chunks = {};
UI.joinLines = ls => UI.fracs(ls.join('').replace(/(<br\s*\/?>)+$/i, ''));   // fractions empilées aussi quand le texte est coupé en écrans

// Unité après le champ de réponse : pour « % », un bouton qui ajoute/retire le symbole (absent de certains claviers)
UI.unitEl = function (unit, input) {
  if (!unit) return null;
  if (unit !== '%') return UI.h('span', { class: 'unit', text: unit });
  return UI.h('button', { class: 'unit unitbtn', type: 'button', 'aria-label': 'Ajouter le symbole pourcent', text: '%', onclick: () => { const v = String(input.value || '').trim(); input.value = v.endsWith('%') ? v.slice(0, -1).trim() : v + ' %'; if (input.focus) input.focus(); } });
};

// Cases pour écrire une fraction (numérateur sur dénominateur), précédées de la partie entière si spec.t = 'mixed'
UI.fracInput = (spec, submit) => {
  const box = (label, next) => {
    const el = UI.h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', class: 'num frin-box', maxlength: '4', 'aria-label': label, enterkeyhint: next ? 'next' : 'done' });
    el.onkeydown = e => { if (e.key !== 'Enter') return; if (next && next().focus) next().focus(); else submit(); };
    return el;
  };
  const d = box('Dénominateur'), n = box('Numérateur', () => d), w = spec.t === 'mixed' ? box('Partie entière', () => n) : null;
  let neg = false;
  const sign = spec.signed ? UI.h('button', { class: 'frin-sign', type: 'button', 'aria-label': 'Signe moins', 'aria-pressed': 'false', text: '−', onclick: () => { neg = !neg; sign.className = 'frin-sign' + (neg ? ' on' : ''); sign.setAttribute('aria-pressed', String(neg)); } }) : null;
  const kind = 'frin' + (w ? ' mixed' : ''), el = UI.h('div', { class: kind, role: 'group', 'aria-label': 'Ta réponse' }, sign, w, w ? UI.h('span', { class: 'frin-plus', text: '+' }) : null,
    UI.h('span', { class: 'frin-stack' }, n, UI.h('span', { class: 'frin-bar', 'aria-hidden': 'true' }), d));
  const all = [sign, w, n, d].filter(Boolean);
  return { el, boxes: [n, d],
    values: () => ({ s: neg ? '−' : '', w: w ? w.value : '', n: n.value, d: d.value }),
    text: () => `${neg ? '−' : ''}${w ? String(w.value).trim() + ' + ' : ''}${String(n.value).trim()}/${String(d.value).trim()}`,
    lock: ok => { all.forEach(x => { x.disabled = true; }); el.className = kind + (ok ? ' ok' : ' ko'); },
    focus: () => { const f = w || n; if (f.focus) f.focus(); } };
};

// Bouton Réglages commun aux écrans « hub » (même place partout : en haut à droite)
UI.gear = () => UI.h('button', { class: 'icon-btn', 'aria-label': 'Réglages', onclick: () => UI.go('settings') }, UI.icon('settings'));

// Un exemple à faire seul, découpé en questions (une par étape de la méthode de la barre) ; null si le modèle n'a pas de découpage
UI.stepSubs = q => {
  if (q.subs) return q.subs;   // questions du coefficient : sous-questions fournies par le modèle
  const sc = q.schema, g = a => MethodKit.gcd(a, 100); if (!sc) return null;
  if (sc.k === 'whole') {
    const u = g(sc.p), n = 100 / u, k = sc.p / u, each = sc.part / k;
    return [{ t: `Étape 1 : ${sc.p} %, c’est combien de parts de ${u} % ?`, v: k, e: `${sc.p} ÷ ${u} = ${k} part${k > 1 ? 's' : ''}.` },
      { t: `Étape 2 : ${k > 1 ? `ces ${k} parts valent` : 'cette part vaut'} ${sc.part}. Combien vaut UNE part ? (${sc.part} ÷ ${k})`, v: each, e: `${sc.part} ÷ ${k} = ${each}.` },
      { t: `Étape 3 : la barre entière (100 %) fait combien de parts de ${u} % ?`, v: n, e: `100 ÷ ${u} = ${n} parts.` },
      { t: `Étape 4 : combien vaut le tout ? (${n} × ${each})`, v: q.val, e: `${n} × ${each} = ${q.val}.` }];
  }
  if (sc.k === 'part' && sc.op === 'of') {
    const u = g(sc.p), n = 100 / u, k = sc.p / u, pv = sc.b / n;
    return [{ t: `Étape 1 : la barre (100 %) est coupée en parts de ${u} %. Combien de parts ?`, v: n, e: `100 ÷ ${u} = ${n} parts.` },
      { t: `Étape 2 : combien vaut UNE part ? (${sc.b} ÷ ${n})`, v: pv, e: `${sc.b} ÷ ${n} = ${pv}.` },
      { t: `Étape 3 : ${sc.p} % = combien de parts de ${u} % ?`, v: k, e: `${sc.p} ÷ ${u} = ${k}.` },
      { t: `Étape 4 : combien valent ces ${k} part${k > 1 ? 's' : ''} ? (${k} × ${pv})`, v: q.val, e: `${k} × ${pv} = ${q.val}.` }];
  }
  if (sc.k === 'chain') {   // hausse de p % puis baisse de p % : deux étapes
    const pv = sc.b * sc.p / 100, up = sc.b + pv, dn = up * sc.p / 100;
    return [{ t: `Étape 1 : après la hausse de ${sc.p} %, quel est le nouveau prix ? (${sc.b} + ${sc.p} % de ${sc.b})`, v: up, e: `${sc.p} % de ${sc.b} = ${pv} ; ${sc.b} + ${pv} = ${up}.` },
      { t: `Étape 2 : on baisse de ${sc.p} % ce NOUVEAU prix (${up}). Quel est le prix final ? (${up} − ${sc.p} % de ${up})`, v: q.val, e: `${sc.p} % de ${up} = ${dn} ; ${up} − ${dn} = ${q.val}.` }];
  }
  return null;
};
