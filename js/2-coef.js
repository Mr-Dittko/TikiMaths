/* ===== 2 · DATA/GÉNÉRATEUR « COEFFICIENT MULTIPLICATEUR » (méthode générale des pourcentages). Aucun DOM. =====
   Kinds : of (p % de N) · up (augmenter de t %) · down (réduire de t %) · back (retrouver le départ) · chain (deux variations). Nombres choisis pour des résultats à 2 décimales au plus. */
const CoefKit = {
  f(n) { return String(Math.round(n * 1000) / 1000).replace('.', ','); },
  _clean(x) { return Math.abs(x * 100 - Math.round(x * 100)) < 1e-9; },          // au plus 2 décimales
  _pick(a) { return a[Math.floor(Math.random() * a.length)]; },
  _choices(val, deltas, unit) {
    const set = [val];
    for (const d of [...deltas].sort(() => Math.random() - 0.5)) { const v = Math.round((val + d) * 1000) / 1000; if (v > 0 && !set.includes(v)) set.push(v); if (set.length === 4) break; }
    for (let g = 1; set.length < 4; g++) { const v = Math.round((val + g * 0.5) * 1000) / 1000; if (!set.includes(v)) set.push(v); }
    const arr = set.sort(() => Math.random() - 0.5), sfx = unit ? ' ' + unit : '';
    return { choices: arr.map(v => this.f(v) + sfx), answerIndex: arr.indexOf(val) };
  },
  question(kind) {
    const f = this.f.bind(this), P = a => this._pick(a);
    let prompt, val, explain, unit = '', deltas;
    const find = (ps, bs, fn) => { for (let t = 0; t < 60; t++) { const p = P(ps), b = P(bs), v = fn(p, b); if (this._clean(v)) return [p, b]; } return [ps[0], bs[0]]; };
    if (kind === 'of') {
      const [p, n] = find([15, 12, 35, 8, 45, 15.5, 12.5, 2.5, 7.5], [40, 80, 120, 200, 400, 60, 160, 240, 300], (p, b) => p * b / 100);
      val = Math.round(p * n) / 100; const c = p / 100;
      prompt = `Calcule ${f(p)} % de ${n}.`;
      explain = `« de » veut dire × : ${f(p)} % de ${n} = ${f(p)}/100 × ${n} = ${f(c)} × ${n} = ${f(val)}.`; deltas = [-10, -1, 1, 10, -0.5, 0.5, n / 10];
    } else if (kind === 'up' || kind === 'down') {
      const up = kind === 'up', sign = up ? 1 : -1;
      const [t, b] = find(up ? [15, 12, 8, 30, 15.5, 7, 4.5, 20] : [15, 12, 8, 30, 35, 45, 7, 20], [40, 50, 60, 80, 120, 200, 250], (t, b) => b * (1 + sign * t / 100));
      const c = Math.round((1 + sign * t / 100) * 1000) / 1000; val = Math.round(b * c * 100) / 100; unit = '€';
      prompt = up ? `Un article à ${b} € augmente de ${f(t)} %. Quel est son nouveau prix ?` : `Un article à ${b} € est soldé de ${f(t)} %. Quel est son nouveau prix ?`;
      explain = `Coefficient : 1 ${up ? '+' : '−'} ${f(t)}/100 = ${f(c)}. Nouveau prix : ${b} × ${f(c)} = ${f(val)} €.`; deltas = [-10, -5, -1, 1, 5, 10, b * t / 100, -b * t / 100];
    } else if (kind === 'back') {
      const [t, b] = find([10, 20, 25, 15, 5, 50], [40, 60, 80, 100, 120, 200], (t, b) => b * (1 + t / 100));
      const c = Math.round((1 + t / 100) * 1000) / 1000, after = Math.round(b * c * 100) / 100; val = b; unit = '€';
      prompt = `Après une augmentation de ${f(t)} %, un article coûte ${f(after)} €. Quel était son prix de départ ?`;
      explain = `Coefficient : ${f(c)}. Départ × ${f(c)} = ${f(after)}, donc départ = ${f(after)} ÷ ${f(c)} = ${f(b)} €. On divise par le coefficient.`; deltas = [-10, -5, 5, 10, after - b, -(after - b)];
    } else {
      const [a, d] = P([[20, 20], [10, 10], [50, 50], [25, 20], [10, 20], [50, 20]]);
      const c1 = 1 + a / 100, c2 = 1 - d / 100; val = Math.round(c1 * c2 * 1000) / 1000;
      prompt = `Un prix augmente de ${a} % puis diminue de ${d} %. Par quel nombre est-il multiplié en tout ?`;
      explain = `Augmenter de ${a} % : × ${f(c1)}. Diminuer de ${d} % : × ${f(c2)}. En tout : ${f(c1)} × ${f(c2)} = ${f(val)}.`; deltas = [-0.2, -0.1, -0.01, 0.01, 0.1, 0.2];
    }
    const { choices, answerIndex } = this._choices(val, deltas, unit);
    return { key: `K:${prompt}`, difficulty: 'hard', cat: 'pourcentage', prompt, choices, answerIndex, explain, isReview: false, val, unit: unit || undefined };
  }
};
