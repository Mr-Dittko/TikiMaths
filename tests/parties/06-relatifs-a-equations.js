// --- Nombres relatifs (5e) : générateurs, cours, évaluation, code de reprise ---
{ const RK = T.RelKit, C = T.Chapters, CH = T.CHAPTERS.rel, RL = CH.course, st = T.getState(), UI = T.UI;
  const num = s => parseFloat(String(s).replace(/−/g, '-').replace(/\+/g, '').replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
  for (const k of Object.keys(RK._build)) {
    let bad = null;
    for (let i = 0; i < 2000 && !bad; i++) {
      const q = RK.question(k);
      if (q.choices.length !== 4 || new Set(q.choices).size !== 4 || !(q.answerIndex >= 0 && q.answerIndex < 4) || !q.explain || /NaN|undefined|Infinity/.test(JSON.stringify(q))) bad = q;
      else if (q.subs && q.subs.some(s => new Set(s.choices).size !== s.choices.length || s.choices.length < 2 || !(s.right >= 0))) bad = q;
    }
    check('relatifs ' + k + ' : choix distincts, sans NaN', !bad, JSON.stringify(bad));
  }
  // 4e : réponses recalculées à partir de l'énoncé, pas de signes collés, réponse non devinable
  { const ev = e => Function('return ' + e.replace(/⟦([^|]*)\|([^⟧]*)⟧/g, '(($1)/($2))').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\+(?=\d)/g, '').replace(/,/g, '.').replace(/- ?-/g, '- -'))();
    const signes = /[+−×÷] *[+−]\d/; let bad = null; const big = { product: 0, quotient: 0 }, seen = {};
    for (let i = 0; i < 4000 && !bad; i++) {
      for (const k of ['mult', 'product', 'quotient', 'priority']) {
        const q = RK.question(k), m = / : (.*)\.$/.exec(q.prompt); if (!m) continue;
        const v = ev(m[1]), right = num(q.choices[q.answerIndex]);
        if (Math.abs(v - right) > 1e-9 || signes.test(m[1])) bad = q;
        if (k in big && v && q.choices.some(c => Math.abs(num(c)) < Math.abs(v) - 1e-9)) big[k]++;
        if (k === 'mult' && m[1].includes('(−1)')) seen.un = true;
        if (k === 'product') { if (v === 0) seen.zero = true; if (m[1].split('×').length === 5) seen.cinq = true; if (v && m[1].split('−').length === 2) seen.seul = true; }
      }
      for (const k of ['translate4', 'nature']) { const q = RK.question(k); if (q.choices.concat(q.prompt).some(t => signes.test(t))) bad = q; }
      const t = RK.question('translate4'), x = num(/nombre (−?\d+)/.exec(t.prompt)[1]), st2 = /ajouter (−?\d+), puis multiplier le résultat par (−?\d+)/.exec(t.prompt), pr = /multiplier par (−?\d+), puis soustraire (−?\d+)/.exec(t.prompt);
      if (ev(t.choices[t.answerIndex]) !== (st2 ? (x + num(st2[1])) * num(st2[2]) : x * num(pr[1]) - num(pr[2]))) bad = t;
    }
    check('relatifs 4e : calculs justes, aucun signe collé', !bad, JSON.stringify(bad));
    check('relatifs 4e : une mauvaise réponse plus petite existe souvent (réponse non devinable)', big.product > 1000 && big.quotient > 1000, JSON.stringify(big));
    check('relatifs 4e : produit par −1, facteur 0, 5 facteurs, un seul négatif', seen.un && seen.zero && seen.cinq && seen.seul, JSON.stringify(seen)); }
  // 3e : réponses recalculées, pas de choix en deux paires ±
  { const ev = e => Function('return ' + e.replace(/⟦([^|]*)\|([^⟧]*)⟧/g, '(($1)/($2))').replace(/(\(?−?\d+\)?)²/g, (_, v) => v[0] === '(' ? `(${v}**2)` : `(${v.replace('−', '')}**2${''})`).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').replace(/\+(?=\d)/g, ''))();
    let bad = null;
    for (let i = 0; i < 4000 && !bad; i++) {
      const c = RK.question('combo'), m = / : (.*)\.$/.exec(c.prompt);
      if (Math.abs(ev(m[1]) - num(c.choices[c.answerIndex])) > 1e-9) bad = c;
      const s = RK.question('subst'), calc = s.subs[0].choices[s.subs[0].right].replace(/−\((−\d+)\)²/, '-(($1)*($1))').replace(/\((−\d+)\)²/, '(($1)*($1))');
      if (Math.abs(ev(calc) - num(s.choices[s.answerIndex])) > 1e-9) bad = s;
      for (const q of [c, s]) if (new Set(q.choices.map(x => Math.abs(num(x)))).size < 3) bad = q;
    }
    check('relatifs 3e : calculs justes, jamais deux paires opposées', !bad, JSON.stringify(bad)); }
  // Audit du 26/12/2026 : défauts corrigés, à ne pas voir revenir
  { let bad = null; const seen = { small: 0, big: 0, diff: 0, same: 0 }, lists = new Set(), dist = v => Math.abs(num(v)), ev = e => Function('return ' + e.replace(/−/g, '-').replace(/- ?-/g, '- -'))();
    for (let i = 0; i < 4000 && !bad; i++) {
      for (const k of ['add', 'chain']) { const q = RK.question(k); if ([q.prompt, ...q.choices].some(t => (t.includes('marque') ? false : /(^|[^\d,])[01](,\d+)? points/.test(t)))) bad = q; }
      const m = RK.question('mult', { int: true }), v = dist(m.choices[m.answerIndex]); if (m.choices.some(c => dist(c) > v)) seen.big++;
      const x = RK.question('extreme'), all = x.choices.map(num), r = all[x.answerIndex]; if (r !== (x.prompt.includes('grand') ? Math.max(...all) : Math.min(...all))) bad = x;
      const l = RK.question('rank'), up = / croissant/.test(l.prompt), vals = l.choices[l.answerIndex].split(/ [<>] /).map(num); lists.add(l.key); if (!vals.every((a, j) => !j || (up ? vals[j - 1] < a : vals[j - 1] > a))) bad = l;
      const p = RK.question('paren'), e = /^Dans (\d+ [−+] \(\d+ [−+] \d+\)),/.exec(p.prompt);
      if (e) { const change = ev(e[1]) !== ev(e[1].replace(/[()]/g, '')); if (p.choices[p.answerIndex] !== (change ? 'Oui : sans elles, le résultat change.' : 'Non : sans elles, le résultat est le même.')) bad = p; seen[change ? 'diff' : 'same']++; }
      for (const k of ['add', 'mult', 'product', 'quotient']) { const s = (RK.question(k).subs || []).find(y => /signe du|le signe/.test(y.t)); if (s && !/[Mm]ême signe|[Ss]ignes contraires|pair/.test(s.e)) bad = s; }
    }
    check('relatifs : accords, signe expliqué, plus grand et plus petit, rangement, parenthèses autour d’un calcul', !bad, JSON.stringify(bad));
    check('relatifs : produit d’entiers non devinable, listes à ranger variées', seen.big > 800 && lists.size > 300 && seen.diff > 200 && seen.same > 100, JSON.stringify([seen, lists.size]));
    check('relatifs : espaces insécables', RK.tie('Donc −4 > −9 ?') === 'Donc −4\u00a0>\u00a0−9\u00a0?' && RK.tie('5 − (−3)') === '5 −\u00a0(−3)');
    const refs = [...CH.eval, ...CH.evalByGrade[3], ...CH.evalByGrade[4]].flatMap(s => [].concat(s.rel)); check('relatifs : chaque modèle d’évaluation renvoie à une leçon', refs.every(k => C.lessonOf({ rel: k })) && C.lessonOf({ rel: 'extreme' }).L.id === 'r4');
    const l3 = CH.evalByGrade[4].flatMap(s => [].concat(s.rel)); check('relatifs : l’évaluation de 3e contient repère et programmes', ['coords', 'program'].every(k => l3.includes(k))); }
  // Leçon de brevet r18 : réponses des sujets, puis tout recalculé à partir de l'énoncé
  { const run = q => { let x = num(/nombre (−?\d+)/.exec(q.prompt)[1]); const x0 = x, vals = [];
      for (const s of /Programme : (.*?)\. Quel/.exec(q.prompt)[1].split(/, puis |, /)) { const n = num((/(−?\d+)$/.exec(s) || [0, 'NaN'])[1]);
        x = /carré/.test(s) ? x * x : /départ/.test(s) ? x - x0 : /multiplier/.test(s) ? x * n : /diviser/.test(s) ? x / n : /ajouter/.test(s) ? x + n : x - n; vals.push(x); } return vals; };
    let bad = null; const keys = {};
    for (const k of ['progLin', 'progSq', 'progSelf']) { keys[k] = new Set();
      for (let i = 0; i < 2000 && !bad; i++) { const q = RK.question(k), v = run(q); keys[k].add(q.key); if (v[v.length - 1] !== num(q.choices[q.answerIndex]) || q.subs.length !== v.length || q.subs.some((s, j) => num(s.choices[s.right]) !== v[j]) || !q.prompt.startsWith('Type brevet.')) bad = q; } }
    check('brevet r18 : résultat et étapes justes', !bad, JSON.stringify(bad));
    { const s = RK.question('progSelf', { exam: true }).subs; check('brevet r18 : une étape se lit sans l’énoncé', s[3].t.includes('on a 3,') && s[3].t.includes('départ (−2)')); }
    check('brevet r18 : au moins 20 tirages par modèle', Object.values(keys).every(s => s.size >= 20));
    check('brevet r18 : réponses des sujets (32, 40, 5)', [['progLin', 32], ['progSq', 40], ['progSelf', 5]].every(([k, r]) => { const q = RK.question(k, { exam: true }); return num(q.choices[q.answerIndex]) === r && run(q).pop() === r; }));
    check('brevet r18 : série « Type brevet »', C.series('rel', ['r18']).every(q => q.prompt.startsWith('Type brevet.'))); }
  // les quatre manipulations : une erreur ne compte pas, cinq réussites valident
  { const G = T.RelGames, btn = t => fakeRoot.find(n => n.tagName === 'button').find(b => b.text.trim() === t), M = () => st.chapters.rel.manip;
    st.chapters.rel.manip = {}; st.settings.grade = 4; UI.go('manip', 'rel'); check('menu relatifs : 4 jeux', CH.manip.length === 4 && CH.manip.every(m => fakeRoot.text.includes(m.title)));
    const keep = { axis: G.axis, plane: G.plane, move: G.move, square: G.square };
    const play = (screen, i, wrong, right) => { UI.go(screen, 'rel', i); wrong(); check(screen + ' : une erreur ne compte pas', fakeRoot.text.includes('❌') && fakeRoot.text.includes('0 / 5'));
      UI.go(screen, 'rel', i); for (let k = 0; k < 5; k++) { right(); btn(k < 4 ? 'Mission suivante' : 'Terminer').onclick(); } check(screen + ' : 5 réussites valident le jeu', M()['m' + i] === true && !/NaN|undefined/.test(fakeRoot.text)); };
    G.axis = () => ({ a: 1, text: 'A sur 1', why: 'ok' }); play('manipRelAxis', 0, () => btn('Valider').onclick(), () => { btn('+1').onclick(); btn('Valider').onclick(); });
    G.plane = () => ({ x: 1, y: -1, text: 'M' }); play('manipRelPlane', 1, () => btn('Valider').onclick(), () => { btn('→').onclick(); btn('↓').onclick(); btn('Valider').onclick(); });
    G.move = () => ({ a: 2, r: 1, text: 'm', why: 'ok' }); play('manipRelMove', 2, () => btn('Valider').onclick(), () => { btn('+1').onclick(); btn('Valider').onclick(); });
    G.square = () => ({ a: 3, inside: true, value: 9, choices: [9, -9, 6, -6], text: 'q', why: 'ok' }); play('manipRelSquare', 3, () => btn('−9').onclick(), () => btn('9').onclick());
    Object.assign(G, keep);
    let ok = true; for (let i = 0; i < 2000; i++) { const a = G.axis(), p = G.plane(), m = G.move(), q = G.square(); if (Math.abs(a.a) > 6 || !Number.isInteger(a.a * 2) || Math.abs(p.x) > 5 || Math.abs(m.r) > 12 || !m.r || new Set(q.choices).size !== 4 || !q.choices.includes(q.value)) ok = false; }
    check('relatifs : missions toujours faisables', ok); st.chapters.rel.manip = {}; }
  // bonnes réponses recalculées à partir de l'énoncé ou du dessin
  let wrong = null;
  for (let i = 0; i < 1500 && !wrong; i++) {
    const s = RK.question('sub'), m = /\(([+−][\d,]+)\) − \(([+−][\d,]+)\)/.exec(s.prompt);
    if (Math.abs(num(s.choices[s.answerIndex]) - (num(m[1]) - num(m[2]))) > 1e-9) wrong = s;
    const r = RK.question('read'); if (num(r.choices[r.answerIndex]) !== r.figure.axis.pts[0].x) wrong = r;
    const p = RK.question('place'), x = num(p.prompt.split('abscisse ')[1]); if (p.figure.axis.pts[p.answerIndex].x !== x) wrong = p;
    const c = RK.question('coords'), M = c.figure.plane.pts[0], xy = c.choices[c.answerIndex].slice(1, -1).split(' ; ').map(num); if (xy[0] !== M.x || xy[1] !== M.y) wrong = c;
    const ch = RK.question('chain');
    if (ch.prompt.startsWith('Calcule')) { const v = ch.prompt.slice(10, -1).replace(/([−+]) /g, '$1').split(' ').reduce((a, t) => a + num(t), 0); if (Math.abs(v - num(ch.choices[ch.answerIndex])) > 1e-9) wrong = ch; }
  }
  check('relatifs : bonnes réponses recalculées', !wrong, JSON.stringify(wrong));
  check('relatifs : 18 leçons (5e, 4e, 3e) avec exercices, puis la fiche mémo', RL.length === 19 && RL[18].id === 'rm' && RL.slice(0, 18).every((L, i) => L.id === 'r' + (i + 1) && L.level === (i < 10 ? '5e' : i < 15 ? '4e' : '3e')) && C.seriesLessons('rel').length === 18);
  check('relatifs : la fiche mémo a une ligne courte par leçon', RL[18].pages.flatMap(p => p.parts).map(x => x.lid).join() === RL.slice(0, 18).map(L => L.id).join() && RL[18].pages.every(p => p.parts.every(x => x.html.length <= 80)));
  check('relatifs : séries de 10 questions', RL.slice(0, 18).every(L => C.series('rel', [L.id]).length === 10));
  for (const L of RL.slice(0, 18)) {
    check(`${L.id} : objectif, piège, texte à trous, bilan, vérification`, L.pages[0].k === 'goal' && ['cloze', 'cahier'].every(t => L.pages.some(p => p.t === t)) && L.pages.some(p => p.k === 'trap') && L.pages[L.pages.length - 1].title === 'Je vérifie');
    L.pages.forEach((pg, i) => {
      if (pg.t === 'cloze') check(`${L.id} p${i + 1} : texte à trous cohérent`, pg.parts.every(x => x.ex && Object.entries(x.blanks).every(([k, w]) => x.text.includes(`{{${k}}}`) && !x.distract.includes(w))));
      if (pg.t === 'quiz') for (const q of pg.qs) check(`${L.id} quiz « ${q.p.slice(0, 30)} »`, q.c.length === 4 && new Set(q.c).size === 4 && [].concat(q.a).every(a => a >= 0 && a < 4) && !!q.e);
      st.chapters.rel.pos = {}; UI.go('courseLesson', 'rel', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page'), fakeRoot.text.slice(0, 80));
    });
  }
  for (let g = 1; g <= 4; g++) { st.settings.grade = g; const e = T.Evaluation.start('rel'); check('relatifs : évaluation de la classe, 10 questions (classe ' + g + ')', e.qs.length === 10 && e.qs.every(q => q.ref.rel) && e.qs.some(q => q.ref.rel === 'quotient') === (g >= 3) && e.qs.some(q => q.ref.rel === 'subst') === (g === 4)); }
  T.Evaluation.cur = null; st.settings.grade = 4; st.chapters.rel.pos = {};
  for (const v of ['chapter', 'cours', 'manip', 'serie', 'cahierBook']) { UI.go(v, 'rel'); check('relatifs : écran ' + v, fakeRoot.text.length > 20 && !/NaN|undefined/.test(fakeRoot.text)); }
  const R = T.Recovery, base = T.Storage.migrate(null); base.chapters.rel.course = { r1: true, r10: true }; base.chapters.rel.cahier = { r2: true };
  const v4 = R.encode(base), back = R.parse(v4);
  check('code court : relatifs gardés', back.ok && back.state.chapters.rel.course.r1 && back.state.chapters.rel.course.r10 && !back.state.chapters.rel.course.r2 && back.state.chapters.rel.cahier.r2 && R.isShort(v4), v4);
  check('code court : la liste des relatifs couvre le cours', RL.every(l => R.CH.rel.course.includes(l.id) && R.CH.rel.cahier.includes(l.id)));
}
});
// Réponse écrite : lecture de l'expression et jugement
{ const W = T.LitWrite, S = (s, mode, target, x) => W.check(s, { mode, target, ...x }).state;
  const cases = [['8x', 'expand', '8x', 'ok'], ['3x + 5x', 'expand', '8x', 'unreduced'], ['8x²', 'expand', '8x', 'wrong'], ['8x +', 'expand', '8x', 'bad'], ['x8', 'expand', '8x', 'bad'], ['10 + 6x', 'expand', '6x + 10', 'ok'],
    ['2(x + 4)', 'expand', '2x + 8', 'unreduced'], ['4 × x + 8', 'equal', '4 × x + 8', 'ok'], ['4x+8', 'equal', '4 × x + 8', 'ok'], ['a×8+b', 'short', '8a + b', 'unreduced'], ['b + 8a', 'short', '8a + b', 'ok'], ['8a + 1b', 'short', '8a + b', 'unreduced'],
    ['3xx+5(x+1)', 'short', '3x² + 5(x + 1)', 'unreduced'], ['3x²+5(x+1)', 'short', '3x² + 5(x + 1)', 'ok'], ['(x+11)(x−11)', 'max', '(x − 11)(x + 11)', 'ok'], ['4(2x−3)(2x+3)', 'product', '(4x − 6)(4x + 6)', 'ok'], ['4(4x²−9)', 'product', '(4x − 6)(4x + 6)', 'unreduced'], ['a²−9', 'product', '(a − 3)(a + 3)', 'unreduced'], ['(x−11)²', 'max', '(x − 11)(x + 11)', 'wrong'], ['x² − 121', 'max', '(x − 11)(x + 11)', 'unreduced'],
    ['2(3x²−5x)', 'max', '2x(3x − 5)', 'unreduced'], ['x(6x−10)', 'max', '2x(3x − 5)', 'unreduced'], ['2x(3x−5)', 'max', '2x(3x − 5)', 'ok'], ['4(−2x−1)', 'strict', '−4(2x + 1)', 'unreduced'], ['−4(2x+1)', 'strict', '−4(2x + 1)', 'ok'], ['5×(x+2)', 'strict', '5(x + 2)', 'ok'],
    ['62×58', 'num', '3596', 'unreduced'], ['3596', 'num', '3596', 'ok'], ['−12', 'num', '−12', 'ok'], ['8,5', 'num', '8,5', 'ok'], ['x(x+6)', 'simple', 'x(x + 6)', 'ok'], ['x²+6x', 'simple', 'x(x + 6)', 'ok'], ['(x+3)²−9', 'simple', 'x(x + 6)', 'unreduced'], ['8x−5x−3', 'open', '8x − 5x − 3', 'ok'], ['8x−(5x+3)', 'open', '8x − 5x − 3', 'unreduced']];
  const bad = cases.filter(([s, m, t, want]) => S(s, m, t) !== want).map(c => [...c, S(c[0], c[1], c[2])]);
  check('réponse écrite : juste, à terminer, fausse, illisible', !bad.length, JSON.stringify(bad));
  const c7 = { mode: 'expand', target: '8x', a: 3, b: 5, op: '+' };
  check('réponse écrite : indices de la leçon c7', /multiplié/.test(W.check('15x', c7).note) && /carré/.test(W.check('8x²', c7).note) && /sans le 1/.test(W.check('1x', { mode: 'expand', target: 'x' }).note) && !W.check('11x', { mode: 'expand', target: '11x' }).note && S('−3', 'num', '3', { sign: true }) === 'ok');
  let ko = null; const kinds = Object.keys(W.KINDS);
  for (const kind of kinds) for (let i = 0; i < 600 && !ko; i++) {
    const q = T.LitKit.question(kind), specs = [q.write, ...(q.subs || []).map(s => s.write)].filter(Boolean), { keys } = W.keys(q);
    if ((!q.write && !['w16b', 'z23c'].includes(kind)) || (q.write && q.write.target !== String(q.choices[q.answerIndex]))) ko = [kind, q];
    for (const w of specs) { const typed = w.target.replace(/\s/g, ''), tok = typed.match(/[a-z]²|./g);
      if (W.check(w.target, w).state !== 'ok' || !tok.every(k => keys.includes(k) || (k.length === 2 && keys.includes(k[0]) && keys.includes('²')))) ko = [kind, w, keys, W.check(w.target, w)]; }
  }
  check('réponse écrite : la bonne réponse est acceptée et peut se taper (20 leçons)', !ko, JSON.stringify(ko));
  check('réponse écrite : les deux « À toi » de 19 leçons', T.CHAPTERS.lit.course.filter(l => l.pages.filter(p => p.write).length === 2).length === 19); }
