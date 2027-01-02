// --- Phase 5 : manifest, thème/texte, sauvegarde, contrastes ---
{
  const man = JSON.parse(read('manifest.json'));
  check('manifest : icônes PNG 192/512 + maskable', ['192x192', '512x512'].every(sz => man.icons.some(i => i.sizes === sz && i.type === 'image/png')) && man.icons.some(i => i.purpose === 'maskable'));
  for (const i of man.icons) { check('manifest : icône existe et en cache : ' + i.src, fs.existsSync(path.join(ROOT, i.src)) && files.includes(i.src)); }
  check('apple-touch-icon déclarée', html.includes('apple-touch-icon'));
  const set = T.Storage.migrate({ settings: { theme: 'rose', textSize: 'giant', grade: 2 } }).settings;
  check('migrate : thème et texte invalides corrigés', set.theme === 'auto' && set.textSize === 'normal' && set.grade === 2);
  check('migrate : thème valide gardé', T.Storage.migrate({ settings: { theme: 'dark', textSize: 'xlarge' } }).settings.theme === 'dark');
  const UI = T.UI, st = T.getState();
  st.settings.theme = 'dark'; st.settings.textSize = 'xlarge'; UI.applySettings();
  check('thème et taille appliqués sur <html>', fakeDoc.documentElement.attrs['data-theme'] === 'dark' && fakeDoc.documentElement.attrs['data-text'] === 'xlarge' && fakeDoc.documentElement.style['--tscale'] === '1.4');
  st.settings.theme = 'auto'; UI.applySettings(); check('thème auto : attribut retiré', !('data-theme' in fakeDoc.documentElement.attrs));
}
// Sauvegarde : aller-retour exact, codes abîmés refusés sans toucher à l'état
const bk = (async () => {
  const st = T.getState(); Object.assign(st, T.Storage.migrate(null));
  st.settings.grade = 2; st.settings.theme = 'dark'; st.days = { streak: 4, best: 9, last: '2026-06-10' };
  st.catStats.proba = { ok: 7, total: 9, recent: [1, 1, 0, 1, 1, 1, 0, 1, 1] };
  st.sessions.push({ t: Date.now(), cat: 'proba', grade: 2, ok: 8, total: 10, sec: 95 });
  T.MethodEngine.completeMethodLesson('pct');
  for (let i = 0; i < 60; i++) st.questionHistory.push({ key: 'q' + i, question: { key: 'q' + i, cat: 'calcul', prompt: 'p' + i, choices: ['1', '2', '3', '4'], answerIndex: 0, explain: 'e' }, correctCount: 0, wrongCount: 2, lastSeen: 5 });
  const B = T.Backup, code = await B.export(), before = JSON.stringify(st);
  check('code : préfixe, trois parties, un seul bloc de texte', /^TM1\.[0-9a-z]+\.[zr][A-Za-z0-9_-]+$/.test(code), code.slice(0, 30));
  check('code : compact (compressé)', code.length < 4000, code.length);
  const r = await B.parse(code);
  check('import : accepté', r.ok);
  check('import : réglages, jours, bilans, séries, étoiles restaurés', r.ok && r.state.settings.grade === 2 && r.state.settings.theme === 'dark' && r.state.days.best === 9 && r.state.catStats.proba.ok === 7 && r.state.sessions.length === 1 && r.state.methods.pct.lesson === true);
  check('import : historique limité aux erreurs récentes', r.ok && r.state.questionHistory.length === T.CONFIG.BACKUP_HISTORY_KEEP);
  check('parse ne modifie pas l\'état courant', JSON.stringify(st) === before);
  for (const [name, bad] of [['vide', ''], ['texte libre', 'bonjour'], ['mauvais préfixe', code.replace('TM1', 'XX9')], ['caractère changé', code.slice(0, -3) + (code.slice(-3) === 'AAA' ? 'BBB' : 'AAA')], ['coupé', code.slice(0, code.length - 20)], ['null', 'TM1.0.rbnVsbA']]) {
    const x = await B.parse(bad); check('import refusé : ' + name, !x.ok && x.error, JSON.stringify(x).slice(0, 80));
  }
  check('code avec espaces et retours à la ligne accepté', (await B.parse(code.replace(/(.{40})/g, '$1\n  '))).ok);
  const imp = await B.import(code); check('import : état remplacé et sauvegardé', imp.ok && T.getState().settings.grade === 2 && JSON.parse(store.tikimaths_save).days.best === 9);
  // Contrastes WCAG AA des deux thèmes (styles.css + methods.css)
  const css = read('styles.css') + read('methods.css'), vars = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,6})/g)].map(m => [m[1], m[2]]));
  const light = vars(css.match(/:root \{([^}]*)\}/g).join(' ')), dark = { ...light, ...vars(css.match(/:root\[data-theme="dark"\] \{([^}]*)\}/g).join(' ')) };
  const lum = hex => { let h = hex.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(''); const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const pairs = [['fg', 'bg'], ['fg', 'card'], ['muted', 'bg'], ['muted', 'card'], ['accent', 'bg'], ['accent', 'card'], ['onaccent', 'accent'], ['ok', 'okbg'], ['ko', 'kobg'], ['ok', 'bg'], ['ko', 'bg'], ['cellfg', 'cellbg'], ['litfg', 'litbg'], ['selfg', 'selbg'], ['star', 'bg'], ['star', 'card'], ['fg', 'bubble'], ['sunink', 'sun'], ['sceneink', 'haze']];
  Object.assign(light, { haze: '#d2f3f6' }); Object.assign(dark, { haze: '#101e42' });   // voile sous le titre de l'accueil
  for (const t of T.CHAPTER_THEMES) { const X = Object.assign({}, ...[...css.matchAll(new RegExp(`\\.th-${t.id} \\{([^}]*)\\}`, 'g'))].map(m => vars(m[1])));
    check(`contraste thème ${t.id} ≥ 4,5`, [['#ffffff', X.th], [X.thd, '#ffffff'], [X.th, light.bg], [X.th, light.card], [X.thx, dark.bg], [X.thx, dark.card], ['#0c2024', X.thx]].every(([a, b]) => ratio(a, b) >= 4.5)); }
  for (const [name, V] of [['clair', light], ['sombre', dark]]) for (const [f, b] of pairs) check(`contraste ${name} ${f}/${b} ≥ 4,5`, V[f] && V[b] && ratio(V[f], V[b]) >= 4.5, V[f] && V[b] ? ratio(V[f], V[b]).toFixed(2) : 'var manquante');
  // Écrans progression et réglages
  const root = fakeRoot, UI = T.UI; UI.go('progress'); check('écran progression sans NaN', !/NaN|undefined/.test(root.text) && root.text.includes('Ma progression'), root.text.slice(0, 100));
  UI.go('settingsLook'); const lk = root.text; UI._saveTab = 'save'; UI.go('settingsSave'); check('réglages : thème, texte, sauvegarde', ['Auto', 'Sombre', 'Très grand'].every(s => lk.includes(s)) && ['Envoyer mon code', 'Copier le code', 'fichier complet'].every(s => root.text.includes(s)) && /[0-9A-Z]{4}-[0-9A-Z]{4}/.test(root.text), root.text.slice(0, 400));
  UI._saveTab = 'restore'; UI.go('settingsSave'); check('réglages : onglet Restaurer', ['Coller', 'Ouvrir un fichier', 'Restaurer', 'Effacer'].every(s => root.text.includes(s))); UI._saveTab = 'save';
  // Chapitre pilote : saisie tolérante, texte à trous, étapes, migration, écrans
  const { Answer, Cloze, Chapters, CHAPTERS } = T;
  for (const [s, v, ok] of [['12,5', 12.5, 1], ['12.5', 12.5, 1], [' 12 ', 12, 1], ['12 %', 12, 1], ['12€', 12, 1], ['1 000', 1000, 1], ['1\u00a0000', 1000, 1], ['−3', -3, 1], ['abc', 12, 0], ['', 12, 0], ['12,5', 12, 0], ['1,2,3', 1, 0]]) check(`saisie « ${s} » vs ${v}`, Answer.matches(s, v) === !!ok);
  const ST = Chapters.steps('pct'); check('chapitre : 3 étapes (cours, s’entraîner, évaluation), statut nouveau', ST.length === 3 && ST.map(x => x.key).join() === 'cours,train,eval' && Chapters.status('pct') === 'new');
  Chapters.markManip('pct', 0); check('chapitre : statut en cours après une étape', Chapters.status('pct') === 'learning');
  check('migration : chapters absent → restauré', (T.Storage.migrate({ version: 3 }).chapters.pct.evals || []).length === 0);
  for (let i = 0; i < 40; i++) for (const sp of [...CHAPTERS.pct.eval]) { const q = Chapters.make(sp); check('question chapitre valide', new Set(q.choices).size === 4 && q.choices[q.answerIndex] !== undefined && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join()) && Number.isFinite(q.val) && q.ref); }
  check('explainSteps découpe en phrases', Chapters.explainSteps('A. B ! C ?').length === 3);
  for (const [name, args] of [['chapters', []], ['chapter', ['pct']], ['cours', ['pct']], ['manip', ['pct']], ['manipSlider', ['pct', 0]], ['manipMatch', ['pct', 1]]]) { UI.screens[name](...args); check('écran ' + name + ' sans NaN', !/NaN|undefined/.test(root.text) && root.text.length > 20, root.text.slice(0, 80)); }
  // Évaluation : notation, historique, validation, repasser
  const Ev = T.Evaluation, day = n => new Date(2026, 0, n, 12).getTime(), rec = Chapters.rec('pct');
  const run = (okAll, now, mode) => { const E = mode || Ev.start('pct'); for (let k = 0; k < E.qs.length; k++) { Ev.pick(okAll ? E.qs[k].answerIndex : (E.qs[k].answerIndex + 1) % 4); Ev.next(); } return Ev.finish(now); };
  rec.evals = []; rec.passDays = []; rec.lastPassT = 0;
  const bad = run(false, day(1)); check('éval ratée : 0/10, non validée', bad.ok === 0 && bad.total === 10 && !bad.passed && Chapters.status('pct') === 'learning');
  const g1 = run(true, day(2)); check('éval réussie : 10/10, 1 jour', g1.ok === 10 && g1.passed && rec.passDays.length === 1 && Chapters.status('pct') === 'learning');
  run(true, day(2) + 3600000); check('même jour : pas de 2e jour de validation', rec.passDays.length === 1);
  run(true, day(3)); check('2 jours différents : chapitre validé', rec.passDays.length === 2 && Chapters.status('pct', day(3)) === 'validated');
  check('28 jours plus tard : à rafraîchir', Chapters.status('pct', day(3) + 29 * 86400000) === 'refresh');
  const E1 = Ev.redo('pct', bad, 'errors'); check('repasser les erreurs : 10 questions, mêmes modèles', E1 && E1.qs.length === 10 && E1.kind === 'redo');
  check('repasser : nouvelles questions valides', E1.qs.every(q => new Set(q.choices).size === 4 && q.ref));
  const half = { items: bad.items.map((x, k) => ({ ...x, ok: k < 4 })) }; const E2 = Ev.redo('pct', half, 'errors'); check('repasser les erreurs : seulement les ratées', E2.qs.length === 6);
  run(true, day(4), E2); check('repasser les erreurs réussies ne valide pas', rec.passDays.length === 2 && rec.evals[rec.evals.length - 1].total === 6 && !rec.evals[rec.evals.length - 1].passed);
  for (let i = 0; i < 30; i++) run(false, day(5) + i);
  check('historique plafonné', rec.evals.length === T.CONFIG.EVAL_KEEP);
  check('historique trié (plus récent d\'abord)', Ev.history()[0].att.t >= Ev.history()[1].att.t);
  check('historique : sauvegarde relue à l\'identique', T.Storage.migrate(JSON.parse(JSON.stringify(T.getState()))).chapters.pct.evals.length === T.CONFIG.EVAL_KEEP);
  const snap = await T.Backup.parse(await T.Backup.export()); check('sauvegarde : seulement les dernières évaluations', snap.ok && snap.state.chapters.pct.evals.length === T.CONFIG.BACKUP_EVALS_KEEP && snap.state.chapters.pct.passDays.length === 2);
  Ev.start('pct'); for (const n of ['eval', 'evals']) { UI.go(n); check('écran ' + n + ' sans NaN', !/NaN|undefined/.test(root.text) && root.text.length > 20, root.text.slice(0, 80)); }
  Ev.pick(0); Ev.cur = null; UI.go('evalIntro', 'pct'); check('écran evalIntro', root.text.includes('Commencer'));
  UI.go('evalDetail', 'pct', rec.evals.length - 1, true); check('écran résultat : corrections et repasser', root.text.includes('Voir la correction') && root.text.includes('Repasser tout'));
  UI.go('evalReview', 'pct', rec.evals.length - 1, 0, true); check('écran correction : une question', root.text.includes('Correction 1 /') && root.text.includes('Suivante') && !/NaN|undefined/.test(root.text));
  UI.go('evals'); check('onglet Évaluations liste l\'historique', root.text.includes('Les pourcentages'));
  UI.go('home'); check('barre d\'onglets visible sur l\'accueil', UI._nav && !UI._nav.hidden && UI._nav.text.includes('Chapitres'));
  UI.go('chapters'); UI.go('settings'); UI.go('progress'); check('barre d\'onglets sur la progression', !UI._nav.hidden);
  // Relecture enseignant
  const Rv = T.Review, rit = Rv.items();
  check('relecture : contenus listés, ids uniques, groupes valides', rit.length > 80 && new Set(rit.map(x => x.id)).size === rit.length && rit.every(x => Rv.groups().some(g => g.id === x.group)));
  check('relecture : modèles tirables sans NaN', rit.filter(x => x.q).every(x => { const q = x.q(); return new Set(q.choices).size === 4 && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join()); }));
  T.getState().review = {};
  const t1 = rit.find(x => x.text), t2 = rit.find(x => x.q);
  Rv.set(t1, 'ok'); Rv.set(t2, 'flag', 'Énoncé ambigu', 'Quel pourcentage ?');
  const rs = Rv.stats(); check('relecture : compteurs', rs.ok === 1 && rs.flag === 1 && rs.todo === rit.length - 2);
  check('relecture : export en lot', /1 à changer/.test(Rv.exportText()) && Rv.exportText().includes('Énoncé ambigu') && Rv.exportText().includes(t2.id));
  const keep = t1.text; t1.text = keep + ' (modifié)'; check('relecture : texte modifié → à revoir', Rv.get(t1) === null); t1.text = keep;
  { const t3 = rit.find(x => x.text && x !== t1); Rv.set(t3, 'flag', 'Énoncé flou', 'x'); const k3 = t3.text; t3.text = k3 + ' (corrigé)';
    check('relecture : drapeau + texte modifié → 🔧 à re-valider', Rv.get(t3).s === 'fix' && Rv.stats().fix === 1); t3.text = k3; Rv.set(t3, 'ok'); }
  Rv.clearFlags(); check('relecture : drapeaux traités → 🔧, plus exportés', Rv.get(t2).s === 'fix' && Rv.exportText() === '' && Rv.stats().fix === 1 && Rv.nextTodo(t2.group) >= 0);
  check('relecture : reprise = premier élément à faire', Rv.resume() && Rv.resume().g === 'chap');
  check('relecture : migration saine', Object.keys(T.Storage.migrate({ review: { a: { s: 'zzz' }, b: { s: 'ok', c: 5 } } }).review).join() === 'b');
  check('relecture : conservée dans la sauvegarde', (await T.Backup.parse(await T.Backup.export())).state.review[t2.id].c === 'Énoncé ambigu');
  { const st = T.getState(); st.reviewOn = true; st.teacher = true; UI.go('teacher'); check('relecture : réglage mode + notes', root.text.includes('ACTIVÉ') && root.text.includes('Notes de relecture'));
    UI.go('chapters');
    UI.go('courseLesson', 'pct', 'l1', 0); check('relecture : cible = page de leçon', Rv.target.id === 'chap.cours.l1.p1' && Rv.target.text !== undefined);
    UI.go('home'); check('relecture : cible par défaut = écran', Rv.target.id === 'ecran.home');
    Rv.set(Rv.target, 'flag', 'Titre trop long', 'texte de l’écran'); check('relecture : note sur un écran quelconque, exportée', Rv.exportText().includes('ecran.home') && Rv.exportText().includes('Titre trop long'));
    UI.go('reviewNotes'); check('écran notes : copier tout', root.text.includes('Copier tout') && root.text.includes('ecran.home') && !/NaN|undefined/.test(root.text));
    Rv.remove('ecran.home'); check('relecture : suppression d’une note', !Rv.exportText().includes('ecran.home'));
    check('relecture : mode conservé par la migration', T.Storage.migrate({ reviewOn: true }).reviewOn === true && T.Storage.migrate({ reviewOn: 'x' }).reviewOn === false);
    st.reviewOn = false; st.teacher = false; }
  Rv.clearFlags(); check('relecture : traiter les drapeaux garde les ✅', Rv.stats().flag === 0 && Rv.stats().ok >= 1);
  // Personnage + accueil
  // Icônes, couleurs des thèmes, décor
  check('icônes : une par chapitre et par onglet, tracés valides', T.CHAPTER_ORDER.concat('home', 'chapters', 'cahier', 'evals', 'settings', 'train', 'lexique', 'progress', 'brevet', 'lock').every(id => /^M[\d MLHVACZQ.-]+$/.test(UI.ICONS[id] || '')));
  { const css = fs.readFileSync(path.join(ROOT, 'methods.css'), 'utf8'), app = () => fakeRoot.className;
    check('thèmes : une couleur chacun', T.CHAPTER_THEMES.every(t => new RegExp(`\\.th-${t.id} \\{ --th:#`).test(css) && new RegExp(`\\.th-${t.id} \\{ --thx:#`).test(css)));
    UI.go('chapter', 'stat'); const a = app(); UI.go('courseLesson', 'stat', 'st1', 0); const b = app(); UI.go('chapters', 'algebre'); const c = app(); UI.go('home');
    check('thèmes : écran du chapitre coloré, jamais la leçon ni l’accueil', a === 'th th-donnees' && b === '' && c === 'th th-algebre' && app() === '', [a, b, c, app()].join('|'));
    { const pos = {}; for (const m of (css + read('styles.css')).matchAll(/(?<=^|\})[ \t]*\.([\w-]+) \{([^}]*)\}/gm)) { const v = /(?:^|;|\s)position:\s*(\w+)/.exec(m[2]); if (v) (pos[m[1]] = pos[m[1]] || new Set()).add(v[1]); }
      const twice = Object.keys(pos).filter(k => pos[k].size > 1);
      check('feuilles de style : un nom de classe ne sert pas à deux choses (position contradictoire)', !twice.length, twice.join()); }
    check('feuilles de style : images et polices citées présentes et en cache', [...css.matchAll(/url\(([^)]+)\)/g)].every(m => fs.existsSync(path.join(ROOT, m[1])) && files.includes(m[1]))); }
  const Hr = T.Hero; T.getState().hero = { id: '', asked: false, floor: 0 }; T.getState().chapters.pct.passDays = [];
  check('personnage : aucun au départ, stade 1', !Hr.chosen() && Hr.stage() === 1 && Hr.stageName() === 'Apprenti');
  UI.go('hero'); check('écran personnage : 2 choix, sans NaN', root.text.includes('gardienne du lagon') && root.text.includes('navigateur aux étoiles') && root.text.includes('Biologiste marine') && root.text.includes('Choisis ton personnage') && root.text.includes('Plus tard') && root.text.includes('Voir son évolution') && !/NaN|undefined/.test(root.text));
  check('choisir un personnage inconnu refusé', !Hr.choose('z') && !Hr.chosen());
  check('choisir un personnage', Hr.choose('b') && T.getState().hero.id === 'b' && Hr.src().endsWith('perso-b-1.webp'));
  // Règle depuis la v26 : 0, 2, 5, 9 chapitres validés, dont 0, 0, 1, 4 maîtrisés, et 0, 2, 5, 10 problèmes, dont 0, 0, 0, 4 sans aide. Un stade acquis avec une ancienne règle est gardé, y compris par le code de reprise
  { const PB = Object.keys(T.Stories.INFO), val = (n, v, m = 0, pb = 0, st = 0) => { const s = T.Storage.migrate({ version: 26 }); s.version = v; T.CHAPTER_ORDER.slice(0, n).forEach((id, i) => { s.chapters[id].passDays = ['2026-01-01', '2026-01-02']; s.chapters[id].best = i < m ? 90 : 80; }); PB.slice(0, pb).forEach((k, i) => { s.stories[k] = i < st ? 2 : 1; s.storyDays[k] = '2026-01-05'; }); return T.Storage.migrate(s); };
    const old = { ...T.getState() }, set = s => Object.assign(T.getState(), s), at = s => { set(s); return Hr.stage(); }, R = T.Recovery, trip = s => R.parse(R.encode(s)).state;
    const V = a => val(a[0], 26, a[1], a[2], a[3]);
    check('évolution : les quatre conditions sont toutes nécessaires', [[0, 0, 0, 0], [2, 0, 1, 0], [1, 0, 2, 0], [2, 0, 2, 0], [5, 0, 5, 0], [5, 1, 4, 4], [4, 1, 5, 0], [5, 1, 5, 0], [9, 4, 10, 3], [9, 3, 10, 4], [9, 4, 9, 4], [8, 4, 10, 4], [9, 4, 10, 4], [18, 18, 18, 18]].map(a => at(V(a))).join() === '1,1,1,2,2,2,2,3,3,3,3,3,4,4');
    check('évolution : ce qui manque', [[0, 0, 0, 0], [1, 0, 1, 0], [2, 0, 1, 0], [5, 0, 5, 0], [7, 2, 7, 3], [9, 4, 10, 2], [9, 4, 10, 4]].map(a => { set(V(a)); return Hr.need().replace(/\u00a0/g, ' '); }).join('|') === '2 chapitres à valider et 2 problèmes à réussir|1 chapitre à valider et 1 problème à réussir|1 problème à réussir|1 chapitre à maîtriser|2 chapitres à valider et 3 problèmes à réussir|2 problèmes à réussir sans aide|', Hr.need());
    { set(val(1, 26)); const r = T.getState().chapters[T.CHAPTER_ORDER[0]]; r.best = 100; r.passDays = ['2026-01-01']; check('maîtrisé : seulement si le chapitre est validé', Hr.mastered() === 0); }
    check('évolution : stade acquis gardé (règles des builds 200, 193, puis plus ancienne)', [[0, 0], [1, 0], [3, 0], [4, 0], [4, 1], [9, 3], [9, 4]].map(([n, m]) => at(val(n, 25, m))).join() === '1,2,2,2,3,3,4' && [0, 1, 3, 4, 8, 9].map(n => at(val(n, 22))).join() === '1,2,2,3,3,4' && [0, 1, 2, 3, 5].map(n => at(val(n, 21))).join() === '1,2,3,4,4' && at(T.Storage.migrate(val(2, 21))) === 3 && at(val(4, 26, 1)) === 1);
    check('évolution : code de reprise', at(trip(val(1, 25))) === 2 && at(trip(val(4, 25, 1))) === 3 && at(trip(val(3, 21))) === 4 && at(trip(val(0, 26))) === 1 && at(trip(val(1, 26))) === 1 && [[2, 0, 2, 0], [5, 1, 5, 0], [9, 4, 10, 4]].every((a, i) => at(trip(V(a))) === i + 2));
    // Anciens codes : on écrit la fin comme avant le build 209 (f : valeur du stade), sans la partie « règle »
    { const b = R._put, code = (st, f) => { let n3 = 0; R._put = function (bits, v, n) { return b.call(this, bits, n === 3 && bits.length > 50 ? (n3++ ? 0 : f) : v, n); }; const c = R.encode(st); R._put = b; return at(R.parse(c).state); };
      check('évolution : les anciens codes gardent leur stade', code(val(3, 26), 0) === 4 && code(val(4, 26), 1) === 3 && code(val(1, 26), 3) === 3 && code(val(1, 26), 5) === 2 && code(val(4, 26, 1), 5) === 3 && code(val(4, 26), 5) === 2 && code(val(0, 26), 7) === 4); }
    { const s = T.Storage.migrate({ version: 22 }), id = T.CHAPTER_ORDER[0], n = CHAPTERS[id].eval.length, ev = (ok, total) => ({ t: 1, kind: 'full', ok, total, sec: 1, items: [{ p: 'x', ok: true }] }); delete s.chapters[id].best; s.chapters[id].evals = [ev(n - 1, n), ev(2, 2)]; s.version = 22;
      check('meilleure note : retrouvée dans l’historique, sans compter « repasser mes erreurs »', T.Storage.migrate(s).chapters[id].best === Math.floor(100 * (n - 1) / n)); }
    set(old); }
  { const ombres = () => root.find(n => n.className.split(' ').includes('locked')).length, st = T.getState(), two = ['pct', 'stat'], keep = [st.stories, st.storyDays];
    two.forEach(id => { st.chapters[id].passDays = []; }); st.stories = {}; st.storyDays = {};
    UI.go('heroStages', 'b'); check('évolution : les stades à venir sont des ombres, conditions affichées', ombres() === 3 && /Chapitres validés : 0.\/.2/.test(root.text) && /Problèmes réussis : 0.\/.2/.test(root.text));
    two.forEach(id => { st.chapters[id].passDays = ['2026-01-01', '2026-01-02']; }); st.stories = { eau: 1, mat: 1 }; st.storyDays = { eau: '', mat: '' };
    UI.go('heroStages', 'b'); check('évolution : un stade débloqué se dévoile', ombres() === 2 && Hr.stage() === 2 && Hr.src().endsWith('perso-b-2.webp') && /Validés : 2.\/.5 · à 90.% : \d.\/.1/.test(root.text), [ombres(), Hr.stage(), JSON.stringify(Hr.goals()), root.text.slice(0, 200)].join('|'));
    two.forEach(id => { st.chapters[id].passDays = []; }); [st.stories, st.storyDays] = keep; }
  check('migration personnage invalide', T.Storage.migrate({ hero: { id: 'zz', asked: 1 } }).hero.id === '' && T.Storage.migrate({ hero: { id: 'b' } }).hero.id === 'b');
  check('stades : 4 noms par personnage', T.CONFIG.HERO_IDS.every(id => T.CONFIG.HERO_STAGES[id].length === 4) && Hr.stageName(2, 'a') === 'Chercheuse' && Hr.stageName(2, 'b') === 'Navigateur');
  // Énoncés au décor du personnage : mêmes calculs, seulement dans les séries
  { const C = T.Chapters, NAME = { a: 'Poerava', b: 'Teva' }, num = s => +String(s).replace(/[\s\u00a0]/g, '').replace(',', '.').match(/^[\d.]+/)[0], n3 = q => [...q.prompt.replace(/(\d)[\s\u00a0](?=\d{3})/g, '$1').matchAll(/\d+(?:,\d+)?/g)].map(m => num(m[0])); let ko = null;
    const calc = { prop: (n, k) => 100 * k / n, up: (b, t) => b * (1 + t / 100), down: (b, t) => b * (1 - t / 100), back: (t, a) => a / (1 + t / 100), backdown: (t, a) => a / (1 - t / 100), evolup: (d, a) => 100 * (a - d) / d, evoldown: (d, a) => 100 * (d - a) / d, mult: (p, a, b) => p / a * b, add: (p, a, q, b, c) => p / a * c, unit: (a, p, b) => p / a * b };
    for (const who of ['a', 'b']) for (const sp of ['of', 'prop', 'up', 'down', 'back', 'backdown', 'evolup', 'evoldown'].map(coef => ({ coef })).concat(['mult', 'add', 'unit', 'table', 'scale'].map(prop => ({ prop })))) for (let i = 0; i < 60; i++) {
      const q = C.make(sp, who), k = sp.coef || sp.prop, v = num(q.choices[q.answerIndex]), want = k === 'of' ? n3(q)[0] * n3(q)[1] / 100 : k === 'table' || k === 'scale' ? v : calc[k](...n3(q)) * 1;
      const bad = !q.prompt.includes(NAME[who]) || q.prompt.includes(NAME[who === 'a' ? 'b' : 'a']) || new Set(q.choices).size !== 4 || /NaN|undefined|[#@]/.test(q.prompt + q.explain + q.choices.join()) || Math.abs(v - want) > 0.011 || JSON.stringify(q.ref).includes('who') || (who === 'a' && !Number.isInteger(num(q.choices[q.answerIndex])));
      if (bad) ko = ko || [who, k, q.prompt, q.choices[q.answerIndex], want]; }
    check('énoncés du personnage : bon prénom, résultat recalculé, 4 choix', !ko, JSON.stringify(ko));
    const hero = T.getState().hero, was = hero.id, has = q => /Poerava|Teva/.test(q.prompt), lid = CHAPTERS.pct.course.find(L => C.lessonSpecs(L).some(s => s.coef === 'up')).id, all = () => Array.from({ length: 40 }, () => C.series('pct', [lid])).flat();
    hero.id = 'a'; const A = all(), part = A.filter(has).length / A.length; check('énoncés du personnage : environ une question sur trois dans les séries', part > 0.15 && part < 0.5 && !A.some(q => q.prompt.includes('Teva')), part);
    let ev = 0; for (let i = 0; i < 15; i++) for (const id of ['pct', 'prop']) { T.Evaluation.start(id); ev += T.Evaluation.cur.qs.filter(has).length; } T.Evaluation.cur = null; check('énoncés du personnage : jamais en évaluation', ev === 0, ev);
    hero.id = ''; check('énoncés du personnage : aucun sans personnage choisi', !all().some(has)); hero.id = was; }
  check('anciens personnages remplacés', ['c', 'd'].map(id => T.Storage.migrate({ hero: { id, asked: true, floor: 3 }, version: 22 }).hero).map(x => x.id + x.floor).join() === 'a3,b3');
  for (const id of T.CONFIG.HERO_IDS) for (const n of [1, 2, 3, 4]) check(`image perso ${id}${n} existe et est dans le cache`, fs.existsSync(path.join(ROOT, Hr.src(id, n))) && files.includes(Hr.src(id, n)));
  UI.go('home'); check('accueil : bannière, astuce de Tiki, chapitre', root.text.includes('Apprenti') && /Navigateur : encore \d.chapitres? à valider/.test(root.text) && root.text.includes('Ensuite : ') && !/NaN|undefined/.test(root.text));
  UI.go('chapters'); check('liste des chapitres sans NaN', !/NaN|undefined/.test(root.text));
  // Cours en leçons / pages
  const CR = CHAPTERS.pct.course; let nPages = 0;
  check('cours : 12 leçons et la fiche mémo, ids uniques, aucune facultative', CR.length === 13 && new Set(CR.map(l => l.id)).size === 13 && !CR.some(l => l.optional));
  for (const L of CR) {
    check(`leçon ${L.id} : une démonstration (sauf l9, l4 et l13 : aucune propriété nouvelle)`, ['l9', 'l4', 'l13'].includes(L.id) || L.pages.some(p => p.k === 'proof'));
    check(`leçon ${L.id} : objectif, à retenir et vérification`, L.pages[0].k === 'goal' || L.id === 'l6');
    L.pages.forEach((pg, i) => {
      nPages++; check(`${L.id} p${i + 1} : type connu`, ['text', 'steps', 'lesson', 'try', 'quiz', 'cahier', 'cloze'].includes(pg.t));
      if (pg.t === 'quiz') for (const q of pg.qs) { if (q.p) check(`${L.id} quiz « ${q.p.slice(0, 30)} » : 4 choix distincts, bonne réponse valide`, q.c.length === 4 && new Set(q.c).size === 4 && q.a >= 0 && q.a < 4 && !!q.e); else T.Chapters.make(q); }
      if (pg.t === 'text' && pg.bar) check(`${L.id} p${i + 1} : schéma valide`, !!T.MethodKit.scaffoldBar(pg.bar, 'full'));
      if (pg.t === 'steps' && pg.bar) check(`${L.id} p${i + 1} : schéma des étapes`, !!T.MethodKit.scaffoldBar(pg.bar, 'full'));
      if (pg.t === 'try') check(`${L.id} p${i + 1} : exercice jumeau valide`, Number.isFinite(T.Chapters.make(pg.spec).val));
      if (pg.t === 'lesson') check(`${L.id} p${i + 1} : leçon du carnet existe`, !!T.MethodKit.sample(pg.k));
      UI.go('courseLesson', 'pct', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(root.text) && root.text.includes('Page'), root.text.slice(0, 80));
    });
  }
  { const st = T.getState(), C = T.Chapters, cl = C.cahiers('pct'), c3 = cl.find(x => x.lid === 'l3'); st.chapters.pct.cahier = {}; st.chapters.pct.pos = {}; st.chapters.pct.course = {};
    check('cahier : 12 bilans (toutes les leçons sauf l6), non écrits', cl.length === 12 && c3 && cl.every(x => !x.done) && CR.find(l => l.id === 'l3').pages.every(p => p.t !== 'cahier' || p.lines.every(x => (x.match(/\[\[/g) || []).length === (x.match(/\]\]/g) || []).length)));
    UI.go('courseLesson', 'pct', 'l3', c3.page); check('cahier : bilan complet + bouton C’est écrit, Suivant bloqué', root.text.includes('C’est écrit') && root.text.includes('tout ÷ nombre de parts') && !root.text.includes('…') && root.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    { const pc = CR.find(l => l.id === 'l3').pages[c3.page - 1]; check('cahier : texte à trous avant le bilan (réponses valides, exemple sous chaque partie)', pc.t === 'cloze' && pc.parts.every(x => x.ex && Object.keys(x.blanks).every(id => x.text.includes('{{' + id + '}}')) && Object.values(x.blanks).every(w => !(x.distract || []).includes(w)))); }
    root.find(n => n.tagName === 'button' && n.text.includes('C’est écrit'))[0].onclick();
    check('cahier : écrit → Suivant débloqué, mémorisé', C.cahiers('pct').find(x => x.lid === 'l3').done && !root.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    UI.go('cours', 'pct'); check('barre du bas : onglet Cahier', fakeRoot.text !== undefined && T.UI._nav && T.UI._nav.text.includes('Cahier')); UI.go('cahier', 'proportions'); check('cahier : étagère, bilans écrits', root.text.includes('1 / 12 écrits') && !/NaN|undefined/.test(root.text));
    check('cahier : migration', T.Storage.migrate({ chapters: { pct: { cahier: { l3: true, zzz: true } } } }).chapters.pct.cahier.l3 === true && !('zzz' in T.Storage.migrate({ chapters: { pct: { cahier: { zzz: true } } } }).chapters.pct.cahier));
    st.chapters.pct.cahier = {}; st.chapters.pct.pos = {}; st.chapters.pct.course = {}; UI._cahierRev = false; }
  { const K = T.MethodKit, ab = K.animBar({ m: 'pct', k: 'part', p: 25, b: 80, op: 'plus', anim: true }), db = K.animBar({ m: 'pct', k: 'part', p: 25, b: 80, op: 'minus', anim: true });
    check('animation : ajout d’une part (5 cases, la dernière arrive)', ab.n === 5 && ab.anim.in.join() === '4' && !ab.anim.out.length && ab.anim.brace[1].t === '+25 %' && ab.labels[4] === '+20');
    check('animation : retrait d’une part (4 cases, la dernière part)', db.n === 4 && db.anim.out.join() === '3' && !db.anim.in.length && db.anim.brace[0].t === '75 %' && db.anim.brace[1].t === '−25 %');
    const html = T.UI.methodBarHtml(ab); check('animation : classes dans le rendu', /anim-in/.test(html) && !/anim-out/.test(html));
    const ch = K.steps({ m: 'pct', k: 'chain', b: 300, p: 20 }); check('leçon chaîne : l’ajout puis le retrait sont animés', ch[0].bars[0].anim.in.length === 1 && ch[2].bars[0].anim.out.length === 1 && ch[0].bars[0].n === ch[1].bars[0].n + 1);
    const pages = CR.find(l => l.id === 'l4').pages.filter(x => x.k === 'discover' && x.bar && x.bar.anim); check('cours l4 : pages Augmenter et Réduire animées', pages.length === 2); }
  { const K = T.MethodKit, hs = K.helpSteps({ m: 'pct', k: 'part', p: 75, b: 24, op: 'plus' }), hw = K.helpSteps({ k: 'whole', p: 60, part: 18 });
    check('aide pas à pas : part + ajout = 4 étapes, la dernière animée, résultat juste', hs.length === 4 && hs[3].bars[0].anim.in.length === 3 && hs[3].say.includes('42') && hs[3].act.type === 'end' && hs.every(x => x.bars.length === 1 && !/NaN|undefined/.test(x.say)));
    check('aide pas à pas : retrouver le tout = 3 étapes, tout = 30', hw.length === 3 && hw[2].say.includes('30') && !/NaN|undefined/.test(hw.map(x => x.say).join()));
    check('aide pas à pas : schéma non géré → null', K.helpSteps({ k: 'chain', b: 100, p: 20 }) === null);
    UI.go('courseLesson', 'pct', 'l4', 4); check('cours : bouton « Pas à pas » sur l’exercice', root.find(n => n.tagName === 'button' && n.text.includes('Pas à pas')).length === 1);
    const pr = root.text; root.find(n => n.tagName === 'button' && n.text.includes('Pas à pas'))[0].onclick(); check('aide pas à pas : s’ouvre sur la leçon en étapes', root.text.includes('Suivant') && !/NaN|undefined|null/.test(root.text)); }
  for (const [kd, nb] of [['up', 2], ['down', 2], ['back', 2], ['chain', 3]]) for (let n = 0; n < 30; n++) { const q = T.Chapters.make({ coef: kd }), sb = T.UI.stepSubs(q); if (!sb || sb.length !== nb || sb.some(x => !Number.isFinite(x.v) || /NaN|undefined/.test(x.t + x.e)) || sb[nb - 1].v !== q.val || sb[0].unit !== '') { check('coefficient ' + kd + ' : sous-questions cohérentes (la dernière donne la réponse)', false); break; } if (n === 29) check('coefficient ' + kd + ' : sous-questions cohérentes (la dernière donne la réponse)', true); }
  check('références officielles présentes dans le dépôt', ['BO-cycle4-programme-maths-annexe2.pdf', 'eduscol-4e-attendus-maths.pdf', 'eduscol-3e-attendus-maths.pdf', 'BO-cycle3-programme-maths-2025.pdf', 'BO-cycle4-programme-maths-2020.pdf', 'eduscol-cycle4-reperes-annuels-2019.pdf'].every(f => fs.existsSync(path.join(ROOT, 'docs/references', f))) && fs.existsSync(path.join(ROOT, 'docs/REFERENCES_OFFICIELLES.md')));
  check('chaque démonstration indique son statut (admise / démontrée / vérification)', CR.every(L => L.pages.filter(p => p.k === 'proof').every(p => /admise|démontrée|vérification|propriété des fractions/i.test(p.html))));
  { const tabText = (g, k) => { T.getState().settings.grade = g; UI._coursePg = { pct: k }; UI.go('cours', 'pct'); return root.text; }, lv = id => CR.find(l => l.id === id).level;
    check('niveaux des leçons', ['l1', 'l2', 'l3', 'l9', 'l7'].every(i => lv(i) === '6e') && lv('l4') === '5e' && lv('l5') === '4e' && lv('l10') === '4e' && ['l11', 'l12', 'l8', 'l13'].every(i => lv(i) === '3e') && !lv('l6') && CR.every(l => l.id === 'l6' || T.CONFIG.GRADE_LABELS.includes(l.level)));
    const g1a = tabText(1, 0), g1b = tabText(1, 1);
    check('cours 6e : Mon niveau (6e + bilan) puis À venir', g1a.includes('Mon niveau') && g1a.includes('Les repères') && g1a.includes('Bilan') && !g1a.includes('Niveau 4e') && g1b.includes('Leçons de 4e') && g1b.includes('Augmenter et réduire') && !g1a.includes('Rappels (1)'));
    const g2 = [0, 1, 2].map(k => tabText(2, k)); check('cours 5e : Rappels | Mon niveau | À venir', g2[0].includes('Rappels') && g2[0].includes('Les repères') && g2[1].includes('Augmenter et réduire') && g2[1].includes('Bilan') && g2[2].includes('Leçons de 4e') && g2[2].includes('Leçons de 3e'));
    T.getState().settings.grade = 2; UI._coursePg = null; UI.go('cours', 'pct'); check('cours : ouvre « Mon niveau » par défaut', root.text.includes('Augmenter et réduire') && !root.text.includes('Les repères'));
    const g4 = [0, 1, 2].map(k => tabText(4, k)); check('cours 3e : tout le reste en Rappels', g4[0].includes('Leçons de 6e') && g4[0].includes('Leçons de 4e') && g4[1].includes('Retrouver un taux') && g4[1].includes('Bilan') && g4.length === 3);
    T.getState().settings.grade = 1; UI._coursePg = null; }
  { const st = T.getState(), keepC = st.chapters.pct.course; st.chapters.pct.course = {}; UI.go('courseLesson', 'pct', 'l6', 0); const none = root.text; st.chapters.pct.course = { l1: true, l4: true }; UI.go('courseLesson', 'pct', 'l6', 0); const some = root.text; UI.go('courseLesson', 'pct', 'l6', 2); const memo = root.text;
    check('bilan : seulement les leçons terminées', none.includes('Termine une leçon') && some.includes('25 pour 100') && some.includes('Calculer après une augmentation') && !some.includes('Retrouver le tout') && some.includes('La suite s’ajoute') && memo.includes('Sens : 25/100') === false && /Sens : 25 %/.test(memo) && memo.includes('Hausse / Baisse') && !memo.includes('Coefficient : hausse'));
    st.chapters.pct.course = keepC; }
  check('migrate : classe choisie (asked)', T.Storage.migrate(null).settings.asked === false && T.Storage.migrate({ settings: { asked: true } }).settings.asked === true);
  UI.go('gradePick'); check('écran du choix de classe', ['6e', '5e', '4e', '3e'].every(x => fakeRoot.text.includes(x)));
  fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === '5e')[0].onclick(); check('choix de classe enregistré', T.getState().settings.grade === 2 && T.getState().settings.asked === true);
  T.getState().settings.grade = 1;
  UI._coursePg = null;
  // Jeux : coloriage magique
  { const lumC = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const rat = (a, b) => { const [x, y] = [lumC(a), lumC(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    UI.go('manip', 'pct'); check('menu manipuler : coloriage magique', fakeRoot.text.includes('Coloriage magique'));
    UI.go('manipColor', 'pct', 2); check('coloriage magique : présentation + tableau à puzzle, plus de grille facile', fakeRoot.text.includes('Tableau à puzzle') && !fakeRoot.text.includes('facile'));
    // Tableau à puzzle + collection
    for (let n = 0; n < 60; n++) {
      const P = T.Games.puzzle(), pcs = P.pieces; let ok = pcs.length === 16 && new Set(pcs.map(x => x.prompt)).size === 16;
      for (const x of pcs) ok = ok && x.choices.length === 4 && new Set(x.choices).size === 4 && x.answerIndex >= 0 && x.choices[x.answerIndex] === T.CoefKit.f(x.val) && x.tip && !/NaN|undefined/.test(x.prompt + x.explain + x.tip + x.choices.join()) && x.poly.length >= 3 && x.choices.every(c => parseFloat(c.replace(',', '.')) > 0);
      const area = pcs.reduce((a, x) => a + Math.abs(x.poly.reduce((t, p, i) => { const q = x.poly[(i + 1) % x.poly.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, 0);
      if (!ok || Math.abs(area - 1) > 1e-6) { check('puzzle : pièces valides', false, 'aire ' + area); break; }
      if (n === 59) check('puzzle : 60 tableaux valides (16 pièces, 4 choix, astuce, couvrent le carré)', true);
    }
    UI.go('manipPuzzle', 'pct', 2); check('puzzle : écran sans NaN', !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Calcule'));
    { const P = UI._puzzle; let first = true;
      for (let i = 0; i < 16; i++) { const pa = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('pa'));
        if (i === 0) { pa()[(P.pieces[0].answerIndex + 1) % 4].onclick(); first = fakeRoot.text.includes('Essaie encore'); }
        pa()[P.pieces[i].answerIndex].onclick(); }
      check('puzzle : erreur signalée puis image débloquée', first && fakeRoot.text.includes('Image débloquée avec 1 erreur'));
      fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === 'Terminer')[0].onclick();
      check('puzzle : image ajoutée à la collection', Object.keys(T.getState().collection.got).length === 1 && fakeRoot.text.includes('Bien joué')); }
    UI.go('collection'); check('collection : galerie 1/3', fakeRoot.text.includes('1 / 3') && !/NaN|undefined/.test(fakeRoot.text));
    UI.go('home'); check('accueil : collection mise de côté', !fakeRoot.text.includes('collection') && !!fakeRoot.find(n => n.attrs['aria-label'] === 'Ma progression').length);
    check('collection : sauvegarde conservée', T.Storage.migrate(JSON.parse(JSON.stringify(T.getState()))).collection.got[Object.keys(T.getState().collection.got)[0]] > 0 && Object.keys(T.Storage.migrate({ collection: { got: { zzz: 5, lagon: 'x' } } }).collection.got).length === 0 && !!T.Storage.migrate({}).collection.got && !!T.Storage.migrate({ collection: 7 }).collection.got);
    { const ib = UI.unitEl('%', { value: '12' }); ib.onclick(); check('bouton % présent', ib.className.includes('unitbtn') && UI.unitEl('', {}) === null && UI.unitEl('€', {}).tagName === 'span'); }
    for (const v of [12, 24, 60]) { const cs = T.Games.calcsFor(v); check('astuces pour ' + v, cs.length > 3 && cs.every(c => c.tip && c.tier >= 0)); }
  }
  { const R = T.Recovery, st = JSON.parse(JSON.stringify(T.getState()));
    const L = R.CH.pct, ids = CR.map(l => l.id), cah = CR.filter(l => l.pages.some(p => p.t === 'cahier')).map(l => l.id);
    check('code court : listes figées couvrent le cours, le carnet et les manipulations', ids.every(i => L.course.includes(i)) && cah.every(i => L.cahier.includes(i)) && T.CHAPTERS.pct.lessons.every(k => L.lessons.includes(k)) && T.CHAPTERS.pct.manip.every((_, i) => L.manip.includes('m' + i)) && Object.keys(T.METHODS).every(k => R.METHOD_IDS.includes(k)) && T.Games.PICTURES.every(p => R.PICS.includes(p.id)) && L.course.length === 16 && L.cahier.length === 16 && L.lessons.length === 4 && L.manip.length === 8 && R.PICS.length === 8 && R.METHOD_IDS.length === 5);
    st.settings.grade = 3; st.settings.asked = true; st.hero.id = 'b'; st.hero.asked = true; st.days = { streak: 5, best: 12, last: '2026-12-22' }; st.collection.got = { lagon: 1, pirogue: 2 };
    const ch = st.chapters.pct; ch.course = { l1: true, l3: true, l8: true }; ch.cahier = { l1: true, l9: true }; ch.lessons = { whole: true }; ch.manip = { m0: true, m2: true }; ch.passDays = ['2026-12-20', '2026-12-21']; ch.best = 90; ch.evals = [{ t: 1, kind: 'full', ok: 7, total: 10, sec: 1, items: [{ p: 'x', g: 'y', c: 'z', e: '', ok: true, ref: null }] }, { t: 2, kind: 'full', ok: 9, total: 10, sec: 1, items: [{ p: 'x', g: 'y', c: 'z', e: '', ok: true, ref: null }] }];
    st.methods.pct.lesson = true; st.methods.pct.gold = true;
    const code = R.encode(st); check('code court : recopiable (≤ 30 caractères, groupes de 4)', /^([0-9A-Z]{4}-)+[0-9A-Z]{1,4}$/.test(code) && code.replace(/-/g, '').length <= 30, code);
    const back = R.parse(code).state, bc = back.chapters.pct;
    check('code court : aller-retour (classe, personnage, jours, collection)', back.settings.grade === 3 && back.settings.asked && back.hero.id === 'b' && back.hero.asked && back.days.streak === 5 && back.days.best === 12 && back.collection.got.lagon > 0 && back.collection.got.pirogue > 0 && !back.collection.got.tortue);
    check('code court : aller-retour (leçons, bilans, exercices, évaluation, méthodes)', bc.course.l1 && bc.course.l3 && bc.course.l8 && !bc.course.l2 && bc.cahier.l1 && bc.cahier.l9 && !bc.cahier.l2 && bc.lessons.whole && !bc.lessons.part && bc.manip.m0 && bc.manip.m2 && !bc.manip.m1 && bc.passDays.length === 2 && bc.evals.length === 1 && bc.evals[0].ok === 90 && bc.best === 90 && back.methods.pct.lesson && back.methods.pct.gold && !back.methods.pct.workshop, JSON.stringify([bc.course, bc.cahier, bc.lessons, bc.manip, bc.passDays, bc.evals.length, back.methods.pct]));
    check('code court : saisie tolérante (minuscules, espaces, O/0, I/1)', R.parse(code.toLowerCase().replace(/-/g, ' ').replace(/0/g, 'o').replace(/1/g, 'l')).ok && R.isShort(code) && !R.isShort('TM1.abc.zdef'));
    const flip = code.replace(/-/g, ''), c0 = flip[7], bad = flip.slice(0, 7) + (c0 === 'A' ? 'B' : 'A') + flip.slice(8);
    check('code court : un caractère faux est détecté', !R.parse(bad).ok && /incorrect/.test(R.parse(bad).error) && !R.parse('hello').ok && !R.parse('').ok);
    const fresh = T.Storage.migrate(null); check('code court : partie vierge', R.parse(R.encode(fresh)).ok && R.encode(fresh).length <= 35);
  }
  // Format actuel : anciens codes toujours lus, longueur, évolution sans changer de format
  { const R = T.Recovery, IDS = Object.keys(R.CH), yes = o => Object.keys(o).filter(k => o[k]), OLD = {'1': '2RYK-3020-J040-2100-0106-GG00', '2': '5HPX-3020-J040-2100-0106-GG00-G001-8000-81M0', '3': '7A8S-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-0', '4': '8P5S-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D0', '5': 'AX89-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-0', '6': 'CYM5-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D0', '7': 'F3WB-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T0', '8': 'HQTX-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M0', '9': 'KWJD-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G380', '10': 'N5VN-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-G', '11': 'PWEB-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6G', '12': 'S95D-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06G', '13': 'TV1F-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G', '14': 'X1HX-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G-G000-0G20-0000-0G38-0', '15': 'ZW7H-3020-J040-2100-0106-GG00-G001-8000-81M4-0004-4000-081M-4000-J000-20D1-0000-5000-020D-1000-4100-0020-D100-G800-40T2-00GG-0081-M400-H000-G388-0120-0106-GG00-20G0-0010-6GG0-040G-0001-06GG-0010-G000-106G-G000-0G20-0000-0G38-8000-2010-0000-081M-0'};
    const LAST = { pct: 'l6', frac: 'f18', prop: 'p20', rel: 'r18', lit: 'c23', eq: 'em', pyth: 'pym', thales: 'thm', puis: 'pum', trig: 'co13', fonc: 'fnm', stat: 'stm', proba: 'pbm', aire: 'avm', div: 'dvm', ang: 'anm', sym: 'sym0' }; let ko = null; for (const [v, c] of Object.entries(OLD)) { const r = R.parse(c); if (!r.ok || r.state.settings.grade !== 3 || r.state.hero.id !== 'a' || r.state.days.best !== 9 || !r.state.methods.pct.gold) { ko = [v, r.error]; continue; }
      for (const s of [r.state, R.parse(R.encode(r.state)).state]) for (const id of IDS) { const L = R.CH[id], k = L.course.filter(Boolean), on = (L.since || 1) <= +v, x = s.chapters[id]; if (yes(x.course).sort().join() !== (on ? [k[0], LAST[id]].sort().join() : '') || yes(x.cahier).join() !== (on ? k[1] : '') || !!x.manip.m1 !== on || x.passDays.length !== (on ? 1 : 0) || (x.evals[0] || { ok: 0 }).ok !== (on ? 80 : 0)) ko = [v, id, x.course]; } }
    check('code court : les 15 anciennes versions restent lisibles, et passent au nouveau format sans perte', !ko && Object.keys(OLD).length === 15, JSON.stringify(ko));
    check('code court : ordre des chapitres figé', IDS.slice(0, 18).join() === 'pct,frac,prop,rel,lit,eq,pyth,thales,puis,trig,fonc,stat,proba,aire,div,ang,sym,algo' && T.CHAPTER_ORDER.every(id => R.CH[id]) && IDS.length <= 63 && Object.values(R.CH).every(L => R.LISTS.every(k => L[k].length <= 63)));
    // Progressions tirées au hasard : aller-retour exact ; tout fait : code bien plus court qu'avant
    ko = null; const pick = (l, p) => Object.fromEntries(l.filter(k => k && Math.random() < p).map(k => [k, true]));
    const fill = (p, q) => { const s = T.Storage.migrate(null); for (const id of IDS) if (Math.random() < q) { const c = s.chapters[id], L = R.CH[id]; for (const k of R.LISTS) c[k] = pick(L[k], p); if (Math.random() < p) c.evals = [{ t: 1, kind: 'full', ok: 7, total: 10, sec: 1, items: [] }]; } return s; };
    for (let i = 0; i < 400; i++) { const s = fill([0.05, 0.5, 0.95, 1][i % 4], [0.2, 0.6, 1][i % 3]), c = R.encode(s), b = R.parse(c); const x = R.extract(s), y = R.decode(c).d, trim = v => (Array.isArray(v) ? v.join('').replace(/0+$/, '') : +(v || 0)); if (!b.ok || c.replace(/-/g, '').length < 16 || Object.keys(x).some(k => (Array.isArray(x[k]) ? trim(y[k] || []) : trim(y[k])) !== trim(x[k]))) ko = c; }
    const full = R.encode(fill(1, 1)).replace(/-/g, '').length; check('code court : aller-retour exact, tout fait en moins de 160 caractères', !ko && full < 160, ko + ' ' + full);
    // Une faute, une inversion ou un caractère oublié
    { const p = R.encode(fill(0.5, 0.4)).replace(/-/g, ''); let miss = 0, n = 0; for (let i = 0; i < p.length; i++) { for (const x of R.ALPHA) if (x !== p[i]) { n++; if (R.parse(p.slice(0, i) + x + p.slice(i + 1)).ok) miss++; } n++; if (R.parse(p.slice(0, i) + p.slice(i + 1)).ok) miss++; } check('code court : un caractère faux ou oublié est refusé', miss <= n / 1000, miss + '/' + n); }
    // Chapitre et leçons ajoutés plus tard : même format ; une app plus ancienne demande la mise à jour, sans rien perdre
    { const before = R.encode(fill(0.5, 1)), s = T.Storage.migrate(null); R.CH.neuf = { since: 16, course: Array.from({ length: 40 }, (_, i) => 'n' + i), cahier: [], lessons: [], manip: [] }; s.chapters.neuf = Object.assign(JSON.parse(JSON.stringify(s.chapters.div)), { course: { n0: true, n39: true } });
      const code = R.encode(s), d = R.decode(code), ok = d.ok && d.d['neuf.course'][0] === 1 && d.d['neuf.course'][39] === 1 && d.d['neuf.course'][1] === 0 && R.decode(before).ok; delete R.CH.neuf; const late = R.parse(code); check('code court : un chapitre ou des leçons de plus ne changent pas le format', ok && !late.ok && /mise à jour/.test(late.error) && R.parse(before).ok, late.error); }
  }
  { const C = T.Chapters, ls = C.seriesLessons('pct');
    check('série par leçons : 12 leçons avec exercices', ls.length === 12 && ls.every(L => C.lessonSpecs(L).length > 0), ls.map(L => L.id).join());
    check('niveau minimal des leçons', C.minGrade(CR.find(l => l.id === 'l3')) === 1 && C.minGrade(CR.find(l => l.id === 'l10')) === 3 && C.minGrade(CR.find(l => l.id === 'l8')) === 4);
    let okS = true; for (const lid of ['l3', 'l8', 'l12']) for (let n = 0; n < 20; n++) { const qs = C.series('pct', [lid]); okS = okS && qs.length >= 5 && qs.length <= 10 && new Set(qs.map(q => q.prompt)).size === qs.length && qs.every(q => q.choices.length === 4 && new Set(q.choices).size === 4 && !/NaN|undefined/.test(q.prompt + q.explain + q.choices.join())); }
    check('série par leçons : questions distinctes valides (5 à 10)', okS, JSON.stringify(['l3','l8','l12'].map(l=>{const q=C.series('pct',[l]);return [q.length,new Set(q.map(x=>x.prompt)).size]})));
    UI.go('serie', 'pct'); check('écran série : menu des leçons', fakeRoot.text.includes('Lancer la série') && fakeRoot.text.includes('Retrouver le tout') && !/NaN|undefined/.test(fakeRoot.text));
    UI.launch({ serie: { id: 'pct', lids: ['l4', 'l9'] } }); check('série lancée depuis les leçons choisies', T.Session.total === 10 && !!T.Session.cur && UI.lastSerie.lids.length === 2); }
  { const st = T.getState(), C = T.Chapters; st.chapters.pct.course = {}; st.chapters.pct.pos = {};
    UI.go('courseLesson', 'pct', 'l1', 0); UI.go('courseLesson', 'pct', 'l1', 1); UI.go('courseLesson', 'pct', 'l1', 2); UI.go('courseLesson', 'pct', 'l1', 1);
    check('cours : position mémorisée (en cours / plus avancée)', C.pos('pct', 'l1').at === 1 && C.pos('pct', 'l1').max === 2 && C.passed('pct', 'l1', 1) && !C.passed('pct', 'l1', 2));
    UI.go('courseLesson', 'pct', 'l1', 1); check('cours : page déjà validée (quiz) → Suivant débloqué', !fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled);
    const keepPos = st.chapters.pct.pos; st.chapters.pct.pos = {}; UI.go('courseLesson', 'pct', 'l1', 1); check('cours : page non validée (quiz) → Suivant bloqué', fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0].disabled); st.chapters.pct.pos = keepPos;
    UI.go('cours', 'pct'); check('cours : reprise proposée', fakeRoot.text.includes('Reprendre page 2'));
    check('cours : position migrée et bornée', JSON.stringify(T.Storage.migrate({ chapters: { pct: { pos: { l1: { at: 99, max: 3 }, zzz: { at: 1, max: 1 } } } } }).chapters.pct.pos) === JSON.stringify({ l1: { at: 3, max: 3 } }));
    C.markCourse('pct', 'l1'); check('cours : leçon finie → tout navigable, reprise au début', C.passed('pct', 'l1', 5) && C.pos('pct', 'l1').at === 0);
    st.chapters.pct.course = {}; st.chapters.pct.pos = {}; }
  UI.go('courseLesson', 'pct', 'l3', 5); check('cours : exemple seul découpé en étapes (questions)', fakeRoot.text.includes('Étape 1') && !/NaN|undefined/.test(fakeRoot.text));
  UI.go('courseLesson', 'pct', 'l2', 3); check('cours : fractions composées sans barre oblique', !fakeRoot.text.includes('⟦'));
  // Le voyageur s'est trompé
  { let ok = true, why = '';
    for (let n = 0; n < 400 && ok; n++) { const q = T.Games.voyageur(); if (q.choices.length !== 4 || (q.subs || []).some(x => x.choices.length !== 4) || new Set(q.choices).size !== 4 || q.answerIndex < 0 || q.steps.length !== 3 || q.wrong < 0 || q.wrong > 2 || !q.hint || !q.tip || !q.why || /NaN|undefined/.test(JSON.stringify(q))) { ok = false; why = JSON.stringify(q); } }
    check('voyageur : 400 scénarios valides (4 choix distincts, étape fausse, indice, explication)', ok, why);
    check('voyageur : tous les types de scénarios', T.Games.VOYAGEUR_KINDS.every(k => T.Games.voyageur(Math.random, k).kind === k)); }
  UI.go('manip', 'pct'); check('menu manipuler : voyageur', fakeRoot.text.includes('voyageur'));
  UI.go('manipVoyageur', 'pct', 3); check('voyageur : écran sans NaN', !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Touche l’étape'));
  { const R = UI._voy; let first = true;
    for (let i = 0; i < R.length; i++) {
      const steps = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('vstep'));
      if (i === 0) { steps()[(R[0].wrong + 1) % 3].onclick(); first = fakeRoot.text.includes('Cette étape') || fakeRoot.text.includes('Pas l’étape'); }
      steps()[R[i].wrong].onclick();
      fakeRoot.find(n => n.tagName === 'button' && n.className.includes('pa'))[R[i].answerIndex].onclick();
      fakeRoot.find(n => n.tagName === 'button' && (n.text.includes('suivant') || n.text.trim() === 'Terminer'))[0].onclick(); }
    check('voyageur : erreur signalée puis manipulation validée', first && T.Chapters.rec('pct').manip.m3 === true);
    check('voyageur : activité facultative', CHAPTERS.pct.manip.some(m => m.type === 'voyageur' && m.optional)); }
  for (let n = 0; n < 40; n++) { const subs = UI.stepSubs(T.Chapters.make({ mk: 'chain' })); if (!subs || subs.length !== 2 || subs.some(x => !Number.isFinite(x.v) || /NaN|undefined/.test(x.t + x.e))) { check('exemple guidé « augmenter puis diminuer » : étapes valides', false, JSON.stringify(subs)); break; } if (n === 39) check('exemple guidé « augmenter puis diminuer » : 2 étapes valides', true); }
  for (let n = 0; n < 40; n++) { const q = T.CoefKit.question('prop'); if (!q.explain.includes('💡')) { check('correction : astuce de calcul mental (proportion)', false, q.explain); break; } if (n === 39) check('correction : astuce de calcul mental (proportion)', true); }
  for (const k of T.CoefKit.KINDS) for (let n = 0; n < 60; n++) { const q = T.CoefKit.question(k); check('coefficient ' + k + ' valide', new Set(q.choices).size === 4 && q.answerIndex >= 0 && !/NaN|undefined/.test(q.prompt + q.explain) && Number.isFinite(q.val)); }
  const rc = T.getState().chapters.pct; rc.course = {}; T.Chapters.markCourse('pct', 'l1'); check('leçon marquée, étape en cours', rc.course.l1 && !T.Chapters.steps('pct')[0].done);
  for (const L of CR) if (!L.optional) T.Chapters.markCourse('pct', L.id); check('étape Cours terminée sans la leçon facultative', T.Chapters.steps('pct')[0].done);
  check('migration : leçons inconnues ignorées', Object.keys(T.Storage.migrate({ chapters: { pct: { course: { l1: true, zz: true } } } }).chapters.pct.course).join() === 'l1,l2,l3,l9,l7,l4,l5,l10,l11,l12,l8,l13,l6');
  // --- Chapitre Fractions : cours (lot 1, 6e) ---
  { const FR = CHAPTERS.frac.course, st = T.getState();
    check('fractions : 6e f1, f1b, f2 à f6, 5e f7 à f9, 4e f10 à f15, 3e f16 à f18, puis la fiche mémo', FR.map(l => l.id).join() === 'f1,f1b,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13,f14,f15,f16,f17,f18,fm' && FR.every(l => l.level === (l.id === 'fm' ? undefined : /f1[678]/.test(l.id) ? '3e' : /f1[0-5]/.test(l.id) ? '4e' : /f[789]/.test(l.id) ? '5e' : '6e')));
    check('fiche mémo : une ligne par leçon, dans l’ordre du cours', FR[FR.length - 1].pages.flatMap(p => p.parts.map(x => x.lid)).join() === FR.slice(0, -1).map(l => l.id).join());
    { const num = t => { const neg = t.startsWith('−'), x = neg ? t.slice(1) : t, f = /^(\d+)\/(\d+)$/.exec(x), v = f ? f[1] / f[2] : /^\d+(,\d+)?$/.test(x) ? +x.replace(',', '.') : NaN; return neg ? -v : v; };
      const dup = Object.values(T.CHAPTERS).flatMap(c => c.course).flatMap(L => L.pages.filter(p => p.t === 'quiz').flatMap(p => p.qs)).filter(q => { const v = q.c.map(num).filter(x => !Number.isNaN(x)); return !Array.isArray(q.a) && new Set(v).size !== v.length && !/irréductible/.test(q.p); });   // sauf « forme irréductible » : les pièges sont égaux mais encore simplifiables
      check('quiz des cours : jamais deux choix de même valeur', !dup.length, dup.map(q => q.p)); }
    for (const L of FR.filter(l => l.level)) {
      check(`leçon ${L.id} : objectif, démonstration avec statut, piège, texte à trous, bilan, vérification`, L.pages[0].k === 'goal' && (L.id === 'f18' || L.pages.some(p => p.k === 'proof' && /<em>[^<]*(admise|démontrée|vérifiée)/.test(p.html))) && ['cloze', 'cahier'].every(t => L.pages.some(p => p.t === t)) && L.pages.some(p => p.k === 'trap') && L.pages[L.pages.length - 1].title === 'Je vérifie');
      L.pages.forEach((pg, i) => {
        if (pg.t === 'quiz') check(`${L.id} p${i + 1} : quiz à 4 choix distincts`, pg.qs.every(q => q.c.length === 4 && new Set(q.c).size === 4 && (Array.isArray(q.a) || q.a === 0) && q.e));
        if (pg.t === 'cloze') check(`${L.id} p${i + 1} : texte à trous (trous définis, mots pièges différents, exemple)`, pg.parts.every(x => x.ex && Object.keys(x.blanks).every(k => x.text.includes(`{{${k}}}`)) && x.distract.every(d => !Object.values(x.blanks).includes(d))));
        if (pg.t === 'cahier') check(`${L.id} p${i + 1} : crochets du bilan appariés`, pg.lines.every(x => (x.match(/\[\[/g) || []).length === (x.match(/\]\]/g) || []).length));
        if (pg.bar) check(`${L.id} p${i + 1} : schéma`, [].concat(pg.bar).every(b => { const h = UI.methodBarHtml(T.MethodKit.scaffoldBar(b, 'full')); return h.length > 40 && !/NaN|undefined/.test(h); }));
        st.chapters.frac.pos = {}; UI.go('courseLesson', 'frac', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page'), fakeRoot.text.slice(0, 80));
      });
    }
    { const tipOf = () => fakeRoot.find(n => n.className.includes('traintip')), go = (ch, L, i) => { st.chapters[ch].pos = {}; UI.go('courseLesson', ch, L.id, i); };
      // Test « Je connais déjà », série par leçon et « Revoir la leçon »
      for (const ch of Object.keys(CHAPTERS)) {
        const C = CHAPTERS[ch].course.filter(L => T.Chapters.lessonSpecs(L).length), short = C.filter(L => { let k = 0; for (let t = 0; t < 15; t++) { const S = T.Chapters.series(ch, [L.id]); if (S.length !== 10) k++; } return k; });
        check(`série d’une seule leçon (${ch}) : toujours 10 questions`, !short.length, short.map(L => L.id));
        const nokey = C.filter(L => T.Chapters.series(ch, [L.id]).some(q => !q.key));
        check(`série (${ch}) : chaque question a une clé (sinon l’écran plante)`, !nokey.length, nokey.map(L => L.id));
        const bad = CHAPTERS[ch].course.filter(L => L.level).filter(L => { const Q = T.Chapters.placement(ch, L.id); return Q.length !== 3 || Q.some(q => !q.choices || q.answerIndex < 0 || new Set(q.choices).size !== q.choices.length || q.input); });
        check(`« Je connais déjà » (${ch}) : 3 questions à choix pour chaque leçon`, !bad.length, bad.map(L => L.id));
        const specs = [...(CHAPTERS[ch].eval || []), ...Object.values(CHAPTERS[ch].evalByGrade || {}).flat()].filter(s => !s.gen && !s.g);
        const lost = specs.filter(sp => { const q = T.Chapters.make(sp), f = T.Chapters.lessonOf(q.ref); return !f || f.id !== ch; });
        check(`« Revoir la leçon » (${ch}) : chaque modèle d’évaluation mène à une leçon`, !lost.length, JSON.stringify(lost));
      }
      check('« Revoir la leçon » : série mélangée, les questions d’un chapitre gardent leur leçon', T.Chapters.lessonOf(T.FracKit.question('mult').ref).L.id === 'f12' && T.Chapters.lessonOf(undefined) === null);
      { const keep = T.UI.lessonBack; let home = 0; T.UI.lessonBack = () => home++; UI.go('courseLesson', 'frac', 'f12', 0); check('leçon ouverte en révision : bouton Retour, pas de « Je connais déjà »', !!fakeRoot.find(n => n.textContent === '↩ Retour').length && !fakeRoot.find(n => n.textContent === 'Je connais déjà').length); UI.go('home'); check('quitter la leçon oublie le retour', T.UI.lessonBack === null); T.UI.lessonBack = keep; }
      for (const ch of Object.keys(CHAPTERS)) { const bad = CHAPTERS[ch].course.filter(L => { const at = L.pages.map((p, i) => { go(ch, L, i); return tipOf().length ? i : -1; }).filter(i => i >= 0), last = L.pages.map(p => p.t).lastIndexOf('try'); return at.join() !== (last < 0 ? '' : String(last)) || (last >= 0 && !T.Chapters.lessonSpecs(L).length); });
        check(`rappel « S’entraîner » (${ch}) : seulement sur le dernier « À toi », et la leçon a une série`, !bad.length, bad.map(L => L.id)); st.chapters[ch].pos = {}; } }
    st.chapters.frac.pos = {}; UI.go('courseLesson', 'frac', 'f5', FR.find(l => l.id === 'f5').pages.findIndex(p => p.t === 'try'));
    const next = () => fakeRoot.find(n => n.tagName === 'button' && n.text.includes('Suivant'))[0];
    const blocked = next().disabled; fakeRoot.find(n => n.tagName === 'button' && n.className === 'choice')[0].onclick();
    check('fractions : comparaison en 4 choix, Suivant débloqué après réponse', blocked && !next().disabled);
    check('fractions : série par leçons (10 questions distinctes)', T.Chapters.seriesLessons('frac').every(L => T.Chapters.series('frac', [L.id]).length === 10) && T.Chapters.seriesLessons('frac').length === 19 && T.Chapters.series('frac', ['f18']).every(q => q.prompt.startsWith('Type brevet.')));
    check('fractions : série enregistrée sous la compétence (étape « S’entraîner »)', (() => { st.sessions = []; UI.launch({ serie: { id: 'frac', lids: ['f1'] } }); for (let k = 0; k < 10; k++) { T.Session.answer(0); T.Session.next(); } return st.sessions.length === 1 && st.sessions[0].cat === 'fraction' && T.Chapters.steps('frac')[1].done; })());
    check('fractions : cours, entraînement et évaluation', T.Chapters.steps('frac').map(x => x.key).join() === 'cours,train,eval');
    { const TH = T.CHAPTER_THEMES, C = T.CHAPTERS, st = T.getState(), last = st.lastChapter, see = id => { UI.go('chapters', id); return fakeRoot.text; };
      check('thèmes : chaque chapitre dans un seul onglet', TH.flatMap(t => t.ids).sort().join() === [...T.CHAPTER_ORDER].sort().join());
      check('chapitres : chaque onglet montre ses chapitres, et eux seuls', TH.every(t => { const x = see(t.id); return T.CHAPTER_ORDER.every(id => x.includes(C[id].tagline) === t.ids.includes(id)) && !/NaN|undefined/.test(x); }));
      check('chapitres : ouverture sur le thème du dernier chapitre utilisé', T.CHAPTER_ORDER.every(id => { st.lastChapter = id; return see().includes(C[id].tagline); })); st.lastChapter = last; }
    UI.go('chapter', 'frac'); check('parcours fractions : évaluation proposée', fakeRoot.text.includes('Évaluation') && !fakeRoot.text.includes('arrivent') && st.lastChapter === 'frac');
    UI.go('home'); check('accueil : dernier chapitre ouvert', !!fakeRoot.find(n => /^Mon chapitre : Les fractions/.test(n.attrs['aria-label'] || '')).length);
    { const g = T.getState().settings.grade; T.getState().settings.grade = 1; UI._coursePg = null; UI.go('cours', 'frac'); T.getState().settings.grade = g; UI._coursePg = null; } check('cours fractions : étapes de 6e sans NaN', fakeRoot.text.includes('Découvrir les fractions') && !/NaN|undefined/.test(fakeRoot.text));
    UI.go('manip', 'frac'); check('entraînement fractions : série, pas de jeux', fakeRoot.text.includes('Série d’exercices') && !fakeRoot.text.includes('Coloriage'));
    UI.go('serie', 'frac'); const rows = () => fakeRoot.find(n => n.tagName === 'button' && n.className.includes('serow')).length, tab = x => fakeRoot.find(n => n.tagName === 'button' && n.className.startsWith('choice') && n.text.startsWith(x) && !n.className.includes('serow'))[0];
    const seen = ['6e', '5e', '4e', '3e'].map(x => { tab(x).onclick(); return rows(); }); check('série fractions : un onglet par classe (7, 3, 6 et 3 leçons)', seen.join() === '7,3,6,3', seen);
    UI.go('cahier', 'nombres'); check('cahier : fractions, 19 bilans, onglets des thèmes', fakeRoot.text.includes('0 / 19 écrits') && fakeRoot.text.includes('Géométrie'));
    check('cahier : un onglet par thème, chaque chapitre a sa couverture', T.CHAPTER_THEMES.every(t => { UI.go('cahier', t.id); return fakeRoot.find(n => (n.className || '').startsWith('cbook')).length === t.ids.length; }));
    check('cahier : couleurs différentes dans un thème', T.CHAPTER_THEMES.every(t => new Set(t.ids.map(x => T.CONFIG.CAHIER_COLORS[T.CHAPTER_ORDER.indexOf(x) % T.CONFIG.CAHIER_COLORS.length])).size === t.ids.length));
    { let ko = []; const P = T.Chapters; for (const id of T.CHAPTER_ORDER) for (const x of P.cahiers(id)) { const L = T.CHAPTERS[id].course.find(l => l.id === x.lid).pages[x.page].lines; if (!x.level || !x.title.startsWith('Bilan : ') || !/^<strong>Titre\s:/.test(L[0])) ko.push(x.lid); const at = JSON.stringify(T.getState().chapters[id].pos); UI.go('cahierPage', id, x.lid); if (/\[\[|undefined|NaN|Titre\s*:/.test(fakeRoot.text) || JSON.stringify(T.getState().chapters[id].pos) !== at) ko.push(x.lid + ' page'); UI.go('cahierBook', id, x.lid); if (!fakeRoot.text.includes('Sommaire · ' + x.level)) ko.push(x.lid + ' sommaire'); } check('cahier : chaque bilan a sa page et sa place au sommaire, sans changer la position dans la leçon', !ko.length, ko); }
    check('migration : dernier chapitre', T.Storage.migrate({ lastChapter: 'zz' }).lastChapter === 'pct' && T.Storage.migrate({ lastChapter: 'frac' }).lastChapter === 'frac' && T.Storage.migrate({ version: 11 }).chapters.frac.evals.length === 0);
    { T.Review._cache = null; const it = T.Review.inGroup('frac'); check('relecture : pages du cours fractions', it.some(x => x.id === 'chap.cours.f1.p1') && it.every(x => x.title.startsWith('Fractions · ')) && T.Review.inGroup('chap').some(x => x.id === 'chap.cours.l1.p1')); }
    { const lvl = { quotient: 1, ev1: 1, ev2: 1, ev3: 1, compare: 1, addsub: 1, read: 1, place: 1, equal: 1, simplify: 1, irred: 4, ev4: 2, ev5: 2, half: 2, rest: 2, total: 2, ev6: 3, ev7: 3, ev8: 3, ev9: 3, ev10: 4 }, keep = st.settings.grade; let ok = true, detail = '';
      for (let g = 1; g <= 4; g++) { st.settings.grade = g; for (let t = 0; t < 60; t++) { const specs = T.Chapters.evalSpecs('frac'), e = T.Evaluation.start('frac'), sigs = new Set(e.qs.map(q => q.prompt)); if (specs.length !== 10 || e.qs.length !== 10 || specs.some(s => !(lvl[s.frac] <= g)) || sigs.size !== 10) { ok = false; detail = g + ' ' + sigs.size; } } }
      check('évaluation fractions : 10 questions distinctes, jamais au-dessus de la classe de l’élève', ok, detail);
      st.settings.grade = 1; const before = st.chapters.frac.evals.length; T.Evaluation.start('frac'); for (let i = 0; i < 10; i++) { T.Evaluation.pick(T.Evaluation.question().answerIndex); T.Evaluation.next(); } const att = T.Evaluation.finish(); check('évaluation fractions : réussie en 6e, elle compte pour la validation', att.passed && st.chapters.frac.evals.length === before + 1 && st.chapters.frac.passDays.length === 1);
      st.chapters.frac.evals = []; st.chapters.frac.passDays = []; st.chapters.frac.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
    { const byText = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], man = CHAPTERS.frac.manip, F = T.FracGames;
      UI.go('manip', 'frac'); check('menu fractions : 4 jeux', man.length === 4 && man.every(m => fakeRoot.text.includes(m.title)));
      for (const [i, s] of ['manipSight', 'manipCutter', 'manipBlade', 'manipMirror'].entries()) { UI.go(s, 'frac', i); check(`jeu ${man[i].type} : écran sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes(man[i].title), fakeRoot.text.slice(0, 80)); }
      // miroir : 10 bonnes réponses d'affilée valident le jeu
      st.chapters.frac.manip = {}; const keepM = F.mirror; F.mirror = () => ({ n: -3, d: 5, answer: 'inv', from: '−3/5', to: '−5/3' }); UI.go('manipMirror', 'frac', 3); byText('Commencer').onclick(); byText('Opposé (±)').onclick(); const reset = fakeRoot.text.includes('repart à 0'); for (let i = 0; i < 10; i++) byText('Inverse (↕)').onclick(); F.mirror = keepM;
      check('miroir : une erreur remet la série à zéro, 10 d’affilée la valident', reset && st.chapters.frac.manip.m3 === true);
      // sabre : on découpe, on élimine deux à deux, puis on déclare
      const keepB = F.blade; F.blade = () => ({ kind: 'frac', top: [18], bottom: [24] }); UI.go('manipBlade', 'frac', 2);
      const bub = (v, where) => fakeRoot.find(n => n.tagName === 'button' && String(n.attrs['aria-label'] || '').startsWith(`${v} ${where}`))[0];
      const play = () => { bub(18, 'au numérateur').onclick(); bub(24, 'au dénominateur').onclick(); bub(2, 'au numérateur').onclick(); bub(2, 'au dénominateur').onclick(); bub(3, 'au numérateur').onclick(); bub(3, 'au dénominateur').onclick(); byText('C’est irréductible').onclick(); };
      byText('C’est irréductible').onclick(); const early = fakeRoot.text.includes('il reste un facteur commun');
      play(); const first = fakeRoot.text.includes('✅ Fraction irréductible : 3/4') || fakeRoot.find(n => /msg ok/.test(n.className)).length === 1;
      for (let i = 1; i < 5; i++) { byText('Suivante').onclick(); play(); } byText('Terminer').onclick(); F.blade = keepB;
      check('sabre : 18/24 devient 3/4, 5 d’affilée valident le jeu', early && first && st.chapters.frac.manip.m2 === true);
      // viseur : 5 fractions placées
      const keepS = F.sight; F.sight = () => ({ n: 7, d: 4 }); UI.go('manipSight', 'frac', 0);
      for (let r = 0; r < 5; r++) { byText('4').onclick(); byText('+1').onclick(); for (let k = 0; k < 3; k++) byText('▶').onclick(); byText('Placer ici').onclick(); byText(r < 4 ? 'Fraction suivante' : 'Terminer').onclick(); } F.sight = keepS;
      check('viseur : 5 fractions placées valident le jeu', st.chapters.frac.manip.m0 === true);
      // découpeur : découpage commun, rassembler, écrire le résultat
      const keepC = F.cutter; F.cutter = () => ({ a: 1, b: 2, c: 1, d: 4, op: '+', M: 4, x: 2, y: 1, n: 3 }); UI.go('manipCutter', 'frac', 1);
      let done = 0; for (let r = 0; r < 4; r++) { const locked = byText('Rassembler').disabled; byText('×2').onclick(); byText('Rassembler').onclick(); const boxes = fakeRoot.find(n => n.tagName === 'input'); boxes[0].value = '3'; boxes[1].value = '4'; byText('Valider').onclick(); if (locked) done++; byText(r < 3 ? 'Calcul suivant' : 'Terminer').onclick(); } F.cutter = keepC;
      check('découpeur : 4 calculs valident le jeu', done === 4 && st.chapters.frac.manip.m1 === true);
      st.chapters.frac.manip = {}; }
    { const R = T.Recovery, old = R.parse('2BBH-BG50-R050-4200-0008-0400');   // code créé avec le build 63 (version 1)
      check('code court : un ancien code (build 63) reste lisible', old.ok && old.state.settings.grade === 3 && old.state.hero.id === 'a' && old.state.days.best === 12 && old.state.chapters.pct.course.l8 && old.state.chapters.pct.cahier.l1 && old.state.chapters.pct.passDays.length === 2 && old.state.methods.pct.lesson && !Object.values(old.state.chapters.frac.course).some(Boolean), JSON.stringify(old.error));
      const base = T.Storage.migrate(null); base.chapters.pct.course = { l1: true }; const v1 = R.encode(base);
      base.chapters.frac.course = { f1: true, f6: true }; base.chapters.frac.cahier = { f2: true }; base.methods.pct.lesson = true; const v2 = R.encode(base), back = R.parse(v2);
      check('code court : fractions gardées (version 2, ≤ 36 caractères)', back.ok && back.state.chapters.frac.course.f1 && back.state.chapters.frac.course.f6 && !back.state.chapters.frac.course.f2 && back.state.chapters.frac.cahier.f2 && back.state.chapters.pct.course.l1 && back.state.methods.pct.lesson && v2.replace(/-/g, '').length <= 36 && R.isShort(v2), v2);
      check('code court : sans fractions, il reste aussi court qu’avant', v1.replace(/-/g, '').length <= 24, v1);
      check('code court : la liste des fractions couvre le cours', CHAPTERS.frac.course.every(l => R.CH.frac.course.includes(l.id) && R.CH.frac.cahier.includes(l.id))); }
    { const h = UI.fracs('<svg aria-label="où est-il"><text>est-il</text></svg>Reste-t-il 3/4 ? <b title="a-t-on">peut-on</b> peut-être'); check('« est-il » jamais coupé, dessins et balises intacts', h.startsWith('<svg aria-label="où est-il"><text>est-il</text></svg><span class="nb">Reste-t-il</span>') && h.includes('<b title="a-t-on"><span class="nb">peut-on</span></b> peut-être') && UI.fracs('Peut-être 5 − 3') === 'Peut-être 5 − 3'); }
    { const h = UI.fracs('<strong>5 < 23/4 < 6</strong>.<br>Fin'); check('fractions composées même après un « < » (balises intactes)', h.includes('frac') && !h.includes('23/4 <') && h.startsWith('<strong>5 < ') && h.endsWith('</strong>.<br>Fin'), h); }
    { const box = n => fakeRoot.find(x => x.tagName === 'input' && x.attrs && x.attrs['aria-label'] === n)[0];
      const get = n => box(n) || fakeRoot.find(x => x.tagName === 'input').find(x => String(x['aria-label'] || '') === n);
      const series = T.Chapters.series('frac', ['f2', 'f6']);
      check('série du chapitre : les réponses en fraction s’écrivent', series.some(q => q.input) && series.every(q => !!q.input === !!q.answer));
      const q = series.find(x => x.input); T.Session.start({ questions: [q], cats: ['fraction'] }); T.Session.answerTyped('9/99', false); T.Session.next();
      const e = T.Session.summary().errors[0]; check('série : l’erreur garde ce que l’élève a écrit', e.typed === '9/99' && e.input === true);
      T.Session.retryErrors(); check('refaire les erreurs : la question revient sans l’ancienne réponse', T.Session.current().input === true && T.Session.current().typed === undefined && T.Session.current().chosen === undefined);
      T.ExerciseGenerators.cats = null; const mixed = Array.from({ length: 30 }, () => T.ExerciseGenerators.forCat('fraction'));
      check('série hors chapitre : toujours 4 choix', mixed.every(x => !x.input)); }
    { const PK = T.PropKit, C = T.Chapters, FM = CHAPTERS.prop.course[CHAPTERS.prop.course.length - 1], PR = CHAPTERS.prop.course.filter(l => l.level), st = T.getState(), UI = T.UI, num = s => parseFloat(String(s).replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
      for (const kind of ['identify', 'mult', 'add', 'unit', 'table', 'scale']) {   // 6e (la 5e est vérifiée plus bas)
        let bad = null;
        for (let i = 0; i < 1500 && !bad; i++) {
          const q = PK.question(kind);
          if (!valid(q) || q.cat !== 'propor') bad = q;
          else if (kind === 'identify') { const pr = q.choices.map(c => { const n = c.match(/\d+/g).map(Number); return n[0] * n[3] === n[1] * n[2]; }); if (pr.filter(Boolean).length !== 1 || !pr[q.answerIndex]) bad = q; }
          else {
            const n = (q.prompt.match(/\d+/g) || []).map(Number);
            let exp;
            if (kind === 'mult') { const q1 = q.prompt.startsWith('Une machine') || q.prompt.startsWith('Un robinet'), [P, A, KA] = q1 ? n : [n[1], n[0], n[2]]; exp = P * KA / A; }
            else if (kind === 'add') { const [a, P, b, R] = q.prompt.startsWith('Chez') ? n : [n[1], n[0], n[3], n[2]], c = n[4]; exp = P / a * c; if (R / b !== P / a || ![a + b, b - a].includes(c) || (c > b) !== (q.subs[0].choices[q.subs[0].right] === 'Addition')) bad = q; }
            else if (kind === 'unit') exp = q.prompt.startsWith('Un cycliste') ? n[0] * n[2] / n[1] : n[1] * n[2] / n[0];
            else if (kind === 'table') { const L = q.figure.labels, c = q.figure.table.c, top = L.slice(0, c).map(Number), bot = L.slice(c).map(Number); exp = top[c - 1] * bot[0] / top[0]; if (L[2 * c - 1] !== '?' || bot.slice(0, -1).some((v, k) => v / top[k] !== bot[0] / top[0])) bad = q; }
            else { const s = q.figure.scale; exp = s.measure * num(s.label) / s.cm; if (s.measure !== n[n.length - 1]) bad = q; }
            if (!Number.isInteger(q.val) || q.val !== exp || num(q.choices[q.answerIndex]) !== q.val || (q.subs && !q.subs.every(x => (x.choices ? /^(Addition|Soustraction)$/.test(x.choices[x.right]) : Number.isInteger(x.v))))) bad = q;
          }
        }
        check('proportionnalité : générateur ' + kind, !bad, JSON.stringify(bad));
      }
      { const bad = [], seen = {}, num = s => Number(String(s).replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (const kind of ['coef', 'quotient', 'numscale', 'speed', 'graph']) for (let k = 0; k < 1500; k++) {
          const q = T.PropKit.question(kind), right = q.choices[q.answerIndex], n = (q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1').match(/\d+(,\d+)?/g) || []).map(num); let ok = new Set(q.choices).size === 4 && !!q.explain && !/NaN|undefined/.test(JSON.stringify(q));
          if (kind === 'coef') { const [a, b] = q.prompt.startsWith('Un tuyau') ? [n[1], n[0]] : n; ok = ok && Math.abs((/(Quelle masse|Quelle longueur|En combien)/.test(q.prompt) ? n[2] * a / b : b / a * n[2]) - q.val) < 1e-9; }
          else if (kind === 'numscale') ok = ok && q.val === (q.prompt.includes('carte') ? n[2] * n[1] / 100000 : q.prompt.includes('on dessine') ? n[2] * 100 / n[1] : n[2] * n[1] / 100);
          else if (kind === 'speed') ok = ok && q.val === (q.prompt.includes('parcourt ') && q.prompt.includes('vitesse moyenne') ? n[0] / n[1] : n[0] * (/1\sh\s30/.test(q.prompt) ? 1.5 : n[1]));
          else if (kind === 'quotient') { const c = q.figure.table.c, v = q.figure.labels.slice(0, 2 * c).map(num), r = v.slice(c).map((b, j) => b / v[j]); ok = ok && right === (r.every(x => x === r[0]) ? 'Oui : tous les quotients sont égaux' : 'Non : les quotients ne sont pas tous égaux'); if (r[0] === r[1] && r[0] !== r[2]) seen.late = 1; }
          else if (q.prompt.startsWith('D’après')) { const g = q.figure.graph, [x1, y1] = g.lines[0][1], a = y1 / x1, back = /quelle masse|combien de temps/.test(q.prompt); ok = ok && q.val === (back ? n[0] / a : n[0] * a) && num(right) === q.val && !g.pts.length && !g.guide && (back ? n[0] : q.val) % g.ys === 0 && (back ? n[0] : q.val) <= g.ymax; seen.read = 1; }
          else { const g = q.figure.graph, P = g.pts.concat(...g.lines), a = P.find(p => p[0] > 0), straight = P.every(p => Math.abs((p[1] - P[0][1]) * (a[0] - P[0][0]) - (a[1] - P[0][1]) * (p[0] - P[0][0])) < 1e-9), O = P.every(p => Math.abs(p[1] * a[0] - a[1] * p[0]) < 1e-9);
            ok = ok && P.every(p => p[0] <= g.xmax && p[1] <= g.ymax) && right.startsWith(O ? 'Oui : points' : straight ? 'Non : points alignés' : 'Non : points non'); seen[right] = 1; }
          if (!ok && !bad.length) bad.push(q);
        }
        check('proportionnalité 5e : générateurs recalculés, 4 choix distincts, graphiques dans le cadre', !bad.length && Object.keys(seen).length === 5, JSON.stringify(bad)); }
      { let bad = null; const num = s => Number(String(s).replace(/(\d)\s(?=\d{3})/g, '$1').replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (const kind of ['cross', 'ratio', 'share', 'formula', 'enlarge']) for (let k = 0; k < 2000 && !bad; k++) {
          const q = T.PropKit.question(kind), p = q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1'), n = (p.match(/\d+(,\d+)?/g) || []).map(num); let exp;
          if (kind === 'cross') exp = p.startsWith('Une pompe') ? n[0] * n[2] / n[1] : n[1] * n[2] / n[0];
          else if (kind === 'ratio') { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), Q = num(p.slice(p.indexOf('ratio')).match(/(?:verse|utilise|a)\s(\d+)/)[1]); if (R.length === 2) exp = Q / R[0] * R[1]; else { const N = [['orange', 'ananas', 'citron'], ['farine', 'sucre', 'beurre'], ['gravier', 'sable', 'ciment']].find(L => p.includes(L[0])), S = p.split('. '), at = s => N.findIndex(w => s.includes(w)); exp = Q / R[at(S[1])] * R[at(S[2])]; } }
          else if (kind === 'share') { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), S = R.reduce((a, b) => a + b, 0), last = p.split('. ').pop(), N = R.length === 2 ? ['Lina|dessin|vinaigre', 'Sam|musique|huile'] : ['Lina|avoine|orange', 'Sam|noix|ananas', 'Zoé|miel|citron']; exp = n[0] / S * R[N.findIndex(w => new RegExp(w).test(last))]; }
          else if (kind === 'enlarge') exp = p.includes('Quel est le rapport') ? n[1] / n[0] : n[0] * n[1];
          else if (p.includes('Quelle est sa masse volumique')) exp = n[0] / n[1];
          else if (/Quelle est sa masse\s\?/.test(p)) exp = n[0] * n[1];
          else if (p.includes('longueur exacte')) exp = 2 * n[1];
          else if (p.includes('tension U')) exp = n[0] * n[1];
          else if (p.includes('intensité I')) exp = n[0] / n[1];
          else if (p.includes('distance d')) exp = n[0] * n[1];
          else exp = p.includes('en combien') ? n[1] / n[0] : n[0] * n[1];
          if (new Set(q.choices).size !== 4 || !q.explain || Math.abs(q.val - exp) > 1e-9 || Math.abs(num(q.choices[q.answerIndex]) - exp) > 1e-9 || /NaN|undefined|\d{6}/.test(JSON.stringify([q.choices, q.explain]))) bad = q;
        }
        check('proportionnalité 4e : générateurs recalculés, 4 choix distincts', !bad, JSON.stringify(bad)); }
      { let bad = null; const num = s => Number(String(s).replace(/(\d)\s(?=\d{3})/g, '$1').replace('−', '-').replace(/[^\d,.-]/g, '').replace(',', '.'));
        for (let k = 0; k < 4000 && !bad; k++) {
          const kind = ['linear', 'coefa', 'convert'][k % 3], q = T.PropKit.question(kind), p = q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1'), n = (p.match(/\d+(,\d+)?/g) || []).map(num), right = q.choices[q.answerIndex]; let exp;
          if (kind === 'linear') exp = p.includes('baisse') ? n[n.length - 1] / 0.8 : p.includes('image') ? n[0] * n[1] : n[2] / n[1];
          else if (kind === 'convert') exp = p.includes('en m/s') ? n[0] / 3.6 : p.includes('en km/h') ? n[0] * 3.6 : p.includes('en L/min') ? n[0] * 60000 : n[0] * n[1] / 1000;
          else if (!q.figure) { const m = /f\((\d+)\)\s=\s(−?[\d,]+)\./.exec(q.prompt), v = q.choices.map(c => (c.includes('/') ? num(c.split('/')[0]) / num(c.split('/')[1]) : num(c))); exp = num(m[2]) / num(m[1]); if (new Set(v.map(x => x.toFixed(6))).size !== 4) bad = q; }
          else { const g = q.figure.graph, [x, y] = g.guide; exp = y / x; if (g.ymin > y || g.ymax < y || /\d/.test(q.prompt)) bad = q; }
          if (new Set(q.choices).size !== 4 || !q.explain || !(Math.abs(num(right) - exp) < 1e-9) || /NaN|undefined|\d{6}/.test(JSON.stringify([q.choices, q.explain]))) bad = q;
        }
        check('proportionnalité 3e : générateurs recalculés, 4 choix distincts, point non écrit dans l’énoncé', !bad, JSON.stringify(bad)); }
      // Problèmes à étapes et sujets de brevet (p19, p20) : réponse et dernière étape recalculées
      { let bad = null; const N = s => Number(String(s).replace(/[^\d,]/g, '').replace(',', '.')), min = s => { const m = /^(\d+) h(?: (\d+) min)?$/.exec(s); return m[1] * 60 + +(m[2] || 0); };
        for (let k = 0; k < 6000 && !bad; k++) {
          const kind = ['trip', 'mix', 'harvest', 'fill'][k % 4], q = PK.question(kind, k % 40 < 4 ? { exam: true } : undefined), p = q.prompt.replace(/<br>.*/, '').replace(/(\d)[\s\u202f\u00a0](?=\d{3})/g, '$1'), n = (p.replace(/m[²³]/g, '').match(/\d+(,\d+)?/g) || []).map(N), right = q.choices[q.answerIndex], last = q.subs[q.subs.length - 1]; let exp;
          if (kind === 'trip') exp = n[1] * 1000 / n[0] / 60;
          else if (kind === 'harvest') exp = n[1] / n[0] * n[2];
          else if (kind === 'fill') exp = n[1] * 1000 / n[0];
          else { const R = p.match(/ratio ([\d\s:]+)\./)[1].split(':').map(Number), T1 = n[3], names = /noix/.test(p) ? ['noix', 'amandes', 'raisins'] : /passion/.test(p) ? ['ananas', 'passion', 'citron'] : ['ananas', 'orange', 'citron'], ask = p.split('. ').pop().replace(/pour.*/, ''); exp = T1 / (R[0] + R[1] + R[2]) * R[names.findIndex(w => ask.includes(w))]; }
          const got = kind === 'fill' ? min(right) : N(right), end = last.choices ? min(last.choices[last.right]) : last.v;
          if (new Set(q.choices).size !== 4 || !(Math.abs(got - exp) < 1e-9) || !(Math.abs(end - exp) < 1e-9) || /NaN|undefined/.test(JSON.stringify(q)) || (kind !== 'trip' && !q.prompt.startsWith('Type brevet.')) !== /<em>\(Brevet/.test(q.prompt)) bad = q;
        }
        check('proportionnalité : problèmes à étapes et sujets de brevet recalculés', !bad, JSON.stringify(bad)); }
      { const X = k => PK.question(k, { exam: true }), M = X('mix'), H = X('harvest'), L = X('fill');
        check('brevet p20 : Polynésie 2024 (30 cL, choix du sujet)', M.val === 30 && [...M.choices].sort().join() === '30 cL,45 cL,54 cL,6 cL' && M.subs.map(x => x.v).join() === '18,5,30');
        check('brevet p20 : Métropole et Antilles 2024 (45 min), Martinique 2024 (33 h 20 min)', H.val === 45 && L.choices[L.answerIndex] === '33 h 20 min' && L.subs[1].v === 2000); }
      // Audit du 26/12/2026 : chaque piège enseigné est proposé, chaque compétence annoncée est tirée, la longueur ne trahit pas la réponse
      { const draw = (k, n = 1500, o) => Array.from({ length: n }, () => PK.question(k, o)), has = (q, v) => q.choices.some(c => Math.abs(num(c) - v) < 1e-6), nn = q => (q.prompt.replace(/(\d)\s(?=\d{3})/g, '$1').match(/\d+(,\d+)?/g) || []).map(num);
        check('p1 : la bonne réponse n’est pas toujours la plus longue', draw('identify').filter(q => q.choices.every((c, i) => i === q.answerIndex || c.length < q.choices[q.answerIndex].length)).length < 600);
        check('p2, p3, p7 : les deux sens sont tirés', [['mult', /divise/], ['add', /soustrait/], ['coef', /l’autre sens/]].every(([k, re]) => { const m = draw(k, 400).filter(q => re.test(q.explain)).length; return m > 80 && m < 320; }));
        check('p8 : mêmes quatre choix, que le tableau soit proportionnel ou non', new Set(draw('quotient', 300).map(q => [...q.choices].sort().join())).size === 1);
        check('p12 : le produit de la mauvaise diagonale est proposé, l’étape 1 ne donne pas le calcul, jamais d’équation', (() => { const Q = draw('cross'); return Q.every(q => q.subs[0].choices && !q.subs[0].t.includes('×') && !JSON.stringify(q).includes('× x')) && Q.filter(q => { const n = nn(q), [A, B] = q.prompt.startsWith('Une pompe') ? [n[1], n[0]] : n; return has(q, A * B / n[2]) || has(q, A * n[2] / B); }).length > 1200; })());
        check('p13, p14 : des ratios à trois nombres sont tirés', ['ratio', 'share'].every(k => { const m = draw(k, 400).filter(q => /\d\s:\s\d+\s:\s\d/.test(q.prompt)).length; return m > 100 && m < 300; }));
        check('p14 : le total divisé par un seul nombre du ratio est proposé', draw('share').filter(q => q.prompt.match(/ratio ([\d\s:]+)\./)[1].split(':').some(r => r > 1 && has(q, nn(q)[0] / r))).length > 1000);
        check('p15 : la masse volumique est tirée', draw('formula', 400).some(q => /masse volumique\s\?/.test(q.prompt)));
        check('p19 : l’erreur de sens (× 3,6 ou ÷ 3,6) est proposée', draw('convert').filter(q => /en m\/s\s\?|en km\/h\s\?/.test(q.prompt)).every(q => { const v = nn(q)[0]; return q.choices.some(c => Math.abs(num(c) - (/en m\/s\s\?/.test(q.prompt) ? v * 3.6 : v / 3.6)) < 1e-3); }));
        check('p11, p16, p18 : chaque « À toi » pose la question annoncée', draw('graph', 200, { way: 'read' }).every(q => q.val) && draw('graph', 200, { way: 'know' }).every(q => !q.val) && draw('enlarge', 200, { way: 'k' }).every(q => /rapport k\s\?/.test(q.prompt)) && draw('coefa', 200, { way: 'calc' }).every(q => !q.figure) && draw('coefa', 200, { way: 'read' }).every(q => q.figure)); }
      check('proportionnalité : 20 leçons (6e à 3e), chacune avec exercices', PR.length === 20 && PR.every((L, k) => L.level === (k < 6 ? '6e' : k < 11 ? '5e' : k < 17 ? '4e' : '3e')) && C.seriesLessons('prop').length === 20);
      check('brevet p20 : série « Type brevet »', C.series('prop', ['p20']).every(q => q.prompt.startsWith('Type brevet.')));
      check('proportionnalité : séries de 10 questions distinctes', PR.every(L => C.series('prop', [L.id]).length === 10));
      check('proportionnalité : quiz à 4 choix distincts', PR.every(L => L.pages.filter(p => p.t === 'quiz').every(p => p.qs.every(q => new Set(q.c).size === 4 && q.e))));
      { const multi = Object.values(T.CHAPTERS).flatMap(c => c.course).flatMap(L => L.pages.filter(p => p.t === 'quiz').map(p => ({ L, p, qs: p.qs.filter(q => Array.isArray(q.a)) }))).filter(x => x.qs.length);
        check('plusieurs réponses : une au plus par leçon, seulement dans « Je vérifie »', multi.length >= 134 && new Set(multi.map(x => x.L ? x.L.id : x)).size === multi.length && multi.every(x => x.qs.length === 1 && x.p.title === 'Je vérifie'));
        check('plusieurs réponses : 1 à 3 bonnes réponses, sans doublon', multi.every(x => x.qs.every(q => q.a.length >= 1 && q.a.length <= 3 && new Set(q.a).size === q.a.length && q.a.every(i => i >= 0 && i < 4))));
        check('plusieurs réponses : le nombre de bonnes réponses varie', new Set(multi.map(x => x.qs[0].a.length)).size > 1);
        const i = PR[0].pages.length - 1, btn = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], boxes = () => fakeRoot.find(n => n.tagName === 'button' && n.className.startsWith('choice multi')), good = PR[0].pages[i].qs[0].a.map(k => PR[0].pages[i].qs[0].c[k]);
        const open = () => { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', 'p1', i); };
        open(); check('plusieurs réponses : « Valider » bloqué tant que rien n’est coché', boxes().length === 4 && btn('Valider').disabled);
        boxes().filter(b => good.includes(b.text.trim())).forEach(b => b.onclick()); btn('Valider').onclick(); check('plusieurs réponses : tout coché juste', fakeRoot.text.includes('Exact'));
        open(); boxes().find(b => good.includes(b.text.trim())).onclick(); btn('Valider').onclick(); check('plusieurs réponses : un oubli compte faux et se voit', fakeRoot.text.includes('Pas tout à fait') && boxes().filter(b => b.className.includes('missed')).length === 1);
        T.Review._cache = null; const r = T.Review.inGroup('prop').find(x => x.id === 'chap.cours.p1.p10.q1'); check('relecture : les deux bonnes réponses sont cochées', r.text.split('✓ ').length === 3); }
      check('proportionnalité : textes à trous cohérents', PR.every(L => L.pages.filter(p => p.t === 'cloze').every(p => p.parts.every(x => Object.entries(x.blanks).every(([k, w]) => x.text.includes(`{{${k}}}`) && !x.distract.includes(w))))));
      for (const L of PR) for (let i = 0; i < L.pages.length; i++) { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', L.id, i); check(`${L.id} p${i + 1} : s'affiche sans NaN`, !/NaN|undefined/.test(fakeRoot.text) && fakeRoot.text.includes('Page'), fakeRoot.text.slice(0, 80)); }
      for (const lid of ['p5', 'p6']) { st.chapters.prop.pos = {}; UI.go('courseLesson', 'prop', lid, 4); check(`${lid} : question avec dessin, bouton « Valider » présent`, fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === 'Valider').length === 1); }
      st.chapters.prop.pos = {};
      check('proportionnalité : fiche mémo, une ligne par leçon dans l’ordre', FM.id === 'pm' && !FM.level && FM.pages.flatMap(p => p.parts.map(x => x.lid)).join() === PR.map(l => l.id).join());
      { const lvl = {}; PR.forEach((L, k) => L.pages.filter(p => p.t === 'try').forEach(p => { lvl[p.spec.prop] = k < 6 ? 1 : k < 11 ? 2 : k < 17 ? 3 : 4; }));
        const keep = st.settings.grade; let ok = true, detail = '';
        for (let g = 1; g <= 4; g++) { st.settings.grade = g; const seen = new Set();
          for (let n = 0; n < 200; n++) { const e = T.Evaluation.start('prop'); if (e.qs.length !== 10 || new Set(e.qs.map(q => q.key)).size !== 10 || e.qs.some(q => !(lvl[q.ref.prop] <= g) || new Set(q.choices).size !== 4)) { ok = false; detail = g + ' ' + e.qs.map(q => q.ref.prop); } e.qs.forEach(q => seen.add(q.ref.prop)); }
          const all = Object.keys(lvl).filter(k => lvl[k] <= g); if (all.some(k => !seen.has(k))) { ok = false; detail = g + ' jamais tiré : ' + all.filter(k => !seen.has(k)); } }
        check('évaluation proportionnalité : 10 questions, toutes les leçons de la classe et dessous, jamais au-dessus', ok, detail);
        for (let g = 1; g <= 4; g++) { st.settings.grade = g; T.Evaluation.start('prop'); let figs = 0;
          for (let i = 0; i < 10; i++) { UI.go('eval'); const q = T.Evaluation.question(); if (q.figure) figs++; T.Evaluation.pick(q.answerIndex); T.Evaluation.next(); }
          const att = T.Evaluation.finish(); if (att.ok !== 10 || !att.passed || att.items.filter(x => x.fig).length !== figs) { ok = false; detail = JSON.stringify(att.items.map(x => x.ok)); } }
        const back = T.Storage.migrate(JSON.parse(JSON.stringify(st))).chapters.prop.evals;
        check('évaluation proportionnalité : réussie, dessins gardés dans la sauvegarde', ok && back.some(a => a.items.some(x => x.fig)), detail);
        st.chapters.prop.evals = []; st.chapters.prop.passDays = []; st.chapters.prop.lastPassT = 0; st.settings.grade = keep; T.Evaluation.cur = null; }
      { const G = T.PropGames; let bad = null;
        for (let k = 0; k < 500 && !bad; k++) {
          const d = G.deck(); if (d.length !== 8 || new Set(d.map(c => c.key)).size !== 8 || G.KINDS.some(([x]) => d.filter(c => c.kind === x).length < 2)) bad = d.map(c => c.kind + c.key);
          for (const c of d) {
            if (c.format === 'table') { const [a, b, e] = c.y, regular = b - a === e - b, zero = a - (b - a) === 0; const kind = regular ? (zero ? 'prop' : 'fixed') : 'irregular'; if (kind !== c.kind || (c.kind === 'irregular' && a * 2 === b && a * 3 === e)) bad = c; }
            if (c.format === 'graph') { const p = c.pts, sl = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0])), line = sl.every(v => v === sl[0]); if ((line ? (p[0][1] === 0 ? 'prop' : 'fixed') : 'irregular') !== c.kind || (c.kind === 'irregular' && p[0][1] !== 0)) bad = c; }
            if (!c.why) bad = c;
          }
        }
        check('détecteur : une seule raison par carte, les 3 réponses dans chaque série', !bad, JSON.stringify(bad));
        check('recette : chaque cible est faisable avec les boutons', G.RECIPES.every(([a, b, v]) => { const ml = v / (a + b); return ml % 25 === 0 && ml <= 200 && G.recipeCheck([a, b, v], a, b, ml).ok; }));
        check('recette : écritures équivalentes acceptées, erreurs distinguées', G.recipeCheck([2, 5, 350], 4, 10, 25).ok && G.recipeCheck([2, 5, 350], 5, 2, 50).why === 'ratio' && G.recipeCheck([2, 5, 350], 2, 5, 25).why === 'total' && G.recipeCheck([2, 5, 350], 0, 0, 25).why === 'empty');
        let ok = true; for (let k = 0; k < 2000; k++) { const neg = k % 2 === 0, x = G.target(neg); if (!Number.isInteger(x.y) || Math.abs(x.y) > 20 || (!neg && x.a < 0) || Math.abs(x.a) > 5 || x.a * 2 % 1 || Math.abs(G.end(x.a)[1]) > 20) ok = false; }
        check('aligne la droite : points entiers dans le repère, négatifs seulement en 3e', ok);
        const byText = t => fakeRoot.find(n => n.tagName === 'button' && n.text.trim() === t)[0], by = l => fakeRoot.find(n => n.tagName === 'button' && n.attrs['aria-label'] === l)[0];
        st.chapters.prop.manip = {}; const keepG = st.settings.grade; st.settings.grade = 4;
        UI.go('manip', 'prop'); check('menu proportionnalité : 3 jeux', CHAPTERS.prop.manip.length === 3 && CHAPTERS.prop.manip.every(m => fakeRoot.text.includes(m.title)));
        const keepD = G.deck; G.deck = () => Array.from({ length: 8 }, () => ({ kind: 'prop', format: 'text', text: 'Essai', why: 'ok', key: 'e' }));
        UI.go('manipDetector', 'prop', 0); for (let i = 0; i < 8; i++) { byText('Proportionnel').onclick(); byText(i < 7 ? 'Carte suivante' : 'Terminer').onclick(); }
        check('détecteur : 8 cartes justes valident le jeu', st.chapters.prop.manip.m0 === true); G.deck = keepD;
        const keepR = G.recipe; G.recipe = () => [2, 5, 350]; UI.go('manipRecipe', 'prop', 1);
        for (let r = 0; r < 4; r++) { for (let i = 0; i < 2; i++) by('Sirop : plus').onclick(); for (let i = 0; i < 5; i++) by('Eau : plus').onclick(); by('Volume d’une part : plus').onclick(); byText('Valider').onclick(); byText(r < 3 ? 'Recette suivante' : 'Terminer').onclick(); }
        check('recette : 4 réussites valident le jeu', st.chapters.prop.manip.m1 === true); G.recipe = keepR;
        const keepT = G.target; G.target = () => ({ a: -1.5, x: 4, y: -6 }); UI.go('manipAim', 'prop', 2); let aimLive = false;
        for (let r = 0; r < 6; r++) { by('Coefficient moins 1').onclick(); by('Coefficient moins 0,5').onclick(); if (!r && byText('Point suivant')) aimLive = true; byText('Valider').onclick(); byText(r < 5 ? 'Point suivant' : 'Terminer').onclick(); }
        check('aligne la droite : 6 points valident le jeu', st.chapters.prop.manip.m2 === true && !aimLive); G.target = keepT;
        st.chapters.prop.manip = {}; st.settings.grade = keepG; }
      check('proportionnalité : étapes cours, entraînement, évaluation', C.steps('prop').map(x => x.key).join() === 'cours,train,eval');
      for (const v of ['chapters', 'chapter', 'cours', 'manip', 'serie', 'cahierBook']) { UI.go(v, 'prop'); check('proportionnalité : écran ' + v, fakeRoot.text.length > 20 && !/NaN|undefined/.test(fakeRoot.text)); }
      const R = T.Recovery, base = T.Storage.migrate(null); base.chapters.prop.course = { p1: true, p6: true }; base.chapters.prop.cahier = { p2: true }; const v3 = R.encode(base), back = R.parse(v3);
      check('code court : proportionnalité gardée', back.ok && back.state.chapters.prop.course.p1 && back.state.chapters.prop.course.p6 && !back.state.chapters.prop.course.p2 && back.state.chapters.prop.cahier.p2 && R.isShort(v3), v3);
      check('code court : la liste de la proportionnalité couvre le cours', PR.every(l => R.CH.prop.course.includes(l.id) && R.CH.prop.cahier.includes(l.id)));
      check('migration : chapitre ajouté aux anciennes sauvegardes', T.Storage.migrate({ version: 11 }).chapters.prop.evals.length === 0); }
    st.lastChapter = 'pct';
    st.chapters.frac.pos = {};
  }
})();
const relDone = bk.then(() => {
