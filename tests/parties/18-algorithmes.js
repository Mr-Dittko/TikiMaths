// --- Scratch et algorithmes (sc1 à sc5) : chaque programme est relu dans l'énoncé affiché, puis exécuté par un simulateur écrit ici, sans AlgoKit ---
{ const UI = T.UI, buttons = () => fakeRoot.find(n => n.tagName === 'button'), K = T.AlgoKit, L = T.CHAPTERS.algo.course.slice(0, 5), G = T.QuestGames, V = VERIF, plain = V.plain, P = V.P, I = V.info, R = q => plain(q.choices[V.right(q)]), S = (q, i) => R({ choices: q.subs[i].choices, right: q.subs[i].right }), low = s => s[0].toLowerCase() + s.slice(1);
  // Lecture d'un programme affiché : liste à plat des cartes, boucles déroulées ; « ? » = carte cachée
  const cards = h => { const one = x => [...x.matchAll(/<span class="alk">(?:<b>\d+<\/b>)?(.*?)<\/span>/g)].map(m => plain(m[1]).replace(/^[↑↰↱] /, '')), m = h.match(/<span class="alr"><span class="alh">(.*?)<\/span>((?:\s*<span class="alk">.*?<\/span>)+)\s*<\/span>/); return m ? Array(V.nums(m[1])[0]).fill(one(m[2])).flat() : one(h); };
  const said = s => plain(s).replace(/\.$/, '').split(/, puis |, /).map(low).flatMap(t => { const m = t.match(/^avancer (\d+) fois$/); return m ? Array(+m[1]).fill('avancer') : [t]; });
  const DIR = ['le haut', 'la droite', 'le bas', 'la gauche'], UNIT = { nord: [0, 1], sud: [0, -1], est: [1, 0], ouest: [-1, 0] };
  // Trajet : [x, y, direction] après chaque carte
  const walk = ([x, y], d, l) => { const u = [[0, 1], [1, 0], [0, -1], [-1, 0]]; return l.map(t => { const m = t.match(/^(\d) cases? vers (?:le |l’)(\w+)$/); if (m) { x += m[1] * UNIT[m[2]][0]; y += m[1] * UNIT[m[2]][1]; } else if (t === 'avancer') { x += u[d][0]; y += u[d][1]; } else if (/à droite$/.test(t)) d = (d + 1) % 4; else if (/à gauche$/.test(t)) d = (d + 3) % 4; else throw Error('carte ? ' + t); return [x, y, d]; }); };
  const at = (q, l) => { const g = I(q), z = walk(g.start, g.d, l), e = z[z.length - 1]; if (z.some(p => p[0] < 0 || p[1] < 0 || p[0] >= g.w || p[1] >= g.h)) throw Error('sort du plateau'); return e; }, same = (a, b) => a[0] === b[0] && a[1] === b[1], lands = (q, e) => V.only(q, c => same(I(q).at[c], e));
  const calc = (v, l) => l.map(t => { const n = V.nums(t)[0]; return (v = /^ajouter/.test(t) ? v + n : /^soustraire/.test(t) ? v - n : /^multiplier/.test(t) ? v * n : NaN); }), end = (v, l) => calc(v, l).pop(), n1 = (s, i = 0) => V.nums(s)[i], sub = (q, i, v) => n1(S(q, i)) === v;
  const path = l => { const z = [[0, 0], ...walk([0, 0], 1, l).map(p => p.slice(0, 2))]; return z.filter((p, i) => !i || !same(p, z[i - 1])).join('|'); }, trail = q => { const t = I(q).trail, d = I(q).d; let z = t.map(p => [p[0] - t[0][0], p[1] - t[0][1]]); for (let k = d; k !== 1; k = (k + 1) % 4) z = z.map(([x, y]) => [y, -x]); return z.map(p => p.map(v => v + 0)).join('|'); }, rep = (l, n) => Array(n).fill(l).flat();
  const TEST = {
    a1: q => lands(q, at(q, cards(q.prompt))), a2: q => lands(q, at(q, cards(q.prompt))), a5: q => lands(q, at(q, cards(q.prompt))),
    b1: q => { const l = cards(q.long), A = I(q).at; return [0, 1, 2].every(i => same(A[S(q, i)], at(q, l.slice(0, i + 1)))) && lands(q, at(q, l)); },
    c1: q => V.val(q, (P(q).match(/cases? vers/g) || []).length),
    d1: q => { const l = cards(q.prompt), i = l.indexOf('?'); return i >= 0 && V.only(q, c => { const m = [...l]; m[i] = low(c); const z = walk(I(q).start, 1, m); return same(z[z.length - 1], I(q).goal); }); },
    e1: V.truth(K.ORDERS, K.NOTORDERS), e2: V.truth(K.TRUE2, K.FALSE2),
    b2: q => { const l = cards(q.long), k = l.findIndex(t => t !== 'avancer'), a = at(q, l.slice(0, k)), t = at(q, l.slice(0, k + 1)); return same(I(q).at[S(q, 0)], a) && S(q, 1) === 'Vers ' + DIR[t[2]] && lands(q, at(q, l)) && S(q, 2) === R(q); },
    c2: q => V.only(q, c => { const z = walk(I(q).start, I(q).d, said(c)); return same(z[z.length - 1], I(q).goal); }),
    d2: q => { const d = DIR.findIndex(w => P(q).includes(`est tourné vers ${w} de l’écran`)); return R(q) === 'Vers ' + DIR[walk([0, 0], d, cards(q.prompt)).pop()[2]]; },
    a3: q => V.val(q, end(n1(q.prompt), cards(q.prompt))),
    b3: q => { const r = calc(n1(q.long), cards(q.long)); return [0, 1, 2].every(i => sub(q, i, r[i])) && V.val({ ...q, write: undefined }, r[2]); },
    c3: q => { const [v, r] = V.nums(q.prompt), l = cards(q.prompt), i = l.indexOf('?'); return V.only(q, c => { const m = [...l]; m[i] = low(c); return end(v, m) === r; }); },
    d3: q => V.val(q, end(n1(q.prompt), cards(q.prompt).reverse())), e3: q => { const [v, r] = V.nums(q.prompt); return V.only(q, c => end(v, said(c)) === r); },
    a4: q => V.val(q, end(n1(q.prompt), cards(q.prompt))),
    b4: q => { const l = cards(q.long), r = calc(n1(q.long), l); return n1(q.subs[2].t) === l.length && sub(q, 0, r[0]) && sub(q, 1, r[1]) && sub(q, 2, r[l.length - 1]) && V.val({ ...q, write: undefined }, r[l.length - 1]); },
    c4: q => { const t = P(q).match(/la carte « (.*?) »/)[1], N = +P(q).match(/le (\d+)e nombre/)[1], s = V.nums(q.prompt).slice(0, 4); return [1, 2, 3].every(i => end(s[i - 1], [t]) === s[i]) && V.val(q, N - 1); },
    d4: q => { const s = V.nums(q.prompt); return V.only(q, c => calc(s[0], [low(c), low(c), low(c)]).join() === s.slice(1).join()); },
    e4: q => { const t = P(q).match(/la carte « (.*?) »/)[1], v = n1(q.prompt), r = V.nums(q.prompt).pop(); return V.only(q, c => end(v, rep([t], n1(c))) === r); },
    b5: q => { const l = cards(q.long), n = n1(q.long), b = l.slice(0, l.length / n); return sub(q, 0, b.length) && same(I(q).at[S(q, 1)], at(q, b)) && lands(q, at(q, l)) && S(q, 2) === R(q); },
    c5: q => { const n = n1(q.prompt); return V.only(q, c => path(rep(said(c), n)) === trail(q)); },
    d5: q => { const b = said(P(q).match(/le motif : (.*?)\. Combien/)[1]); return V.only(q, c => path(rep(b, n1(c))) === trail(q)); },
    e5: q => V.val(q, cards(q.prompt).filter(t => t === 'avancer').length)
  };
  const no = V.models('algo', TEST); check(`algorithmes : 25 modèles, programmes relus et exécutés${no.length ? ' (' + no.join(' ; ').slice(0, 900) + ')' : ''}`, !no.length && Object.keys(TEST).length === 25);
  check('algorithmes : égalités des cours', !V.sums(L).length, V.sums(L).join(' ; '));
  check('algorithmes : leçons, niveaux, ateliers, démonstrations', L.map(l => l.id + l.level).join() === 'sc16e,sc26e,sc36e,sc46e,sc56e' && L.every(l => l.pages.filter(p => p.t === 'build').length === 3 && l.pages.some(p => p.t === 'cahier')) && [2, 3].every(i => /démontrée/.test(plain(L[i].pages.find(p => p.k === 'proof').html))) && [0, 1, 4].every(i => !L[i].pages.some(p => p.k === 'proof')));
  // Ateliers et missions : simulateur indépendant (cartes F, L, R, A, E3… ; boucle { r, b })
  const flat = l => l.flatMap(c => (c.r ? rep(c.b, c.r) : [c])), size = l => l.reduce((n, c) => n + 1 + (c.r ? c.b.length : 0), 0), U = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const find = (t, k) => t.map.flatMap((r, y) => [...r].map((c, x) => [c, x, y])).filter(c => c[0] === k).map(c => c[1] + ',' + c[2]);
  const play = (t, l) => { let [x, y] = find(t, 'S')[0].split(',').map(Number), d = t.d === undefined ? 1 : t.d; const todo = new Set(find(t, '*')), bus = t.look === 'bus';
    for (const c of flat(l)) { if (c === 'A') { if (!todo.delete(x + ',' + y)) return false; continue; } if (c === 'L' || c === 'R') { d = (d + (c === 'R' ? 1 : 3)) % 4; continue; }
      const k = c === 'F' ? 1 : +c.slice(1), [a, b] = c === 'F' ? U[d] : U['NESO'.indexOf(c[0])]; for (let i = 0; i < k; i++) { x += a; y += b; const z = (t.map[y] || '')[x]; if (z === undefined || z === '#') return false; if (bus) todo.delete(x + ',' + y); } }
    return !todo.size && find(t, 'G')[0] === x + ',' + y; };
  const num = (v, l) => flat(l).reduce((n, c) => ({ '+': n + +c.slice(1), '−': n - c.slice(1), '×': n * c.slice(1) })[c[0]], v), want = t => (t.nth ? num(t.num, [{ r: t.nth - 1, b: t.sol[0].b }]) : t.goal), good = (t, l) => (t.num === undefined ? play(t, l) : num(t.num, l) === want(t));
  const uses = (t, l) => flat(l).every(c => t.cards.includes(c)) && (!l.some(c => c.r) || t.cards.includes('r')), fine = t => good(t, t.sol) && G.test(t, t.sol).ok && size(t.sol) <= t.max && uses(t, t.sol) && (!t.prog || (!good(t, t.prog) && !G.test(t, t.prog).ok && size(t.prog) <= t.max));
  const tasks = L.flatMap(l => l.pages.filter(p => p.t === 'build').flatMap(p => p.tasks.map(t => [l.id, t]))), ko = tasks.filter(([, t]) => !fine(t) || !fine(G.flip(t))).map(([id, t]) => id + ' ' + t.say);
  check('ateliers : chaque solution marche, chaque programme à corriger échoue', tasks.length >= 30 && !ko.length, ko.join(' ; '));
  const lost = []; G.LEVELS.forEach((_, n) => ['a', 'b', 't'].forEach(k => [false, true].forEach(f => { const t = G.level(n, k, f); if (!fine(t)) lost.push(n + 1 + k + f); }))); check('jeu « L’expédition » : huit missions possibles dans les trois lieux', G.LEVELS.length === 8 && !lost.length, lost.join());
  // Plus court chemin sans boucle (parcours en largeur) : les missions « répéter » ont besoin de la boucle
  const best = t => { const s0 = find(t, 'S')[0].split(',').map(Number), all = find(t, '*'), goal = find(t, 'G')[0]; let F = [[...s0, t.d, 0]], seen = new Set([F[0].join()]); for (let n = 1; F.length; n++) { const N = []; for (const [x, y, d, m] of F) for (const c of 'FLRA') { let z; if (c === 'F') { const a = x + U[d][0], b = y + U[d][1], k = (t.map[b] || '')[a]; if (k === undefined || k === '#') continue; z = [a, b, d, m]; } else if (c === 'A') { const i = all.indexOf(x + ',' + y); if (i < 0 || m >> i & 1) continue; z = [x, y, d, m | 1 << i]; } else z = [x, y, (d + (c === 'R' ? 1 : 3)) % 4, m]; if (z[3] === (1 << all.length) - 1 && goal === z[0] + ',' + z[1]) return n; if (!seen.has(z.join())) { seen.add(z.join()); N.push(z); } } F = N; } return Infinity; };
  const len = G.LEVELS.map((l, n) => [best(G.level(n, 'a', false)), l.max]); check('jeu « L’expédition » : boucle utile à partir de la mission 6, inutile avant', len.every(([b, m], n) => (n < 5 ? b <= m : b > m)), JSON.stringify(len));
  // Réglages, sauvegarde, lexique
  { const s = T.Storage.migrate({ v: 23 }); check('algorithmes : ancienne sauvegarde complétée', s.algo && s.algo.lv === 0 && !!s.chapters.algo); }
  // Écrans : un atelier se joue jusqu'au bout, le jeu s'ouvre
  { const keep = UI.algoStill; UI.algoStill = () => true; const p = L[1].pages.findIndex(x => x.t === 'build'), pk = G.pick; G.pick = l => l[0]; UI.go('courseLesson', 'algo', 'sc2', p); const press = l => { const b = buttons().find(b => (b.attrs['aria-label'] || b.text).trim() === l && !b.disabled); if (b) b.onclick(); return !!b; }, next = () => buttons().filter(b => /Suivant/.test(b.text)).pop();
    const shut = next().disabled; let ok = press('▶ Lancer') && next().disabled; for (const c of L[1].pages[p].tasks[0].sol) ok = press('Ajouter la carte : ' + K.name(c)) && ok; ok = press('▶ Lancer') && ok; check('atelier : « Suivant » s’ouvre quand le programme marche', shut && ok && !next().disabled); G.pick = pk;
    UI.go('manipAlgoQuest', 'algo', 0); check('jeu « L’expédition » : menu des huit missions', buttons().filter(b => /choice/.test(b.className)).length === 8 && press('▶ Commencer') && press('Ajouter la carte : avancer')); UI.algoStill = keep; }
}
