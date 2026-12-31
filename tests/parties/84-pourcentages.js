// --- Pourcentages (audit du 31/12/2026) : réponses recalculées depuis l'énoncé seul, une erreur trouvée = un test
{ const C = T.Chapters, CH = T.CHAPTERS.pct, L = CH.course, N = 400, num = s => parseFloat(String(s).replace(/<[^>]+>/g, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(',', '.')), nums = s => (s.replace(/<em>.*?<\/em>/g, '').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/\d+(?:,\d+)?/g) || []).map(num);
  const near = (a, b) => Math.abs(a - b) < 1e-6, sg = (t, i) => (/augmente|hausse/.test(t.split('.')[0].split(' puis ')[i]) ? 1 : -1), g2 = p => { const [a, b] = nums(p); return (1 + sg(p, 0) * a / 100) * (1 + sg(p, 1) * b / 100); };
  // Résultat attendu, lu dans l'énoncé
  const RE = {
    cent: p => { const [a, n] = nums(p); return a * n / 100; }, one: p => { const n = nums(p), pc = num(/(\d+) %/.exec(p)[1]); return pc * n.find((x, i) => x !== pc || n.indexOf(x) !== i) / 100; }, of: p => { const [a, n] = nums(p); return a * n / 100; },
    up: p => { const [b, t] = nums(p); return b * (1 + t / 100); }, down: p => { const [b, t] = nums(p); return b * (1 - t / 100); }, back: p => { const [t, a] = nums(p); return a / (1 + t / 100); }, backdown: p => { const [t, a] = nums(p); return a / (1 - t / 100); },
    prop: p => { const [n, k] = nums(p); return k / n * 100; }, evolup: p => { const [d, a] = nums(p); return (a - d) / d * 100; }, evoldown: p => { const [d, a] = nums(p); return (d - a) / d * 100; },
    chain: g2, chaintaux: p => Math.abs(g2(p) - 1) * 100, town: p => { const [t, a] = nums(p); return a / (1 + t / 100); }, wild: p => { const [d, a] = nums(p.replace(/ en (1999|2016)/g, '')); return Math.round((d - a) / d * 100); }, fish: p => { const [x, y, t] = nums(p); return (x + y) * (1 - t / 100); }
  };
  check('pourcentages : chaque modèle de coefficient a sa vérification', T.CoefKit.KINDS.join() === Object.keys(RE).join());
  for (const [k, f] of Object.entries(RE)) for (const o of ['town', 'wild', 'fish'].includes(k) ? [undefined, { exam: true }] : [undefined]) {
    let ko = null; const seen = new Set(), rank = [0, 0, 0, 0];
    for (let i = 0; i < N; i++) { const q = C.make({ coef: k, o }), v = q.choices.map(num), w = f(q.prompt), r = q.answerIndex; seen.add(q.prompt); rank[[...v].sort((a, b) => a - b).indexOf(v[r])]++;
      if (!near(w, q.val) || !near(v[r], q.val) || new Set(v).size !== 4 || v.filter(x => near(x, w)).length !== 1 || v.some(x => !(x > 0)) || /NaN|undefined|\d\.\d|(?<![\d,])(?!1999|20[012]\d)\d{4}/.test([q.prompt, q.explain, ...q.choices, ...(q.subs || []).flatMap(s => [s.t, s.e])].join(' '))) ko = [q.prompt, q.choices, w];
      if (Number.isInteger(q.val) && v.some(x => !Number.isInteger(x))) ko = ['seule valeur entière', q.prompt, q.choices];
      if (q.subs && !near(q.subs[q.subs.length - 1].v, q.val)) ko = ['étapes', q.prompt]; }
    check(`pourcentages ${k}${o ? ' (brevet)' : ''} : réponse juste, une seule bonne, au moins 15 énoncés, place variée`, !ko && (o || seen.size >= 15 && Math.max(...rank) < N * 0.65), JSON.stringify([ko, seen.size, rank])); }
  for (const s of [{ mk: 'part', op: 'of' }, { mk: 'part', op: 'plus' }, { mk: 'part', op: 'minus' }, { mk: 'whole' }, { mk: 'chain' }]) { const rank = [0, 0, 0, 0]; for (let i = 0; i < N; i++) { const q = C.make(s), v = q.choices.map(num); rank[[...v].sort((a, b) => a - b).indexOf(v[q.answerIndex])]++; } check(`pourcentages ${s.mk} ${s.op || ''} : la place de la bonne réponse varie`, Math.max(...rank) < N * 0.65, rank.join()); }
  for (let i = 0, ko = null; i < N; i++) { const p = C.make({ coef: 'prop' }).prompt, m = /classe de (\d+)/.exec(p); if (m && +m[1] > 35) ko = p; if (i === N - 1) check('pourcentages : une classe a 35 élèves au plus', !ko, ko); }
  // Évaluation de chaque classe : 10 questions, rien au-dessus de la classe, leçons de la classe toutes travaillées
  for (const g of [1, 2, 3, 4]) { const S = C.evalSpecs('pct', g), at = S.map(s => C.lessonOf(C.make(s).ref)), own = L.filter(x => x.level && C.minGrade(x) === g && !T.BREVET.pct.includes(x.id)).map(x => x.id), got = new Set(at.map(x => x && x.L.id));
    check(`pourcentages : évaluation ${T.CONFIG.GRADE_LABELS[g - 1]} à son niveau`, S.length === 10 && at.every(x => x && C.minGrade(x.L) <= g) && own.every(id => got.has(id)), [...got].join() + ' / ' + own.join()); }
  check('pourcentages : une question de 6e sur « Retrouver le tout »', C.evalSpecs('pct', 1).filter(s => s.mk === 'whole').length === 1);
  check('pourcentages : toute leçon a un exercice, aucune n’est facultative', L.filter(x => x.level).every(x => C.lessonSpecs(x).length && !x.optional));
  { let ko = null; for (let i = 0; i < N; i++) { const v = T.Games.voyageur(), t = v.story + v.steps.join(' ') + v.why, who = new Set(t.match(/Mako|Lina|Noa|Teva|Hina/g)); if (who.size > 1) ko = t; } check('voyageur : un seul prénom par histoire', !ko, ko); }
  { const txt = L.flatMap(x => x.pages.filter(p => p.t === 'cahier' || p.t === 'text').map(p => (p.html || '') + (p.lines || []).join(' '))).join(' '); check('pourcentages : formulations corrigées', !/4e-3e|« de » veut dire|démontrée sur un exemple|et non 25 parts/.test(txt)); }
  check('affichage : le nombre et son symbole restent ensemble', T.UI.fracs('un prix de 25 % et 1 200 €') === 'un prix de <span class="nb">25 %</span> et <span class="nb">1 200 €</span>'); }
