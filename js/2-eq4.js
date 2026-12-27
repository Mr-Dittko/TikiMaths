/* ===== 2 · DATA/GÉNÉRATEUR « ÉQUATIONS » (4e : e6 à e9). Suite de EqKit (2-eq.js), nombres relatifs, balance à deux plateaux. Aucun DOM. =====
   Contenu : docs/contenu/equations_lot2_4e.md. Dessin : { m: 'draw', scale2: { l: { n boîtes x, w poids }, r: { n, w } } }, nombres positifs seulement. */
Object.assign(EqKit, {
  _R(v) { return this._v(v).replace('-', '−'); },                       // −5
  _P(v) { return v < 0 ? `(${this._R(v)})` : this._R(v); },             // (−5) après un signe
  _A(a) { return a === 1 ? 'x' : a === -1 ? '−x' : this._R(a) + 'x'; },
  _pm(b) { return b < 0 ? ` − ${this._R(-b)}` : ` + ${this._R(b)}`; },
  _side(a, b) { return this._A(a) + (b ? this._pm(b) : ''); },
  _sub(a, b, n) { return `${this._R(a)} × ${this._P(n)}${this._pm(b)}`; },   // valeur d'un membre : 4 × (−5) + 11
  pans(l, r) { return { m: 'draw', scale2: { l: { n: 0, w: 0, ...l }, r: { n: 0, w: 0, ...r } } }; },

  // Réponse : un nombre relatif (4 nombres différents, réponse écrite possible). On écarte les pièges à plus de deux décimales.
  _rel(prompt, val, wrongs, explain) {
    const ok = v => Number.isFinite(v) && Math.abs(v * 100 - Math.round(v * 100)) < 1e-9, r = this._R(val);
    const w = [...new Set([...wrongs, val + 1, val - 1, val + 2, val - 2].filter(ok).map(v => this._R(v)))].filter(v => v !== r).slice(0, 3);
    return { prompt, ...LitKit._choices(r, w), explain, write: { mode: 'num', target: r, note: 'Ce n’est pas le bon nombre : vérifie le calcul et le signe.' } };
  },
  _relStep(t, val, wrongs, e) { return this._step(t, this._rel('', val, wrongs, e)); },
  _nz(a, b) { return LitKit._nz(a, b); },
  // Réponse : une fraction irréductible, de signe quelconque (n sur d, d > 0)
  _relFrac(prompt, n, d, first) {
    const s = n < 0 ? '−' : '', o = n < 0 ? '' : '−', m = Math.abs(n), right = `${s}${m}/${d}`;
    const q = LitKit._q(prompt, right, [`${o}${m}/${d}`, `${s}${d}/${m}`, s + this._cut(m, d)], `${first} La division ne se termine pas : on garde la fraction.`);
    q.answer = { t: 'frac', n, d, signed: true }; return q;
  },

  // ---------- e6 : tester un nombre ----------
  _verdict(l, r) { return `${l === r ? 'Oui' : 'Non'} : ${this._R(l)} et ${this._R(r)}`; },
  a6() {
    for (;;) {
      const a = this._i(2, 6), b = this._nz(-12, 12), n = Math.random() < 0.8 ? -this._i(2, 6) : this._i(2, 6), L = a * n + b, E = [a * -n + b, a + n + b, a * n - b], c = Math.random() < 0.5 ? L : E[0];
      if (new Set([L, ...E]).size < 4) continue;
      return LitKit._q(`Le nombre ${this._R(n)} est-il solution de cette équation ?<br>${this._side(a, b)} = ${this._R(c)}<br>Compare les deux membres.`, this._verdict(L, c), E.map(v => this._verdict(v, c)), `Membre de gauche : ${this._sub(a, b, n)} = ${this._R(L)}. Membre de droite : ${this._R(c)}. ${L === c ? 'Ils sont égaux : c’est une solution.' : 'Ils sont différents : ce n’est pas une solution.'}`);
    }
  },
  b6() {
    for (;;) {
      const a = this._i(3, 7), p = this._i(2, 6), n = Math.random() < 0.7 ? -this._i(2, 5) : this._i(2, 5), b = this._nz(-9, 9), L = a * n + b, yes = Math.random() < 0.5, R = yes ? L : L + this._nz(-6, 6), d = R - p * n;
      if (a === p || !d || Math.abs(d) > 20) continue;
      const EL = a * -n + b, ER = p * -n + d, right = this._verdict(L, R), w = [...new Set([this._verdict(EL, R), this._verdict(L, ER), this._verdict(EL, ER), this._verdict(yes ? L + 1 : R, R)])].filter(t => t !== right).slice(0, 3);
      if (w.length < 3) continue;
      const q = LitKit._q(`Le nombre ${this._R(n)} est-il solution de cette équation ?<br>${this._side(a, b)} = ${this._side(p, d)}`, right, w, `Membre de gauche : ${this._R(L)}. Membre de droite : ${this._R(R)}. ${yes ? 'Ils sont égaux.' : 'Ils sont différents.'}`);
      const yn = ['Oui', 'Non'];
      q.subs = [this._relStep('Combien vaut le membre de gauche ?', L, [EL, a * n - b, a + n + b], `${this._sub(a, b, n)} = ${this._R(L)}.`),
        this._relStep('Combien vaut le membre de droite ?', R, [ER, p * n - d, p + n + d], `${this._sub(p, d, n)} = ${this._R(R)}.`),
        { t: `Les deux membres valent ${this._R(L)} et ${this._R(R)}. Le nombre ${this._R(n)} est-il solution ?`, choices: yn, right: yes ? 0 : 1, e: yes ? 'Les deux membres sont égaux : c’est une solution.' : 'Les deux membres sont différents : ce n’est pas une solution.' }];
      return q;
    }
  },
  q6() {
    const a = this._i(2, 6), b = this._nz(-9, 9), x = this._nz(-7, 7), c = a * x + b;
    return this._rel(`Quel nombre est solution de cette équation ?<br>${this._side(a, b)} = ${this._R(c)}`, x, [-x, c - b, x - 1], `On remplace x par ${this._R(x)} : ${this._sub(a, b, x)} = ${this._R(c)}.`);
  },

  // ---------- e7 : x + a = b ----------
  _eq7(o = {}) { const plus = o.plus !== undefined ? o.plus : Math.random() < 0.5; for (;;) { const x = this._nz(-15, 15), a = this._i(3, 18), c = plus ? x + a : x - a; if (Math.abs(x) !== a && c && (x < 0 || c < 0)) return { plus, x, a, c }; } },
  _do7(e) { return e.plus ? `soustrait ${e.a}` : `ajoute ${e.a}`; },
  a7(o) {
    const e = this._eq7(o), { plus, x, a, c } = e, eq = !plus && Math.random() < 0.25 ? `−${a} + x = ${this._R(c)}` : `x ${plus ? '+' : '−'} ${a} = ${this._R(c)}`;
    return this._rel(`Quelle est la solution de cette équation ?<br>${eq}`, x, [plus ? c + a : c - a, -x, c], `On ${this._do7(e)} aux deux membres : ${this._R(c)} ${plus ? '−' : '+'} ${a} = ${this._R(x)}.`);
  },
  b7(o) {
    const e = this._eq7(o), { plus, x, a, c } = e, s = plus ? '+' : '−', t = plus ? '−' : '+', C = this._R(c), g = `x ${s} ${a}`;
    const q = this._rel(`Résous cette équation :<br>${g} = ${C}`, x, [plus ? c + a : c - a, -x, c], `On ${this._do7(e)} aux deux membres : x = ${this._R(x)}.`);
    q.subs = [this._pick4('Que fais-tu sur les deux membres pour isoler x ?', `${plus ? 'Soustraire' : 'Ajouter'} ${a}`, [`${plus ? 'Ajouter' : 'Soustraire'} ${a}`, `Diviser par ${a}`, `Multiplier par ${a}`], `${s === '+' ? 'Soustraire' : 'Ajouter'} ${a} annule « ${s} ${a} ».`),
      this._pick4(`On ${this._do7(e)} aux deux membres. Quelle ligne écris-tu ?`, `${g} ${t} ${a} = ${C} ${t} ${a}`, [`${g} ${t} ${a} = ${C}`, `${g} ${t} ${a} = ${C} ${s} ${a}`, `${g} = ${C} ${t} ${a}`], 'La même opération est écrite dans les deux membres.'),
      this._step('Combien vaut x ?', { ...q, explain: `${C} ${t} ${a} = ${this._R(x)}. On vérifie : ${this._R(x)} ${s} ${a} = ${C}.` })];
    q.subs[1].choices = q.subs[1].choices.map(t => this.tie(t));   // une ligne de calcul ne se coupe pas
    return q;
  },
  w7() {
    let x, a; do { x = this._i(4, 30); a = this._i(3, 20); } while (x === a); const c = x + a;
    const q = this._num('La balance est en équilibre. Combien vaut x ?', x, [c + a, c, a], `On retire ${a} sur chaque plateau : ${c} − ${a} = ${x}.`); q.figure = this.pans({ n: 1, w: a }, { w: c }); return q;
  },
  q7() {
    let n, x, a; do { n = this._i(1, 5); x = this._i(3, 20); a = n === 1 || Math.random() < 0.4 ? this._i(3, 20) : 0; } while (x === a || n === a); const c = n * x + a, A = n === 1 ? 'x' : n + 'x';
    const q = LitKit._q('La balance est en équilibre. Quelle équation traduit ce dessin ?', a ? `${A} + ${a} = ${c}` : `${A} = ${c}`, a ? [`${A} − ${a} = ${c}`, `${A} = ${c + a}`, `${a}x = ${c}`] : [`x + ${n} = ${c}`, `x − ${n} = ${c}`, `${c}x = ${n}`], a ? `À gauche : ${n === 1 ? 'une boîte' : n + ' boîtes'} et le poids ${a}. À droite : ${c}.` : `À gauche : ${n} boîtes de masse x. À droite : ${c}.`);
    q.figure = this.pans({ n, w: a }, { w: c }); return q;
  },

  // ---------- e8 : ax = b ----------
  a8() {
    const one = Math.random() < 0.12, a = one ? -1 : (Math.random() < 0.75 ? -1 : 1) * this._i(2, 9); let x; do { x = this._nz(-12, 12); } while (Math.abs(x) === 1 || Math.abs(x) === Math.abs(a) || (a > 0 && x > 0)); const c = a * x;
    return this._rel(`Quelle est la solution de cette équation ?<br>${this._A(a)} = ${this._R(c)}`, x, [-x, c - a, c + a], `${one ? '−x signifie −1 × x. ' : ''}On divise les deux membres par ${this._R(a)} : ${this._R(c)} ÷ ${this._P(a)} = ${this._R(x)}.`);
  },
  b8() {
    const [d, m] = this._fr(), a = Math.random() < 0.8 ? -d : d, c = a > 0 || Math.random() < 0.5 ? -m : m, n = c * Math.sign(a), C = this._R(c), first = `On divise les deux membres par ${this._R(a)}.`;
    const q = this._relFrac(`Quelle est la solution exacte de cette équation ?<br>${this._A(a)} = ${C}`, n, d, first);
    q.subs = [this._pick4('Quel calcul donne x ?', `${C} ÷ ${this._P(a)}`, [`${C} ÷ ${this._P(-a)}`, `${this._R(a)} ÷ ${this._P(c)}`, `${C} − ${this._P(a)}`], first),
      { t: 'La division ne se termine pas. Écris x en fraction, avec son signe.', answer: q.answer, e: `x = ${n < 0 ? '−' : ''}${m}/${d}` }];
    return q;
  },
  w8() {
    let n, x; do { n = this._i(2, 6); x = this._i(3, 12); } while (n === x); const c = n * x;
    const q = this._num('La balance est en équilibre. Combien vaut x ?', x, [c - n, c + n, n * c], `On partage chaque plateau en ${n} parts égales : ${c} ÷ ${n} = ${x}.`); q.figure = this.pans({ n }, { w: c }); return q;
  },

  // ---------- e9 : ax + b = c ----------
  _eq9(pos) { for (;;) { const a = pos ? this._i(2, 9) : (Math.random() < 0.5 ? -1 : 1) * this._i(2, 9), b = this._nz(-15, 15), x = pos ? this._i(2, 12) : this._nz(-9, 9), c = a * x + b; if (c && Math.abs(a) !== Math.abs(b) && Math.abs(b) > 1 && (!pos || c > 0) && c !== b) return { a, b, x, c }; } },
  _bad9(a, b, c) { return [(c + b) / a, c / a - b, -(c - b) / a, c - b]; },   // mauvais sens, un seul terme divisé, signe perdu, division oubliée
  _why9(a, b, c, x) { return `On ${b > 0 ? 'soustrait' : 'ajoute'} ${Math.abs(b)} : ${this._A(a)} = ${this._R(c - b)}. On divise par ${this._R(a)} : x = ${x}.`; },
  a9() { const { a, b, x, c } = this._eq9(); return this._rel(`Quelle est la solution de cette équation ?<br>${this._side(a, b)} = ${this._R(c)}`, x, this._bad9(a, b, c), this._why9(a, b, c, this._R(x))); },
  _first9(a, b) { const B = Math.abs(b), p = b > 0; return this._pick4('Que fais-tu d’abord sur les deux membres ?', `${p ? 'Soustraire' : 'Ajouter'} ${B}`, [`${p ? 'Ajouter' : 'Soustraire'} ${B}`, `Diviser par ${this._R(a)}`, `Soustraire ${this._P(a)}`], `On isole d’abord ${this._A(a)}.`); },
  o9() { const { a, b, c } = this._eq9(), s = this._first9(a, b); return { prompt: `Tu veux résoudre cette équation :<br>${this._side(a, b)} = ${this._R(c)}<br>${s.t}`, choices: s.choices, answerIndex: s.right, explain: s.e }; },
  b9() {
    let e = this._eq9(), q; const frac = Math.random() < 0.35;
    if (frac) { const [d, m] = this._fr(), a = (Math.random() < 0.6 ? -1 : 1) * d; let b; do { b = this._nz(-9, 9); } while (Math.abs(b) < 2 || Math.abs(b) === d); const k = Math.random() < 0.5 ? m : -m; e = { a, b, c: k + b }; }
    const { a, b, c } = e, k = c - b, head = `Résous cette équation :<br>${this._side(a, b)} = ${this._R(c)}`;
    if (frac) { q = this._relFrac(head, k * Math.sign(a), Math.abs(a), `On obtient ${this._A(a)} = ${this._R(k)}. On divise par ${this._R(a)}.`); }
    else q = this._rel(head, e.x, this._bad9(a, b, c), this._why9(a, b, c, this._R(e.x)));
    const div = `On divise les deux membres par ${this._R(a)}. `;
    q.subs = [this._first9(a, b), this._relStep(`Combien vaut alors ${this._A(a)} ?`, k, [c + b, -k, c], `${this._R(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${this._R(k)}.`),
      frac ? { t: 'Écris x en fraction, avec son signe.', answer: q.answer, e: `${div}x = ${q.choices[q.answerIndex]}` } : this._step('Combien vaut x ?', { ...q, explain: `${div}x = ${this._R(e.x)}. On vérifie : ${this._sub(a, b, e.x)} = ${this._R(c)}.` })];
    return q;
  },
  _riddle9({ a, b, c }) { return `« Je pense à un nombre. Je le multiplie par ${a}. ${b > 0 ? 'J’ajoute' : 'Je soustrais'} ${Math.abs(b)}. Je trouve ${this._R(c)}. »`; },
  r9() { const e = this._eq9(true), { a, b, x, c } = e; return this._rel(`${this._riddle9(e)} Quel est ce nombre ?`, x, this._bad9(a, b, c).filter(v => v > 0), `On défait la dernière opération : ${c} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${c - b}. Puis ${c - b} ÷ ${a} = ${x}.`); },
  q9() { const e = this._eq9(true), { a, b, c } = e, B = Math.abs(b), s = b > 0 ? '+' : '−', o = b > 0 ? '−' : '+'; return LitKit._q(`${this._riddle9(e)} Quelle équation traduit cette énigme ?`, `${a}x ${s} ${B} = ${c}`, [`${a}x ${o} ${B} = ${c}`, `${B}x ${s} ${a} = ${c}`, `x + ${a} ${s} ${B} = ${c}`], `Multiplier x par ${a} donne ${a}x, puis on ${b > 0 ? 'ajoute' : 'soustrait'} ${B}.`); }
});
for (const kind of ['a6', 'b6', 'q6', 'a7', 'b7', 'w7', 'q7', 'a8', 'b8', 'w8', 'a9', 'b9', 'o9', 'r9', 'q9'])
  ExerciseGenerators.KINDS.medium.push({ grade: 3, cat: 'equation', make() { return EqKit.question(kind); } });
