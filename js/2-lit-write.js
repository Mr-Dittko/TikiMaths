/* ===== 2 · DATA « RÉPONSE ÉCRITE » : lire une expression tapée au clavier de l’app et la juger. Aucun DOM.
   Modes : num (un nombre) · equal (toute écriture égale) · short (écriture simplifiée) · open (sans parenthèses)
   · expand (développée et réduite) · max (factorisée au maximum) · product (un produit d’au moins deux facteurs avec une lettre : a² − b²) · strict (factorisée par le facteur demandé) · simple (réduite ou factorisée). */
const LitWrite = {
  // « 3x² + 5(x + 1) » → liste de termes { s: signe, f: facteurs, times: un × est écrit } ; null si illisible
  parse(str) {
    const src = String(str === undefined ? '' : str).replace(/\s/g, '').replace(/-/g, '−').replace(/\./g, ',');
    const tok = src.match(/\d+(,\d+)?|[a-z]|[²³()+−×]/g);
    if (!tok || tok.join('') !== src) return null;
    let i = 0;
    const factor = () => {
      const t = tok[i]; let f = null;
      if (/^\d/.test(t || '')) { f = { n: parseFloat(t.replace(',', '.')) }; i++; }
      else if (/^[a-z]$/.test(t || '')) { f = { v: t }; i++; }
      else if (t === '(') { i++; const g = sum(); if (!g || tok[i] !== ')') return null; i++; f = { g }; }
      if (f) { f.p = 1; if (tok[i] === '²' || tok[i] === '³') f.p = tok[i++] === '²' ? 2 : 3; }
      return f;
    };
    const term = s => {
      const first = factor(); if (!first) return null;
      const out = { s, f: [first], times: false };
      while (i < tok.length) {
        if (tok[i] === '×') { i++; out.times = true; } else if (!/^([a-z]|\()$/.test(tok[i])) break;   // « x2 » est refusé
        const f = factor(); if (!f) return null; out.f.push(f);
      }
      return out;
    };
    const sum = () => {
      let s = 1; if (tok[i] === '−' || tok[i] === '+') s = tok[i++] === '+' ? 1 : -1;
      const out = [];
      for (;;) { const t = term(s); if (!t) return null; out.push(t); if (tok[i] !== '+' && tok[i] !== '−') return out; s = tok[i++] === '+' ? 1 : -1; }
    };
    const all = sum();
    return all && i === tok.length ? all : null;
  },
  value(sum, env) { return sum.reduce((a, t) => a + t.s * t.f.reduce((p, f) => p * Math.pow(f.g ? this.value(f.g, env) : f.v ? env(f.v) : f.n, f.p), 1), 0); },
  // égalité testée pour plusieurs valeurs des lettres
  same(a, b, sign = 1) {
    return [1.37, -2.61, 3.19, 0.53, -4.07].every(x => { const env = l => x + (l.charCodeAt(0) % 13) * 0.71, A = this.value(a, env), B = sign * this.value(b, env); return Math.abs(A - B) < 1e-7 * (1 + Math.abs(B)); });
  },
  // grands et petits nombres (puissances de 10) : écart comparé à la valeur attendue, sans tolérance fixe
  _near(a, b) { const A = this.value(a, () => NaN), B = this.value(b, () => NaN); return Math.abs(A - B) <= 1e-9 * Math.abs(B); },
  _literal(sum) { return sum.length === 1 && sum[0].f.length === 1 && sum[0].f[0].n !== undefined && sum[0].f[0].p === 1; },
  _letters(t) { return t.f.filter(f => f.v).map(f => f.v + f.p).sort().join(); },
  // somme de monômes sans ×, une famille par terme
  reduced(sum) {
    const seen = new Set();
    return sum.every(t => {
      const nums = t.f.filter(f => !f.v), vars = t.f.filter(f => f.v);
      if (t.times || t.f.some(f => f.g) || nums.length > 1 || (nums.length && (t.f[0] !== nums[0] || nums[0].p > 1))) return false;
      if (new Set(vars.map(f => f.v)).size !== vars.length || (nums.length && nums[0].n === 0 && (vars.length || sum.length > 1))) return false;
      const key = this._letters(t); if (seen.has(key)) return false; seen.add(key); return true;
    });
  },
  // écriture la plus courte : ni ×, ni 1 devant une lettre, ni x x, ni termes semblables
  short(sum) {
    const seen = new Set();
    return sum.every(t => {
      if (t.times) return false;
      const names = t.f.filter(f => f.v).map(f => f.v), g = t.f.filter(f => f.g);
      if (new Set(names).size !== names.length || (t.f.length > 1 && t.f[0].n === 1) || !g.every(f => this.short(f.g))) return false;
      if (g.length) return true;
      const key = this._letters(t); if (seen.has(key)) return false; seen.add(key); return true;
    });
  },
  _gcd(a, b) { return b ? this._gcd(b, a % b) : a; },
  // une parenthèse dont on peut encore sortir un facteur
  _again(g) {
    const c = g.map(t => (t.f[0].n !== undefined ? t.f[0].n : 1));
    return c.reduce((a, b) => this._gcd(a, b), 0) > 1 || g.every(t => t.f.some(f => f.v));
  },
  _outer(sum) { return [{ s: sum[0].s, f: sum[0].f.filter(f => !f.g).concat({ n: 1, p: 1 }) }]; },
  _numbers(sum) { return sum.flatMap(t => t.f.flatMap(f => (f.g ? this._numbers(f.g) : f.v ? [] : [f.n]))); },
  _terms(sum) { return sum.map(t => this.value([t], () => 0)).sort((a, b) => a - b).join(); },
  _prime(n) { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1 && Number.isInteger(n); },
  // calcul à écrire, écriture simplifiée, facteurs premiers : la valeur ne suffit pas, la forme compte
  _form(got, want, w) {
    const say = (state, note = '') => ({ state, note }), equal = this.same(got, want), inside = got.some(t => t.f.some(f => f.g));
    const list = a => a.slice().sort((x, y) => x - y).join(), literal = got.length === 1 && got[0].f.length === 1 && !inside;
    if (w.mode === 'calc') {
      if (!equal) return say('wrong', 'Ce calcul ne donne pas le bon résultat : relis l’énoncé.');
      return !literal && list(this._numbers(got)) === list(this._numbers(want)) ? say('ok') : say('unreduced', 'Écris le calcul avec les nombres de l’énoncé, sans le calculer.');
    }
    if (w.mode === 'bare') {
      if (!equal) return say('wrong', 'Vérifie les signes : deux signes identiques donnent +, deux signes contraires donnent −.');
      if (inside || got.some(t => t.times)) return say('unreduced', 'C’est égal : enlève maintenant les parenthèses.');
      return this._terms(got) === this._terms(want) ? say('ok') : say('unreduced', 'Ne calcule pas encore : garde chaque nombre avec son signe.');
    }
    if (!equal) return say('wrong', 'Le produit de tes facteurs ne redonne pas le nombre.');
    return got.length === 1 && got[0].s > 0 && !inside && got[0].f.every(f => this._prime(f.n)) ? say('ok') : say('unreduced', 'Continue : chaque facteur doit être un nombre premier.');
  },
  // → { state: 'bad' (illisible) | 'ok' | 'unreduced' (égal, à terminer) | 'wrong', note }
  check(str, w) {
    const got = this.parse(str), want = this.parse(w.target), say = (state, note = '') => ({ state, note });
    if (!got) return say('bad', w.mode === 'calc' ? 'Écriture à terminer : un nombre négatif après × ou − se met entre parenthèses.' : 'Écriture à terminer ou à corriger.');
    if (['calc', 'bare', 'primes'].includes(w.mode)) return this._form(got, want, w);
    const equal = (w.exact ? this._near(got, want) : this.same(got, want)) || (!!w.sign && this.same(got, want, -1)), has = p => (list => list.some(t => t.f.some(f => (f.v && f.p === p) || (f.g && has(p)(f.g)))));
    if (!equal) {
      if (w.mode === 'num') return say('wrong', w.note ? w.note : w.plus ? 'Ce n’est pas ça : vérifie le nombre et son signe.' : 'Refais le calcul, en respectant les priorités.');
      if (['max', 'strict', 'product'].includes(w.mode)) return say('wrong', 'Développe ta réponse : retrouves-tu l’expression de départ ?');
      if (w.a !== undefined) {   // c7 : indices sur les erreurs habituelles
        const x = this.value(got, () => 1);
        if (has(2)(got)) return say('wrong', 'Ici, pas de carré : on compte des x, on ne multiplie pas x par x.');
        if (Math.abs(x - w.a * w.b) < 1e-9) return say('wrong', `Tu as multiplié les nombres devant x : ici, il faut les ${w.op === '−' ? 'soustraire' : 'ajouter'}.`);
        return say('wrong', this.value(got, () => 0) ? 'Ta réponse doit rester en x : pas de nombre seul.' : 'Regarde les nombres devant x : combien de fois x as-tu en tout ?');
      }
      return say('wrong', 'Ce n’est pas égal : vérifie chaque calcul et chaque signe.');
    }
    const one = got.some(t => t.f.length > 1 && t.f[0].n === 1) ? 'On écrit simplement la lettre, sans le 1.' : '';
    if (w.mode === 'num') return this._literal(got) ? say('ok') : say('unreduced', 'C’est le bon calcul : termine-le et écris un seul nombre.');
    if (w.mode === 'equal') return say('ok', one);
    if (w.mode === 'short') return this.short(got) ? say('ok') : say('unreduced', 'C’est égal, mais on peut écrire plus court.');
    if (w.mode === 'open') return got.some(t => t.times || t.f.some(f => f.g)) ? say('unreduced', 'C’est égal : écris-le sans parenthèses et sans ×.') : say('ok', one);
    const product = got.length === 1 && got[0].f.some(f => f.g), inside = product && got[0].f.every(f => !f.g || this.reduced(f.g));
    if (w.mode === 'expand') {
      if (got.some(t => t.f.some(f => f.g))) return say('unreduced', 'C’est égal : enlève maintenant les parenthèses.');
      return this.reduced(got) ? say('ok', one) : say('unreduced', 'C’est égal, mais pas encore réduit : regroupe les termes de la même famille.');
    }
    if (w.mode === 'simple') return this.reduced(got) || inside ? say('ok', one) : say('unreduced', 'C’est égal : écris la forme la plus courte.');
    if (w.mode === 'product') {   // « Factorise 16x² − 36 » : (4x − 6)(4x + 6) et 4(2x − 3)(2x + 3) sont justes
      const facts = got.length === 1 ? got[0].f.filter(f => f.v || f.g) : [];
      return facts.reduce((n, f) => n + f.p, 0) > 1 && facts.every(f => !f.g || this.reduced(f.g)) ? say('ok') : say('unreduced', 'C’est égal, mais ce n’est pas encore un produit de deux facteurs en x.');
    }
    if (!product) return say('unreduced', 'C’est égal, mais ce n’est pas un produit : factorise.');
    if (!inside) return say('unreduced', 'C’est égal : réduis d’abord dans la parenthèse.');
    if (w.mode === 'strict') return this.same(this._outer(got), this._outer(want)) ? say('ok') : say('unreduced', `C’est égal, mais on demande de factoriser par ${w.target.split('(')[0] || '−1'}.`);
    return got[0].f.some(f => f.g && this._again(f.g)) ? say('unreduced', 'C’est égal, mais on peut encore factoriser.') : say('ok');
  },

  // ---------- quelles questions s’écrivent ---------- (c5, c6, c10 : on choisit un jugement, pas de clavier)
  KINDS: { m1a: 'num', m1b: 'num', p2a: 'equal', p2b: 'equal', s3a: 'short', s3b: 'short', v4a: 'num', v4b: 'num', r7a: 'expand', r7b: 'expand', d8a: 'expand', d8b: 'expand', f9a: 'strict', f9b: 'max', g11a: 'strict', g11b: 'expand',
    w12a: 'expand', w12b: 'expand', w13a: 'expand', w13b: 'expand', w14a: 'expand', w14b: 'expand', w15a: 'max', w15b: 'strict', w16a: 'expand', w16b: 'strict',
    y17a: 'expand', y17b: 'expand', y18a: 'expand', y18b: 'expand', y19a: 'expand', y19b: 'num', y20a: 'expand', y20b: 'expand', y21a: 'product', y21b: 'product', y22a: 'num', y22b: 'simple', z23a: 'expand', z23b: 'expand', z23c: 'expand' },
  _spec(mode, target) {
    const t = this.parse(target);
    if (!t) return null;                                   // « Vraie… », « multiple de 3 » : on garde les choix
    const lit = this._literal(t) || (t.length === 1 && t[0].f.length === 1 && t[0].f[0].n !== undefined);
    if (lit) return { mode: 'num', target };
    if (mode === 'num') return null;
    if (mode === 'equal' || mode === 'short') return { mode, target };
    if (t.some(x => x.f.some(f => f.g))) return { mode: mode === 'expand' ? 'max' : mode, target };
    return { mode: this.reduced(t) ? 'expand' : 'open', target };
  },
  // ajoute q.write (réponse directe) et .write à chaque sous-question qui s’écrit
  prepare(kind, q) {
    const mode = this.KINDS[kind]; if (!mode) return q;
    const right = q.choices[q.answerIndex], top = this._spec(mode, String(right));
    if (top) q.write = mode === 'simple' ? { mode, target: String(right) } : top;
    for (const s of q.subs || []) {
      const t = String(s.choices[s.right]);
      s.write = s.as ? { mode: s.as, target: t } : t === String(right) && q.write ? q.write : this._spec(mode, t);   // s.as : mode imposé par le générateur
      if (s.write && s.t.includes('est le carré de')) s.write = { ...s.write, sign: true };   // −3 est aussi une réponse juste
    }
    return q;
  },
  // Nombres relatifs : toute réponse qui est un nombre signé (avec ou sans unité) s’écrit ; signes, jugements et calculs gardent leurs choix
  numbers(q) {
    const spec = right => {
      const m = /^([+−-]?\d[\d\s]*(?:,\d+)?)(?:\s*(°C|m|€|ans|points?))?$/.exec(String(right));
      return m ? { mode: 'num', target: m[1].replace(/\s/g, ''), unit: m[2] === 'point' ? 'points' : m[2] || '', show: String(right), plus: true } : null;
    };
    // .as (posé par le générateur) : 'calc' (un calcul), 'bare' (écriture simplifiée), 'primes' (facteurs premiers)
    const of = (x, right) => (x.as ? { mode: x.as, target: String(right), plus: true } : spec(right) || undefined);
    if (q.choices) q.write = of(q, q.choices[q.answerIndex]);
    for (const s of q.subs || []) s.write = s.choices ? of(s, s.choices[s.right]) : s.v !== undefined ? { ...spec(String(s.v).replace('.', ',')), unit: s.unit || '' } : undefined;
    return q;
  },
  // Touches : 4 colonnes, ou 5 avec parenthèses et × (les lettres viennent des réponses attendues)
  keys(q) {
    const specs = [q.write, ...(q.subs || []).map(s => s.write)].filter(Boolean), all = specs.map(w => w.target).join('');
    const L = [...new Set(all.match(/[a-z]/g) || ['x'])], numeric = specs.every(w => ['num', 'bare'].includes(w.mode)), wide = specs.some(w => !['num', 'expand'].includes(w.mode));
    const has = m => specs.some(w => w.mode === m);
    if (has('primes')) return { cols: 4, keys: ['7', '8', '9', '⌫', '4', '5', '6', '×', '1', '2', '3', ',', '0'] };
    if (has('calc')) return { cols: 5, keys: ['7', '8', '9', '⌫', '(', '4', '5', '6', '+', ')', '1', '2', '3', '−', '×', '0', ','] };
    if (specs.some(w => w.plus)) return { cols: 4, keys: ['7', '8', '9', '⌫', '4', '5', '6', '+', '1', '2', '3', '−', '0', ','] };
    if (specs.every(w => w.int)) return { cols: 4, keys: ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', '0'] };   // entiers relatifs : trois rangées, sans la virgule
    if (specs.every(w => w.pos)) return { cols: 4, keys: ['7', '8', '9', '⌫', '4', '5', '6', ',', '1', '2', '3', '0'] };   // réponse positive : trois rangées, sans le signe −
    if (numeric) return { cols: 4, keys: ['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', ',', '0'] };
    const last = L.length > 1 ? ['0', ',', L[0], L[1]] : ['0', ',', L[0], L[0] + '²'];
    const rows = [['7', '8', '9', '⌫'], ['4', '5', '6', '+'], ['1', '2', '3', '−'], last], side = ['(', ')', '×', all.includes('³') ? '³' : '²'];
    return { cols: wide ? 5 : 4, keys: rows.flatMap((r, i) => (wide ? [...r, side[i]] : r)) };
  }
};
