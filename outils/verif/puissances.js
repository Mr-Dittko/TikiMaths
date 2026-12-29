// Chapitre Puissances : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/puissances.js [dossier de captures] [largeur] [hauteur] [n° de lot]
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
const L=[['pu1'],['pu2'],['pu3'],['pu4'],['pu5'],['pu6'],['pu7'],['pu8'],['pu9'],['pu10'],['pu11'],['pu12'],['pu13'],['pum']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.puis.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.puis.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.puis.course=l==='pum'?Object.fromEntries(CHAPTERS.puis.course.map(x=>[x.id,true])):{};UI.go('courseLesson','puis',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','puis',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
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
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','puis'],'chapitre'],[['cours','puis'],'cours'],[['manip','puis'],'manip'],[['serie','puis'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.puis.course={pu1:true,pu2:true};UI.go(...a)},a);await look(nm)}
 for(let r=0;r<4;r++){await p.evaluate(()=>UI.go('manipPuisExp','puis',0));
  for(let s=0;s<40;s++){await look('jeu');await p.evaluate(w=>{const v=document.querySelector('.bignum').textContent,c=PuisGames.deck().find(x=>x.v===v),k=c.opts.indexOf(c.n);document.querySelectorAll('.thtiles .choice')[w?(k+1)%4:k].click()},s<20&&(s+r)%2===0);await look('jeu-r'+(s%8));
   if(await click('Terminer')){await look('jeu-fin');break}if(!await click('Nombre suivant')){bad.push('jeu bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.puis.manip.m0))bad.push('jeu non gagné');
 for(let r=0;r<12;r++){await p.evaluate(r=>{state.settings.grade=r<4?3:4;UI.go('manipPuisTrue','puis',1)},r);for(let s=0;s<10;s++){await look('vrai');await p.evaluate(k=>document.querySelectorAll('.pysort .choice')[k%2].click(),r+s);await look('vrai-r'+(s%4));await click(s===9?'Voir le résultat':'Carte suivante')}await look('vrai-fin')}
 for(let r=0;r<6;r++){await p.evaluate(()=>{state.settings.grade=4;UI.launch({serie:{id:'puis',lids:['pu1','pu2','pu3','pu4','pu5','pu6','pu7','pu8','pu9','pu10','pu11','pu12','pu13']},back:()=>UI.go('home')})});for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of ['pu1','pu2','pu3','pu4','pu5','pu6','pu7','pu8','pu9','pu10','pu11','pu12','pu13'])for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','puis',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
 // Évaluations de 4e et de 3e : chaque question, puis le résultat
 for(let r=0;r<16;r++){await p.evaluate(g=>{state.settings.grade=g;UI.go('evalIntro','puis')},r%2?4:3);await look('eval-intro');await click('Commencer');for(let s=0;s<10;s++){await look(`eval${r%2?3:4}e-q${s+1}`);if(!await choose(r+s)){bad.push('eval bloquée');break}if(!(await click('Suivant')||await click('Terminer')))break}await look('eval-fin')}
}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
