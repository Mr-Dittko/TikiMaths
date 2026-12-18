/* ==========================================================================
   [4. UTILS]
   Astuces de calcul mental (insérées dans les explications) et formatage des nombres (virgule française)
   ========================================================================== */
const Utils = {
  // --- Astuces de calcul mental (sans calculatrice) : texte à ajouter à une explication, '' si l'astuce n'apporte rien ---
  // Division exacte : on cherche un multiple rond du diviseur proche du total (ex. 136 ÷ 4 : 4 × 30 = 120, reste 16 = 4 × 4).
  mentalDiv(total, d) {
    const q = total / d;
    if (!Number.isInteger(q) || d < 2 || q < 11 || q > 99) return '';
    const t = Math.floor(q / 10), u = q % 10, base = d * t;
    return ` 🧠 Astuce de tête : ${d} × ${t} = ${base}, donc ${d} × ${t * 10} = ${base * 10}.` + (u === 0
      ? ` Donc ${total} ÷ ${d} = ${q}.`
      : ` Il reste ${total} − ${base * 10} = ${d * u} = ${d} × ${u}, donc ${d} × ${q} = ${total} : la réponse est ${t * 10} + ${u} = ${q}.`);
  },
  // Multiplication : on découpe le plus grand facteur en dizaines + unités (ou on arrondit à la dizaine du dessus si les unités sont ≥ 7).
  mentalMul(a, b) {
    let x = a, y = b; if (x > y) { x = b; y = a; }          // y = le plus grand facteur
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 2 || x > 9 || y < 11 || y > 99) return '';
    const t = Math.floor(y / 10), u = y % 10;
    if (u === 0) return ` 🧠 Astuce de tête : ${x} × ${t} = ${x * t}, puis on ajoute un zéro : ${x * y}.`;
    if (u >= 7) return ` 🧠 Astuce de tête : ${y} = ${t * 10 + 10} − ${10 - u}. ${x} × ${t * 10 + 10} = ${x * (t * 10 + 10)}, on enlève ${x} × ${10 - u} = ${x * (10 - u)} : ${x * y}.`;
    return ` 🧠 Astuce de tête : ${y} = ${t * 10} + ${u}. ${x} × ${t * 10} = ${x * t * 10} et ${x} × ${u} = ${x * u}, donc ${x * t * 10} + ${x * u} = ${x * y}.`;
  },
  // Addition / soustraction : on traite d'abord les dizaines du 2e nombre, puis ses unités (ou on arrondit à la dizaine si les unités sont ≥ 7).
  mentalAdd(a, b) {
    if (a < 11 || b < 11 || a > 99 || b > 99) return '';
    const t = Math.floor(b / 10), u = b % 10;
    if (u === 0) return '';
    if (u >= 7) return ` 🧠 Astuce de tête : ${a} + ${b} = ${a} + ${t * 10 + 10} − ${10 - u} = ${a + t * 10 + 10} − ${10 - u} = ${a + b}.`;
    return ` 🧠 Astuce de tête : ${a} + ${t * 10} = ${a + t * 10}, puis + ${u} = ${a + b}.`;
  },
  mentalSub(a, b) {
    if (a < 21 || b < 11 || a > 99 || b > 99 || b >= a) return '';
    const t = Math.floor(b / 10), u = b % 10;
    if (u === 0) return '';
    if (u >= 7) return ` 🧠 Astuce de tête : ${a} − ${b} = ${a} − ${t * 10 + 10} + ${10 - u} = ${a - t * 10 - 10} + ${10 - u} = ${a - b}.`;
    return ` 🧠 Astuce de tête : ${a} − ${t * 10} = ${a - t * 10}, puis − ${u} = ${a - b}.`;
  },
  // Complément à 100 : on monte à la dizaine, puis à 100.
  mentalComp(a) {
    if (a < 11 || a > 99 || a % 10 === 0) return '';
    const n = Math.ceil(a / 10) * 10;
    return ` 🧠 Astuce de tête : de ${a} à ${n} il y a ${n - a}, de ${n} à 100 il y a ${100 - n} ; ${n - a} + ${100 - n} = ${100 - a}.`;
  },
  mentalDouble(a) {
    if (a < 11 || a > 99 || a % 10 === 0) return '';
    const t = Math.floor(a / 10) * 10, u = a % 10;
    return ` 🧠 Astuce de tête : double de ${t} = ${2 * t}, double de ${u} = ${2 * u}, donc ${2 * t} + ${2 * u} = ${2 * a}.`;
  },
  // Moyenne de deux nombres : on part du plus petit et on ajoute la moitié de l'écart.
  mentalMean2(a, b) {
    const lo = Math.min(a, b), hi = Math.max(a, b);
    if (lo === hi || (hi - lo) % 2) return '';
    return ` 🧠 Astuce de tête : écart ${hi} − ${lo} = ${hi - lo}, sa moitié est ${(hi - lo) / 2} ; ${lo} + ${(hi - lo) / 2} = ${(lo + hi) / 2}.`;
  },
  // Fraction → pourcentage : on ramène le dénominateur à 100 en multipliant haut et bas par le même nombre.
  mentalToPct(num, den) {
    if (!Number.isInteger(num) || !Number.isInteger(den) || den < 2 || den >= 100 || 100 % den !== 0) return '';
    const k = 100 / den;
    return ` 🧠 Astuce de tête : ${den} × ${k} = 100, donc on multiplie aussi ${num} par ${k} : ${num} × ${k} = ${num * k} sur 100, soit ${num * k} %.`;
  },
  // Retrouver le tout : on trouve d'abord 10 % (÷ pct/10), puis on multiplie par 10.
  mentalWhole(pct, part) {
    if (!Number.isInteger(pct) || pct % 10 !== 0 || pct < 10 || pct > 90 || part % (pct / 10) !== 0) return '';
    const ten = part / (pct / 10);
    return ` 🧠 Astuce de tête : ${pct} % = ${pct / 10} × 10 %, donc 10 % = ${part} ÷ ${pct / 10} = ${ten}. Le tout (100 %) = 10 × ${ten} = ${ten * 10}.`;
  },
  // Pourcentage d'un nombre : on part de 10 % (÷ 10), puis on multiplie (et on ajoute la moitié pour les 5).
  mentalPct(pct, base) {
    if (!Number.isInteger(pct) || !Number.isInteger(base) || pct % 5 !== 0 || base % 10 !== 0 || pct < 5 || pct > 90) return '';
    const ten = base / 10, k = Math.floor(pct / 10), five = pct % 10 === 5;
    if (five && ten % 2 !== 0) return '';
    if (pct === 50) return ` 🧠 Astuce de tête : 50 % = la moitié de ${base} = ${base / 2}.`;
    if (pct === 25 && base % 4 === 0) return ` 🧠 Astuce de tête : 25 % = le quart : la moitié de la moitié de ${base} = ${base / 4}.`;
    return ` 🧠 Astuce de tête : 10 % de ${base} = ${ten}. ` + (k ? `${k * 10} % = ${k} × ${ten} = ${k * ten}` : '') + (five ? `${k ? ', puis ' : ''}5 % = la moitié de ${ten} = ${ten / 2}${k ? `, donc ${pct} % = ${k * ten} + ${ten / 2} = ${pct * base / 100}` : ''}` : '') + '.';
  },  // Nombre à la française : virgule décimale, espace pour les milliers (arrondi à 2 décimales)
  formatNum(n) {
    if (!isFinite(n)) return '0';
    return (Math.round(n * 100) / 100).toLocaleString('fr-FR');
  },

  randomOf(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
};
