/* Démo autonome du noyau mathématique repris de ManaLab (Node, sans dépendance).
   Usage (depuis la racine du pack) : node outils/demo-maths.js [nombre_de_tirages]
   Charge les générateurs d'exercices + le Carnet de méthodes dans un contexte « vm » avec un état minimal,
   tire des questions de chaque niveau et vérifie leur validité (4 choix distincts, bonne réponse présente, pas de NaN). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const SRC = path.join(__dirname, '..', 'source_manalab', 'js');
const N = Number(process.argv[2]) || 300;
const ctx = { console, Math, Date, JSON, setTimeout() {}, setInterval() {}, localStorage: { getItem: () => null, setItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
// Ordre de chargement identique à ManaLab (index.html)
const files = ['1-config.js', 'skills_extrait.js', '2-exercises.js', '2-exercises-plus.js', '2-exercises-hard.js', '2-exercises-auto.js', '2-methods.js', '2-methods-proba.js', '2-methods-propor.js', '2-methods-stats.js', '2-methods-interest.js', '4-utils.js'];
const stub = 'var state = { recentQ: [], questionHistory: [], methods: null };\nvar BIOMES = { lagoon: { short: "Lagon" }, forest: { short: "Forêt" }, plain: { short: "Plaine" } };\n';
let code = stub;
for (const f of files) code += fs.readFileSync(path.join(SRC, f), 'utf8') + '\n;\n';
code += '\nthis.__t = { ExerciseGenerators, METHODS, MethodKit, SKILLS, CONFIG, Utils, state };';
vm.runInContext(code, ctx);
const T = ctx.__t, G = T.ExerciseGenerators;
let bad = 0; const seen = {};
const verify = (q, label) => {
  const ok = q && q.prompt && Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4
    && Number.isInteger(q.answerIndex) && q.choices[q.answerIndex] !== undefined && !q.choices.some(c => /NaN|undefined|Infinity/.test(c)) && q.explain;
  if (!ok) { bad++; console.log('❌', label, JSON.stringify(q)); }
};
for (const diff of ['easy', 'medium', 'hard']) {
  for (let i = 0; i < N; i++) { const q = G.generate(diff); verify(q, diff); (seen[diff] = seen[diff] || new Set()).add(q.cat); }
}
for (let i = 0; i < N; i++) verify(G.flashcard(), 'flash');
console.log('Compétences vues par niveau :', Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v].join(', ')])));
console.log('Méthodes (fiches) :', Object.keys(T.METHODS).join(', '));
console.log('Exemples :'); for (const d of ['easy', 'medium', 'hard']) { const q = G.generate(d); console.log(`- [${d} · ${q.cat}] ${q.prompt}  →  ${q.choices[q.answerIndex]}`); }
console.log(bad ? `\n${bad} question(s) invalide(s).` : `\nOK : ${N * 4} questions tirées, toutes valides.`);
process.exit(bad ? 1 : 0);
