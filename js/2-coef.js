/* ===== 2 · DATA/GÉNÉRATEUR « COEFFICIENT MULTIPLICATEUR » (méthode générale des pourcentages). Aucun DOM. =====
   Kinds : cent, one (6e : sens, 1 %) · of (p % de N) · up, down (hausse, baisse) · back, backdown (retrouver le départ) · prop · evolup, evoldown (taux) · chain, chaintaux (deux variations : coefficient, taux) · town, wild, fish (brevet). */
const CoefKit = {
  f(n) { return String(Math.round(n * 1000) / 1000).replace('.', ','); },
  _clean(x) { return Math.abs(x * 100 - Math.round(x * 100)) < 1e-9; },          // au plus 2 décimales
  _pick(a) { return a[Math.floor(Math.random() * a.length)]; },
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
  // Contextes communs (prix, sport, nature, population) : m = « un article », q(v) = la valeur dans la phrase, u = unité, int = valeurs entières obligatoires
  CTX: [
    { u: '€', now: b => `Un article coûte ${b} €. Son prix`, end: 'Quel est son nouveau prix ?', was: 'Quel était son prix de départ ?', then: v => `un article coûte ${v} €`, from: (d, a) => `Le prix d’un article passe de ${d} € à ${a} €` },
    { u: 'km', now: b => `Lina court ${b} km par mois. Cette distance`, end: 'Quelle est la nouvelle distance ?', was: 'Quelle était la distance de départ ?', then: v => `la distance courue par Lina est de ${v} km`, from: (d, a) => `La distance courue par Lina chaque mois passe de ${d} km à ${a} km` },
    { u: 'kg', now: b => `Un verger produit ${b} kg de mangues. Cette récolte`, end: 'Quelle est la nouvelle récolte ?', was: 'Quelle était la récolte de départ ?', then: v => `une récolte de mangues est de ${v} kg`, from: (d, a) => `Une récolte de mangues passe de ${d} kg à ${a} kg` },
    { u: 'habitants', int: true, now: b => `Un village compte ${b} habitants. Sa population`, end: 'Quelle est la nouvelle population ?', was: 'Quelle était la population de départ ?', then: v => `un village compte ${v} habitants`, from: (d, a) => `La population d’un village passe de ${d} à ${a} habitants` }
  ],
  // Tire un contexte, un pourcentage et une valeur de départ dont la valeur d'arrivée est simple (entière pour des habitants)
  _change(ts, sg, D) {
    const X = D ? D.change : this._pick(this.CTX), bs = X.int ? [200, 400, 600, 800, 1200, 1500] : [40, 50, 60, 80, 120, 150, 160, 200, 240, 250];
    for (let k = 0; k < 200; k++) { const t = this._pick(ts), b = this._pick(bs), a = Math.round(b * (100 + sg * t)) / 100; if (X.int ? Number.isInteger(a) : Number.isInteger(Math.round(a * 1e6) / 1e5)) return { X, t, b, a, c: Math.round((100 + sg * t) * 10) / 1000 }; }
    const b = X.int ? 400 : 40; return { X, t: 20, b, a: b * (100 + sg * 20) / 100, c: 1 + sg * 0.2 };
  },
  // Leçon de brevet : énoncés des sujets (o.exam), ou mêmes problèmes avec d'autres nombres. Sources : docs/contenu/pourcentages_brevet.md
  _brevet(kind, o) {
    const f = this.f.bind(this), g = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), P = a => this._pick(a), exam = o && o.exam, src = s => (exam ? `<br><em>(${s})</em>` : ''), type = exam ? '' : 'Type brevet. ';
    if (kind === 'town') {
      let t = 12, b = 18475; if (!exam) { t = P([4, 5, 8, 12, 15]); b = P([1200, 1500, 2400, 3500, 6000, 7500, 12000, 18000]); }
      const c = 1 + t / 100, a = Math.round(b * c), long = `${type}Le nombre d’habitants d’une ville a augmenté de ${t} % en un an. Cette ville compte maintenant ${g(a)} habitants.${src('D’après Brevet, Polynésie, sept. 2022')}`;
      return { long, prompt: `${long} Combien en comptait-elle un an plus tôt ?`, val: b, unit: 'habitants', calc: 'std', near: b * 0.02,
        errs: [Math.round(a * (1 - t / 100)), Math.round(a * c), a - t, Math.round(a * t / 100)],
        subs: [{ t: `Étape 1 : une hausse de ${t} %, c’est multiplier par combien ?`, v: c, e: `1 + ${t}/100 = ${f(c)}.`, unit: '' }, { t: 'Étape 2 : combien d’habitants un an plus tôt ?', v: b, e: `${g(a)} ÷ ${f(c)} = ${g(b)} habitants.` }],
        explain: `Coefficient : 1 + ${t}/100 = ${f(c)}. On cherche le départ, donc on divise : ${g(a)} ÷ ${f(c)} = ${g(b)} habitants.` };
    }
    if (kind === 'wild') {
      let d = 1200, a = 170, t = 86; const who = exam ? 'guépards' : P(['tortues marines', 'rhinocéros', 'gorilles', 'guépards']);
      if (!exam) { t = P([15, 35, 45, 55, 65, 85]); d = P([200, 400, 600, 800, 1200, 1500]); a = Math.round(d * (100 - t) / 100); }
      const dv = d - a, ap = exam ? '≈' : '=', long = exam ? `Dans un pays d’Afrique, on estimait le nombre de guépards à 1 200 en 1999 et à 170 en 2016.${src('D’après Brevet, Amérique du Sud, déc. 2024')}` : `${type}Dans une réserve, le nombre de ${who} passe de ${g(d)} à ${g(a)}.`;
      return { long, prompt: `${long} De quel pourcentage a-t-il baissé${exam ? ', à l’unité près' : ''} ?`, val: t, unit: '%', calc: 'std', near: 5, max: 100,
        errs: [100 - t, Math.round(a / 10)],
        subs: [{ t: 'Étape 1 : de combien d’animaux le nombre a-t-il baissé ?', v: dv, e: `${g(d)} − ${g(a)} = ${g(dv)}.`, unit: '' }, { t: `Étape 2 : de quel pourcentage a-t-il baissé${exam ? ', à l’unité près' : ''} ?`, v: t, e: `${g(dv)} ÷ ${g(d)} ${ap} ${f(exam ? 0.858 : t / 100)}, soit ${exam ? 'environ ' : ''}${t} %.`, unit: '%' }],
        explain: `Baisse : ${g(d)} − ${g(a)} = ${g(dv)}. On divise par la valeur de départ : ${g(dv)} ÷ ${g(d)} ${ap} ${f(exam ? 0.858 : t / 100)}, soit ${exam ? 'environ ' : ''}${t} %.` };
    }
    let x = 15, y = 40, t = 15, A = 'Un poisson combattant', B = 'un aquarium';   // fish : remise sur le total de deux achats
    if (!exam) { [A, B] = P([['Une raquette', 'un sac'], ['Un masque', 'un tuba'], ['Un ballon', 'un maillot'], ['Une lampe', 'une tente']]); x = P([10, 15, 20, 25]); y = P([25, 30, 35, 45, 55]); t = P([10, 15, 20, 30]); }
    const s = x + y, r = Math.round(s * t) / 100, val = Math.round((s - r) * 100) / 100, long = `${type}${A} coûte ${x} € et ${B} coûte ${y} €. Le vendeur propose une remise de ${t} % sur le prix total.${src('D’après Brevet, Asie, juin 2025')}`;
    return { long, prompt: `${long} Combien va-t-on payer pour les deux ?`, val, unit: '€', calc: 'std', near: 2, errs: [r, s - t, Math.round((x + y * (1 - t / 100)) * 100) / 100, Math.round((s + r) * 100) / 100],
      subs: [{ t: 'Étape 1 : quel est le prix total avant la remise ?', v: s, e: `${x} + ${y} = ${s} €.` }, { t: 'Étape 2 : combien va-t-on payer pour les deux ?', v: val, e: `${s} × ${f(1 - t / 100)} = ${f(val)} €.` }],
      explain: `Prix total : ${x} + ${y} = ${s} €. Coefficient : 1 − ${t}/100 = ${f(1 - t / 100)}. Prix payé : ${s} × ${f(1 - t / 100)} = ${f(val)} €.` };
  },
  _brevetKind: k => ['town', 'wild', 'fish'].includes(k),
  KINDS: ['cent', 'one', 'of', 'up', 'down', 'back', 'backdown', 'prop', 'evolup', 'evoldown', 'chain', 'chaintaux', 'town', 'wild', 'fish'],
  // errs = résultats de vraies erreurs d'élève ; near = écart des valeurs voisines qui complètent les 4 choix ; o = { exam } pour les énoncés de brevet
  question(kind, o) {
    const f = this.f.bind(this), P = a => this._pick(a), r2 = x => Math.round(x * 100) / 100;
    let prompt, val, explain, unit = '', errs, near, max, subs, long, calc; const D = o && o.who ? HeroDecor.coef[o.who] : null;   // décor du personnage
    if (kind === 'cent') {   // 6e, sens de « pour cent » : 12 g pour 100 g, donc 24 g pour 200 g (exemple Éduscol)
      const [w, ps] = P([['de chocolat noir contiennent % de cacao', [70, 72, 74, 76, 82]], ['de fromage contiennent % de matière grasse', [22, 24, 26, 28, 32]], ['de compote contiennent % de sucre', [12, 14, 16, 18]], ['de pain contiennent % de glucides', [48, 52, 54, 56]]]), p = P(ps), n = P([50, 200, 300, 400, 500]);
      const [, x, y] = /^(.*) contiennent % (.*)$/.exec(w), k = n / 100; val = p * k; unit = 'g'; near = Math.max(2, val / 10);
      prompt = `${{ 'de chocolat noir': 'Un chocolat noir', 'de fromage': 'Un fromage', 'de compote': 'Une compote', 'de pain': 'Un pain' }[x]} contient ${p} % ${y}. Combien de grammes ${y} y a-t-il dans ${n} g ${x} ?`;
      const how = n === 50 ? '50 g, c’est la moitié de 100 g' : `${n} g, c’est ${k} fois 100 g`, op = n === 50 ? `${p} ÷ 2 = ${val}` : `${k} × ${p} = ${val}`;
      subs = [{ t: `Étape 1 : combien de grammes ${y} dans 100 g ?`, v: p, e: `${p} %, c’est ${p} pour 100 : ${p} g pour 100 g.` }, { t: `Étape 2 : combien de grammes ${y} dans ${n} g ?`, v: val, e: `${how} : ${op}.` }];
      explain = `${p} % veut dire ${p} g pour 100 g. ${how[0].toUpperCase() + how.slice(1)} : ${op} g.`; errs = [p, n - val, n === 50 ? 2 * p : p + n / 10, n === 50 ? 50 - p : (k - 1) * p, n === 50 ? p - 10 : (k + 1) * p];
    } else if (kind === 'one') {   // 6e : p/100 × nombre, en passant par 1 %
      const p = P([3, 4, 6, 7, 8, 9, 11, 12]), n = P([200, 300, 400, 500, 600, 700]), u = n / 100; val = p * u; near = u;
      const [q, un] = P([['Calcule % de #.', ''], ['Un livre a # pages. Tu en as lu % : combien de pages as-tu lues ?', 'pages'], ['Sur # arbres d’une forêt, % sont des pins. Combien y a-t-il de pins ?', 'pins']]); unit = un;
      prompt = q.replace('%', `${p} %`).replace('#', n);
      subs = [{ t: `Étape 1 : combien vaut 1 % de ${n} ?`, v: u, e: `${n} ÷ 100 = ${u}.`, unit: '' }, { t: `Étape 2 : combien valent ${p} % de ${n} ?`, v: val, e: `${p} × ${u} = ${val}.` }];
      explain = `1 % de ${n}, c’est ${n} ÷ 100 = ${u}. Donc ${p} % de ${n}, c’est ${p} × ${u} = ${val}.`; errs = [p, n - val, p * n / 10, u, p + u, n - p];
    } else if (kind === 'of') {
      let p, n; do { p = P([15, 12, 35, 8, 45, 15.5, 12.5, 2.5, 7.5]); n = P([40, 80, 120, 200, 400, 60, 160, 240, 300]); } while (!this._clean(p * n / 100) || (D && D.int && !Number.isInteger(p * n / 100)));
      val = r2(p * n / 100); const c = p / 100; near = Math.max(0.5, val / 10);
      prompt = D ? D.of[0].replace('%', `${f(p)} %`).replace('#', n) : `Calcule ${f(p)} % de ${n}.`; if (D) unit = D.of[1];
      explain = `On multiplie ${n} par ${f(p)}/100 : ${f(c)} × ${n} = ${f(val)}.`; errs = [val * 10, val / 10, n - val, p, n - p];
    } else if (kind === 'up' || kind === 'down') {
      const up = kind === 'up', sg = up ? 1 : -1, { X, t, b, a, c } = this._change(up ? [15, 12, 8, 30, 15.5, 7, 4.5, 35] : [15, 12, 8, 30, 35, 45, 7, 5], sg, D); val = a; unit = X.u; near = Math.max(1, Math.round(b * 0.05));
      prompt = `${X.now(b)} ${up ? 'augmente' : 'baisse'} de ${f(t)} %. ${X.end}`;
      subs = [{ t: `Étape 1 : ${up ? 'augmenter' : 'réduire'} de ${f(t)} %, c’est multiplier par combien ?`, v: c, e: `1 ${up ? '+' : '−'} ${f(t)}/100 = ${f(c)}.`, unit: '' },
        { t: `Étape 2 : ${X.end[0].toLowerCase() + X.end.slice(1)}`, v: val, e: `${b} × ${f(c)} = ${f(val)} ${X.u}.` }];
      explain = `Coefficient : 1 ${up ? '+' : '−'} ${f(t)}/100 = ${f(c)}. Nouvelle valeur : ${b} × ${f(c)} = ${f(val)} ${X.u}.`; errs = [r2(b * t / 100), b + sg * t, r2(b * (1 - sg * t / 100)), b + sg * t / 10].filter(x => !X.int || Number.isInteger(x));
    } else if (kind === 'back' || kind === 'backdown') {   // retrouver la valeur de départ après une hausse, ou après une baisse
      const up = kind === 'back', sg = up ? 1 : -1, { X, t, b, a, c } = this._change(up ? [10, 20, 25, 15, 5, 50, 30] : [10, 20, 25, 15, 5, 40, 30], sg, D); val = b; unit = X.u; near = Math.max(5, Math.round(b * 0.05 / 5) * 5);
      prompt = `Après une ${up ? 'augmentation' : 'baisse'} de ${t} %, ${X.then(f(a))}. ${X.was}`;
      subs = [{ t: `Étape 1 : une ${up ? 'hausse' : 'baisse'} de ${t} %, c’est multiplier par combien ?`, v: c, e: `1 ${up ? '+' : '−'} ${t}/100 = ${f(c)}.`, unit: '' },
        { t: `Étape 2 : ${X.was[0].toLowerCase() + X.was.slice(1)}`, v: b, e: `${f(a)} ÷ ${f(c)} = ${b} ${X.u}. On divise par le coefficient.` }];
      explain = `Coefficient : 1 ${up ? '+' : '−'} ${t}/100 = ${f(c)}. La valeur de départ, multipliée par ${f(c)}, donne ${f(a)}. On divise : ${f(a)} ÷ ${f(c)} = ${b} ${X.u}. On vérifie : ${b} × ${f(c)} = ${f(a)}.`; errs = [r2(a * (1 - sg * t / 100)), r2(a * c), a - sg * t].map(x => X.int ? Math.round(x) : x);
    } else if (kind === 'prop') {
      const [txt, ns] = D ? D.prop : P([['Dans une classe de # élèves, @ sont demi-pensionnaires. Quel pourcentage de la classe cela représente-t-il ?', [20, 25, 30]], ['Sur # questions, Léa en réussit @. Quel est son pourcentage de réussite ?', [10, 20, 25, 40, 50]], ['Dans un sac de # billes, @ sont rouges. Quel est le pourcentage de billes rouges ?', [20, 25, 40, 50, 60, 80]], ['Sur # arbres d’un verger, @ sont des manguiers. Quel est le pourcentage de manguiers ?', [40, 50, 60, 80, 200, 300]]]);
      let pct, tout, part; do { pct = P([5, 10, 15, 20, 30, 35, 40, 45, 60, 70, 75, 80, 85]); tout = P(ns); part = pct * tout / 100; } while (!Number.isInteger(part) || part < 2);
      unit = '%'; val = pct; near = 5; max = 100;
      prompt = txt.replace('#', tout).replace('@', part);
      explain = `Proportion : ${part}/${tout}. Fraction égale sur 100 : ${part}/${tout} = ${pct}/100, soit ${pct} %. 💡 Astuce : ${this.tipProp(part, tout, pct)}`; errs = [part, 100 - pct, tout - part, tout].filter(x => x < 100);
    } else if (kind === 'evolup' || kind === 'evoldown') {
      const up = kind === 'evolup', { X, t, b: d, a } = this._change([10, 20, 25, 50, 5, 15, 30, 40], up ? 1 : -1, D), dv = r2(Math.abs(a - d)), diff = up ? `${f(a)} − ${d} = ${f(dv)}` : `${d} − ${f(a)} = ${f(dv)}`;
      unit = '%'; val = t; near = 5;
      prompt = `${X.from(d, f(a))}. De quel pourcentage a-t-${/^La|^Une/.test(X.from(1, 1)) ? 'elle' : 'il'} ${up ? 'augmenté' : 'baissé'} ?`;
      subs = [{ t: `Étape 1 : de combien ${X.u === 'habitants' ? 'd’habitants' : `de ${X.u}`.replace('de €', 'd’euros')} est la ${up ? 'hausse' : 'baisse'} ?`, v: dv, e: `${diff}.`, unit: X.u },
        { t: `Étape 2 : quel pourcentage de la valeur de départ cela représente-t-il ?`, v: t, e: `${f(dv)} ÷ ${d} = ${f(t / 100)}, soit ${t} %.`, unit: '%' }];
      explain = `${up ? 'Hausse' : 'Baisse'} : ${diff}. On divise par la valeur de départ : ${f(dv)} ÷ ${d} = ${f(t / 100)}. C’est une ${up ? 'hausse' : 'baisse'} de ${t} %.`; errs = [dv, Math.round(dv / a * 100), 100 - t, up ? 100 + t : t + 20];
    } else if (kind === 'chain' || kind === 'chaintaux') {   // deux variations qui se suivent : coefficient global, ou taux global
      let a, d, s1, s2, v; do { a = P([10, 20, 30, 40, 50]); d = P([10, 20, 30, 40, 50]); s1 = P([1, -1]); s2 = P([1, -1]); v = (100 + s1 * a) * (100 + s2 * d) / 10000; v = r2(v); } while (v === 1);
      const c1 = 1 + s1 * a / 100, c2 = 1 + s2 * d / 100, W = s => (s > 0 ? 'augmente' : 'baisse'), N = s => (s > 0 ? 'Augmenter' : 'Réduire'), who = P(['Un prix', 'La population d’une ville', 'Une récolte']), up = v > 1, t = Math.round(Math.abs(v - 1) * 100), mid = kind === 'chain';
      prompt = `${who} ${W(s1)} de ${a} %, puis ${W(s2)} ${s1 === s2 ? 'encore ' : ''}de ${d} %. ${mid ? 'Par quel nombre faut-il multiplier la valeur de départ ?' : `Quel est le pourcentage de ${up ? 'hausse' : 'baisse'} en tout ?`}`;
      const st = (s, p, c, i) => ({ t: `Étape ${i} : ${N(s).toLowerCase()} de ${p} %, c’est multiplier par combien ?`, v: c, e: `1 ${s > 0 ? '+' : '−'} ${p}/100 = ${f(c)}.`, unit: '' });
      subs = [...(mid ? [st(s1, a, c1, 1), st(s2, d, c2, 2)] : []), { t: mid ? 'Étape 3 : par quel nombre multiplie-t-on en tout ?' : 'Étape 1 : par quel nombre multiplie-t-on en tout ?', v, e: `${f(c1)} × ${f(c2)} = ${f(v)}.`, unit: '' }];
      if (!mid) subs.push({ t: `Étape 2 : quel est le pourcentage de ${up ? 'hausse' : 'baisse'} en tout ?`, v: t, e: `${up ? `${f(v)} − 1` : `1 − ${f(v)}`} = ${f(t / 100)}, soit ${t} %.`, unit: '%' });
      const base = `Coefficients : ${f(c1)} et ${f(c2)}. On les multiplie : ${f(c1)} × ${f(c2)} = ${f(v)}.`, sum = s1 * a + s2 * d;
      if (mid) { val = v; near = 0.05; explain = base; errs = [r2(1 + sum / 100), r2(a * d / 10000), r2(c1 + c2), r2((1 - s1 * a / 100) * (1 - s2 * d / 100))].filter(x => x > 0); }
      else { val = t; unit = '%'; near = 4; explain = `${base} ${up ? `${f(v)} − 1` : `1 − ${f(v)}`} = ${f(t / 100)} : c’est une ${up ? 'hausse' : 'baisse'} de ${t} %.`; errs = [Math.abs(sum), Math.round(v * 100), a + d, Math.abs(a - d)]; }
    } else ({ prompt, long, val, unit, errs, near, max, subs, explain, calc } = this._brevet(kind, o));
    if (!this._brevetKind(kind)) { const sp = s => s.replace(/(?<![\d,])\d{4,}/g, n => n.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')); prompt = sp(prompt); explain = sp(explain); if (subs) for (const s of subs) { s.t = sp(s.t); s.e = sp(s.e); } }   // 1 425 habitants
    if (Number.isInteger(val)) { errs = errs.filter(Number.isInteger); near = Math.max(1, Math.round(near)); }   // sinon la seule valeur entière se devine
    const w = ExerciseGenerators._spread(val, errs, [1, 2, 3].flatMap(k => [val - k * near, val + k * near]), max), all = [val, ...w].sort(() => Math.random() - 0.5), big = v => (v >= 1000 ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : f(v));
    return { key: `K:${prompt}`, difficulty: 'hard', cat: 'pourcentage', prompt, choices: all.map(v => big(v) + (unit ? ' ' + unit : '')), answerIndex: all.indexOf(val), explain, isReview: false, val, unit: unit || undefined, subs, ...(long ? { long } : {}), ...(calc ? { calc } : {}) };
  }
};
