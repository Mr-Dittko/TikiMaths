/* ===== 8 · UI MÉTHODES (rendu des schémas) : barres, diagrammes, tableaux, « couper la barre ».
   Fonctions de rendu HTML (texte généré par l'app, jamais saisi par l'élève) + alternative textuelle pour lecteur d'écran. ===== */
Object.assign(UI, {
  // --- Une barre (méthode de Singapour) : n parts ; `tap` = les parts se touchent ---
  // Alternative textuelle d'un schéma (lecteur d'écran) : « ? » devient « case à trouver »
  methodBarAlt(bar) {
    const L = (bar.labels || []).map(l => (l === '?' ? 'inconnu' : (l === '' || l == null ? 'vide' : l)));
    const t = bar.table;
    if (t) { const c = t.c; if (t.vertical) return `Tableau de proportionnalité. ${t.labels[0]} : ${L.slice(0, c).join(', ')}. ${t.labels[1]} : ${L.slice(c).join(', ')}. Opération de la ligne du haut vers la ligne du bas : ${(t.vops || []).filter(Boolean).join(', ')}.`; return `Tableau de proportionnalité. ${t.labels[0]} : ${L.slice(0, c).join(', ')}. ${t.labels[1]} : ${L.slice(c).join(', ')}.${t.ops && t.ops.length ? ` Opérations : ${t.ops.join(', ')}.` : ''}`; }
    if (bar.arrows) return bar.arrows.map(x => (Array.isArray(x) ? `${x[0]} correspond à ${x[1]}` : x === '=' ? 'donc' : `opération ${x}`)).join(', ') + '.';
    if (bar.scale) { const s = bar.scale; return `Échelle graphique : un segment de ${s.cm} cm représente ${s.label}. Longueur mesurée sur le dessin : ${s.measure} cm.`; }
    if (bar.story) return Stories.alt(bar.story);
    if (bar.geo) return AireKit.figText(bar);
    if (bar.pscale || bar.bag || bar.wheel || bar.pcards || bar.target || bar.venn || bar.pfreq) return ProbaKit.figText(bar);
    if (bar.stbars || bar.pie || bar.hist || bar.boxp) return StatKit.figText(bar);
    if (bar.cut || (bar.graph && (bar.graph.curves || bar.graph.names))) return FoncKit.figText(bar);
    if (bar.graph || bar.graphs) return [].concat(bar.graph || bar.graphs).map(g => g.marks ? `Droite passant par l’origine et par un point : abscisse ${g.guide[0]}, ordonnée ${g.guide[1]}.` : `Graphique${g.xl ? ` : ${g.yl} selon ${g.xl}` : ''}. ${g.lines.map(l => `Tracé passant par ${l.filter(p => Number.isInteger(p[0])).map(p => `(${p[0]} ; ${p[1]})`).join(', ')}`).join('. ')}${g.pts.length ? ` Points ${g.pts.map(p => `(${p[0]} ; ${p[1]})`).join(', ')}` : ''}${g.cross ? '. Barré : pas proportionnel' : ''}.`).join(' ');
    if (bar.sim) { const s = bar.sim, name = s.shape === 'tri' ? 'triangle' : 'rectangle'; return `Deux ${name}s : au départ ${s.from.join(' et ')}, à l’arrivée ${s.to.map(x => (x === '?' ? 'une longueur à trouver' : x)).join(' et ')}. Opération : ${s.op}.${s.no ? ' Barré : la forme est déformée.' : ''}`; }
    if (bar.axis) {
      const a = bar.axis, side = p => (p.x === 0 ? 'sur l’origine' : `à ${Math.round(Math.abs(p.x) / a.step * 10) / 10} intervalles à ${p.x < 0 ? 'gauche' : 'droite'} de 0`);
      return `Droite graduée, un intervalle vaut ${String(a.step).replace('.', ',')}. ${a.pts.map(p => `Point ${p.l} ${side(p)}.`).join(' ')}`;
    }
    if (bar.plane) return `Repère orthogonal. ${bar.plane.pts.map(p => `Point ${p.l} : ${Math.abs(p.x)} unités à ${p.x < 0 ? 'gauche' : 'droite'}, ${Math.abs(p.y)} unités ${p.y < 0 ? 'en dessous' : 'au-dessus'} de O.`).join(' ')}`;
    if (bar.line) {
      const l = bar.line, pts = l.points ? (l.points.length > 1 ? ` Points ${l.points.map(x => `${x.l} à la graduation ${x.i}`).join(', ')} après 0.` : ` Point ${l.points[0].l} à la graduation ${l.points[0].i} après 0.`) : (l.mark ? ` Point placé à ${l.mark}/${l.den}.` : '');
      if (l.half) return `Demi-droite de 0 à 1 avec le repère 0,5 au milieu. Points placés, de gauche à droite : ${l.points.map(x => x.l).join(', ')}.`;
      return `Demi-droite graduée de 0 à ${l.max}, chaque unité partagée en ${l.den} parts égales.${pts}`;
    }
    if (bar.seg) return `Segment [AB] de ${bar.seg.total} partagé en ${bar.seg.parts} parts égales.${bar.seg.arrow ? ` Flèche sur la graduation ${bar.seg.arrow} à partir de A.` : ''}`;
    if (bar.scale1 || bar.scale2 || bar.strips || bar.ray) return EqKit.figText(bar);
    if (bar.thal || bar.areas || bar.ombre) return ThalKit.figText(bar);
    if (bar.tri || bar.sq || bar.sides || bar.puz) return PythKit.figText(bar);
    if (bar.motif) { const m = bar.motif; return `Motif dessiné : ${[1, 2, 3].map(n => `étape ${n}, ${m.a * n + m.b} ${m.obj}`).join(' ; ')}.`; }
    if (bar.guide) return `Guide-âne : ${bar.guide.parts + 1} droites parallèles numérotées de 0 à ${bar.guide.parts}. Le segment [AB] de ${bar.guide.total} va de la droite 0 à la droite ${bar.guide.parts}.`;
    if (bar.cross) { const [a, b, c, d] = bar.cross; return `Produits en croix des fractions ${a} sur ${b} et ${c} sur ${d} : ${a} fois ${d} égale ${a * d}, et ${b} fois ${c} égale ${b * c}.`; }
    if (bar.squares) { const s = bar.squares; return `Carré coupé en ${s.cols} colonnes et ${s.rows} lignes : ${s.col} colonnes colorées, ${s.row} lignes hachurées, ${s.col * s.row} cases sur ${s.cols * s.rows} sont les deux à la fois.`; }
    if (bar.chart) return `Diagramme en barres, ${bar.n} barres : ${L.join(', ')}.${bar.chart.line ? ` Repère : ${bar.chart.line.label}.` : ''}`;
    return `Schéma en barre de ${bar.n} parties${bar.top ? ` (${String(bar.top).replace(/<[^>]*>/g, '')})` : ''} : ${L.join(', ')}. ${bar.lit.length} partie${bar.lit.length > 1 ? 's' : ''} colorée${bar.lit.length > 1 ? 's' : ''}.${bar.lit2 && bar.lit2.length ? ` ${bar.lit2.length} autre${bar.lit2.length > 1 ? 's' : ''} d’une seconde couleur.` : ''}`;
  },

  // Trois étapes d'un motif : une colonne fixe de b éléments, puis une colonne de a éléments par étape
  methodMotifHtml(bar) {
    const { a, b, square } = bar.motif, rows = Math.max(a, b);
    const one = (c, r) => (square ? `<rect x="${12 * c + 1}" y="${12 * (rows - 1 - r) + 1}" width="10" height="10"/>` : `<circle cx="${12 * c + 6}" cy="${12 * (rows - 1 - r) + 6}" r="4.5"/>`);
    const step = n => { let o = ''; for (let r = 0; r < b; r++) o += one(0, r); for (let c = 1; c <= n; c++) for (let r = 0; r < a; r++) o += one(c, r); return `<div><svg viewBox="0 0 ${12 * (n + 1)} ${12 * rows}" aria-hidden="true">${o}</svg><span>Étape ${n}</span></div>`; };
    return `<div class="mmotif">${[1, 2, 3].map(step).join('')}</div>`;
  },

  // Balance à un plateau : des caisses empilées (« ? » ou x), un poids rond facultatif, la masse totale sur l'écran
  methodScale1Html(s) {
    const per = s.n > 4 ? 3 : s.n > 2 ? 2 : s.n, rows = Math.ceil(s.n / per), B = 32, H = rows * B, top = Math.max(H, s.w ? 40 : 0) + 4, wide = per * B + (s.w ? 50 : 0), x0 = 110 - wide / 2;
    let o = '';
    for (let k = 0; k < s.n; k++) { const r = Math.floor(k / per), x = x0 + (k % per) * B, y = top - (r + 1) * B;
      o += `<rect class="ebox" x="${x + 1}" y="${y + 1}" width="${B - 2}" height="${B - 2}" rx="4"/><path class="eband" d="M${x + 1} ${y + 7}h${B - 2}M${x + 1} ${y + B - 7}h${B - 2}"/><text class="ebt" x="${x + B / 2}" y="${y + B / 2 + 5}">${s.name}</text>`; }
    if (s.w) { const cx = x0 + per * B + 28; o += `<circle class="ewt" cx="${cx}" cy="${top - 19}" r="18"/><text class="ewn" x="${cx}" y="${top - 14}">${String(s.w).replace('.', ',')}</text>`; }
    o += `<rect class="epl" x="36" y="${top}" width="148" height="7" rx="3.5"/><path class="ebody" d="M92 ${top + 7}h36v6h30a8 8 0 0 1 8 8v20h-112v-20a8 8 0 0 1 8 -8h30z"/><rect class="escr" x="68" y="${top + 17}" width="84" height="20" rx="4"/><text class="esn" x="110" y="${top + 32}">${s.total} kg</text>`;
    return `<svg class="escale" viewBox="30 0 160 ${top + 42}" aria-hidden="true">${o}</svg>`;
  },
  // Balance à deux plateaux (tilt : −1 penche à gauche, 1 à droite) : boîtes x et poids de chaque côté du fléau
  methodScale2Html(s) {
    const B = 27, T = 86, top = (s.l.n > 3 || s.r.n > 3 ? 28 : 44) - (s.tilt === undefined ? 0 : 8); let o = '';
    const lean = s.tilt || 0, side = (p, cx) => { o += `<g transform="translate(0 ${cx < 140 ? -8 * lean : 8 * lean})">`; const per = p.n > 3 ? 3 : p.n, wide = per * B + (p.w ? 38 : 0), x0 = cx - wide / 2;
      for (let k = 0; k < p.n; k++) { const x = x0 + (k % per) * B, y = T - (Math.floor(k / per) + 1) * B;
        o += `<rect class="ebox" x="${x + 1}" y="${y + 1}" width="${B - 2}" height="${B - 2}" rx="4"/><path class="eband" d="M${x + 1} ${y + 6}h${B - 2}M${x + 1} ${y + B - 6}h${B - 2}"/><text class="ebt" x="${x + B / 2}" y="${y + B / 2 + 5}">x</text>`; }
      if (p.w) { const x = x0 + per * B + 19; o += `<circle class="ewt" cx="${x}" cy="${T - 18}" r="17"/><text class="ewn" x="${x}" y="${T - 13}">${p.w}</text>`; }
      o += `<rect class="epl" x="${cx - 62}" y="${T}" width="124" height="6" rx="3"/><path class="ebody" d="M${cx - 3} ${T + 6}h6v12h-6z"/></g>`; };
    side(s.l, 66); side(s.r, 214);
    o += `<rect class="epl" x="60" y="${T + 16}" width="160" height="6" rx="3" transform="rotate(${6 * lean} 140 ${T + 19})"/><path class="ebody" d="M140 ${T + 14}l16 28h-32z"/>`;
    return `<svg class="escale two" viewBox="0 ${top} 280 ${T + 42 - top}" aria-hidden="true">${o}</svg>`;
  },
  // Solutions d'une inéquation : demi-droite en couleur, crochet tourné vers les solutions
  methodRayHtml({ v, right }) {
    const U = 34, X = k => 160 + k * U, Y = 24, s = right ? 1 : -1; let o = `<path class="erl" d="M4 ${Y}H312M306 ${Y - 5}l7 5l-7 5"/>`;
    for (let k = -4; k <= 4; k++) o += `<path class="erl" d="M${X(k)} ${Y - 5}v10"/><text class="est mid" x="${X(k)}" y="${Y + 28}">${String(v + k).replace('-', '−')}</text>`;
    return `<svg class="eray" viewBox="0 0 316 58" aria-hidden="true">${o}<path class="erg" d="M160 ${Y}H${right ? 304 : 4}"/><path class="erb" d="M${160 + 8 * s} ${Y - 14}H160V${Y + 14}H${160 + 8 * s}"/></svg>`;
  },
  // Triangle rectangle (Pythagore) : angle droit codé, noms, longueurs ; `pick` = côté touché dans le jeu, `arrow` = flèche de l'angle droit vers l'hypoténuse
  // Triangles emboîtés : c1 trait plein, c2 tirets, c3 pointillés = paires de côtés correspondants ; longueur d'un grand côté sur une cote
  methodThalHtml(t) {
    const r = ThalKit.layout(t), f = v => Math.round(v * 10) / 10, [S, A, B, C, D, H1, H2] = r.p, ln = (p, q, c) => `<line class="${c}" x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}"/>`, k = i => 'ths' + (t.mark ? ' ths' + i : ''), txt = (c, at, s) => `<text class="${c}" x="${f(at[0])}" y="${f(at[1] + 5)}">${s}</text>`;
    const dims = r.dims.map(([p, q]) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / l * 4, (q[0] - p[0]) / l * 4], tick = e => ln([e[0] - n[0], e[1] - n[1]], [e[0] + n[0], e[1] + n[1]], 'thd'); return ln(p, q, 'thd') + tick(p) + tick(q); }).join('');
    const sq = (p, q) => { const u = w => { const l = Math.hypot(w[0] - p[0], w[1] - p[1]) || 1; return [(w[0] - p[0]) / l * 8, (w[1] - p[1]) / l * 8]; }, a = u(S), b = u(q); return `<path class="pyc" d="M${f(p[0] + a[0])} ${f(p[1] + a[1])}L${f(p[0] + a[0] + b[0])} ${f(p[1] + a[1] + b[1])}L${f(p[0] + b[0])} ${f(p[1] + b[1])}"/>`; };
    return `<svg class="ptri pthal" viewBox="0 0 ${r.W} ${r.H}" aria-hidden="true"><path class="tha" d="M${[S, A, B].map(q => q.map(f).join(' ')).join('L')}Z"/>${ln(t.fly ? A : S, C, k(1))}${ln(t.fly ? B : S, D, k(2))}${H1 ? ln(H1, H2, 'ths ths3') : ''}${ln(A, B, k(3))}${ln(C, D, k(3))}${t.code ? (t.code === 'g' ? '' : sq(A, B)) + sq(C, D) : ''}${dims}${r.texts.map(x => txt('pyl thl', x.at, x.s)).join('')}${r.names.map(x => txt('pyn', x.at, t.n[x.i])).join('')}</svg>`;
  },
  // Bâton [MN] et objet [BC] verticaux, rayon de soleil (A, N, C), longueurs sur le sol
  methodOmbreHtml(o) {
    const A = 26, B = 252, G = o.h || 128, top = 14, M = A + (B - A) * o.r, N = G - (G - top) * o.r, f = v => Math.round(v * 10) / 10, ln = (a, b, c, d, k) => `<line class="${k}" x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}"/>`, tx = (k, x, y, s, an) => `<text class="${k}" x="${f(x)}" y="${f(y)}"${an ? ` style="text-anchor:${an}"` : ''}>${s}</text>`;
    const cote = (x, y, w, s) => ln(x, y, w, y, 'thd') + ln(x, y - 4, x, y + 4, 'thd') + ln(w, y - 4, w, y + 4, 'thd') + tx('pyl thl', (x + w) / 2, y + 5, s), sq = x => `<path class="pyc" d="M${f(x - 9)} ${G}V${G - 9}H${f(x)}"/>`;
    return `<svg class="ptri pthal" viewBox="0 0 300 ${G + (o.b && o.a ? 64 : 44)}" aria-hidden="true">${ln(8, G, 292, G, 'pyground')}${ln(A, G, B, top, 'pydash')}${ln(M, G, M, N, 'thobj')}${ln(B, G, B, top, 'thobj')}${sq(M)}${sq(B)}
      ${tx('pyn', A, G + 20, 'A')}${tx('pyn', M, G + 20, 'M')}${tx('pyn', B, G + 20, 'B')}${tx('pyn', M - 10, N - 6, 'N')}${tx('pyn', B - 13, top + 2, 'C')}${tx('pyl', M + 7, (G + N) / 2 + 5, o.c, 'start')}${tx('pyl', B + 8, (G + top) / 2 + 5, o.d, 'start')}
      ${o.a ? cote(A, G + 34, M, o.a) : ''}${o.m ? cote(M, G + 34, B, o.m) : ''}${o.b ? cote(A, G + 52, B, o.b) : ''}</svg>`;
  },
  // Démonstration par les aires : 1 = triangles BMN et CMN, 2 = hauteurs issues de N et de M, 3 = triangles ABN et ACM
  methodAreasHtml(v) {
    const P = { A: [130, 20], B: [58, 150], C: [226, 150] }, at = (p, q, k) => p.map((x, i) => x + (q[i] - x) * k), M = at(P.A, P.B, 0.58), N = at(P.A, P.C, 0.58), f = q => q.map(x => Math.round(x * 10) / 10).join(' '), poly = (l, c) => `<path class="${c}" d="M${l.map(f).join('L')}Z"/>`;
    const foot = (p, q, r) => { const d = [r[0] - q[0], r[1] - q[1]], k = ((p[0] - q[0]) * d[0] + (p[1] - q[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return at(q, r, k); };
    const high = (p, q, r) => { const h = foot(p, q, r), u = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l * 9, (b[1] - a[1]) / l * 9]; }, a = u(h, r), b = u(h, p), s = (x, y) => [h[0] + x[0] + y[0], h[1] + x[1] + y[1]]; return `<path class="pydash" fill="none" d="M${f(p)}L${f(h)}"/><path class="pyc" d="M${f(s(a, [0, 0]))}L${f(s(a, b))}L${f(s(b, [0, 0]))}"/>`; };
    const fill = v === 1 ? poly([P.B, M, N], 'tha') + poly([P.C, M, N], 'tha thb') : v === 3 ? poly([P.A, P.B, N], 'tha') + poly([P.A, P.C, M], 'tha thb') : poly([P.A, M, N], 'tha');
    const lines = [[P.A, P.B, P.C, P.A], [M, N], [P.B, N], [P.C, M]].map(l => `<path class="ths" fill="none" d="M${l.map(f).join('L')}"/>`).join('');
    const names = [['A', P.A[0], 8], ['B', 46, 156], ['C', 240, 156], ['M', M[0] - 14, M[1] + 2], ['N', N[0] + 14, N[1] + 2]].map(([n, x, y]) => `<text class="pyn" x="${Math.round(x)}" y="${Math.round(y + 5)}">${n}</text>`).join('');
    return `<svg class="ptri pthal" viewBox="0 0 300 170" aria-hidden="true">${fill}${lines}${v === 2 ? high(N, P.A, P.B) + high(M, P.A, P.C) : ''}${names}</svg>`;
  },
  methodTriHtml(t) {
    const { W } = PythKit.VIEW, H = t.h || PythKit.VIEW.H, { p, g } = PythKit.layout(t), f = v => Math.round(v * 10) / 10, unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    const [R, P, Q, X] = p, sides = [[P, Q, 'PQ'], [R, P, 'RP'], [R, Q, 'RQ']], line = (a, b, c) => `<line class="${c}" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`;
    const path = (l, c) => `<path class="${c}" d="M${l.map(q => q.map(f).join(' ')).join('L')}Z"/>`, two = t.duo || t.ext;   // X : quatrième point (second triangle)
    const lab = two ? null : PythKit.labels(t), put = (z, c) => `<text class="${c}" x="${f(z.x)}" y="${f(z.y + 5)}">${z.s}</text>`;   // triangle seul : les textes sont placés par PythKit.labels
    let o = path([R, P, Q], 'pyt') + (two ? path(t.duo ? [P, Q, X] : [R, P, X], 'pyt py2t') : '');
    if (t.wall) o += line(R, P, 'pyground') + line(R, Q, 'pyground') + line(P, Q, 'pyladder');   // mur et sol, échelle
    if (t.rect) { const D = [P[0] + Q[0] - R[0], P[1] + Q[1] - R[1]]; o += line(P, D, 'pydash') + line(Q, D, 'pydash'); if (typeof t.rect === 'string') { const [x, y] = unit(D[0] - R[0], D[1] - R[1]); o += `<text class="pyn" x="${f(D[0] + 13 * x)}" y="${f(D[1] + 13 * y + 5)}">${t.rect}</text>`; } }   // rectangle complété
    if (t.col) o += line(P, Q, 'ths ths2') + line(R, t.mark === 'Q' ? Q : P, 'ths ths1') + (t.col === 'opp' ? line(R, t.mark === 'Q' ? P : Q, 'ths ths3') : '');   // hypoténuse, côté adjacent à l'angle marqué, et côté opposé en 3e
    if (t.pick !== undefined) { const good = t.good || 0; if (t.pick !== good) o += line(...sides[t.pick].slice(0, 2), 'pyko'); o += line(...sides[good].slice(0, 2), 'pyok'); }
    if (t.mark) {   // angle aigu marqué : un arc, puis sa mesure
      const [A, B] = t.mark === 'Q' ? [Q, P] : [P, Q], u = unit(R[0] - A[0], R[1] - A[1]), v = unit(B[0] - A[0], B[1] - A[1]), c = lab ? lab.arc : 26, at = k => `${f(A[0] + c * k[0])} ${f(A[1] + c * k[1])}`;
      o += `<path class="pyang" d="M${f(A[0])} ${f(A[1])}L${at(u)}A${c} ${c} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${at(v)}Z"/>`; if (lab && lab.ang) o += put(lab.ang, 'pyl'); }
    for (const m of (lab && lab.extra) || []) {   // autres angles marqués
      const [A, B, C] = { R: [R, P, Q], P: [P, R, Q], Q: [Q, R, P] }[m.k], u = unit(B[0] - A[0], B[1] - A[1]), v = unit(C[0] - A[0], C[1] - A[1]), at = k => `${f(A[0] + m.arc * k[0])} ${f(A[1] + m.arc * k[1])}`;
      o += `<path class="pyang" d="M${f(A[0])} ${f(A[1])}L${at(u)}A${m.arc} ${m.arc} 0 0 ${u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0} ${at(v)}Z"/>`; if (m.ang) o += put(m.ang, 'pyl');
    }
    const mark = (R, P, Q, c = 13) => { const u = unit(P[0] - R[0], P[1] - R[1]), v = unit(Q[0] - R[0], Q[1] - R[1]), at = (i, j) => `${f(R[0] + c * (i * u[0] + j * v[0]))} ${f(R[1] + c * (i * u[1] + j * v[1]))}`; return `<path class="pyc" d="M${at(1, 0)}L${at(1, 1)}L${at(0, 1)}"/>`; };
    if (t.code) o += mark(R, P, Q, lab ? lab.corner : 13) + (t.duo ? mark(Q, P, X) : '');
    if (t.arrow) { const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], a = [R[0] + 0.3 * (m[0] - R[0]), R[1] + 0.3 * (m[1] - R[1])], b = [R[0] + 0.9 * (m[0] - R[0]), R[1] + 0.9 * (m[1] - R[1])], u = unit(b[0] - a[0], b[1] - a[1]), w = s => `${f(b[0] - 9 * u[0] - s * 6 * u[1])} ${f(b[1] - 9 * u[1] + s * 6 * u[0])}`; const ar = line(a, b, 'pya').replace('/>', ' pathLength="1"/>') + `<path class="pya" d="M${w(1)}L${f(b[0])} ${f(b[1])}L${w(-1)}"/>`; o += t.arrow === true ? ar : `<g class="pyarrow">${ar}</g>`; }
    if (lab) return `<svg class="ptri" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}${lab.names.map(z => put(z, 'pyn')).join('')}${lab.tags.map(z => put(z, 'pyl')).join('')}</svg>`;
    const G = t.ext ? [0, 1].map(i => (P[i] + Q[i] + X[i]) / 3) : t.duo ? [0, 1].map(i => p.reduce((s, q) => s + q[i], 0) / 4) : g, names = [...t.n, ...(two ? [two.n] : [])];
    p.forEach((q, i) => { const foot = t.ext && !i, [x, y] = foot ? unit(R[0] - P[0], R[1] - P[1]) : unit(q[0] - G[0], q[1] - G[1]), far = foot ? 16 : 13; o += `<text class="pyn" x="${f(q[0] + far * x)}" y="${f(q[1] + far * y + 5)}">${names[i]}</text>`; });
    const tag = (a, b, text, g, at = 0.5) => { const m = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at]; let [x, y] = unit(b[1] - a[1], a[0] - b[0]); if (x * (g[0] - m[0]) + y * (g[1] - m[1]) > 0) { x = -x; y = -y; } const d = 11 + (text === '?' ? 2 : t.mark ? Math.max(14, 3 * text.length) : 14) * Math.abs(x); o += `<text class="pyl" x="${f(m[0] + d * x)}" y="${f(m[1] + d * y + 5)}">${text}</text>`; };
    for (const [a, b, k] of sides) if (t.len && t.len[k]) { if (t.ext && k === 'RP') tag(a, b, t.len[k], t.ext.d >= t.b ? g : X, 0.35); else tag(a, b, t.len[k], g); }   // côté commun : dans le triangle le plus large
    if (t.duo) { if (t.duo.qd) tag(Q, X, t.duo.qd, G); if (t.duo.pd) tag(P, X, t.duo.pd, G); }
    if (t.ext) { if (t.ext.rb) tag(R, X, t.ext.rb, G); if (t.ext.pb) tag(P, X, t.ext.pb, G); }
    return `<svg class="ptri" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
  },
  // Triangle rectangle et carrés construits sur ses côtés, quadrillés en cm² ; avec `area` = [aire sur PQ, RP, RQ], pas de quadrillage et « ? » pour l'aire à trouver
  methodSidesHtml(t) {
    const { p, sq } = PythKit.squares(t), f = v => Math.round(v * 10) / 10, pt = q => q.map(f).join(' '), mid = l => [0, 1].map(i => l.reduce((s, q) => s + q[i], 0) / l.length), mix = (A, B, k) => [0, 1].map(i => A[i] + (B[i] - A[i]) * k);
    const n = [Math.hypot(t.a, t.b), t.a, t.b].map(Math.round); let o = '';
    sq.forEach(([A, B, C, D], k) => { let d = ''; for (let i = 1; !t.area && i < n[k]; i++) d += `M${pt(mix(A, B, i / n[k]))}L${pt(mix(D, C, i / n[k]))}M${pt(mix(A, D, i / n[k]))}L${pt(mix(B, C, i / n[k]))}`;
      const m = mid([A, B, C, D]), v = t.area ? t.area[k] : n[k] ** 2, w = v === '?' ? 26 : v > 99 ? 60 : v > 9 ? 52 : 44; o += `<path class="${k ? 'pys1' : 'pys0'}" d="M${[A, B, C, D].map(pt).join('L')}Z"/><path class="pyg" d="${d}"/><rect class="pyb" x="${f(m[0] - w / 2)}" y="${f(m[1] - 12)}" width="${w}" height="24" rx="6"/><text class="pyl" x="${f(m[0])}" y="${f(m[1] + 5)}">${v === '?' ? '?' : v + ' cm²'}</text>`; });
    o += `<path class="pyw" d="M${p.map(pt).join('L')}Z"/>`; const c = 8, u = mix(p[0], p[1], c / Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])), v = mix(p[0], p[2], c / Math.hypot(p[2][0] - p[0][0], p[2][1] - p[0][1]));
    o += `<path class="pyc" d="M${pt(u)}L${pt([u[0] + v[0] - p[0][0], u[1] + v[1] - p[0][1]])}L${pt(v)}"/>`;
    p.forEach((q, i) => { const [A, B] = p.filter(z => z !== q).map(z => mix(q, z, 1 / Math.hypot(z[0] - q[0], z[1] - q[1]))), e = [2 * q[0] - A[0] - B[0], 2 * q[1] - A[1] - B[1]], s = mix(q, [q[0] + e[0], q[1] + e[1]], 14 / Math.hypot(...e)); o += `<text class="pyn" x="${f(s[0])}" y="${f(s[1] + 5)}">${t.n[i]}</text>`; });
    return `<svg class="psides" viewBox="0 0 300 210" aria-hidden="true">${o}</svg>`;
  },
  // Démonstration de Pythagore par les aires : corners (départ), angles (angle plat), move (trois triangles glissent), end (arrivée)
  methodPuzHtml(step) {
    const { a, b } = PythKit.PUZ, { S, tris, move } = PythKit.puzzle(), moved = step === 'move' || step === 'end', txt = (x, y, t, c = 'pyn') => `<text class="${c}" x="${x}" y="${y + 5}">${t}</text>`;
    const arc = (x, y, d0, d1, c, r = 24) => { const q = d => `${(x + r * Math.cos(d)).toFixed(1)} ${(y + r * Math.sin(d)).toFixed(1)}`; return `<path class="${c}" d="M${x} ${y}L${q(d0)}A${r} ${r} 0 0 1 ${q(d1)}Z"/>`; }, al = Math.atan2(a, b);
    let o = `<rect class="pyfree" x="0" y="0" width="${S}" height="${S}"/>`;
    if (moved) o += `<path class="pyg late" d="M${a} 0V${S}M0 ${b}H${S}"/>${txt(a / 2, b + a / 2, 'a²', 'pyn late')}${txt(a + b / 2, b / 2, 'b²', 'pyn late')}`;
    if (step === 'corners' || step === 'move') o += txt(S / 2, S / 2, step === 'move' ? 'c²' : '', 'pyn gone');
    tris.forEach((t, i) => { o += `<path class="pyp p${i}" style="--dx:${moved ? move[i][0] : 0}px;--dy:${moved ? move[i][1] : 0}px" d="M${t.map(q => q.join(' ')).join('L')}Z"/>`; });
    if (step === 'angles') o += arc(a, 0, Math.PI - (Math.PI / 2 - al), Math.PI, 'pya1') + arc(a, 0, 0, al, 'pya2') + arc(0, b, -Math.PI / 2, -Math.PI / 2 + Math.PI / 2 - (Math.PI / 2 - al), 'pya2') + txt(a + 8, 24, '?') + txt(S / 2, S / 2 + 8, 'c²');
    if (step === 'corners') o += [[a / 2 + 12, b / 2 + 12], [a + b / 2 - 8, a / 2 + 14], [S - a / 2 - 10, S - b / 2 - 12], [b / 2 + 8, S - a / 2 - 14]].map(([x, y]) => txt(x, y, 'c')).join('');
    const side = moved ? [[a / 2, -11, 'a'], [a + b / 2, -11, 'b'], [-11, b / 2, 'b'], [-11, b + a / 2, 'a']] : [[a / 2, -11, 'a'], [a + b / 2, -11, 'b'], [-11, b / 2, 'b'], [-11, b + a / 2, 'a'], [S + 11, a / 2, 'a'], [S + 11, a + b / 2, 'b'], [b / 2, S + 11, 'b'], [b + a / 2, S + 11, 'a']];
    return `<svg class="ppuz${step === 'move' ? ' anim' : ''}" viewBox="-22 -22 ${S + 44} ${S + 44}" aria-hidden="true">${o}${side.map(x => txt(...x)).join('')}</svg>`;
  },
  // Carrés d'aire donnée : l'aire au centre, la longueur du côté dessous, les sommets si le carré est seul
  methodSqHtml(list) {
    const big = Math.max(...list.map(c => c.k)), U = (list.length > 1 ? 78 : 92) / big, gap = 18, T = 20, w = list.reduce((a, c) => a + c.k * U, 0) + gap * (list.length - 1); let x = 150 - w / 2, o = '';
    for (const c of list) { const s = c.k * U, y = T + big * U - s;
      o += `<rect class="pyt" x="${x}" y="${y}" width="${s}" height="${s}"/><text class="pyl" x="${x + s / 2}" y="${y + s / 2 + 5}">${c.a}</text><text class="pyn" x="${x + s / 2}" y="${y + s + 18}">${c.s}</text>`;
      if (c.n) [[-10, -4], [s + 10, -4], [s + 10, s + 12], [-10, s + 12]].forEach(([dx, dy], i) => { o += `<text class="pyn" x="${x + dx}" y="${y + dy}">${c.n[i]}</text>`; });
      x += s + gap; }
    return `<svg class="psq" viewBox="0 0 300 ${T + big * U + 26}" aria-hidden="true">${o}</svg>`;
  },
  // Schéma en barres : une ligne par quantité ([texte, largeur, connu]), puis le total
  methodStripsHtml(s) {
    const names = s.rows.some(r => r.n), left = names ? 74 : 4, max = Math.max(...s.rows.map(r => r.c.reduce((a, c) => a + c[1], 0))), u = (296 - left) / max; let o = '', y = 2;
    for (const r of s.rows) { let x = left; if (r.n) o += `<text class="est" x="0" y="${y + 21}">${r.n}</text>`;
      for (const [t, w, known] of r.c) { o += `<rect class="${known ? 'esk' : 'esu'}" x="${x}" y="${y}" width="${w * u}" height="30" rx="3"/><text class="est mid" x="${x + w * u / 2}" y="${y + 21}">${t}</text>`; x += w * u; } y += 36; }
    return `<svg class="estrips" viewBox="0 0 300 ${y + 20}" aria-hidden="true">${o}<text class="est mid" x="150" y="${y + 14}">Total : ${s.total}</text></svg>`;
  },

  // Dessin qui fait partie d'un énoncé (question de fractions)
  figure(fig) {
    const html = UI.methodBarHtml(fig.m === 'draw' ? fig : MethodKit.fracBar(fig)), box = UI.h('div', { class: 'mbox qfig', html });
    if (fig.puz !== 'move') return box;
    return UI.h('div', {}, box, UI.h('button', { class: 'btn alt small replay', text: '↻ Revoir l’animation', onclick: () => { box.innerHTML = html; } }));   // démonstration animée
  },

  methodBarHtml(bar, opts = {}) {
    const html = this._methodBarInner(bar, opts), alt = this.methodBarAlt(bar).replace(/"/g, '&quot;');
    return UI.fracs(`<div role="group" aria-label="${alt}">${html}</div>`);
  },

  _methodBarInner(bar, opts = {}) {
    const sel = opts.selected || [];
    if (bar.table) return this.methodTableHtml(bar, opts);
    if (bar.chart) return this.methodChartHtml(bar, opts);
    if (bar.arrows) return this.methodArrowsHtml(bar);
    if (bar.scale) return this.methodScaleHtml(bar);
    if (bar.graph || bar.graphs) return this.methodGraphHtml(bar);
    if (bar.story) return this.storyHtml(bar.story);
    if (bar.geo) return this.geoHtml(bar.geo);
    if (bar.pscale) return this.probaScaleHtml(bar.pscale);
    if (bar.bag) return this.probaBagHtml(bar.bag);
    if (bar.wheel) return this.probaWheelHtml(bar.wheel);
    if (bar.pcards) return this.probaCardsHtml(bar.pcards);
    if (bar.target) return this.probaTargetHtml(bar.target);
    if (bar.venn) return this.probaVennHtml(bar.venn);
    if (bar.pfreq) return this.probaFreqHtml(bar.pfreq);
    if (bar.stbars) return this.statBarsHtml(bar.stbars);
    if (bar.hist) return this.statHistHtml(bar.hist);
    if (bar.boxp) return this.statBoxHtml(bar.boxp);
    if (bar.pie) return this.statPieHtml(bar.pie);
    if (bar.cut) return this.methodCutHtml(bar.cut);
    if (bar.sim) return this.methodSimHtml(bar);
    if (bar.axis) return this.methodAxisHtml(bar);
    if (bar.plane) return this.methodPlaneHtml(bar);
    if (bar.line) return this.methodLineHtml(bar);
    if (bar.seg) return this.methodSegHtml(bar);
    if (bar.motif) return this.methodMotifHtml(bar);
    if (bar.scale1) return this.methodScale1Html(bar.scale1);
    if (bar.scale2) return this.methodScale2Html(bar.scale2);
    if (bar.strips) return this.methodStripsHtml(bar.strips);
    if (bar.ray) return this.methodRayHtml(bar.ray);
    if (bar.thal) return this.methodThalHtml(bar.thal);
    if (bar.ombre) return this.methodOmbreHtml(bar.ombre);
    if (bar.areas) return this.methodAreasHtml(bar.areas);
    if (bar.tri) return this.methodTriHtml(bar.tri);
    if (bar.sides) return this.methodSidesHtml(bar.sides);
    if (bar.puz) return this.methodPuzHtml(bar.puz);
    if (bar.sq) return this.methodSqHtml(bar.sq);
    if (bar.guide) return this.methodGuideHtml(bar);
    if (bar.cross) return this.methodCrossHtml(bar);
    if (bar.squares) return this.methodSquaresHtml(bar);
    const cells = Array.from({ length: bar.n }, (_, i) => {
      const seg = bar.segs ? bar.segs[i] : null;
      const cls = `mcell${bar.segs ? ' seg' : ''}${bar.lit.includes(i) ? ' lit' : ''}${bar.lit2 && bar.lit2.includes(i) ? ' lit2' : ''}${sel.includes(i) ? ' sel' : ''}${bar.anim && bar.anim.in.includes(i) ? ' new anim-in' : ''}${bar.anim && bar.anim.out.includes(i) ? ' gone anim-out' : ''}`;
      let lab = bar.labels[i] == null ? '' : bar.labels[i];
      if (bar.anim && bar.anim.out.includes(i)) lab = `<span class="la">${lab}</span><span class="lb">−${lab}</span>`;   // le nombre devient « −20 » quand la part part
      const style = `--d:${i * 35}ms${seg ? `;flex-grow:${seg.w}` : ''}`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}" style="${style}">${lab}</button>` : `<div class="${cls}" style="${style}">${lab}</div>`;
    }).join('');
    const rect = bar.n === 10 && !bar.cols && !bar.segs && opts.tap;   // 10 parts : un rectangle de 2 lignes × 5 colonnes (plus lisible qu'une barre étroite)
    const brace = bar.anim && bar.anim.brace ? `<div class="mbar-brace">${bar.anim.brace.map(x => `<span class="${x.k || ''}" style="flex:${x.w}">${x.t}</span>`).join('')}</div>` : '';   // accolade sous la barre (animations)
    return `<div class="mbar${bar.cols ? ' grid' : ''}${rect ? ' rect' : ''}${bar.anim ? ' anim' : ''}" style="--n:${bar.n};--cols:${bar.cols || (rect ? 5 : bar.n)}">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mbar-cells">${cells}</div>${brace}</div>`;
  },

  // Notation à flèches : des paires [gauche, droite] ; entre deux paires, l'opération (la même sur les deux grandeurs) ou « = » (total)
  methodArrowsHtml(bar) {
    const rows = bar.arrows.map(x => (Array.isArray(x) ? `<b>${x[0]}</b><i>→</i><b>${x[1]}</b>` : x === '=' ? '<hr>' : `<s>${x}</s><i></i><s>${x}</s>`)).join('');
    return `<div class="mbar marrows" aria-hidden="true">${rows}</div>`;
  },

  // Échelle graphique : le segment de `cm` cm et son étiquette, puis la longueur mesurée, dessinés à la même unité
  methodScaleHtml(bar) {
    const s = bar.scale, unit = 100 / Math.max(s.measure, s.cm, 6), w = n => `width:${Math.round(n * unit * 10) / 10}%`;
    const seg = n => `<span class="msc-seg" style="${w(n)}">${'<i></i>'.repeat(n)}</span>`;
    return `<div class="mbar mscale" aria-hidden="true"><div class="msc-top">Échelle (${s.cm} cm) : <b>${s.label}</b></div>${seg(s.cm)}<div class="msc-top">Sur le dessin : <b>${s.measure} cm</b></div>${seg(s.measure)}</div>`;
  },

  // Droite graduée avec des nombres relatifs : graduations, entiers écrits (`only01` : seulement 0 et 1), points nommés, bonds (`jumps`)
  methodAxisHtml(bar) {
    const a = bar.axis, W = 320, L = 14, y = a.jumps ? 62 : 34, H = y + 30;
    const x = v => Math.round((L + (v - a.min) / (a.max - a.min) * (W - 2 * L)) * 10) / 10, sg = v => String(v).replace('-', '−').replace('.', ',');
    const n = Math.round((a.max - a.min) / a.step);
    const ticks = Array.from({ length: n + 1 }, (_, i) => {
      const v = Math.round((a.min + i * a.step) * 100) / 100, whole = Number.isInteger(v), h = v === 0 ? 11 : whole ? 8 : 4;
      return `<path class="tk${v === 0 ? ' o' : ''}" d="M${x(v)} ${y - h}V${y + h}"/>${whole && (!a.only01 || v === 0 || v === 1) && (!a.every || v % a.every === 0) ? `<text x="${x(v)}" y="${y + 24}" text-anchor="middle">${sg(v)}</text>` : ''}`;
    }).join('');
    const jumps = (a.jumps || []).map(([from, to], i) => {
      const top = y - 22 - i * 16;
      return `<path class="jp${i ? ' alt' : ''}" d="M${x(from)} ${y - 6}Q${(x(from) + x(to)) / 2} ${top - 18} ${x(to)} ${y - 6}"/>`;
    }).join('');
    const pts = a.pts.map(p => `<circle cx="${x(p.x)}" cy="${y}" r="5"/><text class="nm" x="${x(p.x)}" y="${y - 12}" text-anchor="middle">${p.l}</text>`).join('');
    return `<div class="mbar maxis" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}"><path class="ax" d="M2 ${y}H${W - 2}m-7 -5l7 5l-7 5"/>${jumps}${ticks}${pts}</svg></div>`;
  },

  // Repère orthogonal à 4 quadrants de −r à r ; `guide` = pointillés vers les axes
  methodPlaneHtml(bar) {
    const P = bar.plane, r = P.r, W = 240, m = 14, u = (W - 2 * m) / (2 * r);
    const x = v => Math.round((W / 2 + v * u) * 10) / 10, y = v => Math.round((W / 2 - v * u) * 10) / 10, sg = v => String(v).replace('-', '−');
    const vals = Array.from({ length: 2 * r + 1 }, (_, i) => i - r);
    const grid = vals.map(v => `<path class="gr" d="M${x(v)} ${y(r)}V${y(-r)}M${x(-r)} ${y(v)}H${x(r)}"/>`).join('');
    const nums = vals.filter(v => v).map(v => `<text x="${x(v)}" y="${y(0) + 13}" text-anchor="middle">${sg(v)}</text><text x="${x(0) - 4}" y="${y(v) + 4}" text-anchor="end">${sg(v)}</text>`).join('');
    const axes = `<path class="ax" d="M${x(-r)} ${y(0)}H${x(r) + 8}m-6 -4l6 4l-6 4M${x(0)} ${y(-r)}V${y(r) - 8}m-4 6l4 -6l4 6"/><text x="${x(0) - 4}" y="${y(0) + 13}" text-anchor="end">O</text>`;
    const guides = P.guide ? P.pts.map(p => `<path class="gd" d="M${x(p.x)} ${y(0)}V${y(p.y)}H${x(0)}"/>`).join('') : '';
    const left = p => (p.x < 0 && p.x > -r) || p.x >= r;   // étiquette du côté qui ne gêne pas les nombres des axes
    const pts = P.pts.map(p => `<circle cx="${x(p.x)}" cy="${y(p.y)}" r="5"/><text class="nm" x="${x(p.x) + (left(p) ? -7 : 7)}" y="${y(p.y) + (p.y === -1 || p.y >= r ? 17 : -6)}" text-anchor="${left(p) ? 'end' : 'start'}">${p.l}</text>`).join('');
    return `<div class="mbar mplane" aria-hidden="true"><svg viewBox="0 0 ${W} ${W}">${grid}${axes}${guides}${nums}${pts}</svg></div>`;
  },

  // Graphique(s) : grille, axes nommés, tracés (`lines`), points (`pts`), lecture en pointillés (`guide`), croix « faux » (`cross`)
  // Lettres des points : première place libre (à droite ou à gauche, au-dessus ou au-dessous), loin des autres lettres, des points et des nombres des axes (`busy`)
  _letters(pts, x, y, dx, [up, down], busy, xmax = 294) {
    const hit = (a, b) => Math.abs(a[0] - b[0]) < a[2] + b[2] && Math.abs(a[1] - b[1]) < a[3] + b[3], no = [...busy, ...pts.map(p => [x(p[0]), y(p[1]), 4, 4])];
    return pts.map(p => { if (!p[2]) return ''; const w = 4 * String(p[2]).length + 2, d = p[3] ? [down, up] : [up, down], W = [[1, d[0]], [-1, d[0]], [1, d[1]], [-1, d[1]]].map(([s, e]) => ({ s, e, b: [x(p[0]) + s * (dx + w - 2), y(p[1]) + e - 5, w, 6] })).filter(z => z.b[0] + w <= xmax || z.s < 0), z = W.find(q => !no.some(o => hit(o, q.b))) || W[0]; no.push(z.b);
      return `<text class="nm" x="${x(p[0]) + dx * z.s}" y="${y(p[1]) + z.e}" text-anchor="${z.s < 0 ? 'end' : 'start'}">${p[2]}</text>`; });
  },
  // Courbe dans un repère complet (abscisses négatives) : carreaux d'une unité, nombres écrits le long des axes
  _planeGraph(g) {
    const W = 300, U = Math.min(22, 194 / (g.ymax - g.ymin)), M = 8, H = Math.round(2 * M + U * (g.ymax - g.ymin)), r = v => Math.round(v * 10) / 10, x = v => r(M + (v - g.xmin) / (g.xmax - g.xmin) * (W - 2 * M)), y = v => r(M + (g.ymax - v) * U), sg = v => String(v).replace('-', '−');
    const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), xs = seq(g.xmin, g.xmax), ys = seq(g.ymin, g.ymax);
    const grid = xs.map(v => `<line class="gr" x1="${x(v)}" y1="${y(g.ymin)}" x2="${x(v)}" y2="${y(g.ymax)}"/>`).join('') + ys.map(v => `<line class="gr" x1="${x(g.xmin)}" y1="${y(v)}" x2="${x(g.xmax)}" y2="${y(v)}"/>`).join('');
    const axes = `<path class="ax" d="M${x(0)} ${y(g.ymin)}V${y(g.ymax)}l-4 7m4 -7l4 7M${x(g.xmin)} ${y(0)}H${x(g.xmax)}l-7 -4m7 4l-7 4"/>`;
    const nums = xs.filter(v => v && v > g.xmin && v < g.xmax).map(v => `<text x="${x(v)}" y="${y(0) + 13}" text-anchor="middle">${sg(v)}</text>`).join('') + ys.filter(v => v && v > g.ymin && v < g.ymax).map(v => `<text x="${x(0) - 5}" y="${y(v) + 4}" text-anchor="end">${sg(v)}</text>`).join('') + `<text x="${x(0) + 5}" y="${y(0) + 13}">0</text>`;
    const lines = [...g.lines, ...(g.curves || []).map(c => FoncKit.smooth(c))].map(l => `<polyline points="${l.map(p => `${x(p[0])},${y(p[1])}`).join(' ')}"/>`).join('');
    const gs = g.guides || (g.guide ? [g.guide] : []), guide = [...new Set(gs.map(p => p[1]))].map(v => { const l = [0, ...gs.filter(p => p[1] === v).map(p => p[0])]; return `<path class="gd" d="M${x(Math.min(...l))} ${y(v)}H${x(Math.max(...l))}"/>`; }).join('') + gs.map(p => `<path class="gd" d="M${x(p[0])} ${y(0)}V${y(p[1])}"/><circle cx="${x(p[0])}" cy="${y(p[1])}" r="3.5"/>`).join('');
    const nm = this._letters(g.pts, x, y, 8, [-6, 14], [...xs.filter(v => v).map(v => [x(v), y(0) + 9, 10, 5]), ...ys.filter(v => v).map(v => [x(0) - 10, y(v), 6, 5])]);
    const dots = g.pts.map((p, i) => `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4.5"/>${nm[i]}`).join('');
    // droites nommées (`ln`) ; déplacement « avancer, puis monter » (`step` : départ, en avant, vers le haut)
    const tags = (g.ln || []).map(z => `<text class="nm" x="${x(z[0])}" y="${y(z[1]) + 5}" text-anchor="middle">${z[2]}</text>`).join(''), pm = v => (v > 0 ? '+' : '−') + Math.abs(v);
    const step = g.step ? (([a, b, u, v]) => `<path class="gd" d="M${x(a)} ${y(b)}H${x(a + u)}V${y(b + v)}"/><circle cx="${x(a)}" cy="${y(b)}" r="3.5"/><circle cx="${x(a + u)}" cy="${y(b + v)}" r="3.5"/><text class="nm" x="${x(a + u / 2) + 2}" y="${y(b) + (v > 0 ? 16 : -6)}" text-anchor="middle">${pm(u)}</text><text class="nm" x="${x(a + u) + 7}" y="${y(b + v / 2) + 5}">${pm(v)}</text>`)(g.step) : '';
    return `<svg class="plane${(g.ln || []).length > 1 ? ' multi' : ''}" viewBox="0 0 ${W} ${H}">${grid}${axes}${lines}${guide}${nums}${dots}${step}${tags}</svg>`;
  },
  // Diagramme en barres : axe gradué (nombres écrits tous les `ys`, un trait tous les `my`), une barre par valeur
  statBarsHtml(b) {
    const W = 300, H = 188, L = b.ymax >= 1000 ? 46 : 38, B = 38, T = 22, R = 6, n = b.items.length, w = (W - L - R) / n, bw = Math.min(34, w * 0.62), y = v => Math.round((H - B - v / b.ymax * (H - B - T)) * 10) / 10, x = i => Math.round((L + (i + 0.5) * w) * 10) / 10;
    const at = Array.from({ length: Math.round(b.ymax / b.my) + 1 }, (_, i) => i * b.my), big = v => Math.abs(v / b.ys - Math.round(v / b.ys)) < 1e-9;
    const grid = at.map(v => `<line class="gr${big(v) ? '' : ' grm'}" x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}"/><line class="tk" x1="${L - (big(v) ? 5 : 3)}" y1="${y(v)}" x2="${L}" y2="${y(v)}"/>${big(v) ? `<text x="${L - 7}" y="${y(v) + 5}" text-anchor="end">${v}</text>` : ''}`).join('');
    const bars = b.items.map(([name, v], i) => { const r = Math.min(3, H - B - y(v)); return `${v ? `<path class="br" d="M${x(i) - bw / 2} ${y(0)}V${y(v) + r}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}V${y(0)}z"/>` : ''}<text x="${x(i)}" y="${H - B + 15}" text-anchor="middle">${name}</text>`; }).join('');
    const guide = b.guide === undefined ? '' : `<path class="gd" d="M${x(b.guide) + bw / 2} ${y(b.items[b.guide][1])}H${L}"/>`;
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}">${grid}${bars}<path class="ax" d="M${L} ${T}V${y(0)}H${W - R}"/>${guide}<text class="nm" x="2" y="12">${b.yl}</text><text class="nm" x="${W - R}" y="${H - 5}" text-anchor="end">${b.xl}</text></svg></div>`;
  },
  // Histogramme : classes de même largeur, rectangles collés, bornes écrites sous l'axe
  statHistHtml(b) {
    const W = 300, H = 188, L = 34, B = 38, T = 22, R = 20, n = b.vals.length, w = (W - L - R) / n, f = v => Math.round(v * 10) / 10, y = v => f(H - B - v / b.ymax * (H - B - T)), x = i => f(L + i * w);
    const grid = Array.from({ length: Math.round(b.ymax / b.my) + 1 }, (_, i) => i * b.my).map(v => { const big = v % b.ys === 0; return `<line class="gr${big ? '' : ' grm'}" x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}"/>${big ? `<text x="${L - 7}" y="${y(v) + 5}" text-anchor="end">${v}</text>` : ''}`; }).join('');
    const bars = b.vals.map((v, i) => `<rect class="br hs" x="${x(i)}" y="${y(v)}" width="${f(w)}" height="${f(y(0) - y(v))}"/>`).join(''), ends = Array.from({ length: n + 1 }, (_, i) => `<line class="tk" x1="${x(i)}" y1="${y(0)}" x2="${x(i)}" y2="${y(0) + 5}"/><text x="${x(i)}" y="${H - B + 18}" text-anchor="middle">${StatKit._v(b.from + i * b.w)}</text>`).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}">${grid}${bars}<path class="ax" d="M${L} ${T}V${y(0)}H${W - R}"/>${ends}<text class="nm" x="2" y="12">Effectif</text><text class="nm" x="${W - R}" y="${H - 3}" text-anchor="end">${b.xl}</text></svg></div>`;
  },
  // Boîtes à moustaches au-dessus d'un axe gradué : une ligne par série, son nom à gauche
  statBoxHtml(b) {
    const W = 300, L = b.items.length > 1 ? 30 : 14, R = 14, row = 44, H = b.items.length * row + 36, f = v => Math.round(v * 10) / 10, x = v => f(L + (v - b.from) / (b.to - b.from) * (W - L - R)), Y = H - 28, k = Math.round((b.to - b.from) / b.my);
    const axis = Array.from({ length: k + 1 }, (_, i) => b.from + i * b.my).map(v => { const big = (v - b.from) % b.ls === 0; return `${big ? `<line class="gr" x1="${x(v)}" y1="4" x2="${x(v)}" y2="${Y}"/>` : ''}<line class="tk" x1="${x(v)}" y1="${Y}" x2="${x(v)}" y2="${Y + (big ? 7 : 4)}"/>${big ? `<text x="${x(v)}" y="${Y + 21}" text-anchor="middle">${v}</text>` : ''}`; }).join('');
    const box = b.items.map(([n, q], i) => { const c = i * row + 24, [a, q1, m, q3, z] = q.map(x); return `${n ? `<text class="nm" x="4" y="${c + 5}">${n}</text>` : ''}<path class="bw" d="M${a} ${c}H${q1}M${q3} ${c}H${z}M${a} ${c - 8}V${c + 8}M${z} ${c - 8}V${c + 8}"/><rect class="bx" x="${q1}" y="${c - 14}" width="${f(q3 - q1)}" height="28"/><path class="bm" d="M${m} ${c - 14}V${c + 14}"/>`; }).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}">${axis}<path class="ax" d="M${L} ${Y}H${W - R}"/>${box}</svg></div>`;
  },
  // Diagramme circulaire : le nom de chaque part est écrit à côté (jamais la couleur seule)
  statPieHtml(p) {
    const W = 300, H = 180, cx = W / 2, cy = H / 2, r = 66, f = v => Math.round(v * 10) / 10; let a = p.start * 90;
    const P = (d, k) => [f(cx + k * Math.sin(d * Math.PI / 180)), f(cy - k * Math.cos(d * Math.PI / 180))];
    const out = p.parts.map(([name, v], i) => {
      if (p.upto !== undefined && i >= p.upto) return ''; const d = p.deg ? v : v * 3.6, m = a + d / 2, [x1, y1] = P(a, r), [x2, y2] = P(a + d, r), [tx, ty] = P(m, r + 9), side = Math.sin(m * Math.PI / 180), an = Math.abs(side) < 0.25 ? 'middle' : side > 0 ? 'start' : 'end', dy = an === 'middle' ? (ty < cy ? -1 : 11) : 5; a += d;
      const [qx, qy] = P(m, r * 0.64), val = p.hide === i ? '?' : p.show ? `${StatKit._v(v)}${p.deg ? '°' : ' %'}` : '';
      return `<path class="pz pz${i}" d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${x2} ${y2}z"/><text class="nm" x="${tx}" y="${f(ty + dy)}" text-anchor="${an}">${name}</text>${val ? `<text class="pv" x="${qx}" y="${f(qy + 5)}" text-anchor="middle">${val}</text>` : ''}`;
    }).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}">${p.upto === undefined ? '' : `<circle class="pc" cx="${cx}" cy="${cy}" r="${r}"/>`}${out}</svg></div>`;
  },
  // Figure cotée (périmètres, aires) : tracés et textes déjà placés par AireKit
  geoHtml(g) {
    return `<div class="mbar mgraph geo" aria-hidden="true"><svg viewBox="0 0 ${g.W} ${g.H}">${g.els.map(e => (e.d ? `<path class="${e.c}" d="${e.d}"/>` : `<text class="${e.c || 'gt'}" x="${e.x}" y="${e.y}" text-anchor="${e.a}">${e.t}</text>`)).join('')}</svg></div>`;
  },
  // Segment gradué de 0 à 1 : points nommés ; words : « impossible » et « certain » sous 0 et 1 ; cur, miss : position choisie et erreur (jeu) ; big : version du jeu
  PSCALE: { W: 320, M: 26 },
  probaAt(part) { const { W, M } = this.PSCALE; return (part * W - M) / (W - 2 * M); },   // abscisse sur le segment d'un endroit touché (part de la largeur du dessin)
  probaScaleHtml(s) {
    const { W, M } = this.PSCALE, y = s.big ? 52 : 40, H = y + (s.words ? 46 : 30), x = v => Math.round((M + v * (W - 2 * M)) * 10) / 10, f = (v, c, l) => `<path class="${c}" d="M${x(v)} ${y - 7}l-6 -10h12z"/>${l ? `<text class="nm" x="${x(v)}" y="${y - 22}" text-anchor="middle">${l}</text>` : ''}`;
    const tk = Array.from({ length: s.div + 1 }, (_, i) => { const e = i === 0 || i === s.div, h = e ? 9 : 6; return `<line class="${e ? 'te' : 'tk'}" x1="${x(i / s.div)}" y1="${y - h}" x2="${x(i / s.div)}" y2="${y + h}"/>`; }).join('');
    const w = s.words ? `<text x="2" y="${y + 42}">impossible</text><text x="${W - 2}" y="${y + 42}" text-anchor="end">certain</text>` : '';
    return `<div class="mbar mgraph stfig plseg${s.big ? ' big' : ''}" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}"><line class="ax" x1="${x(0)}" y1="${y}" x2="${x(1)}" y2="${y}"/>${tk}<text class="nm" x="${x(0)}" y="${y + 25}" text-anchor="middle">0</text><text class="nm" x="${x(1)}" y="${y + 25}" text-anchor="middle">1</text>${w}${s.pts.map(([v, l]) => f(v, 'pt', l)).join('')}${s.miss === null || s.miss === undefined ? '' : `<path class="no" d="M${x(s.miss) - 6} ${y - 6}l12 12m0 -12l-12 12"/>`}${s.cur === null || s.cur === undefined ? '' : `<circle cx="${x(s.cur)}" cy="${y}" r="9"/>`}</svg></div>`;
  },
  // Contenu d'un sac : la lettre rappelle la couleur
  probaBagHtml(b) {
    const n = b.balls.length, c = n <= 10 ? 5 : n <= 14 ? 7 : 8, rows = Math.ceil(n / c), s = 32, W = 300, H = rows * s + 16, w = c * s + 20, x0 = (W - w) / 2;
    const balls = b.balls.map(([l, k], i) => { const r = Math.floor(i / c), len = Math.min(c, n - r * c), x = W / 2 + (i % c - (len - 1) / 2) * s, y = 8 + s / 2 + r * s; return `<circle class="b${k}" cx="${x}" cy="${y}" r="13"/><text class="bl t${k}" x="${x}" y="${y + 5}" text-anchor="middle">${l}</text>`; }).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}"><rect class="bagb" x="${x0}" y="2" width="${w}" height="${H - 4}" rx="16"/>${balls}</svg></div>`;
  },
  // Roue à secteurs égaux, une lettre par secteur
  probaWheelHtml(o) {
    const n = o.l.length, W = 300, r = 70, cx = W / 2, cy = 84, P = (a, k) => [Math.round((cx + k * Math.sin(a)) * 10) / 10, Math.round((cy - k * Math.cos(a)) * 10) / 10], p = o.p || o.l.map(() => 1), t = 2 * Math.PI / p.reduce((a, b) => a + b, 0), at = i => p.slice(0, i).reduce((a, b) => a + b, 0) * t;   // p : parts (secteurs inégaux)
    const s = o.l.map((l, i) => { const [x1, y1] = P(at(i), r), [x2, y2] = P(at(i + 1), r), [x, y] = P((at(i) + at(i + 1)) / 2, r * 0.68); return `<path class="ws${l === o.win ? ' on' : ''}" d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${p[i] * t > Math.PI + 1e-9 ? 1 : 0} 1 ${x2} ${y2}z"/><text class="nm" x="${x}" y="${y + 5}" text-anchor="middle">${l}</text>`; }).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${o.key ? 178 : 158}">${s}<path class="pt" d="M${cx} 16l-7 -13h14z"/>${o.key ? `<text x="${cx}" y="174" text-anchor="middle">${o.key}</text>` : ''}</svg></div>`;
  },
  // Cartes en ligne (une lettre ou un nombre) ; on : rangs des cartes entourées
  probaCardsHtml(o) {
    const n = o.l.length, W = 300, c = n > 7 ? Math.ceil(n / 2) : n, rows = Math.ceil(n / c), s = 42;
    const t = o.l.map((l, i) => { const r = Math.floor(i / c), len = Math.min(c, n - r * c), x = W / 2 + (i % c - (len - 1) / 2) * s, y = 4 + r * 50; return `<rect class="pcd${o.on.includes(i) ? ' on' : ''}" x="${x - 18}" y="${y}" width="36" height="44" rx="6"/><text class="pcl" x="${x}" y="${y + 29}" text-anchor="middle">${l}</text>`; }).join('');
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${W} ${rows * 50 + 2}">${t}</svg></div>`;
  },
  // Cible : quadrillée (c, r, on), rectangulaire (W, H, w, h) ou ronde (R, r) ; longueurs en cm
  probaTargetHtml(o) {
    const V = 300, m = V / 2, wrap = (h, s) => `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 ${V} ${h}">${s}</svg></div>`, T = (x, y, t, a = 'middle') => `<text class="pv" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`, L = (x, y, X, Y) => `<path class="tgl" d="M${x} ${y}L${X} ${Y}"/>`;
    if (o.on) { const s = Math.min(34, Math.floor(150 / o.r)), x0 = m - o.c * s / 2; return wrap(o.r * s + 4, Array.from({ length: o.c * o.r }, (_, i) => `<rect class="tgc${o.on.includes(i) ? ' on' : ''}" x="${x0 + (i % o.c) * s}" y="${2 + Math.floor(i / o.c) * s}" width="${s}" height="${s}"/>`).join('')); }
    if (o.R) { const R = 64, r = R * o.r / o.R, y = R + 3; return wrap(2 * R + 6, `<circle class="tgc" cx="${m}" cy="${y}" r="${R}"/><circle class="tgc on" cx="${m}" cy="${y}" r="${r}"/>${L(m, y, m + R * 0.8, y - R * 0.6)}${T(m + R * 0.8 + 6, y - R * 0.6, `${o.R} cm`, 'start')}${L(m, y, m - r, y)}<path class="tgd" d="M${m - r} ${y}L${m - R} ${y}"/>${T(m - R - 6, y + 5, `${o.r} cm`, 'end')}`); }
    const k = Math.min(190 / o.W, 116 / o.H), W = o.W * k, H = o.H * k, w = o.w * k, h = o.h * k, x = m - W / 2, X = m - w / 2, Y = 2 + (H - h) / 2, big = w >= 62 && h >= 22;   // la dimension de la zone est écrite dedans, ou juste dessous
    return wrap(H + 24, `<rect class="tgc" x="${x}" y="2" width="${W}" height="${H}"/><rect class="tgc on" x="${X}" y="${Y}" width="${w}" height="${h}"/>${T(m, big ? Y + h / 2 + 5 : Math.min(Y + h + 16, H - 3), `${o.w} × ${o.h}`)}${T(m, H + 19, `${o.W} cm`)}${T(x - 6, 2 + H / 2 + 5, `${o.H} cm`, 'end')}`);
  },
  // Deux évènements A et B : issues de A seul, communes, de B seul, puis les autres à l'extérieur
  probaVennHtml(o) {
    const col = (l, x) => { const two = l.length > 3, c = two ? Math.ceil(l.length / 2) : l.length; return l.map((v, i) => `<text class="nm" x="${x + (two ? (i < c ? -11 : 11) : 0)}" y="${77 + ((two ? i % c : i) - (c - 1) / 2) * 22}" text-anchor="middle">${v}</text>`).join(''); };
    return `<div class="mbar mgraph stfig" aria-hidden="true"><svg viewBox="0 0 300 172"><rect class="tgc" x="22" y="2" width="256" height="168" rx="10"/><circle class="vna" cx="117" cy="72" r="58"/><circle class="vnb" cx="183" cy="72" r="58"/><text class="pcl" x="48" y="34" text-anchor="middle">A</text><text class="pcl" x="252" y="34" text-anchor="middle">B</text>${col(o.a, 90)}${col(o.ab, 150)}${col(o.b, 210)}${o.o.map((v, i) => `<text class="nm" x="${150 + (i - (o.o.length - 1) / 2) * 28}" y="156" text-anchor="middle">${v}</text>`).join('')}</svg></div>`;
  },
  // Fréquence selon le nombre d'essais : graduations de 0,1 en 0,1 ; probabilité en pointillés
  probaFreqHtml(o) {
    const W = 300, H = 186, L = 34, B = 36, T = 20, R = 22, x = v => Math.round((L + v / o.N * (W - L - R)) * 10) / 10, y = v => Math.round((H - B - v * (H - B - T)) * 10) / 10, sg = v => String(v).replace('.', ','), big = v => ProbaKit._big(v);
    const gr = Array.from({ length: 11 }, (_, i) => `<line class="gr${i % 2 ? ' grm' : ''}" x1="${L}" y1="${y(i / 10)}" x2="${W - R}" y2="${y(i / 10)}"/>${i % 2 ? '' : `<text x="${L - 5}" y="${y(i / 10) + 5}" text-anchor="end">${sg(i / 10)}</text>`}`).join('') + [0, 0.25, 0.5, 0.75, 1].map(i => `<text x="${x(i * o.N)}" y="${H - B + 15}" text-anchor="middle">${big(i * o.N)}</text>`).join('');
    return `<div class="mbar mgraph stfig pfreq" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}">${gr}<path class="ax" d="M${L} ${T}V${H - B}H${W - R}"/><polyline points="${o.pts.map(p => `${x(p[0])},${y(p[1])}`).join(' ')}"/>${o.p === null ? '' : `<path class="pdash" d="M${L} ${y(o.p)}H${W - R}"/>`}<text class="nm" x="2" y="12">Fréquence</text><text class="nm" x="${W - R}" y="${H - 4}" text-anchor="end">Nombre d’essais</text></svg></div>`;
  },
  methodGraphHtml(bar) {
    const two = !!bar.graphs, W = two ? 150 : 300, H = two ? 120 : 188, L = two ? 26 : 36, B = two ? 20 : 38, T = two ? 6 : 22, R = 8;
    const one = g => {
      if (g.xmin < 0) return this._planeGraph(g);   // repère complet
      const lo = g.ymin || 0, x = v => Math.round((L + v / g.xmax * (W - L - R)) * 10) / 10, y = v => Math.round((H - B - (v - lo) / (g.ymax - lo) * (H - B - T)) * 10) / 10;
      const sg = v => String(Math.round(v * 100) / 100).replace('-', '−').replace('.', ',');
      const seq = (max, step, min = 0) => Array.from({ length: Math.floor(max / step) - Math.ceil(min / step) + 1 }, (_, i) => (Math.ceil(min / step) + i) * step);
      const grid = seq(g.xmax, g.xs).map(v => `<line class="gr" x1="${x(v)}" y1="${y(lo)}" x2="${x(v)}" y2="${y(g.ymax)}"/>${g.marks ? '' : `<text x="${g.names && v > 99 && v === g.xmax ? W - 1 : x(v)}" y="${H - B + (two ? 12 : 15)}" text-anchor="${g.names && v > 99 && v === g.xmax ? 'end' : 'middle'}">${v}</text>`}`).join('')
        + seq(g.ymax, g.ys, lo).map(v => `<line class="gr" x1="${x(0)}" y1="${y(v)}" x2="${x(g.xmax)}" y2="${y(v)}"/>${v && !g.marks ? `<text x="${L - 4}" y="${y(v) + 5}" text-anchor="end">${sg(v)}</text>` : ''}`).join('');
      const tiny = [...(g.mx ? seq(g.xmax, g.mx).map(v => `<line class="gr grm" x1="${x(v)}" y1="${y(lo)}" x2="${x(v)}" y2="${y(g.ymax)}"/>`) : []), ...(g.my ? seq(g.ymax, g.my, lo).map(v => `<line class="gr grm" x1="${x(0)}" y1="${y(v)}" x2="${x(g.xmax)}" y2="${y(v)}"/>`) : [])].join('');   // petit quadrillage
      // « marks » : seules les deux valeurs du point sont écrites, au bout des pointillés
      const marks = g.marks ? `<text class="nm" x="${L - 4}" y="${y(g.guide[1]) + 4}" text-anchor="end">${sg(g.guide[1])}</text><text class="nm" x="${x(g.guide[0])}" y="${y(0) + (g.guide[1] < 0 ? -5 : 15)}" text-anchor="middle">${sg(g.guide[0])}</text><text x="${L - 4}" y="${y(0) + 4}" text-anchor="end">0</text>` : '';
      const axes = `<path class="ax" d="M${x(0)} ${y(g.ymax)}V${y(lo)}M${x(0)} ${y(0)}H${x(g.xmax)}"/>`;
      const lines = [...g.lines, ...(g.curves || []).map(c => FoncKit.smooth(c))].map(l => `<polyline points="${l.map(p => `${x(p[0])},${y(p[1])}`).join(' ')}"/>`).join('');
      const guide = (g.guides || (g.guide ? [g.guide] : [])).map(p => `<path class="gd" d="M${x(p[0])} ${y(0)}V${y(p[1])}H${x(0)}"/>`).join('');
      const nm = this._letters(g.pts, x, y, 7, [-5, 12], [], W - 6), dots = g.pts.map((p, i) => `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4"/>${nm[i]}`).join('');
      const names = `${g.yl ? `<text class="nm" x="2" y="12">${g.yl}</text>` : ''}${g.xl ? `<text class="nm" x="${W - R}" y="${H - 5}" text-anchor="end">${g.xl}</text>` : ''}`;
      const cross = g.cross ? `<path class="no" d="M${W - 30} 8l18 18m0-18l-18 18"/>` : '';
      const tags = (g.ln || []).map(z => `<text class="nm" x="${x(z[0])}" y="${y(z[1]) + 5}" text-anchor="middle">${z[2]}</text>`).join('');   // droites nommées
      return `<svg${g.ln ? ' class="multi"' : ''} viewBox="0 0 ${W} ${H}">${tiny}${grid}${axes}${lines}${guide}${dots}${marks}${names}${tags}${cross}</svg>`;
    };
    return `<div class="mbar mgraph${two ? ' two' : ''}" aria-hidden="true">${[].concat(bar.graph || bar.graphs).map(one).join('')}</div>`;
  },

  // Plaque rectangulaire (à l'échelle) avec n carrés retirés dans les coins, une cote par côté
  methodCutHtml(c) {
    const k = Math.min(190 / c.w, 96 / c.h), W = c.w * k, H = c.h * k, s = Math.max(14, Math.min(H, W) * 0.24), X = 52, Y = 6, at = [[0, 0], [W - s, 0], [W - s, H - s], [0, H - s]].slice(0, c.n);
    return `<div class="mbar mcut" aria-hidden="true"><svg viewBox="0 0 ${Math.round(W + 66)} ${Math.round(H + 26)}"><rect class="fg" x="${X}" y="${Y}" width="${W}" height="${H}"/>${at.map(([a, b]) => `<rect class="out" x="${X + a}" y="${Y + b}" width="${s}" height="${s}"/><text x="${X + a + s / 2}" y="${Y + b + s / 2 + 4}" text-anchor="middle">${c.mark}</text>`).join('')}<text x="${X + W / 2}" y="${Y + H + 16}" text-anchor="middle">${c.lab ? c.lab[0] : c.w + ' cm'}</text><text x="${X - 5}" y="${Y + H / 2 + 5}" text-anchor="end">${c.lab ? c.lab[1] : c.h + ' cm'}</text></svg></div>`;
  },

  // Deux figures de même forme (schéma, pas à l'échelle) : longueurs au-dessous et à côté, opération au-dessus de la flèche
  methodSimHtml(bar) {
    const s = bar.sim, small = [56, 40], big = [100, 72], [w1, h1] = s.up ? small : big, [w2, h2] = s.up ? big : small, base = 84;
    const shape = (x, w, h, l) => {
      const y = base - h, body = s.shape === 'tri' ? `<path class="fg" d="M${x} ${base}H${x + w}L${x + w * 0.3} ${y}Z"/>` : `<rect class="fg" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      // 2 longueurs : largeur (à gauche, écrite au-dessus de la figure) et longueur (dessous) ; 1 longueur : la base
      return body + `<text x="${x + w / 2}" y="${base + 14}" text-anchor="middle">${l[l.length - 1]}</text>${l.length > 1 ? `<text x="${x + 4}" y="${y + h / 2 + 4}">${l[0]}</text>` : ''}`;
    };
    const no = s.no ? `<path class="no" d="M262 6l18 18m0-18l-18 18"/>` : '';
    return `<div class="mbar msim" aria-hidden="true"><svg viewBox="0 0 290 102">${shape(10, w1, h1, s.from)}<path class="ar" d="M126 56h44m-8 -6l8 6l-8 6"/><text class="op" x="148" y="44" text-anchor="middle">${s.op}</text>${shape(180, w2, h2, s.to)}${no}</svg></div>`;
  },

  // Demi-droite graduée : de 0 à `max`, chaque unité partagée en `den` parts.
  // `mark` : point à mark/den avec son trait ; `points` : [{ i: graduation, l: nom }] ; `arcs` : bonds depuis 0 (un nombre, ou plusieurs groupes [5, 2])
  methodLineHtml(bar) {
    const { den, max, mark, points, arcs, half } = bar.line, total = den * max, pc = i => Math.round(i * 1000 / total) / 10, at = i => `left:${pc(i)}%`;
    // `half` : de 0 à 1, seuls les repères 0, 0,5 et 1 sont tracés (comparer à la moitié)
    const ticks = (half ? [0, total / 2, total] : Array.from({ length: total + 1 }, (_, i) => i)).map(i => `<i class="${half || !(i % den) ? 'u' : ''}" style="${at(i)}"></i>`).join('');
    const units = Array.from({ length: max + 1 }, (_, k) => `<b style="${at(k * den)}">${k}</b>`).join('') + (half ? `<b style="${at(total / 2)}">0,5</b>` : '');
    const hops = [].concat(arcs || []).flatMap((n, g) => Array(n).fill(g)).map((g, i) => `<s class="${g % 2 ? 'alt' : ''}" style="${at(i)};width:${pc(1)}%"></s>`).join('');
    const dots = (points || []).map(p => `<em style="${at(p.i)}"></em><span class="mp" style="${at(p.i)}">${p.l}</span>`).join('');
    const last = mark ? `<span class="done" style="width:${pc(mark)}%"></span>` : '';
    const pt = mark ? `<span class="pt" style="${at(mark)}">${mark}/${den}<br>▼</span>` : '';
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mline${half ? ' half' : ''}${hops ? ' hops' : ''}${points ? ' named' : ''}" aria-hidden="true"><span class="ax"></span>${last}${ticks}${units}${hops}${dots}${pt}</div></div>`;
  },

  // Produits en croix : deux fractions [a, b, c, d] = a/b et c/d, reliées en X ; les deux calculs dessous
  methodCrossHtml(bar) {
    const [a, b, c, d] = bar.cross, f = (n, m) => `<span class="mx-f"><b>${n}</b><i></i><b>${m}</b></span>`;
    return `<div class="mbar"><div class="mcross" aria-hidden="true">${f(a, b)}<svg viewBox="0 0 100 100" preserveAspectRatio="none"><line class="one" x1="0" y1="22" x2="100" y2="78" vector-effect="non-scaling-stroke"/><line class="two" x1="0" y1="78" x2="100" y2="22" vector-effect="non-scaling-stroke"/></svg>${f(c, d)}</div><div class="mx-eq" aria-hidden="true"><span class="one">${a} × ${d} = ${a * d}</span><span class="two">${b} × ${c} = ${b * c}</span></div></div>`;
  },

  // Carré unité : `col` colonnes colorées sur `cols`, puis `row` lignes hachurées sur `rows`
  methodSquaresHtml(bar) {
    const s = bar.squares, cells = Array.from({ length: s.cols * s.rows }, (_, i) => `<i class="${i % s.cols < s.col ? 'c' : ''}${Math.floor(i / s.cols) < s.row ? ' r' : ''}"></i>`).join('');
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="msq" style="--cols:${s.cols}" aria-hidden="true">${cells}</div></div>`;
  },

  // Segment [AB] partagé en `parts` parts égales : longueur au-dessus, flèche sur la graduation `arrow`, étiquettes sous les graduations
  methodSegHtml(bar) {
    const { parts, total, arrow, labels } = bar.seg, at = i => `left:${Math.round(i * 1000 / parts) / 10}%`;
    const ticks = Array.from({ length: parts + 1 }, (_, i) => `<i class="${i % parts ? '' : 'u'}" style="${at(i)}"></i>`).join('');
    const labs = (labels || []).map((l, i) => (l ? `<span class="ms-lab" style="${at(i)}">${l}</span>` : '')).join('');
    return `<div class="mbar"><div class="mbar-top">[AB] = ${total}</div><div class="mseg${labels ? ' labelled' : ''}" aria-hidden="true">${arrow ? `<span class="ms-arrow" style="${at(arrow)}">?<br>▼</span>` : ''}<span class="ax"></span>${ticks}<b style="left:0">A</b><b style="left:100%">B</b>${labs}</div></div>`;
  },

  // Guide-âne : droites parallèles numérotées, segment posé en biais de la droite 0 à la dernière
  methodGuideHtml(bar) {
    const { parts, labels = [] } = bar.guide, gap = 26, y = k => 14 + k * gap, x = k => 18 + k * 50 / parts;
    const rows = Array.from({ length: parts + 1 }, (_, k) => `<span class="mg-row" style="top:${y(k)}px"><b>${k}</b></span>`).join('');
    const dots = Array.from({ length: parts + 1 }, (_, k) => `<em style="left:${x(k)}%;top:${y(k)}px"></em>${k === 0 || k === parts ? `<span class="mg-end" style="left:${x(k)}%;top:${y(k)}px">${k ? 'B' : 'A'}</span>` : ''}${labels[k] ? `<span class="mg-lab" style="left:${x(k)}%;top:${y(k)}px">${labels[k]}</span>` : ''}`).join('');
    return `<div class="mbar"><div class="mguide" style="height:${y(parts) + 22}px" aria-hidden="true">${rows}<svg width="100%" height="100%" viewBox="0 0 100 ${y(parts) + 22}" preserveAspectRatio="none"><line x1="${x(0)}" y1="${y(0)}" x2="${x(parts)}" y2="${y(parts)}" vector-effect="non-scaling-stroke"/></svg>${dots}</div></div>`;
  },

  // Diagramme en barres verticales (statistiques) : hauteurs proportionnelles, repère (moyenne), barres inconnues en pointillés
  methodChartHtml(bar, opts) {
    const ch = bar.chart, sel = opts.selected || [];
    const cols = Array.from({ length: bar.n }, (_, i) => {
      const cls = `mcol${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${ch.unk.includes(i) ? ' unk' : ''}`;
      const inner = `<span class="mcol-v">${bar.labels[i] == null ? '' : bar.labels[i]}</span><span class="mcol-fill" style="height:${Math.max(6, Math.round(ch.hs[i] / ch.max * 100))}%"></span>`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
    }).join('');
    const line = ch.line ? `<div class="mchart-line" style="bottom:${Math.round(ch.line.v / ch.max * 100)}%"><span>${ch.line.label}</span></div>` : '';
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mchart${ch.hide ? ' hide' : ''}">${line}${cols}</div></div>`;
  },

  // Tableau à 2 lignes (proportionnalité, tableau de gains) : labels = ligne du haut puis ligne du bas
  methodTableHtml(bar, opts) {
    const t = bar.table, c = t.c, sel = opts.selected || [];
    const cols = `${t.labw || 48}px ${Array.from({ length: c }, (_, i) => (i ? `${t.labw ? 4 : 22}px ` : '') + '1fr').join(' ')}`;
    const cell = i => {
      const cls = `mcell${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${bar.labels[i] === '?' ? ' unk' : ''}`;
      const lab = bar.labels[i] == null ? '' : bar.labels[i];
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${lab}</button>` : `<div class="${cls}">${lab}</div>`;
    };
    const row = (r, label) => `<b class="mt-lab">${label}</b>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-gap">${(t.gaps || [])[i - 1] || ''}</span>` : '') + cell(r * c + i)).join('')}`;
    const ops = t.ops && t.ops.length ? `<span></span>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-op">${t.ops[i - 1] || ''}</span>` : '') + '<span></span>').join('')}` : '';
    const heads = t.heads ? `<span></span>${t.heads.map((h, i) => (i ? '<span></span>' : '') + `<span class="mt-head">${h}</span>`).join('')}` : '';
    if (t.vertical) { // flèches ↓ entre les deux lignes : l'opération relie la ligne du haut à celle du bas, colonne par colonne
      const vc = `48px repeat(${c}, 1fr)`, vrow = r => `<b class="mt-lab">${t.labels[r]}</b>${Array.from({ length: c }, (_, i) => cell(r * c + i)).join('')}`;
      const vops = `<span></span>${Array.from({ length: c }, (_, i) => `<span class="mt-vop">${t.vops && t.vops[i] ? `↓ ${t.vops[i]}` : ''}</span>`).join('')}`;
      return `<div class="mbar mtable" style="grid-template-columns:${vc}">${vrow(0)}${vops}${vrow(1)}</div>`;
    }
    if (t.ops && t.ops.length) { // l'opération se lit ENTRE les deux lignes : elle s'applique aux deux (cellule de liaison sur 2 lignes)
      const off = t.heads ? 1 : 0, at = (r, col, span) => `grid-row:${r}${span ? ' / span 2' : ''};grid-column:${col}`;
      const cellAt = (r, i) => cell(r * c + i).replace(/^<(\w+)/, `<$1 style="${at(r + 1 + off, 2 + 2 * i)}"`);
      const parts = [t.heads ? `<span style="grid-row:1;grid-column:1"></span>${t.heads.map((h, i) => `<span class="mt-head" style="grid-row:1;grid-column:${2 + 2 * i}">${h}</span>`).join('')}` : ''];
      for (let r = 0; r < 2; r++) parts.push(`<b class="mt-lab" style="${at(r + 1 + off, 1)}">${t.labels[r]}</b>`, ...Array.from({ length: c }, (_, i) => cellAt(r, i)));
      for (let i = 1; i < c; i++) parts.push(`<span class="mt-link" style="${at(1 + off, 1 + 2 * i, true)}"><span class="mt-op">${t.ops[i - 1] || ''}</span><span class="mt-ar">→</span></span>`);
      return `<div class="mbar mtable" style="grid-template-columns:${cols}">${parts.join('')}</div>`;
    }
    return `<div class="mbar mtable" style="grid-template-columns:${cols}">${heads}${ops}${row(0, t.labels[0])}${row(1, t.labels[1])}</div>`;
  },

  // --- Manipulation « Couper la barre » : l'élève choisit en combien de parts, la barre se redécoupe ---
  cutHtml(act, firstBar) {
    return `<div id="cut-bar">${this.methodBarHtml(firstBar || MethodKit.cutBar(1))}</div>
      <div class="cut-chips" role="group" aria-label="Nombre de parts">${act.choices.map(k => `<button type="button" class="cut-chip" data-k="${k}">✂️ ${k} parts</button>`).join('')}</div>
      <div id="cut-msg" class="cut-msg" aria-live="polite">Choisis en combien de parts couper la barre.</div>`;
  },
  bindCut(root, act, onOk) {
    let solved = false;
    root.querySelectorAll('.cut-chip').forEach(chip => chip.addEventListener('click', () => {
      if (solved) return;
      const k = Number(chip.dataset.k), msg = root.querySelector('#cut-msg');
      root.querySelector('#cut-bar').innerHTML = this.methodBarHtml(MethodKit.cutBar(k));
      root.querySelectorAll('.cut-chip').forEach(c => c.classList.toggle('sel', c === chip));
      if (k === act.ok) { solved = true; chip.classList.add('ok'); msg.className = 'cut-msg ok'; msg.textContent = `✅ ${act.why}`; onOk(); }
      else { msg.className = 'cut-msg ko'; msg.textContent = `Avec ${k} parts, chaque part vaut ${MethodKit.fmtPct(100 / k)} %. ${act.hint || `On cherche des parts de ${act.u} %`} : essaie encore !`; }
    }));
  }
});
