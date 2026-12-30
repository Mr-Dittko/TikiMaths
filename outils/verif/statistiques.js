// Chapitre Statistiques : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/statistiques.js [dossier de captures] [largeur] [hauteur] [l1 à l18 = une leçon, x = écrans et jeu, y = séries et tests, e = évaluations ; à lancer en parallèle] [classe : 2 = 5e, 3 = 4e (séries et évaluations de st6 à st10)]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,lot=process.argv[5],GR=+process.argv[6]||2;
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);
await p.evaluate(g=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.applySettings()},GR);
let n=0;const bad=[],seen=new Set();
const look=async name=>{n++;await p.waitForTimeout(40);const m=await p.evaluate(()=>({t:[...document.querySelectorAll('#app table,#app svg')].filter(x=>{const c=x.closest('.block,.card,section')||x.parentElement,r=x.getBoundingClientRect(),q=c.getBoundingClientRect();return r.width&&(r.right>q.right+1||r.right>innerWidth-8)}).length,h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('#app button')].filter(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.height<43.5&&!x.closest('.cloze')&&!x.closest('.sr')}).map(x=>x.textContent.slice(0,20))}));
 const ko=(m.h>1&&!/^methode/.test(name))||m.w>0||m.t>0;if(m.t)bad.push(name+' tableau trop large');if(ko)bad.push(name+' +'+m.h+'px/'+m.w);if(m.small.length)bad.push(name+' petit bouton '+m.small[0]);
 if(out&&(ko||!seen.has(name))){seen.add(name);await p.screenshot({path:path.join(out,name.replace(/[^\w-]/g,'_')+(ko?'_KO':'')+'.png')})}};
