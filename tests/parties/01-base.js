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
{ const hashes = [...((sw.match(/const HASHES = \[([^\]]*)\]/) || [])[1] || '').matchAll(/'([^']+)'/g)].map(m => m[1]), redo = 'relancer node outils/preparer.js';
  check('une empreinte par fichier du cache', hashes.length === files.length, redo);
  files.forEach((f, i) => { const p = path.join(ROOT, f === './' ? 'index.html' : f); if (fs.existsSync(p)) check('empreinte exacte : ' + f, require('crypto').createHash('sha256').update(fs.readFileSync(p)).digest('hex').slice(0, 16) === hashes[i], redo); }); }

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
const ctx = { console, Math, Date, JSON, setTimeout() {}, setInterval() {}, clearInterval() {}, document: fakeDoc, CompressionStream, DecompressionStream, Response, TextEncoder, TextDecoder, btoa, atob, Uint8Array, navigator: {}, confirm: () => true, history: { pushState() {}, replaceState() {} }, localStorage: { getItem: k => store[k] || null, setItem(k, v) { store[k] = v; } } };
ctx.window = ctx; ctx.scrollTo = () => {}; vm.createContext(ctx);
let code = '';
for (const s of scripts) if (!/9-main/.test(s)) code += read(s) + '\n;\n';
code += '\nthis.__t = { AlgoKit, QuestGames, ScrKit, MixGames, VarKit, ControlGames, RoseGames, SEE_ALSO, CONFIG, Brevet, BrevetKit, BrevetPb, BREVET_PB, BrevetBlanc, BREVET_BLANC, LessonFinder, LESSON_WORDS, ProbaKit, ProbaGames, StatKit, StatGames, AireKit, DivKit, AngKit, SymKit, MirrorGames, CenterGames, SlideGames, PlaceGames, OpenGames, StickGames, CornerGames, TwinGames, TwinShape, ChainGames, AireGames, HeightGames, FillGames, BuildGames, ExerciseGenerators, MethodKit, METHODS, SKILLS, Storage, MethodEngine, Progress, Session, CONFIG, UI, Daily, Exam, Homework, Qr, CHAPTER_THEMES, COURSE_STEPS, BREVET, Backup, Recovery, Answer, Cloze, Chapters, CHAPTERS, CHAPTER_ORDER, Evaluation, Review, Hero, CoefKit, PropKit, FracKit, RelKit, LitKit, EqKit, RelGames, LitGames, EqGames, EqBalance, PythKit, PythGames, Stories, Adventures, HiddenGames, TreeGames, BeaconGames, ThalKit, ThalGames, ThalPar, PuisKit, PuisGames, PuisTrue, TrigKit, TrigGames, FoncKit, FoncGames, Calc, LitWrite, FracGames, PropGames, Games, Lexicon, LEXICON, LEXICON_SOON, LEXICON_THEMES, getState: () => state };';
vm.runInContext(code, ctx);
const T = ctx.__t;

