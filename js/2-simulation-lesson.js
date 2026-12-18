/* Expérience de simulation : questions de conclusion (loi des grands nombres, sans jargon).
   Une question tirée au hasard, jamais la même deux fois de suite. Données pures : le moteur et l'UI les utilisent. */
const SIMULATION_LESSON = {
  _last: -1,
  // Chaque variante renvoie { prompt, choices: [3 textes], answer: index, why }
  VARIANTS: [
    () => ({ prompt: 'Tu veux savoir si un dé truqué donne bien 5 % de « 6 ». Quelle simulation est la plus fiable ?', choices: ['20 lancers', '2 000 lancers', 'Les deux se valent'], answer: 1,
      why: 'Avec 20 lancers, 1 « 6 » de plus ou de moins change tout (5 % de 20 = 1). Avec 2 000, le hasard se « moyenne » : la fréquence se rapproche de 5 %.' }),
    () => ({ prompt: 'Sur 10 lancers, tu n’obtiens aucun « 6 » alors que 5 % étaient attendus. Que penser ?', choices: ['Le dé est truqué', 'C’est normal : sur peu d’essais, le hasard s’écarte beaucoup', 'Le calcul est faux'], answer: 1,
      why: '5 % de 10 lancers = 0,5 « 6 » : en obtenir 0 est tout à fait possible. Il faut beaucoup d’essais pour voir la probabilité apparaître.' }),
    () => ({ prompt: 'Sur 1 000 tirages avec 30 % de chances de gagner, combien de gains attend-on environ ?', choices: ['30', '300', '3 000'], answer: 1,
      why: '30 % de 1 000 = 300. On n’obtiendra pas forcément 300 pile, mais un nombre proche : l’écart devient petit par rapport à 1 000.' }),
    () => ({ prompt: 'Léa simule 10 tirages, Noa en simule 1 000. Qui a le plus de chances d’obtenir des pourcentages proches des chances annoncées ?', choices: ['Léa', 'Noa', 'Aucune différence'], answer: 1,
      why: 'Plus il y a d’essais, plus la fréquence observée se rapproche de la probabilité. C’est la loi des grands nombres.' })
  ],
  // Tire une variante différente de la précédente ; les 3 choix sont mélangés (l'index de la bonne réponse suit)
  question(rng) {
    const rand = rng || Math.random;
    let i; do { i = Math.floor(rand() * this.VARIANTS.length); } while (i === this._last && this.VARIANTS.length > 1);
    this._last = i;
    const q = this.VARIANTS[i](), order = [0, 1, 2].sort(() => rand() - 0.5);
    return { prompt: q.prompt, choices: order.map(k => q.choices[k]), answer: order.indexOf(q.answer), why: q.why };
  }
};
