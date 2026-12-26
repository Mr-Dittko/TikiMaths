/* ===== 8 · UI JEUX « FRACTIONS » : on touche des boutons (pas de glisser). Les règles sont dans 2-frac-games.js. ===== */

// Ce qui est commun aux quatre jeux : en-tête, relecture, fin réussie
UI.fracGame = function (id, idx) {
  const h = UI.h, m = CHAPTERS[id].manip[idx];
  UI.rv && UI.rv(`chap.manip.${id}.${idx + 1}`, `Manipulation : ${m.title}`);
  return {
    m,
    head: () => h('header', { class: 'top' }, h('h1', { text: m.title }), h('button', { class: 'icon-btn', 'aria-label': 'Quitter', text: '✕', onclick: () => UI.go('manip', id) })),
    win: text => { Chapters.markManip(id, idx); UI.show(UI.doneBlock(text, () => UI.go('manip', id))); }
  };
};

// ---------- Le viseur gradué ----------
UI.screens.manipSight = function (id, idx) {
  const h = UI.h, G = FracGames, C = CONFIG.FRAC_GAMES, game = UI.fracGame(id, idx);
  let solved = 0, t = G.sight(), cut = null, pos = 0, tries = 0, over = false, msg = '', ok = false;
  const next = () => { t = G.sight(t); cut = null; pos = 0; tries = 0; over = false; msg = ''; ok = false; draw(); };
  const check = () => {
    if (!cut) { msg = 'Choisis d’abord en combien couper l’unité.'; return draw(); }
    const r = G.sightCheck(t, cut, pos); tries++; ok = r.ok;
    if (r.ok) { solved++; over = true; msg = `✅ Exactement sur ${t.n}/${t.d} : on a avancé de ${pos} intervalle${pos > 1 ? 's' : ''} de ⟦1|${cut}⟧ depuis 0.`; }
    else if (tries >= C.SIGHT_TRIES) { over = true; cut = t.d; pos = t.n; msg = `La bonne place : on coupe en ${t.d}, puis on avance de ${t.n} intervalle${t.n > 1 ? 's' : ''} depuis 0.`; }
    else msg = r.why === 'cut' ? `En coupant en ${cut}, on ne peut pas tomber exactement sur ${t.n}/${t.d}. Choisis un autre découpage.` : `Pas encore : compte les intervalles depuis 0. Chaque intervalle vaut ⟦1|${cut}⟧.`;
    draw();
  };
  const move = k => { if (over || !cut) return; pos = Math.max(0, Math.min(C.SIGHT_MAX * cut, pos + k)); msg = ''; draw(); };
  const draw = () => {
    const steps = C.SIGHT_MAX * (cut || 1), at = i => (100 * i / steps) + '%';
    const line = h('div', { class: 'sline', role: 'img', 'aria-label': cut ? `Demi-droite de 0 à ${C.SIGHT_MAX}, chaque unité coupée en ${cut}. Tiki est sur la graduation numéro ${pos} après 0.` : `Demi-droite de 0 à ${C.SIGHT_MAX}` },
      h('div', { class: 'sline-in' },
        Array.from({ length: steps + 1 }, (_, i) => { const unit = i % (cut || 1) === 0; return h('i', { class: 'stick' + (unit ? ' unit' : ''), style: { left: at(i) } }); }),
        Array.from({ length: C.SIGHT_MAX + 1 }, (_, u) => h('span', { class: 'slab', style: { left: (100 * u / C.SIGHT_MAX) + '%' }, text: String(u) })),
        h('div', { class: 'smark', style: { left: at(pos) } }, UI.tiki('point'))));
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Fractions placées : ${solved} / ${C.SIGHT_ROUNDS}` }),
      h('p', { class: 'prompt', html: `Place Tiki exactement sur ${t.n}/${t.d}.` }),
      h('p', { class: 'muted small', text: 'Coupe l’unité en…' }),
      h('div', { class: 'g-row six', role: 'group', 'aria-label': 'Couper l’unité en' }, G.CUTS.map(k => h('button', { class: 'choice' + (cut === k ? ' selected' : ''), 'aria-pressed': String(cut === k), disabled: over, text: String(k), onclick: () => { cut = k; pos = 0; msg = ''; draw(); } }))),
      line,
      h('div', { class: 'g-row four' }, [[-(cut || 1), '−1', 'Reculer d’une unité'], [-1, '◀', 'Reculer d’un intervalle'], [1, '▶', 'Avancer d’un intervalle'], [cut || 1, '+1', 'Avancer d’une unité']].map(([k, label, aria]) => h('button', { class: 'btn alt', 'aria-label': aria, text: label, disabled: over || !cut, onclick: () => move(k) }))),
      h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg }),
      over ? h('button', { class: 'btn big', text: solved >= C.SIGHT_ROUNDS ? 'Terminer' : 'Fraction suivante', onclick: () => (solved >= C.SIGHT_ROUNDS ? game.win('Tu vises juste !') : next()) })
        : h('button', { class: 'btn big', text: 'Placer ici', onclick: check })));
  };
  draw();
};

// ---------- Le découpeur de barres ----------
UI.screens.manipCutter = function (id, idx) {
  const h = UI.h, G = FracGames, C = CONFIG.FRAC_GAMES, game = UI.fracGame(id, idx);
  let solved = 0, t = G.cutter(0), k1 = 1, k2 = 1, taps = 0, joined = false, over = false, msg = '', ok = false, stars = 0;
  const next = () => { t = G.cutter(solved, t); k1 = k2 = 1; taps = 0; joined = over = false; msg = ''; ok = false; draw(); };
  // Une barre : `cells` cases, les `a` premières colorées, les `b` suivantes d'une autre couleur, les `cross` dernières colorées barrées
  const bar = (cells, a, b = 0, cross = 0) => h('div', { class: 'gbar', role: 'img', 'aria-label': `${a + b - cross} cases colorées sur ${cells}` },
    Array.from({ length: cells }, (_, i) => h('i', { class: i < a - cross ? 'a' : i < a ? (cross ? 'a x' : 'a') : i < a + b ? 'b' : '' })));
  const factors = (cur, set, what) => h('div', { class: 'g-row six', role: 'group', 'aria-label': `Recouper chaque part de la ${what} barre` },
    [1, 2, 3, 4, 5, 6].map(k => h('button', { class: 'choice' + (cur === k ? ' selected' : ''), 'aria-pressed': String(cur === k), text: `×${k}`, onclick: () => { if (k === cur) return; set(k); taps++; msg = ''; draw(); } })));
  const draw = () => {
    const s = G.cutState(t, k1, k2);
    const state_ = s.least ? `✅ ${t.M} cases et ${t.M} cases : même taille\u00a0!` : s.same ? `Même taille (${s.cells1} cases), mais on peut découper en moins de cases.` : `${s.cells1} cases et ${s.cells2} cases : pas encore la même taille.`;
    let frin = null;
    const submit = () => {
      const r = Answer.frac(frin.values(), { t: 'frac', n: t.n, d: t.M });
      if (r.err) { msg = r.err; ok = false; return draw(); }
      if (!r.ok) { msg = `Pas tout à fait : compte les cases colorées sur les ${t.M}.`; ok = false; return draw(); }
      solved++; over = true; ok = true; const bonus = taps < C.CUT_BONUS_TAPS; if (bonus) stars++;
      msg = `✅ ${t.a}/${t.b} ${t.op} ${t.c}/${t.d} = ${t.x}/${t.M} ${t.op} ${t.y}/${t.M} = ${t.n}/${t.M}.${bonus ? ' ⭐ Bonus : trouvé en moins de ' + C.CUT_BONUS_TAPS + ' touches\u00a0!' : ''}`;
      draw();
    };
    if (joined && !over) frin = UI.fracInput({ t: 'frac', n: t.n, d: t.M }, submit);
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Calculs réussis : ${solved} / ${C.CUT_ROUNDS}${stars ? ` · ⭐ ${stars}` : ''}` }),
      h('p', { class: 'prompt', html: `Calcule ${t.a}/${t.b} ${t.op} ${t.c}/${t.d}.` }),
      joined ? null : h('p', { class: 'muted small', text: 'Recoupe les barres pour avoir des cases de même taille.' }),
      h('p', { class: 'gname', html: joined ? `${t.a}/${t.b} = ${t.x}/${t.M}` : `${t.a}/${t.b}` }), bar(s.cells1, t.a * k1),
      joined ? null : factors(k1, k => { k1 = k; }, 'première'),
      h('p', { class: 'gname', html: joined ? `${t.c}/${t.d} = ${t.y}/${t.M}` : `${t.c}/${t.d}` }), bar(s.cells2, t.c * k2),
      joined ? null : factors(k2, k => { k2 = k; }, 'deuxième'),
      joined ? h('p', { class: 'gname', text: 'Résultat' }) : null,
      joined ? (t.op === '+' ? bar(t.M, t.x, t.y) : bar(t.M, t.x, 0, t.y)) : h('p', { class: 'msg ' + (s.least ? 'ok' : 'ko'), role: 'status', text: state_ }),
      frin ? h('div', { class: 'answer-row has-frin' }, frin.el, h('button', { class: 'btn big alt', text: 'Valider', onclick: submit })) : null,
      msg ? h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg }) : null,
      over ? h('button', { class: 'btn big', text: solved >= C.CUT_ROUNDS ? 'Terminer' : 'Calcul suivant', onclick: () => (solved >= C.CUT_ROUNDS ? game.win('Des barres bien découpées !') : next()) })
        : joined ? null : h('button', { class: 'btn big', text: 'Rassembler', disabled: !s.least, onclick: () => { joined = true; msg = ''; draw(); } })));
  };
  draw();
};

