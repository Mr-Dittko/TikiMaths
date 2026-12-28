// Chapitre Pythagore : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/pyth.js [dossier de captures] [largeur] [hauteur] [n° de lot]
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
const L=[['py1',''],['py2',''],['py3',''],['py4',''],['py5',''],['py6',''],['py7',''],['py8',''],['py9',''],['py10',''],['py11','']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.pyth.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.pyth.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.pyth.course={};UI.go('courseLesson','pyth',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','pyth',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
   if(t==='steps')for(let s=0;s<4&&await click('Étape suivante');s++)await look(`${l}-p${i+1}-${t}-et${s+2}`);
   if(t==='quiz'||t==='try')for(let s=0;s<14;s++){
     let did=await choose(rep+s+1);
     if(!did){const typed=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')].filter(x=>!x.disabled&&x.offsetHeight);if(f.length){f.forEach((x,k)=>{x.value='1'+k;x.dispatchEvent(new Event('input'))});return true}const k=[...document.querySelectorAll('#app .wpad .choice')].find(b=>b.textContent.trim()==='9'&&!b.disabled&&b.offsetHeight);if(k){k.click();k.click();return true}return false});did=typed;}
     if(did)await look(`${l}-p${i+1}-${t}-r${s}a`);
     if(await click('Valider')){await look(`${l}-p${i+1}-${t}-r${s}b`);did=true}
     if(await click('Question suivante')||await click('Étape suivante')){await look(`${l}-p${i+1}-${t}-r${s}c`);did=true}
     if(!did)break}
  }}}
// évaluations : une fois tout faux (corrections longues), puis tout juste
if(!lot||lot==='ev')for(const g of [2,3,4])for(let r=0;r<(g===2?1:5);r++){await p.evaluate(g=>{state.settings.grade=g;state.chapters.pyth.evals=[];UI.go('evalIntro','pyth')},g);await look('ev'+g+'-intro');await click('Commencer');
 for(let s=0;s<10;s++){await look(`ev${g}-q${s+1}`);await p.evaluate(r=>{const a=Evaluation.question().answerIndex,b=[...document.querySelectorAll('.choices .choice')];b[r===4?a:(a+1+r%3)%4].click()},r);await look(`ev${g}-q${s+1}-r`);if(!(await click('Suivant')||await click('Terminer'))){bad.push('évaluation bloquée');break}}
 await look(`ev${g}-note${r===4?'-juste':''}`);const e=await p.evaluate(()=>state.chapters.pyth.evals.map(x=>[x.ok,x.total,x.passed])[0]);if(!e||e[1]!==10||e[0]!==(r===4?10:0)||e[2]!==(r===4))bad.push('note '+JSON.stringify(e));
 for(let k=0;k<10;k++){await p.evaluate(k=>UI.go('evalReview','pyth',0,k,true),k);await look(`ev${g}-corr${k+1}${r===4?'-juste':''}`)}}
