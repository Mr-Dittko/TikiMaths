# Plan : mises à jour plus légères

Accord du propriétaire le 31/12/2026. **Pas encore codé** (point de départ : build 188). À supprimer une fois le travail publié, avec une ligne dans `HISTORIQUE.md`.

## But
Une mise à jour ne télécharge que les fichiers modifiés, au lieu de tout (environ 1,6 Mo). L'app complète reste sur le téléphone et marche sans internet. Les progrès (`state`) ne sont pas touchés.
Relevé sur d'anciens builds : les fichiers modifiés pesaient 26 à 224 Ko.

## Fichiers à toucher
`sw.js`, `outils/preparer.js`, `tests/parties/01-base.js`, un nouvel outil `outils/verif/maj.js`, les docs. Rien d'autre : ni `js/`, ni `index.html` (sauf le numéro de build).

## 1. `sw.js`
Garder `CACHE_NAME`, `FILES`, le message `SKIP_WAITING` et `fetch` tels quels. Sous `FILES`, ajouter `const HASHES = ['…', …];` : une empreinte par fichier, **dans le même ordre que `FILES`**, sans écrire les noms (`preparer.js` cherche les noms entre apostrophes dans tout `sw.js` : les répéter le casserait).
Remplacer l'écouteur `install` par ce code, déjà essayé sur une copie de l'app :

```js
const PREFIX = 'tikimaths-';
const digest = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
const good = async (r, h) => !!r && r.ok && await digest(r.clone()) === h;
// Installe un fichier : copie d'un cache de l'app si l'empreinte est la bonne, sinon téléchargement vérifié
const place = async (to, from, f, h) => {
  for (const c of from) { const r = await c.match(f); if (await good(r, h)) return c === to ? null : to.put(f, r); }
  const r = await fetch(new Request(f, { cache: 'reload' }));
  if (!await good(r, h)) throw new Error('empreinte : ' + f);
  return to.put(f, r);
};
self.addEventListener('install', e => { e.waitUntil((async () => {
  const to = await caches.open(CACHE_NAME), names = (await caches.keys()).filter(k => k.startsWith(PREFIX) && k !== CACHE_NAME), from = [to, ...await Promise.all(names.map(k => caches.open(k)))];
  await Promise.all(FILES.map((f, i) => place(to, from, f, HASHES[i])));
})()); });
```

Dans `activate`, ne supprimer que les caches de l'app : `ks.filter(k => k.startsWith(PREFIX) && k !== CACHE_NAME)`. Aujourd'hui il efface tous les caches de l'adresse, donc aussi ceux d'une autre app publiée sur le même site.

## 2. `outils/preparer.js`
En dernière étape, **après** le numéro de build, et à chaque lancement : recalculer `HASHES`.
Empreinte = 16 premiers caractères hexadécimaux du SHA-256 des octets du fichier (`crypto` de Node). `'./'` = octets de `index.html`.

## 3. Tests (`01-base.js`)
Autant d'empreintes que de fichiers, et chaque empreinte exacte. Message en cas d'échec : « relancer node outils/preparer.js ».
Conséquence à écrire dans `DEMARRAGE.md` (§ 3 et § 5) : relancer `node outils/preparer.js` après **toute** modification d'un fichier de l'app, juste avant les tests. Toujours augmenter le build avant de publier.

## 4. Essai dans un vrai navigateur (`outils/verif/maj.js`)
Copier l'app dans un dossier temporaire, la servir en `http://localhost` avec un petit serveur Node qui note les fichiers demandés, puis vérifier :

| Cas | Attendu |
|---|---|
| Passage du build 188 (ancien `sw.js`, `git show`) au nouveau | seuls les fichiers modifiés sont demandés |
| Internet coupé pendant la mise à jour | l'ancienne version reste active et complète |
| Le serveur renvoie un mauvais fichier | mise à jour refusée, ancienne version active |
| Nouvel essai ensuite | mise à jour complète |
| Mise à jour acceptée | l'ancien cache disparaît (attendre, ce n'est pas immédiat), un cache d'une autre app reste |
| Serveur arrêté, page rechargée | l'app s'ouvre |
| Première visite, sans aucun cache | tous les fichiers sont installés |

`registration.update()` lance la mise à jour ; un fichier coupé est redemandé plusieurs fois par le navigateur, c'est normal.
Essai du 31/12/2026 : tous ces cas ont marché, sauf la première visite avec le nouveau code, pas encore essayée, et l'ancien cache, encore présent 0,8 s après l'activation.

## 5. Publier
Suite de tests complète, `node outils/preparer.js build`, puis de nouveau les tests, l'outil `maj.js`, commit, push sur la branche et sur `main`, notification.

## Hors du plan
Le démarrage plus rapide (lire un chapitre seulement à son ouverture) est un autre travail : il demande son propre plan et un nouvel accord.

## Texte à coller dans la nouvelle session

On continue TikiMaths (build 188, sur main). Lis docs/DEMARRAGE.md, puis docs/PLAN_MISES_A_JOUR.md. Code ce plan, déjà validé, sans rien ajouter d'autre. Si quelque chose ne marche pas comme prévu, arrête-toi et demande-moi avant de changer le plan. Quand tous les tests passent, publie sur main et envoie-moi une notification. Réponse courte, avec un « test 20 s sur téléphone ».