// Réponse écrite en nombres relatifs : la bonne réponse est acceptée et se tape au pavé + et −
{ const W = T.LitWrite; let ko = null; const done = new Set();
  for (const l of T.CHAPTERS.rel.course) for (const p of l.pages.filter(p => p.write)) for (let i = 0; i < 300 && !ko; i++) {
    const q = W.numbers(T.Chapters.make(p.spec)), specs = [q.write, ...(q.subs && p.stepQ ? q.subs.map(s => s.write) : [])].filter(Boolean);
    if (!specs.length) continue; done.add(l.id);
    const { keys } = W.keys(q);
    for (const w of specs) if (W.check(w.target, w).state !== 'ok' || ![...w.target.replace(/\s/g, '')].every(k => keys.includes(k)) || !keys.includes('+') || !keys.includes('−')) ko = [l.id, w, keys];
  }
  check('réponse écrite en relatifs : nombres, bonne réponse acceptée et tapable', !ko && done.size === 15, JSON.stringify(ko || [...done]));
  const w = { mode: 'num', target: '+7', plus: true };
  check('réponse écrite en relatifs : +7 et 7 acceptés, signe contraire refusé', W.check('+7', w).state === 'ok' && W.check('7', w).state === 'ok' && W.check('−7', w).state === 'wrong' && W.check('3+4', w).state === 'unreduced'); }
