// « Travail de la classe » : préparation par le professeur (4 classes, tous les chapitres), ajout, leçon, questions, retard, fin. Usage : node outils/verif/travail.js [dossier de captures] [largeur] [hauteur]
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
const T0=new Date(2027,0,4,18).getTime();
const jour=async d=>p.evaluate(t=>{const D=window.__D||(window.__D=Date);window.Date=class extends D{constructor(...a){a.length?super(...a):super(t)}static now(){return t}}},T0+d*86400000);
const val=async(sel,v)=>p.evaluate(([s,v])=>{document.querySelector(s).value=v},[sel,v]);
const raz=async g=>{await jour(0);await p.evaluate(g=>{state=createDefaultState();state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;Storage.save();UI.go('home')},g)};
const need=async(ok,name)=>{if(!ok)bad.push(name)};
// Professeur : chaque classe, chaque chapitre
for(const g of [1,2,3,4]){await raz(g);await p.evaluate(()=>UI.go('settings'));await look('reglages');const tap=t=>p.evaluate(t=>{const b=[...document.querySelectorAll('#app button')].find(x=>x.textContent.includes(t));b&&b.click();return !!b},t);
 await need(await tap('Mode enseignant'),'entrée');await look('prof-ferme');await val('.hwin','faux');await tap('Ouvrir');await look('prof-faux');await val('.hwin','secret');await tap('Ouvrir');await look('prof-ouvert');await need(await tap('Préparer un travail'),'préparer');await look('classe'+g);
 await need(await click(['6e','5e','4e','3e'][g-1]),'classe');await look('choix-vide'+g);
 const ids=await p.evaluate(()=>CHAPTER_ORDER.filter(id=>UI.hwLessons(id,UI._mk.g).length));
 for(const id of ids){await p.evaluate(id=>UI.go('hwLessons',id),id);await look(`lecons${g}-${id}`);for(const c of ['6e','5e','4e','3e'])if(await p.evaluate(c=>{const b=[...document.querySelectorAll('#app .seg-row .choice')].find(x=>x.textContent===c);b&&b.click();return !!b},c))await look(`lecons${g}-${id}-${c}`)}
 // Les trois titres les plus longs de la classe
 await p.evaluate(()=>{const g=UI._mk.g;UI._mk.ks=CHAPTER_ORDER.flatMap(id=>UI.hwLessons(id,g).map(L=>({k:id+':'+L.id,n:L.title.length+CHAPTERS[id].title.length}))).sort((a,b)=>b.n-a.n).slice(0,3).map(x=>x.k);UI.go('hwPick')});await look('choix-plein'+g);
 await p.evaluate(()=>UI.go('hwLessons',UI._mk.ks[0].split(':')[0]));await need(await click('Valider'),'valider');await need(await click('Suivant'),'suivant');await look('date'+g);await need(await click('Choisir cette date'),'autre date');await look('date-vide');await val('.hwin','2027-02-10');await need(await click('Choisir cette date'),'autre date 2');await look('fini'+g);
 await need(await p.evaluate(()=>UI.cur==='hwDone'&&/mercredi 10 février/.test(document.body.textContent)),'date');await need(await tap('QR code'),'qr');await look('qr'+g);await p.evaluate(()=>document.querySelector('#app .top .icon-btn').click());await need(await p.evaluate(()=>UI.cur==='hwDone'),'retour du QR');await need(await click('👀'),'voir');await look('ajout-long'+g);await click('Ajouter');await look('accueil-long'+g);await p.evaluate(()=>UI.go('homework',state.homework.list[0].c));await look('travail-long'+g);
}
// Élève de 4e : code tapé, mauvais code, autre classe, deux travaux
await raz(3);const code=(ks,due,g=3)=>p.evaluate(([ks,due,g])=>Homework.encode({g,ks,due}),[ks,due,g]);
const A=await code(['trig:co1','eq:e7'],'2027-01-08'),B=await code(['pyth:py1','lit:c12','rel:r11'],'2027-01-05'),E=await code(['thales:th1'],'2027-01-12',4);
await p.evaluate(()=>UI.go('hwCode'));await val('.hwin','ABCD');await click('Voir');await look('code-faux');await val('.hwin',A.slice(0,-1)+(A.endsWith('A')?'B':'A'));await click('Voir');await look('code-faux2');
await val('.hwin',A.toLowerCase().replace(/-/g,' '));await click('Voir');await look('ajout');await click('Ajouter');await p.waitForTimeout(60);await look('accueil-1');
await p.evaluate(c=>UI.go('hwAdd',Homework.parse(c).w),A);await look('ajout-deja');await p.evaluate(c=>UI.go('hwAdd',Homework.parse(c).w),E);await look('ajout-autre-classe');
await p.evaluate(c=>UI.go('hwAdd',Homework.parse(c).w),B);await click('Ajouter');await look('accueil-2');await p.evaluate(c=>UI.go('hwAdd',Homework.parse(c).w),E);await look('ajout-plein');
// Travail A : leçon, puis questions, puis 2e leçon
const lecon=async()=>{for(let k=0;k<30&&await p.evaluate(()=>UI.cur==='courseLesson');k++)await p.evaluate(()=>{const b=[...document.querySelectorAll('#app .btn.big')].pop();b.disabled=false;b.click()})};
const serie=async(name,juste)=>{for(let s=0;s<9;s++){if(!(await p.evaluate(()=>UI.cur==='session')))return;await look(name+'-q'+(s+1));
 await p.evaluate(juste=>{const q=Session.current(),b=[...document.querySelectorAll('.choices .choice')];if(b.length)b[juste?q.answerIndex:(q.answerIndex+1)%4].click();else Session.answerTyped('x',juste)},juste);
 if(await p.evaluate(()=>!!document.querySelector('.feedback .btn')))await look(name+'-c'+(s+1));
 if(!(await click('Suivant')||await click('Continuer')||await p.evaluate(()=>{Session.next();UI.go(Session.current()?'session':'homework');return true})))bad.push(name+' bloqué')}};
