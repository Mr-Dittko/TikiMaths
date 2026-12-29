/* ===== 2 · DATA QUESTIONS « FONCTIONS » : 3e, fn10 à fn12 (fonctions affines : reconnaître, tracer la droite, lire a et b). Aucun DOM. Notes : docs/contenu/fonctions_lot3.md =====
   Complète FoncKit (2-fonc.js, 2-fonc3.js). Mêmes familles : `a…` question directe, `b…` en étapes, `c…`, `d…`, `e…` pour les séries. */
Object.assign(FoncKit, {
  // Écriture de ax + b
  aff(a, b) { return !a ? this._v(b) : `${this._co(a)}x${b ? this._add(b) : ''}`; },
  _ab(a, b) { return `a = ${this._v(a)} et b = ${this._v(b)}`; },
  // Déplacement lu sur le quadrillage : [en avant, vers le haut]
  _move(a) { return Number.isInteger(a) ? [1, a] : [2, 2 * a]; },
  _go(a) { const [u, v] = this._move(a); return `quand on avance de ${u}, on ${v > 0 ? 'monte' : 'descend'} de ${Math.abs(v)}`; },

  // ---------- droites dans un repère complet ----------
  // l = [[a, b, nom]] ; chaque droite est coupée aux bords ; son nom est placé loin des autres droites et des axes
  plane(l, o = {}) {
    const w = { xmin: -5, xmax: 5, ymin: -5, ymax: 5, ...o }, cut = l.map(([a, b]) => { const xs = a ? [(w.ymin - b) / a, (w.ymax - b) / a].sort((p, q) => p - q) : [w.xmin, w.xmax], s = Math.max(w.xmin, xs[0]), e = Math.min(w.xmax, xs[1]); return [[s, a * s + b], [e, a * e + b]]; });
    return this.graph({ xl: 'x', yl: 'y', xs: 1, ys: 1, mx: 0, my: 0, lines: cut, ab: l, ln: this._tags(l, cut, w), ...w });
  },
  _tags(l, cut, w) {
    const ux = 28.4, uy = 19.4, far = (x, y, a, b) => Math.abs(a * x + b - y) * uy / Math.hypot(1, a * uy / ux), out = [];
    l.forEach(([a, b, n], i) => {
      if (!n) return;
      let best = null; const [[x0], [x1]] = cut[i], N = Math.hypot(1, a * uy / ux);
      for (let k = 0; k <= 24; k++) for (const s of [-1, 1]) {
        const x = x0 + (x1 - x0) * k / 24, X = x + s * 13 * (a * uy / ux) / N / ux, Y = a * x + b - s * 13 / N / uy;
        if (X < w.xmin + 0.5 || X > w.xmax - 0.5 || Y < w.ymin + 0.5 || Y > w.ymax - 0.5) continue;
        const d = Math.min(...l.filter((_, j) => j !== i).map(z => far(X, Y, z[0], z[1])), X * ux > 0 ? X * ux : -X * ux - 14, Y * uy > 0 ? Y * uy : -Y * uy - 12, ...out.map(z => Math.hypot((z[0] - X) * ux, (z[1] - Y) * uy) - 8), 30);
        if (!best || d > best[3]) best = [X, Y, n, d];
      }
      if (best) out.push(best);
    });
    return out;
  },

  // ---------- fn10 : reconnaître une fonction affine ----------
  _abAny() { for (;;) { const a = this._p([-9, -7, -6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 8]), b = this._int(-12, 12); if (b && Math.abs(a) !== Math.abs(b)) return [a, b]; } },
  // Une écriture de la fonction : ordre habituel, ordre inversé ou parenthèses ; p, q, r : p(x + q) + r
  _form() {
    const k = this._int(0, 2);
    if (k < 2) { const [a, b] = this._abAny(); return { a, b, s: k ? `${this._v(b)} ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x` : this.aff(a, b), e: k ? `On écrit d’abord le terme en x : ${this.aff(a, b)}.` : 'On compare avec ax + b.' }; }
    for (;;) { const p = this._p([-4, -3, -2, 2, 3, 4, 5]), q = this._p([-5, -4, -3, -2, 1, 2, 3, 4, 6]), r = this._p([0, 0, 1, 5, -2, -6]), b = p * q + r; if (b && Math.abs(b) !== Math.abs(p)) return { a: p, b, p, q, r, s: `${p}(x${this._add(q)})${r ? this._add(r) : ''}`.replace('-', '−'), e: `On développe : ${this.aff(p, p * q)}${r ? `${this._add(r)} = ${this.aff(p, b)}` : ''}.` }; }
  },
  _badAb(o) { return [...(o.q && o.q !== o.b ? [this._ab(o.a, o.q)] : []), this._ab(o.b, o.a), this._ab(-o.a, o.b), this._ab(o.a, -o.b)]; },
  a10() {
    const o = this._form(), F = this._name();
    return LitKit._q(`La fonction affine ${F} est définie par ${F}(x) = ${o.s}. On l’écrit sous la forme ax + b. Quels sont a et b ?`, this._ab(o.a, o.b), this._badAb(o), `${o.e} Le nombre qui multiplie x est ${this._v(o.a)}. Le nombre ajouté est ${this._v(o.b)}.`);
  },
  b10() {
    let o; do o = this._form(); while (!o.p); const F = this._name(), { a, b, p, q, r } = o, say = `On écrit ${F}(x) = ${o.s} sous la forme ax + b.`;
    return { ...LitKit._q(`${say} Quels sont a et b ?`, this._ab(a, b), this._badAb(o), o.e), long: say, subs: [
      this._step(`On développe ${this._co(p)}(x${this._add(q)}). Qu’obtient-on ?`, this.aff(p, p * q), [this.aff(p, q), this.aff(p, -p * q), this.aff(p * q, p), this.aff(p, p + q)], `On multiplie x par ${this._v(p)}, puis ${this._v(q)} par ${this._v(p)}.`),
      this._stepSgn('Combien vaut a ?', a, [b, -a, q], `Le nombre qui multiplie x est ${this._v(a)}.`, 'Cherche le nombre qui multiplie x, avec son signe.'),
      this._stepSgn('Combien vaut b ?', b, [q, a, -b], r ? `${this._v(p * q)}${this._add(r)} = ${this._v(b)}` : `Le nombre ajouté est ${this._v(b)}.`, 'Cherche le nombre ajouté au terme en x, avec son signe.')] };
  },
  // Une seule de ces fonctions est affine
  c10() {
    const n = () => this._int(2, 9), m = () => this._int(2, 9), F = this._name(), yes = this._p([() => this.aff(-n(), m()), () => `${n()} − x`, () => `${n()}(x + ${m()})`, () => `x ÷ ${n()} + ${m()}`, () => `${n()}x`, () => `0,${n()}x − ${m()}`])(), pre = s => `${F}(x) = ${s}`;
    const no = LitKit._mix([() => `x² + ${n()}`, () => `x(x + ${n()})`, () => `${n()} ÷ x`, () => `(x − ${n()})²`, () => `${n()}x² − x`]).slice(0, 3).map(f => f());
    return LitKit._q('Une seule de ces fonctions est affine. Laquelle ?', pre(yes), no.map(pre), `${pre(yes)} peut s’écrire sous la forme ax + b. Dans les autres formules, x est au carré, multiplié par lui-même ou au diviseur.`);
  },
  // Dans une situation
  d10() {
    const o = this._sit(), a = o.s.down ? -o.a : o.a, b = o.b, L = o.L;
    return LitKit._q(`${o.s.t(o.a, b)} On note x ${o.s.X}, et ${L}(x) ${o.s.V[1]}. La fonction ${L} est affine : ${L}(x) = ax + b. Quels sont a et b ?`, this._ab(a, b), [this._ab(b, a), this._ab(-a, b), this._ab(a, -b)], `${L}(x) = ${this.aff(a, b)}. Le nombre qui multiplie x est ${this._v(a)}. Pour x = 0, on trouve ${b}.`);
  },

  // ---------- fn11 : tracer la droite ----------
  _abLine(half) { for (;;) { const a = this._p(half ? [-3, -2, -1, -0.5, 0.5, 1, 2, 3, -1.5, 1.5] : [-3, -2, -1, 1, 2, 3]), b = this._int(-4, 4); if (b && Math.abs(b) !== Math.abs(a)) return [a, b]; } },
  _sub1(a, b, x) { return `${Math.abs(a) === 1 ? (a < 0 ? `−${this._par(x)}` : this._v(x)) : `${this._v(a)} × ${this._par(x)}`}${this._add(b)}`; },
  _xy(x, y) { return `(${this._v(x)} ; ${this._v(y)})`; },
  a11() {
    for (;;) {
      const [a, b] = this._abLine(), F = this._name(), x = this._p([-3, -2, -1, 2, 3, 4]), y = a * x + b, on = (u, v) => a * u + b === v, w = [[y, x], [x, a * x - b], [x, -a * x + b], [-x, y], [x + 1, y]].filter(([u, v]) => !on(u, v));
      if (Math.abs(y) > 9 || w.length < 3) continue;
      return LitKit._q(`Quel point est sur la droite qui représente la fonction ${F} : ${F}(x) = ${this.aff(a, b)} ?`, this._xy(x, y), w.map(z => this._xy(...z)), `On calcule l’image de ${this._v(x)} : ${F}(${this._v(x)}) = ${this._sub1(a, b, x)} = ${this._v(y)}. Le point ${this._xy(x, y)} est donc sur la droite.`);
    }
  },
  _three(half) {
    for (;;) {
      const [a, b] = this._abLine(half), near = LitKit._mix([[-a, b], [a, -b], [-a, -b], ...(Number.isInteger(a) && Math.abs(b) < 4 ? [[b, a]] : []), [a, b > 0 ? b - 3 : b + 3], [Math.abs(a) === 1 ? 3 * a : a > 0 ? 1 : -1, b]]).filter(([p, q], i, l) => p && !(p === a && q === b) && Math.abs(q) < 5 && l.findIndex(z => z[0] === p && z[1] === q) === i).slice(0, 2);
      if (near.length < 2) continue;
      const l = LitKit._mix([[a, b], ...near]).map((z, i) => [...z, `d${'₁₂₃'[i]}`]), fig = this.plane(l); if (fig.graph.ln.length < 3 || fig.graph.ln.some(z => z[3] < 13)) continue;   // noms lisibles
      return { a, b, l, fig, k: l.findIndex(z => z[0] === a && z[1] === b) };
    }
  },
  b11() {
    let o, x; do { o = this._three(); x = this._p([1, 2, 3, -1, -2]); } while (Math.abs(o.a * x + o.b) > 5 || o.a * x + o.b === x); const { a, b, l, k } = o, F = this._name(), y = a * x + b, s = this.aff(a, b), say = `Une de ces trois droites représente la fonction ${F} : ${F}(x) = ${s}.`, P = (u, v) => `${this._xy(0, u)} et ${this._xy(x, v)}`;
    return { ...LitKit._q(`${say} Par quels points passe-t-elle ?`, P(b, y), [P(-b, y), P(b, -y || 5), P(a, y), P(-b, -y || 5)], `${F}(0) = ${this._v(b)} et ${F}(${this._v(x)}) = ${this._sub1(a, b, x)} = ${this._v(y)}.`), long: say, figure: o.fig, subs: [
      this._stepSgn('Quelle est l’image de 0 ?', b, [a, -b, a + b], `${F}(0) = ${this._v(a)} × 0${this._add(b)} = ${this._v(b)}`, 'Remplace x par 0.'),
      this._stepSgn(`Quelle est l’image de ${this._v(x)} ?`, y, [-a * x + b, a * x - b, -y], `${F}(${this._v(x)}) = ${this._sub1(a, b, x)} = ${this._v(y)}`, `Remplace x par ${this._v(x)}.`),
      { t: 'Quelle droite passe par ces deux points ?', choices: l.map(z => `(${z[2]})`), right: k, e: `La droite (${l[k][2]}) passe par ${this._xy(0, b)} et par ${this._xy(x, y)}.` }] };
  },
  // Contrôle : un des quatre points n'est pas aligné avec les autres
  c11() {
    for (;;) {
      const [a, b] = this._abLine(), F = this._name(), xs = this._p([[-2, 0, 1, 3], [-3, -1, 1, 2], [-1, 0, 2, 3], [-3, -2, 0, 2], [-2, -1, 1, 3]]), N = this._p(['ABCD', 'EFGH', 'KLMN', 'RSTU']), i = this._int(0, 3), ys = xs.map(x => a * x + b), bad = ys[i] + this._p([-2, 2, -3, 3]), all = [...N].map(n => `Le point ${n}`);
      if ([...ys, bad].some(y => Math.abs(y) > 4) || !bad) continue;
      return { prompt: `On a placé quatre points pour tracer la droite de la fonction ${F} : ${F}(x) = ${this.aff(a, b)}. Un point est mal placé. Lequel ?`, choices: all, answerIndex: i, explain: `${F}(${this._v(xs[i])}) = ${this._sub1(a, b, xs[i])} = ${this._v(ys[i])}. Le point ${N[i]} devrait avoir pour ordonnée ${this._v(ys[i])}. Les trois autres points sont alignés.`, figure: this.plane([], { pts: xs.map((x, j) => [x, j === i ? bad : ys[j], N[j]]) }) };
    }
  },
  d11() {
    const [a, b] = this._abAny(), F = this._name();
    return LitKit._q(`La fonction ${F} est définie par ${F}(x) = ${this.aff(a, b)}. En quel point la droite qui la représente coupe-t-elle l’axe des ordonnées ?`, this._xy(0, b), [this._xy(b, 0), this._xy(0, a), this._xy(0, -b)], `Sur l’axe des ordonnées, l’abscisse est 0. On calcule ${F}(0) = ${this._v(b)}.`);
  },

  // ---------- fn12 : lire a et b sur la droite ----------
  _one(half) { const [a, b] = this._abLine(half); return { a, b, F: this._name(), fig: this.plane([[a, b]]) }; },
  a12() { const o = this._one(true), z = -o.b / o.a; return { ...this._sgn(`Cette droite représente la fonction affine ${o.F} : ${o.F}(x) = ax + b. Combien vaut b ?`, o.b, [Number.isInteger(z) ? z : -o.b, -o.b, Number.isInteger(o.a) ? o.a : o.b + 2], `La droite coupe l’axe des ordonnées à la hauteur ${this._v(o.b)}. C’est l’ordonnée à l’origine b.`, 'Regarde où la droite coupe l’axe vertical.'), figure: o.fig }; },
  _whyA(o) { return `Sur la droite, ${this._go(o.a)}. Le coefficient directeur est ${this._v(o.a)}.`; },
  c12() { const o = this._one(); return { ...this._sgn(`Cette droite représente la fonction affine ${o.F} : ${o.F}(x) = ax + b. Combien vaut a ?`, o.a, [-o.a, o.b, o.a + 1], this._whyA(o), 'Avance de 1 et compte de combien la droite monte ou descend.'), figure: o.fig }; },
  _badF(o) { const { a, b } = o, l = [[-a, b], [a, -b], ...(Number.isInteger(a) ? [[b, a]] : [[1 / a, b]]), [-a, -b]].filter(z => Number.isInteger(z[0] * 2)); return l.map(z => `${o.F}(x) = ${this.aff(...z)}`); },
  b12() {
    const o = this._one(), say = `Cette droite représente la fonction affine ${o.F}.`, ok = `${o.F}(x) = ${this.aff(o.a, o.b)}`, e = `a = ${this._v(o.a)} et b = ${this._v(o.b)}, donc ${ok}.`;
    return { ...LitKit._q(`${say} Quelle est sa formule ?`, ok, this._badF(o), e), long: say, figure: o.fig, subs: [
      this._stepSgn('Quelle est l’ordonnée à l’origine b ?', o.b, [-o.b, o.a, o.b + 1], `La droite coupe l’axe des ordonnées à la hauteur ${this._v(o.b)}.`, 'Regarde où la droite coupe l’axe vertical.'),
      this._stepSgn('Quel est le coefficient directeur a ?', o.a, [-o.a, o.b, o.a + 1], this._whyA(o), 'Avance de 1. Monte-t-on ou descend-on ? De combien ?'),
      this._step('Quelle est la formule ?', ok, this._badF(o), e)] };
  },
  d12() { const o = this._one(true), ok = `${o.F}(x) = ${this.aff(o.a, o.b)}`; return { ...LitKit._q(`Quelle fonction affine ${o.F} est représentée par cette droite ?`, ok, this._badF(o), `La droite coupe l’axe des ordonnées à la hauteur ${this._v(o.b)} : b = ${this._v(o.b)}. De plus, ${this._go(o.a)} : a = ${this._v(o.a)}.`), figure: o.fig }; },
  e12() {
    const o = this._one(true), S = (p, q) => `a est ${p > 0 ? 'positif' : 'négatif'} et b est ${q > 0 ? 'positif' : 'négatif'}`;
    return { ...LitKit._q(`Cette droite représente la fonction affine ${o.F} : ${o.F}(x) = ax + b. Que sait-on de a et de b ?`, S(o.a, o.b), [S(-o.a, o.b), S(o.a, -o.b), S(-o.a, -o.b)], `De gauche à droite, la droite ${o.a > 0 ? 'monte : a est positif' : 'descend : a est négatif'}. Elle coupe l’axe des ordonnées ${o.b > 0 ? 'au-dessus' : 'en dessous'} de 0 : b est ${o.b > 0 ? 'positif' : 'négatif'}.`), figure: o.fig };
  }
});
for (const kind of ['a10', 'b10', 'c10', 'd10', 'a11', 'b11', 'c11', 'd11', 'a12', 'b12', 'c12', 'd12', 'e12']) ExerciseGenerators.KINDS.medium.push({ grade: 4, cat: 'fonction', make() { return FoncKit.question(kind); } });