// Réponse écrite : calcul, écriture simplifiée, facteurs premiers
{ const W = T.LitWrite, S = (str, mode, target) => W.check(str, { mode, target }).state;
  const cases = [['(−6+9)×3', 'calc', '(−6 + 9) × 3', 'ok'], ['3×(9+(−6))', 'calc', '(−6 + 9) × 3', 'ok'], ['9', 'calc', '(−6 + 9) × 3', 'unreduced'], ['−6+9×3', 'calc', '(−6 + 9) × 3', 'wrong'], ['−6×3+9×3', 'calc', '(−6 + 9) × 3', 'unreduced'], ['−8×−3', 'calc', '−8 × (−3)', 'bad'],
    ['−4+6−2', 'bare', '−4 + 6 − 2', 'ok'], ['6−4−2', 'bare', '−4 + 6 − 2', 'ok'], ['0', 'bare', '−4 + 6 − 2', 'unreduced'], ['+6', 'bare', '+ 6', 'ok'], ['−(−6)', 'bare', '+ 6', 'unreduced'], ['−6', 'bare', '+ 6', 'wrong'],
    ['3×3×5', 'primes', '3 × 3 × 5', 'ok'], ['5×3²', 'primes', '3 × 3 × 5', 'ok'], ['9×5', 'primes', '3 × 3 × 5', 'unreduced'], ['45', 'primes', '3 × 3 × 5', 'unreduced'], ['3×5', 'primes', '3 × 3 × 5', 'wrong']];
  const bad = cases.filter(([s, m, t, want]) => S(s, m, t) !== want);
  check('réponse écrite : calcul, écriture simplifiée, facteurs premiers', !bad.length, JSON.stringify(bad.map(c => [...c, S(c[0], c[1], c[2])])));
  let ko = null; const done = new Set();
  for (const [ch, id] of [['rel', 'r8'], ['rel', 'r10'], ['rel', 'r15'], ['prop', 'p18'], ['frac', 'f16']]) for (const p of T.CHAPTERS[ch].course.find(l => l.id === id).pages.filter(p => p.write)) for (let i = 0; i < 300 && !ko; i++) {
    const q = W.numbers(T.Chapters.make(p.spec)), specs = [p.stepQ && q.subs ? null : q.write, ...(p.stepQ && q.subs ? q.subs.map(s => s.write) : [])].filter(Boolean);
    if (!specs.length) continue; done.add(id);
    const { keys } = W.keys(q);
    for (const w of specs) { const typed = w.target.replace(/\s/g, ''); if (W.check(typed, w).state !== 'ok' || ![...typed].every(k => keys.includes(k))) ko = [id, w, keys, W.check(typed, w)]; }
  }
  check('réponse écrite : lots B et C, bonne réponse acceptée et tapable', !ko && done.size === 5, JSON.stringify(ko || [...done])); }
