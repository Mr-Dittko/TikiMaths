// Chapitre Multiples, diviseurs et nombres premiers : parcourt chaque page en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/divisibilite.js [dossier de captures] [largeur] [hauteur] [l1 à l23 = une leçon (l23 : fiche mémo), x = écrans et lexique, j = jeu, e = évaluation, y = séries et tests ; à lancer en parallèle] [classe]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5],GR=+process.argv[6]||1;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(g=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.applySettings()},GR);
let n=0;const bad=[],seen=new Set();
// Nombre coupé en deux lignes dans une réponse à choisir
const cut=()=>p.evaluate(()=>[...document.querySelectorAll('#app .choice')].filter(b=>b.offsetHeight).some(b=>{const w=document.createTreeWalker(b,4);for(let t;t=w.nextNode();)for(const m of t.data.matchAll(/\d+/g)){const r=document.createRange();r.setStart(t,m.index);r.setEnd(t,m.index+m[0].length);if(new Set([...r.getClientRects()].map(c=>Math.round(c.top))).size>1)return true}return false}));
const look=async name=>{n++;await p.waitForTimeout(40);if(await cut())bad.push(name+' nombre coupé');const m=await p.evaluate(()=>({t:[...document.querySelectorAll('#app table,#app svg')].filter(x=>{const c=x.closest('.block,.card,section')||x.parentElement,r=x.getBoundingClientRect(),q=c.getBoundingClientRect();return r.width&&(r.right>q.right+1||r.right>innerWidth-8)}).length,h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button,#app .pltap')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 if(/-p\d+-try/.test(name)&&await p.evaluate(()=>{const v=x=>x&&x.offsetHeight,t=x=>x.textContent.trim(),q=[...document.querySelectorAll('#app .prompt')].find(v),b=q&&q.querySelector('strong');return [...document.querySelectorAll('#app .choice')].some(x=>!x.disabled&&v(x))&&!document.querySelector('.feedback')?.innerText&&b&&t(q)===t(b)}))bad.push(name+' énoncé caché');
 const ko=(m.h>1&&!/^methode/.test(name))||m.w>0||m.t>0;if(m.t)bad.push(name+' dessin trop large');if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const IDS=await p.evaluate(()=>CHAPTERS.div.course.map(x=>x.id)),L=IDS.filter((_,i)=>!lot||lot==='l'+(i+1));
for(const l of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.div.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.div.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.div.course=l==='dvm'?Object.fromEntries(CHAPTERS.div.course.map(x=>[x.id,true])):{};UI.go('courseLesson','div',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks||{}).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','div',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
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
 for(const g of [1,2,3,4])for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','div'],'chapitre'],[['cours','div'],'cours'],[['manip','div'],'manip'],[['serie','div'],'serie'],[['train'],'reviser'],[['home'],'accueil'],[['lexique',{}],'lexique'],[['evals'],'evals']]){await p.evaluate(([a,g])=>{state.settings.grade=g;state.lastChapter='div';state.chapters.div.course={dv1:true};UI.go(...a)},[a,g]);await look(nm+g)}
 for(const w of ['multiple','diviseur','diviseur commun','multiple commun','critère de divisibilité','division euclidienne','dividende','reste','nombre premier','crible','décomposition en facteurs premiers']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 await p.evaluate(()=>UI.go('lexique',{theme:LEXICON_THEMES.findIndex(t=>t.t==='Nombres entiers')}));await look('lexique-theme')}
// Jeu « Les deux phares » : multiple d'un seul, éclair commun trop tard, aide, éclairs jusqu'au bout
if(!lot||lot==='j'){for(let r=0;r<10;r++){await p.evaluate(()=>{CONFIG.DIV_GAMES.FLASH_MS=60;state.chapters.div.manip={};if(!window.__b){window.__b=BeaconGames.rounds;BeaconGames.rounds=()=>window.__p=window.__b.call(BeaconGames)}UI.go('manipDivBeacon','div',3)});
  const type=async n=>{for(const c of String(n))await p.locator('.treepad button',{hasText:new RegExp('^'+c+'$')}).click();await look('phares-saisie');await click('OK')};
  for(let s=0;s<3;s++){await look('phares-'+s);const t=await p.evaluate(s=>__p[s],s);await type(t.a);await look('phares-faux');await type(2*t.m);await look('phares-tard');if(!await click('Aide'))bad.push('phares : pas d’aide');await look('phares-aide'+s);await type(t.m-t.a);await look('phares-aide-faux'+s);await type(t.m);await look('phares-debut'+s);await p.waitForTimeout(1100);if(!await p.evaluate(m=>document.querySelector('.treeline').textContent.includes(m+' s : les deux'),t.m))bad.push('phares : rencontre absente');await look('phares-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('phares bloqué');break}}
  await look('phares-fin');if(!await p.evaluate(()=>state.chapters.div.manip.m3))bad.push('phares non gagné')}}
// Jeu « L'arbre à facteurs » : premier cassé, faux facteur, arbre le plus haut
if(!lot||lot==='j'){for(let r=0;r<16;r++){await p.evaluate(()=>{state.chapters.div.manip={};if(!window.__m){window.__m=TreeGames.rounds;TreeGames.rounds=()=>window.__t=window.__m.call(TreeGames)}UI.go('manipDivTree','div',2)});
  const leaf=async n=>p.evaluate(n=>{const b=[...document.querySelectorAll('.treeleaves button')].find(b=>+b.textContent===n);b.click()},n),type=async n=>{for(const c of String(n))await p.locator('.treepad button',{hasText:new RegExp('^'+c+'$')}).click()},ok=()=>click('OK');
  for(let s=0;s<3;s++){await look('arbre-'+s);const n=await p.evaluate(s=>__t[s],s);await click('Tout est premier');await look('arbre-pasfini');await leaf(n);await type(n-1);await look('arbre-saisie');await ok();await look('arbre-faux');await type(n-1);await ok();await look('arbre-aide');
   for(let k=0;k<6;k++){const c=await p.evaluate(()=>[...document.querySelectorAll('.treeleaves button')].map(b=>+b.textContent).filter(n=>!DivKit._prime(n))[0]||0);if(!c)break;const d=await p.evaluate(([c,r])=>r%2?DivKit._low(c):c/DivKit._low(c),[c,r]);await leaf(c);await look('arbre-choix'+s);await type(d);await ok();await look('arbre-pas'+s+k)}
   await leaf(await p.evaluate(()=>+document.querySelector('.treeleaves button').textContent));await type(1);await ok();await look('arbre-premier'+s);await click('Tout est premier');await look('arbre-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('arbre bloqué');break}}
  await look('arbre-fin');if(!await p.evaluate(()=>state.chapters.div.manip.m2))bad.push('arbre non gagné')}}
// Jeu « Le chiffre caché » : faux, oubli, aide, solution
if(!lot||lot==='j'){for(let r=0;r<20;r++){await p.evaluate(()=>{state.chapters.div.manip={};if(!window.__k){window.__k=HiddenGames.rounds;HiddenGames.rounds=()=>window.__h=window.__k.call(HiddenGames)}UI.go('manipDivHidden','div',1)});const tap=n=>p.locator('#app .chain button').nth(n).click(),N=await p.evaluate(()=>__h.length);
  for(let s=0;s<N;s++){await look('cache-'+s);const g=await p.evaluate(s=>HiddenGames.good(__h[s]),s),f=[0,1,2,3,4,5,6,7,8,9].filter(x=>!g.includes(x)),turn=async l=>{for(const x of l)await tap(x)};
   if(s%2===0){for(const x of f.slice(r%3,r%3+2)){await turn([x]);await click('Valider');await look('cache-faux');await turn([x])}await turn([f[0]]);if(!await click('Aide'))bad.push('chiffre caché : pas d’aide');await turn([f[0]]);await look('cache-aide'+s)}
   if(g.length>1){await turn(g.slice(1));await click('Valider');await look('cache-oubli');await turn([g[0]])}else await turn(g);
   await click('Valider');await look('cache-ok'+s);if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('chiffre caché bloqué');break}}
  await look('cache-fin');if(!await p.evaluate(()=>state.chapters.div.manip.m1))bad.push('chiffre caché non gagné')}}
// Jeu « La chaîne des nombres » : erreurs, aide, retrait, puis une solution
if(!lot||lot==='j'){for(let r=0;r<8;r++){await p.evaluate(()=>{state.chapters.div.manip={};if(!window.__g){window.__g=ChainGames.rounds;ChainGames.rounds=()=>window.__r=window.__g.call(ChainGames)}UI.go('manipDivChain','div',0)});const tap=n=>p.locator('#app .chain button').nth(n-1).click();
  for(let s=0;s<3;s++){await look('jeu-'+s);const no=await p.evaluate(s=>{const c=[__r[s].start],o=ChainGames.next(c);return Array.from({length:30},(_,i)=>i+1).filter(n=>n!==c[0]&&!o.includes(n)).slice(0,3)},s);
   if(s===1){for(const n of no){await tap(n);await look('jeu-faux')}if(!await click('Aide'))bad.push('jeu : pas d’aide');await look('jeu-aide')}
   const sol=await p.evaluate(s=>ChainGames.solve(__r[s]),s);if(s===2){await tap(sol[1]);if(!await click('Retirer'))bad.push('jeu : retrait impossible')}
   for(const n of sol.slice(1)){await tap(n);await look('jeu-pas'+s)}await look('jeu-ok'+s);
   if(s===0){let k=0;for(;;){const n=await p.evaluate(()=>{const b=[...document.querySelectorAll('.chain button')],u=b.filter(x=>x.disabled).map(x=>+x.textContent),a=+document.querySelector('.chain .now').textContent;return Array.from({length:30},(_,i)=>i+1).find(n=>!u.includes(n)&&ChainGames.linked(a,n))||0});if(!n||k++>30)break;await tap(n)}await look('jeu-bloque')}
   if(!(await click('Manche suivante')||await click('Terminer'))){bad.push('jeu bloqué');break}}
  await look('jeu-fin');if(!await p.evaluate(()=>state.chapters.div.manip.m0))bad.push('jeu non gagné')}}
if(!lot||lot==='e'){for(let r=0;r<12;r++){await p.evaluate(r=>{state.settings.grade=1+r%4;UI.go('evalIntro','div')},r);await look('eval-intro'+(1+r%4));await click('Commencer');for(let s=0;s<10;s++){await look('eval-q'+(s+1));if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look('eval-r'+(s+1));if(!(await click('Question suivante')||await click('Suivant')||await click('Suivante')||await click('Terminer')||await click('Voir')))break}await look('eval-fin')}}
// Écran Réviser : aucun nom de compétence ne dépasse de sa case
if(!lot||lot==='x'){await p.evaluate(()=>UI.go('train'));const o=await p.evaluate(()=>[...document.querySelectorAll('#app .skrow')].filter(b=>{const e=b.getBoundingClientRect().right,r=document.createRange();r.selectNodeContents(b);return [...r.getClientRects()].some(c=>c.right>e-2)}).map(b=>b.textContent));if(o.length)bad.push('Réviser : nom trop long '+o.join())}
if(!lot||lot==='y'){
 for(let r=0;r<14;r++){await p.evaluate(r=>UI.launch({serie:{id:'div',lids:CHAPTERS.div.course.filter(x=>x.level===['3e','4e','5e','3e','6e'][r%5]).map(x=>x.id)},back:()=>UI.go('home')}),r);for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r))break;await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of IDS)for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','div',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