// --- Démarrage rapide : les pages de cours ne sont préparées qu'à leur première lecture ---
{ const r = vm.runInContext(`(() => {
    const pages = Object.values(CHAPTERS).flatMap(c => c.course.flatMap(l => l.pages)), waiting = p => Later.peek(p) !== p;
    const before = pages.filter(waiting).length, p = pages.find(x => waiting(x) && x.html), a = p.html, b = p.html;
    return { total: pages.length, before, same: a === b, done: !waiting(p), after: pages.filter(waiting).length };
  })()`, ctx);
  check('démarrage : les pages de cours attendent d’être ouvertes', r.before > r.total / 2, r.before + ' / ' + r.total);
  check('démarrage : une page lue est préparée une seule fois', r.same && r.done && r.after === r.before - 1); }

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
// --- Outils communs pour recalculer les réponses d'un chapitre, à partir de l'énoncé et de la figure seulement (modèle d'emploi : dernier bloc de 17-symetries.js) ---
const VERIF = {
  eq: (a, b) => Math.abs(a - b) < 1e-6,                                   // deux nombres
  near: (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6,            // deux points
  plain: t => String(t).replace(/⟦([^|⟧]+)\|([^⟧]+)⟧/g, '$1/$2').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/[\u00a0\u202f]/g, ' ').replace(/ +/g, ' ').trim(),
  nums: t => (VERIF.plain(t).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/−?\d+(,\d+)?/g) || []).map(x => +x.replace('−', '-').replace(',', '.')),   // nombres d'un texte, dans l'ordre
  P: q => VERIF.plain(q.prompt), info: q => q.figure.geo.info,
  right: q => (q.answerIndex === undefined ? q.right : q.answerIndex),    // question, ou étape d'un exercice
  only: (q, f) => q.choices.every((c, i) => !!f(VERIF.plain(c)) === (i === VERIF.right(q))),   // f est vraie pour la bonne réponse, fausse pour les trois autres
  val: (q, v) => VERIF.only(q, c => VERIF.eq(VERIF.nums(c)[0], v)) && (!q.write || VERIF.eq(+q.write.target.replace(',', '.'), v)),   // la bonne réponse est le nombre v
  truth: (yes, no) => q => VERIF.only(q, c => yes.map(VERIF.plain).includes(c)) && q.choices.every(c => [...yes, ...no].map(VERIF.plain).includes(VERIF.plain(c))),   // « Quelle phrase est vraie ? »
  sub: (a, b) => [a[0] - b[0], a[1] - b[1]], add: (a, b) => [a[0] + b[0], a[1] + b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  turn: (O, deg) => p => { const r = deg * Math.PI / 180; return VERIF.add(O, VERIF.mul(VERIF.sub(p, O), [Math.cos(r), Math.sin(r)])); },   // rotation, sens inverse des aiguilles
  area: l => Math.abs(l.reduce((s, p, j) => { const z = l[(j + 1) % l.length]; return s + p[0] * z[1] - z[0] * p[1]; }, 0)) / 2,   // aire d'un polygone
  // Tous les modèles d'un lot : { a20: q => vrai si la réponse est juste, … }. Contrôle aussi la forme : 4 choix différents, rien d'indéfini, variété, figure lisible. Renvoie la liste des défauts
  models(id, TEST, { draws = 250, variety = 15 } = {}) { const bad = /undefined|NaN|\[object|\d\.\d/, four = c => c.length === 4 && new Set(c.map(VERIF.plain)).size === 4, out = [];
    for (const [k, f] of Object.entries(TEST)) { let why = ''; const seen = new Set();
      for (let i = 0; i < draws && !why; i++) { const q = T.Chapters.make({ [id]: k }), subs = q.subs || []; seen.add(q.key);
        if (![q, ...subs].every(x => four(x.choices)) || bad.test(JSON.stringify([q.prompt, q.choices, q.explain, q.long, subs.map(s => [s.t, s.e, s.choices])]))) why = 'forme : ' + q.choices.join('/');
        else if (q.figure && q.figure.geo && q.figure.geo.tight) why = 'figure serrée';
        else { let ok = false, err = ''; try { ok = f(q); } catch (e) { err = e.message; } if (!ok) why = `${err} réponse : ${q.long || ''} ${q.prompt} → ${q.choices[q.answerIndex]}`; } }
      if (!why && seen.size < variety) why = `${seen.size} tirages différents`; if (why) out.push(`${k} ${why}`.slice(0, 400)); }
    return out; },
  // Égalités écrites dans les pages du cours (=, et ≈ au centième) : renvoie celles qui sont fausses
  sums(lessons) { const wrong = []; for (const l of lessons) for (const m of VERIF.plain(JSON.stringify(l.pages.map(p => [p.html, p.steps, p.lines, p.qs]))).matchAll(/((?:\d+(?:,\d+)?)(?: [×÷−+] (?:\d+(?:,\d+)?))+) ([=≈]) (\d+(?:,\d+)?)(?![\d,]| [×÷−+])/g)) { const v = eval(m[1].replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')), r = +m[3].replace(',', '.'); if (m[2] === '=' ? !VERIF.eq(v, r) : Math.abs(v - r) > 0.00501) wrong.push(m[0]); } return wrong; }
};
