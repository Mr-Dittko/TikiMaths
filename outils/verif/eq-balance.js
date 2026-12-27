// La balance de Tiki : joue les trois niveaux (coups justes et faux) et signale les écrans qui dépassent. Usage : node outils/verif/eq-balance.js [captures] [largeur] [hauteur]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'../..'),out=process.argv[2],W=+process.argv[3]||360,Hh=+process.argv[4]||740,mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:W,height:Hh},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(200);await p.evaluate(()=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=3;UI.applySettings();const m=EqBalance.mission.bind(EqBalance);EqBalance.mission=(...a)=>window._t=m(...a)});
let n=0;const bad=new Set(),seen={};
const look=async name=>{n++;const m=await p.evaluate(()=>({h:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,s:[...document.querySelectorAll('#app button')].filter(x=>x.offsetHeight&&x.offsetHeight<44).map(x=>x.textContent)}));if(m.h>1||m.w>0||m.s.length)bad.add(name+' '+JSON.stringify(m));seen[name]=(seen[name]||0)+1;if(out&&seen[name]<3)await p.screenshot({path:path.join(out,`bal-${name}-${seen[name]}.png`)})};
const click=(t,k=0)=>p.evaluate(([t,k])=>{const x=[...document.querySelectorAll('#app button')].filter(b=>!b.disabled&&b.textContent.trim().startsWith(t))[k];if(x)x.click();return !!x},[t,k]);
const pad=(k,t)=>p.evaluate(([k,t])=>{const x=[...document.querySelectorAll('.eqpad')[k].querySelectorAll('button')].find(b=>b.textContent===t);if(x)x.click();return !!x},[k,t]);
await p.evaluate(()=>UI.go('manipEqBalance','eq',1));await look('menu');
let done=false;await click('1.');
for(let m=0;m<18&&!done;m++){const lv=await p.evaluate(()=>_t.level),T=await p.evaluate(()=>_t.sides);await look('n'+lv+'-debut');
 if(lv===1){const g=T[0].a>T[1].a?T[0]:T[1],B=g.b,X=Math.min(T[0].a,T[1].a);if(m===0){await pad(0,'+ x');await look('n1-ajout');await pad(1,'+ x');await look('n1-ajout2');await click('↺')}for(let i=0;i<X;i++){await pad(0,'− x');await look('n1-penche-x');await pad(1,'− x');await look('n1-suite-x')}for(let i=0;i<B;i++){await pad(0,'− 1');await look('n1-penche');await pad(1,'− 1');await look('n1-suite')}}
 else{if(m%3===1){await p.evaluate(()=>document.querySelectorAll('.eqpad')[0].querySelectorAll('button')[0].click());await look('n'+lv+'-un-choix');await click('Effectuer');await look('n'+lv+'-faux');await click('↩');}
  if(m===16)for(let i=0;i<4;i++){await p.evaluate(()=>document.querySelectorAll('.eqpad')[0]&&document.querySelectorAll('.eqpad')[0].querySelectorAll('button')[0].click());await click('Effectuer');await click('↩')}
  let s=T;for(let i=0;i<3;i++){const o=await p.evaluate(s=>{const o=EqBalance.best(s);if(!o)return null;return {t:EqBalance.opText(o),s:s.map(u=>EqBalance.apply(u,o,false).side)}},s);if(!o||!await p.evaluate(()=>!!document.querySelector('.eqpad')))break;await pad(0,o.t);await pad(1,o.t);await look('n'+lv+'-choix');await click('Effectuer');await look('n'+lv+'-coup');s=o.s}}
 if(await click('Nouvelle mission')){await look('perdu');continue}
 const r=await p.evaluate(()=>EqBalance.verify(_t).right);await p.evaluate(r=>{const c=[...document.querySelectorAll('.choices .choice')];const w=c.find(x=>x.textContent!==r);w&&w.click()},r);await look('verif-faux');
 await p.evaluate(r=>{const c=[...document.querySelectorAll('.choices .choice')].find(x=>x.textContent===r);c&&c.click()},r);await look('gagne');
 await click('Mission suivante')||await click('Niveau suivant')||(done=await click('Terminer'))}
await look('fin');
for(const lv of ['2.','3.']){await p.evaluate(()=>UI.go('manipEqBalance','eq',1));await click(lv);for(let i=0;i<3;i++){await p.evaluate(()=>{const u=_t.sides,o=EqBalance.options(u),k=u[0].a?1:0,f=o.find(x=>x.s==='+');const b=[...document.querySelectorAll('.eqpad')[k].querySelectorAll('button')].find(x=>x.textContent===EqBalance.opText(f));b&&b.click()});await click('Effectuer');await look('erreur'+lv[0]);await click('↩')}await look('perdu'+lv[0]);if(!await click('Nouvelle mission'))bad.add('pas de solution après 3 erreurs, niveau '+lv)}
const mk=await p.evaluate(()=>state.chapters.eq.manip.m1);
await p.evaluate(()=>UI.go('manip','eq'));await look('liste');
console.log(`${W}×${Hh} : ${n} écrans, défauts :`,[...bad],'terminé',done,'enregistré',mk,errs.slice(0,3));await b.close();srv.close()})();