await p.evaluate(()=>UI.go('home'));await need(await p.evaluate(()=>{const b=[...document.querySelectorAll('.hwcard')];b[1].click();return b.length===2}),'2 cartes');await look('travail-0');
for(let r=0;r<2;r++){await need(await click('▶'),'commencer la leçon');await lecon();await need(await p.evaluate(()=>UI.cur==='homework'),'retour au travail après la leçon');await look('travail-lu'+r);await need(await click('▶ Répondre'),'questions');await serie('q'+r,r===0);await need(await p.evaluate(()=>UI.cur==='homework'),'retour au travail après les questions');await look('travail-fait'+r);await p.evaluate(()=>UI.go('home'));await look('accueil-r'+r);await p.evaluate(c=>UI.go('homework',c),A)}
await need(await p.evaluate(()=>/Travail terminé/.test(document.body.textContent)),'terminé');
// Quitter une série revient au travail
await p.evaluate(c=>{window.confirm=()=>true;Chapters.markCourse('pyth','py1');UI.go('homework',c)},B);await click('▶');await p.evaluate(()=>document.querySelector('#app .top .icon-btn').click());await need(await p.evaluate(()=>UI.cur==='homework'),'quitter la série');
await jour(3);await p.evaluate(()=>UI.go('home'));await look('accueil-retard');await p.evaluate(c=>UI.go('homework',c),B);await look('travail-retard');
await jour(12);await p.evaluate(()=>UI.go('home'));await look('accueil-apres');await need(await p.evaluate(()=>!document.querySelector('.hwcard')&&state.homework.seen.length===5),'travail passé');
await raz(3);await p.evaluate(c=>{Homework.add(Homework.parse(c).w);UI.go('homework',Homework.active()[0].c)},A);await click('Retirer');await need(await p.evaluate(()=>UI.cur==='home'&&!state.homework.list.length),'retirer');
// Lien : app fermée (1er lancement), app ouverte, lien abîmé
const url=p.url().split('#')[0];await p.evaluate(()=>localStorage.clear());await p.goto('about:blank');await p.goto(url+'#t='+A);await p.waitForTimeout(400);await need(await p.evaluate(()=>UI.cur==='gradePick'),'lien : classe d’abord');await look('lien-classe');
await click('4e');await need(await p.evaluate(()=>UI.cur==='hwAdd'&&!location.hash.includes('t=')),'lien : travail');await look('lien-travail');await click('Ajouter');await need(await p.evaluate(()=>state.homework.list.length===1),'lien : ajouté');
await p.evaluate(c=>{location.hash='#t='+c},E);await p.waitForTimeout(150);await need(await p.evaluate(()=>UI.cur==='hwAdd'),'lien : app ouverte');await look('lien-ouvert');await p.evaluate(()=>{location.hash='#t=ABC'});await p.waitForTimeout(150);await need(await p.evaluate(()=>UI.cur==='hwCode'),'lien : abîmé');await look('lien-abime');
console.log(`${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)],[...new Set(errs)]);await b.close();srv.close()})();
