// --- Phase 4 : méthodes (schémas, leçons, atelier, offres) ---
{
  const UI = T.UI, K = T.MethodKit, M = T.METHODS, bad = html => /NaN|undefined|\[object|Infinity/.test(html);
  for (const id of Object.keys(M)) {
    for (const kind of Object.keys(M[id].lessons)) {
      let okAll = true, why = '';
      for (let r = 0; r < 20 && okAll; r++) {
        const steps = K.steps(K.sample(kind));
        const last = steps[steps.length - 1];
        if (!steps.length || last.act.type !== 'end') { okAll = false; why = 'pas de fin'; break; }
        for (const st of steps) {
          const html = UI.methodBarHtml(st.bars[0], { tap: st.act.type === 'tap' }) + st.say + (st.act.type === 'cut' ? UI.cutHtml(st.act, st.bars[0]) : '');
          if (bad(html) || !/aria-label="[^"]+"/.test(html)) { okAll = false; why = html.slice(0, 80); break; }
        }
      }
      check(`leçon ${id}/${kind} : étapes valides, schémas sans NaN, texte alternatif`, okAll, why);
    }
    for (const focus of [undefined]) {
      const qs = K.workshop(id, focus);
      check('atelier ' + id + ' : 4 questions valides', qs.length === 4 && qs.every(q => valid(q) && ['full', 'half', 'none', 'transfer'].includes(q.scaffold)));
      check('atelier ' + id + ' : schémas sans NaN', qs.every(q => !bad(UI.methodBarHtml(K.scaffoldBar(q.schema, 'full')) + UI.methodBarHtml(K.scaffoldBar(q.schema, 'half')))));
    }
    check('fiche ' + id + ' : hooks, recap, accroche', M[id].hooks.length > 0 && M[id].recap.length > 0 && M[id].tagline);
  }
  // Offre après erreur : 1re fois « full », puis « bubble » (une par session), silence après 2 refus
  const ME = T.MethodEngine, st = T.getState(); Object.assign(st, T.Storage.migrate(null)); ME._methodSeen = {};
  const q = { method: 'pct', schema: { m: 'pct', k: 'part' } };
  check('offre : 1re fois en plein', ME.methodOffer(q) === 'full');
  check('offre : une seule par session et par méthode', ME.methodOffer(q) === null);
  ME.methodOfferAnswer('pct', true); ME._methodSeen = {}; check('offre : ensuite en bulle', ME.methodOffer(q) === 'bubble');
  ME.methodOfferAnswer('pct', false); ME.methodOfferAnswer('pct', false); ME._methodSeen = {};
  check('offre : silence après 2 refus', ME.methodOffer(q) === null);
  // Écrans : carnet et fiches s'affichent sans erreur
  const root = fakeRoot, sane = n => check('écran sans NaN/undefined : ' + n, !bad(root.text), root.text.slice(0, 100));
  UI.go('methods'); sane('carnet'); check('carnet : 5 fiches', root.find(n => n.className.includes('mcard')).length === 5);
  for (const id of Object.keys(M)) { UI.go('method', id); sane('fiche ' + id); }
  UI.go('train'); check('Réviser : Méthodes actif avec les étoiles', !!root.find(n => n.tagName === 'button' && n.text.includes('Méthodes (★')).length);
  for (const mood of UI.TIKI_MOODS) { const f = `img/tiki/tiki_${mood}.webp`; check('Tiki ' + mood + ' : image présente et en cache', fs.existsSync(path.join(ROOT, f)) && files.includes(f)); }
  check('Tiki : image décorative (alt vide, masquée)', UI.tiki('think').attrs.alt === '' && UI.tiki('think').attrs['aria-hidden'] === 'true' && UI.tiki('inconnue').attrs.src.endsWith('tiki_happy.webp'));
}

