// Cahier : étagère, sommaires et tous les bilans, 3 tailles d'écran, 3 tailles de texte, clair et sombre. Usage : node outils/verif/cahier.js [dossier de captures]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),OUT=process.argv[2];
(async()=>{const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[path.extname(q.url.split('?')[0])||'.html']||'application/octet-stream'});r.end(d||'')})).listen(0);
const b=await chromium.launch(),bad=[],errs=[];let n=0;
const jobs=[];for(const v of [[360,740],[412,915],[768,1024]])for(const size of ['normal','large','xlarge'])jobs.push([v,size]);
const run=async([[w,hh],size])=>{const c=await b.newContext({viewport:{width:w,height:hh},serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${srv.address().port}/`);
 for(const theme of ['light','dark']){
  const r=await p.evaluate(([size,theme])=>{state=createDefaultState();state.hero.asked=true;state.settings.asked=true;state.settings.grade=3;state.settings.textSize=size;state.settings.theme=theme;UI.applySettings();UI.go('home');
   const bad=[];let n=0;
   const see=k=>{n++;const e=document.documentElement,L=[];if(!UI.fits())L.push('dépasse '+(e.scrollHeight-innerHeight));if(e.scrollWidth>innerWidth)L.push('large');
    for(const x of document.querySelectorAll('#app button')){const q=x.getBoundingClientRect();if(q.height<43.9||q.width<43.9)L.push('petit '+x.textContent.slice(0,20))}
    for(const x of document.querySelectorAll('.cb-lb,.cname,.cline,.cfig,.cfig svg')){const q=x.getBoundingClientRect(),P=x.closest('.cpage,.cbook').getBoundingClientRect();if(x.scrollWidth>x.clientWidth+1&&x.clientWidth||q.right>P.right+1)L.push('coupé '+x.textContent.slice(0,25))}
    if(L.length)bad.push(k+' : '+L.join(' ; '))};
   const next=()=>[...document.querySelectorAll('.cnav .btn')].pop();
   CHAPTER_THEMES.forEach(t=>{UI.go('cahier',t.id);see('étagère '+t.id)});let split=0;
   for(const id of CHAPTER_ORDER){for(const x of Chapters.cahiers(id)){UI.go('cahierBook',id,x.lid);see('sommaire '+x.lid);}
    const L=Chapters.cahiers(id);UI.go('cahierPage',id,L[0].lid);let k=0;do{see('page '+id+' '+k+' '+document.querySelector('.cpage').textContent.slice(0,30));k++;if(next().disabled)break;next().click()}while(k<99);split+=k-L.length}
   return {n,bad,split}},[size,theme]);
  n+=r.n;bad.push(...r.bad.map(x=>`${w}-${size}-${theme} ${x}`));if(theme==='light')console.log(w,size,'bilans sur une page de plus :',r.split);
  if(OUT){const S=async(k,f)=>{await p.evaluate(f);await p.screenshot({path:path.join(OUT,`${w}-${size}-${theme}-${k}.png`)})};
   await S('etagere',()=>{Chapters.markCahier('pyth','py1');UI.go('cahier','geometrie')});await S('sommaire',()=>UI.go('cahierBook','pyth'));await S('frac',()=>UI.go('cahierPage','frac','f12'));await S('fig',()=>UI.go('cahierPage','thales','th4'));await S('lit',()=>UI.go('cahierBook','lit','c5'))}}
 await c.close()};
await Promise.all([0,1,2].map(async()=>{while(jobs.length)await run(jobs.shift())}));
console.log(`${n} écrans, ${bad.length} défaut(s)`,bad.slice(0,30),errs.slice(0,5));await b.close();srv.close()})();
