/* ===== 2 · DATA COURS « PROBABILITÉS » : 6e (pb1 à pb3). Notes : docs/contenu/probabilites_lot1.md ===== */
// Même gabarit que les autres chapitres (voir 2-course-fonc.js et 2-course-stat.js)
const ProbaLesson = (id, level, title, goal, d) => { const L = FoncLesson(id, level, title, goal, d); for (const p of L.pages) if (p.t === 'try') for (const k of ['spec', 'serie']) if (p[k]) p[k] = { proba: p[k].fonc }; if (d.col) L.pages.forEach(p => { if (p.t === 'try') p.grid = false; }); return L; };
const probaTidy = list => { statTidy(list); const T = s => ProbaKit.tie(s), on = (o, ks) => ks.forEach(k => { if (typeof o[k] === 'string') o[k] = T(o[k]); else if (Array.isArray(o[k]) && typeof o[k][0] === 'string') o[k] = o[k].map(T); });
  for (const l of list) for (const p of l.pages) { on(p, ['html', 'intro', 'steps', 'lines']); (p.qs || []).forEach(q => { on(q, ['p', 'e']); q.c = q.c.map(t => FoncKit.tight(T(t))); }); (p.parts || []).forEach(x => on(x, ['html', 'text', 'ex'])); } };
{ const K = ProbaKit, G = (h, r) => StatKit.grid(h, r), SC = (pts, o) => K.scale({ pts, ...o });
CHAPTERS.proba.programme = 'Niveau 6e : placer une probabilité entre 0 et 1, calculer une probabilité simple, comparer une expérience répétée à une probabilité. Source : programme de cycle 3, 2025.';
CHAPTERS.proba.courseIntro = 'Des <strong>leçons courtes</strong>, à faire dans l’ordre : un exemple, puis à toi.';
CHAPTERS.proba.course = [
ProbaLesson('pb1', '6e', 'Placer une probabilité entre 0 et 1', 'impossible, possible, certain', {
  aim: 'Tu sauras dire si un évènement est impossible, possible ou certain, puis placer sa probabilité entre 0 et 1.',
  recall: [['Quel nombre est au milieu de 0 et 1 ?', ['0,5', '0,1', '1,5', '2'], 'La moitié de 1 est 0,5.'], ['Quel nombre est compris entre 0 et 1 ?', ['⟦3|4⟧', '⟦4|3⟧', '1,2', '7'], 'Le numérateur 3 est plus petit que le dénominateur 4 : la fraction est plus petite que 1.']],
  see: [['Le hasard', 'Un dé équilibré a 6 faces, numérotées de 1 à 6.<br>Avant de le lancer, je ne peux pas prévoir le résultat : c’est le <strong>hasard</strong>.<br>Mais certains résultats ont plus de chances que d’autres.<br>La <strong>probabilité</strong> est un nombre qui mesure cette chance.'],
    ['Impossible ou certain', 'Une probabilité est toujours comprise entre 0 et 1.<br>Un évènement <strong>impossible</strong> a pour probabilité 0.<br>A : obtenir 7 avec ce dé.<br>Un évènement <strong>certain</strong> a pour probabilité 1.<br>B : obtenir un nombre plus petit que 10.', SC([[0, 'A'], [1, 'B']], { div: 6, words: true })]],
  walk: [['Une pièce équilibrée', 'Où placer la probabilité d’obtenir « pile » ?', ['La pièce a deux côtés : « pile » et « face ».', 'Elle est équilibrée : les deux côtés ont autant de chances.', 'J’ai une chance sur deux d’obtenir « pile ».', 'Plus un évènement a de chances, plus sa probabilité est proche de 1. Ici, elle est au milieu :<br>⟦1|2⟧ = 0,5'], SC([[0.5, 'P']], { div: 2, words: true })],
    ['Près de 1, mais pas 1', 'Un sac contient 9 billes rouges et 1 bille bleue. Où placer la probabilité de tirer une rouge ?', ['Il y a beaucoup plus de rouges : j’ai de grandes chances.', 'Mais je peux aussi tirer la bleue : ce n’est pas certain.', 'La probabilité est donc proche de 1, sans être égale à 1.'], SC([[0.9, 'R']], { words: true })]],
  kinds: ['a1', 'b1'], more: ['c1', 'd1', 'e1'], write: [true, true],
  trap: [['Dans une tombola, 1 billet sur 1 000 est gagnant. Léo achète un billet.<br>Il dit : « Je ne peux pas gagner, la probabilité est 0. »<br>C’est faux : un des billets gagne, ce sera peut-être le sien.<br>Gagner est très rare, mais possible.<br>La probabilité est proche de 0, sans être égale à 0.']],
  cloze: [['Un évènement qui n’a aucune chance d’arriver est {{a}}.', 'impossible', ['fréquent', 'certain', 'probable'], 'Ex. : obtenir 8 avec un dé numéroté de 1 à 6.'],
    ['La probabilité d’un évènement certain est égale à {{a}}.', '1', ['0', '10', '100'], 'Ex. : tirer une bille verte, si toutes les billes sont vertes.']],
  note: ['l’échelle des probabilités', ['<strong>Titre :</strong> Placer une probabilité entre 0 et 1.', 'Évènement impossible : la probabilité est [[0]].', 'Évènement certain : la probabilité est [[1]].', 'Pour une pièce équilibrée, « pile » a pour probabilité [[0,5]].', 'Très rare ne veut pas dire impossible.'], SC([[0, 'I'], [0.5, 'P'], [1, 'C']], { div: 2, words: true })],
  check: [['Une boîte contient 1 jeton noir et 19 jetons jaunes. Quel point représente la probabilité de tirer le noir ?', ['Point B', 'Point A', 'Point C', 'Point D'], 'C’est rare, mais possible : le point est près de 0, sans être sur 0.', 0, SC([[0, 'A'], [0.05, 'B'], [0.5, 'C'], [0.95, 'D']], { div: 20 })],
    ['On lance 10 fois un dé équilibré. Obtenir 10 fois le nombre 1, c’est :', ['très rare', 'impossible', 'certain', 'fréquent'], 'À chaque lancer, le 1 peut sortir : c’est donc possible, mais très rare.'],
    ['Quels nombres peuvent être une probabilité ?', ['0,08', '⟦2|3⟧', '1,4', '⟦7|5⟧'], 'Une probabilité est comprise entre 0 et 1 : 1,4 et ⟦7|5⟧ sont trop grands.', [0, 1]]]
}),
ProbaLesson('pb2', '6e', 'Calculer une probabilité', 'compter les cas', {
  aim: 'Tu sauras calculer une probabilité simple, puis l’écrire de trois façons : fraction, écriture décimale, pourcentage.',
  recall: [['Quel nombre est égal à ⟦7|10⟧ ?', ['0,7', '7,1', '0,07', '1,7'], 'Sept dixièmes s’écrivent 0,7.'], ['On partage une tarte en 8 parts égales. On en mange 3. Quelle fraction de la tarte a-t-on mangée ?', ['⟦3|8⟧', '⟦3|5⟧', '⟦8|3⟧', '⟦5|8⟧'], 'On prend 3 parts sur un total de 8.']],
  see: [['Compter les chances', 'Un sac contient 3 boules noires et 7 boules jaunes.<br>Je tire une boule au hasard : chaque boule a autant de chances d’être tirée.<br>En tout, il y a 3 + 7 = 10 boules.<br>J’ai donc 3 chances sur 10 de tirer une boule noire.', K.bag([['noires', 3, 'N', 'n'], ['jaunes', 7, 'J', 'j']])],
    ['Écrire la probabilité', 'J’ai 3 chances sur 10. La probabilité est :<br>⟦nombre de boules noires|nombre total de boules⟧ = ⟦3|10⟧<br>En écriture décimale :<br>3 ÷ 10 = 0,3<br>En pourcentage :<br>0,3 = ⟦30|100⟧ = 30 %']],
  walk: [['Une roue', 'La roue a 8 secteurs égaux. Quelle est la probabilité de gagner un livre (L) ?', ['Je compte tous les secteurs : 8.', 'Je compte les secteurs marqués L : 2.', 'La probabilité est ⟦2|8⟧ = ⟦1|4⟧.<br>C’est une chance sur quatre.', 'J’écris le pourcentage :<br>1 ÷ 4 = 0,25 = 25 %'], K.wheel('LPPPLPPP', 'L', 'L : livre. P : perdu.')],
    ['Un dé', 'On lance un dé équilibré à 6 faces. Quelle est la probabilité d’obtenir un nombre plus grand que 4 ?', ['Le dé peut donner 1 ; 2 ; 3 ; 4 ; 5 ; 6.', 'Les nombres plus grands que 4 sont 5 et 6. Le 4 ne convient pas.', 'J’ai 2 chances sur 6 :<br>⟦2|6⟧ = ⟦1|3⟧']]],
  kinds: ['a2', 'b2'], more: ['c2', 'd2', 'e2'], write: [false, true],
  proof: [['Pourquoi entre 0 et 1 ?', 'Dans un sac de 10 boules, je compte les boules noires.<br>S’il n’y en a aucune, la probabilité est ⟦0|10⟧ = 0.<br>Si elles sont toutes noires, elle est ⟦10|10⟧ = 1.<br>Sinon, le numérateur est plus petit que le dénominateur : la fraction est entre 0 et 1.<br><em>Démontré quand chaque boule a autant de chances d’être tirée.</em>']],
  trap: [['Une boîte contient 4 jetons verts et 5 jetons bleus. Inès cherche la probabilité de tirer un vert.<br>Elle répond ⟦4|5⟧ : elle compare les verts aux bleus.<br>C’est faux : il faut compter tous les jetons.<br>4 + 5 = 9<br>La probabilité est ⟦4|9⟧.', K.bag([['verts', 4, 'V', 'v'], ['bleus', 5, 'B', 'b']], 'jetons')]],
  cloze: [['Au dénominateur, j’écris le nombre {{a}} de boules.', 'total', ['restant', 'impair', 'décimal'], 'Ex. : avec 6 boules rouges et 5 boules noires, le dénominateur est 11.'],
    ['Une chance sur cinq, c’est une probabilité de {{a}}.', '20 %', ['5 %', '15 %', '50 %'], 'Ex. : 1 ÷ 5 = 0,2']],
  note: ['calculer une probabilité', ['<strong>Titre :</strong> Calculer une probabilité.', 'Un sac contient 6 cubes rouges et 9 cubes verts.', 'J’en tire un au hasard, parmi [[15]] cubes en tout.', 'La probabilité de tirer un cube rouge est [[⟦6|15⟧]].', '6 ÷ 15 = 0,4 = [[40 %]]', 'Je divise par le nombre total de cubes.']],
  check: [['Une trousse contient 5 stylos bleus et 11 stylos noirs. On en prend un au hasard. Quelle est la probabilité de prendre un bleu ?', ['⟦5|16⟧', '⟦5|11⟧', '⟦11|16⟧', '⟦1|5⟧'], '5 + 11 = 16 : il y a 5 stylos bleus sur 16.'],
    ['Une roue a 20 secteurs égaux, dont 7 gagnants. Quelles écritures donnent la probabilité de gagner ?', ['⟦7|20⟧', '35 %', '7 %', '0,7'], '7 ÷ 20 = 0,35 = 35 %. Il y a 7 secteurs gagnants, ce n’est pas 7 %.', [0, 1]]]
}),
ProbaLesson('pb3', '6e', 'Répéter une expérience', 'comparer à la probabilité', {
  aim: 'Tu sauras comparer les résultats d’une expérience répétée avec une probabilité calculée.',
  recall: [['On lance un dé équilibré à 6 faces. Quelle est la probabilité d’obtenir 6 ?', ['⟦1|6⟧', '⟦6|10⟧', '⟦1|2⟧', '⟦5|6⟧'], 'Une seule face sur 6 porte le nombre 6.'], ['Sur 50 élèves, 20 viennent à pied. Quelle est la proportion ?', ['0,4', '0,2', '2,5', '20'], '20 ÷ 50 = 0,4']],
  see: [['Soixante lancers', `Mila lance 60 fois un dé équilibré.${G(['Face', 1, 2, 3, 4, 5, 6], [['Nombre', 8, 12, 9, 11, 7, 13]])}Le 6 est sorti 13 fois sur 60.<br>La proportion de 6 est ⟦13|60⟧.`],
    ['Comparer', 'La probabilité d’obtenir 6 est :<br>⟦1|6⟧ = ⟦10|60⟧<br>Sur 60 lancers, on s’attend donc à environ 10 fois le nombre 6.<br>Mila en a obtenu 13 : c’est proche, sans être égal.<br>C’est normal : à cause du hasard, on obtient rarement le nombre exact.']],
  walk: [['De plus en plus de lancers', `Un ordinateur imite les lancers d’une pièce équilibrée.${G(['Lancers', 10, 100, '1 000'], [['« Pile »', 7, 56, 508]])}`, ['Après 10 lancers, la proportion de « pile » est :<br>7 ÷ 10 = 0,7', 'Après 100 lancers :<br>56 ÷ 100 = 0,56', 'Après 1 000 lancers :<br>508 ÷ 1 000 = 0,508', 'La probabilité est 0,5. Quand on répète beaucoup, la proportion a tendance à s’en rapprocher.<br><em>Règle admise, observée sur un exemple.</em>']]],
  kinds: ['a3', 'b3'], more: ['c3', 'd3', 'e3'], write: [true, false],
  trap: [['Noé a lancé 12 fois un dé équilibré, sans obtenir 6.<br>Il dit : « Le 6 va forcément sortir maintenant ! »<br>C’est faux : le dé ne se souvient pas des lancers précédents.<br>Au 13<sup>e</sup> lancer, la probabilité d’obtenir 6 est encore ⟦1|6⟧.']],
  cloze: [['Quand on répète beaucoup une expérience, la proportion obtenue est souvent proche de la {{a}}.', 'probabilité', ['certitude', 'différence', 'somme'], 'Ex. : 1 650 fois le 6 sur 10 000 lancers. 0,165 est proche de ⟦1|6⟧.'],
    ['Une pièce ne garde aucun {{a}} des lancers précédents.', 'souvenir', ['nombre', 'côté', 'gain'], 'Ex. : après cinq « pile » de suite, « pile » a encore une chance sur deux.']],
  note: ['répéter une expérience', ['<strong>Titre :</strong> Répéter une expérience.', 'Une roue a 4 secteurs égaux, dont un gagnant.', 'En 200 tours, on s’attend à environ [[50]] gains.', 'On en obtient 46. La proportion est :<br>46 ÷ 200 = [[0,23]]', 'Elle est [[proche]] de la probabilité, 0,25.', 'La roue ne se souvient pas des tours précédents.']],
  wide: true,
  check: [['On lance 90 fois un dé équilibré à 6 faces. Environ combien de fois peut-on s’attendre à obtenir 2 ?', ['15 fois', '2 fois', '45 fois', '90 fois'], 'La probabilité est ⟦1|6⟧ : 90 ÷ 6 = 15.'],
    ['Une pièce équilibrée est tombée 4 fois de suite sur « face ». Que peut-on dire du lancer suivant ?', ['« Pile » et « face » ont autant de chances.', '« Pile » a plus de chances que « face ».', '« Face » a plus de chances que « pile ».', '« Pile » est certain.'], 'La pièce ne se souvient pas : chaque côté a encore une chance sur deux.']]
})
];
}
probaTidy(CHAPTERS.proba.course);
