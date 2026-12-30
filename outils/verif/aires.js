// Chapitre Longueurs, aires et volumes : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/aires.js [dossier de captures] [largeur] [hauteur] [l1 à l7 = une leçon, x = écrans et lexique, j = jeu, e = évaluation, y = séries et tests ; à lancer en parallèle] [classe]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5],GR=+process.argv[6]||1;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(g=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.applySettings()},GR);
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(40);const m=await p.evaluate(()=>({t:[...document.querySelectorAll('#app table,#app svg')].filter(x=>{const c=x.closest('.block,.card,section')||x.parentElement,r=x.getBoundingClientRect(),q=c.getBoundingClientRect();return r.width&&(r.right>q.right+1||r.right>innerWidth-8)}).length,h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button,#app .pltap')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 if(/-p\d+-try/.test(name)&&await p.evaluate(()=>{const v=x=>x&&x.offsetHeight,t=x=>x.textContent.trim(),q=[...document.querySelectorAll('#app .prompt')].find(v),b=q&&q.querySelector('strong');return [...document.querySelectorAll('#app .choice')].some(x=>!x.disabled&&v(x))&&!document.querySelector('.feedback')?.innerText&&b&&t(q)===t(b)}))bad.push(name+' énoncé caché');
 const ko=(m.h>1&&!/^methode/.test(name))||m.w>0||m.t>0;if(m.t)bad.push(name+' dessin trop large');if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const IDS=await p.evaluate(()=>CHAPTERS.aire.course.map(x=>x.id)),L=IDS.filter((_,i)=>!lot||lot==='l'+(i+1));
for(const l of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.aire.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.aire.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.aire.course=l==='avm'?Object.fromEntries(CHAPTERS.aire.course.map(x=>[x.id,true])):{};UI.go('courseLesson','aire',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks||{}).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','aire',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
   if(t==='steps')for(let s=0;s<4&&await click('Étape suivante');s++)await look(`${l}-p${i+1}-${t}-et${s+2}`);
   if(t==='quiz'||t==='try')for(let s=0;s<14;s++){
     let did=await choose(rep+s+1);
     if(!did)did=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')].filter(x=>!x.disabled&&x.offsetHeight);if(f.length){f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return true}const k=[...document.querySelectorAll('#app .wpad .choice')].find(b=>b.textContent.trim()==='9'&&!b.disabled&&b.offsetHeight);if(k){k.click();k.click();return true}return false});
     if(did)await look(`${l}-p${i+1}-${t}-r${s}a`);
     if(await click('Valider')){await look(`${l}-p${i+1}-${t}-r${s}b`);did=true}
     if(await click('Question suivante')||await click('Étape suivante')){await look(`${l}-p${i+1}-${t}-r${s}c`);did=true}
     if(!did)break}
  }}}
if(!lot||lot==='x'){
 for(const g of [1,2,3,4])for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','aire'],'chapitre'],[['cours','aire'],'cours'],[['manip','aire'],'manip'],[['serie','aire'],'serie'],[['train'],'reviser'],[['home'],'accueil'],[['lexique',{}],'lexique'],[['evals'],'evals']]){await p.evaluate(([a,g])=>{state.settings.grade=g;state.lastChapter='aire';state.chapters.aire.course={av1:true};UI.go(...a)},[a,g]);await look(nm+g)}
 for(const w of ['périmètre','cercle','disque','rayon','diamètre','π','aire','volume']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 await p.evaluate(()=>UI.go('lexique',{theme:LEXICON_THEMES.length-1}));await look('lexique-theme')}
// Jeu « Le jardin de Tiki » (vraies touches, deux erreurs et une solution demandée) et évaluation
if(!lot||lot==='j'){for(let r=0;r<6;r++){await p.evaluate(()=>{state.chapters.aire.manip={};if(!window.__g){window.__g=AireGames.rounds;AireGames.rounds=()=>window.__r=window.__g.call(AireGames)}UI.go('manipAireGarden','aire',0)});const B=p.locator('#app .garden button'),put=async l=>{for(const [x,y] of l)await B.nth(y*6+x).click()};
  for(let s=0;s<5;s++){await look('jeu-'+s);
   if(s===1){for(let k=0;k<3;k++){await put([[0,0],[2,2]]);await look('jeu-pose');await click('Valider');await look('jeu-morceaux');await click('Effacer')}if(!await click('Voir un jardin'))bad.push('jeu : pas de solution proposée');await look('jeu-solution');await B.nth(0).click();if(await p.evaluate(()=>document.querySelectorAll('.garden .on').length)!==1)bad.push('jeu : solution non effacée');await click('Effacer')}
   if(s===3){await put([[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]]);await click('Valider');await look('jeu-trou');await click('Effacer');await put([[0,0],[1,0]]);await click('Valider');await look('jeu-faux');await click('Effacer')}
   const sol=await p.evaluate(s=>AireGames.solve(window.__r[s]),s);await put(sol);await click('Valider');await look('jeu-ok'+s);if(!await p.evaluate(()=>!!document.querySelector('#app .msg.ok')))bad.push('jeu : verdict faux');if(!(await click('Jardin suivant')||await click('Terminer')))bad.push('jeu bloqué')}
  await look('jeu-fin');if(!await p.evaluate(()=>state.chapters.aire.manip.m0))bad.push('jeu non gagné')}}
if(!lot||lot==='e'){for(let r=0;r<16;r++){await p.evaluate(r=>{state.settings.grade=1+r%4;UI.go('evalIntro','aire')},r);await look('eval-intro'+(1+r%4));await click('Commencer');for(let s=0;s<10;s++){await look('eval-q'+(s+1));if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look('eval-r'+(s+1));if(!(await click('Question suivante')||await click('Suivant')||await click('Suivante')||await click('Terminer')||await click('Voir')))break}await look('eval-fin')}}
if(!lot||lot==='y'){
 for(let r=0;r<14;r++){await p.evaluate(()=>UI.launch({serie:{id:'aire',lids:CHAPTERS.aire.course.filter(x=>x.level).map(x=>x.id)},back:()=>UI.go('home')}));for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r))break;await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of IDS)for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','aire',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
