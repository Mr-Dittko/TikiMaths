/* Tests TikiMaths (Node seul). Usage : node tests/run.js ; plus rapide : node tests/parallele.js. Les vérifications sont dans tests/parties/, un fichier par chapitre. */
const { source, run } = require('./source.js');
run(source());
