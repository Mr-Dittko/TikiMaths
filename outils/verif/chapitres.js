// Liste des chapitres : 4 thèmes, avancement varié, 3 tailles d'écran, texte normal et grand, clair et sombre. Usage : node outils/verif/chapitres.js [dossier de captures]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),OUT=process.argv[2];
(async()=>{const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[path.extname(q.url.split('?')[0])||'.html']||'application/octet-stream'});r.end(d||'')})).listen(0);
const b=await chromium.launch(),bad=[],errs=[];let n=0;
await Promise.all([[360,740],[412,915],[768,1024]].map(async([w,hh])=>{const c=await b.newContext({viewport:{width:w,height:hh},serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${srv.address().port}/`);
 for(const size of await p.evaluate(()=>CONFIG.TEXT_SIZES.map(x=>x.id)))for(const theme of ['light','dark']){
  const ids=await p.evaluate(([size,theme])=>{state=createDefaultState();state.hero.asked=true;state.settings.asked=true;state.settings.grade=3;state.settings.textSize=size;state.settings.theme=theme;UI.applySettings();['rel','eq','thales'].forEach(id=>CHAPTERS[id].course.forEach(l=>Chapters.markCourse(id,l.id)));UI.go('home');UI.go('chapters');return CHAPTER_THEMES.map(t=>t.label)},[size,theme]);
  for(const t of ids){const r=await p.evaluate(t=>{[...document.querySelectorAll('.themes .choice')].find(x=>x.textContent===t).click();
   const e=document.documentElement,ch=[...document.querySelectorAll('.themes .choice,.chtile')];return {v:!UI.fits(),x:e.scrollWidth-innerWidth,small:ch.some(x=>{const q=x.getBoundingClientRect();return q.height<44||q.width<44}),cut:ch.some(x=>x.scrollWidth>x.clientWidth+1),sel:document.querySelector('.themes .selected').textContent===t}},t);n++;
   const name=`${w}-${size}-${theme}-${t}`;if(r.v||r.x>0||r.small||r.cut||!r.sel)bad.push(name+' '+JSON.stringify(r));if(OUT)await p.screenshot({path:path.join(OUT,name.normalize('NFD').replace(/[^\w-]/g,'')+'.png')})}}
 }));
console.log(`${n} écrans, ${bad.length} défaut(s)`,bad,errs);await b.close();srv.close()})();
