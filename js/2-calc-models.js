/* ===== 2 · CALCULATRICE PROPOSÉE : modèles dont un calcul est long (liste : CONFIG.CALC.MODELS). À charger après tous les modèles. =====
   Ajoute `q.calc = 'std'` (touches √, x², x³, π) ; la trigonométrie garde ses propres touches (`q.calc` = true ou 'sct').
   La liste est fixe par modèle : le bouton ne dépend pas des nombres tirés. Un test vérifie qu'aucun modèle à calcul long n'est oublié. */
{ const kits = { aire: AireKit, pyth: PythKit, thal: ThalKit, stat: StatKit, proba: ProbaKit, fonc: FoncKit, prop: PropKit, frac: FracKit, coef: CoefKit, div: DivKit, ang: AngKit, sym: SymKit, algo: AlgoKit };
  for (const [name, kit] of Object.entries(kits)) {
    const list = new Set((CONFIG.CALC.MODELS[name] || '').split(' ')), make = kit.question;
    kit.question = function (kind, o) { const q = make.call(this, kind, o); if (q && (q.calc || list.has(String(kind)))) q.calc = 'std'; return q; };
  }
}
