/* ===== 9 · MAIN : démarrage, hors-ligne, mises à jour ===== */
(function () {
  const link = location.hash;   // lu avant le premier écran, qui change l'adresse
  Storage.load();
  UI.applySettings();
  UI.init();
  UI.go('home');
  if (document.fonts && document.fonts.load) document.fonts.load('600 20px Fredoka').then(() => { if (UI.cur === 'home') UI.fitHome(document.querySelector('.scene')); }).catch(() => {});   // la police des titres arrive juste après : on remesure
  if (UI.openLink(link)) { /* lien d'un travail de la classe */ }
  else if (!state.settings.asked) UI.go('gradePick');   // 1er lancement : choix de la classe, puis du personnage
  else if (!state.hero.asked) UI.go('hero');   // 1er lancement : choix du personnage (on peut passer)
  // Lien touché alors que l'app est déjà ouverte
  window.addEventListener('hashchange', () => { const t = location.hash; if (Homework.fromHash(t) !== null) { history.replaceState({ s: UI.cur }, '', '#' + UI.cur); UI.openLink(t); } });
  window.addEventListener('offline', () => UI.toast('Hors-ligne : l’app marche quand même 👍'));
  if (!('serviceWorker' in navigator)) return;
  let wanted = false;   // la page ne recharge que si l'élève a demandé la mise à jour
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (wanted) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(reg => {
    const offer = worker => UI.banner('Nouvelle version disponible. La série en cours sera interrompue.', [
      { text: 'Mettre à jour', onclick: () => { wanted = true; worker.postMessage({ type: 'SKIP_WAITING' }); } }, { text: 'Plus tard', alt: true }]);
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
  }).catch(() => {});
})();
