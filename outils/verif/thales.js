// Chapitre Thalès : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/thales.js [dossier de captures] [largeur] [hauteur] [n° de lot]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5];
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(()=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=3;UI.applySettings()});
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(15);const m=await p.evaluate(()=>({h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 const ko=m.h>1||m.w>0;if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const L=[['th1'],['th2'],['th3'],['th4'],['th5'],['th6'],['th7'],['th8'],['th9'],['th10'],['th11'],['th12'],['thm']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.thales.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.thales.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.thales.course=l==='thm'?Object.fromEntries(CHAPTERS.thales.course.map(x=>[x.id,true])):{};UI.go('courseLesson','thales',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','thales',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
   if(t==='steps')for(let s=0;s<4&&await click('Étape suivante');s++)await look(`${l}-p${i+1}-${t}-et${s+2}`);
   if(t==='quiz'||t==='try')for(let s=0;s<14;s++){
     let did=await choose(rep+s+1);
     if(!did){const typed=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')].filter(x=>!x.disabled&&x.offsetHeight);if(f.length){f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return true}const k=[...document.querySelectorAll('#app .wpad .choice')].find(b=>b.textContent.trim()==='9'&&!b.disabled&&b.offsetHeight);if(k){k.click();k.click();return true}return false});did=typed;}
     if(did)await look(`${l}-p${i+1}-${t}-r${s}a`);
     if(await click('Valider')){await look(`${l}-p${i+1}-${t}-r${s}b`);did=true}
     if(await click('Question suivante')||await click('Étape suivante')){await look(`${l}-p${i+1}-${t}-r${s}c`);did=true}
     if(!did)break}
  }}}
if(!lot||lot==='x'){
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','thales'],'chapitre'],[['cours','thales'],'cours'],[['manip','thales'],'manip'],[['serie','thales'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.thales.course={th1:true,th2:true};UI.go(...a)},a);await look(nm)}
 await p.evaluate(()=>{const f=ThalGames.round;ThalGames.round=function(x){return window.T=f.call(ThalGames,x)}});
 for(let r=0;r<4;r++){await p.evaluate(()=>UI.go('manipThalTrio','thales',0));
  for(let s=0;s<9;s++){await look('trio');const wrongTab=s===1,wrongEq=s===2||s===3;
   const fill=w=>p.evaluate(w=>{const o=w?[[0,1],[1,0],[0,0],[1,1]]:[[0,0],[1,0],[0,1],[1,1]];o.forEach(([c,l],k)=>{const x=T.tiles.find(y=>y.c===(c?T.j:T.i)&&y.r===l);const cell=()=>document.querySelectorAll('.thcell')[k];const b=[...document.querySelectorAll('.thtiles .choice')].find(b=>b.textContent===x.t);if(b){b.click();cell().click()}})},w);
   if(wrongTab){await fill(true);await look('trio-plein');await click('Valider');await look('trio-tab-faux');for(let k=0;k<4;k++)await p.evaluate(()=>{const c=[...document.querySelectorAll('.thcell')].find(x=>!x.classList.contains('empty'));if(c){c.click();document.querySelector('.thtiles .selected').click()}})}
   await fill(false);await click('Valider');await look('trio-eq');
   await p.evaluate(w=>document.querySelectorAll('.thopts .choice')[T.opts.findIndex(x=>x.k===(w||'ok'))].click(),wrongEq?(s===2?'inv':'cut'):'');await look('trio-eq-'+(wrongEq?'faux':'juste'));
   if(await click('Terminer')){await look('trio-fin');break}if(!await click('Figure suivante')){bad.push('jeu bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.thales.manip.m0))bad.push('jeu non gagné');
 for(let r=0;r<4;r++){await p.evaluate(()=>UI.go('manipThalPar','thales',1));for(let s=0;s<10;s++){await look('piege');await p.evaluate(k=>{const l=[...document.querySelectorAll('.pysort .choice')];l[k%3].click()},r+s);await look('piege-r'+(s%3));await click(s===9?'Voir le résultat':'Carte suivante')}await look('piege-fin')}
 for(let r=0;r<6;r++){await p.evaluate(()=>{state.settings.grade=4;UI.launch({serie:{id:'thales',lids:['th1','th2','th3','th4','th5','th6','th7','th8','th9','th10','th11','th12']},back:()=>UI.go('home')})});for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of ['th1','th2','th3','th4','th5','th6','th7','th8','th9','th10','th11','th12'])for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','thales',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
}
if(!lot||lot==='e'){
 for(const g of [3,4])for(let r=0;r<6;r++){await p.evaluate(g=>{state.settings.grade=g;Evaluation.start('thales');UI.go('eval')},g);for(let s=0;s<10;s++){await look(`eval${g}-q${s+1}`);if(!await choose(r+s))break;await look(`eval${g}-q${s+1}b`);if(!(await click('Question suivante')||await click('Suivant')||await click('Suivante')||await click('Valider')||await click('Voir')||await click('Terminer')))break}await look(`eval${g}-fin`)}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
