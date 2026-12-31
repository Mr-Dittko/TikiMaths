/* ===== 2 · DATA/GÉNÉRATEUR « THALÈS » (4e : th1 à th4). Aucun DOM.
   Contenu : docs/contenu/CORRECTIONS_ANCIENS_LOTS.md. Modèles : a… et b… = pages « À toi », c… = questions ajoutées aux séries.
   Rédaction du propriétaire (28/12/2026) : « Les points A, M, B sont alignés. Les points A, N, C sont alignés. Les droites (MN) et (BC) sont parallèles. D'après le théorème de Thalès… » ; jamais « sécantes ».
   Le produit en croix s'écrit en un seul calcul (BC = 9 × 6,5 ÷ 5), jamais d'équation.
   Dessins : { m: 'draw', thal: { n: [sommet commun S, P1, P2 (petit triangle), G1, G2 (grand triangle)], g: [SG1, SG2, G1G2] longueurs du grand triangle, k réduction (SP1 ÷ SG1), k2 (SP2 ÷ SG2, si les droites ne sont pas parallèles), test: true (on ne dit pas si elles le sont),
   d direction en degrés, s sens (1 ou −1), len: { p1, p2, p3, g1, g2, g3, r1, r2 (morceaux [P1G1] et [P2G2]) } textes des longueurs, fly: true = papillon (P1, S, G1 alignés), half: true = petit triangle après le demi-tour (n[5], n[6]), code: true = angles droits en P1 et G1 ('g' : en G1 seulement), mark: true = couleurs et traits des côtés correspondants, h hauteur du cadre } }
   { m: 'draw', areas: 1 | 2 | 3 } = démonstration par les aires. */
