// --- Fractions : générateurs (4 choix de valeurs distinctes, bonne réponse recalculée à partir de l'énoncé, étapes numériques) ---
{ const FK = T.FracKit, val = s => { const neg = s.startsWith('−'), t = neg ? s.slice(1) : s, m = /^(\d+) \+ (\d+)\/(\d+)$/.exec(t), f = /^(\d+)\/(\d+)$/.exec(t), x = m ? +m[1] + m[2] / m[3] : f ? f[1] / f[2] : parseFloat(t.replace(',', '.')); return neg ? -x : x; };
  // Évalue un calcul écrit comme dans l'énoncé : les fractions « a/b » sont calculées avant × et ÷
  const calc = s => { const T0 = '(?:\\(−\\d+\\)|−?\\d+)', js = s.replace(new RegExp(`(${T0})/(${T0})`, 'g'), '(($1)/($2))').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'); return Function(`return ${js}`)(); };
  const after = (q, a) => calc(q.prompt.slice(q.prompt.indexOf(a) + a.length).replace(/[.?]\s*$/, ''));
  const fr = s => [...s.matchAll(/(\d+)\/(\d+)/g)].map(m => [+m[1], +m[2]]), nums = s => (s.match(/\d+/g) || []).map(Number), near = (a, b) => Math.abs(a - b) < 1e-9;
  const expected = {
    quotient: q => { const n = nums(q.prompt); return q.prompt.startsWith('Complète') ? n[1] / n[0] : n[0] / n[1]; },
    read: q => q.figure.line.points[0].i / q.figure.line.den,
    segment: q => q.figure.seg.arrow * parseInt(q.figure.seg.total, 10) / q.figure.seg.parts,
    equal: q => { if (q.prompt.startsWith('Complète')) { const [a, b, d] = nums(q.prompt); return a * d / b; } const [a, b, d] = nums(q.prompt); return a * d / b; },
    simplify: q => { const [a, b] = fr(q.prompt)[0]; return a / b; },
    mixed: q => { const [a, b] = fr(q.prompt)[0]; return a / b; },
    of: q => { const [a, b] = fr(q.prompt)[0], n = nums(q.prompt.replace(/\d+\/\d+/, ''))[0]; return a * n / b; },
    addsub: q => { const [[a, b], [c, d]] = fr(q.prompt); return /−|reste/.test(q.prompt) ? a / b - c / d : a / b + c / d; },
    addany: q => { const [[a, b], [c, d]] = fr(q.prompt); return /−|différence/.test(q.prompt) ? a / b - c / d : a / b + c / d; },
    rest: q => { const [[a, b], [c, d]] = fr(q.prompt); return 1 - a / b - c / d; },
    total: q => { const [[a, b], [c, d]] = fr(q.prompt), v = nums(q.prompt.replace(/\d+\/\d+/g, ''))[0]; return v / (1 - a / b - c / d); },
    sign: q => { const m = /(?:égale à|le quotient|programme obtient) (.*?)(?: \?|\. Quelle)/.exec(q.prompt); return calc(m[1]); },
    mult: q => q.prompt.startsWith('Calcule') ? after(q, ': ') : fr(q.prompt).reduce((p, [a, b]) => p * a / b, 1),
    inverse: q => 1 / calc(/(?:fraction|nombre|multiplier) (−?[\d/]+)/.exec(q.prompt)[1]),
    div: q => { if (q.prompt.startsWith('Calcule')) return after(q, ': '); const [[a, b], [c, d]] = fr(q.prompt); return (a / b) / (c / d); },
    irred: q => { const [a, b] = fr(q.prompt)[0]; return a / b; },
    brevet: q => { const [[a, b], [c, d]] = fr(q.prompt), v = nums(q.prompt.replace(/\d+\/\d+/g, '').replace(/\d+ jours?|jour \d/g, ''))[0]; return v / ((1 - a / b) * (1 - c / d)); },
    ev1: q => { const [b, a] = nums(q.prompt); return a / b; },
    ev2: q => { const [a, b] = fr(q.prompt)[0]; return a / b; },
    ev3: q => { const [a, b] = fr(q.prompt)[0], n = nums(q.prompt.replace(/\d+\/\d+/, ''))[0]; return a * n / b; },
    ev4: q => { const [[a, b], [c, d]] = fr(q.prompt); return a / b + c / d; },
    ev6: q => calc(/égale à (.*) \?/.exec(q.prompt)[1]),
    ev7: q => after(q, ': '), ev8: q => after(q, ': '), ev9: q => after(q, ': '),
    ev10: q => { const [[a, b], [c, d]] = fr(q.prompt), v = nums(q.prompt.replace(/\d+\/\d+/g, ''))[0]; return v / ((1 - a / b) * (1 - c / d)); },
    chain: q => { if (q.prompt.startsWith('Calcule')) return after(q, ': '); const [[a, b], [c, d], [e, f]] = fr(q.prompt); return q.prompt.startsWith('On ajoute') ? a / b + c / d * e / f : a / b - c / d * e / f; },
    land: q => { const [[a, b], [c, d]] = fr(q.prompt), T1 = nums(q.prompt)[0]; return T1 * (1 - a / b) * (1 - c / d); },
    ocean: q => { const [[a, b]] = fr(q.prompt), V = +/soit (\d+) km²/.exec(q.prompt)[1]; return V / ((1 - a / b) / (/la moitié/.test(q.prompt) ? 2 : 3)); },
    pay: q => { const [[a, b]] = fr(q.prompt), n = ['deux', 'trois', 'quatre', 'cinq'].findIndex(w => q.prompt.includes(`en ${w} `)) + 2; return (1 - a / b) / n; }
  };
  { let trap = 0; const N = 4000; for (let i = 0; i < N; i++) { const q = FK.question('prop'), [a, b, c, d] = nums(q.prompt); if (a === c || (a > c) !== (a / b > c / d)) trap++; }
    check('fractions : au moins une comparaison sur deux piège celui qui ne compare que les numérateurs', trap > 0.55 * N, trap / N); }
  for (const kind of Object.keys(FK._build)) {
    let bad = null;
    for (let i = 0; i < 1500 && !bad; i++) {
      const q = FK.question(kind), right = q.choices[q.answerIndex];
      if (!valid(q) || q.cat !== 'fraction') bad = q;
      else if (kind === 'irred') { const [N, D] = fr(q.prompt)[0], A = q.answer, g = (a, b) => (b ? g(b, a % b) : a), vs = q.choices.map(c => { const [[a, b]] = fr(c); return [a, b]; });
        const primes = s => s.split(' × ').every(f => [2, 3, 5, 7, 11, 13].includes(+f)), product = s => s.split(' × ').reduce((p, f) => p * f, 1);
        const step = (x, i) => { const c = q.subs[i].choices; return new Set(c).size === 4 && c.filter(s => primes(s) && product(s) === x).length === 1 && primes(c[q.subs[i].right]) && product(c[q.subs[i].right]) === x; };
        if (new Set(q.choices).size !== 4 || right !== `${A.n}/${A.d}` || A.n * D !== A.d * N || g(A.n, A.d) !== 1 || vs.filter(([a, b]) => g(a, b) === 1 && a * D === b * N).length !== 1 || !step(N, 0) || !step(D, 1) || q.subs[2].v !== g(N, D) || q.subs[3].answer.n !== A.n) bad = q; }
      else if (kind === 'ev5') { const [[a, b], [c, d]] = fr(q.prompt); if (new Set(q.choices).size !== 4 || near(a / b, c / d) || right !== `${a}/${b} ${a / b > c / d ? '>' : '<'} ${c}/${d}`) bad = q; }
      else if (/^ev/.test(kind)) {
        const vs = q.choices.map(val);
        if (vs.some((x, j) => !Number.isFinite(x) || vs.some((y, k) => k !== j && near(x, y))) || !near(val(right), expected[kind](q)) || !q.explain || /NaN|undefined/.test(q.prompt + q.explain)) bad = q;
        if (kind === 'ev10' && !near(expected.ev10(q), Math.round(expected.ev10(q)))) bad = q;
      }
      else if (kind === 'place') { const [[a, b]] = fr(q.prompt), L = q.figure.line, p = L.points; if (L.den !== b || p.length !== 4 || new Set(p.map(x => x.i)).size !== 4 || p.some(x => x.i <= 0 || x.i >= 2 * b) || p[q.answerIndex].i !== a || right !== 'Point ' + p[q.answerIndex].l) bad = q; }
      else if (kind === 'half') { const vals = q.choices.map(c => { const [[a, b]] = fr(c); return a / b; }); if (new Set(q.choices).size !== 4 || new Set(vals).size !== 4 || vals.filter(v => v > 0.5).length !== 1 || vals[q.answerIndex] <= 0.5 || !q.sig) bad = q; }
      else if (kind === 'prop') { const n = nums(q.prompt), [a, b, c, d] = n, x = a / b, y = c / d, good = q.choices[q.answerIndex];
        if (new Set(q.choices).size !== 4 || near(x, y) || (x - 0.5) * (y - 0.5) <= 0 || a >= b || c >= d || !good.includes(`${a}/${b} ${x > y ? '>' : '<'} ${c}/${d}`) || !q.prompt.includes(good.split(' ')[0]) || (x > y) !== q.prompt.indexOf(good.split(' ')[0]) < q.prompt.indexOf(q.choices.find(t => t !== good && /réussit mieux/.test(t)).split(' ')[0])) bad = q;
        const last = q.subs[3].answer; if (!near(last.n / last.d, Math.max(x, y)) || q.subs[1].v / q.subs[0].v - x > 1e-9 || q.subs[2].v / q.subs[0].v - y > 1e-9) bad = q; }
      else if (kind === 'cross') { const [[a, b], [c, d]] = fr(q.prompt), eq = a * d === b * c;
        if (new Set(q.choices).size !== 4 || right !== `${eq ? 'Oui' : 'Non'}, car ${a} × ${d} = ${a * d} et ${b} × ${c} = ${b * c}` || q.choices.filter(t => t.startsWith('Oui')).length !== 2 || q.subs[0].v !== a * d || q.subs[1].v !== b * c || q.subs[2].right !== (eq ? 0 : 1)) bad = q; }
      else if (kind === 'compare') { const [[a, b], [c, d]] = fr(q.prompt); if (right !== `${a}/${b} ${a / b > c / d ? '>' : '<'} ${c}/${d}` || near(a / b, c / d)) bad = q; }
      else {
        const vs = q.choices.map(val);
        if (vs.some((x, j) => !Number.isFinite(x) || (!(q.answer && q.answer.signed) && x <= 0) || vs.some((y, k) => k !== j && near(x, y))) || !near(val(right), expected[kind](q))) bad = q;
        if (!q.subs.every(s => (s.choices ? s.right >= 0 && s.right < s.choices.length : s.answer ? (s.answer.signed ? s.answer.n !== 0 : s.answer.n > 0) && s.answer.d > 0 : Number.isInteger(s.v) && s.v > 0) && !/NaN|undefined/.test(s.t + s.e))) bad = q;
        if (q.answer) { const A = q.answer, typed = { s: A.n < 0 ? '−' : '', w: String(A.w), n: String(Math.abs(A.n)), d: String(A.d) }, last = q.subs[q.subs.length - 1].answer;
          if (!near((A.w || 0) + A.n / A.d, val(right)) || !T.Answer.frac(typed, A).ok || (T.Answer.frac(typed, A).note && kind !== 'mixed') || !last || last.n !== A.n || last.d !== A.d) bad = q; }   // la fraction attendue = le bon choix = la dernière étape
        else if (!['equal', 'of', 'total', 'brevet', 'land', 'ocean'].includes(kind)) bad = q;
      }
      if (kind === 'brevet') { const [[a, b], [c, d]] = fr(q.prompt), first = a * q.val / b; if (!Number.isInteger(first) || !Number.isInteger(c * (q.val - first) / d) || q.val < 40 || q.val > 300) bad = q; }   // quantités entières à chaque étape
      if ((kind === 'div' || kind === 'chain') && q.answer.d === 1) bad = q;   // jamais de résultat entier
      if (kind === 'div' && q.prompt.includes('robinet') && calc(right) > 1) bad = q;
      if (kind === 'total' && (!Number.isInteger(q.val) || q.val < 60 || q.val > 300 || q.subs[1].v * q.subs[0].answer.d !== q.val)) bad = q;   // quantités réalistes
      if (kind === 'equal' && q.val >= nums(q.prompt)[2]) bad = q;   // jamais plus de défis réussis que de défis
    }
    check('fractions : générateur ' + kind, !bad, JSON.stringify(bad));
  }
  // f18 : énoncés exacts des sujets (réponses recalculées à la main)
  { const X = k => FK.question(k, { exam: true }), L = X('land'), O = X('ocean'), P = X('pay');
    check('brevet f18 : Nouvelle-Calédonie 2008 (1/2, 20 ha)', valid(L) && L.val === 20 && L.subs[1].answer.n === 1 && L.subs[1].answer.d === 2);
    check('brevet f18 : Polynésie 2016 (6/17, 510 millions de km²)', valid(O) && O.val === 510 && O.subs[1].answer.n === 6 && O.subs[1].answer.d === 17);
    check('brevet f18 : Centres étrangers 2024 (4/15, choix du sujet)', valid(P) && P.choices[P.answerIndex] === '4/15' && [...P.choices].sort().join() === '1/15,12/5,3/5,4/15'); }
  { let ok = true; for (let i = 0; i < 1500; i++) { const q = FK.question('mult'), g = (a, b) => (b ? g(b, a % b) : a), n = nums(q.prompt), [A, B, C2, D] = q.prompt.startsWith('Calcule') ? n : fr(q.prompt).flat(); if (q.subs[1].v !== g(A * C2, B * D) || !/plus grand/.test(q.subs[1].t)) ok = false; }
    check('fractions f12 : l’étape 2 a une seule bonne réponse (le plus grand facteur)', ok); }
  { const seen = new Set(); G.cats = ['fraction']; let kept = true; for (let i = 0; i < 1500; i++) { const q = G.forCat('fraction'); if (/demi-droite|point M|Quel point|piste graduée|règle/.test(q.prompt)) { kept = kept && !!q.figure; seen.add(q.key); } } G.cats = null; check('fractions : le dessin suit la question (et la clé distingue les dessins)', kept && seen.size > 10, seen.size); }
  G.cats = ['fraction']; let only = true; for (let i = 0; i < 100; i++) { const q = G.generate('medium'); only = only && q.cat === 'fraction' && valid(q); }
  const f1 = G.forCat('fraction'); G.cats = null;
  check('compétence Fractions : séries possibles', only && f1.cat === 'fraction' && valid(f1));
}
// --- Jeux des fractions : tirages et règles ---
{ const F = T.FracGames, C = T.CONFIG.FRAC_GAMES, g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
  let bad = '';
  for (let i = 0; i < 1500 && !bad; i++) {
    const s = F.sight(); if (!F.CUTS.includes(s.d) || g(s.n, s.d) !== 1 || s.n <= 0 || s.n >= C.SIGHT_MAX * s.d) bad = 'viseur ' + JSON.stringify(s);
    const t = F.cutter(i % 4); if (t.n <= 0 || t.n > t.M || t.M % t.b || t.M % t.d || t.M / t.b > 6 || t.M / t.d > 6 || t.a >= t.b || t.c >= t.d || (i % 4 < 2 && t.M !== Math.max(t.b, t.d))) bad = 'découpeur ' + JSON.stringify(t);
    const b = F.blade(i % 2); if (!F.common(b.top, b.bottom) || [b.top, b.bottom].some(r => r.flatMap(v => F.primes(v)).length > 6)) bad = 'sabre ' + JSON.stringify(b);
    const m = F.mirror(), all = F.MOVES.map(([k]) => F.apply(k, m.n, m.d).join('/')); if (new Set(all).size !== 3 || !F.MOVES.some(([k]) => k === m.answer) || /NaN|undefined/.test(m.from + m.to) || (m.from.startsWith('÷') && m.answer !== 'inv')) bad = 'miroir ' + JSON.stringify(m);
    const [n, d] = F.apply(m.answer, m.n, m.d), val = m.n / m.d, want = { opp: -val, inv: 1 / val, both: -1 / val }[m.answer]; if (Math.abs(n / d - want) > 1e-9) bad = 'miroir valeur ' + JSON.stringify(m);
  }
  check('jeux fractions : tirages valides (viseur, découpeur, sabre, miroir)', !bad, bad);
  check('viseur : toute graduation qui tombe pile est acceptée', F.sightCheck({ n: 7, d: 4 }, 4, 7).ok && F.sightCheck({ n: 7, d: 4 }, 8, 14).ok && F.sightCheck({ n: 7, d: 4 }, 3, 5).why === 'cut' && F.sightCheck({ n: 7, d: 4 }, 4, 6).why === 'place');
  { const t = { b: 8, d: 6, M: 24 }; check('découpeur : il faut le plus petit découpage commun', F.cutState(t, 3, 4).least && !F.cutState(t, 6, 8).least && F.cutState(t, 6, 8).same && !F.cutState(t, 1, 1).same); }
}
// --- Fraction écrite par l'élève ---
{ const F = (v, s) => T.Answer.frac(v, s), five = { t: 'frac', n: 5, d: 6 }, simp = { t: 'frac', n: 3, d: 4, simplest: true }, mix = { t: 'mixed', w: 3, n: 2, d: 5 };
  check('saisie : fraction exacte acceptée sans remarque', F({ n: ' 5 ', d: '6' }, five).ok && !F({ n: '5', d: '6' }, five).note);
  check('saisie : fraction égale acceptée avec la forme simple', F({ n: '10', d: '12' }, five).ok && F({ n: '10', d: '12' }, five).note.includes('5/6'));
  check('saisie : fraction fausse ou inversée refusée', !F({ n: '6', d: '5' }, five).ok && !F({ n: '5', d: '7' }, five).ok);
  check('saisie : la remarque propose la forme la plus simple', F({ w: '3', n: '2', d: '8' }, { t: 'mixed', w: 3, n: 2, d: 8 }).note.includes('3 + 1/4'));
  check('saisie : quand on demande de simplifier, la forme la plus simple est exigée', F({ n: '3', d: '4' }, simp).ok && !F({ n: '6', d: '8' }, simp).ok && F({ n: '6', d: '8' }, simp).note.includes('simplifier') && !F({ n: '1', d: '4' }, simp).note);
  check('saisie : entier + fraction inférieure à 1', F({ w: '3', n: '2', d: '5' }, mix).ok && F({ w: '3', n: '4', d: '10' }, mix).ok && !F({ w: '2', n: '7', d: '5' }, mix).ok && F({ w: '2', n: '7', d: '5' }, mix).note.includes('inférieure à 1') && !F({ w: '2', n: '3', d: '5' }, mix).ok);
  check('saisie : case vide, texte ou dénominateur nul signalés', [{ n: '', d: '6' }, { n: '5', d: 'x' }, { n: '2,5', d: '3' }, { n: '-1', d: '3' }].every(v => F(v, five).err) && F({ n: '5', d: '0' }, five).err.includes('0') && !!F({ w: '', n: '2', d: '5' }, mix).err);
}
// --- Toute fraction affichée est composée (numérateur au-dessus du dénominateur), même « …/12 » ou « (A − D)/D » ---
{ const raw = [], seen = new Set();
  const look = (where, s) => { if (!/\/|⟦/.test(s) || /^=SOMME\(\w+:\w+\)\/\d$/.test(s)) return; const left = T.UI.fracs(s).replace(/<[^>]*>/g, ''); if (/…\s*\/|\/\s*…|\?\/|\/\?|\)\s*\/\s*[0-9A-Z(]|⟦/.test(left)) raw.push(where + ' : ' + left.slice(0, 80)); };
  const walk = (where, o) => { if (typeof o === 'string') return look(where, o); if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o); for (const k of Object.keys(o)) walk(where + '.' + k, o[k]); };
  walk('CHAPTERS', T.CHAPTERS); walk('METHODS', T.METHODS);
  for (let i = 0; i < 300; i++) { const q = T.MethodKit.repBuild(); look('repères', q.prompt); look('repères', q.explain); }
  for (const k of Object.keys(T.FracKit._build)) for (let i = 0; i < 100; i++) { const q = T.FracKit.question(k); walk('gen.' + k, { p: q.prompt, c: q.choices, e: q.explain, s: (q.subs || []).map(x => x.t + ' ' + x.e) }); }
  check('fractions toujours composées dans les contenus', !raw.length, raw.slice(0, 4));
  const el = T.UI.h('h2', { text: 'Compléter 2/3 = ⟦…|12⟧' }); check('titre avec fraction à trou : composé', !/⟦|\/12/.test(el.innerHTML.replace(/<[^>]*>/g, '')) && el.innerHTML.includes('frac'), el.innerHTML);
  check('relecture : la fraction composée reste lisible dans l’export', T.Review.plain('a ⟦A − D|D⟧ b ⟦…|12⟧') === 'a (A − D)/D b …/12'); }
