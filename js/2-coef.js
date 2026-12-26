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
  // Astuces de calcul mental (affichées dans les corrections)
  tipOf(p, n) {
    const f = x => this.f(Math.round(x * 100) / 100), v = f(n * p / 100), d = k => f(n / k);
    const mul = (k, base) => `puis on multiplie par ${k} : ${k} × ${base} = ${v}`;
    switch (p) {
      case 50: return `50 % = la moitié : ${n} ÷ 2 = ${v}.`;
      case 25: return `25 % = un quart : ${n} ÷ 4 = ${v} (on divise deux fois par 2).`;
      case 75: return `75 % = 3 quarts : ${n} ÷ 4 = ${d(4)}, ${mul(3, d(4))}.`;
      case 10: return `10 % : on divise par 10. ${n} ÷ 10 = ${v}.`;
      case 20: return `20 % = un cinquième : ${n} ÷ 5 = ${v}.`;
      case 30: return `30 % = 3 × 10 % : ${n} ÷ 10 = ${d(10)}, ${mul(3, d(10))}.`;
      case 40: return `40 % = 2 × 20 % : ${n} ÷ 5 = ${d(5)}, ${mul(2, d(5))}.`;
      case 60: return `60 % = 3 × 20 % : ${n} ÷ 5 = ${d(5)}, ${mul(3, d(5))}.`;
      case 80: return `80 % = 4 × 20 % : ${n} ÷ 5 = ${d(5)}, ${mul(4, d(5))}.`;
      case 5: return `5 % = la moitié de 10 % : ${n} ÷ 10 = ${d(10)}, puis on divise par 2 : ${d(10)} ÷ 2 = ${v}.`;
      default: return '';   // pas d'astuce de calcul mental évidente : on n'en invente pas
    }
  },
  tipProp(part, tout, pct) {
    const g = (a, b) => (b ? g(b, a % b) : a);
    if (100 % tout === 0) return `Pour aller de ${tout} à 100, on multiplie par ${100 / tout} (${tout} × ${100 / tout} = 100) : ${part} × ${100 / tout} = ${pct}.`;
    if (tout % 100 === 0) return `Pour aller de ${tout} à 100, on divise par ${tout / 100} : ${part} ÷ ${tout / 100} = ${pct}.`;
    const d = g(part, tout), n2 = part / d, t2 = tout / d;
    return 100 % t2 === 0 ? `Simplifie d’abord par ${d} : ${part}/${tout} = ${n2}/${t2}. Pour aller de ${t2} à 100, on multiplie par ${100 / t2} : ${n2} × ${100 / t2} = ${pct}.` : `${part} ÷ ${tout} = ${this.f(part / tout)}, puis on multiplie par 100 : ${this.f(part / tout)} × 100 = ${pct}.`;
  },
  question(kind) {
    const f = this.f.bind(this), P = a => this._pick(a);
    let prompt, val, explain, unit = '', deltas, subs;
    const find = (ps, bs, fn) => { for (let t = 0; t < 60; t++) { const p = P(ps), b = P(bs), v = fn(p, b); if (this._clean(v)) return [p, b]; } return [ps[0], bs[0]]; };
    if (kind === 'of') {
      const [p, n] = find([15, 12, 35, 8, 45, 15.5, 12.5, 2.5, 7.5], [40, 80, 120, 200, 400, 60, 160, 240, 300], (p, b) => p * b / 100);
      val = Math.round(p * n) / 100; const c = p / 100;
      prompt = `Calcule ${f(p)} % de ${n}.`;
      explain = `« de » veut dire × : ${f(p)} % de ${n} = ${f(p)}/100 × ${n} = ${f(c)} × ${n} = ${f(val)}.${this.tipOf(p, n) ? ' 💡 ' + this.tipOf(p, n) : ''}`; deltas = [-10, -1, 1, 10, -0.5, 0.5, n / 10];
    } else if (kind === 'up' || kind === 'down') {
      const up = kind === 'up', sign = up ? 1 : -1;
      const [t, b] = find(up ? [15, 12, 8, 30, 15.5, 7, 4.5, 20] : [15, 12, 8, 30, 35, 45, 7, 20], [40, 50, 60, 80, 120, 200, 250], (t, b) => b * (1 + sign * t / 100));
      const c = Math.round((1 + sign * t / 100) * 1000) / 1000; val = Math.round(b * c * 100) / 100; unit = '€';
      prompt = up ? `Un article à ${b} € augmente de ${f(t)} %. Quel est son nouveau prix ?` : `Un article à ${b} € est soldé de ${f(t)} %. Quel est son nouveau prix ?`;
      subs = [{ t: `Étape 1 : ${up ? 'augmenter' : 'diminuer'} de ${f(t)} %, c’est multiplier par combien ?`, v: c, e: `1 ${up ? '+' : '−'} ${f(t)}/100 = ${f(c)}.`, unit: '' },
        { t: `Étape 2 : quel est le nouveau prix ? (${b} × ${f(c)})`, v: val, e: `${b} × ${f(c)} = ${f(val)} €.` }];
      explain = `Coefficient : 1 ${up ? '+' : '−'} ${f(t)}/100 = ${f(c)}. Nouveau prix : ${b} × ${f(c)} = ${f(val)} €. 💡 Astuce : calcule d’abord ${f(t)} % de ${b} = ${f(b * t / 100)} €, puis ${up ? 'ajoute' : 'retire'} : ${b} ${up ? '+' : '−'} ${f(b * t / 100)} = ${f(val)} €.`; deltas = [-10, -5, -1, 1, 5, 10, b * t / 100, -b * t / 100];
    } else if (kind === 'back') {
      const [t, b] = find([10, 20, 25, 15, 5, 50], [40, 60, 80, 100, 120, 200], (t, b) => b * (1 + t / 100));
      const c = Math.round((1 + t / 100) * 1000) / 1000, after = Math.round(b * c * 100) / 100; val = b; unit = '€';
      prompt = `Après une augmentation de ${f(t)} %, un article coûte ${f(after)} €. Quel était son prix de départ ?`;
      subs = [{ t: `Étape 1 : une hausse de ${f(t)} %, c’est multiplier par combien ?`, v: c, e: `1 + ${f(t)}/100 = ${f(c)}.`, unit: '' },
        { t: `Étape 2 : quel est le prix de départ ? (${f(after)} ÷ ${f(c)})`, v: b, e: `${f(after)} ÷ ${f(c)} = ${f(b)} €. On divise par le coefficient.` }];
      explain = `Coefficient : ${f(c)}. Départ × ${f(c)} = ${f(after)}, donc départ = ${f(after)} ÷ ${f(c)} = ${f(b)} €. On divise par le coefficient. 💡 Astuce : vérifie en repartant de ton résultat : ${f(b)} × ${f(c)} = ${f(after)}.`; deltas = [-10, -5, 5, 10, after - b, -(after - b)];
    } else if (kind === 'prop') {
      let pct = 50, tout = 20, part = 10;
      for (let t = 0; t < 80; t++) { pct = P([10, 20, 25, 30, 40, 50, 60, 75, 80, 5]); tout = P([4, 5, 8, 10, 20, 25, 40, 50, 100, 200]); part = pct * tout / 100; if (Number.isInteger(part) && part >= 1 && part < tout) break; }
      unit = '%'; val = pct;
      prompt = P([`Dans une classe de ${tout} élèves, ${part} sont demi-pensionnaires. Quel pourcentage de la classe cela représente-t-il ?`, `Sur ${tout} questions, Léa en réussit ${part}. Quel est son pourcentage de réussite ?`, `Dans un sac de ${tout} billes, ${part} sont rouges. Quel est le pourcentage de billes rouges ?`]);
      explain = `Proportion = partie ÷ tout = ${part}/${tout}. Fraction égale sur 100 : ${part}/${tout} = ${pct}/100, soit ${pct} %. (Ou : ${part} ÷ ${tout} = ${f(part / tout)} = ${pct} %.) 💡 Astuce : ${this.tipProp(part, tout, pct)}`; deltas = [-10, -5, 5, 10, -20, 20, 15];
    } else if (kind === 'evolup' || kind === 'evoldown') {
      const up = kind === 'evolup', sg = up ? 1 : -1; let t = 20, d = 100, a = 120;
      for (let k = 0; k < 80; k++) { t = P(up ? [10, 20, 25, 50, 5, 15, 30, 40] : [10, 20, 25, 50, 5, 15, 30, 40]); d = P([40, 50, 60, 80, 100, 120, 200, 250]); a = d * (1 + sg * t / 100); if (Number.isInteger(a)) break; }
      unit = '%'; val = t; const dv = Math.abs(a - d);
      prompt = up ? `Un article passe de ${d} € à ${a} €. De quel pourcentage a-t-il augmenté ?` : `Un article passe de ${d} € à ${a} €. De quel pourcentage a-t-il baissé ?`;
      subs = [{ t: `Étape 1 : quelle est la variation de prix, en euros ? (${up ? a + ' − ' + d : d + ' − ' + a})`, v: dv, e: `${up ? a + ' − ' + d : d + ' − ' + a} = ${f(dv)} €.`, unit: '€' },
        { t: `Étape 2 : de quel pourcentage ${up ? 'a-t-il augmenté' : 'a-t-il baissé'} ? (${f(dv)} ÷ ${d})`, v: t, e: `${f(dv)} ÷ ${d} = ${f(t / 100)} = ${t} %.`, unit: '%' }];
      explain = `Variation : ${a} − ${d} = ${a - d} €. On compare au prix de départ : ${dv}/${d} = ${f(t / 100)} = ${t} %. ${up ? 'Hausse' : 'Baisse'} de ${t} %. (Coefficient : ${a} ÷ ${d} = ${f(a / d)}.) 💡 Astuce : ${dv} ÷ ${d} = ${f(dv / d)}, soit ${t} %.`; deltas = [-10, -5, 5, 10, -20, 20, 15];
    } else {
      const [a, d] = P([[20, 20], [10, 10], [50, 50], [25, 20], [10, 20], [50, 20], [30, 30], [40, 40], [20, 50], [30, 10], [10, 30], [40, 10]]);
      const c1 = 1 + a / 100, c2 = 1 - d / 100; val = Math.round(c1 * c2 * 1000) / 1000;
      prompt = `Un prix augmente de ${a} % puis diminue de ${d} %. Par quel nombre est-il multiplié en tout ?`;
      subs = [{ t: `Étape 1 : augmenter de ${a} %, c’est multiplier par combien ?`, v: c1, e: `1 + ${a}/100 = ${f(c1)}.`, unit: '' },
        { t: `Étape 2 : diminuer de ${d} %, c’est multiplier par combien ?`, v: c2, e: `1 − ${d}/100 = ${f(c2)}.`, unit: '' },
        { t: `Étape 3 : par quel nombre est-il multiplié en tout ? (${f(c1)} × ${f(c2)})`, v: val, e: `${f(c1)} × ${f(c2)} = ${f(val)}.`, unit: '' }];
      explain = `Augmenter de ${a} % : × ${f(c1)}. Diminuer de ${d} % : × ${f(c2)}. En tout : ${f(c1)} × ${f(c2)} = ${f(val)}. 💡 Astuce : les pourcentages ne s’additionnent pas, ce sont les coefficients qu’on multiplie.`; deltas = [-0.2, -0.1, -0.01, 0.01, 0.1, 0.2];
    }
    const { choices, answerIndex } = this._choices(val, deltas, unit);
    return { key: `K:${prompt}`, difficulty: 'hard', cat: 'pourcentage', prompt, choices, answerIndex, explain, isReview: false, val, unit: unit || undefined, subs };
  }
};