const ThalKit = {
  _p(a) { return LitKit._p(a); }, _v(v) { return LitKit._v(v); },
  // [petit triangle], [grand triangle] : côté 1, côté 2, côté en face du sommet commun (configurations 3, 5, 6, 8, 9 et 10 du découpage)
  CONF: [[[3.5, 4.5, 6], [7, 9, 12]], [[5, 6, 7.5], [8, 9.6, 12]], [[4, 8, 10], [5, 10, 12.5]], [[2.4, 3.2, 4], [7.2, 9.6, 12]], [[5, 7.5, 9], [6, 9, 10.8]], [[2.5, 3.5, 4.5], [6, 8.4, 10.8]]],
  NAMES: ['AMNBC', 'EHKFG', 'PSTQR', 'DLMEF', 'KRSLM', 'RUVST', 'FMNGH', 'CJKDE'],

  // ---------- dessins ----------
  fig(o) { return { m: 'draw', thal: { k: 0.55, d: 90, s: 1, ...o } }; },
  // Géométrie du dessin dans le cadre : points, noms, longueurs et cotes, à l'échelle, sans chevauchement (`clash` = nombre de textes gênés)
  layout(t) {
    const W = 300, H = t.h || 170, [a, b, c] = t.g, rad = v => v * Math.PI / 180, y = t.fly ? -1 : 1, ang = Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI;
    const at = (l, d) => [l * Math.cos(rad(d)), l * Math.sin(rad(d))], G1 = at(a, t.d - t.s * ang / 2), G2 = at(b, t.d + t.s * ang / 2), raw = [[0, 0], G1.map(v => v * t.k * y), G2.map(v => v * (t.k2 || t.k) * y), G1, G2];
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], cen = raw[0].map((_, i) => (G1[i] + G2[i]) / 3), cenP = raw[0].map((_, i) => (raw[1][i] + raw[2][i]) / 3), L = t.len || {};
    // normale d'un segment, tournée à l'opposé du point `from`
    const out = (p, q, from) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, m = mid(p, q); let n = [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; if (n[0] * (from[0] - m[0]) + n[1] * (from[1] - m[1]) > 0) n = n.map(v => -v); return n; };
    const size = s => [String(s).length * 4.2 + 1, 8], reach = (n, s) => { const [w, h] = size(s); return Math.abs(n[0]) * w + Math.abs(n[1]) * h; }, add = (p, n, d) => [p[0] + n[0] * d, p[1] + n[1] * d];
    const build = (z, flip) => {
      const p = raw.map(q => q.map(v => v * z)), g = cen.map(v => v * z), names = [], texts = [], dims = [];
      if (t.half) p.push(p[1].map(v => -v), p[2].map(v => -v));   // image du petit triangle par le demi-tour
      const outward = i => { const l = Math.hypot(p[i][0] - g[0], p[i][1] - g[1]) || 1; return [(p[i][0] - g[0]) / l, (p[i][1] - g[1]) / l]; };
      if (t.fly) {   // papillon : une longueur le long de chaque côté, sommet commun sur le côté libre
        const gp = cenP.map(v => v * z), side = rad(t.d + (flip ? -90 : 90)), away = (q, w) => { const l = Math.hypot(q[0] - w[0], q[1] - w[1]) || 1; return [(q[0] - w[0]) / l, (q[1] - w[1]) / l]; };
        names.push({ i: 0, at: [Math.cos(side) * 17, Math.sin(side) * 17] }); [1, 2].forEach(i => names.push({ i, at: add(p[i], away(p[i], gp), 13) })); [3, 4].forEach(i => names.push({ i, at: add(p[i], outward(i), 13) }));
        if (t.half) [5, 6].forEach(i => names.push({ i, at: add(p[i], out(p[0], p[i], g), 14) }));
        [[0, 1, L.p1, gp], [0, 2, L.p2, gp], [0, 3, L.g1, g], [0, 4, L.g2, g], [1, 2, L.p3, p[0]], [3, 4, L.g3, p[0]]].forEach(([i, j, s, w]) => { if (s) { const n = out(p[i], p[j], w); texts.push({ s, at: add(mid(p[i], p[j]), n, 6 + reach(n, s)) }); } });
      } else {
      [0, 3, 4].forEach(i => names.push({ i, at: add(p[i], outward(i), 13) }));
      [[1, 3, L.p1, L.g1, L.r1], [2, 4, L.p2, L.g2, L.r2]].forEach(([i, j, small, big, rest]) => {
        const n = out(p[0], p[j], g); names.push({ i, at: add(p[i], n, 13) }); let far = 24;
        if (small) { const d = 6 + reach(n, small); texts.push({ s: small, at: add(mid(p[0], p[i]), n, d) }); far = Math.max(far, d + reach(n, small) + (big ? reach(n, big) : 0) + 3); }
        if (rest) { const d = 6 + reach(n, rest); texts.push({ s: rest, at: add(mid(p[i], p[j]), n, d) }); far = Math.max(far, d + reach(n, rest) + (big ? reach(n, big) : 0) + 3); }   // morceau [P1G1]
        if (big) { const q = [add(p[0], n, far), add(p[j], n, far)]; dims.push([...q, n]); texts.push({ s: big, at: mid(...q), dim: dims.length - 1 }); }
      });
      if (L.p3) { const n = out(p[1], p[2], p[0]), m = flip ? n : n.map(v => -v); texts.push({ s: L.p3, at: add(mid(p[1], p[2]), m, 6 + reach(m, L.p3)) }); }
      if (L.g3) { const n = out(p[3], p[4], p[0]); texts.push({ s: L.g3, at: add(mid(p[3], p[4]), n, 6 + reach(n, L.g3)) }); }
      }
      const box = (q, w, h) => [q[0] - w, q[1] - h, q[0] + w, q[1] + h], boxes = [...names.map(x => ({ b: box(x.at, 6, 8) })), ...texts.map(x => ({ b: box(x.at, ...size(x.s)), dim: x.dim }))];
      const xs = [...boxes.flatMap(x => [x.b[0], x.b[2]]), ...p.map(q => q[0]), ...dims.flatMap(q => [q[0][0], q[1][0]])], ys = [...boxes.flatMap(x => [x.b[1], x.b[3]]), ...p.map(q => q[1]), ...dims.flatMap(q => [q[0][1], q[1][1]])];
      return { p, names, texts, dims, boxes, lo: [Math.min(...xs), Math.min(...ys)], hi: [Math.max(...xs), Math.max(...ys)] };
    };
    const fits = r => r.hi[0] - r.lo[0] <= W - 6 && r.hi[1] - r.lo[1] <= H - 6;
    const solve = flip => {
      let lo = 0.5, hi = 60; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (fits(build(m, flip))) lo = m; else hi = m; }
      const r = build(lo, flip), cut = (b, p, q) => { for (let i = 0; i <= 40; i++) { const x = p[0] + (q[0] - p[0]) * i / 40, y = p[1] + (q[1] - p[1]) * i / 40; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return true; } return false; };
      const segs = [[r.p[t.fly ? 1 : 0], r.p[3]], [r.p[t.fly ? 2 : 0], r.p[4]], [r.p[1], r.p[2]], [r.p[3], r.p[4]]]; let clash = 0;
      r.boxes.forEach((x, i) => { r.boxes.slice(i + 1).forEach(y => { if (x.b[0] < y.b[2] && y.b[0] < x.b[2] && x.b[1] < y.b[3] && y.b[1] < x.b[3]) clash++; }); segs.forEach(s => { if (cut(x.b, ...s)) clash++; }); r.dims.forEach((d, k) => { if (k !== x.dim && cut(x.b, d[0], d[1])) clash++; }); });
      const dx = W / 2 - (r.lo[0] + r.hi[0]) / 2, dy = H / 2 - (r.lo[1] + r.hi[1]) / 2, mv = q => [q[0] + dx, q[1] + dy];
      return { W, H, z: lo, clash, p: r.p.map(mv), names: r.names.map(x => ({ ...x, at: mv(x.at) })), texts: r.texts.map(x => ({ ...x, at: mv(x.at), size: size(x.s) })), dims: r.dims.map(([q, w]) => [mv(q), mv(w)]) };
    };
    const one = solve(false); if (!(L.p3 || t.fly) || !one.clash) return one;
    const two = solve(true); return two.clash < one.clash ? two : one;
  },
  // Position au hasard parmi celles où tous les textes sont lisibles et le dessin assez grand
  _seen: {},
  turn(o) {
    const key = JSON.stringify([o.g, o.k, o.k2, o.len, o.h, o.fly, o.code]);
    if (!this._seen[key]) { const all = []; for (let d = 0; d < 360; d += 15) for (const s of [1, -1]) { const t = { ...o, d, s }, r = this.layout(t); all.push({ d, s, z: r.z, clash: r.clash }); }
      const low = Math.min(...all.map(x => x.clash)), ok = all.filter(x => x.clash === low), top = Math.max(...ok.map(x => x.z)); this._seen[key] = ok.filter(x => x.z >= 0.72 * top); }
    const { d, s } = this._p(this._seen[key]); return this.fig({ ...o, d, s });
  },
  // Description du dessin (lecteur d'écran, relecture)
  figText(f) {
    if (f.areas) return ['', 'Triangle ABC, M sur [AB], N sur [AC]. Les triangles BMN et CMN sont coloriés : ils ont la même base [MN].', 'Triangle ABC, M sur [AB], N sur [AC]. Hauteur issue de N sur la droite (AB) et hauteur issue de M sur la droite (AC).', 'Triangle ABC, M sur [AB], N sur [AC]. Les triangles ABN et ACM sont coloriés : ils ont la même aire.'][f.areas];
    if (f.ombre) { const o = f.ombre; return `Sol horizontal, points A, M, B alignés. Bâton vertical [MN], objet vertical [BC]. Les points A, N, C sont alignés. AM : ${o.a}.${o.m ? ` MB : ${o.m}.` : ''}${o.b ? ` AB : ${o.b}.` : ''} MN : ${o.c}. BC : ${o.d === '?' ? 'longueur à trouver' : o.d}.`; }
    const t = f.thal, [S, A, B, C, D] = t.n, l = t.len || {}, N = { p1: S + A, g1: S + C, p2: S + B, g2: S + D, p3: A + B, g3: C + D, r1: A + C, r2: B + D };
    const right = t.code ? ` Angle droit en ${t.code === 'g' ? '' : A + ' et en '}${C}.` : '';
    return `${t.fly ? `Papillon de sommet commun ${S}. Triangles ${S}${A}${B} et ${S}${C}${D}. Les points ${A}, ${S}, ${C} sont alignés. Les points ${B}, ${S}, ${D} sont alignés.` : `Triangle ${S}${C}${D}. ${A} est sur [${S}${C}] et ${B} est sur [${S}${D}].`}${right}${t.k2 && !t.test ? ` Les droites (${A}${B}) et (${C}${D}) ne sont pas parallèles.` : ''}${Object.keys(N).filter(k => l[k]).map(k => ` ${N[k]} : ${l[k] === '?' ? 'longueur à trouver' : l[k]}.`).join('')}`;
  },
  // Tableau de Thalès : n = noms, cols = [[petit, grand]…] ; x = cases mises en valeur (numéros 0, 1… en ligne 1, puis en ligne 2) ; styles c1, c2, c3 = paires de côtés
  tab(n, cols, x = [], st = []) {
    const [S, A, B, C, D] = n, cell = (r, i) => `<td class="${[st[i] ? 'c' + st[i] : '', x.includes(r * cols.length + i) ? 'hit' : ''].join(' ').trim()}">${cols[i][r]}</td>`;
    return `<table class="thtab">${[`${S}${A}${B}`, `${S}${C}${D}`].map((T, r) => `<tr><th scope="row">Triangle ${T} </th>${cols.map((_, i) => cell(r, i)).join(' ')}</tr>`).join('')}</table>`;
  },

  // ---------- outils ----------
  _names() { return [...this._p(this.NAMES)]; },
  _N([S, A, B, C, D]) { return { p: [S + A, S + B, A + B], g: [S + C, S + D, C + D], rest: [A + C, B + D] }; },
  align([S, A, B, C, D]) { return `Les points ${S}, ${A}, ${C} et ${S}, ${B}, ${D} sont alignés.`; },
  para([, A, B, C, D]) { return `Les droites (${A}${B}) et (${C}${D}) sont parallèles.`; },
  given(n) { return `${this.align(n)} ${this.para(n)}`; },
  // Configuration au hasard et deux colonnes i < j dont les quatre longueurs sont différentes (petit triangle trop petit : ses deux longueurs se toucheraient au sommet)
  _pair() { for (;;) { const [p, g] = this._p(this.CONF), [i, j] = this._p([[0, 1], [0, 2], [1, 2]]); const k = p[0] / g[0]; if (k < 0.4 && j === 1) continue; if (new Set([p[i], p[j], g[i], g[j]]).size === 4) return { p, g, i, j, k }; } },
  // Longueur cherchée : `big` = dans le grand triangle, `c` = colonne cherchée (i ou j). r = m × q ÷ d ; add, bad et mix = erreurs habituelles
  _find() {
    const o = this._pair(), big = this._p([true, true, false]), c = this._p([o.i, o.j]), e = c === o.i ? o.j : o.i, { p, g } = o;
    const m = big ? g[e] : p[e], q = big ? p[c] : g[c], d = big ? p[e] : g[e], r = big ? g[c] : p[c], add = LitKit._r(q + m - d);
    return { ...o, big, c, e, m, q, d, r, wrongs: [add, q * d / m, m * d / q].map(v => Math.round(v * 10 + 1e-9) / 10).filter(v => v > 0) };
  },
  _calc(o) { return `${this._v(o.m)} × ${this._v(o.q)} ÷ ${this._v(o.d)}`; },
  _cells(n, o, letters) { const N = this._N(n), T = (row, vals, i, big) => (o.c === i && o.big === big ? `${row[i]}\u00a0?` : letters ? row[i] : `${row[i]}\u00a0=\u00a0${this._v(vals[i])}`); return [o.i, o.j].map(i => [T(N.p, o.p, i, false), T(N.g, o.g, i, true)]); },
  _len(o) { const L = {}; for (const i of [o.i, o.j]) { L['p' + (i + 1)] = !o.big && o.c === i ? '?' : `${this._v(o.p[i])} cm`; L['g' + (i + 1)] = o.big && o.c === i ? '?' : `${this._v(o.g[i])} cm`; } return L; },
  _num(prompt, o, explain) { const q = EqKit._num(prompt, o.r, o.wrongs, explain, 'cm'); q.write.note = 'Multiplie en diagonale, puis divise par le troisième nombre.'; return q; },

  // ---------- th1 : côtés correspondants ----------
  _plain(n, no) { const [p, g] = this._p(this.CONF), k = this._p([0.45, 0.55, 0.65]); return this.turn({ n, g, k, ...(no ? { k2: k + (k > 0.5 ? -0.3 : 0.35) } : {}) }); },
  a1() {
    const n = this._names(), { p, g, rest } = this._N(n), j = this._p([0, 1, 2]), b = x => `[${x}]`, wrongs = j === 2 ? [g[0], g[1], rest[0]] : [g[1 - j], rest[j], g[2]];
    const why = j === 2 ? `Ces deux côtés sont en face du sommet commun ${n[0]}.` : `Les points ${n[0]}, ${n[1 + j]} et ${n[3 + j]} sont alignés : les deux côtés partent de ${n[0]} sur la même droite.`;
    return { ...LitKit._q(`Quel côté du grand triangle correspond au côté ${b(p[j])} ?`, b(g[j]), wrongs.map(b), `${b(p[j])} correspond à ${b(g[j])}. ${why}`), figure: this._plain(n) };
  },
  b1() {
    const n = this._names(), { p, g, rest } = this._N(n), v = this._p([0, 1, 2]), u = this._p([0, 1]), says = (x, y) => `[${x}] correspond à [${y}]`, top = `Le sommet commun est ${n[0]}`;
    const [bad, good, why] = [[`[${rest[u]}] est un côté du grand triangle`, [top, says(p[u], g[u]), says(p[2], g[2])], `Le côté entier du grand triangle est [${g[u]}].`],
      [says(p[u], g[1 - u]), [top, says(p[1 - u], g[1 - u]), says(p[2], g[2])], `[${p[u]}] est sur la même droite que [${g[u]}].`],
      [says(p[2], g[u]), [top, says(p[u], g[u]), says(p[1 - u], g[1 - u])], `[${p[2]}] correspond à [${g[2]}] : ces côtés sont en face de ${n[0]}.`]][v];
    return { ...LitKit._q('Quelle affirmation est fausse ?', bad, good, why), figure: this._plain(n) };
  },
  c1() {
    const n = this._names(), { p, g, rest } = this._N(n), j = this._p([0, 1, 2]), b = x => `[${x}]`, [S, A, B, C, D] = n;
    return LitKit._q(`Dans le triangle ${S}${C}${D}, ${A} est sur [${S}${C}] et ${B} est sur [${S}${D}]. Quel côté du petit triangle correspond à ${b(g[j])} ?<br><small>✏️ Fais une figure à main levée pour t’aider.</small>`, b(p[j]), [...p.filter((_, i) => i !== j), rest[j === 1 ? 1 : 0]].map(b), j === 2 ? `[${p[2]}] et [${g[2]}] sont en face du sommet commun ${S}.` : `[${p[j]}] et [${g[j]}] partent de ${S} sur la même droite.`);
  },

  // ---------- th2 : tableau de Thalès ----------
  _rows([a, c], [b, d]) { const v = x => this._v(x); return `Ligne 1 : ${v(a)} et ${v(c)}\nLigne 2 : ${v(b)} et ${v(d)}`; },
  a2() {
    const n = this._names(), o = this._pair(), { p, g, i, j, k } = o, a = p[i], c = p[j], b = g[i], d = g[j], N = this._N(n);
    const q = LitKit._q(`${this.given(n)} Quel tableau de Thalès est correct ?`, this._rows([a, c], [b, d]), [this._rows([a, d], [b, c]), this._rows([a, c], [d, b]), this._rows([a, c], [LitKit._r(b - a), d])],
      `Ligne 1 : ${N.p[i]} et ${N.p[j]}, dans le petit triangle. En dessous : ${N.g[i]} et ${N.g[j]}, les côtés correspondants.`);
    q.figure = this.turn({ n, g, k, len: this._len({ ...o, c: -1 }) }); return q;
  },
  b2() {
    const n = this._names(), v = this._p(['oui', 'non', 'rien']), [, A, B, C, D] = n, L = `(${A}${B}) et (${C}${D})`;
    const [text, right, wrongs, why] = { oui: [this.para(n), 'Oui : les points sont alignés et les droites sont parallèles', ['Non : il faut un triangle rectangle', 'Non : il faut connaître les trois côtés', 'Non : les triangles n’ont pas la même taille'], `Les conditions sont réunies : points alignés, droites ${L} parallèles.`],
      non: [`Les droites ${L} ne sont pas parallèles.`, 'Non : les droites ne sont pas parallèles', ['Oui : les points sont alignés', 'Oui : les triangles ont un sommet commun', 'Non : il faut un triangle rectangle'], `Il faut des points alignés et des droites parallèles. Ici, ${L} ne sont pas parallèles.`],
      rien: ['', 'Non : on ne sait pas si les droites sont parallèles', ['Oui : les droites ont l’air parallèles', 'Oui : les points sont alignés', 'Non : il faut un triangle rectangle'], `L’énoncé ne dit rien sur les droites ${L}. Une figure ne prouve rien.`] }[v];
    return { ...LitKit._q(`${this.align(n)} ${text} Peut-on utiliser le théorème de Thalès ?`, right, wrongs, why), figure: this._plain(n, v === 'non') };
  },
  c2() {
    const n = this._names(), { p, g, rest } = this._N(n), j = this._p([0, 1, 2]);
    return LitKit._q(`${this.given(n)} On range les longueurs dans le tableau de Thalès, avec le petit triangle en ligne 1. Quelle longueur place-t-on sous ${p[j]} ?`, g[j], j === 2 ? [g[0], g[1], rest[1]] : [rest[j], g[1 - j], g[2]], `Sous un côté du petit triangle, on place le côté correspondant du grand triangle : ${g[j]}.`);
  },

  // ---------- th3 : calculer avec le tableau ----------
  a3() {
    const n = this._names(), o = this._find(), N = this._N(n), X = (o.big ? N.g : N.p)[o.c];
    return this._num(`${this.given(n)} Voici le tableau de Thalès (en cm). Combien mesure ${X} ?${this.tab(n, this._cells(n, o))}`, o, `D’après le théorème de Thalès, c’est un tableau de proportionnalité. ${X} = ${this._calc(o)} = ${this._v(o.r)}`);
  },
  b3() {
    const n = this._names(), o = this._find(), N = this._N(n), X = (o.big ? N.g : N.p)[o.c], line = `${X} = ${this._calc(o)} = ${this._v(o.r)}`;
    const q = this._num(`${this.given(n)} Combien mesure ${X} ?`, o, `D’après le théorème de Thalès, le tableau est un tableau de proportionnalité. ${line}.`), W = 'Pourquoi le tableau de Thalès est-il un tableau de proportionnalité ?';
    q.figure = this.turn({ n, g: o.g, k: o.k, len: this._len(o) });
    const s = LitKit._q('', 'Points alignés et droites parallèles', ['Points alignés seulement', 'Un sommet commun', 'Trois longueurs connues'], '');
    q.subs = [{ t: W, choices: s.choices, right: s.answerIndex, e: `${this.given(n)} C’est le théorème de Thalès.` }, { t: `Combien mesure ${X} ?`, choices: q.choices, right: q.answerIndex, e: `${line}.`, write: q.write }];
    return q;
  },
  c3() {
    const n = this._names(), o = this._find(), N = this._N(n), X = (o.big ? N.g : N.p)[o.c], v = x => this._v(x), { m, q, d } = o;
    return LitKit._q(`${this.given(n)} Voici le tableau de Thalès (longueurs en cm). Quel calcul donne ${X} ?${this.tab(n, this._cells(n, o))}`, this._calc(o), [`${v(q)} × ${v(d)} ÷ ${v(m)}`, `${v(m)} × ${v(d)} ÷ ${v(q)}`, `${v(m)} + ${v(q)} − ${v(d)}`], `${v(m)} et ${v(q)} sont en diagonale : on les multiplie, puis on divise par ${v(d)}.`);
  },

  // ---------- th4 : écriture en fractions ----------
  _eq(l) { return l.map(([x, y]) => `⟦${x}|${y}⟧`).join(' = '); },
  a4() {
    const n = this._names(), { p, g, rest } = this._N(n), o = this._p([[0, 1, 2], [1, 0, 2], [2, 0, 1], [0, 2, 1]]), flip = o[1], cols = p.map((x, i) => [x, g[i]]), E = l => this._eq(o.map(i => l[i]));
    return LitKit._q(`${this.given(n)} D’après le théorème de Thalès, quelle égalité est juste ?`, E(cols), [E(cols.map((c, i) => (i === flip ? [c[1], c[0]] : c))), E([[p[0], rest[0]], [p[1], rest[1]], cols[2]]), E([[p[0], g[1]], [p[1], g[0]], cols[2]])],
      'Dans chaque fraction : un côté du petit triangle au numérateur, le côté correspondant du grand triangle au dénominateur.');
  },
  // Égalité de deux fractions : avec les lettres, puis avec les nombres
  _two(n, o) { const N = this._N(n), X = (o.big ? N.g : N.p)[o.c], val = (vals, i, big) => (o.c === i && o.big === big ? X : this._v(vals[i])), l = [o.e, o.c]; return { X, letters: this._eq(l.map(i => [N.p[i], N.g[i]])), nums: this._eq(l.map(i => [val(o.p, i, false), val(o.g, i, true)])) }; },
  b4() {
    const n = this._names(), o = this._find(), { X, letters, nums } = this._two(n, o);
    return this._num(`${this.given(n)} D’après le théorème de Thalès :<br>${letters}<br>${nums}<br>Combien mesure ${X}, en cm ?`, o, `${X} = ${this._calc(o)} = ${this._v(o.r)}.`);
  },
  c4() {
    const n = this._names(), o = this._find(), { X, nums } = this._two(n, o), v = x => this._v(x), { m, q, d } = o;
    return LitKit._q(`D’après le théorème de Thalès, on a écrit :<br>${nums}<br>Quel calcul donne ${X} ?`, this._calc(o), [`${v(q)} × ${v(d)} ÷ ${v(m)}`, `${v(m)} × ${v(d)} ÷ ${v(q)}`, `${v(m)} + ${v(q)} − ${v(d)}`], `${v(m)} et ${v(q)} sont en diagonale : on les multiplie, puis on divise par ${v(d)}.`);
  },

  question(kind, o) {
    const q = this[kind](o || {}), tie = s => PythKit.tie(s), ch = t => String(t).replace(/ (?=[=≠÷×]|cm|m$)|(?<=[=≠÷×]) /g, '\u00a0');
    q.key = `Q:${q.prompt}${q.figure ? JSON.stringify(q.figure) : ''}${/\d/.test(q.prompt) || q.figure ? '' : q.choices[q.answerIndex]}`; if (!/\d/.test(q.prompt) && !q.figure) q.sig = '|' + q.choices[q.answerIndex]; if (q.figure) q.sig = '|' + (q.figure.thal ? q.figure.thal.n.join('') : JSON.stringify(q.figure.ombre)) + q.choices[q.answerIndex];
    for (const k of ['prompt', 'explain']) q[k] = tie(q[k]);
    q.choices = q.choices.map(ch);
    for (const w of [q.write, ...(q.subs || []).map(s => s.write)]) if (w && w.mode === 'num') w.pos = true;   // une longueur : pas de touche « − »
    for (const s of q.subs || []) { s.choices = s.choices.map(ch); s.t = tie(s.t); s.e = tie(s.e); }
    return q;
  }
};
for (const kind of ['a1', 'b1', 'c1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3', 'a4', 'b4', 'c4']) ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'thales', make() { return ThalKit.question(kind); } });
