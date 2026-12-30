/* ===== 2 · DATA JEU « OUVRE L'ANGLE » (6e) : ouvrir un angle à l'œil, puis comparer avec le rapporteur. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const OpenGames = {
  // Une manche par ligne de CONFIG.ANG_GAMES.OPEN : [mesures possibles] ; le côté fixe va à droite ou à gauche ; départ loin de la cible
  rounds() { const C = CONFIG.ANG_GAMES; let last = 0; return C.OPEN.map(l => { const goal = LitKit._p(l.filter(v => v !== last)), from = LitKit._p(C.FROM.filter(v => Math.abs(v - goal) >= 40)); last = goal; return { goal, from, side: LitKit._p(['R', 'L']) }; }); },
  move(v, d) { const C = CONFIG.ANG_GAMES; return Math.max(C.MIN, Math.min(C.MAX, v + d)); },
  check(t, v) {
    const gap = Math.abs(v - t.goal), ok = gap <= CONFIG.ANG_GAMES.NEAR, K = x => AngKit._kind(x), big = `Ton angle mesure ${v}°.`;
    if (ok) return { ok, gap, why: gap ? `${big} Écart : ${gap}°.` : `${big} C’est exactement la mesure demandée !` };
    if (K(v) !== K(t.goal)) return { ok, gap, why: `${big} Un angle de ${t.goal}° est ${K(t.goal)}, le tien est ${K(v)}.` };
    return { ok, gap, why: `${big} Il est ${v > t.goal ? 'trop ouvert' : 'trop fermé'} de ${gap}°.` };
  },
  help(t) { const g = t.goal, [n, r] = [[45, 'la moitié d’un angle droit, 45°'], [90, 'un angle droit, 90°'], [180, 'un angle plat, 180°']].sort((a, b) => Math.abs(a[0] - g) - Math.abs(b[0] - g))[0]; return `Imagine ${r}. L’angle demandé est ${g > n ? 'plus ouvert' : 'plus fermé'}.`; }
};

/* ===== 2 · DATA JEU « TROIS BAGUETTES » (5e) : choisir trois baguettes parmi cinq, qui forment un triangle ou non. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const StickGames = {
  sort: l => [...l].sort((a, b) => a - b),
  // 'yes' : un triangle ; 'short' : trop court ; 'flat' : points alignés
  kind(l) { const [a, b, c] = this.sort(l); return a + b > c ? 'yes' : a + b < c ? 'short' : 'flat'; },
  trios: l => l.flatMap((a, i) => l.slice(i + 1).flatMap((b, j) => l.slice(i + j + 2).map(c => [a, b, c]))),
  // Une manche par but de CONFIG.ANG_GAMES.STICKS ; cinq longueurs différentes, avec au moins MIN_OK bonnes réponses et autant de mauvaises
  rounds() { const C = CONFIG.ANG_GAMES; return C.STICKS.map(goal => { for (;;) { const l = LitKit._mix(Array.from({ length: C.STICK_MAX - C.STICK_MIN + 1 }, (_, i) => C.STICK_MIN + i)).slice(0, 5), ok = this.trios(l).filter(t => this.good(goal, t)).length; if (ok >= C.STICK_OK && 10 - ok >= C.STICK_OK) return { goal, list: this.sort(l) }; } }); },
  good(goal, l) { return (this.kind(l) === 'yes') === (goal === 'yes'); },
  check(t, l) { const [a, b, c] = this.sort(l), k = this.kind(l), s = `${a} + ${b} = ${a + b}`; return { ok: this.good(t.goal, l), k, why: { yes: `${s}, c’est plus que ${c}. Les arcs se coupent : c’est un triangle.`, short: `${s}, c’est moins que ${c}. C’est trop court : pas de triangle.`, flat: `${s}, c’est égal à ${c}. Les points sont alignés : pas de triangle.` }[k] }; },
  help: t => (t.goal === 'yes' ? 'Ajoute les deux plus petites longueurs. Leur somme doit dépasser la plus grande.' : 'Prends une grande baguette et deux petites. Ajoute les deux petites, puis compare.')
};

/* ===== 2 · DATA JEU « LE QUATRIÈME SOMMET » (5e) : sur un quadrillage, placer le point qui termine un quadrilatère. Tout point exact est accepté. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const CornerGames = {
  NAME: { par: 'un parallélogramme', rec: 'un rectangle', los: 'un losange', car: 'un carré' },
  // Parallélogramme formé par trois points P et un point D : les trois diagonales possibles partant de D ; null si aucun
  shape(P, D) {
    const flat = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) < 1e-9; if (flat) return null;
    for (const [i, j, k] of [[0, 1, 2], [1, 0, 2], [2, 0, 1]]) if (P[i][0] + D[0] === P[j][0] + P[k][0] && P[i][1] + D[1] === P[j][1] + P[k][1]) { const u = [D[0] - P[i][0], D[1] - P[i][1]], v = [P[k][0] - P[j][0], P[k][1] - P[j][1]]; return { order: [P[i], P[j], D, P[k]], same: u[0] ** 2 + u[1] ** 2 === v[0] ** 2 + v[1] ** 2, perp: u[0] * v[0] + u[1] * v[1] === 0 }; }
    return null;
  },
  good(goal, s) { return !!s && (goal === 'par' || (goal === 'rec' ? s.same : goal === 'los' ? s.perp : s.same && s.perp)); },
  spots() { const C = CONFIG.ANG_GAMES; return Array.from({ length: C.GRID_H * C.GRID_W }, (_, i) => [i % C.GRID_W, Math.floor(i / C.GRID_W)]); },
  // Une manche par but de CONFIG.ANG_GAMES.CORNERS. La figure n'est pas posée à plat (sauf une fois sur trois), et n'est pas plus particulière que demandé
  rounds() {
    const C = CONFIG.ANG_GAMES, all = this.spots(), side = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); return C.CORNERS.map(goal => { const flat = Math.random() < 1 / 3; for (;;) {
      const P = LitKit._mix(all).slice(0, 3), ok = all.map(D => this.shape(P, D)).filter(s => this.good(goal, s)); if (!ok.length || Math.min(side(P[0], P[1]), side(P[1], P[2]), side(P[0], P[2])) < 2) continue;
      if (goal === 'par' && all.some(D => { const s = this.shape(P, D); return s && (s.same || s.perp); })) continue; if ((goal === 'rec' || goal === 'los') && ok[0].same && ok[0].perp) continue;
      const o = ok[0].order, area = Math.abs((o[1][0] - o[0][0]) * (o[3][1] - o[0][1]) - (o[1][1] - o[0][1]) * (o[3][0] - o[0][0])), level = o.some((p, i) => p[0] === o[(i + 1) % 4][0] || p[1] === o[(i + 1) % 4][1]); if (area < 5 || (level && !flat)) continue;
      return { goal, P };
    } });
  },
  check(t, D) {
    const s = this.shape(t.P, D), ok = this.good(t.goal, s), n = this.NAME[t.goal];
    if (!s) return { ok, s, why: 'Les diagonales n’ont pas le même milieu : ce n’est pas un parallélogramme.' };
    if (ok) return { ok, s, why: { par: 'Les diagonales ont le même milieu : c’est un parallélogramme.', rec: 'Diagonales de même milieu et de même longueur : c’est un rectangle.', los: 'Diagonales de même milieu et perpendiculaires : c’est un losange.', car: 'Même milieu, même longueur, angle droit : c’est un carré.' }[t.goal] };
    return { ok, s, why: `C’est un parallélogramme, mais pas ${n} : ses diagonales ${t.goal === 'los' || (t.goal === 'car' && s.same) ? 'ne sont pas perpendiculaires' : 'n’ont pas la même longueur'}.` };
  },
  help: { par: 'Choisis deux points : ce sera un côté. Refais le même déplacement à partir du troisième point.', rec: 'Cherche d’abord l’angle droit formé par les trois points.', los: 'Cherche d’abord deux côtés de même longueur, avec un sommet commun.', car: 'Cherche d’abord deux côtés égaux qui forment un angle droit.' }
};

/* ===== 2 · DATA JEU « ÉGAUX OU PAS ? » (4e) : deux triangles codés, choisir le cas d'égalité ou « on ne peut pas savoir » ; un contre-exemple apparaît ensuite. Aucun DOM ===== */
const TwinGames = {
  CASES: ['sss', 'sas', 'asa', 'no'],
  // Une manche par codage ; les deux codages qui ne suffisent pas y sont toujours
  rounds() { let l; do l = LitKit._mix(CONFIG.ANG_GAMES.TWINS); while (!['sss', 'sas', 'asa'].includes(l[0])); return l.map(c => ({ c, fig: AngKit._twins(c, { bh: 112 }).f })); },
  answer(t) { return AngKit.CASE[t.c] ? t.c : 'no'; },
  label(k) { return AngKit.CASE[k]; },
  check(t, k) { const ok = k === this.answer(t); return { ok, why: ok ? (k === 'no' ? AngKit.WHY[t.c] : `Ces triangles sont égaux. ${AngKit.WHY[t.c]}`) : k === 'no' ? 'Regarde encore : ce codage suffit.' : t.c === 'aaa' ? 'Aucune longueur n’est codée.' : t.c === 'ssa' && k === 'sas' ? 'Regarde bien l’angle : est-il formé par les deux côtés codés ?' : 'Compte les côtés codés, puis les angles codés.' }; },
  // Deux triangles différents qui ont pourtant ce codage
  counter(t) { return t.c === 'aaa' ? { fig: AngKit.small(), text: 'La preuve : ABC et AMN ont les mêmes angles, mais pas la même taille.' } : t.c === 'ssa' ? { fig: AngKit.swing(), text: 'La preuve : BC = BD et l’angle A est commun, mais ABC et ABD sont différents.' } : null; }
};

