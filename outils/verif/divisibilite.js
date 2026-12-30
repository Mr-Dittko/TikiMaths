// Chapitre Multiples, diviseurs et nombres premiers : parcourt chaque page en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/divisibilite.js [dossier de captures] [largeur] [hauteur] [l1 à l4 = une leçon, x = écrans et lexique, y = séries et tests ; à lancer en parallèle] [classe]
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
 for(const w of ['multiple','diviseur','critère de divisibilité','division euclidienne','dividende','reste']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 await p.evaluate(()=>UI.go('lexique',{theme:LEXICON_THEMES.findIndex(t=>t.t==='Nombres entiers')}));await look('lexique-theme')}
// Écran Réviser : aucun nom de compétence ne dépasse de sa case
if(!lot||lot==='x'){await p.evaluate(()=>UI.go('train'));const o=await p.evaluate(()=>[...document.querySelectorAll('#app .skrow')].filter(b=>{const e=b.getBoundingClientRect().right,r=document.createRange();r.selectNodeContents(b);return [...r.getClientRects()].some(c=>c.right>e-2)}).map(b=>b.textContent));if(o.length)bad.push('Réviser : nom trop long '+o.join())}
if(!lot||lot==='y'){
 for(let r=0;r<14;r++){await p.evaluate(r=>UI.launch({serie:{id:'div',lids:CHAPTERS.div.course.filter(x=>x.level==='6e').map(x=>x.id)},back:()=>UI.go('home')}),r);for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r))break;await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of IDS)for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','div',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