// Calcul littéral : modèles (4 choix différents en VALEUR), leçons, évaluations, code de reprise
{ const K = T.LitKit, C = T.Chapters, CH = T.CHAPTERS.lit, L = CH.course, bad = [];
  // valeur d'une expression en x (ou a, n…), pour repérer deux choix égaux écrits différemment
  const val = s => { if (!/^[0-9xyabmn ²³()+−×,]+$/.test(s)) return s; const js = s.replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/(\d|[xyabmn]|\))(?=\s*[xyabmn(])/g, '$1*');
    try { const f = Function('x', 'y', 'a', 'b', 'm', 'n', 'return ' + js); return [f(1.7, 2.9, 3.1, 4.3, 5.9, 7.1), f(2.3, 5.3, 1.9, 6.7, 3.7, 4.1)].map(v => v.toFixed(6)).join(); } catch (e) { return s; } };
  const L2 = L.slice(0, 23);
  const kinds = ['m1a', 'm1b', 'p2a', 'p2b', 's3a', 's3b', 'v4a', 'v4b', 't5a', 't5b', 'nature', 'steps', 'r7a', 'r7b', 'd8a', 'd8b', 'f9a', 'f9b', 'k10a', 'k10b', 'g11a', 'g11b', 'w12a', 'w12b', 'w13a', 'w13b', 'w14a', 'w14b', 'w15a', 'w15b', 'w16a', 'w16b', 'y17a', 'y17b', 'y18a', 'y18b', 'y19a', 'y19b', 'y20a', 'y20b', 'y21a', 'y21b', 'y22a', 'y22b', 'z23a', 'z23b', 'z23c'];
  const specs = [...kinds.map(k => ({ lit: k })), ...CH.eval, ...CH.evalByGrade[1], ...CH.evalByGrade[3], ...CH.evalByGrade[4], { lit: 'steps' }];
  for (const sp of specs) { const seen = new Set();
    for (let i = 0; i < 1500; i++) { const q = K.question(sp.lit, sp.o), groups = [q.choices, ...(q.subs || []).map(x => x.choices)];
      seen.add(q.prompt + q.choices[q.answerIndex]);
      if (q.choices.length !== 4 || groups.some(c => new Set(c.map(['nature', 'steps'].includes(sp.lit) ? String : val)).size !== c.length || c.some(x => /NaN|undefined/.test(x))) || /NaN|undefined/.test(q.prompt + q.explain) || (q.subs && q.subs.some(x => !(x.right >= 0 && x.right < x.choices.length)))) { bad.push([sp, q.prompt, q.choices]); break; } }
    if (sp.lit !== 'k10a' && seen.size < 15) bad.push(['variété', sp, seen.size]); }
  check('calcul littéral : choix différents en valeur, pas de NaN, au moins 15 questions par modèle', !bad.length, JSON.stringify(bad.slice(0, 3)));
  check('calcul littéral : 23 leçons (c1 à c23) avec exercices, séries de 10', L2.map(l => l.id).join() === 'c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12,c13,c14,c15,c16,c17,c18,c19,c20,c21,c22,c23' && L2.every(l => C.series('lit', [l.id]).length === 10));
  check('calcul littéral : fiche mémo, une ligne par leçon', L.length === 24 && L[23].id === 'cm' && L[23].pages.flatMap(p => p.parts.map(x => x.lid)).join() === L2.map(l => l.id).join());
  { const G = T.LitGames; let ko = null; let a, b, c;
    for (let i = 0; i < 3000 && !ko; i++) {
      a = G.tiles(a); b = G.detect(b); c = G.grid(c);
      if (a.kind === 'count') { if (!G.tilesCheck(a, a.target).ok || G.tilesCheck(a, { ...a.target, x: a.target.x + 1 }).ok) ko = a; }
      else { let sol = 0; G.FACTORS.forEach((f, n) => { for (let x = 0; x < 10; x++) for (let k = 0; k < 10; k++) if (G.tilesCheck(a, { f: n, x, c: k }).ok) sol++; }); if (sol !== 1) ko = [a, sol]; }
      if (b.kind === 'last' ? b.tokens.filter(t => t.main).length !== 1 : !G.detectCheck(b, { signs: b.target }).ok) ko = b;
      const lists = c.kind === 'back' ? [c] : [...c.steps, c.reduce];
      if (lists.some(q => new Set(q.choices).size !== 4 || !q.choices.includes(q.right))) ko = c;
    }
    check('calcul littéral : missions des 3 jeux faisables, une seule bonne réponse', CH.manip.length === 3 && !ko, JSON.stringify(ko)); }
  check('calcul littéral : quiz à 4 choix différents et expliqués', L.every(l => l.pages.filter(p => p.t === 'quiz').every(p => p.qs.every(q => new Set(q.c).size === 4 && q.e))));
  check('calcul littéral : évaluations 6e à 3e de 10 modèles', CH.evalByGrade[4].length === 10 && C.evalSpecs('lit', 4) === CH.evalByGrade[4] && CH.evalByGrade[3].length === 10 && C.evalSpecs('lit', 3) === CH.evalByGrade[3] && CH.eval.length === 10 && CH.evalByGrade[1].length === 10 && C.evalSpecs('lit', 1) === CH.evalByGrade[1] && C.evalSpecs('lit', 2) === CH.eval);
  // Audit du chapitre (build 106)
  { const G = (k, o, n = 400) => Array.from({ length: n }, () => K.question(k, o)), ans = q => q.choices[q.answerIndex], flat = s => String(s).replace(/\u00a0/g, ' ');
    const ex = ['z23a', 'z23b', 'z23c'].map(k => ans(K.question(k, { exam: true })));
    check('audit littéral : réponses des sujets de brevet (c23)', ex.join(' | ') === '6x + 10 | 2x − 8 | Égaux : x² + 6x pour les deux', ex.join(' | '));
    const s22 = G('y22a'), z = s22.filter(q => ans(q) === '0').length;
    check('audit littéral : c22 demande la forme utile, réponse 0 au plus 6 fois sur 10', s22.every(q => q.subs.length === 2 && q.subs[0].choices.length === 2 && (q.subs[0].right === 0) === / x = 0 \?/.test(flat(q.prompt))) && z > 120 && z < 240, z);
    check('audit littéral : c22, plus d’étape en double', G('y22b').every(q => q.subs.length === 2));
    const yes = G('e6', { k: 9 }).filter(q => /^Oui/.test(ans(q))).length; check('audit littéral : évaluation 6e n° 9, « Oui » et « Non »', yes > 120 && yes < 280, yes);
    check('audit littéral : pas de (3n), x(x) ni « 13 et 13 »', G('w16b').every(q => !/\(\d*n\)/.test(q.prompt)) && G('w15a').every(q => !/x\(x\)/.test(q.choices.join())) && !/x\(x\)'|Fausse : 13 et 13/.test(JSON.stringify(L.flatMap(l => l.pages.flatMap(p => (p.qs || []).map(q => q.c))))));
    check('audit littéral : c1, dessin du motif conforme à l’énoncé', ['m1a', 'm1b'].every(k => G(k, undefined, 200).every(q => { const m = q.figure && q.figure.motif; return m && [1, 2, 3].every(n => new RegExp(`(^|\\D)${m.a * n + m.b}(\\D|$)`).test(q.prompt)); })));
    const src = k => T.CHAPTERS.lit.revise[k];
    check('audit littéral : évaluations 3e et 4e, leçons à revoir', src('lit:e3').join() === 'c17,c17,c19,c23,c20,c23,c15,c21,c22,c22' && src('lit:e4').join() === 'c12,c4,c13,c6,c14,c14,c15,c15,c16,c16');
  }
  const R = T.Recovery, base = T.Storage.migrate(null); base.chapters.lit.course = { c1: true, c11: true, c23: true }; base.chapters.lit.cahier = { c2: true };
  const code = R.encode(base), back = R.parse(code);
  check('code court : calcul littéral gardé', back.ok && back.state.chapters.lit.course.c11 && back.state.chapters.lit.course.c23 && back.state.chapters.lit.cahier.c2 && !back.state.chapters.lit.course.c2 && R.isShort(code), code); }