// ---------- Le sabre à facteurs ----------
UI.screens.manipBlade = function (id, idx) {
  const h = UI.h, G = FracGames, C = CONFIG.FRAC_GAMES, game = UI.fracGame(id, idx);
  let streak = 0, round = 0, t, top, bottom, sel = null, over = false, msg = '', ok = false;
  const load = () => { t = G.blade(round, t); top = t.top.map(v => ({ v })); bottom = t.bottom.map(v => ({ v })); sel = null; over = false; msg = ''; ok = false; };
  const isPrime = v => G.primes(v).length === 1;
  const touch = (row, i) => {
    if (over) return;
    const list = row === 'top' ? top : bottom, x = list[i]; msg = ''; ok = false;
    if (!isPrime(x.v)) { list.splice(i, 1, ...G.primes(x.v).map(v => ({ v }))); sel = null; }   // un nombre se coupe en facteurs premiers
    else if (!sel || sel.row === row) sel = sel && sel.row === row && sel.x === x ? null : { row, x };
    else if (sel.x.v === x.v) { const a = sel.row === 'top' ? top : bottom; a.splice(a.indexOf(sel.x), 1); list.splice(list.indexOf(x), 1); sel = null; ok = true; msg = `✂️ ${x.v} au numérateur et ${x.v} au dénominateur : éliminés.`; }
    else { msg = `${sel.x.v} et ${x.v} sont différents : on élimine un même facteur au numérateur et au dénominateur. La série repart à 0.`; streak = 0; sel = null; }
    draw();
  };
  const declare = () => {
    const values = l => l.map(x => x.v);
    if (G.common(values(top), values(bottom))) { msg = 'Pas encore : il reste un facteur commun. La série repart à 0.'; ok = false; streak = 0; return draw(); }
    const n = G._prod(values(top)), d = G._prod(values(bottom));
    streak++; over = true; ok = true; msg = `✅ Fraction irréductible : ${d === 1 ? n : `${n}/${d}`}.`; draw();
  };
  const bubbles = (row, list) => h('div', { class: 'grow' }, list.length ? list.flatMap((x, i) => [i ? h('span', { class: 'gtimes', 'aria-hidden': 'true', text: '×' }) : null,
    h('button', { class: 'bubble-f' + (isPrime(x.v) ? '' : ' whole') + (sel && sel.x === x ? ' selected' : ''), 'aria-label': `${x.v} ${row === 'top' ? 'au numérateur' : 'au dénominateur'}${isPrime(x.v) ? '' : ', à découper'}`, 'aria-pressed': String(!!(sel && sel.x === x)), disabled: over, text: String(x.v), onclick: () => touch(row, i) })]) : h('span', { class: 'gone', text: '1' }));
  const draw = () => {
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `Réussies d’affilée : ${streak} / ${C.BLADE_STREAK}` }),
      h('p', { class: 'prompt', text: t.kind === 'product' ? 'Simplifie ce produit jusqu’au bout.' : 'Rends cette fraction irréductible.' }),
      h('p', { class: 'muted small', text: 'Touche un nombre pour le découper, puis le même facteur au numérateur et au dénominateur.' }),
      h('p', { class: 'gname', html: t.kind === 'product' ? `${t.top[0]}/${t.bottom[0]} × ${t.top[1]}/${t.bottom[1]}` : `${t.top[0]}/${t.bottom[0]}` }),
      h('div', { class: 'gfrac' }, bubbles('top', top), h('div', { class: 'gline' }), bubbles('bottom', bottom)),
      h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg }),
      over ? h('button', { class: 'btn big', text: streak >= C.BLADE_STREAK ? 'Terminer' : 'Suivante', onclick: () => { if (streak >= C.BLADE_STREAK) return game.win('Tranché net !'); round++; load(); draw(); } })
        : h('button', { class: 'btn big', text: 'C’est irréductible', onclick: declare })));
  };
  load(); draw();
};

