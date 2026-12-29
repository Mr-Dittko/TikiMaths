/* ===== 5 · ENGINE QR : dessine un QR code sans internet ni bibliothèque. ZÉRO DOM =====
   Norme ISO/IEC 18004 : mode octet, correction M (15 % du dessin peut manquer), versions 1 à 6 (106 caractères au plus). ===== */
const Qr = {
  // Par version : [octets de correction par bloc, nombre de blocs, octets de données par bloc]
  M: [null, [10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27]],
  // Corps à 256 éléments (polynôme 0x11D)
  _mul(a, b) { let r = 0; for (; b; b >>= 1) { if (b & 1) r ^= a; a = (a << 1) ^ (a & 128 ? 0x11D : 0); } return r; },
  _gen(n) { let g = [1], root = 1; for (let i = 0; i < n; i++) { const h = [...g, 0]; g.forEach((c, j) => { h[j + 1] ^= this._mul(c, root); }); g = h; root = this._mul(root, 2); } return g; },
  // Octets de correction d'un bloc : reste de la division par le polynôme générateur
  ecc(data, n) { const g = this._gen(n), r = [...data, ...Array(n).fill(0)]; for (let i = 0; i < data.length; i++) { const c = r[i]; if (c) g.forEach((x, j) => { r[i + j] ^= this._mul(x, c); }); } return r.slice(data.length); },

  // Texte (sans accent) → octets rangés, version ; null si trop long
  _words(text) {
    const src = [...text].map(c => c.charCodeAt(0)); if (src.some(c => c > 127)) return null;
    const v = this.M.findIndex((m, i) => i && src.length + 2 <= m[1] * m[2]); if (v < 1) return null;
    const [ne, nb, nd] = this.M[v], bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >> i) & 1); };
    put(4, 4); put(src.length, 8); src.forEach(c => put(c, 8)); put(0, 4);   // mode octet, longueur, texte, fin
    const all = []; for (let i = 0; i < bits.length; i += 8) all.push(parseInt(bits.slice(i, i + 8).join('').padEnd(8, '0'), 2));
    for (let p = 0xEC; all.length < nb * nd; p ^= 0xEC ^ 0x11) all.push(p);
    const blocks = Array.from({ length: nb }, (_, i) => all.slice(i * nd, (i + 1) * nd)), ecs = blocks.map(b => this.ecc(b, ne)), out = [];
    for (let i = 0; i < nd; i++) blocks.forEach(b => out.push(b[i]));
    for (let i = 0; i < ne; i++) ecs.forEach(b => out.push(b[i]));
    return { v, out };
  },
  MASKS: [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2, (r, c) => (r * c) % 2 + (r * c) % 3, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2],
  _format(mask) { let d = mask << 10; for (let i = 14; i >= 10; i--) if ((d >> i) & 1) d ^= 0x537 << (i - 10); return ((mask << 10) | d) ^ 0x5412; },   // niveau M = 00
  // Texte → grille de 0 et 1 (sans la marge), ou null
  make(text) {
    const W = this._words(text); if (!W) return null;
    const n = 17 + 4 * W.v, g = Array.from({ length: n }, () => Array(n).fill(null)), put = (r, c, v) => { if (r >= 0 && c >= 0 && r < n && c < n) g[r][c] = v ? 1 : 0; };
    for (const [R, C] of [[3, 3], [3, n - 4], [n - 4, 3]]) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const d = Math.max(Math.abs(i), Math.abs(j)); put(R + i, C + j, d !== 2 && d !== 4); }   // trois grands carrés
    if (W.v > 1) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) put(n - 7 + i, n - 7 + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);   // petit carré
    for (let i = 8; i < n - 8; i++) { put(6, i, i % 2 === 0); put(i, 6, i % 2 === 0); }
    // Places du masque : autour des grands carrés, en double
    const F = [[...[0, 1, 2, 3, 4, 5, 7, 8].map(r => [r, 8]), ...[7, 5, 4, 3, 2, 1, 0].map(c => [8, c])], [...[1, 2, 3, 4, 5, 6, 7, 8].map(k => [8, n - k]), ...[7, 6, 5, 4, 3, 2, 1].map(k => [n - k, 8])]];
    F.flat().forEach(([r, c]) => put(r, c, 0)); put(n - 8, 8, 1);
    const free = []; let up = true;
    for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; for (let k = 0; k < n; k++) { const r = up ? n - 1 - k : k; for (const x of [c, c - 1]) if (g[r][x] === null) free.push([r, x]); } up = !up; }
    const bits = W.out.flatMap(b => [7, 6, 5, 4, 3, 2, 1, 0].map(i => (b >> i) & 1));
    let best = null;
    this.MASKS.forEach((M, m) => {
      const q = g.map(r => [...r]), f = this._format(m);
      free.forEach(([r, c], i) => { q[r][c] = (bits[i] || 0) ^ (M(r, c) === 0 ? 1 : 0); });
      F.forEach(list => list.forEach(([r, c], i) => { q[r][c] = (f >> i) & 1; }));
      const s = this._penalty(q); if (!best || s < best.s) best = { s, q };
    });
    return best.q;
  },
  // Défauts qui gênent la lecture (règles de la norme) : on garde le masque qui en a le moins
  _penalty(q) {
    const n = q.length, T = q[0].map((_, c) => q.map(r => r[c])); let s = 0;
    for (const L of [...q, ...T]) { const t = L.join(''); for (const m of t.matchAll(/0{5,}|1{5,}/g)) s += m[0].length - 2; for (let i = 0; i + 11 <= n; i++) { const x = t.slice(i, i + 11); if (x === '10111010000' || x === '00001011101') s += 40; } }
    for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) if (q[r][c] === q[r][c + 1] && q[r][c] === q[r + 1][c] && q[r][c] === q[r + 1][c + 1]) s += 3;
    return s + 10 * Math.floor(Math.abs(q.flat().reduce((a, b) => a + b, 0) * 20 / (n * n) - 10));
  }
};
