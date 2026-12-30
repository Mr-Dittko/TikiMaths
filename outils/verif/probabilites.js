// Chapitre Probabilités : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/probabilites.js [dossier de captures] [largeur] [hauteur] [l1 à l19 = une leçon, l20 = fiche mémo, x = écrans, lexique et fiche de méthode, j = « Place l’évènement », b = « Compose le sac », c = « La course des sommes », y = séries et tests, e = évaluation ; à lancer en parallèle] [classe]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5],GR=+process.argv[6]||1;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(g=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.applySettings()},GR);
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(40);const m=await p.evaluate(()=>({t:[...document.querySelectorAll('#app table,#app svg')].filter(x=>{const c=x.closest('.block,.card,section')||x.parentElement,r=x.getBoundingClientRect(),q=c.getBoundingClientRect();return r.width&&(r.right>q.right+1||r.right>innerWidth-8)}).length,h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button,#app .pltap')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 if(/^pb3-p7/.test(name)&&await p.evaluate(()=>[...document.querySelectorAll('#app .wpad .choice')].some(x=>!x.disabled&&x.offsetHeight)&&/Combien/.test(document.querySelector('#app').innerText)&&![...document.querySelectorAll('#app table')].some(x=>x.offsetHeight)))bad.push(name+' tableau caché');
 if(/-p7-try/.test(name)&&await p.evaluate(()=>{const v=x=>x&&x.offsetHeight,t=x=>x.textContent.trim(),q=[...document.querySelectorAll('#app .prompt')].find(v),b=q&&q.querySelector('strong');return [...document.querySelectorAll('#app .choice')].some(x=>!x.disabled&&v(x))&&!document.querySelector('.feedback')?.innerText&&b&&t(q)===t(b)}))bad.push(name+' énoncé caché');
 const ko=(m.h>1&&!/^methode/.test(name))||m.w>0||m.t>0;if(m.t)bad.push(name+' dessin trop large');if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const IDS=await p.evaluate(()=>CHAPTERS.proba.course.map(x=>x.id)),L=IDS.filter((_,i)=>!lot||lot==='l'+(i+1));
for(const l of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.proba.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.proba.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.proba.course=l==='pbm'?Object.fromEntries(CHAPTERS.proba.course.map(x=>[x.id,true])):{};UI.go('courseLesson','proba',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks||{}).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','proba',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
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
 for(const g of [1,2,3,4])for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','proba'],'chapitre'],[['cours','proba'],'cours'],[['manip','proba'],'manip'],[['serie','proba'],'serie'],[['train'],'reviser'],[['home'],'accueil'],[['lexique',{}],'lexique']]){await p.evaluate(([a,g])=>{state.settings.grade=g;state.lastChapter='proba';state.chapters.proba.course={pb1:true};UI.go(...a)},[a,g]);await look(nm+g)}
 for(const g of [1,3,4])for(let r=0;r<4;r++){await p.evaluate(g=>{state.settings.grade=g;UI._methodTab={proba:'train'};UI.go('method','proba')},g);await look('methode'+g)}
 for(const w of ['probabilité','hasard','expérience aléatoire','issue','évènement','équiprobabilité','fréquence','évènement contraire','tableau à double entrée','simulation']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 await p.evaluate(()=>UI.go('lexique',{theme:LEXICON_THEMES.length-1}));await look('lexique-theme')}
// Jeu : segment touché à l'écran (vrai toucher), flèches, une erreur, puis jusqu'à la victoire
if(!lot||lot==='j'){for(let r=0;r<8;r++){await p.evaluate(()=>{state.chapters.proba.manip={};if(!window.__o){window.__o=ProbaGames.situation;ProbaGames.situation=(...a)=>window.__s=window.__o.apply(ProbaGames,a)}UI.go('manipProbaPlace','proba',0)});let end=false;
  for(let s=0;s<14&&!end;s++){const v=await p.evaluate(k=>{const e=window.__s.ev[k];return {at:e.at,div:window.__s.div}},s%3);const wrong=s===2||s===7,aim=wrong?(v.at+1)%(v.div+1):v.at;await look('jeu-'+s);
   const box=await p.evaluate(()=>{const r=document.querySelector('#app .pltap svg').getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
   if(s%2){await p.mouse.click(box.x+box.w*(26+268*aim/v.div)/320+3,box.y+box.h/2)}else{for(let k=0;k<=aim;k++)await click('▶')}
   await look('jeu-place-'+s);const got=await p.evaluate(()=>+document.querySelector('#app .pltap').getAttribute('aria-valuenow'));if(got!==aim)bad.push(`jeu : touché ${got}, attendu ${aim}`);
   await click('Valider');await look('jeu-'+(wrong?'ko':'ok')+s);if((await p.evaluate(()=>!!document.querySelector('#app .msg.ok')))===wrong)bad.push('jeu : verdict faux');
   if(await click('Terminer')){await look('jeu-fin');end=true}else if(!await click('Évènement suivant')&&!await click('Nouvelle situation')){bad.push('jeu bloqué');break}}
  if(!await p.evaluate(()=>state.chapters.proba.manip.m0))bad.push('jeu non gagné')}}
// « Compose le sac » : vraies touches ; une erreur à la 2e et à la 5e manche, puis jusqu'à la victoire
if(!lot||lot==='b'){for(let r=0;r<8;r++){await p.evaluate(()=>{state.chapters.proba.manip={};if(!window.__b){window.__b=ProbaGames.bagRound;ProbaGames.bagRound=(...a)=>window.__t=window.__b.apply(ProbaGames,a)}UI.go('manipProbaBag','proba',1)});let end=false;
  for(let s=0;s<9&&!end;s++){await look('sac-'+s);const t=await p.evaluate(()=>window.__t),bad1=s===1||s===5;let at=0;const B=p.locator('#app .pbag button');
   for(let w=0;w<t.want.length;w++)for(let k=0;k<t.want[w].k+(bad1&&w===0?1:0);k++){for(let c=0;c<=w;c++)await B.nth(at).click();at++}
   await look('sac-pose-'+s);await click('Valider');await look('sac-'+(bad1?'ko':'ok')+s);if((await p.evaluate(()=>!!document.querySelector('#app .msg.ok')))===bad1)bad.push('sac : verdict faux');
   if(await click('Terminer')){await look('sac-fin');end=true}else if(!await click('Sac suivant')&&!await click('Nouvel essai')){bad.push('sac bloqué');break}}
  if(!await p.evaluate(()=>state.chapters.proba.manip.m1))bad.push('sac non gagné')}}
if(!lot||lot==='e'){for(let r=0;r<12;r++){await p.evaluate(r=>{state.settings.grade=1+r%4;UI.go('evalIntro','proba')},r);await look('eval-intro'+(1+r%4));await click('Commencer');for(let s=0;s<10;s++){await look('eval-q'+(s+1));if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look('eval-r'+(s+1));if(!(await click('Question suivante')||await click('Suivant')||await click('Suivante')||await click('Terminer')||await click('Voir')))break}n++}}
if(!lot||lot==='y'){
 for(let r=0;r<14;r++){await p.evaluate(()=>UI.launch({serie:{id:'proba',lids:CHAPTERS.proba.course.filter(x=>x.level==='3e').map(x=>x.id)},back:()=>UI.go('home')}));for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r))break;await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of IDS.slice(11,19))for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','proba',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}}
if(!lot||lot==='c'){const tap=async t=>p.evaluate(t=>{const b=[...document.querySelectorAll('#app button')].find(x=>x.textContent===t&&!x.disabled&&x.offsetHeight);if(b)b.click();return !!b},t);
 for(let r=0;r<6;r++){await p.evaluate(()=>{state.chapters.proba.manip={};UI.go('manipProbaRace','proba',2)});let won=0;
  for(let i=0;i<9&&won<3;i++){await look('course-choix');const k=await p.evaluate(r=>{const l=[...document.querySelectorAll('.rpick button')],b=l[r%l.length];b.click();return b.textContent},r*3+i);await look('course-piste');await tap('1 lancer');await look('course-1');await tap('10 lancers');await look('course-10');await tap('Arrivée');await look('course-fin');if(!await tap('Comprendre avec le tableau')){bad.push('course bloquée');break}await look('course-question');
   const v=await p.evaluate(k=>String([...document.querySelectorAll('table.dbl td')].filter(x=>x.textContent===k).length),k),l=await p.evaluate(()=>[...document.querySelectorAll('.choices button')].map(x=>x.textContent)),ok=i%3!==1;if(!l.includes(v))bad.push('course sans bonne réponse '+k);await tap(ok?v:l.find(x=>x!==v));await look(ok?'course-juste':'course-faux');if(ok)won++;await tap(ok?(won===3?'Terminer':'Course suivante'):'Nouvel essai')}
  await look('course-gagnee');if(!await p.evaluate(()=>state.chapters.proba.manip.m2))bad.push('course non gagnée')}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
