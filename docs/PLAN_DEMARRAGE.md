# Plan : démarrage plus rapide

Écrit le 31/12/2026, point de départ : build 189. **En attente de l'accord du propriétaire, rien n'est codé.** À supprimer une fois le travail publié, avec une ligne dans `HISTORIQUE.md`.

## Ce que montrent les mesures
Le frein principal n'est pas le nombre de fichiers. À chaque ouverture, l'app met en forme **tous les textes de tous les cours** (espaces insécables : fonctions `…Tidy`) et place les textes de **toutes les figures d'angles et de symétries** (`AngKit.fig`), même si l'élève n'ouvre aucune leçon.

Accueil affiché, app déjà installée, Chromium, médiane de 7 ouvertures :

| | Aujourd'hui | Essai sur une copie |
|---|---|---|
| Téléphone lent simulé (processeur ralenti 6 fois) | 3,5 à 4,0 s | 1,9 s |
| Ordinateur, sans ralentissement | 0,55 s | 0,34 s |
| Ouvrir une leçon d'angles (téléphone lent simulé) | 0,15 s | 0,07 s |

Dans l'essai, le contenu complet de `CHAPTERS` est identique au caractère près (2,8 millions de caractères comparés) et toute la suite de tests passe. La ligne 3 ci-dessous (mode relecture) a été ajoutée après ce passage : tests à refaire. Pas encore mesuré sur un vrai téléphone.

## But
Préparer une page de cours **quand on l'ouvre**, pas au démarrage. Aucun texte ne change, aucun écran ne change, les progrès (`state`) ne sont pas touchés. L'idée de départ (charger un chapitre à son ouverture) est abandonnée : plus risquée, car l'accueil, la recherche, « Mes 5 minutes » et les sauvegardes lisent la liste de toutes les leçons.

## À coder
1. **`js/2-later.js`** (nouveau, à placer à la main dans `index.html` juste après `1-config.js`, puis `preparer.js`) :
```js
const Later = { KEYS: ['html', 'intro', 'steps', 'lines', 'qs', 'parts'], _q: new WeakMap(),
  // Les mises en forme d'une page attendent sa première lecture, puis se font dans l'ordre demandé
  page(p, fn) { const q = this._q; if (q.has(p)) { const l = q.get(p); return l ? l.push(fn) : fn(); }
    q.set(p, [fn]); const v = {}, ks = this.KEYS.filter(k => k in p), open = () => { const l = q.get(p); if (!l) return; q.set(p, null); for (const k of ks) Object.defineProperty(p, k, { value: v[k], writable: true, enumerable: true, configurable: true }); l.forEach(f => f()); };
    for (const k of ks) { v[k] = p[k]; Object.defineProperty(p, k, { enumerable: true, configurable: true, get() { open(); return p[k]; }, set(x) { open(); p[k] = x; } }); } },
  // Titre et objectif de la leçon : tout de suite. Pages : plus tard
  tidy(list, raw) { for (const l of list) { const t = { ...l, pages: [] }, P = l.pages; raw([t]); Object.assign(l, t, { pages: P }); for (const p of P) this.page(p, () => raw([{ title: '', pages: [p] }])); } } };
```
2. **Les 10 fonctions `…Tidy`** (`eq`, `fonc`, `stat`, `puis`, `trig`, `proba`, `aire`, `div`, `ang`, `sym`) : le corps actuel devient `xxxRaw`, sans autre changement, et `xxxTidy = list => Later.tidy(list, xxxRaw)`. Même principe pour les deux blocs semblables à la fin de `2-course-lit.js` et `2-course-rel3.js` (pas encore essayé).
3. **`AngKit.fig`** : le corps actuel devient `_fig` ; `fig(o)` rend `{ m: 'draw', geo }` où `geo` est calculé à la première lecture, puis gardé (`get` et `set`).
4. **`UI.rv`** (`js/8-ui-review.js`) : `state.reviewOn && Review.items()…`. Aujourd'hui, ouvrir une leçon ou une question relit tous les cours même quand le mode relecture est éteint. Sans cette ligne, la première leçon prend 1,5 s sur le téléphone lent simulé.
5. **`LessonFinder._text`** : la recherche d'un mot rare lit toutes les pages. Lui faire lire les textes non mis en forme, si les résultats sont les mêmes (pas encore essayé). Sinon, la première recherche de ce type passe de 0,7 à 2,4 s sur le téléphone lent simulé : dans ce cas, demander au propriétaire.

## Reste plus lent, une fois
Avec le mode relecture allumé (enseignant), le premier écran de contenu prend environ 1,2 s sur le téléphone lent simulé.

## Vérifier
- Avant de coder : garder `JSON.stringify(CHAPTERS)` (fonctions remplacées par un repère). Après : comparer, **aucune différence** admise.
- Test ajouté dans `01-base.js` : après le chargement et l'accueil, presque aucune page n'est préparée ; une page lue deux fois donne le même texte.
- Nouvel outil `outils/verif/demarrage.js` : temps d'affichage de l'accueil (processeur ralenti 6 fois, app installée, médiane de 7), à lancer avant et après. Objectif : 2,2 s au plus, sinon s'arrêter et demander.
- `node outils/verif/chapitre.js` sur `ang`, `sym`, `trig`, `lit`, `rel` (figures et textes), mode relecture allumé et éteint, une recherche de mot rare.
- Suite complète, `node outils/preparer.js build`, tests, `maj.js`, publication, notification.

## Hors du plan
- Regrouper les 217 fichiers de `js/` en un seul gagnerait encore (3,5 → 2,6 s, mesuré seul), mais chaque mise à jour retéléchargerait tout le code : contraire au build 189.
- Réglage du Service Worker (recherche exacte dans le cache) : essayé, gain incertain, laissé de côté.
