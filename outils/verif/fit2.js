const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root='/home/user/TikiMaths',mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',mime[path.extname(f)]||'text/plain');r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:360,height:740}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(300);
await p.evaluate(()=>{state.hero.asked=true;UI.applySettings()});
const H=await p.evaluate(()=>innerHeight), tab=await p.evaluate(()=>{const n=document.querySelector('.tabbar,nav');return n?n.offsetHeight:0});
console.log('viewport',H,'tabbar',tab);
const calls=[['home'],['chapters'],['chapter','pct'],['manip','pct'],['manipSlider','pct',0],['manipMatch','pct',1],['resume','pct'],['guide','pct',0],['cours','pct'],['evalIntro','pct'],['evals'],['methods'],...Object.keys(await p.evaluate(()=>METHODS)).flatMap(id=>[['method',id],['workshop',id]]),['train'],['workshop','pct'],['progress'],['review'],['reviewItem','chap',0],['reviewItem','q:pourcentage',2],['settings'],['hero']];
for(let l=0;l<0;l++)for(let pg=0;pg<12;pg++)calls.push(['courseLesson','pct','l'+(l+1),pg]);
const res=[];
for(const c of calls){try{await p.evaluate(a=>UI.go(...a),c);await p.waitForTimeout(120);const r=await p.evaluate(()=>{const a=document.getElementById('app');const f=document.querySelector('.pagefoot');return {h:document.documentElement.scrollHeight,t:(a.querySelector('h1,h2')||{}).textContent,foot:f?f.offsetHeight:0}});res.push([c.join(','),r.h,r.t])}catch(e){res.push([c.join(','),'ERR '+e.message.slice(0,60)])}}
const seen=new Set();for(const [n,h,t] of res){if(n.startsWith('courseLesson')&&typeof h==='number'&&h<=0)continue;console.log((h>H-tab?'DEPASSE ':'ok      ')+n.padEnd(28)+h+'  '+(t||'').slice(0,40))}
console.log(errs.slice(0,3));await b.close();srv.close()})();