/* ===== 2 · DATA JEU « TROUVE LE SEMBLABLE » (3e) : cinq triangles, deux angles connus chacun ; toucher les deux qui sont semblables. Aucun DOM ; réglages : CONFIG.ANG_GAMES ===== */
const TwinShape = {
  all: t => [...t.know, 180 - t.know[0] - t.know[1]].sort((a, b) => a - b),
  same(a, b) { return this.all(a).join() === this.all(b).join(); },
  // Triangle dessiné avec ses vrais angles, tourné, dans un cadre de 100 × 70
  path([p, q], rot, k) { const r = Math.PI / 180, b = Math.sin(q * r) / Math.sin((p + q) * r), P = [[0, 0], [1, 0], [b * Math.cos(p * r), b * Math.sin(p * r)]].map(([x, y]) => [x * Math.cos(rot * r) - y * Math.sin(rot * r), x * Math.sin(rot * r) + y * Math.cos(rot * r)]), lo = i => Math.min(...P.map(z => z[i])), hi = i => Math.max(...P.map(z => z[i])), s = k * Math.min(92 / (hi(0) - lo(0)), 62 / (hi(1) - lo(1))); return 'M' + P.map(([x, y]) => `${(50 + s * (x - (lo(0) + hi(0)) / 2)).toFixed(1)} ${(35 + s * (y - (lo(1) + hi(1)) / 2)).toFixed(1)}`).join('L') + 'z'; },
  // Une manche : la paire ne montre jamais les deux mêmes mesures ; chaque piège partage un angle avec elle
  round() {
    for (;;) {
      const l = AngKit._mix(AngKit._three(30)), mk = know => ({ know: AngKit._mix(know), d: this.path(know, AngKit._int(0, 23) * 15, AngKit._p([0.72, 0.85, 1])) }), T = [mk([l[0], l[1]]), mk([l[1], l[2]])];
      for (let i = 0; i < 60 && T.length < 5; i++) { const b = mk(AngKit._bad25(l)); if (T.every(t => !this.same(t, b) && t.know.slice().sort().join() !== b.know.slice().sort().join())) T.push(b); }
      if (T.length === 5) return AngKit._mix(T);
    }
  },
  rounds() { return Array.from({ length: CONFIG.ANG_GAMES.ALIKE }, () => this.round()); },
  calc(t) { const [a, b] = t.know; return `180 − ${a} − ${b} = ${180 - a - b}`; },
  check(T, i, j) { const ok = this.same(T[i], T[j]), n = k => `Triangle ${k + 1} : ${this.calc(T[k])}.`; return { ok, why: `${n(i)} ${n(j)} ${ok ? `Les angles sont ${AngKit._list(this.all(T[i]))} dans les deux : ils sont semblables.` : 'Leurs trois angles ne sont pas les mêmes.'}` }; },
  help: 'Calcule le troisième angle de chaque triangle. Puis cherche deux triangles qui ont les trois mêmes angles.'
};
