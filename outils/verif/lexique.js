// Lexique : affiche chaque fiche, recherche, thèmes, et signale les écrans qui dépassent. Usage : node outils/verif/lexique.js [captures] [largeur] [hauteur]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,H=+process.argv[4]||740,mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),errs=[],bad=[];p.on('pageerror',e=>errs.push(e.message));let n=0;
await p.goto('http://localhost:'+srv.address().port);await p.evaluate(()=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=4;UI.applySettings();UI.go('home')});await p.waitForTimeout(200);
const look=async name=>{n++;await p.waitForTimeout(out?350:20);const m=await p.evaluate(()=>{const e=document.documentElement;return {h:e.scrollHeight-innerHeight,w:e.scrollWidth-innerWidth,s:[...document.querySelectorAll('#app button,#app input')].filter(x=>x.offsetHeight&&(x.offsetHeight<44||x.offsetWidth<44)).map(x=>x.textContent)}});if(m.h>1||m.w>1||m.s.length)bad.push([name,m]);if(out)await p.screenshot({path:`${out}/${name}.png`})};
const click=t=>p.evaluate(t=>{const x=[...document.querySelectorAll('#app button')].find(b=>(b.textContent+(b.getAttribute('aria-label')||'')).includes(t));x&&x.click();return !!x},t),title=()=>p.evaluate(()=>(document.querySelector('.lexcard h2')||document.querySelector('h1')).textContent);
const seen={};await look('0-accueil');await click('Demande à Tiki');await look('0-lexique');
await p.fill('.lexin','propo');await look('0-frappe');await p.fill('.lexin','cotient');await p.press('.lexin','Enter');seen.cotient=await title();
for(const [q,k] of [['numerateure','1-faute'],['pythagore','1-inconnu'],['équatoin','1-lettre'],['différence entre terme et facteur','1-plusieurs']]){await p.fill('.lexin',q);await click('Chercher');await look(k)}
for(let i=0;i<await p.evaluate(()=>LEXICON_THEMES.length);i++){await p.evaluate(i=>UI.go('lexique',{theme:i}),i);await look('2-theme'+i)}
const ws=await p.evaluate(()=>LEXICON.map(c=>c.w));for(const [i,w] of ws.entries()){await p.evaluate(w=>UI.go('lexique',{word:w}),w);await look('3-'+String(i+1).padStart(2,'0'))}
await click('Voir la leçon');seen.lecon=await title();await look('4-lecon');await click('↩ Retour');seen.retour=await title();
await p.evaluate(()=>UI.go('courseLesson','eq','e13',2));await look('5-lecon');await click('Demande à Tiki');await click('Calculs');await click('somme');await click('Voir la leçon');await click('↩ Retour');seen.fiche=await title();await look('5-fiche');await click('↩ Retour');seen.page=await p.evaluate(()=>document.querySelector('.count').textContent);
await p.evaluate(()=>{Evaluation.start('eq');UI.go('eval')});seen.eval=await click('Demande à Tiki');
console.log(`${W}×${H} : ${n} écrans, défauts :`,JSON.stringify(bad),JSON.stringify(seen),errs.slice(0,3));await b.close();srv.close()})();
