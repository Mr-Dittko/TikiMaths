/* ===== 8 · UI LEXIQUE « Demande à Tiki » (accueil et leçons ; jamais pendant une évaluation) ===== */
// Bouton des leçons : au retour, l'élève retrouve sa page
UI.askBtn = back => UI.h('button', { class: 'icon-btn askbtn', 'aria-label': 'Demande à Tiki : chercher un mot', text: '🔎', onclick: () => UI.go('lexique', { back }) });
UI.screens.lexique = function (o = {}) {
  const h = UI.h, back = o.back || (() => UI.go('home')), go = x => UI.go('lexique', { back: o.back, ...x });
  const res = o.word ? { kind: 'card', card: Lexicon.card(o.word) } : o.q !== undefined ? Lexicon.find(o.q) : o.theme !== undefined ? { kind: 'theme' } : { kind: 'empty' };
  const chips = (cards, label) => h('div', { class: 'lexchips', role: 'group', 'aria-label': label }, cards.map(c => h('button', { class: 'rv-tag', text: c.w, onclick: () => go({ word: c.w }) })));
  const themes = () => h('div', { class: 'lexchips', role: 'group', 'aria-label': 'Mots par thème' }, LEXICON_THEMES.map((t, i) => h('button', { class: 'rv-tag', text: `${t.icon} ${t.t}`, onclick: () => go({ theme: i }) })));
  const say = (mood, ...kids) => h('div', { class: 'tiki-say' }, UI.tiki(mood), h('div', { class: 'bubble' }, ...kids));
  const input = h('input', { type: 'search', class: 'num lexin', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'search', maxlength: String(CONFIG.LEXICON.MAX_CHARS), placeholder: 'Ex. : quotient', 'aria-label': 'Mot ou question', value: o.q });
  const live = h('div', { 'aria-live': 'polite' }), submit = () => { if (!String(input.value).trim()) { input.focus(); return; } if (input.blur) input.blur(); go({ q: input.value }); };
  input.onkeydown = e => { if (e.key === 'Enter') submit(); };
  input.oninput = () => { const l = Lexicon.near(input.value); live.replaceChildren(...(l.length ? [chips(l, 'Mots proposés')] : [])); rest.hidden = !!l.length; };   // pendant la frappe : seulement les propositions
  const form = h('div', { class: 'answer-row' }, input, h('button', { class: 'btn lexgo', text: 'Chercher', onclick: submit }));
  let body = [];
  if (res.kind === 'card') body = UI.lexCard(res.card, chips, () => go({ word: res.card.w }));
  else if (res.kind === 'many') body = [say('think', h('p', { text: 'Je connais plusieurs mots de ta question. Lequel veux-tu ?' })), chips(res.cards, 'Mots trouvés')];
  else if (res.kind === 'soon') body = [say('point', h('p', { text: `La fiche « ${res.word} » arrive bientôt. En attendant, cherche ce mot dans tes leçons.` })), h('h2', { text: 'Les mots que je connais' }), themes()];
  else if (res.kind === 'none') body = [say('sad', h('p', { text: res.cards.length ? 'Je ne connais pas ce mot. Tu voulais peut-être dire :' : 'Je ne connais pas ce mot. Essaie avec un seul mot, ou choisis un thème.' })), res.cards.length ? chips(res.cards, 'Mots les plus proches') : null, h('h2', { text: 'Les mots que je connais' }), themes()];
  else if (res.kind === 'theme') { const t = LEXICON_THEMES[o.theme]; body = [h('h2', { text: `${t.icon} ${t.t}` }), chips(t.cards, t.t), h('button', { class: 'btn alt', text: '← Tous les thèmes', onclick: () => go({}) })]; }
  else body = [say('happy', h('p', { text: 'Tape un mot de maths. Je te montre sa fiche.' }), h('p', { class: 'muted small', text: `Je ne suis pas une intelligence artificielle : je connais ${LEXICON.length} mots, et je ne résous pas les exercices.` })), h('h2', { text: 'Ou choisis un thème' }), themes()];
  const rest = h('div', { class: 'lexrest' }, body);
  UI.show(h('div', { class: 'lp lex' },
    h('header', { class: 'top' }, h('h1', { text: 'Demande à Tiki' }), o.back ? h('button', { class: 'btn alt backbtn', text: '↩ Retour', onclick: back }) : h('button', { class: 'icon-btn', 'aria-label': 'Retour à l’accueil', text: '✕', onclick: back })),
    form, live, rest));
  if (res.kind !== 'card' && !UI.fits()) { const l = document.querySelector('.lex'); if (l) l.className = 'lp lex themes'; }   // beaucoup de thèmes : boutons resserrés
  if (res.kind !== 'card' || UI.fits()) return;   // fiche longue : texte serré, puis un ou deux mots voisins en moins
  const box = document.querySelector('.lex'); if (box) { box.className = 'lp lex dense'; UI.squeeze([box.querySelector('.lexsee'), ...[...box.querySelectorAll('.lexchips .rv-tag')].slice(1).reverse(), box.querySelector('.lexchips'), box.querySelector('.qfig')]); }
};
// Espaces insécables : calculs (coupés seulement après =), guillemets, deux-points, nombre et unité
UI.lexTie = t => t.replace(/« /g, '«\u00a0').replace(/ (?=[»:;?!])/g, '\u00a0').replace(/(\d) (?=€|%|kg|cm|km|h\b|m\b|min)/g, '$1\u00a0').replace(/ (?=[=+−×÷])/g, '\u00a0').replace(/([+−×÷]) (?=[\d(a-z])(?!ou |et )/g, '$1\u00a0').replace(/; (?=[−\d])/g, ';\u00a0');
UI.lexCard = function (c, chips, again) {
  const T = UI.lexTie, h = UI.h, f = Lexicon.lesson(c), see = Lexicon.see(c), more = c.plus && state.settings.grade >= c.plus[0];
  return [h('section', { class: 'blk discover lexcard' },
    h('h2', { class: 'blk-h', text: c.w === 'π' ? 'Le nombre π' : c.w[0].toUpperCase() + c.w.slice(1) }), h('p', { text: T(c.def) }), more ? h('p', { text: T(c.plus[1]) }) : null,
    c.ex.length ? h('p', { class: 'lexex' }, c.ex.map(t => h('span', { text: t }))) : null, c.fig ? UI.figure(c.fig) : null, h('p', { text: T(c.ph) }),
    c.att ? h('p', { class: 'lexatt' }, h('span', { 'aria-hidden': 'true', text: '⚠️ ' }), h('span', { text: T(c.att) })) : null),
    see.length ? h('p', { class: 'muted small lexsee', text: 'Voir aussi' }) : null, see.length ? chips(see.map(w => Lexicon.card(w)), 'Voir aussi') : null,
    f ? h('button', { class: 'btn', text: `📖 Voir la leçon (${f.L.level})`, onclick: () => { UI.lessonBack = again; UI.go('courseLesson', f.id, f.L.id, 0); } }) : null];
};
