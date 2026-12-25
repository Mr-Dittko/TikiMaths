/* Service Worker : cache-first, 100 % hors-ligne. Incrémenter CACHE_NAME avec CONFIG.BUILD. */
const CACHE_NAME = 'tikimaths-v95';
const FILES = [
  'assets/personnages/perso-a-1.svg', 'assets/personnages/perso-a-2.svg', 'assets/personnages/perso-a-3.svg', 'assets/personnages/perso-a-4.svg', 'assets/personnages/perso-b-1.svg', 'assets/personnages/perso-b-2.svg', 'assets/personnages/perso-b-3.svg', 'assets/personnages/perso-b-4.svg', 'assets/personnages/perso-c-1.svg', 'assets/personnages/perso-c-2.svg', 'assets/personnages/perso-c-3.svg', 'assets/personnages/perso-c-4.svg', 'assets/personnages/perso-d-1.svg', 'assets/personnages/perso-d-2.svg', 'assets/personnages/perso-d-3.svg', 'assets/personnages/perso-d-4.svg',
  './', 'index.html', 'styles.css', 'methods.css', 'manifest.json', 'icons/icon.svg', 'img/tiki/tiki_happy.webp', 'img/tiki/tiki_think.webp', 'img/tiki/tiki_point.webp', 'img/tiki/tiki_celebrate.webp', 'img/tiki/tiki_sad.webp', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'assets/collection/lagon.svg', 'assets/collection/tortue.svg', 'assets/collection/pirogue.svg', 'js/1-config.js', 'js/2-skills.js', 'js/2-exercises.js', 'js/2-exercises-plus.js', 'js/2-exercises-hard.js', 'js/2-exercises-auto.js', 'js/2-methods.js', 'js/2-methods-proba.js', 'js/2-methods-propor.js', 'js/2-methods-stats.js', 'js/2-methods-interest.js', 'js/2-simulation-lesson.js', 'js/2-coef.js', 'js/2-frac.js', 'js/2-prop.js', 'js/2-prop5.js', 'js/2-prop4.js', 'js/2-prop3.js', 'js/2-rel.js', 'js/2-rel2.js', 'js/2-rel3.js', 'js/2-lit.js', 'js/2-rel-games.js', 'js/2-lit-games.js', 'js/2-frac-games.js', 'js/2-prop-games.js', 'js/2-games.js', 'js/2-chapters.js', 'js/2-course-pct.js', 'js/2-course-frac.js', 'js/2-course-prop.js', 'js/2-course-prop5.js', 'js/2-course-prop4.js', 'js/2-course-prop3.js', 'js/2-course-rel.js', 'js/2-course-rel2.js', 'js/2-course-rel3.js', 'js/2-course-lit.js', 'js/3-state.js', 'js/4-utils.js', 'js/5-engine-methods.js', 'js/5-engine-progress.js', 'js/5-engine-session.js', 'js/5-engine-chapter.js', 'js/5-engine-eval.js', 'js/5-engine-hero.js', 'js/5-engine-review.js', 'js/5-engine-backup.js', 'js/5-engine-recovery.js', 'js/8-ui-core.js', 'js/8-ui-methods-bars.js', 'js/8-ui-methods.js', 'js/8-ui-chapter.js', 'js/8-ui-games.js', 'js/8-ui-frac-games.js', 'js/8-ui-prop-games.js', 'js/8-ui-rel-games.js', 'js/8-ui-lit-games.js', 'js/8-ui-course.js', 'js/8-ui-eval.js', 'js/8-ui-review.js', 'js/8-ui-hero.js', 'js/8-ui-home.js', 'js/8-ui-session.js', 'js/8-ui-summary.js', 'js/8-ui-settings.js', 'js/8-ui-progress.js', 'js/9-main.js'
];
// cache: 'reload' : les fichiers viennent du serveur, jamais de la mémoire du navigateur (sinon d'anciens fichiers entreraient dans le nouveau cache)
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
// La nouvelle version attend que l'élève accepte la mise à jour (message envoyé par la page)
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE_NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));   // jamais le cache d'une autre version
});
