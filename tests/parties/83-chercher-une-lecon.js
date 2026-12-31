// --- Chercher une leçon (écran Chapitres) ---
{ const F = T.LessonFinder, C = T.CONFIG.FINDER, all = T.CHAPTER_ORDER.flatMap(id => T.CHAPTERS[id].course.map(L => ({ id, L }))), ids = all.map(x => x.L.id), f = (q, g = 3) => F.find(q, g), has = (q, lid, g) => f(q, g).hits.slice(0, C.MAX).some(x => x.L.id === lid);
  check('chercher : identifiants de leçon uniques', new Set(ids).size === ids.length);
  { const ko = []; for (const [ws, ls] of Object.entries(T.LESSON_WORDS)) { for (const l of ls.split(' ')) if (!ids.includes(l)) ko.push('leçon ' + l); for (const w of ws.split(', ')) if (f(w).by !== 'all' || !ls.split(' ').some(l => f(w).hits.some(x => x.L.id === l))) ko.push(w); }
    check('chercher : chaque mot d’élève mène à une leçon existante', !ko.length, ko.join()); }
  { const ko = all.filter(({ L }) => L.level && !f(L.title).hits.some(x => x.L.id === L.id)).map(x => x.L.id); check('chercher : le titre d’une leçon la retrouve', !ko.length, ko.join()); }
  { const ko = T.LEXICON.filter(c => !f(c.w).hits.some(x => x.L.id === c.l)).map(c => c.w); check('chercher : chaque mot du lexique retrouve sa leçon', !ko.length, ko.join()); }
  { const ko = [['hypoténuse', 'py1'], ['HYPOTENUSE', 'py1'], ['hypot', 'py5'], ['hipoténuse', 'py5'], ['virgule', 'pu3'], ['virgule', 'av1'], ['équasion', 'e6'], ['comment calculer l’aire d’un triangle ?', 'av8'], ['théorème de Pythagore', 'py4'], ['camembert', 'st2'], ['soldes', 'l4'], ['aire triangle', 'av8']].filter(([q, l]) => !has(q, l)); check('chercher : questions d’élèves', !ko.length, JSON.stringify(ko)); }
  check('chercher : faute de frappe, le mot juste est proposé', [['virgulle', 'virgule'], ['pythagorre', 'pythagore'], ['probabilitée', 'probabilité']].every(([q, w]) => f(q).words.includes(w) || f(q).by === 'all'), JSON.stringify(f('virgulle').words));
  check('chercher : mot présent seulement dans les pages', f('bus').by === 'text' && f('bus').hits.length <= C.MAX && f('bus').hits.length > 0);
  check('chercher : rien, vide, début de mot', f('zzzz').by === 'none' && !f('zzzz').hits.length && f('  ?').by === 'empty' && f('a').by === 'empty');
  check('chercher : « aire » n’est pas « circulaire »', !f('aire').hits.some(x => x.L.id === 'st2'));
  check('chercher : à égalité, la classe de l’élève d’abord', f('brevet', 4).hits[0].L.level === '3e' && f('aire', 1).hits[0].L.level === '6e' && f('aire', 2).hits[0].L.level === '5e');
  const st = T.getState(), g0 = st.settings.grade, btn = re => fakeRoot.find(n => re.test(n.textContent) && n.attrs && n.tagName !== 'DIV' && typeof n.onclick === 'function')[0] || fakeRoot.find(n => re.test(n.textContent))[0];
  T.UI.go('chapters'); check('chercher : bouton dans Chapitres', /Chercher/.test(fakeRoot.text));
  T.UI.go('lessonSearch', { q: 'hypoténuse' }); check('chercher : résultat avec chapitre et classe', /Reconnaître l’hypoténuse/.test(fakeRoot.text) && /Pythagore\s+·\s+4e/.test(fakeRoot.text) && !/undefined|null/.test(fakeRoot.text), fakeRoot.text.slice(0, 200));
  T.UI.go('lessonSearch', { q: 'brevet' }); check('chercher : « Voir plus » au-delà de 6 leçons', /Voir plus \(\d+\)/.test(fakeRoot.text));
  T.UI.go('lessonSearch', { q: 'zzzz' }); check('chercher : rien trouvé, message et chapitres', /Je ne trouve pas/.test(fakeRoot.text) && /Voir les chapitres/.test(fakeRoot.text));
  let went = 0; T.UI.lessonFrom = { key: 'pyth:py1', back: () => { went++; } }; T.UI.go('courseLesson', 'pyth', 'py1', 0); T.UI.leaveLesson('pyth', 'py1'); check('chercher : la leçon quittée ramène aux résultats', went === 1);
  T.UI.go('chapters'); check('chercher : ailleurs, la leçon se quitte comme avant', T.UI.lessonFrom === null); T.UI.go('home'); }
