// Jeu « Ouvre l'angle » : trop fermé, trop ouvert, aide, puis réussite. Chaque jeu est une fonction : le parcours chapitre.js donne la page et ses gestes
module.exports=[async({p,look,click,bad})=>{
for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__a){window.__a=OpenGames.rounds;OpenGames.rounds=()=>window.__o=window.__a.call(OpenGames)}UI.go('manipAngOpen','ang',0)});const tap=n=>p.locator('#app .angbtns button').nth(n).click(),N=await p.evaluate(()=>__o.length);
  for(let s=0;s<N;s++){await look('ouvre-'+s);const t=await p.evaluate(s=>__o[s],s);let v=t.from;const go=async n=>{await tap(n);v=await p.evaluate(([v,n])=>OpenGames.move(v,[-CONFIG.ANG_GAMES.SMALL,CONFIG.ANG_GAMES.SMALL,-CONFIG.ANG_GAMES.BIG,CONFIG.ANG_GAMES.BIG][n]),[v,n])};
   await click('Vérifier');await look('ouvre-faux');await go(t.goal>v?2:3);await click('Vérifier');await look('ouvre-faux2');if(!await click('Aide'))bad.push('ouvre : pas d’aide');await look('ouvre-aide'+s);
   for(let k=0;k<40&&Math.abs(v-t.goal)>1;k++)await go(Math.abs(v-t.goal)>=8?(v<t.goal?3:2):(v<t.goal?1:0));await look('ouvre-pret'+s);await click('Vérifier');await look('ouvre-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('ouvre bloqué');break}}
  await look('ouvre-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m0))bad.push('ouvre non gagné')}
}];

// Jeu « Trois baguettes » : mauvais choix, aide, puis bon choix
module.exports.push(async({p,look,click,bad})=>{
for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__b){window.__b=StickGames.rounds;StickGames.rounds=()=>window.__s=window.__b.call(StickGames)}UI.go('manipAngSticks','ang',1)});const N=await p.evaluate(()=>__s.length),pick=async(s,ok)=>{const ids=await p.evaluate(([s,ok])=>{const t=__s[s],l=StickGames.trios(t.list).filter(x=>StickGames.good(t.goal,x)===ok);const c=l[Math.floor(Math.random()*l.length)];return c.map(v=>t.list.indexOf(v))},[s,ok]);for(const i of ids)await p.locator('#app .rod').nth(i).click()};
  for(let s=0;s<N;s++){await look('baguettes-'+s);await pick(s,false);await look('baguettes-choix');await click('Vérifier');await look('baguettes-faux'+s);await pick(s,false);await click('Vérifier');await look('baguettes-faux2'+s);if(!await click('Aide'))bad.push('baguettes : pas d’aide');await look('baguettes-aide'+s);await pick(s,true);await look('baguettes-pret'+s);await click('Vérifier');await look('baguettes-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('baguettes bloqué');break}}
  await look('baguettes-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m1))bad.push('baguettes non gagné')}
});
module.exports.push(async({p,look,click,bad})=>{
  // « Le quatrième sommet » (5e) : trois mauvais points, l'aide, puis un bon point, à chaque manche
  for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__c){window.__c=CornerGames.rounds;CornerGames.rounds=()=>window.__r=window.__c.call(CornerGames)}UI.go('manipAngCorner','ang',2)});const N=await p.evaluate(()=>__r.length),tap=async(s,ok)=>{const n=await p.evaluate(([s,ok])=>{const t=__r[s],W=CONFIG.ANG_GAMES.GRID_W,H=CONFIG.ANG_GAMES.GRID_H,l=CornerGames.spots().filter(d=>!t.P.some(q=>q+''===d+'')&&CornerGames.check(t,d).ok===ok),d=l[Math.floor(Math.random()*l.length)];return (H-1-d[1])*W+d[0]},[s,ok]);await p.locator('#app .dot').nth(n).click()};
  for(let s=0;s<N;s++){await look('sommet-'+s);for(let k=0;k<3;k++){await tap(s,false);await look('sommet-faux'+s+k)}if(!await click('Aide'))bad.push('sommet : pas d’aide');await look('sommet-aide'+s);await tap(s,true);await look('sommet-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('sommet bloqué');break}}
  await look('sommet-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m2))bad.push('sommet non gagné')}
});
module.exports.push(async({p,look,click,bad})=>{
  // « Égaux ou pas ? » (4e) : les trois mauvaises réponses, puis la bonne, à chaque manche
  for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__d){window.__d=TwinGames.rounds;TwinGames.rounds=()=>window.__t=window.__d.call(TwinGames)}UI.go('manipAngTwins','ang',3)});const N=await p.evaluate(()=>__t.length);
  for(let s=0;s<N;s++){await look('egaux-'+s);const g=await p.evaluate(s=>TwinGames.CASES.indexOf(TwinGames.answer(__t[s])),s);for(let k=0;k<4;k++)if(k!==g){await p.locator('#app .choice').nth(k).click();await look('egaux-faux'+s+k)}await p.locator('#app .choice').nth(g).click();await look('egaux-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('egaux bloqué');break}}
  await look('egaux-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m3))bad.push('egaux non gagné')}
});
module.exports.push(async({p,look,click,bad})=>{
  // « Trouve le semblable » (3e) : deux mauvaises paires, l'aide, puis la bonne, à chaque manche
  for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__e){window.__e=TwinShape.rounds;TwinShape.rounds=()=>window.__a=window.__e.call(TwinShape)}UI.go('manipAngAlike','ang',4)});const N=await p.evaluate(()=>__a.length);
  for(let s=0;s<N;s++){await look('semblable-'+s);const [g,w]=await p.evaluate(s=>{const g=[],w=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)(TwinShape.same(__a[s][i],__a[s][j])?g:w).push([i,j]);return [g[0],w.sort(()=>Math.random()-.5)]},s);for(let k=0;k<2;k++){for(const n of w[k])await p.locator('#app .choice').nth(n).click();await look('semblable-faux'+s+k)}if(!await click('Aide'))bad.push('semblable : pas d’aide');await look('semblable-aide'+s);for(const n of g)await p.locator('#app .choice').nth(n).click();await look('semblable-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('semblable bloqué');break}}
  await look('semblable-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m4))bad.push('semblable non gagné')}
});
