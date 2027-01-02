/* ===== 8 · UI MINI-PROBLÈMES : dessins de la deuxième série de 6e (cadre 320 × 150, outils donnés par UI.storyHtml). c.tri = avec le coup de pouce, c.end = dans la correction ===== */
Object.assign(UI.storyScenes, {
  lampes(c, { T, box }) {
    let o = box('stsky'); const lamp = (x, y, r) => `<circle class="stseat on" cx="${x}" cy="${y}" r="${r}"/>`;
    const pack = (x, y, z, n) => { const k = n / (n % 2 ? 1 : 2), rows = n % 2 ? 1 : 2, w = k * 2.6 * z + z; let s = `<rect class="stpen" x="${x - w / 2}" y="${y}" width="${w}" height="${rows * 2.6 * z + z}" rx="${z}"/>`; for (let i = 0; i < n; i++) s += lamp(x - w / 2 + 1.8 * z + (i % k) * 2.6 * z, y + 1.8 * z + Math.floor(i / k) * 2.6 * z, z); return s; };
    if (!c.tri) return o + pack(85, 34, 9, c.s) + pack(235, 34, 9, c.l) + T(85, 118, `${c.ps} €`, 'stbig') + T(235, 118, `${c.pl} €`, 'stbig');
    const row = (y, parts) => { const tot = parts.reduce((t, n) => t + n, 0), s = 214 / Math.max(26, tot); let x = 20, r = ''; for (const n of parts) { r += `<rect class="stcase${n === c.l ? ' alt' : ''}" x="${x}" y="${y}" width="${n * s - 2}" height="26" rx="4"/>` + T(x + n * s / 2 - 1, y + 18, n); x += n * s; } return r + T(280, y + 18, '? €', 'stq'); }, rep = (n, k) => Array(k).fill(n);
    return o + row(18, rep(c.s, Math.ceil(c.N / c.s))) + row(60, rep(c.l, Math.ceil(c.N / c.l))) + row(102, [...rep(c.s, c.i), ...rep(c.l, c.j)]);
  },
  sable(c, { T, box }) {
    const G = 108, g = G / c.f, x = 50, X = 180, Y = 122; let o = box('stsea') + `<rect class="stpen sand" x="${x}" y="${Y - g}" width="${g}" height="${g}"/><rect class="stpen sand" x="${X}" y="${Y - G}" width="${G}" height="${G}"/>`, d = '';
    if (c.tri) { for (let i = 1; i < c.f; i++) d += `M${X + i * g} ${Y - G}v${G}M${X} ${Y - i * g}h${G}`; o += `<path class="stmark" d="${d}"/>` + T(X + g / 2, Y - g / 2 + 5, `${c.s} sacs`); }
    return o + T(x + g / 2, Y - g / 2 + 5, `${c.s} sacs`) + T(x + g / 2, Y + 18, `${c.c} m`) + T(X + G / 2, Y + 18, `${c.c * c.f} m`);
  },
  forces(c, { T, E, box }) {
    let o = box('stsky'); if (!c.tri) return o + E(160, 78, '🐢', 60) + '<rect class="sthull" x="96" y="86" width="128" height="12" rx="4"/><rect class="stpen" x="116" y="98" width="88" height="34" rx="6"/>' + T(160, 121, '… kg', 'stbig');
    const low = c.P - c.P / c.a, s = 186 / Math.max(c.P, low * (1 + 1 / c.b)), bar = (y, w, n, name, txt, more) => { let r = `<text x="10" y="${y + 17}">${name}</text>`; for (let i = 0; i < n; i++) r += `<rect class="stcase${more && i === n - 1 ? ' on' : ''}" x="${86 + i * w / n}" y="${y}" width="${w / n}" height="24"/>`; return r + (txt ? T(86 + w / 2, y + 17, txt) : ''); };
    return o + bar(16, c.P * s, c.a, 'Avant', '') + bar(60, low * s, c.b, 'Malade', '') + bar(104, low * s * (c.b + 1) / c.b, c.b + 1, 'Après', '', true) + T(302, 33, `${c.P}`) + T(302, 77, '?', 'stq') + T(302, 121, '?', 'stq');
  },
  phare(c, { T, L, box }) {
    const house = (x, y, t, v) => `<path class="stpen" d="M${x - 9} ${y + 46}l4 -34h10l4 34z"/><rect class="stseat on" x="${x - 7}" y="${y}" width="14" height="12" rx="2"/>` + T(x, y + 64, t, 'stname') + T(x, y + 82, `${v} s`);
    if (!c.tri) return box('stsea') + ['Nord', 'Est', 'Sud'].map((t, i) => house(64 + 96 * i, 30, t, c.V[i])).join('');
    const x = 36, w = 248, n = c.n - 1; let o = box('stsky') + L('starr', [x, 84], [x + w, 84]);
    for (let i = 0; i <= n; i++) o += `<path class="stmark" d="M${x + w * i / n} 76v16"/>` + T(x + w * i / n, 66, '✨') + (i ? T(x + w * (i - 0.5) / n, 106, '?', 'stq') : '');
    return o + T(x, 126, '0 s') + T(x + w, 126, `${c.D} s`) + T(160, 30, `éclats : ${c.n}`);
  },
  routes(c, { T, E, box }) {
    const way = (y, k, d, v, t) => { const s = 210 / Math.max(c.a, c.b), x = 160 - d * s / 2; let r = `<path class="stmark" d="M${x} ${y}h${d * s}"/>`; if (c.tri) for (let i = 0; i <= d / v + 0.001; i++) r += `<path class="stmark" d="M${x + i * v * s} ${y - 7}v14"/>` + (i + 1 <= d / v + 0.001 ? T(x + (i + 0.5) * v * s, y - 9, '1 h', 'stred') : ''); return r + T(160, y + 22, `${t} : ${d} km`); };
    const o = box('stsea') + '<path class="stland" d="M0 46h22v58h-22zM298 46h22v58h-22z"/>';
    return o + way(40, 0, c.a, c.v, 'lagon') + way(112, 1, c.b, c.w, 'large') + E(24, 84, '🛶') + E(296, 84, '🛖');
  },
  voiles(c, { T, L, box }) {
    const s = Math.min(176 / c.A, 100 / c.B), x = 18, y = 62 - c.B * s / 2, W = c.A * s, H = c.B * s, sx = Math.min(300 - c.a * s, x + W + 44), sy = 62 + c.b * s / 2; let o = box('stsea') + `<rect class="stpen" x="${x}" y="${y}" width="${W}" height="${H}"/>`, d = '';
    if (c.tri) { const w = c.a * s, h = c.b * s; o += `<path class="stland stedge2" d="M${x} ${y + H}h${w}l${-w} ${-h}z"/>` + L('stleg', [x + w, y + H], [x + w, y + H - h], [x, y + H - h], [x + w, y + H]); }
    if (c.end) { for (let i = 0; i < c.A / c.a; i++) for (let j = 0; j < c.B / c.b; j++) d += `M${x + i * c.a * s} ${y + j * c.b * s}h${c.a * s}v${c.b * s}h${-c.a * s}zl${c.a * s} ${c.b * s}`; o += `<path class="stedge" d="${d}"/>`; }
    return o + T(x + W / 2, 138, `${c.A} m sur ${c.B} m`) + `<path class="stland stedge2" d="M${sx} ${sy}h${c.a * s}l${-c.a * s} ${-c.b * s}z"/>` + L('stang', [sx + 9, sy], [sx + 9, sy - 9], [sx, sy - 9]) + T(sx + c.a * s / 2, sy + 17, `${c.a} m`) + T(sx - 18, sy - c.b * s / 2 + 5, `${c.b} m`);
  }
});
