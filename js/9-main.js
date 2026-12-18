/* ===== 9 · MAIN : démarrage ===== */
(function () {
  Storage.load();
  UI.init();
  UI.go('home');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
