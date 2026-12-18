/* ===== 9 · MAIN : démarrage ===== */
(function () {
  const el = document.getElementById('build');
  if (el) el.textContent = 'build ' + CONFIG.BUILD;
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
