// « Mes 5 minutes » : accueil, questions, étape du milieu et fin de séance, en 4e et en 3e, sur 12 jours. Usage : node outils/verif/daily.js [dossier de captures] [largeur] [hauteur]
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
// Un écran de question : photo, réponse (juste ou fausse), photo de la correction
const serie=async(name,juste)=>{for(let s=0;s<9;s++){if(!(await p.evaluate(()=>UI.cur==='session')))return;await look(name+'-q'+(s+1));
 // Mini-problème (js/2-stories.js) : deux réponses au doigt, deux essais si elles sont fausses
 await p.evaluate(juste=>{const q=Session.current();if(q.story){const tap=t=>[...document.querySelectorAll('#app button')].find(b=>b.textContent===t).click();for(let k=0;k<(juste?1:2);k++)for(const x of q.story.asks){if(x.c)tap(x.c[juste?x.a:(x.a+1)%x.c.length]);else{for(const c of String(Math.round((juste?x.v:x.v+1)*100)/100).replace('.',','))tap(c);tap('Valider')}}return}const b=[...document.querySelectorAll('.choices .choice')];if(b.length)b[juste?q.answerIndex:(q.answerIndex+1)%4].click();else{Session.answerTyped('x',juste)}},juste);
 if(await p.evaluate(()=>UI.cur==='session'&&!!document.querySelector('.feedback .btn')))await look(name+'-c'+(s+1));
 if(!(await click('Suivant')||await click('Continuer')||await p.evaluate(()=>{Session.next();UI.go(Session.current()?'session':'daily');return true})))bad.push(name+' bloqué');}};
for(const g of [2,3,4]){await jour(0);await p.evaluate(g=>{state=createDefaultState();state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;UI.go('home')},g);await look('acc'+g+'-0');
 for(let d=0;d<12;d++){await jour(d);await p.evaluate(()=>UI.go('home'));await look(`acc${g}-j${d}`);if(!(await click('▶ Mes 5 minutes')))bad.push('pas de bouton');
  await serie(`g${g}-a`,d%3!==1);if(await p.evaluate(()=>UI.cur==='daily')){await look(`milieu${g}-${d%3}`);await p.evaluate(()=>UI.go('home'));await look(`acc${g}-mi`);if(!(await click('▶ Finir')))bad.push('pas de reprise')}
  await serie(`g${g}-b`,true);
  for(let k=0;k<14&&await p.evaluate(()=>UI.cur==='courseLesson');k++)await p.evaluate(()=>{const b=[...document.querySelectorAll('#app .btn.big')].pop();b.disabled=false;b.click()});
  await look(`fin${g}-${d%3}`);if(!(await p.evaluate(()=>state.daily.step===2&&/C’est fait/.test(document.body.textContent))))bad.push(`g${g} j${d} non finie `+await p.evaluate(()=>UI.cur+JSON.stringify(state.daily)));}
 await p.evaluate(()=>{UI._progTab='mastery';UI.go('progress')});
 await p.evaluate(()=>UI.go('home'));await look(`acc${g}-fait`);}
console.log(`${n} écrans, ${bad.length} défaut(s)`,[...new Set(bad)],[...new Set(errs)]);await b.close();srv.close()})();
