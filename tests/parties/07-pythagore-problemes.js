// --- Mini-problèmes de Poerava et Teva (js/2-stories.js) : énoncés recalculés depuis le texte, décision juste, aides, écran ---
{ const S = T.Stories, C = T.Chapters, UI = T.UI, flat = s => String(s).replace(/[\u00a0\u202f]/g, ' '), nums = s => [...flat(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1').matchAll(/\d+(?:,\d+)?/g)].map(m => +m[0].replace(',', '.')), near = (a, b) => Math.abs(a - b) < 1e-9, mots = s => flat(s).replace(/<[^>]+>/g, ' ');
  // Réponses attendues, recalculées à partir des nombres de l'énoncé seulement : [décision, nombre à écrire, étapes]
  const WANT = {
    raccourci: ([a, b]) => { const d = Math.hypot(a, b); return [0, a + b - d, [a + b, d]]; },
    sauvetage: ([a, b, v, w]) => { const d = Math.hypot(a, b), run = a / v + b / w, sw = d / w; return [run < sw ? 1 : 0, Math.abs(run - sw), [run, d, sw]]; },
    balise: ([R, a, b]) => { const d = Math.hypot(a, b); return [d <= R ? 0 : 1, d, [d * d, d]]; },
    nuit: ([a, b, v, t]) => { const d = Math.hypot(a, b); return [d <= v * t ? 0 : 1, d, [d, v * t]]; },
    mouillage: ([p, c, r]) => { const x = Math.sqrt(c * c - p * p); return [x >= r ? 0 : 1, x, [c * c - p * p, x]]; },
    abri: ([a, b, d]) => { const c = Math.hypot(a, b); return [near(c, d) ? 0 : 1, c, [a * a + b * b, d * d]]; },
    enclos: ([F, ...r]) => { const A = [r[0] * r[1], r[2] * r[3], r[4] * r[5]], v = Math.max(...A); return [[0, 2, 4].every(i => 2 * (r[i] + r[i + 1]) === F) && A.filter(x => x === v).length === 1 ? A.indexOf(v) : 'perdu', v, A]; },
    plages: ([L, n, M, m]) => { const a = 100 * n / L, b = 100 * m / M; return [(a > b) === (n > m) ? 'pas de piège' : a > b ? 0 : 1, Math.max(a, b), [a, b]]; },
    seau: (_, s) => { const { a, b, d, P } = s.scene, D = P.map(p => Math.hypot(a, p) + Math.hypot(b, d - p)), v = Math.min(...D), x = P[D.indexOf(v)]; let best = 0; for (let p = 0; p <= d; p += 0.25) if (Math.hypot(a, p) + Math.hypot(b, d - p) < Math.hypot(a, best) + Math.hypot(b, d - best)) best = p; return [best === x ? D.indexOf(v) : 'pas le minimum', 10 * x, [a, x]]; },
    // Simulation : la pirogue fait ses trajets un par un
    traversees: ([p, n, d, lim]) => { let left = n, t = 0, go = 0; while (left > 0) { left -= p - 1; go++; t += d; if (left > 0) t += d; } return [t <= lim ? 0 : 1, t, [p - 1, go, go - 1]]; },
    eau: ([j, n, l, r, S]) => { const v = n * l * (j + r); return [v <= S ? 0 : 1, v, [j + r, n * l]]; },
    passe: ([c, , e, , t, lim]) => { const v = c * e * t; return [v <= lim ? 0 : 1, v, [c * e, v]]; },
    compter: ([M, O, f, lim]) => { const v = M / (f / O); return [v < lim ? 0 : 1, v, [O / f, v]]; },
    bassin: ([lim, a, b, h, q]) => { const V = a * b * h, v = V * 1000 / q; return [v <= lim ? 0 : 1, v, [V, V * 1000]]; },
    recepteurs: ([D, a, b]) => [a + b >= D && a + D >= b && b + D >= a ? 0 : 1, D - a, [a + b, D - a]],
    courant: ([d, v, c, c2, H, m]) => { const u = d / (v + c) * 60, w = d / (v - c) * 60; return [c === c2 && u + w <= H * 60 + (m || 0) ? 0 : 1, u + w, [v + c, u, v - c, w]]; },
    mat: ([a, b, lim]) => { let v = 1; while (v % a || v % b) v++; return [v <= lim ? 0 : 1, v, [3 * a, 2 * b]]; },
    rocher: (_, s) => { const g = [...flat(s.text).matchAll(/([−+]?)(\d+(?:,\d+)?) m/g)].map(m => (m[1] === '−' ? -1 : 1) * m[2].replace(',', '.')), v = g[1] - g[0]; return [v >= g[2] ? 0 : 1, v, [-g[0], Math.abs(g[1])]]; },
    // Tous les achats possibles sont essayés
    lampes: ([N, s, ps, l, pl], q) => { const A = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) if (i * s + j * l >= N) A.push([i * ps + j * pl, i && j ? 2 : i ? 0 : 1]); const m = t => Math.min(...A.filter(x => x[1] === t).map(x => x[0])), M = [m(0), m(1), m(2)], v = Math.min(...M); return [M.filter(x => x === v).length === 1 ? M.indexOf(v) : 'égalité', v, M]; },
    sable: ([c, s, C, S]) => { const k = C * C / (c * c); return [S >= k * s ? 0 : 1, k * s, [k, k * s]]; },
    forces: ([P, lim], s) => { const f = [...s.text.matchAll(/un (tiers|quart|cinquième)/g)].map(m => ({ tiers: 3, quart: 4, 'cinquième': 5 }[m[1]])), low = P * (f[0] - 1) / f[0], v = low * (f[1] + 1) / f[1]; return [v >= lim ? 0 : 1, v, [low, low / f[1]]]; },
    phare: ([a, b, c, D], s) => { const n = { 'troisième': 3, 'quatrième': 4, 'cinquième': 5, 'sixième': 6 }[/Le (\S+) éclat arrive/.exec(flat(s.text))[1]], ok = [a, b, c].filter(x => x * (n - 1) === D); return [ok.length === 1 && [a, b, c].includes(D / n) && s.text.includes('<strong>au premier éclat</strong>') ? [a, b, c].indexOf(ok[0]) : 'phare', ok[0], [n - 1]]; },
    routes: ([a, v, b, w]) => { const A = a / v * 60, B = b / w * 60; return [a < b && A !== B ? (A < B ? 0 : 1) : 'égalité', Math.min(A, B), [A, B]]; },
    voiles: ([A, B, a, b, n]) => { const v = A * B / (a * b / 2); return [Number.isInteger(A / a) && Number.isInteger(B / b) ? (n <= v ? 0 : 1) : 'chutes', v, [2, v / 2]]; } };
  for (const k of Object.keys(S.INFO)) { let ko = null; const seen = new Set(), dec = new Set();
    for (let i = 0; i < 1200 && !ko; i++) { const q = S.question(k), s = q.story, n = nums(s.text), D = s.asks.find(x => x.c), N = s.asks.find(x => !x.c), [d, v, st] = WANT[k](n, s), all = JSON.stringify(q); seen.add(s.text + JSON.stringify(s.scene)); dec.add(D.a);
      if (D.a !== d || Math.abs(N.v - v) > 1e-6 || Math.round(N.v * 100) !== +(N.v * 100).toFixed(6)) ko = ['réponse', s.text, D.a, d, N.v, v];
      if (s.steps.length !== st.length || s.steps.some((x, j) => Math.abs(x[2] - st[j]) > 1e-6)) ko = ['étapes', s.steps, st];
      if (q.choices.length !== 4 || new Set(q.choices).size !== 4 || q.answerIndex < 0 || /NaN|undefined|null|\$\{/.test(all) || !(N.v > 0)) ko = ['choix', q.choices];
      if ((k === 'voiles' ? /aire|moitié/i : /triangle|hypoténuse|Pythagore|symétri|multiple|volume|proportion|intervalle/i).test(s.text + s.asks.map(x => x.t).join())) ko = ['l’énoncé donne la méthode', s.text];
      if (/NaN|undefined/.test(UI._methodBarInner({ m: 'draw', story: { ...s.scene, tri: 1 } }) + S.alt(s.scene) + S.alt({ ...s.scene, tri: 1 }))) ko = ['dessin'];
      if (/\?/.test(UI._methodBarInner({ m: 'draw', story: s.scene })) || /sthyp/.test(k === 'mouillage' ? '' : UI._methodBarInner({ m: 'draw', story: s.scene }))) ko = ['le premier dessin montre déjà le triangle'];
      const g = s.asks.map(x => (x.c ? x.a : x.v)); if (!S.right(s, g) || S.right(s, s.asks.map(x => (x.c ? (x.a + 1) % x.c.length : x.v))) || S.right(s, s.asks.map(x => (x.c ? x.a : x.v + 1))) || S.said(s, g) !== q.choices[q.answerIndex]) ko = ['correction', g];
      // Égalités de la correction
      for (const line of s.sol.join('<br>').split('<br>')) { const m = mots(line).replace(/^.*: /, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').split(' = ').map(t => t.trim().replace(/\.$/, '').replace(/ (m|km|s)$/, '')); const ev = t => (/^[\d√²,+−×÷ ]+$/.test(t) ? Function(`return ${t.replace(/,/g, '.').replace(/√([\d.]+)/g, 'Math.sqrt($1)').replace(/([\d.]+)²/g, '($1**2)').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)() : null);
        for (let j = 0; j + 1 < m.length; j++) { const a = ev(m[j]), b = ev(m[j + 1]); if (a !== null && b !== null && Math.abs(a - b) > 1e-6) ko = ['calcul écrit', line]; } } }
    const L = C.lessonOf({ story: k }); if (!L || L.L.id !== S.INFO[k].les[0]) ko = ['leçon', k];
    check(`mini-problème ${k} : réponse recalculée, aides justes, énoncé sans la méthode, au moins 6 tirages`, !ko && seen.size >= 6 && dec.size === (k === 'raccourci' ? 1 : ['enclos', 'seau', 'lampes', 'phare'].includes(k) ? 3 : 2), JSON.stringify(ko) + seen.size + [...dec]); }

  const tale = l => l.filter(q => q.story).length, run = (lid, o) => Array.from({ length: 30 }, () => C.series('pyth', [lid], 10, o));
  check('mini-problèmes : un au plus par série, séries de 10, de la bonne leçon', ['py5', 'py6', 'py7', 'py8', 'py9'].every(l => { const r = run(l, { story: true }); return r.every(s => s.length === 10 && tale(s) <= 1 && s.every(q => !q.story || S.INFO[q.story.k].les.includes(l))) && r.filter(tale).length > 20; }));
  check('mini-problèmes : pas ailleurs (autres leçons, « Je connais déjà », travail à la maison, évaluation)', ['py1', 'py4', 'py10', 'py11'].every(l => !run(l, { story: true }).some(tale)) && !run('py9').some(tale) && ![...Array(30)].some(() => tale(C.placement('pyth', 'py9'))) && ![...Array(20)].some(() => { T.Evaluation.start('pyth'); const n = tale(T.Evaluation.cur.qs); T.Evaluation.cur = null; return n; }));
  check('mini-problèmes : un au plus dans « Mes 5 minutes »', [...Array(60)].every(() => tale(T.Daily.questions(['pyth:py5', 'pyth:py9'])) <= 1));
  { const two = Object.keys(S.INFO).filter(k => S.INFO[k].ch !== 'pyth'), pairs = [...new Set(two.flatMap(k => S.INFO[k].les.map(l => S.INFO[k].ch + ':' + l)))].map(p => p.split(':')), many = (c, l, o) => Array.from({ length: 20 }, () => C.series(c, [l], 10, o)); let ko = null;
    for (const [c, l] of pairs) { const r = many(c, l, { story: true }); if (r.some(s => s.length !== 10 || tale(s) > 1 || s.some(q => q.story && !S.INFO[q.story.k].les.includes(l))) || r.filter(tale).length < 10 || many(c, l).some(tale) || [...Array(10)].some(() => tale(C.placement(c, l)))) ko = ko || [c, l]; }
    for (const c of new Set(pairs.map(p => p[0]))) for (let i = 0; i < 8; i++) { T.Evaluation.start(c); if (tale(T.Evaluation.cur.qs)) ko = ko || [c, 'évaluation']; T.Evaluation.cur = null; }
    check('mini-problèmes de 6e et 5e : dans les séries de leurs 19 leçons (un au plus), nulle part ailleurs', pairs.length === 19 && !ko, JSON.stringify([pairs.length, ko])); }

  // Écran : réussir seul, réussir avec les trois coups de pouce, se tromper deux fois
  const btn = t => fakeRoot.find(e => e.tagName === 'button' && e.text.trim() === t)[0], tap = t => { const b = btn(t); if (!b) throw Error('bouton absent : ' + t); b.onclick(); };
  const type = (v) => { for (const c of S._n(v).replace(/[^\d,]/g, '')) tap(c); tap('Valider'); }, go = k => { const q = S.question(k); T.Session.start({ questions: [q] }); UI.go('session'); return q.story; }, give = (s, x, ok) => { if (x.c) tap(x.c[ok ? x.a : (x.a + 1) % x.c.length]); else type(ok ? x.v : x.v + 1); };
  let ko = null; try { for (const k of Object.keys(S.INFO)) {
    let s = go(k); for (const x of s.asks) give(s, x, true); if (!fakeRoot.text.includes('Bravo') || fakeRoot.text.includes('avec un coup de pouce') || !fakeRoot.text.includes(s.idea) || T.Session.summary().ok !== 1) ko = [k, 'seul'];
    s = go(k); tap('💡 Un coup de pouce'); if (!fakeRoot.text.includes(s.hint)) ko = [k, 'aide 1']; tap('💡 Voir le schéma'); tap('💡 Les étapes');
    for (const x of s.steps) { if (!fakeRoot.text.includes(x[0])) ko = [k, 'étape', x[0]]; type(x[2]); } for (const x of s.asks) give(s, x, true); if (!fakeRoot.text.includes('avec un coup de pouce') || T.Session.summary().ok !== 1) ko = [k, 'aidé'];
    s = go(k); for (const x of s.asks) give(s, x, false); if (!fakeRoot.text.includes('Pas encore')) ko = [k, '2e essai']; for (const x of s.asks) give(s, x, false); if (!fakeRoot.text.includes('Pas tout à fait') || T.Session.summary().ok !== 0) ko = [k, 'raté'];
  } } catch (e) { ko = e.stack; }
  check('mini-problèmes : écran (seul, trois coups de pouce, deuxième essai)', !ko, JSON.stringify(ko)); 
  // « Les aventures » : réussites gardées, sauvegarde, code de reprise, écran
  { const A = T.Adventures, R = T.Recovery, st = T.getState(), ks = Object.keys(S.INFO);
    check('aventures : 24 problèmes, 12 par personnage, 6 en 6e, 3 en 5e et en 4e', ks.length === 24 && ['a', 'b'].every(w => A.list(w).map(k => S.INFO[k].g).join() === '1,1,1,1,1,1,2,2,2,3,3,3') && ks.every(k => S.INFO[k].les.every(l => T.CHAPTERS[S.INFO[k].ch].course.find(x => x.id === l).level === ['6e', '5e', '4e'][S.INFO[k].g - 1])));
    check('aventures : chaque problème est dans la liste du code de reprise, l’ordre ne change jamais', ks.every(k => R.STORIES.includes(k)) && R.STORIES.slice(0, 24).join() === 'raccourci,sauvetage,balise,nuit,mouillage,abri,enclos,plages,seau,traversees,eau,passe,compter,bassin,recepteurs,courant,mat,rocher,lampes,sable,forces,phare,routes,voiles');
    st.stories = {}; A.win('eau', false); A.win('eau', true); A.win('eau', false); A.win('inconnu', true); check('aventures : la meilleure réussite est gardée', JSON.stringify(st.stories) === '{"eau":2}' && A.count('b') === 1 && A.count('a') === 0 && A.count() === 1);
    check('aventures : sauvegarde v25', JSON.stringify(T.Storage.migrate({ version: 24 }).stories) === '{}' && JSON.stringify(T.Storage.migrate({ version: 25, stories: { eau: 1, passe: 2, mat: 7, zzz: 1 } }).stories) === '{"eau":1,"passe":2}');
    const base = T.Storage.migrate(null), short = R.encode(base); base.stories = { raccourci: 2, rocher: 1, mat: 1 }; base.storyDays = { raccourci: '2027-01-04', mat: '' }; base.hero.floor = 3; const back = R.parse(R.encode(base)).state;
    check('aventures : code de reprise (réussites, ⭐, problèmes comptés, stade)', JSON.stringify(back.stories) === '{"raccourci":2,"mat":1,"rocher":1}' && Object.keys(back.storyDays).sort().join() === 'mat,raccourci' && back.hero.floor === 3 && JSON.stringify(R.parse(short).state.stories) === '{}');
    { const day = (d, h = 12) => new Date(2027, 1, d, h).getTime(), days = () => JSON.stringify(st.storyDays); st.stories = {}; st.storyDays = {};   // 1er février 2027 : un lundi
      const r = [A.win('eau', false, day(1, 0)), A.win('eau', true, day(2)), A.win('mat', true, day(7, 23)), A.win('seau', true, day(7, 23)), A.left(day(7)), A.left(day(8, 0)), A.win('mat', false, day(8)), A.win('seau', false, day(8)), A.left(day(8))];
      check('aventures : deux nouveaux problèmes au plus comptent par semaine, du lundi au dimanche', r.join() === 'new,,new,later,0,2,,new,1' && days() === '{"eau":"2027-02-01","mat":"2027-02-07","seau":"2027-02-08"}' && A.counted() === 3 && A.stars() === 3, r.join() + days());
      const m = T.Storage.migrate({ version: 26, stories: { eau: 1, mat: 2, passe: 1 }, storyDays: { eau: '2027-02-01', mat: 'x', seau: '2027-02-01', passe: 4 } }), o = T.Storage.migrate({ version: 25, stories: { eau: 1, mat: 2 } });
      check('aventures : sauvegarde v26, réussites d’avant la règle toutes comptées', JSON.stringify(m.storyDays) === '{"eau":"2027-02-01","mat":""}' || JSON.stringify(m.storyDays) === '{"mat":"","eau":"2027-02-01"}', JSON.stringify(m.storyDays)); check('aventures : v25 → v26', Object.keys(o.storyDays).sort().join() === 'eau,mat'); st.storyDays = {}; }
    const n0 = st.sessions.length, B = (t) => fakeRoot.find(e => e.tagName === 'button' && e.text.includes(t))[0]; st.stories = {}; UI.advBack = null; UI.advG = 0; st.settings.grade = 4; UI.go('adventures', 'a'); check('aventures : classe de l’élève, ou la plus proche', B('Le raccourci') && !B('L’enclos')); B('6e').onclick(); check('aventures : choix de la classe', B('Les lampes') && !B('Le raccourci')); st.settings.grade = 1; UI.advG = 0; UI.go('adventures', 'a'); B('L’enclos').onclick(); const s = T.Session.current().story; for (const x of s.asks) give(s, x, true);
    const won = A.got('enclos') === 2; B('Retour aux aventures').onclick(); check('aventures : jouer depuis l’écran, réussite notée, pas de ligne dans l’historique des séries', won && UI.cur === 'adventures' && fakeRoot.text.includes('Poerava · 1 / 12') && st.sessions.length === n0); st.stories = {}; st.storyDays = {}; }
  UI.go('home'); }
