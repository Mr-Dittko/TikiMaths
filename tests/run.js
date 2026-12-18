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
const loaded = [...scripts, ...[...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map(m => m[1])];
for (const f of loaded) {
  check('fichier existe : ' + f, fs.existsSync(path.join(ROOT, f)));
  check('dans le cache du SW : ' + f, files.includes(f));
}
for (const f of files) if (f !== './') check('FILES existe : ' + f, fs.existsSync(path.join(ROOT, f)));
JSON.parse(read('manifest.json'));

// --- Chargement des scripts dans l'ordre d'index.html (contexte vm) ---
const ctx = { console, Math, Date, JSON, setTimeout() {}, setInterval() {}, localStorage: { getItem: () => null, setItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
let code = '';
for (const s of scripts) if (!/9-main|8-ui/.test(s)) code += read(s) + '\n;\n';
code += '\nthis.__t = { CONFIG, ExerciseGenerators, MethodKit, METHODS, SKILLS, Storage, MethodEngine, Progress, getState: () => state };';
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

console.log(fails ? `\n${fails}/${total} test(s) en échec.` : `OK : ${total} vérifications.`);
process.exit(fails ? 1 : 0);
