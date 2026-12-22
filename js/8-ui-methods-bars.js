/* ===== 8 · UI MÉTHODES (rendu des schémas) : barres, diagrammes, tableaux, « couper la barre ».
   Fonctions de rendu HTML (texte généré par l'app, jamais saisi par l'élève) + alternative textuelle pour lecteur d'écran. ===== */
Object.assign(UI, {
  // --- Une barre (méthode de Singapour) : n parts ; `tap` = les parts se touchent ---
  // Alternative textuelle d'un schéma (lecteur d'écran) : « ? » devient « case à trouver »
  methodBarAlt(bar) {
    const L = (bar.labels || []).map(l => (l === '?' ? 'inconnu' : (l === '' || l == null ? 'vide' : l)));
    const t = bar.table;
    if (t) { const c = t.c; if (t.vertical) return `Tableau de proportionnalité. ${t.labels[0]} : ${L.slice(0, c).join(', ')}. ${t.labels[1]} : ${L.slice(c).join(', ')}. Opération de la ligne du haut vers la ligne du bas : ${(t.vops || []).filter(Boolean).join(', ')}.`; return `Tableau de proportionnalité. ${t.labels[0]} : ${L.slice(0, c).join(', ')}. ${t.labels[1]} : ${L.slice(c).join(', ')}.${t.ops && t.ops.length ? ` Opérations : ${t.ops.join(', ')}.` : ''}`; }
    if (bar.line) return `Demi-droite graduée de 0 à ${bar.line.max}, chaque unité partagée en ${bar.line.den} parts égales. Point placé à ${bar.line.mark}/${bar.line.den}.`;
    if (bar.chart) return `Diagramme en barres, ${bar.n} barres : ${L.join(', ')}.${bar.chart.line ? ` Repère : ${bar.chart.line.label}.` : ''}`;
    return `Schéma en barre de ${bar.n} parties${bar.top ? ` (${String(bar.top).replace(/<[^>]*>/g, '')})` : ''} : ${L.join(', ')}. ${bar.lit.length} partie${bar.lit.length > 1 ? 's' : ''} colorée${bar.lit.length > 1 ? 's' : ''}.${bar.lit2 && bar.lit2.length ? ` ${bar.lit2.length} autre${bar.lit2.length > 1 ? 's' : ''} d’une seconde couleur.` : ''}`;
  },

  methodBarHtml(bar, opts = {}) {
    const html = this._methodBarInner(bar, opts), alt = this.methodBarAlt(bar).replace(/"/g, '&quot;');
    return UI.fracs(`<div role="group" aria-label="${alt}">${html}</div>`);
  },

  _methodBarInner(bar, opts = {}) {
    const sel = opts.selected || [];
    if (bar.table) return this.methodTableHtml(bar, opts);
    if (bar.chart) return this.methodChartHtml(bar, opts);
    if (bar.line) return this.methodLineHtml(bar);
    const cells = Array.from({ length: bar.n }, (_, i) => {
      const seg = bar.segs ? bar.segs[i] : null;
      const cls = `mcell${bar.segs ? ' seg' : ''}${bar.lit.includes(i) ? ' lit' : ''}${bar.lit2 && bar.lit2.includes(i) ? ' lit2' : ''}${sel.includes(i) ? ' sel' : ''}${bar.anim && bar.anim.in.includes(i) ? ' new anim-in' : ''}${bar.anim && bar.anim.out.includes(i) ? ' gone anim-out' : ''}`;
      let lab = bar.labels[i] == null ? '' : bar.labels[i];
      if (bar.anim && bar.anim.out.includes(i)) lab = `<span class="la">${lab}</span><span class="lb">−${lab}</span>`;   // le nombre devient « −20 » quand la part part
      const style = `--d:${i * 35}ms${seg ? `;flex-grow:${seg.w}` : ''}`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}" style="${style}">${lab}</button>` : `<div class="${cls}" style="${style}">${lab}</div>`;
    }).join('');
    const rect = bar.n === 10 && !bar.cols && !bar.segs && opts.tap;   // 10 parts : un rectangle de 2 lignes × 5 colonnes (plus lisible qu'une barre étroite)
    const brace = bar.anim && bar.anim.brace ? `<div class="mbar-brace">${bar.anim.brace.map(x => `<span class="${x.k || ''}" style="flex:${x.w}">${x.t}</span>`).join('')}</div>` : '';   // accolade sous la barre (animations)
    return `<div class="mbar${bar.cols ? ' grid' : ''}${rect ? ' rect' : ''}${bar.anim ? ' anim' : ''}" style="--n:${bar.n};--cols:${bar.cols || (rect ? 5 : bar.n)}">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mbar-cells">${cells}</div>${brace}</div>`;
  },

  // Demi-droite graduée : de 0 à `max`, chaque unité partagée en `den` parts ; point à mark/den
  methodLineHtml(bar) {
    const { den, max, mark } = bar.line, total = den * max, at = i => `left:${Math.round(i * 1000 / total) / 10}%`;
    const ticks = Array.from({ length: total + 1 }, (_, i) => `<i class="${i % den ? '' : 'u'}" style="${at(i)}"></i>`).join('');
    const units = Array.from({ length: max + 1 }, (_, k) => `<b style="${at(k * den)}">${k}</b>`).join('');
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mline" aria-hidden="true"><span class="ax"></span><span class="done" style="width:${Math.round(mark * 1000 / total) / 10}%"></span>${ticks}${units}<span class="pt" style="${at(mark)}">${mark}/${den}<br>▼</span></div></div>`;
  },

  // Diagramme en barres verticales (statistiques) : hauteurs proportionnelles, repère (moyenne), barres inconnues en pointillés
  methodChartHtml(bar, opts) {
    const ch = bar.chart, sel = opts.selected || [];
    const cols = Array.from({ length: bar.n }, (_, i) => {
      const cls = `mcol${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${ch.unk.includes(i) ? ' unk' : ''}`;
      const inner = `<span class="mcol-v">${bar.labels[i] == null ? '' : bar.labels[i]}</span><span class="mcol-fill" style="height:${Math.max(6, Math.round(ch.hs[i] / ch.max * 100))}%"></span>`;
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${inner}</button>` : `<div class="${cls}">${inner}</div>`;
    }).join('');
    const line = ch.line ? `<div class="mchart-line" style="bottom:${Math.round(ch.line.v / ch.max * 100)}%"><span>${ch.line.label}</span></div>` : '';
    return `<div class="mbar">${bar.top ? `<div class="mbar-top">${bar.top}</div>` : ''}<div class="mchart${ch.hide ? ' hide' : ''}">${line}${cols}</div></div>`;
  },

  // Tableau à 2 lignes (proportionnalité, tableau de gains) : labels = ligne du haut puis ligne du bas
  methodTableHtml(bar, opts) {
    const t = bar.table, c = t.c, sel = opts.selected || [];
    const cols = `48px ${Array.from({ length: c }, (_, i) => (i ? '22px ' : '') + '1fr').join(' ')}`;
    const cell = i => {
      const cls = `mcell${bar.lit.includes(i) ? ' lit' : ''}${sel.includes(i) ? ' sel' : ''}${bar.labels[i] === '?' ? ' unk' : ''}`;
      const lab = bar.labels[i] == null ? '' : bar.labels[i];
      return opts.tap ? `<button type="button" class="${cls}" data-i="${i}">${lab}</button>` : `<div class="${cls}">${lab}</div>`;
    };
    const row = (r, label) => `<b class="mt-lab">${label}</b>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-gap">${(t.gaps || [])[i - 1] || ''}</span>` : '') + cell(r * c + i)).join('')}`;
    const ops = t.ops && t.ops.length ? `<span></span>${Array.from({ length: c }, (_, i) => (i ? `<span class="mt-op">${t.ops[i - 1] || ''}</span>` : '') + '<span></span>').join('')}` : '';
    const heads = t.heads ? `<span></span>${t.heads.map((h, i) => (i ? '<span></span>' : '') + `<span class="mt-head">${h}</span>`).join('')}` : '';
    if (t.vertical) { // flèches ↓ entre les deux lignes : l'opération relie la ligne du haut à celle du bas, colonne par colonne
      const vc = `48px repeat(${c}, 1fr)`, vrow = r => `<b class="mt-lab">${t.labels[r]}</b>${Array.from({ length: c }, (_, i) => cell(r * c + i)).join('')}`;
      const vops = `<span></span>${Array.from({ length: c }, (_, i) => `<span class="mt-vop">${t.vops && t.vops[i] ? `↓ ${t.vops[i]}` : ''}</span>`).join('')}`;
      return `<div class="mbar mtable" style="grid-template-columns:${vc}">${vrow(0)}${vops}${vrow(1)}</div>`;
    }
    if (t.ops && t.ops.length) { // l'opération se lit ENTRE les deux lignes : elle s'applique aux deux (cellule de liaison sur 2 lignes)
      const off = t.heads ? 1 : 0, at = (r, col, span) => `grid-row:${r}${span ? ' / span 2' : ''};grid-column:${col}`;
      const cellAt = (r, i) => cell(r * c + i).replace(/^<(\w+)/, `<$1 style="${at(r + 1 + off, 2 + 2 * i)}"`);
      const parts = [t.heads ? `<span style="grid-row:1;grid-column:1"></span>${t.heads.map((h, i) => `<span class="mt-head" style="grid-row:1;grid-column:${2 + 2 * i}">${h}</span>`).join('')}` : ''];
      for (let r = 0; r < 2; r++) parts.push(`<b class="mt-lab" style="${at(r + 1 + off, 1)}">${t.labels[r]}</b>`, ...Array.from({ length: c }, (_, i) => cellAt(r, i)));
      for (let i = 1; i < c; i++) parts.push(`<span class="mt-link" style="${at(1 + off, 1 + 2 * i, true)}"><span class="mt-op">${t.ops[i - 1] || ''}</span><span class="mt-ar">→</span></span>`);
      return `<div class="mbar mtable" style="grid-template-columns:${cols}">${parts.join('')}</div>`;
    }
    return `<div class="mbar mtable" style="grid-template-columns:${cols}">${heads}${ops}${row(0, t.labels[0])}${row(1, t.labels[1])}</div>`;
  },

  // --- Manipulation « Couper la barre » : l'élève choisit en combien de parts, la barre se redécoupe ---
  cutHtml(act, firstBar) {
    return `<div id="cut-bar">${this.methodBarHtml(firstBar || MethodKit.cutBar(1))}</div>
      <div class="cut-chips" role="group" aria-label="Nombre de parts">${act.choices.map(k => `<button type="button" class="cut-chip" data-k="${k}">✂️ ${k} parts</button>`).join('')}</div>
      <div id="cut-msg" class="cut-msg" aria-live="polite">Choisis en combien de parts couper la barre.</div>`;
  },
  bindCut(root, act, onOk) {
    let solved = false;
    root.querySelectorAll('.cut-chip').forEach(chip => chip.addEventListener('click', () => {
      if (solved) return;
      const k = Number(chip.dataset.k), msg = root.querySelector('#cut-msg');
      root.querySelector('#cut-bar').innerHTML = this.methodBarHtml(MethodKit.cutBar(k));
      root.querySelectorAll('.cut-chip').forEach(c => c.classList.toggle('sel', c === chip));
      if (k === act.ok) { solved = true; chip.classList.add('ok'); msg.className = 'cut-msg ok'; msg.textContent = `✅ ${act.why}`; onOk(); }
      else { msg.className = 'cut-msg ko'; msg.textContent = `Avec ${k} parts, chaque part vaut ${MethodKit.fmtPct(100 / k)} %. ${act.hint || `On cherche des parts de ${act.u} %`} : essaie encore !`; }
    }));
  }
});
