// --- Mini-problèmes de Poerava et Teva (js/2-stories.js) : énoncés recalculés depuis le texte, décision juste, aides, écran ---
{ const S = T.Stories, C = T.Chapters, UI = T.UI, flat = s => String(s).replace(/[\u00a0\u202f]/g, ' '), nums = s => [...flat(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1').matchAll(/\d+(?:,\d+)?/g)].map(m => +m[0].replace(',', '.')), near = (a, b) => Math.abs(a - b) < 1e-9, mots = s => flat(s).replace(/<[^>]+>/g, ' ');
  // Réponses attendues, recalculées à partir des nombres de l'énoncé seulement : [décision, nombre à écrire, étapes]
  const WANT = {
    raccourci: ([a, b]) => { const d = Math.hypot(a, b); return [0, a + b - d, [a + b, d]]; },
    sauvetage: ([a, b, v, w]) => { const d = Math.hypot(a, b), run = a / v + b / w, sw = d / w; return [run < sw ? 1 : 0, Math.abs(run - sw), [run, d, sw]]; },
    balise: ([R, a, b]) => { const d = Math.hypot(a, b); return [d <= R ? 0 : 1, d, [d * d, d]]; },
    nuit: ([a, b, v, t]) => { const d = Math.hypot(a, b); return [d <= v * t ? 0 : 1, d, [d, v * t]]; },
    mouillage: ([p, c, r]) => { const x = Math.sqrt(c * c - p * p); return [x >= r ? 0 : 1, x, [c * c - p * p, x]]; },
    abri: ([a, b, d]) => { const c = Math.hypot(a, b); return [near(c, d) ? 0 : 1, c, [a * a + b * b, d * d]]; } };
  for (const k of Object.keys(S.LESSONS)) { let ko = null; const seen = new Set(), dec = new Set();
    for (let i = 0; i < 1200 && !ko; i++) { const q = S.question(k), s = q.story, n = nums(s.text), D = s.asks.find(x => x.c), N = s.asks.find(x => !x.c), [d, v, st] = WANT[k](n), all = JSON.stringify(q); seen.add(s.text); dec.add(D.a);
      if (D.a !== d || Math.abs(N.v - v) > 1e-6 || Math.round(N.v * 100) !== +(N.v * 100).toFixed(6)) ko = ['réponse', s.text, D.a, d, N.v, v];
      if (s.steps.length !== st.length || s.steps.some((x, j) => Math.abs(x[2] - st[j]) > 1e-6)) ko = ['étapes', s.steps, st];
      if (q.choices.length !== 4 || new Set(q.choices).size !== 4 || q.answerIndex < 0 || /NaN|undefined|null|\$\{/.test(all) || !(N.v > 0)) ko = ['choix', q.choices];
      if (/triangle|hypoténuse|Pythagore/i.test(s.text + s.asks.map(x => x.t).join())) ko = ['l’énoncé donne la méthode', s.text];
      if (/NaN|undefined/.test(UI._methodBarInner({ m: 'draw', story: { ...s.scene, tri: 1 } }) + S.alt(s.scene) + S.alt({ ...s.scene, tri: 1 }))) ko = ['dessin'];
      if (/\?/.test(UI._methodBarInner({ m: 'draw', story: s.scene })) || /sthyp/.test(k === 'mouillage' ? '' : UI._methodBarInner({ m: 'draw', story: s.scene }))) ko = ['le premier dessin montre déjà le triangle'];
      const g = s.asks.map(x => (x.c ? x.a : x.v)); if (!S.right(s, g) || S.right(s, s.asks.map(x => (x.c ? 1 - x.a : x.v))) || S.right(s, s.asks.map(x => (x.c ? x.a : x.v + 1))) || S.said(s, g) !== q.choices[q.answerIndex]) ko = ['correction', g];
      // Égalités de la correction
      for (const line of s.sol.join('<br>').split('<br>')) { const m = mots(line).replace(/^.*: /, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').split(' = ').map(t => t.trim().replace(/\.$/, '').replace(/ (m|km|s)$/, '')); const ev = t => (/^[\d√²,+−×÷ ]+$/.test(t) ? Function(`return ${t.replace(/,/g, '.').replace(/√([\d.]+)/g, 'Math.sqrt($1)').replace(/([\d.]+)²/g, '($1**2)').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)() : null);
        for (let j = 0; j + 1 < m.length; j++) { const a = ev(m[j]), b = ev(m[j + 1]); if (a !== null && b !== null && Math.abs(a - b) > 1e-6) ko = ['calcul écrit', line]; } } }
    const L = C.lessonOf({ story: k }); if (!L || L.L.id !== S.LESSONS[k][0]) ko = ['leçon', k];
    check(`mini-problème ${k} : réponse recalculée, aides justes, énoncé sans la méthode, au moins 6 tirages`, !ko && seen.size >= 6 && dec.size === (k === 'raccourci' ? 1 : 2), JSON.stringify(ko) + seen.size + [...dec]); }

  const tale = l => l.filter(q => q.story).length, run = (lid, o) => Array.from({ length: 30 }, () => C.series('pyth', [lid], 10, o));
  check('mini-problèmes : un au plus par série, séries de 10, de la bonne leçon', ['py5', 'py6', 'py7', 'py8', 'py9'].every(l => { const r = run(l, { story: true }); return r.every(s => s.length === 10 && tale(s) <= 1 && s.every(q => !q.story || S.LESSONS[q.story.k].includes(l))) && r.filter(tale).length > 20; }));
  check('mini-problèmes : pas ailleurs (autres leçons, « Je connais déjà », travail à la maison, évaluation)', ['py1', 'py4', 'py10', 'py11'].every(l => !run(l, { story: true }).some(tale)) && !run('py9').some(tale) && ![...Array(30)].some(() => tale(C.placement('pyth', 'py9'))) && ![...Array(20)].some(() => { T.Evaluation.start('pyth'); const n = tale(T.Evaluation.cur.qs); T.Evaluation.cur = null; return n; }));
  check('mini-problèmes : un au plus dans « Mes 5 minutes »', [...Array(60)].every(() => tale(T.Daily.questions(['pyth:py5', 'pyth:py9'])) <= 1));

  // Écran : réussir seul, réussir avec les trois coups de pouce, se tromper deux fois
  const btn = t => fakeRoot.find(e => e.tagName === 'button' && e.text.trim() === t)[0], tap = t => { const b = btn(t); if (!b) throw Error('bouton absent : ' + t); b.onclick(); };
  const type = (v) => { for (const c of S._n(v).replace(/[^\d,]/g, '')) tap(c); tap('Valider'); }, go = k => { const q = S.question(k); T.Session.start({ questions: [q] }); UI.go('session'); return q.story; }, give = (s, x, ok) => { if (x.c) tap(x.c[ok ? x.a : 1 - x.a]); else type(ok ? x.v : x.v + 1); };
  let ko = null; try { for (const k of Object.keys(S.LESSONS)) {
    let s = go(k); for (const x of s.asks) give(s, x, true); if (!fakeRoot.text.includes('Bravo') || fakeRoot.text.includes('avec un coup de pouce') || !fakeRoot.text.includes(s.idea) || T.Session.summary().ok !== 1) ko = [k, 'seul'];
    s = go(k); tap('💡 Un coup de pouce'); if (!fakeRoot.text.includes(s.hint)) ko = [k, 'aide 1']; tap('💡 Voir le schéma'); tap('💡 Les étapes');
    for (const x of s.steps) { if (!fakeRoot.text.includes(x[0])) ko = [k, 'étape', x[0]]; type(x[2]); } for (const x of s.asks) give(s, x, true); if (!fakeRoot.text.includes('avec un coup de pouce') || T.Session.summary().ok !== 1) ko = [k, 'aidé'];
    s = go(k); for (const x of s.asks) give(s, x, false); if (!fakeRoot.text.includes('Pas encore')) ko = [k, '2e essai']; for (const x of s.asks) give(s, x, false); if (!fakeRoot.text.includes('Pas tout à fait') || T.Session.summary().ok !== 0) ko = [k, 'raté'];
  } } catch (e) { ko = e.stack; }
  check('mini-problèmes : écran (seul, trois coups de pouce, deuxième essai)', !ko, JSON.stringify(ko)); UI.go('home'); }