if(!lot||lot==='lex')for(const w of await p.evaluate(()=>LEXICON.filter(c=>c.l.startsWith('py')).map(c=>c.w))){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lex-'+w)}
if(!lot||lot==='lex'){await p.evaluate(()=>UI.go('lexique',{theme:LEXICON_THEMES.length-1}));await look('lex-theme');await p.evaluate(()=>UI.go('lexique',{}));await look('lex-accueil')}
if(!lot||lot[0]==='x'){
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','pyth'],'chapitre'],[['cours','pyth'],'cours'],[['manip','pyth'],'manip'],[['courseLesson','pyth','pym',0],'memo'],[['courseLesson','pyth','pym',1],'memo2'],[['courseLesson','pyth','pym',2],'memo3'],[['serie','pyth'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.pyth.course={py1:true,py2:true,py3:true,py4:true,py5:true,py6:true,py7:true,py8:true,py9:true,py10:true,py11:true};UI.go(...a)},a);await look(nm)}
 // jeu : le doigt touche le vrai dessin (milieu d'un côté), une erreur de temps en temps, puis 10 réussites
 let wrongTouch=0;await p.evaluate(()=>UI.go('manipPythHyp','pyth',0));await look('jeu');
 for(let s=0;s<22;s++){const side=s%4===1&&s<9?1:0;
  const q=await p.evaluate(side=>{const v=document.querySelector('.pygame svg'),b=v.getBoundingClientRect(),t=[...v.querySelectorAll('.pyn')].map(e=>e.textContent),d=v.querySelector('.pyt').getAttribute('d').match(/-?[\d.]+/g).map(Number),P=[[d[0],d[1]],[d[2],d[3]],[d[4],d[5]]],[a,c]=side?[0,1]:[1,2],pt=v.createSVGPoint();pt.x=(P[a][0]+P[c][0])/2;pt.y=(P[a][1]+P[c][1])/2;const r=pt.matrixTransform(v.getScreenCTM());return [r.x,r.y,t.join('')]},side);
  await p.mouse.click(q[0],q[1]);await look('jeu-'+(side?'faux':'juste'));const cls=await p.evaluate(()=>(document.querySelector('.msg')||{}).className||'');if(!cls.includes(side?'ko':'ok'))wrongTouch++;
  if(await click('Terminer')){await look('jeu-fin');break}if(!await click('Triangle suivant')){bad.push('jeu bloqué');break}}
 if(wrongTouch)bad.push('jeu : toucher mal reconnu ×'+wrongTouch);if(!await p.evaluate(()=>state.chapters.pyth.manip.m0))bad.push('jeu non gagné');
 for(let r=0;r<4;r++){await p.evaluate(()=>UI.go('manipPythSort','pyth',1));for(let s=0;s<12;s++){await look('tri');const c=await p.evaluate(ok=>{const b=[...document.querySelectorAll('.pysort .choice')];if(!b.length)return 0;const three=(document.querySelector('.pycard').textContent.match(/\d+(,\d+)?\sc?m/g)||[]).length>=3;b[(three?1:0)^(ok?0:1)].click();return 1},r%2===0||s>4);if(!c)break;await look('tri-r');if(!(await click('Carte suivante')||await click('Voir le résultat')))break}await look(r%2?'tri-perdu':'tri-gagne')}
 if(!await p.evaluate(()=>state.chapters.pyth.manip.m1))bad.push('tri non gagné');
 for(let r=0;r<4;r++){await p.evaluate(()=>{state.settings.grade=3;UI.launch({serie:{id:'pyth',lids:['py1','py2','py3','py4','py5','py6','py7','py8','py9','py10','py11']},back:()=>UI.go('home')})});for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of ['py1','py2','py3','py4','py5','py6','py7','py8','py9','py10','py11'])for(let r=0;r<3;r++){await p.evaluate(l=>UI.go('placement','pyth',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
}
// « Addition ou soustraction ? » : tout juste, tout faux (les carrés reviennent), alterné
if(!lot||lot==='ops'){await p.evaluate(()=>UI.go('manip','pyth'));await look('ops-menu');for(let r=0;r<9;r++){await p.evaluate(()=>{const f=PythGames.opDeck;if(!window.opF){window.opF=f;PythGames.opDeck=function(){return window.opD=f.call(PythGames)}}UI.go('manipPythOps','pyth',2)});
 for(let s=0;s<10;s++){await look(`ops-c${s+1}`);const ok=r%3===0||(r%3===2&&s%2===0);await p.evaluate(([s,ok])=>{const a=window.opD[s].k==='A'?0:1;document.querySelectorAll('.pysort .choice')[ok?a:1-a].click()},[s,ok]);await look(`ops-c${s+1}-${ok?'juste':'faux'}`);if(!(await click('Carte suivante')||await click('Voir le résultat'))){bad.push('opérations bloqué');break}}
 await look(r%3?'ops-perdu':'ops-gagne');if(r===0&&!await p.evaluate(()=>state.chapters.pyth.manip.m2))bad.push('opérations non gagné')}}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
