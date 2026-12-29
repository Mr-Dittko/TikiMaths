// Chapitre Fonctions : parcourt chaque page à 360 × 740 en se trompant exprès, signale tout écran qui dépasse. Usage : node outils/verif/fonctions.js [dossier de captures] [largeur] [hauteur] [l1 à l19 = une leçon, x = écrans et jeu, y = séries et tests, e = évaluations ; à lancer en parallèle] [classe : 3 = 4e, 4 = 3e]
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
const L=[['fn1'],['fn2'],['fn3'],['fn4'],['fn5'],['fn6'],['fn7'],['fn8'],['fn9'],['fn10'],['fn11'],['fn12'],['fn13'],['fn14'],['fn15'],['fn16'],['fn17'],['fn18'],['fnm']].filter((_,i)=>!lot||lot==='l'+(i+1));
for(const [l] of (lot&&!/^l\d+/.test(lot))?[]:L){const N=await p.evaluate(l=>CHAPTERS.fonc.course.find(x=>x.id===l).pages.length,l);
 for(let i=0;i<N;i++){const t=await p.evaluate(([l,i])=>CHAPTERS.fonc.course.find(x=>x.id===l).pages[i].t,[l,i]);
  for(let rep=0;rep<(t==='try'?12:1);rep++){
   await p.evaluate(([l,i])=>{state.chapters.fonc.course=l==='fnm'?Object.fromEntries(CHAPTERS.fonc.course.map(x=>[x.id,true])):{};UI.go('courseLesson','fonc',l,i)},[l,i]);await look(`${l}-p${i+1}-${t}`);
   if(t==='text'||t==='cahier')for(let s=1;s<4;s++){const ok=await p.evaluate(()=>{const e=UI._chunks&&Object.keys(UI._chunks).length;return !!e});if(!ok)break;const c=await p.evaluate(([l,i,s])=>{const k=Object.keys(UI._chunks).find(k=>k.startsWith(l+'.'+i+'.'));if(!k||s>=UI._chunks[k].length)return false;UI.go('courseLesson','fonc',l,i,s);return true},[l,i,s]);if(!c)break;await look(`${l}-p${i+1}-${t}-suite${s}`)}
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
 for(const [a,nm] of [[['chapters'],'chapitres'],[['chapter','fonc'],'chapitre'],[['cours','fonc'],'cours'],[['manip','fonc'],'manip'],[['serie','fonc'],'serie'],[['train'],'reviser'],[['home'],'accueil']]){await p.evaluate(a=>{state.chapters.fonc.course={fn1:true};UI.go(...a)},a);await look(nm)}
 // Machine à nombres : une erreur au début de chaque partie, puis des réussites
 for(let r=0;r<5;r++){await p.evaluate(()=>{if(!window.__o){window.__o=FoncGames.mission;FoncGames.mission=t=>window.__t=window.__o.call(FoncGames,t)}UI.go('manipFoncMachine','fonc',0)});
  for(let s=0;s<14;s++){await look('jeu');for(let e=0;e<=(s+r)%3;e++){await p.evaluate(e=>[...document.querySelectorAll('#app .g-row .choice')][e].click(),e);await look('jeu-essai'+(e+1))}
   if((s+r)%3<2){if(!await click('Je connais'))bad.push('jeu : bouton absent');await look('jeu-choix')}
   await p.evaluate(w=>{const g=window.__t.list.findIndex(x=>x.s===window.__t.good.s);document.querySelectorAll('#app .choices .choice')[w?(g+1)%4:g].click()},!s);await look('jeu-r'+(s?'ok':'ko'));
   if(await click('Terminer')){await look('jeu-fin');break}if(!await click('Nouvelle machine')&&!await click('Machine suivante')){bad.push('jeu bloqué');break}}}
 if(!await p.evaluate(()=>state.chapters.fonc.manip.m0))bad.push('jeu non gagné');
 // Fiches du lexique
 // Image ou antécédent ? : une partie ratée, puis une partie gagnée
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__d){window.__d=FoncGames.iaDeck;FoncGames.iaDeck=()=>window.__k=window.__d.call(FoncGames)}UI.go('manipFoncIa','fonc',1)});
  for(let s=0;s<10;s++){await look('ia-'+(s+1));await p.evaluate(([s,w])=>{const i=window.__k[s].k==='I'?0:1;document.querySelectorAll('#app .pysort .choice')[w?1-i:i].click()},[s,!(r%2)]);await look('ia-'+(s+1)+(r%2?'ok':'ko'));if(!await click('Carte suivante')&&!await click('Voir le résultat'))bad.push('ia bloqué')}await look('ia-fin'+r%2)}
 if(!await p.evaluate(()=>state.chapters.fonc.manip.m1))bad.push('ia non gagné');
 // À chaque droite sa fonction
 for(let r=0;r<4;r++){await p.evaluate(()=>{if(!window.__e){window.__e=FoncGames.lineDeck;FoncGames.lineDeck=()=>window.__k=window.__e.call(FoncGames)}UI.go('manipFoncLine','fonc',2)});
  for(let s=0;s<10;s++){await look('dr-'+(s+1));await p.evaluate(([s,w])=>{const i=+window.__k[s].k;document.querySelectorAll('#app .pysort .choice')[w?(i+1)%3:i].click()},[s,!(r%2)]);await look('dr-'+(s+1)+(r%2?'ok':'ko'));if(!await click('Carte suivante')&&!await click('Voir le résultat'))bad.push('droites bloqué')}await look('dr-fin'+r%2)}
 if(!await p.evaluate(()=>state.chapters.fonc.manip.m2))bad.push('droites non gagné');
 for(const w of ['fonction affine','coefficient directeur','ordonnée à l’origine','fonction','en fonction de','tableau de valeurs','représentation graphique','modéliser','tableur']){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('lexique-'+w)}
 }
 if(!lot||lot==='y'){
 for(let r=0;r<(GR>3?14:6);r++){await p.evaluate(g=>{state.settings.grade=g;UI.launch({serie:{id:'fonc',lids:g>3?['fn5','fn6','fn7','fn8','fn9','fn10','fn11','fn12','fn13','fn14','fn15','fn16','fn17','fn18']:['fn1','fn2','fn3','fn4']},back:()=>UI.go('home')})},GR);for(let s=0;s<10;s++){await look(`serie-q${s+1}`);if(!await choose(r)){const f=await p.evaluate(()=>{const f=[...document.querySelectorAll('#app input')];f.forEach(x=>{x.value='1';x.dispatchEvent(new Event('input'))});return f.length});if(!f||!await click('Valider'))break}await look(`serie-r${s+1}`);if(!(await click('Continuer')||await click('Suivant')||await click('Question suivante')||await click('Voir')))break}}
 for(const l of GR>3?['fn5','fn6','fn7','fn8','fn9','fn10','fn11','fn12','fn13','fn14','fn15','fn16','fn17','fn18']:['fn1','fn2','fn3','fn4'])for(let r=0;r<6;r++){await p.evaluate(l=>UI.go('placement','fonc',l),l);await look('test-'+l);await choose(r);await look('test-'+l+'-r')}
 }
 if(!lot||lot==='e'){
 for(let r=0;r<8;r++){const g=r%2?4:3;await p.evaluate(g=>{state.settings.grade=g;UI.go('evalIntro','fonc')},g);await look('eval-intro'+g);await p.evaluate(()=>{Evaluation.start('fonc');UI.go('eval')});for(let s=0;s<10;s++){await look(`eval${g}-q${s+1}`);if(!await choose(r+s)){bad.push('évaluation bloquée');break}await look(`eval${g}-r${s+1}`);if(!(await click('Question suivante')||await click('Suivant')||await click('Continuer')||await click('Voir')||await click('Terminer')||await click('Valider')))bad.push('évaluation : pas de suite')}
  await look('eval-fin'+g);await p.evaluate(()=>{const n=Chapters.rec('fonc').evals.length;UI.go('evalReview','fonc',n-1,0)});for(let s=0;s<10;s++){await look(`eval${g}-corr${s+1}`);if(!await click('Suivante'))break}}
 }
}
console.log(`${lot||'tout'} : ${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)].slice(0,25),errs.slice(0,3));await b.close();srv.close()})();
