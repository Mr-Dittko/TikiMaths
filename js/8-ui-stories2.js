/* ===== 8 · UI MINI-PROBLÈMES : dessins des problèmes de 6e et de 5e (cadre 320 × 150, outils donnés par UI.storyHtml). c.tri = avec le coup de pouce, c.end = dans la correction ===== */
Object.assign(UI.storyScenes, {
  enclos(c, { T, box }) {
    const s = Math.min(284 / c.R.reduce((t, r) => t + r[0], 0), 96 / Math.max(...c.R.map(r => r[1]))), W = c.R.reduce((t, r) => t + r[0] * s, 0), gap = (320 - W) / 4; let x = gap, o = box('stsand');
    for (const [a, b] of c.R) { const w = a * s, h = b * s, y = 62 - h / 2;
      o += `<rect class="stpen" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      if (c.tri) { let d = ''; for (let i = 1; i < a; i++) d += `M${x + i * s} ${y}v${h}`; for (let i = 1; i < b; i++) d += `M${x} ${y + i * s}h${w}`; o += `<path class="stgrid" d="${d}"/>`; }
      o += T(x + w / 2, 134, `${a} × ${b}`); x += w + gap; }
    return o;
  },
  plages(c, { T, box, n }) {
    const s = 250 / Math.max(...c.l); let o = box('stsea');
    c.l.forEach((l, i) => { const y = 24 + 70 * i, w = l * s; o += `<rect class="stsand" x="20" y="${y}" width="${w}" height="30" rx="4"/>`;
      for (let k = 0; k < Math.round(c.d[i] / 10); k++) o += `<circle class="sttrash" cx="${20 + w * (k + 0.5) / Math.round(c.d[i] / 10)}" cy="${y + (k % 2 ? 21 : 10)}" r="3"/>`;
      if (c.tri) { let d = ''; for (let k = 0; k <= Math.max(l, 100); k += 100) d += `M${20 + k * s} ${y - 4}v38`; o += `<path class="stmark" d="${d}"/>` + (i ? '' : T(20 + 50 * s, y - 8, '100 m')); }
      o += `<text x="20" y="${y + 46}">${n(l)} m, ${c.d[i]} déchets</text>`; }); o += T(256, 70, '● ≈ 10 déchets', 'stred');
    return o;
  },
  seau(c, { T, E, L, box }) {
    const g = Math.min(280 / c.d, 126 / (Math.max(c.a, c.b) + c.a + 0.4)), X = 160 - c.d * g / 2, Y = 16 + Math.max(c.a, c.b) * g, px = k => X + k * g, up = Math.max(c.a, c.b), down = Math.floor((150 - Y) / g); let d = '', o = box('stsand') + `<rect class="stsea" x="0" y="${Y}" width="320" height="${150 - Y}"/>`;
    for (let k = -1; k <= c.d + 1; k++) d += `M${px(k)} ${Y - up * g}V${Y + down * g}`; for (let k = -up; k <= down; k++) d += `M${px(-1)} ${Y + k * g}H${px(c.d + 1)}`;
    o += `<path class="stgrid" d="${d}"/>` + L('stleg', [0, Y], [320, Y]);
    if (c.tri) o += L('stdash', [px(0), Y - c.a * g], [px(0), Y + c.a * g]) + `<circle class="stpost" cx="${px(0)}" cy="${Y + c.a * g}" r="5"/><text x="${px(0) + 8}" y="${Y + c.a * g + 4}">symétrique</text>`;
    if (c.end) o += L('sthyp', [px(0), Y + c.a * g], [px(c.d), Y - c.b * g]) + L('stleg', [px(0), Y - c.a * g], [px(c.x), Y], [px(c.d), Y - c.b * g]);
    c.P.forEach((p, i) => { o += `<circle class="stbuoy" cx="${px(p)}" cy="${Y}" r="4.5"/>` + T(px(p), Y + 17, 'PQR'[i], 'stname'); });
    return o + `<circle class="stdot" cx="${px(0)}" cy="${Y}" r="3"/>` + T(px(0) - 9, Y + 14, 'H', 'stname') + E(px(0), Y - c.a * g + 7, '⛺', 20) + E(px(c.d), Y - c.b * g + 7, '🐢', 20);
  },
  traversees(c, { T, E, box }) {
    let o = box('stsea') + '<rect class="stsand" x="0" y="0" width="56" height="150"/><rect class="stsand" x="264" y="0" width="56" height="150"/>', w = 22 * c.p;
    o += `<path class="sthull" d="M${160 - w / 2 - 8} 46h${w + 16}l-12 22h-${w - 8}z"/>`;
    for (let i = 0; i < c.p; i++) o += `<circle class="${i || !c.tri ? 'stseat' : 'stseat on'}" cx="${160 - w / 2 + 11 + 22 * i}" cy="38" r="8"/>`;
    o += T(28, 62, c.n, 'stbig') + E(28, 40, '👥', 22) + T(160, 90, c.tri ? '● Teva' : `${c.p} places`, c.tri ? 'stred' : '') + E(292, 52, '🏝️', 24);
    if (c.tri) o += ['aller', 'retour', 'aller', '…'].map((t, i) => `<rect class="stcase" x="${34 + 66 * i}" y="104" width="58" height="32" rx="6"/>` + T(63 + 66 * i, 125, t)).join('');
    return o;
  },
  eau(c, { T, E, box }) {
    let o = box('stsky') + `<rect class="stpen" x="20" y="18" width="70" height="72" rx="6"/><rect class="stsea" x="22" y="34" width="66" height="54"/>` + T(55, 66, `${c.S} L`, 'stbig');
    for (let i = 0; i < c.n; i++) o += E(118 + 35 * i, 62, '🧍', 24);
    if (!c.tri) return o + T(160, 122, `${c.n} personnes`);
    const N = c.j + c.r, w = Math.min(34, 290 / N), x = 160 - w * N / 2; for (let i = 0; i < N; i++) o += `<rect class="stcase${i < c.j ? '' : ' res'}" x="${x + w * i + 1}" y="100" width="${w - 2}" height="24" rx="4"/>` + T(x + w * (i + 0.5), 117, i + 1);
    return o + T(x + w * c.j / 2, 141, 'voyage') + T(x + w * (c.j + c.r / 2), 141, 'réserve');
  },
  passe(c, { T, E, L, box }) {
    const s = 25, x = 160 - c.c * s / 2, X = x + c.c * s; let o = box('stsea') + `<path class="stland" d="M${X + 4} 20h60v36h-56zM${X + 8} 96h56v44h-60z"/>`, d = '';
    if (c.tri) { for (let i = 0; i <= c.c; i++) d += `M${x + i * s} 70v12`; o += `<path class="stmark" d="${d}"/>` + T(x + s / 2, 100, `${c.e} km`); }
    return o + L('stdash', [x, 76], [X, 76]) + E(x - 12, 82, '🛶') + T((x + X) / 2, 62, c.tri ? '? km' : `${c.c} cm`, c.tri ? 'stq' : '') + L('starr', [24, 136], [24 + s, 136]) + `<path class="stmark" d="M24 131v10M${24 + s} 131v10"/><text x="${32 + s}" y="141">1 cm pour ${c.e} km</text>`;
  },
  compter(c, { T, box }) {
    const per = Math.ceil(c.O / (c.tri ? 3 : 4)), g = Math.min(22, 290 / per), x = 160 - per * g / 2; let o = box('stsea');
    for (let i = 0; i < c.O; i++) o += `<circle class="${i % (c.O / c.f) ? 'stturtle' : 'stturtle on'}" cx="${x + g * (i % per + 0.5)}" cy="${18 + 20 * Math.floor(i / per)}" r="6.5"/>`;
    if (!c.tri) return o + T(160, 118, `● ${c.f} marquées sur ${c.O} observées`, 'stred');
    return o + T(160, 84, `${c.f} marquées sur ${c.O} observées`) + `<rect class="stcase" x="20" y="98" width="280" height="24" rx="4"/><rect class="stcase on" x="20" y="98" width="${280 * c.f / c.O}" height="24" rx="4"/>` + T(20 + 140 * c.f / c.O, 115, c.M, 'stwhite') + T(160, 116, '?', 'stq') + T(160, 140, `tout le lagon : ${c.M} marquées`);
  },
  bassin(c, { T, L, E, n, box }) {
    const x = 70, y = 44, w = 150, h = 66, dx = 44, dy = -24, f = h * 0.55; let o = box('stsky');
    if (c.tri) o += `<path class="stsea" d="M${x} ${y + h}v-${f}l${dx} ${dy}h${w}v${f}l-${dx} ${-dy}z"/><path class="stedge" d="M${x} ${y + h - f}h${w}l${dx} ${dy}"/>`;
    o += `<path class="stedge" d="M${x} ${y}h${w}v${h}h-${w}zM${x} ${y}l${dx} ${dy}h${w}l-${dx} ${-dy}M${x + w + dx} ${y + dy}v${h}l-${dx} ${-dy}"/>` + E(x - 24, y + 8, '🚰', 26) + T(x + w / 2, y + h + 18, `${n(c.a)} m`) + T(x + w + dx / 2 + 26, y + h + 2, `${n(c.b)} m`);
    return c.tri ? o + T(x - 28, y + h - 8, `${n(c.h)} m`) + T(x + w / 2, y + h - 12, '? L', 'stq') : o;
  },
  recepteurs(c, { T, E, L, box }) {
    const s = Math.min(190 / c.D, 320 / (c.a + c.D + c.b + 1)), x = 160 - (c.D + c.b - c.a) * s / 2, X = x + c.D * s, Y = 78; let o = box('stsea');
    if (c.tri) o += `<circle class="stcirc" cx="${x}" cy="${Y}" r="${c.a * s}"/><circle class="stcirc two" cx="${X}" cy="${Y}" r="${c.b * s}"/>` + T(x - c.a * s / 2 - 4, Y - 18, `${c.a} km`) + T(X + c.b * s / 2 + 4, Y - 18, `${c.b} km`) + L('stleg', [x - c.a * s, Y], [x, Y]) + L('stleg', [X, Y], [X + c.b * s, Y]);
    o += L('stdash', [x, Y], [X, Y]) + T((x + X) / 2, Y + 20, `${c.D} km`, 'sthalo') + E(x, Y + 8, '📡', 20) + E(X, Y + 8, '📡', 20); return c.tri ? o : o + E(160, 42, '🐢');
  },
  courant(c, { T, E, L, box }) {
    const ar = (x, X, y) => { const g = X > x ? 1 : -1; return L('starr', [x, y], [X, y]) + L('starr', [X - 7 * g, y - 5], [X, y], [X - 7 * g, y + 5]); }; let o = box('stsea') + E(30, 84, '🏝️', 30) + E(290, 84, '🏝️', 30);
    if (!c.tri) return o + L('stdash', [54, 76], [266, 76]) + E(110, 72, '🛶') + T(160, 100, `${c.d} km`) + ar(120, 200, 124) + T(160, 144, 'courant');
    return o + ar(60, 260, 52) + T(160, 42, `aller : ${c.v} + ${c.c} km/h`) + ar(260, 60, 100) + T(160, 122, `retour : ${c.v} − ${c.c} km/h`) + T(160, 80, `${c.d} km`);
  },
  mat(c, { T, E, box }) {
    if (!c.tri) return box('stsea') + E(70, 76, '⛵', 40) + E(160, 76, '🛶', 40) + E(250, 76, '⛵', 40) + T(70, 112, `tous les ${c.a} j`) + T(160, 112, 'Teva') + T(250, 112, `tous les ${c.b} j`);
    const M = c.v * 0.9, s = 276 / M, one = (y, k, cl) => { let o = `<path class="stmark" d="M24 ${y}H306"/>` + `<circle class="stdot" cx="24" cy="${y}" r="5"/>`; for (let i = 1; i < 3; i++) if (i * k <= M) o += `<circle class="${cl}" cx="${24 + i * k * s}" cy="${y}" r="6"/>` + T(24 + i * k * s, y + 22, i * k); return o + `<text x="24" y="${y - 12}">équipage ${cl === 'stbuoy' ? 1 : 2} : tous les ${k} jours</text>`; };
    return box('stsky') + one(38, c.a, 'stbuoy') + one(108, c.b, 'stpost');
  },
  rocher(c, { T, E, L, n, box }) {
    const s = 44, Z = 46, y = v => Z - v * s, sea = y(c.M), top = y(c.R); let o = `<rect class="stsky" x="0" y="0" width="320" height="150"/><rect class="stsea" x="0" y="${sea}" width="320" height="${150 - sea}"/><path class="strock" d="M112 150L134 ${top + 14}L158 ${top}L186 ${top + 6}L208 ${top + 22}L224 150z"/>` + E(c.tri ? 120 : 164, sea + 2, '🛶') + T(168, Math.min(146, top + 30), 'rocher', 'stwhite');
    if (!c.tri) return o;
    const row = (v, t) => `<path class="stmark" d="M234 ${y(v)}h14"/><text x="252" y="${y(v) + 5}">${t}</text>`;
    return o + L('starr', [241, 8], [241, 142]) + row(0, '0') + row(c.M, `mer ${n(c.M)}`).replace(`y="${y(c.M) + 5}"`, `y="${y(c.M) + (c.M > 0 ? -2 : 13)}"`) + row(c.R, n(c.R)) + L('sthyp', [208, sea], [208, top]) + L('stdash', [164, top], [234, top]) + T(220, (sea + top) / 2 + 8, '?', 'stq');
  }
});