// Équations (build 107) : modèles, leçons, évaluations, jeu, balance, code de reprise
{ const K = T.EqKit, C = T.Chapters, CH = T.CHAPTERS.eq, L = CH.course.slice(0, -1), W = T.LitWrite, bad = [], flat = s => String(s).replace(/\u00a0/g, ' ');
  const num = s => { const m = /^(−?\d+(?:,\d+)?)(?:\/(\d+))?(?: (?:kg|€|km|cm|points|cartes|entrées|séances|heures))?$/.exec(flat(s)); return m ? String(+(m[1].replace('−', '-').replace(',', '.') / (m[2] || 1)).toFixed(6)) : flat(s); };
  const kinds = ['a1', 'b1', 'w1', 'd1', 'a2', 'b2', 'w2', 'f2', 'a3', 'b3', 'w3', 'q3', 'a4', 'b4', 'w4', 'a5', 'b5', 'a6', 'b6', 'q6', 'a7', 'b7', 'w7', 'q7', 'a8', 'b8', 'w8', 'a9', 'b9', 'o9', 'r9', 'q9', 'a10', 'b10', 'w10', 'q10', 'a11', 'b11', 'o11', 'r11', 'q11', 'a12', 'b12', 'q12', 'a13', 'b13', 'o13', 'a14', 'b14', 'o14', 'a15', 'b15', 'o15', 'a16', 'b16', 'o16', 'a17', 'b17', 'd17', 'o17', 'a18', 'b18', 'o18'];
  const specs = [...kinds.map(k => ({ eq: k })), ...CH.eval, ...CH.evalByGrade[1], ...CH.evalByGrade[3], ...CH.evalByGrade[4]];
  for (const sp of specs) { const seen = new Set();
    for (let i = 0; i < 400; i++) { const q = C.make(sp), groups = [q.choices, ...(q.subs || []).map(x => x.choices).filter(Boolean)], all = q.prompt + q.explain + JSON.stringify([groups, q.subs, q.figure]);
      seen.add(q.key);
      if (q.choices.length !== 4 || groups.some(c => (c.length !== 4 && c.join() !== 'Oui,Non') || new Set(c.map(num)).size !== c.length) || /-\d|\+ −|− −|×\s−/.test(flat([q.prompt, q.explain, groups].join())) || !(q.answerIndex >= 0) || /NaN|undefined|Infinity/.test(all) || /que [AI]|qu’[HTN]/.test(all) || (q.subs || []).some(x => x.choices && !(x.right >= 0 && x.right < 4))) { bad.push([sp, q.prompt, groups]); break; } }
    if (seen.size < 15) bad.push(['variété', sp, seen.size]); }
  check('équations : 4 choix différents en valeur, pas de NaN, au moins 15 questions par modèle', !bad.length, JSON.stringify(bad.slice(0, 3)));
  // la bonne réponse vérifie vraiment l'énoncé (calcul refait ici, à partir du texte ou du dessin)
  { const val = q => +num(q.choices[q.answerIndex]), near = (a, b) => Math.abs(a - b) < 1e-4, f = s => +s.replace(',', '.'); let ko = null;
    for (let i = 0; i < 500 && !ko; i++) {
      for (const k of ['a1', 'b1', 'a4', 'b4']) { const q = K.question(k), m = /(\d+)(?: × …|x)? ?=? ?/.exec(flat(q.prompt).split('<br>')[1]), t = flat(q.prompt).split('<br>')[1], c = +/= (\d+)/.exec(t)[1], a = +/(\d+)/.exec(t.replace(/^… × /, ''))[1]; if (!near(a * val(q), c)) ko = [t, val(q)]; }
      for (const k of ['w1', 'w2', 'w3']) { const q = K.question(k), s = q.figure.scale1; if (!near(s.n * val(q) + s.w, f(s.total))) ko = [k, s, val(q)]; }
      { const q = K.question('a3'), m = /x ([+−]) ([\d,]+) = ([\d,]+)/.exec(flat(q.prompt)); if (!near(val(q) + (m[1] === '+' ? 1 : -1) * f(m[2]), f(m[3]))) ko = [q.prompt, val(q)]; }
      { const q = K.question('a2'), r = q.figure.strips; if (!near(r.rows[0].c.reduce((s, c) => s + (c[0] === '?' ? val(q) : +c[0]), 0), +r.total)) ko = ['a2', r]; }
      { const q = K.question('b5'), v = val(q), e = flat(q.subs[0].choices[q.subs[0].right]), m = /^(?:x ([+−]) (\d+)|(\d+)x) = (\d+)$/.exec(e); if (!m || !near(m[3] ? m[3] * v : v + (m[1] === '+' ? 1 : -1) * m[2], +m[4])) ko = [e, v]; } }
    check('équations : la bonne réponse vérifie l’énoncé', !ko, JSON.stringify(ko)); }
  // 4e : on remplace x par la réponse dans l'équation écrite (les deux membres, ou les deux plateaux)
  { let ko = null; const mem = (e, x) => { const js = e.trim().replace(/−/g, '-').replace(/,/g, '.').replace(/(\d)x/g, '$1*x').replace(/-x/g, '-1*x').replace(/(\d)\(/g, '$1*('); return Function('x', 'return ' + js)(x); };
    const eqOf = q => flat(q.prompt).split('<br>').find(t => /=/.test(t)).split('='), val = q => +num(q.choices[q.answerIndex]), near = (a, b) => Math.abs(a - b) < 1e-3;
    for (let i = 0; i < 400 && !ko; i++) {
      for (const k of ['q6', 'a7', 'b7', 'a8', 'b8', 'a9', 'b9', 'a10', 'b10', 'a11', 'b11']) { const q = K.question(k), e = eqOf(q); q.choices.forEach((c, n) => { const x = +num(c); if (near(mem(e[0], x), mem(e[1], x)) !== (n === q.answerIndex)) ko = [k, e, q.choices]; }); if (q.answer && !near(q.answer.n / q.answer.d, val(q))) ko = [k, q.answer]; const last = q.subs && q.subs[q.subs.length - 1]; if (last && last.write && +num(last.write.target) !== val(q)) ko = [k, last]; }
      for (const k of ['a6', 'b6']) { const q = K.question(k), e = eqOf(q), n = +num(/nombre (−?\d+) est/.exec(flat(q.prompt))[1]), a = mem(e[0], n), b = mem(e[1], n), t = s => String(s).replace('-', '−'); if (q.choices[q.answerIndex] !== `${a === b ? 'Oui' : 'Non'} : ${t(a)} et ${t(b)}`) ko = [k, e, n, q.choices[q.answerIndex]]; }
      for (const k of ['w7', 'w8', 'w10']) { const q = K.question(k), s = q.figure.scale2; if (s.l.n * val(q) + s.l.w !== s.r.n * val(q) + s.r.w) ko = [k, s]; }
      { const q = K.question('r9'), m = /par (\d+)\. (J’ajoute|Je soustrais) (\d+)\. Je trouve (−?\d+)/.exec(flat(q.prompt)); if (m[1] * val(q) + (m[2] === 'J’ajoute' ? 1 : -1) * m[3] !== +num(m[4])) ko = [q.prompt, val(q)]; }
      { const q = K.question('r11'), m = /J’ajoute (\d+)\. Je multiplie le résultat par (\d+)\. Je trouve (\d+)/.exec(flat(q.prompt)); if ((val(q) + +m[1]) * m[2] !== +m[3]) ko = [q.prompt, val(q)]; }
      { const q = K.question('q10'), s = q.figure.scale2, e = flat(q.choices[q.answerIndex]).split('='); for (const v of [0, 3, 7]) if (mem(e[0], v) !== s.l.n * v + s.l.w || mem(e[1], v) !== s.r.n * v + s.r.w) ko = ['q10', s, e]; }
      for (const k of ['b11', 'o11']) { const q = K.question(k), e = eqOf(q), c = k === 'b11' ? q.subs[0].choices : q.choices.map(z => z.split('=')[0]), n = k === 'b11' ? q.subs[0].right : q.answerIndex; c.forEach((z, j) => { if ([2, 5].every(v => mem(flat(z), v) === mem(e[0], v)) !== (j === n)) ko = [k, e, c]; }); }
      for (const k of ['b10', 'b11']) { const q = K.question(k), p = q.subs[q.subs.length - 3], x = val(q); p.choices.forEach((z, j) => { const e = flat(z).split('='); if (near(mem(e[0], x), mem(e[1], x)) !== (j === p.right)) ko = [k, q.prompt, p.choices]; }); }
      // problèmes : la réponse est vérifiée dans l'énoncé, l'équation juste a cette solution, les autres non
      for (const k of ['a12', 'b12', 'q12']) { const q = K.question(k), t = flat(q.prompt), n = (t.match(/\d+/g) || []).map(Number), v = +num(q.choices[q.answerIndex]), es = k === 'q12' ? [q.choices, q.answerIndex] : k === 'b12' ? [q.subs[1].choices, q.subs[1].right] : [[/Équation : ([^.]+)\./.exec(flat(q.explain))[1]], 0];
        const x = /périmètre/.test(t) ? (n[0] - 2 * n[1]) / (/rectangle/.test(t) ? 4 : 3) : /tarifs/.test(t) ? n[1] / (n[0] - n[2]) : /même nombre/.test(t) ? (n[3] - n[1]) / (n[0] - n[2]) : n[2] / n[1] - n[0];
        es[0].forEach((z, j) => { const e = flat(z).split('='); if (near(mem(e[0], x), mem(e[1], x)) !== (j === es[1])) ko = [k, t, z, x]; });
        if (k !== 'q12' && v !== (/sa longueur|mesure un des deux/.test(t) ? x + n[1] : x)) ko = [k, t, v, x]; } }
    check('équations 4e : la bonne réponse, et elle seule, vérifie l’équation', !ko, JSON.stringify(ko)); }
  // 3e : l'ensemble des solutions est recalculé (équation de degré 2 au plus) ; seul le bon choix lui est égal
  { let ko = null; const js = t => flat(t).replace(/−/g, '-').replace(/,/g, '.').replace(/\[/g, '(').replace(/\]/g, ')').replace(/(\d|x|\)|²)(?=x|\()/g, '$1*').replace(/²/g, '**2'), ev = (t, x) => Function('x', 'return ' + js(t))(x);
    const roots = e => { const [l, r] = flat(e).split(' = '), f = x => ev(l, x) - ev(r, x), c = f(0), a = (f(1) + f(-1)) / 2 - c, b = (f(1) - f(-1)) / 2; if (Math.abs(a) < 1e-9) return [-c / b]; const D = b * b - 4 * a * c; return D < -1e-9 ? [] : D < 1e-9 ? [-b / 2 / a] : [(-b + Math.sqrt(D)) / 2 / a, (-b - Math.sqrt(D)) / 2 / a]; };
    const one = t => { t = t.replace(/ cm$/, ''); const s = t[0] === '−' ? -1 : 1, u = t.replace('−', ''); return s * (u[0] === '√' ? Math.sqrt(+u.slice(1)) : u.includes('/') ? u.split('/')[0] / u.split('/')[1] : +u.replace(',', '.')); };
    const set = t => (t = flat(t), t === 'Aucune solution' ? [] : / et /.test(t) ? t.split(' et ').map(one) : [one(t.replace(' seulement', ''))]), same = (p, q) => p.length === q.length && p.every(x => q.some(y => Math.abs(x - y) < 1e-6));
    const only = (k, q, S, cs = q.choices, n = q.answerIndex) => { if (cs.some(c => set(c).some(Number.isNaN)) || cs.some((c, j) => same(set(c), S) !== (j === n))) ko = [k, q.prompt, cs, n, S]; };
    for (let i = 0; i < 400 && !ko; i++) {
      for (const k of ['a13', 'b13', 'a14', 'b14', 'a15', 'b15', 'a16', 'b16']) { const q = K.question(k), S = roots(flat(q.prompt).split('<br>')[1]); only(k, q, S);
        for (const s of q.subs || []) { const m = /^Résous : (.+) = 0\./.exec(flat(s.t)); if (m) { const x = roots(m[1] + ' = 0')[0], v = s.answer ? s.answer.n / s.answer.d : one(s.write.target); if (Math.abs(x - v) > 1e-6 || !S.some(y => Math.abs(y - x) < 1e-6)) ko = [k, q.prompt, s]; }
          if (/^(Factorise|Factorise avec a² − b²), puis/.test(flat(s.t))) s.choices.forEach((c, j) => { if ([0.3, 1.7, -2.4].every(x => Math.abs(ev(flat(c).split(' = ')[0], x) - ev(flat(q.prompt).split('<br>')[1].split(' = ')[0], x)) < 1e-6) !== (j === s.right)) ko = [k, q.prompt, s]; }); } }
      { const q = K.question('o15'); q.choices.forEach((c, j) => { if ((roots(c).length === 0) !== (j === q.answerIndex)) ko = ['o15', c]; }); }
      { const q = K.question('o16'), n = /deux/.test(q.prompt) ? 2 : 1; q.choices.forEach((c, j) => { if ((roots(c).length === n) !== (j === q.answerIndex)) ko = ['o16', q.prompt, c]; }); }
      const test = (t, x) => { const m = /^(.+) ([≥≤]) (.+)$/.exec(flat(t)), a = ev(m[1], x), b = ev(m[3], x); return m[2] === '≥' ? a >= b : a <= b; };
      for (const k of ['a17', 'b17', 'd17']) { const q = K.question(k), T0 = x => (q.figure ? (q.figure.ray.right ? x >= q.figure.ray.v : x <= q.figure.ray.v) : test(flat(q.prompt).split('<br>')[1], x)); q.choices.forEach((c, j) => { let eq = true; for (let x = -12; x <= 12; x += 0.5) if (test(c, x) !== T0(x)) eq = false; if (eq !== (j === q.answerIndex)) ko = [k, q.prompt, c]; }); if (k === 'b17' && (q.subs[0].right === 0) !== /^−/.test(flat(q.prompt).split('<br>')[1])) ko = [k, q.prompt]; }
      { const q = K.question('o17'), e = flat(q.prompt).split('<br>')[1]; q.choices.forEach((c, j) => { if (test(e, one(flat(c))) !== (j === q.answerIndex)) ko = ['o17', e, q.choices]; }); }
      for (const o of [1, 2, 3]) { const q = K.question('a18', { k: o }), t = flat(q.prompt), n = t.match(/\d+/g).map(Number); if (o === 1) only('a18', q, roots(`(x ${/ajouter/.test(t) ? '+' : '−'} ${n[0]})² = ${n[1]}`)); else if (Math.abs(one(flat(q.choices[q.answerIndex])) - (o === 2 ? Math.sqrt(n[0]) : +/(\d+) fois/.exec(t)[1])) > 1e-6) ko = ['a18', t]; }
      for (const o of [1, 2]) { const q = K.question('b18', { k: o }), t = flat(q.prompt), n = t.match(/\d+/g).map(Number), v = one(flat(q.choices[q.answerIndex])); if (o === 1 ? (v + n[0]) ** 2 !== n[1] : v * v !== (v + n[0]) * (v - n[1]) || v <= n[1]) ko = ['b18', t, v];
        const R0 = o === 1 ? roots(`(x + ${n[0]})² = ${n[1]}`) : [v]; q.subs[0].choices.forEach((c, j) => { if (same(roots(c), R0) !== (j === q.subs[0].right)) ko = ['b18', t, c]; });
        if (o === 1) { q.subs[1].choices.forEach((c, j) => { if (same(roots(c), R0) !== (j === q.subs[1].right)) ko = ['b18', t, c]; }); only('b18', q, R0, q.subs[2].choices, q.subs[2].right); } else q.subs[1].choices.forEach((c, j) => { if ([1.3, 5].every(x => Math.abs(ev(c, x) - (x + n[0]) * (x - n[1])) < 1e-6) !== (j === q.subs[1].right)) ko = ['b18', t, c]; }); } }
    check('équations 3e : l’ensemble des solutions est exact, les autres choix sont faux', !ko, JSON.stringify(ko));
    const qs = L.filter(l => ['e13', 'e14', 'e15', 'e16'].includes(l.id)).flatMap(l => l.pages.filter(p => p.qs).flatMap(p => p.qs)).filter(q => /^Quelles sont les solutions/.test(q.p)); check('équations 3e : quiz du cours, solutions recalculées', qs.length === 10 && qs.every(q => q.c.every((c, j) => same(set(c), roots(flat(q.p).split('<br>')[1])) === (j === q.a))), qs.length); }
  { let ko = null, n = 0;   // réponse écrite
    for (const k of kinds) for (let i = 0; i < 100 && !ko; i++) { const q = K.question(k), ws = [q.write, ...(q.subs || []).map(s => s.write)].filter(Boolean), { keys } = W.keys(q);
      for (const w of ws) { n++; if (W.check(w.target, w).state !== 'ok' || ![...w.target].every(c => keys.includes(c)) || W.check('9999', w).state === 'ok') ko = [k, w, W.check(w.target, w)]; } }
    check('équations : bonne réponse acceptée et tapable au clavier', !ko && n > 500, JSON.stringify(ko)); }
  check('équations : 18 leçons (6e à 3e) avec séries de 10, puis la fiche mémo', L.map(l => l.id + l.level).join() === 'e16e,e26e,e35e,e45e,e55e,e64e,e74e,e84e,e94e,e104e,e114e,e124e,e133e,e143e,e153e,e163e,e173e,e183e' && L.filter(l => l.optional).map(l => l.id).join() === 'e17' && L.every(l => C.series('eq', [l.id]).length === 10) && CH.course[18].id === 'em' && CH.course[18].pages.flatMap(p => p.parts.map(x => x.lid)).join() === 'e1,e2,e3,e4,e5,e6,e7,e8,e9,e10,e11,e12,e13,e14,e15,e16,e17,e18');
  check('équations : quiz à 4 choix différents et expliqués', L.every(l => l.pages.filter(p => p.t === 'quiz').every(p => p.qs.every(q => new Set(q.c.map(num)).size === 4 && q.e))));
  check('équations : textes à trous cohérents, bilans de 7 lignes au plus', L.every(l => l.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => x.text.includes('{{a}}') && !x.distract.includes(x.blanks.a))) && l.pages.find(p => p.t === 'cahier').lines.length <= 7));
  check('équations : ni « deux membres » (4e) ni « change de côté » en 6e et 5e', !/membre/i.test(JSON.stringify(L.slice(0, 5))) && !/change de (côté|signe)|ça marche|tombe juste/i.test(JSON.stringify(CH.course)));
  check('équations : évaluations de 10 modèles pour chaque classe, sans leçon facultative', CH.evalByGrade[1].length === 10 && CH.eval.length === 10 && C.evalSpecs('eq', 1) === CH.evalByGrade[1] && C.evalSpecs('eq', 2) === CH.eval && [3, 4].every(g => CH.evalByGrade[g].length === 10 && C.evalSpecs('eq', g) === CH.evalByGrade[g]) && [1, 2, 3, 4].every(g => C.evalSpecs('eq', g).every(sp => [].concat(sp.eq).every(k => +k.slice(1) <= [0, 2, 5, 12, 18][g] && +k.slice(1) > [0, 0, 0, 5, 12][g] && k.slice(1) !== '17'))));
  { const G = T.EqGames; let ko = null, t;
    for (let i = 0; i < 2000 && !ko; i++) { t = G.secret(t); const b = G.buttons(t);
      if (t.values.some(v => v < 2 || !Number.isInteger(v)) || b.length !== 4 || new Set(b.map(x => x.s + x.n)).size !== 4) ko = [t, b];
      for (let l = t.ops.length; l; l--) if (b.filter(x => G.pick(t, l, x).ok).length !== 1) ko = [t, l]; }
    check('équations : jeu, une seule bonne opération à chaque étape, nombres entiers', CH.manip.length === 2 && !ko, JSON.stringify(ko)); }
  // La balance de Tiki : missions faisables, équilibre exact, coups autorisés = égalité toujours vraie
  { const G = T.EqBalance; let ko = null, tilts = 0;
    for (let i = 0; i < 1500 && !ko; i++) for (const lv of [1, 2, 3]) for (const k of [0, 1, 2, 3]) {
      const t = G.mission(lv, k), ok = s => G.val(s[0], t.x) === G.val(s[1], t.x); let s = t.sides, n = 0;
      if (!ok(s) || G.solved(s) || (lv < 3 && s.some(u => u.a < 0 || u.b < 0))) ko = ['mission', t];
      while (!G.solved(s) && n++ < 4) { const o = G.options(s), b = G.best(s); if (o.length !== 4 || !o.some(p => G.same(p, b))) { ko = ['choix', t, s, o]; break; } s = G.move(t, s, [b, b]).sides; }
      if (ko || !G.solved(s) || n > (k === 3 ? 3 : 2)) { ko = ko || ['chemin', t, s, n]; break; }
      s = t.sides; for (let j = 0; j < 6; j++) { const o = G.options(s), p = o[j % 4], q = o[(j * 3 + i) % 4], r = G.move(t, s, [p, q]); if (o.length !== 4) ko = ['choix 2', s, o];
        if (r.ok && r.tilt) { tilts++; if (lv === 3 || G.val(r.sides[1], t.x) > G.val(r.sides[0], t.x) !== r.tilt > 0) ko = ['penche', t, r]; }
        if (r.ok && !r.tilt) { if (!ok(r.sides) || r.sides.some(u => !Number.isInteger(u.a) || !Number.isInteger(u.b) || (lv < 3 && (u.a < 0 || u.b < 0)))) ko = ['faux', t, r]; if (G.solved(r.sides)) break; s = r.sides; } }
      if (lv === 2) { const b = G.best(t.sides), r = G.move(t, t.sides, [b, null]); if (!r.bad || !r.tilt && r.ok) ko = ['un seul plateau accepté', t, r]; }
      const v = G.verify(t); if (v.choices.length !== 4 || new Set(v.choices).size !== 4 || !v.choices.includes(v.right) || /NaN|\d-|-\d/.test(JSON.stringify([v, G.line(t.sides), G.solution(t).map(z => G.line(z.sides) + z.op)]))) ko = ['vérification', t, v]; }
    let l = [{ sides: [{ a: 1, b: 4 }, { a: 0, b: 9 }] }]; for (let b = 3; b >= 0; b--) l = G.addLine(l, [{ a: 1, b }, { a: 0, b: b + 5 }]);
    check('balance de Tiki : missions faisables en 2 coups au plus (3 si x est des deux côtés), équilibre exact, 4 opérations', !ko && tilts > 500, JSON.stringify(ko));
    check('balance de Tiki : les retraits d’une unité se regroupent sur une ligne', l.length === 2 && l[1].op === '− 4', JSON.stringify(l)); }
  { const st = T.getState(), figs = L.flatMap(l => l.pages.flatMap(p => [p.fig, ...(p.qs || []).map(q => q.fig)])).filter(Boolean);
    check('équations : chaque dessin a sa description', figs.length === 25 && figs.every(f => /^(Balance|Schéma|Droite)/.test(K.figText(f)) && !/undefined|NaN/.test(K.figText(f) + T.UI._methodBarInner(f))), figs.length);
    for (const l of L) l.pages.forEach((p, i) => { st.chapters.eq.pos = {}; T.UI.go('courseLesson', 'eq', l.id, i); check(`${l.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page')); }); st.chapters.eq.pos = {}; }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Équations ajouté aux anciennes sauvegardes', base.chapters.eq.evals.length === 0);
  base.chapters.eq.course = { e1: true, e5: true }; base.chapters.eq.cahier = { e2: true }; base.chapters.eq.manip = { m0: true };
  for (const id of ['frac', 'prop', 'rel', 'lit']) base.chapters[id].course = { [T.CHAPTERS[id].course[0].id]: true };
  const code = R.encode(base), back = R.parse(code), c = back.ok && back.state.chapters;
  check('code court : équations gardées, même avec tous les chapitres', back.ok && c.eq.course.e1 && c.eq.course.e5 && !c.eq.course.e3 && c.eq.cahier.e2 && c.eq.manip.m0 && c.lit.course.c1 && R.isShort(code), code + ' ' + code.length); }
