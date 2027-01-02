/* ===== 2 · DATA MINI-PROBLÈMES de Poerava et Teva : une vraie décision à prendre, l'élève cherche seul. Aucun DOM. =====
   Textes validés par le propriétaire (02/01/2027) : docs/contenu/enonces_personnages.md.
   Dans les séries et « Mes 5 minutes » seulement (Chapters.series avec { story: true }), un au plus par série ; jamais en évaluation.
   Un problème (sans k ni titre, ajoutés par `question`) : { text, scene : dessin, asks : deux questions (c'est un choix { t, c, a } ou un nombre { t, v, u }),
   hint : question pour démarrer, steps : étapes [question, résultat court, nombre, unité], sol : correction, idea : à retenir, w : mauvais nombre }.
   scene : { k, …, tri } ; tri = le triangle et ses longueurs apparaissent (2e coup de pouce). L'énoncé ne dit jamais « triangle rectangle ». */
const Stories = {
  _p(a) { return LitKit._p(a); }, _n(v) { return String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); },
  u(v, u) { return u ? `${this._n(v)}\u00a0${u}` : this._n(v); },
  // Carrés et somme ou différence, écrits comme au tableau
  _hyp(a, b, c) { const q = x => this._n(x * x); return `${this._n(a)}² + ${this._n(b)}² = ${q(a)} + ${q(b)} = ${q(c)}<br>√${q(c)} = ${this._n(c)}`; },

  // Titre, personnage, classe (1 = 6e … 4 = 3e), chapitre, leçons (la première sert pour « Revoir la leçon »). Un nouveau problème s'ajoute ici ET à la fin de Recovery.STORIES
  INFO: {
    raccourci: { t: 'Le raccourci', who: 'a', g: 3, ch: 'pyth', les: ['py9'] }, sauvetage: { t: 'Le sauvetage', who: 'a', g: 3, ch: 'pyth', les: ['py9'] }, balise: { t: 'La balise', who: 'a', g: 3, ch: 'pyth', les: ['py5'] },
    nuit: { t: 'Avant la nuit', who: 'b', g: 3, ch: 'pyth', les: ['py5'] }, mouillage: { t: 'Le mouillage', who: 'b', g: 3, ch: 'pyth', les: ['py6'] }, abri: { t: 'L’abri d’équerre', who: 'b', g: 3, ch: 'pyth', les: ['py7', 'py8'] } },
  of(id, lids) { return Object.keys(this.INFO).filter(k => this.INFO[k].ch === id && this.INFO[k].les.some(l => lids.includes(l))); },

  // 1. Rectangles [longueur, largeur, diagonale], en mètres
  LAGOONS: [[1200, 500, 1300], [800, 600, 1000], [1500, 800, 1700], [2400, 700, 2500], [1200, 900, 1500], [600, 250, 650], [2000, 1500, 2500], [1600, 1200, 2000]],
  raccourci() {
    const [a, b, c] = this._p(this.LAGOONS), m = v => this.u(v, 'm'), gain = a + b - c;
    return { text: `Poerava surveille un lagon rectangulaire de ${m(a)} sur ${m(b)}. Pour aller d’un coin au coin opposé, sa barque peut suivre les bouées du bord, ou couper tout droit.`, scene: { k: 'lagon', a, b, c },
      asks: [{ t: 'Combien de mètres gagne-t-elle en coupant tout droit ?', v: gain, u: 'm' }, { t: 'Dans n’importe quel lagon rectangulaire, couper tout droit est-il plus court ?', c: ['Oui, toujours', 'Non, ça dépend'], a: 0 }],
      hint: 'Quels sont les deux trajets ? Lequel sais-tu déjà calculer ?', steps: [['Par les bouées, quelle distance parcourt-elle ?', 'Par les bouées', a + b, 'm'], ['Les bords du lagon forment un angle droit. Quelle distance parcourt-elle tout droit ?', 'Tout droit', c, 'm']],
      sol: [`Par les bouées : ${this._n(a)} + ${this._n(b)} = ${m(a + b)}.`, `Tout droit : ${this._hyp(a, b, c)}`, `Elle gagne ${this._n(a + b)} − ${this._n(c)} = ${m(gain)}.`], idea: 'Dans un triangle, un côté est toujours plus court que les deux autres mis bout à bout.', w: c };
  },

  // 2. [plage, nage, tout droit] en mètres. Elle court à 2 m/s et nage à 1 m/s : les deux décisions existent
  BEACHES: [[120, 50, 130], [150, 80, 170], [240, 100, 260], [60, 25, 65], [240, 70, 250], [60, 80, 100], [80, 150, 170], [90, 120, 150], [30, 40, 50], [50, 120, 130]],
  sauvetage() {
    const [a, b, c] = this._p(this.BEACHES), m = v => this.u(v, 'm'), s = v => this.u(v, 's'), run = a / 2 + b, far = run < c, gain = Math.abs(run - c);
    return { text: `Une tortue est prise dans un filet. Poerava peut nager tout droit, ou courir ${m(a)} sur la plage, puis nager ${m(b)} perpendiculairement à la plage. Elle court à 2\u00a0m/s et nage à 1\u00a0m/s.`, scene: { k: 'plage', a, b, c },
      asks: [{ t: 'Quel chemin est le plus rapide ?', c: ['Nager tout droit', 'Courir, puis nager'], a: far ? 1 : 0 }, { t: 'Combien de secondes gagne-t-elle avec ce chemin ?', v: gain, u: 's' }],
      hint: 'Compare des durées, pas des distances. De quoi as-tu besoin pour chaque chemin ?', steps: [['Courir, puis nager : combien de secondes ?', 'Courir, puis nager', run, 's'], ['Quelle distance y a-t-il tout droit ?', 'Tout droit', c, 'm'], ['Nager tout droit : combien de secondes ?', 'Nager tout droit', c, 's']],
      sol: [`Par la plage : ${this._n(a)} ÷ 2 + ${this._n(b)} = ${s(run)}.`, `Tout droit : ${this._hyp(a, b, c)}<br>Il y a ${m(c)}, donc ${s(c)}.`, `Elle gagne ${this._n(Math.max(run, c))} − ${this._n(Math.min(run, c))} = ${s(gain)}.`], idea: far ? 'Le chemin le plus court n’est pas toujours le plus rapide.' : 'Le plus court est ici le plus rapide, mais ce n’est pas toujours vrai.', w: a + b - c };
  },

  // 3. [est, nord, distance] en km ; la portée du récepteur est proche de la distance
  TAGS: [[9, 12, 15], [6, 8, 10], [5, 12, 13], [8, 15, 17], [16, 12, 20], [15, 20, 25], [10, 24, 26], [12, 5, 13]],
  balise() {
    const [a, b, c] = this._p(this.TAGS), km = v => this.u(v, 'km'), R = c + this._p([-2, -1, 1, 2]), ok = c < R, W = this._p([0, 1]);
    return { text: `Une tortue porte une balise. Le récepteur de Poerava capte jusqu’à ${km(R)}. La tortue est à ${km(a)} à ${W ? 'l’ouest' : 'l’est'} et ${km(b)} au nord du récepteur.`, scene: { k: 'mer', a, b, c, w: W, from: '📡', to: '🐢' },
      asks: [{ t: 'Poerava peut-elle encore suivre la tortue ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'À quelle distance du récepteur la tortue est-elle ?', v: c, u: 'km' }],
      hint: `Que dois-tu comparer à la portée de ${km(R)} ?`, steps: [[`Le nord et ${W ? 'l’ouest' : 'l’est'} forment un angle droit. Combien font ${a}² + ${b}² ?`, 'Somme des carrés', c * c, ''], ['Quelle est la distance en ligne droite ?', 'Distance', c, 'km']],
      sol: [this._hyp(a, b, c), `La tortue est à ${km(c)}. Le récepteur capte jusqu’à ${km(R)}.`, ok ? 'Poerava peut encore la suivre.' : 'La tortue est trop loin : il faut rapprocher le récepteur.'], idea: 'La portée compte en ligne droite, dans toutes les directions : c’est un disque.', w: a + b };
  },

  // 4. [nord, est, retour] en km ; [vitesse, heures de jour] tirées près de la limite
  TRIPS: [[12, 5, 13], [8, 6, 10], [12, 9, 15], [15, 8, 17], [16, 12, 20], [5, 12, 13], [6, 8, 10]],
  nuit() {
    let T, v, t; do { T = this._p(this.TRIPS); v = this._p([4, 5, 6]); t = this._p([2, 3, 4]); } while (v * t === T[2] || Math.abs(v * t - T[2]) > 4);
    const [a, b, c] = T, km = x => this.u(x, 'km'), max = v * t, ok = max > c, W = this._p([0, 1]);
    return { text: `Teva a navigué ${km(a)} vers le nord, puis ${km(b)} vers ${W ? 'l’ouest' : 'l’est'}. Il rentre tout droit à son point de départ, à ${v}\u00a0km/h. Il reste ${t}\u00a0h de jour.`, scene: { k: 'mer', a: b, b: a, c, w: W, up: 1, from: '🏝️', to: '🛶' },
      asks: [{ t: 'Arrive-t-il avant la nuit ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Quelle distance doit-il parcourir pour rentrer ?', v: c, u: 'km' }],
      hint: 'Quelle distance doit-il faire ? Quelle distance peut-il faire avant la nuit ?', steps: [[`Le nord et ${W ? 'l’ouest' : 'l’est'} forment un angle droit. Quelle distance y a-t-il jusqu’au départ ?`, 'Retour', c, 'km'], [`À ${v}\u00a0km/h, quelle distance parcourt-il en ${t}\u00a0h ?`, 'Avant la nuit', max, 'km']],
      sol: [`Retour : ${this._hyp(a, b, c)}<br>Il doit faire ${km(c)}.`, `En ${t}\u00a0h, il parcourt ${v} × ${t} = ${km(max)}.`, ok ? 'Il arrive avant la nuit.' : 'Il n’arrive pas avant la nuit : il devait repartir plus tôt.'], idea: 'Avant de partir loin, on calcule le retour.', w: a + b };
  },

  // 5. [profondeur, écart, corde] en mètres ; le récif est proche de la limite
  ANCHORS: [[7, 24, 25], [5, 12, 13], [3.5, 12, 12.5], [9, 12, 15], [6, 8, 10], [8, 15, 17], [4.5, 20, 20.5], [5.5, 30, 30.5], [10, 24, 26]],
  mouillage() {
    const [p, x, c] = this._p(this.ANCHORS), m = v => this.u(v, 'm'), r = x + this._p([-3, -2, -1, 1, 2, 3]), hit = r < x;
    return { text: `Teva jette l’ancre sur un fond plat, à ${m(p)} sous l’eau, avec ${m(c)} de corde. Le vent peut pousser la pirogue de tous les côtés. Un récif est à ${m(r)} de l’endroit où il a jeté l’ancre.`, scene: { k: 'ancre', p, x, c, r },
      asks: [{ t: 'La pirogue risque-t-elle de toucher le récif ?', c: ['Oui', 'Non'], a: hit ? 0 : 1 }, { t: 'De combien peut-elle s’éloigner de cet endroit, au maximum ?', v: x, u: 'm' }],
      hint: 'Imagine le pire cas : le vent souffle fort. Comment est la corde ?', steps: [[`La corde tendue est le plus long côté. Combien font ${this._n(c)}² − ${this._n(p)}² ?`, 'Différence des carrés', Math.round(x * x * 100) / 100, ''], ['De combien peut-elle s’éloigner ?', 'Distance maximale', x, 'm']],
      sol: [`Pire cas : la corde est tendue.<br>${this._n(c)}² − ${this._n(p)}² = ${this._n(c * c)} − ${this._n(p * p)} = ${this._n(x * x)}<br>√${this._n(x * x)} = ${this._n(x)}`, `La pirogue peut s’éloigner de ${m(x)}. Le récif est à ${m(r)}.`, hit ? 'Elle peut le toucher : Teva doit s’ancrer plus loin.' : 'Elle ne peut pas le toucher.'], idea: 'Pour la sécurité, on calcule toujours le pire cas.', w: Math.round((c - p) * 10) / 10 };
  },

  // 6. [longueur, largeur, diagonale juste] en mètres ; la mesure est juste deux fois sur cinq
  SHELTERS: [[4, 3, 5], [8, 6, 10], [12, 5, 13], [2.4, 1.8, 3], [4.8, 3.6, 6], [3.6, 1.5, 3.9], [6, 2.5, 6.5]],
  abri() {
    const [a, b, c] = this._p(this.SHELTERS), m = v => this.u(v, 'm'), gap = this._p([0, 0, 0.1, 0.2, -0.1]), d = Math.round((c + gap) * 10) / 10, ok = !gap, q = x => this._n(x * x), S = Math.round((a * a + b * b) * 100) / 100;
    return { text: `Teva plante quatre poteaux pour un abri de ${m(a)} sur ${m(b)}. Les côtés opposés ont la même longueur. Il n’a pas d’équerre, mais il mesure une diagonale : ${m(d)}.`, scene: { k: 'abri', a, b, d },
      asks: [{ t: 'Les coins de l’abri sont-ils droits ?', c: ['Oui', 'Non'], a: ok ? 0 : 1 }, { t: 'Combien la diagonale doit-elle mesurer pour des coins droits ?', v: c, u: 'm' }],
      hint: 'La diagonale coupe l’abri en deux triangles. Que sais-tu de leurs trois côtés ?', steps: [[`Combien font ${this._n(a)}² + ${this._n(b)}² ?`, 'Les deux côtés', S, ''], [`Et ${this._n(d)}² ?`, 'La diagonale', Math.round(d * d * 100) / 100, '']],
      sol: [`${this._n(a)}² + ${this._n(b)}² = ${q(a)} + ${q(b)} = ${this._n(S)}<br>${this._n(d)}² = ${q(d)}`, ok ? 'Les résultats sont égaux : d’après la réciproque, les coins sont droits.' : `Les résultats sont différents : les coins ne sont pas droits. Il faut √${this._n(S)} = ${m(c)}.`, ok ? '' : gap > 0 ? 'La diagonale est trop longue : il rapproche ces deux poteaux.' : 'La diagonale est trop courte : il écarte ces deux poteaux.'].filter(Boolean), idea: 'Les maçons vérifient ainsi leurs angles droits, avec un simple mètre.', w: Math.round((a + b) * 10) / 10 };
  },

  // Question complète. Les 4 choix servent au bilan et aux listes d'erreurs ; l'écran utilise `story`
  question(k) {
    const s = { k, title: this.INFO[k].t, ...this[k]() }, D = s.asks.find(x => x.c), N = s.asks.find(x => !x.c), say = (i, v) => `${D.c[i]} ; ${this.u(v, N.u)}`, w = s.w === N.v ? N.v + 1 : s.w;
    for (const x of ['text', 'hint', 'idea']) s[x] = PythKit.tie(s[x]); s.sol = s.sol.map(x => x.replace(/ (?=[+−×÷:!?»])|(?<=[+−×÷=«]) /g, '\u00a0'));   // un calcul long se coupe avant « = »
    for (const x of s.asks) x.t = PythKit.tie(x.t); for (const x of s.steps) x[0] = PythKit.tie(x[0]);
    const no = (D.a + 1) % D.c.length, good = say(D.a, N.v), choices = LitKit._mix([good, say(no, N.v), say(D.a, w), say(no, w)]), prompt = `${s.text} ${s.asks.map(x => x.t).join(' ')}`; delete s.w;
    return { key: `Q:S:${prompt}`, cat: CHAPTERS[this.INFO[k].ch].skill, prompt, choices, answerIndex: choices.indexOf(good), explain: s.sol.join('<br>'), isReview: false, calc: 'std', story: s, ref: { story: k } };
  },
  // Réponses de l'élève [numéro du choix ou nombre] → tout est juste ?
  right(s, given) { return s.asks.every((x, i) => (x.c ? given[i] === x.a : Number.isFinite(given[i]) && Math.abs(given[i] - x.v) < 1e-9)); },
  said(s, given) { const i = s.asks.findIndex(x => x.c), n = 1 - i; return `${s.asks[i].c[given[i]]} ; ${this.u(given[n], s.asks[n].u)}`; },

  // Description du dessin (lecteur d'écran) ; les dessins sont dans js/8-ui-stories.js et 8-ui-stories2.js
  ALT: {
    enclos: c => `Trois enclos rectangulaires : ${c.R.map(r => `${r[0]} m sur ${r[1]} m`).join(', ')}.${c.tri ? ' Chaque enclos est quadrillé en carrés de 1 m de côté.' : ''}`,
    plages: c => `Deux plages : ${c.l[0]} m avec ${c.d[0]} déchets, ${c.l[1]} m avec ${c.d[1]} déchets.${c.tri ? ' Un repère montre 100 m sur chaque plage.' : ''}`,
    seau: c => `Quadrillage. Le camp est à ${c.a} carreaux du bord de l’eau, la tortue à ${c.b} carreaux du bord, ${c.d} carreaux plus loin. Sur le bord, depuis H : P à ${c.P[0]} carreaux, Q à ${c.P[1]}, R à ${c.P[2]}.${c.tri ? ` Le symétrique du camp est dans l’eau, à ${c.a} carreaux du bord.` : ''}${c.end ? ` La ligne droite entre ce symétrique et la tortue coupe le bord à ${c.x} carreaux de H.` : ''}`,
    traversees: c => `Une pirogue de ${c.p} places et ${c.n} personnes qui attendent.${c.tri ? ` Une place est prise par Teva. Les trajets alternent : aller, retour, aller, et ainsi de suite, ${c.d} minutes chacun.` : ''}`,
    eau: c => `Une cuve de ${c.S} litres et un équipage de ${c.n} personnes.${c.tri ? ` ${c.j} cases pour les jours de voyage, puis ${c.r} pour la réserve.` : ''}`,
    passe: c => `Carte avec la pirogue et la passe, à ${c.c} centimètres. 1 centimètre représente ${c.e} kilomètres.${c.tri ? ` Le trajet est partagé en ${c.c} parts de ${c.e} kilomètres.` : ''}`,
    compter: c => `${c.O} tortues observées, dont ${c.f} marquées.${c.tri ? ` Dans tout le lagon, ${c.M} sont marquées et le total est à trouver.` : ''}`,
    bassin: (c, m) => `Bassin en forme de pavé, ${m(c.a)} m sur ${m(c.b)} m.${c.tri ? ` L’eau monte à ${m(c.h)} m. Le nombre de litres est à trouver.` : ''}`,
    recepteurs: c => `Deux récepteurs à ${c.D} km l’un de l’autre.${c.tri ? ` Autour du premier, un cercle de ${c.a} km de rayon ; autour du deuxième, un cercle de ${c.b} km de rayon.` : ''}`,
    courant: c => `Deux îles à ${c.d} km l’une de l’autre, avec un courant vers la deuxième.${c.tri ? ` À l’aller, ${c.v} plus ${c.c} km/h ; au retour, ${c.v} moins ${c.c} km/h.` : ''}`,
    mat: c => `Deux équipages : l’un passe tous les ${c.a} jours, l’autre tous les ${c.b} jours.${c.tri ? ' Leurs premiers passages sont marqués sur deux lignes de jours.' : ''}`,
    rocher: (c, m) => `La mer vue de côté, avec un rocher sous la surface.${c.tri ? ` Règle verticale : le zéro, la mer à ${m(c.M)} m, le rocher à ${m(c.R)} m. La hauteur entre les deux est à trouver.` : ''}`
  },
  alt(c) {
    const m = v => this._n(v), t = c.tri;
    if (c.k === 'lagon') return `Lagon rectangulaire de ${m(c.a)} m sur ${m(c.b)} m, bordé de bouées, vu du ciel.${t ? ' Le trajet tout droit est la diagonale, longueur à trouver. Il y a un angle droit dans le coin.' : ''}`;
    if (c.k === 'plage') return `Plage et mer vues du ciel. Poerava est sur la plage, la tortue au large.${t ? ` ${m(c.a)} m sur la plage et ${m(c.b)} m de nage forment un angle droit. Le trajet tout droit est à trouver.` : ''}`;
    if (c.k === 'mer') return `Carte de la mer, le nord est en haut.${t ? ` ${m(c.b)} km vers le nord et ${m(c.a)} km vers ${c.w ? 'l’ouest' : 'l’est'} forment un angle droit. La distance en ligne droite est à trouver.` : ''}`;
    if (c.k === 'ancre') return `Coupe de la mer : l’ancre au fond, la pirogue à la surface, un récif plus loin.${t ? ` Corde tendue de ${m(c.c)} m, profondeur ${m(c.p)} m, angle droit à la surface. L’écart est à trouver.` : ''}`;
    if (this.ALT[c.k]) return this.ALT[c.k](c, m);
    return `Quatre poteaux vus du ciel, ${m(c.a)} m sur ${m(c.b)} m.${t ? ` La diagonale mesurée, ${m(c.d)} m, coupe l’abri en deux triangles.` : ''}`;
  }
};
