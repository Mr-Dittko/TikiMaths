// Chapitre Équations : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/eq.js [dossier de captures] [largeur] [hauteur] [n° de lot]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5];
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(()=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=2;UI.applySettings()});
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(15);const m=await p.evaluate(()=>({h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')}).map(x=>x.textContent.slice(0,20))}));
 const ko=m.h>1||m.w>0;if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const L=[['e1',''],['e2',''],['e3',''],['e4',''],['e5',''],['e6',''],['e7',''],['e8',''],['e9',''],['e10',''],['e11',''],['e12',''],['e13',''],['e14',''],['e15',''],['e16',''],['e17',''],['e18','']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&lot[0]!=='l')?[]:L){const N=await p.evaluate(l=>CHAPTERS.eq.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.eq.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.eq.course={};UI.go('courseLesson','eq',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','eq',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
   if(t==='steps')for(let s=0;s<4&&await click('Étape suivante');s++)await look(`${l}-p${i+1}-${t}-et${s+2}`);
   if(t==='quiz'||t==='try')for(let s=0;s<14;s++){
     let did=await choose(rep+s+1);
     if(!did){const typed=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')].filter(x=>!x.disabled&&x.offsetHeight);if(f.length){f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return true}const k=[...document.querySelectorAll('#app .wpad .choice')].find(b=>b.textContent.trim()==='9'&&!b.disabled&&b.offsetHeight);if(k){k.click();k.click();return true}return false});did=typed;}
     if(did)await look(`${l}-p${i+1}-${t}-r${s}a`);
     if(await click('Valider')){await look(`${l}-p${i+1}-${t}-r${s}b`);did=true}
     if(await click('Question suivante')||await click('Étape suivante')){await look(`${l}-p${i+1}-${t}-r${s}c`);did=true}
     if(!did)break}
  }}}
if(!lot||lot[0]==='x'){
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','eq'],'chapitre'],[['cours','eq'],'cours'],[['manip','eq'],'manip'],[['courseLesson','eq','em',0],'memo'],[['courseLesson','eq','em',1],'memo4'],[['courseLesson','eq','em',2],'memo3'],[['serie','eq'],'serie'],[['evalIntro','eq'],'evalintro'],[['train'],'reviser'],[['home'],'accueil'],[['chaptersx'],'']])if(nm){await p.evaluate(a=>{state.chapters.eq.course={e1:true,e2:true,e3:true,e4:true,e5:true,e6:true,e7:true,e8:true,e9:true,e10:true,e11:true,e12:true,e13:true,e14:true,e15:true,e16:true,e17:true,e18:true};UI.go(...a)},a);await look(nm)}
 for(let r=0;r<4;r++){await p.evaluate(()=>UI.go('manipEqSecret','eq',0));await look('jeu');
  for(let s=0;s<30;s++){const k=await p.evaluate(ok=>{const c=[...document.querySelectorAll('#app .choices .choice')];if(!c.length)return 0;const say=document.querySelector('.eqsay .prompt').textContent,cells=[...document.querySelectorAll('.eqo')],vals=[...document.querySelectorAll('.eqv')];let l=vals.findIndex(v=>!v.classList.contains('unk'));const o=cells[l-1].textContent,inv={'+':'−','−':'+','×':'÷','÷':'×'}[o[0]]+o.slice(1);(ok?c.find(x=>x.textContent===inv):c.find(x=>x.textContent!==inv)).click();return 1},s%4!==3||r>1);await look('jeu-'+(k?'choix':'suite')+(s%4));if(!k&&!(await click('Énigme suivante')||await click('Nouvelle énigme')||await click('Terminer')))break}}
 // évaluations et séries : chaque modèle, avec dessin et correction
 for(const g of [1,2,3,4].filter(g=>lot!=='x1'&&lot!=='x2'||(lot==='x1'?g<3:g>2)))for(let r=0;r<4;r++){await p.evaluate(g=>{state.settings.grade=g},g);
  await p.evaluate(g=>UI.go('serie','eq'),g);
  await p.evaluate(()=>UI.go('evalIntro','eq'));await click('Commencer');for(let s=0;s<12;s++){await look(`eval${g}-q${s+1}`);if(!await choose(r))break;if(!(await click('Suivant')||await click('Suivante')))await click('Terminer')}}
 for(const g of [1,2,3,4].filter(g=>lot!=='x1'&&lot!=='x2'||(lot==='x1'?g<3:g>2)))for(let r=0;r<3;r++){await p.evaluate(g=>{state.settings.grade=g;UI.launch({serie:{id:'eq',lids:g===1?['e1','e2']:g===2?['e3','e4','e5']:g===3?['e6','e7','e8','e9','e10','e11','e12']:['e13','e14','e15','e16','e17','e18']},back:()=>UI.go('home')})},g);for(let s=0;s<10;s++){await look(`serie${g}-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie${g}-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of Array.from({length:18},(_,i)=>'e'+(i+1)))for(let r=0;r<3;r++){await p.evaluate(l=>UI.go('placement','eq',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