const click=async t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>!b.disabled&&!b.hidden&&b.offsetHeight&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x},t);
const choose=async ok=>p.evaluate(ok=>{const l=[...document.querySelectorAll('#app .choices .choice, #app .answer-row .choice')].filter(b=>!b.disabled&&b.offsetHeight);if(!l.length)return false;l[ok%l.length].click();return true},ok);
const L=[...Array.from({length:17},(_,i)=>['st'+(i+1)]),['stm']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.stat.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.stat.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.stat.course=l==='stm'?Object.fromEntries(CHAPTERS.stat.course.map(x=>[x.id,true])):{};UI.go('courseLesson','stat',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','stat',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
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
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','stat'],'chapitre'],[['cours','stat'],'cours'],[['manip','stat'],'manip'],[['serie','stat'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.stat.course={st1:true};UI.go(...a)},a);await look(nm)}
 // Égalise les barres : reprise d'un cube, recommencer, puis chaque manche jouée ; une erreur en manche 4
 for(let r=0;r<6;r++){await p.evaluate(()=>{if(!window.__o){window.__o=StatGames.round;StatGames.round=(...a)=>window.__t=window.__o.apply(StatGames,a)}UI.go('manipStatLevel','stat',0)});
  for(let s=0;s<8;s++){await look('jeu-'+(s+1));const guess=await p.evaluate(()=>window.__t.guess);
   if(guess){await p.evaluate(w=>{const l=[...document.querySelectorAll('#app .choices .choice')],g=window.__t.opts.indexOf(window.__t.m);l[w?(g+1)%4:g].click()},s===3);await look('jeu-'+(s+1)+(s===3?'ko':'ok'))}
   else{if(s===1){await p.evaluate(()=>{const b=[...document.querySelectorAll('#app button.lvbar')].find(x=>+x.querySelector('b').textContent);b.click()});await look('jeu-pris');await click('↺')}
    for(let k=0;k<12;k++){const go=await p.evaluate(()=>{const l=()=>[...document.querySelectorAll('#app button.lvbar')],v=l().map(x=>+x.querySelector('b').textContent);if(!v.length)return false;l()[v.findIndex(x=>x>window.__t.m)].click();l()[v.findIndex(x=>x<window.__t.m)].click();return true});if(!go)break;await look('jeu-coup')}await look('jeu-'+(s+1)+'ok')}
   if(await click('Terminer')){await look('jeu-fin');break}if(!await click('Nouvel essai')&&!await click('Manche suivante')){bad.push('jeu bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.stat.manip.m0))bad.push('jeu non gagné');
 // Trouve le milieu : une erreur de rangement et une erreur de milieu, puis toutes les manches
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__p){window.__p=StatGames.mid;StatGames.mid=(...a)=>window.__m=window.__p.apply(StatGames,a)}UI.go('manipStatMid','stat',1)});
  const tap=v=>p.evaluate(v=>{const b=[...document.querySelectorAll('#app .mcards button')].find(x=>+x.textContent===v);if(b)b.click();return !!b},v),at=i=>p.evaluate(i=>{const b=[...document.querySelectorAll('#app .mcards button')][i];if(b)b.click()},i);
  for(let s=0;s<8;s++){const t=await p.evaluate(()=>window.__m),h=Math.floor(t.n/2);await look('mid-'+t.n);await tap(t.a[t.n-1]);await look('mid-erreur-'+t.n);
   for(const v of t.a){await tap(v);await look('mid-range-'+t.n)}
   if(s===1){for(const i of t.odd?[0]:[0,1])await at(i);await look('mid-ko')}
   else{for(const i of t.odd?[h]:[h-1,h]){await at(i);await look('mid-touche-'+t.n)}if(!t.odd){await p.evaluate(()=>{[...document.querySelectorAll('#app .choices .choice')][window.__m.opts.indexOf(window.__m.m)].click()});await look('mid-ok-'+t.n)}}
   if(await click('Terminer')){await look('mid-fin');break}if(!await click('Nouvel essai')&&!await click('Manche suivante')){bad.push('mid bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.stat.manip.m1))bad.push('mid non gagné');
 // Quelle série ? : une erreur en 2e manche
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__q){window.__q=StatGames.which;StatGames.which=(...a)=>window.__w=window.__q.apply(StatGames,a)}UI.go('manipStatWhich','stat',2)});
  for(let s=0;s<8;s++){await look('serie3-'+s);await p.evaluate(w=>{[...document.querySelectorAll('#app .choices .choice')][(window.__w.right+(w?1:0))%4].click()},s===1);await look('serie3-'+s+(s===1?'ko':'ok'));if(await click('Terminer')){await look('serie3-fin');break}if(!await click('Nouvel essai')&&!await click('Manche suivante')){bad.push('serie3 bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.stat.manip.m2))bad.push('serie3 non gagné');
 for(const g of [1,2,4])for(let r=0;r<3;r++){await p.evaluate(g=>{state.settings.grade=g;UI._methodTab={stats:'train'};UI.go('method','stats')},g);await look('methode'+g)}
 for(const w of ['effectif','fréquence','moyenne','diagramme circulaire','médiane','étendue','histogramme']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 }
 if(!lot||lot==='y'){
 for(let r=0;r<(14);r++){await p.evaluate(g=>{state.settings.grade=g;UI.launch({serie:{id:'stat',lids:g>3?['st11','st12','st13','st14','st15','st16','st17']:g>2?['st6','st7','st8','st9','st10']:g>1?['st1','st2','st3','st4','st5']:['st1','st2']},back:()=>UI.go('home')})},GR);for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of GR>3?['st11','st12','st13','st14','st15','st16','st17']:GR>2?['st6','st7','st8','st9','st10']:['st1','st2','st3','st4','st5'])for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','stat',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
 }
 if(!lot||lot==='e'){
 for(let r=0;r<8;r++){const g=GR>2?3+r%2:r%2?1:2;await p.evaluate(g=>{state.settings.grade=g;UI.go('evalIntro','stat')},g);await look('eval-intro'+g);await p.evaluate(()=>{Evaluation.start('stat');UI.go('eval')});for(let s=0;s<10;s++){await look(`eval${g}-q${s+1}`);if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look(`eval${g}-r${s+1}`);if(!(await click('Question suivante')||await click('Suivant')||await click('Continuer')||await click('Voir')||await click('Terminer')||await click('Valider')))bad.push('évaluation : pas de suite')}
  await look('eval-fin'+g);await p.evaluate(()=>{const n=Chapters.rec('stat').evals.length;UI.go('evalReview','stat',n-1,0)});for(let s=0;s<10;s++){await look(`eval${g}-corr${s+1}`);if(!await click('Suivante'))break}}
 }
}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
