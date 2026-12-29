// Chapitre Trigonométrie : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/trigo.js [dossier de captures] [largeur] [hauteur] [l1 à l14 = une leçon (l13 = fiche mémo, l14 = co13), x = écrans, jeux et calculatrice, y = séries et tests, e = évaluations ; à lancer en parallèle] [classe : 3 = 4e, 4 = 3e]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5],GR=+process.argv[6]||3;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(g=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.applySettings()},GR);
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(40);const m=await p.evaluate(()=>({h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 const ko=m.h>1||m.w>0;if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const L=[['co1'],['co2'],['co3'],['co4'],['co5'],['co6'],['co7'],['co8'],['co9'],['co10'],['co11'],['co12'],['com'],['co13']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.trig.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.trig.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.trig.course=l==='com'?Object.fromEntries(CHAPTERS.trig.course.map(x=>[x.id,true])):{};UI.go('courseLesson','trig',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','trig',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
   if(t==='steps')for(let s=0;s<4&&await click('Étape suivante');s++)await look(`${l}-p${i+1}-${t}-et${s+2}`);
   if(t==='quiz'||t==='try')for(let s=0;s<14;s++){
     let did=await choose(rep+s+1);
     if(!did){const typed=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')].filter(x=>!x.disabled&&x.offsetHeight);if(f.length){f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return true}const k=[...document.querySelectorAll('#app .wpad .choice')].find(b=>b.textContent.trim()==='9'&&!b.disabled&&b.offsetHeight);if(k){k.click();k.click();return true}return false});did=typed;}
     if(did)await look(`${l}-p${i+1}-${t}-r${s}a`);
     if(await click('Valider')){await look(`${l}-p${i+1}-${t}-r${s}b`);did=true}
     if(await click('Question suivante')||await click('Étape suivante')){await look(`${l}-p${i+1}-${t}-r${s}c`);did=true}
     if(!did)break}
  }}}
if(!lot||/^[xye]$/.test(lot)){
 if(!lot||lot==='x'){
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','trig'],'chapitre'],[['cours','trig'],'cours'],[['manip','trig'],'manip'],[['serie','trig'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.trig.course={co1:true};UI.go(...a)},a);await look(nm)}
 // Jeu : une erreur sur quatre au début, puis dix réussites de suite
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__o){window.__o=TrigGames.tri;TrigGames.tri=t=>window.__t=window.__o.call(TrigGames,t)}UI.go('manipTrigAdj','trig',0)});
  for(let s=0;s<40;s++){await look('jeu');await p.evaluate(w=>{const g=TrigGames.good(window.__t),n=PythGames.name(window.__t,w?(g+1)%3:g);[...document.querySelectorAll('#app button')].find(b=>b.textContent.trim()===n).click()},s<12&&(s+r)%4===0);
   await look('jeu-r'+(s%8));
   if(await click('Terminer')){await look('jeu-fin');break}if(!await click('Triangle suivant')&&!await click('Continuer')&&!await click('Suivant')){bad.push('jeu bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.trig.manip.m0))bad.push('jeu non gagné');
 // « Multiplier ou diviser ? » : une partie perdue, puis des parties gagnées
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__d){window.__d=TrigGames.opDeck;TrigGames.opDeck=()=>window.__deck=window.__d.call(TrigGames)}UI.go('manipTrigOp','trig',1)});for(let s=0;s<10;s++){await look('op-c'+(s+1));await p.evaluate(([s,w])=>{const k=window.__deck[s].k==='M'?0:1;document.querySelectorAll('#app .pysort .choice')[w?1-k:k].click()},[s,!r&&s%3===0]);await look('op-r'+(s+1));if(!(await click('Carte suivante')||await click('Voir le résultat')))bad.push('cartes bloquées')}await look('op-fin'+(r?'':'-perdu'))}
 if(!await p.evaluate(()=>state.chapters.trig.manip.m1))bad.push('jeu 2 non gagné');
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__s){window.__s=TrigGames.sctDeck;TrigGames.sctDeck=()=>window.__deck=window.__s.call(TrigGames)}UI.go('manipTrigSct','trig',2)});for(let s=0;s<10;s++){await look('sct-c'+(s+1));await p.evaluate(([s,w])=>{const k=['cos','sin','tan'].indexOf(window.__deck[s].k);document.querySelectorAll('#app .pysort .choice')[w?(k+1)%3:k].click()},[s,!r&&s%3===0]);await look('sct-r'+(s+1));if(!(await click('Carte suivante')||await click('Voir le résultat')))bad.push('cartes bloquées')}await look('sct-fin'+(r?'':'-perdu'))}
 if(!await p.evaluate(()=>state.chapters.trig.manip.m2))bad.push('jeu 3 non gagné');
 // Calculatrice ouverte : la question reste entière au-dessus du panneau
 for(const [a,nm] of [[['courseLesson','trig','co3',5],'co3'],[['courseLesson','trig','co4',5],'co4'],[['courseLesson','trig','co6',5],'co6'],[['courseLesson','trig','co8',5],'co8'],[['courseLesson','trig','co10',5],'co10'],[['courseLesson','trig','co11',5],'co11'],[['courseLesson','trig','co12',5],'co12']]){for(let r=0;r<6;r++){const ks=['cos⁻¹','5','÷','8','='];await p.evaluate(([,,l])=>UI.go('courseLesson','trig',l,CHAPTERS.trig.course.find(x=>x.id===l).pages.findIndex(x=>x.t==='try')),a);await click('🧮');for(const k of ks)await p.evaluate(k=>[...document.querySelectorAll('.calckey')].find(b=>b.textContent===k).click(),k);
  const m=await p.evaluate(()=>{const c=document.querySelector('.calc').getBoundingClientRect(),q=document.querySelector('#app .prompt').getBoundingClientRect(),g=document.querySelector('#app svg'),f=g?g.getBoundingClientRect().bottom:0;return {over:Math.round(Math.max(q.bottom,f)-c.top),out:document.querySelector('.calcout').textContent,small:[...document.querySelectorAll('.calc button')].some(b=>b.getBoundingClientRect().height<43.5),h:c.height}});if(m.over>0)bad.push(`calculatrice cache la question ${nm} de ${m.over}px`);if(m.small)bad.push('petite touche');if(m.out!=='= 51,31781255')bad.push('calcul '+m.out);if(out&&r<2)await p.screenshot({path:path.join(out,`calc-${nm}-${r}.png`)});await p.evaluate(()=>UI.closeCalc())}}
 }
 if(!lot||lot==='y'){
 for(let r=0;r<6;r++){await p.evaluate(()=>{state.settings.grade=4;UI.launch({serie:{id:'trig',lids:['co9','co10','co11','co12']},back:()=>UI.go('home')})});for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of ['co1','co2','co3','co4','co5','co6','co7','co8','co9','co10','co11','co12','co13'])for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','trig',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
 }
 if(!lot||lot==='e'){
 for(let r=0;r<8;r++){const g=r%2?4:3;await p.evaluate(g=>{state.settings.grade=g;UI.go('evalIntro','trig')},g);await look('eval-intro'+g);await p.evaluate(()=>{Evaluation.start('trig');UI.go('eval')});for(let s=0;s<10;s++){await look(`eval${g}-q${s+1}`);if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look(`eval${g}-r${s+1}`);if(!(await click('Question suivante')||await click('Suivant')||await click('Continuer')||await click('Voir')||await click('Terminer')||await click('Valider')))bad.push('évaluation : pas de suite')}
  await look('eval-fin'+g);await p.evaluate(()=>{const n=Chapters.rec('trig').evals.length;UI.go('evalReview','trig',n-1,0)});for(let s=0;s<10;s++){await look(`eval${g}-corr${s+1}`);if(!await click('Suivante'))break}}
 }
}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
