/* ===== 8 · UI PERSONNAGE : choix du personnage (1er lancement ou Réglages) ===== */
UI.avatar = (size, id = state.hero.id, stage = Hero.stage()) => UI.h('img', { class: 'avatar ' + (size || '') + (stage === 4 ? ' aura' : ''), src: Hero.src(id, stage), alt: `${Hero.name(id)}, stade ${stage} : ${Hero.stageName(stage, id)}`, width: '120', height: '180' });

// Les images prennent la place libre (rows : rangées d'images) ; si ça ne suffit pas, on retire les textes d'aide, puis les titres passent en petit
UI.fitHero = function (rows) {
  const [min, max] = CONFIG.HERO_PICS, root = document.querySelector('.heropick'); if (!root) return;
  const set = () => { root.style.setProperty('--pic', max + 'px'); const over = Math.max(0, document.documentElement.scrollHeight - window.innerHeight); root.style.setProperty('--pic', Math.max(min, max - Math.ceil(over / rows)) + 'px'); };
  set(); for (const c of ['slim1', 'slim2']) { if (UI.fits()) return; root.className += ' ' + c; set(); }
};

UI.screens.hero = function (sel) {
  const h = UI.h, first = !Hero.chosen();
  sel = sel || state.hero.id || CONFIG.HERO_IDS[0];
  const cards = CONFIG.HERO_IDS.map(id => h('button', { class: 'hero-card' + (id === sel ? ' selected' : ''), 'aria-pressed': String(id === sel), 'aria-label': Hero.name(id), onclick: () => UI.screens.hero(id) },
    UI.avatar('', id, 1), h('strong', { text: Hero.name(id) }), h('small', { text: CONFIG.HERO_JOBS[id] })));
  const choose = () => { Hero.choose(sel); UI.toast('Ton personnage est prêt ! ✨'); UI.go(first ? 'home' : 'settings'); };
  UI.show(h('div', { class: 'lp heropick' },
    h('header', { class: 'top' }, h('h1', { text: first ? 'Choisis ton personnage' : 'Mon personnage' }),
      h('button', { class: 'icon-btn', 'aria-label': 'Fermer', text: '✕', onclick: () => { if (first) Hero.skip(); UI.go(first ? 'home' : 'settings'); } })),
    h('p', { class: 'muted', text: 'Il évolue quand tu valides des chapitres et réussis des problèmes.' }),
    h('div', { class: 'hero-grid' }, cards),
    h('button', { class: 'btn big', text: 'Choisir ce personnage', onclick: choose }),
    h('button', { class: 'btn alt', text: 'Voir son évolution ➜', onclick: () => UI.go('heroStages', sel) }),
    first ? h('button', { class: 'link', text: 'Plus tard', onclick: () => { Hero.skip(); UI.go('home'); } }) : null));
  UI.fitHero(1);
};

// Ce qu'il faut pour la prochaine ombre : une ligne par sorte de condition
UI.heroGoals = function () {
  const h = UI.h, G = Object.fromEntries(Hero.goals().map(g => [g.k, g])), part = (g, t) => (g ? `${t} ${g.n}\u00a0/\u00a0${g.of}${g.n >= g.of ? '\u00a0✅' : ''}` : '');
  const row = (...t) => h('p', { text: t.filter(Boolean).join(' · ') });
  return h('div', { class: 'hgoals' }, h('strong', { text: 'Pour découvrir la prochaine ombre' }), row(part(G.val, G.top ? '📘 Validés :' : '📘 Chapitres validés :'), part(G.top, `à ${CONFIG.EVAL_TOP_PCT}\u00a0% :`)), row(part(G.pb, G.star ? '🧭 Problèmes :' : '🧭 Problèmes réussis :'), part(G.star, '⭐')));
};

// Deuxième écran : les quatre stades d'évolution. Un stade pas encore atteint reste une ombre (surprise à débloquer)
UI.screens.heroStages = function (sel) {
  const h = UI.h, first = !Hero.chosen();
  const now = Hero.stage(), stages = CONFIG.HERO_STAGES[sel].map((n, i) => {
    const locked = i + 1 > now, img = UI.avatar('small', sel, i + 1);
    if (locked) img.setAttribute('alt', `Stade ${i + 1}, ${n} : à débloquer`);
    return h('figure', { class: 'hero-stage' + (locked ? ' locked' : '') + (i + 1 === now && sel === state.hero.id ? ' now' : '') }, img, h('figcaption', { text: n }));
  });
  UI.show(h('div', { class: 'lp heropick' },
    h('header', { class: 'top' }, h('h1', { text: Hero.name(sel) }), h('button', { class: 'icon-btn', 'aria-label': 'Retour au choix', text: '✕', onclick: () => UI.go('hero', sel) })),
    Hero.toNext() ? UI.heroGoals() : h('p', { class: 'muted', text: 'Tu as débloqué toute son évolution !' }),
    h('div', { class: 'hero-stages' }, stages),
    h('button', { class: 'btn alt', text: '🧭 Ses aventures', onclick: () => { UI.advBack = () => UI.go('heroStages', sel); UI.advG = 0; UI.go('adventures', sel); } }),
    h('button', { class: 'btn big', text: 'Choisir ce personnage', onclick: () => { Hero.choose(sel); UI.toast('Ton personnage est prêt ! ✨'); UI.go(first ? 'home' : 'settings'); } }),
    h('button', { class: 'btn alt', text: '← Changer de personnage', onclick: () => UI.go('hero', sel) })));
  UI.fitHero(2);
};
