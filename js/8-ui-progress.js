/* ===== 8 · UI PROGRESS : maîtrise par compétence, historique des 30 derniers jours ===== */
UI.screens.progress = function () {
  const h = UI.h, days = CONFIG.SESSIONS_KEEP_DAYS, now = Date.now(), DAY = 86400000;
  const perDay = Array.from({ length: days }, () => ({ n: 0, ok: 0, total: 0 }));
  for (const s of state.sessions) { const k = days - 1 - Math.floor((now - s.t) / DAY); if (k >= 0 && k < days) { perDay[k].n++; perDay[k].ok += s.ok; perDay[k].total += s.total; } }
  const maxN = Math.max(1, ...perDay.map(d => d.n)), activeDays = perDay.filter(d => d.n).length;
  const totalQ = state.sessions.reduce((a, s) => a + s.total, 0), totalOk = state.sessions.reduce((a, s) => a + s.ok, 0);
  const rows = Progress.overall().map(sk => h('div', { class: 'prow' },
    h('div', { class: 'prow-top' }, h('span', { text: `${sk.icon} ${sk.skill}` }), h('span', { text: sk.mastery === null ? '—' : sk.mastery + ' %' })),
    h('div', { class: 'gauge', role: 'img', 'aria-label': sk.mastery === null ? 'Pas encore de données' : `Maîtrise : ${sk.mastery} %` }, h('span', { class: 'gauge-fill', style: { width: (sk.mastery || 0) + '%' } }))));
  const dateFmt = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const recent = state.sessions.slice(-CONFIG.RECENT_SESSIONS_SHOWN).reverse().map(s => h('li', {},
    h('span', { text: `${dateFmt(s.t)} · ${s.cat && SKILLS[s.cat] ? SKILLS[s.cat].skill : 'Mélange'}` }), h('strong', { text: `${s.ok} / ${s.total}` })));
  // Deux vues pour que chaque écran tienne dans la fenêtre : « Maîtrise » puis « Historique »
  const body = h('div'), tabs = h('div', { class: 'seg-row', role: 'group', 'aria-label': 'Vues' });
  let tab = UI._progTab || 'mastery';
  const paint = () => {
    UI._progTab = tab;
    tabs.replaceChildren(...[['mastery', '🎯 Maîtrise'], ['history', '📅 Historique']].map(([k, t]) => h('button', { class: 'choice' + (tab === k ? ' selected' : ''), 'aria-pressed': String(tab === k), text: t, onclick: () => { tab = k; paint(); } })));
    body.replaceChildren(...(tab === 'mastery' ? [h('div', { class: 'kpis' },
        h('div', { class: 'kpi' }, h('b', { text: `${Daily.week().n} / ${Daily.week().goal}` }), h('small', { text: 'jours cette semaine' })),
        h('div', { class: 'kpi' }, h('b', { text: String(state.days.best) }), h('small', { text: 'record de jours' }))), ...rows]
      : [h('p', { class: 'muted', text: state.sessions.length ? `${state.sessions.length} série${state.sessions.length > 1 ? 's' : ''} sur ${activeDays} jour${activeDays > 1 ? 's' : ''} · ${Math.round(totalOk * 100 / Math.max(1, totalQ))} % de bonnes réponses` : 'Aucune série pour le moment.' }),
        h('div', { class: 'bars30', role: 'img', 'aria-label': `Nombre de séries par jour sur les ${days} derniers jours : ${perDay.reduce((a, d) => a + d.n, 0)} au total` },
          perDay.map(d => h('span', { class: d.n ? '' : 'zero', style: { height: (d.n ? Math.max(8, Math.round(d.n * 100 / maxN)) : 2) + '%' } }))),
        h('div', { class: 'axis', 'aria-hidden': 'true' }, h('span', { text: `il y a ${days} j` }), h('span', { text: 'aujourd’hui' })),
        recent.length ? h('ul', { class: 'hist' }, recent) : null].filter(Boolean)));
  };
  paint();
  UI.show(
    h('header', { class: 'top' }, h('h1', { text: 'Ma progression' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: () => UI.go('home') })),
    tabs, body);
};
