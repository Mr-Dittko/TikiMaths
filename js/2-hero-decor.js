/* ===== 2 · DATA ÉNONCÉS DU PERSONNAGE : mêmes calculs, décor selon le personnage choisi (a : Poerava, b : Teva). Aucun DOM. =====
   Seulement dans les séries, environ une question sur trois (CONFIG.HERO_SHARE, Chapters.series) ; jamais en évaluation ni au brevet.
   coef : modèles de CoefKit ; prop : modèles de PropKit. L'écriture suit celle des énoncés ordinaires de chaque modèle. */
const HeroDecor = {
  coef: {
    a: {
      int: true, of: ['Poerava compte # poissons dans le lagon : % sont des poissons-papillons. Combien y a-t-il de poissons-papillons ?', 'poissons'],
      prop: ['Poerava observe # coraux : @ sont en bonne santé. Quel est le pourcentage de coraux en bonne santé ?', [40, 50, 60, 80, 200, 300]],
      change: { u: 'poissons', int: true, now: b => `Poerava compte ${b} poissons dans une zone protégée. Ce nombre`, end: 'Quel est le nouveau nombre de poissons ?', was: 'Quel était le nombre de poissons au départ ?', then: v => `Poerava compte ${v} poissons dans une zone protégée`, from: (d, a) => `Le nombre de poissons comptés par Poerava passe de ${d} à ${a}` }
    },
    b: {
      of: ['Teva doit parcourir # km en pirogue. Il en a déjà parcouru %. Combien de kilomètres a-t-il parcourus ?', 'km'],
      prop: ['Teva navigue pendant # nuits : @ nuits sont sans nuages. Quel est le pourcentage de nuits sans nuages ?', [20, 25, 40, 50]],
      change: { u: 'km', now: b => `La pirogue de Teva parcourt ${b} km par jour. Cette distance`, end: 'Quelle est la nouvelle distance ?', was: 'Quelle était la distance de départ ?', then: v => `la pirogue de Teva parcourt ${v} km par jour`, from: (d, a) => `La distance parcourue chaque jour par la pirogue de Teva passe de ${d} km à ${a} km` }
    }
  },
  prop: {
    a: {
      mult: (a, p, b) => ({ unit: 'L', prompt: `Le filtre de Poerava nettoie ${p} L d’eau de mer en ${a} minutes, à débit constant. Combien de litres nettoie-t-il en ${b} minutes ?` }),
      add: (a, p, b, q, c) => ({ unit: 'g', prompt: `Poerava donne la même quantité de graines à ses poissons chaque jour : ${p} g en ${a} jours et ${q} g en ${b} jours. Quelle masse donne-t-elle en ${c} jours ?` }),
      unit: (a, p, b) => ({ unit: 'L', prompt: `Poerava remplit ${a} bocaux identiques avec ${p} L d’eau de mer. Quelle quantité faut-il pour ${b} de ces bocaux ?` }),
      table: { labels: ['Durée (en min)', 'Eau filtrée (en L)'], unit: 'L', prompt: 'Poerava filtre de l’eau de mer. Complète la case manquante de ce tableau de proportionnalité.' },
      scale: { E: [20, 25, 50], text: L => `Sur le plan du récif de Poerava, deux zones de corail sont distantes de ${L} cm. Quelle est la distance réelle entre elles ?` }
    },
    b: {
      mult: (a, p, b) => ({ unit: 'km', prompt: `La pirogue de Teva parcourt ${p} km en ${a} heures, à vitesse constante. Quelle distance parcourt-elle en ${b} heures ?` }),
      add: (a, p, b, q, c) => ({ unit: 'L', prompt: `L’équipage de Teva boit la même quantité d’eau chaque jour : ${p} L en ${a} jours et ${q} L en ${b} jours. Quelle quantité boit-il en ${c} jours ?` }),
      unit: (a, p, b) => ({ unit: 'm', prompt: `Teva aligne ${a} cordages identiques : ils mesurent ${p} m en tout. Quelle longueur totale mesurent ${b} de ces cordages ?` }),
      table: { labels: ['Durée (en h)', 'Distance (en km)'], unit: 'km', prompt: 'Teva avance à vitesse constante. Complète la case manquante de ce tableau de proportionnalité.' },
      scale: { E: [100, 200, 250, 500], text: L => `Sur la carte de Teva, un trajet en pirogue mesure ${L} cm. Quelle est sa longueur réelle ?` }
    }
  },
  CHANGE: ['up', 'down', 'back', 'backdown', 'evolup', 'evoldown'],
  // Options du modèle avec le décor du personnage (inchangées si ce modèle n'en a pas)
  dress(kit, kind, o, who) { const d = (this[kit] || {})[who]; return d && (d[kind] || (kit === 'coef' && this.CHANGE.includes(kind))) ? { ...o, who } : o; }
};
