/* ===== 2 · DATA JEU « LA BALANCE DE TIKI » (équations, 4e) : isoler x en agissant sur les deux plateaux, puis sur les deux membres. Aucun DOM. =====
   Un côté : { a, b } = a boîtes x et le nombre b. Mission : { level, x, sides: [gauche, droite] }.
   Niveau 1 : + et − (1 ou x) sur chaque plateau. Niveau 2 : une opération par plateau. Niveau 3 : équation seule, nombres relatifs. La 4e mission de chaque niveau a x des deux côtés.
   Une opération : { s: signe, n: nombre } ou { s: signe, x: nombre de x }. */
const EqBalance = {
  LEVELS: [{ name: 'Découvrir', text: 'Ajoute ou retire, plateau par plateau.' }, { name: 'Raisonner', text: 'Choisis l’opération et le nombre.' }, { name: 'Sans balance', text: 'L’équation seule, avec des nombres relatifs.' }],
  mission(level, k) {
    const i = (a, b) => LitKit._int(a, b), nz = (a, b) => LitKit._nz(a, b);
    for (; k === 3;) {   // x des deux côtés
      const c = level === 1 ? i(1, 2) : level === 2 ? i(1, 3) : nz(-5, 5), a = level === 1 ? c + 1 : level === 2 ? c + i(2, 5 - c > 2 ? 3 : 2) : nz(-6, 6), x = level === 1 ? i(2, 5) : level === 2 ? i(3, 9) : nz(-9, 9), b = level === 1 ? i(1, 4) : level === 2 ? i(2, 9) : nz(-12, 12), d = (a - c) * x + b, K = Math.abs(a - c);
      if (!d || K > CONFIG.EQ_BALANCE.BOXES || Math.abs(x) < 2 || (level > 1 && (K < 2 || a === -c || Math.abs(b) < 2 || Math.abs(d) < 2 || Math.abs(d) > 40 || K === Math.abs(x)))) continue;
      const m = [{ a, b }, { a: c, b: d }]; return { level, k, x, sides: Math.random() < 0.5 ? m.reverse() : m };
    }
    for (;;) {
      let a = 1, b = 0, x;
      if (level === 1) { b = i(2, 5); x = i(2, 6); }
      else if (level === 2) { x = i(3, 12); a = k ? i(2, 5) : 1; b = k === 1 ? 0 : i(3, 15); }
      else { x = nz(-9, 9); a = k ? -i(2, 6) : 1; b = k === 1 ? 0 : nz(-12, 12); }
      const c = a * x + b, A = Math.abs(a), B = Math.abs(b), C = Math.abs(c);
      if (!c || C === B || x === b || (level > 1 && A > 1 && (A === B || A === C || Math.abs(x) === A)) || (level === 3 && (Math.abs(x) < 2 || (b && B < 2)))) continue;
      const m = [{ a, b }, { a: 0, b: c }], flip = level === 1 ? k === 1 : Math.random() < 0.4;
      return { level, k, x, sides: flip ? m.reverse() : m };
    }
  },
  val(s, x) { return s.a * x + s.b; },
  tilt(sides, x) { return Math.sign(this.val(sides[1], x) - this.val(sides[0], x)); },   // −1 : le côté gauche est plus lourd
  side(s) { return s.a ? EqKit._side(s.a, s.b) : EqKit._R(s.b); },
  line(sides, sign = '=') { return sides.map(s => this.side(s)).join(` ${sign} `).replace(/ /g, '\u00a0'); },
  solved(sides) { const [u, v] = sides[0].a ? sides : [sides[1], sides[0]]; return u.a === 1 && !u.b && !v.a; },
  opText(o) { return `${o.s} ${o.x ? EqKit._A(o.x) : EqKit._P(o.n)}`; },
  same(o, p) { return !!o && !!p && o.s === p.s && o.n === p.n && (o.x || 0) === (p.x || 0); },

  // Une opération sur un côté : { side } ou { why } si elle est impossible. pan : balance (pas de nombre négatif)
  apply(s, o, pan) {
    let r;
    if (o.x) r = { a: s.a + (o.s === '+' ? o.x : -o.x), b: s.b };
    else if (o.s === '+') r = { a: s.a, b: s.b + o.n };
    else if (o.s === '−') r = { a: s.a, b: s.b - o.n };
    else if (o.s === '×') r = { a: s.a * o.n, b: s.b * o.n };
    else {
      r = { a: s.a / o.n, b: s.b / o.n };
      if (!Number.isInteger(r.a)) return { why: s.a === 1 ? 'La boîte x ne se partage pas.' : `On ne partage pas ${EqKit._A(s.a)} en ${o.n} parts entières.`, frac: true };
      if (!Number.isInteger(r.b)) return { why: `${EqKit._R(s.b)} ne se divise pas par ${EqKit._R(o.n)} avec un résultat entier.`, frac: true };
    }
    if (pan && (r.a < 0 || r.b < 0)) return { why: o.x ? (s.a ? `Ce plateau n’a que ${s.a} boîte${s.a > 1 ? 's' : ''}.` : 'Il n’y a pas de boîte à retirer sur ce plateau.') : s.b ? `Ce plateau n’a qu’un poids de ${s.b} : on ne peut pas retirer ${o.n}.` : 'Ce plateau n’a pas de poids : on ne retire que ce qui s’y trouve.' };
    if (Math.abs(r.b) > CONFIG.EQ_BALANCE.MAX || Math.abs(r.a) > CONFIG.EQ_BALANCE.BOXES) return { why: 'Ici, cette opération éloigne de x seul.' };
    return { side: r };
  },
  // Quatre opérations proposées, erreurs habituelles comprises ; ordre fixe : il ne trahit pas la réponse
  options(sides) {
    const [u, v] = sides[0].a ? sides : [sides[1], sides[0]], A = Math.abs(u.a), B = Math.abs(u.b), C = Math.abs(v.b), o = (s, n) => ({ s, n });
    const two = this._both(sides), xo = s => ({ s, x: Math.abs(two) });
    const list = two ? [xo('−'), xo('+'), B ? o(u.b > 0 ? '−' : '+', B) : o('−', C), o('÷', A > 1 ? u.a : 2)] : B && u.a !== 1 ? [o('−', B), o('+', B), o('÷', u.a), o('−', A)] : B ? [o('−', B), o('+', B), o('÷', B), o('−', C)] : [o('÷', u.a), o('−', A), o('+', A), o('×', A)];
    const out = []; for (const p of [...list, o('+', C), o('−', 1), o('+', 1), o('÷', 2), o('×', 2)]) if (out.length < 4 && (p.n || p.x) && !(p.n === 1 && '×÷'.includes(p.s)) && !out.some(q => this.same(p, q))) out.push(p);
    return out.sort((p, q) => '−+÷×'.indexOf(p.s) - '−+÷×'.indexOf(q.s) || (p.n || 0) - (q.n || 0));
  },
  // L'opération utile dans cet état (pour la solution)
  _both(sides) { const [a, c] = sides.map(s => s.a); return a && c ? Math.min(a, c) : 0; },   // x des deux côtés : le plus petit coefficient, sinon 0
  best(sides) { const two = this._both(sides); if (two) return { s: two > 0 ? '−' : '+', x: Math.abs(two) }; const u = sides[0].a ? sides[0] : sides[1]; return u.b ? { s: u.b > 0 ? '−' : '+', n: Math.abs(u.b) } : u.a !== 1 ? { s: '÷', n: u.a } : null; },
  // Coup des niveaux 2 et 3 : ops = [gauche, droite] (null = rien). { ok, sides, tilt, why, bad }
  move(t, sides, ops) {
    const pan = t.level < 3;
    if (!pan && !this.same(ops[0], ops[1])) return { ok: false, bad: true, why: 'L’opération n’est pas la même dans les deux membres : l’égalité n’est plus vraie.' };
    const r = ops.map((o, k) => (o ? this.apply(sides[k], o, pan) : { side: sides[k] })), no = r.find(z => z.why);
    if (no) { const u = sides[0].a ? sides[0] : sides[1]; return { ok: false, bad: !no.frac || !this.same(ops[0], ops[1]), why: no.why + (no.frac && u.b ? ' Isole d’abord le terme en x.' : '') }; }
    const next = r.map(z => z.side), tilt = this.tilt(next, t.x);
    if (tilt) return { ok: true, bad: true, sides: next, tilt, why: `La balance penche ${tilt < 0 ? 'à gauche' : 'à droite'}. ${ops[0] && ops[1] ? 'Choisis la même opération sur les deux plateaux.' : 'Agis sur les deux plateaux.'}` };
    const size = q => { if (this._both(q)) return 1000 + Math.min(...q.map(z => Math.abs(z.a))) + Math.min(...q.map(z => Math.abs(z.b))); const u = q[0].a ? q[0] : q[1]; return Math.abs(u.b) + (u.a === 1 ? 0 : Math.abs(u.a) + (u.a < 0 ? 1 : 0)); };
    return { ok: true, sides: next, tilt: 0, why: size(next) < size(sides) ? '' : 'L’égalité est gardée, mais x n’est pas plus près d’être seul.' };
  },
  // Lignes de calcul : [{ sides, ops: [gauche, droite] | null }]. Au niveau 1, les retraits d'une unité se regroupent.
  addLine(lines, sides) {
    const last = lines[lines.length - 1], d = (p, q) => ({ a: q.a - p.a, b: q.b - p.b }), delta = d(last.sides[0], sides[0]), prev = lines[lines.length - 2];
    if (!delta.a && !delta.b) return lines;
    if (prev) { const all = d(prev.sides[0], sides[0]), was = d(prev.sides[0], last.sides[0]); if ((!was.a && !delta.a) || (!was.b && !delta.b)) return this.addLine(lines.slice(0, -1), sides); if (!all.a && !all.b) return lines.slice(0, -1); }
    const t = [delta.a ? `${delta.a < 0 ? '−' : '+'} ${Math.abs(delta.a) === 1 ? '' : Math.abs(delta.a)}x` : '', delta.b ? `${delta.b < 0 ? '−' : '+'} ${Math.abs(delta.b)}` : ''].filter(Boolean).join(' ');
    return [...lines, { sides, op: t }];
  },
  solution(t) { let s = t.sides, out = [{ sides: s }]; for (let o = this.best(s); o; o = this.best(s)) { s = s.map(u => this.apply(u, o, false).side); out.push({ sides: s, op: this.opText(o) }); } return out; },
  // Vérification finale : la valeur du membre qui contient x
  verify(t) {
    const both = this._both(t.sides), u = t.sides[0].a ? t.sides[0] : t.sides[1], c = this.val(u, t.x), R = v => EqKit._R(v);
    const val = z => (z.a === 1 ? `${R(t.x)}${z.b ? EqKit._pm(z.b) : ''}` : `${R(z.a)} × ${EqKit._P(t.x)}${z.b ? EqKit._pm(z.b) : ''}`), calc = val(u);
    const w = [...new Set([u.a * t.x - u.b, u.a + t.x + u.b, -c, c + 1, c - 1, c + 2])].filter(v => v !== c && (t.level === 3 || v >= 0)).slice(0, 3).map(R);
    return { expr: this.side(u), calc, other: both ? `${val(t.sides[1])} = ${R(c)}` : '', right: R(c), choices: LitKit._mix([R(c), ...w]) };
  }
};
