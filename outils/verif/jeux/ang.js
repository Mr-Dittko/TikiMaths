// Jeu « Ouvre l'angle » : trop fermé, trop ouvert, aide, puis réussite. Chaque jeu est une fonction : le parcours chapitre.js donne la page et ses gestes
module.exports=[async({p,look,click,bad})=>{
for(let r=0;r<10;r++){await p.evaluate(()=>{state.chapters.ang.manip={};if(!window.__a){window.__a=OpenGames.rounds;OpenGames.rounds=()=>window.__o=window.__a.call(OpenGames)}UI.go('manipAngOpen','ang',0)});const tap=n=>p.locator('#app .angbtns button').nth(n).click(),N=await p.evaluate(()=>__o.length);
  for(let s=0;s<N;s++){await look('ouvre-'+s);const t=await p.evaluate(s=>__o[s],s);let v=t.from;const go=async n=>{await tap(n);v=await p.evaluate(([v,n])=>OpenGames.move(v,[-CONFIG.ANG_GAMES.SMALL,CONFIG.ANG_GAMES.SMALL,-CONFIG.ANG_GAMES.BIG,CONFIG.ANG_GAMES.BIG][n]),[v,n])};
   await click('Vérifier');await look('ouvre-faux');await go(t.goal>v?2:3);await click('Vérifier');await look('ouvre-faux2');if(!await click('Aide'))bad.push('ouvre : pas d’aide');await look('ouvre-aide'+s);
   for(let k=0;k<40&&Math.abs(v-t.goal)>1;k++)await go(Math.abs(v-t.goal)>=8?(v<t.goal?3:2):(v<t.goal?1:0));await look('ouvre-pret'+s);await click('Vérifier');await look('ouvre-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('ouvre bloqué');break}}
  await look('ouvre-fin');if(!await p.evaluate(()=>state.chapters.ang.manip.m0))bad.push('ouvre non gagné')}
}];
