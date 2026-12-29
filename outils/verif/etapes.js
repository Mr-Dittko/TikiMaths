// Cours par étapes : 10 chapitres, 4 classes, tous les onglets et toutes les étapes. Usage : node outils/verif/etapes.js [dossier de captures] [tailles de texte]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),OUT=process.argv[2],SZ=(process.argv[3]||'normal').split(',');
(async()=>{const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[path.extname(q.url.split('?')[0])||'.html']||'application/octet-stream'});r.end(d||'')})).listen(0);
const b=await chromium.launch(),bad=[],errs=[];let n=0;
await Promise.all([[360,740],[412,915],[768,1024]].map(async([w,hh])=>{const p=await (await b.newContext({viewport:{width:w,height:hh},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${srv.address().port}/`);
 const look=async name=>{const r=await p.evaluate(()=>{const e=document.documentElement,ch=[...document.querySelectorAll('.sttile,.list .mcard,.seg-row .choice')];return {v:UI.fits()?0:e.scrollHeight-innerHeight,x:e.scrollWidth-innerWidth,small:ch.some(x=>x.getBoundingClientRect().height<44),cut:ch.some(x=>x.scrollWidth>x.clientWidth+1),txt:/undefined|NaN|null/.test(document.body.innerText)}});n++;if(r.v||r.x>0||r.small||r.cut||r.txt)bad.push(`${w}-${name} ${JSON.stringify(r)}`);if(OUT)await p.screenshot({path:path.join(OUT,`${w}-${name}.png`)})};
 for(const size of SZ)for(const g of [1,2,3,4])for(const half of [0,1]){if(half&&g<3)continue;
  const ids=await p.evaluate(([size,g,half])=>{state=createDefaultState();state.hero.asked=true;state.settings.asked=true;state.settings.grade=g;state.settings.textSize=size;UI.applySettings();if(half)CHAPTER_ORDER.forEach(id=>CHAPTERS[id].course.slice(0,Math.ceil(CHAPTERS[id].course.length*.55)).forEach(l=>Chapters.markCourse(id,l.id)));return CHAPTER_ORDER},[size,g,half]);
  for(const id of ids){const tabs=await p.evaluate(([id,g])=>Chapters.courseTabs(id,g).length,[id,g]);
   for(let k=0;k<tabs;k++){await p.evaluate(([id,k])=>{UI._coursePg={[id]:k};UI.go('cours',id)},[id,k]);await look(`${size}-${g}${half?'m':''}-${id}-${k}`)}
   if(half)continue;const keys=await p.evaluate(([id,g])=>Chapters.courseSteps(id,g).filter(s=>s.ls.length>1).map(s=>s.key),[id,g]);
   for(const key of keys){await p.evaluate(([id,key])=>UI.go('coursStep',id,key),[id,key]);await look(`${size}-${g}-${id}-etape-${key}`)}}}
 }));
console.log(`${n} écrans, ${bad.length} défaut(s)`,bad.slice(0,40),[...new Set(errs)]);await b.close();srv.close()})();