// Textes de méthodes sans mot du jeu
for (const id of Object.keys(T.METHODS)) check('fiche sans mot du jeu : ' + id, !GAME.test(JSON.stringify(T.METHODS[id], (k, v) => typeof v === 'function' ? '' : v)));
// Sauvegarde : migration d'une sauvegarde vide / abîmée / ancienne
for (const raw of [null, {}, { recentQ: 'x', questionHistory: 3, methods: 7 }, { methods: { pct: { recent: [1, 5, 0] } } }]) {
  const s = T.Storage.migrate(raw);
  check('migrate ' + JSON.stringify(raw), Array.isArray(s.recentQ) && Array.isArray(s.questionHistory) && s.methods.pct && s.methods.pct.recent.every(v => v === 0 || v === 1));
}
// Moteur de progression et méthodes
{
  const q = G.generate('medium'), st = T.getState();
  T.Progress.recordQuestionResult(q, false);
  check('historique : question ratée enregistrée', st.questionHistory.some(h => h.key === q.key && h.wrongCount === 1));
  const m = T.MethodEngine, id = 'pct';
  check('étoiles au départ = 0', m.methodStars(id) === 0);
  m.completeMethodLesson(id);
  check('★ leçon', m.methodStars(id) === 1);
  check('atelier 3/4 = ★', m.finishMethodWorkshop(id, 3).passed && m.methodStars(id) === 2);
  for (let i = 0; i < 8; i++) m.recordMethodResult({ method: id, schema: { k: 'part' } }, i !== 0);
  check('★ or après 6 sur 8', st.methods[id].gold && m.methodStars(id) === 3);
  m.methodOfferAnswer('proba', false); m.methodOfferAnswer('proba', false);
  check('snooze après 2 refus', st.methods.proba.snooze > Date.now());
}

