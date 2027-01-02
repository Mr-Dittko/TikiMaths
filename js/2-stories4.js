/* ===== 2 · DATA MINI-PROBLÈMES DE 6e, deuxième série (Poerava et Teva). Aucun DOM. Même forme que js/2-stories.js ; validés par le propriétaire le 02/01/2027. ===== */
Object.assign(Stories.INFO, {
  lampes: { t: 'Les lampes', who: 'a', g: 1, ch: 'div', les: ['dv5'] }, sable: { t: 'Le grand enclos', who: 'a', g: 1, ch: 'aire', les: ['av5'] }, forces: { t: 'La tortue reprend des forces', who: 'a', g: 1, ch: 'frac', les: ['f4', 'f6'] },
  phare: { t: 'Quel phare ?', who: 'b', g: 1, ch: 'div', les: ['dv4', 'dv5'] }, routes: { t: 'Deux routes', who: 'b', g: 1, ch: 'prop', les: ['p4', 'p5'] }, voiles: { t: 'Les voiles', who: 'b', g: 1, ch: 'aire', les: ['av5'] } });
Object.assign(Stories, {
  // [lampes, petit paquet, son prix, grand paquet, son prix] : le moins cher est tantôt un mélange, tantôt une seule sorte
  PACKS: [[20, 4, 11, 6, 15], [18, 5, 12, 8, 18], [19, 4, 10, 6, 13], [22, 4, 7, 6, 10], [14, 4, 12, 6, 15], [18, 4, 12, 6, 15], [24, 4, 15, 6, 20], [24, 5, 11, 8, 15], [16, 4, 9, 6, 15], [20, 5, 11, 8, 20]],
  // Mélange le moins cher : [prix, petits paquets, grands paquets], au moins un de chaque
  _mix([N, s, ps, l, pl]) { let best = null; for (let i = 1; i * s < N + s; i++) { const j = Math.max(1, Math.ceil((N - i * s) / l)), p = i * ps + j * pl; if (!best || p < best[0]) best = [p, i, j]; } return best; },
  lampes() {
    const P = this._p(this.PACKS), [N, s, ps, l, pl] = P, e = x => this.u(x, '€'), a = Math.ceil(N / s), b = Math.ceil(N / l), [m, i, j] = this._mix(P), C = [a * ps, b * pl, m], v = Math.min(...C), k = C.indexOf(v), pk = (n, z) => `${n} paquet${n > 1 ? 's' : ''} de ${z}`;
    return { text: `Poerava veut au moins ${N} lampes rouges pour surveiller les nids la nuit. Au magasin, un paquet de ${s} lampes coûte ${e(ps)} et un paquet de ${l} lampes coûte ${e(pl)}. Elle peut mélanger les deux sortes.`, scene: { k: 'lampes', N, s, ps, l, pl, i, j },
      asks: [{ t: 'Que prendre pour payer le moins possible ?', c: [`Seulement des paquets de ${s}`, `Seulement des paquets de ${l}`, 'Un mélange des deux'], a: k }, { t: 'Combien paie-t-elle ?', v, u: '€' }],
      hint: 'Cherche plusieurs façons d’avoir assez de lampes. Combien coûte chacune ?', steps: [[`Seulement des paquets de ${s} : combien paie-t-elle ?`, `Paquets de ${s}`, C[0], '€'], [`Seulement des paquets de ${l} : combien paie-t-elle ?`, `Paquets de ${l}`, C[1], '€'], [`${pk(i, s)} et ${pk(j, l)} : combien paie-t-elle ?`, 'Mélange', m, '€']],
      sol: [`${pk(a, s)} : ${a} × ${ps} = ${e(C[0])}`, `${pk(b, l)} : ${b} × ${pl} = ${e(C[1])}`, `${pk(i, s)} et ${pk(j, l)} : ${i} × ${ps} + ${j} × ${pl} = ${e(m)}`, `Le moins cher est ${e(v)}.`], idea: 'Pour payer le moins possible, on compare plusieurs achats, mélanges compris.', w: [...C].sort((x, y) => x - y)[1] };
  },

  // [petit côté (m), nombre de fois plus grand, sacs pour le petit enclos]
  SANDS: [[3, 2, 6], [2, 2, 3], [4, 2, 10], [5, 2, 15], [2, 3, 3], [3, 3, 6], [2, 2, 4], [4, 2, 8], [1, 3, 2], [3, 2, 5]],
  sable() {
    const [c, k, s] = this._p(this.SANDS), v = k * k * s, ok = this._p([0, 1]), S = ok ? v + this._p([1, 2]) : this._p([k * s, k * s, v - 2]), m = x => this.u(x, 'm');
    return { text: `Poerava couvre de sable un enclos carré de ${m(c)} de côté : il faut ${s} sacs. Elle prépare un enclos carré de ${m(c * k)} de côté, avec la même épaisseur de sable. Elle a ${S} sacs.`, scene: { k: 'sable', c, f: k, s },
      asks: [{ t: 'A-t-elle assez de sable ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de sacs faut-il pour le deuxième enclos ?', v, u: 'sacs' }],
      hint: 'Dessine les deux enclos. Combien de fois le petit entre-t-il dans le grand ?', steps: [['Combien de petits enclos peut-on placer dans le grand ?', 'Petits enclos', k * k, ''], [`Pour chaque petit enclos, il faut ${s} sacs. Combien en faut-il en tout ?`, 'En tout', v, 'sacs']],
      sol: [`Le côté est ${k} fois plus grand : ${k} × ${k} = ${k * k} petits enclos.`, `Sacs : ${k * k} × ${s} = ${v}`, ok ? `Elle a ${S} sacs : c’est assez.` : `Elle a ${S} sacs : il en manque ${v - S}.`], idea: `Si le côté est ${k} fois plus grand, la surface est ${k * k} fois plus grande.`, w: k * s };
  },

  // [poids au départ (kg), elle perd 1/a, puis reprend 1/b de ce qu'elle pèse]
  WEIGHTS: [[64, 4, 4], [80, 4, 3], [60, 3, 4], [90, 3, 3], [50, 5, 4], [100, 5, 5], [96, 4, 3], [100, 4, 5], [60, 5, 4], [40, 4, 5]],
  forces() {
    const [P, a, b] = this._p(this.WEIGHTS), low = P - P / a, v = low + low / b, lim = v + this._p([-3, -2, 2, 3]), ok = lim < v, kg = x => this.u(x, 'kg'), f = { 3: 'un tiers', 4: 'un quart', 5: 'un cinquième' };
    return { text: `Une tortue pesait ${kg(P)}. Malade, elle a perdu ${f[a]} de son poids. Soignée, elle a repris ${f[b]} de ce qu’elle pesait alors. Poerava la relâche si elle pèse au moins ${kg(lim)}.`, scene: { k: 'forces', P, a, b },
      asks: [{ t: 'Poerava peut-elle la relâcher ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien la tortue pèse-t-elle maintenant ?', v, u: 'kg' }],
      hint: 'Avance dans l’ordre de l’histoire. Combien pesait-elle quand elle était malade ?', steps: [['Combien la tortue pesait-elle quand elle était malade ?', 'Malade', low, 'kg'], ['Combien de kilogrammes a-t-elle repris ?', 'Repris', low / b, 'kg']],
      sol: [`Perdu : ${P} ÷ ${a} = ${kg(P / a)}`, `Malade : ${P} − ${P / a} = ${kg(low)}`, `Repris : ${low} ÷ ${b} = ${kg(low / b)}`, `Maintenant : ${low} + ${low / b} = ${kg(v)}`, ok ? `C’est plus que ${kg(lim)} : elle peut partir.` : `C’est moins que ${kg(lim)} : elle reste au bassin.`], idea: 'Une fraction se prend toujours de quelque chose : ici, du poids de départ, puis du poids de la tortue malade.', w: v === P ? low : P };
  },

  // [numéro du dernier éclat vu, secondes entre deux éclats, autre phare] ; la réponse « trop rapide » (durée ÷ nombre d'éclats) est toujours proposée
  FLASHES: [[5, 10, 12], [5, 15, 10], [5, 5, 6], [4, 8, 10], [4, 12, 15], [4, 4, 5], [6, 6, 8], [6, 12, 15], [3, 6, 8], [3, 9, 12], [3, 12, 10]],
  phare() {
    const [n, v, x] = this._p(this.FLASHES), D = (n - 1) * v, V = LitKit._mix([v, D / n, x]), N = ['Nord', 'Est', 'Sud'], s = y => this.u(y, 's'), i = V.indexOf(v), th = { 3: 'troisième', 4: 'quatrième', 5: 'cinquième', 6: 'sixième' }[n];
    return { text: `Chaque phare a son rythme. Nord : un éclat toutes les ${s(V[0])}. Est : toutes les ${s(V[1])}. Sud : toutes les ${s(V[2])}. Teva lance son chronomètre <strong>au premier éclat</strong>. Le ${th} éclat arrive à ${s(D)}.`, scene: { k: 'phare', V, n, D },
      asks: [{ t: 'Quel phare voit-il ?', c: N, a: i }, { t: 'Combien de secondes y a-t-il entre deux éclats ?', v, u: 's' }],
      hint: 'Au premier éclat, le chronomètre est à zéro. Dessine les éclats sur une ligne.', steps: [[`Du premier au ${th} éclat, combien y a-t-il d’intervalles ?`, 'Intervalles', n - 1, '']],
      sol: [`${n} éclats, mais ${n - 1} intervalles entre eux.`, `${D} ÷ ${n - 1} = ${s(v)}`, `C’est le phare ${N[i]}.`], idea: 'Il y a un intervalle de moins que d’éclats. Les marins reconnaissent vraiment les phares à leur rythme.', w: D / n };
  },

  // [km par le lagon, km en une heure, km par le large, km en une heure]
  WAYS: [[12, 4, 15, 6], [10, 4, 18, 8], [9, 3, 15, 6], [8, 4, 15, 10], [10, 5, 18, 8], [12, 6, 20, 8], [9, 6, 16, 8], [6, 4, 14, 8], [6, 3, 9, 6]],
  routes() {
    const [a, v, b, w] = this._p(this.WAYS), A = a * 60 / v, B = b * 60 / w, k = A < B ? 0 : 1, km = x => this.u(x, 'km'), mn = x => this.u(x, 'min');
    return { text: `Teva va au village. Par le lagon, il y a ${km(a)}, mais il évite les coraux : il fait ${km(v)} en une heure. Par le large, il y a ${km(b)} et il fait ${km(w)} en une heure.`, scene: { k: 'routes', a, v, b, w },
      asks: [{ t: 'Par où arrive-t-il le plus tôt ?', c: ['Par le lagon', 'Par le large'], a: k }, { t: 'Combien de minutes dure ce trajet ?', v: k ? B : A, u: 'min' }],
      hint: 'Pour arriver le plus tôt, que dois-tu comparer : des distances ou des durées ?', steps: [['Par le lagon, combien de minutes faut-il ?', 'Lagon', A, 'min'], ['Par le large, combien de minutes faut-il ?', 'Large', B, 'min']],
      sol: [`Une heure dure ${mn(60)}.`, `Lagon : ${a} ÷ ${v} × 60 = ${mn(A)}`, `Large : ${b} ÷ ${w} × 60 = ${mn(B)}`, `Par le ${k ? 'large' : 'lagon'}, il gagne ${mn(Math.abs(A - B))}.`], idea: k ? 'Le chemin le plus court n’est pas toujours le plus rapide.' : 'Le plus court est ici le plus rapide, mais ce n’est pas toujours vrai.', w: k ? A : B };
  },

  // [toile, voile : les deux côtés de l'angle droit], en mètres ; la toile se partage exactement
  CLOTHS: [[6, 4, 3, 4], [8, 3, 4, 3], [9, 4, 3, 4], [6, 4, 2, 4], [8, 6, 4, 3], [10, 3, 5, 3], [6, 5, 2, 5], [8, 4, 2, 4], [9, 5, 3, 5]],
  voiles() {
    const [A, B, a, b] = this._p(this.CLOTHS), r = A / a * (B / b), v = 2 * r, need = v + this._p([-1, 0, 1, 2]), ok = need <= v, m = x => this.u(x, 'm');
    return { text: `Teva a une toile de ${m(A)} sur ${m(B)}. Il y découpe des voiles en forme de triangle rectangle : les côtés de l’angle droit mesurent ${m(a)} et ${m(b)}, ourlets compris. Il lui faut ${need} voiles.`, scene: { k: 'voiles', A, B, a, b },
      asks: [{ t: 'A-t-il assez de toile ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien de voiles peut-il découper, au maximum ?', v, u: '' }],
      hint: 'Dessine la toile. Comment placer deux voiles côte à côte sans rien perdre ?', steps: [[`Dans un rectangle de ${m(a)} sur ${m(b)}, combien de voiles découpe-t-il ?`, 'Par rectangle', 2, ''], [`Combien de rectangles de ${m(a)} sur ${m(b)} y a-t-il dans la toile ?`, 'Rectangles', r, '']],
      sol: [`Deux voiles forment un rectangle de ${m(a)} sur ${m(b)}.`, `La toile contient ${r} de ces rectangles : ${r} × 2 = ${v} voiles.`, 'Toute la toile est utilisée : on ne peut pas faire mieux.', ok ? `Il en faut ${need} : il a assez de toile.` : `Il en faut ${need} : il manque de la toile.`], idea: 'Deux triangles rectangles identiques forment un rectangle.', w: r };
  }
});
Object.assign(Stories.ALT, {
  lampes: c => `Un paquet de ${c.s} lampes à ${c.ps} euros et un paquet de ${c.l} lampes à ${c.pl} euros.${c.tri ? ` Trois achats possibles : seulement des paquets de ${c.s}, seulement des paquets de ${c.l}, ou ${c.i} de ${c.s} et ${c.j} de ${c.l}.` : ''}`,
  sable: c => `Deux enclos carrés, ${c.c} m et ${c.c * c.f} m de côté.${c.tri ? ' Le grand est partagé en carrés de la taille du petit.' : ''}`,
  forces: c => `Une tortue sur une balance.${c.tri ? ` Trois barres : ${c.P} kg au départ, partagé en ${c.a} parts ; malade, une part en moins, le tout partagé en ${c.b} parts ; maintenant, une de ces parts en plus.` : ''}`,
  phare: c => `Trois phares. Nord : ${c.V[0]} secondes, Est : ${c.V[1]} secondes, Sud : ${c.V[2]} secondes.${c.tri ? ` Ligne du temps : ${c.n} éclats, le premier à 0 seconde, le dernier à ${c.D} secondes.` : ''}`,
  routes: c => `Deux routes vers le village : ${c.a} km par le lagon, ${c.b} km par le large.${c.tri ? ` Chaque route est partagée en morceaux d’une heure : ${c.v} km par le lagon, ${c.w} km par le large.` : ''}`,
  voiles: c => `Une toile de ${c.A} m sur ${c.B} m et une voile en triangle rectangle de ${c.a} m et ${c.b} m.${c.tri ? ' Deux voiles sont placées dans un coin de la toile et forment un rectangle.' : ''}`
});
