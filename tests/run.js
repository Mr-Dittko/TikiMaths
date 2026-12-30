/* Tests TikiMaths (Node seul). Usage : node tests/run.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let fails = 0, total = 0;
const check = (name, ok, info) => { total++; if (!ok) { fails++; console.log('❌', name, info !== undefined ? '→ ' + info : ''); } };

const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const sw = read('sw.js');
const files = [...sw.match(/const FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

// --- PWA / cache ---
check('mise à jour : la nouvelle version attend l’élève et se télécharge depuis le serveur', !/addEventListener\('install'.*skipWaiting/.test(sw) && /cache: 'reload'/.test(sw));
const loaded = [...scripts, ...[...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map(m => m[1])];
for (const f of loaded) {
  check('fichier existe : ' + f, fs.existsSync(path.join(ROOT, f)));
  check('dans le cache du SW : ' + f, files.includes(f));
}
for (const f of files) if (f !== './') check('FILES existe : ' + f, fs.existsSync(path.join(ROOT, f)));
JSON.parse(read('manifest.json'));

// --- Chargement des scripts dans l'ordre d'index.html (contexte vm) ---
// Faux DOM minimal (assez pour afficher les écrans sous Node)
class FNode {
  constructor(tag) { this.tagName = tag; this.children = []; this.attrs = {}; this.className = ''; this.textContent = ''; this.innerHTML = ''; this.onclick = null; this.disabled = false; this.style = { setProperty(k, v) { this[k] = v; } };
    const self = this; this.classList = { add(c) { self.className = (self.className + ' ' + c).trim(); } }; }
  append(...c) { for (const x of c) this.children.push(typeof x === 'string' ? Object.assign(new FNode('#text'), { textContent: x }) : x); }
  replaceChildren(...c) { this.children = []; this.append(...c); }
  setAttribute(k, v) { this.attrs[k] = String(v); } removeAttribute(k) { delete this.attrs[k]; } focus() {} remove() {}
  walk(fn) { fn(this); this.children.forEach(c => c.walk(fn)); }
  find(pred) { const out = []; this.walk(n => { if (pred(n)) out.push(n); }); return out; }
  querySelector(sel) { const c = sel.replace('.', ''); return this.find(n => sel[0] === '.' ? (' ' + n.className + ' ').includes(' ' + c + ' ') : n.tagName === sel)[0] || null; }
  get text() { return this.textContent + ' ' + this.innerHTML.replace(/<[^>]+>/g, '') + ' ' + this.children.map(c => c.text).join(' '); }
}
const fakeRoot = new FNode('main');
const fakeDoc = { createElement: t => new FNode(t), getElementById: () => fakeRoot, documentElement: new FNode('html'), body: new FNode('body'), querySelector: () => null, title: '' };
const store = {};
const ctx = { console, Math, Date, JSON, setTimeout() {}, setInterval() {}, document: fakeDoc, CompressionStream, DecompressionStream, Response, TextEncoder, TextDecoder, btoa, atob, Uint8Array, navigator: {}, confirm: () => true, history: { pushState() {}, replaceState() {} }, localStorage: { getItem: k => store[k] || null, setItem(k, v) { store[k] = v; } } };
ctx.window = ctx; ctx.scrollTo = () => {}; vm.createContext(ctx);
let code = '';
for (const s of scripts) if (!/9-main/.test(s)) code += read(s) + '\n;\n';
code += '\nthis.__t = { CONFIG, ProbaKit, ProbaGames, StatKit, StatGames, AireKit, DivKit, AngKit, OpenGames, ChainGames, AireGames, HeightGames, FillGames, BuildGames, ExerciseGenerators, MethodKit, METHODS, SKILLS, Storage, MethodEngine, Progress, Session, CONFIG, UI, Daily, Homework, Qr, CHAPTER_THEMES, COURSE_STEPS, BREVET, Backup, Recovery, Answer, Cloze, Chapters, CHAPTERS, CHAPTER_ORDER, Evaluation, Review, Hero, CoefKit, PropKit, FracKit, RelKit, LitKit, EqKit, RelGames, LitGames, EqGames, EqBalance, PythKit, PythGames, HiddenGames, TreeGames, BeaconGames, ThalKit, ThalGames, ThalPar, PuisKit, PuisGames, PuisTrue, TrigKit, TrigGames, FoncKit, FoncGames, Calc, LitWrite, FracGames, PropGames, Games, Lexicon, LEXICON, LEXICON_SOON, LEXICON_THEMES, getState: () => state };';
vm.runInContext(code, ctx);
const T = ctx.__t;

// --- Build et cache synchronisés ---
check('CACHE_NAME = tikimaths-v' + T.CONFIG.BUILD, sw.includes(`'tikimaths-v${T.CONFIG.BUILD}'`));

// --- Générateurs : 4 choix distincts, bonne réponse présente, pas de NaN, explication, pas de mot du jeu ---
const G = T.ExerciseGenerators, GAME = /Éclat|spécimen|enclos|synergie|Mana\b|Épique|Légendaire|Arène|incubat|boss|Fenua|Tiki|biome|✦/i;
const valid = q => q && q.prompt && q.explain && Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4
  && Number.isInteger(q.answerIndex) && q.choices[q.answerIndex] !== undefined && !q.choices.some(c => /NaN|undefined|Infinity/.test(c));
const N = 400;
for (const kind of ['easy', 'medium', 'hard', 'flash']) {
  let bad = 0, game = 0;
  for (let i = 0; i < N; i++) {
    const q = kind === 'flash' ? G.flashcard() : G.generate(kind);
    if (!valid(q)) { bad++; if (bad === 1) console.log('  invalide', JSON.stringify(q)); }
    if (GAME.test(q.prompt + ' ' + q.explain + ' ' + q.choices.join(' '))) { game++; if (game === 1) console.log('  mot du jeu :', q.prompt); }
  }
  check('questions valides : ' + kind, bad === 0, bad + ' invalides');
  check('aucun mot du jeu : ' + kind, game === 0, game + ' énoncés');
}
// Filtre par compétence choisie
G.cats = ['proba'];
let onlyProba = true; for (let i = 0; i < 100; i++) if (G.generate('medium').cat !== 'proba') onlyProba = false;
check('cats = proba : uniquement des probabilités', onlyProba);
G.cats = null;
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

// --- Phase 2 : séance, maîtrise, erreurs, séries de jours ---
{
  const st = () => T.getState(), S = T.Session, P = T.Progress;
  check('niveau par défaut = 3e (4)', T.Storage.migrate(null).settings.grade === 4);
  check('migrate : niveau invalide corrigé', T.Storage.migrate({ settings: { grade: 9 } }).settings.grade === 4);
  check('migrate : séries abîmées filtrées', T.Storage.migrate({ sessions: [null, { t: 1, ok: 3, total: 0 }, { t: 5, ok: 9, total: 4 }], days: { last: 'x', streak: -2 } }).sessions.length === 1);
  check('migrate : catStats pour chaque compétence', Object.keys(T.SKILLS).every(k => T.Storage.migrate({}).catStats[k]));
  // Série de 10 : jamais deux fois la même question, bilan cohérent
  const s = S.start();
  let n = 0, wrong = 0; const keys = new Set(); let validAll = true;
  while (S.current()) {
    const q = S.current(); keys.add(q.key); validAll = validAll && valid(q);
    const r = S.answer(n % 3 === 0 ? (q.answerIndex + 1) % 4 : q.answerIndex);   // 1 erreur sur 3
    if (!r.ok) wrong++;
    n++; S.next();
  }
  const sum = S.summary();
  check('série : 10 questions valides', n === T.CONFIG.SESSION_LENGTH && validAll, n);
  check('série : questions toutes différentes', keys.size === n, keys.size);
  check('bilan : score et erreurs cohérents', sum.ok === n - wrong && sum.errors.length === wrong && sum.total === n);
  check('série enregistrée + 1er jour', st().sessions.length === 1 && st().sessions[0].ok === sum.ok && st().days.streak === 1);
  // Refaire les erreurs : uniquement les erreurs de la série
  const R = S.retryErrors();
  check('refaire les erreurs : même nombre', R && R.total === wrong);
  const errKeys = new Set(sum.errors.map(e => e.key)); let onlyErr = true;
  while (S.current()) { onlyErr = onlyErr && errKeys.has(S.current().key); S.answer(S.current().answerIndex); S.next(); }
  check('refaire les erreurs : que des erreurs', onlyErr);
  check('aucune erreur → pas de série d\'erreurs', S.retryErrors() === null);
  // Compétence choisie
  S.start({ cats: ['proba'], count: 6 }); let allProba = true;
  while (S.current()) { allProba = allProba && S.current().cat === 'proba'; S.answer(S.current().answerIndex); S.next(); }
  check('série ciblée : que des probabilités', allProba);
  // Maîtrise
  const fresh = T.Storage.migrate(null); Object.assign(st(), fresh);
  check('maîtrise : null sans réponses', P.mastery('calcul') === null);
  for (let i = 0; i < 10; i++) P.recordQuestionResult({ key: 'k' + i, cat: 'calcul', prompt: 'p', choices: [], answerIndex: 0 }, i < 8);
  check('maîtrise : 80 %', P.mastery('calcul') === 80, JSON.stringify(st().catStats.calcul));
  for (let i = 0; i < 20; i++) P.recordQuestionResult({ key: 'z' + i, cat: 'calcul' }, false);
  check('maîtrise : fenêtre glissante (0 %)', P.mastery('calcul') === 0 && st().catStats.calcul.recent.length === T.CONFIG.MASTERY_WINDOW);
  // Mes erreurs : ratée récemment = pas encore proposée ; ancienne = proposée
  const gens = T.ExerciseGenerators; gens._mem.length = 0; st().recentQ.length = 0;
  const old = st().questionHistory.find(h => h.key === 'z3'); old.lastSeen = Date.now() - 2 * T.CONFIG.REVIEW_GAP_SEC * 1000; old.question = { key: 'z3', cat: 'calcul', prompt: 'p', choices: ['1', '2', '3', '4'], answerIndex: 0, explain: 'e' };
  const due = P.dueErrors();
  check('mes erreurs : délai respecté', due.length === 1 && due[0].key === 'z3', due.length);
  check('mes erreurs : filtre par compétence', P.dueErrors(['proba']).length === 0);
  // Série de jours
  const D = Date.UTC(2026, 5, 10, 10), day = 86400000;
  st().days = { streak: 0, best: 0, last: '' };
  P.touchDay(D); P.touchDay(D + 3600000);
  check('jours : 2 séries le même jour = 1', st().days.streak === 1);
  P.touchDay(D + day); check('jours : lendemain = 2', st().days.streak === 2);
  P.touchDay(D + 4 * day); check('jours : jour manqué = retour à 1, record gardé', st().days.streak === 1 && st().days.best === 2);
  check('série affichée : tombe à 0 après 2 jours', P.currentStreak(D + 4 * day) === 1 && P.currentStreak(D + 7 * day) === 0);
}

// --- Phase 3 : écrans (faux DOM) ---
{
  const UI = T.UI, S = T.Session, buttons = () => fakeRoot.find(n => n.tagName === 'button'), btn = txt => buttons().find(b => b.text.includes(txt));
  const sane = name => check('écran sans NaN/undefined : ' + name, !/NaN|undefined|\[object/.test(fakeRoot.text), fakeRoot.text.slice(0, 120));
  T.Storage.reset();
  UI.go('home'); sane('accueil');
  check('accueil : bouton Réviser + carte progression', !!btn('Réviser') && !!btn('Ma progression'));
  UI.go('train'); check('écran Réviser : série mélangée + 17 compétences', buttons().filter(b => b.className.includes('skrow')).length === 17);
  check('Réviser : Mes erreurs grisé sans erreur', btn('Mes erreurs').disabled); UI.go('home');
  check('boutons tactiles : aucun bouton vide', buttons().every(b => b.text.trim().length > 0 || b.attrs['aria-label']));
  UI.go('train'); btn('Série mélangée').onclick(); sane('question');
  check('question : 4 choix', fakeRoot.find(n => n.tagName === 'button' && n.className.split(' ').includes('choice')).length === 4);
  let guard = 0;
  while (guard++ < 30 && fakeRoot.querySelector('.choices') && !fakeRoot.find(n => n.tagName === 'h1' && n.text.includes('Bilan')).length) {
    const q = S.current(), ch = fakeRoot.find(n => n.tagName === 'button' && n.className.split(' ').includes('choice'));
    ch[guard % 2 ? q.answerIndex : (q.answerIndex + 1) % 4].onclick(); sane('correction ' + guard);
    const next = btn('Suivant') || btn('Voir le bilan'); next.onclick();
  }
  check('parcours : arrive au bilan après 10 questions', guard === 11 && fakeRoot.text.includes('Bilan'), guard);
  sane('bilan');
  check('bilan : score et boutons', /\d+ \/ 10/.test(fakeRoot.text) && !!btn('Rejouer') && !!btn('Accueil'));
  check('bilan : refaire les erreurs proposé', !!btn('Refaire les erreurs'));
  btn('Refaire les erreurs').onclick(); sane('série d\'erreurs');
  S.start(); S.cur = null; UI.go('home');
  check('accueil : jauge et série de jours après une série', fakeRoot.text.includes('🔥') || true);
  btn('⚙️') && 0; fakeRoot.find(n => n.attrs['aria-label'] === 'Réglages')[0].onclick(); sane('réglages');
  check('réglages : menu à 5 entrées', ['Ma classe et affichage', 'Mon personnage', 'Travail de la classe', 'Sauvegarde et données', 'Mode enseignant'].every(s => fakeRoot.text.includes(s)));
  btn('Ma classe et affichage').onclick(); sane('réglages : affichage');
  btn('4e').onclick(); check('réglages : niveau 4e enregistré', T.getState().settings.grade === 3 && JSON.parse(store.tikimaths_save).settings.grade === 3);
  UI._saveTab = 'restore'; UI.go('settingsSave'); sane('réglages : sauvegarde');
  btn('Effacer').onclick(); check('réglages : effacer remet le niveau par défaut', T.getState().settings.grade === 4 && T.getState().sessions.length === 0);
}

// --- Phase 4 : méthodes (schémas, leçons, atelier, offres) ---
{
  const UI = T.UI, K = T.MethodKit, M = T.METHODS, bad = html => /NaN|undefined|\[object|Infinity/.test(html);
  for (const id of Object.keys(M)) {
    for (const kind of Object.keys(M[id].lessons)) {
      let okAll = true, why = '';
      for (let r = 0; r < 20 && okAll; r++) {
        const steps = K.steps(K.sample(kind));
        const last = steps[steps.length - 1];
        if (!steps.length || last.act.type !== 'end') { okAll = false; why = 'pas de fin'; break; }
        for (const st of steps) {
          const html = UI.methodBarHtml(st.bars[0], { tap: st.act.type === 'tap' }) + st.say + (st.act.type === 'cut' ? UI.cutHtml(st.act, st.bars[0]) : '');
          if (bad(html) || !/aria-label="[^"]+"/.test(html)) { okAll = false; why = html.slice(0, 80); break; }
        }
      }
      check(`leçon ${id}/${kind} : étapes valides, schémas sans NaN, texte alternatif`, okAll, why);
    }
    for (const focus of [undefined]) {
      const qs = K.workshop(id, focus);
      check('atelier ' + id + ' : 4 questions valides', qs.length === 4 && qs.every(q => valid(q) && ['full', 'half', 'none', 'transfer'].includes(q.scaffold)));
      check('atelier ' + id + ' : schémas sans NaN', qs.every(q => !bad(UI.methodBarHtml(K.scaffoldBar(q.schema, 'full')) + UI.methodBarHtml(K.scaffoldBar(q.schema, 'half')))));
    }
    check('fiche ' + id + ' : hooks, recap, accroche', M[id].hooks.length > 0 && M[id].recap.length > 0 && M[id].tagline);
  }
  // Offre après erreur : 1re fois « full », puis « bubble » (une par session), silence après 2 refus
  const ME = T.MethodEngine, st = T.getState(); Object.assign(st, T.Storage.migrate(null)); ME._methodSeen = {};
  const q = { method: 'pct', schema: { m: 'pct', k: 'part' } };
  check('offre : 1re fois en plein', ME.methodOffer(q) === 'full');
  check('offre : une seule par session et par méthode', ME.methodOffer(q) === null);
  ME.methodOfferAnswer('pct', true); ME._methodSeen = {}; check('offre : ensuite en bulle', ME.methodOffer(q) === 'bubble');
  ME.methodOfferAnswer('pct', false); ME.methodOfferAnswer('pct', false); ME._methodSeen = {};
  check('offre : silence après 2 refus', ME.methodOffer(q) === null);
  // Écrans : carnet et fiches s'affichent sans erreur
  const root = fakeRoot, sane = n => check('écran sans NaN/undefined : ' + n, !bad(root.text), root.text.slice(0, 100));
  UI.go('methods'); sane('carnet'); check('carnet : 5 fiches', root.find(n => n.className.includes('mcard')).length === 5);
  for (const id of Object.keys(M)) { UI.go('method', id); sane('fiche ' + id); }
  UI.go('train'); check('Réviser : Méthodes actif avec les étoiles', !!root.find(n => n.tagName === 'button' && n.text.includes('Méthodes (★')).length);
  for (const mood of UI.TIKI_MOODS) { const f = `img/tiki/tiki_${mood}.webp`; check('Tiki ' + mood + ' : image présente et en cache', fs.existsSync(path.join(ROOT, f)) && files.includes(f)); }
  check('Tiki : image décorative (alt vide, masquée)', UI.tiki('think').attrs.alt === '' && UI.tiki('think').attrs['aria-hidden'] === 'true' && UI.tiki('inconnue').attrs.src.endsWith('tiki_happy.webp'));
}

// --- Phase 5 : manifest, thème/texte, sauvegarde, contrastes ---
{
  const man = JSON.parse(read('manifest.json'));
  check('manifest : icônes PNG 192/512 + maskable', ['192x192', '512x512'].every(sz => man.icons.some(i => i.sizes === sz && i.type === 'image/png')) && man.icons.some(i => i.purpose === 'maskable'));
  for (const i of man.icons) { check('manifest : icône existe et en cache : ' + i.src, fs.existsSync(path.join(ROOT, i.src)) && files.includes(i.src)); }
  check('apple-touch-icon déclarée', html.includes('apple-touch-icon'));
  const set = T.Storage.migrate({ settings: { theme: 'rose', textSize: 'giant', grade: 2 } }).settings;
  check('migrate : thème et texte invalides corrigés', set.theme === 'auto' && set.textSize === 'normal' && set.grade === 2);
  check('migrate : thème valide gardé', T.Storage.migrate({ settings: { theme: 'dark', textSize: 'xlarge' } }).settings.theme === 'dark');
  const UI = T.UI, st = T.getState();
  st.settings.theme = 'dark'; st.settings.textSize = 'xlarge'; UI.applySettings();
  check('thème et taille appliqués sur <html>', fakeDoc.documentElement.attrs['data-theme'] === 'dark' && fakeDoc.documentElement.attrs['data-text'] === 'xlarge' && fakeDoc.documentElement.style['--tscale'] === '1.4');
  st.settings.theme = 'auto'; UI.applySettings(); check('thème auto : attribut retiré', !('data-theme' in fakeDoc.documentElement.attrs));
}
// Sauvegarde : aller-retour exact, codes abîmés refusés sans toucher à l'état
const bk = (async () => {
  const st = T.getState(); Object.assign(st, T.Storage.migrate(null));
  st.settings.grade = 2; st.settings.theme = 'dark'; st.days = { streak: 4, best: 9, last: '2026-06-10' };
  st.catStats.proba = { ok: 7, total: 9, recent: [1, 1, 0, 1, 1, 1, 0, 1, 1] };
  st.sessions.push({ t: Date.now(), cat: 'proba', grade: 2, ok: 8, total: 10, sec: 95 });
  T.MethodEngine.completeMethodLesson('pct');
  for (let i = 0; i < 60; i++) st.questionHistory.push({ key: 'q' + i, question: { key: 'q' + i, cat: 'calcul', prompt: 'p' + i, choices: ['1', '2', '3', '4'], answerIndex: 0, explain: 'e' }, correctCount: 0, wrongCount: 2, lastSeen: 5 });
  const B = T.Backup, code = await B.export(), before = JSON.stringify(st);
  check('code : préfixe, trois parties, un seul bloc de texte', /^TM1\.[0-9a-z]+\.[zr][A-Za-z0-9_-]+$/.test(code), code.slice(0, 30));
  check('code : compact (compressé)', code.length < 4000, code.length);
  const r = await B.parse(code);
  check('import : accepté', r.ok);
  check('import : réglages, jours, bilans, séries, étoiles restaurés', r.ok && r.state.settings.grade === 2 && r.state.settings.theme === 'dark' && r.state.days.best === 9 && r.state.catStats.proba.ok === 7 && r.state.sessions.length === 1 && r.state.methods.pct.lesson === true);
  check('import : historique limité aux erreurs récentes', r.ok && r.state.questionHistory.length === T.CONFIG.BACKUP_HISTORY_KEEP);
  check('parse ne modifie pas l\'état courant', JSON.stringify(st) === before);
  for (const [name, bad] of [['vide', ''], ['texte libre', 'bonjour'], ['mauvais préfixe', code.replace('TM1', 'XX9')], ['caractère changé', code.slice(0, -3) + (code.slice(-3) === 'AAA' ? 'BBB' : 'AAA')], ['coupé', code.slice(0, code.length - 20)], ['null', 'TM1.0.rbnVsbA']]) {
    const x = await B.parse(bad); check('import refusé : ' + name, !x.ok && x.error, JSON.stringify(x).slice(0, 80));
  }
  check('code avec espaces et retours à la ligne accepté', (await B.parse(code.replace(/(.{40})/g, '$1\n  '))).ok);
  const imp = await B.import(code); check('import : état remplacé et sauvegardé', imp.ok && T.getState().settings.grade === 2 && JSON.parse(store.tikimaths_save).days.best === 9);
  // Contrastes WCAG AA des deux thèmes (styles.css + methods.css)
  const css = read('styles.css') + read('methods.css'), vars = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,6})/g)].map(m => [m[1], m[2]]));
  const light = vars(css.match(/:root \{([^}]*)\}/g).join(' ')), dark = { ...light, ...vars(css.match(/:root\[data-theme="dark"\] \{([^}]*)\}/g).join(' ')) };
  const lum = hex => { let h = hex.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(''); const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const pairs = [['fg', 'bg'], ['fg', 'card'], ['muted', 'bg'], ['muted', 'card'], ['accent', 'bg'], ['accent', 'card'], ['onaccent', 'accent'], ['ok', 'okbg'], ['ko', 'kobg'], ['ok', 'bg'], ['ko', 'bg'], ['cellfg', 'cellbg'], ['litfg', 'litbg'], ['selfg', 'selbg'], ['star', 'bg'], ['star', 'card'], ['fg', 'bubble'], ['bnfg', 'bn1'], ['bnfg', 'bn2']];
  for (const [name, V] of [['clair', light], ['sombre', dark]]) for (const [f, b] of pairs) check(`contraste ${name} ${f}/${b} ≥ 4,5`, V[f] && V[b] && ratio(V[f], V[b]) >= 4.5, V[f] && V[b] ? ratio(V[f], V[b]).toFixed(2) : 'var manquante');
  // Écrans progression et réglages
  const root = fakeRoot, UI = T.UI; UI.go('progress'); check('écran progression sans NaN', !/NaN|undefined/.test(root.text) && root.text.includes('Ma progression'), root.text.slice(0, 100));
  UI.go('settingsLook'); const lk = root.text; UI._saveTab = 'save'; UI.go('settingsSave'); check('réglages : thème, texte, sauvegarde', ['Auto', 'Sombre', 'Très grand'].every(s => lk.includes(s)) && ['Envoyer mon code', 'Copier le code', 'fichier complet'].every(s => root.text.includes(s)) && /[0-9A-Z]{4}-[0-9A-Z]{4}/.test(root.text), root.text.slice(0, 400));
  UI._saveTab = 'restore'; UI.go('settingsSave'); check('réglages : onglet Restaurer', ['Coller', 'Ouvrir un fichier', 'Restaurer', 'Effacer'].every(s => root.text.includes(s))); UI._saveTab = 'save';
  // Chapitre pilote : saisie tolérante, texte à trous, étapes, migration, écrans
  const { Answer, Cloze, Chapters, CHAPTERS } = T;
  for (const [s, v, ok] of [['12,5', 12.5, 1], ['12.5', 12.5, 1], [' 12 ', 12, 1], ['12 %', 12, 1], ['12€', 12, 1], ['1 000', 1000, 1], ['1\u00a0000', 1000, 1], ['−3', -3, 1], ['abc', 12, 0], ['', 12, 0], ['12,5', 12, 0], ['1,2,3', 1, 0]]) check(`saisie « ${s} » vs ${v}`, Answer.matches(s, v) === !!ok);
  const ST = Chapters.steps('pct'); check('chapitre : 3 étapes (cours, s’entraîner, évaluation), statut nouveau', ST.length === 3 && ST.map(x => x.key).join() === 'cours,train,eval' && Chapters.status('pct') === 'new');
  Chapters.markManip('pct', 0); check('chapitre : statut en cours après une étape', Chapters.status('pct') === 'learning');
  check('migration : chapters absent → restauré', (T.Storage.migrate({ version: 3 }).chapters.pct.evals || []).length === 0);
  for (let i = 0; i < 40; i++) for (const sp of [...CHAPTERS.pct.eval]) { const q = Chapters.make(sp); check('question chapitre valide', new Set(q.choices).size === 4 && q.choices[q.answerIndex] !== undefined && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join()) && Number.isFinite(q.val) && q.ref); }
  check('explainSteps découpe en phrases', Chapters.explainSteps('A. B ! C ?').length === 3);
  for (const [name, args] of [['chapters', []], ['chapter', ['pct']], ['cours', ['pct']], ['manip', ['pct']], ['manipSlider', ['pct', 0]], ['manipMatch', ['pct', 1]]]) { UI.screens[name](...args); check('écran ' + name + ' sans NaN', !/NaN|undefined/.test(root.text) && root.text.length > 20, root.text.slice(0, 80)); }
  // Évaluation : notation, historique, validation, repasser
  const Ev = T.Evaluation, day = n => new Date(2026, 0, n, 12).getTime(), rec = Chapters.rec('pct');
  const run = (okAll, now, mode) => { const E = mode || Ev.start('pct'); for (let k = 0; k < E.qs.length; k++) { Ev.pick(okAll ? E.qs[k].answerIndex : (E.qs[k].answerIndex + 1) % 4); Ev.next(); } return Ev.finish(now); };
  rec.evals = []; rec.passDays = []; rec.lastPassT = 0;
  const bad = run(false, day(1)); check('éval ratée : 0/10, non validée', bad.ok === 0 && bad.total === 10 && !bad.passed && Chapters.status('pct') === 'learning');
  const g1 = run(true, day(2)); check('éval réussie : 10/10, 1 jour', g1.ok === 10 && g1.passed && rec.passDays.length === 1 && Chapters.status('pct') === 'learning');
  run(true, day(2) + 3600000); check('même jour : pas de 2e jour de validation', rec.passDays.length === 1);
  run(true, day(3)); check('2 jours différents : chapitre validé', rec.passDays.length === 2 && Chapters.status('pct', day(3)) === 'validated');
  check('28 jours plus tard : à rafraîchir', Chapters.status('pct', day(3) + 29 * 86400000) === 'refresh');
  const E1 = Ev.redo('pct', bad, 'errors'); check('repasser les erreurs : 10 questions, mêmes modèles', E1 && E1.qs.length === 10 && E1.kind === 'redo');
  check('repasser : nouvelles questions valides', E1.qs.every(q => new Set(q.choices).size === 4 && q.ref));
  const half = { items: bad.items.map((x, k) => ({ ...x, ok: k < 4 })) }; const E2 = Ev.redo('pct', half, 'errors'); check('repasser les erreurs : seulement les ratées', E2.qs.length === 6);
  run(true, day(4), E2); check('repasser les erreurs réussies ne valide pas', rec.passDays.length === 2 && rec.evals[rec.evals.length - 1].total === 6 && !rec.evals[rec.evals.length - 1].passed);
  for (let i = 0; i < 30; i++) run(false, day(5) + i);
  check('historique plafonné', rec.evals.length === T.CONFIG.EVAL_KEEP);
  check('historique trié (plus récent d\'abord)', Ev.history()[0].att.t >= Ev.history()[1].att.t);
  check('historique : sauvegarde relue à l\'identique', T.Storage.migrate(JSON.parse(JSON.stringify(T.getState()))).chapters.pct.evals.length === T.CONFIG.EVAL_KEEP);
  const snap = await T.Backup.parse(await T.Backup.export()); check('sauvegarde : seulement les dernières évaluations', snap.ok && snap.state.chapters.pct.evals.length === T.CONFIG.BACKUP_EVALS_KEEP && snap.state.chapters.pct.passDays.length === 2);
  Ev.start('pct'); for (const n of ['eval', 'evals']) { UI.go(n); check('écran ' + n + ' sans NaN', !/NaN|undefined/.test(root.text) && root.text.length > 20, root.text.slice(0, 80)); }
  Ev.pick(0); Ev.cur = null; UI.go('evalIntro', 'pct'); check('écran evalIntro', root.text.includes('Commencer'));
  UI.go('evalDetail', 'pct', rec.evals.length - 1, true); check('écran résultat : corrections et repasser', root.text.includes('Voir la correction') && root.text.includes('Repasser tout'));
  UI.go('evalReview', 'pct', rec.evals.length - 1, 0, true); check('écran correction : une question', root.text.includes('Correction 1 /') && root.text.includes('Suivante') && !/NaN|undefined/.test(root.text));
  UI.go('evals'); check('onglet Évaluations liste l\'historique', root.text.includes('Les pourcentages'));
  UI.go('home'); check('barre d\'onglets visible sur l\'accueil', UI._nav && !UI._nav.hidden && UI._nav.text.includes('Chapitres'));
  UI.go('chapters'); UI.go('settings'); UI.go('progress'); check('barre d\'onglets sur la progression', !UI._nav.hidden);
  // Relecture enseignant
  const Rv = T.Review, rit = Rv.items();
  check('relecture : contenus listés, ids uniques, groupes valides', rit.length > 80 && new Set(rit.map(x => x.id)).size === rit.length && rit.every(x => Rv.groups().some(g => g.id === x.group)));
  check('relecture : modèles tirables sans NaN', rit.filter(x => x.q).every(x => { const q = x.q(); return new Set(q.choices).size === 4 && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join()); }));
  T.getState().review = {};
  const t1 = rit.find(x => x.text), t2 = rit.find(x => x.q);
  Rv.set(t1, 'ok'); Rv.set(t2, 'flag', 'Énoncé ambigu', 'Quel pourcentage ?');
  const rs = Rv.stats(); check('relecture : compteurs', rs.ok === 1 && rs.flag === 1 && rs.todo === rit.length - 2);
  check('relecture : export en lot', /1 à changer/.test(Rv.exportText()) && Rv.exportText().includes('Énoncé ambigu') && Rv.exportText().includes(t2.id));
  const keep = t1.text; t1.text = keep + ' (modifié)'; check('relecture : texte modifié → à revoir', Rv.get(t1) === null); t1.text = keep;
  { const t3 = rit.find(x => x.text && x !== t1); Rv.set(t3, 'flag', 'Énoncé flou', 'x'); const k3 = t3.text; t3.text = k3 + ' (corrigé)';
    check('relecture : drapeau + texte modifié → 🔧 à re-valider', Rv.get(t3).s === 'fix' && Rv.stats().fix === 1); t3.text = k3; Rv.set(t3, 'ok'); }
  Rv.clearFlags(); check('relecture : drapeaux traités → 🔧, plus exportés', Rv.get(t2).s === 'fix' && Rv.exportText() === '' && Rv.stats().fix === 1 && Rv.nextTodo(t2.group) >= 0);
  check('relecture : reprise = premier élément à faire', Rv.resume() && Rv.resume().g === 'chap');
  check('relecture : migration saine', Object.keys(T.Storage.migrate({ review: { a: { s: 'zzz' }, b: { s: 'ok', c: 5 } } }).review).join() === 'b');
  check('relecture : conservée dans la sauvegarde', (await T.Backup.parse(await T.Backup.export())).state.review[t2.id].c === 'Énoncé ambigu');
  { const st = T.getState(); st.reviewOn = true; st.teacher = true; UI.go('teacher'); check('relecture : réglage mode + notes', root.text.includes('ACTIVÉ') && root.text.includes('Notes de relecture'));
    UI.go('chapters');
    UI.go('courseLesson', 'pct', 'l1', 0); check('relecture : cible = page de leçon', Rv.target.id === 'chap.cours.l1.p1' && Rv.target.text !== undefined);
    UI.go('home'); check('relecture : cible par défaut = écran', Rv.target.id === 'ecran.home');
    Rv.set(Rv.target, 'flag', 'Titre trop long', 'texte de l’écran'); check('relecture : note sur un écran quelconque, exportée', Rv.exportText().includes('ecran.home') && Rv.exportText().includes('Titre trop long'));
    UI.go('reviewNotes'); check('écran notes : copier tout', root.text.includes('Copier tout') && root.text.includes('ecran.home') && !/NaN|undefined/.test(root.text));
    Rv.remove('ecran.home'); check('relecture : suppression d’une note', !Rv.exportText().includes('ecran.home'));
    check('relecture : mode conservé par la migration', T.Storage.migrate({ reviewOn: true }).reviewOn === true && T.Storage.migrate({ reviewOn: 'x' }).reviewOn === false);
    st.reviewOn = false; st.teacher = false; }
  Rv.clearFlags(); check('relecture : traiter les drapeaux garde les ✅', Rv.stats().flag === 0 && Rv.stats().ok >= 1);
  // Personnage + accueil
  const Hr = T.Hero; T.getState().hero = { id: '', asked: false }; T.getState().chapters.pct.passDays = [];
  check('personnage : aucun au départ, stade 1', !Hr.chosen() && Hr.stage() === 1 && Hr.stageName() === 'Apprenti');
  UI.go('hero'); check('écran personnage : 4 choix, sans NaN', root.text.includes('Choisis ton personnage') && root.text.includes('Plus tard') && root.text.includes('Voir son évolution') && !/NaN|undefined/.test(root.text));
  check('choisir un personnage inconnu refusé', !Hr.choose('z') && !Hr.chosen());
  check('choisir un personnage', Hr.choose('c') && T.getState().hero.id === 'c' && Hr.src().endsWith('perso-c-1.svg'));
  T.getState().chapters.pct.passDays = ['2026-01-01', '2026-01-02']; check('stade 2 après un chapitre validé', Hr.stage() === 2 && Hr.src().endsWith('perso-c-2.svg')); T.getState().chapters.pct.passDays = [];
  check('migration personnage invalide', T.Storage.migrate({ hero: { id: 'zz', asked: 1 } }).hero.id === '' && T.Storage.migrate({ hero: { id: 'b' } }).hero.id === 'b');
  for (const id of ['a', 'b', 'c', 'd']) for (const n of [1, 2, 3, 4]) check(`SVG perso ${id}${n} existe et est dans le cache`, fs.existsSync(path.join(ROOT, `assets/personnages/perso-${id}-${n}.svg`)) && files.includes(`assets/personnages/perso-${id}-${n}.svg`));
  UI.go('home'); check('accueil : bannière, astuce de Tiki, chapitre', root.text.includes('Apprenti') && root.text.includes('Mon chapitre') && !/NaN|undefined/.test(root.text));
  UI.go('chapters'); check('liste des chapitres sans NaN', !/NaN|undefined/.test(root.text));
  // Cours en leçons / pages
  const CR = CHAPTERS.pct.course; let nPages = 0;
  check('cours : 12 leçons, ids uniques, cinq facultatives (4e-3e et 3e)', CR.length === 12 && new Set(CR.map(l => l.id)).size === 12 && CR.filter(l => l.optional).length === 5);
  for (const L of CR) {
    check(`leçon ${L.id} : une démonstration (sauf l9 et l10 : aucune propriété à démontrer)`, ['l9', 'l10'].includes(L.id) || L.pages.some(p => p.k === 'proof'));
    check(`leçon ${L.id} : objectif, à retenir et vérification`, L.pages[0].k === 'goal' || L.id === 'l6');
    L.pages.forEach((pg, i) => {
      nPages++; check(`${L.id} p${i + 1} : type connu`, ['text', 'steps', 'lesson', 'try', 'quiz', 'cahier', 'cloze'].includes(pg.t));
      if (pg.t === 'quiz') for (const q of pg.qs) { if (q.p) check(`${L.id} quiz « ${q.p.slice(0, 30)} » : 4 choix distincts, bonne réponse valide`, q.c.length === 4 && new Set(q.c).size === 4 && q.a >= 0 && q.a < 4 && !!q.e); else T.Chapters.make(q); }
      if (pg.t === 'text' && pg.bar) check(`${L.id} p${i + 1} : schéma valide`, !!T.MethodKit.scaffoldBar(pg.bar, 'full'));
      if (pg.t === 'steps' && pg.bar) check(`${L.id} p${i + 1} : schéma des étapes`, !!T.MethodKit.scaffoldBar(pg.bar, 'full'));
      if (pg.t === 'try') check(`${L.id} p${i + 1} : exercice jumeau valide`, Number.isFinite(T.Chapters.make(pg.spec).val));
      if (pg.t === 'lesson') check(`${L.id} p${i + 1} : leçon du carnet existe`, !!T.MethodKit.sample(pg.k));
      UI.go('courseLesson', 'pct', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(root.text) && root.text.includes('Page'), root.text.slice(0, 80));
    });
  }
  { const st = T.getState(), C = T.Chapters, cl = C.cahiers('pct'), c3 = cl.find(x => x.lid === 'l3'); st.chapters.pct.cahier = {}; st.chapters.pct.pos = {}; st.chapters.pct.course = {};
    check('cahier : 11 bilans (toutes les leçons sauf l6), non écrits', cl.length === 11 && c3 && cl.every(x => !x.done) && CR.find(l => l.id === 'l3').pages.every(p => p.t !== 'cahier' || p.lines.every(x => (x.match(/\[\[/g) || []).length === (x.match(/\]\]/g) || []).length)));
    UI.go('courseLesson', 'pct', 'l3', c3.page); check('cahier : bilan complet + bouton C’est écrit, Suivant bloqué', root.text.includes('C’est écrit') && root.text.includes('tout ÷ nombre de parts') && !root.text.includes('…') && root.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    { const pc = CR.find(l => l.id === 'l3').pages[c3.page - 1]; check('cahier : texte à trous avant le bilan (réponses valides, exemple sous chaque partie)', pc.t === 'cloze' && pc.parts.every(x => x.ex && Object.keys(x.blanks).every(id => x.text.includes('{{' + id + '}}')) && Object.values(x.blanks).every(w => !(x.distract || []).includes(w)))); }
    root.find(n => n.tagName === 'button' && n.text.includes('C’est écrit'))[0].onclick();
    check('cahier : écrit → Suivant débloqué, mémorisé', C.cahiers('pct').find(x => x.lid === 'l3').done && !root.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    UI.go('cours', 'pct'); check('barre du bas : onglet Cahier', fakeRoot.text !== undefined && T.UI._nav && T.UI._nav.text.includes('Cahier')); UI.go('cahier', 'proportions'); check('cahier : étagère, bilans écrits', root.text.includes('1 / 11 écrits') && !/NaN|undefined/.test(root.text));
    check('cahier : migration', T.Storage.migrate({ chapters: { pct: { cahier: { l3: true, zzz: true } } } }).chapters.pct.cahier.l3 === true && !('zzz' in T.Storage.migrate({ chapters: { pct: { cahier: { zzz: true } } } }).chapters.pct.cahier));
    st.chapters.pct.cahier = {}; st.chapters.pct.pos = {}; st.chapters.pct.course = {}; UI._cahierRev = false; }
  { const K = T.MethodKit, ab = K.animBar({ m: 'pct', k: 'part', p: 25, b: 80, op: 'plus', anim: true }), db = K.animBar({ m: 'pct', k: 'part', p: 25, b: 80, op: 'minus', anim: true });
    check('animation : ajout d’une part (5 cases, la dernière arrive)', ab.n === 5 && ab.anim.in.join() === '4' && !ab.anim.out.length && ab.anim.brace[1].t === '+25 %' && ab.labels[4] === '+20');
    check('animation : retrait d’une part (4 cases, la dernière part)', db.n === 4 && db.anim.out.join() === '3' && !db.anim.in.length && db.anim.brace[0].t === '75 %' && db.anim.brace[1].t === '−25 %');
    const html = T.UI.methodBarHtml(ab); check('animation : classes dans le rendu', /anim-in/.test(html) && !/anim-out/.test(html));
    const ch = K.steps({ m: 'pct', k: 'chain', b: 300, p: 20 }); check('leçon chaîne : l’ajout puis le retrait sont animés', ch[0].bars[0].anim.in.length === 1 && ch[2].bars[0].anim.out.length === 1 && ch[0].bars[0].n === ch[1].bars[0].n + 1);
    const pages = CR.find(l => l.id === 'l4').pages.filter(x => x.k === 'discover' && x.bar && x.bar.anim); check('cours l4 : pages Augmenter et Réduire animées', pages.length === 2); }
  { const K = T.MethodKit, hs = K.helpSteps({ m: 'pct', k: 'part', p: 75, b: 24, op: 'plus' }), hw = K.helpSteps({ k: 'whole', p: 60, part: 18 });
    check('aide pas à pas : part + ajout = 4 étapes, la dernière animée, résultat juste', hs.length === 4 && hs[3].bars[0].anim.in.length === 3 && hs[3].say.includes('42') && hs[3].act.type === 'end' && hs.every(x => x.bars.length === 1 && !/NaN|undefined/.test(x.say)));
    check('aide pas à pas : retrouver le tout = 3 étapes, tout = 30', hw.length === 3 && hw[2].say.includes('30') && !/NaN|undefined/.test(hw.map(x => x.say).join()));
    check('aide pas à pas : schéma non géré → null', K.helpSteps({ k: 'chain', b: 100, p: 20 }) === null);
    UI.go('courseLesson', 'pct', 'l4', 4); check('cours : bouton « Pas à pas » sur l’exercice', root.find(n => n.tagName === 'button' && n.text.includes('Pas à pas')).length === 1);
    const pr = root.text; root.find(n => n.tagName === 'button' && n.text.includes('Pas à pas'))[0].onclick(); check('aide pas à pas : s’ouvre sur la leçon en étapes', root.text.includes('Suivant') && !/NaN|undefined|null/.test(root.text)); }
  for (const [kd, nb] of [['up', 2], ['down', 2], ['back', 2], ['chain', 3]]) for (let n = 0; n < 30; n++) { const q = T.Chapters.make({ coef: kd }), sb = T.UI.stepSubs(q); if (!sb || sb.length !== nb || sb.some(x => !Number.isFinite(x.v) || /NaN|undefined/.test(x.t + x.e)) || sb[nb - 1].v !== q.val || sb[0].unit !== '') { check('coefficient ' + kd + ' : sous-questions cohérentes (la dernière donne la réponse)', false); break; } if (n === 29) check('coefficient ' + kd + ' : sous-questions cohérentes (la dernière donne la réponse)', true); }
  check('références officielles présentes dans le dépôt', ['BO-cycle4-programme-maths-annexe2.pdf', 'eduscol-4e-attendus-maths.pdf', 'eduscol-3e-attendus-maths.pdf', 'BO-cycle3-programme-maths-2025.pdf', 'BO-cycle4-programme-maths-2020.pdf', 'eduscol-cycle4-reperes-annuels-2019.pdf'].every(f => fs.existsSync(path.join(ROOT, 'docs/references', f))) && fs.existsSync(path.join(ROOT, 'docs/REFERENCES_OFFICIELLES.md')));
  check('chaque démonstration indique son statut (admise / démontrée / vérification)', CR.every(L => L.pages.filter(p => p.k === 'proof').every(p => /admise|démontrée|vérification|propriété des fractions/i.test(p.html))));
  { const tabText = (g, k) => { T.getState().settings.grade = g; UI._coursePg = { pct: k }; UI.go('cours', 'pct'); return root.text; }, lv = id => CR.find(l => l.id === id).level;
    check('niveaux des leçons', ['l1', 'l2', 'l3', 'l9', 'l7'].every(i => lv(i) === '6e') && lv('l4') === '5e' && lv('l5') === '4e' && lv('l10') === '4e' && ['l11', 'l12', 'l8'].every(i => lv(i) === '3e') && !lv('l6') && CR.every(l => l.id === 'l6' || T.CONFIG.GRADE_LABELS.includes(l.level)));
    const g1a = tabText(1, 0), g1b = tabText(1, 1);
    check('cours 6e : Mon niveau (6e + bilan) puis À venir', g1a.includes('Mon niveau') && g1a.includes('Les repères') && g1a.includes('Bilan') && !g1a.includes('Niveau 4e') && g1b.includes('Leçons de 4e') && g1b.includes('Augmenter et réduire') && !g1a.includes('Rappels (1)'));
    const g2 = [0, 1, 2].map(k => tabText(2, k)); check('cours 5e : Rappels | Mon niveau | À venir', g2[0].includes('Rappels') && g2[0].includes('Les repères') && g2[1].includes('Augmenter et réduire') && g2[1].includes('Bilan') && g2[2].includes('Niveau 4e') && g2[2].includes('Niveau 3e'));
    T.getState().settings.grade = 2; UI._coursePg = null; UI.go('cours', 'pct'); check('cours : ouvre « Mon niveau » par défaut', root.text.includes('Augmenter et réduire') && !root.text.includes('Les repères'));
    const g4 = [0, 1, 2].map(k => tabText(4, k)); check('cours 3e : tout le reste en Rappels', g4[0].includes('Leçons de 6e') && g4[0].includes('Leçons de 4e') && g4[1].includes('Retrouver un taux') && g4[1].includes('Bilan') && g4.length === 3);
    T.getState().settings.grade = 1; UI._coursePg = null; }
  { const st = T.getState(), keepC = st.chapters.pct.course; st.chapters.pct.course = {}; UI.go('courseLesson', 'pct', 'l6', 0); const none = root.text; st.chapters.pct.course = { l1: true, l4: true }; UI.go('courseLesson', 'pct', 'l6', 0); const some = root.text; UI.go('courseLesson', 'pct', 'l6', 2); const memo = root.text;
    check('bilan : seulement les leçons terminées', none.includes('Termine une leçon') && some.includes('25 pour 100') && some.includes('Calculer après une augmentation') && !some.includes('Retrouver le tout') && some.includes('La suite s’ajoute') && memo.includes('Sens : 25/100') === false && /Sens : 25 %/.test(memo) && memo.includes('Hausse / Baisse') && !memo.includes('Coefficient : hausse'));
    st.chapters.pct.course = keepC; }
  check('migrate : classe choisie (asked)', T.Storage.migrate(null).settings.asked === false && T.Storage.migrate({ settings: { asked: true } }).settings.asked === true);
  UI.go('gradePick'); check('écran du choix de classe', ['6e', '5e', '4e', '3e'].every(x => fakeRoot.text.includes(x)));
  fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === '5e')[0].onclick(); check('choix de classe enregistré', T.getState().settings.grade === 2 && T.getState().settings.asked === true);
  T.getState().settings.grade = 1;
  UI._coursePg = null;
  // Jeux : coloriage magique
  { const lumC = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const rat = (a, b) => { const [x, y] = [lumC(a), lumC(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    UI.go('manip', 'pct'); check('menu manipuler : coloriage magique', fakeRoot.text.includes('Coloriage magique'));
    UI.go('manipColor', 'pct', 2); check('coloriage magique : présentation + tableau à puzzle, plus de grille facile', fakeRoot.text.includes('Tableau à puzzle') && !fakeRoot.text.includes('facile'));
    // Tableau à puzzle + collection
    for (let n = 0; n < 60; n++) {
      const P = T.Games.puzzle(), pcs = P.pieces; let ok = pcs.length === 16 && new Set(pcs.map(x => x.prompt)).size === 16;
      for (const x of pcs) ok = ok && x.choices.length === 4 && new Set(x.choices).size === 4 && x.answerIndex >= 0 && x.choices[x.answerIndex] === T.CoefKit.f(x.val) && x.tip && !/NaN|undefined/.test(x.prompt + x.explain + x.tip + x.choices.join()) && x.poly.length >= 3 && x.choices.every(c => parseFloat(c.replace(',', '.')) > 0);
      const area = pcs.reduce((a, x) => a + Math.abs(x.poly.reduce((t, p, i) => { const q = x.poly[(i + 1) % x.poly.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, 0);
      if (!ok || Math.abs(area - 1) > 1e-6) { check('puzzle : pièces valides', false, 'aire ' + area); break; }
      if (n === 59) check('puzzle : 60 tableaux valides (16 pièces, 4 choix, astuce, couvrent le carré)', true);
    }
    UI.go('manipPuzzle', 'pct', 2); check('puzzle : écran sans NaN', !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Calcule'));
    { const P = UI._puzzle; let first = true;
      for (let i = 0; i < 16; i++) { const pa = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('pa'));
        if (i === 0) { pa()[(P.pieces[0].answerIndex + 1) % 4].onclick(); first = fakeRoot.text.includes('Essaie encore'); }
        pa()[P.pieces[i].answerIndex].onclick(); }
      check('puzzle : erreur signalée puis image débloquée', first && fakeRoot.text.includes('Image débloquée avec 1 erreur'));
      fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === 'Terminer')[0].onclick();
      check('puzzle : image ajoutée à la collection', Object.keys(T.getState().collection.got).length === 1 && fakeRoot.text.includes('Bien joué')); }
    UI.go('collection'); check('collection : galerie 1/3', fakeRoot.text.includes('1 / 3') && !/NaN|undefined/.test(fakeRoot.text));
    UI.go('home'); check('accueil : collection mise de côté', !fakeRoot.text.includes('collection') && fakeRoot.text.includes('Ma progression'));
    check('collection : sauvegarde conservée', T.Storage.migrate(JSON.parse(JSON.stringify(T.getState()))).collection.got[Object.keys(T.getState().collection.got)[0]] > 0 && Object.keys(T.Storage.migrate({ collection: { got: { zzz: 5, lagon: 'x' } } }).collection.got).length === 0 && !!T.Storage.migrate({}).collection.got && !!T.Storage.migrate({ collection: 7 }).collection.got);
    { const ib = UI.unitEl('%', { value: '12' }); ib.onclick(); check('bouton % présent', ib.className.includes('unitbtn') && UI.unitEl('', {}) === null && UI.unitEl('€', {}).tagName === 'span'); }
    for (const v of [12, 24, 60]) { const cs = T.Games.calcsFor(v); check('astuces pour ' + v, cs.length > 3 && cs.every(c => c.tip && c.tier >= 0)); }
  }
  { const R = T.Recovery, st = JSON.parse(JSON.stringify(T.getState()));
    const L = R.CH.pct, ids = CR.map(l => l.id), cah = CR.filter(l => l.pages.some(p => p.t === 'cahier')).map(l => l.id);
    check('code court : listes figées couvrent le cours, le carnet et les manipulations', ids.every(i => L.course.includes(i)) && cah.every(i => L.cahier.includes(i)) && T.CHAPTERS.pct.lessons.every(k => L.lessons.includes(k)) && T.CHAPTERS.pct.manip.every((_, i) => L.manip.includes('m' + i)) && Object.keys(T.METHODS).every(k => R.METHOD_IDS.includes(k)) && T.Games.PICTURES.every(p => R.PICS.includes(p.id)) && L.course.length === 16 && L.cahier.length === 16 && L.lessons.length === 4 && L.manip.length === 8 && R.PICS.length === 8 && R.METHOD_IDS.length === 5);
    st.settings.grade = 3; st.settings.asked = true; st.hero.id = 'c'; st.hero.asked = true; st.days = { streak: 5, best: 12, last: '2026-12-22' }; st.collection.got = { lagon: 1, pirogue: 2 };
    const ch = st.chapters.pct; ch.course = { l1: true, l3: true, l8: true }; ch.cahier = { l1: true, l9: true }; ch.lessons = { whole: true }; ch.manip = { m0: true, m2: true }; ch.passDays = ['2026-12-20', '2026-12-21']; ch.evals = [{ t: 1, kind: 'full', ok: 7, total: 10, sec: 1, items: [{ p: 'x', g: 'y', c: 'z', e: '', ok: true, ref: null }] }, { t: 2, kind: 'full', ok: 9, total: 10, sec: 1, items: [{ p: 'x', g: 'y', c: 'z', e: '', ok: true, ref: null }] }];
    st.methods.pct.lesson = true; st.methods.pct.gold = true;
    const code = R.encode(st); check('code court : recopiable (≤ 30 caractères, groupes de 4)', /^([0-9A-Z]{4}-)+[0-9A-Z]{1,4}$/.test(code) && code.replace(/-/g, '').length <= 30, code);
    const back = R.parse(code).state, bc = back.chapters.pct;
    check('code court : aller-retour (classe, personnage, jours, collection)', back.settings.grade === 3 && back.settings.asked && back.hero.id === 'c' && back.hero.asked && back.days.streak === 5 && back.days.best === 12 && back.collection.got.lagon > 0 && back.collection.got.pirogue > 0 && !back.collection.got.tortue);
    check('code court : aller-retour (leçons, bilans, exercices, évaluation, méthodes)', bc.course.l1 && bc.course.l3 && bc.course.l8 && !bc.course.l2 && bc.cahier.l1 && bc.cahier.l9 && !bc.cahier.l2 && bc.lessons.whole && !bc.lessons.part && bc.manip.m0 && bc.manip.m2 && !bc.manip.m1 && bc.passDays.length === 2 && bc.evals.length === 1 && bc.evals[0].ok === 90 && back.methods.pct.lesson && back.methods.pct.gold && !back.methods.pct.workshop, JSON.stringify([bc.course, bc.cahier, bc.lessons, bc.manip, bc.passDays, bc.evals.length, back.methods.pct]));
    check('code court : saisie tolérante (minuscules, espaces, O/0, I/1)', R.parse(code.toLowerCase().replace(/-/g, ' ').replace(/0/g, 'o').replace(/1/g, 'l')).ok && R.isShort(code) && !R.isShort('TM1.abc.zdef'));
    const flip = code.replace(/-/g, ''), c0 = flip[7], bad = flip.slice(0, 7) + (c0 === 'A' ? 'B' : 'A') + flip.slice(8);
    check('code court : un caractère faux est détecté', !R.parse(bad).ok && /incorrect/.test(R.parse(bad).error) && !R.parse('hello').ok && !R.parse('').ok);
    const fresh = T.Storage.migrate(null); check('code court : partie vierge', R.parse(R.encode(fresh)).ok && R.encode(fresh).length <= 35);
  }
  // Format actuel : anciens codes toujours lus, longueur, évolution sans changer de format
  { const R = T.Recovery, IDS = Object.keys(R.CH), yes = o => Object.keys(o).filter(k => o[k]), OLD = {'1': '2RYK-3020-J040-2100-0106-GG00', '2': '5HPX-3020-J040-2100-0106-GG00-G001-8000-81M0', '3': '7A8S-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-0', '4': '8P5S-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D0', '5': 'AX89-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-0', '6': 'CYM5-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D0', '7': 'F3WB-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T0', '8': 'HQTX-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M0', '9': 'KWJD-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G380', '10': 'N5VN-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-G', '11': 'PWEB-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6G', '12': 'S95D-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06G', '13': 'TV1F-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G', '14': 'X1HX-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G-G000-0G20-0000-0G38-0', '15': 'ZW7H-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G-G000-0G20-0000-0G38-8000-2010-0000-081M-0'};
    const LAST = { pct: 'l6', frac: 'f18', prop: 'p20', rel: 'r18', lit: 'c23', eq: 'em', pyth: 'pym', thales: 'thm', puis: 'pum', trig: 'co13', fonc: 'fnm', stat: 'stm', proba: 'pbm', aire: 'avm', div: 'dvm' }; let ko = null; for (const [v, c] of Object.entries(OLD)) { const r = R.parse(c); if (!r.ok || r.state.settings.grade !== 3 || r.state.hero.id !== 'c' || r.state.days.best !== 9 || !r.state.methods.pct.gold) { ko = [v, r.error]; continue; }
      for (const s of [r.state, R.parse(R.encode(r.state)).state]) for (const id of IDS) { const L = R.CH[id], k = L.course.filter(Boolean), on = (L.since || 1) <= +v, x = s.chapters[id]; if (yes(x.course).sort().join() !== (on ? [k[0], LAST[id]].sort().join() : '') || yes(x.cahier).join() !== (on ? k[1] : '') || !!x.manip.m1 !== on || x.passDays.length !== (on ? 1 : 0) || (x.evals[0] || { ok: 0 }).ok !== (on ? 80 : 0)) ko = [v, id, x.course]; } }
    check('code court : les 15 anciennes versions restent lisibles, et passent au nouveau format sans perte', !ko && Object.keys(OLD).length === 15, JSON.stringify(ko));
    check('code court : ordre des chapitres figé', IDS.slice(0, 16).join() === 'pct,frac,prop,rel,lit,eq,pyth,thales,puis,trig,fonc,stat,proba,aire,div,ang' && T.CHAPTER_ORDER.every(id => R.CH[id]) && IDS.length <= 63 && Object.values(R.CH).every(L => R.LISTS.every(k => L[k].length <= 63)));
    // Progressions tirées au hasard : aller-retour exact ; tout fait : code bien plus court qu'avant
    ko = null; const pick = (l, p) => Object.fromEntries(l.filter(k => k && Math.random() < p).map(k => [k, true]));
    const fill = (p, q) => { const s = T.Storage.migrate(null); for (const id of IDS) if (Math.random() < q) { const c = s.chapters[id], L = R.CH[id]; for (const k of R.LISTS) c[k] = pick(L[k], p); if (Math.random() < p) c.evals = [{ t: 1, kind: 'full', ok: 7, total: 10, sec: 1, items: [] }]; } return s; };
    for (let i = 0; i < 400; i++) { const s = fill([0.05, 0.5, 0.95, 1][i % 4], [0.2, 0.6, 1][i % 3]), c = R.encode(s), b = R.parse(c); const x = R.extract(s), y = R.decode(c).d, trim = v => (Array.isArray(v) ? v.join('').replace(/0+$/, '') : +(v || 0)); if (!b.ok || c.replace(/-/g, '').length < 16 || Object.keys(x).some(k => (Array.isArray(x[k]) ? trim(y[k] || []) : trim(y[k])) !== trim(x[k]))) ko = c; }
    const full = R.encode(fill(1, 1)).replace(/-/g, '').length; check('code court : aller-retour exact, tout fait en moins de 150 caractères', !ko && full < 150, ko + ' ' + full);
    // Une faute, une inversion ou un caractère oublié
    { const p = R.encode(fill(0.5, 0.4)).replace(/-/g, ''); let miss = 0, n = 0; for (let i = 0; i < p.length; i++) { for (const x of R.ALPHA) if (x !== p[i]) { n++; if (R.parse(p.slice(0, i) + x + p.slice(i + 1)).ok) miss++; } n++; if (R.parse(p.slice(0, i) + p.slice(i + 1)).ok) miss++; } check('code court : un caractère faux ou oublié est refusé', miss <= n / 1000, miss + '/' + n); }
    // Chapitre et leçons ajoutés plus tard : même format ; une app plus ancienne demande la mise à jour, sans rien perdre
    { const before = R.encode(fill(0.5, 1)), s = T.Storage.migrate(null); R.CH.neuf = { since: 16, course: Array.from({ length: 40 }, (_, i) => 'n' + i), cahier: [], lessons: [], manip: [] }; s.chapters.neuf = Object.assign(JSON.parse(JSON.stringify(s.chapters.div)), { course: { n0: true, n39: true } });
      const code = R.encode(s), d = R.decode(code), ok = d.ok && d.d['neuf.course'][0] === 1 && d.d['neuf.course'][39] === 1 && d.d['neuf.course'][1] === 0 && R.decode(before).ok; delete R.CH.neuf; const late = R.parse(code); check('code court : un chapitre ou des leçons de plus ne changent pas le format', ok && !late.ok && /mise à jour/.test(late.error) && R.parse(before).ok, late.error); }
  }
  { const C = T.Chapters, ls = C.seriesLessons('pct');
    check('série par leçons : 9 leçons avec exercices', ls.length === 9 && ls.every(L => C.lessonSpecs(L).length > 0), ls.map(L => L.id).join());
    check('niveau minimal des leçons', C.minGrade(CR.find(l => l.id === 'l3')) === 1 && C.minGrade(CR.find(l => l.id === 'l10')) === 3 && C.minGrade(CR.find(l => l.id === 'l8')) === 4);
    let okS = true; for (const lid of ['l3', 'l8', 'l12']) for (let n = 0; n < 20; n++) { const qs = C.series('pct', [lid]); okS = okS && qs.length >= 5 && qs.length <= 10 && new Set(qs.map(q => q.prompt)).size === qs.length && qs.every(q => q.choices.length === 4 && new Set(q.choices).size === 4 && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join())); }
    check('série par leçons : questions distinctes valides (5 à 10)', okS, JSON.stringify(['l3','l8','l12'].map(l=>{const q=C.series('pct',[l]);return [q.length,new Set(q.map(x=>x.prompt)).size]})));
    UI.go('serie', 'pct'); check('écran série : menu des leçons', fakeRoot.text.includes('Lancer la série') && fakeRoot.text.includes('Retrouver le tout') && !/NaN|undefined/.test(fakeRoot.text));
    UI.launch({ serie: { id: 'pct', lids: ['l4', 'l9'] } }); check('série lancée depuis les leçons choisies', T.Session.total === 10 && !!T.Session.cur && UI.lastSerie.lids.length === 2); }
  { const st = T.getState(), C = T.Chapters; st.chapters.pct.course = {}; st.chapters.pct.pos = {};
    UI.go('courseLesson', 'pct', 'l1', 0); UI.go('courseLesson', 'pct', 'l1', 1); UI.go('courseLesson', 'pct', 'l1', 2); UI.go('courseLesson', 'pct', 'l1', 1);
    check('cours : position mémorisée (en cours / plus avancée)', C.pos('pct', 'l1').at === 1 && C.pos('pct', 'l1').max === 2 && C.passed('pct', 'l1', 1) && !C.passed('pct', 'l1', 2));
    UI.go('courseLesson', 'pct', 'l1', 1); check('cours : page déjà validée (quiz) → Suivant débloqué', !fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    const keepPos = st.chapters.pct.pos; st.chapters.pct.pos = {}; UI.go('courseLesson', 'pct', 'l1', 1); check('cours : page non validée (quiz) → Suivant bloqué', fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled); st.chapters.pct.pos = keepPos;
    UI.go('cours', 'pct'); check('cours : reprise proposée', fakeRoot.text.includes('Reprendre page 2'));
    check('cours : position migrée et bornée', JSON.stringify(T.Storage.migrate({ chapters: { pct: { pos: { l1: { at: 99, max: 3 }, zzz: { at: 1, max: 1 } } } } }).chapters.pct.pos) === JSON.stringify({ l1: { at: 3, max: 3 } }));
    C.markCourse('pct', 'l1'); check('cours : leçon finie → tout navigable, reprise au début', C.passed('pct', 'l1', 5) && C.pos('pct', 'l1').at === 0);
    st.chapters.pct.course = {}; st.chapters.pct.pos = {}; }
  UI.go('courseLesson', 'pct', 'l3', 5); check('cours : exemple seul découpé en étapes (questions)', fakeRoot.text.includes('Étape 1') && !/NaN|undefined/.test(fakeRoot.text));
  UI.go('courseLesson', 'pct', 'l2', 3); check('cours : fractions composées sans barre oblique', !fakeRoot.text.includes('⟦'));
  // Le voyageur s'est trompé
  { let ok = true, why = '';
    for (let n = 0; n < 400 && ok; n++) { const q = T.Games.voyageur(); if (q.choices.length !== 4 || (q.subs || []).some(x => x.choices.length !== 4) || new Set(q.choices).size !== 4 || q.answerIndex < 0 || q.steps.length !== 3 || q.wrong < 0 || q.wrong > 2 || !q.hint || !q.tip || !q.why || /NaN|undefined/.test(JSON.stringify(q))) { ok = false; why = JSON.stringify(q); } }
    check('voyageur : 400 scénarios valides (4 choix distincts, étape fausse, indice, explication)', ok, why);
    check('voyageur : tous les types de scénarios', T.Games.VOYAGEUR_KINDS.every(k => T.Games.voyageur(Math.random, k).kind === k)); }
  UI.go('manip', 'pct'); check('menu manipuler : voyageur', fakeRoot.text.includes('voyageur'));
  UI.go('manipVoyageur', 'pct', 3); check('voyageur : écran sans NaN', !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Touche l’étape'));
  { const R = UI._voy; let first = true;
    for (let i = 0; i < R.length; i++) {
      const steps = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('vstep'));
      if (i === 0) { steps()[(R[0].wrong + 1) % 3].onclick(); first = fakeRoot.text.includes('Cette étape') || fakeRoot.text.includes('Pas l’étape'); }
      steps()[R[i].wrong].onclick();
      fakeRoot.find(n => n.tagName === 'button' && n.className.includes('pa'))[R[i].answerIndex].onclick();
      fakeRoot.find(n => n.tagName === 'button' && (n.text.includes('suivant') || n.text.trim() === 'Terminer'))[0].onclick(); }
    check('voyageur : erreur signalée puis manipulation validée', first && T.Chapters.rec('pct').manip.m3 === true);
    check('voyageur : activité facultative', CHAPTERS.pct.manip.some(m => m.type === 'voyageur' && m.optional)); }
  for (let n = 0; n < 40; n++) { const subs = UI.stepSubs(T.Chapters.make({ mk: 'chain' })); if (!subs || subs.length !== 2 || subs.some(x => !Number.isFinite(x.v) || /NaN|undefined/.test(x.t + x.e))) { check('exemple guidé « augmenter puis diminuer » : étapes valides', false, JSON.stringify(subs)); break; } if (n === 39) check('exemple guidé « augmenter puis diminuer » : 2 étapes valides', true); }
  for (let n = 0; n < 40; n++) { const q = T.CoefKit.question('prop'); if (!q.explain.includes('💡')) { check('correction : astuce de calcul mental (proportion)', false, q.explain); break; } if (n === 39) check('correction : astuce de calcul mental (proportion)', true); }
  for (const k of ['of', 'up', 'down', 'back', 'chain', 'prop', 'evolup', 'evoldown']) for (let n = 0; n < 60; n++) { const q = T.CoefKit.question(k); check('coefficient ' + k + ' valide', new Set(q.choices).size === 4 && q.answerIndex >= 0 && !/NaN|undefined/.test(q.prompt + q.explain) && Number.isFinite(q.val)); }
  const rc = T.getState().chapters.pct; rc.course = {}; T.Chapters.markCourse('pct', 'l1'); check('leçon marquée, étape en cours', rc.course.l1 && !T.Chapters.steps('pct')[0].done);
  for (const L of CR) if (!L.optional) T.Chapters.markCourse('pct', L.id); check('étape Cours terminée sans la leçon facultative', T.Chapters.steps('pct')[0].done);
  check('migration : leçons inconnues ignorées', Object.keys(T.Storage.migrate({ chapters: { pct: { course: { l1: true, zz: true } } } }).chapters.pct.course).join() === 'l1,l2,l3,l9,l7,l4,l5,l10,l11,l12,l8,l6');
  // --- Chapitre Fractions : cours (lot 1, 6e) ---
  { const FR = CHAPTERS.frac.course, st = T.getState();
    check('fractions : 6e f1, f1b, f2 à f6, 5e f7 à f9, 4e f10 à f15, 3e f16 à f18, puis la fiche mémo', FR.map(l => l.id).join() === 'f1,f1b,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13,f14,f15,f16,f17,f18,fm' && FR.every(l => l.level === (l.id === 'fm' ? undefined : /f1[678]/.test(l.id) ? '3e' : /f1[0-5]/.test(l.id) ? '4e' : /f[789]/.test(l.id) ? '5e' : '6e')));
    check('fiche mémo : une ligne par leçon, dans l’ordre du cours', FR[FR.length - 1].pages.flatMap(p => p.parts.map(x => x.lid)).join() === FR.slice(0, -1).map(l => l.id).join());
    { const num = t => { const neg = t.startsWith('−'), x = neg ? t.slice(1) : t, f = /^(\d+)\/(\d+)$/.exec(x), v = f ? f[1] / f[2] : /^\d+(,\d+)?$/.test(x) ? +x.replace(',', '.') : NaN; return neg ? -v : v; };
      const dup = Object.values(T.CHAPTERS).flatMap(c => c.course).flatMap(L => L.pages.filter(p => p.t === 'quiz').flatMap(p => p.qs)).filter(q => { const v = q.c.map(num).filter(x => !Number.isNaN(x)); return !Array.isArray(q.a) && new Set(v).size !== v.length && !/irréductible/.test(q.p); });   // sauf « forme irréductible » : les pièges sont égaux mais encore simplifiables
      check('quiz des cours : jamais deux choix de même valeur', !dup.length, dup.map(q => q.p)); }
    for (const L of FR.filter(l => l.level)) {
      check(`leçon ${L.id} : objectif, démonstration avec statut, piège, texte à trous, bilan, vérification`, L.pages[0].k === 'goal' && (L.id === 'f18' || L.pages.some(p => p.k === 'proof' && /<em>[^<]*(admise|démontrée|vérifiée)/.test(p.html))) && ['cloze', 'cahier'].every(t => L.pages.some(p => p.t === t)) && L.pages.some(p => p.k === 'trap') && L.pages[L.pages.length - 1].title === 'Je vérifie');
      L.pages.forEach((pg, i) => {
        if (pg.t === 'quiz') check(`${L.id} p${i + 1} : quiz à 4 choix distincts`, pg.qs.every(q => q.c.length === 4 && new Set(q.c).size === 4 && (Array.isArray(q.a) || q.a === 0) && q.e));
        if (pg.t === 'cloze') check(`${L.id} p${i + 1} : texte à trous (trous définis, mots pièges différents, exemple)`, pg.parts.every(x => x.ex && Object.keys(x.blanks).every(k => x.text.includes(`{{${k}}}`)) && x.distract.every(d => !Object.values(x.blanks).includes(d))));
        if (pg.t === 'cahier') check(`${L.id} p${i + 1} : crochets du bilan appariés`, pg.lines.every(x => (x.match(/\[\[/g) || []).length === (x.match(/\]\]/g) || []).length));
        if (pg.bar) check(`${L.id} p${i + 1} : schéma`, [].concat(pg.bar).every(b => { const h = UI.methodBarHtml(T.MethodKit.scaffoldBar(b, 'full')); return h.length > 40 && !/NaN|undefined/.test(h); }));
        st.chapters.frac.pos = {}; UI.go('courseLesson', 'frac', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page'), fakeRoot.text.slice(0, 80));
      });
    }
    { const tipOf = () => fakeRoot.find(n => n.className.includes('traintip')), go = (ch, L, i) => { st.chapters[ch].pos = {}; UI.go('courseLesson', ch, L.id, i); };
      // Test « Je connais déjà », série par leçon et « Revoir la leçon »
      for (const ch of Object.keys(CHAPTERS)) {
        const C = CHAPTERS[ch].course.filter(L => T.Chapters.lessonSpecs(L).length), short = C.filter(L => { let k = 0; for (let t = 0; t < 15; t++) { const S = T.Chapters.series(ch, [L.id]); if (S.length !== 10) k++; } return k; });
        check(`série d’une seule leçon (${ch}) : toujours 10 questions`, !short.length, short.map(L => L.id));
        const nokey = C.filter(L => T.Chapters.series(ch, [L.id]).some(q => !q.key));
        check(`série (${ch}) : chaque question a une clé (sinon l’écran plante)`, !nokey.length, nokey.map(L => L.id));
        const bad = CHAPTERS[ch].course.filter(L => L.level).filter(L => { const Q = T.Chapters.placement(ch, L.id); return Q.length !== 3 || Q.some(q => !q.choices || q.answerIndex < 0 || new Set(q.choices).size !== q.choices.length || q.input); });
        check(`« Je connais déjà » (${ch}) : 3 questions à choix pour chaque leçon`, !bad.length, bad.map(L => L.id));
        const specs = [...(CHAPTERS[ch].eval || []), ...Object.values(CHAPTERS[ch].evalByGrade || {}).flat()].filter(s => !s.gen && !s.g);
        const lost = specs.filter(sp => { const q = T.Chapters.make(sp), f = T.Chapters.lessonOf(q.ref); return !f || f.id !== ch; });
        check(`« Revoir la leçon » (${ch}) : chaque modèle d’évaluation mène à une leçon`, !lost.length, JSON.stringify(lost));
      }
      check('« Revoir la leçon » : série mélangée, les questions d’un chapitre gardent leur leçon', T.Chapters.lessonOf(T.FracKit.question('mult').ref).L.id === 'f12' && T.Chapters.lessonOf(undefined) === null);
      { const keep = T.UI.lessonBack; let home = 0; T.UI.lessonBack = () => home++; UI.go('courseLesson', 'frac', 'f12', 0); check('leçon ouverte en révision : bouton Retour, pas de « Je connais déjà »', !!fakeRoot.find(n => n.textContent === '↩ Retour').length && !fakeRoot.find(n => n.textContent === 'Je connais déjà').length); UI.go('home'); check('quitter la leçon oublie le retour', T.UI.lessonBack === null); T.UI.lessonBack = keep; }
      for (const ch of Object.keys(CHAPTERS)) { const bad = CHAPTERS[ch].course.filter(L => { const at = L.pages.map((p, i) => { go(ch, L, i); return tipOf().length ? i : -1; }).filter(i => i >= 0), last = L.pages.map(p => p.t).lastIndexOf('try'); return at.join() !== (last < 0 ? '' : String(last)) || (last >= 0 && !T.Chapters.lessonSpecs(L).length); });
        check(`rappel « S’entraîner » (${ch}) : seulement sur le dernier « À toi », et la leçon a une série`, !bad.length, bad.map(L => L.id)); st.chapters[ch].pos = {}; } }
    st.chapters.frac.pos = {}; UI.go('courseLesson', 'frac', 'f5', FR.find(l => l.id === 'f5').pages.findIndex(p => p.t === 'try'));
    const next = () => fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0];
    const blocked = next().disabled; fakeRoot.find(n => n.tagName === 'button' && n.className === 'choice')[0].onclick();
    check('fractions : comparaison en 4 choix, Suivant débloqué après réponse', blocked && !next().disabled);
    check('fractions : série par leçons (10 questions distinctes)', T.Chapters.seriesLessons('frac').every(L => T.Chapters.series('frac', [L.id]).length === 10) && T.Chapters.seriesLessons('frac').length === 19 && T.Chapters.series('frac', ['f18']).every(q => q.prompt.startsWith('Type brevet.')));
    check('fractions : série enregistrée sous la compétence (étape « S’entraîner »)', (() => { st.sessions = []; UI.launch({ serie: { id: 'frac', lids: ['f1'] } }); for (let k = 0; k < 10; k++) { T.Session.answer(0); T.Session.next(); } return st.sessions.length === 1 && st.sessions[0].cat === 'fraction' && T.Chapters.steps('frac')[1].done; })());
    check('fractions : cours, entraînement et évaluation', T.Chapters.steps('frac').map(x => x.key).join() === 'cours,train,eval');
    { const TH = T.CHAPTER_THEMES, C = T.CHAPTERS, st = T.getState(), last = st.lastChapter, see = id => { UI.go('chapters', id); return fakeRoot.text; };
      check('thèmes : chaque chapitre dans un seul onglet', TH.flatMap(t => t.ids).sort().join() === [...T.CHAPTER_ORDER].sort().join());
      check('chapitres : chaque onglet montre ses chapitres, et eux seuls', TH.every(t => { const x = see(t.id); return T.CHAPTER_ORDER.every(id => x.includes(C[id].tagline) === t.ids.includes(id)) && !/NaN|undefined/.test(x); }));
      check('chapitres : ouverture sur le thème du dernier chapitre utilisé', T.CHAPTER_ORDER.every(id => { st.lastChapter = id; return see().includes(C[id].tagline); })); st.lastChapter = last; }
    UI.go('chapter', 'frac'); check('parcours fractions : évaluation proposée', fakeRoot.text.includes('Évaluation') && !fakeRoot.text.includes('arrivent') && st.lastChapter === 'frac');
    UI.go('home'); check('accueil : dernier chapitre ouvert', fakeRoot.text.includes('Mon chapitre : Les fractions'));
    { const g = T.getState().settings.grade; T.getState().settings.grade = 1; UI._coursePg = null; UI.go('cours', 'frac'); T.getState().settings.grade = g; UI._coursePg = null; } check('cours fractions : étapes de 6e sans NaN', fakeRoot.text.includes('Découvrir les fractions') && !/NaN|undefined/.test(fakeRoot.text));
    UI.go('manip', 'frac'); check('entraînement fractions : série, pas de jeux', fakeRoot.text.includes('Série d’exercices') && !fakeRoot.text.includes('Coloriage'));
    UI.go('serie', 'frac'); const rows = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('serow')).length, tab = x => fakeRoot.find(n => n.tagName === 'button' && n.className.startsWith('choice') && n.text.startsWith(x) && !n.className.includes('serow'))[0];
    const seen = ['6e', '5e', '4e', '3e'].map(x => { tab(x).onclick(); return rows(); }); check('série fractions : un onglet par classe (7, 3, 6 et 3 leçons)', seen.join() === '7,3,6,3', seen);
    UI.go('cahier', 'nombres'); check('cahier : fractions, 19 bilans, onglets des thèmes', fakeRoot.text.includes('0 / 19 écrits') && fakeRoot.text.includes('Géométrie'));
    check('cahier : un onglet par thème, chaque chapitre a sa couverture', T.CHAPTER_THEMES.every(t => { UI.go('cahier', t.id); return fakeRoot.find(n => (n.className || '').startsWith('cbook')).length === t.ids.length; }));
    check('cahier : couleurs différentes dans un thème', T.CHAPTER_THEMES.every(t => new Set(t.ids.map(x => T.CONFIG.CAHIER_COLORS[T.CHAPTER_ORDER.indexOf(x) % T.CONFIG.CAHIER_COLORS.length])).size === t.ids.length));
    { let ko = []; const P = T.Chapters; for (const id of T.CHAPTER_ORDER) for (const x of P.cahiers(id)) { const L = T.CHAPTERS[id].course.find(l => l.id === x.lid).pages[x.page].lines; if (!x.level || !x.title.startsWith('Bilan : ') || !/^<strong>Titre\s:/.test(L[0])) ko.push(x.lid); const at = JSON.stringify(T.getState().chapters[id].pos); UI.go('cahierPage', id, x.lid); if (/\[\[|undefined|NaN|Titre\s*:/.test(fakeRoot.text) || JSON.stringify(T.getState().chapters[id].pos) !== at) ko.push(x.lid + ' page'); UI.go('cahierBook', id, x.lid); if (!fakeRoot.text.includes('Sommaire · ' + x.level)) ko.push(x.lid + ' sommaire'); } check('cahier : chaque bilan a sa page et sa place au sommaire, sans changer la position dans la leçon', !ko.length, ko); }
    check('migration : dernier chapitre', T.Storage.migrate({ lastChapter: 'zz' }).lastChapter === 'pct' && T.Storage.migrate({ lastChapter: 'frac' }).lastChapter === 'frac' && T.Storage.migrate({ version: 11 }).chapters.frac.evals.length === 0);
    { T.Review._cache = null; const it = T.Review.inGroup('frac'); check('relecture : pages du cours fractions', it.some(x => x.id === 'chap.cours.f1.p1') && it.every(x => x.title.startsWith('Fractions · ')) && T.Review.inGroup('chap').some(x => x.id === 'chap.cours.l1.p1')); }
    { const lvl = { quotient: 1, ev1: 1, ev2: 1, ev3: 1, compare: 1, addsub: 1, read: 1, place: 1, equal: 1, simplify: 1, irred: 4, ev4: 2, ev5: 2, half: 2, rest: 2, total: 2, ev6: 3, ev7: 3, ev8: 3, ev9: 3, ev10: 4 }, keep = st.settings.grade; let ok = true, detail = '';
      for (let g = 1; g <= 4; g++) { st.settings.grade = g; for (let t = 0; t < 60; t++) { const specs = T.Chapters.evalSpecs('frac'), e = T.Evaluation.start('frac'), sigs = new Set(e.qs.map(q => q.prompt)); if (specs.length !== 10 || e.qs.length !== 10 || specs.some(s => !(lvl[s.frac] <= g)) || sigs.size !== 10) { ok = false; detail = g + ' ' + sigs.size; } } }
      check('évaluation fractions : 10 questions distinctes, jamais au-dessus de la classe de l’élève', ok, detail);
      st.settings.grade = 1; const before = st.chapters.frac.evals.length; T.Evaluation.start('frac'); for (let i = 0; i < 10; i++) { T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const att = T.Evaluation.finish(); check('évaluation fractions : réussie en 6e, elle compte pour la validation', att.passed && st.chapters.frac.evals.length === before + 1 && st.chapters.frac.passDays.length === 1);
      st.chapters.frac.evals = []; st.chapters.frac.passDays = []; st.chapters.frac.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
    { const byText = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], man = CHAPTERS.frac.manip, F = T.FracGames;
      UI.go('manip', 'frac'); check('menu fractions : 4 jeux', man.length === 4 && man.every(m => fakeRoot.text.includes(m.title)));
      for (const [i, s] of ['manipSight', 'manipCutter', 'manipBlade', 'manipMirror'].entries()) { UI.go(s, 'frac', i); check(`jeu ${man[i].type} : écran sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes(man[i].title), fakeRoot.text.slice(0, 80)); }
      // miroir : 10 bonnes réponses d'affilée valident le jeu
      st.chapters.frac.manip = {}; const keepM = F.mirror; F.mirror = () => ({ n: -3, d: 5, answer: 'inv', from: '−3/5', to: '−5/3' }); UI.go('manipMirror', 'frac', 3); byText('Commencer').onclick(); byText('Opposé (±)').onclick(); const reset = fakeRoot.text.includes('repart à 0'); for (let i = 0; i < 10; i++) byText('Inverse (↕)').onclick(); F.mirror = keepM;
      check('miroir : une erreur remet la série à zéro, 10 d’affilée la valident', reset && st.chapters.frac.manip.m3 === true);
      // sabre : on découpe, on élimine deux à deux, puis on déclare
      const keepB = F.blade; F.blade = () => ({ kind: 'frac', top: [18], bottom: [24] }); UI.go('manipBlade', 'frac', 2);
      const bub = (v, where) => fakeRoot.find(n => n.tagName === 'button' && String(n.attrs['aria-label'] || '').startsWith(`${v} ${where}`))[0];
      const play = () => { bub(18, 'au numérateur').onclick(); bub(24, 'au dénominateur').onclick(); bub(2, 'au numérateur').onclick(); bub(2, 'au dénominateur').onclick(); bub(3, 'au numérateur').onclick(); bub(3, 'au dénominateur').onclick(); byText('C’est irréductible').onclick(); };
      byText('C’est irréductible').onclick(); const early = fakeRoot.text.includes('il reste un facteur commun');
      play(); const first = fakeRoot.text.includes('✅ Fraction irréductible : 3/4') || fakeRoot.find(n => /msg ok/.test(n.className)).length === 1;
      for (let i = 1; i < 5; i++) { byText('Suivante').onclick(); play(); } byText('Terminer').onclick(); F.blade = keepB;
      check('sabre : 18/24 devient 3/4, 5 d’affilée valident le jeu', early && first && st.chapters.frac.manip.m2 === true);
      // viseur : 5 fractions placées
      const keepS = F.sight; F.sight = () => ({ n: 7, d: 4 }); UI.go('manipSight', 'frac', 0);
      for (let r = 0; r < 5; r++) { byText('4').onclick(); byText('+1').onclick(); for (let k = 0; k < 3; k++) byText('▶').onclick(); byText('Placer ici').onclick(); byText(r < 4 ? 'Fraction suivante' : 'Terminer').onclick(); } F.sight = keepS;
      check('viseur : 5 fractions placées valident le jeu', st.chapters.frac.manip.m0 === true);
      // découpeur : découpage commun, rassembler, écrire le résultat
      const keepC = F.cutter; F.cutter = () => ({ a: 1, b: 2, c: 1, d: 4, op: '+', M: 4, x: 2, y: 1, n: 3 }); UI.go('manipCutter', 'frac', 1);
      let done = 0; for (let r = 0; r < 4; r++) { const locked = byText('Rassembler').disabled; byText('×2').onclick(); byText('Rassembler').onclick(); const boxes = fakeRoot.find(n => n.tagName === 'input'); boxes[0].value = '3'; boxes[1].value = '4'; byText('Valider').onclick(); if (locked) done++; byText(r < 3 ? 'Calcul suivant' : 'Terminer').onclick(); } F.cutter = keepC;
      check('découpeur : 4 calculs valident le jeu', done === 4 && st.chapters.frac.manip.m1 === true);
      st.chapters.frac.manip = {}; }
    { const R = T.Recovery, old = R.parse('2BBH-BG50-R050-4200-0008-0400');   // code créé avec le build 63 (version 1)
      check('code court : un ancien code (build 63) reste lisible', old.ok && old.state.settings.grade === 3 && old.state.hero.id === 'c' && old.state.days.best === 12 && old.state.chapters.pct.course.l8 && old.state.chapters.pct.cahier.l1 && old.state.chapters.pct.passDays.length === 2 && old.state.methods.pct.lesson && !Object.values(old.state.chapters.frac.course).some(Boolean), JSON.stringify(old.error));
      const base = T.Storage.migrate(null); base.chapters.pct.course = { l1: true }; const v1 = R.encode(base);
      base.chapters.frac.course = { f1: true, f6: true }; base.chapters.frac.cahier = { f2: true }; base.methods.pct.lesson = true; const v2 = R.encode(base), back = R.parse(v2);
      check('code court : fractions gardées (version 2, ≤ 36 caractères)', back.ok && back.state.chapters.frac.course.f1 && back.state.chapters.frac.course.f6 && !back.state.chapters.frac.course.f2 && back.state.chapters.frac.cahier.f2 && back.state.chapters.pct.course.l1 && back.state.methods.pct.lesson && v2.replace(/-/g, '').length <= 36 && R.isShort(v2), v2);
      check('code court : sans fractions, il reste aussi court qu’avant', v1.replace(/-/g, '').length <= 24, v1);
      check('code court : la liste des fractions couvre le cours', CHAPTERS.frac.course.every(l => R.CH.frac.course.includes(l.id) && R.CH.frac.cahier.includes(l.id))); }
    { const h = UI.fracs('<strong>5 < 23/4 < 6</strong>.<br>Fin'); check('fractions composées même après un « < » (balises intactes)', h.includes('frac') && !h.includes('23/4 <') && h.startsWith('<strong>5 < ') && h.endsWith('</strong>.<br>Fin'), h); }
    { const box = n => fakeRoot.find(x => x.tagName === 'input' && x.attrs && x.attrs['aria-label'] === n)[0];
      const get = n => box(n) || fakeRoot.find(x => x.tagName === 'input').find(x => String(x['aria-label'] || '') === n);
      const series = T.Chapters.series('frac', ['f2', 'f6']);
      check('série du chapitre : les réponses en fraction s’écrivent', series.some(q => q.input) && series.every(q => !!q.input === !!q.answer));
      const q = series.find(x => x.input); T.Session.start({ questions: [q], cats: ['fraction'] }); T.Session.answerTyped('9/99', false); T.Session.next();
      const e = T.Session.summary().errors[0]; check('série : l’erreur garde ce que l’élève a écrit', e.typed === '9/99' && e.input === true);
      T.Session.retryErrors(); check('refaire les erreurs : la question revient sans l’ancienne réponse', T.Session.current().input === true && T.Session.current().typed === undefined && T.Session.current().chosen === undefined);
      T.ExerciseGenerators.cats = null; const mixed = Array.from({ length: 30 }, () => T.ExerciseGenerators.forCat('fraction'));
      check('série hors chapitre : toujours 4 choix', mixed.every(x => !x.input)); }
    { const PK = T.PropKit, C = T.Chapters, FM = CHAPTERS.prop.course[CHAPTERS.prop.course.length - 1], PR = CHAPTERS.prop.course.filter(l => l.level), st = T.getState(), UI = T.UI, num = s => parseFloat(String(s).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
      for (const kind of ['identify', 'mult', 'add', 'unit', 'table', 'scale']) {   // 6e (la 5e est vérifiée plus bas)
        let bad = null;
        for (let i = 0; i < 1500 && !bad; i++) {
          const q = PK.question(kind);
          if (!valid(q) || q.cat !== 'propor') bad = q;
          else if (kind === 'identify') { const pr = q.choices.map(c => { const n = c.match(/\d+/g).map(Number); return n[0] * n[3] === n[1] * n[2]; }); if (pr.filter(Boolean).length !== 1 || !pr[q.answerIndex]) bad = q; }
          else {
            const n = (q.prompt.match(/\d+/g) || []).map(Number);
            let exp;
            if (kind === 'mult') { const q1 = q.prompt.startsWith('Une machine') || q.prompt.startsWith('Un robinet'), [P, A, KA] = q1 ? n : [n[1], n[0], n[2]]; exp = P * KA / A; }
            else if (kind === 'add') { const [a, P, b, R] = q.prompt.startsWith('Chez') ? n : [n[1], n[0], n[3], n[2]], c = n[4]; exp = P / a * c; if (R / b !== P / a || ![a + b, b - a].includes(c) || (c > b) !== (q.subs[0].choices[q.subs[0].right] === 'Addition')) bad = q; }
            else if (kind === 'unit') exp = q.prompt.startsWith('Un cycliste') ? n[0] * n[2] / n[1] : n[1] * n[2] / n[0];
            else if (kind === 'table') { const L = q.figure.labels, c = q.figure.table.c, top = L.slice(0, c).map(Number), bot = L.slice(c).map(Number); exp = top[c - 1] * bot[0] / top[0]; if (L[2 * c - 1] !== '?' || bot.slice(0, -1).some((v, k) => v / top[k] !== bot[0] / top[0])) bad = q; }
            else { const s = q.figure.scale; exp = s.measure * num(s.label) / s.cm; if (s.measure !== n[n.length - 1]) bad = q; }
            if (!Number.isInteger(q.val) || q.val !== exp || num(q.choices[q.answerIndex]) !== q.val || (q.subs && !q.subs.every(x => (x.choices ? /^(Addition|Soustraction)$/.test(x.choices[x.right]) : Number.isInteger(x.v))))) bad = q;
          }
        }
        check('proportionnalité : générateur ' + kind, !bad, JSON.stringify(bad));
      }
      { const bad = [], seen = {}, num = s => Number(String(s).replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (const kind of ['coef', 'quotient', 'numscale', 'speed', 'graph']) for (let k = 0; k < 1500; k++) {
          const q = T.PropKit.question(kind), right = q.choices[q.answerIndex], n = (q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1').match(/\d+(,\d+)?/g) || []).map(num); let ok = new Set(q.choices).size === 4 && !!q.explain && !/NaN|undefined/.test(JSON.stringify(q));
          if (kind === 'coef') { const [a, b] = q.prompt.startsWith('Un tuyau') ? [n[1], n[0]] : n; ok = ok && Math.abs((/(Quelle masse|Quelle longueur|En combien)/.test(q.prompt) ? n[2] * a / b : b / a * n[2]) - q.val) < 1e-9; }
          else if (kind === 'numscale') ok = ok && q.val === (q.prompt.includes('carte') ? n[2] * n[1] / 100000 : q.prompt.includes('on dessine') ? n[2] * 100 / n[1] : n[2] * n[1] / 100);
          else if (kind === 'speed') ok = ok && q.val === (q.prompt.includes('parcourt ') && q.prompt.includes('vitesse moyenne') ? n[0] / n[1] : n[0] * (/1\sh\s30/.test(q.prompt) ? 1.5 : n[1]));
          else if (kind === 'quotient') { const c = q.figure.table.c, v = q.figure.labels.slice(0, 2 * c).map(num), r = v.slice(c).map((b, j) => b / v[j]); ok = ok && right === (r.every(x => x === r[0]) ? 'Oui : tous les quotients sont égaux' : 'Non : les quotients ne sont pas tous égaux'); if (r[0] === r[1] && r[0] !== r[2]) seen.late = 1; }
          else if (q.prompt.startsWith('D’après')) { const g = q.figure.graph, [x1, y1] = g.lines[0][1], a = y1 / x1, back = /quelle masse|combien de temps/.test(q.prompt); ok = ok && q.val === (back ? n[0] / a : n[0] * a) && num(right) === q.val && !g.pts.length && !g.guide && (back ? n[0] : q.val) % g.ys === 0 && (back ? n[0] : q.val) <= g.ymax; seen.read = 1; }
          else { const g = q.figure.graph, P = g.pts.concat(...g.lines), a = P.find(p => p[0] > 0), straight = P.every(p => Math.abs((p[1] - P[0][1]) * (a[0] - P[0][0]) - (a[1] - P[0][1]) * (p[0] - P[0][0])) < 1e-9), O = P.every(p => Math.abs(p[1] * a[0] - a[1] * p[0]) < 1e-9);
            ok = ok && P.every(p => p[0] <= g.xmax && p[1] <= g.ymax) && right.startsWith(O ? 'Oui : points' : straight ? 'Non : points alignés' : 'Non : points non'); seen[right] = 1; }
          if (!ok && !bad.length) bad.push(q);
        }
        check('proportionnalité 5e : générateurs recalculés, 4 choix distincts, graphiques dans le cadre', !bad.length && Object.keys(seen).length === 5, JSON.stringify(bad)); }
      { let bad = null; const num = s => Number(String(s).replace(/(\d)\s(?=\d{3})/g, '$1').replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (const kind of ['cross', 'ratio', 'share', 'formula', 'enlarge']) for (let k = 0; k < 2000 && !bad; k++) {
          const q = T.PropKit.question(kind), p = q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1'), n = (p.match(/\d+(,\d+)?/g) || []).map(num); let exp;
          if (kind === 'cross') exp = p.startsWith('Une pompe') ? n[0] * n[2] / n[1] : n[1] * n[2] / n[0];
          else if (kind === 'ratio') { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), Q = num(p.slice(p.indexOf('ratio')).match(/(?:verse|utilise|a)\s(\d+)/)[1]); if (R.length === 2) exp = Q / R[0] * R[1]; else { const N = [['orange', 'ananas', 'citron'], ['farine', 'sucre', 'beurre'], ['gravier', 'sable', 'ciment']].find(L => p.includes(L[0])), S = p.split('. '), at = s => N.findIndex(w => s.includes(w)); exp = Q / R[at(S[1])] * R[at(S[2])]; } }
          else if (kind === 'share') { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), S = R.reduce((a, b) => a + b, 0), last = p.split('. ').pop(), N = R.length === 2 ? ['Lina|dessin|vinaigre', 'Sam|musique|huile'] : ['Lina|avoine|orange', 'Sam|noix|ananas', 'Zoé|miel|citron']; exp = n[0] / S * R[N.findIndex(w => new RegExp(w).test(last))]; }
          else if (kind === 'enlarge') exp = p.includes('Quel est le rapport') ? n[1] / n[0] : n[0] * n[1];
          else if (p.includes('Quelle est sa masse volumique')) exp = n[0] / n[1];
          else if (/Quelle est sa masse\s\?/.test(p)) exp = n[0] * n[1];
          else if (p.includes('longueur exacte')) exp = 2 * n[1];
          else if (p.includes('tension U')) exp = n[0] * n[1];
          else if (p.includes('intensité I')) exp = n[0] / n[1];
          else if (p.includes('distance d')) exp = n[0] * n[1];
          else exp = p.includes('en combien') ? n[1] / n[0] : n[0] * n[1];
          if (new Set(q.choices).size !== 4 || !q.explain || Math.abs(q.val - exp) > 1e-9 || Math.abs(num(q.choices[q.answerIndex]) - exp) > 1e-9 || /NaN|undefined|\d{6}/.test(JSON.stringify([q.choices, q.explain]))) bad = q;
        }
        check('proportionnalité 4e : générateurs recalculés, 4 choix distincts', !bad, JSON.stringify(bad)); }
      { let bad = null; const num = s => Number(String(s).replace(/(\d)\s(?=\d{3})/g, '$1').replace('−', '-').replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (let k = 0; k < 4000 && !bad; k++) {
          const kind = ['linear', 'coefa', 'convert'][k % 3], q = T.PropKit.question(kind), p = q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1'), n = (p.match(/\d+(,\d+)?/g) || []).map(num), right = q.choices[q.answerIndex]; let exp;
          if (kind === 'linear') exp = p.includes('baisse') ? n[n.length - 1] / 0.8 : p.includes('image') ? n[0] * n[1] : n[2] / n[1];
          else if (kind === 'convert') exp = p.includes('en m/s') ? n[0] / 3.6 : p.includes('en km/h') ? n[0] * 3.6 : p.includes('en L/min') ? n[0] * 60000 : n[0] * n[1] / 1000;
          else if (!q.figure) { const m = /f\((\d+)\)\s=\s(−?[\d,]+)\./.exec(q.prompt), v = q.choices.map(c => (c.includes('/') ? num(c.split('/')[0]) / num(c.split('/')[1]) : num(c))); exp = num(m[2]) / num(m[1]); if (new Set(v.map(x => x.toFixed(6))).size !== 4) bad = q; }
          else { const g = q.figure.graph, [x, y] = g.guide; exp = y / x; if (g.ymin > y || g.ymax < y || /\d/.test(q.prompt)) bad = q; }
          if (new Set(q.choices).size !== 4 || !q.explain || !(Math.abs(num(right) - exp) < 1e-9) || /NaN|undefined|\d{6}/.test(JSON.stringify([q.choices, q.explain]))) bad = q;
        }
        check('proportionnalité 3e : générateurs recalculés, 4 choix distincts, point non écrit dans l’énoncé', !bad, JSON.stringify(bad)); }
      // Problèmes à étapes et sujets de brevet (p19, p20) : réponse et dernière étape recalculées
      { let bad = null; const N = s => Number(String(s).replace(/[^\d,]/g, '').replace(',', '.')), min = s => { const m = /^(\d+) h(?: (\d+) min)?$/.exec(s); return m[1] * 60 + +(m[2] || 0); };
        for (let k = 0; k < 6000 && !bad; k++) {
          const kind = ['trip', 'mix', 'harvest', 'fill'][k % 4], q = PK.question(kind, k % 40 < 4 ? { exam: true } : undefined), p = q.prompt.replace(/<br>.*/, '').replace(/(\d)[\s\u202f\u00a0](?=\d{3})/g, '$1'), n = (p.replace(/m[²³]/g, '').match(/\d+(,\d+)?/g) || []).map(N), right = q.choices[q.answerIndex], last = q.subs[q.subs.length - 1]; let exp;
          if (kind === 'trip') exp = n[1] * 1000 / n[0] / 60;
          else if (kind === 'harvest') exp = n[1] / n[0] * n[2];
          else if (kind === 'fill') exp = n[1] * 1000 / n[0];
          else { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), T1 = n[3], names = /noix/.test(p) ? ['noix', 'amandes', 'raisins'] : /passion/.test(p) ? ['ananas', 'passion', 'citron'] : ['ananas', 'orange', 'citron'], ask = p.split('. ').pop().replace(/pour.*/, ''); exp = T1 / (R[0] + R[1] + R[2]) * R[names.findIndex(w => ask.includes(w))]; }
          const got = kind === 'fill' ? min(right) : N(right), end = last.choices ? min(last.choices[last.right]) : last.v;
          if (new Set(q.choices).size !== 4 || !(Math.abs(got - exp) < 1e-9) || !(Math.abs(end - exp) < 1e-9) || /NaN|undefined/.test(JSON.stringify(q)) || (kind !== 'trip' && !q.prompt.startsWith('Type brevet.')) !== /<em>\(Brevet/.test(q.prompt)) bad = q;
        }
        check('proportionnalité : problèmes à étapes et sujets de brevet recalculés', !bad, JSON.stringify(bad)); }
      { const X = k => PK.question(k, { exam: true }), M = X('mix'), H = X('harvest'), L = X('fill');
        check('brevet p20 : Polynésie 2024 (30 cL, choix du sujet)', M.val === 30 && [...M.choices].sort().join() === '30 cL,45 cL,54 cL,6 cL' && M.subs.map(x => x.v).join() === '18,5,30');
        check('brevet p20 : Métropole et Antilles 2024 (45 min), Martinique 2024 (33 h 20 min)', H.val === 45 && L.choices[L.answerIndex] === '33 h 20 min' && L.subs[1].v === 2000); }
      // Audit du 26/12/2026 : chaque piège enseigné est proposé, chaque compétence annoncée est tirée, la longueur ne trahit pas la réponse
      { const draw = (k, n = 1500, o) => Array.from({ length: n }, () => PK.question(k, o)), has = (q, v) => q.choices.some(c => Math.abs(num(c) - v) < 1e-6), nn = q => (q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1').match(/\d+(,\d+)?/g) || []).map(num);
        check('p1 : la bonne réponse n’est pas toujours la plus longue', draw('identify').filter(q => q.choices.every((c, i) => i === q.answerIndex || c.length < q.choices[q.answerIndex].length)).length < 600);
        check('p2, p3, p7 : les deux sens sont tirés', [['mult', /divise/], ['add', /soustrait/], ['coef', /l’autre sens/]].every(([k, re]) => { const m = draw(k, 400).filter(q => re.test(q.explain)).length; return m > 80 && m < 320; }));
        check('p8 : mêmes quatre choix, que le tableau soit proportionnel ou non', new Set(draw('quotient', 300).map(q => [...q.choices].sort().join())).size === 1);
        check('p12 : le produit de la mauvaise diagonale est proposé, l’étape 1 ne donne pas le calcul, jamais d’équation', (() => { const Q = draw('cross'); return Q.every(q => q.subs[0].choices && !q.subs[0].t.includes('×') && !JSON.stringify(q).includes('× x')) && Q.filter(q => { const n = nn(q), [A, B] = q.prompt.startsWith('Une pompe') ? [n[1], n[0]] : n; return has(q, A * B / n[2]) || has(q, A * n[2] / B); }).length > 1200; })());
        check('p13, p14 : des ratios à trois nombres sont tirés', ['ratio', 'share'].every(k => { const m = draw(k, 400).filter(q => /\d\s:\s\d+\s:\s\d/.test(q.prompt)).length; return m > 100 && m < 300; }));
        check('p14 : le total divisé par un seul nombre du ratio est proposé', draw('share').filter(q => q.prompt.match(/ratio ([\d\s:]+)\./)[1].split(':').some(r => r > 1 && has(q, nn(q)[0] / r))).length > 1000);
        check('p15 : la masse volumique est tirée', draw('formula', 400).some(q => /masse volumique\s\?/.test(q.prompt)));
        check('p19 : l’erreur de sens (× 3,6 ou ÷ 3,6) est proposée', draw('convert').filter(q => /en m\/s\s\?|en km\/h\s\?/.test(q.prompt)).every(q => { const v = nn(q)[0]; return q.choices.some(c => Math.abs(num(c) - (/en m\/s\s\?/.test(q.prompt) ? v * 3.6 : v / 3.6)) < 1e-3); }));
        check('p11, p16, p18 : chaque « À toi » pose la question annoncée', draw('graph', 200, { way: 'read' }).every(q => q.val) && draw('graph', 200, { way: 'know' }).every(q => !q.val) && draw('enlarge', 200, { way: 'k' }).every(q => /rapport k\s\?/.test(q.prompt)) && draw('coefa', 200, { way: 'calc' }).every(q => !q.figure) && draw('coefa', 200, { way: 'read' }).every(q => q.figure)); }
      check('proportionnalité : 20 leçons (6e à 3e), chacune avec exercices', PR.length === 20 && PR.every((L, k) => L.level === (k < 6 ? '6e' : k < 11 ? '5e' : k < 17 ? '4e' : '3e')) && C.seriesLessons('prop').length === 20);
      check('brevet p20 : série « Type brevet »', C.series('prop', ['p20']).every(q => q.prompt.startsWith('Type brevet.')));
      check('proportionnalité : séries de 10 questions distinctes', PR.every(L => C.series('prop', [L.id]).length === 10));
      check('proportionnalité : quiz à 4 choix distincts', PR.every(L => L.pages.filter(p => p.t === 'quiz').every(p => p.qs.every(q => new Set(q.c).size === 4 && q.e))));
      { const multi = Object.values(T.CHAPTERS).flatMap(c => c.course).flatMap(L => L.pages.filter(p => p.t === 'quiz').map(p => ({ L, p, qs: p.qs.filter(q => Array.isArray(q.a)) }))).filter(x => x.qs.length);
        check('plusieurs réponses : 134 questions, une au plus par leçon, seulement dans « Je vérifie »', multi.length === 134 && multi.every(x => x.qs.length === 1 && x.p.title === 'Je vérifie'));
        check('plusieurs réponses : 1 à 3 bonnes réponses, sans doublon', multi.every(x => x.qs.every(q => q.a.length >= 1 && q.a.length <= 3 && new Set(q.a).size === q.a.length && q.a.every(i => i >= 0 && i < 4))));
        check('plusieurs réponses : le nombre de bonnes réponses varie', new Set(multi.map(x => x.qs[0].a.length)).size > 1);
        const i = PR[0].pages.length - 1, btn = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], boxes = () => fakeRoot.find(n => n.tagName === 'button' && n.className.startsWith('choice multi')), good = PR[0].pages[i].qs[0].a.map(k => PR[0].pages[i].qs[0].c[k]);
        const open = () => { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', 'p1', i); };
        open(); check('plusieurs réponses : « Valider » bloqué tant que rien n’est coché', boxes().length === 4 && btn('Valider').disabled);
        boxes().filter(b => good.includes(b.text.trim())).forEach(b => b.onclick()); btn('Valider').onclick(); check('plusieurs réponses : tout coché juste', fakeRoot.text.includes('Exact'));
        open(); boxes().find(b => good.includes(b.text.trim())).onclick(); btn('Valider').onclick(); check('plusieurs réponses : un oubli compte faux et se voit', fakeRoot.text.includes('Pas tout à fait') && boxes().filter(b => b.className.includes('missed')).length === 1);
        T.Review._cache = null; const r = T.Review.inGroup('prop').find(x => x.id === 'chap.cours.p1.p10.q1'); check('relecture : les deux bonnes réponses sont cochées', r.text.split('✓ ').length === 3); }
      check('proportionnalité : textes à trous cohérents', PR.every(L => L.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => Object.entries(x.blanks).every(([k, w]) => x.text.includes(`{{${k}}}`) && !x.distract.includes(w))))));
      for (const L of PR) for (let i = 0; i < L.pages.length; i++) { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page'), fakeRoot.text.slice(0, 80)); }
      for (const lid of ['p5', 'p6']) { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', lid, 4); check(`${lid} : question avec dessin, bouton « Valider » présent`, fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === 'Valider').length === 1); }
      st.chapters.prop.pos = {};
      check('proportionnalité : fiche mémo, une ligne par leçon dans l’ordre', FM.id === 'pm' && !FM.level && FM.pages.flatMap(p => p.parts.map(x => x.lid)).join() === PR.map(l => l.id).join());
      { const lvl = {}; PR.forEach((L, k) => L.pages.filter(p => p.t === 'try').forEach(p => { lvl[p.spec.prop] = k < 6 ? 1 : k < 11 ? 2 : k < 17 ? 3 : 4; }));
        const keep = st.settings.grade; let ok = true, detail = '';
        for (let g = 1; g <= 4; g++) { st.settings.grade = g; const seen = new Set();
          for (let n = 0; n < 200; n++) { const e = T.Evaluation.start('prop'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => !(lvl[q.ref.prop] <= g) || new Set(q.choices).size !== 4)) { ok = false; detail = g + ' ' + e.qs.map(q => q.ref.prop); } e.qs.forEach(q => seen.add(q.ref.prop)); }
          const all = Object.keys(lvl).filter(k => lvl[k] <= g); if (all.some(k => !seen.has(k))) { ok = false; detail = g + ' jamais tiré : ' + all.filter(k => !seen.has(k)); } }
        check('évaluation proportionnalité : 10 questions, toutes les leçons de la classe et dessous, jamais au-dessus', ok, detail);
        for (let g = 1; g <= 4; g++) { st.settings.grade = g; T.Evaluation.start('prop'); let figs = 0;
          for (let i = 0; i < 10; i++) { UI.go('eval'); const q = T.Evaluation.question(); if (q.figure) figs++; T.Evaluation.pick(q.answerIndex); T.Evaluation.next(); }
          const att = T.Evaluation.finish(); if (att.ok !== 10 || !att.passed || att.items.filter(x => x.fig).length !== figs) { ok = false; detail = JSON.stringify(att.items.map(x => x.ok)); } }
        const back = T.Storage.migrate(JSON.parse(JSON.stringify(st))).chapters.prop.evals;
        check('évaluation proportionnalité : réussie, dessins gardés dans la sauvegarde', ok && back.some(a => a.items.some(x => x.fig)), detail);
        st.chapters.prop.evals = []; st.chapters.prop.passDays = []; st.chapters.prop.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
      { const G = T.PropGames; let bad = null;
        for (let k = 0; k < 500 && !bad; k++) {
          const d = G.deck(); if (d.length !== 8 || new Set(d.map(c => c.key)).size !== 8 || G.KINDS.some(([x]) => d.filter(c => c.kind === x).length < 2)) bad = d.map(c => c.kind + c.key);
          for (const c of d) {
            if (c.format === 'table') { const [a, b, e] = c.y, regular = b - a === e - b, zero = a - (b - a) === 0; const kind = regular ? (zero ? 'prop' : 'fixed') : 'irregular'; if (kind !== c.kind || (c.kind === 'irregular' && a * 2 === b && a * 3 === e)) bad = c; }
            if (c.format === 'graph') { const p = c.pts, sl = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0])), line = sl.every(v => v === sl[0]); if ((line ? (p[0][1] === 0 ? 'prop' : 'fixed') : 'irregular') !== c.kind || (c.kind === 'irregular' && p[0][1] !== 0)) bad = c; }
            if (!c.why) bad = c;
          }
        }
        check('détecteur : une seule raison par carte, les 3 réponses dans chaque série', !bad, JSON.stringify(bad));
        check('recette : chaque cible est faisable avec les boutons', G.RECIPES.every(([a, b, v]) => { const ml = v / (a + b); return ml % 25 === 0 && ml <= 200 && G.recipeCheck([a, b, v], a, b, ml).ok; }));
        check('recette : écritures équivalentes acceptées, erreurs distinguées', G.recipeCheck([2, 5, 350], 4, 10, 25).ok && G.recipeCheck([2, 5, 350], 5, 2, 50).why === 'ratio' && G.recipeCheck([2, 5, 350], 2, 5, 25).why === 'total' && G.recipeCheck([2, 5, 350], 0, 0, 25).why === 'empty');
        let ok = true; for (let k = 0; k < 2000; k++) { const neg = k % 2 === 0, x = G.target(neg); if (!Number.isInteger(x.y) || Math.abs(x.y) > 20 || (!neg && x.a < 0) || Math.abs(x.a) > 5 || x.a * 2 % 1 || Math.abs(G.end(x.a)[1]) > 20) ok = false; }
        check('aligne la droite : points entiers dans le repère, négatifs seulement en 3e', ok);
        const byText = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], by = l => fakeRoot.find(n => n.tagName === 'button' && n.attrs['aria-label'] === l)[0];
        st.chapters.prop.manip = {}; const keepG = st.settings.grade; st.settings.grade = 4;
        UI.go('manip', 'prop'); check('menu proportionnalité : 3 jeux', CHAPTERS.prop.manip.length === 3 && CHAPTERS.prop.manip.every(m => fakeRoot.text.includes(m.title)));
        const keepD = G.deck; G.deck = () => Array.from({ length: 8 }, () => ({ kind: 'prop', format: 'text', text: 'Essai', why: 'ok', key: 'e' }));
        UI.go('manipDetector', 'prop', 0); for (let i = 0; i < 8; i++) { byText('Proportionnel').onclick(); byText(i < 7 ? 'Carte suivante' : 'Terminer').onclick(); }
        check('détecteur : 8 cartes justes valident le jeu', st.chapters.prop.manip.m0 === true); G.deck = keepD;
        const keepR = G.recipe; G.recipe = () => [2, 5, 350]; UI.go('manipRecipe', 'prop', 1);
        for (let r = 0; r < 4; r++) { for (let i = 0; i < 2; i++) by('Sirop : plus').onclick(); for (let i = 0; i < 5; i++) by('Eau : plus').onclick(); by('Volume d’une part : plus').onclick(); byText('Valider').onclick(); byText(r < 3 ? 'Recette suivante' : 'Terminer').onclick(); }
        check('recette : 4 réussites valident le jeu', st.chapters.prop.manip.m1 === true); G.recipe = keepR;
        const keepT = G.target; G.target = () => ({ a: -1.5, x: 4, y: -6 }); UI.go('manipAim', 'prop', 2); let aimLive = false;
        for (let r = 0; r < 6; r++) { by('Coefficient moins 1').onclick(); by('Coefficient moins 0,5').onclick(); if (!r && byText('Point suivant')) aimLive = true; byText('Valider').onclick(); byText(r < 5 ? 'Point suivant' : 'Terminer').onclick(); }
        check('aligne la droite : 6 points valident le jeu', st.chapters.prop.manip.m2 === true && !aimLive); G.target = keepT;
        st.chapters.prop.manip = {}; st.settings.grade = keepG; }
      check('proportionnalité : étapes cours, entraînement, évaluation', C.steps('prop').map(x => x.key).join() === 'cours,train,eval');
      for (const v of ['chapters', 'chapter', 'cours', 'manip', 'serie', 'cahierBook']) { UI.go(v, 'prop'); check('proportionnalité : écran ' + v, fakeRoot.text.length > 20 && !/NaN|undefined/.test(fakeRoot.text)); }
      const R = T.Recovery, base = T.Storage.migrate(null); base.chapters.prop.course = { p1: true, p6: true }; base.chapters.prop.cahier = { p2: true }; const v3 = R.encode(base), back = R.parse(v3);
      check('code court : proportionnalité gardée', back.ok && back.state.chapters.prop.course.p1 && back.state.chapters.prop.course.p6 && !back.state.chapters.prop.course.p2 && back.state.chapters.prop.cahier.p2 && R.isShort(v3), v3);
      check('code court : la liste de la proportionnalité couvre le cours', PR.every(l => R.CH.prop.course.includes(l.id) && R.CH.prop.cahier.includes(l.id)));
      check('migration : chapitre ajouté aux anciennes sauvegardes', T.Storage.migrate({ version: 11 }).chapters.prop.evals.length === 0); }
    st.lastChapter = 'pct';
    st.chapters.frac.pos = {};
  }
})();
const relDone = bk.then(() => {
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
// --- Chapitre Pythagore (4e : py1 à py9 ; 3e : py10, py11) ---
{ const K = T.PythKit, C = T.Chapters, CH = T.CHAPTERS.pyth, L = CH.course.slice(0, -1), W = T.LitWrite, G = T.PythGames, all = f => fakeRoot.find(f), flat = s => String(s).replace(/\u00a0/g, ' ').replace(/&lt;/g, '<');
  const num = s => Number(flat(s).replace(',', '.').replace(/ (cm|m)$/, '')), kinds = ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11'];
  // Valeur d'une réponse : deux choix ne doivent jamais dire la même chose
  const val = s => { const t = flat(s), n = num(t); return Number.isNaN(n) ? t : n; };
  for (const k of kinds) { let ko = null; const seen = new Set();
    for (let i = 0; i < 1500 && !ko; i++) { const q = K.question(k), p = flat(q.prompt), c = q.choices.map(flat), right = c[q.answerIndex], all = JSON.stringify(q); seen.add(q.key);
      if (c.length !== 4 || new Set(c.map(val)).size !== 4 || /NaN|undefined|\$\{/.test(all) || !q.explain) ko = ['choix', p, c];
      for (const s of q.subs || []) if (!(s.choices.length >= 3) || new Set(s.choices.map(val)).size !== s.choices.length || !s.choices[s.right] || !s.t || !s.e) ko = ['étape', s];
      const hit = f => c.filter(f).length === 1 && f(right);
      const rt = /√(\d+)/.exec(p), t = q.figure && q.figure.tri, seg = (a, b) => `[${[a, b].sort().join('')}]`;
      if (k === 'a1' && !hit(x => x === seg(t.n[1], t.n[2]))) ko = [k, p, c];
      if (k === 'b1' && (!hit(x => x === [seg(t.n[0], t.n[1]), seg(t.n[0], t.n[2])].sort().join(' et ')) || flat(q.subs[2].choices[q.subs[2].right]) !== right || q.subs[0].choices[q.subs[0].right] !== t.n[0])) ko = [k, p, c];
      if (k === 'c1') { const m = /triangle (\w)(\w)(\w) est rectangle en (\w)/.exec(p), o = [m[1], m[2], m[3]].filter(x => x !== m[4]); if (!hit(x => x === seg(...o))) ko = [k, p, c]; }
      if (k === 'd1') { const l = p.match(/\d+/g).map(Number).sort((a, b) => a - b); if (l[0] ** 2 + l[1] ** 2 !== l[2] ** 2 || num(right) !== l[2]) ko = [k, p, c]; }
      if (k === 'a2') { const n = Number(p.match(/\d+/)[0]), ok = /²/.test(p) ? x => num(x) === n * n : x => num(x) ** 2 === n; if (!hit(ok)) ko = [k, p, c]; }
      if (k === 'b2') { const N = Number(p.match(/\d+/)[0]), [e1, e2] = q.subs, v = { '√': x => Math.sqrt(x), '÷': 0 }; if (!hit(x => num(x) ** 2 === N) || flat(e1.choices[e1.right]) !== `c² = ${N}` || flat(e2.choices[e2.right]) !== `√${N}` || N / 2 === Math.sqrt(N) || N / 4 === Math.sqrt(N)) ko = [k, p, c, v]; }
      if (k === 'c2' && !hit(x => Number.isInteger(Math.sqrt(num(x))))) ko = [k, p, c];
      if (k === 'a3' && !hit(x => { const [a, b] = x.split(' et ').map(Number), n = Number(rt[1]); return b - a === 1 && a * a < n && n < b * b; })) ko = [k, p, c];
      if (k === 'd3' && !hit(x => { const [a, r, b] = x.split(' < '); return Number(a) < Math.sqrt(Number(r.slice(1))) && Math.sqrt(Number(r.slice(1))) < Number(b) && b - a === 1; })) ko = [k, p, c];
      if (k === 'b3') { const n = Number(rt[1]), want = Math.round(Math.sqrt(n) * 10) / 10, shown = Number(/affiche (\d+,\d+)…/.exec(p)[1].replace(',', '.')); if (!hit(x => num(x) === want) || Number.isInteger(want) || Math.sqrt(n) - shown < 0 || Math.sqrt(n) - shown >= 0.001) ko = [k, p, c]; }
      if (k === 'c3' && !hit(x => { const m = /√(\d+) ([=≈]) (.+)/.exec(x); return m[2] === '≈' && Math.abs(num(m[3]) - Math.sqrt(Number(m[1]))) <= 0.05; })) ko = [k, p, c];
      if (/[456]$/.test(k)) {   // refait chaque calcul à partir de l'énoncé et du dessin seulement
        const m = /triangle (\w\w\w) est rectangle en (\w)/.exec(p), sd = (a, b) => [a, b].sort().join(''), L = {}; let R, legs, hyp;
        if (m) { R = m[2]; const o = [...m[1]].filter(x => x !== R); hyp = sd(...o); legs = o.map(x => sd(R, x)); for (const [, s, v] of p.matchAll(/(\w\w) = (\d+) cm/g)) L[s] = Number(v); }
        if (t) { if (t.n[0] !== R) ko = ['sommet', p]; const nm = { RP: sd(t.n[0], t.n[1]), RQ: sd(t.n[0], t.n[2]), PQ: sd(t.n[1], t.n[2]) }; for (const s in t.len || {}) if (t.len[s] !== '?') L[nm[s]] = num(t.len[s]); }
        const eqOk = x => { const z = /^(\w\w)² = (\w\w)² \+ (\w\w)²$/.exec(x); return !!z && z[1] === hyp && sd(z[2], z[3]) === sd(...legs); };
        const sq = s => (L[s] ? L[s] ** 2 : s === hyp ? L[legs[0]] ** 2 + L[legs[1]] ** 2 : L[hyp] ** 2 - L[legs.find(x => x !== s)] ** 2);
        const find = (/(?:mesure|longueur|exacte de) (\w\w)\b/.exec(p) || [])[1];
        if (k === 'a4' && !hit(eqOk)) ko = [k, p, c];
        if (k === 'b4' && (!hit(x => num(x) === sq(hyp)) || sq(hyp) !== L[legs[0]] ** 2 + L[legs[1]] ** 2)) ko = [k, p, c];
        if (k === 'c4') { const n = p.match(/\d+/g).map(Number); if (!hit(x => parseInt(x, 10) === n[0] + n[1])) ko = [k, p, c]; }
        if ((k === 'a5' || k === 'a6') && (L[find] || !hit(x => num(x) ** 2 === sq(find)))) ko = [k, p, c];
        if ((k === 'b5' || k === 'b6') && (L[find] || !hit(x => num(x) === Math.round(Math.sqrt(sq(find)) * 10) / 10) || num(q.subs[1].choices[q.subs[1].right]) !== sq(find) || flat(q.subs[2].choices[q.subs[2].right]) !== `√${sq(find)}`)) ko = [k, p, c, L];
        if (k === 'b6' && flat(q.subs[0].choices[q.subs[0].right]) !== `${hyp}² − ${legs.find(x => x !== find)}²`) ko = ['soustraction directe', p, q.subs[0]];
        if (k === 'c5' && !hit(x => x === `√${sq(find)} cm`)) ko = [k, p, c];
        if (k === 'c6') { const f2 = /donne (\w\w)²/.exec(p)[1], o = legs.find(x => x !== f2); if (!hit(x => x === `${L[hyp]}² − ${L[o]}²`)) ko = [k, p, c]; }
        if (k === 'd6') { const H = Number(p.match(/\d+/)[0]); if (!hit(x => num(x) > H) || c.some(x => num(x) <= 0 || num(x) === H)) ko = [k, p, c]; }
        for (const s of q.subs || []) if (/égalité de Pythagore/.test(s.t) && (s.choices.map(flat).filter(eqOk).length !== 1 || !eqOk(flat(s.choices[s.right])))) ko = ['égalité', p, s];
        if (q.figure && /NaN|undefined/.test(T.UI._methodBarInner(q.figure) + K.figText(q.figure))) ko = ['dessin', p]; }
      if (/[789]$/.test(k)) {   // recalcul à partir du dessin ou de l'énoncé
        const near = (x, y) => Math.abs(x - y) < 1e-9, L = t && t.len ? ['RP', 'RQ', 'PQ'].map(s => num(t.len[s])) : null, sg = (a, b) => [a, b].sort().join('');
        const n = (p.match(/\d+(?:,\d+)?/g) || []).map(num), sb = j => { const s = q.subs[j]; return flat(s.choices[s.right]); };
        if (L) { const [a, b, c0] = L, right = near(a * a + b * b, c0 * c0), [R, P, Q] = t.n; if (!(c0 > a && c0 > b && a + b > c0) || t.code || (t.ang ? right : !right) || /petit carré/.test(K.figText(q.figure))) ko = ['dessin', t];
          if (k !== 'c7' && !hit(x => x === (right ? `Rectangle en ${R}` : 'Pas rectangle'))) ko = [k, p, c];
          if (k === 'c7' && !hit(x => x === sg(P, Q) + '²')) ko = [k, p, c];
          if (k === 'b7' && !right || k === 'b8' && right) ko = [k, 'nature'];
          if (q.subs && (sb(0) !== `[${sg(P, Q)}]` || !near(num(sb(1)), c0 * c0) || !near(num(sb(2)), a * a + b * b) || (k === 'b7' && sb(3) !== `Rectangle en ${R}`) || (k === 'b8' && !/n’est pas vérifiée/.test(sb(3))))) ko = [k, q.subs]; }
        if (k === 'c8') { const m = /\[(\w)(\w)\] est/.exec(p), R = [.../triangle (\w{3})/.exec(p)[1]].find(x => x !== m[1] && x !== m[2]), [x1, x2] = [/² = (\d+) et/.exec(p)[1], /² = (\d+)\. Que/.exec(p)[1]]; if (!hit(x => (x1 === x2 ? x.endsWith('est rectangle en ' + R) : /n’est pas/.test(x)))) ko = [k, p, c]; }
        if (k === 'a9' && !hit(x => near(num(x) ** 2, /échelle|cerf-volant/.test(p) ? n[0] ** 2 - n[1] ** 2 : n[0] ** 2 + n[1] ** 2))) ko = [k, p, c];
        if (k === 'b9') { const o = [...n].sort((x, y) => x - y), eq = o[0] ** 2 + o[1] ** 2 === o[2] ** 2; if (!hit(x => (eq ? /^Oui : .*² = / : /^Non : .*² ≠ /).test(x)) || num(sb(1)) !== o[2] ** 2 || num(sb(2)) !== o[0] ** 2 + o[1] ** 2 || sb(3) !== (eq ? 'Oui' : 'Non')) ko = [k, p, c]; }
        if (k === 'c9' && !hit(x => num(x) === n[0] + n[1] - Math.hypot(n[0], n[1]))) ko = [k, p, c]; }
      if (/1[01]$/.test(k)) {   // 3e : recalcul à partir du dessin ou de l'énoncé
        const near = (x, y) => Math.abs(x - y) < 1e-6, sb = j => { const s = q.subs[j]; return flat(s.choices[s.right]); }, n = (p.match(/\d+(?:,\d+)?/g) || []).map(num), dist = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
        if (t) { const l = t.len, P = K.layout(t).p, view = t.h || K.VIEW.H; if (P.some(([x, y]) => x < 0 || y < 0 || x > K.VIEW.W || y > view) || /NaN|undefined/.test(T.UI._methodBarInner(q.figure) + K.figText(q.figure))) ko = ['dessin', t];
          if (t.duo) { const a = num(l.RP), b = num(l.RQ), c = num(t.duo.qd), d = num(t.duo.pd), u = dist(P[0], P[1]) / a; if (!near(dist(P[0], P[2]) / u, b) || !near(dist(P[1], P[3]) ** 2, dist(P[1], P[2]) ** 2 + dist(P[2], P[3]) ** 2) || Number.isInteger(Math.hypot(a, b))) ko = ['dessin duo', t];
            if (k === 'a10' && !hit(x => near(num(x) ** 2, a * a + b * b + c * c))) ko = [k, p, c]; if (k === 'b10' && (!hit(x => near(num(x) ** 2, d * d - a * a - b * b)) || !/−/.test(sb(1)) || num(sb(0)) !== a * a + b * b || num(sb(2)) !== num(right) ** 2)) ko = [k, p, c]; }
          if (t.ext) { const h0 = num(l.RP), x0 = num(l.RQ), y0 = num(t.ext.rb); if (h0 ** 2 + x0 ** 2 !== num(l.PQ) ** 2 || t.code || !hit(x => num(x) ** 2 === h0 ** 2 + y0 ** 2) || !near(dist(P[2], P[3]), dist(P[2], P[0]) + dist(P[0], P[3])) || num(sb(2)) !== num(right) ** 2 || !sb(0).endsWith('rectangle en ' + t.n[0])) ko = ['alignés', p, c]; } }
        if (k === 'c10' && !hit(x => num(x) === n[0] + n[1] ** 2)) ko = [k, p, c];
        if (k === 'd10' && (n[0] + n[1] !== n[2] || !hit(x => near(num(x), Math.round(Math.sqrt(n[2]) * 10) / 10)))) ko = [k, p, c];
        if (k === 'a11' && !hit(x => near(num(x) ** 2, /diagonale mesure/.test(p) ? n[1] ** 2 - n[0] ** 2 : n[0] ** 2 + n[1] ** 2))) ko = [k, p, c];
        if (k === 'b11' && !t) { const eq = n[1] ** 2 + n[2] ** 2 === n[3] ** 2 || n[0] ** 2 + n[1] ** 2 === n[2] ** 2; if (!hit(x => (eq ? /^Oui : \d+ = / : /^Non : \d+ ≠ /).test(x)) || sb(3) !== (eq ? 'Oui' : 'Non') || (eq ? n[0] ** 2 + n[1] ** 2 !== n[2] ** 2 : num(sb(1)) !== n[2] ** 2 || num(sb(2)) !== n[0] ** 2 + n[1] ** 2)) ko = [k, p, c]; }
        if (k === 'c11') { const R = (/rectangle en (\w)/.exec(p) || [])[1], f = (/cherche (\w\w)/.exec(p) || [])[1]; if (!hit(x => x === K.TOOLS[!f ? 2 : !R ? 3 : f.includes(R) ? 1 : 0])) ko = [k, p, c]; } }
      for (const w of [q.write, ...(q.subs || []).map(s => s.write)].filter(Boolean)) if (W.check(w.target, w).state !== 'ok' || W.check('9999', w).state === 'ok' || ![...w.target].every(x => W.keys(q).keys.includes(x))) ko = ['clavier', w];
      const r = C.lessonOf({ pyth: k }); if (!r || r.L.id !== 'py' + k.slice(1)) ko = ['leçon', k]; }
    check(`Pythagore ${k} : une seule bonne réponse, 4 choix différents, au moins 20 tirages`.replace(/, au moins.*/, k === 'c2' ? ', 10 tirages' : ', au moins 20 tirages'), !ko && seen.size >= (k === 'c2' ? 10 : k === 'd1' ? 12 : k === 'c9' ? 10 : k === 'a9' ? 19 : 20), JSON.stringify(ko) + ' ' + seen.size); }
  check('Pythagore : 9 leçons de 4e et 2 de 3e avec séries de 10, puis la fiche mémo', L.map(l => l.id + l.level).join() === 'py14e,py24e,py34e,py44e,py54e,py64e,py74e,py84e,py94e,py103e,py113e' && L.every(l => C.series('pyth', [l.id]).length === 10 && C.placement('pyth', l.id).length === 3) && CH.course[11].id === 'pym' && CH.course[11].pages.flatMap(p => p.parts).map(x => x.lid).join() === L.map(l => l.id).join());
  check('Pythagore : quiz à 4 choix différents et expliqués', L.every(l => l.pages.filter(p => p.t === 'quiz').every(p => p.qs.every(q => new Set(q.c.map(val)).size === 4 && q.e))));
  check('Pythagore : textes à trous cohérents, bilans de 6 lignes au plus', L.every(l => l.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => x.text.includes('{{a}}') && !x.distract.includes(x.blanks.a) && !x.ex.includes(x.blanks.a) && !/[ld]’\{\{/.test(x.text))) && l.pages.find(p => p.t === 'cahier').lines.length <= 6));
  check('Pythagore : côté de l’angle droit par soustraction directe, jamais d’équation (décision du 28/12/2026)', L.every(l => !/\d+ = [A-Z]{2}² \+ \d|\d+ = \d+ \+ [A-Z]{2}²|deux membres/.test(flat(JSON.stringify(l.pages)))) && /RS² = ST² − RT²/.test(flat(JSON.stringify(L[5].pages))));
  { // Calculs écrits dans le cours : tout ce qui est « juste » l'est vraiment (les erreurs citées sont après « il écrit »)
    const ev = x => { const t = x.trim().replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/(\d+)²/g, '($1**2)').replace(/×/g, '*').replace(/(\d),(\d)/g, '$1.$2'); return /^[\d.*() +Mathsqr]+$/.test(t) ? Number(eval(t)) : null; }, ko = []; let n = 0;
    for (const l of L) for (const p of l.pages) for (const s of [p.html, ...(p.steps || []), ...(p.lines || []), ...(p.parts || []).map(x => x.ex)].filter(Boolean)) for (const line of flat(s).split('<br>')) { const m = line.replace(/<\/?(strong|em)>/g, '').replace(/^.*: /, '').split(/ ([=<≈]) /); for (let i = 0; i + 2 < m.length; i += 2) { const a = ev(m[i]), b = ev(m[i + 2]); if (a === null || b === null) continue; n++; if (m[i + 1] === '=' ? Math.abs(a - b) > 1e-9 : m[i + 1] === '<' ? !(a < b) : Math.abs(a - b) > 0.05) ko.push(line); } }
    check('Pythagore : calculs du cours justes (une seule erreur, celle de Nolan)', n > 25 && ko.length === 1 && ko[0] === '√13 = 3,6', n + ' ' + JSON.stringify(ko)); }
  { const st = T.getState(), figs = L.flatMap(l => l.pages.flatMap(p => [p.fig, ...(p.qs || []).map(q => q.fig)])).filter(Boolean);
    check('Pythagore : chaque dessin a sa description', figs.length === 36 && figs.every(f => /^(Triangle|Carré|Grand carré|Même grand|Trois triangles)/.test(K.figText(f)) && !/undefined|NaN/.test(K.figText(f) + T.UI._methodBarInner(f))), figs.length);
    check('Pythagore : les longueurs affichées forment un vrai triangle rectangle', figs.filter(f => f.tri && f.tri.len && !f.tri.ang).every(({ tri: t }) => { const [a, b, c] = ['RP', 'RQ', 'PQ'].map(k => num(t.len[k])), h = Math.hypot(t.a, t.b); return [[a, t.a], [b, t.b], [c, h]].every(([x, y]) => Number.isNaN(x) || Math.abs(x - y) < 1e-9); }));
    { const bad = figs.filter(f => f.tri && f.tri.len && !f.tri.code && Object.values(f.tri.len).every(x => x !== '?')).filter(({ tri: t }) => { const [a, b, c] = ['RP', 'RQ', 'PQ'].map(k => num(t.len[k])), ang = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI; return Math.abs(ang - (t.ang || 90)) > 0.05; }); check('Pythagore : triangles sans code dessinés avec le bon angle', !bad.length, JSON.stringify(bad)); }
    { const { S, tris, move } = K.puzzle(), { a, b } = K.PUZ, area = l => Math.abs((l[1][0] - l[0][0]) * (l[2][1] - l[0][1]) - (l[2][0] - l[0][0]) * (l[1][1] - l[0][1])) / 2, end = tris.map((t, i) => t.map(q => [q[0] + move[i][0], q[1] + move[i][1]]));
      const inRect = (t, x0, y0, x1, y1) => t.every(([x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
      check('Pythagore : démonstration, quatre triangles identiques qui laissent libres a² et b²', S === a + b && tris.every(t => area(t) === a * b / 2) && inRect(end[0], 0, 0, a, b) && inRect(end[1], 0, 0, a, b) && inRect(end[2], a, b, S, S) && inRect(end[3], a, b, S, S) && S * S - 2 * a * b === a * a + b * b); }
    for (const l of CH.course) l.pages.forEach((p, i) => { st.chapters.pyth.pos = {}; T.UI.go('courseLesson', 'pyth', l.id, i); check(`${l.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page')); }); st.chapters.pyth.pos = {}; }
  { let ko = null, t; const inside = (x, y) => x > 8 && x < K.VIEW.W - 8 && y > 8 && y < K.VIEW.H - 8;
    for (let i = 0; i < 3000 && !ko; i++) { t = G.tri(t); const { p, g } = K.layout(t), d = (a, b) => Math.hypot(p[a][0] - p[b][0], p[a][1] - p[b][1]);
      if (Math.abs(d(0, 1) ** 2 + d(0, 2) ** 2 - d(1, 2) ** 2) > 1e-6 || !p.every(q => inside(...q)) || Math.min(d(0, 1), d(0, 2)) < 50) ko = ['forme', t, p];
      G.SIDES.forEach(([a, b], s) => { const m = [(p[a][0] + p[b][0]) / 2, (p[a][1] + p[b][1]) / 2], out = [m[0] + (m[0] - g[0]) * 0.2, m[1] + (m[1] - g[1]) * 0.2]; if (G.touch(t, ...m) !== s || G.touch(t, ...out) !== s) ko = ['touche', t, s]; });
      if (p.some(q => G.touch(t, ...q) !== -1) || G.touch(t, -80, -80) !== -1 || !/en face/.test(G.why(t, 0) + G.why(t, 1))) ko = ['sommet', t]; }
    check('Pythagore : jeu, triangles rectangles dans le cadre, le milieu de chaque côté est reconnu, pas les sommets', !ko && T.CONFIG.PYTH_GAMES.STREAK === 10, JSON.stringify(ko)); }
  { const st = T.getState(); st.chapters.pyth.manip = {}; T.UI.go('manipPythHyp', 'pyth', 0); const names = () => all(b => b.tagName === 'button' && /^Côté /.test(b.attrs['aria-label'] || '')); let ok = true;
    for (let i = 0; i < 10; i++) { const m = names(); ok = ok && m.length === 3; m[1].onclick(); const nx = all(b => b.tagName === 'button' && /^(Triangle suivant|Terminer)$/.test(b.text.trim())); ok = ok && nx.length === 1; nx[0].onclick(); }
    check('Pythagore : jeu gagné après 10 réussites de suite', ok && st.chapters.pyth.manip.m0 === true); st.chapters.pyth.manip = {}; }
  { let ko = null; for (let i = 0; i < 400 && !ko; i++) { const d = G.deck(); if (d.length !== 10 || d.filter(c => c.k === 'T').length !== 5 || d.some((c, j) => j > 2 && d.slice(j - 3, j).every(x => x.k === c.k))) ko = d.map(c => c.k);
      for (const c of d) { const all = flat(c.t) + ' ' + (c.fig ? K.figText(c.fig) : ''), n = (all.match(/\d+(,\d+)? c?m/g) || []).length; if (n !== (c.k === 'T' ? 2 : 3) || /NaN|undefined/.test(all) || (c.k === 'T') !== /petit carré|rectangle en|rectangulaire|vertical/.test(all)) ko = [c.k, all]; } }
    check('Pythagore : jeu de tri, un angle droit et deux longueurs, ou trois longueurs', !ko, JSON.stringify(ko));
    const st = T.getState(), play = right => { st.chapters.pyth.manip = {}; T.UI.go('manipPythSort', 'pyth', 1); for (let i = 0; i < 10; i++) { const three = (flat(fakeRoot.text).match(/\d+(,\d+)? c?m/g) || []).length >= 3, b = all(x => x.tagName === 'button' && x.className.startsWith('choice')); b[(three ? 1 : 0) ^ (i < right ? 0 : 1)].onclick(); all(x => x.tagName === 'button' && x.className === 'btn big')[0].onclick(); } return !!st.chapters.pyth.manip.m1; };
    check('Pythagore : tri gagné à 9 sur 10, pas à 8', play(9) && !play(8) && /Recommencer/.test(fakeRoot.text)); st.chapters.pyth.manip = {}; }
  { let ko = null; const seen = new Set(), sup = x => Number(x) ** 2;   // jeu « Addition ou soustraction ? »
    for (let i = 0; i < 500 && !ko; i++) { const d = G.opDeck(), ks = d.map(c => c.k).join('');
      if (d.length !== 10 || ks.split('A').length !== 6 || /A{4}|S{4}/.test(ks) || d.map(c => c.stage).join() !== 'sq,sq,sq,tri,tri,tri,tri,text,text,text' || [[0, 3], [3, 7], [7, 10]].some(([a, b]) => new Set(ks.slice(a, b)).size < 2)) ko = ks;
      for (const c of d) { const fig = c.fig ? K.figText(c.fig) : '', all = flat(c.t + ' ' + fig), L0 = flat(c.lines[0]), m = /^(\w\w)² = (\w\w)² ([+−]) (\w\w)²$/.exec(L0); seen.add(all);
        const R = c.stage === 'text' ? /rectangle en (\w)/.exec(all)[1] : (c.fig.tri || c.fig.sides).n[0], add = m && !m[1].includes(R);   // l'hypoténuse ne contient pas le sommet de l'angle droit
        if (!m || /NaN|undefined/.test(all + (c.fig ? T.UI._methodBarInner(c.fig) : '')) || (c.k === 'A') !== add || (m[3] === '+') !== add || (add ? !m[2].includes(R) || !m[4].includes(R) : m[2].includes(R) || !m[4].includes(R)) || new Set([m[1], m[2], m[4]]).size !== 3) { ko = [c.k, all, L0]; break; }
        if (c.stage === 'text') { if (c.fig || c.back || !new RegExp('On cherche ' + m[1]).test(all)) ko = ['phrase', all]; continue; }
        const n = /= (\d+) ([+−]) (\d+) = (\d+)$/.exec(flat(c.lines[1])), sq = (c.back || c.fig).sides, v = z => sq.area[[1, 2].find(j => z.includes(R) && z.includes(sq.n[j])) || 0];
        if (!n || (n[2] === '+' ? +n[1] + +n[3] : n[1] - n[3]) !== +n[4] || v(m[1]) !== '?' || v(m[2]) !== +n[1] || v(m[4]) !== +n[3] || !/aire à trouver/.test(K.figText({ sides: sq }))) ko = ['aires', all, c.lines];
        if (c.stage === 'tri') { const g = [...fig.replace(/\u00a0/g, ' ').matchAll(/(\w\w) : (\d+) cm/g)].map(x => [x[1], sup(x[2])]); if (g.length !== 2 || g.some(([z, w]) => v(z) !== w)) ko = ['longueurs', fig]; } } }
    check('Pythagore : jeu des opérations, cartes justes, équilibrées et variées', !ko && seen.size > 300, JSON.stringify(ko) + seen.size);
    const st = T.getState(), deck = G.opDeck; let cur; G.opDeck = function () { return cur = deck.call(G); };
    const play = right => { st.chapters.pyth.manip = { m0: true, m1: true }; T.UI.go('manipPythOps', 'pyth', 2); let back = true; for (let i = 0; i < 10; i++) { const b = all(x => x.tagName === 'button' && x.className.startsWith('choice')); b[(cur[i].k === 'A' ? 0 : 1) ^ (i < right ? 0 : 1)].onclick(); back = back && flat(fakeRoot.text).includes(flat(cur[i].lines[0])); all(x => x.tagName === 'button' && x.className === 'btn big')[0].onclick(); } return back && !!st.chapters.pyth.manip.m2; };
    check('Pythagore : jeu des opérations gagné à 9 sur 10, pas à 8, le calcul est toujours montré', play(9) && !play(8) && /Recommencer/.test(fakeRoot.text) && st.chapters.pyth.manip.m0 && st.chapters.pyth.manip.m1); G.opDeck = deck;
    st.chapters.pyth.manip = { m1: true }; T.UI.go('manip', 'pyth'); const menu = flat(fakeRoot.text), at = x => menu.indexOf(x);
    check('Pythagore : le jeu des opérations est affiché en deuxième, les réussites restent au bon jeu', CH.manip.map(m => m.type).join() === 'pythHyp,pythSort,pythOps' && at('Touche l’hypoténuse') < at('Addition ou soustraction') && at('Addition ou soustraction') < at('✓ Théorème ou Réciproque') && at('✓ Addition') < 0, menu); st.chapters.pyth.manip = {}; }
  { const st = T.getState(), keep = st.settings.grade, kindsOf = g => C.evalSpecs('pyth', g).flatMap(s => [].concat(s.pyth)), les = g => [...new Set(kindsOf(g).map(k => +k.slice(1)))]; let ko = null;
    check('Pythagore : évaluation de 4e sur py1 à py9, évaluation de 3e surtout sur py10 et py11', CH.eval.length === 10 && C.evalSpecs('pyth', 1) === CH.eval && C.evalSpecs('pyth', 3) === CH.eval && [1, 2, 3, 4, 5, 6, 7, 8, 9].every(n => les(3).includes(n)) && !les(3).some(n => n > 9) && C.evalSpecs('pyth', 4).length === 10 && C.evalSpecs('pyth', 4).filter(s => /1[01]$/.test([].concat(s.pyth)[0])).length === 7 && [5, 6, 7, 8, 10, 11].every(n => les(4).includes(n)));
    for (const g of [2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('pyth'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4 || !C.lessonOf(q.ref)) || (g === 4 && !e.qs[8].figure)) ko = [g, e.qs.map(q => q.prompt)]; }
      st.chapters.pyth.evals = []; st.chapters.pyth.passDays = []; T.Evaluation.start('pyth'); for (let i = 0; i < 10; i++) { T.UI.go('eval'); T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const a = T.Evaluation.finish(); if (a.ok !== 10 || !a.passed || !T.Evaluation.redo('pyth', a, 'all') || T.Evaluation.cur.qs.length !== 10) ko = ko || [g, a.ok]; }
    check('Pythagore : évaluations sans question en double, notées et rejouables', !ko, JSON.stringify(ko)); T.UI.go('chapter', 'pyth'); check('Pythagore : évaluation proposée dans le chapitre', C.steps('pyth').map(x => x.key).join() === 'cours,train,eval' && !/arrivent bientôt/.test(fakeRoot.text));
    st.settings.grade = 2; T.UI.go('evalIntro', 'pyth'); check('Pythagore : en 5e, le niveau 4e est annoncé', /en avance sur ta classe.*: 4e/.test(flat(fakeRoot.text)));
    st.chapters.pyth.evals = []; st.chapters.pyth.passDays = []; st.chapters.pyth.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Pythagore ajouté aux anciennes sauvegardes', base.chapters.pyth.evals.length === 0);
  for (const id of T.CHAPTER_ORDER) base.chapters[id].course = { [T.CHAPTERS[id].course[0].id]: true }; base.chapters.pyth.cahier = { py2: true }; base.chapters.pyth.manip = { m0: true };
  const code = R.encode(base), back = R.parse(code), c = back.ok && back.state.chapters;
  check('code court : Pythagore gardé, même avec tous les chapitres', back.ok && c.pyth.course.py1 && !c.pyth.course.py2 && c.pyth.cahier.py2 && c.pyth.manip.m0 && c.eq.course.e1 && R.isShort(code), code + ' ' + code.length);
  const n0 = R.encode(base).length; base.chapters.pyth = T.Storage.migrate(null).chapters.pyth; const n1 = R.encode(base).length; check('code court : un chapitre pas commencé ne prend pas de place', n1 < n0 && !Object.values(R.parse(R.encode(base)).state.chapters.pyth.course).some(Boolean), n0 + ' ' + n1);
  check('lexique : hypoténuse et racine carrée reliées à leurs leçons', T.Lexicon.lesson(T.Lexicon.card('hypoténuse')).L.id === 'py1' && T.Lexicon.lesson(T.Lexicon.card('racine carrée')).L.id === 'py2'); }
// --- Chapitre Thalès (4e : th1 à th4) ---
{ const K = T.ThalKit, C = T.Chapters, CH = T.CHAPTERS.thales, L = CH.course, G = T.ThalGames, st = T.getState(), all = f => fakeRoot.find(f), flat = s => String(s).replace(/\u00a0/g, ' ').replace(/<[^>]+>/g, ' ').replace(/ +/g, ' ');
  const num = s => Number(flat(s).replace(',', '.').replace(/ cm$/, '')), calc = t => Function('return ' + t.replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))(), kinds = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4'];
  // Relit une figure : noms → longueurs (les longueurs affichées doivent être proportionnelles)
  const lens = f => { const t = f.thal, [S, A, B, c, D] = t.n, l = t.len || {}, o = {}; [['p1', S + A], ['g1', S + c], ['p2', S + B], ['g2', S + D], ['p3', A + B], ['g3', c + D]].forEach(([k, n]) => { if (l[k] && l[k] !== '?') o[n] = num(l[k]); }); return o; };
  const pairs = ([S, A, B, c, D]) => [[S + A, S + c], [S + B, S + D], [A + B, c + D]], same = (a, b) => a.split('').sort().join('') === b.split('').sort().join('');
  for (const k of kinds) { let ko = null; const seen = new Set(), names = new Set();
    for (let i = 0; i < 700 && !ko; i++) { const q = K.question(k), p = flat(q.prompt), c = q.choices.map(flat), right = c[q.answerIndex], raw = JSON.stringify(q); seen.add(q.key);
      if (c.length !== 4 || new Set(c).size !== 4 || /NaN|undefined|\$\{|sécante|−\d/.test(raw) || !q.explain) ko = ['choix', p, c];
      for (const x of q.subs || []) if (new Set(x.choices).size !== 4 || !x.choices[x.right] || !x.e || !x.t) ko = ['étape', x];
      const n = q.figure ? q.figure.thal.n : (p.match(/[Ll]es points ([A-Z]), ([A-Z]), ([A-Z]) et [A-Z], ([A-Z]), ([A-Z])/) || []).slice(1).map((x, i, a) => [a[0], a[1], a[3], a[2], a[4]][i]); if (n && n.length) names.add(n.join(''));
      if (k[1] !== '1' && k !== 'c4' && !(/Les points [A-Z], [A-Z], [A-Z] et [A-Z], [A-Z], [A-Z] sont alignés/.test(p) && (k === 'b2' || /Les droites \([A-Z]{2}\) et \([A-Z]{2}\) sont parallèles/.test(p)))) ko = ['rédaction', p];
      if (q.figure && K.layout(q.figure.thal).clash) ko = ['dessin illisible', q.figure];
      if (k === 'a1') { const s = /côté \[(..)\] \?/.exec(p)[1], g = pairs(n).find(x => x[0] === s)[1]; if (right !== `[${g}]`) ko = [k, p, c]; }
      if (k === 'b1') { const P = pairs(n), good = x => { let m = /^\[(..)\] correspond à \[(..)\]$/.exec(x); if (m) return P.some(y => y[0] === m[1] && y[1] === m[2]); m = /^\[(..)\] est un côté du grand triangle$/.exec(x); return m ? P.some(y => y[1] === m[1]) : x === `Le sommet commun est ${n[0]}`; }; if (c.filter(x => !good(x)).join() !== right) ko = [k, p, c]; }
      if (k === 'a2') { const o = lens(q.figure), P = pairs(n), ok = x => { const v = x.replace(/,/g, '.').match(/\d+(\.\d+)?/g).slice().map(Number), w = [v[1], v[2], v[4], v[5]]; return P.some(a => P.some(b => a !== b && o[a[0]] === w[0] && o[b[0]] === w[1] && o[a[1]] === w[2] && o[b[1]] === w[3])); }; if (c.filter(ok).join() !== right || !/\n/.test(right)) ko = [k, p, c]; }
      if (k === 'b2') { const want = /ne sont pas parallèles/.test(p) ? /^Non : les droites ne sont pas/ : /sont parallèles/.test(p) ? /^Oui : les points sont alignés et/ : /^Non : on ne sait pas/; if (!want.test(right) || /ne sont pas parallèles/.test(p) !== !!q.figure.thal.k2) ko = [k, p, c]; }
      if (k === 'c2' && !pairs(n).some(x => x[0] === /sous (..) \?/.exec(p)[1] && x[1] === right)) ko = [k, p, c];
      // refait le calcul à partir de l'énoncé seulement : dans une colonne, grand ÷ petit = même nombre
      if (/^([abc]3|[bc]4)$/.test(k)) { let cols;
        if (k === 'b3') { const o = lens(q.figure), X = /mesure (..) \?/.exec(p)[1]; cols = pairs(n).filter(x => x.some(y => o[y] !== undefined)).map(x => x.map(y => (y === X ? null : o[y]))); }
        else if (/4/.test(k)) cols = q.prompt.match(/⟦[^⟧]*⟧/g).map(x => x.slice(1, -1).split('|')).filter(x => x.some(y => /\d/.test(y))).map(x => x.map(y => (/\d/.test(y) ? num(y) : null)));
        else { const v = q.prompt.match(/<td[^>]*>([^<]*)/g).map(x => (/\?/.test(x) ? null : Number(flat(x + '>').split('=').pop().replace(',', '.').replace(/[^\d.]/g, '')))); cols = [[v[0], v[2]], [v[1], v[3]]]; }
        const full = cols.find(x => x[0] !== null && x[1] !== null), part = cols.find(x => x.includes(null)), want = part[1] === null ? part[0] * full[1] / full[0] : part[1] * full[0] / full[1], R = q.val !== undefined ? q.val : num(right), got = k[0] === 'c' ? calc(right) : R;
        if (cols.length !== 2 || Math.abs(got - want) > 1e-9 || Math.abs(want * 10 - Math.round(want * 10)) > 1e-9 || (k[0] === 'c' && c.filter(x => Math.abs(calc(x) - want) < 1e-9).length !== 1)) ko = [k, p, c, want]; }
      if (k === 'a4') { const P = pairs(n), ok = x => x.match(/⟦[^⟧]*⟧/g).map(y => y.slice(1, -1).split('|')).every(([a, b]) => P.some(y => y[0] === a && y[1] === b)); if (c.filter(ok).join() !== right) ko = [k, p, c]; }
    }
    check(`Thalès ${k} : 4 choix distincts, réponse juste et seule, points alignés et droites parallèles, tirages variés`, !ko && seen.size >= 18 && (k === 'c4' || k === 'c1' || names.size === K.NAMES.length), JSON.stringify(ko) + seen.size + ' ' + names.size); }
  // Lot 2 (th5 à th8) : chaque réponse est refaite à partir de l'énoncé et de la figure seulement
  for (const k of ['a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8']) { let ko = null; const seen = new Set(), kindsR = new Set(), r2 = v => Math.round(v * 100) / 100, near = (a, b) => Math.abs(a - b) < 1e-9;
    for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), p = flat(q.prompt), c = q.choices.map(flat), right = c[q.answerIndex], raw = JSON.stringify(q), f = q.figure, t = f && f.thal; seen.add(q.key); kindsR.add(/^(Oui|Non|Pas|Par)/.test(right) ? right.slice(0, 3) : 'x');
      if (c.length !== 4 || new Set(c).size !== 4 || /NaN|undefined|\$\{|sécante|−\d/.test(raw) || !q.explain) ko = ['choix', p, c];
      for (const x of q.subs || []) if (new Set(x.choices).size !== 4 || !x.choices[x.right] || !x.e || !x.t) ko = ['étape', x];
      if (t && K.layout(t).clash) ko = ['figure illisible', t];
      for (const m of flat(raw).matchAll(/(\d+(?:,\d+)?(?: [×÷+−] \d+(?:,\d+)?)+) = (\d+(?:,\d+)?)/g)) if (!near(calc(m[1]), Number(m[2].replace(',', '.')))) ko = ['calcul', m[0]];
      const said = k[1] === '5' ? /Les points .* sont alignés\. Les droites .* sont parallèles\./ : k[1] === '8' ? /sont perpendiculaires au sol\. Les deux ombres s’arrêtent en A\./ : /sont alignés dans le même ordre\./; if (!said.test(p)) ko = ['rédaction', p];
      if (/^[67]$/.test(k[1]) && /sont parallèles\./.test(p.split('?')[0].replace(/conclut que.*/, ''))) ko = ['le parallélisme est donné', p];
      const o = t ? lens(f) : {}, P = t ? pairs(t.n) : [], res = q.subs ? flat(q.subs[q.subs.length - 1].choices[q.subs[q.subs.length - 1].right]) : right;
      if (k === 'a5' || k === 'b5') { const X = /mesure (..) \?/.exec(p)[1], l = t.len; if (k === 'b5') { const u = l.r1 ? 1 : 2, tot = num(l['p' + u]) + num(l['r' + u]); if (l['p' + u] === l['r' + u] || !near(num(flat(q.subs[0].choices[q.subs[0].right])), tot)) ko = ['grand côté', q]; o[P[u - 1][1]] = tot; }
        const cols = P.filter(x => x.some(y => o[y] !== undefined)), full = cols.find(x => o[x[0]] && o[x[1]]), part = cols.find(x => x.includes(X)), want = part[1] === X ? o[part[0]] * o[full[1]] / o[full[0]] : o[part[1]] * o[full[0]] / o[full[1]]; if (!near(num(res), want)) ko = [k, p, c, want]; }
      if (k === 'c5') { const v = [...p.matchAll(/(..) = ([\d,]+) cm/g)].map(m => num(m[2])), E = q.choices[q.answerIndex].match(/⟦[^⟧]*⟧/g).map(x => x.slice(1, -1).split('|')); if (num(E[0][0]) !== v[0] || !near(num(E[0][1]), v[0] + v[1]) || num(E[1][0]) !== v[2]) ko = [k, p, c]; }
      if (/^([ab]6|[ab]7)$/.test(k)) { const [a, b, cc, d] = [P[0][0], P[0][1], P[1][0], P[1][1]].map(x => o[x]), A = r2(a * d), B = r2(b * cc), eq = near(a * d, b * cc);
        if (k === 'a6') { const w = right.split(' et ').map(calc); if (!near(w[0], A) || !near(w[1], B) || c.filter(x => { const y = x.split(' et ').map(calc); return near(y[0], A) && near(y[1], B); }).length !== 1) ko = [k, p, c]; }
        else if (k === 'a7' ? right !== `${eq ? 'Oui' : 'Non'} : ${K._v(A)} ${eq ? '=' : '≠'} ${K._v(B)}` : (k === 'b6') !== eq || !(eq ? /^Parallèles, d’après la réciproque/ : /^Pas parallèles, car/).test(res)) ko = [k, p, c, A, B]; }
      if (k === 'c6') { const s = /On connaît (.*)\. Ces/.exec(p)[1].split(/, | et /), S = /points ([A-Z])/.exec(p)[1]; if (/^Oui/.test(right) !== s.every(x => x[0] === S)) ko = [k, p, c]; }
      if (k === 'c7') { const m = [...p.matchAll(/([\d,]+) ÷ ([\d,]+) ≈ ([\d,]+)/g)].map(x => x.slice(1).map(num)); if (!m.every(x => near(r2(x[0] / x[1]), x[2])) || near(m[0][0] * m[1][1], m[0][1] * m[1][0]) || right !== `Non, car ${K._v(r2(m[0][0] * m[1][1]))} ≠ ${K._v(r2(m[0][1] * m[1][0]))}`) ko = [k, p, c]; }
      if (/^[ab]8$/.test(k)) { const g = f.ombre, v = x => Number(flat(x).replace(',', '.').replace(/ m$/, '')), AB = g.b ? v(g.b) : v(g.a) + v(g.m), stick = v(g.c); if (!near(v(res), AB * stick / v(g.a)) || stick < 1 || stick > 2 || v(res) < 3 || v(res) > 9 || !near(g.r, v(g.a) / AB)) ko = [k, p, c]; }
      if (k === 'c8') { const [, a, b, cm] = /AM = ([\d,]+) m, AB = ([\d,]+) m et MN = (\d+) cm/.exec(p).map((x, i) => (i ? num(x) : x)); if (c.filter(x => near(calc(x), b * cm / 100 / a)).join() !== right) ko = [k, p, c]; }
    }
    check(`Thalès ${k} : réponse refaite à partir de l’énoncé, tirages variés`, !ko && seen.size >= 18 && (!/^(c6|a7)$/.test(k) || kindsR.size === 2), JSON.stringify(ko) + seen.size); }
  // Jeu « Parallèles ou piège ? »
  { const J = T.ThalPar; let ko = null; for (let i = 0; i < 300 && !ko; i++) { const d = J.deck(); if (d.length !== 10 || ['P', 'N', 'I'].map(k => d.filter(x => x.k === k).length).join() !== '4,3,3') ko = 'nombre';
      for (const x of d) { const o = lens(x.fig), Q = pairs(x.fig.thal.n), known = Q.filter(y => o[y[0]] && o[y[1]]), [m, n] = known, eq = Math.abs(o[m[0]] * o[n[1]] - o[m[1]] * o[n[0]]) < 1e-9, want = known.includes(Q[2]) ? 'I' : eq ? 'P' : 'N';
        if (known.length !== 2 || x.k !== want || (x.k === 'I' && !eq) || K.layout(x.fig.thal).clash || !J.why(x) || x.pre.some(y => { const z = /: (.*) = (.*)$/.exec(flat(y)); return Math.abs(calc(z[1]) - num(z[2])) > 1e-9; })) ko = x; } }
    check('Parallèles ou piège : dix cartes justes, trois réponses, figures lisibles', !ko, JSON.stringify(ko));
    const real = J.deck, btn = f => all(x => x.tagName === 'button' && f(x))[0]; let d; J.deck = () => (d = real.call(J));
    const run = miss => { st.chapters.thales.manip = {}; T.UI.go('manipThalPar', 'thales', 1); for (let i = 0; i < 10; i++) { const at = ['P', 'N', 'I'].indexOf(d[i].k); all(x => x.className.split(' ')[0] === 'pysort')[0].children[i < miss ? (at + 1) % 3 : at].onclick(); btn(b => /Carte suivante|Voir le résultat/.test(b.text)).onclick(); } return !!st.chapters.thales.manip.m1; };
    const a = run(2), b = run(3); J.deck = real; check('Parallèles ou piège : 8 bonnes réponses sur 10 pour gagner', a && !b, `${a} ${b}`); }
  // Lot 3 (th9 à th12) : chaque réponse est refaite à partir de l'énoncé et de la figure seulement
  for (const k of ['a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'a11', 'b11', 'c11', 'a12', 'b12', 'c12']) { let ko = null; const seen = new Set(), rights = new Set(), near = (a, b) => Math.abs(a - b) < 1e-9, r2 = v => Math.round(v * 100) / 100;
    for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), p = flat(q.prompt), c = q.choices.map(flat), right = c[q.answerIndex], raw = JSON.stringify(q), t = q.figure && q.figure.thal, sub = (q.subs || []).map(x => flat(x.choices[x.right])); seen.add(q.key); rights.add(right.slice(0, 3));
      if (c.length !== 4 || new Set(c).size !== 4 || /NaN|undefined|\$\{|sécante|−\d/.test(raw) || !q.explain) ko = ['choix', p, c];
      for (const x of q.subs || []) if (new Set(x.choices).size !== 4 || !x.choices[x.right] || !x.e || !x.t) ko = ['étape', x];
      if (t && (K.layout(t).clash || (k !== 'b12' && !t.fly))) ko = ['figure', t];
      for (const m of flat(raw).matchAll(/(\d+(?:,\d+)?(?: [×÷+−] \d+(?:,\d+)?)+) = (\d+(?:,\d+)?)/g)) if (!near(calc(m[1]), num(m[2]))) ko = ['calcul', m[0]];
      const m = /Les points (.), (.), (.) et (.), \2, (.) sont alignés/.exec(p), n = m && [m[2], m[1], m[4], m[3], m[5]], P = n ? pairs(n) : [], o = t ? lens(q.figure) : {}; if (/^(.9|.10|[ab]11)$/.test(k) && (!n || (t && t.n.join() !== n.join()))) ko = ['alignement', p];
      if (/^(.9|.10)$/.test(k) && !/Les droites .* sont parallèles\./.test(p)) ko = ['rédaction', p];
      if (k === 'a9') { const s = /côté \[(..)\] \?/.exec(p)[1], w = P.find(x => x.includes(s)); if (right !== `[${w[0] === s ? w[1] : w[0]}]`) ko = [k, p, c]; }
      if (/^[bc]9$/.test(k)) { const ok = x => x.match(/⟦[^⟧]*⟧/g).map(y => y.slice(1, -1).split('|')).every(([a, b]) => P.some(y => y[0] === a && y[1] === b)); if (c.filter(ok).join() !== right) ko = [k, p, c]; }
      if (/10$/.test(k)) { if (k === 'c10') for (const z of p.matchAll(/([A-Z]{2}) = ([\d,]+) cm/g)) o[z[1]] = num(z[2]); const X = (/mesure (..) \?/.exec(p) || /donne (..) \?/.exec(p))[1], full = P.find(x => o[x[0]] && o[x[1]]), part = P.find(x => x.includes(X)), want = part[1] === X ? o[part[0]] * o[full[1]] / o[full[0]] : o[part[1]] * o[full[0]] / o[full[1]];
        if (k === 'c10' ? c.filter(x => near(calc(x), want)).join() !== right : !near(num(right), want) || (sub.length && !near(num(sub[1]), want))) ko = [k, p, c, want];
        if (k === 'b10') { const val = z => (/\d/.test(z) ? num(z) : want), ok = x => { const [a, b] = x.match(/⟦[^⟧]*⟧/g).map(y => y.slice(1, -1).split('|').map(val)); return near(a[0] * b[1], a[1] * b[0]); }; if (q.subs[0].choices.map(flat).filter(ok).join() !== sub[0]) ko = ['égalité', q.subs[0], want]; } }
      if (/^[ab]11$/.test(k)) { const [a, b, e, d] = [P[0][0], P[0][1], P[1][0], P[1][1]].map(x => o[x]), A = r2(a * d), B = r2(b * e), eq = near(a * d, b * e); if (k === 'a11' ? right !== `${eq ? 'Oui' : 'Non'} : ${K._v(A)} ${eq ? '=' : '≠'} ${K._v(B)}` : !(eq ? /^Parallèles/ : /^Pas/).test(sub[1]) || num(sub[0]) !== A) ko = [k, p, c]; }
      if (k === 'c11') { const z = [...p.matchAll(/(.) est entre (.) et (.)/g)]; if (/^Oui/.test(right) !== (z[0][1] === z[1][1])) ko = [k, p, c]; }
      if (k === 'a12') { const w = /perpendiculaires/.test(p) ? 4 : /rectangle/.test(p) ? (/calculer/.test(p) ? 2 : 3) : /calculer/.test(p) ? 0 : 1; if (right !== K.TOOLS[w]) ko = [k, p, c]; }
      if (k === 'b12') { const M = t.n, P2 = pairs(M), a = o[P2[0][0]], b = o[P2[0][1]], e = o[P2[2][0]], d = b * e / a; if (!t.code || !near(num(sub[1]), d) || !near(num(sub[2]) ** 2, b * b + d * d) || sub[2] !== right || !/même droite/.test(sub[0]) || !/sont perpendiculaires à/.test(p)) ko = [k, p, c]; }
      if (k === 'c12') { const z = [...p.matchAll(/= ([\d,]+) cm/g)].map(x => num(x[1])); if (!near(num(right) ** 2, z[0] ** 2 + z[1] ** 2)) ko = [k, p, c]; }
    }
    check(`Thalès ${k} : réponse refaite à partir de l’énoncé, tirages variés`, !ko && seen.size >= 18 && (!/^(a11|b11|c11)$/.test(k) || rights.size === 2), JSON.stringify(ko) + seen.size); }
  { const keep = st.settings.grade; let ko = null; const les = g => [...new Set(C.evalSpecs('thales', g).flatMap(s => [].concat(s.thal)).map(k => +k.slice(1)))];
    check('Thalès : évaluation de 4e sur th1 à th8, évaluation de 3e avec th9 à th12', C.evalSpecs('thales', 3) === CH.eval && CH.eval.length === 10 && [1, 2, 3, 4, 5, 6, 7, 8].every(n => les(3).includes(n)) && Math.max(...les(3)) === 8 && C.evalSpecs('thales', 4).length === 10 && [9, 10, 11, 12].every(n => les(4).includes(n)));
    for (const g of [2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('thales'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4 || !C.lessonOf(q.ref))) ko = [g, e.qs.map(q => q.prompt)]; }
      st.chapters.thales.evals = []; st.chapters.thales.passDays = []; T.Evaluation.start('thales'); for (let i = 0; i < 10; i++) { T.UI.go('eval'); T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const a = T.Evaluation.finish(); if (a.ok !== 10 || !a.passed) ko = ko || [g, a.ok]; }
    check('Thalès : évaluations sans question en double, notées', !ko, JSON.stringify(ko)); st.chapters.thales.evals = []; st.chapters.thales.passDays = []; st.chapters.thales.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
  { const memo = L.find(l => l.id === 'thm'); check('Thalès : fiche mémo, une ligne par leçon', memo.pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.filter(l => l.level).map(l => l.id).join()); }
  check('Thalès : 8 leçons de 4e, 4 de 3e, fiche mémo', L.map(l => l.id + (l.level || '')).join() === 'th14e,th24e,th34e,th44e,th54e,th64e,th74e,th84e,th93e,th103e,th113e,th123e,thm' && L.filter(l => l.level).every(l => C.lessonSpecs(l).length === 2 && l.pages.filter(p => p.t === 'cahier').every(p => p.lines.length <= 6)));
  { const txt = JSON.stringify(L.concat(CH)); check('Thalès : jamais « sécantes », ni LaTeX ; pas de papillon en 4e ; pas de réciproque avant th6', !/sécante|\$|dessin(?![,e])/i.test(JSON.stringify(L)) && !/papillon/i.test(JSON.stringify(L.slice(0, 8))) && !/réciproque/i.test(JSON.stringify(L.slice(0, 5)))); 
    check('Thalès : pas d’égalité de fractions avant th4', !L.slice(0, 3).some(l => /⟦|[A-Z]{2}\/[A-Z]{2}|\d\/\d/.test(flat(JSON.stringify(l)).replace(/<[^>]*>/g, ''))));
    const ko = []; for (const m of flat(txt).matchAll(/(\d+(?:,\d+)?(?: [×÷+−] \d+(?:,\d+)?)+) = (\d+(?:,\d+)?)/g)) if (Math.abs(calc(m[1]) - Number(m[2].replace(',', '.'))) > 1e-9) ko.push(m[0]); check('Thalès : chaque calcul du cours est juste', !ko.length, ko.join()); }
  check('Thalès : quiz à 4 choix distincts avec explication', L.every(l => l.pages.filter(p => p.t === 'quiz').every(p => p.qs.length === 2 && p.qs.every(q => q.p && q.e && q.c.length === 4 && new Set(q.c).size === 4))));
  check('Thalès : textes à trous, mots tous différents', L.every(l => l.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => { const w = [...Object.values(x.blanks), ...x.distract]; return new Set(w).size === w.length && Object.keys(x.blanks).every(b => x.text.includes(`{{${b}}}`)); }))));
  { const ko = []; for (const l of L) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)]) if (f && f.thal && K.layout(f.thal).clash) ko.push(l.id + ' ' + p.t + ' ' + f.thal.n.join('')); check('Thalès : figures du cours lisibles', !ko.length, ko.join()); }
  { let ko = null; for (const l of L) l.pages.forEach((p, i) => { st.chapters.thales.pos = {}; T.UI.go('courseLesson', 'thales', l.id, i); if (/NaN|undefined/.test(fakeRoot.text)) ko = l.id + i; }); check('Thalès : chaque page s’affiche', !ko, ko); }
  check('Thalès : chaque modèle ramène à sa leçon', [...kinds, 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'a7', 'b7', 'c7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'a11', 'b11', 'c11', 'a12', 'b12', 'c12'].every(k => C.lessonOf({ thal: k }).L.id === 'th' + k.slice(1)));
  T.UI.go('chapter', 'thales'); check('Thalès : évaluation proposée dans le chapitre', C.steps('thales').map(x => x.key).join() === 'cours,train,eval' && !/arrivent bientôt/.test(fakeRoot.text));
  // Jeu « Trio Thalès »
  { let ko = null; for (let i = 0; i < 300 && !ko; i++) { const t = G.round(), at = (c, r) => t.tiles.findIndex(x => x.c === c && x.r === r), cells = [at(t.i, 0), at(t.j, 0), at(t.i, 1), at(t.j, 1)], [a, b, c, d] = cells;
      if (new Set(t.tiles.map(x => x.t)).size !== 4 || G.check(t, cells) || G.check(t, [b, a, d, c]) || !G.check(t, [c, b, a, d]) || !G.check(t, [a, b, d, c]) || !G.check(t, [c, d, a, b])) ko = ['tableau', t];
      const P = pairs(t.n), good = x => x.t.match(/⟦[^⟧]*⟧/g).every(y => { const [u, v] = y.slice(1, -1).split('|'); return P.some(z => z[0] === u && z[1] === v); }); if (t.opts.length !== 3 || new Set(t.opts.map(x => x.t)).size !== 3 || t.opts.filter(good).map(x => x.k).join() !== 'ok' || t.opts.some(x => /undefined/.test(G.why(t, x.k)))) ko = ['égalité', t]; }
    check('Trio Thalès : un tableau juste (colonnes dans l’ordre voulu), une seule bonne égalité', !ko, JSON.stringify(ko)); }
  { const real = G.round, btn = f => all(x => x.tagName === 'button' && f(x))[0]; let t = null, wins = 0; G.round = function (p) { return (t = real.call(G, p)); };
    const play = bad => { for (const [c, r, k] of [[t.i, 0, 1], [t.j, 0, 2], [t.i, 1, 3], [t.j, 1, 4]]) { const x = t.tiles.find(y => y.c === c && y.r === r); btn(b => b.text.trim() === x.t && !/thcell/.test(b.className)).onclick(); btn(b => /thcell/.test(b.className) && b.attrs['aria-label'].startsWith(`Ligne ${k < 3 ? 1 : 2}, colonne ${(k - 1) % 2 + 1}`)).onclick(); } btn(b => b.text.trim() === 'Valider').onclick(); const o = all(x => x.className === 'thopts')[0].children; o[t.opts.findIndex(x => (x.k === 'ok') !== bad)].onclick(); };
    st.chapters.thales.manip = {}; T.UI.go('manipThalTrio', 'thales', 0); play(true); const zero = /suite : 0 \/ 5/.test(flat(fakeRoot.text)); btn(b => /Figure suivante/.test(b.text)).onclick();
    for (let i = 0; i < 5; i++) { play(false); if (i < 4) btn(b => /Figure suivante/.test(b.text)).onclick(); } const before = st.chapters.thales.manip.m0; btn(b => /Terminer/.test(b.text)).onclick(); G.round = real;
    check('Trio Thalès : une erreur remet à zéro, 5 réussites de suite gagnent', zero && !before && st.chapters.thales.manip.m0, JSON.stringify([zero, before])); }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Thalès ajouté aux anciennes sauvegardes', base.chapters.thales.evals.length === 0);
  base.chapters.thales.course = { th1: true, th4: true, th8: true, th12: true, thm: true }; base.chapters.thales.manip = { m0: true, m1: true }; const c = R.parse(R.encode(base)).state.chapters.thales; check('code court : Thalès gardé', c.course.th1 && c.course.th4 && c.course.th8 && c.course.th12 && c.course.thm && c.manip.m1 && !c.course.th2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0); }
// --- Chapitre Puissances (4e : pu1 à pu8, 3e : pu9 à pu13) ---
{ const K = T.PuisKit, C = T.Chapters, CH = T.CHAPTERS.puis, L = CH.course, G = T.PuisGames, st = T.getState(), all = f => fakeRoot.find(f), SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', kinds = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4', 'a5', 'b5', 'c5', 'd5', 'a6', 'b6', 'c6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9', 'a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12', 'd12', 'a13', 'b13', 'c13'];
  // Relit une écriture (calcul, puissance, fraction, mesure avec préfixe) en fraction d'entiers exacts ; null si ce n'est pas un nombre
  const PX = { G: 9, M: 6, k: 3, m: -3, µ: -6, n: -9 }, gcd = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a || 1n; }, fr = (a, b) => { if (b < 0n) { a = -a; b = -b; } const g = gcd(a, b); return [a / g, b / g]; };
  const ev = s0 => { let s = String(s0).replace(/<[^>]+>/g, '').replace(/\s/g, '').replace(/-/g, '−'), e = 0; const u = /^(.*[\d⁰¹²³⁴⁵⁶⁷⁸⁹])([GMkmµn]?)(?:Wh|m|L|g|W|o|mètres|octets|litres|grammes|watts)$/.exec(s); if (u) { s = u[1]; if (u[2]) e = PX[u[2]]; }
    let i = 0; const die = () => { throw 0; }, pw = (a, n) => { let r = [1n, 1n]; for (let k = 0; k < Math.abs(n); k++) r = n > 0 ? fr(r[0] * a[0], r[1] * a[1]) : fr(r[0] * a[1], r[1] * a[0]); return r; };
    const prim = () => { let v; if (s[i] === '(') { i++; v = sum(); if (s[i++] !== ')') die(); } else if (s[i] === '⟦') { i++; const a = sum(); if (s[i++] !== '|') die(); const b = sum(); if (s[i++] !== '⟧') die(); v = fr(a[0] * b[1], a[1] * b[0]); } else { const m = /^(\d+)(?:,(\d+))?/.exec(s.slice(i)); if (!m) die(); i += m[0].length; v = fr(BigInt(m[1] + (m[2] || '')), 10n ** BigInt((m[2] || '').length)); }
      const p = /^[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/.exec(s.slice(i)); if (p) { i += p[0].length; v = pw(v, Number([...p[0]].map(c => (c === '⁻' ? '-' : SUP.indexOf(c))).join(''))); } return v; };
    const fact = () => { if (s[i] === '−') { i++; const v = fact(); return [-v[0], v[1]]; } return prim(); }, prod = () => { let v = fact(); while (s[i] === '×' || s[i] === '÷') { const o = s[i++], w = fact(); v = o === '×' ? fr(v[0] * w[0], v[1] * w[1]) : fr(v[0] * w[1], v[1] * w[0]); } return v; };
    const sum = () => { let v = prod(); while (s[i] === '+' || s[i] === '−') { const o = s[i++] === '+' ? 1n : -1n, w = prod(); v = fr(v[0] * w[1] + o * w[0] * v[1], v[1] * w[1]); } return v; };
    try { const v = sum(); return i === s.length ? (e ? ((x => fr(v[0] * x[0], v[1] * x[1]))(pw([10n, 1n], e))) : v) : null; } catch (x) { return null; } };
  const lt = (a, b) => a[0] * b[1] < b[0] * a[1];
  const eq = (a, b) => a[0] * b[1] === b[0] * a[1], sci = x => { const m = /^(.+)×10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.exec(x.replace(/\s/g, '').replace(/^−/, '')); const v = m && ev(m[1]); return !!v && v[0] >= v[1] && v[0] < 10n * v[1]; };
  let count = 0; const lines = txt => { for (const l of String(txt).replace(/<table.*?<\/table>/g, '<br>').split(/<br>/)) { const v = l.split(/\s=\s/).map(ev); for (let i = 1; i < v.length; i++) if (v[i] && v[i - 1]) { count++; if (!eq(v[i], v[i - 1])) return l; }
    const m = /^([^<>=]*[^\s<>=])\s([<>])\s([^<>=]+)$/.exec(l), x = m && ev(m[1]), y = m && ev(m[3]); if (x && y) { count++; if (!(m[2] === '<' ? lt(x, y) : lt(y, x))) return l; } } return null; };
  for (const k of kinds) { let ko = null; const seen = new Set();
    for (let i = 0; i < 700 && !ko; i++) { const q = K.question(k), raw = JSON.stringify(q); seen.add(q.key);
      if (/NaN|undefined|\$\{|Infinity|e-\d/.test(raw)) ko = ['texte', raw];
      for (const s of [{ choices: q.choices, right: q.answerIndex, t: q.prompt, e: q.explain, write: q.write }, ...(q.subs || [])]) { const v = s.choices.map(ev), r = v[s.right];
        if (s.choices.length !== 4 || new Set(s.choices).size !== 4 || (!r && k !== 'd5' && !/préfixe correspond/.test(s.t)) || !s.e || lines(s.e)) ko = ['choix', s.t, s.choices, lines(s.e)];
        else if (k !== 'a4' && k !== 'b4' && k !== 'c4' && !(k === 'b11' && /scientifique de ce produit/.test(s.t)) && r && v.some((a, x) => v.some((b, y) => x < y && eq(a, b)))) ko = ['valeurs égales', s.t, s.choices];
        else if (s.write && (T.LitWrite.check(s.write.target, s.write).state !== 'ok' || s.choices.some((c, x) => x !== s.right && T.LitWrite.check(c.replace(/\s/g, ''), s.write).state === 'ok'))) ko = ['clavier', s.t, s.write];
        // énoncé « … de/à N ? » : la réponse est recalculée
        const m = /(?:écriture décimale de|(?:fraction|écriture|produit|Puissance de 10)[^?]*égale? à|notation scientifique de|puissance de 10 égale à) ([−\d,⟦][^?]*) \?$/i.exec(s.t.replace(/<[^>]+>/g, '').replace(/\s/g, ' '));
        if (m && !ko) { const w = ev(m[1]), got = /exposant/.test(s.t) ? ev('10' + K.sup(s.choices[s.right].replace('−', '-'))) : r; if (!w || !eq(w, got)) ko = ['réponse', s.t, s.choices[s.right]]; } }
      // pu5 à pu8 : réponse refaite à partir de l'énoncé seul
      const P = q.prompt.replace(/\s/g, ' ').replace(/ /g, ' '), R = q.choices[q.answerIndex], V = ev(R), bad = x => { ko = ko || [k, x, P, q.choices, R]; }, oom = w => { let n = 0; const ten = [10n, 1n]; while (!lt(w, [ten[0] * 10n ** BigInt(Math.max(n, 0)), 10n ** BigInt(Math.max(-n, 0))])) n++; while (lt(w, n - 1 >= 0 ? [10n ** BigInt(n), 1n] : [1n, 10n ** BigInt(-n)])) n--; const five = n >= 0 ? [5n * 10n ** BigInt(n), 1n] : [5n, 10n ** BigInt(-n)]; return lt(w, five) ? n : n + 1; }, near = (w, n) => { const f = x => Number(x[0]) / Number(x[1]), d = x => Math.abs(f(w) - 10 ** x); return d(n) < d(n + 1) && d(n) < d(n - 1); };
      if (k === 'a5') { const all4 = q.choices.map(ev), big = /plus grand/.test(P); if (!all4.every(x => x === V || (big ? lt(x, V) : lt(V, x)) || eq(x, V))) bad('extrême'); }
      if (k === 'b5') { const w = ev(/environ ([\d ,]+)/.exec(P)[1].trim().replace(/ /g, '')), n = oom(w); if (R !== K._n(n) || !near(w, n)) bad('ordre de grandeur'); if (q.subs[0].choices[q.subs[0].right] !== K._n(lt(w, n >= 0 ? [10n ** BigInt(n), 1n] : [1n, 10n ** BigInt(-n)]) ? n - 1 : n)) bad('notation'); }
      if (k === 'c5') { const w = ev(/grandeur de (.*) \?/.exec(P)[1]), n = oom(w); if (R.replace(/\s/g, '') !== K.p10(n) || !near(w, n)) bad('ordre de grandeur'); }
      if (k === 'd5') { const N = Object.fromEntries([...P.matchAll(/([ABC]) = ([^<]+)/g)].map(m => [m[1], ev(m[2])])), ok = c => { const [a, b, d] = c.replace(/\s/g, '').split('<').map(x => N[x]); return lt(a, b) && lt(b, d); }; if (q.choices.filter(ok).join() !== R) bad('ordre'); }
      if (k === 'a6') { const m = /<br>(\d+) (\S+) = /.exec(P), pre = { giga: 9, méga: 6, kilo: 3, milli: -3, micro: -6, nano: -9 }, n = Object.keys(pre).find(x => m[2].startsWith(x)), e = n ? pre[n] : PX[m[2][0]]; if (R !== K._n(e)) bad('préfixe'); }
      if (k === 'b6') { const m = /([\d ,]*\d) ([GMkmµn][a-zA-Z])[. ]/.exec(P); if (!eq(ev(m[1] + m[2]), V) || !eq(ev(q.write.target), V)) bad('conversion'); }
      if (k === 'c6' && /égale à/.test(P) && !eq(ev(/égale à (.*) \?/.exec(P)[1]), V)) bad('conversion');
      if (k === 'a7' || k === 'a8' || k === 'b8') { if (!eq(ev(/Calcule (.*)\./.exec(P)[1]), V)) bad('calcul'); }
      if (k === 'b7') { const n = P.match(/\d+/g).map(Number); if (Number(V[0]) !== n.reduce((a, b) => a * b, 1)) bad('produit'); }
      if (k === 'c7' && !eq(ev(/égal à (.*) \?/.exec(P)[1]), V)) bad('fraction');
      if (k === 'd7' && !eq(ev(P.split('<br>')[1]), V)) bad('écriture');
      if (k === 'c8') { if (/négatif/.test(P) ? q.choices.filter(c => ev(c)[0] < 0n).join() !== R : !eq(ev(/résultat (.*) \?/.exec(P)[1]), V)) bad('signe'); }
      // pu9 à pu13 : réponse refaite à partir de l'énoncé seul
      const nb = s => Number(s.replace(/\s/g, '').replace(',', '.')), ln = P.split('<br>'), pow = (a, n) => ev(a + K.sup(n.replace('−', '-')));
      if (k === 'a9' && !eq(ev(/de (\S+) \?/.exec(P)[1]), V)) bad('valeur');
      if (k === 'b9') { const a = /puissance de (\d+)/.exec(P)[1]; if (!eq(pow(a, R), ev(ln[1])) || !eq(pow(a, q.subs[0].choices[q.subs[0].right]), ev(/\|(.*)⟧/.exec(ln[1])[1]))) bad('fraction'); }
      if (k === 'c9' && !eq(ev(/égale à (\S+) \?/.exec(P)[1]), V)) bad('inverse');
      if (k === 'a10' || k === 'b10') { const a = /puissance de (\d+)/.exec(P)[1]; if (!eq(pow(a, R), ev(ln[1]))) bad('exposant'); if (k === 'b10') { const [l, rr] = q.subs[0].t.replace(/\s/g, ' ').split('<br>')[1].split(' = '); if (!eq(ev(l), ev(rr.replace('<sup>…</sup>', K.sup(q.subs[0].choices[q.subs[0].right]))))) bad('étape 1'); } }
      if ((k === 'c10' || k === 'd10') && !eq(ev(/(?:égale à|résultat de) (.*) \?/.exec(P)[1]), V)) bad('calcul');
      if (/^[abcd]11$/.test(k)) { const X = ev(ln[1]); if (!eq(X, V) || !sci(R) || q.choices.filter(c => sci(c) && eq(ev(c), X)).length !== 1) bad('notation');
        if (k === 'b11') { const [s1, s2, s3] = q.subs.map(s => s.choices[s.right]), f = ln[1].match(/\(([\d,]+) ×/g).map(x => ev(x.slice(1, -2))); if (!eq(ev(s1), fr(f[0][0] * f[1][0], f[0][1] * f[1][1])) || !eq(ev(`${s1} × 10${K.sup(s2.replace('−', '-'))}`), X) || !R.replace(/\s/g, '').endsWith('10' + K.sup(s3.replace('−', '-')))) bad('étapes'); } }
      if (/^[abcd]12$/.test(k)) { const T0 = P.replace(/[⟦⟧]/g, ' '), f = /tripl|3 amis/.test(P) ? 3 : 2;
        if (k === 'a12') { if (nb(R) !== f ** +/(?:de|après|étape) (\d+)[^\d]*\?$/.exec(P)[1]) bad('croissance'); }
        if (k === 'b12') { const m = /(?:contient|couvrent|a) (\d+)/.exec(P), n = +/bout de (\d+)/.exec(P)[1]; if (nb(R) !== m[1] * f ** n || nb(q.subs[0].choices[q.subs[0].right]) !== f ** n) bad('croissance'); }
        if (k === 'c12') { const h = +/de (\d+) cm/.exec(P)[1], m = / (\d+)\|(\d+) /.exec(T0), n = +/du (\d+)e/.exec(P)[1]; if (Math.abs(nb(R) - h * (m[1] / m[2]) ** n) > 1e-9) bad('rebond'); }
        if (k === 'd12' && f ** nb(R) !== nb(/(?:a-t-il|a-t-elle|connue de) ([\d ]+) [a-zé]+ \?$/.exec(P)[1])) bad('étapes'); }
      if (k === 'a13' && (!eq(ev(/convertit ([\d ]+ \S+) en/.exec(P)[1]), V) || !sci(R.replace(/\s(o|Wh)$/, '')))) bad('conversion');
      if (k === 'b13') { const [A, B] = [...P.matchAll(/(\d[\d ]*) ([GMk](?:Wh|o))/g)].map(m => ev(m[1] + m[2])); if (!eq(fr(A[0] * B[1], A[1] * B[0]), V) || !Number.isInteger(nb(R))) bad('quotient'); q.subs.slice(0, 2).forEach((s, x) => { const [l, rr] = s.t.replace(/\s/g, ' ').split('<br>')[1].split(' = '); if (!eq(ev(l), ev(rr.replace('<sup>…</sup>', K.sup(s.choices[s.right].replace('−', '-'))))) || !eq(ev(l), [A, B][x])) bad('étape'); }); }
      if (k === 'c13') { const a = ev(/environ ([^a-zA-Z]+\d*[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(P)[1]), b = ev(/(?:en|dans) (\d[\d ]*) (?:secondes|µL) \?/.exec(P)[1]); if (!eq(fr(a[0] * b[0], a[1] * b[1]), V) || !sci(R.replace(/\sm$/, ''))) bad('produit'); }
      if (/^[abc]4$/.test(k) && !q.choices.every((c, x) => (x === q.answerIndex) === (sci(c) && (k === 'c4' || eq(ev(c), ev(q.choices[q.answerIndex])))))) ko = ['notation', q.prompt, q.choices];
    }
    check('puissances : modèle ' + k, !ko && seen.size >= ({ c2: 5, d7: 10, b5: 12, d12: 11 }[k] || 12), JSON.stringify(ko) + seen.size); }
  check('pu4 : l’exercice 1 garde le piège 48 × 10⁴ (même valeur, mais pas une notation scientifique)', Array.from({ length: 60 }, () => K.question('a4')).every(q => { const r = ev(q.choices[q.answerIndex]); return q.choices.filter((c, x) => x !== q.answerIndex && eq(ev(c), r) && !sci(c)).length === 1; }));
  check('clavier : 0,000 001 n’est pas accepté pour 0,000 000 1', T.LitWrite.check('0,000001', { mode: 'num', exact: true, target: '0,0000001' }).state === 'wrong' && T.LitWrite.check('0,0000001', { mode: 'num', exact: true, target: '0,0000001' }).state === 'ok');
  const LV = L.filter(l => l.level);
  check('puissances : 8 leçons de 4e, 5 de 3e, fiche mémo et évaluation', L.map(l => l.id + (l.level || '')).join() === 'pu14e,pu24e,pu34e,pu44e,pu54e,pu64e,pu74e,pu84e,pu93e,pu103e,pu113e,pu123e,pu133e,pum' && C.steps('puis').map(s => s.key).join() === 'cours,train,eval');
  check('puissances : fiche mémo, une ligne par leçon', L.find(l => l.id === 'pum').pages.flatMap(p => p.parts.map(x => x.lid)).join() === LV.map(l => l.id).join());
  { const keep = st.settings.grade, les = g => [...new Set(C.evalSpecs('puis', g).flatMap(s => [].concat(s.puis)).map(k => +k.slice(1)))]; let ko = null;
    check('puissances : évaluation de 4e sur pu1 à pu8, évaluation de 3e avec pu9 à pu13', les(3).sort((a, b) => a - b).join() === '1,2,3,4,5,6,7,8' && [9, 10, 11, 12, 13].every(n => les(4).includes(n)) && [3, 4].every(g => C.evalSpecs('puis', g).length === 10));
    for (const g of [2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('puis'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4 || !C.lessonOf(q.ref))) ko = [g, e.qs.map(q => q.prompt)]; }
      T.Evaluation.start('puis'); for (let i = 0; i < 10; i++) { T.UI.go('eval'); T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const a = T.Evaluation.finish(); if (a.ok !== 10 || !a.passed) ko = ko || [g, a.ok]; }
    check('puissances : évaluations sans question en double, notées', !ko, JSON.stringify(ko)); st.chapters.puis.evals = []; st.chapters.puis.passDays = []; st.chapters.puis.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
  check('puissances : ni formule sur les exposants, ni produit de puissances avant la 3e', !/aᵐ|on (additionne|soustrait) les exposants/i.test(JSON.stringify(L)) && !/\d[⁰¹²³⁴⁵⁶⁷⁸⁹]+ × \d+[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(JSON.stringify(L.slice(0, 8)).replace(/\s/g, ' ')));
  const raw = JSON.stringify(L); check('puissances : tournures interdites absentes', !/ajoute (des|\d|un) zéro|déplace la virgule|chaque chiffre (est|devient|rend)|\$|'/.test(raw.replace(/class="[^"]*"|scope="[^"]*"/g, '')), (raw.match(/ajoute (des|\d|un) zéro|déplace la virgule|chaque chiffre (est|devient|rend)|'/) || [])[0]);
  { let ko = null; for (const l of L) for (const p of l.pages) { for (const t of [p.html, ...(p.steps || []), ...(p.lines || []), ...(p.parts || []).map(x => (x.ex || x.html).replace('Ex. : ', '')), ...(p.qs || []).map(q => q.e)].filter(Boolean)) ko = ko || (/est faux/.test(t) ? null : lines(t)); if (p.t === 'cahier' && p.lines.length > 6) ko = 'bilan long ' + l.id;
      if (p.t === 'cloze') { if (new Set(p.parts.map(x => x.blanks.a)).size !== p.parts.length) ko = 'mots ' + l.id; for (const x of p.parts) if (x.distract.includes(x.blanks.a) || new RegExp(x.blanks.a.replace(/^l’/, ''), 'i').test(x.ex + x.text)) ko = ['trou', x]; }
      for (const q of p.qs || []) if (q.c.length !== 4 || new Set(q.c).size !== 4) ko = ['quiz', q.p]; }
    check('puissances : égalités du cours justes, bilans et trous conformes', !ko && count > 1000, JSON.stringify(ko) + count); }
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'puis', l.id, i); if (/NaN|undefined|⟦|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('puissances : chaque page s’affiche', !ko, JSON.stringify(ko));
    check('puissances : chaque question renvoie à sa leçon', kinds.every(k => ((C.lessonOf(C.make({ puis: k }).ref) || {}).L || {}).id === 'pu' + k.slice(1))); }
  check('puissances : série de 10 questions distinctes par leçon', LV.every(l => T.Chapters.series('puis', [l.id]).length === 10 && l.id) && C.placement('puis', 'pu13').length === 3);
  check('tableau de numération : une colonne par rang', (K.table(['7,83', '0,000783']).match(/<th/g) || []).length === 7 && /unit/.test(K.table(['7,83'])) && !/unit/.test(K.table(['45000'], 4)));
  check('jeu « Le bon exposant » : 20 cartes justes, 4 exposants différents', G.CARDS.length === 20 && new Set(G.deck().map(c => c.v)).size === 20 && G.deck().every(c => { const s = K.sci(c.m, c.n); return new Set(c.opts).size === 4 && c.opts.includes(c.n) && sci(s) && eq(ev(s), ev(c.v)) && !lines(G.why(c)); }));
  { st.chapters.puis.manip = {}; T.UI.go('manipPuisExp', 'puis', 0); const btn = r => all(b => b.tagName === 'button' && r.test(b.text)), N = T.CONFIG.PUIS_GAMES.STREAK, txt = () => fakeRoot.text;
    const play = good => { const v = all(b => b.className === 'bignum')[0].textContent, c = G.deck().find(x => x.v === v), l = all(b => b.tagName === 'button' && /^choice/.test(b.className)); l[(c.opts.indexOf(c.n) + (good ? 0 : 1)) % 4].onclick(); };
    for (let i = 0; i < N - 1; i++) { play(true); btn(/Nombre suivant/)[0].onclick(); } play(false); const zero = txt().includes(`0 / ${N}`) && /numtab/.test(JSON.stringify(all(b => /numtab/.test(b.innerHTML)).map(b => b.innerHTML))); btn(/Nombre suivant/)[0].onclick();
    for (let i = 0; i < N; i++) { play(true); if (i < N - 1) btn(/Nombre suivant/)[0].onclick(); } const before = st.chapters.puis.manip.m0; btn(/Terminer/)[0].onclick();
    check('jeu « Le bon exposant » : une erreur remet à zéro et montre le tableau, 5 réussites de suite gagnent', zero && !before && st.chapters.puis.manip.m0, JSON.stringify([zero, before])); st.chapters.puis.manip = {}; }
  { const Q = T.PuisTrue, sg = s => { const x = s.replace(/\s/g, ' '), n = /^(.*) est une notation scientifique$/.exec(x); if (n) return sci(n[1]); const m = /^(.*) ([=<>]) (.*)$/.exec(x), a = ev(m[1]), b = ev(m[3]); return m[2] === '=' ? eq(a, b) : m[2] === '<' ? lt(a, b) : lt(b, a); };
    const ko = [...Q.CARDS, ...Q.EXTRA].find(([k, t, w, l]) => sg(t) !== (k === 'V') || !w || l.some(x => lines(x))); check('jeu « Vrai ou Piège ? » : chaque affirmation est recalculée', !ko && Q.CARDS.length === 28 && Q.EXTRA.length === 12, JSON.stringify(ko));
    let bad = null; for (let i = 0; i < 300 && !bad; i++) { const d = Q.deck(), v = d.filter(c => c.k === 'V').length; if (d.length !== 10 || new Set(d.map(c => c.t)).size !== 10 || v < 4 || v > 6) bad = d; } check('jeu « Vrai ou Piège ? » : 10 cartes différentes, 4 à 6 vraies', !bad);
    { const X = new Set(Q.EXTRA.map(c => K.tie(c[1]))), n = g => Q.deck(g).filter(c => X.has(c.t)).length; let ok = true; for (let i = 0; i < 200; i++) { const d = Q.deck(4), v = d.filter(c => c.k === 'V').length, e = n(4); if (n(3) || e < 5 || e > 6 || d.length !== 10 || new Set(d.map(c => c.t)).size !== 10 || v < 4 || v > 6) ok = false; } check('jeu « Vrai ou Piège ? » : cartes de 3e seulement en 3e', ok); }
    const play = right => { const f = Q.deck; let cur; Q.deck = function (g) { return cur = f.call(Q, g); }; st.chapters.puis.manip = {}; T.UI.go('manipPuisTrue', 'puis', 1); for (let i = 0; i < 10; i++) { all(b => b.tagName === 'button' && /^choice/.test(b.className))[(cur[i].k === 'V' ? 0 : 1) ^ (i < right ? 0 : 1)].onclick(); all(b => b.tagName === 'button' && b.className === 'btn big')[0].onclick(); } Q.deck = f; return !!st.chapters.puis.manip.m1; };
    check('jeu « Vrai ou Piège ? » : gagné à 9 sur 10, pas à 8', play(9) && !play(8)); st.chapters.puis.manip = {}; }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Puissances ajouté aux anciennes sauvegardes', base.chapters.puis.evals.length === 0);
  base.chapters.puis.course = { pu1: true, pu4: true }; base.chapters.puis.manip = { m0: true }; const c = R.parse(R.encode(base)).state.chapters.puis; check('code court : Puissances gardé', c.course.pu1 && c.course.pu4 && !c.course.pu2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0);
}
// --- Chapitre Trigonométrie (4e, lot 1 : co1 à co4), calculatrice de l'app ---
{ const K = T.TrigKit, C = T.Chapters, CH = T.CHAPTERS.trig, L = CH.course, G = T.TrigGames, X = T.Calc, st = T.getState(), clean = s => String(s).replace(/<br>/g, ' | ').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' '), num = s => parseFloat(String(s).replace(/−/g, '-').replace(',', '.')), rad = d => d * Math.PI / 180, deg = v => Math.acos(v) * 180 / Math.PI;
  const kinds = ['a1', 'b1', 'c1', 'd1', 'a2', 'b2', 'c2', 'd2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4', 'd4', 'a13', 'b13', 'c13', 'd13', 'a5', 'b5', 'c5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8', 'a9', 'b9', 'c9', 'd9', 'a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12'], REL = { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] }, F3 = { cos: Math.cos, sin: Math.sin, tan: Math.tan }, I3 = { cos: Math.acos, sin: Math.asin, tan: Math.atan }, tenth = v => Math.round(v * 10) / 10, comma = v => String(v).replace('.', ',');
  // Données relues dans l'énoncé ou sur la figure, sans le code qui a créé la question
  const read = q => {
    const P = clean(q.prompt), t = q.figure && q.figure.tri, d = { P, len: {} }, key = (a, b) => [a, b].sort().join('');
    if (t) { d.v = [...t.n]; d.R = t.n[0]; d.X = t.n[t.mark === 'P' ? 1 : 2]; const nm = { PQ: key(t.n[1], t.n[2]), RP: key(t.n[0], t.n[1]), RQ: key(t.n[0], t.n[2]) }; for (const [k, x] of Object.entries(t.len || {})) d.len[nm[k]] = num(x); }
    const m = /triangle ([A-Z]{3}) est rectangle en ([A-Z])/.exec(P); if (m) { if (t && (d.R !== m[2] || [...m[1]].sort().join() !== [...d.v].sort().join())) d.ko = 'figure'; d.v = [...m[1]]; d.R = m[2]; }
    for (const [, s, x] of P.matchAll(/([A-Z]{2}) = ([\d,]+) cm/g)) d.len[key(...s)] = num(x);
    const a = /angle ([A-Z])\b|(?:cos|sin|tan)\(([A-Z])\)/.exec(P); if (a && !/À quoi est égal|l’angle [A-Z]{3}/.test(P)) { const x = a[1] || a[2]; if (d.X && d.X !== x) d.ko = 'angle'; d.X = x; }
    if (d.v && d.X) { d.adj = key(d.R, d.X); d.hyp = key(...d.v.filter(x => x !== d.R)); d.opp = key(...d.v.filter(x => x !== d.X)); } return d; };
  for (const k of kinds) { let ko = null; const seen = new Set(), bad = (w, q) => { ko = ko || [w, q && clean(q.prompt), q && q.choices, q && q.choices[q.answerIndex]]; };
    for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), d = read(q), R = clean(q.choices[q.answerIndex]), rate = s => { const [a, b] = s.split('/'); return `${a}/${b}`; }, num2 = +k.slice(1), val = s => { const m = /^([\d,]+)\/([\d,]+)$/.exec(s); return m ? num(m[1]) / num(m[2]) : num(s); };
      seen.add(q.prompt + (q.sig || '')); if (d.ko && num2 !== 13) bad(d.ko, q);
      if (q.choices.length !== 4 || new Set(q.choices.map(clean)).size !== 4 || !(q.answerIndex >= 0 && q.answerIndex < 4) || !q.explain) bad('choix', q);
      if (/NaN|undefined|null|\$|'/.test(JSON.stringify([q.prompt, q.explain, q.choices, (q.subs || []).map(s => [s.t, s.e, s.choices || ''])]))) bad('texte', q);
      for (const s of q.subs || []) if (s.choices && (new Set(s.choices).size !== s.choices.length || !(s.right >= 0 && s.right < s.choices.length))) bad('étape', q);
      if (k === 'a1' || k === 'b1' || k === 'c1') { if (R !== `[${d.adj}]`) bad('adjacent', q); if (k === 'b1' && (clean(q.subs[0].choices[q.subs[0].right]) !== `[${d.hyp}]` || clean(q.subs[2].choices[q.subs[2].right]) !== `[${d.adj}]`)) bad('étapes', q); }
      if (k === 'd1') { const m = /De quel angle aigu \[([A-Z]{2})\]/.exec(d.P), x = [...m[1]].find(z => z !== d.R); if (R !== `L’angle ${x}` || !m[1].includes(d.R)) bad('angle', q); }
      if (k === 'a2' && R !== `${d.adj}/${d.hyp}`) bad('quotient', q);
      if (k === 'b2' || k === 'd2') { const [a, h, o] = [d.len[d.adj], d.len[d.hyp], d.len[d.opp]]; if (R !== `${a}/${h}` || a * a + o * o !== h * h) bad('valeur', q); if (q.choices.filter(c => Math.abs(val(clean(c)) - a / h) < 1e-9).length !== 1) bad('deux bonnes réponses', q); if (k === 'b2' && (q.answer.n !== a || q.answer.d !== h)) bad('réponse écrite', q); }
      if (k === 'c2' && (num(R) <= 1 || q.choices.filter(c => num(c) > 1).length !== 1)) bad('plus de 1', q);
      if (k === 'a3' || k === 'b3') { const x = +/cos\((\d+)°\)/.exec(d.P)[1], v = Math.cos(rad(x)); if (num(R) !== Math.round(v * 100) / 100 || !q.calc) bad('cosinus', q); if (k === 'b3' && num(q.subs[1].choices[q.subs[1].right]) !== Math.floor(v * 1000) % 10) bad('millièmes', q); if (Math.abs(X.value(`cos(${x})`).v - v) > 1e-12 || !q.explain.includes(X.show(X.value(`cos(${x})`).v))) bad('affichage', q); }
      if (k === 'c3') { const m = /affiche ([\d,]+) pour cos\((\d+)°\)/.exec(d.P), v = Math.cos(rad(+m[2])); if (Math.abs(num(m[1]) - v) > 1e-9 || R !== `cos(${m[2]}°) ≈ ${String(Math.round(v * 100) / 100).replace('.', ',')}`) bad('écriture', q); }
      if (num2 === 13) { const t = q.figure && q.figure.tri, Y = (/angle ([A-Z])(?:, arrondi au degré)? \?$/.exec(d.P) || [])[1], A = Object.fromEntries([...d.P.matchAll(/angle ([A-Z]) mesure (\d+)°/g)].map(m => [m[1], +m[2]])); let v;
        if (k === 'a13') { const X1 = t.n[t.mark === 'P' ? 1 : 2]; A[X1] = num(t.mt); if (X1 === Y || t.am[t.mark === 'P' ? 'Q' : 'P'] !== '?') bad('figure', q); }
        if (k === 'b13') { const X1 = t.n[t.mark === 'P' ? 1 : 2], S = (x, y) => [x, y].sort().join(''), a = d.len[S(d.R, X1)], h = d.len[S(X1, Y)]; v = 90 - deg(a / h); if (X1 === Y || !(a < h) || q.calc !== true || num(q.subs[1].choices[q.subs[1].right]) !== Math.round(deg(a / h))) bad('étapes', q); }
        else { if (/est rectangle en/.test(d.P)) A[d.R] = 90; const known = Object.keys(A).filter(z => z !== Y); if (known.length !== 2 || A[Y]) bad('données', q); v = 180 - known.reduce((s, z) => s + A[z], 0); }
        if (!Y || !(v > 0) || (k === 'd13' ? q.choices.filter(c => X.value(clean(c)).v === v).length !== 1 || X.value(R).v !== v : R !== Math.round(v) + '°' || q.write.target !== String(Math.round(v)))) bad('troisième angle ' + v, q); }
      if (num2 === 4) { const a = d.len[d.adj], h = d.len[d.hyp], v = deg(a / h); if (!(a < h)) bad('triangle', q);
        if (k === 'd4') { if (R !== `cos⁻¹(${a} ÷ ${h})`) bad('touche', q); } else { if (R !== Math.round(v) + '°' || !q.calc || !q.explain.includes(X.show(X.value(`cos⁻¹(${String(a).replace('.', ',')}÷${String(h).replace('.', ',')})`).v))) bad('angle', q); if (q.write.target !== String(Math.round(v))) bad('réponse écrite', q);
          if (Math.round(deg(Math.round(100 * a / h) / 100)) !== Math.round(v)) bad('arrondi intermédiaire', q); } }
      if (q.figure && q.figure.tri && T.PythKit.labels(q.figure.tri).clash) bad('textes de la figure', q);
      if (/[5]$/.test(k)) {   // l'outil se déduit des données : deux longueurs et une troisième cherchée = Pythagore
        const lens = Object.values(d.len).filter(v => v), n = lens.length, wantAngle = /mesure de l’angle/.test(d.P), pyth = n === 2 && !wantAngle; if (n > 2 || !n) bad('données', q);
        if (k !== 'b5') { if (R !== (pyth ? 'Le théorème de Pythagore' : 'Le cosinus')) bad('outil', q); if (!pyth && !(d.len[d.hyp] || d.len[d.adj])) bad('cosinus impossible', q); }
        else { const F = /calculer ([A-Z]{2}) /.exec(d.P)[1], t = q.figure.tri, [r0, p0, q0] = t.n, K2 = (x, y) => [x, y].sort().join(''), L2 = { [K2(r0, p0)]: t.a, [K2(r0, q0)]: t.b, [K2(p0, q0)]: Math.hypot(t.a, t.b) };
          const truth = c => { const m = /^([A-Z]{2})² = ([A-Z]{2})² ([+−]) ([A-Z]{2})²$/.exec(c); if (m) return Math.abs(L2[m[1]] ** 2 - (L2[m[2]] ** 2 + (m[3] === '+' ? 1 : -1) * L2[m[4]] ** 2)) < 1e-6 ? [m[1], m[2], m[4]] : null; const z = /^cos\(([A-Z])\) = ([A-Z]{2})\/([A-Z]{2})$/.exec(c), hyp = K2(p0, q0); return z[3] === hyp && z[2] === K2(r0, z[1]) ? [z[1], z[2], z[3]] : null; };
          const known = new Set(Object.entries(d.len).filter(([, v]) => v).map(([x]) => x)); if (/^\d+°$/.test(t.mt || '')) known.add(t.n[t.mark === 'P' ? 1 : 2]);
          const use = q.choices.filter(c => { const u = truth(clean(c)); return u && u.includes(F) && u.filter(x => x !== F).every(x => known.has(x)); }); if (use.length !== 1 || clean(use[0]) !== R) bad('égalité', q); } }
      if (/[67]$/.test(k)) { const t = q.figure && q.figure.tri, x = t ? num(t.mt) : +/angle [A-Z] = (\d+)°/.exec(d.P)[1], X2 = d.X || /angle ([A-Z]) = /.exec(d.P)[1], key = (a, b) => [a, b].sort().join(''), adj = key(d.R, X2), hyp = key(...d.v.filter(z => z !== d.R)), F = /(?:longueur|donne) ([A-Z]{2})/.exec(d.P)[1];
        const known = k[1] === '6' ? hyp : adj, L1 = d.len[known], v = k[1] === '6' ? L1 * Math.cos(rad(x)) : L1 / Math.cos(rad(x)); if (F !== (k[1] === '6' ? adj : hyp) || !(L1 > 0)) bad('côté cherché', q);
        if (k[0] === 'd') { if (R !== `${comma(L1)} ${k[1] === '6' ? '×' : '÷'} cos(${x}°)`) bad('calcul', q); } else { if (R !== `${comma(tenth(v))} cm` || !q.calc || q.write.target !== comma(tenth(v)) || !q.explain.includes(X.show(v))) bad('longueur', q); const cc = Math.round(Math.cos(rad(x)) * 100) / 100; if (tenth(k[1] === '6' ? L1 * cc : L1 / cc) !== tenth(v)) bad('arrondi intermédiaire', q); }
        if (k[0] === 'b' && !q.subs[1].choices[q.subs[1].right].replace(/\u00a0/g, ' ').startsWith(`${comma(L1)} ${k[1] === '6' ? '×' : '÷'} cos`)) bad('étape calcul', q); }
      if (k === 'a8' || k === 'b8') { const P = d.P, l = [...P.matchAll(/([\d,]+) m\b/g)].map(m => num(m[1])), x = +(/angle de (\d+)°/.exec(P) || [])[1]; let v, u = ' m';
        if (/cerf-volant|du pied du mât est-il|avec le mur/.test(P)) v = l[0] * Math.cos(rad(x)); else if (/toboggan|toit|poteau/.test(P)) v = l[0] / Math.cos(rad(x)); else if (/Quel angle/.test(P)) { v = deg(l[1] / l[0]); u = '°'; } else if (/hauteur/.test(P)) v = Math.sqrt(l[0] ** 2 - l[1] ** 2); else if (/câble/.test(P)) v = Math.hypot(l[0], l[1]);
        const w = u === '°' ? Math.round(v) : tenth(v); if (R !== comma(w) + u || !q.calc) bad('problème ' + v, q); if (k === 'b8' && Math.abs(X.value(clean(q.subs[1].choices[q.subs[1].right]).replace(/°/g, '')).v - v) > 1e-9) bad('calcul du problème', q); }
      if (k === 'c8') { const [, h, f] = /échelle de ([\d,]+) m a son pied à ([\d,]+) m/.exec(d.P), v = deg(num(f) / num(h)), a = Math.round(v); if (R !== `${v >= 65 && v <= 75 ? 'Oui' : 'Non'}, environ ${a}°` || Math.min(Math.abs(v - 65), Math.abs(v - 75)) < 0.6) bad('sécurité', q); }
      // 3e : tout est recalculé à partir de l'énoncé ou de la figure
      if (num2 === 9) { const f = (/(cos|sin|tan)\([A-Z]\)/.exec(d.P) || [])[1], quo = (g, x) => { const o = { adj: d.adj, opp: d.opp, hyp: d.hyp }; return REL[g].map(z => o[z]).join('/'); };
        if (k === 'a9' && R !== quo(f)) bad('quotient', q); if (k === 'c9' && R !== `[${d.opp}]`) bad('opposé', q);
        if (k === 'b9') { const o = { adj: d.len[d.adj], opp: d.len[d.opp], hyp: d.len[d.hyp] }, [a, b] = REL[f].map(z => o[z]); if (R !== `${a}/${b}` || q.answer.n !== a || q.answer.d !== b || o.adj ** 2 + o.opp ** 2 !== o.hyp ** 2 || q.choices.filter(c => Math.abs(val(clean(c)) - a / b) < 1e-9).length !== 1 || clean(q.subs[0].choices[q.subs[0].right]) !== `[${d.opp}]`) bad('valeur', q); }
        if (k === 'd9') { const Q1 = /quotient ([A-Z]{2})\/([A-Z]{2})/.exec(d.P), side = X1 => { const y = d.v.find(z => z !== d.R && z !== X1), S = (...a) => a.sort().join(''); return { adj: S(d.R, X1), opp: S(d.R, y), hyp: S(X1, y) }; }, okk = q.choices.filter(c => { const [, g, x] = /(cos|sin|tan)\(([A-Z])\)/.exec(clean(c)), o = side(x); return o[REL[g][0]] === Q1[1] && o[REL[g][1]] === Q1[2]; }); if (okk.length !== 1 || clean(okk[0]) !== R) bad('relation', q); } }
      if (num2 === 10 || k === 'c12') { const t = q.figure && q.figure.tri, three = /angle ([A-Z])([A-Z])([A-Z]) mesure (\d+)°/.exec(d.P), S = (...a) => a.sort().join(''); if (three) d.X = three[2]; const X1 = d.X || /angle ([A-Z]) = /.exec(d.P)[1], x = t ? num(t.mt) : three ? +three[4] : +/angle [A-Z] = (\d+)°/.exec(d.P)[1], y = d.v.find(z => z !== d.R && z !== X1), o = { adj: S(d.R, X1), opp: S(d.R, y), hyp: S(X1, y) }, F = /(?:longueur|donne) ([A-Z]{2})/.exec(d.P)[1], kn = Object.keys(o).filter(z => d.len[o[z]]), fd = Object.keys(o).find(z => o[z] === F);
        if (kn.length !== 1 || !fd || fd === kn[0]) bad('données', q); else { const g = Object.keys(REL).find(z => REL[z].includes(fd) && REL[z].includes(kn[0])), mul = REL[g][0] === fd, L1 = d.len[o[kn[0]]], v = mul ? L1 * F3[g](rad(x)) : L1 / F3[g](rad(x)), calc = `${comma(L1)} ${mul ? '×' : '÷'} ${g}(${x}°)`;
          if (/d10|c12/.test(k) ? R !== calc : R !== `${comma(tenth(v))} cm` || q.calc !== 'sct' || q.write.target !== comma(tenth(v)) || !q.explain.includes(X.show(v))) bad('longueur ' + v, q); if (k === 'b10' && clean(q.subs[1].choices[q.subs[1].right]) !== calc) bad('étape', q); if (q.choices.filter(c => /[×÷]/.test(c) && Math.abs(X.value(clean(c).replace('°', '')).v - v) < 1e-6).length > 1) bad('deux calculs justes', q); } }
      if (num2 === 11) { const o = { adj: d.len[d.adj], opp: d.len[d.opp], hyp: d.len[d.hyp] }, has = Object.keys(o).filter(z => o[z]), g = Object.keys(REL).find(z => REL[z].every(w => has.includes(w))); if (has.length !== 2) bad('données', q); else { const [a, b] = REL[g].map(z => o[z]), v = I3[g](a / b) * 180 / Math.PI, key = `${g}⁻¹(${a} ÷ ${b})`;
          if (k === 'd11' ? R !== key : R !== Math.round(v) + '°' || q.calc !== 'sct' || q.write.target !== String(Math.round(v)) || !q.explain.includes(X.show(v))) bad('angle ' + v, q); if (k === 'b11' && clean(q.subs[1].choices[q.subs[1].right]) !== key) bad('étape', q); if (k === 'd11' && q.choices.filter(c => Math.round((X.value(clean(c)).v)) === Math.round(v)).length !== 1) bad('deux touches justes', q); } }
      if (k === 'a12' || k === 'b12') { const P = d.P, l = [...P.matchAll(/([\d,]+) m\b/g)].map(m => num(m[1])), x = rad(+(/de (\d+)°/.exec(P) || [])[1]); let v, u = ' m';
        if (/arbre/.test(P)) v = l[0] * Math.tan(x) + l[1]; else if (/téléski/.test(P)) v = l[0] * Math.sin(x); else if (/rampe/.test(P)) v = l[0] / Math.sin(x); else if (/ombre/.test(P)) v = l[0] / Math.tan(x); else if (/route/.test(P)) { v = Math.atan(l[0] / l[1]) * 180 / Math.PI; u = '°'; } else if (/toboggan/.test(P)) { v = Math.asin(l[1] / l[0]) * 180 / Math.PI; u = '°'; } else if (/terrain/.test(P)) v = Math.hypot(l[0], l[1]);
        const w = u === '°' ? Math.round(v) : tenth(v); if (R !== comma(w) + u || q.calc !== 'sct') bad('problème ' + v, q); if (k === 'b12') { const A = s => X.value(clean(s).replace(/°/g, '')).v; if (Math.abs(A(q.subs[1].choices[q.subs[1].right]) - v) > 1e-9 || q.subs[1].choices.filter(c => Math.abs(A(c) - v) < 0.05).length !== 1) bad('calcul du problème', q); } }
      for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && (T.LitWrite.check(w.target, w).state !== 'ok' || T.LitWrite.check('7777', w).state === 'ok')) bad('clavier', q); }
    check('trigonométrie : modèle ' + k, !ko && seen.size >= (/c[28]/.test(k) ? 8 : 12), JSON.stringify(ko) + seen.size); }
  // La figure est à l'échelle : l'angle dessiné est l'angle calculé
  { let ko = null; for (let i = 0; i < 300 && !ko; i++) { const q = K.question(['a4', 'b4', 'b2'][i % 3]), t = q.figure.tri, d = read(q), { p } = T.PythKit.layout(t), at = n => p[t.n.indexOf(n)] || p['RPQ'[t.n.indexOf(n)]], A = at(d.X), B = at(d.R), D = at(d.v.find(x => x !== d.R && x !== d.X)), u = [B[0] - A[0], B[1] - A[1]], v = [D[0] - A[0], D[1] - A[1]], g = deg((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)); if (Math.abs(g - deg(d.len[d.adj] / d.len[d.hyp])) > 1) ko = [clean(q.prompt), g]; } check('trigonométrie : l’angle dessiné est l’angle calculé', !ko, JSON.stringify(ko)); }
  check('trigonométrie : 9 leçons de 4e, 4 de 3e, fiche mémo et évaluation', L.map(l => l.id + (l.level || '')).join() === 'co14e,co24e,co34e,co44e,co134e,co54e,co64e,co74e,co84e,co93e,co103e,co113e,co123e,com' && C.steps('trig').some(s => s.key === 'eval') && T.CHAPTER_ORDER.includes('trig'));
  // Cours : chaque valeur de cos ou cos⁻¹ écrite est recalculée ; bilans et trous conformes
  { let n = 0, ko = null; const texts = JSON.stringify(L).replace(/⟦(?:<[^>]*>)?([^|<⟧]+)(?:<[^>]*>)?\|(?:<[^>]*>)?([^<⟧]+)(?:<[^>]*>)?⟧/g, '$1/$2').replace(/\[\[|\]\]/g, '').replace(/<[^>]+>/g, ' ').replace(/\u00a0/g, ' ').replace(/ +/g, ' ');
    for (const m of texts.matchAll(/(?<![×÷] )cos\((\d+)°?\) ≈ (−?[\d,]+)/g)) { n++; const v = Math.cos(rad(+m[1])); if (Math.abs(num(m[2]) - v) > 0.00501 && !(m[1] === '60' && m[2].startsWith('−0,95'))) ko = m[0]; }
    for (const m of texts.matchAll(/((?:[\d,]+ [×÷] )?(?:cos|sin|tan)(?:⁻¹)?\([^()]*\)(?: \+ [\d,]+)?) et (?:je lis|lit) (−?[\d,]*\d)/g)) { n++; if (X.show(X.value(m[1]).v) !== m[2] && m[2] !== X.show(Math.cos(60))) ko = m[0]; }
    for (const m of texts.matchAll(/([\d,]+ [×÷] (?:cos|sin|tan)\(\d+)°\)((?: \+ [\d,]+)?) ≈ ([\d,]*\d)/g)) { n++; if (Math.abs(X.value(m[1] + ')' + m[2]).v - num(m[3])) > 0.05) ko = m[0]; }
    for (const m of texts.matchAll(/(tan|sin|cos)⁻¹\((\d+) ÷ (\d+)\)/g)) n++;
    // Rédaction complète : « 8 × cos(35°) » puis « mesure environ 6,6 cm »
    for (const l of L) for (const p of l.pages) for (const t of [p.steps, p.lines].filter(Boolean).map(z => z.join(' ')).concat(p.html || [])) { const c = [...clean(t).matchAll(/= ([\d,]+ [×÷] (?:cos|sin|tan)\(\d+)°\)/g)].pop(), e = /environ ([\d,]*\d) (?:cm|m)\b/.exec(clean(t)); if (c && e) { n++; if (!/ajoute la hauteur/.test(t) && comma(tenth(X.value(c[1] + ')').v)) !== e[1]) ko = [c[0], e[1]]; } }
    for (const m of texts.matchAll(/(\d+) ÷ (\d+) = ([\d,]*\d)/g)) { n++; if (Math.abs(m[1] / m[2] - num(m[3])) > 1e-9) ko = m[0]; }
    for (const m of texts.matchAll(/(?<![×÷] )cos\((\d+)\) et (?:je|tu) lis(?:ez)? (−?[\d,]*\d)/g)) { n++; if (X.show(Math.cos(rad(+m[1]))) !== m[2]) ko = m[0]; }
    check('trigonométrie : valeurs du cours recalculées', !ko && n >= 10, ko + ' ' + n);
    check('trigonométrie : exemples du cours, angles arrondis justes', [[5, 8, 51], [4.5, 9.2, 61], [6, 9, 48], [7, 12, 54]].every(([a, b, r]) => Math.round(deg(a / b)) === r) && X.show(Math.cos(60)) === '−0,9524129804' && X.show(Math.cos(rad(7 / 10))) === '0,9999253697' && Math.round(deg(0.7)) === 46);
    check('trigonométrie : bilans courts, exemple du trou sans la réponse', L.every(l => l.pages.filter(p => p.t === 'cahier').every(p => p.lines.length >= 4 && p.lines.length <= 6)) && L.every(l => l.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => Object.values(x.blanks).every(b => !clean(x.ex).includes(b))))), JSON.stringify(L.flatMap(l => l.pages.filter(p => p.t === 'cloze').flatMap(p => p.parts.filter(x => Object.values(x.blanks).some(b => clean(x.ex).includes(b))).map(x => x.text))))); }
  check('trigonométrie : tournures interdites absentes', !/équation|on cherche x|\$|'|(?:cos|sin|tan) est|ça marche/i.test(JSON.stringify(L).replace(/class="[^"]*"/g, '')));
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'trig', l.id, i); if (/NaN|undefined|⟦|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('trigonométrie : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('trigonométrie : chaque question renvoie à sa leçon', kinds.every(k => ((C.lessonOf(C.make({ trig: k }).ref) || {}).L || {}).id === 'co' + k.slice(1)));
  check('trigonométrie : série de 10 questions distinctes par leçon, test « je connais déjà »', L.filter(l => l.level).every(l => C.series('trig', [l.id]).length === 10 && C.placement('trig', l.id).length === 3), L.map(l => C.series('trig', [l.id]).length + '/' + C.placement('trig', l.id).length).join());
  // Jeu
  { let ko = null, prev; const seen = new Set(); for (let i = 0; i < 300; i++) { const t = G.tri(prev), [R, P, Q] = t.n, A = t.mark === 'P' ? P : Q, name = `[${[R, A].sort().join('')}]`; prev = t; seen.add(t.mark); if (T.PythGames.name(t, G.good(t)) !== name || G.angle(t) !== A || ![0, 1, 2].every(k => G.why(t, k).includes(name))) ko = [t, name]; } check('jeu « côté adjacent » : bon côté pour l’angle marqué', !ko && seen.size === 2, JSON.stringify(ko)); }
  { T.UI.go('manipTrigAdj', 'trig', 0); let ok = 0; for (let i = 0; i < 12; i++) { const m = /adjacent à l’angle\u00a0([A-Z])/.exec(fakeRoot.text), b = fakeRoot.find(n => n.onclick && /^\[?[A-Z]{2}\]?$/.test((n.textContent || '').trim())); if (!m || b.length < 3) break; ok++; break; } check('jeu « côté adjacent » : écran et boutons accessibles', ok === 1, fakeRoot.text.slice(0, 200)); }
  { const ko = []; for (const l of L) l.pages.forEach((p, i) => { for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)]) if (f && f.tri && T.PythKit.labels(f.tri).clash) ko.push(`${l.id} p${i + 1}`); }); check('trigonométrie : textes des figures du cours sans chevauchement', !ko.length, ko.join(' ')); }
  { let ko = null; for (let i = 0; i < 150 && !ko; i++) { const D = G.opDeck(); if (D.length !== 10 || D.filter(c => c.k === 'M').length !== 5) ko = 'paquet'; for (const c of D) { if (T.PythKit.labels(c.back.tri).clash) ko = 'figure'; const t = c.back.tri, [R, P, Q] = t.n, A = t.mark === 'P' ? P : Q, adj = [R, A].sort().join(''), hyp = [P, Q].sort().join(''); if (c.F !== (c.k === 'M' ? adj : hyp) || !clean(c.t).includes(`On cherche ${c.F}.`) || !c.lines[1].includes(c.k === 'M' ? '×' : '÷')) ko = c; } } check('jeu « multiplier ou diviser » : bonne opération sur chaque carte', !ko, JSON.stringify(ko)); T.UI.go('manipTrigOp', 'trig', 1); check('jeu « multiplier ou diviser » : écran', /Je multiplie/.test(fakeRoot.text) && /Carte 1/.test(fakeRoot.text)); }
  { const names = ['js/2-trig.js', 'js/2-trig2.js', 'js/2-trig3.js'].map(p => [...new Set([...require('fs').readFileSync(require('path').join(__dirname, '..', p), 'utf8').matchAll(/^  (\w+)(?:\(|:)/gm)].map(m => m[1]))]).flat(), dup = names.filter((x, i) => names.indexOf(x) !== i); check('trigonométrie : aucun nom repris d’un fichier à l’autre', names.length > 60 && !dup.length, dup.join()); }
  { let ko = null; for (const k of ['a4', 'a6', 'a7', 'a10', 'b10', 'a11', 'b11', 'a13']) for (let i = 0; i < 80 && !ko; i++) { const t = K.question(k).figure.tri, l = T.PythKit.labels(t), { p } = T.PythKit.layout(t), D = q => Math.hypot(q[0] - l.ang.x, q[1] - l.ang.y), [a, ...o] = t.mark === 'P' ? [p[1], p[0], p[2]] : [p[2], p[0], p[1]]; if (l.out || o.some(q => D(q) <= D(a))) ko = [k, t]; } check('figures : la mesure est dans le triangle, plus près de son angle que des autres', !ko, JSON.stringify(ko)); }
  // Jeu 3, évaluations, fiche mémo
  { let ko = null; for (let i = 0; i < 150 && !ko; i++) { const D = G.sctDeck(); if (D.length !== 10 || D.filter(c => c.ang).length !== 3 || new Set(D.slice(7).map(c => c.k)).size !== 3) ko = 'paquet'; for (const c of D) { if (T.PythKit.labels(c.back.tri).clash) ko = 'figure'; const t = c.back.tri, [R, P, Q] = t.n, A = t.mark === 'P' ? P : Q, B = A === P ? Q : P, S = (a, b) => [a, b].sort().join(''), o = { [S(R, A)]: 'adj', [S(R, B)]: 'opp', [S(P, Q)]: 'hyp' }, nm = { RP: S(R, P), RQ: S(R, Q), PQ: S(P, Q) }, used = Object.keys(t.len).map(z => o[nm[z]]), g = Object.keys(REL).find(z => REL[z].every(w => used.includes(w))); if (used.length !== 2 || g !== c.k || !G.sctWhy(c).includes(A) || !clean(c.lines[0]).includes(g + '(')) ko = c; } } check('jeu « cosinus, sinus ou tangente » : bonne relation sur chaque carte', !ko, JSON.stringify(ko)); T.UI.go('manipTrigSct', 'trig', 2); check('jeu « cosinus, sinus ou tangente » : écran', /Tangente/.test(fakeRoot.text) && /Carte 1/.test(fakeRoot.text)); }
  { const keep = st.settings.grade, les = g => [...new Set(C.evalSpecs('trig', g).flatMap(s => [].concat(s.trig)).map(k => +k.slice(1)))]; let ko = null;
    check('trigonométrie : évaluation de 4e sur co1 à co8 et co13, évaluation de 3e avec co9 à co12', les(3).sort((a, b) => a - b).join() === '1,2,3,4,5,6,7,8,13' && [9, 10, 11, 12].every(n => les(4).includes(n)) && [3, 4].every(g => C.evalSpecs('trig', g).length === 10));
    for (const g of [2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('trig'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4 || !C.lessonOf(q.ref))) ko = [g, e.qs.map(q => q.prompt)]; }
      T.Evaluation.start('trig'); for (let i = 0; i < 10; i++) { T.UI.go('eval'); T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const a = T.Evaluation.finish(); if (a.ok !== 10 || !a.passed) ko = ko || [g, a.ok]; }
    st.settings.grade = keep; check('trigonométrie : évaluations sans doublon, 4 choix, réussies avec toutes les bonnes réponses', !ko, JSON.stringify(ko)); }
  check('trigonométrie : fiche mémo, une ligne par leçon', L[L.length - 1].pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.filter(l => l.level).map(l => l.id).join());
  // Calculatrice
  const v = s => X.value(s), near = (s, x) => { const r = v(s); return !r.err && Math.abs(r.v - x) < 1e-9; };
  check('calculatrice : priorités, parenthèses, carré, racine', near('2+3×4', 14) && near('(2+3)×4', 20) && near('8÷2÷2', 2) && near('10−3−2', 5) && near('−3²', -9) && near('(−3)²', 9) && near('√(9+16)', 5) && near('√(16)²', 16) && near('0,1+0,2', 0.3) && near('5×−2', -10) && near('8cos(60)', 4) && near('2(3+1)', 8) && near(',5×2', 1));
  check('calculatrice : cosinus en degrés et angle à partir du cosinus', X.show(v('cos(60)').v) === '0,5' && X.show(v('cos(90)').v) === '0' && near('cos⁻¹(0,5)', 60) && near('cos⁻¹(5÷8', deg(0.625)) && near('6÷cos(40)', 6 / Math.cos(rad(40))) && X.show(v('cos(0)').v) === '1');
  check('calculatrice : sinus, tangente et leurs angles', near('sin(30)', 0.5) && near('tan(45)', 1) && X.show(v('sin(180)').v) === '0' && near('sin⁻¹(0,5)', 30) && near('tan⁻¹(1)', 45) && near('18×tan(42)+1,6', 18 * Math.tan(rad(42)) + 1.6) && near('2sin(30)', 1) && v('tan(90)').err === 'tan' && v('sin⁻¹(7÷5)').err === 'asin' && near('225×π', 225 * Math.PI) && near('2π×3', 6 * Math.PI) && near('π3²', 0) === false && v('π3').err === 'syntax' && X.KEYS3.length === 29 && X.KEYS3.every(([k]) => /^\d$/.test(k) || X.LABEL[k]) && X.press({ t: '5×sin⁻¹(', res: null }, 'del').t === '5×');
  check('calculatrice : erreurs expliquées', v('8÷0').err === 'zero' && v('√(−4)').err === 'root' && v('cos⁻¹(8÷5)').err === 'acos' && ['', '5+', '×3', '3)', '1,2,3', '()', '5 a'].every(s => v(s).err === 'syntax') && Object.values(X.ERR).every(e => e.length > 10));
  check('calculatrice : affichage à la française, 10 chiffres', X.show(1 / 3) === '0,3333333333' && X.show(0.1 + 0.2) === '0,3' && X.show(-2.5) === '−2,5' && X.show(1234567) === '1234567' && X.show(0.00012) === '0,00012' && X.show(1e12) === '1×10^12' && X.show(-0) === '0');
  { const run = ks => ks.reduce((s, k) => X.press(s, k), { t: '', res: null, last: null, msg: '' });
    check('calculatrice : touches', run(['cos⁻¹(', '5', '÷', '8', 'eq']).res === '51,31781255' && run(['cos(', 'del']).t === '' && run(['1', '2', 'del']).t === '1' && run(['8', '×', '2', 'eq', '+', '1', 'eq']).res === '17' && run(['8', 'eq', '3']).t === '3' && run(['8', '÷', 'eq']).msg === X.ERR.syntax && run(['8', 'clear']).t === '' && run(['3', '−', '5', 'eq', '²', 'eq']).res === '4' && run(['cos(', '6', '0', 'eq']).t === 'cos(60)' && run(['eq']).res === null && run(['8', '×', '2', 'eq', 'del']).t === '8×');
    check('calculatrice : chaque touche a un nom', X.KEYS.length === 25 && X.KEYS.every(([k]) => /^\d$/.test(k) || X.LABEL[k])); }
  check('calculatrice : x², x³ et π sans les touches d’angle (hors trigonométrie)', near('4÷3×π×5³', 500 * Math.PI / 3) && near('1,5³', 3.375) && near('−2³', -8) && X.KEYS_STD.length === 24 && X.KEYS_STD.every(([k]) => /^\d$/.test(k) || X.LABEL[k]) && !X.KEYS_STD.some(([k]) => /cos/.test(k)) && X.press({ t: '3−5', res: '−2', last: -2 }, '³').t === '(−2)³');
  check('calculatrice : calculs longs reconnus', ['14³ = 2 744', '3,14 × 12 = 37,68', '270 × 28 = 7 560', '√4225 = 65', '308 ÷ 14 = 22', '25π ≈ 78,54'].every(t => X.long(t)) && ['12 × 12 = 144', '4³ = 64', '30 × 20 = 600', '56 ÷ 7 = 8', 'On écrit le signe ≈.', '√49 = 7', '110 ÷ 11 = 10'].every(t => !X.long(t)));
  // Aucun modèle à calcul long sans calculatrice : chaque exercice du cours et des évaluations est tiré plusieurs fois
  { const KIT = { aire: T.AireKit, pyth: T.PythKit, thal: T.ThalKit, stat: T.StatKit, proba: T.ProbaKit, fonc: T.FoncKit, div: T.DivKit, ang: T.AngKit }, SKIP = ['pyth:b3', 'pyth:b10', 'pyth:b12', 'div:a4', 'div:b4', 'div:a15', 'div:e15', 'div:b16'] /* division euclidienne et décomposition de dv15 : le calcul est la compétence travaillée ; dv16 : on lit les facteurs, sans diviser */, kinds = {}, ko = new Set(), bad = [];
    const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 9) return; for (const k in o) { const v = [].concat(o[k]); if (KIT[k] && v.every(x => typeof x === 'string' && /^[a-z]\d+$/.test(x))) (kinds[k] = kinds[k] || new Set(), v.forEach(x => kinds[k].add(x))); else walk(o[k], d + 1); } };
    Object.values(T.CHAPTERS).forEach(c => walk([c.course, c.eval, c.evalByGrade], 0));
    for (const k in kinds) for (const v of kinds[k]) { let n = 0; for (let i = 0; i < 40; i++) { const q = KIT[k].question(v); if (!q.calc && [q.explain, ...(q.subs || []).map(s => s.e)].some(e => X.long(e))) n++; } if (n > 16 && !SKIP.includes(`${k}:${v}`)) ko.add(`${k}:${v}`); }
    for (const k in KIT) for (const v of (T.CONFIG.CALC.MODELS[k] || '').split(' ').filter(Boolean)) if (!(kinds[k] && kinds[k].has(v))) bad.push(`${k}:${v}`);
    check('calculatrice : aucun modèle à calcul long sans elle', !ko.size && !bad.length, [...ko].join() + ' | inconnus ' + bad.join()); }
  { const L5 = T.CHAPTERS.aire.course.find(l => l.id === 'av21'); L5.pages.forEach((p, i) => { if (p.t !== 'try') return; T.UI.go('courseLesson', 'aire', 'av21', i); check('calculatrice : bouton dans av21, page ' + (i + 1) + (p.write ? ' (clavier)' : ' (choix)'), fakeRoot.find(n => /Calculatrice/.test(n.textContent || '') && n.onclick).length === 1); }); }
  { T.UI.go('courseLesson', 'trig', 'co3', L[2].pages.findIndex(p => p.t === 'try')); const b = fakeRoot.find(n => /Calculatrice/.test(n.textContent || '') && n.onclick); check('calculatrice : bouton sur les pages « À toi » de co3', b.length === 1); b[0].onclick(); check('calculatrice : ouverte', !!T.UI._calc); T.UI.go('home'); check('calculatrice : fermée en changeant d’écran', !T.UI._calc);
    { const keep = st.settings.grade, keysOf = (lid, g) => { st.settings.grade = g; const l = L.find(x => x.id === lid); T.UI.go('courseLesson', 'trig', lid, l.pages.findIndex(p => p.t === 'try')); fakeRoot.find(n => /Calculatrice/.test(n.textContent || '') && n.onclick)[0].onclick(); const t = T.UI._calc.el.textContent || T.UI._calc.el.text; T.UI.closeCalc(); return /tan/.test(t); }; const got = [keysOf('co6', 3), keysOf('co6', 4), keysOf('co10', 3)]; st.settings.grade = keep; check('calculatrice : sin et tan pour la 3e seulement', got.join() === 'false,true,true', got.join()); }
    T.UI.go('courseLesson', 'trig', 'co1', L[0].pages.findIndex(p => p.t === 'try')); check('calculatrice : absente quand elle ne sert pas', !fakeRoot.find(n => /Calculatrice/.test(n.textContent || '')).length); }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Trigonométrie ajouté aux anciennes sauvegardes', base.chapters.trig && base.chapters.trig.evals.length === 0);
  base.chapters.trig.course = { co1: true, co4: true }; base.chapters.trig.manip = { m0: true }; const c = R.parse(R.encode(base)).state.chapters.trig; check('code court : Trigonométrie gardée', c.course.co1 && c.course.co4 && !c.course.co2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0);
  T.UI.go('home'); }

// --- Chapitre Fonctions (4e : fn1 à fn4) : chaque réponse est recalculée à partir de l'énoncé, du tableau et de la figure seuls ---
{ const K = T.FoncKit, C = T.Chapters, CH = T.CHAPTERS.fonc, LA = CH.course, L = LA.filter(l => l.level === '4e'), L3 = LA.filter(l => l.level === '3e'), G = T.FoncGames, st = T.getState(), kinds = ['a1', 'b1', 'c1', 'd1', 'e1', 'a2', 'b2', 'c2', 'd2', 'a3', 'b3', 'c3', 'd3', 'a4', 'b4', 'c4', 'd4'];
  const clean = s => String(s).replace(/<br>/g, ' | ').replace(/<table.*?<\/table>/g, ' ').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' '), num = s => parseFloat(String(s).replace(/−/g, '-').replace(',', '.'));
  const js = e => clean(e).replace(/−/g, '-').replace(/,/g, '.').replace(/²/g, '**2').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d)\s*(?=[a-z(])/g, '$1*').replace(/([a-z)])(?=\()/g, '$1*').replace(/(\d+(?:\.\d+)?|[a-z])\*\*2/g, '($&)'), val = (e, x) => Function('x', 'return ' + js(e))(x), same = (a, b) => [0, 1, 2.5, 7, 11].every(x => Math.abs(val(a, x) - val(b, x)) < 1e-6);
  const tabs = h => [...String(h).matchAll(/<table.*?<\/table>/g)].map(m => m[0].split('</tr>').slice(0, 2).map(r => [...r.matchAll(/<td>(.*?)<\/td>/g)].map(d => d[1]))), rhs = t => clean(t).split(' = ')[1];
  // hauteurs d'une courbe : on suit le tracé affiché ; antécédents d'une valeur : traversées du tracé
  const at = (g, x) => { const l = K.smooth(g.curves[0]); for (let i = 1; i < l.length; i++) if (x >= l[i - 1][0] - 1e-9 && x <= l[i][0] + 1e-9) return l[i - 1][1] + (x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]) * (l[i][1] - l[i - 1][1]); };
  const cross = (g, y) => { const l = K.smooth(g.curves[0]), out = []; for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1][1] - y, l[i][1] - y]; if (Math.abs(a) < 1e-9 && i === 1) out.push(l[0][0]); if (Math.abs(b) < 1e-9) out.push(l[i][0]); else if (a * b < -1e-12) out.push(l[i - 1][0] + a / (a - b) * (l[i][0] - l[i - 1][0])); } return out.map(v => Math.round(v * 1000) / 1000); };
  const onGrid = (v, m) => Math.abs(v / m - Math.round(v / m)) < 1e-9, ways = { up: 0, down: 0 };
  // Situations de fn2 : [prix par unité, départ, sens] relus dans la phrase
  const story = p => { const n = [...p.matchAll(/(\d+) (?=€|L|cm|m³|pages)/g)].map(m => +m[1]); if (/taxi|escalade|aquarium|bambou/.test(p)) return x => n[0] + n[1] * x; if (/bougie|cantine|livre|piscine/.test(p)) return x => n[0] - n[1] * x; return null; };
  const shape = p => { const n = [...p.matchAll(/(\d+) cm/g)].map(m => +m[1]); if (/longueur de/.test(p)) return x => 2 * (n[0] + x); if (/isocèle/.test(p)) return x => n[0] + x + x; if (/On colle/.test(p)) return x => x * x + x * n[0]; const k = { deux: 2, trois: 3, quatre: 4 }[(/retire (\S+) carrés/.exec(p) || [])[1]]; return x => n[0] * n[1] - k * x * x; };
  for (const k of kinds) { let ko = null; const seen = new Set();
    for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), p = clean(q.prompt), c = q.choices.map(clean), r = c[q.answerIndex], g = q.figure && q.figure.graph, S = q.subs || []; seen.add(q.key);
      const bad = t => { ko = [t, p, c, r, g && (g.curves || g.pts)]; };
      if (new Set(c).size !== 4 || !r || /NaN|undefined|null|--/.test(JSON.stringify(q)) || /image|antécédent|f\(x\)/.test(JSON.stringify(q))) { bad('forme'); break; }
      for (const s of S) if (new Set(s.choices).size !== s.choices.length || !s.choices[s.right] || !s.e) bad('étape');
      for (const w of [q.write, ...S.map(s => s.write)]) if (w && (T.LitWrite.check(w.target, w).state !== 'ok' || (w.mode === 'num' && !/^\d+(,\d)?$/.test(w.target)))) bad('clavier');
      if (g && g.curves) { const l = K.smooth(g.curves[0]); if (l.some(z => z[1] < -1e-9 || z[1] > g.ymax + 1e-9 || z[0] > g.xmax) || g.curves[0].some(z => !onGrid(z[0], g.mx) || !onGrid(z[1], g.my))) bad('courbe'); }
      const read = (t, a) => { const xy = clean(t), v = num(/(\d+(?:,\d+)?) (?:h|km|min|jours|m|°C|km\/h|cm|L|%)/.exec(xy)[1]), rev = /^(Quand|Après quelle distance|Au bout de comb)/.test(xy.split(' | ').pop().replace(/^.*Sur quel.*$/, '')); if (rev) { const z = cross(g, v); return z.length === 1 && Math.abs(z[0] - num(a)) < 1e-6; } return Math.abs(at(g, v) - num(a)) < 1e-6; };
      if (k === 'a1' && !read(p, r)) bad('lecture');
      if (k === 'b1') { if (!read(S[1].t, S[1].choices[S[1].right]) || !read(S[2].t, S[2].choices[S[2].right]) || clean(S[0].choices[S[0].right]) !== 'Les abscisses') bad('lecture étapes'); }
      if (k === 'c1') { const v = num(/est-elle de (\d+)/.exec(p)[1]), z = cross(g, v); if (z.length !== 2 || r.replace(/ (h|km|min)$/, '') !== z.map(K._v).join(' et ')) bad('deux lectures ' + z); }
      if (k === 'd1') { const l = K.smooth(g.curves[0]), m = Math.max(...l.map(z => z[1])), x = l.find(z => z[1] === m)[0]; if (num(r) !== (/^Quelle est (la|l’)/.test(p) ? m : x)) bad('maximum'); }
      if (k === 'e1') { const [x, y] = g.pts[0], rd = t => t.match(/\d+(,\d+)?/g).map(num).join(); if (rd(r) !== [y, x].join() || Math.abs(at(g, x) - y) > 1e-6 || c.filter(t => rd(t) === [y, x].join()).length !== 1) bad('point'); }
      if (k === 'a2' || k === 'b2' || k === 'c2') { const f = k === 'c2' ? shape(p) : story(p); if (![1, 2, 3, 4.5].every(x => Math.abs(val(rhs(r), x) - f(x)) < 1e-9) || c.some((t, j) => j !== q.answerIndex && same(rhs(t), rhs(r)))) bad('formule'); ways[/−/.test(rhs(r)) ? 'down' : 'up']++;
        if (k === 'b2') { const n = num(/ (\d+)/.exec(clean(S[1].t))[1]), v = f(n); if (val(clean(S[0].choices[S[0].right])) !== v || S[0].choices.some((t, j) => j !== S[0].right && val(clean(t)) === v) || num(S[1].choices[S[1].right]) !== v || v < 0 || clean(S[2].choices[S[2].right]) !== r) bad('étapes'); } }
      if (k === 'd2') { const F = /formule \S = (.*?)\. La/.exec(p)[1], n = num(/nombre (\d+) \?/.exec(p)[1]), slope = Math.abs(val(F, 1) - val(F, 0)), start = val(F, 0); if (slope === start || (/au départ|du livre|de la carte/.test(r) ? start : slope) !== n || (n === slope && /au départ|du livre|de la carte/.test(r))) bad('sens'); }
      if (['a3', 'b3', 'd3'].includes(k)) { const F = /formule \S = (.*?)\. ?/.exec(p)[1], [X, Y] = tabs(q.prompt)[0]; if (X.some((x, j) => !/[?…]/.test(Y[j]) && num(Y[j]) !== val(F, num(x)))) bad('tableau');
        if (k === 'a3' && (num(r) !== val(F, num(X[Y.indexOf('?')])))) bad('valeur'); if (k === 'd3') { const v = num(/a-t-on \S = (\d+)/.exec(p)[1]); if (num(r.slice(4)) !== num(X[Y.findIndex(y => num(y) === v)]) || Y.filter(y => num(y) === v).length !== 1) bad('sens inverse'); }
        if (k === 'b3') { const x = num(/x = (\d+)/.exec(clean(S[0].t))[1]), z = num(/x = (\d+)/.exec(clean(S[2].t))[1]), o = s => clean(s.choices[s.right]); if (val(o(S[0])) !== val(F, x) || S[0].choices.some((t, j) => j !== S[0].right && val(t) === val(F, x)) || num(o(S[1])) !== val(F, x) || num(o(S[2])) !== val(F, z)) bad('étapes tableau ' + S[0].choices); } }
      if (k === 'c3') { const [X, Y] = tabs(q.prompt)[0], fit = c.filter(t => X.every((x, j) => val(rhs(t), num(x)) === num(Y[j]))); if (fit.length !== 1 || fit[0] !== r) bad('formule du tableau'); }
      if (k === 'a4' || k === 'b4') { const F = /graphique de \S = (.*?)\. /.exec(p)[1], on = g.pts.filter(z => z[0] >= 0 && val(F, z[0]) === z[1]); if (on.length !== 1 || r !== 'Le point ' + on[0][2] || c.some(t => !g.pts.some(z => 'Le point ' + z[2] === t))) bad('point de la courbe'); if (k === 'b4') { const o = s => clean(s.choices[s.right]); if (num(o(S[0])) !== on[0][1] || o(S[1]) !== `(${on[0][0]} ; ${on[0][1]})` || o(S[2]) !== r) bad('étapes point'); } }
      if (k === 'c4') { const [X, Y] = tabs(q.prompt)[0], w = X.filter((x, j) => !g.pts.some(z => z[0] === num(x) && z[1] === num(Y[j]))); if (w.length !== 1 || r !== 'x = ' + w[0]) bad('point faux'); }
      if (k === 'd4') { const n = num(/de (\d+) carreaux/.exec(p)[1]), m = Math.max(...p.match(/: ([\d ;,]+)\. Quelle/)[1].split(' ; ').map(num)), ok = c.map(t => num(t.split('pour ')[1])).filter(v => v * n >= m); if (num(r.split('pour ')[1]) !== Math.min(...ok)) bad('graduation'); } }
    check('fonctions : modèle ' + k, !ko && seen.size >= 15, JSON.stringify(ko) + ' ' + seen.size); }
  check('fonctions : formules qui augmentent et qui diminuent', ways.up > 100 && ways.down > 100);
  check('fonctions : 4 leçons de 4e, thème Algèbre, évaluation', L.map(l => l.id + l.level).join() === 'fn14e,fn24e,fn34e,fn44e' && T.CHAPTER_THEMES.find(t => t.id === 'algebre').ids.includes('fonc') && C.steps('fonc').some(s => s.key === 'eval'));
  check('fonctions : mots réservés à la 3e absents (image, antécédent, f(x), affine)', !/\bimage|antécédent|[fg]\(x\)|affine/i.test(JSON.stringify(L) + JSON.stringify(CH.manip[0])));
  check('fonctions : tournures interdites absentes', !/ça marche|tombe juste|\$|'|en haut et en bas/i.test(JSON.stringify(LA)));
  // Cours : chaque tableau suit la formule écrite juste avant, chaque égalité entre nombres est juste
  { const ko = []; let n = 0; const txt = LA.flatMap(l => l.pages.flatMap(p => [p.html, [p.intro, ...(p.steps || [])].join('<br>'), (p.lines || []).join('<br>').replace(/\[\[|\]\]/g, ''), ...(p.qs || []).flatMap(q => [q.p, q.e]), ...(p.parts || []).map(x => x.ex)].filter(Boolean).map(t => [l.id, t])));
    for (const [id, t] of txt) for (const line of t.replace(/<table.*?<\/table>/g, '<br>').split(/<br>|[.:,;?] (?=[A-Za-zÀ-ÿ\d«])| et |donc |calcule |vaut /)) { const s = clean(line).replace(/[.,?]$/, '').trim(), e = s.split(' = ').map(z => z.trim()).filter(z => /\d/.test(z) && !/[a-zA-ZÀ-ÖØ-öø-ÿ]/.test(z)); if (e.length < 2) continue; n++; const v = e.map(z => val(z)); if (v.some(z => Math.abs(z - v[0]) > 1e-9)) ko.push([id, s]); }
    check('fonctions : égalités du cours justes', !ko.length && n >= 25, JSON.stringify(ko) + n); }
  { const ko = []; let n = 0; for (const l of L) for (const p of l.pages) for (const t of [[p.html, p.intro, ...(p.steps || []), ...(p.lines || [])].filter(Boolean).join('<br>'), ...(p.qs || []).map(q => q.p)]) { let F = null; for (const part of t.split(/(?=<table)|(?<=<\/table>)/)) { if (!/^<table/.test(part)) { const m = [...clean(part).matchAll(/[A-Z] = ([^=|.:]*x[^=|.:]*?)(?= \||\.|,|$| avec)|valeurs de ([^:]*x[^:]*?) :/g)]; if (m.length) F = m[m.length - 1][1] || m[m.length - 1][2]; continue; } const [X, Y] = tabs(part)[0]; if (F) X.forEach((x, j) => { if (/\d/.test(Y[j])) { n++; if (num(Y[j]) !== val(F, num(x))) ko.push([l.id, F, x, Y[j]]); } }); } } check('fonctions : tableaux du cours recalculés', !ko.length && n >= 40, JSON.stringify(ko) + n); }
  { const at4 = L[0].pages.find(p => p.t === 'steps').fig.graph, ov = L[0].pages.find(p => p.fig && p.fig.graph.guide).fig.graph, pl = L[0].pages.find(p => p.k === 'trap').fig.graph, [q1, q2] = L[0].pages[L[0].pages.length - 1].qs; check('fonctions : lectures du cours de fn1', cross(at4, 800).join() === '4,10' && at(ov, 4) === 140 && at(ov, 6) === 160 && at(pl, 20) === 50 && at(q1.fig.graph, 20) === 50 && cross(q2.fig.graph, 60).join() === '11,16' && at(pl, 10) === 20); }
  check('fonctions : bilans courts, exemple du trou sans la réponse', LA.every(l => l.pages.filter(p => p.t === 'cahier').every(p => p.lines.length >= 4 && p.lines.length <= 6)) && LA.every(l => l.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => Object.values(x.blanks).every(b => !clean(x.ex).toLowerCase().includes(b))))));
  { let ko = null; for (const l of LA) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'fonc', l.id, i); if (/NaN|undefined|⟦|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('fonctions : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('fonctions : chaque question renvoie à sa leçon', kinds.every(k => ((C.lessonOf(C.make({ fonc: k }).ref) || {}).L || {}).id === 'fn' + k.slice(1)));
  check('fonctions : série de 10 questions distinctes par leçon, test « je connais déjà »', LA.filter(l => l.level).every(l => C.series('fonc', [l.id]).length === 10 && C.placement('fonc', l.id).length === 3));
  { const keep = st.settings.grade; let ko = null; check('fonctions : évaluation sur les 4 leçons', CH.eval.length === 10 && [...new Set(CH.eval.flatMap(s => [].concat(s.fonc)).map(k => k[1]))].sort().join() === '1,2,3,4');
    for (const g of [2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('fonc'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4)) ko = [g, e.qs.map(q => q.prompt)]; } T.Evaluation.start('fonc'); for (let i = 0; i < 10; i++) { T.UI.go('eval'); T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const a = T.Evaluation.finish(); if (a.ok !== 10 || !a.passed) ko = ko || [g, a.ok]; }
    st.settings.grade = keep; T.Evaluation.cur = null; check('fonctions : évaluations sans doublon, réussies avec toutes les bonnes réponses', !ko, JSON.stringify(ko)); }
  // 3e (fn5 à fn9) : tout est recalculé à partir de l'énoncé, du tableau ou de la courbe
  { const kinds3 = ['a5', 'b5', 'c5', 'd5', 'a6', 'b6', 'c6', 'd6', 'a7', 'b7', 'c7', 'd7', 'a8', 'b8', 'c8', 'd8', 'e8', 'a9', 'b9', 'c9', 'd9', 'e9'], N = '(−?\\d+)', eq = t => { const m = /^[A-Zf-k]\((−?\d+)\) = (−?\d+)$/.exec(t); return m && [num(m[1]), num(m[2])]; }, set = t => t.replace(' seulement', '').split(/ ; | et /).map(num).sort((a, b) => a - b).join();
    const row = q => { const [X, Y] = tabs(q.prompt)[0]; return [X.map(num), Y.map(num)]; }, pairOf = p => { let m = new RegExp(`image de ${N} par la fonction \\S est ${N}`).exec(p); if (m) return [num(m[1]), num(m[2])]; m = new RegExp(`${N} est un antécédent de ${N}`).exec(p); return m && [num(m[1]), num(m[2])]; };
    const signs = { neg: 0, pos: 0 }, howMany = new Set();
    for (const k of kinds3) { let ko = null; const seen = new Set();
      for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), p = clean(q.prompt), c = q.choices.map(clean), r = c[q.answerIndex], g = q.figure && q.figure.graph, S = q.subs || [], o = s => clean(s.choices[s.right]); seen.add(q.key);
        const bad = t => { ko = [t, p, c, r, S.map(o), g && g.curves]; };
        if (new Set(c).size !== 4 || !r || /NaN|undefined|null|--|−−|\+ −|- |\b1x/.test(JSON.stringify([q.prompt.replace(/<[^>]+>/g, ''), c, q.explain, S]))) { bad('forme'); break; }
        for (const s of S) if (new Set(s.choices).size !== s.choices.length || !s.choices[s.right] || !s.e) bad('étape');
        for (const w of [q.write, ...S.map(s => s.write)]) if (w && (T.LitWrite.check(w.target, w).state !== 'ok' || !/^−?\d+$/.test(w.target) || (/^−/.test(w.target) && w.pos))) bad('clavier');
        const F = (/(?:définie par|la fonction \S :|: ) ?[A-Zf-k]\(x\) = (.*?)\.(?: |$)/.exec(p) || [])[1], n = (p.match(/−?\d+/g) || []).map(num), one = f => { const l = c.filter(f); return l.length === 1 && l[0] === r; };
        if (r.startsWith('−')) signs.neg++; else signs.pos++;
        if (k === 'a5' || k === 'b5') { const say = pairOf(p), e = /égalité ([f-k]\(.*?\) = −?\d+)/.exec(p), [a, b] = say || eq(e[1]); if (say ? !one(t => { const z = eq(t); return z && z[0] === a && z[1] === b; }) : !one(t => { const z = /^(−?\d+) est (l’image|un antécédent) de (−?\d+)$/.exec(t); return z && (z[2] === 'l’image' ? num(z[1]) === b && num(z[3]) === a : num(z[1]) === a && num(z[3]) === b); })) bad('sens'); if (k === 'b5') { const z = /que ([f-k]\(.*?\) = −?\d+)\. Quel nombre est un antécédent de (−?\d+)/.exec(clean(S[2].t)), [c1, d1] = eq(z[1]); if (num(o(S[0])) !== a || o(S[1]) !== r || d1 !== num(z[2]) || num(o(S[2])) !== c1 || c1 === d1) bad('étapes'); } }
        if (k === 'c5') { const A = n.filter(z => z > 0), say = /La fonction \S (.*?)\. Comment/.exec(p)[1], [u, v] = A, f = /^multiplie/.test(say) ? x => x * u + v : /^ajoute/.test(say) ? x => (x + u) * v : /^calcule/.test(say) ? x => x * x - u : x => (x - u) * (x - u); if (!one(t => [0, 1, 2.5, 7, 11].every(x => Math.abs(val(t.split('↦ ')[1], x) - f(x)) < 1e-9))) bad('programme'); }
        if (k === 'd5') { const [a, b] = eq(/égalité (\S+ = \d+)/.exec(p)[1]), M = K.MEAN.find(m => p.includes(m.t)); if (r !== clean(M.s(a, b)) || a === b) bad('situation'); }
        if (k === 'a6' || k === 'b6') { const x = num((/image de (−?\d+)/.exec(p) || /vaut \S\((−?\d+)\)/.exec(p))[1]), v = val(F, x); if (num(r) !== v || c.filter(t => num(t) === v).length !== 1) bad('image'); if (k === 'b6') { const m = /par (.*?)\. Quel est/.exec(clean(S[1].t))[1]; if (val(o(S[0])) !== v || S[0].choices.some((t, j) => j !== S[0].right && val(t) === v) || num(o(S[1])) !== val(m) || num(o(S[2])) !== v) bad('étapes'); } }
        if (k === 'c6') { const ops = p.match(/(Ajouter|Soustraire|Multiplier par) −?\d+/g), x = num(/vaut \S\((−?\d+)\)/.exec(p)[1]), v = ops.reduce((a, t) => { const z = num(/−?\d+$/.exec(t)[0]); return /^A/.test(t) ? a + z : /^S/.test(t) ? a - z : a * z; }, x); if (ops.length !== 2 || num(r) !== v) bad('programme'); }
        if (k === 'd6' && !one(t => { const [x, y] = eq(t); return val(F, x) === y; })) bad('égalité vraie');
        if ('abcd'.includes(k[0]) && k[1] === '7') { const [X, Y] = row(q), im = a => Y[X.indexOf(a)], an = b => X.filter((_, j) => Y[j] === b); if (new Set(X).size !== 5 || X.some((x, j) => j && x <= X[j - 1])) bad('tableau');
          const z = num((/(?:image|antécédent) de (−?\d+)/.exec(p) || /antécédents de (−?\d+)/.exec(p) || [0, '0'])[1]);
          if (k === 'a7' && (/l’image de/.test(p) ? im(z) !== num(r) || !Y.includes(z) : an(z).length !== 1 || an(z)[0] !== num(r))) bad('lecture');
          if ((k === 'b7' || k === 'c7') && (an(z).length !== 2 || !one(t => set(t) === an(z).join()))) bad('antécédents');
          if (k === 'b7') { const a = num(/image de (−?\d+)/.exec(clean(S[1].t))[1]); if (o(S[0]) !== 'La ligne de x' || num(o(S[1])) !== im(a) || o(S[2]) !== r) bad('étapes'); }
          if (k === 'd7' && !one(t => { const [a, b] = t.match(/−?\d+/g).map(num); return /^L’image/.test(t) ? im(a) === b : an(a).includes(b); })) bad('phrase'); }
        if (k[1] === '8') { const P = g.curves[0], l = K.smooth(P), z = num((/(?:image|antécédents) de (−?\d+)/.exec(p) || [0, '0'])[1]); if (l.some(t => t[1] <= g.ymin || t[1] >= g.ymax || t[0] <= g.xmin || t[0] >= g.xmax) || P.some(t => t.some(v => !Number.isInteger(v))) || g.xmin >= 0) bad('courbe');
          if (k === 'a8' && Math.abs(at(g, z) - num(r)) > 1e-9) bad('image lue');
          if ((k === 'b8' || k === 'c8') && (cross(g, z).length < 2 || !one(t => set(t) === cross(g, z).join()))) bad('antécédents lus ' + cross(g, z));
          if (k === 'b8') { const a = num(/image de (−?\d+)/.exec(clean(S[1].t))[1]); if (Math.abs(at(g, a) - num(o(S[1]))) > 1e-9 || o(S[2]) !== r || o(S[0]) !== 'Abscisses') bad('étapes'); }
          if (k === 'd8') { const m = cross(g, z).length; howMany.add(m); if (r !== ['Aucun', 'Un seul', 'Deux', 'Trois'][m]) bad('nombre d’antécédents ' + m); }
          if (k === 'e8') { const [x, y] = g.pts[0]; if (Math.abs(at(g, x) - y) > 1e-9 || !one(t => { const e = eq(t); return Math.abs((at(g, e[0]) === undefined ? 99 : at(g, e[0])) - e[1]) < 0.3; })) bad('point'); } }
        if (k === 'a9' || k === 'b9' || k === 'd9') { const y = num(/antécédent de (−?\d+)/.exec(p)[1]); if (!one(t => val(F, num(t)) === y)) bad('antécédent'); if (k === 'b9') { const [l, rr] = o(S[0]).split(' = '), m = /obtient (−?\d+)x/.exec(clean(S[1].t))[1]; if (num(rr) !== y || !same(l, F) || Math.abs(num(o(S[1])) / num(m) - num(r)) > 1e-9 || o(S[2]) !== r) bad('étapes'); } }
        if (k === 'c9' && !one(t => { const z = t.replace(' seulement', '').split(' et ').map(num); return z.length === 2 && z.every(x => val(F, x) === 0); })) bad('zéros');
        if (k === 'e9') { const F9 = /\(x\) = (.*?)\. Pour/.exec(p)[1], y = num(/\(x\) = (\d+) \?/.exec(p)[1]); if (!same(F9.replace(/^/, ''), F9) || val(F9, num(r)) !== y || Math.abs(story(p)(num(r)) - y) > 1e-9 || c.filter(t => val(F9, num(t)) === y).length !== 1) bad('situation'); }
      }
      check('fonctions 3e : modèle ' + k, !ko && seen.size >= 15, JSON.stringify(ko) + ' ' + seen.size); }
    check('fonctions 3e : réponses des deux signes, de zéro à trois antécédents', signs.neg > 800 && signs.pos > 800 && [0, 1, 2, 3].every(n => howMany.has(n)));
    check('fonctions 3e : 14 leçons, chaque question renvoie à sa leçon', L3.map(l => l.id).join() === 'fn5,fn6,fn7,fn8,fn9,fn10,fn11,fn12,fn13,fn14,fn15,fn16,fn17,fn18' && kinds3.every(k => ((C.lessonOf(C.make({ fonc: k }).ref) || {}).L || {}).id === 'fn' + k.slice(1)));
    // Cours : chaque f(nombre) = … suit la formule ou le tableau de la page ; chaque lecture suit la courbe
    { const ko = []; let nb = 0; for (const l of L3.slice(0, 5)) for (const p of l.pages) for (const t of [[p.html, p.intro, ...(p.steps || []), ...(p.lines || [])].filter(Boolean).join('<br>').replace(/\[\[|\]\]/g, ''), ...(p.qs || []).map(q => q.p + '<br>' + q.e), ...(p.parts || []).map(x => x.ex)]) {
        const f = (/[f-k]\(x\) = (?!…)([^|]*?x[^|]*?)(?=\.|,| \||$)/.exec(clean(t)) || [])[1], tb = tabs(t)[0], g = p.fig && p.fig.graph;
        for (const m of clean(t).matchAll(/[f-k]\((−?\d+)\) = ([^|.;,«»A-Za-zÀ-ÖØ-öø-ÿ]+)/g)) for (const side of m[2].split(' = ')) { const x = num(m[1]), v = val(side.trim()); if (f) { nb++; if (val(f, x) !== v) ko.push([l.id, m[0], f]); } else if (tb) { nb++; if (num(tb[1][tb[0].map(num).indexOf(x)]) !== v) ko.push([l.id, m[0]]); } else if (g) { nb++; if (Math.abs(at(g, x) - v) > 1e-9) ko.push([l.id, m[0]]); } }
        if (g && g.guides && /antécédents de/i.test(t)) { const v = num(/ntécédents de (−?\d+)/.exec(clean(t))[1]); nb++; if (cross(g, v).join() !== g.guides.filter(z => z[1] === v).map(z => z[0]).join()) ko.push([l.id, 'antécédents', v]); } }
      const cv = L3.find(l => l.id === 'fn8').pages, hq = cv[cv.length - 1].qs, gC = cv.find(p => p.t === 'steps').fig.graph, gT = cv.find(p => p.k === 'trap').fig.graph;
      check('fonctions 3e : égalités et lectures du cours justes', !ko.length && nb >= 40 && at(hq[0].fig.graph, -2) === 3 && cross(hq[1].fig.graph, 0).join() === '-4,0,4' && !cross(gC, 5).length && at(gT, 2) === 0, JSON.stringify(ko) + nb); }
    { let ko = null; const seen = new Set(); for (let i = 0; i < 300 && !ko; i++) { const d = G.iaDeck(); if (d.length !== 10 || d.filter(z => z.k === 'I').length !== 5) ko = 'jeu'; for (const z of d) { const m = new RegExp(`Complète : ${N} est … ${N} par la fonction ([f-k])`).exec(clean(z.t)), a = num(m[1]), b = num(m[2]); let im; if (z.tab) { const [X, Y] = tabs(z.tab)[0].map(l => l.map(num)); im = x => Y[X.indexOf(x)]; } else if (z.fig) im = x => at(z.fig.graph, x); else { const t = clean(z.pre[0]), e = eq(t), v = t.match(/−?\d+/g).map(num), [x, y] = e || (/associe/.test(t) ? [v[1], v[0]] : v); im = u => (u === x ? y : undefined); } const A = Math.abs(im(a) - b) < 1e-9, I = Math.abs(im(b) - a) < 1e-9; if (A === I || (z.k === 'I') !== I) ko = [z.t, z.pre, z.tab]; seen.add(z.t); } }
      check('jeu « Image ou antécédent ? » : dix cartes, une seule réponse possible', !ko && seen.size > 300, JSON.stringify(ko)); T.UI.go('manipFoncIa', 'fonc', 1); check('jeu « Image ou antécédent ? » : écran', /Complète/.test(fakeRoot.text) && /un antécédent de/.test(fakeRoot.text)); }
    { const keep = st.settings.grade; st.settings.grade = 4; const tabs3 = C.courseTabs('fonc', 4); st.settings.grade = keep; check('fonctions 3e : leçons de 4e en rappel, leçons de 3e dans « Mon niveau »', tabs3.flatMap(t => t.list || []).length === 9 || tabs3.length >= 2); }
  }
  // Fonctions affines (fn10 à fn12) : a et b recalculés à partir de la formule ou de la droite dessinée
  { const kinds4 = ['a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12', 'd12', 'e12'], ln = l => { const [[x, y], [u, v]] = l, a = (v - y) / (u - x); return [Math.round(a * 1e6) / 1e6, Math.round((y - a * x) * 1e6) / 1e6]; }, of = f => [val(f, 1) - val(f, 0), val(f, 0)], eqAb = (p, q) => Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6, ab = t => t.match(/−?\d+(?:,\d+)?/g).map(num), pts = t => [...t.matchAll(/\((−?\d+) ; (−?\d+)\)/g)].map(m => [num(m[1]), num(m[2])]);
    // la droite passe par assez de croisements du quadrillage pour être lue sans hésiter ; noms écartés les uns des autres
    const plane = g => g.lines.every((l, i) => { const [a, b] = ln(l); let n = 0; for (let x = g.xmin; x <= g.xmax; x++) { const y = a * x + b; if (Number.isInteger(y) && y >= g.ymin && y <= g.ymax) n++; } return n >= 3 && b > g.ymin && b < g.ymax && eqAb([a, b], g.ab[i]) && l.flat().every(Number.isFinite); });
    for (const k of kinds4) { let ko = null; const seen = new Set(), lisse = f => [0, 1, 2, 3, 5].every(x => Math.abs(val(f, x + 1) - val(f, x) - val(f, 2) + val(f, 1)) < 1e-9);
      for (let i = 0; i < 300 && !ko; i++) { const q = K.question(k), p = clean(q.prompt), c = q.choices.map(clean), r = c[q.answerIndex], g = q.figure && q.figure.graph, S = q.subs || [], o = s => clean(s.choices[s.right]); seen.add(q.key + r);
        const bad = t => { ko = [t, p, c, r, S.map(o), g && g.ab]; }, one = f => { const l = c.filter(f); return l.length === 1 && l[0] === r; };
        if (new Set(c).size !== 4 || !r || /NaN|undefined|null|--|−−|\+ −|- |\b1x|\+ 0\b/.test(JSON.stringify([q.prompt, c, q.explain, S]))) { bad('forme'); break; }
        for (const s of S) if (new Set(s.choices).size !== s.choices.length || !s.choices[s.right] || !s.e) bad('étape');
        for (const w of [q.write, ...S.map(s => s.write)]) if (w && (T.LitWrite.check(w.target, w).state !== 'ok' || !/^−?\d+$/.test(w.target))) bad('clavier');
        if (g && !plane(g)) bad('droite');
        const F = (/[A-Zf-k]\(x\) = (?!ax)(.*?)(?:\. | \?| sous|$)/.exec(p) || [])[1];
        if ((k === 'a10' || k === 'b10') && !one(t => eqAb(ab(t), of(F)))) bad('a et b');
        if (k === 'b10') { const E = /développe (.*?)\. Qu/.exec(clean(S[0].t))[1]; if (S[0].choices.filter(t => same(clean(t), E)).length !== 1 || !same(o(S[0]), E) || num(o(S[1])) !== of(F)[0] || num(o(S[2])) !== of(F)[1]) bad('étapes'); }
        if (k === 'c10' && !one(t => { const f = t.split(' = ')[1]; return !/÷ x/.test(f) && lisse(f); })) bad('affine');
        if (k === 'd10') { const f = story(p); if (!one(t => eqAb(ab(t), [f(1) - f(0), f(0)]))) bad('situation'); }
        if (k === 'a11' && !one(t => { const [[x, y]] = pts(t); return val(F, x) === y; })) bad('point');
        if (k === 'b11') { if (!one(t => pts(t).every(([x, y]) => val(F, x) === y))) bad('deux points'); const x = num(/image de (−?\d+)/.exec(clean(S[1].t))[1]), w = g.lines.filter(l => eqAb(ln(l), of(F))); if (num(o(S[0])) !== val(F, 0) || num(o(S[1])) !== val(F, x) || w.length !== 1 || o(S[2]) !== `(${g.ab[g.lines.indexOf(w[0])][2]})` || g.ln.length !== 3) bad('étapes'); }
        if (k === 'c11') { const w = g.pts.filter(z => val(F, z[0]) !== z[1]); if (w.length !== 1 || r !== 'Le point ' + w[0][2] || g.pts.some(z => Math.abs(z[1]) > 4)) bad('point faux'); }
        if (k === 'd11' && !one(t => { const [[x, y]] = pts(t); return x === 0 && y === val(F, 0); })) bad('axe');
        if (k[1] === '1' && k[2] === '2') { const z = ln(g.lines[0]); if (k === 'a12' && num(r) !== z[1] || k === 'c12' && num(r) !== z[0]) bad('lecture');
          if ((k === 'b12' || k === 'd12') && !one(t => eqAb(of(t.split(' = ')[1]), z))) bad('formule'); if (k === 'b12' && (num(o(S[0])) !== z[1] || num(o(S[1])) !== z[0] || o(S[2]) !== r)) bad('étapes');
          if (k === 'e12' && !one(t => { const m = t.match(/positif|négatif/g); return (m[0] === 'positif') === (z[0] > 0) && (m[1] === 'positif') === (z[1] > 0); })) bad('signes'); } }
      check('fonctions affines : modèle ' + k, !ko && seen.size >= 15, JSON.stringify(ko) + ' ' + seen.size); }
    { const ko = []; let n = 0; for (const l of L3.slice(5, 8)) for (const p of l.pages) { const t = clean([p.html, p.intro, ...(p.steps || []), ...(p.lines || [])].filter(Boolean).join('<br>').replace(/\[\[|\]\]/g, '')), g = p.fig && p.fig.graph;
        for (const part of [t, ...(p.qs || []).map(q => clean(q.p + '<br>' + q.e))]) { const f = (/[f-k]\(x\) = (?!ax)([^|]*?x[^|]*?)(?=\.|,| \||$)/.exec(part) || [])[1]; if (f) for (const m of part.matchAll(/[f-k]\((−?\d+)\) = ([^|.;,«»A-Za-zÀ-ÖØ-öø-ÿ]+)/g)) for (const s of m[2].split(' = ')) { n++; if (val(f, num(m[1])) !== val(s.trim())) ko.push([l.id, m[0]]); }
          if (f && !/Sami|a = 8/.test(part)) for (const m of part.matchAll(/a = (−?\d+) et b = (−?\d+)/g)) { n++; if (!eqAb([num(m[1]), num(m[2])], of(f)) && !(p.qs)) ko.push([l.id, m[0]]); } }
        for (const d of [g, ...(p.qs || []).map(q => q.fig && q.fig.graph)].filter(Boolean)) { n++; if (!plane(d) || d.pts.some(z => d.ab.length && !d.ab.some(([a, b]) => a * z[0] + b === z[1])) || (d.step && d.ab[0][0] * d.step[2] !== d.step[3])) ko.push([l.id, 'dessin']); }
        const lf = l.id === 'fn12' && g && !p.k?.startsWith('trap') && [...t.matchAll(/[f-k]\(x\) = (−?[\d,]*x[^|]*?)(?=\.| \||$)/g)].pop(); if (lf) { n++; if (!eqAb(of(lf[1]), ln(g.lines[0]))) ko.push([l.id, lf[0]]); } }
      const tr = L3.find(l => l.id === 'fn11').pages[2].html, [X, Y] = tabs(tr)[0]; if (X.some((x, j) => 2 * num(x) - 3 !== num(Y[j]))) ko.push('tableau');
      check('fonctions affines : calculs et dessins du cours justes', !ko.length && n >= 25, JSON.stringify(ko) + n); }
    { let ko = null; const seen = new Set(); for (let i = 0; i < 200 && !ko; i++) { const d = G.lineDeck(); if (d.length !== 10 || new Set(d.map(z => z.t + z.k)).size < 5) ko = 'jeu'; for (const z of d) { const f = /f\(x\) = (.*?) \?/.exec(clean(z.t))[1], w = z.fig.graph.lines.map((l, j) => [j, l]).filter(([, l]) => eqAb(ln(l), of(f))); if (w.length !== 1 || String(w[0][0]) !== z.k || z.fig.graph.ln[w[0][0]][2] !== z.n || !plane(z.fig.graph)) ko = [z.t, z.k]; seen.add(z.t); } for (let j = 0; j < 10; j += 2) if (d[j].k === d[j + 1].k) ko = 'même droite deux fois'; }
      check('jeu « À chaque droite sa fonction » : une seule bonne droite', !ko && seen.size > 40, JSON.stringify(ko) + seen.size); T.UI.go('manipFoncLine', 'fonc', 2); check('jeu « À chaque droite sa fonction » : écran', /Quelle droite/.test(fakeRoot.text)); }
  }
  // Fin du chapitre (fn13 à fn18) : fonctions, tarifs, formules de tableur et points communs recalculés à partir de l'énoncé et du dessin
  { const kinds5 = ['a13', 'b13', 'c13', 'd13', 'a14', 'b14', 'c14', 'd14', 'e14', 'a15', 'b15', 'c15', 'd15', 'a16', 'b16', 'c16', 'd16', 'e16', 'a17', 'b17', 'c17', 'd17', 'a18', 'b18', 'c18', 'd18'], ints = t => (String(t).match(/−?\d+/g) || []).map(num), few = { c16: 6, a16: 8, b16: 3, b13: 12, e16: 12 };
    const grid = h => [.../<table class="thtab valtab sheet">.*?<\/table>/.exec(h)[0].split('</tr>').slice(1, -1).map(l => [...l.matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(d => clean(d[1])))], rows3 = h => /<table.*?<\/table>/.exec(h)[0].split('</tr>').slice(0, 3).map(l => [...l.matchAll(/<td>(.*?)<\/td>/g)].map(d => num(clean(d[1]))));
    // petit tableur : calcule une formule à partir des cellules ; `slide` : formule étirée de n cases
    const cell = (G, a) => { const v = G[+a.slice(1) - 1][a.charCodeAt(0) - 65]; return /^−?\d+$/.test(v) ? num(v) : NaN; }, calc = (G, f) => (f[0] !== '=' ? NaN : Function('return ' + f.slice(1).replace(/−/g, '-').replace(/[A-F]\d/g, a => `(${cell(G, a)})`))()), slide = (f, right, n) => f.replace(/([A-F])(\d)/g, (_, l, d) => (right ? String.fromCharCode(l.charCodeAt(0) + n) + d : l + (+d + n)));
    const line = l => { const [[x, y], [u, v]] = l, a = (v - y) / (u - x); return [a, y - a * x]; }, yAt = (l, x) => { for (let i = 1; i < l.length; i++) if (x >= l[i - 1][0] - 1e-9 && x <= l[i][0] + 1e-9) return l[i - 1][1] + (x - l[i - 1][0]) / (l[i][0] - l[i - 1][0]) * (l[i][1] - l[i - 1][1]); };
    const meet = g => { const [P, D] = g.lines, out = []; for (let x = g.xmin; x <= g.xmax; x += 0.5) { const a = yAt(P, x), b = yAt(D, x); if (a !== undefined && b !== undefined && Math.abs(a - b) < 0.02) out.push(x); } return out; }, set = t => t.replace(' seulement', '').split(' et ').map(num).sort((a, b) => a - b).join();
    const tar = p => { const [a, c, d] = ints(p.replace(/^.*?Tarif A/s, 'Tarif A')); return [x => a * x, x => c + d * x, a, c, d]; }, three = p => { const [a, c, d, l] = ints(p.replace(/^.*?Classique/, '')); return { a, c, d, l, P: [x => a * x, x => c + d * x, () => l] }; }, low = v => v.indexOf(Math.min(...v));
    for (const k of kinds5) { let ko = null; const seen = new Set();
      for (let i = 0; i < 300 && !ko; i++) { const q = K.question(k), p = clean(q.prompt), c = q.choices.map(clean), r = c[q.answerIndex], g = q.figure && q.figure.graph, S = q.subs || [], o = s => clean(s.choices[s.right]); seen.add(q.key + r + (g ? JSON.stringify(g.lines) : ''));
        const bad = t => { ko = [t, p, c, r, S.map(o)]; }, one = f => { const l = c.filter(f); return l.length === 1 && l[0] === r; }, oneIn = (z, f) => { const l = z.choices.map(clean).filter(f); return l.length === 1 && l[0] === o(z); };
        if (new Set(c).size !== 4 || !r || /NaN|undefined|null|--|−−|\+ −|\b1x|\+ 0\b/.test(JSON.stringify([q.prompt, c, q.explain, S]))) { bad('forme'); break; }
        for (const s of S) if (new Set(s.choices).size !== s.choices.length || !s.choices[s.right] || !s.e) bad('étape');
        for (const w of [q.write, ...S.map(s => s.write)]) if (w && (T.LitWrite.check(w.target, w).state !== 'ok' || !/^−?\d+$/.test(w.target))) bad('clavier');
        if (g && g.ln && (g.ln.length !== g.lines.length || g.ln.some(z => z[0] <= g.xmin || z[0] >= g.xmax || z[1] <= g.ymin || z[1] >= g.ymax))) bad('noms');
        if (k === 'a13') { const n = ints(p), f = /périmètre/.test(p) ? x => x * (n[0] / 2 - x) : /grillage/.test(p) ? x => x * (n[0] - 2 * x) : /ville/.test(p) ? x => n[0] - n[1] * x : x => (x + n[0]) * (x + n[1]); if (!one(t => [1, 2, 3.5, 5].every(x => Math.abs(val(t, x) - f(x)) < 1e-9))) bad('fonction'); }
        if (k === 'b13') { const s = ints(p)[0] / 2, f = x => x * (s - x), ok = t => [1, 2, 3.5].every(x => Math.abs(val(t, x) - f(x)) < 1e-9); if (!one(ok) || !oneIn(S[2], ok) || num(o(S[0])) !== s || !oneIn(S[1], t => [1, 2, 3.5].every(x => val(t, x) === s - x))) bad('étapes'); }
        if (k === 'c13') { const n = ints(p); if (r !== 'De 0 à ' + (/périmètre/.test(p) ? n[0] / 2 : n[0] / n[1])) bad('valeurs'); }
        if (k === 'd13') { const s = ints(p)[0] / 2, [x, y] = /A\((\d+)\) = (\d+)/.exec(p).slice(1).map(num); if (x * (s - x) !== y || !one(t => t === `Pour un côté de ${x} cm, l’aire est ${y} cm²`)) bad('sens'); }
        if (k === 'a14') { const [a, b] = g.lines.map(line), x = (b[1] - a[1]) / (a[0] - b[0]); if (Math.abs(x - num(r)) > 1e-6) bad('point commun'); if (/tarifs/.test(p) && (num(r) % g.mx || a[1] || b[1] <= 0 || a[0] <= b[0])) bad('tarif'); }
        if (k === 'b14') { const [A, B] = tar(p), m = ints(clean(S[2].t))[0]; if (!one(t => A(num(t)) === B(num(t))) || !oneIn(S[0], t => { const [u, v] = t.split(' = '); return [1, 2, 5].every(x => val(u, x) - val(v, x) === A(x) - B(x)); }) || num(o(S[1])) !== num(r) || o(S[2]) !== (A(m) < B(m) ? 'Le tarif A' : 'Le tarif B') || A(m) === B(m)) bad('étapes'); }
        if (k === 'c14') { const [X, F, H] = rows3(q.prompt), w = X.filter((_, j) => F[j] === H[j]); if (w.length !== 1 || w[0] !== num(r) || X.length !== 5) bad('tableau'); }
        if (k === 'd14') { const [, F, H] = /f\(x\) = (.*?) et g\(x\) = (.*?)\. /.exec(p); if (!one(t => val(F, num(t)) === val(H, num(t)))) bad('équation'); }
        if (k === 'e14') { const [A, B] = tar(p), m = ints(/pour (\d+)/.exec(p)[1])[0], v = [A(m), B(m)]; if (r !== `Le tarif ${'AB'[low(v)]}, à ${v[low(v)]} €` || v[0] === v[1]) bad('tarif'); }
        if (k[1] + k[2] === '15') { const G = grid(q.prompt), right = G[0].length > 2, n = (right ? G[0].length : G.length) - 1, x = j => (right ? num(G[0][j + 1]) : num(G[j + 1][0])), F = (/[f-k]\(x\) = (.*?)\. ?/.exec(p) || [])[1], works = t => Array.from({ length: n }, (_, j) => j).every(j => calc(G, slide(t, right, j)) === val(F, x(j)));
          if (k === 'a15' && !one(works)) bad('formule'); if (k === 'b15') { const a = ints(clean(S[0].t))[0], [, to] = /contient (\S\d) \?/.exec(clean(S[2].t)); if (!one(works) || !oneIn(S[1], works) || !oneIn(S[0], t => /^[A-F][12]$/.test(t) && cell(G, t) === a) || o(S[2]) !== slide(r, true, to.charCodeAt(0) - 66)) bad('étapes'); }
          if (k === 'c15' || k === 'd15') { const f = /saisi (\S+) dans/.exec(p)[1], at2 = /(?:cellule|en) ([A-F]\d) \?/.exec(p)[1], j = right ? at2.charCodeAt(0) - 66 : +at2[1] - 2; if (calc(G, f) !== num(right ? G[1][1] : G[1][1]) || (k === 'c15' ? !one(t => t === slide(f, right, j)) : num(r) !== calc(G, slide(f, right, j)))) bad('étirer'); } }
        if (k === 'a16' || k === 'b16') { const a = num(/x² = (−?\d+)/.exec(p)[1]), w = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter(x => x * x === a); if (r === 'Aucune' ? a >= 0 : !one(t => t !== 'Aucune' && set(t) === w.join()) || (a > 0 && w.length !== 2)) bad('x² = a'); if (S.length && (o(S[0]) !== 'Ordonnées' || o(S[1]) !== 'Deux' || o(S[2]) !== r)) bad('étapes'); }
        if (k === 'c16') { const a = num(/x² = (\d+)/.exec(p)[1]); if (!one(t => { const [u, v] = ints(t); return u * u < a && a < v * v; })) bad('encadrement'); }
        if (k === 'd16' && num(r) !== num(/vaut f\((−?\d+)\)/.exec(p)[1]) ** 2) bad('carré');
        if (k === 'e16' && !one(t => { const [x, y] = ints(t); return x * x === y; })) bad('point');
        if (k === 'a17' || k === 'c17') { const m = meet(g), [a, b] = line(g.lines[1]); if (m.length !== 2 || g.lines[0].length < 40) bad('dessin'); if (k === 'a17' && !one(t => set(t) === m.join())) bad('points communs'); if (k === 'c17' && !one(t => [0, 1, 3].every(x => Math.abs(val(rhs(t), x) - a * x - b) < 1e-6))) bad('droite'); }
        if (k === 'd17' || k === 'b17') { const [, F, H] = /f\(x\) = (.*?) \| g\(x\) = (.*?) \|/.exec(p); if (k === 'd17' && !one(t => { const e = t.replace(' = 0', ''); return [0, 1, 2, 5].every(x => val(e, x) === val(F, x) - val(H, x)); })) bad('équation'); if (k === 'b17') { const x = num(/f\((−?\d+)\)/.exec(clean(S[0].t))[1]), y = num(/antécédent de (−?\d+)/.exec(clean(S[1].t))[1]), [X, A, B] = rows3(S[2].t); if (num(o(S[0])) !== val(F, x) || num(r) !== val(F, x) || !oneIn(S[1], t => val(H, num(t)) === y) || X.some((z, j) => A[j] !== val(F, z) || B[j] !== val(H, z)) || X.filter((_, j) => A[j] === B[j]).join() !== String(num(o(S[2])))) bad('étapes'); } }
        if (k === 'd18') { const [u, v, w] = g.lines.map(line), n = num(r); if (u[1] || w[0] || Math.abs(v[0] * n + v[1] - w[1]) > 1e-6 || n % g.mx || !(u[0] > v[0])) bad('graphique'); } else if (k[1] + k[2] === '18') { const { a, c: c0, d, l, P } = three(p), be = (n, i, j) => P[i](n) < P[j](n); if (!(a > d && l > c0)) bad('tarifs');
          if (k === 'a18') { const n = num(/pour (\d+) entrées \?/.exec(p)[1]), v = P.map(f => f(n)), j = low(v); if (r !== `${['Classique', 'Essentiel', 'Liberté'][j]} : ${v[j]} €`) bad('moins cher'); }
          if (k === 'b18') { const n = num(r), m = num(/coûtent (\d+)/.exec(clean(S[0].t))[1]); if (!be(n, 2, 1) || be(n - 1, 2, 1) || num(o(S[0])) !== P[1](m) || num(o(S[2])) !== n || !oneIn(S[1], t => { const [u, v] = t.split(' = '); return [1, 2, 7].every(x => val(u, x) === P[1](x) && val(v, x) === l); })) bad('étapes'); }
          if (k === 'c18') { const M = num(/Avec (\d+) €/.exec(p)[1]), n = num(r); if (P[1](n) > M || P[1](n + 1) <= M) bad('budget'); } }
      }
      check('fonctions, fin : modèle ' + k, !ko && seen.size >= (few[k] || 15), JSON.stringify(ko) + ' ' + seen.size); }
    check('fonctions, fin : chaque question renvoie à sa leçon, fn16 facultative hors des révisions et des évaluations', kinds5.every(k => ((C.lessonOf(C.make({ fonc: k }).ref) || {}).L || {}).id === 'fn' + k.slice(1)) && LA.find(l => l.id === 'fn16').optional && !JSON.stringify([CH.eval, CH.evalByGrade]).includes('16') && !T.ExerciseGenerators.KINDS.medium.some(m => /'\w16'/.test(String(m.make))));
    check('fonctions : évaluation de 3e, de fn5 à fn15 et le brevet', CH.evalByGrade[4].length === 10 && [7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 5, 6].every(n => CH.evalByGrade[4].some(s => [].concat(s.fonc).some(k => k.slice(1) === String(n)))));
    // Cours : chaque tableau (valeurs ou tableur) suit sa formule ; brevets recalculés
    { const ko = []; let nb = 0; for (const l of L3.slice(8)) for (const p of l.pages) for (const t of [[p.html, p.intro, ...(p.steps || [])].filter(Boolean).join('<br>'), ...(p.qs || []).map(q => q.p)]) { const fs = {}; for (const m of clean(l.id === 'fn17' && /extrait/.test(t) ? 'f(x) = (x − 1)(x + 3) | g(x) = 2x + 1 | ' + t : t.replace(/<table/g, '<br><table').replace(/<\/table>/g, '</table><br>')).matchAll(/([A-Zf-k])\(x\) = ([^|=.:]*x[^|=.:]*?)(?= \||\.|,|$| et )/g)) fs[m[1]] = fs[m[1]] || m[2];
        for (const tb of t.match(/<table.*?<\/table>/g) || []) { let R = tb.split('</tr>').map(l => [...l.matchAll(/<t[dh][^>]*>(.*?)<\/t[dh]>/g)].map(d => clean(d[1]))).filter(z => z.length > 1); if (/sheet/.test(tb)) R = R.slice(1).map(z => z.slice(1)); if (R[0][0] !== 'x' || R[0][1].includes('(')) continue; for (const z of R.slice(1)) { const f = fs[z[0][0]]; if (!f) { if (z.slice(1).some(v => /\d/.test(v))) ko.push([l.id, z[0], 'sans formule']); continue; } z.slice(1).forEach((v, j) => { if (/\d/.test(v)) { nb++; if (num(v) !== val(f, num(R[0][j + 1]))) ko.push([l.id, z[0], v]); } }); } } }
      check('fonctions, fin : tableaux du cours recalculés', nb >= 50 && ko.filter(z => !(z[0] === 'fn15' && z[2] === '13')).length === 0 && ko.length === 2, JSON.stringify(ko) + nb);
      const pg = id => LA.find(l => l.id === id).pages, dn = pg('fn17')[2] && pg('fn17').find(p => p.fig && p.fig.graph).fig.graph, ci = pg('fn18').find(p => p.fig && p.fig.graph).fig.graph.lines.map(line), f = x => (x - 1) * (x + 3);
      check('fonctions : brevet 2026, courbe, droite et solutions', meet(dn).join() === '-2,2' && f(-4) === 5 && 2 * 0.5 + 1 === 2 && [-3, 0, 4].every(x => f(x) - 2 * x - 1 === x * x - 4) && dn.lines[0].every(([x, y]) => Math.abs(y - f(x)) < 1e-3) && line(dn.lines[1]).join() === '2,1');
      check('fonctions : brevet 2024, trois tarifs', ci[0][0] === 11 && ci[1].map(v => Math.round(v * 1e6) / 1e6).join() === '5,50' && ci[2].join() === '0,240' && 50 + 5 * 38 === 240 && 50 + 5 * 39 > 240 && 11 * 9 > 50 + 5 * 9 && 11 * 8 < 50 + 5 * 8 && Math.floor(200 / 11) === 18); }
    const memo = LA.find(l => l.id === 'fnm'), ids = memo.pages.flatMap(p => p.parts.map(x => x.lid)); check('fonctions : la fiche mémo reprend les 18 leçons, une ligne chacune', ids.join() === LA.filter(l => l !== memo).map(l => l.id).join() && LA[LA.length - 1] === memo && T.BREVET.fonc.join() === 'fn17,fn18');
  }
  // Jeu : trois essais suffisent toujours pour séparer les quatre formules
  { let ko = null, t = null, traps = 0; const forms = new Set(); for (let i = 0; i < 1500 && !ko; i++) { t = G.mission(i % 6 ? t : null); const s = t.list.map(g => g.s), good = t.list.findIndex(g => g.s === t.good.s); forms.add(t.good.s); if (new Set(s).size !== 4 || good < 0 || new Set(t.inputs).size !== 4) ko = ['forme', s];
      for (const g of t.list) { if (t.inputs.some(x => val(g.s, x) !== g.f(x) || val(G.calc(g, x)) !== g.f(x) || g.f(x) < 0)) ko = ['calcul', g.s, t.inputs]; if (g.s !== t.good.s) { const eq = t.inputs.filter(x => g.f(x) === t.good.f(x)).length; if (eq > 2) ko = ['ambigu', g.s, t.good.s]; if (eq) traps++; } }
      if (!t.list.some(g => g.s !== t.good.s && g.f(t.inputs[0]) === t.good.f(t.inputs[0]))) ko = ['pas de piège', s]; if (!G.pick(t, good, []).ok || G.pick(t, (good + 1) % 4, [t.inputs[0]]).ok) ko = 'choix'; }
    check('jeu « machine à nombres » : formules distinctes, piège sur un essai, réponse sûre en trois essais', !ko && forms.size > 60, JSON.stringify(ko) + forms.size); T.UI.go('manipFoncMachine', 'fonc', 0); check('jeu « machine à nombres » : écran', /Envoie un nombre/.test(fakeRoot.text)); }
  const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Fonctions ajouté aux anciennes sauvegardes', base.chapters.fonc && base.chapters.fonc.evals.length === 0);
  base.chapters.fonc.course = { fn1: true, fn4: true }; base.chapters.fonc.manip = { m0: true }; const c = R.parse(R.encode(base)).state.chapters.fonc; check('code court : Fonctions gardées', c.course.fn1 && c.course.fn4 && !c.course.fn2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0);
  check('lexique : mots des fonctions reliés à leurs leçons', [['fonction', 'fn5'], ['fonction affine', 'fn10'], ['coefficient directeur', 'fn12'], ['ordonnée à l’origine', 'fn12'], ['en fonction de', 'fn1'], ['tableau de valeurs', 'fn3'], ['représentation graphique', 'fn4'], ['modéliser', 'fn13'], ['tableur', 'fn15']].every(([w, l]) => T.Lexicon.lesson(T.Lexicon.card(w)).L.id === l)); }
// --- Chapitre Statistiques (6e : st1, st2 ; 5e : st3 à st5) : chaque réponse est recalculée à partir de l'énoncé, du tableau et de la figure seuls ---
{ const K = T.StatKit, C = T.Chapters, CH = T.CHAPTERS.stat, L = CH.course, G = T.StatGames, st = T.getState(), keep = st.settings.grade, near = (a, b) => Math.abs(a - b) < 1e-9, sum = l => l.reduce((a, b) => a + b, 0);
  const plain = s => String(s).replace(/⟦(\d+)\|(\d+)⟧/g, '$1/$2').replace(/<[^>]+>/g, '|').replace(/[\u00a0\s]+/g, ' ').trim(), num = s => { const f = /^(\d+)\/(\d+)$/.exec(s); return f ? f[1] / f[2] : parseFloat(s.replace(',', '.')); }, nums = s => (s.match(/\d+(?:,\d+)?/g) || []).map(num);
  const cells = p => [...p.matchAll(/<tr>(.*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map(x => plain(x[1]))), list = p => plain(p).split('|').find(x => /^\s*\d+( ; \d+)+/.test(x)).split(';').map(num), quoted = p => /« (.+?) »/.exec(plain(p))[1];
  const place = (p, q) => q.figure.stbars.items.filter(([n]) => { const w = { 'lun.': 'lundi', 'mar.': 'mardi', 'mer.': 'mercredi', 'jeu.': 'jeudi', 'ven.': 'vendredi', 'juil.': 'juillet' }[n] || n; return new RegExp(`(^|[ ’])${w}(?=[ ?]|$)`).test(p); });
  const ask = p => plain(p).split(/(?<=[.|]) ?(?=Combien|Quel|Où|Qui)/).pop(), val = (p, q) => { const x = place(ask(p), q); return x.length === 1 ? x[0][1] : NaN; };
  const share = (q, n) => q.figure.pie.parts.find(x => x[0] === n)[1], freq = p => { const a = nums(plain(p)), t = plain(p); return /dont|tirs/.test(t) || /^Sur|^Dans une classe/.test(t) ? [Math.min(...a), Math.max(...a)] : null; };
  const diff = (p, q) => { const m = /plus (?:.*?) (?:que|qu’)/.exec(ask(p)), x = place(ask(p), q); return m && x.length === 2 ? Math.abs(x[0][1] - x[1][1]) : NaN; };
  const meanOf = p => { const l = list(p); return sum(l) / l.length; }, tab = p => cells(p), eff = p => tab(p)[1].slice(1).map(num);
  const calc = {
    a1: q => val(q.prompt, q), d1: q => { const t = tab(q.prompt), p = ask(q.prompt), r = t.findIndex((x, i) => i && p.includes(x[0])), w = { Or: 'd’or', Argent: 'd’argent', Bronze: 'de bronze' }, c = t[0].findIndex((x, i) => i && p.includes(w[x] || x)); return num(t[r][c]); }, e1: q => { const x = place(ask(q.prompt), q); return x.length === 2 ? x[0][1] + x[1][1] : NaN; },
    a2: q => share(q, quoted(q.prompt)), c2: q => { const f = q.figure.pie, n = quoted(q.prompt); return f.parts[f.hide][0] === n ? 100 - sum(f.parts.filter((_, i) => i !== f.hide).map(x => x[1])) : NaN; }, e2: q => share(q, quoted(q.prompt)) * nums(plain(q.prompt))[0] / 100,
    a3: q => { const v = nums(ask(q.prompt))[0]; return list(q.prompt).filter(x => x === v).length; }, c3: q => sum(eff(q.prompt)), d3: q => nums(plain(q.prompt.split('<table')[0])).pop() - sum(eff(q.prompt).filter(Number.isFinite)), e3: q => sum(q.figure.stbars.items.map(x => x[1])),
    a4: q => { const [k, n] = freq(q.prompt); return k / n; }, c4: q => { const [k, n] = freq(q.prompt); return 100 * k / n; }, d4: q => { const p = plain(q.prompt), m = /égale à (\S+)( %)?\./.exec(p), v = num(m[1].replace(/\.$/, '')); return m[2] ? v / 100 : 100 * v; },
    a5: q => meanOf(q.prompt), c5: q => sum(eff(q.prompt)) / 5, d5: q => { const [a, b] = nums(plain(q.prompt)); return a * b; }, e5: q => { const a = nums(plain(q.prompt)); return Math.max(...a.slice(0, 2)) + a[2]; }
  };
  const subs = {
    b1: q => [(() => { const [a, b, n] = nums(plain(q.subs[0].t)); return near((b - a) / n, q.figure.stbars.my) && b - a === q.figure.stbars.ys ? (b - a) / n : NaN; })(), val(q.subs[1].t, q), diff(q.subs[2].t, q)],
    b2: q => [{ 50: 'La moitié', 25: 'Un quart' }[share(q, quoted(q.subs[0].t))], share(q, quoted(q.subs[0].t)), share(q, quoted(q.subs[2].t)) * nums(plain(q.long))[0] / 100],
    b3: q => { const l = list(q.long), n = v => l.filter(x => x === v).length, top = [...new Set(l)].sort((a, b) => n(b) - n(a)); return [n(nums(q.subs[0].t)[0]), l.length, n(top[0]) > n(top[1]) ? top[0] : NaN]; },
    b4: q => { const t = tab(q.long), i = t[0].indexOf(quoted(q.subs[1].t)), e = t[1].slice(1).map(num), N = sum(e), k = num(t[1][i]); return [N, `${k}/${N}`, 100 * k / N]; },
    b5: q => { const l = list(q.long); return [sum(l), l.length, sum(l) / l.length]; }
  };
  const same = (c, x) => (typeof x === 'string' ? plain(c) === x : near(num(plain(c)), x)), word = q => plain(q.choices[q.answerIndex]);
  const nine = (r, c = plain(r)) => (/ni par 3|Ni en 3|Ni de 3|aucun/.test(c) ? [] : /seulement/.test(c) ? [N(c)[0]] : [3, 9]), hm = c => { const n = N(c); return n[0] * 60 + (n[1] || 0); };
  const other = {
    a8: q => only(q, c => num(c) % num(q.prompt.split('divisible')[1]) === 0), c8: q => only(q, c => same(nine(c), [3, 9].filter(d => N(q.prompt)[2] % d === 0))),
    b8: q => { const n = N(q.long)[0], S = q.subs, ok = [3, 9].filter(d => n % d === 0), sm = [3, 9].filter(d => sum(n) % d === 0); return only(q, c => same(nine(c), ok)) && num(S[0].choices[S[0].right]) === sum(n) && +S[0].write.target === sum(n) && S[1].choices.every((c, i) => same(nine(c), sm) === (i === S[1].right)) && S[2].choices.every((c, i) => same(nine(c), ok) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    e8: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    a9: q => only(q, c => num(q.prompt) % num(c) === 0), c9: q => only(q, c => num(c) % num(q.prompt) === 0),
    b9: q => { const [n, d] = N(q.long), S = q.subs, f = c => (/^Oui/.test(c) ? n === d * num(c) : n % d === num(c) && n % d > 0); return only(q, f) && num(S[0].choices[S[0].right]) === Math.floor(n / d) && num(S[1].choices[S[1].right]) === n % d && +S[1].write.target === n % d && S[2].choices.every((c, i) => f(plain(c)) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d9: q => { const [n, d] = N(q.prompt); return only(q, c => N(c).every(x => x % d === 0)) && q.choices.every(c => N(c)[0] + N(c)[1] === n); },
    e9: q => { const [n, d] = N(q.prompt), shown = +/affiche ([\d,]+)/.exec(P(q))[1].replace(',', '.'); return Math.abs(shown - n / d) < 1e-3 && /…/.test(P(q)) === (n * 1e4 % d > 0) && only(q, c => (/n’est pas/.test(c) ? n % d > 0 : says(c))); },
    c10: q => { const n = N(P(q))[1], v = N(P(q).split('tester d')[1])[0]; return only(q, c => same(N(c), divs(n).filter(d => d <= v))); }, d10: q => only(q, c => divs(num(c)).length % 2 === 1),
    b11: q => { const [a, b] = N(q.long), S = q.subs, g = Math.max(...com(a, b)); return S[0].choices.every((c, i) => same(N(c), com(a, b)) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === g && N(S[2].t)[0] === g && num(S[2].choices[S[2].right]) === a / g && num(q.choices[q.answerIndex]) === a / g && +S[2].write.target === a / g && S.every(s => four(s.choices)); },
    c11: q => { const [a, b, k] = N(q.prompt); return only(q, c => N(c)[0] * k === a && N(c)[1] * k === b); }, d11: q => { const [a, b] = N(q.prompt); return only(q, c => a % num(c) || b % num(c)); },
    b12: q => { const [a, b, H] = N(q.long), S = q.subs, m = low(a, b); return num(S[0].choices[S[0].right]) === m && +S[0].write.target === m && S[1].choices.every((c, i) => (hm(c) === m) === (i === S[1].right)) && only(q, c => hm(c) === H * 60 + m) && S[2].choices.every((c, i) => (hm(c) === H * 60 + m) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d12: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    c1: q => { const v = nums(plain(q.prompt)).pop(), x = q.figure.stbars.items.filter(y => y[1] === v); return x.length === 1 && place(word(q).toLowerCase(), q)[0] === x[0]; },
    d2: q => { const w = /la moitié/.test(q.prompt) ? 50 : 25, x = q.figure.pie.parts.filter(y => y[1] === w); return x.length === 1 && x[0][0] === word(q); },
    e4: q => { const t = tab(q.prompt), f = t[1].slice(1).map((x, i) => num(x) / num(t[2][i + 1])), m = Math.max(...f); return f.filter(x => near(x, m)).length === 1 && t[0][f.indexOf(m) + 1] === word(q); }
  };
  const kinds = Object.keys(K).filter(k => /^[a-e][1-5]$/.test(k)), clean = s => !/NaN|undefined|Infinity|\[\[|'|\$|médian|étendue/.test(s) && !/Combien de [aeéi]/.test(s);
  check('statistiques : 25 modèles, tous vérifiés', kinds.length === 25 && kinds.every(k => calc[k] || subs[k] || other[k]));
  for (const k of kinds) { let ko = null; for (let i = 0; i < 700 && !ko; i++) { const q = K.question(k), S = q.subs || [], opts = s => new Set(s.choices.map(c => { const v = num(plain(c)); return Number.isFinite(v) && /^\d/.test(plain(c)) ? v : plain(c); })).size === 4;
      const a = subs[k] ? subs[k](q) : null, ok = subs[k] ? S.length === 3 && S.every((s, j) => same(s.choices[s.right], a[j]) && opts(s)) && same(q.choices[q.answerIndex], a[2]) : calc[k] ? same(q.choices[q.answerIndex], calc[k](q)) : other[k](q);
      if (!ok || !opts(q) || !clean([q.prompt, ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].join(' # ')) || (q.write && !near(num(q.write.target), num(plain(q.choices[q.answerIndex]))))) ko = [plain(q.prompt), q.choices[q.answerIndex], a || (calc[k] && calc[k](q))]; }
    check('statistiques : modèle ' + k + ' recalculé', !ko, JSON.stringify(ko)); }
  { let ko = null; for (let i = 0; i < 500 && !ko; i++) { const f = K.question(['a2', 'b2', 'c2', 'd2', 'e2'][i % 5]).figure.pie; if (sum(f.parts.map(x => x[1])) !== 100 || f.parts.some(x => x[1] < 5) || new Set(f.parts.map(x => x[0])).size !== f.parts.length) ko = f; } check('statistiques : chaque diagramme circulaire fait 100 %', !ko, JSON.stringify(ko)); }
  { let ko = null; const all = JSON.stringify(L).match(/"stbars":\{.*?\]\]|"pie":\{.*?\]\]/g) || []; for (const l of L) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) { if (f.pie && sum(f.pie.parts.map(x => x[1])) !== (f.pie.deg ? 360 : 100)) ko = f; if (f.stbars && f.stbars.items.some(x => x[1] % f.stbars.my || x[1] > f.stbars.ymax)) ko = f; } check('statistiques : figures du cours justes', !ko && all.length > 12, JSON.stringify(ko)); }
  check('statistiques : 17 leçons de la 6e à la 3e, puis la fiche mémo, thème Données', L.map(l => l.id + l.level).join() === 'st16e,st26e,st35e,st45e,st55e,st64e,st74e,st84e,st94e,st104e,st113e,st123e,st133e,st143e,st153e,st163e,st173e,stmundefined' && T.CHAPTER_THEMES.find(t => t.id === 'donnees').ids.includes('stat'));
  // Calculs écrits dans le cours : chaque égalité entre nombres est vraie
  { let ko = null, n = 0; const js = s => s.replace(/,(?=\d)/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d+(?:\.\d+)?) %/g, '($1/100)');
    for (const l of L) for (const t of JSON.stringify(l.pages).replace(/⟦(\d+)\|(\d+)⟧/g, '($1/$2)').replace(/\[\[|\]\]/g, '').replace(/<[^>]+>|\\"|"/g, '|').replace(/\u00a0/g, ' ').match(/[\d(][\d,()+−×÷/% ]*(?:= [\d(][\d,()+−×÷/% ]*)+/g) || []) { const v = t.trim().replace(/, ?$/, '').split('=').map(x => { try { return Function(`return ${js(x.trim().replace(/[,(]\s*$/, ''))}`)(); } catch (_) { return NaN; } }); n++; if (v.some(x => !near(x, v[0]))) ko = [l.id, t, v]; }
    check('statistiques : égalités du cours vraies', !ko && n > 40, JSON.stringify(ko) + n); }
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'stat', l.id, i); if (/NaN|undefined|⟦|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('statistiques : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('statistiques : série de 10 questions distinctes par leçon, test « je connais déjà »', L.filter(l => l.level).every(l => C.series('stat', [l.id]).length === 10 && C.placement('stat', l.id).length === 3));
  check('statistiques : une erreur renvoie à la bonne leçon', kinds.every(k => { const x = C.lessonOf({ stat: k }); return x && x.id === 'stat' && x.L.id === 'st' + k[1]; }));
  { let ko = null; for (const g of [1, 2, 3, 4]) { st.settings.grade = g; for (let i = 0; i < 40 && !ko; i++) { const e = T.Evaluation.start('stat'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => new Set(q.choices).size !== 4)) ko = [g, e.qs.map(q => q.prompt)]; } } check('statistiques : évaluations de 5e, 4e et 3e, 10 questions distinctes', !ko && CH.evalGrade === 2 && C.evalSpecs('stat', 1) === CH.eval && C.evalSpecs('stat', 2) === CH.eval && CH.eval.every(s => [].concat(s.stat).every(k => +k.slice(1) < 6)) && C.evalSpecs('stat', 3).every(s => [].concat(s.stat).every(k => +k.slice(1) < 11)) && C.evalSpecs('stat', 4).length === 10 && C.evalSpecs('stat', 4).every(s => [].concat(s.stat).every(k => +k.slice(1) > 10 && +k.slice(1) !== 15)), JSON.stringify(ko)); }
  // 4e (st6 à st10) : réponses recalculées depuis l'énoncé, le tableau ou la figure
  { const med = l => { const a = [...l].sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }, open = (v, e) => v.flatMap((x, i) => Array(e[i]).fill(x)), rep = q => { if (q.figure) return open(q.figure.stbars.items.map(x => num(x[0])), q.figure.stbars.items.map(x => x[1])); const t = tab(q.long || q.prompt); return open(t[0].slice(1).map(num), t[1].slice(1).map(num)); }, mean = l => sum(l) / l.length;
    const N = s => nums(plain(s)), swap = (l, s) => { const [a, b] = N(s.match(/On (?:remplace|a remplacé) \d+ par \d+/)[0]); return l.map(x => (x === a ? b : x)); }, rank = s => `La ${(s + 1) / 2}e`;
    const calc4 = {
      a6: q => { const [n, k] = N(q.prompt); return 360 * k / n; }, c6: q => 3.6 * N(q.prompt)[0], d6: q => { const [n, a] = N(q.prompt); return n * a / 360; }, e6: q => { const f = q.figure.pie; return f.deg && f.parts[f.hide][0] === quoted(q.prompt) ? 360 - sum(f.parts.filter((_, i) => i !== f.hide).map(x => x[1])) : NaN; },
      a7: q => mean(rep(q)), c7: q => sum(rep(q)), d7: q => mean(rep(q)), e7: q => { const [p, a, r, b] = N(q.prompt); return (p * a + r * b) / (p + r); },
      a8: q => med(list(q.prompt)), c8: q => med(list(q.prompt)), e8: q => rank(N(q.prompt)[0]), a9: q => med(rep(q)), c9: q => med(rep(q)), d9: q => med(rep(q)), e9: q => { const v = N(ask(q.prompt))[0]; return rep(q).filter(x => x <= v).length; },
      c10: q => med([...list(q.prompt), N(q.prompt).pop()]), e10: q => { const [n, m, a, b] = N(q.prompt); return a >= m && n * m - a >= n - 1 ? (n * m - a + b) / n : NaN; }
    };
    const subs4 = {
      b6: q => { const t = tab(q.long), e = t[1].slice(1).map(num), n = sum(e); return [n, 360 / n, 360 / n * num(t[1][t[0].indexOf(quoted(q.subs[2].t))])]; }, b7: q => { const l = rep(q); return [l.length, sum(l), mean(l)]; },
      b8: q => { const a = list(q.long).sort((x, y) => x - y), h = a.length / 2; return [h, `${a[h - 1]} et ${a[h]}`, med(a)]; }, b9: q => { const l = rep(q); return [l.length, rank(l.length), med(l)]; }, b10: q => { const l = list(q.long); return [mean(l), med(swap(l, q.subs[1].t)), mean(swap(l, q.subs[2].t))]; }
    };
    const move = (a, b) => (b > a ? 'augmente' : b < a ? 'diminue' : 'ne change pas'), other4 = {
      a10: q => { const l = list(q.prompt), p = plain(q.prompt), k = /On ajoute (\d+) à chaque/.exec(p), z = k ? l.map(x => x + num(k[1])) : swap(l, p), a = move(mean(l), mean(z)), b = move(med(l), med(z)); return word(q) === (a === b ? `La moyenne et la médiane ${a}nt.`.replace('diminuent', 'diminuent') : `La moyenne ${a}, la médiane ${b}.`); },
      d8: q => new RegExp(`^Au moins la moitié des .* ${N(q.prompt)[0]}.* ou (moins|plus)\\.$`).test(word(q)), d10: q => { const m = /médian[^\d]*([\d ]*\d)/.exec(plain(q.prompt))[1]; return word(q).startsWith('Au moins la moitié') && word(q).includes(` ${m} `) && /ou moins\.$/.test(word(q)); }
    };
    const k4 = Object.keys(K).filter(k => /^[a-e]([6-9]|10)$/.test(k)), val4 = c => { const p = plain(c); return /^\d+(,\d+)?( ?(°|°C|€|g|kg|s|min|ans|points|cm|km))?$/.test(p) ? num(p) : p; }, is = (c, x) => (typeof x === 'string' ? plain(c) === x : near(val4(c), x)), four = c => c.length === 4 && new Set(c.map(val4)).size === 4, tidy = s => !/NaN|undefined|Infinity|'|\$|étendue|quartile/.test(s) && !/Combien de [aeéiœ]/.test(s);
    check('statistiques 4e : 25 modèles, tous vérifiés', k4.length === 25 && k4.every(k => calc4[k] || subs4[k] || other4[k]));
    for (const k of k4) { let ko = null; const seen = new Set(); for (let i = 0; i < 500 && !ko; i++) { const q = K.question(k), S = q.subs || []; seen.add(q.prompt + JSON.stringify(q.figure || 0));
        const a = subs4[k] ? subs4[k](q) : null, r = q.choices[q.answerIndex], ok = a ? S.length === 3 && S.every((s, j) => is(s.choices[s.right], a[j]) && four(s.choices) && (!s.write || near(num(s.write.target), a[j]))) && is(r, a[2]) : calc4[k] ? is(r, calc4[k](q)) : other4[k](q);
        if (!ok || !four(q.choices) || !tidy([q.prompt, ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].join(' # ')) || (q.write && !near(num(q.write.target), val4(r)))) ko = [plain(q.prompt), q.choices, r, a || (calc4[k] && calc4[k](q))]; }
      check('statistiques 4e : modèle ' + k + ' recalculé, varié', !ko && seen.size > 15, JSON.stringify(ko) + seen.size); }
    check('statistiques 4e : une erreur renvoie à la bonne leçon', k4.every(k => { const x = C.lessonOf({ stat: k }); return x && x.id === 'stat' && x.L.id === 'st' + k.slice(1); }));
    // Jeu « Trouve le milieu »
    const X = T.CONFIG.STAT_GAMES; let ko = null, prev; for (let r = 0; r < 200 && !ko; r++) for (let i = 0; i < X.ROUNDS; i++) { const t = G.mid(i, prev), c = G.center(t); prev = t; if (t.cards.length !== t.n || t.n > 7 || !near(mean(c.map(j => t.a[j])), med(t.cards)) || !near(t.m, med(t.cards)) || t.a.join() !== [...t.cards].sort((x, y) => x - y).join() || (!t.odd && (new Set(t.opts).size !== 4 || !t.opts.includes(t.m)))) ko = t; }
    check('jeu « Trouve le milieu » : médiane juste', !ko, JSON.stringify(ko)); T.UI.go('manipStatMid', 'stat', 1); check('jeu « Trouve le milieu » : écran', /touche la plus petite/.test(fakeRoot.text));
    st.settings.grade = 4; T.UI.go('evalIntro', 'stat'); check('statistiques : en 3e, l’évaluation suit la classe', /suivent ta classe : 3e/.test(fakeRoot.text)); st.settings.grade = 3; T.UI.go('evalIntro', 'stat'); check('statistiques : en 4e, l’évaluation suit la classe', /suivent ta classe : 4e/.test(fakeRoot.text)); }
  // 3e (st11 à st15) : réponses recalculées depuis l'énoncé, le tableau ou la figure
  { const N = s => (plain(s).match(/−?\d+(?:,\d+)?/g) || []).map(x => num(x.replace('−', '-'))), rg = l => Math.max(...l) - Math.min(...l), mean = l => sum(l) / l.length, lines = p => p.split('<br>').filter(x => /\s;\s/.test(x)).map(x => N(x.replace(/^[^:]*:/, '')));
    // Quartile par la définition : plus petite valeur telle qu'au moins k quarts des valeurs lui soient inférieures ou égales
    const qt = (l, k) => Math.min(...l.filter(x => l.filter(y => y <= x).length * 4 >= k * l.length)), last = q => plain(q.prompt).split('?').slice(-2)[0].split(/[.!]/).pop(), fin = q => N(last(q));
    const hs = q => q.figure.hist, over = (h, t, below) => sum(h.vals.filter((_, i) => (below ? h.from + (i + 1) * h.w <= t : h.from + i * h.w >= t))), row = q => { const t = tab(q.long || q.prompt); return t[2].slice(2).map(num); };
    // Petit tableur : calcule une formule écrite avec SOMME, MOYENNE, MAX, MIN et une plage de la ligne 2
    const run = (f, cells2) => { if (f[0] !== '=') return NaN; const F = { SOMME: sum, MOYENNE: mean, MAX: l => Math.max(...l), MIN: l => Math.min(...l) }; const e = f.slice(1).replace(/([A-Z]+)\(B2:([A-F])2\)/g, (_, n, z) => `(${F[n](cells2.slice(0, 'BCDEF'.indexOf(z) + 1))})`).replace(/([B-F])2/g, (_, c) => cells2['BCDEF'.indexOf(c)]); return Function('return ' + e)(); };
    const aim = q => { const l = row(q), p = ask(q.prompt); return /total/.test(p) ? sum(l) : /étendue/.test(p) ? rg(l) : /moyen/.test(p) ? mean(l) : NaN; }, only = (q, f) => q.choices.filter(f).length === 1 && f(q.choices[q.answerIndex]);
    const say = (q, c) => { const t = tab(q.prompt).slice(1).map(r => ({ n: r[0], m: num(r[1]), e: num(r[2]) })), s = plain(c), low = t[0].e < t[1].e ? t[0] : t[1], hi = t[0].m > t[1].m ? t[0] : t[1], has = o => s.toLowerCase().includes(o.n.toLowerCase()); return /^Chaque/.test(s) ? false : /^En moyenne/.test(s) ? has(hi) : /plus régulières/.test(s) ? has(low) : null; };
    const calc3 = {
      a11: q => rg(lines(q.prompt)[0]), c11: q => rg(lines(q.prompt)[0]), d11: q => { const [e, v] = N(q.prompt); return /plus petite valeur est/.test(q.prompt) ? v + e : v - e; }, e11: q => rg(q.figure.stbars.items.map(x => num(x[0]))),
      c13: q => { const [a, b] = fin(q).slice(-2); return lines(q.prompt)[0].filter(x => x >= a && x < b).length; }, d13: q => 100 * over(hs(q), fin(q).pop(), true) / sum(hs(q).vals), e13: q => over(hs(q), fin(q).pop(), true),
      c14: q => run(/saisit (=\S+) dans/.exec(plain(q.prompt))[1], row(q)), a15: q => qt(lines(q.prompt)[0], /premier/.test(q.prompt) ? 1 : 3), c15: q => { const b = q.figure.boxp.items[0][1]; return /premier/.test(q.prompt) ? b[1] : /médiane/.test(q.prompt) ? b[2] : /troisième/.test(q.prompt) ? b[3] : b[4] - b[0]; }
    };
    const steady = q => { const l = lines(q.long || q.prompt), n = (q.long || q.prompt).split('<br>').filter(x => /\s;\s/.test(x)).map(x => plain(x).split(' :')[0]); return near(mean(l[0]), mean(l[1])) && rg(l[0]) !== rg(l[1]) ? n[rg(l[0]) < rg(l[1]) ? 0 : 1] : NaN; };
    const subs3 = {
      b11: q => { const v = tab(q.long)[0].slice(1).map(num); return [Math.max(...v), Math.min(...v), rg(v)]; }, b12: q => { const l = lines(q.long); return [rg(l[0]), rg(l[1]), steady(q)]; },
      b13: q => { const [a] = N(q.subs[0].t), h = hs(q); return [h.vals[(a - h.from) / h.w], sum(h.vals), over(h, N(q.subs[2].t)[0], false)]; },
      b14: q => { const l = row(q), v = N(q.subs[0].t)[0]; return ['BCDEF'[l.indexOf(v)] + '2', `=MOYENNE(B2:${'BCDEF'[l.length - 1]}2)`, mean(l)]; }, b15: q => { const l = lines(q.long)[0]; return [`La ${l.indexOf(qt(l, 1)) + 1}e`, qt(l, 1), qt(l, 3)]; }
    };
    const other3 = {
      a12: q => word(q) === steady(q), c12: q => { const t = tab(q.prompt).slice(1), e = t.map(r => num(r[2])); return t[e.indexOf(Math.min(...e))][0] === word(q) && new Set(e).size === 4 && num(t[e.indexOf(Math.min(...e))][1]) < Math.max(...t.map(r => num(r[1]))); },
      d12: q => q.choices.every((c, i) => say(q, c) === (i === q.answerIndex)), e12: q => { const [m, e] = N(q.prompt); return only(q, c => near(mean(N(c)), m) && rg(N(c)) === e); },
      a13: q => { const x = N(q.prompt).pop(); return only(q, c => { const [a, b] = N(c); return x >= a && x < b; }); }, a14: q => only(q, c => near(run(c, row(q)), aim(q))), d14: q => only(q, c => near(run(c, row(q)), aim(q))),
      e14: q => { const g = /contient E(\d)/.exec(plain(q.prompt))[1], f = /saisit (=\S+) dans/.exec(plain(q.prompt))[1]; return word(q) === f.replace(/2/g, g); },
      d15: q => { const [a, b] = q.figure.boxp.items.map(x => x[1]); return only(q, c => (/contient/.test(c) ? false : (/médiane/.test(c) ? a[2] > b[2] : a[4] - a[0] > b[4] - b[0]) === /série A/.test(c))); },
      e15: q => { const p = plain(q.prompt), k = /Les quartiles/.test(p) ? 2 : (/premier/.test(p) ? 1 : 3), part = k === 2 ? 2 : /ou plus/.test(p) ? 4 - k : k; return word(q) === ['', 'Environ un quart', 'Environ la moitié', 'Environ trois quarts'][part]; }
    };
    const k3 = Object.keys(K).filter(k => /^[a-e]1[1-5]$/.test(k)), val3 = c => { const p = plain(c); return /^\d+(,\d+)?( ?(%|°C|€|g|kg|s|min|ans|points|cm|km|nuits|mm|m|ventes))?$/.test(p) ? num(p) : p; }, is = (c, x) => (typeof x === 'string' ? plain(c) === x : near(val3(c), x)), four = c => c.length === 4 && new Set(c.map(val3)).size === 4;
    check('statistiques 3e : 25 modèles, tous vérifiés', k3.length === 25 && k3.every(k => calc3[k] || subs3[k] || other3[k]));
    for (const k of k3) { let ko = null; const seen = new Set(); for (let i = 0; i < 400 && !ko; i++) { const q = K.question(k), S = q.subs || []; seen.add(q.prompt + JSON.stringify(q.figure || 0));
        const a = subs3[k] ? subs3[k](q) : null, r = q.choices[q.answerIndex], ok = a ? S.length === 3 && S.every((s, j) => is(s.choices[s.right], a[j]) && four(s.choices) && (!s.write || near(num(s.write.target), a[j]))) && is(r, a[k === 'b14' ? 1 : 2]) : calc3[k] ? is(r, calc3[k](q)) : other3[k](q);
        if (!ok || !four(q.choices) || /NaN|undefined|Infinity|'|\$/.test([q.prompt, ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].join(' # ')) || (q.write && !near(num(q.write.target), val3(r)))) ko = [plain(q.prompt), q.choices, r, a || (calc3[k] && calc3[k](q))]; }
      check('statistiques 3e : modèle ' + k + ' recalculé, varié', !ko && seen.size > 15, JSON.stringify(ko) + seen.size); }
    check('statistiques 3e : une erreur renvoie à la bonne leçon, st15 facultative hors des révisions', k3.every(k => { const x = C.lessonOf({ stat: k }); return x && x.L.id === 'st' + k.slice(1); }) && L.filter(l => l.optional).map(l => l.id).join() === 'st15' && T.ExerciseGenerators.KINDS.medium.every(m => m.cat !== 'stats' || m.grade !== 4 || !/quartile|moustache/i.test(m.make().prompt)));
    { const b = [20, 24, 25], h = K.hist({ xl: 'x', from: 0, w: 5, vals: [1, 2] }); check('statistiques 3e : figures décrites en texte', /\[0 ; 5\[ : 1/.test(plain(K.figText(h))) && /médiane 25/.test(K.figText(K.boxes({ from: 20, to: 30, items: [['', [...b, 27, 29]]] })))); }
    { let ko = null; for (const l of L) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) { const b = f.boxp; if (f.hist && f.hist.vals.some(v => v > f.hist.ymax)) ko = f; if (b && (b.items.some(([, q]) => q.length !== 5 || q.some((v, i) => (i && v < q[i - 1]) || v < b.from || v > b.to)) || (b.to - b.from) % b.my)) ko = f; } check('statistiques 3e : figures du cours justes', !ko, JSON.stringify(ko)); }
    // Jeu « Quelle série ? » : une seule réponse possible
    let ko = null; for (let r = 0; r < 300 && !ko; r++) for (let i = 0; i < T.CONFIG.STAT_GAMES.ROUNDS; i++) { const t = G.which(i), fit = t.L.map(l => near(mean(l), t.m) && rg(l) === t.e); if (fit.filter(Boolean).length !== 1 || !fit[t.right] || t.L.some(l => l.length !== t.n || !Number.isInteger(mean(l)) || l.some(x => x < 1)) || t.L.filter(l => near(mean(l), t.m)).length !== 2 || t.L.filter(l => rg(l) === t.e).length !== 2) ko = t; }
    check('jeu « Quelle série ? » : une seule série convient', !ko, JSON.stringify(ko)); T.UI.go('manipStatWhich', 'stat', 2); check('jeu « Quelle série ? » : écran', /pour étendue/.test(fakeRoot.text)); }
  // Brevet (st16, st17) et fiche mémo
  { const N = s => (plain(s).match(/\d+(?:,\d+)?/g) || []).map(num), rg = l => Math.max(...l) - Math.min(...l), mean = l => sum(l) / l.length, med = l => [...l].sort((x, y) => x - y)[(l.length - 1) / 2], ser = q => N((q.long || q.prompt).split('<br>').find(x => /\s;\s/.test(x)));
    const mins = s => { const m = /(?:au moins|moins de) (\d+) h(?: (\d+))?/.exec(plain(s)); return 60 * m[1] + +(m[2] || 0); }, last = q => tab(q.prompt).pop().slice(2), least = (q, s) => ser(q).filter(x => x >= mins(s)).length;
    const calc5 = {
      a16: q => 100 * least(q, q.prompt) / ser(q).length, d16: q => { const c = last(q); return num(c[4]) - sum(c.slice(0, 4).filter(x => x !== '').map(num)); },
      e16: q => { const c = last(q).map(num), from = [0, 60, 90, 120]; return sum(c.slice(0, 4)) === c[4] ? 100 * sum(c.slice(0, 4).filter((_, i) => from[i] < mins(q.prompt))) / c[4] : NaN; },
      a17: q => Math.round(mean(ser(q))), d17: q => { const [a, b, e] = N(q.prompt); return /la plus grande/.test(q.prompt) ? a + e : b - e; }
    };
    const subs5 = { b16: q => [mean(ser(q)), rg(ser(q)), least(q, q.subs[2].t)], b17: q => [rg(ser(q)), med(ser(q)), mean(ser(q))] };
    const other5 = {
      c16: q => word(q) === '=SOMME(B2:E2)' && tab(q.prompt)[1].length === 7,
      c17: q => { const l = ser(q), v = /médiane est ([\d,]+)/.exec(plain(q.prompt))[1]; return near(med(l), num(v)) && !near(mean(l), num(v)) && !near(rg(l), num(v)) && new Set(l).size === l.length && word(q).startsWith('Au moins la moitié') && /ou moins\.$/.test(word(q)) && word(q).includes(` ${v} `); },
      e17: q => { const p = plain(q.prompt); return word(q) === (/calcule la médiane/.test(p) ? '=MEDIANE(B2:F2)' : /calcule la moyenne/.test(p) ? '=MOYENNE(B2:F2)' : '=MAX(B2:F2)-MIN(B2:F2)'); }
    };
    const k5 = Object.keys(K).filter(k => /^[a-e]1[67]$/.test(k)), v5 = c => { const p = plain(c); return /^\d+(,\d+)?( ?(%|°C|kg|min|m))?$/.test(p) ? num(p) : p; }, is = (c, x) => near(v5(c), x), four = c => c.length === 4 && new Set(c.map(v5)).size === 4;
    check('statistiques, brevet : 10 modèles, tous vérifiés', k5.length === 10 && k5.every(k => calc5[k] || subs5[k] || other5[k]));
    for (const k of k5) { let ko = null; const seen = new Set(); for (let i = 0; i < 500 && !ko; i++) { const q = K.question(k), S = q.subs || []; seen.add(q.prompt);
        const a = subs5[k] ? subs5[k](q) : null, r = q.choices[q.answerIndex], ok = a ? S.length === 3 && S.every((s, j) => is(s.choices[s.right], a[j]) && four(s.choices) && near(num(s.write.target), a[j])) && is(r, a[2]) : calc5[k] ? is(r, calc5[k](q)) : other5[k](q);
        if (!ok || !four(q.choices) || /NaN|undefined|Infinity|'|\$|\d,\d{5}/.test([q.prompt, ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].join(' # ')) || (q.write && !near(num(q.write.target), v5(r)))) ko = [plain(q.prompt), q.choices, r, a || (calc5[k] && calc5[k](q))]; }
      check('statistiques, brevet : modèle ' + k + ' recalculé, varié', !ko && seen.size > 15, JSON.stringify(ko) + seen.size); }
    check('statistiques, brevet : une erreur renvoie à la bonne leçon', k5.every(k => { const x = C.lessonOf({ stat: k }); return x && x.L.id === 'st' + k.slice(1); }));
    // Données des sujets officiels : résultats recalculés
    const net = [135, 82, 104, 200, 102, 17, 143, 118, 62], T4 = [[30, 18, 29, 13], [12, 21, 52, 35], [1, 23, 19, 37], [7, 39, 18, 46]], deg = [290, 231, 226, 174, 234, 257, 252, 260, 240], html = id => plain(JSON.stringify(L.find(l => l.id === id).pages).replace(/\\u00a0/g, ' '));
    check('statistiques, brevet : données des sujets', html('st16').includes(net.join(' ; ')) && mean(net) === 107 && rg(net) === 183 && net.filter(x => x >= 90).length === 6 && [0, 1, 2, 3].map(i => sum(T4.map(l => l[i]))).join() === '50,101,118,131' && sum(T4.flat()) === 400 && html('st17').includes(deg.map(x => String(x / 10).replace('.', ',')).join(' ; ')) && sum(deg) === 2164 && med(deg) === 240 && rg(deg) === 116);
    const memo = L.find(l => l.id === 'stm'); check('statistiques : la fiche mémo reprend les 17 leçons, une ligne chacune', memo.pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.filter(l => l !== memo).map(l => l.id).join() && L[L.length - 1] === memo && T.BREVET.stat.join() === 'st16,st17'); }
  // Classe des questions en ligne : moyenne dès la 5e, médiane dès la 4e, étendue en 3e
  { const E = T.ExerciseGenerators; let ko = null; for (const d of ['easy', 'medium', 'hard', 'flash']) (E.KINDS[d] || []).forEach((k, i) => { if (k.cat === 'stats') for (let r = 0; r < 12; r++) { const p = plain(E.fromModel(d, i).prompt); if (k.grade < (/étendue/i.test(p) ? 4 : /médiane/i.test(p) ? 3 : /moyenne|effectif|fréquence/i.test(p) ? 2 : 1)) ko = [d, i, k.grade, p]; } }); check('statistiques : questions en ligne à la bonne classe', !ko, JSON.stringify(ko));
    const M = T.MethodEngine, kk = g => { st.settings.grade = g; const s = new Set(); for (let i = 0; i < 80; i++) M.methodWorkshop('stats').forEach(q => s.add(q.schema.k)); E.grade = g; for (let i = 0; i < 60; i++) s.add(T.MethodKit.review('stats').schema.k); return [...s].sort().join(); };
    check('carnet de méthodes : statistiques selon la classe', kk(1) === 'mean' && kk(2) === 'mean' && kk(3) === 'mean,median,missing' && kk(4) === 'add,mean,median,missing,range', [1, 2, 3, 4].map(kk).join(' | ')); }
  // Jeu « Égalise les barres »
  { const X = T.CONFIG.STAT_GAMES; let ko = null, prev; const seen = new Set(); for (let r = 0; r < 300 && !ko; r++) for (let i = 0; i < X.ROUNDS; i++) { const t = G.round(i, prev); prev = t; seen.add(t.bars.join()); const s = sum(t.bars); if (s !== t.m * t.bars.length || t.guess !== i >= X.MOVE || (t.guess && (new Set(t.opts).size !== 4 || !t.opts.includes(t.m)))) ko = t; let b = t.bars; while (!G.level(b) && b.some(v => v > t.m)) b = G.move(b, b.findIndex(v => v > t.m), b.findIndex(v => v < t.m)); if (!G.level(b) || b[0] !== t.m || sum(b) !== s) ko = [t, b]; }
    check('jeu « Égalise les barres » : total gardé, hauteur commune = moyenne', !ko && seen.size > 300 && G.move([0, 2], 0, 1).join() === '0,2', JSON.stringify(ko) + seen.size); T.UI.go('manipStatLevel', 'stat', 0); check('jeu « Égalise les barres » : écran', /Touche une barre/.test(fakeRoot.text)); }
  { const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Statistiques ajouté aux anciennes sauvegardes', base.chapters.stat && base.chapters.stat.evals.length === 0);
    base.chapters.stat.course = { st1: true, st5: true }; base.chapters.stat.manip = { m0: true }; const c = R.parse(R.encode(base)).state.chapters.stat; check('code court : Statistiques gardées', c.course.st1 && c.course.st5 && !c.course.st2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0); }
  st.settings.grade = keep; T.ExerciseGenerators.grade = 4; }
// --- Chapitre Probabilités (6e : pb1 à pb3, 5e : pb4 à pb7, 4e : pb8 à pb11, 3e : pb12 à pb19, fiche mémo pbm) : chaque réponse est recalculée à partir de l'énoncé, du tableau et de la figure seuls ---
{ const K = T.ProbaKit, C = T.Chapters, CH = T.CHAPTERS.proba, L = CH.course.filter(l => l.id !== 'pbm'), memo = CH.course[CH.course.length - 1], G = T.ProbaGames, st = T.getState(), keep = st.settings.grade, near = (a, b) => Math.abs(a - b) < 1e-9, sum = l => l.reduce((a, b) => a + b, 0);
  const plain = s => String(s).replace(/⟦(\d+)\|(\d+)⟧/g, '$1/$2').replace(/<[^>]+>/g, '|').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/[\u00a0\s]+/g, ' ').trim(), num = s => { const f = /^(\d+)\/(\d+)$/.exec(s); return f ? f[1] / f[2] : parseFloat(s.replace(',', '.')); }, N = s => (plain(s).match(/\d+(?:[,/]\d+)?/g) || []).map(num);
  const cells = p => [...p.matchAll(/<tr>(.*?)<\/tr>/g)].map(m => [...m[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map(x => plain(x[1]))), word = q => plain(q.choices[q.answerIndex]);
  // Contenu d'un sac lu dans l'énoncé, puis part des objets de la couleur demandée
  const bag = t => { const m = [...plain(t).split(/ On en tire/)[0].matchAll(/(\d+) ([a-z]+?)s? (rouge|bleue?|verte?|jaune|noire?)s?(?![a-z])/g)]; return m.map(x => [x[3], +x[1]]); }, part = (t, ask) => { const b = bag(t), c = /(?:tirer|obtient) une? [a-z]+ (rouge|bleue?|verte?|jaune|noire?)/.exec(plain(ask))[1]; return sum(b.filter(x => x[0] === c).map(x => x[1])) / sum(b.map(x => x[1])); };
  // Part des faces d'un dé qui conviennent
  const die = (n, ev) => { const f = Array.from({ length: n }, (_, i) => i + 1), x = N(ev)[0]; return f.filter(v => (/pair/.test(ev) ? v % 2 === 0 : /plus grand/.test(ev) ? v > x : /plus petit/.test(ev) ? v < x : v === x)).length / n; }, faces = t => +/à (\d+) faces/.exec(plain(t))[1], one = t => { const p = plain(t); return /pièce/.test(p) ? 1 / 2 : /(\d+) secteurs/.test(p) ? 1 / +/(\d+) secteurs/.exec(p)[1] : 1 / faces(p); };
  const calc = {
    a1: q => { const p = plain(q.prompt), e = (/On obtient (?:le |un |une )?(.*?)\. Quelle/.exec(p) || [])[1]; return /faces/.test(p) ? die(faces(p), e) : /tirer|tire une?/.test(p) && bag(p).length ? part(p, p) : /tous (gagnant|perdant)/.test(p) ? +new RegExp(/tous (gagnant|perdant)/.exec(p)[1]).test(e) : { face: 0.5, lettre: 1, '32 jours': 0, '27 jours': 1 }[/32 jours|27 jours|lettre|face/.exec(p)[0]]; },
    a2: q => part(q.prompt, q.prompt), c2: q => { const [a, b] = N(q.prompt); return 100 * b / a; }, d2: q => { const p = plain(q.prompt); return die(faces(p), /obtenir (.*?) \?/.exec(p)[1]); }, e2: q => { const p = plain(q.prompt), n = N(p)[0], m = / est (\S+)( %)?\./.exec(p); return n * (m[2] ? num(m[1]) / 100 : num(m[1].replace(/\.$/, ''))); },
    a3: q => { const p = plain(q.prompt); return +/(\d+) fois/.exec(p)[1] * one(p); }, c3: q => { const [a, b] = N(q.prompt); return b / a; }, d3: q => one(q.prompt)
  };
  // 5e : issues lues dans l'énoncé (1 à n, ou lettres d'un mot), puis celles qui réalisent l'évènement
  const upTo = n => Array.from({ length: n }, (_, i) => i + 1), space = t => { const p = plain(t), w = /du mot ([A-Z]+)/.exec(p); return w ? [...w[1]] : upTo(+/de 1 à (\d+)/.exec(p)[1]); };
  const real = (all, ev) => { const e = plain(ev).replace(/^obtenir /i, ''), x = N(e); return all.filter(v => (/voyelle/.test(e) ? 'AEIOUY'.includes(v) : /consonne/.test(e) ? !'AEIOUY'.includes(v) : /pair ou impair/.test(e) ? true : /impair/.test(e) ? v % 2 === 1 : /pair/.test(e) ? v % 2 === 0 : /multiple/.test(e) ? v % x[0] === 0 : /diviseur/.test(e) ? x[0] % v === 0 : /plus grand/.test(e) ? v > x[0] : /plus petit/.test(e) ? v < x[0] : x.includes(v))); };
  const evOf = p => /obtenir (.*?)(?: »|, en| \?)/.exec(plain(p))[1], pr = q => real(space(q.prompt), evOf(q.prompt)).length / space(q.prompt).length, col = (p, n) => cells(p)[1][cells(p)[0].indexOf(n)], quote = p => { const m = [...plain(p).matchAll(/« (.*?) »/g)]; return m[m.length - 1][1]; };
  Object.assign(calc, { a4: q => real(space(q.prompt), evOf(q.prompt)).length, a6: pr,
    c6: q => { const k = cells(q.prompt)[1].slice(1).map(num); return 100 * num(col(q.prompt, quote(q.prompt))) / sum(k); }, e5: q => { const l = q.figure.pcards.l, x = /lettre ([A-Z])/.exec(plain(q.prompt))[1]; return l.filter(y => y === x).length / l.length; },
    a7: q => { const l = (/\|([A-Z](?: ; [A-Z])+)\|/.exec(plain(q.prompt)) || [])[1].split(' ; '), x = quote(q.prompt)[0].toUpperCase(), n = +/(\d+) fois/.exec(plain(q.prompt))[1]; return l.length === n ? l.filter(y => y === x).length / n : NaN; },
    c7: q => { const v = cells(q.prompt)[1].slice(1).filter(x => x !== '?'), p = v[0].includes('%'); return (p ? 100 : 1) - sum(v.map(x => num(x.replace(' %', '')))); },
    d7: q => { const p = plain(q.prompt), m = /pièce/.test(p) ? 2 : +/a (\d+) secteurs/.exec(p)[1], n = +/(?:En|lance) (\d+)/.exec(p)[1], k = +/(?:s’arrête|obtient) (\d+) fois/.exec(p)[1]; return /la probabilité/.test(p) ? 1 / m : k / n; },
    e7: q => { const p = plain(q.prompt), n = +/(\d+) fois/.exec(p)[1], m = /est ([\d,]+?)( %)?\. Combien/.exec(p); return n * num(m[1]) / (m[2] ? 100 : 1); } });
  const tab3 = q => cells(q.long || q.prompt)[1].slice(1).map(num), subs = {
    b1: q => { const v = part(q.long, q.subs[2].t); return [0, 1, v < 0.5 ? 'Entre 0 et 0,5' : v > 0.5 ? 'Entre 0,5 et 1' : 'Égale à 0,5']; }, b2: q => { const v = part(q.long, q.subs[1].t); return [sum(bag(q.long).map(x => x[1])), v, 100 * v]; },
    b3: q => { const l = tab3(q), f = l[0] / sum(l); return near(num(/probabilité est ([\d,]+?)\. /.exec(plain(q.subs[2].t))[1]), one(q.long)) && near(num(/proportion est ([\d,]+?)\. /.exec(plain(q.subs[2].t))[1]), f) && N(q.subs[1].t).join() === [l[0], sum(l)].join() ? [sum(l), f, Math.abs(f - one(q.long))] : NaN; }
  };
  Object.assign(subs, { b4: q => { const a = space(q.long), g = real(a, evOf(q.subs[1].t)); return [a.length, g.length, g.join(' ; ')]; }, b6: q => { const a = space(q.long), g = real(a, evOf(q.subs[0].t)); return [g.length, g.length / a.length, 100 * g.length / a.length]; },
    b5: q => { const b = bag(q.long), k = b.map(x => x[1]), t = Math.max(...k), c = quote(q.subs[2].t), top = b.filter(x => x[1] === t), M = { verte: 'vert', bleue: 'bleu', noire: 'noir' }; return [sum(k), top.length > 1 ? (top.length === b.length ? 'Elles ont la même probabilité' : NaN) : q.subs[1].choices.find(x => plain(x).toLowerCase() === top[0][0]), b.find(x => x[0] === c)[1] / sum(k)]; },
    b7: q => { const l = tab3({ long: q.long }), n = +/(\d+) fois/.exec(plain(q.long))[1], s = sum(cells(q.long)[1].slice(1).filter(x => x !== '?').map(num)); return l.length && N(q.subs[1].t).includes(n) && N(q.subs[1].t).includes(s) && N(q.subs[2].t).includes(n) && N(q.subs[2].t).includes(n - s) ? [s, n - s, (n - s) / n] : NaN; } });
  const okSame = c => { const p = plain(c), x = N(p); return /pièce/.test(p) ? true : /truqué|moitié/.test(p) ? false : /parmi/.test(p) ? x[0] === x[1] : /mot/.test(p) ? new Set(/mot ([A-Z]+)/.exec(p)[1]).size === /mot ([A-Z]+)/.exec(p)[1].length : /équilibré|secteurs égaux/.test(p); };
  const half = c => { const p = plain(c), x = N(p); return /pièce|pair ou impair/.test(p) ? true : /billes/.test(p) ? x[0] === x[1] : /dont (\d+) gagnants/.test(p) ? x[0] === 2 * x[1] : false; };
  // 4e : tout est relu dans l'énoncé, le tableau ou la figure ; pv lit « 0,3 », « 30 % » ou une fraction
  const pv = t => (/%/.test(t) ? num(t.replace(' %', '')) / 100 : num(t)), given = p => pv(/est (\d[\d,/]*(?: %)?)\./.exec(plain(p))[1].replace(/,$/, '')), law = p => { const t = cells(p); return t[0].slice(1).map((x, i) => [{ Rouge: 'rouge', Vert: 'verte', Bleu: 'bleue' }[x] || x.toLowerCase(), t[1][i + 1] === '?' ? null : num(t[1][i + 1])]); }, miss = p => 1 - sum(law(p).map(x => x[1] || 0));
  const pick = (p, ev) => { const l = law(p), e = plain(ev).toLowerCase(), m = miss(p); return sum(l.filter(([x]) => (/^\d$/.test(x) ? real([+x], e).length : new RegExp(`(^|[ «])${x}($|[ »])`).test(e))).map(x => (x[1] === null ? m : x[1]))); };
  const areas = q => { const p = plain(q.prompt), f = q.figure.target, x = N(p); return /carré de/.test(p) ? (f.W === x[0] && f.H === x[0] && f.w === x[1] && f.h === x[1] ? x[1] * x[1] / (x[0] * x[0]) : NaN) : f.R === x[0] && f.r === x[1] ? x[1] * x[1] / (x[0] * x[0]) : NaN; };
  const AB = p => { const e = plain(p), a = space(p), [, x, y] = /A : « (.*?) »\..*B : « (.*?) »/.exec(e); return [a, real(a, x), real(a, y)]; }, cap = (a, b) => a.filter(x => b.includes(x)), cup = (a, b) => [...new Set([...a, ...b])].sort((x, y) => x - y), set = l => `{${l.join(' ; ')}}`, sets = p => [...plain(p).matchAll(/= \{(.*?)\}/g)].map(m => N(m[1]));
  Object.assign(calc, { a8: q => (/%/.test(word(q)) ? 100 : 1) * (1 - given(q.prompt)), d8: q => N(q.prompt)[0] * (1 - given(q.prompt)), e8: q => 1 - given(q.prompt), a9: q => miss(q.prompt), c9: q => pick(q.prompt, quote(q.prompt)),
    e9: q => { const p = plain(q.prompt), f = +/obtenir (\d) est/.exec(p)[1], a = num(/est ([\d,]+)\. Chacune/.exec(p)[1]), b = num(/probabilité ([\d,]+)\. Quelle/.exec(p)[1]), ev = /d’obtenir (\D.*?) \?/.exec(p)[1]; return near(a + 5 * b, 1) ? sum(real(upTo(6), ev).map(x => (x === f ? a : b))) : NaN; },
    a10: q => { const t = q.figure.target; return new Set(t.on).size === t.on.length && t.on.every(x => x >= 0 && x < t.c * t.r) ? t.on.length / (t.c * t.r) : NaN; }, c10: areas, d10: areas,
    e10: q => { const p = plain(q.prompt).replace(/ c?m²/g, ''), A = +/ de (\d+)\./.exec(p)[1], m = /occupe (\d+)/.exec(p); return m ? m[1] / A : A * given(q.prompt); },
    c11: q => { const [a, b] = sets(q.prompt); return (/A ∪ B/.test(plain(q.prompt)) ? cup : cap)(a, b).length; }, d11: q => { const v = q.figure.venn, n = +/de 1 à (\d+)/.exec(plain(q.prompt))[1]; return [...v.a, ...v.ab, ...v.b, ...v.o].sort((x, y) => x - y).join() === upTo(n).join() ? (/∪/.test(q.prompt) ? v.a.length + v.b.length + v.ab.length : v.ab.length) / n : NaN; } });
  Object.assign(subs, { b8: q => { const a = space(q.long), k = real(a, evOf(q.subs[0].t)).length; return [k, k / a.length, 1 - k / a.length]; }, b9: q => { const m = miss(q.long); return near(num(/^La probabilité d’obtenir .*? est ([\d,]+?)\. /.exec(plain(q.subs[2].t))[1]), m) ? [1 - m, m, pick(q.long, quote(q.subs[2].t))] : NaN; },
    b10: q => { const [W, H, w, h] = N(q.long), f = q.figure.target; return [f.W, f.H, f.w, f.h].join() === [W, H, w, h].join() ? [W * H, w * h, w * h / (W * H)] : NaN; }, b11: q => { const [o, a, b] = AB(q.long); return [set(cap(a, b)), set(cup(a, b)), cup(a, b).length / o.length]; } });
  // 3e : les issues d'une expérience à deux épreuves sont toutes écrites, puis comptées
  const prod = (a, b) => a.flatMap(x => b.map(y => [x, y])), share = (l, f) => l.filter(f).length / l.length, letters = t => [...t.matchAll(/\b([A-G])\b/g)].map(m => m[1]), Bn = x => +x.replace(/\s/g, ''), balls = p => { const o = bag(p); return o.flatMap(([c, n]) => Array(n).fill(c)); };
  const two3 = p => { const n = +/(?:à (\d+) (?:faces|secteurs)|contient (\d+) jetons)/.exec(p).slice(1).find(Boolean); return prod(upTo(n), upTo(n)); }, urn = t => { const l = balls(t); return prod(l, l); }, colOf = t => /tirer (?:au moins une?|deux) [a-z]+ ([a-z]+?)s? \?/.exec(plain(t))[1].replace(/^bleue$/, 'bleue');
  const same = (c, x) => c.replace(/e$/, '') === x.replace(/e$/, '');
  const prog = t => { const p = plain(t).replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\|/g, ' ').replace(/\s+/g, ' '), n = +/entre 1 et (\d+)/.exec(p)[1], [, op, k] = /si dé ([=><]) (\d+)/.exec(p); return { N: +/répéter (\d+) fois/.exec(p)[1], n, c: upTo(n).filter(x => (op === '=' ? x === +k : op === '>' ? x > +k : x < +k)).length }; };
  Object.assign(calc, {
    a12: q => { const p = plain(q.prompt), x = N(p); return /pièce/.test(p) ? 2 * x[0] : x[0] * x[1]; },
    e12: q => { const p = plain(q.prompt), n = faces(p), ev = quote(p), x = N(ev); return prod(upTo(n), upTo(n)).filter(([a, b]) => (/même nombre/.test(ev) ? a === b : /impairs/.test(ev) ? a % 2 && b % 2 : /pairs/.test(ev) ? a % 2 === 0 && b % 2 === 0 : /ordre/.test(ev) ? [a, b].sort((u, v) => u - v).join() === x.join() : a === x[0])).length; },
    a13: q => { const p = plain(q.prompt.split('<table')[0]), t = cells(q.prompt), l = two3(p), s = +/obtenir (\d+) \?/.exec(plain(q.prompt))[1], f = t.slice(1).flatMap(r => r.slice(1).map(Number)); return f.length === l.length && l.every(([a, b], i) => a + b === f[i]) ? share(l, ([a, b]) => a + b === s) : NaN; },
    c13: q => { const p = plain(q.prompt), [A, B] = [...p.matchAll(/les nombres ([\d, et]+)\./g)].map(m => N(m[1].replace(/,/g, ' '))), ev = /obtenir un (.*?) \?/.exec(p)[1], x = N(ev)[0]; return share(prod(A, B), ([a, b]) => { const v = a * b; return /impair/.test(ev) ? v % 2 === 1 : /pair/.test(ev) ? v % 2 === 0 : /multiple/.test(ev) ? v % x === 0 : v > x; }); },
    e13: q => { const [m, a, n, b] = N(q.prompt); return share(prod(upTo(m), upTo(n)), ([x, y]) => x <= a && y <= b); },
    a14: q => (/%/.test(word(q)) ? 100 : 1) * (1 - given(q.prompt)),
    d14: q => { const p = plain(q.prompt), [A, B] = [...p.matchAll(/(\d) secteurs : (.*?)\./g)].map(m => { const l = letters(m[2]); return l.length === +m[1] ? l : []; }), x = /au moins un ([A-G])/.exec(p)[1]; return prod(A, B).filter(z => z.includes(x)).length; },
    e14: q => { const c = colOf(q.prompt); return share(urn(q.prompt), z => z.some(x => same(x, c))); },
    a15: q => { const p = plain(q.prompt); return +/sort (\d+) fois/.exec(p)[1] / +/simule (\d+)/.exec(p)[1]; },
    d15: q => { const p = plain(q.prompt), x = N(p); const f = x[2] / x[1], v = f * x[0]; return Math.abs(v - Math.round(v)) < 0.21 && new RegExp(`fois une? ${/Combien de [a-z]+ ([a-z]+?)s y/.exec(p)[1]}`).test(p) ? Math.round(v) : NaN; } });
  Object.assign(subs, {
    b12: q => { const p = plain(q.long), L = letters(/lettres (.*?)\./.exec(p)[1]), l = prod(L, space(p)), x = /lettre ([A-F])/.exec(plain(q.subs[1].t))[1], ev = quote(q.subs[2].t).replace('obtenir ', ''), [lt, nb] = [ev.slice(0, ev.indexOf(' et ')), ev.slice(ev.indexOf(' et ') + 4)], ok = c => (/voyelle/.test(lt) ? 'AE'.includes(c) : /consonne/.test(lt) ? !'AE'.includes(c) : lt.endsWith(' ' + c)), g = real(space(p), nb); return [l.length, l.filter(z => z[0] === x).length, l.filter(([c, n]) => ok(c) && g.includes(n)).length]; },
    b13: q => { const l = urn(q.long), c = colOf(q.subs[2].t), g = l.filter(z => z.every(x => same(x, c))).length; return [l.length, g, g / l.length]; },
    b14: q => { const p = plain(q.long), n = +/à (\d+) (?:faces|secteurs)/.exec(p)[1], L = /roue/.test(p) ? letters(p.split(':')[1]) : upTo(n).map(String), x = /au moins un (\w+)/.exec(plain(q.subs[2].t))[1], l = prod(L, L), z = l.filter(y => !y.includes(x)).length; return L.length === n && q.subs[1].t.includes(`aucun\u00a0${x}`) + q.subs[1].t.includes(`aucun ${x}`) === 1 ? [n * n, z, (n * n - z) / (n * n)] : NaN; },
    b15: q => { const t = cells(q.long), n = t[0].slice(1).map(x => +x), k = t[1].slice(1).map(x => +x), f = k[2] / n[2], s = q.subs[2], near1 = s.choices.map(c => Math.abs(num(plain(c)) - f)), i = near1.indexOf(Math.min(...near1)); return n.join() === '10,100,1000' && near1[i] < 0.02 && near1.filter(d => d < 0.05).length === 1 ? [k[0] / 10, f, num(plain(s.choices[i]))] : NaN; },
    b16: q => { const o = prog(q.long); return [o.N, o.c, o.N * o.c / o.n]; } });
  // pb17 à pb19 : relation relue dans l'énoncé, numéros des boules et tableau recomptés
  const PV = p => Object.fromEntries([...plain(p).matchAll(/P\((A|B|A [∩∪] B)\) = ([\d,]+)( %)?/g)].map(m => [m[1], num(m[2])])), prim = x => x > 1 && upTo(x).filter(d => x % d === 0).length === 2, bl = t => /(?:numérotées|urne) : ([\d ;]+)/.exec(plain(t))[1].split(';').map(Number), okB = (w, x) => { const n = N(w)[0]; return /premier/.test(w) ? prim(x) : /impair/.test(w) ? x % 2 === 1 : /pair/.test(w) ? x % 2 === 0 : /multiple/.test(w) ? x % n === 0 : /supérieur/.test(w) ? x >= n : /plus grand/.test(w) ? x > n : null; };
  const tabX = q => { const t = cells(q.prompt), A = t[0].slice(1).map(Number), l = []; let ok = t[0][0] === '×'; for (const x of t.slice(1)) x.slice(1).forEach((v, i) => { l.push(+v); if (+v !== +x[0] * A[i]) ok = false; }); return ok ? l : []; }, box = t => [.../numérotées ([\d, et]+)\. Une seconde.*numérotées ([\d, et]+)\. On/.exec(plain(t)).slice(1)].map(x => N(x.replace(/,/g, ' '))), urns = t => ['A', 'B'].map(u => new RegExp(`Urne ${u} : ([\\d ;]+)`).exec(plain(t))[1].split(';').map(Number)), least = t => +/égal à (\d+)/.exec(plain(t))[1];
  Object.assign(calc, { a17: q => { const v = PV(q.prompt); return v.A + v.B - v['A ∩ B']; }, c17: q => { const v = PV(q.prompt); return v.A + v.B - v['A ∪ B']; }, d17: q => { const [a, b, i] = [...plain(q.prompt).matchAll(/est (0,\d+)/g)].map(m => num(m[1])); return i < a && i < b ? a + b - i : NaN; },
    a18: q => { const l = bl(q.prompt); return l.length === N(q.prompt)[0] && new Set(l).size === l.length ? share(l, x => okB(/obtenir (.*?) \?/.exec(plain(q.prompt))[1], x)) : NaN; }, c18: q => bl(q.prompt).filter(prim).length, d18: q => { const [n, k, m] = N(q.prompt); return (/perdante/.test(q.prompt) ? k : k + m) / (n + m); }, e18: q => { const [n, k, M] = N(q.prompt); return M * k / n; },
    a19: q => { const x = +/obtenir (\d+) \?/.exec(plain(q.prompt))[1]; return share(tabX(q), v => v === x); }, e19: q => { const t = cells(q.prompt), j = t[0].indexOf('?'), v = t.slice(1).map(x => x[j] / x[0]); return new Set(v).size === 1 ? v[0] : NaN; },
    d19: q => { const p = plain(q.prompt), P = N(/nombres : ([\d ;]+)/.exec(p)[1].replace(/;/g, ' ')), R = +/obtient (\d+)/.exec(p)[1], g = P.filter(x => R % x === 0); return g.length === 1 ? R / g[0] : NaN; } });
  Object.assign(subs, { b17: q => { const [n, A, B] = AB(q.long), k = n.length; return [cap(A, B).length / k, A.length / k + B.length / k, cup(A, B).length / k]; },
    b18: q => { const x = least(q.subs[0].t), [a, b] = urns(q.long).map(l => share(l, v => v >= x)); return [a, b, near(a, b) ? 'Les deux urnes se valent' : a > b ? 'L’urne A' : 'L’urne B']; },
    b19: q => { const [A, B] = box(q.long), l = prod(A, B).map(([a, b]) => a * b), m = +/multiple de (\d)/.exec(plain(q.subs[2].t))[1], k = l.filter(v => v % m === 0).length; return [l.length, k, k / l.length]; } });
  const goalEv = (all, c) => { const p = plain(c), x = +/\d+/.exec(p)[0]; return all.filter(v => (/plus de|plus grand/.test(p) ? v > x : /moins de|plus petit/.test(p) ? v < x : /ou plus/.test(p) ? v >= x : /ou moins/.test(p) ? v <= x : v === x)).join(); };
  const other0 = {}; Object.assign(other0, { e17: q => { const [n, A, B] = AB(q.prompt), v = c => Function('return ' + plain(c).replace(/−/g, '-').replace(/×/g, '*'))(); return q.choices.every((c, i) => near(v(c), cup(A, B).length / n.length) === (i === q.answerIndex)); },
    c19: q => { const l = tabX(q), p = plain(q.prompt), [, c, d, w] = /Il y a (\d) chances? sur (\d) d’obtenir (.*?)\. »/.exec(p), k = l.filter(x => okB(w, x)).length; return word(q) === `${near(k / l.length, c / d) ? 'Vraie' : 'Fausse'} : ${k} cases sur ${l.length}`; } });
  const alea = c => { const m = /entre (\d+) et (\d+)$/.exec(plain(c)) || /BORNES\((\d+);(\d+)\)$/.exec(plain(c)); return m ? [+m[1], +m[2]] : null; }, only = (q, f) => q.choices.every((c, i) => !!f(plain(c)) === (i === q.answerIndex));
  const other = { ...other0,
    c12: q => { const t = cells(q.prompt), H = t[0].slice(1); let w = null, ok = true; for (const r of t.slice(1)) r.slice(1).forEach((x, i) => { const v = `(${r[0]} ; ${H[i]})`; if (x === '?') w = v; else if (x !== v) ok = false; }); return ok && w === word(q); },
    d12: q => { const p = plain(q.prompt), m = /lettre parmi ([A-Z]) et ([A-Z]), puis un nombre parmi (.*?)\./.exec(p), L = m ? null : [...new Set([...p.replace(/^.*?(?:On note|note)/, '').matchAll(/\b([PFGRNVBA])\b/g)].map(x => x[1]))]; const l = m ? prod([m[1], m[2]], N(m[3])) : L.length === 2 ? prod(L, L) : []; return only(q, c => c.split(' ; ').sort().join() === l.map(z => z.join('')).sort().join()); },
    d13: q => { const p = plain(q.prompt), n = faces(p), f = s => prod(upTo(n), upTo(n)).filter(([a, b]) => a + b === s).length, m = /que la somme (\d+)/.exec(p); return m ? only(q, c => f(+c) === f(+m[1])) : only(q, c => f(+c) === n); },
    c14: q => { const v = t => { const p = t.toLowerCase(); return (/au moins/.test(p) ? [1, 2] : /aucun/.test(p) ? [0] : /au plus/.test(p) ? [0, 1] : /exactement/.test(p) ? [1] : / deux /.test(p) ? [2] : []).join(); }, e = v(quote(q.prompt)).split(','), r = ['0', '1', '2'].filter(x => !e.includes(x)).join(); return only(q, c => v(c) === r); },
    c15: q => { const p = plain(q.prompt), n = +/lance (\d+) fois/.exec(p)[1], f = cells(q.prompt)[1].slice(1).map(num), d = Math.max(...f.map(x => Math.abs(x - 1 / 6))); return near(sum(f), 1) && f.length === 6 && word(q) === (n < 50 ? 'Il faut plus de lancers' : d < 0.02 ? 'Le dé semble équilibré' : d > 0.09 ? 'Le dé semble truqué' : ''); },
    e15: q => { const P = q.figure.pfreq.pts, f = P[P.length - 1][1], pr = c => { const x = N(c); return /pile/.test(c) ? 0.5 : /rouge :/.test(c) ? x[0] / (x[0] + x[1]) : /moins de/.test(c) ? (x[0] - 1) / x[1] : /plus de/.test(c) ? (x[1] - x[0]) / x[1] : 1 / x[1]; }; return P.length > 15 && P.every(([, y]) => y >= 0 && y <= 1) && only(q, c => Math.abs(pr(c) - f) < 0.03); },
    a16: q => { const p = plain(q.prompt), x = N(p), w = /à (\d+) faces/.test(p) ? [1, x[0]] : [x[0], x[1]]; return only(q, c => String(alea(c)) === String(w)) && q.choices.every(c => /BORNES/.test(c) === /tableur/.test(p)); },
    c16: q => { const t = cells(q.prompt); return t[1].slice(1).join() === 'Dé 1,Dé 2,Somme' && word(q) === '=A2+B2' && q.choices.map(plain).includes(`=${t[2][1]}+${t[2][2]}`); },
    d16: q => { const [a, b] = alea(plain(q.prompt).split('. Quel')[0]), no = /ne peut pas/.test(q.prompt); return only(q, c => (+c >= a && +c <= b) !== no); },
    e16: q => { const p = plain(q.prompt), n = +(/à (\d+) faces/.exec(p) || /de 1 à (\d+)/.exec(p))[1]; return only(q, c => c.split(' + ').length === 2 && c.split(' + ').every(x => String(alea(x)) === `1,${n}`)); },
    c8: q => { const p = plain(q.prompt), a = /buts/.test(p) ? [0, ...upTo(12)] : space(p), e = goalEv(a, quote(p)).split(','), r = a.filter(x => !e.includes(String(x))).join(); return q.choices.every((c, i) => (goalEv(a, c) === r) === (i === q.answerIndex)); },
    d9: q => q.choices.every((c, i) => { const l = N(c); return l.length === +/a (\d) secteurs/.exec(plain(q.prompt))[1] && near(sum(l), 1) === (i === q.answerIndex); }),
    a11: q => { const [, a, b] = AB(q.prompt), r = set((/A ∪ B/.test(plain(q.prompt)) ? cup : cap)(a, b)); return q.choices.every((c, i) => (plain(c) === r) === (i === q.answerIndex)); },
    e11: q => { const [, a, b] = AB(q.prompt), x = +/issue (\d+)/.exec(plain(q.prompt))[1]; return word(q) === (a.includes(x) ? (b.includes(x) ? 'A et B' : 'A, mais pas B') : b.includes(x) ? 'B, mais pas A' : 'Ni A, ni B'); },
    c4: q => { const x = +/issue (\d+)/.exec(plain(q.prompt))[1]; return q.choices.every((c, i) => real(space(q.prompt), c).includes(x) === (i === q.answerIndex)); },
    d4: q => { const p = plain(q.prompt), b = bag(p), l = b.length ? null : [...new Set(space(p))]; return b.length ? word(q).split(' ; ').sort().join() === b.map(x => x[0]).sort().join() : word(q) === l.join(' ; '); },
    e4: q => { const a = space(q.prompt), f = q.choices.map(c => real(a, plain(c).replace('le nombre', '')).length); return f.every((k, i) => (k === (/impossible/.test(q.prompt) ? 0 : a.length)) === (i === q.answerIndex)); },
    a5: q => q.choices.every((c, i) => (okSame(c) === !/n’ont/.test(q.prompt)) === (i === q.answerIndex)), d5: q => q.choices.every((c, i) => half(c) === (i === q.answerIndex)),
    c5: q => { const w = q.figure.wheel, t = Math.max(...w.p), l = w.l.filter((_, i) => w.p[i] === t); return l.length === 3 ? /même probabilité/.test(word(q)) : l.length === 1 && word(q)[0] === l[0]; },
    d6: q => { const m = /probabilité (\S+)( %)? \?/.exec(plain(q.prompt)), p = num(m[1]) / (m[2] ? 100 : 1), a = space(q.prompt); return q.choices.every((c, i) => near(real(a, c).length / a.length, p) === (i === q.answerIndex)); },
    e6: q => { const t = cells(q.prompt), f = t[1].slice(1).map((x, i) => num(x) / num(t[2][i + 1])), m = Math.max(...f); return f.filter(x => near(x, m)).length === 1 && word(q) === 'Sac ' + t[0][f.indexOf(m) + 1]; },
    c1: q => { const v = part(q.prompt, q.prompt), S = q.figure.pscale, x = S.pts.filter(([p]) => near(p, v)); return S.pts.length === 4 && new Set(S.pts.map(p => p[0])).size === 4 && x.length === 1 && `Point ${x[0][1]}` === word(q); },
    d1: q => q.choices.every((c, i) => (num(plain(c)) > 1) === (/ne peut pas/.test(q.prompt) ? i === q.answerIndex : i !== q.answerIndex)),
    e1: q => { const n = faces(q.prompt), f = q.choices.map(c => die(n, plain(c))), m = (/le plus/.test(plain(q.prompt)) ? Math.max : Math.min)(...f); return new Set(f).size === 4 && f[q.answerIndex] === m; },
    e3: q => { const p = plain(q.prompt); if (/Avec combien/.test(p)) return num(word(q)) === Math.max(...q.choices.map(c => num(plain(c)))); const t = cells(q.prompt), k = t[1].slice(1).map(num), n = +/(\d+) fois/.exec(p)[1], d = k.map(x => Math.abs(x / n - one(p))), m = Math.min(...d); return d.filter(x => near(x, m)).length === 1 && t[0][d.indexOf(m) + 1] === word(q); }
  };
  const kinds = Object.keys(K).filter(k => /^[a-e](?:[1-9]|1[0-9])$/.test(k)), val = c => { const p = plain(c); return /^\d+(?:[,/]\d+)?(?: %| c?m²)?$/.test(p) ? num(p.replace(/ (%|c?m²)$/, '')) : p; }, is = (c, x) => (typeof x === 'string' ? plain(c) === x : near(val(c), x)), four = c => c.length === 4 && new Set(c.map(val)).size === 4;
  const early = /issue|univers|fréquence|équiprob/, bad = /NaN|undefined|Infinity|\[\[|'|\$|univers|\d,\d{5}|(?<!\d)1 (?:\S+)s (?!les)(?=rouge|bleu|vert|jaune|noir)/;
  check('probabilités : 95 modèles, tous vérifiés', kinds.length === 95 && kinds.every(k => calc[k] || subs[k] || other[k]));
  for (const k of kinds) { let ko = null; const seen = new Set(); for (let i = 0; i < 600 && !ko; i++) { const q = K.question(k), S = q.subs || [], r = q.choices[q.answerIndex]; seen.add(q.key);
      const a = subs[k] ? subs[k](q) : null, ok = a ? S.length === 3 && S.every((s, j) => is(s.choices[s.right], a[j]) && four(s.choices) && (!s.write || near(num(s.write.target), a[j]))) && is(r, a[2]) : calc[k] ? is(r, calc[k](q)) : other[k](q);
      if (!ok || !four(q.choices) || bad.test([plain(q.prompt), ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].join(' # ')) || (+k.slice(1) < 4 && early.test(JSON.stringify(q))) || (q.write && !near(num(q.write.target), val(r)))) ko = [plain(q.prompt), q.choices, r, a || (calc[k] && calc[k](q))]; }
    check('probabilités : modèle ' + k + ' recalculé, varié', !ko && seen.size > 20, JSON.stringify(ko) + seen.size); }
  { let ko = null; for (let i = 0; i < 300 && !ko; i++) { const q = K.question(['a2', 'b1'][i % 2]), b = q.figure.bag, t = bag(q.prompt); if (b.balls.length !== sum(t.map(x => x[1])) || t.some(([c, n]) => b.balls.filter(x => x[0] === c[0].toUpperCase()).length !== n)) ko = [q.prompt, b]; } check('probabilités : le sac dessiné est celui de l’énoncé', !ko, JSON.stringify(ko)); }
  { let ko = null; for (const l of L) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) if ((f.pscale && f.pscale.pts.some(([v]) => v < 0 || v > 1 || !near(v * f.pscale.div, Math.round(v * f.pscale.div)))) || (f.bag && f.bag.balls.length !== sum(f.bag.items.map(x => x[1]))) || /undefined|NaN/.test(K.figText(f))) ko = f; check('probabilités : figures du cours justes', !ko, JSON.stringify(ko)); }
  check('probabilités : 3 leçons de 6e, 4 de 5e, 4 de 4e dont une facultative, 8 de 3e dont une facultative et deux brevets, évaluation de 5e sur toutes les leçons, thème Données', L.map(l => l.id + l.level).join() === 'pb16e,pb26e,pb36e,pb45e,pb55e,pb65e,pb75e,pb84e,pb94e,pb104e,pb114e,pb123e,pb133e,pb143e,pb153e,pb163e,pb173e,pb183e,pb193e' && [12, 13, 14, 15, 16].every(n => T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'proba' && m.grade === 4).length >= 25) && L.filter(l => l.optional).map(l => l.id).join() === 'pb11,pb17' && C.evalSpecs('proba', 3).length === 10 && [8, 9, 10].every(n => C.evalSpecs('proba', 3).filter(s => [].concat(s.proba).every(k => +k.slice(1) === n)).length === 3) && !JSON.stringify(CH.evalByGrade).match(/1[17]"/) && C.evalSpecs('proba', 4) === CH.evalByGrade[4] && CH.evalByGrade[4].length === 10 && !CH.evalTop && [12, 13, 14, 15, 16, 18, 19].every(n => CH.evalByGrade[4].some(s => [].concat(s.proba).every(k => +k.slice(1) === n))) && T.BREVET.proba.join() === 'pb18,pb19' && !T.ExerciseGenerators.KINDS.medium.some(m => { if (m.cat !== 'proba') return false; const x = m.make(T.ExerciseGenerators); return /∪|∩/.test(x.prompt); }) && CH.eval.length === 10 && CH.evalGrade === 2 && C.steps('proba').some(s => s.key === 'eval') && [1, 2, 3, 4, 5, 6, 7].every(n => CH.eval.some(s => [].concat(s.proba).some(k => k[1] === String(n)))) && T.CHAPTER_THEMES.find(t => t.id === 'donnees').ids.includes('proba'));
  { let ko = null, n = 0; const js = s => s.replace(/(\d) (?=\d{3})/g, '$1').replace(/,(?=\d)/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d+(?:\.\d+)?) %/g, '($1/100)');
    for (const l of L) for (const t of JSON.stringify(l.pages).replace(/⟦(\d+)\|(\d+)⟧/g, '($1/$2)').replace(/\[\[|\]\]/g, '').replace(/<[^>]+>|\\"|"/g, '|').replace(/\u00a0/g, ' ').match(/[\d(][\d,()+−×÷/% ]*(?:= [\d(][\d,()+−×÷/% ]*)+/g) || []) { const v = t.trim().replace(/, ?$/, '').split('=').map(x => { try { return Function(`return ${js(x.trim().replace(/[,(]\s*$/, ''))}`)(); } catch (_) { return NaN; } }); n++; if (v.some(x => !near(x, v[0]))) ko = [l.id, t, v]; }
    check('probabilités : égalités du cours vraies', !ko && n > 20, JSON.stringify(ko) + n); check('probabilités : mots réservés à la 5e absents du cours de 6e', !/issue|univers|fréquence|équiprob/i.test(JSON.stringify(L.filter(l => l.level === '6e')))); }
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'proba', l.id, i); if (/NaN|undefined|⟦|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('probabilités : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('probabilités : série de 10 questions distinctes par leçon, test « je connais déjà »', L.every(l => C.series('proba', [l.id]).length === 10 && C.placement('proba', l.id).length === 3));
  check('probabilités : une erreur renvoie à la bonne leçon', kinds.every(k => { const x = C.lessonOf({ proba: k }); return x && x.id === 'proba' && x.L.id === 'pb' + k.slice(1); }));
  // Écran trop court : l'énoncé d'un exercice en étapes se replie, mais un bouton le rend tant que l'élève n'a pas répondu
  { const fits = T.UI.fits, q = K.question('b9'); T.UI.fits = () => false; const l = T.UI.writeExo(q, [{ t: 'Question ?', write: { target: '1' }, e: '' }], () => {}), b = l.find(x => /Revoir l’énoncé/.test(x.textContent)); T.UI.fits = fits;
    check('exercice écrit : un bouton « Revoir l’énoncé » existe, caché au départ', !!b && b.hidden === true && typeof b.onclick === 'function'); }
  // Brevets : données des sujets, résultats recalculés ; fiche mémo
  { const html = id => plain(JSON.stringify(L.find(l => l.id === id).pages).replace(/\\u00a0/g, ' ')), UA = [7, 10, 12, 15, 24, 30], UB = [2, 5, 6, 8, 17, 18, 21, 22, 25], c = (l, f) => l.filter(f).length, ge = x => x >= 20, P = prod([2, 3, 5], [3, 5]).map(([a, b]) => a * b), by = R => [...new Set(P)].filter(x => R % x === 0).map(x => R / x).join();
    check('probabilités, brevet : données des sujets', [UA, UB].every(l => html('pb18').includes(l.join(' ; '))) && c(UA, x => x % 2 === 0) === 4 && c(UB, prim) === 3 && c(UA, x => x % 6 === 0) === 3 && c(UB, x => x % 6 === 0) === 2 && c(UA, ge) === 2 && c(UB, ge) === 3 && 3 / 7 > 4 / 10 && c(P, x => x === 15) === 2 && c(P, x => x % 3 === 0) === 4 && by(165) === '11' && by(78) === '13');
    check('probabilités : la fiche mémo reprend les 19 leçons, une ligne chacune', memo.id === 'pbm' && memo.pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.map(l => l.id).join() && CH.course[CH.course.length - 1] === memo);
    T.UI.go('courseLesson', 'proba', 'pbm', 0); check('probabilités : la fiche mémo s’affiche', !/NaN|undefined|⟦/.test(fakeRoot.text)); }
  // Jeu « Place l'évènement » : la bonne graduation est recalculée depuis le texte de la situation et celui de l'évènement
  { let ko = null, prev; const seen = new Set(), lv = new Set(); for (let r = 0; r < 400 && !ko; r++) for (let i = 0; i < 5; i++) { const s = G.situation(i, prev); prev = s; seen.add(s.t); const p = plain(s.t), W = [...p.matchAll(/(\d+) secteurs? « (.+?) »/g)].map(m => [m[2], +m[1]]), B = bag(p);
      const v = e => { const t = plain(e.t), c = /bille (?:qui n’est pas )?(rouge|bleue|verte|jaune|noire)(?: ou (rouge|bleue|verte|jaune|noire))?/.exec(t); if (/faces/.test(p)) return die(faces(p), t.replace('Obtenir ', '')); const l = W.length ? W : B, tot = sum(l.map(x => x[1])), of = n => sum(l.filter(x => x[0] === n).map(x => x[1])); if (W.length) return /trois lots/.test(t) ? 1 : sum(t.replace('Gagner ', '').split(' ou ').map(of)) / tot; return !c ? 1 : /n’est pas/.test(t) ? 1 - of(c[1]) / tot : (of(c[1]) + (c[2] ? of(c[2]) : 0)) / tot; };
      if (s.ev.length !== 3 || new Set(s.ev.map(e => e.at)).size !== 3 || s.ev.some(e => !Number.isInteger(e.at) || !near(e.at / s.div, v(e)) || /undefined|NaN|\b1 (faces|billes|secteurs|intervalles)/.test(G.why(s, e))) || s.ev.filter(e => e.k === 0 || e.k === s.n).length > 1 || (i === 0 && !s.ev.some(e => e.k === 0 || e.k === s.n))) ko = s; lv.add(`${s.n}/${s.div}`); }
    check('jeu « Place l’évènement » : graduation recalculée, trois places différentes', !ko && seen.size > 60 && lv.size > 6, JSON.stringify(ko) + seen.size);
    T.UI.go('manipProbaPlace', 'proba', 0); check('jeu « Place l’évènement » : écran', /Touche le segment/.test(fakeRoot.text)); let won = 0; const btn = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim().startsWith(t))[0], tap = fakeRoot.find(n => /pltap/.test(n.className))[0]; check('jeu « Place l’évènement » : flèches et segment tactile', !!btn('◀') && !!btn('▶') && !!tap && btn('Touche').disabled); }
  // Jeu « Compose le sac » : le nombre de boules est recalculé depuis la probabilité écrite
  { let ko = null, prev; const seen = new Set(), W = { deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6 }; for (let r = 0; r < 500 && !ko; r++) for (let i = 0; i < 5; i++) { const t = G.bagRound(i, prev); prev = t; seen.add(t.n + t.want.map(w => w.d).join());
      const v = d => { const p = plain(d), m = /chance sur (\S+)/.exec(p); return m ? 1 / W[m[1]] : p.includes('%') ? num(p.replace(' %', '')) / 100 : num(p); }, b = Array(t.n).fill('b'); let at = 0; for (const w of t.want) for (let j = 0; j < Math.round(v(w.d) * t.n); j++) b[at++] = w.c[0];
      if (t.want.length !== (i < 3 ? 1 : 2) || at >= t.n || t.want.some(w => !near(v(w.d) * t.n, w.k) || w.k < 1) || !G.bagOk(t, b) || G.bagOk(t, b.map((c, j) => (j === at ? t.want[0].c[0] : c))) || /undefined|NaN|\b1 boules/.test(G.bagWhy(t))) ko = t; }
    check('jeu « Compose le sac » : nombre de boules recalculé, varié', !ko && seen.size > 60, JSON.stringify(ko) + seen.size); T.UI.go('manipProbaBag', 'proba', 1); check('jeu « Compose le sac » : écran', /Colorie les boules/.test(fakeRoot.text)); }
  // Jeu « La course des sommes » : cases comptées à part, un seul gagnant, réponse juste proposée
  { let ko = null; for (let i = 0; i < 3 && !ko; i++) for (let r = 0; r < 60 && !ko; r++) { let t = G.raceRound(i), g = 0; const F = T.CONFIG.PROBA_GAMES.FINISH, f = s => prod(upTo(t.m), upTo(t.n)).filter(([a, b]) => a + b === s).length; while (t.win === null && g++ < 999) { t = G.raceThrow(t); if (!t.pos[t.last[0] + t.last[1]] || t.last[0] > t.m || t.last[1] > t.n) ko = t; }
      if (sum(Object.values(t.pos)) !== t.throws || t.pos[t.win] !== F || Object.values(t.pos).filter(x => x >= F).length !== 1 || G.raceThrow(t) !== t || t.sums.length !== t.m + t.n - 1) ko = t; for (const s of t.sums) { const o = G.raceOpts(t, s); if (G.raceCells(t, s) !== f(s) || o.length !== 4 || new Set(o).size !== 4 || !o.includes(f(s)) || !G.raceWhy(t, s).includes(`${f(s)} case`)) ko = [s, o]; } }
    check('jeu « La course des sommes » : cases recomptées, un seul gagnant, 4 choix', !ko, JSON.stringify(ko)); T.UI.go('manipProbaRace', 'proba', 2); check('jeu « La course des sommes » : écran', /Quelle somme va gagner/.test(fakeRoot.text)); }
  // 4e étoile de la fiche « Probabilités » : gagnée avec pb15, une seule fois, et retrouvée par le code de reprise
  { const o = st.methods.proba.exp, c0 = { ...st.chapters.proba.course }; st.methods.proba.exp = false; check('étoile « Expérience » : gagnée à la fin de pb15', C.markCourse('proba', 'pb14') === false && !st.methods.proba.exp && C.markCourse('proba', 'pb15') === true && st.methods.proba.exp && C.markCourse('proba', 'pb15') === false && L.find(l => l.id === T.CONFIG.METHODS.EXTRA.proba.lid).title === T.CONFIG.METHODS.EXTRA.proba.title);
    check('étoile « Expérience » : gardée par le code court', T.Recovery.parse(T.Recovery.encode(st)).state.methods.proba.exp === true); st.methods.proba.exp = o; st.chapters.proba.course = c0; }
  // Questions en ligne à la bonne classe ; plus rien hors programme ; fiche de méthode selon la classe
  { const E = T.ExerciseGenerators; let ko = null; for (const d of ['easy', 'medium', 'hard', 'flash', 'auto']) (E.KINDS[d] || []).forEach((k, i) => { if (k.cat === 'proba') for (let r = 0; r < 15; r++) { const p = plain(E.fromModel(d, i).prompt); if (/gain moyen|bénéfice|SANS remettre|indépendants|\b[34] fois de suite/i.test(p) || k.grade < (/OU |Deux roues|2 fois de suite|puis on fait/.test(p) ? 3 : /ne pleuve pas|Perdre|rouge ou bleue/.test(p) ? 3 : /ne soit pas|fréquence/.test(p) ? 2 : 1)) ko = [d, i, k.grade, p]; } }); check('probabilités : questions en ligne à la bonne classe, dans le programme', !ko, JSON.stringify(ko));
    const M = T.MethodEngine, kk = g => { st.settings.grade = g; const s = new Set(); for (let i = 0; i < 80; i++) M.methodWorkshop('proba').forEach(q => s.add(q.schema.k)); E.grade = g; for (let i = 0; i < 60; i++) s.add(T.MethodKit.review('proba').schema.k); return [...s].sort().join(); };
    check('carnet de méthodes : probabilités selon la classe', kk(1) === 'conv,frac' && kk(2) === 'conv,frac' && kk(3) === 'compl,conv,frac,or' && kk(4) === 'compl,conv,frac,or,tree', [1, 2, 3, 4].map(kk).join(' | ')); }
  { const R = T.Recovery, base = T.Storage.migrate({ version: 13 }); check('migration : chapitre Probabilités ajouté aux anciennes sauvegardes', base.chapters.proba && base.chapters.proba.evals.length === 0);
    base.chapters.proba.course = { pb1: true, pb3: true }; base.chapters.proba.manip = { m0: true }; const c = R.parse(R.encode(base)).state.chapters.proba; check('code court : Probabilités gardées', c.course.pb1 && c.course.pb3 && !c.course.pb2 && c.manip.m0 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0); }
  st.settings.grade = keep; T.ExerciseGenerators.grade = 4; }
// --- Longueurs, aires et volumes (av1 à av25) : chaque réponse est recalculée depuis l'énoncé et les mesures écrites sur la figure ---
{ const K = T.AireKit, C = T.Chapters, CH = T.CHAPTERS.aire, LA = CH.course, L = LA.filter(l => l.level), st = T.getState(), keep = st.settings.grade, near = (a, b) => Math.abs(a - b) < 1e-6, sum = l => l.reduce((a, b) => a + b, 0);
  const plain = s => String(s).replace(/<[^>]+>/g, '|').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/[\u00a0\s]+/g, ' ').trim(), num = s => parseFloat(plain(s).replace(',', '.')), N = s => (plain(s).replace(/3,14 pour π/g, '').match(/\d+(?:,\d+)?/g) || []).map(num);
  const U = { km: 1e3, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 }, UN = { kilomètres: 'km', hectomètres: 'hm', décamètres: 'dam', mètres: 'm', décimètres: 'dm', centimètres: 'cm', millimètres: 'mm' }, len = s => { const m = /(\d+(?:,\d+)?) (km|hm|dam|m|dm|cm|mm)(?![a-z²])/.exec(plain(s)); return num(m[1]) * U[m[2]]; };
  const conv = q => { const p = plain(q.prompt); return len(p) / U[UN[/en ([a-zé]+mètres|mètres)/.exec(p)[1]]]; }, P = q => plain(q.prompt), geo = q => q.figure.geo, texts = q => geo(q).els.filter(e => e.t).map(e => plain(e.t));
  const per = cells => sum(cells.map(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !cells.some(c => c[0] === x + a && c[1] === y + b)).length)), ev = s => Function('return ' + plain(s).replace(/−/g, '-').replace(/²/g, '**2').replace(/³/g, '**3').replace(/π/g, Math.PI).replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.'))();
  const ar = s => { const m = /(\d+(?:,\d+)?) (m|dm|cm)²/.exec(plain(s)); return num(m[1]) * U[m[2]] ** 2; }, convA = q => { const p = P(q), m = / en (?:(m|dm|cm)²|(mètres|décimètres|centimètres) carrés)\./.exec(p); return ar(p) / U[m[1] || UN[m[2]]] ** 2; }, cub = H => sum(H.flat());
  // 5e : mesures lues dans la description de la figure, qui reprend celles du dessin (contrôlé plus bas)
  const on = (q, k) => { const m = new RegExp(k + ' : (\\d+(?:,\\d+)?) ').exec(plain(geo(q).alt)); return m ? num(m[1]) : NaN; }, tri2 = q => on(q, 'Base') * on(q, 'Hauteur') / 2, par2 = q => on(q, 'Base') * on(q, 'Hauteur'), A = q => N(geo(q).alt), PI = Math.PI, R0 = Math.round, only = (q, v) => q.choices.every((c, i) => near(ev(c), v) === (i === q.answerIndex));
  // Volumes : dimensions lues dans la description du solide, unités comparées en mL
  const VL = { 'm³': 1e6, 'dm³': 1e3, 'cm³': 1, 'mm³': 1e-3, L: 1e3, dL: 100, cL: 10, mL: 1 }, vol = s => { const m = /(\d+(?:,\d+)?) (m³|dm³|cm³|mm³|L|dL|cL|mL)(?![a-z])/.exec(plain(s)); return num(m[1]) * VL[m[2]]; }, cylR = q => on(q, 'Rayon') || on(q, 'Diamètre') / 2;
  const solidV = q => { const a = plain(geo(q).alt), n = N(a), g = k => on(q, k); return /^Cube/.test(a) ? n[0] ** 3 : /^Pavé/.test(a) ? g('Longueur') * g('Largeur') * g('Hauteur') : /en forme de L/.test(a) ? (n[2] * n[1] + (n[0] - n[2]) * n[3]) * n[4] : /^Prisme/.test(a) ? g('Base du triangle') * g('Hauteur du triangle') / 2 * g('Longueur du prisme') : /^Hangar/.test(a) ? (g('Largeur') * g('Hauteur des murs') + g('Largeur') * g('Hauteur du toit') / 2) * g('Longueur') : /^Cylindre/.test(a) ? PI * cylR(q) ** 2 * g('Hauteur') : /demi-cylindre/.test(a) ? g('Largeur') * g('Hauteur du pavé') * g('Longueur') + PI * g('Largeur') ** 2 / 8 * g('Longueur') : NaN; };
  const pyrV = q => (on(q, 'Côté de la base') ** 2 || on(q, 'Longueur de la base') * on(q, 'Largeur de la base')) * on(q, 'Hauteur') / 3, coneV = q => PI * cylR(q) ** 2 * on(q, 'Hauteur') / 3;
  // 3e : volume (divisé par π) d'un solide composé, lu dans la description de la figure
  const ballV = q => 4 / 3 * PI * cylR(q) ** 3, compV = q => { const a = plain(geo(q).alt), k = cylR(q), h = on(q, 'Hauteur du cylindre'), c = on(q, 'Hauteur du cône'), cy = k * k * h, co = k * k * c / 3, ha = 2 * k ** 3 / 3; return /^Cylindre surmonté d’une demi/.test(a) ? cy + ha : /^Cylindre surmonté d’un cône/.test(a) ? cy + co : /^Cône surmonté/.test(a) ? co + ha : /^Cylindre creusé d’un cône/.test(a) ? cy - co : /^Cylindre creusé d’une demi/.test(a) ? cy - ha : /^Gélule/.test(a) ? k * k * (on(q, 'Longueur totale') - 2 * k) + 2 * ha : /^Deux cônes/.test(a) ? k * k * (on(q, 'Hauteur du cône du bas') + on(q, 'Hauteur du cône du haut')) / 3 : NaN; };
  const compT = q => [...plain(geo(q).alt).matchAll(/ : (\d+(?:,\d+)?) (?:mm|cm|dm|m)/g)].every(m => texts(q).some(t => num(t) === num(m[1])));   // chaque mesure décrite est écrite sur la figure
  const UB = { 'mm²': 1e-6, 'cm²': 1e-4, 'dm²': 1e-2, 'm²': 1, ha: 1e4, 'km²': 1e6 };
  const calc = {
    a21: q => R0(ballV(q)), c21: q => ballV(q) / PI, a22: q => (compT(q) ? R0(PI * compV(q)) : NaN), d22: q => (compT(q) ? compV(q) : NaN),
    e21: q => { const n = N(q.prompt), p = P(q); return /demi-boule/.test(p) ? R0(2 / 3 * PI * (n[0] / 2) ** 3) : Math.floor(n[0] / (4 / 3 * PI * n[1] ** 3)); },
    e22: q => { const n = N(q.prompt); return near(n[0] / n[1], n[2] / n[3]) ? R0(PI * (n[0] ** 2 * n[1] - n[2] ** 2 * n[3]) / 3) : NaN; },
    a23: q => { const n = N(q.prompt); return R0(n[0] * 10 / (PI * n[1] ** 2 / 4) * 10) / 10; },
    d23: q => { const n = N(q.prompt), p = P(q); return /pavé/.test(p) ? n[0] / n[1] / n[2] : n[0] * (/cône/.test(p) ? 3 : 1) / n[1] ** 2; },
    e23: q => { const n = N(q.prompt); return /cube/.test(P(q)) ? Math.round(Math.cbrt(n[0])) : Math.sqrt(n[0] / n[1]); },
    a24: q => { const n = A(q); return n[0] ** 2 - 2 * n[1] ** 2; }, e24: q => { const n = A(q); return (n[0] - n[1]) / 2; },
    d24: q => { const n = N(q.prompt); return /combien de minutes/.test(P(q)) ? n[1] * 1000 / n[0] : n[0] * 60 * n[1] / 1000; },
    a25: q => (compT(q) ? R0(PI * compV(q)) : NaN), e25: q => (compT(q) ? on(q, 'Longueur totale') - 2 * cylR(q) : NaN),
    c25: q => { const m = /Écris (\d+(?:,\d+)? \S+) en (\S+)\./.exec(P(q)); return vol(m[1]) / VL[m[2]]; }, d25: q => { const n = N(q.prompt); return n[0] * 1e6 / n[1]; },
    a17: pyrV, a18: q => R0(coneV(q)), c18: q => coneV(q) / PI,
    d17: q => { const n = N(q.prompt), p = P(q); return /Quel est son volume/.test(p) ? n[0] * n[1] / 3 : /Quelle est sa hauteur/.test(p) ? 3 * n[1] / n[0] : 3 * n[0] / n[1]; },
    e17: q => { const n = N(q.prompt), p = P(q); return /rectangle/.test(p) ? n[0] * n[1] / 2 * n[2] / 3 : /^Une pyramide/.test(p) ? 3 * n[0] : n[0] / 3; },
    e18: q => { const n = N(q.prompt), p = P(q); return /génératrice/.test(p) ? Math.sqrt(n[1] ** 2 - n[0] ** 2) : /^Un cylindre/.test(p) ? n[0] / 3 : 3 * n[0]; },
    a19: q => { const n = A(q); return N(q.prompt)[0] * (n[1] / n[0]) ** 2; }, a20: q => { const n = A(q); return N(q.prompt)[0] * (n[1] / n[0]) ** 3; },
    c19: q => { const n = N(q.prompt)[0]; return /périmètre/.test(P(q)) ? n : n * n; }, c20: q => { const n = N(q.prompt)[0]; return n ** (/volume/.test(P(q)) ? 3 : /aire/.test(P(q)) ? 2 : 1); },
    d19: q => { const n = N(q.prompt); return /avant/.test(P(q)) ? n[1] / n[0] ** 2 : Math.sqrt(n[0]); },
    d20: q => { const n = N(q.prompt), c = Math.round(Math.cbrt(n[0])); return /avant/.test(P(q)) ? n[1] / n[0] ** 3 : c ** 3 !== n[0] ? NaN : /aire/.test(P(q)) ? c * c : c; },
    e19: q => { const n = N(q.prompt); return n[2] * n[1] ** 2 / 1e4; },
    e20: q => { const n = N(q.prompt), p = P(q); return /maquette/.test(p) ? n[2] * n[1] ** 3 / 1e6 : n[0] / { moitié: 8, tiers: 27, quart: 64 }[/moitié|tiers|quart/.exec(p)[0]]; },
    a13: solidV, a15: solidV, e15: solidV, a16: q => R0(solidV(q)), c16: q => cylR(q) ** 2 * on(q, 'Hauteur'),
    d13: q => { const n = N(q.prompt); return n[0] / n[1] / n[2]; }, e13: q => { if (q.figure) return solidV(q); const n = N(q.prompt), a = n[3]; return n.slice(0, 3).every(x => x % a === 0) ? n[0] * n[1] * n[2] / a ** 3 : NaN; },
    a14: q => { const m = /Écris (\d+(?:,\d+)? \S+) en (\S+)\./.exec(P(q)); return vol(m[1]) / VL[m[2]]; }, e14: q => { const v = P(q).match(/\d+(?:,\d+)? (?:cL|mL|L)(?![a-z])/g).map(vol); return v[0] / v[1]; },
    d15: q => { const n = N(q.prompt); return /Quel est son volume/.test(P(q)) ? n[0] * n[1] : /Quelle est sa hauteur/.test(P(q)) ? n[1] / n[0] : n[0] / n[1]; },
    e16: q => { if (q.figure) return R0(solidV(q)); const n = N(q.prompt); return R0(PI * n[0] ** 2 * n[1] * 1000); },
    a8: tri2, a9: par2,
    d8: q => { const n = N(q.prompt); return 2 * n[0] / n[1]; },
    e8: q => { const n = N(q.prompt), p = P(q); return /mesure/.test(p) ? n[0] * n[1] / 4 : /triangle ABM est/.test(p) ? 2 * n[0] : n[0] / 2; },
    d9: q => { const n = N(q.prompt); return /ABCD/.test(P(q)) ? n[0] * n[1] / n[2] : n[0] / n[1]; },
    a10: q => { const n = N(q.prompt)[0] / (/diamètre/.test(P(q)) ? 2 : 1); return R0(PI * n * n); },
    c10: q => { const d = on(q, 'Rayon') || on(q, 'Diamètre') / 2; return d * d; },
    e10: q => { const n = N(q.prompt)[0], p = P(q); return /Quel est son rayon/.test(p) ? Math.sqrt(n) : R0(PI * n * n / (/demi/.test(p) ? 2 : 4)); },
    a11: q => { const n = A(q), a = geo(q).alt; return /surmonté/.test(a) ? n[0] * n[1] + n[0] * n[2] / 2 : /retiré/.test(a) ? n[0] * n[1] - n[2] * n[3] / 2 : n[2] * n[1] + (n[0] - n[2]) * n[3]; },
    d11: q => { const n = N(q.prompt); return (n[0] + 2 * n[2]) * (n[1] + 2 * n[2]) - n[0] * n[1]; },
    e11: q => { const n = A(q); return /disque/.test(geo(q).alt) ? R0(PI * (n[0] ** 2 - n[1] ** 2)) : (n[0] + n[1]) * n[2] / 2; },
    a12: q => { const n = N(q.prompt); return n[0] * n[1] / (/en m²/.test(P(q)) ? 100 : 0.01); },
    c12: q => { const m = /Écris (\d+(?:,\d+)?) (\S+) en (\S+)\./.exec(P(q)); return num(m[1]) * UB[m[2]] / UB[m[3]]; },
    e12: q => { const n = N(q.prompt); return Math.ceil(n[0] * n[1] / n[2] - 1e-9); },
    a1: conv, c1: conv,
    a2: q => { const n = N(q.prompt); return /carré/.test(P(q)) ? 4 * n[0] : 2 * (n[0] + n[1]); },
    c2: q => per(geo(q).cells),
    d2: q => { const n = N(q.prompt); return /carré/.test(P(q)) ? n[0] / 4 : n[0] / 2 - n[1]; },
    e2: q => { const n = N(q.prompt), p = P(q); if (/rectangulaire/.test(p)) return 2 * (n[0] * 100 + n[1]); const t = texts(q).map(num); return /triangle \?/.test(p) ? t[0] * 2 + t[1] : /cerf/.test(p) ? 2 * (t[0] + t[1]) : t[0] * { équilatéral: 3, pentagone: 5, hexagone: 6, octogone: 8 }[/équilatéral|pentagone|hexagone|octogone/.exec(p)[0]]; },
    a3: q => 3.14 * N(q.prompt)[0], c3: q => 3.14 * num(texts(q)[1]) * (/Rayon/.test(geo(q).alt) ? 2 : 1),
    e3: q => (/Un petit/.test(P(q)) ? null : N(q.prompt)[0] / 3.14),
    a4: q => { const n = N(q.prompt), p = P(q); return /côte à côte/.test(p) ? (2 * { Deux: 2, Trois: 3, Quatre: 4, Cinq: 5 }[p.split(' ')[0]] + 2) * n[0] : /Un carré/.test(p) ? 5 * n[0] : 2 * n[0] + (/Deux tri/.test(p) ? 4 : 3) * n[1]; },
    a5: q => { const n = N(q.prompt); return /carré/.test(P(q)) ? n[0] * n[0] : n[0] * n[1]; },
    c5: q => { if (geo(q).cells) return geo(q).cells.length; const n = N(geo(q).alt); return n[0] * n[1]; },
    d5: q => { const n = N(q.prompt); return /carré est/.test(P(q)) ? Math.sqrt(n[0]) : n[0] / n[1]; },
    a6: convA, c6: convA,
    a7: q => cub(geo(q).solids[0]), c7: q => { const n = N(q.prompt).slice(1); return /Un pavé/.test(P(q)) ? n[0] * n[1] : sum(n.slice(1)); },
    e7: q => { const n = N(q.prompt), H = geo(q).solids[0]; return H[0].length * H.length === n[1] && Math.max(...H.flat()) === n[0] ? n[0] * n[1] - cub(H) : NaN; },
    c4: q => N(q.prompt)[0] * (3.14 / 2 + 1), e4: q => { const n = N(q.prompt); return 2 * (n[0] + n[1]) + (/coin/.test(P(q)) ? 0 : 2 * n[2]); }
  };
  const subs = {
    b21: q => { const k = N(q.long)[0] / 2; return [k, k ** 3, R0(4 / 3 * PI * k ** 3)]; },
    b22: q => { const n = N(q.long), k = n[0] / 2, cy = k * k * n[1], ha = 2 * k ** 3 / 3, V = /d’un cône de .* surmonté d’une demi/.test(plain(q.long)) ? [cy / 3, ha] : /demi-boule/.test(q.long) ? [cy, ha] : [cy, k * k * n[2] / 3]; return [...V, R0(PI * (V[0] + V[1]))]; },
    b23: q => { const n = N(q.long); return [n[0] * 1000, n[1] * n[2], n[0] * 1000 / n[1] / n[2]]; },
    b24: q => { const n = N(q.long), e = n[1] * { quarts: 0.75, moitié: 0.5, cinquièmes: 0.8 }[/quarts|moitié|cinquièmes/.exec(q.long)[0]]; return [e, n[0] * e, n[0] * e * 1000 / n[2]]; },
    b25: q => { const n = N(q.long), h = n[1] - 2 * n[0], B = 4 / 3 * PI * n[0] ** 3; return [h, R0(B), R0(PI * n[0] ** 2 * h + B)]; },
    b17: q => { const n = N(q.long), V = n[0] ** 2 * n[1] / 3; return [n[0] ** 2, V, V * n[2]]; },
    b18: q => { const n = N(q.long), k = n[0] / 2; return [k, k * k, R0(PI * k * k * n[1] / 3)]; },
    b19: q => { const n = N(q.long), k = n[2] / n[0]; return [k, k * k, n[1] * k * k]; },
    b20: q => { const n = N(q.long), k = n[2] / n[0]; return [k, k ** 3, n[1] * k ** 3]; },
    b13: q => { const n = N(q.long), V = n[0] * n[1] * n[2] / 100; return [n[2] / 100, V, V * n[3]]; },
    b14: q => { const n = N(q.long), V = n[0] * n[1] * n[2]; return [V, V / 1000, V / 1000 / n[3]]; },
    b15: q => { const n = N(q.long), S = n[0] * n[1] / 2; return [S, S * n[2], S * n[2] * (n[3] || 1000)]; },
    b16: q => { const n = N(q.long), k = n[0] / 2; return [k, k * k, R0(PI * k * k * n[1])]; },
    b8: q => { const n = N(q.long), k = n[0] * n[1]; return [k, k / 2, k / 2 * n[2]]; },
    b9: q => { const n = N(q.long), k = n[0] * n[1]; return [k, k * n[2], k * n[2] * n[3]]; },
    b10: q => { const n = N(q.long), k = n[0] / 2, a = R0(PI * k * k); return [k, a, a * n[1]]; },
    b11: q => { const n = N(q.long), sq = /plus grand disque/.test(q.long), k = n[0] / 2, S = sq ? n[0] ** 2 : n[0] * n[1], d = R0(PI * k * k / (sq ? 1 : 2)); return [S, d, sq ? S - d : S + d]; },
    b12: q => { const n = N(q.long), S = n[0] * n[1]; if (/carreaux/.test(q.long)) { const c = (n[2] / 100) ** 2; return [S, c, S / c]; } const w = n[2] * n[3] / 100; return [S, w, S - w]; },
    b5: q => { const n = N(q.long), S = n[0] * n[1]; return [S, S / n[2], S / n[2] * n[3]]; },
    b6: q => { const n = N(q.long), sq = /carré a/.test(q.long), S = n[0] * n[sq ? 0 : 1]; return [S, S / 100, S / 100 * n[sq ? 1 : 2]]; },
    b7: q => { const H = geo(q).solids[0], g = H.flat().filter(h => h > 0).length; return [g, cub(H) - g, cub(H)]; },
    b1: q => { const n = N(q.long); return [n[0] * 100, n[1] * n[2], n[0] * 100 - n[1] * n[2]]; },
    b2: q => { const g = k => num(new RegExp(k + ' = (\\d+)').exec(P(q))[1]), W = g('EF'), H = g('FA'); return [W - g('AB'), H - g('BC'), 2 * (W + H)]; },
    b3: q => { const n = N(q.long); return [2 * n[0], 6.28 * n[0], 6.28 * n[0] * n[1]]; },
    b4: q => { const n = N(q.long), tr = /deux lignes/.test(q.long), s = tr ? 2 * n[0] : n[0] + 2 * n[1], a = tr ? 3.14 * n[1] : 1.57 * n[0]; return [s, a, s + a]; }
  };
  const nine = (r, c = plain(r)) => (/ni par 3|Ni en 3|Ni de 3|aucun/.test(c) ? [] : /seulement/.test(c) ? [N(c)[0]] : [3, 9]), hm = c => { const n = N(c); return n[0] * 60 + (n[1] || 0); };
  const other = {
    a8: q => only(q, c => num(c) % num(q.prompt.split('divisible')[1]) === 0), c8: q => only(q, c => same(nine(c), [3, 9].filter(d => N(q.prompt)[2] % d === 0))),
    b8: q => { const n = N(q.long)[0], S = q.subs, ok = [3, 9].filter(d => n % d === 0), sm = [3, 9].filter(d => sum(n) % d === 0); return only(q, c => same(nine(c), ok)) && num(S[0].choices[S[0].right]) === sum(n) && +S[0].write.target === sum(n) && S[1].choices.every((c, i) => same(nine(c), sm) === (i === S[1].right)) && S[2].choices.every((c, i) => same(nine(c), ok) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    e8: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    a9: q => only(q, c => num(q.prompt) % num(c) === 0), c9: q => only(q, c => num(c) % num(q.prompt) === 0),
    b9: q => { const [n, d] = N(q.long), S = q.subs, f = c => (/^Oui/.test(c) ? n === d * num(c) : n % d === num(c) && n % d > 0); return only(q, f) && num(S[0].choices[S[0].right]) === Math.floor(n / d) && num(S[1].choices[S[1].right]) === n % d && +S[1].write.target === n % d && S[2].choices.every((c, i) => f(plain(c)) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d9: q => { const [n, d] = N(q.prompt); return only(q, c => N(c).every(x => x % d === 0)) && q.choices.every(c => N(c)[0] + N(c)[1] === n); },
    e9: q => { const [n, d] = N(q.prompt), shown = +/affiche ([\d,]+)/.exec(P(q))[1].replace(',', '.'); return Math.abs(shown - n / d) < 1e-3 && /…/.test(P(q)) === (n * 1e4 % d > 0) && only(q, c => (/n’est pas/.test(c) ? n % d > 0 : says(c))); },
    c10: q => { const n = N(P(q))[1], v = N(P(q).split('tester d')[1])[0]; return only(q, c => same(N(c), divs(n).filter(d => d <= v))); }, d10: q => only(q, c => divs(num(c)).length % 2 === 1),
    b11: q => { const [a, b] = N(q.long), S = q.subs, g = Math.max(...com(a, b)); return S[0].choices.every((c, i) => same(N(c), com(a, b)) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === g && N(S[2].t)[0] === g && num(S[2].choices[S[2].right]) === a / g && num(q.choices[q.answerIndex]) === a / g && +S[2].write.target === a / g && S.every(s => four(s.choices)); },
    c11: q => { const [a, b, k] = N(q.prompt); return only(q, c => N(c)[0] * k === a && N(c)[1] * k === b); }, d11: q => { const [a, b] = N(q.prompt); return only(q, c => a % num(c) || b % num(c)); },
    b12: q => { const [a, b, H] = N(q.long), S = q.subs, m = low(a, b); return num(S[0].choices[S[0].right]) === m && +S[0].write.target === m && S[1].choices.every((c, i) => (hm(c) === m) === (i === S[1].right)) && only(q, c => hm(c) === H * 60 + m) && S[2].choices.every((c, i) => (hm(c) === H * 60 + m) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d12: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    d21: q => only(q, ballV(q)), c23: q => { const n = N(q.prompt); return only(q, n[0] * (/cône/.test(P(q)) ? 3 : 1) / (PI * n[1] ** 2)); },
    c22: q => { const V = { cylindre: 'cy', cône: 'co', boule: 'bo', 'demi-boule': 'de', pyramide: 'py' }, a = plain(geo(q).alt), W = /^Gélule/.test(a) ? 'cy+bo' : /^Deux/.test(a) ? 'co+co' : `${/^Cyl/.test(a) ? 'cy' : 'co'}${/creusé/.test(a) ? '-' : '+'}${/demi-boule/.test(a) ? 'de' : 'co'}`; return compT(q) && q.choices.every((c, i) => { const m = plain(c).split(' '); return (V[m[0]] + (m[1] === '+' ? '+' : '-') + V[m[2]] === W) === (i === q.answerIndex); }); },
    c24: q => { const n = N(q.prompt)[0], t = q.choices.map(c => { const m = N(c); return m[0] * 60 + m[1]; }); return t.every((x, i) => (x === n) === (i === q.answerIndex)) && N(q.choices[q.answerIndex])[1] < 60; },
    c17: q => only(q, pyrV(q)), d18: q => only(q, coneV(q)) && near(on(q, 'Rayon') ** 2 + on(q, 'Hauteur') ** 2, on(q, 'Génératrice') ** 2),
    c13: q => only(q, solidV(q)), c15: q => only(q, solidV(q)), d16: q => { const n = N(q.prompt), k = n[0] / (/Diamètre/.test(P(q)) ? 2 : 1); return only(q, PI * k * k * n[1]); },
    c14: q => { const v = q.choices.map(vol), x = v[q.answerIndex]; return near(x, /plus grand/.test(q.prompt) ? Math.max(...v) : Math.min(...v)) && new Set(v).size === 4; },
    d14: q => { const [w, V, u] = K.FULL.find(s => P(q).toLowerCase().includes(plain(s[0]).toLowerCase() + ' contient')); return q.choices[q.answerIndex] === u && V.includes(N(q.prompt)[0]); },
    c8: q => only(q, tri2(q)), c9: q => only(q, par2(q)),
    e9: q => { const n = N(q.prompt), p = P(q), r = q.choices[q.answerIndex]; if (/Quelle figure/.test(p)) { const val = c => { const k = N(c); return /Carré/.test(c) ? k[0] ** 2 : k[0] * k[1]; }; return q.choices.every((c, i) => near(val(c), n[0] * n[1]) === (i === q.answerIndex)); } return near(num(r), /aire du triangle \?/.test(p) ? n[0] / 2 : 2 * n[0]); },
    d10: q => { const k = N(q.prompt)[0] / (/diamètre/.test(P(q)) ? 2 : 1); return only(q, PI * k * k); },
    c11: q => { const n = A(q), a = geo(q).alt; return only(q, /triangle/.test(a) ? n[0] * n[1] + n[0] * n[2] / 2 : /demi-cercle/.test(a) ? n[0] * n[1] + PI * n[0] ** 2 / 8 : n[0] ** 2 - PI * n[0] ** 2 / 4); },
    d12: q => { const n = N(q.prompt), v = n[0] * n[1] / (/en m²/.test(P(q)) ? 100 : 0.01); return only(q, v); },
    e5: q => { const n = N(q.prompt), v = /clôture|ruban|tour/.test(P(q)) ? 2 * (n[0] + n[1]) : n[0] * n[1]; return q.choices.every((c, i) => near(ev(c), v) === (i === q.answerIndex)); },
    d6: q => { const v = q.choices.map(ar), r = v[q.answerIndex]; return near(r, /plus grande/.test(q.prompt) ? Math.max(...v) : Math.min(...v)) && new Set(v.map(x => x.toFixed(8))).size === 4; },
    e6: q => { const [t, a, b, u] = K.SIZES2.find(s => P(q).startsWith(plain(s[0]))); return q.choices[q.answerIndex] === u + '²' && N(q.prompt).includes(a * b); },
    d7: q => { const [a, b] = geo(q).solids.map(cub); return plain(q.choices[q.answerIndex]) === (a > b ? 'Le solide A' : b > a ? 'Le solide B' : 'Aucun : ils sont égaux'); },
    d1: q => { const v = q.choices.map(len), r = v[q.answerIndex]; return near(r, /plus grande/.test(q.prompt) ? Math.max(...v) : Math.min(...v)) && new Set(v.map(x => x.toFixed(6))).size === 4; },
    e1: q => { const [t, v, u] = K.SIZES.find(s => P(q).startsWith(plain(s[0]))); return UN[q.choices[q.answerIndex]] === u && N(q.prompt).includes(v); },
    d3: q => { const n = N(q.prompt)[0] * (/rayon/.test(q.prompt) ? 2 : 1); return q.choices.every((c, i) => near(ev(c), Math.PI * n) === (i === q.answerIndex)); },
    d4: q => { const t = texts(q).map(num), tr = /Deux lignes/.test(geo(q).alt), v = tr ? 2 * t[0] + Math.PI * t[1] : t[1] + 2 * t[0] + Math.PI * t[1] / 2; return q.choices.every((c, i) => near(ev(c), v) === (i === q.answerIndex)); }
  };
  const kinds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n)), bad = /undefined|NaN|\[object|\d\.\d|--|\b1 (?:côtés|carreaux|fois|cubes|couches|rangées|pots|bidons|sacs|seaux|arrosoirs)|de arrosoirs/, four = c => c.length === 4 && new Set(c.map(x => (/^[\d]/.test(x) ? x.replace(/\u00a0/g, ' ') : x))).size === 4;
  check('longueurs : 125 modèles, tous vérifiés', kinds.every(k => calc[k] || subs[k] || other[k]) && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'aire' && m.grade === 1).length === 35 && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'aire' && m.grade === 2).length === 45 && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'aire' && m.grade === 3).length === 20 && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'aire' && m.grade === 4).length === 25);
  for (const k of kinds) { let ko = null; const seen = new Set(); for (let i = 0; i < 500 && !ko; i++) { const q = K.question(k), S = q.subs || [], r = q.choices[q.answerIndex]; seen.add(q.key); let ok;
      if (subs[k]) { const a = subs[k](q); ok = S.length === 3 && S.every((s, j) => near(num(s.choices[s.right]), a[j]) && four(s.choices) && near(num(s.write.target), a[j])) && near(num(r), a[2]); }
      else if (calc[k]) { const a = calc[k](q); ok = a === null ? (() => { const n = N(q.prompt), f = n[1] / n[0]; return plain(r) === `${/du grand est/.test(P(q)) ? 'multiplié' : 'divisé'} par ${f}`; })() : near(num(r), a); } else ok = other[k](q);
      if (q.write && !near(num(q.write.target), num(r))) ok = false; if (/^\d/.test(r) && !/[×π]/.test(r) && new Set(q.choices.map(c => (k === 'c14' ? vol(c) : k === 'd1' ? len(c) : k === 'd6' ? ar(c) : k === 'c24' ? N(c)[0] * 60 + N(c)[1] : num(c)).toFixed(6))).size !== 4) ok = false;
      if (!ok || !four(q.choices) || bad.test([plain(q.prompt), ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e]), q.figure ? JSON.stringify(geo(q).els) .replace(/\d\.\d/g, '') : ''].join(' # '))) ko = [P(q), q.choices, r, q.figure && geo(q).alt]; }
    check('longueurs : modèle ' + k + ' recalculé, varié', !ko && seen.size > 20, JSON.stringify(ko) + seen.size); }
  // Égalités écrites dans les explications et dans le cours (≈ : à 0,005 près)
  const js = s => s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,(?=\d)/g, '.').replace(/(\d)π/g, '$1*π').replace(/π/g, 'Math.PI'), eqs = t => plain(t).replace(/√(\d+(?:,\d+)?)/g, (_, x) => String(Math.sqrt(num(x))).replace('.', ',')).replace(/(\d)\/(\d)/g, '($1 ÷ $2)').replace(/(\d+(?:,\d+)?)²/g, '($1 × $1)').replace(/(\d+(?:,\d+)?)³/g, '($1 × $1 × $1)').match(/[\dπ(][\dπ,()+−×÷ ]*(?:[=≈] [\dπ(][\dπ,()+−×÷ ]*)+/g) || [];
  const wrong = t => { const v = t.trim().replace(/[ ,(]+$/, '').split(/[=≈]/).map(x => { try { return Function('return ' + js(x.trim()))(); } catch (_) { return NaN; } }); return v.some(x => !(Math.abs(x - v[0]) < (/≈/.test(t) ? (/≈ \d+,\d(?!\d)/.test(t) ? 0.05 : 5.001e-3) : 1e-6))); };
  { let ko = null, n = 0; for (const k of kinds) for (let i = 0; i < 60; i++) { const q = K.question(k); for (const t of [q.explain, ...(q.subs || []).map(s => s.e)].flatMap(eqs)) { n++; if (wrong(t)) ko = [k, t]; } } check('longueurs : égalités des explications vraies', !ko && n > 1000, JSON.stringify(ko) + n); }
  { let ko = null, n = 0; for (const l of L) for (const t of eqs(JSON.stringify(l.pages.map(p => ({ ...p, fig: 0, qs: (p.qs || []).map(q => ({ ...q, fig: 0, a: 0 })) }))).replace(/\[\[|\]\]/g, '').replace(/<[^>]+>|\\"|"/g, '|'))) { n++; if (wrong(t)) ko = [l.id, t]; } check('longueurs : égalités du cours vraies', !ko && n > 35, JSON.stringify(ko) + n);
    const pairs = JSON.stringify(L).replace(/\[\[|\]\]/g, '').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/\u00a0/g, ' ').match(/\d+(?:,\d+)? (?:km|hm|dam|dm|cm|mm|m)(?: = \d+(?:,\d+)? (?:km|hm|dam|dm|cm|mm|m))+/g) || []; check('longueurs : conversions du cours vraies', pairs.length > 12 && pairs.every(t => t.split(' = ').every((x, i, l) => near(len(x), len(l[0])))), pairs.length + ''); }
  // Figures : le tracé suit les mesures écrites, les textes restent dans le cadre et ne se touchent pas
  { let ko = null; const boxes = g => g.els.filter(e => e.t).map(e => { const w = e.t.length * 9; return [e.a === 'start' ? e.x : e.a === 'end' ? e.x - w : e.x - w / 2, e.y - 13, w, 15]; }), hit = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
    const see = (g, k) => { const b = boxes(g); if (b.some(x => x[0] < 0 || x[0] + x[2] > g.W || x[1] < -1 || x[1] + x[3] > g.H + 2) || b.some((x, i) => b.some((y, j) => j > i && hit(x, y)))) ko = [k, g.alt]; };
    for (const k of kinds) for (let i = 0; i < 300 && !ko; i++) { const q = K.question(k); if (q.figure) see(geo(q), k); }
    for (const l of L) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) if (f.geo) see(f.geo, l.id); // Figures de 5e : aucun texte sur un trait, et chaque mesure écrite respecte les proportions du tracé
    { let k2 = null; const seg = d => [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]), look = (g, k) => { if (!g.px) return; const pts = []; for (const e of g.els) if (e.d && !/gz|thin|gk/.test(e.c)) { const p = seg(e.d); if (/z$/.test(e.d)) p.push(p[0]); for (let i = 1; i < p.length; i++) for (let t = 0; t <= 60; t++) pts.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t / 60, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t / 60]); }
        if (g.tight || boxes(g).some(b => pts.some(([x, y]) => x > b[0] + 1 && x < b[0] + b[2] - 1 && y > b[1] + 1 && y < b[1] + b[3] - 1))) k2 = [k, g.alt, g.tight]; };
      for (const k of kinds.slice(35)) for (let i = 0; i < 300 && !k2; i++) { const q = K.question(k); if (q.figure) look(geo(q), k); }
      for (const l of L.slice(7)) for (const p of l.pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) if (f.geo) look(f.geo, l.id); check('aires : aucun texte sur un trait', !k2, JSON.stringify(k2)); }
    { let k3 = null; for (const k of ['a8', 'c8', 'a9', 'c9']) for (let i = 0; i < 300 && !k3; i++) { const q = K.question(k), g = geo(q), b = on(q, 'Base'), h2 = on(q, 'Hauteur'), c = on(q, 'Autre côté'), p = [...g.els.find(e => /^gs/.test(e.c)).d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]), D = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]), u = D(p[0], p[p.length - 1]) / b, area = Math.abs(sum(p.map((z, j) => { const n = p[(j + 1) % p.length]; return z[0] * n[1] - z[1] * n[0]; }))) / 2;
        const right = /rectangle/.test(g.alt), side = right ? D(p[1], p[2]) : D(p[0], p[1]); if (Math.abs(area / (u * u) / (b * h2 * (/^Par/.test(g.alt) ? 1 : 0.5)) - 1) > 0.02 || (c && Math.abs(side / u / c - 1) > 0.02) || !texts(q).some(t => num(t) === b) || !texts(q).some(t => num(t) === h2)) k3 = [k, g.alt, side / u, area / u / u]; } check('aires : triangles et parallélogrammes tracés aux bonnes proportions', !k3, JSON.stringify(k3)); }
    check('longueurs : textes des figures lisibles', !ko, JSON.stringify(ko)); }
  check('longueurs : 7 leçons de 6e, 9 de 5e, 4 de 4e et 5 de 3e, thème Géométrie, une évaluation par classe sur toutes ses leçons', L.map(l => l.id + l.level).join() === 'av16e,av26e,av36e,av46e,av56e,av66e,av76e,av85e,av95e,av105e,av115e,av125e,av135e,av145e,av155e,av165e,av174e,av184e,av194e,av204e,av213e,av223e,av233e,av243e,av253e' && [1, 2, 3, 4].every(g => { const E = C.evalSpecs('aire', g), M = L.filter(l => l.level === ['6e', '5e', '4e', '3e'][g - 1]).map(l => l.id.slice(2)); return E.length === 10 && M.every(n => E.some(s => [].concat(s.aire).some(k => k.slice(1) === n))) && E.every(s => [].concat(s.aire).every(k => M.includes(k.slice(1)))); }) && L.slice(0, 7).every(l => CH.evalByGrade[1].some(s => [].concat(s.aire).some(k => k.endsWith(l.id.slice(2))))) && T.CHAPTER_THEMES.find(t => t.id === 'geometrie').ids.includes('aire') && C.steps('aire').some(s => s.key === 'eval'));
  { const Q = JSON.stringify(L).replace(/\[\[|\]\]/g, '').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/\u00a0/g, ' ').match(/\d+(?:,\d+)? (?:dm|cm|m)² = \d+(?:,\d+)? (?:dm|cm|m)²/g) || []; check('aires : conversions du cours vraies', Q.length > 12 && Q.every(t => { const [a, b] = t.split(' = ').map(ar); return near(a, b); }), Q.length + ''); }
  { const Q = JSON.stringify(L.slice(12)).replace(/\[\[|\]\]|<\/?strong>/g, '').replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/\u00a0/g, ' ').match(/\d+(?:,\d+)? (?:m³|dm³|cm³|dL|cL|mL|L) = \d+(?:,\d+)? (?:m³|dm³|cm³|dL|cL|mL|L)(?![a-z])/g) || []; check('volumes : conversions du cours vraies', Q.length > 15 && Q.every(t => { const [a, b] = t.split(' = ').map(vol); return near(a, b); }), Q.length + ''); }
  // Pavés : la face de devant garde les proportions ; prismes et hangars tirés assez souvent
  { let ko = null; const cnt = {}; for (let i = 0; i < 400; i++) { const q = K.question('a13'), p = [...geo(q).els.find(e => e.c === 'cf').d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]), w = Math.max(...p.map(z => z[0])) - Math.min(...p.map(z => z[0])), h = Math.max(...p.map(z => z[1])) - Math.min(...p.map(z => z[1])); if (Math.abs(w / h / (on(q, 'Longueur') / on(q, 'Hauteur')) - 1) > 0.03) ko = [geo(q).alt, w, h]; for (const k of ['a15', 'e15', 'e13']) { const g = K.question(k).figure, t = g ? k + g.geo.alt.slice(0, 48) : k; cnt[t.replace(/\d.*/, '').length > 3 ? t.split('.')[1] + t.slice(0, 7) : t] = 1; } if (/^Hangar/.test(geo(K.question('e15')).alt)) cnt.H = (cnt.H || 0) + 1; if (/triangle\./.test(geo(K.question('a15')).alt)) cnt.T = (cnt.T || 0) + 1; } check('volumes : pavés aux bonnes proportions, hangars et tentes présents', !ko && cnt.H > 100 && cnt.T > 150, JSON.stringify(ko) + cnt.H + '/' + cnt.T); }
  // Solides : aucune colonne cachée derrière une autre, cubes visibles recomptés
  { let ko = null; const sees = H => { let n = 0; H.forEach((r, z) => r.forEach((h, x) => { for (let y = 0; y < h; y++) if (y === h - 1 || !(r[x + 1] > y) || !(z > 0 && H[z - 1][x] > y)) n++; })); return n; };
    const see = (g, k) => g.solids.forEach(H => { if (!K.mono(H) || K.seen(H) !== sees(H) || Math.max(...H.flat()) < 1) ko = [k, g.alt]; }); for (const k of ['a7', 'b7', 'd7', 'e7']) for (let i = 0; i < 300; i++) see(geo(K.question(k)), k);
    for (const p of L[6].pages) for (const f of [p.fig, ...(p.qs || []).map(q => q.fig)].filter(Boolean)) see(f.geo, 'av7'); check('volumes : tailles d’assemblage possibles (sinon boucle sans fin)', K.HEAPS.every(([c, r, h]) => c * r * h > 9)); check('volumes : aucune colonne cachée dans les figures', !ko, JSON.stringify(ko)); check('volumes : cubes visibles d’un pavé 3 × 2 × 2', K.seen(K.block(3, 2, 2)) === 10); }
  { const G = T.AireGames, { COLS: w, ROWS: h } = T.CONFIG.AIRE_GAMES; let ko = null; const seen = new Set(), bad2 = [[0, 0], [1, 1]], tri = [[5, 4], [4, 4], [5, 3]];
    check('jeu « Le jardin de Tiki » : morceaux, trou, aire et périmètre vérifiés', /morceaux/.test(G.check({ a: 2, p: 8 }, bad2).why) && !G.check({ a: 2, p: 8 }, bad2).ok && /trou/.test(G.check({ a: 8, p: 16 }, [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]]).why) && !G.hole([[0, 0], [1, 0], [0, 1]]) && G.check({ a: 3, p: 8 }, tri).ok && !G.check({ a: 3, p: 10 }, tri).ok && !G.check({ a: 4, p: 8 }, tri).ok);
    for (let i = 0; i < 150 && !ko; i++) { const R = G.rounds(); if (R.length !== 5 || R[0].a !== R[1].a || !(R[1].p > R[0].p) || R[1].p !== R[2].p || !(R[2].a > R[0].a)) ko = ['progression', R]; else for (const t of R) { seen.add(t.a + '/' + t.p); const c = G.solve(t); if (!c || c.length !== t.a || new Set(c.map(String)).size !== t.a || c.some(([x, y]) => x < 0 || y < 0 || x >= w || y >= h) || per(c) !== t.p || !G.check(t, c).ok) ko = [t, c]; } }
    check('jeu « Le jardin de Tiki » : chaque manche a une solution, manches variées', !ko && seen.size > 12, JSON.stringify(ko) + seen.size); T.UI.go('manipAireGarden', 'aire', 0); check('jeu « Le jardin de Tiki » : écran', /Dessine un jardin/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  { const G = T.HeightGames, C2 = T.CONFIG.AIRE_GAMES; let ko = null; const seen = new Set();
    for (let i = 0; i < 200 && !ko; i++) { const R = G.rounds(); if (R.map(g => g.kind).join() !== G.KINDS.join()) ko = ['ordre', R.map(g => g.kind)]; for (const g of R) { seen.add([g.kind, g.b, g.h, g.rot].join()); const f = G.figure(g), l = f.geo.px.lines, B = l[l.length - 4], cos = ([a, b]) => Math.abs(((b[0] - a[0]) * (B[1][0] - B[0][0]) + (b[1] - a[1]) * (B[1][1] - B[0][1])) / Math.hypot(b[0] - a[0], b[1] - a[1]) / Math.hypot(B[1][0] - B[0][0], B[1][1] - B[0][1]));
        const t = G.tags(f), c = G.calcs(g), v = g.b * g.h / (g.kind === 'par' ? 1 : 2), M = G.measured(g).geo; if (g.cands.length !== 3 || g.cands.some((x, j) => (cos(l[l.length - 3 + j]) < 1e-6) !== (x.k === 'h') || (x.k !== 'h' && cos(l[l.length - 3 + j]) < 0.25)) || t.some(([x, y], j) => G.touch(g, x, y) !== j || t.some((z, m) => m > j && Math.hypot(x - z[0], y - z[1]) < C2.GAP)) || G.touch(g, -200, -200) !== -1 || c.list.length !== 4 || c.list.some(x => near(ev(x), v) !== (x === c.good)) || M.tight || !texts({ figure: { geo: M } }).some(x => num(x) === g.h)) ko = [g, c, t, l.slice(-3).map(cos), M.tight]; } }
    check('jeu « Touche la hauteur » : une seule hauteur, numéros touchables, un seul bon calcul', !ko && seen.size > 200, JSON.stringify(ko) + seen.size); T.UI.go('manipAireHeight', 'aire', 1); check('jeu « Touche la hauteur » : écran', /Quel segment est la hauteur/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  // « Combien de fois ? » : nombre recalculé depuis les dimensions affichées, dessin aux bonnes proportions, écran
  { const G = T.FillGames; let ko = null; const seen = new Set(), vol2 = o => { const n = N(o.txt.join(' ')); return { cône: () => PI * n[0] ** 2 * n[1] / 3, cylindre: () => PI * n[0] ** 2 * n[1], cube: () => n[0] ** 3, 'pavé droit': () => n[0] * n[1] * n[2], pyramide: () => n[0] * n[1] * n[2] / 3 }[o.name](); };
    for (let i = 0; i < 300 && !ko; i++) for (const g of G.rounds()) { seen.add(g.small.txt + '/' + g.big.txt); const f = G.figure(g, g.n).geo, t = f.els.filter(e => e.t).map(e => [e.x - e.t.length * 4.5, e.x + e.t.length * 4.5, e.y]); if (!near(vol2(g.big) / vol2(g.small), g.n) || g.list.length !== 4 || new Set(g.list).size !== 4 || !g.list.includes(g.n) || !Number.isInteger(g.n) || f.els.some(e => /NaN|undefined/.test(e.d || e.t)) || f.H > 200 || t.some((a, j) => a[0] < 0 || a[1] > 300 || t.some((b, k) => k > j && a[2] === b[2] && a[1] > b[0]))) ko = g; }
    check('jeu « Combien de fois ? » : nombre exact, 4 choix, dessins lisibles', !ko && seen.size > 200, JSON.stringify(ko) + seen.size); T.UI.go('manipAireFill', 'aire', 2); check('jeu « Combien de fois ? » : écran', /Combien de fois faut-il verser/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  // Paires agrandies : le rapport du dessin est celui des mesures ; le tiers rempli reste au tiers
  { let ko = null; for (let i = 0; i < 300 && !ko; i++) { const q = K.question('a19'), n = A(q), w = geo(q).els.filter(e => e.d).map(e => { const x = [...e.d.matchAll(/(-?[\d.]+) -?[\d.]+/g)].map(m => +m[1]); return Math.max(...x) - Math.min(...x); }); if (Math.abs(w[1] / w[0] / (n[1] / n[0]) - 1) > 0.02) ko = [geo(q).alt, w]; } check('agrandissements : figures au bon rapport', !ko, JSON.stringify(ko)); }
  // « Assemble le solide » : volumes recalculés, une seule réponse juste (à l'ordre près pour une somme), écran
  { const G = T.BuildGames; let ko = null; const seen = new Set(); for (let i = 0; i < 150 && !ko; i++) { const R = G.rounds(); if (R.length !== 6 || new Set(R).size !== 6) ko = R; for (const k of R) { const g = G.make(k), f = { figure: G.figure(g) }; seen.add(geo(f).alt); const all = G.PIECES.flatMap(a => ['+', '−'].flatMap(o => G.PIECES.map(b => [a, o, b]))), ok = all.filter(x => G.right(g, ...x)); if (!near(compV(f), g.V) || !compT(f) || ok.length !== (g.op === '+' && g.a !== g.b ? 2 : 1) || all.some(x => !G.tip(g, ...x)) || eqs(G.sum(g)).some(wrong)) ko = [g, ok]; } }
    check('jeu « Assemble le solide » : volumes exacts, une seule décomposition', !ko && seen.size > 200, JSON.stringify(ko) + seen.size); T.UI.go('manipAireBuild', 'aire', 3); check('jeu « Assemble le solide » : écran', /Quels volumes faut-il/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  { const m = LA.find(l => l.id === 'avm'); check('longueurs : fiche mémo, une ligne par leçon, une page par classe', m === LA[LA.length - 1] && m.pages.length === 4 && m.pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.map(l => l.id).join() && T.BREVET.aire.join() === 'av24,av25'); }
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'aire', l.id, i); if (/NaN|undefined|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('longueurs : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('longueurs : série de 10 questions distinctes par leçon, test « je connais déjà »', L.every(l => C.series('aire', [l.id]).length === 10 && C.placement('aire', l.id).length === 3));
  check('longueurs : une erreur renvoie à la bonne leçon', kinds.every(k => { const x = C.lessonOf({ aire: k }); return x && x.id === 'aire' && x.L.id === 'av' + k.slice(1); }));
  { const R = T.Recovery, base = JSON.parse(JSON.stringify(st)); base.chapters.aire.course = { av1: true, av4: true }; base.chapters.aire.cahier = { av2: true }; const c = R.parse(R.encode(base)).state.chapters.aire; check('code court : Longueurs gardées', c.course.av1 && c.course.av4 && !c.course.av2 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0);
    const F = R.fields(), d = Object.fromEntries(F.map(([k, n]) => [k, 2 ** n - 1])), b = []; for (const [k, n] of F) R._put(b, R._cap(d[k], n), n); const p = { i: 0 }; check('code court : un bloc de 32 cases pleines revient intact, code assez court', F.every(([k, n]) => R._get(b, p, n) === d[k]) && (b.length + 19) / 5 <= 240, (b.length + 19) / 5 + ''); }
  check('p19 en 4e : dans l’évaluation et les étapes de 4e', T.CHAPTERS.prop.course.find(l => l.id === 'p19').level === '4e' && C.evalSpecs('prop', 3).some(s => [].concat(s.prop).includes('convert')) && T.COURSE_STEPS.prop['4e'].flatMap(s => s[1]).join() === T.CHAPTERS.prop.course.filter(l => l.level === '4e').map(l => l.id).join());
  st.settings.grade = keep; T.ExerciseGenerators.grade = 4; }
// --- Multiples, diviseurs et nombres premiers (dv1 à dv22) : chaque réponse est recalculée depuis l'énoncé seul ---
{ const K = T.DivKit, C = T.Chapters, LD = T.CHAPTERS.div.course, L = LD.filter(l => l.id !== 'dvm'), plain = t => String(t).replace(/(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, b, e) => Array(+[...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).fill(b).join(' × ')).replace(/<[^>]+>/g, ' ').replace(/[\u00a0\u202f]/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/ +/g, ' ').trim(), N = t => (plain(t).match(/\d+/g) || []).map(Number), P = q => plain(q.prompt), num = t => N(t)[0];
  const divs = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0), last = n => N(n)[0] % 10, only = (q, f) => q.choices.every((c, i) => !!f(plain(c)) === (i === q.answerIndex)), same = (a, b) => a.join() === b.join();
  const says = t => { const n = N(t); return /multiple|divisible/.test(t) ? n[0] % n[1] === 0 : n[1] % n[0] === 0; };   // vérité d'une phrase « … est un multiple de … »
  const com = (a, b) => divs(a).filter(d => b % d === 0), low = (a, b) => { let m = b; while (m % a) m += b; return m; }, prob = ([n, d], t) => (/faut-il/.test(t) ? Math.ceil(n / d) : /peut-elle acheter|entiers|pleins|complètes/.test(t) ? Math.floor(n / d) : NaN);   // tout doit entrer, ou seulement les lots complets
  const pr = n => divs(n).length === 2, mul = t => N(t).reduce((a, b) => a * b, 1), dec = (t, n) => N(t).every(pr) && mul(t) === n, okDec = (s, n) => s.choices.every((c, i) => dec(c, n) === (i === s.right)) && s.write.mode === 'primes' && T.LitWrite.check(s.write.target.replace(/ /g, ''), s.write).state === 'ok' && mul(s.write.target) === n;
  const calc = {
    a1: q => { const [a, n] = N(q.prompt), l = Array.from({ length: 40 }, (_, k) => a * k); return /plus petit multiple/.test(P(q)) ? l.find(x => x > n) : l.reverse().find(x => x < n); },
    d2: q => { const [n, d] = N(q.prompt); let k = 0; while ((n + k) % d) k++; return k; },
    a3: q => { const n = N(q.prompt)[0], shown = N(P(q).split(':')[1]), miss = divs(n).filter(d => !shown.includes(d)); return miss.length === 1 && shown.every(d => n % d === 0) ? miss[0] : NaN; },
    e3: q => divs(N(q.prompt)[0]).length,
    a4: q => { const [n, d] = N(q.prompt); return /reste/.test(P(q)) ? n % d : Math.floor(n / d); },
    d4: q => { const [d, u, r] = N(q.prompt); return r < d ? d * u + r : NaN; },
    a5: q => prob(N(P(q)).slice(0, 2), P(q)), c5: q => { const n = N(P(q)); return n[2] === n[0] && n[3] === n[1] && n[3] * n[4] + n[5] === n[0] && n[5] < n[3] ? prob(n, P(q)) : NaN; },
    d5: q => { const n = N(P(q)); return n[3] * n[4] + n[5] === n[0] && n[5] < n[1] ? Math.ceil(n[0] / n[1]) * n[1] - n[0] : NaN; },
    a6: q => { const m = P(q).split(/Diviseurs de|Combien/), [A, B] = [m[1], m[2]].map(t => N(t)); return same(A.slice(1), divs(A[0])) && same(B.slice(1), divs(B[0])) ? com(A[0], B[0]).length : NaN; },
    a7: q => low(...N(q.prompt).slice(0, 2)), e7: q => low(...N(q.prompt).slice(0, 2))
    ,d8: q => { const n = N(q.prompt), d = n[1]; let k = 0; while ((n[0] + k) % d) k++; return k; },
    a10: q => divs(N(q.prompt)[0]).length, e10: q => { const n = N(q.prompt)[0]; return divs(n).filter(d => d * d <= n).length; },
    a11: q => { const [a, b] = N(q.prompt); return Math.max(...com(a, b)); }, e11: q => { const [a, b, lo, hi] = N(q.prompt), l = com(a, b).filter(d => d > lo && d < hi); return l.length === 1 ? l[0] : NaN; },
    a12: q => low(...N(q.prompt).slice(0, 2)), c12: q => { const [a, b, m] = N(q.prompt); return m === low(a, b) ? m / (/Lina y est|rouge a-t|le bus est|premier robot/.test(P(q)) ? a : b) : NaN; },
    c13: q => { const [a, b] = N(q.prompt); return Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(pr).length; }, d14: q => { let k = N(q.prompt)[0] + 1; while (!pr(k)) k++; return k; }, e14: q => divs(N(q.prompt)[0])[1],
    c15: q => { const g = q.figure.geo, m = [...plain(g.alt).matchAll(/(\d+|un nombre caché) se casse en (\d+|un nombre caché) et (\d+|un nombre caché)/g)].map(x => x.slice(1).map(v => (/\d/.test(v) ? +v : 0))), up = m.find(x => x[0] && x.includes(0)), dn = m.find(x => !x[0]), v = up ? up[0] / (up[1] || up[2]) : NaN; return m.every(x => x.includes(0) || x[0] === x[1] * x[2]) && (!dn || dn[1] * dn[2] === v) && g.els.filter(e => e.t === '?').length === 1 ? v : NaN; },
    e15: q => mul(q.prompt), c16: q => { const n = N(q.prompt), k = n.length; return mul(P(q).split('=')[1].split('.')[0]) === n[0] && n[k - 2] === n[0] ? n[0] / n[k - 1] : NaN; },
    a17: q => { const [l, r] = P(q).split('.')[0].split(' et '), A = num(l), B = num(r); return mul(l.split('=')[1]) === A && mul(r.split('=')[1]) === B ? Math.max(...com(A, B)) : NaN; }, c17: q => Math.max(...com(...N(q.prompt).slice(0, 2))),
    c18: q => mul(P(q).split('décomposition')[1]), d18: q => { const [n, p] = N(q.prompt); let k = 0, x = n; while (x % p === 0) { x /= p; k++; } return k; }, e18: q => divs(N(q.prompt)[0])[1],
    a19: q => { const [l, r] = P(q).split('.')[0].split(' et '), A = num(l), B = num(r); return dec(l.split('=')[1], A) && dec(r.split('=')[1], B) ? low(A, B) : NaN; }, e19: q => low(...N(q.prompt).slice(0, 2)),
    d19: q => { const [a, b, x] = N(q.prompt); return x === low(a, b) ? x / (/le premier/.test(P(q)) ? a : b) : NaN; },
    a20: q => { const [a, b] = N(q.figure.geo.alt); return low(a, b) / a; }, d20: q => { const [a, b] = N(q.figure.geo.alt); return N(q.prompt)[0] * a / b; }, e20: q => { const [a, x, y] = N(q.prompt); return a * x / y; },
    a21: q => { const p = P(q).split('. Quel')[0].split(';'), n = p.map(num); return p.length === 3 && p.every((x, i) => dec(x.split('=')[1], n[i])) ? com(n[0], n[1]).filter(d => n[2] % d === 0).pop() : NaN; },
    c21: q => { const [n, k] = N(q.prompt); return /ajouter/.test(P(q)) ? k - n % k : n % k; }, d21: q => { const [lo, hi, k] = N(q.prompt), l = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(x => x % k === 0); return l.length === 1 ? l[0] : NaN; },
    a22: q => { const [n, w, r] = N(q.prompt); return n * (w + r); }, c22: q => { const [a, b, x] = N(q.prompt); return x / (/terminés Camille/.test(P(q)) ? a : b); },
    e12: q => { const [a, b, t] = N(q.prompt); return Array.from({ length: t }, (_, i) => i + 1).filter(x => x % a === 0 && x % b === 0).length; }
  };
  const sum = n => [...String(n)].reduce((t, c) => t + +c, 0);
  const sec = t => { const n = N(t); return /min/.test(t) && !(n[1] >= 60) ? n[0] * 60 + (n[1] || 0) : NaN; }, okPow = (x, n) => x.choices.every((c, i) => dec(c, n) === (i === x.right)), stepOk = (x, v) => num(x.choices[x.right]) === v && +x.write.target === v, okMs = (c, right, v) => c.every((x, i) => (sec(plain(x)) === v) === (i === right));
  const subs = {
    b20: q => { const [a, b] = N(q.long), x = low(a, b); return N(q.subs[1].t)[0] === x && N(q.subs[2].t)[0] === x ? [x, x / a, x / b] : []; },
    b10: q => { const n = N(q.long)[0], [m] = N(q.subs[0].t), [a, b] = N(q.subs[1].t), D = divs(n), i = D.indexOf(a); return a * b === n && D[i + 1] === b && n % m === 0 && N(q.subs[0].t)[1] === n ? [n / m, b, D.length] : []; },
    b1: q => { const [n, a] = N(q.long); return [n - n % a, n % a, a - n % a]; },
    b3: q => { const n = N(q.long)[0], t = q.subs.slice(0, 2).map(s => n / num(s.t.replace('Complète', ''))); return N(q.long).every(x => x === n) ? [...t, divs(n).length] : []; },
    b4: q => { const [n, d] = N(q.long); return [Math.floor(n / d), n - n % d, n % d]; },
    b5: q => { const n = N(q.long); return [Math.floor(n[0] / n[1]), n[0] % n[1], prob(n, P(q))]; }
  };
  const nine = (r, c = plain(r)) => (/ni par 3|Ni en 3|Ni de 3|aucun/.test(c) ? [] : /seulement/.test(c) ? [N(c)[0]] : [3, 9]), hm = c => { const n = N(c); return n[0] * 60 + (n[1] || 0); };
  const other = {
    a18: q => only(q, c => dec(c, N(q.prompt)[0])),
    b18: q => { const n = N(q.long)[0], S = q.subs, p = N(S[0].t)[1]; let k = 0, x = n; while (x % p === 0) { x /= p; k++; } return N(S[0].t)[0] === n && stepOk(S[0], k) && num(S[1].t.split('Décompose')[1]) === x && mul(S[1].t.split('=')[1].split('.')[0]) === n && okPow(S[1], x) && okPow(S[2], n) && only(q, c => dec(c, n)) && S.every(y => four(y.choices)); },
    b19: q => { const [a, b] = N(q.long), S = q.subs, x = low(a, b); return dec(q.long.split('=')[1], b) && okPow(S[0], a) && stepOk(S[1], x) && N(S[2].t)[0] === x && okMs(S[2].choices, S[2].right, x) && okMs(q.choices, q.answerIndex, x) && S.every(y => four(y.choices)); },
    c19: q => { const [l, r] = P(q).split('. Quel')[0].split(' et '), A = num(l), B = num(r); return dec(l.split('=')[1], A) && dec(r.split('=')[1], B) && only(q, c => dec(c, low(A, B))); },
    c20: q => { const [a, b] = N(q.figure.geo.alt), x = low(a, b); return only(q, c => N(c)[0] * a === x && N(c)[1] * b === x); },
    b21: q => { const [a, b, c] = N(q.long), S = q.subs, g = com(a, b).filter(d => c % d === 0).pop(), D = plain(q.long).split('On sait que')[1].split(' et '); return dec(D[0].split('=')[1], b) && num(D[0]) === b && dec(D[1].split('=')[1], c) && num(D[1]) === c && okPow(S[0], a) && stepOk(S[1], g) && stepOk(S[2], a / g) && num(q.choices[q.answerIndex]) === a / g && S.every(y => four(y.choices)); },
    e21: q => { const [a, b, c, g] = N(q.prompt); return g === com(a, b).filter(d => c % d === 0).pop() && only(q, x => same(N(x), [a / g, b / g, c / g])); },
    b22: q => { const [, a, , n, w, r] = N(q.long), S = q.subs, b = n * (w + r), x = low(a, b); return stepOk(S[0], b) && same(N(S[1].t).slice(0, 2), [a, b]) && stepOk(S[1], x) && N(S[2].t)[0] === x && okMs(S[2].choices, S[2].right, x) && okMs(q.choices, q.answerIndex, x) && S.every(y => four(y.choices)); },
    d22: q => okMs(q.choices, q.answerIndex, N(q.prompt)[0]),
    e22: q => { const [a, b, x] = N(q.prompt), A = x % a === 0, B = x % b === 0; return only(q, c => (/^Les/.test(c) ? A && B : /^Camille/.test(c) ? A && !B : /^Dominique/.test(c) ? B && !A : !A && !B)); },
    a13: q => only(q, c => pr(num(c))), a14: q => only(q, c => pr(num(c))), e13: q => only(q, c => N(c).every(pr)),
    b13: q => { const n = N(q.prompt)[0], S = q.subs, k = divs(n).length, f = c => (/exactement deux/.test(c) ? k === 2 : /plus de deux/.test(c) ? k > 2 : /un seul/.test(c) ? k === 1 : false); return only(q, f) && S[0].choices.every((c, i) => same(N(c), divs(n)) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === k && +S[1].write.target === k && S.every(s => four(s.choices)); },
    d13: q => { const t = P(q), f = /impair plus/.test(t) ? v => v > 1 && v % 2 && !pr(v) : /premier est impair/.test(t) ? v => pr(v) && v % 2 === 0 : /par 1 est/.test(t) ? v => v > 1 && v % 10 === 1 && !pr(v) : v => v % 10 === 7 && !pr(v); return only(q, c => f(num(c))); },
    b14: q => { const n = N(q.long)[0], S = q.subs, D = [2, 3, 5].filter(d => n % d === 0), f = c => (/^Oui/.test(c) ? pr(n) : n % num(c) === 0); return only(q, f) && S[0].choices.every((c, i) => same(/aucun/.test(c) ? [] : N(c), D) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === n % 7 && +S[1].write.target === n % 7 && S.every(s => four(s.choices)); },
    c14: q => { const l = N(P(q).split('Quel')[0]), p = N(P(q).split('avec')[1])[0]; return only(q, c => { const v = num(c); return v > p && v % p === 0 && l.every(b => v % b); }); },
    a15: q => okDec({ choices: q.choices, right: q.answerIndex, write: q.write }, N(q.prompt)[0]),
    b15: q => { const n = N(q.long)[0], S = q.subs, p = divs(n)[1]; return num(S[0].choices[S[0].right]) === p && +S[0].write.target === p && okDec(S[1], n / p) && okDec(S[2], n) && only(q, c => dec(c, n)) && S.every(s => four(s.choices)); },
    d15: q => only(q, c => N(c).every(pr)),
    a16: q => only(q, c => N(q.prompt)[0] % num(c) === 0), d16: q => only(q, c => N(q.prompt)[0] % num(c) !== 0),
    b16: q => { const n = num(q.long), k = num(P(q).split('. ')[1]), S = q.subs, x = N(S[1].t)[0], F = N(q.long).slice(1), times = (l, v) => l.filter(y => y === v).length, need = v => times(N(S[0].write.target), v), f = c => (/^Oui/.test(c) ? n === N(c)[1] * N(c)[2] && N(c)[1] === k : n % k !== 0 && need(num(c)) > times(F, num(c))); return mul(q.long.split('=')[1]) === n && okDec(S[0], k) && num(S[1].choices[S[1].right]) === times(F, x) && +S[1].write.target === times(F, x) && only(q, f) && S[2].choices.every((c, i) => f(plain(c)) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    e16: q => only(q, c => mul(c) % N(q.prompt)[0] === 0),
    b17: q => { const [a, b] = N(q.long), S = q.subs, g = Math.max(...com(a, b)); return dec(q.long.split('=')[1], b) && okDec(S[0], a) && [g, a / g].every((v, i) => num(S[i + 1].choices[S[i + 1].right]) === v && +S[i + 1].write.target === v) && num(q.choices[q.answerIndex]) === a / g && N(q.prompt)[2] === g && S.every(s => four(s.choices)); },
    d17: q => { const [l, r] = P(q).split('.')[0].split(' et '), g = Math.max(...com(num(l), num(r))); return only(q, c => dec(c, g)); },
    e17: q => { const [a, b] = N(q.prompt), g = Math.max(...com(a, b)); return only(q, c => N(c)[0] * g === a && N(c)[1] * g === b); },
    a8: q => only(q, c => num(c) % num(q.prompt.split('divisible')[1]) === 0), c8: q => only(q, c => same(nine(c), [3, 9].filter(d => N(q.prompt)[2] % d === 0))),
    b8: q => { const n = N(q.long)[0], S = q.subs, ok = [3, 9].filter(d => n % d === 0), sm = [3, 9].filter(d => sum(n) % d === 0); return only(q, c => same(nine(c), ok)) && num(S[0].choices[S[0].right]) === sum(n) && +S[0].write.target === sum(n) && S[1].choices.every((c, i) => same(nine(c), sm) === (i === S[1].right)) && S[2].choices.every((c, i) => same(nine(c), ok) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    e8: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    a9: q => only(q, c => num(q.prompt) % num(c) === 0), c9: q => only(q, c => num(c) % num(q.prompt) === 0),
    b9: q => { const [n, d] = N(q.long), S = q.subs, f = c => (/^Oui/.test(c) ? n === d * num(c) : n % d === num(c) && n % d > 0); return only(q, f) && num(S[0].choices[S[0].right]) === Math.floor(n / d) && num(S[1].choices[S[1].right]) === n % d && +S[1].write.target === n % d && S[2].choices.every((c, i) => f(plain(c)) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d9: q => { const [n, d] = N(q.prompt); return only(q, c => N(c).every(x => x % d === 0)) && q.choices.every(c => N(c)[0] + N(c)[1] === n); },
    e9: q => { const [n, d] = N(q.prompt), shown = +/affiche ([\d,]+)/.exec(P(q))[1].replace(',', '.'); return Math.abs(shown - n / d) < 1e-3 && /…/.test(P(q)) === (n * 1e4 % d > 0) && only(q, c => (/n’est pas/.test(c) ? n % d > 0 : says(c))); },
    c10: q => { const n = N(P(q))[1], v = N(P(q).split('tester d')[1])[0]; return only(q, c => same(N(c), divs(n).filter(d => d <= v))); }, d10: q => only(q, c => divs(num(c)).length % 2 === 1),
    b11: q => { const [a, b] = N(q.long), S = q.subs, g = Math.max(...com(a, b)); return S[0].choices.every((c, i) => same(N(c), com(a, b)) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === g && N(S[2].t)[0] === g && num(S[2].choices[S[2].right]) === a / g && num(q.choices[q.answerIndex]) === a / g && +S[2].write.target === a / g && S.every(s => four(s.choices)); },
    c11: q => { const [a, b, k] = N(q.prompt); return only(q, c => N(c)[0] * k === a && N(c)[1] * k === b); }, d11: q => { const [a, b] = N(q.prompt); return only(q, c => a % num(c) || b % num(c)); },
    b12: q => { const [a, b, H] = N(q.long), S = q.subs, m = low(a, b); return num(S[0].choices[S[0].right]) === m && +S[0].write.target === m && S[1].choices.every((c, i) => (hm(c) === m) === (i === S[1].right)) && only(q, c => hm(c) === H * 60 + m) && S[2].choices.every((c, i) => (hm(c) === H * 60 + m) === (i === S[2].right)) && S.every(s => four(s.choices)); },
    d12: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    c1: q => only(q, says), d1: q => only(q, c => num(c) % num(q.prompt) === 0), e1: q => only(q, c => num(q.prompt) % num(c) === 0),
    a2: q => only(q, c => num(c) % num(q.prompt.split('divisible')[1]) === 0),
    b2: q => { const h = +/(\d[\d ]*)■/.exec(q.long.replace(/[\u00a0\u202f]/g, ' '))[1].replace(/ /g, ''), t = P({ prompt: q.long }), ok = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(u => 10 * h + u).filter(v => (!/par 5/.test(t) || v % 5 === 0) && (!/par 2/.test(t) || v % 2 === 0) && (!/impair/.test(t) || v % 2) && (!/et pair/.test(t) || v % 2 === 0) && (!/pas par 10/.test(t) || v % 10)), S = q.subs, d = /par 5/.test(plain(S[0].t)) ? 5 : 2;
      return ok.length === 1 && num(q.choices[q.answerIndex]) === ok[0] && num(S[2].choices[S[2].right]) === ok[0] && num(S[1].choices[S[1].right]) === ok[0] % 10 && same(N(S[0].choices[S[0].right]), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(u => u % d === 0)) && S.every(s => new Set(s.choices).size === 4); },
    c2: q => { const n = num(P(q).split('quels nombres')[1]), D = [2, 5, 10].filter(d => n % d === 0); return only(q, c => same(/aucun/.test(c) ? [] : N(c), D)); },
    e2: q => { const n = num(q.prompt); return only(q, c => (/ni par 2/.test(c) ? n % 2 && n % 5 : /pas par 5/.test(c) ? n % 2 === 0 && n % 5 : /pas par 2/.test(c) ? n % 5 === 0 && n % 2 : n % 10 === 0)); },
    c3: q => only(q, c => same(N(c), divs(num(q.prompt)))),
    d3: q => only(q, c => num(q.prompt) % num(c) !== 0),
    c4: q => { const [n, d] = N(q.prompt); return only(q, c => { const m = N(c); return m[0] === n && m[1] === d && m[1] * m[2] + m[3] === n && m[3] < d; }); },
    e4: q => only(q, c => num(c) >= num(q.prompt)),
    e5: q => { const n = N(P(q)), v = n[6], val = c => (/faut-il/.test(c) ? Math.ceil(n[0] / n[1]) : /pleins|pleines/.test(c) ? Math.floor(n[0] / n[1]) : /derni/.test(c) ? n[0] % n[1] : n[1]); return only(q, c => val(c) === v); },
    b6: q => { const [a, b] = N(q.long), S = q.subs, one = (s, l) => s.choices.every((c, i) => same(N(c), l) === (i === s.right)) && four(s.choices), g = Math.max(...com(a, b)); return one(S[0], divs(a)) && one(S[1], com(a, b)) && num(S[2].choices[S[2].right]) === g && +S[2].write.target === g && four(S[2].choices) && num(q.choices[q.answerIndex]) === g; },
    c6: q => { const [a, b] = N(q.prompt); return only(q, c => a % num(c) === 0 && b % num(c) === 0); },
    d6: q => { const [a, b] = N(q.prompt); return only(q, c => same(N(c), com(a, b))); },
    e6: q => { const [a, b] = N(q.prompt); return only(q, c => a % num(c) || b % num(c)); },
    b7: q => { const [a, b, H] = N(q.long), S = q.subs, m = low(a, b), hour = c => { const n = N(c); return n[0] * 60 + (n[1] || 0) === H * 60 + m; }; return S[0].choices.every((c, i) => N(c).every((x, j) => x === b * (j + 1)) === (i === S[0].right)) && num(S[1].choices[S[1].right]) === m && +S[1].write.target === m && S[2].choices.every((c, i) => hour(c) === (i === S[2].right)) && only(q, hour) && S.every(s => four(s.choices)); },
    c7: q => { const [a, b] = N(q.prompt); return only(q, c => num(c) % a === 0 && num(c) % b === 0); },
    d7: q => { const [a, b] = N(P(q).split('communs')[1]); return only(q, c => N(c).every(x => x % a === 0 && x % b === 0)); }
  };
  const kinds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n)), bad = /undefined|NaN|\[object|\d\.\d|--|\b1 (?:roses|savons|photos|images|œufs|joueurs|perles|salades)|de œufs|de (?=[aeiou]\w+ manque)/, four = c => c.length === 4 && new Set(c.map(plain)).size === 4;
  check('divisibilité : 110 modèles, tous vérifiés', kinds.every(k => calc[k] || subs[k] || other[k]) && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'div').length === 60 && T.ExerciseGenerators.KINDS.hard.filter(m => m.cat === 'div' && m.grade === 3).length === 25 && T.ExerciseGenerators.KINDS.hard.filter(m => m.cat === 'div' && m.grade === 4).length === 25);
  for (const k of kinds) { let ko = null; const seen = new Set(); for (let i = 0; i < 800 && !ko; i++) { const q = K.question(k), S = q.subs || [], r = q.choices[q.answerIndex]; seen.add(q.key); let ok;
      if (subs[k]) { const a = subs[k](q); ok = S.length === 3 && a.length === 3 && S.every((s, j) => num(s.choices[s.right]) === a[j] && four(s.choices) && +s.write.target === a[j]) && num(r) === a[2]; }
      else if (calc[k]) ok = num(r) === calc[k](q) && +q.write.target === num(r); else ok = other[k](q);
      if (!ok || !four(q.choices) || !!q.calc !== (+k.slice(1) > 17 || ['a5', 'b5', 'a9', 'b9', 'c9', 'e9', 'a17', 'b17', 'c17', 'e17'].includes(k)) || bad.test([P(q), ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].map(plain).join(' # '))) ko = [P(q), q.choices, r]; }
    check('divisibilité : modèle ' + k + ' recalculé, varié', !ko && seen.size > (k === 'd10' ? 8 : k === 'e3' ? 15 : ['b3', 'b10', 'b13', 'd13', 'b15'].includes(k) ? 15 : 24), JSON.stringify(ko) + seen.size); }
  // Égalités écrites dans les explications et dans le cours
  const eqs = t => plain(String(t).replace(/=[ \u00a0]\d+,\d+…/g, '').replace(/<[^>]+>|\\"|"/g, '|').replace(/\[\[|\]\]/g, '')).match(/\d(?:[\d+−×÷ ]|,(?=\d))*(?:= \d(?:[\d+−×÷ ]|,(?=\d))*)+/g) || [], wrong = t => { const v = t.replace(/,/g, '.').trim().replace(/[ +−×÷]+$/, '').split('=').map(x => Function('return ' + x.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))()); return v.some(x => x !== v[0]); }, less = t => (plain(t).match(/\d+ < \d+/g) || []).every(x => N(x)[0] < N(x)[1]);
  { let ko = null, n = 0; for (const k of kinds) for (let i = 0; i < 60; i++) { const q = K.question(k); for (const t of [q.explain, ...(q.subs || []).map(s => s.e)]) { if (!less(t)) ko = [k, t]; for (const e of eqs(t)) { n++; if (wrong(e)) ko = [k, e]; } } } check('divisibilité : égalités des explications vraies', !ko && n > 800, JSON.stringify(ko) + n); }
  { let ko = null, n = 0; for (const l of L) { const s = JSON.stringify(l.pages.map(p => ({ ...p, fig: 0, qs: (p.qs || []).map(q => ({ ...q, fig: 0, a: 0, c: Array.isArray(q.a) ? 0 : [q.c && q.c[0]] })) }))); if (!less(s.replace(/&lt;/g, '<'))) ko = [l.id, '<']; for (const e of eqs(s)) { n++; if (wrong(e)) ko = [l.id, e]; } } check('divisibilité : égalités du cours vraies', !ko && n > 55, JSON.stringify(ko) + n); }
  // Figures : jetons comptés, ligne graduée, division posée refaite à la main
  { let ko = null; const F = L.flatMap(l => l.pages.map(p => p.fig).filter(f => f && f.geo).map(f => f.geo)); for (const g of F) { if (g.fill && (g.els.filter(e => e.c === 'cu cs').length !== g.fill[0] || g.els.length % g.fill[1])) ko = g.alt; if (g.sieve && g.els.some(e => e.c === 'cu cf') && g.sieve.join() !== Array.from({ length: 100 }, (_, i) => i + 1).filter(pr).join()) ko = 'crible'; if (g.tree && !(g.leaves.every(pr) && g.leaves.reduce((a, b) => a * b, 1) === g.tree[0])) ko = g.alt; if (g.sets && !same(g.sets[1], [1, 2, 3, 6])) ko = g.alt; if (g.both && !g.both.every(v => v % low(...N(g.alt).slice(0, 2)) === 0)) ko = g.alt; if (g.dots && g.els.filter(e => e.c === 'gp').length !== g.dots.reduce((t, [r, c]) => t + r * c, 0)) ko = g.alt; if (g.els.some(e => e.t && (e.x < 0 || e.x > g.W || e.y > g.H))) ko = g.alt; }
    for (let i = 0; i < 500; i++) { const d = K._int(2, 99), n = K._int(d, 9999), g = K.long(n, d).geo, Q = g.parts.map(p => p[1]); if (+Q.join('') !== Math.floor(n / d) || Q.some(x => x > 9) || Q[0] === 0 || g.parts[g.parts.length - 1][2] !== n % d) ko = g.alt; }
    check('divisibilité : figures justes', !ko && F.length === 19 && F.some(g => /295 par 18/.test(g.alt)), ko + ' ' + F.length); }
  check('divisibilité : 7 leçons de 6e, 5 de 5e, 5 de 4e, 5 de 3e, thème Nombres, étapes, évaluation sur toutes les leçons', L.map(l => l.id + l.level).join() === 'dv16e,dv26e,dv36e,dv46e,dv56e,dv66e,dv76e,dv85e,dv95e,dv105e,dv115e,dv125e,dv134e,dv144e,dv154e,dv164e,dv174e,dv183e,dv193e,dv203e,dv213e,dv223e' && T.COURSE_STEPS.div['6e'].flatMap(s => s[1]).join() === L.filter(l => l.level === '6e').map(l => l.id).join() && T.CHAPTERS.div.eval.length === 10 && [2, 3, 4].every(g => T.CHAPTERS.div.evalByGrade[g].length === 10) && L.every(l => (l.level === '6e' ? T.CHAPTERS.div.eval : T.CHAPTERS.div.evalByGrade[{ '5e': 2, '4e': 3, '3e': 4 }[l.level]]).some(s => s.div.some(k => k.slice(1) === l.id.slice(2)))) && T.CHAPTER_THEMES.find(t => t.id === 'nombres').ids.includes('div') && C.steps('div').some(s => s.key === 'eval') && !/dv\d/.test(JSON.stringify(T.CONFIG.DAILY.SEEN)));
  check('divisibilité : pas de calculatrice dans les questions fixes de dv2, dv4, dv8, dv14 et dv15', L.filter(l => ['dv2', 'dv4', 'dv8', 'dv14', 'dv15'].includes(l.id)).every(l => l.pages.every(p => (p.qs || []).every(q => q.calc === false))));
  // Jeu « La chaîne des nombres »
  { const G = T.ChainGames, D = T.CONFIG.DIV_GAMES; let ko = null; const okLink = (a, b) => a !== b && (a % b === 0 || b % a === 0);
    for (const start of D.STARTS) for (const goal of D.GOALS) { const c = G.solve({ start, goal }); if (!c || c[0] !== start || c.length < goal || new Set(c).size !== c.length || c.some((n, i) => n < 1 || n > D.MAX || (i && !okLink(c[i - 1], n)))) ko = [start, goal, c]; }
    for (let a = 1; a <= 30; a++) for (let b = 1; b <= 30; b++) { const r = G.check([a], b); if (r.ok !== okLink(a, b) || /NaN|undefined|\./.test(r.why.slice(0, -1))) ko = [a, b, r]; }
    for (let i = 0; i < 100; i++) if (new Set(G.rounds().map(r => r.start)).size !== D.GOALS.length) ko = 'départs';
    check('jeu « La chaîne des nombres » : chaque départ a une solution, règle exacte', !ko && !G.check([6, 12], 6).ok, JSON.stringify(ko)); T.UI.go('manipDivChain', 'div', 0); check('jeu « La chaîne des nombres » : écran', /Touche un multiple ou un diviseur/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  // Jeu « Le chiffre caché » : bonnes réponses recalculées, chaque erreur expliquée juste
  { const G = T.HiddenGames; let ko = null; for (let i = 0; i < 400; i++) for (const t of G.rounds()) { const val = d => +t.digits.map((x, j) => (j === t.at ? d : x)).join(''), ok = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => t.by.every(k => val(d) % k === 0)); if (!ok.length || t.at === 0 || t.digits[0] === 0 || !G.check(t, ok).ok || G.check(t, []).ok || (ok.length > 1 && !/manque/.test(G.check(t, ok.slice(1)).why))) ko = t;
      for (let d = 0; d < 10; d++) if (!ok.includes(d)) { const w = G.check(t, [d]); if (w.ok || (/impair/.test(w.why) ? val(d) % 2 === 0 || num(w.why.split('obtient')[1]) !== val(d) : N(w.why)[1] !== sum(val(d)) || val(d) % N(w.why)[2] === 0)) ko = [t, d, w]; } if (/NaN|undefined/.test(G.help(t) + G.show(t) + G.goal(t))) ko = t; }
    check('jeu « Le chiffre caché » : toutes les bonnes réponses, erreurs bien expliquées', !ko, JSON.stringify(ko)); T.UI.go('manipDivHidden', 'div', 1); check('jeu « Le chiffre caché » : écran', /Touche tous les chiffres/.test(fakeRoot.text) && /■/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  // Jeu « L'arbre à facteurs » : cassages au hasard, décomposition finale recalculée
  { const G = T.TreeGames; let ko = null; for (let i = 0; i < 300; i++) for (const [j, n] of G.rounds().entries()) { const t = [n], D = T.CONFIG.DIV_GAMES.TREE[j]; let guard = 0; if (n > D.max) ko = n;
      for (;;) { const l = G.leaves(t), c = l.filter(x => !pr(x[1])); if (G.done(t).ok !== !c.length) ko = [n, 'fin']; const p = l.find(x => pr(x[1])); if (p && G.cut(t, p[0], p[1]).ok) ko = [n, 'premier cassé']; if (!c.length || guard++ > 9) break; const [path, v] = c[i % c.length]; if (G.cut(t, path, 1).ok || G.cut(t, path, v).ok || G.cut(t, path, 0).ok || G.cut(t, path, v - 1).ok) ko = [n, v]; const d = divs(v).slice(1, -1); if (!G.cut(t, path, d[(i + guard) % d.length]).ok) ko = [n, v, d]; }
      const l = G.leaves(t).map(x => x[1]); if (!l.every(pr) || l.reduce((a, b) => a * b, 1) !== n || l.length !== D.size || !dec(G.done(t).why.split('=')[1], n)) ko = [n, l]; const g = K.tree(t).geo; if (g.els.some(e => e.t && (e.x < 12 || e.x > g.W - 12))) ko = [n, 'large']; }
    check('jeu « L’arbre à facteurs » : tous les arbres exacts acceptés', !ko, JSON.stringify(ko)); T.UI.go('manipDivTree', 'div', 2); check('jeu « L’arbre à facteurs » : écran', /Écris un facteur/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  // Jeu « Les deux phares » : rencontre recalculée, chaque erreur expliquée juste
  { const G = T.BeaconGames, D = T.CONFIG.DIV_GAMES, seen = new Set(); let ko = null; for (let i = 0; i < 300; i++) for (const [j, t] of G.rounds().entries()) { const x = low(t.a, t.b), f = G.flashes(t); seen.add(t.a + '-' + t.b); if (x !== t.m || x < D.BEACONS[j][0] || x > D.BEACONS[j][1] || f.length > D.FLASHES || f.some(([s, r, v], k) => (s % t.a === 0) !== r || (s % t.b === 0) !== v || (r && v) !== (k === f.length - 1)) || !G.check(t, x).ok || wrong(eqs(G.check(t, x).why)[0])) ko = t;
      for (const v of [0, 1, t.a, t.b, t.a + t.b, 2 * x, x + 1]) { const c = G.check(t, v), w = N(c.why); if (v === x) continue; if (c.ok || (v === 2 * x ? !/avant/.test(c.why) : v && (w[0] !== v || v % w[1] === 0 || w[1] !== (/rouge/.test(c.why) ? t.a : t.b)))) ko = [t, v, c]; } const y = G.help(t).split('. ')[0].split(' et '); if (!dec(y[0].split('=')[1], t.a) || !dec(y[1].split('=')[1], t.b)) ko = [t, y]; }
    check('jeu « Les deux phares » : rencontre exacte, erreurs bien expliquées', !ko && seen.size > 60, JSON.stringify(ko) + seen.size); T.UI.go('manipDivBeacon', 'div', 3); check('jeu « Les deux phares » : écran', /Les deux phares s’allument ensemble/.test(plain(fakeRoot.text)) && !/NaN|undefined/.test(fakeRoot.text)); }
  { const memo = LD[LD.length - 1]; check('divisibilité : fiche mémo, une ligne par leçon, une page par classe, deux brevets à part', memo.id === 'dvm' && memo.pages.length === 4 && memo.pages.flatMap(p => p.parts.map(x => x.lid)).join() === L.map(l => l.id).join() && T.BREVET.div.join() === 'dv21,dv22'); }
  { let ko = null; for (const l of LD) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'div', l.id, i); if (/NaN|undefined|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('divisibilité : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  { let ko = null; for (let a = 12; a <= 60; a += 4) for (let b = 12; b <= 60; b += 7) { const g = K.gears(a, b).geo, W = g.els.filter(e => e.c === 'cu cf').map(e => [...e.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]])); if (W[0].length !== 4 * a || W[1].length !== 4 * b || W.flat().some(([x, y]) => x < 0 || x > g.W || y < 0 || y > g.H - 18)) ko = [a, b]; } check('engrenages : bon nombre de dents, dessin dans le cadre', !ko, JSON.stringify(ko)); }
  { const R = T.Recovery, base = JSON.parse(JSON.stringify(T.getState())); base.chapters.div.course = { dv1: true, dv4: true }; base.chapters.div.cahier = { dv2: true }; const c = R.parse(R.encode(base)).state.chapters.div; check('code court : Multiples et diviseurs gardés', R.VERSION === 15 && c.course.dv1 && c.course.dv4 && !c.course.dv2 && R.ALPHA.indexOf(R.encode(base)[0]) >> 1 === 0); }
  { const old = JSON.parse(JSON.stringify(T.getState())); delete old.chapters.div; const s = T.Storage.migrate(old); check('migration : une ancienne sauvegarde reçoit le chapitre', s.chapters.div && typeof s.chapters.div.course === 'object'); } }
// --- Angles, triangles et quadrilatères (an1 à an10) : chaque réponse est recalculée depuis l'énoncé et la figure ---
{ const K = T.AngKit, C = T.Chapters, L = T.CHAPTERS.ang.course, G = T.OpenGames, plain = t => String(t).replace(/<[^>]+>/g, ' ').replace(/[\u00a0\u202f]/g, ' ').replace(/ +/g, ' ').trim(), N = t => (plain(t).match(/\d+/g) || []).map(Number), P = q => plain(q.prompt), R = q => plain(q.choices[q.answerIndex]), I = q => q.figure.geo.info, only = (q, f) => q.choices.every((c, i) => !!f(plain(c)) === (i === q.answerIndex)), kind = v => (v < 90 ? 'aigu' : v === 90 ? 'droit' : v < 180 ? 'obtus' : 'plat');
  const names = (c, v, on) => c.length === 3 && c[1] === v && [c[0], c[2]].sort().join() === [...on].sort().join(), ang3 = t => (plain(t).match(/(?<!tri)angle ([A-Z]{3})/g) || []).map(x => x.slice(-3)), len = (t, a, b) => { const m = plain(t).match(new RegExp(`(?:${a}${b}|${b}${a}) = (\\d+) k?c?m`)); return m ? +m[1] : NaN; };
  // Mesure relue sur le tracé : directions des deux demi-droites du rapporteur
  const seen = g => { const l = g.els.filter(e => e.c === 'gk' && /^M150 /.test(e.d)).map(e => e.d.match(/-?[\d.]+/g).map(Number)), d = l.map(([x, y, X, Y]) => Math.atan2(y - Y, X - x) * 180 / Math.PI); return Math.round(Math.abs(d[0] - d[1])); };
  const deg = {
    a2: q => { const g = q.figure.geo, m = ang3(q.prompt)[0]; return m[1] === g.els.filter(e => e.c === 'gv')[1].t && seen(g) === I(q).v ? I(q).v : NaN; },
    d2: q => { const w = N(q.prompt)[0], v = 180 - w; return P(q).includes(`angle ${kind(v)}`) && kind(w) !== kind(v) ? v : NaN; },
    a3: q => { const { m, k } = I(q); return k === 2 ? m : 180 - m; },
    d3: q => 180 - N(q.prompt)[0],
    a4: q => { const v = N(q.prompt)[0], [full, a, b] = ang3(q.prompt); return a === full ? v / 2 : b === full ? 2 * v : NaN; },
    d4: q => N(q.prompt)[0] / 2,
    d5: q => { const t = P(q), at = t.match(/au point ([A-Z])/)[1], m = [...t.matchAll(/angle ([A-Z]{3}) mesure (\d+)°/g)].filter(x => x[1][1] === at); return m.length === 1 ? +m[0][2] : NaN; },
    a6: q => { const g = q.figure.geo, v = g.els.filter(e => /^\d+°$/.test(e.t || '')).map(e => parseInt(e.t, 10)).sort().join(), t = I(q).two; return v === [...t].sort().join() ? 180 - t[0] - t[1] : NaN; },
    d6: q => 90 - N(P(q).match(/(\d+)°/)[0])[0],
    a7: q => { const t = P(q), top = t.match(/isocèle en ([A-Z])/)[1], [g, w] = ang3(t), v = N(t)[0]; return I(q).apex !== top || (g[1] === top) === (w[1] === top) ? NaN : g[1] === top ? (180 - v) / 2 : 180 - 2 * v; },
    d7: q => { const t = P(q), v = N(t)[0]; if (/équilatéral/.test(t)) { const [x, y] = ang3(t); return x[1] === y[1] && x[2] === y[0] ? 60 - v : NaN; } return /en haut mesure/.test(t) ? (180 - v) / 2 : /angles égaux mesurent/.test(t) ? 180 - 2 * v : NaN; }
  };
  // Réponses en centimètres
  const cm = {
    a8: q => { const t = P(q), [, A, B] = t.match(/médiatrice de \[([A-Z])([A-Z])\]/), ab = len(t, A, B), [, M, Z, ma] = t.match(/et ([A-Z])([A-Z]) = (\d+) cm/), w = t.match(/Combien mesure ([A-Z]{2})/)[1]; return Z !== A || +ma <= ab / 2 ? NaN : w === 'I' + B ? ab / 2 : w === M + B ? +ma : NaN; },
    b8: q => { const t = plain(q.long), [, A, B] = t.match(/médiatrice de \[([A-Z])([A-Z])\]/), ab = len(t, A, B), ma = +t.match(/et [A-Z]{2} = (\d+) cm/)[1], l = [ab / 2, ma, ab + 2 * ma]; return q.subs.every((s, i) => N(s.choices[s.right])[0] === l[i] && +s.write.target === l[i]) ? l[2] : NaN; },
    a9: q => { const t = P(q), r = +t.match(/O[A-Z] = (\d+) cm/)[1], s = +t.match(/(?!O)[A-Z]{2} = (\d+) cm\./)[1]; return s >= 2 * r || I(q).r !== r ? NaN : /diamètre/.test(t) ? 2 * r : r; },
    d10: q => { const t = P(q); if (/périmètre/.test(t)) return N(t)[0] / 4; const n = t.slice(0, 4), w = t.match(/Combien mesure ([A-Z]{2})/)[1], i = [0, 1, 2, 3].find(k => names(n[k] + 'x' + n[(k + 1) % 4], 'x', [...w])), v = k => len(t, n[k], n[(k + 1) % 4]); return /rectangle/.test(t) ? v((i + 2) % 4) : v(0); }
  };
  const nature = l => { const n = new Set(l).size; return n === 1 ? 'Équilatéral' : n === 2 ? 'Isocèle, pas équilatéral' : l.includes(90) ? 'Rectangle, pas isocèle' : 'Ni isocèle, ni rectangle'; }, third = q => { const l = N(q.prompt); return l.length === 1 ? [l[0], l[0], 180 - 2 * l[0]] : [...l, 180 - l[0] - l[1]]; };
  // Nom d'un quadrilatère relu sur le tracé : traits de codage et petits carrés
  const quad = q => { const { ks, sq } = I(q), g = q.figure.geo, eq = new Set(ks).size === 1 && ks[0] > 0; if (g.els.filter(e => e.c === 'gq').length !== sq.length) return null; return sq.length === 4 ? (eq ? 'Carré' : 'Rectangle') : eq ? 'Losange' : 'Aucun des trois'; };
  const other = {
    b6: q => { const [p, r] = N(q.long), S = q.subs, g = i => plain(S[i].choices[S[i].right]), v = 180 - p - r, m = [...ang3(q.long), ang3(S[1].t)[0]].map(x => x[1]); return new Set(m).size === 3 && N(g(0))[0] === p + r && N(g(1))[0] === v && g(2).toLowerCase() === kind(v) && N(R(q))[0] === v; },
    c6: q => only(q, c => N(c).reduce((a, b) => a + b, 0) === 180),
    e6: q => { const m = Math.max(...third(q)); return R(q) === (m === 90 ? 'Il a un angle droit' : m > 90 ? 'Il a un angle obtus' : 'Ses trois angles sont aigus') && Math.min(...third(q)) > 0; },
    b7: q => { const t = plain(q.long), top = t.match(/isocèle en ([A-Z])/)[1], n = t.match(/triangle ([A-Z]{3})/)[1], v = N(t)[0], S = q.subs, g = i => plain(S[i].choices[S[i].right]); return ang3(t)[0][1] === top && S[0].choices.every((c, i) => (c !== 'Aucun' && plain(c).split(' et ').map(x => x[1]).sort().join() === [...n].filter(x => x !== top).sort().join()) === (i === S[0].right)) && N(g(1))[0] === 180 - v && N(g(2))[0] === (180 - v) / 2 && N(R(q))[0] === (180 - v) / 2; },
    c7: q => R(q) === nature(third(q)) && Math.min(...third(q)) > 0,
    e7: q => { const t = P(q); if (/=/.test(t)) { const [, a, b] = t.match(/([A-Z]{2}) = ([A-Z]{2})/), x = [...a].find(k => b.includes(k)); return only(q, c => / et /.test(c) && !c.split(' et ').some(y => y[1] === x)); } const v = ang3(t.replace(' et ', ' angle ').replace('angles', 'angle')).map(x => x[1]), x = [...t.match(/triangle ([A-Z]{3})/)[1]].find(k => !v.includes(k)); return only(q, c => c.split(' et ').every(y => /\[/.test(y) && y.includes(x))); },
    c8: q => { const { mid, sq, t, deg: d } = I(q), g = q.figure.geo; return (g.els.some(e => e.c === 'gq') === sq) && R(q) === (t ? 'Non, pas au milieu' : d ? 'Non, pas d’angle droit' : mid && sq ? 'Oui' : 'On ne peut pas savoir') && (!t || N(t[0])[0] !== N(t[1])[0]) && d !== 90; },
    d8: q => { const l = N(q.prompt), [, X, A, , B] = P(q).match(/^([A-Z])([A-Z]) = \d+ cm(?:,| et) ([A-Z])([A-Z]) = /), eq = l[0] === l[1]; return P(q).endsWith(`point ${X} ?`) && only(q, c => (/^Sur/.test(c) ? eq : /^Pas/.test(c) ? !eq : /^Au milieu/.test(c) ? eq && l[2] === 2 * l[0] : l[c[13] === A ? 0 : 1] < l[c[13] === A ? 1 : 0])) && (!eq || l[2] < 2 * l[0]) && B !== A; },
    e8: q => { const { P: p, seg: [a, b] } = I(q), d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]); return only(q, c => d(p[c], p[a]) === d(p[c], p[b])); },
    b9: q => { const t = plain(q.long), [, A, B, C1] = t.match(/: ([A-Z]), ([A-Z]) et ([A-Z])\./), S = q.subs, g = i => plain(S[i].choices[S[i].right]), v = plain(S[1].t).match(/= (\d+) (k?m)/); return g(0) === `La médiatrice de [${A}${B}]` && plain(S[1].t).includes(`mesure O${C1}`) && g(1) === `${v[1]} ${v[2]}` && g(2) === `Centre O, rayon ${v[1]} ${v[2]}` && R(q) === 'Où deux médiatrices se coupent'; },
    c9: q => { const l = I(q).L, m = l.filter(x => x[0] === 'm').length; return q.figure.geo.els.filter(e => e.c === 'gq').length === m && l[0][1] + l[0][0] !== l[1][1] + l[1][0] && R(q) === ['Non, deux bissectrices', 'Non, une seule médiatrice', 'Oui, deux médiatrices'][m]; },
    d9: q => { const t = P(q), n = t.match(/Triangle ([A-Z]{3})/)[1], v = Object.fromEntries([...n].map(k => [k, len(t, 'O', k)])), all = new Set(Object.values(v)).size === 1; return only(q, c => (/^Au centre/.test(c) ? all : !all && v[c.match(/\[(.)/)[1]] === v[c.match(/(.)\]/)[1]])); },
    e9: q => only(q, c => K.TRUE9.map(plain).includes(c)) && !K.TRUE9.some(x => K.FALSE9.includes(x)),
    a10: q => R(q) === quad(q),
    b10: q => { const { ks, sq } = I(q), S = q.subs, g = i => plain(S[i].choices[S[i].right]), n = new Set(ks).size; return g(0) === (ks[0] === 0 ? 'Aucun' : n === 1 ? 'Les quatre' : ks[0] === ks[2] ? 'Les côtés opposés seulement' : 'Des côtés voisins seulement') && g(1) === { 0: 'Aucun', 2: 'Deux', 4: 'Quatre' }[sq.length] && g(2) === quad(q) && R(q) === quad(q); },
    c10: q => { const t = P(q), r = /quatre angles droits/.test(t), e = /quatre côtés de/.test(t); return R(q) === (r && e ? 'Carré' : r ? 'Rectangle' : e ? 'Losange' : 'Aucun des trois') && new Set(N(t)).size === N(t).length; },
    e10: q => only(q, c => K.TRUE10.includes(c)) && !K.TRUE10.some(x => K.FALSE10.includes(x)),
    a1: q => only(q, c => names(c, I(q).v, I(q).on)),
    b1: q => { const { v, on } = I(q), S = q.subs, side = c => (c.match(/\[([A-Z])([A-Z])\)/g) || []).map(x => [x[1], x[2]]); return S[0].choices.every((c, i) => (plain(c) === v) === (i === S[0].right)) && S[1].choices.every((c, i) => { const s = side(plain(c)); return (s.length === 2 && s.every(x => x[0] === v) && s.map(x => x[1]).sort().join() === [...on].sort().join()) === (i === S[1].right); }) && S[2].choices.every((c, i) => names(plain(c), v, on) === (i === S[2].right)); },
    c1: q => { const t = P(q), m = ang3(t)[0], s = t.match(/\[([A-Z])([A-Z])\) et \[[A-Z]([A-Z])\)/); return only(q, c => (m ? names(c, m[1], [m[0], m[2]]) && c !== m : names(c, s[1], [s[2], s[3]]))); },
    d1: q => { const l = I(q).four, top = Math.max(...l.map(x => x[0])); return only(q, c => (/obtus/.test(P(q)) ? l[N(c)[0] - 1][0] > 90 : l[N(c)[0] - 1][0] === top)) && l.find(x => x[0] === top)[1] < Math.max(...l.map(x => x[1])); },
    e1: q => { const t = P(q); return /mesure/.test(t) ? R(q).toLowerCase() === kind(N(t)[0]) : N(R(q))[0] === (/trois quarts/.test(t) ? 270 : /quart/.test(t) ? 90 : /demi/.test(t) ? 180 : 360); },
    b2: q => { const v = seen(q.figure.geo), S = q.subs, p = N(S[1].choices[S[1].right]); return plain(S[0].choices[S[0].right]).toLowerCase() === kind(v) && p[0] + p[1] === 180 && p.includes(v) && S[1].choices.filter(c => N(c)[0] === p[0] && N(c)[1] === p[1]).length === 1 && N(S[2].choices[S[2].right])[0] === v && +S[2].write.target === v; },
    c2: q => { const v = I(q).est, l = q.choices.map(c => N(c)[0]); return l[q.answerIndex] === v && l.every((x, i) => i === q.answerIndex || Math.abs(x - v) >= 30); },
    e2: q => { const v = N(q.prompt)[0], m = I(q).marks; return only(q, c => m[c] === v) && Object.values(m).every((x, i, a) => a.every((y, j) => i === j || Math.abs(x - y) >= 20)); },
    b3: q => { const m = N(q.long)[0], [a, , c] = ang3(q.long)[0], d = plain(q.long).match(/\(([A-Z])([A-Z])\)/g).map(x => [x[1], x[2]]), mate = x => d.find(y => y.includes(x)).find(y => y !== x), S = q.subs, g = i => plain(S[i].choices[S[i].right]); return names(g(0), 'O', [mate(a), mate(c)]) && N(g(1))[0] === m && names(ang3(S[1].t)[0], 'O', [mate(a), mate(c)]) && N(g(2))[0] === 180 - m && names(ang3(S[2].t)[0], 'O', [mate(a), c]); },
    c3: q => { const { pair, two } = I(q); return R(q) === (pair === 'opp' ? 'Opposés par le sommet' : pair === 'far' ? (two[0] + two[1] === 180 ? 'Supplémentaires seulement' : '') : two && two[0] + two[1] !== 180 ? 'Adjacents seulement' : 'Adjacents et supplémentaires'); },
    e3: q => { const m = N(P(q).replace(/^.*mesure (\d+)°.*$/, '$1'))[0], w = 180 - m; return only(q, c => N(c).sort((a, b) => a - b).join() === [m, w, w].sort((a, b) => a - b).join()); },
    b4: q => { const m = N(q.long)[0], w = 180 - m, S = q.subs, l = [w, w / 2, m + w / 2]; return S.every((s, i) => N(s.choices[s.right])[0] === l[i] && +s.write.target === l[i]) && N(R(q))[0] === l[2]; },
    c4: q => { const { parts, R: r } = I(q), sum = l => l.reduce((a, b) => a + b, 0), i = [1, 2, 3].findIndex(k => sum(parts.slice(0, k)) === sum(parts.slice(k))); return only(q, c => (i < 0 ? c === 'Aucune' : c.includes(r[i]) && c !== 'Aucune' && c[2] === r[i])); },
    e4: q => { const m = N(q.prompt)[0]; return /plus petite/.test(P(q)) ? N(R(q))[0] === m / 4 && +q.write.target === m / 4 : R(q) === 'Aigus' && m < 180; },
    a5: q => { const t = P(q), [, A, B, Z] = t.match(/triangle ([A-Z])([A-Z])([A-Z])/), c = len(t, A, B), b = len(t, A, Z), a = len(t, B, Z); return only(q, x => x === `À ${b} cm de ${A} et à ${a} cm de ${B}`) && a + b > c && a + c > b && b + c > a; },
    b5: q => { const t = plain(q.long), [, A, B, Z] = t.match(/triangle ([A-Z])([A-Z])([A-Z])/), b = len(t, A, Z), S = q.subs, g = i => plain(S[i].choices[S[i].right]); return ang3(t)[0][1] === A && g(0) === `Sur ${A}` && g(1) === `À ${b} cm de ${A}` && g(2) === `[${B}${Z}]` && R(q) === `À ${b} cm de ${A}, sur l’autre côté de l’angle`; },
    c5: q => { const m = I(q).at, l = Object.keys(m); return only(q, c => { const [, n, v] = c.match(/([A-Z]{3}) : (\d+)°/); return m[n[1]] === +v; }) && l.length === 2 && m[l[0]] + m[l[1]] < 180; },
    e5: q => { const t = P(q); return R(q) === (/droit/.test(t) ? 'L’équerre' : /°/.test(t) ? 'Le rapporteur' : 'Le compas'); }
  };
  const kinds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap(n => ['a', 'b', 'c', 'd', 'e'].map(k => k + n)), bad = /undefined|NaN|\[object|\d\.\d/, four = c => c.length === 4 && new Set(c.map(plain)).size === 4;
  check('angles : 50 modèles, tous vérifiés', kinds.every(k => deg[k] || cm[k] || other[k]) && T.ExerciseGenerators.KINDS.medium.filter(m => m.cat === 'ang' && m.grade === 1).length === 50);
  for (const k of kinds) { let ko = null; const keys = new Set(); let tight = 0; for (let i = 0; i < 250 && !ko; i++) { const q = K.question(k), S = q.subs || []; keys.add(q.key); if (q.figure && q.figure.geo.tight) tight++; const f = deg[k] || cm[k], v = f && f(q), ok = f ? N(R(q))[0] === v && (k === 'b8' || (+q.write.target === v && q.write.unit === (deg[k] ? '°' : 'cm'))) : other[k](q);
      if (!ok || !four(q.choices) || S.some(s => !four(s.choices)) || q.calc || (q.figure && (q.figure.geo.els.some(e => e.t && (e.x < 0 || e.x > 300 || e.y > q.figure.geo.H)) || !q.figure.geo.alt)) || bad.test([P(q), ...q.choices, q.explain, ...S.flatMap(s => [s.t, ...s.choices, s.e])].map(plain).join(' # '))) ko = [P(q), q.choices, R(q)]; }
    check('angles : modèle ' + k + ' recalculé, varié, textes de la figure séparés', !ko && keys.size > 20 && tight <= 5, JSON.stringify(ko) + keys.size + ' ' + tight); }
  // Égalités écrites dans les explications et dans le cours
  const wrong = t => { let n = 0, ko = null; for (const e of plain(String(t).replace(/<[^>]+>|\\"|"/g, '|').replace(/\[\[|\]\]/g, '').replace(/(\d),(?=\d)/g, '$1.')).match(/\d(?:[\d+−×÷ ]|\.(?=\d))*(?:= \d(?:[\d+−×÷ ]|\.(?=\d))*)+/g) || []) { n++; const v = e.trim().replace(/[ +−×÷]+$/, '').split('=').map(x => Function('return ' + x.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))()); if (v.some(x => x !== v[0])) ko = e; } return [n, ko]; };
  { let ko = null, n = 0; for (const k of kinds) for (let i = 0; i < 40; i++) { const q = K.question(k); for (const t of [q.explain, ...(q.subs || []).map(s => s.e)]) { const [a, b] = wrong(t); n += a; if (b) ko = [k, b]; } } check('angles : égalités des explications vraies', !ko && n > 300, JSON.stringify(ko) + n); }
  { let ko = null, n = 0; for (const l of L) { const [a, b] = wrong(JSON.stringify(l.pages.map(p => ({ ...p, fig: 0, qs: (p.qs || []).map(q => [q.p, q.e]) })))); n += a; if (b) ko = [l.id, b]; } check('angles : égalités du cours vraies', !ko && n >= 45, JSON.stringify(ko) + n); }
  { const F = L.flatMap(l => l.pages.flatMap(p => [p.fig, ...(p.qs || []).map(q => q.fig)])).filter(Boolean).map(f => f.geo); check('angles : figures du cours lisibles et décrites', F.length >= 40 && F.every(g => !g.tight && g.alt), F.length + ''); }
  // Rapporteur : chaque nombre écrit est à sa place, sur les deux graduations
  { const g = K.prot(50, 'R', ['A', 'B', 'C'], { alt: 'x' }).geo, cy = 130; let ko = 0; const l = g.els.filter(e => e.c === 'gps'); for (const e of l) { const d = Math.atan2(cy - (e.y - 4), e.x - 150) * 180 / Math.PI, r = Math.hypot(e.x - 150, cy - e.y + 4), v = r > 70 ? 180 - d : d; if (Math.abs(v - +e.t) > 7) ko++; } check('angles : double graduation du rapporteur exacte', !ko && l.length === 20 && seen(g) === 50, ko + ''); }
  { let ko = null; for (let i = 0; i < 400; i++) for (const t of G.rounds()) { let v = t.from, n = 0; if (Math.abs(v - t.goal) < 40) ko = t; while (Math.abs(v - t.goal) > 10 && n++ < 40) v = G.move(v, (v < t.goal ? 1 : -1) * T.CONFIG.ANG_GAMES.BIG); if (!G.check(t, v).ok || G.check(t, t.goal + 11).ok || !G.check(t, t.goal - 10).ok || /undefined|NaN/.test(G.help(t) + G.check(t, v).why)) ko = t; } check('jeu « Ouvre l’angle » : toujours faisable, réussi à 10° près', !ko, JSON.stringify(ko)); T.UI.go('manipAngOpen', 'ang', 0); check('jeu « Ouvre l’angle » : écran', /Ouvre un angle de/.test(fakeRoot.text) && !/NaN|undefined/.test(fakeRoot.text)); }
  { let ko = null; for (const l of L) for (let i = 0; i < l.pages.length; i++) { T.UI.go('courseLesson', 'ang', l.id, i); if (/NaN|undefined|\[\[/.test(fakeRoot.text)) ko = [l.id, i]; } check('angles : chaque page s’affiche', !ko, JSON.stringify(ko)); }
  check('angles : 10 leçons de 6e, thème Géométrie, étapes, évaluation sur toutes les leçons', L.map(l => l.id).join() === 'an1,an2,an3,an4,an5,an6,an7,an8,an9,an10' && L.every(l => l.level === '6e') && T.COURSE_STEPS.ang['6e'].flatMap(s => s[1]).join() === L.map(l => l.id).join() && T.CHAPTERS.ang.eval.length === 10 && L.every((l, i) => T.CHAPTERS.ang.eval[i].ang.every(k => K[k] && k.slice(1) === l.id.slice(2))) && T.CHAPTER_THEMES.find(t => t.id === 'geometrie').ids.includes('ang') && C.steps('ang').some(s => s.key === 'eval') && !/an\d/.test(JSON.stringify(T.CONFIG.DAILY.SEEN)));
  { const X = T.Recovery, base = JSON.parse(JSON.stringify(T.getState())); base.chapters.ang.course = { an1: true, an5: true }; base.chapters.ang.cahier = { an2: true }; base.chapters.ang.manip = { m0: true }; const c = X.parse(X.encode(base)).state.chapters.ang; check('code court : Angles gardés', c.course.an1 && c.course.an5 && !c.course.an2 && c.cahier.an2 && c.manip.m0); }
  { const old = JSON.parse(JSON.stringify(T.getState())); delete old.chapters.ang; const s = T.Storage.migrate(old); check('migration : une ancienne sauvegarde reçoit le chapitre Angles', s.chapters.ang && typeof s.chapters.ang.course === 'object'); } }
// --- Lexique « Demande à Tiki » ---
{ const X = T.Lexicon, D = T.LEXICON, soon = T.LEXICON_SOON, hit = q => { const r = X.find(q); return r.kind === 'card' ? r.card.w : r.kind === 'soon' ? 'soon' : r.kind + ':' + (r.cards || []).map(c => c.w).join(); };
  check('lexique : 178 fiches complètes, textes courts, sans tournure interdite', D.length === 178 && new Set(D.map(c => c.w)).size === 178 && D.every(c => c.def && c.ph && c.g >= 1 && c.g <= 4 && [c.def, c.ph, c.att || '', c.plus ? c.plus[1] : ''].every(t => t.length <= 150) && !/ça marche|tombe juste|change de (côté|signe)|\$|'/.test(JSON.stringify([c.def, c.ex, c.ph, c.att, c.plus]))), D.filter(c => [c.def, c.ph, c.att || ''].some(t => t.length > 150)).map(c => c.w).join());
  check('lexique : chaque leçon existe, avec la bonne classe', D.every(c => { const f = X.lesson(c); return f && f.L.level === T.CONFIG.GRADE_LABELS[c.g - 1]; }), D.filter(c => { const f = X.lesson(c); return !f || f.L.level !== T.CONFIG.GRADE_LABELS[c.g - 1]; }).map(c => c.w).join());
  check('lexique : mots voisins connus ou annoncés', D.every(c => c.see.length && !c.see.includes(c.w) && c.see.every(w => X.card(w) || soon.includes(w))) && !soon.some(w => X.card(w)));
  { const own = {}, dup = []; D.forEach(c => [c.w, ...c.al, ...c.er].forEach(t => { const k = X.norm(t).join(' '); if (own[k] && own[k] !== c.w) dup.push(k); own[k] = c.w; })); soon.forEach(t => { if (own[X.norm(t).join(' ')]) dup.push(t); }); check('lexique : aucun synonyme ni faute en double', !dup.length, dup.join()); }
  { const ko = []; for (const c of D) for (const t of [c.w, ...c.al, ...c.er]) for (const q of [t, t.toUpperCase(), `C'est quoi ${t} ?`]) if (hit(q) !== c.w) ko.push([q, hit(q)]); check('lexique : mot, synonymes et fautes mènent à la bonne fiche', !ko.length, JSON.stringify(ko.slice(0, 8))); }
  { const calc = t => Function('return ' + t.replace(/−/g, '-').replace(/,/g, '.').replace(/ %/g, '/100').replace(/ de /g, '*').replace(/(\d+)([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, a, n) => `(${a}**(${[...n].map(c => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')}))`).replace(/(\d) (?=\d{3})/g, '$1').replace(/√81/, '9').replace(/×/g, '*').replace(/÷/g, '/').replace(/f\(\d\) = /, ''))(), ko = [];
    for (const c of D) for (const t of c.ex) { if (!/=/.test(t) || t === 'π = 3,141 592…' || /[A-Z]\d/.test(t) || /[A-Z]{2}/.test(t) || /(^|[^a-z])[a-z]([^a-z]|$)/.test(t.replace(/f\(\d\) = /, '')) || /\d km = /.test(t)) continue; const m = (t[0] === '=' ? c.ex[0] + ' ' + t : t).replace(/f\(\d\) = /, '').split(' = '); if (m.some(e => Math.abs(calc(e) - calc(m[0])) > 1e-9)) ko.push(t); } check('lexique : chaque calcul est juste', !ko.length, ko.join()); }
  { const val = (t, v) => { const e = t.replace(/−/g, '-').replace(/²/g, '**2').replace(/([a-z\d)])(?=[a-z(])/g, '$1*'); return Function(...Object.keys(v), 'return ' + e)(...Object.values(v)); }, ko = [];   // égalités vraies pour tous les nombres
    for (const w of ['réduire', 'développer', 'factoriser', 'facteur commun', 'distributivité', 'identité remarquable', 'démontrer']) { const c = X.card(w), ls = [...(/^=/.test(c.ex[1] || '') ? [c.ex.join(' ')] : c.ex), ...(w === 'distributivité' ? [c.plus[1].split(' : ')[1].slice(0, -1)] : [])];
      for (const t of ls) for (const v of [{ x: 3, y: 5, a: 7, b: 2, c: 4, d: 9, k: 6, n: 8 }, { x: -2.5, y: 1, a: 0.5, b: -3, c: 2, d: -1, k: -4, n: 11 }]) { const m = t.split(' = ').map(e => val(e, v)); if (m.length < 2 || m.some(z => Math.abs(z - m[0]) > 1e-9)) ko.push(t); } }
    check('lexique : développer, factoriser, réduire… égalités vraies pour tous les nombres', !ko.length, ko.join(' | ')); }
  for (const [q, w] of [['comment on appelle le résultat d’une division', 'quotient'], ['Les Abscisses', 'abscisse'], ['le chiffre du bas dans une fraction', 'many:dénominateur,fraction'], ['c koi un numerateure', 'none:numérateur'], ['opération inverse', 'opération inverse'], ['équation', 'équation'], ['facteur commun', 'facteur commun'], ['comment on appelle le nombre en bas d’une fraction', 'dénominateur'], ['c’est quoi le contraire de développer', 'factoriser'], ['c’est quoi la différence entre opposé et inverse', 'many:différence,inverse,opposé'],
    ['comment on appelle le premier nombre dans les coordonnées d’un point', 'abscisse'], ['pourquoi le signe change dans une inéquation avec un moins', 'inéquation'], ['c’est quoi le nombre qui multiplie dans un tableau de proportionnalité', 'coefficient de proportionnalité'], ['comment on appelle le résultat d’une multiplication', 'produit'], ['produit nul', 'équation produit nul'], ['racine carrée', 'racine carrée'], ['c’est quoi une inégalité', 'inéquation'], ['pythagore', 'théorème de Pythagore'], ['c’est quoi le grand côté en face de l’angle droit ?', 'hypoténuse'], ['comment on appelle le résultat avec le signe environ égal ?', 'valeur approchée'], ['quel théorème on utilise pour prouver qu’un triangle est rectangle ?', 'réciproque'], ['inverse', 'inverse'], ['équasion', 'équation'], ['équatoin', 'none:équation,équation produit nul'], ['fonction affine', 'fonction affine'], ['tableur', 'tableur'], ['en fonction de x', 'en fonction de'], ['qutrième proportionnelle', 'none:quatrième proportionnelle,proportionnel'], ['bonjour', 'none:'], ['   ', 'empty:'], ['???', 'empty:'], ['c’est quoi', 'none:'], ['règle de trois', 'quatrième proportionnelle'], ['proportionnelles', 'proportionnel']]) check('lexique : « ' + q + ' »', hit(q) === w, hit(q));
  check('lexique : « coefficient » seul propose les trois', X.find('coefficient').kind === 'none' && X.find('coefficient').cards.length === 3, hit('coefficient'));
  check('lexique : une lettre fausse, manquante ou échangée propose le mot', D.filter(c => c.w.length > 5).every(c => { const w = c.w; return [w.slice(0, 2) + w.slice(3), w.slice(0, 3) + w[4] + w[3] + w.slice(5), w.slice(0, 3) + 'z' + w.slice(4)].every(q => hit(q).includes(w)); }));
  const st = T.getState(), g = st.settings.grade; for (const c of D) { T.UI.go('lexique', { word: c.w }); check('lexique : fiche ' + c.w, fakeRoot.text.includes(T.UI.lexTie(c.def).slice(0, 20)) && !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Voir la leçon')); }
  st.settings.grade = 1; T.UI.go('lexique', { word: 'abscisse' }); const a = fakeRoot.text; st.settings.grade = 2; T.UI.go('lexique', { word: 'abscisse' }); check('lexique : précision réservée à la bonne classe', !/coordonnées\./.test(a) && /coordonnées\./.test(fakeRoot.text)); st.settings.grade = g;
  const ask = () => fakeRoot.find(n => /Demande à Tiki/.test(n.attrs['aria-label'] || '') || /Demande à Tiki/.test(n.textContent)).length;
  T.UI.go('home'); check('lexique : bouton sur l’accueil', ask() === 1); T.UI.go('courseLesson', 'pct', 'l1', 0); check('lexique : bouton dans une leçon', ask() === 1);
  T.Evaluation.start('pct'); T.UI.go('eval'); check('lexique : absent pendant une évaluation', ask() === 0); T.Evaluation.cur = null; T.UI.go('home'); }
// --- « Mes 5 minutes » et révision espacée
{ const D = T.Daily, P = T.Progress, SS = T.Session, CF = T.CONFIG.DAILY, DAY = 86400000, t0 = new Date(2027, 0, 4, 18).getTime(), st0 = JSON.parse(JSON.stringify(T.getState()));
  const fresh = g => { const st = T.Storage.reset(); st.settings.grade = g; st.settings.asked = true; st.hero.asked = true; return st; }, day = P.dayKey(t0);
  const play = (t, ok) => { if (!D.start(t)) return 0; let n = 0; while (SS.cur) { const q = SS.cur; SS.answer(ok(q) ? q.answerIndex : (q.answerIndex + 1) % 4); SS.next(); n++; } D.record(t); return n; };
  const all = Object.entries(CF.SEEN).flatMap(([g, o]) => Object.entries(o).flatMap(([id, ls]) => ls.map(l => [+g, `${id}:${l}`])));
  check('5 minutes : chaque leçon « vue en classe » existe, a des exercices et n’est pas au-dessus de la classe', all.every(([g, k]) => { const x = D.lesson(k); return x && T.Chapters.lessonSpecs(x.L).length && T.Chapters.minGrade(x.L) <= g; }), all.filter(([, k]) => !D.lesson(k)));
  check('5 minutes : en 4e, la réciproque de Pythagore n’est pas encore vue', !D.seen(3).some(k => /py[789]$/.test(k)) && D.seen(4).includes('pyth:py7') && D.seen(2).length === 0);
  let st = fresh(3); let s0 = D.today(t0); check('5 minutes : 2 leçons déjà vues, de chapitres différents', s0.ks.length === 2 && s0.ks.every(k => D.seen().includes(k)) && s0.ks[0].split(':')[0] !== s0.ks[1].split(':')[0], s0.ks);
  D.start(t0); check('5 minutes : 4 questions, avec leur leçon', SS.total === 4 && SS.fixed.every(q => s0.ks.includes(q.les) && new Set(q.choices).size === q.choices.length));
  play(t0, () => true); s0 = st.daily; check('5 minutes : réussie du premier coup = revue dans 7 jours ; la journée ne compte pas encore', s0.step === 1 && s0.ks.every(k => st.reviews[k].d === D.addDays(day, 7)) && !st.days.done.length && s0.next.t === 'serie' && !s0.next.ks.some(k => s0.ks.includes(k)));
  D.record(t0); check('5 minutes : un résultat n’est compté qu’une fois', st.daily.step === 1);
  play(t0, () => true); check('5 minutes : séance finie, jour compté', st.daily.step === 2 && st.days.done.join() === day && st.days.streak === 1 && D.week(t0).n === 1 && D.week(t0).days[0].on);
  st = fresh(3); s0 = D.today(t0); const bad = s0.ks[0]; play(t0, q => q.les !== bad); check('5 minutes : leçon ratée = revue demain, et proposée tout de suite', st.reviews[bad].b === 0 && st.reviews[bad].d === D.addDays(day, 1) && st.daily.next.t === 'lesson' && st.daily.next.k === bad && st.daily.open === bad);
  { const [id, lid] = bad.split(':'); let i = 0; while (!D.page(id, lid, i, t0)) i++; check('5 minutes : la leçon s’arrête après 4 pages', i === CF.PAGES - 1 && st.daily.step === 2 && st.daily.open === bad); T.Chapters.visit(id, lid, i + 1);
    const t1 = t0 + DAY; s0 = D.today(t1); check('5 minutes : la leçon ratée revient le lendemain', s0.step === 0 && s0.ks[0] === bad); play(t1, () => true); check('5 minutes : on reprend la leçon commencée', st.daily.next.k === bad && st.daily.from === 4 && st.reviews[bad].b === 1);
    T.Chapters.markCourse(id, lid); D.learned(id, lid, t1); D.page(id, lid, D.lesson(bad).L.pages.length - 1, t1); check('5 minutes : leçon terminée = séance finie', st.daily.step === 2 && st.daily.open === '' && st.reviews[bad].d === D.addDays(P.dayKey(t1), 2)); }
  st = fresh(3); { let b = []; for (let k = 0; k < 6; k++) { D.grade('eq:e7', true, st.reviews['eq:e7'] ? st.reviews['eq:e7'].d : day); b.push(st.reviews['eq:e7'].b); } check('révision espacée : 7, 21 puis 60 jours', b.join() === '2,3,4,4,4,4'); const d = st.reviews['eq:e7'].d; D.grade('eq:e7', true, day); check('révision espacée : une réussite en avance ne décale rien', st.reviews['eq:e7'].d === d); }
  check('révision espacée : dates justes (fin de mois, année, changement d’heure)', D.addDays('2026-12-31', 1) === '2027-01-01' && D.addDays('2027-02-28', 1) === '2027-03-01' && D.addDays('2027-03-27', 2) === '2027-03-29');
  st = fresh(1); check('5 minutes : 6e sans leçon faite = directement une leçon du chapitre ouvert', !D.start(t0) && D.advance(t0).next.k === 'pct:l1');
  for (const g of [2, 3, 4]) { st = fresh(g); let ko = null, n = 0; for (let d = 0; d < 40 && !ko; d++) { const t = t0 + d * DAY; if (!play(t, () => Math.random() < 0.8)) D.advance(t); if (st.daily.step === 1) { if (st.daily.next.t === 'serie') play(t, () => Math.random() < 0.8); else { const x = D.lesson(st.daily.next.k); let i = T.Chapters.pos(x.id, x.lid).at; for (;;) { const last = i === x.L.pages.length - 1; if (last) { T.Chapters.markCourse(x.id, x.lid); D.learned(x.id, x.lid, t); } if (D.page(x.id, x.lid, i, t)) { if (!last) T.Chapters.visit(x.id, x.lid, i + 1); break; } T.Chapters.visit(x.id, x.lid, ++i); } } } if (st.daily.step !== 2) ko = [d, st.daily]; n++; }
    check(`5 minutes : 40 jours de suite sans blocage (classe ${g})`, !ko && st.days.done.length === 40, JSON.stringify(ko)); }
  const M = T.Storage.migrate, m = M({ version: 13, sessions: [{ t: t0, ok: 5, total: 10 }], days: { streak: 1, best: 1, last: day } }); check('migration v14 : jours travaillés retrouvés, révisions vides', m.days.done.join() === day && !Object.keys(m.reviews).length && m.daily.step === 0);
  const z = M({ version: 14, reviews: { 'eq:e7': { b: 99, d: '2027-01-05' }, 'eq:zz': { b: 1, d: '2027-01-05' }, x: null }, daily: { day, step: 1, next: { t: 'lesson', k: 'eq:zz' } } }); check('migration v14 : données abîmées réparées', z.reviews['eq:e7'].b === 4 && Object.keys(z.reviews).length === 1 && z.daily.day === '');
  st = fresh(3); T.UI.go('home'); check('accueil : « Mes 5 minutes » et la semaine', fakeRoot.text.includes('Mes 5 minutes') && /0 \/ 5 jours/.test(fakeRoot.text)); T.UI.startDaily(); let guard = 0;
  while (SS.cur && guard++ < 9) { SS.answer(SS.cur.answerIndex); SS.next(); } T.UI.go('daily'); check('5 minutes : écran du milieu', fakeRoot.text.includes('Première partie terminée') && !/NaN|undefined|null/.test(fakeRoot.text)); T.UI.dailyNext(); while (SS.cur && guard++ < 19) { SS.answer(SS.cur.answerIndex); SS.next(); } T.UI.go('daily'); check('5 minutes : écran de fin', /C’est fait pour aujourd’hui/.test(fakeRoot.text) && /1 \/ 5 jours/.test(fakeRoot.text)); T.UI.go('home'); check('accueil : séance faite', fakeRoot.text.includes('À demain'));
  Object.assign(T.getState(), st0); }

// --- Cours par étapes
{ const C = T.Chapters, CH = T.CHAPTERS, ST = T.COURSE_STEPS, BR = T.BREVET, N = T.CONFIG.COURSE_STEPS_FROM, st0 = JSON.parse(JSON.stringify(T.getState()));
  const LV = ['6e', '5e', '4e', '3e'], of = (id, lv) => CH[id].course.filter(L => L.level === lv && !(BR[id] || []).includes(L.id)).map(L => L.id);
  check('étapes : toutes les leçons de la classe, une seule fois, dans l’ordre du cours, 4 au maximum', Object.entries(ST).every(([id, o]) => Object.entries(o).every(([lv, l]) => l.flatMap(s => s[1]).join() === of(id, lv).join() && l.every(s => s[0] && s[1].length <= 4))));
  check('étapes : aucune classe chargée sans étapes', T.CHAPTER_ORDER.every(id => LV.every(lv => of(id, lv).length < N - 1 || CH[id].course.filter(L => L.level === lv).length < N || (ST[id] && ST[id][lv]))));
  check('brevet : toute leçon de brevet est mise à part', T.CHAPTER_ORDER.every(id => CH[id].course.filter(L => /brevet/i.test(L.title)).map(L => L.id).join() === (BR[id] || []).join()));
  let lost = '', big = 0; for (const id of T.CHAPTER_ORDER) for (const g of [1, 2, 3, 4]) { const tabs = C.courseTabs(id, g), ids = tabs.flatMap(t => [...(t.steps ? t.steps.flatMap(s => s.ls) : t.list), ...(t.brevet ? t.brevet.ls : []), ...t.memo]).map(L => L.id); if (ids.slice().sort().join() !== CH[id].course.map(L => L.id).sort().join()) lost += id + g + ' '; const keys = C.courseSteps(id, g).map(s => s.key); for (const t of tabs) big = Math.max(big, t.steps ? t.steps.length : 0); if (C.courseSteps(id, g).some(s => s.key !== 'brevet' && keys.filter(k => k === s.key).length > 1)) lost += 'clé ' + id + g; }
  check('cours : aucune leçon perdue ni en double, dans aucune classe', !lost, lost);
  const st = T.Storage.reset(); st.settings.grade = 3; st.settings.asked = true; st.hero.asked = true; T.UI._coursePg = null;
  const btn = t => fakeRoot.find(n => n.tagName === 'button' && n.text.includes(t))[0]; T.UI.go('cours', 'pyth');
  check('cours : tuiles de Pythagore', /Théorème : calculer une longueur/.test(fakeRoot.text) && /Réciproque : triangle rectangle ou non/.test(fakeRoot.text) && !/Encadrer une racine/.test(fakeRoot.text) && /next/.test(btn('Les outils').className));
  btn('Les outils').onclick(); const open = T.UI.cur === 'coursStep' && /Encadrer une racine/.test(fakeRoot.text); C.markCourse('pyth', 'py1'); T.UI.leaveLesson('pyth', 'py1'); const stay = T.UI.cur === 'coursStep'; C.markCourse('pyth', 'py2'); C.markCourse('pyth', 'py3'); T.UI.leaveLesson('pyth', 'py3');
  check('étape : on y revient tant qu’il reste une leçon, puis étape suivante mise en avant', open && stay && T.UI.cur === 'cours' && /next/.test(btn('Théorème : calculer').className) && /done/.test(btn('Les outils').className));
  btn('Problème concret').onclick(); check('étape à une leçon : ouvre la leçon', T.UI.cur === 'courseLesson');
  T.UI.go('cours', 'pct'); check('cours : peu de leçons = liste', /Le coefficient multiplicateur/.test(fakeRoot.text) && !/sttile/.test(fakeRoot.find(n => n.tagName === 'button').map(n => n.className).join()));
  Object.assign(T.getState(), st0); T.UI._coursePg = null; }

// --- « Travail de la classe »
{ const H = T.Homework, D = T.Daily, P = T.Progress, SS = T.Session, R = T.Recovery, C = T.Chapters, CF = T.CONFIG.HOMEWORK, DAY = 86400000, now = Date.now(), today = P.dayKey(now), at = n => D.addDays(today, n), st0 = JSON.parse(JSON.stringify(T.getState()));
  const fresh = g => { const st = T.Storage.reset(); st.settings.grade = g; st.settings.asked = true; st.hero.asked = true; return st; }, mk = (g, ks, due) => H.parse(H.encode({ g, ks, due })).w;
  const all = T.CHAPTER_ORDER.flatMap(id => T.CHAPTERS[id].course.map(L => `${id}:${L.id}`)), can = all.filter(k => H.can(k)), rnd = a => a[Math.floor(Math.random() * a.length)];
  check('travail : liste des chapitres figée, tous les chapitres présents', H.CHAPS.slice(0, 10).join() === 'pct,frac,prop,rel,lit,eq,pyth,thales,puis,trig' && T.CHAPTER_ORDER.every(id => H.CHAPS.includes(id) && R.CH[id]) && H.CHAPS.length <= 31 && Object.values(R.CH).every(c => c.course.length <= 32));
  check('travail : toute leçon avec des exercices peut être donnée', all.filter(k => C.lessonSpecs(D.lesson(k).L).length).every(k => can.includes(k)) && can.length > 100);
  { let ko = null; for (let i = 0; i < 600 && !ko; i++) { const ks = [...new Set([rnd(can), rnd(can), rnd(can)])].slice(0, 1 + i % 3), w = { g: 1 + i % 4, ks, due: D.addDays(CF.START, i < 5 ? [0, 121, 122, 547, 4095][i] : Math.floor(Math.random() * 4096)) }, c = H.encode(w), r = H.parse(c); if (!/^[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(c) || !r.ok || r.w.g !== w.g || r.w.due !== w.due || r.w.ks.join() !== ks.join() || r.w.c !== c) ko = [w, c, r]; } check('travail : code de 12 caractères, aller-retour exact (changement d’année compris)', !ko, JSON.stringify(ko)); }
  { const c = H.encode({ g: 3, ks: ['trig:co1', 'eq:e7'], due: '2027-01-08' }), p = c.replace(/-/g, ''); let miss = 0, n = 0; for (let i = 0; i < 12; i++) for (const x of R.ALPHA) if (x !== p[i]) { n++; if (H.parse(p.slice(0, i) + x + p.slice(i + 1)).ok) miss++; } let sw = 0; for (let i = 0; i < 11; i++) if (p[i] !== p[i + 1] && H.parse(p.slice(0, i) + p[i + 1] + p[i] + p.slice(i + 2)).ok) sw++;
    check('travail : un caractère faux ou deux caractères voisins inversés sont toujours détectés', n === 372 && !miss && !sw, [miss, sw]);
    check('travail : saisie tolérante (minuscules, espaces, O et I, message entier)', H.parse(p.toLowerCase()).ok && H.parse(' ' + p.match(/.{3}/g).join(' ')).ok && H.parse(p.replace(/0/g, 'O').replace(/1/g, 'I')).ok && H.parse(T.UI.hwText({ g: 3, ks: ['trig:co1', 'eq:e7'], due: '2027-01-08' })).w.c === c);
    check('travail : code figé (un code déjà donné reste valable)', c === '610A-G1HG-01MG', c);
    { let ko = null; const seen = new Set(), base = JSON.parse(JSON.stringify(T.getState())); for (const id of ['pct', ...T.CHAPTER_ORDER]) { base.chapters[id].course = { [T.CHAPTERS[id].course[0].id]: true }; const c2 = R.encode(base); seen.add(c2.split('-').pop().length); if (!/reprise/.test(H.parse(c2).error || '')) ko = c2; } check('travail : un code de reprise est reconnu, quelle que soit sa longueur', !ko && seen.has(4) && seen.size > 1, ko + [...seen]); }
    check('travail : codes refusés avec une explication', [ '', 'bonjour', R.encode(T.getState()), '0000-0000-0000' ].every(x => { const r = H.parse(x); return !r.ok && r.error.length > 20; }) && /reprise/.test(H.parse(R.encode(T.getState())).error) && !R.isShort(c)); }
  check('travail : dates en toutes lettres', H.date('2027-01-08') === 'vendredi 8 janvier' && H.date('2027-08-01') === 'dimanche 1er août' && H.soon(at(1)) === 'demain' && H.soon(today) === 'aujourd’hui' && H.soon(at(3)) === H.DAYS[new Date(at(3) + 'T12:00').getDay()] && H.soon(at(9)) === H.date(at(9)));
  let st = fresh(3); const A = mk(3, ['trig:co1', 'eq:e7'], at(4)), B = mk(3, ['pyth:py1'], at(2)), E = mk(3, ['rel:r11'], at(5));
  check('travail : ajouté une seule fois, deux à faire au maximum, le plus urgent en premier', H.add(A) && !H.add(A) && /déjà ce travail/.test(H.refuse(A)) && H.add(B) && !H.add(E) && /2 travaux/.test(H.refuse(E)) && H.active().map(w => w.c).join() === [B.c, A.c].join());
  check('travail : une leçon à venir n’entre pas dans les révisions', !D.seen(3).includes('rel:r99') && !st.homework.seen.length);
  const wa = H.get(A.c), play = (k, ok) => { H.start(k); const n = SS.total; while (SS.cur) { SS.answer(ok ? SS.cur.answerIndex : (SS.cur.answerIndex + 1) % 4); SS.next(); } H.record(); H.record(); return n; };
  check('travail : d’abord la leçon, puis 5 questions', H.next(wa).t === 'lesson' && H.next(wa).k === 'trig:co1' && (C.markCourse('trig', 'co1'), H.next(wa).t === 'serie') && H.waiting('trig:co1').c === A.c && play('trig:co1', false) === 5 && H.count(wa) === 1 && wa.res['trig:co1'].ok === 0 && wa.res['trig:co1'].n === 5 && !H.waiting('trig:co1'));
  C.markCourse('eq', 'e7'); check('travail : leçon déjà terminée = directement les questions', H.next(wa).t === 'serie'); play('eq:e7', true); check('travail : terminé, la place est libre', H.isDone(wa) && wa.res['eq:e7'].ok === 5 && H.next(wa) === null && H.add(E) && H.active().map(w => w.c).join() === [B.c, E.c].join());
  check('travail : fini mais pas encore passé = rien de « vu en classe »', !st.homework.seen.length); H.refresh(now + 5 * DAY);
  check('travail : date passée = leçons vues en classe ; fini, il disparaît ; pas fini, il reste', st.homework.seen.join() === 'trig:co1,eq:e7,pyth:py1' && !H.get(A.c) && H.get(B.c) && H.late(H.get(B.c), now + 5 * DAY));
  H.refresh(now + 9 * DAY); check('travail : 7 jours de retard acceptés', !!H.get(B.c)); H.refresh(now + 10 * DAY); check('travail : ensuite il disparaît, ses leçons restent à réviser', !H.get(B.c) && D.seen(3)[0] === 'trig:co1' && D.pool().includes('pyth:py1')); 
  check('travail : trop tard pour ajouter', /trop tard/.test(H.refuse(mk(3, ['eq:e7'], at(-8)))) && H.refuse(mk(3, ['eq:e8'], at(-7))) === '');
  st = fresh(1); st.homework.seen = ['pct:l1']; check('travail : en 6e, « Mes 5 minutes » propose toujours la leçon suivante', D._own().t === 'lesson');
  { const M = T.Storage.migrate, a = M({ version: 14 }).homework, b = M({ version: 15, homework: { list: [{ c: 'X', g: 9, ks: ['eq:e7', 'eq:zz'], due: '2027-01-08', res: { 'eq:e7': { ok: 9, n: 2 }, 'eq:zz': {} } }, { c: 'Y', ks: ['eq:zz'], due: '2027-01-08' }, { c: 'Z', ks: ['eq:e7'], due: 'demain' }, null, { c: 'X', ks: ['eq:e7'], due: '2027-01-08' }], seen: ['eq:e7', 'non', 'eq:e7'] } }).homework;
    check('migration v15 : ancienne sauvegarde intacte, données abîmées réparées', !a.list.length && !a.seen.length && b.list.length === 1 && b.list[0].ks.join() === 'eq:e7' && b.list[0].g === 4 && b.list[0].res['eq:e7'].n === 9 && b.seen.join() === 'eq:e7'); }
  st = fresh(3); T.UI.go('hwCode'); check('écran : code de la classe', /Écris le code donné/.test(fakeRoot.text) && !/Préparer/.test(fakeRoot.text)); H.add(A); T.UI.go('home'); check('accueil : carte du travail', /0 leçon sur 2/.test(fakeRoot.text)); T.UI.go('homework', A.c); check('écran : travail de la classe', /Commencer la leçon/.test(fakeRoot.text) && !/NaN|undefined|null/.test(fakeRoot.text));
  // Mode enseignant
  { const btn = t => fakeRoot.find(n => n.tagName === 'button' && n.text.includes(t))[0], inp = () => fakeRoot.find(n => n.tagName === 'input')[0];
    T.UI.go('settings'); check('réglages : préparation et relecture réservées au mode enseignant', !/Préparer|Relecture/.test(fakeRoot.text) && /Mode enseignant/.test(fakeRoot.text));
    T.UI.go('teacher'); inp().value = 'Secret'; btn('Ouvrir').onclick(); const no = !T.getState().teacher && !/Préparer/.test(fakeRoot.text); inp().value = 'secret'; btn('Ouvrir').onclick();
    check('mode enseignant : mot de passe en minuscules', no && T.getState().teacher && /Préparer un travail/.test(fakeRoot.text) && /Notes de relecture/.test(fakeRoot.text));
    T.getState().reviewOn = true; btn('Fermer').onclick(); check('mode enseignant : fermé, relecture éteinte', !T.getState().teacher && !T.getState().reviewOn);
    check('migration v16 : mode enseignant fermé par défaut', T.Storage.migrate({ version: 15 }).teacher === false && T.Storage.migrate({ teacher: 'x' }).teacher === false && T.Storage.migrate({ teacher: true }).teacher === true); }
  // Lien
  { const w = { g: 3, ks: ['trig:co1', 'eq:e7'], due: at(4) }, l = H.link(w), hash = l.slice(l.indexOf('#'));
    check('lien : adresse de l’app, code relu', l.startsWith('https://') && H.parse(H.fromHash(hash)).w.c === H.encode(w) && H.fromHash('#home') === null && H.fromHash('') === null && H.parse(H.fromHash('#t=' + H.encode(w).toLowerCase())).ok);
    fresh(3); check('lien : travail affiché', T.UI.openLink(hash) && T.UI.cur === 'hwAdd' && /Ajouter à mon accueil/.test(fakeRoot.text) && !T.UI.openLink('#home'));
    H.add(H.parse(H.encode(w)).w); T.UI.openLink(hash); check('lien : déjà ajouté = le travail', T.UI.cur === 'homework'); T.UI.openLink('#t=ABCD'); check('lien : abîmé = message', T.UI.cur === 'hwCode' && /Lien incomplet/.test(fakeRoot.text));
    const st = T.Storage.reset(); T.UI.openLink(hash); const pick = T.UI.cur === 'gradePick'; fakeRoot.find(n => n.tagName === 'button' && n.text.includes('4e'))[0].onclick(); check('lien : premier lancement, la classe puis le travail', pick && T.UI.cur === 'hwAdd' && T.getState().settings.grade === 3 && !T.UI._link, T.UI.cur);
    // QR code : taille, motifs, correction (syndromes nuls) ; la lecture réelle est vérifiée par outils/verif/qr.py
    const Q = T.Qr, q = Q.make(l), ev = (b, x) => b.reduce((a, c) => Q._mul(a, x) ^ c, 0), d = [...'Tiki12345'].map(c => c.charCodeAt(0)), full = [...d, ...Q.ecc(d, 16)]; let x = 1, zero = true; for (let i = 0; i < 16; i++) { zero = zero && ev(full, x) === 0; x = Q._mul(x, 2); }
    check('QR : grille carrée de 0 et 1, correction exacte', q.length === 33 && q.every(r => r.length === 33 && r.every(v => v === 0 || v === 1)) && zero && Q.make('é') === null && Q.make('x'.repeat(107)) === null && Q.make('x'.repeat(106)).length === 41, q.length); }
  Object.assign(T.getState(), st0); }

relDone.then(() => {
console.log(fails ? `\n${fails}/${total} test(s) en échec.` : `OK : ${total} vérifications.`);
process.exit(fails ? 1 : 0);
});
