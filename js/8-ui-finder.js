/* ===== 8 · UI CHERCHER UNE LEÇON (bouton en haut de Chapitres) : résultats pendant la frappe ; la leçon quittée ramène aux résultats ===== */
UI.screens.lessonSearch = function (o = {}) {
  const h = UI.h, box = h('div', { class: 'finds' }), say = h('div', { 'aria-live': 'polite' });
  let all = !!o.all;
  const input = h('input', { type: 'search', class: 'num lexin', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'search', maxlength: String(CONFIG.LEXICON.MAX_CHARS), placeholder: 'Ex. : hypoténuse', 'aria-label': 'Mot à chercher dans les leçons' });
  input.value = o.q || '';
  const open = (id, lid) => { const back = { q: input.value, all }; UI.lessonFrom = { key: `${id}:${lid}`, back: () => UI.go('lessonSearch', back) }; UI.go('courseLesson', id, lid, Chapters.pos(id, lid).at); };
  const row = ({ id, L }) => { const done = !!Chapters.rec(id).course[L.id];
    return h('button', { class: 'card skrow find', onclick: () => open(id, L.id) }, h('span', { class: 'sk-mid' }, h('strong', { text: L.title }), h('small', {}, CHAPTERS[id].title, L.level ? ' · ' : '', L.level ? h('b', { text: L.level }) : '')), done ? h('span', { class: 'lnum done', 'aria-hidden': 'true', text: '✓' }) : null, done ? h('span', { class: 'sr', text: 'terminée' }) : null); };
  const chips = words => h('div', { class: 'lexchips', role: 'group', 'aria-label': 'Mots proposés' }, words.map(w => h('button', { class: 'rv-tag', text: w, onclick: () => { input.value = w; all = false; paint(); } })));
  const tiki = (mood, text) => h('div', { class: 'tiki-say' }, UI.tiki(mood), h('div', { class: 'bubble' }, h('p', { text })));
  const paint = () => {
    const { by, hits, words } = LessonFinder.find(input.value, state.settings.grade), M = CONFIG.FINDER.MAX, shown = all ? hits : hits.slice(0, M), n = hits.length;
    const line = t => h('p', { class: 'muted small', text: t });
    say.replaceChildren(...(by === 'empty' ? [tiki('happy', 'Tape un mot. Je cherche dans toutes les leçons, de la 6e à la 3e.')] : by === 'all' ? [line(n > 1 ? `${n} leçons trouvées` : '1 leçon trouvée')] : by === 'text' ? [line(n > 1 ? 'Ces leçons en parlent :' : 'Cette leçon en parle :')]
      : words.length ? [line('Tu voulais peut-être dire :'), chips(words)] : by === 'part' ? [] : [tiki('think', 'Je ne trouve pas de leçon. Essaie avec un seul mot, ou regarde les chapitres.')]));
    box.replaceChildren(...[by === 'part' ? line(n > 1 ? 'Je n’ai pas trouvé tous tes mots. Voici les leçons les plus proches :' : 'Je n’ai pas trouvé tous tes mots. Voici la leçon la plus proche :') : null, ...shown.map(row),
      n > shown.length ? h('button', { class: 'btn alt', text: `Voir plus (${n - shown.length})`, onclick: () => { all = true; paint(); } }) : null,
      by === 'empty' || (by === 'none' && !words.length) ? h('button', { class: 'btn alt', text: '📚 Voir les chapitres', onclick: () => UI.go('chapters') }) : null].filter(Boolean));
  };
  input.oninput = () => { all = false; paint(); };
  input.onkeydown = e => { if (e.key === 'Enter' && input.blur) input.blur(); };   // « Entrée » range le clavier : les résultats sont déjà là
  paint();
  UI.show(h('div', { class: 'lp lex finder' },
    h('header', { class: 'top' }, h('h1', { text: 'Chercher une leçon' }), h('button', { class: 'icon-btn', 'aria-label': 'Retour aux chapitres', text: '✕', onclick: () => UI.go('chapters') })),
    h('div', { class: 'answer-row' }, input), say, box));
  if (!o.q && input.focus) input.focus();   // on vient d'appuyer sur « Chercher » : le clavier s'ouvre
};
