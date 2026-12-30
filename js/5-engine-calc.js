/* ===== 5 · MOTEUR CALCULATRICE : lit et calcule ce que l'élève tape (toujours en degrés). Aucun DOM, aucun « eval ». =====
   Touches : chiffres, virgule, π, + − × ÷ ( ), ² √ cos cos⁻¹ (4e), et en 3e sin, tan et leurs réciproques. Une parenthèse oubliée à la fin est fermée toute seule. */
const Calc = {
  FN: ['cos⁻¹(', 'sin⁻¹(', 'tan⁻¹(', 'cos(', 'sin(', 'tan(', '√('],   // une touche de fonction écrit aussi sa parenthèse ; « effacer » retire le tout
  KEYS: [['cos', 'cos('], ['cos⁻¹', 'cos⁻¹('], ['√', '√('], ['x²', '²'], ['⌫', 'del'],
    ['7'], ['8'], ['9'], ['('], [')'], ['4'], ['5'], ['6'], ['×'], ['÷'], ['1'], ['2'], ['3'], ['+'], ['−'], ['0'], [','], ['π'], ['C', 'clear'], ['=', 'eq']],
  // Calculatrice de 3e : une ligne de plus, avec sin et tan
  KEYS3: [['cos', 'cos('], ['sin', 'sin('], ['tan', 'tan('], ['√', '√('], ['⌫', 'del'], ['cos⁻¹', 'cos⁻¹('], ['sin⁻¹', 'sin⁻¹('], ['tan⁻¹', 'tan⁻¹('], ['x²', '²'], ['C', 'clear'],
    ['7'], ['8'], ['9'], ['('], [')'], ['4'], ['5'], ['6'], ['×'], ['÷'], ['1'], ['2'], ['3'], ['+'], ['−'], ['0'], [','], ['π'], ['=', 'eq']],
  LABEL: { π: 'Pi', sin: 'Sinus', 'sin⁻¹': 'Angle à partir du sinus', tan: 'Tangente', 'tan⁻¹': 'Angle à partir de la tangente', '⌫': 'Effacer', C: 'Tout effacer', '=': 'Égal', '×': 'Multiplier', '÷': 'Diviser', '+': 'Plus', '−': 'Moins', ',': 'Virgule', '(': 'Ouvrir la parenthèse', ')': 'Fermer la parenthèse', 'x²': 'Au carré', '√': 'Racine carrée', cos: 'Cosinus', 'cos⁻¹': 'Angle à partir du cosinus' },
  ERR: { syntax: 'Calcul à terminer ou à corriger.', zero: 'On ne peut pas diviser par 0.', root: 'Un nombre strictement négatif n’a pas de racine carrée.', acos: 'Le cosinus d’un angle ne dépasse pas 1 : vérifie l’ordre de la division.', asin: 'Le sinus d’un angle ne dépasse pas 1 : vérifie l’ordre de la division.', tan: 'La tangente d’un angle de 90° n’existe pas.' },
  // Résultat : { v } ou { err: 'syntax' | 'zero' | 'root' | 'acos' | 'asin' | 'tan' }
  value(src) {
    const s = String(src).replace(/\s/g, ''), tok = s.match(/(?:cos|sin|tan)(?:⁻¹)?\(|√\(|\d+(?:,\d*)?|,\d+|[+−×÷()²π]/g);
    if (!tok || tok.join('') !== s) return { err: 'syntax' };
    let i = 0; const stop = err => { throw { calc: err }; };
    const close = x => { if (i < tok.length) { if (tok[i] !== ')') stop('syntax'); i++; } return x; };   // parenthèse finale facultative
    const snap = x => (Math.abs(x) < 1e-13 ? 0 : x);
    const atom = () => {
      const t = tok[i++]; let v;
      if (t === undefined) stop('syntax');
      if (/^[\d,]/.test(t)) v = parseFloat(t.replace(',', '.'));
      else if (t === 'π') v = Math.PI;
      else if (t === '(') v = close(sum());
      else if (t === '√(') { v = close(sum()); if (v < 0) stop('root'); v = Math.sqrt(v); }
      else if (t === 'sin(') v = snap(Math.sin(close(sum()) * Math.PI / 180));
      else if (t === 'tan(') { const a = close(sum()) * Math.PI / 180, c = snap(Math.cos(a)); if (c === 0) stop('tan'); v = snap(Math.sin(a)) / c; }
      else if (t === 'tan⁻¹(') v = Math.atan(close(sum())) * 180 / Math.PI;
      else if (t === 'cos(') v = snap(Math.cos(close(sum()) * Math.PI / 180));
      else if (t === 'cos⁻¹(' || t === 'sin⁻¹(') { v = close(sum()); const c = t[0] === 'c'; if (Math.abs(v) > 1 + 1e-12) stop(c ? 'acos' : 'asin'); v = Math[c ? 'acos' : 'asin'](Math.max(-1, Math.min(1, v))) * 180 / Math.PI; }
      else stop('syntax');
      while (tok[i] === '²') { i++; v *= v; }
      return v;
    };
    const signed = () => { if (tok[i] === '−') { i++; return -signed(); } return atom(); };
    const prod = () => {
      let v = signed();
      for (;;) {
        if (tok[i] === '×') { i++; v *= signed(); }
        else if (tok[i] === '÷') { i++; const d = signed(); if (d === 0) stop('zero'); v /= d; }
        else if (/^(\(|√\(|cos|sin|tan|π)/.test(tok[i] || '')) v *= atom();   // « 8cos(35) », « 25π »
        else return v;
      }
    };
    const sum = () => { let v = prod(); while (tok[i] === '+' || tok[i] === '−') v = tok[i++] === '+' ? v + prod() : v - prod(); return v; };
    try { const v = sum(); return i < tok.length ? { err: 'syntax' } : Number.isFinite(v) ? { v } : { err: 'syntax' }; } catch (e) { if (e && e.calc) return { err: e.calc }; throw e; }
  },
  // 10 chiffres significatifs, virgule française ; très grand ou très petit : « 1,5×10^12 »
  show(v) {
    const n = Number(v.toPrecision(CONFIG.CALC.DIGITS)), a = Math.abs(n);
    if (a && (a >= CONFIG.CALC.BIG || a < CONFIG.CALC.SMALL)) { const [m, e] = n.toExponential().split('e'); return `${m.replace('.', ',').replace('-', '−')}×10^${e.replace('+', '').replace('-', '−')}`; }
    return (Object.is(n, -0) ? '0' : a < 1 && a ? n.toFixed(Math.min(20, CONFIG.CALC.DIGITS + 5)).replace(/0+$/, '') : String(n)).replace('.', ',').replace('-', '−');
  },
  // État { t: calcul tapé, res: résultat affiché ou null, last: valeur, msg } après une touche
  press(st, key) {
    let { t, res, last } = st;
    if (key === 'clear') return { t: '', res: null, last: null, msg: '' };
    if (key === 'eq') {
      if (!t || res !== null) return { ...st };
      const r = this.value(t); return r.err ? { t, res: null, last: null, msg: this.ERR[r.err] } : { t: t + ')'.repeat(Math.max(0, t.split('(').length - t.split(')').length)), res: this.show(r.v), last: r.v, msg: '' };
    }
    if (res !== null) {   // après « = » : une opération continue avec le résultat, un chiffre commence un nouveau calcul, « effacer » corrige le calcul
      if (key !== 'del') t = /^[+−×÷²]/.test(key) && !/\^/.test(res) ? (key === '²' && last < 0 ? `(${res})` : res) : '';
      res = null; last = null;
    }
    if (key === 'del') { const f = this.FN.find(x => t.endsWith(x)); t = t.slice(0, f ? -f.length : -1); }
    else if (t.length < CONFIG.CALC.MAX) t += key;
    return { t, res, last, msg: '' };
  }
};
