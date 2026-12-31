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
code += '\nthis.__t = { CONFIG, ProbaKit, ProbaGames, StatKit, StatGames, AireKit, DivKit, AngKit, SymKit, MirrorGames, CenterGames, SlideGames, PlaceGames, OpenGames, StickGames, CornerGames, TwinGames, TwinShape, ChainGames, AireGames, HeightGames, FillGames, BuildGames, ExerciseGenerators, MethodKit, METHODS, SKILLS, Storage, MethodEngine, Progress, Session, CONFIG, UI, Daily, Homework, Qr, CHAPTER_THEMES, COURSE_STEPS, BREVET, Backup, Recovery, Answer, Cloze, Chapters, CHAPTERS, CHAPTER_ORDER, Evaluation, Review, Hero, CoefKit, PropKit, FracKit, RelKit, LitKit, EqKit, RelGames, LitGames, EqGames, EqBalance, PythKit, PythGames, HiddenGames, TreeGames, BeaconGames, ThalKit, ThalGames, ThalPar, PuisKit, PuisGames, PuisTrue, TrigKit, TrigGames, FoncKit, FoncGames, Calc, LitWrite, FracGames, PropGames, Games, Lexicon, LEXICON, LEXICON_SOON, LEXICON_THEMES, getState: () => state };';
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
