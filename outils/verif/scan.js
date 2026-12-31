/* Défauts visibles à l'écran, pour chapitre.js et hauteur.js : un seul endroit où ajouter une vérification. */
// Exécuté dans la page : liste des défauts visibles
function scan(isTry) {
  const bad = [], vis = x => x && x.offsetHeight, R = x => x.getBoundingClientRect(), D = document.documentElement, app = document.querySelector('#app');
  const h = D.scrollHeight - innerHeight, w = D.scrollWidth - innerWidth; if (h > 1 || w > 0) bad.push(`dépasse +${h}px/${w}`); { const x = [...document.querySelectorAll('#app button')].find(b => { const r = b.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !b.closest('.seg-row'); }); if (x) bad.push(`bouton hors de l’écran « ${x.textContent.trim().slice(0, 20)} »`); }
  if ([...app.querySelectorAll('table,svg')].some(x => { const c = x.closest('.block,.card,section') || x.parentElement, r = R(x), q = R(c); return r.width && (r.right > q.right + 1 || r.right > innerWidth - 8); })) bad.push('dessin trop large');
  const small = [...app.querySelectorAll('button,.pltap')].find(x => { const r = R(x); return r.width && r.height && r.height < 43.5 && !x.closest('.cloze') && !x.closest('.sr'); }); if (small) bad.push('petit bouton ' + small.textContent.slice(0, 20));
  // Nombre, mot, ou « est-il » coupé en deux lignes
  const tw = document.createTreeWalker(app, 4); for (let t; (t = tw.nextNode());) { const e = t.parentElement; if (!vis(e) || e.closest('svg,.sr')) continue; for (const m of t.data.matchAll(/\d+(?:,\d+)?|\p{L}+(?:-(?:t-)?(?:il|ils|elle|elles|on|je|tu|ce)(?!\p{L}))?/gu)) { if (m[0].length < 2) continue; const r = document.createRange(); r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length); if (new Set([...r.getClientRects()].filter(c => c.width).map(c => Math.round(c.top))).size > 1) { bad.push(`coupé « ${m[0]} »`); break; } } }
  { const x = [...app.querySelectorAll('.nb')].find(e => vis(e) && e.parentElement.childNodes.length > 1 && /flex|grid/.test(getComputedStyle(e.parentElement).display)); if (x) bad.push(`phrase éclatée autour de « ${x.textContent} »`); }
  // Textes d'une figure : dans le cadre, et jamais l'un sur l'autre
  for (const s of app.querySelectorAll('svg')) { const b = R(s); if (!b.width) continue; const T = [...s.querySelectorAll('text')].filter(x => x.textContent.trim()).map(x => [x.textContent.trim(), R(x)]).filter(x => x[1].width);
    const off = T.find(([, r]) => r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 4 || r.bottom > b.bottom + 4); if (off) bad.push(`texte hors du cadre « ${off[0]} »`);
    T.forEach(([a, p], i) => T.slice(i + 1).forEach(([c, q]) => { const x = Math.min(p.right, q.right) - Math.max(p.left, q.left), y = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top); if (x > 2 && y > Math.min(p.height, q.height) * 0.45) bad.push(`textes superposés « ${a} » et « ${c} »`); })); }
  if (isTry) { const q = [...app.querySelectorAll('.prompt')].find(vis), b = q && q.querySelector('strong'), tx = x => x.textContent.trim(); if ([...app.querySelectorAll('.choice')].some(x => !x.disabled && vis(x)) && !document.querySelector('.feedback')?.innerText && b && tx(q) === tx(b) && ![...app.querySelectorAll('button')].some(x => vis(x) && /Revoir l.énoncé/.test(x.textContent))) bad.push('énoncé caché'); }
  return bad;
}
module.exports = scan;