// ---------- Le miroir signe et inverse ----------
UI.screens.manipMirror = function (id, idx) {
  const h = UI.h, G = FracGames, C = CONFIG.FRAC_GAMES, game = UI.fracGame(id, idx);
  let timed = false, count = 0, card = G.mirror(), msg = '', ok = false, end = 0, timer = null;
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const left = () => Math.max(0, Math.ceil((end - Date.now()) / 1000));
  const intro = () => {
    stop();
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'prompt', text: `Réussis ${C.MIRROR_STREAK} transformations d’affilée.` }),
      h('p', { text: 'Opposé : on change le signe (la somme vaut 0). Inverse : on retourne la fraction, le signe reste (le produit vaut 1).' }),
      h('button', { class: 'choice' + (timed ? ' selected' : ''), 'aria-pressed': String(timed), text: `${timed ? '☑' : '☐'} ⏱ Chrono ${C.MIRROR_SECONDS} s`, onclick: () => { timed = !timed; intro(); } }),
      h('button', { class: 'btn big', text: 'Commencer', onclick: start })));
  };
  const start = () => {
    count = 0; msg = ''; card = G.mirror(); stop(); draw();
    if (timed) {
      end = Date.now() + 1000 * C.MIRROR_SECONDS; draw();
      // le décompte s'arrête de lui-même si l'on quitte l'écran
      timer = setInterval(() => { const el = document.getElementById('mirror-time'); if (!el) return stop(); el.textContent = `⏱ ${left()} s`; if (!left()) timeUp(); }, 250);
    }
  };
  const timeUp = () => {
    stop();
    UI.refresh(h('div', { class: 'lp' }, game.head(), h('p', { class: 'prompt', text: `Temps écoulé : ${count} / ${C.MIRROR_STREAK}.` }),
      h('button', { class: 'btn big', text: 'Recommencer', onclick: start }), h('button', { class: 'btn alt', text: 'Changer de mode', onclick: intro })));
  };
  const pick = move => {
    if (timed && !left()) return timeUp();
    const good = G.MOVES.find(m => m[0] === card.answer)[1];
    ok = move === card.answer;
    if (ok) { count++; msg = '✅ Exact !'; }
    else { count = 0; msg = `❌ De ${card.from} à ${card.to}, c’était : ${good}. La série repart à 0.`; }
    if (count >= C.MIRROR_STREAK) { stop(); return game.win('Aucun reflet ne t’échappe !'); }
    card = G.mirror(card); draw();
  };
  const draw = () => {
    UI.refresh(h('div', { class: 'lp' }, game.head(),
      h('p', { class: 'count', text: `D’affilée : ${count} / ${C.MIRROR_STREAK}` }),
      timed ? h('p', { class: 'gtime', id: 'mirror-time', text: `⏱ ${left()} s` }) : null,
      h('p', { class: 'muted small', text: 'Carte de départ' }), h('div', { class: 'gcard', html: card.from }),
      h('p', { class: 'muted small', text: 'Carte à obtenir' }), h('div', { class: 'gcard goal', html: card.to }),
      h('div', { class: 'g-row three', role: 'group', 'aria-label': 'Quelle transformation ?' }, G.MOVES.map(([k, label]) => h('button', { class: 'btn alt', text: label, onclick: () => pick(k) }))),
      h('p', { class: 'msg ' + (ok ? 'ok' : 'ko'), role: 'status', text: msg })));
  };
  intro();
};
