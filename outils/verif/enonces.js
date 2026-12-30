// Énoncé toujours lisible : tous les exercices « À toi » de tous les chapitres, à chaque étape, tant que l'élève n'a pas répondu. Usage : node outils/verif/enonces.js [largeur] [hauteur] [tirages par page] [taille de texte] [dossier de captures]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),W=+process.argv[2]||360,H=+process.argv[3]||740,REP=+process.argv[4]||6,SIZE=process.argv[5]||'normal',OUT=process.argv[6];
(async()=>{const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[path.extname(q.url.split('?')[0])||'.html']||'application/octet-stream'});r.end(d||'')})).listen(0);
const b=await chromium.launch(),errs=[],sum={},ko={};let n=0,fold=0,todo=null;
await Promise.all([0,1,2,3].map(async()=>{const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(150);
 const jobs=await p.evaluate(size=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=4;state.settings.textSize=size;UI.applySettings();const mk=Chapters.make;Chapters.make=function(...a){return window.__q=mk.apply(this,a)};
  return CHAPTER_ORDER.flatMap(id=>(CHAPTERS[id].course||[]).flatMap(l=>l.pages.flatMap((g,i)=>g.t==='try'?[[id,l.id,i]]:[])))},SIZE);
 if(!todo)todo=jobs;
 for(let j;j=todo.shift();){const r=await p.evaluate(async([id,lid,i,REP])=>{
   const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),vis=x=>x&&x.offsetHeight>0,$=s=>[...document.querySelectorAll('#app '+s)].filter(vis),T=x=>String(x).replace(/[\s\u00a0\u202f]+/g,''),txt=h=>{const d=document.createElement('div');d.innerHTML=UI.fracs?UI.fracs(String(h)):h;return T(d.textContent)};
   const click=t=>{const x=$('button').find(b=>!b.disabled&&b.textContent.trim().startsWith(t));if(x)x.click();return !!x};const res=[];let n=0,folds=0;
   for(let k=0;k<REP;k++){UI.go('courseLesson',id,lid,i);await wait();const q=window.__q;
    for(let s=0;s<8;s++){n++;const full=txt(q.long||q.prompt),P=$('.prompt').map(x=>T(x.textContent)).join('|'),open=!$('.feedback .verdict').length,over=document.documentElement.scrollHeight-innerHeight,back=$('button').some(x=>/énoncé/.test(x.textContent));
     if(open&&!P.includes(full)&&!back)res.push(['caché',s,full.slice(0,160),P.slice(0,120)]);
     if(open&&q.figure&&!$('svg,.qfig,canvas').length)res.push(['dessin caché',s,'','']);
     if(over>1)res.push(['dépasse',s,'+'+over,open?'avant réponse':'après réponse']);
     if(back&&open){folds++;click('▼ Revoir l’énoncé');await wait();const P2=$('.prompt').map(x=>T(x.textContent)).join('|'),o2=document.documentElement.scrollHeight-innerHeight;if(!P2.includes(full)||o2>1)res.push(['bouton énoncé en défaut',s,'+'+o2,'']);if(!click('▲'))res.push(['retour impossible',s,'','']);await wait()}
     for(let a=0;a<4&&!$('.feedback .verdict').length;a++){const pad=$('.wpad .choice').find(x=>x.textContent==='9');if(pad){pad.click();click('Valider')}else{const c=$('.choice').filter(x=>!x.disabled);if(c.length)c[(k+s)%c.length].click();else{$('input').filter(x=>!x.disabled).forEach((x,m)=>{x.value='1'+m;x.dispatchEvent(new Event('input'))});click('Valider')}}await wait()}
     if(document.documentElement.scrollHeight-innerHeight>1)res.push(['dépasse',s,'+'+(document.documentElement.scrollHeight-innerHeight),'après réponse']);
     if(!$('.feedback .verdict').length){res.push(['bloqué',s,'','']);break}
     if(!click('Étape suivante'))break;await wait()}}
   return {n,res,folds}},[...j,REP]);
  n+=r.n;fold+=r.folds;for(const [t,s,a,c] of r.res){const key=`${j[0]} ${j[1]} p${j[2]+1} ${t}`;(ko[key]=ko[key]||{n:0,s:new Set(),a,c}).n++;ko[key].s.add(s);sum[t]=(sum[t]||0)+1;}
  if(OUT&&r.res.length)await p.screenshot({path:path.join(OUT,j.join('-')+'.png')})}
}));
for(const k of Object.keys(ko).sort())console.log(k,'×'+ko[k].n,'étapes '+[...ko[k].s].map(x=>x+1),'|',ko[k].a.slice(0,110),'|',ko[k].c.slice(0,70));
console.log(`${W}×${H} ${SIZE} : ${n} étapes, ${fold} avec bouton « Revoir l’énoncé », ${Object.keys(ko).length} défaut(s)`,sum,[...new Set(errs)]);await b.close();srv.close()})();
